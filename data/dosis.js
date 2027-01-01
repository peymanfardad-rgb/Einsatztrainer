/* Dosisrechner nach „SAA und BPR 2025“ (Stand 30.04.2025) – Grundlage: data/drugs.js (Seitenangaben dort).
 * Für jedes Medikament eine oder mehrere Anwendungen (Indikation + Applikationsweg).
 *
 * Anwendung: { id, l (Beschriftung), calc(p) }
 *   p = { age (Jahre, auch Bruchteile), kg, preg (Schwangerschaft), hyperkap (Hyperkapnierisiko) }
 *   calc liefert:
 *     unit     'mg', 'µg', 'g', 'ml', 'I.E.'
 *     first    1. Gabe (Initialdosis): Zahl oder [von, bis];  firstTxt = Rechenweg
 *     rep      Repetition oder null (= keine Repetition laut SAA):
 *                { dose: Zahl oder [von, bis] | seq: [Dosis 1. Rep., Dosis 2. Rep., …],
 *                  n: max. Anzahl Repetitionen (null = bis zur Höchstdosis / nach Wirkung),
 *                  gap: frühester Abstand in Minuten, every: Text zum Zeitpunkt, txt: Rechenweg }
 *     maxTot   Höchstdosis gesamt (Zahl) oder null (SAA nennt keine) – maxTxt erklärt sie
 *     how      Applikation;  stop = Grund, warum die Anwendung laut SAA ausscheidet
 *     conc     [[Beschriftung, Menge pro ml (bzw. pro Hub)], …];  per = Einheit des Volumens (Standard 'ml')
 *     info     reiner Hinweistext ohne Dosis (Sauerstoff)
 * GRUNDREGEL: Keine angezeigte Dosis (1. Gabe, Repetition, Schema) überschreitet je die Höchstdosis –
 *   doseFor() begrenzt alles auf die verbleibende Restmenge.
 * ACT_DOSE ordnet die Medikamenten-Knöpfe der Fälle (data/actions.js) einer Anwendung zu.
 * COMBOS: Kombinationen, Alternativen, „nicht zusammen“ und Gegenmittel (mit Sprung zum Medikament).
 * Nur zu Ausbildungszwecken. Maßgeblich ist die Freigabe durch deinen Ärztlichen Leiter Rettungsdienst.
 */
