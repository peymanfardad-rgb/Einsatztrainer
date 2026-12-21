/* Themenfeld 5: Reanimation & Postreanimationsbehandlung – ausgearbeitet am 21.11.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquellen: SAA/BPR 2025 PDF-S. 33, 85–94; Prüfungswissen Kap. 9, PDF-S. 272–279.
 * Ergänzt am 10.12.2026 (Fahrplan 35.5 Teil 1) aus Sources/Themenbloecke A3_Reanimation_01_CPR_Grundlagen_4H_HITS_etCO2 und
 * A3_Reanimation_02_ALS_Medikamente_Post-ROSC (Hauptteil + Fragen & Antworten), geprüft gegen SAA/BPR 2025.
 * Teil 2 (10.12.2026): A3_Reanimation_03_Besondere_Situationen_Ethik → neues Unterthema tf5-bes; A3_Reanimation_Paediatrisch_NLS_PLS → tf5-pls.
 * Weitere Abweichungen: VEL Kind „20 ml/kg bei Schock/CPR“ (SAA 10 ml/kg), Blähbeatmung 20–30 mbar (BPR ca. 30 cmH₂O).
 * Abweichungen im Kompendium (App lehrt SAA): VEL Kind 20 bzw. 10–20 ml/kg (SAA ≤ 12 J. 10 ml/kg); Hypothermie 30–35 °C
 * „Epinephrin alle 6–10 statt 3–5 min“ (BPR: doppeltes Intervall, SAA alle 4 min → ca. 8 min); „mind. 20 ml nachspülen“
 * (SAA: mit VEL nachspülen, ohne Menge); MAP ≥ 65–70 mmHg nach ROSC (BPR nur RRsys > 100); CPR 60–90 min nach Lyse (Lehrbuch/ERC).
 * Lückenprüfung 10.12.2026 gegen Sources/Themenfelder/Themenfeld_5_Reanimation & Postreanimationsbehandlung (ERC & SAABPR).pdf
 * (20 PDF-S.: Block 1 ALS S. 4–5, Block 2 4 Hs/HITS + Medikamente S. 6–7, Block 3 PLS S. 8–9, Block 4 NLS S. 10–12,
 * Block 5 Post-ROSC S. 13–14, Antworten S. 15–20). Fast alles war schon über A3 enthalten; ergänzt: Rhythmus-Fallen unter CPR
 * (tf5-als), PAT/Gewichtsformel/Apnoe-Formen/Transition (tf5-pls), PCAS-Säulen (tf5-rosc); +13 Quizfragen, +7 Karten.
 * Weitere Kompendium-Abweichungen (App lehrt SAA/BPR): Defibrillation „150–200 J, bis 360 J“ (SAA: Herstellerangabe);
 * „Calcium + Bicarbonat 8,4 % bereithalten“ (keine SAA); i.o. Kind „nach 60 s“ (BPR PLS: 2 Versuche in ≤ 5 min);
 * NLS „bevorzugt Nabelvenenkatheter“ (BPR: i.o. primär, NVK nur Ausgebildete); „Frühgeborene < 32 SSW nicht abtrocknen“
 * (BPR: jedes Frühgeborene < 37 + 0); Abnabeln „ca. 4–5 cm“ (BPR 15–20 cm, 2 Klemmen 5 cm Abstand); Post-ROSC-Sedierung
 * „Midazolam 0,1 mg/kgKG bis 10 mg“ (BPR: Notarzt; SAA Midazolam nur Krampfanfall / Analgosedierung mit Esketamin). */
