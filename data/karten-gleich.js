/* EinsatzTrainer – gleiche Karteikarten zusammenlegen (Fahrplan Schritt 36.3, entschieden 14.12.2026)
 * Eine Karte je Fakt: [behaltene Karte, gleiche Karte, …] (Karten-ids; finden + ansehen: node tests/doppelte.js).
 * Die behaltene Karte erscheint in JEDEM Themenfeld / Deck der Gruppe, im gemischten Plan einmal; Lernstand:
 * der stärkere bleibt (mehr Wiederholungen, bei Gleichstand späteres Fälligkeitsdatum). Quizfragen bleiben alle.
 * Behalten wird die Karte mit SAA/BPR-Wortlaut bzw. der vollständigsten Rückseite.
 * Gleiche Quizfrage in zwei Themenfeldern: nur einmal anlegen und das zweite Unterthema als 7. Feld nennen (['tf4-ekg'], js/luecken.js QUIZ_ALT).
 * Ändert sich der Text einer Karte, ändert sich ihre id → der Selbsttest (8zy) meldet ids, die es nicht mehr gibt.
 */
window.ET_KARTEN_GLEICH = [
  ['kt1oftkg8', 'kqz64893', 'kq1ta8yx2'],    // CPAP / NIV Kontraindikationen (ganze SAA-Liste)
  ['kqq66s28', 'kq1clmo2', 'kq1dt3rmc'],     // Silent Chest
  ['kt1tkrrcl', 'kq5tm4i4', 'kq1dywox'],     // Lagekontrolle Tubus / EGA: sicher nur Kapnografie
  ['kqaqkov8', 'kqpp5biq'],                 // Kardiales Lungenödem: Zeichen
  ['ktoq82hz', 'kq14wfgwf'],                 // Instabilitätszeichen Brady / Tachy (BPR, mit HF < 40)
  ['kq1w9t0ey', 'kqfoap6g'],                 // Status epilepticus
  ['kq1t0i0vm', 'kq1qwxe0x', 'kq1smcs2p'],   // Beckenschlinge (SAA)
  ['ktg35tzi', 'kqzf5i4g', 'kqd4ra8', 'kt1xiy1pp'],   // tödliche Trias (mit < 35 °C + Maßnahmen)
  ['kqcwhpku', 'ktv7ev7m'],                  // Cushing-Trias
  ['kq1bj0j9w', 'kqk2v1x2'],                 // DMS vor / nach Schienung
  ['kqt8olee', 'kq1ns206i'],                 // zerebraler Perfusionsdruck
  ['kt1m2f8ld', 'kqa9la7c'],                 // Voranmeldung
  ['ktqdxo6m', 'kqm590vg', 'ka-postrosc-1'], // Beatmung nach ROSC (BPR)
  ['ks-befast-10', 'kqd9qf1s'],              // Voranmeldung Stroke Unit
  ['kt1eql9eu', 'kq1eoq6tr'],                // Einwilligungsfähigkeit (BPR)
  ['kt1f774pf', 'kt6ww6jr'],                 // Epidural- vs. Subduralhämatom
  ['kt9l9ews', 'kt9lu75j'],                  // SINNHAFT
  ['ka-als-6', 'ktkng0nz'],                  // 4 Hs und HITS
  ['ks-nexus-1', 'kt88mhcv', 'ktnica6r'],    // NEXUS-Kriterien
  ['kc-v-copd', 'kc-v-asthma'],              // BPR Bronchialobstruktion: Vorgehen (COPD-Fall hat die ganze Liste)
  ['kq18nlqut', 'ktudabec'],                 // SAA Externe Schrittmacheranlage: Einstellungen (mit Elektrodenlage)
  ['kc-v-dehydratation', 'kq1xyfp1v'],       // BPR Dehydratation: Vorgehen
  ['kq1p7jjja', 'kt1ettpca'],                // i.o.-Zugang Kontraindikationen (SAA)
  ['kq1v8rkf0', 'kt1u3ke8x'],                // i.m.-Injektion Kontraindikationen (SAA)
  ['ka-als-0', 'kt72l9v2', 'kq5jfeds'],      // ALS: Start der Herzdruckmassage
  ['ka-pls-7', 'ktkko541'],                  // PLS: Beatmungsfrequenz nach Intubation
  // Schritt 36.4 (14.12.2026): ähnliche Paare TF1–5 (tests/doppelte.js tf1 … tf5)
  ['kq19hqw3u', 'kqfubyjb'],                 // Herzzeitvolumen
  ['kt1sf2h02', 'kq11caopx', 'kq13d04u5', 'kq69v6tw'],   // β1-Wirkungen am Herzen
  ['kt1xmmimr', 'ktj91y2w'],                 // neurogener vs. hämorrhagischer / hypovolämischer Schock
  ['kq1fyyuc1', 'kql8qj0v'],                 // Fremdkörper, Patient wird bewusstlos
  ['kt44u3c0', 'ktfkmng5'],                  // Pseudokrupp vs. Epiglottitis
  ['ks-spesi-4', 'kqiz1bd1', 'kq1j2gyhs'],   // Heparin bei V. a. LAE (Wells ≥ 5 + sPESI ≥ 1, mit Dosis)
  ['kqtw56h1', 'kq135qc16', 'kq1fuhw5f', 'kq1hmg7lf', 'ks-qsofa-0', 'ktse2bn9'],   // qSOFA-Kriterien (BPR Sepsis, mit > / ≥-Hinweis)
  ['ks-spesi-1', 'kqs2anic', 'kq1l2hmi4'],   // sPESI: HF ≥ 110
  ['kt16va4ah', 'kqo8lqyf'],                 // 10-for-10
  ['kt1elbmq3', 'kt1glv3s7'],                // BE-FAST
  ['kt17dl2un', 'kt71yih8', 'ks-befast-7'],  // BPR Schlaganfall: Blutdruck (ab wann, womit, Ziel)
  ['kq29v7b4', 'kq1tedltu'],                 // 12-Kanal-EKG in 10 min
  ['kt1cr5p5u', 'kq14ud036'],                // hohe spitze T-Wellen: DD
  ['kb-acs-k3', 'kt1xgou65'],                // BPR ACS: Medikamente mit Dosis
  ['kq1k5bck', 'kq9qtz7e', 'kt64915p'],      // Epinephrin bei instabiler Bradykardie (SAA)
  ['kt1059ljn', 'ka-schock-2'],              // 4 Schockformen (mit Beispielen)
  ['kqn9i3db', 'ktjbllmg'],                  // Breitkomplextachykardie = VT bis zum Beweis
  ['kt1k8614g', 'kqfl4zw8'],                 // Glyceroltrinitrat: Kontraindikationen
  ['kq1meauj5', 'kt8yr6lj'],                 // Killip
  ['ka-schock-0', 'ktjwcaqt'],               // BPR Schock: Schockzeichen
  ['kb-arterie-k1', 'kqnxdiyr'],             // 6 P nach Pratt
  ['kt1v0fhbz', 'kq1bfg0ap'],                // 3-Phasen-Modell
  ['kq10qc6h0', 'kt67gozl'],                 // 4-E-Regel Thorakotomie
  ['kq1jmqxic', 'kq1giup2z', 'ka-pls-8'],    // i.o. beim Kind (BPR PLS)
  ['kt1dkdg6d', 'kq4cnt7b'],                 // Post-ROSC „C“
  ['kqd166su', 'kqx3j1kt', 'kt1xi1eq9'],     // § 2a NotSanG
  ['kq1pjpi2q', 'ktyhchkx'],                 // Fall nach ROSC 80 kg: Beatmung
  ['ka-nls-1', 'kq13gfw3s'],                 // NLS: Start Thoraxkompressionen
  ['ka-postrosc-4', 'ktv7vh44'],             // Lagerung nach ROSC
  ['kt16sgg0d', 'kqz5vz90'],                 // keine eisgekühlten Infusionen nach ROSC
  ['kt1ds7wbq', 'kq40vmtw'],                 // ERC 2025: Ziele nach ROSC
  ['kt1kmftoy', 'kt16s049x', 'kq1jwgkxx'],   // präduktale SpO₂ nach Geburt
  ['kt15waqn2', 'kt11nih5t'],                // Bergungstod / Afterdrop
  // Schritt 36.4, zweiter Durchgang mit Schwelle 0,45 (anders formulierte gleiche Fragen)
  ['kq1ktuv7v', 'kq1p1nl4m'],                // Atemzugvolumen
  ['kq1v3l4a7', 'kq1qijgv1'],                // ATP der anaeroben Glykolyse
  ['kq178nj04', 'kq1fi0ajb'],                // engste Stelle des kindlichen Atemwegs
  ['kqprgab7', 'kq1jc16wm'],                 // Epiglottitis statt Pseudokrupp
  ['kti73y6t', 'kq1nviwmx', 'ka-dyspnoe-2'], // CPAP vs. NIV
  ['kq9qkn7t', 'kqw06h0s'],                  // SINNHAFT: F – Fazit
  ['ks-apgar-0', 'kqkth8jj'],                // APGAR-Zeitpunkte
  ['kq1h6hdpn', 'kqz237pt'],                 // Reihenfolge Abdomen-Untersuchung (IAPPF)
  ['kqu98y31', 'ks-news2-11'],               // BPR Sepsis: Zielwerte
  ['kb-schlaganfall-k2', 'ks-befast-6'],     // BPR Schlaganfall: Pflicht-DD
  ['kt1e5buvb', 'kti5fkv8', 'kqchlif1'],     // BPR Sepsis: Screening, Maßnahmen, Ziele
  ['kt1j4heyx', 'kq1v2i8ae'],                // EKG-Befundung: Reihenfolge
  ['kt14rsokd', 'kq1wxtmbb'],                // EKG-Normalzeiten
  ['kt1ilhgya', 'kq1egvyq0'],                // modifiziertes Valsalva
  ['ka-als-4', 'kqks65zp'],                  // Epinephrin bei Asystolie / PEA
  ['kqvnwx4s', 'kq12e7p81'],                 // Reanimation bei Hypothermie < 30 °C
  ['kt134ankq', 'kqfsfc7n'],                 // Post-ROSC-Zielwerte (BPR)
  ['kqhoc57s', 'ka-als-11'],                 // BPR ALS: Beatmungswerte
  ['kq1iaqynm', 'ka-neugeborene-1'],         // Abnabeln
  ['ktieimab', 'kq16rv766'],                 // NLS: Epinephrin
  ['kt1jrhpxv', 'kqjgpyzu'],                 // neurologische Prognose nach ROSC
  ['kq1ov0vno', 'ktkv10ez'],                 // Transport unter laufender CPR
  ['kq99jag0', 'kq19cn3hh'],                 // Postreanimationssyndrom
  // Schritt 36.5 (14.12.2026): TF6–10
  ['ktml341t', 'kqo6u1zn'],                  // Epinephrin i.m. bei Anaphylaxie (SAA)
  ['kt1flef0x', 'kq1poznpd', 'kqcyvsvz'],    // HHS
  ['kq1vg8o3t', 'kt17ra9hy'],                // kein Insulin im Rettungsdienst
  ['kt13ay7kh', 'kq1r1whwn'],                // BPR Hyperglykämie: Maßnahmen
  ['kt1vvzqkk', 'kt1k2cn42'],                // BPR Schmerzen: Stufen nach NRS
  ['kq1jceacg', 'ktsounck'],                 // konvulsive Synkope vs. Grand mal
  ['kt1ul3cw3', 'kq1ovfanf'],                // Anaphylaxie: Sofortmaßnahmen (Leitlinie)
  ['kq1lfop4o', 'kq1yedcn5'],                // Tourniquet nach SAA
  ['kqeqhvkn', 'kq8ly991'],                  // Tranexamsäure nach SAA
  ['kt1f3eiz9', 'kq1mpv0uj'],                // Schockraum-Kriterien Vitalwerte
  ['kt1q6ho0q', 'ka-blutung-1', 'ktnx7hao'], // BPR kritische Blutung: Extremität
  ['kqbtvpnv', 'kt144ld5j'],                 // Blutdruckziel bei unstillbarer Blutung (mit Kind / Schwangere)
  ['kqg3kbdi', 'kt1l8ixxm', 'ks-gcs-6', 'kqse5u41'],   // SHT-Einteilung nach GCS (SAA)
  ['kb-hypothermie-k1', 'kt1j4wqe0'],        // Hypothermie-Stadien
  ['kq1ejc7uc', 'kqs3t0l0'],                 // Placenta praevia vs. vorzeitige Lösung
  ['ktlcoglb', 'kq9g0zw4'],                  // KI gegen Geburt vor Ort
  ['kc-v-krupp', 'kq84rkzb'],                // BPR Obstruktion obere Atemwege Kind
  ['kt10qcs6g', 'kq1l08bhs'],                // SAA-KI in der Schwangerschaft
  ['kt7yss8g', 'kq149js23'],                 // PSA bei biologischen Gefahren
  ['kthz1tld', 'kqq1bqw9'],                  // i.v.-Zugang: KI (SAA)
  ['kqx3iodq', 'kt1ea9ult'],                 // 6-R-Regel
  ['kq1a1z1qg', 'ka-als-9', 'kqa39q1q'],     // i.o. beim Erwachsenen (ALS)
  ['kq7zc82p', 'ka-schmerzen-2'],            // NRS ≥ 9
  ['kt68zf81', 'kq1gfijl4'],                 // First-Pass-Effekt
  // Schritt 36.5: Krankheitsbilder / Algorithmen / Fälle
  ['kb-aorta-k1', 'kc-z-aorta', 'ka-brustschmerz-3', 'kq1rp2obw'],   // akutes Aortensyndrom: Hinweise (BPR)
  ['kb-hypertensiv-k1', 'kc-z-hypertensiv'], // hypertensiver Notfall: Symptome (BPR)
  ['kb-polytrauma-b7', 'kb-tca-b7'],         // § 2a NotSanG + § 13 Abs. 1b BtMG
  // Schritt 36.5, Schwelle 0,4
  ['kq1cnaqg5', 'kt1nkpvtm'],                // Fremdkörper Säugling
  ['kqc3wl6j', 'kq1aaxipu'],                 // Schlaganfall: ab welchem RR senken
  ['kb-sht-b1', 'kb-organtrauma-b1'],        // Monro-Kellie + CPP beim schweren SHT
  ['kq1nxzlbl', 'kqtcpk47'],                 // Na⁺/K⁺-ATPase
  ['kqtxh0wp', 'kt1noo99y'],                 // O₂ beim ACS (BPR 94–96 % vs. SAA 92–96 %)
  ['kqfnfkwm', 'ka-als-7'],                  // Hands-off-Zeit
  ['kq1jpc2v6', 'kqxabzno'],                 // fast flache Linie unter CPR
  ['kq1857m0m', 'ktwsehf8'],                 // AAAA-C-EEEE
  ['kq1vgxyp', 'kt1471bzb'],                 // Bronchialobstruktion: Medikamente (SAA)
  ['kq1hc2sij', 'kq16rwpjo'],                // COPD: Ziel-SpO₂
  ['kq1uhsnb2', 'kt1int7nl'],                // STEMI-Kriterien
  ['kq1rjjhar', 'kqu0gp30'],                 // nach Naloxon überwachen
  ['kt11e9c72', 'kqew1u29'],                 // 5 Kardinalsymptome der Entzündung
  ['ktokpb2g', 'kqpktgvs'],                  // Pulsoxymetrie unzuverlässig
  ['kq1mti9lx', 'kt1xq2iqz'],                // Überdruckbeatmung und Kreislauf
  ['kq1h8ij64', 'kt15uquj9'],                // Hypothermie 27,6 °C, VF nach 3 Schocks
  ['kt15ij9t5', 'kq9x3tke'],                 // Krampfanfall Kind: Repetition (BPR + SAA je Weg)
  ['ktuii2bj', 'kq1k7uygy'],                 // Vorbereitung Analgosedierung
  ['kb-brady-k3', 'ktz6bqxp'],               // instabile Bradykardie: Stufentherapie
  ['kt64ifc7', 'kt1t86h8n'],                 // kardiogener Schock: Was tust du?
  ['kq1calz4l', 'ktkmg4nu'],                 // infarktbedingter kardiogener Schock: Revaskularisation
  ['kb-lae-k3', 'ks-spesi-0'],               // sPESI-Kriterien
  ['kt1scxlrs', 'kc-v-lungenoedem'],         // kardiales Lungenödem: Therapie / Vorgehen
  ['kt1hkhzs2', 'kc-v-verbrennung'],         // BPR Thermische Verletzungen
  ['ktzzhrac', 'kqyiwwbw']                   // Waterhouse-Friderichsen-Syndrom (Schritt 40)
];
