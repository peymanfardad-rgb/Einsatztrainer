/* Themenfeld 10: Einsatztaktik, Organisation, Kommunikation, Hygiene & Recht – ausgearbeitet am 10.12.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025 (für ein Krankheitsbild der BPR vor der allgemeinen SAA).
 * Hauptquelle: Sources/Themenfelder/Themenfeld_10_….pdf (Kompendium, 29 PDF-Seiten; Text in Sources/_Text/Themenfeld_10.txt):
 * Übersicht S. 1–2, Block 1 Kommunikation / CRM S. 3–5, Block 2 Recht I (Patientenrechte, BPR) S. 6–9,
 * Block 3 Recht II (StVO, Arbeitsschutz, Medizinprodukte, KLR) S. 10–12, Block 4 Hygiene / Immunsystem / Infektionsschutz S. 13–15,
 * Block 5 Einsatzorganisation / Rettungstechnik / Transport S. 16–18, Block 6 MANV / Gefahrgut / Katastrophenmedizin S. 19–21,
 * Antwort-Block S. 22–29.
 * Abgeglichen mit dem SAA/BPR-Text: BPR Aufklärung S. 14–15, Einwilligungsfähigkeit S. 16, Behandlungs- / Transportverweigerung S. 17–18,
 * SAA Tourniquet S. 29, Beckenschlinge S. 30, Achsengerechte Immobilisation S. 31, Allgemeine Erläuterungen / Standardvorgehen
 * Medikamentengabe S. 40–41, BPR Basismaßnahmen S. 73–74, BPR Polytrauma (Schockraumkriterien) S. 154, BPR Sepsis S. 157–158.
 * Abweichungen des Kompendiums (als Prüfungsfalle gelehrt):
 * – qSOFA: Kompendium und BPR-Erläuterung S. 158 „AF ≥ 22, RRsys ≤ 100“; BPR-Flowchart S. 157: AF > 22/min, RRsys < 100 mmHg (App lehrt ≥ / ≤ und nennt den Unterschied)
 * – Tourniquet „5–7 cm proximal“ (SAA Tourniquet: ca. 5–10 cm proximal, gelenkfern, nicht am Fibulaköpfchen, nicht über Kleidung)
 * – „SAA Achsengerechte Immobilisation (Cave schweres SHT)“: diese SAA regelt die Reposition dislozierter Frakturen; die Regel
 *   „keine starre HWS-Orthese bei schwerem SHT“ ist S3-Leitlinie Polytrauma / Lehrbuch (so auch in den App-Fällen)
 * – Schockraum-Kriterium „Tod eines Insassen“ (BPR Polytrauma: Sturz > 3 m, Ejektion, Fraktur langer Röhrenknochen – „Tod eines
 *   Insassen“ steht nicht darin)
 * – Verweigerungsformular „vom Patienten unterschreiben lassen“ (BPR: Pat.-Unterschrift empfehlenswert, aber nicht zwingend;
 *   Zeugenunterschrift der Besatzung ausnahmslos)
 * – „Ehegatten haben keine automatische Vertretungsbefugnis“: seit 01.01.2023 Ehegatten-Notvertretungsrecht § 1358 BGB
 *   (Gesundheitssorge, max. 6 Monate). Neue Zählung: Betreuung § 1814 ff., Vorsorgevollmacht § 1820, Patientenverfügung § 1827 BGB –
 *   SAA und Kompendium nennen noch §§ 1896 ff., 1901a, 1901c (Grundlagenwissen, nicht in deinen Quellen)
 * Lehrbuch ohne SAA-Regel (so gekennzeichnet): Kommunikationsmodelle, CRM-Leitsätze, StVO, SGB VII / NSV-Stufenplan, MPBetreibV,
 * KLR, Immunologie, IfSG, Hygiene (TRBA 250), Rettungsmittel-Normen, Luftrettung, Arbeitstechniken, MANV / PRIOR, ADR / FwDV 500. */
window.ET_LERN.quellen.TF10 = 'Themenfeld-10-Kompendium (Sources/Themenfelder)';

