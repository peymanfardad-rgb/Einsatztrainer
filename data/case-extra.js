/* Zusatzfelder je Fall (Fahrplan Schritt 25, Teil 3) – EINE Tabelle zum Prüfen und Ergänzen.
 * Wird beim Laden in die Fälle gemischt (js/faelle.js). Neue Fälle: hier eine Zeile ergänzen (Selbsttest prüft Vollständigkeit).
 *   krit   endgültige Einschätzung nach dem xABCDE (Zustand beim Eintreffen): 'kritisch' (ABCDE-Problem) | 'zeitkritisch' (ABC stabil, aber zeitkritisches Krankheitsbild) | 'nicht' (nicht kritisch)
 *   pn     true = im Ersteindruck ist auch „potenziell nicht kritisch“ richtig („potenziell kritisch“ gilt immer als richtig, Prüfungswissen Kap. 2)
 *   lag    Lagerung: ok = Maßnahmen-ids, die als richtige Lagerung zählen; bad = { id: 'Begründung' } (falsche Lagerung)
 *   agb    true = Absaugbereitschaft Pflicht (zusätzlich automatisch bei GCS ≤ 12)
 *   meds   Hausmedikation aus dem SAMPLER-Text (Wirkstoff, Handelsname in Klammern) – Vorbereitung Hausmedikations-Quiz (Phase 3)
 *   sb     true = V.a. Schädelbasis- / Mittelgesichtsverletzung → Wendl-Tubus: Vorsicht (keine absolute KI, Prüfungswissen 11.4.4)
 *   reflex Schutzreflexe fest vorgeben ('vorhanden' | 'abgeschwächt' | 'erloschen'), sonst aus dem aktuellen GCS
 *   kapnoForm 'obstruktiv' = Kapnografie-Kurve ohne Plateau („Haifischflosse“, COPD / Asthma); sonst normale Kurve mit Plateau
 *   paceThr  Stromstärke (mA), ab der der Schrittmacher Captures auslöst (Energie selbst eingeben; Standard 55 mA)
 * Lagerung nach SAA/BPR 2025 und Lehrbuch-Standard; maßgeblich bleiben SAA/BPR und dein ÄLRD.
 */
