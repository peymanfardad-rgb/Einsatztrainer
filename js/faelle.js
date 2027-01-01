/* EinsatzTrainer – Fälle: Übersicht, Fall-Engine, Scores im Fall, Übergabe und Auswertung */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, pad2, rnd, app, EKG, CASES, ACTIONS, GROUPS, TARGETS, ACT, LVL, store, P, save, SET, route, render, listHTML, tableHTML, hashId, bindZoom, gapAdd } = ET;
  const DOSIS = window.ET_DOSIS;
  // ======================= Fallübersicht =======================
  let listCat = 'Alle';
  // Ordner im Fälle-Tab: Kategorien (c.cat) zusammengefasst; einzelne Fälle per id umsortiert.
  // Neue Kategorie ohne Ordner landet automatisch in „Weitere Fälle“.
  // Ordner = gemeinsame Fachgebiet-Liste ET.FACH (Kritik 12, F15); hier nur, welche Fall-Kategorien hineingehören
  const FCATS = { herz: ['Kardiologie', 'Gefäße'], atmung: ['Atmung'], neuro: ['Neurologie'], stoff: ['Stoffwechsel'], infekt: ['Infektion'], tox: ['Toxikologie', 'Allergie'],
    abdomen: ['Abdomen'], gyn: ['Gynäkologie', 'Geburtshilfe'], kind: ['Pädiatrie'], trauma: ['Trauma'], umwelt: ['Umwelt'] };
  const FOLDERS = ET.FACH.map(f => ({ ...f, cats: FCATS[f.id] || [], ids: f.id === 'umwelt' ? ['strom', 'verbrennung'] : undefined }));
  const folderName = (c) => (FOLDERS.find(f => f.id === folderOf(c)) || { name: c.cat }).name;   // Fall-Kopf und Auswertung: derselbe Name wie der Ordner (Impeccable Kritik 4, F27)
  const folderOf = (c) => (FOLDERS.find(f => (f.ids || []).includes(c.id)) || FOLDERS.find(f => f.cats.includes(c.cat)) || { id: 'rest' }).id;
  const OPEN_KEY = 'et-faelle-open';
  const openSet = () => { try { return new Set(JSON.parse(localStorage.getItem(OPEN_KEY) || '[]')); } catch (e) { return new Set(); } };
  const saveOpen = (s) => { try { localStorage.setItem(OPEN_KEY, JSON.stringify([...s])); } catch (e) { /* privater Modus */ } };
  let RUN_ID = null;   // Kritik 12, F5: laufender (gespeicherter) Fall – Karte zeigt „läuft · Fortsetzen“
  const caseCard = (c) => { const b = P.best[c.id], live = c.id === RUN_ID; return `
      <a class="case" href="#/fall/${c.id}">
        <div class="case-top"><span class="tag">${esc(c.cat)}</span>${ET.fqHas && ET.fqHas(c.id) ? `<span class="fqtag" title="Nach dem Fall: Fragen zum Fachwissen">Fachwissen-Quiz${ET.fqBest(c.id) != null ? ' ' + ET.fqBest(c.id) + ' %' : ''}</span>` : ''}${lvlDots(c.level)}</div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.alarm.replace(/^[^:]+:\s*/, ''))}</p>
        <div class="case-bot">${live ? '<span class="best run">Läuft gerade</span>' : b != null ? `<span class="best ${b >= 85 ? 'good' : b >= 65 ? 'warn' : 'bad'}">Bestwert ${b} %</span>` : '<span class="best none">Noch nicht gespielt</span>'}<span class="go">${live ? 'Fortsetzen' : 'Starten'}</span></div>
      </a>`; };

  route(/^\/faelle$/, () => {
    const groups = [...FOLDERS, { id: 'rest', name: 'Weitere Fälle', icon: '📁', cats: [] }]
      .map(f => ({ ...f, list: CASES.filter(c => folderOf(c) === f.id).sort((a, b) => a.level - b.level || a.title.localeCompare(b.title, 'de')) }))
      .filter(f => f.list.length);
    const open = openSet();
    const played = CASES.filter(c => P.best[c.id] != null).length;
    const sv = ET.savedCase && ET.savedCase(), svr = savedRun(); RUN_ID = svr && !svr.run.blind ? svr.c.id : null;
    app().innerHTML = `<div class="pagehead"><h1>Fälle</h1><p>Mit Live-Monitor: Jede Maßnahme kostet Zeit, der Patient reagiert. Ordner nach Fachgebiet, leicht → schwer.</p></div>
    ${sv ? `<div class="row"><a class="btn primary big" href="${sv.href}" id="resumeF">Fall fortsetzen: ${esc(sv.title)} · Minute ${sv.t}</a></div>` : ''}
    <div class="row"><a class="btn${sv ? '' : ' primary'}" href="#/fall/zufall" id="dice" title="Zufälliger Fall ohne Titel und Diagnose – wie eine echte Alarmierung">Zufallsfall</a></div>
    <div class="row"><input class="search" id="fq" type="search" placeholder="Fall suchen, z. B. Sepsis" aria-label="Fälle durchsuchen"></div>
    <p class="note">${CASES.length} Fälle${(window.ET_SZENARIEN || []).length ? ` und ${window.ET_SZENARIEN.length} Szenarien` : ''} in ${groups.length + ((window.ET_SZENARIEN || []).length ? 1 : 0)} Ordnern · ${played} gespielt${lastDebrief() ? ' · ' + lastDebLink() : ''}</p>
    <div class="chips ffilt" role="group" aria-label="Fälle filtern"><button type="button" class="chip" data-ff="neu" aria-pressed="false">Ungespielt</button>${[1, 2, 3].map(l => `<button type="button" class="chip" data-ff="l${l}" aria-pressed="false">${LVL[l][0].toUpperCase() + LVL[l].slice(1)}</button>`).join('')}</div>
    <div class="row frow"><button type="button" class="btn sm" id="fopen">Alle Ordner öffnen</button></div>
    <p class="sr-only" id="fqs" role="status"></p><div id="fsearch"></div>
    <div class="folders" id="folders">${groups.map(f => {
      const done = f.list.filter(c => P.best[c.id] != null), avg = done.length ? Math.round(done.reduce((s, c) => s + P.best[c.id], 0) / done.length) : null;
      return `<details class="panel folder" data-f="${f.id}" ${open.has(f.id) ? 'open' : ''}><summary><span class="fic" aria-hidden="true">${ET.ico(f.icon)}</span><h2 class="hb">${esc(f.name)}</h2><span class="note">${f.list.length} ${f.list.length === 1 ? 'Fall' : 'Fälle'}${done.length ? ` · ${done.length} gespielt` : ''}${avg != null ? ` · Ø ${avg} %` : ''}</span></summary>
        <div class="cards">${f.list.map(caseCard).join('')}</div></details>`; }).join('')}</div>
    <div class="folders" id="szfolders">${ET.szFolderHTML ? ET.szFolderHTML(open.has('sz')) : ''}</div>`;
    const fLbl = () => { const b = $('#fopen'); if (b) b.textContent = $$('#folders details, #szfolders details').some(d => !d.open) ? 'Alle Ordner öffnen' : 'Alle schließen'; };   // ein Umschalter (Impeccable Kritik 5, F41)
    $$('#folders details, #szfolders details').forEach(d => d.addEventListener('toggle', () => { const s = openSet(); d.open ? s.add(d.dataset.f) : s.delete(d.dataset.f); saveOpen(s); fLbl(); }));
    const setAll = (on) => { $$('#folders details, #szfolders details').forEach(d => { d.open = on; }); saveOpen(new Set(on ? groups.map(f => f.id).concat('sz') : [])); };
    $('#dice').onclick = () => { NEW_BLIND = true; };
    $('#fopen').onclick = () => setAll($$('#folders details, #szfolders details').some(d => !d.open)); fLbl();
    // Kritik 12, F38: Filter (bleiben in der Sitzung) – „Noch nicht gespielt“ und eine Schwierigkeit; Szenarien nur ohne Filter
    $$('.ffilt [data-ff]').forEach(b => { const on = b.dataset.ff === 'neu' ? FFILT.neu : FFILT.lvl === +b.dataset.ff.slice(1); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
      b.onclick = () => { if (b.dataset.ff === 'neu') FFILT.neu = !FFILT.neu; else { const l = +b.dataset.ff.slice(1); FFILT.lvl = FFILT.lvl === l ? null : l; }
        chipsZeigen(); $('#fq').oninput(); }; });
    const chipsZeigen = () => $$('.ffilt [data-ff]').forEach(x => { const o = x.dataset.ff === 'neu' ? FFILT.neu : FFILT.lvl === +x.dataset.ff.slice(1); x.classList.toggle('on', o); x.setAttribute('aria-pressed', o); });
    $('#fq').oninput = () => {
      const q = $('#fq').value.trim(), fil = FFILT.neu || FFILT.lvl != null, flat = !!q || fil, srch = ET.einsatzSearch;
      $('#folders').hidden = flat; $('#szfolders').hidden = flat; $('.frow').hidden = flat;
      // Kritik 21, F12: gleiche Suche wie in Einsatz und Wissen – mehrere Wörter, Umlaute, Alltagswörter (data/suchworte.js, FAELLE), „Meintest du …“
      if (q && !FIDX) FIDX = fallIndex();
      const alle = q ? srch.searchHits(FIDX.idx, q) : [], szHits = fil ? [] : alle.filter(e => e.sz).map(e => e.sz);
      const hits = flat ? (q ? alle.filter(e => e.c).map(e => e.c) : CASES).filter(c => (!FFILT.neu || P.best[c.id] == null) && (FFILT.lvl == null || c.level === FFILT.lvl))
        .sort((a, b) => a.level - b.level || a.title.localeCompare(b.title, 'de')) : [];
      const n = hits.length + szHits.length, nur = !n && fil && (!q || alle.length);   // nur = allein der Filter verhindert Treffer
      const treffer = (k) => k + ' Treffer';
      $('#fsearch').innerHTML = !flat ? '' : n ? `<p class="note">${treffer(n)}</p><div class="cards">${hits.map(caseCard).join('')}${szHits.map(ET.szCard).join('')}</div>`
        : nur ? `<div class="empty dnone"><p>${q ? `Zu „${esc(q)}“ passt mit diesem Filter kein Fall. Ohne Filter: ${treffer(alle.length)}.` : 'Kein Fall passt zu diesem Filter.'}</p><button type="button" class="btn sm" id="ffaus">Filter aufheben</button></div>`
          : srch.noneHTML(FIDX.idx, q, /\s/.test(q) ? 'Weniger Wörter versuchen.' : 'Andere Schreibweise oder ein Symptom versuchen.', [FIDX.worte]);
      $('#fqs').textContent = !flat ? '' : n ? treffer(n) : ($('#fsearch p') || {}).textContent || '';
      srch.bindSugg($('#fsearch'), $('#fq'), $('#fq').oninput);
      const aus = $('#ffaus'); if (aus) aus.onclick = () => { FFILT.neu = false; FFILT.lvl = null; chipsZeigen(); $('#fq').oninput(); const b = $('.ffilt [data-ff]'); if (b) b.focus({ preventScroll: true }); };
    };
    $('#fq').onkeydown = (e) => { if (e.key === 'Escape') { $('#fq').value = ''; $('#fq').oninput(); } };   // wie in Einsatz und Wissen
    if (FFILT.neu || FFILT.lvl != null) $('#fq').oninput();
    ET.keepSearch($('#fq'), $('#fq').oninput);   // Schritt 36.1: Begriff bleibt nach „Fall öffnen → zurück“
  });
  const FFILT = { neu: false, lvl: null };   // Fälle-Filter (Kritik 12, F38), gilt für die Sitzung
  // Index der Fälle-Suche (beim ersten Tippen gebaut). worte = zusätzliche Wortquelle für „Meintest du …“ (Diagnose, Alltagswörter)
  let FIDX = null;
  const fallIndex = () => {
    const f = ET.searchFold, W = (window.ET_SUCH || {}).FAELLE || {}, idx = [], worte = [];
    CASES.forEach(c => { const dx = (c.dx && c.dx.opts[c.dx.ok]) || '', w = W[c.id] || ''; idx.push({ c, name: c.title, n: f(c.title), t: f([c.title, c.alarm, c.scene, c.cat, dx, c.bpr && c.bpr.t, w].join(' ')) }); worte.push({ name: [c.cat, dx, w].join(' ') }); });
    (window.ET_SZENARIEN || []).forEach(s => { idx.push({ sz: s, name: s.title, n: f(s.title), t: f([s.title, s.kurz, s.thema, s.szene, 'Szenario'].join(' ')) }); worte.push({ name: s.thema + ' ' + s.kurz }); });
    return { idx, worte };
  };
  const lvlDots = (n) => `<span class="lvl" title="Schwierigkeit: ${LVL[n]}"><span class="dots">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>${LVL[n]}</span>`;

  // ======================= Fall-Engine =======================
  let RUN = null, CASE = null;
  const NORMAL = { hf: [60, 100], rrs: [100, 160], spo2: [94, 100], af: [10, 20], gcs: [15, 15], bz: [70, 180], temp: [36, 38], etco2: [35, 45] };
  const BOUNDS = { hf: [0, 230], rrs: [40, 260], rrd: [20, 150], spo2: [50, 100], af: [4, 50], gcs: [3, 15], bz: [15, 600], temp: [30, 42], nrs: [0, 10], etco2: [5, 99] };
  CASES.forEach(c => { if (c.start.etco2 == null) c.start.etco2 = 38; Object.assign(c, (window.ET_CASE_EXTRA || {})[c.id] || {}); if (!c.flWhy) c.flWhy = (window.ET_CASE_FLWHY || {})[c.id] || ''; });   // Zusatzfelder: data/case-extra.js
  // Schritt 38: IPPAF-Befunde je Fall (data/ippaf.js) → c.res.th_i … ab_f. Fehlt ein Schritt: alter Auskultationstext (th_a),
  // bei Bewusstlosigkeit (GCS < 9) „Funktion nicht prüfbar“, sonst der Normalbefund aus data/actions.js.
  const IPPAF_KO = 'Nicht prüfbar: Patient nicht ansprechbar – Schmerzangabe nicht möglich.';
  CASES.forEach(c => { const e = (window.ET_CASE_IPPAF || {})[c.id] || {}, ko = (c.start.gcs == null ? 15 : c.start.gcs) < 9; c.res = c.res || {};
    ['th', 'ab'].forEach(k => ['i', 'pa', 'pe', 'a', 'f'].forEach(st => { const id = k + '_' + st; if (c.res[id] != null) return;
      const t = (e[k] || {})[st] != null ? e[k][st] : id === 'th_a' && c.res.auskult != null ? c.res.auskult : st === 'f' && ko ? IPPAF_KO : null; if (t != null) c.res[id] = t; })); });
  // Schutzreflexe (Lidschlussreflex, Guedel / Wendl): Fall-Vorgabe c.reflex, sonst aus dem aktuellen GCS (≥ 9 vorhanden, 6–8 abgeschwächt, ≤ 5 erloschen)
  const reflexOf = (c, r) => c.reflex || (r.v.gcs >= 8.5 ? 'vorhanden' : r.v.gcs >= 5.5 ? 'abgeschwächt' : 'erloschen');   // etCO₂ (Kapnografie): Standard Normokapnie, sonst start.etco2 im Fall
  // ---------- GCS aus Augen / Verbal / Motorik (Fahrplan 28) ----------
  // Fall-Vorgabe c.evm = [E, V, M] (Summe = start.gcs); GCS 15 = [4, 5, 6]; sonst (noch nicht umgestellt) wie bisher geschätzt.
  // Verlauf: schlechter → zuerst Verbal, dann Augen, Motorik zuletzt; besser → umgekehrt (c.gcsDown / c.gcsUp = feste Reihenfolge, z.B. 'mve').
  const GMAX = [4, 5, 6];
  function evmStart(c) {
    if (c.evm) return c.evm.slice();
    const g = Math.round(c.start.gcs); if (g >= 15) return [4, 5, 6];
    const e = g >= 14 ? 4 : g >= 11 ? 3 : g >= 7 ? 2 : 1, rest = g - e, m = Math.min(6, rest - 1);
    return [e, rest - m, m];
  }
  function evmAt(c, g) {
    g = Math.max(3, Math.min(15, Math.round(g)));
    const x = evmStart(c), fr = (i) => (x[i] - 1) / (GMAX[i] - 1) * (i === 2 ? 0.5 : 1), ord = (s) => s.split('').map(ch => 'evm'.indexOf(ch));
    let s = x[0] + x[1] + x[2];
    while (s > g) { const can = ord(c.gcsDown || 'vem').filter(i => x[i] > 1); const i = c.gcsDown ? can[0] : can.reduce((b, j) => fr(j) > fr(b) + 1e-9 ? j : b, can[0]); x[i]--; s--; }
    while (s < g) { const can = ord(c.gcsUp || 'mev').filter(i => x[i] < GMAX[i]); const i = c.gcsUp ? can[0] : can.reduce((b, j) => fr(j) < fr(b) - 1e-9 ? j : b, can[0]); x[i]++; s++; }
    return x;
  }
  // Kinder < 36 Monate: modifizierte Kinder-GCS (SAA/BPR 2025, data/scores.js)
  const gcsKid = (c) => { const p = DOSIS && DOSIS.casePatient(c); return !!(p && p.age != null && p.age < 3); };
  const GTXT = {
    e: ['', 'öffnet die Augen auch auf Schmerzreiz nicht', 'öffnet die Augen nur auf Schmerzreiz', 'öffnet die Augen erst auf Ansprache', 'hat die Augen spontan geöffnet'],
    v: ['', 'keine verbale Reaktion', 'nur unverständliche Laute', 'inadäquate Äußerungen (Wortsalat)', 'kommunikationsfähig, aber desorientiert', 'kommunikationsfähig und orientiert'],
    m: ['', 'keine motorische Reaktion auf Schmerzreiz', 'auf Schmerzreiz Strecksynergismen', 'auf Schmerzreiz Beugesynergismen', 'auf Schmerzreiz ungezielte Beugeabwehr', 'wehrt Schmerzreize gezielt ab', 'befolgt Aufforderungen'] };
  const GTXT_KID = {
    e: ['', 'öffnet die Augen auch auf Schmerzreiz nicht', 'öffnet die Augen nur auf Schmerzreiz', 'öffnet die Augen erst auf Schreien / lautes Ansprechen', 'hat die Augen spontan geöffnet'],
    v: ['', 'keine Lautäußerung', 'stöhnt, nur unverständliche Laute', 'schreit untröstbar', 'schreit, ist aber tröstbar', 'plappert und brabbelt'],
    m: ['', 'keine motorische Reaktion auf Schmerzreiz', 'auf Schmerzreiz Strecksynergismen', 'auf Schmerzreiz abnorme Abwehr', 'auf Schmerzreiz normale Beugeabwehr', 'wehrt Schmerzreize gezielt ab', 'bewegt sich spontan'] };
  // A: Augen spontan und ansprechbar (antwortet oder befolgt); V: reagiert auf Ansprache; P: nur auf Schmerz; U: keine Reaktion
  const avpuOf = (x) => x[0] === 4 && (x[1] >= 4 || x[2] === 6) ? 'A' : (x[0] === 3 || x[1] >= 4 || x[2] === 6) ? 'V' : x[0] + x[1] + x[2] > 3 ? 'P' : 'U';
  const AVPU_T = { A: 'wach', V: 'reagiert auf Ansprache', P: 'reagiert nur auf Schmerzreiz', U: 'reagiert nicht' };
  // Befund „Bewusstsein prüfen“ ohne Zahl: AVPU + E/V/M als Text
  function gcsFind(c, g) {
    const x = evmAt(c, g), L = gcsKid(c) ? GTXT_KID : GTXT, A = avpuOf(x), s = `${L.e[x[0]]}, ${L.v[x[1]]}, ${L.m[x[2]]}.`;
    return `AVPU: ${A} – ${AVPU_T[A]}. ${s[0].toUpperCase() + s.slice(1)}`;
  }
  // Fall mit eigenem Befundtext, aber noch ohne c.evm: Text bleibt, nur die GCS-Zahl fällt weg
  const gcsOwn = (c) => { const g = c.res && c.res.gcs; return g == null ? '' : typeof g === 'string' ? g : g.t || ''; };
  const gcsExact = (c) => !!c.evm || !/[a-zäöüß]{3}/i.test(stripGcs(gcsOwn(c)));   // eigener Text nur „GCS {gcs}.“ → erzeugter Befund
  const stripGcs = (t) => { const s = String(t).replace(/[:,;]?\s*\(?GCS\s*(\{gcs\}|\d{1,2})\)?/g, '').replace(/\s+([.,])/g, '$1').replace(/^\s*[,:;]\s*/, '').trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; };
  function gcsResult(c, r) {
    const own = gcsOwn(c), t = gcsExact(c) ? gcsFind(c, r.v.gcs) + (c.evm && own ? ' ' + own : '') : stripGcs(own);
    return t + ' Den GCS berechnest du selbst: Scores → „GCS berechnen“.';
  }
  // GCS-Zahl in anderen Texten erst, wenn sie mit dem GCS-Werkzeug berechnet wurde
  const gcsWord = (r, g) => r.meas.gcsN ? `GCS ${g}` : `Bewusstsein ${g >= 15 ? 'wach, orientiert' : 'verändert'}`;
  ET.GCS = { evmAt, find: gcsFind, kid: gcsKid, avpu: avpuOf, exact: gcsExact, strip: stripGcs };
  // Sofortwirkung: Elektrotherapie wirkt sofort (HF, RR ganz, GCS zur Hälfte, Rest in ~2 min); Fälle können res.now setzen (['gcs'] oder { gcs: 0.5 })
  const ELEC_NOW = { hf: 1, rrs: 1, rrd: 1, gcs: 0.5 }, NOW_BY = { kardioversion: ELEC_NOW, pacing: ELEC_NOW };
  const nowOf = (n) => Array.isArray(n) ? Object.fromEntries(n.map(k => [k, 1])) : (n || {});
  // Zahlen im Protokolltext, die einen Vitalwert behaupten (für den Abgleich Text ↔ Monitor, auch im Selbsttest)
  const NUM_RX = [['hf', /(?:HF|Herzfrequenz|Sinusrhythmus|Frequenz(?: um)?|Puls)\D{0,12}?(\d{2,3})\s?\/min/g], ['gcs', /GCS\D{0,4}(\d{1,2})\b/g], ['spo2', /SpO₂\D{0,12}?(\d{2,3})\s?%/g],
    ['etco2', /etCO₂\D{0,6}?(\d{2})/g], ['af', /(?:AF|Atemfrequenz)\D{0,6}?(\d{1,2})\s?\/min/g], ['rrs', /(?:RR|Blutdruck)\D{0,6}?(\d{2,3})\s?\//g]];
  const NUM_TOL = { hf: (x) => Math.max(6, x * 0.1), gcs: () => 1, spo2: () => 2, etco2: () => 3, af: () => 3, rrs: (x) => Math.max(8, x * 0.1) };
  const numClaims = (t) => { const out = []; NUM_RX.forEach(([k, re]) => { for (const m of String(t).matchAll(re)) out.push({ k, x: +m[1], at: m.index + m[0].lastIndexOf(m[1]), len: m[1].length }); }); return out; };
  const numOff = (k, x, y) => y == null || Math.abs(y - x) > NUM_TOL[k](x);
  // Messung: feste Zahl im Falltext, die nicht mehr zum aktuellen Wert passt → aktuellen Wert einsetzen (z.B. „GCS 7“ nach Besserung)
  function syncNums(t, keys) {
    const SHOW = { rrs: 'rr' };
    return numClaims(t).filter(n => keys.includes(SHOW[n.k] || n.k) && numOff(n.k, n.x, RUN.v[n.k])).sort((a, b) => b.at - a.at)
      .reduce((s, n) => s.slice(0, n.at) + Math.round(RUN.v[n.k]) + s.slice(n.at + n.len), t);
  }
  const clampV = (k, x) => BOUNDS[k] ? Math.max(BOUNDS[k][0], Math.min(BOUNDS[k][1], x)) : x;
  // Kritik 19, F6: verglichen wird der angezeigte, gerundete Wert – sonst wird „AF 20“ mal normal, mal rot
  const shown = (k, x) => k === 'temp' ? Math.round(x * 10) / 10 : Math.round(x);
  const out = (k, w) => { const x = shown(k, w), n = (CASE && CASE.normal && CASE.normal[k]) || NORMAL[k]; return n && (x < n[0] || x > n[1]); };

  function startCase(c) {
    const v = { ...c.start };
    for (const k of ['hf', 'rrs', 'rrd', 'af']) v[k] = Math.round(v[k] * (1 + rnd(-0.04, 0.04)));
    RUN = { t: 0, v, fx: {}, dr: {}, done: {}, seq: {}, n: 0, cnt: {}, seen: {}, meas: {}, log: [], shown: 0, dose: {}, doses: [], errs: [], warned: {}, fired: {}, hist: [{ t: 0, hf: v.hf, rrs: v.rrs, spo2: v.spo2 }], dx: null, tg: null, ekgs: [], finished: false };
    CASE = c; UNDO = [];
  }
  // „Fall fortsetzen“ (Schritt 29 Teil 7): laufender Fall nach jeder Änderung in localStorage (et-runcase), damit er ein
  // Neuladen / App-Neustart übersteht. Nur mit mindestens einer Maßnahme; abgeschlossen oder neu gestartet = gelöscht. 7 Tage gültig.
  const RUN_KEY = 'et-runcase', RUN_MAX_AGE = 7 * 864e5;
  function saveRun() {
    if (!RUN || !CASE) return;
    const cur = store.get(RUN_KEY, null);
    if (RUN.finished || !RUN.log.length) { if (cur && cur.id === CASE.id) { try { localStorage.removeItem(RUN_KEY); } catch (e) { } } return; }
    store.set(RUN_KEY, { id: CASE.id, at: Date.now(), run: RUN });
  }
  function savedRun() {
    const sv = store.get(RUN_KEY, null), c = sv && CASES.find(x => x.id === sv.id);
    if (!c || !sv.run || sv.run.finished || !Array.isArray(sv.run.log) || Date.now() - sv.at > RUN_MAX_AGE) return null;
    return { c, run: sv.run, at: sv.at };
  }
  // gespeicherten Fall übernehmen, wenn er passt (id = dieser Fall bzw. blind = Zufallsfall)
  function restoreRun(match) {
    const sv = savedRun(); if (!sv || !match(sv)) return false;
    try { RUN = sv.run; RUN.shown = RUN.log.length; CASE = sv.c; UNDO = []; return true; } catch (e) { return false; }
  }
  // Rückgängig: Stand vor jeder Maßnahme merken (max. 60 Schritte)
  let UNDO = [];
  function snapshot(label) { UNDO.push({ label, s: JSON.stringify(RUN) }); if (UNDO.length > 60) UNDO.shift(); }
  function undoStep() {
    const u = UNDO.pop(); if (!u || RUN.finished) return;
    const ed = RUN.ed, edLog = RUN.log.filter(l => l.ed);
    RUN = JSON.parse(u.s);
    if (ed != null && RUN.ed == null) { RUN.ed = ed; RUN.edHint = 1; RUN.log.push(...edLog.map(l => ({ ...l, m: RUN.t }))); }   // die Einschätzung gilt einmal: Rückgängig öffnet sie nach der Auflösung nicht wieder
    RUN.shown = RUN.log.length;
    const fb = $('#fbt'); if (fb) fb.hidden = true;
    updatePlay();
    if (fb) { fb.innerHTML = `<p class="info"><b>Rückgängig.</b> ${esc(u.label)} – Zeit zurück auf Minute ${RUN.t}.</p><button type="button" class="fbx" aria-label="Schließen">×</button>`; fb.hidden = false; fb.querySelector('.fbx').onclick = () => { fb.hidden = true; }; clearTimeout(fb._t); fb._t = setTimeout(() => { fb.hidden = true; }, 4000); }
  }
  function restartCase() {
    // Kritik 21, F31: App-Dialog statt Browser-confirm(); nur wenn danach noch derselbe Fall offen ist
    const r = RUN, h = location.hash; if (!r.log.length) return neuStart();
    ET.ask('Fall neu starten? Alle bisherigen Maßnahmen und die Zeit werden zurückgesetzt.', 'Neu starten', 'Weiterspielen', 'weg').then(ok => { if (ok && RUN === r && location.hash === h) neuStart(); });
  }
  function neuStart() {
    const blind = RUN.blind; MON && MON.stop(); startCase(CASE); RUN.blind = blind; curGroup = 'org'; renderPlay(); window.scrollTo(0, 0);
  }
  const isDone = (id) => RUN.done[id] != null;
  const tgt = (k) => clampV(k, CASE.start[k] + (RUN.fx[k] || 0) + (RUN.dr[k] || 0));
  function tick() {
    const c = CASE, r = RUN;
    (c.drift || []).forEach((d, i) => {
      if ((d.until || []).some(isDone)) return;
      const cur = r.dr[d.k] || 0, nxt = cur + d.d;
      r.dr[d.k] = d.lim < 0 ? Math.max(d.lim, nxt) : Math.min(d.lim, nxt);
    });
    for (const k in c.start) { const T = tgt(k); r.v[k] = clampV(k, r.v[k] + (T - r.v[k]) * 0.45); }
    r.t++;
    // NIBP automatisch im gewählten Abstand (nach der ersten manuellen Messung), kostet keine Zeit
    if (r.nibp && r.meas.rr && r.t - r.meas.rr.m >= r.nibp) { r.meas.rr = { s: Math.round(r.v.rrs), d: Math.round(r.v.rrd), m: r.t }; logIt('info', 'NIBP (auto)', `RR ${r.meas.rr.s}/${r.meas.rr.d} mmHg.`); }
    r.hist.push({ t: r.t, hf: r.v.hf, rrs: r.v.rrs, spo2: r.v.spo2 });
    r.gmin = Math.min(r.gmin == null ? c.start.gcs : r.gmin, r.v.gcs);   // tiefster GCS (Pflicht Absaugbereitschaft)
    fireEvents();
  }
  // Protokoll chronologisch: neueste Einträge unten
  function logIt(kind, b, x, extra) { RUN.log.push({ m: RUN.t, kind, b: typeof b === 'string' ? b.replace(/\.$/, '') : b, x, ...extra }); }   // „i.v.“ am Ende: kein doppelter Punkt in „<b>…</b>.“
  function fireEvents() {
    const c = CASE, r = RUN;
    (c.events || []).forEach((e, i) => {
      if (r.fired[i]) return;
      if (e.unless && e.unless.some(isDone)) return;
      const ok = e.after ? (isDone(e.after) && r.t >= r.done[e.after] + (e.d || 0)) : r.t >= e.t;
      if (ok) { r.fired[i] = 1; logIt('event', 'Lage', e.text); if (e.fx) for (const k in e.fx) r.fx[k] = (r.fx[k] || 0) + e.fx[k]; if (e.rh) { r.rhEv = e.rh; r.rhEvT = r.t; } if (e.res) { r.resOv = { ...(r.resOv || {}), ...e.res }; r.resOvT = r.t; } if (e.err) { r.errs.push({ t: 'Lage', w: e.err, sev: 'err' }); logIt('err', 'Fehler', e.err); } }
    });
    if (isDone('na') && !r.fired.na && r.t >= r.done.na + 8) { r.fired.na = 1; logIt('event', 'Notarzt trifft ein', 'Kurze Übergabe, ihr arbeitet im Team weiter.'); }
  }
  const val = (k) => { const x = RUN.v[k]; return k === 'temp' ? x.toFixed(1).replace('.', ',') : String(Math.round(x)); };
  const fill = (s) => String(s).replace(/\{(\w+)\}/g, (_, k) => RUN.v[k] != null ? val(k) : '?');

  // Medikamenten-Knopf mit Dosisabfrage? (Einstellung SET.doseAsk, Standard: an)
  const doseAsk = () => SET.doseAsk !== false;
  const doseMap = (id) => DOSIS && DOSIS.ACT_DOSE[id];
  // Kritik 12, F1: Wirkungstext ohne den Dosis-Satz des Falls („Morphin 2 mg langsam i.v. Der Druck … lässt nach.“ → „Der Druck … lässt nach.“)
  const DOSE_RE = /\d[\d.,]*\s?(mg|µg|g|ml|I\.\s?E\.|Hub|Hübe|mg\/kgKG)(?![a-zäöü])/;
  function effectOnly(t) {
    t = String(t || '');
    const m = /\.\s+(?=[A-ZÄÖÜ„])|,\s+(?=(der|die|das|den|es|er|sie|nach)\s)/.exec(t);
    const first = m ? t.slice(0, m.index) : t, rest = m ? t.slice(m.index + m[0].length) : '';
    if (!DOSE_RE.test(first)) return t;
    return rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : 'Gegeben.';
  }
  // Überdosis-Bild je Wirkstoff (nur bei deutlicher Überdosis, judgeDose → severe); kind = später aufhebbar (Naloxon / Beatmung)
  const OPI = { kind: 'opioid', fx: { gcs: -4, af: -8, spo2: -8, etco2: 12, nrs: -3 }, t: 'Der Schmerz ist weg – doch kurz darauf ist der Patient schläfrig, atmet flach und langsam, die Sättigung fällt.' };
  const OD = {
    morphin: OPI, fentanyl: OPI, nalbuphin: OPI,
    midazolam: { kind: 'benzo', fx: { gcs: -5, af: -7, spo2: -8, etco2: 10, rrs: -15, rrd: -8 }, t: 'Kurz darauf ist der Patient kaum noch erweckbar, atmet flach und langsam, die Sättigung und der Blutdruck fallen.' },
    esketamin: { fx: { hf: 18, rrs: 25, rrd: 12, gcs: -3 }, t: 'Der Patient ist stark dissoziiert und kaum ansprechbar, Puls und Blutdruck steigen deutlich.' },
    urapidil: { fx: { rrs: -40, rrd: -20, hf: 14, gcs: -1 }, t: 'Der Blutdruck fällt stark ab, dem Patienten wird schwindelig, er wird blass.' },
    nitro: { fx: { rrs: -40, rrd: -20, hf: 14, gcs: -1 }, t: 'Der Blutdruck fällt stark ab, dem Patienten wird schwindelig, er wird blass.' },
    metoprolol: { fx: { hf: -30, rrs: -30, rrd: -15 }, t: 'Puls und Blutdruck fallen deutlich ab.' },
    adre: { fx: { hf: 35, rrs: 45, rrd: 20 }, t: 'Herzrasen und Blutdruckspitze – der Patient klagt über Brustenge und Kopfschmerz.' },
    atropin: { fx: { hf: 30 }, t: 'Die Herzfrequenz steigt stark an, der Patient wird unruhig, die Haut ist trocken und gerötet.' },
    glukose: { fx: { bz: 180 }, t: 'Der Patient wird wacher – der Blutzucker schießt aber weit über den Zielwert.' }
  };
  const EDL = 'Einschätzung nach <c>ABCDE';   // 1.224.0: Schreibweise der SAA (bis 1.223 „xABCDE“, steht noch in gespeicherten Durchgängen)
  const actLabel = (a) => doseAsk() && doseMap(a.id) ? doseMap(a.id).lk : a.l;
  // anderer Applikationsweg (alias) zählt wie die Grundmaßnahme des Falls
  const aliasOf = (a) => [].concat(typeof a.alias === 'function' ? a.alias(CASE, DOSIS.casePatient(CASE)) : (a.alias || [])).filter(x => x && ACT[x]);
  // Ereignis mit neuen Befunden (events[].res): einmalige Untersuchungen dürfen danach erneut erhoben werden
  const reopened = (id) => RUN.resOv && RUN.resOv[id] != null && ((RUN.lt || {})[id] == null || RUN.lt[id] < RUN.resOvT);
  const onceDone = (a) => a.once && !reopened(a.id) && (isDone(a.id) || aliasOf(a).some(x => ACT[x].once && isDone(x)));
  const canRun = (a) => !onceDone(a) && !(a.iv && !isDone('iv') && !isDone('io'));

  // dz = { d: Medikament, s: Anwendung, val: eingegebene Dosis } – fehlt dz, wird ohne Dosis gegeben
  function doAction(id, dz, scoreMsgs) {
    if (!ACT[id] || RUN.finished) return;
    if (ACT[id].pick) return pickExam(ACT[id].pick);
    snapshot(dz ? `${doseMap(id) ? doseMap(id).lk : ACT[id].l}, ${DOSIS.n(dz.val)} ${(DOSIS.doseFor(dz.d, dz.s, DOSIS.casePatient(CASE)) || {}).unit || ''}`.trim() : actLabel(ACT[id]));
    const a = ACT[id], c = CASE, r = RUN;
    const al = aliasOf(a);
    if (onceDone(a)) { logIt('info', actLabel(a), isDone(id) ? 'Ist bereits erledigt.' : `Ist bereits erledigt (${ACT[al.find(isDone)].l}).`); return updatePlay(); }
    if (a.iv && !isDone('iv') && !isDone('io')) { ivNext = id; logIt('warn', actLabel(a), 'Nicht möglich: Es liegt noch kein Zugang.', { iv: 1 }); return updatePlay(); }
    for (let i = 0; i < (a.min || 0); i++) tick();
    let res = r.resOv && r.resOv[id] != null ? r.resOv[id] : c.res && c.res[id];   // events[].res: Befunde ab dem Ereignis
    // anderer Weg: Wirkung / Fehler / Hinweise aus dem Fall übernehmen, Text des eigenen Wegs
    const viaAlias = res == null && al.find(x => c.res && c.res[x] != null);
    if (viaAlias) { const ar = c.res[viaAlias]; res = { ...(typeof ar === 'string' ? {} : ar), t: typeof a.def === 'string' ? a.def : a.def.t }; }
    if (res == null) res = a.calc && SCALC[a.calc] ? SCALC[a.calc](c, r) : a.def; if (typeof res === 'string') res = { t: res };
    if (id === 'gcs') res = { ...res, t: gcsResult(c, r) };   // D: Bewusstsein ohne GCS-Zahl (Fahrplan 28)
    // Dosis prüfen (vor der Wirkung: Unterdosierung wirkt schwächer)
    const dv = dz ? judgeDose(a, dz) : null;
    // Kritik 12, F1: Der Falltext nennt die SAA-Dosis („Morphin 2 mg langsam i.v. …“) – bei eigener Dosis nur die Wirkung zeigen;
    // deutliche Überdosis → Überdosis-Bild statt Besserung (Vitalwerte ändern sich, z. B. Atemdepression bei Opioid / Benzodiazepin)
    if (dv) {
      res = { ...res, t: effectOnly(fill(res.t)) };
      const od = dv.severe && id !== 'adre_rea' && !/Du brichst ab/.test(res.t) && OD[dz.d];
      if (od) {
        res = { ...res, t: od.t, fx: { ...(res.fx || {}) }, now: { ...nowOf(res.now), ...Object.fromEntries(Object.keys(od.fx).map(k => [k, 0.6])) } };
        for (const k in od.fx) res.fx[k] = (res.fx[k] || 0) + od.fx[k];
        if (od.kind) { const o = (r.od = r.od || {})[od.kind] = r.od[od.kind] || { fx: {} }; for (const k in od.fx) o.fx[k] = (o.fx[k] || 0) + od.fx[k]; o.vent = 0; }
      }
    }
    // Opioid-Überdosis: Naloxon hebt die Atemdepression auf; Beatmung hebt die Sättigung bei Opioid / Benzodiazepin
    if (id === 'naloxon' && r.od && r.od.opioid && !res.err) {
      const o = r.od.opioid; delete r.od.opioid;
      res = { ...res, t: 'Nach etwa einer Minute wird die Atmung tiefer und schneller, die Sättigung steigt, der Patient wird wacher.', fx: { ...(res.fx || {}) }, now: { ...nowOf(res.now), ...Object.fromEntries(Object.keys(o.fx).map(k => [k, 0.7])) } };
      for (const k in o.fx) res.fx[k] = (res.fx[k] || 0) - o.fx[k];
    }
    if (id === 'beutel' && r.od && !res.err) {
      const add = {};
      Object.values(r.od).forEach(o => { if (!o.vent && o.fx.spo2) { add.spo2 = (add.spo2 || 0) - o.fx.spo2; o.vent = 1; } });
      if (add.spo2) res = { ...res, fx: { ...(res.fx || {}), spo2: ((res.fx || {}).spo2 || 0) + add.spo2 }, now: { spo2: 0.7, ...nowOf(res.now) } };
    }
    // Wirkung (bei Wiederholung abgeschwächt, auch über einen anderen Weg)
    // Regel Beutel-Masken-Beatmung (wenn der Fall nichts anderes vorgibt): Bradypnoe → AF normal (sofort), Hyperkapnie → etCO₂ Richtung 40
    if (id === 'beutel' && !res.err) {
      const add = {}, lo = ((c.normal && c.normal.af) || NORMAL.af)[0];
      if (!(res.fx && res.fx.af != null) && tgt('af') < lo) add.af = lo + 2 - tgt('af');
      if (!(res.fx && res.fx.etco2 != null) && tgt('etco2') > 45) add.etco2 = 40 - tgt('etco2');
      if (Object.keys(add).length) res = { ...res, fx: { ...(res.fx || {}), ...add }, now: { af: 1, ...nowOf(res.now) } };
    }
    const again = (r.cnt[id] || 0) || al.some(x => r.cnt[x]);
    if (res.fx) { const f = (again ? 0.5 : 1) * (dv && dv.j === 'low' ? 0.5 : 1); for (const k in res.fx) r.fx[k] = (r.fx[k] || 0) + res.fx[k] * f; }
    // Allgemeine Sicherheitsregeln, wenn der Fall nichts anderes vorgibt
    if (!res.err) {
      if (id === 'nitro' && r.v.rrs < 100) res = { ...res, err: `SAA: keine Anwendung bei RRsys < 100 mmHg (aktuell ${Math.round(r.v.rrs)} mmHg).` };
      else if (id === 'nitro' && r.v.rrs <= 120 && !res.warn) res = { ...res, warn: `SAA: bei RRsys ≤ 120 mmHg nur nach Nutzen-/Risiko-Abwägung (aktuell ${Math.round(r.v.rrs)} mmHg).` };
      else if (id === 'nitro' && !isDone('iv') && !isDone('io') && !res.warn) res = { ...res, warn: 'SAA: vor Glyceroltrinitrat einen sicheren i.v.-Zugang anlegen.' };
      if (id === 'glukose_oral' && r.v.gcs < 13) res = { ...res, err: 'Keine orale Gabe bei Bewusstseinsstörung: Aspirationsgefahr.' };
      if (id === 'glukose' && r.v.bz > 120 && !(c.res && c.res.glukose)) res = { ...res, err: 'Glucose ohne nachgewiesene Hypoglykämie.' };
      if (id === 'midazolam_analgo' && !isDone('esketamin') && !isDone('esketamin_nasal') && !res.warn) res = { ...res, warn: 'SAA: Midazolam zur Analgosedierung nur in Kombination mit Esketamin.' };
      if (id === 'kardioversion' && ['sinus', 'tachy', 'brady'].includes(monitorRhythm())) res = { t: 'Du brichst ab: Am Monitor ist kein Rhythmus für eine Kardioversion.', err: 'SAA Kardioversion: nur bei kardial bedingter instabiler Tachykardie (z. B. VT) mit Bewusstlosigkeit – nicht bei Sinusrhythmus / Sinustachykardie.' };
      if (id === 'metoprolol' && (r.v.rrs < 120 || r.v.hf < 60)) res = { ...res, err: `SAA Metoprolol: keine Anwendung bei RRsys < 120 mmHg oder HF < 60/min (aktuell ${Math.round(r.v.rrs)} mmHg, ${Math.round(r.v.hf)}/min).` };
      if (c.lag && c.lag.bad && c.lag.bad[id]) res = { ...res, err: 'Falsche Lagerung: ' + c.lag.bad[id] };   // data/case-extra.js
      // Schritt 38: Abdomen nach IAPPF – Palpation / Perkussion vor der Auskultation = Hinweis (kein Punktabzug), einmal je Durchgang
      if ((id === 'ab_pa' || id === 'ab_pe') && !isDone('ab_a') && !r.warned.iappf && !res.warn) { r.warned.iappf = 1; res = { ...res, warn: IAPPF_WARN }; }
    }
    ++r.n; (r.own = r.own || {})[id] = 1;
    [id, ...al].forEach(x => {
      if (!r.done[x] && r.done[x] !== 0) r.done[x] = r.t;
      (r.lt = r.lt || {})[x] = r.t;   // letzter Zeitpunkt (Rhythmuswechsel nach Ereignis, Schritt 39.4)
      (r.seq[x] = r.seq[x] || []).push(r.n);
      r.cnt[x] = (r.cnt[x] || 0) + 1;
    });
    // sofortige Teilwirkung, damit die nächste Messung etwas zeigt (Sofortwirkung: Elektrotherapie / res.now → größerer Anteil)
    const now = res.fx ? { ...(NOW_BY[id] || {}), ...nowOf(res.now) } : {};
    for (const k in c.start) { const T = tgt(k); r.v[k] = clampV(k, r.v[k] + (T - r.v[k]) * Math.max(0.25, now[k] || 0)); }
    if ((a.show || []).length && !res.fx) res = { ...res, t: syncNums(fill(res.t), a.show) };
    r.gmin = Math.min(r.gmin == null ? c.start.gcs : r.gmin, r.v.gcs);
    (a.show || []).forEach(k => { r.seen[k] = 1; });
    if (id === 'rr') r.meas.rr = { s: Math.round(r.v.rrs), d: Math.round(r.v.rrd), m: r.t };
    ['af', 'bz', 'temp', 'gcs', 'nrs'].forEach(k => { if ((a.show || []).includes(k)) r.meas[k] = { v: r.v[k], m: r.t }; });
    if (id === 'gcsscore' && r.meas.gcs) r.meas.gcsN = { v: r.meas.gcs.v, m: r.t };   // GCS-Zahl gilt als gemessen (richtiger Wert der letzten Prüfung)
    // erster Messwert je Größe (Fahrplan 31: Protokoll in der Übergabe – „Beginn → aktuell“)
    r.m0 = r.m0 || {};
    (a.show || []).forEach(k => { if (k === 'ekg' || r.m0[k]) return; r.m0[k] = k === 'rr' ? { ...r.meas.rr } : { v: r.v[k], m: r.t }; });
    if (r.meas.gcsN && !r.m0.gcsN) r.m0.gcsN = { ...r.meas.gcsN };
    const extra = {};
    if (id === 'ekg12') { const rh = monitorRhythm(); const ok12 = EKG.canTwelve(rh); r.ekgs.push({ t: r.t, rh, hf: Math.round(r.v.hf), k: ok12 ? '12' : 'strip', ...(ok12 ? {} : { ar: 1 }) }); extra.ekg = 1; }
    const lab = dv ? `${doseMap(id).lk}, ${dv.given}` : a.l;
    // Kritik 22, F3 / F11: Dosis, die schadet (überdosiert, über der Höchstdosis, laut SAA nicht erlaubt) → keine Punkte für das Medikament; fd = Vermerk in der Musterübergabe
    const schad = !!dv && (dv.j === 'high' || dv.j === 'stop' || dv.msgs.some(m => m[0] === 'err'));
    const fd = !dv || (dv.j === 'ok' && !schad) ? '' : dv.j === 'stop' ? 'Fehler: laut SAA keine Anwendung' : dv.j === 'ok' ? 'Fehldosis: Höchstdosis überschritten' : `Fehldosis, richtig: ${dv.should}`;
    (r.acts = r.acts || []).push({ id, m: r.t, lab, li: r.log.length, ...(fd ? { fd } : {}) }); // für die SINNHAFT-Übergabe (js/uebergabe.js); li = Protokolleintrag
    if (dv || id === 'ersteindruck') extra.dose = 1;   // Kritik 11, F26: Dosiszeilen in der Rückmeldung nie gekürzt
    logIt(res.err ? 'err' : res.warn ? 'warn' : 'info', dv && dv.vol ? `${lab} · ${dv.vol}` : lab, fill(res.t), extra);
    if (a.sub) (r.exam = r.exam || {})[id] = fill(res.t);   // Befund für die IPPAF-Auswahl
    if (res.err) { r.errs.push({ t: a.l, w: res.err, sev: 'err', ...(a.drug ? { med: drugName(drugOfAct(id)) } : {}) }); logIt('err', 'Fehler', res.err); }
    else if (res.warn && !r.warned[id]) { r.warned[id] = 1; r.errs.push({ t: a.l, w: res.warn, sev: 'warn' }); logIt('warn', 'Hinweis', res.warn); }
    if (dv) {
      // Fehler, die der Fall selbst schon bewertet (res.err), nicht doppelt abziehen
      dv.msgs.forEach(([kind, txt]) => {
        const k = kind === 'err' && res.err ? 'warn' : kind;
        logIt(k, 'Dosis', `${dv.name}, ${txt.replace(/^Zu früh/, 'zu früh')}`, { dose: 1 });   // Kritik 20, F7: Medikament nennen, sonst ist nach mehreren Gaben unklar, welches gemeint ist
        if (k !== 'info') r.errs.push({ t: `${dv.name} (Dosis)`, w: txt, sev: k });
      });
      r.doses.push({ m: r.t, name: dv.name, how: dv.scheme, given: dv.given, should: dv.should, j: dv.j, stop: dv.stop, ...(schad ? { bad: 1, ids: [id, ...al] } : {}) });
    }
    // Rückmeldung zum selbst berechneten Score (Fehler werden Hinweise und landen in der Wissenslücke)
    (scoreMsgs || []).forEach(([kind, b, txt]) => { logIt(kind, b, txt); if (kind !== 'info') r.errs.push({ t: a.l, w: txt, sev: 'warn' }); });
    fireEvents();
    updatePlay(a.show || []);
  }

  // Eingegebene Dosis gegen SAA prüfen → Meldungen fürs Protokoll
  // Bewertet wird gegen die k-te Gabe dieses Medikaments in dieser Anwendung: 1. Gabe, dann Repetition
  // (Dosis, Anzahl, frühester Abstand) und die Höchstdosis gesamt.
  function judgeDose(a, dz) {
    const r = RUN, p = { ...DOSIS.casePatient(CASE), ...(dz.kid != null ? { kid: dz.kid } : {}) }, res = DOSIS.doseFor(dz.d, dz.s, p);
    const drug = (ET.DRUGS || []).find(x => x.id === dz.d) || { name: dz.d };
    if (!res || res.info) return null;
    const u = res.unit, n = DOSIS.n, given = `${n(dz.val)} ${u}`;
    const hk = dz.d + ':' + dz.s, hist = (r.dose[hk] = r.dose[hk] || []);
    const k = hist.length, prev = hist.reduce((s, x) => s + x.val, 0), tot = prev + dz.val, last = hist[k - 1];
    hist.push({ t: r.t, val: dz.val });
    const pt = `${p.ageKnown ? DOSIS.ageTxt(p.age) : 'Erwachsener'}, ${n(p.kg)} kg${p.kgSrc === 'geschätzt' ? ' geschätzt' : ''}`;
    const nr = k === 0 ? '1. Gabe' : `${k}. Repetition`;
    const exp = DOSIS.expectedDose(res, k, prev), msgs = [];
    const should = exp.none ? 'keine weitere Gabe' : DOSIS.fmtRange(exp.lo, exp.hi, u);
    const calc = k === 0 ? res.firstTxt : res.rep && res.rep.txt;
    const why = `SAA ${nr}: ${should}${calc ? ' (' + calc + ')' : ''} für ${pt}${res.maxTot != null ? `; Höchstdosis ${n(res.maxTot)} ${u}` : ''}`;
    let j;
    if (res.stop) { j = 'stop'; msgs.push(['err', `${given} gegeben – laut SAA keine Anwendung: ${res.stop}.`]); }
    else if (exp.none) { j = 'high'; msgs.push(['err', `${nr}: ${given} gegeben, aber ${exp.none}.`]); }
    else {
      j = DOSIS.judge(exp, dz.val);
      if (j === 'ok') msgs.push(['info', `${nr}: ${given} – richtig. ${why}.`]);
      else if (j === 'low') msgs.push(['warn', `${nr} unterdosiert: ${given} statt ${should}. ${why}. Die Wirkung bleibt schwächer.`]);
      else msgs.push(['err', `${nr} überdosiert: ${given} statt ${should}. ${why}.`]);
      if (k > 0 && res.rep && res.rep.gap && last && r.t - last.t < res.rep.gap) msgs.push(['warn', `Zu früh wiederholt: nach ${r.t - last.t} min (SAA: ${res.rep.every}).`]);
    }
    if (!res.stop && j === 'ok' && res.maxTot != null && tot > res.maxTot * 1.1 + 1e-9) msgs.push(['err', `Höchstdosis überschritten: insgesamt ${n(tot)} ${u} (SAA: max. ${n(res.maxTot)} ${u}).`]);
    // Kritik 12, F1: deutlich zu viel (≥ doppelte erwartete Dosis oder ≥ 1,5 × Höchstdosis) → Überdosis-Wirkung im Fall
    const severe = !res.stop && ((j === 'high' && !exp.none && dz.val >= 2 * exp.hi - 1e-9) || (res.maxTot != null && tot >= 1.5 * res.maxTot - 1e-9) || (exp.none && !res.maxTot && dz.val >= (res.hi || Infinity)));
    const vol = volTxt(dz.d, dz.val, res);
    msgs.forEach(x => { x[1] = x[1].replace(/I\.E\.\./g, 'I.E.'); });   // Kritik 20, F29: kein doppelter Punkt nach „I.E.“
    return { j, msgs, given, should, name: drug.name, scheme: `${res.scheme.l} · ${nr}`, stop: res.stop, severe, vol };
  }

  // Volumen zur eingegebenen Dosis, aufziehbar gerundet (Kritik 21, F27); über der Höchstdosis gilt deren Grenze nicht mehr
  // Ampulle auf dem RTW zuerst, wie im Dosisrechner (1.217.0)
  const volTxt = (d, val, res) => { const { vs, mark } = DOSIS.rtwVols(d, res.vols), v = vs[0]; if (!v) return '';
    const x = val / v.c, y = DOSIS.drawTxt({ from: x, to: x, c: v.c }, res.per, res.maxTot != null && val <= res.maxTot ? res.maxTot : null); return `${y.genau ? '' : '≙ '}${y.t} bei ${v.l}${mark ? ' (RTW)' : ''}`; };
  // Kombinationen im Dialog: Sprung zum Dosis-Dialog des anderen Medikaments in diesem Fall
  function comboAct(o) {
    const vis = (id) => { const a = ACT[id]; return a && (!a.kit || [].concat(a.kit).some(k => (CASE.kits || []).includes(k))); };
    const cands = Object.entries(DOSIS.ACT_DOSE).filter(([id, m]) => m.d === o.id && vis(id) && !ACT[id].alias);
    const sOf = ([, m]) => typeof m.s === 'function' ? m.s(CASE) : m.s;
    const hit = (o.s && cands.find(x => sOf(x).includes(o.s))) || cands[0];
    return hit ? hit[0] : null;
  }

  // ---------- Dosis-Dialog: Anweisung lesen, Dosis eingeben oder überspringen ----------
  function askDose(id, preSid, alts) {
    const a = ACT[id], m = doseMap(id), c = CASE, d = $('#dosedlg');
    const drug = (ET.DRUGS || []).find(x => x.id === m.d); if (!drug || !d) return doAction(id);
    const list = (typeof m.s === 'function' ? m.s(c) : m.s).map(s => (DOSIS.D[m.d] || []).find(x => x.id === s)).filter(Boolean);
    const p = DOSIS.casePatient(c);
    const chosen = preSid && list.find(s => s.id === preSid);
    let sid = chosen ? chosen.id : list[0].id;
    const unitOf = (s) => (DOSIS.doseFor(m.d, s, p) || {}).unit || '';
    // 16–17 Jahre bei Anwendung ohne Altersgrenze: nachfragen, ob Kinder- oder Erwachsenendosis
    const greyAsk = p.ageKnown && p.age >= 16 && p.age < 18 && list.some(s => s.kidBox);
    const sec = (k, l) => drug[k] && (Array.isArray(drug[k]) ? drug[k].length : drug[k]) ? `<section class="df df-${k}"><h3>${l}</h3>${ET.listHTML(drug[k])}</section>` : '';
    // bereits gegebene Dosen dieses Medikaments (alle Wege) – wichtig für Repetition und Höchstdosis
    const given = Object.entries(RUN.dose).filter(([hk, h]) => hk.startsWith(m.d + ':') && h.length).map(([hk, h]) => {
      const sc = (DOSIS.D[m.d] || []).find(x => x.id === hk.split(':')[1]), u = (DOSIS.doseFor(m.d, sc.id, p) || {}).unit || '';
      return `${sc.l}: ${h.map(x => `${DOSIS.n(x.val)} ${u} (Min. ${x.t})`).join(', ')}`;
    });
    const combo = ET.comboHTML ? ET.comboHTML(m.d, (o) => { const t = comboAct(o); return t ? `<button type="button" class="chip cchip" data-act="${t}">→ ${esc((ET.DRUGS.find(x => x.id === o.id) || {}).name || o.id)}</button>` : ''; }) : '';
    const comboN = (combo.match(/<li>/g) || []).length;
    const seg = (name, items) => `<div class="dseg" role="radiogroup">${items.map(([v, l], i) => `<label><input type="radio" name="${name}" value="${v}" ${i === 0 ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>`;
    // Aufbau: Kopf (Wirkstoff, Anwendung, Patient) → Auswahl (falls nötig) → Dosis → Stand → Nachschlagen (zugeklappt) → Knöpfe
    d.innerHTML = `<form method="dialog" class="ho dose">
      <header class="dhead">
        <div><h2>${esc(drug.name)}</h2>${alts || (list.length > 1 && !chosen) ? '' : `<p class="dsch1">${esc((chosen || list[0]).l)}</p>`}</div>
        <button class="dx" value="cancel" id="dcancel" aria-label="Abbrechen">×</button>
      </header>
      <p class="dpat">${p.ageKnown ? DOSIS.ageTxt(p.age) : 'Erwachsener, Alter unbekannt'} · ca. ${DOSIS.n(p.kg)} kg <span>(${esc(p.kgSrc)})</span>${p.preg ? ' · schwanger' : ''}</p>
      ${alts ? `<fieldset class="dpick"><legend>Anwendung</legend>${seg('alt', alts.map((x, i) => [i, x.use]))}</fieldset>`
        : list.length > 1 && !chosen ? `<fieldset class="dpick"><legend>Applikationsweg</legend>${seg('sch', list.map(s => [s.id, s.l]))}</fieldset>` : ''}
      ${greyAsk ? `<fieldset id="kidq" class="dpick"><legend>${DOSIS.ageTxt(p.age)}: Kinder- oder Erwachsenendosis?</legend>${seg('kidq', [[1, 'Kinderdosis'], [0, 'Erwachsenendosis']])}<p class="note">Die SAA nennt hierfür keine Altersgrenze.</p></fieldset>` : ''}
      <label class="dinp"><span>Deine Dosis</span><span class="pin"><input id="dval" inputmode="decimal" autocomplete="off" aria-label="Dosis"><b id="dunit">${esc(unitOf(sid))}</b></span><span class="dvol" id="dvol"></span></label><p class="derr" id="derr" role="alert"></p>
      <div id="dstat" aria-live="polite"></div>
      ${given.length ? `<p class="dgiven">Bisher: ${given.map(g => esc(g)).join(' · ')}</p>` : ''}
      <div class="dmore">
        <details class="dinstr"><summary>Anweisung laut SAA <span>S. ${drug.s}</span></summary><div class="dfacts">
          ${drug.konz ? `<div class="dmeta"><span><b>Konzentration:</b> ${esc(drug.konz)}</span></div>` : ''}
          ${sec('dosis', 'Durchführung / Dosierung')}${sec('alter', 'Altersbegrenzung')}${sec('ki', 'Keine Anwendung, wenn')}${sec('vorsicht', 'Nutzen-/Risiko-Abwägung, wenn')}${sec('bes', 'Besonderheiten')}
        </div></details>
        ${comboN ? `<details class="dinstr dcombo"><summary>Kombinationen & Alternativen <span>${comboN}</span></summary>${combo}</details>` : ''}
      </div>
      <div class="dact"><button class="btn" value="skip" id="dskip">Ohne Dosis geben</button><button class="btn primary" value="ok" id="dok">Geben</button></div>
    </form>`;
    // Vorauswahl Kinder-/Erwachsenendosis bewusst leer lassen: muss festgelegt werden
    $$('input[name=kidq]', d).forEach(x => { x.checked = false; });
    const volHint = () => {
      const v = parseFloat(($('#dval').value || '').replace(',', '.')), res = DOSIS.doseFor(m.d, sid, p);
      $('#dvol').textContent = !isNaN(v) && res ? volTxt(m.d, v, res) : '';
    };
    // Gesamtmenge bisher (alle Wege dieses Medikaments, gleiche Einheit) + Hinweis bei erreichter /
    // überschrittener Höchstdosis bzw. Anzahl der Repetitionen (für die gewählte Anwendung)
    const status = () => {
      const res = DOSIS.doseFor(m.d, sid, p); if (!res || res.info) { $('#dstat').innerHTML = ''; return; }
      const u = res.unit, n = DOSIS.n;
      const tot = Object.entries(RUN.dose).filter(([hk]) => hk.startsWith(m.d + ':') && (DOSIS.doseFor(m.d, hk.split(':')[1], p) || {}).unit === u)
        .reduce((s, [, h]) => s + h.reduce((a, x) => a + x.val, 0), 0);
      const cnt = (RUN.dose[m.d + ':' + sid] || []).length, reps = Math.max(0, cnt - 1);
      const max = res.maxTot, repMax = !res.rep ? 0 : res.repMaxN;
      const msgs = [];
      if (max != null && tot > max + 1e-9) msgs.push(`⛔ Höchstdosis überschritten: ${n(tot)} ${u} gegeben, erlaubt sind ${n(max)} ${u}.`);
      else if (max != null && tot >= max - 1e-9 && cnt) msgs.push(`⛔ Höchstdosis erreicht (${n(max)} ${u}) – keine weitere Gabe.`);
      if (cnt && repMax != null && reps > repMax) msgs.push(`⛔ Anzahl der Repetitionen überschritten: ${reps} gegeben, erlaubt ${repMax === 0 ? 'keine' : repMax + ' ×'}.`);
      else if (cnt && repMax != null && reps >= repMax) msgs.push(`⛔ ${repMax === 0 ? 'Laut SAA keine Repetition' : `Alle ${repMax} erlaubte${repMax > 1 ? 'n' : ''} Repetition${repMax > 1 ? 'en' : ''} gegeben`} – keine weitere Gabe auf diesem Weg.`);
      const pct = max ? Math.min(100, tot / max * 100) : 0;   // Kritik 19, F3: Höchstdosis erst nach der ersten Gabe – sonst steht die Antwort unter dem leeren Feld
      $('#dstat').innerHTML = `<div class="dsum"><span class="dnext">${cnt ? cnt + '. Repetition' : '1. Gabe'}${repMax != null && res.rep ? ` <i>· ${repMax === 0 ? 'keine' : repMax} Repetition${repMax === 1 ? '' : 'en'} erlaubt</i>` : ''}</span><span class="dtot">${!tot ? 'noch nichts gegeben' : `${n(tot)}${max != null ? ` / ${n(max)}` : ''} ${esc(u)}${max != null ? ' max.' : ' bisher'}`}</span>${tot && max != null ? `<span class="dbar"><i class="${tot > max + 1e-9 ? 'over' : pct >= 100 ? 'full' : ''}" style="width:${pct}%"></i></span>` : ''}</div>${msgs.map(x => `<p class="dstop">${esc(x.replace(/I\.E\.\./g, 'I.E.'))}</p>`).join('')}`;
    };
    status();
    $$('input[name=sch]', d).forEach(x => x.onchange = () => { sid = x.value; $('#dunit').textContent = unitOf(sid); volHint(); status(); });
    // gleicher Weg, andere Anwendung (z.B. Midazolam i.v. Krampfanfall / Analgosedierung)
    $$('input[name=alt]', d).forEach(x => x.onchange = () => { const al = alts[+x.value]; id = al.id; sid = al.s; $('#dunit').textContent = unitOf(sid); volHint(); status(); });
    const derr = (t) => { $('#derr').textContent = t || ''; if (t) $('#dval').setAttribute('aria-invalid', 'true'); else $('#dval').removeAttribute('aria-invalid'); };   // Kritik 6, F25
    $('#dval').oninput = () => { volHint(); derr(''); };
    // Enter im Dosisfeld = „Geben“ (sonst würde das Formular den ersten Knopf „Abbrechen“ auslösen)
    $('#dval').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#dok').click(); } };
    // Kritik 10, F9: „Dosis nicht mehr abfragen“ nur noch in den Fall-Einstellungen (nicht direkt unter „Geben“)
    $('#dcancel').onclick = (e) => { e.preventDefault(); d.close(); };
    // Kombination antippen → Dialog des anderen Medikaments (Rx-Gruppe wird geöffnet)
    $$('[data-act]', d).forEach(b => b.onclick = (e) => {
      e.preventDefault(); d.close();
      const t = b.dataset.act, g = ACT[t].g;
      if (curGroup !== g) { curGroup = g; $$('#groups .grp').forEach(x => grpOn(x, x.dataset.g === g)); drawActs(); }
      pressAct(t);
    });
    $('#dskip').onclick = (e) => { e.preventDefault(); d.close(); doAction(id); };
    $('#dok').onclick = (e) => {
      e.preventDefault();
      const v = parseFloat(($('#dval').value || '').replace(',', '.'));
      if (isNaN(v) || v <= 0) { $('#dval').focus(); derr('Bitte eine Dosis eingeben – oder „Ohne Dosis geben“.'); return; }
      let kid = null;
      if (greyAsk) { const k = d.querySelector('input[name=kidq]:checked'); if (!k) { derr('Bitte zuerst festlegen: Kinder- oder Erwachsenendosis.'); return; } kid = k.value === '1'; }
      d.close(); doAction(id, { d: m.d, s: sid, val: v, kid });
    };
    d.showModal();
    // Fokus: am Computer direkt ins Dosisfeld; am Handy keine Tastatur, bevor man gelesen hat
    if (window.matchMedia && matchMedia('(pointer: fine)').matches) $('#dval').focus(); else if (document.activeElement) document.activeElement.blur();
  }
  // sid: im Auswahlfenster gewählter Weg → im Dosis-Fenster vorausgewählt
  // alts: weitere Anwendungen desselben Wegs (im Dosis-Fenster wählbar)
  const energyAsk = () => SET.energyAsk === true;
  // Maßnahme ohne Wirkung (z.B. Energie zu niedrig): Zeit vergeht, Hinweis, gilt nicht als erledigt
  function failAct(id, lab, t, w) {
    if (RUN.finished) return;
    snapshot(lab); for (let i = 0; i < (ACT[id].min || 0); i++) tick();
    logIt('warn', lab, t); RUN.errs.push({ t: ACT[id].l, w, sev: 'warn' }); logIt('warn', 'Hinweis', w); updatePlay();
  }
  function askEnergy(id) {
    const d = $('#endlg'), kv = id === 'kardioversion';
    d.innerHTML = `<form method="dialog" class="ho" novalidate><header class="hohead"><h2>${kv ? 'Synchronisierte Kardioversion' : 'Transkutanes Pacing'}</h2><button type="button" class="dx" id="enX" aria-label="Schließen, nichts auslösen">×</button></header>
      ${kv ? '<label class="field">Energie (Joule) <input type="number" id="enJ" min="1" max="400" inputmode="numeric" required></label><p class="note">Synchronisierter Modus ist angewählt.</p>'
        : '<label class="field">Frequenz (/min) <input type="number" id="enF" min="30" max="180" inputmode="numeric" required></label><label class="field">Stromstärke (mA) <input type="number" id="enA" min="0" max="200" inputmode="numeric" required></label><p class="note">Stromstärke = der Wert, bei dem du stehen bleibst (Start, Steigerung und Sicherheitszuschlag nach SAA).</p>'}
      <p class="derr" id="enErr" role="alert"></p>
      <div class="row end"><button class="btn ghost" value="cancel">Abbrechen</button><button class="btn primary" value="ok" id="enOk">${kv ? 'Schock auslösen' : 'Stimulation starten'}</button></div></form>`;
    d.showModal();
    $('#enX').onclick = () => d.close();
    // Kritik 20, F14: leeres Feld nennt den Grund und bekommt den Fokus; Enter löst aus statt abzubrechen (erster Knopf im Formular)
    $$('input', d).forEach(i => { i.oninput = () => { $('#enErr').textContent = ''; i.removeAttribute('aria-invalid'); }; i.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#enOk').click(); } }; });
    const fehlt = (i, t) => { $('#enErr').textContent = t; i.setAttribute('aria-invalid', 'true'); i.focus(); };
    $('#enOk').onclick = (e) => {
      e.preventDefault();
      const J = +($('#enJ') || {}).value, F = +($('#enF') || {}).value, mA = +($('#enA') || {}).value;
      if (kv && !(J > 0)) return fehlt($('#enJ'), 'Bitte die Energie in Joule eingeben.');
      if (!kv && !(F > 0)) return fehlt($('#enF'), 'Bitte die Frequenz pro Minute eingeben.');
      if (!kv && !(mA >= 0 && $('#enA').value !== '')) return fehlt($('#enA'), 'Bitte die Stromstärke in mA eingeben.');
      d.close(); judgeEnergy(id, kv ? { J } : { F, mA });
    };
  }
  function judgeEnergy(id, en) {
    const cres = CASE.res && CASE.res[id], works = cres && typeof cres === 'object' && cres.fx && !cres.err;
    if (id === 'kardioversion') {
      const lab = `Kardioversion, ${en.J} J`;
      if (!works) return doAction(id, null, [['info', 'Energie', `${en.J} J`]]);
      if (en.J < 100) return failAct(id, lab, `Synchronisierter Schock mit ${en.J} J: keine Rhythmusänderung.`, 'Energie zu niedrig – SAA: Erwachsene 150 J.');
      const m = en.J < 150 ? ['warn', 'Energie', `${en.J} J – SAA: Erwachsene 150 J. Mit weniger Energie ist der Erfolg unsicher.`]
        : en.J > 200 ? ['warn', 'Energie', `${en.J} J – SAA: Erwachsene 150 J.`] : ['info', 'Energie', `${en.J} J – SAA: Erwachsene 150 J.`];
      return doAction(id, null, [m]);
    }
    const lab = `Pacing, ${en.F}/min, ${en.mA} mA`, thr = CASE.paceThr || 55, msgs = [];
    if (!works) return doAction(id, null, [['info', 'Einstellung', `${en.F}/min, ${en.mA} mA`]]);
    if (en.mA < thr) return failAct(id, lab, `Stimulation mit ${en.mA} mA: Schrittmacher-Spikes ohne Captures, kein tastbarer Puls.`, `Keine Captures: Stromstärke zügig in 10-mA-Schritten steigern (SAA: Start 25 mA), hier Captures ab ${thr} mA.`);
    msgs.push(en.mA < thr + 15 ? ['warn', 'Stromstärke', `Captures ab ${thr} mA – SAA: danach um weitere 15 mA steigern (Sicherheitsabstand), also ${thr + 15} mA.`]
      : ['info', 'Stromstärke', `${en.mA} mA: durchgehende Captures mit Sicherheitsabstand (Schwelle ${thr} mA + 15 mA nach SAA).`]);
    if (en.F !== 70) msgs.push(['warn', 'Frequenz', `${en.F}/min – SAA: Frequenz 70/min.`]);
    doAction(id, null, msgs);
    if (en.F !== 70 && isDone('pacing')) { RUN.fx.hf = (RUN.fx.hf || 0) + (en.F - 70); RUN.v.hf = clampV('hf', RUN.v.hf + (en.F - 70)); updatePlay(); }
  }
  function pressAct(id, sid, alts) {
    const a = ACT[id];
    if (a && a.pick && !RUN.finished) return pickExam(a.pick);   // Schritt 38: IPPAF-Auswahl
    if ((id === 'kardioversion' || id === 'pacing') && energyAsk() && !RUN.finished && !(DOSIS.casePatient(CASE).ageKnown && DOSIS.casePatient(CASE).age < 12)) return askEnergy(id);   // Kinder: keine SAA-Energieangabe
    if (a && a.g === 'sc' && scoreAsk() && SCH_DEF(id) && !RUN.finished) return askScore(id);
    if (a && doseAsk() && doseMap(id) && canRun(a) && !RUN.finished) askDose(id, sid, alts); else doAction(id);
  }

  // ---------- Scores & Schemata selbst berechnen (Einstellung SET.scoreAsk, Standard: an) ----------
  const SCH = window.ET_SCHEMATA || { S: [], FACTS: {}, fits: () => [] };
  const scoreAsk = () => SET.scoreAsk !== false;
  const SCH_DEF = (id) => SCH.S.find(s => s.id === id);
  const NEED_NAME = { hf: 'Herzfrequenz', rr: 'Blutdruck', spo2: 'SpO₂', af: 'Atemfrequenz', gcs: 'Bewusstsein (GCS)', temp: 'Temperatur' };
  // Patient für die Scores: gemessene Werte so, wie sie auf dem Monitor / im Protokoll stehen
  function scorePt() {
    const c = CASE, r = RUN, m = r.meas, P0 = DOSIS.casePatient(c);
    return { age: P0.age, hf: Math.round(r.v.hf), spo2: Math.round(r.v.spo2), rrs: m.rr ? m.rr.s : Math.round(r.v.rrs), af: m.af ? Math.round(m.af.v) : Math.round(r.v.af),
      gcs: m.gcs ? Math.round(m.gcs.v) : Math.round(r.v.gcs), temp: m.temp ? m.temp.v : r.v.temp, o2: ['o2', 'o2nasal', 'cpap', 'beutel', 'o2_tracheo'].some(isDone),
      copd: c.id === 'copd', facts: SCH.FACTS[c.id] || {}, seen: { hf: !!r.seen.hf, rr: !!m.rr, spo2: !!r.seen.spo2, af: !!m.af, gcs: !!m.gcs, temp: !!m.temp },
      // GCS: E/V/M der letzten Bewusstseinsprüfung; Zahl erst nach dem GCS-Werkzeug (gcsN)
      evm: m.gcs ? evmAt(c, m.gcs.v) : null, gcsExact: gcsExact(c), kid: gcsKid(c), gcsN: !!m.gcsN };
  }
  const itemsOf = (def, pt) => def.id === 'news2' && pt.copd ? def.items.map(it => it.k === 'spo2' ? def.spo2Scale2 : it) : def.kidItems && pt.kid ? def.kidItems : def.items;
  const sumOf = (def, items, sel) => def.type === 'input' ? sel.si : items.reduce((s, it) => s + (def.type === 'toggle' ? (sel[it.k] ? it.pts : 0) : (sel[it.k] != null ? it.opts[sel[it.k]][1] : 0)), 0);
  const known = (it, pt) => (!it.need || pt.seen[it.need]) && (!it.need2 || pt.seen[it.need2]);

  function askScore(id) {
    const a = ACT[id], def = SCH_DEF(id), c = CASE, d = $('#scoredlg'), pt = scorePt();
    const items = itemsOf(def, pt), applies = !def.applies || def.applies(c, pt);
    const sel = {}; let auto = false;
    const valTxt = { hf: `${pt.hf}/min`, rr: `${pt.rrs} mmHg`, spo2: `${pt.spo2} %`, af: `${pt.af}/min`, gcs: pt.gcsN && id !== 'gcsscore' ? `GCS ${pt.gcs}` : pt.gcs >= 15 ? 'wach, orientiert' : 'verändert – siehe Befund', temp: `${String(pt.temp.toFixed ? pt.temp.toFixed(1) : pt.temp).replace('.', ',')} °C` };
    const needs = [...new Set(items.flatMap(it => [it.need, it.need2]).filter(Boolean))];
    // Befunde aus dem Einsatz (Untersuchung, Anamnese, Lage) – Grundlage für die eigene Berechnung
    const finds = findsOf();
    const P0 = DOSIS.casePatient(c);
    d.innerHTML = `<form method="dialog" class="ho scd">
      <header class="hohead"><h2 tabindex="-1">${esc(def.name)}</h2><button class="dx" id="sccancel" aria-label="Schließen ohne Ergebnis">×</button></header>
      ${applies ? '' : `<p class="dwarn">${esc(def.na || 'Hier nicht anwendbar.')}</p>`}
      <details class="dinstr" open><summary>Informationen aus dem Einsatz</summary><div class="scinfo">
        <p><b>Patient:</b> ${P0.ageKnown ? DOSIS.ageTxt(P0.age) : 'Alter unbekannt'}${/weiblich/.test(c.alarm) ? ', weiblich' : /männlich/.test(c.alarm) ? ', männlich' : ''}${pt.o2 ? ' · erhält Sauerstoff' : ''}${pt.copd ? ' · COPD (SpO₂-Skala 2)' : ''}</p>
        ${needs.length ? `<ul class="scvals">${needs.map(k => `<li class="${pt.seen[k] ? '' : 'miss'}"><span>${NEED_NAME[k]}</span><b>${pt.seen[k] ? esc(valTxt[k]) : 'nicht gemessen – erst messen'}</b></li>`).join('')}</ul>` : ''}
        <p class="note">${esc(c.alarm)} ${esc(c.scene)}</p>
        ${finds.length ? `<ul class="scfind">${finds.slice(-12).map(l => `<li><span class="m">${pad2(l.m)}′</span> <b>${esc(ET.mitPunkt(l.b))}</b> ${esc(l.x)}</li>`).join('')}</ul>` : '<p class="note">Noch keine Befunde erhoben (Untersuchung, Anamnese).</p>'}
      </div></details>
      <div class="scitems">${def.type === 'toggle' ? items.map(it => `<button type="button" class="scb" data-k="${it.k}" aria-pressed="false">${esc(it.l)}<small>${it.pts > 0 ? '+' : ''}${String(it.pts).replace('.', ',')}</small></button>`).join('')
        : def.type === 'levels' ? items.map(it => `<div class="sclev"><span>${esc(it.l)}</span><div class="scopts">${it.opts.map((o, i) => `<button type="button" class="scb sm" data-k="${it.k}" data-i="${i}" aria-pressed="false">${esc(o[0])}<small>${o[1]}</small></button>`).join('')}</div></div>`).join('')
        : `<label class="dinp"><span>${esc(items[0].l)}</span><span class="pin"><input id="scval" inputmode="decimal" autocomplete="off" placeholder="z. B. 0,8"></span></label>`}${def.type === 'toggle' ? `<button type="button" class="scb scok" id="scallok" aria-pressed="false">${SCH.okTxt(items, sel)}</button>` : ''}</div>
      <div class="hofoot"><div class="scres" id="scres" role="status"><b id="scbig">–</b><span id="sctxt"></span></div>
        <div class="row end"><button class="btn" id="scauto" ${applies ? '' : 'disabled'}>Ausfüllen lassen</button><button class="btn primary" id="scok">Übernehmen</button></div></div>
    </form>`;
    const draw = () => {
      if (def.type === 'input') { const v = parseFloat(($('#scval').value || '').replace(',', '.')); sel.si = isNaN(v) ? null : v; }
      const okB = $('#scallok'); if (okB) { okB.textContent = SCH.okTxt(items, sel); okB.classList.toggle('on', !!sel._ok); okB.setAttribute('aria-pressed', !!sel._ok); }
      $$('.scb[data-k]', d).forEach(b => { const on = b.dataset.i != null ? sel[b.dataset.k] === +b.dataset.i : !!sel[b.dataset.k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      const res = SCH.show(def, items, sumOf(def, items, sel), sel);   // Kritik 22, F1/F2: keine Entwarnung vor der Prüfung
      $('#scbig').textContent = res.big; $('#sctxt').textContent = res.txt;
      $('#scres').classList.toggle('bad', !!res.bad); $('#scres').classList.toggle('good', !res.bad && !res.part && res.big !== '–');
    };
    if ($('#scallok')) $('#scallok').onclick = () => { sel._ok = !sel._ok; draw(); };
    $$('.scb[data-k]', d).forEach(b => b.onclick = () => { auto = false; if (b.dataset.i != null) sel[b.dataset.k] = sel[b.dataset.k] === +b.dataset.i ? null : +b.dataset.i; else sel[b.dataset.k] = !sel[b.dataset.k]; draw(); });
    if ($('#scval')) { $('#scval').oninput = () => { auto = false; draw(); }; $('#scval').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#scok').click(); } }; }
    // Enter im Score-Fenster = „Übernehmen“, nicht „Abbrechen“
    d.querySelector('form').onkeydown = (e) => { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); $('#scok').click(); } };
    // Automatisch: Musterlösung eintragen (nicht gemessene Werte bleiben leer)
    $('#scauto').onclick = (e) => {
      e.preventDefault(); const t = def.truth(pt);
      items.forEach(it => { sel[it.k] = known(it, pt) ? t[it.k] : (def.type === 'toggle' ? false : null); });
      if (def.type === 'input') $('#scval').value = known(items[0], pt) ? String(t.si).replace('.', ',') : '';
      sel._ok = items.every(it => known(it, pt)); auto = true; draw();
    };
    $('#sccancel').onclick = (e) => { e.preventDefault(); d.close(); };
    $('#scok').onclick = (e) => {
      e.preventDefault(); d.close();
      doAction(id, null, applies ? gradeScore(def, items, sel, pt, auto) : []);
    };
    draw(); d.showModal(); d.scrollTop = 0; ET.softFocus(null, d.querySelector('h2'));   // Kritik 20, F8: „×“ oben, Ergebnis und Knöpfe kleben unten
  }
  // Eigene Berechnung mit der Musterlösung vergleichen
  function gradeScore(def, items, sel, pt, auto) {
    const t = def.truth(pt), res = (s) => def.result(sumOf(def, items, s), s, { ...def, items });
    const mine = res(sel), right = {}, wrong = [], miss = [];
    // nur die Summe bewertbar (GCS bei Fällen mit eigenem Befundtext ohne c.evm): Teilwerte stehen im Fall nicht fest
    if (def.totalOnly && !t.exact) {
      if (!items.every(it => known(it, pt))) return [['warn', 'Schema', `${def.name}: Nicht gemessen – erst das Bewusstsein prüfen (GCS).`]];
      const sum = sumOf(def, items, sel), all = items.every(it => sel[it.k] != null);
      if (auto) return [['info', 'Schema', `${def.name} automatisch ausgefüllt: ${mine.big} – ${mine.txt}.`]];
      return all && sum === t.total ? [['info', 'Schema', `${def.name}: deine Berechnung GCS ${sum} – richtig (${mine.txt}).`]]
        : [['warn', 'Schema', `${def.name}: deine Berechnung ${all ? 'GCS ' + sum : 'unvollständig'}, gemessen GCS ${t.total}.`]];
    }
    items.forEach(it => {
      if (!known(it, pt)) { miss.push(NEED_NAME[it.need2 && pt.seen[it.need] ? it.need2 : it.need]); right[it.k] = sel[it.k]; return; }
      right[it.k] = t[it.k];
      const show = (v) => def.type === 'toggle' ? (v ? 'ja' : 'nein') : def.type === 'input' ? (v == null ? '–' : String(v).replace('.', ',')) : (v == null ? '–' : `${it.opts[v][0]} = ${it.opts[v][1]}`);
      const same = def.type === 'input' ? sel.si != null && Math.abs(sel.si - t.si) <= 0.05 : def.type === 'toggle' ? !!sel[it.k] === !!t[it.k] : sel[it.k] === t[it.k];
      if (!same) wrong.push(`${it.l}: du ${show(sel[it.k])}, richtig ${show(t[it.k])}${it.need && it.need !== 'gcs' && pt.seen[it.need] ? ' (' + ({ hf: pt.hf + '/min', rr: pt.rrs + ' mmHg', spo2: pt.spo2 + ' %', af: pt.af + '/min', gcs: 'GCS ' + pt.gcs, temp: pt.temp.toFixed(1).replace('.', ',') + ' °C' }[it.need]) + ')' : ''}`);
    });
    const ok = res(right), out = [];
    const missTxt = miss.length ? ` Nicht gemessen: ${[...new Set(miss)].join(', ')} – erst messen.` : '';
    if (auto) { const z = SCH.show(def, items, sumOf(def, items, sel), sel); out.push(['info', 'Schema', `${def.name} automatisch ausgefüllt: ${z.big === '–' ? 'noch kein Ergebnis' : `${z.big} – ${z.txt}`}.${missTxt}`]); }
    else if (!wrong.length) out.push([miss.length ? 'warn' : 'info', 'Schema', `${def.name}: deine Berechnung ${mine.big} – richtig (${mine.txt}).${missTxt}`]);
    else out.push(['warn', 'Schema', `${def.name}: deine Berechnung ${mine.big}, richtig wäre ${ok.big} (${ok.txt}). ${wrong.join('; ')}.${missTxt}`]);
    return out;
  }

  // ---------- Scores & Schemata im Fall: Berechnung aus den gemessenen Werten ----------
  const SEEN_NAME = { af: 'Atemfrequenz', spo2: 'SpO₂', hf: 'Herzfrequenz (Puls / Monitor)', rr: 'Blutdruck', gcs: 'Bewusstsein (GCS)', temp: 'Temperatur' };
  const missing = (r, keys) => keys.filter(k => !r.seen[k]).map(k => SEEN_NAME[k]);
  const V = (r, k) => Math.round(r.v[k]);
  const fmt = (x) => String(x).replace('.', ',');
  const ageOf = (c) => { const m = String(c.alarm).match(/(\d+)\s*Jahre/); return m ? +m[1] : null; };
  const needMsg = (name, miss) => `${name}: Erst messen – es fehlen noch ${miss.join(', ')}.`;
  const SCALC = {
    // Atemweg nach Prüfungswissen 11.4.3 / 11.4.4 (Schutzreflexe aus dem GCS: Grundlagen)
    lidreflex(c, r) {
      const s = reflexOf(c, r);
      return { t: s === 'vorhanden' ? 'Lidschlussreflex vorhanden: Beim Berühren der Wimpern schließt sich das Lid. Schutzreflexe erhalten.'
        : s === 'abgeschwächt' ? 'Lidschlussreflex abgeschwächt: Das Lid zuckt nur träge. Schutzreflexe vermindert – Aspirationsgefahr, ein Guedel-Tubus würde nicht toleriert.'
        : 'Lidschlussreflex erloschen: keine Reaktion. Schutzreflexe fehlen – Atemweg aktiv sichern, Aspirationsgefahr.' };
    },
    guedel(c, r) {
      const s = reflexOf(c, r);
      if (s !== 'erloschen') return { t: 'Guedel-Tubus eingelegt: Der Patient würgt und wehrt ab, du entfernst ihn wieder.', err: `Guedel-Tubus nur bei tief Bewusstlosen mit erloschenen Schutzreflexen – sonst Erbrechen, Aspiration, Laryngospasmus. Hier: Schutzreflexe ${s}. Alternative: Wendl-Tubus.` };
      return { t: 'Guedel-Tubus (Größe Mundwinkel bis Ohrläppchen) eingelegt und toleriert: Schutzreflexe erloschen. Kein Aspirationsschutz.',
        ...(isDone('agb') || isDone('absaugen') ? {} : { warn: 'Vor dem Guedel-Tubus soll die Absaugbereitschaft hergestellt sein (Erbrechen).' }) };
    },
    wendl(c, r) {
      const res = r.v.gcs >= 14.5 ? { t: 'Wendl-Tubus eingelegt. Der Patient ist wach und empfindet ihn als unangenehm.', warn: 'Wacher Patient mit freiem Atemweg: kein Wendl-Tubus nötig.' }
        : { t: 'Wendl-Tubus (Größe Nasenspitze bis Ohrläppchen, mit Gleitgel) eingelegt und toleriert. Die Atmung wird freier.' };
      if (c.sb && !res.warn) res.warn = 'V.a. Schädelbasis- / Mittelgesichtsverletzung: Wendl-Tubus nur mit Vorsicht (keine absolute Kontraindikation).';
      return res;
    },
    qsofa(c, r) {
      const miss = missing(r, ['af', 'rr', 'gcs']); if (miss.length) return needMsg('qSOFA', miss);
      const af = V(r, 'af'), rrs = V(r, 'rrs'), g = V(r, 'gcs');
      const p = (af >= 22) + (rrs <= 100) + (g < 15);
      return { t: `qSOFA ${p} / 3: AF ${af}/min (${af >= 22 ? '+1' : '0'}), RRsys ${rrs} mmHg (${rrs <= 100 ? '+1' : '0'}), ${gcsWord(r, g)} (${g < 15 ? '+1' : '0'}). ${p >= 2 ? 'Positiv (≥ 2): hohes Risiko – bei Infektverdacht BPR Sepsis.' : 'Unter 2 Punkten: schließt eine Sepsis nicht aus – NEWS2 ergänzen.'}` };
    },
    news2(c, r) {
      const miss = missing(r, ['af', 'spo2', 'rr', 'hf', 'gcs', 'temp']); if (miss.length) return needMsg('NEWS2', miss);
      const af = V(r, 'af'), sp = V(r, 'spo2'), rrs = V(r, 'rrs'), hf = V(r, 'hf'), g = V(r, 'gcs'), t = r.v.temp;
      const o2 = ['o2', 'o2nasal', 'cpap', 'beutel', 'o2_tracheo'].some(isDone);
      const copd = c.id === 'copd' || (c.risk && c.risk.copd);
      const pAf = af <= 8 ? 3 : af <= 11 ? 1 : af <= 20 ? 0 : af <= 24 ? 2 : 3;
      const pSp = !copd ? (sp <= 91 ? 3 : sp <= 93 ? 2 : sp <= 95 ? 1 : 0)
        : (sp <= 83 ? 3 : sp <= 85 ? 2 : sp <= 87 ? 1 : sp <= 92 || !o2 ? 0 : sp <= 94 ? 1 : sp <= 96 ? 2 : 3);
      const pO2 = o2 ? 2 : 0;
      const pT = t <= 35 ? 3 : t <= 36 ? 1 : t <= 38 ? 0 : t <= 39 ? 1 : 2;
      const pRr = rrs <= 90 ? 3 : rrs <= 100 ? 2 : rrs <= 110 ? 1 : rrs <= 219 ? 0 : 3;
      const pHf = hf <= 40 ? 3 : hf <= 50 ? 1 : hf <= 90 ? 0 : hf <= 110 ? 1 : hf <= 130 ? 2 : 3;
      const pB = g < 15 ? 3 : 0;
      const parts = [pAf, pSp, pO2, pT, pRr, pHf, pB], sum = parts.reduce((a, b) => a + b, 0), red = parts.some(x => x === 3);
      const lvl = sum >= 7 ? 'hohes Risiko (Red Flag)' : sum >= 5 ? 'moderates Risiko – Trigger BPR Sepsis bei Infektverdacht' : 'leichtes Risiko';
      return { t: `NEWS2 ${sum} Punkte: AF ${af} (${pAf}), SpO₂ ${sp} % ${copd ? 'Skala 2 ' : ''}(${pSp}), O₂ ${o2 ? 'ja' : 'nein'} (${pO2}), Temp ${fmt(t.toFixed(1))} °C (${pT}), RRsys ${rrs} (${pRr}), HF ${hf} (${pHf}), Bewusstsein ${g < 15 ? 'verändert' : 'wach'} (${pB}). → ${lvl}.${red && sum < 5 ? ' Achtung: 3 Punkte in einem Einzelparameter = mindestens moderates Risiko.' : ''}` };
    },
    si(c, r) {
      const miss = missing(r, ['hf', 'rr']); if (miss.length) return needMsg('Schockindex', miss);
      const hf = V(r, 'hf'), rrs = V(r, 'rrs'), si = hf / rrs;
      return { t: `Schockindex = ${hf} / ${rrs} = ${fmt(si.toFixed(2))}. ${si >= 1 ? 'Ab 1,0: manifester Schock.' : si > 0.9 ? 'Über 0,9: Schockgefahr (Schockraum-Kriterium).' : 'Normal (0,5–0,7) bis grenzwertig.'}` };
    },
    spesi(c, r) {
      const miss = missing(r, ['hf', 'rr', 'spo2']); if (miss.length) return needMsg('sPESI', miss);
      const age = ageOf(c), hf = V(r, 'hf'), rrs = V(r, 'rrs'), sp = V(r, 'spo2'), rk = c.risk || {};
      const items = [['Alter > 80', age != null && age > 80], ['Krebserkrankung', !!rk.tumor], ['chron. Herz- / Lungenerkrankung', !!(rk.herzlunge || rk.copd || c.id === 'copd')], ['HF ≥ 110', hf >= 110], ['RRsys < 100', rrs < 100], ['SpO₂ < 90 %', sp < 90]];
      const p = items.filter(x => x[1]).length;
      return { t: `sPESI ${p}: ${items.map(([l, ok]) => `${l} ${ok ? '+1' : '0'}`).join(', ')}${age != null ? ` (Alter ${age})` : ''}.${isDone('sampler') ? '' : ' Tumor / Vorerkrankungen: Anamnese noch nicht erhoben.'} ${p >= 1 ? '≥ 1: erhöhtes 30-Tage-Risiko (ca. 10,5 %).' : '0: niedriges Risiko.'} Heparin durch den NotSan nur bei Wells ≥ 5 UND sPESI ≥ 1.` };
    },
    wells(c, r) {
      const hf = r.seen.hf ? V(r, 'hf') : null;
      return { t: `Wells (LAE): Hier besteht kein klinischer Verdacht auf eine Lungenembolie – keine TVT-Zeichen, keine OP / Immobilisation, keine frühere TVT / LAE, keine Hämoptyse, kein Tumor bekannt, andere Diagnose wahrscheinlicher.${hf != null ? ` HF > 100: ${hf > 100 ? '1,5' : '0'}.` : ''} → unter 5 Punkten (LAE unwahrscheinlich).` };
    },
    wellstvt() { return 'Wells (TVT): Keine Beinschwellung, kein Druckschmerz entlang der tiefen Venen, keine Umfangsdifferenz – keine Hinweise auf eine tiefe Venenthrombose.'; },
    nexus(c) { return /Trauma|Sturz|Unfall/i.test(c.cat + ' ' + c.alarm + ' ' + c.title) ? 'NEXUS: Bitte die fünf Kriterien am Patienten prüfen (Mittelliniendruckschmerz, Neurologie, GCS 15, Intoxikation, ablenkende Verletzung).' : 'NEXUS: Kein Trauma – die HWS-Kriterien sind hier nicht anwendbar.'; },
    apgar() { return 'APGAR: Hier gibt es kein Neugeborenes zu beurteilen.'; },
    gcsscore(c, r) {
      const miss = missing(r, ['gcs']); if (miss.length) return needMsg('GCS', miss);
      const g = Math.round(r.meas.gcs ? r.meas.gcs.v : r.v.gcs), x = evmAt(c, g);   // Wert der letzten Bewusstseinsprüfung
      return { t: `GCS ${g}${gcsExact(c) ? ` (E${x[0]} V${x[1]} M${x[2]}${gcsKid(c) ? ', Kinder-GCS' : ''})` : ''}${g >= 15 ? ': wach, orientiert.' : `: ${g >= 13 ? 'leichtes' : g >= 9 ? 'mittelschweres' : 'schweres'} SHT nach GCS.${g <= 8 ? ' Red Flag: Schutzreflexe gefährdet, Atemweg sichern.' : ''}`}` };
    },
    befastscore(c) {
      const t = (c.res && c.res.befast) ? (typeof c.res.befast === 'string' ? c.res.befast : c.res.befast.t) : 'Balance, Eyes, Face, Arms, Speech unauffällig.';
      return `BE-FAST: ${t}`;
    }
  };

  // ======================= Fall spielen =======================
  let MON = null, curGroup = 'org', showLog = true;
  // Gruppen-Knöpfe: aktiv sichtbar und für Screenreader (Impeccable F22)
  const grpOn = (x, on) => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); };
  // Blindmodus (Fahrplan 25 Teil 5): eigene Adresse, damit die Fall-id die Diagnose nicht verrät; bevorzugt ungespielte / schwache Fälle
  let NEW_BLIND = false;
  ET.fcNewBlind = () => { NEW_BLIND = true; };
  ET.fcDropMemory = () => { RUN = null; CASE = null; UNDO = []; };   // Selbsttest: Neuladen nachstellen (Lauf nur noch in localStorage)
  // für Heute → „Fall fortsetzen“: { href, title, t } oder null
  ET.savedCase = () => { const sv = savedRun(); return sv && { href: sv.run.blind ? '#/fall/zufall' : '#/fall/' + sv.c.id, title: sv.run.blind ? 'Zufallsfall' : sv.c.title, t: sv.run.t || 0, blind: !!sv.run.blind }; };   // Startseite „🎲 Zufälliger Einsatz“ (Fahrplan 28)
  function pickBlind() {
    const lastId = (P.runs[P.runs.length - 1] || {}).id, pool = CASES.filter(c => c.id !== lastId);
    const wt = (c) => P.best[c.id] == null || P.best[c.id] < 65 ? 3 : 1, sum = pool.reduce((a, c) => a + wt(c), 0);
    let x = Math.random() * sum; for (const c of pool) { x -= wt(c); if (x < 0) return c; } return pool[0];
  }
  // Kritik 20, F4: Es gibt einen Speicherplatz für den laufenden Fall. Ein anderer offener Fall würde mit der ersten Maßnahme still überschrieben → vorher fragen.
  // „Abbrechen“ und Schließen ohne Antwort (Esc, Zurück-Geste) verwerfen nichts und führen zur Fallliste.
  function offenerFall() {
    const sv = savedRun(); if (!sv || RUN.log.length) return;   // Lauf mit Einträgen = der gespeicherte selbst
    const pf = sv.run.blind && ET.praxisFall && ET.praxisFall(sv.c.id), name = pf ? 'dein Prüfungsfall' : sv.run.blind ? 'ein Zufallsfall' : `„${sv.c.title}“`;
    ET.ask(`Noch offen: ${name}, Minute ${sv.run.t || 0}. Verwerfen und diesen Fall beginnen?`, 'Verwerfen', 'Fall fortsetzen', 'weg', 'Abbrechen').then(ok => {
      if (ok) { const jetzt = savedRun(); if (jetzt && jetzt.at === sv.at) try { localStorage.removeItem(RUN_KEY); } catch (e) { } ET.headFocus($('.playbar .pt .hb, .playbar .pt b')); return; }
      if ($('#askdlg').returnValue !== 'no') { location.hash = '#/faelle'; return; }
      const h = sv.run.blind && !pf ? '#/fall/zufall' : '#/fall/' + sv.c.id;
      if (!restoreRun(() => true)) return;
      if (location.hash === h) ET.render(); else location.hash = h;
    });
  }
  route(/^\/fall\/([\w-]+)$/, (id) => {
    if (id === 'zufall') {
      const keep = !NEW_BLIND && ((RUN && RUN.blind && !RUN.finished) || restoreRun(sv => !!sv.run.blind));
      if (!keep) { NEW_BLIND = false; startCase(pickBlind()); RUN.blind = true; }
      curGroup = 'org'; renderPlay(); offenerFall(); return;
    }
    const c = CASES.find(x => x.id === id);
    if (!c) { app().innerHTML = `<div class="pagehead keinfall"><a class="btn ghost sm" href="#/faelle">← Fälle</a><h1>Fall nicht gefunden</h1><p>Diesen Fall gibt es nicht oder nicht mehr.</p></div><div class="row"><a class="btn primary" href="#/faelle">Zu den Fällen</a></div>`; return; }
    // gespeicherter, nicht abgeschlossener Durchgang dieses Falls (z.B. nach Neuladen) wird fortgesetzt
    const px = !!(ET.praxisFall && ET.praxisFall(id));   // Fall der laufenden praktischen Prüfung: Titel und Schwierigkeit verborgen
    if (!RUN || CASE !== c || RUN.finished) { if (!restoreRun(sv => sv.c === c && (px || !sv.run.blind))) startCase(c); }
    if (px) RUN.blind = true;
    curGroup = 'org';
    renderPlay();
    offenerFall();
  });

  function monitorRhythm() {
    const r = RUN; let base = r.rhEv || CASE.rhythm || 'sinus';   // r.rhEv: Rhythmuswechsel durch ein Ereignis (events[].rh)
    (CASE.rhythmAfter || []).forEach(x => { if (isDone(x.after) && (r.rhEvT == null || (r.lt || {})[x.after] >= r.rhEvT)) base = x.r; });
    if (['sinus', 'tachy', 'brady'].includes(base)) return r.v.hf > 100 ? 'tachy' : r.v.hf < 60 ? 'brady' : 'sinus';
    return base;
  }

  // Ein EKG-Ausdruck: 12-Kanal (aktueller Rhythmus + ST-Muster des Falls) oder Rhythmusstreifen
  function ekgHTML(e, i, all) {
    const strip = e.k === 'strip', head = strip ? (e.ar ? 'Rhythmusstreifen (kein 12-Kanal-EKG möglich)' : 'Rhythmusstreifen') : '12-Kanal-EKG';
    const svg = strip ? EKG.stripSVG(e.rh, { hf: e.hf, dur: 8 }) : EKG.twelveSVG(EKG.INFARCT[CASE.ekg12] ? CASE.ekg12 : 'normal', e.hf, e.rh);
    const note = strip ? 'Befunde selbst: Frequenz, Regelmäßigkeit, P-Wellen, QRS-Breite.' : 'Befunde selbst: Rhythmus, Frequenz, QRS-Breite, ST-Hebungen und -Senkungen.';
    const body = `<div class="strip zoomable" tabindex="0">${svg}</div><p class="note">${note} Antippen zum Vergrößern.</p>`;
    return i === all.length - 1 ? `<div class="ekgp" data-k="${e.k}"><h2>${head} <small>Minute ${pad2(e.t)}</small></h2>${body}</div>`
      : `<details class="ekgp" data-k="${e.k}"><summary>${head} · Minute ${pad2(e.t)}</summary>${body}</details>`;
  }
  // Rhythmusstreifen vom Monitor drucken: kostet keine Zeit, landet bei den EKG-Ausdrucken
  function printStrip() {
    const r = RUN; if (!r.seen.ekg || r.finished) return;
    snapshot('Rhythmusstreifen');
    r.ekgs.push({ t: r.t, rh: monitorRhythm(), hf: Math.round(r.v.hf), k: 'strip' });
    logIt('info', 'Rhythmusstreifen', 'Vom Monitor ausgedruckt.', { ekg: 1 });
    updatePlay();
  }

  // Erklärung zur blauen Kurve am Monitor (1.196.0) – kostet keine Einsatzzeit, steht nicht im Protokoll; ausführlich: Lernseite tf2-unters
  function plethHelp() {
    const d = $('#pldlg'); if (!d) return;
    d.innerHTML = `<form method="dialog" class="ho plh">
      <header class="hohead"><h2 tabindex="-1">Pleth: die Pulskurve</h2><button class="dx" value="cancel" aria-label="Schließen">×</button></header>
      <p>Pleth steht für <b>Plethysmogramm</b>. Der SpO₂-Sensor misst, wie sich die Blutmenge im Finger mit jedem Herzschlag ändert. Jede Welle ist ein Puls, der dort ankommt.</p>
      <ul>
        <li><b>Gleichmäßige, klare Wellen:</b> Das Signal ist gut, der SpO₂-Wert ist verwertbar.</li>
        <li><b>Flache oder zackige Kurve:</b> Dem SpO₂-Wert nicht trauen. Sensor, Kälte, Bewegung, dunklen Nagellack und Durchblutung (Schock) prüfen.</li>
        <li><b>QRS ohne Welle:</b> Dieser Schlag kommt am Finger kaum an. Puls tasten.</li>
      </ul>
      <p><b>Grenzen:</b> Die Kurve misst keinen Blutdruck und ersetzt das Pulstasten nicht. Bei CO-Vergiftung ist der SpO₂-Wert trotz guter Kurve falsch normal.</p>
      <p class="note">In der App ist die Kurve vereinfacht: Die Wellen sind immer gleich hoch, nur bei einer VT schwächer.</p>
      <div class="row"><button class="btn primary" value="cancel">Zurück zum Fall</button></div>
    </form>`;
    d.showModal(); ET.softFocus(null, d.querySelector('h2'));
  }

  function renderPlay() {
    const c = CASE;
    app().innerHTML = `
    <div class="playbar">
      <a class="btn ghost sm" href="#/faelle" aria-label="Zurück zu den Fällen">←</a>
      <div class="pt">${RUN.blind ? `<b>${ET.praxisFall && ET.praxisFall(c.id) ? 'Prüfungsfall' : 'Zufallsfall'}</b><span>Titel und Diagnose verborgen</span>` : `<h1 class="hb">${esc(c.title)}</h1><span>${LVL[c.level]}</span>`}</div>
      <div class="clock" id="clock" title="Einsatzzeit">00′</div>
      <button class="btn sm" id="finish" aria-keyshortcuts="U">Übergabe</button>
      <div class="minivit" id="minivit" aria-hidden="true" hidden></div>
      <div class="logbar" id="logbar" role="button" tabindex="0" aria-expanded="false" aria-controls="logdrop"><span class="lgt"><span class="lgw">Protokoll </span>▾</span><span class="lastlog" id="lastlog">Noch keine Maßnahmen.</span></div>
      <ol class="logdrop" id="logdrop" hidden></ol>
    </div>
    <div class="play">
      <div class="col-l">
        <details class="panel scene" ${Object.keys(RUN.done).length ? '' : 'open'}><summary><b>Alarmierung</b><span class="scsum">${esc(c.alarm)}</span></summary><p class="alarm">${esc(c.alarm)}</p><p>${esc(c.scene)}</p></details>
        <section class="monitor" aria-label="Patientenmonitor">
          <canvas id="mon" role="img" aria-label="Monitorkurven; die Werte stehen als Text daneben"></canvas>
          <p class="monnc">Kurven erscheinen, sobald EKG, SpO₂ oder Kapnografie angeschlossen sind.</p>
          <div class="nums" id="nums"></div>
          <div class="mon-tools"><button class="mt" id="beep" aria-pressed="${SET.beep}">${ET.ico(SET.beep ? '🔊' : '🔈')} Ton</button><button class="mt" id="strip" hidden title="Rhythmusstreifen ausdrucken – kostet keine Zeit">${ET.ico('🖨')} Streifen drucken</button><span class="nibpw" id="nibpw" hidden><select class="mt" id="nibp" title="Automatische Blutdruckmessung – kostet keine Zeit" aria-label="Automatische Blutdruckmessung (NIBP), Intervall"><option value="0">NIBP auto: aus</option><option value="3">NIBP alle 3 min</option><option value="5">NIBP alle 5 min</option><option value="10">NIBP alle 10 min</option></select></span></div>
        </section>
        <p class="monoff">Monitor: noch nichts angeschlossen.</p>
        <details class="panel twelve-wrap" id="twelve" hidden></details>
        <section class="panel log" id="logp"><h2 class="sh">Einsatzprotokoll</h2><ol id="log"></ol></section>
      </div>
      <div class="col-r">
        <div class="casetools"><button type="button" class="btn sm" id="undo" aria-keyshortcuts="Z" disabled>Rückgängig</button></div>
        <div class="edbar" id="edbar" hidden></div>
        <p class="hint" id="acthint">Jede Maßnahme kostet Zeit. Vitalwerte siehst du erst, wenn du sie misst oder das Gerät angeschlossen ist.</p>
        <p class="hint kbdh">Tastatur: <kbd>/</kbd> Maßnahme suchen · <kbd>Z</kbd> Rückgängig · <kbd>P</kbd> Protokoll · <kbd>E</kbd> Einschätzung · <kbd>U</kbd> Übergabe</p>
        <div class="actsearch"><input id="actq" type="search" autocomplete="off" aria-keyshortcuts="/" placeholder="Maßnahme suchen" aria-label="Maßnahme in allen Gruppen suchen, z. B. Zugang, Puls, Adrenalin"></div>
        <nav class="groups" id="groups" role="group" aria-label="Maßnahmen-Gruppen">${GROUPS.map(g => `<button type="button" class="grp ${g[0] === curGroup ? 'on' : ''}" aria-pressed="${g[0] === curGroup}" data-g="${g[0]}"><span class="gk">${({ sc: ET.ico('🧮'), med: ET.ico('💊') })[g[0]] || g[1]}</span><span class="gl">${g[2]}</span></button>`).join('')}</nav>
        <div class="acts" id="acts"></div>
        <details class="casesets"><summary>Fall-Einstellungen</summary>
        <label class="pchk hint"><input type="checkbox" id="doseAsk" ${doseAsk() ? 'checked' : ''}> Bei Medikamenten die Dosis abfragen (Anweisung lesen, Dosis eingeben – überspringbar)</label>
        <label class="pchk hint"><input type="checkbox" id="scoreAsk" ${scoreAsk() ? 'checked' : ''}> Scores & Schemata selbst ausfüllen (mit „Ausfüllen lassen“, ★ = passt zum Fall)</label>
        <label class="pchk hint"><input type="checkbox" id="flAsk" ${firstLook() ? 'checked' : ''}> Patient selbst einschätzen: Ersteindruck zu Beginn, kritisch / nicht kritisch nach dem &lt;c&gt;ABCDE</label>
        <label class="pchk hint"><input type="checkbox" id="enAsk" ${energyAsk() ? 'checked' : ''}> Energie bei Kardioversion / Pacing selbst eingeben (Joule, Frequenz, mA)</label>
        <div class="row"><button type="button" class="btn ghost sm" id="restart">Fall neu starten</button><button type="button" class="btn ghost sm" id="discard">Abbrechen ohne Wertung</button></div>
        </details>
      </div>
      <nav class="casebar" aria-label="Fall-Steuerung"><button type="button" class="btn" id="undo2" disabled>Rückgängig</button><button type="button" class="btn" id="jump">Maßnahmen</button><button type="button" class="btn" id="finish2">Übergabe</button></nav>
    </div>
    <div class="fbtoast" id="fbt" aria-live="polite" hidden></div><div class="sr-only" id="mlive" role="status" aria-live="polite"></div><div class="sr-only" id="malarm" role="alert"></div>
    <dialog id="handover" class="dlg"></dialog>
    <dialog id="dosedlg" class="dlg"></dialog>
    <dialog id="scoredlg" class="dlg"></dialog>
    <dialog id="formdlg" class="dlg"></dialog>
    <dialog id="endlg" class="dlg"></dialog>
    <dialog id="edlg" class="dlg"></dialog>
    <dialog id="pldlg" class="dlg"></dialog>`;
    $('#doseAsk').onchange = () => { SET.doseAsk = $('#doseAsk').checked; store.set('et-settings', SET); drawActs(); };
    $('#scoreAsk').onchange = () => { SET.scoreAsk = $('#scoreAsk').checked; store.set('et-settings', SET); drawActs(); };
    $('#flAsk').onchange = () => { SET.firstLook = $('#flAsk').checked; store.set('et-settings', SET); updatePlay(); };
    $('#enAsk').onchange = () => { SET.energyAsk = $('#enAsk').checked; store.set('et-settings', SET); };
    RUN.shown = RUN.log.length;
    $$('#groups .grp').forEach(b => b.onclick = () => { actQ = ''; $('#actq').value = ''; curGroup = b.dataset.g; $$('#groups .grp').forEach(x => grpOn(x, x === b)); drawActs(); });
    // Suche über alle Gruppen (Escape leert die Suche)
    actQ = '';
    $('#actq').oninput = () => { actQ = $('#actq').value.trim(); $$('#groups .grp').forEach(x => grpOn(x, !actQ && x.dataset.g === curGroup)); drawActs(); };
    $('#actq').onfocus = (e) => { if (e.target.value) setTimeout(() => e.target.select(), 0); };
    $('#actq').onkeydown = (e) => { if (e.key === 'Escape') { $('#actq').value = ''; $('#actq').oninput(); } };
    $('#finish').onclick = $('#finish2').onclick = openHandover;
    $('#undo').onclick = $('#undo2').onclick = undoStep;
    // Handy: untere Fall-Leiste springt zwischen Monitor und Maßnahmen (Impeccable Kritik 5, F13)
    const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    $('#jump').onclick = () => { if ($('#jump').dataset.to === 'mon') window.scrollTo({ top: 0, behavior: smooth() }); else { const pb = $('.playbar'), mv = $('#minivit'), y = $('.actsearch').getBoundingClientRect().top + scrollY - pb.offsetHeight - (mv && mv.hidden ? 44 : 0) - 8; window.scrollTo({ top: Math.max(0, y), behavior: smooth() }); } };   // Leiste wächst um die Vitalwerte, sobald der Monitor aus dem Bild ist
    $('#restart').onclick = restartCase; $('#discard').onclick = discardCase;
    // Kritik 7, F22: Tastenkürzel am Computer – nicht beim Tippen, nicht bei offenem Fenster, nur im laufenden Fall
    if (!ET.caseKeys) { ET.caseKeys = true; document.addEventListener('keydown', (e) => {
      if (!document.body.classList.contains('playing') || !document.getElementById('actq') || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const k = e.key.toLowerCase(), clk = (id) => { const b = document.getElementById(id); if (b && !b.disabled && !b.hidden) { e.preventDefault(); b.click(); } };
      if (k === '/' || k === 's') { e.preventDefault(); document.getElementById('actq').focus(); } else if (k === 'z') clk('undo'); else if (k === 'p') clk('logbar'); else if (k === 'e') clk('edbtn'); else if (k === 'u' || k === 'ü') clk('finish');
    }); }
    // Einsatzprotokoll-Leiste: immer sichtbar, Antippen klappt das ganze Protokoll auf / zu
    const tglLog = () => { const dr = $('#logdrop'), open = dr.hidden; dr.hidden = !open; $('#logbar').setAttribute('aria-expanded', open); $('#logbar .lgt').innerHTML = `<span class="lgw">Protokoll </span>${open ? '▴' : '▾'}`; updatePlay(); };
    $('#logbar').onclick = tglLog; $('#logbar').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tglLog(); } };
    $('#strip').onclick = printStrip;
    $('#nibp').onchange = () => { const v = +$('#nibp').value; RUN.nibp = v; logIt('info', 'NIBP', v ? `Automatische Messung alle ${v} Minuten.` : 'Automatische Messung aus.'); updatePlay(); };
    $('#beep').onclick = () => { SET.beep = !SET.beep; store.set('et-settings', SET); MON.setBeep(SET.beep); $('#beep').innerHTML = ET.ico(SET.beep ? '🔊' : '🔈') + ' Ton'; $('#beep').setAttribute('aria-pressed', SET.beep); };
    MON = EKG.Monitor($('#mon'), () => ({ rhythm: monitorRhythm(), hf: RUN.v.hf, spo2: RUN.v.spo2, showEkg: !!RUN.seen.ekg, showPleth: !!RUN.seen.spo2,
      showCapno: !!RUN.seen.etco2, etco2: RUN.v.etco2, af: RUN.v.af, capForm: CASE.kapnoForm }));
    MON.setBeep(SET.beep);
    // Vitalwerte-Leiste in der Kopfleiste, sobald die Monitor-Kacheln aus dem Bild sind (Impeccable Kritik 4, F3)
    let vitIO = null; monIn = true;
    if ('IntersectionObserver' in window) {
      vitIO = new IntersectionObserver(([e]) => { monIn = e.isIntersecting; syncMini(); }, { rootMargin: '-150px 0px 0px 0px' });
      vitIO.observe($('#nums'));
    }
    ET.setCleanup(() => { MON && MON.stop(); MON = null; vitIO && vitIO.disconnect(); });
    drawActs(); updatePlay();
  }
  // ---------- Rx: ein Knopf je Medikament (nur der Name), Darreichungsform wird danach gewählt ----------
  const RX_FORM = {
    ass: 'Injektion i.v.', ass_oral: 'Tablette oral', heparin: 'Injektion i.v.', nitro: 'Spray sublingual',
    salbu: 'Inhalation (Vernebler)', ipra: 'Inhalation (Vernebler)', predni: 'Injektion i.v.', prednison_rek: 'Zäpfchen rektal',
    adre_im: 'Injektion i.m. (unverdünnt, 1 mg/ml)', adre_neb: 'Inhalation (Vernebler)', adre_brady: 'Bolus i.v. verdünnt (1 mg / 100 ml)', adre_rea: 'Bolus i.v. / i.o. (1 mg/ml)',
    dimetinden: 'Injektion i.v.', glukose: 'Injektion i.v. (in laufende VEL)', glukose_oral: 'Gel / Saft oral', txa: 'Kurzinfusion i.v.',
    esketamin: 'Injektion i.v.', esketamin_nasal: 'nasal (MAD) / i.m.', paracetamol: 'Kurzinfusion i.v.', fieber_rek: 'Zäpfchen rektal',
    dimenhydrinat: 'Injektion i.v.', dimenhydrinat_rek: 'Zäpfchen rektal', nalbuphin: 'Injektion i.v.', nalbuphin_nasal: 'nasal (MAD) / i.m.',
    butylscop: 'Injektion i.v.', morphin: 'Injektion i.v. (fraktioniert)', fentanyl: 'Injektion i.v. (fraktioniert)', fentanyl_nasal: 'nasal (MAD) / i.m.',
    midazolam: 'nasal (MAD)', midazolam_kind: 'buccal / nasal (Kind)', midazolam_buccal: 'buccal (Applikationsspritze)', midazolam_iv: 'Injektion i.v.',
    midazolam_im: 'Injektion i.m.', midazolam_analgo: 'Injektion i.v., 1–2 mg (mit Esketamin)', atropin: 'Injektion i.v.', urapidil: 'Injektion i.v. (titriert)',
    furosemid: 'Injektion i.v.', naloxon: 'Injektion i.v. (fraktioniert)', glucagon: 'Injektion i.m.', glucagon_nasal: 'Nasenpulver (nasal)',
    ibuprofen: 'Saft / Zäpfchen', ibuprofen_iv: 'Kurzinfusion i.v.', metoprolol: 'Injektion i.v.', amiodaron: 'Bolus i.v. / i.o.', lidocain: 'Bolus i.v. / i.o.'
  };
  // Kritik 10, F15: Medikamente im Fall nach Indikation (wie die Ordner im Tab Einsatz steht ein Medikament in jeder passenden Gruppe)
  const DRUG_GROUPS = [['Schmerz, Sedierung, Krampfanfall', ['esketamin', 'fentanyl', 'morphin', 'nalbuphin', 'paracetamol', 'ibuprofen', 'butylscopolamin', 'midazolam']],
    ['Kreislauf & Rhythmus', ['adre', 'amiodaron', 'lidocain', 'atropin', 'metoprolol', 'urapidil']], ['Herz & Gefäße', ['ass', 'heparin', 'nitro', 'furosemid']],
    ['Atemwege & Allergie', ['salbu', 'ipra', 'adre', 'predni', 'dimetinden']], ['Stoffwechsel & Gegenmittel', ['glukose', 'glucagon', 'naloxon']], ['Übelkeit & Blutung', ['dimenhydrinat', 'txa']]];
  const RECENT_KEY = 'et-recentdrugs';   // zuletzt in beendeten Fällen gegebene Medikamente (max. 4), ändert sich nicht während des Falls
  const drugOfAct = (id) => (DOSIS.ACT_DOSE[id] || {}).d || ({ glukose_oral: 'glukose' })[id] || id;
  const drugName = (dr) => ((ET.DRUGS || []).find(x => x.id === dr) || { name: (ACT[dr] || { l: dr }).l }).name;
  // Kritik 12, F21: Ersteindruck nach der Einstiegsfrage nicht mehr als Maßnahme anbieten
  const visibleActs = (g) => ACTIONS.filter(a => a.g === g && !a.sub && !a.hide && !(a.id === 'ersteindruck' && RUN && RUN.fl != null) && (!a.kit || [].concat(a.kit).some(k => (CASE.kits || []).includes(k))));
  // Auswahl wie im Dosisrechner: nach Indikation gruppiert, je Weg ein Eintrag (Anwendungen aus data/dosis.js).
  // Deckt mehr als ein Knopf denselben Weg ab (z.B. Midazolam nasal: Erwachsene / Kind), wird passend zum Patienten gewählt.
  function formOptions(dr) {
    const acts = visibleActs('med').filter(a => drugOfAct(a.id) === dr), kid = DOSIS.casePatient(CASE).age < 18;
    const schemesOf = (id) => { const m = DOSIS.ACT_DOSE[id]; return m ? (typeof m.s === 'function' ? m.s(CASE) : m.s) : []; };
    // Jeder Weg nur einmal: gleicher Weg bei mehreren Anwendungen (Midazolam i.v.: Krampfanfall / Analgosedierung)
    // → ein Eintrag mit mehreren Anwendungen; die passende wird aus dem Fall gewählt, im Dosis-Fenster änderbar
    const opts = [], used = new Set();
    (DOSIS.D[dr] || []).forEach(s => {
      const cands = acts.filter(a => schemesOf(a.id).includes(s.id)); if (!cands.length) return;
      const pref = (a) => (/_kind$/.test(a.id) ? (kid ? 0 : 2) : 1) + (a.alias ? 0.5 : 0);
      const a = cands.slice().sort((x, y) => pref(x) - pref(y))[0]; cands.forEach(x => used.add(x.id));
      const route = (s.l.includes(' – ') ? s.l.split(' – ')[1] : s.l).replace(/\s*\((Erwachsene|Kind)\)$/, '');
      let o = opts.find(x => x.label === route);
      if (!o) opts.push(o = { label: route, pairs: [] });
      o.pairs.push({ a, s: s.id, use: s.l });
    });
    // Knöpfe ohne SAA-Dosierung (z.B. Glucose oral)
    acts.filter(a => !used.has(a.id)).forEach(a => opts.push({ label: RX_FORM[a.id] || a.l, pairs: [{ a, s: null, use: '' }] }));
    // passende Anwendung zuerst: im Fall vorgesehen (Bewertung / Befunde), sonst Analgosedierung nach Esketamin, sonst die erste
    const inCase = (id) => !!((CASE.res || {})[id] || (CASE.score || []).some(x => [...(x.any || []), ...(x.all || [])].includes(id)));
    opts.forEach(o => o.pairs.sort((x, y) => (inCase(y.a.id) - inCase(x.a.id)) || ((y.s === 'analgo' && (isDone('esketamin') || isDone('esketamin_nasal'))) - (x.s === 'analgo' && (isDone('esketamin') || isDone('esketamin_nasal'))))));
    return opts;
  }
  // Kritik 11, F5: nach „Erst Zugang legen“ dasselbe Medikament wieder öffnen (Weg / Dosis), statt es neu suchen zu lassen.
  // Nur wenn noch etwas zu wählen ist (mehrere Wege oder Dosis abfragen) – sonst würde das Medikament ungefragt gegeben.
  let ivNext = null;
  function ivThen(id) {
    ivNext = null; pressAct('iv');
    const a = id && ACT[id]; if (!a || a.g !== 'med' || !(isDone('iv') || isDone('io')) || RUN.finished) return;
    const dr = drugOfAct(id); if (formOptions(dr).length > 1 || (doseAsk() && doseMap(id))) pickForm(dr, id);
  }
  function pickForm(dr, pre) {
    const d = $('#formdlg'), own = RUN.own || {}, opts = formOptions(dr);
    // nur ein Weg → kein Auswahlfenster, direkt weiter
    if (opts.length === 1) { d.innerHTML = ''; const o = opts[0], p0 = o.pairs[0]; return pressAct(p0.a.id, p0.s, o.pairs.length > 1 ? o.pairs.map(p => ({ id: p.a.id, s: p.s, use: p.use })) : null); }
    // Darstellung wie im Dosisrechner (Einsatz-Tab): Wege als Chips, Angaben zum gewählten Weg darunter
    const info = opts.map(o => { const a = o.pairs[0].a, blocked = a.iv && !isDone('iv') && !isDone('io'), given = o.pairs.some(p => own[p.a.id]);
      return { blocked, given, txt: `${a.min ? a.min + ' min' : 'sofort'}${a.iv ? ' · braucht Zugang' + (blocked ? ' – noch keiner gelegt' : '') : ''}${given ? ' · schon gegeben' : ''}` }; });
    // Kritik 10, F7: liegt für den gewählten Weg kein Zugang, ist „Erst Zugang legen“ der Hauptknopf. Bewusst kein Sprung auf einen anderen Weg
    // (bei Hypoglykämie mit Bewusstseinsstörung wäre das „oral“ – ein Fehler, den die App nicht vorschlagen darf)
    const first = Math.max(0, opts.findIndex(o => o.pairs.some(p => p.a.id === pre)));   // Kritik 11, F5: nach dem Zugang derselbe Weg
    d.innerHTML = `<form method="dialog" class="ho dose rpick">
      <header class="dhead"><div><h2>${esc(drugName(dr))}</h2><p class="rsub">Applikationsweg wählen</p></div><button class="dx" id="fcancel" aria-label="Abbrechen">×</button></header>
      <div class="chips llinks rchips" role="radiogroup" aria-label="Applikationsweg">${opts.map((o, i) => `<label class="chip rchip ${i === first ? 'on' : ''} ${info[i].blocked ? 'blk' : ''}"><input type="radio" name="form" value="${i}" data-a="${o.pairs.map(p => p.a.id).join(' ')}" ${i === first ? 'checked' : ''}><span>${esc(o.label)}</span>${info[i].given ? '<i aria-label="schon gegeben">✓</i>' : ''}</label>`).join('')}</div>
      <p class="rinfo" id="rinfo" aria-live="polite"></p>
      <button type="button" class="btn primary rgo" id="fiv" hidden>Erst Zugang legen</button>
      <button class="btn primary rgo" id="fok">Weiter</button>
    </form>`;
    const sel = () => { const i = +((d.querySelector('input[name=form]:checked') || {}).value || 0); $$('.rchip', d).forEach((l, k) => l.classList.toggle('on', k === i)); $('#rinfo').textContent = info[i].txt; $('#rinfo').classList.toggle('warn', info[i].blocked);
      $('#fiv').hidden = !info[i].blocked; $('#fok').hidden = info[i].blocked; };   // Kritik 11, F6: ohne Zugang kein „Weiter“ – nur „Erst Zugang legen“
    $$('input[name=form]', d).forEach(x => x.onchange = sel); sel();
    $('#fcancel').onclick = (e) => { e.preventDefault(); d.close(); };
    $('#fiv').onclick = (e) => { e.preventDefault(); const i = +((d.querySelector('input[name=form]:checked') || {}).value || 0); d.close(); ivThen(opts[i].pairs[0].a.id); };
    d.querySelector('form').onkeydown = (e) => { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); ($('#fok').hidden ? $('#fiv') : $('#fok')).click(); } };
    $('#fok').onclick = (e) => {
      e.preventDefault(); const v = (d.querySelector('input[name=form]:checked') || {}).value; d.close(); if (v == null) return;
      const o = opts[+v], p0 = o.pairs[0];
      pressAct(p0.a.id, p0.s, o.pairs.length > 1 ? o.pairs.map(p => ({ id: p.a.id, s: p.s, use: p.use })) : null);
    };
    d.showModal(); ET.softFocus(null, d.querySelector('h2'));   // Kritik 21, F43: Überschrift statt gar kein Fokus
  }
  // ---------- Schritt 38: Untersuchung nach IPPAF (Thorax) / IAPPF (Abdomen) – jeder Schritt einzeln ----------
  const IAPPF_WARN = 'Abdomen nach IAPPF: erst auskultieren, dann palpieren und perkutieren – Tasten und Klopfen regt die Peristaltik an und verfälscht die Darmgeräusche.';
  const EXAM = {
    th: { t: 'Thorax untersuchen', sub: 'IPPAF – jeden Schritt einzeln wählen', steps: [['th_i', 'I', 'Inspektion', 'Form, Atemexkursion, Prellmarken, Halsvenen'], ['th_pa', 'P', 'Palpation', 'Stabilität, Druckschmerz, Krepitation, Hautemphysem'], ['th_pe', 'P', 'Perkussion', 'Klopfschall im Seitenvergleich'], ['th_a', 'A', 'Auskultation', 'Atemgeräusch und Nebengeräusche beidseits'], ['th_f', 'F', 'Funktion', 'Schmerzprovokation: Kompression, tiefe Einatmung, Husten']] },
    ab: { t: 'Abdomen untersuchen', sub: 'IAPPF – erst hören, dann tasten', steps: [['ab_i', 'I', 'Inspektion', 'Form, Prellmarken, Narben, sichtbare Pulsation'], ['ab_a', 'A', 'Auskultation', 'Darmgeräusche in allen 4 Quadranten'], ['ab_pa', 'P', 'Palpation', 'schmerzfern beginnen: Druckschmerz, Abwehrspannung, Resistenz'], ['ab_pe', 'P', 'Perkussion', 'Klopfschall, Klopfschmerz'], ['ab_f', 'F', 'Funktion', 'Schmerzprovokation: Erschütterung, Psoas-Zeichen, Schonhaltung']] }
  };
  function pickExam(k) {
    const d = $('#formdlg'), X = EXAM[k]; if (!d || !X) return;
    let last = null;   // zuletzt untersuchter Schritt: Befund steht in seiner Zeile, Ansage für Screenreader
    const draw = () => {
      const ex = RUN.exam || {};
      d.innerHTML = `<form method="dialog" class="ho dose rpick xpick">
        <header class="dhead"><div><h2>${X.t}</h2><p class="rsub">${X.sub}</p></div><button class="dx" id="xcancel" aria-label="Schließen">×</button></header>
        <div class="xsteps">${X.steps.map(([id, L, n, h]) => { const a = ACT[id], on = ex[id] != null;
          return `<button type="button" class="xstep ${on ? 'done' : ''}" data-step="${id}"><b class="xl" aria-hidden="true">${L}</b><span class="xt"><span class="xn">${n}${on ? ' <i aria-label="erledigt">✓</i>' : ''}</span>${on ? `<span class="xf">${esc(ex[id])}</span>` : `<span class="xh">${h}</span>`}</span><span class="xm">${a.min ? a.min + ' min' : 'sofort'}</span></button>`; }).join('')}</div>
        ${k === 'ab' && RUN.warned.iappf ? `<p class="xwarn" role="note">Hinweis: ${esc(IAPPF_WARN)}</p>` : ''}
        <p class="sr-only" aria-live="polite">${last && ex[last] != null ? esc(`${X.steps.find(x => x[0] === last)[2]}: ${ex[last]}`) : ''}</p>
        <p class="xmore"><a href="#/lernen/thema/tf2-unters">Mehr dazu: IPPAF und IAPPF</a></p>
        <button class="btn primary rgo" id="xdone">Fertig</button>
      </form>`;
      $$('[data-step]', d).forEach(b => b.onclick = () => { last = b.dataset.step; doAction(last); if (RUN.finished) { d.close(); return; } drawActs(); draw(); const f = d.querySelector(`[data-step="${b.dataset.step}"]`); if (f) f.focus(); });
      $('#xcancel').onclick = $('#xdone').onclick = (e) => { e.preventDefault(); d.close(); };
      const mo = d.querySelector('.xmore a'); if (mo) mo.onclick = () => d.close();
    };
    draw(); d.showModal(); ET.softFocus(null, d.querySelector('h2'));
  }
  let actQ = '';
  const tradeOf = (dr) => { const x = (ET.DRUGS || []).find(y => y.id === dr); return x ? ET.tradeName(x, actQ) : ''; };   // „Dormicum“ findet Midazolam (Kritik 19, F2)
  // Alltagswörter der invasiven Maßnahmen gelten auch hier („Braunüle“, „Bohrer“; data/suchworte.js, 1.222.0)
  const ACT_INV = { iv: 'iv', io: 'io', tourniquet: 'tourniquet', beckenschlinge: 'becken', stiffneck: 'achse', vakuum: 'achse', entlastung: 'entlastung', kardioversion: 'kardioversion', pacing: 'pacer', cpap: 'cpap', laryngo: 'laryngo', tracheo_abs: 'absaugen' };
  const alltag = (id, q) => q.length > 2 && ACT_INV[id] && (((window.ET_SUCH || {}).MEHR || {})['#/invasiv/' + ACT_INV[id]] || '').toLowerCase().split(' ').some(w => w.startsWith(q));
  // Suchergebnis: passende Maßnahmen aus allen Gruppen (mit Gruppenname), Medikamente als Wirkstoff-Knopf
  function drawSearch() {
    const q = actQ.toLowerCase().replace(/glukos/g, 'glucos'), gName = (g) => (GROUPS.find(x => x[0] === g) || [, , g])[2];
    const non = ACTIONS.filter(a => a.g !== 'med' && !a.sub && !a.hide && (!a.kit || [].concat(a.kit).some(k => (CASE.kits || []).includes(k))) && (actLabel(a).toLowerCase().includes(q) || a.id.includes(q) || (a.kw || '').includes(q) || alltag(a.id, q)));
    const drugs = {};
    visibleActs('med').forEach(a => { const dr = drugOfAct(a.id); if (drugName(dr).toLowerCase().includes(q) || (RX_FORM[a.id] || '').toLowerCase().includes(q) || tradeOf(dr)) (drugs[dr] = drugs[dr] || []).push(a); });
    const html = non.map(a => { const d = isDone(a.id), blocked = a.iv && !isDone('iv') && !isDone('io');
      return `<button class="act ${d ? 'done' : ''} ${blocked ? 'blocked' : ''}" data-a="${a.id}"><span class="al">${esc(actLabel(a))}</span><span class="am">${esc(gName(a.g))} · ${a.min ? a.min + ' min' : 'sofort'}${blocked ? ' · <span class="need">braucht Zugang</span>' : ''}${d && RUN.cnt[a.id] ? ' · ✓' : ''}</span></button>`; })
      .concat(Object.entries(drugs).sort((x, y) => drugName(x[0]).localeCompare(drugName(y[0]), 'de')).map(([dr, acts]) => `<button class="act" data-drug="${dr}"><span class="al">${esc(drugName(dr))}${tradeOf(dr) ? ` (${esc(tradeOf(dr))})` : ''}</span><span class="am">Medikamente · ${acts.length} ${acts.length === 1 ? 'Form' : 'Formen'}</span></button>`)).join('');
    $('#acts').innerHTML = html || `<p class="empty">Keine Maßnahme zu „${esc(actQ)}“. Andere Schreibweise versuchen oder eine Gruppe wählen.</p>`;
    // Suchbegriff bleibt nach dem Antippen stehen (Impeccable Kritik 6, F23); beim nächsten Antippen des Feldes ist er markiert und wird überschrieben
    const done = () => { $$('#groups .grp').forEach(x => grpOn(x, !actQ && x.dataset.g === curGroup)); };
    $$('#acts [data-a]').forEach(b => b.onclick = () => { const id = b.dataset.a; done(); pressAct(id); });
    $$('#acts [data-drug]').forEach(b => b.onclick = () => { const dr = b.dataset.drug; done(); drawActs(); pickForm(dr); });
  }
  // ---------- Einschätzung in zwei Stufen (Prüfungswissen Kap. 2; Einstellung SET.firstLook, Standard: an) ----------
  // 1. Ersteindruck vor der ersten Maßnahme: potenziell (nicht) kritisch – RUN.fl = 'pk' | 'pn', ohne Auflösung.
  // 2. nach dem xABCDE endgültig (Zustand beim Eintreffen) – RUN.ed = 'kritisch' | 'zeitkritisch' | 'nicht', einmalig; danach die Auflösung für beide.
  const firstLook = () => SET.firstLook !== false;
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const P1_NAME = { pk: 'potenziell kritisch', pn: 'potenziell nicht kritisch' };
  const P1_OPTS = [['pk', 'Potenziell kritisch', 'Etwas wirkt bedrohlich: Atemnot, Haut blass, bläulich oder schweißig, starke Blutung, Bewusstsein gestört, Krampf, Lähmung, starker Schmerz in Brust oder Kopf – oder du bist unsicher'], ['pn', 'Potenziell nicht kritisch', 'Wach, spricht, atmet ruhig, Haut unauffällig, keine starke Blutung']];
  const FL_NAME = { kritisch: 'kritisch', zeitkritisch: 'nicht kritisch, aber zeitkritisch (ABC stabil)', nicht: 'nicht kritisch' };
  // Kritik 13, F2: Optionen nennen das Kriterium (welcher Befund), nicht eine Diagnose
  const FL_OPTS = [['kritisch', 'Kritisch', 'Störung in A, B, C oder D – z. B. Atemnot, Zyanose, Schockzeichen (blass, kaltschweißig), starke Blutung, Bewusstseinsstörung, Krampf'], ['zeitkritisch', 'Nicht kritisch, aber zeitkritisch', 'Wach, A, B, C stabil – aber ein Krankheitsbild mit engem Zeitfenster (z. B. Schlaganfall, Gefäßverschluss, Geburt)'], ['nicht', 'Nicht kritisch', 'Wach, A, B, C stabil, kein enges Zeitfenster']];
  const FL_NEXT = { kritisch: 'Alle 3–5 Minuten und nach jeder Veränderung neu beurteilen. Klären, ob Notarzt oder weitere Kräfte nötig sind.',
    zeitkritisch: 'Die Zeit zählt: Versorgung auf das enge Zeitfenster ausrichten. Alle 10–15 Minuten neu beurteilen, bei Veränderung sofort.',
    nicht: 'Alle 10–15 Minuten neu beurteilen, bei Veränderung sofort. Es bleibt Zeit für die erweiterte Untersuchung.' };
  const oldFL = (r) => !!FL_NAME[r.fl];   // Durchgang von vor 1.164.0: eine Frage mit drei Antworten, keine zweite Einschätzung
  const needFL = () => firstLook() && CASE.krit && RUN.fl == null && !RUN.finished;
  const needED = () => !!(firstLook() && CASE.krit && RUN.fl != null && !oldFL(RUN) && RUN.ed == null && !RUN.finished);
  // „untersucht“ = mindestens eine Untersuchung je Buchstabe (Behandlung allein zählt nicht)
  const ED_CHECK = [['A', ['atemweg', 'spatel', 'laryngo', 'tracheo'], 'Atemweg inspizieren'], ['B', ['af', 'spo2', 'auskult', 'thorax', 'kapno'], 'Atemfrequenz, SpO₂, Thorax'], ['C', ['puls', 'haut', 'rr', 'rr_beide', 'monitor', 'ekg12'], 'Puls, Haut, Blutdruck'],
    ['D', ['gcs', 'pupillen', 'lidreflex', 'bz', 'befast', 'neuro'], 'Bewusstsein, Pupillen, BZ'], ['E', ['bodycheck', 'abdomen', 'temp', 'vkof', 'geb_unters'], 'Bodycheck, Abdomen, Temperatur']];
  const edMissing = () => ED_CHECK.filter(([, ids]) => !ids.some(isDone));
  // Urteil über beide Einschätzungen: { ok, why } – Dialog, Protokoll, Auswertung, Wissenslücke
  const seenText = (c) => { const x = c.res && c.res.ersteindruck; return (x && x.t) || x || ''; };
  function judgeFL(c, r) {
    if (r.fl == null) return { ok: false, why: `Keine Einschätzung. Richtig: ${c.pn ? 'beides vertretbar' : P1_NAME.pk}. Auf den ersten Blick: ${seenText(c)}` };
    if (r.fl === 'pk') return { ok: true, why: 'Potenziell kritisch – richtig.' + (c.pn ? ' Auch „potenziell nicht kritisch“ wäre hier vertretbar; im Zweifel ist die vorsichtige Wahl nie falsch.' : '') };
    return c.pn ? { ok: true, why: 'Potenziell nicht kritisch – richtig: auf den ersten Blick wirkt nichts bedrohlich.' }
      : { ok: false, why: `Potenziell nicht kritisch – nicht ganz, richtig ist: potenziell kritisch. Auf den ersten Blick: ${seenText(c)}` };
  }
  function judgeED(c, r) {
    const w = c.flWhy ? ' ' + c.flWhy : '';
    if (r.ed == null) return { ok: false, why: `Keine Einschätzung. Richtig: ${FL_NAME[c.krit]}.${w}` };
    return r.ed === c.krit ? { ok: true, why: `${cap(FL_NAME[r.ed])} – richtig.${w}` } : { ok: false, why: `${cap(FL_NAME[r.ed])} – nicht ganz, richtig ist: ${FL_NAME[c.krit]}.${w}` };
  }
  const optBtns = (opts, at) => opts.map(([k, l, d]) => `<button type="button" class="btn flopt" data-${at}="${k}"><b>${l}</b><span>${d}</span></button>`).join('');
  function drawFL() {
    $('#acts').innerHTML = `<div class="panel flpanel" id="fl"><h2 class="flh">Ersteindruck: Wie wirkt der Patient auf den ersten Blick?</h2><p>Lies Alarmierung und Lage. Das ist nur eine schnelle erste Einteilung – endgültig entscheidest du nach dem &lt;c&gt;ABCDE. Monitor und Maßnahmen erscheinen nach deiner Wahl.</p>
      <div class="flopts">${optBtns(P1_OPTS, 'fl')}</div></div>`;
    $$('#fl [data-fl]').forEach(b => { b.onclick = () => chooseFL(b.dataset.fl); });
  }
  function chooseFL(k) {
    if (!needFL() || !P1_NAME[k]) return;
    RUN.fl = k;
    logIt('info', 'Deine Einschätzung', `${cap(P1_NAME[k])}. Endgültig entscheidest du nach dem <c>ABCDE.`);   // kein Urteil: das kommt erst nach der zweiten Einschätzung
    doAction('ersteindruck');                         // nur was man auf den ersten Blick sieht
    const sc = $('.scene'); if (sc) sc.open = false;   // Alarm zuklappen: Monitor und Maßnahmen rücken hoch (Impeccable Kritik 4, F3)
    updatePlay();
  }
  // Endgültige Einschätzung; then = danach weiter zur Übergabe
  function openED(then) {   // Kritik 20, F13: kommt die Frage nach dem Antippen von „Übergabe“, sagt sie das
    const d = $('#edlg'); if (!d || !needED()) return;
    const miss = edMissing(), fb = $('#fbt'); if (fb) { clearTimeout(fb._t); fb.hidden = true; }   // Erinnerung weg, sobald die Frage offen ist
    d.innerHTML = `<form method="dialog" class="ho edf">
      <header class="hohead"><h2 tabindex="-1">${then ? 'Vor der Übergabe: kritisch oder nicht?' : 'Kritisch oder nicht kritisch?'}</h2><button class="dx" value="cancel" aria-label="Schließen und weiter untersuchen">×</button></header>
      ${then ? '<p class="note edvor">Schritt 1 von 2. Danach wählst du Diagnose und Transportziel.</p>' : ''}
      <p class="edq">Wie stufst du den Patienten nach dem &lt;c&gt;ABCDE ein (Zustand beim Eintreffen)?</p>
      ${miss.length ? `<div class="edmiss" id="edmiss"><p><b>Noch nicht untersucht:</b></p><ul>${miss.map(([L, , h]) => `<li><b>${L}</b> ${h}</li>`).join('')}</ul>
        <div class="askact"><button class="btn primary" value="cancel">Weiter untersuchen</button><button type="button" class="btn" id="edForce">Trotzdem entscheiden</button></div></div>` : ''}
      <div id="edopts" ${miss.length ? 'hidden' : ''}><p class="note">Du entscheidest einmal, danach kommt die Auflösung.</p><div class="flopts">${optBtns(FL_OPTS, 'ed')}</div></div>
    </form>`;
    const fo = $('#edForce'); if (fo) fo.onclick = () => { $('#edmiss').hidden = true; $('#edopts').hidden = false; ET.softFocus(null, d.querySelector('h2')); };
    $$('[data-ed]', d).forEach(b => { b.onclick = () => chooseED(b.dataset.ed, then); });
    d.showModal(); ET.softFocus(null, d.querySelector('h2'));
  }
  function chooseED(k, then) {
    if (!needED() || !FL_NAME[k]) return;
    const c = CASE, r = RUN, d = $('#edlg'); r.ed = k; r.edHint = 1;
    const a = judgeFL(c, r), b = judgeED(c, r);
    logIt(b.ok ? 'info' : 'err', EDL, b.why, { ed: 1 });
    if (!a.ok) logIt('err', 'Dein Ersteindruck', a.why, { ed: 1 });
    r.shown = r.log.length;   // steht im Dialog – keine zweite Einblendung
    updatePlay();
    const li = (n, x) => `<li class="${x.ok ? 'ok' : 'no'}"><span class="ic" aria-hidden="true">${x.ok ? '✓' : '✗'}</span><span><b>${n}</b><span class="why">${esc(x.why)}</span></span></li>`;
    d.innerHTML = `<form method="dialog" class="ho edf">
      <header class="hohead"><h2 tabindex="-1">Auflösung: ${esc(FL_NAME[c.krit])}</h2><button class="dx" value="cancel" aria-label="Schließen">×</button></header>
      <ul class="checks edres">${li('Nach dem <c>ABCDE', b)}${li('Ersteindruck', a)}</ul>
      <p class="ednext"><b>Das heißt für dich:</b> ${FL_NEXT[c.krit]}</p>
      <div class="row end"><button class="btn primary" value="ok" id="edGo">${then ? 'Weiter zur Übergabe' : 'Weiter versorgen'}</button></div>
    </form>`;
    if (then) $('#edGo').onclick = (e) => { e.preventDefault(); d.close(); then(true); };
    ET.softFocus(null, d.querySelector('h2'));
  }
  // Zeile über den Maßnahmen: Knopf zur endgültigen Einschätzung, danach das Ergebnis; A bis E untersucht → Hauptknopf + einmalige Erinnerung
  function drawEdBar() {
    const el = $('#edbar'), r = RUN; if (!el) return false;
    const open = needED(), ready = open && !edMissing().length, done = r.ed != null;
    el.hidden = !open && !done;
    el.innerHTML = open ? `<button type="button" class="btn edbtn${ready ? ' primary' : ''}" id="edbtn" aria-keyshortcuts="E"><b>Einschätzung: kritisch oder nicht?</b><span>${ready ? 'A bis E untersucht – jetzt entscheiden' : 'Sobald du dir sicher bist, spätestens vor der Übergabe'}</span></button>`
      : done ? `<p class="eddone">Einschätzung: <b>${esc(FL_NAME[CASE.krit])}</b> <span>(${r.ed === CASE.krit ? 'richtig eingeschätzt' : 'du: ' + esc(FL_NAME[r.ed])})</span></p>` : '';
    const b = $('#edbtn'); if (b) b.onclick = () => openED();
    if (!ready || r.edHint) return false;
    r.edHint = 1; return true;
  }
  function drawActs() { ET.keepFocus('#acts', drawActList); }   // Kritik 22, F54: nach Enter bleibt der Fokus auf der Maßnahme
  function drawActList() {
    const pl = $('.play'); if (pl) pl.classList.toggle('flmode', needFL());   // Ersteindruck offen: nur Alarm + Auswahl zeigen
    const ac = $('#acts'); if (ac) ac.classList.remove('medacts');
    if (needFL()) return drawFL();
    if (actQ) return drawSearch();
    if (curGroup === 'med') {
      // Medikamente: je Wirkstoff ein Knopf, nach Indikation gruppiert (Kritik 10, F15), in der Gruppe A–Z; oben die zuletzt in Fällen gegebenen
      const own = RUN.own || {}, groups = {};
      visibleActs('med').forEach(a => { (groups[drugOfAct(a.id)] = groups[drugOfAct(a.id)] || []).push(a); });
      const all = Object.entries(groups).map(([dr, acts]) => ({ dr, acts, name: drugName(dr) })).sort((x, y) => x.name.localeCompare(y.name, 'de'));
      const placed = new Set(DRUG_GROUPS.flatMap(([, ks]) => ks)), recent = store.get(RECENT_KEY, []).filter(dr => groups[dr]);
      const sect = [['Zuletzt verwendet', all.filter(e => recent.includes(e.dr)).sort((x, y) => recent.indexOf(x.dr) - recent.indexOf(y.dr))],
        ...DRUG_GROUPS.map(([n, ks]) => [n, all.filter(e => ks.includes(e.dr))]), ['Weitere', all.filter(e => !placed.has(e.dr))]].filter(([, l]) => l.length);
      const btn = (e) => {
        const n = e.acts.reduce((s, a) => s + (own[a.id] ? RUN.cnt[a.id] || 1 : 0), 0), blocked = e.acts.every(a => a.iv && !isDone('iv') && !isDone('io'));
        // Zeitbedarf wie früher: „sofort“, „1 min“ oder Spanne über alle Darreichungsformen; „i.v.“ wenn alle einen Zugang brauchen
        const mins = e.acts.map(a => a.min || 0), lo = Math.min(...mins), hi = Math.max(...mins);
        const t = (x) => x ? x + ' min' : 'sofort', time = lo === hi ? t(lo) : `${t(lo)} – ${hi} min`;
        return `<button class="act ${n ? 'done' : ''} ${blocked ? 'blocked' : ''}" data-drug="${e.dr}"><span class="al">${esc(e.name)}</span><span class="am">${time}${e.acts.every(a => a.iv) ? (blocked ? ' · <span class="need">braucht Zugang</span>' : ' · i.v.') : ''}${n ? ` · ✓${n > 1 ? '×' + n : ''}` : ''}</span></button>`;
      };
      // Kritik 13, F4: Sprung-Chips zu den Indikationsgruppen, Liste auf dem Handy zweispaltig (.medacts)
      const jump = sect.length > 2 ? `<nav class="chips medjump" aria-label="Zu einer Medikamenten-Gruppe springen">${sect.map(([n], i) => n === 'Zuletzt verwendet' ? '' : `<button type="button" class="chip" data-mj="${i}">${esc(n)}</button>`).join('')}</nav>` : '';
      $('#acts').classList.add('medacts');
      $('#acts').innerHTML = jump + sect.map(([n, l], i) => `<h2 class="actgh" id="mg-${i}">${esc(n)}</h2>${l.map(btn).join('')}`).join('');
      $$('#acts .act').forEach(b => b.onclick = () => pickForm(b.dataset.drug));
      $$('#acts [data-mj]').forEach(b => b.onclick = () => { const h = $('#mg-' + b.dataset.mj), pb = $('.playbar'); if (h) window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - (pb ? pb.offsetHeight : 0) - 8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
      return;
    }
    const list = visibleActs(curGroup);
    // Scores: passende zuerst (★)
    const fit = curGroup === 'sc' ? SCH.fits(CASE) : [];
    if (fit.length) list.sort((x, y) => fit.includes(y.id) - fit.includes(x.id));
    $('#acts').innerHTML = list.map(a => {
      const d = isDone(a.id), blocked = a.iv && !isDone('iv') && !isDone('io');
      const ask = doseAsk() && doseMap(a.id), star = fit.includes(a.id), selfSc = a.g === 'sc' && scoreAsk() && SCH_DEF(a.id);
      if (a.pick) { const n = EXAM[a.pick].steps.filter(x => isDone(x[0])).length; return `<button class="act ${n ? 'done' : ''}" data-a="${a.id}"><span class="al">${esc(a.l)}</span><span class="am">${n ? `${n} von 5 Schritten · ✓` : '5 Schritte, einzeln wählbar'}</span></button>`; }
      return `<button class="act ${d ? 'done' : ''} ${blocked ? 'blocked' : ''} ${star ? 'fit' : ''}" data-a="${a.id}"><span class="al">${star ? '★ ' : ''}${esc(actLabel(a))}</span><span class="am">${a.min ? a.min + ' min' : 'sofort'}${a.iv ? (blocked ? ' · <span class="need">braucht Zugang</span>' : ' · i.v.') : ''}${ask ? ' · Dosis eingeben' : ''}${selfSc ? ' · selbst ausfüllen' : ''}${star ? ' · passt zum Fall' : ''}${d && RUN.cnt[a.id] ? ` · ✓${RUN.cnt[a.id] > 1 ? '×' + RUN.cnt[a.id] : ''}` : ''}</span></button>`;
    }).join('');
    $$('#acts .act').forEach(b => b.onclick = () => pressAct(b.dataset.a));
  }
  // Vitalwerte-Leiste + Sprungknopf: auch nach dem Ersteindruck / beim ersten Messwert neu, nicht nur bei einem Scroll (Kritik 11, F10)
  let monIn = true;
  // Kritik 14, F14: Handy – Monitor aus dem Bild und weggescrollt → Kopf nur noch eine Zeile (← · Protokoll · Uhr), Titel nur für Screenreader
  const slimBar = () => { const pb = document.querySelector('body.playing .playbar'); if (pb) pb.classList.toggle('slim', scrollY > 160 && pb.classList.contains('compact')); };
  addEventListener('scroll', slimBar, { passive: true });
  function syncMini() {
    const pl = $('.play'), off = !pl || pl.classList.contains('nomon') || needFL() || RUN.finished, vis = monIn || off;
    const mv = $('#minivit'); if (mv) mv.hidden = vis;
    const pb = $('.playbar'); if (pb) pb.classList.toggle('compact', !monIn && !needFL());   // Kritik 13, F5: Titel einzeilig, „mittel“ ausgeblendet
    slimBar();
    const j = $('#jump'); if (j) { j.dataset.to = vis ? '' : 'mon'; j.textContent = vis ? 'Maßnahmen' : 'Monitor'; }
  }
  function tile(cls, label, value, unit, alarm, sub) {
    return `<div class="num ${cls} ${alarm ? 'alarm' : ''}"><span class="nl">${label}</span><span class="nv">${value}</span><span class="nu">${unit}${sub ? ' · ' + sub : ''}</span></div>`;
  }
  // Steht das letzte Ergebnis ganz in der Protokoll-Leiste? (Der Name der Maßnahme dahinter darf gekürzt sein.)
  function logFits(box = $('#lastlog')) {
    const lr = box && box.querySelector('.lr'); if (!lr || !box.clientHeight) return true;
    const rs = lr.getClientRects(), z = rs[rs.length - 1], b = box.getBoundingClientRect(), voll = box.scrollHeight <= box.clientHeight + 1;
    return z.bottom <= b.bottom + 3 && (voll || z.bottom < b.bottom - 8 || z.right < b.right - 24);   // letzte Zeile: Platz für „…“
  }
  function updatePlay(flash = []) {
    const r = RUN; if (!$('#nums')) return;
    $('#clock').textContent = pad2(r.t) + '′';
    const hfVis = r.seen.ekg || r.seen.spo2, sp = r.seen.spo2;
    const m = r.meas;
    $('#nums').innerHTML =
      tile('hf', 'HF', hfVis ? Math.round(r.v.hf) : '--', '/min', hfVis && out('hf', r.v.hf)) +
      tile('sp', 'SpO₂', sp ? Math.round(r.v.spo2) : '--', '%', sp && out('spo2', r.v.spo2)) +
      tile('rr', 'NIBP', m.rr ? `${m.rr.s}/${m.rr.d}` : '--/--', 'mmHg', m.rr && out('rrs', m.rr.s), m.rr ? pad2(m.rr.m) + '′' : '') +
      (r.seen.etco2 ? tile('af', 'etCO₂', Math.round(r.v.etco2), 'mmHg', out('etco2', r.v.etco2) || out('af', r.v.af), 'AF ' + Math.round(r.v.af) + '/min')
        : tile('af', 'AF', m.af ? Math.round(m.af.v) : '--', '/min', m.af && out('af', m.af.v))) +
      `<div class="num misc"><span class="nl">BZ</span><span class="nv s">${m.bz ? Math.round(m.bz.v) : '--'}</span><span class="nl">GCS</span><span class="nv s">${m.gcsN ? Math.round(m.gcsN.v) : '--'}</span><span class="nl">Temp</span><span class="nv s">${m.temp ? m.temp.v.toFixed(1).replace('.', ',') : '--'}</span></div>`;
    // „?“ in der SpO₂-Kachel: Erklärung der blauen Pulskurve (1.196.0) – erst mit angelegtem Sensor
    if (r.seen.spo2) { const sp = $('#nums .num.sp'); if (sp) { sp.insertAdjacentHTML('beforeend', '<button type="button" class="plq" id="plq" aria-haspopup="dialog" aria-label="Pulskurve (Pleth) erklären" title="Pulskurve (Pleth) erklären – kostet keine Zeit">?</button>'); $('#plq').onclick = plethHelp; } }
    const al = $$('#nums .num.alarm').map(x => `${x.querySelector('.nl').textContent} ${x.querySelector('.nv').textContent}`), alNew = al.filter(x => !(r.alSaid || []).some(y => y.split(' ')[0] === x.split(' ')[0]));   // Kritik 6, F27
    // Kritik 10, F37: Ansage = angezeigter Wert; danach leeren, damit kein veralteter Wert neben der aktualisierten Kachel stehen bleibt
    const ma = $('#malarm'); if (alNew.length && ma) { ma.textContent = 'Monitor-Alarm: ' + alNew.join(', '); clearTimeout(ma._t); ma._t = setTimeout(() => { ma.textContent = ''; }, 5000); }
    r.alSaid = al;
    const mv = $('#minivit');
    if (mv) mv.innerHTML = `<span class="hf">HF <b>${hfVis ? Math.round(r.v.hf) : '--'}</b></span><span class="sp">SpO₂ <b>${sp ? Math.round(r.v.spo2) : '--'}</b></span><span class="rr">NIBP <b>${m.rr ? `${m.rr.s}/${m.rr.d}` : '--/--'}</b></span>`
      + (r.seen.etco2 ? `<span class="af">etCO₂ <b>${Math.round(r.v.etco2)}</b></span>` : `<span class="af">AF <b>${m.af ? Math.round(m.af.v) : '--'}</b></span>`);
    const map = { ekg: '.hf', hf: '.hf', spo2: '.sp', rr: '.rr', af: '.af', etco2: '.af', bz: '.misc', gcs: '.misc', temp: '.misc' };
    flash.forEach(k => { const el = map[k] && $('#nums ' + map[k]); if (el) { el.classList.add('num-flash'); el.addEventListener('animationend', () => el.classList.remove('num-flash'), { once: true }); } });   // eigene Klasse: .flash ist das Auswertungs-Panel (Impeccable Kritik 3, F1)
    // Protokoll: chronologisch, neueste Einträge unten (automatisch nach unten gescrollt)
    const fresh = r.shown || 0;
    $('#log').innerHTML = r.log.length ? r.log.map((l, i) => `<li class="${l.kind}${i >= fresh ? ' new' : ''}"><span class="m">${pad2(l.m)}′</span><span>${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}${l.ekg ? ' <button class="linkbtn" data-ekg="1">EKG ansehen</button>' : ''}</span></li>`).join('') : '<li class="empty">Noch keine Maßnahmen. Beginne mit der Lage.</li>';
    $('#log').scrollTop = $('#log').scrollHeight;
    // Leiste unter der Kopfzeile: letzter Eintrag; aufgeklappt das ganze Protokoll (neueste unten)
    const last = r.log[r.log.length - 1], lb = $('#logbar');
    if (lb) {
      // Kritik 19, F1: Ergebnis zuerst, dann die Maßnahme; am Handy zwei Zeilen (css/app.css). Die Minute steht in der Uhr daneben und im Protokoll
      lb.className = 'logbar ' + (last ? last.kind + ' has' : '');
      $('#lastlog').innerHTML = last ? `<span class="lr">${esc(String(last.x || last.b).replace(/\.\s*$/, ''))}</span>${last.x && last.b ? ` <span class="ln">– ${esc(last.b)}</span>` : ''}` : 'Noch keine Maßnahmen.';
      const dr = $('#logdrop');
      if (!dr.hidden) { dr.innerHTML = r.log.map(l => `<li class="${l.kind}"><span class="m">${pad2(l.m)}′</span><span>${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}</span></li>`).join('') || '<li>Noch keine Maßnahmen.</li>'; dr.scrollTop = dr.scrollHeight; }
    }
    $$('#log [data-ekg]').forEach(b => b.onclick = () => { const t = $('#twelve'); t.open = true; t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); });
    // Rückmeldung auf dem Bildschirm: was die letzte Maßnahme ergeben hat
    const neu = r.log.slice(fresh); r.shown = r.log.length;
    const fb = $('#fbt');
    const quiet = neu.length === 1 && neu[0].kind === 'info' && matchMedia('(max-width:899px)').matches && lb && logFits();   // Handy: ein Kanal statt zwei (Impeccable Kritik 6, F10); lange Ergebnisse zusätzlich ganz im Hinweis unten (Kritik 19, F1)
    if (quiet) { if (fb) { clearTimeout(fb._t); fb.hidden = true; }   // Kritik 14, F15: neue Maßnahme schließt einen alten Hinweis
      lb.classList.remove('lgnew'); void lb.offsetWidth; lb.classList.add('lgnew'); const ml = $('#mlive'); if (ml) ml.textContent = `${neu[0].b ? neu[0].b + '. ' : ''}${neu[0].x}`; }
    if (fb && neu.length && !quiet) {
      // Kritik 8, F1: Korrekturen (Fehler / Hinweise) immer ganz zeigen – höchstens 2 Einträge, Fehler und Hinweise zuerst, der Rest steht im Protokoll
      const rank = { err: 0, warn: 1, event: 2 }, keep = neu.map((l, i) => [l, i]).sort((a, b) => (rank[a[0].kind] ?? 3) - (rank[b[0].kind] ?? 3) || b[1] - a[1]).slice(0, matchMedia('(max-width:899px)').matches && !neu.some(l => l.dose && l.kind === 'err') ? 1 : 2).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      const lang = lb && last.kind === 'info' && matchMedia('(max-width:899px)').matches && !logFits() ? last : null;   // Ergebnis länger als die Leiste oben: hier ganz zeigen (Kritik 19, F1)
      if (lang && !keep.includes(lang)) keep.push(lang);
      const more = neu.length - keep.length;
      fb.innerHTML = keep.map(l => `<p class="${l.kind}${l.dose ? ' dose' : ''}${l === lang ? ' ganz' : ''}">${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}</p>`).join('') + (more ? `<p class="fbmore">+${more} im Protokoll</p>` : '')
        + (keep.some(l => l.iv) && !isDone('iv') && !isDone('io') ? '<button type="button" class="btn sm fbgo" id="fbiv">Venösen Zugang legen</button>' : '')   // Kritik 10, F8: nächster Schritt direkt im Hinweis
        + '<button type="button" class="fbx" aria-label="Schließen">×</button>';
      ET.fbShow(fb);
      fb.querySelector('.fbx').onclick = (e) => { e.stopPropagation(); fb.hidden = true; };
      const fiv = fb.querySelector('#fbiv'); if (fiv) fiv.onclick = (e) => { e.stopPropagation(); fb.hidden = true; ivThen(ivNext); };
      fb.onclick = () => { fb.hidden = true; const dr = $('#logdrop'); if (dr && dr.hidden && matchMedia('(max-width:899px)').matches) $('#logbar').click(); };   // Impeccable Kritik 7, F1
      clearTimeout(fb._t); fb._t = setTimeout(() => { fb.hidden = true; }, Math.max(neu.some(l => l.kind === 'err' || l.kind === 'warn') ? 10000 : 4000, ...keep.map(l => l === lang ? Math.min(24000, 3000 + 65 * l.x.length) : 0)));   // Korrekturen bleiben 10 s (Kritik 12, F36; vorher 15 s) (oder bis zur nächsten Maßnahme / Antippen)
    }
    // A bis E untersucht: einmal an die endgültige Einschätzung erinnern (blockiert nichts; der Knopf über den Maßnahmen bleibt)
    if (drawEdBar() && fb) {
      const had = !fb.hidden && fb.querySelector('.fbx');
      if (!had) { fb.innerHTML = '<button type="button" class="fbx" aria-label="Schließen">×</button>'; fb.onclick = null; }
      const x = fb.querySelector('.fbx'); x.insertAdjacentHTML('beforebegin', '<p class="info"><b>A bis E untersucht.</b> Ist der Patient kritisch oder nicht kritisch?</p><button type="button" class="btn sm fbgo" id="fbed">Jetzt einschätzen</button>');
      ET.fbShow(fb);
      x.onclick = (e) => { e.stopPropagation(); fb.hidden = true; };
      $('#fbed').onclick = (e) => { e.stopPropagation(); fb.hidden = true; openED(); };
      clearTimeout(fb._t); fb._t = setTimeout(() => { fb.hidden = true; }, 10000);
    }
    // EKG-Ausdrucke: jeder Ausdruck einzeln, neuester oben offen, ältere zugeklappt (neu gezeichnet nur, wenn sich die Anzahl ändert)
    const tw = $('#twelve');
    if (tw && tw.dataset.n !== String(r.ekgs.length)) {
      tw.dataset.n = r.ekgs.length; tw.hidden = !r.ekgs.length;
      // Handy: eine Zeile, die Maßnahmen rücken nach oben; Desktop: offen (Impeccable Kritik 5, F14)
      if (!tw.dataset.init) { tw.dataset.init = 1; tw.open = matchMedia('(min-width:900px)').matches; }
      const le = r.ekgs[r.ekgs.length - 1];
      tw.innerHTML = r.ekgs.length ? `<summary><b>EKG-Ausdrucke <small>${r.ekgs.length}</small></b><span class="scsum">neuester: ${le.k === 'strip' ? 'Rhythmusstreifen' : '12-Kanal'} · Minute ${pad2(le.t)}</span></summary>` + r.ekgs.map(ekgHTML).reverse().join('') : '';
      if (r.ekgs.length) bindZoom(tw);
    }
    const sb = $('#strip'); if (sb) sb.hidden = !r.seen.ekg;
    const nw = $('#nibpw'); if (nw) { nw.hidden = !r.meas.rr; $('#nibp').value = String(r.nibp || 0); }
    // Kritik 10, F6: ohne angeschlossene Kurve kein leerer schwarzer Kurvenbereich – nur die Werte-Kacheln (wie ein Monitor vor dem Anlegen)
    const curve = !!(r.seen.ekg || r.seen.spo2 || r.seen.etco2), mon = $('.monitor');
    if (mon) { mon.classList.toggle('nocurve', !curve); $('#beep').hidden = !curve; $('.mon-tools').hidden = !curve && !r.meas.rr; }
    // Kritik 11, F10: solange weder Sensor noch Messwert da ist, nur die Zeile „Monitor: noch nichts angeschlossen“ statt leerer „--“-Kacheln
    const pl = $('.play'); if (pl) pl.classList.toggle('nomon', !curve && !Object.keys(m).some(k => m[k]));
    syncMini();
    drawActs();
    const nDone = Object.keys(r.done).filter(k => k !== 'ersteindruck').length; if ($('#acthint')) $('#acthint').hidden = nDone > 0; const hoNow = nDone >= 3 && coreShare() >= 0.6 && !(needED() && !edMissing().length); ['#finish', '#finish2'].forEach(id => { const fbtn = $(id); if (fbtn) fbtn.classList.toggle('primary', hoNow); });   // Kritik 13, F10: erst wenn ≥ 60 % der bewerteten Kernmaßnahmen erledigt sind; vorher: Übergabe wird nach 3 Maßnahmen zum Hauptknopf (Impeccable Kritik 6, F18)
    ['#undo', '#undo2'].forEach(id => { const ub = $(id); if (ub) { ub.disabled = !UNDO.length; ub.title = UNDO.length ? 'Rückgängig: ' + UNDO[UNDO.length - 1].label : 'Noch nichts rückgängig zu machen'; } });
    saveRun();
  }

  // ---------- Übergabe ----------
  // Verdachtsdiagnosen gemischt anzeigen (in den Daten steht die richtige immer an erster Stelle); Reihenfolge bleibt je Durchgang gleich
  const dxOrder = () => RUN.dxOrder || (RUN.dxOrder = ET.shuffle(CASE.dx.opts.map((_, i) => i)));
  // Transportziele nach Fachgebiet gruppiert, „Voranmeldung“ als kleines Etikett statt am Ende jeder Zeile (Impeccable Kritik 7, F5); Werte und Bewertung unverändert
  // Kritik 11, F11: „Nächste Klinik mit Notaufnahme“ und „Keine Mitnahme“ stehen immer offen über den Fachgebieten (sie passen zu jedem Fall und verraten nichts)
  const TG_TOP = ['na', 'none'];
  const TG_GROUPS = [['Herz & Gefäße', ['pci', 'aorta', 'gefaess', 'ecls']], ['Neurologie', ['stroke', 'neurochir']], ['Trauma & Verbrennung', ['trauma', 'verbrennung']], ['Frau & Kind', ['geburt', 'gyn', 'kinder']], ['Weitere', ['hbo']]];
  const tgOpt = (k) => { const l = TARGETS[k], vor = /, Voranmeldung$/.test(l);
    return `<label class="opt"><input type="radio" name="tg" value="${k}" ${RUN.tg === k ? 'checked' : ''}><span>${esc(l.replace(/, Voranmeldung$/, ''))}${vor ? ' <span class="tag tgv">Voranmeldung</span>' : ''}</span></label>`; };
  const tgGroups = () => { const seen = new Set(TG_TOP), grp = TG_GROUPS.map(([n, ks]) => [n, ks.filter(k => TARGETS[k])]); grp.forEach(([, ks]) => ks.forEach(k => seen.add(k)));
    const rest = Object.keys(TARGETS).filter(k => !seen.has(k)); if (rest.length) grp[grp.length - 1][1].push(...rest);
    // Kritik 10, F16: Gruppen zum Aufklappen – offen ist nur die Gruppe mit dem gewählten Ziel
    return `<div class="tgtop">${TG_TOP.filter(k => TARGETS[k]).map(tgOpt).join('')}</div><p class="tgsub">Spezialklinik nach Fachgebiet:</p>`
      + grp.filter(([, ks]) => ks.length).map(([n, ks]) => `<details class="tggrp" ${ks.includes(RUN.tg) ? 'open' : ''}><summary class="tgh">${esc(n)} <span>${ks.length}</span></summary>${ks.map(tgOpt).join('')}</details>`).join(''); };
  // Befunde aus dem Einsatz (Untersuchung, Anamnese, Lage) – Score-Dialog und Übergabe (Kritik 13, F3)
  function findsOf() {
    const scLabels = ACTIONS.filter(x => x.g === 'sc').map(x => x.l);
    return RUN.log.filter(l => (l.kind === 'info' || l.kind === 'event') && l.b && !['Dosis', 'Fehler', 'Hinweis', 'Schema', 'Deine Einschätzung', EDL, 'Einschätzung nach xABCDE', 'Dein Ersteindruck'].includes(l.b) && !scLabels.includes(l.b) && !/bereits erledigt/.test(l.x));
  }
  function hoBefunde() {
    const bf = findsOf(), ek = (RUN.ekgs || []).slice(-1), mv = $('#minivit');
    return `<details class="dinstr hobef"><summary>Befunde ansehen</summary><div class="scinfo">
      ${mv && mv.innerHTML ? `<p class="minivit hovit">${mv.innerHTML}</p>` : ''}
      ${ek.length ? ekgHTML(ek[0], 0, ek) : ''}
      ${bf.length ? `<ul class="scfind">${bf.slice(-10).map(l => `<li><span class="m">${pad2(l.m)}′</span> <b>${esc(ET.mitPunkt(l.b))}</b> ${esc(l.x)}</li>`).join('')}</ul>` : '<p class="note">Noch keine Befunde erhoben (Untersuchung, Anamnese).</p>'}
    </div></details>`;
  }
  // Kritik 14, F23: der Dialog sagt, was er ist (Diagnose + Ziel); SINNHAFT folgt in der Auswertung
  function openHandover(s2) {   // s2 === true: direkt nach der Einschätzung (Schritt 2 von 2)
    if (needED()) return openED(openHandover);   // endgültige Einschätzung spätestens vor der Übergabe
    const c = CASE, d = $('#handover');
    d.innerHTML = `<form method="dialog" class="ho">
      <header class="hohead"><h2 tabindex="-1">Übergabe: Diagnose & Transportziel</h2><button class="dx" value="cancel" aria-label="Schließen und weiter versorgen">×</button></header>
      <p class="note hosinn">${s2 === true ? 'Schritt 2 von 2. ' : ''}Hier legst du Verdachtsdiagnose und Zielklinik fest. Die mündliche Übergabe nach <b>SINNHAFT</b> übst du direkt danach in der Auswertung.</p>
      ${hoBefunde()}
      <fieldset><legend>Verdachtsdiagnose</legend>${dxOrder().map(i => `<label class="opt"><input type="radio" name="dx" value="${i}" ${RUN.dx === i ? 'checked' : ''}><span>${esc(c.dx.opts[i])}</span></label>`).join('')}</fieldset>
      <fieldset class="tgset"><legend>Transportziel</legend>${tgGroups()}</fieldset>
      <p class="hoab"><button type="button" class="btn ghost sm" id="hoAbort">Abbrechen ohne Wertung</button></p>
      <div class="hofoot"><p class="hoerr" id="hoErr" role="alert" hidden></p><div class="row end"><button class="btn ghost" value="cancel">Weiter versorgen</button><button class="btn primary" value="ok" id="hoOk">Fall beenden & auswerten</button></div></div>
    </form>`;
    d.showModal(); ET.softFocus(null, d.querySelector('h2'));   // Kritik 11, F22
    // Verdachtsdiagnose / Transportziel fehlen: einmal nachfragen, dann „Trotzdem beenden“ (Impeccable Kritik 4, F6)
    let force = false;
    const fm = d.querySelector('form'), lack = () => [fm.dx.value === '' && 'Verdachtsdiagnose', !fm.tg.value && 'Transportziel'].filter(Boolean);
    // Kritik 12, F3: Warnung bei jeder Auswahl neu berechnen (nicht erst, wenn beides gewählt ist)
    const lackTxt = (l) => `${l.join(' und ')} ${l.length > 1 ? 'fehlen' : 'fehlt'} – das kostet Punkte. Auswählen oder trotzdem beenden.`;
    fm.onchange = () => { if (!force) return; const l = lack(); if (!l.length) { force = false; $('#hoErr').hidden = true; $('#hoOk').textContent = 'Fall beenden & auswerten'; } else $('#hoErr').textContent = lackTxt(l); };
    $('#hoOk').onclick = (e) => {
      e.preventDefault();
      const l = lack();
      if (l.length && !force) { force = true; const er = $('#hoErr'); er.textContent = lackTxt(l); er.hidden = false; $('#hoOk').textContent = 'Trotzdem beenden'; return; }
      const f = fm; const dx = f.dx.value, tg = f.tg.value;
      RUN.dx = dx === '' ? null : +dx; RUN.tg = tg || null;
      d.close(); finishCase();
    };
    $('#hoAbort').onclick = () => { if (discardCase()) d.close(); };
  }
  // Kritik 10, F11: Fall ohne Wertung verlassen – kein Eintrag in den Ergebnissen, keine Lückenkarten, „Fall fortsetzen“ gelöscht
  function discardCase() {
    // Kritik 12, F31: Rückfrage als App-Dialog (ET.ask) statt Browser-confirm(); die Übergabe schließt erst nach „Ohne Wertung abbrechen“
    if (actsDone(RUN) >= 3) { ET.ask('Fall ohne Wertung abbrechen? Deine Maßnahmen werden nicht gespeichert.', 'Ohne Wertung abbrechen', 'Weiterspielen').then(ok => { if (!ok) return; const h = $('#handover'); if (h && h.open) h.close(); dropCase(); }); return false; }
    return dropCase();
  }
  function dropCase() {
    RUN.finished = true; RUN.log = []; MON && MON.stop(); document.body.classList.remove('playing');
    try { localStorage.removeItem(RUN_KEY); } catch (e) { }
    ET.runCleanup(); location.hash = '#/faelle';
    return true;
  }

  // Kritik 8, F13: fehlt ein Medikament, nennt die Auswertung die SAA-Dosis für diesen Patienten (aus dem Dosisrechner, mit Volumen)
  const HAS_DOSE = /\d\s*(mg|g|µg|mcg|ml|I\.E\.|IE|l\/min|mmol)\b/;
  function doseHint(c, s) {
    const ids = [...(s.any || []), ...(s.all || [])].filter(i => DOSIS.ACT_DOSE[i] && DOSIS.ACT_DOSE[i].d !== 'vel'), seen = new Set(), out = [];   // VEL: Ziel steht schon im Text (permissive Hypotonie, 500-ml-Schritte)
    for (const id of s.all ? ids : ids.slice(0, 1)) {
      const m = DOSIS.ACT_DOSE[id], sid = (typeof m.s === 'function' ? m.s(c) : m.s)[0]; if (seen.has(m.d + sid)) continue; seen.add(m.d + sid);
      const res = DOSIS.doseFor(m.d, sid, DOSIS.casePatient(c)); if (!res || res.stop || res.info || res.lo == null) continue;
      const { vs, mark } = DOSIS.rtwVols(m.d, res.vols), v = vs[0]; const kl = v && ((/\(([^()]*\d[^()]*\/\s*ml)\)\s*$/.exec(v.l) || /^([\d.,]+ \S+\/ml) \(/.exec(v.l) || [])[1] || v.l) + (mark ? ', RTW' : '');
      out.push(`${m.lk.replace(/\s*\(.*\)$/, '')} ${DOSIS.drawDose(m.d, res).t}${v ? ` = ${DOSIS.drawTxt(v, res.per, res.maxTot).t} (${kl})` : ''}`);
    }
    return out.length ? ` SAA-Dosis für diesen Patienten: ${out.join('; ')}${ids.length > 1 && !s.all ? ' (eine der Möglichkeiten)' : ''}.` : '';
  }
  // Anteil der bewerteten Kernmaßnahmen (any / all / after, nach Punkten), die schon erledigt sind – ohne Fall-Bewertung: 1 (Kritik 13, F10)
  function coreShare() {
    const r = RUN, pos = (CASE.score || []).filter(s => s.any || s.all || s.after), tot = pos.reduce((a, s) => a + s.pts, 0);
    if (!tot) return 1;
    const got = pos.reduce((a, s) => {
      let ok = false;
      if (s.any) ok = s.any.some(isDone);
      if (s.all) ok = [s.all, ...(s.alt || [])].some(set => set.every(isDone));
      if (s.after) { const [x, y] = s.after; ok = !!(r.seq[x] && r.seq[y] && Math.max(...r.seq[x]) > Math.min(...r.seq[y])); }
      return a + (ok ? s.pts : 0);
    }, 0);
    return got / tot;
  }
  function evaluate() {
    const c = CASE, r = RUN, items = [];
    // Kritik 22, F3: Ein Medikament in schädlicher Dosis erfüllt kein Kriterium (od = nur daran gescheitert, Begründung steht beim Schaden)
    const schlecht = (r.doses || []).filter(x => x.bad && x.ids), gut = (i) => isDone(i) && !schlecht.some(x => x.ids.includes(i));
    const odTxt = (ids) => [...new Set(schlecht.filter(x => x.ids.some(i => ids.includes(i))).map(x => `${x.j === 'stop' ? `${x.name}: laut SAA keine Anwendung bei diesem Patienten` : x.j === 'ok' ? `${x.name}: Höchstdosis überschritten` : `${x.name} überdosiert (${x.given} statt ${x.should})`}, dafür keine Punkte. `))].join('');
    const first = (ids) => Math.min(...ids.filter(gut).map(i => r.done[i]));
    for (const s of c.score || []) {
      let ok = false, time = 0, od = false;
      if (s.any) { ok = s.any.some(gut); od = !ok && s.any.some(isDone); if (ok) time = first(s.any); }
      if (s.all) { const sets = [s.all, ...(s.alt || [])]; const hit = sets.find(set => set.every(gut)); ok = !!hit; od = !ok && sets.some(set => set.every(isDone)); if (ok) time = Math.max(...hit.map(i => r.done[i])); }
      if (s.none) { ok = !s.none.some(isDone); }
      if (s.after) { const [a, b] = s.after; ok = !!(r.seq[a] && r.seq[b] && Math.max(...r.seq[a]) > Math.min(...r.seq[b])); }
      if (s.ed) { if (oldFL(r)) ok = r.fl === s.ed; else if (firstLook() || r.ed != null) ok = r.ed === s.ed; else continue; }   // endgültige Einschätzung (nur, wenn sie abgefragt wird)
      if (s.maxTime) { ok = r.t <= s.maxTime; }
      if (s.keep) { ok = Math.min(...r.hist.map(h => h[s.keep.k])) >= s.keep.min; }
      let pts = ok ? s.pts : 0, why = s.why || '';
      // Kritik 12, F2: „alle“-Kriterium teilweise erfüllt → sagen, was fehlte, und anteilige Punkte (ohne Alternativ-Sets)
      if (!ok && s.all && !s.alt && s.all.some(gut)) {
        const nm = (i) => ACT[i] ? ACT[i].l : i, got = s.all.filter(gut), miss = s.all.filter(i => !isDone(i));
        pts = Math.floor(s.pts * got.length / s.all.length);
        why = `Erledigt: ${got.map(nm).join(', ')}. ${miss.length ? `Fehlte: ${miss.map(nm).join(', ')}. ` : ''}` + why;
      }
      if (!ok && schlecht.length && !s.none) why = odTxt([...(s.any || []), ...(s.all || []), ...(s.alt || []).flat()].filter(isDone)) + why;
      if (ok && s.by != null && time > s.by) { pts = Math.ceil(s.pts / 2); why = `Erst in Minute ${time} (Ziel: bis Minute ${s.by}). ` + why; }
      if (!ok && !s.none && !HAS_DOSE.test(why)) why = (why + doseHint(c, s)).trim();
      // Kritik 10, F2: Maßnahmen und Zeitziel mitgeben – die Lückenkarte beantwortet damit „was“, auch wenn der Fall kein „warum“ hat
      const acts = s.none || s.keep || s.maxTime || s.ed ? [] : (s.any || s.all || (s.after ? [s.after[1], s.after[0]] : [])).map(i => ACT[i] ? ACT[i].l : i);
      items.push({ label: s.l, pts, max: s.pts, why, acts, ...(od ? { od: 1 } : {}), ed: s.ed, all: !!s.all || !!s.after, by: s.by, none: s.none ? s.none.map(i => ACT[i] ? ACT[i].l : i) : null });
    }
    // Pflichtpunkte für alle Fälle (Fahrplan 25 Teil 4) – nur, wenn der Fall den Punkt nicht schon selbst bewertet
    const scored = (ids) => (c.score || []).some(s => [...(s.any || []), ...(s.all || []), ...(s.alt || []).flat()].some(i => ids.includes(i)));
    if (c.krit && oldFL(r)) { const ok = r.fl === c.krit; items.push({ label: 'Ersteindruck', pts: ok ? 2 : 0, max: 2, why: (ok ? 'Richtig eingeschätzt: ' + FL_NAME[c.krit] + '.' : `Deine Einschätzung: ${FL_NAME[r.fl]}. Richtig: ${FL_NAME[c.krit]}.`) + (c.flWhy ? ' ' + c.flWhy : '') }); }
    else if (c.krit && (firstLook() || r.fl != null)) {
      const a = judgeFL(c, r), al = c.alarm.replace(/^[^:]+:\s*/, '');
      items.push({ label: 'Ersteindruck', pts: a.ok ? 1 : 0, max: 1, why: a.why, q: `${al} ${c.scene} – Ersteindruck: potenziell kritisch oder potenziell nicht kritisch?` });
      if (firstLook() || r.ed != null) { const b = judgeED(c, r); items.push({ label: EDL, pts: b.ok ? 2 : 0, max: 2, why: b.why, q: `${c.dx.opts[c.dx.ok]}: nach dem <c>ABCDE kritisch, zeitkritisch oder nicht kritisch – und warum?` }); }
    }
    if (c.lag && !scored(c.lag.ok)) { const ok = c.lag.ok.some(isDone); items.push({ label: 'Lagerung', pts: ok ? 2 : 0, max: 2, why: ok ? '' : 'Richtig: ' + c.lag.ok.map(i => ACT[i] ? ACT[i].l : i).join(' oder ') + '.' }); }
    if (!scored(['sampler'])) { const ok = isDone('sampler'); items.push({ label: 'SAMPLER-Anamnese', pts: ok ? 2 : 0, max: 2, why: ok ? '' : 'Jeder Einsatz braucht eine SAMPLER-Anamnese – beim bewusstlosen Patienten als Fremdanamnese.' }); }
    if ((c.agb || c.start.gcs <= 12 || (r.gmin != null && r.gmin < 12.5)) && !scored(['agb', 'absaugen'])) {
      const ok = isDone('agb') || isDone('absaugen');
      items.push({ label: 'Absaugbereitschaft', pts: ok ? 2 : 0, max: 2, why: ok ? '' : c.agb ? 'Aspirationsgefahr in diesem Fall: Absaugung griffbereit am Kopf.' : 'Bewusstseinsstörung (GCS ≤ 12): Schutzreflexe vermindert – Absaugung griffbereit am Kopf.' });
    }
    items.push({ label: 'Verdachtsdiagnose', pts: r.dx === c.dx.ok ? c.dx.pts : 0, max: c.dx.pts, why: r.dx === c.dx.ok ? c.dx.opts[c.dx.ok] : `Deine Wahl: ${r.dx == null ? 'keine' : c.dx.opts[r.dx]}. Richtig: ${c.dx.opts[c.dx.ok]}.` });
    const tp = c.targetPts || 2;
    items.push({ label: 'Transportziel', pts: r.tg === c.target ? tp : 0, max: tp, why: r.tg === c.target ? TARGETS[c.target] : `Deine Wahl: ${r.tg ? TARGETS[r.tg] : 'keine'}. Richtig: ${TARGETS[c.target]}.` });
    return items;
  }

  // Kritik 10, F2: Rückseite einer Lückenkarte aus einem Bewertungspunkt – was (Maßnahmen, Zeitziel) und warum; „Vorgehen“ (BPR) offen, wenn der Fall kein „warum“ hat
  function gapBack(c, i) {
    const acts = (i.acts || []).filter((x, n, a) => a.indexOf(x) === n), vg = c.bpr && c.bpr.vorgehen ? c.bpr.vorgehen : null;
    const what = acts.length ? `<p><b>${acts.length > 1 ? (i.all ? 'Dazu gehören: ' : 'Eine davon: ') : 'Maßnahme: '}</b>${acts.map(esc).join(i.all ? ' + ' : ' oder ')}${i.by != null ? ` – bis Minute ${i.by}` : ''}</p>`
      : i.none ? `<p><b>Nicht tun:</b> ${i.none.map(esc).join(', ')}</p>` : '';
    return `<p><b>${esc(i.label)}</b></p>${what}${i.why ? `<p>${esc(i.why)}</p>` : ''}${vg ? `<details${i.why ? '' : ' open'}><summary>${c.bpr.src ? 'Vorgehen' : 'Vorgehen nach BPR'}</summary>${listHTML(vg)}</details>` : ''}`;
  }
  // Kritik 22, F3: schädliche Dosen dieses Durchgangs, kurz für das Urteil („Heparin überdosiert“); auch für früher gespeicherte Auswertungen
  // dazu (1.222.0, Wunsch des Nutzers): ein Medikament, das im Fall als Fehler zählt (−2, errs[].med) – z.B. Nitro beim Hinterwandinfarkt; falsche Lagerung / Maßnahmen begrenzen das Urteil nicht
  const gefahr = (r) => { const ds = (r.doses || []).filter(x => x.bad || x.j === 'high' || x.j === 'stop'), falsch = (r.errs || []).filter(e => e.sev === 'err' && e.med).map(e => e.med);
    return [...new Set([...falsch.map(n => `${n} war hier falsch`), ...ds.filter(x => !falsch.includes(x.name)).map(x => x.stop ? `${x.name} laut SAA nicht erlaubt` : `${x.name} überdosiert`)])]; };
  const actsDone = (r) => Object.keys(r.done).filter(k => k !== 'ersteindruck').length;
  function finishCase() {
    const c = CASE, r = RUN; r.finished = true; document.body.classList.remove('playing'); saveRun();
    const used = [...new Set(Object.keys(r.own || {}).filter(id => ACT[id] && ACT[id].g === 'med').map(drugOfAct))];
    if (used.length) store.set(RECENT_KEY, [...used, ...store.get(RECENT_KEY, []).filter(x => !used.includes(x))].slice(0, 4));
    const items = evaluate();
    // Kritik 10, F11: ohne echte Versorgung (< 2 Maßnahmen) kein Versäumtes als Lückenkarte – sonst landen 8 Karten für einen leeren Fall in der Wissenslücke;
    // echte Fehler (falscher Ersteindruck, gewählte Diagnose / Ziel falsch, Fehler im Protokoll) zählen weiter
    const fewActs = actsDone(r) < 2, chosen = (i) => (i.label === 'Ersteindruck' && r.fl != null) || (i.label === EDL && r.ed != null) || (i.label === 'Verdachtsdiagnose' && r.dx != null) || (i.label === 'Transportziel' && r.tg != null);
    {
      const dxN = c.dx.opts[c.dx.ok], src = 'Fall: ' + c.title, top = 'Fall „' + c.title + '“';
      items.forEach(i => {
        if (i.ed || i.od || i.pts >= i.max || (fewActs && !chosen(i))) return;   // i.ed: dieselbe Lücke wie EDL; i.od: der Dosisfehler hat unten seine eigene Karte
        if (i.label === 'Verdachtsdiagnose') gapAdd(`f:${c.id}:dx`, { src, top, front: `${c.alarm.replace(/^[^:]+:\s*/, '')} – Welche Verdachtsdiagnose?`, back: `<p><b>${esc(dxN)}</b></p>${listHTML((c.teach || []).slice(0, 3))}` });
        else if (i.label === 'Transportziel') gapAdd(`f:${c.id}:tg`, { src, top, front: `${dxN}: Welches Transportziel?`, back: `<p><b>${esc(TARGETS[c.target])}</b></p>` });
        else gapAdd(`f:${c.id}:${hashId(i.label.replace('<c>ABCDE', 'xABCDE').replace('vorangemeldet', 'voranmeldet'))}`, { src, top, front: i.q || `${dxN}: ${i.label} – ${i.why ? 'was und warum?' : 'was gehört dazu?'}`, back: gapBack(c, i) });
      });
      r.errs.forEach(e => gapAdd(`f:${c.id}:e:${hashId(e.t + e.w)}`, { src, top, front: `${dxN}: Was ist bei „${e.t}“ zu beachten?`, back: `<p>${esc(e.w)}</p>` }));
    }
    const max = items.reduce((s, i) => s + i.max, 0);
    const errN = r.errs.filter(e => e.sev === 'err').length;
    const pts = Math.max(0, items.reduce((s, i) => s + i.pts, 0) - 2 * errN);
    const pct = Math.round(pts / max * 100);
    const prevBest = P.best[c.id], firstTry = prevBest == null, newBest = !firstTry && pct > prevBest;   // erster Versuch ist kein „Bestwert“ (Impeccable Kritik 3, F5)
    if (firstTry || newBest) P.best[c.id] = pct;
    const at = Date.now();
    P.runs.push({ id: c.id, pct, t: r.t, err: errN, at, v: 2, ...(gefahr(r).length ? { gef: 1 } : {}) });   // v 2 = Bewertung mit Pflichtpunkten (1.77) if (P.runs.length > 300) P.runs.shift();
    save();
    ET.runCleanup();
    // Auswertung merken: eigene Adresse #/fall/<id>/auswertung, damit „Zurück“ (z.B. aus dem Fachwissen-Quiz) wieder hierher führt
    LASTD = { c, r, items, max, errN, pts, pct, newBest, firstTry, fewActs, at, gm: ET.gameCheck ? ET.gameCheck({ quiet: true }) : [] };   // Abzeichen / Level als Zeile im Ergebnis, kein Einblenden über „Beim nächsten Mal zuerst“
    saveDebrief();
    if (ET.praxisNach && ET.praxisNach(false, c.id)) return;   // praktische Prüfung: erst das Fachgespräch, dann die Auswertung
    history.replaceState(null, '', '#/fall/' + c.id + '/auswertung');
    renderDebrief(true); if (ET.pageChanged) ET.pageChanged(); if (ET.examBar) ET.examBar();   // Hinweisleiste der Prüfung: „weiter zum Fachgespräch“
  }
  // Kritik 10, F1: Auswertungen gespeichert (et-debriefs, die letzten 12) – übersteht Neuladen, Sperrbildschirm und App-Neustart;
  // „Letzte Fälle“ im Profil öffnet sie über #/fall/<id>/auswertung/<at>
  const DEB_KEY = 'et-debriefs', DEB_MAX = 12;
  let LASTD = null;
  const debList = () => { const l = store.get(DEB_KEY, []); return Array.isArray(l) ? l : []; };
  function saveDebrief() {
    if (!LASTD) return;
    const { c, r, items, max, errN, pts, pct, newBest, firstTry, fewActs, at, gm } = LASTD;
    const l = debList().filter(x => x.at !== at);
    l.push({ id: c.id, at, d: { items, max, errN, pts, pct, newBest, firstTry, fewActs, gm }, run: r });
    while (l.length > DEB_MAX) l.shift();
    store.set(DEB_KEY, l);
  }
  // gespeicherte Auswertung laden: genau diese (at) oder die neueste dieses Falls
  function loadDebrief(id, at) {
    const l = debList(), sv = at ? l.find(x => x.at === at && x.id === id) : l.filter(x => x.id === id).pop();
    const c = sv && CASES.find(x => x.id === sv.id); if (!c || !sv.run || !sv.d) return false;
    RUN = sv.run; RUN.finished = true; RUN.shown = (RUN.log || []).length; CASE = c; UNDO = [];
    LASTD = { c, r: RUN, at: sv.at, ...sv.d };
    return true;
  }
  // Profil → „Alles zurücksetzen“: gespeicherte Auswertungen löschen (auch die gerade offene)
  ET.fcDebClear = () => { LASTD = null; try { localStorage.removeItem(DEB_KEY); } catch (e) { } };
  const debAt = (id, at) => debList().some(x => x.id === id && x.at === at);
  // Kritik 11, F24: neueste gespeicherte Auswertung als Link (Heute, Fälle) – nicht nur über Profil → Lernfortschritt
  const lastDebrief = () => { const x = debList().slice().reverse().find(e => e.d && CASES.some(c => c.id === e.id)); if (!x) return null; const c = CASES.find(k => k.id === x.id);
    return { href: `#/fall/${x.id}/auswertung/${x.at}`, title: c.title, pct: x.d.pct, gef: gefahr(x.run || {}).length > 0 }; };
  const lastDebLink = () => { const x = lastDebrief(); return x ? `<a class="lastdeb" href="${x.href}" id="lastDeb">Letzte Auswertung: ${esc(x.title)} (${x.pct} %${x.gef ? ', Patient gefährdet' : ''})</a>` : ''; };
  const hasDebrief = (id) => !!(LASTD && LASTD.c.id === id && RUN === LASTD.r && RUN.finished);
  route(/^\/fall\/([\w-]+)\/auswertung(?:\/(\d+))?$/, (id, at) => {
    at = /^\d+$/.test(at || '') ? +at : null;   // Router reicht eine fehlende Gruppe als „undefined“ weiter
    if (hasDebrief(id) && (!at || LASTD.at === at)) renderDebrief(false, !!at);
    else if (loadDebrief(id, at)) renderDebrief(false, !!at);
    else location.replace('#/fall/' + id);
  });
  function renderDebrief(first, past) {
    const { c, r, items, max, errN, pts, pct, newBest, firstTry, fewActs, at, gm = [] } = LASTD;
    const need = Math.max(1, Math.ceil(max * 0.65) - pts);   // Kritik 11, F25: 50–64 % als Abstand zu „solide“, nicht als Durchfallen
    // Kritik 22, F3: eine schädliche Dosis oder ein falsches Medikament begrenzt das Urteil, die Punkte bleiben sichtbar
    const gef = gefahr(r), verdict = gef.length ? `<span class="vbad">Patient gefährdet:</span> ${esc(gef.join(', '))}.` : pct >= 85 ? 'Sehr gut versorgt.' : pct >= 65 ? 'Solide, mit Lücken.' : pct >= 50 ? `Fast solide – noch ${need} ${need === 1 ? 'Punkt' : 'Punkte'} bis 65 %. Unten steht, wo sie liegen.` : 'Unter 50 % – die Punkte unten zeigen, woran es lag.';   // Kritik 8, F14: kein zweites „Nochmal“
    const idx = CASES.indexOf(c), next = CASES[(idx + 1) % CASES.length];
    // Kritik 20, F2: die wirklich gegebene Dosis aus dem Protokoll – a.l nennt immer die Standarddosis
    const gaben = {}; (r.acts || []).forEach(x => { if ((ACT[x.id] || {}).drug) gaben[x.lab] = (gaben[x.lab] || 0) + 1; });
    const meds = r.acts ? Object.entries(gaben).map(([l, n]) => l + (n > 1 ? ` (${n} ×)` : '')) : ACTIONS.filter(a => a.drug && (r.own || {})[a.id]).map(a => a.l);
    // ein Hauptknopf (Impeccable Kritik 3, F4): ab 65 % weiter zum Fachwissen-Quiz, darunter erst nochmal spielen
    const quizFirst = !gef.length && pct >= 65 && !!(ET.fqHas && ET.fqHas(c.id));
    // das Wichtigste zuerst (F11): bis zu 3 verpasste Punkte mit dem größten Punktverlust; alle Punkte darunter aufklappbar
    const miss = items.filter(i => i.pts < i.max && !i.od).sort((a, b) => (b.max - b.pts) - (a.max - a.pts)).slice(0, 3);
    // Schaden zuerst (Impeccable Kritik 4, F2; Kritik 22, F3): Fehler (−2) direkt unter dem Ergebnis, Dosisfehler vorn; dann „Gut gemacht“, „Beim nächsten Mal zuerst“, Dosen, Hinweise
    const isD = (e) => / \(Dosis\)$/.test(e.t), harm = r.errs.filter(e => e.sev === 'err').sort((a, b) => (isD(b) || !!b.med) - (isD(a) || !!a.med)), hints = r.errs.filter(e => e.sev !== 'err');
    // Gut gemacht zuerst (Impeccable Kritik 5, F19): bis zu 3 voll erreichte Punkte mit dem höchsten Gewicht – ehrlich, aber nicht nur Rot
    const good = items.filter(i => i.max > 0 && i.pts === i.max).sort((a, b) => b.max - a.max).slice(0, 3);
    // ein Haupt- und ein Nebenknopf (Impeccable Kritik 5, F18); Quiz, Skills und Zufallsfall unter „Weiter üben“
    const fq = !!(ET.fqHas && ET.fqHas(c.id)), fqB = fq && ET.fqBest(c.id) != null ? ` (Bestwert ${ET.fqBest(c.id)} %)` : '';
    const againB = (cls) => `<button class="btn${cls}" id="again">Nochmal spielen</button>`, quizB = (cls) => `<a class="btn${cls}" href="#/fallquiz/${c.id}" id="fqgo">Fachwissen-Quiz${fqB}</a>`;
    // Kritik 11, F12: Fehler sofort üben – unter 65 % der Hauptknopf (Lückenkarten dieses Falls), sonst unter „Weiter üben“
    const gapN = ET.gapCaseN ? ET.gapCaseN(c.id) : 0, gapFirst = gapN > 0 && !quizFirst && !gef.length;   // nach einer schädlichen Dosis / einem falschen Medikament zuerst nochmal spielen
    const gapB = (cls) => `<a class="btn${cls}" href="#/luecken/fall/${c.id}" id="gapgo">Fehler aus diesem Fall üben (${gapN})</a>`;
    const more = [quizFirst || gapFirst ? againB(' sm') : '', quizFirst || gef.length ? (gapN ? gapB(' sm') : '') : '', !quizFirst && fq ? quizB(' sm') : '']   // Kritik 13, F9: kein Zufallsfall mehr hier, höchstens ein Skill
      .concat(ET.skillsUsed ? ET.skillsUsed(r.own).slice(0, 1).map(sk => `<a class="btn sm" href="#/skills/${sk.id}" title="${esc(ET.skRecTxt(sk))}">Skill üben: ${esc(sk.name)}</a>`) : []).filter(Boolean);
    const errLi = (e) => `<li class="${e.sev === 'err' ? 'no' : 'part'}"><span class="ic">${e.sev === 'err' ? '✗' : '!'}</span><span>${esc(e.t)}<span class="why">${esc(e.w)}</span></span><span class="pts">${e.sev === 'err' ? '−2' : ''}</span></li>`;
    const checkLi = (i) => { const cl = i.pts === i.max ? 'ok' : i.pts > 0 ? 'part' : 'no'; return `<li class="${cl}"><span class="ic">${cl === 'ok' ? '✓' : cl === 'part' ? '◐' : '✗'}</span><span>${esc(i.label)}${i.why ? `<span class="why">${esc(i.why)}</span>` : ''}</span><span class="pts">${i.pts}/${i.max}</span></li>`; };
    // Kritik 10, F1: aus „Letzte Fälle“ geöffnet → zurück ins Profil, mit Datum
    const when = at ? new Date(at).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' }) : '';
    app().innerHTML = `<div class="pagehead">${past ? '<a class="btn ghost sm" href="#/profil">← Profil</a>' : '<a class="btn ghost sm" href="#/faelle">← Fälle</a>'}<h1>Auswertung: ${esc(c.title)}</h1><p>${r.blind ? '<span class="tag">Zufallsfall</span> Aufgelöst: ' : ''}${esc(folderName(c))} · ${LVL[c.level]}</p>${past && when ? `<p>Gespielt am ${esc(when)}</p>` : ''}</div>
    <div class="result">
      <div class="stack">
        <section class="panel"><h3>Ergebnis</h3><div class="score" data-pct="${pct}">${pts}<small> / ${max} Punkte · ${pct} %</small></div>
          <div class="meter"><i class="${gef.length ? 'bad' : pct >= 85 ? 'good' : pct >= 50 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
          <div class="verdict">${verdict}${newBest && !gef.length ? ' <span class="tag good">Neuer Bestwert</span>' : firstTry ? ' <span class="tag">Erster Versuch</span>' : ''}</div>
          <p class="note">Falldauer ${r.t} min · ${Object.keys(r.done).length} ${Object.keys(r.done).length === 1 ? 'Maßnahme' : 'Maßnahmen'}${errN ? ` · ${errN} Fehler (je −2 Punkte)` : ''}${meds.length ? ` · Medikamente: ${esc(meds.join('; '))}` : ''}</p>
          ${fewActs ? '<p class="note">Weniger als 2 Maßnahmen – Versäumtes kommt nicht in die Wissenslücke, nur echte Fehler.</p>' : ''}
          <div class="row dnext">${gapFirst ? gapB(' primary') : quizFirst ? quizB(' primary') : againB(' primary')}<a class="btn" href="#/fall/${next.id}" id="nextcase">Nächster Fall: ${esc(next.title)}</a></div>${gm.length && !past ? `<p class="gline">${gm.map(esc).join(' · ')}</p>` : ''}
          </section>
        ${harm.length ? `<section class="panel dfirst dschad"><h3>Das hat dem Patienten geschadet</h3><ul class="checks">${harm.map(errLi).join('')}</ul></section>` : ''}
        ${good.length ? `<section class="panel dgood"><h3>Gut gemacht</h3><ul class="checks">${good.map(checkLi).join('')}</ul></section>` : ''}
        ${miss.length ? `<section class="panel dfirst"><h3>Beim nächsten Mal zuerst</h3><ul class="checks">${miss.map(checkLi).join('')}</ul></section>` : ''}
        <section class="panel dmorepan"><div class="dmorebtn"><span class="note">Weiter üben</span>${more.join('')}</div></section>   <!-- Kritik 7, F6: erst lesen, was fehlte, dann weiter üben -->
        ${r.doses.length ? `<section class="panel"><h3>Medikamente & Dosen</h3><ul class="checks">${r.doses.map(x => { const cl = x.j === 'ok' ? 'ok' : x.j === 'low' ? 'part' : 'no'; return `<li class="${cl}"><span class="ic">${cl === 'ok' ? '✓' : cl === 'part' ? '◐' : '✗'}</span><span>${esc(x.name)}: ${esc(x.given)}<span class="why">${esc(x.how)} · Minute ${x.m} · ${x.stop ? 'keine Anwendung: ' + esc(x.stop) : 'SAA: ' + esc(x.should)}</span></span><span class="pts">${x.j === 'ok' ? 'richtig' : x.j === 'low' ? 'zu wenig' : x.j === 'high' ? 'zu viel' : 'KI'}</span></li>`; }).join('')}</ul></section>` : ''}
        ${hints.length ? `<section class="panel"><h3>Hinweise</h3><ul class="checks">${hints.map(errLi).join('')}</ul></section>` : ''}
        ${ET.ueHTML ? ET.ueHTML(c, r) : ''}
      </div>
      <div class="stack">
        <details class="panel dall"${miss.length ? '' : ' open'}><summary><h3>Alle Bewertungspunkte <small>${items.filter(i => i.pts === i.max).length} von ${items.length} Kriterien voll erfüllt</small></h3></summary><ul class="checks">${items.map(checkLi).join('')}</ul></details>
        ${c.ekg12 && c.ekg12 !== 'normal' && EKG.INFARCT[c.ekg12] ? `<section class="panel"><h3>12-Kanal-EKG dieses Falls</h3><div class="strip zoomable" tabindex="0">${EKG.twelveSVG(c.ekg12)}</div><p class="note">${esc(EKG.INFARCT[c.ekg12].name)}</p></section>` : ''}
        <details class="panel log dmore"><summary><h3>Dein Fallprotokoll <small>${r.log.length}</small></h3></summary><ol>${r.log.map(l => `<li class="${l.kind}"><span class="m">${pad2(l.m)}′</span><span>${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}</span></li>`).join('') || '<li class="empty">Keine Maßnahmen.</li>'}</ol></details>
        <details class="panel dmore"><summary><h3>Lernpunkte <small>${c.teach.length}</small></h3></summary><ul class="teach">${c.teach.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
        ${r.hist.length > 1 && r.t > 0 ? `<details class="panel dmore"><summary><h3>Verlauf der Vitalwerte</h3></summary><p class="note">Tatsächliche Werte, auch wenn du sie nicht gemessen hast. Grün = Zielbereich.</p>
          <div class="lbl">Herzfrequenz /min</div>${trendSVG('hf', ...((c.ziel && c.ziel.hf) || [60, 100]))}
          <div class="lbl">RR systolisch mmHg</div>${trendSVG('rrs', ...((c.ziel && c.ziel.rrs) || [100, 160]))}
          <div class="lbl">SpO₂ %</div>${trendSVG('spo2', ...((c.ziel && c.ziel.spo2) || [94, 100]))}</details>` : ''}
        ${ET.kbBox && ET.kbForCase && ET.kbForCase(c.id) ? `<section class="panel kbdeb">${ET.kbBox(ET.kbForCase(c.id), { label: 'Krankheitsbild nachlesen', link: true })}</section>` : ''}
        ${bprPanel(c)}
      </div>
    </div>`;
    // Kritik 8, F20: Abschnitte der Auswertung sind Ebene 2, ihre Unterpunkte Ebene 3 (vorher h1 → h3 / h4)
    const swapTag = (h, t) => { const n = document.createElement(t); [...h.attributes].forEach(a => n.setAttribute(a.name, a.value)); while (h.firstChild) n.appendChild(h.firstChild); h.replaceWith(n); };
    $$('#app .result h3').forEach(h => swapTag(h, 'h2')); $$('#app .result h4').forEach(h => swapTag(h, 'h3'));
    $('#again').onclick = () => { startCase(c); location.hash = '#/fall/' + c.id; render(); };
    if (ET.ueBind) ET.ueBind(c, r);
    // Übergabe-Entwurf mit der gespeicherten Auswertung sichern (ueBind schreibt ihn in r.ueText)
    const ut = $('#uetxt'); let utT = 0; if (ut) ut.addEventListener('input', () => { clearTimeout(utT); utT = setTimeout(saveDebrief, 600); });
    bindZoom(app());
    window.scrollTo(0, 0);
  }
  function bprPanel(c) {
    const b = c.bpr; if (!b) return '';
    const sec = (h, arr) => arr && arr.length ? `<h4>${esc(h)}</h4><ul class="teach">${arr.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
    const src = b.src ? `${b.src}${b.s ? ', ' + b.s : ''}` : `${window.ET_DRUGS_SOURCE || 'SAA und BPR 2025'}, S. ${b.s}`;
    return `<details class="panel bprcase dmore"><summary><h3>${b.src ? 'Krankheitsbild' : 'Behandlungspfad'}: ${esc(b.t)} <small>${esc(src)}</small></h3></summary>
      ${b.def ? `<p>${esc(b.def)}</p>` : ''}${b.patho ? `<p><b>Pathophysiologie:</b> ${esc(b.patho)}</p>` : ''}${sec('Hinweise / Symptome', b.zeichen)}${sec(b.src ? 'Vorgehen' : 'Vorgehen nach BPR', b.vorgehen)}${(b.tabellen || []).map(tableHTML).join('')}${sec('Wichtig', b.merke)}${sec('No-Gos', b.cave)}</details>`;
  }
  function trendSVG(k, lo, hi) {
    const h = RUN.hist, W = 300, H = 70;
    const vals = h.map(p => p[k]); const mn = Math.min(lo, ...vals) - 8, mx = Math.max(hi, ...vals) + 8;
    const tm = Math.max(1, h[h.length - 1].t);
    const X = t => 6 + t / tm * (W - 12), Y = v => H - 6 - (v - mn) / (mx - mn) * (H - 12);
    const d = h.map((p, i) => (i ? 'L' : 'M') + X(p.t).toFixed(1) + ' ' + Y(p[k]).toFixed(1)).join('');
    const meds = ACTIONS.filter(a => a.drug && isDone(a.id)).map(a => RUN.done[a.id]);
    return `<svg class="trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf ${k}"><rect x="6" y="${Y(hi)}" width="${W - 12}" height="${Y(lo) - Y(hi)}" fill="var(--good-soft)"/>
      <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>
      ${meds.map(t => `<path d="M${X(t)} ${H - 2}l-3 -5h6z" fill="var(--warn)"/>`).join('')}
      <text x="${W - 6}" y="13" text-anchor="end" font-size="12" fill="var(--muted)">${Math.round(vals[vals.length - 1])}</text></svg>`;
  }

  Object.assign(ET, { doseHint, logFits, listCat, lvlDots, RUN, CASE, NORMAL, BOUNDS, clampV, out, shown, startCase, isDone, tgt, tick, logIt, fireEvents, val, fill, doAction, askDose, pressAct, judgeDose, doseAsk, SEEN_NAME, missing, V, fmt, ageOf, needMsg, SCALC, MON, curGroup, showLog, monitorRhythm, renderPlay, drawActs, tile, updatePlay, openHandover, openED, needED, judgeFL, judgeED, evaluate, finishCase, bprPanel, trendSVG, fcHasDebrief: hasDebrief, fcDebAt: debAt, lastDebrief, lastDebLink, run: () => RUN, curCase: () => CASE, numClaims, numOff, FL_NAME });
})(window.ET);
