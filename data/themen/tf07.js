/* Themenfeld 7: Traumatologie, Wundversorgung, thermische & Umwelteinflüsse – ausgearbeitet am 06.12.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquelle: Sources/Themenfelder/Themenfeld_7_….pdf (Kompendium, 32 PDF-Seiten; Text in Sources/_Text/Themenfeld_7.txt):
 * Inhaltsverzeichnis S. 1–3, Block 1 Polytrauma / hämorrhagischer Schock S. 4–6, Block 2 Kritische Blutung / Thoraxentlastung S. 7–9,
 * Block 3 SHT / Wirbelsäule S. 10–12, Block 4 Extremitäten / Wunden S. 13–15, Block 5 Thermische Verletzungen / Inhalationstrauma S. 16–18,
 * Block 6 Kälte / Hitze S. 19–21, Block 7 Strom / Tauchen / Ertrinken S. 22–24, Antwort-Block S. 25–32.
 * Werte abgeglichen mit den SAA-geprüften App-Daten (data/drugs.js, data/invasiv.js, data/scores.js) und dem SAA/BPR-Text
 * (SAA Tourniquet S. 29, Beckenschlinge S. 30, Achsengerechte Immobilisation S. 31, Thoraxentlastung S. 32, BPR Kritische Blutung S. 98–99,
 * Schock S. 106–107, Hypothermie S. 135–136, Polytrauma S. 153–154, Stromunfall S. 159–160, Thermische Verletzungen S. 161–162).
 * Abweichungen des Kompendiums (als Prüfungsfalle gelehrt, SAA-Wert gilt):
 * – Ziel-SpO₂ 94–98 % pauschal bei Polytrauma / SHT (SAA Sauerstoff 92–96 %; 94–98 % nennt die SAA/BPR nur bei Schlaganfall /
 *   neurologischem Defizit und Post-ROSC; beim SHT entscheidend: nie < 90 %)
 * – Esketamin nasal „0,4 mg/kgKG“ (Block 1; SAA Esketamin: nasal / i.m. 1 mg/kgKG – Block 4 nennt es richtig)
 * – Midazolam pauschal „1 mg i.v.“ zur Analgosedierung (SAA: Erwachsene / Jugendliche > 50 kgKG 2 mg; 1 mg bei > 60 J., < 50 kgKG,
 *   einschränkenden Erkrankungen und Kindern > 10 kgKG)
 * – Morphin-KI „Hypotonie / Schock, RRsys < 90“ (nicht in der SAA-KI-Liste; Blutdruckabfall ist UAW → im Schock zurückhaltend / Esketamin)
 * – VEL Kind „10–20 ml/kgKG“ (SAA VEL: ≤ 12 J. 10 ml/kgKG, Repetition möglich)
 * – Tranexamsäure ohne die SAA-KI Schwangerschaft und ohne Altersgrenze (SAA: keine Anwendung < 6 J.)
 * – Hypothermie: „spezielles Infrarot-Trommelfellthermometer“ (BPR: Infrarot-Tympano-Thermometer sind für tiefe Temperaturen
 *   NICHT geeignet → Ösophagus- oder rektale Messung)
 * – Stromunfall: „ausnahmslos 24-h-EKG-Überwachung“ (nicht im BPR: dort 12-Kanal-EKG, Therapie nach Symptomen, Transport)
 * – Hitzschlag „O₂ 10–15 l/min“ pauschal (SAA Sauerstoff: titriert 92–96 %, hochdosiert nur ohne Signal / kritisch krank)
 * – Verbrennung: VEL „erst ab > 15 % VKOF“ (kein Schwellenwert im BPR; dort: bei < 10 % VKOF kann auf den Zugang verzichtet werden,
 *   wenn er nicht sofort gelingt und die Klinik in < 30 min erreicht ist). */
