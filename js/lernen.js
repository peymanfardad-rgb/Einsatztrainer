/* EinsatzTrainer – Lernen: Themenfelder, Quiz und Karteikarten */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, pick, shuffle, app, EKG, CASES, DRUGS, P, save, store, route, render, listHTML, hashId, bindZoom, updateGapBadge, gapAdd, gapFront, crit, stemiText, answer, bprHTML, hasVal, DRUG_ASK, SCORES, ALGOS } = ET;
  // ======================= Lernen: Themenfelder, Quiz & Karteikarten =======================
  const L = window.ET_LERN || { felder: [], fragen: [], quellen: {} };
  const SUBS = {}; L.felder.forEach(f => f.subs.forEach(([id, name]) => { SUBS[id] = { id, name, tf: f }; }));
  const QUIZ = [], LCARDS = [];
  const srcName = (k) => (L.quellen && L.quellen[k]) || k || '';
  // Kritik 9, F19: Quellen für Leser ohne das private Kompendium – SAA/BPR zuerst, Kompendium ohne PDF-Seiten
  const srcShow = (q) => String(q || '').replace(/Themenfeld-(\d+)-Kompendium(?:,\s*PDF-S\.\s*[\d–\-]+(?:(?:,\s*|\s+und\s+)[\d–\-]+)*)?/g, 'Themenfeld-Kompendium $1')
    .replace(/\s*\(Sources\/[^)]*\)/g, '').replace(/A2_[A-Za-zÄÖÜäöü]+_([\wÄÖÜäöüß-]+)/g, (_, n) => 'Kompendium ' + n.replace(/_/g, ' '))   // Kritik 20, F12: keine Ordner- und Dateinamen
    .replace(/SAA\/BPR 2025,\s*PDF-S\.\s*/g, 'SAA/BPR 2025 S. ').replace(/PDF-S\.\s*/g, 'S. ')
    .split('; ').map((p, i) => [/^(SAA|BPR)/.test(p) ? 0 : 1, i, p]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]).join('; ');
  ET.srcShow = srcShow;
  const okList = (o, k) => `<ul>${k.map(i => `<li>${esc(o[i])}</li>`).join('')}</ul>`;
  // Karteikarte zu einer Quizfrage: Fragen, die nur mit Antwortauswahl Sinn ergeben („Welche Aussagen … stimmen?“), bekommen eine offene Vorderseite (data/kartenfragen.js)
  const cardFront = (q) => (window.ET_KARTEN_FRONT || {})[q] || q;
  ET.cardFront = cardFront;
  // 1) eigene Fragen aus data/lernen*.js
  (L.fragen || []).forEach(([sub, q, o, k, e, src, auch]) => {   // auch: weitere Unterthemen mit derselben Frage (1.224.0)
    if (!SUBS[sub]) return;
    const subs = auch ? { subs: [sub, ...auch] } : {};
    const id = 'q' + hashId(sub + q);
    QUIZ.push({ id, sub, ...subs, q, o, k, e, src: srcName(src) });
    LCARDS.push({ id: 'k' + id, sub, ...(auch ? { subs: [sub, ...auch] } : {}), top: SUBS[sub].name, front: cardFront(q), back: okList(o, k) + (e ? `<p>${esc(e)}</p>` : ''), src: srcName(src) });
  });
  // 1b) ausgearbeitete Themenfelder (data/themen/tfNN.js): eigene Karteikarten und Lernseiten
  (L.karten || []).forEach(([sub, front, back, src]) => {
    if (!SUBS[sub]) return;
    LCARDS.push({ id: 'kt' + hashId(sub + front), sub, top: SUBS[sub].name, front, back: Array.isArray(back) ? listHTML(back) : `<p>${esc(back)}</p>`, src: srcName(src) });
  });
  const THEMEN = {}; (L.themen || []).forEach(t => { if (SUBS[t.sub]) THEMEN[t.sub] = t; });
  // 2) automatisch aus den Medikamenten (SAA)
  const clean = (arr) => (arr || []).filter(x => x && !/^##/.test(x) && !/Überempfindlichkeit|Unverträglichkeit|^entfällt/i.test(x));
  const pickN = (arr, n) => shuffle(arr).slice(0, n);
  DRUGS.forEach(d => {
    const others = DRUGS.filter(x => x !== d);
    const dose = clean(d.dosis).slice(0, 2).join(' · ');
    const oDose = [...new Set(others.map(x => clean(x.dosis).slice(0, 2).join(' · ')).filter(x => x && x !== dose))];
    if (dose && oDose.length >= 3) QUIZ.push({ id: 'd-dose-' + d.id, sub: 'tf9-saa', auto: true, q: `${d.name}: Welche Dosierung / Durchführung nennt die SAA?`, gen: () => { const o = shuffle([dose, ...pickN(oDose, 3)]); return { o, k: [o.indexOf(dose)] }; }, e: `SAA ${d.name}, S. ${d.s}.`, src: window.ET_DRUGS_SOURCE || 'SAA und BPR 2025' });
    const ki = clean(d.ki), oKi = [...new Set(others.flatMap(x => clean(x.ki)))].filter(x => !ki.includes(x));
    if (ki.length && oKi.length >= 3) QUIZ.push({ id: 'd-ki-' + d.id, sub: 'tf9-saa', auto: true, q: `${d.name}: Welche Punkte sind laut SAA Kontraindikationen („keine Anwendung, wenn …“)?`, gen: () => { const right = pickN(ki, Math.min(ki.length, 1 + Math.floor(Math.random() * 2))); const o = shuffle([...right, ...pickN(oKi, 4 - right.length)]); return { o, k: right.map(r => o.indexOf(r)) }; }, e: 'Alle Kontraindikationen: ' + ki.join('; ') + '.', src: window.ET_DRUGS_SOURCE || 'SAA und BPR 2025' });
    const ind = (d.ind || [])[0], oInd = [...new Set(others.map(x => (x.ind || [])[0]).filter(x => x && x !== ind))];
    if (ind && oInd.length >= 3) QUIZ.push({ id: 'd-ind-' + d.id, sub: 'tf9-saa', auto: true, q: `Wofür ist ${d.name} laut SAA indiziert?`, gen: () => { const o = shuffle([ind, ...pickN(oInd, 3)]); return { o, k: [o.indexOf(ind)] }; }, e: 'Indikationen: ' + (d.ind || []).join('; ') + '.', src: window.ET_DRUGS_SOURCE || 'SAA und BPR 2025' });
    // „Dosierung“ nur als Karte, wo es keine Dosis-Fragen gibt (wie im Medikamente-Deck; gleiche ids kd-… = gleiche FSRS-Karte)
    const hasDq = ET.doseQuiz && ET.doseQuiz(d).length;
    DRUG_ASK.filter(([k]) => hasVal(d[k]) && !(k === 'dosis' && hasDq)).forEach(([k, l]) => LCARDS.push({ id: `kd-${d.id}-${k}`, sub: 'tf9-saa', top: d.name, front: `${d.name}: ${l}?`, back: k === 'bpr' ? bprHTML(d.bpr) : listHTML(d[k]), src: window.ET_DRUGS_SOURCE || 'SAA' }));
  });
  // 3) Scores, Leitsymptome, Reanimation
  SCORES.forEach(s => (s.karten || []).forEach((c, i) => LCARDS.push({ id: `ks-${s.id}-${i}`, sub: 'tf2-scores', top: s.name, front: c.q, back: listHTML(c.a), src: window.ET_SCORES_SOURCE || '' })));
  const ALGO_SUB = { als: 'tf5-als', pls: 'tf5-pls', neugeborene: 'tf5-pls', nls: 'tf5-pls', postrosc: 'tf5-rosc' };
  ALGOS.forEach(a => (a.karten || []).forEach((c, i) => LCARDS.push({ id: `ka-${a.id}-${i}`, sub: a.gruppe === 'Leitsymptom' ? 'tf2-ls' : (ALGO_SUB[a.id] || 'tf5-als'), top: a.name, front: c.q, back: listHTML(c.a), src: window.ET_ALGOS_SOURCE || '' })));
  // 4) EKG-Lexikon
  Object.keys(EKG.INFO).filter(k => k !== 'stemi').forEach(k => LCARDS.push({ id: 'ke-' + k, sub: 'tf4-ekg', top: 'EKG-Rhythmus', front: 'Welcher Rhythmus ist das?', ekg: k, back: `<p><b>${esc(EKG.RHYTHMS[k].name)}</b>${EKG.INFO[k].shock ? ' · schockbar' : ''}</p>${crit(k)}`, src: 'EKG-Trainer' }));
  Object.keys(EKG.INFARCT).filter(k => k !== 'normal').forEach(k => LCARDS.push({ id: 'kst-' + k, sub: 'tf4-ekg', top: '12-Kanal-EKG', front: 'Welcher Infarkt ist das?', twelve: k, back: `<p><b>${esc(EKG.INFARCT[k].name)}</b></p><p>${esc(stemiText(k))}</p>`, src: 'EKG-Trainer' }));
  const rhyKeys = Object.keys(EKG.INFO).filter(k => k !== 'stemi');
  for (let i = 0; i < 4; i++) QUIZ.push({ id: 'e-shock-' + i, sub: 'tf4-rhythm', auto: true, q: 'Welche dieser Rhythmen sind schockbar?', gen: () => { const sh = rhyKeys.filter(k => EKG.INFO[k].shock), no = rhyKeys.filter(k => !EKG.INFO[k].shock); const ks = shuffle([...pickN(sh, 1 + (Math.random() < 0.4 ? 1 : 0)), ...pickN(no, 3)]).slice(0, 4); if (!ks.some(k => EKG.INFO[k].shock)) ks[0] = pick(sh); const o = ks.map(k => EKG.RHYTHMS[k].name); return { o, k: ks.map((k, j) => EKG.INFO[k].shock ? j : -1).filter(j => j >= 0) }; }, e: 'Schockbar sind Kammerflimmern und pulslose ventrikuläre Tachykardie.', src: 'EKG-Trainer' });
  // 5) Fälle: Verdachtsdiagnose + Behandlungspfad
  const CASE_SUB = { Kardiologie: 'tf4-acs', 'Gefäße': 'tf4-acs', Atmung: 'tf3-krank', Stoffwechsel: 'tf6-endo', Neurologie: 'tf6-neuro', Toxikologie: 'tf6-tox', Allergie: 'tf6-tox', Trauma: 'tf7-poly', Umwelt: 'tf7-umwelt', 'Pädiatrie': 'tf8-kind', Geburtshilfe: 'tf8-gyn', 'Gynäkologie': 'tf8-gyn', Infektion: 'tf4-schock', Abdomen: 'tf6-abd' };
  const CASE_SUB_ID = { brady: 'tf4-rhythm', tachy: 'tf4-rhythm', fremdkoerper: 'tf3-a', aproblem: 'tf3-a', tracheo: 'tf3-a', dehydratation: 'tf4-schock', kardiogen: 'tf4-schock', sht: 'tf7-spez', wirbelsaeule: 'tf7-spez', verbrennung: 'tf7-umwelt', strom: 'tf7-umwelt', hypothermie: 'tf7-umwelt' };
  const caseSub = (c) => CASE_SUB_ID[c.id] || CASE_SUB[c.cat] || 'tf2-ls';
  CASES.forEach(c => {
    const sub = caseSub(c), right = c.dx.opts[c.dx.ok], wrong = c.dx.opts.filter((x, i) => i !== c.dx.ok);
    QUIZ.push({ id: 'c-dx-' + c.id, sub, auto: true, q: `Einsatz: ${c.alarm.replace(/^[^:]+:\s*/, '')} ${c.scene} – Welche Verdachtsdiagnose ist am wahrscheinlichsten?`, gen: () => { const o = shuffle([right, ...pickN(wrong, 3)]); return { o, k: [o.indexOf(right)] }; }, e: (c.teach || []).slice(0, 2).join(' '), src: 'Fall „' + c.title + '“' });
    const b = c.bpr; if (!b) return;
    const src = b.src ? `${b.src}${b.s ? ', ' + b.s : ''}` : `SAA und BPR 2025, S. ${b.s}`;
    if (b.vorgehen) LCARDS.push({ id: 'kc-v-' + c.id, sub, top: b.t, front: `${b.t}: Wie gehst du vor?`, back: listHTML(b.vorgehen), src });
    if (b.zeichen) LCARDS.push({ id: 'kc-z-' + c.id, sub, top: b.t, front: `${b.t}: Welche Hinweise / Symptome?`, back: listHTML(b.zeichen), src });
    if (b.cave) LCARDS.push({ id: 'kc-c-' + c.id, sub, top: b.t, front: `${b.t}: Welche No-Gos gelten?`, back: listHTML(b.cave), src });
  });

  const inScope = (scope) => (x) => scope === 'alle' || (x.subs || [x.sub]).some(s => s === scope || (SUBS[s] && SUBS[s].tf.id === scope));   // subs: zusammengelegte Karte (Schritt 36.3)
  const scopeName = (scope) => scope === 'alle' ? 'Alle Themenfelder' : SUBS[scope] ? SUBS[scope].name : (L.felder.find(f => f.id === scope) || {}).name || scope;
  const stat = (id) => P.lern[id];
  const known = (id) => { const s = stat(id); return s && s.ok; };
  const record = (id, ok) => { const s = P.lern[id] || { r: 0, w: 0 }; if (ok) s.r++; else s.w++; s.ok = ok; s.last = Date.now(); P.lern[id] = s; save(); };
  // Auswahl: Ungesehenes und zuletzt Falsches zuerst, dann der Rest gemischt
  const prio = (list) => shuffle(list).sort((a, b) => { const sa = stat(a.id), sb = stat(b.id); const pa = !sa ? 0 : sa.ok ? 2 : 1, pb = !sb ? 0 : sb.ok ? 2 : 1; return pa - pb; });
  const mastery = (scope) => { const items = [...QUIZ, ...LCARDS.filter(c => !c.gleich)].filter(inScope(scope)); return { n: items.length, a: items.filter(x => stat(x.id)).length, k: items.filter(x => known(x.id)).length, q: QUIZ.filter(inScope(scope)).length, c: LCARDS.filter(c => !c.gleich && inScope(scope)(c)).length }; };
  // Kritik 22, F8: schwächstes Themenfeld = wenigste richtige unter den BEANTWORTETEN (ab 10 Antworten, unter 80 %); offene Fragen zählen nicht als falsch.
  // Sonst das am wenigsten geübte. art: 'neu' (noch nirgends geübt) | 'schwach' | 'offen'
  const tfSchwach = () => { const t = L.felder.map(f => ({ f, m: mastery(f.id) })); if (t.every(x => !x.m.a)) return { ...t[0], art: 'neu' };
    const s = t.filter(x => x.m.a >= 10 && x.m.k / x.m.a < 0.8).sort((a, b) => a.m.k / a.m.a - b.m.k / b.m.a)[0]; if (s) return { ...s, art: 'schwach' };
    return { ...t.filter(x => x.m.n).sort((a, b) => a.m.a / a.m.n - b.m.a / b.m.n)[0], art: 'offen' }; };
  ET.tfSchwach = tfSchwach;
  // Kritik 21, F9: überall dieselben drei Stufen wie im Profil (tfStand) statt eines eigenen Prozentwerts
  const STUFEN = [['aus', 'Ausgearbeitet'], ['wdh', 'Wiederholt'], ['reif', 'Prüfungsreif']];
  const gapSet = () => new Set(ET.gapDue().map(g => g.key));
  const tfStufen = (f, due = gapSet()) => { const s = f.subs.map(([id]) => tfStand(id, due)); return { n: s.length, z: STUFEN.map(([k]) => s.filter(x => x[k]).length), next: (s.find(x => x.next) || {}).next }; };
  // Kritik 9, F15: „neu“ nur, wenn anderswo schon Fortschritt da ist – sonst trägt es keine Information
  const neuTag = () => Object.keys(P.lern || {}).length ? '<span class="pct tfnew">neu</span>' : '';
  const tfZeile = (f, due) => { const { n, z } = tfStufen(f, due); return z[2] === n ? '<span class="tfst ok">✓ alles prüfungsreif</span>' : z.some(Boolean) || mastery(f.id).a ? `<span class="tfst">${STUFEN.map(([, t], i) => `<span>${z[i]}/${n} ${t.toLowerCase()}</span>`).join(' · ')}</span>` : neuTag(); };
  const subStufe = (sub, m, due) => { const s = tfStand(sub, due), t = s.reif ? '✓ Prüfungsreif' : s.wdh ? 'Wiederholt' : s.aus ? 'Ausgearbeitet' : m.a ? 'Angefangen' : ''; return t ? `<span class="tfs${s.reif ? ' ok' : ''}">${t}</span>` : neuTag(); };
  const tfHow = (extra = '') => `<details class="adv lfhow"><summary>So wird gezählt</summary><ul class="lfdef"><li><b>Ausgearbeitet:</b> Lernseite gelesen.</li><li><b>Wiederholt:</b> mindestens 10 verschiedene Fragen beantwortet, im Quiz oder als Karteikarte. Gibt es weniger, dann alle.</li><li><b>Prüfungsreif:</b> beides, dazu mindestens die Hälfte aller Fragen beantwortet, davon 80\u00a0% zuletzt richtig, und keine Lücke daraus fällig.</li></ul><p class="note">Fälle, Skills und Prüfungsaufgaben zählen hier nicht mit.${extra}</p></details>`;

  // ======================= Tabs „Training“ (tun) und „Wissen“ (lesen) – Schritt 29 =======================
  route(/^\/lernen$/, () => { location.replace('#/wissen'); });   // alter Sammel-Tab „Lernen“ (bis Version 1.85)
  route(/^\/training$/, () => {
    const done = CASES.filter(c => P.best[c.id] != null).length, cpr = ET.CPR_SCEN || [], cprDone = cpr.filter(x => (P.cpr || {})[x.id] != null).length;
    const skOk = ET.SKILLS ? ET.SKILLS.filter(s => ((P.skills || {})[s.id] || {}).ok).length : 0;
    app().innerHTML = `<div class="pagehead"><h1>Training</h1><p>Selbst handeln: Fälle spielen und gezielt drillen.</p></div>
      ${ET.hubGroup('Simulation', [
        ['#/faelle', '🚑', 'Fälle', `${done}/${CASES.length} gespielt · mit Live-Monitor`, '', 'hl'],
        ['#/reanimation/megacode', '⚡', 'Megacode', `${cprDone}/${cpr.length} Szenarien gespielt · ALS und PLS`]
      ])}
      ${ET.hubGroup('Gezielte Drills', [
        ['#/ekg', '📈', 'EKG-Trainer', 'Rhythmus erkennen, schockbar oder nicht, STEMI lokalisieren'],
        ['#/skills', '🖐️', 'Skill-Trainer', ET.SKILLS ? `${skOk}/${ET.SKILLS.length} Maßnahmen bestanden` : 'Maßnahmen Schritt für Schritt'],
        ['#/sichtung', '🚨', 'Sichtung (MANV)', ET.SICHT ? `${ET.siGut()}/${ET.SICHT.lagen.length} Lagen am Trainingsziel · Vorsichtung nach PRIOR` : 'Vorsichtung nach PRIOR'],
        ['#/lernen/quiz/alle/10', '🎓', 'Quiz gemischt', '10 Fragen aus allen Themenfeldern'],
        ['#/klinische-bilder', '🔎', 'Verdachtsdiagnose üben', ET.KV ? `${ET.KV.reduce((s, it) => s + it.v.length, 0)} Vignetten: Verdachtsdiagnose erkennen` : 'Vignette → Verdachtsdiagnose']
      ])}`;
  });
  // ---------- Suche im Tab Wissen (Impeccable Kritik 2, F6): Lernseiten (Seite + Abschnitte), Krankheitsbilder, Herangehensweise, Prüfungsfallen, eigene Begriffe ----------
  const wFold = (t) => String(t || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/glukos/g, 'glucos');   // Kritik 10, F19: App schreibt „Glucose“ (SAA), Suche findet auch „Glukose“
  const wFlat = (x) => Array.isArray(x) ? x.map(wFlat).join(' ') : x && typeof x === 'object' ? Object.values(x).map(wFlat).join(' ') : String(x == null ? '' : x);
  const wClean = (s) => String(s || '').replace(/\*\*/g, '');
  function wissenIndex() {
    const out = [], tw = (h) => ET.einsatzSearch ? ET.einsatzSearch.themeWords(h) : '',   // Alltagswörter je Krankheitsbild (data/suchworte.js, Kritik 22)
      add = (type, icon, name, sub, href, extra, syn) => out.push({ type, icon, name: wClean(name), sub: wClean(sub), href, n: wFold(wClean(name)), w: wFold(tw(href)).split(/\s+/).filter(Boolean), t: wFold([name, sub, syn, extra, tw(href)].map(wClean).join(' ')), syn: syn ? wFold(syn).split(/\s+/) : null });
    Object.keys(SUBS).forEach(sid => {
      const S = SUBS[sid], t = THEMEN[sid], pg = `Themenfeld ${S.tf.n}`;
      add('Lernseite', '🎓', S.name, pg, '#/lernen/thema/' + sid, t ? [t.kurz, (t.abschnitte || []).map(a => a.t)].join(' ') : '');
      if (!t) return;
      (t.abschnitte || []).forEach((a, i) => add('Abschnitt', '📄', a.t, `${S.name} · ${pg}`, `#/lernen/thema/${sid}/ls-${i}`, wFlat([a.p, a.tab])));
      if ((t.merke || []).length) add('Merke', '✓', 'Merke: ' + S.name, pg, `#/lernen/thema/${sid}/ls-merke`, wFlat(t.merke));
      if ((t.fallen || []).length) add('Prüfungsfallen', '⚠', 'Prüfungsfallen: ' + S.name, pg, `#/lernen/thema/${sid}/ls-fallen`, wFlat(t.fallen));
      if ((t.abw || []).length) add('Lehrbuch-Abweichung', '≠', 'Abweichungen im Lehrbuch: ' + S.name, pg, `#/lernen/thema/${sid}/ls-abw`, wFlat(t.abw));
    });
    (ET.KB || []).forEach(k => add('Krankheitsbild', '📚', k.name, k.kurz || '', '#/krankheitsbilder/zeige/' + k.id, wFlat(k)));
    (ET.KV || []).forEach(k => add('Verdachtsdiagnose', '🔎', k.name, 'Leitbefunde, DD, Red Flags', '#/klinische-bilder/zeige/' + k.id, wFlat([k.kurz, k.leit, k.dd, k.red])));   // Kritik 13, F6
    (ET.HERAN ? ET.HERAN.topics : []).forEach(h => add('Herangehensweise', '🧭', h.t, h.kurz || '', '#/herangehensweise/' + h.id, wFlat(h.abschnitte) + ' ' + (h.such || '')));
    (ET.ekgLex ? ET.ekgLex() : []).forEach(x => add('EKG-Lexikon', '📈', x.name, x.sub, '#/ekg/lex/' + x.id, x.text, x.syn));   // Kritik 21, F11
    const fa = SCORES.find(x => x.id === 'fallen'); if (fa) add('Prüfungsfallen', '📝', fa.name, fa.kurz || '', '#/wissen/pruefungsfallen', wFlat(fa));
    Object.values(P.notizen || {}).forEach(nz => add('Mein Begriff', '🔖', nz.t, nz.n || '', '#/wissen/begriffe', ''));
    if (ET.anleitung) add('Anleitung', '📖', "So funktioniert's", 'Anleitung: Tabs, Lernen, Sicherung', '#/anleitung', ET.anleitung.plain());   // Schritt 34
    Object.entries(P.drugNotes || {}).forEach(([id, x]) => { const dr = ET.DRUGS.find(d => d.id === id); if (dr && x.n) add('Meine Notiz', '📝', dr.name, x.n.trim().split(/\n/)[0], '#/einsatz/' + id, x.n); });   // Schritt 33
    return out;
  }
  route(/^\/wissen$/, () => {
    const her = ET.HERAN ? ET.HERAN.topics : [], herSeen = her.filter(t => (P.heranSeen || {})[t.id]).length, due = gapSet(), tf = L.felder.map(f => tfStufen(f, due)), reif = tf.reduce((s, x) => s + x.z[2], 0), nSub = tf.reduce((s, x) => s + x.n, 0);
    app().innerHTML = `<div class="pagehead"><h1>Wissen</h1><p>Nachlesen und verstehen.</p></div>
      <div class="esearch"><input class="search" id="wq" type="search" enterkeyhint="go" autocomplete="off" placeholder="Thema, Begriff, Krankheitsbild …" aria-label="Im Tab Wissen suchen: Lernseiten, Krankheitsbilder, EKG-Lexikon, Herangehensweise, Prüfungsfallen, eigene Begriffe" aria-controls="whits"></div>
      <div id="whits" aria-live="polite"></div>
      <div id="whub">${ET.hubGroup('Lernen & verstehen', [
        ['#/themenfelder', '🎓', 'Themenfelder', `${L.felder.length} Bereiche: Lernseiten, Quiz, Karten · ${reif} von ${nSub} Unterthemen prüfungsreif`, '', 'hl'],
        ['#/krankheitsbilder', '📚', 'Krankheitsbilder', ET.KB ? `${ET.KB.length} Krankheitsbilder mit Prüfungsfragen` : 'Kompendium mit Prüfungsfragen'],
        ['#/herangehensweise', '🧭', 'Herangehensweise', `Sicherheit bis Übergabe · ${herSeen}/${her.length} gelesen`],
        ['#/karten', '🃏', 'Karteikarten', 'Alle Karten der App in einem Plan, fällige zuerst', 'srs']
      ])}${ET.hubGroup('Nachschlagen', [
        ['#/ekg/lex', '📈', 'EKG: Rhythmus-Lexikon', 'Alle Rhythmen mit Kriterien und Beispiel-EKG'],
        ['#/wissen/pruefungsfallen', '📝', 'Prüfungsfallen & SAA-/BPR-Unterschiede', 'Häufige Verwechslungen – und was gilt, wenn SAA und BPR sich unterscheiden'],
        ['#/wissen/begriffe', '🔖', `Meine Begriffe${ET.begriffe && ET.begriffe.count() ? ` (${ET.begriffe.count()})` : ''}`, 'Eigene Erklärungen: Wort markieren, dann „Notiz“ tippen']
      ])}</div>`;
    const inp = $('#wq'), MAX = 12, srch = ET.einsatzSearch;
    let IDX = null, EIDX = null, hits = [];
    const draw = () => {
      const q = inp.value.trim(), rat = /\s/.test(q) ? 'Weniger Wörter versuchen.' : 'Andere Schreibweise versuchen.';   // Kritik 21, F18
      $('#whub').hidden = !!q;
      if (q && !IDX) IDX = wissenIndex();   // erst beim ersten Tippen aufbauen
      hits = q && srch ? srch.searchHits(IDX, q) : [];
      { const top = [], rest = [], per = {};   // Schritt 39: eine Trefferart höchstens 6 der 12 Plätze (sonst verdrängen lange Krankheitsbild-Volltexte Leitbefunde und Lernseiten)
        hits.forEach(e => ((per[e.type] = (per[e.type] || 0) + 1) <= MAX / 2 && top.length < MAX ? top : rest).push(e)); hits = top.concat(rest); }
      $('#whits').innerHTML = !q ? '' : hits.length
        ? ET.hubRows(hits.slice(0, MAX).map(e => [e.href, e.icon, e.name, e.type + (e.sub ? ' · ' + e.sub : '')])) + (hits.length > MAX ? `<p class="note">${hits.length - MAX} weitere Treffer – genauer suchen.</p>` : '')
        : srch && srch.noneHTML ? srch.noneHTML(IDX, q, rat, [EIDX || (EIDX = srch.searchIndex())]) : `<p class="empty">Nichts gefunden zu „${esc(q)}“. ${rat}</p>`;
      if (srch && srch.bindSugg) srch.bindSugg($('#whits'), inp, draw);
      if (q && srch) { if (!EIDX) EIDX = srch.searchIndex(); const n = srch.searchHits(EIDX, q).length;
        $('#whits').insertAdjacentHTML('beforeend', ET.crossSearch($('#whits'), q, n, { k: 'eq', href: '#/einsatz-ordner', tab: 'Einsatz', icon: '💊', sub: 'Medikamente, Dosis, Scores, Algorithmen, Maßnahmen' })); }
    };
    inp.oninput = draw;
    inp.onkeydown = (e) => {
      if (e.key === 'Enter' && hits[0]) { e.preventDefault(); location.hash = hits[0].href; }
      else if (e.key === 'Escape') { inp.value = ''; draw(); }
    };
    ET.keepSearch(inp, draw);   // Schritt 36.1: Begriff bleibt nach „Treffer → zurück“
  });
  // Prüfungsfallen & Kollisionsregeln (Score-Eintrag „fallen“ aus data/scores.js): Lesen zuerst, unten „Üben“
  route(/^\/wissen\/pruefungsfallen$/, () => {
    const r = SCORES.find(x => x.id === 'fallen'); if (!r) { location.replace('#/wissen'); return; }
    const D = ET.SCORE_DECK, it = D && D.learnable.find(x => x.id === r.id), [k, n] = it ? D.learnedOf(it) : [0, 0];
    app().innerHTML = `<div class="pagehead"><h1>${esc(r.name)}</h1><p>${esc(r.kurz || '')}. Bei Abweichungen gilt die SAA/BPR 2025.</p></div>
      <section class="panel"><h2 class="sr-only">Regeln im Überblick</h2>${ET.scoreFacts(r)}${it ? `<section class="df ueben"><h3>Üben</h3><div class="row"><a class="btn primary sm" href="#/score/karten/${r.id}">Prüfungsfallen üben</a><span class="note">${n} Karten · ${k}/${n} gelernt · freies Üben, ändert keine Termine</span></div></section>` : ''}</section>`;
  });

  // Themenfelder: eigene Seite (im Tab Wissen)
  route(/^\/themenfelder$/, () => {
    const g = mastery('alle'), due = gapSet();
    app().innerHTML = `<div class="pagehead"><h1>Themenfelder</h1><p>${L.felder.length} Bereiche der Prüfung · ${g.q} Fragen · Quiz, Lernseiten und Karteikarten.</p></div>
      <div class="tffold tfpage"><div class="tfin">
        <div class="row tfall"><a class="btn primary" href="#/lernen/quiz/alle/10">Quiz · 10 Fragen gemischt</a><a class="btn" href="#/lernen/quiz/alle/30">Quiz · 30 Fragen</a><a class="btn" href="#/lernen/karten/alle">Karteikarten: alle Themenfelder</a></div>${tfHow()}
      <div class="tfl">${L.felder.map(f => { const m = mastery(f.id); return `<details class="panel tf"><summary><span class="tfn">${f.n}</span><b>${esc(f.name)}</b>${tfZeile(f, due)}</summary>
        <div class="row"><a class="btn sm" href="#/lernen/quiz/${f.id}/10">Quiz · 10 Fragen</a><a class="btn sm" href="#/lernen/quiz/${f.id}/20">Quiz · 20 Fragen</a><a class="btn sm" href="#/lernen/karten/${f.id}">Karteikarten zum Themenfeld</a><span class="note">${m.q} Fragen · ${m.c} Karten · ${f.subs.filter(([id]) => THEMEN[id]).length} von ${f.subs.length} Lernseiten</span></div>
        <ul class="subl">${f.subs.map(([id, name]) => { const s = mastery(id); return `<li><a class="subrow" href="#/lernen/thema/${id}"><span class="sn">${esc(name)}<span class="why">${THEMEN[id] ? '' : 'nur Quiz + Karten · '}${seen(id) ? 'gelesen ✓ · ' : ''}${s.q} Fragen · ${s.c} Karten</span></span>${subStufe(id, s, due)}<span class="chev" aria-hidden="true">›</span></a></li>`; }).join('')}</ul></details>`; }).join('')}</div>
      </div></div>`;
  });

  // ======================= Lernseite je Unterthema =======================
  // Inhalt aus data/themen/tfNN.js (THEMEN) + automatisch passende Inhalte aus allen Tabs.
  P.lernSeen = P.lernSeen || {};
  const seen = (sub) => !!P.lernSeen[sub];
  const rt = ET.rt;   // **fett** im Lerntext
  // Schritt 18: Lernfortschritt je Unterthema wie in der Lern-Grundstruktur (S. 4: Ausgearbeitet · Wiederholt · Prüfungsreif), nur gelesen, nichts gespeichert.
  // aus = Lernseite gelesen · wdh = 10 verschiedene Fragen beantwortet (gibt es weniger: alle) · reif = beides, dazu mindestens die Hälfte der Fragen
  // beantwortet, davon 80 % zuletzt richtig, keine Lücke aus diesen Fragen fällig. next = [Text, Link] zum nächsten Schritt.
  const tfStand = (sub, due = gapSet()) => {
    const q = QUIZ.filter(inScope(sub)), a = q.filter(x => stat(x.id)).length, k = q.filter(x => known(x.id)).length, S = SUBS[sub];
    const aus = seen(sub), wdh = a >= Math.min(10, q.length), genug = a >= q.length / 2, richtig = k >= a * .8, luecke = q.some(x => due.has('q:' + x.id));
    const reif = aus && wdh && genug && richtig && !luecke;
    return { aus, wdh, reif, next: reif ? null : !aus ? [`Lernseite „${S.name}“`, '#/lernen/thema/' + sub] : luecke && wdh && genug ? ['Fällige Wissenslücken wiederholen', '#/luecken/lernen'] : [`Quiz „${S.name}“`, `#/lernen/quiz/${sub}/10`] };
  };
  // Kritik 14, F12: Lehrbuch-Abweichungen (abw: [{ gilt, lb }]) als eigener Block nach den Prüfungsfallen, SAA/BPR-Wert zuerst
  const abwHTML = (abw) => `<section class="panel labw" id="ls-abw"><h2 class="sh">Abweichungen im Lehrbuch</h2><p class="abwi">Hier sagt das Lehrbuch (ein Kompendium aus deinen Quellen) etwas anderes. Es gilt jeweils die obere Zeile: SAA/BPR 2025 bzw. geltendes Recht.</p><ul class="abwl">${abw.map(x => `<li><p class="abwg">${rt(x.gilt)}</p><p class="abwlb"><span class="abwk">Lehrbuch:</span> ${rt(x.lb)}</p></li>`).join('')}</ul></section>`;
  const algoHref = (a) => '#/' + (a.gruppe === 'Reanimation' ? 'reanimation' : 'leitsymptome') + '/zeige/' + a.id;
  const EKG_LINKS = { lex: ['EKG-Lexikon', '#/ekg/lex'], rhythm: ['EKG-Trainer: Rhythmus erkennen', '#/ekg/rhythm'], shock: ['EKG-Trainer: Schockbar oder nicht?', '#/ekg/shock'], stemi: ['EKG-Trainer: STEMI lokalisieren', '#/ekg/stemi'] };
  // Link-Arten in data/themen: ['med', id] ['score', id] ['algo', id] ['fall', id] ['mega', id] ['ekg', lex|rhythm|shock|stemi] ['sz', Szenario-id]
  const LINK = {
    med: (id) => { const d = DRUGS.find(x => x.id === id); return d && [d.name, '#/einsatz/' + id]; },
    score: (id) => { const s = SCORES.find(x => x.id === id); return s && ['Score: ' + s.name, ET.scoreHref(id)]; },
    algo: (id) => { const a = ALGOS.find(x => x.id === id); return a && [a.name, algoHref(a)]; },
    fall: (id) => { const c = CASES.find(x => x.id === id); return c && ['Fall: ' + c.title, '#/fall/' + id]; },
    mega: (id) => { const s = (ET.CPR_SCEN || []).find(x => x.id === id); return s && ['Megacode: ' + s.title, '#/reanimation/megacode/' + id]; },
    ekg: (id) => EKG_LINKS[id],
    inv: (id) => { const v = (window.ET_INVASIV || []).find(x => x.id === id); return v && [v.name, '#/invasiv/' + id]; },
    sicht: () => ['Sichtung üben: Vorsichtung nach PRIOR', '#/sichtung'],
    sz: (id) => { const s = (window.ET_SZENARIEN || []).find(x => x.id === id); return s && ['Szenario: ' + s.title, '#/szenario/' + id]; }
  };
  const resolveLink = ([kind, id]) => (LINK[kind] && LINK[kind](id)) || null;
  function autoLinks(sub) {
    const out = [];
    CASES.filter(c => caseSub(c) === sub).forEach(c => out.push(['fall', c.id]));
    ALGOS.filter(a => (a.gruppe === 'Leitsymptom' ? 'tf2-ls' : (ALGO_SUB[a.id] || 'tf5-als')) === sub).forEach(a => out.push(['algo', a.id]));
    if (sub === 'tf2-scores') SCORES.forEach(s => out.push(['score', s.id]));
    if (sub === 'tf9-saa') DRUGS.forEach(d => out.push(['med', d.id]));
    (ET.CPR_SCEN || []).filter(s => (s.mode === 'pls' ? 'tf5-pls' : 'tf5-als') === sub).forEach(s => out.push(['mega', s.id]));
    if (sub === 'tf4-ekg') out.push(['ekg', 'lex'], ['ekg', 'stemi']);
    if (sub === 'tf4-rhythm') out.push(['ekg', 'rhythm'], ['ekg', 'shock']);
    return out;
  }
  const subLinks = (sub) => {
    const t = THEMEN[sub], seenK = new Set(), res = [];
    [...((t && t.links) || []), ...autoLinks(sub)].forEach(l => { const k = l.join(':'); if (seenK.has(k)) return; seenK.add(k); const r = resolveLink(l); if (r) res.push(r); });
    return res;
  };
  // „Passt dazu“ nach Art gruppiert (Impeccable F12): Reihenfolge Fälle → Reanimation → Medikamente → Maßnahmen → Scores → Algorithmen → EKG → Sonstiges
  const LINK_GROUPS = [['Fälle', /^#\/fall\//], ['Reanimation (Megacode)', /^#\/reanimation\/megacode/], ['Medikamente', /^#\/(einsatz|medikamente)\//], ['Maßnahmen', /^#\/(invasiv|skills)/],
    ['Scores', /score/], ['Algorithmen', /^#\/(leitsymptome|reanimation|herangehensweise)/], ['EKG', /^#\/ekg/]];
  const linkGroups = (links) => {
    const out = LINK_GROUPS.map(([g]) => [g, []]).concat([['Sonstiges', []]]);
    links.forEach(l => { const i = LINK_GROUPS.findIndex(([, re]) => re.test(l[1])); out[i < 0 ? out.length - 1 : i][1].push(l); });
    return out.filter(([, ls]) => ls.length);
  };
  // Kritik 9, F14: 3-Spalten-Vergleiche bleiben auf dem Handy nebeneinander, solange die Zellen kurz sind
  const cellLens = (tab) => tab.slice(1).flatMap(r => r.slice(1).map(c => String(c).replace(/\*\*/g, '').length));
  const cellLen = (tab) => Math.max(0, ...cellLens(tab));
  // Kritik 14, F5: kurze Vergleichsmatrizen (≥ 4 Spalten, kurze Zellen, z. B. Toxidrome, Schockklassen) werden auf dem Handy
  // nach Merkmal gestapelt („Pupillen: Opioid … · cholinerg … · anticholinerg …“), damit man ein Merkmal über alle Bilder vergleicht.
  // Stehen die Merkmale schon in den Zeilen (Kopf links leer oder „Merkmal“), genügt das normale Stapeln.
  const isMatrix = (tab) => { const l = cellLens(tab); return tab[0].length >= 4 && Math.max(0, ...l) <= 70 && l.reduce((a, b) => a + b, 0) / Math.max(1, l.length) <= 35; };
  const rowsAreAttrs = (tab) => /^(merkmal|kriterium|punkt)?$/i.test(String(tab[0][0] || '').replace(/\*\*/g, '').trim());
  const transpose = (tab) => tab[0].map((_, j) => tab.map(r => r[j] == null ? '' : r[j]));
  const tblCls = (tab) => (tab[0].length >= 4 || (tab[0].length === 3 && cellLen(tab) > 70)) ? ' stack' : '';
  // Kritik 14, F6: Zahl und Einheit bleiben in Tabellenzellen zusammen („38,5 °C“ bricht nicht vor „°C“).
  const nbU = (c) => String(c == null ? '' : c).replace(/(\d) (?=(?:°C|%|mg\/dl|mmol\/l|mmHg|mg|ml|kg|µg|g|min|Min\.|h|J\.?|Jahre|Monate|Wochen|Tage)(?![A-Za-zÄÖÜäöüß]))/g, '$1\u00a0');
  const tblCore = (tab, cls, span) => `<table class="stbl${cls}"><thead><tr>${tab[0].map(h => `<th>${rt(h)}</th>`).join('')}</tr></thead><tbody>${tab.slice(1).map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(String(tab[0][i] || '').replace(/\*\*/g, ''))}">${span && i ? `<span>${rt(nbU(c))}</span>` : rt(nbU(c))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  // Kritik 14, F6: Etikett links neben dem Wert (kv) nur bei kurzen Etiketten; lange (Toxidrome: „anticholinerg (Atropin, …)“)
  // stehen über dem Wert, sonst brechen sie in der schmalen Spalte auf 3–4 Zeilen um.
  const kvCls = (t) => Math.max(0, ...t[0].slice(1).map(h => String(h).replace(/\*\*/g, '').length)) <= 30 ? ' kv' : '';
  const tblHTML = (tab) => !isMatrix(tab) ? `<div class="tblwrap">${tblCore(tab, tblCls(tab))}</div>`
    : rowsAreAttrs(tab) ? `<div class="tblwrap">${tblCore(tab, ' stack' + kvCls(tab), true)}</div>`
    : `<div class="tblwrap">${tblCore(tab, ' mtxw')}${tblCore(transpose(tab), ' stack mtxt' + kvCls(transpose(tab)), true)}</div>`;
  // Kritik 14, F1: passt eine nicht gestapelte Tabelle nicht in die Breite (lange Wörter wie „Laryngotracheobronchitis“),
  // wird sie gestapelt statt rechts abgeschnitten – gemessen nach dem Zeichnen und bei jeder Größenänderung (Drehen).
  const fitTables = () => $$('.lab table.stbl').forEach(t => {
    if (t.dataset.fit) { t.classList.remove('stack'); t.removeAttribute('data-fit'); }
    if (t.classList.contains('stack') || !t.offsetParent) return;
    if (t.scrollWidth > t.parentElement.clientWidth + 1) { t.classList.add('stack'); t.dataset.fit = '1'; }
  });
  let fitT; addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(fitTables, 150); });

  // optional …/ls-<abschnitt>: Treffer der Wissen-Suche springt direkt zum Abschnitt
  // Ein Abschnitt der Lernseite (auch in js/klausur.js bei „Erst kurz lesen“, dort ohne Sprungmarke)
  const lernAbschnitt = (a, i) => `<section class="panel lab"${i == null ? '' : ` id="ls-${i}"`}><h2 class="sh">${rt(a.t)}</h2>${a.p && a.p.length ? `<ul class="teach">${a.p.map(x => `<li>${rt(x)}</li>`).join('')}</ul>` : ''}${a.tab ? tblHTML(a.tab) : ''}${a.q ? `<p class="note">Quelle: ${esc(srcShow(a.q))}</p>` : ''}</section>`;
  ET.lernAbschnitt = lernAbschnitt;
  const zurueck = () => (ET.prBack && ET.prBack()) || ['#/themenfelder', 'Themenfelder'], zurueckBtn = () => { const [h, l] = zurueck(); return `<a class="btn ghost sm" href="${h}">← ${esc(l)}</a>`; };   // Kritik 20, F10
  route(/^\/lernen\/thema\/([\w-]+)(?:\/(ls-[\w-]+))?$/, (sub, jump) => {
    const S = SUBS[sub]; if (!S) { location.hash = '#/themenfelder'; return; }
    const t = THEMEN[sub], m = mastery(sub), links = subLinks(sub);
    const i = S.tf.subs.findIndex(([id]) => id === sub), prev = S.tf.subs[i - 1], next = S.tf.subs[i + 1];
    app().innerHTML = `<div class="pagehead">${zurueckBtn()}<h1>${esc(S.name)}</h1><p>Themenfeld ${S.tf.n}: ${esc(S.tf.name)}${t && t.stand ? ` · Stand ${esc(t.stand)}` : ''}</p></div>
      ${t && (t.abschnitte || []).length >= 3 ? `<nav class="ljump" aria-label="Auf dieser Seite"><details class="ljtoc"><summary>Inhalt · ${(t.abschnitte || []).length} Abschnitte</summary><div class="ljchips">${(t.abschnitte || []).map((a, i) => `<button type="button" class="chip" data-jump="ls-${i}">${esc(a.t.replace(/\*\*/g, '').replace(/\s*\(.*\)\s*$/, ''))}</button>`).join('')}${t.merke && t.merke.length ? '<button type="button" class="chip" data-jump="ls-merke">Merke</button>' : ''}${t.fallen && t.fallen.length ? '<button type="button" class="chip" data-jump="ls-fallen">Prüfungsfallen</button>' : ''}${t.abw && t.abw.length ? '<button type="button" class="chip" data-jump="ls-abw">Abweichungen im Lehrbuch</button>' : ''}</div></details><button type="button" class="btn primary sm" data-jump="ls-ueben">Üben ↓</button></nav>` : ''}
      ${t ? `${t.kurz ? `<section class="panel lkurz"><p>${rt(t.kurz)}</p></section>` : ''}
        ${(t.abschnitte || []).map((a, i) => lernAbschnitt(a, i)).join('')}
        ${t.merke && t.merke.length ? `<section class="panel lmerke" id="ls-merke"><h2 class="sh">Merke</h2><ul class="teach">${t.merke.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
        ${t.fallen && t.fallen.length ? `<section class="panel lfallen" id="ls-fallen"><h2 class="sh">Prüfungsfallen</h2><ul class="teach">${t.fallen.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
        ${t.abw && t.abw.length ? abwHTML(t.abw) : ''}
        ${t.quellen && t.quellen.length ? `<p class="note">Quellen: ${t.quellen.map(q => esc(srcShow(q))).join(' · ')}. Bei Abweichungen gilt die SAA/BPR 2025.</p>` : ''}`
      : `<section class="panel"><p><b>Zu diesem Unterthema gibt es noch keine Lernseite.</b> Unten findest du alles, was die App zum Thema schon hat: Quiz, Karteikarten und passende Inhalte.</p></section>`}
      <section class="panel" id="ls-ueben"><h2 class="sh">Üben</h2><div class="row">${m.q ? `<a class="btn primary" href="#/lernen/quiz/${sub}/10">Quiz · ${Math.min(10, m.q)} von ${m.q} Fragen</a>` : ''}${m.c ? `<a class="btn" href="#/lernen/karten/${sub}">Karteikarten zum Thema (${m.c})</a>` : ''}${!m.q && !m.c ? '<span class="note">Noch keine Fragen oder Karten.</span>' : ''}</div>${m.a ? `<p class="note tfnow"><span>Stand:</span> ${subStufe(sub, m)}<span>${m.k} von ${m.n} Fragen und Karten zuletzt richtig</span></p>` : ''}</section>
      ${links.length ? `<section class="panel"><h2 class="sh">Passt dazu in der App</h2>${linkGroups(links).map(([g, ls]) => `<div class="lgrp"><h3 class="lgh">${g}</h3><div class="chips llinks">${ls.map(([l, h]) => `<a class="chip" href="${h}">${esc(l.replace(/^(Fall|Megacode|Score): /, ''))}</a>`).join('')}</div></div>`).join('')}</section>` : ''}
      <div class="row lsend" id="lsend"></div>
      <nav class="row lsnav" aria-label="Unterthemen">${prev ? `<a class="btn ghost" href="#/lernen/thema/${prev[0]}">← ${esc(prev[1])}</a>` : ''}${next ? `<a class="btn primary lsnext" href="#/lernen/thema/${next[0]}">Weiter: ${esc(next[1])} →</a>` : ''}</nav>`;
    fitTables();
    // Kritik 12, F37: wer bis ans Ende der Lernseite kommt, hat sie gelesen – automatisch markiert, mit „Als ungelesen markieren“
    let undone = false; const cl = [];
    const drawEnd = () => { const on = seen(sub);
      $('#lsend').innerHTML = on ? `<span class="lseen">✓ Gelesen</span><button type="button" class="btn ghost sm" id="seen">Als ungelesen markieren</button>` : `<button type="button" class="btn" id="seen">Als gelesen markieren</button>`;
      $('#seen').onclick = () => { if (seen(sub)) { delete P.lernSeen[sub]; undone = true; } else P.lernSeen[sub] = Date.now(); save(); drawEnd(); }; };
    drawEnd();
    if (t && !seen(sub) && window.IntersectionObserver) { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting || undone || seen(sub)) return; P.lernSeen[sub] = Date.now(); save(); drawEnd(); io.disconnect(); }, { threshold: 1 });
      setTimeout(() => { if ($('#lsend')) io.observe($('#lsend')); }, 800); cl.push(() => io.disconnect()); }
    // Sprung-Chips (Impeccable Kritik 2, F7): Abschnitt ansteuern, ohne die Hash-Route zu ändern
    $$('.ljump [data-jump]').forEach(b => b.onclick = () => { const el = document.getElementById(b.dataset.jump); if (el) el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    // Sprung aus der Wissen-Suche: kurz warten (Seite kann neu gezeichnet werden), nur scrollen, wenn der Abschnitt nicht schon oben ist
    if (jump) { const h = location.hash; [30, 300].forEach(ms => setTimeout(() => { if (location.hash !== h) return; const el = document.getElementById(jump); if (!el) return; const tp = el.getBoundingClientRect().top; if (tp < 0 || tp > innerHeight * 0.4) el.scrollIntoView({ block: 'start' }); }, ms)); }
    lsBar(cl);
    ET.setCleanup(() => cl.forEach(f => f()));
  });
  // Kritik 14, F8: lange Lernseiten (tf6-tox ~9.000 px) – sobald die Sprungleiste oben aus dem Bild ist, steht unter dem Kopf
  // eine schmale Leiste „Inhalt ▾ · Abschnitt n/N · Titel“; „Inhalt“ öffnet dieselben Sprung-Chips plus „Seitenanfang“ und „Üben“.
  function lsBar(cl) {
    const lj = $('.ljump'), chips = $('.ljump .ljchips'); if (!lj || !chips) return;
    const secs = $$('#app .panel.lab, #app .panel.lmerke, #app .panel.lfallen, #app .panel.labw, #ls-ueben'), nAb = $$('#app .panel.lab').length;
    lj.insertAdjacentHTML('afterend', `<nav class="lsbar" id="lsbar" aria-label="Abschnitte dieser Seite" hidden><div class="lsbarin"><button type="button" class="lsbtn" aria-expanded="false" aria-controls="lsdrop">Inhalt</button><span class="lspos"></span></div><div class="lsdrop" id="lsdrop" hidden><div class="ljchips"><button type="button" class="chip" data-jump="top">↑ Seitenanfang</button>${chips.innerHTML}${$('#ls-ueben') ? '<button type="button" class="chip" data-jump="ls-ueben">Üben</button>' : ''}</div></div></nav>`);
    const bar = $('#lsbar'), pos = bar.querySelector('.lspos'), btn = bar.querySelector('.lsbtn'), drop = $('#lsdrop'), main = $('main') || $('#app');
    const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const close = () => { drop.hidden = true; bar.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    let raf = 0;
    const upd = () => { raf = 0; if (!bar.isConnected) return;
      const hb = ($('.top') || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom, on = lj.getBoundingClientRect().bottom < hb;
      if (bar.hidden === on) { bar.hidden = !on; if (!on) close(); }
      if (!on) return;
      bar.style.setProperty('--lsw', main.getBoundingClientRect().width + 'px');
      const line = hb + bar.offsetHeight + 24; let k = -1;
      secs.forEach((x, j) => { if (x.getBoundingClientRect().top <= line) k = j; });
      const cur = secs[k], h = cur && cur.querySelector('h2'), t = h ? h.textContent.trim() : '';
      const lab = !cur ? '' : cur.classList.contains('lab') ? `Abschnitt ${k + 1}/${nAb} · ${t}` : t;
      if (pos.textContent !== lab) { pos.textContent = lab; drop.querySelectorAll('[data-jump]').forEach(b => b.dataset.jump === (cur && cur.id) ? b.setAttribute('aria-current', 'location') : b.removeAttribute('aria-current')); } };
    const onS = () => { if (!raf) raf = requestAnimationFrame(upd); };
    btn.onclick = () => { const o = drop.hidden; drop.hidden = !o; bar.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); };
    bar.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { close();
      if (b.dataset.jump === 'top') { scrollTo({ top: 0, behavior: motion() }); const f = lj.querySelector('summary, button'); if (f) f.focus({ preventScroll: true }); return; }
      const el = document.getElementById(b.dataset.jump); if (el) el.scrollIntoView({ block: 'start', behavior: motion() }); });
    const out = (e) => { if (!drop.hidden && !bar.contains(e.target)) close(); };
    const key = (e) => { if (e.key === 'Escape' && !drop.hidden) { close(); btn.focus(); } };
    addEventListener('scroll', onS, { passive: true }); addEventListener('resize', onS);
    document.addEventListener('click', out); document.addEventListener('keydown', key);
    cl.push(() => { removeEventListener('scroll', onS); removeEventListener('resize', onS); document.removeEventListener('click', out); document.removeEventListener('keydown', key); if (raf) cancelAnimationFrame(raf); });
    upd();
  }

  route(/^\/lernen\/quiz\/([\w-]+)(?:\/(\d+))?$/, (scope, cnt) => {
    const n = Math.min(+(cnt || 10), 50);
    // Zwischenstand (Kritik 19, F5): je Frage die Reihenfolge r der Antworten; erzeugte Fragen (gen) mit ihren Antworten. Passt der Inhalt nach einem Update nicht mehr, beginnt das Quiz neu
    const key = `lernen/quiz/${scope}/${n}`, alt = ET.runde.get(key), hier = (x) => (x.subs || []).find(s => inScope(scope)({ sub: s })) || x.sub,   // Frage mehrerer Unterthemen: das im gewählten Bereich
      misch = (x, g, r) => ({ ...x, sub: hier(x), r, o: r.map(i => g.o[i]), k: r.map((i, j) => g.k.includes(i) ? j : -1).filter(j => j >= 0) });
    const altP = alt && alt.p.map(y => { const x = QUIZ.find(q => q.id === y.id); return !x || !!x.gen !== !!y.o ? null : x.gen ? { ...x, o: y.o, k: y.k } : y.r.length === x.o.length ? misch(x, x, y.r) : null; }), da = altP && altP.every(Boolean) ? alt : null;
    const pool = da ? altP : prio(QUIZ.filter(inScope(scope))).slice(0, n).map(x => { const g = x.gen ? x.gen() : x; return misch(x, g, shuffle(g.o.map((_, i) => i))); });
    if (!pool.length) { location.hash = '#/themenfelder'; return; }
    let i = da ? da.i : 0, right = da ? da.right : 0; const wrongs = da ? da.w.map((j, n) => { pool[j].own = (da.own || [])[n]; return pool[j]; }) : [], ab = da ? i : -1;
    const merken = () => ET.runde.set(key, { i: i + 1, right, w: wrongs.map(x => pool.indexOf(x)), own: wrongs.map(x => x.own), p: pool.map(x => x.gen ? { id: x.id, o: x.o, k: x.k } : { id: x.id, r: x.r }),
      t: 'Quiz: ' + scopeName(scope), d: i + 1 < pool.length ? `Frage ${i + 2} von ${pool.length}` : 'Alle Fragen beantwortet, Auswertung ansehen', ic: '🎓' });
    if (ET.drillKeys) ET.drillKeys('.mco', '#nq, #chk');   // Kritik 9, F20
    // Kritik 10, F23: Quiz zu einem Unterthema führt zurück zu dessen Lernseite (Name = deren Überschrift)
    const back = SUBS[scope] ? `<a class="btn ghost sm" href="#/lernen/thema/${scope}">← ${esc(SUBS[scope].name)}</a>`
      : ET.navTab && ET.navTab() === 'training' ? '<a class="btn ghost sm" href="#/training">← Training</a>' : zurueckBtn();   // Kritik 9, F3
    // Kritik 14, F18: Thema nicht dreimal – Eyebrow nur, wenn das Quiz mehrere Unterthemen mischt (im Themenfeld ohne TF-Namen)
    const show = () => {
      if (i >= pool.length) return end();
      const x = pool[i], sel = new Set();
      app().innerHTML = `<div class="pagehead">${back}<h1>Quiz: ${esc(scopeName(scope))}</h1><p>Frage ${i + 1} von ${pool.length} · <span id="qright">${right} richtig</span></p></div>
        <div class="qprog"><i style="width:${i / pool.length * 100}%"></i></div>${i === ab ? ET.runde.hinweis(`Du machst bei Frage ${i + 1} weiter.`) : ''}
        <section class="panel quiz">${SUBS[scope] ? '' : `<p class="eyebrow">${esc((SUBS[x.sub].tf.id === scope ? '' : SUBS[x.sub].tf.n + ' · ') + SUBS[x.sub].name)}</p>`}<h2 class="qq">${esc(x.q)}</h2><p class="note">Eine oder mehrere Antworten sind richtig.</p>
          <div class="mc">${x.o.map((o, j) => `<button type="button" class="mco" data-j="${j}" aria-pressed="false"><span class="box"></span><span>${esc(o)}</span></button>`).join('')}</div>
          <div class="row"><button class="btn primary" id="chk" disabled>Prüfen</button></div><div id="fb" role="status" aria-live="polite"></div>
          <p class="hint kbdh">Tastatur: <kbd>1</kbd>–<kbd>${x.o.length}</kbd> Antwort wählen · <kbd>Enter</kbd> Prüfen / Weiter</p></section>`;
      if ($('#rneu')) $('#rneu').onclick = () => { ET.runde.del(key); render(); };
      const qp = $('.quiz'); if (i && i !== ab && qp.getBoundingClientRect().top < 70) qp.scrollIntoView({ block: 'start' });   // Kritik 10, F25: Thema der neuen Frage nicht unter dem Kopf
      $$('.mco').forEach(b => b.onclick = () => { if (b.disabled) return; const j = +b.dataset.j; sel.has(j) ? sel.delete(j) : sel.add(j); b.classList.toggle('on', sel.has(j)); b.setAttribute('aria-pressed', sel.has(j)); $('#chk').disabled = !sel.size; });
      $('#chk').onclick = () => {
        const ok = x.k.length === sel.size && x.k.every(j => sel.has(j));
        $$('.mco').forEach(b => { const j = +b.dataset.j, c = x.k.includes(j), s = sel.has(j); b.disabled = true; b.classList.add(c && s ? 'right' : c ? 'missed' : s ? 'wrong' : 'neutral'); });
        record(x.id, ok); if (ok) { right++; $('#qright').textContent = right + ' richtig'; } else { x.own = [...sel]; wrongs.push(x); gapAdd('q:' + x.id, { src: 'Quiz: ' + SUBS[x.sub].name, top: SUBS[x.sub].name, front: x.q, back: okList(x.o, x.k) + (x.e ? `<p>${esc(x.e)}</p>` : '') }); }
        merken(); $('#chk').hidden = true;
        $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><h3>${ok ? 'Richtig!' : 'Nicht ganz – richtig ist:'}</h3>${ok ? '' : okList(x.o, x.k)}${x.e ? `<p>${esc(x.e)}</p>` : ''}<p class="note">Quelle: ${esc(srcShow(x.src))}${ok ? '' : ' · in die Wissenslücke aufgenommen'}</p><button class="btn primary" id="nq">${i + 1 >= pool.length ? 'Auswertung' : 'Nächste Frage'}</button></div>`;
        $('#nq').onclick = () => { i++; show(); }; ET.softFocus($('#nq'), $('#fb h3'));
      };
    };
    const end = () => {
      ET.runde.del(key); const pct = Math.round(right / pool.length * 100);
      app().innerHTML = `<div class="pagehead">${back}<h1>Quiz-Ergebnis</h1><p>${esc(scopeName(scope))}</p></div>
        <section class="panel center"><div class="score">${right}<small> / ${pool.length} richtig</small></div><div class="meter"><i class="${pct >= 80 ? 'good' : pct >= 60 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
        <p>${pct >= 90 ? 'Sehr gut!' : pct >= 70 ? 'Gut, an den Lücken weiterarbeiten.' : 'Wiederholen lohnt sich.'}</p>
        <div class="row center"><a class="btn primary" href="#/lernen/quiz/${scope}/${pool.length}" id="again">Neues Quiz</a>${wrongs.length ? `<a class="btn" href="#/luecken/lernen">Wissenslücke lernen</a>` : ''}<a class="btn ghost" href="#/themenfelder">Übersicht</a></div></section>
        ${wrongs.length ? `<section class="panel qfalsch"><h2 class="sh">Falsch beantwortet (${wrongs.length})</h2><ul class="teach">${wrongs.map(x => `<li><b>${esc(x.q)}</b>${x.own ? `<br>Deine Antwort: ${x.own.map(j => esc(x.o[j])).join(' · ')}` : ''}<br>Richtig: ${x.k.map(j => esc(x.o[j])).join(' · ')}${THEMEN[x.sub] && !SUBS[scope] ? `<br><a class="qfl" href="#/lernen/thema/${x.sub}">Nachlesen: ${esc(SUBS[x.sub].name)}</a>` : ''}</li>`).join('')}</ul></section>` : ''}`;
      $('#again').onclick = (e) => { e.preventDefault(); render(); };
    };
    show();
  });

  // Karteikarten eines Themenfelds / Unterthemas: fällige + neue Karten aus dem gemeinsamen FSRS-Speicher (js/karten.js)
  route(/^\/lernen\/karten\/([\w-]+)$/, (scope) => ET.study({ filter: (x) => !!x.sub && inScope(scope)(x), title: 'Karteikarten: ' + scopeName(scope), backHref: SUBS[scope] ? '#/lernen/thema/' + scope : zurueck()[0], backLabel: SUBS[scope] ? SUBS[scope].name : zurueck()[1] }));

  updateGapBadge();

  Object.assign(ET, { wissenIndex, THEMEN, subLinks, resolveLink, L, SUBS, QUIZ, LCARDS, srcName, okList, clean, pickN, ALGO_SUB, rhyKeys, CASE_SUB, CASE_SUB_ID, caseSub, inScope, scopeName, stat, known, record, prio, mastery, tfStand, tfStufen, tfHow, STUFEN });
})(window.ET);
