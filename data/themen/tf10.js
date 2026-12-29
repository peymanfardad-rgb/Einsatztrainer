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
    sub: 'tf10-recht', stand: '30.12.2026',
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
      { t: 'Einwilligungsfähigkeit nach BPR', p: [
        'Vier Fähigkeiten: Informationen **verstehen**, **verarbeiten**, **bewerten** und den **eigenen Willen bestimmen**',
        '**Psychische Ursachen** für fehlende Einwilligungsfähigkeit: Störung der Orientierung (Delir, Demenz), des Denkens (Wahn), der Affektivität (Manie), des Antriebs (Depression), des Verhaltens – und **Suizidalität**',
        '**Somatische Ursachen**: **GCS < 15**, desorientiert, erhebliche Beeinträchtigung durch **Alkohol, Drogen, Arzneimittel**, direkt nach Krampfanfall oder Hypoglykämie',
        '„Wach und orientiert“ allein beweist die Einwilligungsfähigkeit nicht; bei **nein / unklar** Notarzt oder TNA'
      ], q: 'SAA/BPR 2025, PDF-S. 16–17' },
      { t: 'BPR Behandlungs- und Transportverweigerung', tab: [
        ['Lage', 'Vorgehen'],
        ['Hohe Behandlungspflichtigkeit (manifeste ABCDE-Problematik oder nicht sicher auszuschließen) + einwilligungsfähig', '**verschärfte Aufklärung** („in sehr klaren Worten“), dann **NA** hinzuziehen; bleibt die Ablehnung: Formblatt, Zeugen, Kopie beim Pat., angemessene Hilfe sichern (112, 116 117, Hausarzt)'],
        ['Niedrige Behandlungspflichtigkeit + einwilligungsfähig', '**verschärfte Aufklärung**, dann **Angehörige** einbeziehen; bleibt die Ablehnung: Formblatt, Zeugen, Kopie beim Pat., 112 / 116 117 / Hausarzt'],
        ['Hohe Behandlungspflichtigkeit + nicht einwilligungsfähig / unklar', '**NA** hinzuziehen; gesetzlicher Vertreter (Eltern, Betreuer, Bevollmächtigter) erreichbar → er entscheidet; keiner erreichbar → Behandlung / Transport nach gesetzlicher Grundlage (§ 34 StGB, PsychKG), ggf. unmittelbarer Zwang (durch die Polizei), Entscheidung ausführlich begründen'],
        ['Niedrige Behandlungspflichtigkeit + nicht einwilligungsfähig / unklar', '**NA / TNA** hinzuziehen, gesetzlichen Vertreter einbeziehen; stimmt er nicht zu: Formblatt, Zeugen, Kopie, 112 / 116 117 / Hausarzt'],
        ['Pat. will transportiert werden, RD sieht keine Notwendigkeit', 'BPR rät nichtärztlichem Personal ab, den Pat. gegen seinen Willen vor Ort zu lassen'],
        ['Unterschriften', 'Pat.-Unterschrift empfehlenswert, nicht zwingend; gesetzlicher Vertreter möglichst; Zeugenunterschrift der Besatzung ausnahmslos']
      ], q: 'SAA/BPR 2025, PDF-S. 16–18' },
      { t: 'Strafrecht, Zivilrecht, NotSanG', p: [
        'Gegen den erklärten Willen festhalten, fixieren, sedieren oder transportieren = **Freiheitsberaubung (§ 239)** / **Nötigung (§ 240 StGB)**; Ausnahmen: Notwehr (§ 32), Notstand (§ 34), PsychKG',
        '**Garantenstellung (§ 13 StGB)**: Unterlassen indizierter Maßnahmen ist wie aktives Tun strafbar; **§ 323c** gilt für jeden',
        '**§ 2a NotSanG** (eigenverantwortlich, 4 Voraussetzungen, NotSan trägt Anordnungs- und Durchführungsverantwortung) vs. **§ 4 Abs. 2 Nr. 2c** (SAA, ÄLRD trägt Anordnungs-, NotSan Durchführungsverantwortung)',
        '**Patientenrechtegesetz** §§ 630c–h BGB: Aufklärung (630e), Einwilligung (630d), Dokumentation (630f: Anamnese, Diagnosen, Untersuchungen und Ergebnisse, Therapien, Eingriffe, Aufklärung und Einwilligung; mind. 10 Jahre), Einsicht (630g), Beweislast (630h)',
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
      'Einwilligungsfähig + Ablehnung = akzeptieren, aber vorher verschärft aufklären, bei hoher Behandlungspflichtigkeit NA dazu, bei niedriger die Angehörigen, dokumentieren.',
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
    sub: 'tf10-haft', stand: '23.12.2026',
    kurz: 'Was dir rechtlich passieren kann und wie du es vermeidest: **Schweigepflicht**, Fotos und Videos, der Unterschied zwischen **Straf- und Zivilrecht**, **Fahrlässigkeit**, **Garantenstellung**, die **Amtshaftung** im Rettungsdienst, **Sonder- und Wegerecht** und der Schutz bei Gewalt im Einsatz. Die SAA/BPR 2025 regeln das nicht, Grundlage ist das geltende Recht.',
    abschnitte: [
      { t: 'Schweigepflicht (§ 203 StGB)', p: [
        'Gilt für **Heilberufe mit staatlich geregelter Ausbildung**, also auch für Notfallsanitäter; Auszubildende und Mitwirkende sind mit erfasst',
        'Geschützt ist **alles, was dir im Beruf anvertraut oder bekannt wird**, auch nicht medizinische Beobachtungen – gegenüber Polizei, Angehörigen, unbeteiligten Kollegen und **nach dem Tod**',
        '**Weitergeben darfst du**: mit Einwilligung · bei mutmaßlicher Einwilligung · an Mitbehandelnde und Mitwirkende, soweit nötig · bei gesetzlicher Meldepflicht oder Befugnis (IfSG, § 4 KKG) · im Notstand (§ 34 StGB)',
        '**§ 138 StGB** verpflichtet zur Anzeige nur bei bestimmten **geplanten schweren Straftaten** (z. B. Mord, Totschlag, Raub), von denen du **glaubhaft** erfährst – nicht bei begangenen Taten oder vagen Andeutungen',
        'Alltag: Übergabe ohne Mithörer, Protokoll und Tablet sichern, keine Namen im Funk, Fallbesprechung nur anonym'
      ], q: '§§ 34, 138, 203 StGB; § 4 KKG (gesetze-im-internet.de, Stand 23.12.2026)' },
      { t: 'Fotos, Videos, soziale Medien', p: [
        '**§ 201a StGB**: Strafbar ist schon die **Aufnahme**, wenn sie die **Hilflosigkeit** einer Person zur Schau stellt oder in einem gegen Einblick geschützten Raum entsteht – und jede **Weitergabe**, auch im privaten Chat',
        'Dazu kommt die Schweigepflicht (§ 203 StGB) und der Datenschutz',
        'Du siehst so ein Video: **nicht weiterleiten**, löschen lassen, **Vorgesetzte** informieren, dokumentieren',
        'Datenpanne: Der Träger prüft mit dem Datenschutzbeauftragten die **Meldung an die Aufsichtsbehörde binnen 72 Stunden** (Art. 33 DSGVO)'
      ], q: '§§ 201a, 203 StGB; Art. 33 DSGVO (Stand 23.12.2026)' },
      { t: 'Strafrecht: Aufbau und Begriffe', p: [
        'Strafbar ist eine Tat nur, wenn drei Stufen erfüllt sind: **Tatbestand** (passt auf ein Gesetz) → **Rechtswidrigkeit** (kein Rechtfertigungsgrund) → **Schuld** (persönlich vorwerfbar)',
        'Rechtfertigungsgründe: **Einwilligung** (§ 228 StGB, § 630d BGB), **Notwehr** (§ 32), **Notstand** (§ 34)',
        'Fahrlässiges Handeln ist nur strafbar, wenn das Gesetz es **ausdrücklich** sagt (§ 15), z. B. fahrlässige Körperverletzung (§ 229) oder Tötung (§ 222)',
        '**Strafantrag**: Manche Taten werden grundsätzlich nur auf Antrag des Verletzten verfolgt (z. B. § 203); Frist **drei Monate** ab Kenntnis von Tat und Täter. Bei § 201a geht es bei besonderem öffentlichem Interesse auch ohne Antrag'
      ], q: '§§ 15, 32, 34, 77, 77b, 205, 222, 229 StGB (Stand 23.12.2026)' },
      { t: 'Als Zeuge oder Beschuldigter', p: [
        '**Zeuge**: zuerst auf die Schweigepflicht hinweisen, mit Arbeitgeber / Rechtsberatung klären; wer sich selbst oder Angehörige belasten würde, darf die Auskunft verweigern (**§ 55 StPO**)',
        'Ein eigenes **Zeugnisverweigerungsrecht** wie für Ärzte nennt **§ 53 StPO** für Notfallsanitäter **nicht**; bei Mitwirkung an ärztlicher Tätigkeit kann **§ 53a** gelten',
        '**Beschuldigter**: Recht zu **schweigen** und jederzeit einen **Verteidiger** zu befragen (§ 136 StPO)'
      ], q: '§§ 53, 53a, 55, 136 StPO (Stand 23.12.2026)' },
      { t: 'Strafrecht und Zivilrecht im Vergleich', tab: [['', 'Strafrecht', 'Zivilrecht'],
        ['Wer gegen wen?', 'Staat (Staatsanwaltschaft) gegen Beschuldigten', 'Geschädigter (Kläger) gegen Beklagten'],
        ['Ziel', 'Unrecht **bestrafen**', 'Schaden **ausgleichen**'],
        ['Folge', '**Geld- oder Freiheitsstrafe**, immer für die Person selbst', '**Schadensersatz, Schmerzensgeld** – auch durch Träger oder Versicherung'],
        ['Beispiel', '§ 229 StGB fahrlässige Körperverletzung', '§§ 823, 839, 253 BGB']
      ], q: 'StGB, BGB (Stand 23.12.2026); Notfallsanitäter Heute, Kap. 57' },
      { t: 'Fahrlässigkeit und Sorgfalt', p: [
        '**Fahrlässig** handelt, wer die im Verkehr **erforderliche Sorgfalt** außer Acht lässt (§ 276 BGB). Maßstab: Was hätte ein **besonnener Notfallsanitäter** getan?',
        '**Einfach**: Sorgfalt verletzt, kein besonders schwerer Vorwurf. **Grob**: naheliegende Überlegungen nicht angestellt, was jedem hätte einleuchten müssen',
        '**Befunderhebungsfehler**: nötige Untersuchung unterlassen, z. B. kein Blutzucker bei Bewusstseinsstörung (nach BPR gehört er zu „D“)',
        '**Übernahmeverschulden**: eine Aufgabe übernehmen, die man nicht beherrscht',
        'Schutz: Schema, Verdachtsdiagnose im Team prüfen, früh Notarzt / TNA, lückenlos dokumentieren, Fortbildung, CIRS'
      ], q: '§ 276 BGB; Notfallsanitäter Heute, PDF-S. 1377–1378; SAA/BPR 2025, PDF-S. 75' },
      { t: 'Garantenstellung und Unterlassen', p: [
        'Mit der Übernahme der Behandlung bist du **Garant**: Du musst Schaden abwenden. **Unterlassen** ist dann strafbar wie aktives Tun (**§ 13 StGB**)',
        'Voraussetzung: Die unterlassene Maßnahme **hätte den Schaden verhindert** (Kausalität)',
        '**§ 323c Abs. 1 StGB** (unterlassene Hilfeleistung) gilt dagegen für **jeden** bei Unglücksfällen, soweit Hilfe nötig und zumutbar ist'
      ], q: '§§ 13, 323c StGB (Stand 23.12.2026)' },
      { t: 'Haftung im Rettungsdienst (Amtshaftung)', p: [
        'In NRW ist der Rettungsdienst eine **öffentliche Aufgabe**. Deshalb haftet gegenüber dem Patienten der **Träger** (Kreis / kreisfreie Stadt), nicht der Mitarbeiter: **§ 839 BGB mit Art. 34 GG**',
        'Das gilt auch, wenn eine **Hilfsorganisation** oder ein Unternehmen im Auftrag fährt',
        '**Regress**: Der Träger kann bei **Vorsatz oder grober Fahrlässigkeit** Geld vom Mitarbeiter zurückverlangen',
        'Das **Strafrecht** trifft dich trotzdem persönlich, dazu kommen arbeitsrechtliche Folgen',
        '**Verjährung**: 3 Jahre ab Ende des Jahres, in dem Schaden und Verantwortlicher bekannt sind; bei Gesundheitsschäden höchstens **30 Jahre**'
      ], q: '§§ 195, 199, 839 BGB, Art. 34 GG (Stand 23.12.2026); Notfallsanitäter Heute, PDF-S. 1377' },
      { t: 'Sonderrechte und Wegerecht', tab: [['', '§ 35 StVO Sonderrechte', '§ 38 StVO Wegerecht'],
        ['Wirkung', 'dein Fahrzeug ist von den Vorschriften der StVO **befreit** (Abs. 5a)', '**die anderen** müssen sofort **freie Bahn** schaffen'],
        ['Voraussetzung', '**höchste Eile**, um Menschenleben zu retten oder schwere Gesundheitsschäden abzuwenden', 'höchste Eile **und Blaulicht zusammen mit Einsatzhorn**'],
        ['Grenze', 'nur unter **gebührender Berücksichtigung der öffentlichen Sicherheit** (Abs. 8)', 'erst nutzen, wenn erkennbar ist, dass die anderen Platz machen'],
        ['Blaulicht allein', 'Sonderrechte bei höchster Eile möglich, besondere Vorsicht', '**kein Wegerecht**; nur Warnung an Einsatzstellen, auf Einsatzfahrten, bei Begleitung (Abs. 2)'],
        ['Rückfahrt zur Wache', 'keine höchste Eile → keine Sonderrechte', 'keine höchste Eile → kein Blaulicht mit Horn']
      ], q: '§§ 35, 38 StVO (Stand 23.12.2026)' },
      { t: 'Rettungsgasse und Gurtpflicht', p: [
        '**Rettungsgasse (§ 11 Abs. 2 StVO)**: auf Autobahnen und Außerortsstraßen mit mindestens zwei Streifen je Richtung, **sobald der Verkehr Schritt fährt oder steht** – zwischen dem linken und dem Streifen rechts daneben',
        '**Gurtpflicht (§ 21a StVO)** gilt grundsätzlich auch im RTW: Team, Begleitperson, Patient auf der Trage mit allen Gurten, Kinder im passenden Rückhaltesystem (§ 21), Geräte in Halterungen',
        'Maßnahme im Stehen nötig → **anhalten lassen**',
        'Wird jemand verletzt, weil er nicht gesichert war: Verletzung der **Sorgfaltspflicht**, es drohen Schadensersatz und Strafverfahren'
      ], q: '§§ 11, 21, 21a, 22 StVO (Stand 23.12.2026); Notfallsanitäter Heute, PDF-S. 1378' },
      { t: 'Gewalt und Behinderung im Einsatz', p: [
        '**§ 115 Abs. 3 StGB** schützt Hilfeleistende des Rettungsdienstes wie Vollstreckungsbeamte: Behindern mit Gewalt oder Drohung → § 113, **tätlicher Angriff → § 114 (mindestens drei Monate Freiheitsstrafe)**',
        '**§ 323c Abs. 2 StGB**: Wer Helfer bei einem Unglücksfall **behindert**, macht sich strafbar – auch ohne Gewalt',
        'Vorgehen: Eigenschutz und Abstand, Polizei über die Leitstelle, ruhig und kurz sprechen, Sichtschutz, weiter versorgen, sobald es sicher ist',
        'Danach: Kennzeichen, Zeugen, Ablauf dokumentieren, Vorgesetzte informieren, Verletzung als **Arbeitsunfall** melden'
      ], q: '§§ 113–115, 323c StGB (Stand 23.12.2026); BPR Basismaßnahmen, SAA/BPR 2025, PDF-S. 73' }
    ],
    merke: [
      'Schweigepflicht gilt gegenüber jedem, auch gegenüber der Polizei und nach dem Tod.',
      'Strafrecht trifft immer dich persönlich; Schadensersatz zahlt in NRW zuerst der Träger.',
      'Regress nur bei Vorsatz oder grober Fahrlässigkeit.',
      'Wegerecht nur mit Blaulicht und Einsatzhorn – und nie auf Kosten anderer.',
      'Bei jeder Bewusstseinsstörung den Blutzucker messen und dokumentieren.'
    ],
    fallen: [
      '§ 138 StGB als allgemeine Anzeigepflicht verstehen – er gilt nur für bestimmte geplante schwere Taten.',
      'Glauben, im privaten Chat dürfe man Einsatzbilder teilen.',
      '§ 35 und § 38 StVO verwechseln: § 35 befreit dich, § 38 verpflichtet die anderen.',
      'Garantenpflicht (§ 13) und unterlassene Hilfeleistung (§ 323c) gleichsetzen.'
    ],
    links: [['sz', 'sonderrechte'], ['sz', 'beschwerde'], ['sz', 'doku'], ['fall', 'hypo']],
    quellen: ['StGB, BGB, GG, StPO, StVO, DSGVO (Stand 23.12.2026)', 'Notfallsanitäter Heute (2020), Kap. 57', 'SAA/BPR 2025: BPR Basismaßnahmen (Eigenschutz, Blutzucker bei „D“)']
  },
  {
    sub: 'tf10-rdrecht', stand: '23.12.2026',
    kurz: 'Wer organisiert, plant und führt den **Rettungsdienst** und den **Katastrophenschutz**? Grundlage sind Landesgesetze, hier **Nordrhein-Westfalen**: RettG NRW und BHKG NRW. **Achtung:** Beide Gesetze werden gerade geändert (RettG: Entwurf im Landtag seit Oktober 2026, vor allem Finanzierung und Befugnisse). Diese Seite zeigt den Stand vom 23.12.2026.',
    abschnitte: [
      { t: 'Wer ist wofür zuständig?', p: [
        'Rettungsdienst ist **Ländersache** (Art. 30, 70 GG) – jedes Land hat ein eigenes Rettungsdienstgesetz. Bundesweit gilt z. B. das **Notfallsanitätergesetz**',
        '**Träger** in NRW: **Kreise und kreisfreie Städte**; sie müssen die Versorgung **bedarfsgerecht und flächendeckend** sicherstellen. Große (und teils mittlere) kreisangehörige Städte sind Träger von **Rettungswachen**',
        'Drei Aufgaben: **Notfallrettung**, **Krankentransport**, Versorgung einer **größeren Anzahl Verletzter oder Kranker**'
      ], q: 'Art. 30, 70 GG; §§ 2, 6 RettG NRW (Stand 23.12.2026)' },
      { t: 'Notfallrettung und Krankentransport', p: [
        '**Notfallpatient**: in **Lebensgefahr** oder es drohen **schwere gesundheitliche Schäden**, wenn er nicht **unverzüglich** Hilfe bekommt',
        '**Notfallrettung**: lebensrettende Maßnahmen, Transportfähigkeit herstellen und erhalten, Beförderung in ein **geeignetes Krankenhaus**',
        '**Krankentransport**: Kranke, Verletzte und Hilfsbedürftige, die keine Notfallpatienten sind, mit **fachgerechter Hilfe und Betreuung** befördern',
        '**Notfallpatienten haben Vorrang**'
      ], q: '§ 2 RettG NRW (Stand 23.12.2026)' },
      { t: 'Bedarfsplan und Beauftragung', p: [
        'Der **Bedarfsplan** des Trägers legt Zahl und **Standorte der Rettungswachen**, Zahl der Fahrzeuge, Qualitätsanforderungen und die Vorbereitung auf den Massenanfall fest',
        'Beteiligt werden u. a. **Krankenkassen, Hilfsorganisationen, Träger der Rettungswachen**; Änderung bei Bedarf, **spätestens alle fünf Jahre**',
        'Der Träger kann die **Durchführung** durch schriftlichen **öffentlich-rechtlichen Vertrag** auf Hilfsorganisationen und andere übertragen: höchstens **fünf Jahre**, Luftrettung **zehn** – er **bleibt Träger**. Der Vertrag regelt z. B. Betriebszeiten, Eintreffzeiten, Ausstattung, Fortbildung, Hygiene und Vergütung'
      ], q: '§§ 12, 13 RettG NRW (Stand 23.12.2026)' },
      { t: 'Personal, ÄLRD und Fortbildung', p: [
        'RTW und KTW: **mindestens zwei** geeignete Personen. Notfallrettung: Betreuung durch **Notfallsanitäter** (Rettungsassistenten nach dem Gesetz nur noch bis 31.12.2026), Fahrer mindestens **Rettungssanitäter**',
        'Gesundheitliche Eignung: ärztliches Zeugnis vor Beginn, dann alle **drei Jahre**; **30 Stunden Fortbildung** im Jahr; kein Alkohol im Dienst und in der Dienstbereitschaft',
        '**ÄLRD**: leitet und überwacht den Rettungsdienst **medizinisch** und im **Qualitätsmanagement**, gibt SAA/BPR vor (Anordnungsverantwortung, § 4 Abs. 2 Nr. 2c NotSanG)'
      ], q: '§§ 4, 5, 7 RettG NRW (Stand 23.12.2026); SAA/BPR 2025, PDF-S. 9' },
      { t: 'Leitstelle', p: [
        '**Einheitliche Leitstelle** für Feuerwehr, Katastrophenschutz und Rettungsdienst: ständig besetzt, Notruf **112**, lenkt alle Einsätze',
        'Führt den **Nachweis freier Behandlungskapazitäten** und arbeitet mit Kliniken, Polizei, Feuerwehr und ärztlichem Notdienst zusammen',
        '**Nachbarliche Hilfe** auf Anforderung, soweit eigene Aufgaben nicht wesentlich leiden',
        'Notrufe und Funk werden **aufgezeichnet** (Einsatz, Beweis, Beschwerden)'
      ], q: '§§ 7, 7a, 8 RettG NRW; § 28 BHKG NRW (Stand 23.12.2026)' },
      { t: 'Massenanfall: LNA, OrgL und Einsatzleitung', tab: [['Rolle', 'Aufgabe', 'Merke'],
        ['Erstes Rettungsmittel', 'Eigenschutz, **erste Rückmeldung** (Ort, Art, Zahl, Gefahren, Nachforderung), Überblick, Vorsichtung', 'führt, bis LNA / OrgL da sind; keine Einzelbehandlung'],
        ['**LNA** (Leitender Notarzt)', 'führt **medizinisch**: Sichtung, Behandlungs- und Transportreihenfolge', 'vom Träger bestellt; darf Ärzten in medizinisch-organisatorischen Fragen Weisungen geben'],
        ['**OrgL** (Organisatorischer Leiter)', 'führt **organisatorisch**: Fahrzeuge, Personal, Raum, Funk', 'arbeitet eng mit dem LNA; Bestellung ist in NRW freiwillig (Kann-Regel)'],
        ['**Einsatzleitung** (Feuerwehr)', 'leitet den **Gesamteinsatz**, fordert Kräfte an, darf sperren, räumen, wegschicken', 'von der Gemeinde bestellt; bis dahin der zuerst eintreffende **Einheitsführer**']
      ], q: '§ 7 RettG NRW; §§ 33, 34 BHKG NRW (Stand 23.12.2026); Notfallsanitäter Heute, PDF-S. 1146' },
      { t: 'Großeinsatzlage und Katastrophe', tab: [['', 'Großeinsatzlage', 'Katastrophe'],
        ['Definition', 'Leben oder Gesundheit **zahlreicher** Menschen gefährdet, **erheblicher Koordinierungsbedarf**, die kreisangehörige Gemeinde schafft die rückwärtige Unterstützung nicht mehr', 'Gefährdung in **ungewöhnlichem Ausmaß** (auch lebensnotwendige Versorgung), nur unter **einheitlicher Gesamtleitung der Katastrophenschutzbehörde** zu bewältigen'],
        ['Leitung', 'Kreis bzw. kreisfreie Stadt; Gemeinden wirken mit', 'Kreis bzw. kreisfreie Stadt; Gemeinden wirken mit'],
        ['Beispiel', 'großer Busunfall, der die Gemeinde überfordert', 'Hochwasser mit Ausfall von Strom und Trinkwasser']
      ], q: '§§ 1, 35 BHKG NRW (Stand 23.12.2026); Beispiele: Grundlagenwissen' },
      { t: 'Krisenstab und Einsatzleitung', p: [
        '**Krisenstab**: **administrativ-organisatorisch** – Räumung anordnen, Notunterkünfte, Information der Bevölkerung, Meldewesen',
        '**Einsatzleitung**: **operativ-taktisch** – Kräfte führen, Abschnitte bilden, Gefahren abwehren',
        'Getrennte Stäbe, die sich zuarbeiten, unter Führung von **Landrat / Landrätin** bzw. **Oberbürgermeister / Oberbürgermeisterin**'
      ], q: '§§ 35–37 BHKG NRW (Stand 23.12.2026)' },
      { t: 'Wer macht was im Bevölkerungsschutz?', tab: [['Ebene', 'Aufgabe'],
        ['Gemeinden', '**Brandschutz und Hilfeleistung**, unterhalten die Feuerwehr'],
        ['Kreise und kreisfreie Städte', '**Katastrophenschutz** (große Schadenslagen im Frieden), Leitstelle, Katastrophenschutzpläne'],
        ['Land', 'zentrale Aufgaben: landesweite Hilfe, zentrale Ausbildung, Krisenstab der Landesregierung'],
        ['Bund', '**Zivilschutz**: Schutz der Bevölkerung vor Kriegseinwirkungen (Art. 73 GG, ZSKG); stellt seine Mittel den Ländern auch für Katastrophen bereit, **THW**']
      ], q: '§§ 2–5 BHKG NRW; §§ 1, 11, 12 ZSKG; Art. 73 GG (Stand 23.12.2026)' },
      { t: 'Hilfsorganisationen und Ehrenamt', p: [
        'Anerkannte Hilfsorganisationen (**ASB, DLRG, DRK, JUH, MHD**) stellen **einsatzbereite Einheiten**, üben und bilden aus; Kreise und kreisfreie Städte überwachen das',
        'Alarmierung **über die Leitstelle**; im angeordneten Einsatz sind sie **Verwaltungshelfer** der Behörde',
        '**Freistellung (§§ 20, 21 BHKG)**: Wer auf Anforderung hilft, muss in dieser Zeit nicht arbeiten, bekommt sein Entgelt weiter und darf keine Nachteile haben; private Arbeitgeber erhalten es auf Antrag ersetzt',
        '**Räumung eines Pflegeheims**: nach Transportart einteilen, Medikamente und Unterlagen mitgeben, **registrieren**, mit Leitstelle / Krisenstab / Zielheim abstimmen, vertraute Pflegekräfte einbinden, Notfallrettung aufrechterhalten',
        '**Auskunftsstelle** (§ 38 BHKG): Suche nach Vermissten, Zusammenführung von Familien'
      ], q: '§§ 18, 20, 21, 38 BHKG NRW; § 26 ZSKG (Stand 23.12.2026); Räumung: Grundlagenwissen' },
      { t: 'Hilfe von außen', p: [
        '**Amtshilfe (Art. 35 GG)**: Behörden von Bund und Ländern helfen einander, grundsätzlich **auf Anforderung**; bei Naturkatastrophen und besonders schweren Unglücksfällen auch die **Bundeswehr**. Vor Ort gilt die Weisung der **Einsatzleitung**',
        '**THW**: Bundesanstalt, technische Hilfe auf Ersuchen der zuständigen Stellen',
        'Massenanfall: Nachbarleitstellen, Einheiten der Hilfsorganisationen, Luftrettung, Verteilung auf mehrere Kliniken',
        '**Bevölkerung**: Volljährige können auf Anordnung der Einsatzleitung zur Hilfe verpflichtet, dringend benötigte Fahrzeuge und Geräte angefordert werden – ohne erhebliche eigene Gefahr',
        '**Schaulustige**: dürfen nicht stören und müssen Platzverweise sofort befolgen (§ 43 Abs. 5 BHKG), die Polizei setzt sie durch'
      ], q: 'Art. 35 GG; §§ 34, 37, 39, 43 BHKG NRW; § 1 THWG; § 8 RettG NRW (Stand 23.12.2026)' }
    ],
    merke: [
      'Träger des Rettungsdienstes in NRW: Kreise und kreisfreie Städte – auch wenn eine Hilfsorganisation fährt.',
      'LNA führt medizinisch, OrgL organisatorisch, die Einsatzleitung den Gesamteinsatz.',
      'Krisenstab = Verwaltung, Einsatzleitung = Taktik.',
      'Katastrophenschutz ist Ländersache, Zivilschutz Sache des Bundes.'
    ],
    fallen: [
      'Massenanfall, Großeinsatzlage und Katastrophe gleichsetzen – entscheidend ist, wer die Lage noch bewältigen kann.',
      'Die Hilfsorganisation für den Träger halten.',
      'Regeln anderer Bundesländer übernehmen: Zuständigkeiten und Fristen sind dort anders.'
    ],
    links: [['sz', 'doku']],
    quellen: ['RettG NRW (Fassung ab 01.01.2016), BHKG NRW (Fassung ab 01.07.2021) – recht.nrw.de, abgerufen 23.12.2026', 'Grundgesetz, ZSKG, THWG (Stand 23.12.2026)', 'Änderung in Arbeit: Landtag NRW, Drucksache 18/21621 (06.10.2026)', 'Notfallsanitäter Heute (2020), Kap. 46 und 50']
  },
  {
    sub: 'tf10-arbeit', stand: '23.12.2026',
    kurz: 'Deine Rechte und Pflichten im Beruf: **Arbeitszeit und Ruhezeit**, Vertrag, Krankheit, **Abmahnung und Kündigung**, Mutterschutz, Haftung am Arbeitsplatz. Dazu der **Arbeitsschutz**: Gefährdungsbeurteilung, **TOP-Prinzip**, Nadelstich, **Arbeitsunfall**. Grundlage sind Bundesgesetze; **Tarifverträge** weichen oft ab, vor allem bei der Arbeitszeit.',
    abschnitte: [
      { t: 'Arbeitszeit, Pausen, Ruhezeit', tab: [['', 'Gesetz (ArbZG)', 'Ausnahme'],
        ['Arbeitszeit', '**8 Stunden** am Werktag; **10 Stunden**, wenn der Schnitt über 6 Monate / 24 Wochen 8 Stunden beträgt (§ 3)', '12-Stunden-Schichten nur durch **Tarifvertrag** bzw. Vereinbarung darauf, wenn regelmäßig und erheblich **Arbeitsbereitschaft** anfällt; Gesundheit muss geschützt sein (§ 7)'],
        ['Pause', '**30 Minuten** bei mehr als 6 Stunden, **45 Minuten** bei mehr als 9 Stunden; nie länger als **6 Stunden** ohne Pause (§ 4)', 'Pause = im Voraus festgelegt und **frei von Arbeit**; der Arbeitgeber muss sie möglich machen'],
        ['Ruhezeit', '**11 Stunden** ohne Unterbrechung (§ 5)', 'kürzer nur in engen Grenzen und mit Ausgleich; nach mehr als **12 Stunden Arbeit** sind 11 Stunden **zwingend** (§ 7 Abs. 9)'],
        ['Notfall (§ 14)', 'vorübergehende, unvorhersehbare Lagen', 'eine **Lücke im Dienstplan** ist kein Notfall']
      ], q: '§§ 3–5, 7, 14 ArbZG (gesetze-im-internet.de, Stand 23.12.2026)' },
      { t: 'Nacht-, Sonn- und Feiertagsarbeit', p: [
        'Rettungsdienste dürfen **sonn- und feiertags** arbeiten (§ 10 ArbZG)',
        'Mindestens **15 freie Sonntage** im Jahr; **Ersatzruhetag** für einen Sonntag innerhalb von **2 Wochen**, für einen Feiertag am Werktag innerhalb von **8 Wochen** (§ 11)',
        '**Nachtzeit** ist 23–6 Uhr; wer regelmäßig nachts arbeitet, darf sich arbeitsmedizinisch untersuchen lassen (§§ 2, 6)'
      ], q: '§§ 2, 6, 9–11 ArbZG (Stand 23.12.2026)' },
      { t: 'Arbeitsbereitschaft, Bereitschaftsdienst, Rufbereitschaft', tab: [['', 'Wo bist du?', 'Arbeitszeit?'],
        ['**Arbeitsbereitschaft**', 'am Arbeitsplatz, wach und sofort bereit', 'ja'],
        ['**Bereitschaftsdienst**', 'an einem vom Arbeitgeber bestimmten Ort, ausruhen erlaubt', 'ja, vollständig'],
        ['**Rufbereitschaft**', 'Ort frei wählbar, nur erreichbar', 'nein, nur der **Einsatz selbst** (anders, wenn die Vorgaben die Freizeit stark einschränken)']
      ], q: 'ArbZG; Abgrenzung nach der Rechtsprechung (EuGH, BAG): Grundlagenwissen' },
      { t: 'Arbeitsvertrag: Rechte und Pflichten', p: [
        '**Arbeitnehmer**: Arbeitsleistung persönlich, pünktlich und nach Weisung (§ 611a BGB); **Treue und Verschwiegenheit**, sorgfältiger Umgang mit Material',
        '**Arbeitgeber**: **Vergütung**; **Fürsorge**: Schutz von Leben und Gesundheit (§ 618 BGB), Urlaub, Gleichbehandlung',
        '**Maßregelungsverbot (§ 612a BGB)**: Wer zulässig seine Rechte nutzt, darf dafür nicht benachteiligt werden'
      ], q: '§§ 241, 611a, 612a, 618 BGB (Stand 23.12.2026)' },
      { t: 'Krankheit und Urlaub', p: [
        '**Unverzüglich** melden: krank und wie lange voraussichtlich. Die **Diagnose** geht den Arbeitgeber nichts an',
        'Länger als **3 Kalendertage**: spätestens am folgenden Arbeitstag **ärztlich feststellen** lassen; der Arbeitgeber darf es früher verlangen',
        'Gesetzlich Versicherte: Krankmeldung **elektronisch** an die Krankenkasse, der Arbeitgeber ruft sie ab',
        '**Entgeltfortzahlung 6 Wochen**, danach **Krankengeld** der Krankenkasse',
        'Mindesturlaub **24 Werktage** (bei einer 6-Tage-Woche); nachgewiesene Krankheitstage zählen nicht als Urlaub'
      ], q: '§§ 3, 5 EntgFG; § 109 SGB IV; § 44 SGB V; §§ 3, 9 BUrlG (Stand 23.12.2026)' },
      { t: 'Abmahnung und Kündigung', p: [
        '**Abmahnung**: Verhalten **genau beschreiben** (was, wann), **rügen** und zu richtigem Verhalten auffordern, **Kündigung androhen**. Sie gibt die Chance zur Änderung; **Gegendarstellung** zur Personalakte ist möglich',
        'Kündigung nur **schriftlich mit Unterschrift** (§ 623 BGB); Nachricht oder E-Mail ist unwirksam. **Betriebsrat vorher anhören** (§ 102 BetrVG)',
        '**Fristlos** nur bei **wichtigem Grund**, innerhalb von **2 Wochen** nach Kenntnis (§ 626 BGB)',
        '**Kündigungsschutzgesetz**: nach mehr als **6 Monaten** in Betrieben mit in der Regel mehr als **10** Beschäftigten; Gründe in Person, Verhalten oder Betrieb',
        '**Klage innerhalb von 3 Wochen** nach Zugang der schriftlichen Kündigung beim Arbeitsgericht – auch wenn sie offensichtlich unwirksam ist',
        'Fristen (§ 622 BGB): Probezeit **2 Wochen**; danach **4 Wochen** zum 15. oder Monatsende; für den Arbeitgeber länger, z. B. nach 2 Jahren **1 Monat**, nach 5 Jahren **2 Monate** zum Monatsende'
      ], q: '§§ 622, 623, 626 BGB; §§ 1, 4, 23 KSchG; §§ 83, 102 BetrVG (Stand 23.12.2026); Abmahnung: Rechtsprechung, Grundlagenwissen' },
      { t: 'Schaden am Arbeitsplatz: Arbeitnehmerhaftung', tab: [['Verschulden', 'Haftung gegenüber dem Arbeitgeber'],
        ['leichteste Fahrlässigkeit', '**keine**'],
        ['mittlere Fahrlässigkeit', '**anteilig**'],
        ['grobe Fahrlässigkeit, Vorsatz', 'in der Regel **voll**; z. B. kann Rückwärtsfahren ohne Einweiser grob fahrlässig sein'],
        ['Beweis', 'der **Arbeitgeber** muss das Verschulden beweisen (§ 619a BGB); es zählt der Einzelfall']
      ], q: '§§ 276, 619a BGB; Abstufung: Rechtsprechung des BAG; Notfallsanitäter Heute, PDF-S. 1360, 1377' },
      { t: 'Mutterschutz und Ausbildung', p: [
        'Schwangerschaft **mitteilen**, sobald bekannt (Soll-Vorschrift) – dann greift der Schutz',
        'Verboten: Arbeit von **20 bis 6 Uhr** (bis 22 Uhr nur mit Zustimmung und Genehmigung) und Tätigkeiten mit **unverantwortbarer Gefährdung**: Infektionen, regelmäßig mehr als **5 kg**, gelegentlich mehr als **10 kg** heben. RTW-Dienst ist damit in der Regel nicht möglich',
        'Reihenfolge: Arbeitsplatz **umgestalten → versetzen → Beschäftigungsverbot** (§ 13); das Einkommen bleibt (**Mutterschutzlohn**)',
        'Schutzfristen: **6 Wochen vor**, **8 Wochen nach** der Geburt. **Kündigungsverbot** bis mindestens **4 Monate** nach der Entbindung; Mitteilung noch 2 Wochen nach der Kündigung möglich',
        '**Ausbildung (NotSanG)**: schriftlicher Vertrag, Probezeit **4 Monate**, nur Aufgaben, die dem **Ausbildungszweck und -stand** entsprechen'
      ], q: '§§ 3, 5, 11, 13, 15, 17, 18 MuSchG; §§ 12, 13, 16 NotSanG (Stand 23.12.2026)' },
      { t: 'Betriebsrat', p: [
        '**Bestimmt mit** bei Beginn und Ende der Arbeitszeit, **Pausen**, Verteilung auf die Tage und vorübergehender **Verlängerung** (Überstunden) (§ 87 BetrVG)',
        '**Überwacht**, dass Gesetze, Tarifverträge und Vereinbarungen eingehalten werden; nimmt **Beschwerden** entgegen',
        'Muss **vor jeder Kündigung** gehört werden; unterschreibt die **Unfallanzeige** mit',
        'Öffentlicher Dienst: **Personalrat**; kirchliche Träger: **Mitarbeitervertretung**'
      ], q: '§§ 80, 85, 87, 102, 118 BetrVG; § 193 SGB VII (Stand 23.12.2026)' },
      { t: 'Arbeitsschutz: Wer macht was?', tab: [['Wer', 'Aufgabe'],
        ['**Arbeitgeber**', 'Gefährdungsbeurteilung, Schutzmaßnahmen, **Unterweisung** (bei Einstellung, Änderungen, regelmäßig, in der Arbeitszeit), Schutzausrüstung kostenlos, Vorsorge und Impfungen anbieten'],
        ['**Beschäftigte**', 'auf sich **und andere** achten, Schutzausrüstung richtig benutzen, Gefahren und Defekte **sofort melden**; nicht übermüdet fahren (Übernahmeverschulden)'],
        ['**Betriebsarzt**', 'berät den Arbeitgeber, Vorsorge, Impfungen'],
        ['**Fachkraft für Arbeitssicherheit**', 'berät den Arbeitgeber, hilft bei der Gefährdungsbeurteilung'],
        ['**Sicherheitsbeauftragter**', 'Kollege, der auf Mängel hinweist, ohne Weisungsrecht'],
        ['**Berufsgenossenschaft / Unfallkasse**', 'versichert, zahlt, erlässt und überwacht **Unfallverhütungsvorschriften**'],
        ['**Durchgangsarzt (D-Arzt)**', 'behandelt nach Arbeitsunfällen']
      ], q: '§§ 3–6, 12, 15, 16 ArbSchG; ASiG; §§ 15, 22 SGB VII (Stand 23.12.2026)' },
      { t: 'Gefährdungsbeurteilung und TOP-Prinzip', p: [
        '**Gefährdungsbeurteilung (§ 5 ArbSchG)**: Gefahren ermitteln, Maßnahmen festlegen, Wirkung prüfen, dokumentieren und anpassen – auch **psychische Belastung**',
        '**T**echnisch: Sicherheitskanülen, stichfeste Abwurfbehälter, elektrohydraulische Trage',
        '**O**rganisatorisch: Unterweisung, Dienstplan, Kanülen nie zurückstecken, Behälter rechtzeitig tauschen',
        '**P**ersönlich: Handschuhe, Sicherheitsschuhe, Impfung',
        'Die **Reihenfolge** gilt: Gefahr an der Quelle bekämpfen, persönliche Maßnahmen sind **nachrangig** (§ 4 ArbSchG)'
      ], q: '§§ 4–6 ArbSchG; § 11 BioStoffV (Stand 23.12.2026); TOP und Beispiele: Grundlagenwissen' },
      { t: 'Nadelstich und Biostoffe', p: [
        '**Vorbeugen (§ 11 BioStoffV)**: sichere Instrumente, soweit technisch möglich; Kanülen **nicht in die Kappe zurückstecken**; sofort in **stich- und bruchfeste Behälter** entsorgen',
        '**Nach dem Stich**: Blutung anregen, desinfizieren, Arbeit unterbrechen, melden, **sofort zum D-Arzt**; HIV-Vorbeugung (PEP) möglichst binnen **2 Stunden**, nach 72 Stunden nicht mehr',
        'Infektionsstatus des Patienten mit seiner **Einwilligung** klären, eigenen Hepatitis-B-Impfschutz prüfen, **Blutkontrollen** im Verlauf',
        'Immer **dokumentieren** – eine Infektion zeigt sich oft erst später'
      ], q: '§ 11 BioStoffV (Stand 23.12.2026); Themenfeld-10-Kompendium, PDF-S. 11' },
      { t: 'Arbeitsunfall, Wegeunfall, Berufskrankheit', p: [
        '**Arbeitsunfall (§ 8 SGB VII)**: zeitlich begrenztes Ereignis von außen, bei der versicherten Tätigkeit, mit Gesundheitsschaden. **Wegeunfall** auf dem direkten Weg zählt dazu; ein Regelverstoß schließt den Schutz nicht aus',
        '**Berufskrankheit (§ 9)**: Krankheit aus der amtlichen Liste durch die Tätigkeit, z. B. Infektionskrankheit im Gesundheitsdienst (auch nach einem einzelnen Nadelstich möglich)',
        'Versichert sind Beschäftigte und **Auszubildende**; Beiträge zahlt **allein der Arbeitgeber**; die Unfallversicherung zahlt Behandlung, Rehabilitation und Geldleistungen',
        '**Unfallanzeige** durch den Arbeitgeber bei **mehr als 3 Tagen** Arbeitsunfähigkeit, innerhalb von **3 Tagen** nach Kenntnis (§ 193); jeden Unfall ins Verbandbuch',
        '**Haftungsausschluss (§§ 104, 105)**: kein Schmerzensgeld von Arbeitgeber oder Kollegen, außer bei **Vorsatz** oder Wegeunfall; die Unfallversicherung kann bei Vorsatz und grober Fahrlässigkeit Rückgriff nehmen (§ 110)'
      ], q: '§§ 2, 7–9, 104, 105, 110, 150, 193 SGB VII (Stand 23.12.2026)' }
    ],
    merke: [
      '8 (10) Stunden Arbeit, 30 / 45 Minuten Pause, 11 Stunden Ruhezeit – mehr als 10 Stunden nur mit Tarifvertrag.',
      'Kündigung: schriftlich, Betriebsrat gehört, Klage binnen 3 Wochen.',
      'TOP: technisch vor organisatorisch vor persönlich.',
      'Unfallanzeige: mehr als 3 Tage arbeitsunfähig, binnen 3 Tagen.',
      'Kollegen haften bei Arbeitsunfällen für Personenschäden nur bei Vorsatz.'
    ],
    fallen: [
      'Rufbereitschaft und Bereitschaftsdienst verwechseln.',
      'Handschuhe für die wichtigste Schutzmaßnahme gegen Nadelstiche halten.',
      'Eine unwirksame Kündigung einfach ignorieren und die Drei-Wochen-Frist verpassen.',
      'Regeln aus dem Tarifvertrag für das Gesetz halten.'
    ],
    links: [['sz', 'arbeitsunfall']],
    quellen: ['ArbZG, ArbSchG, ASiG, BioStoffV, SGB VII, EntgFG, BUrlG, BGB, KSchG, BetrVG, MuSchG, NotSanG (Stand 23.12.2026)', 'Notfallsanitäter Heute (2020), Kap. 55 und 57', 'SAA/BPR 2025: keine Regelung']
  },
  {
    sub: 'tf10-qm', stand: '23.12.2026',
    kurz: 'Wie ein Rettungsdienst **besser** wird und wie du mit **Daten** richtig umgehst: Struktur-, Prozess- und Ergebnisqualität, **PDCA**, Audit, Checklisten, **CIRS**, Beschwerden, **Datenschutz** und das Einsatzprotokoll.',
    abschnitte: [
      { t: 'Qualität: Struktur, Prozess, Ergebnis', tab: [['', 'Frage', 'Beispiele', 'Kennzahlen'],
        ['**Strukturqualität**', 'Welche Voraussetzungen gibt es?', 'Personal, Ausbildung, Fahrzeuge, Geräte, Organisation', 'Fortbildungsstunden, Ausstattung'],
        ['**Prozessqualität**', 'Wie wird gearbeitet?', 'Fahrzeugcheck, Versorgung nach SAA/BPR, Übergabe', '**Eintreffzeit**, Prähospitalzeit, Blutzucker bei Bewusstseinsstörung, vollständige Protokolle'],
        ['**Ergebnisqualität**', 'Was kommt dabei heraus?', 'Zustand bei Übergabe, Überleben, Zufriedenheit', 'ROSC-Rate, Schmerzlinderung, Beschwerden']
      ], q: 'Prüfungswissen, PDF-S. 385–386; Notfallsanitäter Heute, PDF-S. 88 und 1331' },
      { t: 'PDCA-Zyklus', p: [
        '**Plan**: Problem, Ursache und Ziel festlegen, Maßnahme planen',
        '**Do**: umsetzen, schulen, zuerst im Kleinen testen',
        '**Check**: mit Zahlen prüfen, ob es wirkt',
        '**Act**: als Standard einführen oder nachbessern – dann beginnt der Kreis **von vorn**',
        'Auch **Deming-Kreis** genannt; Grundlage des kontinuierlichen Verbesserungsprozesses'
      ], q: 'Prüfungswissen, PDF-S. 389; Notfallsanitäter Heute, PDF-S. 1330–1331' },
      { t: 'QM-System, Zertifikat, Audit', p: [
        '**Nutzen**: einheitliche Abläufe, klare Zuständigkeiten, leichtere Einarbeitung, mehr Sicherheit, oft Voraussetzung bei **Ausschreibungen**. **Nachteil**: Zeit, Geld, Dokumentation',
        'Häufigste Norm: **DIN EN ISO 9001**; daneben z. B. KTQ. Zuständig vor Ort: **Qualitätsmanagementbeauftragte (QMB)**',
        '**Internes Audit**: eigene geschulte Mitarbeiter, findet Schwachstellen, bereitet vor, keine direkte Folge für das Zertifikat',
        '**Externes Audit**: unabhängige Zertifizierungsstelle (z. B. TÜV), prüft die Norm; Zertifikat wird **erteilt, bestätigt oder entzogen**',
        '**RettG NRW**: Träger sorgen für QM-Strukturen und werten Struktur, Prozess und Ergebnis aus (§ 7a Abs. 2); die **ÄLRD** leitet und überwacht das QM (§ 7 Abs. 3). Eine Norm schreibt das Gesetz nicht vor',
        'Dein Beitrag: Qualitätszirkel, Fehler melden, Standards einhalten, vollständig dokumentieren, fortbilden, neue Kollegen anleiten'
      ], q: 'Prüfungswissen, PDF-S. 382–388; §§ 7, 7a RettG NRW (Stand 23.12.2026)' },
      { t: 'Dokumente, Verfahrensanweisung, Checkliste', p: [
        '**Verfahrensanweisung (SOP)**: beschreibt einen Ablauf genau – wer, was, wann, wie. Beispiele: SAA/BPR, Desinfektion des RTW',
        '**Checkliste**: hilft beim Abarbeiten, damit nichts vergessen wird. Beispiel: Fahrzeugcheck',
        'Gute Checkliste: **kurz** (möglichst eine Seite), logische Reihenfolge, Felder für **Werte statt nur Haken**, Name und Datum',
        '**Dokumentenlenkung**: Nur die **gültige Fassung** ist im Umlauf; jedes Dokument hat Version, Datum, **Freigabe**; alte Fassungen sofort entfernen, Änderungen bekannt machen'
      ], q: 'Prüfungswissen, PDF-S. 394–398' },
      { t: 'Wie Fehler entstehen', p: [
        '**Schweizer-Käse-Modell**: Ein Schaden entsteht meist erst, wenn **mehrere Lücken** zusammentreffen',
        'Typische Lücken: Zeitdruck, fehlende Übergabe, Check nur abgehakt, unklare Regeln, niemand fragt nach',
        'Gegenmittel: Kurzcheck lebenswichtiger Geräte vor dem ersten Einsatz, strukturierte Schichtübergabe, Werte statt Haken, Vier-Augen-Prinzip, Rückmeldung ans Team'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 3–5; Prüfungswissen, PDF-S. 396–397' },
      { t: 'Fehlerkultur und CIRS', p: [
        '**Systemsicht** fragt „Warum konnte das passieren?“ statt „Wer war es?“. Angst führt dazu, dass Fehler verschwiegen werden und sich wiederholen',
        '**CIRS** (Critical Incident Reporting System): Meldesystem für **kritische Ereignisse und Beinahefehler**; **anonym**, freiwillig, ohne Patientendaten, **ohne Strafe** für die Meldung; Auswertung mit Rückmeldung',
        'Grenze: **Vorsatz und grobe Pflichtverletzung** haben weiter Folgen',
        'Nach einem Fehler: Patient versorgen, im **Protokoll** und bei der **Übergabe** nennen, Vorgesetzte informieren. Den Patienten auf **Nachfrage** oder zur **Abwehr von Gesundheitsgefahren** über einen Behandlungsfehler informieren (§ 630c Abs. 2 BGB)'
      ], q: 'Notfallsanitäter Heute, PDF-S. 186; Notfallsanitäter Retten, PDF-S. 242, 245; § 630c BGB (Stand 23.12.2026)' },
      { t: 'Beschwerden bearbeiten', p: [
        '**Ernst nehmen**, schnell bestätigen, einheitlich **erfassen**',
        'Sachverhalt klären: Team anhören, Protokoll ansehen, **nicht vorverurteilen**',
        '**Persönlich antworten** innerhalb einer festen Frist, wenn nötig entschuldigen',
        'An Angehörige nur mit **Einwilligung** des Patienten Auskunft geben (Schweigepflicht)',
        '**Auswerten** und Maßnahmen ableiten'
      ], q: 'Prüfungswissen, PDF-S. 397; § 203 StGB' },
      { t: 'Datenschutz: Grundsätze', p: [
        '**Gesundheitsdaten** sind besonders geschützt (**Art. 9 DSGVO**): Verarbeitung grundsätzlich verboten, erlaubt u. a. für **Behandlung** durch Personen mit Schweigepflicht; in NRW nach § 7a RettG für Einsatz, Versorgung, Abrechnung',
        '**Grundsätze (Art. 5)**: Rechtmäßigkeit und Transparenz · Zweckbindung · Datenminimierung · Richtigkeit · Speicherbegrenzung · Vertraulichkeit',
        '**Zugriff nur, wenn die Aufgabe es verlangt**: beteiligtes Team, weiterbehandelnde Klinik; **ÄLRD** zur Qualitätssicherung (§ 7a Abs. 7 RettG). Neugier ist ein Verstoß'
      ], q: 'Art. 4, 5, 9 DSGVO; § 22 BDSG; § 7a RettG NRW (Stand 23.12.2026)' },
      { t: 'Datenpanne', p: [
        'Verlust, Diebstahl oder fremder Zugriff: **sofort** Vorgesetzte und **Datenschutzbeauftragte** informieren, Gerät orten, sperren, löschen lassen',
        'Der Verantwortliche meldet an die **Aufsichtsbehörde** unverzüglich, möglichst binnen **72 Stunden** (Art. 33)',
        '**Betroffene** benachrichtigen, wenn voraussichtlich ein **hohes Risiko** besteht (Art. 34); alles dokumentieren',
        '**Vorbeugen**: Bildschirmsperre, persönliche Zugänge, Verschlüsselung, fester Platz im Fahrzeug, Aktenvernichter, Schulung'
      ], q: 'Art. 32–34 DSGVO (Stand 23.12.2026)' },
      { t: 'Rechte der Patienten an ihren Daten', p: [
        '**Einsicht und Kopie**: unverzüglich, erste Abschrift **kostenlos** (§ 630g BGB, Art. 15 DSGVO); Identität prüfen, über die zuständige Stelle des Trägers; Ablehnung nur ausnahmsweise mit Begründung',
        '**Berichtigung** falscher Angaben (Art. 16): als **Nachtrag** mit Zeitpunkt, der alte Inhalt bleibt erkennbar (§ 630f Abs. 1)',
        '**Löschung**: erst nach Ablauf der Aufbewahrung – **10 Jahre** nach Abschluss der Behandlung (§ 630f Abs. 3); diese Pflicht geht vor (Art. 17 Abs. 3)'
      ], q: '§§ 630f, 630g BGB; Art. 15–17 DSGVO (Stand 23.12.2026)' },
      { t: 'Das Einsatzprotokoll', p: [
        'Vier Aufgaben: **Weiterbehandlung** · **Beweis** · **Abrechnung** · **Qualitätssicherung**',
        'Sachlich, vollständig, lesbar, zeitnah; Befunde und Maßnahmen mit Uhrzeit, keine Wertungen',
        'Fehlt eine wichtige Maßnahme, wird **vermutet**, dass sie nicht erfolgt ist (§ 630h Abs. 3 BGB)'
      ], q: '§§ 630f, 630h BGB; § 7a RettG NRW (Stand 23.12.2026); Prüfungswissen, PDF-S. 392–393' }
    ],
    merke: [
      'Struktur = Voraussetzungen, Prozess = Ablauf, Ergebnis = Wirkung.',
      'PDCA: planen, tun, prüfen, handeln – und wieder von vorn.',
      'CIRS lebt davon, dass niemand für eine Meldung bestraft wird.',
      'Datenpanne sofort melden: 72 Stunden laufen ab Kenntnis.',
      'Patientendaten nur öffnen, wenn deine Aufgabe es verlangt.'
    ],
    fallen: [
      'Protokolle auf Wunsch des Patienten vor Ablauf von zehn Jahren löschen.',
      'Einen falschen Eintrag überschreiben statt als Nachtrag berichtigen.',
      'Internes und externes Audit verwechseln.',
      'Beim CIRS Patientendaten oder Namen von Kollegen angeben.'
    ],
    abw: [
      { gilt: 'Seit 2018 gelten die **DSGVO** und das neue **BDSG**.', lb: 'Datenschutz „im BDSG vom 14.8.2009“ (Prüfungswissen)' }
    ],
    links: [['sz', 'doku'], ['sz', 'beschwerde'], ['sz', 'medizinprodukte']],
    quellen: ['DSGVO, BDSG, BGB §§ 630c–h, RettG NRW §§ 7, 7a (Stand 23.12.2026)', 'Prüfungswissen Notfallsanitäter, Kap. 14', 'Notfallsanitäter Heute (2020), Kap. 9 und 55; Retten, Kap. 12', 'SAA/BPR 2025: keine Regelung zum QM-System']
  },
  {
    sub: 'tf10-wirt', stand: '23.12.2026',
    kurz: 'Was der Rettungsdienst **kostet**, wer ihn **bezahlt** und wie du **wirtschaftlich und umweltbewusst** arbeitest. **Neu seit 18.12.2026:** Die Notfallrettung ist eine **eigene Leistung der Krankenkassen** (§ 30 SGB V) – auch ohne Transport. Ältere Bücher beschreiben noch die alte Regelung.',
    abschnitte: [
      { t: 'Fixe und variable Kosten', p: [
        '**Fixe Kosten = Vorhaltekosten**: fallen immer an, egal wie viele Einsätze es gibt – **Personal**, Fahrzeug, Gebäude. Sie machen etwa **75–80 %** aus',
        '**Variable Kosten**: entstehen durch den einzelnen Einsatz – Kraftstoff, Verbrauchsmaterial, Medikamente (etwa 20–25 %)',
        '**Vorhaltung** heißt: bereit sein, auch wenn gerade kein Einsatz läuft',
        '**Personalbedarf**: Ein RTW rund um die Uhr braucht 8.760 Stunden × 2 Personen = 17.520 Stunden im Jahr. Eine Vollzeitkraft leistet nach Urlaub, Krankheit, Fortbildung und Feiertagen etwa 1.500–1.900 Stunden → rund **9 bis 12 Stellen**'
      ], q: 'Notfallsanitäter Heute, PDF-S. 1338–1339' },
      { t: 'Kosten eines Einsatzes berechnen', p: [
        '**Formel**: Vorhaltekosten im Jahr ÷ Zahl der Einsätze + variable Kosten je Einsatz',
        'Beispiel: 900.000 € ÷ 3.000 Einsätze = 300 €; + 100 € variabel = **400 € je Einsatz**',
        '**Anteil der Vorhaltung**: 300 € ÷ 400 € = 75 %',
        'Auf dem **Land** ist ein Einsatz teurer: Die Vorhaltekosten sind fast gleich, verteilen sich aber auf **weniger Einsätze**'
      ], q: 'Notfallsanitäter Heute, PDF-S. 1339; Zahlen erfunden' },
      { t: 'Wirtschaftlichkeit und ihre Grenzen', p: [
        '**Wirtschaftlichkeitsgebot (§ 12 SGB V)**: Leistungen müssen **ausreichend, zweckmäßig und wirtschaftlich** sein und dürfen das **Maß des Notwendigen nicht überschreiten** – bezahlt wird mit Beiträgen aller Versicherten',
        '**Effektivität**: Wird das Ziel erreicht? **Effizienz**: Verhältnis von Aufwand und Ergebnis',
        '**Grenze**: Sparen darf niemanden gefährden. Geringe Auslastung ist kein Beweis für Verschwendung',
        'Der Träger muss **bedarfsgerecht und flächendeckend** versorgen; ob eine Wache nötig ist, entscheidet der **Bedarfsplan** (Eintreffzeiten!)'
      ], q: '§ 12 SGB V; §§ 2a, 6, 12 RettG NRW (Stand 23.12.2026); Notfallsanitäter Heute, PDF-S. 1339' },
      { t: 'Notfallrettung als Kassenleistung', p: [
        '**§ 30 SGB V (seit 18.12.2026)**: Bei einem **rettungsdienstlichen Notfall** – Anhaltspunkte für unmittelbare Lebensgefahr oder ohne sofortige Versorgung drohende schwere Schäden – besteht Anspruch auf **medizinische Notfallrettung**',
        'Drei Teile: **Notfallmanagement** (Notruf, Vermittlung, telefonische Anleitung) · **notfallmedizinische Versorgung** (vor Ort und unterwegs, Notarzt auch telemedizinisch) · **Notfalltransport** in die nächste geeignete Einrichtung',
        '**Früher**: nur „Fahrkosten“ (§ 60), an den Transport geknüpft – ein Fehlanreiz. **Heute**: Versorgung vor Ort zählt **auch ohne Transport**',
        'Transportiert wird nach **medizinischem Bedarf und Patientenwille**, nie wegen der Abrechnung'
      ], q: '§§ 12, 30 SGB V; Gesetz zur Reform der Notfallversorgung, BGBl. 2026 I Nr. 383' },
      { t: 'Zuzahlung und Kostenträger', tab: [['Situation', 'Wer zahlt?'],
        ['Notfall, gesetzlich versichert', '**Krankenkasse**; Zuzahlung **15 €** (Versorgung und Transport zusammen nur einmal), eingezogen von der Kasse; Belastungsgrenze 2 % (chronisch Kranke 1 %) des Jahreseinkommens'],
        ['Arbeits-, Wege-, Schulunfall', '**gesetzliche Unfallversicherung** (Berufsgenossenschaft / Unfallkasse)'],
        ['Privat versichert', 'Patient bekommt die **Rechnung**, Versicherung erstattet'],
        ['Nicht versichert', 'grundsätzlich selbst'],
        ['**Krankenfahrt**', 'ohne Betreuung (Taxi, Mietwagen, eigenes Auto)'],
        ['**Krankentransport**', 'mit medizinisch-fachlicher Betreuung (KTW), kein Notfall; in der Regel ärztlich verordnet, teils genehmigungspflichtig'],
        ['Für die Abrechnung dokumentieren', 'Personalien, Kasse und Versichertennummer, **Unfallart**, Zeiten, Ziel, Befunde und Maßnahmen, Rettungsmittel']
      ], q: '§§ 30, 60–62 SGB V; §§ 2, 8 SGB VII; § 192 VVG (Stand 23.12.2026)' },
      { t: 'Wie die Vergütung entsteht', p: [
        '**Verbände der Krankenkassen** und die nach Landesrecht zuständigen **Leistungserbringer** schließen **Verträge** über die Entgelte (§ 133 SGB V)',
        'Grundlage: offengelegte **Kostenkalkulation** und Bedarfsplanung; nur Kosten der Notfallrettung, keine anderen öffentlichen Aufgaben',
        'Keine Einigung → **Schiedsstelle**',
        '**Übergang bis 1. Dezember 2027**: Abrechnung nach alter Regelung möglich. In NRW setzen die Träger bisher **Gebühren per Satzung** fest (§ 14 RettG NRW, Änderung im Landtag)'
      ], q: '§ 133 SGB V; § 14 RettG NRW (Stand 23.12.2026)' },
      { t: 'Vergabe und Bereichsausnahme', p: [
        'Der Träger überträgt die Durchführung durch **öffentlich-rechtlichen Vertrag**, in NRW höchstens **fünf Jahre**; danach wird neu entschieden (Leistungsfähigkeit, Eignung, Qualität, Kosten, Hilfe beim Massenanfall)',
        'Öffentliche Aufträge müssen normalerweise nach **Vergaberecht** ausgeschrieben werden',
        '**Bereichsausnahme (§ 107 Abs. 1 Nr. 4 GWB)**: gilt nicht für die Notfallrettung durch **gemeinnützige Organisationen**; reiner **Krankentransport** fällt nicht unter die Ausnahme. Fair und nachvollziehbar entscheiden muss der Träger trotzdem'
      ], q: '§ 13 RettG NRW; § 107 GWB (Stand 23.12.2026); Auslegung EuGH: Grundlagenwissen' },
      { t: 'Wirtschaftlich handeln im Alltag', p: [
        'Material erst **öffnen, wenn es gebraucht** wird',
        'Lager: **zuerst verbrauchen, was zuerst abläuft**; Mindest- und Höchstbestand; feste Zuständigkeit für die Verfallskontrolle; bald Ablaufendes weitergeben oder für Übungen nutzen',
        'Fahrzeug und Geräte pflegen, Mängel früh melden, schnell wieder einsatzbereit sein',
        '**Vollständig dokumentieren** – sonst kann nicht abgerechnet werden'
      ], q: 'Grundlagenwissen' },
      { t: 'Abfall: vermeiden, trennen, entsorgen', p: [
        '**Abfallhierarchie (§ 6 KrWG)**: 1. Vermeidung · 2. Vorbereitung zur Wiederverwendung · 3. Recycling · 4. sonstige Verwertung (z. B. Energie) · 5. Beseitigung',
        '**Spitze und scharfe Gegenstände** (AS 18 01 01): sofort in den stich- und bruchfesten Behälter',
        '**Verbände, Einwegkleidung** mit Blut (AS 18 01 04): dichter, reißfester Sack, nicht nachsortieren',
        '**Infektiöser Abfall** (AS 18 01 03*): gekennzeichneter, dicht verschlossener Spezialbehälter',
        '**Altarzneimittel** (AS 18 01 09) getrennt sammeln, nie in den Ausguss; BtM nach eigenen Regeln; Papier und Verpackung zu den Wertstoffen'
      ], q: '§ 6 KrWG; Abfallverzeichnis-Verordnung; § 11 BioStoffV (Stand 23.12.2026)' },
      { t: 'Nachhaltigkeit im Rettungsdienst', p: [
        'Drei Säulen: **ökologisch** (Umwelt), **ökonomisch** (dauerhaft gut wirtschaften), **sozial** (Menschen schützen, z. B. Dienstpläne, elektrische Trage)',
        '**Rangfolge**: Patienten- und Eigenschutz gehen vor – Hygiene und Umweltschutz schließen sich aber nicht aus: Mehrweg, wo Aufbereitung sicher ist; Desinfektionsmittel nach Plan; Handschuhe nur bei Indikation',
        '**Energie**: Motor im Stand aus, Stromanschluss in der Halle, vorausschauend fahren, Reifendruck, LED, Elektrofahrzeuge prüfen, unnötige Fahrten durch Telemedizin und gute Disposition vermeiden',
        '**Klimawandel**: mehr Hitzenotfälle, Unwetter und Hochwasser, Allergien und neue Infektionen, höhere Belastung in Schutzkleidung, Medikamente vor Hitze schützen'
      ], q: 'Grundlagenwissen' }
    ],
    merke: [
      'Etwa drei Viertel oder mehr der Kosten sind Vorhaltung – vor allem Personal.',
      'Kosten je Einsatz = Vorhaltekosten ÷ Einsätze + variable Kosten.',
      'Seit 18.12.2026: Notfallrettung ist eigene Kassenleistung, auch ohne Transport; Zuzahlung 15 €.',
      'Arbeits-, Wege- und Schulunfälle zahlt die Unfallversicherung – immer nachfragen und dokumentieren.',
      'Sparen ja, aber nie auf Kosten der Sicherheit.'
    ],
    fallen: [
      'Geringe Auslastung mit schlechter Wirtschaftlichkeit gleichsetzen.',
      'Glauben, ohne Transport gebe es kein Geld (alte Rechtslage).',
      'Kanülen in den Restmüll oder Müllsack werfen.',
      'Krankenfahrt und Krankentransport verwechseln.'
    ],
    abw: [
      { gilt: 'Seit 18.12.2026 ist die Notfallrettung **eigenständige Leistung** nach § 30 SGB V, Zuzahlung **15 €**.', lb: 'Rettungsdienst als „Fahrkosten“ nach § 60 SGB V, Zuzahlung höchstens 10 € (Notfallsanitäter Heute 2020)' }
    ],
    links: [['fall', 'hypo'], ['sz', 'verweigerung']],
    quellen: ['SGB V, SGB VII, KrWG, AVV, GWB, RettG NRW (Stand 23.12.2026)', 'Gesetz zur Reform der Notfallversorgung vom 14.12.2026 (BGBl. 2026 I Nr. 383)', 'Notfallsanitäter Heute (2020), Kap. 49 und 55']
  },
  {
    sub: 'tf10-gesund', stand: '23.12.2026',
    kurz: 'Wie das **Gesundheitssystem** aufgebaut ist, was die **Notfallreform** vom Dezember 2026 ändert und wie sich Rettungsdienste in **Bundesländern** und in **Europa** unterscheiden. Angaben zum Ausland: Lehrbuch, Stand 2020.',
    abschnitte: [
      { t: 'Sozialversicherung und Krankenversicherung', tab: [['', 'Gesetzlich (GKV)', 'Privat (PKV)'],
        ['Beitrag', 'nach **Einkommen**, Arbeitgeber zahlt mit (Solidarprinzip)', 'nach **Alter, Gesundheit, Tarif**'],
        ['Familie', 'unter Bedingungen **beitragsfrei** mitversichert', '**jede Person** zahlt eigenen Beitrag'],
        ['Abrechnung', '**Sachleistung**: Kasse zahlt direkt', '**Kostenerstattung**: Patient bekommt die Rechnung'],
        ['Fünf Zweige der Sozialversicherung', '**Kranken-, Unfall-, Renten-, Arbeitslosen-, Pflegeversicherung**', '–']
      ], q: '§§ 2, 3, 10, 13 SGB V; § 4 SGB I; § 192 VVG (Stand 23.12.2026); Notfallsanitäter Heute, Kap. 49.1.3' },
      { t: 'Grundprinzipien und Akteure', p: [
        '**Solidarität**: Beiträge nach Einkommen, Leistung nach Bedarf · **Sachleistung** · **Selbstverwaltung**: Kassen, Ärzte und Krankenhäuser regeln vieles selbst, der Staat setzt den Rahmen',
        '**Krankenkassen**: versichern, bezahlen, schließen Verträge',
        '**Kassenärztliche Vereinigung (KV)**: sichert die **ambulante** ärztliche Versorgung und den Bereitschaftsdienst **116 117**',
        '**Krankenhäuser**: **stationäre** Behandlung und Notaufnahme, nach dem Krankenhausplan des Landes',
        '**Gemeinsamer Bundesausschuss (G-BA)**: legt fest, welche Leistungen die Kassen bezahlen, und Regeln zur Qualität'
      ], q: '§§ 1–4, 75, 91, 92 SGB V (Stand 23.12.2026); Notfallsanitäter Heute, Kap. 49' },
      { t: 'Drei Modelle der Finanzierung', p: [
        '**Staatlicher Gesundheitsdienst**: aus **Steuern** – Großbritannien (NHS)',
        '**Sozialversicherungsmodell**: aus **Pflichtbeiträgen** – Deutschland',
        '**Privatversicherungsmodell**: freiwillige private Versicherungen',
        'Meist gibt es **Mischformen**, in Deutschland z. B. PKV und Steuerzuschüsse'
      ], q: 'Notfallsanitäter Heute, Kap. 49.1.1' },
      { t: '112, 116 117 und Integriertes Notfallzentrum', p: [
        '**112**: Lebensgefahr oder drohende schwere Schäden. **116 117**: ärztlicher Bereitschaftsdienst bei Beschwerden, die nicht bis zur nächsten Sprechstunde warten können, aber nicht lebensbedrohlich sind',
        'Mit dem Rettungswagen kommt man in der Klinik **nicht schneller** dran – es zählt die **Dringlichkeit**',
        '**Integriertes Notfallzentrum (INZ, § 123 SGB V)**: **Notaufnahme** + **Notdienstpraxis** der KV + **gemeinsame Ersteinschätzung**. Ziel: richtige Stelle, weniger Überlastung. Standorte werden bis Juni 2027 festgelegt',
        '**Gesundheitsleitsystem (§ 133a)**: Rettungsleitstelle und **Akutleitstelle** (116 117) vernetzen sich, fragen nach **abgestimmten Standards** ab und geben Hilfesuchende **direkt digital** weiter. Beide Nummern bleiben, Umsetzung schrittweise',
        'Will ein Patient in die Klinik, obwohl du keine Notwendigkeit siehst: nicht gegen seinen Willen zurücklassen (BPR), ggf. Telenotarzt; Warnzeichen erklären, dokumentieren'
      ], q: '§§ 30, 75, 123, 123a, 133a, 133c SGB V (Stand 23.12.2026); SAA/BPR 2025, PDF-S. 18' },
      { t: 'Was die Notfallreform für dich ändert', p: [
        '**Versorgung vor Ort** ist eine eigene Leistung, auch ohne Transport',
        '**Telemedizin** gehört zur notfallmedizinischen Versorgung',
        '**Digitale Notfalldokumentation** und Übergabe werden Pflicht, sobald die Technik bereitsteht',
        'Standardisierte Notrufabfrage spätestens ab **1. Dezember 2028**',
        'Ein **Fachgremium** erarbeitet bundesweite Empfehlungen, auch zu eigenständigen Maßnahmen nach §§ 2a und 4 NotSanG, Fortbildung und Qualität'
      ], q: '§§ 30, 133b, 133c SGB V; BGBl. 2026 I Nr. 383' },
      { t: 'Bund, Land, Kommune', tab: [['Ebene', 'Aufgabe'],
        ['**Bund**', 'Beruf und Ausbildung (NotSanG), Notfallrettung im SGB V, BtMG, StGB, ArbZG'],
        ['**Länder**', '**Rettungsdienstgesetz**: Organisation, Eintreffzeiten, Besetzung, Aufsicht'],
        ['**Kommunen**', 'Träger (NRW: Kreise und kreisfreie Städte; Bayern: Rettungszweckverbände), Bedarfsplan, Leitstelle'],
        ['**Krankenkassen**', 'bezahlen und verhandeln Entgelte'],
        ['**ÄLRD**', 'gibt SAA und Maßnahmen im Bereich frei – beim Wechsel neu einarbeiten und zertifizieren lassen'],
        ['Föderalismus', 'Vorteil: passt zur **Region**, Neues erproben. Nachteil: **unterschiedliche Versorgung**, Hürden beim Wechsel, Daten schwer vergleichbar']
      ], q: 'Art. 30, 70, 74 GG; NotSanG; RettG NRW (Stand 23.12.2026); Notfallsanitäter Heute, Kap. 49.2 und PDF-S. 1377' },
      { t: 'Rettungsdienste vergleichen', p: [
        'Merkmale: **Finanzierung** · **Ausbildung** · **Notarzt- oder Paramedic-System** · **Befugnisse** · Träger · Notruf und Eintreffzeiten',
        '**Notarztsystem** (Deutschland, Österreich, Frankreich): ärztliches Können vor Ort, aber teuer und knapp',
        '**Paramedic-System** (Großbritannien; Niederlande am Boden mit spezialisierten Pflegefachkräften): schnell und selbstständig, braucht lange Ausbildung und medizinische Aufsicht',
        '**Deutschland im Vergleich**: gute dreijährige Ausbildung, geschützte Bezeichnung, § 2a NotSanG – aber Befugnisse abhängig von Land und ÄLRD, kein Studium als Regel, weniger Selbstständigkeit',
        '**Einsatz über die Grenze**: vorher klären – Rechtsgrundlage, Führung, Sprache und Funk, Befugnisse und Medikamente (BtM), Zielkliniken, Kosten und Haftung'
      ], q: 'Notfallsanitäter Heute, Kap. 51 (Stand 2020); NotSanG; § 6 Abs. 4 RettG NRW' },
      { t: 'Nachbarländer im Überblick', tab: [['Land', 'Personal', 'Besonderheit'],
        ['**Niederlande**', 'spezialisierte **Pflegefachkraft** (Ambulanceverpleegkundige) und Fahrer, hauptberuflich', 'Notärzte **nur auf dem Hubschrauber**; Arbeit nach Protokollen'],
        ['**Österreich**', 'Rettungssanitäter 260 Stunden; **Notfallsanitäter 480–1.600 Stunden**, viele Ehrenamtliche', 'gleicher Name, **andere Qualifikation** als in Deutschland; Notarztsystem; Notruf 144; eine Reform der Ausbildung ist geplant'],
        ['**Schweiz**', '**diplomierte Rettungssanitäter**, 3 Jahre', 'Sache der **Kantone**; Finanzierung vor allem über Einsatzerlöse, Versicherung zahlt nur einen Teil; Notruf 144'],
        ['**Großbritannien**', '**Paramedics**, meist Bachelor, staatlich registriert', 'aus **Steuern** (NHS)'],
        ['**Deutschland**', 'Notfallsanitäter, 3 Jahre (**4.600 Stunden**), staatliche Prüfung', 'Notarztsystem mit Telenotarzt; Notruf 112 gilt in der ganzen EU']
      ], q: 'Notfallsanitäter Heute, PDF-S. 1231–1247 (Stand 2020); § 1 NotSan-APrV' },
      { t: 'Entwicklungen im Gesundheitswesen', p: [
        '**Mehr Einsätze** durch: ältere Bevölkerung, weniger Hausärzte, Unsicherheit über die richtige Nummer, mehr Alleinlebende, mehr Verlegungen',
        '**Entlastung**: standardisierte Notrufabfrage, 116 117, **Telenotarzt**, Gemeindenotfallsanitäter, Zusammenarbeit mit Pflege-, Palliativ- und Krisendiensten, Aufklärung der Bevölkerung',
        '**Telenotarzt**: ärztliche Hilfe in Minuten, Notarzt bleibt frei, mehr Sicherheit. Grenzen: **keine Handgriffe vor Ort**, abhängig von Netz und Befundübermittlung',
        '**Personalmangel**: Ursachen Schichtdienst, Belastung, wenig Aufstieg. Dagegen: gesunde Dienstpläne, technische Hilfen, Nachsorge, Ausbildungsplätze, Karrierewege',
        '**Mitreden**: Berufsverband, Gewerkschaft, Betriebsrat, Befragungen und Studien, Öffentlichkeitsarbeit – ohne Patientendaten'
      ], q: 'Notfallsanitäter Heute, Kap. 4, 5, 49; §§ 30, 133a–133c SGB V (Stand 23.12.2026); Grundlagenwissen' }
    ],
    merke: [
      'Fünf Zweige: Kranken-, Unfall-, Renten-, Arbeitslosen-, Pflegeversicherung.',
      '112 = Lebensgefahr, 116 117 = ärztlicher Bereitschaftsdienst.',
      'INZ = Notaufnahme + Notdienstpraxis + gemeinsame Ersteinschätzung.',
      'Beruf regelt der Bund, Rettungsdienst das Land.',
      'Gleicher Name heißt nicht gleiche Ausbildung (Österreich!).'
    ],
    fallen: [
      'Österreichische und deutsche Notfallsanitäter gleichsetzen.',
      'Glauben, mit dem RTW werde man in der Klinik früher behandelt.',
      'Kassenärztliche Vereinigung und Krankenkasse verwechseln.',
      'Angaben aus älteren Büchern zur Finanzierung übernehmen – sie stammen aus der Zeit vor der Notfallreform.'
    ],
    links: [['sz', 'verweigerung']],
    quellen: ['SGB V in der Fassung des Gesetzes zur Reform der Notfallversorgung (BGBl. 2026 I Nr. 383), SGB I, GG, NotSanG, RettG NRW (Stand 23.12.2026)', 'Notfallsanitäter Heute (2020), Kap. 4, 5, 49, 51', 'SAA/BPR 2025: BPR Behandlungsverweigerung']
  },
  {
    sub: 'tf10-beruf', stand: '23.12.2026',
    kurz: 'Dein Beruf: **Aufgaben** nach dem Notfallsanitätergesetz, **Zusammenarbeit** mit Ärzten und anderen Partnern, **Geschichte**, Kompetenzen, **lebenslanges Lernen**, Berufsverband und Gewerkschaft. Das Fachenglisch steht auf einer eigenen Seite.',
    abschnitte: [
      { t: 'Aufgaben nach dem Notfallsanitätergesetz', p: [
        '**Eigenverantwortlich (§ 4 Abs. 2 Nr. 1)** – du entscheidest selbst: Lage erfassen, Gefahren abwehren · Zustand beurteilen, Hilfe nachfordern · Erstversorgung, auch invasiv bei Lebensgefahr (mit § 2a) · Transportfähigkeit, **Zielklinik**, Überwachung · Übergabe, Dokumentation · Kommunikation · Hygiene, Qualität, Einsatzbereitschaft',
        '**Mitwirkung (Nr. 2)** – ein Arzt ordnet an oder die ÄLRD gibt vor, du führst **eigenständig** durch: Assistenz, ärztlich veranlasste Maßnahmen, **SAA**',
        '**Zusammenarbeit (Nr. 3)** mit anderen Berufsgruppen, vom Einzelfall bis zur Katastrophe'
      ], q: '§§ 2a, 4 NotSanG (Stand 23.12.2026)' },
      { t: 'Berufsbezeichnung und Erlaubnis', p: [
        '„Notfallsanitäterin / Notfallsanitäter“ ist **geschützt**: Nur mit staatlicher **Erlaubnis** (§ 1 NotSanG)',
        'Voraussetzungen (§ 2): **Ausbildung und staatliche Prüfung** · **Zuverlässigkeit** · **gesundheitliche Eignung** · nötige **Deutschkenntnisse**',
        'Fällt die Zuverlässigkeit weg, wird die Erlaubnis **widerrufen**'
      ], q: '§§ 1, 2 NotSanG (Stand 23.12.2026)' },
      { t: 'Geschichte des Berufs', tab: [['Zeit', 'Entwicklung'],
        ['früher', '**Transportsanitäter**: schnell in die Klinik, kaum Behandlung („load and go“)'],
        ['**1977**', '**Rettungssanitäter**, 520 Stunden'],
        ['**1989**', '**Rettungsassistentengesetz**: erster geregelter Beruf, zwei Jahre'],
        ['**2014**', '**Notfallsanitätergesetz**: drei Jahre, klares Ausbildungsziel'],
        ['**2021**', '**§ 2a NotSanG**: heilkundliche Maßnahmen eigenverantwortlich bei Lebensgefahr oder drohenden Folgeschäden']
      ], q: 'Notfallsanitäter Heute, PDF-S. 99–101; §§ 2a, 5 NotSanG' },
      { t: 'Zusammenarbeit im Einsatz', p: [
        '**Notarzt**: trägt die **Anordnungsverantwortung**, du die **Durchführungsverantwortung**. Erkennbar falsche Anordnung **nicht ausführen**: sofort klar ansprechen, Grund nennen, neue Anordnung wiederholen (Closed Loop), dokumentieren',
        '**Pflege**: kennt Alltag, Medikamente, üblichen Zustand · **Hausarzt**: Vorgeschichte, Behandlungsziele · **Feuerwehr**: Rettung, Tragehilfe, Türöffnung · **Polizei**: Sicherheit, Zwang · **Krisenintervention / Notfallseelsorge**: Angehörige',
        '**Feedback**: zeitnah, unter vier Augen, konkret, Ich-Botschaften, auch Gutes nennen, Vorschlag machen, zuhören'
      ], q: '§ 4 NotSanG; SAA/BPR 2025, PDF-S. 9 und 40–41; Notfallsanitäter Heute, Kap. 9 und 12' },
      { t: 'Beruf erklären und vertreten', p: [
        'Bei abwertenden Sätzen („nur die Fahrer“): **ruhig bleiben**, Angst erkennen, mit **Name und Beruf** vorstellen, kurz erklären (dreijährige Ausbildung), sagen, was gerade passiert, eine **Aufgabe geben**',
        'Die **Versorgung geht vor**, keine Diskussion am Patienten',
        'In der Öffentlichkeit sachlich bleiben und die **Schweigepflicht** beachten'
      ], q: '§ 5 NotSanG; Notfallsanitäter Heute, Kap. 5 und 9' },
      { t: 'Kompetenzen im Beruf', tab: [['Kompetenz', 'Bedeutung', 'Beispiel'],
        ['**Fachkompetenz**', 'Wissen und Können', 'Asthmaanfall behandeln'],
        ['**Methodenkompetenz**', 'planvoll vorgehen', 'ABCDE, SAMPLER anwenden'],
        ['**Sozialkompetenz**', 'Umgang mit anderen', 'Angehörige beruhigen, Teamarbeit'],
        ['**Personalkompetenz**', 'Umgang mit sich selbst', 'eigene Grenzen erkennen, Stress bewältigen']
      ], q: 'Notfallsanitäter Heute, Kap. 3.2; § 4 Abs. 1 NotSanG' },
      { t: 'Lebenslanges Lernen', p: [
        '**Warum?** Leitlinien, Medikamente, Geräte und Gesetze ändern sich; seltene Fertigkeiten verlernt man; Patientensicherheit und eigene Rechtssicherheit; **Pflicht**: in NRW mindestens **30 Stunden** im Jahr',
        '**Lernplan**: Stand ehrlich einschätzen → **konkretes, überprüfbares Ziel mit Termin** → passende Wege (SAA/BPR, Karten, Simulation, Kurs, Hospitation) → feste kleine Schritte → **Feedback einholen**, anpassen'
      ], q: '§ 5 RettG NRW (Stand 23.12.2026); NotSan-APrV Anlage 1, Nr. 9 c; Notfallsanitäter Heute, PDF-S. 76' },
      { t: 'Wissen prüfen: Erfahrung und Evidenz', p: [
        '**Evidenzbasiert** = beste Studien + eigene **Erfahrung** + **Wille des Patienten**. Erfahrung ist wertvoll, beruht aber auf Einzelfällen; den weiteren Verlauf sieht man oft nicht',
        'Im Dienst verbindlich: aktuelle **SAA/BPR**',
        '**Quelle prüfen**: Wer schreibt? Wie alt? Belege? Interessen (Werbung)? Passt es zu SAA/BPR und Leitlinien?'
      ], q: 'Notfallsanitäter Heute, Kap. 4.1; SAA/BPR 2025, PDF-S. 9' },
      { t: 'Weiterbildung und Karriere', p: [
        '**Möglichkeiten**: Praxisanleitung · Leitstelle · Wachleitung, Organisatorischer Leiter · Hygiene, Medizinprodukte, Qualitätsmanagement · Luftrettung, Intensivtransport, Gemeindenotfallsanitäter · Studium, Lehre',
        '**Beruf als Studium?** Dafür: eigene Forschung, Ansehen, Vergleichbarkeit mit anderen Ländern. Dagegen: Zugang ohne Hochschulreife, Personalmangel, weniger Praxis, Kosten'
      ], q: 'Notfallsanitäter Heute, Kap. 3; Grundlagenwissen' },
      { t: 'Berufsverband und Gewerkschaft', p: [
        '**Berufsverband** (DBRD, BVRD): vertritt den **Beruf** fachlich und politisch – Ausbildung, Befugnisse, Standards',
        '**Gewerkschaft** (ver.di, komba): vertritt **Arbeitnehmer** – Lohn, Arbeitszeit, **Tarifverträge**; nur sie darf zum **Streik** aufrufen',
        'Mitglied kann man in beiden sein'
      ], q: 'Notfallsanitäter Heute, PDF-S. 90–91; Art. 9 Abs. 3 GG' }
    ],
    merke: [
      'Eigenverantwortlich = du entscheidest; Mitwirkung = Arzt oder ÄLRD gibt vor, du führst eigenständig durch.',
      'Erkennbar falsche Anordnung nie einfach ausführen.',
      '1977 – 1989 – 2014 – 2021: Rettungssanitäter, Rettungsassistent, Notfallsanitäter, § 2a.',
      'Berufsverband für den Beruf, Gewerkschaft für Lohn und Arbeitszeit.'
    ],
    fallen: [
      'Mitwirkung mit bloßem Helfen verwechseln: Du bist für die Durchführung verantwortlich.',
      '„Das haben wir immer so gemacht“ als Beweis nehmen.',
      'Berufsverband und Gewerkschaft gleichsetzen.'
    ],
    links: [['sz', 'englisch'], ['sz', 'medizinprodukte']],
    quellen: ['NotSanG, RettG NRW (Stand 23.12.2026)', 'Notfallsanitäter Heute (2020), Kap. 3–5, 9, 12', 'SAA/BPR 2025: Verantwortung, Medikationssicherheit']
  },
  {
    sub: 'tf10-hyg', stand: '23.12.2026',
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
        ['Noroviren', 'fäkal-oral, Aerosol beim Erbrechen', 'Kittel, Handschuhe, MNS / FFP2, Brille; Mittel **begrenzt viruzid PLUS oder viruzid**'],
        ['Clostridioides difficile', 'fäkal-oral, **Sporen**', 'nach der Desinfektion Hände **zusätzlich waschen** – Sporen sind alkoholresistent'],
        ['Ebola / Marburg (VHF)', 'Blut, Körperflüssigkeiten', 'Rückzug auf Abstand, FFP3-Vollschutz, Leitstelle / Gesundheitsamt']
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 13–15 (Lehrbuch)' },
      { t: 'Desinfektion und IfSG', p: [
        '**Reinigung vor Desinfektion vor Sterilisation**; Sinner-Kreis: Chemie, Temperatur, Mechanik, Zeit',
        'Patientennahe Flächen nach **jedem** Einsatz wischdesinfizieren; bei Problemkeimen die volle Einwirkzeit abwarten',
        '**IfSG**: § 6 / § 7 Meldepflicht; **§ 8**: der RD ist befreit, wenn der Patient unverzüglich in eine ärztlich geleitete Einrichtung kommt – **bei Transportverweigerung greift die Meldepflicht**',
        '**§ 23 Abs. 5 und 6 IfSG**: Auch Rettungsdienste brauchen einen **Hygieneplan** und werden vom **Gesundheitsamt** überwacht. Verantwortlich ist die Leitung.'
      ], q: 'IfSG §§ 6–8, 23 (Stand 23.12.2026); Themenfeld-10-Kompendium, PDF-S. 14 (Lehrbuch)' },
      { t: 'Übertragungswege', tab: [['Weg', 'Was passiert', 'Beispiel', 'Was schützt'],
        ['Kontakt', 'Hände, Haut, Gegenstände', 'MRSA', 'Händedesinfektion, Handschuhe, Kittel'],
        ['Tröpfchen', 'große Tropfen beim Husten und Niesen, fliegen etwa 1–2 m', 'Meningokokken, Influenza', 'Maske, Abstand, Maske für den Patienten'],
        ['aerogen (Luft)', 'winzige Teilchen schweben lange im Raum', 'offene Lungentuberkulose, Masern, Windpocken', '**FFP2** für dich, Mund-Nasen-Schutz für den Patienten, lüften'],
        ['fäkal-oral', 'über Stuhl oder Erbrochenes an die Hände und in den Mund', 'Norovirus, C. difficile', 'Handschuhe, Kittel, passendes Desinfektionsmittel'],
        ['Blut', 'Nadelstich, Spritzer auf Schleimhaut', 'Hepatitis B und C, HIV', 'sichere Kanülen, Abwurfbehälter, Schutzbrille, Impfung (Hepatitis B)']
      ], q: 'TRBA 250 (Ausgabe 11/2025) Nr. 3 und 4; Beispiele: Notfallsanitäter – Retten Kap. 22' },
      { t: 'Masken: Wer trägt was?', p: [
        '**Mund-Nasen-Schutz (OP-Maske)** schützt vor allem **die anderen** vor deinen Tröpfchen. Er ist **kein Atemschutz**.',
        '**FFP2 / FFP3** schützen **dich**, weil sie die Luft filtern. Entscheidend ist der **dichte Sitz**; ein Bart macht die Maske undicht.',
        'Bei Masern, Windpocken, offener Tuberkulose und bei Maßnahmen mit viel Aerosol (z. B. Notfallintubation) mindestens **FFP2**. FFP3 bei besonders gefährlichen Erregern, z. B. multiresistenter Tuberkulose oder Verdacht auf Ebola.',
        'Der **Patient** trägt einen Mund-Nasen-Schutz, wenn er ihn verträgt. Nie eine Maske **mit Ausatemventil**: Die Ausatemluft käme ungefiltert heraus. Braucht er Sauerstoff oder hat Atemnot, geht das vor.',
        'Durchfeuchtete oder benutzte FFP-Masken entsorgen.'
      ], q: 'TRBA 250 (Ausgabe 11/2025) Nr. 4.2.10 und Anhang 4; BPR Basismaßnahmen, SAA/BPR 2025 S. 74; FFP3 bei multiresistenter Tuberkulose: Universitätsmedizin Rostock, Krankenhaushygiene' },
      { t: 'Schutzkleidung an- und ablegen', tab: [['Schritt', 'Anlegen', 'Ablegen'],
        ['1', 'Hände desinfizieren', '**Handschuhe** (außen am stärksten verschmutzt), Hände desinfizieren'],
        ['2', 'Schutzkittel', '**Schutzkittel** von innen nach außen rollen, Hände desinfizieren'],
        ['3', 'Maske, Sitz prüfen', '**Schutzbrille** an den Bügeln nach vorne, Hände desinfizieren'],
        ['4', 'Schutzbrille', '**Maske zuletzt**, an den Bändern, außerhalb des Bereichs'],
        ['5', 'Handschuhe über die Bündchen', 'noch einmal **Hände desinfizieren**']
      ], p: [
        'Beim Ablegen stecken sich Helfer am ehesten an. Deshalb: in Ruhe, zu zweit (**Buddy-Check**), Außenseiten nicht berühren.',
        'Warum desinfizieren trotz Handschuhen? Handschuhe können kleine Löcher haben, und beim Ausziehen berührt man leicht die Außenseite.'
      ], q: 'Universitätsmedizin Rostock, An- und Ablegen der PSA (09/2025); TRBA 250 (Ausgabe 11/2025) Nr. 4.2.8; bei anderen Schutzstufen gilt der Hygieneplan' },
      { t: 'Reinigen, desinfizieren, sterilisieren', tab: [['Risikostufe', 'Kontakt mit', 'Beispiel', 'Aufbereitung'],
        ['unkritisch', 'gesunder Haut', 'Blutdruckmanschette, SpO₂-Clip, Stethoskop', 'reinigen und desinfizieren'],
        ['semikritisch', 'Schleimhaut oder kranker Haut', 'Laryngoskopspatel', 'reinigen und desinfizieren, bevorzugt mit Hitze'],
        ['kritisch', 'Blut, innerem Gewebe, durchdringt die Haut', 'Schere, Pinzette, Klemme', 'reinigen, desinfizieren **und sterilisieren**']
      ], p: [
        '**Reinigen** entfernt sichtbaren Schmutz und einen Teil der Keime. **Desinfizieren** senkt die Keimzahl so weit, dass keine Ansteckung mehr droht. **Sterilisieren** tötet alle vermehrungsfähigen Keime, auch **Sporen**.',
        'Schmutz muss zuerst weg: Eiweiß und Blut machen das Desinfektionsmittel schwächer (Eiweißfehler).',
        'Einmalprodukte werden nicht aufbereitet, sondern entsorgt.',
        '**Kanülen:** sofort in den stich- und bruchfesten Behälter, nie in die Kappe zurückstecken, nie biegen. Box **rechtzeitig wechseln**, nie hineindrücken.',
        '**Sinner-Kreis:** Chemie, Temperatur, Mechanik, Zeit. Wird ein Faktor kleiner, muss ein anderer größer werden: kaltes Wasser → länger einwirken lassen oder kräftiger wischen.'
      ], q: 'Notfallsanitäter – Retten Kap. 22.2 und 22.3.7 (nach KRINKO/BfArM 2012); TRBA 250 (Ausgabe 11/2025) Nr. 4.2.5; Sinner-Kreis: Themenfeld-10-Kompendium, PDF-S. 14; Eiweißfehler: Grundlagenwissen' },
      { t: 'Haut und RTW desinfizieren', p: [
        '**Haut vor einer Punktion:** vollständig benetzen, mit sterilem Tupfer in eine Richtung wischen, Einwirkzeit abwarten (mindestens 30 Sekunden), danach nicht mehr tasten.',
        '**Nach jedem Einsatz**: alles abwischen, was Patient oder Team berührt haben – Trage, Griffe, Kabel, Monitor, Arbeitsfläche. Frische Wäsche. Sichtbares Blut oder Erbrochenes **sofort**.',
        'Ablauf: Schutzhandschuhe und Schürze an, **grobe Verschmutzung** mit getränktem Tuch aufnehmen und entsorgen, frische Handschuhe, dann alles **nass wischen**: von oben nach unten und von vorne nach hinten.',
        'Konzentration und Einwirkzeit stehen im **Hygieneplan**. Lösung mit kühlem Wasser ansetzen: **erst Wasser, dann Konzentrat**.',
        '**Wischen statt sprühen**: Sprühnebel reizt die Atemwege, erreicht nicht jede Stelle, und große Mengen Alkohol sind eine Brandgefahr. Sprühen nur auf kleine Flächen.',
        'Das Mittel muss zum Erreger passen: Norovirus **begrenzt viruzid PLUS oder viruzid**, C. difficile **sporizid**, Tuberkulose **tuberkulozid**.'
      ], q: 'Notfallsanitäter – Retten Kap. 22.3.6; RKI-Ratgeber Noroviren (29.11.2019); Wirkbereich sporizid: Merkblatt Desinfektionsmittel NLGA 2025' },
      { t: 'Infektionstransport: fünf Kategorien', tab: [['Kategorie', 'Patient', 'Beispiel', 'Maßnahmen'],
        ['A', 'kein Hinweis auf Infektion', 'Knochenbruch', 'Standardhygiene'],
        ['B', 'Infektion, die beim Transport nicht übertragen wird', 'HIV, Virushepatitis, geschlossene Tuberkulose', 'Standardhygiene'],
        ['C1', 'ansteckende Krankheit, auch als Verdacht', 'offene Lungentuberkulose, Meningokokken, Windpocken', 'Schutzkleidung nach Risiko, Fahrerraum getrennt, Klinik informieren'],
        ['C2', 'besonders gefährlicher Erreger, auch als Verdacht', 'Ebola, Pest, Lungenmilzbrand', 'Gesundheitsamt, Spezialfahrzeug, höchste Schutzstufe'],
        ['D', 'Patient ist selbst stark gefährdet', 'große Verbrennung, schwere Abwehrschwäche', 'frisch desinfizierter RTW, Kittel, Haube, Maske, Handschuhe: **Schutz des Patienten**']
      ], q: 'Notfallsanitäter – Retten Tab. 22.7 (nach AWMF S1 „Hygienemaßnahmen beim Patiententransport“, 2019)' },
      { t: 'Infektionstransport: vorher, während, nachher', p: [
        '**Vorher:** Erreger und Übertragungsweg erfragen, Team und Zielklinik informieren (**Zugang und Ansprechpartner absprechen**). Nicht benötigtes Material ausräumen oder in geschlossene Schränke. Zwischenfenster zu, Schutzkleidung an.',
        '**Beim Patienten:** Maßnahmen erklären, Hände desinfizieren lassen, Mund-Nasen-Schutz geben. Freundlich bleiben, niemanden bloßstellen.',
        '**Während:** Nur eine Person betreut den Patienten. Wer fährt, bleibt vorne getrennt und legt die Schutzkleidung **vor dem Fahren** ab. Wenige Flächen berühren, Verschmutzungen sofort entfernen. Lüftung nach Hygieneplan; vermeiden, dass Luft vom Patientenraum in den Fahrerraum strömt.',
        '**Nachher:** Schutzkleidung ablegen, Abfall nach Hygieneplan, alle Flächen wischen, Einwirkzeit abwarten, Wäsche getrennt. Erst dann wieder einsatzbereit melden, dokumentieren.',
        '**Stellt sich die Infektion erst später heraus:** Wache, Leitstelle und Betriebsarzt informieren, Kontakt dokumentieren, Vorbeugung (z. B. bei Meningokokken) klären, Fahrzeug desinfizieren.'
      ], q: 'Notfallsanitäter – Retten Kap. 22.4; TRBA 250 (Ausgabe 11/2025) Nr. 3.1.5 (Information der aufnehmenden Einrichtung)' },
      { t: 'Meldepflicht im Rettungsdienst (IfSG)', p: [
        '**§ 6:** Bestimmte Krankheiten werden mit **Namen** gemeldet, viele schon beim **Verdacht**, z. B. Masern, Meningokokken-Meningitis, Windpocken, Keuchhusten, hämorrhagisches Fieber. Bei behandlungsbedürftiger **Tuberkulose** Erkrankung und Tod.',
        '**Magen-Darm-Infektion:** meldepflichtig, wenn **zwei oder mehr** ähnliche Fälle wahrscheinlich zusammenhängen oder wenn jemand betroffen ist, der mit Lebensmitteln arbeitet.',
        '**Wer meldet (§ 8)?** Zuerst der **Arzt**, der die Krankheit feststellt. Auch Angehörige anderer Heilberufe, aber nur, wenn **kein Arzt** hinzugezogen wurde.',
        '**Rettungsdienst (§ 8 Abs. 2):** keine Meldepflicht, wenn der Patient **unverzüglich in eine ärztlich geleitete Einrichtung** gebracht wurde. Bleibt er zu Hause und kein Arzt ist beteiligt, musst **du** melden.',
        '**Wie (§ 9)?** Unverzüglich, spätestens nach **24 Stunden**, an das **Gesundheitsamt** am Aufenthaltsort. Fehlende Angaben dürfen die Meldung nicht verzögern.'
      ], q: 'IfSG §§ 6, 8, 9 (gesetze-im-internet.de, Stand 23.12.2026)' },
      { t: 'Verdacht auf hochansteckende Krankheit (z. B. Ebola)', p: [
        '**Daran denken bei:** Fieber **und** Aufenthalt in einem betroffenen Gebiet in den letzten **21 Tagen**, Kontakt zu Erkrankten oder Verstorbenen, später Blutungen, Erbrechen, Durchfall.',
        '**Sofort:** Abstand, möglichst nur **eine** Person beim Patienten, FFP3-Maske, Schutzbrille, Schutzanzug, doppelte Handschuhe. Hat man die Ausrüstung nicht: **zurückziehen**.',
        '**Melden:** Leitstelle, Notarzt, Gesundheitsamt. Es entscheidet mit dem **Kompetenzzentrum**, wie transportiert wird: Spezialfahrzeug, Sonderisolierstation.',
        '**Patient bleibt, wo er ist.** Kontaktpersonen namentlich aufschreiben, niemand geht weg oder kommt dazu. Nur das Nötigste tun, Nadeln möglichst vermeiden.',
        '**§ 30 IfSG:** Wer an übertragbarem hämorrhagischem Fieber oder Lungenpest erkrankt oder verdächtig ist, **muss** im Krankenhaus abgesondert werden. Das ordnet die Behörde an.',
        'Team und Fahrzeug bleiben **außer Dienst**, bis das Gesundheitsamt sie freigibt.'
      ], q: 'IfSG §§ 6, 30 (Stand 23.12.2026); BPR Basismaßnahmen S. 74; Notfallsanitäter – Retten Kap. 22.4; Inkubationszeit bis 21 Tage: Grundlagenwissen (RKI)' },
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
    sub: 'tf10-org', stand: '30.12.2026',
    kurz: 'Einsatztaktik beginnt **vor** dem Patienten: Gefahren nach **AAAA-C-EEEE**, Fahrzeugaufstellung, PSA (BPR Basismaßnahmen). Dann Lagerung, Rettungsmittel, Luftrettung und Rettungstechnik – und beim **MANV** der Wechsel von der Individual- zur Katastrophenmedizin mit Vorsichtung, Raumordnung und Gefahrgut-Kennzeichnung.',
    abschnitte: [
      { t: 'BPR Basismaßnahmen: Sicherheit zuerst', p: [
        'Gefahrenbeurteilung **dynamisch** (Anfahrt, 50 m auf Sicht, nach Aufstellung, im Einsatz); Wirkkette „Ursache – Wirkung – bedrohtes Objekt“',
        '**AAAA-C-EEEE**: Atemgifte, Ausbreitung, Atomare Gefahren, Angstreaktion – Chemische / biologische Stoffe – Explosion & Brand, Erkrankung / Verletzung, Elektrizität, Einsturz & Absturz',
        'Priorität: zuerst Gefahren, die die Gefahrenabwehr zunichtemachen (Verkehr, Maschinen, Brand, Explosion), dann die am meisten bedrohten Menschen; bei unkalkulierbarem Risiko **Rückzug** („kein Heldentod“)',
        'Aufstellung: außerhalb von Gefahrenbereich und Aufstellflächen (Drehleiter, RTH); bei nötiger Verkehrsabsicherung **erster RTW in Fahrtrichtung vor** der Einsatzstelle (der Verkehr trifft zuerst auf den RTW), sonst **dahinter** (sichere Abfahrt)',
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
      { t: 'Gefahren an der Einsatzstelle: Beispiele', tab: [['Gefahr', 'Woran du sie erkennst', 'Was du tust'],
        ['Verkehr', 'Kurve, Nebel, Dunkelheit', 'absichern, Warnkleidung, Polizei und Feuerwehr'],
        ['Atemgifte (z. B. CO)', 'Warnmelder, mehrere Personen mit denselben Beschwerden', 'sofort hinaus, Feuerwehr'],
        ['Elektrizität', 'gerissene Leitung, Trafo, Oberleitung', 'Abstand: unter 1.000 Volt **1 m**, darüber **5 m**. **Leitung am Boden oder Spannung unbekannt: 20 m.** Warten, bis Fachleute abgeschaltet haben'],
        ['Einsturz, Absturz', 'Risse, Schieflage, Kante, Baugrube', 'nicht betreten, Feuerwehr'],
        ['Brand, Explosion', 'Rauch, Gasgeruch, auslaufender Kraftstoff', 'Abstand, Zündquellen vermeiden, Feuerwehr'],
        ['Angstreaktion', 'Panik, Mensch will flüchten oder springen', 'ruhig ansprechen, Fluchtweg frei halten'],
        ['Gewalt', 'Streit, Alkohol, Waffe', 'Rückzug, Polizei; nie den Fluchtweg versperren']
      ], p: [
        'Gegen jede Gefahr gibt es drei Ansätze: **Ursache** bekämpfen (Motor aus), **Wirkung** unterbrechen (Schutzkleidung, absperren) oder das **bedrohte Objekt** entfernen (Patient herausholen). Geht nichts davon sicher: **Rückzug**.',
        '**Warum 20 Meter?** Die 5 m des BPR schützen vor einem Überschlag durch die Luft. Liegt eine Leitung am Boden, steht auch der **Boden** unter Strom (**Spannungstrichter**). Zwischen deinen Füßen entsteht dann eine **Schrittspannung**. Stehst du schon zu nah: mit **sehr kleinen Schritten** weggehen.'
      ], q: 'BPR Basismaßnahmen S. 73–74, BPR Stromunfall S. 159–160 (1 m / 5 m), SAA/BPR 2025; 20 m und Schrittspannung: DGUV Fachbereich Feuerwehren, „Elektrische Gefahren an der Einsatzstelle“ (Gefahrenbereich 20 m bei herabgefallenem Leiterseil), Brandwacht Bayern / Bayernwerk; Beispiele: Grundlagenwissen' },
      { t: 'Kohlenmonoxid: Gefahr ohne Geruch', p: [
        'CO ist **farblos und geruchlos**. Quellen: Gastherme, Holzkohlegrill in der Wohnung, Generator, Kamin, Brand.',
        '**Verdacht:** Kopfschmerz, Übelkeit, Schwindel bei **mehreren Personen** oder Tieren im selben Raum, im Freien wird es besser; CO-Warngerät am Rucksack schlägt an.',
        '**Handeln:** sofort alle hinaus, Fenster und Türen nur öffnen, wenn es ohne Zeitverlust geht; niemand geht wieder hinein. Feuerwehr nachfordern, sie misst und lüftet. Personen zählen.',
        'Ab welchem **Messwert** ihr euch zurückzieht, steht in eurer örtlichen Anweisung. Im Zweifel: hinaus.',
        '**SpO₂ täuscht:** Das normale Gerät hält CO-Hämoglobin für Sauerstoff-Hämoglobin und zeigt gute Werte.',
        '**Behandlung:** 15 l/min Sauerstoff **ohne Zielwert**, bei Bedarf CPAP. Bei Bewusstlosen, Schwangeren und Schwerkranken an eine Druckkammer denken, Zielklinik früh absprechen.'
      ], q: 'SAA Sauerstoff S. 68, SAA CPAP/NIV S. 28, BPR Intoxikation S. 141 (SAA/BPR 2025); Themenfeld-6-Kompendium, PDF-S. 16–18' },
      { t: 'Lage erkunden und melden', p: [
        '**Vier Blicke:** Frontalansicht – Beteiligte befragen – Zugänge prüfen – einmal rundherum.',
        '**Erste Rückmeldung sofort, auf Sicht:** Stimmt der Ort? Stimmt das Stichwort? Offensichtliche Gefahren? Bei vielen Verletzten das Wort **„MANV“** und eine geschätzte Zahl.',
        '**Zweite Rückmeldung nach der Erkundung:** Was ist passiert, wie viele (liegend / gehfähig), welche Gefahren, was fehlt (Rettungsmittel, Notarzt, Feuerwehr, Polizei), Anfahrt und Sammelplatz, wer führt und wie ist er erreichbar.',
        '**Beispiel:** „Bestätige Verkehrsunfall, zwei Pkw, drei Patienten, einer eingeklemmt. Kraftstoff läuft aus. Benötige zwei weitere RTW, Notarzt und Feuerwehr. Anfahrt nur von Süden.“',
        '**Führen ist ein Kreislauf:** Lage feststellen – planen – Auftrag geben – prüfen, dann von vorn.'
      ], q: 'Prüfungswissen Kap. 15 (vier Phasen der Lageerkundung); Notfallsanitäter – Retten Kap. 41.1.3; Inhalt der Lagemeldung: MAN-Richtlinie Bayern 2025, Anlage Ersteinschätzung (andere Länder ähnlich)' },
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
        ['EX (Kennzeichnung)', 'schwarz', 'tot – Feststellung nur durch den Arzt'],
        ['B (Kennzeichnung)', 'weiß', 'Betroffene: unverletzt, brauchen Betreuung']
      ], p: [
        'EX und B sind **keine Sichtungskategorien**, sondern Kennzeichnungen. In Lehrbüchern steht für Tote auch „SK V“.',
        '**Sichtung** ist ärztlich. Was der Rettungsdienst macht, heißt **Vorsichtung**. Sie vergibt nur **rot, gelb und grün**.'
      ], q: 'Themenfeld-10-Kompendium, PDF-S. 19–20 (Lehrbuch); Einteilung nach den Sichtungs-Konsensuskonferenzen des BBK (in: MAN-Richtlinie Bayern 2025, Anlage)' },
      { t: 'Vorsichtung mit PRIOR', tab: [['Frage', 'Antwort „ja“', 'Sofortmaßnahme'],
        ['lebensbedrohende Blutung?', '**rot**', 'Blutung stoppen, schnellstmöglich transportieren'],
        ['A: bewusstlos oder Atemweg (drohend) verlegt?', '**rot**', 'Atemweg frei machen, Seitenlage'],
        ['B: Atemstörung?', '**rot**', 'Atemweg frei machen'],
        ['C: Kreislaufstörung?', '**rot**', 'starke Blutung stoppen'],
        ['D: Bewusstseinsstörung?', '**rot**', '–'],
        ['E: starke Schmerzen am Körperstamm?', '**rot**', '–'],
        ['liegt oder kann nicht ohne Hilfe gehen?', '**gelb**', '–'],
        ['alles „nein“', '**grün**', 'zur Sammelstelle']
      ], p: [
        'Vor der ersten Frage: **Anschlag** oder **CBRN-Gefahr**? Dann erst nach der Rettung aus dem Gefahrenbereich durch Polizei oder Feuerwehr.',
        '**Zu zweit:** Eine Person liest vor und schreibt, die andere untersucht. Etwa eine Minute pro Patient, **zuerst die Liegenden**.',
        'Nur zwei Dinge werden behandelt: **Atemweg frei machen und starke Blutungen stoppen**. Kein Zugang, keine Infusion, keine Reanimation, solange zu wenige Helfer da sind.',
        'Jeder bekommt eine **Anhängekarte**. Ändert sich der Zustand, wird **neu gesichtet**. Welcher Algorithmus gilt (PRIOR, mSTaRT), legt dein Rettungsdienst fest.'
      ], q: 'PRIOR-Algorithmus der DGKM/BBK in: Notfallsanitäter – Retten Abb. 41.4 (am Bild geprüft) und Kap. 41.1.4' },
      { t: 'PRIOR: Woran du ein „Ja“ erkennst', tab: [['Schritt', 'Zeichen'],
        ['Blutung', 'lebensbedrohend, auch **innere Blutung**'],
        ['A', 'bewusstlos; Atemweg verlegt oder in Gefahr'],
        ['B', 'Atemstillstand, deutlich gestörte Atemfrequenz, lautes krankhaftes Atemgeräusch'],
        ['C', '**kein Radialispuls**, deutlich verzögerte Nagelbettfüllung, starke Blutung'],
        ['D', 'desorientiert bis somnolent, folgt einfachen Anweisungen nicht'],
        ['E', 'starke Schmerzen an **Thorax, Abdomen oder Becken**']
      ], p: [
        'PRIOR nennt **keine Zahlen**, zum Beispiel keine Grenze für die Atemfrequenz. Es zählt, was deutlich auffällt.',
        'Bei Kindern können zusätzlich auf Rot hinweisen: Zyanose (A), Nasenflügeln (B), Blässe (C), Lethargie (D), punktförmige Hauteinblutungen (E).',
        'Wer gehen kann, ist **nicht automatisch grün**: Starke Brustschmerzen oder Verwirrtheit werden vorher abgefragt und sind rot.'
      ], q: 'PRIOR-Indikatoren, BBK / DGKM' },
      { t: 'Raumordnung beim MANV', tab: [['Ort', 'Aufgabe'],
        ['Gefahrenbereich', 'nur Feuerwehr oder Polizei, sie holen die Verletzten heraus'],
        ['Patientenablage', 'erster Sammelplatz **außerhalb** der Gefahr: Vorsichtung und Sofortmaßnahmen'],
        ['Behandlungsplatz', 'Versorgung, bis der Transport möglich ist'],
        ['Rettungsmittelhalteplatz', 'Fahrzeuge warten auf ihren Transportauftrag, nahe am Ausgang des Behandlungsplatzes'],
        ['Bereitstellungsraum', 'Kräfte warten auf einen Einsatzauftrag'],
        ['Sammelraum', 'Leichtverletzte und Unverletzte werden betreut']
      ], p: [
        'Fahrzeuge so abstellen, dass An- und Abfahrt frei bleiben. **Besatzung bleibt beim Fahrzeug**, niemand fährt ohne Auftrag ab.'
      ], q: 'Notfallsanitäter – Retten Kap. 41.1.3' },
      { t: 'Besondere Einsatzlage: Amok, Terror, Messerangriff', tab: [['Bereich', 'Gefahr durch Täter', 'Wer darf hinein?', 'Was wird gemacht?'],
        ['unsicher (rot)', 'unmittelbar', '**nur Polizei**', 'Täter stoppen, Verletzte herausbringen, Tourniquet'],
        ['teilsicher (gelb)', 'nicht ausgeschlossen', 'Rettungsdienst nur **auf Weisung der Polizei** (manche Konzepte: gar nicht)', 'Blutung stoppen, Atemweg, Brustkorb entlasten, schnell hinaus'],
        ['sicher (grün)', 'keine', 'Rettungsdienst', 'weiter versorgen, transportieren']
      ], p: [
        '**Die Polizei führt**, nicht die Feuerwehr. Bist du zuerst da: nicht hineingehen, Abstand, auf die Polizei warten, Funk besetzt halten.',
        'Motto: **„Stop the bleeding and clear the scene“** – Blutung stoppen und schnell weg.',
        '**Kein Behandlungsplatz** und keine große Fahrzeugsammlung: Gefahr eines zweiten Anschlags. Fahrzeug in **Fluchtrichtung**, Rückzugsweg frei.',
        'Verletzte werden an einer **geschützten Patientenablage** von der Polizei übernommen. Auch Patienten können Täter sein: Auf Waffen achten, Polizei prüft.'
      ], q: 'Notfallsanitäter – Retten Kap. 41.2; Konzepte sind Ländersache' },
      { t: 'Gefahrgut und CBRN', p: [
        'Orange Warntafel: **oben Gefahrnummer (Kemler)**, unten **UN-Nummer**; verdoppelte Ziffer = erhöhte Gefahr (33 Benzin, 30 Diesel); **X = gefährliche Reaktion mit Wasser** (z. B. X423 / 1428 Natrium)',
        'Keine Tafel heißt nicht „kein Gefahrgut“ (Freigrenzen); leere Tafel = mehrere Stoffe',
        'ADR-Klassen 1–9 (1 Explosivstoffe, 2 Gase, 3 entzündbare Flüssigkeiten … 6.2 ansteckungsgefährlich, 7 radioaktiv, 8 ätzend)',
        '**GAMS** (FwDV 500): Gefahr erkennen – Absperren (Gefahrenbereich ≥ 50 m, Absperrbereich ≥ 100 m, mit dem **Wind im Rücken** nähern) – Menschenrettung (nur mit PSA) – Spezialkräfte',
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
      { gilt: 'BBK-Konsens: Es gibt **vier Sichtungskategorien (I–IV)**; Tote bekommen die Kennzeichnung **EX**, Unverletzte **B**.', lb: '„SK V“ (schwarz) für Tote' },
      { gilt: 'SAA Tourniquet: ca. **5–10 cm proximal**, gelenkfern, nicht über Kleidung.', lb: 'Tourniquet „5–7 cm proximal“' },
      { gilt: 'Die SAA Achsengerechte Immobilisation regelt die **Reposition von Frakturen**; die HWS-Regel ist S3 / Lehrbuch.', lb: 'HWS-Regel beim SHT als „SAA Achsengerechte Immobilisation“' },
      { gilt: 'BPR Polytrauma nennt **Sturz > 3 m, Ejektion, Fraktur langer Röhrenknochen**, nicht den Tod eines Insassen.', lb: 'Schockraum bei „Tod eines Insassen“' }
    ],
    links: [['sicht', ''], ['inv', 'tourniquet'], ['inv', 'becken'], ['inv', 'achse'], ['score', 'nexus'], ['algo', 'blutung'], ['algo', 'schock'], ['fall', 'trauma'], ['fall', 'spannungspneu'], ['fall', 'becken'], ['fall', 'wirbelsaeule'], ['fall', 'co'], ['fall', 'strom'], ['fall', 'venacava'], ['fall', 'hypothermie'], ['fall', 'alkylphosphat']],
    quellen: ['Themenfeld-10-Kompendium, PDF-S. 16–21', 'SAA/BPR 2025, PDF-S. 29–31, 73–74, 154']
  },
  {
    sub: 'tf10-komm', stand: '24.12.2026',
    kurz: 'Wie du mit Patienten, Angehörigen und Kollegen sprichst, entscheidet oft über den ganzen Einsatz. Hier lernst du **Gesprächstechniken**, den Umgang mit **Kindern, alten Menschen und Menschen mit Einschränkung**, die **Psychische Erste Hilfe** und das Verhalten bei **Sterben und Tod**. Die SAA/BPR regeln das nicht, die Quellen sind Lehrbücher.',
    abschnitte: [
      { t: 'Gut zuhören und klar sprechen', p: [
        '**Haltung nach Rogers:** sich einfühlen (**Empathie**), den Menschen annehmen (**Wertschätzung**), ehrlich bleiben (**Echtheit**).',
        '**Der erste Kontakt:** mit Namen und Funktion vorstellen, auf Augenhöhe gehen, Blickkontakt halten, langsam näher kommen, sagen, was du tust und warum.',
        '**Aktives Zuhören:** ausreden lassen, nicken, nachfragen, das Gehörte **mit eigenen Worten wiederholen** („Habe ich richtig verstanden, dass …?“), **Gefühle ansprechen** („Das macht Ihnen Angst.“).',
        '**Offene Fragen** lassen erzählen („Was ist passiert?“). **Geschlossene Fragen** passen bei Luftnot oder wenig Zeit („Haben Sie Schmerzen in der Brust?“). **Suggestivfragen** vermeiden („Sie haben doch keine Schmerzen?“).',
        '**Ich-Botschaft** statt Vorwurf: „Ich brauche kurz Ruhe, damit ich die Lunge abhören kann“ statt „Sie stören“.',
        'Vermeiden: Fachwörter, falsche Versprechen, Verharmlosen („Ist doch nicht so schlimm“).'
      ], q: 'Notfallsanitäter – Retten Kap. 11.6 und 12.4.1; Notfallsanitäter Heute Kap. 9' },
      { t: 'Vier Seiten einer Nachricht', tab: [['Seite', 'Frage dahinter', 'Beispiel: „Das hat ja ewig gedauert!“'],
        ['Sachinhalt', 'Worum geht es?', 'Ihr wart lange unterwegs.'],
        ['Selbstoffenbarung', 'Wie geht es dem Sprecher?', 'Ich hatte große Angst.'],
        ['Beziehung', 'Wie stehen wir zueinander?', 'Ihr habt mich im Stich gelassen.'],
        ['Appell', 'Was soll ich tun?', 'Helft jetzt schnell!']
      ], p: [
        'Modell von **Schulz von Thun**: Missverständnisse entstehen, wenn der Empfänger eine andere Seite hört, als der Sender meint. Unter Stress hören viele zuerst den Vorwurf.',
        '**Eisbergmodell:** Wichtiger als die Worte (**verbal**) sind Tonfall (**paraverbal**) und Körpersprache (**nonverbal**). Passen alle drei zusammen, ist die Botschaft **kongruent**. Bei Widerspruch glaubt man der Körpersprache.',
        '**Watzlawick:** „Man kann nicht nicht kommunizieren.“ Wer schweigend sein Protokoll schreibt, sagt damit auch etwas.'
      ], q: 'Prüfungswissen Kap. 16.2; Notfallsanitäter – Retten Kap. 11 (Prozentzahlen zum Eisberg weichen je nach Buch ab und sind umstritten)' },
      { t: 'Wut und Konflikt entschärfen', p: [
        'Hinter Wut steckt oft **Angst oder Hilflosigkeit**. Unter Stress wird das Blickfeld eng, und man hört nur noch Bruchstücke.',
        '**So sprichst du:** ruhig, langsam, kurze Sätze, klare Bitten. Keine Vorwürfe, keine Drohungen, keine Reizworte.',
        '**So stehst du:** Abstand, leicht seitlich, Hände offen und sichtbar, **Fluchtweg für beide frei**.',
        '**Gefühl benennen, dann eine Aufgabe geben:** „Sie machen sich große Sorgen. Können Sie mir bitte die Medikamente holen?“',
        '**Eine Person** spricht, die andere versorgt den Patienten.',
        'Wird es bedrohlich: **Rückzug und Polizei**.'
      ], q: 'Prüfungswissen Kap. 16.3; Notfallsanitäter – Retten Kap. 12.4.2; Stellung und Aufgabenteilung: Grundlagenwissen' },
      { t: 'Mit Kindern und Eltern sprechen', p: [
        '**Eine feste Bezugsperson** im Team spricht mit dem Kind. Auf Augenhöhe gehen, mit Vornamen vorstellen, Kuscheltier einbeziehen.',
        '**Ehrlich bleiben:** „Das piekst kurz.“ Nie „Das tut gar nicht weh“. Keine Babysprache.',
        '**Schmerzlose Untersuchungen zuerst.** Am Kuscheltier oder an der Mutter vormachen. Kleine Wahlmöglichkeiten geben: „Welcher Finger?“',
        '**Eltern bleiben dabei**, auch bei einer Reanimation, wenn sie die Versorgung nicht behindern. Eine Person kümmert sich um sie.',
        '**Magisches Denken:** Kleine Kinder beziehen alles auf sich und glauben leicht, sie seien **schuld** („Weil ich böse war“). Klar sagen: „Du bist nicht schuld.“',
        'Merkhilfe **KASPERLE**: Kontakt, Ablenkung, Situation erklären, Personen einbeziehen, Entscheidungen lassen, Ruhe, Lieblingstier, Ernst nehmen und ehrlich sein.'
      ], q: 'Notfallsanitäter – Retten Tab. 12.6; Notfallsanitäter Heute Kap. 9.3; Prüfungswissen Kap. 16.4.1' },
      { t: 'Alte Menschen und Demenz', p: [
        '**Nicht alle über einen Kamm scheren:** erst prüfen, ob jemand schlecht hört. Nicht pauschal schreien, nicht „wir“ oder Kindersprache benutzen.',
        'Mehr Zeit geben, **eine Frage nach der anderen**. Brille, Hörgerät, Zähne und Gehhilfe **mit in die Klinik** nehmen.',
        '**Demenz:** von vorn ansprechen, Blickkontakt, kurze Sätze, ruhige Stimme, Gesten. Wiederholte Fragen **geduldig** wieder beantworten.',
        '**Nicht korrigieren und nicht streiten.** Das Gefühl aufnehmen („Sie vermissen Ihren Mann“) und behutsam ablenken.',
        '**Schmerz erkennen**, wenn jemand ihn nicht sagen kann: Gesicht verziehen, Stöhnen, Abwehr bei Berührung, Schonhaltung, Unruhe.',
        'Vertraute Person mitnehmen, wenn möglich. Angehörige oder Pflegekräfte fragen: **Wie ist er sonst?**',
        'Neu verwirrt oder plötzlich anders? Das ist **keine Demenz**, sondern bis zum Beweis des Gegenteils ein **Delir** oder ein anderer Notfall.'
      ], q: 'Prüfungswissen Kap. 16.4.2; Notfallsanitäter – Retten Kap. 12.4.2; Notfallsanitäter Heute Kap. 9.3; Validierender Umgang: Grundlagenwissen' },
      { t: 'Hören, Sehen, andere Sprache', tab: [['Situation', 'Das hilft', 'Das schadet'],
        ['gehörlos', 'im Blickfeld bleiben, Gesicht zeigen, normal sprechen, **aufschreiben**, zeigen, Gebärdensprach-Dolmetscher', 'schreien, übertrieben artikulieren, mit Maske oder abgewandt sprechen'],
        ['schwerhörig', 'Hörgerät einsetzen, Lärm verringern, langsam und deutlich', 'mehrere sprechen gleichzeitig'],
        ['blind oder sehbehindert', 'ansprechen, **jede Berührung und jeden Schritt ankündigen**, Hilfe anbieten, Blindenhund und Langstock mitdenken', 'wortlos anfassen oder weggehen'],
        ['spricht wenig Deutsch', 'einfache, **richtige** Sätze, Gesten, Bildtafel, Übersetzer; **den Patienten anschauen**', '„Du müssen Krankenhaus“']
      ], p: [
        '**Angehörige als Übersetzer** sind im Notfall oft die einzige Möglichkeit. Vorsicht: Sie lassen Peinliches weg oder schonen den Patienten. **Kinder** möglichst nicht übersetzen lassen, und nie bei Gewalt oder intimen Fragen.',
        'Aufklärung und Einwilligung gelten genauso: Der Patient muss verstehen, was du vorhast.'
      ], q: 'Notfallsanitäter – Retten Kap. 12.4.2; Prüfungswissen Kap. 16.4.3–16.4.4; Kinder als Übersetzer: Grundlagenwissen' },
      { t: 'Psychische Erste Hilfe: vier Regeln', p: [
        '**1. Sage, dass du da bist, wer du bist und was geschieht.** „Ich bin Notfallsanitäterin, ich bleibe bei Ihnen.“',
        '**2. Schirme** den Menschen vor Zuschauern ab.',
        '**3. Suche vorsichtig Körperkontakt**, zum Beispiel an Hand oder Schulter. Bei Abwehr sofort lassen.',
        '**4. Sprich und höre zu.** Ruhig, ohne Vorwürfe. Schweigen ist erlaubt.',
        '**Schockphase:** Betroffene sind wie betäubt oder ganz ruhig. Das ist eine normale Schutzreaktion, keine Kälte. **Nicht allein lassen**, Grundbedürfnisse beachten (Wärme, Wasser), nächste Schritte sagen.',
        'Weiterführende Hilfe: **PSNV-B** (Kriseninterventionsteam, Notfallseelsorge) über die Leitstelle.'
      ], q: 'Basisregeln nach Lasogga und Gasch in: Notfallsanitäter Heute Kap. 9.3 und Prüfungstrainer Kap. 10; Krisenphasen: Prüfungswissen Tab. 16.5' },
      { t: 'Sterben, Tod und Angehörige', p: [
        '**Sterbephasen nach Kübler-Ross:** Nicht-wahrhaben-Wollen – Zorn – Verhandeln – Depression – Zustimmung. Sie laufen **nicht** immer in dieser Reihenfolge ab.',
        '**Sterbende begleiten:** nicht allein lassen, ruhige Umgebung, Hand halten, Schmerz und Atemnot lindern, Angehörige dazuholen. Das Gehör bleibt oft lange erhalten: **auf die Worte achten**.',
        '**Todesnachricht:** Aufgabe des **Notarztes**. Hinsetzen, Ruhe, klar sagen: „Ihr Mann ist gestorben.“ Keine Umschreibungen wie „eingeschlafen“. Pause lassen, Fragen beantworten.',
        '**Danach (natürlicher Tod):** Angehörige verabschieden lassen, Verstorbenen würdig lagern, Müll wegräumen. Material entfernen, wenn der Arzt es freigibt.',
        '**Ungeklärter oder nicht natürlicher Tod:** nichts verändern, Tuben und Zugänge **liegen lassen**, Polizei.',
        '**Niemanden allein zurücklassen:** Verwandte, Nachbarn oder PSNV-B holen.',
        '**Kinder:** ehrlich und einfach: „Papa ist tot. Sein Herz schlägt nicht mehr.“ Nicht „er schläft“: Das Kind bekommt sonst Angst vor dem Schlafen.'
      ], q: 'Notfallsanitäter Heute Kap. 45; Notfallsanitäter – Retten Kap. 25.6.2; Prüfungswissen Kap. 16; Wortwahl gegenüber Kindern: Grundlagenwissen' },
      { t: 'Beraten: Wenn es kein Notfall ist', p: [
        'Viele Einsätze haben **soziale oder seelische Ursachen**: Einsamkeit, Überforderung bei der Pflege, Sucht, Armut. Zuerst immer den **medizinischen Notfall ausschließen**.',
        '**So berätst du:** hinsetzen, zuhören, fragen, was die Person selbst als Problem sieht, **Möglichkeiten nennen**, nicht für sie entscheiden.',
        '**Anlaufstellen kennen:** ärztlicher Bereitschaftsdienst **116 117**, Hausarzt, Pflegeberatung der Pflegekasse, Sozialpsychiatrischer Dienst, Telefonseelsorge, Suchtberatung.',
        'Verdacht auf Verwahrlosung oder Gewalt: in der Klinik übergeben und dokumentieren, bei akuter Gefahr Polizei oder Ordnungsamt.',
        'Eigene Grenze: Ob jemand zu Hause bleiben kann, entscheidest du nicht nebenbei. Es gelten Aufklärung und Verweigerung nach **BPR**.'
      ], q: 'Prüfungswissen Kap. 16.7; Notfallsanitäter Heute Kap. 9.3.7; BPR Aufklärung S. 14–15 und Verweigerung S. 17–18; Anlaufstellen: Grundlagenwissen' },
      { t: 'Im Team sprechen: Ad-hoc-Teams und Speak-up', p: [
        'RTW, NEF und Hubschrauber bilden ein **Ad-hoc-Team**: Man kennt sich kaum. Darum am Anfang klären: **Wer führt? Wer macht was?**',
        '**Speak-up:** Jeder darf und muss Bedenken sagen, auch gegenüber dem Notarzt. Sachlich, knapp, mit Grund.',
        '**In Stufen steigern:** 1. Beobachtung nennen („Der Blutdruck ist 80.“) – 2. Sorge äußern („Ich habe Bedenken wegen der Dosis.“) – 3. **„Stopp, ich sehe eine Gefahr für den Patienten.“**',
        '**Wenn du führst:** Bedenken einladen („Übersehen wir etwas?“) und sich bedanken.',
        'Streit klärst du **nach dem Einsatz**, unter vier Augen, mit Ich-Botschaften.'
      ], q: 'Notfallsanitäter – Retten Kap. 9 und 12.2–12.3; Prüfungswissen Kap. 16.5; Stufenschema: Grundlagenwissen' }
    ],
    merke: [
      'Hinter Wut steckt oft Angst: erst das Gefühl ansprechen, dann eine Aufgabe geben.',
      'Kinder nie belügen – und klar sagen: „Du bist nicht schuld.“',
      'Vier Regeln der Psychischen Ersten Hilfe: da sein, abschirmen, Körperkontakt anbieten, sprechen und zuhören.',
      'Todesnachricht überbringt der Notarzt, mit dem Wort „gestorben“.',
      'Speak-up: Bedenken sagt jeder, unabhängig vom Rang.'
    ],
    fallen: [
      'Einen ruhigen Angehörigen für gefühllos halten – Betäubung ist eine normale Schockreaktion.',
      'Bei jedem alten Menschen laut werden – erst prüfen, ob er schlecht hört.',
      'Mit dem Übersetzer sprechen statt mit dem Patienten.',
      'Nach einem unklaren Todesfall Tubus und Zugänge entfernen – alles bleibt liegen, bis die Polizei freigibt.'
    ],
    links: [['sz', 'psych'], ['sz', 'beschwerde'], ['sz', 'verweigerung']],
    quellen: ['Prüfungswissen Kap. 16, PDF-S. 422–445', 'Notfallsanitäter – Retten Kap. 11–12, PDF-S. 215–251, und Kap. 25.6.2, PDF-S. 691', 'Notfallsanitäter Heute Kap. 9, PDF-S. 177–214, und Kap. 45, PDF-S. 1107–1132', 'BPR Aufklärung und Verweigerung, SAA/BPR 2025 S. 14–18']
  },
  {
    sub: 'tf10-funk', stand: '23.12.2026',
    kurz: 'Funk verbindet dich mit der **Leitstelle** und mit anderen Einheiten. Du musst die **Statusmeldungen** kennen, ein **Gespräch** richtig führen, einen **Notruf** absetzen können und wissen, was am Funk **geheim** bleibt.',
    abschnitte: [
      { t: 'Digitalfunk: Das musst du wissen', p: [
        '**BOS** = Behörden und Organisationen mit Sicherheitsaufgaben: Polizei, Feuerwehr, Technisches Hilfswerk und der Rettungsdienst, wenn er **im öffentlichen Auftrag** fährt. Nur sie dürfen den BOS-Funk nutzen.',
        '**TMO (Netzbetrieb):** Das Gerät ist über eine Basisstation mit dem Netz verbunden. Reichweite bundesweit, Standard für das Gespräch mit der Leitstelle.',
        '**DMO (Direktbetrieb):** Gerät spricht direkt mit Gerät, **ohne Netz**. Für die Einsatzstelle, in Tiefgaragen oder Funklöchern. Reichweite nur kurz, die Leitstelle hört nicht mit.',
        '**Rufgruppe:** Nur wer in derselben Gruppe ist, hört mit. Bei großen Einsätzen bekommt der Rettungsdienst eine eigene Gruppe.',
        '**Vorteile gegenüber Analogfunk:** verschlüsselt, bessere Sprachqualität, eigene Notruftaste, Ortung und Datenübertragung möglich.',
        'Schlechter Empfang? **Standort wechseln**, oft genügen wenige Meter.'
      ], q: 'Notfallsanitäter – Retten Kap. 15.1–15.2; Notfallsanitäter Heute Kap. 54.1' },
      { t: 'Statusmeldungen', tab: [['Status', 'Bedeutung', 'Wann drückst du?'],
        ['1', 'einsatzbereit über Funk', 'frei, unterwegs'],
        ['2', 'einsatzbereit auf der Wache', 'zurück auf der Wache'],
        ['3', 'Einsatz übernommen', 'beim Ausrücken'],
        ['4', 'am Einsatzort', 'beim Ankommen'],
        ['5', 'Sprechwunsch', 'du willst mit der Leitstelle sprechen'],
        ['6', 'nicht einsatzbereit', 'defekt, Desinfektion, außer Dienst'],
        ['7', 'einsatzgebunden', 'Patient ist im Fahrzeug, Abfahrt zur Klinik'],
        ['8', 'bedingt verfügbar', 'am Zielort, z. B. Klinik'],
        ['9', 'örtlich festgelegt', 'je nach Leitstelle, z. B. Quittung, Anmeldung'],
        ['0', '**dringender** Sprechwunsch (Analogfunk: Notruf)', 'es eilt, z. B. Notarzt sofort']
      ], p: [
        'Ein Tastendruck ersetzt ein Gespräch und hält den Funk frei. Die Leitstelle sieht Fahrzeug und Uhrzeit, die Zeiten stehen später im **Einsatzprotokoll**.',
        '**Status 9** und Einzelheiten sind **nicht überall gleich**. Es gilt die Liste deiner Leitstelle.'
      ], q: 'Notfallsanitäter – Retten Tab. 15.5; Notfallsanitäter Heute Kap. 54.1.5; Einsatzprotokoll: Grundlagenwissen' },
      { t: 'Ein Funkgespräch führen', p: [
        '**Erst denken, dann drücken, dann sprechen.** Taste drücken und etwa eine Sekunde warten, sonst fehlt der Anfang.',
        '**Ablauf:** Anruf – Antwort – Nachricht – Bestätigung – Ende.',
        '„**Leitstelle Musterstadt von** Rotkreuz Musterstadt 1/83/2, **kommen**.“ – „**Hier** Leitstelle Musterstadt, **kommen**.“ – „Benötigen Notarzt, Patient bewusstlos, **kommen**.“ – „**Verstanden**, Notarzt ist alarmiert, **kommen**.“ – „**Verstanden, Ende**.“',
        'Zuerst wird der **Gerufene** genannt, dann „von“ und der eigene Rufname. Fragen beginnen mit dem Wort **„Frage“**.',
        '**Durchsage** an mehrere: „Hier … an alle …“, Nachricht, „ich wiederhole“, Nachricht.',
        'Kurz, sachlich, in „Sie“-Form. **Keine Namen von Patienten**, wenn es nicht unbedingt nötig ist.'
      ], q: 'Notfallsanitäter – Retten Kap. 15.3 (nach DV 810); Notfallsanitäter Heute Kap. 54.1.3' },
      { t: 'Buchstabieren und Zahlen', p: [
        'Schwierige Namen und Straßen werden **buchstabiert**: A Anton, B Berta, C Cäsar, D Dora, E Emil, F Friedrich, G Gustav, H Heinrich, I Ida, J Julius, K Kaufmann, L Ludwig, M Martha, N Nordpol, O Otto, P Paula, Q Quelle, R Richard, S Samuel (auch Siegfried), T Theodor, U Ulrich, V Viktor, W Wilhelm, X Xanthippe, Y Ypsilon, Z Zacharias.',
        'Für Büro und Telefon gibt es seit 2022 eine neue Tafel mit **Städtenamen** (DIN 5009: Aachen, Berlin, Chemnitz …). Beide werden verstanden. Welche ihr am Funk nutzt, legt deine Leitstelle fest.',
        'Die Zahl 2 heißt **„zwo“**, damit sie nicht mit „drei“ verwechselt wird. Wichtige Zahlen einzeln sprechen: „eins-fünf“ statt „fünfzehn“.',
        'Zahlen und Medikamente lässt du dir **wiederholen**.'
      ], q: 'Notfallsanitäter – Retten Tab. 15.3 und 15.4; Notfallsanitäter Heute Tab. 54.1; Zahlen einzeln, Wiederholung: Grundlagenwissen' },
      { t: 'Notruf über Funk', p: [
        'Nur bei **Gefahr für Leib oder Leben der Einsatzkräfte**. Für einen kritischen Patienten nimmst du den dringenden Sprechwunsch.',
        '**Digitalfunk:** **Notruftaste** drücken. Laufende Gespräche werden unterbrochen, das Mikrofon ist eine Zeit lang offen, alle sehen, wer ruft.',
        '**Gesprochen:** „**Mayday, mayday, mayday, hier** Rotkreuz Musterstadt 1/83/2, Hauptstraße 5, werden mit Messer bedroht, **mayday, kommen**.“',
        'Danach: in Sicherheit bringen, Fahrzeug verriegeln, Polizei abwarten. Versehentlich ausgelöst? Sofort bei der Leitstelle **aufklären**.'
      ], q: 'Notfallsanitäter – Retten Kap. 15.3.3 (nach FwDV 7); Verhalten danach: Grundlagenwissen' },
      { t: 'Funk und Verschwiegenheit', p: [
        'Was am Funk gesagt wird, ist **nicht öffentlich**. Fremde dürfen BOS-Funk weder abhören noch weitererzählen (**§ 5 TDDDG**).',
        'Wer ein Funkgespräch unbefugt **aufnimmt** oder die Aufnahme weitergibt, macht sich strafbar (**§ 201 StGB**). Das gilt auch für ein Video von der Einsatzfahrt, auf dem der Funk zu hören ist.',
        'Für Patientendaten gilt zusätzlich die **Schweigepflicht** (§ 203 StGB). Am Funk nur sagen, was die Leitstelle wirklich braucht.',
        'Handfunkgerät nie unbeaufsichtigt lassen, leise stellen, wenn Angehörige danebenstehen. Verlust **sofort melden**, damit das Gerät gesperrt wird.'
      ], q: '§ 5 TDDDG, §§ 201, 203 StGB (gesetze-im-internet.de, Stand 23.12.2026); Notfallsanitäter – Retten Kap. 15.1.3; Umgang mit dem Gerät: Grundlagenwissen' },
      { t: 'Klinik anmelden (ZOABCDE)', tab: [['Buchstabe', 'Inhalt'],
        ['Z', 'Zeiten: wann gemeldet, **wann Ankunft**'],
        ['O', 'Opening: Alter, Geschlecht, was ist passiert, **Verdachtsdiagnose**, seit wann, Dringlichkeit'],
        ['A', 'Atemweg: frei, gefährdet, gesichert'],
        ['B', 'Atmung: Sauerstoff, CPAP, beatmet'],
        ['C', 'Kreislauf: stabil oder instabil, Blutung, Reanimation'],
        ['D', 'Neurologie: wach, erweckbar, bewusstlos, BE-FAST'],
        ['E', 'Extras: Verletzungen, **Gerinnungshemmer**, Infektion, Schwangerschaft']
      ], p: [
        'Beispiel: „Ankunft in 15 Minuten. Mann, 64, Verdacht auf STEMI seit einer Stunde, sofort Herzkatheter. A frei, B 3 Liter Sauerstoff, C stabil 130/80, D wach, E nimmt Apixaban.“'
      ], q: 'Handreichung Patientenanmeldung, SAA/BPR 2025 S. 82' }
    ],
    merke: [
      'Denken – drücken – warten – sprechen.',
      'TMO mit Netz zur Leitstelle, DMO direkt an der Einsatzstelle.',
      'Status 5 = Sprechwunsch, Status 0 = dringender Sprechwunsch.',
      'Notruftaste nur, wenn das Team selbst in Gefahr ist.',
      'Status 9 ist überall anders: Liste der eigenen Leitstelle lernen.'
    ],
    fallen: [
      'Die Notruftaste für einen kritischen Patienten drücken – dafür ist Status 0 da. Der Notruf gilt der Gefahr für die Einsatzkräfte.',
      'Beim Anruf zuerst den eigenen Namen nennen – zuerst kommt der Gerufene, dann „von“ und der eigene Rufname.',
      'Im Keller auf DMO umschalten und die Leitstelle rufen – im Direktbetrieb hört sie dich nicht.'
    ],
    links: [['algo', 'schock']],
    quellen: ['Notfallsanitäter – Retten Kap. 15, PDF-S. 279–287', 'Notfallsanitäter Heute Kap. 54, PDF-S. 1307–1326', 'SAA/BPR 2025 S. 82', '§ 5 TDDDG, §§ 201, 203 StGB (Stand 23.12.2026)']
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
  ['tf10-recht', 'Wie läuft eine Closed-Loop-Anweisung richtig ab?', ['Auftrag mit Namen → Empfänger nickt → Ausführung', 'Auftrag in den Raum → wer frei ist, antwortet → Ausführung', 'Auftrag mit Namen → Ausführung → Empfänger berichtet', 'Auftrag mit Namen → Empfänger wiederholt → Sender bestätigt'], [3], 'Bei Medikamenten wiederholt der Empfänger Wirkstoff, Konzentration und Dosis (Read-Back), der Sender bestätigt oder korrigiert. Erst danach wird ausgeführt und zurückgemeldet. Rufen in den Raum: Niemand fühlt sich zuständig.', 'TF10'],
  ['tf10-recht', 'Welche Aussagen zum 10-for-10 stimmen?', ['Auch Auszubildende dürfen es einfordern', 'Es ist die Nachbesprechung direkt nach dem Einsatz', 'Thoraxkompressionen laufen dabei weiter', 'Nur der Teamleiter spricht, die anderen hören zu'], [0, 2], 'Etwa 10 Sekunden innehalten, um die nächsten 10 Minuten zu planen: Fakten abgleichen, Plan A / B, Aufgaben verteilen, später neu bewerten.', 'TF10'],
  ['tf10-recht', 'Wofür steht FORDEC?', ['Facts, Options, Risks, Decision, Execution, Check', 'Facts, Orders, Resources, Decision, Evaluation, Check', 'Findings, Options, Risks, Diagnosis, Execution, Control', 'Facts, Options, Risks, Discussion, Evaluation, Closure'], [0], 'Fakten – Möglichkeiten – Risiken – Entscheidung – Ausführung – Überprüfung. Hilft bei schwierigen Entscheidungen im Team.', 'TF10'],
  ['tf10-recht', 'Was beschreibt das Schweizer-Käse-Modell nach Reason?', ['ein Schaden entsteht, wenn mehrere Sicherheitslücken übereinanderliegen', 'latente Systemfehler spielen mit aktiven Fehlern zusammen', 'Fehler haben fast immer eine einzige Ursache', 'nur Technik verursacht Fehler'], [0, 1], 'Daraus folgt: Fehler im System suchen, nicht nur bei Einzelnen.', 'TF10'],
  ['tf10-recht', 'Welche Elemente der Medikationssicherheit nennt die SAA für jede Medikamentengabe?', ['4-Augen-Prinzip bei Vorbereitung und Gabe', 'Spritzen mit DIVI-ISO-Aufkleber kennzeichnen', 'Anordnung vor der Gabe unterschreiben lassen', 'vor jeder Gabe den Telenotarzt anrufen'], [0, 1], 'Dazu die 6-R-Regel (Patient, Medikament, Dosierung, Zeitpunkt, Konzentration, Applikationsart) und gesicherte Kommunikation: Wer ausführt, wiederholt die Anordnung mündlich.', 'SAA/BPR 2025, PDF-S. 40–41'],
  ['tf10-recht', 'Wer soll nach BPR Aufklärung den Patienten aufklären?', ['der höchstqualifizierte Anwesende, der die Maßnahme beherrscht', 'immer der Fahrer', 'der jüngste Kollege zur Übung', 'nur ein Arzt'], [0], 'Er nennt auch seine Qualifikation und erklärt Nutzen, Risiken, Alternativen und Nachteile einer Ablehnung.', 'SAA/BPR 2025, PDF-S. 15'],
  ['tf10-recht', 'Ein wacher, orientierter Patient mit STEMI lehnt den Transport ab. Was verlangt der BPR?', ['einen Notarzt hinzuziehen', 'bei bleibender Ablehnung Formblatt, Zeugen, Kopie für den Patienten', 'verschärfte Aufklärung in sehr klaren Worten', 'Transport unter Zwang, weil Lebensgefahr besteht'], [0, 1, 2], 'Hohe Behandlungspflichtigkeit und einwilligungsfähig: erst aufklären, dann Notarzt, dann Formblatt. Am Ende angemessene Hilfe sicherstellen: erneuter Notruf 112, 116 117, Hausarzt. Zwang wäre Freiheitsberaubung (§ 239 StGB).', 'SAA/BPR 2025, PDF-S. 17–18'],
  ['tf10-recht', 'Wann liegt nach BPR eine „hohe“ Behandlungspflichtigkeit vor?', ['bei manifester ABCDE-Problematik', 'wenn sie sich nach fachlicher Beurteilung nicht sicher ausschließen lässt', 'immer, wenn der Patient über 65 ist', 'nur bei Bewusstlosigkeit'], [0, 1], 'In allen anderen Fällen ist sie eher niedrig.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Welche Aussagen zu Unterschriften bei der Transportverweigerung stimmen (BPR)?', ['Unterschreibt der Patient nicht, darf die Besatzung nicht gehen', 'Die Besatzung unterschreibt immer als Zeuge', 'Die Unterschrift des Patienten ist empfehlenswert, aber freiwillig', 'Angehörige müssen als Zeugen unterschreiben'], [1, 2], 'Die Unterschrift des gesetzlichen Vertreters soll möglichst eingeholt werden. Angehörige dürfen als Zeugen unterschreiben, werden aber nicht gezwungen; Schweigepflicht beachten.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Ein Patient will ins Krankenhaus, ihr seht keine Notwendigkeit. Was rät der BPR?', ['den Patienten nicht gegen seinen Willen vor Ort lassen', 'Transport verweigern und Taxi rufen', 'Formblatt „Transportverzicht“ unterschreiben lassen', 'Hausbesuch durch den RD am nächsten Tag'], [0], 'Aus Gründen der Patientensicherheit und zum Schutz der Einsatzkräfte.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Die Polizei fragt am RTW, ob der Fahrer nach Alkohol riecht. Was gilt?', ['Auskunft erlaubt, weil Alkoholgeruch kein medizinischer Befund ist', 'Auskunft Pflicht, weil § 138 StGB die Anzeige verlangt', 'Auskunft erlaubt, weil die Polizei ermittelt', 'keine Auskunft ohne Einwilligung des Patienten'], [3], '§ 203 StGB gilt gegenüber jedem und über den Tod hinaus. Ausnahme: gegenwärtige Gefahr, z. B. er will betrunken weiterfahren (§ 34 StGB). § 138 StGB betrifft nur bestimmte geplante schwere Straftaten.', 'TF10'],
  ['tf10-recht', 'Wer ist gesetzlicher Vertreter eines nicht einwilligungsfähigen Erwachsenen?', ['ein Vorsorgebevollmächtigter für Gesundheitsfragen', 'das älteste erwachsene Kind, wenn niemand bestimmt wurde', 'ein vom Gericht bestellter Betreuer für die Gesundheitssorge', 'ein Betreuer, der nur für Finanzen bestellt ist'], [0, 2], 'Der BPR zählt Eltern (bei Minderjährigen), Betreuer und Vorsorgebevollmächtigte zu den gesetzlichen Vertretern; juristisch genau heißen sie Einwilligungsberechtigte. Seit 01.01.2023 darf auch der Ehegatte befristet entscheiden (§ 1358 BGB, höchstens 6 Monate; Grundlagenwissen). Kinder haben kein automatisches Vertretungsrecht.', 'SAA/BPR 2025, PDF-S. 18'],
  ['tf10-recht', 'Wie lange ist die Einsatzdokumentation mindestens aufzubewahren?', ['10 Jahre', '1 Jahr', '3 Jahre', '30 Tage'], [0], '§ 630f BGB; nachträgliche Änderungen müssen als solche erkennbar bleiben.', 'TF10'],
  ['tf10-recht', 'Ein RTW fährt mit Blaulicht, aber ohne Horn über Rot und kollidiert. Was gilt?', ['Ein Wegerecht nach § 38 StVO bestand nicht', 'Blaulicht allein verpflichtet den Querverkehr zum Anhalten', 'Sonderrechte gibt es nur mit Blaulicht und Horn', 'Auch mit Sonderrechten galt die Pflicht zu besonderer Sorgfalt'], [0, 3], 'Sonderrechte (§ 35 Abs. 5a) hängen an der höchsten Eile, nicht am Horn, und gelten nur unter gebührender Berücksichtigung der öffentlichen Sicherheit. Auch mit Horn hat der RTW keine Vorfahrt. Nach dem Unfall: anhalten, sichern, Verletzte versorgen, Polizei über die Leitstelle.', 'TF10'],
  ['tf10-recht', 'Was gilt nach MPBetreibV für einen neuen Monitor-Defibrillator?', ['regelmäßige sicherheitstechnische Kontrolle (STK)', 'Die Einweisung am Vorgängermodell reicht aus', 'Die Kurzanleitung am Gerät ersetzt die Einweisung', 'Anwendung erst nach dokumentierter Einweisung in diesen Gerätetyp'], [0, 3], 'Nach größeren Software-Updates wird erneut eingewiesen. STK spätestens alle 2 Jahre. Messgeräte (NIBP, Thermometer) unterliegen der MTK; schwerwiegende Vorkommnisse gehen an das BfArM.', 'TF10'],

  // ---------- tf10-hyg ----------
  ['tf10-hyg', 'Welche Aussagen zur angeborenen Abwehr stimmen?', ['Makrophagen und Granulozyten gehören dazu', 'Das Komplementsystem gehört dazu', 'Plasmazellen gehören dazu und bilden Antikörper', 'T-Helferzellen gehören dazu und steuern sie'], [0, 1], 'Sie wirkt sofort, ohne vorherigen Kontakt mit dem Erreger. Auch NK-Zellen gehören dazu. T- und B-Lymphozyten, Plasmazellen und Gedächtniszellen gehören zur erworbenen Abwehr.', 'TF10'],
  ['tf10-hyg', 'Welcher Antikörper ist als einziger plazentagängig?', ['IgG', 'IgM', 'IgA', 'IgE'], [0], 'IgM = erster Antikörper der Erstinfektion, IgA = Schleimhäute, IgE = Allergie / Parasiten.', 'TF10'],
  ['tf10-hyg', 'Was unterscheidet die passive von der aktiven Immunisierung?', ['passiv: fertige Antikörper, Schutz sofort', 'aktiv: voller Schutz nach wenigen Stunden', 'aktiv: Der Körper bildet Gedächtniszellen', 'passiv: Schutz hält meist viele Jahre'], [0, 2], 'Passiv: Schutz hält nur Wochen bis wenige Monate. Aktiv: eigene Antikörper, Schutz kommt verzögert, hält aber lange.', 'TF10'],
  ['tf10-hyg', 'Wie führst du die hygienische Händedesinfektion richtig durch?', ['Uhr ablegen, der Ehering darf bleiben', 'nach dem Einreiben mit einem Papiertuch abtrocknen', 'alle Flächen mindestens 30 Sekunden benetzt halten', 'auf trockene Hände geben'], [2, 3], '3–5 ml nehmen und trocknen lassen. Feuchte Hände verdünnen das Mittel. Ringe, Uhr und Nagellack sind im Dienst tabu.', 'TF10'],
  ['tf10-hyg', 'Welche PSA nennt der BPR Basismaßnahmen bei biologischen Gefahren zusätzlich?', ['doppelte Einmalhandschuhe', 'Helm mit Nackenschutz', 'Schnittschutzhandschuhe', 'Atemschutzmaske FFP2 bzw. FFP3'], [0, 3], 'Dazu Infektionsschutzanzug oder Schutzkittel nach Hygienekonzept und eine Schutzbrille. Helm und Schnittschutz gehören zur „rauen“ Umgebung (Unfall, Brand).', 'SAA/BPR 2025, PDF-S. 73–74'],
  ['tf10-hyg', 'Welche Maske bekommt ein Patient mit offener Lungentuberkulose?', ['MNS ohne Ausatemventil', 'FFP3 mit Ausatemventil', 'keine Maske', 'Sauerstoffmaske ohne Filter, damit er besser atmet'], [0], 'Das Personal trägt FFP2. Ein Ventil lässt die Ausatemluft ungefiltert heraus.', 'TF10'],
  ['tf10-hyg', 'Was ist bei Clostridioides difficile besonders?', ['alkoholisches Mittel doppelt so lange einreiben, das reicht', 'Übertragung vor allem über Tröpfchen beim Husten', 'Flächen mit einem sporiziden Mittel desinfizieren', 'Hände nach der Desinfektion zusätzlich mit Wasser und Seife waschen'], [2, 3], 'Die Sporen sind alkoholresistent, Waschen entfernt sie mechanisch. Übertragung fäkal-oral, deshalb Handschuhe und Schutzkittel.', 'TF10'],
  ['tf10-hyg', 'Ein Patient mit V. a. Meningokokken-Meningitis lehnt den Transport ab. Was gilt nach IfSG?', ['Der Verdacht wird unverzüglich dem Gesundheitsamt gemeldet', 'Gemeldet wird erst, wenn der Erreger nachgewiesen ist', 'Der Rettungsdienst ist von der Meldepflicht immer befreit', 'Die Schweigepflicht verbietet die Meldung'], [0], 'Schon der Verdacht ist meldepflichtig (§ 6 IfSG), spätestens nach 24 Stunden. § 8 befreit den Rettungsdienst nur, wenn der Patient unverzüglich in eine ärztlich geleitete Einrichtung kommt. Ist ein Arzt beteiligt, meldet er; sonst du. Außerdem Notarzt nach BPR Verweigerung, Kontaktpersonen klären.', 'IfSG §§ 6, 8, 9; SAA/BPR 2025, PDF-S. 17'],
  ['tf10-hyg', 'Was bedeutet 4MRGN?', ['gramnegative Stäbchen, resistent gegen alle 4 Antibiotikagruppen der Einteilung', 'gramnegative Stäbchen, resistent gegen 3 der 4 Antibiotikagruppen', 'vier verschiedene multiresistente Erreger bei einem Patienten', 'grampositive Kokken, resistent gegen 4 Antibiotikagruppen'], [0], 'MRGN = multiresistente gramnegative Erreger. 3MRGN: resistent gegen 3 der 4 Gruppen. Übertragung durch Kontakt: Schutzkittel, Handschuhe, Händedesinfektion.', 'TF10'],
  ['tf10-hyg', 'Worin unterscheiden sich Mund-Nasen-Schutz und FFP2-Maske?', ['Der Mund-Nasen-Schutz schützt vor allem andere', 'Die FFP2-Maske filtert die Luft für den, der sie trägt', 'Der Mund-Nasen-Schutz gilt als Atemschutz', 'Die FFP2-Maske schützt auch dann voll, wenn sie undicht sitzt'], [0, 1], 'Ein Mund-Nasen-Schutz ist kein Atemschutz. Bei der FFP-Maske entscheidet der dichte Sitz.', 'TRBA 250 (11/2025) Anhang 4'],
  ['tf10-hyg', 'In einem Pflegeheim erbrechen mehrere Bewohner. Eine Patientin mit denselben Beschwerden lehnt den Transport ab, ein Arzt ist nicht beteiligt. Was gilt nach dem IfSG?', ['zwei oder mehr zusammenhängende Fälle sind meldepflichtig', 'der Rettungsdienst muss melden, weil kein Arzt beteiligt ist und kein Transport stattfindet', 'Durchfall ist nie meldepflichtig', 'der Rettungsdienst ist immer von der Meldepflicht befreit'], [0, 1], 'Die Befreiung nach § 8 Abs. 2 gilt nur, wenn der Patient unverzüglich in eine ärztlich geleitete Einrichtung kommt.', 'IfSG §§ 6, 8 (Stand 23.12.2026)'],
  ['tf10-hyg', 'Welches Desinfektionsmittel passt nach einem Transport mit Norovirus-Verdacht?', ['begrenzt viruzid PLUS', 'viruzid', 'nur bakterizid', 'nur gegen Pilze wirksam'], [0, 1], 'Noroviren haben keine Hülle und sind deshalb widerstandsfähiger.', 'RKI-Ratgeber Noroviren (2019)'],
  ['tf10-hyg', 'Welche Kriterien hat der qSOFA im BPR Sepsis?', ['Herzfrequenz > 90/min', 'akute Vigilanzminderung (GCS < 15)', 'AF ≥ 22/min', 'RRsys ≤ 100 mmHg'], [1, 2, 3], 'Je 1 Punkt; ab 2 Punkten (und / oder NEWS2 ≥ 5) Sepsis-Pfad. Die Herzfrequenz zählt im NEWS2, nicht im qSOFA. Fieber ist nicht zwingend. Das Flowchart (S. 157) schreibt „> 22“ / „< 100“, die Erläuterung (S. 158) „≥ 22“ / „≤ 100“.', 'SAA/BPR 2025, PDF-S. 157–158'],
  ['tf10-hyg', 'Welche Zielwerte nennt der BPR Sepsis?', ['SpO₂ 92–96 % und MAP ≥ 65 mmHg', 'SpO₂ 94–98 % und MAP ≥ 65 mmHg', 'SpO₂ 88–92 % und MAP ≥ 90 mmHg', 'SpO₂ 92–96 % und RRsys 80–90 mmHg'], [0], 'Erreicht mit bedarfsgerechtem Sauerstoff und angepasster Volumengabe mit VEL. Die Erläuterung (S. 158) nennt nur „SpO₂ > 90 %“. Vorher prüfen: Dehydratation unwahrscheinlich, Sepsis wahrscheinlichste Ursache.', 'SAA/BPR 2025, PDF-S. 157–158'],
  ['tf10-hyg', 'Welche Aussage zur Kontamination stimmt?', ['Verunreinigung mit Erregern ohne deren Vermehrung', 'Erreger dringt ein und vermehrt sich', 'immer meldepflichtig', 'nur bei Viren möglich'], [0], 'Die zweite Aussage beschreibt eine Infektion.', 'TF10'],

  // 1.165.0: Recht bei der Behandlung (Klausur 3)
  ['tf10-recht', 'Wann darf ein Notfallsanitäter ein Betäubungsmittel ohne vorherige ärztliche Anordnung geben (§ 13 Abs. 1b BtMG)?', ['Es gibt standardisierte ärztliche Vorgaben in Textform', 'Auf das Eintreffen eines Arztes kann nicht gewartet werden', 'Die Leitstelle hat der Gabe zugestimmt', 'Der Patient hat schriftlich eingewilligt'], [0, 1], 'Außerdem muss die Gabe Gesundheitsgefahren abwenden oder erhebliche Beschwerden lindern, und das Ziel darf nicht ohne BtM erreichbar sein. Eine Einwilligung braucht jede Gabe, mündlich genügt.', '§ 13 Abs. 1 und 1b BtMG; SAA/BPR 2025, PDF-S. 9'],
  ['tf10-recht', 'Wer führt nach einer BtM-Gabe gemäß § 13 Abs. 1b BtMG den Nachweis über Verbleib und Bestand?', ['der Notfallsanitäter, der das Mittel gegeben hat', 'die Apotheke', 'die Leitstelle', 'der aufnehmende Klinikarzt'], [0], '§ 6 Abs. 2 BtMVV. Die Apotheke prüft die Vorräte mindestens halbjährlich.', '§ 6 BtMVV'],
  ['tf10-recht', 'Welche Voraussetzungen hat eine Patientenverfügung nach § 1827 BGB?', ['Sie wurde in den letzten zwei Jahren neu unterschrieben', 'Der Verfasser war beim Verfassen volljährig und einwilligungsfähig', 'Sie ist schriftlich verfasst', 'Ein Notar hat sie beglaubigt'], [1, 2], 'Sie muss konkrete Maßnahmen nennen, die auf die aktuelle Situation passen. Ein Ablaufdatum gibt es nicht. Widerrufen kann man sie jederzeit formlos.', '§ 1827 BGB'],
  ['tf10-recht', 'Wann entfällt das Notvertretungsrecht des Ehegatten nach § 1358 BGB?', ['Die Ehe besteht erst seit wenigen Monaten', 'Der Patient ist seit drei Wochen bewusstlos', 'Die Ehegatten leben getrennt', 'Für die Gesundheitssorge ist ein Betreuer bestellt'], [2, 3], 'Auch eine Vorsorgevollmacht für Gesundheitsfragen an eine andere Person oder eine bekannte Ablehnung des Patienten schließt es aus. Es endet spätestens nach sechs Monaten.', '§ 1358 Abs. 3 BGB'],
  ['tf10-recht', 'Ein bewusstloser Patient braucht eine unaufschiebbare Maßnahme, niemand kann für ihn entscheiden. Was gilt?', ['sie darf ohne Einwilligung erfolgen, wenn sie seinem mutmaßlichen Willen entspricht', 'du musst auf einen gesetzlichen Vertreter warten', 'du brauchst zuerst einen Gerichtsbeschluss', 'der Arbeitgeber des Patienten darf entscheiden'], [0], '§ 630d Abs. 1 Satz 4 BGB; der BPR Aufklärung sieht dasselbe vor.', '§ 630d BGB; SAA/BPR 2025, PDF-S. 14'],
  ['tf10-recht', 'Was sagt der BPR zur Einwilligungsfähigkeit von Minderjährigen?', ['Ab 16 Jahren sind Jugendliche immer einwilligungsfähig', 'Eine feste Altersgrenze gibt es nicht, es zählt der Einzelfall', 'Anhaltswert: unter 14 Jahren nicht einwilligungsfähig', 'Vor der Versorgung muss das Sorgerecht der Eltern nachgewiesen sein'], [1, 2], 'Über 16 Jahren sind Jugendliche „oft schon“ einwilligungsfähig. Es zählen Alter, Reife, Art und Schwere der Erkrankung. Das Sorgerecht prüfst du nur, wenn etwas dagegen spricht.', 'SAA/BPR 2025, PDF-S. 16'],
  ['tf10-recht', 'Du siehst bei einem Kind gewichtige Anhaltspunkte für eine Misshandlung und eine dringende Gefahr. Was gilt nach § 4 KKG?', ['du sollst das Jugendamt unverzüglich informieren', 'die Schweigepflicht steht dem nicht entgegen', 'die Eltern müssen vorher zustimmen', 'nur Ärzte dürfen das Jugendamt informieren'], [0, 1], '§ 4 KKG gilt für alle Heilberufe mit staatlich geregelter Ausbildung. Die Betroffenen werden vorher informiert, außer das gefährdet den Schutz des Kindes.', '§ 4 Abs. 1 und 3 KKG'],
  ['tf10-recht', 'Wer nimmt in Nordrhein-Westfalen eine sofortige Unterbringung nach § 14 PsychKG vor?', ['die örtliche Ordnungsbehörde', 'der Notfallsanitäter', 'die Angehörigen', 'der Ärztliche Leiter Rettungsdienst'], [0], 'Sie braucht ein aktuelles ärztliches Zeugnis und beantragt danach unverzüglich die Entscheidung des Amtsgerichts.', '§ 14 PsychKG NRW (Fassung ab 01.07.2025)'],
  // 1.166.0: Schweigepflicht, Haftung & Verkehrsrecht (Klausur 3)
  ['tf10-haft', 'Ein verletzter Patient sagt im RTW: „Ich weiß, wer das war, das regle ich selbst.“ Was gilt für dich?', ['ohne Einwilligung sagst du der Polizei hier nichts', 'die vage Andeutung löst keine Anzeigepflicht nach § 138 StGB aus', 'du musst jede begangene Straftat anzeigen', 'gegenüber der Polizei gilt keine Schweigepflicht'], [0, 1], 'Anzuzeigen sind nur bestimmte geplante schwere Straftaten, von denen du glaubhaft erfährst, z. B. eine konkret angekündigte Tötung.', '§§ 138, 203 StGB'],
  ['tf10-haft', 'Ein Praktikant filmt einen hilflosen Patienten im RTW und schickt das Video in einen privaten Chat. Was ist strafbar?', ['schon die Aufnahme (§ 201a StGB)', 'das Verschicken im Chat', 'nichts, solange der Chat privat ist', 'nur eine Veröffentlichung im Internet'], [0, 1], 'Dazu kommt die Schweigepflicht, die auch für Auszubildende und Praktikanten gilt.', '§§ 201a, 203 StGB'],
  ['tf10-haft', 'Wer haftet in NRW gegenüber dem Patienten für einen Behandlungsfehler in der Notfallrettung?', ['der Träger des Rettungsdienstes (Amtshaftung)', 'der Notfallsanitäter unmittelbar persönlich', 'die Krankenkasse des Patienten', 'die Leitstelle'], [0], '§ 839 BGB mit Art. 34 GG. Das gilt auch, wenn eine Hilfsorganisation im Auftrag fährt.', '§ 839 BGB, Art. 34 GG; Notfallsanitäter Heute, PDF-S. 1377'],
  ['tf10-haft', 'Wann kann der Träger nach einer Amtshaftung Geld vom Mitarbeiter zurückverlangen (Art. 34 GG)?', ['bei Vorsatz', 'bei grober Fahrlässigkeit', 'bei einfacher Fahrlässigkeit', 'auch ohne Verschulden'], [0, 1], 'Grob fahrlässig handelt, wer nicht beachtet, was jedem hätte einleuchten müssen. Strafrechtlich verantwortlich bleibt man unabhängig davon.', 'Art. 34 GG'],
  ['tf10-haft', 'Was unterscheidet das Zivilrecht vom Strafrecht?', ['es geht um den Ausgleich eines Schadens', 'Geschädigter und Beklagter stehen sich gegenüber', 'am Ende steht eine Freiheitsstrafe', 'die Staatsanwaltschaft erhebt die Klage'], [0, 1], 'Freiheitsstrafe und Staatsanwaltschaft gehören zum Strafrecht. Beide Verfahren können nebeneinander laufen.', 'StGB, BGB'],
  ['tf10-haft', 'Wann muss auf der Autobahn eine Rettungsgasse gebildet werden?', ['sobald der Verkehr nur noch Schritt fährt', 'sobald der Verkehr steht', 'erst wenn ein Einsatzfahrzeug zu sehen ist', 'nur bei Blaulicht mit Einsatzhorn'], [0, 1], 'Das gilt auch auf Außerortsstraßen mit mindestens zwei Fahrstreifen je Richtung. Die Gasse liegt zwischen dem linken Fahrstreifen und dem Streifen rechts daneben.', '§ 11 Abs. 2 StVO'],
  ['tf10-haft', 'Ein Schaulustiger stößt dich bei einem Verkehrsunfall weg. Welche Strafvorschriften kommen in Betracht?', ['Freiheitsberaubung (§ 239 StGB)', 'tätlicher Angriff auf Hilfeleistende (§§ 114, 115 StGB)', 'Behinderung von Hilfeleistenden (§ 323c Abs. 2 StGB)', 'Aussetzung (§ 221 StGB)'], [1, 2], 'Auch Körperverletzung (§ 223 StGB) kommt in Betracht. § 115 Abs. 3 StGB schützt Hilfeleistende des Rettungsdienstes wie Vollstreckungsbeamte.', '§§ 114, 115, 223, 323c StGB'],
  ['tf10-haft', 'Welche Rechte hast du, wenn du nach einem Einsatz als Beschuldigter vernommen wirst?', ['du darfst schweigen', 'du darfst vorher einen Verteidiger befragen', 'du musst alle Fragen beantworten', 'du musst zuerst den Patienten um Erlaubnis bitten'], [0, 1], 'Als Zeuge darfst du Antworten verweigern, mit denen du dich selbst belasten würdest (§ 55 StPO).', '§§ 55, 136 StPO'],
  // 1.166.0: Rettungsdienst- & Katastrophenschutzrecht NRW (Klausur 3)
  ['tf10-rdrecht', 'Wer ist in Nordrhein-Westfalen Träger des Rettungsdienstes?', ['die Kreise', 'die kreisfreien Städte', 'die Hilfsorganisationen', 'die Krankenkassen'], [0, 1], 'Hilfsorganisationen können mit der Durchführung beauftragt werden, Träger bleibt der Kreis oder die kreisfreie Stadt. Große kreisangehörige Städte sind Träger von Rettungswachen.', '§§ 6, 13 RettG NRW'],
  ['tf10-rdrecht', 'Was legt der Bedarfsplan nach dem RettG NRW fest?', ['Zahl und Standorte der Rettungswachen', 'Gehalt und Urlaub des Personals', 'Zahl der nötigen Fahrzeuge', 'welche Medikamente Notfallsanitäter geben dürfen'], [0, 2], 'Er regelt auch Qualitätsanforderungen und die Vorbereitung auf eine größere Anzahl Verletzter. Gehalt regeln Tarif- und Arbeitsverträge, Medikamente SAA und BPR. Der Plan wird bei Bedarf geändert, spätestens alle fünf Jahre.', '§ 12 RettG NRW'],
  ['tf10-rdrecht', 'Wer ist Notfallpatient nach dem RettG NRW?', ['wer in Lebensgefahr ist', 'wem ohne unverzügliche Hilfe schwere Gesundheitsschäden drohen', 'jeder, der liegend transportiert wird', 'jeder, der den Notruf 112 wählt'], [0, 1], 'Alle anderen, die fachgerechte Betreuung brauchen, gehören zum Krankentransport. Notfallpatienten haben Vorrang.', '§ 2 RettG NRW'],
  ['tf10-rdrecht', 'Welche Aufgabe hat der Leitende Notarzt (LNA) beim Massenanfall?', ['er führt den medizinischen Einsatz (Sichtung, Reihenfolge)', 'er darf anderen Ärzten in medizinisch-organisatorischen Fragen Weisungen geben', 'er leitet den Gesamteinsatz einschließlich Feuerwehr', 'er teilt die Einsatzfahrzeuge der Feuerwehr ein'], [0, 1], 'Den Gesamteinsatz leitet die Einsatzleitung (Feuerwehr). Fahrzeuge und Personal des Rettungsdienstes organisiert der OrgL.', '§ 7 Abs. 4 RettG NRW; § 33 BHKG NRW'],
  ['tf10-rdrecht', 'Was kennzeichnet eine Katastrophe nach dem BHKG NRW?', ['Gefährdung vieler Menschen oder ihrer lebensnotwendigen Versorgung in ungewöhnlichem Ausmaß', 'nur unter einheitlicher Gesamtleitung der Katastrophenschutzbehörde zu bewältigen', 'jeder Einsatz mit mehr als zehn Verletzten', 'jeder Einsatz mit mehr als einem Notarzt'], [0, 1], 'Feste Zahlen nennt das Gesetz nicht. Entscheidend ist, wer die Lage noch bewältigen kann.', '§ 1 Abs. 2 BHKG NRW'],
  ['tf10-rdrecht', 'Welche Aufgaben hat der Krisenstab des Kreises?', ['administrativ-organisatorische Maßnahmen', 'eine großflächige Evakuierung vorbereiten und Notunterkünfte organisieren', 'die taktische Führung der Kräfte vor Ort', 'die Sichtung der Verletzten'], [0, 1], 'Die Kräfte vor Ort führt die Einsatzleitung (operativ-taktisch), gesichtet wird unter Leitung des LNA.', '§§ 36, 37 BHKG NRW'],
  ['tf10-rdrecht', 'Wofür ist der Bund im Bevölkerungsschutz zuständig?', ['Zivilschutz, also Schutz vor Kriegseinwirkungen', 'Technisches Hilfswerk (THW)', 'örtlicher Brandschutz', 'Bedarfsplan für den Rettungsdienst'], [0, 1], 'Brandschutz ist Aufgabe der Gemeinden, Katastrophenschutz und Rettungsdienst sind Ländersache.', 'Art. 73 GG; § 1 ZSKG; § 2 BHKG NRW'],
  // 1.167.0: Arbeitsrecht & Arbeitsschutz (Klausur 3)
  ['tf10-arbeit', 'Welche Ruhezeit schreibt das Arbeitszeitgesetz nach Dienstende grundsätzlich vor?', ['mindestens 11 Stunden ohne Unterbrechung', 'mindestens 8 Stunden ohne Unterbrechung', 'mindestens 6 Stunden, wenn Personal fehlt', 'gar keine, das regelt der Dienstplan'], [0], 'Kürzer ist nur in engen Grenzen und mit Ausgleich möglich. Eine Lücke im Dienstplan ist kein Notfall im Sinne des Gesetzes.', '§§ 5, 14 ArbZG'],
  ['tf10-arbeit', 'Unter welchen Voraussetzungen sind Zwölf-Stunden-Schichten im Rettungsdienst erlaubt?', ['ein Tarifvertrag lässt sie zu', 'in die Arbeitszeit fällt regelmäßig und in erheblichem Umfang Arbeitsbereitschaft', 'das Team ist einverstanden, mehr braucht es nicht', 'sie sind immer erlaubt, weil Rettungsdienst wichtig ist'], [0, 1], 'Beides muss zusammenkommen. Ohne solche Regelung sind höchstens zehn Stunden am Tag erlaubt.', '§§ 3, 7 ArbZG'],
  ['tf10-arbeit', 'Welche Zeiten zählen vollständig als Arbeitszeit?', ['Arbeitsbereitschaft auf der Wache', 'Bereitschaftsdienst an einem vom Arbeitgeber bestimmten Ort', 'Rufbereitschaft zu Hause ohne Einsatz', 'der Weg von zu Hause zur Wache'], [0, 1], 'Bei der Rufbereitschaft zählt nur der Einsatz selbst als Arbeitszeit.', 'ArbZG; Rechtsprechung EuGH, BAG'],
  ['tf10-arbeit', 'In einem Betrieb mit Betriebsrat kündigt der Chef einem Kollegen per Kurznachricht. Wie ist das rechtlich zu bewerten, und was sollte der Kollege tun?', ['Es genügt, den Betriebsrat nachträglich zu informieren', 'Er kann sie einfach ignorieren, weil sie unwirksam ist', 'Er sollte vorsorglich innerhalb von drei Wochen klagen', 'Sie ist unwirksam, weil Schriftform mit Unterschrift nötig ist'], [2, 3], 'Der Betriebsrat muss vor jeder Kündigung angehört werden (§ 102 BetrVG). Auch eine unwirksame Kündigung nicht einfach liegen lassen. Eine fristlose Kündigung braucht zusätzlich einen wichtigen Grund.', '§§ 623, 626 BGB; § 102 BetrVG; § 4 KSchG'],
  ['tf10-arbeit', 'Was bedeutet das TOP-Prinzip im Arbeitsschutz?', ['technische vor organisatorischen vor persönlichen Maßnahmen', 'die Gefahr wird zuerst an der Quelle bekämpft', 'Handschuhe sind die wichtigste Maßnahme', 'jeder wählt selbst, welche Maßnahme ihm gefällt'], [0, 1], 'Beispiel Nadelstich: Sicherheitskanüle vor Unterweisung vor Handschuhen.', '§ 4 ArbSchG'],
  ['tf10-arbeit', 'Wann muss der Arbeitgeber einen Arbeitsunfall beim Unfallversicherungsträger anzeigen?', ['bei mehr als drei Tagen Arbeitsunfähigkeit', 'innerhalb von drei Tagen, nachdem er davon erfahren hat', 'nur bei bleibenden Schäden', 'erst nach sechs Wochen'], [0, 1], 'Kleinere Unfälle gehören trotzdem ins Verbandbuch.', '§ 193 SGB VII'],
  ['tf10-arbeit', 'Eine Notfallsanitäterin ist schwanger und teilt es dem Arbeitgeber mit. Was gilt?', ['grundsätzlich kein Einsatz zwischen 20 und 6 Uhr', 'RTW-Dienst ist wegen Infektionsgefahr und schwerem Heben in der Regel nicht möglich', 'der Arbeitgeber darf ihr deshalb kündigen', 'sie verliert ihr Einkommen, wenn sie nicht eingesetzt werden kann'], [0, 1], 'Der Arbeitgeber gestaltet zuerst den Arbeitsplatz um, versetzt sie dann oder spricht ein Beschäftigungsverbot aus. Ihr Einkommen bleibt gesichert.', '§§ 5, 11, 13, 17, 18 MuSchG'],
  ['tf10-arbeit', 'Ein Kollege verursacht leichtsinnig deinen Arbeitsunfall. Wer kommt für die Folgen auf?', ['die gesetzliche Unfallversicherung zahlt die Behandlung', 'Schmerzensgeld vom Kollegen gibt es nur bei Vorsatz', 'der Kollege zahlt alle Behandlungskosten selbst', 'deine private Haftpflicht zahlt die Behandlung'], [0, 1], 'Die Beiträge zur Unfallversicherung zahlt allein der Arbeitgeber.', '§§ 26, 105, 150 SGB VII'],
  // 1.167.0: Qualitätsmanagement, CIRS & Datenschutz (Klausur 3)
  ['tf10-qm', 'Was gehört zur Prozessqualität im Rettungsdienst?', ['der Fahrzeugcheck wird richtig durchgeführt', 'die Versorgung folgt den SAA/BPR', 'die Zahl der Rettungswagen auf der Wache', 'die Überlebensrate nach Reanimation'], [0, 1], 'Fahrzeuge gehören zur Strukturqualität, die Überlebensrate zur Ergebnisqualität.', 'Prüfungswissen, PDF-S. 385–386'],
  ['tf10-qm', 'In welcher Reihenfolge läuft der PDCA-Zyklus ab?', ['planen – umsetzen – prüfen – handeln', 'umsetzen – planen – handeln – prüfen', 'planen – handeln – prüfen – umsetzen', 'planen – prüfen – umsetzen – handeln'], [0], 'Danach beginnt der Kreis von vorn.', 'Prüfungswissen, PDF-S. 389'],
  ['tf10-qm', 'Was kennzeichnet ein gut funktionierendes CIRS?', ['Die Meldung ersetzt den Eintrag im Einsatzprotokoll', 'Anhand der Meldung wird der Verursacher ermittelt', 'Meldungen sind anonym und ohne Patientendaten', 'Auch Beinahefehler werden gemeldet'], [2, 3], 'Niemand wird für eine Meldung bestraft. Meldungen werden ausgewertet und das Team bekommt Rückmeldung. Aus Beinahefehlern lernt man, bevor etwas passiert.', 'Notfallsanitäter Retten, PDF-S. 242'],
  ['tf10-qm', 'Ein ungesperrtes Einsatz-Tablet mit Protokollen ist verschwunden. Was ist jetzt zu tun?', ['Vorgesetzte und Datenschutzbeauftragte sofort informieren', 'ein paar Tage selbst suchen und dann melden', 'erst melden, wenn Daten nachweislich missbraucht wurden', 'das Gerät orten, sperren oder löschen lassen'], [0, 3], 'Der Verantwortliche meldet die Panne möglichst binnen 72 Stunden der Aufsichtsbehörde. Bei hohem Risiko werden die betroffenen Patienten benachrichtigt. Vorfall dokumentieren.', 'Art. 33, 34 DSGVO'],
  ['tf10-qm', 'Eine Patientin verlangt, dass ihr Einsatzprotokoll sofort gelöscht wird. Was gilt?', ['die Aufbewahrungspflicht von zehn Jahren geht vor', 'falsche Angaben werden als erkennbarer Nachtrag berichtigt', 'das Protokoll muss sofort gelöscht werden', 'sie hat kein Recht, eine Kopie zu bekommen'], [0, 1], 'Eine Kopie steht ihr zu, die erste ist kostenlos.', '§§ 630f, 630g BGB; Art. 16, 17 DSGVO'],
  ['tf10-qm', 'Wer darf das Einsatzprotokoll eines Patienten lesen?', ['die weiterbehandelnde Klinik', 'die Ärztliche Leitung Rettungsdienst, soweit es für die Qualitätssicherung nötig ist', 'ein unbeteiligter Kollege, der den Patienten kennt', 'der Arbeitgeber des Patienten'], [0, 1], 'Entscheidend ist, ob jemand die Daten für seine Aufgabe braucht.', 'Art. 5, 9 DSGVO; § 7a RettG NRW; § 203 StGB'],
  ['tf10-qm', 'Was unterscheidet ein externes von einem internen Audit?', ['es wird von einer unabhängigen Zertifizierungsstelle durchgeführt', 'davon hängt ab, ob das Zertifikat erteilt wird oder bestehen bleibt', 'eigene Mitarbeiter führen es durch', 'es dient nur der Vorbereitung'], [0, 1], 'Interne Audits führen eigene, geschulte Mitarbeiter durch und bereiten auf das externe vor.', 'Prüfungswissen, PDF-S. 388'],
  // 1.168.0: Wirtschaft & Ökologie (Klausur 3)
  ['tf10-wirt', 'Welche Kosten gehören im Rettungsdienst zu den Vorhaltekosten?', ['Personal', 'Fahrzeug und Rettungswache', 'Kraftstoff für einen Einsatz', 'verbrauchtes Verbandmaterial'], [0, 1], 'Vorhaltekosten fallen unabhängig von der Zahl der Einsätze an und machen etwa 75–80 % aus.', 'Notfallsanitäter Heute, PDF-S. 1339'],
  ['tf10-wirt', 'Eine Wache hat 600.000 € Vorhaltekosten im Jahr, 2.000 Einsätze und 100 € variable Kosten je Einsatz. Was kostet ein Einsatz?', ['400 €', '300 €', '100 €', '700 €'], [0], '600.000 € ÷ 2.000 = 300 €, dazu 100 € variable Kosten.', 'Rechenbeispiel nach Notfallsanitäter Heute, PDF-S. 1339'],
  ['tf10-wirt', 'Was gilt seit Dezember 2026 für die Notfallrettung in der gesetzlichen Krankenversicherung?', ['sie ist eine eigene Leistung nach § 30 SGB V', 'auch die Versorgung vor Ort ohne Transport gehört dazu', 'sie wird nur bezahlt, wenn transportiert wird', 'sie gehört nicht mehr zu den Leistungen der Kassen'], [0, 1], 'Vorher war sie nur als Fahrkosten geregelt. Ältere Lehrbücher beschreiben noch diese Rechtslage.', '§ 30 SGB V; BGBl. 2026 I Nr. 383'],
  ['tf10-wirt', 'Ein gesetzlich Versicherter wird bei einem Notfall versorgt und in die Klinik gebracht. Was zahlt er zu?', ['einmal 15 €', 'die Krankenkasse zieht den Betrag ein', '30 €, weil Versorgung und Transport getrennt zählen', 'den Betrag bar an das Team'], [0, 1], 'Folgt der Transport direkt auf die Versorgung, fällt die Zuzahlung nur einmal an.', '§ 30 Abs. 6, § 61 SGB V'],
  ['tf10-wirt', 'Bei welchen Einsätzen ist die gesetzliche Unfallversicherung Kostenträger?', ['Sturz eines Dachdeckers bei der Arbeit', 'Unfall einer Schülerin auf dem Schulweg', 'Herzinfarkt eines Rentners zu Hause', 'Sportunfall in der Freizeit'], [0, 1], 'Deshalb gehört die Unfallart immer ins Protokoll.', '§§ 2, 8 SGB VII'],
  ['tf10-wirt', 'Wie lautet die Abfallhierarchie nach dem Kreislaufwirtschaftsgesetz ab der ersten Stufe?', ['vermeiden – zur Wiederverwendung vorbereiten – recyceln – sonst verwerten – beseitigen', 'recyceln – vermeiden – beseitigen – sonst verwerten – zur Wiederverwendung vorbereiten', 'beseitigen – sonst verwerten – recyceln – zur Wiederverwendung vorbereiten – vermeiden', 'zur Wiederverwendung vorbereiten – beseitigen – vermeiden – recyceln – sonst verwerten'], [0], 'Der beste Abfall ist der, der gar nicht entsteht.', '§ 6 KrWG'],
  // 1.168.0: Gesundheitssystem & Rettungsdienst im Vergleich (Klausur 3)
  ['tf10-gesund', 'Welche Zweige gehören zur Sozialversicherung?', ['Kranken-, Pflege-, Renten-, Arbeitslosen- und Haftpflichtversicherung', 'Kranken-, Pflege-, Renten-, Lebens- und Unfallversicherung', 'Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung', 'Kranken-, Berufsunfähigkeits-, Renten-, Arbeitslosen- und Unfallversicherung'], [2], 'Fünf Zweige, alle gesetzlich. Haftpflicht-, Lebens- und private Berufsunfähigkeitsversicherung schließt man selbst ab.', '§ 4 SGB I; Notfallsanitäter Heute, Kap. 49.1.3'],
  ['tf10-gesund', 'Woraus besteht ein Integriertes Notfallzentrum?', ['Notaufnahme, Notdienstpraxis der KV und gemeinsame Ersteinschätzung', 'Notdienstpraxis der KV, Hausarztpraxis und Apotheke', 'Notaufnahme, Rettungswache und Leitstelle', 'Notaufnahme, Schockraum und Intensivstation'], [0], 'Die Ersteinschätzung entscheidet nach Dringlichkeit, wer in die Notaufnahme des Krankenhauses und wer in die Notdienstpraxis der Kassenärztlichen Vereinigung geht.', '§ 123 SGB V'],
  ['tf10-gesund', 'Wofür ist die Kassenärztliche Vereinigung zuständig?', ['ambulante ärztliche Versorgung', 'ärztlicher Bereitschaftsdienst 116 117', 'Bezahlung der Krankenhausbehandlung', 'Rettungsdienst'], [0, 1], 'Bezahlt wird die Behandlung von den Krankenkassen, Träger des Rettungsdienstes sind die Kommunen.', '§ 75 SGB V'],
  ['tf10-gesund', 'Was regelt der Bund, was das Land im Rettungsdienst?', ['Bund: Beruf und Ausbildung (NotSanG)', 'Land: Organisation im Rettungsdienstgesetz', 'Bund: Standorte der Rettungswachen', 'Land: Ausbildungsdauer der Notfallsanitäter'], [0, 1], 'Die Standorte legt der Träger im Bedarfsplan fest.', 'Art. 30, 70, 74 GG; NotSanG; RettG NRW'],
  ['tf10-gesund', 'Wer arbeitet in den Niederlanden bodengebunden auf dem Rettungswagen?', ['eine spezialisierte Pflegefachkraft mit weitreichenden Befugnissen', 'ein speziell ausgebildeter Fahrer', 'immer ein Notarzt', 'überwiegend Ehrenamtliche'], [0, 1], 'Notärzte gibt es dort nur auf den Rettungshubschraubern (Lehrbuch, Stand 2020).', 'Notfallsanitäter Heute, Kap. 51.5'],
  ['tf10-gesund', 'Welche Grenzen hat ein Telenotarzt?', ['er kann vor Ort nicht selbst Hand anlegen', 'er ist auf Netz und übermittelte Befunde angewiesen', 'er darf keine Medikamente anordnen', 'er darf nur bei Transportverweigerung helfen'], [0, 1], 'Er kann beraten und Medikamente anordnen. So bleibt der Notarzt für andere Einsätze frei.', '§ 30 Abs. 4 SGB V; SAA/BPR 2025'],
  // 1.168.0: Beruf, Zusammenarbeit & lebenslanges Lernen (Klausur 3)
  ['tf10-beruf', 'Welche Aufgaben führt ein Notfallsanitäter nach § 4 NotSanG eigenverantwortlich aus?', ['Maßnahmen durchführen, die die ÄLRD in SAA vorgibt', 'eine geeignete Zielklinik auswählen', 'dem Notarzt bei der Narkose assistieren', 'Zustand beurteilen und bei Bedarf einen Notarzt nachfordern'], [1, 3], 'Auch Übergabe und Dokumentation gehören dazu (§ 4 Abs. 2 Nr. 1). Assistenz und Maßnahmen nach SAA gehören zur Mitwirkung (Nr. 2).', '§ 4 Abs. 2 NotSanG'],
  ['tf10-beruf', 'Die Notärztin ordnet ein Medikament an, gegen das der Patient allergisch ist. Was tust du?', ['nicht ausführen und sofort klar ansprechen', 'nach der Korrektur die neue Anordnung wiederholen und dokumentieren', 'ausführen, die Ärztin trägt ja die Verantwortung', 'schweigend ein anderes Medikament aufziehen'], [0, 1], 'Du trägst die Durchführungsverantwortung.', '§ 4 NotSanG; SAA/BPR 2025, PDF-S. 9 und 40–41'],
  ['tf10-beruf', 'Welche Voraussetzungen hat die Erlaubnis, sich Notfallsanitäter zu nennen?', ['Führerschein Klasse C1', 'Zuverlässigkeit', 'deutsche Staatsangehörigkeit', 'gesundheitliche Eignung'], [1, 3], 'Dazu Ausbildung mit bestandener staatlicher Prüfung und die nötigen Deutschkenntnisse. Den Führerschein verlangt oft der Arbeitgeber, nicht das Gesetz.', '§ 2 NotSanG'],
  ['tf10-beruf', 'Was macht eine Gewerkschaft im Unterschied zum Berufsverband?', ['sie schließt Tarifverträge ab', 'sie darf zum Streik aufrufen', 'sie nimmt die staatliche Prüfung ab', 'sie gibt SAA und BPR heraus'], [0, 1], 'Der Berufsverband vertritt den Beruf fachlich und politisch.', 'Notfallsanitäter Heute, PDF-S. 90–91'],
  ['tf10-beruf', 'Was gehört zu evidenzbasiertem Handeln?', ['eigene Erfahrung', 'Gewohnheit der Wache', 'beste verfügbare Studien', 'Wille des Patienten'], [0, 2, 3], 'Im Dienst sind die aktuellen SAA/BPR verbindlich. „Das haben wir immer so gemacht“ ist kein Beleg.', 'Notfallsanitäter Heute, Kap. 4.1'],
  // ---------- tf10-org ----------
  ['tf10-org', 'Wofür steht AAAA-C-EEEE im BPR Basismaßnahmen?', ['E: Elektrizität', 'E: Evakuierung', 'A: Angstreaktion', 'A: Anfahrt'], [0, 2], 'Atemgifte, Ausbreitung, Atomare Gefahren, Angstreaktion – Chemische / biologische Gefahrstoffe – Explosion und Brand, Erkrankung / Verletzung, Elektrizität, Einsturz und Absturz. Dazu allgemeine Gefahren: Wasser, Wetter, Verkehr, Dunkelheit.', 'SAA/BPR 2025, PDF-S. 73'],
  ['tf10-org', 'Wo stellst du den ersten RTW an einer Unfallstelle auf (BPR Basismaßnahmen)?', ['Absicherung fehlt noch: zwischen ankommendem Verkehr und Unfallstelle', 'Absicherung fehlt noch: an der Unfallstelle vorbei, um schnell abfahren zu können', 'Stelle ist schon abgesichert: an der Unfallstelle vorbei', 'Stelle ist schon abgesichert: auf die freie Aufstellfläche der Drehleiter'], [0, 2], 'BPR-Wortlaut: Verkehrsabsicherung notwendig → erster RTW in Fahrtrichtung vor die Einsatzstelle, ansonsten hinter die Einsatzstelle (sichere spätere Abfahrt). „Vor“ heißt: Der Verkehr trifft zuerst auf den RTW. Aufstellflächen für Drehleiter und RTH frei halten, gleiche Rettungsmittel gesammelt aufstellen.', 'SAA/BPR 2025, PDF-S. 74'],
  ['tf10-org', 'Bei welchen Verletzungen ist die Schocklage (Beine hoch) verboten?', ['Beckenverletzung', 'stark blutende Wunde am Unterarm', 'ausgekugelte Schulter', 'Schädel-Hirn-Trauma'], [0, 3], '5-B-Regel: Birne (SHT), Brust (auch Dyspnoe, kardiogener Schock), Bauch, Becken, Beine. Bei Volumenmangel ohne diese Verletzungen ist die Schocklage erlaubt.', 'TF10'],
  ['tf10-org', 'Wie näherst du dich einem landenden bzw. gelandeten RTH?', ['sofort nach dem Aufsetzen geduckt von der Seite', 'von vorn im Blickfeld des Piloten, nach seinem Handzeichen', 'von hinten, weil der Rotorabwind dort schwächer ist', 'am Hang von der Bergseite, damit du nicht rutschst'], [1], 'Hinten dreht der Heckrotor. Am Hang immer von der Talseite: Bergseitig ist der Abstand zwischen Hauptrotor und Boden zu klein.', 'TF10'],
  ['tf10-org', 'Warum ist eine Höhe im Flug für einen Patienten mit Pneumothorax gefährlich?', ['Der Sauerstoffanteil der Luft sinkt unter 15 %', 'Der steigende Luftdruck presst die Lunge weiter zusammen', 'Eingeschlossene Luft dehnt sich bei sinkendem Luftdruck aus', 'Die Luft löst sich im Blut und führt zu Embolien'], [2], 'Boyle-Mariotte: Der Pneumothorax wird größer, auch ein Tubus-Cuff dehnt sich aus. Der Sauerstoffanteil bleibt bei 21 %, aber der Sauerstoffpartialdruck sinkt (Dalton). Vor dem Flug stabilisieren, Cuffdruck kontrollieren.', 'TF10'],
  ['tf10-org', 'Wie legst du ein Tourniquet nach SAA an?', ['Knebel drehen, bis die Blutung steht', 'im RTW alle 30 Minuten kurz öffnen', 'über der Kleidung, um die Haut zu schonen', 'ca. 5–10 cm oberhalb der Blutung, möglichst gelenkfern'], [0, 3], 'Nicht am Fibulaköpfchen, Uhrzeit notieren, im Rettungsdienst in der Regel nicht öffnen. Teilweise Stauung verstärkt die Blutung. Bei Ineffektivität 2. Tourniquet oberhalb des ersten.', 'SAA/BPR 2025, PDF-S. 29'],
  ['tf10-org', 'Wo wird die Beckenschlinge nach SAA angelegt?', ['in Höhe der Trochanter major beidseits', 'über den Beckenkämmen', 'in Höhe des Bauchnabels', 'am Oberschenkel 10 cm unterhalb der Leiste'], [0], 'Knie fixieren, Beine möglichst etwas innenrotiert; Herstellerangaben beachten.', 'SAA/BPR 2025, PDF-S. 30'],
  ['tf10-org', 'Welche Kriterien nennt der BPR Polytrauma zur Schockraumalarmierung?', ['Schockindex > 0,9', 'Tod eines Mitinsassen', 'GCS ≤ 14', 'Anlage eines Tourniquets'], [0, 3], 'Soll: RRsys < 90 mmHg, HF > 120/min, GCS ≤ 12, SpO₂ < 90 %, AF < 10 oder > 29/min, instabiler Thorax, instabiles Becken. Sollte: Sturz > 3 m, Verkehrsunfall mit Ejektion oder Fraktur langer Röhrenknochen. „Tod eines Mitinsassen“ steht in älteren Listen, nicht im BPR.', 'SAA/BPR 2025, PDF-S. 154'],
  ['tf10-org', 'Ein bewusstloser Motorradfahrer trägt einen Integralhelm. Wie nimmst du ihn ab?', ['gar nicht: Der Helm bleibt zum Schutz der HWS bis zur Klinik auf', 'allein: Helm mit beiden Händen gerade nach oben ziehen', 'zu zweit: Einer zieht am Helm, der andere hält die Schultern fest', 'zu zweit: Einer stabilisiert Kopf und Unterkiefer, der andere zieht den Helm ab'], [3], 'Der zweite Helfer weitet den Helm und zieht ihn kippend nach hinten ab, danach MILS. Abnehmen bei Bewusstseinsstörung, Atemproblemen oder Erbrechen.', 'TF10'],
  ['tf10-org', 'Welche Aufgaben hat das ersteintreffende Rettungsmittel beim MANV?', ['SK IV an aussichtslose Patienten vergeben', 'Vorsichtung mit nur lebensrettenden Sofortmaßnahmen', 'den schwersten Patienten sofort in die Klinik fahren', 'Lage erkunden und an die Leitstelle melden'], [1, 3], 'Zuerst Eigenschutz. Die Lagemeldung nennt die Patientenzahl und fordert LNA / OrgL nach. Ohne Freigabe verlässt kein Patient die Einsatzstelle. SK IV vergibt nur ein Arzt.', 'TF10'],
  ['tf10-org', 'PRIOR: Ein Patient ist wach, atmet normal, hat einen guten Puls und starke Schmerzen im Bauch. Welche Farbe bekommt er?', ['rot', 'gelb', 'grün', 'blau'], [0], 'Starke Schmerzen am Körperstamm weisen auf eine innere Verletzung hin und führen bei PRIOR zu SK I.', 'PRIOR-Algorithmus, Notfallsanitäter – Retten Abb. 41.4'],
  ['tf10-org', 'Messerangriff mit mehreren Verletzten, der Täter ist noch nicht gefasst. Was gilt für den ersten RTW?', ['außerhalb des Gefahrenbereichs auf die Polizei warten', 'die Polizei führt den Einsatz', 'sofort zum nächsten Verletzten gehen', 'einen Behandlungsplatz direkt am Tatort aufbauen'], [0, 1], 'Im unsicheren Bereich arbeitet nur die Polizei.', 'Notfallsanitäter – Retten Kap. 41.2'],
  ['tf10-org', 'Drei Bewohner einer Wohnung haben Kopfschmerzen und Übelkeit, die SpO₂ ist bei allen 99 %. Was tust du sofort?', ['alle sofort ins Freie bringen', 'die Feuerwehr nachfordern', 'in der Wohnung ein 12-Kanal-EKG schreiben', 'Kohlenmonoxid ausschließen, weil die SpO₂ gut ist'], [0, 1], 'Gleiche Beschwerden bei mehreren Personen: an CO denken. Die SpO₂ täuscht.', 'BPR Basismaßnahmen S. 73; SAA Sauerstoff S. 68'],
  ['tf10-komm', 'Ein Sohn schreit: „Das hat ja ewig gedauert!“ Welche Antwort entschärft die Lage am besten?', ['„Sie hatten große Angst um Ihre Mutter. Wir sind jetzt da.“', '„Wir sind so schnell gefahren, wie es ging. Beschweren Sie sich woanders.“', '„Beruhigen Sie sich erst einmal.“', '„Dafür ist die Leitstelle zuständig.“'], [0], 'Das Gefühl hinter dem Vorwurf ansprechen und zeigen, dass geholfen wird.', 'Prüfungswissen Kap. 16.2–16.3'],
  ['tf10-komm', 'Welche Sätze helfen einem fünfjährigen Kind vor dem Blutzuckertest?', ['„Das piekst einmal kurz.“', '„Welchen Finger möchtest du mir geben?“', '„Das tut überhaupt nicht weh.“', '„Große Kinder weinen nicht.“'], [0, 1], 'Ehrlich bleiben und eine kleine Wahl lassen.', 'Notfallsanitäter – Retten Tab. 12.6'],
  ['tf10-komm', 'Was hilft im Gespräch mit einer gehörlosen Patientin?', ['ihr Gesicht zuwenden und Blickkontakt halten', 'Wichtiges aufschreiben', 'sehr laut sprechen', 'nur mit dem Begleiter reden'], [0, 1], 'Schreien verzerrt das Mundbild. Gesprochen wird immer mit der Patientin.', 'Notfallsanitäter – Retten Kap. 12.4.2'],
  ['tf10-komm', 'Nach einer erfolglosen Reanimation sitzt die Ehefrau stumm da und zeigt keine Gefühle. Wie deutest du das?', ['als normale Schockreaktion', 'als Zeichen, dass ihr der Tod egal ist', 'als psychiatrischen Notfall', 'als Hinweis auf eine Straftat'], [0], 'Die Betäubung schützt vor überwältigenden Gefühlen. Nicht allein lassen.', 'Notfallsanitäter Heute Kap. 45.1.5'],
  ['tf10-komm', 'Wie sagt man einem Kind, dass sein Vater gestorben ist?', ['„Papa ist tot. Sein Herz schlägt nicht mehr.“', '„Papa ist eingeschlafen.“', '„Papa ist auf einer langen Reise.“', '„Das erklärt dir später jemand.“'], [0], 'Klare Worte. Umschreibungen wie „eingeschlafen“ machen Angst vor dem Schlafen.', 'Notfallsanitäter Heute Kap. 45; Grundlagenwissen'],
  ['tf10-komm', 'Der Notarzt ordnet eine Dosis an, die dir zu hoch erscheint. Was tust du?', ['sofort ruhig nachfragen und den Grund nennen', 'bei Gefahr klar „Stopp“ sagen', 'das Medikament geben und nichts sagen', 'erst nach dem Einsatz etwas sagen'], [0, 1], 'Speak-up gilt unabhängig vom Rang.', 'Notfallsanitäter – Retten Kap. 9 und 12.2'],
  ['tf10-funk', 'Welche Statusmeldung passt, wenn du mit dem Patienten in die Klinik losfährst?', ['Status 7', 'Status 3', 'Status 4', 'Status 1'], [0], 'Status 7 = einsatzgebunden, Patient im Fahrzeug. In der Klinik folgt Status 8.', 'Notfallsanitäter – Retten Tab. 15.5'],
  ['tf10-funk', 'Du brauchst für einen bewusstlosen Patienten sofort einen Notarzt, der Funk ist stark belegt. Was drückst du im Digitalfunk?', ['Status 0 (dringender Sprechwunsch)', 'Status 5 (Sprechwunsch)', 'die Notruftaste', 'Status 6'], [0], 'Die Notruftaste ist für Gefahr für die Einsatzkräfte da.', 'Notfallsanitäter – Retten Kap. 15.3.3 und Tab. 15.5'],
  ['tf10-funk', 'Was unterscheidet DMO von TMO?', ['DMO funktioniert direkt von Gerät zu Gerät', 'DMO braucht kein Netz', 'im DMO hört die Leitstelle immer mit', 'DMO hat die größere Reichweite'], [0, 1], 'TMO läuft über Basisstationen, DMO nur auf kurze Entfernung.', 'Notfallsanitäter – Retten Tab. 15.1'],
  ['tf10-funk', 'Du rufst die Leitstelle über Funk. Wie lautet dein erster Satz?', ['„Leitstelle Musterstadt von Rotkreuz Musterstadt 1/83/2, kommen.“', '„Rotkreuz Musterstadt 1/83/2 an Leitstelle, bitte melden.“', '„Hallo Leitstelle, hier ist der RTW.“', '„Leitstelle, Ende.“'], [0], 'Zuerst der Gerufene, dann „von“ und der eigene Rufname, zum Schluss „kommen“.', 'Notfallsanitäter – Retten Kap. 15.3.2 (DV 810)'],
  ['tf10-funk', 'Ein Kollege filmt die Einsatzfahrt, im Video ist der Funk zu hören. Was gilt?', ['Das unbefugte Aufnehmen von Funkgesprächen ist strafbar', 'Auch das Weitergeben des Videos ist verboten', 'Es ist erlaubt, wenn keine Patienten zu sehen sind', 'Es ist erlaubt, wenn der Kanal privat ist'], [0, 1], 'Das nichtöffentlich gesprochene Wort ist geschützt.', '§ 201 StGB, § 5 TDDDG (Stand 23.12.2026)'],
  ['tf10-funk', 'Wer darf den BOS-Funk nutzen?', ['Polizei und Feuerwehr', 'der Rettungsdienst im öffentlichen Auftrag', 'jeder mit einem Funkgerät', 'die Presse bei Großeinsätzen'], [0, 1], 'BOS = Behörden und Organisationen mit Sicherheitsaufgaben.', 'Notfallsanitäter – Retten Kap. 15.1.3'],
  ['tf10-org', 'Was darf in der nichtärztlichen Vorsichtung nicht vergeben werden?', ['SK IV (blau, ohne Überlebenschance)', 'die Todesfeststellung', 'SK I (rot)', 'SK III (grün)'], [0, 1], 'Beides bleibt dem Arzt / LNA vorbehalten.', 'TF10'],
  ['tf10-org', 'Ein LKW trägt die Tafel „X423 / 1428“. Was bedeutet das?', ['X steht für einen unbekannten Stoff', 'Der Stoff reagiert gefährlich mit Wasser', 'X423 ist die UN-Nummer des Stoffes', '1428 ist die UN-Nummer des Stoffes'], [1, 3], 'Oben steht die Gefahrnummer (Kemler-Zahl), X warnt vor Wasser. UN 1428 = Natrium. Mit dem Wind im Rücken nähern, absperren (≥ 50 m / ≥ 100 m), Feuerwehr / Spezialkräfte.', 'TF10'],
  ['tf10-org', 'In welcher Reihenfolge dekontaminierst du bei der Spot-Dekontamination?', ['Augen → Nasen-Rachen-Raum → Wunden → Haut', 'Haut → Augen → Nasen-Rachen-Raum → Wunden', 'Nasen-Rachen-Raum → Wunden → Haut → Augen', 'Wunden → Augen → Haut → Nasen-Rachen-Raum'], [0], 'Kleidung vom sauberen zum kontaminierten Bereich hin aufschneiden, an den Wärmeerhalt denken.', 'TF10'],
  // ---------- tf10-psych (Schritt 39.5c, 20.12.2026) ----------
  ['tf10-psych', 'Was unterscheidet Eustress von Disstress?', ['Eustress steigert kurzfristig die Leistung und klingt danach ab', 'Disstress ist anhaltende Überforderung ohne ausreichende Erholung', 'Eustress tritt nur in der Freizeit auf', 'Disstress ist immer eine Krankheit'], [0, 1], 'Entscheidend ist das Verhältnis von Ressourcen zu Stressoren.', 'Themenabschnitt 3.9, Kap. 1'],
  ['tf10-psych', 'Ab wann musst du nach einem belastenden Einsatz an eine posttraumatische Belastungsstörung denken?', ['wenn Symptome länger als 4 Wochen anhalten', 'sobald jemand am Einsatzort weint', 'nach jedem Einsatz mit Toten', 'nur wenn körperliche Verletzungen vorliegen'], [0], 'Eine akute Belastungsreaktion klingt bei Einsatzkräften meist nach etwa 4 Tagen ab.', 'Themenabschnitt 3.9, Kap. 2'],
  ['tf10-psych', 'Welche Symptomgruppen bilden die Trias der PTBS?', ['Erschöpfung, Zynismus, nachlassende Leistung', 'Wiedererleben, Vermeidung, anhaltende Übererregung', 'Betäubung, Desorientierung, Herzrasen', 'Wiedererleben, Wahn, gesteigerter Antrieb'], [1], 'Wiedererleben = Intrusionen. PTBS: Symptome länger als 4 Wochen, sie braucht professionelle Therapie. Erschöpfung, Zynismus und Leistungsabfall sprechen für Burn-out, Betäubung direkt nach dem Ereignis für eine akute Belastungsreaktion.', 'Themenabschnitt 3.9, Kap. 2'],
  ['tf10-psych', 'Wann und wie lange findet ein Defusing statt?', ['etwa 3–8 Stunden nach dem Einsatz, 20–45 Minuten', 'frühestens nach 24 Stunden, 1–4 Stunden', 'noch an der Einsatzstelle, 5 Minuten', 'nach 4 Wochen, mehrere Tage'], [0], 'Frühestens nach 24 h und 1–4 h dauert das Debriefing.', 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'Welche Regeln gelten für ein SbE-Debriefing?', ['Die Wachleitung bekommt danach einen Bericht', 'Es findet direkt nach dem Einsatz statt', 'Die Teilnahme ist freiwillig', 'Es wird nichts aufgezeichnet'], [2, 3], 'Vertraulich, nur selbst am Einsatz Beteiligte, frühestens nach 24 Stunden. Schwer Belastete werden nicht in die Gruppe gedrängt; das Debriefing ist keine Psychotherapie.', 'Themenabschnitt 3.9, Kap. 3'],
  ['tf10-psych', 'An wen richtet sich die PSNV-B?', ['an Betroffene, Angehörige, Hinterbliebene und Zeugen', 'nur an Einsatzkräfte', 'nur an Notärzte', 'an die Leitstelle'], [0], 'PSNV-B: Kriseninterventionsteam / Notfallseelsorge; PSNV-E: Nachsorge für Einsatzkräfte (Peers, Einsatznachsorgeteams).', 'Themenabschnitt 3.9, Kap. 4'],
  ['tf10-psych', 'Ein Passant ist nach einem Unfall verwirrt, zittert und weint. Was tust du zuerst?', ['körperliche Ursachen ausschließen (<c>ABCDE, BZ)', 'sofort Midazolam zur Beruhigung', 'ihn allein lassen, bis er sich beruhigt', 'direkt PTBS diagnostizieren'], [0], 'Hypoglykämie, Hypoxie, SHT oder Intoxikation können eine psychische Reaktion vortäuschen. Die SAA sehen keine Sedierung bei isolierter psychischer Erregung vor.', 'Themenabschnitt 3.9, Kap. 5'],
  // ---------- tf10-engl (Schritt 39.6, 20.12.2026) ----------
  ['tf10-engl', 'Wie stellst du dich einem englischsprachigen Patienten als Notfallsanitäter vor?', ['„I’m a paramedic.“', '„I’m an EMT.“', '„I’m an emergency physician.“', '„I’m a nurse.“'], [0], 'EMT entspricht eher dem Rettungssanitäter; „emergency physician“ wäre ein Arzt.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 1'],
  ['tf10-engl', 'Was bedeutet „epistaxis“?', ['Nasenbluten', 'Bluterbrechen', 'Atemnot', 'Unterkühlung'], [0], 'epi- (auf) + -staxis (Tropfen). Bluterbrechen = hematemesis, Atemnot = dyspnea, Unterkühlung = hypothermia.', 'Themenabschnitt 3.9 Fachenglisch, Antwort-Block Frage 1.1'],
  ['tf10-engl', 'Ein Tourist klagt über Brustschmerz. Mit welcher englischen Frage klärst du das „R“ in OPQRST (region / radiation)?', ['„Does the pain spread anywhere?“', '„When did you last eat?“', '„Do you smoke?“', '„What makes the pain better?“'], [0], '„Do you smoke?“ gehört zu den Risk factors in SAMPLER, „What makes the pain better?“ zu Provocation / palliation.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 2.2'],
  ['tf10-engl', 'Welche englischen Begriffe stehen für „Krankenversicherung“?', ['liability insurance', 'health insurance', 'insurance claim', 'medical insurance'], [1, 3], 'Auch „sickness insurance“ ist möglich. Liability insurance = Haftpflichtversicherung, insurance claim = Schadensmeldung. Bei ausländischen Patienten Versicherung und Pass (Rechnungsadresse) dokumentieren.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 3'],
  ['tf10-engl', 'Der Patient spricht nur wenig Englisch. Wie fragst du am besten?', ['kurze ganze Sätze und geschlossene Fragen', 'sich das Verstandene bestätigen lassen', 'einzelne Wörter laut und deutlich („You pain?“)', 'Fachbegriffe, weil sie international gleich sind'], [0, 1], 'Langsam sprechen, Bildwörterbuch oder Übersetzungs-App dazunehmen. Stummelsprache und Fachjargon erzeugen ein Machtgefälle und Missverständnisse.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 4'],
  ['tf10-engl', 'Warum fragst du einen englischsprachigen Patienten mit Brustschmerz gezielt nach Mitteln gegen Erektionsstörungen („medication for erectile dysfunction“)?', ['PDE-5-Hemmer sind eine Kontraindikation für Glyceroltrinitrat (Nitro)', 'sie klärt die Allergien', 'sie ersetzt das 12-Kanal-EKG', 'sie ist nur für die Abrechnung wichtig'], [0], 'SAA Glyceroltrinitrat: KI bei Einnahme von PDE-5-Hemmern. Allergien und Medikamente immer vor einer SAA-Gabe abfragen.', 'Themenabschnitt 3.9 Fachenglisch, Kap. 3; SAA/BPR 2025 (SAA Glyceroltrinitrat)']
);

window.ET_LERN.karten.push(
  // ---------- tf10-recht ----------
  ['tf10-recht', 'Closed Loop – die 3 Schritte?', ['1. Name + klarer Auftrag (Wirkstoff, Konzentration, Dosis)', '2. Read-Back durch den Empfänger', '3. Sender bestätigt / korrigiert', 'Fehler: Anweisung in den Raum'], 'TF10'],
  ['tf10-recht', '10-for-10 – Ablauf?', ['„Stopp! 10-for-10!“', 'Fakten → Optionen / Risiken (Plan A / B) → Aufgaben → Re-Evaluation', 'jeder darf es fordern', 'Thoraxkompressionen laufen weiter'], 'TF10'],
  ['tf10-recht', 'Übergabe ISBAR und ATMIST?', ['ISBAR: Identität, Situation, Background, Assessment, Recommendation', 'ATMIST: Age, Time, Mechanism, Injuries, Symptoms, Treatment', 'nicht beim Umlagern, Blickkontakt, Read-Back'], 'TF10'],
  ['tf10-recht', 'Medikationssicherheit nach SAA?', ['6-R-Regel', 'DIVI-ISO-Aufkleber', '4-Augen-Prinzip / Doppelkontrolle', 'gesicherte Kommunikation (Anordnung wiederholen)'], 'SAA/BPR 2025, PDF-S. 40–41'],
  ['tf10-recht', 'BPR Aufklärung – Kernpunkte?', ['Indikation + Einwilligung rechtfertigen den Eingriff', 'höchstqualifizierter Anwesender, nennt Qualifikation', 'Grund, Nutzen, Risiken, Alternativen, Nachteile der Ablehnung', 'Ablehnung akzeptieren, NA / TNA, dokumentieren'], 'SAA/BPR 2025, PDF-S. 14–15'],
  ['tf10-recht', 'BPR Verweigerung – hohe Behandlungspflichtigkeit?', ['manifeste ABCDE-Problematik oder nicht auszuschließen', 'einwilligungsfähig: verschärfte Aufklärung, dann NA', 'nicht einwilligungsfähig: NA, Vertreter; keiner erreichbar: § 34 StGB / PsychKG', 'Formblatt, Zeugen, Kopie, 112 / 116 117 / HA'], 'SAA/BPR 2025, PDF-S. 17–18'],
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
  ['tf10-hyg', 'Schutzkleidung ablegen: In welcher Reihenfolge?', ['Handschuhe', 'Schutzkittel', 'Schutzbrille', 'Maske zuletzt', 'nach jedem Schritt Hände desinfizieren'], 'Universitätsmedizin Rostock, PSA an- und ablegen (09/2025)'],
  ['tf10-hyg', 'Infektionstransport – die Kategorien A, B, C1, C2, D (AWMF)?', ['A: kein Hinweis auf Infektion', 'B: beim Transport nicht übertragbar (z. B. HIV)', 'C1: ansteckend (z. B. offene Tuberkulose)', 'C2: besonders gefährlich (z. B. Ebola)', 'D: Patient selbst stark gefährdet'], 'Notfallsanitäter – Retten Tab. 22.7'],
  ['tf10-hyg', 'Medizinprodukte: unkritisch, semikritisch, kritisch – je ein Beispiel und die Aufbereitung?', ['unkritisch: Blutdruckmanschette – reinigen, desinfizieren', 'semikritisch: Laryngoskopspatel – reinigen, desinfizieren (Hitze)', 'kritisch: Schere, Pinzette – zusätzlich sterilisieren'], 'Notfallsanitäter – Retten Tab. 22.6'],
  ['tf10-hyg', 'BPR Sepsis – Screening und Ziele?', ['qSOFA: AF ≥ 22, RRsys ≤ 100, GCS < 15 – ab 2 Punkten', 'und / oder NEWS2 ≥ 5', 'Dehydratation abgrenzen', 'O₂ 92–96 %, Zugang, VEL bis MAP ≥ 65, Voranmeldung'], 'SAA/BPR 2025, PDF-S. 157'],
  ['tf10-hyg', 'Sepsis – Pathophysiologie?', ['fehlregulierte Wirtsantwort auf Infektion', 'NO → Vasodilatation (distributiver Schock)', 'Kapillarleck, Mikrothromben', 'Laktat > 2 mmol/l; qSOFA < 2 schließt nichts aus'], 'TF10'],

  ['tf10-recht', 'Rechtfertigender Notstand (§ 34 StGB): Welche vier Voraussetzungen?', ['gegenwärtige Gefahr für ein Rechtsgut (z. B. Leben)', 'nicht anders abwendbar', 'geschütztes Interesse überwiegt wesentlich', 'Tat ist ein angemessenes Mittel'], '§ 34 StGB'],
  ['tf10-recht', 'PsychKG NRW: Voraussetzungen einer Unterbringung gegen den Willen (§ 11)?', ['krankheitsbedingtes Verhalten', 'gegenwärtige, erhebliche Selbst- oder Fremdgefährdung', 'nicht anders abwendbar', 'fehlende Behandlungsbereitschaft allein genügt nicht'], '§ 11 PsychKG NRW (Fassung ab 01.07.2025)'],
  ['tf10-recht', 'Beweislast nach § 630h BGB: Was passiert bei fehlender Dokumentation?', ['nicht dokumentierte gebotene Maßnahme: es wird vermutet, dass sie unterblieben ist', 'Aufklärung und Einwilligung muss die Behandlungsseite beweisen', 'Dokumentation 10 Jahre aufbewahren (§ 630f)'], '§§ 630f, 630h BGB'],
  // 1.166.0: Klausur 3
  ['tf10-haft', 'Wann darfst du Patientendaten trotz Schweigepflicht weitergeben (Beispiele)?', ['Einwilligung oder mutmaßliche Einwilligung', 'an Mitbehandelnde, soweit nötig', 'gesetzliche Meldepflicht oder Befugnis (IfSG, § 4 KKG)', 'Notstand (§ 34 StGB)'], '§§ 34, 203 StGB; § 4 KKG'],
  ['tf10-haft', 'In welchen drei Stufen wird geprüft, ob eine Tat strafbar ist?', ['Tatbestand: passt auf ein Strafgesetz', 'Rechtswidrigkeit: kein Rechtfertigungsgrund (Einwilligung, Notwehr, Notstand)', 'Schuld: persönlich vorwerfbar'], 'StGB; Grundlagenwissen'],
  ['tf10-haft', 'Einfache und grobe Fahrlässigkeit: Was ist der Unterschied?', ['einfach: erforderliche Sorgfalt verletzt, kein besonders schwerer Vorwurf', 'grob: naheliegende Überlegungen nicht angestellt, die jedem hätten einleuchten müssen', 'Folge: Regress nach Art. 34 GG nur bei Vorsatz oder grober Fahrlässigkeit'], '§ 276 BGB; Art. 34 GG; Notfallsanitäter Heute, PDF-S. 1377'],
  ['tf10-haft', 'Wie lange kann ein Patient wegen eines Gesundheitsschadens Schadensersatz verlangen?', ['3 Jahre ab Ende des Jahres, in dem er Schaden und Verantwortlichen kennt', 'höchstens 30 Jahre nach dem Ereignis'], '§§ 195, 199 BGB'],
  ['tf10-rdrecht', 'Massenanfall: Wer führt medizinisch, wer organisatorisch, wer den Gesamteinsatz?', ['LNA: medizinisch (Sichtung, Reihenfolge)', 'OrgL: organisatorisch (Fahrzeuge, Personal, Raum)', 'Einsatzleitung der Feuerwehr: Gesamteinsatz'], '§ 7 RettG NRW; § 33 BHKG NRW'],
  ['tf10-rdrecht', 'Was ist der Unterschied zwischen Krisenstab und Einsatzleitung?', ['Krisenstab: administrativ-organisatorisch (z. B. Räumung, Notunterkünfte, Information)', 'Einsatzleitung: operativ-taktisch (Kräfte vor Ort führen)', 'beide unter Führung von Landrat bzw. Oberbürgermeister'], '§§ 35–37 BHKG NRW'],
  ['tf10-rdrecht', 'Was ist der Unterschied zwischen Katastrophenschutz und Zivilschutz?', ['Katastrophenschutz: große Schadenslagen im Frieden, Ländersache (NRW: Kreise und kreisfreie Städte)', 'Zivilschutz: Schutz vor Kriegseinwirkungen, Aufgabe des Bundes'], '§ 1 BHKG NRW; § 1 ZSKG; Art. 73 GG'],
  ['tf10-rdrecht', 'Welche Aufgaben hat die Leitstelle nach dem RettG NRW?', ['nimmt den Notruf 112 an und lenkt die Einsätze', 'führt den Nachweis freier Behandlungskapazitäten', 'fordert Hilfe bei Nachbarkreisen an und leistet sie'], '§ 8 RettG NRW; § 28 BHKG NRW'],
  // 1.167.0: Klausur 3
  ['tf10-arbeit', 'Welche Pausen und welche Höchstarbeitszeit nennt das Arbeitszeitgesetz?', ['8 Stunden am Werktag, 10 mit Ausgleich', 'Pause: 30 Minuten bei mehr als 6, 45 Minuten bei mehr als 9 Stunden', 'nie länger als 6 Stunden ohne Pause'], '§§ 3, 4 ArbZG'],
  ['tf10-arbeit', 'Welche drei Bestandteile braucht eine Abmahnung?', ['Fehlverhalten genau beschreiben (was, wann, wo)', 'rügen und zu richtigem Verhalten auffordern', 'Kündigung im Wiederholungsfall androhen'], 'Rechtsprechung; Grundlagenwissen'],
  ['tf10-arbeit', 'Wie haftet ein Arbeitnehmer gegenüber dem Arbeitgeber für einen Schaden, z. B. am RTW?', ['leichteste Fahrlässigkeit: gar nicht', 'mittlere: anteilig', 'grobe Fahrlässigkeit oder Vorsatz: in der Regel voll'], 'BAG-Rechtsprechung; § 619a BGB'],
  ['tf10-arbeit', 'Was musst du bei einer Krankmeldung beachten?', ['Arbeitgeber unverzüglich informieren, auch über die voraussichtliche Dauer', 'länger als 3 Kalendertage: spätestens am folgenden Arbeitstag ärztlich feststellen lassen', 'Entgelt läuft bis zu 6 Wochen weiter'], '§§ 3, 5 EntgFG'],
  ['tf10-qm', 'Was bedeuten Struktur-, Prozess- und Ergebnisqualität?', ['Struktur: Voraussetzungen (Personal, Fahrzeuge, Geräte)', 'Prozess: wie gearbeitet wird (Abläufe, SAA/BPR)', 'Ergebnis: was dabei herauskommt (Zustand, Überleben, Zufriedenheit)'], 'Prüfungswissen, PDF-S. 385–386'],
  ['tf10-qm', 'Wofür brauchst du ein vollständiges Einsatzprotokoll (vier Aufgaben)?', ['Weiterbehandlung in der Klinik', 'Beweis', 'Abrechnung', 'Qualitätssicherung'], '§§ 630f, 630h BGB; § 7a RettG NRW'],
  ['tf10-qm', 'Welche Grundsätze der DSGVO gelten für Patientendaten?', ['rechtmäßig und transparent', 'zweckgebunden und so wenig wie nötig', 'richtig und nur so lange wie nötig', 'vor Verlust und fremdem Zugriff geschützt'], 'Art. 5 DSGVO'],
  ['tf10-qm', 'Was ist der Unterschied zwischen Verfahrensanweisung und Checkliste?', ['Verfahrensanweisung (SOP): beschreibt den Ablauf genau, z. B. SAA oder Desinfektion', 'Checkliste: hilft beim Abarbeiten, z. B. Fahrzeugcheck'], 'Prüfungswissen, PDF-S. 396–398'],
  // 1.168.0: Klausur 3
  ['tf10-wirt', 'Wie berechnest du die Kosten eines Einsatzes?', ['Vorhaltekosten im Jahr ÷ Zahl der Einsätze', '+ variable Kosten je Einsatz', 'auf dem Land höher, weil sich die Vorhaltung auf weniger Einsätze verteilt'], 'Notfallsanitäter Heute, PDF-S. 1339'],
  ['tf10-wirt', 'Aus welchen drei Teilen besteht die medizinische Notfallrettung nach § 30 SGB V?', ['Notfallmanagement (Notruf, Vermittlung, telefonische Anleitung)', 'notfallmedizinische Versorgung vor Ort und unterwegs', 'Notfalltransport'], '§ 30 SGB V (seit 18.12.2026)'],
  ['tf10-wirt', 'Effektivität und Effizienz: Was ist der Unterschied?', ['Effektivität: Wird das Ziel erreicht?', 'Effizienz: Wie viel Aufwand braucht das Ergebnis?'], 'Notfallsanitäter Heute, PDF-S. 1339'],
  ['tf10-gesund', 'Wann 112, wann 116 117?', ['112: Lebensgefahr oder drohende schwere Schäden', '116 117: ärztlicher Bereitschaftsdienst, wenn es nicht lebensbedrohlich ist, aber nicht bis zur Sprechstunde warten kann'], '§§ 30, 75 SGB V'],
  ['tf10-gesund', 'Was unterscheidet die gesetzliche von der privaten Krankenversicherung?', ['Beitrag: gesetzlich nach Einkommen, privat nach Alter, Gesundheit und Tarif', 'Familie: gesetzlich oft beitragsfrei, privat zahlt jede Person', 'Abrechnung: gesetzlich direkt mit der Kasse, privat Rechnung an den Patienten'], 'SGB V; § 192 VVG'],
  ['tf10-gesund', 'Notarztsystem und Paramedic-System: Was sind die Vor- und Nachteile?', ['Notarzt: ärztliches Können vor Ort, aber teuer und knapp', 'Paramedic: schnell und selbstständig, braucht lange Ausbildung und medizinische Aufsicht'], 'Notfallsanitäter Heute, Kap. 51 (Stand 2020)'],
  ['tf10-beruf', 'Wie hat sich der Beruf entwickelt (1977, 1989, 2014, 2021)?', ['1977: Rettungssanitäter, 520 Stunden', '1989: Rettungsassistent, zwei Jahre', '2014: Notfallsanitäter, drei Jahre', '2021: § 2a NotSanG'], 'Notfallsanitäter Heute, PDF-S. 99–101; NotSanG'],
  ['tf10-beruf', 'Welche vier Kompetenzen brauchst du im Beruf?', ['Fachkompetenz: Wissen und Können', 'Methodenkompetenz: planvoll vorgehen', 'Sozialkompetenz: Umgang mit anderen', 'Personalkompetenz: Umgang mit sich selbst'], 'Notfallsanitäter Heute, Kap. 3.2'],
  // ---------- tf10-org ----------
  ['tf10-org', 'BPR Basismaßnahmen – Gefahren?', ['dynamisch beurteilen: Anfahrt, 50 m, Aufstellung, Einsatz', 'AAAA-C-EEEE + Wasser, Wetter, Verkehr, Dunkelheit', 'Ursache bekämpfen / Wirkung unterbrechen / Objekt entfernen', 'unkalkulierbar → Rückzug'], 'SAA/BPR 2025, PDF-S. 73–74'],
  ['tf10-org', 'Lagerung – wer wie?', ['Dyspnoe / Lungenödem: OK hoch', 'Volumenmangel: Beine hoch – außer 5 B', 'Schwangere: Linksseitenlage 15–30°', 'arterieller Verschluss tief, Thrombose hoch'], 'TF10'],
  ['tf10-org', 'Rettungsmittel – Normen?', ['DIN EN 1789: A KTW, B Notfall-KTW, C RTW', 'NEF: DIN 75079, kein Transport', 'RTH Primär, ITH Verlegung'], 'TF10'],
  ['tf10-org', 'RTH – Sicherheitsregeln?', ['Landefläche ca. 25 × 25 m, lose Teile sichern', 'nur von vorn nach Handzeichen', 'nie von hinten (Heckrotor)', 'am Hang von der Talseite'], 'TF10'],
  ['tf10-org', 'Tourniquet und Beckenschlinge nach SAA?', ['Tourniquet: 5–10 cm proximal, gelenkfern, nicht über Kleidung, Uhrzeit', 'zuziehen bis Blutung steht – sonst venöse Stauung', 'Beckenschlinge: Höhe Trochanter major, Knie fixiert, leicht innenrotiert'], 'SAA/BPR 2025, PDF-S. 29–30'],
  ['tf10-org', 'Rettungstechnik – Grenzen?', ['Rautek nur bei akuter Lebensgefahr', 'KED nur beim stabilen Patienten', 'Schaufeltrage: Kopfteil zuerst zu, zuletzt auf', 'schweres SHT: keine starre HWS-Orthese (S3)'], 'TF10'],
  ['tf10-org', 'MANV – erstes Rettungsmittel?', ['Eigenschutz, Lage erkunden', 'Lagemeldung: Anzahl, Gefahren, Kräfte, LNA / OrgL', 'Gehfähige sammeln, Vorsichtung, nur Sofortmaßnahmen', 'Raum ordnen, Kräfte einweisen'], 'TF10'],
  ['tf10-org', 'PRIOR: Welche Befunde führen zu „rot“?', ['lebensbedrohende Blutung', 'A: bewusstlos, Atemweg verlegt', 'B: Atemstörung – C: Kreislaufstörung', 'D: Bewusstseinsstörung', 'E: starke Schmerzen am Körperstamm'], 'PRIOR-Algorithmus, Notfallsanitäter – Retten Abb. 41.4'],
  ['tf10-org', 'Amok oder Messerangriff: Welche drei Bereiche gibt es, und wer darf hinein?', ['unsicher (rot): nur Polizei', 'teilsicher (gelb): Rettungsdienst nur auf Weisung der Polizei', 'sicher (grün): Rettungsdienst'], 'Notfallsanitäter – Retten Kap. 41.2.2'],
  ['tf10-komm', 'Die vier Seiten einer Nachricht nach Schulz von Thun?', ['Sachinhalt', 'Selbstoffenbarung', 'Beziehung', 'Appell'], 'Prüfungswissen Kap. 16.2.3'],
  ['tf10-komm', 'Vier Basisregeln der Psychischen Ersten Hilfe?', ['sagen, dass du da bist, wer du bist und was geschieht', 'vor Zuschauern abschirmen', 'vorsichtig Körperkontakt suchen', 'sprechen und zuhören'], 'Lasogga und Gasch, in: Notfallsanitäter Heute Kap. 9.3'],
  ['tf10-komm', 'Womit zeigst du aktives Zuhören?', ['ausreden lassen, Blickkontakt', 'nachfragen', 'mit eigenen Worten wiederholen', 'Gefühle ansprechen'], 'Notfallsanitäter – Retten Kap. 11.6.2'],
  ['tf10-komm', 'KASPERLE: Wofür stehen die Buchstaben beim Umgang mit Kindern?', ['K: Kontakt aufnehmen – A: Ablenkung', 'S: Situation erklären – P: Personen einbeziehen', 'E: Entscheidungen lassen – R: Ruhe bewahren', 'L: Lieblingstier – E: ernst nehmen, ehrlich bleiben'], 'Notfallsanitäter – Retten Tab. 12.6'],
  ['tf10-komm', 'Fünf Sterbephasen nach Kübler-Ross?', ['Nicht-wahrhaben-Wollen', 'Zorn', 'Verhandeln', 'Depression', 'Zustimmung'], 'Notfallsanitäter Heute Kap. 45.1.4'],
  ['tf10-komm', 'Worauf achtest du im Gespräch mit einem Menschen mit Demenz?', ['von vorn ansprechen, Blickkontakt', 'kurze Sätze, eine Frage nach der anderen', 'nicht korrigieren oder streiten, Gefühl aufnehmen', 'Bezugsperson einbeziehen'], 'Prüfungswissen Kap. 16.4.2; Notfallsanitäter Heute Kap. 9.3'],
  ['tf10-komm', 'Speak-up in drei Stufen?', ['Beobachtung nennen', 'Sorge äußern', '„Stopp, ich sehe eine Gefahr für den Patienten“'], 'Notfallsanitäter – Retten Kap. 9 und 12.2; Grundlagenwissen'],
  ['tf10-funk', 'Statusmeldungen 1 bis 4: Was bedeuten sie?', ['1: einsatzbereit über Funk', '2: einsatzbereit auf der Wache', '3: Einsatz übernommen', '4: am Einsatzort'], 'Notfallsanitäter – Retten Tab. 15.5'],
  ['tf10-funk', 'Statusmeldungen 5 bis 8 und 0: Was bedeuten sie?', ['5: Sprechwunsch', '6: nicht einsatzbereit', '7: einsatzgebunden (Patient im Fahrzeug)', '8: bedingt verfügbar (am Zielort)', '0: dringender Sprechwunsch'], 'Notfallsanitäter – Retten Tab. 15.5'],
  ['tf10-funk', 'TMO und DMO: Wann nutzt du was?', ['TMO: über das Netz, zur Leitstelle', 'DMO: direkt von Gerät zu Gerät, an der Einsatzstelle oder im Funkloch', 'im DMO hört die Leitstelle nicht mit'], 'Notfallsanitäter – Retten Tab. 15.1'],
  ['tf10-funk', 'Aus welchen Teilen besteht ein Funkgespräch?', ['Anruf: Gerufener – „von“ – eigener Rufname – „kommen“', 'Antwort: „hier“ – Rufname – „kommen“', 'Nachricht, Bestätigung mit „verstanden“', 'Schluss mit „Ende“'], 'Notfallsanitäter – Retten Kap. 15.3.2 (DV 810)'],
  ['tf10-funk', 'Wann darfst du die Notruftaste am Funkgerät drücken, und wie sprichst du den Notruf?', ['nur bei Gefahr für Leib oder Leben der Einsatzkräfte', '3-mal „mayday“, „hier“ + Rufname', 'Standort und Lage', '„mayday, kommen“'], 'Notfallsanitäter – Retten Kap. 15.3.3'],
  ['tf10-funk', 'Voranmeldung in der Klinik nach SAA/BPR: Wofür steht ZOABCDE?', ['Z: Zeiten (Ankunft)', 'O: Opening – Alter, Ereignis, Verdachtsdiagnose, Dringlichkeit', 'A bis D: Befunde nach ABCD', 'E: Extras, z. B. Gerinnungshemmer, Infektion'], 'SAA/BPR 2025 S. 82'],
  ['tf10-org', 'MANV – Raumordnung und Führung?', ['Gefahrenbereich → Patientenablage → Behandlungsplatz → Bereitstellungsraum', 'LNA: medizinisch, Transportprioritäten', 'OrgL: Organisation, Taktik', 'Abfahrt nur mit Freigabe'], 'TF10'],
  ['tf10-org', 'Warntafel und GAMS?', ['oben Kemler-Zahl, unten UN-Nummer; X = kein Wasser', 'keine Tafel ≠ kein Gefahrgut; leere Tafel = mehrere Stoffe', 'GAMS: Gefahr erkennen, Absperren (50 / 100 m), Menschenrettung, Spezialkräfte'], 'TF10'],
  ['tf10-org', 'CBRN-Verdacht – was tun?', ['mehrere Personen mit gleichen Symptomen = CBRN annehmen', 'Abstand 50–100 m, Wind im Rücken, nachalarmieren', 'Spot-Dekon: Augen → Nase / Rachen → Wunden → Haut', 'nie kontaminiert in den RTW'], 'TF10'],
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
