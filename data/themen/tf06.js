/* Themenfeld 6: Neurologische, metabolische, abdominelle & toxikologische Notfälle – ausgearbeitet am 06.12.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquelle: Sources/Themenfelder/Themenfeld_6_….pdf (Kompendium, 26 PDF-Seiten; Text in Sources/_Text/Themenfeld_6.txt):
 * Block 1 Schlaganfall S. 4–6, Block 2 Krampfanfall S. 7–9, Block 3 Endokrinologie S. 10–12, Block 4 Abdomen/Urologie S. 13–15,
 * Block 5 Toxikologie S. 16–18, Block 6 Anaphylaxie S. 19–21, Antwort-Block S. 22–26.
 * Werte abgeglichen mit den SAA-geprüften App-Daten (data/drugs.js, data/dosis.js, data/krankheitsbilder/) und dem SAA/BPR-Text
 * (BPR Schmerzen S. 104, Aortensyndrom S. 114, Anaphylaxie S. 118, Hyperglykämie S. 129–130, Hypoglykämie S. 133, Intoxikation S. 141,
 * Krampfanfall S. 145/147, Schlaganfall S. 155–156). Abweichungen des Kompendiums (als Prüfungsfalle gelehrt, SAA-Wert gilt):
 * – Ziel-SpO₂ 94–98 % auch beim Krampfanfall (SAA Sauerstoff 92–96 %; 94–98 % nur beim Schlaganfall / neurologischen Defizit)
 * – Urapidil-KI „Kinder < 6 J.“ (SAA: keine Anwendung < 12 Jahren)
 * – Glucose 8–12 g pauschal (SAA Glucose 8–10 g; nur der BPR Schlaganfall nennt 8–12 g – die App lehrt auch dort 8–10 g, Schnittmenge)
 * – Prednisolon bei Anaphylaxie Kind „2 mg/kg i.v., max. 80 mg“ (das ist die Dosis der Bronchialobstruktion; SAA Anaphylaxie:
 *   15–30 kgKG 50 mg i.v., 30–60 kgKG 100 mg i.v., alternativ 100 mg rektal; > 12 J. 250 mg)
 * – VEL Kind 20 ml/kgKG bzw. „10 ml/kgKG/h“ (SAA VEL: Pat. ≤ 12 J. 10 ml/kgKG, Repetition möglich)
 * – Butylscopolamin-KI „Prostatahyperplasie“ (SAA: Harnverhalt nur Vorsicht; KI u.a. Tachyarrhythmie, Engwinkelglaukom, Ileus, Schwangerschaft)
 * – Morphin-KI „RRsys < 90“ (nicht in der SAA-KI-Liste)
 * – „Transportverweigerung nach Naloxon unzulässig“ (rechtlich zu absolut: einwilligungsfähige Pat. dürfen ablehnen – Aufklärung, NA, Doku)
 * – BPR Anaphylaxie: Epinephrin i.m. schon bei A-, B-, C- ODER D-Problem (Kompendium nennt nur A/B/C). */