window.ET_LERN.quellen.TF5 = 'Themenfeld-5-Kompendium (Sources/Themenfelder)';
window.ET_LERN.quellen.A3 = 'Kompendium Themenbloecke A3 Reanimation (Sources/Themenbloecke)';
window.ET_LERN.themen.push(
  {
    sub: 'tf5-als', stand: '21.11.2026',
    kurz: 'Beim Kreislaufstillstand des Erwachsenen entscheiden **hochwertige Thoraxkompressionen mit minimalen Pausen**, die **schnellstmögliche Defibrillation** und die **Therapie der reversiblen Ursachen**. Gearbeitet wird in 2-Minuten-Zyklen nach BPR Reanimation Erwachsene – ALS.',
    abschnitte: [
      { t: 'Ablauf in 2-Minuten-Zyklen (BPR ALS)', p: [
        'Start der Herzdruckmassage, wenn: **keine Reaktion** und **keine (normale) Atmung**; Defi einschalten, Elektroden kleben, Feedback-System nutzen',
        '**1. Rhythmusanalyse:** VF / pVT → Defibrillation; Asystolie / PEA / auswurffähiger Rhythmus → keine Defibrillation, Defi entladen',
        'Zyklus 1: Beatmung starten, Kapnographie, EGA einlegen (ggf. Magensonde)',
        'Zyklus 2: **Zugang** (i.v., sonst i.o.), Medikamente, Infusion; Asystolie / PEA: **Epinephrin so früh wie möglich**',
        'Zyklus 3: Medikamente, Atemweg und Beatmung überprüfen, **4 Hs und HITS** bedenken',
        'bei jeder Analyse ggf. **Positionswechsel** des Drückenden'], q: 'SAA/BPR 2025, PDF-S. 85' },
      { t: 'Thoraxkompression und Beatmung', tab: [['Parameter', 'Vorgabe'],
        ['Frequenz', '100–120/min'], ['Drucktiefe', '5–6 cm, vollständige Entlastung'], ['Verhältnis', '30 : 2 bis zum EGA, danach möglichst ununterbrochen (bei starker Undichtigkeit wieder 30 : 2)'],
        ['Beatmung (orientierend)', 'AF 10/min, AZV 6–8 ml/kgKG, FiO₂ 1,0'], ['Hands-off', 'vor / während der Defibrillation < 10 s, danach sofort weiterdrücken'],
        ['Pulskontrolle', 'nur bei auswurffähigem Rhythmus, < 10 s']], q: 'SAA/BPR 2025, PDF-S. 85–86' },
      { t: 'ERC-Leitlinien 2025: was zusätzlich wichtig ist', p: [
        'Kreislaufstillstand **innerhalb von 5 Sekunden** erkennen; Schock mit Kompressionspause **unter 5 Sekunden**',
        'Schnappatmung, agonale oder langsame mühsame Atmung = Kreislaufstillstand; kurze Krämpfe zu Beginn sind möglich',
        'auf weichem Bett **nicht umlagern**, sondern dort beginnen und tiefer drücken',
        '**refraktäres VF** (nach 3 Schocks): Energie steigern, **Elektrodenposition wechseln** (z. B. anterior-posterior) mit neuem Elektrodensatz; doppelte sequenzielle Defibrillation nicht routinemäßig',
        'supraglottischer Atemweg: **i-gel einem Larynxtubus vorziehen**; mit EGA 10 Beatmungen/min bei durchgehender Kompression, bei Leckage zurück zu 30 : 2',
        'Kapnografie: ETCO₂-Anstieg kann ROSC anzeigen – Kompression aber nicht allein deshalb unterbrechen; niedriges ETCO₂ allein ist kein Abbruchkriterium',
        '**nicht routinemäßig:** Calcium, Natriumbicarbonat, Kortikosteroide; Volumen nur bei Hypovolämie als Ursache',
        'Amiodaron 300 mg nach 3, 150 mg nach 5 Schocks – auch bei intermittierendem VF; Alternative Lidocain 100 / 50 mg (in der App gilt die SAA)'], q: 'GRC/ERC Reanimation 2025 – Leitlinien kompakt, PDF-S. 54–75' },
      { t: 'Defibrillation', p: [
        'Rhythmusanalyse **durch den Anwender**, AED-Modus nur bei Unsicherheit',
        '1. Schock mit der **herstellerspezifischen Energie**, bei fehlendem Erfolg je nach Gerät Steigerung möglich',
        'Defi unter laufender Kompression laden, Warnung an alle, Schock, **sofort weiterdrücken**',
        'Klebeelektroden rechts-pectoral-apical oder anterior-posterior; Brustkorb sauber, trocken, haarfrei',
        'Sicherheitsabstand zu sauerstoffführenden Geräten'], q: 'SAA/BPR 2025, PDF-S. 33, 86' },
      { t: 'Medikamente bei der Reanimation', tab: [['Medikament', 'Wann', 'Dosis (Erwachsene)'],
        ['Epinephrin', 'VF / pVT: nach der 3. Defibrillation; Asystolie / PEA: so früh wie möglich', '1 mg i.v. / i.o., dann alle 4 min'],
        ['Amiodaron', 'refraktäres VF / pVT: nach der 3. Defibrillation', '300 mg, nach der 5. Defibrillation 150 mg'],
        ['Lidocain (Alternative)', 'statt Amiodaron, nicht zusätzlich', '100 mg nach dem 3., 50 mg nach dem 5. Schock']], q: 'SAA/BPR 2025, PDF-S. 44, 49, 59, 85' },
      { t: 'Atemweg, Zugang, Kapnographie', p: [
        'initial meist **Beutel-Masken-Beatmung**, **EGA** möglichst zeitnah (initial nur ohne Verzögerung)',
        '**i.o.-Zugang**, wenn der i.v.-Zugang nach **zwei Versuchen** nicht gelingt oder ohne Erfolgsaussicht ist',
        'Kapnographie: Tubuslage bestätigen, **etCO₂ > 15 mmHg** als Ziel der HDM, plötzlicher Anstieg → an **ROSC** denken',
        'maschinelle Beatmung in der Regel erst nach ROSC (Ausnahme nach Intubation durch NA: FiO₂ 1,0, AF 10, AZV 6–8 ml/kg, Pmax 60 mbar)'], q: 'SAA/BPR 2025, PDF-S. 86' },
      { t: 'Reversible Ursachen und besondere Situationen', p: [
        '**4 Hs:** Hypoxie, Hypovolämie, Hypo-/Hyperkaliämie, Hypothermie · **HITS:** Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax',
        '**Hypothermie < 30 °C:** keine Medikamente, max. 3 Defibrillationen; 30/32–35 °C Medikamente im doppelten Intervall (Lehrbuch)',
        '**Trauma:** Ursachen sofort behandeln – Blutung stoppen, Volumen, Atemweg, bilaterale Entlastungspunktion bei Spannungspneu',
        '**Schwangere:** Uterus nach links verlagern / Linksseitenlage, frühe Intubation, frühzeitige Notsectio in geeigneter Klinik',
        '**Ertrinken:** 5 initiale Beatmungen, frühe Intubation, an HWS denken',
        '**Abbruch / Unterlassen:** Entscheidung des Arztes; Aspekte z.B. > 20 min Asystolie trotz suffizienter Maßnahmen, keine reversible Ursache, Patientenverfügung, sichere Todeszeichen'], q: 'SAA/BPR 2025, PDF-S. 86; Prüfungswissen Kap. 9, PDF-S. 274–278' },
      { t: 'Pathophysiologie: Ischämie, 3-Phasen-Modell, Perfusionsdruck', p: [
        'Hirndurchblutung stoppt nach **4–10 s**; irreversible ZNS-Schäden ab **3–5 min**; ohne CPR sinkt die Überlebenschance um **ca. 10 % pro Minute**',
        'Ischämie: anaerobe Glykolyse (**2 statt 36 ATP**) → ATP nach 2–4 min erschöpft → Na⁺/K⁺-ATPase fällt aus (Zellödem), **Calcium Overload** → Zelltod; nach ROSC Reperfusionsschaden (Sauerstoffradikale, No-Reflow)',
        '**3-Phasen-Modell:** elektrisch (0–4 min, Defibrillation am erfolgreichsten) · zirkulatorisch (4–10 min, HDM baut zuerst Perfusion auf) · metabolisch (> 10 min, Übergang in PEA / Asystolie)',
        '**Koronarer Perfusionsdruck (CPP)** = diastolischer Aortendruck − diastolischer Druck im rechten Vorhof; das Myokard wird nur in der **Entlastungsphase** durchblutet; für ROSC nötig: **≥ 15–20 mmHg**',
        'jede Pause lässt den CPP in **1–2 s** auf null fallen, der Wiederaufbau braucht **10–15 Kompressionen** → Hands-off < 10 s, Defi unter laufender HDM vorladen',
        '**Hyperventilation** erhöht den intrathorakalen Druck → venöser Rückstrom und CPP sinken; mit EGA deshalb genau 10 Beatmungen/min'], q: 'Kompendium A3 Reanimation 01, PDF-S. 1–2, 9' },
      { t: '4 Hs und HITS: Hinweise und Kausaltherapie', tab: [['Ursache', 'typische Hinweise', 'präklinische Therapie'],
        ['Hypoxie', 'Atemwegsverlegung, Aspiration, Ertrinken, schweres Asthma', 'Atemweg (Absaugen, EGA), FiO₂ 1,0, suffiziente Beatmung'],
        ['Hypovolämie', 'Trauma, GI-Blutung, BAA-Ruptur, Anaphylaxie', 'Blutstillung, VEL-Bolus i.v. / i.o. (SAA: > 12 J. 500–1.000 ml, ≤ 12 J. 10 ml/kgKG)'],
        ['Hypo-/Hyperkaliämie, metabolisch', 'Dialyse / Shunt, Nierenversagen, spitze T-Wellen, breiter QRS; Hypoglykämie', 'BZ messen und korrigieren; Calcium und Natriumbicarbonat durch den NA'],
        ['Hypothermie', 'KKT < 35 °C, Lawine, Ertrinken, Osborn-Wellen', 'KKT messen, Puls bis 60 s tasten; < 30 °C keine Medikamente, max. 3 Schocks; 30–35 °C doppeltes Intervall (BPR Hypothermie)'],
        ['Herzbeuteltamponade', 'Thoraxtrauma, Aortendissektion Typ A, Halsvenenstau', 'Perikardpunktion durch NA, Zentrum'],
        ['Intoxikation', 'Opioide, Betablocker, Trizyklika, Lokalanästhetika, CO', 'Antidote (z. B. Naloxon), FiO₂ 1,0'],
        ['Thromboembolie', 'LAE: Dyspnoe, OP / Immobilisation, PEA, niedriges etCO₂ · STEMI', 'LAE: Lyse durch NA, danach CPR 60–90 min fortführen (Lehrbuch / ERC) · ACS: PCI'],
        ['Spannungspneumothorax', 'Trauma, Beatmung; einseitig kein Atemgeräusch, hypersonor, hoher Beatmungsdruck', 'Entlastungspunktion 2. ICR Medioclavicularlinie oder 4. ICR vordere Axillarlinie, Kanüle > 8 cm']], q: 'Kompendium A3 Reanimation 01, PDF-S. 2; SAA/BPR 2025, PDF-S. 32, 71, 136' },
      { t: 'Stillstandsrhythmen und Fallstricke', p: [
        '**schockbar:** Kammerflimmern (chaotisch, keine P / QRS / T) und pulslose VT (regelmäßig breit) → Defibrillation, sofort 2 min CPR ohne Pulskontrolle',
        '**nicht schockbar:** Asystolie (Nulllinie) und PEA (geordnete Komplexe ohne Puls) → Defi entladen, CPR, Epinephrin so früh wie möglich, 4 Hs / HITS',
        '**unklare Nulllinie:** Elektroden / Kabel prüfen, Ableitung wechseln, Amplitude erhöhen – **nie blind schocken**; bleibt es unklar → wie **Asystolie** behandeln',
        '**VT mit Puls:** keine asynchrone Defibrillation (R-auf-T → VF), sondern BPR instabile Tachykardie (synchronisierte Kardioversion)',
        '**Pseudo-PEA:** im Ultraschall (NA) noch Restkontraktion, z. B. bei Hypovolämie oder Tamponade → Ursachen konsequent behandeln',
        '**konvulsive Synkope:** kurzes Zucken zu Beginn eines Stillstands ist möglich → danach sofort Atmung prüfen, ggf. CPR'], q: 'Kompendium A3 Reanimation 01, PDF-S. 2–3' },
      { t: 'Kapnographie unter CPR: 4 Funktionen', p: [
        '1. **Atemwegslage:** rechteckiges Signal bestätigt EGA / Tubus und überwacht ihn dauerhaft',
        '2. **HDM-Qualität:** etCO₂ folgt dem Herzzeitvolumen; Ziel **> 15 mmHg** (Lehrbuch teils > 10 mmHg) – bei Abfall Kompression verbessern, Helfer wechseln',
        '3. **ROSC-Hinweis:** plötzlicher Sprung (z. B. auf 30–40 mmHg) → Zyklus zu Ende drücken, dann Rhythmus- und Pulskontrolle (< 10 s)',
        '4. **Prognose:** < 10 mmHg nach 20 min hochwertiger CPR spricht für ein schlechtes Outcome – allein aber kein Abbruchkriterium (ERC 2025)',
        'abrupter Abfall auf **0–4 mmHg** → Atemweg prüfen nach **DOPES** (Dislokation, Obstruktion, Pneumothorax, Equipment, Stomach) – Lehrbuch'], q: 'Kompendium A3 Reanimation 01, PDF-S. 3, 10; SAA/BPR 2025, PDF-S. 86' },
      { t: 'Taktik und Recht beim Kreislaufstillstand', p: [
        'jeder Kreislaufstillstand ist eine **Notarztindikation**; bis zum Eintreffen führt der NotSan den BPR ALS und die freigegebenen SAA durch (Defibrillation, EGA, i.v. / i.o., Epinephrin, Amiodaron / Lidocain, VEL, Thoraxentlastung)',
        'Grundlage: SAA des ÄLRD (**§ 4 Abs. 2 Nr. 2c NotSanG**); fehlt eine Freigabe, greift **§ 2a NotSanG** (erlernt und sicher beherrscht, Lebensgefahr / wesentliche Folgeschäden, kein Arzt rechtzeitig verfügbar)',
        'Fremdanamnese parallel zur CPR: Thoraxschmerz → ACS, Dyspnoe nach OP / Immobilisation → LAE, Dialyse → Hyperkaliämie, leere Blister → Intoxikation, Patientenverfügung?',
        '**Stay and Play** bis zum stabilen ROSC – manuelle CPR im fahrenden RTW ist schlecht',
        'Transport unter CPR (möglichst mit mechanischer Reanimationshilfe) nur in Sonderfällen: therapierefraktäres VF zur PCI, schwere Hypothermie zur ECLS, laufende CPR nach Lyse',
        'Medikamente als Bolus unter laufender Infusion geben und **mit VEL nachspülen** (SAA Amiodaron; Kompendium: mind. 20 ml)'], q: 'Kompendium A3 Reanimation 01, PDF-S. 2, 5, 10, 13; SAA/BPR 2025, PDF-S. 44, 85' },
      { t: 'Abweichende Angaben im Kompendium A3', tab: [['Punkt', 'SAA/BPR 2025 (gilt)', 'Kompendium / Lehrbuch'],
        ['VEL beim Kind', '≤ 12 J. 10 ml/kgKG (Wdh. möglich)', '20 ml/kgKG bzw. 10–20 ml/kgKG'],
        ['Epinephrin-Intervall', 'alle 4 min (jeder 2. Zyklus)', 'Lehrbuch: alle 3–5 min'],
        ['Hypothermie 30–35 °C', 'doppeltes Intervall (ca. alle 8 min)', 'alle 6–10 min statt 3–5 min'],
        ['etCO₂ unter CPR', '> 15 mmHg', 'Lehrbuch: > 10 mmHg'],
        ['Nachspülen', 'mit VEL nachspülen (keine Mengenangabe)', 'mind. 20 ml VEL'],
        ['CPR nach Lyse', 'keine SAA-Vorgabe (Lyse durch NA)', '60–90 min weiter reanimieren (ERC)']], q: 'SAA/BPR 2025, PDF-S. 44, 49, 71, 86, 136; Kompendium A3 Reanimation 01–02' },
      { t: 'Rhythmus-Fallen unter CPR (Kompendium Themenfeld 5)', p: [
        '**Feines Kammerflimmern oder Asystolie?** Feinflimmern kann wie eine Nulllinie aussehen. Kein Schock „auf Verdacht“: Verstärkung (Gain) erhöhen, Elektroden/Kabel prüfen, zweite Ableitung – im Zweifel ohne Schock weiter drücken.',
        '**CPR-Artefakte** täuschen Kammerflimmern vor – den Rhythmus nur in der kurzen Analysepause beurteilen.',
        '**pVT oder VT mit Puls?** Ist ein Puls tastbar, gilt nicht der BPR ALS, sondern die SAA Kardioversion (nur bewusstlos und instabil, **synchronisiert**). Ein unsynchronisierter Schock in eine VT mit Puls kann Kammerflimmern auslösen.',
        '**PEA:** geordneter Rhythmus ohne Puls – das EKG beweist keinen Kreislauf. Ursache meist extrakardial (Hypovolämie, Spannungspneu, LAE, Tamponade) → 4 Hs und HITS aktiv abarbeiten.',
        '**Choreographie:** ca. 1:30 Medikament vorbereiten, 1:45 Defi unter laufender CPR vorladen, 2:00 kurze Analyse und ggf. Schock, sofort weiterdrücken und Helfer am Thorax wechseln; Medikament direkt nach Wiederbeginn der Kompression, mit VEL nachspülen.'
      ], q: 'Themenfeld-5-Kompendium, PDF-S. 4–5, 7; SAA/BPR 2025, PDF-S. 33–34, 85–86' }
    ],
    merke: [
      'Allein die **zentrale Pulslosigkeit** (bzw. keine normale Atmung) entscheidet über den Beginn – das EKG zeigt nur die Elektrik, nicht den Auswurf.',
      'Bei VF Epinephrin **nach dem 3. Schock**, bei Asystolie / PEA **so früh wie möglich** – danach jeweils alle 4 min.',
      'Amiodaron **oder** Lidocain – nie beides.',
      'Hands-off rund um die Defibrillation **unter 10 Sekunden**, nach dem Schock sofort weiterdrücken.',
      'Teamleiter achtet auf Zeit, 2-Minuten-Zyklen und Aufgabenverteilung (CRM).',
      'Der koronare Perfusionsdruck entsteht nur durch ununterbrochene HDM – jede Pause kostet 10–15 Kompressionen Wiederaufbau.',
      'Unklare Nulllinie wie **Asystolie** behandeln – nie blind schocken.',
      'etCO₂-Sprung: Zyklus zu Ende drücken, dann Rhythmus und Puls (< 10 s) prüfen.'
    ],
    fallen: [
      'Adrenalin schon vor dem 1. Schock bei VF – falsch: erst nach dem 3. Schock.',
      'Nach dem Schock erst Puls tasten – falsch: sofort 2 Minuten weiterdrücken, Puls nur bei auswurffähigem Rhythmus.',
      'Asystolie defibrillieren – falsch: nur VF und pulslose VT sind schockbar.',
      '„Das Alter allein“ als Abbruchgrund – falsch: es zählen Aussichtslosigkeit, Patientenwille, Todeszeichen.',
      'Beim etCO₂-Sprung sofort aufhören zu drücken – falsch: Zyklus beenden, dann reguläre Rhythmus- und Pulskontrolle.',
      'VT mit Puls asynchron defibrillieren – falsch: R-auf-T-Gefahr, synchronisierte Kardioversion nach BPR instabile Tachykardie.',
      'Amiodaron trotz Jod-Allergie – falsch: SAA-Kontraindikation, stattdessen Lidocain 100 mg.',
      'Unter CPR schnell beatmen – falsch: Hyperventilation senkt Rückstrom und CPP; mit EGA genau 10/min.',
      'Eine Nulllinie „sicherheitshalber“ defibrillieren – erst Gain, Elektroden und zweite Ableitung prüfen; Asystolie wird nicht geschockt.'
    ],
    abw: [
      { gilt: 'SAA Manuelle Defibrillation: **gerätespezifische Energie laut Herstellerangabe**.', lb: 'Defibrillation „150–200 J, Steigerung bis 360 J“' },
      { gilt: 'Für Calcium und Natriumbicarbonat gibt es **keine SAA**: Das ist Notarzt-Therapie.', lb: 'Bei Hyperkaliämie unter CPR „Calcium und Natriumbicarbonat 8,4 % bereithalten“' }
    ],
    links: [['algo', 'als'], ['mega', 'vf'], ['mega', 'asys'], ['mega', 'pea'], ['med', 'adre'], ['med', 'amiodaron'], ['med', 'lidocain'], ['ekg', 'shock'], ['fall', 'hypothermie'], ['fall', 'spannungspneu'], ['fall', 'lae']],
    quellen: ['SAA/BPR 2025, PDF-S. 33, 44, 49, 59, 85–86', 'Prüfungswissen Kap. 9, PDF-S. 272–279', 'Kompendium Themenbloecke A3 Reanimation 01 + 02']
  },
  {
    sub: 'tf5-pls', stand: '21.11.2026',
    kurz: 'Kinder haben meist einen **hypoxischen** Kreislaufstillstand: Deshalb beginnt die Kinderreanimation mit **5 Beatmungen** und läuft **15 : 2**. Neugeborene direkt nach der Geburt werden nach eigenen Pfaden versorgt (Erstversorgung, **NLS** mit **3 : 1**).',
    abschnitte: [
      { t: 'PLS – Kinder (0–18 Jahre, außer Neugeborene bei Geburt)', p: [
        'Atemwege öffnen, **5 initiale Beatmungen** mit FiO₂ 1,0; keine Lebenszeichen → Thoraxkompressionen',
        '**15 : 2**, 100–120/min, Tiefe **mind. 1/3 des Thoraxdurchmessers**; mit EGA ggf. kontinuierlich',
        'CPR auch bei **hypoxie-/ischämiebedingter Bradykardie < 60/min** bei Säuglingen und Kleinkindern, selbst wenn Puls tastbar',
        'Jugendliche mit entsprechender Größe / Gewicht: Erwachsenen-BPR möglich'], q: 'SAA/BPR 2025, PDF-S. 87–88' },
      { t: 'Kompressionstechnik nach Alter', tab: [['Alter', 'Technik', 'Tiefe'],
        ['Säugling (< 1 Jahr)', 'thoraxumfassende 2-Daumen-Technik', 'mind. 1/3 Thoraxdurchmesser'],
        ['Kind (ab 1 Jahr)', '1-Handballen-Technik', 'mind. 1/3 Thoraxdurchmesser'],
        ['Jugendliche', '2-Hand-Technik', 'ca. 5 cm, max. 6 cm']], q: 'SAA/BPR 2025, PDF-S. 88' },
      { t: 'Defibrillation, Medikamente, Zugang (PLS)', tab: [['Maßnahme', 'Vorgabe'],
        ['Defibrillation', '4 J/kgKG biphasisch; refraktär (> 6 Schocks) schrittweise bis max. 8 J/kgKG'],
        ['Epinephrin', '0,01 mg/kgKG i.v. / i.o.; Asystolie / PEA so früh wie möglich nach Zugang'],
        ['Amiodaron', '5 mg/kgKG (max. 300 mg) nach dem 3., 5 mg/kgKG (max. 150 mg) nach dem 5. Schock; nicht < 3 Jahre'],
        ['Lidocain (Alternative)', '1 mg/kgKG nach dem 3., 0,5 mg/kgKG nach dem 5. Schock'],
        ['i.o.-Zugang', 'wenn i.v. nach zwei Versuchen in höchstens 5 min nicht möglich'],
        ['AF nach Intubation', 'Säugling 25 · 1–8 J. 20 · 8–12 J. 15 · > 12 J. 10 /min']], q: 'SAA/BPR 2025, PDF-S. 44, 49, 59, 87–88' },
      { t: 'Erstversorgung Neugeborener', p: [
        'Abtrocknen (Käseschmiere belassen), **Wärme**: Raum / RTW auf 25 °C, Ziel 36,5–37,5 °C; Uhrzeit und Ort notieren',
        'Schnappatmung, schwacher Tonus oder **HF < 100/min**? → taktile Stimulation, sofort abnabeln, ggf. BPR Reanimation Neugeborene',
        'sonst bis zu **60 s** abwarten, dann abnabeln (2 Klemmen, 15–20 cm vom Nabel), APGAR nach 1, 5, 10 min',
        '**kein routinemäßiges Absaugen** bei Mekonium; wenn nötig großlumig (12/14/16 Ch), max. 0,2 bar, Mund vor Nase'], q: 'SAA/BPR 2025, PDF-S. 89–90' },
      { t: 'NLS – Reanimation Neugeborener', tab: [['Schritt', 'Vorgabe'],
        ['Beatmung', '5 Atemhübe à 2–3 s mit ca. 30 cmH₂O, **Raumluft**; danach AF 30/min'],
        ['Beurteilung', 'Tonus, Atmung, Herzfrequenz alle 30 s; SpO₂ an der **rechten Hand** (präduktal)'],
        ['Thoraxkompression', 'bei HF < 60/min oder keine Lebenszeichen: **3 : 1**, 120/min, 1/3 Thorax, 2-Daumen-Technik, dann FiO₂ 1,0'],
        ['Zugang / Medikament', '**i.o. als primärer Zugang**; Epinephrin 0,01 mg/kgKG, Wdh. 0,01–0,03 mg/kgKG alle 4 min'],
        ['präduktale SpO₂', '2 min 60 % · 3 min 70 % · 4 min 80 % · 5 min 85 % · 10 min 90 %']], q: 'SAA/BPR 2025, PDF-S. 89, 91–92' },
      { t: 'Warum Kinder anders sind', p: [
        'Kreislaufstillstand beim Kind zu **> 80–90 % respiratorisch / asphyktisch**, VF nur < 10–15 %',
        'geringe funktionelle Residualkapazität bei **doppeltem O₂-Bedarf** (6–8 ml/kg/min); HZV hängt stark von der **Herzfrequenz** ab → Hypoxie → Bradykardie → PEA / Asystolie',
        'Neugeborenes: Lunge mit Fruchtwasser gefüllt – erst die **Belüftung** senkt den Lungengefäßwiderstand und schließt die fetalen Shunts → Beatmung ist die Kausaltherapie',
        'nur 5–10 % der Neugeborenen brauchen Hilfe, 0,03–0,12 % Thoraxkompressionen',
        'reife Neugeborene mit **Raumluft**: 100 % O₂ fördert Radikale, verzögert die Spontanatmung und erhöht die Mortalität'], q: 'Kompendium A3 Reanimation Pädiatrie, PDF-S. 1, 7' },
      { t: 'PLS im Detail: Beatmung, Zugang, Medikamente', p: [
        '5 Initialbeatmungen mit **ca. 1 s** Inspirationszeit und **FiO₂ 1,0**, AZV **6–8 ml/kg ideales KG**; Beutel-Maske primär (ggf. 2-Helfer-Technik), i-gel erwägen',
        'Kopf: Säugling Neutralposition, Kleinkind leichte Reklination; Pulskontrolle (A. brachialis) max. 10 s – im Zweifel starten',
        'i.o. (proximale Tibia), wenn i.v. nach **2 Versuchen in höchstens 5 min** nicht gelingt; nach jeder Gabe nachspülen',
        'Defibrillation **4 J/kgKG ab dem 1. Schock** (z. B. 11 kg → 44 J, nächste Gerätestufe), Kinder-Pads beim Kleinkind anterior-posterior',
        '**Amiodaron nicht unter 3 Jahren** (Benzylalkohol) → **Lidocain 1 mg/kgKG** nach dem 3., **0,5 mg/kgKG** nach dem 5. Schock (keine Altersgrenze)',
        'Epinephrin 1 mg auf 10 ml (0,1 mg/ml) → **0,1 ml/kg** = 0,01 mg/kg; VEL **10 ml/kgKG** (Wdh. möglich)',
        '4 Hs inkl. **Hypoglykämie**: BZ messen, besonders nach Brechdurchfall'], q: 'SAA/BPR 2025, PDF-S. 22, 44, 49, 59, 71, 87–88; Kompendium A3 Reanimation Pädiatrie, PDF-S. 2, 8–9' },
      { t: 'Frühgeborene, Mimics, Abbruch, SIDS', p: [
        '**Frühgeborene (< 37+0 SSW): nicht abtrocknen**, direkt in Wärmefolie (silberne Seite zum Kind), Kopf bedecken, RTW **> 25 °C**',
        'APGAR bei Frühgeborenen nicht anwenden (Kompendium); APGAR 7–10 normal, 4–6 mäßige, 0–3 schwere Depression',
        'Mimics beim Säugling: BRUE, Hypoglykämie, Hypothermie (Puls bis 60 s), postiktaler Zustand',
        'Hämatome bei unklarem Stillstand → an **Misshandlung** denken, genau dokumentieren, vertraulich an den Klinikarzt',
        'Neugeborenes einer opioidabhängigen Mutter: beatmen, kein Naloxon (Entzug, Krampfanfall – Lehrbuch)',
        'Abbruch / Unterlassen entscheidet **ausschließlich der Arzt** (Zeitangaben im Kompendium: 10 min ohne HF beim Neugeborenen, > 30 min normotherme Asystolie beim Kind – Lehrbuch)',
        'V. a. **SIDS**: ohne sichere Todeszeichen sofort reanimieren; mit sicheren Zeichen nichts verändern, NA, Polizei, PSNV für die Eltern',
        'bei jeder Kinderreanimation NA (Baby-NA); nach ROSC Kinderklinik mit PICU / Perinatalzentrum, in der Übergabe zuerst das Gewicht nennen'], q: 'SAA/BPR 2025, PDF-S. 89–90; Kompendium A3 Reanimation Pädiatrie, PDF-S. 1–3, 7–10' },
      { t: 'Abweichende Angaben im Kompendium A3 (Kinder)', tab: [['Punkt', 'SAA/BPR 2025 (gilt)', 'Kompendium / Lehrbuch'],
        ['VEL bei Schock / CPR', '≤ 12 J. 10 ml/kgKG, Wdh. möglich', '20 ml/kgKG als Bolus'],
        ['Blähbeatmung Neugeborenes', 'ca. 30 cmH₂O', '20–30 mbar'],
        ['1. Schock beim Kind', '4 J/kgKG', 'AHA / ältere Lehrbücher: 2 J/kg'],
        ['Beginn PLS', '5 Initialbeatmungen', 'AHA: C-A-B (erst Kompressionen)'],
        ['Epinephrin-Intervall', 'alle 4 min', 'ältere Lehrbücher: 3–5 min'],
        ['Hypoglykämie Neugeborenes', 'keine BPR-Grenze', 'Kompendium: therapiepflichtig < 40 mg/dl']], q: 'SAA/BPR 2025, PDF-S. 49, 71, 87–92; Kompendium A3 Reanimation Pädiatrie' },
      { t: 'Kind und Neugeborenes: Einschätzung und Physiologie (Kompendium Themenfeld 5)', p: [
        '**Pädiatrisches Beurteilungsdreieck (PAT)** – in Sekunden, ohne das Kind anzufassen: **Aussehen** (TICLS: Tonus, Interaktion, Tröstbarkeit, Blick, Sprechen/Schreien), **Atemarbeit** (Einziehungen, Stridor, Stöhnen, Nasenflügeln), **Hautdurchblutung** (Blässe, Marmorierung, Zyanose).',
        '**Gewicht schätzen:** Notfalllineal/-band oder Faustformel (ca. 1–10 J.) **(Alter + 4) × 2 kg**. Dosis laut vorlesen und gegenprüfen (Closed Loop).',
        'Das Schlagvolumen des Kindes ist fast fix: **das Herzzeitvolumen hängt an der Frequenz**. Darum ist eine Bradykardie < 60/min mit schlechter Perfusion schon eine CPR-Indikation (BPR PLS).',
        '**Primäre vs. sekundäre Apnoe** (Neugeborenes): In der primären Apnoe helfen Stimulation und freie Atemwege oft. Nach Schnappatmung folgt die sekundäre Apnoe mit Bradykardie und RR-Abfall – dann hilft **nur Beatmung**.',
        '**Transition:** Mit den ersten Atemzügen sinkt der Lungengefäßwiderstand, Foramen ovale und Ductus arteriosus schließen funktionell. Fast jede Bradykardie des Neugeborenen ist hypoxisch → **erst die Lunge belüften**.'
      ], q: 'Themenfeld-5-Kompendium, PDF-S. 8–10; SAA/BPR 2025, PDF-S. 87–92; Gewichtsformel: Grundlagenwissen (nicht in deinen Quellen)' }
    ],
    merke: [
      'Kind: **5 Beatmungen zuerst**, dann 15 : 2 – Neugeborenes: 5 Blähbeatmungen, dann 3 : 1.',
      'Defibrillation beim Kind **4 J/kgKG**, Epinephrin **0,01 mg/kgKG**, Amiodaron **5 mg/kgKG**.',
      'Neugeborene zuerst mit **Raumluft** beatmen; FiO₂ erst bei Kompressionen bzw. schlechter SpO₂ steigern.',
      'Wärmeerhalt ist beim Neugeborenen Therapie: Ziel 36,5–37,5 °C.',
      'Eltern betreuen, frühzeitig Kriseninterventionsteam nachfordern.',
      'Unter 3 Jahren kein Amiodaron (Benzylalkohol) – Lidocain 1 mg/kg nach dem 3., 0,5 mg/kg nach dem 5. Schock.',
      'PLS: Initialbeatmung ca. 1 s mit FiO₂ 1,0 – NLS: 2–3 s mit Raumluft.'
    ],
    fallen: [
      'Kind sofort 30 : 2 ohne Initialbeatmung – falsch: Ursache meist hypoxisch, 5 Beatmungen und 15 : 2.',
      'Bradykardie < 60/min beim Säugling „hat ja noch Puls“ – falsch: mit Hypoxiezeichen Thoraxkompressionen beginnen.',
      'Neugeborenes routinemäßig absaugen oder sofort 100 % O₂ – falsch: verzögert Spontanatmung bzw. Hyperoxie schadet.',
      'SpO₂ am Fuß messen – falsch: präduktal an der rechten Hand.',
      'Kleinkind mit VF: Amiodaron 5 mg/kg – falsch unter 3 Jahren: Lidocain 1 mg/kg.',
      'Frühgeborenes erst gründlich abtrocknen – falsch: nass in Wärmefolie, Kopf bedecken.',
      'Nach 2 Fehlpunktionen weiter i.v. versuchen – falsch: i.o.-Zugang (proximale Tibia).',
      'AHA-Werte (2 J/kg, erst Kompressionen) – falsch: SAA 4 J/kg und 5 Initialbeatmungen.'
    ],
    abw: [
      { gilt: 'BPR PLS: i.o., wenn i.v. nach **zwei Versuchen in höchstens 5 min** nicht möglich oder ohne Erfolgsaussicht.', lb: '„i.o., wenn i.v. nicht binnen 60 s“' },
      { gilt: 'BPR NLS: **i.o. ist der primäre** rettungsdienstliche Zugang; Nabelvenenkatheter nur durch ausgebildetes Personal.', lb: 'NLS „bevorzugt Nabelvenenkatheter“' },
      { gilt: 'BPR Erstversorgung: **jedes Frühgeborene (< 37 + 0)** ohne Abtrocknen in Wärmefolie, Kopf bedecken, Raum > 25 °C.', lb: '„Frühgeborene < 32 SSW nicht abtrocknen“' },
      { gilt: 'BPR: 2 sterile Klemmen mit **5 cm Abstand**, 15–20 cm vom Nabel.', lb: 'Abnabeln „ca. 4–5 cm“' }
    ],
    links: [['algo', 'pls'], ['algo', 'neugeborene'], ['algo', 'nls'], ['mega', 'kind'], ['mega', 'saeugling'], ['med', 'adre'], ['med', 'amiodaron'], ['score', 'apgar'], ['fall', 'geburt'], ['fall', 'geburt2'], ['fall', 'fieberkrampf'], ['med', 'lidocain']],
    quellen: ['SAA/BPR 2025, PDF-S. 87–92', 'Prüfungswissen Kap. 9, PDF-S. 275–277', 'Kompendium Themenbloecke A3 Reanimation Pädiatrie (NLS / PLS)']
  },
  {
    sub: 'tf5-rosc', stand: '21.11.2026',
    kurz: 'Die **Postreanimationsbehandlung beginnt sofort nach ROSC** – schon an der Einsatzstelle – und entscheidet über Überleben und Lebensqualität. Sie folgt dem **ABCDE-Schema** mit festen Zielwerten (BPR Post-ROSC).',
    abschnitte: [
      { t: 'Sofort nach ROSC', p: [
        'spontanes Erwachen? → sonst nach **ABCDE** vorgehen',
        'alles überprüfen: Atemweg noch gesichert? O₂-Flasche ausreichend? Lungen beidseits belüftet? Zugang intakt? Infusion korrekt?',
        'Monitoring komplett: EKG, SpO₂, **Kapnographie**, RR **alle 1–3 min**',
        'bei einsetzender Eigenatmung / Pressen gegen die Beatmung: Sedierung durch NA (Analgosedierung / Relaxierung optimieren)'], q: 'SAA/BPR 2025, PDF-S. 93; Prüfungswissen Kap. 9, PDF-S. 273' },
      { t: 'Zielwerte nach ROSC (ABCDE)', tab: [['', 'Ziel / Maßnahme'],
        ['A – Atemweg', 'Lage und Funktion von EGA / Tubus kontrollieren; endgültige Atemwegssicherung (Intubation) durch NA'],
        ['B – Beatmung', '**Normoventilation**: etCO₂ **35–45 mmHg**; **Normoxämie**: SpO₂ **94–98 %**; Start: AZV 6 ml/kg, PEEP 5 cmH₂O, AF 12/min'],
        ['C – Kreislauf', 'RRsys **> 100 mmHg**, 12-Kanal-EKG (STEMI / OMI?), ggf. an Zielklinik; verlässlicher Zugang, Normovolämie mit Kristalloiden'],
        ['D – Blutzucker', 'BZ bei **jeder** Reanimation messen, **Normoglykämie 70–180 mg/dl** (4–8 mmol/l)'],
        ['E – Temperatur', 'Temperatur messen, Fieber > 38 °C behandeln; Flowchart-Ziel 32–36 °C; Oberkörper 30° hoch (bei RRsys > 100)']], q: 'SAA/BPR 2025, PDF-S. 93–94' },
      { t: 'Warum diese Ziele?', p: [
        '**Hyperventilation** senkt das CO₂ → zerebrale Vasokonstriktion → weniger Hirndurchblutung',
        '**Hyperoxie** (SpO₂ 100 %) fördert reaktive Sauerstoffspezies (Reperfusionsschaden), **Hypoxie** schädigt das Gehirn erneut',
        '**Hypotonie** verschlechtert die Hirn- und Koronarperfusion – deshalb RRsys > 100 und engmaschige Messung',
        '**Hypo- und Hyperglykämie** verschlechtern das neurologische Ergebnis',
        '**Fieber** nach Reanimation ist mit schlechterem Outcome verbunden; keine präklinische aktive Kühltherapie einleiten (Lehrbuch)'], q: 'Prüfungswissen Kap. 9, PDF-S. 273; Quelle sonst: Grundlagenwissen (nicht in deinen Quellen)' },
      { t: 'Ursache und Transportziel', p: [
        '**12-Kanal-EKG** nach ROSC: STEMI / OMI → Herzkatheter, frühzeitig voranmelden und übertragen',
        'reversible Ursachen weiter abklären (4 Hs / HITS)',
        'Transport in eine **geeignete Klinik nach regionalem Zuweisungskonzept** – möglichst Cardiac Arrest Center, längere Fahrt wird dafür in Kauf genommen',
        'eine **neurologische Prognose** ist im Rettungsdienst in der Regel **nicht** möglich'], q: 'SAA/BPR 2025, PDF-S. 93–94; Prüfungswissen Kap. 9, PDF-S. 273–274' },
      { t: 'Postreanimationssyndrom (PCAS)', p: [
        'ROSC ist erst der Beginn: globale Ischämie + Reperfusion mit sauerstoffreichem Blut → **4 Kernkomponenten**',
        '1. **Hirnschädigung:** Ödem, gestörte Autoregulation, No-Reflow, Krampfanfälle, Myoklonien, Koma',
        '2. **myokardiale Dysfunktion:** vorübergehende Pumpschwäche, bessert sich meist in 2–3 Tagen',
        '3. **systemische Ischämie-/Reperfusionsreaktion:** sepsisähnlich mit Vasoplegie, Kapillarleck, Gerinnungs- und Entzündungsaktivierung bis Multiorganversagen',
        '4. **fortbestehende Ursache:** z. B. Koronarverschluss (STEMI / OMI) oder LAE → kausal behandeln',
        '**Verstärker des Sekundärschadens:** Hyperoxie, Hypokapnie (Hyperventilation), Hyperkapnie, Hypotonie, Hyperglykämie, Krampfanfälle, Fieber (zerebraler O₂-Verbrauch **+6–8 % pro °C**, Lehrbuch)'], q: 'Kompendium A3 Reanimation 02, PDF-S. 1, 9' },
      { t: 'Hypotonie nach ROSC und Aufgaben im Team', p: [
        '**kardiogen:** gestaute Halsvenen, feuchte RG → vorsichtig mit Volumen, früh Katecholamine',
        '**Vasoplegie / Volumenmangel:** flache Halsvenen → VEL zur Normovolämie, Noradrenalin durch den NA',
        'RRsys < 100 mmHg: **flach lassen** – 30°-Oberkörperhochlage erst bei RRsys > 100 mmHg',
        'Beatmung nach **normalem** KG berechnen: 80 kg → AZV **480 ml**, PEEP 5, AF 12; FiO₂ zügig auf SpO₂ 94–98 % senken',
        '**NotSan:** Post-ROSC-Checkliste, 12-Kanal-EKG, Monitoring, VEL · **Notarzt:** endotracheale (Um-)Intubation, tiefe Analgosedierung / Relaxierung, Noradrenalin-Perfusor',
        'presst der Patient gegen den Atemweg: **Stay and Stabilize** – erst Sedierung / Intubation durch NA und Kreislauf stabilisieren, dann Transport',
        '**keine eisgekühlten Infusionen** präklinisch: Lungenödem, Re-Arrest, Gerinnungsstörung – ohne neurologischen Nutzen',
        'Voranmeldung (SINNHAFT / ISBAR) mit EKG-Telemetrie bei STEMI / OMI, Ziel Cardiac Arrest Center mit 24/7-Herzkatheter'], q: 'Kompendium A3 Reanimation 02, PDF-S. 2, 4–5, 10–13; SAA/BPR 2025, PDF-S. 93–94' },
      { t: 'Abweichende Angaben in den Quellen', tab: [['Punkt', 'SAA/BPR 2025 (gilt)', 'Lehrbuch (nachrangig)'],
        ['etCO₂ nach ROSC', '35–45 mmHg', 'Prüfungswissen: 35–40 mmHg'],
        ['Temperatur', 'messen, Fieber > 38 °C behandeln; Ziel 32–36 °C', 'Prüfungswissen: KKT 32–36 °C halten, > 37,6 °C vermeiden'],
        ['Beatmung nach ROSC', 'AZV 6 ml/kg normales KG, PEEP 5 cmH₂O, AF 12/min', 'ältere Lehrbücher: AZV 6–8 ml/kg, PEEP 4–8 cmH₂O'],
        ['Blutdruck nach ROSC', 'RRsys > 100 mmHg', 'Kompendium A3 zusätzlich: MAP ≥ 65–70 mmHg (Lehrbuch)']], q: 'SAA/BPR 2025, PDF-S. 93–94; Prüfungswissen Kap. 9, PDF-S. 273' }
    ],
    merke: [
      'Post-ROSC = **ABCDE** mit Zielwerten: etCO₂ 35–45, SpO₂ 94–98, RRsys > 100, BZ 70–180.',
      'Nach ROSC **nicht hyperventilieren** und **nicht 100 % SpO₂** anstreben.',
      'BZ wird **bei jeder Reanimation** gemessen.',
      '12-Kanal-EKG nach ROSC: STEMI / OMI? → PCI-Klinik voranmelden.',
      'Keine neurologische Prognose an der Einsatzstelle.',
      'AZV nach **normalem** Körpergewicht: 6 ml/kg × 80 kg = 480 ml.',
      '30°-Oberkörperhochlage erst bei RRsys > 100 mmHg.'
    ],
    fallen: [
      'Nach ROSC FiO₂ 1,0 und SpO₂ 100 % lassen – falsch: Normoxämie 94–98 %.',
      'Nach ROSC mit hoher Frequenz beatmen – falsch: Normokapnie 35–45 mmHg, AF ca. 12/min.',
      'Den nächstgelegenen Grundversorger anfahren, weil er näher ist – oft falsch: geeignete Klinik / Cardiac Arrest Center nach Zuweisungskonzept.',
      'RR nur einmal messen – falsch: alle 1–3 Minuten, Ziel RRsys > 100 mmHg.',
      'Eisgekühlte Infusionen zur präklinischen Kühlung – falsch: Lungenödem, Re-Arrest, kein neurologischer Nutzen.',
      'Mit pressendem, hypotonem Patienten sofort losfahren – falsch: erst Sedierung / Intubation durch NA und Kreislauf stabilisieren.'
    ],
    abw: [
      { gilt: 'BPR: Nach ROSC optimiert der **Notarzt** (Analgo-)Sedierung und Relaxierung. Die SAA Midazolam sieht Midazolam für den NotSan nur beim Krampfanfall und zur Analgosedierung mit Esketamin vor.', lb: 'Nach ROSC „Midazolam 0,1 mg/kgKG bis max. 10 mg“' }
    ],
    links: [['algo', 'postrosc'], ['algo', 'als'], ['mega', 'vf'], ['med', 'sauerstoff'], ['med', 'vel'], ['med', 'glukose'], ['score', 'gcs'], ['fall', 'stemi'], ['ekg', 'stemi']],
    quellen: ['SAA/BPR 2025, PDF-S. 93–94', 'Prüfungswissen Kap. 9, PDF-S. 273–274', 'Kompendium Themenbloecke A3 Reanimation 02']
  },
  {
    sub: 'tf5-bes', stand: '10.12.2026',
    kurz: 'In besonderen Situationen reicht der Standard-ALS nicht: Beim **traumatischen Stillstand** zuerst die Ursache beheben, bei **Schwangeren** den Uterus nach links verlagern, bei **Hypothermie** Medikamente und Schocks anpassen. Ethik und Recht regeln, wann du reanimierst, wer abbricht und wann der Tod festgestellt wird.',
    abschnitte: [
      { t: 'Traumatischer Kreislaufstillstand (TCA)', p: [
        'Ursachen: **Hypovolämie** (häufigste), Hypoxie, Spannungspneumothorax, Herzbeuteltamponade → leeres oder blockiertes Herz: HDM allein erzeugt keinen Auswurf („No-Flow“)',
        'Vorrang, parallel zur HDM sobald möglich: (1) **kritische Blutung stillen** (Tourniquet, Packing, Beckenschlinge), (2) Atemweg + FiO₂ 1,0, (3) **beidseitige Thoraxentlastung**, (4) Tamponade / Thorakotomie durch NA, (5) VEL',
        'Abgrenzung: Kollaps am Steuer mit sekundärem Unfall (ca. 2,5 % der OHCA) – oft VF / pVT, Kinematik passt nicht → **Standard-ALS**',
        '**4-E-Regel** (ERC) für die Notfallthorakotomie: Expertise, Equipment, Environment, Elapsed time < 10 min seit TCA',
        'Zielklinik: überregionales Traumazentrum'], q: 'Kompendium A3 Reanimation 03, PDF-S. 1–3, 8; SAA/BPR 2025, PDF-S. 32' },
      { t: 'Schwangere ab der 20. SSW', p: [
        'in Rückenlage drückt der Uterus die **V. cava inferior** zu → venöser Rückstrom bricht zusammen, HDM bleibt wirkungslos',
        '**kontinuierliche manuelle Linksverlagerung des Uterus** während der gesamten CPR – die feste Unterlage für die HDM bleibt erhalten',
        'frühe Atemwegssicherung (Aspirationsgefahr); Tubus ca. 1 mm kleiner wegen Schleimhautschwellung (NA)',
        'Defibrillation und Medikamente wie beim Erwachsenen; keine mechanische Reanimationshilfe (Lehrbuch)',
        'kein ROSC nach 4 min → **Notsectio** bis zur 5. Minute anstreben (Lehrbuch / ERC) → früh NA, Klinik mit Geburtshilfe und Neonatologie',
        'bei V. a. LAE: Lyse gegen das Blutungsrisiko einer Notsectio abwägen (NA) – das Leben der Mutter hat Vorrang'], q: 'Kompendium A3 Reanimation 03, PDF-S. 1–3, 8' },
      { t: 'Hypothermie, Ertrinken, Lawine', tab: [['Situation', 'Vorgehen'],
        ['Lebenszeichen', 'Atmung und Puls **bis zu 60 s** prüfen (Vita minima), EKG (Osborn-Wellen); SpO₂ oft nicht messbar; KKT messen'],
        ['Rettung', 'horizontal, Kleidung aufschneiden, Extremitäten nicht bewegen – sonst **Bergungstod** (Afterdrop: kaltes, saures Blut strömt zum Herzen, KKT −1–3 °C, VF)'],
        ['KKT < 30 °C', '**keine Medikamente**, **max. 3 Defibrillationen**, danach Schocks pausieren bis KKT ≥ 30 °C'],
        ['KKT 30–35 °C', 'Defibrillation regulär, Medikamente im **doppelten Intervall** (Epinephrin ca. alle 8 min)'],
        ['KKT < 28 °C, schwierige Bergung', 'intermittierende CPR erlaubt: 5 min CPR im Wechsel mit ≤ 5 min ohne CPR'],
        ['Transport', 'unter mechanischer CPR in ein ECLS- / ECMO-Zentrum – „niemand ist tot, bevor er nicht warm und tot ist“'],
        ['Ertrinken', '**5 initiale Beatmungen** mit FiO₂ 1,0, dann CPR (Ursache Hypoxie)'],
        ['Lawine (ERC)', '≤ 60 min verschüttet: rasch bergen, ALS mit 5 Beatmungen · > 60 min mit freier Atemhöhle: Hypothermie-CPR + ECLS · > 60 min, Atemwege verlegt, Asystolie: Abbruch durch NA möglich']], q: 'SAA/BPR 2025, PDF-S. 135–136; Kompendium A3 Reanimation 03, PDF-S. 3, 9' },
      { t: 'LAE, Anaphylaxie, Asthma, Dialyse', p: [
        '**LAE:** Lyse durch NA unter CPR → CPR danach **60–90 min** fortführen (Lehrbuch / ERC)',
        '**Anaphylaxie:** Epinephrin 1 mg i.v. / i.o. früh (meist nicht schockbar) und VEL rasch (SAA > 12 J. 500–1.000 ml)',
        '**Asthma unter Beatmung:** Überblähung (Auto-PEEP) blockiert den Rückstrom → PEA → Beatmungsschlauch **20–30 s diskonnektieren**, Thorax sanft ausdrücken',
        '**Dialyse:** **kein Zugang am Shunt-Arm**; an Hyperkaliämie denken → Calcium und Natriumbicarbonat durch NA, ggf. Transport unter CPR zur Dialyse'], q: 'Kompendium A3 Reanimation 03, PDF-S. 3, 9; SAA/BPR 2025, PDF-S. 49, 71' },
      { t: 'Verzicht, Abbruch, Todesfeststellung', p: [
        '**Verzicht ohne Notarzt** nur bei sicheren Todeszeichen (Totenflecke, Totenstarre, Fäulnis) oder mit dem Leben unvereinbaren Verletzungen (Dekapitation, Rumpfdurchtrennung, Verkohlung, offenes SHT mit Hirnaustritt)',
        'unsichere Zeichen (Blässe, Kälte, weite Pupillen, fehlender Puls) erlauben **nie** einen Verzicht',
        '**Abbruch** einer begonnenen CPR entscheidet der Arzt, getragen vom Team (z. B. Asystolie > 20 min trotz ALS ohne reversible Ursache, unbeobachtet ohne Laien-CPR)',
        'nach Abbruch **mind. 5 min beobachten** (Lazarus-Phänomen = Auto-ROSC): Asystolie im EKG, kein Puls, Apnoe, keine Herztöne, Areflexie → dann ärztliche Todesfeststellung',
        '**keine Scheinreanimation** („Show Code“) bei sicheren Todeszeichen – Wahrhaftigkeit gegenüber Angehörigen'], q: 'Kompendium A3 Reanimation 03, PDF-S. 2–4, 10' },
      { t: 'Ethik und Recht', p: [
        '4 Prinzipien (Beauchamp & Childress): **Autonomie, Fürsorge, Nicht-Schaden, Gerechtigkeit**',
        '**ETHIK-Schema** (Salomon): **E**rster Eindruck – **T**eam – **H**altung – **I**ndividualität & Wille – **K**ommunikation',
        'Patientenverfügung ist bindend, wenn eindeutig, aktuell und auf die Situation zutreffend – im Einsatz meist nicht sofort prüfbar → **im Zweifel reanimieren**',
        '„Wer A sagt, muss nicht B sagen“: bestätigt sich ein klarer Verzichtswille, darf die begonnene CPR beendet werden',
        'nach Suizidversuch gleicher Anspruch auf Reanimation; Lebensrettung geht vor Spurensicherung, Auffindeort nur so weit nötig verändern',
        'Angehörige einfühlsam begleiten, PSNV / Kriseninterventionsteam nachfordern'], q: 'Kompendium A3 Reanimation 03, PDF-S. 1–2, 4, 10' },
      { t: 'Abweichende Angaben im Kompendium A3', tab: [['Punkt', 'SAA/BPR 2025 (gilt)', 'Kompendium / Lehrbuch'],
        ['Epinephrin bei 30–35 °C', 'doppeltes Intervall (SAA alle 4 min → ca. 8 min)', 'alle 6–10 min'],
        ['CPR nach Lyse', 'keine SAA-Vorgabe (Lyse durch NA)', '60–90 min (ERC)'],
        ['Schwangere: 4-min-Regel, Tubus kleiner, keine mechanische CPR', 'keine SAA-Vorgabe', 'Lehrbuch / ERC'],
        ['Abbruchkriterien (Asystolie > 20 min)', 'keine SAA-Vorgabe, Entscheidung des Arztes', 'Lehrbuch']], q: 'SAA/BPR 2025, PDF-S. 49, 85–86, 135–136; Kompendium A3 Reanimation 03' }
    ],
    merke: [
      'TCA: „Treat first what kills first“ – Blutung, Atemweg, Thoraxentlastung vor reiner HDM.',
      'Schwangere ab der 20. SSW: Uterus während der gesamten CPR manuell nach links verlagern.',
      'KKT < 30 °C: keine Medikamente, max. 3 Schocks; 30–35 °C doppeltes Intervall.',
      'Im Zweifel reanimieren – den Abbruch entscheidet der Arzt, danach 5 min beobachten.',
      'Bei sicheren Todeszeichen keine Scheinreanimation.'
    ],
    fallen: [
      'Beim TCA nur drücken – falsch: leeres oder blockiertes Herz, zuerst die Ursachen beheben.',
      'Hypothermen Patienten aufrichten oder ausziehen – falsch: Bergungstod; horizontal retten, Kleidung aufschneiden.',
      'Erst die Patientenverfügung in Ruhe lesen – falsch: im Zweifel sofort reanimieren, später klären.',
      'EKG-Elektroden direkt nach dem Abbruch entfernen – falsch: 5 min Nachbeobachtung (Lazarus-Phänomen).'
    ],
    links: [['algo', 'als'], ['mega', 'vf'], ['med', 'adre'], ['med', 'vel'], ['fall', 'hypothermie'], ['fall', 'trauma'], ['fall', 'spannungspneu'], ['fall', 'lae'], ['fall', 'anaphylaxie']],
    quellen: ['SAA/BPR 2025, PDF-S. 32, 49, 71, 85–86, 135–136', 'Kompendium Themenbloecke A3 Reanimation 03']
  }
);