window.ET_LERN.themen.push(
  {
    sub: 'tf10-recht', stand: '22.12.2026',
    kurz: 'Rund **70 % der Zwischenfälle** gehen auf menschliche Faktoren zurück – deshalb **CRM**: Closed Loop, 10-for-10, strukturierte Übergabe. Dazu das Recht im Einsatz: jede Maßnahme braucht **Indikation + Einwilligung** (BPR Aufklärung), die **Verweigerung** läuft nach BPR, die **Schweigepflicht** gilt auch gegenüber der Polizei, und Sonderrechte sind keine Vorfahrt.',
    abschnitte: [
      { t: 'Fehler entstehen im System', p: [
        '**Human Factors**: ca. 70 % aller Zwischenfälle; unter Zeitdruck werden Signale übersehen',
        '**Schweizer-Käse-Modell (Reason)**: Schaden entsteht, wenn latente Systemfehler, Umgebung und aktive Fehler wie Löcher hintereinander liegen',
        '**Shannon & Weaver**: Sender → Kanal (Störquellen: Lärm, Funk, Stress) → Empfänger; **Schulz von Thun**: jede Nachricht hat Sachinhalt, Selbstoffenbarung, Beziehung, Appell',
        '**Carl Rogers** (Patientengespräch, Debriefing): Empathie, Echtheit (Kongruenz), Akzeptanz, aktives Zuhören'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 3' },
      { t: 'CRM-Werkzeuge im Einsatz', tab: [
        ['Werkzeug', 'Ablauf', 'Typischer Fehler'],
        ['Closed Loop', '1. Person mit Namen ansprechen + klarer Auftrag (Wirkstoff, Konzentration, Dosis) – 2. Empfänger wiederholt wörtlich (Read-Back) – 3. Sender bestätigt', 'Anweisung „in den Raum“ → niemand fühlt sich zuständig oder Doppelgabe'],
        ['10-for-10', '„Stopp! 10-for-10!“ – 10 s innehalten: Fakten, Optionen / Risiken (Plan A / B), Aufgaben für die nächsten 10 min, Re-Evaluation', 'dabei Thoraxkompressionen unterbrechen (lebenserhaltende Maßnahmen laufen weiter)'],
        ['FORDEC', 'Facts – Options – Risks – Decision – Execution – Check', 'Risiko-Check überspringen'],
        ['Übergabe ISBAR / ATMIST', 'Identität, Situation, Background, Assessment, Recommendation; Trauma: Age, Time, Mechanism, Injuries, Symptoms, Treatment', 'Übergabe nebenbei beim Umlagern'],
        ['Debriefing / CIRS', 'nach dem Einsatz: vertraulich, gleiches Rederecht, Ich-Botschaften auf der Sachebene; Beinahe-Fehler anonym ins CIRS', 'Schuldzuweisungen']
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 3–5' },
      { t: 'Medikationssicherheit nach SAA', p: [
        'Bei **jeder** Medikamentengabe: **6-R-Regel**, Spritzen mit **DIVI-ISO-Aufkleber** kennzeichnen, **4-Augen-Prinzip** (Doppelkontrolle bei Vorbereitung und Gabe)',
        '**Gesicherte Kommunikation**: die ausführende Person wiederholt die Anordnung mündlich – besonders Präparatename und Dosis',
        'Jedes Teammitglied darf Zweifel äußern (Speaking up) und ein 10-for-10 einfordern – auch Auszubildende'
      ], q: 'SAA/BPR 2025, PDF-S. 40–41' },
      { t: 'BPR Aufklärung', p: [
        'Jede invasive Maßnahme ist eine **Körperverletzung** – gerechtfertigt nur durch **Indikation + Einwilligung nach Aufklärung** („informed consent“)',
        'Aufklären soll der **höchstqualifizierte Anwesende**, der die Maßnahme beherrscht; er nennt seine **Qualifikation**',
        'Inhalt verständlich (ohne Fachbegriffe): Grund, Nutzen, Risiken, Alternativen, Nachteile einer Ablehnung; im Notfall auch mündlich direkt vor der Maßnahme',
        'Bewusstlos / nicht einwilligungsfähig → **mutmaßlicher Wille**; Ablehnung indizierter Maßnahmen oder nicht entscheidungsfähig → **NA / TNA** hinzuziehen',
        'Ablehnung von Maßnahmen durch nichtärztliches Personal ist zu **akzeptieren**; fehlende Befund- / Dokumentationspflicht kann zur **Beweislastumkehr** führen'
      ], q: 'SAA/BPR 2025, PDF-S. 14–15' },
      { t: 'BPR Behandlungs- und Transportverweigerung', tab: [
        ['Lage', 'Vorgehen'],
        ['Hohe Behandlungspflichtigkeit (manifeste ABCDE-Problematik oder nicht sicher auszuschließen) + einwilligungsfähig', 'NA hinzuziehen, verschärfte Aufklärung („in sehr klaren Worten“); bleibt die Ablehnung: Formblatt, Zeugen, Kopie beim Pat., angemessene Hilfe sichern (112, 116 117, Hausarzt)'],
        ['Niedrige Behandlungspflichtigkeit + einwilligungsfähig', 'Aufklärung; bleibt die Ablehnung: Formblatt, Kopie, 112 / 116 117 / Hausarzt'],
        ['Nicht einwilligungsfähig / unklar', 'NA / TNA, gesetzlichen Vertreter (Eltern, Betreuer, Bevollmächtigter) einbeziehen, sonst Angehörige; ggf. Behandlung / Transport nach gesetzlicher Grundlage (§ 34 StGB, PsychKG), unmittelbarer Zwang durch die Polizei'],
        ['Pat. will transportiert werden, RD sieht keine Notwendigkeit', 'BPR rät nichtärztlichem Personal ab, den Pat. gegen seinen Willen vor Ort zu lassen'],
        ['Unterschriften', 'Pat.-Unterschrift empfehlenswert, nicht zwingend; gesetzlicher Vertreter möglichst; Zeugenunterschrift der Besatzung ausnahmslos']
      ], q: 'SAA/BPR 2025, PDF-S. 16–18' },
      { t: 'Strafrecht, Zivilrecht, NotSanG', p: [
        'Gegen den erklärten Willen festhalten, fixieren, sedieren oder transportieren = **Freiheitsberaubung (§ 239)** / **Nötigung (§ 240 StGB)**; Ausnahmen: Notwehr (§ 32), Notstand (§ 34), PsychKG',
        '**Garantenstellung (§ 13 StGB)**: Unterlassen indizierter Maßnahmen ist wie aktives Tun strafbar; **§ 323c** gilt für jeden',
        '**§ 2a NotSanG** (eigenverantwortlich, 4 Voraussetzungen, NotSan trägt Anordnungs- und Durchführungsverantwortung) vs. **§ 4 Abs. 2 Nr. 2c** (SAA, ÄLRD trägt Anordnungs-, NotSan Durchführungsverantwortung)',
        '**Patientenrechtegesetz** §§ 630c–h BGB: Aufklärung (630e), Einwilligung (630d), Dokumentation (630f, mind. 10 Jahre), Einsicht (630g), Beweislast (630h)',
        '**§ 203 StGB** gilt gegenüber **jedem** (auch Polizei, Angehörige) und über den Tod hinaus; Bruch nur bei Einwilligung, gesetzlicher Meldepflicht oder § 34 StGB',
        'Gesetzliche Vertreter: Eltern (§ 1626), Betreuer, Vorsorgebevollmächtigte; seit 2023 zusätzlich **Ehegatten-Notvertretungsrecht § 1358 BGB** (Gesundheitssorge, max. 6 Monate)'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 6–8; SAA/BPR 2025, PDF-S. 17–18; § 1358 BGB: Grundlagenwissen (nicht in deinen Quellen)' },
      { t: 'Straßenverkehr, Arbeitsschutz, Medizinprodukte', p: [
        '**§ 35 Abs. 5a StVO Sonderrechte** (fahrzeugbezogen, bei höchster Eile) nur unter **gebührender Berücksichtigung der öffentlichen Sicherheit (Abs. 8)**; **§ 38 Wegerecht** nur mit **Blaulicht UND Horn** – nie Vorfahrt; polizeiliche Weisungen gehen vor (§ 36)',
        'Eigenunfall: anhalten, sichern, Verletzte versorgen, Polizei über die Leitstelle (§ 34 StVO)',
        '**Arbeitsunfall (SGB VII)**: äußeres, unfreiwilliges Ereignis im Dienst (auch Wegeunfall); Kostenträger BG / Unfallkasse, **D-Arzt**; Nadelstich = Arbeitsunfall',
        'NSV: Blutung anregen, desinfizieren, sofort D-Arzt / Betriebsarzt (**PEP möglichst < 2 h**, nach 72 h nicht mehr), Indexpatient, Unfallanzeige, Kontrollen',
        '**MPBetreibV**: Anwendung nur nach **Einweisung** (§§ 4, 11; bei aktiven Geräten dokumentiert, auch nach größeren Software-Updates); Funktionsprüfung vor Gebrauch; **STK** (§ 12, aktive Geräte, spätestens alle 2 Jahre) / **MTK** (§ 15, Messgeräte, Blutdruck alle 2 Jahre); **MP-Buch** (§ 13); defekt → sperren, schwerwiegende Vorkommnisse unverzüglich an das **BfArM** (§ 3 MPAMIV)',
        'Kosten: 75–80 % Vorhaltekosten (v. a. Personal); Wirtschaftlichkeitsgebot § 12 SGB V; Transportscheine nicht selbst ändern (§ 267 StGB)'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 10–12 (Lehrbuch); MPBetreibV 2025, MPAMIV (Stand 22.12.2026)' },
      { t: 'Betäubungsmittel durch Notfallsanitäter', p: [
        '**§ 13 Abs. 1b BtMG**: Notfallsanitäter dürfen BtM der Anlage III **ohne vorherige ärztliche Anordnung** geben, wenn sie nach **standardisierten ärztlichen Vorgaben in Textform** handeln, **nicht auf einen Arzt gewartet** werden kann und die Gabe **Gesundheitsgefahren abwendet oder erhebliche Beschwerden lindert**',
        'Das Ziel darf ohne BtM nicht erreichbar sein (§ 13 Abs. 1 BtMG); die SAA verlangt Schulung und regelmäßige Zertifizierung',
        '**Nachweis**: Wer nach Abs. 1b gibt, dokumentiert **Verbleib und Bestand** (§ 6 BtMVV); ein beauftragter Arzt verschreibt, eine Apotheke prüft die Vorräte **mindestens halbjährlich**',
        'BtM **gesondert aufbewahren** und gegen unbefugte Entnahme sichern (§ 15 BtMG)'
      ], q: 'BtMG, BtMVV (gesetze-im-internet.de, Stand 22.12.2026); SAA/BPR 2025, PDF-S. 9' },
      { t: 'Wer entscheidet, wenn der Patient es nicht kann?', tab: [
        ['Wer / was', 'Voraussetzung', 'Merke'],
        ['Patientenverfügung (§ 1827 BGB)', 'volljährig, beim Verfassen einwilligungsfähig, **schriftlich**, konkrete Maßnahmen', 'bindet nur, wenn sie auf die **aktuelle Situation** passt; jederzeit formlos widerrufbar'],
        ['Vorsorgebevollmächtigte (§ 1820 BGB)', 'Vollmacht für Gesundheitsfragen', 'Umfang prüfen, zeigen lassen'],
        ['Betreuer (§ 1814 BGB)', 'vom Gericht bestellt', 'nur im genannten Aufgabenkreis'],
        ['Ehegatte (§ 1358 BGB)', 'Partner wegen Bewusstlosigkeit oder Krankheit entscheidungsunfähig', 'höchstens **6 Monate**; nicht bei Trennung, Betreuer oder anderer Vollmacht'],
        ['Niemand erreichbar', 'Maßnahme ist **unaufschiebbar**', '**mutmaßlicher Wille** (§ 630d Abs. 1 BGB), im Zweifel für das Leben']
      ], q: 'BGB (gesetze-im-internet.de, Stand 22.12.2026); SAA/BPR 2025, PDF-S. 14, 18; Notfallsanitäter Heute, PDF-S. 118' },
      { t: 'Minderjährige und Kinderschutz', p: [
        '**Keine feste Altersgrenze** (BPR): unter 14 nicht einwilligungsfähig, über 16 oft schon; es zählen Alter, Reife und Schwere der Situation',
        'Eltern nicht erreichbar und Kind nicht einwilligungsfähig → vorgehen wie bei unwirksamer Verweigerung Erwachsener: NA / TNA, gesetzliche Grundlage, dokumentieren',
        'Verlangt das Kind Schweigen gegenüber den Eltern: **Einzelfall**, der BPR rät dringend zu **ärztlicher Unterstützung**',
        '**§ 4 KKG** bei Verdacht auf Kindeswohlgefährdung: ansprechen und Hilfe anbieten (nur wenn das den Schutz nicht gefährdet) → Beratung durch erfahrene Fachkraft → **Jugendamt informieren ist erlaubt**; bei **dringender Gefahr unverzüglich**'
      ], q: 'SAA/BPR 2025, PDF-S. 16; § 4 KKG (Stand 22.12.2026)' },
      { t: 'Unterbringung gegen den Willen (PsychKG NRW)', p: [
        '**Voraussetzungen (§ 11)**: krankheitsbedingtes Verhalten + **gegenwärtige**, **erhebliche** Selbst- oder Fremdgefährdung + **nicht anders abwendbar**; fehlende Behandlungsbereitschaft allein genügt nie',
        '**Regelfall (§ 12)**: Amtsgericht ordnet an, auf Antrag der örtlichen Ordnungsbehörde mit ärztlichem Zeugnis',
        '**Sofort (§ 14)**: bei Gefahr im Verzug nimmt die **Ordnungsbehörde** die Unterbringung vor – mit **ärztlichem Zeugnis** (höchstens vom Vortag, persönliche Untersuchung); danach unverzüglich Antrag beim Gericht. Ohne Beschluss bis zum **Ablauf des Folgetages** → Entlassung',
        'Der Rettungsdienst **ordnet nichts an**: versorgen, Arzt holen, transportieren; Zwang übernimmt die Polizei',
        'Andere Bundesländer haben eigene Gesetze (PsychKG, Unterbringungsgesetz)'
      ], q: 'PsychKG NRW, Fassung ab 01.07.2025 (recht.nrw.de)' }
    ],
    merke: [
      'Jede Anordnung im Closed Loop – Name, Auftrag, Read-Back, Bestätigung.',
      '10-for-10 darf jeder fordern – die Herzdruckmassage läuft weiter.',
      'Einwilligungsfähig + Ablehnung = akzeptieren, aber NA / TNA, verschärfte Aufklärung, dokumentieren.',
      'Schweigepflicht auch gegenüber der Polizei.',
      'Wegerecht nur mit Blaulicht UND Horn – und nie Vorfahrt.'
    ],
    fallen: [
      'Dem Polizisten ungefragt oder auf Nachfrage den Alkoholgeruch des Patienten mitteilen – § 203 StGB (Ausnahme nur bei gegenwärtiger Gefahr, z. B. Weiterfahrt → § 34).',
      'Mit Blaulicht ohne Horn über Rot fahren und auf das Wegerecht vertrauen.',
      '„Über Risiken aufgeklärt“ als Floskel dokumentieren – konkrete Risiken und Ablehnungsgründe gehören ins Protokoll.'
    ],
    abw: [
      { gilt: 'BPR: Unterschrift des Patienten **empfehlenswert, nicht zwingend**; die Besatzung unterschreibt als Zeuge immer.', lb: 'Pat. „muss“ das Verweigerungsformular unterschreiben' },
      { gilt: '**MPBetreibV 2025**: Einweisung §§ 4 und 11, STK **§ 12**, Medizinproduktebuch **§ 13**, MTK **§ 15**.', lb: 'Einweisung § 10, STK § 11, MP-Buch § 12, MTK § 14 (alte Zählung)' },
      { gilt: '**§ 1358 BGB** (seit 2023): befristetes Notvertretungsrecht für Ehegatten in Gesundheitsfragen (die SAA nennt noch die alten §§ 1896 / 1901c).', lb: '„Ehegatten haben keine Vertretungsbefugnis“' }
    ],
    links: [['score', 'fallen'], ['inv', 'standard'], ['mega', 'vf'], ['fall', 'hypervent'], ['fall', 'hypo'], ['sz', 'verweigerung'], ['sz', 'psych'], ['sz', 'beschwerde'], ['sz', 'doku'], ['sz', 'sonderrechte'], ['sz', 'medizinprodukte'], ['sz', 'englisch']],
    quellen: ['Themenfeld-10-Kompendium, PDF-S. 3–12', 'SAA/BPR 2025, PDF-S. 14–18, 40–41']
  },
  {
    sub: 'tf10-hyg', stand: '10.12.2026',
    kurz: 'Hygiene schützt Patient und Team: **Händedesinfektion** nach den 5 WHO-Momenten, **PSA nach BPR Basismaßnahmen** (bei biologischen Gefahren FFP2 / FFP3, doppelte Handschuhe), richtige Desinfektion je Erreger. Dazu die Grundlagen des **Immunsystems**, das **IfSG** und die **BPR Sepsis**.',
    abschnitte: [
      { t: 'Immunsystem', tab: [
        ['', 'Angeborene (unspezifische) Abwehr', 'Erworbene (spezifische) Abwehr'],
        ['Wirkt', 'sofort, von Geburt an', 'nach Antigenkontakt (Erstantwort bis ca. 1 Woche), mit Gedächtnis'],
        ['Zellulär', 'Granulozyten, Monozyten / Makrophagen, NK-Zellen, Mastzellen', 'T-Lymphozyten (Thymus): Helfer-, Killer-, regulatorische Zellen'],
        ['Humoral', 'Komplementsystem C1–C9 (Opsonierung, Membranangriffskomplex), Lysozym', 'B-Lymphozyten (Knochenmark) → Plasmazellen → Antikörper'],
        ['Barrieren', 'intakte Haut, Säureschutzmantel, Magensäure, Schleimhäute', '–']
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 13 (Lehrbuch)' },
      { t: 'Antikörper und Impfung', p: [
        '**IgG** (ca. 80 %): spät / Zweitinfektion, als einzige Klasse **plazentagängig** (Nestschutz)',
        '**IgM**: großes Pentamer, **erster Antikörper** bei akuter Erstinfektion; **IgA**: Schleimhäute, Muttermilch; **IgE**: Parasiten, Typ-I-Allergie (Mastzellen); **IgD**: Rezeptor auf B-Zellen',
        '**Aktive Impfung**: Antigen → eigene Antikörper + Gedächtniszellen, Schutz verzögert, hält lange; **passive**: fertige Immunglobuline, Schutz sofort, nur Wochen bis wenige Monate',
        '**Kontamination** = Verunreinigung ohne Vermehrung; **Infektion** = Erreger dringt ein und vermehrt sich'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 13' },
      { t: 'Händehygiene und PSA', p: [
        '**5 Momente (WHO)**: vor Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit infektiösem Material, nach Patientenkontakt, nach Kontakt mit der Patientenumgebung',
        '3–5 ml auf **trockene** Hände, **30 s** einreiben (viruzid oft 60 s); keine Ringe, Uhren, Nagellack (TRBA 250); **Handschuhe ersetzen keine Händedesinfektion**',
        '**BPR Basismaßnahmen**: RD-Schutzkleidung + Einmalhandschuhe; bei biologischen Gefahren gemäß Hygienekonzept Infektionsschutzanzug / Schutzkittel, **FFP2- bzw. FFP3-Maske**, Schutzbrille, **doppelte Handschuhe**',
        'Symptome möglichst mit **Sicherheitsabstand** abfragen, Kontakt auf das Nötige beschränken, Klinik unter Angabe der Gefahr **voranmelden**',
        'Ausziehen der PSA ist der gefährlichste Moment → **Buddy-Check**'
      ], q: 'SAA/BPR 2025, PDF-S. 73–74; Themenfeld-10-Kompendium, PDF-S. 14' },
      { t: 'Erreger und Schutzmaßnahmen', tab: [
        ['Erreger', 'Übertragung', 'Maßnahmen'],
        ['Offene Lungen-Tbc, Masern, Varizellen', 'aerogen', 'Personal FFP2, Patient MNS **ohne Ausatemventil**'],
        ['Meningokokken, Influenza, COVID-19', 'Tröpfchen', 'MNS / FFP2, Patient MNS; Meningokokken: Umgebungsprophylaxe klären'],
        ['MRSA, 3MRGN / 4MRGN', 'Kontakt (Haut, Wunden)', 'Basishygiene + Schutzkittel, Handschuhe, Wischdesinfektion; kein Vollschutzanzug bei abgedeckter Wunde'],
        ['Noroviren', 'fäkal-oral, Aerosol beim Erbrechen', 'Kittel, Handschuhe, MNS / FFP2, Brille; **viruzides** Mittel'],
        ['Clostridioides difficile', 'fäkal-oral, **Sporen**', 'nach der Desinfektion Hände **zusätzlich waschen** – Sporen sind alkoholresistent'],
        ['Ebola / Marburg (VHF)', 'Blut, Körperflüssigkeiten', 'Rückzug auf Abstand, FFP3-Vollschutz, Leitstelle / Gesundheitsamt']
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 13–15 (Lehrbuch)' },
      { t: 'Desinfektion und IfSG', p: [
        '**Reinigung vor Desinfektion vor Sterilisation**; Sinner-Kreis: Chemie, Temperatur, Mechanik, Zeit',
        'Patientennahe Flächen nach **jedem** Einsatz wischdesinfizieren; bei Problemkeimen die volle Einwirkzeit abwarten',
        '**IfSG**: § 6 / § 7 Meldepflicht; **§ 8**: der RD ist befreit, wenn der Patient unverzüglich in eine ärztlich geleitete Einrichtung kommt – **bei Transportverweigerung greift die Meldepflicht**',
        '§§ 23, 36 IfSG: Hygienepläne, Überwachung durch das Gesundheitsamt'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 14 (Lehrbuch)' },
      { t: 'BPR Sepsis', p: [
        'Verdacht auf Infektion + **qSOFA ≥ 2** (AF **≥ 22/min**, RRsys **≤ 100 mmHg**, akute Vigilanzminderung GCS < 15; Flowchart S. 157: „> 22“ / „< 100“) **und / oder NEWS2 ≥ 5**',
        'Vorher prüfen: Sepsis wahrscheinlichste Ursache? **Dehydratation** unwahrscheinlich? (sonst BPR Dehydratation)',
        'Bedarfsgerecht O₂ (**Ziel-SpO₂ 92–96 %**), venöser Zugang, angepasste VEL (**Ziel-MAP ≥ 65 mmHg**), Voranmeldung',
        'Pathophysiologie: fehlregulierte Wirtsantwort → NO-Vasodilatation (distributiver Schock), Kapillarleck, Mikrothromben, Laktat > 2 mmol/l; **qSOFA < 2 schließt Sepsis nicht aus**'
      ], q: 'SAA/BPR 2025, PDF-S. 157–158' }
    ],
    merke: [
      'Handschuhe ersetzen nie die Händedesinfektion.',
      'C. difficile: desinfizieren UND waschen.',
      'Tbc: du FFP2, der Patient MNS ohne Ventil.',
      'MRSA mit abgedeckter Wunde: Basishygiene + Kittel – kein Vollschutz.',
      'Sepsis: qSOFA ≥ 2 und / oder NEWS2 ≥ 5 → O₂ 92–96 %, VEL bis MAP ≥ 65.'
    ],
    fallen: [
      'qSOFA: Die BPR-Erläuterung (S. 158) und das Kompendium nennen **AF ≥ 22/min, RRsys ≤ 100 mmHg**; das Flowchart (S. 157) schreibt „> 22“ und „< 100“. Im Examen ≥ 22 / ≤ 100 nennen und den Unterschied kennen.',
      'Bei offener Tbc dem Patienten eine FFP-Maske mit Ausatemventil aufsetzen – die Ausatemluft geht ungefiltert in den RTW.',
      'Patient mit V. a. Meningokokken verweigert den Transport – Meldung ans Gesundheitsamt vergessen (§ 8 IfSG befreit nur bei Transport).',
      'Bei C. difficile nur alkoholisch desinfizieren – Sporen überleben.'
    ],
    links: [['sz', 'arbeitsunfall'], ['fall', 'sepsis'], ['fall', 'sepsis2'], ['fall', 'pflegeheim'], ['score', 'qsofa'], ['score', 'news2'], ['algo', 'schock'], ['med', 'vel'], ['inv', 'iv']],
    quellen: ['Themenfeld-10-Kompendium, PDF-S. 13–15', 'SAA/BPR 2025, PDF-S. 73–74, 157–158']
  },
  {
    sub: 'tf10-org', stand: '10.12.2026',
    kurz: 'Einsatztaktik beginnt **vor** dem Patienten: Gefahren nach **AAAA-C-EEEE**, Fahrzeugaufstellung, PSA (BPR Basismaßnahmen). Dann Lagerung, Rettungsmittel, Luftrettung und Rettungstechnik – und beim **MANV** der Wechsel von der Individual- zur Katastrophenmedizin mit Vorsichtung, Raumordnung und Gefahrgut-Kennzeichnung.',
    abschnitte: [
      { t: 'BPR Basismaßnahmen: Sicherheit zuerst', p: [
        'Gefahrenbeurteilung **dynamisch** (Anfahrt, 50 m auf Sicht, nach Aufstellung, im Einsatz); Wirkkette „Ursache – Wirkung – bedrohtes Objekt“',
        '**AAAA-C-EEEE**: Atemgifte, Ausbreitung, Atomare Gefahren, Angstreaktion – Chemische / biologische Stoffe – Explosion & Brand, Erkrankung / Verletzung, Elektrizität, Einsturz & Absturz',
        'Priorität: zuerst Gefahren, die die Gefahrenabwehr zunichtemachen (Verkehr, Maschinen, Brand, Explosion), dann die am meisten bedrohten Menschen; bei unkalkulierbarem Risiko **Rückzug** („kein Heldentod“)',
        'Aufstellung: außerhalb von Gefahrenbereich und Aufstellflächen (Drehleiter, RTH); bei nötiger Verkehrsabsicherung **erster RTW in Fahrtrichtung vor** der Einsatzstelle, sonst **dahinter** (sichere Abfahrt)',
        'PSA in „rauer“ Umgebung: Helm mit Visier und Nackenschutz, Schnittschutzhandschuhe'
      ], q: 'SAA/BPR 2025, PDF-S. 73–74' },
      { t: 'Lagerung', tab: [
        ['Lagerung', 'Wann', 'Achtung'],
        ['Oberkörper hoch 30–45° / Herzbett', 'Dyspnoe, Lungenödem, ACS; SHT 30° (wenn RR ausreichend)', 'nicht im Schock'],
        ['Beine hoch (Schocklage)', 'Volumenmangel', 'nicht bei den **5 B**: Birne (SHT), Brust, Bauch, Becken, Beine'],
        ['Linksseitenlage 15–30°', 'Schwangere ab ca. 20. SSW', 'bei CPR Uterus manuell nach links'],
        ['Extremität tief', 'akuter arterieller Verschluss', '–'],
        ['Extremität hoch', 'tiefe Venenthrombose', '–'],
        ['Stabile Seitenlage', 'bewusstlos mit Spontanatmung', 'Atemkontrolle']
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 16–18 (Lehrbuch)' },
      { t: 'Rettungsmittel und Luftrettung', p: [
        '**DIN EN 1789**: Typ A KTW, Typ B Notfall-KTW, **Typ C RTW**; **NEF nach DIN 75079** (Rendezvous, kein Transport)',
        'RTH für Primärrettung (Radius ca. 50–70 km), ITH für Verlegungen; Besatzung Pilot, NotSan (HEMS-TC), Notarzt',
        'Landeplatz: hindernisfreie Fläche ca. **25 × 25 m**, feste Aufsetzfläche; lose Teile sichern, Türen zu, Patient vor dem Rotorabwind schützen',
        'Annäherung **nur von vorn** im Blickfeld des Piloten nach Handzeichen, **nie von hinten** (Heckrotor), am Hang **von der Talseite**',
        'Flugphysiologie: mit der Höhe dehnen sich eingeschlossene Gase aus (**Boyle-Mariotte**: Pneumothorax, Ileus, Tubus-Cuff), der pO₂ sinkt (**Dalton**)'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 16–17 (Lehrbuch)' },
      { t: 'Rettungstechnik und SAA-Maßnahmen', p: [
        '**SAA Tourniquet**: lebensgefährliche Extremitätenblutung; **ca. 5–10 cm proximal**, gelenkfern, nicht am Fibulaköpfchen, **nicht über Kleidung**; zuziehen bis die Blutung steht, **Uhrzeit** notieren, im RD in der Regel nicht öffnen',
        '**SAA Beckenschlinge**: Kompression in Höhe der **Trochanter major** beidseits, Knie fixieren, Beine möglichst etwas innenrotiert; kein „Federungstest“',
        '**SAA Achsengerechte Immobilisation**: Reposition dislozierter Frakturen durch Zug am distalen Anteil, DMS vor und nach',
        'Schwerem SHT: keine starre HWS-Orthese (Halsvenen → ICP), stattdessen MILS, Headblocks, Vakuummatratze (S3 / Lehrbuch)',
        'Helmabnahme zu zweit (einer stabilisiert, einer zieht kippend ab, dann MILS); **Rautek** nur bei akuter Lebensgefahr; KED nur beim stabilen Patienten; Schaufeltrage: Kopfteil zuerst zu, zuletzt auf; Spineboard nicht für lange Transporte'
      ], q: 'SAA/BPR 2025, PDF-S. 29–31; Themenfeld-10-Kompendium, PDF-S. 17' },
      { t: 'MANV: Organisation', p: [
        '**MANV**: die Regelvorhaltung reicht nicht mehr (DIN 13050); Ziel ist, vermeidbare Todesfälle zu verhindern; Katastrophe = Infrastruktur zerstört, behördlich festgestellt',
        '**Erstes Rettungsmittel**: keine Einzelversorgung – Eigenschutz / Lage erkunden, **Lagemeldung** (Anzahl, Gefahren, Kräfte, LNA / OrgL), Gehfähige sammeln, **Vorsichtung** mit nur lebensrettenden Sofortmaßnahmen, Raum ordnen, Kräfte einweisen',
        '**LNA**: medizinische Leitung (weisungsbefugt, Transportprioritäten); **OrgL**: Organisation und Taktik; kein Patient fährt ohne Freigabe ab',
        'Raumordnung: Gefahrenbereich (nur Feuerwehr) → Patientenablage → **Behandlungsplatz** → Bereitstellungsraum / Rettungsmittelhalteplatz'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 19–20 (Lehrbuch)' },
      { t: 'Sichtungskategorien', tab: [
        ['SK', 'Farbe', 'Bedeutung'],
        ['I', 'rot', 'akute vitale Bedrohung – Sofortbehandlung'],
        ['II', 'gelb', 'schwer verletzt – dringliche Behandlung (z. B. nicht gehfähig)'],
        ['III', 'grün', 'leicht verletzt – spätere Behandlung (gehfähig)'],
        ['IV', 'blau', 'ohne Überlebenschance – nur ärztlich, nur bei Ressourcenmangel'],
        ['V / ex', 'schwarz', 'tot – Feststellung nur durch den Arzt']
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 19–20 (Lehrbuch)' },
      { t: 'Gefahrgut und CBRN', p: [
        'Orange Warntafel: **oben Gefahrnummer (Kemler)**, unten **UN-Nummer**; verdoppelte Ziffer = erhöhte Gefahr (33 Benzin, 30 Diesel); **X = gefährliche Reaktion mit Wasser** (z. B. X423 / 1428 Natrium)',
        'Keine Tafel heißt nicht „kein Gefahrgut“ (Freigrenzen); leere Tafel = mehrere Stoffe',
        'ADR-Klassen 1–9 (1 Explosivstoffe, 2 Gase, 3 entzündbare Flüssigkeiten … 6.2 ansteckungsgefährlich, 7 radioaktiv, 8 ätzend)',
        '**GAMS** (FwDV 500): Gefahr erkennen – Absperren (Gefahrenbereich ≥ 50 m, Absperrbereich ≥ 100 m, gegen den Wind) – Menschenrettung (nur mit PSA) – Spezialkräfte',
        'Mehrere Personen mit gleichen Vergiftungszeichen = **CBRN-Lage** annehmen: Abstand, nachalarmieren; Spot-Dekon: Augen → Nasen-Rachen-Raum → Wunden → Haut; nie kontaminiert in den RTW'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 20–21 (Lehrbuch); SAA/BPR 2025, PDF-S. 73' }
    ],
    merke: [
      'Eigenschutz vor Patientenkontakt – AAAA-C-EEEE.',
      'Keine Schocklage bei Birne, Brust, Bauch, Becken, Beinen.',
      'RTH: nur von vorn, nie von hinten, am Hang von unten.',
      'MANV: erster RTW führt und sichtet – er behandelt nicht einzeln.',
      'X auf der Warntafel = kein Wasser.'
    ],
    fallen: [
      'In der Vorsichtung SK IV vergeben oder den Tod feststellen – beides ist ärztlich.',
      'Beckenschlinge über die Beckenkämme legen – richtig: Höhe Trochanter major.'
    ],
    abw: [
      { gilt: 'SAA Tourniquet: ca. **5–10 cm proximal**, gelenkfern, nicht über Kleidung.', lb: 'Tourniquet „5–7 cm proximal“' },
      { gilt: 'Die SAA Achsengerechte Immobilisation regelt die **Reposition von Frakturen**; die HWS-Regel ist S3 / Lehrbuch.', lb: 'HWS-Regel beim SHT als „SAA Achsengerechte Immobilisation“' },
      { gilt: 'BPR Polytrauma nennt **Sturz > 3 m, Ejektion, Fraktur langer Röhrenknochen**, nicht den Tod eines Insassen.', lb: 'Schockraum bei „Tod eines Insassen“' }
    ],
    links: [['inv', 'tourniquet'], ['inv', 'becken'], ['inv', 'achse'], ['score', 'nexus'], ['algo', 'blutung'], ['algo', 'schock'], ['fall', 'trauma'], ['fall', 'spannungspneu'], ['fall', 'becken'], ['fall', 'wirbelsaeule'], ['fall', 'co'], ['fall', 'strom'], ['fall', 'venacava'], ['fall', 'hypothermie'], ['fall', 'alkylphosphat']],
    quellen: ['Themenfeld-10-Kompendium, PDF-S. 16–21', 'SAA/BPR 2025, PDF-S. 29–31, 73–74, 154']
  },
  {
    sub: 'tf10-psych', stand: '20.12.2026',
    kurz: 'Belastende Einsätze gehören zum Beruf. Hier geht es um **Stress und seine Folgen** (Eustress / Disstress, akute Belastungsreaktion, PTBS, Burn-out) und um die **Einsatznachsorge** für das Team: Routine-Debriefing, Peer-Gespräch, **Demobilization, Defusing, Debriefing** (CISM / SbE) – und um den Unterschied zwischen **PSNV-E** (für Einsatzkräfte) und **PSNV-B** (für Betroffene). Die SAA/BPR 2025 enthalten dafür keinen eigenen Behandlungspfad.',
    abschnitte: [
      { t: 'Stress im Einsatz', p: [
        'Stressreaktion in drei Phasen: **Alarmreaktion** (Sympathikus), **Widerstandsphase**, bei fehlender Erholung **Erschöpfung**.',
        '**Eustress** steigert kurzfristig Leistung und Konzentration und klingt danach ab; **Disstress** ist anhaltende Überforderung ohne Erholung.',
        'Akute Stresszeichen: Tunnelblick, Denkblockade, Entscheidungsunfähigkeit, Beschäftigung mit Nebensachen; körperlich Tachykardie, Schwitzen, Zittern, Hyperventilation.',
        'Schutz im Einsatz: feste Routinen (**<c>ABCDE**), **10-for-10** (kurzes Team-Time-out), Speak-up, Briefing vor dem Dienst.'
      ], q: 'Themenabschnitt 3.9 (CISM, SbE & PSNV-E), Kap. 1 und 3' },
      { t: 'Belastungsfolgen', tab: [['', 'Zeitverlauf', 'Leitsymptome'],
        ['Akute Belastungsreaktion (ABR)', 'beginnt sofort; bei Einsatzkräften meist nach etwa **4 Tagen** abgeklungen, höchstens 4 Wochen', 'Betäubung, Unwirklichkeitsgefühl, Desorientierung, Erstarren oder Unruhe; später Bilder, die sich aufdrängen (Intrusionen), Albträume, Schreckhaftigkeit'],
        ['Posttraumatische Belastungsstörung (PTBS)', 'Symptome **länger als 4 Wochen**, Beginn auch verzögert (bis Monate)', 'Trias **Wiedererleben** (Intrusionen), **Vermeidung**, anhaltende **Übererregung**; Gefahr von Depression und Suizidalität – braucht professionelle Therapie'],
        ['Burn-out', 'chronische Überforderung über lange Zeit', 'Phasenverlauf von Begeisterung über Rückzug und Abbau bis zur Verzweiflung; Gegenstück Bore-out (Unterforderung)']
      ], q: 'Themenabschnitt 3.9 (CISM, SbE & PSNV-E), Kap. 2' },
      { t: 'Einsatznachsorge (CISM / SbE)', tab: [['Form', 'Zeitpunkt / Dauer', 'Inhalt'],
        ['Routine-Debriefing', 'direkt nach dem Einsatz, ca. **4 min**, ganzes Team', 'Sammeln – Analysieren – Zusammenfassen; geschlossener Raum, Ich-Botschaften, keine Schuldzuweisung'],
        ['Peer-Gespräch', 'jederzeit, 1 : 1', 'geschulter Kollege, Schweigepflicht, keine Therapie, ggf. Weitervermittlung'],
        ['Demobilization', 'direkt nach großen Lagen, max. **30 min**', 'Dank, Überblick, kurze Info zu Belastungsreaktionen, Pause mit Imbiss'],
        ['Defusing', '**3–8 h** nach dem Einsatz, 20–45 min', 'Kurzgespräch in 3 Phasen: Einführung / Verschwiegenheit – Austausch – Information über normale Reaktionen'],
        ['Debriefing (SbE)', 'frühestens **nach 24 h**, 1–4 h, 4–30 Beteiligte', '7 Phasen: Einführung – Fakten – Gedanken – Gefühle – Reaktionen – Informationen – Abschluss (rational → emotional → rational)']
      ], q: 'Themenabschnitt 3.9 (CISM, SbE & PSNV-E), Kap. 3' },
      { t: 'Regeln und Grenzen', p: [
        'Nachsorge ist **freiwillig**, kostenfrei, **vertraulich** (keine Aufzeichnungen, keine Außenstehenden) und wird von geschulten Teams (**Einsatznachsorgeteam, Peers**, psychosoziale Fachkräfte) geleitet.',
        'Sie ist **keine Psychotherapie**. Schwer Belastete nicht in ein Gruppendebriefing drängen; bei anhaltenden Symptomen (> 4 Wochen) fachliche Hilfe vermitteln.',
        '**PSNV-E** = Nachsorge für Einsatzkräfte (Peers, Einsatznachsorgeteams). **PSNV-B** = Betreuung von Betroffenen, Angehörigen, Zeugen (**Kriseninterventionsteam**, Notfallseelsorge) – Alarmierung über die Leitstelle.',
        'Bei Patienten mit akuter Belastungsreaktion: Sicherheit vermitteln, Gesprächsangebot, nicht allein lassen. Vorher **körperliche Ursachen** ausschließen (Hypoglykämie, Hypoxie, SHT, Intoxikation). Die SAA enthalten **keine Sedierung** für isolierte psychische Erregung.'
      ], q: 'Themenabschnitt 3.9 (CISM, SbE & PSNV-E), Kap. 3–5' }
    ],
    merke: [
      'Die akute Belastungsreaktion ist eine normale Reaktion auf ein unnormales Ereignis.',
      'ABR klingt meist in Tagen ab – Symptome länger als 4 Wochen: an PTBS denken.',
      'Demobilization direkt (≤ 30 min), Defusing nach 3–8 h, Debriefing frühestens nach 24 h.',
      'PSNV-E für Einsatzkräfte, PSNV-B für Betroffene und Angehörige.',
      'Nachsorge ist freiwillig, vertraulich und keine Therapie.'
    ],
    fallen: [
      'Defusing und Debriefing verwechseln (Zeitpunkt, Dauer, Phasen).',
      'Alle Beteiligten verpflichtend ins Gruppendebriefing schicken.',
      'Beim aufgeregten Patienten die Hypoglykämie übersehen, weil man eine „psychische“ Reaktion vermutet.',
      'Glauben, die SAA erlaube Midazolam zur Beruhigung bei reiner Belastungsreaktion.'
    ],
    links: [['med', 'midazolam'], ['fall', 'hypo']],
    quellen: ['Themenabschnitt 3.9: CISM, SbE & Einsatznachsorge (PSNV-E) – Block 1, Antwort-Block, Inhaltsverzeichnis', 'SAA/BPR 2025: keine eigene SAA / kein BPR; Abgrenzung SAA Midazolam']
  },
  {
    sub: 'tf10-engl', stand: '20.12.2026',
    kurz: 'Die NotSan-APrV verlangt, mit Grundkenntnissen der **englischen Fachsprache** fachbezogen zu kommunizieren. Hier stehen die Begriffe für Berufe und Kliniken, die **Wortanalyse** (Präfix – Wortstamm – Suffix), die englische **Gesprächsführung** (Begrüßung, SAMPLER, OPQRST, Untersuchung, Einwilligung) und der Umgang mit Sprachbarrieren. Medikamentendosen gibt es hier keine – aber ohne sichere Abfrage von **Allergien und Medikamenten** ist keine SAA-Gabe sicher.',
    abschnitte: [
      { t: 'Berufe und Systeme', tab: [['Deutsch', 'Englisch', 'Merke'],
        ['Notfallsanitäter', '**Paramedic**', 'nicht „EMT“ – der Paramedic arbeitet erweitert (EKG, Medikamente, Atemweg), in UK meist Bachelor'],
        ['Rettungssanitäter', '**EMT** (Emergency Medical Technician)', 'Basismaßnahmen, AED'],
        ['Notaufnahme', '**ED** (Emergency Department), UK: **A & E** (Accident and Emergency)', ''],
        ['Notfallmedizin / Rettungsmedizin', 'Emergency Medicine / Rescue Medicine', 'Emergency Medicine ist im angloamerikanischen Raum ein klinisches Fach; die Präklinik machen dort v. a. Paramedics'],
        ['Krankenversicherung', '**health / medical / sickness insurance**', 'bei Touristen Versicherung und Pass (Rechnungsadresse) dokumentieren']
      ], q: 'Themenabschnitt 3.9 (Medizinisches Fachenglisch), Kap. 1 und 3' },
      { t: 'Wörter zerlegen (Präfix – Wortstamm – Suffix)', tab: [['Teil', 'Bedeutung', 'Beispiel'],
        ['brady- / tachy-', 'langsam / schnell', 'bradycardia, tachycardia'],
        ['hyper- / hypo-', 'über / unter', 'hypertension, hypothermia (Unterkühlung)'],
        ['dys- / an-', 'erschwert / ohne', 'dyspnea (Atemnot), anuria'],
        ['hemi- / -plegia / -paresis', 'halb / Lähmung / Schwäche', 'hemiplegia, hemiparesis'],
        ['-genic', 'ausgehend von', 'cardiogenic shock'],
        ['-staxis / -emesis / -ectomy', 'Tropfen / Erbrechen / Entfernung', 'epistaxis (Nasenbluten), hematemesis, appendectomy'],
        ['Kurzformen', 'Silbe ergänzen', 'meds = medications, V-fib = ventricular fibrillation (Kammerflimmern), ET tube = endotracheal tube']
      ], q: 'Themenabschnitt 3.9 (Medizinisches Fachenglisch), Kap. 1.2; Antwort-Block Frage 1.1' },
      { t: 'Gespräch in 4 Phasen', p: [
        '**1. Greeting & chief complaint:** „Good morning, Sir / Madam. What’s your name? I’m a paramedic, this is my colleague … We have been called to help you. Can you tell me why you called the ambulance?“',
        '**2. Anamnese** nach SAMPLER und OPQRST (Tabelle unten), dazu Untersuchung: „I am going to take your blood pressure.“ – „My colleague is measuring your blood sugar.“ – „We will take an ECG.“ – „Please breathe deeply.“',
        '**3. Suspected diagnosis:** Verdacht in einfachen Worten erklären, z. B. „We strongly suspect a heart attack.“',
        '**4. Approval & transport:** Einwilligung einholen (BPR Aufklärung gilt auch auf Englisch), Maßnahmen ankündigen („I will disinfect the skin.“), Transport erklären: „We are taking you to the emergency department. We use the siren as a precaution – don’t worry.“'
      ], q: 'Themenabschnitt 3.9 (Medizinisches Fachenglisch), Kap. 2–3; SAA/BPR 2025: BPR Aufklärung' },
      { t: 'SAMPLER und OPQRST auf Englisch', tab: [['Buchstabe', 'Bedeutung', 'Beispielfrage'],
        ['S', 'Signs and symptoms', 'How are you feeling? Do you have trouble breathing?'],
        ['A', 'Allergies', 'Are you allergic to any medication or to plasters?'],
        ['M', 'Medication', 'What medication do you take? Do you have a list?'],
        ['P', 'Past medical history', 'Do you have any medical conditions? Any surgeries?'],
        ['L', 'Last meal / oral intake', 'When did you last eat or drink?'],
        ['E', 'Events', 'What were you doing when it started?'],
        ['R', 'Risk factors', 'Do you smoke? Do you drink alcohol?'],
        ['O', 'Onset', 'Did the pain start suddenly or slowly?'],
        ['P', 'Provocation / palliation', 'What makes the pain better or worse?'],
        ['Q', 'Quality', 'Can you describe the pain – dull, burning, stabbing?'],
        ['R', 'Region / radiation', 'Where exactly does it hurt? Does the pain spread anywhere?'],
        ['S', 'Severity', 'How bad is the pain on a scale from 0 to 10?'],
        ['T', 'Time', 'How has the pain changed over time?']
      ], q: 'Themenabschnitt 3.9 (Medizinisches Fachenglisch), Kap. 2.2' },
      { t: 'Sprachbarrieren', p: [
        'Langsam, ruhig und deutlich sprechen, einfache Wörter, **geschlossene Fragen**, Gesten; Körperkontakt vorher ankündigen.',
        'Keine **„Stummelsprache“** („Du Schmerz?“) und kein Fachjargon gegenüber Laien – das schafft ein Machtgefälle und verhindert eine echte Einwilligung.',
        'Gezielt nach **Allergien, Gerinnungshemmern und PDE-5-Hemmern** fragen – ein Missverständnis hier kann bei der Medikamentengabe lebensgefährlich sein.',
        'Plan B, wenn weder Deutsch noch Englisch geht: Bildwörterbuch mit Piktogrammen, Übersetzungs-App, Angehörige als Übersetzer. Verständnis immer rückversichern (Closed Loop).'
      ], q: 'Themenabschnitt 3.9 (Medizinisches Fachenglisch), Kap. 4–5' }
    ],
    merke: [
      'Notfallsanitäter = paramedic, Rettungssanitäter ≈ EMT.',
      'Unbekannte Fachwörter zerlegen: Präfix – Wortstamm – Suffix.',
      'Vor jeder Medikamentengabe auch auf Englisch nach Allergien und Medikamenten fragen.',
      'Einwilligung (approval) braucht eine verständliche Aufklärung – auch bei Fremdsprachigen.'
    ],
    fallen: [
      'Den Notfallsanitäter als „EMT“ übersetzen.',
      'Stummelsprache oder Fachjargon statt einfacher, ganzer Sätze.',
      'Offene, lange Fragen stellen, wenn der Patient wenig Englisch versteht.',
      'Bei Touristen Versicherung und Pass nicht dokumentieren.'
    ],
    links: [['sz', 'englisch']],
    quellen: ['Themenabschnitt 3.9: Medizinisches Fachenglisch – Block 1, Antwort-Block, Inhaltsverzeichnis', 'SAA/BPR 2025: BPR Aufklärung (keine Dosierungen in diesem Thema)']
  }
);

window.ET_LERN.fragen.push(
  // ---------- tf10-recht ----------
  ['tf10-recht', 'Wie läuft eine Closed-Loop-Anweisung richtig ab?', ['Empfänger mit Namen ansprechen und klaren Auftrag geben', 'Empfänger wiederholt Wirkstoff, Konzentration und Dosis (Read-Back)', 'Sender bestätigt oder korrigiert', 'Anweisung laut in den Raum rufen, damit alle sie hören'], [0, 1, 2], 'Rufen in den Raum führt zu Verantwortungsdiffusion.', 'TF10'],
  ['tf10-recht', 'Welche Aussagen zum 10-for-10 stimmen?', ['jedes Teammitglied darf es einfordern', 'ca. 10 s innehalten, um die nächsten 10 min zu planen', 'Thoraxkompressionen laufen dabei weiter', 'nur der Notarzt darf es ausrufen'], [0, 1, 2], 'Fakten abgleichen, Plan A / B, Aufgaben verteilen, re-evaluieren.', 'TF10'],
  ['tf10-recht', 'Wofür steht FORDEC?', ['Facts, Options, Risks', 'Decision, Execution', 'Check', 'Feedback'], [0, 1, 2], 'Strukturierte Entscheidungsfindung bei komplexen Lagen.', 'TF10'],
  ['tf10-recht', 'Was beschreibt das Schweizer-Käse-Modell nach Reason?', ['ein Schaden entsteht, wenn mehrere Sicherheitslücken übereinanderliegen', 'latente Systemfehler spielen mit aktiven Fehlern zusammen', 'Fehler haben fast immer eine einzige Ursache', 'nur Technik verursacht Fehler'], [0, 1], 'Daraus folgt: Fehler im System suchen, nicht nur bei Einzelnen.', 'TF10'],
  ['tf10-recht', 'Welche Elemente der Medikationssicherheit nennt die SAA für jede Medikamentengabe?', ['6-R-Regel', 'Spritzen mit DIVI-ISO-Aufkleber kennzeichnen', '4-Augen-Prinzip und gesicherte Kommunikation', 'Gabe nur nach schriftlicher Anordnung'], [0, 1, 2], 'Gesicherte Kommunikation: die ausführende Person wiederholt die Anordnung mündlich.', 'SAA/BPR 2025, PDF-S. 40–41'],
  ['tf10-recht', 'Wer soll nach BPR Aufklärung den Patienten aufklären?', ['der höchstqualifizierte Anwesende, der die Maßnahme beherrscht', 'immer der Fahrer', 'der jüngste Kollege zur Übung', 'nur ein Arzt'], [0], 'Er nennt auch seine Qualifikation und erklärt Nutzen, Risiken, Alternativen und Nachteile einer Ablehnung.', 'SAA/BPR 2025, PDF-S. 15'],
  ['tf10-recht', 'Ein wacher, orientierter Patient mit STEMI lehnt den Transport ab. Was verlangt der BPR?', ['Notarzt hinzuziehen', 'verschärfte Aufklärung in klaren Worten', 'Formblatt, Zeugen, Kopie und angemessene Hilfe sicherstellen', 'Transport gegen seinen Willen'], [0, 1, 2], 'Hohe Behandlungspflichtigkeit + einwilligungsfähig. Zwang wäre Freiheitsberaubung (§ 239 StGB).', 'SAA/BPR 2025, PDF-S. 17–18'],
  ['tf10-recht', 'Wann liegt nach BPR eine „hohe“ Behandlungspflichtigkeit vor?', ['bei manifester ABCDE-Problematik', 'wenn sie sich nach fachlicher Beurteilung nicht sicher ausschließen lässt', 'immer, wenn der Patient über 65 ist', 'nur bei Bewusstlosigkeit'], [0, 1], 'In allen anderen Fällen ist sie eher niedrig.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Welche Aussagen zu Unterschriften bei der Transportverweigerung stimmen (BPR)?', ['Pat.-Unterschrift ist empfehlenswert, aber nicht zwingend', 'die Besatzung unterschreibt als Zeuge ausnahmslos', 'Unterschrift des gesetzlichen Vertreters möglichst einholen', 'ohne Pat.-Unterschrift darf der RD nicht gehen'], [0, 1, 2], 'Die Unterschrift darf nie erzwungen werden.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Ein Patient will ins Krankenhaus, ihr seht keine Notwendigkeit. Was rät der BPR?', ['den Patienten nicht gegen seinen Willen vor Ort lassen', 'Transport verweigern und Taxi rufen', 'Formblatt „Transportverzicht“ unterschreiben lassen', 'Hausbesuch durch den RD am nächsten Tag'], [0], 'Aus Gründen der Patientensicherheit und zum Schutz der Einsatzkräfte.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Die Polizei fragt am RTW, ob der Fahrer nach Alkohol riecht. Was gilt?', ['Schweigepflicht nach § 203 StGB – keine Auskunft', 'Ausnahme nur bei Einwilligung des Patienten', 'Ausnahme bei gegenwärtiger Gefahr (z. B. er will weiterfahren) nach § 34 StGB', 'Polizisten gegenüber gilt keine Schweigepflicht'], [0, 1, 2], 'Die Schweigepflicht gilt gegenüber jedem und über den Tod hinaus.', 'TF10'],
  ['tf10-recht', 'Wer ist gesetzlicher Vertreter eines nicht einwilligungsfähigen Erwachsenen?', ['ein gerichtlich bestellter Betreuer mit passendem Aufgabenkreis', 'ein Vorsorgebevollmächtigter für Gesundheitsfragen', 'der Ehegatte im Rahmen des Notvertretungsrechts (seit 2023, befristet)', 'jeder erwachsene Nachbar'], [0, 1, 2], 'Der BPR nennt Eltern, Betreuer und Vorsorgebevollmächtigte; § 1358 BGB (Ehegatten) gilt seit 01.01.2023 – Grundlagenwissen.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Wie lange ist die Einsatzdokumentation mindestens aufzubewahren?', ['10 Jahre', '1 Jahr', '3 Jahre', '30 Tage'], [0], '§ 630f BGB; nachträgliche Änderungen müssen als solche erkennbar bleiben.', 'TF10'],
  ['tf10-recht', 'Ein RTW fährt mit Blaulicht, aber ohne Horn über Rot und kollidiert. Was gilt?', ['Sonderrechte (§ 35) können bestehen, aber nur bei gebührender Sorgfalt', 'ohne Horn bestand kein Wegerecht nach § 38', 'auch mit Horn gibt es kein Vorfahrtsrecht', 'Blaulicht allein verpflichtet alle, sofort Platz zu machen'], [0, 1, 2], 'Nach dem Unfall: anhalten, sichern, Verletzte versorgen, Polizei über die Leitstelle.', 'TF10'],
  ['tf10-recht', 'Was gilt nach MPBetreibV für einen neuen Monitor-Defibrillator?', ['Anwendung erst nach dokumentierter Einweisung in genau diesen Gerätetyp', 'neue Softwareversion = erneute Einweisung', 'aktive Geräte unterliegen der STK', 'Einweisung gilt nur für Auszubildende'], [0, 1, 2], 'Messgeräte (NIBP, Thermometer) unterliegen der MTK; Vorkommnisse an das BfArM.', 'TF10'],

  // ---------- tf10-hyg ----------
  ['tf10-hyg', 'Welche Aussagen zur angeborenen Abwehr stimmen?', ['wirkt sofort, ohne vorherigen Kontakt', 'dazu gehören Makrophagen, Granulozyten und NK-Zellen', 'das Komplementsystem gehört dazu', 'sie bildet Gedächtniszellen'], [0, 1, 2], 'Gedächtniszellen bildet die erworbene Abwehr (T- und B-Lymphozyten).', 'TF10'],
  ['tf10-hyg', 'Welcher Antikörper ist als einziger plazentagängig?', ['IgG', 'IgM', 'IgA', 'IgE'], [0], 'IgM = erster Antikörper der Erstinfektion, IgA = Schleimhäute, IgE = Allergie / Parasiten.', 'TF10'],
  ['tf10-hyg', 'Was unterscheidet die passive von der aktiven Immunisierung?', ['passiv: fertige Antikörper, Schutz sofort', 'passiv: Schutz hält nur Wochen bis wenige Monate', 'aktiv: eigene Antikörper und Gedächtniszellen', 'aktiv: Schutz ist sofort da'], [0, 1, 2], 'Aktive Impfung schützt verzögert, aber lange.', 'TF10'],
  ['tf10-hyg', 'Wie führst du die hygienische Händedesinfektion richtig durch?', ['3–5 ml auf trockene Hände', 'mindestens 30 s einreiben, alle Flächen benetzen', 'ohne Ringe, Uhr und Nagellack', 'auf feuchte Hände, dann abtrocknen'], [0, 1, 2], 'Feuchte Hände verdünnen das Mittel.', 'TF10'],
  ['tf10-hyg', 'Welche PSA nennt der BPR Basismaßnahmen bei biologischen Gefahren zusätzlich?', ['Infektionsschutzanzug oder Schutzkittel nach Hygienekonzept', 'Atemschutz FFP2 bzw. FFP3', 'Schutzbrille und doppelte Einmalhandschuhe', 'Helm mit Nackenschutz'], [0, 1, 2], 'Helm und Schnittschutz gehören zur „rauen“ Umgebung (Unfall, Brand).', 'SAA/BPR 2025, PDF-S. 73–74'],
  ['tf10-hyg', 'Welche Maske bekommt ein Patient mit offener Lungentuberkulose?', ['MNS ohne Ausatemventil', 'FFP3 mit Ausatemventil', 'keine Maske', 'Sauerstoffmaske ohne Filter, damit er besser atmet'], [0], 'Das Personal trägt FFP2. Ein Ventil lässt die Ausatemluft ungefiltert heraus.', 'TF10'],
  ['tf10-hyg', 'Was ist bei Clostridioides difficile besonders?', ['Sporen sind alkoholresistent', 'nach der Desinfektion Hände zusätzlich mit Wasser und Seife waschen', 'Übertragung fäkal-oral', 'Übertragung vor allem aerogen'], [0, 1, 2], 'Waschen entfernt die Sporen mechanisch.', 'TF10'],
  ['tf10-hyg', 'Ein Patient mit V. a. Meningokokken-Meningitis lehnt den Transport ab. Was gilt nach IfSG?', ['Meldepflicht nach § 6 IfSG', '§ 8 IfSG befreit den RD nur, wenn der Patient unverzüglich in eine Klinik kommt', 'hier muss die Meldung ans Gesundheitsamt sichergestellt werden', 'keine Meldung, weil kein Arzt vor Ort war'], [0, 1, 2], 'Zusätzlich NA / TNA nach BPR Verweigerung, Kontaktpersonen klären.', 'TF10'],
  ['tf10-hyg', 'Was bedeutet 4MRGN?', ['multiresistente gramnegative Erreger', 'resistent gegen alle 4 Antibiotikagruppen der Einteilung', 'Kontaktübertragung', 'Erreger mit 4 Sporen'], [0, 1, 2], '3MRGN = resistent gegen 3 der 4 Gruppen.', 'TF10'],
  ['tf10-hyg', 'Welche Kriterien hat der qSOFA im BPR Sepsis?', ['AF ≥ 22/min', 'RRsys ≤ 100 mmHg', 'akute Vigilanzminderung (GCS < 15)', 'Temperatur > 38,5 °C'], [0, 1, 2], 'Je 1 Punkt; ab 2 Punkten (und / oder NEWS2 ≥ 5) Sepsis-Pfad. Fieber ist nicht zwingend. Das Flowchart (S. 157) schreibt „> 22“ / „< 100“, die Erläuterung (S. 158) „≥ 22“ / „≤ 100“.', 'SAA/BPR 2025, PDF-S. 157–158'],
  ['tf10-hyg', 'Welche Zielwerte nennt der BPR Sepsis?', ['Ziel-SpO₂ 92–96 %', 'Ziel-MAP ≥ 65 mmHg', 'angepasste Volumengabe mit VEL', 'RRsys ≥ 160 mmHg'], [0, 1, 2], 'Vorher prüfen: Dehydratation unwahrscheinlich, Sepsis wahrscheinlichste Ursache.', 'SAA/BPR 2025, PDF-S. 157'],
  ['tf10-hyg', 'Welche Aussage zur Kontamination stimmt?', ['Verunreinigung mit Erregern ohne deren Vermehrung', 'Erreger dringt ein und vermehrt sich', 'immer meldepflichtig', 'nur bei Viren möglich'], [0], 'Die zweite Aussage beschreibt eine Infektion.', 'TF10'],

  // 1.165.0: Recht bei der Behandlung (Klausur 3)
  ['tf10-recht', 'Wann darf ein Notfallsanitäter ein Betäubungsmittel ohne vorherige ärztliche Anordnung geben (§ 13 Abs. 1b BtMG)?', ['er handelt nach standardisierten ärztlichen Vorgaben in Textform', 'das Eintreffen eines Arztes kann nicht abgewartet werden', 'die Gabe wendet Gesundheitsgefahren ab oder lindert erhebliche Beschwerden', 'der Patient verlangt ausdrücklich ein Opioid'], [0, 1, 2], 'Das Ziel darf außerdem nicht ohne BtM erreichbar sein. Der Wunsch des Patienten ist keine Voraussetzung.', '§ 13 Abs. 1 und 1b BtMG; SAA/BPR 2025, PDF-S. 9'],
  ['tf10-recht', 'Wer führt nach einer BtM-Gabe gemäß § 13 Abs. 1b BtMG den Nachweis über Verbleib und Bestand?', ['der Notfallsanitäter, der das Mittel gegeben hat', 'die Apotheke', 'die Leitstelle', 'der aufnehmende Klinikarzt'], [0], '§ 6 Abs. 2 BtMVV. Die Apotheke prüft die Vorräte mindestens halbjährlich.', '§ 6 BtMVV'],
  ['tf10-recht', 'Welche Voraussetzungen hat eine Patientenverfügung nach § 1827 BGB?', ['der Verfasser ist volljährig und beim Verfassen einwilligungsfähig', 'sie ist schriftlich', 'sie nennt konkrete Maßnahmen, die auf die aktuelle Situation passen', 'ein Notar hat sie beglaubigt'], [0, 1, 2], 'Eine notarielle Beglaubigung verlangt § 1827 BGB nicht. Widerrufen kann man sie jederzeit formlos.', '§ 1827 BGB'],
  ['tf10-recht', 'Wann entfällt das Notvertretungsrecht des Ehegatten nach § 1358 BGB?', ['die Ehegatten leben getrennt', 'der Patient hat eine andere Person für Gesundheitsfragen bevollmächtigt', 'für die Gesundheitssorge ist ein Betreuer bestellt', 'der Ehegatte ist älter als 75 Jahre'], [0, 1, 2], 'Es endet außerdem spätestens nach sechs Monaten. Ein Höchstalter gibt es nicht.', '§ 1358 Abs. 3 BGB'],
  ['tf10-recht', 'Ein bewusstloser Patient braucht eine unaufschiebbare Maßnahme, niemand kann für ihn entscheiden. Was gilt?', ['sie darf ohne Einwilligung erfolgen, wenn sie seinem mutmaßlichen Willen entspricht', 'du musst auf einen gesetzlichen Vertreter warten', 'du brauchst zuerst einen Gerichtsbeschluss', 'der Arbeitgeber des Patienten darf entscheiden'], [0], '§ 630d Abs. 1 Satz 4 BGB; der BPR Aufklärung sieht dasselbe vor.', '§ 630d BGB; SAA/BPR 2025, PDF-S. 14'],
  ['tf10-recht', 'Was sagt der BPR zur Einwilligungsfähigkeit von Minderjährigen?', ['es gibt keine feste Altersgrenze, geprüft wird im Einzelfall', 'Anhaltswert: unter 14 Jahren nicht einwilligungsfähig', 'Anhaltswert: über 16 Jahren oft schon einwilligungsfähig', 'ab 12 Jahren immer einwilligungsfähig'], [0, 1, 2], 'Es zählen Alter, Reife, Art und Schwere der Erkrankung im Einzelfall.', 'SAA/BPR 2025, PDF-S. 16'],
  ['tf10-recht', 'Du siehst bei einem Kind gewichtige Anhaltspunkte für eine Misshandlung und eine dringende Gefahr. Was gilt nach § 4 KKG?', ['du sollst das Jugendamt unverzüglich informieren', 'die Schweigepflicht steht dem nicht entgegen', 'die Eltern müssen vorher zustimmen', 'nur Ärzte dürfen das Jugendamt informieren'], [0, 1], '§ 4 KKG gilt für alle Heilberufe mit staatlich geregelter Ausbildung. Die Betroffenen werden vorher informiert, außer das gefährdet den Schutz des Kindes.', '§ 4 Abs. 1 und 3 KKG'],
  ['tf10-recht', 'Wer nimmt in Nordrhein-Westfalen eine sofortige Unterbringung nach § 14 PsychKG vor?', ['die örtliche Ordnungsbehörde', 'der Notfallsanitäter', 'die Angehörigen', 'der Ärztliche Leiter Rettungsdienst'], [0], 'Sie braucht ein aktuelles ärztliches Zeugnis und beantragt danach unverzüglich die Entscheidung des Amtsgerichts.', '§ 14 PsychKG NRW (Fassung ab 01.07.2025)'],
  // ---------- tf10-org ----------
  ['tf10-org', 'Wofür steht AAAA-C-EEEE im BPR Basismaßnahmen?', ['Atemgifte, Ausbreitung, Atomare Gefahren, Angstreaktion', 'Chemische / biologische Gefahrstoffe', 'Explosion, Erkrankung / Verletzung, Elektrizität, Einsturz', 'Alarmierung, Anfahrt, Ankunft, Abfahrt'], [0, 1, 2], 'Dazu allgemeine Gefahren: Wasser, Wetter, Verkehr, Dunkelheit.', 'SAA/BPR 2025, PDF-S. 73'],
  ['tf10-org', 'Wo stellst du den ersten RTW an einer Unfallstelle auf (BPR Basismaßnahmen)?', ['bei nötiger Verkehrsabsicherung in Fahrtrichtung vor die Einsatzstelle', 'sonst hinter die Einsatzstelle (sichere Abfahrt)', 'außerhalb von Aufstellflächen für Drehleiter oder RTH', 'möglichst mitten in die Gefahrenzone'], [0, 1, 2], 'Gleiche Rettungsmittel gesammelt aufstellen, nicht verteilt.', 'SAA/BPR 2025, PDF-S. 74'],
  ['tf10-org', 'Bei welchen Verletzungen ist die Schocklage (Beine hoch) verboten?', ['SHT („Birne“)', 'Brust (Dyspnoe, kardiogener Schock) und Bauch', 'Becken und Beine', 'isolierter Volumenmangel ohne diese Verletzungen'], [0, 1, 2], '5-B-Regel: Birne, Brust, Bauch, Becken, Beine.', 'TF10'],
  ['tf10-org', 'Wie näherst du dich einem landenden bzw. gelandeten RTH?', ['nur von vorn im Blickfeld des Piloten', 'erst nach Handzeichen des Piloten', 'am Hang von der Talseite', 'von hinten, weil der Pilot dort nicht stört'], [0, 1, 2], 'Hinten dreht der Heckrotor; am Hang schlägt der Hauptrotor hangseitig tief.', 'TF10'],
  ['tf10-org', 'Warum ist eine Höhe im Flug für einen Patienten mit Pneumothorax gefährlich?', ['eingeschlossene Gase dehnen sich bei sinkendem Druck aus (Boyle-Mariotte)', 'der Sauerstoffpartialdruck sinkt (Dalton)', 'auch ein Tubus-Cuff dehnt sich aus', 'die Schwerkraft nimmt ab'], [0, 1, 2], 'Deshalb vor dem Flug stabilisieren und den Cuffdruck kontrollieren.', 'TF10'],
  ['tf10-org', 'Wie legst du ein Tourniquet nach SAA an?', ['ca. 5–10 cm proximal der Blutung, möglichst gelenkfern', 'nicht über Kleidung und nicht am Fibulaköpfchen', 'zuziehen bis die Blutung steht, Uhrzeit notieren', 'nur so fest, dass noch ein Puls tastbar bleibt'], [0, 1, 2], 'Teilweise Stauung verstärkt die Blutung. Bei Ineffektivität 2. Tourniquet oberhalb.', 'SAA/BPR 2025, PDF-S. 29'],
  ['tf10-org', 'Wo wird die Beckenschlinge nach SAA angelegt?', ['in Höhe der Trochanter major beidseits', 'über den Beckenkämmen', 'in Höhe des Bauchnabels', 'am Oberschenkel 10 cm unterhalb der Leiste'], [0], 'Knie fixieren, Beine möglichst etwas innenrotiert; Herstellerangaben beachten.', 'SAA/BPR 2025, PDF-S. 30'],
  ['tf10-org', 'Welche Kriterien nennt der BPR Polytrauma zur Schockraumalarmierung?', ['RRsys < 90 mmHg, HF > 120/min oder Schockindex > 0,9', 'GCS ≤ 12, SpO₂ < 90 %, AF < 10 oder > 29/min', 'Anlage eines Tourniquet, instabiles Becken, instabiler Thorax', 'Tod eines Mitinsassen als Pflichtkriterium'], [0, 1, 2], 'Sollte-Kriterien: Sturz > 3 m, Ejektion, Fraktur langer Röhrenknochen.', 'SAA/BPR 2025, PDF-S. 154'],
  ['tf10-org', 'Ein bewusstloser Motorradfahrer trägt einen Integralhelm. Wie nimmst du ihn ab?', ['zu zweit', 'Helfer 1 stabilisiert Kopf und Unterkiefer von vorn bzw. unten', 'Helfer 2 weitet den Helm und zieht ihn kippend nach hinten ab, dann MILS', 'allein durch kräftigen Zug nach oben'], [0, 1, 2], 'Indikation: Bewusstseinsstörung, Atemprobleme, Erbrechen.', 'TF10'],
  ['tf10-org', 'Welche Aufgaben hat das ersteintreffende Rettungsmittel beim MANV?', ['Eigenschutz und Lageerkundung', 'Lagemeldung mit Patientenzahl, LNA / OrgL nachfordern', 'Vorsichtung mit nur lebensrettenden Sofortmaßnahmen', 'den schwersten Patienten sofort selbst in die Klinik fahren'], [0, 1, 2], 'Ohne Freigabe verlässt kein Patient die Einsatzstelle.', 'TF10'],
  ['tf10-org', 'Was darf in der nichtärztlichen Vorsichtung nicht vergeben werden?', ['SK IV (blau, ohne Überlebenschance)', 'die Todesfeststellung', 'SK I (rot)', 'SK III (grün)'], [0, 1], 'Beides bleibt dem Arzt / LNA vorbehalten.', 'TF10'],
  ['tf10-org', 'Ein LKW trägt die Tafel „X423 / 1428“. Was bedeutet das?', ['X = gefährliche Reaktion mit Wasser', '1428 ist die UN-Nummer (Natrium)', 'oben steht die Gefahrnummer (Kemler-Zahl)', 'mit viel Wasser löschen und spülen'], [0, 1, 2], 'Absperren (≥ 50 m / ≥ 100 m, gegen den Wind), Feuerwehr / Spezialkräfte.', 'TF10'],
  ['tf10-org', 'In welcher Reihenfolge dekontaminierst du bei der Spot-Dekontamination?', ['Augen, dann Nasen-Rachen-Raum', 'dann nicht versorgte Wunden', 'zuletzt kontaminierte Haut', 'zuerst die Haut, Augen zuletzt'], [0, 1, 2], 'Kleidung vom sauberen zum kontaminierten Bereich hin aufschneiden; Wärmeerhalt.', 'TF10'],
  // ---------- tf10-psych (Schritt 39.5c, 20.12.2026) ----------
  ['tf10-psych', 'Was unterscheidet Eustress von Disstress?', ['Eustress steigert kurzfristig die Leistung und klingt danach ab', 'Disstress ist anhaltende Überforderung ohne ausreichende Erholung', 'Eustress tritt nur in der Freizeit auf', 'Disstress ist immer eine Krankheit'], [0, 1], 'Entscheidend ist das Verhältnis von Ressourcen zu Stressoren.', 'Themenabschnitt 3.9, Kap. 1'],
  ['tf10-psych', 'Ab wann musst du nach einem belastenden Einsatz an eine posttraumatische Belastungsstörung denken?', ['wenn Symptome länger als 4 Wochen anhalten', 'sobald jemand am Einsatzort weint', 'nach jedem Einsatz mit Toten', 'nur wenn körperliche Verletzungen vorliegen'], [0], 'Eine akute Belastungsreaktion klingt bei Einsatzkräften meist nach etwa 4 Tagen ab.', 'Themenabschnitt 3.9, Kap. 2'],
  ['tf10-psych', 'Welche Symptomgruppen bilden die Trias der PTBS?', ['Wiedererleben (Intrusionen)', 'Vermeidung', 'anhaltende Übererregung', 'Fieber'], [0, 1, 2], 'PTBS ist krankheitswertig und braucht professionelle Therapie.', 'Themenabschnitt 3.9, Kap. 2'],
  ['tf10-psych', 'Wann und wie lange findet ein Defusing statt?', ['etwa 3–8 Stunden nach dem Einsatz, 20–45 Minuten', 'frühestens nach 24 Stunden, 1–4 Stunden', 'noch an der Einsatzstelle, 5 Minuten', 'nach 4 Wochen, mehrere Tage'], [0], 'Frühestens nach 24 h und 1–4 h dauert das Debriefing.', 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'Welche Regeln gelten für ein SbE-Debriefing?', ['freiwillig', 'vertraulich, keine Aufzeichnungen', 'nur selbst am Einsatz Beteiligte', 'Teilnahme für alle verpflichtend'], [0, 1, 2], 'Schwer Belastete werden nicht in die Gruppe gedrängt; das Debriefing ist keine Psychotherapie.', 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'An wen richtet sich die PSNV-B?', ['an Betroffene, Angehörige, Hinterbliebene und Zeugen', 'nur an Einsatzkräfte', 'nur an Notärzte', 'an die Leitstelle'], [0], 'PSNV-B: Kriseninterventionsteam / Notfallseelsorge; PSNV-E: Nachsorge für Einsatzkräfte (Peers, Einsatznachsorgeteams).', 'Themenabschnitt 3.9, Kap. 4'],
  ['tf10-psych', 'Ein Passant ist nach einem Unfall verwirrt, zittert und weint. Was tust du zuerst?', ['körperliche Ursachen ausschließen (<c>ABCDE, BZ)', 'sofort Midazolam zur Beruhigung', 'ihn allein lassen, bis er sich beruhigt', 'direkt PTBS diagnostizieren'], [0], 'Hypoglykämie, Hypoxie, SHT oder Intoxikation können eine psychische Reaktion vortäuschen. Die SAA sehen keine Sedierung bei isolierter psychischer Erregung vor.', 'Themenabschnitt 3.9, Kap. 5'],
  // ---------- tf10-engl (Schritt 39.6, 20.12.2026) ----------
  ['tf10-engl', 'Wie stellst du dich einem englischsprachigen Patienten als Notfallsanitäter vor?', ['„I’m a paramedic.“', '„I’m an EMT.“', '„I’m an emergency physician.“', '„I’m a nurse.“'], [0], 'EMT entspricht eher dem Rettungssanitäter; „emergency physician“ wäre ein Arzt.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 1'],
  ['tf10-engl', 'Was bedeutet „epistaxis“?', ['Nasenbluten', 'Bluterbrechen', 'Atemnot', 'Unterkühlung'], [0], 'epi- (auf) + -staxis (Tropfen). Bluterbrechen = hematemesis, Atemnot = dyspnea, Unterkühlung = hypothermia.', 'Themenabschnitt 3.9 Fachenglisch, Antwort-Block Frage 1.1'],
  ['tf10-engl', 'Ein Tourist klagt über Brustschmerz. Mit welcher englischen Frage klärst du das „R“ in OPQRST (region / radiation)?', ['„Does the pain spread anywhere?“', '„When did you last eat?“', '„Do you smoke?“', '„What makes the pain better?“'], [0], '„Do you smoke?“ gehört zu den Risk factors in SAMPLER, „What makes the pain better?“ zu Provocation / palliation.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 2.2'],
  ['tf10-engl', 'Welche englischen Begriffe stehen für „Krankenversicherung“?', ['health insurance', 'medical insurance', 'sickness insurance', 'car insurance'], [0, 1, 2], 'Bei ausländischen Patienten Versicherung und Pass (Rechnungsadresse) dokumentieren.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 3'],
  ['tf10-engl', 'Der Patient spricht nur wenig Englisch. Wie fragst du am besten?', ['kurze, geschlossene Fragen, langsam und deutlich', 'Bildwörterbuch oder Übersetzungs-App dazunehmen', 'Verständnis rückversichern', 'Stummelsprache („You pain?“)'], [0, 1, 2], 'Stummelsprache und Fachjargon erzeugen ein Machtgefälle und Missverständnisse.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 4'],
  ['tf10-engl', 'Warum fragst du einen englischsprachigen Patienten mit Brustschmerz gezielt nach Mitteln gegen Erektionsstörungen („medication for erectile dysfunction“)?', ['PDE-5-Hemmer sind eine Kontraindikation für Glyceroltrinitrat (Nitro)', 'sie klärt die Allergien', 'sie ersetzt das 12-Kanal-EKG', 'sie ist nur für die Abrechnung wichtig'], [0], 'SAA Glyceroltrinitrat: KI bei Einnahme von PDE-5-Hemmern. Allergien und Medikamente immer vor einer SAA-Gabe abfragen.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 3; SAA/BPR 2025 (SAA Glyceroltrinitrat)']
);

window.ET_LERN.karten.push(
  // ---------- tf10-recht ----------
  ['tf10-recht', 'Closed Loop – die 3 Schritte?', ['1. Name + klarer Auftrag (Wirkstoff, Konzentration, Dosis)', '2. Read-Back durch den Empfänger', '3. Sender bestätigt / korrigiert', 'Fehler: Anweisung in den Raum'], 'TF10'],
  ['tf10-recht', '10-for-10 – Ablauf?', ['„Stopp! 10-for-10!“', 'Fakten → Optionen / Risiken (Plan A / B) → Aufgaben → Re-Evaluation', 'jeder darf es fordern', 'Thoraxkompressionen laufen weiter'], 'TF10'],
  ['tf10-recht', 'Übergabe ISBAR und ATMIST?', ['ISBAR: Identität, Situation, Background, Assessment, Recommendation', 'ATMIST: Age, Time, Mechanism, Injuries, Symptoms, Treatment', 'nicht beim Umlagern, Blickkontakt, Read-Back'], 'TF10'],
  ['tf10-recht', 'Medikationssicherheit nach SAA?', ['6-R-Regel', 'DIVI-ISO-Aufkleber', '4-Augen-Prinzip / Doppelkontrolle', 'gesicherte Kommunikation (Anordnung wiederholen)'], 'SAA/BPR 2025, PDF-S. 40–41'],
  ['tf10-recht', 'BPR Aufklärung – Kernpunkte?', ['Indikation + Einwilligung rechtfertigen den Eingriff', 'höchstqualifizierter Anwesender, nennt Qualifikation', 'Grund, Nutzen, Risiken, Alternativen, Nachteile der Ablehnung', 'Ablehnung akzeptieren, NA / TNA, dokumentieren'], 'SAA/BPR 2025, PDF-S. 14–15'],
  ['tf10-recht', 'BPR Verweigerung – hohe Behandlungspflichtigkeit?', ['manifeste ABCDE-Problematik oder nicht auszuschließen', 'einwilligungsfähig: NA + verschärfte Aufklärung', 'nicht einwilligungsfähig: NA / TNA, Vertreter, ggf. § 34 / PsychKG', 'Formblatt, Zeugen, Kopie, 112 / 116 117 / HA'], 'SAA/BPR 2025, PDF-S. 17–18'],
  ['tf10-recht', 'Schweigepflicht – Grenzen?', ['§ 203 StGB: gegenüber jedem, auch Polizei; über den Tod hinaus', 'Bruch: Einwilligung', 'gesetzliche Meldepflicht (IfSG, § 138 StGB)', '§ 34 StGB bei gegenwärtiger Gefahr; Kinderschutz § 4 KKG'], 'TF10'],
  ['tf10-recht', 'Sonderrecht vs. Wegerecht?', ['§ 35 Abs. 5a: Befreiung bei höchster Eile, fahrzeugbezogen', '§ 35 Abs. 8: nur mit gebührender Sorgfalt', '§ 38: Wegerecht nur Blaulicht UND Horn', 'nie Vorfahrt; Polizei-Weisung geht vor'], 'TF10'],
  ['tf10-recht', 'Nadelstichverletzung – Stufenplan?', ['Blutung anregen, desinfizieren', 'sofort D-Arzt / Betriebsarzt – PEP möglichst < 2 h (max. 72 h)', 'Indexpatient klären (Einwilligung)', 'Unfallanzeige BG, Kontrollserologien'], 'TF10'],
  ['tf10-recht', 'Medizinprodukte – Pflichten?', ['Einweisung vor Anwendung (§§ 4, 11 MPBetreibV 2025), auch nach größeren Software-Updates', 'Funktionsprüfung vor Gebrauch', 'STK aktive Geräte / MTK Messgeräte, MP-Buch', 'defekt: sperren; Vorkommnis an BfArM'], 'TF10'],

  // ---------- tf10-hyg ----------
  ['tf10-hyg', 'Angeborene vs. erworbene Abwehr?', ['angeboren: sofort, unspezifisch – Barrieren, Fresszellen, NK-Zellen, Komplement', 'erworben: nach Antigenkontakt, spezifisch, mit Gedächtnis', 'T-Zellen (zellulär) / B-Zellen → Plasmazellen → Antikörper'], 'TF10'],
  ['tf10-hyg', 'Immunglobuline – Aufgaben?', ['IgG: Hauptanteil, plazentagängig', 'IgM: erster Antikörper der Erstinfektion', 'IgA: Schleimhaut, Muttermilch', 'IgE: Allergie Typ I, Parasiten'], 'TF10'],
  ['tf10-hyg', '5 Momente der Händedesinfektion?', ['vor Patientenkontakt', 'vor aseptischen Tätigkeiten', 'nach Kontakt mit infektiösem Material', 'nach Patientenkontakt', 'nach Kontakt mit der Patientenumgebung'], 'TF10'],
  ['tf10-hyg', 'PSA bei biologischen Gefahren (BPR)?', ['Infektionsschutzanzug / Schutzkittel nach Hygienekonzept', 'FFP2 / FFP3, Schutzbrille, doppelte Handschuhe', 'Symptome mit Abstand abfragen, Kontakt minimieren', 'Klinik mit Angabe der Gefahr voranmelden'], 'SAA/BPR 2025, PDF-S. 73–74'],
  ['tf10-hyg', 'Erreger und Schutz – die Klassiker?', ['Tbc: FFP2, Patient MNS ohne Ventil', 'MRSA: Basishygiene + Kittel', 'Noro: viruzid, Kittel, Brille, Maske', 'C. difficile: desinfizieren + waschen'], 'TF10'],
  ['tf10-hyg', 'IfSG für den Rettungsdienst?', ['§ 6 / 7: Meldepflicht', '§ 8: RD befreit bei unverzüglichem Kliniktransport', 'Verweigerung → Meldung sicherstellen', '§§ 23, 36: Hygieneplan, Gesundheitsamt'], 'TF10'],
  ['tf10-hyg', 'BPR Sepsis – Screening und Ziele?', ['qSOFA: AF ≥ 22, RRsys ≤ 100, GCS < 15 – ab 2 Punkten', 'und / oder NEWS2 ≥ 5', 'Dehydratation abgrenzen', 'O₂ 92–96 %, Zugang, VEL bis MAP ≥ 65, Voranmeldung'], 'SAA/BPR 2025, PDF-S. 157'],
  ['tf10-hyg', 'Sepsis – Pathophysiologie?', ['fehlregulierte Wirtsantwort auf Infektion', 'NO → Vasodilatation (distributiver Schock)', 'Kapillarleck, Mikrothromben', 'Laktat > 2 mmol/l; qSOFA < 2 schließt nichts aus'], 'TF10'],

  ['tf10-recht', 'Rechtfertigender Notstand (§ 34 StGB): Welche vier Voraussetzungen?', ['gegenwärtige Gefahr für ein Rechtsgut (z. B. Leben)', 'nicht anders abwendbar', 'geschütztes Interesse überwiegt wesentlich', 'Tat ist ein angemessenes Mittel'], '§ 34 StGB'],
  ['tf10-recht', 'PsychKG NRW: Voraussetzungen einer Unterbringung gegen den Willen (§ 11)?', ['krankheitsbedingtes Verhalten', 'gegenwärtige, erhebliche Selbst- oder Fremdgefährdung', 'nicht anders abwendbar', 'fehlende Behandlungsbereitschaft allein genügt nicht'], '§ 11 PsychKG NRW (Fassung ab 01.07.2025)'],
  ['tf10-recht', 'Beweislast nach § 630h BGB: Was passiert bei fehlender Dokumentation?', ['nicht dokumentierte gebotene Maßnahme: es wird vermutet, dass sie unterblieben ist', 'Aufklärung und Einwilligung muss die Behandlungsseite beweisen', 'Dokumentation 10 Jahre aufbewahren (§ 630f)'], '§§ 630f, 630h BGB'],
  // ---------- tf10-org ----------
  ['tf10-org', 'BPR Basismaßnahmen – Gefahren?', ['dynamisch beurteilen: Anfahrt, 50 m, Aufstellung, Einsatz', 'AAAA-C-EEEE + Wasser, Wetter, Verkehr, Dunkelheit', 'Ursache bekämpfen / Wirkung unterbrechen / Objekt entfernen', 'unkalkulierbar → Rückzug'], 'SAA/BPR 2025, PDF-S. 73–74'],
  ['tf10-org', 'Lagerung – wer wie?', ['Dyspnoe / Lungenödem: OK hoch', 'Volumenmangel: Beine hoch – außer 5 B', 'Schwangere: Linksseitenlage 15–30°', 'arterieller Verschluss tief, Thrombose hoch'], 'TF10'],
  ['tf10-org', 'Rettungsmittel – Normen?', ['DIN EN 1789: A KTW, B Notfall-KTW, C RTW', 'NEF: DIN 75079, kein Transport', 'RTH Primär, ITH Verlegung'], 'TF10'],
  ['tf10-org', 'RTH – Sicherheitsregeln?', ['Landefläche ca. 25 × 25 m, lose Teile sichern', 'nur von vorn nach Handzeichen', 'nie von hinten (Heckrotor)', 'am Hang von der Talseite'], 'TF10'],
  ['tf10-org', 'Tourniquet und Beckenschlinge nach SAA?', ['Tourniquet: 5–10 cm proximal, gelenkfern, nicht über Kleidung, Uhrzeit', 'zuziehen bis Blutung steht – sonst venöse Stauung', 'Beckenschlinge: Höhe Trochanter major, Knie fixiert, leicht innenrotiert'], 'SAA/BPR 2025, PDF-S. 29–30'],
  ['tf10-org', 'Rettungstechnik – Grenzen?', ['Rautek nur bei akuter Lebensgefahr', 'KED nur beim stabilen Patienten', 'Schaufeltrage: Kopfteil zuerst zu, zuletzt auf', 'schweres SHT: keine starre HWS-Orthese (S3)'], 'TF10'],
  ['tf10-org', 'MANV – erstes Rettungsmittel?', ['Eigenschutz, Lage erkunden', 'Lagemeldung: Anzahl, Gefahren, Kräfte, LNA / OrgL', 'Gehfähige sammeln, Vorsichtung, nur Sofortmaßnahmen', 'Raum ordnen, Kräfte einweisen'], 'TF10'],
  ['tf10-org', 'MANV – Raumordnung und Führung?', ['Gefahrenbereich → Patientenablage → Behandlungsplatz → Bereitstellungsraum', 'LNA: medizinisch, Transportprioritäten', 'OrgL: Organisation, Taktik', 'Abfahrt nur mit Freigabe'], 'TF10'],
  ['tf10-org', 'Warntafel und GAMS?', ['oben Kemler-Zahl, unten UN-Nummer; X = kein Wasser', 'keine Tafel ≠ kein Gefahrgut; leere Tafel = mehrere Stoffe', 'GAMS: Gefahr erkennen, Absperren (50 / 100 m), Menschenrettung, Spezialkräfte'], 'TF10'],
  ['tf10-org', 'CBRN-Verdacht – was tun?', ['mehrere Personen mit gleichen Symptomen = CBRN annehmen', 'Abstand 50–100 m, gegen den Wind, nachalarmieren', 'Spot-Dekon: Augen → Nase / Rachen → Wunden → Haut', 'nie kontaminiert in den RTW'], 'TF10'],
  // ---------- tf10-psych (Schritt 39.5c, 20.12.2026) ----------
  ['tf10-psych', 'Wie unterscheidest du akute Belastungsreaktion und PTBS?', ['ABR: sofort nach dem Ereignis, klingt meist in Tagen ab (max. 4 Wochen)', 'ABR: Betäubung, Unwirklichkeit, Desorientierung, Unruhe oder Erstarren', 'PTBS: länger als 4 Wochen, auch verzögert', 'PTBS: Wiedererleben, Vermeidung, Übererregung – Therapie nötig'], 'Themenabschnitt 3.9, Kap. 2'],
  ['tf10-psych', 'Vergleiche Demobilization, Defusing und Debriefing (Zeitpunkt, Dauer).', ['Demobilization: direkt nach großen Lagen, max. 30 min', 'Defusing: 3–8 h nach dem Einsatz, 20–45 min, 3 Phasen', 'Debriefing: frühestens nach 24 h, 1–4 h, 7 Phasen'], 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'Nenne die 7 Phasen eines SbE-Debriefings.', ['Einführung', 'Fakten', 'Gedanken', 'Gefühle', 'Reaktionen', 'Informationen', 'Abschluss'], 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'Wie läuft die kurze Team-Nachbesprechung (Routine-Debriefing nach AHA / ERC) direkt nach einem kritischen Einsatz ab?', ['direkt nach dem Einsatz, ca. 4 min, ganzes Team', 'Sammeln – Analysieren – Zusammenfassen', 'geschlossener Raum, gleiches Mitspracherecht, Ich-Botschaften', 'keine Schuldzuweisungen'], 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'Was unterscheidet PSNV-E und PSNV-B?', ['PSNV-E: Einsatzkräfte – Peers, Einsatznachsorgeteams', 'PSNV-B: Betroffene, Angehörige, Zeugen – Kriseninterventionsteam, Notfallseelsorge', 'PSNV-B wird über die Leitstelle alarmiert'], 'Themenabschnitt 3.9, Kap. 4'],
  // ---------- tf10-engl (Schritt 39.6, 20.12.2026) ----------
  ['tf10-engl', 'Wie begrüßt du einen englischsprachigen Patienten und fragst nach dem Anlass?', ['„Good morning, Sir / Madam. What’s your name?“', '„I’m a paramedic, this is my colleague …“', '„We have been called to help you.“', '„Can you tell me why you called the ambulance?“'], 'Themenabschnitt 3.9 Fachenglisch, Kap. 2.1'],
  ['tf10-engl', 'Stelle je eine englische Frage zu O, P, Q, R, S und T des OPQRST-Schemas.', ['O: Did the pain start suddenly?', 'P: What makes it better or worse?', 'Q: Is it dull, burning or stabbing?', 'R: Where does it hurt, does it spread?', 'S: How bad is it from 0 to 10?', 'T: How has it changed over time?'], 'Themenabschnitt 3.9 Fachenglisch, Kap. 2.2'],
  ['tf10-engl', 'Wie kündigst du Blutdruck, Blutzucker und EKG auf Englisch an?', ['„I am going to take your blood pressure.“', '„My colleague is measuring your blood sugar.“', '„We will take an ECG.“'], 'Themenabschnitt 3.9 Fachenglisch, Kap. 2.3'],
  ['tf10-engl', 'Was bedeuten Paramedic, EMT und A & E?', ['Paramedic ≈ Notfallsanitäter (erweiterte Maßnahmen)', 'EMT ≈ Rettungssanitäter', 'A & E (UK) / ED (USA) = Notaufnahme'], 'Themenabschnitt 3.9 Fachenglisch, Kap. 1.1'],
  ['tf10-engl', 'Was bedeuten „hypothermia“ und „cardiogenic“, wenn du die Wörter in ihre Teile zerlegst?', ['hypo- (unter) + therm- (Wärme) + -ia (Zustand) = Unterkühlung', 'cardio- (Herz) + -genic (ausgehend von) = vom Herzen ausgehend, z. B. cardiogenic shock'], 'Themenabschnitt 3.9 Fachenglisch, Antwort-Block Frage 1.1']
);