window.ET_LERN.quellen.TF7 = 'Themenfeld-7-Kompendium (Sources/Themenfelder)';
window.ET_LERN.themen.push(
  // ======================= 7.1 Polytrauma & kritische Blutung =======================
  {
    sub: 'tf7-poly', stand: '06.12.2026',
    kurz: 'Beim Schwerverletzten gilt **<c>ABCDE – treat first what kills first**: erst die kritische Blutung stoppen, dann Atemweg, Atmung, Kreislauf. Wer innerlich blutet, braucht keinen Aktionismus vor Ort, sondern **Load-and-Go** in den Schockraum.',
    abschnitte: [
      { t: 'Polytrauma und tödliche Trias', p: [
        '**Polytrauma:** gleichzeitige Verletzung mehrerer Körperregionen, von denen mindestens eine oder die Kombination **lebensbedrohlich** ist.',
        'Blutverlust → weniger Vorlast und Herzzeitvolumen → Mikrozirkulationsstörung → anaerober Stoffwechsel, **Laktatazidose**.',
        '**Tödliche Trias:** **Hypothermie** (< 35 °C) + **Azidose** + **Koagulopathie** – jede verstärkt die anderen. Pro 1 °C Abkühlung sinkt die Gerinnungsaktivität um ca. 10–15 %.',
        'Darum ab der ersten Minute **Wärmeerhalt** – auch im Sommer (BPR Kritische Blutung: frühzeitiges Temperaturmanagement).',
        '**Verdeckte Blutungsräume:** Thorax, Abdomen, **Becken / Retroperitoneum** (bis 5.000 ml), **Oberschenkel** (1.000–2.000 ml je Seite).'
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 4; SAA/BPR 2025, PDF-S. 99' },
      { t: 'Unfallmechanismen, die an schwere Verletzungen denken lassen (BPR Polytrauma)', p: [
        'Sturz aus **mehr als 3 m** Höhe, **Herausschleudern** aus dem Fahrzeug, **Tod eines Insassen**.',
        'Fußgänger oder Radfahrer angefahren, Motorrad- / Autounfall mit höherer Geschwindigkeit, **Fahrzeugdeformierung**.',
        'Einklemmung oder Verschüttung, Explosionsverletzungen.',
        'C-Problem im BPR Polytrauma: schwacher / fehlender Puls, **Rekapillarisierung > 2 s**, Blutung in Abdomen / Becken / Oberschenkel, **RRsys < 80 mmHg**.'
      ], q: 'SAA/BPR 2025, PDF-S. 153' },
      { t: 'Schockraum-Kriterien (BPR Polytrauma / S3-Leitlinie)', tab: [['Bereich', 'Schockraumteam soll aktiviert werden bei'],
        ['A / B', 'SpO₂ < 90 % oder erforderliche Atemwegssicherung, **AF < 10 oder > 29/min**'],
        ['C', '**RRsys < 90 mmHg**, **HF > 120/min**, **Schockindex > 0,9** (HF / RRsys), positiver eFAST'],
        ['D / E', '**GCS ≤ 12**, Hypothermie **< 35,0 °C**'],
        ['Verletzungen', 'instabiler Thorax, mechanisch instabiles Becken, penetrierende Rumpf-Hals-Verletzung, Amputation proximal Hände / Füße, sensomotorisches Defizit nach WS-Verletzung, ≥ 2 proximale Röhrenknochenfrakturen, Verbrennung > 20 % KOF und Grad ≥ 2b'],
        ['Maßnahmen', 'Atemwegssicherung, **Thoraxentlastung**, Katecholamine, Perikardiozentese, **Tourniquet**'],
        ['sollte (Kinematik)', 'Sturz > 3 m, Ejektion aus dem Fahrzeug, Fraktur langer Röhrenknochen; bei **geriatrischen** Pat. großzügig']
      ], q: 'SAA/BPR 2025, PDF-S. 154' },
      { t: 'Schockklassen nach ATLS', tab: [['Klasse', 'Blutverlust', 'HF', 'RR / Klinik'],
        ['I', '< 15 % (< 750 ml)', '< 100', 'normal, leicht ängstlich'],
        ['II', '15–30 % (750–1.500 ml)', '> 100', 'noch normoton, Unruhe, Blässe, Zentralisation'],
        ['III', '30–40 % (1.500–2.000 ml)', '> 120', '**hypoton**, Rekap. > 2 s, kaltschweißig, verwirrt'],
        ['IV', '> 40 % (> 2.000 ml)', '> 140', 'kaum messbar, komatös, akute Lebensgefahr']
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 4' },
      { t: 'Kritische Blutung stoppen (BPR Kritische Blutung)', p: [
        'Zuerst **manuelle Kompression**, dann je nach Ort:',
        '**Extremität:** Hochlagerung, **Kompressionsverband / lokales Hämostyptikum**, achsengerechte Immobilisation, **Tourniquet**.',
        '**Körperstamm:** lokales Hämostyptikum und **Packing**, Kompressionsverband wenn möglich.',
        'Die **Reihenfolge richtet sich nach Verletzung und Situation** – bei lebensgefährlicher Blutung, mehreren blutenden Verletzungen oder Zeitdruck in Gefahr direkt Tourniquet.',
        'Danach: Beckenschlinge (wenn indiziert), Temperaturmanagement, Zugang i.v. / i.o., bedarfsgerecht VEL, **Tranexamsäure**, Analgesie, früh Transport planen (ggf. Luftrettung).'
      ], q: 'SAA/BPR 2025, PDF-S. 98–99' },
      { t: 'Tourniquet, Beckenschlinge, Thoraxentlastung (SAA)', tab: [['Maßnahme', 'Indikation', 'Kernpunkte der Durchführung'],
        ['Tourniquet', 'lebensgefährliche / multiple Extremitätenblutung, unerreichbare Wunde, Blutung + kritisches A-/B-/C-Problem, Zeitdruck in Gefahr', 'ca. **5–10 cm proximal**, möglichst gelenkfern, **nicht auf Kleidung**, nicht am Fibulaköpfchen; zudrehen bis die **Blutung komplett steht** (sonst venöse Stauung → mehr Blutung); **Uhrzeit**; kein Öffnen im RD; unwirksam → 2. Tourniquet proximal'],
        ['Beckenschlinge', 'V.a. komplexe Beckenverletzung', '2–3 Helfer, Beine (Knie) fixieren, etwas **innenrotiert**, Kompression in Höhe **Trochanter major** beidseits; DMS vor / nach; Anlagezeit; **keine Öffnung im RD**'],
        ['Thoraxentlastung', 'Spannungspneu mit rasch zunehmender hämodynamischer **und** respiratorischer Instabilität', '**2. ICR MCL (Monaldi)** oder **4. ICR vordere Axillarlinie (Bülau)**, Kanüle **> 8 cm**, halb gefüllte Spritze, **Rippenoberrand**, senkrecht; Luft aspirierbar → Mandrin raus, sichern; nur Überbrückung bis zur **Thoraxdrainage**']
      ], q: 'SAA/BPR 2025, PDF-S. 29, 30, 32' },
      { t: 'Kreislaufziele, Volumen, Tranexamsäure, Analgesie', tab: [['Thema', 'SAA/BPR 2025 und App'],
        ['Blutdruck ohne SHT', '**permissive Hypotonie** bei nicht stillbarer (innerer) Blutung: RRsys ca. **80–90 mmHg** – kein „Aufinfundieren“'],
        ['Blutdruck mit SHT', '**keine permissive Hypotonie** – RRsys **≥ 90–100 mmHg** (CPP = MAP − ICP)'],
        ['VEL', '> 12 J.: **500–1.000 ml**, ≤ 12 J.: **10 ml/kgKG**, Repetition möglich – titriert, nach Blutstillung'],
        ['Tranexamsäure', '**15 mg/kgKG** (max. **1 g**) als Kurzinfusion über **15 min**, nur **≤ 3 h** nach Trauma; KI Schwangerschaft, keine Anwendung < 6 J.; nicht beim isolierten SHT'],
        ['Analgesie', 'BPR Schmerzen: **Esketamin + Midazolam** ist im Schock kreislaufstabiler als Opioide; Morphin / Fentanyl senken den Blutdruck (UAW). Esketamin 0,125 mg/kgKG i.v.; laut SAA **Vorsicht bei RRsys < 100 mmHg** im Volumenmangelschock']
      ], q: 'SAA/BPR 2025, PDF-S. 69, 71, 98–99; Themenfeld-7-Kompendium, PDF-S. 5' },
      { t: 'Einsatztaktik und Schock-Differenzialdiagnosen', p: [
        '**Load-and-Go:** On-Scene-Time möglichst kurz (Kompendium: 15–20 min), Zugänge und TXA **rollend im RTW**; Ziel: Traumazentrum mit Schockraum, Voranmeldung (z. B. ATMIST).',
        '**Obstruktiver Schock** (Spannungspneu, Perikardtamponade): Hypotonie + gestaute Halsvenen (fehlen bei Hypovolämie!) – Spannungspneu zusätzlich mit **einseitig fehlendem Atemgeräusch**.',
        '**Neurogener Schock** (Rückenmarksläsion oberhalb Th6): Hypotonie + **relative Bradykardie** + **warme, trockene Haut** – keine Volumenflut.',
        '**Besondere Gruppen:** Schwangere ab ca. 20. SSW in **Linksseitenlage** (Vena-cava-Kompression); Betablocker verhindern die Tachykardie; Kinder kompensieren lange und kippen dann abrupt.',
        '**Traumatischer Kreislaufstillstand:** reversible Ursachen zuerst – Blutstillung, Beckenschlinge, Volumen, Oxygenierung, beidseitige Entlastung bei V.a. Spannungspneu.'
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 5, 8–9' }
    ],
    merke: [
      '**<c> vor A:** Eine spritzende Blutung wird gestoppt, bevor du den Atemweg anfasst.',
      'Tourniquet: **so fest, dass die Blutung steht** – zu locker staut nur venös und verstärkt die Blutung. Uhrzeit notieren, nicht öffnen.',
      'Beckenschlinge über den **Trochanteren**, nie über den Beckenkämmen – und das Becken **nie** „auf Stabilität“ durchrütteln.',
      'Thoraxentlastung: Kanüle **> 8 cm**, **Rippenoberrand**, Monaldi oder Bülau – danach immer Notarzt / Thoraxdrainage.',
      'Permissive Hypotonie **nur ohne SHT** – mit SHT RRsys ≥ 90–100 mmHg.',
      'TXA: **15 mg/kgKG, max. 1 g, über 15 min, ≤ 3 h nach Trauma**.'
    ],
    fallen: [
      'TXA beim **isolierten SHT** oder bei **Schwangeren** – SAA: nicht empfohlen bzw. Kontraindikation.'
    ],
    abw: [
      { gilt: 'SAA Sauerstoff: **92–96 %** (94–98 % nur bei Schlaganfall / neurologischem Defizit und Post-ROSC). Entscheidend beim Trauma: **Hypoxie < 90 % vermeiden**.', lb: 'Ziel-SpO₂ „94–98 %“ für jeden Traumapatienten' },
      { gilt: 'SAA Esketamin nasal / i.m.: **1 mg/kgKG**. Midazolam bei Erwachsenen > 50 kgKG **2 mg**, 1 mg nur bei > 60 J., < 50 kgKG oder Kindern.', lb: 'Esketamin nasal „0,4 mg/kgKG“ und Midazolam pauschal „1 mg“' },
      { gilt: 'SAA Morphin-KI: Überempfindlichkeit, **Sopor / Koma, Atemdepression**; kein RR-Grenzwert. Blutdruckabfall ist eine UAW → im Schock besser Esketamin.', lb: 'Morphin-KI „Schock / RRsys < 90“' },
      { gilt: 'SAA VEL Kind: **10 ml/kgKG**, Repetition möglich.', lb: 'VEL Kind „10–20 ml/kgKG“' }
    ],
    links: [['fall', 'trauma'], ['fall', 'becken'], ['fall', 'spannungspneu'], ['fall', 'arterie'], ['algo', 'blutung'], ['algo', 'schock'], ['algo', 'schmerzen'], ['mega', 'pea'],
      ['inv', 'tourniquet'], ['inv', 'becken'], ['inv', 'entlastung'], ['inv', 'io'], ['med', 'txa'], ['med', 'vel'], ['med', 'esketamin'], ['med', 'midazolam'], ['med', 'sauerstoff'], ['score', 'gcs']],
    quellen: ['Themenfeld-7-Kompendium, PDF-S. 4–9', 'SAA/BPR 2025, PDF-S. 29–30, 32 (SAA invasive Maßnahmen), 50, 61, 69, 71, 98–99 (Kritische Blutung), 106–107 (Schock), 153–154 (Polytrauma)']
  },
  // ======================= 7.2 SHT, Frakturen & Wunden =======================
  {
    sub: 'tf7-spez', stand: '24.12.2026',
    kurz: 'Beim **SHT** ist der Primärschaden passiert – du verhinderst den **Sekundärschaden** durch Hypoxie und Hypotonie. Bei Frakturen und Wunden zählen **pDMS vor und nach jeder Maßnahme**, eine saubere Schienung und keine „Wundpflege“ vor Ort.',
    abschnitte: [
      { t: 'SHT: Einteilung und Pathophysiologie', p: [
        'Einteilung nach GCS (SAA/BPR): **leicht 15–13**, **mittelschwer 12–9**, **schwer 8–3**. Ein leichtes SHT schließt eine Blutung **nicht** aus.',
        '**Gedeckt** = Dura intakt, **offen** = Dura zerrissen (Liquor- / Hirnaustritt). Ausgetretenes Hirngewebe nie zurückdrücken, locker steril abdecken.',
        '**Monro-Kellie:** starre Kapsel mit Hirn (~80 %), Blut (~10 %), Liquor (~10 %). Ist der Puffer erschöpft, steigt der Hirndruck steil an.',
        '**CPP = MAP − ICP** (Ziel ca. 60–70 mmHg). Hypotonie oder hoher Hirndruck → Minderdurchblutung.',
        'Drohende Einklemmung: **Cushing-Trias** (Hypertonie, Bradykardie, pathologische Atmung) und **einseitig weite, lichtstarre Pupille** (N. oculomotorius).'
      ], q: 'SAA/BPR 2025, PDF-S. 77; Themenfeld-7-Kompendium, PDF-S. 10' },
      { t: 'GCS beim SHT: Punkte vergeben', p: [
        '**Augen öffnen (1–4):** 4 von selbst · 3 auf Ansprache · 2 auf Schmerz · 1 gar nicht.',
        '**Sprache (1–5):** 5 orientiert · 4 verwirrt · 3 einzelne, unpassende Wörter · 2 unverständliche Laute · 1 keine.',
        '**Bewegung (1–6):** 6 befolgt Aufforderungen · 5 wehrt Schmerz gezielt ab · 4 zieht ungezielt weg · 3 beugt krampfhaft · 2 streckt krampfhaft · 1 keine.',
        'Es zählt die **beste** Reaktion. Summe **3–15**: 13–15 leichtes, 9–12 mittelschweres, 3–8 schweres SHT. Bei höchstens 8 Punkten sind die Schutzreflexe gefährdet. Immer die drei Teilwerte nennen und im Verlauf wiederholen.'
      ], q: 'Schemata & Scores (GCS); SAA/BPR 2025, PDF-S. 77' },
      { t: 'MAP und CPP berechnen', p: [
        '**Mittlerer Blutdruck (MAP)** = RRdia + (RRsys − RRdia) ÷ 3. Beispiel 120/75: 75 + 45 ÷ 3 = **90 mmHg**.',
        '**Perfusionsdruck des Gehirns: CPP = MAP − ICP** (Hirndruck). Bei einem ICP von 10 mmHg: 90 − 10 = **80 mmHg**, Ziel etwa 60–70 mmHg.',
        'Bei hohem Hirndruck hält nur ein hoher MAP die Durchblutung aufrecht. Darum steigt der Blutdruck beim SHT (**Cushing-Reflex**); die Druckfühler (Barorezeptoren) bremsen dabei das Herz, Druck auf den Hirnstamm stört die Atmung.',
        'Folge für den Einsatz: hohen Blutdruck beim SHT **nicht senken**, einen Abfall sofort behandeln. Den ICP kann der Rettungsdienst nicht messen, die Rechnung zeigt nur das Prinzip.'
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 10–11; Rechenbeispiel: Grundlagenwissen' },
      { t: 'Intrakranielle Blutungen', tab: [['Blutung', 'Lage / Quelle', 'Typisch'],
        ['Epiduralhämatom', 'zwischen Schädel und Dura, **arteriell** (A. meningea media)', 'oft Jüngere, Temporalfraktur; **freies Intervall** (bewusstlos → wach → erneute Eintrübung)'],
        ['Subduralhämatom', 'zwischen Dura und Arachnoidea, **venös** (Brückenvenen)', 'akut nach schwerem Trauma; **chronisch** bei Senioren / Antikoagulation nach Bagatellsturz'],
        ['Subarachnoidalblutung', 'Subarachnoidalraum', 'traumatisch oder Aneurysma – Aneurysmaruptur kann auch die **Sturzursache** sein'],
        ['Intrazerebrale Blutung', 'im Hirngewebe (Kontusion)', 'oft mit Ödem; Coup / Contre-Coup']
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 10' },
      { t: 'SHT: Versorgung', tab: [['Ziel', 'Vorgehen'],
        ['Oxygenierung', 'Hypoxie (**SpO₂ < 90 %**) unbedingt vermeiden; Sauerstoff nach SAA titriert'],
        ['Kreislauf', '**keine permissive Hypotonie**: RRsys **≥ 90–100 mmHg**, VEL bei Hypotonie'],
        ['Beatmung (NA)', 'bei GCS ≤ 8 Atemwegssicherung, **Normoventilation etCO₂ 35–40 mmHg** – keine Routine-Hyperventilation'],
        ['Lagerung', 'ohne Schock **Oberkörper 30°** (ganze Vakuummatratze kippen), Kopf **neutral**; bei Hypotonie flach'],
        ['HWS', 'starre Orthese kann die Halsvenen drücken → **MILS, Headblocks, Vakuummatratze** (erst Rumpf, dann Kopf fixieren)'],
        ['D', 'GCS im **Verlauf**, Pupillen, Motorik, **Blutzucker**; nach **Antikoagulation** fragen']
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 11; SAA/BPR 2025, PDF-S. 68' },
      { t: 'SHT: Medikamente nach SAA', tab: [['Medikament', 'beim SHT'],
        ['Esketamin', '**KI gesteigerter Hirndruck** (und schwere Bewusstseinsstörung, Intoxikation)'],
        ['Tranexamsäure', 'beim SHT als **Monotrauma nicht empfohlen** – nur im Polytrauma mit hämorrhagischem Schock'],
        ['Morphin / Fentanyl / Nalbuphin', 'KI bei **Sopor / Koma** und Atemdepression; Atemdepression → CO₂ steigt → Hirndruck steigt'],
        ['Glukokortikoide', 'beim SHT nicht geben (S3-Leitlinie)']
      ], q: 'SAA/BPR 2025, PDF-S. 50, 62, 69; Themenfeld-7-Kompendium, PDF-S. 11' },
      { t: 'Wirbelsäule und NEXUS', p: [
        'Auf Immobilisation darf nur verzichtet werden, wenn **alle 5 NEXUS-Kriterien** erfüllt sind: kein Druckschmerz über der HWS-Mittellinie, kein fokal-neurologisches Defizit, **normale Vigilanz**, **keine Intoxikation**, keine ablenkende Verletzung.',
        'Schon **ein** „Nein“ oder Bewusstlosigkeit → immobilisieren.',
        '**Neurogener Schock** bei Läsion oberhalb Th6: Hypotonie + relative Bradykardie + warme Haut. Der Sympathikus fällt aus: Die Gefäße werden weit, und das Herz kann nicht schneller schlagen.',
        '**Atmung bei hohem Querschnitt:** Das Zwerchfell wird aus **C3–C5** versorgt, die Zwischenrippenmuskeln aus dem Brustmark. Fällt nur das Brustmark aus, atmet der Patient noch flach mit dem Bauch und kann kaum husten. Liegt die Schädigung höher oder schwillt das Rückenmark an, droht der **Atemstillstand**.',
        'Alkohol verdeckt Hämatome: Bewusstseinsstörung nach Sturz ist ein SHT, bis das Gegenteil bewiesen ist – und immer **BZ** messen.'
      ], q: 'Schemata & Scores (SAA/BPR 2025): NEXUS; Themenfeld-7-Kompendium, PDF-S. 11–12; Nervenversorgung der Atmung: Grundlagenwissen' },
      { t: 'Frakturen, Luxationen, Kompartmentsyndrom', p: [
        '**Sichere Frakturzeichen:** Fehlstellung, Stufe, abnorme Beweglichkeit, Krepitation, sichtbare Knochen. Unsicher: Schmerz, Schwellung, Hämatom, Funktionsverlust.',
        'Verdeckter Blutverlust: Unterschenkel bis 1.000 ml, **Femur bis 2.000 ml**, Becken bis 5.000 ml.',
        '**pDMS** (Durchblutung, Motorik, Sensibilität) im Seitenvergleich **vor und nach** jeder Manipulation.',
        'Luxation: **federnde Fixation**; Gefahr für Gefäße und Nerven.',
        '**Kompartmentsyndrom:** pralle Loge, **Schmerz bei passiver Dehnung**, analgetikaresistent. Ein **tastbarer Puls schließt es nicht aus**. Enge Verbände / Schiene öffnen, auf Herzhöhe lagern, nicht hochlagern, nicht kühlen.',
        'Lange Quetschung → **Crush-Syndrom** (Myoglobin, Hyperkaliämie, Nierenversagen).'
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 13–15' },
      { t: 'Achsengerechte Immobilisation (SAA)', tab: [['Gelenk', 'SAA-Vorgabe'],
        ['Indikation', 'dislozierte Fraktur mit Gefahr durch Fehlstellung, Durchblutungsstörung oder Gewebespannung; einzige KI: **absolute Intoleranz**'],
        ['Technik', 'unter Analgesie **Zug am distalen Anteil**, proximal fixieren, gegensinnig zum Trauma; zügig, nicht unterbrochen; danach konsequent immobilisieren, DMS vor / nach'],
        ['Schulter', '**Zurückhaltung** – Fraktur möglich'],
        ['Radius', 'bei sichtbarer Fehlstellung Extension durch Zug'],
        ['Hüfte', 'Extension und Vakuummatratze mit **Beugung in Hüfte und Knie**'],
        ['Patella', 'erst **Knie strecken**, bei weiter bestehender Luxation Repositionsversuch'],
        ['Sprunggelenk', 'bei sichtbarer Fehlstellung **unbedingt** Extension durch Zug']
      ], q: 'SAA/BPR 2025, PDF-S. 31' },
      { t: 'Wunden und Amputation', p: [
        'Groben Schmutz entfernen, **steril abdecken**, ruhigstellen. Kein Auswaschen, **keine Desinfektionsmittel, Salben, Puder** in Wunden.',
        '**Fremdkörper belassen** und umpolstern, vorgefallene Organe nicht reponieren.',
        '**Life before limb:** Stumpfblutung mit Druckverband / Tourniquet stoppen. Bei subtotaler Amputation **Gewebebrücken nie durchtrennen**.',
        '**Amputat:** ungereinigt in trockene sterile Kompressen, in einen dichten Innenbeutel, dieser in einen Außenbeutel mit **Eiswasser** (ca. 4 °C) – **kein direkter Eiskontakt**, nicht einfrieren, nicht in Flüssigkeit.',
        'Wundinfektion / Tetanus: zügige ärztliche Versorgung (Kompendium: innerhalb von ca. 6 h), Tetanusschutz erfragen.'
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 14' }
    ],
    merke: [
      'Die zwei Killer beim SHT: **Hypoxie** (SpO₂ < 90 %) und **Hypotonie** (RRsys < 90 mmHg).',
      'SHT: **Normotension, Normokapnie (etCO₂ 35–40), freier venöser Abfluss** (30°, Kopf neutral, kein straffer Kragen).',
      'Esketamin bei Hirndruck = **SAA-Kontraindikation**; TXA beim isolierten SHT nicht empfohlen.',
      'Freies Intervall → an **Epiduralhämatom** denken; Senior mit Antikoagulation nach Bagatellsturz → **Subduralhämatom**.',
      '**pDMS vor und nach** jeder Reposition oder Schienung, Schiene immer über beide Nachbargelenke.',
      'Tastbarer Puls schließt ein **Kompartmentsyndrom** nicht aus.'
    ],
    fallen: [
      '„Er hat ja getrunken“ – Alkohol erklärt **keine** Anisokorie und keine Eintrübung nach Sturz.',
      'Amputat **direkt auf Eis** oder in Wasser – führt zu Erfrierung bzw. Aufquellen; richtig ist die Doppelbeutelmethode.'
    ],
    abw: [
      { gilt: 'SAA Sauerstoff: **92–96 %**; beim SHT entscheidend: **nie unter 90 %**.', lb: 'SpO₂-Ziel „94–98 %“ beim SHT' },
      { gilt: 'SAA VEL Kind: **10 ml/kgKG**, Repetition möglich.', lb: 'VEL Kind „10–20 ml/kgKG“' },
      { gilt: 'SAA Morphin-KI: **Sopor / Koma** und **Atemdepression** – beim SHT greifen genau diese; einen RR-Grenzwert nennt die SAA nicht.', lb: 'Morphin-KI „RRsys < 90“' }
    ],
    links: [['fall', 'sht'], ['fall', 'wirbelsaeule'], ['fall', 'trauma'], ['fall', 'arterie'], ['score', 'gcs'], ['score', 'nexus'], ['algo', 'neuro'], ['algo', 'schmerzen'],
      ['inv', 'achse'], ['inv', 'tourniquet'], ['med', 'esketamin'], ['med', 'midazolam'], ['med', 'fentanyl'], ['med', 'nalbuphin'], ['med', 'morphin'], ['med', 'txa'], ['med', 'vel']],
    quellen: ['Themenfeld-7-Kompendium, PDF-S. 10–15', 'SAA/BPR 2025, PDF-S. 29, 31 (SAA invasive Maßnahmen), 50–51, 61–63, 68–69, 77 (SHT-Einteilung), 104–105 (Schmerzen)', 'Schemata & Scores (SAA/BPR 2025): NEXUS, GCS']
  },
  // ======================= 7.3 Thermische, elektrische & Tauchnotfälle =======================
  {
    sub: 'tf7-umwelt', stand: '06.12.2026',
    kurz: 'Verbrennung, Kälte, Hitze, Strom, Tauchen, Ertrinken: Hier entscheiden **Eigenschutz** und **Temperaturmanagement**. Verbrannte werden **nicht gekühlt**, Unterkühlte **nicht bewegt**, Hitzschlag-Patienten **aktiv gekühlt**.',
    abschnitte: [
      { t: 'Verbrennung: Grade und VKOF', tab: [['Grad', 'Schicht', 'Bild', 'Schmerz'],
        ['I', 'Epidermis', 'Rötung, trocken, keine Blasen – **zählt nicht zur VKOF**', 'stark'],
        ['IIa', 'obere Dermis', 'intakte Blasen, feucht-roter Grund, rekapillarisierend', 'sehr stark'],
        ['IIb', 'tiefe Dermis', 'blasser Grund, Haare leicht ausziehbar', 'vermindert'],
        ['III', 'gesamte Dermis', 'grau-weiß bis schwarz, **lederartig**', '**keiner** (Rezeptoren zerstört)'],
        ['IV', 'Faszie, Muskel, Knochen', 'Verkohlung', 'keiner']
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 16–17' },
      { t: 'VKOF berechnen: Handflächen- und Neunerregel', p: [
        '**Handflächenregel** (BPR): Hand des Patienten mit Fingern = **1 %**. Gut für kleine, verstreute Flächen und für Kinder.',
        '**Neunerregel** (Erwachsene): Kopf **9 %**, jeder Arm **9 %**, Rumpf vorne **18 %**, Rücken **18 %**, jedes Bein **18 %**, Genitale **1 %**. Bei Säuglingen und Kleinkindern passt sie so nicht, der Kopf ist größer.',
        'Nur Grad **II bis IV** zählen, reine Rötung (Grad I) nicht. Beispiel: ein Bein rundum und der Rücken = 18 + 18 = **36 %**.',
        'Folgen: über **20 % und Grad ≥ 2b** Schockraum (BPR Polytrauma); ab **30 %** besonders vor **Unterkühlung** schützen (BPR). Eine Prozentgrenze für den Notarzt nennt der BPR nicht, das Kompendium nennt 20–30 %. Verbrennungszentrum nach regionalem Konzept.'
      ], q: 'SAA/BPR 2025, PDF-S. 154, 161; Notfallsanitäter Heute, Kap. 42, PDF-S. 1064–1065' },
      { t: 'BPR Thermische Verletzungen', p: [
        '**Keine aktive Kühlung** durch den Rettungsdienst, eine **laufende Kühlung beenden** – Hypothermie verschlechtert die Prognose.',
        'VKOF mit der **Handflächenregel**: Handfläche des Patienten = 1 % KOF (Grad I nicht mitzählen).',
        'Wunden **steril, trocken, nicht verklebend** abdecken; keine Gele, Salben, Puder, nassen Tücher; verklebte Kleidung umschneiden.',
        'Zugang vorzugsweise in **unverbrannter** Haut, ggf. i.o.; **angewärmte VEL**: Erwachsene **max. 1 l/h**, Kinder **max. 10 ml/kgKG/h**. Mehr verstärkt die Schwellungen, denn die Gefäße sind nach großen Verbrennungen undicht.',
        '**Keine Cortison-Gabe** in jeglicher Form; Wärmeerhalt (Fahrzeug vorheizen, Wärmedecken, kurze Versorgungszeit), Ziel **> 36 °C**.',
        'Analgesie früh i.v.; sterile Verbände senken den Schmerz (keine Zugluft). Ab Grad III geringerer Analgetikabedarf.',
        'Warnhinweis im BPR „Unterkühlung vermeiden!“: besonders bei **Inhalationstrauma** und **ab 30 % VKOF**.'
      ], q: 'SAA/BPR 2025, PDF-S. 161–162' },
      { t: 'Inhalationstrauma und Rauchgas', p: [
        'Hinweise: Exposition in **geschlossenen Räumen**, Bewusstlosigkeit, **Gesichtsverbrennung**, versengte Gesichts- / Nasenhaare, **Ruß** im Gesicht oder Sputum, Stridor, Heiserkeit.',
        'Bei Brandgasen immer an **CO-Vergiftung** denken: die normale SpO₂ ist **falsch hoch** → Sauerstoff hochdosiert (SAA Sauerstoff: CO-Intoxikation 15 l/min ohne Zielwert).',
        'Bei Bronchialobstruktion ggf. **β₂-Sympathomimetikum** (Salbutamol > 12 J. 2,5 mg, 4–12 J. 1,25 mg).',
        'Intubation **allein** wegen V.a. Inhalationstrauma beim respiratorisch stabilen Patienten soll vermieden werden (BPR) – bei Stridor / Ödemzeichen aber früh durch den Notarzt.',
        'Zyanid (Blausäure) aus Kunststoffbränden: Antidot **Hydroxocobalamin** (Notarzt).'
      ], q: 'SAA/BPR 2025, PDF-S. 162, 67–68; Themenfeld-7-Kompendium, PDF-S. 16–17' },
      { t: 'Hypothermie: Schweizer Stadien (BPR)', tab: [['Stadium', 'KKT', 'Klinik', 'Vorgehen'],
        ['I', '35–32 °C', 'bewusstseinsklar, **zittert**', 'warme Umgebung, trockene Kleidung, ggf. warme Getränke'],
        ['II', '32–28 °C', 'Bewusstsein beeinträchtigt, **kein Zittern**', '**Immobilisation**, Wärmeerhalt, O₂ bedarfsgerecht, ggf. gewärmte VEL, externe aktive Wiedererwärmung erwägen'],
        ['III', '28–24 °C', 'bewusstlos', 'wie II, ggf. Atemwegssicherung'],
        ['IV', '< 24 °C', 'keine Vitalzeichen', '**BPR Reanimation** mit Hypothermie-Regeln']
      ], q: 'SAA/BPR 2025, PDF-S. 135–136' },
      { t: 'Hypothermie: Bergungstod und Reanimation', p: [
        '**Afterdrop / Bergungstod:** Bewegen oder Aufrichten schwemmt kaltes, saures Blut aus der Peripherie zum Herzen → **Kammerflimmern**. Darum Kleidung **aufschneiden**, nicht ausziehen, flach und ruhig lagern.',
        'Temperatur: Infrarot-Ohrthermometer sind für **tiefe Temperaturen nicht geeignet** → Ösophagus- oder rektale Messung.',
        '**ECLS-Zentrum** direkt bei KKT **< 30 °C**, ventrikulären Arrhythmien, RRsys < 90 mmHg oder Kreislaufstillstand.',
        'Reanimation: **< 30 °C keine Medikamente**, **max. 3 Defibrillationen**; **30–35 °C doppeltes Medikamentenintervall**.',
        'Ist kontinuierliche CPR nicht möglich: bei KKT < 28 °C **5 min CPR im Wechsel mit ≤ 5 min ohne CPR**.',
        '„**Niemand ist tot, ehe er nicht warm und tot ist.**“'
      ], q: 'SAA/BPR 2025, PDF-S. 136' },
      { t: 'Hypothermie: Risikofaktoren und Wärmeerhalt', p: [
        'Leicht unterkühlen: **alte Menschen**, Neugeborene und Säuglinge, **Unbewegliche** in Kälte oder Wind, Menschen in **kaltem Wasser**, unter **Alkohol oder Drogen**, **Schwerverletzte**.',
        '**Wärmeerhalt:** nasse Kleidung weg, vorsichtig abtrocknen, vom Boden isolieren, zudecken, RTW vorheizen. Bei jedem Notfallpatienten, beim Trauma wegen der **Gerinnung** besonders wichtig.',
        '**Nicht reiben, nicht gehen lassen.** Warme Getränke nur in **Stadium I** (wach, zittert).'
      ], q: 'SAA/BPR 2025, PDF-S. 135–136' },
      { t: 'Hitzenotfälle und Erfrierungen', tab: [['Bild', 'Kennzeichen', 'Maßnahmen'],
        ['Hitzeerschöpfung', 'Volumenmangel, kaltschweißig, KKT < 40 °C', 'Schatten, Flachlagerung, Beine hoch, Flüssigkeit oral oder VEL'],
        ['Hitzschlag', 'KKT **> 40 °C** mit **ZNS-Störung** (Verwirrtheit, Krampf, Koma), anfangs heiße, trockene Haut', '**aktiv kühlen** (Verdunstung, Kältepacks geschützt an Leiste / Achsel / Nacken) bis ca. 38–39 °C, VEL, Notarzt; Antipyretika wirken nicht'],
        ['Sonnenstich', 'hochroter, heißer Kopf, Meningismus, **normale KKT**', 'Schatten, Oberkörper hoch, Kopf kühlen'],
        ['Erfrierung', 'Grad I blass-kalt bis Grad IV Vereisung', 'Hypothermie hat Vorrang; locker, trocken, steril verbinden, **nie reiben**, nicht wiedererwärmen bei Gefahr erneuten Gefrierens']
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 19–20' },
      { t: 'Stromunfall (BPR)', p: [
        '**Eigenschutz zuerst:** Niederspannung (< 1.000 V) mindestens **1 m**, Hochspannung (> 1.000 V) mindestens **5 m** Abstand (Spannungsüberschlag!).',
        'Niederspannung: Sicherung raus, Stecker ziehen, Gerät aus. Hochspannung: **nur Fachpersonal** schaltet frei, sichert, prüft, erdet.',
        'Strom fließt den Weg des geringsten Widerstands und **entlang der Knochen** → tiefe Muskelschäden bei kleinen Hautmarken; Eintritt oben → Strom durchs Herz.',
        'Symptome: **Strommarken**, Rhythmusstörungen, Myalgien, Krampfanfall, neurologische Ausfälle, Verbrennungen.',
        'Immer **12-Kanal-EKG**; bei Symptomen i.v.-Zugang und Behandlung nach BPR Bradykardie / Tachykardie / Krampfanfall / Thermische Verletzung / Schmerzen / ACS.',
        'Muskelzerfall (Rhabdomyolyse) → Kalium und Myoglobin steigen: an Nierenversagen und Kompartment denken.'
      ], q: 'SAA/BPR 2025, PDF-S. 159–160' },
      { t: 'Tauchunfall und Ertrinken', p: [
        'Pro **10 m** Wassertiefe steigt der Druck um **1 bar**. Boyle-Mariotte: Gas dehnt sich beim Auftauchen aus → **Lungenüberdehnung / arterielle Gasembolie** (Luftanhalten).',
        'Henry: Stickstoff löst sich unter Druck im Gewebe; zu schneller Aufstieg → Blasen = **Dekompressionskrankheit** (Hautjucken, Gelenkschmerz, neurologische Ausfälle, bis 24 h verzögert).',
        'Therapie: **Sauerstoff 15 l/min ohne Zielwert** (SAA), flach lagern, Wärmeerhalt, Volumen; **Druckkammer** (hyperbare Therapie) früh organisieren; Tauchcomputer und Tauchpartner mitnehmen.',
        '**Ertrinken:** Kernproblem ist die **Hypoxie**. Reanimation mit **5 initialen Beatmungen**, dann 30 : 2 (Kinder 15 : 2). Kein „Wasser auspressen“, keine Kopftieflage.',
        'Süß- oder Salzwasser ist präklinisch egal; auch stabile Patienten zur Überwachung in die Klinik (sekundäres Lungenödem). Begleitende **Hypothermie** und beim Kopfsprung **HWS** bedenken.'
      ], q: 'Themenfeld-7-Kompendium, PDF-S. 22–23; SAA/BPR 2025, PDF-S. 68 (Sauerstoff)' }
    ],
    merke: [
      'Verbrennung: **Kühlung beenden, trocken-steril abdecken, warm halten** – VEL max. **1 l/h** (Kind **10 ml/kgKG/h**).',
      'Grad I zählt **nicht** zur VKOF; Handfläche des Patienten = 1 %.',
      'Rauchgas: normale SpO₂ beweist nichts (**CO**) → Sauerstoff hochdosiert.',
      'Hypothermie ab Stadium II: **nicht bewegen, nicht reiben**, Kleidung aufschneiden – sonst Bergungstod.',
      'Reanimation < 30 °C: **keine Medikamente, max. 3 Schocks**; 30–35 °C doppeltes Intervall.',
      'Strom: **1 m** Niederspannung, **5 m** Hochspannung; immer 12-Kanal-EKG.',
      'Ertrinken: **5 Initialbeatmungen** – Hypoxie ist die Ursache.'
    ],
    fallen: [
      'Cortison beim Inhalationstrauma – BPR: **keine Cortison-Gabe in jeglicher Form**.',
      'Ersthelfer kühlen seit 10 min mit dem Gartenschlauch → **sofort beenden**, nicht „noch 10 min weiter“.'
    ],
    abw: [
      { gilt: 'BPR Hypothermie: **Infrarot-Tympano-Thermometer sind dafür nicht geeignet**; Ösophagus- oder rektale Messung.', lb: '„spezielles Infrarot-Trommelfellthermometer“ für tiefe Temperaturen' },
      { gilt: 'BPR Verbrennung: **kein VKOF-Grenzwert** für VEL, nur Höchstmengen (1 l/h bzw. 10 ml/kgKG/h). Bei Kindern < 10 % VKOF kann auf den Zugang verzichtet werden, wenn er nicht sofort gelingt und die Klinik in < 30 min erreicht ist.', lb: 'VEL bei Verbrennung „erst ab > 15 % VKOF“' },
      { gilt: 'BPR Stromunfall: **12-Kanal-EKG**, Behandlung nach Symptomen, Transport. Eine „ausnahmslose“ 24-h-Überwachung steht dort nicht.', lb: 'Stromunfall „ausnahmslos 24-h-EKG-Überwachung“' },
      { gilt: 'SAA Sauerstoff: **titriert 92–96 %**, hochdosiert nur ohne Pulsoximetriesignal / kritisch krank.', lb: 'Hitzschlag „O₂ 10–15 l/min“ pauschal' }
    ],
    links: [['fall', 'verbrennung'], ['fall', 'verbrennung_kind'], ['fall', 'hypothermie'], ['fall', 'strom'], ['fall', 'co'], ['mega', 'asys'], ['mega', 'kind'], ['algo', 'als'], ['algo', 'pls'],
      ['med', 'vel'], ['med', 'sauerstoff'], ['med', 'salbu'], ['med', 'esketamin'], ['med', 'midazolam'], ['inv', 'io'], ['ekg', 'rhythm']],
    quellen: ['Themenfeld-7-Kompendium, PDF-S. 16–24', 'SAA/BPR 2025, PDF-S. 67–68, 71, 135–136 (Hypothermie), 159–160 (Stromunfall), 161–162 (Thermische Verletzungen)']
  }
);
window.ET_LERN.fragen.push(
  // ---- tf7-poly
  ['tf7-poly', 'Welche Unfallmechanismen lassen laut BPR Polytrauma an schwere Verletzungen denken?', ['Sturz aus 1,5 m Höhe', 'Tod eines Insassen', 'Auffahrunfall mit Schrittgeschwindigkeit', 'Radfahrer vom Auto angefahren'], [1, 3], 'Außerdem Sturz aus mehr als 3 m Höhe, Herausschleudern aus dem Fahrzeug, hohe Geschwindigkeit, Einklemmung, Verschüttung, Explosion, Fahrzeugdeformierung.', 'SAA/BPR 2025, PDF-S. 153'],
  ['tf7-poly', 'Wie berechnest du den Schockindex und ab welchem Wert soll laut BPR das Schockraumteam aktiviert werden?', ['HF geteilt durch RRsys, ab > 0,9', 'RRsys geteilt durch HF, ab > 0,9', 'HF geteilt durch RRsys, ab > 2,0', 'RRdia geteilt durch HF, ab > 1,5'], [0], 'Beispiel: HF 120, RRsys 100 → 1,2. Normal ca. 0,5–0,7.', 'SAA/BPR 2025, PDF-S. 154'],
  ['tf7-poly', 'Welche Verletzungen oder Maßnahmen lösen nach BPR Polytrauma eine Schockraumalarmierung aus?', ['angelegtes Tourniquet', 'Amputation am Unterarm', 'isolierte Radiusfraktur', 'durchgeführte Thoraxentlastung'], [0, 1, 3], 'Auch: mechanisch instabile Beckenverletzung, instabiler Thorax, penetrierende Rumpf-Hals-Verletzung, Amputation proximal Hand / Fuß, ≥ 2 proximale Röhrenknochenfrakturen, Verbrennung > 20 % KOF Grad ≥ 2b.', 'SAA/BPR 2025, PDF-S. 154'],
  ['tf7-poly', 'Ein Patient hat HF 128/min, RRsys 82 mmHg, ist kaltschweißig und verwirrt. Welcher ATLS-Schockklasse entspricht das am ehesten?', ['Klasse III (30–40 % Blutverlust)', 'Klasse I (< 15 %)', 'Klasse II (15–30 %)', 'kein Schock'], [0], 'Ab Klasse III ist der Patient hypoton – bis dahin kompensiert er über Tachykardie und Zentralisation.', 'TF7'],
  ['tf7-poly', 'Wie gehst du nach BPR Kritische Blutung bei einer stark blutenden Extremitätenwunde vor?', ['Gefäß in der Wunde mit einer Klemme abklemmen', 'manuelle Kompression, dann hochlagern und Kompressionsverband', 'bei Zeitdruck in einer Gefahrenlage sofort Tourniquet', 'erst i.v.-Zugang und VEL, dann Blutstillung'], [1, 2], 'Verband ggf. mit Hämostyptikum, danach achsengerecht lagern; Tourniquet, wenn das nicht reicht. Die Reihenfolge richtet sich nach Verletzung und Situation. Blutstillung kommt vor allem anderen (<c>).', 'SAA/BPR 2025, PDF-S. 98–99'],
  ['tf7-poly', 'Was gilt beim Tourniquet nach SAA?', ['so fest zudrehen, dass der Blutfluss komplett stoppt', 'nach 30 min im RTW kurz öffnen', 'Uhrzeit der Anlage notieren', 'zum Schutz der Haut über der Hose anlegen'], [0, 2], 'Nicht auf Kleidung: Es kann verrutschen oder sich lockern. In der Regel keine Öffnung im Rettungsdienst. Zu locker = venöse Stauung, die Blutung nimmt zu.', 'SAA/BPR 2025, PDF-S. 29'],
  ['tf7-poly', 'Nach Tourniquet-Anlage blutet die Wunde nach Volumengabe wieder. Was tust du nach SAA?', ['zusätzlich Druckverband oder Hämostyptikum', 'Tourniquet nachziehen oder ein zweites oberhalb anlegen', 'Tourniquet öffnen und an derselben Stelle neu anlegen', 'zweites Tourniquet unterhalb des ersten anlegen'], [0, 1], 'Analgesie bei starken Schmerzen. Steigender Blutdruck kann die Blutstillung überwinden. Unmöglich → zeitkritischer Transport.', 'SAA/BPR 2025, PDF-S. 29'],
  ['tf7-poly', 'Welche Aussagen zur Beckenschlinge (SAA) stimmen?', ['vorher durch Druck auf die Beckenschaufeln die Stabilität prüfen', 'Knie fixieren, Beine etwas innenrotiert', 'Anlage durch 2 oder 3 Helfer', 'im RTW alle 30 min kurz lockern'], [1, 2], 'Keine Öffnung im Rettungsdienst. Federn / Wackeln am Becken löst Gerinnsel. Indikation aus Mechanismus, Inspektion und Schmerz.', 'SAA/BPR 2025, PDF-S. 30'],
  ['tf7-poly', 'Welche Punktionsstellen und welche Technik gelten bei der Thoraxentlastungspunktion (SAA)?', ['2. ICR Medioclavicularlinie (Monaldi)', 'Einstich am Unterrand der Rippe', 'Kanüle von 4–5 cm Länge', '4. ICR vordere Axillarlinie (Bülau)'], [0, 3], 'Einstich am Oberrand der Rippe, senkrecht zur Thoraxwand: Am Unterrand verlaufen Interkostalgefäße und -nerv. Kanüle > 8 cm, möglichst großlumig.', 'SAA/BPR 2025, PDF-S. 32'],
  ['tf7-poly', 'Warum ist eine normale 14-G-Venenverweilkanüle für die Thoraxentlastung oft ungeeignet?', ['sie ist meist kürzer als die geforderten 8 cm', 'sie ist zu großlumig', 'sie darf nur i.o. verwendet werden', 'sie hat keinen Mandrin'], [0], 'Die SAA fordert > 8 cm; bei Adipösen ggf. noch länger.', 'SAA/BPR 2025, PDF-S. 32'],
  ['tf7-poly', 'Ein beatmeter Patient hat links kein Atemgeräusch. Was prüfst du vor einer Entlastungspunktion?', ['die Tubuslage (einseitige Intubation rechts)', 'den Blutzucker', 'die Pupillen', 'nichts – sofort punktieren'], [0], 'Eine zu tiefe Intubation belüftet nur die rechte Lunge.', 'TF7'],
  ['tf7-poly', 'Welche Zeichen sprechen für einen neurogenen statt einen hämorrhagischen Schock?', ['verlängerte Rekapillarisierungszeit mit Blässe', 'relative Bradykardie', 'schneller, fadenförmiger Puls', 'warme, trockene Haut'], [1, 3], 'Dazu Lähmungen und Sensibilitätsstörung. Verlust des Sympathikus unterhalb der Läsion (oberhalb Th6): weite Gefäße, keine Gegenregulation.', 'TF7'],
  ['tf7-poly', 'Polytrauma mit Verdacht auf Beckenblutung und Hypotonie, kein SHT. Was ist richtig?', ['VEL zügig, bis RRsys 120 mmHg erreicht ist', 'Tranexamsäure 15 mg/kgKG, max. 1 g', 'Tranexamsäure erst nach dem Gerinnungslabor', 'RRsys ca. 80–90 mmHg anstreben'], [1, 3], 'Tranexamsäure innerhalb von 3 h nach Trauma. Beckenschlinge, kurze Versorgungszeit, früh ins Traumazentrum. Aufinfundieren verdünnt die Gerinnung, kühlt aus und spült Gerinnsel weg.', 'SAA/BPR 2025, PDF-S. 69, 98–99'],
  ['tf7-poly', 'Eine Schwangere in der 32. SSW ist nach einem Unfall hypoton. Was tust du?', ['Linksseitenlage bzw. Uterus nach links verlagern', 'Tranexamsäure geben', 'Rückenlage flach', 'Kopftieflage ohne Seitenneigung'], [0], 'Vena-cava-Kompression. Tranexamsäure: Schwangerschaft ist SAA-Kontraindikation.', 'SAA/BPR 2025, PDF-S. 69; TF7'],
  // ---- tf7-spez
  ['tf7-spez', 'Welche Faktoren verursachen beim SHT den vermeidbaren Sekundärschaden?', ['Hypotonie', 'Oberkörper 30° hoch bei stabilem Kreislauf', 'Hypoxie', 'Zerreißung von Hirngewebe beim Aufprall'], [0, 2], 'Auch Hyperkapnie und gestaute Halsvenen, denn sie steigern den Hirndruck. Der Primärschaden (Unfallmoment) ist nicht behandelbar – der Sekundärschaden schon.', 'TF7'],
  ['tf7-spez', 'Welche Aussage zum Epiduralhämatom ist typisch?', ['freies Intervall vor erneuter Eintrübung möglich', 'liegt zwischen Dura und Arachnoidea', 'arterielle Blutung, oft A. meningea media', 'Blutung aus Brückenvenen'], [0, 2], 'Liegt zwischen Schädelknochen und Dura. Brückenvenen, zwischen Dura und Arachnoidea: Subduralhämatom, chronisch oft über Wochen bei Senioren / Antikoagulation.', 'TF7'],
  ['tf7-spez', 'Wie lautet die Formel für den zerebralen Perfusionsdruck?', ['CPP = MAP − ICP', 'CPP = ICP − MAP', 'CPP = RRsys − RRdia', 'CPP = MAP × ICP'], [0], 'Steigt der Hirndruck oder fällt der Blutdruck, sinkt die Hirndurchblutung.', 'TF7'],
  ['tf7-spez', 'Schweres SHT, der Patient wird vom Notarzt beatmet. Welches etCO₂ ist das Ziel?', ['35–40 mmHg', '25–30 mmHg', '45–55 mmHg', 'so niedrig wie möglich'], [0], 'Hyperventilation verengt die Hirngefäße (Ischämie) – nur kurz bei Einklemmungszeichen, ärztlich.', 'TF7'],
  ['tf7-spez', 'Warum ist Esketamin beim SHT mit Hirndruckzeichen für dich nicht erlaubt?', ['gesteigerter Hirndruck ist eine SAA-Kontraindikation', 'Esketamin wirkt beim SHT nicht analgetisch', 'Esketamin ist nur für Kinder zugelassen', 'Esketamin senkt den Blutdruck zu stark'], [0], 'Weitere SAA-KI: Sopor / Koma, Intoxikation, ACS, RR > 180/100, Schwangerschaft.', 'SAA/BPR 2025, PDF-S. 50'],
  ['tf7-spez', 'Was gilt für Tranexamsäure beim isolierten SHT?', ['nach SAA nicht empfohlen', 'immer 1 g als Bolus', 'nur bei GCS 15', 'Mittel der ersten Wahl'], [0], 'TXA ist für Blutungen nach schwerem Trauma im hämorrhagischen Schock gedacht.', 'SAA/BPR 2025, PDF-S. 69'],
  ['tf7-spez', 'SHT, RR 150/90 mmHg, angenommener Hirndruck 30 mmHg: Wie hoch ist der CPP?', ['80 mmHg', '110 mmHg', '120 mmHg', '60 mmHg'], [0], 'MAP = 90 + 60 ÷ 3 = 110 mmHg; CPP = 110 − 30 = 80 mmHg.', 'TF7'],
  ['tf7-spez', 'Ein Mann ist nach einem Treppensturz alkoholisiert, GCS 15, ohne Nackenschmerz. Musst du die HWS immobilisieren?', ['ja – Intoxikation erfüllt ein NEXUS-Kriterium nicht', 'nein – ohne Nackenschmerz nie', 'nein – GCS 15 reicht', 'nur wenn er es wünscht'], [0], 'Nur wenn alle 5 NEXUS-Kriterien erfüllt sind, darf auf die Immobilisation verzichtet werden.', 'Schemata & Scores (SAA/BPR 2025): NEXUS'],
  ['tf7-spez', 'Welche Zeichen sprechen für eine Schädelbasisfraktur?', ['tastbare Stufe am Scheitel', 'Hämatom hinter dem Ohr (Battle-Zeichen)', 'beidseits enge Pupillen', 'Blut- oder Liquoraustritt aus Nase oder Ohr'], [1, 3], 'Auch Brillen- / Monokelhämatom. Stufe am Scheitel: Fraktur des Schädeldachs. Enge Pupillen passen eher zu Opioiden oder Pons-Schäden.', 'TF7; Grundlagenwissen'],
  ['tf7-spez', 'Welche Aussagen zum Kompartmentsyndrom stimmen?', ['starker Schmerz bei passiver Dehnung ist ein Frühzeichen', 'ein tastbarer Puls schließt es aus', 'hochlagern und kühlen gegen die Schwellung', 'enge Verbände öffnen, auf Herzhöhe lagern'], [0, 3], 'Auch mit tastbarem Puls möglich. Hochlagern und Kühlen senken die Perfusion in der Loge zusätzlich. Sensibilitätsstörung und Lähmung sind Spätzeichen.', 'TF7'],
  ['tf7-spez', 'Was sagt die SAA zur achsengerechten Immobilisation am Sprunggelenk und an der Schulter?', ['Schulter: Zurückhaltung, Fraktur möglich', 'Schulter: zügig reponieren, bevor die Muskeln verspannen', 'Sprunggelenk: bei sichtbarer Fehlstellung unbedingt Extension durch Zug', 'Sprunggelenk: in Fehlstellung schienen, Extension erst in der Klinik'], [0, 2], 'Hüfte: Extension und Vakuummatratze mit Beugung in Hüfte und Knie. Patella: erst Knie strecken, bei weiter bestehender Luxation Repositionsversuch.', 'SAA/BPR 2025, PDF-S. 31'],
  ['tf7-spez', 'Was ist die einzige Kontraindikation der achsengerechten Immobilisation nach SAA?', ['absolute Intoleranz durch den Patienten', 'offene Fraktur', 'Alter über 65 Jahre', 'tastbarer Puls'], [0], 'Alternative: Notarzt abwarten, Analgosedierung, ggf. Extension in Kurznarkose.', 'SAA/BPR 2025, PDF-S. 31'],
  ['tf7-spez', 'Subtotale Amputation am Unterarm mit Gewebebrücke. Was ist richtig?', ['in Normalstellung schienen und steril abdecken', 'Blutung mit Druckverband, notfalls Tourniquet stoppen', 'Gewebebrücke durchtrennen, Teil separat kühlen', 'Eis direkt auf die Wunde legen'], [0, 1], 'Gewebebrücke nie durchtrennen: Darüber laufen oft noch Gefäße und Nerven.', 'TF7'],
  ['tf7-spez', 'Welche Maßnahmen bei offenen Wunden sind präklinisch falsch?', ['Fremdkörper belassen und umpolstern', 'Salbe oder Puder in die Wunde geben', 'groben Schmutz oberflächlich entfernen', 'vorgefallene Darmanteile zurückschieben'], [1, 3], 'Auch falsch: Desinfektionsmittel in die Wunde, Fremdkörper herausziehen. Richtig: groben Schmutz entfernen, steril abdecken, ruhigstellen – den Rest macht die Klinik.', 'TF7'],
  ['tf7-spez', 'Wie viel Blut kann eine geschlossene Oberschenkelfraktur verbergen?', ['bis ca. 2.000 ml', 'höchstens 100 ml', 'ca. 300 ml', 'bis 10 l'], [0], 'Unterschenkel bis ca. 1.000 ml, Becken bis 5.000 ml.', 'TF7'],
  // ---- tf7-umwelt
  ['tf7-umwelt', 'Wie groß ist die VKOF? Erwachsener mit Rötung ohne Blasen am ganzen Rücken und Blasen an beiden Unterarmen (je 3 Handflächen).', ['ca. 6 %', 'ca. 24 %', 'ca. 30 %', 'ca. 12 %'], [0], 'Grad I (Rötung) zählt nicht zur VKOF – nur die Blasen (Grad II): 2 × 3 Handflächen = 6 %.', 'SAA/BPR 2025, PDF-S. 161; TF7'],
  ['tf7-umwelt', 'Wie viel VEL gibst du einem 20 kg schweren Kind mit großflächiger Verbrennung höchstens pro Stunde (BPR)?', ['200 ml', '400 ml', '1.000 ml', '100 ml'], [0], 'Kinder max. 10 ml/kgKG/h, Erwachsene max. 1 l/h – angewärmt.', 'SAA/BPR 2025, PDF-S. 161–162'],
  ['tf7-umwelt', 'Welche Zeichen weisen nach BPR auf ein Inhalationstrauma hin?', ['versengte Nasenhaare', 'Stridor', 'Blasen an beiden Händen', 'Ruß im Sputum'], [0, 1, 3], 'Auch Gesichtsverbrennung, Exposition in einem geschlossenen Raum, Bewusstseinsverlust. Bei Brandgasen immer auch an CO denken.', 'SAA/BPR 2025, PDF-S. 162'],
  ['tf7-umwelt', 'Nach einem Wohnungsbrand zeigt das Pulsoximeter 99 %. Was gilt?', ['bei CO-Verdacht Sauerstoff 15 l/min ohne Zielwert', 'Sauerstoff nur bis SpO₂ 92–96 % titrieren', 'der Wert kann durch CO-Hb falsch hoch sein', 'eine CO-Vergiftung ist damit ausgeschlossen'], [0, 2], 'Standard-Pulsoximeter unterscheiden CO-Hb nicht von O₂-Hb. Eine CO-Vergiftung bleibt möglich.', 'SAA/BPR 2025, PDF-S. 68, 162'],
  ['tf7-umwelt', 'Was sagt das BPR Thermische Verletzungen zu Cortison und Intubation?', ['keine Intubation allein wegen V.a. Inhalationstrauma bei stabiler Atmung', 'frühe Intubation, sobald Ruß im Rachen sichtbar ist', 'keine Cortison-Gabe in jeglicher Form', 'Prednisolon bei Bronchialobstruktion'], [0, 2], 'Bei Bronchialobstruktion ggf. β₂-Sympathomimetikum. Atemwegssicherung kritisch prüfen: Auch wegen der Hypothermie-Gefahr soll unnötige Narkose vermieden werden.', 'SAA/BPR 2025, PDF-S. 162'],
  ['tf7-umwelt', 'Ein Patient ist unterkühlt, somnolent und zittert nicht mehr. Wie behandelst du ihn nach BPR Hypothermie?', ['aufsetzen und die nasse Kleidung ausziehen', 'Immobilisation, nicht aktiv bewegen', 'warme, gezuckerte Getränke geben', 'Wärmeerhalt, ggf. gewärmte VEL'], [1, 3], 'Stadium II: Kleidung aufschneiden statt ausziehen. Bewegung → Afterdrop → Kammerflimmern (Bergungstod). Warme Getränke nur im Stadium I.', 'SAA/BPR 2025, PDF-S. 135–136'],
  ['tf7-umwelt', 'Reanimation bei einer Körperkerntemperatur von 26 °C mit Kammerflimmern. Was gilt nach BPR Hypothermie?', ['Abbruch nach 20 min ohne Erfolg', 'Adrenalin und Amiodaron im doppelten Intervall', 'keine Medikamente', 'maximal 3 Defibrillationen'], [2, 3], 'Kein Adrenalin, kein Amiodaron unter 30 °C; 30–35 °C doppeltes Intervall, ab 35 °C Standard-ALS. Transport in ein Zentrum mit ECLS: „Niemand ist tot, ehe er nicht warm und tot ist.“', 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Wann sollen hypotherme Patienten laut BPR direkt in ein Zentrum mit extrakorporaler Zirkulation (ECLS)?', ['ventrikuläre Arrhythmie', 'Kerntemperatur 33 °C mit Kältezittern', 'Kerntemperatur < 30 °C', 'RRsys < 90 mmHg'], [0, 2, 3], 'Auch im Kreislaufstillstand. Diese Patienten haben ein hohes Risiko für einen Kreislaufstillstand.', 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Wie misst du präklinisch eine tiefe Körperkerntemperatur zuverlässig (BPR)?', ['Ösophagusthermometer (soweit verfügbar)', 'ggf. rektal', 'Infrarot-Ohrthermometer', 'Stirnthermometer'], [0, 1], 'Infrarot-Tympano-Thermometer sind für tiefe Temperaturen nicht geeignet.', 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Bauarbeiter nach Kontakt mit einer 20-kV-Leitung, das Gerüst steht noch unter Spannung. Was tust du?', ['mindestens 5 m Abstand halten', 'Freischaltung durch Fachpersonal abwarten', 'Patienten mit einem trockenen Holzstab wegziehen', 'sofort reanimieren, Strom fließt nicht mehr'], [0, 1], 'Hochspannung (> 1.000 V): Spannungsüberschlag durch die Luft möglich – keine voreiligen Rettungsversuche.', 'SAA/BPR 2025, PDF-S. 159–160'],
  ['tf7-umwelt', 'Warum sind beim Hochspannungsunfall trotz kleiner Strommarken schwere innere Schäden möglich?', ['Wärme entsteht abhängig vom Gewebewiderstand', 'die Größe der Strommarke zeigt die Tiefe des Schadens', 'Haut leitet den Strom besser als Blut und Muskeln', 'am Knochen entlang entstehen Schäden an den tiefen Muskeln'], [0, 3], 'Nach BPR fließt der Strom wegen des hohen Knochenwiderstands am Knochen entlang. Muskelzerfall setzt Kalium und Myoglobin frei. Folgen: Rhabdomyolyse, Nierenversagen, Kompartmentsyndrom, Rhythmusstörungen.', 'SAA/BPR 2025, PDF-S. 160'],
  ['tf7-umwelt', 'Taucher mit Hautjucken, Gelenkschmerzen und Armschwäche 20 min nach dem Auftauchen. Was ist richtig?', ['Sauerstoff titriert auf 92–96 %', 'Tauchcomputer mitnehmen, Tauchpartner mituntersuchen', 'Druckkammer erst anfragen, wenn die Symptome nach 24 h bleiben', 'Sauerstoff 15 l/min ohne Zielwert'], [1, 3], 'Druckkammer früh einbinden, flach lagern. SAA Sauerstoff: Tauchunfall / Dekompressionskrankheit = hochdosiert ohne Zielwert.', 'SAA/BPR 2025, PDF-S. 68'],
  ['tf7-umwelt', 'Ein leblos geborgenes Kind nach Ertrinken. Wie beginnst du die Reanimation?', ['mit 5 initialen Beatmungen', 'mit 30 Kompressionen ohne Beatmung', 'erst Wasser aus der Lunge drücken', 'in Kopftieflage'], [0], 'Ursache ist die Hypoxie. Danach 15 : 2 beim Kind.', 'ERC 2025; TF7'],
  ['tf7-umwelt', 'Wie unterscheidest du Hitzschlag und Hitzeerschöpfung?', ['Hitzschlag: Paracetamol senkt die Temperatur zuverlässig', 'Hitzschlag: KKT > 40 °C mit ZNS-Störung', 'Hitzeerschöpfung: Krampfanfall und Koma sind typisch', 'Hitzeerschöpfung: Volumenmangel, KKT < 40 °C'], [1, 3], 'Bei Hitzeerschöpfung ist das Bewusstsein meist klar. Hitzschlag aktiv kühlen bis ca. 38–39 °C: Der Temperatursollwert ist normal – Antipyretika wirken nicht.', 'TF7']
);
window.ET_LERN.karten.push(
  // ---- tf7-poly
  ['tf7-poly', 'Tödliche Trias beim Trauma?', ['Hypothermie < 35 °C', 'Azidose', 'Koagulopathie', '→ Wärmeerhalt, Blutstillung, kurze Versorgungszeit'], 'TF7'],
  ['tf7-poly', 'Schockraum-Kriterien Vitalwerte (BPR Polytrauma)?', ['SpO₂ < 90 % / Atemwegssicherung, AF < 10 oder > 29', 'RRsys < 90, HF > 120, Schockindex > 0,9, eFAST positiv', 'GCS ≤ 12', 'Hypothermie < 35 °C'], 'SAA/BPR 2025, PDF-S. 154'],
  ['tf7-poly', 'Schockraum-Kriterien Verletzungen / Maßnahmen?', ['instabiler Thorax, instabiles Becken', 'penetrierend Rumpf-Hals, Amputation proximal Hand / Fuß', 'sensomotorisches Defizit nach WS-Verletzung, ≥ 2 proximale Röhrenknochen', 'Verbrennung > 20 % Grad ≥ 2b', 'Atemwegssicherung, Thoraxentlastung, Katecholamine, Tourniquet'], 'SAA/BPR 2025, PDF-S. 154'],
  ['tf7-poly', 'BPR Kritische Blutung – Stufen an der Extremität?', ['manuelle Kompression', 'Hochlagerung, Kompressionsverband ± Hämostyptikum', 'Tourniquet', 'Reihenfolge je nach Situation; Körperstamm: Hämostyptikum + Packing'], 'SAA/BPR 2025, PDF-S. 98'],
  ['tf7-poly', 'Tourniquet – Anlage nach SAA?', ['ca. 5–10 cm proximal, gelenkfern, nicht auf Kleidung', 'nicht am Fibulaköpfchen (N. peronaeus)', 'zudrehen bis Blutung komplett steht', 'Uhrzeit notieren, keine Öffnung im RD', 'unwirksam → 2. Tourniquet oberhalb'], 'SAA/BPR 2025, PDF-S. 29'],
  ['tf7-poly', 'Beckenschlinge – Anlage nach SAA?', ['2–3 Helfer', 'Knie fixieren, etwas innenrotiert', 'Höhe Trochanter major beidseits', 'Anlagezeit + DMS vor / nach', 'keine Öffnung im RD'], 'SAA/BPR 2025, PDF-S. 30'],
  ['tf7-poly', 'Thoraxentlastungspunktion – Eckdaten (SAA)?', ['Spannungspneu + zunehmende Kreislauf- UND Atem-Instabilität', '2. ICR MCL oder 4. ICR vordere Axillarlinie', 'Kanüle > 8 cm, halb gefüllte Spritze', 'Rippenoberrand, senkrecht', 'danach Thoraxdrainage durch Arzt'], 'SAA/BPR 2025, PDF-S. 32'],
  ['tf7-poly', 'Gefahrenzonen bei Monaldi und Bülau?', ['Monaldi zu medial: A. thoracica interna', 'Bülau zu kaudal: Leber / Milz', 'Rippenunterrand: Interkostalgefäße / -nerv'], 'SAA/BPR 2025, PDF-S. 32'],
  ['tf7-poly', 'Blutdruckziel bei unstillbarer Blutung?', ['ohne SHT: permissive Hypotonie RRsys ca. 80–90 mmHg', 'mit SHT: RRsys ≥ 90–100 mmHg', 'kein Aufinfundieren auf Normotonie'], 'SAA/BPR 2025, PDF-S. 99; TF7'],
  ['tf7-poly', 'Tranexamsäure – SAA-Eckdaten?', ['15 mg/kgKG, max. 1 g', 'Kurzinfusion über 15 min', 'nur ≤ 3 h nach Trauma', 'KI Schwangerschaft; keine Anwendung < 6 J.', 'nicht beim isolierten SHT'], 'SAA/BPR 2025, PDF-S. 69'],
  ['tf7-poly', 'ATLS-Schockklassen – woran erkennst du Klasse III?', ['Blutverlust 30–40 % (1.500–2.000 ml)', 'HF > 120', 'erstmals hypoton', 'Rekap. > 2 s, verwirrt'], 'TF7'],
  ['tf7-poly', 'Neurogener vs. hämorrhagischer Schock?', ['neurogen: Hypotonie + relative Bradykardie, warme trockene Haut', 'hämorrhagisch: Tachykardie, kaltschweißig, blass', 'neurogen: keine Volumenflut'], 'TF7'],
  // ---- tf7-spez
  ['tf7-spez', 'SHT – Einteilung nach GCS (SAA)?', ['leicht 15–13', 'mittelschwer 12–9', 'schwer 8–3'], 'SAA/BPR 2025, PDF-S. 77'],
  ['tf7-spez', 'Wie berechnest du den mittleren Blutdruck (MAP)?', ['MAP = RRdia + (RRsys − RRdia) ÷ 3', 'Beispiel 120/75: 75 + 15 = 90 mmHg', 'CPP = MAP − ICP'], 'TF7'],
  ['tf7-spez', 'SHT – deine Zielwerte?', ['SpO₂ nie < 90 %', 'RRsys ≥ 90–100 mmHg', 'etCO₂ 35–40 mmHg (beatmet)', 'Oberkörper 30°, Kopf neutral (wenn kein Schock)'], 'TF7'],
  ['tf7-spez', 'Epidural- vs. Subduralhämatom?', ['EDH: arteriell (A. meningea media), freies Intervall', 'SDH: venös (Brückenvenen)', 'chronisches SDH: Senioren, Antikoagulation, Bagatellsturz'], 'TF7'],
  ['tf7-spez', 'Monro-Kellie-Doktrin?', ['starre Schädelkapsel: Hirn ~80 %, Blut ~10 %, Liquor ~10 %', 'Volumenzunahme wird kurz gepuffert', 'dann steiler Hirndruckanstieg', 'CPP = MAP − ICP'], 'TF7'],
  ['tf7-spez', 'Zeichen der drohenden Einklemmung?', ['Cushing-Trias: Hypertonie, Bradykardie, pathologische Atmung', 'einseitig weite, lichtstarre Pupille', 'Strecksynergismen, Vigilanzabfall'], 'TF7'],
  ['tf7-spez', 'Medikamente beim SHT nach SAA?', ['Esketamin: KI bei gesteigertem Hirndruck', 'TXA: beim isolierten SHT nicht empfohlen', 'Opioide: KI bei Sopor / Koma, Atemdepression', 'keine Glukokortikoide (S3)'], 'SAA/BPR 2025, PDF-S. 50, 62, 69'],
  ['tf7-spez', 'Die 5 NEXUS-Kriterien?', ['kein Mittellinien-Druckschmerz HWS', 'kein fokal-neurologisches Defizit', 'normale Vigilanz', 'keine Intoxikation', 'keine ablenkende Verletzung', '→ nur wenn alle erfüllt: keine Immobilisation'], 'Schemata & Scores (SAA/BPR 2025): NEXUS'],
  ['tf7-spez', 'Sichere vs. unsichere Frakturzeichen?', ['sicher: Fehlstellung, abnorme Beweglichkeit, Krepitation, sichtbarer Knochen', 'unsicher: Schmerz, Schwellung, Hämatom, Funktionsverlust'], 'TF7'],
  ['tf7-spez', 'Kompartmentsyndrom – Zeichen und Sofortmaßnahmen?', ['pralle Loge, Schmerz bei passiver Dehnung', 'Puls oft noch tastbar', 'Spätzeichen: Sensibilitätsstörung, Parese', 'Verband / Schiene öffnen, auf Herzhöhe, nicht kühlen'], 'TF7'],
  ['tf7-spez', 'Achsengerechte Immobilisation – Besonderheiten je Gelenk (SAA)?', ['Schulter: Zurückhaltung', 'Radius: Extension bei sichtbarer Fehlstellung', 'Hüfte: Extension, Vakuummatratze mit Beugung', 'Patella: Knie strecken, dann ggf. Reposition', 'Sprunggelenk: unbedingt Extension'], 'SAA/BPR 2025, PDF-S. 31'],
  ['tf7-spez', 'Amputat richtig verpacken?', ['ungereinigt in trockene sterile Kompressen', 'dichter Innenbeutel', 'Außenbeutel mit Eiswasser (ca. 4 °C)', 'kein direktes Eis, keine Flüssigkeit am Amputat'], 'TF7'],
  ['tf7-spez', 'Wundversorgung präklinisch – was nicht?', ['keine Desinfektionsmittel, Salben, Puder', 'Fremdkörper nicht entfernen', 'vorgefallene Organe nicht reponieren', 'Gewebebrücken nie durchtrennen'], 'TF7'],
  // ---- tf7-umwelt
  ['tf7-umwelt', 'BPR Thermische Verletzungen – die Kernpunkte?', ['keine aktive Kühlung, laufende beenden', 'Handflächenregel (1 %)', 'steril, trocken, nicht verklebend abdecken', 'VEL angewärmt: Erw. max. 1 l/h, Kind max. 10 ml/kgKG/h', 'kein Cortison, Wärmeerhalt > 36 °C'], 'SAA/BPR 2025, PDF-S. 161–162'],
  ['tf7-umwelt', 'Verbrennungsgrade – woran erkennst du sie?', ['I: Rötung, keine Blasen (zählt nicht)', 'IIa: intakte Blasen, roter feuchter Grund, sehr schmerzhaft', 'IIb: blasser Grund, weniger Schmerz', 'III: lederartig, weiß-schwarz, schmerzlos'], 'TF7'],
  ['tf7-umwelt', 'Hinweise auf ein Inhalationstrauma (BPR)?', ['geschlossener Raum, Bewusstlosigkeit', 'Gesichtsverbrennung, versengte Haare', 'Ruß in Gesicht / Sputum', 'Stridor, Ödem, Atemgeräusche', 'immer CO mitbedenken'], 'SAA/BPR 2025, PDF-S. 162'],
  ['tf7-umwelt', 'Schweizer Hypothermie-Stadien?', ['I 35–32 °C: wach, zittert', 'II 32–28 °C: Bewusstsein beeinträchtigt, kein Zittern', 'III 28–24 °C: bewusstlos', 'IV < 24 °C: keine Vitalzeichen'], 'SAA/BPR 2025, PDF-S. 135–136'],
  ['tf7-umwelt', 'Wer unterkühlt besonders leicht (BPR)?', ['alte Menschen, Neugeborene, Säuglinge', 'Unbewegliche in Kälte oder Wind', 'Menschen in kaltem Wasser', 'unter Alkohol oder Drogen', 'Schwerverletzte'], 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Afterdrop / Bergungstod – Mechanismus und Schutz?', ['Bewegung schwemmt kaltes, saures Blut zum Herzen', '→ Kammerflimmern', 'Schutz: flach, ruhig, immobilisieren, Kleidung aufschneiden, Extremitäten nicht reiben'], 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Reanimation bei Hypothermie (BPR)?', ['< 30 °C: keine Medikamente, max. 3 Defibrillationen', '30–35 °C: doppeltes Medikamentenintervall', '< 28 °C notfalls 5 min CPR / ≤ 5 min Pause', 'ECLS-Zentrum', '„Niemand ist tot, ehe er nicht warm und tot ist.“'], 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Hypotherm → direkt in ein ECLS-Zentrum, wenn …?', ['Kerntemperatur < 30 °C', 'ventrikuläre Arrhythmie', 'RRsys < 90 mmHg', 'Kreislaufstillstand'], 'SAA/BPR 2025, PDF-S. 136'],
  ['tf7-umwelt', 'Hitzschlag vs. Hitzeerschöpfung vs. Sonnenstich?', ['Hitzschlag: KKT > 40 °C + ZNS-Störung → aktiv kühlen bis ca. 38–39 °C', 'Hitzeerschöpfung: Volumenmangel, KKT < 40 °C → Flüssigkeit, Schatten', 'Sonnenstich: heißer Kopf, Meningismus, normale KKT'], 'TF7'],
  ['tf7-umwelt', 'Stromunfall – Sicherheitsabstände (BPR)?', ['Niederspannung < 1.000 V: mind. 1 m', 'Hochspannung > 1.000 V: mind. 5 m', 'Hochspannung: nur Fachpersonal schaltet frei'], 'SAA/BPR 2025, PDF-S. 159–160'],
  ['tf7-umwelt', 'Stromunfall – Versorgung nach BPR?', ['Spannungsfreiheit, dann Kreislaufstillstand? → BPR Reanimation', '12-Kanal-EKG', 'bei Symptomen i.v.-Zugang', 'Behandlung nach Symptom: Rhythmus, Krampf, Verbrennung, Schmerz, ACS'], 'SAA/BPR 2025, PDF-S. 159'],
  ['tf7-umwelt', 'Dekompressionskrankheit vs. Lungenüberdehnung?', ['DCS: Stickstoffblasen (Henry), Hautjucken, Gelenkschmerz, neurologisch – bis 24 h später', 'Lungenüberdehnung: Luftanhalten beim Aufstieg (Boyle-Mariotte), Pneu, Hautemphysem, Gasembolie', 'beide: O₂ 15 l/min, Druckkammer'], 'TF7; SAA/BPR 2025, PDF-S. 68'],
  ['tf7-umwelt', 'Ertrinken – was ist anders bei der Reanimation?', ['5 initiale Beatmungen', 'Hypoxie ist die Ursache', 'kein Wasser auspressen, keine Kopftieflage', 'an Hypothermie und HWS (Kopfsprung) denken'], 'ERC 2025; TF7']
);
