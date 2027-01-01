/* EinsatzTrainer – EKG-Trainer und Rhythmus-Lexikon */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, rnd, pick, shuffle, app, EKG, P, save, route, bindZoom, gapAdd } = ET;
  // ======================= EKG-Trainer =======================
  const MODES = {
    rhythm: { t: 'Rhythmus erkennen', d: `Welcher Rhythmus ist das? ${Object.keys(EKG.INFO).length - 1} Rhythmen, 10 Streifen pro Runde.` },
    shock: { t: 'Schockbar oder nicht?', d: 'Entscheide wie am Defi – auch feines Kammerflimmern, Torsade, P-Wellen-Asystolie und Schrittmacher.' },
    stemi: { t: 'STEMI lokalisieren', d: 'Wo liegt der Infarkt im 12-Kanal-EKG? Mit Hinterwand posterior und Perikarditis als Differenzialdiagnose.' },
    lex: { t: 'Lexikon', d: 'Alle Rhythmen nach Gruppen, 12-Kanal-Bilder, systematische Befundung und EKG-Diagnosen.' }
  };
  const ROUND = 10;
  let Q = null;
  route(/^\/ekg$/, () => {
    // Kritik 9, F5/F18: gleiche Zeilen wie in den Hubs; Lexikon getrennt unter „Nachschlagen“; kein Beispiel-Streifen als Deko
    const best = (k) => ET.runde.get('ekg/' + k) ? `Angefangen: ${ET.runde.get('ekg/' + k).d}` : P.ekg[k] != null ? `Bestwert ${P.ekg[k]}/${ROUND}` : 'noch nicht gespielt';
    const IC = { rhythm: '💓', shock: '⚡', stemi: '📈' };
    app().innerHTML = `<div class="pagehead"><h1>EKG-Trainer</h1><p>Die Streifen werden jedes Mal neu erzeugt – du lernst die Kriterien, nicht die Bilder. 10 Fragen pro Runde.</p></div>
    ${ET.hubGroup('Üben', ['rhythm', 'shock', 'stemi'].map(k => ['#/ekg/' + k, IC[k], MODES[k].t, `${MODES[k].d.replace(/\.$/, '')} · ${best(k)}`]))}
    ${ET.hubGroup('Nachschlagen', [['#/ekg/lex', '📖', 'Rhythmus-Lexikon', MODES.lex.d]])}`;
  });
  // Kritik 21, F11: jedes Bild im Lexikon hat eine Adresse (#/ekg/lex/vf, /12-inferior, /dx-4) und steht im Index der Wissen-Suche.
  // syn = Kürzel und Zweitnamen, die nicht im Titel stehen; EKG-Diagnosen, die es schon als Rhythmusstreifen oder 12-Kanal-Bild gibt, nur einmal
  const LEX_SYN = { afib: 'VHF AF', afibslow: 'VHF BAA', svt: 'AVNRT Schmalkomplextachykardie', wpw: 'Delta-Welle Wolff-Parkinson-White', vt: 'VT pVT Kammertachykardie Breitkomplextachykardie', vf: 'VF KF', vffine: 'VF', asys: 'Nulllinie', pasys: 'Nulllinie', torsade: 'Spitzenumkehrtachykardie', sves: 'Supraventrikuläre Extrasystole Extrasystolen', ves: 'Ventrikuläre Extrasystole Extrasystolen', bbb: 'Rechtsschenkelblock Linksschenkelblock RSB LSB', pace: 'Schrittmacher Schrittmacher-EKG Pacer', lqt: 'QT-Verlängerung', avb2w: 'Mobitz 1', avb2m: 'Mobitz 2' };
  const LEX_DOPPELT = /^(AV-Block|Hyperkali|Hypokali|WPW|Long-QT|Perikarditis|ST-Hebungsinfarkt)/;
  const lexEintraege = () => {
    const R = EKG.RHYTHMS, I = EKG.INFO, out = [];
    (EKG.GROUPS || []).forEach(g => g[1].filter(k => I[k] && k !== 'stemi').forEach(k => out.push({ id: k, name: R[k].name, sub: g[0].split(':')[0] + (I[k].shock ? ' · schockbar' : ''), syn: LEX_SYN[k] || '', text: [I[k].f, I[k].r, I[k].p, I[k].pq, I[k].qrs, I[k].merke].join(' ') })));
    Object.entries(EKG.INFARCT).filter(([k]) => k !== 'normal').forEach(([k, v]) => out.push({ id: '12-' + k, name: (k === 'perikard' ? '' : 'STEMI: ') + v.name, sub: '12-Kanal-EKG', syn: k === 'perikard' ? '' : 'Infarkt Herzinfarkt', text: stemiText(k) || '' }));
    EKG_DX.forEach(([t, c, m], i) => { if (!LEX_DOPPELT.test(t)) out.push({ id: 'dx-' + i, name: t, sub: 'EKG-Diagnose', syn: '', text: c + ' ' + m }); });
    return out;
  };
  ET.ekgLex = lexEintraege;
  route(/^\/ekg\/lex(?:\/([\w-]+))?$/, (ziel) => {
    const R = EKG.RHYTHMS, I = EKG.INFO;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/ekg">← EKG-Trainer</a><h1>Rhythmus-Lexikon</h1></div>
    <nav class="chips lexnav" aria-label="Abschnitte im Lexikon">${(EKG.GROUPS || []).map((g, i) => `<button type="button" class="chip" data-lx="lx${i}">${esc(g[0])}</button>`).join('')}<button type="button" class="chip" data-lx="lx12">12-Kanal</button><button type="button" class="chip" data-lx="lxbef">Befundung</button><button type="button" class="chip" data-lx="lxdx">EKG-Diagnosen</button></nav>
    ${(EKG.GROUPS || []).map((g, i) => `<h2 class="lexh" id="lx${i}">${esc(g[0])}</h2><div class="lex">${g[1].filter(k => I[k] && k !== 'stemi').map(k => `<section class="panel" id="ek-${k}"><h3>${esc(R[k].name)} ${I[k].shock ? '<span class="tag bad">schockbar</span>' : ''}</h3><div class="strip zoomable" tabindex="0">${EKG.stripSVG(k)}</div>${crit(k)}</section>`).join('')}</div>`).join('')}
    <h2 class="lexh" id="lx12">12-Kanal-EKG: Infarkte und Differenzialdiagnose</h2>
    <p class="note"><b>Merke:</b> Das 12-Kanal-EKG läuft hier mit <b>50 mm/s</b> (Standard in Deutschland): 1 mm = 0,02 s, HF = 600 / große Kästchen zwischen zwei R-Zacken. Monitor- und Rhythmusstreifen laufen mit 25 mm/s: 1 mm = 0,04 s, HF = 300 / große Kästchen. Erst die Geschwindigkeit ablesen, dann messen.</p>
    <div class="lex">
    ${Object.entries(EKG.INFARCT).filter(([k]) => k !== 'normal').map(([k, v]) => `<section class="panel" id="ek-12-${k}"><h3>${k === 'perikard' ? '' : 'STEMI: '}${esc(v.name)}</h3><div class="strip zoomable" tabindex="0">${EKG.twelveSVG(k)}</div><p class="note">${esc(stemiText(k))}</p></section>`).join('')}</div>
    <h2 class="lexh" id="lxbef">EKG systematisch befunden</h2>
    <section class="panel"><ol class="teach">${EKG_BEFUND.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="note">Nach „Die 50 wichtigsten Fälle EKG“ (Checkliste für die EKG-Auswertung). Normwerte: PQ 0,12–0,20 s, QRS &lt; 0,12 s, HF 60–100/min.</p></section>
    <h2 class="lexh" id="lxdx">EKG-Diagnosen aus dem 12-Kanal-EKG</h2>
    <div class="lex">${EKG_DX.map(([t, c, m], i) => `<section class="panel" id="ek-dx-${i}"><h3>${esc(t)}</h3><dl class="facts"><dt>Kriterien</dt><dd>${esc(c)}</dd><dt>Merke</dt><dd class="hl">${esc(m)}</dd></dl></section>`).join('')}</div>
    <p class="note">Quelle der Kriterien: „Die 50 wichtigsten Fälle EKG“ (Elsevier) und SAA/BPR 2025. Die Streifen werden von der App erzeugt (Schemabilder, keine Originalaufnahmen).</p>`;
    bindZoom(app());
    $$('[data-lx]').forEach(b => b.onclick = () => { const el = document.getElementById(b.dataset.lx); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    // Direktlink: Bild markieren, hinscrollen und die Überschrift fokussieren (zweimal, die Seite kann beim Start neu gezeichnet werden); „Zurück“ behält die Scrollposition
    const el = ziel && document.getElementById('ek-' + ziel);
    if (el) { el.classList.add('lexhit'); const h = location.hash, kopf = el.querySelector('h3'); kopf.setAttribute('tabindex', '-1');
      [30, 300].forEach(ms => setTimeout(() => { if (location.hash !== h || !el.isConnected) return; const tp = el.getBoundingClientRect().top; if (tp < 0 || tp > innerHeight * 0.4) el.scrollIntoView({ block: 'start' });
        const a = document.activeElement; if (!a || a === document.body || a.tagName === 'H1') kopf.focus({ preventScroll: true }); }, ms)); }
  });
  const crit = (k) => { const i = EKG.INFO[k]; return `<dl class="facts"><dt>Frequenz</dt><dd>${esc(i.f)}</dd><dt>Rhythmus</dt><dd>${esc(i.r)}</dd><dt>P-Wellen</dt><dd>${esc(i.p)}</dd><dt>PQ</dt><dd>${esc(i.pq)}</dd><dt>QRS</dt><dd>${esc(i.qrs)}</dd><dt>Merke</dt><dd class="hl">${esc(i.merke)}</dd></dl>`; };
  const EKG_BEFUND = [
    'Rhythmus: Sinusrhythmus? Vor jedem QRS eine P-Welle, nach jeder P-Welle ein QRS? RR-Abstände regelmäßig?',
    'Frequenz: bei 25 mm/s (Monitor-/Rhythmusstreifen) 300 / Anzahl der großen Kästchen zwischen zwei R-Zacken, bei 50 mm/s (12-Kanal-EKG in Deutschland) 600 / Anzahl der großen Kästchen. Normal 60–100/min.',
    'Lagetyp: größtes R in I → Linkstyp, in II → Indifferenztyp, in III → Rechtstyp. QRS in II negativ → überdrehter Linkstyp, aVR positiv → überdrehter Rechtstyp.',
    'Zeiten: PQ 0,12–0,20 s, QRS < 0,12 s, QT frequenzabhängig (Normbereich 90–110 % des Sollwerts).',
    'Erregungsausbreitung: R-Progression in V1–V6, R/S-Umschlag meist V3/V4, pathologische Q-Zacken?',
    'Erregungsrückbildung: ST-Hebungen / -Senkungen, T-Negativierungen, U-Wellen.',
    'Befund immer mit Klinik und Vor-EKG vergleichen. Nie nur dem EKG-Computer vertrauen.'
  ];
  const EKG_DX = [
    ['AV-Block I°', 'PQ-Zeit > 0,20 s, jede P-Welle wird übergeleitet.', 'Meist AV-Knoten. Ursachen: Vagotonie (Sportler), Medikamente (Betablocker, Digitalis), Ischämie.'],
    ['AV-Block II° Mobitz (2:1)', 'Konstante PQ-Zeit, jede 2. P-Welle ohne QRS.', 'Gefahr des Übergangs in AV-Block III°. Atropin oft unwirksam: Pacing-Bereitschaft.'],
    ['AV-Block III°', 'P-Wellen und QRS ohne Beziehung, Ersatzrhythmus (oft breit, 20–40/min).', 'Adams-Stokes-Anfälle möglich. Bei Hinterwandinfarkt häufig (RCA versorgt AV-Knoten).'],
    ['Linksanteriorer Hemiblock', 'Überdrehter Linkstyp, QRS nicht oder kaum verbreitert.', 'Häufig bei KHK oder Hypertonie. Allein meist ohne Akutbedeutung.'],
    ['Rechtsschenkelblock', 'QRS ≥ 0,12 s, rSR′ („M-Form“) in V1, breites S in I und V6.', 'Inkomplett bei QRS 0,10–0,12 s. Neu bei Dyspnoe: an Lungenembolie denken.'],
    ['Linksschenkelblock', 'QRS ≥ 0,12 s, breites, plumpes R in I, aVL, V5, V6, tiefes S in V1.', 'Neuer LSB mit Ischämiesymptomatik: wie STEMI behandeln. ST-Strecke im LSB kaum beurteilbar.'],
    ['Linksventrikuläre Hypertrophie', 'Sokolow-Lyon-Index: S in V1 + R in V5/V6 > 3,5 mV, oft ST-Senkung in V5/V6.', 'Wenig sensitiv. Ursachen: arterielle Hypertonie, Aortenstenose.'],
    ['Rechtsherzbelastung (z. B. LAE)', 'SI/QIII-Typ, (in)kompletter RSB, T-Negativierungen V1–V3, Sinustachykardie.', 'Wenig spezifisch: Fehlen schließt eine Lungenembolie nicht aus.'],
    ['Hyperkaliämie', 'Hohe, spitze T-Wellen, später P-Verlust, QRS-Verbreiterung, Sinuswellenmuster.', 'Lebensgefahr: Bradykardie, Kammerflimmern, Asystolie. Dialysepatienten!'],
    ['Hypokaliämie', 'Flache T-Wellen, U-Wellen, T-U-Verschmelzung, ST-Senkung.', 'Ursachen: Erbrechen, Durchfall, Diuretika. Gefahr ventrikulärer Rhythmusstörungen.'],
    ['WPW-Syndrom', 'PQ < 0,12 s, Delta-Welle, QRS verbreitert.', 'Bei Vorhofflimmern schnelle Überleitung über die Bahn möglich → Kammerflimmern.'],
    ['Long-QT-Syndrom', 'QT-Zeit > 110 % des frequenzabhängigen Normwerts (z. B. 600 ms bei HF 59).', 'Torsade de pointes, Synkope, plötzlicher Herztod. Auslöser: Medikamente, Elektrolyte.'],
    ['Perikarditis', 'Konkave ST-Hebungen in fast allen Ableitungen, keine Spiegelbilder, evtl. PQ-Senkung.', 'Schmerz atem- und lageabhängig, besser im Vornüberbeugen.'],
    ['Perikarderguss', 'Niedervoltage (Extremitäten ≤ 0,5 mV, Brustwand ≤ 0,7 mV), Tachykardie, evtl. elektrischer Alternans.', 'Tamponade: obstruktiver Schock (Beck-Trias), HITS. Perikardpunktion durch den Arzt.'],
    ['ST-Hebungsinfarkt (STEMI)', 'ST-Hebung ≥ 0,1 mV in 2 benachbarten Ableitungen (V2–V3: ≥ 0,15–0,25 mV) mit Spiegelbild.', '12-Kanal-EKG < 10 min, PCI-Klinik voranmelden. Inferior: V2R–V4R, V2–V4-Senkung: V7–V9.'],
    ['Digitalis-Wirkung', 'Muldenförmige ST-Senkungen, oft bei Vorhofflimmern.', 'Kein Infarktzeichen. Überdosierung: Bradykardie, AV-Blockierungen, Übelkeit, Farbsehstörungen.']
  ];
  const stemiText = (k) => ({
    inferior: 'ST-Hebungen in II, III, aVF. Spiegelbild in I und aVL. Meist rechte Koronararterie (RCA). An Rechtsherzbeteiligung denken.',
    anterior: 'ST-Hebungen in V1–V4. Meist Ramus interventricularis anterior (RIVA/LAD). Großes Infarktareal, Gefahr von Pumpversagen.',
    lateral: 'ST-Hebungen in I, aVL, V5, V6. Meist Ramus circumflexus (RCX) oder Diagonalast.',
    anterolateral: 'ST-Hebungen in V2–V6, I und aVL. Proximaler Verschluss der LAD möglich: sehr großes Areal.',
    posterior: 'Nur ST-Senkungen in V2–V4 (Spiegelbild): V7–V9 ableiten! ST-Hebung ≥ 0,05 mV in V7–V9 beweist den posterioren STEMI.',
    perikard: 'Konkave ST-Hebungen in fast allen Ableitungen, ohne spiegelbildliche Senkungen (nur aVR gesenkt), evtl. PQ-Senkung. Atem- und lageabhängiger Schmerz. Kein STEMI.'
  }[k] || '');

  route(/^\/ekg\/(rhythm|shock|stemi)$/, (mode) => { const a = ET.runde.get('ekg/' + mode); Q = { mode, n: a ? a.n : 0, ok: a ? a.ok : 0, f: a && a.f || [], ab: a ? a.n : -1, cur: null, answered: false };   // Zwischenstand (Kritik 19, F5)
    if (ET.drillKeys) ET.drillKeys('.ans', '#nq'); nextQ(); });
  function nextQ() {
    const m = Q.mode, R = EKG.RHYTHMS;
    if (Q.n >= ROUND) return roundEnd();
    Q.n++; Q.answered = false;
    if (m === 'rhythm') { const keys = Object.keys(EKG.INFO).filter(k => k !== 'stemi'); const key = pick(keys); const grp = ((EKG.GROUPS || []).find(g => g[1].includes(key)) || ['', []])[1].filter(k => k !== key && k !== 'stemi'); const near = shuffle(grp).slice(0, 2); const rest = shuffle(keys.filter(k => k !== key && !near.includes(k))).slice(0, 3 - near.length); Q.cur = { key, svg: EKG.stripSVG(key), opts: shuffle([key, ...near, ...rest]), label: k => R[k].name }; }
    if (m === 'shock') { const keys = ['vf', 'vt', 'vffine', 'vflat', 'torsade', 'vf', 'vt', 'asys', 'pasys', 'idio', 'sinus', 'brady', 'avb3', 'afib', 'tachy', 'svt', 'bigem', 'pace', 'junct', 'bbb', 'afibslow', 'flutter']; const key = pick(keys); Q.cur = { key, svg: EKG.stripSVG(key), opts: ['ja', 'nein'], ans: EKG.INFO[key].shock ? 'ja' : 'nein', label: k => k === 'ja' ? 'Schockbar' : 'Nicht schockbar' }; }
    if (m === 'stemi') { const keys = Object.keys(EKG.INFARCT); const key = pick(keys); Q.cur = { key, svg: EKG.twelveSVG(key, Math.round(rnd(62, 92))), opts: shuffle(keys), label: k => EKG.INFARCT[k].wahl || EKG.INFARCT[k].name, twelve: true }; }
    drawQ();
  }
  // Kritik 9, F11: schmale Bildschirme – 6-s-Streifen als zwei Zeilen à 3 s (gleiche Rasterproportion, doppelt so hoch)
  const narrow = () => window.matchMedia && matchMedia('(max-width:599px)').matches;
  function splitSVG(svg) {
    const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg); if (!m) return svg;
    const w = +m[1], h = +m[2], half = w / 2;
    const a = svg.replace(m[0], `viewBox="0 0 ${half} ${h}"`);
    const b = svg.replace(m[0], `viewBox="${half} 0 ${half} ${h}"`).replace(/id="([^"]+)"/g, 'id="$1z"').replace(/url\(#([^)]+)\)/g, 'url(#$1z)').replace(/role="img"[^>]*?aria-label="[^"]*"/, 'aria-hidden="true"');
    return a + b + `<template class="zfull">${svg}</template>`;
  }
  function drawQ() {
    const c = Q.cur, m = MODES[Q.mode];
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/ekg">← EKG-Trainer</a><h1>${m.t}</h1><p>Frage ${Q.n} von ${ROUND} · ${Q.ok} richtig</p></div>
    <div class="qprog"><i style="width:${(Q.n - 1) / ROUND * 100}%"></i></div>${Q.n - 1 === Q.ab ? ET.runde.hinweis(`Du machst bei Frage ${Q.n} weiter.`) : ''}
    <section class="panel ekgq">${!c.twelve && narrow() ? `<div class="strip zoomable split" tabindex="0">${splitSVG(c.svg)}</div>` : `<div class="strip zoomable ${c.twelve ? 'tw' : ''}" tabindex="0">${c.svg}</div><p class="note">Antippen zum Vergrößern.</p>`}</section>
    <div class="answers">${c.opts.map(o => `<button class="ans" data-o="${o}">${esc(c.label(o))}</button>`).join('')}</div>
    <div id="fb" role="status" aria-live="polite"></div><p class="hint kbdh">Tastatur: <kbd>1</kbd>–<kbd>${c.opts.length}</kbd> Antwort · <kbd>Enter</kbd> nächste Frage</p>`;
    bindZoom(app()); if ($('#rneu')) $('#rneu').onclick = () => { ET.runde.del('ekg/' + Q.mode); Q = { mode: Q.mode, n: 0, ok: 0, f: [] }; nextQ(); };
    $$('.ans').forEach(b => b.onclick = () => answer(b.dataset.o));
  }
  // Kritik 20, F15: warum die gewählte Antwort nicht passt – Unterschiede aus den Kriterien (EKG.INFO), gleichbedeutende Angaben zählen als gleich
  const GLEICH = [['60–100/min', 'normal', 'meist normal'], ['vorhanden, vor jedem QRS', 'vorhanden', 'vor jedem QRS'], ['0,12–0,20 s', 'normal', 'normal, konstant', 'normal bis kurz'],
    ['schmal (< 0,12 s)', 'schmal', 'schmal (wie Normalschlag)'], ['breit (> 0,12 s)', 'breit (≥ 0,12 s)', 'breit (Kammerersatzrhythmus)'], ['keine', 'keine Komplexe', 'nicht bestimmbar', 'nicht sichtbar', 'nicht erkennbar', '–']];
  const TQ = { hyperk: 'hohe, spitze T-Wellen', hypok: 'flache T-Welle, deutliche U-Welle', lqt: 'QT-Zeit deutlich verlängert' };
  const gegen = (da, wahl) => { const a = EKG.INFO[da], b = EKG.INFO[wahl], gl = (x, y) => x === y || GLEICH.some(g => g.includes(x) && g.includes(y));
    return [['Frequenz', 'f'], ['Rhythmus', 'r'], ['P-Wellen', 'p'], ['PQ', 'pq'], ['QRS', 'qrs']].filter(([, k]) => !gl(a[k], b[k])).map(([n, k]) => [n, a[k], b[k]])
      .concat(TQ[da] || TQ[wahl] ? [['T-Welle / QT', TQ[da] || 'unauffällig', TQ[wahl] || 'unauffällig']] : []); };
  const klein = (svg) => `<div class="strip zoomable" tabindex="0">${ET.zoomCopy(svg)}</div>`;
  function warumNicht(o) {
    const c = Q.cur, R = EKG.RHYTHMS;
    if (Q.mode === 'shock') return `<div class="ekgw"><h3>Warum nicht „${esc(c.label(o))}“?</h3><p>${o === 'ja' ? `Geschockt werden nur Kammerflimmern (auch feines), Kammerflattern, Torsade de pointes und pulslose ventrikuläre Tachykardie. ${esc(R[c.key].name)} gehört nicht dazu.` : `${esc(R[c.key].name)} gehört zu den schockbaren Rhythmen: Kammerflimmern (auch feines), Kammerflattern, Torsade de pointes und pulslose ventrikuläre Tachykardie.`}</p></div>`;
    if (Q.mode === 'stemi') return `<div class="ekgw"><h3>Warum nicht „${esc(c.label(o))}“?</h3><p><b>Dann sähst du:</b> ${esc(stemiText(o) || 'Keine ST-Hebungen, keine spiegelbildlichen Senkungen.')}</p></div>`;
    return `<div class="ekgw"><h3>Warum nicht „${esc(R[o].name)}“?</h3><div class="ekgv"><div><p class="note">Dein Streifen</p>${klein(c.svg)}</div><div><p class="note">So sieht ${esc(R[o].name)} aus</p>${klein(EKG.stripSVG(o))}</div></div>
      <dl class="facts">${gegen(c.key, o).map(([n, a, b]) => `<dt>${n}</dt><dd><b>Hier:</b> ${esc(a)}<br><b>Deine Wahl:</b> ${esc(b)}</dd>`).join('')}</dl></div>`;
  }
  function answer(o) {
    if (Q.answered) return; Q.answered = true;
    const c = Q.cur, right = Q.mode === 'shock' ? c.ans : c.key, ok = o === right;
    if (ok) Q.ok++;
    else {
      const RR = EKG.RHYTHMS, mt = MODES[Q.mode].t, wahl = c.label(o); Q.f.push([c.key, o]);   // wahl: Kritik 22, F14 – macht die Einträge der Wissenslücke unterscheidbar
      if (Q.mode === 'stemi') gapAdd('ekg:s:' + c.key, { src: 'EKG-Trainer: ' + mt, top: mt, front: 'Welcher Infarkt ist das?', wahl, twelve: c.key, back: `<p><b>${esc(EKG.INFARCT[c.key].name)}</b></p><p>${esc(stemiText(c.key) || 'Keine ST-Hebungen, keine spiegelbildlichen Senkungen.')}</p>` });
      else if (Q.mode === 'shock') gapAdd('ekg:k:' + c.key, { src: 'EKG-Trainer: ' + mt, top: mt, front: 'Ist dieser Rhythmus schockbar?', wahl, ekg: c.key, back: `<p><b>${esc(RR[c.key].name)}: ${EKG.INFO[c.key].shock ? 'schockbar' : 'nicht schockbar'}</b></p>${crit(c.key)}` });
      else gapAdd('ekg:r:' + c.key, { src: 'EKG-Trainer: ' + mt, top: mt, front: 'Welcher Rhythmus ist das?', wahl, ekg: c.key, back: `<p><b>${esc(RR[c.key].name)}</b></p>${crit(c.key)}` });
    }
    ET.runde.set('ekg/' + Q.mode, { n: Q.n, ok: Q.ok, f: Q.f, t: 'EKG: ' + MODES[Q.mode].t, d: Q.n < ROUND ? `Frage ${Q.n + 1} von ${ROUND}` : 'Alle Fragen beantwortet, Auswertung ansehen', ic: '📈' });
    $$('.ans').forEach(b => { b.disabled = true; if (b.dataset.o === right) b.classList.add('right'); else if (b.dataset.o === o) b.classList.add('wrong'); });
    const R = EKG.RHYTHMS;
    const expl = Q.mode === 'stemi' ? `<p>${esc(EKG.INFARCT[c.key].name)}. ${esc(stemiText(c.key) || 'Keine ST-Hebungen, keine spiegelbildlichen Senkungen.')}</p>` : `<p><b>${esc(R[c.key].name)}</b></p>${crit(c.key)}`;
    $('#fb').innerHTML = `<section class="panel fb ${ok ? 'ok' : 'no'}"><h2 id="fbh">${ok ? 'Richtig!' : 'Leider falsch.'}</h2>${expl}${ok ? '' : warumNicht(o)}<button class="btn primary" id="nq" aria-describedby="fbh">${Q.n >= ROUND ? 'Auswertung' : 'Nächste Frage'}</button></section>`;
    bindZoom($('#fb')); $('#nq').onclick = nextQ; ET.softFocus($('#nq'), $('#fbh'));
  }
  // Kritik 22, F15: falsche Antworten der Runde wie im Quiz-Ergebnis – richtige Lösung, eigene Antwort, Link ins Lexikon
  const ART = { rhythm: 'r', shock: 'k', stemi: 's' };
  function falschHTML() {
    const nm = (k) => Q.mode === 'stemi' ? EKG.INFARCT[k].name : EKG.RHYTHMS[k].name, lx = (k) => Q.mode === 'stemi' ? (k === 'normal' ? '' : '12-' + k) : k;
    const sag = (o) => Q.mode === 'shock' ? (o === 'ja' ? 'schockbar' : 'nicht schockbar') : nm(o), g = new Map(); Q.f.forEach(([k, o]) => g.set(k, (g.get(k) || new Set()).add(o)));
    return g.size ? `<section class="panel qfalsch"><h2 class="sh">Falsch beantwortet (${Q.f.length})</h2><ul class="teach">${[...g].map(([k, os]) => `<li><b>${esc(nm(k))}${Q.mode === 'shock' ? `: ${EKG.INFO[k].shock ? 'schockbar' : 'nicht schockbar'}` : ''}</b><br>Deine Antwort: ${[...os].map(o => esc(sag(o))).join(' · ')}${((n) => n > 1 ? ` (${n}× falsch)` : '')(Q.f.filter(x => x[0] === k).length)}${lx(k) ? `<br><a class="qfl" href="#/ekg/lex/${lx(k)}">Im Lexikon nachsehen<span class="sr-only">: ${esc(nm(k))}</span></a>` : ''}</li>`).join('')}</ul></section>` : '';
  }
  function roundEnd() {
    const prev = P.ekg[Q.mode]; if (prev == null || Q.ok > prev) P.ekg[Q.mode] = Q.ok; ET.runde.del('ekg/' + Q.mode); ET.zaehle('ekg'); save();   // jede ganze Runde ist Lernaktivität, nicht nur ein neuer Bestwert
    const gn = Q.f.length && ET.gapEkgN ? ET.gapEkgN(ART[Q.mode]) : 0;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/ekg">← EKG-Trainer</a><h1>${MODES[Q.mode].t}: Ergebnis</h1></div>
    <section class="panel center"><div class="score">${Q.ok}<small> / ${ROUND}</small></div><div class="meter"><i class="${Q.ok >= 8 ? 'good' : Q.ok >= 6 ? 'warn' : 'bad'}" style="width:${Q.ok * 10}%"></i></div>
    <p>${Q.ok >= 9 ? 'Ausgezeichnet!' : Q.ok >= 7 ? 'Gut, weiter so.' : Q.f.length ? 'Übe zuerst, was du verwechselt hast.' : 'Schau dir die Kriterien im Lexikon nochmal an.'}</p>
    <div class="row center">${((n) => n ? `<a class="btn primary" href="#/luecken/ekg/${ART[Q.mode]}" id="ekgueb">Fehler üben (${n})</a>` : '')(gn)}<a class="btn${gn ? '' : ' primary'}" href="#/ekg/${Q.mode}" id="again">Neue Runde</a><a class="btn ghost" href="#/ekg/lex">Lexikon</a></div></section>${falschHTML()}`;
    $('#again').onclick = (e) => { e.preventDefault(); Q = { mode: Q.mode, n: 0, ok: 0, f: [] }; nextQ(); };
  }

  Object.assign(ET, { ekgGegen: gegen, MODES, ROUND, Q, crit, EKG_BEFUND, EKG_DX, stemiText, nextQ, drawQ, answer, roundEnd });
})(window.ET);
