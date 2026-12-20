/* Schritt 38: Befunde der Untersuchung nach IPPAF (Thorax) und IAPPF (Abdomen) je Fall.
 * th = Thorax, ab = Abdomen; Schritte i (Inspektion), pa (Palpation), pe (Perkussion), a (Auskultation), f (Funktion = Schmerzprovokation).
 * Nur Abweichungen vom Normalbefund (data/actions.js, th_i … ab_f) stehen hier. Fehlt th.a, gilt der alte Auskultationstext des Falls (res.auskult);
 * fehlt f bei GCS < 9, zeigt die App „nicht prüfbar“ (js/faelle.js). Ein Eintrag (auch {}) heißt: Fall geprüft.
 * Befunde passen zur Diagnose und zum Falltext (SAA/BPR 2025, TF2-Kompendium IPPAF/IAPPF, Krankheitsbild-Seiten der App).
 * Stand 20.12.2026: alle 63 Fälle geprüft (39.4: tamponade, myokarditis, endokarditis) (Schritt 38.1: 1–30, 38.2: 31–60). Neue Fälle: Eintrag hier ergänzen (Selbsttest prüft das). */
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
  
  },
  spannungspneu: {
    th: { i: 'Die rechte Thoraxhälfte hebt sich kaum, Prellmarken an rechtem Thorax und Schulter, Halsvenen prall gestaut, Trachea leicht nach links verschoben.', pa: 'Druckschmerz und Krepitation rechts (Rippenfrakturen), Thorax sonst stabil.', pe: 'Rechts hypersonorer Klopfschall, links sonor.', a: 'Rechts kein Atemgeräusch, links vesikulär.', f: 'Kompression rechts stark schmerzhaft (Rippenfrakturen), tiefe Einatmung kaum möglich.' },
    ab: { pa: 'Bauchdecke weich, kein Druckschmerz, keine Abwehrspannung.' }
  },
  sht: {},
  becken: {
    th: { i: 'Thorax symmetrisch, keine Prellmarken, Halsvenen flach (Volumenmangel).' },
    ab: { i: 'Abdomen nicht gebläht, keine Prellmarken am Bauch – aber Hämatom in der Leiste und am Damm (Becken!).', pa: 'Bauchdecke weich, kein Druckschmerz. Das Becken nicht durch Kompression prüfen: Kinematik, Inspektion und Schmerz reichen (KISS) → Beckenschlinge.', pe: 'Tympanitischer Klopfschall, kein Klopfschmerz.', f: 'Nicht prüfen: keine Erschütterungs- oder Psoas-Tests bei instabilem Becken.' }
  },
  wirbelsaeule: {
    th: { i: 'Reine Bauchatmung: Der Thorax hebt sich kaum, nur der Bauch bewegt sich (Zwerchfellatmung bei hoher Querschnittlähmung). Keine Prellmarken.', f: 'Nicht prüfen: keine Kompressions- oder Hustentests bei HWS-Verletzung; unterhalb der Läsion fehlt die Schmerzwahrnehmung.' },
    ab: { pa: 'Bauchdecke weich und schlaff, kein Druckschmerz – unterhalb der Läsion fehlt die Schmerzwahrnehmung, eine Bauchverletzung kann übersehen werden.', f: 'Nicht verwertbar: unterhalb der Läsion keine Schmerzwahrnehmung; keine Erschütterungstests bei Wirbelsäulenverletzung.' }
  },
  sab: {},
  co: {},
  alkylphosphat: {
    th: { i: 'Atemhilfsmuskulatur aktiv, starker Speichelfluss, Thorax symmetrisch.', pa: 'Thorax stabil, kein Druckschmerz; Brodeln über dem Brustkorb tastbar (Bronchorrhoe).' },
    ab: { i: 'Abdomen nicht gebläht. Kleidung durch Erbrochenes, Durchfall und Urin verschmutzt – nur mit Schutzhandschuhen untersuchen (Kontaktgift).', a: 'Lebhafte, hochgestellte Darmgeräusche (Hyperperistaltik bei cholinerger Krise).', pa: 'Bauchdecke weich, diffus krampfartig druckempfindlich, keine Abwehrspannung.' }
  },
  epiglottitis: {
    th: { i: 'Sitzt nach vorn gebeugt auf dem Schoß der Mutter (Tripod-Haltung), inspiratorische Einziehungen, Thorax symmetrisch.', pa: 'Nicht nötig: keine Manipulation – Aufregung kann den Atemweg komplett verlegen.', pe: 'Nicht nötig: keine Manipulation – Aufregung kann den Atemweg komplett verlegen.', a: 'Nur kurz und behutsam: Atemgeräusch beidseits seitengleich, leise; fortgeleiteter inspiratorischer Stridor.', f: 'Nicht prüfen: das Kind nicht aufregen.' },
    ab: { a: 'Nicht nötig: das Kind nicht aufregen.', pa: 'Nicht nötig: keine Manipulation – Aufregung kann den Atemweg komplett verlegen.', pe: 'Nicht nötig: das Kind nicht aufregen.', f: 'Nicht prüfen: das Kind nicht aufregen.' }
  },
  eklampsie: {
    th: { i: 'Thorax symmetrisch, Atmung nach dem Krampf unregelmäßig, Zyanose, keine Prellmarken.' },
    ab: { i: 'Schwangerschaftsbauch, keine Prellmarken. Ausgeprägte Ödeme an Beinen und Händen.', a: 'Darmgeräusche nicht sinnvoll beurteilbar. Die kindlichen Herztöne prüft die Klinik (CTG).', pa: 'Uterus weich, keine Dauerkontraktion. Bei Druck auf den rechten Oberbauch verzieht sie das Gesicht – passt zum Oberbauchschmerz seit gestern (HELLP-Warnzeichen).', pe: 'Nicht nötig: in der Schwangerschaft bringt die Perkussion des Bauches nichts.' }
  },
  venacava: {
    th: { i: 'Thorax symmetrisch, keine Prellmarken, Halsvenen flach.' },
    ab: { i: 'Hochschwangerer Bauch, die Patientin liegt flach auf dem Rücken – sofort in Linksseitenlage bringen.', a: 'Darmgeräusche nicht sinnvoll beurteilbar. Die kindlichen Herztöne prüft die Klinik (CTG).', pa: 'Uterus weich, keine Wehen, kein Druckschmerz (kein Hinweis auf eine Plazentalösung).', pe: 'Nicht nötig: in der Schwangerschaft bringt die Perkussion des Bauches nichts.', f: 'Nicht prüfen: keine Erschütterungs- oder Psoas-Tests in der Schwangerschaft.' }
  },
  atonie: {
    th: { i: 'Thorax symmetrisch, keine Prellmarken, Halsvenen flach (Blutverlust).' },
    ab: { i: 'Bauch nach der Geburt weich vorgewölbt, viel Blut auf der Unterlage.', a: 'Direkt nach der Geburt nicht sinnvoll beurteilbar.', pa: 'Uterus weich und teigig, Fundus über dem Nabel, kaum abgrenzbar. Bei Druck schwallartige Blutung → Fundusmassage.', pe: 'Nicht nötig: keine Zeit verlieren.', f: 'Nicht prüfen: den Uterus halten und massieren statt testen.' }
  },
  praevia: {
    ab: { i: 'Schwangerschaftsbauch, keine Prellmarken. Vorlage stark mit hellrotem Blut durchtränkt.', a: 'Darmgeräusche nicht sinnvoll beurteilbar. Die kindlichen Herztöne prüft die Klinik (CTG).', pa: 'Uterus weich, nicht druckschmerzhaft, keine Wehen – weicher Bauch + schmerzlose hellrote Blutung spricht für eine Placenta praevia, nicht für eine Plazentalösung.', pe: 'Nicht nötig: in der Schwangerschaft bringt die Perkussion des Bauches nichts.', f: 'Nicht prüfen: keine Erschütterungs- oder Psoas-Tests in der Schwangerschaft.' }
  },
  eug: {
    th: { i: 'Thorax symmetrisch, keine Prellmarken, Halsvenen flach (Volumenmangel).' },
    ab: { i: 'Abdomen nicht gebläht, keine Prellmarken; sie liegt mit angezogenen Beinen (Schonhaltung).', a: 'Spärliche Darmgeräusche.', pa: 'Druckschmerz im linken Unterbauch mit Abwehrspannung.', pe: 'Klopfschmerz im linken Unterbauch.', f: 'Deutlicher Erschütterungsschmerz beim Husten (Blut reizt das Bauchfell). Der Schmerz strahlt in die linke Schulter aus (Kehr-Zeichen). Fersenfall nicht nötig – nicht weiter provozieren.' }
  },
  kolik: {
    ab: { i: 'Sie hält sich den rechten Oberbauch, Abdomen nicht gebläht, keine Gelbfärbung der Haut.', a: 'Darmgeräusche in allen 4 Quadranten vorhanden.', pa: 'Druckschmerz im rechten Oberbauch, Murphy-Zeichen positiv (sie stoppt die tiefe Einatmung unter der tastenden Hand), keine Abwehrspannung.', pe: 'Klopfschmerz im rechten Oberbauch.', f: 'Kein Erschütterungsschmerz, Psoas-Zeichen negativ – kein Hinweis auf eine Peritonitis.' }
  },
  nabelschnur: {
    ab: { i: 'Schwangerschaftsbauch, leichte Wehen. Vor der Scheide hängt eine pulsierende Nabelschnurschlinge.', a: 'Keine Zeit: Becken hochlagern, Kopf zurückhalten, sofort transportieren.', pa: 'Uterus bei der Wehe hart, in der Pause weich.', pe: 'Keine Zeit: Becken hochlagern, Kopf zurückhalten, sofort transportieren.', f: 'Nicht prüfen: Knie-Ellenbogen-Lage halten.' }
  },
  hypervent: {
    th: { i: 'Schnelle, tiefe Atemzüge, der Thorax hebt sich symmetrisch, keine Einziehungen, keine Prellmarken.', f: 'Kein Kompressionsschmerz, tiefe Einatmung und Husten schmerzfrei – spricht gegen Pleuritis, Pneumothorax und Rippenverletzung.' }
  },
  stroke2: {
    th: { f: 'Nur eingeschränkt prüfbar: Vigilanz gemindert, keine gezielte Schmerzangabe.' },
    ab: { f: 'Nur eingeschränkt prüfbar: Vigilanz gemindert, keine gezielte Schmerzangabe.' }
  },
  lae2: {
    th: { i: 'Schnelle Atmung, Thorax symmetrisch, Halsvenen deutlich gestaut, Akrozyanose.', pe: 'Sonorer Klopfschall beidseits – kein Hinweis auf einen Pneumothorax.', f: 'Kompression nicht schmerzhaft; tiefe Einatmung verstärkt den Brustschmerz.' }
  },
  geburt2: {
    ab: { i: 'Hochschwangerer Bauch, der Uterus wird bei jeder Wehe sichtbar hart.', a: 'Darmgeräusche nicht sinnvoll beurteilbar. Die kindlichen Herztöne prüft die Klinik (CTG / Doppler).', pa: 'Uterus bei der Wehe hart, in der Wehenpause weich und nicht druckschmerzhaft.', pe: 'Nicht nötig: in der Schwangerschaft bringt die Perkussion des Bauches nichts.', f: 'Nicht prüfen: keine Erschütterungs- oder Psoas-Tests unter der Geburt.' }
  },
  dka2: {
    th: { i: 'Tiefe, schnelle Atemzüge (Kussmaul-Atmung), Thorax symmetrisch, Halsvenen nicht sichtbar.' },
    ab: { i: 'Abdomen eingefallen, nicht gebläht, keine Prellmarken.', a: 'Spärliche Darmgeräusche in allen 4 Quadranten.', pa: 'Bauchdecke weich, keine Abwehrspannung. Druckschmerz nicht prüfbar (bewusstlos).' }
  },
  sepsis2: {
    th: { i: 'Schnelle, flache Atmung, Thorax symmetrisch, keine Prellmarken.', pe: 'Klopfschall beidseits basal gedämpft (Infiltrate).', f: 'Nur eingeschränkt prüfbar: Vigilanz gemindert.' },
    ab: { f: 'Kein Erschütterungsschmerz erkennbar, Psoas-Zeichen negativ; wegen der Vigilanzminderung nur eingeschränkt verwertbar.' }
  },
  verbrennung_kind: {
    th: { i: 'Verbrennungen Grad 2 und teilweise 3 an Brust, Gesicht und Armen; Atemexkursion seitengleich, nicht eingeschränkt (keine zirkuläre Verbrennung am Thorax). Einziehungen jugulär (Stridor).', pa: 'Nur über unverbrannter Haut tasten: Thorax stabil, kein Druckschmerz.', pe: 'Nicht über verbrannter Haut perkutieren.', f: 'Nicht sinnvoll: verbrannte Haut nicht zusätzlich belasten.' },
    ab: { i: 'Bauch unverbrannt, keine Prellmarken; Haut kühl und nass (Löschwasser) – Wärmeerhalt!' }
  },
  pflegeheim: {
    th: { i: 'Atemhilfsmuskulatur aktiv, verlängerte Ausatmung, Thorax symmetrisch, Halsvenen nicht gestaut.', pe: 'Rechts oben gedämpfter Klopfschall (Infiltrat), sonst hypersonor.', f: 'Kein Kompressionsschmerz; Angaben wegen der Vigilanzminderung eingeschränkt verwertbar.' },
    ab: { i: 'Abdomen eingefallen (Austrocknung), nicht gebläht, keine Prellmarken.', f: 'Kein Erschütterungsschmerz, Psoas-Zeichen negativ; Angaben eingeschränkt verwertbar.' }
  },
  icb: {
    th: { f: 'Nur eingeschränkt prüfbar: Vigilanz gemindert.' },
    ab: { f: 'Nicht prüfen: Erschütterung und Pressen steigern den Hirndruck.' }
  },
  lenker: {
    ab: { i: 'Runde Prellmarke im linken Oberbauch (Lenkerende). Er hält sich den Bauch mit beiden Händen.', a: 'Spärliche Darmgeräusche.', pa: 'Druckschmerz und Abwehrspannung im linken Oberbauch. Nur vorsichtig tasten.', pe: 'Klopfschmerz im linken Oberbauch.', f: 'Schmerz strahlt in die linke Schulter aus, die selbst unverletzt ist (Kehr-Zeichen – Milz!). Keine weiteren Erschütterungstests.' }
  },
  kindopioid: {
    th: { i: 'Sehr flache, langsame Atemzüge, Thorax symmetrisch, keine Prellmarken.', pe: 'Sonorer Klopfschall beidseits (beim Kleinkind wenig aussagekräftig).' },
    ab: { a: 'Spärliche Darmgeräusche (Opioide hemmen die Peristaltik).' }
  },
  beifahrerin: {
    th: { i: 'Gurtmarke über der rechten Schulter, Thorax symmetrisch, Atemexkursion seitengleich, Halsvenen flach (Blutverlust).', pa: 'Thorax stabil, keine Krepitation, kein Hautemphysem; leichter Druckschmerz unter der Gurtmarke.', f: 'Nur eingeschränkt prüfbar (GCS 12): leichter Schmerz unter der Gurtmarke bei Kompression.' },
    ab: { i: 'Kein Gurtzeichen am Unterbauch, Abdomen nicht gebläht.', f: 'Nur eingeschränkt prüfbar (GCS 12): kein Erschütterungsschmerz erkennbar.' }
  },
  reiter: {
    th: { f: 'Nicht prüfen: keine Thoraxkompression bei Verdacht auf BWS-Verletzung – den Druckschmerz der Wirbelsäule zeigt der Bodycheck.' },
    ab: { f: 'Nicht prüfen: keine Erschütterungstests bei Wirbelsäulenverletzung.' }
  },
  leiter: {
    th: { i: 'Die rechte Thoraxseite bewegt sich kaum mit, große Prellmarke rechts, Halsvenen gestaut.', pa: 'Krepitation rechts (Rippenfrakturen).', pe: 'Rechts hypersonorer Klopfschall.' },
    ab: { i: 'Prellmarke im rechten Oberbauch, Prellmarke am Becken rechts.', a: 'Spärliche Darmgeräusche.', pa: 'Abwehrspannung im rechten Oberbauch (Leber!) – Blutungsquelle Abdomen.', pe: 'Nicht nötig: der Befund ist klar, keine Zeit verlieren.' }
  },
  unterschenkel: {
    th: { f: 'Kein Kompressionsschmerz angegeben – aber die schmerzhafte Unterschenkelfraktur lenkt ab: Schmerzangaben am Rumpf sind nicht verlässlich.' },
    ab: { f: 'Kein Erschütterungsschmerz angegeben – ablenkende Verletzung: Angaben nicht verlässlich.' }
  },
  endokarditis: {
    th: { i: 'Tachypnoe, Einsatz der Atemhilfsmuskulatur, Thorax symmetrisch.', pe: 'Klopfschall beidseits sonor, basal leicht gedämpft.', a: 'Feuchte, feinblasige Rasselgeräusche beidseits basal. Über der Herzspitze ein lautes, neues Systolikum mit Fortleitung zur Achsel.', f: 'Kein Druckschmerz am Thorax.' },
    ab: { i: 'Abdomen nicht gebläht, keine Prellmarken.' }
  },
  myokarditis: {
    th: { i: 'Tachypnoe, Thorax symmetrisch, keine Prellmarken, Halsvenen nicht gestaut.', pe: 'Klopfschall beidseits sonor.', a: 'Feinblasige Rasselgeräusche beidseits basal. Herztöne schnell, unregelmäßig durch Extraschläge, leises Reibegeräusch über dem Brustbein.', f: 'Kein Druckschmerz am Thorax; der Schmerz wird bei tiefer Einatmung stärker.' },
    ab: { i: 'Abdomen nicht gebläht, keine Prellmarken.' }
  },
  tamponade: {
    th: { i: 'Tachypnoe, Thorax symmetrisch, keine Prellmarken. Halsvenen prall gestaut, beim Einatmen füllen sie sich noch stärker (Kußmaul-Zeichen).', pa: 'Thorax stabil, kein Hautemphysem; Herzspitzenstoß kaum tastbar.', pe: 'Klopfschall beidseits sonor.', a: 'Vesikuläres Atemgeräusch beidseits, keine Rasselgeräusche. Herztöne sehr leise; das Reibegeräusch, das der Hausarzt gestern gehört hat, ist nicht mehr zu hören.', f: 'Kein Kompressions- oder Klopfschmerz; tiefes Einatmen schmerzt kaum noch.' },
    ab: { i: 'Abdomen nicht gebläht, keine Prellmarken.' }
  }
};
