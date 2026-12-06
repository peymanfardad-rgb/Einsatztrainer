/* Skill-Trainer für die praktische Prüfung (Fahrplan Schritt 5) – Daten. Engine: js/skills.js, Route #/skills.
 * Aufbau je Skill:
 *   id, name, icon, inv (id der SAA-Seite in data/invasiv.js oder null), kurz, kids (Unterschiede beim Kind, optional), src: [Quellen]
 *   act: [Maßnahmen-ids aus data/actions.js] → Fall-Auswertung zeigt „Skill üben: …“, wenn eine davon im Fall benutzt wurde (optional)
 *   steps: [{ t: Schritt, why: Begründung, crit: true = kritisch (übersprungen → Abbruch), b: Block-Nr. (gleiche Nr. hintereinander = Reihenfolge frei) }]
 *   traps: [{ t: falscher Schritt, why: warum falsch }]  → im Prüfungsmodus sofort Abbruch
 * Reihenfolge = Reihenfolge im Array. Rahmen nach SAA „Standardvorgehen bei invasiven Maßnahmen“ (S. 20):
 * Indikation / Kontraindikationen → Aufklärung → Einwilligung → Durchführung → Erfolgskontrolle → Dokumentation.
 * Vorrang: SAA/BPR 2025 (S. 20–38) > Prüfungswissen Kap. 11 > Grundlagen. Reihenfolge immer gegen den SAA-Text prüfen.
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
window.ET_SKILLS = [
  // ===================================================================== i.v.-Zugang (SAA S. 21)
  {
    id: 'iv', name: 'i.v.-Zugang (Venenverweilkanüle)', icon: '💉', inv: 'iv', act: ['iv', 'iv2'],
    kurz: 'Periphervenöser Zugang nach SAA – vom Rahmen (Indikation bis Einwilligung) über die Punktion bis zur Fixierung.',
    kids: 'Kinder: kleinere Kanülen (z.B. 22–24 G), Handrücken oder Fußrücken; Ablenkung und Eltern einbeziehen. Im Kreislaufstillstand / Schock bei schwierigen Venen früh an den i.o.-Zugang denken.',
    src: ['SAA/BPR 2025 – SAA i.v.-Zugang, S. 21', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20'],
    steps: [
      { t: 'Indikation prüfen: Infusion oder i.v.-Medikament nötig', why: 'SAA-Indikation: Infusion oder (zu erwartende) Medikamentengabe i.v.', b: 1 },
      { t: 'Kontraindikationen ausschließen (Infektion an der Stelle, Dialyse-Shunt, Z. n. axillärer Lymphknotenentfernung, gelähmte oder verletzte Extremität)', why: 'SAA-Kontraindikationen – sonst Alternative wählen (z.B. andere Extremität, i.o., nasal).', b: 1 },
      { t: 'Aufklärung: Nichtgelingen, Fehllage, Hämatom, Entzündung, Nerven- oder Arterienverletzung', why: 'SAA: Aufklärung über die Risiken – Umfang nach Dringlichkeit.' },
      { t: 'Einwilligung einholen (geäußerter oder mutmaßlicher Wille)', why: 'Ohne Einwilligung keine invasive Maßnahme (SAA Standardvorgehen).' },
      { t: 'Material vorbereiten: passende Kanüle, Stauschlauch, Desinfektion, Tupfer, Fixierpflaster, Infusion, Abwurfbehälter', why: 'Alles griffbereit – der Abwurfbehälter muss vor der Punktion bereitstehen.', b: 2 },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Blut – Handschuhe vor jedem Kontakt mit der Punktionsstelle.', crit: true, b: 2 },
      { t: 'Punktionsstelle suchen – von peripher nach zentral, Ellenbeuge möglichst meiden', why: 'SAA: von peripher nach zentral – misslingt die Punktion, bleibt weiter zentral noch eine Vene.' },
      { t: 'Punktionsstelle reinigen und desinfizieren', why: 'SAA: Reinigung und Desinfektion vor dem Stauen – Infektionsschutz.', crit: true },
      { t: 'Venenstau anlegen', why: 'SAA: Stau nach der ersten Desinfektion – die Vene füllt sich.' },
      { t: 'Erneute Hautdesinfektion, Einwirkzeit abwarten, Stelle nicht mehr berühren', why: 'SAA: erneute Hautdesinfektion direkt vor der Punktion.' },
      { t: 'Vene punktieren, bis Blut in der Kammer des Mandrins erscheint', why: 'SAA: Blut in der Mandrinkammer zeigt die Lage in der Vene.' },
      { t: 'Kunststoffkanüle über den lagefixierten Mandrin vorschieben', why: 'SAA: Mandrin festhalten, nur die Kunststoffkanüle vorschieben.' },
      { t: 'Venenstau lösen', why: 'SAA: Stau aufheben, BEVOR der Mandrin herauskommt – sonst tritt Blut unter Druck aus der offenen Kanüle.', crit: true },
      { t: 'Stahlmandrin entfernen und sofort sicher entsorgen', why: 'SAA: sicheres Entsorgen im Abwurfbehälter – Schutz vor Stichverletzungen.', crit: true },
      { t: 'Infusion anschließen bzw. Probeinjektion', why: 'SAA-Reihenfolge: Anschließen / Probeinjektion, dann Fixierung.' },
      { t: 'Kanüle sicher fixieren', why: 'SAA: sichere Fixierung – sonst rutscht die Kanüle beim Umlagern heraus.' },
      { t: 'Erfolgskontrolle: Infusion läuft frei, kein Paravasat, keine Schwellung', why: 'SAA-Erfolgsprüfung (ggf. Rücklaufprobe, Probeinjektion).' },
      { t: 'Dokumentation im Einsatzprotokoll (Ort, Größe, Zeit)', why: 'SAA Standardvorgehen: Dokumentation jeder invasiven Maßnahme.' }
    ],
    traps: [
      { t: 'Venenstau erst nach dem Entfernen des Mandrins lösen', why: 'SAA: Stau VOR dem Entfernen des Mandrins aufheben – sonst blutet es unter Druck aus der Kanüle.' },
      { t: 'Mandrin zur Lagekorrektur wieder in die Kunststoffkanüle einführen', why: 'Der Stahlmandrin kann die Kunststoffkanüle anschneiden oder abscheren (Embolie). Nie zurückführen – neu punktieren.' },
      { t: 'Am Arm mit dem Dialyse-Shunt punktieren, weil die Venen dort gut sichtbar sind', why: 'SAA-Kontraindikation Dialyse-Shunt – der Shunt ist lebenswichtig für die Dialyse.' }
    ]
  },
  // ===================================================================== i.o.-Zugang (SAA S. 22)
  {
    id: 'io', name: 'i.o.-Zugang (z.B. EZ-IO®)', icon: '🦴', inv: 'io', act: ['io'],
    kurz: 'Intraossärer Zugang an der proximalen Tibia nach SAA – wenn ein i.v.-Zugang nicht möglich ist und es lebensbedrohlich ist.',
    kids: 'Kinder: ebenfalls proximale Tibia; Nadellänge nach Weichteildicke und Herstellerangaben. Im Kreislaufstillstand beim Kind ist i.o. oft der schnellste Zugang.',
    src: ['SAA/BPR 2025 – SAA i.o.-Zugang, S. 22', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20'],
    steps: [
      { t: 'Indikation prüfen: Kreislaufstillstand oder lebensbedrohliche Lage, i.v.-Zugang nicht möglich', why: 'SAA-Indikation: zwingende Indikation für einen parenteralen Zugang und kein peripherer Zugang möglich.', b: 1 },
      { t: 'Kontraindikationen ausschließen (Fraktur der Tibia, Punktionsversuch am selben Knochen, Infektion / Prothese / Implantat, massive Weichteilschäden)', why: 'SAA-Kontraindikationen – dann anderen Knochen oder andere Alternative wählen.', b: 1 },
      { t: 'Aufklärung, soweit möglich (Nichtgelingen, Fehllage, Hämatom, Entzündung, Gefäß-/Nervenverletzung)', why: 'SAA: Aufklärung nach Dringlichkeit – beim bewusstlosen Patienten entfällt sie.' },
      { t: 'Einwilligung (geäußerter oder mutmaßlicher Wille)', why: 'SAA Standardvorgehen – beim Kreislaufstillstand gilt der mutmaßliche Wille.' },
      { t: 'Material vorbereiten: Bohrer, Nadeln, Desinfektion, Spritze, Fixierung', why: 'Alles griffbereit vor der Punktion.', b: 2 },
      { t: 'Verlängerung und Dreiwegehahn mit kristalloider Lösung füllen', why: 'SAA: vorbereitet füllen – keine Luft ins Knochenmark.', b: 2 },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Blut und Knochenmark.', crit: true, b: 2 },
      { t: 'Punktionsort aufsuchen: proximale Tibia, medial der Tuberositas tibiae', why: 'SAA-Punktionsort – flache Knochenfläche, wenig Weichteile.' },
      { t: 'Geeignete Nadel nach Weichteildicke wählen', why: 'SAA: geeignete Nadel wählen – die Nadel muss den Knochen sicher erreichen.' },
      { t: 'Punktionsort reinigen und desinfizieren (ggf. rasieren)', why: 'SAA: Knochenmarkinfektion (Osteomyelitis) vermeiden.', crit: true },
      { t: 'Nadel senkrecht zur Knochenoberfläche durch die Haut bis zum Knochenkontakt', why: 'SAA: erst Knochenkontakt, dann bohren.' },
      { t: 'Nadel einbohren bis zum Widerstandsverlust (Herstellerangaben beachten)', why: 'SAA: Widerstandsverlust zeigt die Markhöhle.' },
      { t: 'Nadel halten und Trokar entfernen', why: 'SAA: Nadel fixieren, Trokar entfernen.' },
      { t: 'Blut bzw. Knochenmark aspirieren', why: 'SAA: Aspiration bestätigt die Lage.' },
      { t: 'Verlängerung anschließen', why: 'SAA-Reihenfolge: Verlängerung nach der Aspiration.' },
      { t: 'Mit ca. 10 ml kristalloider Lösung spülen, Infusion anschließen', why: 'SAA: Spülen öffnet den Zugang – ohne Spülung läuft die Infusion schlecht.' },
      { t: 'Nadel sicher fixieren', why: 'SAA: sichere Fixierung – die Nadel darf nicht kippen.' },
      { t: 'Erfolgskontrolle: Nadel sitzt fest, keine Schwellung, Injektion leichtgängig, Medikamente wirken', why: 'SAA-Erfolgsprüfung.' },
      { t: 'Dokumentation (Ort, Uhrzeit)', why: 'SAA Standardvorgehen – die Klinik braucht die Liegezeit.' }
    ],
    traps: [
      { t: 'Lidocain über die Nadel geben, bevor gespült wird', why: 'SAA: keine Lidocaingabe durch den NotSan.' },
      { t: 'Nach misslungenem Versuch sofort am selben Schienbein erneut punktieren', why: 'SAA-Kontraindikation: vorheriger Punktionsversuch am selben Knochen – die Infusion liefe durch das erste Loch ins Gewebe.' },
      { t: 'Am Schienbein mit der vermuteten Fraktur punktieren', why: 'SAA-Kontraindikation: Fraktur der entsprechenden Tibia.' }
    ]
  },
  // ===================================================================== Tourniquet (SAA S. 29)
  {
    id: 'tourniquet', name: 'Tourniquet', icon: '🩸', inv: 'tourniquet', act: ['tourniquet'],
    kurz: 'Lebensbedrohliche Extremitätenblutung stoppen – <c>ABCDE: die kritische Blutung kommt vor allem anderen.',
    kids: 'Kinder: gleiche Regeln; an sehr dünnen Extremitäten muss das Tourniquet trotzdem die Blutung komplett stoppen (ggf. Kinder-Tourniquet nach Herstellerangabe).',
    src: ['SAA/BPR 2025 – SAA Tourniquet / pneumatische Blutsperre, S. 29', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20', 'Handgriffe (Band, Knebel): Grundlagen / Herstellerangaben'],
    steps: [
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Blut – vor jedem Kontakt.', crit: true },
      { t: 'Blutung sofort manuell abdrücken bzw. komprimieren', why: 'SAA-Alternative: manuelle Kompression – überbrückt die Zeit bis zur Anlage.' },
      { t: 'Indikation prüfen: lebensgefährliche Extremitätenblutung, andere Blutstillung nicht möglich oder zu langsam', why: 'SAA-Indikationen u.a. lebensgefährliche Blutung, Zeitdruck, gleichzeitiges A-, B- oder C-Problem.', b: 1 },
      { t: 'Kontraindikation ausschließen: Blutstillung mit anderen Mitteln erreichbar', why: 'SAA: Reicht ein Druckverband, kein Tourniquet.', b: 1 },
      { t: 'Kurze Aufklärung: Schmerzen, Gewebe- und Nervenschäden', why: 'SAA: Aufklärungsumfang nach Dringlichkeit.' },
      { t: 'Einwilligung (geäußerter oder mutmaßlicher Wille)', why: 'SAA: kein schriftliches Einverständnis nötig, Dokumentation im Protokoll.' },
      { t: 'Anlageort wählen: 5–10 cm körpernah der Blutung, möglichst gelenkfern', why: 'SAA: ca. 5–10 cm proximal der Blutungsquelle, gelenkfern wenn möglich.' },
      { t: 'Tourniquet direkt auf der Haut anlegen', why: 'SAA: nicht auf Kleidung – Gefahr der Lockerung und des Verrutschens.' },
      { t: 'Band straff ziehen und schließen', why: 'Erst das Band straff, dann den Knebel – sonst reichen die Knebelumdrehungen nicht.' },
      { t: 'Knebel drehen, bis die Blutung steht', why: 'SAA: Blutfluss komplett stoppen – sonst nur venöse Stauung und stärkere Blutung.', crit: true },
      { t: 'Knebel fixieren', why: 'SAA: Knebel nach der Blutstillung fixieren.' },
      { t: 'Uhrzeit der Anlage notieren', why: 'SAA: Uhrzeit notieren – die Klinik muss die Ischämiezeit kennen.', crit: true },
      { t: 'Analgesie bei starken Schmerzen', why: 'SAA: ggf. Analgesie – ein wirksames Tourniquet schmerzt stark.' },
      { t: 'Erfolgskontrolle: Blutung steht – in kurzen Abständen reevaluieren', why: 'SAA-Erfolgsprüfung und Verlaufskontrolle; bei Ineffektivität 2. Tourniquet oberhalb des ersten.' },
      { t: 'Dokumentation (Anlagezeit, Ort, Wirkung)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Tourniquet über der Hose anlegen, um Zeit zu sparen', why: 'SAA: nicht auf Kleidung anlegen – Gefahr der Lockerung und des Verrutschens.' },
      { t: 'Nur so fest anziehen, dass der Puls am Fuß noch tastbar bleibt', why: 'SAA: Der Blutfluss muss komplett gestoppt werden – sonst venöse Stauung und stärkere Blutung.' },
      { t: 'Tourniquet nach 15 Minuten zur Kontrolle kurz öffnen', why: 'SAA: in der Regel keine Öffnung im Rettungsdienst.' }
    ]
  },
  // ===================================================================== Beckenschlinge (SAA S. 30)
  {
    id: 'becken', name: 'Beckenschlinge', icon: '🦵', inv: 'becken', act: ['beckenschlinge'],
    kurz: 'Initiale Stabilisierung bei Verdacht auf instabile Beckenverletzung – Schlinge auf Höhe der Trochanter major.',
    src: ['SAA/BPR 2025 – SAA Beckenschlinge, S. 30', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20', 'Handgriffe (Durchschieben unter den Knien): Grundlagen / Herstellerangaben'],
    steps: [
      { t: 'Indikation prüfen: Verdacht auf komplexe Beckenverletzung (Unfallmechanismus, Beckenschmerz, Schock)', why: 'SAA-Indikation: initiale Stabilisierung bei V.a. komplexe Beckenverletzung.', b: 1 },
      { t: 'Kontraindikationen ausschließen: technisch unmöglich, absolute Intoleranz trotz Analgesie', why: 'SAA-Kontraindikationen.', b: 1 },
      { t: 'Aufklärung: Schmerzen, Gefäß-/Nerven-/Weichteilschäden, Blutungsrisiko ohne Schlinge', why: 'SAA: Risiken – auch das Risiko des Unterlassens.' },
      { t: 'Einwilligung (geäußerter oder mutmaßlicher Wille)', why: 'SAA Standardvorgehen.' },
      { t: 'Beckenschlinge bereitlegen, 2–3 Helfer einteilen', why: 'SAA: Anlage durch 2 oder 3 Helfer nach Bedienungsanleitung.', b: 2 },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Mögliche Blutung, Kontakt mit Körperflüssigkeiten.', crit: true, b: 2 },
      { t: 'Durchblutung, Motorik und Sensibilität der Beine prüfen', why: 'SAA IMMER: Neurologie und Gefäßsituation vor der Anlage prüfen und dokumentieren.', crit: true },
      { t: 'Beine an den Knien fixieren, möglichst leicht innenrotiert', why: 'SAA: Fixierung der Beine, etwas innenrotiert – schließt den Beckenring zusätzlich.' },
      { t: 'Schlinge unter den Knien durchschieben und achsengerecht nach oben ziehen', why: 'Patient muss nicht angehoben oder gedreht werden.' },
      { t: 'Schlinge mittig auf Höhe beider Trochanter major ausrichten', why: 'SAA: Kompression in Höhe der Trochanter major – über den Beckenkämmen wirkt sie nicht.', crit: true },
      { t: 'Kompression durch definierten Zug bzw. pneumatischen Druck (systemabhängig)', why: 'SAA: Kompression nach System – verkleinert das Beckenvolumen.' },
      { t: 'Anlagezeit dokumentieren', why: 'SAA: Dokumentation der Anlagezeit.', b: 3 },
      { t: 'Bedarfsgerechte Analgesie', why: 'SAA: bedarfsgerechte Analgesie – bei starken Schmerzen auch schon vor der Anlage.', b: 3 },
      { t: 'Durchblutung, Motorik und Sensibilität nach der Anlage erneut prüfen', why: 'SAA IMMER: Neurologie und Gefäßsituation vor UND nach der Anlage.', crit: true },
      { t: 'Erfolgskontrolle: feste Anlage, Schmerzen akzeptabel; Lage regelmäßig prüfen', why: 'SAA-Erfolgsprüfung und Verlaufskontrolle.' },
      { t: 'Dokumentation (Befunde vorher / nachher)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Schlinge über den Beckenkämmen anlegen', why: 'SAA: in Höhe der Trochanter major – über den Beckenkämmen wird der Beckenring nicht geschlossen.' },
      { t: 'Becken vorher mehrfach mit Kompressionstest auf Instabilität prüfen', why: 'Wiederholtes Prüfen löst Gerinnsel und verstärkt die Blutung – Verdacht reicht für die Schlinge.' },
      { t: 'Schlinge im RTW zur Kontrolle der Haut kurz öffnen', why: 'SAA: keine Öffnung der Beckenschlinge im Rettungsdienst.' }
    ]
  },
  // ===================================================================== Thoraxentlastungspunktion (SAA S. 32)
  {
    id: 'entlastung', name: 'Thoraxentlastungspunktion', icon: '🫁', inv: 'entlastung', act: ['entlastung'],
    kurz: 'Überbrückende Notfallmaßnahme beim Spannungspneumothorax mit rasch zunehmender Instabilität – bis zur Thoraxdrainage durch den Arzt.',
    kids: 'Kinder: sehr seltene Indikation; Kanülenlänge an die Thoraxwand anpassen. Punktionsorte und Oberrand der Rippe gelten genauso.',
    src: ['SAA/BPR 2025 – SAA Thoraxentlastungspunktion, S. 32', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20'],
    steps: [
      { t: 'Indikation prüfen: Spannungspneumothorax mit rasch zunehmender hämodynamischer und respiratorischer Instabilität', why: 'SAA-Indikation – ein stabiler Pneumothorax ist keine Indikation zur Entlastung.', b: 1 },
      { t: 'Kontraindikationen: bei korrekter Indikation und korrektem Punktionsort keine', why: 'SAA: keine Kontraindikation – und keine Alternative. Zögern kostet hier das Leben.', b: 1 },
      { t: 'Aufklärung, soweit möglich: Schmerzen, Gefäß-/Nervenverletzung, Blutung, Verletzung von Thorax- oder Bauchorganen', why: 'SAA-Risiken – Aufklärungsumfang nach Dringlichkeit.' },
      { t: 'Einwilligung (geäußerter oder mutmaßlicher Wille)', why: 'SAA Standardvorgehen.' },
      { t: 'Material: Punktionskanüle > 8 cm, möglichst großlumig; Spritze, NaCl 0,9 %, Desinfektion, Fixierung, sterile Abdeckung', why: 'SAA: Kanülenlänge > 8 cm – kürzere Kanülen erreichen den Pleuraspalt oft nicht.', b: 2 },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Blut.', crit: true, b: 2 },
      { t: 'Punktionsstelle aufsuchen: 2. ICR Medioclavicularlinie (Monaldi) oder 4. ICR vordere Axillarlinie (Bülau)', why: 'SAA-Punktionsorte. Monaldi zu medial → A. thoracica interna; Bülau zu caudal → Organverletzung.', crit: true },
      { t: 'Hautdesinfektion', why: 'SAA: Hautdesinfektion vor der Punktion – Infektion des Pleuraraums vermeiden.', crit: true },
      { t: 'Spritze halb mit NaCl 0,9 % füllen und auf die Punktionskanüle setzen', why: 'SAA: Luftblasen in der Flüssigkeit zeigen sofort, wann der Pleuraspalt erreicht ist.' },
      { t: 'Am Oberrand der Rippe senkrecht zur Thoraxwand punktieren', why: 'SAA: Oberrand der Rippe – Interkostalgefäße und -nerven laufen am Unterrand.', crit: true },
      { t: 'Unter Aspiration vorschieben, bis Luft aspiriert wird', why: 'SAA: Aspiration von Luft = Pleuraspalt erreicht.' },
      { t: 'Kunststoffkanüle weiter vorschieben und Stahlmandrin entfernen', why: 'SAA: die Kunststoffkanüle bleibt liegen; Kanülen mit Federmechanik (Veres) bis zur Markierung vorschieben.' },
      { t: 'Kanüle gegen Abknicken und Dislokation sichern, steril abdecken', why: 'SAA: eine abgeknickte oder verrutschte Kanüle entlastet nicht mehr.' },
      { t: 'Erfolgskontrolle: Luft entweicht, Schock und Halsvenenstauung bilden sich zurück, Atmung und SpO₂ bessern sich', why: 'SAA-Erfolgsprüfung. Ohne Erfolg: 2. Punktion, ggf. am alternativen Punktionsort.' },
      { t: 'Bedarfsgerechte Analgesie, regelmäßig reevaluieren', why: 'SAA: Die Kanüle garantiert keine dauerhafte Entlastung – erneuter Spannungspneu durch Abknicken oder Verstopfen möglich.', b: 3 },
      { t: 'Dokumentation (Ort, Uhrzeit, Wirkung) und Übergabe: Thoraxdrainage durch den Arzt nötig', why: 'SAA: überbrückende Notfallmaßnahme bis zur unverzüglichen Thoraxdrainage.', b: 3 }
    ],
    traps: [
      { t: 'Am Unterrand der Rippe punktieren', why: 'SAA: Oberrand der Rippe – am Unterrand verlaufen Interkostalarterie, -vene und -nerv.' },
      { t: 'Monaldi-Punktion direkt neben dem Sternum, weil dort die Thoraxwand am dünnsten ist', why: 'SAA: Cave A. thoracica interna bei zu medialem Punktionsort – Medioclavicularlinie einhalten.' },
      { t: 'Bei Verdacht auf Pneumothorax mit stabilem Kreislauf vorsorglich punktieren', why: 'SAA-Indikation nur bei rasch zunehmender hämodynamischer und respiratorischer Instabilität.' }
    ]
  },
  // ===================================================================== Kardioversion (SAA S. 34)
  {
    id: 'kardioversion', name: 'Kardioversion', icon: '⚡', inv: 'kardioversion', act: ['kardioversion'],
    kurz: 'Synchronisierte Kardioversion nach SAA – nur bei kardial bedingter Tachykardie mit Instabilität UND Bewusstlosigkeit.',
    kids: 'Kinder: Indikation extrem unwahrscheinlich (SAA); möglichst spezielle Kinder-Klebeelektroden.',
    src: ['SAA/BPR 2025 – SAA Kardioversion, S. 34', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20', 'Uhrzeit/EKG-Ausdruck in der Dokumentation: Grundlagen'],
    steps: [
      { t: 'Indikation prüfen: kardial bedingte Tachykardie mit hämodynamischer Instabilität und Bewusstlosigkeit', why: 'SAA-Indikation – nur der bewusstlose Patient wird vom NotSan kardiovertiert.', b: 1 },
      { t: 'Kontraindikationen ausschließen: Patient nicht bewusstlos, Sinustachykardie', why: 'SAA-Kontraindikationen – eine Sinustachykardie ist Folge (Schock, Fieber, Schmerz), nicht Ursache.', crit: true, b: 1 },
      { t: 'Einwilligung nach mutmaßlichem Willen (keine Aufklärung möglich)', why: 'SAA: Der Patient ist bewusstlos – es gilt der mutmaßliche Wille, Dokumentation im Protokoll.' },
      { t: 'EKG über EKG-Elektroden ableiten', why: 'SAA: Für die Synchronisation braucht das Gerät eine saubere R-Zacken-Erkennung.', b: 2 },
      { t: 'Brustkorb im Elektrodenbereich säubern, trocknen, ggf. rasieren', why: 'SAA: sauber, trocken, haarfrei – sonst Verbrennungen und schlechte Energieübertragung.', b: 2 },
      { t: 'Klebeelektroden rechts-pectoral-apical oder anterior-posterior kleben', why: 'SAA-Elektrodenposition.' },
      { t: 'Rhythmusstörung identifizieren (keine Sinustachykardie)', why: 'SAA: erst den Rhythmus sicher erkennen.', crit: true },
      { t: 'Ggf. AED-Funktion ausschalten', why: 'SAA: im AED-Modus ist keine synchronisierte Schockabgabe möglich.' },
      { t: 'Synchronisierten Modus anwählen, Markierung der QRS-Komplexe prüfen', why: 'SAA: Der Schock wird auf die R-Zacke abgegeben – ein Schock in die vulnerable Phase (T-Welle) kann Kammerflimmern auslösen.', crit: true },
      { t: 'Energie einstellen: Erwachsene 150 J', why: 'SAA: Erwachsene 150 J.' },
      { t: 'Defibrillator aufladen', why: 'SAA-Reihenfolge: erst Energie, dann laden.' },
      { t: 'Warnung: „Alle weg vom Patienten!“, Sauerstoffquelle aus dem Elektrodenbereich entfernen', why: 'SAA: Warnung auch an Angehörige und Passanten; Sicherheitsabstand zu sauerstoffführenden Geräten (Brandgefahr).', crit: true },
      { t: 'Schock auslösen – Taste halten, kurze Verzögerung ist normal', why: 'SAA: Das Gerät wartet auf die nächste R-Zacke.' },
      { t: 'Rhythmus- und Pulskontrolle', why: 'SAA: nach der Schockabgabe Rhythmus und Puls prüfen.' },
      { t: 'Bei Persistenz ggf. bis zu zweimal wiederholen; bei Pulslosigkeit CPR nach BPR ALS', why: 'SAA: ggf. zweimalige Wiederholung. Gerätespezifisch: Sync-Modus vor jeder Wiederholung prüfen.' },
      { t: 'Dokumentation: Uhrzeit, Energie, EKG-Ausdruck vorher / nachher', why: 'SAA Standardvorgehen – das EKG vor und nach dem Schock braucht die Klinik.' }
    ],
    traps: [
      { t: 'Den wachen, instabilen Patienten ohne Notarzt kardiovertieren', why: 'SAA-Kontraindikation „fehlende Bewusstlosigkeit“ – beim wachen Patienten braucht es eine Analgosedierung durch den Notarzt.' },
      { t: 'Im unsynchronisierten Modus schocken, weil das schneller geht', why: 'Ein unsynchronisierter Schock kann in die T-Welle fallen und Kammerflimmern auslösen (SAA: synchronisierten Modus anwählen).' },
      { t: 'Eine Sinustachykardie von 150/min im Schock kardiovertieren', why: 'SAA-Kontraindikation Sinustachykardie – die Ursache (z.B. Volumenmangel) behandeln.' }
    ]
  },
  // ===================================================================== Externe Schrittmacheranlage (SAA S. 35)
  {
    id: 'pacer', name: 'Externer Schrittmacher', icon: '💓', inv: 'pacer', act: ['pacing'],
    kurz: 'Transkutanes Pacing bei Bradykardie mit Instabilität und Bewusstlosigkeit – Captures UND tastbarer Puls zählen.',
    kids: 'Kinder: bei Säuglingen und Kleinkindern mit hypoxie- oder ischämiebedingter Bradykardie < 60/min ist CPR nötig (BPR PLS) – Pacing ist hier selten.',
    src: ['SAA/BPR 2025 – SAA Externe Schrittmacheranlage, S. 35', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20', 'Pulskontrolle femoral: Grundlagen'],
    steps: [
      { t: 'Indikation prüfen: Bradykardie mit hämodynamischer Instabilität und Bewusstlosigkeit', why: 'SAA-Indikation.', b: 1 },
      { t: 'Kontraindikationen ausschließen: technisch unmöglich, absolute Intoleranz, wacher Patient mit klinischer Stabilität', why: 'SAA-Kontraindikationen – der wache, stabile Patient mit Bradykardie wird nicht gepact.', b: 1 },
      { t: 'Einwilligung nach mutmaßlichem Willen (keine vorherige Aufklärung möglich)', why: 'SAA: bei korrekter Indikation keine vorherige Aufklärung möglich – Dokumentation im Protokoll.' },
      { t: 'Brustkorb im Elektrodenbereich säubern, trocknen, ggf. rasieren', why: 'SAA: sauber, trocken, haarfrei.', b: 2 },
      { t: 'Auf implantierten Schrittmacher / ICD achten', why: 'SAA: Inspektion auf Implantate – Elektroden mit Abstand zum Aggregat kleben.', b: 2 },
      { t: 'Klebeelektroden anterior-posterior oder rechts-pectoral-apical kleben', why: 'SAA-Elektrodenposition.' },
      { t: 'Demand-Modus wählen', why: 'SAA: möglichst Demand – der Schrittmacher stimuliert nur, wenn eigene Herzaktionen fehlen.' },
      { t: 'Frequenz 70/min einstellen', why: 'SAA: Frequenz 70/min.' },
      { t: 'Mit 25 mA beginnen', why: 'SAA: Stimulationsenergie zu Beginn 25 mA.' },
      { t: 'Zügig in 10-mA-Schritten steigern, bis jede Stimulation einen breiten QRS-Komplex auslöst', why: 'SAA: steigern, bis jede Stimulation mit einer Herzaktion beantwortet wird (elektrischer Capture).' },
      { t: 'Tastbaren Puls zu jedem Capture prüfen (z.B. A. femoralis)', why: 'SAA: immer die Auswurfleistung prüfen – ein Capture im EKG ohne Puls ist kein Erfolg. Femoralis, weil die Muskelzuckungen den Karotispuls vortäuschen können.', crit: true },
      { t: 'Um weitere 15 mA steigern (Sicherheitsüberschuss)', why: 'SAA: + 15 mA, damit die Captures nicht wieder verloren gehen.' },
      { t: 'Situationsgerechte Analgesie nach BPR Schmerzen', why: 'SAA: Pacing schmerzt – Analgesie analog zum ACS.' },
      { t: 'Verlauf: dauerhafte EKG-Überwachung der Captures, Puls, RR, Bewusstsein', why: 'SAA-Verlaufskontrolle; bei ineffektiver Stimulation Elektrodenposition prüfen / wechseln.' },
      { t: 'Dokumentation (Uhrzeit, Frequenz, Stromstärke, Wirkung)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Elektrode direkt über dem tastbaren Schrittmacheraggregat kleben', why: 'SAA: Abstand zu implantiertem Schrittmacher / ICD wahren.' },
      { t: 'Erfolg allein an den Schrittmacher-Spikes im EKG festmachen', why: 'SAA: Captures UND tastbarer Puls – Spikes ohne Herzaktion oder Herzaktion ohne Auswurf sind kein Erfolg.' },
      { t: 'Wachen, kreislaufstabilen Patienten mit HF 42/min vorsorglich pacen', why: 'SAA-Kontraindikation: bewusstseinsklarer Patient mit klinischer Stabilität trotz Bradykardie.' }
    ]
  },
  // ===================================================================== CPAP / NIV (SAA S. 28)
  {
    id: 'cpap', name: 'CPAP / NIV', icon: '💨', inv: 'cpap', act: ['cpap'],
    kurz: 'Nichtinvasive Atemunterstützung nach SAA – Kontraindikationen prüfen, Maske erst halten, niedrig starten, Abbruchkriterien kennen.',
    kids: 'Kinder: in der SAA nicht gesondert geregelt – Maskengröße und Drücke nach Gerät und Rücksprache; Kinder tolerieren die Maske oft schlecht.',
    src: ['SAA/BPR 2025 – SAA Nichtinvasives CPAP / NIV, S. 28', 'SAA Standardvorgehen bei invasiven Maßnahmen, S. 20', 'Prüfungswissen Kap. 11.5.2'],
    steps: [
      { t: 'Indikation prüfen: schwere respiratorische Partial- oder Globalinsuffizienz, CO-Intoxikation', why: 'SAA-Indikationen, z.B. kardiales Lungenödem, exazerbierte COPD.', b: 1 },
      { t: 'Kontraindikationen ausschließen: bewusstlos / unkooperativ, Schnappatmung, Spannungspneu, Erbrechen / Atemwegsverlegung / GI-Blutung / Ileus, Gesichtsverletzung, RRsys < 90 mmHg', why: 'SAA-Kontraindikationen – der Überdruck verschlechtert Spannungspneu und Schock.', crit: true, b: 1 },
      { t: 'Patienten ausführlich über den Ablauf informieren', why: 'SAA: Die Erläuterung baut Ängste ab und verbessert die Toleranz.' },
      { t: 'Einwilligung (geäußerter oder mutmaßlicher Wille)', why: 'SAA: Die Maßnahme braucht einen kooperativen Patienten.' },
      { t: 'Ausgangswerte erfassen: Atemfrequenz, Herzfrequenz, Blutdruck, SpO₂', why: 'SAA: nur mit Ausgangswerten lässt sich die Wirkung beurteilen.' },
      { t: 'Passende Maskengröße auswählen und vorbereiten', why: 'SAA: korrekte Maskengröße – sonst Leckage.' },
      { t: 'Maske zunächst manuell aufsetzen und halten', why: 'SAA: Halten statt sofort Festschnallen verbessert die Toleranz.' },
      { t: 'PEEP und Druckunterstützung nach Krankheitsbild einstellen, niedrig beginnen', why: 'SAA: Hypoxie führend PEEP 5 / PS 0, Mischform PEEP 5 / PS 5, Hyperkapnie führend PEEP 0 / PS 5 mbar.' },
      { t: 'Beatmungsparameter und Alarmgrenzen regelmäßig kontrollieren', why: 'SAA: AF, Tidalvolumen, AMV, etCO₂.' },
      { t: 'Maske mit Haltebändern fixieren, sobald toleriert', why: 'SAA: Fixieren erst, wenn der Patient die Maske akzeptiert.' },
      { t: 'Drücke nach Wirkung steigern: PEEP bis 5–10 mbar nach SpO₂, PS 5 / 8 / 12 mbar nach Tidalvolumen und etCO₂', why: 'SAA: mit niedrigen Werten beginnen und nach Zustand steigern.' },
      { t: 'Erfolgskontrolle: Atemarbeit sinkt, SpO₂ steigt', why: 'SAA-Erfolgsprüfung.' },
      { t: 'Abbruchkriterien überwachen: Erschöpfung, Kreislaufdepression, Bewusstseinstrübung, Intoleranz', why: 'SAA: Bei Abbruchkriterien Maßnahme beenden und Alternative (Beutel-Masken-Beatmung, invasive Beatmung).', crit: true },
      { t: 'Dokumentation (Einstellungen, Werte vorher / nachher)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Maske sofort fest mit den Haltebändern fixieren', why: 'SAA: zunächst manuell anpassen und halten – sofortiges Festschnallen erzeugt Panik und Intoleranz.' },
      { t: 'CPAP beim Patienten mit RR 80/50 mmHg und Lungenödem starten', why: 'SAA-Kontraindikation: hämodynamische Instabilität / Schock / RRsys < 90 mmHg.' },
      { t: 'Mit PEEP 15 mbar starten, damit es schnell wirkt', why: 'SAA: grundsätzlich mit niedrigen Werten beginnen, PEEP 5 bis 10 mbar.' }
    ]
  },
  // ===================================================================== Larynxtubus LTS-D (SAA S. 23–24)
  {
    id: 'ltsd', name: 'Larynxtubus LTS-D®', icon: '🌬️', inv: 'ltsd',
    kurz: 'Extraglottischer Atemweg nach SAA – Größe, Cuffs entlüften, einführen bis zur Zahnmarkierung, blocken max. 60 cm H₂O.',
    kids: 'SAA: Larynxtubus für Neugeborene, Säuglinge und Kleinkinder nicht empfohlen – dort Larynxmaske bzw. Beutel-Masken-Beatmung.',
    src: ['SAA/BPR 2025 – SAA Extraglottischer Atemweg, S. 23', 'SAA Larynxtubus LTS-D®, S. 24', 'Handschuhe: Grundlagen'],
    steps: [
      { t: 'Indikation prüfen: Kreislaufstillstand oder Ateminsuffizienz mit Bewusstlosigkeit und fehlenden Schutzreflexen', why: 'SAA-Indikation EGA.', b: 1 },
      { t: 'Kontraindikationen ausschließen: erhaltene Schutzreflexe, komplette Verlegung der oberen Atemwege', why: 'SAA-Kontraindikationen – mit Schutzreflexen droht Erbrechen und Aspiration.', crit: true, b: 1 },
      { t: 'Einwilligung nach mutmaßlichem Willen (Aufklärung beim Bewusstlosen nicht möglich)', why: 'SAA: Einwilligung nach dem mutmaßlichen Patientenwillen, Dokumentation im Protokoll.' },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Speichel und Erbrochenem.', crit: true, b: 2 },
      { t: 'Richtige Tubusgröße nach Größentabelle wählen', why: 'SAA: Größe nach Tabelle (Körpergröße / Gewicht).', b: 2 },
      { t: 'Ventilöffner entfernen, Sicht- und Funktionskontrolle der Cuffs', why: 'SAA: Cuffs vor dem Einführen prüfen – ein defekter Cuff fällt sonst erst im Patienten auf.' },
      { t: 'Cuffs entlüften, Tubus gleitfähig machen', why: 'SAA-Vorbereitung.' },
      { t: 'Kopf in Neutralposition, Mund weit öffnen, ggf. Erbrochenes / Fremdkörper entfernen', why: 'SAA: Neutralposition – ein freier Mund-Rachen-Raum verhindert Aspiration.' },
      { t: 'Kinn anheben, Tubus mittig am harten Gaumen entlang einführen', why: 'SAA: Zunge darf nicht nach hinten fallen – ggf. Daumen und Zeigefinger als „Schienung“.' },
      { t: 'Vorschieben bis zur obersten Zahnmarkierung oder bis Widerstand spürbar', why: 'SAA-Einführtiefe.' },
      { t: 'Cuffs mit der farbcodierten Spritze blocken, Cuffdruck messen (max. 60 cm H₂O)', why: 'SAA: Cuffdruck max. 60 cm H₂O – höhere Drücke schädigen die Schleimhaut.', crit: true },
      { t: 'Beatmungsbeutel anschließen und beatmen (Beatmungsdruck < 25 mbar)', why: 'SAA: Beatmungsdruck < 25 mbar – sonst Luft in den Magen.' },
      { t: 'Magensonde in den Drainagekanal einführen (max. 18 Fr)', why: 'SAA: Lässt sich die Sonde nicht vorschieben, deutet das auf Fehllage oder abgeknickte Tubusspitze.' },
      { t: 'Lagekontrolle: atemsynchrone Thoraxbewegungen, Kapnografie, Auskultation, kaum Nebengeräusche im Rachen', why: 'SAA-Erfolgsprüfung – Kapnografie ist der sicherste Lagenachweis. Bei Problemen: Einführtiefe prüfen, innerhalb der Zahnmarkierungen zurückziehen, neu platzieren.', crit: true },
      { t: 'Tubus nach Standard fixieren', why: 'SAA: Fixierung – Dislokation beim Umlagern verhindern.' },
      { t: 'Dokumentation (Größe, Uhrzeit, Cuffdruck, Lagekontrolle)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Cuffs prall blocken, bis die Spritze leer ist, damit nichts undicht ist', why: 'SAA: Cuffdruckmessung, maximal 60 cm H₂O.' },
      { t: 'Tubus einführen, obwohl der Patient würgt und abwehrt', why: 'SAA-Kontraindikation: erhaltene Schutzreflexe – Gefahr von Erbrechen und Aspiration.' },
      { t: 'Beim Säugling einen Larynxtubus der kleinsten Größe legen', why: 'SAA: Larynxtubus für Neugeborene, Säuglinge und Kleinkinder nicht empfohlen.' }
    ]
  },
  // ===================================================================== Larynxmaske 2. Generation (SAA S. 23, 25)
  {
    id: 'lmad', name: 'Larynxmaske (2. Generation)', icon: '🌬️', inv: 'lmad',
    kurz: 'Larynxmaske mit Drainagekanal nach SAA – größtmögliche Maske, Cuff faltenfrei entlüftet, blocken max. 60 cm H₂O.',
    kids: 'Kinder: Larynxmaske ist der EGA der Wahl (BPR PLS, v.a. bei schwieriger Beutel-Masken-Beatmung). Größe nach Gewicht laut Hersteller.',
    src: ['SAA/BPR 2025 – SAA Extraglottischer Atemweg, S. 23', 'SAA Larynxmaske mit Drainagekanal, S. 25', 'Handschuhe: Grundlagen'],
    steps: [
      { t: 'Indikation prüfen: Kreislaufstillstand oder Ateminsuffizienz mit Bewusstlosigkeit und fehlenden Schutzreflexen', why: 'SAA-Indikation EGA.', b: 1 },
      { t: 'Kontraindikationen ausschließen: erhaltene Schutzreflexe, komplette Verlegung der oberen Atemwege', why: 'SAA-Kontraindikationen.', crit: true, b: 1 },
      { t: 'Einwilligung nach mutmaßlichem Willen (Aufklärung beim Bewusstlosen nicht möglich)', why: 'SAA: Einwilligung nach dem mutmaßlichen Patientenwillen.' },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Speichel und Erbrochenem.', crit: true, b: 2 },
      { t: 'Größe wählen: größtmögliche Maskengröße', why: 'SAA: größtmögliche Maske – sie dichtet besser ab.', b: 2 },
      { t: 'Sicht- und Funktionskontrolle des Cuffs', why: 'SAA: Cuff vor dem Einführen prüfen.' },
      { t: 'Cuff komplett faltenfrei entlüften, Cuffspitze gleitfähig machen', why: 'SAA: Eine gefaltete Spitze schlägt um und verlegt den Kehlkopfeingang.' },
      { t: 'Kopf in Neutral- oder leichter Schnüffelposition, Mund weit öffnen, ggf. Erbrochenes entfernen', why: 'SAA-Lagerung.' },
      { t: 'Mittig am harten Gaumen entlang einführen, hinter der Zunge der Gaumenwölbung folgen', why: 'SAA: ggf. Daumen und Zeigefinger als „Schienung“, freie Hand unter dem Kopf.' },
      { t: 'Vorschieben, bis deutlicher Widerstand spürbar ist', why: 'SAA: Widerstand = Spitze sitzt im oberen Ösophagussphinkter.' },
      { t: 'Lage verifizieren', why: 'SAA: Lage vor dem Blocken prüfen (z.B. Fixierlasche / Zahnmarkierung).' },
      { t: 'Cuff blocken (max. Cuffvolumen nicht überschreiten), Cuffdruck messen (max. 60 cm H₂O)', why: 'SAA: maximaler Cuffdruck 60 cm H₂O.', crit: true },
      { t: 'Beatmungsbeutel anschließen und beatmen (Beatmungsdruck < 25 mbar)', why: 'SAA: Beatmungsdruck < 25 mbar.' },
      { t: 'Magensonde in den Drainagekanal einführen', why: 'SAA: Lässt sie sich problemlos einführen, spricht das für die richtige Lage.' },
      { t: 'Lagekontrolle: Thoraxbewegungen, Kapnografie, Auskultation, Bubble-Test am Drainagekanal', why: 'SAA-Erfolgsprüfung. Bei Problemen: Lagekorrektur, andere Größe, Beutel-Masken-Beatmung.', crit: true },
      { t: 'Fixieren (Pflaster bzw. Fixierlasche)', why: 'SAA: ggf. Fixierung mit Pflasterstreifen.' },
      { t: 'Dokumentation (Größe, Uhrzeit, Cuffdruck, Lagekontrolle)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Eine Nummer kleiner wählen, weil sie sich leichter einführen lässt', why: 'SAA: größtmögliche Maskengröße – eine zu kleine Maske dichtet nicht ab.' },
      { t: 'Cuff vor dem Einführen leicht gefüllt lassen, damit er sich besser anlegt', why: 'SAA: Cuff komplett faltenfrei entlüften.' },
      { t: 'Bei Undichtigkeit Luft über das maximale Cuffvolumen nachspritzen', why: 'SAA: maximales Cuffvolumen nicht überschreiten – stattdessen Lage korrigieren oder Größe wechseln.' }
    ]
  },
  // ===================================================================== i-gel (SAA S. 23, 26)
  {
    id: 'igel', name: 'i-gel®', icon: '🌬️', inv: 'igel',
    kurz: 'Extraglottischer Atemweg ohne blockbaren Cuff – Größe nach Gewicht, keine Finger in den Mund, Beatmungsdruck ≤ 40 mbar.',
    kids: 'Kinder: i-gel® gibt es ab 2 kg (Größe 1, rosa) – Farbcode und Gewicht auf der Verpackung prüfen.',
    src: ['SAA/BPR 2025 – SAA Extraglottischer Atemweg, S. 23', 'SAA i-gel®, S. 26', 'Handschuhe: Grundlagen'],
    steps: [
      { t: 'Indikation prüfen: Kreislaufstillstand oder Ateminsuffizienz mit Bewusstlosigkeit und fehlenden Schutzreflexen', why: 'SAA-Indikation EGA.', b: 1 },
      { t: 'Kontraindikationen ausschließen: erhaltene Schutzreflexe, komplette Verlegung der oberen Atemwege', why: 'SAA-Kontraindikationen.', crit: true, b: 1 },
      { t: 'Einwilligung nach mutmaßlichem Willen (Aufklärung beim Bewusstlosen nicht möglich)', why: 'SAA: Einwilligung nach dem mutmaßlichen Patientenwillen.' },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Speichel und Erbrochenem.', crit: true, b: 2 },
      { t: 'Größe nach Gewicht wählen (Farbcode, Angabe auf der Verpackung prüfen)', why: 'SAA: richtige Größe – i-gel® z.B. Größe 4 (grün) 50–90 kg.', b: 2 },
      { t: 'Sicht- und Funktionskontrolle', why: 'SAA: vor dem Einführen prüfen.' },
      { t: 'Mit wasserbasiertem Gleitmittel gleitfähig machen', why: 'SAA: wasserbasiertes Gleitmittel.' },
      { t: 'Kopf leicht überstrecken, Kinn sanft herunterdrücken, ggf. Erbrochenes entfernen', why: 'SAA-Lagerung.' },
      { t: 'Ohne Finger im Mund mit sanftem Druck am harten Gaumen entlang einführen, bis Widerstand spürbar ist', why: 'SAA: keine Finger in den Mund; falls nötig „tiefe Rotation“.' },
      { t: 'Beatmen (Beatmungsdruck ≤ 40 mbar)', why: 'SAA: i-gel® Beatmungsdruck ≤ 40 mbar.' },
      { t: 'Lagekontrolle: Thoraxbewegungen, Kapnografie, Auskultation, kaum Nebengeräusche im Rachen', why: 'SAA-Erfolgsprüfung. Schneidezähne ruhen auf der Beißkeil-Markierung; ggf. Korrektur mit Esmarch-Handgriff.', crit: true },
      { t: 'Mit Pflasterstreifen fixieren', why: 'SAA: Fixierung mit Pflasterstreifen.' },
      { t: 'Magensonde über den gastrischen Kanal einführen und absaugen', why: 'SAA: Eingang mit etwas Gleitmittel versehen; dauerhaften Sog vermeiden.' },
      { t: 'Dokumentation (Größe, Uhrzeit, Lagekontrolle)', why: 'SAA Standardvorgehen.' }
    ],
    traps: [
      { t: 'Cuff mit der Spritze blocken', why: 'Das i-gel® hat keinen blockbaren Cuff – der Gel-Cuff passt sich selbst an.' },
      { t: 'Mit zwei Fingern im Mund die Zunge zur Seite halten', why: 'SAA: Zum Einführen keine Finger in den Mund des Patienten.' },
      { t: 'Über den Magensondenkanal dauerhaft absaugen', why: 'SAA: dauerhaften Sog vermeiden – er schädigt die Schleimhaut.' }
    ]
  },
  // ===================================================================== Beutel-Masken-Beatmung (keine eigene SAA – Prüfungswissen 11.5.1, BPR)
  {
    id: 'bmv', name: 'Beutel-Masken-Beatmung', icon: '🎈', inv: null, act: ['beutel'],
    kurz: 'Das Basisverfahren jeder Beatmung und die Rückfallebene bei jedem anderen Atemweg – Maske dicht, Thorax hebt sich, kein Überdruck.',
    kids: 'Kinder: Beutel-Masken-Beatmung ist das Mittel der ersten Wahl (BPR PLS, ggf. 2-Helfer-Technik, FiO₂ 1,0). Säuglinge: Kopf in Neutralposition. Neugeborene: zunächst Raumluft, 5 initiale Beatmungen.',
    src: ['Prüfungswissen Kap. 11.5.1 Beutel-Masken-Beatmung', 'SAA/BPR 2025 – BPR Reanimation ALS / PLS (S. 86, 88), SAA EGA (Alternative), S. 23', 'ERC-Leitlinien 2025'],
    steps: [
      { t: 'Indikation erkennen: Atemstillstand oder insuffiziente Atmung (Brady-/Tachypnoe mit Hypoxie)', why: 'Prüfungswissen: Mittel der ersten Wahl zur sofortigen Oxygenierung bei Apnoe oder Hypoventilation.' },
      { t: 'Eigenschutz: Handschuhe anziehen', why: 'Kontakt mit Speichel und Erbrochenem.', crit: true, b: 1 },
      { t: 'Beutel mit Reservoir bzw. Demand-Ventil an Sauerstoff anschließen, Absaugung bereitlegen', why: 'Prüfungswissen: Beutel mit Demand-Ventil oder Reservoir – ohne O₂ nur Raumluft.', b: 1 },
      { t: 'Maskengröße wählen: von der Nasenwurzel zum Kinn, Mund und Nase vollständig umschlossen', why: 'Prüfungswissen: Die Maske muss Mund und Nase vollständig umschließen.', b: 1 },
      { t: 'Mund inspizieren, ggf. absaugen bzw. Fremdkörper entfernen', why: 'Erst den Atemweg frei machen – sonst wird Erbrochenes in die Lunge beatmet.', crit: true },
      { t: 'Atemweg öffnen: Kopf überstrecken, Kinn anheben (Esmarch)', why: 'Ohne offenen Atemweg geht die Luft in den Magen. Bei V.a. HWS-Trauma: Esmarch ohne Überstrecken.' },
      { t: 'Bei fehlenden Schutzreflexen Guedel- oder Wendl-Tubus passender Größe einlegen', why: 'Prüfungswissen: Beatmungshilfe hält die Zunge vom Rachen weg.' },
      { t: 'Maske von der Nasenwurzel in Richtung Kinn aufsetzen', why: 'Prüfungswissen: Aufsetzen von der Nasenwurzel nach unten.' },
      { t: 'C-Griff: Daumen und Zeigefinger drücken die Maske auf, drei Finger ziehen den Unterkiefer am Knochen an die Maske', why: 'Prüfungswissen: den Kiefer zur Maske ziehen – nicht die Maske ins Gesicht drücken.', crit: true },
      { t: 'Beutel langsam und gleichmäßig drücken, bis sich der Thorax hebt', why: 'Prüfungswissen: sichtbare Thoraxhebung = ausreichendes Tidalvolumen. Langsam = weniger Mageninsufflation.' },
      { t: 'Ausatmen lassen, mit physiologischer Frequenz weiterbeatmen', why: 'Prüfungswissen: Atemhub beenden, physiologische Atemfrequenz.' },
      { t: 'Erfolgskontrolle: Thoraxhebung, SpO₂, Kapnografie', why: 'Bei Undichtigkeit: Kopf- und Handposition, Maskengröße prüfen, Zwei-Helfer-Methode (Doppel-C-Griff).' },
      { t: 'Dokumentation (Beginn, Frequenz, O₂, Wirkung)', why: 'Standard bei jeder Maßnahme.' }
    ],
    traps: [
      { t: 'Beutel schnell und kräftig komplett ausdrücken, damit viel Luft ankommt', why: 'Prüfungswissen: zu hohe Volumina und Drücke → Mageninsufflation, Aspiration, sinkender venöser Rückfluss.' },
      { t: 'Mit den Fingern auf die Weichteile unter dem Kinn drücken, um die Maske zu halten', why: 'Das drückt die Zunge nach hinten und verlegt den Atemweg – nur am Unterkieferknochen greifen.' },
      { t: 'Bei Undichtigkeit einfach schneller und mit mehr Druck beatmen', why: 'Prüfungswissen: Undichtigkeit → Kopfposition, Handposition, Maskengröße, Beatmungshilfe, Zwei-Helfer-Methode.' }
    ]
  }
];
