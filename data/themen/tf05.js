/* Themenfeld 5: Reanimation & Postreanimationsbehandlung – ausgearbeitet am 21.11.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquellen: SAA/BPR 2025 PDF-S. 33, 85–94; Prüfungswissen Kap. 9, PDF-S. 272–279. */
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
        '**Abbruch / Unterlassen:** Entscheidung des Arztes; Aspekte z.B. > 20 min Asystolie trotz suffizienter Maßnahmen, keine reversible Ursache, Patientenverfügung, sichere Todeszeichen'], q: 'SAA/BPR 2025, PDF-S. 86; Prüfungswissen Kap. 9, PDF-S. 274–278' }
    ],
    merke: [
      'Allein die **zentrale Pulslosigkeit** (bzw. keine normale Atmung) entscheidet über den Beginn – das EKG zeigt nur die Elektrik, nicht den Auswurf.',
      'Bei VF Epinephrin **nach dem 3. Schock**, bei Asystolie / PEA **so früh wie möglich** – danach jeweils alle 4 min.',
      'Amiodaron **oder** Lidocain – nie beides.',
      'Hands-off rund um die Defibrillation **unter 10 Sekunden**, nach dem Schock sofort weiterdrücken.',
      'Teamleiter achtet auf Zeit, 2-Minuten-Zyklen und Aufgabenverteilung (CRM).'
    ],
    fallen: [
      'Adrenalin schon vor dem 1. Schock bei VF – falsch: erst nach dem 3. Schock.',
      'Nach dem Schock erst Puls tasten – falsch: sofort 2 Minuten weiterdrücken, Puls nur bei auswurffähigem Rhythmus.',
      'Asystolie defibrillieren – falsch: nur VF und pulslose VT sind schockbar.',
      '„Das Alter allein“ als Abbruchgrund – falsch: es zählen Aussichtslosigkeit, Patientenwille, Todeszeichen.'
    ],
    links: [['algo', 'als'], ['mega', 'vf'], ['mega', 'asys'], ['mega', 'pea'], ['med', 'adre'], ['med', 'amiodaron'], ['med', 'lidocain'], ['ekg', 'shock'], ['fall', 'hypothermie'], ['fall', 'spannungspneu'], ['fall', 'lae']],
    quellen: ['SAA/BPR 2025, PDF-S. 33, 44, 49, 59, 85–86', 'Prüfungswissen Kap. 9, PDF-S. 272–279']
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
        ['präduktale SpO₂', '2 min 60 % · 3 min 70 % · 4 min 80 % · 5 min 85 % · 10 min 90 %']], q: 'SAA/BPR 2025, PDF-S. 89, 91–92' }
    ],
    merke: [
      'Kind: **5 Beatmungen zuerst**, dann 15 : 2 – Neugeborenes: 5 Blähbeatmungen, dann 3 : 1.',
      'Defibrillation beim Kind **4 J/kgKG**, Epinephrin **0,01 mg/kgKG**, Amiodaron **5 mg/kgKG**.',
      'Neugeborene zuerst mit **Raumluft** beatmen; FiO₂ erst bei Kompressionen bzw. schlechter SpO₂ steigern.',
      'Wärmeerhalt ist beim Neugeborenen Therapie: Ziel 36,5–37,5 °C.',
      'Eltern betreuen, frühzeitig Kriseninterventionsteam nachfordern.'
    ],
    fallen: [
      'Kind sofort 30 : 2 ohne Initialbeatmung – falsch: Ursache meist hypoxisch, 5 Beatmungen und 15 : 2.',
      'Bradykardie < 60/min beim Säugling „hat ja noch Puls“ – falsch: mit Hypoxiezeichen Thoraxkompressionen beginnen.',
      'Neugeborenes routinemäßig absaugen oder sofort 100 % O₂ – falsch: verzögert Spontanatmung bzw. Hyperoxie schadet.',
      'SpO₂ am Fuß messen – falsch: präduktal an der rechten Hand.'
    ],
    links: [['algo', 'pls'], ['algo', 'neugeborene'], ['algo', 'nls'], ['mega', 'kind'], ['mega', 'saeugling'], ['med', 'adre'], ['med', 'amiodaron'], ['score', 'apgar'], ['fall', 'geburt'], ['fall', 'geburt2'], ['fall', 'fieberkrampf']],
    quellen: ['SAA/BPR 2025, PDF-S. 87–92', 'Prüfungswissen Kap. 9, PDF-S. 275–277']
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
      { t: 'Abweichende Angaben in den Quellen', tab: [['Punkt', 'SAA/BPR 2025 (gilt)', 'Lehrbuch (nachrangig)'],
        ['etCO₂ nach ROSC', '35–45 mmHg', 'Prüfungswissen: 35–40 mmHg'],
        ['Temperatur', 'messen, Fieber > 38 °C behandeln; Ziel 32–36 °C', 'Prüfungswissen: KKT 32–36 °C halten, > 37,6 °C vermeiden']], q: 'SAA/BPR 2025, PDF-S. 93–94; Prüfungswissen Kap. 9, PDF-S. 273' }
    ],
    merke: [
      'Post-ROSC = **ABCDE** mit Zielwerten: etCO₂ 35–45, SpO₂ 94–98, RRsys > 100, BZ 70–180.',
      'Nach ROSC **nicht hyperventilieren** und **nicht 100 % SpO₂** anstreben.',
      'BZ wird **bei jeder Reanimation** gemessen.',
      '12-Kanal-EKG nach ROSC: STEMI / OMI? → PCI-Klinik voranmelden.',
      'Keine neurologische Prognose an der Einsatzstelle.'
    ],
    fallen: [
      'Nach ROSC FiO₂ 1,0 und SpO₂ 100 % lassen – falsch: Normoxämie 94–98 %.',
      'Nach ROSC mit hoher Frequenz beatmen – falsch: Normokapnie 35–45 mmHg, AF ca. 12/min.',
      'Den nächstgelegenen Grundversorger anfahren, weil er näher ist – oft falsch: geeignete Klinik / Cardiac Arrest Center nach Zuweisungskonzept.',
      'RR nur einmal messen – falsch: alle 1–3 Minuten, Ziel RRsys > 100 mmHg.'
    ],
    links: [['algo', 'postrosc'], ['algo', 'als'], ['mega', 'vf'], ['med', 'sauerstoff'], ['med', 'vel'], ['med', 'glukose'], ['score', 'gcs'], ['fall', 'stemi'], ['ekg', 'stemi']],
    quellen: ['SAA/BPR 2025, PDF-S. 93–94', 'Prüfungswissen Kap. 9, PDF-S. 273–274']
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
  ['tf5-rosc', 'Welche Angabe gilt für etCO₂ nach ROSC, wenn Lehrbuch und BPR abweichen?', ['35–45 mmHg (BPR)', '35–40 mmHg ist die verbindliche Vorgabe', 'unter 30 mmHg', 'über 50 mmHg'], [0], 'SAA/BPR 2025 geht vor; Prüfungswissen nennt 35–40 mmHg.', 'SAA/BPR 2025, PDF-S. 93–94']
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
  ['tf5-rosc', 'Neurologische Prognose nach ROSC?', ['im Rettungsdienst in der Regel nicht möglich', 'keine Therapieentscheidung nach Pupillen / GCS an der Einsatzstelle'], 'SAA/BPR 2025, PDF-S. 94']
);
