/* EKG-Erzeugung: Rhythmen, Papierstreifen (SVG), 12-Kanal-Bild und Live-Monitor (Canvas) */
(function () {
  'use strict';
  const G = (x, c, w) => Math.exp(-((x - c) * (x - c)) / (2 * w * w));
  const rnd = (a, b) => a + Math.random() * (b - a);

  // Standardform eines Herzschlags. b = Beat, lp = Ableitungsprofil (Faktoren)
  const LEAD_DEFAULT = { p: 0.15, q: -0.1, r: 1.1, s: -0.25, t: 0.32, st: 0 };
  function beatV(x, b, lp) {
    lp = lp || LEAD_DEFAULT;
    let v = 0;
    if (b.pr != null) v += lp.p * (b.pNeg ? -1 : 1) * G(x, -b.pr + 0.05, 0.022); // P-Welle vor dem QRS
    if (b.spike) v += 1.7 * G(x, -0.012, 0.0016);                        // Schrittmacher-Spike
    if (b.pOnly) return v;
    if (b.wide) {                                                           // breiter Komplex (ventrikulär)
      // Richtung je Ableitung nach dem Haupt-Vektor (R + S: z.B. aVR und V1 negativ), T-Welle diskordant; Monitorstreifen unverändert
      const sum = lp.r + (lp.s || 0), pol = sum >= 0 ? 1 : -1, amp = lp === LEAD_DEFAULT ? 1 : Math.max(0.5, Math.min(1.2, 0.45 + 0.6 * Math.abs(sum)));
      v += pol * amp * (0.95 * G(x, 0.06, 0.035) - 0.35 * G(x, 0.14, 0.03));
      v -= pol * amp * 0.35 * G(x, 0.34, 0.06);
      return v;
    }
    if (b.delta) v += lp.r * 0.42 * G(x, 0.004, 0.026);                      // Delta-Welle (WPW)
    v += lp.q * G(x, 0.008, 0.007) + lp.r * G(x, 0.035, 0.0095) + lp.s * G(x, 0.062, 0.01);
    const st = (lp.st || 0) + (b.st || 0) * (lp.stF == null ? 1 : lp.stF);
    if (st) { // ST-Strecke: Plateau ab J-Punkt, fließender Übergang in T
      const a = 0.075, e = 0.33;
      if (x > a && x < e) v += st * Math.sin(Math.PI * (x - a) / (e - a)) ** 0.6;
    }
    const tp = b.tPos || 0.29;
    v += lp.t * (b.tF || 1) * G(x, tp, b.tW || 0.045);
    if (b.u) v += 0.15 * G(x, tp + 0.17, 0.035);                          // U-Welle
    return v;
  }

  // ---------- Rhythmus-Generatoren: liefern Schläge ab Zeitpunkt from ----------
  // Jeder Schlag: { t (QRS-Beginn), pr (PQ-Zeit oder null), wide, pOnly, st }
  function seqRegular(from, dur, hf, extra) {
    const out = []; const rr = 60 / hf;
    for (let t = from; t < from + dur; t += rr * rnd(0.985, 1.015)) out.push({ t, pr: 0.16, ...extra });
    return out;
  }
  const VFBG = (t) => (0.35 + 0.25 * Math.sin(t * 1.3)) * (Math.sin(t * 29) * 0.8 + Math.sin(t * 41 + 1.7) * 0.5 + Math.sin(t * 17 + 0.5) * 0.4), AFBG = (t) => 0.045 * Math.sin(t * 37) + 0.035 * Math.sin(t * 53 + 1) + 0.03 * Math.sin(t * 71 + 2), FLBG = (t) => { const ph = ((t + 0.08) % 0.2) / 0.2; return -0.2 * (ph < 0.75 ? ph / 0.75 : (1 - ph) / 0.25) + 0.1; };
  const R = {
    sinus: { name: 'Sinusrhythmus', hf: 75, gen: (f, d, hf) => seqRegular(f, d, hf || 75) },
    brady: { name: 'Sinusbradykardie', hf: 44, gen: (f, d, hf) => seqRegular(f, d, hf || 44) },
    tachy: { name: 'Sinustachykardie', hf: 125, gen: (f, d, hf) => seqRegular(f, d, hf || 125, { pr: 0.13 }) },
    stemi: { name: 'Sinusrhythmus mit ST-Hebung', hf: 70, gen: (f, d, hf) => seqRegular(f, d, hf || 70, { st: 0.28, tF: 1.3 }) },
    afib: {
      name: 'Vorhofflimmern (absolute Arrhythmie)', hf: 100,
      gen: (f, d, hf) => { const out = []; const m = 60 / (hf || 100); for (let t = f; t < f + d; t += m * rnd(0.6, 1.45)) out.push({ t, pr: null }); return out; },
      bg: (t) => 0.045 * Math.sin(t * 37) + 0.035 * Math.sin(t * 53 + 1) + 0.03 * Math.sin(t * 71 + 2)
    },
    flutter: {
      name: 'Vorhofflattern (2:1)', hf: 150,
      gen: (f, d) => { const out = []; for (let t = f; t < f + d; t += 0.4) out.push({ t, pr: null }); return out; },
      bg: (t) => { const ph = ((t + 0.08) % 0.2) / 0.2; return -0.2 * (ph < 0.75 ? ph / 0.75 : (1 - ph) / 0.25) + 0.1; }
    },
    svt: { name: 'AV-Knoten-Reentry-Tachykardie (SVT)', hf: 190, gen: (f, d, hf) => seqRegular(f, d, hf || 190, { pr: null }) },
    avb1: { name: 'AV-Block I°', hf: 68, gen: (f, d, hf) => seqRegular(f, d, hf || 68, { pr: 0.32 }) },
    avb2w: {
      name: 'AV-Block II° Typ Wenckebach', hf: 70,
      gen: (f, d) => { const out = []; const pp = 0.8; let i = 0; for (let tp = f; tp < f + d; tp += pp, i++) { const k = i % 4; if (k === 3) out.push({ t: tp + 0.16, pr: 0.16, pOnly: true }); else { const pr = [0.18, 0.28, 0.36][k]; out.push({ t: tp + pr, pr }); } } return out; }
    },
    avb2m: {
      name: 'AV-Block II° Typ Mobitz (2:1)', hf: 40,
      gen: (f, d) => { const out = []; const pp = 0.75; let i = 0; for (let tp = f; tp < f + d; tp += pp, i++) out.push(i % 2 ? { t: tp + 0.18, pr: 0.18, pOnly: true } : { t: tp + 0.18, pr: 0.18 }); return out; }
    },
    avb3: {
      name: 'AV-Block III°', hf: 36,
      gen: (f, d, hf) => { const out = []; for (let t = f; t < f + d; t += 0.7) out.push({ t: t + 0.1, pr: 0.1, pOnly: true }); for (let t = f + 0.35; t < f + d; t += 60 / (hf || 36)) out.push({ t, pr: null, wide: true }); return out.sort((a, b) => a.t - b.t); }
    },
    vt: { name: 'Ventrikuläre Tachykardie', hf: 180, gen: (f, d, hf) => seqRegular(f, d, hf || 180, { pr: null, wide: true }) },
    vf: { name: 'Kammerflimmern', hf: 0, gen: () => [], bg: (t) => (0.35 + 0.25 * Math.sin(t * 1.3)) * (Math.sin(t * 29) * 0.8 + Math.sin(t * 41 + 1.7) * 0.5 + Math.sin(t * 17 + 0.5) * 0.4) },
    asys: { name: 'Asystolie', hf: 0, gen: () => [], bg: (t) => 0.02 * Math.sin(t * 3) + 0.012 * Math.sin(t * 19) },
    // ---- Erweiterung nach „Die 50 wichtigsten Fälle EKG“ ----
    sinarr: { name: 'Sinusarrhythmie', hf: 68, gen: (f, d, hf) => { const out = [], rr = 60 / (hf || 68); let t = f, i = 0; while (t < f + d) { out.push({ t, pr: 0.16 }); t += rr * (1 + 0.24 * Math.sin(i * 0.95)); i++; } return out; } },
    sablock: { name: 'SA-Block II° / Sinuspause', hf: 64, gen: (f, d, hf) => { const out = [], rr = 60 / (hf || 64); let i = 0; for (let t = f; t < f + d; t += rr, i++) if (i % 5 !== 3) out.push({ t, pr: 0.16 }); return out; } },
    sves: { name: 'Sinusrhythmus mit SVES', hf: 72, gen: (f, d, hf) => { const out = [], rr = 60 / (hf || 72); let t = f, i = 0; while (t < f + d) { if (i % 4 === 3) { t -= rr * 0.38; out.push({ t, pr: 0.12, pNeg: true }); } else out.push({ t, pr: 0.16 }); t += rr; i++; } return out; } },
    ves: { name: 'Sinusrhythmus mit VES', hf: 72, gen: (f, d, hf) => { const out = [], rr = 60 / (hf || 72); let i = 0; for (let t = f; t < f + d; t += rr, i++) { if (i % 5 === 3) out.push({ t: t - rr * 0.42, pr: null, wide: true }); else out.push({ t, pr: 0.16 }); } return out; } },
    bigem: { name: 'Ventrikulärer Bigeminus', hf: 80, gen: (f, d) => { const out = []; for (let t = f; t < f + d; t += 1.45) { out.push({ t, pr: 0.16 }); out.push({ t: t + 0.55, pr: null, wide: true }); } return out; } },
    junct: { name: 'AV-Knoten-Ersatzrhythmus (junktional)', hf: 48, gen: (f, d, hf) => seqRegular(f, d, hf || 48, { pr: null }) },
    idio: { name: 'Kammerersatzrhythmus (idioventrikulär)', hf: 32, gen: (f, d, hf) => seqRegular(f, d, hf || 32, { pr: null, wide: true }) },
    afibslow: { name: 'Bradyarrhythmia absoluta (Vorhofflimmern)', hf: 44, gen: (f, d, hf) => { const out = []; const m = 60 / (hf || 44); for (let t = f; t < f + d; t += m * rnd(0.65, 1.4)) out.push({ t, pr: null }); return out; }, bg: AFBG },
    flutter4: { name: 'Vorhofflattern (4:1)', hf: 75, gen: (f, d) => { const out = []; for (let t = f; t < f + d; t += 0.8) out.push({ t, pr: null }); return out; }, bg: FLBG },
    atach: { name: 'Ektope Vorhoftachykardie', hf: 132, gen: (f, d, hf) => seqRegular(f, d, hf || 132, { pr: 0.14, pNeg: true }) },
    wpw: { name: 'WPW-Syndrom (Präexzitation)', hf: 78, gen: (f, d, hf) => seqRegular(f, d, hf || 78, { pr: 0.1, delta: true }) },
    bbb: { name: 'Sinusrhythmus mit Schenkelblock', hf: 72, gen: (f, d, hf) => seqRegular(f, d, hf || 72, { pr: 0.16, wide: true }) },
    pace: { name: 'Ventrikuläre Schrittmacherstimulation', hf: 70, gen: (f, d, hf) => { const out = [], rr = 60 / (hf || 70); for (let t = f; t < f + d; t += rr) out.push({ t, pr: null, wide: true, spike: true }); return out; } },
    hyperk: { name: 'Hyperkaliämie (hohe, spitze T-Wellen)', hf: 78, gen: (f, d, hf) => seqRegular(f, d, hf || 78, { tF: 2.6, tW: 0.03 }) },
    hypok: { name: 'Hypokaliämie (flache T-Welle, U-Welle)', hf: 88, gen: (f, d, hf) => seqRegular(f, d, hf || 88, { tF: 0.25, u: true }) },
    lqt: { name: 'Verlängerte QT-Zeit (Long-QT)', hf: 58, gen: (f, d, hf) => seqRegular(f, d, hf || 58, { tPos: 0.47, tW: 0.055 }) },
    torsade: { name: 'Torsade de pointes', hf: 0, gen: () => [], bg: (t) => (0.2 + 0.85 * Math.abs(Math.sin(t * 1.25))) * Math.sin(t * 2 * Math.PI * 3.8) },
    vflat: { name: 'Kammerflattern', hf: 0, gen: () => [], bg: (t) => 0.95 * Math.sin(t * 2 * Math.PI * 4.2) },
    vffine: { name: 'Feines Kammerflimmern', hf: 0, gen: () => [], bg: (t) => 0.22 * (VFBG(t)) },
    pasys: { name: 'P-Wellen-Asystolie (Kammerstillstand)', hf: 0, gen: (f, d) => { const out = []; for (let t = f; t < f + d; t += 0.8) out.push({ t: t + 0.16, pr: 0.16, pOnly: true }); return out; }, bg: (t) => 0.01 * Math.sin(t * 3) }
  };
  // Infos für Lexikon und Auswertung
  const INFO = {
    sinus: { f: '60–100/min', r: 'regelmäßig', p: 'vorhanden, vor jedem QRS', pq: '0,12–0,20 s', qrs: 'schmal (< 0,12 s)', merke: 'Normalbefund.', shock: false },
    brady: { f: '< 60/min', r: 'regelmäßig', p: 'vorhanden, vor jedem QRS', pq: 'normal', qrs: 'schmal', merke: 'Instabil (Schock, Synkope, Ischämie)? Dann Atropin, ggf. Adrenalin/Pacing.', shock: false },
    tachy: { f: '> 100/min', r: 'regelmäßig', p: 'vorhanden', pq: 'normal bis kurz', qrs: 'schmal', merke: 'Meist Reaktion auf etwas anderes (Schmerz, Fieber, Volumenmangel, Hypoxie): Ursache behandeln.', shock: false },
    stemi: { f: 'variabel', r: 'regelmäßig', p: 'vorhanden', pq: 'normal', qrs: 'schmal', merke: 'ST-Hebung im Monitor ist ein Hinweis: Immer 12-Kanal-EKG schreiben.', shock: false },
    afib: { f: 'variabel, oft 100–160/min', r: 'absolut unregelmäßig', p: 'fehlen, Flimmerwellen', pq: 'nicht bestimmbar', qrs: 'schmal', merke: 'Emboliegefahr (Schlaganfall). Instabil: Kardioversion durch Notarzt.', shock: false },
    flutter: { f: 'Vorhof ca. 300/min, Kammer oft 150/min', r: 'regelmäßig', p: 'Sägezahnwellen (F-Wellen)', pq: 'nicht bestimmbar', qrs: 'schmal', merke: 'Kammerfrequenz um 150/min: an Vorhofflattern 2:1 denken.', shock: false },
    svt: { f: '150–250/min', r: 'regelmäßig', p: 'nicht sichtbar', pq: 'nicht bestimmbar', qrs: 'schmal', merke: 'Stabil: modifiziertes Valsalva-Manöver, danach Adenosin (Notarzt).', shock: false },
    avb1: { f: 'normal', r: 'regelmäßig', p: 'vor jedem QRS', pq: '> 0,20 s, konstant', qrs: 'schmal', merke: 'Meist harmlos, keine Therapie.', shock: false },
    avb2w: { f: 'meist normal', r: 'unregelmäßig (Gruppenbildung)', p: 'regelmäßig', pq: 'wird länger, bis ein QRS ausfällt', qrs: 'schmal', merke: 'Meist gutartig, Überwachung.', shock: false },
    avb2m: { f: 'oft bradykard', r: 'regelmäßig bei fester Überleitung', p: 'regelmäßig, nicht jede wird übergeleitet', pq: 'konstant', qrs: 'schmal oder breit', merke: 'Gefahr des Übergangs in AV-Block III°: Pacing-Bereitschaft.', shock: false },
    avb3: { f: 'Kammer 20–40/min', r: 'regelmäßig', p: 'regelmäßig, ohne Bezug zum QRS', pq: 'wechselnd (keine Beziehung)', qrs: 'breit (Kammerersatzrhythmus)', merke: 'Instabil: Atropin oft wirkungslos, Adrenalin und transkutanes Pacing.', shock: false },
    vt: { f: '> 120/min', r: 'regelmäßig', p: 'nicht erkennbar', pq: 'nicht bestimmbar', qrs: 'breit (> 0,12 s)', merke: 'Pulslos: wie Kammerflimmern defibrillieren. Mit Puls und instabil: Kardioversion.', shock: true },
    vf: { f: 'nicht bestimmbar', r: 'chaotisch', p: 'keine', pq: 'keine', qrs: 'keine Komplexe', merke: 'Sofort defibrillieren, Thoraxkompression bis zum Schock.', shock: true },
    asys: { f: '0', r: 'Nulllinie', p: 'keine', pq: 'keine', qrs: 'keine', merke: 'Nicht schockbar: CPR, Adrenalin 1 mg so früh wie möglich. Elektroden und Verstärkung prüfen!', shock: false },
    sinarr: { f: '60–100/min', r: 'unregelmäßig, schwankt mit der Atmung', p: 'vor jedem QRS, gleich geformt', pq: 'normal, konstant', qrs: 'schmal', merke: 'Bei Jugendlichen meist physiologisch (respiratorische Sinusarrhythmie). Nicht mit Vorhofflimmern verwechseln: Hier gibt es P-Wellen.', shock: false },
    sablock: { f: 'normal mit Pausen', r: 'Pausen = Vielfaches des PP-Abstands', p: 'fehlen in der Pause samt QRS', pq: 'normal', qrs: 'schmal', merke: 'In der Pause fehlt der ganze Schlag (P und QRS). Abgrenzung AV-Block II°: dort ist die P-Welle da, nur der QRS fällt aus.', shock: false },
    sves: { f: 'normal', r: 'unregelmäßig durch vorzeitige Schläge', p: 'vorzeitig, anders geformt', pq: 'oft verkürzt', qrs: 'schmal (wie Normalschlag)', merke: 'Supraventrikuläre Extrasystole: vorzeitig, schmal, meist ohne kompensatorische Pause. Häufig harmlos.', shock: false },
    ves: { f: 'normal', r: 'unregelmäßig durch vorzeitige Schläge', p: 'vor der VES keine', pq: 'bei der VES nicht bestimmbar', qrs: 'VES breit und deformiert', merke: 'Ventrikuläre Extrasystole: vorzeitig, breit, meist kompensatorische Pause. Couplet = 2, Triplet = 3, Salve > 3 VES. Häufige / neue VES: Ischämie, Elektrolyte, Digitalis?', shock: false },
    bigem: { f: 'normal', r: 'paarweise (Normalschlag + VES)', p: 'nur vor den Normalschlägen', pq: 'normal', qrs: 'jeder 2. Komplex breit', merke: 'Auf jeden Normalschlag folgt eine VES. Die Pulsfrequenz ist oft niedriger als die Monitorfrequenz (Pulsdefizit).', shock: false },
    junct: { f: '40–60/min', r: 'regelmäßig', p: 'fehlen oder retrograd (negativ, im / nach QRS)', pq: 'nicht bestimmbar', qrs: 'schmal', merke: 'Ersatzrhythmus aus dem AV-Knoten, wenn der Sinusknoten ausfällt. Instabil: wie Bradykardie behandeln.', shock: false },
    idio: { f: '20–40/min', r: 'regelmäßig', p: 'keine', pq: 'nicht bestimmbar', qrs: 'breit (> 0,12 s)', merke: 'Letzter Ersatzrhythmus aus der Kammer. Mit Puls: Adrenalin / Pacing. Ohne Puls: PEA → CPR, Adrenalin.', shock: false },
    afibslow: { f: '< 60/min', r: 'absolut unregelmäßig', p: 'fehlen, Flimmerwellen', pq: 'nicht bestimmbar', qrs: 'schmal', merke: 'Oft Überdosierung bremsender Medikamente (Betablocker, Digitalis) oder AV-Knoten-Erkrankung. Pausen → Synkopen (Adams-Stokes).', shock: false },
    flutter4: { f: 'Vorhof ca. 300/min, Kammer ca. 75/min', r: 'regelmäßig', p: 'Sägezahnwellen, 4 pro QRS', pq: 'nicht bestimmbar', qrs: 'schmal', merke: 'Flatterwellen am besten in II, III, aVF und V1 sichtbar. Bei wechselnder Überleitung unregelmäßig.', shock: false },
    atach: { f: '120–250/min', r: 'regelmäßig', p: 'vorhanden, aber anders geformt (z. B. negativ in II)', pq: 'normal', qrs: 'schmal', merke: 'Ursprung nicht im Sinusknoten: negative P-Welle in II, III, aVF = Erregung der Vorhöfe von unten.', shock: false },
    wpw: { f: 'normal', r: 'regelmäßig', p: 'vor jedem QRS', pq: 'verkürzt (< 0,12 s)', qrs: 'verbreitert durch Delta-Welle', merke: 'Akzessorische Bahn (Kent-Bündel). Gefahr: Vorhofflimmern mit schneller Überleitung → Kammerflimmern. Keine AV-Knoten-Blocker bei Präexzitation.', shock: false },
    bbb: { f: 'normal', r: 'regelmäßig', p: 'vor jedem QRS', pq: 'normal', qrs: 'breit (≥ 0,12 s)', merke: 'Schenkelblock: Links- oder Rechtsschenkelblock im 12-Kanal-EKG unterscheiden (V1 / V6). Neuer LSB mit Brustschmerz: wie STEMI behandeln.', shock: false },
    pace: { f: 'eingestellte Frequenz (z. B. 70/min)', r: 'regelmäßig', p: 'oft keine (z. B. bei Vorhofflimmern)', pq: '–', qrs: 'breit, direkt nach einem Spike', merke: 'Ventrikuläre Stimulation erzeugt schenkelblockartige Komplexe. Spike ohne folgenden QRS = Exit-Block / Sondenproblem. Defi-Pads mit Abstand zum Aggregat (anterior-posterior).', shock: false },
    hyperk: { f: 'normal', r: 'regelmäßig', p: 'flach, kann verschwinden', pq: 'evtl. verlängert', qrs: 'schmal, später breit', merke: 'Hohe, spitze, zeltförmige T-Wellen. Später QRS-Verbreiterung, Bradykardie, Kammerflimmern / Asystolie. An Dialyse, Niereninsuffizienz, Azidose denken (4 H).', shock: false },
    hypok: { f: 'normal', r: 'regelmäßig', p: 'vor jedem QRS', pq: 'normal', qrs: 'schmal', merke: 'Flache T-Welle, deutliche U-Welle, später T-U-Verschmelzung. Ursachen: Erbrechen, Durchfall, Diuretika. Gefahr von Rhythmusstörungen.', shock: false },
    lqt: { f: 'normal bis langsam', r: 'regelmäßig', p: 'vor jedem QRS', pq: 'normal', qrs: 'schmal', merke: 'QT-Zeit deutlich verlängert (über 110 % des frequenzabhängigen Normwerts). Gefahr: Torsade de pointes. Ursachen: Medikamente, Elektrolyte, angeboren.', shock: false },
    torsade: { f: '200–250/min', r: 'unregelmäßig', p: 'keine', pq: 'keine', qrs: 'breit, Amplitude schwillt an und ab („Spitzenumkehr“)', merke: 'Polymorphe VT bei Long-QT. Pulslos: defibrillieren wie Kammerflimmern. Magnesium durch den Notarzt.', shock: true },
    vflat: { f: '250–300/min', r: 'regelmäßig', p: 'keine', pq: 'keine', qrs: 'Haarnadel- / Sinuskurve, kein isoelektrisches Intervall', merke: 'Kammerflattern ist praktisch immer pulslos: defibrillieren wie Kammerflimmern.', shock: true },
    vffine: { f: 'nicht bestimmbar', r: 'chaotisch, kleine Amplitude', p: 'keine', pq: 'keine', qrs: 'keine Komplexe', merke: 'Feines Kammerflimmern ist schockbar! Abgrenzung zur Asystolie: Verstärkung erhöhen, zweite Ableitung prüfen.', shock: true },
    pasys: { f: 'Kammer 0, Vorhof weiter', r: 'nur P-Wellen', p: 'regelmäßig, ohne QRS', pq: 'keine', qrs: 'keine', merke: 'Kammerstillstand bei erhaltener Vorhoferregung: nicht schockbar, CPR, Adrenalin, ggf. Pacing durch den Notarzt.', shock: false }
  };
  // Gruppen für Lexikon und ähnliche Antwortmöglichkeiten
  const GROUPS = [
    ['Normal & Sinusknoten', ['sinus', 'sinarr', 'brady', 'tachy', 'sablock', 'stemi']],
    ['Vorhof & AV-Knoten', ['afib', 'afibslow', 'flutter', 'flutter4', 'svt', 'atach', 'wpw', 'junct']],
    ['Leitungsstörungen & Schrittmacher', ['avb1', 'avb2w', 'avb2m', 'avb3', 'bbb', 'idio', 'pace']],
    ['Extrasystolen', ['sves', 'ves', 'bigem']],
    ['Elektrolyte & QT-Zeit', ['hyperk', 'hypok', 'lqt']],
    ['Reanimation: schockbar / nicht schockbar', ['vt', 'vf', 'vffine', 'vflat', 'torsade', 'asys', 'pasys']]
  ];

  function sampleFn(key, dur, hf) {
    const r = R[key]; const beats = r.gen(-0.5, dur + 1, hf);
    return (t) => { let v = r.bg ? r.bg(t) : 0; for (const b of beats) { const x = t - b.t; if (x > -0.45 && x < 0.6) v += beatV(x, b); } return v + rnd(-0.006, 0.006); };
  }
  function measuredRate(key, hf) { const r = R[key]; return hf || r.hf; }

  // ---------- Papier-SVG ----------
  // Rhythmusstreifen 25 mm/s, 12-Kanal 50 mm/s (Standard Deutschland), jeweils 10 mm/mV. Einheiten im SVG = mm.
  let gid = 0;
  function gridDefs(id) {
    return `<defs><pattern id="gs${id}" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="var(--grid-fine)" stroke-width=".08"/></pattern>
    <pattern id="gb${id}" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#gs${id})"/><path d="M5 0H0V5" fill="none" stroke="var(--grid-bold)" stroke-width=".18"/></pattern></defs>`;
  }
  function pathFor(fn, t0, dur, x0, y0, step = 0.004, mmps = 25) {
    // Punkte, die auf einer Geraden liegen (< 0,01 mm Abweichung, höchstens 12 in Folge), weglassen: gleiche Kurve, viel kürzerer Pfad
    let d = '', ax = 0, ay = 0, px = 0, py = 0, n = -1;
    const put = (x, y) => { d += (d ? 'L' : 'M') + Math.round(x * 100) / 100 + ' ' + Math.round(y * 100) / 100; ax = x; ay = y; n = 0; };
    for (let t = 0; t <= dur; t += step) {
      const x = x0 + t * mmps, y = y0 - fn(t0 + t) * 10;
      if (n < 0) put(x, y);
      else if (n && (n >= 12 || Math.abs(ay + (y - ay) * (px - ax) / (x - ax) - py) > 0.01)) { put(px, py); n = 1; } else n++;
      px = x; py = y;
    }
    put(px, py);
    return d;
  }
  function stripSVG(key, opts = {}) {
    const dur = opts.dur || 6, h = opts.h || 30, id = ++gid;
    const fn = sampleFn(key, dur, opts.hf);
    const w = dur * 25;
    return `<svg class="paper" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${opts.label || 'EKG-Streifen'}">${gridDefs(id)}
      <rect width="${w}" height="${h}" fill="var(--paper)"/><rect width="${w}" height="${h}" fill="url(#gb${id})"/>
      <path d="${pathFor(fn, 0, dur, 0, h * 0.6)}" fill="none" stroke="var(--trace)" stroke-width=".32" stroke-linejoin="round"/>
      <text x="1.5" y="4" class="lds" font-size="2.6" fill="var(--muted)">25 mm/s · 10 mm/mV</text></svg>`;
  }

  // ---------- 12-Kanal ----------
  const LEADS = {
    I: { p: .1, q: -.05, r: .8, s: -.15, t: .25 }, II: { p: .15, q: -.08, r: 1.2, s: -.2, t: .35 }, III: { p: .05, q: -.05, r: .55, s: -.3, t: .12 },
    aVR: { p: -.1, q: 0, r: .15, s: -.8, t: -.25 }, aVL: { p: .05, q: -.05, r: .5, s: -.2, t: .15 }, aVF: { p: .1, q: -.06, r: .85, s: -.22, t: .22 },
    V1: { p: .08, q: 0, r: .22, s: -1.0, t: .05 }, V2: { p: .08, q: 0, r: .4, s: -1.25, t: .4 }, V3: { p: .08, q: 0, r: .8, s: -.8, t: .45 },
    V4: { p: .1, q: -.05, r: 1.3, s: -.4, t: .45 }, V5: { p: .1, q: -.08, r: 1.2, s: -.2, t: .35 }, V6: { p: .1, q: -.08, r: .9, s: -.1, t: .3 }
  };
  const INFARCT = {
    normal: { name: 'Kein Infarktbild', st: {} },
    inferior: { name: 'Hinterwand (inferior)', st: { II: .25, III: .32, aVF: .28, I: -.12, aVL: -.18, V2: -.05 } },
    anterior: { name: 'Vorderwand (anterior)', st: { V1: .22, V2: .38, V3: .4, V4: .3, II: -.06, III: -.1, aVF: -.08 } },
    lateral: { name: 'Seitenwand (lateral)', st: { I: .2, aVL: .25, V5: .22, V6: .2, II: -.04, III: -.15, aVF: -.1 } },
    anterolateral: { name: 'Vorderwand mit Seitenwand (anterolateral)', st: { V2: .3, V3: .35, V4: .35, V5: .3, V6: .22, I: .18, aVL: .2, III: -.15, aVF: -.1 } },
    posterior: { name: 'Hinterwand posterior (Senkungen V1–V3)', wahl: 'Hinterwand posterior', st: { V1: -.18, V2: -.3, V3: -.25, V4: -.1 } },
    perikard: { name: 'Perikarditis (kein Infarkt)', st: { I: .12, II: .15, III: .08, aVL: .08, aVF: .12, aVR: -.12, V2: .14, V3: .16, V4: .16, V5: .15, V6: .12 } }
  };
  // Rhythmus mit Kammerkomplexen? (Kammerflimmern, Asystolie usw. → kein 12-Kanal, nur Rhythmusstreifen)
  const canTwelve = (k) => !!R[k] && R[k].gen(0, 4, R[k].hf || 60).some(b => !b.pOnly);
  // 12-Kanal-Bild: type = Infarkt-/ST-Muster (INFARCT), rh = Rhythmus (R, Standard Sinus) – z.B. VT, AV-Block III° oder Vorhofflimmern
  // 50 mm/s im deutschen Format: links Extremitäten (I–aVF), rechts Brustwand (V1–V6), je 2,5 s; darunter 5 s Ableitung II.
  // Gleiche Breite wie früher das 4×3-Format bei 25 mm/s (250 mm) – Komplexe doppelt so breit, Blatt höher.
  const MMPS12 = 50, COLS12 = [['I', 'II', 'III', 'aVR', 'aVL', 'aVF'], ['V1', 'V2', 'V3', 'V4', 'V5', 'V6']];
  function twelveSVG(type = 'normal', hf = 72, rh) {
    const id = ++gid, inf = INFARCT[type] || INFARCT.normal;
    const seg = 2.5, colW = seg * MMPS12, rowH = 30, W = colW * 2, top = 6 * rowH, H = top + 34;
    const rd = canTwelve(rh) && rh !== 'stemi' ? R[rh] : R.sinus, bg = rd.bg || (() => 0);
    const beats = rd.gen(-0.5, 12, hf || rd.hf);
    let paths = '', labels = '';
    COLS12.forEach((col, ci) => col.forEach((ld, ri) => {
      const lp = { ...LEADS[ld], st: inf.st[ld] || 0 };
      const near = beats.filter(b => b.t > ci * seg - 0.6 && b.t < (ci + 1) * seg + 0.45);   // nur Schläge, die diese Spalte berühren
      const fn = (t) => { let v = bg(t); for (const b of near) { const x = t - b.t; if (x > -0.45 && x < 0.6) v += beatV(x, b, lp); } return v; };
      paths += `<path d="${pathFor(fn, ci * seg, seg, ci * colW, ri * rowH + 17, 0.004, MMPS12)}" fill="none" stroke="var(--trace)" stroke-width=".3"/>`;
      labels += `<text x="${ci * colW + 1.5}" y="${ri * rowH + 5}" class="ld" font-size="3.2" font-weight="600" fill="var(--ink)">${ld}</text>`;
    }));
    const rfn = (t) => { let v = bg(t); for (const b of beats) { const x = t - b.t; if (x > -0.45 && x < 0.6) v += beatV(x, b, LEADS.II); } return v; };
    paths += `<path d="${pathFor(rfn, 0, 2 * seg, 0, top + 20, 0.004, MMPS12)}" fill="none" stroke="var(--trace)" stroke-width=".3"/>`;
    labels += `<text x="1.5" y="${top + 6}" class="ld" font-size="3.2" font-weight="600" fill="var(--ink)">II</text>`;
    labels += `<text x="${W - 1.5}" y="${H - 2}" class="ldc" font-size="2.6" text-anchor="end" fill="var(--muted)">50 mm/s · 10 mm/mV</text>`;
    return `<svg class="paper twelve" viewBox="0 0 ${W} ${H}" role="img" aria-label="12-Kanal-EKG, 50 mm/s">${gridDefs(id)}
      <rect width="${W}" height="${H}" fill="var(--paper)"/><rect width="${W}" height="${H}" fill="url(#gb${id})"/>${paths}${labels}</svg>`;
  }

  // ---------- Live-Monitor ----------
  // m = { el, get(): { rhythm, hf, spo2, showEkg, showPleth } }
  function Monitor(canvas, get) {
    const ctx = canvas.getContext('2d');
    let raf = 0, beats = [], last = 0, sweepX = 0, prevY = null, prevP = null, prevC = null, capPh = 0.5, t0 = performance.now() / 1000, curKey = null, beepOn = false, ac = null, lastBeat = -1;
    const SPEED = 25 * 3.2; // px pro Sekunde (ca. 25 mm/s auf dem Bildschirm)
    function resize() {
      const r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#05090a'; ctx.fillRect(0, 0, r.width, r.height); sweepX = 0; prevY = prevP = prevC = null;
    }
    function ensureBeats(t, st) {
      if (curKey !== st.rhythm) { curKey = st.rhythm; beats = beats.filter(b => b.t < t); }
      const r = R[st.rhythm] || R.sinus;
      let end = beats.length ? beats[beats.length - 1].t : t;
      while (end < t + 3) {
        const hf = Math.max(20, st.hf || r.hf || 60);
        const chunk = r.gen(end + (beats.length ? 60 / hf : 0.2), 3, hf);
        if (!chunk.length) { end = t + 3; break; }
        beats.push(...chunk); end = beats[beats.length - 1].t;
      }
      beats = beats.filter(b => b.t > t - 2);
    }
    function ecgAt(t, st) {
      const r = R[st.rhythm] || R.sinus;
      let v = r.bg ? r.bg(t) : 0;
      for (const b of beats) { const x = t - b.t; if (x > -0.45 && x < 0.6) v += beatV(x, b, st.rhythm === 'stemi' ? { ...LEAD_DEFAULT } : LEAD_DEFAULT); }
      return v;
    }
    function plethAt(t) {
      // Pulswelle folgt den QRS-Schlägen mit ca. 0,25 s Verzögerung; bei schnellem Puls beginnt die nächste Welle, bevor die alte ausläuft (höchster Wert statt Summe – sonst wächst die Kurve in die Beschriftung)
      // VT: in den Fällen immer mit Puls, aber wenig Auswurf → schwache Wellen (1.197.0); im Megacode (pulslos) ist die Kurve aus
      let v = 0; const amp = curKey === 'vt' ? 0.5 : 1;
      for (const b of beats) { if (b.pOnly) continue; const x = t - b.t - 0.22; if (x > -0.1 && x < 0.8) v = Math.max(v, amp * (x < 0.12 ? G(x, 0.12, 0.05) : 0.7 * Math.exp(-(x - 0.12) * 3.2) + 0.25 * G(x, 0.32, 0.04))); }
      return v;
    }
    // Kapnografie: ein Atemzyklus (Phase 0–1) – Einatmung = Nulllinie, Ausatmung = Anstieg + Plateau (Höhe = etCO₂)
    // obstruktiv (COPD / Asthma): langsamer, gebogener Anstieg ohne Plateau („Haifischflosse“)
    function capAt(ph, form) {
      const a = 0.4, e = 0.95;                         // Beginn der Ausatmung, Beginn der Einatmung (Abfall)
      if (ph < a) return 0;
      if (ph >= e) return Math.max(0, 1 - (ph - e) / 0.03);
      const x = (ph - a) / (e - a);
      return form === 'obstruktiv' ? (1 - Math.exp(-x * 3.2)) / (1 - Math.exp(-3.2)) : Math.min(1, x / 0.08) * (0.9 + 0.1 * x);
    }
    function beep(spo2) {
      if (!beepOn) return;
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = 400 + Math.max(0, (spo2 || 90) - 80) * 18; o.type = 'sine';
        g.gain.setValueAtTime(0.06, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.09);
        o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.1);
      } catch (e) { /* kein Ton möglich */ }
    }
    function frame() {
      raf = requestAnimationFrame(frame);
      const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return;
      const now = performance.now() / 1000 - t0; const dt = Math.min(0.1, now - last); last = now;
      const st = get();
      ensureBeats(now, st);
      // mit Kapnografie drei Kurven (EKG, Pleth, CO₂), sonst zwei – Megacode unverändert
      const cap = !!st.showCapno;
      const ecgMid = H * (cap ? 0.24 : 0.33), ecgAmp = H * (cap ? 0.13 : 0.17), plMid = H * (cap ? 0.6 : 0.86), plAmp = H * (cap ? 0.15 : 0.2), coBase = H * 0.97, coAmp = H * 0.22;
      const T = 60 / Math.max(3, st.af || 12), coH = Math.min(1.25, Math.max(0.05, (st.etco2 || 0) / 45));
      const steps = Math.max(1, Math.round(dt * SPEED));
      for (let i = 0; i < steps; i++) {
        const tt = now - dt + (i + 1) * dt / steps;
        sweepX += SPEED * dt / steps; if (sweepX > W) { sweepX = 0; prevY = prevP = null; }
        ctx.fillStyle = '#05090a'; ctx.fillRect(sweepX, 0, 14, H);
        if (st.showEkg) {
          const y = ecgMid - ecgAt(tt, st) * ecgAmp;
          if (prevY != null) { ctx.strokeStyle = '#3EE06E'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(sweepX - SPEED * dt / steps, prevY); ctx.lineTo(sweepX, y); ctx.stroke(); }
          prevY = y;
        } else prevY = null;
        if (st.showPleth && !['vf', 'asys'].includes(st.rhythm)) {
          const y = plMid - plethAt(tt) * plAmp;
          if (prevP != null) { ctx.strokeStyle = '#3CC6EE'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sweepX - SPEED * dt / steps, prevP); ctx.lineTo(sweepX, y); ctx.stroke(); }
          prevP = y;
        } else prevP = null;
        capPh = (capPh + dt / steps / T) % 1;
        if (cap) {
          const y = coBase - capAt(capPh, st.capForm) * coH * coAmp;
          if (prevC != null) { ctx.strokeStyle = '#F2D14B'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sweepX - SPEED * dt / steps, prevC); ctx.lineTo(sweepX, y); ctx.stroke(); }
          prevC = y;
        } else prevC = null;
      }
      // Ton beim QRS
      const lb = beats.filter(b => b.t <= now && !b.pOnly).pop();
      if (lb && lb.t !== lastBeat) { lastBeat = lb.t; if (st.showEkg || st.showPleth) { beep(st.showPleth ? st.spo2 : null); st.onBeat && st.onBeat(); } }
      // Beschriftung
      const plLab = plMid - plAmp * 1.05 - 16;   // direkt über der Kurve – die Beschriftung löscht ihren Hintergrund und schnitt sonst am Handy die Wellenspitzen ab (1.196.0)
      // Hintergrund über die volle Textbreite löschen: sonst überlagern sich alte Glyphen und die Kurve (Impeccable F9)
      ctx.font = '600 11px Barlow, Roboto, Arial, Tahoma, sans-serif';
      const label = (txt, color, y) => { ctx.fillStyle = '#05090a'; ctx.fillRect(0, y, Math.ceil(Math.max(ctx.measureText(txt).width, ctx.measureText('EKG – keine Elektroden').width)) + 12, 16); ctx.fillStyle = color; ctx.fillText(txt, 6, y + 12); };
      label(st.showEkg ? 'II  ×1' : 'EKG – keine Elektroden', st.showEkg ? '#3EE06E' : '#5c6b6d', 0);
      if (st.showPleth || !st.noPleth) label(st.showPleth ? 'Pleth' : 'SpO₂ – kein Sensor', st.showPleth ? '#3CC6EE' : '#5c6b6d', plLab);   // Kritik 12, F22: unter Reanimation keine Sensor-Zeile
      if (cap) label('CO₂', '#F2D14B', H * 0.7);
    }
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
    raf = requestAnimationFrame(frame);
    return {
      stop() { cancelAnimationFrame(raf); ro.disconnect(); if (ac) try { ac.close(); } catch (e) { } },
      setBeep(v) { beepOn = v; }, get beep() { return beepOn; }
    };
  }

  window.ET_EKG = { RHYTHMS: R, INFO, INFARCT, GROUPS, stripSVG, twelveSVG, canTwelve, Monitor, measuredRate };
})();
