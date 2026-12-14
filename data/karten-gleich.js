/* EinsatzTrainer – gleiche Karteikarten zusammenlegen (Fahrplan Schritt 36.3, entschieden 14.12.2026)
 * Eine Karte je Fakt: [behaltene Karte, gleiche Karte, …] (Karten-ids; finden + ansehen: node tests/doppelte.js).
 * Die behaltene Karte erscheint in JEDEM Themenfeld / Deck der Gruppe, im gemischten Plan einmal; Lernstand:
 * der stärkere bleibt (mehr Wiederholungen, bei Gleichstand späteres Fälligkeitsdatum). Quizfragen bleiben alle.
 * Behalten wird die Karte mit SAA/BPR-Wortlaut bzw. der vollständigsten Rückseite.
 * Ändert sich der Text einer Karte, ändert sich ihre id → der Selbsttest (8zy) meldet ids, die es nicht mehr gibt.
 */
window.ET_KARTEN_GLEICH = [
  ['kt1oftkg8', 'kqz64893', 'kq1ta8yx2'],    // CPAP / NIV Kontraindikationen (ganze SAA-Liste)
  ['kqq66s28', 'kq1clmo2', 'kq1dt3rmc'],     // Silent Chest
  ['kquafz7p', 'kqgwvyde'],                  // EKG bei Hyperkaliämie (mit P-Verlust, Sinuswelle)
  ['ktoq82hz', 'kq14wfgwf'],                 // Instabilitätszeichen Brady / Tachy (BPR, mit HF < 40)
  ['kq1w9t0ey', 'kqfoap6g'],                 // Status epilepticus
  ['kq1t0i0vm', 'kq1qwxe0x', 'kq1smcs2p'],   // Beckenschlinge (SAA)
  ['ktg35tzi', 'kqzf5i4g', 'kqd4ra8', 'kt1xiy1pp'],   // tödliche Trias (mit < 35 °C + Maßnahmen)
  ['kqcwhpku', 'kq10ofb8q', 'ktv7ev7m'],     // Cushing-Trias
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
  ['ka-als-0', 'kt72l9v2'],                  // ALS: Start der Herzdruckmassage
  ['ka-pls-7', 'ktkko541'],                  // PLS: Beatmungsfrequenz nach Intubation
  // Schritt 36.4 (14.12.2026): ähnliche Paare TF1–5 (tests/doppelte.js tf1 … tf5)
  ['kq19hqw3u', 'kqfubyjb'],                 // Herzzeitvolumen
  ['kt1sf2h02', 'kq11caopx', 'kq13d04u5', 'kq69v6tw'],   // β1-Wirkungen am Herzen
  ['kt1xmmimr', 'ktj91y2w'],                 // neurogener vs. hämorrhagischer / hypovolämischer Schock
  ['kq1fyyuc1', 'kql8qj0v'],                 // Fremdkörper, Patient wird bewusstlos
  ['kt44u3c0', 'ktfkmng5'],                  // Pseudokrupp vs. Epiglottitis
  ['ks-spesi-4', 'kqiz1bd1', 'kq1j2gyhs'],   // Heparin bei V. a. LAE (Wells ≥ 5 + sPESI ≥ 1, mit Dosis)
  ['kqtw56h1', 'kq135qc16', 'kq1fuhw5f', 'kq1hmg7lf', 'ks-qsofa-0'],   // qSOFA-Kriterien (BPR Sepsis, mit > / ≥-Hinweis)
  ['ks-spesi-1', 'kqs2anic'],                // sPESI: HF ≥ 110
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
  ['kq1jmqxic', 'kq1giup2z'],                // i.o. beim Kind (BPR PLS)
  ['kt1dkdg6d', 'kq4cnt7b'],                 // Post-ROSC „C“
  ['kqd166su', 'kqx3j1kt'],                  // § 2a NotSanG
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
  ['kti73y6t', 'kq1nviwmx'],                 // CPAP vs. NIV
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
  ['kq99jag0', 'kq19cn3hh']                  // Postreanimationssyndrom
];
