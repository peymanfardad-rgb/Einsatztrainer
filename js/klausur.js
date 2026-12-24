/* EinsatzTrainer – Tab „Prüfung“ (1.165.0): Vorbereitung nach dem Aufbau des Staatsexamens (NotSan-APrV §§ 15–17)
 * Seiten: #/pruefung (Übersicht) · #/pruefung/teil/<id> · #/pruefung/modul/<id> · #/pruefung/lauf (laufende Übung) · #/pruefung/ergebnis. Die Simulation liegt in js/pruefung.js.
 * Daten: data/pruefung/_index.js (Teile, Module, Links) und data/pruefung/<dat>.js (Fälle mit offenen Aufgaben, erst beim Üben geladen).
 * Speicher P.klausur (Sicherung automatisch; Zurücksetzen und Laden in js/lernstand.js):
 *   datum  'JJJJ-MM-TT' erster Prüfungstag · papier true = Antworten auf Papier
 *   t      { <Aufgabe>: { b: Bestwert %, l: zuletzt %, n: Versuche, at, g: [bis zu 2 Tage mit ≥ Ziel] } } – „sicher“ = an zwei Tagen ≥ Ziel
 *   lauf   laufende Übung (Entwürfe bleiben beim Verlassen erhalten) · runs die letzten 30 Übungen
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
    Beurteilen: 'Die Lage einschätzen und mit Regeln oder Befunden begründen.', 'Begründen': 'Gründe angeben, möglichst mit Rechtsgrundlage oder Wirkung.', Zuordnen: 'Zu jedem Punkt die passende Aufgabe nennen.', Ableiten: 'Aus den Angaben im Fall Schlüsse ziehen.', Berechnen: 'Rechenweg und Ergebnis mit Einheit angeben.', 'Übersetzen': 'Sinngemäß richtig, in einfachen, ganzen Sätzen.' };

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
  const stateLine = (s) => { const o = []; if (s.subs) o.push(`${s.read}/${s.subs} gelesen`); if (s.n) o.push(`${Math.round(s.a / s.n * 100)} % geübt`); if (s.tn) o.push(`${s.sich}/${s.tn} Aufgaben sicher`); return o.join(' · '); };

  // ---------- Übersicht ----------
  const DAY = 864e5;
  const dateTxt = (iso) => new Date(iso + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  function daysLeft() { const d = K().datum; if (!d) return null; const t = new Date(d + 'T00:00'), n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / DAY); }
  function countdown() {
    const n = daysLeft(), d = K().datum;
    const txt = n == null ? '<b>Wann ist deine erste Prüfung?</b><span class="why">Mit dem Termin siehst du hier, wie viel Zeit bleibt.</span>'
      : n > 0 ? `<b>Noch ${n} ${n === 1 ? 'Tag' : 'Tage'} bis zur Prüfung</b><span class="why">${dateTxt(d)}${n >= 14 ? ` · rund ${Math.round(n / 7)} Wochen` : ''}</span>`
        : n === 0 ? '<b>Heute ist Prüfung – viel Erfolg!</b>' : `<b>Prüfungstermin vorbei</b><span class="why">${dateTxt(d)}</span>`;
    return `<details class="panel pdate" id="pdate"><summary><span class="ptxt">${txt}</span><span class="pedit">${n == null ? 'Eintragen' : 'Ändern'}</span></summary>
      <div class="row"><label class="field">Erster Prüfungstag <input type="date" id="pd" value="${d || ''}"></label><button type="button" class="btn primary" id="pdok">Speichern</button>${d ? '<button type="button" class="btn ghost" id="pdno">Entfernen</button>' : ''}</div></details>`;
  }
  const withTasks = () => Object.entries(PR.module).filter(([id, m]) => m.dat && !isM(id));   // Schnellstart: nur schriftlich, die mündliche Prüfung hat eigene Knöpfe
  const MODES = { 5: ['5 Minuten', 'Eine Aufgabe'], 15: ['15 Minuten', 'Drei Aufgaben'], 45: ['45 Minuten', 'Ein ganzer Prüfungsfall'], 120: ['120 Minuten', 'Klausur mit drei Fällen'] };
  const klTeile = () => PR.teile.filter(t => t.art === 'Schriftlich' && t.module.some(m => PR.module[m].dat));   // Klausuren mit offenen Aufgaben
  const lauf = () => K().lauf;
  const resumeHTML = () => { const L = lauf(); if (!L) return ''; const m = PR.module[L.mod];
    return `<div class="row"><a class="btn primary big" href="#/pruefung/lauf" id="presume">Weitermachen: ${esc(m ? m.t : L.m ? 'Mündliche Prüfung' : 'Klausur')} · ${L.m ? 'Frage' : 'Aufgabe'} ${L.i + 1} von ${L.ids.length}</a></div>`; };
  const partRow = (t) => { const st = t.module.map(modState), any = st.filter(s => s.any).length;
    return ['#/pruefung/teil/' + t.id, t.icon, t.n, `${t.t} · ${t.dauer}${any ? ` · ${any} von ${t.module.length} Modulen begonnen` : ''}`]; };

  route(/^\/pruefung$/, () => {
    const g = (a) => PR.teile.filter(t => t.art === a).map(partRow);
    app().innerHTML = `<div class="pagehead"><h1>Prüfung</h1><p>Vorbereitung nach dem Aufbau des Staatsexamens (NotSan-APrV).</p></div>
      ${resumeHTML()}${countdown()}${ET.planRow ? ET.hubRows([ET.planRow()]) : ''}
      <section class="hubg"><h2 class="tileh">Wie viel Zeit hast du?</h2>
        <div class="ptimes">${Object.entries(MODES).map(([m, [t, s]]) => `<button type="button" class="btn ptime" data-min="${m}"><b>${t}</b><span>${s}</span></button>`).join('')}</div>
        <div id="pkl" hidden><p>Welche Klausur?</p><div class="row">${klTeile().map(t => `<button type="button" class="btn" data-teil="${t.id}">${esc(t.n)}</button>`).join('')}</div></div>
        <p class="note">Schriftliche Aufgaben aus den drei Klausuren. Das Prüfungsgespräch übst du weiter unten bei der mündlichen Prüfung. Nur ein paar Karten? <a href="#/karten/lernen">Fällige Karten lernen</a></p></section>
      ${ET.hubGroup('Schriftliche Prüfung', g('Schriftlich'))}
      ${ET.hubGroup('Mündliche und praktische Prüfung', [...g('Mündlich'), ...g('Praktisch')])}
      ${ET.hubGroup('Alles auf einmal', [['#/pruefung/praxis', '🚑', 'Praktischer Prüfungstag', K().praxis ? 'Läuft – zur Übersicht der Fälle' : '4 Fälle, jeder mit Fachgespräch'], ['#/pruefung/simulation', '🎯', 'Prüfungssimulation', P.exam ? 'Läuft – zur Übersicht der Stationen' : 'Fall, 30 Fragen und Megacode mit Bericht']])}
      <p class="note">Bestanden ist die Prüfung nur, wenn jede Klausur, jeder mündliche Themenbereich und jedes Fallbeispiel mindestens „ausreichend“ ist. Jede nicht bestandene Klausur, die mündliche Prüfung und jedes Fallbeispiel kannst du einmal wiederholen (§§ 9, 15–17 NotSan-APrV).</p>`;
    $$('.ptime').forEach(b => { b.onclick = () => { if (+b.dataset.min !== 120 || klTeile().length < 2) return begin(+b.dataset.min); $('#pkl').hidden = false; $('#pkl button').focus(); }; });
    $$('#pkl [data-teil]').forEach(b => { b.onclick = () => begin(120, null, null, b.dataset.teil); });
    $('#pdok').onclick = () => { const v = $('#pd').value; if (!v) return $('#pd').focus(); K().datum = v; save(false); render(); };
    if ($('#pdno')) $('#pdno').onclick = () => { delete K().datum; save(false); render(); };
  });

  route(/^\/pruefung\/teil\/(\w+)$/, (id) => {
    const t = PR.teile.find(x => x.id === id); if (!t) { location.replace('#/pruefung'); return; }
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>${esc(t.n)}</h1><p>${esc(t.t)}</p></div>
      <section class="panel"><dl class="facts pfacts"><dt>Dauer</dt><dd>${esc(t.dauer)}</dd><dt>${/\d/.test(t.tb) ? 'Themenbereiche' : 'Inhalt'}</dt><dd>${esc(t.tb)}</dd><dt>Grundlage</dt><dd>${esc(t.par)} NotSan-APrV</dd></dl><p class="note">${esc(t.wie)}</p></section>
      ${klTeile().includes(t) ? '<div class="row"><button type="button" class="btn primary" id="pkgo">Klausur schreiben · 120 Minuten</button></div>' : ''}
      ${t.art === 'Mündlich' && t.module.every(m => PR.module[m].dat) ? '<div class="row"><button type="button" class="btn primary" id="pmgo">Ganze mündliche Prüfung üben · etwa 45 Minuten</button></div>' : ''}
      ${t.art === 'Praktisch' ? `<div class="row"><a class="btn primary" href="#/pruefung/praxis">${K().praxis ? 'Weitermachen: praktische Prüfung' : 'Prüfungstag · 4 Fälle mit Fachgespräch'}</a></div>` : ''}
      ${ET.hubGroup('Module', t.module.map(m => { const M = PR.module[m], s = modState(m); return ['#/pruefung/modul/' + m, M.dat ? '📝' : '📖', plain(M.t), `${plain(M.kurz)}${s.any ? ' · ' + stateLine(s) : ''}`, null, M.dat ? 'hl' : '']; }))}
      ${t.tipps ? `<section class="panel"><h2 class="sh">${t.art === 'Mündlich' ? 'So überzeugst du im Gespräch' : 'So überzeugst du in der Prüfung'}</h2><ul class="teach">${t.tipps.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
      ${t.module.every(m => PR.module[m].dat) ? `<p class="note">Zu jedem Modul gibt es ${t.art === 'Mündlich' ? 'Lernseiten und Prüfungsgespräche' : 'eine Lernseite und offene Prüfungsaufgaben'}.</p>` : t.module.some(m => PR.module[m].dat) ? '<p class="note">Hervorgehoben: Module mit offenen Prüfungsaufgaben. Die übrigen verlinken vorerst, was die App dazu schon hat.</p>' : '<p class="note">In jedem Modul kannst du auch nur einen Fall mit Fachgespräch üben.</p>'}`;
    if ($('#pkgo')) $('#pkgo').onclick = () => begin(120, null, null, t.id);
    if ($('#pmgo')) $('#pmgo').onclick = () => gespraech();
  });

  route(/^\/pruefung\/modul\/([\w-]+)$/, (id) => {
    const m = PR.module[id], t = teilOf(id); if (!m || !t) { location.replace('#/pruefung'); return; }
    const s = modState(id), links = (m.links || []).map(resolveLink).filter(Boolean);
    const lern = (m.lern || []).filter(x => SUBS[x] && THEMEN[x]);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/teil/${t.id}">← ${esc(t.n)}</a><h1>${esc(m.t)}</h1><p>${esc(m.kurz)}${m.aprv ? ` · Themenbereich ${m.aprv.join(', ')}` : ''}</p></div>
      ${s.subs || s.tn ? `<ul class="pstate">${s.subs ? chip(s.gelesen, 'Ausgearbeitet', `${s.read} von ${s.subs} Lernseiten gelesen`) : ''}${s.n ? chip(s.geuebt, 'Wiederholt', `${Math.round(s.a / s.n * 100)} % der Fragen und Karten geübt (Ziel: die Hälfte)`) : ''}${s.tn ? chip(s.reif, 'Prüfungsreif', `${s.sich} von ${s.tn} Aufgaben an zwei Tagen ab ${ZIEL} %`) : ''}</ul>` : ''}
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
        return `<li><button type="button" class="hrow" data-fall="${f.id}"><span class="ti" aria-hidden="true">${ET.ico('📝')}</span><span class="ht"><b>${esc(f.titel)}</b><span class="why">${isM(id) ? `${n} Fragen mit Nachfrage · etwa 15 Minuten` : `${n} Aufgaben · ${p} Punkte · etwa 45 Minuten`}${av != null ? ` · zuletzt ${av} %` : d.length ? ` · ${d.length} geübt` : ''}</span></span><span class="go" aria-hidden="true">›</span></button></li>`; }).join('')}</ul><p class="note">${isM(id) ? 'Ein Gespräch ist wie ein Prüfungsabschnitt: Fall lesen, jede Frage laut beantworten, gleich vergleichen.' : 'Ein Fall ist wie ein Teil der Klausur: alle Aufgaben mit Zeit, Auswertung am Ende.'} Stand: ${esc(D.stand)}.</p>`;
      $$('[data-fall]').forEach(b => { b.onclick = () => begin(45, id, b.dataset.fall); });
    }).catch(err => { if (location.hash === hash) $('#pfaelle').innerHTML = `<p class="empty">${esc(err.message)}</p>`; });
  });

  // ---------- Übung starten ----------
  // Auswahl: ungeübte Aufgaben zuerst, dann die schwächsten, dann die am längsten nicht geübten
  const prio = (list) => shuffle(list).sort((x, y) => { const a = T()[x.a.id], b = T()[y.a.id]; return (a ? 1 : 0) - (b ? 1 : 0) || (a && b ? (a.l >= ZIEL) - (b.l >= ZIEL) || a.at - b.at : 0); });
  async function begin(min, mod, fall, teil) {
    const L = lauf();
    if (L && !(await ET.ask('Du hast eine angefangene Übung. Verwerfen und neu beginnen?', 'Neu beginnen', 'Behalten'))) { location.hash = '#/pruefung/lauf'; return; }
    const pool = withTasks(); if (min === 120 && !mod) return klausur(teil);
    mod = mod || pick(pool);
    const m = PR.module[mod]; let D; try { D = await load(m.dat); } catch (err) { await ET.ask(err.message, 'OK', 'Zurück'); return; }
    let ids;
    if (fall) ids = D.faelle.find(f => f.id === fall).aufgaben.map(a => a.id);
    else if (min >= 45) { const seen = (f) => f.aufgaben.filter(a => T()[a.id]).length, fs = shuffle(D.faelle.slice()).sort((a, b) => seen(a) - seen(b)).slice(0, min === 120 ? 3 : 1); ids = fs.flatMap(f => f.aufgaben.map(a => a.id)); }
    else ids = prio(tasksOf(D)).slice(0, min === 5 ? 1 : 3).map(x => x.a.id);
    K().lauf = { min, mod, dat: m.dat, ids, i: 0, t0: Date.now(), ph: 'w', txt: {}, chk: {}, ...(isM(mod) ? { m: 1, sp: 0 } : {}) }; save(false);
    if (location.hash === '#/pruefung/lauf') render(); else location.hash = '#/pruefung/lauf';
  }
  // Ganze mündliche Prüfung: je ein Gespräch aus den drei Themenbereichen, wenig geübte zuerst
  async function gespraech() {
    if (lauf() && !(await ET.ask('Du hast eine angefangene Übung. Verwerfen und neu beginnen?', 'Neu beginnen', 'Behalten'))) { location.hash = '#/pruefung/lauf'; return; }
    const dat = PR.teile.find(t => t.art === 'Mündlich').module.map(m => PR.module[m].dat);
    let Ds; try { Ds = await Promise.all(dat.map(load)); } catch (err) { await ET.ask(err.message, 'OK', 'Zurück'); return; }
    const seen = (f) => f.aufgaben.filter(a => T()[a.id]).length;
    K().lauf = { min: 45, mod: null, dat, ids: Ds.flatMap(D => shuffle(D.faelle.slice()).sort((a, b) => seen(a) - seen(b))[0].aufgaben.map(a => a.id)), i: 0, t0: Date.now(), ph: 'w', txt: {}, chk: {}, m: 1, sp: 0 }; save(false);
    if (location.hash === '#/pruefung/lauf') render(); else location.hash = '#/pruefung/lauf';
  }
  // 120 Minuten: drei Fälle aus möglichst verschiedenen Modulen einer Klausur (gewählt; sonst die mit den meisten fertigen Modulen); wenig geübte Fälle zuerst
  async function klausur(teil) {
    const t = klTeile().find(x => x.id === teil) || klTeile().sort((a, b) => b.module.filter(m => PR.module[m].dat).length - a.module.filter(m => PR.module[m].dat).length)[0], mods = t.module.filter(m => PR.module[m].dat);
    let Ds; try { Ds = await Promise.all(mods.map(m => load(PR.module[m].dat))); } catch (err) { await ET.ask(err.message, 'OK', 'Zurück'); return; }
    const seen = (f) => f.aufgaben.filter(a => T()[a.id]).length, q = shuffle(Ds.map(D => shuffle(D.faelle.slice()).sort((a, b) => seen(a) - seen(b)))).sort((a, b) => seen(a[0]) - seen(b[0])), fs = [];
    for (let r = 0; fs.length < 3 && r < 9; r++) q.forEach(l => { if (fs.length < 3 && l[r]) fs.push(l[r]); });
    K().lauf = { min: 120, mod: null, teil: t.id, dat: mods.map(m => PR.module[m].dat), ids: fs.flatMap(f => f.aufgaben.map(a => a.id)), i: 0, t0: Date.now(), ph: 'w', txt: {}, chk: {} }; save(false);
    if (location.hash === '#/pruefung/lauf') render(); else location.hash = '#/pruefung/lauf';
  }
  // Modul mit den meisten noch nicht sicheren Aufgaben zuerst
  const pick = (pool) => pool.slice().sort((a, b) => modState(a[0]).sich / a[1].n - modState(b[0]).sich / b[1].n)[0][0];

  // ---------- Laufende Übung ----------
  let LAST = null;
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  route(/^\/pruefung\/lauf$/, () => {
    const L = lauf(); if (!L) { location.replace('#/pruefung'); return; }
    const hash = location.hash;
    app().innerHTML = '<p class="note">Lädt …</p>';
    loadAll(L.dat).then(D => { if (location.hash === hash && lauf() === L) run(L, D); }).catch(err => { app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>Übung</h1></div><p class="empty">${esc(err.message)}</p>`; });
  });
  function run(L, D) {
    const oral = !!L.m, exam = !oral && L.min >= 45, LIM = L.min * 60; let timer = null, sv = null, openLage = null, sp0 = 0;
    const W = oral ? 'Frage' : 'Aufgabe';
    const spoken = () => (L.sp || 0) + (sp0 ? Math.round((Date.now() - sp0) / 1000) : 0);   // Sprechzeit dieser Übung in Sekunden
    L.ids = L.ids.filter(id => find(D, id)); if (!L.ids.length) { delete K().lauf; save(false); location.replace('#/pruefung'); return; }
    L.i = Math.min(L.i, L.ids.length - 1);
    const left = () => Math.max(0, LIM - Math.round((Date.now() - L.t0) / 1000));
    const keep = () => { clearTimeout(sv); sv = null; save(false); };
    const head = (sub) => `<div class="pagehead"><a class="btn ghost sm" href="${L.mod ? '#/pruefung/modul/' + L.mod : '#/pruefung'}">← Unterbrechen</a><h1>${oral ? (L.mod ? 'Prüfungsgespräch' : 'Mündliche Prüfung') : L.min === 120 ? 'Klausur' : L.min === 45 ? 'Prüfungsfall' : 'Prüfungsaufgaben'}</h1></div>
      <div class="qsticky"><p class="qclk">${exam && L.ph === 'w' ? `<b id="clk">${mmss(left())}</b> verbleibend · ` : oral && L.ph === 'w' ? `<b id="clk">${mmss(spoken())}</b> Sprechzeit · ` : ''}${sub}</p><div class="qprog"><i style="width:${(L.i + (L.ph === 'k' ? 1 : 0)) / L.ids.length * 100}%"></i></div></div>`;
    const lageHTML = (f, open) => `<details class="panel klage" ${open ? 'open' : ''}><summary><b>${esc(f.titel)}</b><span class="scsum">Falltext</span></summary>${f.lage.map(x => `<p>${esc(x)}</p>`).join('')}</details>`;
    const sit = (a) => a.sit ? `<p class="ksit">${esc(a.sit)}</p>` : '';
    const qHead = (a) => `<p class="eyebrow">${oral ? 'Prüfungsfrage' : esc(a.op)} · ${a.p} Punkte</p><h2 class="qq">${esc(a.q)}</h2>`;
    const bindLage = () => { const d = $('.klage'); if (d) d.querySelector('summary').addEventListener('click', () => { openLage = !d.open; }); };   // nur eigenes Auf-/Zuklappen merken (toggle feuert auch beim ersten Zeichnen)

    function write() {
      const { f, a } = find(D, L.ids[L.i]), prev = L.i ? find(D, L.ids[L.i - 1]).f : null, last = L.i + 1 === L.ids.length;
      if (prev !== f) openLage = null;
      if (oral) return speak(f, a, prev !== f);
      app().innerHTML = head(`Aufgabe ${L.i + 1} von ${L.ids.length}${exam ? ` · ${L.ids.filter(id => (L.txt[id] || '').trim() || (L.pap || {})[id]).length} beantwortet` : ''}`) + lageHTML(f, openLage == null ? prev !== f || !exam : openLage) + `
        ${!exam && !L.i && lesen(L.mod, D, L.ids).length ? `<p class="kles"><button type="button" class="btn" id="kles">Erst kurz lesen</button><span class="why">Neu im Thema? Lies vorher, was du für ${L.ids.length === 1 ? 'diese Aufgabe' : 'die Aufgaben'} brauchst.</span></p>` : ''}
        <section class="panel quiz ktask">${sit(a)}${qHead(a)}<p class="note">${esc(OPS[a.op])}</p>
          <div class="kmode" role="group" aria-label="Wie antwortest du?"><button type="button" class="chip${K().papier ? '' : ' on'}" aria-pressed="${!K().papier}" data-pap="0">In der App</button><button type="button" class="chip${K().papier ? ' on' : ''}" aria-pressed="${!!K().papier}" data-pap="1">Auf Papier</button></div>
          ${K().papier ? '<p class="kpap">Schreib deine Antwort von Hand, wie in der Prüfung. Danach vergleichst du sie mit den Kernpunkten.</p>' : `<label class="sr-only" for="ktxt">Deine Antwort</label><textarea id="ktxt" rows="7" placeholder="Deine Antwort …">${esc(L.txt[a.id] || '')}</textarea>`}
          <div class="row">${exam ? `<button type="button" class="btn" id="prev" ${L.i ? '' : 'disabled'}>Zurück</button>` : ''}${exam ? `<button type="button" class="btn primary" id="next">${last ? 'Abgeben' : 'Weiter'}</button>` : '<button type="button" class="btn primary" id="show">Antwort vergleichen</button>'}</div></section>`;
      bindLage();
      const tx = $('#ktxt'); if (tx) tx.oninput = () => { L.txt[a.id] = tx.value; clearTimeout(sv); sv = setTimeout(keep, 800); };
      $$('.kmode [data-pap]').forEach(b => { b.onclick = () => { K().papier = b.dataset.pap === '1'; keep(); write(); }; });
      const seen = () => { if (K().papier) (L.pap = L.pap || {})[a.id] = 1; };
      if ($('#kles')) $('#kles').onclick = () => { keep(); read(); };
      if ($('#show')) $('#show').onclick = () => { seen(); L.ph = 'k'; keep(); check(); up(); };
      if ($('#prev')) $('#prev').onclick = () => { L.i--; keep(); write(); up(); };
      if ($('#next')) $('#next').onclick = async () => { seen();
        if (!last) { L.i++; keep(); write(); up(); return; }
        const open = L.ids.filter(id => !(L.txt[id] || '').trim() && !(L.pap || {})[id]).length;
        if (open && !(await ET.ask(`${open} ${open === 1 ? 'Aufgabe ist' : 'Aufgaben sind'} noch leer. Trotzdem abgeben?`, 'Abgeben', 'Weiterschreiben'))) return;
        submit(); };
    }
    // Mündlich: Frage laut beantworten, Sprechzeit läuft mit; Stichworte nur auf Wunsch
    function speak(f, a, neu) {
      sp0 = Date.now();
      app().innerHTML = head(`Frage ${L.i + 1} von ${L.ids.length}`) + lageHTML(f, openLage == null ? neu || L.min < 45 : openLage) + `
        ${L.mod && L.min < 45 && !L.i && lesen(L.mod, D, L.ids).length ? `<p class="kles"><button type="button" class="btn" id="kles">Erst kurz lesen</button><span class="why">Neu im Thema? Lies vorher, was du für ${L.ids.length === 1 ? 'diese Frage' : 'die Fragen'} brauchst.</span></p>` : ''}
        <section class="panel quiz ktask">${sit(a)}${qHead(a)}
          <div class="kmode" role="group" aria-label="Wie antwortest du?"><button type="button" class="chip${K().stich ? '' : ' on'}" aria-pressed="${!K().stich}" data-st="0">Laut sprechen</button><button type="button" class="chip${K().stich ? ' on' : ''}" aria-pressed="${!!K().stich}" data-st="1">Stichworte schreiben</button></div>
          ${K().stich ? `<label class="sr-only" for="ktxt">Deine Stichworte</label><textarea id="ktxt" rows="5" placeholder="Stichworte …">${esc(L.txt[a.id] || '')}</textarea>` : '<p class="kpap">Sprich deine Antwort laut und in ganzen Sätzen, als säße die Prüferin vor dir. Nenne zuerst den Kern, dann die Begründung.</p>'}
          <div class="row"><button type="button" class="btn primary" id="show">Antwort vergleichen</button></div></section>`;
      bindLage();
      const tx = $('#ktxt'); if (tx) tx.oninput = () => { L.txt[a.id] = tx.value; clearTimeout(sv); sv = setTimeout(keep, 800); };
      const stop = () => { L.sp = spoken(); sp0 = 0; };
      $$('.kmode [data-st]').forEach(b => { b.onclick = () => { stop(); K().stich = b.dataset.st === '1'; keep(); write(); }; });
      if ($('#kles')) $('#kles').onclick = () => { sp0 = 0; keep(); read(); };
      $('#show').onclick = () => { stop(); L.ph = 'k'; keep(); check(); up(); };
    }
    // Lesen vor den Aufgaben: nur die passenden Abschnitte, danach zurück zur ersten Aufgabe
    function read() {
      const ls = lesen(L.mod, D, L.ids);
      app().innerHTML = `<div class="pagehead"><h1 tabindex="-1">Erst kurz lesen</h1><p>${ls.length === 1 ? 'Ein Abschnitt' : ls.length + ' Abschnitte'} zu ${L.ids.length === 1 ? 'deiner ' + W : 'deinen ' + W + (oral ? 'n' : 'n')}. Danach antwortest du, ohne nachzusehen.</p></div>
        <div class="stack">${ls.map(o => ET.lernAbschnitt(o.a)).join('')}</div>
        <div class="row"><button type="button" class="btn primary" id="klgo">Zu den ${W}n</button></div>`;
      $('#klgo').onclick = () => { write(); up(); };
      scrollTo(0, 0); ET.softFocus(null, $('#app h1'));
    }
    function submit(timeUp) { clearInterval(timer); L.sec = Math.min(LIM, Math.round((Date.now() - L.t0) / 1000)); L.ph = 'k'; L.i = 0; if (timeUp) L.up = 1; keep(); openLage = null; check(); up(); }

    function check() {
      const { f, a } = find(D, L.ids[L.i]), last = L.i + 1 === L.ids.length, own = (L.txt[a.id] || '').trim(), sel = new Set(L.chk[a.id] || []);
      app().innerHTML = head(`${exam ? 'Auswertung · ' : ''}${W} ${L.i + 1} von ${L.ids.length}`) + (L.up && !L.i ? '<p class="kup" role="status"><b>Die Zeit ist um.</b> Jetzt vergleichst du deine Antworten.</p>' : '') + lageHTML(f, openLage === true) + `
        <section class="panel quiz ktask">${sit(a)}${qHead(a)}
          ${own ? `<h3 class="kh">${oral ? 'Deine Stichworte' : 'Deine Antwort'}</h3><p class="kown">${esc(own).replace(/\n/g, '<br>')}</p>` : ''}
          <h3 class="kh" id="kpt">Kernpunkte: Was ${oral ? 'hast du sinngemäß gesagt' : 'stand sinngemäß in deiner Antwort'}?</h3>
          <div class="fqpts">${a.punkte.map((x, i) => `<label class="fqp"><input type="checkbox" data-n="${i}" ${sel.has(i) ? 'checked' : ''}><span>${rt(x.t)}</span><span class="kp">${x.p} P.</span></label>`).join('')}</div>
          <p class="kscore" id="kscore" role="status"></p>
          <details class="kmust" open><summary>So könnte eine gute Antwort klingen</summary><p>${esc(a.muster)}</p></details>
          ${a.nach ? `<h3 class="kh">Die Prüferin fragt nach</h3><p class="knq">${esc(a.nach.q)}</p><details class="kmust"><summary>Erst laut antworten, dann aufklappen</summary><p>${esc(a.nach.m)}</p></details>` : ''}
          <p class="note">Quelle: ${esc(a.src)}</p>
          <div class="row">${exam && L.i ? '<button type="button" class="btn" id="cprev">Zurück</button>' : ''}<button type="button" class="btn primary" id="cnext">${last ? 'Ergebnis' : exam ? 'Nächste Auswertung' : 'Nächste ' + W}</button></div></section>`;
      bindLage();
      const draw = () => { const p = ticked(a, [...sel]); $('#kscore').innerHTML = `<b>${p} von ${a.p} Punkten</b>${a.punkte.reduce((s, x) => s + x.p, 0) > a.p ? ` · ${a.p} genügen` : ''}`; };
      draw();
      $$('.fqp input').forEach(c => { c.onchange = () => { const n = +c.dataset.n; c.checked ? sel.add(n) : sel.delete(n); L.chk[a.id] = [...sel]; draw(); clearTimeout(sv); sv = setTimeout(keep, 800); }; });
      if ($('#cprev')) $('#cprev').onclick = () => { L.i--; openLage = null; keep(); check(); up(); };
      $('#cnext').onclick = () => { L.chk[a.id] = [...sel]; if (!exam) grade(L, D, a.id);
        if (last) return finish(); L.i++; L.ph = exam ? 'k' : 'w'; openLage = null; keep(); exam ? check() : write(); up(); };
    }
    // Ergebnis einer Aufgabe merken; schwache Aufgaben als Karte in die Wissenslücke
    function grade(L, D, id) {
      const { f, a } = find(D, id), pct = Math.round(ticked(a, L.chk[id]) / a.p * 100), o = T()[id] || { n: 0, b: 0, g: [] }, day = SRS.dayKey();
      const g = pct >= ZIEL ? [...new Set([...(o.g || []), day])].slice(0, 2) : (o.g || []);
      T()[id] = { b: Math.max(o.b, pct), l: pct, n: o.n + 1, at: Date.now(), g };
      if (pct < LUECKE) gapAdd('kw:' + id, { src: `Prüfung: ${PR.module[modOf(id)].t}`, top: `${teilOf(modOf(id)).n} · ${f.titel}`, front: `${f.kurz} ${a.sit ? a.sit + ' ' : ''}– ${a.q}`, back: `<ul>${a.punkte.map(x => `<li>${rt(x.t)}</li>`).join('')}</ul><p>${esc(a.muster)}</p><p class="note">${esc(a.src)}</p>` });
      save();
    }
    function finish() {
      if (exam) L.ids.forEach(id => grade(L, D, id));
      const rows = L.ids.map(id => { const { f, a } = find(D, id); return { id, titel: f.titel, q: a.q, p: ticked(a, L.chk[id]), max: maxP(a) }; });
      LAST = { min: L.min, mod: L.mod, teil: L.teil, rows, sec: exam ? L.sec : null, up: L.up, m: L.m, sp: L.sp };
      K().runs = [...(K().runs || []), { at: Date.now(), min: L.min, mod: L.mod, ...(L.teil ? { teil: L.teil } : {}), p: rows.reduce((s, r) => s + r.p, 0), max: rows.reduce((s, r) => s + r.max, 0), ...(exam ? { sec: L.sec } : oral ? { m: 1, sec: L.sp } : {}) }].slice(-30);
      delete K().lauf; save(); ET.runCleanup();
      history.replaceState(null, '', '#/pruefung/ergebnis'); result(LAST); if (ET.pageChanged) ET.pageChanged(); scrollTo(0, 0);
    }
    const up = () => { scrollTo(0, 0); ET.softFocus(null, $('.ktask h2')); };
    if (oral) timer = setInterval(() => { const c = $('#clk'); if (c && sp0) c.textContent = mmss(spoken()); }, 1000);
    if (exam && L.ph === 'w') {
      if (!left()) { submit(true); } else timer = setInterval(() => { const c = $('#clk'); if (c) c.textContent = mmss(left()); if (!left()) submit(true); }, 1000);
    }
    ET.setCleanup(() => { clearInterval(timer); if (lauf() === L) keep(); });
    if (L.ph === 'k') check(); else write();
  }
  route(/^\/pruefung\/ergebnis$/, () => { if (LAST) result(LAST); else location.replace('#/pruefung'); });
  function result(R) {
    const spm = R.sp ? (R.sp < 90 ? 'etwa 1 Minute' : Math.round(R.sp / 60) + ' Minuten') : '';
    const p = R.rows.reduce((s, r) => s + r.p, 0), max = R.rows.reduce((s, r) => s + r.max, 0), pct = Math.round(p / max * 100), weak = R.rows.filter(r => r.p / r.max * 100 < LUECKE).length, m = PR.module[R.mod];
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="${m ? '#/pruefung/modul/' + R.mod : '#/pruefung'}">← ${m ? esc(m.t) : 'Prüfung'}</a><h1>Ergebnis</h1></div>
      <div class="stack"><section class="panel center"><div class="score">${pct}<small> %</small></div><div class="meter"><i class="${pct >= ZIEL ? 'good' : pct >= 50 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
        <p class="verdict">${p} von ${max} Punkten${R.sec ? ` in ${R.sec < 90 ? '1 Minute' : Math.round(R.sec / 60) + ' Minuten'}` : ''}${R.m && spm ? ` · Sprechzeit ${spm}` : ''} – ${pct >= ZIEL ? 'Trainingsziel erreicht.' : `Trainingsziel: ${ZIEL} %.`}</p>
        <p class="note">${R.m ? 'Deine eigene Einschätzung. In der Prüfung muss jeder der drei Themenbereiche mindestens „ausreichend“ sein (§ 16 NotSan-APrV). Übe die Gespräche auch mit einer Person, die dir die Fragen vorliest.' : 'Deine eigene Einschätzung. Die Prüfungsordnung kennt nur Noten; ab wie viel Prozent eine Klausur bestanden ist, legt deine Schule fest.'}</p>
        <div class="row center"><button type="button" class="btn primary" id="again">${R.m ? (R.mod ? 'Drei Fragen üben' : 'Noch eine Prüfung üben') : R.min >= 45 ? 'Drei Aufgaben üben' : 'Weitere Aufgaben üben'}</button><a class="btn" href="#/pruefung">Zur Übersicht</a></div></section>
      <section class="panel"><h2 class="sh">${R.m ? 'Fragen' : 'Aufgaben'}</h2><ul class="checks">${R.rows.map(r => { const q = r.p / r.max * 100, c = q >= ZIEL ? 'ok' : q >= LUECKE ? 'part' : 'no'; return `<li class="${c}"><span class="ic" aria-hidden="true">${c === 'ok' ? '✓' : c === 'part' ? '◐' : '✗'}</span><span>${esc(r.q)}<span class="why">${esc(r.titel)}</span></span><span class="pts">${r.p}/${r.max}</span></li>`; }).join('')}</ul>
        ${weak ? `<p class="note">${weak === 1 ? 'Eine Aufgabe liegt' : weak + ' Aufgaben liegen'} jetzt in deiner <a href="#/luecken">Wissenslücke</a> und ${weak === 1 ? 'kommt' : 'kommen'} wieder.</p>` : ''}</section></div>`;
    $('#again').onclick = () => R.m && !R.mod ? gespraech() : begin(R.min >= 45 ? 15 : R.min, R.mod || undefined);
  }

  Object.assign(ET, { klLoad: load, klValidate: validate, klState: modState, klLesen: lesen, klBegin: begin, klGespraech: gespraech, klDaysLeft: daysLeft, PRUEF: PR });
})(window.ET);
