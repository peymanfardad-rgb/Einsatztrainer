/* Hinweise „RTW Köln“: was die Bestückung des Kölner RTW (Crafter ab 2023) tatsächlich an Bord hat.
 * Entscheidung des Nutzers (20.12.2026, Option A): Die App lehrt weiter allgemein nach SAA/BPR 2025 (Prüfungsstandard);
 * wo das Kölner Fahrzeug abweicht, zeigt die App nur einen kurzen Zusatzhinweis (Medikamentenseite, Invasive Maßnahmen).
 * Quellen (Sources/Rettungsmittel): Medikamentenliste RTW V.2.6 (16.07.2026), Bestückung RTW V.2.2 (30.11.2026),
 * Notfallrucksack Kreislauf & Beatmung V.1.3 (13.03.2026), Kindernotfalltasche V.1.3 (30.11.2026).
 * Diese Hinweise sind keine SAA-Regel und erscheinen nicht auf Karteikarten.
 */
window.ET_RTW = {
  name: 'RTW Köln',
  src: 'Bestückungslisten BF Köln (Medikamentenliste RTW V.2.6, Bestückung RTW V.2.2, Notfallrucksack V.1.3, Kindernotfalltasche V.1.3)',
  drugs: {
    ass: 'ASS 500 mg als Granulat, Kautablette und Pulver i.v. Die Kölner Medikamentenliste bevorzugt oral (i.v. nur, wenn oral nicht möglich ist). Die BPR ACS nennt ASS i.v. (S. 117), die SAA beides (S. 43). Für 200 mg oral ist nur 500 mg an Bord: Klär auf der Wache, wie ihr abmesst.',
    atropin: 'Atropin 0,5 mg/ml.',
    dimenhydrinat: 'Dimenhydrinat nur als Ampulle 62 mg / 10 ml, keine Zäpfchen.',
    esketamin: 'Esketamin nur 50 mg / 2 ml (25 mg/ml) – in der Liste als „neue Konzentration“ markiert; keine 5-mg/ml-Ampulle an Bord.',
    fentanyl: 'Fentanyl ist nicht auf dem RTW (Medikamentenliste RTW).',
    morphin: 'Morphin ist nicht auf dem RTW (Medikamentenliste RTW).',
    ibuprofen: 'Ibuprofen ist nicht auf dem RTW (Medikamentenliste RTW). Für Kinder: Paracetamol-Zäpfchen 125 mg / 250 mg.',
    glucagon: 'Nur Glucagon 1 mg i.m. (Pulver + 1 ml Lösungsmittel), kein nasales Glucagon.',
    glukose: 'Glukose 10 % (10 g / 100 ml) und Glukose 5 % (5 g / 100 ml, nur als Trägerlösung für Amiodaron oder Magnesium).',
    midazolam: 'Midazolam nur 5 mg/ml (Ampullen und Applikationsspritze) sowie buccale Fertigspritzen 2,5 mg / 0,5 ml – keine 1-mg/ml-Ampulle an Bord. Die SAA nennt 1 mg/ml für i.v. und 5 mg/ml für nasal / i.m. – mit 5 mg/ml ist das Volumen i.v. nur ein Fünftel.',
    paracetamol: 'Paracetamol 10 mg/ml i.v. sowie Zäpfchen 125 mg und 250 mg.',
    predni: 'Prednisolon 250 mg (Pulver + 5 ml) und Prednison-Zäpfchen 100 mg.',
    ipra: 'Ipratropiumbromid 0,25 mg/ml (Fertiginhalat).',
    lidocain: 'Lidocain 2 % (100 mg / 5 ml).'
  },
  // Kritik 21, F1/F3: welche Konzentration (Menge je ml, wie conc in data/dosis.js) an Bord ist – nur wo die SAA mehrere nennt.
  // Der Dosisrechner zeigt dieses Volumen zuerst („bei 5 mg/ml (RTW)“) und die anderen als „nicht an Bord“.
  conc: { atropin: 0.5, esketamin: 25, heparin: 5000, ipra: 0.25, midazolam: 5 },
  // Kritik 21, F36: Hinweis schon an der Wahl des Weges (vor Kontraindikationen und Dosis), weil er den Weg betrifft
  oben: ['ass'],
  // Kritik 14, F3: nicht an Bord → Alternativen auf dem RTW (Chips direkt unter der Dosis); l = Beschriftung vor den Chips
  alt: {
    fentanyl: { l: 'Analgesie auf dem RTW', ids: ['nalbuphin', 'esketamin', 'paracetamol'] },
    morphin: { l: 'Analgesie auf dem RTW', ids: ['nalbuphin', 'esketamin', 'paracetamol'] },
    ibuprofen: { l: 'Auf dem RTW stattdessen', ids: ['paracetamol'] }
  },
  inv: {
    ega: 'Kein i-gel an Bord: Erwachsene Larynxtubus Gr. 3 / 4 / 5 (Fach 13 und Rucksack Beatmung), Kinder Larynxmasken Gr. 1–3 in der Kindernotfalltasche („neu statt Larynxtuben“).',
    igel: 'Auf dem RTW Köln gibt es kein i-gel – Erwachsene: Larynxtubus Gr. 3 / 4 / 5, Kinder: Larynxmasken Gr. 1–3.',
    ltsd: 'Larynxtubus Gr. 3 / 4 / 5 mit Blockerspritze, Cuffdruckmesser, Beißblock und Magensonde CH 18 (Rucksack Beatmung, Fach 13).',
    lmad: 'Larynxmasken Gr. 1, 1,5, 2, 2,5 und 3 in der Kindernotfalltasche.',
    io: 'EZ-IO-Bohrer mit Nadeln rot (15 mm), blau (25 mm) und gelb (45 mm) im Rucksack Kreislauf; Ersatznadeln in Fach 9.',
    nasal: '2 Nasalzerstäuber (MAD) im Rucksack Kreislauf und in Fach 6.',
    tourniquet: 'Tourniquet im Rucksack (1) und in Fach 16 (2); dazu Celox Rapid (Hämostyptikum) und Israeli-Bandage im Rucksack Kreislauf.',
    becken: 'Beckenschlinge in den Größen S, M und L (Fach 11).',
    entlastung: 'Thoraxdekompressionsnadel und Chest Seal im Rucksack Beatmung; 2 weitere Chest Seals in Fach 15.',
    achse: 'Schaufeltrage, Vakuummatratze, Rettungskorsett und Halskrausen (Außenfach G2) – kein Spineboard in der Liste.'
  }
};