window.ET_CASE_EXTRA = {
  // ---------------- Herz & Kreislauf
  stemi: { krit: 'kritisch', lag: { ok: ['ohl', 'ohl_leicht', 'herzbett'], bad: { schocklage: 'ACS ohne Schock: Beine hoch erhöht die Vorlast – Oberkörper leicht hoch.' } }, meds: ['Ramipril', 'Atorvastatin'] },
  rechtsherz: { krit: 'kritisch', lag: { ok: ['flach', 'ohl_leicht', 'schocklage'], bad: { herzbett: 'Rechtsherzinfarkt ist vorlastabhängig: Beine tief senkt die Vorlast.' } }, meds: ['Ramipril', 'Metformin'] },
  endokarditis: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl'], bad: { herzbett: 'Sepsis mit RR 94/58: Beine tief senkt die Vorlast weiter.', schocklage: 'Lungenstauung: Beine hoch verstärkt die Atemnot.' } }, meds: ['Ramipril', 'Torasemid'] },
  myokarditis: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'flach'], bad: { schocklage: 'Beginnende Linksherzinsuffizienz: Beine hoch verstärkt die Stauung.' } }, meds: [] },
  tamponade: { krit: 'kritisch', lag: { ok: ['flach', 'ohl_leicht'], bad: { herzbett: 'Tamponade: Beine tief senkt die Vorlast – der rechte Ventrikel braucht jede Füllung.', schocklage: 'Tamponade mit Luftnot: Beine hoch entlastet den Herzbeutel nicht und verstärkt die Atemnot.' } }, meds: ['Ibuprofen'] },
  kardiogen: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl'], bad: { herzbett: 'Kardiogener Schock: keine Vorlastsenkung (Beine tief).', schocklage: 'Lungenstauung: Beine hoch verstärkt die Atemnot.' } }, meds: ['ASS', 'Simvastatin'] },
  lungenoedem: { krit: 'kritisch', lag: { ok: ['herzbett', 'ohl'], bad: { schocklage: 'Lungenödem: Beine hoch erhöht die Vorlast.', flach: 'Lungenödem: Flachlagerung verstärkt die Atemnot.' } }, meds: ['Torasemid', 'Ramipril', 'Bisoprolol'] },
  brady: { krit: 'kritisch', lag: { ok: ['flach', 'schocklage'], bad: {} }, meds: ['Bisoprolol', 'Ramipril', 'Spironolacton', 'Kalium (Brausetablette)'] },
  tachy: { krit: 'kritisch', lag: { ok: ['flach', 'schocklage'], bad: { ohl: 'Bewusstseinsgetrübt und Schock: nicht aufsetzen.' } }, meds: ['ASS', 'Bisoprolol', 'Atorvastatin'] },
  aorta: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl'], bad: { schocklage: 'Hypertensive Dissektion: keine Beine-hoch-Lage.' } }, meds: ['Candesartan'] },
  arterie: { krit: 'zeitkritisch', pn: true, lag: { ok: ['tieflage'], bad: { hochlage: 'Arterieller Verschluss: Hochlagern verschlechtert die Restdurchblutung.', schocklage: 'Arterieller Verschluss: Bein tief, nicht hoch.' } }, meds: ['Apixaban (seit 5 Tagen pausiert)', 'Bisoprolol'] },
  hypertensiv: { krit: 'kritisch', lag: { ok: ['ohl', 'ohl_leicht'], bad: { schocklage: 'Hypertensiver Notfall: Oberkörper hoch, keine Beine-hoch-Lage.' } }, meds: ['Amlodipin', 'Ramipril'] },
  // ---------------- Atmung
  asthma: { kapnoForm: 'obstruktiv', krit: 'kritisch', lag: { ok: ['ohl'], bad: { schocklage: 'Asthmaanfall: sitzend (Kutschersitz), nicht flach.', flach: 'Asthmaanfall: Flachlagerung verstärkt die Atemnot.' } }, meds: ['Salbutamol', 'Budesonid/Formoterol'] },
  copd: { kapnoForm: 'obstruktiv', krit: 'kritisch', lag: { ok: ['ohl'], bad: { schocklage: 'COPD-Exazerbation: sitzend, nicht flach.', flach: 'COPD-Exazerbation: Flachlagerung verstärkt die Atemnot.' } }, meds: ['Tiotropium', 'Formoterol', 'Salbutamol'] },
  fremdkoerper: { krit: 'kritisch', agb: true, lag: { ok: ['ohl'], bad: { flach: 'Wacher Patient mit Atemwegsverlegung: aufrecht lassen.' } }, meds: ['Ramipril'] },
  aproblem: { krit: 'kritisch', agb: true, lag: { ok: ['ohl'], bad: { schocklage: 'Schwellung der oberen Atemwege: Oberkörper hoch.', flach: 'Schwellung der oberen Atemwege: nicht flach lagern.' } }, meds: ['Ramipril', 'Amlodipin'] },
  tracheo: { krit: 'kritisch', agb: true, lag: { ok: ['ohl'], bad: { flach: 'Atemnot: Oberkörper hoch.', schocklage: 'Atemnot: Oberkörper hoch.' } }, meds: ['Levothyroxin'] },
  lae: { krit: 'kritisch', lag: { ok: ['ohl', 'ohl_leicht'], bad: {} }, meds: ['Orale Kontrazeptiva (Pille)', 'Heparin s.c. (3 Tage vergessen)'] },
  lae2: { krit: 'kritisch', lag: { ok: ['ohl_leicht'], bad: { schocklage: 'Schock mit Atemnot: Flachlagerung verstärkt die Atemnot.' } }, meds: ['Orale Kontrazeptiva (Pille)', 'Ibuprofen'] },
  hypervent: { krit: 'nicht', lag: { ok: ['ohl', 'ohl_leicht'], bad: {} }, meds: ['Orale Kontrazeptiva (Pille)'] },
  spannungspneu: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl', 'flach'], bad: {} }, meds: [] },
  // ---------------- Neurologie
  stroke: { krit: 'zeitkritisch', agb: true, lag: { ok: ['ohl', 'ohl_leicht'], bad: { schocklage: 'Schlaganfall: 30° Oberkörper, keine Kopftieflage.' } }, meds: ['Apixaban', 'Metoprolol'] },
  stroke2: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl', 'seitenlage'], bad: { schocklage: 'Schlaganfall mit Hypertonie: keine Kopftieflage.' } }, meds: ['Hydrochlorothiazid (Esidrix)', 'Ramipril (Delix)'] },
  icb: { krit: 'kritisch', agb: true, lag: { ok: ['ohl', 'ohl_leicht', 'seitenlage'], bad: { schocklage: 'Hirndruck: Beine hoch / Kopftieflage behindert den venösen Abfluss.', flach: 'Hirndruck: Oberkörper 30°, nicht flach.' } }, meds: ['Ramipril', 'Bisoprolol', 'Apixaban (Eliquis)'] },
  sab: { krit: 'kritisch', agb: true, lag: { ok: ['ohl', 'ohl_leicht'], bad: { schocklage: 'SAB: Beine hoch / Kopftieflage erhöht den Hirndruck.' } }, meds: [] },
  krampf: { krit: 'kritisch', lag: { ok: ['seitenlage'], bad: { schocklage: 'Krampfanfall: nach dem Anfall stabile Seitenlage.' } }, meds: ['Levetiracetam (die letzten Tage vergessen)'] },
  // ---------------- Stoffwechsel
  hypo: { krit: 'kritisch', agb: true, lag: { ok: ['seitenlage', 'flach', 'ohl_leicht'], bad: {} }, meds: ['Glibenclamid', 'Metformin', 'Bisoprolol'] },
  hyperglyk: { krit: 'kritisch', agb: true, lag: { ok: ['ohl_leicht', 'flach', 'seitenlage'], bad: {} }, meds: [] },
  dka2: { krit: 'kritisch', lag: { ok: ['seitenlage', 'flach'], bad: {} }, meds: ['Paracetamol-Kombination (Grippostad)', 'ASS (Aspirin plus C)'] },
  dehydratation: { krit: 'kritisch', lag: { ok: ['flach', 'ohl_leicht', 'schocklage'], bad: {} }, meds: ['Torasemid', 'Ramipril', 'Donepezil'] },
  // ---------------- Infektion
  sepsis: { krit: 'kritisch', lag: { ok: ['flach', 'schocklage'], bad: { ohl: 'Septischer Kreislauf (RR 88): nicht aufsetzen.' } }, meds: ['Tamsulosin', 'Metformin', 'Ramipril'] },
  sepsis2: { krit: 'kritisch', lag: { ok: ['seitenlage', 'flach', 'schocklage'], bad: {} }, meds: [] },
  pflegeheim: { kapnoForm: 'obstruktiv', krit: 'kritisch', lag: { ok: ['ohl'], bad: { schocklage: 'COPD mit Atemnot: Oberkörper hoch.' } }, meds: ['Salbutamol', 'Tiotropium', 'Metformin', 'Metoprolol', 'Magnesium/Kalium'] },
  // ---------------- Toxikologie & Allergie
  anaphylaxie: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'schocklage', 'flach'], bad: { ohl: 'Anaphylaktischer Schock: aufrechtes Sitzen kann zum Kreislaufstillstand führen.' } }, meds: [] },
  opioid: { krit: 'kritisch', lag: { ok: ['flach'], bad: {} }, meds: ['Methadon (Substitution)'] },
  co: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'flach', 'ohl'], bad: {} }, meds: [] },
  alkylphosphat: { krit: 'kritisch', agb: true, lag: { ok: ['ohl', 'ohl_leicht', 'seitenlage'], bad: { flach: 'Bronchorrhoe: flache Rückenlage erhöht die Aspirationsgefahr.' } }, meds: ['Ramipril'] },
  // ---------------- Abdomen
  kolik: { krit: 'nicht', pn: true, lag: { ok: ['knierolle'], bad: {} }, meds: [] },
  // ---------------- Gynäkologie & Geburtshilfe
  geburt: { krit: 'zeitkritisch', pn: true, lag: { ok: ['linksseite', 'geb_vorb'], bad: { flach: 'Schwangere ab der 20. SSW nicht flach auf den Rücken (V.-cava-Kompression).' } }, meds: ['Eisen', 'Folsäure'] },
  geburt2: { krit: 'zeitkritisch', pn: true, lag: { ok: ['linksseite', 'geb_vorb'], bad: { flach: 'Schwangere ab der 20. SSW nicht flach auf den Rücken (V.-cava-Kompression).' } }, meds: ['Methadon (Substitution)'] },
  eklampsie: { krit: 'kritisch', lag: { ok: ['linksseite', 'seitenlage'], bad: { schocklage: 'Schwangere: Linksseitenlage statt Rückenlage.', flach: 'Schwangere: Linksseitenlage statt Rückenlage.' } }, meds: ['Eisen', 'Folsäure'] },
  venacava: { krit: 'kritisch', lag: { ok: ['linksseite', 'seitenlage'], bad: { flach: 'V.-cava-Kompression: Rückenlage ist die Ursache – Linksseitenlage.' } }, meds: ['Eisen'] },
  praevia: { krit: 'kritisch', lag: { ok: ['linksseite', 'seitenlage'], bad: { flach: 'Ab der 20. SSW Linksseitenlage statt Rückenlage.' } }, meds: ['Eisen'] },
  atonie: { krit: 'kritisch', lag: { ok: ['schocklage', 'flach'], bad: {} }, meds: ['Eisen'] },
  eug: { krit: 'kritisch', lag: { ok: ['schocklage', 'flach'], bad: {} }, meds: [] },
  nabelschnur: { krit: 'kritisch', lag: { ok: ['beckenhoch'], bad: { flach: 'Nabelschnurvorfall: Beckenhochlagerung entlastet die Nabelschnur.' } }, meds: ['Eisen'] },
  // ---------------- Pädiatrie
  fieberkrampf: { krit: 'kritisch', lag: { ok: ['seitenlage'], bad: {} }, meds: [] },
  krupp: { krit: 'kritisch', lag: { ok: ['ohl'], bad: { schocklage: 'Pseudokrupp: aufrecht (auf dem Schoß der Eltern), nicht hinlegen.', flach: 'Pseudokrupp: aufrecht, nicht hinlegen.' } }, meds: [] },
  epiglottitis: { krit: 'kritisch', agb: true, lag: { ok: ['ohl'], bad: { seitenlage: 'Epiglottitis: sitzend lassen – Hinlegen kann die Atemwege komplett verlegen.', schocklage: 'Epiglottitis: sitzend lassen.', flach: 'Epiglottitis: sitzend lassen.' } }, meds: [] },
  verbrennung_kind: { krit: 'kritisch', agb: true, lag: { ok: ['ohl_leicht', 'ohl', 'flach'], bad: {} }, meds: [] },
  lenker: { krit: 'kritisch', lag: { ok: ['flach', 'vakuum'], bad: { ohl: 'Schockzeichen nach Bauchtrauma: nicht aufsetzen, flach in der Vakuummatratze.' } }, meds: [] },
  kindopioid: { krit: 'kritisch', agb: true, reflex: 'abgeschwächt', lag: { ok: ['flach'], bad: { ohl: 'Bradypnoe und Bewusstseinsstörung: flach lagern und beatmen.' } }, meds: [] },
  // ---------------- Trauma (Prüfungstrainer 2.2, 2.9, 2.10, 3.7)
  beifahrerin: { krit: 'kritisch', lag: { ok: ['flach', 'vakuum'], bad: { ohl: 'Hämorrhagischer Schock: nicht aufsetzen, flach und achsengerecht.' } }, meds: ['Orale Kontrazeptiva (Pille)'] },
  reiter: { krit: 'nicht', pn: true, lag: { ok: ['vakuum', 'flach'], bad: { ohl: 'V.a. Wirbelsäulenverletzung: achsengerecht flach in der Vakuummatratze, nicht aufsetzen.', schocklage: 'Kein Schock: Beine hoch bewegt die Wirbelsäule unnötig.' } }, meds: [] },
  leiter: { krit: 'kritisch', agb: true, sb: true, lag: { ok: ['vakuum', 'flach'], bad: { ohl: 'Schock nach Sturz aus Höhe: flach und achsengerecht.', schocklage: 'Beckentrauma und SHT: keine Beine-hoch-Lage.' } }, meds: [] },
  unterschenkel: { krit: 'nicht', pn: true, lag: { ok: ['flach', 'vakuum'], bad: {} }, meds: [] },
  // ---------------- Trauma
  trauma: { krit: 'kritisch', lag: { ok: ['flach', 'vakuum'], bad: { schocklage: 'Oberschenkelfraktur: Beine nicht anheben, achsengerecht lagern.' } }, meds: [] },
  sht: { krit: 'kritisch', sb: true, lag: { ok: ['ohl_leicht', 'ohl', 'vakuum'], bad: { schocklage: 'SHT: keine Kopftieflage – der Hirndruck steigt.' } }, meds: [] },
  becken: { krit: 'kritisch', lag: { ok: ['vakuum', 'flach'], bad: { schocklage: 'Instabiles Becken: Beine nicht anheben, achsengerecht lagern.' } }, meds: [] },
  wirbelsaeule: { krit: 'kritisch', lag: { ok: ['vakuum', 'flach', 'schocklage'], bad: { ohl: 'HWS-Verletzung: achsengerecht flach immobilisieren.' } }, meds: [] },
  // ---------------- Thermische & Umweltnotfälle
  hypothermie: { krit: 'kritisch', lag: { ok: ['flach', 'immobil'], bad: { ohl: 'Hypothermie: unnötige Lagewechsel vermeiden (Afterdrop, Kammerflimmern).', schocklage: 'Hypothermie: Beine nicht anheben (Afterdrop).' } }, meds: ['Donepezil', 'Ramipril'] },
  strom: { krit: 'nicht', pn: true, lag: { ok: ['flach', 'ohl_leicht', 'ohl'], bad: {} }, meds: [] },
  verbrennung: { krit: 'kritisch', agb: true, lag: { ok: ['ohl_leicht', 'ohl', 'flach'], bad: {} }, meds: [] }
};