(function () {
  // Zahlen exakt anzeigen (bis 4 Nachkommastellen, nur Gleitkomma-Rauschen wird entfernt)
  const exact = (x) => Math.round(x * 1e6) / 1e6;
  const NF = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 4 });   // einmal anlegen: toLocaleString baut ihn bei jeder Zahl neu (Start: ~0,1 s)
  const n = (x) => NF.format(exact(x));
  const kgTxt = (f, kg, u, max) => `${n(f)} ${u}/kg × ${n(kg)} kg = ${n(f * kg)} ${u}${max != null && f * kg > max ? ` → begrenzt auf ${n(max)} ${u}` : ''}`;
  const lim = (x, max) => Math.min(x, max);
  const under = (p, y, txt) => p.age < y ? (txt || `keine Anwendung bei Pat. < ${y} Jahren`) : '';
  const underKg = (p, kg, txt) => p.kg < kg ? (txt || `keine Anwendung bei Pat. < ${kg} kgKG`) : '';
  const pregKI = (p) => p.preg ? 'Schwangerschaft: keine Anwendung' : '';
  const ageTxt = (a) => a < 1 || (a < 2 && a % 1) ? `${Math.round(a * 12)} ${Math.round(a * 12) === 1 ? 'Monat' : 'Monate'}` : a === 1 ? '1 Jahr' : `${n(Math.floor(a * 10 + 1e-6) / 10)} Jahre`;
  const NOREP = null;
  // Erwachsener oder Kind? Häkchen „Kind“ (p.kid) hat Vorrang, sonst entscheidet das Alter (< 18 Jahre = Kind)
  const adult = (p) => p.kid != null ? !p.kid : p.age >= 18;

  // Gewicht aus dem Alter schätzen (übliche Faustregeln, nur wenn kein Gewicht bekannt ist)
  function estKg(age) {
    if (age == null || isNaN(age)) return 75;
    if (age < 1) return Math.round(age * 12 / 2 + 4);
    if (age <= 5) return Math.round(2 * age + 8);
    if (age <= 12) return Math.round(3 * age + 7);
    if (age < 18) return Math.min(70, Math.round(3 * age + 7));
    return 75;
  }

  // Alter aus dem Gewicht schätzen (Umkehrung von estKg), wenn nur das Gewicht bekannt ist; ab 45 kg: Erwachsener
  function estAge(kg) {
    if (kg == null || isNaN(kg) || kg >= 45) return null;
    if (kg < 10) return Math.max(0.25, (kg - 4) * 2 / 12);
    if (kg <= 18) return Math.max(1, (kg - 8) / 2);
    return Math.min(14, (kg - 7) / 3);
  }

  const D = {
    ass: [
      { id: 'iv', l: 'ACS – i.v.', calc: (p) => ({ stop: under(p, 18, 'keine Anwendung durch NotSan bei Pat. < 18 Jahren'), unit: 'mg', first: 250, rep: NOREP, maxTot: 250, how: 'langsam i.v. (Herstellerangaben zur Zubereitung beachten)', conc: [['500 mg in 5 ml gelöst (100 mg/ml)', 100]] }) },
      { id: 'po', l: 'ACS – oral', calc: (p) => ({ stop: under(p, 18, 'keine Anwendung durch NotSan bei Pat. < 18 Jahren'), unit: 'mg', first: 200, rep: NOREP, maxTot: 200, how: 'oral' }) }
    ],
    amiodaron: [
      { id: 'rea', l: 'Reanimation (VF / pVT) – i.v. / i.o.', calc: (p) => {
        const ad = adult(p), f = ad ? 300 : lim(5 * p.kg, 300), r = ad ? 150 : lim(5 * p.kg, 150);
        return { stop: under(p, 3, 'keine Anwendung bei Säuglingen und Kindern < 3 Jahren (Benzylalkohol)'), unit: 'mg', first: f, firstTxt: ad ? 'Erwachsene: 300 mg nach der 3. Defibrillation' : `nach der 3. Defibrillation: ${kgTxt(5, p.kg, 'mg', 300)}`,
          rep: { dose: r, n: 1, every: 'nach der 5. Defibrillation', txt: ad ? 'Erwachsene: 150 mg' : kgTxt(5, p.kg, 'mg', 150) }, maxTot: f + r, maxTxt: '1. Gabe + eine Repetition',
          how: 'langsam i.v. / i.o. als Bolus unter laufender Infusion, mit VEL nachspülen', conc: [['50 mg/ml (150 mg / 3 ml)', 50]] };
      } }
    ],
    atropin: [
      { id: 'iv', l: 'Instabile Bradykardie – i.v.', calc: (p) => ({ stop: under(p, 18), unit: 'mg', first: 0.5, rep: { dose: 0.5, gap: 3, every: 'nach 3–5 min, nur bei nachweisbarer, aber nicht ausreichender Wirkung; wirkungslos → Wechsel auf Epinephrin' }, maxTot: 3, how: 'i.v.', conc: [['0,5 mg/ml', 0.5], ['1 mg/ml', 1]] }) }
    ],
    butylscopolamin: [
      { id: 'iv', l: 'Kolikartige Bauchschmerzen – i.v.', calc: (p) => ({ stop: under(p, 12) || pregKI(p), unit: 'mg', first: 0.3 * p.kg, firstTxt: kgTxt(0.3, p.kg, 'mg', 20), rep: { dose: 0.3 * p.kg, gap: 5, every: 'nach 5 min', txt: '0,3 mg/kg, höchstens bis zur Gesamtdosis' }, maxTot: 20, how: 'langsam i.v.', conc: [['20 mg/ml', 20]] }) }
    ],
    dimenhydrinat: [
      { id: 'iv', l: 'Übelkeit / Erbrechen – i.v.', calc: (p) => ({ stop: p.age < 6 ? 'Kinder < 6 Jahre: nur rektal (40 mg)' : '', unit: 'mg', first: p.age > 14 ? 62 : 40, firstTxt: p.age > 14 ? 'Erwachsene und Kinder > 14 Jahre: 62 mg' : 'Kinder 6–14 Jahre: 40 mg', rep: NOREP, maxTot: p.age > 14 ? 62 : 40, maxTxt: 'SAA nennt keine Repetition', how: 'langsam i.v.', conc: [['6,2 mg/ml (62 mg / 10 ml)', 6.2]] }) },
      { id: 'rek', l: 'Übelkeit / Erbrechen – rektal', calc: (p) => ({ stop: p.age < 1 ? 'keine rektale Anwendung bei Kindern < 1 Jahr' : p.age > 14 ? 'rektal laut SAA nur für Kinder bis 14 Jahre – über 14 Jahre 62 mg i.v.' : '', unit: 'mg', first: 40, rep: NOREP, maxTot: 40, maxTxt: 'SAA nennt keine Repetition', how: 'rektal (Supp. 40 mg)' }) }
    ],
    dimetinden: [
      { id: 'iv', l: 'Anaphylaxie – i.v.', calc: (p) => ({ stop: under(p, 12, 'keine Anwendung bei Kindern < 12 Jahren') || pregKI(p), unit: 'mg', first: [4, Math.max(4, lim(0.1 * p.kg, 8))], firstTxt: `4–8 mg; nach Gewicht ${kgTxt(0.1, p.kg, 'mg', 8)}`, rep: NOREP, maxTot: 8, how: 'langsam i.v.', conc: [['1 mg/ml (4 mg / 4 ml)', 1]] }) }
    ],
    adre: [
      { id: 'rea', l: 'Reanimation – i.v. / i.o.', calc: (p) => { const d = adult(p) ? 1 : lim(0.01 * p.kg, 1), t = adult(p) ? 'Erwachsene: 1 mg' : kgTxt(0.01, p.kg, 'mg', 1);
        return { unit: 'mg', first: d, firstTxt: `${t} – VF: nach der 3. Defibrillation, Asystolie / PEA: so früh wie möglich`, rep: { dose: d, gap: 4, every: 'alle 4 min (jeder 2. Zyklus)', txt: t }, maxTot: null, maxTxt: 'keine Höchstdosis – alle 4 min, solange reanimiert wird', how: 'i.v. / i.o.', conc: [['1 mg/ml unverdünnt', 1], ['1 mg auf 10 ml verdünnt (0,1 mg/ml)', 0.1]] }; } },
      { id: 'brady', l: 'Instabile Bradykardie – Bolus i.v.', calc: () => ({ unit: 'µg', first: 5, rep: { dose: 5, gap: 1, every: 'jede Minute bis adäquater HF-Anstieg; bei erneutem Abfall wieder 5 µg' }, maxTot: null, maxTxt: 'keine Höchstdosis – nach Wirkung titrieren; alternativ Perfusor 1 mg / 100 ml mit 30 ml/h', how: '1 mg Epinephrin in 100 ml NaCl 0,9 % (10 µg/ml): 0,5 ml bolusweise i.v.', conc: [['1 mg in 100 ml NaCl (10 µg/ml)', 10]] }) },
      { id: 'im', l: 'Anaphylaxie ab Stadium II – i.m.', calc: (p) => { const d = p.age > 12 ? 0.5 : p.age >= 6 ? 0.3 : 0.15, t = p.age > 12 ? 'Erwachsene und Kinder > 12 Jahre: 0,5 mg' : p.age >= 6 ? 'Kinder 6–12 Jahre: 0,3 mg' : 'Kinder < 6 Jahre: 0,15 mg';
        return { unit: 'mg', first: d, firstTxt: t, rep: { dose: d, gap: 5, every: 'bei fehlender Wirkung alle 5–10 min (BPR Anaphylaxie S. 119)', txt: t }, maxTot: null, maxTxt: 'keine Höchstdosis – Puls- und RR-Kontrolle, ggf. Epinephrin i.v. durch NA', how: 'i.m. (lateraler Oberschenkel), unverdünnt', conc: [['1 mg/ml', 1]] }; } },
      { id: 'neb', l: 'Schwellung obere Atemwege / Laryngotracheobronchitis – vernebelt', calc: () => ({ unit: 'mg', first: 4, rep: { dose: 4, n: 1, gap: 10, every: 'nach 10 min möglich' }, maxTot: 8, how: 'über Verneblermaske vernebeln', conc: [['1 mg/ml unverdünnt', 1]] }) }
    ],
    esketamin: [
      { id: 'iv', l: 'Starker Schmerz (NRS ≥ 6) – i.v.', calc: (p) => ({ stop: underKg(p, 10, 'keine Anwendung bei Kindern < 10 kgKG (ca. 12 Monate)') || pregKI(p), unit: 'mg', first: 0.125 * p.kg, firstTxt: kgTxt(0.125, p.kg, 'mg'), rep: { dose: 0.125 * p.kg, txt: kgTxt(0.125, p.kg, 'mg'), every: 'nach Wirkung (Wirkeintritt ca. 1 min, Wirkdauer ca. 20 min)' }, maxTot: 0.25 * p.kg, maxTxt: kgTxt(0.25, p.kg, 'mg'), how: 'langsam i.v. – Kombination mit Midazolam empfohlen', conc: [['5 mg/ml (25 mg / 5 ml)', 5], ['25 mg/ml (50 mg / 2 ml)', 25]] }) },
      { id: 'nasal', l: 'Starker Schmerz (NRS ≥ 6) – nasal (MAD) / i.m.', calc: (p) => ({ stop: underKg(p, 10, 'keine Anwendung bei Kindern < 10 kgKG (ca. 12 Monate)') || pregKI(p), unit: 'mg', first: p.kg, firstTxt: kgTxt(1, p.kg, 'mg'), rep: { dose: p.kg, n: 1, txt: kgTxt(1, p.kg, 'mg'), every: 'einmalig nach Wirkung' }, maxTot: 2 * p.kg, maxTxt: '1. Gabe + eine Repetition', how: 'nasal über Zerstäuber (MAD) oder i.m.', conc: [['25 mg/ml', 25], ['5 mg/ml', 5]] }) }
    ],
    fentanyl: [
      { id: 'iv', l: 'Starker Schmerz (NRS ≥ 6) – i.v.', calc: (p) => ({ stop: underKg(p, 21, 'keine Anwendung bei Kindern < 21 kgKG (ca. 6 Jahre)') || pregKI(p), unit: 'µg', first: 50, firstTxt: '50-µg-Schritte', rep: { dose: 50, gap: 3, every: 'alle 3–4 min' }, maxTot: 2 * p.kg, maxTxt: `${kgTxt(2, p.kg, 'µg')} (ideales Körpergewicht)`, how: 'fraktioniert, langsam i.v.', conc: [['50 µg/ml', 50]] }) },
      { id: 'nasal', l: 'Starker Schmerz (NRS ≥ 6) – nasal / i.m.', calc: (p) => ({ stop: underKg(p, 21, 'keine Anwendung bei Kindern < 21 kgKG (ca. 6 Jahre)') || pregKI(p), unit: 'µg', first: 2 * p.kg, firstTxt: kgTxt(2, p.kg, 'µg'), rep: NOREP, maxTot: 2 * p.kg, maxTxt: 'SAA nennt keine Repetition', how: 'nasal (MAD) oder i.m.', conc: [['50 µg/ml', 50]] }) }
    ],
    furosemid: [
      { id: 'iv', l: 'Kardiales Lungenödem – i.v.', calc: (p) => ({ stop: under(p, 12), unit: 'mg', first: 20, rep: { dose: 20, n: 1, gap: 15, every: 'einmalig nach 15 min' }, maxTot: 40, how: 'langsam i.v., nicht mit anderen Substanzen mischen', conc: [['10 mg/ml', 10]] }) }
    ],
    glucagon: [
      { id: 'im', l: 'Hypoglykämie – i.m.', calc: (p) => ({ unit: 'mg', first: p.kg > 25 ? 1 : 0.5, firstTxt: p.kg > 25 ? 'Erwachsene und Kinder > 25 kgKG: 1 mg' : 'Kinder < 25 kgKG: 0,5 mg', rep: NOREP, maxTot: p.kg > 25 ? 1 : 0.5, maxTxt: 'SAA nennt keine Repetition', how: 'i.m.', conc: [['1 mg/ml (Pulver + Lösungsmittel)', 1]] }) },
      { id: 'nasal', l: 'Hypoglykämie – nasal', calc: (p) => ({ stop: p.age < 4 ? 'nasal erst ab 4 Jahren' : '', unit: 'mg', first: 3, rep: NOREP, maxTot: 3, maxTxt: 'SAA nennt keine Repetition', how: '3 mg nasal (Baqsimi®), ein Sprühstoß in ein Nasenloch' }) }
    ],
    glukose: [
      { id: 'iv', l: 'Hypoglykämie – i.v.', calc: (p) => { const d = p.kg > 30 ? [8, 10] : 0.2 * p.kg, t = p.kg > 30 ? 'Erwachsene und Kinder > 30 kgKG: 8–10 g' : kgTxt(0.2, p.kg, 'g');
        return { unit: 'g', first: d, firstTxt: t, rep: { dose: d, every: 'nach BZ-Kontrolle', txt: t }, maxTot: null, maxTxt: 'keine Höchstdosis – nach BZ-Kontrolle wiederholen', how: 'in laufende VEL, sichere intravasale Lage prüfen, max. 20 %ig. RTW: 1. Wahl Glucose 10 % (8–10 g = 80–100 ml – aus der 250- / 500-ml-Flasche Volumen aktiv begrenzen); Glucose 5 % ist Trägerlösung (doppeltes Volumen, freies Wasser). Wache Pat. mit Schluckreflex: oral – beim Schlaganfall erst nach Schluckprüfung', conc: [['Glucose 10 % (0,1 g/ml)', 0.1], ['Glucose 5 % (0,05 g/ml) – nur ausnahmsweise', 0.05]] }; } }
    ],
    nitro: [
      { id: 'sl', l: 'Lungenödem / hypertensiver Notfall – sublingual', calc: (p) => ({ stop: under(p, 12), unit: 'mg', first: 0.4, rep: { dose: 0.4, n: 1, gap: 5, every: 'einmalig nach 5 min' }, maxTot: 0.8, how: '1 Hub sublingual, vorher sicheren i.v.-Zugang legen; nicht bei RRsys < 100 mmHg', conc: [['0,4 mg / Hub', 0.4]], per: 'Hub' }) }
    ],
    heparin: [
      { id: 'iv', l: 'ACS / LAE / arterieller Verschluss – i.v.', calc: () => ({ unit: 'I.E.', first: 5000, rep: NOREP, maxTot: 5000, how: 'i.v.', conc: [['5.000 I.E./ml', 5000], ['25.000 I.E./ml', 25000]] }) }
    ],
    ibuprofen: [
      { id: 'po', l: 'Schmerz (NRS ≥ 3) / Fieber – Saft', calc: (p) => {
        const d = p.kg < 10 ? 50 : p.kg < 16 ? 100 : p.kg < 20 ? 150 : p.kg < 40 ? 200 : 7.5 * p.kg;
        return { stop: (p.age < 0.5 || p.kg < 7 ? 'keine Anwendung unter 6 Monaten / 7 kgKG' : '') || pregKI(p), unit: 'mg', first: d, firstTxt: p.kg >= 40 ? kgTxt(7.5, p.kg, 'mg') : `Gewichtsstufe ${n(p.kg)} kg → ${d} mg`, rep: NOREP, maxTot: d, maxTxt: 'keine Repetition, > 6 h Abstand zur letzten Gabe; Tageshöchstdosis Erwachsene 1.200 mg', how: 'oral als Suspension (Kleinkinder alternativ Supp., gleiche Dosis)', conc: [['Saft 20 mg/ml', 20], ['Saft 40 mg/ml', 40]] };
      } },
      { id: 'iv', l: 'Schmerz (NRS ≥ 3) – i.v.', calc: (p) => ({ stop: under(p, 18, 'i.v. erst ab dem 18. Lebensjahr') || pregKI(p), unit: 'mg', first: 600, rep: NOREP, maxTot: 600, maxTxt: 'keine Repetition im Einsatz; Tageshöchstdosis 1.200 mg', how: 'i.v. als Kurzinfusion', conc: [['6 mg/ml (600 mg / 100 ml)', 6]] }) }
    ],
    ipra: [
      { id: 'inh', l: 'Bronchialobstruktion – vernebelt', calc: (p) => { const d = p.age > 12 ? 0.5 : 0.25, t = p.age > 12 ? 'Pat. > 12 Jahre: 0,5 mg' : 'Pat. 6–12 Jahre: 0,25 mg';
        return { stop: under(p, 6), unit: 'mg', first: d, firstTxt: t, rep: { dose: d, gap: 30, every: 'nach 30 min möglich', txt: t }, maxTot: null, maxTxt: 'SAA nennt keine Höchstdosis', how: 'vernebeln, Maske dicht (nicht in die Augen)', conc: [['250 µg / 2 ml (0,125 mg/ml)', 0.125], ['500 µg / 2 ml (0,25 mg/ml)', 0.25]] }; } }
    ],
    lidocain: [
      { id: 'rea', l: 'Reanimation (VF / pVT) – i.v. / i.o.', calc: (p) => {
        const ad = adult(p), f = ad ? 100 : lim(p.kg, 100), r = ad ? 50 : lim(0.5 * p.kg, 50);
        return { unit: 'mg', first: f, firstTxt: ad ? 'Erwachsene: 100 mg nach dem 3. Schock' : `nach dem 3. Schock: ${kgTxt(1, p.kg, 'mg', 100)}`, rep: { dose: r, n: 1, every: 'nach dem 5. Schock', txt: ad ? 'Erwachsene: 50 mg' : kgTxt(0.5, p.kg, 'mg', 50) }, maxTot: f + r, maxTxt: '1. Gabe + eine Repetition',
          how: 'i.v. / i.o. (gleichwertige Alternative zu Amiodaron)', conc: [['2 % = 20 mg/ml', 20]] };
      } }
    ],
    metoprolol: [
      { id: 'iv', l: 'STEMI mit tachykardem VHF / multiplen VES – i.v.', calc: (p) => ({ stop: under(p, 18), unit: 'mg', first: 2, rep: { seq: [2, 1], every: 'nach Wirkung: zuerst 2 mg, dann 1 mg' }, maxTot: 5, how: 'i.v.; nicht zeitgleich mit Glyceroltrinitrat', conc: [['1 mg/ml (5 mg / 5 ml)', 1]] }) }
    ],
    midazolam: [
      // buccal: nur nach ALTER (SAA-Altersstufen; ab 10 Jahre = Erwachsenendosis 10 mg) – kein Häkchen „Kind“ nötig
      { id: 'buccal', l: 'Krampfanfall – buccal', calc: (p) => {
        const d = p.age < 1 ? 2.5 : p.age < 5 ? 5 : p.age < 10 ? 7.5 : 10, rep = p.age >= 5;
        const band = p.age < 1 ? '3–11 Monate' : p.age < 5 ? '1–4 Jahre' : p.age < 10 ? '5–9 Jahre' : p.age < 18 ? 'ab 10 Jahre' : 'Erwachsene';
        return { stop: p.age < 0.25 ? 'keine Anwendung bei Pat. < 3 Monaten' : '', unit: 'mg', first: d, firstTxt: `${band}: ${n(d)} mg in ${n(d / 5)} ml buccal`,
          rep: rep ? { dose: d, n: 1, every: 'einmalig, wenn der Anfall anhält' } : NOREP, maxTot: rep ? 2 * d : d, maxTxt: rep ? (d === 10 ? '1. Gabe + eine Repetition = Maximaldosis 20 mg' : '1. Gabe + eine Repetition') : 'keine Repetition (unter 5 Jahren)',
          how: 'buccal in die Wangentasche (Buccolam® 5 mg/ml), adäquat hoch dosieren, nicht titrieren', conc: [['5 mg/ml (Buccolam®)', 5]] };
      } },
      // nasal: nur nach GEWICHT (SAA-Gewichtsstufen; > 20 kg = Erwachsenendosis 10 mg) – kein Häkchen „Kind“ nötig
      { id: 'nasal', l: 'Krampfanfall – nasal (MAD)', calc: (p) => {
        const d = p.kg < 10 ? 2.5 : p.kg <= 20 ? 5 : 10, rep = p.kg > 10;
        const band = p.kg < 10 ? 'ab dem 3. Lebensmonat bis 10 kgKG' : p.kg <= 20 ? '10–20 kgKG' : p.age >= 18 ? 'Erwachsene' : '> 20 kgKG';
        return { stop: p.age < 0.25 ? 'keine Anwendung bei Pat. < 3 Monaten' : '', unit: 'mg', first: d, firstTxt: `${band} (${n(p.kg)} kg): ${n(d)} mg nasal${d === 10 ? ' (5 mg je Nasenloch)' : ''}`,
          rep: rep ? { dose: d, n: 1, every: 'einmalig, wenn der Anfall anhält' } : NOREP, maxTot: rep ? 2 * d : d, maxTxt: rep ? (d === 10 ? '1. Gabe + eine Repetition = Maximaldosis 20 mg' : '1. Gabe + eine Repetition') : 'keine Repetition (Repetition erst bei Kindern > 10 kgKG)',
          how: 'nasal über Zerstäuber (MAD), auf beide Nasenlöcher verteilen (max. 1 ml pro Nasenloch)', conc: [['5 mg/ml', 5]] };
      } },
      { id: 'iv', l: 'Krampfanfall – i.v.', calc: (p) => ({ stop: p.age < 0.25 ? 'keine Anwendung bei Pat. < 3 Monaten' : '', unit: 'mg', first: 0.1 * p.kg, firstTxt: kgTxt(0.1, p.kg, 'mg'), rep: { dose: 0.1 * p.kg, n: 1, every: 'einmalig, wenn der Anfall anhält', txt: kgTxt(0.1, p.kg, 'mg') },
        maxTot: lim(0.2 * p.kg, 20), maxTxt: adult(p) ? 'Maximaldosis 20 mg' : 'max. 1 × Repetition, nie über 20 mg', how: 'i.v.', conc: [['1 mg/ml', 1], ['5 mg/ml', 5]] }) },
      { id: 'im', l: 'Krampfanfall – i.m. (Erwachsene)', calc: (p) => ({ stop: !adult(p) ? 'i.m.-Dosis in der SAA nur für Erwachsene – bei Kindern buccal, nasal oder i.v.' : '', unit: 'mg', first: 10, rep: { dose: 10, n: 1, every: 'einmalig, wenn der Anfall anhält' }, maxTot: 20, how: 'i.m.', conc: [['5 mg/ml', 5]] }) },
      { id: 'analgo', l: 'Analgosedierung mit Esketamin – i.v.', calc: (p) => {
        const d = !adult(p) && p.kg <= 50 ? 1 : (p.kg > 50 && p.age <= 60) ? 2 : 1;
        return { stop: underKg(p, 10, 'bei Analgosedierung keine Anwendung < 10 kgKG (ca. 12 Monate)') || pregKI(p), unit: 'mg', first: d, firstTxt: d === 2 ? 'Erwachsene / Jugendliche > 50 kgKG: 2 mg' : !adult(p) && p.kg <= 50 ? 'Kinder > 10 kgKG: 1 mg' : 'Pat. > 60 Jahre und / oder < 50 kgKG: 1 mg',
          rep: NOREP, maxTot: d, maxTxt: 'SAA nennt keine Repetition', how: 'langsam i.v., zusammen mit Esketamin', conc: [['1 mg/ml', 1], ['5 mg/ml', 5]] };
      } }
    ],
    morphin: [
      { id: 'iv', l: 'Starker Schmerz (NRS ≥ 6) – i.v.', calc: (p) => { const d = adult(p) ? 2 : 0.05 * p.kg, t = adult(p) ? 'Erwachsene: 2 mg' : kgTxt(0.05, p.kg, 'mg');
        return { stop: underKg(p, 21, 'keine Anwendung bei Kindern < 21 kgKG (ca. 6 Jahre)'), unit: 'mg', first: d, firstTxt: t, rep: { dose: d, gap: 3, every: 'alle 3–4 min', txt: t }, maxTot: 10, how: 'fraktioniert, langsam i.v. (langsam = weniger Übelkeit)', conc: [['10 mg/ml unverdünnt', 10], ['Beispiel: 10 mg auf 10 ml verdünnt (1 mg/ml)', 1]] }; } }
    ],
    nalbuphin: [
      { id: 'iv', l: 'Starker Schmerz (NRS ≥ 6) – i.v.', calc: (p) => {
        const f = p.age >= 65 ? 0.1 : 0.2, kid = !adult(p), t = `${p.age >= 65 ? 'Pat. ≥ 65 Jahre' : 'Pat. < 65 Jahre'}: ${kgTxt(f, p.kg, 'mg', 20)}`;
        return { stop: underKg(p, 21, 'keine Anwendung bei Kindern < 21 kgKG (ca. 6 Jahre)') || pregKI(p), unit: 'mg', first: f * p.kg, firstTxt: t, rep: kid ? NOREP : { dose: f * p.kg, every: 'nach Wirkung (Ceiling-Effekt: höhere Dosis wirkt nicht stärker)', txt: t },
          maxTot: kid ? lim(f * p.kg, 20) : 20, maxTxt: kid ? 'Kinder und Jugendliche: keine Repetition' : 'Maximaldosis 20 mg', how: 'langsam i.v.', conc: [['10 mg/ml (20 mg / 2 ml)', 10]] };
      } },
      { id: 'nasal', l: 'Starker Schmerz (NRS ≥ 6) – nasal / i.m. / s.c.', calc: (p) => ({ stop: underKg(p, 21, 'keine Anwendung bei Kindern < 21 kgKG (ca. 6 Jahre)') || pregKI(p), unit: 'mg', first: 0.2 * p.kg, firstTxt: kgTxt(0.2, p.kg, 'mg', 20), rep: NOREP, maxTot: 20, maxTxt: 'Maximaldosis 20 mg; SAA nennt für nasal / i.m. keine Repetition', how: 'nasal (MAD), i.m. (schmerzhaft) oder s.c.', conc: [['10 mg/ml', 10]] }) }
    ],
    naloxon: [
      { id: 'iv', l: 'Opioid-Intoxikation – i.v. (nach den primären Maßnahmen)', calc: (p) => { const d = adult(p) ? 0.1 : lim(0.01 * p.kg, 0.1), t = adult(p) ? 'Erwachsene: 0,1 mg' : kgTxt(0.01, p.kg, 'mg', 0.1);
        return { unit: 'mg', first: d, firstTxt: t, rep: { dose: d, gap: 2, every: 'alle 2 min', txt: t }, maxTot: null, maxTxt: 'keine Höchstdosis – titrieren, bis suffiziente Spontanatmung und Schutzreflexe da sind; Wirkung kürzer als das Opioid → überwachen', how: 'fraktioniert, langsam i.v. – vorher Kommandoatmung, O₂, Beutel-Masken-Beatmung', conc: [['0,4 mg/ml unverdünnt', 0.4], ['Beispiel: 0,4 mg auf 4 ml verdünnt (0,1 mg/ml)', 0.1]] }; } }
    ],
    paracetamol: [
      { id: 'rektal', l: 'Schmerz / Fieber (Kind) – rektal', calc: (p) => {
        const d = p.kg <= 12 ? 125 : p.kg <= 25 ? 250 : 500;
        return { stop: p.kg < 7 ? 'Supp. laut SAA erst ab 7 kgKG (6 Monate)' : p.kg > 43 ? 'rektal laut SAA nur bis 43 kgKG – darüber Kurzinfusion' : '', unit: 'mg', first: d, firstTxt: `Gewichtsstufe ${n(p.kg)} kg → ${d} mg`, rep: NOREP, maxTot: d, maxTxt: 'keine Repetition, > 6 h Abstand zur letzten Gabe', how: 'rektal (Supp.)' };
      } },
      { id: 'iv', l: 'Schmerz (NRS ≥ 3) – Kurzinfusion i.v.', calc: (p) => { const d = p.kg > 50 ? 1000 : 15 * p.kg;
        return { stop: p.kg < 15 ? 'Kurzinfusion laut SAA erst ab 15 kgKG' : '', unit: 'mg', first: d, firstTxt: p.kg > 50 ? 'Pat. > 50 kgKG: 1000 mg' : kgTxt(15, p.kg, 'mg'), rep: NOREP, maxTot: d, maxTxt: 'keine Repetition, > 6 h Abstand zur letzten Gabe', how: 'Kurzinfusion über 15 min; nicht benötigte Menge vorher abziehen und verwerfen', conc: [['10 mg/ml (1 g / 100 ml)', 10]] }; } }
    ],
    predni: [
      { id: 'anaph', l: 'Anaphylaxie – i.v.', calc: (p) => { const d = p.age > 12 ? 250 : p.kg >= 30 ? 100 : 50;
        return { stop: p.age <= 12 && p.kg < 15 ? 'unter 15 kgKG in der SAA keine Dosis angegeben' : '', unit: 'mg', first: d, firstTxt: p.age > 12 ? 'Pat. > 12 Jahre: 250 mg' : p.kg >= 30 ? 'Pat. 30–60 kgKG: 100 mg' : 'Pat. 15–30 kgKG: 50 mg', rep: NOREP, maxTot: d, how: 'i.v.', conc: [['50 mg/ml (250 mg / 5 ml)', 50]] }; } },
      { id: 'anaph_rek', l: 'Anaphylaxie – rektal (Kind)', calc: (p) => ({ stop: p.age > 12 ? 'Pat. > 12 Jahre: 250 mg i.v.' : p.kg < 15 ? 'unter 15 kgKG in der SAA keine Dosis angegeben' : '', unit: 'mg', first: 100, rep: NOREP, maxTot: 100, how: 'rektal (Supp. / Rektalkapsel 100 mg)' }) },
      { id: 'obstr', l: 'Bronchialobstruktion – i.v.', calc: (p) => { const d = p.age > 12 ? 80 : lim(2 * p.kg, 80);
        return { unit: 'mg', first: d, firstTxt: p.age > 12 ? 'Pat. > 12 Jahre: 80 mg' : kgTxt(2, p.kg, 'mg', 80), rep: NOREP, maxTot: d, how: 'i.v.', conc: [['50 mg/ml (250 mg / 5 ml)', 50]] }; } },
      { id: 'obstr_rek', l: 'Bronchialobstruktion – rektal (Kind)', calc: (p) => ({ stop: p.age > 12 ? 'Pat. > 12 Jahre: 80 mg i.v.' : '', unit: 'mg', first: 100, rep: NOREP, maxTot: 100, how: 'rektal (Supp. 100 mg)' }) },
      { id: 'krupp', l: 'Pseudokrupp – rektal', calc: () => ({ unit: 'mg', first: 100, rep: NOREP, maxTot: 100, how: 'Kleinkinder: rektal (Supp. 100 mg)' }) }
    ],
    salbu: [
      { id: 'inh', l: 'Bronchialobstruktion – vernebelt', calc: (p) => { const d = p.age > 12 ? 2.5 : 1.25;
        return { stop: under(p, 4, 'keine Anwendung bei Pat. < 4 Jahren (dann Epinephrin vernebeln)'), unit: 'mg', first: d, firstTxt: p.age > 12 ? 'Pat. > 12 Jahre: 2,5 mg' : 'Pat. 4–12 Jahre: 1,25 mg', rep: { dose: d, n: 1, gap: 10, every: 'einmalig nach 10 min' }, maxTot: 2 * d, how: 'vernebeln', conc: [['1,25 mg / 2,5 ml (0,5 mg/ml)', 0.5]] }; } }
    ],
    sauerstoff: [
      { id: 'o2', l: 'Hypoxämie – Zielbereich', calc: (p) => ({ info: [`Ziel-SpO₂: ${p.hyperkap ? '88–92 % (Hyperkapnierisiko)' : '92–96 % (kein Hyperkapnierisiko)'}`, 'Nasenbrille: Fluss < 5 l/min; Gesichtsmaske: Fluss ≥ 5 l/min', 'Hochdosiert 15 l/min ohne Zielwert: kein Pulsoxymetriesignal und kritisch krank (z.B. Kreislaufstillstand), schwere Atemnot, CO-Intoxikation, Tauchunfall', 'Hyperkapnierisiko: COPD, Mukoviszidose, Thoraxdeformität, neuromuskuläre Erkrankung, BMI > 40'] }) }
    ],
    txa: [
      { id: 'iv', l: 'Blutung nach schwerem Trauma im hämorrhagischen Schock – i.v.', calc: (p) => ({ stop: under(p, 6) || pregKI(p), unit: 'mg', first: 15 * p.kg, firstTxt: kgTxt(15, p.kg, 'mg', 1000), rep: NOREP, maxTot: 1000, how: 'langsam i.v. als Kurzinfusion über 15 min – nur innerhalb von 3 h nach Trauma', conc: [['100 mg/ml', 100]] }) }
    ],
    urapidil: [
      { id: 'iv', l: 'Hypertensiver Notfall / Aortensyndrom / Schlaganfall – i.v.', calc: (p) => ({ stop: under(p, 12) || pregKI(p), unit: 'mg', first: 5, rep: { dose: 5, gap: 5, every: 'titriert, ggf. nach 5 min (BPR Hypertensiver Notfall)' }, maxTot: 25, how: 'langsam i.v. (Aorta: Ziel RRsys 100–120; Schlaganfall: nicht unter 180 mmHg)', conc: [['5 mg/ml', 5]] }) }
    ],
    vel: [
      { id: 'iv', l: 'Volumenmangel / Schock – i.v.', calc: (p) => { const d = p.age > 12 ? [500, 1000] : 10 * p.kg, t = p.age > 12 ? 'Pat. > 12 Jahre: 500–1.000 ml' : kgTxt(10, p.kg, 'ml');
        return { unit: 'ml', first: d, firstTxt: t, rep: { dose: d, every: 'nach Kreislaufsituation', txt: t }, maxTot: null, maxTxt: 'keine Höchstdosis – nach Kreislauf (Hypervolämie / Lungenödem vermeiden)', how: 'i.v. / i.o.' }; } }
    ]
  };

  // Je Anwendung: Indikation (Schlüssel in IND), Applikationswege, Patientengruppe (adult / kid / any)
  // → Grundlage für die Dosis-Fragen im Lernmodus (welche Wege sind bei dieser Indikation möglich?)
  const IND = {
    acs: 'akutes Koronarsyndrom', rea: 'Reanimation bei Kammerflimmern (nach dem 3. Schock)', brady: 'instabile Bradykardie',
    kolik: 'kolikartige Bauchschmerzen', nausea: 'Übelkeit und Erbrechen', anaph: 'Anaphylaxie Stadium II mit Atemnot',
    airway: 'Schleimhautschwellung der oberen Atemwege', pain6: 'starke Schmerzen (NRS 8)', pain3: 'Schmerzen (NRS 5)',
    lungenoedem: 'kardiales Lungenödem', hypo: 'Hypoglykämie (BZ 38 mg/dl, Fremdhilfe nötig)', obstr: 'Bronchialobstruktion (Asthmaanfall)',
    stemi_tachy: 'STEMI mit tachykardem Vorhofflimmern (130/min)', krampf: 'Krampfanfall (krampft seit 6 Minuten)',
    analgo: 'Analgosedierung (zusammen mit Esketamin i.v.)', opioid: 'Opioid-Intoxikation mit Atemdepression trotz Beatmung',
    krupp: 'Pseudokrupp', trauma: 'Blutung nach schwerem Trauma im hämorrhagischen Schock', hypert: 'hypertensiver Notfall',
    volumen: 'Volumenmangelschock'
  };
  const META = {
    'ass/iv': ['acs', ['i.v.'], 'adult'], 'ass/po': ['acs', ['oral'], 'adult'],
    'amiodaron/rea': ['rea', ['i.v.', 'i.o.']], 'lidocain/rea': ['rea', ['i.v.', 'i.o.']], 'atropin/iv': ['brady', ['i.v.'], 'adult'],
    'butylscopolamin/iv': ['kolik', ['i.v.']], 'dimenhydrinat/iv': ['nausea', ['i.v.']], 'dimenhydrinat/rek': ['nausea', ['rektal'], 'kid'],
    'dimetinden/iv': ['anaph', ['i.v.']], 'adre/rea': ['rea', ['i.v.', 'i.o.']], 'adre/brady': ['brady', ['i.v.'], 'adult'],
    'adre/im': ['anaph', ['i.m.']], 'adre/neb': ['airway', ['inhalativ']],
    'esketamin/iv': ['pain6', ['i.v.']], 'esketamin/nasal': ['pain6', ['nasal', 'i.m.']], 'fentanyl/iv': ['pain6', ['i.v.']], 'fentanyl/nasal': ['pain6', ['nasal', 'i.m.']],
    'furosemid/iv': ['lungenoedem', ['i.v.'], 'adult'], 'nitro/sl': ['lungenoedem', ['sublingual'], 'adult'],
    'glucagon/im': ['hypo', ['i.m.']], 'glucagon/nasal': ['hypo', ['nasal']], 'glukose/iv': ['hypo', ['i.v.']],
    'heparin/iv': ['acs', ['i.v.'], 'adult'], 'ibuprofen/po': ['pain3', ['oral', 'rektal']], 'ibuprofen/iv': ['pain3', ['i.v.']],
    'ipra/inh': ['obstr', ['inhalativ']], 'metoprolol/iv': ['stemi_tachy', ['i.v.'], 'adult'],
    'midazolam/buccal': ['krampf', ['buccal']], 'midazolam/nasal': ['krampf', ['nasal']], 'midazolam/iv': ['krampf', ['i.v.']], 'midazolam/im': ['krampf', ['i.m.']],
    'midazolam/analgo': ['analgo', ['i.v.']], 'morphin/iv': ['pain6', ['i.v.']], 'nalbuphin/iv': ['pain6', ['i.v.']], 'nalbuphin/nasal': ['pain6', ['nasal', 'i.m.', 's.c.']],
    'naloxon/iv': ['opioid', ['i.v.']], 'paracetamol/rektal': ['pain3', ['rektal'], 'kid'], 'paracetamol/iv': ['pain3', ['i.v.']],
    'predni/anaph': ['anaph', ['i.v.']], 'predni/anaph_rek': ['anaph', ['rektal'], 'kid'], 'predni/obstr': ['obstr', ['i.v.']], 'predni/obstr_rek': ['obstr', ['rektal'], 'kid'],
    'predni/krupp': ['krupp', ['rektal'], 'kid'], 'salbu/inh': ['obstr', ['inhalativ']], 'txa/iv': ['trauma', ['i.v.']],
    'urapidil/iv': ['hypert', ['i.v.'], 'adult'], 'vel/iv': ['volumen', ['i.v.', 'i.o.']]
  };
  const ROUTES = ['i.v.', 'i.o.', 'i.m.', 's.c.', 'nasal', 'buccal', 'sublingual', 'oral', 'rektal', 'inhalativ'];
  Object.entries(D).forEach(([dr, list]) => list.forEach(s => { const m = META[dr + '/' + s.id]; if (m) { s.ind = m[0]; s.routes = m[1]; s.who = m[2] || 'any'; } }));
  // Anwendungen mit Kinderdosis, aber ohne Altersgrenze in der SAA („Kinder“ / „Erwachsene“) → Häkchen „Kind“ im Tab Einsatz
  // (Midazolam buccal / nasal nicht: dort gibt die SAA Alters- bzw. Gewichtsstufen vor → automatisch)
  const KIDBOX = ['amiodaron/rea', 'lidocain/rea', 'adre/rea', 'midazolam/iv', 'midazolam/im', 'midazolam/analgo', 'morphin/iv', 'nalbuphin/iv', 'naloxon/iv'];
  KIDBOX.forEach(k => { const [dr, id] = k.split('/'); const s = (D[dr] || []).find(x => x.id === id); if (s) s.kidBox = true; });

  // Kombinationen (kombi), Alternativen (alt), nicht zusammen (cave), Gegenmittel (antidot).
  // s: bevorzugte Anwendung je Medikament beim Sprung.
  const COMBOS = [
    { ids: ['esketamin', 'midazolam'], s: { esketamin: 'iv', midazolam: 'analgo' }, kind: 'kombi', t: 'Analgosedierung: Esketamin i.v. + Midazolam i.v. (SAA: Kombination bei i.v.-Gabe empfohlen)' },
    { ids: ['morphin', 'dimenhydrinat'], kind: 'kombi', t: 'Übelkeit / Erbrechen unter Opioid: Dimenhydrinat (nicht als Prophylaxe)' },
    { ids: ['fentanyl', 'dimenhydrinat'], kind: 'kombi', t: 'Übelkeit / Erbrechen unter Opioid: Dimenhydrinat' },
    { ids: ['nalbuphin', 'dimenhydrinat'], kind: 'kombi', t: 'Übelkeit / Erbrechen unter Opioid: Dimenhydrinat' },
    { ids: ['morphin', 'naloxon'], kind: 'antidot', t: 'Opioid-Überdosierung: Kommandoatmung, O₂, Beatmung – ultima ratio Naloxon titrieren' },
    { ids: ['fentanyl', 'naloxon'], kind: 'antidot', t: 'Opioid-Überdosierung: Kommandoatmung, O₂, Beatmung – ultima ratio Naloxon titrieren' },
    { ids: ['nalbuphin', 'naloxon'], kind: 'antidot', t: 'Opioid-Überdosierung: Kommandoatmung, O₂, Beatmung – ultima ratio Naloxon titrieren' },
    { ids: ['adre', 'dimetinden', 'predni', 'salbu'], s: { adre: 'im', predni: 'anaph' }, kind: 'kombi', t: 'Anaphylaxie (BPR S. 118): zuerst Epinephrin i.m., dann Dimetinden und Prednisolon, bei Bronchospasmus Salbutamol' },
    { ids: ['salbu', 'ipra', 'predni'], s: { predni: 'obstr' }, kind: 'kombi', t: 'Bronchialobstruktion (BPR S. 123): Salbutamol + Ipratropiumbromid vernebeln, Prednisolon' },
    { ids: ['ass', 'heparin', 'morphin'], kind: 'kombi', t: 'ACS (BPR S. 116): ASS + Heparin, Opioid bevorzugt Morphin, ggf. Antiemetikum' },
    { ids: ['metoprolol', 'nitro'], kind: 'cave', t: 'Metoprolol und Glyceroltrinitrat senken beide den Blutdruck – nicht zeitgleich geben' },
    { ids: ['nitro', 'furosemid'], kind: 'kombi', t: 'Kardiales Lungenödem (BPR S. 143): Glyceroltrinitrat + Furosemid' },
    { ids: ['glukose', 'vel'], s: { vel: 'iv' }, kind: 'kombi', t: 'Glucose i.v. nur zusammen mit einlaufender VEL (max. 20 %ig)' },
    { ids: ['glukose', 'glucagon'], kind: 'alt', t: 'Hypoglykämie: Glucose i.v.; ohne Zugang Glucagon i.m. / nasal' },
    { ids: ['amiodaron', 'lidocain'], kind: 'alt', t: 'Amiodaron ODER Lidocain – gleichwertig, nicht beides geben' },
    { ids: ['adre', 'amiodaron', 'lidocain'], s: { adre: 'rea' }, kind: 'kombi', t: 'Reanimation bei VF / pVT: Epinephrin + Amiodaron (oder Lidocain) nach dem 3. Schock' },
    { ids: ['atropin', 'adre'], s: { adre: 'brady' }, kind: 'alt', t: 'Instabile Bradykardie: Atropin wirkungslos → Wechsel auf Epinephrin-Bolus 5 µg' },
    { ids: ['txa', 'vel'], kind: 'kombi', t: 'Kritische Blutung / Polytrauma: Tranexamsäure + VEL (möglichst nach Blutstillung)' },
    { ids: ['midazolam', 'paracetamol', 'ibuprofen'], s: { midazolam: 'buccal', paracetamol: 'rektal', ibuprofen: 'po' }, kind: 'kombi', t: 'Fieberkrampf (BPR Krampfanfall Kind S. 147): Midazolam, danach bei Fieber Paracetamol oder Ibuprofen' },
    { ids: ['paracetamol', 'ibuprofen'], kind: 'alt', t: 'Paracetamol oder Ibuprofen – jeweils > 6 h Abstand zur letzten Gabe beachten' }
  ];
  const COMBO_KIND = { kombi: 'Kombination', alt: 'Alternative', cave: 'Nicht zusammen', antidot: 'Gegenmittel' };
  const combosFor = (id) => COMBOS.filter(c => c.ids.includes(id)).map(c => ({ ...c, others: c.ids.filter(x => x !== id).map(x => ({ id: x, s: (c.s || {})[x] || null })) }));

  // Knöpfe in den Fällen → Anwendung(en). s: Liste der wählbaren Wege (oder Funktion des Falls).
  // lk: Beschriftung ohne Dosis, solange die Dosisabfrage an ist.
  const ACT_DOSE = {
    ass: { d: 'ass', s: ['iv'], lk: 'Acetylsalicylsäure i.v.' },
    heparin: { d: 'heparin', s: ['iv'], lk: 'Heparin i.v.' },
    nitro: { d: 'nitro', s: ['sl'], lk: 'Glyceroltrinitrat s.l.' },
    salbu: { d: 'salbu', s: ['inh'], lk: 'Salbutamol vernebelt' },
    ipra: { d: 'ipra', s: ['inh'], lk: 'Ipratropiumbromid vernebelt' },
    predni: { d: 'predni', s: (c) => /anaph|aproblem/.test(c.id) || c.cat === 'Allergie' ? ['anaph'] : ['obstr'], lk: 'Prednisolon i.v.' },
    adre_im: { d: 'adre', s: ['im'], lk: 'Adrenalin i.m.' },
    dimetinden: { d: 'dimetinden', s: ['iv'], lk: 'Dimetinden i.v.' },
    glukose: { d: 'glukose', s: ['iv'], lk: 'Glucose 10 % i.v. (in laufende VEL)' },
    txa: { d: 'txa', s: ['iv'], lk: 'Tranexamsäure i.v.' },
    esketamin_nasal: { d: 'esketamin', s: ['nasal'], lk: 'Esketamin nasal (MAD) / i.m.' },
    esketamin: { d: 'esketamin', s: ['iv'], lk: 'Esketamin i.v. (Analgesie)' },
    paracetamol: { d: 'paracetamol', s: ['iv'], lk: 'Paracetamol i.v. (Kurzinfusion)' },
    dimenhydrinat: { d: 'dimenhydrinat', s: ['iv'], lk: 'Dimenhydrinat i.v.' },
    nalbuphin: { d: 'nalbuphin', s: ['iv'], lk: 'Nalbuphin i.v.' },
    butylscop: { d: 'butylscopolamin', s: ['iv'], lk: 'Butylscopolamin i.v.' },
    morphin: { d: 'morphin', s: ['iv'], lk: 'Morphin i.v. (fraktioniert)' },
    fentanyl: { d: 'fentanyl', s: ['iv'], lk: 'Fentanyl i.v. (fraktioniert)' },
    midazolam: { d: 'midazolam', s: ['nasal'], lk: 'Midazolam nasal (Krampfanfall)' },
    midazolam_kind: { d: 'midazolam', s: (c) => c.id === 'verbrennung_kind' ? ['analgo'] : ['buccal', 'nasal'], lk: 'Midazolam Kind (buccal / nasal)' },
    midazolam_buccal: { d: 'midazolam', s: ['buccal'], lk: 'Midazolam buccal (Krampfanfall)' },
    midazolam_iv: { d: 'midazolam', s: ['iv'], lk: 'Midazolam i.v. (Krampfanfall)' },
    midazolam_im: { d: 'midazolam', s: ['im'], lk: 'Midazolam i.m. (Krampfanfall)' },
    midazolam_analgo: { d: 'midazolam', s: ['analgo'], lk: 'Midazolam i.v. (Analgosedierung)' },
    adre_neb: { d: 'adre', s: ['neb'], lk: 'Adrenalin vernebelt' },
    adre_brady: { d: 'adre', s: ['brady'], lk: 'Adrenalin Bolus i.v. (Bradykardie)' },
    adre_rea: { d: 'adre', s: ['rea'], lk: 'Adrenalin i.v. / i.o. (Reanimation)' },
    amiodaron: { d: 'amiodaron', s: ['rea'], lk: 'Amiodaron i.v. / i.o. (Reanimation)' },
    lidocain: { d: 'lidocain', s: ['rea'], lk: 'Lidocain i.v. / i.o. (Reanimation)' },
    metoprolol: { d: 'metoprolol', s: ['iv'], lk: 'Metoprolol i.v.' },
    ass_oral: { d: 'ass', s: ['po'], lk: 'Acetylsalicylsäure oral' },
    fentanyl_nasal: { d: 'fentanyl', s: ['nasal'], lk: 'Fentanyl nasal / i.m.' },
    nalbuphin_nasal: { d: 'nalbuphin', s: ['nasal'], lk: 'Nalbuphin nasal / i.m.' },
    glucagon_nasal: { d: 'glucagon', s: ['nasal'], lk: 'Glucagon nasal' },
    dimenhydrinat_rek: { d: 'dimenhydrinat', s: ['rek'], lk: 'Dimenhydrinat rektal' },
    ibuprofen: { d: 'ibuprofen', s: ['po'], lk: 'Ibuprofen p.o. / Supp.' },
    ibuprofen_iv: { d: 'ibuprofen', s: ['iv'], lk: 'Ibuprofen i.v.' },
    atropin: { d: 'atropin', s: ['iv'], lk: 'Atropin i.v.' },
    urapidil: { d: 'urapidil', s: ['iv'], lk: 'Urapidil i.v. (titriert)' },
    furosemid: { d: 'furosemid', s: ['iv'], lk: 'Furosemid i.v.' },
    naloxon: { d: 'naloxon', s: ['iv'], lk: 'Naloxon i.v. (fraktioniert)' },
    glucagon: { d: 'glucagon', s: ['im'], lk: 'Glucagon i.m.' },
    prednison_rek: { d: 'predni', s: (c) => /krupp|epiglottitis/.test(c.id) ? ['krupp'] : /anaph|aproblem/.test(c.id) || c.cat === 'Allergie' ? ['anaph_rek'] : ['obstr_rek'], lk: 'Prednisolon rektal' },
    fieber_rek: { d: 'paracetamol', s: ['rektal'], lk: 'Paracetamol rektal' },
    vel: { d: 'vel', s: ['iv'], lk: 'Infusion VEL' }
  };

  // Patient eines Falls: Alter aus der Alarmmeldung, Gewicht aus c.kg / Text „… kg“ oder geschätzt
  function casePatient(c) {
    const txt = `${c.alarm} ${c.scene}`;
    let age = null, m;
    if ((m = c.alarm.match(/(\d+)\s*Jahre/))) age = +m[1];
    else if ((m = c.alarm.match(/(\d+)\s*Monate/))) age = +m[1] / 12;
    else if ((m = c.alarm.match(/(\d+)\s*Wochen/))) age = +m[1] / 52;
    let kg = c.kg || null, kgSrc = 'Angabe im Fall';
    if (!kg && (m = c.scene.match(/(\d+)\s*kg\b/))) kg = +m[1];
    if (!kg) { kg = age != null && age < 18 ? estKg(age) : /weiblich/.test(c.alarm) ? 70 : 80; kgSrc = 'geschätzt'; }
    const preg = /schwanger/i.test(txt) || (c.kits || []).some(k => k === 'schwanger' || k === 'geburt');
    return { age: age == null ? 40 : age, ageKnown: age != null, kg, kgSrc, preg, hyperkap: c.id === 'copd' };
  }

  const pair = (x) => Array.isArray(x) ? [x[0], x[1]] : [x, x];
  // Dosis berechnen: Anwendung + Patient → 1. Gabe, Repetition, Höchstdosis, Schema – alles auf die Höchstdosis begrenzt
  function doseFor(drugId, schemeId, p) {
    const sc = (D[drugId] || []).find(s => s.id === schemeId); if (!sc) return null;
    const r = sc.calc(p) || {};
    if (r.info) return { ...r, scheme: sc };
    const max = r.maxTot != null ? exact(r.maxTot) : null;
    const cap = (x, rest) => exact(rest != null ? Math.min(x, rest) : x);
    let [lo, hi] = pair(r.first); lo = cap(lo, max); hi = cap(hi, max);
    const capped = max != null && pair(r.first)[1] > max + 1e-9;
    // Repetitionsdosis Nr. k (1-basiert), ungekappt
    const repRaw = (k) => !r.rep ? null : r.rep.seq ? (k <= r.rep.seq.length ? pair(r.rep.seq[k - 1]) : null) : pair(r.rep.dose);
    const repMaxN = !r.rep ? 0 : r.rep.seq ? Math.min(r.rep.n != null ? r.rep.n : 99, r.rep.seq.length) : r.rep.n;
    // Dosierschema mit Standardwerten (obere Dosis), bis Höchstdosis / Anzahl erreicht – nie darüber
    const plan = [];
    if (max != null || repMaxN != null) {
      let sum = hi; plan.push({ k: 0, d: hi, sum });
      for (let k = 1; k <= (repMaxN != null ? repMaxN : 50); k++) {
        const rr = repRaw(k); if (!rr) break;
        const rest = max != null ? exact(max - sum) : null; if (rest != null && rest <= 1e-9) break;
        const d = cap(rr[1], rest); sum = exact(sum + d); plan.push({ k, d, sum, capped: rest != null && rr[1] > rest + 1e-9 });
      }
    }
    return { ...r, scheme: sc, unit: r.unit, lo, hi, capped, maxTot: max, repRaw, repMaxN, plan,
      vols: (r.conc || []).map(([l, c]) => ({ l, c, from: lo / c, to: hi / c })) };
  }
  // Erwartete Dosis für die k-te Gabe (0 = 1. Gabe) bei bisher gegebener Menge prev → [lo, hi] oder Grund
  function expectedDose(res, k, prev) {
    if (k === 0) return { lo: res.lo, hi: res.hi };
    if (!res.rep) return { none: 'laut SAA keine Repetition' };
    if (res.repMaxN != null && k > res.repMaxN) return { none: `laut SAA höchstens ${res.repMaxN} Repetition${res.repMaxN > 1 ? 'en' : ''}` };
    const rr = res.repRaw(k); if (!rr) return { none: 'laut SAA keine weitere Repetition' };
    const rest = res.maxTot != null ? exact(res.maxTot - prev) : null;
    if (rest != null && rest <= 1e-9) return { none: `Höchstdosis ${n(res.maxTot)} ${res.unit} ist bereits erreicht` };
    const c = (x) => exact(rest != null ? Math.min(x, rest) : x);
    return { lo: c(rr[0]), hi: c(rr[1]) };
  }
  // Eingabe prüfen: 'ok' (± 10 %), 'low', 'high'
  function judge(range, val) {
    if (val == null || isNaN(val)) return null;
    if (val > range.hi * 1.1 + 1e-9) return 'high';
    if (val < range.lo * 0.9 - 1e-9) return 'low';
    return 'ok';
  }
  const fmtRange = (lo, hi, u) => Math.abs(lo - hi) < 1e-9 ? `${n(lo)} ${u}` : `${n(lo)}–${n(hi)} ${u}`;
  const fmtDose = (res) => fmtRange(res.lo, res.hi, res.unit);
  const fmtVol = (v, per = 'ml') => Math.abs(v.from - v.to) < 1e-9 ? `${n(v.from)} ${per}` : `${n(v.from)}–${n(v.to)} ${per}`;
  // Kritik 21, F27: Volumen, das man aufziehen kann (nur Anzeige, die mg-Dosis bleibt genau).
  // Schritte wie auf der Spritze: < 1 ml 0,01 · 1–10 ml 0,1 · > 10 ml ganze ml. Nie über max (Höchstdosis als Volumen), dann abrunden.
  // Weicht das um mehr als 5 % ab, zählt der halbe Schritt (1,08 → 1,05 ml); reicht auch das nicht, bleibt der genaue Wert stehen (0,055 ml).
  function drawVol(x, max) {
    if (!(x > 0)) return x;
    const st = x < 1 ? 0.01 : x <= 10 ? 0.1 : 1;
    for (const s of [st, st / 2]) {
      const q = exact(x / s); let y = exact(Math.round(q) * s); if (max != null && y > max + 1e-9) y = exact(Math.floor(q) * s);
      if (Math.abs(y - x) <= 0.05 * x + 1e-9) return y;
    }
    return exact(x);
  }
  // Volumen als Text: { t: '≈ 0,38 ml', genau: '0,375 ml' }, bei glatten Werten { t: '0,4 ml', genau: '' }; v = { from, to, c }, max = Höchstdosis (Menge)
  function drawTxt(v, per = 'ml', max = null) {
    if (per !== 'ml') return { t: fmtVol(v, per), genau: '' };
    const m = max != null && v.c ? max / v.c : null, a = drawVol(v.from, m), b = drawVol(v.to, m), g = fmtVol(v, per), t = fmtVol({ from: a, to: b }, per);
    return t === g ? { t, genau: '' } : { t: '≈ ' + t, genau: g };
  }

  // Ampulle auf dem RTW zuerst (data/rtw-koeln.js, conc): nennt die SAA mehrere Konzentrationen, steht die an Bord vorn.
  // → { vs: Volumen in dieser Reihenfolge, on: Konzentration an Bord, mark: true = RTW kennzeichnen }; für Dosisrechner und Fälle
  function rtwVols(drugId, vols = []) {
    const on = ((window.ET_RTW || {}).conc || {})[drugId], mark = on != null && vols.length > 1 && vols.some(v => v.c === on);
    return { on, mark, vs: mark ? vols.slice().sort((a, b) => (b.c === on) - (a.c === on)) : vols };
  }

  // Kritik 22, F7: Milligramm, die zum aufziehbaren Volumen passen (0,38 ml × 25 mg/ml = 9,5 mg statt 9,375 mg). Nur Anzeige:
  // Rechenweg, Bewertung im Fall und Dosis-Fragen bleiben genau. Nie über max. Eindeutige Ampulle (RTW oder nur eine) zählt,
  // sonst die Konzentration mit der kleinsten Abweichung; ohne Volumen in ml (Tablette, Hub) bleibt der genaue Wert.
  // Nur krumme Werte (Nachkommastelle und mindestens 3 Ziffern) und nur, wenn das Ergebnis einfacher wird: 40 mg, 6,3 mg und 945 mg bleiben.
  const ziffern = (x) => n(x).replace(/[^\d]/g, '').replace(/^0+/, '').length;
  function drawAmount(drugId, res, x, max = res.maxTot) {
    if (max != null && x > max) x = exact(Math.max(0, max));   // Rest bis zur Höchstdosis nach einer aufgerundeten 1. Gabe
    if (!(x > 0) || (res.per || 'ml') !== 'ml' || !(res.vols || []).length || Number.isInteger(exact(x)) || ziffern(x) < 3) return x;
    const { vs, mark } = rtwVols(drugId, res.vols);
    const y = (mark ? vs.slice(0, 1) : vs).map(v => exact(drawVol(x / v.c, max != null ? max / v.c : null) * v.c)).sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0];
    return ziffern(y) < ziffern(x) ? y : x;
  }
  // → { t: '≈ 9,5 mg', genau: '9,375 mg' }, bei glatten Werten { t: '10 mg', genau: '' }
  function drawDose(drugId, res, lo = res.lo, hi = res.hi, max = res.maxTot) {
    const g = fmtRange(lo, hi, res.unit), t = fmtRange(drawAmount(drugId, res, lo, max), drawAmount(drugId, res, hi, max), res.unit);
    return t === g ? { t, genau: '' } : { t: '≈ ' + t, genau: g };
  }

  window.ET_DOSIS = { drawAmount, drawDose, rtwVols, drawVol, drawTxt, D, IND, ROUTES, ACT_DOSE, COMBOS, COMBO_KIND, combosFor, estKg, estAge, casePatient, doseFor, expectedDose, judge, fmtDose, fmtRange, fmtVol, n, ageTxt };
})();
