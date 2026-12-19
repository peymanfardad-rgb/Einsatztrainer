/* Schritt 38: Befunde der Untersuchung nach IPPAF (Thorax) und IAPPF (Abdomen) je Fall.
 * th = Thorax, ab = Abdomen; Schritte i (Inspektion), pa (Palpation), pe (Perkussion), a (Auskultation), f (Funktion = Schmerzprovokation).
 * Nur Abweichungen vom Normalbefund (data/actions.js, th_i … ab_f) stehen hier. Fehlt th.a, gilt der alte Auskultationstext des Falls (res.auskult);
 * fehlt f bei GCS < 9, zeigt die App „nicht prüfbar“ (js/faelle.js). Ein Eintrag (auch {}) heißt: Fall geprüft.
 * Befunde passen zur Diagnose und zum Falltext (SAA/BPR 2025, TF2-Kompendium IPPAF/IAPPF, Krankheitsbild-Seiten der App).
 * Stand 19.12.2026: Fälle 1–30 (Reihenfolge ET_CASES) geprüft; 31–60 folgen in Schritt 38.2. */
window.ET_CASE_IPPAF = {
  stemi: {
    th: { pa: 'Thorax stabil, kein Druckschmerz – der Brustschmerz lässt sich durch Druck nicht auslösen.', f: 'Schmerz unverändert bei Kompression, tiefer Einatmung und Husten: nicht atem- oder bewegungsabhängig (spricht gegen eine muskuloskelettale Ursache).' }
  },
  hypo: {
    th: { f: 'Keine Schmerzreaktion bei Kompression; Angaben wegen der Verwirrtheit nur eingeschränkt verwertbar.' },
    ab: { f: 'Keine Schmerzreaktion bei Erschütterung; Angaben wegen der Verwirrtheit nur eingeschränkt verwertbar.' }
  },
  asthma: {
    th: { i: 'Thorax überbläht, Atemhilfsmuskulatur aktiv, Einziehungen jugulär und interkostal, Kutschersitz, deutlich verlängerte Ausatmung.', pe: 'Hypersonorer Klopfschall beidseits (Überblähung).', a: 'Deutlich verlängertes Exspirium, Giemen und Brummen über allen Lungenabschnitten.', f: 'Kein Kompressionsschmerz. Tiefe Einatmung wegen der Atemnot kaum möglich, aber schmerzfrei.' }
  },
  anaphylaxie: {
    th: { i: 'Urtikaria an Brust und Hals, Atemhilfsmuskulatur aktiv, Thorax symmetrisch, keine Prellmarken.' },
    ab: { i: 'Urtikaria auch am Bauch, Abdomen nicht gebläht.' }
  },
  stroke: {
    th: { f: 'Keine Schmerzreaktion bei Kompression; verbale Angaben wegen der Sprachstörung nicht möglich.' },
    ab: { f: 'Keine Schmerzreaktion bei Erschütterung; verbale Angaben wegen der Sprachstörung nicht möglich.' }
  },
  trauma: {
    th: { i: 'Thorax symmetrisch, seitengleiche Atemexkursion, keine Prellmarken, keine offenen Wunden. Halsvenen flach (Volumenmangel).', a: 'Atemgeräusch beidseits vorhanden, seitengleich.' },
    ab: { i: 'Keine Prellmarken, kein Gurt- oder Lenkerzeichen, Abdomen nicht gebläht.' }
  },
  fremdkoerper: {
    th: { i: 'Thorax symmetrisch, Atemexkursion seitengleich, aber flach. Keine Prellmarken.' },
    ab: { pa: 'Bauchdecke weich, kein Druckschmerz, keine Abwehrspannung. Nach Oberbauchkompressionen trotzdem in der Klinik untersuchen lassen (Verletzungsgefahr innerer Organe).' }
  },
  aproblem: {
    th: { i: 'Inspiratorische Einziehungen jugulär, Thorax sonst symmetrisch. Keine Urtikaria am Stamm.' }
  },
  aorta: {
    th: { pa: 'Thorax stabil, kein Druckschmerz – der reißende Schmerz zwischen den Schulterblättern lässt sich durch Druck nicht auslösen.', f: 'Schmerz unverändert bei Kompression, tiefer Einatmung und Husten.' },
    ab: { i: 'Abdomen nicht gebläht, keine Prellmarken, keine sichtbare Pulsation.', pa: 'Bauchdecke weich, Druckschmerz im Oberbauch, keine Abwehrspannung. Nur vorsichtig tasten: bei pulsierender Resistenz sofort aufhören (Aneurysma, Rupturgefahr).', f: 'Nicht provozieren: bei Verdacht auf Aortensyndrom keine Erschütterungstests.' }
  },
  arterie: {},
  tracheo: {
    th: { i: 'Tracheostoma mit Kanüle, Atemhilfsmuskulatur aktiv, interkostale Einziehungen, Thorax symmetrisch.', pa: 'Thorax stabil, kein Hautemphysem; über dem Brustkorb ist das Brodeln des Sekrets tastbar.' }
  },
  copd: {
    th: { i: 'Fassthorax, Atemhilfsmuskulatur aktiv, Lippenbremse, Kutschersitz.', pe: 'Hypersonorer Klopfschall beidseits, rechts basal gedämpft (Infiltrat).' }
  },
  dehydratation: {
    th: { i: 'Thorax symmetrisch, keine Prellmarken, Halsvenen kollabiert (Volumenmangel).', f: 'Keine Schmerzreaktion bei Kompression; Angaben wegen der Verwirrtheit nur eingeschränkt verwertbar.' },
    ab: { i: 'Abdomen eingefallen, nicht gebläht, keine Prellmarken.', f: 'Keine Schmerzreaktion bei Erschütterung; Angaben wegen der Verwirrtheit nur eingeschränkt verwertbar.' }
  },
  geburt: {
    ab: { i: 'Hochschwangerer Bauch, der Uterus wird bei jeder Wehe sichtbar hart.', a: 'Darmgeräusche nicht sinnvoll beurteilbar. Die kindlichen Herztöne prüft die Klinik (CTG / Doppler).', pa: 'Uterus bei der Wehe hart, in der Wehenpause weich und nicht druckschmerzhaft (kein Hinweis auf eine Plazentalösung).', pe: 'Nicht nötig: in der Schwangerschaft bringt die Perkussion des Bauches nichts.', f: 'Nicht prüfen: keine Erschütterungs- oder Psoas-Tests in der Austreibungsphase.' }
  },
  hyperglyk: {
    th: { i: 'Tiefe, regelmäßige Atemzüge (Kussmaul-Atmung), Thorax symmetrisch, keine Einziehungen.' },
    ab: { a: 'Spärliche Darmgeräusche in allen 4 Quadranten.', pa: 'Bauchdecke weich, diffuser Druckschmerz ohne Abwehrspannung (Pseudoperitonitis diabetica bei Ketoazidose).', f: 'Leichter diffuser Erschütterungsschmerz, Psoas-Zeichen negativ.' }
  },
  hypertensiv: {},
  hypothermie: {
    th: { i: 'Flache, langsame Atemzüge, Thorax symmetrisch, keine Prellmarken.', f: 'Nur eingeschränkt prüfbar: Patient somnolent, keine gezielte Schmerzangabe.' },
    ab: { i: 'Haut am Bauch kalt, Abdomen nicht gebläht, keine Prellmarken.', a: 'Spärliche Darmgeräusche (Kälte verlangsamt die Peristaltik).', f: 'Nur eingeschränkt prüfbar: Patient somnolent, keine gezielte Schmerzangabe.' }
  },
  brady: {
    th: { pe: 'Sonorer Klopfschall, basal beidseits leicht gedämpft.' }
  },
  tachy: {},
  opioid: {
    th: { i: 'Sehr flache, langsame Atemzüge (Bradypnoe), Thorax symmetrisch, keine Prellmarken.', a: 'Abgeschwächtes Atemgeräusch beidseits (flache Atmung), keine Nebengeräusche.' },
    ab: { a: 'Spärliche Darmgeräusche (Opioide hemmen die Peristaltik).' }
  },
  lungenoedem: {
    th: { i: 'Orthopnoe – sitzt aufrecht, Atemhilfsmuskulatur aktiv, Halsvenen gestaut, Thorax symmetrisch.', pe: 'Basal beidseits gedämpfter Klopfschall.' }
  },
  krampf: {
    th: { i: 'Thorax symmetrisch, Atmung während des Krampfs unregelmäßig, keine Prellmarken.', a: 'Während des Krampfs kaum beurteilbar: Atemgeräusch beidseits, Rasseln über der Trachea durch Speichel.' },
    ab: { pa: 'Bauchdecke durch die Muskelkrämpfe angespannt – nicht beurteilbar.' }
  },
  fieberkrampf: {
    th: { i: 'Thorax symmetrisch, keine Einziehungen, Atmung während des Krampfs unregelmäßig.', pe: 'Sonorer Klopfschall beidseits (beim Kleinkind wenig aussagekräftig).', a: 'Atemgeräusch beidseits seitengleich, keine Rasselgeräusche.' },
    ab: { pa: 'Bauchdecke durch den Krampf angespannt – nicht beurteilbar.' }
  },
  lae: {
    th: { i: 'Thorax symmetrisch, seitengleiche Atemexkursion, beschleunigte Atmung, keine Prellmarken.', f: 'Atemabhängiger Brustschmerz: tiefe Einatmung verstärkt den Schmerz, Kompression des Brustkorbs dagegen nicht.' }
  },
  krupp: {
    th: { i: 'Inspiratorische Einziehungen jugulär und am Rippenbogen, Thorax symmetrisch.', pa: 'Nur kurz und behutsam: Thorax stabil, kein Hautemphysem. Kind auf dem Arm der Eltern lassen.', pe: 'Nicht nötig: das Kind nicht unnötig aufregen – Weinen verstärkt den Stridor.', f: 'Nicht sinnvoll prüfbar (Kleinkind) – Aufregung vermeiden.' },
    ab: { pa: 'Nur kurz und behutsam: Bauchdecke weich, das Kind wehrt nicht ab.', pe: 'Nicht nötig: das Kind nicht unnötig aufregen.', f: 'Nicht sinnvoll prüfbar (Kleinkind) – Aufregung vermeiden.' }
  },
  sepsis: {
    ab: { i: 'Dauerkatheter liegt, im Beutel trüber Urin. Abdomen nicht gebläht.', pa: 'Bauchdecke weich, Unterbauch über der Blase leicht druckempfindlich, keine Abwehrspannung.', f: 'Kein Erschütterungsschmerz, Psoas-Zeichen negativ; Angaben wegen der Verwirrtheit eingeschränkt verwertbar.' }
  },
  strom: {
    th: { i: 'Thorax symmetrisch, seitengleiche Atemexkursion, keine Strommarken am Rumpf.' }
  },
  verbrennung: {
    th: { i: 'Verbrennungen 2. Grades an Brust und Hals mit Blasen; Atemexkursion seitengleich und nicht eingeschränkt (keine zirkuläre Verbrennung).', pa: 'Nur über unverbrannter Haut tasten: Thorax stabil, kein Druckschmerz.', pe: 'Nicht über verbrannter Haut perkutieren.', f: 'Nicht sinnvoll: verbrannte Haut nicht zusätzlich belasten.' },
    ab: { i: 'Verbrennungen 2. Grades am Bauch mit Blasen.', pa: 'Nicht über verbrannter Haut tasten; im unverbrannten Bereich weich, kein Druckschmerz.', pe: 'Nicht über verbrannter Haut perkutieren.', f: 'Nicht sinnvoll: verbrannte Haut nicht zusätzlich belasten.' }
  },
  rechtsherz: {
    th: { i: 'Thorax symmetrisch, Halsvenen im Sitzen gestaut – bei freier Lunge ein Hinweis auf eine Rechtsherzbeteiligung.', f: 'Schmerz unverändert bei Kompression und tiefer Einatmung.' },
    ab: { pa: 'Bauchdecke weich, Oberbauch druckempfindlich, keine Abwehrspannung, keine Resistenz.', f: 'Kein Erschütterungsschmerz, Psoas-Zeichen negativ – kein Hinweis auf ein akutes Abdomen. An das Herz denken!' }
  },
  kardiogen: {
    th: { i: 'Orthopnoe, Atemhilfsmuskulatur aktiv, Halsvenen gestaut, Thorax symmetrisch.', pe: 'Basal beidseits gedämpfter Klopfschall.' }
  }
};