/* Endgültige Einschätzung: Begründung je Fall (Impeccable Kritik 13, F2) – erscheint mit der Auflösung nach dem xABCDE und in der Auswertung.
 * Nur Befunde und ABCDE-Buchstabe, keine Diagnose (die fragt die Übergabe ab). Selbsttest prüft Vollständigkeit. */
window.ET_CASE_FLWHY = {
  stemi: 'C-Problem: grau-blass und kaltschweißig (Zentralisation), dazu stärkster Brustschmerz (NRS 8) – auch bei normalem Blutdruck kritisch.',
  hypo: 'D-Problem: verwirrt (GCS 13) und kaltschweißig.',
  asthma: 'B-Problem: spricht nur einzelne Worte, AF 30, SpO₂ 88 %.',
  anaphylaxie: 'A-, B- und C-Problem: heisere Stimme, Atemnot, RR 86/48.',
  stroke: 'Wach, A, B, C stabil – der GCS 12 kommt von der Sprachstörung. Das Krankheitsbild hat ein enges Zeitfenster → zeitkritisch.',
  trauma: '<c>-Problem: spritzende Blutung am Oberschenkel, blass, HF 132 – zuerst die Blutung stoppen.',
  fremdkoerper: 'A-Problem: kann nicht sprechen, Zyanose beginnt, SpO₂ 84 %.',
  aproblem: 'A-Problem: die Schwellung im Mund-Rachen-Raum kann den Atemweg verschließen.',
  aorta: 'C-Problem: kaltschweißig und unruhig bei stärkstem Schmerz.',
  arterie: 'A, B, C stabil, wach – aber das Bein hat ein enges Zeitfenster → zeitkritisch.',
  tracheo: 'A- und B-Problem: Röcheln aus dem Tracheostoma, SpO₂ 80 %, Zyanose.',
  copd: 'B-Problem: Atemhilfsmuskulatur, Lippenbremse, SpO₂ 83 %.',
  dehydratation: 'C- und D-Problem: seit heute verwirrt und schläfrig (GCS 14), Puls 108 bei RR 98/58 (Schockindex > 1), Rekapillarisierung 3 s.',
  geburt: 'Mutter wach, A, B, C stabil – aber die Geburt steht unmittelbar bevor → zeitkritisch.',
  hyperglyk: 'B- und D-Problem: tiefe, schnelle Atmung (AF 30) und eingetrübt (GCS 13), dazu ausgetrocknet.',
  hypertensiv: 'D-Problem: Kopfschmerz und Sehstörung bei RR 236/126.',
  hypothermie: 'D-Problem: GCS 9, kein Kältezittern mehr, AF 10.',
  brady: 'C-Problem: HF 32, RR 78/44, Synkope.',
  tachy: 'C- und D-Problem: HF 192, RR 72/44, GCS 7.',
  opioid: 'B- und D-Problem: AF 4, SpO₂ 76 %, bewusstlos (GCS 5).',
  lungenoedem: 'B-Problem: Rasseln auf Distanz hörbar, SpO₂ 82 %, AF 32.',
  krampf: 'D-Problem: Krampf über 5 Minuten, dazu SpO₂ 85 %.',
  fieberkrampf: 'D-Problem: Krampf über 5 Minuten, SpO₂ 89 %.',
  lae: 'B- und C-Problem: Atemnot, SpO₂ 89 %, HF 118.',
  krupp: 'B-Problem: inspiratorischer Stridor mit Einziehungen – auch wenn das Kind noch wach und kräftig ist.',
  sepsis: 'B-, C- und D-Problem: AF 26, RR 88/50, verwirrt.',
  strom: 'Wach, A, B, C stabil, nur Schmerz in der Hand und Herzklopfen → nicht kritisch. Trotzdem EKG: Rhythmusstörungen können später auftreten.',
  verbrennung: 'E-Problem: großflächige Verbrennung und Unterkühlung durch zu langes Kühlen.',
  rechtsherz: 'C-Problem: blass, kaltschweißig, HF 58, starke Schmerzen.',
  endokarditis: 'B-, C- und D-Problem: Ruhedyspnoe mit SpO₂ 86 %, RR 94/58, marmoriert, leicht verwirrt.',
  myokarditis: 'B- und C-Problem: SpO₂ 89 %, RR 92/58, kaltschweißig, Brustschmerz NRS 7.',
  tamponade: 'B- und C-Problem: Atemnot mit SpO₂ 89 %, RR 88/64, kaltschweißig, gestaute Halsvenen.',
  kardiogen: 'B- und C-Problem: Atemnot mit SpO₂ 86 % und RR 82/54.',
  spannungspneu: 'B- und C-Problem: SpO₂ 82 %, AF 34, RR 78/50.',
  sht: 'A- und D-Problem: bewusstlos (GCS 7), schnarchende Atmung, AF 9.',
  becken: 'C-Problem: HF 128, RR 84/52 nach Sturz aus großer Höhe – Schock ohne sichtbare Blutung.',
  wirbelsaeule: 'C- und D-Problem: Lähmung nach dem Sprung, RR 82/44 bei HF 48.',
  sab: 'D-Problem: plötzlicher stärkster Kopfschmerz, GCS 14, RR 226/118 – kann jederzeit eintrüben.',
  co: 'D-Problem und Gefahr: alle in der Wohnung haben Kopfschmerzen, der Patient ist eingetrübt (GCS 14) – zuerst Eigenschutz.',
  alkylphosphat: 'B- und C-Problem: viel Sekret in den Atemwegen, SpO₂ 86 %, HF 42.',
  epiglottitis: 'A- und B-Problem (PBD): Stridor, Tripod-Haltung, Speichelfluss, Kind auffällig still.',
  eklampsie: 'B- und D-Problem: Krampf, GCS 6, SpO₂ 88 % – zwei Patienten (Mutter und Kind).',
  venacava: 'C-Problem: RR 82/48, HF 122, schwarz vor Augen in Rückenlage.',
  atonie: 'C-Problem: starke Blutung nach der Geburt, HF 128, RR 86/50.',
  praevia: 'C-Problem: Blutung in der Spätschwangerschaft, HF 112 – zwei Patienten (Mutter und Kind).',
  eug: 'C-Problem: Schockzeichen (HF 126, RR 88/56) mit starken Unterbauchschmerzen.',
  kolik: 'Wach, A, B, C stabil – nur starke Schmerzen → nicht kritisch.',
  nabelschnur: 'Die Mutter ist stabil, aber das Kind ist in Lebensgefahr: die Nabelschnur kann abgedrückt werden → kritisch.',
  hypervent: 'Wach, rosig, spricht in kurzen Sätzen, SpO₂ 99 % – Atemnot ohne Sauerstoffmangel → nicht kritisch. Andere Ursachen trotzdem ausschließen.',
  stroke2: 'D-Problem: eingetrübt (GCS 11), dazu Halbseitenzeichen und SpO₂ 92 %.',
  lae2: 'B- und C-Problem: zentrale Zyanose, SpO₂ 82 %, RR 80/60.',
  geburt2: 'Mutter wach, A, B, C stabil – aber Presswehen: das Kind kommt gleich → zeitkritisch.',
  dka2: 'B-, C- und D-Problem: Koma (GCS 3), tiefe, schnelle Atmung, RR 80/60.',
  sepsis2: 'B-, C- und D-Problem: SpO₂ 84 %, RR 70/40, eingetrübt (GCS 10).',
  verbrennung_kind: 'A- und E-Problem: Zeichen eines Inhalationstraumas, großflächige Verbrennung, Unterkühlung.',
  pflegeheim: 'B- und D-Problem: somnolent (GCS 13), AF 32, Lippenzyanose, SpO₂ 88 %.',
  icb: 'D-Problem: zunehmend schläfrig (GCS 12), Halbseitenlähmung, plötzlicher stärkster Kopfschmerz.',
  lenker: 'C-Problem: das Kind ist nach dem Unfall still und blass, HF 132 – ein ruhiges, blasses Kind ist ein Warnzeichen.',
  kindopioid: 'B- und D-Problem: kaum erweckbar (GCS 7), AF 8, bläuliche Lippen.',
  beifahrerin: '<c>-Problem: spritzende Blutung aus der offenen Unterschenkelfraktur, blass, GCS 12.',
  reiter: 'Wach, spricht, rosig, keine Blutung → nicht kritisch. Den Verdacht auf eine Wirbelsäulenverletzung trotzdem ernst nehmen.',
  leiter: 'A-, B-, C- und D-Problem: Blut im Mund mit Schnarchen, SpO₂ 64 %, RR 75/50, GCS 7.',
  unterschenkel: 'Wach, spricht, keine relevante Blutung, A, B, C stabil → nicht kritisch.'
};
