/* Zusatzfelder je Fall (Fahrplan Schritt 25, Teil 3) – EINE Tabelle zum Prüfen und Ergänzen.
 * Wird beim Laden in die Fälle gemischt (js/faelle.js). Neue Fälle: hier eine Zeile ergänzen (Selbsttest prüft Vollständigkeit).
 *   krit   Ersteindruck: 'kritisch' (ABCDE-Problem) | 'zeitkritisch' (ABC stabil, aber zeitkritisches Krankheitsbild) | 'nicht' (nicht kritisch)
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
  kardiogen: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl'], bad: { herzbett: 'Kardiogener Schock: keine Vorlastsenkung (Beine tief).', schocklage: 'Lungenstauung: Beine hoch verstärkt die Atemnot.' } }, meds: ['ASS', 'Simvastatin'] },
  lungenoedem: { krit: 'kritisch', lag: { ok: ['herzbett', 'ohl'], bad: { schocklage: 'Lungenödem: Beine hoch erhöht die Vorlast.', flach: 'Lungenödem: Flachlagerung verstärkt die Atemnot.' } }, meds: ['Torasemid', 'Ramipril', 'Bisoprolol'] },
  brady: { krit: 'kritisch', lag: { ok: ['flach', 'schocklage'], bad: {} }, meds: ['Bisoprolol', 'Ramipril', 'Spironolacton', 'Kalium (Brausetablette)'] },
  tachy: { krit: 'kritisch', lag: { ok: ['flach', 'schocklage'], bad: { ohl: 'Bewusstseinsgetrübt und Schock: nicht aufsetzen.' } }, meds: ['ASS', 'Bisoprolol', 'Atorvastatin'] },
  aorta: { krit: 'kritisch', lag: { ok: ['ohl_leicht', 'ohl'], bad: { schocklage: 'Hypertensive Dissektion: keine Beine-hoch-Lage.' } }, meds: ['Candesartan'] },
  arterie: { krit: 'zeitkritisch', lag: { ok: ['tieflage'], bad: { hochlage: 'Arterieller Verschluss: Hochlagern verschlechtert die Restdurchblutung.', schocklage: 'Arterieller Verschluss: Bein tief, nicht hoch.' } }, meds: ['Apixaban (seit 5 Tagen pausiert)', 'Bisoprolol'] },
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
  dehydratation: { krit: 'nicht', lag: { ok: ['flach', 'ohl_leicht', 'schocklage'], bad: {} }, meds: ['Torasemid', 'Ramipril', 'Donepezil'] },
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
  kolik: { krit: 'nicht', lag: { ok: ['knierolle'], bad: {} }, meds: [] },
  // ---------------- Gynäkologie & Geburtshilfe
  geburt: { krit: 'zeitkritisch', lag: { ok: ['linksseite', 'geb_vorb'], bad: { flach: 'Schwangere ab der 20. SSW nicht flach auf den Rücken (V.-cava-Kompression).' } }, meds: ['Eisen', 'Folsäure'] },
  geburt2: { krit: 'zeitkritisch', lag: { ok: ['linksseite', 'geb_vorb'], bad: { flach: 'Schwangere ab der 20. SSW nicht flach auf den Rücken (V.-cava-Kompression).' } }, meds: ['Methadon (Substitution)'] },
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
  reiter: { krit: 'nicht', lag: { ok: ['vakuum', 'flach'], bad: { ohl: 'V.a. Wirbelsäulenverletzung: achsengerecht flach in der Vakuummatratze, nicht aufsetzen.', schocklage: 'Kein Schock: Beine hoch bewegt die Wirbelsäule unnötig.' } }, meds: [] },
  leiter: { krit: 'kritisch', agb: true, sb: true, lag: { ok: ['vakuum', 'flach'], bad: { ohl: 'Schock nach Sturz aus Höhe: flach und achsengerecht.', schocklage: 'Beckentrauma und SHT: keine Beine-hoch-Lage.' } }, meds: [] },
  unterschenkel: { krit: 'nicht', lag: { ok: ['flach', 'vakuum'], bad: {} }, meds: [] },
  // ---------------- Trauma
  trauma: { krit: 'kritisch', lag: { ok: ['flach', 'vakuum'], bad: { schocklage: 'Oberschenkelfraktur: Beine nicht anheben, achsengerecht lagern.' } }, meds: [] },
  sht: { krit: 'kritisch', sb: true, lag: { ok: ['ohl_leicht', 'ohl', 'vakuum'], bad: { schocklage: 'SHT: keine Kopftieflage – der Hirndruck steigt.' } }, meds: [] },
  becken: { krit: 'kritisch', lag: { ok: ['vakuum', 'flach'], bad: { schocklage: 'Instabiles Becken: Beine nicht anheben, achsengerecht lagern.' } }, meds: [] },
  wirbelsaeule: { krit: 'kritisch', lag: { ok: ['vakuum', 'flach', 'schocklage'], bad: { ohl: 'HWS-Verletzung: achsengerecht flach immobilisieren.' } }, meds: [] },
  // ---------------- Thermische & Umweltnotfälle
  hypothermie: { krit: 'kritisch', lag: { ok: ['flach', 'immobil'], bad: { ohl: 'Hypothermie: unnötige Lagewechsel vermeiden (Afterdrop, Kammerflimmern).', schocklage: 'Hypothermie: Beine nicht anheben (Afterdrop).' } }, meds: ['Donepezil', 'Ramipril'] },
  strom: { krit: 'nicht', lag: { ok: ['flach', 'ohl_leicht', 'ohl'], bad: {} }, meds: [] },
  verbrennung: { krit: 'kritisch', agb: true, lag: { ok: ['ohl_leicht', 'ohl', 'flach'], bad: {} }, meds: [] }
};
