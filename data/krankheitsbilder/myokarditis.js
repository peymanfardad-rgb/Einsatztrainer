/* Krankheitsbild: Myokarditis & Perimyokarditis (Block 2 Entzündliche Herzerkrankungen).
 * Quelle: Sources/Themenbloecke/A2_Kardio_Myokarditis.pdf (Drive-Eingang „Block_XX_Myokarditis_Wissen“, 15.12.2026; Hauptteil + Teil A/B/C).
 * Karten: Teil A (Fragen 1–6) → b1–b6, Teil B Fallfragen (Fragen 7–16, 29-jähriger Fußballer) → c1–c10, Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR ACS S. 116–117, BPR Instabile Bradykardie / Tachykardie S. 137–140, BPR Kardiales Lungenödem S. 143–144,
 * BPR Sepsis S. 157–158; SAA Kardioversion S. 34, Schrittmacher S. 35, ASS S. 43, Atropin S. 45, Epinephrin S. 49, Furosemid S. 52,
 * Glyceroltrinitrat S. 55, Heparin S. 56, Metoprolol S. 60, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, Urapidil S. 70, VEL S. 71).
 * Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'myokarditis', gebiet: 'kardio', name: 'Myokarditis & Perimyokarditis', kurz: 'Nach Infekt: Belastungsverbot, Arrhythmien, ST-Hebungen wie STEMI behandeln, kardiogener Schock',
  src: ['Kompendium Themenbloecke: A2_Kardio_Myokarditis (Hauptteil + Fragen & Antworten)', 'SAA/BPR 2025: BPR ACS S. 116–117, BPR Instabile Bradykardie / Tachykardie S. 137–140, BPR Kardiales Lungenödem S. 143–144, BPR Sepsis S. 157–158, SAA Kardioversion S. 34, Schrittmacher S. 35, ASS S. 43, Atropin S. 45, Epinephrin S. 49, Furosemid S. 52, Glyceroltrinitrat S. 55, Heparin S. 56, Metoprolol S. 60, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71'],
  pdf: ['A2_Kardio_Myokarditis.pdf'],
  faelle: ['myokarditis'],
  zahlen: [['Häufigster Erreger', 'Coxsackie A/B (meist viral nach Atemwegs-/GI-Infekt)'], ['Prognose-Regel', '1/3 Heilung – 1/3 Persistenz – 1/3 Progress & plötzlicher Herztod'], ['12-Kanal-EKG', '< 10 min bei Thoraxschmerz / Arrhythmie'], ['VEL-Testbolus', '125–250 ml im kardiogenen Schock (keine Schocklage!)']],
  saa: [
    'Sauerstoff: Das Kompendium nennt „keine Routinegabe bei SpO₂ ≥ 90 %“ und Ziel 94–96 %. SAA Sauerstoff: allgemein Ziel-SpO₂ **92–96 %** (O₂ also schon unter 92 %); **94–96 % gilt nach BPR ACS** bei ACS-Verdacht / ST-Hebung; mit Hyperkapnierisiko 88–92 %.',
    'Morphin: Das Kompendium nennt „starke Schmerzen / Dyspnoestress (NRS ≥ 6)“ und „Sopor/Koma (GCS < 14)“. SAA Morphin: Indikation nur **Schmerzen NRS ≥ 6**; KI Sopor / Koma, Somnolenz nur Vorsicht.',
    'Rechtsgrundlage: Das Kompendium nennt die Vorab-Delegation „§ 4 Abs. 2 Nr. 1c/2c NotSanG“. Nr. 1c ist das eigenverantwortliche Durchführen der Erstversorgung (Ausbildungsziel, Bezug zu § 2a); die **Vorab-Delegation durch den ÄLRD (SAA) ist Nr. 2c**.',
    'Furosemid: Lösung zu Frage 3 nennt Hypotonie als absolute KI. SAA Furosemid: Hypotonie ist **Vorsicht (Nutzen-Risiko-Abwägung)**; absolute KI sind Hypovolämie / Dehydratation, Anurie, Leberkoma, schwere Hypokaliämie / Hyponatriämie, Stillzeit.'
  ],
  info: {
    def: [
      '**Entzündung des Herzmuskels**, fokal oder diffus; mit Perikard = **Perimyokarditis**, mit Endokard = Endomyokarditis, alle drei Schichten = Pankarditis.',
      'Meist **viral**, Tage bis Wochen nach Atemwegs- oder Magen-Darm-Infekt: **Coxsackie A/B**, Adeno-, Herpes-, Influenza-, Zytomegalieviren; selten bakteriell (septische Kardiomyopathie), toxisch, autoimmun.',
      'Virusvermehrung + Immunreaktion → **Myozytennekrose** → Narbengewebe: **Pumpversagen** (bis kardiogener Schock) und **elektrische Instabilität** (AV-Blöcke, Schenkelblöcke, VT / Kammerflimmern).',
      '**Drittelregel:** 1/3 Besserung, 1/3 bleibende Einschränkung, 1/3 rasche Verschlechterung bis zum **plötzlichen Herztod**.'
    ],
    anamnese: [
      'P: **Infekt vor Tagen bis Wochen** (Atemwege, Magen-Darm), zu früh wieder Sport.',
      'S: Abgeschlagenheit, Leistungsknick, **Palpitationen**, Dyspnoe, Thoraxschmerz; L/E: unter **Belastung** (hohes Arrhythmie-Risiko).',
      'OPQRST: subakut nach Infekt; bei Perimyokarditis **atem- und lageabhängig** (besser vornübergebeugt, schlechter im Liegen / beim Husten).',
      'Vor Medikamenten fragen: Allergien, **PDE-5-Hemmer**, Blutung / OP < 4 Wochen, Betablocker.',
      '<c>ABCDE mit Fokus B (Stauung) und C (Rhythmus, Perfusion); bei Fieber **qSOFA / NEWS2**; bei Arrhythmie die **4 Instabilitätskriterien**.'
    ],
    symptome: [
      'Müdigkeit, Nachtschweiß, Leistungsschwäche, Thoraxschmerz, **Herzstolpern**, Tachykardie, 3. Herzton, Dyspnoe.',
      'Fulminant: **akute Herzinsuffizienz** bis Lungenödem und kardiogener Schock, maligne Rhythmusstörungen, Synkope.',
      'Perimyokarditis: Fieber, Gliederschmerzen, **atemabhängiger Schmerz**, ggf. Perikardreiben.',
      '12-Kanal-EKG (< 10 min): unspezifische ST-Senkungen / T-Abflachung in fast allen Ableitungen, **AV-Block I°–III°**, Schenkelblock, **VES bis VT / VF**; Perimyokarditis: **diffuse muldenförmige ST-Hebungen ohne reziproke Senkungen**.',
      'RR an **beiden Armen**, SpO₂, AF, Rekap, BZ, Temperatur, Lunge und Herz auskultieren. Sichere Diagnose erst in der Klinik (Kardio-MRT, Biopsie).'
    ],
    dd: [
      '**ACS / STEMI:** regionale ST-Hebungen mit reziproken Senkungen – präklinisch **nicht sicher ausschließbar** → BPR ACS.',
      '**Perikarditis / Tamponade:** atem-/lageabhängiger Schmerz, Perikardreiben, Beck-Trias, leise Herztöne, Pulsus paradoxus.',
      '**LAE:** perakute Dyspnoe, freie Lunge, gestaute Halsvenen, Rechtsherzbelastung im EKG.',
      '**Aortensyndrom:** reißender, wandernder Schmerz, **RR-Differenz > 20 mmHg** – vor ASS / Heparin ausschließen.',
      '**Pneumonie / Sepsis:** Fieber, Husten, einseitige RG, qSOFA ≥ 2 – bei Pumpversagen an septische Myokarditis denken.'
    ],
    therapie: [
      'Kein eigener BPR: leitsymptomorientiert (Brustschmerz, ACS, Lungenödem, Brady-/Tachykardie, Schock, Schmerzen).',
      '**Striktes Geh- und Belastungsverbot**, Defibrillationsbereitschaft (Pads früh kleben), Monitoring, i.v.-Zugang.',
      'Lagerung: stabil 30–60° (Herzbett); **kardiogener Schock: keine Schocklage**, 15–30° bzw. flach; VEL nur **Testbolus 125–250 ml** mit Auskultation.',
      'O₂ nach SAA (Ziel 92–96 %, bei ACS-Verdacht **94–96 %**); Lungenödem: CPAP, Nitro 0,4 mg (RRsys ≥ 100), Furosemid 20 mg.',
      'ST-Hebung / V. a. ACS: **ASS 250 mg i.v. + Heparin 5.000 I.E.** (nach Ausschluss Aortensyndrom), PCI-Klinik.',
      'Schmerz: Paracetamol 1 g (NRS ≥ 3, ohne ACS), Morphin 2 mg-weise bis 10 mg (NRS ≥ 6). **Metoprolol** bei Hypotonie / Stauung kontraindiziert.',
      'Instabile Tachykardie: **SYNC-Kardioversion 150 J**; instabile Bradykardie: **Atropin 0,5 mg** (max. 3 mg) → Epinephrin → **Pacing** (Demand 70/min, +15 mA). Amiodaron nur Notarzt.'
    ],
    redflags: [
      '**ST-Hebungs-Falle:** Perimyokarditis ähnelt dem STEMI – bis zum Beweis des Gegenteils wie STEMI behandeln.',
      '**Belastungsverbot:** nie laufen lassen – Katecholaminanstieg kann Kammerflimmern auslösen.',
      '**Kardiogener Schock:** keine Schocklage, kein Volumenschwall (max. 125–250 ml Testbolus).',
      '**Atropin-Falle:** bei AV-Block III° mit breitem Ersatzrhythmus wirkungslos → nach BPR kein Atropin, direkt Epinephrin, ggf. Pacing.',
      'NA: Instabilität (RRsys < 90, Schock), Lungenödem, instabile Arrhythmien, Synkope, ST-Hebungen. Junge Sportler mit Synkope / Brustschmerz nach Infekt = hochverdächtig.'
    ],
    transport: [
      'Zügig, **erschütterungsarm, ohne Eigenbewegung** (Load-and-Treat); bei Instabilität mit Notarzt.',
      'Ziel: Maximal-/Schwerpunktversorgung mit **Kardiologie und Intensivstation**; bei ST-Hebung **24/7-Herzkatheter** (PCI / Chest Pain Unit) mit Voranmeldung und EKG-Telemetrie.',
      'Übergabe ISBAR: Infekt-Anamnese, EKG-Befund, Rhythmusereignisse, gegebene Medikamente / Kardioversion.'
    ]
  },
  voll: [
    { h: '1. Krankheitsbild, Erläuterungen & Pathophysiologie', t: [
      '**Definition:** Die Myokarditis ist eine meist akut verlaufende Entzündung des Herzmuskels (Myokard), die begrenzt (fokal) oder diffus das gesamte Myokard betreffen kann und häufig auch angrenzende Strukturen wie Interstitium und Gefäße erfasst. Sind Myokard und Herzbeutel (Perikard) gleichzeitig entzündet, spricht man von einer Perimyokarditis; bei Beteiligung von Endokard und Myokard von einer Endomyokarditis und bei Entzündung aller drei Herzwandschichten von einer Pankarditis.',
      '**Ätiologie:** In den meisten Fällen liegt eine virale Infektion zugrunde, häufig Tage bis Wochen nach einem grippalen Infekt der oberen Atemwege oder einem gastrointestinalen Infekt. Häufigste Erreger sind Coxsackie-Viren Typ A (sowie Typ B), Adeno-, Herpes-, Influenza- und Zytomegalieviren. Deutlich seltener sind Bakterien (z. B. im Rahmen einer Sepsis als akute septische Myokarditis bzw. septische Kardiomyopathie durch Endotoxine, TNF-alpha, NO und IL-1-beta), Protozoen, Parasiten oder Pilze sowie nicht-infektiöse Ursachen (Autoimmun-/immunologische Erkrankungen wie rheumatoide Arthritis oder Vaskulitiden, Chemotherapien, Intoxikationen z. B. mit Schwermetallen).',
      '**Tiefgehende Pathophysiologie & Prognose:** Durch intrazelluläre Virusvermehrung verändert sich die Struktur der Kardiomyozyten, was eine Aktivierung des Immunsystems und eine lokale Entzündungsreaktion auslöst. Dies führt zur Funktionsstörung bis hin zum Untergang der Myozyten (Nekrose). Das nekrotische Herzmuskelgewebe wird phagozytiert und durch kollagenes Bindegewebe (Narbengewebe) ersetzt. Folgen sind eine direkte Verminderung der kontraktilen Pumpfunktion (systolische und diastolische Herzinsuffizienz bis zum kardiogenen Schock) sowie elektrische Instabilität durch Störung der Erregungsbildung und -leitung (AV-Blöcke, Schenkelblöcke, Mikro-Reentry mit ventrikulären Arrhythmien bis zum plötzlichen Herztod). Prognose (Drittelregel): Bei rund einem Drittel bessert sich die linksventrikuläre Funktion wieder, bei einem Drittel bleibt sie eingeschränkt und bei einem Drittel verschlechtert sie sich rasch bis hin zum plötzlichen Herztod.'
    ] },
    { h: '2. Anamnese & Schemata', t: [
      '• **SAMPLER-Anamnese:** S: Abgeschlagenheit, Leistungsknick, Palpitationen, Dyspnoe, Thoraxschmerz. A: Allergien gegen Analgetika, ASS, Heparin. M: Dauermedikation (Betablocker, Antikoagulanzien, Immunsuppressiva, Chemotherapeutika, PDE-5-Hemmer). P: Vorangegangener Atemwegs- oder Magen-Darm-Infekt in den letzten Tagen bis Wochen; bekannte Herzerkrankungen oder Autoimmunerkrankungen. L/E: Aufgetreten unter körperlicher Belastung/Sport (hohes Risiko für Arrhythmien!) oder in Ruhe.',
      '• **OPQRST-Schema (bei Thoraxschmerz):** O: Eher subakut/schleichend nach Infekt oder akut bei Perimyokarditis-Beteiligung. P: Bei Perimyokarditis oft atem- und lageabhängig (Besserung beim Vornüberbeugen, Verstärkung im Liegen/Husten). Q/R/S/T: Stechend bis drückend retrosternal, ggf. Ausstrahlung in linke Schulter/Hals; Abgrenzung zum Vernichtungsschmerz bei ACS/Aortensyndrom.',
      '• Verbindliche Schemata & Scores (SAA/BPR 2025): Erstbeurteilung nach <c>ABCDE (Fokus auf B-Problem/Lungenstauung und C-Problem/Rhythmus & Perfusion). Bei Fieber/Infektverdacht obligates Sepsis-Screening mittels qSOFA (RRsyst <= 100 mmHg, AF >= 22/min, GCS < 15; positiv ab >= 2 Pkt.) und NEWS2 (Trigger ab >= 5 Pkt. bzw. 3 Pkt. in einer Einzelkategorie). Bei Arrhythmien Prüfung der 4 Instabilitätskriterien (Schock, Synkope, Myokardischämie, akute Herzinsuffizienz).'
    ] },
    { h: '3. Symptome & Diagnostik', t: [
      '**Klinisches Bild (Leit- und Begleitsymptome):** Leichte Verläufe sind oft asymptomatisch oder unspezifisch (für den Rettungsdienst stehen fulminante Verläufe mit Herzinsuffizienz oder Arrhythmien im Vordergrund). Typisch sind ausgeprägte Müdigkeit, Nachtschweiß und Leistungsschwäche, Thoraxschmerzen, Palpitationen (Herzklopfen/-stolpern), Tachykardie, ein auskultierbarer 3. Herzton, Dyspnoe sowie klinische Zeichen einer akuten Links- oder Globalherzinsuffizienz bis hin zum kardialen Lungenödem und kardiogenen Schock. Bei Beteiligung des Perikards (Perimyokarditis) treten Fieber, Gliederschmerzen, atemabhängige Schmerzen und ggf. ein Perikardreiben auf.',
      '**Apparative & klinische Diagnostik:** Pflicht ist ein 12-Kanal-EKG (< 10 min) bei Thoraxschmerz, Dyspnoe, Synkope oder Palpitationen. EKG-Befunde bei Myokarditis sind nicht einheitlich: Häufig zeigen sich unspezifische Erregungsrückbildungsstörungen wie ST-Strecken-Senkungen sowie T-Wellen-Abflachungen oder -Negativierungen in nahezu allen Ableitungen (meist gering ausgeprägt < 0,25 mV), zudem AV-Blockierungen (I°–III°), Schenkelblöcke (z. B. inkompletter RSB), polymorphe VES bis hin zu VT/Kammerflimmern. Bei Perimyokarditis können diffuse, muldenförmige ST-Hebungen auftreten. Ergänzend: NIBP an beiden Armen (Ausschluss Aortendissektion), SpO₂, AF, Rekap-Zeit, BZ, Temperatur, Auskultation von Lunge (feuchte Rasselgeräusche?) und Herz. Hinweis: Die sichere Diagnose erfolgt erst klinisch mittels Virusantikörpernachweis, Kardio-MRT und Myokardbiopsie.'
    ] },
    { h: '4. Differentialdiagnostik (Mimics & präklinische Abgrenzung)', t: [
      '(Im PDF: Tabelle Krankheitsbild (Mimic) · Typische Unterscheidungsmerkmale · Präklinische Abgrenzung / Konsequenz.)',
      '• **Akutes Koronarsyndrom (STEMI / NSTE-ACS):** Retrosternaler Druck-/Vernichtungsschmerz, vegetative Symptomatik; regionale ST-Hebungen mit reziproken Senkungen. · Bei ST-Hebungen ist ein STEMI präklinisch NICHT sicher auszuschließen → Behandlung nach BPR ACS!',
      '• **Perikarditis / Perikardtamponade:** Stechender, atem- und lageabhängiger Schmerz (Besserung im Sitzen/Vornüberbeugen), Perikardreiben bzw. Beck-Trias. · Präklinisch oft Mischbild (Perimyokarditis); bei Erguss leise Herztöne, Niedervoltage, Pulsus paradoxus.',
      '• **Lungenarterienembolie (LAE):** Perakute Dyspnoe, pleuritischer Schmerz, Zyanose, gestaute Halsvenen, TVT-Risiko (Wells/sPESI). · Auskultatorisch freie Lunge trotz schwerster Atemnot; EKG mit Rechtsherzbelastung (S1Q3-Typ, T-Neg. V1–V3).',
      '• **Akutes Aortensyndrom:** Schlagartiger, reißender, wandernder Schmerz zwischen den Schulterblättern; Schock. · RR-/Pulsdifferenz > 20 mmHg zwischen den Armen! Vor ASS/Heparin zwingend ausschließen.',
      '• **Pneumonie / Sepsis:** Fieber, Husten, eitriger Auswurf, einseitige feuchte RG oder Fokus mit qSOFA ≥ 2 / NEWS2 ≥ 5. · Fokussierte Auskultation; bei Sepsis mit Pumpversagen an septische Myokarditis denken.'
    ] },
    { h: '5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '**Grundprinzip:** In den SAA/BPR 2025 existiert kein eigener BPR Myokarditis. Die präklinische Versorgung erfolgt streng leitsymptomorientiert nach BPR Nichttraumatischer Brustschmerz, BPR Akutes Koronarsyndrom (bei ST-Hebung/ACS-Verdacht), BPR Kardiales Lungenödem, BPR Instabile Bradykardie/Tachykardie, BPR Schock und BPR Schmerzen.',
      '• **Basismaßnahmen:** Absolute körperliche Schonung (striktes Geh- und Belastungsverbot!) zur Vermeidung maligner Arrhythmien. Lagerung: Oberkörper 30–60° (Herzbett) bei stabilem Kreislauf/Lungenstauung; Flachlagerung (bzw. 15–30° OK) bei kardiogenem Schock (keine Schocklage!).',
      '**Sauerstoff nach SAA Sauerstoff:** keine Routinegabe bei SpO₂ >= 90 %; bei Dyspnoe/Hypoxie/Herzinsuffizienz Ziel-SpO₂ 94–96 % (bei COPD 88–92 %). Kontinuierliches Monitoring inkl. Defibrillationsbereitschaft.',
      '• **Invasive & apparative Maßnahmen:** Peripherer i.v.-Zugang nach SAA; bei Lungenödem frühzeitig CPAP/NIV (Start: FiO2 1,0, PEEP 5 mbar, Steigerung auf 5–10 mbar; Abbruch bei RR < 90 mmHg oder Bewusstseinstrübung). Bei instabiler Tachykardie mit Bewusstlosigkeit: synchronisierte Kardioversion (150 J biphasisch, SYNC-Marker prüfen!). Bei instabiler Bradykardie ohne Atropin-Effekt: externes Pacing (Demand, 70/min, Capture + 15 mA Sicherheitsüberschuss).',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation · Absolute KI (NotSan) · Dosierung & Applikation · Wichtigste UAW.)',
      '• **Acetylsalicylsäure (ASS):** Nur bei V. a. ACS / ST-Hebung (STEMI nicht ausschl.) · KI: Überempfindlichkeit, aktive Blutung, Trauma, V. a. Aortensyndrom, 3. Trimenon, < 18 J. · 250 mg langsam i.v. (oder 200 mg p.o.); keine Repetition · UAW: Blutung, Bronchospasmus, GI-Beschwerden.',
      '• **Heparin (UFH):** Nur bei V. a. ACS / ST-Hebung · KI: HIT, aktive Blutung, OP/Trauma < 4 Wo., ICB/Apoplex, Aortensyndrom, schwerste Hypertonie · 5.000 I.E. i.v. Bolus (keine Repetition) · UAW: Blutungsgefahr, Allergie, HIT.',
      '• **Paracetamol:** Leichte/mäßige Schmerzen (NRS ≥ 3) ohne ACS · KI: Überempfindlichkeit, schwere Leberinsuffizienz, G6PD-Mangel · > 50 kg: 1.000 mg i.v. (Kurzinfusion 15 min); 15–50 kg: 15 mg/kg · UAW: Lebertoxizität, Allergie, Hypotonie.',
      '• **Morphin:** Starke Schmerzen / Dyspnoestress (NRS ≥ 6) [SAA: Indikation nur Schmerzen NRS ≥ 6] · KI: Sopor/Koma (GCS < 14), Atemdepression, < 21 kgKG · 2 mg langsam i.v. alle 3–4 min (max. 10 mg) · UAW: Atemdepression, Hypotonie, Übelkeit.',
      '• **Glyceroltrinitrat:** Kardiales Lungenödem / AP bei RR ≥ 100 mmHg · KI: RRsyst < 100 mmHg, Schock, RV-Infarkt, PDE-5-Hemmer, Klappenstenose, HOCM, < 12 J. · 0,4 mg (1 Hub) s.l. nach i.v.-Zugang; Wdh. nach 5 min · UAW: Blutdruckabfall, Kollaps, Reflextachykardie.',
      '• **Furosemid:** Kardiales Lungenödem (Überwässerung) · KI: Hypovolämie, Anurie, Leberkoma, schwere Hypokaliämie/-natriämie, Stillzeit, < 12 J. · 20 mg langsam i.v.; 1x Wdh. nach 15 min möglich · UAW: Hypotonie, Hypokaliämie, Ototoxizität.',
      '• **Atropin / Epinephrin:** Instabile Bradykardie (HF < 60/min + Instabilität) · KI Atropin: Engwinkelglaukom, < 18 J. (unwirksam bei AV-Block III° breit!) · Atropin 0,5 mg i.v. (max. 3 mg); sonst Epinephrin 5 µg/min i.v. · UAW: Tachyarrhythmie, Myokardischämie.',
      '• **Vollelektrolytlösung (VEL):** Vorsichtig im kardiogenen Schock / Sepsis · KI: Lungenödem, Hypervolämie, Anurie · Kardiogener Schock: max. 125–250 ml Testbolus! Sepsis: 500–1.000 ml · UAW: Lungenödem, Hyperhydratation.',
      '**Nachrangiger Lehrbuchhinweis:** Ältere Lehrbücher nennen teils 150–500 mg ASS, 40 mg Furosemid oder Morphin ab NRS > 4. Für das Staatsexamen gelten verbindlich die SAA/BPR-2025-Werte (250 mg ASS, 20 mg Furosemid, Morphin ab NRS >= 6). Außerklinische Antiarrhythmika bei tachykarden Störungen (z. B. Amiodaron 300 mg in G5%) bleiben außerhalb der Reanimation dem Notarzt vorbehalten.',
      '**Re-Evaluation & Verlaufsbeobachtung:** Engmaschige Kontrolle von NIBP, HF, Herzrhythmus, SpO₂ und Atemfrequenz alle 5 Minuten. Nach Morphin zwingende Kontrolle von AF und Kapnometrie (Atemdepression). Bei Beschwerdeänderung sofortiges Verlaufs-12-Kanal-EKG. Unter VEL-Testbolus im kardiogenen Schock Auskultation auf zunehmende Lungenstauung.'
    ] },
    { h: '6. Behandlungsablauf als Flussdiagramm (SAA/BPR 2025)', t: [
      '(Im PDF: Flussdiagramm; Blau = Prozess/Start, Orange = Entscheidung, Grün = SAA-Therapie, Rot = Lebensgefahr/KI/NA.) Die Schritte:',
      '• **V. a. Myokarditis / Perimyokarditis:** Symptomatik nach Infekt, Thoraxschmerz, Dyspnoe, HRST → <c>ABCDE & BPR Basismaßnahmen: strikte körperliche Schonung (Gehverbot!), Monitoring, Temp., 12-Kanal-EKG (< 10 min), SAMPLER (Infekt vor Tagen/Wochen?).',
      '• **Vitalbedrohliche Instabilität? (HKS, Schock, Synkope, Lungenödem, instabile HRST?)** JA → SOFORT NOTARZTRUF! Anschluss-BPR je Leitsymptom: BPR ALS / BPR Schock, BPR Instabile Brady-/Tachykardie, BPR Kardiales Lungenödem. CAVE kardiogener Schock: KEINE Schocklage! OK 15–30° (RR < 80: flach), max. 125–250 ml VEL-Testbolus, Reanimationsbereitschaft!',
      '• NEIN / stabil → **ST-Hebungen im 12-Kanal-EKG oder V. a. ACS / OMI? (Präklinisch STEMI nicht ausschl.)** JA → BPR Akutes Koronarsyndrom: Telemetrie + PCI-Voranmeldung, SAA ASS 250 mg i.v., SAA Heparin 5.000 I.E. i.v. (nach Ausschluss Aortensyndrom).',
      '• **Fieber: Infekt/Fieber + qSOFA ≥ 2 oder NEWS2 ≥ 5?** → BPR Sepsis einleiten! Ziel-SpO₂ 92–96 %, VEL auf MAP ≥ 65 mmHg (Cave Stauung).',
      '• NEIN → **Symptomatische Therapie (SAA/BPR 2025):** Lagerung OK 30–60° (Herzbett) | O₂ nur bei SpO₂ < 90 % / Dyspnoe (Ziel 94–96 %) [SAA: Ziel allgemein 92–96 %, 94–96 % bei ACS] | peripherer i.v.-Zugang | Schmerz (NRS ≥ 3): Paracetamol 1.000 mg i.v. | starke Schmerzen (NRS ≥ 6): Morphin 2 mg titriert i.v. (max. 10 mg) | bei Lungenstauung (RR ≥ 100): CPAP (PEEP 5–10), GTN 0,4 mg s.l., Furosemid 20 mg i.v.',
      '• **Verlaufsverschlechterung, Brady-/Tachykardie oder respiratorische Erschöpfung?** JA → SAA Elektrotherapie / NA: Bradykardie: Atropin 0,5 mg / Epinephrin / Pacing (Demand 70); Tachykardie + Koma: SYNC-Kardioversion 150 J; Atemweg: NIV / BPR A-Problem.',
      '• NEIN → **Re-Evaluation (alle 5 min) & zügiger Transport:** Kontrolle NIBP, HF, 12-Kanal-EKG, SpO₂, AF, Kapnometrie, NRS; Zielklinik Kardiologie mit Intensivstation (bei ST-Hebung: PCI/HKL); strukturierte Voranmeldung & Übergabe nach ISBAR.'
    ] },
    { h: '7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Kinder & Jugendliche:** Kardiale Notfälle sind selten, aber oft akut lebensbedrohlich. Eine Bradykardie (< 60/min) ist bei Kindern meist hypoxisch bedingt (CPR-Pflicht bei Hypoxie/Ischämie!). Junge Sportler mit Synkope oder Thoraxschmerz nach Infekt sind hochgradig verdächtig auf eine Myokarditis (Gefahr des plötzlichen Herztods). Altersgrenzen der SAA-Medikamente (z. B. ASS/Atropin < 18 J., GTN/Furosemid < 12 J., Morphin < 21 kgKG) strikt beachten.',
      '• **Schwangere:** Ab der 20. SSW in Rückenlage Gefahr des Vena-cava-Kompressionssyndroms -> zwingende Linksseitenlage (15–30°)! Strenge Nutzen-Risiko-Abwägung bei Medikamenten; gute Oxygenierung der Mutter schützt das ungeborene Kind.',
      '• **Geriatrie & Multimorbide:** Häufig atypische Präsentation ohne klassischen Thoraxschmerz (stattdessen Verwirrtheit, Delir, Sturz, Schwäche). Eine Dauermedikation mit Betablockern maskiert die kompensatorische Tachykardie im Schock, sodass die Hypotonie schlagartig eintritt. Bestehende Herzinsuffizienz oder COPD überdecken oft die Symptome.',
      '• Notarztindikation & § 2a NotSanG: Zwingende NA-Nachforderung bei hämodynamischer Instabilität (RRsyst < 90 mmHg, Schock), Lungenödem, instabilen Arrhythmien, Synkope oder ST-Hebungen im EKG. Eigenverantwortliche Maßnahmen bis zum Eintreffen nach § 2a NotSanG / SAA 2025: 12-Kanal-EKG inkl. Telemetrie, O₂ nach Zielkorridor, i.v.-Zugang, Schmerztherapie (Paracetamol/Morphin), Notfallkardioversion bei Bewusstlosigkeit, Atropin/Epinephrin/Pacing bei instabiler Bradykardie sowie ASS/Heparin bei V. a. ACS.',
      '**RED FLAGS & TYPISCHE STAATSEXAMENS-FALLSTRICKE**',
      '1. ST-Hebungs-Falle: Eine Perimyokarditis kann ST-Hebungen im EKG verursachen, die einem STEMI ähneln. Präklinisch ist ein Infarkt nicht sicher auszuschließen -> Therapie bis zum Beweis des Gegenteils wie STEMI!',
      '2. Belastungsverbot: Patienten mit V. a. Myokarditis niemals laufen lassen (akute Kammerflimmer-Gefahr unter Katecholaminanstieg)!',
      '3. Schocklage & Volumen: Bei kardiogenem Schock ist die Schocklage kontraindiziert; maximal 125–250 ml VEL als Testbolus unter Auskultationskontrolle!',
      '4. Atropin-Falle: Bei einem myokarditisbedingten AV-Block III° mit breitem Ersatzrhythmus wirkt Atropin meist nicht -> nach BPR kein Atropin (Asystoliegefahr), direkt Epinephrin, bei anhaltender Bewusstseinsstörung externes Pacing.'
    ] },
    { h: '8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Einsatztaktik & Zielklinik:** Bei hämodynamischer Instabilität, Lungenödem oder malignen Arrhythmien gilt ein zügiger, erschütterungsarmer Transport (Load-and-Treat) ohne Eigenbewegung des Patienten. Zielklinik ist ein Krankenhaus der Maximal- oder Schwerpunktversorgung mit kardiologischer Fachabteilung, Intensivstation und bei ST-Hebungen direkter 24/7-Herzkatheter-Bereitschaft (PCI / Chest Pain Unit).',
      '**MUSTER-ÜBERGABE NACH ISBAR**',
      '**I (Identify):** NotSan Müller, RTW 2/83-1, Übergabe von Herrn S., 29 Jahre.',
      '**S (Situation):** V. a. akute Perimyokarditis mit beginnender Linksherzdekompensation und gehäuften polymorphen VES; Notarzt begleitet.',
      '**B (Background):** Vor 10 Tagen fieberhafter Atemwegsinfekt; heute beim Joggen Schwindel, Dyspnoe und stechender Thoraxschmerz (NRS 6). Keine Vorerkrankungen.',
      '**A (Assessment):** Initial RR 95/60 mmHg, HF 118/min, SpO₂ 89 % (Raumluft), basal feuchte RG; 12-Kanal-EKG mit diffusen ST-Hebungen ohne reziproke Senkungen. Nach Herzbettlagerung, 4 l O₂ (SpO₂ 95 %) und 4 mg Morphin i.v. aktuell NRS 2, RR 105/65 mmHg.',
      '**R (Recommendation):** Wir empfehlen sofortige Übernahme in den Überwachungs-/Schockbereich zur Echokardiographie, Troponin-/Entzündungsdiagnostik und ggf. Koronarangiographie.'
    ] },
    { h: '9. Verwendete Quellen', t: [
      '• SAA/BPR 2025 (6-Länder-AG der ÄLRD, Stand 30.04.2025): BPR Basismaßnahmen & <c>ABCDE (S. 73–76), BPR Nichttraumatischer Brustschmerz (S. 102–103), BPR Schmerzen (S. 104–105), BPR Schock (S. 106–107), BPR Akutes Koronarsyndrom (S. 116–117), BPR Instabile Bradykardie (S. 137–138), BPR Instabile Tachykardie (S. 139–140), BPR Kardiales Lungenödem (S. 143–144), BPR Sepsis (S. 157–158); SAA Kardioversion (S. 34), Externe Schrittmacheranlage (S. 35), ASS (S. 43), Atropin (S. 45), Epinephrin (S. 49), Furosemid (S. 52), Glyceroltrinitrat (S. 55), Heparin (S. 56), Morphin (S. 62), Paracetamol (S. 65), Sauerstoff (S. 68), VEL (S. 71).',
      '• Schemata_Scores_Gesamtuebersicht_SAA-BPR-2025_NLM.pdf: qSOFA-Score, NEWS2-Score und Kollisionsregeln.',
      '• Notfallsanitäter – Retten Kap. 6 (Thieme): Kap. 24.13 Myokarditis und Perikarditis (S. 653–655), Kap. 24.6 Herzinsuffizienz (S. 607–612), Kap. 27.4.2 Kardiogener Schock (S. 720), Kap. 36 Geriatrische Notfälle.',
      '• Notfallsanitäter Heute Kap. G & F (Elsevier): Kap. 27.2.2 Entzündliche Herzerkrankungen – Myokarditis (S. 647–648), Kap. 32.4 Kardiogener Schock (S. 824), Kap. 41 Sepsis/Septische Kardiomyopathie (S. 1007).',
      '• Prüfungswissen Notfallsanitäter (Elsevier) & Buch der Weisen (SAA/BPR 2025): Kardiogener Schock, Rhythmusstörungen und Prüfungs-Fallstricke.'
    ] }
  ],
  faelle_kurz: {
    c1: 'Mann, 29 J., 78 kg, Fußballer: vor 45 min beim Auslaufen retrosternaler Druck-/Stechschmerz (NRS 7), **schlechter beim Einatmen und Liegen, besser vornübergebeugt**, Luftnot, Herzstolpern. **Vor 16 Tagen fieberhafter Infekt**, seit 3 Tagen wieder volles Training. AF 24, SpO₂ 89 %, feinblasige RG basal; HF 122 mit gehäuften VES, RR 92/58 re / 90/56 li, Rekap 3 s; GCS 15, 37,9 °C. EKG: **diffuse muldenförmige ST-Hebungen ohne reziproke Senkungen**. **Nach 8 min im RTW:** bewusstlos, VT 185/min, Karotispuls schwach tastbar.'
  },
  karten: [
    { n: 'b1', typ: 'Theorie', q: 'Erkläre Ätiologie und zweistufigen Pathomechanismus der viralen Myokarditis bis zu Pumpversagen und Rhythmusinstabilität. Wie lautet die Drittelregel, und welche Verhaltensmaßnahme ist die wichtigste?',
      a: ['Meist **viral** (Coxsackie A/B, Adeno-, Herpes-, Influenza-, CMV), Tage bis Wochen nach Infekt.',
        '(1) Virusvermehrung verändert die Kardiomyozyten; (2) Immunreaktion → **Nekrose** → kollagene **Narbe**.',
        'Folgen: **Pumpinsuffizienz** bis kardiogener Schock + **Reentry-Arrhythmien**, AV-Blöcke, Kammerflimmern.',
        'Drittelregel: 1/3 besser, 1/3 gleich, 1/3 rasch schlechter bis plötzlicher Herztod.',
        'Wichtigste Maßnahme: **striktes Belastungs- / Gehverbot**.'],
      lang: [
        '**Ätiologie:** Überwiegend viral ausgelöst (v. a. Coxsackie-Viren Typ A und B, Adeno-, Herpes-, Influenza- und Zytomegalieviren), häufig Tage bis Wochen nach einem Atemwegs- oder Gastrointestinalinfekt. Seltener bakteriell, toxisch oder immunologisch.',
        '**Zweistufiger Pathomechanismus:** (1) Durch intrazelluläre Virusvermehrung verändert sich die Struktur der Kardiomyozyten. (2) Das aktivierte Immunsystem löst eine Entzündungsreaktion mit Myozytennekrose aus; nekrotisches Gewebe wird phagozytiert und durch kollagenes Narbengewebe ersetzt. Dies führt einerseits zum Verlust kontraktiler Masse (systolische/diastolische Pumpinsuffizienz bis kardiogener Schock), andererseits zu elektrischer Instabilität mit Reentry-Tachykardien, AV-Blockierungen und Kammerflimmern.',
        '**Drittelregel (Prognose LV-Funktion):** Bei ca. 1/3 der Patienten bessert sich die LV-Funktion, bei 1/3 bleibt sie unverändert (chronische Herzinsuffizienz) und bei 1/3 verschlechtert sie sich rasch bis hin zum plötzlichen Herztod.',
        '**Wichtigste Basismaßnahme:** Striktes körperliches Belastungsverbot / Gehverbot (Katecholaminanstieg kann unmittelbar Kammerflimmern triggern).',
        '**Prüfer-Fallstrick:** Oft wird nur die Entzündung genannt, aber die Narbenbildung durch Kollagenersatz als Ursache späterer Reentry-Arrhythmien vergessen.'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Welche EKG-Veränderungen zeigen Myokarditis und Perimyokarditis, wie unterscheiden sie sich vom STEMI – und warum behandelst du ST-Hebungen trotzdem nach BPR ACS?',
      a: ['Myokarditis: unspezifische **ST-Senkungen / T-Abflachung** in fast allen Ableitungen, AV-Blöcke, Schenkelblöcke, VES.',
        'Perimyokarditis: **diffuse, muldenförmige ST-Hebungen** ohne Koronarzuordnung und **ohne reziproke Senkungen**.',
        'STEMI präklinisch weder per EKG noch ohne Troponin sicher ausschließbar → **jeder Thoraxschmerz mit ST-Hebung = STEMI**, bis das Gegenteil bewiesen ist.'],
      lang: [
        '**Isolierte Myokarditis:** Uneinheitliche, unspezifische Erregungsrückbildungsstörungen – v. a. geringe ST-Streckensenkungen sowie T-Wellen-Abflachungen oder -Negativierungen (< 0,25 mV in nahezu allen Ableitungen), zudem AV-Blöcke (I°–III°), Schenkelblöcke oder VES.',
        '**Perimyokarditis:** Durch Mitbeteiligung des äußeren Myokards treten häufig ST-Strecken-Hebungen aus aufsteigender S-Zacke (oft muldenförmig/konkav) über nahezu alle Ableitungen hinweg auf – ohne Koronararterien-Zuordnung und ohne reziproke ST-Senkungen.',
        '**Präklinische Konsequenz (BPR ACS):** Ein STEMI kann präklinisch weder sicher durch das EKG noch ohne Labordiagnostik (Troponin, CK-MB) ausgeschlossen werden. Daher gilt verbindlich: Jeder Thoraxschmerz mit ST-Hebung wird bis zum Beweis des Gegenteils wie ein STEMI nach BPR ACS behandelt (12-Kanal-EKG < 10 min, Telemetrie, Notarztruf, PCI-Klinik).',
        '**Prüfer-Fallstrick:** Vermeiden Sie die Aussage, man könne einen STEMI anhand „muldenförmiger Hebungen“ präklinisch sicher ausschließen – das ist lebensgefährlich!'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Nenne die SAA-Dosierungen von ASS, Heparin, Furosemid und Paracetamol mit je zwei absoluten Kontraindikationen.',
      a: ['**ASS:** 250 mg i.v. (oder 200 mg p.o.), keine Repetition – KI aktive Blutung, V. a. Aortensyndrom (auch 3. Trimenon, < 18 J.).',
        '**Heparin:** 5.000 I.E. i.v., keine Repetition – KI HIT, OP / Trauma < 4 Wochen (auch ICB, Aortensyndrom).',
        '**Furosemid:** 20 mg langsam i.v., 1× Wdh. nach 15 min – KI Hypovolämie, Anurie (auch < 12 J.).',
        '**Paracetamol:** > 50 kg 1.000 mg als Kurzinfusion (NRS ≥ 3) – KI schwere Leberinsuffizienz, G6PD-Mangel.',
        'Alte Lehrbuchwerte (ASS 500 mg, Furosemid 40 mg, Morphin ab NRS 4) gelten nicht.'],
      lang: [
        '• Acetylsalicylsäure (ASS, SAA S. 43): 250 mg langsam i.v. (oder 200 mg p.o.), keine Repetition. Abs. KI: aktive innere Blutung, Trauma mit Blutungsgefahr, V. a. Aortensyndrom, Überempfindlichkeit, 3. Trimenon, < 18 Jahre. (Kollision: Alt-Lehrbuch 300–500 mg).',
        '• Heparin (SAA S. 56): 5.000 I.E. i.v. als Einmalbolus, keine Repetition. Abs. KI: aktive schwere Blutung, bekannte HIT, OP/Trauma/ZNS- oder Augen-OP < 4 Wochen, V. a. Aortensyndrom, akute ICB/SAB/Apoplex, schwere Leber-/Niereninsuffizienz, schwere Hypertonie (Cave: Vor-Antikoagulation ist beim ACS keine KI!).',
        '• Furosemid (SAA S. 52): 20 mg langsam i.v. bei kardialem Lungenödem (1x Wdh. nach 15 min möglich). Abs. KI: Hypovolämie/Dehydratation, Anurie, Hypotonie (RRsyst < 90–100 mmHg), Leberkoma, schwere Hypokaliämie/Hyponatriämie, < 12 Jahre. (Kollision: Alt-Lehrbuch 40 mg).',
        '• Paracetamol (SAA S. 65): Ab NRS ≥ 3 (ohne ACS) bei > 50 kgKG 1.000 mg i.v. als Kurzinfusion über 15 min. Abs. KI: Überempfindlichkeit, schwere Leberinsuffizienz, G6PD-Mangel.',
        '**Prüfer-Fallstrick:** Alte Lehrbuchdosierungen (ASS 500 mg, Furosemid 40 mg, Morphin schon ab NRS 4) führen im Examen zu Punktabzug – strikt SAA 2025 nennen!'
      ] },
    { n: 'b4', typ: 'Theorie', q: 'Wie lagerst du bei fulminanter Myokarditis im kardiogenen Schock, wie viel Volumen gibst du – und was ist beim hypovolämischen / septischen Schock anders?',
      a: ['15–30° Oberkörper hoch (bei RR-Abfall flach) – **keine Schocklage** (Rückstrom überlastet das Linksherz).',
        'Volumen restriktiv: nur ohne Stauungszeichen **Testbolus max. 125–250 ml VEL** mit Auskultation; bei Lungenödem keine VEL.',
        'Hypovolämisch / septisch: flache Halsvenen, freie Lunge → **500–1.000 ml VEL** (Sepsis Ziel-MAP ≥ 65 mmHg).'],
      lang: [
        '**Lagerung:** Bei erhaltenem Bewusstsein und stabilem/grenzwertigem Druck 15–30° Oberkörperhochlagerung (bei RR-Abfall Flachlagerung). Eine klassische Schocklage (Beine hoch) ist kontraindiziert, da der erhöhte venöse Rückstrom das insuffiziente Linksherz akut überlastet und das Lungenödem aggraviert.',
        '**Volumenmanagement (SAA VEL / BPR Schock):** Strikte Flüssigkeitsrestriktion! Nur bei fehlenden Stauungszeichen bzw. Rechtsherzbeteiligung vorsichtiger Testbolus von maximal 125–250 ml VEL i.v. unter engmaschiger Auskultation; bei Lungenödem ist VEL kontraindiziert.',
        '**Abgrenzung:** Beim hypovolämischen und septischen Schock besteht ein absoluter/relativer Volumenmangel mit eingefallenen/flachen Halsvenen und freier Lunge → rasche Volumengabe von 500–1.000 ml VEL i.v. (bei Sepsis Ziel-MAP ≥ 65 mmHg).',
        '**Prüfer-Fallstrick:** Reflexartige 500–1.000 ml VEL im kardiogenen Schock dekompensieren das Lungenödem tödlich.'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'Welche Fallstricke hat die (Peri-)Myokarditis bei Säuglingen / Kleinkindern, Schwangeren und geriatrischen Patienten unter Betablocker?',
      a: ['**Kleinkinder:** kaum Brustschmerz – Trinkschwäche, Blässe, Lethargie, Tachypnoe, Tachykardie; Bradykardie < 60 bei Hypoxie → CPR. ASS < 18 J. und Morphin < 21 kg nicht.',
        '**Schwangere:** peripartale Kardiomyopathie als DD; ab 20. SSW Linksseitenlage; **Urapidil** in der Schwangerschaft und **ASS im 3. Trimenon** kontraindiziert.',
        '**Geriatrie:** atypisch (Dyspnoe, Delir, Sturz); **Betablocker maskieren die Tachykardie**; Niereninsuffizienz → Hyperkaliämie.'],
      lang: [
        '• **(a) Säuglinge/Kleinkinder:** Thoraxschmerz wird selten geäußert; Leitsymptome sind unspezifische Trinkschwäche, Blässe, Lethargie, Tachypnoe und ausgeprägte Tachykardie. Dekompensation droht rasant (bei Hypoxie/Ischämie-Bradykardie < 60/min im PLS sofort CPR!). ASS ist < 18 J. und Morphin < 21 kgKG kontraindiziert.',
        '• **(b) Schwangere:** Peripartale Myokarditis/Kardiomyopathie als wichtige DD zu Präeklampsie/LAE. Vena-cava-Kompressionssyndrom ab ca. 20. SSW vermeiden (Linksseitenlagerung 15–30°). Urapidil ist in der Schwangerschaft absolut kontraindiziert (SAA 2025); ASS ist im 3. Trimenon absolut kontraindiziert.',
        '• **(c) Geriatrie/Multimorbidität:** Atypische/stille Verläufe (Dyspnoe, Delir, Sturz statt Brustschmerz). Betablocker maskieren eine kompensatorische Tachykardie; vorbestehende Niereninsuffizienz erhöht das Risiko für Hyperkaliämie (AV-Blöcke/Asystolie).',
        '**Prüfer-Fallstrick:** Bei Schwangeren unbedingt die absoluten SAA-2025-Kontraindikationen von Urapidil (gesamte Schwangerschaft) und ASS (3. Trimenon) benennen.'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Wann forderst du bei V. a. Myokarditis zwingend den Notarzt nach, und worin unterscheiden sich § 2a NotSanG und die Vorab-Delegation nach § 4 Abs. 2 Nr. 2c NotSanG (SAA)?',
      a: ['NA: **V. a. ACS / ST-Hebung**, RRsys < 90–100 / kardiogener Schock, Lungenödem, instabile Brady-/Tachykardie, Synkope, therapierefraktärer Schmerz.',
        '**§ 2a:** eigenverantwortlich ohne ärztlichen Auftrag – 4 Voraussetzungen (erlernt, beherrscht, erforderlich, kein NA); NotSan trägt Indikations- **und** Durchführungsverantwortung.',
        '**§ 4 Abs. 2 Nr. 2c (SAA):** Delegation durch den ÄLRD – ÄLRD trägt Anordnungs-, NotSan die Durchführungsverantwortung (Indikation vor Ort, KI-Prüfung, 6-R-Regel).'],
      lang: [
        '**Notarztindikation:** Zwingend bei jedem V. a. ACS/STEMI (ST-Hebung im EKG), hämodynamischer Instabilität (RRsyst < 90–100 mmHg, kardiogener Schock), schwerer Dyspnoe/Lungenödem, instabilen Brady-/Tachykardien, Synkope oder therapierefraktärem Schmerz. § 2a NotSanG (Eigenverantwortliche Heilkunde): Originäre Bundeskompetenz ohne ärztlichen Auftrag. 4 kumulative Voraussetzungen: (1) in Ausbildung erlernt, (2) sicher beherrscht, (3) erforderlich zur Abwendung von Lebensgefahr oder wesentlichen Folgeschäden, (4) kein Notarzt verfügbar. Der NotSan trägt Indikations- und Durchführungsverantwortung. § 4 Abs. 2 Nr. 1c/2c NotSanG (Vorab-Delegation / SAA): Ärztlich verantwortete Delegation durch den ÄLRD. Der ÄLRD trägt die Anordnungsverantwortung (Algorithmus, Auswahl, Schulung), der NotSan die Durchführungsverantwortung (Indikation vor Ort, KI-Prüfung, 6-R-Regel).',
        '**Prüfer-Fallstrick:** Verwechseln Sie Anordnungs- und Durchführungsverantwortung nicht: Bei § 2a trägt der NotSan beide Verantwortungen selbst.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Wie lautet dein Ersteindruck beim Fußballer, welche B- und C-Probleme führen, und was sagst du ihm sofort zur Mobilität?',
      a: ['Ersteindruck: **akut kritisch** (blass, kaltschweißig, Brustschmerz, Dyspnoe).',
        '**B:** AF 24, SpO₂ 89 %, feinblasige RG basal (beginnende Stauung).',
        '**C:** HF 122 mit multiplen VES, RR 92/58, Rekap 3 s, kühle Peripherie.',
        '**Striktes Geh- und Bewegungsverbot** – Belastung kann Kammerflimmern auslösen.'],
      lang: [
        '**Ersteindruck:** Akut kritischer Patient (Blässe, Kaltschweißigkeit, Brustschmerz, Dyspnoe).',
        '**Führende Probleme:** B-Problem (Tachypnoe AF 24/min, Hypoxie SpO₂ 89 %, feinblasige Rasselgeräusche basal als Hinweis auf beginnende Lungenstauung) und C-Problem (Tachykardie 122/min mit multiplen VES, grenzwertige Hypotonie RR 92/58 mmHg, verlängerte Rekap-Zeit 3 s, kühle Peripherie).',
        '**Sofortmaßnahme Mobilität:** Striktes Bewegungs- und Gehverbot (nicht selbst aufstehen oder zum RTW laufen lassen!). Jede körperliche Belastung steigert den myokardialen Sauerstoffverbrauch und kann durch endogene Katecholamine sofort Kammerflimmern auslösen.',
        '**Prüfer-Fallstrick:** Keine voreilige Entlastung als „junger Sportler“ – die Kombination aus SpO₂ 89 %, Rekap 3 s und VES ist hochkritisch.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche Angaben weisen beim Fußballer auf eine entzündliche Herzerkrankung, und was musst du vor Antikoagulation / Analgesie aktiv erfragen?',
      a: ['Junges Alter, **Infekt vor 16 Tagen** mit zu frühem Training, **atem-/lageabhängiger Schmerz** (besser vornübergebeugt), Palpitationen.',
        'Vor Medikamenten: Allergien (ASS / Morphin), **PDE-5-Hemmer** (48 h), Blutungsneigung / Ulkus / OP < 4 Wochen, NRS (≥ 6 für Morphin).'],
      lang: [
        '**Richtungsweisende Hinweise:** Junges Alter (29 J.), vor 16 Tagen fieberhafter Atemwegsinfekt mit zu frühem Trainingsbeginn ohne Ausheilung, atem- und lageabhängiger Schmerz (Verstärkung bei Inspiration/Flachliegen, Besserung beim Vornüberbeugen) sowie Palpitationen.',
        '**Zwingende Nachfragen vor Medikation:** Allergien (ASS/Morphin), PDE-5-Hemmer in den letzten 48 h (hier verneint), Blutungsneigung/GI-Ulzera/frische OPs (< 4 Wochen) vor ASS/Heparin sowie genaue Schmerzskala (NRS ≥ 6 für Morphin).',
        '**Prüfer-Fallstrick:** Auch wenn die Vormedikation verneint wird, muss vor jeder möglichen Nitrat- oder Antikoagulationsgabe aktiv danach gefragt werden.'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Berechne den qSOFA des Fußballers, beurteile sein EKG, und warum misst du den Blutdruck an beiden Armen?',
      a: ['qSOFA: RRsys 92 (1) + AF 24 (1) + GCS 15 (0) = **2 Punkte** – Schwelle erreicht, aber das kardiale Bild führt.',
        'EKG: Sinustachykardie, multiple VES, **diffuse muldenförmige ST-Hebungen ohne reziproke Senkungen** – typisch Perimyokarditis, aber STEMI nicht ausschließbar.',
        'RR beidseits (BPR Brustschmerz): **Differenz > 20 mmHg** = Hinweis Aortensyndrom; hier nur 2 mmHg.'],
      lang: [
        'qSOFA-Score: RRsyst 92 mmHg (≤ 100 → 1 Pkt.) + AF 24/min (≥ 22 → 1 Pkt.) + GCS 15 (nicht < 15 → 0 Pkt.) = 2 Punkte (Schwellenwert ≥ 2 erfüllt!). Dies weist auf eine kritische Organdysfunktion hin; Sepsis/Endokarditis bleiben DD, jedoch führt hier das akute kardiale Pump-/Rhythmusbild.',
        '**12-Kanal-EKG:** Sinustachykardie mit multiplen VES und diffusen, muldenförmigen ST-Hebungen (I, II, aVL, V2–V6) ohne reziproke Senkungen – typisch für eine Perimyokarditis, aber präklinisch nicht sicher von einem ausgedehnten STEMI abgrenzbar. Beidseitige NIBP-Messung (92/58 vs. 90/56 mmHg): Nach BPR Nichttraumatischer Brustschmerz obligat zum Ausschluss einer Blutdruckdifferenz > 20 mmHg als Hinweis auf ein akutes Aortensyndrom (hier unauffällig, Differenz nur 2 mmHg).',
        '**Prüfer-Fallstrick:** qSOFA zählt RR ≤ 100 mmHg und AF ≥ 22/min jeweils als 1 Punkt – bereits 2 Punkte ohne Vigilanzminderung triggern das Sepsis-Warnsignal!'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Wie lautet deine Arbeitsdiagnose beim Fußballer, und wie grenzt du drei Differenzialdiagnosen ab?',
      a: ['V. a. **akute Perimyokarditis** mit beginnender Linksherzinsuffizienz – wegen ST-Hebung **wie STEMI** behandeln.',
        '**STEMI:** nicht sicher abgrenzbar; Atem-/Lageabhängigkeit und Infekt sprechen für Perimyokarditis.',
        '**LAE:** dagegen basale RG und keine TVT-/Immobilisationsanamnese.',
        '**Aortensyndrom:** keine RR-Differenz, langsamer Beginn nach Infekt.'],
      lang: [
        '**Arbeitsdiagnose:** V. a. akute Perimyokarditis mit beginnender Linksherzinsuffizienz (präklinisch wegen ST-Hebungen Behandlung analog V. a. ACS / STEMI bis zum klinischen Ausschluss).',
        '**3 Differentialdiagnosen (BPR Nichttraumatischer Brustschmerz):**',
        '1. Akutes Koronarsyndrom (STEMI): Retrosternaler Druckschmerz; hier nicht sicher abgrenzbar, aber atem-/lageabhängiger Charakter und Infektanamnese sprechen eher für Perimyokarditis.',
        '2. Lungenarterienembolie (LAE): Perakute Dyspnoe, atemabhängiger Schmerz; dagegen sprechen die basal feinblasigen Rasselgeräusche (bei LAE Lunge meist frei) und fehlende TVT-/Immobilisationsanamnese.',
        '3. Akutes Aortensyndrom: Reißender Schmerz mit Ausstrahlung zwischen Schulterblätter; dagegen sprechen fehlende RR-Differenz (> 20 mmHg) und langsam einsetzende Klinik nach Infekt.',
        '**Prüfer-Fallstrick:** Niemals eine einzelne Arbeitsdiagnose als „gesichert“ werten – Perimyokarditis und STEMI sind präklinisch Zwillingsdiagnosen.'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Welche Basismaßnahmen, welche Lagerung und welche O₂-Therapie wählst du beim Fußballer (SpO₂ 89 %, RR 92/58)?',
      a: ['Ruhige Betreuung, Monitoring, **Defi-Pads früh kleben** (multiple VES), sicherer i.v.-Zugang.',
        'Lagerung: vorsichtig **15–30°** Oberkörper hoch – keine Schocklage, bei RR-Abfall flach.',
        'O₂ titriert (z. B. 4–6 l/min) auf **94–96 %** (BPR ACS) – keine 15 l/min ohne Titration.'],
      lang: [
        '**Basismaßnahmen:** Ruhige Betreuung („Talk down“), engmaschiges Basismonitoring inkl. Defibrillationsbereitschaft (Fast-Patch-Pads frühzeitig kleben wegen multipler VES!), sicherer periphervenöser Zugang (i.v.) und Abnahme einer venösen Blutprobe (falls lokal vorgesehen).',
        '**Lagerung:** Bei RR 92/58 mmHg vorsichtige 15–30°-Oberkörperhochlagerung (atemerleichternd bei beginnender Lungenstauung; keine Schocklage wegen kardialer Stauung; bei weiterem RR-Abfall Flachlagerung).',
        '**Sauerstofftherapie (SAA Sauerstoff / BPR ACS):** Bei SpO₂ 89 % (< 90 %) und Dyspnoe/Stauungszeichen titrierende O₂-Gabe (z. B. 4–6 l/min über Brille oder Maske) auf einen Ziel-SpO₂ von 94–96 %.',
        '**Prüfer-Fallstrick:** Keine prophylaktischen 15 l/min ohne Titration nach Erreichen von 94–96 % (Hyperoxie vermeiden).'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'Entscheide beim Fußballer über ASS, Heparin, Morphin, Glyceroltrinitrat und Metoprolol.',
      a: ['**ASS 250 mg i.v.** – indiziert (BPR ACS), Aortensyndrom ausgeschlossen.',
        '**Heparin 5.000 I.E. i.v.** – indiziert.',
        '**Morphin** 2 mg-weise bis max. 10 mg (NRS 7) – vorsichtig wegen RR 92/58.',
        '**Nitro: kontraindiziert** (RRsys 92 < 100). **Metoprolol: kontraindiziert** (RRsys < 120, Stauungszeichen).'],
      lang: [
        '• **ASS (INDIZIERT nach BPR ACS):** 250 mg langsam i.v. (Aortensyndrom durch NIBP-Vergleich ausgeschlossen, keine Blutung, ≥ 18 J.).',
        '• **Heparin (INDIZIERT nach BPR ACS):** 5.000 I.E. i.v. als Einmalbolus (keine OP/Trauma < 4 Wo., keine Blutung/HIT/Aortensyndrom).',
        '• Morphin (INDIZIERT bei NRS 7 ≥ 6): 2 mg fraktioniert langsam i.v. alle 3–4 min bis max. 10 mg (Ziel NRS ≤ 3; engmaschige RR- und AF-/Kapnometrie-Kontrolle wegen Hypotonie- und Atemdepressionsgefahr!).',
        '• Glyceroltrinitrat (KONTRAINDIZIERT!): RRsyst beträgt 92 mmHg (< 100 mmHg absolut kontraindiziert nach SAA GTN → akuter Vorlastkollaps!).',
        '• Metoprolol (KONTRAINDIZIERT!): RRsyst beträgt 92 mmHg (< 120 mmHg absolut kontraindiziert nach SAA Metoprolol) sowie Zeichen akuter Herzinsuffizienz (feinblasige RG).',
        '**Prüfer-Fallstrick:** Morphin bei RR 92/58 mmHg nur äußerst vorsichtig in 2-mg-Schritten unter engmaschiger RR-Kontrolle titrieren; Nitrat und Betablocker sind tabu!'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Nach 8 min: bewusstlos, VT 185/min, Karotispuls schwach tastbar. Welcher BPR, welche Maßnahme mit welcher Einstellung – und warum keine HDM und kein Amiodaron?',
      a: ['**BPR Instabile Tachykardie** + SAA Kardioversion: pulserhaltende Breitkomplextachykardie mit Schock und Bewusstlosigkeit.',
        'Sofort **synchronisierte Kardioversion 150 J**: SYNC-Taste, Marker auf jedem QRS prüfen; bis max. 3 Schocks.',
        '**Keine HDM:** Puls tastbar (kein Stillstand) – aber Reanimationsbereitschaft.',
        '**Kein Amiodaron** durch NotSan bei Tachykardie – Notarzt (ggf. 300 mg in G5 % vorbereiten).'],
      lang: [
        '**Aktiver BPR:** BPR Instabile Tachykardie (SAA/BPR 2025 S. 139–140) i. V. m. SAA Kardioversion (S. 34). Es liegt eine pulserhaltende Breitkomplextachykardie mit zwei Instabilitätszeichen vor (Schock/RR nicht messbar + Bewusstlosigkeit GCS 3).',
        '**Eigenverantwortliche Maßnahme:** Sofortige elektrische Notfallkardioversion über aufgeklebte Defi-Pads: SYNC-Taste drücken und visuell prüfen, dass jeder QRS-Komplex mit einem Sync-Marker versehen ist! Startenergie Erwachsene: 150 Joule synchronisiert (bei Fortbestehen Steigerung/Repetition bis max. 3 Schocks).',
        '**Abgrenzungen:** (1) Keine sofortige HDM, da ein zentraler Karotispuls tastbar ist (kein Kreislaufstillstand; ständige Reanimationsbereitschaft bei Pulsverlust!). (2) Kein Amiodaron durch NotSan allein – gemäß BPR 2025 bleibt die medikamentöse Antiarrhythmika-Therapie bei Tachykardie dem Notarzt vorbehalten (NotSan bereitet ggf. 300 mg Amiodaron in G5 % vor).',
        '**Prüfer-Fallstrick:** Das Vergessen der SYNC-Taste löst bei Schockabgabe in die vulnerable T-Welle (R-auf-T-Phänomen) sofortiges Kammerflimmern aus!'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Nach erfolgreicher Kardioversion (HF 94, RR 105/65, GCS 14): Was kontrollierst du wie oft, und was muss wiederholt werden?',
      a: ['Re-Evaluation nach <c>ABCDE mindestens **alle 5 min** (EKG / SpO₂ kontinuierlich, NIBP alle 3–5 min).',
        'Sofort ein **neues 12-Kanal-EKG** ableiten und ausdrucken (ST-Hebungen, Rhythmus) – nicht nur den Monitorstreifen.',
        'Zugang prüfen, **AF / Kapnometrie** nach Morphin.'],
      lang: [
        '**Nach Konversion in den Sinusrhythmus (HF 94/min, RR 105/65 mmHg, GCS 14):**',
        '• **Vitalparameter & Intervall:** Engmaschige Re-Evaluation nach <c>ABCDE (HF, NIBP, SpO₂, AF, Rekap-Zeit, GCS) mindestens alle 5 Minuten (bzw. kontinuierliches EKG-/SpO₂-Monitoring und NIBP alle 3–5 min).',
        '• **Pflichtdiagnostik:** Unverzügliches Post-Interventions-12-Kanal-EKG ableiten und ausdrucken (Kontrolle der ST-Hebungen und Ausschluss erneuter Ischämie-/Rhythmusdynamik), zudem Prüfung des i.v.-Zugangs sowie Kapnometrie/AF nach Morphin.',
        '**Prüfer-Fallstrick:** Nach jeder elektrischen Intervention ist ein vollständiges 12-Kanal-EKG Pflicht, nicht nur ein 3-/4-Kanal-Monitorstreifen.'
      ] },
    { n: 'c9', typ: 'Fallfrage', fall: 'c1', q: 'Bewerte Einsatztaktik und Notarztindikation beim Fußballer – vor und während des Twists.',
      a: ['NA schon **initial zwingend**: ST-Hebung (V. a. STEMI), Stauung (SpO₂ 89 %), multiple VES; im Twist akute Lebensgefahr.',
        'Initial **Stay-and-Stabilize im RTW** (Monitoring, Pads, Zugang, O₂, Telemetrie) mit striktem Gehverbot.',
        'Nach Kardioversion zügiger, schonender Transport mit Sonderrechten, NA-Begleitung / Rendezvous.'],
      lang: [
        '**Notarztindikation:** Bereits initial zwingend gegeben durch ST-Hebungen (V. a. STEMI), beginnende Lungenstauung (SpO₂ 89 %) und multiple VES; durch den Twist (instabile VT mit Bewusstlosigkeit) besteht akute Lebensgefahr mit dringender Notarztpflicht (inkl. ggf. weiterer Antiarrhythmika/Katecholamine oder Atemwegssicherung).',
        '**Einsatztaktik:** Initial zügiges Stay-and-Stabilize im geschützten RTW (Monitoring, Pads, Zugang, O₂, EKG-Telemetrie) und striktes Gehverbot; nach erfolgreicher Kardioversion zügiger, schonender Transport mit Sonder- und Wegerechten (Rendezvous mit NEF oder Begleitung durch NA).',
        '**Prüfer-Fallstrick:** Ein Patient mit ST-Hebungen und multiplen VES darf niemals ungesichert durch ein Gebäude geführt werden.'
      ] },
    { n: 'c10', typ: 'Fallfrage', fall: 'c1', q: 'Welche Zielklinik wählst du für den Fußballer, und wie lautet deine ISBAR-Übergabe?',
      a: ['Kardiologisches Zentrum mit **24/7-Herzkatheterlabor** (PCI / Chest Pain Unit) und Intensivstation; Voranmeldung + EKG-Telemetrie.',
        'ISBAR: V. a. Perimyokarditis / DD STEMI, instabile VT → **SYNC-Kardioversion 150 J**; Infekt vor 16 Tagen, diffuse ST-Hebungen; aktuelle Werte; ASS, Heparin, Morphin gegeben.'],
      lang: [
        '**Zielklinik:** Überregionales kardiologisches Zentrum mit 24/7-Herzkatheterlabor (PCI / Chest Pain Unit) und internistischer Intensivstation unter direkter telefonischer Voranmeldung und telemetrischer EKG-Übermittlung.',
        '**Muster-Übergabe (ISBAR):**',
        '• **I:** NotSan [Name], RTW 1/83-1, wir übergeben Herrn M., 29 Jahre.',
        '• **S:** V. a. akute Perimyokarditis / DD STEMI, im Verlauf instabile monomorphe VT (HF 185/min, GCS 3), erfolgreich synchronisiert kardiovertiert mit 150 J.',
        '• **B:** Vor 16 Tagen fieberhafter Atemwegsinfekt, heute beim Sport Brustschmerz (NRS 7) und Dyspnoe; initial diffuse ST-Hebungen in I, II, aVL, V2–V6 und feinblasige RG basal.',
        '• **A:** Aktuell stabiler Sinusrhythmus HF 94/min, RR 105/65 mmHg, SpO₂ 95 % unter 4 l O₂, GCS 14.',
        '• **R:** Therapie bisher: 250 mg ASS i.v., 5.000 I.E. Heparin i.v., 2 mg Morphin i.v., 1x SYNC-Kardioversion 150 J. Wir empfehlen direkte Übernahme in den Schockraum / das Herzkatheterlabor zur Abklärung.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'Myokarditis: Woran denkst du bei welchem Patienten? Nenne Leitsymptome und Anamnese.',
      a: ['Junger Pat. / **Sportler**, **Infekt vor Tagen bis Wochen**, zu früh wieder belastet.',
        'Leistungsknick, Brustschmerz, **Palpitationen / VES**, Dyspnoe, Synkope.',
        'Perimyokarditis: atem-/lageabhängiger Schmerz, Fieber, Perikardreiben.',
        'Fulminant: Lungenödem, kardiogener Schock, VT / VF.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'Myokarditis: Welche Differenzialdiagnosen grenzt du ab, und womit?',
      a: ['**STEMI:** regionale Hebung + reziproke Senkung – präklinisch nicht ausschließbar → BPR ACS.',
        '**Perikardtamponade:** Beck-Trias, leise Herztöne, Pulsus paradoxus.',
        '**LAE:** freie Lunge, gestaute Halsvenen. **Aortensyndrom:** RR-Differenz > 20 mmHg.',
        '**Sepsis / Pneumonie:** Fokus, qSOFA / NEWS2.'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'Myokarditis: Wie behandelst du einen Erwachsenen nach SAA/BPR 2025 (mit Dosierungen)?',
      a: ['**Gehverbot**, Pads, Monitoring, Zugang; O₂ Ziel 92–96 % (ACS-Verdacht 94–96 %).',
        'ST-Hebung: **ASS 250 mg i.v. + Heparin 5.000 I.E.**; Schmerz: Paracetamol 1 g i.v. / Morphin i.v. 2 mg-weise bis 10 mg.',
        'Lungenödem: CPAP, Nitro 0,4 mg (RRsys ≥ 100), **Furosemid 20 mg**.',
        'Kardiogener Schock: keine Schocklage, **VEL-Testbolus 125–250 ml**. Instabile VT: **SYNC 150 J**; Bradykardie: Atropin 0,5 mg i.v. (max. 3 mg) → Epinephrin i.v. → Pacing.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'Myokarditis beim Erwachsenen: Welche Prüfungsfallstricke gibt es bei ST-Hebung, Mobilisation, kardiogenem Schock und Bradykardie mit AV-Block III°?',
      a: ['**ST-Hebungs-Falle:** wie STEMI behandeln.',
        '**Belastungsverbot:** nie laufen lassen.',
        '**Schocklage / Volumen:** im kardiogenen Schock keine Schocklage, max. 125–250 ml VEL.',
        '**Atropin-Falle:** AV-Block III° mit breitem Ersatzrhythmus → kein Atropin, direkt Epinephrin i.v., ggf. Pacing (BPR).'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'Myokarditis beim Erwachsenen: Wie viel VEL gibst du laut Kompendium im kardiogenen Schock höchstens als Testbolus, mit welcher Energie kardiovertierst du nach SAA Kardioversion eine instabile VT, und welchen Modus, welche Frequenz und welchen mA-Aufschlag wählst du nach SAA Schrittmacher?',
      a: ['VEL-Testbolus **max. 125–250 ml** (nur ohne Stauungszeichen, danach auskultieren).',
        'SYNC-Kardioversion **150 J** (bis 3 Schocks).',
        'Pacing **Demand, 70/min**, Start 25 mA, in 10-mA-Schritten bis Capture, dann **+ 15 mA**.'] }
  ]
});
