/* EinsatzTrainer – gleiche Karteikarten zusammenlegen (Fahrplan Schritt 36.3, entschieden 14.12.2026)
 * Eine Karte je Fakt: [behaltene Karte, gleiche Karte, …] (Karten-ids; finden + ansehen: node tests/doppelte.js).
 * Die behaltene Karte erscheint in JEDEM Themenfeld / Deck der Gruppe, im gemischten Plan einmal; Lernstand:
 * der stärkere bleibt (mehr Wiederholungen, bei Gleichstand späteres Fälligkeitsdatum). Quizfragen bleiben alle.
 * Behalten wird die Karte mit SAA/BPR-Wortlaut bzw. der vollständigsten Rückseite.
 * Ändert sich der Text einer Karte, ändert sich ihre id → der Selbsttest (8zy) meldet ids, die es nicht mehr gibt.
 */
window.ET_KARTEN_GLEICH = [
  ['kt1oftkg8', 'kqz64893', 'kq1ta8yx2'],    // CPAP / NIV Kontraindikationen (ganze SAA-Liste)
  ['kqq66s28', 'kq1clmo2'],                  // Silent Chest
  ['kquafz7p', 'kqgwvyde'],                  // EKG bei Hyperkaliämie (mit P-Verlust, Sinuswelle)
  ['ktoq82hz', 'kq14wfgwf'],                 // Instabilitätszeichen Brady / Tachy (BPR, mit HF < 40)
  ['kq1w9t0ey', 'kqfoap6g'],                 // Status epilepticus
  ['kq1t0i0vm', 'kq1qwxe0x', 'kq1smcs2p'],   // Beckenschlinge (SAA)
  ['kqzf5i4g', 'kqd4ra8'],                   // tödliche Trias
  ['kqcwhpku', 'kq10ofb8q'],                 // Cushing-Trias
  ['kq1bj0j9w', 'kqk2v1x2'],                 // DMS vor / nach Schienung
  ['kqt8olee', 'kq1ns206i'],                 // zerebraler Perfusionsdruck
  ['kt1m2f8ld', 'kqa9la7c'],                 // Voranmeldung
  ['ktqdxo6m', 'kqm590vg'],                  // Beatmung nach ROSC (BPR)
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
  ['ka-pls-7', 'ktkko541']                   // PLS: Beatmungsfrequenz nach Intubation
];
