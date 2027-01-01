/* EinsatzTrainer – Reanimations-Trainer (Megacode) */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, pad2, app, EKG, P, save, route, hashId, gapAdd, lvlDots, fmt, tile, ALGOS, algoFacts } = ET;
  // ---------- Reanimations-Trainer (Megacode nach BPR ALS / PLS) ----------
  const CPR_SCEN = [
    { id: 'vf', mode: 'als', title: 'Kollaps im Fitnessstudio', lvl: 2, kg: 85, rh: 'vf',
      alarm: 'RTW + NEF: Fitnessstudio, männlich, ca. 55 Jahre, zusammengebrochen, Laien-CPR läuft.',
      scene: 'Ein Mann liegt neben dem Laufband, ein Trainer drückt auf den Brustkorb. Der Mann reagiert nicht, ab und zu ein schnappender Atemzug.',
      hits: 'Ehefrau am Telefon: bekannte KHK, klagte heute über Brustdruck. Keine Hinweise auf Hypoxie, Blutung, Kalium, Unterkühlung, Tamponade, Intoxikation, Embolie oder Pneumothorax. Wahrscheinlich kardiale Ursache: nach ROSC 12-Kanal-EKG und PCI-Klinik.' },
    { id: 'asys', mode: 'als', title: 'Badeunfall am Baggersee', lvl: 2, kg: 65, rh: 'asys', cause: 'hypox', ivFail: true,
      alarm: 'RTW + NEF: Baggersee, weiblich, ca. 30 Jahre, aus dem Wasser gezogen, leblos.',
      scene: 'Badegäste haben eine junge Frau aus dem Wasser gezogen. Sie ist blau-grau, reagiert nicht und atmet nicht. Die Venen an den kalten Armen sind kaum zu sehen.',
      hits: '4 Hs: Hypoxie durch Ertrinken ist die wahrscheinliche Ursache. Entscheidend: frühe, effektive Beatmung mit Sauerstoff. Körpertemperatur 35,6 °C (keine relevante Hypothermie).' },
    { id: 'pea', mode: 'als', title: 'Sturz vom Gerüst', lvl: 3, kg: 90, rh: 'pea', cause: 'spannung',
      alarm: 'RTW + NEF: Baustelle, männlich, 44 Jahre, Sturz aus 4 m Höhe, jetzt bewusstlos.',
      scene: 'Ein Bauarbeiter liegt auf dem Rücken. Rechts am Brustkorb eine große Prellmarke, die Halsvenen sind gestaut. Er hat gerade aufgehört zu atmen.',
      hits: 'HITS: rechts kein Atemgeräusch, hypersonorer Klopfschall, gestaute Halsvenen nach Thoraxtrauma → Spannungspneumothorax rechts. Therapie: Thoraxentlastungspunktion (SAA).' },
    { id: 'kind', mode: 'pls', title: 'Kleinkind im Gartenteich', lvl: 3, kg: 15, rh: 'asys', cause: 'hypox', ivFail: true,
      alarm: 'RTW + NEF: Garten, Kind 3 Jahre, im Teich gefunden, leblos.',
      scene: 'Der Vater kniet neben seinem Sohn (ca. 15 kg) am Teichrand. Das Kind ist schlaff, blass-zyanotisch und atmet nicht.',
      hits: 'Ursache: Hypoxie durch Ertrinken. Beim Kind entsteht der Kreislaufstillstand meist durch Hypoxie: 5 initiale Beatmungen und effektive Beatmung sind entscheidend.' },
    { id: 'saeugling', mode: 'pls', title: 'Säugling auf dem Wickeltisch', lvl: 3, kg: 7, rh: 'asys', cause: 'hypovol', ivFail: true,
      alarm: 'RTW + NEF (Anfahrt 12 min): Wohnung, Säugling 6 Monate, Kreislaufstillstand.',
      scene: 'Ein rauchender Vater öffnet gefasst. Im kargen Kinderzimmer liegt der Säugling (ca. 7 kg) blau-blass auf dem Wickeltisch, die Augen halb offen, keine Atmung. Totenflecke oder Totenstarre sind nicht zu sehen. Die Mutter weint und zieht sich in eine Ecke zurück.',
      hits: 'Beim Entkleiden: Hämatome an den Innenseiten beider Oberarme (Griffspuren), stehende Hautfalten am Bauch, verschmutzter Strampler. Vater: „Er ist vom Wickeltisch gefallen.“ → Exsikkose / Hypovolämie (4 H): Volumen 10 ml/kg (SAA VEL, Wiederholung möglich), Blutzucker messen. Verdacht auf Misshandlung: nichts vorwerfen, sachlich dokumentieren, Notarzt später ohne Eltern informieren.' }
  ];
  const mmss = (s) => `${Math.floor(s / 60)}:${pad2(Math.round(s % 60))}`;
  let CR = null, CMON = null;
  const RH_INFO = { vf: ['vf', 0, 'Kammerflimmern'], asys: ['asys', 0, 'Asystolie'], pea: ['brady', 38, 'Regelmäßige Komplexe, ca. 38/min'], rosc: ['sinus', 96, 'Organisierter Rhythmus, ca. 96/min'] };
  function cprDose(id) {
    const s = CR.s, k = s.mode === 'pls';
    if (id === 'adre') return k ? `Adrenalin ${(0.01 * s.kg).toFixed(2).replace('.', ',')} mg (0,01 mg/kg)` : 'Adrenalin 1 mg';
    if (id === 'amio') { const n = CR.amio.length; return k ? `Amiodaron ${5 * s.kg} mg (5 mg/kg)` : `Amiodaron ${n ? 150 : 300} mg`; }
    if (id === 'lido') return k ? `Lidocain ${s.kg} mg (1 mg/kg)` : `Lidocain ${CR.lido.length ? 50 : 100} mg`;
    return '';
  }
  const CGRP = [['mon', 'Defi & Monitoring'], ['aw', 'Atemweg & Beatmung'], ['med', 'Zugang & Medikamente'], ['urs', 'Reversible Ursachen (4 Hs & HITS)']];
  const CACT = [
    { id: 'check', ph: 'pre', l: 'Bewusstsein & Atmung prüfen (max. 10 s)', s: 10 },
    { id: 'b5', ph: 'pre', l: '5 initiale Beatmungen (Beutel-Maske, O₂)', s: 15, pls: true },
    { id: 'hdm', ph: 'pre', l: 'Herzdruckmassage starten', s: 0 },
    { id: 'pads', g: 'mon', ph: 'any', l: 'Defi einschalten, Elektroden kleben', s: 20 },
    { id: 'bmv', g: 'aw', ph: 'cpr', l: 'Beutel-Masken-Beatmung mit O₂', s: 10 },
    { id: 'ega', g: 'aw', ph: 'cpr', l: 'Extraglottischen Atemweg (EGA) einlegen', s: 30 },
    { id: 'kapno', g: 'mon', ph: 'cpr', l: 'Kapnografie anschließen', s: 5 },
    { id: 'feedback', g: 'mon', ph: 'cpr', l: 'Feedback-System anbringen', s: 5 },
    { id: 'iv', g: 'med', ph: 'cpr', l: 'i.v.-Zugang legen', s: 60 },
    { id: 'io', g: 'med', ph: 'cpr', l: 'i.o.-Zugang legen', s: 30 },
    { id: 'adre', g: 'med', ph: 'cpr', l: () => cprDose('adre') + ' i.v./i.o.', s: 5, acc: true },
    { id: 'amio', g: 'med', ph: 'cpr', l: () => cprDose('amio') + ' i.v./i.o.', s: 5, acc: true },
    { id: 'lido', g: 'med', ph: 'cpr', l: () => cprDose('lido') + ' i.v./i.o. (statt Amiodaron)', s: 5, acc: true },
    { id: 'vel', g: 'med', ph: 'cpr', l: 'Infusion VEL', s: 5, acc: true },
    { id: 'hits', g: 'urs', ph: 'cpr', l: '4 Hs & HITS prüfen (Anamnese, Untersuchung)', s: 20 },
    { id: 'entlastung', g: 'urs', ph: 'cpr', l: 'Thoraxentlastungspunktion', s: 30 },
    { id: 'bz', g: 'urs', ph: 'cpr', l: 'Blutzucker messen', s: 10 },
    { id: 'glu', g: 'urs', ph: 'cpr', l: 'Glucose 0,2 g/kg i.v./i.o. (Glucose 10 % = 2 ml/kg)', s: 10, acc: true },
    // Post-ROSC
    { id: 'p_atemweg', ph: 'rosc', l: 'A: Atemweg / Lage EGA kontrollieren', s: 15 },
    { id: 'p_beatm', ph: 'rosc', l: 'B: Normoventilation, etCO₂ 35–45 mmHg', s: 15 },
    { id: 'p_hyper', ph: 'rosc', l: 'B: Kräftig hyperventilieren (AF 25/min)', s: 5 },
    { id: 'p_spo2', ph: 'rosc', l: 'B: O₂ titrieren, SpO₂ 94–98 %', s: 10 },
    { id: 'p_rr', ph: 'rosc', l: 'C: RR alle 1–3 min, Ziel RRsys > 100 mmHg', s: 30 },
    { id: 'p_ekg', ph: 'rosc', l: 'C: 12-Kanal-EKG (STEMI / OMI?)', s: 60 },
    { id: 'p_bz', ph: 'rosc', l: 'D: Blutzucker (Normoglykämie)', s: 10 },
    { id: 'p_temp', ph: 'rosc', l: 'E: Temperatur messen (Ziel 32–36 °C)', s: 10 },
    { id: 'p_ohl', ph: 'rosc', l: 'Oberkörper 30° hoch (RRsys > 100)', s: 10 },
    { id: 'p_transport', ph: 'rosc', l: 'Transport in geeignete Klinik → Einsatz beenden', s: 0 }
  ];
  // Kritik 12, F10: Rückgängig wie im Fall – Stand vor jedem Schritt (max. 60), Szenario bleibt dasselbe Objekt
  let CUNDO = [], ZKEY = null;
  const cSnap = (label) => { CUNDO.push({ label, st: JSON.stringify({ ...CR, s: null }) }); if (CUNDO.length > 60) CUNDO.shift(); };
  function cprUndo() {
    const u = CUNDO.pop(); if (!u || !CR || CR.fin) return;
    const s = CR.s; CR = JSON.parse(u.st); CR.s = s;
    CR.sagt = CR.log.length; const fb = $('#cfbt'); if (fb) { clearTimeout(fb._t); fb.hidden = true; }
    cprDraw(); const l = $('#clive'); if (l) l.textContent = `Rückgängig: ${ET.mitPunkt(u.label)} Zeit zurück auf ${mmss(CR.t)}.`;
  }
  // Kritik 21, F6: Stand nach jeder Maßnahme sichern (ET.runde, wie Quiz und Skill) – Zurück, Tab-Wechsel oder Neuladen beenden den Megacode nicht mehr.
  // Rückgängig reicht nach der Rückkehr nur bis dorthin (wie beim Fall). neu(id) = beim Start einer Prüfung nichts Angefangenes weiterspielen.
  const rKey = (id) => 'reanimation/megacode/' + id;
  const megaStand = (id) => { const a = ET.runde.get(rKey(id)); return a && a.cr && Array.isArray(a.cr.log) && a.cr.log.length && !a.cr.fin ? a : null; };
  const megaNeu = (id) => ET.runde.del(rKey(id));
  function cprMerken() {
    const r = CR; if (r.fin) return; if (!r.log.length) return megaNeu(r.s.id);
    ET.runde.set(rKey(r.s.id), { cr: { ...r, s: null }, t: 'Megacode: ' + r.s.title, d: `${r.phase === 'rosc' ? 'Nach ROSC' : r.phase === 'pre' ? 'Beginn' : 'Zyklus ' + (r.cyc + 1)}, Einsatzzeit ${mmss(r.t)}`, ic: '⚡' });
  }
  function cprWeiter(s) { const a = megaStand(s.id); if (!a) return false; CUNDO = []; CR = JSON.parse(JSON.stringify(a.cr)); CR.s = s; CR.sagt = CR.log.length; CR.ab = CR.log.length; return true; }
  function cprStart(s) {
    CUNDO = [];
    CR = { s, t: 0, phase: 'pre', cyc: 0, cycStart: 0, shocks: 0, missed: 0, wrong: 0, pulseErr: 0, wechsel: 0, done: {}, adre: [], amio: [], lido: [], log: [], errs: [], rh: s.rh, shown: false, ivTries: 0, access: false, firstAnalysis: null, accessT: null, roscT: null, fin: false };
  }
  const cLog = (kind, b, x) => CR.log.push({ t: CR.t, kind, b, x }); // chronologisch, neueste unten
  const cErr = (w, sev = 'err') => { CR.errs.push({ w, sev }); cLog(sev, sev === 'err' ? 'Fehler' : 'Hinweis', w); };
  function cprReady() {
    const r = CR, s = r.s, vent = r.done.bmv != null || r.done.ega != null;
    if (s.rh === 'vf') return r.shocks >= 4 && r.adre.length > 0 && (r.amio.length + r.lido.length) > 0;
    if (s.cause === 'spannung') return r.done.entlastung != null;
    if (s.cause === 'hypovol') return vent && r.done.b5 != null && r.adre.length > 0 && r.done.vel != null && r.cyc >= 2;
    if (s.cause === 'hypox') return vent && r.adre.length > 0 && r.cyc >= (s.mode === 'pls' ? 2 : 3) && (s.mode !== 'pls' || r.done.b5 != null);
    return false;
  }
  function cprAct(id) {
    const r = CR, s = r.s, a = CACT.find(x => x.id === id); if (!a || r.fin) return;
    const lab = typeof a.l === 'function' ? a.l() : a.l;
    cSnap(lab);
    if (a.acc && !r.access) { cLog('warn', lab, 'Nicht möglich: Es liegt noch kein Zugang.'); return cprDraw(); }
    if (['check', 'b5', 'hdm', 'pads', 'ega', 'kapno', 'feedback', 'hits', 'entlastung', 'io'].includes(id) && r.done[id] != null && !['entlastung'].includes(id)) { cLog('info', lab, 'Ist bereits erledigt.'); return cprDraw(); }
    r.t += a.s;
    const first = r.done[id] == null; if (first) r.done[id] = r.t;
    let txt = '';
    switch (id) {
      case 'check': txt = 'Keine Reaktion auf Ansprache und Schmerzreiz. Keine normale Atmung (Schnappatmung). Kein Lebenszeichen.'; break;
      case 'b5': txt = r.done.hdm != null ? 'Beatmungen durchgeführt.' : 'Fünf langsame Beatmungen, der Thorax hebt sich. Keine Lebenszeichen.'; if (r.done.hdm != null) cErr('PLS: Die 5 initialen Beatmungen kommen vor den Thoraxkompressionen.', 'warn'); break;
      case 'hdm': r.phase = 'cpr'; r.cycStart = r.t; txt = s.mode === 'pls' ? 'Kompressionen 100–120/min, mind. 1/3 des Thoraxdurchmessers, 15 : 2.' : 'Kompressionen 100–120/min, 5–6 cm tief, 30 : 2.'; if (r.done.check == null) cErr('Vor der Herzdruckmassage Bewusstsein und Atmung prüfen (max. 10 s).', 'warn'); if (s.mode === 'pls' && r.done.b5 == null) cErr('PLS: Zuerst 5 initiale Beatmungen, dann Kompressionen.'); break;
      case 'pads': r.shown = true; txt = 'Defi an, Klebeelektroden sitzen. Rhythmus auf dem Monitor sichtbar' + (r.phase === 'cpr' ? ' (Kompressionen laufen weiter).' : '.'); break;
      case 'bmv': txt = `Beutel-Masken-Beatmung mit Sauerstoff, ${s.mode === 'pls' ? '15 : 2' : '30 : 2'}. Der Thorax hebt sich.`; break;
      case 'ega': txt = 'Larynxtubus liegt, Beatmung dicht. Jetzt kontinuierliche Kompressionen, Beatmung ca. 10/min.'; if (r.done.bmv == null) cErr('In der Regel initial Beutel-Masken-Beatmung, EGA dann zeitnah.', 'warn'); break;
      case 'kapno': txt = r.rh === 'rosc' ? 'etCO₂ 42 mmHg, deutlich angestiegen.' : 'etCO₂ 19 mmHg unter Kompressionen (Ziel > 15 mmHg): gute Kompressionsqualität.'; break;
      case 'feedback': txt = 'Feedback-System misst Frequenz und Tiefe.'; break;
      case 'iv':
        if (r.access) { txt = 'Es liegt bereits ein Zugang.'; break; }
        r.ivTries++;
        if (s.ivFail) { txt = r.ivTries === 1 ? '1. Versuch: Vene platzt, kein Zugang.' : '2. Versuch erfolglos. Jetzt i.o.!'; if (r.ivTries > 2) cErr('Nach zwei erfolglosen i.v.-Versuchen intraossär punktieren.'); }
        else { r.access = true; r.accessT = r.t; txt = 'Venöser Zugang (18 G) liegt, VEL läuft.'; }
        break;
      case 'io': r.access = true; r.accessT = r.t; txt = s.mode === 'pls' ? 'i.o.-Zugang an der proximalen Tibia liegt.' : 'i.o.-Zugang am Humeruskopf liegt.'; if (r.ivTries < 2 && !s.ivFail) cErr('i.o. erst, wenn der i.v.-Zugang nach zwei Versuchen nicht möglich oder ohne Erfolgsaussicht ist.', 'warn'); break;
      case 'adre': {
        const prev = r.adre[r.adre.length - 1]; r.adre.push({ t: r.t, shocks: r.shocks, rh: r.rh }); txt = cprDose('adre') + ' gegeben, mit VEL nachgespült.';
        if (r.rh === 'vf' && r.shocks < 3) cErr('Bei VF / pVT Adrenalin erst nach dem 3. Schock.');
        if (prev && r.t - prev.t < 180) cErr(`Adrenalin alle 4 min (jeder 2. Zyklus). Abstand jetzt nur ${mmss(r.t - prev.t)}.`, 'warn');
        break;
      }
      case 'amio': case 'lido': {
        if (id === 'lido' && r.amio.length || id === 'amio' && r.lido.length) cErr('Amiodaron ODER Lidocain, nicht beides.');
        if (r.rh !== 'vf') cErr(`${id === 'amio' ? 'Amiodaron' : 'Lidocain'} nur bei schockbarem Rhythmus (refraktäres VF / pVT).`);
        else if (r.shocks < 3) cErr('Antiarrhythmikum erst nach dem 3. Schock.');
        else if ((id === 'amio' ? r.amio : r.lido).length === 1 && r.shocks < 5) cErr('Zweite Dosis erst nach dem 5. Schock.', 'warn');
        txt = cprDose(id) + ' als Bolus gegeben, nachgespült.'; (id === 'amio' ? r.amio : r.lido).push({ t: r.t, shocks: r.shocks });
        break;
      }
      case 'vel': txt = s.mode === 'pls' ? `VEL ${10 * s.kg} ml (10 ml/kg nach SAA) als Bolus, Wiederholung möglich.` : 'VEL läuft.'; break;
      case 'glu': txt = `Glucose ${fmt((0.2 * s.kg).toFixed(1))} g (0,2 g/kg) = ${fmt((2 * s.kg).toFixed(0))} ml Glucose 10 % gegeben.`; if (r.done.bz == null) cErr('Vor der Glucosegabe den Blutzucker messen.', 'warn'); else if (s.cause !== 'hypovol') cErr('Glucose ohne nachgewiesene Hypoglykämie.'); break;
      case 'hits': txt = s.hits; break;
      case 'entlastung':
        if (s.cause === 'spannung') { txt = r.done.entlastung === r.t && first ? 'Punktion 2. ICR medioklavikulär rechts: Luft entweicht zischend.' : 'Bereits entlastet.'; }
        else { txt = 'Punktion durchgeführt, keine Luft.'; cErr('Kein Hinweis auf Spannungspneumothorax: keine Indikation für die Entlastungspunktion.'); }
        break;
      case 'bz': txt = s.cause === 'hypovol' ? 'BZ 38 mg/dl: Hypoglykämie (Exsikkose)!' : 'BZ 128 mg/dl.'; break;
      case 'p_atemweg': txt = 'EGA liegt korrekt, beidseits belüftet, rechteckige Kapnografiekurve.'; if (r.done.ega == null) txt = 'Atemweg frei, Beatmung mit Beutel und Maske.'; break;
      case 'p_beatm': txt = 'AZV 6 ml/kg, PEEP 5, AF 12/min. etCO₂ 40 mmHg.'; break;
      case 'p_hyper': txt = 'etCO₂ fällt auf 24 mmHg.'; cErr('Hyperventilation nach ROSC vermeiden: Ziel Normokapnie etCO₂ 35–45 mmHg.'); break;
      case 'p_spo2': txt = 'FiO₂ reduziert, SpO₂ 96 %.'; break;
      case 'p_rr': txt = 'RR 108/64 mmHg.'; break;
      case 'p_ekg': txt = s.id === 'vf' ? '12-Kanal-EKG: ST-Hebungen in V1–V4 (Vorderwand-STEMI). Telemetrie an PCI-Klinik.' : '12-Kanal-EKG: Sinustachykardie, keine ST-Hebungen.'; break;
      case 'p_bz': txt = 'BZ 146 mg/dl, normoglykäm.'; break;
      case 'p_temp': txt = s.cause === 'hypox' ? 'Temperatur 35,6 °C.' : 'Temperatur 36,4 °C.'; break;
      case 'p_ohl': txt = 'Oberkörper 30° hochgelagert.'; break;
      case 'p_transport': txt = 'Transport mit Voranmeldung.'; cLog('info', lab, txt); return cprFinish(true);
    }
    cLog('info', lab, txt);
    if (r.t > 20 * 60 && r.phase !== 'rosc') return cprFinish(false);
    cprDraw();
  }
  // Sprung zu einem Abschnitt unter der Playbar (Maßnahmen, Protokoll, Rhythmus-Entscheidung)
  function cJump(el) { if (!el) return; const pb = $('.playbar'); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (pb ? pb.offsetHeight : 0) - 8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function cprAnalyse() {
    const r = CR; cSnap('Rhythmusanalyse');
    if (r.phase === 'cpr' && r.firstAnalysis != null) r.t = Math.max(r.t, r.cycStart + 120);
    if (r.firstAnalysis == null) r.firstAnalysis = r.t;
    if (r.rh !== 'rosc' && cprReady()) r.rh = 'rosc';
    r.t += 5; r.phase = 'analyse';
    cLog('info', 'Rhythmusanalyse', 'Hands-off. Rhythmus am Monitor beurteilen.');   // Kritik 14, F2: Rhythmus erst nach der Entscheidung nennen
    cprDraw();
    cJump($('#cmain'));   // Kritik 13, F1: Rhythmus + Entscheidung sichtbar über der unteren Leiste
  }
  // Kritik 21, F16: nach einem falschen Schock sagen, was jetzt zu tun ist (BPR ALS / PLS: Asystolie / PEA → Epinephrin so früh wie möglich, dann alle 4 min)
  function nachFehlschock(rh) {
    const r = CR, adre = r.adre.length ? 'Adrenalin alle 4 min.' : `${r.access ? '' : 'Zugang legen, dann '}${cprDose('adre')} so früh wie möglich.`;
    if (rh === 'rosc') return 'Jetzt sofort weiterdrücken. Bei organisiertem Rhythmus zuerst Puls tasten (< 10 s), nicht schocken.';
    return `Jetzt sofort 2 min weiterdrücken. ${rh === 'pea' ? 'Bei regelmäßigen Komplexen zuerst Puls tasten; ohne Puls (PEA): ' : ''}${adre}`;
  }
  function cprDecide(d) {
    const r = CR, rh = r.rh; cSnap({ shock: 'Defibrillieren', noshock: 'Kein Schock', pulse: 'Puls tasten', wechsel: 'Positionswechsel' }[d] || d);
    if (d === 'wechsel') { r.wechsel++; cLog('info', 'Positionswechsel', 'Neuer Drücker übernimmt nach der Analyse.'); return cprDraw(); }
    if (d === 'pulse') {
      r.t += 8;
      if (rh === 'rosc') { r.phase = 'rosc'; r.roscT = r.t; cLog('good', 'ROSC', 'Karotispuls kräftig tastbar! Spontankreislauf. Weiter mit Postreanimationstherapie.'); return cprDraw(); }
      if (rh === 'pea') { cLog('info', 'Pulskontrolle', 'Kein Puls tastbar: PEA. Sofort weiterdrücken.'); return cprDraw(); }
      r.pulseErr++; cErr('Pulskontrolle nur bei auswurffähigem Rhythmus (nicht bei VF / Asystolie): unnötige Hands-off-Zeit.', 'warn'); return cprDraw();
    }
    if (d === 'shock') {
      r.t += 3;
      if (rh === 'vf') { r.shocks++; cLog('info', `${r.shocks}. Defibrillation`, `${RH_INFO.vf[2]}: schockbar ✓. ` + (r.s.mode === 'pls' ? `Schock mit 4 J/kg (${4 * r.s.kg} J). Sofort weiterdrücken.` : 'Schock abgegeben. Sofort weiterdrücken.')); }
      else { r.wrong++; cErr(`Schock bei nicht schockbarem Rhythmus (${RH_INFO[rh][2]}). ${nachFehlschock(rh)}`); }
    } else {
      if (rh === 'vf') { r.missed++; cErr('Kammerflimmern nicht defibrilliert!'); }
      else if (rh === 'rosc') cErr('Organisierter Rhythmus: Puls tasten (< 10 s), um einen ROSC zu erkennen.', 'warn');
      else cLog('info', 'Kein Schock', `${RH_INFO[rh][2]}: nicht schockbar ✓. Defi entladen, sofort weiterdrücken.`);
    }
    r.cyc++; r.cycStart = r.t; r.phase = 'cpr';
    if (rh !== 'rosc' && cprReady()) r.rh = 'rosc';
    if (r.t > 20 * 60) return cprFinish(false);
    cprDraw();
  }
  // Kritik 20, F1: Rückmeldung wie im Fall – Fehler, Hinweise und ROSC ganz im Hinweis unten; am Handy auch lange Ergebnisse, die oben nicht in zwei Zeilen passen
  function cprSay() {
    const r = CR, neu = r.log.slice(r.sagt || 0), fb = $('#cfbt'); r.sagt = r.log.length; if (!fb || !neu.length) return;
    const rank = { err: 0, warn: 1, good: 2 }, last = neu[neu.length - 1], t = (l) => `${l.b ? ET.mitPunkt(l.b) + ' ' : ''}${l.x}`;
    const keep = neu.filter(l => l.kind !== 'info').sort((a, b) => rank[a.kind] - rank[b.kind]);
    if (last.kind === 'info' && matchMedia('(max-width:899px)').matches && !ET.logFits($('#clast'))) keep.push(last);
    clearTimeout(fb._t); const live = $('#clive'); if (live) live.textContent = keep.length ? '' : neu.map(t).join(' ');
    if (!keep.length) { fb.hidden = true; return; }
    fb.innerHTML = keep.map(l => `<p class="${l.kind === 'good' ? 'info' : l.kind} ganz">${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}</p>`).join('') + '<button type="button" class="fbx" aria-label="Schließen">×</button>';
    ET.fbShow(fb);
    fb.querySelector('.fbx').onclick = (e) => { e.stopPropagation(); fb.hidden = true; };
    fb.onclick = () => { fb.hidden = true; cJump($('#clogp')); };
    fb._t = setTimeout(() => { fb.hidden = true; }, keep.some(l => l.kind !== 'info') ? 10000 : Math.min(24000, 3000 + 65 * last.x.length));
  }
  // Kritik 22, F54: nach einer Maßnahme bleibt die Tastatur auf ihr, nach der Analyse geht sie zur Entscheidung und danach zum nächsten Zyklus
  function cprDraw() { ET.keepFocus(':is(#cmain,#cacts)', cprZeichnen, () => $('#cmain h2') || $('#cycend:not(:disabled)')); }
  function cprZeichnen() {
    const r = CR, s = r.s; if (!$('#cacts')) return;
    const inCyc = r.phase === 'cpr' ? r.t - r.cycStart : 0;
    const ck = $('#cclock'); if (ck) ck.textContent = mmss(r.t);
    $('#cnums').innerHTML = tile('cn', 'Zyklus', r.phase === 'pre' ? '–' : r.cyc + 1, r.phase === 'cpr' && r.firstAnalysis != null ? mmss(inCyc) + ' / 2:00' : '', inCyc > 150) +
      tile('cn', 'Schocks', r.shocks, r.wrong ? `+ ${r.wrong} falsch` : '', false) + tile('cn', 'Adrenalin', r.adre.length, r.adre.length ? 'zuletzt ' + mmss(r.t - r.adre[r.adre.length - 1].t) + ' her' : '', false);
    const mon = $('.cpr .monitor'); if (mon) mon.classList.toggle('nocurve', !r.shown && r.phase !== 'rosc');   // Kritik 10, F18
    const ph = r.phase;
    let main = '';
    if (ph === 'analyse') main = `<section class="panel cprq"><h2 class="sh">Rhythmusanalyse</h2><div class="strip">${EKG.stripSVG(RH_INFO[r.rh][0], { hf: RH_INFO[r.rh][1] || undefined, dur: 6 })}</div>
      <p>Was tust du? (Hands-off < 10 s)</p><div class="cprdec"><button class="btn" data-d="shock">Defibrillieren</button><button class="btn" data-d="noshock">Kein Schock: entladen, weiterdrücken</button><button class="btn" data-d="pulse">Puls tasten</button><button class="btn" data-d="wechsel">Positionswechsel</button></div></section>`;
    else if (ph === 'cpr') main = `<div class="row"><button class="btn primary big" id="cycend">${r.firstAnalysis == null ? 'Rhythmusanalyse' : '2-min-Zyklus beenden → Rhythmusanalyse'}</button></div>`;
    else if (ph === 'rosc') main = `<p class="note">ROSC nach ${mmss(r.roscT)}. Postreanimationstherapie nach ABCDE, dann Transport.</p>`;
    $('#cmain').innerHTML = main;
    const list = CACT.filter(a => (a.ph === ph || (a.ph === 'any' && ph !== 'rosc') || (ph === 'analyse' && false)) && (!a.pls || s.mode === 'pls'));
    const actB = (a) => { const d = r.done[a.id] != null, bl = a.acc && !r.access; return `<button class="act ${d ? 'done' : ''} ${bl ? 'blocked' : ''}" data-c="${a.id}"><span class="al">${esc(typeof a.l === 'function' ? a.l() : a.l)}</span><span class="am">${a.s ? a.s + ' s' : 'sofort'}${a.acc ? ' · Zugang' : ''}${d ? ' · ✓' : ''}</span></button>`; };
    // Kritik 14, F25: im Zyklus 15 Maßnahmen in vier Gruppen statt einer ~980 px langen Liste
    $('#cacts').innerHTML = ph === 'analyse' ? '' : ph !== 'cpr' ? list.map(actB).join('')
      : CGRP.map(([g, n]) => { const l = list.filter(a => a.g === g); return l.length ? `<h2 class="actgh">${n}</h2>${l.map(actB).join('')}` : ''; }).join('');
    $$('#cacts [data-c]').forEach(b => b.onclick = () => cprAct(b.dataset.c));
    $$('#cmain [data-d]').forEach(b => b.onclick = () => cprDecide(b.dataset.d));
    const ce = $('#cycend'); if (ce) { ce.disabled = r.done.pads == null; ce.title = ce.disabled ? 'Zuerst Defi-Elektroden kleben' : ''; ce.onclick = cprAnalyse; }
    ['#cundo', '#cundo2'].forEach(id => { const ub = $(id); if (ub) { ub.disabled = !CUNDO.length; ub.title = CUNDO.length ? 'Rückgängig: ' + CUNDO[CUNDO.length - 1].label : 'Noch nichts rückgängig zu machen'; } });
    $('#clog').innerHTML = r.log.map(l => `<li class="${l.kind === 'good' ? 'info' : l.kind}"><span class="m">${mmss(l.t)}</span><span>${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}</span></li>`).join('') || '<li class="empty">Noch nichts passiert. Beginne mit der Prüfung von Bewusstsein und Atmung.</li>';
    $('#clog').scrollTop = $('#clog').scrollHeight;
    // Kritik 13, F12: Protokoll-Leiste oben wie im Fall (letzter Eintrag); Alarmierung nach der ersten Maßnahme zu (wie im Fall, F1)
    const last = r.log[r.log.length - 1], lb = $('#clogbar');
    if (lb) { lb.className = 'logbar ' + (last ? (last.kind === 'good' ? 'info' : last.kind) + ' has' : ''); $('#clast').innerHTML = last ? `<span class="lr">${esc(String(last.x).replace(/\.\s*$/, ''))}</span>${last.b ? ` <span class="ln">– ${esc(last.b)}</span>` : ''}` : 'Noch nichts passiert.'; }
    const sc = $('.cpr .scene'); if (sc && r.log.length && !r.scShut) { sc.open = false; r.scShut = 1; }
    const wh = $('.cpr .rweiter'); if (wh && r.log.length !== r.ab) wh.remove();   // Hinweis „Du machst weiter“ nur bis zur nächsten Maßnahme
    cprMerken(); cprSay();
  }
  function cprRender() {
    const s = CR.s;
    // Kritik 12, F10: gleicher Spieler-Rahmen wie im Fall – Playbar (← · Titel · Einsatzzeit), unten Maßnahmen / Protokoll auf dem Handy
    app().innerHTML = `<div class="playbar"><a class="btn ghost sm" href="#/reanimation/megacode" aria-label="Zurück zu Megacode">←</a>
      <div class="pt"><h1 class="hb">${esc(s.title)}</h1><span>Megacode · ${s.mode === 'pls' ? 'PLS' : 'ALS'}</span></div><div class="clock" id="cclock" title="Einsatzzeit (Minuten:Sekunden)">0:00</div>
      <div class="logbar" id="clogbar" role="button" tabindex="0" aria-controls="clogp"><span class="lgt"><span class="lgw">Protokoll </span>▾</span><span class="lastlog" id="clast">Noch nichts passiert.</span></div></div>
    <div class="cpr"><div class="stack c-a">
      <details class="panel scene" ${CR.log.length ? '' : 'open'}><summary><b>Alarmierung</b><span class="scsum">${esc(s.alarm)}</span></summary><p class="alarm">${esc(s.alarm)}</p><p>${esc(s.scene)}</p><p class="note">${s.mode === 'pls' ? 'BPR Reanimation Kinder – PLS' : 'BPR Reanimation Erwachsene – ALS'} · ca. ${s.kg} kg</p></details>
      <section class="monitor" aria-label="Defibrillator-Monitor"><canvas id="mon" role="img" aria-label="EKG-Kurve am Defibrillator"></canvas><p class="monnc">Die Kurve erscheint, sobald die Defi-Elektroden kleben.</p><div class="nums" id="cnums"></div></section>
      </div>
      <div class="stack c-b"><div class="casetools"><button type="button" class="btn sm" id="cundo" aria-keyshortcuts="Z" disabled>Rückgängig</button></div><div class="sr-only" id="clive" role="status" aria-live="polite"></div><p class="hint kbdh">Tastatur: <kbd>Z</kbd> Rückgängig · <kbd>P</kbd> Protokoll</p>${CR.ab ? ET.runde.hinweis(`Du machst bei ${mmss(CR.t)} weiter.`) : ''}<div id="cmain"></div><div class="acts" id="cacts"></div><p class="hint">Jede Maßnahme kostet Zeit; während eines Zyklus laufen die Kompressionen weiter. Medikamente brauchen einen Zugang.</p></div>
      <section class="panel log c-c" id="clogp"><h2 class="sh">Protokoll</h2><ol id="clog"></ol></section>
      <nav class="casebar cprbar" aria-label="Megacode-Steuerung"><button type="button" class="btn" id="cundo2" disabled>Rückgängig</button><button type="button" class="btn" id="cjact">Maßnahmen</button><button type="button" class="btn" id="cjlog">Protokoll</button></nav></div>
    <div class="fbtoast" id="cfbt" aria-live="polite" hidden></div>`;
    const jumpTo = cJump;
    $('#cjact').onclick = () => jumpTo($('#cmain'));
    $('#cjlog').onclick = $('#clogbar').onclick = () => jumpTo($('#clogp'));
    $('#clogbar').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jumpTo($('#clogp')); } };
    $('#cundo').onclick = $('#cundo2').onclick = cprUndo;
    if ($('#rneu')) $('#rneu').onclick = () => { ET.runCleanup(); megaNeu(s.id); cprStart(s); cprRender(); window.scrollTo(0, 0); };
    if (ZKEY) document.removeEventListener('keydown', ZKEY);
    const zKey = ZKEY = (e) => { const k = (e.key || '').toLowerCase(); if ((k === 'z' || k === 'p') && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '') && !document.querySelector('dialog[open]')) { e.preventDefault(); if (k === 'z') cprUndo(); else jumpTo($('#clogp')); } };
    document.addEventListener('keydown', zKey);
    CMON = EKG.Monitor($('#mon'), () => { const i = RH_INFO[CR.rh]; return { rhythm: CR.shown ? i[0] : 'asys', hf: CR.phase === 'rosc' ? 96 : i[1], spo2: CR.phase === 'rosc' ? 95 : 0, showEkg: CR.shown, showPleth: CR.phase === 'rosc', noPleth: CR.phase !== 'rosc' }; });
    ET.setCleanup(() => { CMON && CMON.stop(); CMON = null; document.removeEventListener('keydown', zKey); });
    cprDraw();
  }
  function cprEval() {
    const r = CR, s = r.s, it = [], D = (id) => r.done[id] != null;
    const add = (l, ok, pts, why) => it.push({ label: l, pts: ok ? pts : 0, max: pts, why });
    add('Bewusstsein & Atmung vor HDM geprüft', D('check') && (!D('hdm') || r.done.check <= r.done.hdm), 1, 'Keine Reaktion und keine bzw. keine normale Atmung → Herzdruckmassage.');
    if (s.mode === 'pls') add('5 initiale Beatmungen vor den Kompressionen', D('b5') && D('hdm') && r.done.b5 <= r.done.hdm, 2, 'PLS: Atemwege öffnen, 5 Beatmungen mit O₂, dann 15 : 2.');
    add('Herzdruckmassage innerhalb von 30 s', D('hdm') && r.done.hdm <= 30, 2, '');
    add('Defi-Elektroden innerhalb von 60 s', D('pads') && r.done.pads <= 60, 2, 'Schnellstmögliche Defibrillation hat oberste Priorität.');
    add('Alle Rhythmen richtig behandelt (Schock / kein Schock)', r.missed === 0 && r.wrong === 0 && r.cyc > 0, 3, 'VF / pVT → Defibrillation; Asystolie / PEA → kein Schock.');
    add('Keine unnötigen Pulskontrollen', r.pulseErr === 0, 1, 'Pulskontrolle nur bei auswurffähigem Rhythmus, < 10 s.');
    add('Beatmung mit Sauerstoff', D('bmv') || D('ega'), 2, 'Möglichst frühe Ventilation und Oxygenierung.');
    add('EGA eingelegt', D('ega'), 1, 'Möglichst zeitnah, danach kontinuierliche Kompressionen.');
    add('Kapnografie', D('kapno'), 1, 'Effektivität der HDM (etCO₂ > 15 mmHg), ROSC erkennen.');
    add('Zugang i.v. / i.o.', r.access, 1, s.ivFail ? 'i.o., wenn i.v. nach zwei Versuchen nicht möglich bzw. ohne Erfolgsaussicht.' : '');
    const a1 = r.adre[0];
    if (s.rh === 'vf') {
      add('Adrenalin nach dem 3. Schock', a1 && a1.shocks >= 3, 2, 'Bei VF / pVT Adrenalin nach dem 3. Schock, dann alle 4 min.');
      const aa = r.amio[0] || r.lido[0]; add('Antiarrhythmikum nach dem 3. Schock', aa && aa.shocks >= 3, 2, 'Amiodaron 300 mg (Kind 5 mg/kg) bzw. Lidocain 100 mg nach dem 3. Schock.');
    } else {
      add('Adrenalin so früh wie möglich', a1 && r.accessT != null && a1.t - r.accessT <= 130, 3, 'Asystolie / PEA: Adrenalin, sobald ein Zugang liegt; dann alle 4 min.');
      add('Kein Antiarrhythmikum bei nicht schockbarem Rhythmus', !r.amio.length && !r.lido.length, 1, '');
    }
    add('4 Hs & HITS geprüft', D('hits'), 2, 'Hypoxie, Hypovolämie, Hypo-/Hyperkaliämie, Hypothermie; Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.');
    if (s.cause === 'spannung') add('Spannungspneumothorax entlastet', D('entlastung'), 3, 'Reversible Ursache behandeln: Thoraxentlastungspunktion.');
    if (s.cause === 'hypovol') { add('Volumenbolus 10 ml/kg (Hypovolämie)', D('vel'), 2, 'Stehende Hautfalten = Exsikkose: balancierte VEL 10 ml/kg nach SAA, Wiederholung nach Wirkung. Lehrbücher nennen 20 ml/kg.'); add('Hypoglykämie erkannt und behandelt', D('bz') && D('glu'), 2, 'Säugling: Hypoglykämie < 50 mg/dl. SAA Glucose Kinder: 0,2 g/kg, max. 20 %.'); add('Ursachensuche (4 H / HITS)', D('hits'), 1, 'Hinweise auf Misshandlung sachlich dokumentieren.'); }
    if (s.cause === 'hypox') add('Frühe Beatmung (Hypoxie)', (D('bmv') && r.done.bmv <= 120) || (D('ega') && r.done.ega <= 120), 2, 'Bei hypoxischem Kreislaufstillstand ist die frühe Oxygenierung entscheidend.');
    add('Positionswechsel bei den Analysen', r.wechsel > 0, 1, 'Bei Ermüdung bzw. vermehrten Feedback-Hinweisen Drücker wechseln.');
    add('ROSC erreicht', r.roscT != null, 2, '');
    if (r.roscT != null) {
      [['p_atemweg', 'A: Atemweg / EGA-Lage kontrolliert'], ['p_beatm', 'B: Normoventilation (etCO₂ 35–45)'], ['p_spo2', 'B: SpO₂ 94–98 % (FiO₂ angepasst)'], ['p_rr', 'C: RR-Kontrolle, Ziel > 100 mmHg'], ['p_ekg', 'C: 12-Kanal-EKG'], ['p_bz', 'D: Blutzucker'], ['p_temp', 'E: Temperatur'], ['p_ohl', 'Oberkörper 30°']].forEach(([id, l]) => add('Post-ROSC ' + l, D(id), 1, ''));
    }
    return it;
  }
  function cprFinish(rosc) {
    const r = CR, s = r.s; r.fin = true; megaNeu(s.id); document.body.classList.remove('playing');   // Auswertung wieder mit Tab-Leiste
    if (!rosc) cLog('warn', 'Ende', 'Nach 20 Minuten kein ROSC. Die Reanimation wird im Team mit dem NA beendet bzw. fortgeführt.');
    const items = cprEval(); const max = items.reduce((a, i) => a + i.max, 0);
    {
      const src = 'Megacode: ' + s.title, top = s.mode === 'pls' ? 'Reanimation Kinder (PLS)' : 'Reanimation Erwachsene (ALS)';
      items.forEach(i => { if (i.pts < i.max) gapAdd(`cpr:${s.id}:${hashId(i.label)}`, { src, top, front: `${top}: ${i.label} – was und warum?`, back: `<p><b>${esc(i.label)}</b></p>${i.why ? `<p>${esc(i.why)}</p>` : ''}` }); });
      r.errs.forEach(e => gapAdd(`cpr:${s.id}:e:${hashId(e.w)}`, { src, top, front: `${top}: Welche Regel wurde hier verletzt? (${e.sev === 'err' ? 'Fehler' : 'Hinweis'} im Megacode)`, back: `<p>${esc(e.w)}</p>` }));
    }
    const errN = r.errs.filter(e => e.sev === 'err').length;
    const pts = Math.max(0, items.reduce((a, i) => a + i.pts, 0) - 2 * errN), pct = Math.round(pts / max * 100);
    const erst = P.cpr[s.id] == null, nb = !erst && pct > P.cpr[s.id]; if (erst || nb) P.cpr[s.id] = pct;   // Kritik 21, F14: der erste Versuch ist kein „neuer Bestwert“ (wie im Fall)
    P.cprRuns.push({ id: s.id, pct, at: Date.now() }); if (P.cprRuns.length > 200) P.cprRuns.shift(); save();
    setTimeout(() => { if (ET.gameCheck) ET.gameCheck(); }, 50); // Abzeichen nach der Auswertung melden
    ET.runCleanup();
    if (ET.praxisNach && ET.praxisNach(true, s.id, { mi: [...r.errs.filter(e => e.sev === 'err').map(e => e.w), ...items.filter(i => i.pts < i.max).sort((a, b) => (b.max - b.pts) - (a.max - a.pts)).map(i => i.label)].slice(0, 6), lg: r.log.slice(-60).map(l => `${mmss(l.t)} ${l.b ? ET.mitPunkt(l.b) + ' ' : ''}${l.x}`) })) return;   // praktische Prüfung: erst das Fachgespräch
    const algo = ALGOS.find(a => a.id === (s.mode === 'pls' ? 'pls' : 'als'));
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/reanimation/megacode">← Megacode</a><h1>Auswertung: ${esc(s.title)}</h1></div>
    <div class="result"><div class="stack">
      <section class="panel"><h2 class="sh">Ergebnis</h2><div class="score">${pts}<small> / ${max} Punkte</small></div>
        <div class="meter"><i class="${pct >= 85 ? 'good' : pct >= 65 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
        <div class="verdict">${pct} %${nb ? ' <span class="tag good">Neuer Bestwert</span>' : erst ? ' <span class="tag">Erster Versuch</span>' : ''}</div>
        <p class="note">Ausgangsrhythmus: ${({ vf: 'Kammerflimmern (schockbar)', asys: 'Asystolie (nicht schockbar)', pea: 'PEA (nicht schockbar)' })[s.rh] || s.rh} · ${r.roscT != null ? `ROSC nach ${mmss(r.roscT)}` : 'Kein ROSC'} · ${r.shocks} Schocks${r.wrong ? ` + ${r.wrong} falsch` : ''} · ${r.adre.length}× Adrenalin · ${r.cyc} Zyklen${errN ? ` · ${errN} Fehler (je −2)` : ''}</p>
        <div class="row"><a class="btn primary" href="#/reanimation/megacode/${s.id}" id="cagain">Nochmal</a><a class="btn" href="#/reanimation/megacode">Andere Szenarien</a></div></section>
      ${algo ? `<details class="panel"><summary><b>${esc(algo.name)}</b> (BPR S. ${esc(algo.s)})</summary>${algoFacts(algo)}</details>` : ''}
    </div><div class="stack">
      <section class="panel"><h2 class="sh">Bewertung</h2><ul class="checks">${items.map(i => { const cl = i.pts === i.max ? 'ok' : i.pts > 0 ? 'part' : 'no'; return `<li class="${cl}"><span class="ic">${cl === 'ok' ? '✓' : cl === 'part' ? '◐' : '✗'}</span><span>${esc(i.label)}${i.why ? `<span class="why">${esc(i.why)}</span>` : ''}</span><span class="pts">${i.pts}/${i.max}</span></li>`; }).join('')}</ul></section>
      ${r.errs.length ? `<section class="panel"><h2 class="sh">Fehler & Hinweise</h2><ul class="checks">${r.errs.map(e => `<li class="${e.sev === 'err' ? 'no' : 'part'}"><span class="ic">${e.sev === 'err' ? '✗' : '!'}</span><span>${esc(e.w)}</span><span class="pts">${e.sev === 'err' ? '−2' : ''}</span></li>`).join('')}</ul></section>` : ''}
      <section class="panel log"><h2 class="sh">Protokoll</h2><ol>${r.log.map(l => `<li class="${l.kind === 'good' ? 'info' : l.kind}"><span class="m">${mmss(l.t)}</span><span>${l.b ? `<b>${esc(ET.mitPunkt(l.b))}</b> ` : ''}${esc(l.x)}</span></li>`).join('')}</ol></section>
    </div></div>`;
    $('#cagain').onclick = (e) => { e.preventDefault(); cprStart(s); cprRender(); document.body.classList.add('playing'); };
    if (ET.examBar) ET.examBar();
    window.scrollTo(0, 0);
  }
  route(/^\/reanimation\/megacode$/, () => {
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/training">← Training</a><h1>Megacode</h1><p>Reanimation üben nach BPR ALS / PLS: Zyklen à 2 Minuten, Rhythmusanalyse, Defibrillation, Medikamente nach SAA, reversible Ursachen und Post-ROSC-Therapie.</p></div>
    <div class="cards">${CPR_SCEN.map(s => { const b = P.cpr[s.id], w = megaStand(s.id); return `<a class="case" href="#/reanimation/megacode/${s.id}"><div class="case-top"><span class="tag">${s.mode === 'pls' ? 'PLS Kind' : 'ALS'}</span>${lvlDots(s.lvl)}</div><h2 class="sh">${esc(s.title)}</h2><p>${esc(s.alarm.replace(/^[^:]+:\s*/, ''))}</p><div class="case-bot">${w ? `<span class="tag">Angefangen · ${mmss(w.cr.t)}</span>` : b != null ? `<span class="best ${b >= 85 ? 'good' : b >= 65 ? 'warn' : 'bad'}">Bestwert ${b} %</span>` : '<span class="best none">Noch nicht gespielt</span>'}<span class="go">${w ? 'Weitermachen' : 'Starten'}</span></div></a>`; }).join('')}</div>`;
  });
  route(/^\/reanimation\/megacode\/([\w-]+)$/, (id) => {
    const s = CPR_SCEN.find(x => x.id === id); if (!s) { location.hash = '#/reanimation/megacode'; return; }
    if (!cprWeiter(s)) cprStart(s);
    cprRender();
    document.body.classList.add('playing');   // Kritik 10, F17: während des Megacodes keine Tab-Leiste (wie im Fall)
  });

  Object.assign(ET, { CPR_SCEN, mmss, CR, CMON, RH_INFO, cprDose, CACT, cprStart, cLog, cErr, cprReady, cprAct, cprAnalyse, cprDecide, cprDraw, cprRender, cprEval, cprFinish, megaNeu });
})(window.ET);