window.ET_LERN.fragen.push(
  // ---------- tf5-als ----------
  ['tf5-als', 'Wann beginnst du nach BPR mit der Herzdruckmassage?', ['keine Reaktion', 'keine Atmung oder keine normale Atmung (Schnappatmung)', 'erst nach Ableitung eines EKG', 'erst wenn ein Notarzt vor Ort ist'], [0, 1], 'Schnappatmung ist keine normale Atmung. Das EKG zeigt nur Elektrik, keinen Auswurf.', 'SAA/BPR 2025, PDF-S. 85'],
  ['tf5-als', 'Welche Beatmungswerte nennt der BPR ALS orientierend?', ['AF 10/min', 'AZV 6–8 ml/kgKG', 'FiO₂ 1,0', 'AF 20/min'], [0, 1, 2], 'Maschinelle Beatmung in der Regel erst nach ROSC.', 'SAA/BPR 2025, PDF-S. 85–86'],
  ['tf5-als', 'Was gilt für die Beatmung nach Anlage eines EGA beim Erwachsenen?', ['möglichst ununterbrochene Thoraxkompressionen', 'bei starker Undichtigkeit unter Kompression zurück zu 30 : 2', 'Kompressionen für jede Beatmung immer pausieren', 'Beatmung nur noch alle 2 Minuten'], [0, 1], 'Bis zur Atemwegssicherung 30 : 2.', 'SAA/BPR 2025, PDF-S. 85'],
  ['tf5-als', 'Wie lang darf die Hands-off-Zeit vor und während der Defibrillation (inkl. Analyse) höchstens sein?', ['unter 10 Sekunden', 'unter 30 Sekunden', 'unter 1 Minute', 'beliebig, Hauptsache sicher'], [0], 'Nach dem Schock sofort weiterdrücken.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Wann tastest du während der Reanimation den Puls?', ['nur bei auswurffähigem EKG-Rhythmus', 'höchstens 10 Sekunden', 'nach jedem Schock sofort', 'alle 30 Sekunden'], [0, 1], 'Nach einem Schock wird sofort weitergedrückt.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Welche Energie wählst du für die 1. Defibrillation beim Erwachsenen nach BPR?', ['die herstellerspezifisch angegebene Energie', 'immer 360 J', 'immer 50 J', '4 J/kgKG'], [0], 'Bei fehlendem Erfolg ist je nach Gerät eine Steigerung möglich. 4 J/kg gilt beim Kind.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Wer analysiert den Rhythmus bei der manuellen Defibrillation?', ['der Anwender selbst', 'AED-Modus nur bei Unsicherheit', 'immer der AED-Modus', 'nur der Notarzt'], [0, 1], 'Rhythmusanalyse durch den Anwendenden.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Wann legst du unter Reanimation einen i.o.-Zugang (Erwachsener)?', ['wenn der i.v.-Zugang nach zwei Versuchen nicht gelingt', 'wenn i.v. primär ohne Erfolgsaussicht ist', 'immer als ersten Zugang', 'erst nach 20 Minuten Reanimation'], [0, 1], 'Punktionsort: proximale Tibia medial der Tuberositas.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Welcher etCO₂-Wert gilt unter Reanimation als Ziel für eine effektive Herzdruckmassage?', ['über 15 mmHg', 'über 60 mmHg', 'unter 5 mmHg', 'genau 0 mmHg'], [0], 'Ein plötzlicher Anstieg spricht für ROSC.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Wo klebst du die Defi-Elektroden?', ['rechts-pectoral und apical', 'anterior-posterior', 'auf nassen, behaarten Brustkorb ohne Vorbereitung', 'direkt über einem Herzschrittmacheraggregat'], [0, 1], 'Brustkorb sauber, trocken und haarfrei im Elektrodenbereich.', 'SAA/BPR 2025, PDF-S. 33'],
  ['tf5-als', 'Wie oft wiederholst du Epinephrin während der Reanimation (Erwachsene)?', ['alle 4 Minuten', 'nach jedem Schock', 'alle 10 Minuten', 'nur einmal'], [0], 'VF: ab dem 3. Schock, Asystolie / PEA: so früh wie möglich.', 'SAA/BPR 2025, PDF-S. 49'],
  ['tf5-als', 'Welche Aussagen zur Reanimation bei Hypothermie unter 30 °C stimmen (Lehrbuch)?', ['keine Reanimationsmedikamente', 'höchstens 3 Defibrillationsversuche', 'Transport in eine Klinik mit Wiedererwärmung (z.B. ECMO)', 'Abbruch sobald die Haut kalt ist'], [0, 1, 2], '„Niemand ist tot, bevor er nicht warm und tot ist.“', 'Prüfungswissen Kap. 9, PDF-S. 274'],
  ['tf5-als', 'Traumatischer Kreislaufstillstand: Was steht im Vordergrund?', ['reversible Ursachen sofort behandeln (Blutung, Atemweg)', 'bilaterale Entlastung bei Spannungspneumothorax', 'Volumengabe und schneller Transport bei unstillbarer Blutung', 'nur Thoraxkompressionen ohne Ursachensuche'], [0, 1, 2], 'Hypovolämie ist eine der häufigsten Ursachen beim traumatischen Stillstand.', 'Prüfungswissen Kap. 9, PDF-S. 274–275'],
  ['tf5-als', 'Welche Kriterien bestätigen nach Reanimationsabbruch den Tod (nach 5 min Beobachtung)?', ['fehlender zentraler Puls', 'Asystolie im fortlaufenden EKG', 'fehlende Herztöne', 'weite Pupillen allein'], [0, 1, 2], 'Die Gesamtverantwortung für Abbruch / Unterlassen trägt der Arzt.', 'Prüfungswissen Kap. 9, PDF-S. 277–278'],
  // ---------- tf5-pls ----------
  ['tf5-pls', 'Für wen gilt der BPR Reanimation Kinder – PLS?', ['Kinder von 0–18 Jahren', 'nicht für Neugeborene direkt bei der Geburt', 'große Jugendliche ggf. nach Erwachsenen-BPR', 'nur für Kinder unter 8 Jahren'], [0, 1, 2], 'Neugeborene bei Geburt: BPR Erstversorgung / NLS.', 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Wann ist beim Säugling eine CPR nötig, obwohl noch ein Puls tastbar ist?', ['hypoxie- oder ischämiebedingte Bradykardie < 60/min', 'HF 80/min bei Fieber', 'Sinustachykardie 180/min', 'nie, Puls tastbar heißt keine CPR'], [0], 'Hämodynamisch relevante Bradykardie zählt zum Kreislaufstillstand.', 'SAA/BPR 2025, PDF-S. 87–88'],
  ['tf5-pls', 'Welche Kompressionstechnik nutzt du beim Säugling?', ['thoraxumfassende 2-Daumen-Technik', 'Tiefe mind. 1/3 des Thoraxdurchmessers', '1-Handballen-Technik wie beim Kleinkind', 'Tiefe 5–6 cm wie beim Erwachsenen'], [0, 1], 'Ab 1 Jahr 1-Handballen-Technik, Jugendliche 2-Hand-Technik.', 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Kind mit refraktärem VF nach mehr als 6 Schocks: Was erlaubt der BPR?', ['schrittweise Erhöhung der Energie bis max. 8 J/kgKG', 'sofort 360 J unabhängig vom Gewicht', 'Defibrillation einstellen', 'Energie auf 2 J/kgKG senken'], [0], 'Standard 4 J/kgKG biphasisch.', 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Welche Beatmungsfrequenz nach Intubation gilt beim Kind von 1–8 Jahren?', ['20/min', '10/min', '25/min', '40/min'], [0], 'Säugling 25, 8–12 J. 15, > 12 J. 10/min.', 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Wann legst du beim Kind unter Reanimation einen i.o.-Zugang?', ['wenn i.v. nach zwei Versuchen in höchstens 5 min nicht gelingt', 'wenn i.v. ohne Erfolgsaussicht ist', 'nur nach Rücksprache mit dem Kinderarzt', 'nie bei Kindern unter 6 Jahren'], [0, 1], 'Beim Neugeborenen ist i.o. sogar der primäre Zugang.', 'SAA/BPR 2025, PDF-S. 88, 92'],
  ['tf5-pls', 'Welche zusätzlichen reversiblen Ursachen nennt der PLS-BPR gegenüber ALS?', ['Hypoglykämie', 'Hyperthermie', 'Hypertonie', 'Hyperventilation'], [0, 1], 'Außerdem 4 Hs und HITS wie beim Erwachsenen.', 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Erstversorgung: Wann wird ein Neugeborenes sofort abgenabelt?', ['wenn es nicht atmet oder nicht schreit', 'bei Schnappatmung / schwachem Tonus / HF < 100', 'immer nach genau 60 Sekunden', 'nie vor der Plazentageburt'], [0, 1], 'Sonst bis zu 60 Sekunden abwarten.', 'SAA/BPR 2025, PDF-S. 89–90'],
  ['tf5-pls', 'Welche Zielwerte gelten für die präduktale SpO₂ des Neugeborenen?', ['2 min 60 %', '5 min 85 %', '10 min 90 %', '2 min 95 %'], [0, 1, 2], '3 min 70 %, 4 min 80 %.', 'SAA/BPR 2025, PDF-S. 89'],
  ['tf5-pls', 'Wie werden die 5 initialen Beatmungen beim Neugeborenen durchgeführt?', ['Inspirationszeit 2–3 Sekunden', 'ca. 30 cmH₂O Inspirationsdruck', 'mit Raumluft', 'mit 100 % O₂ und 1 Sekunde'], [0, 1, 2], 'Danach bei Ateminsuffizienz AF 30/min.', 'SAA/BPR 2025, PDF-S. 92'],
  ['tf5-pls', 'NLS: Wie wird Epinephrin dosiert?', ['0,01 mg/kgKG', 'Wiederholung 0,01–0,03 mg/kgKG alle 4 min', 'bei HF < 60/min trotz suffizienter Beatmung und Kompression', '1 mg pauschal'], [0, 1, 2], 'Zugang der Wahl im Rettungsdienst: i.o.', 'SAA/BPR 2025, PDF-S. 92'],
  ['tf5-pls', 'Wie wird bei avitalem Neugeborenen mit befürchteter Trachealverlegung abgesaugt?', ['großlumiger Absaugkatheter (12/14/16 Ch)', 'maximaler Sog 0,2 bar', 'Mund vor Nase', 'routinemäßig bei jedem Mekonium'], [0, 1, 2], 'Routinemäßiges Absaugen wird nicht empfohlen (Bradykardie, Laryngospasmus).', 'SAA/BPR 2025, PDF-S. 90'],
  // ---------- tf5-rosc ----------
  ['tf5-rosc', 'Wann beginnt die Postreanimationsbehandlung?', ['unmittelbar nach ROSC – an der Einsatzstelle', 'erst in der Klinik', 'erst nach 30 Minuten stabilem Kreislauf', 'erst nach Extubation'], [0], 'Ihre Qualität entscheidet über Überleben und Lebensqualität.', 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Welche Beatmungs-Grundeinstellung nennt der BPR nach ROSC?', ['AZV 6 ml/kg normales KG', 'PEEP 5 cmH₂O', 'AF 12/min', 'AF 25/min'], [0, 1, 2], 'Zielparameter stetig kontrollieren und anpassen.', 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Warum soll nach ROSC nicht hyperventiliert werden?', ['niedriges CO₂ verengt die Hirngefäße', 'die Hirndurchblutung sinkt', 'Ziel ist Normokapnie 35–45 mmHg', 'Hyperventilation erhöht den Blutzucker'], [0, 1, 2], 'Kapnographie steuert die Beatmung.', 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Welcher systolische Blutdruck ist nach ROSC das Ziel?', ['über 100 mmHg', 'unter 90 mmHg (permissive Hypotonie)', 'über 180 mmHg', 'egal, solange ein Puls tastbar ist'], [0], 'Messung alle 1–3 Minuten, Normovolämie mit Kristalloiden.', 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Welcher Blutzuckerbereich wird nach Reanimation angestrebt?', ['70–180 mg/dl (4–8 mmol/l)', 'unter 60 mg/dl', 'über 250 mg/dl', '200–300 mg/dl'], [0], 'BZ-Messung bei jeder Reanimation.', 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Was gehört nach ROSC zum „C“ im BPR Post-ROSC?', ['12-Kanal-EKG: STEMI / OMI?', 'verlässlicher i.v.-Zugang', 'Normovolämie mit Kristalloiden herstellen', 'Furosemid zur Nierenprotektion'], [0, 1, 2], 'EKG ggf. an die Zielklinik übertragen.', 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Was gilt nach ROSC für die Temperatur nach BPR?', ['Körpertemperatur messen', 'Fieber über 38 °C behandeln', 'Ziel laut Flowchart 32–36 °C', 'präklinisch sofort auf 28 °C kühlen'], [0, 1, 2], 'Keine präklinische aktive Kühltherapie einleiten (Lehrbuch).', 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Wie lagerst du den Patienten nach ROSC?', ['Oberkörper 30° hoch, wenn RRsys > 100 mmHg', 'Kopftieflage', 'immer flach ohne Ausnahme', 'stabile Seitenlage trotz Tubus'], [0], 'Bei Hypotonie flach.', 'SAA/BPR 2025, PDF-S. 93'],
  ['tf5-rosc', 'Welche Aussagen zum Transportziel nach ROSC stimmen?', ['geeignete Klinik nach regionalem Zuweisungskonzept', 'möglichst Cardiac Arrest Center, auch bei längerer Fahrt', 'bei STEMI / OMI PCI-fähige Klinik voranmelden', 'immer das nächstgelegene Krankenhaus'], [0, 1, 2], 'Spezialisierte Kliniken verbessern das Überleben (Wnent 2012).', 'SAA/BPR 2025, PDF-S. 93–94; Prüfungswissen Kap. 9, PDF-S. 273–274'],
  ['tf5-rosc', 'Was prüfst du direkt nach ROSC an der Ausrüstung?', ['Atemweg noch sicher und richtig platziert?', 'reicht der Sauerstoff in der Flasche?', 'Zugang intakt, Infusion korrekt?', 'Batterie des Blutzuckermessgeräts zuerst'], [0, 1, 2], 'Danach strukturiert nach ABCDE.', 'Prüfungswissen Kap. 9, PDF-S. 273'],
  ['tf5-rosc', 'Patient presst nach ROSC gegen die Beatmung. Was ist sinnvoll?', ['Sedierung / Analgosedierung durch den Notarzt optimieren', 'Lage des Atemwegs kontrollieren', 'ggf. endotracheale (Um-)Intubation durch NA', 'Beatmung beenden'], [0, 1, 2], 'Die endgültige Atemwegssicherung erfolgt meist durch Intubation.', 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Darf der Rettungsdienst nach ROSC eine neurologische Prognose stellen?', ['nein, in der Regel nicht möglich', 'ja, bei weiten Pupillen sicher schlecht', 'ja, nach GCS 3 sicher infaust', 'ja, nach 10 Minuten Bewusstlosigkeit'], [0], 'Prognose erst in der Klinik nach Tagen.', 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Welche Angabe gilt für etCO₂ nach ROSC, wenn Lehrbuch und BPR abweichen?', ['35–45 mmHg (BPR)', '35–40 mmHg ist die verbindliche Vorgabe', 'unter 30 mmHg', 'über 50 mmHg'], [0], 'SAA/BPR 2025 geht vor; Prüfungswissen nennt 35–40 mmHg.', 'SAA/BPR 2025, PDF-S. 93–94'],
  // ---------- Ergänzung 10.12.2026 aus Kompendium A3 (Reanimation 01 + 02) ----------
  ['tf5-als', 'Wie berechnet sich der koronare Perfusionsdruck (CPP) unter CPR?', ['diastolischer Aortendruck minus diastolischer Druck im rechten Vorhof', 'systolischer minus diastolischer Aortendruck', 'mittlerer arterieller Druck minus Hirndruck', 'Herzfrequenz mal Schlagvolumen'], [0], 'Das Myokard wird nur in der Entlastungsphase durchblutet; für ROSC sind ≥ 15–20 mmHg nötig.', 'A3'],
  ['tf5-als', 'Was passiert mit dem koronaren Perfusionsdruck bei einer Kompressionspause?', ['er fällt binnen 1–2 s auf nahezu null', 'danach braucht es 10–15 Kompressionen zum Wiederaufbau', 'er bleibt etwa 30 s stabil', 'er steigt in der Pause an'], [0, 1], 'Deshalb Hands-off < 10 s und Defi unter laufender HDM vorladen.', 'A3'],
  ['tf5-als', 'Welche Phasen hat das 3-Phasen-Modell des Kreislaufstillstands?', ['elektrische Phase (0–4 min)', 'zirkulatorische Phase (4–10 min)', 'metabolische Phase (> 10 min)', 'respiratorische Phase (> 30 min)'], [0, 1, 2], 'In der elektrischen Phase ist die Defibrillation am erfolgreichsten.', 'A3'],
  ['tf5-als', 'Welche Folgen hat der ATP-Mangel in der Ischämie?', ['Ausfall der Na⁺/K⁺-ATPase → Zellödem', 'Calcium Overload aktiviert zellzerstörende Enzyme', 'anaerobe Glykolyse liefert nur 2 statt 36 ATP', 'Zellen stellen auf Fettverbrennung um und bleiben stabil'], [0, 1, 2], 'Die ATP-Speicher sind nach 2–4 min erschöpft.', 'A3'],
  ['tf5-als', 'Im Monitor erscheint unter CPR eine unklare, fast flache Linie. Was tust du?', ['Elektroden, Kabel und Ableitung prüfen, Amplitude erhöhen', 'bleibt es unklar: wie Asystolie behandeln', 'vorsorglich defibrillieren', 'CPR pausieren, bis der Rhythmus sicher ist'], [0, 1], 'Nie blind schocken – das verlängert die Hands-off-Zeit ohne Nutzen.', 'A3'],
  ['tf5-als', 'Bewusstloser Patient, Breitkomplextachykardie 180/min, Karotispuls tastbar. Was ist richtig?', ['keine asynchrone Defibrillation (R-auf-T-Gefahr)', 'BPR instabile Tachykardie: synchronisierte Kardioversion', 'CPR 30 : 2 und asynchroner Schock', 'Epinephrin 1 mg i.v.'], [0, 1], 'Pulslose VT ist schockbar, VT mit Puls nicht im ALS-Pfad.', 'A3'],
  ['tf5-als', 'Unter CPR fällt das etCO₂ plötzlich von 20 auf 2 mmHg. Woran denkst du zuerst?', ['Dislokation des Atemwegs', 'Obstruktion oder Diskonnektion', 'ROSC', 'besonders gute Thoraxkompressionen'], [0, 1], 'Sofort Atemweg prüfen (DOPES: Dislokation, Obstruktion, Pneumothorax, Equipment, Stomach).', 'A3'],
  ['tf5-als', 'Was gilt für ein etCO₂ < 10 mmHg nach 20 min hochwertiger CPR?', ['spricht für ein schlechtes Outcome', 'ist allein kein Abbruchkriterium', 'beweist eine Fehllage des Atemwegs', 'zwingt zum sofortigen Abbruch'], [0, 1], 'ERC 2025: Entscheidung immer im Gesamtbild.', 'A3'],
  ['tf5-als', 'Welche Hinweise sprechen für eine Lungenembolie als Ursache des Kreislaufstillstands?', ['akute Dyspnoe und stechender Thoraxschmerz vor dem Kollaps', 'Operation oder Immobilisation in den letzten Wochen', 'initial PEA mit niedrigem etCO₂', 'Kammerflimmern nach drückendem Brustschmerz beim Sport'], [0, 1, 2], 'Kammerflimmern nach Belastungs-Brustschmerz spricht eher für ein ACS.', 'A3'],
  ['tf5-als', 'Wie lange wird nach präklinischer Lyse unter Reanimation mindestens weiter reanimiert (Lehrbuch / ERC)?', ['60–90 min', '10 min', '20 min', 'nur bis zum nächsten Rhythmuscheck'], [0], 'Das Lysemittel muss zirkulieren, um zu wirken. Die Lyse entscheidet der Notarzt.', 'A3'],
  ['tf5-als', 'Wann ist ein Transport unter laufender CPR sinnvoll?', ['therapierefraktäres VF zur Akut-PCI', 'schwere Hypothermie zur ECLS / ECMO', 'laufende CPR nach Lyse', 'jede Asystolie, um Zeit zu sparen'], [0, 1, 2], 'Möglichst mit mechanischer Reanimationshilfe – sonst Stay and Play bis zum ROSC.', 'A3'],
  ['tf5-als', 'Bekannte Jod-Allergie, VF persistiert nach dem 3. Schock. Was gibst du nach SAA?', ['Lidocain 100 mg i.v. / i.o.', 'Epinephrin 1 mg i.v. / i.o.', 'Amiodaron 300 mg i.v.', 'Amiodaron 150 mg und Lidocain 50 mg'], [0, 1], 'Jod-Allergie ist SAA-KI für Amiodaron; nie beide Antiarrhythmika kombinieren.', 'SAA/BPR 2025, PDF-S. 44, 49, 59'],
  ['tf5-als', 'Welche Voraussetzungen nennt § 2a NotSanG für eigenständige heilkundliche Maßnahmen?', ['in der Ausbildung erlernt und sicher beherrscht', 'Lebensgefahr oder wesentliche Folgeschäden drohen', 'kein Arzt rechtzeitig verfügbar', 'schriftliche Einwilligung des Patienten'], [0, 1, 2], 'Mit SAA des ÄLRD handelst du über die Vorab-Delegation (§ 4 Abs. 2 Nr. 2c NotSanG).', 'A3'],
  ['tf5-als', 'Warum ist Hyperventilation unter CPR schädlich?', ['der intrathorakale Druck steigt', 'der venöse Rückstrom sinkt', 'der koronare Perfusionsdruck sinkt', 'das etCO₂ steigt dadurch stark an'], [0, 1, 2], 'Mit EGA genau 10 Beatmungen/min, AZV 6–8 ml/kgKG.', 'A3'],
  ['tf5-rosc', 'Welche Komponenten gehören zum Postreanimationssyndrom?', ['Post-ROSC-Hirnschädigung', 'myokardiale Dysfunktion', 'fortbestehende auslösende Ursache', 'akute Pankreatitis'], [0, 1, 2], 'Vierte Komponente: systemische Ischämie-/Reperfusionsreaktion (sepsisähnlich).', 'A3'],
  ['tf5-rosc', '80 kg, nach ROSC SpO₂ 99 % unter FiO₂ 1,0. Was ist richtig?', ['FiO₂ schrittweise senken auf SpO₂ 94–98 %', 'AZV 480 ml, PEEP 5 cmH₂O, AF 12/min', 'FiO₂ 1,0 sicherheitshalber belassen', 'AF 20/min gegen Hyperkapnie'], [0, 1], 'AZV 6 ml/kg normales KG; danach nach etCO₂ 35–45 mmHg titrieren.', 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Nach ROSC RR 88/52 mmHg. Was ist richtig?', ['flach lagern, keine 30°-Oberkörperhochlage', 'RR alle 1–3 min, vorsichtig VEL nach Auskultation', 'Noradrenalin-Perfusor für den NA vorbereiten', 'sofort 30° Oberkörper hoch gegen das Hirnödem'], [0, 1, 2], 'Oberkörperhochlage erst bei RRsys > 100 mmHg.', 'SAA/BPR 2025, PDF-S. 93'],
  ['tf5-rosc', 'Wie grenzt du nach ROSC eine kardiogene Hypotonie von einer Vasoplegie ab?', ['kardiogen: gestaute Halsvenen, feuchte Rasselgeräusche', 'Vasoplegie: flache Halsvenen, sepsisähnliches Bild', 'kardiogen: großzügig Volumen geben', 'Vasoplegie: Furosemid geben'], [0, 1], 'Kardiogen vorsichtig mit Volumen; Vasoplegie VEL + Noradrenalin durch NA.', 'A3'],
  ['tf5-rosc', 'Warum keine eisgekühlten Infusionen zur präklinischen Kühlung nach ROSC?', ['Risiko Volumenüberladung / Lungenödem', 'Risiko eines erneuten Kreislaufstillstands', 'kein besseres neurologisches Ergebnis', 'Kälte senkt den Blutzucker gefährlich'], [0, 1, 2], 'BPR: Temperatur messen, Fieber > 38 °C behandeln.', 'A3'],
  ['tf5-rosc', 'Welche Maßnahmen nach ROSC bleiben dem Notarzt vorbehalten?', ['endotracheale (Um-)Intubation', 'tiefe Analgosedierung / Relaxierung', 'Noradrenalin-Perfusor', '12-Kanal-EKG ableiten'], [0, 1, 2], 'Checkliste, 12-Kanal-EKG, Monitoring und VEL macht der NotSan.', 'A3'],
  ['tf5-rosc', 'Um wie viel steigt der zerebrale O₂-Verbrauch etwa pro °C Fieber (Lehrbuch)?', ['ca. 6–8 % pro °C', 'ca. 1 % pro °C', 'ca. 25 % pro °C', 'gar nicht'], [0], 'Deshalb Fieber > 38 °C nach ROSC behandeln.', 'A3'],
  // ---------- Ergänzung 10.12.2026 aus Kompendium A3 (Reanimation 03 + Pädiatrie) ----------
  ['tf5-bes', 'Warum wirkt die Herzdruckmassage beim traumatischen Kreislaufstillstand oft nicht?', ['leeres Gefäßbett bei Hypovolämie', 'Spannungspneumothorax oder Tamponade blockieren den Rückstrom', 'HDM kann eine Tamponade noch verschlimmern', 'Traumapatienten haben immer Kammerflimmern'], [0, 1, 2], '„You can’t pump an empty heart“ – zuerst Ursachen behandeln.', 'A3'],
  ['tf5-bes', 'Welche Maßnahmen haben beim traumatischen Kreislaufstillstand Vorrang vor reiner HDM?', ['kritische Blutung stillen', 'Atemweg sichern, FiO₂ 1,0', 'beidseitige Thoraxentlastung', 'Amiodaron 300 mg'], [0, 1, 2], 'Danach Tamponade / Thorakotomie durch NA und VEL; HDM parallel, sobald möglich.', 'A3'],
  ['tf5-bes', 'Welche Kriterien nennt die 4-E-Regel für eine Notfallthorakotomie?', ['Expertise', 'Equipment', 'Environment und Elapsed time < 10 min', 'Einwilligung der Angehörigen'], [0, 1, 2], 'Nur wenn alle vier Kriterien erfüllt sind (ERC).', 'A3'],
  ['tf5-bes', 'Warum ist die Standard-CPR bei Schwangeren ab der 20. SSW in flacher Rückenlage wirkungslos?', ['der Uterus drückt die V. cava inferior zu', 'der venöse Rückstrom bricht zusammen', 'Thoraxkompressionen sind in der Schwangerschaft verboten', 'das Herz liegt in der Schwangerschaft rechts'], [0, 1], 'Deshalb Uterus während der gesamten CPR manuell nach links verlagern.', 'A3'],
  ['tf5-bes', 'Was beschreibt der Bergungstod (Afterdrop)?', ['kaltes, saures Blut aus der Peripherie strömt zum Herzen', 'die KKT fällt um 1–3 °C weiter', 'Kammerflimmern kann ausgelöst werden', 'er tritt nur bei Wiedererwärmung über 37 °C auf'], [0, 1, 2], 'Prävention: horizontal retten, Kleidung aufschneiden, Extremitäten nicht bewegen.', 'A3'],
  ['tf5-bes', 'Wie lange prüfst du bei tiefer Hypothermie Atmung und Puls?', ['bis zu 60 Sekunden', 'höchstens 10 Sekunden', '5 Minuten', 'gar nicht, sofort CPR'], [0], 'Vita minima nicht übersehen – EKG und ggf. Ultraschall nutzen.', 'SAA/BPR 2025, PDF-S. 135–136'],
  ['tf5-bes', 'KKT 27,6 °C, Kammerflimmern nach 3 erfolglosen Schocks. Was gilt?', ['weitere Schocks pausieren bis KKT ≥ 30 °C', 'kein Epinephrin und kein Amiodaron', 'CPR fortführen, Transport in ein ECLS-Zentrum', 'weiter alle 2 min schocken'], [0, 1, 2], 'Unter 30 °C kumulieren Medikamente und wirken kaum.', 'SAA/BPR 2025, PDF-S. 136'],
  ['tf5-bes', 'Wann erlaubt der BPR Hypothermie eine intermittierende CPR?', ['KKT < 28 °C bei schwieriger Bergung', '5 min CPR im Wechsel mit höchstens 5 min ohne CPR', 'bei jeder KKT unter 35 °C', 'nur bei Kindern'], [0, 1], 'Sonst durchgehende CPR.', 'SAA/BPR 2025, PDF-S. 136'],
  ['tf5-bes', 'Beatmeter Asthmatiker wird pulslos (PEA), der Thorax ist stark überbläht. Was tust du?', ['Beatmungsschlauch 20–30 s diskonnektieren', 'Thorax sanft manuell ausdrücken', 'Atemfrequenz auf 30/min erhöhen', 'PEEP auf 15 mbar erhöhen'], [0, 1], 'Auto-PEEP blockiert den venösen Rückstrom.', 'A3'],
  ['tf5-bes', 'Dialysepatient im Kreislaufstillstand. Was ist richtig?', ['kein Zugang am Shunt-Arm', 'an Hyperkaliämie denken', 'Calcium und Natriumbicarbonat durch den NA', 'Zugang bevorzugt am Shunt, weil gut gefüllt'], [0, 1, 2], 'Ggf. Transport unter CPR zur Akutdialyse.', 'A3'],
  ['tf5-bes', 'Welche Zeichen erlauben keinen Reanimationsverzicht?', ['Blässe und Kälte', 'weite, lichtstarre Pupillen', 'fehlender Puls', 'Totenstarre'], [0, 1, 2], 'Nur sichere Todeszeichen oder mit dem Leben unvereinbare Verletzungen.', 'A3'],
  ['tf5-bes', 'Was gilt nach dem ärztlichen Abbruch einer Reanimation?', ['mind. 5 min weiter beobachten (Lazarus-Phänomen)', 'EKG-Nulllinie dokumentieren', 'erst danach Todesfeststellung durch den Arzt', 'Elektroden sofort entfernen'], [0, 1, 2], 'Lazarus-Phänomen = spontane Rückkehr des Kreislaufs nach Abbruch.', 'A3'],
  ['tf5-bes', 'Angehöriger zeigt ein unscharfes Handyfoto einer alten Patientenverfügung und fordert den Abbruch. Was ist richtig?', ['weiter reanimieren – die Verfügung ist nicht sicher prüfbar', 'den Angehörigen empathisch betreuen', 'Klärung im Team und mit dem Notarzt', 'sofort abbrechen, weil eine Verfügung existiert'], [0, 1, 2], 'Im Zweifel für das Leben; bestätigt sich der Wille, darf später beendet werden.', 'A3'],
  ['tf5-bes', 'Welche vier medizinethischen Prinzipien nennen Beauchamp & Childress?', ['Autonomie und Fürsorge', 'Nicht-Schaden', 'Gerechtigkeit', 'Wirtschaftlichkeit'], [0, 1, 2], 'Dazu kommt im Rettungsdienst die Wahrhaftigkeit (kein „Show Code“).', 'A3'],
  ['tf5-bes', 'Was bedeutet „Wer A sagt, muss nicht B sagen“ bei der Reanimation?', ['eine begonnene CPR darf beendet werden, wenn sich ein klarer Verzichtswille bestätigt', 'im Zweifel wird trotzdem erst reanimiert', 'eine begonnene CPR muss bis zur Klinik laufen', 'Patientenverfügungen gelten im Rettungsdienst nie'], [0, 1], 'Erst handeln, dann den Willen in Ruhe klären.', 'A3'],
  ['tf5-bes', 'Was gilt für die Reanimation nach einem Suizidversuch?', ['gleicher Anspruch auf Reanimation wie nach einem Unfall', 'Lebensrettung geht vor Spurensicherung', 'Auffindeort nur so weit wie nötig verändern', 'keine Reanimation, weil der Wille klar ist'], [0, 1, 2], 'Ein Suizidversuch ist keine Patientenverfügung.', 'A3'],
  ['tf5-pls', 'Warum ist der Kreislaufstillstand beim Kind meist hypoxisch bedingt?', ['geringe funktionelle Residualkapazität', 'doppelt so hoher O₂-Bedarf wie beim Erwachsenen', 'das HZV hängt stark von der Herzfrequenz ab', 'Kinder haben häufig eine KHK'], [0, 1, 2], 'Hypoxie → Bradykardie → PEA / Asystolie; VF nur < 10–15 %.', 'A3'],
  ['tf5-pls', 'Warum beatmest du reife Neugeborene zuerst mit Raumluft?', ['100 % O₂ fördert Sauerstoffradikale', 'Hyperoxie verzögert die Spontanatmung', 'Hyperoxie erhöht die Mortalität', 'Raumluft hält den Ductus arteriosus offen'], [0, 1, 2], 'FiO₂ erst nach der präduktalen SpO₂-Kurve oder bei Thoraxkompressionen steigern.', 'SAA/BPR 2025, PDF-S. 92'],
  ['tf5-pls', '2-jähriges Kind (12 kg), Kammerflimmern nach dem 3. Schock. Welches Antiarrhythmikum gibst du nach SAA?', ['Lidocain 12 mg', 'Amiodaron 60 mg', 'Amiodaron 300 mg', 'keines, nur Epinephrin'], [0], 'Amiodaron hat die Altersgrenze < 3 Jahre (Benzylalkohol). Nach dem 5. Schock Lidocain 0,5 mg/kg = 6 mg.', 'SAA/BPR 2025, PDF-S. 44, 59'],
  ['tf5-pls', 'Epinephrin 1 mg auf 10 ml verdünnt: Wie viel ml bekommt ein 12-kg-Kind in der Reanimation?', ['1,2 ml (0,12 mg)', '0,12 ml', '12 ml', '0,6 ml'], [0], '0,01 mg/kg = 0,1 ml/kg der 0,1-mg/ml-Lösung.', 'SAA/BPR 2025, PDF-S. 49'],
  ['tf5-pls', 'Wie unterscheidet sich die Initialbeatmung im PLS von der im NLS?', ['PLS: Inspirationszeit ca. 1 s', 'PLS: FiO₂ 1,0', 'NLS: 2–3 s mit Raumluft', 'PLS: 2–3 s mit Raumluft'], [0, 1, 2], 'Beide Algorithmen starten mit 5 Beatmungen.', 'SAA/BPR 2025, PDF-S. 87–88, 92'],
  ['tf5-pls', 'Welches Atemzugvolumen nennt der BPR PLS für die Beutel-Masken-Beatmung?', ['6–8 ml/kg ideales KG', '10–15 ml/kg', '3–4 ml/kg', '20 ml/kg'], [0], 'Zu hohe Volumina und Hyperventilation vermeiden.', 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Frühgeborenes (34. SSW) nach Geburt im RTW. Was ist richtig?', ['nicht abtrocknen, direkt in Wärmefolie', 'Kopf bedecken', 'RTW über 25 °C heizen', 'zuerst gründlich abtrocknen'], [0, 1, 2], 'Ziel-KKT 36,5–37,5 °C rektal.', 'SAA/BPR 2025, PDF-S. 89–90'],
  ['tf5-pls', 'Säugling mit unklarem Kreislaufstillstand und Hämatomen an beiden Oberarmen. Was ist richtig?', ['an Kindesmisshandlung denken', 'Befunde dokumentieren und vertraulich an den Klinikarzt geben', 'die Reanimation trotzdem voll durchführen', 'die Eltern sofort mit dem Verdacht konfrontieren'], [0, 1, 2], 'Lebensrettung zuerst, Verdacht sachlich weitergeben.', 'A3'],
  ['tf5-pls', 'V. a. plötzlichen Kindstod mit Totenstarre und Totenflecken. Was tust du?', ['keine Reanimation beginnen', 'Auffindesituation unverändert lassen und dokumentieren', 'Notarzt, Polizei und PSNV / KIT', 'zum Schein reanimieren, um die Eltern zu schonen'], [0, 1, 2], 'Ohne sichere Todeszeichen dagegen sofort reanimieren.', 'A3'],
  ['tf5-pls', 'Wer entscheidet über den Abbruch einer Kinderreanimation?', ['ausschließlich der Arzt', 'der Notfallsanitäter nach 20 min', 'die Eltern', 'die Leitstelle'], [0], 'NotSan brechen eine begonnene Kinderreanimation nie eigenmächtig ab.', 'A3'],
  ['tf5-pls', 'Kleinkind, 11 kg, Asystolie nach 3 Tagen Brechdurchfall. Was ist richtig nach SAA?', ['Epinephrin 0,11 mg so früh wie möglich nach Zugang', 'VEL 110 ml (10 ml/kg), Wiederholung möglich', 'Blutzucker messen', 'Amiodaron 55 mg'], [0, 1, 2], 'Amiodaron nur bei refraktärem VF / pVT und erst ab 3 Jahren.', 'SAA/BPR 2025, PDF-S. 49, 71, 88']
);

window.ET_LERN.karten.push(
  // ---------- tf5-als ----------
  ['tf5-als', 'Wann startest du die Herzdruckmassage (BPR ALS)?', ['keine Reaktion', 'keine Atmung oder keine normale Atmung'], 'SAA/BPR 2025, PDF-S. 85'],
  ['tf5-als', 'Qualitätsmerkmale der Thoraxkompression beim Erwachsenen?', ['100–120/min', '5–6 cm tief, vollständige Entlastung', 'Hands-off < 10 s', 'Feedback-System nutzen, Helfer wechseln'], 'SAA/BPR 2025, PDF-S. 85–86'],
  ['tf5-als', 'Was passiert in den Zyklen 1–3 des BPR ALS?', ['1: Beatmung, Kapnographie, EGA', '2: Zugang, Medikamente (Asystolie/PEA: Epinephrin)', '3: Medikamente, Atemweg prüfen, 4 Hs / HITS'], 'SAA/BPR 2025, PDF-S. 85'],
  ['tf5-als', 'Medikamente bei VF / pVT (Erwachsene)?', ['nach dem 3. Schock: Epinephrin 1 mg + Amiodaron 300 mg', 'nach dem 5. Schock: Amiodaron 150 mg', 'Epinephrin alle 4 min', 'Alternative Lidocain 100 / 50 mg'], 'SAA/BPR 2025, PDF-S. 44, 49, 59'],
  ['tf5-als', 'Asystolie / PEA: Medikamente?', ['Epinephrin 1 mg so früh wie möglich', 'dann alle 4 min', 'keine Antiarrhythmika, keine Defibrillation'], 'SAA/BPR 2025, PDF-S. 49, 85'],
  ['tf5-als', 'Die 4 Hs und HITS?', ['Hypoxie, Hypovolämie, Hypo-/Hyperkaliämie, Hypothermie', 'Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax'], 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Was zeigt die Kapnographie unter Reanimation?', ['Tubuslage', 'Effektivität der HDM: etCO₂ > 15 mmHg', 'plötzlicher Anstieg → ROSC?'], 'SAA/BPR 2025, PDF-S. 86'],
  ['tf5-als', 'Defibrillation: Energie und Ablauf?', ['herstellerspezifische Energie, ggf. Steigerung', 'unter Kompression laden', 'Warnung, Schock, sofort weiterdrücken'], 'SAA/BPR 2025, PDF-S. 33, 86'],
  ['tf5-als', 'Reanimation einer Schwangeren?', ['Uterus nach links / Linksseitenlage', 'frühe Intubation (Aspirationsgefahr)', 'frühzeitige Notsectio in geeigneter Klinik'], 'Prüfungswissen Kap. 9, PDF-S. 275'],
  ['tf5-als', 'Aspekte für einen Reanimationsabbruch?', ['keine reversiblen Ursachen', '> 20 min Asystolie trotz suffizienter Maßnahmen', 'Patientenverfügung, Aussichtslosigkeit', 'Entscheidung trägt der Arzt, im Team besprechen'], 'Prüfungswissen Kap. 9, PDF-S. 277'],
  // ---------- tf5-pls ----------
  ['tf5-pls', 'Beginn und Verhältnis der Kinderreanimation?', ['Atemweg öffnen, 5 initiale Beatmungen (FiO₂ 1,0)', 'dann 15 : 2', '100–120/min, mind. 1/3 Thoraxtiefe'], 'SAA/BPR 2025, PDF-S. 87'],
  ['tf5-pls', 'Dosierungen PLS?', ['Defibrillation 4 J/kgKG (refraktär bis 8 J/kg)', 'Epinephrin 0,01 mg/kgKG', 'Amiodaron 5 mg/kgKG (max. 300 / 150 mg)', 'Lidocain 1 / 0,5 mg/kgKG'], 'SAA/BPR 2025, PDF-S. 44, 49, 59, 88'],
  ['tf5-pls', 'Kompressionstechnik Säugling / Kind / Jugendlicher?', ['Säugling: 2-Daumen-Technik', 'Kind: 1 Handballen', 'Jugendliche: 2 Hände, ca. 5 cm (max. 6)'], 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Beatmungsfrequenz nach Intubation (PLS)?', ['Säugling 25/min', '1–8 J. 20/min', '8–12 J. 15/min', '> 12 J. 10/min'], 'SAA/BPR 2025, PDF-S. 88'],
  ['tf5-pls', 'Erstversorgung Neugeborener – Ablauf?', ['abtrocknen, Wärme (Ziel 36,5–37,5 °C)', 'Atmung, Tonus, HF beurteilen', 'bis 60 s abwarten, dann abnabeln (sofort bei Apnoe)', 'APGAR nach 1, 5, 10 min'], 'SAA/BPR 2025, PDF-S. 89–90'],
  ['tf5-pls', 'NLS – Beatmung und Kompression?', ['5 Atemhübe à 2–3 s, ca. 30 cmH₂O, Raumluft', 'dann AF 30/min', 'HF < 60/min: 3 : 1, 120/min, 2-Daumen-Technik', 'HF alle 30 s beurteilen'], 'SAA/BPR 2025, PDF-S. 91–92'],
  ['tf5-pls', 'Akzeptable präduktale SpO₂ nach Geburt?', ['2 min 60 %', '3 min 70 %', '4 min 80 %', '5 min 85 %', '10 min 90 %'], 'SAA/BPR 2025, PDF-S. 89'],
  ['tf5-pls', 'NLS – Zugang und Epinephrin?', ['i.o. als primärer Zugang', '0,01 mg/kgKG, Wdh. 0,01–0,03 mg/kg alle 4 min', 'Indikation: HF < 60 trotz suffizienter Beatmung und Kompression'], 'SAA/BPR 2025, PDF-S. 92'],
  // ---------- tf5-rosc ----------
  ['tf5-rosc', 'Post-ROSC: Zielwerte nach ABCDE?', ['B: etCO₂ 35–45 mmHg, SpO₂ 94–98 %', 'C: RRsys > 100 mmHg', 'D: BZ 70–180 mg/dl', 'E: Temperatur messen, Fieber > 38 °C behandeln'], 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Beatmungs-Grundeinstellung nach ROSC?', ['AZV 6 ml/kg normales KG', 'PEEP 5 cmH₂O', 'AF 12/min', 'nach etCO₂ und SpO₂ anpassen'], 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Was gehört zum „C“ nach ROSC?', ['RR alle 1–3 min, Ziel RRsys > 100', '12-Kanal-EKG: STEMI / OMI?', 'verlässlicher Zugang', 'Normovolämie mit Kristalloiden'], 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Warum keine Hyperoxie und keine Hyperventilation nach ROSC?', ['Hyperoxie: reaktive Sauerstoffspezies, Reperfusionsschaden', 'Hyperventilation: CO₂ ↓ → Hirngefäße eng → Hirndurchblutung ↓'], 'SAA/BPR 2025, PDF-S. 93–94; Grundlagenwissen (nicht in deinen Quellen)'],
  ['tf5-rosc', 'Checkliste direkt nach ROSC (Material)?', ['Atemweg gesichert und richtig platziert?', 'O₂-Flasche ausreichend?', 'Lungen beidseits belüftet?', 'Zugang intakt, Infusion korrekt?'], 'Prüfungswissen Kap. 9, PDF-S. 273'],
  ['tf5-rosc', 'Lagerung nach ROSC?', ['Oberkörper 30° hoch, wenn RRsys > 100 mmHg'], 'SAA/BPR 2025, PDF-S. 93'],
  ['tf5-rosc', 'Transportziel nach ROSC?', ['geeignete Klinik nach regionalem Zuweisungskonzept', 'möglichst Cardiac Arrest Center', 'STEMI / OMI: PCI-Klinik, voranmelden + EKG übertragen'], 'SAA/BPR 2025, PDF-S. 93–94; Prüfungswissen Kap. 9, PDF-S. 273–274'],
  ['tf5-rosc', 'Blutzucker bei Reanimation?', ['bei jeder Reanimation messen', 'Normoglykämie 70–180 mg/dl (4–8 mmol/l)'], 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Neurologische Prognose nach ROSC?', ['im Rettungsdienst in der Regel nicht möglich', 'keine Therapieentscheidung nach Pupillen / GCS an der Einsatzstelle'], 'SAA/BPR 2025, PDF-S. 94'],
  // ---------- Ergänzung 10.12.2026 aus Kompendium A3 (Reanimation 01 + 02) ----------
  ['tf5-als', 'Zelluläre Folgen der Ischämie im Kreislaufstillstand?', ['Hirnperfusion weg nach 4–10 s, Schäden ab 3–5 min', 'anaerob 2 statt 36 ATP, ATP nach 2–4 min leer', 'Na⁺/K⁺-ATPase fällt aus → Zellödem; Calcium Overload → Zelltod', 'nach ROSC Reperfusionsschaden (Radikale, No-Reflow)'], 'A3'],
  ['tf5-als', '3-Phasen-Modell des Kreislaufstillstands?', ['elektrisch 0–4 min: Defi am erfolgreichsten', 'zirkulatorisch 4–10 min: HDM baut Perfusion auf', 'metabolisch > 10 min: Übergang in PEA / Asystolie', 'ohne CPR −10 % Überleben pro Minute'], 'A3'],
  ['tf5-als', 'Koronarer Perfusionsdruck: Formel, Schwelle, Konsequenz?', ['CPP = Aorta diastolisch − rechter Vorhof diastolisch', 'Perfusion nur in der Entlastungsphase', 'ROSC braucht ≥ 15–20 mmHg', 'Pause → CPP in 1–2 s null → Hands-off < 10 s, vorladen'], 'A3'],
  ['tf5-als', '4 Hs / HITS: Hinweise und Therapie bei Hyperkaliämie, Spannungspneu, Hypothermie?', ['Hyperkaliämie: Dialyse / Shunt, spitze T, breiter QRS → Calcium + Bicarbonat durch NA', 'Spannungspneu: einseitig kein AG, hypersonor → Entlastung 2. ICR MCL / 4. ICR vordere AL', 'Hypothermie < 30 °C: keine Medikamente, max. 3 Schocks', 'Hypothermie 30–35 °C: doppeltes Intervall (ca. 8 min)'], 'SAA/BPR 2025, PDF-S. 32, 136'],
  ['tf5-als', 'Unklare Nulllinie, VT mit Puls, Pseudo-PEA – wie gehst du vor?', ['Nulllinie: Kabel, Ableitung, Amplitude prüfen – sonst wie Asystolie', 'nie blind schocken', 'VT mit Puls: synchronisierte Kardioversion (BPR instabile Tachykardie)', 'Pseudo-PEA: 4 Hs / HITS konsequent behandeln'], 'A3'],
  ['tf5-als', 'etCO₂ unter CPR: plötzlicher Sprung, Abfall auf 0–4, < 10 nach 20 min?', ['Ziel > 15 mmHg', 'Sprung: ROSC-Hinweis → Zyklus beenden, dann Rhythmus + Puls', '0–4 mmHg: Dislokation / Obstruktion → DOPES', '< 10 nach 20 min: schlechte Prognose, allein kein Abbruchgrund'], 'A3'],
  ['tf5-als', 'Amiodaron vs. Lidocain: KI, Gabe, Kombination?', ['Amiodaron-KI: Überempfindlichkeit, Jod-Allergie, < 3 Jahre', 'Lidocain = gleichwertige Alternative, 100 / 50 mg', 'nie beide kombinieren', 'Bolus unter laufender Infusion, mit VEL nachspülen'], 'SAA/BPR 2025, PDF-S. 44, 59'],
  ['tf5-als', 'Rechtsgrundlage für ALS-Maßnahmen vor Eintreffen des Notarztes?', ['SAA des ÄLRD: Vorab-Delegation (§ 4 Abs. 2 Nr. 2c NotSanG)', 'ohne Freigabe § 2a NotSanG', '§ 2a: erlernt + beherrscht, Lebensgefahr, kein Arzt verfügbar', 'jeder Kreislaufstillstand = Notarztindikation'], 'A3'],
  ['tf5-als', 'Wann Transport unter laufender CPR statt Stay and Play?', ['therapierefraktäres VF → Akut-PCI', 'schwere Hypothermie → ECLS / ECMO', 'laufende CPR nach Lyse', 'möglichst mit mechanischer Reanimationshilfe'], 'A3'],
  ['tf5-als', 'Fall: 58 J. kollabiert in der Praxis, keine Reaktion, vereinzelte Schnappatmung – Bewertung und erste Schritte?', ['Schnappatmung = keine normale Atmung → Kreislaufstillstand', 'keine zeitraubende Pulssuche', 'sofort HDM 30 : 2, Defi-Pads, Notarzt / RTH sicherstellen'], 'A3'],
  ['tf5-als', 'Fall Praxis-Kollaps: Luftnot und stechender Thoraxschmerz, Knie-OP vor 10 Tagen, Bisoprolol – welche Ursache?', ['OP + Immobilisation → Thromboserisiko', 'Dyspnoe + Thoraxschmerz = LAE-Leitsymptome', 'Betablocker verschleiert Tachykardie', '→ Thromboembolie (T aus HITS)'], 'A3'],
  ['tf5-als', 'Fall Praxis-Kollaps: schmale QRS 95/min, kein Karotispuls – Rhythmus und Therapie?', ['PEA – kein Schock, kein Amiodaron', 'Epinephrin 1 mg so früh wie möglich, dann alle 4 min', 'V. a. fulminante LAE: Lyse durch NA erwägen', 'nach Lyse CPR 60–90 min fortführen'], 'A3'],
  ['tf5-als', 'Fall Praxis-Kollaps: etCO₂ 12, nach Helferwechsel 18, später Sprung auf 36 mmHg – Bewertung?', ['12 mmHg unter Ziel > 15 (bei LAE Totraum groß)', '18 mmHg: HDM jetzt suffizient', '36 mmHg: ROSC-Hinweis → Zyklus beenden, Rhythmus + Puls < 10 s', 'Puls tastbar → BPR Post-ROSC'], 'A3'],
  ['tf5-als', 'Fall Praxis-Kollaps nach ROSC: Zielklinik und Übergabe?', ['Maximalversorger / Cardiac Arrest Center mit CT, Lyse / Thrombektomie, ggf. ECMO', 'ISBAR mit Kollapszeit und OP-Anamnese', 'Epinephrin-Gesamtdosis nennen', 'Ziel RRsys > 100 mmHg, Narkose durch NA'], 'A3'],
  ['tf5-als', 'Fall Fitnessstudio: 56 J., Ersthelfer drückt seit 4 min – erste drei Schritte bei der Übernahme?', ['HDM nahtlos übernehmen', 'Defi an, Pads unter laufender HDM kleben', 'Beutel-Maske 30 : 2 mit FiO₂ 1,0'], 'A3'],
  ['tf5-als', 'Fall Fitnessstudio: VF persistiert nach dem 3. Schock – Medikamente? Und bei Jod-Allergie?', ['Epinephrin 1 mg + Amiodaron 300 mg i.v., mit VEL nachspülen', 'nach dem 5. Schock Amiodaron 150 mg', 'Jod-Allergie: Lidocain 100 mg, nach dem 5. Schock 50 mg'], 'SAA/BPR 2025, PDF-S. 44, 49, 59'],
  ['tf5-rosc', 'Postreanimationssyndrom: 4 Komponenten und Verstärker?', ['Hirnschädigung, myokardiale Dysfunktion', 'Ischämie-/Reperfusionsreaktion (sepsisähnlich), fortbestehende Ursache', 'Verstärker: Hyperoxie, Hypo-/Hyperkapnie, Hypotonie', 'Hyperglykämie, Krampfanfälle, Fieber'], 'A3'],
  ['tf5-rosc', 'Hypotonie nach ROSC: kardiogen vs. Vasoplegie?', ['kardiogen: Halsvenen gestaut, RG → wenig Volumen, früh Katecholamine', 'Vasoplegie: flache Venen → VEL + Noradrenalin durch NA', 'flach lagern bis RRsys > 100'], 'A3'],
  ['tf5-rosc', 'Nach ROSC: Was macht der NotSan, was der Notarzt?', ['NotSan: Checkliste ABCDE, 12-Kanal-EKG, Monitoring, VEL', 'NA: (Um-)Intubation, Analgosedierung / Relaxierung', 'NA: Noradrenalin-Perfusor', 'Post-ROSC = absolute NA-Indikation'], 'A3'],
  ['tf5-rosc', 'Warum präklinisch keine eisgekühlten Infusionen nach ROSC?', ['Volumenüberladung / Lungenödem', 'Re-Arrest, Gerinnungsstörung', 'kein besseres neurologisches Ergebnis', 'stattdessen: Temperatur messen, Fieber > 38 °C behandeln'], 'A3'],
  ['tf5-rosc', 'Fall Fitnessstudio nach ROSC (80 kg): SpO₂ 99 % unter FiO₂ 1,0 – Beatmung?', ['FiO₂ senken → SpO₂ 94–98 %', 'AZV 480 ml (6 ml/kg), PEEP 5, AF 12', 'nach etCO₂ 35–45 mmHg titrieren'], 'SAA/BPR 2025, PDF-S. 94'],
  ['tf5-rosc', 'Fall Fitnessstudio nach ROSC: RR 88/52, BZ 148, KKT 36,1 °C, ST-Hebung V2–V5 – was tust du?', ['RRsys unter 100 → flach lassen', 'VEL 250–500 ml vorsichtig, Noradrenalin durch NA', 'BZ und Temperatur im Zielbereich', 'Vorderwand-STEMI → CAC mit 24/7-HKL, EKG übertragen'], 'SAA/BPR 2025, PDF-S. 93–94'],
  ['tf5-rosc', 'Fall Fitnessstudio nach ROSC: Patient presst gegen den Larynxtubus – Taktik?', ['Stay and Stabilize statt sofort losfahren', 'NA: Analgosedierung, ggf. Relaxierung, Umintubation', 'Noradrenalin bis RRsys > 100, dann 30° Oberkörper hoch', 'erst dann Transport'], 'A3'],
  // ---------- Ergänzung 10.12.2026 aus Kompendium A3 (Reanimation 03 + Pädiatrie) ----------
  ['tf5-bes', 'TCA: Warum wirkt HDM allein nicht, was hat Vorrang?', ['leeres oder blockiertes Herz (Hypovolämie, Spannungspneu, Tamponade)', '1. Blutung stillen, 2. Atemweg + O₂, 3. beidseits entlasten', '4. Tamponade / Thorakotomie (NA), 5. VEL', 'HDM parallel, sobald möglich'], 'A3'],
  ['tf5-bes', '4-E-Regel für die Notfallthorakotomie?', ['Expertise', 'Equipment', 'Environment', 'Elapsed time < 10 min seit TCA'], 'A3'],
  ['tf5-bes', 'Schwangere ab 20. SSW im Stillstand: Mechanismus und Modifikationen?', ['V. cava wird komprimiert → kein Rückstrom', 'Uterus dauerhaft manuell nach links', 'früh Atemweg, Tubus ca. 1 mm kleiner (NA)', 'kein ROSC nach 4 min → Notsectio bis 5. min (Lehrbuch)'], 'A3'],
  ['tf5-bes', 'Bergungstod (Afterdrop): Mechanismus und Prävention?', ['kaltes, saures Blut aus den Extremitäten strömt zum Herzen', 'KKT −1–3 °C, VF / Asystolie', 'horizontal retten, nicht aufrichten', 'Kleidung aufschneiden, Extremitäten nicht bewegen'], 'A3'],
  ['tf5-bes', 'Hypothermie-Grenzen für die CPR nach BPR?', ['Lebenszeichen bis 60 s prüfen', '< 30 °C: keine Medikamente, max. 3 Schocks', '30–35 °C: doppeltes Intervall (ca. 8 min)', '< 28 °C: 5 min CPR / ≤ 5 min Pause erlaubt'], 'SAA/BPR 2025, PDF-S. 135–136'],
  ['tf5-bes', 'Ertrinken und Lawine – Besonderheiten der Reanimation?', ['Ertrinken: 5 Initialbeatmungen, FiO₂ 1,0', 'Lawine ≤ 60 min: rasch bergen, ALS', '> 60 min + Atemhöhle: Hypothermie-CPR, ECLS', '> 60 min, Atemweg verlegt, Asystolie: Abbruch durch NA möglich'], 'A3'],
  ['tf5-bes', 'Dialyse, Asthma, Anaphylaxie unter CPR – Besonderheiten?', ['Dialyse: kein Shunt-Arm, Calcium + Bicarbonat (NA)', 'Asthma: Schlauch 20–30 s diskonnektieren, Thorax ausdrücken', 'Anaphylaxie: früh Epinephrin 1 mg, rasch VEL', 'LAE-Lyse: CPR 60–90 min weiter'], 'A3'],
  ['tf5-bes', 'Patientenverfügung im Einsatz – wie handelst du?', ['bindend, wenn eindeutig, aktuell und zutreffend', 'meist nicht sofort prüfbar → im Zweifel reanimieren', '„Wer A sagt, muss nicht B sagen“', 'Suizid: gleicher Anspruch auf Reanimation'], 'A3'],
  ['tf5-bes', 'Reanimationsverzicht vs. Reanimationsabbruch?', ['Verzicht (NotSan): nur sichere Todeszeichen / unvereinbare Verletzungen', 'unsichere Zeichen reichen nie', 'Abbruch: Arzt im Team (z. B. Asystolie > 20 min ohne Ursache)', 'keine Scheinreanimation'], 'A3'],
  ['tf5-bes', 'Todesfeststellung nach Reanimationsabbruch?', ['mind. 5 min beobachten (Lazarus-Phänomen)', 'Asystolie, kein Puls, Apnoe, keine Herztöne, Areflexie', 'dann ärztliche Todesfeststellung', 'Angehörige begleiten, PSNV / KIT'], 'A3'],
  ['tf5-bes', 'Ethik: 4 Prinzipien und ETHIK-Schema?', ['Autonomie, Fürsorge, Nicht-Schaden, Gerechtigkeit', 'E Erster Eindruck, T Team, H Haltung', 'I Individualität & Wille, K Kommunikation'], 'A3'],
  ['tf5-bes', 'Fall Bach: 54 J. nach Sturz in eiskaltes Wasser leblos am vereisten Ufer – erste Schritte?', ['Eigenschutz (Rutschgefahr), isolierte Unterlage', 'Atmung + Puls bis 60 s prüfen, EKG', 'horizontal lagern, Kleidung aufschneiden', 'untergetaucht → 5 Initialbeatmungen, dann CPR'], 'A3'],
  ['tf5-bes', 'Fall Bach: VF mit Osborn-Wellen, KKT 27,6 °C, 3 Schocks erfolglos – wie weiter?', ['Hypothermie Stadium IV + Ertrinkungskomponente', 'keine Medikamente unter 30 °C', 'Schocks pausieren bis ≥ 30 °C', 'SpO₂ unbrauchbar, etCO₂ > 15 mmHg anstreben'], 'SAA/BPR 2025, PDF-S. 136'],
  ['tf5-bes', 'Fall Bach: Angehöriger zeigt ein Handyfoto einer Verfügung von 2014 und fordert den Abbruch – Entscheidung?', ['weiter reanimieren: nicht sicher prüfbar, im Zweifel für das Leben', 'ETHIK-Schema: im Team / mit NA klären, Angehörigen betreuen', '„niemand ist tot, bevor er warm und tot ist“'], 'A3'],
  ['tf5-bes', 'Fall Bach: KKT steigt auf 30,5 °C, VF persistiert – was ändert sich, wohin?', ['Defibrillation wieder alle 2 min', 'Epinephrin im doppelten Intervall (ca. 8 min), Amiodaron bei refraktärem VF', 'Transport unter mechanischer CPR', 'ECLS- / ECMO-Zentrum, voranmelden'], 'SAA/BPR 2025, PDF-S. 136'],
  ['tf5-pls', 'Pathophysiologie des Kreislaufstillstands bei Kind und Neugeborenem?', ['> 80–90 % respiratorisch / asphyktisch, VF < 10–15 %', 'geringe FRC, doppelter O₂-Bedarf, HZV frequenzabhängig', 'Hypoxie → Bradykardie → PEA / Asystolie', 'Neugeborenes: Belüftung senkt den Lungengefäßwiderstand, schließt Shunts'], 'A3'],
  ['tf5-pls', 'APGAR: Zeitpunkte, Kriterien, Wertung?', ['nach 1, 5 und 10 min', 'Atmung, Puls, Grundtonus, Aussehen, Reflexe (je 0–2)', '7–10 normal, 4–6 mäßige, 0–3 schwere Depression', 'nicht bei Frühgeborenen (Kompendium)'], 'SAA/BPR 2025, PDF-S. 89'],
  ['tf5-pls', 'NLS vs. PLS: Initialbeatmung, Verhältnis, Defibrillation?', ['NLS: 5 × 2–3 s, ca. 30 cmH₂O, Raumluft; 3 : 1, 120 Aktionen/min', 'PLS: 5 × ca. 1 s, FiO₂ 1,0; 15 : 2, 100–120/min', 'PLS: 4 J/kg ab dem 1. Schock, > 6 Schocks bis 8 J/kg', 'Epinephrin alle 4 min'], 'SAA/BPR 2025, PDF-S. 87–88, 92'],
  ['tf5-pls', 'SAA vs. AHA / ältere Lehrbücher bei der Kinderreanimation?', ['5 Initialbeatmungen statt C-A-B', '4 J/kg statt 2 J/kg beim 1. Schock', 'Epinephrin alle 4 statt 3–5 min'], 'A3'],
  ['tf5-pls', 'Kind unter 3 Jahren mit refraktärem VF – welches Antiarrhythmikum?', ['kein Amiodaron (Benzylalkohol)', 'Lidocain 1 mg/kg nach dem 3. Schock', 'Lidocain 0,5 mg/kg nach dem 5. Schock', 'Lidocain hat keine Altersgrenze'], 'SAA/BPR 2025, PDF-S. 44, 59'],
  ['tf5-pls', 'Frühgeborenes vs. reifes Neugeborenes – Erstversorgung?', ['reif: abtrocknen (Käseschmiere belassen)', 'früh: nicht abtrocknen, Wärmefolie, Kopf bedecken', 'RTW 25 °C (Frühgeborenes > 25 °C), Ziel 36,5–37,5 °C', 'stabile Kinder: bis 60 s warten, dann abnabeln'], 'SAA/BPR 2025, PDF-S. 89–90'],
  ['tf5-pls', 'Abbruch, SIDS, Misshandlungsverdacht – was gilt?', ['Abbruch / Unterlassen nur durch den Arzt', 'SIDS ohne sichere Todeszeichen → reanimieren', 'mit sicheren Zeichen: nichts verändern, NA, Polizei, PSNV', 'Hämatome: dokumentieren, an Klinikarzt'], 'A3'],
  ['tf5-pls', 'Fall Kleinkind (18 Mon., 11 kg) leblos nach 3 Tagen Brechdurchfall – Ursache und Start?', ['PBD: alle drei Seiten abnorm → Stillstand', 'Hypovolämie durch Exsikkose (Hypoglykämie bedenken)', 'leichte Reklination, 5 Beatmungen à 1 s, FiO₂ 1,0, AZV 6–8 ml/kg', '15 : 2, 1 Handballen, 1/3 Thoraxtiefe'], 'A3'],
  ['tf5-pls', 'Fall Kleinkind: 2 i.v.-Versuche in 4 min erfolglos, Asystolie – Zugang und Medikamente?', ['i.o. proximale Tibia', 'Epinephrin 0,11 mg (1,1 ml der 0,1-mg/ml-Lösung), alle 4 min', 'VEL 110 ml (10 ml/kg), Wdh. möglich', 'nachspülen, BZ messen'], 'SAA/BPR 2025, PDF-S. 22, 49, 71'],
  ['tf5-pls', 'Fall Kleinkind: Umschlag in Kammerflimmern – Energie, Pads, Medikamente?', ['4 J/kg = 44 J (nächste Gerätestufe)', 'Kinder-Pads anterior-posterior', 'nach dem 3. Schock Lidocain 11 mg (kein Amiodaron < 3 J.)', 'nach dem 5. Schock Lidocain 5,5 mg'], 'SAA/BPR 2025, PDF-S. 33, 59, 88'],
  ['tf5-pls', 'Fall Kleinkind nach ROSC (etCO₂ 38, RRsys 85, SpO₂ 97 %) – was jetzt?', ['FiO₂ senken → SpO₂ 94–98 %, etCO₂ 35–45', 'RR alle 1–3 min, bei Abfall VEL-Bolus', 'BZ, Temperatur, 12-Kanal-EKG', 'Kinderklinik mit PICU, Gewicht zuerst übergeben'], 'SAA/BPR 2025, PDF-S. 93–94']
);

// ======================= Ergänzung 10.12.2026: Lückenprüfung Themenfeld-5-Kompendium =======================
window.ET_LERN.fragen.push(
  ['tf5-als', 'Unter Reanimation zeigt der Monitor eine fast flache Linie. Was tust du, bevor du „Asystolie“ festlegst?', ['Verstärkung (Gain) erhöhen', 'Elektroden und Kabel prüfen, zweite Ableitung wählen', 'Im Zweifel ohne Schock weiter drücken', 'Sicherheitshalber einmal defibrillieren'], [0, 1, 2], 'Feines Kammerflimmern kann wie eine Nulllinie aussehen. Ein Schock „auf Verdacht“ in eine Asystolie ist falsch.', 'TF5'],
  ['tf5-als', 'Breitkomplextachykardie 210/min, der Patient ist bewusstlos, ein Karotispuls ist tastbar. Was ist richtig?', ['Kein Defibrillationsschock, sondern synchronisierte Kardioversion nach SAA', 'Ein unsynchronisierter Schock könnte Kammerflimmern auslösen', 'Sofort Epinephrin 1 mg i.v. wie bei pVT', 'Reanimation 30:2 ohne Elektrotherapie'], [0, 1], 'Puls tastbar = keine pVT. Bewusstlos und instabil: SAA Kardioversion (synchronisiert, Erwachsene 150 J). Geht der Puls verloren: BPR ALS.', 'SAA/BPR 2025, PDF-S. 34, 139–140; TF5'],
  ['tf5-als', 'Warum beurteilst du den Rhythmus nur in der kurzen Analysepause?', ['Thoraxkompressionen erzeugen Artefakte, die Kammerflimmern vortäuschen können', 'Weil das EKG während der CPR abgeschaltet ist', 'Weil die Analysepause möglichst lang sein soll', 'Weil der Puls nur während der Kompression tastbar ist'], [0], 'Die Pause bleibt kurz: Hands-off vor und während der Defibrillation < 10 s.', 'TF5; SAA/BPR 2025, PDF-S. 85–86'],
  ['tf5-als', 'Was gehört zu einem sauberen Ende des 2-Minuten-Zyklus?', ['Bei ca. 1:45 unter laufender CPR vorladen', 'Bei 2:00 kurze Rhythmusanalyse, ggf. Schock', 'Sofort weiterdrücken und Helfer am Thorax wechseln', 'Nach dem Schock zuerst 10 s den Puls tasten'], [0, 1, 2], 'Nach dem Schock sofort weiter komprimieren – Pulskontrolle nur bei auswurffähigem Rhythmus in der nächsten Analyse.', 'TF5; SAA/BPR 2025, PDF-S. 85–86'],
  ['tf5-als', 'PEA unter Reanimation. Was trifft zu?', ['Das EKG zeigt geordnete Aktionen, aber es gibt keinen Puls', 'Die Ursache ist oft extrakardial (Hypovolämie, Spannungspneu, LAE, Tamponade)', 'Epinephrin so früh wie möglich nach Zugang', 'Sofort defibrillieren, weil QRS-Komplexe sichtbar sind'], [0, 1, 2], 'PEA ist nicht schockbar. Ohne Behandlung der Ursache (4 Hs und HITS) bleibt die CPR meist erfolglos.', 'SAA/BPR 2025, PDF-S. 49, 85–86; TF5'],

  ['tf5-pls', 'Aus welchen drei Seiten besteht das pädiatrische Beurteilungsdreieck (PAT)?', ['Aussehen (Tonus, Interaktion, Tröstbarkeit, Blick, Schreien)', 'Atemarbeit (Einziehungen, Stridor, Stöhnen, Nasenflügeln)', 'Hautdurchblutung (Blässe, Marmorierung, Zyanose)', 'Blutzucker'], [0, 1, 2], 'Der PAT ist der Blick von der Tür, ohne das Kind anzufassen; den Blutzucker misst du später unter D.', 'TF5'],
  ['tf5-pls', 'Wie schwer ist ein 4-jähriges Kind nach der Faustformel (Alter + 4) × 2 ungefähr?', ['16 kg', '12 kg', '20 kg', '24 kg'], [0], '(4 + 4) × 2 = 16 kg. Genauer ist ein Notfalllineal/-band; die Formel gilt für ca. 1–10 Jahre.', 'TF5'],
  ['tf5-pls', 'Warum ist beim Säugling eine Herzfrequenz < 60/min mit schlechter Perfusion schon eine Reanimationsindikation?', ['Das Herzzeitvolumen hängt beim Kind vor allem von der Frequenz ab', 'Die Bradykardie ist meist hypoxisch und geht dem Stillstand voraus', 'Der BPR PLS fordert dann CPR, auch wenn noch ein Puls tastbar ist', 'Weil Atropin beim Säugling verboten ist'], [0, 1, 2], 'Erst 5 Beatmungen mit FiO₂ 1,0; ohne Lebenszeichen → 15:2.', 'SAA/BPR 2025, PDF-S. 87–88; TF5'],
  ['tf5-pls', 'Ein Neugeborenes hatte Schnappatmung und ist jetzt apnoisch und bradykard. Was hilft jetzt?', ['Beatmung: 5 Blähhübe, dann AF 30/min', 'Weitere taktile Stimulation reicht aus', 'Kräftiges Absaugen von Mund und Nase', 'Abwarten bis 10 min nach der Geburt'], [0], 'Nach der Schnappatmung liegt die sekundäre Apnoe vor – Stimulation hilft nicht mehr, nur Beatmung. Absaugen nur bei Verlegung.', 'SAA/BPR 2025, PDF-S. 91–92; TF5'],
  ['tf5-pls', 'Welchen Gefäßzugang nennt der BPR NLS als primären rettungsdienstlichen Zugang beim Neugeborenen?', ['i.o.-Zugang', 'Nabelvenenkatheter durch den NotSan', 'Periphervenöser Zugang am Handrücken', 'Endotracheale Medikamentengabe'], [0], 'Nabelvenenkatheter nur durch ausgebildetes Personal. Das Kompendium nennt den Nabelvenenkatheter als bevorzugten Zugang – im Rettungsdienst gilt der BPR.', 'SAA/BPR 2025, PDF-S. 92'],
  ['tf5-pls', 'Frühgeborenes der 34. SSW. Was gilt für den Wärmeerhalt laut BPR?', ['Ohne Abtrocknen in Wärmefolie einwickeln', 'Kopf bedecken, Wärmedecke nutzen', 'Raum auf über 25 °C heizen', 'Erst kräftig abtrocknen, dann einwickeln'], [0, 1, 2], 'BPR: Frühgeborenes (< 37 + 0) ohne Abtrocknen einwickeln. Das Kompendium nennt das nur für < 32 SSW. Ziel 36,5–37,5 °C.', 'SAA/BPR 2025, PDF-S. 90'],

  ['tf5-rosc', 'Welche Aussagen zum Postreanimationssyndrom stimmen?', ['Hirnschädigung durch Ischämie und Reperfusion', 'Myokarddysfunktion („Stunning“), oft innerhalb von 24–72 h rückläufig', 'Systemische Ischämie-/Reperfusionsreaktion (SIRS-ähnlich)', 'Es tritt nur nach Reanimationen über 60 min auf'], [0, 1, 2], 'Vierte Säule ist die fortbestehende Ursache (z.B. STEMI, LAE). Hypoxie, Hyperoxie, Hypokapnie, Hypotonie, Fieber und Hypoglykämie verschlimmern es.', 'TF5'],
  ['tf5-rosc', 'Warum vermeidest du nach ROSC eine Hyperventilation (etCO₂ < 35 mmHg)?', ['Hypokapnie verengt die Hirngefäße – das Gehirn bekommt weniger Blut', 'Der intrathorakale Druck steigt und der venöse Rückstrom sinkt', 'Weil der BPR Normoventilation mit etCO₂ 35–45 mmHg fordert', 'Weil Hyperventilation das Kalium erhöht'], [0, 1, 2], 'Hyperventilation senkt eher das Kalium. Ziel: etCO₂ 35–45 mmHg, SpO₂ 94–98 %.', 'SAA/BPR 2025, PDF-S. 93–94; TF5']
);
window.ET_LERN.karten.push(
  ['tf5-als', 'Feines Kammerflimmern oder Asystolie?', ['Feinflimmern kann wie eine Nulllinie aussehen', 'Gain erhöhen, Elektroden/Kabel prüfen, 2. Ableitung', 'Kein Schock auf Verdacht', 'Im Zweifel ohne Schock weiter drücken'], 'TF5'],
  ['tf5-als', 'Ende eines CPR-Zyklus im Team (High-Performance-CPR)?', ['~1:30 Medikament vorbereiten', '~1:45 Defi unter laufender CPR vorladen', '2:00 kurze Analyse, ggf. Schock', 'Sofort weiterdrücken, Helferwechsel, Medikament + VEL'], 'TF5; SAA/BPR 2025, PDF-S. 85–86'],
  ['tf5-als', 'Kompendium Themenfeld 5 vs. SAA bei Erwachsenen?', ['Defi-Energie: laut Herstellerangabe (nicht pauschal 150–200 J bis 360 J)', 'Calcium/Bicarbonat bei Hyperkaliämie: keine SAA – Notarzt', 'Nachspülen mit VEL (SAA ohne Mengenangabe)'], 'SAA/BPR 2025, PDF-S. 33, 49'],
  ['tf5-pls', 'Pädiatrisches Beurteilungsdreieck (PAT)?', ['Aussehen – TICLS: Tonus, Interaktion, Tröstbarkeit, Blick, Sprechen/Schreien', 'Atemarbeit: Einziehungen, Stridor, Stöhnen, Nasenflügeln', 'Hautdurchblutung: Blässe, Marmorierung, Zyanose', 'Gewicht: Notfallband oder (Alter + 4) × 2 kg'], 'TF5'],
  ['tf5-pls', 'Primäre vs. sekundäre Apnoe beim Neugeborenen?', ['Primär: HF fällt, Stimulation und freie Atemwege reichen oft', 'Nach Schnappatmung: sekundäre Apnoe mit Bradykardie und RR-Abfall', 'Dann hilft nur Beatmung (5 Blähhübe, dann AF 30/min)'], 'TF5; SAA/BPR 2025, PDF-S. 92'],
  ['tf5-pls', 'Kompendium Themenfeld 5 vs. BPR bei Kindern und Neugeborenen?', ['i.o.: nach 2 Versuchen in ≤ 5 min (nicht „nach 60 s“)', 'NLS: i.o. primär, Nabelvenenkatheter nur durch Ausgebildete', 'Jedes Frühgeborene (< 37 + 0) ohne Abtrocknen in Folie (nicht nur < 32 SSW)', 'Abnabeln: Klemmen 15–20 cm vom Nabel'], 'SAA/BPR 2025, PDF-S. 88, 90, 92'],
  ['tf5-rosc', 'Die 4 Säulen des Postreanimationssyndroms?', ['Hirnschädigung', 'Myokarddysfunktion (Stunning)', 'Systemische Ischämie-/Reperfusionsreaktion', 'Fortbestehende Ursache (STEMI, LAE, Sepsis …)'], 'TF5']
);
