/* EinsatzTrainer – Tab „Prüfung“ (1.165.0): Vorbereitung nach dem Aufbau des Staatsexamens (NotSan-APrV §§ 15–17)
 * Seiten: #/pruefung (Übersicht) · #/pruefung/teil/<id> · #/pruefung/modul/<id> · #/pruefung/lauf (laufende Übung) · #/pruefung/ergebnis. Die Simulation liegt in js/pruefung.js.
 * Daten: data/pruefung/_index.js (Teile, Module, Links) und data/pruefung/<dat>.js (Fälle mit offenen Aufgaben, erst beim Üben geladen).
 * Speicher P.klausur (Sicherung automatisch; Zurücksetzen und Laden in js/lernstand.js):
 *   datum  'JJJJ-MM-TT' erster Prüfungstag · papier true = Antworten auf Papier
 *   t      { <Aufgabe>: { b: Bestwert %, l: zuletzt %, n: Versuche, at, g: [bis zu 2 Tage mit ≥ Ziel] } } – „sicher“ = an zwei Tagen ≥ Ziel
 *   lauf   laufende Übung (Entwürfe bleiben beim Verlassen erhalten; ms = verbrauchte Zeit, Verlassen hält die Uhr an, pz = Pausen) · runs die letzten 30 Übungen
 * Bewertung = Selbstcheck mit Kernpunkten; unter 60 % kommt die Aufgabe als Karte in die Wissenslücke (Schlüssel kw:<Aufgabe>).
 * Mündlich (1.178.0, Teil m, L.m = 1): laut sprechen (oder Stichworte, K().stich), Sprechzeit läuft mit (L.sp in Sekunden), nach jeder Frage gleich vergleichen,
 *   danach die Nachfrage der Prüferin (Feld nach: { q, m }, ohne Punkte). Gespräch = ein Fall, ganze Prüfung = je ein Fall aus den drei Themenbereichen. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, rt, app, P, save, route, render, shuffle, gapAdd, SRS, SUBS, THEMEN, mastery, resolveLink } = ET;
  const PR = window.ET_PRUEF, ZIEL = PR.ziel, LUECKE = 60;
  const K = () => (P.klausur = P.klausur || {});
  const teilOf = (mod) => PR.teile.find(t => t.module.includes(mod));
  const isM = (mod) => (teilOf(mod) || {}).art === 'Mündlich';
  const plain = (s) => String(s).replace(/\*\*/g, '');
  // Kritik 20, F10: Lernseite, Quiz und Karten aus dem Tab Prüfung führen dorthin zurück, wo man herkam (ET.prOrt setzt der Router); sonst null
  ET.prBack = () => {
    if (ET.navTab() !== 'pruefung' || !ET.prOrt) return null;
    const [, , a, b] = ET.prOrt.split('/'), t = a === 'teil' && PR.teile.find(x => x.id === b), m = a === 'modul' && PR.module[b];
    return ['#' + ET.prOrt, t ? t.n : m ? plain(m.t) : a === 'plan' ? 'Lernplan' : a === 'simulation' ? 'Schnelltest' : a === 'ergebnis' || a === 'bericht' || (a === 'praxis' && b) ? 'Auswertung' : a === 'praxis' ? 'Praktische Prüfung' : 'Prüfung'];
  };

  // ---------- Daten bei Bedarf laden (offline aus dem Speicher der App) ----------
  function load(dat) {
    if (PR.data[dat]) return Promise.resolve(PR.data[dat]);
    return new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'data/pruefung/' + dat + '.js';
      s.onload = () => PR.data[dat] ? ok(PR.data[dat]) : no(new Error('Aufgabendatei ohne Inhalt: ' + dat));
      s.onerror = () => no(new Error('Die Aufgaben konnten nicht geladen werden (' + dat + ').'));
      document.head.appendChild(s);
    });
  }
  // Klausur mit Fällen aus mehreren Modulen: Dateien zusammenführen
  const loadAll = (dat) => Array.isArray(dat) ? Promise.all(dat.map(load)).then(a => ({ faelle: a.flatMap(d => d.faelle) })) : load(dat);
  const modOf = (id) => Object.keys(PR.module).find(k => PR.module[k].pre && id.startsWith(PR.module[k].pre + '-'));
  const tasksOf = (D) => D.faelle.flatMap(f => f.aufgaben.map(a => ({ f, a })));
  // „Erst kurz lesen“ (1.166.0): Abschnitte der Lernseiten, die zu den Aufgaben gehören (Feld les = Titel des Abschnitts in einer Lernseite des Moduls)
  function lesen(mod, D, ids) {
    const out = [];
    ids.forEach(id => { const x = find(D, id), t = x && x.a.les; if (!t || out.some(o => o.a.t === t)) return;
      for (const sub of PR.module[mod].lern || []) { const i = ((THEMEN[sub] || {}).abschnitte || []).findIndex(a => a.t === t); if (i >= 0) { out.push({ sub, i, a: THEMEN[sub].abschnitte[i] }); break; } } });
    return out;
  }
  const find = (D, id) => tasksOf(D).find(x => x.a.id === id);
  const maxP = (a) => a.p;
  const ticked = (a, idx) => Math.min(a.p, (idx || []).reduce((s, i) => s + (a.punkte[i] ? a.punkte[i].p : 0), 0));

  // Prüfung einer Aufgabendatei (Selbsttest und Skill /klausur)
  function validate(dat, D) {
    const bad = [], ids = new Set(), e = (t) => bad.push(dat + ': ' + t);
    const mod = Object.values(PR.module).find(m => m.dat === dat);
    if (!D || !Array.isArray(D.faelle) || !D.faelle.length) return [dat + ': keine Fälle'];
    if (!D.stand) e('stand fehlt');
    D.faelle.forEach(f => {
      if (!f.id || !f.titel || !f.kurz || !(f.lage || []).length) e(`Fall ${f.id || '?'}: id, titel, kurz oder lage fehlt`);
      if ((f.aufgaben || []).length < 6) e(`${f.id}: weniger als 6 Aufgaben`);
      (f.aufgaben || []).forEach(a => {
        if (!a.id || ids.has(a.id)) e('Aufgaben-id fehlt oder doppelt: ' + a.id); ids.add(a.id);
        if (!OPS[a.op]) e(`${a.id}: unbekannter Operator ${a.op}`);
        if (!a.q || !a.muster || !a.src) e(`${a.id}: Frage, Musterlösung oder Quelle fehlt`);
        if (dat.startsWith('m-') && !(a.nach && a.nach.q && a.nach.m)) e(`${a.id}: Nachfrage (nach) fehlt`);
        if (!Array.isArray(a.punkte) || a.punkte.length < 3) e(`${a.id}: weniger als 3 Kernpunkte`);
        else if (a.punkte.reduce((s, x) => s + x.p, 0) < a.p || !(a.p > 0)) e(`${a.id}: Kernpunkte ergeben weniger als ${a.p} Punkte`);
      });
    });
    if (mod) { const all = tasksOf(D); if (mod.n !== all.length || mod.p !== all.reduce((s, x) => s + x.a.p, 0)) e(`n / p in _index.js passen nicht (${all.length} Aufgaben, ${all.reduce((s, x) => s + x.a.p, 0)} Punkte)`);
      const mid = Object.keys(PR.module).find(k => PR.module[k] === mod); all.forEach(x => { if (!lesen(mid, D, [x.a.id]).length) e(`${x.a.id}: Abschnitt „${x.a.les || '–'}“ (les) steht in keiner Lernseite des Moduls`); });
      if (all.some(x => !x.a.id.startsWith(mod.pre + '-'))) e('Aufgaben-ids passen nicht zu pre'); }
    return bad;
  }
  // Operatoren (Aufforderungsverben): was die Antwort leisten muss
  const OPS = { Nennen: 'Kurz auflisten, Stichworte genügen.', Beschreiben: 'Den Ablauf geordnet in eigenen Worten darstellen.', 'Erläutern': 'Den Zusammenhang verständlich machen und sagen, warum.', Vergleichen: 'Unterschiede und Gemeinsamkeiten gegenüberstellen.',
    Beurteilen: 'Die Lage einschätzen und mit Regeln oder Befunden begründen.', 'Begründen': 'Sagen, warum. Nenne die Regel oder die Wirkung dahinter.', Zuordnen: 'Zu jedem Punkt das Passende nennen.', Ableiten: 'Aus den Angaben im Fall Schlüsse ziehen.', Berechnen: 'Rechenweg und Ergebnis mit Einheit angeben.', 'Übersetzen': 'Sinngemäß richtig, in einfachen, ganzen Sätzen.' };

  // ---------- Stand je Aufgabe / Modul ----------
  const T = () => (K().t = K().t || {});
  const safe = (id) => ((T()[id] || {}).g || []).length >= 2;
  function modState(id) {
    const m = PR.module[id], subs = m.lern || [], ids = m.pre ? Object.keys(T()).filter(k => k.startsWith(m.pre + '-')) : [];
    const read = subs.filter(s => (P.lernSeen || {})[s]).length;
    const ms = subs.map(s => mastery(s)), n = ms.reduce((s, x) => s + x.n, 0), a = ms.reduce((s, x) => s + x.a, 0);
    const sich = ids.filter(safe).length, done = ids.length;
    return { subs: subs.length, read, n, a, done, sich, tn: m.dat ? m.n : 0,
      gelesen: subs.length ? read === subs.length : null, geuebt: n ? a / n >= 0.5 : null, reif: m.dat ? sich === m.n : null, any: read > 0 || a > 0 || done > 0 };
  }
  const chip = (on, name, txt) => `<li class="pst${on ? ' on' : ''}"><span class="ic" aria-hidden="true">${on ? '✓' : '○'}</span><span><b>${name}</b><span class="why">${txt}</span></span></li>`;
  const stateLine = (s) => { const o = []; if (s.subs) o.push(`${s.read}/${s.subs} gelesen`); if (s.tn) o.push(`${s.done}/${s.tn} Aufgaben geübt, ${s.sich} sicher`); return o.join(' · '); };

  // ---------- Übersicht ----------
  const DAY = 864e5;
  const dateTxt = (iso) => new Date(iso + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  // Kritik 16, F6: ein Termin je Prüfungsteil, alles freiwillig. K().termine = { k1: 'JJJJ-MM-TT', … }; K().datum = ein Termin ohne Teil (bis 1.184).
  // Countdown, Lernplan und Prüfungstag richten sich nach dem nächsten Termin; vergangene Teile fallen aus Plan und Vorschlägen heraus.
  const heuteISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const termine = () => K().termine || {}, vorbei = (id) => !!termine()[id] && termine()[id] < heuteISO();
  function termin() {
    const e = PR.teile.map(t => [t.id, termine()[t.id]]).filter(x => x[1]); if (!e.length) return K().datum ? { d: K().datum, ids: [] } : null;
    const h = heuteISO(), z = e.map(x => x[1]).sort(), d = z.find(x => x >= h) || z[z.length - 1]; return { d, ids: e.filter(x => x[1] === d).map(x => x[0]) };
  }
  function daysLeft() { const x = termin(); if (!x) return null; const t = new Date(x.d + 'T00:00'), n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / DAY); }
  const teilName = (id) => PR.teile.find(t => t.id === id).n;
  const wasTxt = () => { const i = (termin() || { ids: [] }).ids; return i.length !== 1 ? 'Prüfung' : i[0] === 'm' ? 'mündliche Prüfung' : i[0] === 'p' ? 'praktische Prüfung' : teilName(i[0]); };
  const bisTxt = () => { const i = (termin() || { ids: [] }).ids; return i.length !== 1 ? 'zur Prüfung' : i[0] === 'm' ? 'zur mündlichen Prüfung' : i[0] === 'p' ? 'zur praktischen Prüfung' : teilName(i[0]); };
  const nochTxt = (n) => `Noch ${n} ${n === 1 ? 'Tag' : 'Tage'} bis ${bisTxt()}`;
  // Fünf Datumsfelder für „Prüfung“ und „Lernplan“: id = Feld der Klausur 1, msg = Fehlerzeile
  const terminFelder = (id, msg) => `<fieldset class="ptermine"><legend${id === 'pd' ? ' class="sr-only"' : ''}>Wann sind deine Prüfungen?</legend><p class="note">Trag ein, was du schon weißt. Der Rest darf leer bleiben.</p>${PR.teile.map((t, i) => { const v = termine()[t.id] || (!i && !termin()?.ids.length && K().datum) || ''; return `<label class="field">${esc(t.n)} <input type="date" id="${i ? id + '-' + t.id : id}" data-te="${t.id}" data-alt="${v}"${v && v < heuteISO() ? '' : ` min="${heuteISO()}"`} value="${v}" aria-describedby="${msg}"></label>`; }).join('')}<p class="ferr" id="${msg}" role="alert"></p></fieldset>`;
  function terminLesen(msg) {
    const o = {}; for (const f of $$('.ptermine [data-te]')) { const v = f.value, n = teilName(f.dataset.te), bad = f.validity && f.validity.badInput;
      if (bad || (v && v < heuteISO() && v !== f.dataset.alt)) { $('#' + msg).textContent = `${n}: ${bad ? 'Das Datum ist unvollständig.' : 'Dieser Tag liegt in der Vergangenheit.'}`; f.focus(); return null; } if (v) o[f.dataset.te] = v; }
    return o; }
  // neuer Termin → Plan rechnet neu, auch zurück vom kurzen auf den vollen Plan (F3)
  function terminSetzen(o) { if (Object.keys(o).length) K().termine = o; else delete K().termine; delete K().datum; const p = K().plan; if (p) { delete p.kurz; delete p.day; } save(false); }
  function countdown(sub) {
    const n = daysLeft(), x = termin(), offen = PR.teile.filter(t => !termine()[t.id]).length, rest = PR.teile.filter(t => termine()[t.id] && x && termine()[t.id] > x.d && !vorbei(t.id)).sort((a, b) => termine()[a.id] < termine()[b.id] ? -1 : 1);
    const txt = n == null ? '<b>Wann sind deine Prüfungen?</b><span class="why">Mit den Terminen siehst du hier, wie viel Zeit bleibt.</span>'
      : n > 0 ? `<b>${nochTxt(n)}</b><span class="why">${dateTxt(x.d)}${n >= 14 ? ` · rund ${Math.round(n / 7)} Wochen` : ''}${rest.length ? ` · danach ${esc(rest[0].n)}` : ''}</span>`
        : n === 0 ? `<b>Heute ist ${wasTxt()}</b>${rest.length ? `<span class="why">Danach ${esc(rest[0].n)} am ${dateTxt(termine()[rest[0].id])}</span>` : ''}` : offen ? '<b>Wann ist dein nächster Prüfungsteil?</b><span class="why">Deine bisherigen Termine sind vorbei.</span>' : '<b>Alle Prüfungstermine sind vorbei</b>';
    return `<details class="${sub ? 'psub' : 'panel'} pdate" id="pdate"${n < 0 && n != null && offen ? ' open' : ''}><summary><span class="ptxt">${txt}</span><span class="pedit">${n == null ? 'Eintragen' : 'Ändern'}</span></summary>
      ${terminFelder('pd', 'pdmsg')}<div class="row"><button type="button" class="btn primary" id="pdok">Speichern</button>${x ? '<button type="button" class="btn ghost" id="pdno">Alle entfernen</button>' : ''}</div></details>`;
  }
  function bindTermin() { $('#pdok').onclick = () => { const o = terminLesen('pdmsg'); if (!o) return; terminSetzen(o); render(); }; if ($('#pdno')) $('#pdno').onclick = () => { terminSetzen({}); render(); }; }
  const withTasks = () => Object.entries(PR.module).filter(([id, m]) => m.dat && !isM(id));   // Schnellstart: nur schriftlich, die mündliche Prüfung hat eigene Knöpfe
  const klTeile = () => PR.teile.filter(t => t.art === 'Schriftlich' && t.module.some(m => PR.module[m].dat));   // Klausuren mit offenen Aufgaben
  // Zwei Plätze (Kritik 16, F7): K().lauf = aktive Übung, K().pause = die andere (eine lange ab 45 Minuten, eine kurze)
  const lauf = () => K().lauf, lang = (L) => L.min >= 45;
  const wechsel = () => { const a = K().lauf, p = K().pause; if (!p) return; K().lauf = p; if (a) K().pause = a; else delete K().pause; save(false); };
  const beantw = (L) => L.ids.filter(id => ((L.txt || {})[id] || '').trim() || (L.pap || {})[id]).length;
  const stand = (L) => istExam(L) ? (L.ph === 'k' ? 'Auswertung offen' : `${beantw(L)} von ${L.ids.length} beantwortet · noch ${restMin(L)} Minuten, die Uhr steht`) : `${L.m ? 'Frage' : 'Aufgabe'} ${L.i + 1} von ${L.ids.length}`;
  // Angefangene Übung fortsetzen: Prüfung, Prüfungsteil, Modul und „Heute“ (F10), mit Restzeit bei Übungen mit Uhr
  const resumeHTML = () => { const L = lauf(), p = K().pause; if (!L) return ET.praxisResume ? ET.praxisResume() : '';
    return `<div class="row"><a class="btn primary big" href="#/pruefung/lauf" id="presume"><span><b>Weitermachen</b><small>${esc(runName(L))} · ${stand(L)}</small></span></a>${p ? `<a class="btn big" href="#/pruefung/lauf/andere" id="presume2"><span><b>${lang(p) ? 'Zur pausierten Prüfung' : 'Zur kurzen Übung'}</b><small>${esc(runName(p))} · ${stand(p)}</small></span></a>` : ''}</div>`; };
  // Bereitschaft je Prüfungsteil (Kritik 15): jeder Teil muss für sich bestanden werden, darum zeigt die Startseite sie einzeln
  function bereit(t) {
    if (t.art === 'Praktisch') { const h = (K().praxisH || []).flatMap(e => e.st), ks = t.module.map(m => PR.module[m].px), da = ks.filter(k => h.some(s => s.k === k)), ok = ks.filter(k => { const l = h.filter(s => s.k === k).pop(); return l && l.pct >= ZIEL; }), ls = da.map(k => h.filter(s => s.k === k).pop().pct || 0);
      return { s: ls.length ? Math.round(ls.reduce((a, x) => a + x, 0) / ls.length) : null, px: 1, n: ks.length, da: da.length, ok: ok.length, txt: da.length ? `${da.length} von ${ks.length} Fallarten geübt, ${ok.length} am Trainingsziel` : 'Noch nicht begonnen · 4 Fälle mit Fachgespräch' }; }
    const st = t.module.map(modState), n = st.reduce((s, x) => s + x.tn, 0), da = st.reduce((s, x) => s + x.done, 0), ok = st.reduce((s, x) => s + x.sich, 0), W = t.art === 'Mündlich' ? 'Fragen' : 'Aufgaben';
    const l = Object.keys(T()).filter(k => t.module.some(m => PR.module[m].pre && k.startsWith(PR.module[m].pre + '-'))).map(k => T()[k].l || 0);
    return { s: l.length >= 3 ? Math.round(l.reduce((a, x) => a + x, 0) / l.length) : null, n, da, ok, txt: da ? `${da} von ${n} ${W} geübt, ${ok} sicher` : `Noch nicht begonnen · ${n} ${W}` };
  }
  const terminTxt = (id) => { const d = termine()[id]; return !d ? '' : vorbei(id) ? 'Termin vorbei · ' : `${new Date(d + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })} · `; };
  const teilRow = (t, b, schwach) => `<a class="hrow pteil" href="#/pruefung/teil/${t.id}"><span class="ti" aria-hidden="true">${ET.ico(t.icon)}</span><span class="ht"><b>${esc(t.n)}${schwach ? '<span class="tag pschw">Schwächster Teil</span>' : ''}</b><span class="why">${terminTxt(t.id)}${esc(b.txt)}</span><span class="pbar" aria-hidden="true"><i style="width:${b.px ? 0 : b.da / b.n * 100}%"></i><i class="ok" style="width:${b.ok / b.n * 100}%"></i></span></span><span class="go" aria-hidden="true">›</span></a>`;
  const runName = (r) => r.min === 120 ? (PR.teile.find(t => t.id === r.teil) || { n: 'Klausur' }).n : r.m && !r.mod ? 'Mündliche Prüfung' : `${plain((PR.module[r.mod] || { t: 'Übung' }).t)}${r.min === 45 ? (r.m ? ' · Gespräch' : ' · Prüfungsfall') : ''}`;
  // Mündliches Modul, das am längsten nicht geübt wurde
  const muendlich = () => { const zu = (m) => Math.max(0, ...Object.keys(T()).filter(k => k.startsWith(PR.module[m].pre + '-')).map(k => T()[k].at || 0)); return PR.teile.find(t => t.id === 'm').module.slice().sort((a, b) => zu(a) - zu(b))[0]; };
  // Als Nächstes: Lernplan von heute → schwächster Teil nach Ergebnissen (F4) → noch nicht begonnener Teil → der mit den meisten offenen Aufgaben → Einstieg (eine angefangene Übung steht davor, siehe Route)
  function naechstes(alle, sw0) {
    const offen = alle.filter(x => !vorbei(x.t.id)), teile = offen.length ? offen : alle, x = termin(), n = daysLeft(), bald = n > 2 && n <= 21 && x.ids.length ? teile.find(y => y.t.id === x.ids[0]) : null, sw = bald ? null : sw0;
    const pn = ET.planNext && ET.planNext(); if (pn) return pn;
    const any = teile.some(x => x.b.da), neu = teile.find(x => !x.b.da), s = bald || sw || neu || teile.slice().sort((a, b) => a.v - b.v)[0];
    const grund = bald ? `Dein nächster Termin, in ${n} Tagen.` : sw ? `Hier liegst du bisher bei ${s.b.s} %, das ist dein schwächster Teil.` : neu ? 'Diesen Teil hast du noch nicht geübt.' : 'Hier ist noch am meisten offen.';
    if (!any && !bald) { const m = ET.planOrder ? ET.planOrder[0] : 'k1-basis'; return { t: `Guter Einstieg: ${plain(PR.module[m].t)}`, d: 'Drei Aufgaben, etwa 15 Minuten. Neu im Thema? Vor den Aufgaben kannst du kurz lesen.', l: 'Drei Aufgaben üben', go: () => begin(15, m) }; }
    if (s.t.id === 'p') return { t: 'Ein Fall mit Fachgespräch', d: `${grund} Praktische Prüfung, etwa 20 Minuten.`, l: 'Fall auswählen', h: '#/pruefung/praxis' };
    const m = s.t.id === 'm' ? muendlich() : waehle(s.t.id);
    return { t: `${s.t.n}: ${plain(PR.module[m].t)}`, d: `${grund} ${s.t.id === 'm' ? 'Drei Fragen, laut beantwortet' : 'Drei Aufgaben'}, etwa 15 Minuten.`, l: s.t.id === 'm' ? 'Drei Fragen üben' : 'Drei Aufgaben üben', go: () => begin(15, m) };
  }
  const TIMES = { 5: ['5 Minuten', 'Eine Aufgabe', 'Eine Frage'], 15: ['15 Minuten', 'Drei Aufgaben', 'Drei Fragen'], 45: ['45 Minuten', 'Ein ganzer Prüfungsfall', 'Ganze mündliche Prüfung'], 120: ['120 Minuten', 'Klausur mit drei Fällen'] };

  // Alle Ergebnisse in einer Liste: Aufgaben, mündlich, praktisch, Schnelltest; was gespeichert ist, lässt sich öffnen (F18)
  function ergebnisse() {
    const L = K().letzt, o = (K().runs || []).map(r => { const p = Math.round(r.p / r.max * 100); return { at: r.at, t: runName(r), d: `${r.p} von ${r.max} Punkten${r.mn != null && r.mn < ZIEL ? `, schwächster Bereich ${r.mn} %` : ''}`, x: p + ' %', c: r.mn != null ? r.mn : p, h: L && Math.abs(L.at - r.at) < 2000 ? '#/pruefung/ergebnis' : '' }; });
    (K().praxisH || []).forEach((e, i) => { const l = e.st.map(s => s.pct), k = l.filter(p => p >= ZIEL).length; o.push({ at: e.end || e.at, t: e.one ? 'Fall mit Fachgespräch' : 'Praktischer Prüfungstag', d: e.one ? '' : `${k} von ${l.length} Fällen am Trainingsziel`, x: e.one ? l[0] + ' %' : `${k}/${l.length}`, c: Math.min(...l), h: '#/pruefung/praxis/bericht/' + i }); });
    (P.exams || []).forEach((e, i) => o.push({ at: e.at, t: 'Schnelltest', d: `Fall ${e.case} %, Fragen ${e.quiz} %, Megacode ${e.cpr} %`, x: e.total + ' %', c: Math.min(e.case, e.quiz, e.cpr), h: e.qz ? '#/pruefung/bericht/' + i : '' }));
    return o.sort((a, b) => b.at - a.at);
  }
  route(/^\/pruefung$/, () => {
    const teile = PR.teile.map(t => { const b = bereit(t); return { t, b, v: b.ok / b.n * 10 + b.da / b.n }; }), gez = teile.filter(x => x.b.s != null && !vorbei(x.t.id)).sort((a, b) => a.b.s - b.b.s), sw = gez.length > 1 && gez[0].b.s < ZIEL && gez[0].b.s < gez[1].b.s ? gez[0] : null;
    const n = daysLeft(), tag = n != null && n >= 0 && n <= 2 && ET.planTag ? ET.planTag(n) : '', res = resumeHTML(), nx = res || tag ? null : naechstes(teile, sw), kurz = ![lauf(), K().pause].some(L => L && !lang(L)) ? '<button type="button" class="btn" id="p5">Nur 5 Minuten: eine Aufgabe</button>' : '', erg = ergebnisse(), spr = !!K().sprechen;
    const weg = PR.teile.filter(t => vorbei(t.id)), wegTxt = !weg.length ? '' : `${weg.map(t => esc(t.n)).join(', ').replace(/, ([^,]*)$/, ' und $1')} ${weg.length > 1 ? 'sind' : 'ist'} vorbei. `;
    const kopf = `<div class="pagehead"><h1>Prüfung</h1><p>${n > 0 ? `${wegTxt}${nochTxt(n)}.` : n === 0 ? 'Heute zählt nur die Prüfung.' : weg.length === PR.teile.length ? 'Alle Prüfungsteile sind vorbei.' : n < 0 && n != null ? `${wegTxt}Trag unten deinen nächsten Termin ein.` : 'Schriftlich, mündlich, praktisch: Hier übst du alle Teile des Staatsexamens.'}</p></div>`;
    if (tag) {
      app().innerHTML = `${kopf}<div class="stack">${tag}${res}<details class="panel" id="ptrotz"><summary><b>Trotzdem üben</b></summary><div class="row">${kurz}</div>${ET.hubRows(PR.teile.filter(t => !vorbei(t.id)).map(t => ['#/pruefung/teil/' + t.id, t.icon, t.n, plain(t.t)]))}</details>${countdown()}</div>`;
      if ($('#p5')) $('#p5').onclick = () => begin(5); bindTermin(); return;
    }
    const test = ET.hubRows([['#/pruefung/simulation', '🎯', 'Schnelltest', P.exam ? 'Läuft: zur Übersicht der Stationen' : 'Ein Fall, 30 Ankreuzfragen aus allen Themen und ein Megacode, etwa 65 Minuten']]);
    app().innerHTML = `${kopf}
      <div class="stack">${res ? res + (kurz ? `<div class="row">${kurz}</div>` : '') : `<section class="panel pnext"><h2 class="sh">Als Nächstes</h2><p class="pnt">${esc(nx.t)}</p><p class="note">${esc(nx.d)}</p><div class="row">${nx.h ? `<a class="btn primary big" href="${nx.h}" id="pnx">${esc(nx.l)}</a>` : `<button type="button" class="btn primary big" id="pnx">${esc(nx.l)}</button>`}${kurz}</div><p class="note"><a class="pmore" href="#/pruefung/plan">${K().plan ? 'Ganzen Lernplan ansehen' : 'Termine eintragen und Lernplan erstellen'} →</a></p></section>`}
      <section class="hubg pteile"><h2 class="tileh">Die fünf Prüfungsteile</h2><p class="note">In der Prüfung musst du jeden Teil einzeln bestehen.</p><div class="hubl">${teile.map(x => teilRow(x.t, x.b, sw && x === sw)).join('')}</div></section>
      <details class="panel" id="pselbst"><summary><b>Selbst wählen, nach Zeit</b></summary>
        <div class="kmode" role="group" aria-label="Schreiben oder sprechen?"><button type="button" class="chip${spr ? '' : ' on'}" aria-pressed="${!spr}" data-spr="0">Schreiben</button><button type="button" class="chip${spr ? ' on' : ''}" aria-pressed="${spr}" data-spr="1">Sprechen</button></div>
        <div class="ptimes">${Object.entries(TIMES).filter(([, x]) => !spr || x[2]).map(([m, x]) => `<button type="button" class="btn ptime" data-min="${m}"><b>${x[0]}</b><span>${x[spr ? 2 : 1]}</span></button>`).join('')}</div>
        <div id="pkl" hidden><p>Welche Klausur?</p><div class="row">${klTeile().map(t => `<button type="button" class="btn" data-teil="${t.id}">${esc(t.n)}</button>`).join('')}</div></div></details>
      ${n == null || n < 0 ? countdown() : ''}${P.exam ? test : ''}
      <details class="panel" id="pmehr"><summary><b>Mehr</b><span class="scsum">${[n >= 0 && n != null ? 'Termine' : '', erg.length ? 'Ergebnisse' : '', P.exam ? '' : 'Schnelltest', 'Regeln'].filter(Boolean).join(', ')}</span></summary>
        ${n >= 0 && n != null ? countdown(1) : ''}
        ${erg.length ? `<details class="psub" id="perg"><summary><b>Bisherige Ergebnisse</b></summary><ul class="checks">${erg.slice(0, 10).map(r => { const c = stufe(r.c), b = esc(r.t); return `<li class="${c[0]}"><span class="ic" aria-hidden="true">${c[1]}</span><span>${r.h ? `<a class="pmore" href="${r.h}">${b}</a>` : b}<span class="why">${new Date(r.at).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })}${r.d ? ' · ' + r.d : ''}</span></span><span class="pts">${r.x}</span></li>`; }).join('')}</ul></details>` : ''}
        <details class="psub"><summary><b>So ist die Prüfung geregelt</b></summary><p>Bestanden ist sie nur, wenn jede Klausur, jeder mündliche Themenbereich und jedes Fallbeispiel mindestens „ausreichend“ ist. Jede nicht bestandene Klausur, die mündliche Prüfung und jedes Fallbeispiel kannst du einmal wiederholen.</p><p class="note">§§ 9, 15–17 NotSan-APrV. „Sicher“ heißt in der App: an zwei verschiedenen Tagen mindestens ${ZIEL} %. Das ist ein Trainingsziel, die Prüfungsordnung kennt nur Noten.</p></details>
        ${P.exam ? '' : test}</details></div>`;
    if (nx && nx.go) $('#pnx').onclick = (e) => { e.preventDefault(); nx.go(); };
    if ($('#p5')) $('#p5').onclick = () => begin(5);
    $$('.ptime').forEach(b => { b.onclick = () => { const m = +b.dataset.min; if (m < 45) return begin(m, spr ? muendlich() : undefined); if (m === 45) { location.hash = spr ? '#/pruefung/start/m' : '#/pruefung/start/45'; return; } $('#pkl').hidden = false; $('#pkl button').focus(); }; });
    $$('[data-spr]').forEach(b => { b.onclick = () => { if (b.dataset.spr === '1') K().sprechen = 1; else delete K().sprechen; save(false); render(); $('#pselbst').open = true; $(`[data-spr="${b.dataset.spr}"]`).focus({ preventScroll: true }); }; });
    $$('#pkl [data-teil]').forEach(b => { b.onclick = () => { location.hash = '#/pruefung/start/120/' + b.dataset.teil; }; });
    bindTermin();
  });

  route(/^\/pruefung\/teil\/(\w+)$/, (id) => {
    const t = PR.teile.find(x => x.id === id); if (!t) { location.replace('#/pruefung'); return; }
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>${esc(t.n)}</h1><p>${esc(t.t)}</p></div>${resumeHTML()}
      <section class="panel"><p class="pwie">${esc(t.wie)} <b>Dauer: ${esc(t.dauer)}.</b></p><details class="kmust"><summary>Rechtsgrundlage</summary><p class="note">${esc(t.par)} NotSan-APrV${/\d/.test(t.tb) ? `, Themenbereiche ${esc(t.tb)} der Anlage 1` : ''}</p></details></section>
      ${klTeile().includes(t) ? `<div class="row"><button type="button" class="btn primary" id="pk3">Drei Aufgaben üben</button><a class="btn" href="#/pruefung/start/120/${t.id}" id="pkgo">Ganze Klausur · 120 Minuten</a></div>` : ''}
      ${t.art === 'Mündlich' && t.module.every(m => PR.module[m].dat) ? '<div class="row"><a class="btn primary" href="#/pruefung/start/m" id="pmgo">Ganze mündliche Prüfung</a></div>' : ''}
      ${t.art === 'Praktisch' && !K().praxis ? '<div class="row"><a class="btn primary" href="#/pruefung/praxis">Prüfungstag · 4 Fälle mit Fachgespräch</a></div>' : ''}
      ${ET.hubGroup('Module', t.module.map(m => { const M = PR.module[m], s = modState(m); return ['#/pruefung/modul/' + m, M.dat ? '📝' : '📖', plain(M.t), `${plain(M.kurz)}${s.any ? ' · ' + stateLine(s) : ''}`, null, M.dat ? 'hl' : '']; }))}
      ${t.tipps ? `<section class="panel"><h2 class="sh">${t.art === 'Mündlich' ? 'So überzeugst du im Gespräch' : 'So überzeugst du in der Prüfung'}</h2><ul class="teach">${t.tipps.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
      ${t.module.every(m => PR.module[m].dat) ? `<p class="note">Zu jedem Modul gibt es ${t.art === 'Mündlich' ? 'Lernseiten und Prüfungsgespräche' : 'eine Lernseite und offene Prüfungsaufgaben'}.</p>` : t.module.some(m => PR.module[m].dat) ? '<p class="note">Hervorgehoben: Module mit offenen Prüfungsaufgaben. Die übrigen verlinken vorerst, was die App dazu schon hat.</p>' : '<p class="note">In jedem Modul kannst du auch nur einen Fall mit Fachgespräch üben.</p>'}`;
    if ($('#pk3')) $('#pk3').onclick = () => begin(15, null, null, t.id);
  });

  route(/^\/pruefung\/modul\/([\w-]+)$/, (id) => {
    const m = PR.module[id], t = teilOf(id); if (!m || !t) { location.replace('#/pruefung'); return; }
    const s = modState(id), links = (m.links || []).map(resolveLink).filter(Boolean);
    const lern = (m.lern || []).filter(x => SUBS[x] && THEMEN[x]);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/teil/${t.id}">← ${esc(t.n)}</a><h1>${esc(m.t)}</h1><p>${esc(m.kurz)}</p></div>${resumeHTML()}
      ${s.subs || s.tn ? `<ul class="pstate">${s.subs ? chip(s.gelesen, 'Gelesen', `${s.read} von ${s.subs} Lernseiten`) : ''}${s.n ? chip(s.geuebt, 'Quiz und Karten', `${Math.round(s.a / s.n * 100)} % geübt, Ziel ist die Hälfte`) : ''}${s.tn ? chip(s.reif, isM(id) ? 'Prüfungsfragen' : 'Prüfungsaufgaben', `${s.done} von ${s.tn} geübt, ${s.sich} sicher (an zwei Tagen ab ${ZIEL} %)`) : ''}</ul>` : ''}
      ${m.dat ? `<section class="hubg" id="ptasks"><h2 class="tileh">${isM(id) ? 'Prüfungsgespräche' : 'Offene Prüfungsaufgaben'}</h2><div class="row pgo"><button type="button" class="btn primary" data-min="15">${isM(id) ? 'Drei Fragen' : 'Drei Aufgaben'} üben</button><button type="button" class="btn" data-min="5">Eine ${isM(id) ? 'Frage' : 'Aufgabe'}</button></div><div id="pfaelle"><p class="note">Lädt …</p></div></section>`
        : m.px ? '<section class="panel"><p><b>Ein Fall wie in der Prüfung:</b> Du versorgst den Patienten, danach erklärst und begründest du dein Vorgehen im Fachgespräch. Zusammen etwa 20 Minuten.</p><div class="row"><button type="button" class="btn primary" id="pxone">Fall mit Fachgespräch starten</button></div></section>'
        : `<section class="panel"><p><b>Offene Prüfungsaufgaben folgen.</b> Bis dahin lernst du mit dem, was die App zu diesem Thema schon hat.</p></section>`}
      ${lern.length ? ET.hubGroup('Lernen', lern.flatMap(x => { const q = mastery(x); return [['#/lernen/thema/' + x, '📖', plain(SUBS[x].name), `Lernseite${(P.lernSeen || {})[x] ? ' · gelesen ✓' : ''} · ${q.q} Fragen · ${q.c} Karten`]]; })) : ''}
      ${m.mehr ? ET.hubGroup('Üben', m.mehr) : ''}
      ${links.length ? `<section class="panel"><h2 class="sh">Passt dazu in der App</h2><div class="chips llinks">${links.map(([l, h]) => `<a class="chip" href="${h}">${esc(l.replace(/^(Fall|Megacode|Score): /, ''))}</a>`).join('')}</div></section>` : ''}`;
    if ($('#pxone')) $('#pxone').onclick = () => ET.praxisStart([m.px]);
    if (!m.dat) return;
    $$('.pgo [data-min]').forEach(b => { b.onclick = () => begin(+b.dataset.min, id); });
    const hash = location.hash;
    load(m.dat).then(D => { if (location.hash !== hash) return;
      $('#pfaelle').innerHTML = `<ul class="pcases">${D.faelle.map(f => { const n = f.aufgaben.length, p = f.aufgaben.reduce((x, a) => x + a.p, 0), d = f.aufgaben.filter(a => T()[a.id]), av = d.length === n ? Math.round(d.reduce((x, a) => x + T()[a.id].l * a.p, 0) / p) : null;
        const E1 = isM(id) ? ['button type="button"', 'button'] : [`a href="#/pruefung/start/45/${id}/${f.id}"`, 'a'];
        return `<li><${E1[0]} class="hrow" data-fall="${f.id}"><span class="ti" aria-hidden="true">${ET.ico('📝')}</span><span class="ht"><b>${esc(f.titel)}</b><span class="why">${isM(id) ? `${n} Fragen mit Nachfrage · etwa 15 Minuten` : `${n} Aufgaben · ${p} Punkte · etwa 45 Minuten`}${av != null ? ` · zuletzt ${av} %` : d.length ? ` · ${d.length} geübt` : ''}</span></span><span class="go" aria-hidden="true">›</span></${E1[1]}></li>`; }).join('')}</ul><p class="note">${isM(id) ? 'Ein Gespräch ist wie ein Prüfungsabschnitt: Fall lesen, jede Frage laut beantworten, gleich vergleichen.' : 'Ein Fall ist wie ein Teil der Klausur: alle Aufgaben mit Zeit, Auswertung am Ende.'} Stand: ${esc(D.stand)}.</p>`;
      if (isM(id)) $$('[data-fall]').forEach(b => { b.onclick = () => begin(45, id, b.dataset.fall); });
    }).catch(() => { if (location.hash === hash) { $('#pfaelle').innerHTML = `<p class="empty">${OFFLINE}</p><div class="row"><button type="button" class="btn" id="pneu">Nochmal versuchen</button></div>`; $('#pneu').onclick = render; } });
  });

  // ---------- Übung starten ----------
  // Auswahl: ungeübte Aufgaben zuerst, dann die schwächsten, dann die am längsten nicht geübten
  const prio = (list) => shuffle(list).sort((x, y) => { const a = T()[x.a.id], b = T()[y.a.id]; return (a ? 1 : 0) - (b ? 1 : 0) || (a && b ? (a.l >= ZIEL) - (b.l >= ZIEL) || a.at - b.at : 0); });
  const geuebt = (f) => f.aufgaben.filter(a => T()[a.id]).length;
  // Drei Aufgaben aus EINEM Fall (Kritik 15, F19): der Fall mit den meisten offenen / schwachen Aufgaben, angefangene Fälle zuerst
  function drei(D) {
    const rang = (a) => { const t = T()[a.id]; return !t ? 0 : t.l < ZIEL ? 1 : 2; };
    const c = shuffle(D.faelle.slice()).map(f => { const x = prio(f.aufgaben.map(a => ({ f, a }))).slice(0, 3).map(y => y.a); return { f, x, s: x.reduce((s, a) => s + rang(a), 0), n: geuebt(f) }; }).sort((a, b) => a.s - b.s || b.n - a.n)[0];
    return c.f.aufgaben.filter(a => c.x.includes(a)).map(a => a.id);
  }
  // Modul für den Schnellstart (F4): der am längsten nicht geübte Prüfungsteil, darin das am längsten nicht geübte Modul; schon gelesene Lernseiten zuerst
  function waehle(teil) {
    const zu = (m) => Math.max(0, ...Object.keys(T()).filter(k => k.startsWith(PR.module[m].pre + '-')).map(k => T()[k].at || 0));
    const teile = klTeile().filter(t => !teil || t.id === teil).map(t => ({ t, at: Math.max(...t.module.map(zu)) })).sort((a, b) => a.at - b.at);
    return teile[0].t.module.filter(m => PR.module[m].dat).map((m, i) => ({ m, i, at: zu(m), r: modState(m).read ? 0 : 1 })).sort((a, b) => a.at - b.at || a.r - b.r || a.i - b.i)[0].m;
  }
  // Verworfen wird nur eine Übung der gleichen Art, und erst wenn die neue wirklich startet (setze); die andere bleibt pausiert (F7)
  const gleich = (min) => [lauf(), K().pause].find(L => L && lang(L) === (min >= 45));
  const frei = async (min) => { const alt = gleich(min); if (!alt || await ET.ask(`Noch offen: ${runName(alt)}, ${stand(alt)}. Verwerfen und neu beginnen?`, 'Verwerfen', 'Weitermachen', 'weg', 'Abbrechen')) return true; if (($('#askdlg') || {}).returnValue !== 'no') return false; if (alt !== lauf()) wechsel(); location.hash = '#/pruefung/lauf'; return false; };
  // Aufgabendateien holen; geht es nicht, sagen was hilft, und nochmal versuchen (F29)
  const OFFLINE = 'Die Aufgaben lassen sich gerade nicht laden. Bist du offline? Öffne die App einmal mit Internet, danach geht es auch ohne.';
  async function holen(dats) { for (;;) { try { return await Promise.all(dats.map(load)); } catch (err) { if (!(await ET.ask(OFFLINE, 'Nochmal versuchen', 'Zurück'))) return null; } } }
  function setze(o) { const an = [lauf(), K().pause].find(L => L && lang(L) !== lang(o)); if (an) K().pause = an; else delete K().pause; K().lauf = { i: 0, ph: 'w', txt: {}, chk: {}, ms: 0, ...o }; save(false); if (location.hash === '#/pruefung/lauf') render(); else location.hash = '#/pruefung/lauf'; }

  // Zusammenstellung je Übung: { min, mod, teil, dat, ids, m }
  async function stelle(min, mod, fall, teil) {
    if (min === 120 && !mod) {   // drei Fälle aus möglichst verschiedenen Modulen einer Klausur, wenig geübte Fälle zuerst
      const t = klTeile().find(x => x.id === teil) || klTeile()[0], mods = t.module.filter(m => PR.module[m].dat), Ds = await holen(mods.map(m => PR.module[m].dat)); if (!Ds) return null;
      const q = shuffle(Ds.map(D => shuffle(D.faelle.slice()).sort((a, b) => geuebt(a) - geuebt(b)))).sort((a, b) => geuebt(a[0]) - geuebt(b[0])), fs = [];
      for (let r = 0; fs.length < 3 && r < 9; r++) q.forEach(l => { if (fs.length < 3 && l[r]) fs.push(l[r]); });
      return { min: 120, mod: null, teil: t.id, dat: mods.map(m => PR.module[m].dat), ids: fs.flatMap(f => f.aufgaben.map(a => a.id)) };
    }
    mod = mod || waehle(teil);
    const m = PR.module[mod], Ds = await holen([m.dat]); if (!Ds) return null; const D = Ds[0], fs = shuffle(D.faelle.slice()).sort((a, b) => geuebt(a) - geuebt(b));
    const ids = fall ? D.faelle.find(f => f.id === fall).aufgaben.map(a => a.id) : min >= 45 ? fs.slice(0, min === 120 ? 3 : 1).flatMap(f => f.aufgaben.map(a => a.id)) : min === 5 ? [prio(tasksOf(D))[0].a.id] : drei(D);
    return { min, mod, dat: m.dat, ids, ...(isM(mod) ? { m: 1, sp: 0 } : {}) };
  }
  // Ganze mündliche Prüfung: je ein Gespräch aus den drei Themenbereichen, wenig geübte zuerst
  async function stelleMuendlich() {
    const dat = PR.teile.find(t => t.art === 'Mündlich').module.map(m => PR.module[m].dat), Ds = await holen(dat); if (!Ds) return null;
    return { min: 45, mod: null, dat, ids: Ds.flatMap(D => shuffle(D.faelle.slice()).sort((a, b) => geuebt(a) - geuebt(b))[0].aufgaben.map(a => a.id)), m: 1, sp: 0 };
  }
  async function begin(min, mod, fall, teil) { if (!(await frei(min))) return; const o = await stelle(min, mod, fall, teil); if (o) setze(o); }
  async function gespraech() { if (!(await frei(45))) return; const o = await stelleMuendlich(); if (o) setze(o); }

  // Startseite vor langen Übungen (F2 / F3): erst sagen, was kommt, dann läuft die Uhr. #/pruefung/start/45[/<modul>[/<fall>]] · /120/<teil> · /m
  route(/^\/pruefung\/start\/(45|120|m)(?:\/([\w-]+))?(?:\/([\w-]+))?$/, async (art, a, b) => {
    a = a === 'undefined' ? null : a; b = b === 'undefined' ? null : b;   // Router reicht fehlende Gruppen als Text weiter
    const hash = location.hash; app().innerHTML = '<p class="note">Lädt …</p>';
    if ((art === '45' && a && !(PR.module[a] || {}).dat) || (art === '120' && a && !klTeile().some(t => t.id === a))) { location.replace('#/pruefung'); return; }
    const o = art === 'm' ? await stelleMuendlich() : await stelle(+art, art === '45' ? a : null, b, art === '120' ? a : null);
    if (location.hash !== hash) return; if (!o) { history.back(); return; }
    const m = o.mod && PR.module[o.mod], t = o.teil ? PR.teile.find(x => x.id === o.teil) : o.mod ? teilOf(o.mod) : PR.teile.find(x => x.id === 'm'), P1 = o.ids.reduce((s, id) => { for (const d of [].concat(o.dat)) { const x = find(PR.data[d], id); if (x) return s + x.a.p; } return s; }, 0), oral = !!o.m;
    const zur = o.mod ? '#/pruefung/modul/' + o.mod : '#/pruefung/teil/' + t.id;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="${zur}">← Zurück</a><h1>${art === 'm' ? 'Ganze mündliche Prüfung' : art === '120' ? esc(t.n) + ' schreiben' : 'Ganzer Prüfungsfall'}</h1><p>${esc(m ? `${t.n} · ${plain(m.t)}` : t.t)}</p></div>
      <section class="panel kstart"><dl class="facts pfacts"><dt>${oral ? 'Fragen' : 'Aufgaben'}</dt><dd>${o.ids.length}${art === '120' ? ' aus 3 Fällen' : art === 'm' ? ' in 3 Gesprächen' : ''}</dd>${oral ? '' : `<dt>Punkte</dt><dd>${P1}</dd>`}<dt>Zeit</dt><dd>${oral ? 'etwa 45 Minuten, ohne Uhr' : `${o.min} Minuten, etwa 5 pro Aufgabe`}</dd></dl>
        <ul class="teach">${oral ? '<li>Je ein Gespräch aus den drei Themenbereichen. Du liest den Fall und beantwortest die Fragen laut.</li><li>Nach jeder Frage vergleichst du und bekommst eine Nachfrage.</li><li>Unterbrechen geht jederzeit.</li>'
          : '<li>Die Uhr startet erst, wenn du auf „Jetzt starten“ tippst. <b>Pause hält sie an.</b></li><li>Du kannst zwischen den Aufgaben springen und früher abgeben.</li><li>Lösungen siehst du erst nach dem Abgeben.</li>'}</ul>
        ${oral ? '' : `<p class="klab" id="kart">Wie antwortest du?</p><div class="kmode" role="group" aria-labelledby="kart">${chips()}</div>`}
        <div class="row"><button type="button" class="btn primary big" id="kstart">Jetzt starten</button></div></section>
      ${gleich(o.min) ? `<p class="note">Noch offen: ${esc(runName(gleich(o.min)))}, ${stand(gleich(o.min))}. Beim Start wirst du gefragt, ob du sie verwerfen willst.</p>` : ''}`;
    bindChips(null); if (ET.pageChanged) ET.pageChanged();   // Kritik 21, F41: Titel und Fokus auch, wenn die Daten erst geladen werden
    $('#kstart').onclick = async () => { if (await frei(o.min)) setze(o); };
  });
  // „In der App / Auf Papier“; nach dem Umschalten bleibt der Fokus auf dem gewählten Knopf (F65)
  const chips = () => `<button type="button" class="chip${K().papier ? '' : ' on'}" aria-pressed="${!K().papier}" data-pap="0">In der App</button><button type="button" class="chip${K().papier ? ' on' : ''}" aria-pressed="${!!K().papier}" data-pap="1">Auf Papier</button>`;
  function bindChips(neu) {
    $$('.kmode [data-pap]').forEach(b => { b.onclick = () => { K().papier = b.dataset.pap === '1'; save(false);
      if (neu) neu(); else $$('.kmode [data-pap]').forEach(c => { const on = (c.dataset.pap === '1') === !!K().papier; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); });
      const c = $(`.kmode [data-pap="${b.dataset.pap}"]`); if (c) c.focus({ preventScroll: true }); }; });
  }

  // ---------- Laufende Übung ----------
  let LAST = null;
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const istExam = (L) => !L.m && L.min >= 45;
  const restMin = (L) => Math.max(1, Math.ceil((L.min * 60e3 - (L.ms || 0)) / 60e3));
  route(/^\/pruefung\/lauf\/andere$/, () => { wechsel(); location.replace('#/pruefung/lauf'); });
  route(/^\/pruefung\/lauf$/, () => {
    if (!lauf()) wechsel();
    const L = lauf(); if (!L) { location.replace('#/pruefung'); return; }
    const hash = location.hash;
    app().innerHTML = '<p class="note">Lädt …</p>';
    loadAll(L.dat).then(D => { if (location.hash === hash && lauf() === L) run(L, D); }, () => { app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>Übung</h1></div><section class="panel"><p>${OFFLINE} Deine Antworten sind gespeichert.</p><div class="row"><button type="button" class="btn primary" id="kneu">Nochmal versuchen</button></div></section>`; $('#kneu').onclick = render; });   // nur Ladefehler: Programmfehler sollen nicht wie „offline“ aussehen
  });
  function run(L, D) {
    const oral = !!L.m, exam = istExam(L), LIM = L.min * 60e3; let timer = null, sv = null, openLage = null, sp0 = 0, seg = 0, hid = 0, vor = Infinity;
    const W = oral ? 'Frage' : 'Aufgabe';
    const spoken = () => (L.sp || 0) + (sp0 ? Math.round((Date.now() - sp0) / 1000) : 0);   // Sprechzeit dieser Übung in Sekunden
    L.ids = L.ids.filter(id => find(D, id)); if (!L.ids.length) { delete K().lauf; wechsel(); save(false); location.replace('#/pruefung'); return; }
    L.i = Math.min(L.i, L.ids.length - 1);
    // Uhr (F1): L.ms = verbrauchte Zeit in ms, seg = Beginn des laufenden Abschnitts. Verlassen der Seite hält sie an.
    if (exam && L.ms == null) L.ms = Math.min(LIM - 60e3, Math.max(0, Date.now() - (L.t0 || Date.now())));   // Übungen aus Versionen bis 1.180
    const used = () => (L.ms || 0) + (seg ? Date.now() - seg : 0), left = () => Math.max(0, Math.round((LIM - used()) / 1000));
    const commit = () => { if (seg) { L.ms = used(); seg = Date.now(); } };
    const keep = () => { clearTimeout(sv); sv = null; commit(); save(false); };
    const ans = (id) => !!(L.txt[id] || '').trim() || !!(L.pap || {})[id];
    const fallNr = (f) => [...new Set(L.ids.map(id => find(D, id).f))].indexOf(f) + 1;
    const wo = () => { const mo = modOf(L.ids[L.i]), t = teilOf(mo); return !L.mod && oral ? `Abschnitt ${fallNr(find(D, L.ids[L.i]).f)} von 3: ${plain(PR.module[mo].t)}` : `${t.n} · ${plain(PR.module[mo].t)}`; };
    const head = (sub) => `<div class="pagehead"><a class="btn ghost sm" href="${L.mod ? '#/pruefung/modul/' + L.mod : '#/pruefung'}">← ${exam && L.ph === 'w' ? 'Pause' : 'Unterbrechen'}</a><h1>${oral ? (L.mod ? 'Prüfungsgespräch' : 'Mündliche Prüfung') : L.min === 120 ? 'Klausur' : L.min === 45 ? 'Prüfungsfall' : 'Prüfungsaufgaben'}</h1><p>${esc(wo())}</p></div>
      <div class="qsticky"><div class="kclk"><p class="qclk">${exam && L.ph === 'w' ? `<b id="clk">${mmss(left())}</b> übrig · ` : oral && L.ph === 'w' && sp0 ? `<b id="clk">${mmss(spoken())}</b> Sprechzeit · ` : ''}${sub}</p>${exam && L.ph === 'w' ? '<button type="button" class="btn sm" id="kliste">Alle Aufgaben</button>' : ''}</div><div class="qprog" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${L.ids.length}" aria-valuenow="${L.i + (L.ph === 'k' ? 1 : 0)}"><i style="width:${(L.i + (L.ph === 'k' ? 1 : 0)) / L.ids.length * 100}%"></i></div><span class="sr-only" id="ksay" role="status"></span></div>`;
    const bar = (html) => `<div class="kbar"><div class="row">${html}</div></div>`;   // Hauptknöpfe unten am Rand, verdecken nie ein Antwortfeld (F26 / F64)
    const lageHTML = (f, open) => `<details class="panel klage" ${open ? 'open' : ''}><summary><b>${esc(f.titel)}</b><span class="scsum">Falltext</span></summary>${f.lage.map(x => `<p>${esc(x)}</p>`).join('')}</details>`;
    const sit = (a) => a.sit ? `<p class="ksit">${esc(a.sit)}</p>` : '';
    const qHead = (a) => `<p class="eyebrow">${oral ? 'Prüfungsfrage' : esc(a.op)} · ${a.p} Punkte</p><h2 class="qq">${esc(a.q)}</h2>`;
    const bindLage = () => { const d = $('.klage'); if (d) d.querySelector('summary').addEventListener('click', () => { openLage = !d.open; }); };   // nur eigenes Auf-/Zuklappen merken (toggle feuert auch beim ersten Zeichnen)
    const up = () => { scrollTo(0, 0); ET.headFocus($('.ktask h2')); };
    const zu = (i) => { L.i = i; keep(); write(); up(); };

    function write() {
      const { f, a } = find(D, L.ids[L.i]), prev = L.i ? find(D, L.ids[L.i - 1]).f : null, last = L.i + 1 === L.ids.length, kl = !exam && L.mod && !L.i && lesen(L.mod, D, L.ids).length;
      if (prev !== f) openLage = null;
      if (oral) return L.gel === f.id ? speak(f, a) : fallLesen(f, kl);
      app().innerHTML = head(`${exam ? '' : 'Aufgabe '}${L.i + 1} von ${L.ids.length}`) + lageHTML(f, openLage == null ? prev !== f : openLage) + `
        ${kl ? `<p class="kles"><button type="button" class="btn" id="kles">Erst kurz lesen</button><span class="why">Neu im Thema? Lies vorher, was du für ${L.ids.length === 1 ? 'diese Aufgabe' : 'die Aufgaben'} brauchst.</span></p>` : ''}
        <section class="panel quiz ktask">${sit(a)}${qHead(a)}<p class="note">${esc(OPS[a.op])}</p>
          <div class="kmode" role="group" aria-label="Wie antwortest du?">${chips()}</div>
          ${K().papier ? `<p class="kpap">Schreib deine Antwort von Hand, wie in der Prüfung. ${exam ? 'Verglichen wird nach dem Abgeben.' : 'Danach vergleichst du sie mit den Kernpunkten.'}</p>${exam ? `<label class="fqp kauf"><input type="checkbox" id="kauf" ${(L.pap || {})[a.id] ? 'checked' : ''}><span>Aufgeschrieben</span></label>` : ''}` : `<label class="sr-only" for="ktxt">Deine Antwort</label><textarea id="ktxt" rows="7" placeholder="Deine Antwort …">${esc(L.txt[a.id] || '')}</textarea>`}</section>`
        + bar(exam ? `<button type="button" class="btn" id="prev" ${L.i ? '' : 'disabled'}>Zurück</button><button type="button" class="btn primary" id="next">${last ? 'Abgeben' : 'Weiter'}</button>` : '<button type="button" class="btn primary" id="show">Antwort vergleichen</button>');
      bindLage(); bindChips(() => { keep(); write(); });
      const tx = $('#ktxt'); if (tx) tx.oninput = () => { L.txt[a.id] = tx.value; clearTimeout(sv); sv = setTimeout(keep, 800); };
      hin(tx);
      if ($('#kauf')) $('#kauf').onchange = (e) => { L.pap = L.pap || {}; if (e.target.checked) L.pap[a.id] = 1; else delete L.pap[a.id]; keep(); };
      if ($('#kles')) $('#kles').onclick = () => { keep(); read(); };
      if ($('#show')) $('#show').onclick = async () => {
        if (!K().papier && !(L.txt[a.id] || '').trim() && !(await ET.ask('Du hast noch nichts geschrieben. Trotzdem die Lösung ansehen?', 'Lösung ansehen', 'Erst antworten', 'weg'))) { const t = $('#ktxt'); if (t) t.focus(); return; }   // F13
        L.ph = 'k'; keep(); check(); up(); };
      if ($('#prev')) $('#prev').onclick = () => zu(L.i - 1);
      if ($('#next')) $('#next').onclick = () => { if (last) abgeben(); else zu(L.i + 1); };
      if ($('#kliste')) $('#kliste').onclick = liste;
    }
    // Solange das leere Antwortfeld unter dem Rand liegt, ist „Antwort schreiben“ der Hauptknopf und springt zu Frage und Feld (Kritik 16, F12)
    const hin = (tx) => { const hb = $('#show') || $('#next'); if (!tx || !hb || tx.value.trim()) return;
      const frei = () => tx.getBoundingClientRect().top + 48 <= Math.min(innerHeight, $('.kbar').getBoundingClientRect().top);
      requestAnimationFrame(() => { if (!tx.isConnected || frei()) return;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary'; b.id = 'kzu'; b.textContent = 'Antwort schreiben'; hb.before(b); hb.hidden = true;
        const weg = () => { removeEventListener('scroll', sieh); const f = document.activeElement === b; b.remove(); hb.hidden = false; if (f && hb.isConnected) hb.focus({ preventScroll: true }); }, sieh = () => { if (!tx.isConnected) removeEventListener('scroll', sieh); else if (frei()) weg(); };
        addEventListener('scroll', sieh, { passive: true }); tx.addEventListener('input', () => { if (b.isConnected) weg(); });
        b.onclick = () => { const q = $('.qsticky'), oben = q ? parseFloat(getComputedStyle(q).top) + q.offsetHeight : 0; weg(); scrollBy(0, $('.ktask').getBoundingClientRect().top - oben - 8); tx.focus({ preventScroll: true }); if (!frei()) tx.scrollIntoView({ block: 'center' }); }; }); };
    // Übersicht aller Aufgaben: springen und früher abgeben (F12)
    function liste() {
      keep(); let d = $('#klistd'); if (!d) { d = document.createElement('dialog'); d.id = 'klistd'; d.className = 'dlg askdlg'; document.body.append(d); }
      const fs = [...new Set(L.ids.map(id => find(D, id).f))];
      d.innerHTML = `<form method="dialog" class="ho"><h2 class="sh">Alle Aufgaben</h2><p class="note">${L.ids.filter(ans).length} von ${L.ids.length} beantwortet</p>${fs.map(f => `<p class="klab">${esc(f.titel)}</p><div class="knos">${L.ids.map((id, i) => find(D, id).f === f ? `<button type="button" class="btn kno${ans(id) ? ' da' : ''}" data-i="${i}"${i === L.i ? ' aria-current="true"' : ''} aria-label="Aufgabe ${i + 1}, ${ans(id) ? 'beantwortet' : 'leer'}">${i + 1}</button>` : '').join('')}</div>`).join('')}
        <div class="askact"><button class="btn primary" value="zu">Weiterschreiben</button><button type="button" class="btn" id="kab">Abgeben</button></div></form>`;
      $$('.kno', d).forEach(b => { b.onclick = () => { d.close(); zu(+b.dataset.i); }; }); $('#kab', d).onclick = () => { d.close(); abgeben(); };
      d.showModal(); const nu = $('.kno[aria-current]', d); if (nu) nu.focus();
    }
    async function abgeben() {
      const leer = L.ids.map((id, i) => ans(id) ? 0 : i + 1).filter(Boolean);
      if (leer.length && !(await ET.ask(leer.length === 1 ? `Aufgabe ${leer[0]} ist noch leer. Trotzdem abgeben?` : leer.length === L.ids.length ? 'Alle Aufgaben sind noch leer. Trotzdem abgeben?' : leer.length > 5 ? `${leer.length} von ${L.ids.length} Aufgaben sind noch leer. Trotzdem abgeben?` : `Noch leer: Aufgaben ${leer.join(', ')}. Trotzdem abgeben?`, 'Abgeben', `Zu Aufgabe ${leer[0]}`, 'weg'))) { zu(leer[0] - 1); return; }
      submit();
    }
    // Mündlich: erst den Fall in Ruhe lesen, die Sprechzeit beginnt mit der Frage (F32); bei der ganzen Prüfung zugleich Trennseite zwischen den Abschnitten (F33)
    function fallLesen(f, kl) {
      sp0 = 0;
      app().innerHTML = head(`Fall lesen · ab ${W} ${L.i + 1} von ${L.ids.length}`) + `<section class="panel ktask"><h2 class="qq">${esc(f.titel)}</h2>${f.lage.map(x => `<p>${esc(x)}</p>`).join('')}<p class="note">Lies in Ruhe und mach dir Stichworte, wie in der Prüfung. Die Sprechzeit startet erst mit der Frage.</p></section>
        ${kl ? `<p class="kles"><button type="button" class="btn" id="kles">Erst kurz lesen</button><span class="why">Neu im Thema? Lies vorher, was du für ${L.ids.length === 1 ? 'diese Frage' : 'die Fragen'} brauchst.</span></p>` : ''}` + bar('<button type="button" class="btn primary" id="kfall">Zur Frage</button>');
      $('#kfall').onclick = () => { L.gel = f.id; keep(); write(); up(); };
      if ($('#kles')) $('#kles').onclick = () => { keep(); read(); };
    }
    // Mündlich: Frage laut beantworten, Sprechzeit läuft mit; Stichworte nur auf Wunsch
    function speak(f, a) {
      sp0 = Date.now();
      app().innerHTML = head(`Frage ${L.i + 1} von ${L.ids.length}`) + lageHTML(f, openLage === true) + `
        <section class="panel quiz ktask">${sit(a)}${qHead(a)}
          <div class="kmode" role="group" aria-label="Wie antwortest du?"><button type="button" class="chip${K().stich ? '' : ' on'}" aria-pressed="${!K().stich}" data-st="0">Laut sprechen</button><button type="button" class="chip${K().stich ? ' on' : ''}" aria-pressed="${!!K().stich}" data-st="1">Stichworte schreiben</button></div>
          ${K().stich ? `<label class="sr-only" for="ktxt">Deine Stichworte</label><textarea id="ktxt" rows="5" placeholder="Stichworte …">${esc(L.txt[a.id] || '')}</textarea>` : '<p class="kpap">Sprich deine Antwort laut und in ganzen Sätzen, als säße die Prüferin vor dir. Nenne zuerst den Kern, dann die Begründung.</p>'}</section>` + bar('<button type="button" class="btn primary" id="show">Antwort vergleichen</button>');
      bindLage();
      const tx = $('#ktxt'); if (tx) tx.oninput = () => { L.txt[a.id] = tx.value; clearTimeout(sv); sv = setTimeout(keep, 800); };
      const stop = () => { L.sp = spoken(); sp0 = 0; };
      $$('.kmode [data-st]').forEach(b => { b.onclick = () => { stop(); K().stich = b.dataset.st === '1'; keep(); write(); const c = $(`.kmode [data-st="${b.dataset.st}"]`); if (c) c.focus({ preventScroll: true }); }; });
      $('#show').onclick = () => { stop(); L.ph = 'k'; keep(); check(); up(); };
    }
    // Lesen vor den Aufgaben: nur die passenden Abschnitte, danach zurück zur ersten Aufgabe
    function read() {
      const ls = lesen(L.mod, D, L.ids);
      app().innerHTML = `<div class="pagehead"><button type="button" class="btn ghost sm" id="klzu">← ${oral ? 'Zum Fall' : 'Zur Aufgabe'}</button><h1 tabindex="-1">Erst kurz lesen</h1><p>${ls.length === 1 ? 'Ein Abschnitt' : ls.length + ' Abschnitte'} zu ${L.ids.length === 1 ? 'deiner ' + W : 'deinen ' + W + 'n'}. Danach antwortest du, ohne nachzusehen.</p></div>
        <div class="stack">${ls.map(o => ET.lernAbschnitt(o.a)).join('')}</div>` + bar(`<button type="button" class="btn primary" id="klgo">Zu den ${W}n</button>`);
      $('#klgo').onclick = $('#klzu').onclick = () => { write(); up(); };
      scrollTo(0, 0); ET.headFocus($('#app h1'));
    }
    function submit(timeUp) { clearInterval(timer); commit(); seg = 0; L.sec = Math.min(L.min * 60, Math.round((L.ms || 0) / 1000)); L.ph = 'k'; L.i = 0; if (timeUp) L.up = 1; keep(); openLage = null; const d = $('#klistd'); if (d && d.open) d.close(); check(); up(); }

    function check() {
      const { f, a } = find(D, L.ids[L.i]), last = L.i + 1 === L.ids.length, own = (L.txt[a.id] || '').trim(), leer = exam && !ans(a.id), sel = new Set(leer ? [] : L.chk[a.id] || []);
      app().innerHTML = head(`${exam ? 'Auswertung · ' : ''}${W} ${L.i + 1} von ${L.ids.length}`) + (L.up && !L.i ? '<p class="kup" role="status"><b>Die Zeit ist um.</b> Jetzt vergleichst du deine Antworten.</p>' : '') + lageHTML(f, openLage === true) + `
        <section class="panel quiz ktask">${sit(a)}${qHead(a)}
          ${own ? `<h3 class="kh">${oral ? 'Deine Stichworte' : 'Deine Antwort'}</h3><p class="kown">${esc(own).replace(/\n/g, '<br>')}</p>` : ''}
          ${leer ? `<h3 class="kh">Nicht beantwortet: 0 Punkte</h3><p class="note">Das hätte in deine Antwort gehört:</p><ul class="teach">${a.punkte.map(x => `<li>${rt(x.t)}</li>`).join('')}</ul>
          ${K().papier || L.pap ? '<div class="row"><button type="button" class="btn" id="kdoch">Doch auf Papier beantwortet</button></div>' : ''}${!last && !ans(L.ids[L.i + 1]) ? '<div class="row"><button type="button" class="btn" id="kskip">Leere Aufgaben überspringen</button></div>' : ''}` : `<h3 class="kh" id="kpt">Kernpunkte: Was ${oral ? 'hast du sinngemäß gesagt' : 'stand sinngemäß in deiner Antwort'}?</h3><p class="note khint">Tippe jeden Punkt an, den du hattest.</p>
          <div class="fqpts">${a.punkte.map((x, i) => `<label class="fqp"><input type="checkbox" data-n="${i}" ${sel.has(i) ? 'checked' : ''}><span>${rt(x.t)}</span><span class="kp">${x.p} P.</span></label>`).join('')}</div>
          <p class="kscore" id="kscore" role="status"></p>`}
          <details class="kmust" open><summary>So könnte eine gute Antwort klingen</summary><p>${esc(a.muster)}</p></details>
          ${a.nach ? `<h3 class="kh">Die Prüferin fragt nach</h3><p class="knq">${esc(a.nach.q)}</p><details class="kmust kant"><summary>Antwort zeigen</summary><p>${esc(a.nach.m)}</p></details>` : ''}
          <p class="note">Quelle: ${esc(ET.srcShow(a.src))}</p></section>`
        + bar(`${exam ? (L.i ? '<button type="button" class="btn" id="cprev">Zurück</button>' : '') : `<button type="button" class="btn" id="cback">${oral ? 'Nochmal' : 'Antwort ändern'}</button>`}<button type="button" class="btn primary" id="cnext">${last ? 'Ergebnis' : exam ? 'Nächste Auswertung' : 'Nächste ' + W}</button>`);
      bindLage();
      if ($('#kdoch')) $('#kdoch').onclick = () => { (L.pap = L.pap || {})[a.id] = 1; keep(); check(); up(); };
      if ($('#kskip')) $('#kskip').onclick = () => { while (L.i < L.ids.length && !ans(L.ids[L.i])) L.chk[L.ids[L.i++]] = []; if (L.i >= L.ids.length) return finish(); openLage = null; keep(); check(); up(); };
      const draw = () => { if (leer) return; const p = ticked(a, [...sel]); $('#kscore').innerHTML = `<b>${p} von ${a.p} Punkten</b>${a.punkte.reduce((s, x) => s + x.p, 0) > a.p ? ` · ${a.p} genügen` : ''}`; };
      draw();
      $$('.fqp input').forEach(c => { c.onchange = () => { const n = +c.dataset.n; c.checked ? sel.add(n) : sel.delete(n); L.chk[a.id] = [...sel]; draw(); clearTimeout(sv); sv = setTimeout(keep, 800); }; });
      if ($('#cprev')) $('#cprev').onclick = () => { L.i--; openLage = null; keep(); check(); up(); };
      if ($('#cback')) $('#cback').onclick = () => { L.ph = 'w'; keep(); write(); up(); };
      $('#cnext').onclick = async () => {
        if (!sel.size && (!exam || ans(a.id)) && !(await ET.ask('Du hast keinen Kernpunkt angetippt. War wirklich nichts davon in deiner Antwort?', 'Ja, 0 Punkte', 'Nochmal ansehen', 'weg'))) return;   // F11
        L.chk[a.id] = [...sel]; if (!exam) grade(L, D, a.id);
        if (last) return finish(); L.i++; L.ph = exam ? 'k' : 'w'; openLage = null; keep(); exam ? check() : write(); up(); };
    }
    // Ergebnis einer Aufgabe merken; schwache Aufgaben als Karte in die Wissenslücke
    function grade(L, D, id) {
      const { f, a } = find(D, id), pct = Math.round(ticked(a, L.chk[id]) / a.p * 100), o = T()[id] || { n: 0, b: 0, g: [] }, day = SRS.dayKey();
      const g = pct >= ZIEL ? [...new Set([...(o.g || []), day])].slice(0, 2) : (o.g || []);
      (L.alt = L.alt || {})[id] = o.n ? o.l : null;   // letzter Wert davor: „besser als beim letzten Mal“
      T()[id] = { b: Math.max(o.b, pct), l: pct, n: o.n + 1, at: Date.now(), g };
      if (pct < LUECKE) gapAdd('kw:' + id, { src: `Prüfung: ${PR.module[modOf(id)].t}`, top: `${teilOf(modOf(id)).n} · ${f.titel}`, front: `${f.kurz} ${a.sit ? a.sit + ' ' : ''}– ${a.q}`, back: `<ul>${a.punkte.map(x => `<li>${rt(x.t)}</li>`).join('')}</ul><p>${esc(a.muster)}</p><p class="note">${esc(a.src)}</p>` });
      save();
    }
    function finish() {
      if (exam) L.ids.filter(ans).forEach(id => grade(L, D, id));   // leere Aufgaben bleiben „ungeübt“ und kommen beim Üben zuerst dran
      const rows = L.ids.map(id => { const { f, a } = find(D, id); const da = !exam || ans(id), tx = (L.txt[id] || '').trim(); return { id, titel: f.titel, q: a.q, p: da ? ticked(a, L.chk[id]) : 0, max: maxP(a), alt: (L.alt || {})[id], c: da ? L.chk[id] || [] : [], ...(tx ? { a: tx.slice(0, 3000) } : {}), ...(da ? {} : { leer: 1 }) }; });
      const be = {}; rows.forEach(r => { const b = be[modOf(r.id)] = be[modOf(r.id)] || [0, 0]; b[0] += r.p; b[1] += r.max; });
      LAST = K().letzt = { at: Date.now(), min: L.min, mod: L.mod, teil: L.teil, rows, sec: exam ? L.sec : null, up: L.up, m: L.m, sp: L.sp, pz: L.pz };
      K().runs = [...(K().runs || []), { at: Date.now(), min: L.min, mod: L.mod, ...(L.teil ? { teil: L.teil } : {}), ...(oral && !L.mod ? { mn: Math.min(...Object.values(be).map(b => Math.round(b[0] / b[1] * 100))) } : {}), p: rows.reduce((s, r) => s + r.p, 0), max: rows.reduce((s, r) => s + r.max, 0), ...(exam ? { sec: L.sec } : oral ? { m: 1, sec: L.sp } : {}) }].slice(-30);
      delete K().lauf; wechsel(); save(); ET.runCleanup();
      history.replaceState(null, '', '#/pruefung/ergebnis'); result(LAST); if (ET.pageChanged) ET.pageChanged(); scrollTo(0, 0);
    }
    // Uhr: jede Sekunde anzeigen, alle 20 Sekunden sichern, bei 15 / 5 / 1 Minute ansagen (F30)
    let n = 0;
    const tick = () => {
      const c = $('#clk'); if (oral) { if (c && sp0) c.textContent = mmss(spoken()); return; }
      if (document.hidden || !seg) return; const l = left(); if (c) { c.textContent = mmss(l); c.classList.toggle('knapp', l <= 300); }
      const say = [15, 5, 1].find(m => vor > m * 60 && l <= m * 60 && L.min > m); if (say && $('#ksay') && vor !== Infinity) $('#ksay').textContent = `Noch ${say} ${say === 1 ? 'Minute' : 'Minuten'}.`; vor = l;
      if (!l) return submit(true); if (++n % 20 === 0) keep();
    };
    // Bildschirm aus oder andere App: kurz läuft die Uhr weiter (Schreiben auf Papier), nach mehr als 3 Minuten wird gefragt
    const vis = async () => {
      if (!seg && !hid) return;
      if (document.hidden) { keep(); hid = Date.now(); return; }
      const weg = hid ? Date.now() - hid : 0; hid = 0; if (weg < 3 * 60e3 || L.ph !== 'w') return;
      const m = Math.round(weg / 60e3), basis = L.ms; seg = 0;
      const pause = await ET.ask(`Du warst ${m} Minuten weg. Soll diese Zeit zählen? Wenn du auf Papier weitergeschrieben hast, ja.`, 'Nein, war Pause', 'Ja, mitzählen');
      L.ms = basis + (pause ? 0 : weg); if (pause) L.pz = (L.pz || 0) + 1; seg = Date.now(); keep(); if (!left()) submit(true);
    };
    if (exam && L.ph === 'w') { seg = Date.now(); if (!left()) submit(true); }
    if (oral || (exam && L.ph === 'w')) timer = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', vis);
    ET.setCleanup(() => { clearInterval(timer); document.removeEventListener('visibilitychange', vis); if (sp0) { L.sp = spoken(); sp0 = 0; } const d = $('#klistd'); if (d) d.remove();
      if (lauf() === L) { if (exam && L.ph === 'w') L.pz = (L.pz || 0) + 1; keep(); } seg = 0; });
    if (L.ph === 'k') check(); else write();
  }
  // Ergebnis bleibt gespeichert (K().letzt) und übersteht das Neuladen (Kritik 15, F17)
  route(/^\/pruefung\/ergebnis$/, () => { LAST = LAST || K().letzt; if (LAST) result(LAST); else location.replace('#/pruefung'); });
  const kurzQ = (q) => q.length > 90 ? q.slice(0, 88).replace(/\s+\S*$/, '') + ' …' : q;
  const stufe = (p) => p >= ZIEL ? ['ok', '✓', 'gut'] : p >= 50 ? ['part', '◐', 'teilweise'] : ['no', '✗', 'schwach'];
  function result(R) {
    const spm = R.sp ? (R.sp < 90 ? 'etwa 1 Minute' : Math.round(R.sp / 60) + ' Minuten') : '', W = R.m ? 'Frage' : 'Aufgabe', q100 = (r) => Math.round(r.p / r.max * 100);
    const sum = (l) => { const p = l.reduce((s, r) => s + r.p, 0), max = l.reduce((s, r) => s + r.max, 0); return { p, max, pct: Math.round(p / max * 100) }; };
    const { p, max, pct } = sum(R.rows), weak = R.rows.filter(r => q100(r) < LUECKE && !r.leer).length, leer = R.rows.filter(r => r.leer).length, m = PR.module[R.mod];
    // Abschnitte bei ganzer Klausur / mündlicher Prüfung: Teilergebnis zuerst, Aufgaben eingeklappt (F34)
    const gr = []; R.rows.forEach(r => { const mo = modOf(r.id), k = r.titel; let g = gr.find(x => x.k === k); if (!g) gr.push(g = { k, mo, l: [] }); g.l.push(r); });
    const best = R.rows.slice().sort((a, b) => q100(b) - q100(a) || b.max - a.max)[0], besser = R.rows.filter(r => r.alt != null && q100(r) > r.alt).length, fast = R.rows.filter(r => q100(r) >= ZIEL && ((T()[r.id] || {}).g || []).length === 1).length;
    const gut = [q100(best) >= ZIEL ? `Stark: „${esc(kurzQ(best.q))}“ mit ${best.p} von ${best.max} Punkten.` : '', besser ? `${besser === 1 ? `Eine ${W} war` : `${besser} ${W}n waren`} besser als beim letzten Mal.` : '', fast ? `${fast === 1 ? `Eine ${W} hast` : `${fast} ${W}n hast`} du gut geschafft. Gelingt das an einem zweiten Tag, ${fast === 1 ? 'gilt sie' : 'gelten sie'} als sicher.` : ''].filter(Boolean);
    const row = (r) => { const c = stufe(q100(r)); return `<li class="${c[0]}"><details class="kres" data-id="${r.id}"><summary><span class="ic" aria-hidden="true">${c[1]}</span><span class="krq">${esc(r.q)}<span class="sr-only"> ${c[2]}</span></span><span class="pts">${r.p}/${r.max}</span></summary><div class="kresb"><p class="note">Lädt …</p></div></details></li>`; };
    const ziel = gr.length > 1 && (R.m ? !R.mod : R.min === 120);
    const ber = ziel && R.m ? gr.map(g => ({ m: g.mo, n: plain(PR.module[g.mo].t), pct: sum(g.l).pct })).sort((a, b) => a.pct - b.pct) : null, off = ber ? ber.filter(b => b.pct < ZIEL) : [];
    const teileHTML = ziel ? `<section class="panel"><h2 class="sh">${R.m ? 'Die drei Themenbereiche' : 'Die drei Fälle'}</h2>${R.m ? '<p class="note">In der Prüfung muss jeder Bereich für sich bestanden sein (§ 16 NotSan-APrV).</p>' : ''}${gr.map(g => { const s = sum(g.l); return `<details class="kgr"><summary><span class="krq"><b>${esc(R.m ? plain(PR.module[g.mo].t) : g.k)}</b><span class="why">${esc(R.m ? g.k : plain(PR.module[g.mo].t))}</span></span><span class="best ${s.pct >= ZIEL ? 'good' : s.pct >= 50 ? 'warn' : 'bad'}">${s.pct} %</span></summary><ul class="kresl">${g.l.map(row).join('')}</ul></details>`; }).join('')}</section>` : '';
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="${m ? '#/pruefung/modul/' + R.mod : R.teil ? '#/pruefung/teil/' + R.teil : '#/pruefung'}">← ${m ? esc(m.t) : R.teil ? esc(PR.teile.find(t => t.id === R.teil).n) : 'Prüfung'}</a><h1>Ergebnis</h1>${R.at ? `<p>${new Date(R.at).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })}</p>` : ''}</div>
      <div class="stack"><section class="panel center">${ber ? `<div class="score">${ber.length - off.length}<small> von ${ber.length} Bereichen am Trainingsziel</small></div>` : `<div class="score">${pct}<small> %</small></div><div class="meter"><i class="${pct >= ZIEL ? 'good' : pct >= 50 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>`}
        <p class="verdict">${p} von ${max} Punkten${R.sec ? ` in ${R.sec < 90 ? '1 Minute' : Math.round(R.sec / 60) + ' Minuten'}${R.pz ? ` mit ${R.pz === 1 ? 'einer Pause' : R.pz + ' Pausen'}` : ''}` : ''}${R.m && spm ? ` · Sprechzeit ${spm}` : ''} – ${ber ? (off.length ? `Noch offen: ${esc(off.map(b => b.n).join(', '))}.` : 'Trainingsziel in jedem Bereich erreicht.') : pct >= ZIEL ? 'Trainingsziel erreicht.' : `Trainingsziel: ${ZIEL} %.`}</p>
        ${gut.length ? `<ul class="teach kgut">${gut.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        <div class="row center"><button type="button" class="btn primary" id="again">${R.m ? (R.mod ? 'Drei Fragen üben' : off.length ? 'Schwächsten Bereich üben' : 'Noch eine Prüfung üben') : R.min >= 45 ? 'Drei Aufgaben üben' : 'Weitere Aufgaben üben'}</button><a class="btn" href="#/pruefung">Zur Übersicht</a></div></section>
      ${R.m ? teileHTML : ''}
      <section class="panel" id="klohnt" hidden><h2 class="sh">Das lohnt sich jetzt</h2><div class="hubl"></div></section>
      ${ziel ? (R.m ? '' : teileHTML)
        : `<section class="panel"><h2 class="sh">${W}n</h2><p class="note">Antippen zeigt Kernpunkte und Musterlösung.</p><ul class="kresl">${R.rows.map(row).join('')}</ul></section>`}
      <section class="panel">${leer ? `<p>${leer === 1 ? 'Eine Aufgabe war leer und zählt' : `${leer} Aufgaben waren leer und zählen`} 0 Punkte.</p>` : ''}${weak ? `<p>${weak === 1 ? `Eine ${W} liegt` : `${weak} ${W}n liegen`} jetzt in deiner <a href="#/luecken">Wissenslücke</a> und ${weak === 1 ? 'kommt' : 'kommen'} wieder.</p>` : ''}<p class="note">${R.m ? 'Die Punkte sind deine eigene Einschätzung. Übe die Gespräche auch mit einer Person, die dir die Fragen vorliest.' : 'Die Punkte sind deine eigene Einschätzung. Die Prüfungsordnung kennt nur Noten; ab wie viel Prozent eine Klausur bestanden ist, legt deine Schule fest.'}</p></section></div>`;
    $('#again').onclick = () => off.length ? begin(15, off[0].m) : R.m && !R.mod ? gespraech() : begin(R.min >= 45 ? 15 : R.min, R.mod || undefined, null, R.teil);
    // Lösung und passende Lernseite je Aufgabe erst beim Aufklappen (F35)
    const seite = async (id) => { const mo = modOf(id), D = await load(PR.module[mo].dat), x = find(D, id), l = x && lesen(mo, D, [id])[0]; return { a: x && x.a, l }; };
    $$('.kres').forEach(d => { d.addEventListener('toggle', async () => { if (!d.open || d.dataset.da) return; d.dataset.da = '1'; const b = $('.kresb', d);
      try { const { a, l } = await seite(d.dataset.id); const r = R.rows.find(x => x.id === d.dataset.id) || {}; b.innerHTML = `${r.leer ? '<p>Nicht beantwortet.</p>' : r.a ? `<p class="klab">Deine Antwort</p><p class="kown">${esc(r.a).replace(/\n/g, '<br>')}</p>` : ''}<p class="klab">Kernpunkte</p>${r.c && !r.leer ? `<ul class="checks kpl">${a.punkte.map((x, i) => { const h = r.c.includes(i); return `<li class="${h ? 'ok' : 'none'}"><span class="ic" aria-hidden="true">${h ? '✓' : '○'}</span><span>${rt(x.t)}<span class="sr-only">${h ? ' (hattest du)' : ' (fehlte)'}</span></span></li>`; }).join('')}</ul>` : `<ul class="teach">${a.punkte.map(x => `<li>${rt(x.t)}</li>`).join('')}</ul>`}<p class="klab">Musterantwort</p><p>${esc(a.muster)}</p>${l ? `<p><a class="pmore" href="#/lernen/thema/${l.sub}/ls-${l.i}">Lernseite: ${esc(plain(l.a.t))}</a></p>` : ''}`; }
      catch (e) { delete d.dataset.da; b.innerHTML = `<p class="note">${OFFLINE}</p>`; } }); });
    (async () => { const out = []; for (const r of R.rows.filter(r => q100(r) < ZIEL).sort((a, b) => q100(a) - q100(b))) { if (out.length >= 2) break; try { const { l } = await seite(r.id); if (l && !out.some(o => o.a.t === l.a.t)) out.push(l); } catch (e) { return; } }
      const box = $('#klohnt'); if (!box || !out.length || LAST !== R) return; box.hidden = false; $('.hubl', box).outerHTML = ET.hubRows(out.map(l => [`#/lernen/thema/${l.sub}/ls-${l.i}`, '📖', plain(l.a.t), plain(SUBS[l.sub].name)])); })();
  }

  Object.assign(ET, { klLoad: load, klValidate: validate, klState: modState, klLesen: lesen, klBegin: begin, klGespraech: gespraech, klDaysLeft: daysLeft, klResume: resumeHTML, klTermin: termin, klVorbei: vorbei, klWas: wasTxt, klNoch: nochTxt, klTermFelder: terminFelder, klTermLesen: terminLesen, klTermSetzen: terminSetzen, klStufe: stufe, PRUEF: PR });
})(window.ET);