window.ET_LERN.quellen.TF6 = 'Themenfeld-6-Kompendium (Sources/Themenfelder)';
window.ET_LERN.themen.push(
  // ======================= 6.1 Neurologische Notfälle =======================
  {
    sub: 'tf6-neuro', stand: '06.12.2026',
    kurz: 'Schlaganfall und Krampfanfall: **Time is Brain**. Bei jedem neurologischen Defizit wird der **Blutzucker** gemessen, der Symptombeginn (**Last-Seen-Well**) gesichert und der Blutdruck nach festen BPR-Grenzen behandelt – nicht nach Gefühl.',
    abschnitte: [
      { t: 'Schlaganfall: Formen und Penumbra', p: [
        '**Ischämisch** ca. 80–85 % (Gerinnsel, z. B. aus dem Herzen bei **Vorhofflimmern**, oder verkalkte Gefäße), **intrazerebrale Blutung (ICB)** ca. 15 %, **Subarachnoidalblutung (SAB)** ca. 5 % – präklinisch **nicht sicher unterscheidbar** (nur CT / MRT).',
        'Die **TIA** wird präklinisch wie ein Infarkt behandelt: Ein erneuter Verschluss droht jederzeit.',
        '**Infarktkern** (Hirndurchblutung < 10–12 ml/100 g/min): ATP-Mangel, Na⁺/K⁺-ATPase versagt → zytotoxisches Ödem, Zelltod (~1,9 Mio. Neurone pro Minute).',
        '**Penumbra** (12–22 ml/100 g/min): Funktion erloschen, Struktur noch erhalten – **rettbares Gewebe**. Die Autoregulation ist gelähmt, die Durchblutung hängt passiv vom Blutdruck ab (**Erfordernishochdruck**).',
        'Bei Blutungen steigt der Hirndruck (Monro-Kellie): **CPP = MAP − ICP**. Drohende Einklemmung: **Cushing-Trias** (Hypertonie, Bradykardie, pathologische Atmung) und einseitig weite Pupille.'
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 4' },
      { t: 'Leitsymptome nach Stromgebiet', p: ['Die Bahnen für Bewegung und Gefühl **kreuzen**: Ist die **linke** Hirnhälfte betroffen, zeigt sich die Lähmung **rechts**. Das Sprachzentrum liegt meist **links**.'], tab: [['Gebiet', 'Typische Zeichen'],
        ['vorne (A. cerebri media)', 'kontralaterale, arm- / gesichtsbetonte Hemiparese, Fazialisparese, Sensibilitätsstörung; links **Aphasie**, rechts **Neglect**'],
        ['hinten (vertebrobasilär)', 'Drehschwindel, **Ataxie**, Doppelbilder, Hemianopsie, Dysarthrie, rasche Vigilanzminderung'],
        ['SAB', 'perakuter **Vernichtungskopfschmerz**, Meningismus, Übelkeit / Erbrechen, Bewusstseinstrübung']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 4–5' },
      { t: 'BE-FAST', tab: [['Buchstabe', 'Prüfung', 'Auffällig'],
        ['B Balance', 'Gang- / Standprüfung', 'neue Gleichgewichtsstörung, Schwindel, Ataxie'],
        ['E Eyes', 'nach Sehstörung fragen', 'Doppelbilder, Sehverlust, Gesichtsfeldausfall'],
        ['F Face', 'lächeln, Zähne zeigen', 'hängender Mundwinkel'],
        ['A Arms', 'Arm-Vorhalteversuch (10 s)', 'einseitiges Absinken / Pronation'],
        ['S Speech', 'Satz nachsprechen', 'verwaschen (Dysarthrie) oder Wortfindungsstörung (Aphasie)'],
        ['T Time', 'Symptombeginn erfragen', '**Last-Seen-Well** dokumentieren – 1 auffällige Kategorie = V.a. Schlaganfall']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 5; SAA/BPR 2025, PDF-S. 155' },
      { t: 'Versorgung nach BPR Schlaganfall', tab: [['Situation', 'Maßnahme (SAA/BPR 2025)'],
        ['Sauerstoff', 'titrierend, **Ziel-SpO₂ 94–98 %** (Sonderfall Schlaganfall / neurologisches Defizit)'],
        ['Lagerung / Zugang', 'Oberkörper 30°, Kopf mittig; Zugang und RR-Manschette am **nicht gelähmten Arm**, **keine i.m.-Injektion**'],
        ['BZ < 60 mg/dl', 'Glucose i.v. **8–10 g** = 80–100 ml Glucose 10 % (BPR Schlaganfall nennt 8–12 g; 8–10 g erfüllt SAA und BPR); nicht oral vor Schluckprüfung'],
        ['RRsys < 120 mmHg', '**500 ml VEL** i.v. (Cave Herzinsuffizienz)'],
        ['RR ≤ 220/120 mmHg', '**tolerieren** – nicht senken'],
        ['RRsys > 220 und / oder RRdia > 120', '**Urapidil 5 mg** langsam i.v., Repetition möglich, max. 25 mg – Ziel 180–200 mmHg, **nicht < 180**'],
        ['Temperatur > 38 °C', 'physikalisch senken'],
        ['präklinisch verboten', 'ASS, Heparin (Blutung erst im CT ausgeschlossen), Insulin']
      ], q: 'SAA/BPR 2025, PDF-S. 155–156, 70 (Urapidil), 54 (Glucose)' },
      { t: 'Notarzt, Transport, Voranmeldung', p: [
        'Notarzt bei Instabilität: **GCS < 11**, starker Kopfschmerz, epileptischer Anfall, kritische SpO₂, **RRsys > 220 oder < 120**, relevante Tachy- / Bradykardie, Hypo- / kritische Hyperglykämie, relevante Verletzungen.',
        'Zügig in die nächste geeignete **Stroke Unit**, kurze Versorgungszeit vor Ort.',
        'Voranmeldung: BE-FAST-Befund, **Symptombeginn / Last-Seen-Well**, **Antikoagulation** (DOAK, Marcumar), Vorerkrankungen, Alter, **Telefonnummer Angehöriger**.',
        'Klinik-Zeitfenster (Leitlinie): i.v.-Lyse bis ca. 4,5 h, Thrombektomie bis 6 h, nach Bildgebung bis 24 h.'
      ], q: 'SAA/BPR 2025, PDF-S. 155–156; Themenfeld-6-Kompendium, PDF-S. 6' },
      { t: 'Krampfanfall und Status epilepticus', p: [
        '**Status epilepticus**: Anfall **> 5 min** oder mehrere Anfälle ohne Wiedererlangen des Bewusstseins. Mit der Dauer verlieren Benzodiazepine an Wirkung (GABA-A-Rezeptoren werden internalisiert).',
        'Grand mal: Sturz, **tonische Phase** (Initialschrei, Streckkrampf, Apnoe, Zyanose), **klonische Phase** (rhythmische Zuckungen, Schaum, lateraler Zungenbiss, Einnässen), danach **postiktal** (Terminalschlaf, Verwirrtheit, ggf. Todd’sche Parese).',
        'Ursachen: **metabolisch** (Hypoglykämie!, Hyponatriämie), **hypoxisch**, **strukturell / infektiös** (SHT, Blutung, Tumor, Meningitis), **toxisch / Entzug** (Alkohol, Benzodiazepine, Kokain), Eklampsie, Fieber beim Kind.',
        'Immer: **BZ messen**, Temperatur, Verletzungen, Zungenbiss, Anamnese (Epilepsie? Medikamente eingenommen? Laienmedikation?).',
        'Während des Anfalls: Gegenstände wegräumen, Kopf polstern, **nicht festhalten**, **keinen Beißkeil** einführen, O₂, Monitor, Uhrzeit festhalten; sobald möglich Seitenlage oder Oberkörper ≥ 30° hoch. Krampft der Patient bei deinem Eintreffen **noch**, ist ein Status wahrscheinlich → Midazolam (BPR).',
        'Anfall beendet → Seitenlage, Atemweg, O₂ nach Bedarf, **keine prophylaktischen Benzodiazepine** (sie dämpfen die Atmung). Schläfrigkeit und Verwirrtheit sind normal; wird der Patient nicht wacher, nach anderen Ursachen suchen.'
      ], q: 'SAA/BPR 2025, PDF-S. 145–146; Themenfeld-6-Kompendium, PDF-S. 7' },
      { t: 'Midazolam beim Krampfanfall (SAA)', tab: [['Weg', 'Dosis', 'Repetition'],
        ['i.v. (BPR: erste Wahl, wenn Zugang möglich)', '0,1 mg/kgKG', 'einmal, max. 20 mg'],
        ['i.m. (Erwachsene)', '10 mg', 'einmal, max. 20 mg'],
        ['nasal (MAD, nach Gewicht)', '≤ 10 kg 2,5 mg · 10–20 kg 5 mg · > 20 kg 10 mg', '≤ 10 kg **keine** Repetition'],
        ['buccal (Buccolam®, nach Alter)', '3–11 Mon. 2,5 mg · 1–4 J. 5 mg · 5–9 J. 7,5 mg · ab 10 J. 10 mg', 'unter 5 J. **keine** Repetition'],
        ['Lösung', 'i.v. **1 mg/ml**; nasal / i.m. **5 mg/ml** (10 mg = 2 ml, 1 ml je Nasenloch)', 'nicht titrieren, gleich die volle Dosis'],
        ['Kontraindikation', 'Überempfindlichkeit, **primär hypoxischer Krampfanfall**', 'keine Gabe unter 3 Monaten']
      ], q: 'SAA/BPR 2025, PDF-S. 61, 145, 147' },
      { t: 'Was ist es sonst? (DD Krampfanfall)', tab: [['DD', 'Woran erkennen'],
        ['konvulsive Synkope', 'kurze Zuckungen (10–20 s), rasch wieder orientiert, selten Zungenbiss → 12-Kanal-EKG'],
        ['dissoziativer Anfall', 'asynchrone Bewegungen über viele Minuten, zugekniffene Augen, kein Zungenbiss / Einnässen'],
        ['Hyperventilationstetanie', 'wach, Pfötchenstellung, Kribbeln → Beruhigen, Atemanleitung'],
        ['Affektkrampf (Kind)', 'nach Schreck / Wut: Atemanhalten, Zyanose, kurz bewusstlos, spontan reversibel']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 8' }
    ],
    merke: [
      'Jedes neurologische Defizit: **BZ messen** – die Hypoglykämie ist der wichtigste Stroke Mimic.',
      '**Last-Seen-Well** und Telefonnummer der Angehörigen sichern – davon hängen Lyse und Thrombektomie ab.',
      'Schlaganfall: RR bis 220/120 tolerieren, < 120 mmHg Volumen geben, unter Urapidil nie unter 180 mmHg.',
      'Status epilepticus: Midazolam **adäquat hoch** dosieren, nicht ängstlich titrieren; max. eine Repetition.',
      'Anfall vorbei = keine Antikonvulsiva „zur Sicherheit“.'
    ],
    fallen: [
      'Urapidil beim Schlaganfall schon bei 190/100 mmHg – falsch: erst ab > 220 systolisch oder > 120 diastolisch (Penumbra lebt vom Druck).',
      'Zugang oder RR-Manschette am gelähmten Arm, i.m.-Spritzen – falsch (Lyse-Blutung, falsche Messwerte).',
      'Midazolam bei einem Krampfanfall durch Ersticken (Bolus) – Kontraindikation „primär hypoxisch“: erst Atemweg und Sauerstoff.'
    ],
    abw: [
      { gilt: 'SAA Sauerstoff: **92–96 %**, auch beim Krampfanfall; 94–98 % nur beim Schlaganfall / neurologischen Defizit.', lb: 'Ziel-SpO₂ 94–98 % auch beim Krampfanfall' },
      { gilt: 'SAA Urapidil: **keine Anwendung bei Kindern < 12 Jahren**.', lb: 'Urapidil „keine Gabe < 6 J.“' }
    ],
    links: [['fall', 'stroke'], ['fall', 'stroke2'], ['fall', 'sab'], ['fall', 'krampf'], ['fall', 'fieberkrampf'], ['algo', 'neuro'], ['score', 'befast'], ['score', 'gcs'], ['med', 'urapidil'], ['med', 'glukose'], ['med', 'vel'], ['med', 'midazolam'], ['med', 'sauerstoff']],
    quellen: ['Themenfeld-6-Kompendium, PDF-S. 4–9', 'SAA/BPR 2025, PDF-S. 145–147 (Krampfanfall), 155–156 (Schlaganfall), 61 (Midazolam), 70 (Urapidil)']
  },

  // ======================= 6.2 Endokrinologische Notfälle =======================
  {
    sub: 'tf6-endo', stand: '06.12.2026',
    kurz: 'Hypoglykämie ist schnell zu erkennen und schnell zu behandeln – wenn man misst. Die Hyperglykämie (DKA, HHS) braucht präklinisch vor allem **Volumen**, **kein Insulin**.',
    abschnitte: [
      { t: 'Warum der Blutzucker so wichtig ist', p: [
        'Das Gehirn braucht ständig Glucose und hat kaum Reserven. Unter ~60 mg/dl: **autonome Gegenregulation** (Adrenalin, Glukagon → Schwitzen, Zittern, Tachykardie, Heißhunger) und **Neuroglykopenie** (Verwirrtheit, Aggressivität, Krampfanfall, Hemiparese, Koma).',
        'Die Warnzeichen können **fehlen**: Betablocker, diabetische Neuropathie, lange Diabetesdauer.',
        'Häufige Ursachen: Insulin oder Sulfonylharnstoffe zu viel, Mahlzeit ausgelassen, körperliche Belastung, **Alkohol** (hemmt die Glukoneogenese).',
        'Ab ~180 mg/dl wird die Nierenschwelle überschritten: Glukosurie → Polyurie → **Exsikkose** bis zum hypovolämischen Schock.'
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 10' },
      { t: 'Hypo, DKA oder HHS?', tab: [['', 'Hypoglykämie', 'Ketoazidose (DKA)', 'Hyperosmolares Syndrom (HHS)'],
        ['BZ', '< 60 mg/dl (< 3,3 mmol/l)', 'meist 250–500 mg/dl', 'oft > 600 mg/dl'],
        ['Beginn', 'Minuten bis Stunden', 'Stunden bis Tage', 'Tage bis Wochen'],
        ['Haut', 'blass, **kaltschweißig**', 'trocken, stehende Hautfalten', 'massiv ausgetrocknet'],
        ['Atmung', 'normal / schnell', '**Kussmaul-Atmung**, **Azetongeruch**', 'ohne Azetongeruch'],
        ['typisch', 'Zittern, Krampf, Hemiparese', 'Durst, Übelkeit, **Pseudoperitonitis** (Bauchschmerz)', 'ältere Typ-2-Diabetiker, neurologische Ausfälle']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 10' },
      { t: 'BPR Hypoglykämie (BZ < 60 mg/dl)', p: [
        '**Wach und schluckfähig** → Glucose **oral** (Traubenzucker, Saft), BZ-Kontrolle nach ca. **10 min**.',
        '**Nicht wach / nicht schluckfähig** → i.v.-Zugang, **Glucose i.v.**: Erwachsene und Kinder > 30 kgKG **8–10 g**, Kinder 0,2 g/kgKG; **max. 20 %ig** (auf dem RTW **Glucose 10 % = 80–100 ml**, Kinder 2 ml/kgKG; Glucose 5 % nur Trägerlösung), in eine **laufende VEL**, sichere intravasale Lage; BZ-Kontrolle nach ca. **5 min**.',
        'Kein Zugang → **Glucagon**: > 25 kgKG 1 mg i.m., < 25 kgKG 0,5 mg i.m., ab 4 Jahren 3 mg nasal. Es setzt den Zucker aus der Leber frei und wirkt deshalb nicht bei **leeren Glykogenspeichern** (schwere Lebererkrankung, Alkoholmissbrauch).',
        'Ziel: **BZ > 90 mg/dl** (> 5 mmol/l). Nicht erreicht → Glucose **erneut** geben (i.v. oder oral) und wieder messen; danach regelmäßig nachmessen; eine **Insulinpumpe** stoppen oder abkoppeln, sonst läuft weiter Insulin; wird der Patient nicht wach → weitere (notärztliche) Versorgung.'
      ], q: 'SAA/BPR 2025, PDF-S. 133, 53 (Glucagon), 54 (Glucose)' },
      { t: 'BPR Hyperglykämie', p: [
        'Kritisch: **Erwachsene > 250 mg/dl**, **Kinder > 200 mg/dl** plus Allgemeinsymptome, ggf. Vigilanzminderung bis Koma.',
        'Basismaßnahmen, O₂ nach Bedarf, **12-Kanal-EKG** (Kalium-Verschiebungen, Infarkt als Auslöser), i.v.-Zugang, **angepasste Volumengabe mit VEL** (Kinder 10 ml/kgKG, vorsichtig), **Körpertemperatur messen** (Infekt?).',
        'Anamnese: bekannter Diabetes? Erstmanifestation? Infekt? Therapie- oder Diätfehler? Kortison? **Insulinpumpe defekt?**',
        '**Kein Insulin** im Rettungsdienst: Insulin schiebt auch **Kalium** in die Zellen → lebensbedrohliche Hypokaliämie; zu schnelle Osmolaritätsänderung → Hirnödem (v.a. Kinder).'
      ], q: 'SAA/BPR 2025, PDF-S. 129–130, 71 (VEL)' }
    ],
    merke: [
      'BZ messen bei **jeder** Bewusstseinsstörung, jedem Krampfanfall, jedem neurologischen Defizit und unklarem Bauchschmerz.',
      'Glucose i.v. nur **max. 20 %ig** und in eine laufende Infusion – Paravasate machen Nekrosen.',
      'Glucagon wirkt nicht bei leeren Glykogenspeichern (Alkoholiker, schwere Lebererkrankung).',
      'Hyperglykämie: Volumen ja, Insulin nein.',
      'Nach Sulfonylharnstoff- oder Alkohol-Hypoglykämie drohen Rückfälle → Transport und Überwachung empfehlen.'
    ],
    fallen: [
      'Glucose 5 % bei Hypoglykämie – zu wenig Zucker, viel freies Wasser (Hirnödem).',
      'Orale Glucose beim eingetrübten Patienten – Aspiration.',
      'Kussmaul-Atmung als „Hyperventilation“ abtun – bei Azetongeruch an die DKA denken.',
      'DKA mit Bauchschmerz als akutes Abdomen fehldeuten – beim Bauchschmerz immer BZ messen.'
    ],
    abw: [
      { gilt: 'SAA VEL Kind: **10 ml/kgKG je Gabe** (Repetition möglich).', lb: 'Kinder-VEL „10 ml/kgKG/h“' }
    ],
    links: [['fall', 'hypo'], ['fall', 'hyperglyk'], ['fall', 'dka2'], ['fall', 'dehydratation'], ['med', 'glukose'], ['med', 'glucagon'], ['med', 'vel'], ['score', 'gcs'], ['algo', 'neuro']],
    quellen: ['Themenfeld-6-Kompendium, PDF-S. 10–12', 'SAA/BPR 2025, PDF-S. 129–130 (Hyperglykämie), 133 (Hypoglykämie), 53–54, 71']
  },

  // ======================= 6.3 Abdominelle & urologische Notfälle =======================
  {
    sub: 'tf6-abd', stand: '06.12.2026',
    kurz: 'Beim Bauchschmerz zählt nicht die Diagnose, sondern die **Gefahr**: Schock, Peritonitis, Blutung, Aorta. Schmerztherapie nach **BPR Schmerzen** ist erlaubt und erwünscht – vorher Befund dokumentieren.',
    abschnitte: [
      { t: 'Schmerzarten', tab: [['Art', 'Entstehung', 'Charakter'],
        ['viszeral', 'Dehnung / Spasmus glatter Muskulatur', 'dumpf, krampfartig, schlecht lokalisierbar, Mittellinie'],
        ['somatisch (parietal)', 'Reizung des Bauchfells (Entzündung, Perforation, Blut)', 'scharf, gut lokalisierbar, Schonhaltung'],
        ['übertragen', 'gemeinsame Rückenmarkssegmente (Head-Zonen)', 'z.B. linke Schulter bei Milzruptur'],
        ['Kolik', 'Kontraktion gegen ein Hindernis', 'wellenförmig, Unruhe'],
        ['Perforation', 'Durchbruch eines Hohlorgans', 'Vernichtungsschmerz, kurze Pause, dann Peritonitis']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 13' },
      { t: 'Akutes Abdomen', p: [
        'Bauchschmerz + **Abwehrspannung** + Peristaltikstörung + Kreislaufinstabilität.',
        'Volumenverlust in den „dritten Raum“ → **Schock**; bei Bakterien → septische Peritonitis.',
        '**Mechanischer Ileus**: hochgestellte, „klingende“ Darmgeräusche, Erbrechen (bis Koterbrechen), Stuhl- und Windverhalt. **Paralytischer Ileus**: „Totenstille“.',
        '**Mesenterialinfarkt**: starker Initialschmerz, dann „fauler Friede“ (Stunden), dann Peritonitis und Multiorganversagen – oft ältere Pat. mit Vorhofflimmern.',
        'Im **Alter** fehlt die Abwehrspannung trotz schwerer Peritonitis oft.'
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 13' },
      { t: 'Wo tut es weh?', tab: [['Region', 'abdominell', 'nicht abdominell / urologisch / gynäkologisch'],
        ['rechter Oberbauch', 'Gallenkolik, Cholezystitis, Ulcus duodeni', 'Nierenkolik rechts, basale Pneumonie'],
        ['linker Oberbauch', 'Pankreatitis, Magenulkus-Perforation, Milzruptur', '**Hinterwandinfarkt**, Nierenkolik links'],
        ['rechter Unterbauch', 'Appendizitis, eingeklemmte Leistenhernie', '**Extrauteringravidität**, Ovarial- / Hodentorsion, Harnleiterstein'],
        ['linker Unterbauch', 'Divertikulitis', 'EUG, Adnexitis, Nierenkolik links'],
        ['diffus / Mitte', 'Ileus, Mesenterialinfarkt, Peritonitis', '**Aortenaneurysma-Ruptur**, Harnverhalt, **diabetische Ketoazidose**']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 13–14' },
      { t: 'Untersuchung', p: [
        'Inspektion, **Auskultation vor Palpation**, Perkussion, Palpation (vom schmerzfernen Punkt aus), Nierenlager-Klopfschmerz; beim Mann das Skrotum ansehen.',
        '**12-Kanal-EKG** bei Oberbauchschmerz (Hinterwandinfarkt), **BZ** bei diffusem Bauchschmerz (DKA), Temperatur (Sepsis / Urosepsis).',
        'V.a. Aortensyndrom: Pulse und RR an **beiden Armen** (Differenz > 20 mmHg), Leistenpulse.',
        'Anamnese: Erbrechen (Kaffeesatz / Blut / Kot?), Stuhl (Teerstuhl?), letzte Regelblutung, Medikamente (Antikoagulation, NSAR).'
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 14' },
      { t: 'Therapie nach SAA/BPR', p: [
        'Lagerung: Knierolle, Oberkörper leicht hoch (Bauchdecke entspannt); bei Schock flach. Nichts essen, trinken, rauchen.',
        '**BPR Schmerzen**: ab **NRS ≥ 3** Paracetamol oder Ibuprofen, bei **Koliken ggf. Butylscopolamin**, ab **NRS ≥ 6** Opioid (Morphin, Nalbuphin, Fentanyl) oder Esketamin / Midazolam; bei NRS ≥ 9 darf das Opioid zuerst kommen.',
        'Dosen für Erwachsene (> 50 kg): **Paracetamol 1.000 mg** als Kurzinfusion über 15 min **oder Ibuprofen 600 mg** i.v.; **Morphin 2 mg** langsam i.v. alle 3–4 min, max. 10 mg. Vorher aufklären und Allergien erfragen, danach Atemfrequenz, SpO₂ und RR überwachen.',
        '**Butylscopolamin**: 0,3 mg/kgKG langsam i.v., Repetition nach 5 min, max. 20 mg; nicht < 12 Jahre; KI u.a. Tachykardie / Tachyarrhythmie, Engwinkelglaukom, **Ileus**, Schwangerschaft. Laut SAA bei **Nierenkoliken nicht mehr angezeigt** (Leitlinie).',
        'Übelkeit: **Dimenhydrinat** (> 14 J. 62 mg i.v.; 6–14 J. 40 mg i.v. oder rektal; < 6 J. 40 mg rektal).',
        '**Nalbuphin** nicht bei Opioid-Dauertherapie oder Substitution (löst Entzug aus).',
        'Innere Blutung (Ruptur, GI-Blutung): Volumen zurückhaltend, **permissive Hypotonie** (RRsys um 80–90 mmHg). **Aortensyndrom ohne Schock**: ab RRsys > 140 mmHg Urapidil, Ziel 100–120 mmHg.'
      ], q: 'SAA/BPR 2025, PDF-S. 104 (Schmerzen), 114 (Aortensyndrom), 46 (Butylscopolamin), 47 (Dimenhydrinat), 57 (Ibuprofen), 62 (Morphin), 65 (Paracetamol)' },
      { t: 'Urologische Notfälle', p: [
        '**Nierenkolik**: wellenförmiger Flankenschmerz mit Ausstrahlung in Leiste / Genitale, Unruhe, oft Blut im Urin → Analgesie nach BPR Schmerzen, Urologie. **Butylscopolamin**: Der BPR nennt es „ggf.“ bei kolikartigen Bauchschmerzen, die SAA merkt an: bei **Nierenkoliken** laut Leitlinie **nicht mehr angezeigt** (bei der Gallenkolik weiter möglich).',
        '**Hodentorsion**: plötzlicher Hodenschmerz, oft Jugendliche, Übelkeit – nach etwa **6 Stunden** droht der Verlust des Hodens → sofort Urologie.',
        '**Harnverhalt**: pralle, schmerzhafte Blase (oft Prostatavergrößerung, Medikamente) → Urologie.',
        '**Akutes Nierenversagen**: wenig oder kein Urin; Gefahr von Überwässerung, Azidose und **Hyperkaliämie** (EKG!).'
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 13–15' }
    ],
    merke: [
      'Jeder unklare Oberbauchschmerz bekommt ein **12-Kanal-EKG**, jeder diffuse Bauchschmerz eine **BZ-Messung**.',
      'Analgesie ist erlaubt – Schmerzort und -stärke **vorher** dokumentieren.',
      'Auskultation **vor** Palpation; Butylscopolamin nicht bei Ileus.',
      'Bauchschmerz + Schock bei älteren Pat.: an **Aortenaneurysma-Ruptur** denken.',
      'Bei Frauen im gebärfähigen Alter an die **Extrauteringravidität** denken.'
    ],
    fallen: [
      'Analgesie „erst nach dem Chirurgen“ – veraltet; die BPR Schmerzen gilt auch beim Bauchschmerz.',
      'Viel Volumen bei Aortenruptur oder GI-Blutung – erhöht den Druck und spült Gerinnsel weg.',
      'ASS, Heparin oder Ibuprofen bei Aortensyndrom oder GI-Blutung.'
    ],
    abw: [
      { gilt: 'SAA Butylscopolamin: Harnverhalt ist **nur Vorsicht**; KI sind u.a. Tachyarrhythmie, Glaukom, Ileus, Schwangerschaft.', lb: 'Butylscopolamin-KI „Prostatahyperplasie“' }
    ],
    links: [['fall', 'kolik'], ['fall', 'aorta'], ['fall', 'eug'], ['fall', 'dka2'], ['fall', 'stemi'], ['algo', 'schmerzen'], ['algo', 'schock'], ['med', 'butylscopolamin'], ['med', 'paracetamol'], ['med', 'ibuprofen'], ['med', 'morphin'], ['med', 'nalbuphin'], ['med', 'fentanyl'], ['med', 'dimenhydrinat'], ['med', 'urapidil'], ['med', 'vel']],
    quellen: ['Themenfeld-6-Kompendium, PDF-S. 13–15', 'SAA/BPR 2025, PDF-S. 104 (Schmerzen), 114 (Aortensyndrom), 46–47']
  },

  // ======================= 6.4 Intoxikationen & Anaphylaxie =======================
  {
    sub: 'tf6-tox', stand: '20.12.2026',
    kurz: 'Erst **Eigenschutz**, dann ABCDE. Toxidrome geben die Richtung, die meisten Vergiftungen werden **symptomatisch** behandelt. Spezifisch handelt der NotSan bei Opioiden (**Naloxon**), Rauchgas / CO (**FiO₂ 1,0**) und Anaphylaxie (**Epinephrin i.m.**).',
    abschnitte: [
      { t: 'BPR Intoxikation', p: [
        '**Eigenschutz**: Rückzug? Feuerwehr (CO-Warner)? Schutzkleidung bei Kontaktgiften? Giftexposition beenden.',
        'Basismaßnahmen, venöser Zugang, **BZ**, 12-Kanal-EKG, Temperatur, Kapnografie.',
        'Opioides Toxidrom erkennbar **und** kritisches A- oder B-Problem anders nicht lösbar → Naloxon nach SAA (nach den primären Maßnahmen).',
        'Rauchgas / CO → **hochdosiert Sauerstoff, Ziel FiO₂ 1,0**, ggf. CPAP.',
        'Sonst: symptomorientiert, **Hinweise sichern / asservieren** (Blister, Spritzen, Stoffbehälter; Erbrochenes bringt laut BPR wenig Nutzen), Giftnotrufzentrale – das Telefonat darf die Erstversorgung **nicht verzögern**.',
        'Anamnese mit den **W-Fragen**: wer, was, wann, wie (Weg), wie viel, wo, warum.'
      ], q: 'SAA/BPR 2025, PDF-S. 141; Themenfeld-6-Kompendium, PDF-S. 16–17' },
      { t: 'Toxidrome', tab: [['Toxidrom', 'Pupillen', 'Kreislauf', 'Leitzeichen'],
        ['Opioid (Heroin, Fentanyl)', '**Miosis** (bei Hypoxie auch weit)', 'Bradykardie, Hypotonie', 'Koma + **Atemdepression** + Miosis, Einstichstellen, Pflaster'],
        ['cholinerg (Alkylphosphate, E605)', 'Miosis', 'Bradykardie', '**SLUDGE**: Speichel, Tränen, Urin, Stuhl, Krämpfe, **Bronchorrhoe**'],
        ['anticholinerg (Atropin, Tollkirsche, Antidepressiva)', 'Mydriasis', 'Tachykardie, Fieber', 'trockene, heiße, rote Haut, Delir, Harnverhalt'],
        ['CO (Brand, Grill, Therme)', 'unauffällig', 'Tachykardie', 'Kopfschmerz, Schwindel, Übelkeit, Verwirrtheit – **SpO₂ falsch normal**']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 16' },
      { t: 'Opioid-Überdosierung: Stufen nach SAA Naloxon', p: [
        '1. **Kommandoatmung** – 2. bei SpO₂-Abfall **Sauerstoff** (Esmarch) – 3. **Beutel-Masken-Beatmung** – 4. erst dann **Naloxon titrieren**.',
        'Naloxon: Erwachsene **0,1 mg** langsam i.v. alle 2 min (z.B. 0,4 mg auf 4 ml verdünnt = 0,1 mg/ml), Kinder 0,01 mg/kgKG.',
        'Ziel: **ausreichende Spontanatmung und Schutzreflexe** – nicht „hellwach“: ein Bolus löst Entzug, Erbrechen, Aggression und Lungenödem aus.',
        'Naloxon wirkt **kürzer** als viele Opioide → erneute Atemdepression möglich: **Überwachung zwingend**, Transport dringend empfehlen. Lehnt ein einwilligungsfähiger Patient ab: ausführlich aufklären, Notarzt, dokumentieren.',
        '**Fentanylpflaster**: am ganzen Körper suchen, **alle entfernen** (Handschuhe), Haut abwischen. Aus dem Vorrat in der Haut gelangt noch **stundenlang** Fentanyl ins Blut.'
      ], q: 'SAA/BPR 2025, PDF-S. 64 (Naloxon), 141' },
      { t: 'CO und Alkylphosphate', p: [
        'CO bindet etwa **200-fach stärker** an Hämoglobin als O₂ und blockiert die Zellatmung – Zellhypoxie **ohne Zyanose**.',
        'Normales Pulsoxymeter unterscheidet O₂-Hb und CO-Hb nicht → **SpO₂ 98–100 % trotz Vergiftung**; CO-Oxymetrie nutzen.',
        'Therapie: Rettung durch Feuerwehr, **15 l/min über Reservoirmaske (FiO₂ 1,0)** unabhängig von der SpO₂; schwere Fälle (Bewusstlosigkeit, Schwangere) ggf. Druckkammer.',
        'Alkylphosphate: Kontaktgift → **Eigenschutz**, Kleidung entfernen, Haut spülen; keine Mund-zu-Mund-Beatmung. Hochdosiertes Atropin und Obidoxim sind **notärztlich**.'
      ], q: 'SAA/BPR 2025, PDF-S. 68 (Sauerstoff), 141; Themenfeld-6-Kompendium, PDF-S. 16–18' },
      { t: 'Paracetamol, GHB und Cannabis', tab: [['Substanz', 'Leitzeichen', 'Gefahr', 'Präklinisch'],
        ['**Paracetamol** (Suizidversuch, Dosierfehler beim Kind)', 'anfangs kaum: Übelkeit, Erbrechen (< 24 h), dann **beschwerdearme Latenz** (24–48 h)', 'toxisch ab **≥ 150 mg/kgKG in 24 h** (Erwachsene ca. 7,5 g): Abbauprodukt NAPQI → **Leberzellnekrose**; nach > 48 h Leberversagen (Ikterus, Hypoglykämie, Gerinnungsstörung, Enzephalopathie)', 'symptomatisch, BZ; **Einnahmezeit und Menge** erfragen, Packungen asservieren, **immer Klinik** – auch wenn es dem Patienten gut geht. Antidot **Acetylcystein** nur klinisch, am wirksamsten innerhalb von ca. **10 h**'],
        ['**GHB** („Liquid Ecstasy“, K.-o.-Tropfen)', 'Euphorie, Enthemmung, dann Somnolenz bis **Koma**, Bradykardie, Erbrechen, **Erinnerungslücke**', 'ab ca. 3 g **Atemdepression**, Aspiration; Alkohol verstärkt die Wirkung', 'Atemweg sichern, Seitenlage bzw. Beatmung, Monitoring; **kein Antidot** (Naloxon wirkt nicht); bei V.a. K.-o.-Tropfen Getränkereste und Hinweise sichern, Klinik informieren'],
        ['**Cannabis** / **synthetische Cannabinoide** („Spice“)', 'Cannabis: Tachykardie, Angst / Panik, Übelkeit, Halluzinationen; synthetische Cannabinoide zusätzlich Agitation, Erbrechen, **Krampfanfälle**', 'Cannabis geraucht selten schwer; synthetische Cannabinoide wirken um ein Vielfaches stärker als THC → häufig schwere Verläufe', 'Reizabschirmung, **Talk down**, symptomatisch, 12-Kanal-EKG; Krampfanfall nach BPR Krampfanfall (SAA Midazolam)']
      ], q: 'Notfallsanitäter Heute, Kap. 40 (Toxikologische Notfälle); SAA/BPR 2025, PDF-S. 141' },
      { t: 'Serotonin-Syndrom', p: [
        'Ursache: **Serotonin-Überschuss**, meist durch Kombination serotonerger Mittel – **SSRI / SSNRI** (z. B. Citalopram, Venlafaxin) mit **MAO-Hemmern**, Parkinsonmitteln (Selegilin, Rasagilin) oder Opioiden. Die SAA Fentanyl nennt **serotonerge Wirkungen** als UAW.',
        'Trias: **vegetativ** (Fieber, Tachykardie, Schwitzen, Durchfall) – **psychisch** (Agitiertheit, Verwirrtheit) – **neuromuskulär** (Tremor, **Hyperreflexie, Klonus**). Schwerer Verlauf: Hyperthermie, Rhabdomyolyse, DIC.',
        'Abgrenzen: **malignes neuroleptisches Syndrom** (Neuroleptika, **Rigor** statt Klonus, CK-Anstieg), **anticholinerges** Toxidrom (trockene, heiße Haut), sympathomimetisches Toxidrom (Kokain, Amphetamine), Sepsis.',
        'Präklinisch: Medikamentenplan sichern, **Temperatur** messen, **kühlen**, VEL, 12-Kanal-EKG, Notarzt. Benzodiazepine gegen die Agitation sind ärztlich – die **SAA Midazolam** hat keine Indikation für Erregungszustände (nur Krampfanfall und Analgosedierung).'
      ], q: 'Themenabschnitt 3.4, Block 6; SAA/BPR 2025 (SAA Fentanyl, Midazolam)' },
      { t: 'Anaphylaxie: Schweregrade', tab: [['Grad', 'Zeichen'],
        ['I', 'nur Haut: Juckreiz, Flush, Urtikaria, Angioödem'],
        ['II', 'zusätzlich Übelkeit / Krämpfe, Heiserkeit, Dyspnoe, Tachykardie, RR-Abfall'],
        ['III', 'Larynxödem (Stridor), Bronchospasmus, Zyanose, **Schock**'],
        ['IV', 'Atem- / Kreislaufstillstand']
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 19 (Ring & Messmer)' },
      { t: 'BPR Anaphylaxie', tab: [['Schritt', 'Maßnahme (SAA/BPR 2025)'],
        ['immer', 'Allergenexposition stoppen, Basismaßnahmen, O₂ nach Bedarf, Lagerung nach Problem'],
        ['A-, B-, C- oder D-Problem (Grad II/III)', '**Epinephrin i.m.** (M. vastus lateralis): > 12 J. 0,5 mg · 6–12 J. 0,3 mg · < 6 J. 0,15 mg; **Repetition alle 5 min**'],
        ['Stridor, Dysphonie, Uvulaschwellung', '**Epinephrin vernebeln** (4 mg)'],
        ['Dyspnoe, Giemen', '**Salbutamol** vernebeln'],
        ['danach', 'i.v.-Zugang, **VEL** (> 12 J. 500–1.000 ml, ≤ 12 J. 10 ml/kgKG), **Dimetinden** (nur > 12 J.: 4–8 mg), **Prednisolon** (> 12 J. 250 mg; 30–60 kg 100 mg; 15–30 kg 50 mg i.v. oder 100 mg rektal)'],
        ['Grad IV', 'BPR Reanimation']
      ], q: 'SAA/BPR 2025, PDF-S. 118, 49 (Epinephrin), 48 (Dimetinden), 66 (Prednisolon), 71 (VEL)' },
      { t: 'Anaphylaxie: worauf es ankommt', p: [
        'Histamin & Co. → Gefäßweitstellung und **Kapillarleck** (bis 35 % Plasma in 10 min) → **distributiver Schock**, oft mit **warmer, roter Haut**.',
        'Kreislaufreaktion auch **ohne** Hautzeichen möglich.',
        '**Epinephrin i.m. zuerst** – Antihistaminikum und Kortison wirken erst nach 15–30 min und sind Zweitlinie.',
        'Biphasischer Verlauf in 5–20 % nach Stunden → **immer Klinik** zur Überwachung.',
        '**Epinephrin** wirkt an allen Stellen zugleich: Gefäße verengen sich (RR steigt) und werden dichter (Schwellung geht zurück), Bronchien erweitern sich, das Herz schlägt kräftiger, es wird weniger Histamin frei. Die Wirkung hält nur **kurz** an.',
        'DD: vasovagale Synkope (Bradykardie, blass), Asthmaanfall, ACE-Hemmer-Angioödem (ohne Urtikaria, ohne Juckreiz).'
      ], q: 'Themenfeld-6-Kompendium, PDF-S. 19–20' }
    ],
    merke: [
      'Erst Eigenschutz – bei CO oder Kontaktgift ist der Retter das nächste Opfer.',
      'Opioid: Beatmen geht vor Naloxon; Naloxon **titrieren**, nicht wachspritzen.',
      'CO: SpO₂ glaubt man nicht – 15 l/min über Reservoirmaske.',
      'Anaphylaxie ab A-, B-, C- oder D-Problem: **Epinephrin i.m.**, alle 5 min wiederholbar.',
      'Dimetinden erst ab 12 Jahren; Prednisolon beim Kind nach Gewicht (50 / 100 mg) oder 100 mg rektal.',
      'Paracetamol-Überdosis: Wer sich gut fühlt, ist nicht außer Gefahr – Leberversagen kommt nach 2 Tagen.',
      'Serotonin-Syndrom: Fieber + Agitation + Klonus nach neuem Antidepressivum oder Medikamentenkombination.'
    ],
    fallen: [
      'Nach Paracetamol-Überdosis den beschwerdefreien Patienten zu Hause lassen – das Antidot wirkt nur früh.',
      'Beim komatösen GHB-Patienten auf Naloxon hoffen – GHB ist kein Opioid; Atemweg und Beatmung entscheiden.',
      'Naloxon 0,4 mg unverdünnt als Bolus – Entzug, Erbrechen, Aspiration, Lungenödem.',
      'Bei CO „SpO₂ 99 %, alles gut“ – das Pulsoxymeter misst CO-Hb mit.',
      'Kortison oder Dimetinden vor Epinephrin – tödliche Verzögerung.'
    ],
    abw: [
      { gilt: 'SAA Anaphylaxie, Prednisolon Kind: **50 mg (15–30 kg), 100 mg (30–60 kg)** oder 100 mg rektal. 2 mg/kg ist die Dosis bei Bronchialobstruktion.', lb: 'Prednisolon bei Anaphylaxie Kind „2 mg/kg, max. 80 mg“' },
      { gilt: 'SAA VEL Kind: **10 ml/kgKG** (Repetition möglich).', lb: 'VEL Kind 20 ml/kgKG' },
      { gilt: 'Ein **einwilligungsfähiger Patient darf ablehnen**, auch nach Naloxon: aufklären, Notarzt, dokumentieren.', lb: '„Transportverweigerung nach Naloxon unzulässig“' }
    ],
    links: [['fall', 'opioid'], ['fall', 'co'], ['fall', 'alkylphosphat'], ['fall', 'anaphylaxie'], ['fall', 'aproblem'], ['med', 'naloxon'], ['med', 'sauerstoff'], ['med', 'adre'], ['med', 'salbu'], ['med', 'dimetinden'], ['med', 'predni'], ['med', 'vel'], ['med', 'paracetamol'], ['med', 'midazolam'], ['med', 'fentanyl'], ['inv', 'cpap'], ['inv', 'im']],
    quellen: ['Themenfeld-6-Kompendium, PDF-S. 16–21', 'SAA/BPR 2025, PDF-S. 118 (Anaphylaxie), 141 (Intoxikation), 48–49, 64, 66, 68, 71', 'Notfallsanitäter Heute, Kap. 40 (Paracetamol, GHB, Cannabinoide)', 'Themenabschnitt 3.4, Block 6 (Serotonin-Syndrom)']
  },
  {
    sub: 'tf6-spez', stand: '20.12.2026',
    kurz: 'Seltene, aber prüfungsrelevante Notfälle aus **Augenheilkunde, HNO, Endokrinologie, Urologie, Höhenmedizin und Infektionsschutz**. Meist gibt es keinen eigenen BPR: Du arbeitest leitsymptomorientiert nach <c>ABCDE, **BPR Schmerzen**, **BPR Schock** oder **BPR Schlaganfall** – und musst wissen, welche Maßnahme oder welches SAA-Medikament hier **schadet**.',
    abschnitte: [
      { t: 'Augennotfälle', p: [
        '**Verätzung:** sofort und lange spülen (Wasser / Spüllösung, Lidspreizung, von innen nach außen; auf dem RTW Köln: phosphatfreie Augenspüllösung 500 ml im Wärmefach); **Laugen** sind gefährlicher als Säuren (Kolliquationsnekrose, dringen tief ein). Feste Partikel (z. B. **Kalk**) vorher trocken entfernen. Augenklinik.',
        '**Perforierende Verletzung:** Fremdkörper **nicht entfernen**, keinen Druck aufs Auge; **beide Augen** druckfrei steril abdecken (Mitbewegung), Oberkörper ca. 30° hoch. Hinweise: entrundete Pupille, Blut in der Vorderkammer. Analgesie nach BPR Schmerzen – **SAA Esketamin: Vorsicht** bei erhöhtem Augeninnendruck und perforierenden Augenverletzungen.',
        '**Netzhautablösung (Amotio retinae):** **schmerzlos**; **Lichtblitze**, „**Rußregen**“, ein von außen vorrückender **Schatten / Vorhang** im Gesichtsfeld. Beide Augen abdecken, ruhiger, erschütterungsarmer Transport in die Augenklinik.',
        '**Akuter Glaukomanfall:** steinharter, geröteter Bulbus, weite lichtstarre Pupille, Kopfschmerz, Erbrechen (DD Schlaganfall / Migräne). **Engwinkelglaukom ist KI** für Atropin, Ipratropiumbromid, Butylscopolamin und Dimenhydrinat (SAA).',
        '**Zentralarterienverschluss (ZAV):** **schlagartige, schmerzlose** einseitige Erblindung (Embolus in der A. centralis retinae), oft nach Vorboten (**Amaurosis fugax** = flüchtige Erblindung). Die Netzhaut stirbt rasch ab – das ist ein **Schlaganfall des Auges**: BE-FAST, BZ, 12-Kanal-EKG, Vorgehen nach **BPR Schlaganfall** (RR erst > 220/120 mmHg senken, kein ASS / Heparin), Voranmeldung.',
        '**Verblitzung** (UV-Strahlung: Schweißen ohne Schutz, Schneeblindheit): nach **3–12 Stunden Latenz** an **beiden Augen** Lichtscheu, Lidkrampf, Tränenfluss, Fremdkörpergefühl. Lichtschutz, feucht-kühlende Kompressen, Analgesie nach BPR Schmerzen, Augenarzt.'
      ], q: 'Themenabschnitt 3.2, Block 2; SAA/BPR 2025 (SAA Esketamin, Atropin, Ipratropiumbromid, Butylscopolamin, Dimenhydrinat; BPR Schlaganfall)' },
      { t: 'HNO-Notfälle', p: [
        '**Nasenbluten:** über 80 % vorne am **Locus Kiesselbachii**. Läuft trotz Vorbeugen Blut den Rachen hinunter → **hintere Blutung** (schwer zu stillen, v. a. unter Antikoagulation). Maßnahmen: **sitzen, Kopf nach vorn**, Blut ausspucken lassen, Nasenflügel **10 min** zusammendrücken, kalter Umschlag im Nacken. Blutdrucksenkung nur nach **BPR Hypertensiver Notfall** (SAA Urapidil).',
        '**Nasenbluten mit klarer Flüssigkeit nach Trauma** = V.a. **Schädelbasisfraktur** (Liquor): nichts in die Nase stecken, nicht schnäuzen, nur locker steril vorlegen.',
        '**Schwindel:** **Morbus Menière** = Trias Drehschwindel, Tinnitus, einseitige Hörminderung (Endolymphhydrops); **Neuritis vestibularis** = tagelanger Drehschwindel ohne Hörminderung; **zentraler Schwindel** (Kleinhirn / Hirnstamm) = Schlaganfall. Schwindel ist im **BE-FAST** das „B“ – bei Verdacht immer Stroke Unit.',
        '**HINTS** (ärztliche Untersuchung): normaler Kopfimpulstest, richtungswechselnder oder vertikaler Nystagmus und vertikale Schielstellung (Skew) sprechen für eine **zentrale** Ursache.',
        '**Nachblutung nach Tonsillektomie** (typisch **Tag 5–8**): Schock und Aspiration drohen – sitzen und vorbeugen bzw. Seitenlage, **Absaugbereitschaft**, O₂, Zugänge, VEL nach BPR Schock, **Notarzt**, HNO-Klinik. Keine Rückenlage.',
        '**Hörsturz:** plötzliche, meist **einseitige Hörminderung** ohne erkennbare Ursache, oft mit Tinnitus und Druckgefühl (Durchblutungsstörung des Innenohrs). Abgrenzen: **Knalltrauma** (Schuss: Innenohr, Tinnitus), **Explosionstrauma** (zusätzlich Trommelfellriss), ototoxische Medikamente (z. B. Furosemid). Kommen Schwindel, Doppelbilder oder Ataxie dazu → wie Schlaganfall behandeln.'
      ], q: 'Themenabschnitt 3.2, Block 3; SAA/BPR 2025 (BPR Schlaganfall, BPR Hypertensiver Notfall, BPR Schock)' },
      { t: 'Endokrine Krisen', p: [
        '**Addison-Krise** (Nebenniereninsuffizienz, oft ausgelöst durch Infekt / Erbrechen): **Aldosteronmangel** → Natrium- und Wasserverlust, **Hyperkaliämie**; **Kortisolmangel** → **Hypoglykämie**, Schock, der kaum auf Volumen anspricht; oft heftige Bauchschmerzen.',
        'Präklinisch: O₂, Zugang, **VEL**, Hypoglykämie nach SAA Glucose (8–10 g = 80–100 ml Glucose 10 %), **Notfallausweis** suchen, Notarzt – das Kortison (Hydrocortison) ist ärztlich; **SAA Prednisolon** hat diese Indikation nicht.'
      ], tab: [['', 'Thyreotoxische Krise', 'Myxödem-Koma'],
        ['Ursache', 'entgleiste Überfunktion (M. Basedow); Auslöser Jod (Kontrastmittel, **Amiodaron**), Infekt', 'schwere Unterfunktion (Hashimoto, nach Schilddrüsen-OP); Auslöser Kälte, Infekt, Sedativa'],
        ['Leitsymptome', 'Fieber > 39 °C, warme feuchte Haut, Unruhe / Delir, Erbrechen, Durchfall', '**Hypothermie**, Hypoventilation, Bewusstseinstrübung, teigige Schwellung'],
        ['EKG', 'Sinustachykardie, Vorhofflimmern', 'Bradykardie, Niedervoltage, QT-Verlängerung'],
        ['Präklinisch', 'O₂, Kühlung, VEL, Notarzt; **SAA Esketamin: KI bei unbehandelter Hyperthyreose**', 'O₂ / ggf. Beatmung, passiver Wärmeerhalt, BZ-Kontrolle, Notarzt']
      ], q: 'Themenabschnitt 3.2, Block 4; SAA/BPR 2025 (SAA Glucose, Prednisolon, Esketamin)' },
      { t: 'Urologische Notfälle', p: [
        '**Hodentorsion** (Kinder / Jugendliche, plötzlicher Hodenschmerz, oft mit Erbrechen): Durchblutung abgeschnürt – **Nekrose nach 4–6 Stunden**. Hoden hochlagern und polstern, Analgesie nach BPR Schmerzen, **keine Repositionsversuche**, sofort in Urologie / Kinderchirurgie mit Voranmeldung.',
        '**Paraphimose** („spanischer Kragen“): zurückgestreifte, zu enge Vorhaut schnürt die Eichel ab → Schwellung, Durchblutungsgefahr. Kühlen, Analgesie, keine gewaltsame Reposition, zügig in die Urologie.',
        '**Blut am Harnröhrenausgang nach Beckentrauma** = V.a. Harnröhrenverletzung: **kein Blasenkatheter**, Becken nicht manuell prüfen, Beckenschlinge nach SAA, Traumazentrum.'
      ], q: 'Themenabschnitt 3.2, Block 5; SAA/BPR 2025 (BPR Schmerzen, BPR Polytrauma)' },
      { t: 'Höhenlungenödem (HAPE)', p: [
        'Ab etwa **2.500–3.000 m**: hypoxische pulmonale Vasokonstriktion (Euler-Liljestrand) → Lungenhochdruck, Kapillarleck. Leitsymptome: Leistungsknick, Luftnot, Husten mit schaumigem, evtl. blutigem Auswurf, Rasselgeräusche, Zyanose.',
        'Wichtigste Therapie: **Abstieg / Abtransport ohne Eigenanstrengung**, Sauerstoff; Medikamente (z. B. Nifedipin) und Überdrucksack sind ärztlich.'
      ], q: 'Themenabschnitt 3.2, Block 7' },
      { t: 'Infektionsschutz bei besonderen Erregern', tab: [['Erreger', 'Übertragung', 'Schutz im Einsatz'],
        ['offene Lungentuberkulose', 'aerogen (Aerosole)', '**FFP2** für das Team, Patient mit Mund-Nasen-Schutz, Kittel, Handschuhe'],
        ['Clostridioides difficile', 'fäkal-oral über **Sporen**', 'Kittel, Handschuhe; nach der Desinfektion **Hände waschen** (Alkohol tötet Sporen nicht), sporozide Flächendesinfektion'],
        ['Masern', 'aerogen, hochansteckend', 'FFP2, Patient mit Mund-Nasen-Schutz; nur immunes Personal'],
        ['Ebola / virales hämorrhagisches Fieber', 'Kontakt mit Blut / Körperflüssigkeiten', 'maximale PSA (FFP3, flüssigkeitsdichter Anzug, Visier, doppelte Handschuhe); Transport über Sonderisoliereinheit']
      ], q: 'Themenabschnitt 3.2, Block 6' }
    ],
    merke: [
      'Netzhautablösung tut nicht weh: Lichtblitze, Rußregen, Vorhang.',
      'Schlagartige, schmerzlose Erblindung eines Auges = Zentralarterienverschluss – wie Schlaganfall behandeln.',
      'Perforierende Augenverletzung: Fremdkörper bleibt, beide Augen abdecken – SAA Esketamin: Vorsicht.',
      'Engwinkelglaukom = SAA-KI für Atropin, Ipratropiumbromid, Butylscopolamin und Dimenhydrinat.',
      'Hodentorsion: Nekrose nach 4–6 h – sofort in die Urologie.',
      'Addison-Krise: Hypoglykämie, Hyperkaliämie, Schock – Glucose und VEL nach SAA, Kortison ärztlich.',
      'HAPE: Abstieg ist die wichtigste Therapie.'
    ],
    fallen: [
      'Schmerzlosen Sehverlust mit „Vorhang“ für harmlos halten.',
      'Beim Zentralarterienverschluss ASS geben oder den Blutdruck senken – es gilt der BPR Schlaganfall.',
      'Beim Schweißer mit beidseitigen Augenschmerzen am Abend nach Fremdkörper suchen und die Verblitzung übersehen.',
      'Bei Schwindel kein BE-FAST machen – zentraler Schwindel ist ein Schlaganfall.',
      'Nach Tonsillektomie flach auf den Rücken legen (Aspiration).',
      'Bei Blut am Harnröhrenausgang einen Katheter legen wollen.',
      'Bei C. difficile nur alkoholisch desinfizieren.',
      'Kompendium-Angaben übernehmen, die nicht der SAA entsprechen (z. B. „Glucose max. 20 %ig“, „Prednisolon bei Addison-Krise nach SAA“).'
    ],
    links: [['med', 'dimenhydrinat'], ['med', 'esketamin'], ['med', 'glukose'], ['med', 'vel'], ['med', 'atropin'], ['fall', 'stroke'], ['fall', 'becken'], ['fall', 'epiglottitis']],
    quellen: ['Themenabschnitt 3.2 Spezielle Notfallmedizin, Blöcke 2–7 und Antwort-Block', 'SAA/BPR 2025: SAA Esketamin, Dimenhydrinat, Atropin, Ipratropiumbromid, Butylscopolamin, Glucose, Prednisolon; BPR Schmerzen, Schock, Schlaganfall, Hypertensiver Notfall, Polytrauma']
  }
);

window.ET_LERN.fragen.push(
  // ---- tf6-neuro
  ['tf6-neuro', 'Welche Aussagen zur Penumbra beim ischämischen Schlaganfall stimmen?', ['bereits abgestorbenes Gewebe im Infarktkern', 'Funktion erloschen, Struktur noch erhalten', 'Autoregulation gleicht einen Druckabfall aus', 'Durchblutung hängt direkt vom Blutdruck ab'], [1, 3], 'Die Penumbra ist das rettbare Hirngewebe rund um den Infarktkern, ihre Autoregulation ist gelähmt. Deshalb wird ein Erfordernishochdruck bis 220/120 mmHg nicht gesenkt.', 'TF6'],
  ['tf6-neuro', 'Wofür steht das „B“ in BE-FAST?', ['Balance – neue Gleichgewichtsstörung, Ataxie, Schwindel', 'Blutdruck', 'Bewusstsein', 'Blutzucker'], [0], 'B Balance, E Eyes, F Face, A Arms, S Speech, T Time.', 'SAA/BPR 2025, PDF-S. 155'],
  ['tf6-neuro', 'Welche Zeichen sprechen für einen Schlaganfall im hinteren (vertebrobasilären) Stromgebiet?', ['Drehschwindel und Ataxie', 'Aphasie mit Lähmung des rechten Arms', 'Neglect der linken Körperseite', 'Doppelbilder'], [0, 3], 'Auch Dysarthrie, Hemianopsie und rasche Vigilanzminderung. Aphasie (linke Hirnhälfte) und Neglect (rechte) passen zur A. cerebri media.', 'TF6'],
  ['tf6-neuro', 'Ein Patient mit akuter Hemiparese hat RR 105/70 mmHg. Was sieht das BPR Schlaganfall vor?', ['500 ml VEL i.v. (RRsys < 120 mmHg)', 'Urapidil 5 mg i.v.', 'nichts, niedriger Druck schützt vor Blutung', 'Oberkörper 90° hochlagern'], [0], 'Die Penumbra braucht Druck. Cave Herzinsuffizienz.', 'SAA/BPR 2025, PDF-S. 155–156'],
  ['tf6-neuro', 'Welche Befunde sind beim Schlaganfall laut BPR eine Instabilität mit Notarzt-Nachforderung?', ['GCS 14', 'RRsys 110 mmHg', 'epileptischer Anfall', 'RR 175/95 mmHg'], [1, 2], 'Instabil nach BPR: GCS < 11, starker Kopfschmerz, epileptischer Anfall, RRsys > 220 oder < 120 mmHg, kritische SpO₂, relevante Tachy- / Bradykardie, Hypo- / kritische Hyperglykämie, relevante Verletzungen.', 'SAA/BPR 2025, PDF-S. 155–156'],
  ['tf6-neuro', 'Was gehört in die Voranmeldung an die Stroke Unit?', ['Einnahme von Gerinnungshemmern (DOAK, Marcumar)', 'Telefonnummer von Angehörigen (Fremdanamnese, Einwilligung)', 'Symptombeginn bzw. Last-Seen-Well', 'Festlegung, ob Blutung oder Infarkt vorliegt'], [0, 1, 2], 'Dazu BE-FAST-Befund, Vorerkrankungen, Alter. Blutung und Infarkt sind präklinisch nicht sicher zu unterscheiden.', 'SAA/BPR 2025, PDF-S. 155–156'],
  ['tf6-neuro', 'Was machst du, während ein Erwachsener krampft?', ['Blutzucker messen', 'Kopf polstern, Gegenstände wegräumen', 'Beißkeil einführen', 'Arme und Beine festhalten'], [0, 1], 'Dazu Sauerstoff geben und Uhrzeit festhalten. Festhalten und Beißkeil verletzen den Patienten. Über 5 min oder bei deinem Eintreffen noch am Krampfen: wie Status epilepticus behandeln → Midazolam.', 'SAA/BPR 2025, PDF-S. 145–146'],
  ['tf6-neuro', 'Welche Zeichen bilden die Cushing-Trias bei drohender Einklemmung?', ['Tachykardie', 'Bradykardie', 'Hypertonie', 'Miosis auf beiden Seiten'], [1, 2], 'Dazu die pathologische Atmung (z.B. Cheyne-Stokes). Oft ist eine Pupille weit (Okulomotoriuskompression).', 'TF6'],
  ['tf6-neuro', 'Ein 3-jähriges Kind krampft seit 6 Minuten. Wie viel Midazolam buccal gibst du nach SAA?', ['5 mg, keine Repetition', '2,5 mg, einmal Repetition', '7,5 mg', '10 mg wie bei Erwachsenen'], [0], 'Buccal nach Alter: 1–4 Jahre 5 mg; unter 5 Jahren keine Repetition.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf6-neuro', 'Welcher Weg für Midazolam steht im BPR Krampfanfall Erwachsene an erster Stelle?', ['i.v., wenn ein Zugang möglich ist', 'rektal', 'oral', 's.c.'], [0], 'Alternativ nasal, buccal oder i.m. – wenn der Zugang Zeit kostet, nicht warten.', 'SAA/BPR 2025, PDF-S. 145'],
  ['tf6-neuro', 'Was ist die Maximaldosis Midazolam beim Krampfanfall eines Erwachsenen?', ['20 mg (erste Gabe plus eine Repetition)', '10 mg', '5 mg', 'keine Höchstdosis, bis der Anfall endet'], [0], 'z.B. 10 mg i.m. oder nasal, einmal wiederholen.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf6-neuro', 'Welche Befunde sprechen eher für einen dissoziativen (psychogenen) Anfall?', ['zugekniffene Augen, Widerstand beim Öffnen', 'Initialschrei, dann Apnoe mit Zyanose', 'Biss in den seitlichen Zungenrand', 'wechselnde Bewegungen über viele Minuten'], [0, 3], 'Zungenbiss und Einnässen fehlen meist. Initialschrei und Apnoe gehören zur tonischen Phase des Grand mal.', 'TF6'],
  ['tf6-neuro', 'Der Anfall ist beim Eintreffen vorbei, der Patient ist postiktal. Was ist richtig?', ['ohne Zungenbiss Epilepsie ausschließen', 'Seitenlage und Blutzucker messen', 'vorbeugend 10 mg Midazolam geben', 'nach Verletzungen und der Ursache suchen'], [1, 3], 'Atemweg freihalten, Monitor, Transport. Midazolam nur bei anhaltendem Anfall / Status: Vorbeugend dämpft es nur die Atmung (BPR: keine antikonvulsive Therapie).', 'SAA/BPR 2025, PDF-S. 145'],
  ['tf6-neuro', 'Ein Mann krampft, nachdem er sich an einem Stück Fleisch verschluckt hat. Was ist richtig?', ['primär hypoxischer Krampfanfall: Midazolam ist kontraindiziert', 'zuerst Atemweg frei machen und oxygenieren', 'sofort 10 mg Midazolam i.m.', 'Glucagon i.m.'], [0, 1], 'SAA Midazolam: KI „primär hypoxisch bedingter Krampfanfall“.', 'SAA/BPR 2025, PDF-S. 61'],

  // ---- tf6-endo
  ['tf6-endo', 'Ein Patient mit BZ 45 mg/dl ist wach und kann sicher schlucken. Was empfiehlt das BPR Hypoglykämie?', ['Glucose oral, BZ-Kontrolle nach ca. 10 min', 'sofort Glucose i.v.', 'Glucagon i.m.', 'abwarten bis zur Klinik'], [0], 'Nicht wach / nicht schluckfähig → i.v.-Gabe, Kontrolle nach ca. 5 min.', 'SAA/BPR 2025, PDF-S. 133'],
  ['tf6-endo', 'Welcher Zielwert gilt nach dem BPR Hypoglykämie?', ['BZ > 90 mg/dl (> 5 mmol/l)', 'BZ > 60 mg/dl', 'BZ > 200 mg/dl', 'BZ zwischen 60 und 70 mg/dl'], [0], 'Wird er nicht erreicht → Glucose erneut geben (i.v. oder oral) und wieder nachmessen.', 'SAA/BPR 2025, PDF-S. 133'],
  ['tf6-endo', 'Welche Glucagon-Dosis ist nach SAA richtig?', ['unter 25 kgKG: 0,1 mg i.m.', 'ab 4 Jahren: 3 mg nasal', 'unter 4 Jahren: 1 mg nasal', 'über 25 kgKG: 1 mg i.m.'], [1, 3], 'Unter 25 kgKG: 0,5 mg i.m. Nasal nach SAA erst ab 4 Jahren. Glucagon ist die Alternative ohne i.v.-Zugang.', 'SAA/BPR 2025, PDF-S. 53'],
  ['tf6-endo', 'Wann wirkt Glucagon schlecht oder ist kontraindiziert?', ['Einnahme von Indometacin', 'Einnahme von Metformin', 'Alkoholmissbrauch mit leeren Glykogenspeichern', 'Typ-1-Diabetes'], [0, 2], 'Auch bei schwerer Leberfunktionsstörung. Glucagon setzt Glucose aus der Leber frei, ohne Speicher keine Wirkung.', 'SAA/BPR 2025, PDF-S. 53'],
  ['tf6-endo', 'Ab welchem Blutzucker spricht das BPR von einer kritischen Hyperglykämie?', ['Erwachsene > 250 mg/dl', 'Kinder > 200 mg/dl', 'Erwachsene > 140 mg/dl', 'Kinder > 300 mg/dl'], [0, 1], 'Plus Allgemeinsymptome, ggf. Vigilanzminderung.', 'SAA/BPR 2025, PDF-S. 129–130'],
  ['tf6-endo', 'Warum gibt der Rettungsdienst bei Hyperglykämie kein Insulin?', ['Osmolarität fällt zu schnell: Hirnödem', 'Insulin wirkt bei Ketoazidose nicht', 'Kalium wandert in die Zellen: Hypokaliämie', 'Kalium wandert ins Blut: Hyperkaliämie'], [0, 2], 'Ohne Labor ist Insulin präklinisch schlecht steuerbar. Stattdessen: Volumen mit VEL, EKG, Transport.', 'SAA/BPR 2025, PDF-S. 130'],
  ['tf6-endo', 'Welche Maßnahmen gehören zum BPR Hyperglykämie?', ['Natriumbicarbonat zur Pufferung', '12-Kanal-EKG', 'Körpertemperatur messen', 'angepasste Volumengabe mit VEL'], [1, 2, 3], 'Dazu i.v.-Zugang und Anamnese (Infekt, Therapieänderung, Diätfehler, Steroide, Insulinpumpe). Keine Blindpufferung, kein Insulin.', 'SAA/BPR 2025, PDF-S. 129–130'],
  ['tf6-endo', 'Warum fehlen bei manchen Hypoglykämien Schwitzen und Zittern?', ['Einnahme von Betablockern', 'erst seit Kurzem bekannter Diabetes', 'Einnahme von Metformin', 'diabetische Neuropathie'], [0, 3], 'Auch nach langer Diabetesdauer ist die Gegenregulation gestört. Betablocker verdecken vor allem Zittern und Herzrasen, Schwitzen kann bleiben. Die Hypoglykämie zeigt sich dann direkt mit Verwirrtheit, Krampf oder Koma.', 'TF6'],
  ['tf6-endo', 'Ein 19-Jähriger hat Bauchschmerzen, tiefe schnelle Atmung und riecht nach Aceton. Woran denkst du zuerst?', ['diabetische Ketoazidose mit Pseudoperitonitis', 'Appendizitis', 'Hyperventilationssyndrom', 'Hypoglykämie'], [0], 'Kussmaul-Atmung + Azetongeruch + Bauchschmerz = DKA; BZ messen.', 'TF6'],
  ['tf6-endo', 'Was ist typisch für das hyperosmolare hyperglykämische Syndrom (HHS)?', ['BZ oft über 600 mg/dl', 'meist junge Typ-1-Diabetiker', 'Beginn über Tage bis Wochen', 'deutlicher Azetongeruch'], [0, 2], 'Typisch sind ältere Typ-2-Diabetiker mit massiver Exsikkose, ohne Azetongeruch. Azetongeruch passt zur Ketoazidose.', 'TF6'],

  // ---- tf6-abd
  ['tf6-abd', 'Welche Zeichen gehören zum akuten Abdomen?', ['Kreislaufinstabilität bis zum Schock', 'Abwehrspannung', 'Fieber (muss vorliegen)', 'Blut im Stuhl (muss vorliegen)'], [0, 1], 'Leitsymptom ist der akute Bauchschmerz, dazu Peristaltikstörung. Fieber und Blut im Stuhl können fehlen, im Alter oft sogar die Abwehrspannung.', 'TF6'],
  ['tf6-abd', 'Was beschreibt den „faulen Frieden“ beim Mesenterialinfarkt?', ['nach starkem Initialschmerz eine Phase mit weniger Schmerz, während der Darm abstirbt', 'eine Besserung, weil der Verschluss sich löst', 'Schmerzfreiheit nach Analgesie', 'den Normalbefund im EKG'], [0], 'Danach Peritonitis und Multiorganversagen – oft ältere Pat. mit Vorhofflimmern.', 'TF6'],
  ['tf6-abd', 'In welcher Reihenfolge untersuchst du den Bauch?', ['Inspektion – Auskultation – Palpation – Perkussion', 'Palpation – Auskultation – Inspektion', 'Perkussion – Palpation – Auskultation', 'nur Palpation reicht'], [0], 'IAPPF: Auskultation vor Palpation und Perkussion, sonst verändert sich die Peristaltik.', 'TF6'],
  ['tf6-abd', 'Welche Erkrankungen außerhalb des Bauchs können Bauchschmerzen machen?', ['Divertikulitis', 'Hinterwandinfarkt', 'basale Pneumonie', 'diabetische Ketoazidose'], [1, 2, 3], 'Die Divertikulitis ist abdominell. Deshalb bei Bauchschmerz: 12-Kanal-EKG, BZ, Auskultation der Lunge.', 'TF6'],
  ['tf6-abd', 'Ab welcher Schmerzstärke sieht das BPR Schmerzen ein Opioid vor?', ['NRS ≥ 6', 'NRS ≥ 3', 'NRS ≥ 9', 'nie beim Bauchschmerz'], [0], 'Ab NRS ≥ 3 Paracetamol oder Ibuprofen; bei NRS ≥ 9 darf das Opioid zuerst kommen.', 'SAA/BPR 2025, PDF-S. 104'],
  ['tf6-abd', 'Wie dosierst du Butylscopolamin nach SAA?', ['insgesamt höchstens 20 mg', '0,1 mg/kgKG langsam i.v.', 'insgesamt höchstens 40 mg', '0,3 mg/kgKG langsam i.v.'], [0, 3], 'Repetition nach 5 min möglich. Keine Anwendung bei Kindern < 12 Jahren.', 'SAA/BPR 2025, PDF-S. 46'],
  ['tf6-abd', 'Warum ist Nalbuphin bei einem Patienten mit Fentanylpflaster kontraindiziert?', ['Nalbuphin hemmt den µ-Rezeptor teilweise und kann einen Entzug auslösen', 'Nalbuphin wirkt bei ihm stärker als Morphin', 'Nalbuphin ist ein Betäubungsmittel', 'wegen der Hautreizung durch das Pflaster'], [0], 'SAA Nalbuphin: KI Dauertherapie mit µ-Agonisten, Opioidabhängigkeit / Substitution.', 'SAA/BPR 2025, PDF-S. 63'],
  ['tf6-abd', 'Welche Dimenhydrinat-Dosis gilt nach SAA?', ['6–14 Jahre: 40 mg i.v. oder rektal', 'unter 6 Jahren: 40 mg langsam i.v.', 'über 14 Jahre: 62 mg langsam i.v.', 'unter 1 Jahr: 20 mg rektal'], [0, 2], 'Unter 6 Jahren: 40 mg nur rektal. Unter 1 Jahr keine rektale Anwendung.', 'SAA/BPR 2025, PDF-S. 47'],
  ['tf6-abd', 'Welcher Blutdruck gilt bei innerer Blutung (z.B. Aortenruptur) als Ziel?', ['permissive Hypotonie, RRsys etwa 80–90 mmHg', 'normaler Blutdruck, viel Volumen geben', 'RRsys > 140 mmHg', 'RRsys 180–200 mmHg'], [0], 'Viel Volumen erhöht die Blutung und verdünnt die Gerinnung.', 'TF6'],
  ['tf6-abd', 'Ein 15-Jähriger hat seit 2 Stunden starke Hodenschmerzen und Übelkeit. Was ist richtig?', ['nach etwa 6 h droht der Verlust des Hodens', 'die nächste Klinik reicht, auch ohne Urologie', 'V.a. Hodentorsion', 'V.a. Nebenhodenentzündung, Termin am nächsten Tag'], [0, 2], 'Zeitkritisch: schnell in eine Klinik mit Urologie. Hoden hochlagern, Analgesie, zügiger Transport.', 'TF6'],
  ['tf6-abd', 'Welche Gefahr droht beim akuten Nierenversagen?', ['Hypokaliämie mit flachen T-Wellen', 'Hyperkaliämie mit Rhythmusstörungen', 'metabolische Azidose', 'Überwässerung bis zum Lungenödem'], [1, 2, 3], '12-Kanal-EKG bei Hyperkaliämie: hohe spitze T-Wellen, breite QRS.', 'TF6'],

  // ---- tf6-tox
  ['tf6-tox', 'Was steht im BPR Intoxikation vor allen anderen Maßnahmen?', ['Eigenschutz (Rückzug? Feuerwehr? Schutzkleidung?)', 'Giftnotruf anrufen', 'Naloxon geben', 'Aktivkohle geben'], [0], 'Danach Giftexposition beenden und Basismaßnahmen.', 'SAA/BPR 2025, PDF-S. 141'],
  ['tf6-tox', 'Welche Aussagen zum Giftnotruf sind laut BPR Intoxikation richtig?', ['das Telefonat darf die Erstversorgung nicht verzögern', 'Hinweise sichern und Material asservieren', 'erst nach dem Anruf mit der Versorgung beginnen', 'nur der Notarzt darf anrufen'], [0, 1], 'Symptomorientierte Therapie läuft parallel.', 'SAA/BPR 2025, PDF-S. 141'],
  ['tf6-tox', 'Welche Zeichen passen zum anticholinergen Toxidrom?', ['Bradykardie', 'Speichelfluss und Bronchorrhoe', 'trockene, heiße, rote Haut', 'Mydriasis'], [2, 3], 'Auch Tachykardie, Delir und Harnverhalt. Speichelfluss, Bronchorrhoe und Bradykardie sind cholinerg (SLUDGE).', 'TF6'],
  ['tf6-tox', 'In welcher Reihenfolge gehst du bei einer Opioid-Überdosierung nach SAA vor?', ['Kommandoatmung – Sauerstoff – Beutel-Masken-Beatmung – Naloxon titrieren', 'Naloxon – Sauerstoff – Beatmung', 'Intubation – Naloxon', 'Naloxon 0,4 mg Bolus – dann Seitenlage'], [0], 'Naloxon erst nach den primären Maßnahmen.', 'SAA/BPR 2025, PDF-S. 64'],
  ['tf6-tox', 'Was ist das Ziel der Naloxon-Gabe?', ['suffiziente Spontanatmung', 'erhaltene Schutzreflexe', 'Patient voll wach und orientiert', 'Pupillen wieder weit'], [0, 1], 'Voll wach machen → Entzug, Erbrechen, Aggression.', 'SAA/BPR 2025, PDF-S. 64'],
  ['tf6-tox', 'Welche Naloxon-Dosis gilt für ein Kind nach SAA?', ['0,01 mg/kgKG, max. 0,1 mg je Gabe', '0,1 mg/kgKG', '0,4 mg pauschal', 'Naloxon ist bei Kindern verboten'], [0], 'Alle 2 min wiederholen, bis die Atmung reicht.', 'SAA/BPR 2025, PDF-S. 64'],
  ['tf6-tox', 'Wie wird Rauchgas- bzw. CO-Intoxikation nach BPR behandelt?', ['bei Bedarf CPAP', 'Sauerstoff erst bei SpO₂ unter 92 %', 'Sauerstoff hochdosiert, Ziel FiO₂ 1,0', 'Sauerstoff nach Ziel-SpO₂ 92–96 %'], [0, 2], 'Unabhängig von der gemessenen SpO₂: Sie ist bei CO falsch hoch, es gibt keinen Zielwert.', 'SAA/BPR 2025, PDF-S. 141'],
  ['tf6-tox', 'Ab welchem Problem gibt der NotSan bei Anaphylaxie Epinephrin i.m.?', ['Giemen mit SpO₂ 90 %', 'neue Vigilanzminderung', 'nur Juckreiz und Quaddeln', 'inspiratorischer Stridor'], [0, 1, 3], 'BPR: A-, B-, C- oder D-Problem = Grad II/III → Epinephrin i.m. C-Problem: RRsys < 90 mmHg, Tachykardie, Rekap.-Zeit > 2 s, kaltschweißig. Nur Hautzeichen = Grad I.', 'SAA/BPR 2025, PDF-S. 118'],
  ['tf6-tox', 'Wie oft darfst du Epinephrin i.m. bei Anaphylaxie wiederholen?', ['alle 5 Minuten', 'nur einmal', 'alle 15 Minuten', 'gar nicht, danach nur i.v.'], [0], 'Repetition i.m. alle 5 Minuten bis zur Stabilisierung.', 'SAA/BPR 2025, PDF-S. 118'],
  ['tf6-tox', 'Ein 8-jähriges Kind (26 kg) mit Anaphylaxie Grad III. Welche Medikamente sind nach SAA richtig?', ['Epinephrin 0,15 mg i.m.', 'VEL 260 ml i.v.', 'Dimetinden 4 mg i.v.', 'Epinephrin 0,3 mg i.m.'], [1, 3], 'Epinephrin 6–12 J.: 0,3 mg. VEL 10 ml/kgKG. Prednisolon bei 15–30 kgKG: 50 mg i.v. oder 100 mg rektal. Dimetinden erst ab 12 Jahren.', 'SAA/BPR 2025, PDF-S. 118, 48, 66, 71'],
  ['tf6-tox', 'Warum zeigen Patienten im anaphylaktischen Schock oft eine warme, rote Haut?', ['Histamin weitet die Gefäße (distributiver Schock)', 'Kapillarleck mit relativem Volumenmangel', 'Fieber durch die Allergie', 'weil kein Schock vorliegt'], [0, 1], 'Anders als im hämorrhagischen Schock fehlt anfangs die Zentralisation.', 'TF6'],
  ['tf6-tox', 'Warum gehört ein stabilisierter Anaphylaxie-Patient trotzdem in die Klinik?', ['eine zweite Reaktion braucht neuen Allergenkontakt', 'nach Stunden kann eine zweite Reaktion folgen', 'Epinephrin reichert sich im Körper an', 'Epinephrin wirkt nur kurz'], [1, 3], 'Biphasischer Verlauf in 5–20 %, meist nach 6–24 h, auch ohne neuen Allergenkontakt. Deshalb mehrere Stunden überwachen (Leitlinie: schwere Fälle 24 h).', 'TF6'],
  // ---------- tf6-tox Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf6-tox', 'Eine 19-Jährige (60 kg) hat vor 3 Stunden 20 Tabletten Paracetamol 500 mg oral eingenommen. Ihr ist nur leicht übel. Was ist richtig?', ['das Antidot gibt der NotSan vor Ort', 'bei nur leichter Übelkeit war die Dosis ungefährlich', 'der Leberschaden zeigt sich erst nach 1–2 Tagen', 'Acetylcystein wirkt am besten in den ersten ca. 10 h'], [2, 3], '10 g sind über 150 mg/kgKG und damit toxisch. In die Klinik, Einnahmezeit, Menge und Packungen mitnehmen; das Antidot gibt es nur dort. Nach einem Suizidversuch gehört die psychiatrische Abklärung dazu.', 'Notfallsanitäter Heute, Kap. 40'],
  ['tf6-tox', 'Eine 22-Jährige liegt auf einer Party bewusstlos am Boden; Freunde berichten von „Liquid Ecstasy“ (GHB). AF 7/min, SpO₂ 86 %. Was tust du zuerst?', ['Atemweg freimachen und mit Beutel-Maske und O₂ beatmen', 'Naloxon 0,4 mg i.v. als Antidot gegen GHB', 'Midazolam gegen die zu erwartende Unruhe', 'in Seitenlage ausschlafen lassen, ohne Monitoring'], [0], 'GHB ist kein Opioid und hat kein Antidot – Atemweg und Beatmung entscheiden.', 'Notfallsanitäter Heute, Kap. 40; SAA/BPR 2025, PDF-S. 141'],
  ['tf6-tox', 'Welche Aussagen zu synthetischen Cannabinoiden („Spice“) stimmen?', ['machen typisch Miosis und Atemdepression', 'lassen sich mit Naloxon aufheben', 'wirken um ein Vielfaches stärker als THC', 'können Krampfanfälle auslösen'], [2, 3], 'Häufig sind auch Tachykardie, Erbrechen und Agitation. Geraucht führt Cannabis selten zu schweren Verläufen, synthetische Cannabinoide dagegen häufig.', 'Notfallsanitäter Heute, Kap. 40'],
  ['tf6-tox', 'Eine Patientin nimmt seit Jahren Citalopram, seit gestern zusätzlich ein neues Medikament. Jetzt: 39,2 °C, HF 128/min, BZ 110 mg/dl, Schwitzen, Unruhe, Zittern, gesteigerte Reflexe mit Klonus. Woran denkst du?', ['Serotonin-Syndrom', 'anticholinerges Toxidrom', 'malignes neuroleptisches Syndrom', 'Hypoglykämie'], [0], 'Anticholinerg: trockene, heiße Haut. MNS: Neuroleptika und Rigor statt Klonus. Der BZ ist normal.', 'Themenabschnitt 3.4, Block 6'],
  ['tf6-tox', 'Was tust du präklinisch bei einem Serotonin-Syndrom?', ['Medikamentenplan und Packungen sichern', 'Fentanyl, um den Patienten zu beruhigen', 'warm zudecken, weil der Patient zittert', 'Temperatur messen und kühlen'], [0, 3], 'Dazu VEL, 12-Kanal-EKG, Notarzt. Die SAA Midazolam nennt nur Krampfanfall und Analgosedierung, Benzodiazepine gegen die Agitation gibt der Notarzt. Fentanyl wirkt selbst serotonerg.', 'Themenabschnitt 3.4, Block 6; SAA/BPR 2025 (SAA Midazolam)'],
  // ---------- tf6-spez (Schritt 39.5b, 20.12.2026) ----------
  ['tf6-spez', 'Eine 60-Jährige sieht seit einer Stunde Lichtblitze, „Rußregen“ und einen dunklen Schatten, der von außen ins Gesichtsfeld wandert. Sie hat keine Schmerzen. Woran denkst du?', ['Netzhautablösung (Amotio retinae)', 'akuter Glaukomanfall', 'Migräne ohne Kopfschmerz', 'Bindehautentzündung'], [0], 'Der Glaukomanfall ist schmerzhaft mit hartem, rotem Auge.', 'Themenabschnitt 3.2, Block 2'],
  ['tf6-spez', 'Was tust du bei einer perforierenden Augenverletzung mit steckendem Metallsplitter?', ['nur das verletzte Auge fest verbinden', 'beide Augen druckfrei steril abdecken', 'Splitter belassen', 'Splitter mit viel Wasser ausspülen'], [1, 2], 'Oberkörper etwa 30° hoch, Augenklinik. Fremdkörper werden präklinisch nie entfernt; beide Augen abdecken verhindert Mitbewegungen.', 'Themenabschnitt 3.2, Block 2'],
  ['tf6-spez', 'In der Kontraindikationsliste welcher SAA-Medikamente steht das Engwinkelglaukom?', ['Esketamin', 'Fentanyl', 'Atropin', 'Dimenhydrinat'], [2, 3], 'Auch Butylscopolamin und Ipratropiumbromid. Die anticholinerge Wirkung kann einen Glaukomanfall auslösen. Bei Dimetinden und Esketamin steht das Glaukom nur unter „Nutzen- / Risiko-Abwägung“.', 'SAA/BPR 2025 (SAA Atropin, Butylscopolamin, Dimenhydrinat)'],
  ['tf6-spez', 'Ein Mann unter Apixaban hat seit 30 min Nasenbluten; trotz Vorbeugen läuft Blut den Rachen hinunter. Woran denkst du, und wie gehst du vor?', ['Kopf in den Nacken, Blut schlucken lassen', 'Kopf nach vorn, Blut ausspucken lassen', 'V.a. hintere Blutung', 'V.a. vordere Blutung am Locus Kiesselbachii'], [1, 2], 'Hintere Blutungen sind schwer zu stillen, vor allem unter Antikoagulation. Trotzdem zuerst im Sitzen die Nasenflügel 10 min zusammendrücken. Kopf in den Nacken: Aspiration, und der Blutverlust bleibt verborgen.', 'Themenabschnitt 3.2, Block 3'],
  ['tf6-spez', 'Welche Trias kennzeichnet den Morbus Menière?', ['einseitige Hörminderung', 'einseitige Gesichtslähmung', 'anfallsartiger Drehschwindel', 'Doppelbilder'], [0, 2], 'Dritter Teil der Trias: Tinnitus. Doppelbilder oder Lähmungen sprechen für einen zentralen Schwindel (Schlaganfall).', 'Themenabschnitt 3.2, Block 3'],
  ['tf6-spez', 'Ein 28-Jähriger blutet am 7. Tag nach einer Mandel-OP schwallartig aus dem Mund, RR 85/50 mmHg. Wie lagerst du ihn, und was tust du?', ['sitzen und vorbeugen bzw. Seitenlage, Absaugbereitschaft', 'Notarzt, Zugänge, VEL nach BPR Schock', 'flache Rückenlage zur Schockbekämpfung', 'Rachen mit dem Spatel genau inspizieren'], [0, 1], 'Rückenlage führt zur Aspiration. Nachblutungen nach Tonsillektomie treten typisch am Tag 5–8 auf.', 'Themenabschnitt 3.2, Block 3'],
  ['tf6-spez', 'Ein Patient mit bekannter Nebenniereninsuffizienz ist nach einem Magen-Darm-Infekt somnolent, BZ 44 mg/dl, RR 74/42 mmHg. Was machst du präklinisch?', ['Glucose-Gel in den Mund geben', 'Prednisolon i.v.: Die SAA nennt die Addison-Krise als Indikation', 'Glucose 8–10 g i.v. (80–100 ml Glucose 10 %)', 'VEL über einen sicheren Zugang'], [2, 3], 'Glucosedosis für Erwachsene. Notfallausweis suchen, Notarzt: Hydrocortison ist ärztlich. Die SAA Prednisolon nennt nur Anaphylaxie, Bronchialobstruktion und Pseudokrupp. Somnolent: nichts oral (Aspiration).', 'Themenabschnitt 3.2, Block 4; SAA/BPR 2025 (SAA Glucose, Prednisolon)'],
  ['tf6-spez', 'Welche Befunde sprechen für eine thyreotoxische Krise und gegen ein Myxödem-Koma?', ['Fieber und warme, feuchte Haut', 'Bradykardie und Hypoventilation', 'Tachykardie oder Vorhofflimmern', 'Hypothermie und teigige Haut'], [0, 2], 'Zur thyreotoxischen Krise gehört auch Unruhe bis Delir. Hypothermie, Bradykardie und Hypoventilation kennzeichnen das Myxödem-Koma.', 'Themenabschnitt 3.2, Block 4'],
  ['tf6-spez', 'Ein 14-Jähriger hat plötzlich starke Schmerzen im linken Hoden und erbricht. Woran denkst du, und wie gehst du vor?', ['Hoden vor dem Transport zurückdrehen', 'V.a. Hodentorsion', 'Analgesie nach BPR Schmerzen', 'für die OP bleiben 24 Stunden Zeit'], [1, 2], 'Nekrose nach 4–6 Stunden: sofort in Urologie / Kinderchirurgie mit Voranmeldung. Repositionsversuche gehören nicht in den Rettungsdienst.', 'Themenabschnitt 3.2, Block 5'],
  ['tf6-spez', 'Ein Bergsteiger auf 3.800 m hat Luftnot, Husten mit schaumigem Auswurf und Rasselgeräusche. Was ist die wichtigste Maßnahme?', ['Abstieg bzw. Abtransport ohne Eigenanstrengung', 'Furosemid und weiter aufsteigen', 'Nitrospray und abwarten', 'körperliche Aktivität zur Akklimatisierung'], [0], 'HAPE: Abstieg und Sauerstoff; Medikamente und Überdrucksack sind ärztlich.', 'Themenabschnitt 3.2, Block 7'],
  ['tf6-spez', 'Warum reicht bei Clostridioides difficile die alkoholische Händedesinfektion allein nicht?', ['Alkohol tötet die Sporen nicht ab', 'C. difficile wird aerogen übertragen', 'Alkohol greift die Handschuhe an', 'C. difficile ist ein Virus'], [0], 'Nach der Desinfektion Hände mit Wasser und Seife waschen; Flächen sporozid desinfizieren.', 'Themenabschnitt 3.2, Block 6'],
  // ---------- tf6-spez Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf6-spez', 'Ein 72-Jähriger mit Vorhofflimmern sieht seit 20 Minuten auf dem rechten Auge plötzlich nichts mehr. Keine Schmerzen, keine Lichtblitze, RR 178/96 mmHg. Was ist richtig?', ['ASS i.v. gegen den Embolus', 'BE-FAST, BZ und 12-Kanal-EKG', 'Urapidil bis RRsys 140 mmHg', 'RR 178/96 mmHg nicht senken'], [1, 3], 'V.a. Zentralarterienverschluss: zeitkritisch wie ein Schlaganfall. Es gilt der BPR Schlaganfall: kein ASS, kein Heparin, RR erst über 220/120 mmHg senken.', 'Themenabschnitt 3.2, Block 2; SAA/BPR 2025 (BPR Schlaganfall)'],
  ['tf6-spez', 'Ein Schweißer hat am Abend nach der Arbeit starke Schmerzen, Tränenfluss und Lichtscheu an beiden Augen. Woran denkst du zuerst?', ['Verblitzung (UV-Schaden der Hornhaut)', 'akuter Glaukomanfall', 'Netzhautablösung', 'Zentralarterienverschluss'], [0], 'Typisch: beidseitig nach 3–12 h Latenz. Lichtschutz, feucht-kühlende Kompressen, Augenarzt.', 'Themenabschnitt 3.2, Block 2'],
  ['tf6-spez', 'Eine 45-Jährige hört seit dem Aufwachen auf dem linken Ohr deutlich schlechter und hat ein Rauschen im Ohr. Kein Trauma, kein Schwindel, keine weiteren Ausfälle. Was ist am wahrscheinlichsten?', ['Hörsturz', 'Explosionstrauma', 'Morbus Menière', 'Schädelbasisfraktur'], [0], 'Menière: zusätzlich anfallsartiger Drehschwindel. Kommen Schwindel, Doppelbilder oder Ataxie dazu → wie Schlaganfall.', 'Themenabschnitt 3.2, Block 3']
);

window.ET_LERN.karten.push(
  // ---- tf6-neuro
  ['tf6-neuro', 'BE-FAST – was prüfst du?', ['B Balance: Gang, Stand, Ataxie', 'E Eyes: Doppelbilder, Sehverlust', 'F Face: hängender Mundwinkel', 'A Arms: Arm-Vorhalteversuch', 'S Speech: Dysarthrie / Aphasie', 'T Time: Last-Seen-Well'], 'SAA/BPR 2025, PDF-S. 155'],
  ['tf6-neuro', 'Infarktkern vs. Penumbra?', ['Kern: < 10–12 ml/100 g/min, Zelltod', 'Penumbra: 12–22 ml/100 g/min, Funktion aus, Struktur erhalten', 'Penumbra = rettbar, Autoregulation gelähmt', '→ Erfordernishochdruck nicht senken'], 'TF6'],
  ['tf6-neuro', 'BPR Schlaganfall: Blutdruck-Regeln?', ['RRsys < 120 → 500 ml VEL', '≤ 220/120 tolerieren', '> 220 sys. und / oder > 120 dia. → Urapidil 5 mg langsam i.v., max. 25 mg', 'Ziel 180–200 mmHg, nicht < 180'], 'SAA/BPR 2025, PDF-S. 155–156'],
  ['tf6-neuro', 'Stroke Mimics?', ['Hypoglykämie (immer BZ!)', 'postiktale Todd’sche Parese', 'Migräne mit Aura', 'Intoxikation, Sepsis, Hypovolämie', 'chronisches Subduralhämatom'], 'TF6'],
  ['tf6-neuro', 'Schlaganfall: wann Notarzt (BPR)?', ['GCS < 11', 'starker Kopfschmerz', 'epileptischer Anfall', 'RRsys > 220 oder < 120, kritische SpO₂, relevante Tachy- / Bradykardie', 'Hypo- / kritische Hyperglykämie, relevante Verletzungen'], 'SAA/BPR 2025, PDF-S. 155–156'],
  ['tf6-neuro', 'Schlaganfall: was ist präklinisch verboten?', ['ASS und Heparin (Blutung nicht ausgeschlossen)', 'i.m.-Injektionen (Lyse)', 'Zugang / RR-Manschette am gelähmten Arm', 'RR ≤ 220/120 senken', 'Insulin'], 'SAA/BPR 2025, PDF-S. 155–156'],
  ['tf6-neuro', 'Status epilepticus – Definition?', ['Krampfanfall > 5 Minuten', 'oder mehrere Anfälle ohne Wiedererlangen des Bewusstseins'], 'SAA/BPR 2025, PDF-S. 145'],
  ['tf6-neuro', 'Midazolam buccal – Dosis nach Alter (SAA)?', ['3–11 Monate: 2,5 mg', '1–4 Jahre: 5 mg', '5–9 Jahre: 7,5 mg', 'ab 10 Jahre: 10 mg', 'unter 5 Jahren keine Repetition, unter 3 Monaten keine Gabe'], 'SAA/BPR 2025, PDF-S. 61'],
  ['tf6-neuro', 'Midazolam nasal – Dosis nach Gewicht (SAA)?', ['bis 10 kgKG: 2,5 mg (keine Repetition)', '10–20 kgKG: 5 mg', '> 20 kgKG / Erwachsene: 10 mg (5 mg je Nasenloch)', 'max. eine Repetition, max. 20 mg'], 'SAA/BPR 2025, PDF-S. 61'],
  ['tf6-neuro', 'Ursachen eines Krampfanfalls?', ['metabolisch: Hypoglykämie, Hyponatriämie', 'hypoxisch: Ersticken, Kreislaufstillstand, CO', 'strukturell: SHT, Blutung, Tumor, Meningitis', 'toxisch / Entzug: Alkohol, Benzodiazepine, Kokain', 'Eklampsie, Fieber (Kind)'], 'TF6'],
  ['tf6-neuro', 'Konvulsive Synkope oder Grand mal?', ['Synkope: Zuckungen nur 10–20 s', 'rasch wieder orientiert (1–2 min)', 'selten Zungenbiss', '→ 12-Kanal-EKG (kardiale Ursache?)'], 'TF6'],
  ['tf6-neuro', 'Typische Fehler beim Krampfanfall?', ['Midazolam bei hypoxischem Anfall (Bolus)', 'zu ängstlich titrieren (1–2 mg)', 'Beißkeil / Festhalten', 'BZ-Messung vergessen', 'Konzentrationen verwechseln (5 mg/ml vs. 1 mg/ml)'], 'TF6'],

  // ---- tf6-endo
  ['tf6-endo', 'BPR Hypoglykämie – Ablauf?', ['BZ < 60 mg/dl', 'wach + schluckfähig: Glucose oral, Kontrolle nach ca. 10 min', 'sonst: i.v.-Zugang, Glucose i.v., Kontrolle nach ca. 5 min', 'kein Zugang: Glucagon', 'Ziel BZ > 90 mg/dl, sonst Glucose wiederholen'], 'SAA/BPR 2025, PDF-S. 133'],
  ['tf6-endo', 'Glucose i.v. – wie genau (SAA)?', ['Erw. / Kinder > 30 kg: 8–10 g', 'Kinder: 0,2 g/kgKG', 'max. 20 %ig', 'in laufende VEL, sichere intravasale Lage', 'Repetition nach BZ-Kontrolle'], 'SAA/BPR 2025, PDF-S. 54'],
  ['tf6-endo', 'Glucagon – Dosis und KI (SAA)?', ['> 25 kgKG: 1 mg i.m.', '< 25 kgKG: 0,5 mg i.m.', 'ab 4 Jahren: 3 mg nasal', 'KI: leere Glykogenspeicher (Alkohol, Leber), Indometacin', 'Charge dokumentieren'], 'SAA/BPR 2025, PDF-S. 53'],
  ['tf6-endo', 'Hypoglykämie: autonome Zeichen?', ['Schwitzen, kaltschweißige Haut', 'Zittern, Unruhe', 'Tachykardie', 'Heißhunger', 'können unter Betablockern fehlen'], 'TF6'],
  ['tf6-endo', 'Hypoglykämie: neuroglykopene Zeichen?', ['Verwirrtheit, Aggressivität', 'Sprach- und Sehstörungen', 'Hemiparese („Stroke Mimic“)', 'Krampfanfall', 'Koma'], 'TF6'],
  ['tf6-endo', 'DKA – typische Zeichen?', ['BZ meist 250–500 mg/dl', 'Kussmaul-Atmung, Azetongeruch', 'Exsikkose, Durst, Polyurie', 'Übelkeit, Bauchschmerz (Pseudoperitonitis)', 'meist Typ-1-Diabetes'], 'TF6'],
  ['tf6-endo', 'HHS – typische Zeichen?', ['BZ oft > 600 mg/dl', 'schleichend über Tage bis Wochen', 'massive Exsikkose', 'kein Azetongeruch', 'meist ältere Typ-2-Diabetiker'], 'TF6'],
  ['tf6-endo', 'BPR Hyperglykämie – Maßnahmen?', ['kritisch: Erw. > 250, Kinder > 200 mg/dl + Symptome', '12-Kanal-EKG', 'i.v.-Zugang, angepasste Volumengabe (VEL)', 'Körpertemperatur messen', 'Ursache: Infekt, Diätfehler, Insulinpumpe?', 'kein Insulin, keine Blindpufferung'], 'SAA/BPR 2025, PDF-S. 129–130'],
  ['tf6-endo', 'Warum kein Insulin im Rettungsdienst?', ['Kalium wandert in die Zellen → Hypokaliämie, Rhythmusstörungen', 'Osmolarität fällt zu schnell → Hirnödem (Kinder!)', 'ohne Labor nicht steuerbar'], 'SAA/BPR 2025, PDF-S. 130'],

  // ---- tf6-abd
  ['tf6-abd', 'Viszeraler vs. parietaler Schmerz?', ['viszeral: dumpf, krampfartig, schlecht lokalisierbar', 'parietal: scharf, gut lokalisierbar, Schonhaltung', 'parietal = Bauchfell gereizt (Peritonitis)'], 'TF6'],
  ['tf6-abd', 'Akutes Abdomen – Definition?', ['akuter Bauchschmerz', 'Abwehrspannung', 'Peristaltikstörung', 'Kreislaufinstabilität bis Schock'], 'TF6'],
  ['tf6-abd', 'Mechanischer vs. paralytischer Ileus?', ['mechanisch: klingende, hochgestellte Darmgeräusche', 'paralytisch: „Totenstille“', 'beide: Erbrechen, Stuhl- und Windverhalt', 'Butylscopolamin bei Ileus kontraindiziert'], 'TF6'],
  ['tf6-abd', 'Bauchschmerz – welche Diagnostik ist Pflicht?', ['12-Kanal-EKG (Hinterwandinfarkt)', 'BZ (Ketoazidose)', 'Temperatur (Sepsis)', 'RR an beiden Armen bei V.a. Aorta', 'Auskultation vor Palpation'], 'TF6'],
  ['tf6-abd', 'BPR Schmerzen – Stufen?', ['NRS ≥ 3: Paracetamol oder Ibuprofen', 'Kolik: ggf. Butylscopolamin', 'NRS ≥ 6: Opioid oder Esketamin / Midazolam', 'NRS ≥ 9: Opioid darf zuerst', 'O₂ prüfen, Atemfrequenz überwachen'], 'SAA/BPR 2025, PDF-S. 104'],
  ['tf6-abd', 'Butylscopolamin – Dosis und KI (SAA)?', ['0,3 mg/kgKG langsam i.v., Repetition nach 5 min, max. 20 mg', 'nicht < 12 Jahre', 'KI: Tachykardie / Tachyarrhythmie, Engwinkelglaukom, Ileus, Stenosen im Magen-Darm-Trakt, Myasthenie, Schwangerschaft'], 'SAA/BPR 2025, PDF-S. 46'],
  ['tf6-abd', 'Butylscopolamin bei Nierenkolik – was gilt?', ['BPR Schmerzen: „ggf.“ bei kolikartigen Bauchschmerzen', 'SAA: bei Nierenkoliken laut Leitlinie nicht mehr angezeigt', '→ Paracetamol oder Ibuprofen, ab NRS 6 Opioid', 'Gallenkolik: weiter möglich'], 'SAA/BPR 2025, PDF-S. 46, 104'],
  ['tf6-abd', 'Blutdruckziele bei Bauch- / Gefäßnotfall?', ['innere Blutung / Ruptur: permissive Hypotonie, RRsys um 80–90 mmHg', 'Aortensyndrom ohne Schock: ab > 140 mmHg Urapidil, Ziel 100–120 mmHg', 'kein ASS, kein Heparin, kein Ibuprofen'], 'SAA/BPR 2025, PDF-S. 114'],
  ['tf6-abd', 'Hodentorsion?', ['plötzlicher Hodenschmerz, oft Jugendliche', 'Übelkeit, Erbrechen', 'nach etwa 6 h Hodenverlust', '→ sofort Urologie'], 'TF6'],
  ['tf6-abd', 'Akutes Nierenversagen – Gefahren?', ['Hyperkaliämie (EKG!)', 'Überwässerung, Lungenödem', 'metabolische Azidose', 'Ursachen: prärenal (Schock), renal, postrenal (Abflussstörung)'], 'TF6'],

  // ---- tf6-tox
  ['tf6-tox', 'BPR Intoxikation – Ablauf?', ['Eigenschutz: Rückzug, Feuerwehr, Schutzkleidung', 'Giftexposition beenden', 'Basismaßnahmen, Zugang', 'Opioid → Naloxon; CO → FiO₂ 1,0', 'asservieren, Giftnotruf ohne Verzögerung der Versorgung'], 'SAA/BPR 2025, PDF-S. 141'],
  ['tf6-tox', 'Opioides Toxidrom?', ['Miosis (Stecknadelkopf)', 'Bradypnoe bis Apnoe', 'Bewusstseinsstörung', 'Hypotonie, Bradykardie', 'Einstichstellen, Opiatpflaster'], 'SAA/BPR 2025, PDF-S. 141'],
  ['tf6-tox', 'Naloxon nach SAA?', ['erst Kommandoatmung, O₂, Beutel-Maske', 'Erw. 0,1 mg langsam i.v. alle 2 min', 'Kind 0,01 mg/kgKG', 'Ziel: Spontanatmung + Schutzreflexe', 'kürzer wirksam als Opioide → überwachen'], 'SAA/BPR 2025, PDF-S. 64'],
  ['tf6-tox', 'Überdosis durch Fentanylpflaster – was zusätzlich zum Naloxon?', ['am ganzen Körper nach Pflastern suchen', 'alle entfernen (Handschuhe), Haut abwischen', 'Vorrat in der Haut wirkt noch Stunden nach', '→ lückenlos überwachen, Klinik'], 'SAA/BPR 2025, PDF-S. 64, 141'],
  ['tf6-tox', 'Cholinerges Toxidrom (SLUDGE)?', ['Salivation (Speichel)', 'Lacrimation (Tränen)', 'Urination, Defäkation', 'GI-Krämpfe, Emesis', 'Bronchorrhoe, Miosis, Bradykardie'], 'TF6'],
  ['tf6-tox', 'Anticholinerges Toxidrom?', ['weite Pupillen', 'trockene, heiße, rote Haut', 'Tachykardie, Fieber', 'Delir, Harnverhalt'], 'TF6'],
  ['tf6-tox', 'CO-Vergiftung – worauf achten?', ['Eigenschutz, CO-Warner, Feuerwehr', 'SpO₂ falsch normal', 'Kopfschmerz, Schwindel, Übelkeit, Verwirrtheit', '15 l/min über Reservoirmaske (FiO₂ 1,0)', 'schwere Fälle: Druckkammer prüfen'], 'SAA/BPR 2025, PDF-S. 68, 141'],
  ['tf6-tox', 'Anaphylaxie – Schweregrade?', ['I: nur Haut', 'II: + Magen-Darm, Dyspnoe, RR-Abfall, Tachykardie', 'III: Stridor, Bronchospasmus, Schock', 'IV: Atem- / Kreislaufstillstand'], 'TF6'],
  ['tf6-tox', 'Epinephrin i.m. bei Anaphylaxie (SAA)?', ['ab A-, B-, C- oder D-Problem', '> 12 J.: 0,5 mg', '6–12 J.: 0,3 mg', '< 6 J.: 0,15 mg', 'M. vastus lateralis, Repetition alle 5 min'], 'SAA/BPR 2025, PDF-S. 118, 49'],
  ['tf6-tox', 'Anaphylaxie – Zusatztherapie (SAA)?', ['Stridor: Epinephrin vernebeln', 'Giemen: Salbutamol vernebeln', 'VEL: > 12 J. 500–1.000 ml, ≤ 12 J. 10 ml/kgKG', 'Dimetinden 4–8 mg i.v. (nur > 12 J.)', 'Prednisolon: > 12 J. 250 mg; 30–60 kg 100 mg; 15–30 kg 50 mg i.v. / 100 mg rektal'], 'SAA/BPR 2025, PDF-S. 118, 48, 66, 71'],
  ['tf6-tox', 'Anaphylaxie – typische Fehler?', ['Kortison / Antihistaminikum vor Epinephrin', 'Zeit mit Venenpunktion statt i.m.-Gabe verlieren', 'Dimetinden unter 12 Jahren', 'stabilen Patienten vor Ort lassen (biphasisch!)'], 'TF6'],
  // ---------- tf6-tox Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf6-tox', 'Ab welcher oral eingenommenen Menge wird Paracetamol lebertoxisch?', ['**≥ 150 mg/kgKG** innerhalb von 24 h', 'Erwachsene ca. **7,5 g**', 'Abbauprodukt NAPQI, Glutathion erschöpft → Leberzellnekrose'], 'Notfallsanitäter Heute, Kap. 40'],
  ['tf6-tox', 'In welchen drei Phasen verläuft eine Paracetamol-Vergiftung?', ['< 24 h: Übelkeit, Erbrechen', '24–48 h: beschwerdearme Latenz (Leberwerte steigen)', '> 48 h: Leberversagen – Ikterus, Hypoglykämie, Gerinnungsstörung, Enzephalopathie', '→ immer Klinik; Antidot Acetylcystein wirkt am besten früh (ca. 10 h)'], 'Notfallsanitäter Heute, Kap. 40'],
  ['tf6-tox', 'Wie versorgst du eine GHB-Vergiftung („Liquid Ecstasy“)?', ['Atemweg sichern, Seitenlage bzw. Beatmung', 'Monitoring: Atemdepression, Bradykardie, Erbrechen / Aspiration', '**kein Antidot** – Naloxon wirkt nicht', 'V.a. K.-o.-Tropfen: Getränkereste und Hinweise sichern, Klinik informieren'], 'Notfallsanitäter Heute, Kap. 40'],
  ['tf6-tox', 'Welche Symptom-Trias kennzeichnet das Serotonin-Syndrom?', ['vegetativ: Fieber, Tachykardie, Schwitzen, Durchfall', 'psychisch: Agitiertheit, Verwirrtheit', 'neuromuskulär: Tremor, **Hyperreflexie, Klonus**', 'Auslöser: SSRI / SSNRI + MAO-Hemmer, Opioide (SAA Fentanyl: serotonerge UAW)'], 'Themenabschnitt 3.4, Block 6; SAA/BPR 2025 (SAA Fentanyl)'],
  ['tf6-tox', 'Wie grenzt du das Serotonin-Syndrom vom malignen neuroleptischen Syndrom ab?', ['Serotonin-Syndrom: Antidepressiva-Kombination (SSRI, MAO-Hemmer), **Klonus / Hyperreflexie**, Durchfall', 'MNS: Neuroleptika (z. B. Haloperidol), **Rigor** (Muskelsteife), CK-Anstieg', 'beide: Fieber, Tachykardie, Bewusstseinsstörung → kühlen, VEL, Notarzt'], 'Themenabschnitt 3.4, Block 6'],
  // ---------- tf6-spez (Schritt 39.5b, 20.12.2026) ----------
  ['tf6-spez', 'Wie versorgst du eine Augenverätzung?', ['sofort und lange spülen, Lid spreizen', 'feste Partikel (Kalk) vorher trocken entfernen', 'Laugen gefährlicher als Säuren (Kolliquationsnekrose)', 'Augenklinik'], 'Themenabschnitt 3.2, Block 2'],
  ['tf6-spez', 'Wie unterscheidest du eine Netzhautablösung von einem akuten Glaukomanfall?', ['Netzhautablösung: schmerzlos, Lichtblitze, Rußregen, Schatten / Vorhang', 'Glaukomanfall: starke Schmerzen, harter roter Bulbus, weite starre Pupille, Erbrechen', 'beide: Augenklinik'], 'Themenabschnitt 3.2, Block 2'],
  ['tf6-spez', 'Woran erkennst du eine hintere Nasenblutung, und was gilt bei klarer Flüssigkeit nach Trauma?', ['hinten: Blut läuft trotz Vorbeugen den Rachen hinunter, schwer zu stillen', 'Maßnahmen: sitzen, vorbeugen, ausspucken, 10 min komprimieren', 'klare Flüssigkeit nach Trauma: V.a. Schädelbasisfraktur', 'dann nichts in die Nase, nicht schnäuzen, locker vorlegen'], 'Themenabschnitt 3.2, Block 3'],
  ['tf6-spez', 'Wie grenzt du Morbus Menière, Neuritis vestibularis und zentralen Schwindel ab?', ['Menière: Drehschwindel + Tinnitus + einseitige Hörminderung', 'Neuritis vestibularis: tagelanger Drehschwindel, keine Hörminderung', 'zentral: Schlaganfall im Hirnstamm / Kleinhirn, oft Doppelbilder, Sprechstörung, Ataxie', 'immer BE-FAST – Verdacht: Stroke Unit'], 'Themenabschnitt 3.2, Block 3'],
  ['tf6-spez', 'Was passiert bei der Addison-Krise, und was machst du präklinisch?', ['Aldosteronmangel: Natrium- / Wasserverlust, Hyperkaliämie', 'Kortisolmangel: Hypoglykämie, therapieresistenter Schock', 'O₂, VEL, Glucose nach SAA (Erwachsene 8–10 g = 80–100 ml Glucose 10 %)', 'Notfallausweis, Notarzt – Kortison (Hydrocortison) ist ärztlich, kein SAA-Medikament'], 'Themenabschnitt 3.2, Block 4'],
  ['tf6-spez', 'Was gilt bei Hodentorsion und Paraphimose?', ['Hodentorsion: Nekrose nach 4–6 h, keine Reposition, sofort Urologie', 'Paraphimose: Vorhaut schnürt die Eichel ab – kühlen, Analgesie, Urologie', 'Analgesie nach BPR Schmerzen'], 'Themenabschnitt 3.2, Block 5'],
  ['tf6-spez', 'Welche Schutzmaßnahmen brauchst du bei offener Tuberkulose, Masern und Ebola?', ['Tbc: FFP2 für das Team, Patient mit Mund-Nasen-Schutz', 'Masern: FFP2, nur immunes Personal', 'Ebola: maximale PSA (FFP3, flüssigkeitsdichter Anzug, Visier, doppelte Handschuhe), Sonderisoliereinheit'], 'Themenabschnitt 3.2, Block 6'],
  // ---------- tf6-spez Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf6-spez', 'Zentralarterienverschluss: nach welchem BPR versorgst du ihn, und was heißt das konkret?', ['Zeichen: schlagartige, schmerzlose einseitige Erblindung, oft nach Amaurosis fugax', '= Schlaganfall des Auges: BE-FAST, BZ, 12-Kanal-EKG', 'BPR Schlaganfall: RR erst über **220/120 mmHg** senken, kein ASS / Heparin', 'Voranmeldung, zügiger Transport'], 'Themenabschnitt 3.2, Block 2; SAA/BPR 2025 (BPR Schlaganfall)'],
  ['tf6-spez', 'Wie versorgst du eine Verblitzung?', ['typisch: nach **3–12 h** beidseitig Lichtscheu, Lidkrampf, Tränenfluss (UV: Schweißen, Schnee)', 'Lichtschutz, feucht-kühlende Kompressen', 'Analgesie nach BPR Schmerzen', 'Augenarzt'], 'Themenabschnitt 3.2, Block 2'],
  ['tf6-spez', 'Hörsturz: wann musst du an einen Schlaganfall denken?', ['Hörsturz allein: plötzliche einseitige Hörminderung, oft Tinnitus und Druckgefühl', 'zusätzlich Schwindel, Doppelbilder, Ataxie oder Sprechstörung → zentrale Ursache möglich', 'dann BE-FAST und Vorgehen nach BPR Schlaganfall'], 'Themenabschnitt 3.2, Block 3']
);
