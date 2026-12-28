/* Themenfeld 4: EKG-Diagnostik & kardiozirkulatorische Notfälle – ausgearbeitet am 21.11.2026
 * (Lernseiten, Quizfragen, Karteikarten). Aufbau siehe .claude/skills/themenfeld/SKILL.md.
 * Seitenangaben = PDF-Seiten. Bei Abweichungen gilt die SAA/BPR 2025.
 * Lückenprüfung 10.12.2026 gegen Sources/Themenfelder/Themenfeld_4_ EKG-Diagnostik & Kardiozirkulatorische Notfälle.pdf
 * (29 PDF-S.: Block 1 EKG I S. 3–6, Block 2 EKG II S. 7–10, Block 3 Brady S. 11–14, Block 4 Tachy S. 15–18,
 * Block 5 Hyperkaliämie S. 19–22, Block 6 ACS/kardiogener Schock S. 23–26, Block 7 Gefäß/Hochdruck S. 27–29).
 * Ergänzt: STEMI-mV-Kriterien, Lagetypen/Schenkelblöcke/Sgarbossa, Schrittmacher-Fehlfunktionen, Bradykardie- und
 * Tachykardie-Tabellen, Hyperkaliämie, Killip/Rechtsherzinfarkt/Stanford, kardiogener Schock (S3) – je Lernseite
 * ein neuer Abschnitt, +30 Quizfragen, +22 Karten. Geprüft gegen SAA/BPR 2025 (S. 33–35, 43, 45, 49, 55–56, 62, 67, 70,
 * 114–117, 120, 131–132, 137–140). Abweichungen im Kompendium (App lehrt SAA/BPR): O₂-Ziel 94–98 % (BPR ACS 94–96 %,
 * sonst SAA 92–96 %); ASS oral 150–300 mg (SAA 200 mg); Morphin-KI „GCS < 14, RR < 90“ und „alle 3–5 min“ (SAA: Sopor/
 * Koma, Atemdepression; alle 3–4 min); Epinephrin Bradykardie „2–10 µg/min, Perfusor 12–60 ml/h, bis HF > 50“ (SAA 5 µg
 * jede Minute, Perfusor 30 ml/h, bis adäquater Anstieg); Schrittmacher „25–30 mA, 5–10-mA-Schritte, +10–15 mA, 60–80/min“
 * (SAA 70/min, 25 mA, +10 mA, dann +15 mA); Kardioversion „70–120 J / 120–150 J, eskalierend“ (SAA Erwachsene 150 J,
 * ggf. 2× wiederholen); „SAA Kalziumglukonat“, „BPR Hyperkaliämie“, Salbutamol 10–20 mg (gibt es in der SAA/BPR 2025
 * nicht – Notarzt/Klinik); hypertensiver Notfall „max. 20–25 %“ (BPR 20 %); Nitro „ab RRsys > 120“ (SAA-KI < 100);
 * Heparin beim arteriellen Verschluss „nach Notarzt-Konsultation“ (BPR: NotSan-Maßnahme); Sgarbossa mit Punktwert ≥ 3
 * (Punkte = Original-Score; modifizierte Zeichen: eines reicht). Fehler im eigenen Bestand korrigiert: „kein Nitro bei
 * RRsys < 90“ → < 100 (SAA Glyceroltrinitrat). */
window.ET_LERN.quellen.TF4 = 'Themenfeld-4-Kompendium (Sources/Themenfelder)';
window.ET_LERN.themen.push(
  // ======================= 4.1 Systematische EKG-Befundung =======================
  {
    sub: 'tf4-ekg', stand: '23.12.2026',
    kurz: 'Ein EKG wird **immer in derselben Reihenfolge** befundet, damit nichts übersehen wird. Im Einsatz zählt vor allem: Rhythmus und Frequenz sicher erkennen, **Ischämie- und Infarktzeichen** finden und das 12-Kanal-EKG beim Brustschmerz **innerhalb von 10 Minuten** schreiben und an die PCI-Klinik übertragen.',
    abschnitte: [
      { t: 'Checkliste: in dieser Reihenfolge befunden', p: [
        '**1. Rhythmus:** P-Wellen suchen, denen in gleichen Abständen QRS-Komplexe folgen. Sinusrhythmus: positive P-Wellen in I, II und III. Vor allem in V1–V3 nach Vorhoferregungen suchen.',
        '**2. Lagetyp:** größte R-Zacke in I → Linkstyp, in II → Indifferenz-/Steiltyp, in III → Rechtstyp.',
        '**3. Herzfrequenz:** normal 60–100/min. Den Wert des EKG-Computers immer selbst prüfen.',
        '**4. Zeiten:** P-Welle < 100 ms, PQ < 200 ms, QRS < 110 ms (ab 120 ms „breit“), QT frequenzabhängig.',
        '**5. Erregungsrückbildung:** ST-Strecke gegen die isoelektrische Linie (T-P-Strecke) beurteilen; Hebungen/Senkungen > 1 mm sind auffällig. Negative T-Wellen beschreiben.',
        '**6. Narben:** Q-Zacken ab 40 ms Breite sind pathologisch. R-Progression: R wächst von V1 nach V6, spätestens in V4 ist R größer als S.'
      ], q: 'Die 50 wichtigsten Fälle EKG, Checkliste, PDF-S. 9' },
      { t: 'Ischämie- und Infarktzeichen', p: [
        '**Hohe, spitze T-Welle** = frühestes Infarktzeichen (Stadium 0). DD: Hyperkaliämie (ab ca. 6–7 mmol/l), Vagotonie, Bradykardie.',
        '**ST-Hebung** in zwei benachbarten Ableitungen mit **spiegelbildlicher Senkung** → STEMI. Lokalisation: inferior II, III, aVF · anterior V1–V4 · lateral I, aVL, V5, V6.',
        '**OMI (okklusiver Myokardinfarkt):** alle EKG-Bilder, die einen akuten Koronarverschluss zeigen – neben ST-Hebungen z.B. **De-Winter-T-Wellen**, **Wellens-Syndrom** und modifizierte **Sgarbossa-Zeichen** im kompletten LSB. Behandlung wie STEMI.',
        '**Neu aufgetretener Schenkelblock** bei Brustschmerz ist ein ACS-Hinweis.'
      ], q: 'SAA/BPR 2025, BPR ACS, PDF-S. 116–117; Die 50 wichtigsten Fälle EKG, PDF-S. 66' },
      { t: 'EKG kleben: 12-Kanal, rechts und hinten', tab: [
        ['Elektrode', 'Position'],
        ['Extremitäten', 'rot rechter Arm · gelb linker Arm · grün linkes Bein · schwarz rechtes Bein'],
        ['V1 / V2', '4. Zwischenrippenraum, rechts / links direkt neben dem Brustbein'],
        ['V4', '5. Zwischenrippenraum, linke Medioklavikularlinie'],
        ['V3', 'genau zwischen V2 und V4'],
        ['V5 / V6', 'auf Höhe von V4: vordere / mittlere Axillarlinie'],
        ['V7 / V8 / V9 (hinten)', 'auf Höhe von V4: hintere Axillarlinie / Mitte des Schulterblatts / neben der Wirbelsäule'],
        ['V4R / V3R (rechts)', '5. Zwischenrippenraum, **rechte** Medioklavikularlinie / zwischen V1 und V4R']
      ], p: [
        'Zuerst **V1, V2 und V4** kleben, danach ergeben sich die anderen. Häufiger Fehler: V1 und V2 zu hoch.',
        '**Hinterwandinfarkt:** ST-Hebung in II, III, aVF → **rechts** kleben (rechter Ventrikel betroffen?). ST-Senkung in V2–V4 → **hinten** kleben (V7–V9). Dafür die Kabel von V4–V6 umstecken und die Ableitungen **auf dem Ausdruck von Hand umbenennen**.',
        '**Benachbarte Ableitungen** sehen dieselbe Herzwand: II, III, aVF = unten; I, aVL, V5, V6 = Seite; V1–V4 = vorn und Septum.'
      ], q: 'Notfallsanitäter Heute, Kap. 17 und 27.2, PDF-S. 392 und 689; BPR ACS, PDF-S. 117' },
      { t: 'Erweiterte Ableitungen (BPR ACS)', tab: [
        ['Befund im 12-Kanal-EKG', 'Zusätzlich ableiten', 'Gesucht'],
        ['ST-Senkungen in V2–V4', 'V7–V9', 'posteriorer (Hinterwand-)Infarkt'],
        ['ST-Hebungen in II, III, aVF', 'V2R–V4R', 'rechtsventrikuläre Beteiligung'],
        ['unklarer Verlauf / neue Beschwerden', 'Verlaufs-EKG ca. alle 15 min', 'dynamische Veränderungen']
      ], q: 'SAA/BPR 2025, BPR ACS, PDF-S. 117' },
      { t: 'Schrittmacher-EKG', p: [
        '**Spikes** = elektrische Impulse des Schrittmachers. Folgt jedem Spike eine Herzaktion, spricht man von **Capture**.',
        '**Kammerstimulation** (Elektrode in der rechten Ventrikelspitze) erzeugt **breite QRS-Komplexe wie beim Linksschenkelblock**; die ST-Veränderungen sind Folge der Stimulation und kaum beurteilbar.',
        '**Code aus drei Buchstaben:** 1. Ort der Stimulation, 2. Ort der Wahrnehmung (A = Vorhof, V = Ventrikel, D = beide), 3. Betriebsart (0 = keine Wahrnehmung, I = Inhibition, T = Triggerung, D = beides).',
        'Häufige Modi: **AAI** (Vorhof-Schrittmacher), **VVI** (Ein-Kammer), **DDD** (Zwei-Kammer, AV-sequenziell).',
        'Immer mit **Puls und Klinik** vergleichen: Der Monitor zeigt die elektrische, nicht die mechanische Aktion.'
      ], q: 'Die 50 wichtigsten Fälle EKG, Fall 08 und 46, PDF-S. 46, 198; SAA Externe Schrittmacheranlage, PDF-S. 35' },
      { t: 'Im Einsatz', p: [
        'Bei **allen Rhythmusstörungen** 12-Kanal-EKG vor, ggf. während und nach einer Intervention; mindestens den Monitorstreifen ausdrucken.',
        'Zusätzlich **Puls tasten** (A. radialis oder A. carotis), um ein **peripheres Pulsdefizit** zu erkennen.',
        'ACS-Verdacht: 12-Kanal-EKG **innerhalb von 10 Minuten** nach Erstkontakt, **telemetrisch an die PCI-Klinik** übertragen.'
      ], q: 'SAA/BPR 2025, PDF-S. 116–117, 138' },
      { t: 'STEMI-Grenzwerte (ESC) und Lagetypen', tab: [
        ['Ableitung', 'ST-Hebung am J-Punkt in ≥ 2 benachbarten Ableitungen'],
        ['alle außer V2–V3', '**≥ 1 mm** (0,1 mV)'],
        ['V2–V3, Männer ≥ 40 J.', '**≥ 2 mm** (0,2 mV)'],
        ['V2–V3, Männer < 40 J.', '**≥ 2,5 mm** (0,25 mV)'],
        ['V2–V3, Frauen', '**≥ 1,5 mm** (0,15 mV)'],
        ['V7–V9 und V3R/V4R', '**≥ 0,5 mm** (0,05 mV)'],
        ['Überdrehter Linkstyp (I pos, II/III neg)', 'immer pathologisch: linksanteriorer Hemiblock, Z.n. Vorderwandinfarkt'],
        ['Überdrehter Rechtstyp / neuer Rechtstyp', 'linksposteriorer Hemiblock, **akute Rechtsherzbelastung (LAE)** – oder Elektroden vertauscht']
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 4, 7, 24 (ESC-Kriterien; die BPR ACS nennt keine mV-Werte)' },
      { t: 'Schenkelblöcke, Sgarbossa, Fehlerquellen', p: [
        '**Rechtsschenkelblock:** QRS ≥ 120 ms, **rSR’ (M-Form) in V1/V2**, breites S in I und V6. **Linksschenkelblock:** QRS ≥ 120 ms, breites, gekerbtes R in I, aVL, V5/V6, tiefes QS/rS in V1–V3 – die ST-Strecke ist sekundär verändert.',
        '**Modifizierte Sgarbossa-Zeichen** (LSB oder Schrittmacher): konkordante ST-Hebung ≥ 1 mm bei positivem QRS · konkordante ST-Senkung ≥ 1 mm in V1–V3 · diskordante ST-Hebung **≥ 25 % der vorangehenden S-Zacke**. **Ein** Zeichen reicht → OMI, behandeln wie STEMI (BPR ACS).',
        '**Rot und Gelb vertauscht:** Ableitung I wird negativ, aVR und aVL tauschen → falscher Rechtstyp. **V1/V2 zu hoch** (2./3. ICR) → falscher Schenkelblock/Brugada-Bild. **Kältezittern** → Pseudo-Vorhofflimmern; Heizdecke → 50-Hz-Artefakte.',
        '**Papiervorschub:** 50 mm/s → 1 mm = 0,02 s; 25 mm/s → 1 mm = 0,04 s. Wer ihn verwechselt, halbiert oder verdoppelt alle Zeiten.'
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 5, 8; BPR ACS, PDF-S. 117; Sgarbossa-Einzelheiten: Grundlagenwissen (nicht in deinen Quellen)' },
      { t: 'Schrittmacher-Fehlfunktionen und STEMI-Imitatoren', p: [
        '**Exit-Block (Capture-Verlust):** Spike ohne folgende Herzaktion – durch Ischämie, **Hyperkaliämie**, Sondendislokation, Batterieerschöpfung → BPR Instabile Bradykardie, ggf. externer Schrittmacher.',
        '**Undersensing:** Spikes fallen in Eigenaktionen, **Spike auf T** kann Kammerflimmern auslösen → Defibrillator bereit. **Oversensing:** Fremdsignale (Muskelzittern) hemmen den Schrittmacher → Pausen bis Asystolie.',
        'Defi-/Pacing-Elektroden mit **Abstand zum Aggregat** (SAA: „Abstand wahren“; Lehrbuch ca. 8 cm), bevorzugt anterior-posterior.',
        '**Perikarditis:** diffuse, muldenförmige ST-Hebungen, PQ-Senkungen, keine Spiegelbilder (außer aVR). **Aortendissektion Typ A** kann über den verlegten RCA-Abgang einen inferioren STEMI vortäuschen. **LAE:** S_I-Q_III, neuer RSB, negative T in V1–V3.'
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 5, 9–10; SAA Externe Schrittmacheranlage, PDF-S. 35; BPR Akutes Aortensyndrom, PDF-S. 114' }
    ],
    merke: [
      'Immer dieselbe Reihenfolge: Rhythmus → Lagetyp → Frequenz → Zeiten → ST/T → Q-Zacken und R-Progression.',
      'ST-Senkung in V2–V4 → V7–V9 ableiten. ST-Hebung inferior → V2R–V4R ableiten.',
      'OMI-Bilder (De-Winter, Wellens, Sgarbossa) werden wie ein STEMI behandelt.',
      'Breiter QRS mit Spike davor = Schrittmacher-Stimulation, kein Infarktbeweis.',
      'Monitorbild ≠ Kreislauf: Puls immer tasten.',
      'STEMI-Grenzen (ESC): 1 mm; V2–V3 je nach Alter/Geschlecht 1,5–2,5 mm; V7–V9 und rechts 0,5 mm.',
      'LSB oder Schrittmacher: modifizierte Sgarbossa-Zeichen – ein positives Zeichen reicht.'
    ],
    fallen: [
      'Den Computerbefund ungeprüft übernehmen – Frequenz und Zeiten immer selbst nachmessen.',
      '„Keine ST-Hebung, also kein Infarkt“ – auch OMI-Bilder, neue Schenkelblöcke und ST-Senkungen in V2–V4 (posteriorer Infarkt) zählen.',
      'Hohe, spitze T-Wellen übersehen: Sie sind das früheste Infarktzeichen, aber auch typisch für Hyperkaliämie.',
      'Ein normales EKG schließt ein ACS nicht aus – Verlaufs-EKG alle ca. 15 min bei weiterem Verdacht.',
      'Neuer überdrehter Rechtstyp beim Erwachsenen als Normvariante abtun – an Lungenembolie und vertauschte Elektroden denken.'
    ],
    abw: [
      { gilt: 'BPR ACS (modifizierte Sgarbossa-Zeichen): **ein positives Zeichen reicht**. Punkte gehören nur zum Original-Score.', lb: 'Sgarbossa „ab 3 Punkten“' }
    ],
    links: [['fall', 'stemi'], ['fall', 'rechtsherz'], ['fall', 'brady'], ['algo', 'brustschmerz'], ['ekg', 'rhythm']],
    quellen: ['Die 50 wichtigsten Fälle EKG, PDF-S. 9, 46, 66, 198', 'SAA/BPR 2025, PDF-S. 35, 116–117, 138']
  },
  // ======================= 4.2 Rhythmusstörungen & Elektrotherapie =======================
  {
    sub: 'tf4-rhythm', stand: '28.12.2026',
    kurz: 'Entscheidend ist nicht die Frequenz allein, sondern ob der Patient **instabil** ist. Instabile Bradykardie: **Atropin → Epinephrin → Schrittmacher**, bei **Asystoliegefahr** ohne Atropin direkt Epinephrin. Instabile Tachykardie mit Bewusstlosigkeit: **synchronisierte Kardioversion**. Medikamente gegen Tachykardien gibt nur der Notarzt.',
    abschnitte: [
      { t: 'Instabilitätszeichen (BPR Brady- und Tachykardie)', p: [
        '**Schock**, **Bewusstseinsstörung**, **Synkope**, **Myokardischämie**, **schwere Herzinsuffizienz** (= manifestes Lungenödem und/oder deutliche Halsvenenstauung).',
        'Bei der Bradykardie zusätzlich: **HF < 40/min**.',
        'Nicht jeder langsame oder schnelle Puls ist instabil – die Frequenztoleranz hängt von Alter und Vorerkrankungen ab. Stabil = meist kein Handlungszwang.',
        'Immer an **Ischämie als Ursache** denken und nach **reversiblen Ursachen** suchen (Hyperkaliämie, Hypovolämie, Hypoglykämie).'
      ], q: 'SAA/BPR 2025, BPR Instabile Bradykardie / Tachykardie, PDF-S. 137–140' },
      { t: 'Instabile Bradykardie: Stufenschema', tab: [
        ['Stufe', 'Maßnahme (SAA/BPR 2025)'],
        ['1', 'Basismaßnahmen, O₂ bedarfsgerecht, i.v.-Zugang, 12-Kanal-EKG'],
        ['2', '**Asystoliegefahr prüfen:** kürzliche Asystolie, AV-Block II° Mobitz, AV-Block III° mit breitem QRS, Pausen > 3 s. **Ja** → Schrittmacherelektroden sofort aufkleben, **kein Atropin**, weiter mit Stufe 4'],
        ['3', '**Nein** → **Atropin** 0,5 mg i.v., bei Teilwirkung Repetition nach 3–5 min, max. 3 mg; wirkungslos → keine weitere Gabe'],
        ['4', '**Epinephrin**: 1 mg in 100 ml NaCl 0,9 % (10 µg/ml), **0,5 ml = 5 µg jede Minute i.v.** bis HF ansteigt; alternativ Perfusor 30 ml/h'],
        ['5', '**Externer Schrittmacher** bei anhaltender Bewusstseinsstörung – mit Schmerztherapie']
      ], q: 'SAA/BPR 2025, PDF-S. 45, 49, 137–138' },
      { t: 'SAA Externe Schrittmacheranlage', p: [
        'Indikation: Bradykardie mit **Instabilität und Bewusstlosigkeit**. KI u.a.: bewusstseinsklarer, stabiler Patient.',
        'Elektroden **anterior-posterior** oder rechts-pectoral-apical; Abstand zu implantiertem Schrittmacher/ICD.',
        'Möglichst **Demand-Modus**, **Frequenz 70/min**, Start **25 mA**, in **10-mA-Schritten** steigern bis jede Stimulation beantwortet wird, dann **+15 mA** Sicherheitsüberschuss.',
        'Erfolg: sichere **Captures** und **tastbarer Puls** passend dazu. Analgesie nach BPR Schmerzen.'
      ], q: 'SAA/BPR 2025, PDF-S. 35' },
      { t: 'Instabile Tachykardie und SAA Kardioversion', p: [
        'Indikation Kardioversion: kardial bedingte Tachykardie mit **hämodynamischer Instabilität und Bewusstlosigkeit**. KI: **fehlende Bewusstlosigkeit, Sinustachykardie**.',
        '**Synchronisierter Modus** (Markierung der QRS-Komplexe beachten), Erwachsene **150 J**, ggf. zweimal wiederholen. Breitkomplex braucht eher mehr Energie.',
        'Erkennt der Sync-Modus bei sehr breiten QRS nichts: ggf. **manuelle Schockauslösung**.',
        'Regelmäßige **Breitkomplextachykardie (QRS > 120 ms)** = Kammertachykardie bis zum Beweis des Gegenteils.',
        'Stabile regelmäßige Schmalkomplextachykardie: **modifiziertes Valsalva** (Revert-Trial): Oberkörper erhöht ca. 15 s pressen (z.B. in Spritze pusten), dann flach hinlegen und Beine hoch.',
        '**Medikamentöse Tachykardie-Therapie bleibt dem Notarzt vorbehalten.**'
      ], q: 'SAA/BPR 2025, PDF-S. 34, 139–140' },
      { t: 'Hyperkaliämie – die wichtigste reversible Ursache', p: [
        'Folgen: **Sinusarrest, höhergradige AV-Blockierungen, ventrikuläre Ersatzrhythmen, Asystolie**.',
        'Verdacht nach **„EVA“**: passendes **E**KG (hohe spitze T-Wellen, später breiter QRS), **V**ormedikation, **A**namnese (z.B. Dialyse).',
        'Bei Hinweis auf Hyperkaliämie **kein Metoprolol**: Gefahr des **BRASH-Syndroms** (Bradykardie, Nierenversagen, AV-Block, Schock, Hyperkaliämie verstärken sich gegenseitig).'
      ], q: 'SAA/BPR 2025, PDF-S. 60, 138' },
      { t: 'Bradykarde Rhythmen im Vergleich', tab: [
        ['Rhythmus', 'EKG', 'Bedeutung'],
        ['Sinusbradykardie', 'P vor jedem QRS, PQ normal', 'oft vagal / Sportler, selten instabil'],
        ['AV-Block I°', 'PQ > 200 ms, jede P-Welle übergeleitet', 'meist harmlos'],
        ['AV-Block II° Wenckebach (Mobitz I)', 'PQ wird länger, bis ein QRS ausfällt', 'im AV-Knoten, meist gutartig; **Atropin wirkt meist**'],
        ['AV-Block II° Mobitz (Mobitz II)', 'PQ konstant, plötzlich fällt ein QRS aus', 'unterhalb des AV-Knotens – **Asystoliegefahr (BPR)**; **Atropin wirkt meist nicht**: Der Vagus erreicht den Block dort kaum. BPR: kein Atropin, direkt Epinephrin'],
        ['AV-Block III°, schmaler Ersatz', 'P und QRS unabhängig, HF ca. 40–50/min', 'Ersatz im AV-Knoten/His, Atropin kann wirken'],
        ['AV-Block III°, breiter Ersatz', 'P und QRS unabhängig, QRS breit, HF < 40/min', 'unterhalb His: **Atropin meist wirkungslos**, **Asystoliegefahr (BPR)** → kein Atropin, direkt Epinephrin, ggf. Schrittmacher']
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 12, 14; BPR Instabile Bradykardie, PDF-S. 137–138' },
      { t: 'Tachykarde Rhythmen, Sync und Notarzt-Medikamente', p: [
        '**Schmal und regelmäßig:** Sinustachykardie (**Bedarfstachykardie** bei Fieber, Volumenmangel, Sepsis – nie kardiovertieren, SAA-KI), AVNRT (150–220/min, plötzlicher Beginn), Vorhofflattern (Sägezahn, oft 150/min bei 2:1). **Schmal und unregelmäßig:** Vorhofflimmern.',
        '**Breit und regelmäßig:** VT bis zum Beweis des Gegenteils (BPR). **Breit und unregelmäßig:** polymorphe VT / **Torsade de pointes**, **FBI** (fast, broad, irregular = Vorhofflimmern bei WPW).',
        '**Sync** legt den Schock in die R-Zacke. Ein unsynchronisierter Schock bei VT mit Puls kann in die T-Welle fallen → Kammerflimmern. Viele Geräte schalten nach dem Schock auf asynchron zurück: **vor jedem weiteren Schock Sync prüfen** (SAA: gerätespezifische Besonderheiten beachten).',
        'Wechselnde QRS-Form (polymorphe VT): Sync findet keine R-Zacke → SAA: ggf. **manuelle Schockauslösung**; pulslos = Defibrillation nach BPR Reanimation.',
        '**Nur Notarzt** (BPR: medikamentöse Tachykardie-Therapie): Adenosin (AVNRT), Amiodaron (VT), Magnesium (Torsade), Ajmalin (FBI). Bei FBI **keine AV-Knoten-Blocker** (Adenosin, Betablocker, Verapamil) – Gefahr Kammerflimmern.'
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 15–18; SAA Kardioversion, PDF-S. 34; BPR Instabile Tachykardie, PDF-S. 139–140' },
      { t: 'Hyperkaliämie: EKG-Verlauf und Therapie (Notarzt/Klinik)', p: [
        'Mit steigendem Kalium: **spitze, schmalbasige T-Wellen** → PQ-Verlängerung, P-Abflachung, AV-Blöcke → P-Verlust, **breiter QRS** → **Sinuswelle**, Kammerflimmern, Asystolie. (Kompendium: Stadien ab ca. 5,5 / 6,5 / 7,5 / > 8,5 mmol/l – nur grobe Orientierung.)',
        'Hyperkaliämie-T: schmalbasig, symmetrisch, in vielen Ableitungen. Infarkt-T („Erstickungs-T“): breitbasig, regional.',
        'Ursachen: **ausgefallene Dialyse**, Niereninsuffizienz, ACE-Hemmer/Sartane/Spironolacton, Rhabdomyolyse/Crush, Azidose (Ketoazidose), Reperfusion nach Gefäßverschluss.',
        '**Die SAA/BPR 2025 enthalten kein Hyperkaliämie-Medikament für den NotSan.** Calciumglukonat (Membranschutz), Insulin-Glucose, Natriumbicarbonat und hoch dosiertes Salbutamol (10–20 mg vernebelt) sind Notarzt-/Kliniktherapie; definitiv hilft die **Dialyse**.',
        '**Calcium senkt das Kalium nicht** – es schützt die Membran nur ca. 30–60 min. Nicht bei Digitalis-Intoxikation, nicht mit Bicarbonat im selben Zugang (Ausfällung).',
        'Die Reizschwelle steigt: Der **externe Schrittmacher greift evtl. nicht** (Exit-Block). NotSan: erkennen (EVA), **kein Metoprolol**, Pacing bereit, früh Notarzt, Klinik mit Dialyse.'
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 19–22 (das Kompendium nennt eine „SAA Kalziumglukonat“ und einen „BPR Hyperkaliämie“ – beides gibt es in der SAA/BPR 2025 nicht); BPR Instabile Bradykardie, PDF-S. 138; SAA Metoprolol, PDF-S. 60' }
    ],
    merke: [
      'Erst die Frage „instabil?“, dann die Therapie.',
      'Bradykardie: Atropin 0,5 mg (max. 3 mg) → Epinephrin 5 µg jede Minute → Schrittmacher.',
      'Schrittmacher: 70/min, 25 mA Start, +10 mA bis Capture, dann +15 mA. Puls kontrollieren!',
      'Kardioversion nur beim bewusstlosen, instabilen Patienten: synchronisiert, 150 J.',
      'Breitkomplextachykardie = VT, bis das Gegenteil bewiesen ist.',
      'Asystoliegefahr (Mobitz, AV-Block III° mit breitem QRS, Pausen > 3 s, kürzliche Asystolie): kein Atropin, direkt Epinephrin.',
      'FBI (Vorhofflimmern bei WPW): keine AV-Knoten-Blocker.',
      'Calcium schützt das Herz, senkt aber kein Kalium – Hyperkaliämie-Medikamente gibt nur der Notarzt.'
    ],
    fallen: [
      'Atropin weiter geben, obwohl es nicht wirkt – nach Wirkungslosigkeit direkt auf Epinephrin wechseln.',
      'Kardioversion im unsynchronisierten Modus oder beim wachen Patienten – KI laut SAA.',
      'Sinustachykardie kardiovertieren – sie ist Folge (Fieber, Volumenmangel, Schmerz), nicht Ursache.',
      'Captures am Monitor sehen, aber keinen Puls tasten – nur die tastbare Pulswelle beweist Auswurf.'
    ],
    abw: [
      { gilt: 'SAA Kardioversion: Erwachsene **150 J**, ggf. 2× wiederholen. Der BPR sagt nur, dass Breitkomplex eher mehr Energie braucht.', lb: 'Kardioversion „70–120 J (schmal) bzw. 120–150 J (breit), eskalierend“' },
      { gilt: 'SAA: Epinephrin **0,5 ml (5 µg) jede Minute** bis adäquater HF-Anstieg, Perfusor **30 ml/h**.', lb: 'Epinephrin „2–10 µg/min, Perfusor 12–60 ml/h, bis HF > 50/min“' },
      { gilt: 'SAA: Schrittmacher **70/min, 25 mA**, +10 mA bis Capture, dann +15 mA.', lb: 'Schrittmacher „Start 25–30 mA, 5–10-mA-Schritte, +10–15 mA, 60–80/min“' },
      { gilt: 'Eine SAA Kalziumglukonat und Salbutamol 10–20 mg gibt es in der SAA/BPR 2025 **nicht**. SAA Salbutamol hat nur die Indikation Bronchialobstruktion (> 12 J. 2,5 mg).', lb: '„SAA Kalziumglukonat 10 %“ und Salbutamol 10–20 mg' }
    ],
    links: [['med', 'atropin'], ['med', 'adre'], ['med', 'amiodaron'], ['med', 'metoprolol'], ['algo', 'tloc'], ['algo', 'als'], ['mega', 'vf'], ['ekg', 'lex'], ['fall', 'brady'], ['fall', 'tachy'], ['inv', 'pacer'], ['inv', 'kardioversion']],
    quellen: ['SAA/BPR 2025, PDF-S. 34–35, 44–45, 49, 60, 137–140']
  },
  // ======================= 4.3 Koronar-, Gefäß- & Hochdrucknotfälle =======================
  {
    sub: 'tf4-acs', stand: '28.12.2026',
    kurz: 'Hinter Brustschmerz, kaltem Bein oder sehr hohem Blutdruck stecken zeitkritische Gefäßnotfälle. Die SAA/BPR 2025 geben klare Medikamente und **Blutdruck-Zielwerte** vor – und klare **Verbote**: kein ASS und kein Heparin beim Aortensyndrom.',
    abschnitte: [
      { t: 'Akutes Koronarsyndrom (BPR ACS)', p: [
        'Hinweise: retrosternaler Druck mit Ausstrahlung (Arme, Schultern, Oberbauch, Rücken, Kiefer), Belastungsabhängigkeit, Kaltschweißigkeit, Übelkeit, Dyspnoe. **Atypisch** bei Älteren, Frauen, Diabetikern, Niereninsuffizienz, Demenz.',
        '12-Kanal-EKG **< 10 min**, Telemetrie an die PCI-Klinik, Verlaufs-EKG ca. alle 15 min.',
        'O₂ **nicht routinemäßig** bei SpO₂ > 90 %; wenn indiziert (Hypoxie, Dyspnoe, Herzinsuffizienz): Ziel **94–96 %**.',
        '**Medikamente NotSan:** **ASS 250 mg i.v.** (oral 200 mg, keine Repetition), **Heparin 5.000 I.E. i.v.** bei **STEMI, OMI und NSTE-ACS mit Risikofaktoren** (Flussdiagramm im BPR; auch bei vorbestehender Antikoagulation), **Morphin** bei starken Schmerzen (NRS ≥ 6, 2 mg-weise, max. 10 mg), Antiemetikum nur bei Übelkeit, nicht prophylaktisch.',
        'Ziel: **PCI-Klinik, möglichst direkt ins Herzkatheterlabor**. Ist die PCI nicht innerhalb **120 min** möglich, erwägt der Notarzt eine Lyse.'
      ], q: 'SAA/BPR 2025, PDF-S. 43, 56, 116–117; SAA Morphin (App: Medikamente)' },
      { t: 'Fakultativ: Metoprolol und Glyceroltrinitrat', p: [
        '**Metoprolol** (2 mg i.v., Repetition 2 mg und 1 mg, max. 5 mg) nur bei **STEMI/OMI mit nicht schmerzbedingtem tachykardem Vorhofflimmern > 100/min** oder **multiplen VES**.',
        'KI Metoprolol: RRsys < 120 mmHg, HF < 60/min, AV-Block II°/III°, akute Herzinsuffizienz, Verapamil-Vormedikation, Hyperkaliämie-Zeichen (BRASH).',
        '**Glyceroltrinitrat** beim Infarkt **nicht routinemäßig**; KI u.a. RRsys < 100 mmHg, Schock, **inferiorer Infarkt mit RV-Beteiligung**, PDE-5-Hemmer.',
        'Metoprolol und Nitro senken beide den Blutdruck → **nicht zeitgleich** geben.'
      ], q: 'SAA/BPR 2025, PDF-S. 55, 60, 117' },
      { t: 'Akutes Aortensyndrom', p: [
        'Sammelbegriff: Dissektion, intramurales Hämatom, penetrierendes Ulkus, iatrogene/traumatische Dissektion.',
        'Typisch: **abrupter, reißender, wandernder** Schmerz (Brust/Rücken/Bauch, oft zwischen den Schulterblättern). Hochrisiko-Befund „**Thoraxschmerz plus 1**“: Pulsdefizit, RR-Differenz > 20 mmHg, neurologische Symptome, Schock. **Pulsdefizit** ist der stärkere Hinweis.',
        'Risiko: Marfan/Bindegewebserkrankung, bekanntes Aneurysma, Herzkatheter, Kokain/Amphetamine. Auch ST-Hebungen sind möglich!',
        'Therapie: Load-go-and-treat, Analgesie, ab **RRsys > 140 mmHg Urapidil**. Ziel **RRsys 100–120 mmHg**, möglichst nicht unter 80 mmHg, normale Herzfrequenz.',
        '**ASS und Heparin sind kontraindiziert.**'
      ], q: 'SAA/BPR 2025, PDF-S. 43, 56, 70, 114–115' },
      { t: 'Akuter arterieller Verschluss', p: [
        'Plötzlich die **6 P**: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration.',
        'Risikofaktoren: **Vorhofflimmern**, kürzlicher Myokardinfarkt, Klappenerkrankung/-ersatz, Aneurysmen, Z.n. Stent/Bypass, arterielles Trauma.',
        'Therapie: **Heparin 5.000 I.E. i.v.**, Analgesie, **Tieflagerung und Immobilisation** der Extremität, Transport in eine Gefäßchirurgie.'
      ], q: 'SAA/BPR 2025, PDF-S. 56, 120' },
      { t: 'Hypertensiver Notfall', tab: [
        ['Situation', 'Vorgehen / Zielwert (BPR Hypertensiver Notfall)'],
        ['Definition', 'RRsys **> 220 mmHg** und Symptome durch Organschäden (Kopfschmerz, Sehstörung, Krampf, neurologische Ausfälle, Angina, Dyspnoe)'],
        ['Standard', '**Urapidil 5 mg** langsam i.v., Repetition nach 5 min, max. 25 mg; Senkung **höchstens 20 %** des Ausgangswerts'],
        ['mit Angina pectoris / Lungenödem', 'Ziel RRsys **< 180 mmHg**'],
        ['mit Schlaganfall-Hinweis', 'moderat, **nicht unter 180 mmHg**'],
        ['mit akutem Aortensyndrom', 'deutlich tiefer: Ziel laut BPR Aortensyndrom **100–120 mmHg**'],
        ['symptomfrei', '**keine** RR-Senkung']
      ], q: 'SAA/BPR 2025, PDF-S. 70, 114–115, 131–132' },
      { t: 'Ergänzungen: Killip, Rechtsherzinfarkt, Stanford, Hypertonie ohne Symptome', p: [
        '**Killip** (Schweregrad der Linksherzinsuffizienz beim Infarkt): I kein Rasseln · II Rasseln < 50 % der Lunge / 3. Herzton · III Lungenödem · IV kardiogener Schock.',
        '**Rechtsherzinfarkt** (proximale RCA): **Hypotonie + gestaute Halsvenen + freie Lunge**. V2R–V4R: ST-Hebung ≥ 0,5 mm. Der rechte Ventrikel ist vorlastabhängig → **kein Glyceroltrinitrat** (SAA-KI), flach lagern, VEL vorsichtig nach Wirkung (Lehrbuch).',
        '**Stanford A** (Aorta ascendens, ca. 2/3): Notfall-OP; Tamponade, Koronarverlegung (inferiorer STEMI möglich). **Stanford B** (nur distal der linken A. subclavia): meist konservativ. Für beide: **kein ASS, kein Heparin**.',
        '**Arterieller Verschluss:** Ischämietoleranz Nerven ca. 2–4 h, Muskel ca. 6 h. An der betroffenen Extremität **keine RR-Messung, Punktion oder i.m.-Injektion**, keine Wärme/Kälte – Watte polstert und hält warm. Bei Wiedereröffnung nach langer Ischämie: Hyperkaliämie, Azidose, Myoglobin (Reperfusionssyndrom).',
        '**Hypertonie ohne Symptome** (> 220 mmHg, aber keine Organzeichen): BPR → **keine RR-Senkung**; bei verordneter Dauertherapie ggf. Vorziehen der Medikation.'
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 24, 27–29; SAA/BPR 2025, PDF-S. 55, 114–117, 120, 131–132' },
      { t: 'Wie ein Herzinfarkt entsteht', p: [
        '**Ablauf:** Eine Ablagerung (Plaque) in einer Herzkranzarterie reißt ein → Blutplättchen lagern sich an → ein Gerinnsel (Thrombus) verschließt das Gefäß.',
        '**Folge:** Der Herzmuskel dahinter bekommt keinen Sauerstoff (Ischämie). Dauert das an, sterben Zellen ab (Nekrose) – zuerst innen, dann durch die ganze Wand. „Zeit ist Muskel.“',
        '**Gefahren:** Kammerflimmern (besonders in der ersten Stunde), AV-Blöcke, Lungenödem, kardiogener Schock.',
        '**Darum wirken die Medikamente:** ASS hemmt die Blutplättchen, Heparin hemmt die Gerinnung – beide verhindern, dass das Gerinnsel wächst. Auflösen oder öffnen können es nur Lyse und Herzkatheter.',
        '**Gefäß und Ort:** Vorderwand (V1–V4) meist vorderer absteigender Ast der linken Herzkranzarterie (RIVA / LAD); Hinterwand unten (II, III, aVF) meist rechte Herzkranzarterie (RCA).'
      ], q: 'Grundlagenwissen; Themenfeld-4-Kompendium; SAA Acetylsalicylsäure und Heparin, SAA/BPR 2025, PDF-S. 43, 56' }
    ],
    merke: [
      'STEMI / OMI / NSTE-ACS mit Risikofaktoren: ASS 250 mg i.v. + Heparin 5.000 I.E. i.v. + Morphin bei NRS ≥ 6, PCI-Klinik. NSTE-ACS ohne Risikofaktoren: nur ASS.',
      'O₂ beim ACS nur bei SpO₂ ≤ 90 % bzw. Hypoxie/Dyspnoe/Herzinsuffizienz – Ziel 94–96 %.',
      'Aortensyndrom: kein ASS, kein Heparin; Urapidil ab 140 mmHg, Ziel 100–120 mmHg.',
      'Hypertensiver Notfall: max. 20 % senken; RR an beiden Armen messen, der höhere Wert zählt.',
      'Kaltes, blasses, pulsloses Bein: Heparin, Tieflagerung, Gefäßchirurgie.',
      'Inferiorer STEMI + Hypotonie + Halsvenenstauung + freie Lunge = Rechtsherzinfarkt → kein Nitro.',
      'Hoher Blutdruck ohne Symptome ist kein Notfall: keine RR-Senkung (BPR).'
    ],
    fallen: [
      'Beim „Infarkt mit Rückenschmerz“ ASS geben – erst an das Aortensyndrom denken.',
      'Heparin bei Patienten mit DOAK oder Marcumar weglassen – laut BPR ACS gibt es keinen Unterschied.',
      'Lehrbuch statt SAA: Ältere Bücher nennen 25 % RR-Senkung oder 150–500 mg ASS. Prüfungsverbindlich sind 20 % und 250 mg i.v.',
      'Nitro beim inferioren Infarkt ohne V2R–V4R – bei RV-Beteiligung droht der Blutdruckabsturz.',
      'Hochlagern der Extremität beim arteriellen Verschluss – richtig ist Tieflagerung.'
    ],
    abw: [
      { gilt: 'BPR ACS: O₂-Ziel **94–96 %** (nur bei SpO₂ ≤ 90 %, Dyspnoe, Herzinsuffizienz), sonst SAA Sauerstoff **92–96 %**.', lb: 'O₂-Ziel 94–98 % beim ACS und Aortensyndrom' },
      { gilt: 'SAA ASS: oral **200 mg** (i.v. 250 mg).', lb: 'ASS oral 150–300 mg' },
      { gilt: 'SAA Morphin: KI **Sopor / Koma und Atemdepression** (Somnolenz = Vorsicht), Repetition alle **3–4 min**.', lb: 'Morphin-KI „GCS < 14, RR < 90 mmHg, kardiogener Schock“, „alle 3–5 min“' },
      { gilt: 'BPR: RR-Senkung **max. 20 %**. SAA Glyceroltrinitrat: KI erst unter **RRsys 100 mmHg** (≤ 120 = Vorsicht).', lb: '„max. 20–25 % RR-Senkung“ und „Nitro ab RRsys > 120“' },
      { gilt: 'BPR Arterieller Verschluss: Heparin **5.000 I.E. i.v.** ist ein NotSan-Schritt (SAA Heparin) – regionale Vorgaben beachten.', lb: '„Heparin beim arteriellen Verschluss nach Notarzt-Konsultation“' }
    ],
    links: [['med', 'ass'], ['med', 'heparin'], ['med', 'morphin'], ['med', 'nitro'], ['med', 'metoprolol'], ['med', 'urapidil'], ['algo', 'brustschmerz'], ['ekg', 'stemi'], ['score', 'wells'], ['score', 'spesi'], ['fall', 'aorta'], ['fall', 'arterie'], ['fall', 'hypertensiv']],
    quellen: ['SAA/BPR 2025, PDF-S. 43, 55–56, 60, 70, 114–117, 120, 131–132', 'Prüfungswissen Kap. 3, PDF-S. 79–80', 'Krankheitsbilder, PDF-S. 3']
  },
  // ======================= 4.4 Schock, Sepsis & Dehydratation =======================
  {
    sub: 'tf4-schock', stand: '10.12.2026',
    kurz: 'Schock heißt: **Die Organe werden zu wenig durchblutet** – der Sauerstoff reicht nicht mehr, die Zellen arbeiten anaerob, Laktat steigt. Der BPR Schock führt über die Ursache zum passenden Pfad: Trauma, kardiogen, Anaphylaxie, **Sepsis**, **Dehydratation**.',
    abschnitte: [
      { t: 'Erkennen und einteilen', p: [
        'Klinik (BPR): **RRsys < 90 mmHg**, verlängerte **Rekapillarisierungszeit**, Blässe, Kaltschweißigkeit, Agitation, Bewusstseinsstörung. Schockindex (HF/RRsys) > 1 als Hinweis.',
        '**Kompensiert:** Tachykardie ist das Frühzeichen, der Blutdruck kann noch normal sein (Katecholamine aus dem Nebennierenmark, Vasokonstriktion über α-, Herzstimulation über β1-Rezeptoren).',
        '**Dekompensiert:** Zentralisation, Hypotonie, Organversagen.',
        '4 Hauptgruppen (BPR): **hypovolämisch/hämorrhagisch**, **distributiv** (anaphylaktisch, septisch, neurogen), **kardiogen**, **obstruktiv**.'
      ], q: 'SAA/BPR 2025, BPR Schock, PDF-S. 106–107; Prüfungswissen Kap. 3, PDF-S. 116–118' },
      { t: 'Schockformen im Vergleich', tab: [
        ['Schockform', 'Ursachen (Beispiele)', 'Halsvenen', 'Therapie-Schwerpunkt'],
        ['hypovolämisch / hämorrhagisch', 'Blutung, Erbrechen/Durchfall, Verbrennung, Coma diabeticum', 'leer', 'Blutstillung, VEL; Trauma: keine Schocklage'],
        ['distributiv', 'Anaphylaxie, Sepsis, Querschnitt (neurogen)', 'normal bis flach', 'VEL; Anaphylaxie: Epinephrin i.m.'],
        ['kardiogen', 'Infarkt, Rhythmusstörung (AV-Block III°, VT), Kardiomyopathie', 'gestaut', 'Oberkörper 15–30°, kleine Volumenboli (125–250 ml), NA, PCI'],
        ['obstruktiv', 'LAE, Spannungspneu, Perikardtamponade', 'massiv gestaut', 'Ursache beheben (Entlastung, Lyse)']
      ], q: 'Prüfungswissen Kap. 3, PDF-S. 117, 123–124; App-Fall „Kardiogener Schock“' },
      { t: 'Sepsis (BPR Sepsis)', p: [
        'Sepsis = lebensbedrohliche **Organdysfunktion** durch eine fehlregulierte Antwort auf eine **Infektion**.',
        '**qSOFA** (je 1 Punkt): AF ≥ 22/min, RRsys ≤ 100 mmHg, akute Vigilanzminderung (GCS < 15). Im Ablaufdiagramm stehen > 22 und < 100 – gelernt wird die Erläuterung.',
        'Sepsis-Therapie bei Verdacht und **qSOFA ≥ 2 und/oder NEWS2 ≥ 5**. NEWS2: ≤ 4 leicht, 5–6 moderat, ≥ 7 hohes Risiko; **3 Punkte in einem Parameter** = mindestens moderates Risiko.',
        'Maßnahmen: O₂ bedarfsgerecht (Ziel-SpO₂ 92–96 % laut Ablauf), i.v.-Zugang, **VEL angepasst**, Ziel **MAD ≥ 65 mmHg**, **Voranmeldung**, rascher Transport. Antibiotika gibt es präklinisch nicht.',
        'Vorher prüfen: Ist eine **Dehydratation** die Ursache? Dann BPR Dehydratation.'
      ], q: 'SAA/BPR 2025, BPR Sepsis, PDF-S. 157–158' },
      { t: 'Dehydratation (BPR Dehydratation)', p: [
        'Häufig bei alten Menschen: **vermindertes Durstgefühl**, Dysphagie, Inkontinenz, Durchfall, Fieber, Sommerhitze.',
        'Zeichen: Desorientierung, Schwindel, **trockene Axilla**, **borkige Zunge**, konzentrierter Urin, schwacher Puls, **Rekap > 2 s**, Tachykardie, Hypotonie.',
        'Wach und schluckfähig → **zum Trinken animieren**; sonst i.v.-Zugang und **VEL**. Vorsicht vor Überwässerung (Herzinsuffizienz).',
        'Erst klären: **Hinweis auf Sepsis?** Dann BPR Sepsis.'
      ], q: 'SAA/BPR 2025, PDF-S. 125–126' },
      { t: 'SAA Vollelektrolytlösung (VEL)', p: [
        'Dosierung: **> 12 Jahre 500–1.000 ml i.v.**, **≤ 12 Jahre 10 ml/kgKG i.v.**, Repetition möglich.',
        'Indikationen u.a. Blutung (möglichst nach Blutstillung), schwere Dehydratation, Anaphylaxie, Sepsis, Verbrennung, kritische Hyperglykämie.',
        'KI: **Hypervolämie** (kardiale Dekompensation, Lungenödem, Anurie). Vorsicht bei Herzinsuffizienz.',
        'Nur **20–30 Minuten** intravasaler Volumeneffekt; Risiko Verdünnung und Blutungsverstärkung.'
      ], q: 'SAA/BPR 2025, PDF-S. 71' },
      { t: 'Infarktbedingter kardiogener Schock (S3-Leitlinie)', p: [
        'Entsteht meist beim Ausfall von **≥ 40 %** des linken Ventrikels: Schlagvolumen ↓ → RR ↓ → Koronarperfusion ↓ → mehr Ischämie (**Abwärtsspirale**); Rückstau → Lungenödem.',
        'Kausal: **sofortige PCI** des Infarktgefäßes. Lyse durch den Notarzt nur, wenn die PCI nicht innerhalb von 120 min möglich ist (BPR ACS).',
        'Notarzt/Klinik: Vasopressor 1. Wahl **Noradrenalin** (Ziel MAD ≥ 65 mmHg), Inotropikum **Dobutamin**; **Dopamin soll nicht verwendet werden**; IABP nicht routinemäßig.',
        'NotSan: Oberkörper leicht erhöht bzw. flach bei Hypotonie, **keine Beine-hoch-Lagerung**, O₂ nach Bedarf, Volumen nur in kleinen Boli ohne Lungenstauung, kein Nitro (RRsys < 100), ASS/Heparin nach BPR ACS, **Voranmeldung im PCI-Zentrum mit Schockraum**.'
      ], q: 'Themenfeld-4-Kompendium, PDF-S. 23, 25–26 (S3-Leitlinie AWMF 019-013); SAA/BPR 2025, PDF-S. 55, 117' }
    ],
    merke: [
      'Schock = Perfusionsstörung → anaerober Stoffwechsel → Laktat.',
      'Tachykardie kommt vor der Hypotonie – ein normaler Blutdruck schließt Schock nicht aus.',
      'Sepsis: qSOFA ≥ 2 oder NEWS2 ≥ 5 → VEL, MAD ≥ 65 mmHg, Voranmeldung.',
      'Kardiogener Schock: Oberkörper 15–30°, nur kleine Volumenboli, kein Nitro bei RRsys < 100 mmHg (SAA).',
      'VEL: > 12 J 500–1.000 ml, ≤ 12 J 10 ml/kgKG – Wirkung nur 20–30 min.',
      'Kardiogener Schock: Noradrenalin 1. Wahl (Notarzt), kein Dopamin, keine Beine-hoch-Lagerung.'
    ],
    fallen: [
      'Jeden Schock mit Schocklage und viel Volumen behandeln – beim kardiogenen und obstruktiven Schock schadet das.',
      'Schocklage beim Traumapatienten: verstärkt innere Blutungen und bringt kaum Autotransfusion.',
      'qSOFA-Grenzen verwechseln: ≥ 22/min und ≤ 100 mmHg (Erläuterung), nicht > 25 und < 90.',
      'Bei Senioren mit Fieber und Exsikkose nur an Dehydratation denken – Sepsis immer mitprüfen.',
      'Dopamin im kardiogenen Schock: laut S3-Leitlinie nicht mehr verwenden – Noradrenalin ist 1. Wahl.'
    ],
    links: [['algo', 'schock'], ['med', 'vel'], ['med', 'adre'], ['med', 'txa'], ['score', 'qsofa'], ['score', 'news2'], ['fall', 'anaphylaxie'], ['fall', 'spannungspneu'], ['fall', 'trauma'], ['fall', 'becken'], ['fall', 'stemi'], ['fall', 'lungenoedem']],
    quellen: ['SAA/BPR 2025, PDF-S. 71, 106–107, 125–126, 157–158', 'Prüfungswissen Kap. 3, PDF-S. 116–118, 123–124']
  }
);

window.ET_LERN.fragen.push(
  // ======================= 4.1 Systematische EKG-Befundung =======================
  ['tf4-ekg', 'Was gehört zur systematischen EKG-Befundung nach Checkliste?', ['nur Ableitungen mit ST-Hebung ansehen', 'Lagetyp bestimmen', 'PQ-Zeit und QRS-Breite ausmessen', 'die Deutung des EKG-Geräts übernehmen'], [1, 2], 'Reihenfolge: Rhythmus (Sinusrhythmus ja/nein), Lagetyp, Frequenz, Zeiten (P, PQ, QRS, QT), Erregungsrückbildung, Q-Zacken und R-Progression. Computerwerte immer selbst prüfen.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Woran erkennst du einen Sinusrhythmus?', ['Vor jedem QRS-Komplex eine P-Welle in gleichem Abstand', 'Positive P-Wellen in I, II und III', 'QRS-Komplexe breiter als 120 ms', 'Fehlende P-Wellen mit unregelmäßigen RR-Abständen'], [0, 1], 'Durch die Lage des Sinusknotens sind positive P-Wellen in I, II und III zu fordern.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Welche Normalwerte nennt die EKG-Checkliste?', ['P-Welle < 100 ms', 'QRS < 110 ms', 'PQ-Zeit < 300 ms', 'QT-Zeit immer < 300 ms'], [0, 1], 'PQ-Zeit: < 200 ms. Die QT-Zeit ist frequenzabhängig und wird nach Tabellen beurteilt.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'ACS-Verdacht mit ST-Senkungen in V2–V4. Was leitest du zusätzlich ab?', ['V7–V9', 'V2R–V4R', 'Nur ein Verlaufs-EKG nach 2 Stunden', 'Keine weiteren Ableitungen nötig'], [0], 'ST-Senkungen in V2–V4 können das Spiegelbild eines posterioren Infarkts sein.', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],
  ['tf4-ekg', 'ST-Hebungen in II, III und aVF. Welche Ableitungen ergänzt du laut BPR ACS?', ['V2R–V4R', 'V7–V9', 'aVR allein', 'Keine, der Befund ist eindeutig'], [0], 'Gesucht wird eine rechtsventrikuläre Beteiligung – wichtig vor jeder Nitro-Gabe.', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],
  ['tf4-ekg', 'Was versteht die BPR ACS unter „OMI“?', ['Alle EKG-Bilder, die einen akuten Koronarverschluss anzeigen', 'Dazu zählen z.B. De-Winter-T-Wellen und Wellens-Syndrom', 'Nur ST-Hebungen über 2 mm', 'Einen NSTE-ACS ohne Risikofaktoren'], [0, 1], 'OMI = okklusiver Myokardinfarkt, wird wie ein STEMI behandelt (auch modifizierte Sgarbossa-Zeichen im LSB).', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],
  ['tf4-ekg', 'Was ist bei thorakalen Beschwerden das früheste EKG-Zeichen eines Myokardinfarkts?', ['Hohe, spitze T-Welle', 'Pathologische Q-Zacke', 'Terminal negative T-Welle', 'Niedervoltage'], [0], 'Dieses Stadium 0 wird oft verpasst, weil schnell ST-Hebungen folgen.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 66'],
  ['tf4-ekg', 'Hohe, spitze T-Wellen: An welche Differenzialdiagnosen denkst du?', ['frühes Infarktstadium', 'Perikarditis', 'Hyperkaliämie', 'Hypokaliämie'], [0, 2], 'Auch bei Vagotonie und Bradykardie möglich. Hypokaliämie zeigt flache T-Wellen und U-Wellen, die Perikarditis diffuse ST-Hebungen.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 66'],
  ['tf4-ekg', 'Welche Aussagen zu Q-Zacken und R-Progression stimmen?', ['Jede sichtbare Q-Zacke ist krankhaft', 'Die R-Zacke wird von V1 nach V6 kleiner', 'Spätestens in V4 ist R größer als S', 'Q-Zacken ab 40 ms Breite gelten als pathologisch'], [2, 3], 'Die R-Zacke wird von V1 nach V6 größer. Pathologische Q-Zacken weisen auf eine Myokardnarbe hin.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Warum ist die ST-Strecke bei Kammerstimulation durch einen Schrittmacher kaum beurteilbar?', ['Die Erregung startet in der rechten Ventrikelspitze', 'Es entstehen breite, LSB-ähnliche Kammerkomplexe', 'Kammerstimulation erzeugt schmale QRS-Komplexe', 'Schrittmacher unterdrücken alle ST-Veränderungen'], [0, 1], 'Die ST-Veränderungen sind Folge der aberranten Erregungsausbreitung.', 'Die 50 wichtigsten Fälle EKG, Fall 46, PDF-S. 198'],
  ['tf4-ekg', 'Was bedeutet der Schrittmachercode DDD?', ['Stimulation nur in der Kammer', 'Stimulation in Vorhof und Kammer', 'Wahrnehmung in Vorhof und Kammer', 'starre Stimulation ohne Wahrnehmung'], [1, 2], 'Das dritte D ist die Betriebsart: Inhibition und Triggerung. Reihenfolge der Buchstaben: Stimulationsort, Wahrnehmungsort, Betriebsart (0, I, T, D).', 'Die 50 wichtigsten Fälle EKG, PDF-S. 46, 198'],
  ['tf4-ekg', 'Woran erkennst du eine wirksame externe Schrittmacherstimulation?', ['Jede Stimulation wird mit einer Herzaktion beantwortet (Capture)', 'Eine tastbare Pulswelle passend zu den Captures', 'Sichtbare Spikes allein reichen', 'Die eingestellte Frequenz am Display'], [0, 1], 'Immer die Auswurfleistung prüfen: Puls tasten.', 'SAA/BPR 2025, SAA Externe Schrittmacheranlage, PDF-S. 35'],
  ['tf4-ekg', 'Warum tastest du bei jeder Rhythmusstörung zusätzlich den Puls?', ['Um ein peripheres Pulsdefizit aufzudecken', 'Weil der Monitor nur die elektrische Aktivität zeigt', 'Weil das Pulstasten das 12-Kanal-EKG ersetzt', 'Das ist nur bei Kindern nötig'], [0, 1], 'Pulsmessung an A. radialis oder A. carotis ist laut BPR bei jeder Rhythmusstörung notwendig.', 'SAA/BPR 2025, PDF-S. 138, 140'],
  ['tf4-ekg', 'Wie oft schreibst du beim ACS ohne bestätigten STEMI ein Verlaufs-EKG?', ['Ca. alle 15 Minuten', 'Bei Änderung der Symptome', 'Nur einmal in der Klinik', 'Alle 60 Minuten'], [0, 1], 'Bei bestätigtem STEMI sind Verlaufs-EKGs nicht erforderlich.', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],

  // ======================= 4.2 Rhythmusstörungen & Elektrotherapie =======================
  ['tf4-rhythm', 'Welche Befunde bedeuten laut BPR eine Asystolie-Gefahr?', ['AV-Block II° Typ Mobitz', 'AV-Block II° Typ Wenckebach', 'ventrikuläre Pausen von 4 Sekunden', 'AV-Block III° mit breitem QRS-Komplex'], [0, 2, 3], 'Pausen zählen ab > 3 s. Vierter Punkt: kürzliche Asystolie. Dann Schrittmacherelektroden aufkleben. Ist der Patient instabil: kein Atropin, direkt Epinephrin.', 'SAA/BPR 2025, BPR Instabile Bradykardie, PDF-S. 137–138'],
  ['tf4-rhythm', 'Wie dosierst du Epinephrin bei instabiler Bradykardie?', ['1 mg in 100 ml NaCl 0,9 %, davon 0,5 ml (5 µg) jede Minute i.v.', 'Alternativ Perfusor: 1 mg in 100 ml mit 30 ml/h', '1 mg i.v. als Bolus', '0,5 mg i.m.'], [0, 1], 'Bolusweise bis zum adäquaten Frequenzanstieg, dann regelmäßig reevaluieren.', 'SAA/BPR 2025, SAA Epinephrin, PDF-S. 49'],
  ['tf4-rhythm', 'Wann wechselst du von Atropin auf Epinephrin?', ['Stabile Sinusbradykardie von 52/min', 'Die Frequenz steigt nach 0,5 mg gar nicht', '3 mg sind gegeben und der Patient ist noch instabil', 'Nach 0,5 mg steigt die Frequenz auf 65/min, der Schwindel ist weg'], [1, 2], 'Wirkt Atropin etwas, aber zu wenig: nach 3–5 min wiederholen, höchstens 3 mg. Wirkungsloses Atropin wird nicht wiederholt. Bei Asystoliegefahr überspringst du Atropin ganz und gibst direkt Epinephrin (BPR).', 'SAA Atropin S. 45; BPR Instabile Bradykardie S. 137 (SAA/BPR 2025)'],
  ['tf4-rhythm', 'Welche Einstellungen nennt die SAA Externe Schrittmacheranlage?', ['Start mit 100 mA, dann schrittweise senken', 'Start mit 25 mA, Steigerung in 10-mA-Schritten', 'Frequenz 100/min', 'Frequenz 70/min'], [1, 3], 'Folgt auf jeden Impuls eine Herzaktion mit Puls: noch 15 mA dazu (Sicherheitsüberschuss). Möglichst Demand-Modus, Elektroden anterior-posterior oder rechts-pectoral-apical.', 'SAA/BPR 2025, PDF-S. 35'],
  ['tf4-rhythm', 'Was gehört zur Schrittmachertherapie dazu?', ['Analgesie nach BPR Schmerzen', 'Abstand zu implantiertem Schrittmacher/ICD', 'Elektroden direkt über den implantierten Schrittmacher kleben', 'Stimulation auch beim wachen, stabilen Patienten'], [0, 1], 'Der bewusstseinsklare, stabile Patient ist eine Kontraindikation.', 'SAA/BPR 2025, PDF-S. 35, 138'],
  ['tf4-rhythm', 'Wann ist eine Kardioversion laut SAA kontraindiziert?', ['Fehlende Bewusstlosigkeit', 'Sinustachykardie', 'Instabile VT beim bewusstlosen Patienten', 'Tachykardie mit Schock und Bewusstlosigkeit'], [0, 1], 'Indikation: kardial bedingte Tachykardie mit Instabilität und Bewusstlosigkeit.', 'SAA/BPR 2025, SAA Kardioversion, PDF-S. 34'],
  ['tf4-rhythm', 'Mit welcher Energie kardiovertierst du einen Erwachsenen laut SAA?', ['150 J im synchronisierten Modus', '200 J unsynchronisiert', '4 J/kgKG', '50 J unsynchronisiert'], [0], 'Ggf. zweimalige Wiederholung. Breitkomplex braucht eher mehr Energie als Schmalkomplex.', 'SAA/BPR 2025, PDF-S. 34, 140'],
  ['tf4-rhythm', 'Der Sync-Modus erkennt bei sehr breiten QRS-Komplexen keine Kammerkomplexe. Was tust du?', ['Ggf. manuelle Schockauslösung', 'Kardioversion abbrechen und nur beobachten', 'Energie auf 10 J senken', 'Atropin geben'], [0], 'Gerätespezifische Besonderheiten beachten.', 'SAA/BPR 2025, SAA Kardioversion, PDF-S. 34'],
  ['tf4-rhythm', 'Wer führt laut BPR die spezifische medikamentöse Therapie einer Tachykardie durch?', ['Der Notarzt', 'Der NotSan mit Amiodaron 300 mg', 'Der NotSan mit Metoprolol bei jeder Tachykardie', 'Niemand präklinisch'], [0], 'Amiodaron ist für den NotSan nur bei der Reanimation (refraktäres VF/pVT) freigegeben.', 'SAA/BPR 2025, PDF-S. 44, 140'],
  ['tf4-rhythm', 'Wofür steht „EVA“ beim Verdacht auf Hyperkaliämie?', ['Anamnese', 'Vitalwerte', 'Vormedikation', 'Atemfrequenz'], [0, 2], 'Das E steht für EKG. Passendes EKG, Vormedikation und Anamnese (z.B. Dialyse) machen den Verdacht wahrscheinlich.', 'SAA/BPR 2025, PDF-S. 138'],
  ['tf4-rhythm', 'Welche Rhythmusstörungen kann eine Hyperkaliämie auslösen?', ['höhergradige AV-Blockierungen', 'Sinusarrest', 'Vorhofflattern mit 2:1-Überleitung', 'Asystolie'], [0, 1, 3], 'Auch ventrikuläre Ersatzrhythmen. Deshalb hebt der BPR Instabile Bradykardie die Hyperkaliämie als reversible Ursache besonders hervor.', 'SAA/BPR 2025, PDF-S. 138'],
  ['tf4-rhythm', 'Warum gibst du bei Hinweis auf Hyperkaliämie kein Metoprolol?', ['Gefahr des BRASH-Syndroms bis zum Kreislaufstillstand', 'Metoprolol senkt das Kalium zu stark', 'Metoprolol wirkt dann gar nicht', 'Es gibt keinen Grund, es ist erlaubt'], [0], 'Betablockade und Hyperkaliämie verstärken sich gegenseitig.', 'SAA/BPR 2025, SAA Metoprolol, PDF-S. 60'],
  ['tf4-rhythm', 'Was bedeutet „schwere Herzinsuffizienz“ als Instabilitätszeichen?', ['Manifestes Lungenödem', 'Deutliche Halsvenenstauung', 'Knöchelödeme seit Wochen', 'Belastungsdyspnoe nur beim Treppensteigen'], [0, 1], 'So definieren es die Erläuterungen der BPR Brady- und Tachykardie.', 'SAA/BPR 2025, PDF-S. 138, 140'],
  ['tf4-rhythm', 'Wie führst du das modifizierte Valsalva-Manöver (Revert-Trial) durch?', ['Oberkörper erhöht ca. 15 s pressen, z.B. in eine Spritze pusten', 'Danach flach hinlegen und Beine hochlagern', 'Beidseitige Karotismassage gleichzeitig', 'Nur bei Breitkomplextachykardie'], [0, 1], 'Indiziert bei stabiler, regelmäßiger Schmalkomplextachykardie.', 'SAA/BPR 2025, PDF-S. 140'],

  // ======================= 4.3 Koronar-, Gefäß- & Hochdrucknotfälle =======================
  ['tf4-acs', 'Welche Medikamente gehören zur ACS-Basistherapie durch den NotSan?', ['Furosemid 20 mg i.v.', 'Heparin 5.000 I.E. i.v.', 'Metoprolol 2 mg i.v.', 'ASS 250 mg i.v.'], [1, 3], 'Dazu Morphin bei starken Schmerzen (NRS ≥ 6). Im Flussdiagramm bekommen STEMI, OMI und NSTE-ACS mit Risikofaktoren ASS und Heparin, alle anderen ACS nur ASS. Nitro und Metoprolol gehören nicht zur Routine: Metoprolol nur bei STEMI/OMI mit tachykardem Vorhofflimmern oder multiplen VES.', 'SAA/BPR 2025, PDF-S. 43, 55, 56, 60, 116–117'],
  ['tf4-acs', 'Wann darfst du ASS laut SAA nicht geben?', ['Schwangerschaft in der 36. Woche', 'RRsys von 95 mmHg', 'Bluterbrechen seit heute Morgen', 'Verdacht auf akutes Aortensyndrom'], [0, 2, 3], 'Gemeint sind innere Blutungen und das letzte Trimenon. Auch nicht bei Trauma mit nicht komprimierbarer Blutung, Blutungsneigung, Überempfindlichkeit und unter 18 Jahren. Ein niedriger Blutdruck verbietet Nitro, nicht ASS.', 'SAA/BPR 2025, SAA ASS, PDF-S. 43'],
  ['tf4-acs', 'Ein ACS-Patient nimmt ein DOAK. Was gilt für Heparin?', ['Heparin 5.000 I.E. trotzdem geben', 'Heparin nie bei DOAK', 'Nur bei Vitamin-K-Antagonisten weglassen', 'Halbe Dosis geben'], [0], 'Laut BPR ACS keine unterschiedliche Handhabung bei vorbestehender Antikoagulation.', 'SAA/BPR 2025, PDF-S. 56, 117'],
  ['tf4-acs', 'Welche Reperfusionsstrategie gilt beim STEMI?', ['Primäre PCI bevorzugt, möglichst direkt ins Herzkatheterlabor', 'Lyse durch NA erwägen, wenn PCI nicht innerhalb 120 min möglich', 'Immer präklinische Lyse', 'Nächstes Krankenhaus, auch ohne Herzkatheter'], [0, 1], 'Regionale Zuweisungskonzepte beachten.', 'SAA/BPR 2025, PDF-S. 116–117'],
  ['tf4-acs', 'Was macht einen NSTE-ACS zum „NSTE-ACS mit Risikofaktoren“?', ['Die Schmerzen bleiben trotz Therapie', 'Der Vater hatte einen Herzinfarkt', 'Zeichen einer akuten Herzinsuffizienz', 'Rauchen und Übergewicht'], [0, 2], 'Der BPR meint Zeichen akuter Gefahr, nicht die Risikofaktoren für die KHK. Dazu gehören auch hämodynamische Instabilität, kardiogener Schock, lebensbedrohliche Arrhythmien und wiederkehrende ST-/T-Veränderungen. Dann ASS, Heparin und PCI-Klinik wie beim STEMI.', 'SAA/BPR 2025, PDF-S. 116–117'],
  ['tf4-acs', 'Wann ist Metoprolol laut SAA indiziert?', ['STEMI/OMI mit nicht schmerzbedingtem tachykardem Vorhofflimmern > 100/min', 'STEMI/OMI mit multiplen VES', 'Jede Sinustachykardie beim ACS', 'Kardiogener Schock'], [0, 1], 'Dosis: 2 mg i.v., Repetition 2 mg und 1 mg, max. 5 mg.', 'SAA/BPR 2025, SAA Metoprolol, PDF-S. 60'],
  ['tf4-acs', 'Was sind Kontraindikationen für Metoprolol?', ['RRsys von 95 mmHg', 'feuchte Rasselgeräusche über beiden Lungen', 'Vorhofflimmern mit 130/min beim STEMI', 'AV-Block II°'], [0, 1, 3], 'Grenze nach SAA: RRsys < 120 mmHg. Weiter: AV-Block II° und III°, akute Herzinsuffizienz (Lungenstauung), Bradykardie < 60/min, Verapamil-Vormedikation, Hyperkaliämie-Zeichen im EKG. Tachykardes Vorhofflimmern beim STEMI/OMI ist die Indikation, wenn es nicht vom Schmerz kommt.', 'SAA/BPR 2025, PDF-S. 60'],
  ['tf4-acs', 'Bei welchen Patienten verläuft ein ACS laut BPR häufig untypisch?', ['starke Raucher', 'Frauen', 'Diabetiker', 'Patienten mit Bluthochdruck'], [1, 2], 'Außerdem ältere Menschen, Patienten mit fortgeschrittener Niereninsuffizienz und mit Demenz. Rauchen und Bluthochdruck erhöhen das Infarktrisiko, der BPR nennt sie hier nicht.', 'SAA/BPR 2025, PDF-S. 116'],
  ['tf4-acs', 'Welcher Blutdruck-Zielwert gilt beim akuten Aortensyndrom?', ['RRsys 100–120 mmHg', 'Möglichst nicht unter 80 mmHg', 'RRsys unter 180 mmHg reicht', 'Keine Senkung, um die Perfusion zu sichern'], [0, 1], 'Dazu normale Herzfrequenz, adäquate Analgesie, Tachykardie vermeiden.', 'SAA/BPR 2025, PDF-S. 70, 115'],
  ['tf4-acs', 'Akutes Aortensyndrom mit RRsys 190 mmHg: Welchen Zielwert nennst du im Examen, und was steht im BPR Hypertensiver Notfall?', ['RRsys 100–120 mmHg (BPR Akutes Aortensyndrom, SAA Urapidil)', 'Der BPR Hypertensiver Notfall nennt beim Aortensyndrom RRsys < 140 mmHg als Zielwert', 'RRsys < 180 mmHg wie beim Lungenödem', 'Nicht unter 180 mmHg wie beim Schlaganfall'], [0, 1], 'Die SAA nennt zwei Werte: 100–120 mmHg im spezifischen BPR Akutes Aortensyndrom und auf dem Urapidil-Blatt, < 140 mmHg in den Ausnahmen des BPR Hypertensiver Notfall. Im Examen 100–120 nennen (spezifischer BPR), < 140 als Obergrenze kennen. Urapidil 5 mg, Repetition nach 5 min, max. 25 mg.', 'SAA/BPR 2025, PDF-S. 70, 115, 132'],
  ['tf4-acs', 'Ab welchem systolischen Wert gibst du beim akuten Aortensyndrom Urapidil?', ['RRsys > 140 mmHg', 'RRsys > 220 mmHg', 'RRsys > 180 mmHg', 'Nie, Urapidil ist kontraindiziert'], [0], 'Urapidil 5 mg langsam i.v., Repetition möglich, max. 25 mg.', 'SAA/BPR 2025, PDF-S. 70, 114'],
  ['tf4-acs', 'Welche Medikamente sind beim akuten Aortensyndrom kontraindiziert?', ['ASS', 'Heparin', 'Urapidil', 'Analgetika nach BPR Schmerzen'], [0, 1], 'Beide stehen in der SAA unter „keine Anwendung, wenn: akutes Aortensyndrom“.', 'SAA/BPR 2025, PDF-S. 43, 56'],
  ['tf4-acs', 'Was ist laut BPR der stärkere Hinweis auf eine Aortendissektion?', ['Pulsdefizit', 'Blutdruckdifferenz > 20 mmHg an den Armen', 'Beide sind gleich stark', 'Bradykardie'], [0], '„Thoraxschmerz plus 1“: Pulsdefizit, RR-Differenz, neurologische Symptome, Schock.', 'SAA/BPR 2025, PDF-S. 115'],
  ['tf4-acs', 'Was gehört zur Therapie des akuten arteriellen Verschlusses?', ['Heparin 5.000 I.E. i.v.', 'Tieflagerung und Immobilisation der Extremität', 'Hochlagerung der Extremität', 'Wärmflasche direkt auf das Bein'], [0, 1], 'Dazu Analgesie und Transport in eine geeignete (gefäßchirurgische) Klinik.', 'SAA/BPR 2025, PDF-S. 120'],
  ['tf4-acs', 'Welche Risikofaktoren nennt der BPR für einen akuten arteriellen Verschluss?', ['Vorhofflimmern', 'Krampfadern am Unterschenkel', 'Bandscheibenvorfall', 'Aneurysma der Kniekehlenarterie'], [0, 3], 'Außerdem kürzlicher Myokardinfarkt, Aortenaneurysma, Klappenerkrankung/-ersatz, Z.n. Stent/Bypass, arterielles Trauma, Hyperkoagulabilität.', 'SAA/BPR 2025, PDF-S. 120'],
  ['tf4-acs', 'Wann liegt laut BPR ein hypertensiver Notfall vor?', ['RRsys > 220 mmHg', 'Zusätzlich Symptome durch Organschäden', 'RRsys 190 mmHg ohne Beschwerden', 'Jeder Blutdruck über 160 mmHg'], [0, 1], 'Ohne Symptome erfolgt keine RR-Senkung.', 'SAA/BPR 2025, PDF-S. 131–132'],
  ['tf4-acs', 'Hypertensiver Notfall mit Angina pectoris oder Lungenödem: Welcher Zielwert gilt?', ['RRsys < 180 mmHg', 'RRsys < 140 mmHg', 'RRsys 100–120 mmHg', 'Keine Senkung'], [0], 'Ausnahmen: Aortensyndrom deutlich tiefer, Schlaganfall nicht unter 180 mmHg.', 'SAA/BPR 2025, PDF-S. 132'],
  ['tf4-acs', 'Du misst den Blutdruck an beiden Armen. Nach welchem Wert richtet sich die Therapie?', ['Nach dem höheren Wert', 'Nach dem niedrigeren Wert', 'Nach dem Mittelwert', 'Immer nach dem rechten Arm'], [0], 'So steht es in den Hinweisen zum BPR Hypertensiver Notfall.', 'SAA/BPR 2025, PDF-S. 132'],

  // ======================= 4.4 Schock, Sepsis & Dehydratation =======================
  ['tf4-schock', 'Welche gehören zu den 4 Hauptgruppen der Schockklassifikation im BPR Schock?', ['obstruktiver Schock', 'anaphylaktischer Schock', 'vasovagaler Schock', 'distributiver Schock'], [0, 3], 'Die beiden anderen: hypovolämischer/hämorrhagischer und kardiogener Schock. Der anaphylaktische Schock ist eine Untergruppe des distributiven. Eine vasovagale Synkope ist kein Schock.', 'SAA/BPR 2025, PDF-S. 107'],
  ['tf4-schock', 'Welche klinischen Schockzeichen nennt der BPR?', ['verlängerte Rekapillarisierungszeit', 'Agitation oder Bewusstseinsstörung', 'RRsys < 90 mmHg', 'warme, trockene Haut'], [0, 1, 2], 'Außerdem Blässe und Kaltschweißigkeit. Frühzeichen ist die Tachykardie, der Blutdruck kann anfangs noch normal sein.', 'SAA/BPR 2025, PDF-S. 106'],
  ['tf4-schock', 'Was passiert pathophysiologisch im Schock?', ['Verminderte Perfusion lebenswichtiger Organe', 'Anaerober Stoffwechsel mit Laktatanstieg', 'Primär steigender Sauerstoffverbrauch ohne Perfusionsstörung', 'Ursache ist immer eine Hyperglykämie'], [0, 1], 'Hält der Schock an, drohen irreversible Zellschäden.', 'SAA/BPR 2025, PDF-S. 107'],
  ['tf4-schock', 'Welche Schockformen sind distributiv?', ['Schock durch Spannungspneumothorax', 'septischer Schock', 'Schock nach tagelangem Durchfall', 'neurogener Schock'], [1, 3], 'Auch der anaphylaktische Schock. Distributiv = Gefäßinsuffizienz mit Fehlverteilung des Volumens. Spannungspneumothorax: obstruktiv. Durchfall: hypovolämisch.', 'Prüfungswissen Kap. 3, PDF-S. 117'],
  ['tf4-schock', 'Welche Ursachen führen zum obstruktiven Schock?', ['Lungenarterienembolie', 'Spannungspneumothorax', 'Perikardtamponade', 'großer Vorderwandinfarkt'], [0, 1, 2], 'Der Blutfluss ist mechanisch behindert. Der Infarkt führt über das Pumpversagen zum kardiogenen Schock, ebenso die Myokarditis.', 'Prüfungswissen Kap. 3, PDF-S. 117, 124'],
  ['tf4-schock', 'Welche Aussagen zum kompensierten Schock stimmen?', ['Tachykardie ist ein frühes Zeichen', 'Der Blutdruck kann noch normal sein', 'Typisch ist eine Bradykardie', 'Der RRsys liegt immer unter 90 mmHg'], [0, 1], 'Die sympathoadrenerge Reaktion hält den Blutdruck anfangs aufrecht.', 'Prüfungswissen Kap. 3, PDF-S. 117–118'],
  ['tf4-schock', 'Warum keine Schocklage beim Traumapatienten?', ['Sie senkt den Hirndruck zu stark', 'Sie verschließt die Beinarterien', 'Sie kann innere Blutungen verstärken', 'Sie bringt nur wenig Blut zum Herzen zurück'], [2, 3], 'Der Autotransfusionseffekt ist gering. Außerdem wird das Zwerchfell komprimiert und der Patient unnötig bewegt.', 'Prüfungswissen Kap. 3, PDF-S. 123'],
  ['tf4-schock', 'Welche Kriterien hat der qSOFA laut Erläuterung im BPR Sepsis?', ['RRsys ≤ 100 mmHg', 'Herzfrequenz > 90/min', 'Atemfrequenz ≥ 22/min', 'GCS < 15'], [0, 2, 3], 'Je 1 Punkt; ≥ 2 Punkte plus Infektionsverdacht = hohes Risiko. Herzfrequenz und Temperatur zählen nur im NEWS2.', 'SAA/BPR 2025, PDF-S. 158'],
  ['tf4-schock', 'Ab wann folgst du laut BPR dem Sepsis-Pfad mit Volumengabe und Voranmeldung?', ['qSOFA ≥ 2 Punkte', 'NEWS2 ≥ 5 Punkte', 'NEWS2 ≥ 1 Punkt', 'qSOFA 1 Punkt ohne Infektionsverdacht'], [0, 1], 'Voraussetzung: Sepsis ist die wahrscheinlichste Ursache, Dehydratation unwahrscheinlich.', 'SAA/BPR 2025, PDF-S. 157'],
  ['tf4-schock', 'Welche Therapieziele nennt der BPR Sepsis?', ['MAD ≥ 65 mmHg', 'Ziel-SpO₂ 92–96 %', 'RRsys > 140 mmHg', 'Präklinische Antibiotikagabe durch den NotSan'], [0, 1], 'Antibiotika werden in Deutschland derzeit nicht auf Rettungsmitteln vorgehalten.', 'SAA/BPR 2025, PDF-S. 157–158'],
  ['tf4-schock', 'Ein Parameter im NEWS2 erreicht 3 Punkte, die Summe ist 4. Wie bewertest du das?', ['Mindestens moderates Risiko', 'Leichtes Risiko, da Summe ≤ 4', 'Der Score ist ungültig', 'Hohes Risiko ab sofort Reanimation'], [0], 'Der maximale Ausschlag in einer Kategorie zählt unabhängig von der Summe.', 'SAA/BPR 2025, PDF-S. 158'],
  ['tf4-schock', 'Welche Zeichen passen zur Dehydratation?', ['dunkler, konzentrierter Urin', 'trockene Haut in der Achsel', 'gestaute Halsvenen', 'feuchte Rasselgeräusche'], [0, 1], 'Außerdem borkige Zunge, Rekapillarisierungszeit > 2 s, Tachykardie, Hypotonie, Desorientierung, Schwindel, Obstipation, Durst. Gestaute Halsvenen und Rasselgeräusche passen zur Herzinsuffizienz.', 'SAA/BPR 2025, PDF-S. 125'],
  ['tf4-schock', 'Wie gehst du bei Dehydratation laut BPR vor?', ['bei schläfrigen Patienten langsam Wasser einflößen', 'wach und schluckfähig: zum Trinken animieren', 'zuerst prüfen, ob Hinweise auf eine Sepsis bestehen', 'auch wache Patienten bekommen immer 1.000 ml VEL'], [1, 2], 'Nicht wach oder nicht schluckfähig: i.v.-Zugang und VEL. Bei Sepsis-Hinweis Wechsel in den BPR Sepsis. Immer an eine Überladung mit Flüssigkeit denken.', 'SAA/BPR 2025, PDF-S. 125–126'],
  ['tf4-schock', 'Welche Aussagen zur SAA Vollelektrolytlösung stimmen?', ['≤ 12 Jahre: 20 ml/kgKG i.v.', '> 12 Jahre: 500–1.000 ml i.v.', 'kontraindiziert bei schwerer Dehydratation', 'wirkt im Gefäß nur etwa 20–30 min'], [1, 3], '≤ 12 Jahre: 10 ml/kgKG i.v. Repetition möglich. Schwere Dehydratation ist gerade eine Indikation. Nicht bei Hypervolämie, z. B. Lungenödem.', 'SAA/BPR 2025, SAA VEL, PDF-S. 71'],
  ['tf4-schock', 'Wann ist VEL kontraindiziert?', ['Kardiale Dekompensation / Lungenödem', 'Niereninsuffizienz mit Oligo-/Anurie', 'Septischer Schock', 'Verbrennung'], [0, 1], 'KI ist die Hypervolämie. Sepsis und Verbrennung sind Indikationen.', 'SAA/BPR 2025, PDF-S. 71'],
  ['tf4-schock', 'Warum sind alte Menschen besonders oft dehydriert?', ['Die Nieren halten im Alter zu viel Wasser zurück', 'Das Durstgefühl lässt nach', 'Ältere Menschen brauchen keine Flüssigkeit mehr', 'Schluckstörungen erschweren das Trinken'], [1, 3], 'Der BPR nennt außerdem Harninkontinenz, Durchfall, Fieber und Sommerhitze. Die Diagnose wird eher aus dem Gesamtbild gestellt, einzelne Kriterien sind wenig sensitiv.', 'SAA/BPR 2025, PDF-S. 126'],
  ['tf4-schock', 'Welche sind rhythmogene Ursachen eines kardiogenen Schocks?', ['AV-Block III°', 'Ventrikuläre Tachykardie', 'Myokardinfarkt', 'Spannungspneumothorax'], [0, 1], 'Myokardinfarkt ist myogen, Spannungspneu mechanisch (obstruktiv).', 'Prüfungswissen Kap. 3, PDF-S. 124'],
  ['tf4-schock', 'Wie lagerst du einen Patienten im kardiogenen Schock?', ['Oberkörper 15–30° erhöht', 'Schocklage mit Beinen hoch', 'Flach auf dem Rücken', 'Sitzend mit 90° und herabhängenden Beinen'], [0], 'Schocklage würde das insuffiziente Herz zusätzlich mit Volumen belasten.', 'Prüfungswissen Kap. 3, PDF-S. 72, 79'],
  // ---------- tf4-ekg Ergänzung (Schritt 39.5c, Themenabschnitt 3.1) ----------
  ['tf4-ekg', 'Welche Ableitungen sind die Standard-Brustwandableitungen nach Wilson im 12-Kanal-EKG?', ['V1–V6', 'I, II, III', 'aVR, aVL, aVF', 'die Ableitung über die Defi-Klebeelektroden'], [0], 'I–III sind die bipolaren Extremitätenableitungen nach Einthoven, aVR / aVL / aVF die unipolaren nach Goldberger. Zusatzableitungen wie V4R oder V7–V9 werden ergänzend geschrieben.', 'Themenabschnitt 3.1, Block 6']
);

window.ET_LERN.karten.push(
  // ======================= 4.1 Systematische EKG-Befundung =======================
  ['tf4-ekg', 'Nenne die Reihenfolge der systematischen EKG-Befundung.', ['Rhythmus (Sinus?)', 'Lagetyp', 'Herzfrequenz', 'Zeiten (P, PQ, QRS, QT)', 'Erregungsrückbildung (ST, T)', 'Q-Zacken und R-Progression'], 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Normalwerte der EKG-Zeiten?', ['P-Welle < 100 ms', 'PQ < 200 ms', 'QRS < 110 ms (≥ 120 ms = breit)', 'QT frequenzabhängig'], 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Infarktlokalisation nach Ableitungen?', ['Inferior: II, III, aVF', 'Anterior: V1–V4', 'Lateral: I, aVL, V5, V6', 'Posterior: ST-Senkung V2–V4 → V7–V9'], 'App EKG-Lexikon; SAA/BPR 2025, PDF-S. 117'],
  ['tf4-ekg', 'Wann leitest du V7–V9, wann V2R–V4R ab?', ['V7–V9: ST-Senkungen in V2–V4 (posteriorer Infarkt?)', 'V2R–V4R: ST-Hebungen in II, III, aVF (RV-Beteiligung?)'], 'SAA/BPR 2025, PDF-S. 117'],
  ['tf4-ekg', 'Was ist ein OMI und welche EKG-Bilder gehören dazu?', ['Okklusiver Myokardinfarkt: jedes EKG-Bild eines akuten Koronarverschlusses', 'Signifikante ST-Hebungen', 'De-Winter-T-Wellen, Wellens-Syndrom', 'Modifizierte Sgarbossa-Zeichen im kompletten LSB', 'Behandlung wie STEMI'], 'SAA/BPR 2025, PDF-S. 117'],
  ['tf4-ekg', 'Hohe, spitze T-Wellen – Differenzialdiagnosen?', ['Frühes Infarktstadium (Stadium 0)', 'Hyperkaliämie (ab ca. 6–7 mmol/l)', 'Linksventrikuläre Volumenbelastung', 'Vagotonie, Bradykardie'], 'Die 50 wichtigsten Fälle EKG, PDF-S. 66'],
  ['tf4-ekg', 'Was bedeuten die drei Buchstaben im Schrittmachercode?', ['1. Ort der Stimulation', '2. Ort der Wahrnehmung (A, V, D)', '3. Betriebsart: 0 keine Wahrnehmung, I Inhibition, T Triggerung, D beides'], 'Die 50 wichtigsten Fälle EKG, PDF-S. 46'],
  ['tf4-ekg', 'Wie sieht ein EKG bei Kammerstimulation durch einen Schrittmacher aus?', ['Spike vor jedem QRS', 'Breite, LSB-ähnliche Kammerkomplexe', 'ST-Veränderungen als Folge der Stimulation – nicht als Infarkt werten'], 'Die 50 wichtigsten Fälle EKG, PDF-S. 198'],
  ['tf4-ekg', 'Wann gilt eine Q-Zacke als pathologisch und was bedeutet sie?', ['Ab 40 ms Breite', 'Hinweis auf eine Myokardnarbe'], 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Was gilt für das EKG bei jeder Rhythmusstörung laut BPR?', ['12-Kanal-EKG vor, ggf. während und nach der Intervention', 'Mindestens Monitorstreifen ausdrucken', 'Zusätzlich Puls tasten (Pulsdefizit?)'], 'SAA/BPR 2025, PDF-S. 138, 140'],

  // ======================= 4.2 Rhythmusstörungen & Elektrotherapie =======================
  ['tf4-rhythm', 'Instabilitätszeichen bei Brady- und Tachykardie?', ['Schock', 'Bewusstseinsstörung', 'Synkope', 'Myokardischämie', 'Schwere Herzinsuffizienz (Lungenödem, Halsvenenstauung)', 'Bradykardie zusätzlich: HF < 40/min'], 'SAA/BPR 2025, PDF-S. 137–140'],
  ['tf4-rhythm', 'Stufenschema instabile Bradykardie?', ['Asystoliegefahr: kein Atropin, direkt Epinephrin', 'Sonst Atropin 0,5 mg i.v., Repetition nach 3–5 min, max. 3 mg', 'Wirkungslos → Epinephrin 5 µg i.v. jede Minute (1 mg/100 ml, 0,5 ml)', 'Anhaltende Bewusstseinsstörung → externer Schrittmacher + Analgesie'], 'SAA/BPR 2025, PDF-S. 45, 49, 137'],
  ['tf4-rhythm', 'Kriterien der Asystolie-Gefahr – und die Konsequenz?', ['Kürzliche Asystolie', 'AV-Block II° Typ Mobitz', 'AV-Block III° mit breitem QRS', 'Ventrikuläre Pausen > 3 s', '→ Schrittmacherelektroden sofort aufkleben, kein Atropin, direkt Epinephrin'], 'SAA/BPR 2025, PDF-S. 137–138'],
  ['tf4-rhythm', 'SAA Externe Schrittmacheranlage: Einstellungen?', ['Demand-Modus, 70/min', 'Start 25 mA, +10 mA bis jede Stimulation beantwortet wird', 'Dann +15 mA Sicherheitsüberschuss', 'Erfolg: Captures + tastbarer Puls'], 'SAA/BPR 2025, PDF-S. 35'],
  ['tf4-rhythm', 'SAA Kardioversion: Indikation, Kontraindikation, Energie?', ['Indikation: Tachykardie mit Instabilität und Bewusstlosigkeit', 'KI: fehlende Bewusstlosigkeit, Sinustachykardie', 'Synchronisiert, Erwachsene 150 J, ggf. 2× wiederholen'], 'SAA/BPR 2025, PDF-S. 34'],
  ['tf4-rhythm', 'Regelmäßige Breitkomplextachykardie (QRS > 120 ms) – wovon gehst du aus?', 'Von einer Kammertachykardie, bis das Gegenteil bewiesen ist.', 'SAA/BPR 2025, PDF-S. 140'],
  ['tf4-rhythm', 'Modifiziertes Valsalva-Manöver (Revert-Trial)?', ['Nur bei stabiler, regelmäßiger Schmalkomplextachykardie', 'Oberkörper erhöht ca. 15 s pressen (in Spritze pusten)', 'Dann flach hinlegen, Beine hochlagern'], 'SAA/BPR 2025, PDF-S. 140'],
  ['tf4-rhythm', 'Hyperkaliämie: Verdacht und Folgen?', ['Verdacht nach EVA: EKG, Vormedikation, Anamnese', 'Folgen: Sinusarrest, AV-Blockierungen, Ersatzrhythmen, Asystolie', 'Kein Metoprolol (BRASH-Syndrom)'], 'SAA/BPR 2025, PDF-S. 60, 138'],
  ['tf4-rhythm', 'Atropin: Kontraindikationen und Altersgrenze laut SAA?', ['KI: Überempfindlichkeit, Engwinkelglaukom', 'Vorsicht: Myasthenia gravis, Ileus, Schwangerschaft', 'Keine Anwendung < 18 Jahre'], 'SAA/BPR 2025, PDF-S. 45'],
  ['tf4-rhythm', 'Wer darf eine Tachykardie medikamentös behandeln?', 'Nur der Notarzt. Der NotSan behandelt die instabile, bewusstlose Tachykardie elektrisch (Kardioversion).', 'SAA/BPR 2025, PDF-S. 140'],

  // ======================= 4.3 Koronar-, Gefäß- & Hochdrucknotfälle =======================
  ['tf4-acs', 'ACS: Medikamente des NotSan mit Dosis?', ['ASS 250 mg i.v. (oral 200 mg), keine Repetition', 'Heparin 5.000 I.E. i.v., keine Repetition: bei STEMI, OMI, NSTE-ACS mit Risikofaktoren', 'Morphin bei NRS ≥ 6: 2 mg-weise, max. 10 mg', 'Antiemetikum nur bei Übelkeit'], 'SAA/BPR 2025, PDF-S. 43, 56, 117'],
  ['tf4-acs', 'Sauerstoff beim ACS – wann und mit welchem Ziel?', ['Nicht routinemäßig bei SpO₂ > 90 %', 'Indiziert bei Hypoxie, Dyspnoe, Herzinsuffizienz', 'Ziel-SpO₂ 94–96 %'], 'SAA/BPR 2025, PDF-S. 117'],
  ['tf4-acs', 'Kontraindikationen von ASS laut SAA?', ['Überempfindlichkeit (auch Salicylate)', 'Bestehende innere Blutung', 'Trauma mit nicht komprimierbarer Blutung', 'V.a. akutes Aortensyndrom', 'Blutungsneigung', 'Letztes Trimenon'], 'SAA/BPR 2025, PDF-S. 43'],
  ['tf4-acs', 'Metoprolol beim ACS: Indikation und Kontraindikationen?', ['Ind.: STEMI/OMI mit tachykardem VHF > 100/min (nicht schmerzbedingt) oder multiplen VES', 'KI: RRsys < 120, HF < 60, AV-Block II°/III°, akute Herzinsuffizienz, Verapamil, Hyperkaliämie', 'Dosis 2 mg + 2 mg + 1 mg i.v. (max. 5 mg)', 'Nicht zeitgleich mit Nitro'], 'SAA/BPR 2025, PDF-S. 60'],
  ['tf4-acs', 'Akutes Aortensyndrom: Hochrisiko-Befunde „Thoraxschmerz plus 1“?', ['Pulsdefizit (stärkster Hinweis)', 'Blutdruckdifferenz > 20 mmHg', 'Neurologische Symptome', 'Hypotension / Schock'], 'SAA/BPR 2025, PDF-S. 115'],
  ['tf4-acs', 'Akutes Aortensyndrom: Therapie und Zielwerte?', ['Load-go-and-treat, Analgesie', 'Urapidil ab RRsys > 140 mmHg', 'Ziel RRsys 100–120 mmHg, nicht unter 80', 'Kein ASS, kein Heparin'], 'SAA/BPR 2025, PDF-S. 43, 56, 70, 114–115'],
  ['tf4-acs', 'Die 6 P des arteriellen Verschlusses – und die Therapie?', ['Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration', 'Heparin 5.000 I.E. i.v.', 'Tieflagerung und Immobilisation', 'Analgesie, Gefäßchirurgie'], 'SAA/BPR 2025, PDF-S. 120'],
  ['tf4-acs', 'Hypertensiver Notfall: Definition und Standardtherapie?', ['RRsys > 220 mmHg + Organsymptome', 'Urapidil 5 mg langsam i.v., Repetition nach 5 min, max. 25 mg', 'Max. 20 % Senkung, RR alle 5 min', 'Symptomfrei: keine Senkung'], 'SAA/BPR 2025, PDF-S. 70, 131–132'],
  ['tf4-acs', 'Hypertensiver Notfall: Ausnahmen bei den Zielwerten?', ['Angina pectoris / Lungenödem: RRsys < 180 mmHg', 'Schlaganfall-Hinweis: nicht unter 180 mmHg', 'Aortensyndrom: deutlich tiefer (BPR Aortensyndrom 100–120 mmHg)'], 'SAA/BPR 2025, PDF-S. 115, 132'],
  ['tf4-acs', 'Glyceroltrinitrat: wichtigste Kontraindikationen?', ['RRsys < 100 mmHg, Schock', 'Inferiorer Infarkt mit RV-Beteiligung', 'PDE-5-Hemmer', 'Schwere Klappenstenosen, HOCM', 'V.a. Hirndruck / intrakranielle Blutung'], 'SAA/BPR 2025, PDF-S. 55'],

  // ======================= 4.4 Schock, Sepsis & Dehydratation =======================
  ['tf4-schock', 'Klinische Schockzeichen laut BPR Schock?', ['RRsys < 90 mmHg', 'Verlängerte Rekapillarisierungszeit', 'Blässe, Kaltschweißigkeit', 'Agitation, Bewusstseinsstörung'], 'SAA/BPR 2025, PDF-S. 106'],
  ['tf4-schock', 'Die 4 Hauptgruppen der Schockformen mit Beispielen?', ['Hypovolämisch/hämorrhagisch: Blutung, Erbrechen, Verbrennung', 'Distributiv: Anaphylaxie, Sepsis, neurogen', 'Kardiogen: Infarkt, Rhythmusstörung', 'Obstruktiv: LAE, Spannungspneu, Perikardtamponade'], 'SAA/BPR 2025, PDF-S. 107; Prüfungswissen Kap. 3, PDF-S. 117'],
  ['tf4-schock', 'Pathophysiologie des Schocks in einem Satz?', 'Verminderte Organperfusion → zu wenig Sauerstoff für den aeroben Stoffwechsel → anaerober Stoffwechsel mit Laktatanstieg → bei Fortbestehen irreversible Zellschäden.', 'SAA/BPR 2025, PDF-S. 107'],
  ['tf4-schock', 'Kompensierter Schock: Mechanismen?', ['Katecholamine aus dem Nebennierenmark', 'α-Rezeptoren: Vasokonstriktion (Zentralisation)', 'β1-Rezeptoren: Herzfrequenz und Kraft steigen', 'Frühzeichen Tachykardie bei noch normalem RR'], 'Prüfungswissen Kap. 3, PDF-S. 117–118'],
  ['tf4-schock', 'qSOFA – Kriterien und Bewertung?', ['AF ≥ 22/min', 'RRsys ≤ 100 mmHg', 'Akute Vigilanzminderung (GCS < 15)', '≥ 2 Punkte + Infektionsverdacht = hohes Risiko'], 'SAA/BPR 2025, PDF-S. 158'],
  ['tf4-schock', 'BPR Sepsis: Maßnahmen und Ziele?', ['Bei qSOFA ≥ 2 und/oder NEWS2 ≥ 5', 'O₂ bedarfsgerecht, Ziel-SpO₂ 92–96 %', 'i.v.-Zugang, angepasste VEL-Gabe', 'Ziel MAD ≥ 65 mmHg', 'Voranmeldung, rascher Transport'], 'SAA/BPR 2025, PDF-S. 157–158'],
  ['tf4-schock', 'NEWS2: Risikostufen?', ['≤ 4 Punkte: leichtes Risiko', '5–6 Punkte: moderates Risiko', '≥ 7 Punkte: hohes Risiko', '3 Punkte in einem Parameter: mindestens moderat'], 'SAA/BPR 2025, PDF-S. 158'],
  ['tf4-schock', 'Dehydratation: Zeichen und Vorgehen?', ['Trockene Axilla, borkige Zunge, Rekap > 2 s, Tachykardie, Hypotonie', 'Erst Sepsis ausschließen', 'Wach und schluckfähig: trinken lassen', 'Sonst i.v.-Zugang + VEL'], 'SAA/BPR 2025, PDF-S. 125'],
  ['tf4-schock', 'SAA VEL: Dosierung, Kontraindikationen, Wirkdauer?', ['> 12 J: 500–1.000 ml, ≤ 12 J: 10 ml/kgKG', 'KI: Hypervolämie (Dekompensation, Lungenödem, Anurie)', 'Intravasaler Effekt nur 20–30 min'], 'SAA/BPR 2025, PDF-S. 71'],
  ['tf4-schock', 'Kardiogener Schock: Was tust du, was lässt du?', ['Oberkörper 15–30°', 'O₂ bedarfsgerecht, 12-Kanal-EKG, ACS-Therapie', 'Nur kleine Volumenboli (125–250 ml)', 'NA für Katecholamine, PCI-Klinik', 'Kein Nitro (KI ab RRsys < 100), Furosemid praktisch nie (SAA: Hypotonie = Nutzen-Risiko-Abwägung)'], 'App-Fall „Kardiogener Schock“; Prüfungswissen Kap. 3, PDF-S. 72']
);

// ======================= Ergänzung 10.12.2026: Lückenprüfung Themenfeld-4-Kompendium =======================
window.ET_LERN.fragen.push(
  ['tf4-ekg', 'Ab welcher ST-Hebung in V2–V3 erfüllt eine 55-jährige Frau das STEMI-Kriterium (ESC)?', ['≥ 1,5 mm (0,15 mV)', '≥ 2,5 mm (0,25 mV)', '≥ 0,5 mm (0,05 mV)', '≥ 3 mm (0,3 mV)'], [0], 'ESC: V2–V3 Frauen ≥ 1,5 mm, Männer ≥ 40 J. ≥ 2 mm, Männer < 40 J. ≥ 2,5 mm; übrige Ableitungen ≥ 1 mm; V7–V9 und V3R/V4R ≥ 0,5 mm – jeweils in ≥ 2 benachbarten Ableitungen.', 'TF4'],
  ['tf4-ekg', 'Ableitung I positiv, II und III überwiegend negativ. Was trifft zu?', ['Überdrehter Linkstyp, z.B. bei linksanteriorem Hemiblock', 'Der Befund ist immer pathologisch', 'Steiltyp – Normalbefund bei Jugendlichen', 'Typisches Zeichen der akuten Lungenembolie'], [0, 1], 'Die LAE führt eher zum (neuen) Rechts- oder überdrehten Rechtstyp. Steiltyp: II und III positiv.', 'TF4'],
  ['tf4-ekg', 'Bei einem Herzgesunden ist Ableitung I plötzlich komplett negativ, aVR und aVL wirken vertauscht. Was ist am wahrscheinlichsten?', ['Rote und gelbe Extremitätenelektrode vertauscht', 'Akuter Seitenwandinfarkt', 'Linksanteriorer Hemiblock', 'Hyperkaliämie'], [0], 'Vertauschte Armelektroden invertieren Ableitung I und täuschen einen (überdrehten) Rechtstyp vor. Erst Elektroden prüfen, dann deuten.', 'TF4'],
  ['tf4-ekg', 'Dein EKG läuft mit 50 mm/s. Wie viel Zeit entspricht 1 mm?', ['0,02 s', '0,04 s', '0,2 s', '0,1 s'], [0], '50 mm/s: 1 mm = 0,02 s; 25 mm/s: 1 mm = 0,04 s. Wer den Vorschub verwechselt, halbiert oder verdoppelt alle Zeiten.', 'TF4'],
  ['tf4-ekg', 'Welche Befunde passen zum kompletten Linksschenkelblock?', ['breites S in I und V6', 'rSR’ (M-Form) in V1', 'QRS ≥ 120 ms', 'breites, gekerbtes R in I, aVL, V5/V6'], [2, 3], 'Dazu tiefes QS bzw. rS in V1–V3. rSR’ in V1 mit breitem S in I/V6 ist der Rechtsschenkelblock. Beim LSB ist die ST-Strecke sekundär verändert – Infarktdiagnostik mit den modifizierten Sgarbossa-Zeichen.', 'TF4'],
  ['tf4-ekg', 'Brustschmerz bei bekanntem LSB. Welche Befunde sind modifizierte Sgarbossa-Zeichen (Behandlung wie STEMI laut BPR ACS)?', ['konkordante ST-Hebung ≥ 1 mm bei positivem QRS', 'diskordante ST-Senkung von 1 mm in V5/V6', 'konkordante ST-Senkung ≥ 1 mm in V1–V3', 'diskordante ST-Hebung von 10 % der S-Zacke'], [0, 2], 'Drittes Zeichen: diskordante ST-Hebung ≥ 25 % der vorangehenden S-Zacke. Ein positives Zeichen reicht. Eine kleine diskordante ST-Verschiebung ist beim LSB normal. Die Punktwertung (≥ 3 Punkte) stammt aus dem Original-Sgarbossa-Score.', 'SAA/BPR 2025, PDF-S. 117; TF4'],
  ['tf4-ekg', 'Schrittmacher-Spikes fallen mitten in Eigenaktionen und auf die T-Welle. Was liegt vor und was droht?', ['Undersensing (Wahrnehmungsausfall)', 'Kammerflimmern durch Spike auf T – Defibrillator bereithalten', 'Exit-Block (Capture-Verlust)', 'Oversensing durch Muskelpotenziale'], [0, 1], 'Exit-Block = Spike ohne folgende Herzaktion. Oversensing = Schrittmacher wird durch Fremdsignale gehemmt → Pausen.', 'TF4'],
  ['tf4-ekg', 'Den Schrittmacher-Spikes folgen keine QRS-Komplexe, der Patient ist bradykard und hypoton. Welche Ursachen kommen in Betracht?', ['Muskelzittern, das der Schrittmacher für Herzschläge hält', 'Myokardischämie', 'verrutschte Sonde', 'Hyperkaliämie'], [1, 2, 3], 'Capture-Verlust (Exit-Block), auch durch eine schwache Batterie. Bei Hyperkaliämie steigt die Reizschwelle. Hält er Muskelzittern für Herzschläge (Oversensing), gibt er keine Spikes ab. Vorgehen nach BPR Instabile Bradykardie, ggf. externer Schrittmacher.', 'TF4'],
  ['tf4-ekg', 'Welche EKG-Befunde sprechen eher für eine Perikarditis als für einen STEMI?', ['neue tiefe Q-Zacken in V1–V4', 'ST-Hebung in II, III, aVF mit Senkung in I und aVL', 'muldenförmige ST-Hebungen in fast allen Ableitungen', 'PQ-Senkungen'], [2, 3], 'Bei der Perikarditis fehlen Spiegelbilder außer in aVR. Eine regional begrenzte Hebung mit spiegelbildlicher Senkung ist typisch für den STEMI.', 'TF4'],

  ['tf4-rhythm', 'AV-Block III° mit breiten Ersatzkomplexen, HF 30/min, RR 70/40 mmHg. Was trifft zu?', ['Du gibst direkt Epinephrin, ohne Atropin', 'Der Ersatzrhythmus kommt aus dem Sinusknoten', 'Schrittmacherelektroden klebst du sofort auf', 'Du gibst erst Atropin bis zur Höchstdosis von 3 mg'], [0, 2], 'Der Ersatzrhythmus entsteht unterhalb des His-Bündels, dort wirkt der Vagus kaum und Atropin meist nicht. AV-Block III° mit breitem QRS = Asystoliegefahr: Der BPR geht ohne Atropin zu Epinephrin, 5 µg i.v. jede Minute. Steigt die Frequenz nicht und bleibt das Bewusstsein gestört: Schrittmacher.', 'SAA/BPR 2025, PDF-S. 49, 137–138; TF4'],
  ['tf4-rhythm', 'Wie unterscheidest du den AV-Block II° Typ Wenckebach vom Typ Mobitz?', ['Wenckebach: gilt laut BPR als Asystoliegefahr', 'Wenckebach: PQ wird länger, bis ein QRS ausfällt', 'Mobitz: PQ bleibt gleich, plötzlich fällt ein QRS aus', 'Mobitz: P-Wellen und QRS laufen unabhängig voneinander'], [1, 2], 'Mobitz gilt laut BPR als Asystoliegefahr: Der Block liegt tiefer und kann plötzlich in eine Asystolie übergehen. Wenckebach liegt meist im AV-Knoten und ist eher gutartig. Laufen P-Wellen und QRS unabhängig: AV-Block III°.', 'SAA/BPR 2025, PDF-S. 137; TF4'],
  ['tf4-rhythm', 'Sinustachykardie 140/min bei septischem Schock. Warum kardiovertierst du nicht?', ['Die SAA nennt die Sinustachykardie als Kontraindikation', 'Kardiovertiert wird erst über 200/min', 'Kardiovertieren darf nur der Notarzt', 'Das Herz schlägt schnell, um den Kreislauf zu stützen'], [0, 3], 'Sie ist eine Bedarfstachykardie. Behandelt wird die Ursache (z.B. Volumen, BPR Sepsis). Eine Frequenzgrenze gibt es nicht. Der NotSan kardiovertiert bei kardial bedingter Tachykardie mit Instabilität und Bewusstlosigkeit.', 'SAA/BPR 2025, PDF-S. 34; TF4'],
  ['tf4-rhythm', 'Was droht, wenn du eine VT mit Puls versehentlich unsynchronisiert schockst?', ['Der Schock kann in die T-Welle fallen und Kammerflimmern auslösen', 'Nichts – synchron und asynchron sind gleichwertig', 'Nur eine kurze Asystolie, die sich immer selbst beendet', 'Der Defibrillator verweigert dann jede weitere Schockabgabe'], [0], 'Sync legt den Schock in die R-Zacke. Viele Geräte schalten nach dem Schock auf asynchron zurück – vor jedem weiteren Schock Sync prüfen.', 'SAA/BPR 2025, PDF-S. 34; TF4'],
  ['tf4-rhythm', 'Schnelle, breite, völlig unregelmäßige Tachykardie (> 200/min) bei bekanntem WPW-Syndrom. Was trifft zu?', ['Adenosin und Verapamil können Kammerflimmern auslösen', 'ein Betablocker ist hier das Mittel der Wahl', 'instabil und bewusstlos: synchronisierte Kardioversion', 'Verdacht auf Vorhofflimmern mit Leitung über die Zusatzbahn'], [0, 2, 3], 'Das Bild heißt FBI (fast, broad, irregular). Wird der AV-Knoten gebremst (Adenosin, Betablocker, Verapamil), läuft jede Vorhoferregung über die Zusatzbahn auf die Kammer. Medikamente bei Tachykardie gibt ohnehin nur der Notarzt.', 'SAA/BPR 2025, PDF-S. 139–140; TF4'],
  ['tf4-rhythm', 'Welche Aussagen zur Torsade de pointes stimmen?', ['Eine kurze QT-Zeit begünstigt sie', 'Der Sync-Modus erkennt die QRS-Komplexe besonders sicher', 'Die QRS-Komplexe drehen sich spindelförmig um die Grundlinie', 'Der Notarzt gibt Magnesium i.v.'], [2, 3], 'Sie ist eine polymorphe VT. Begünstigt wird sie durch lange QT-Zeit, Hypokaliämie und Hypomagnesiämie. Der Sync-Modus findet oft keine R-Zacke → SAA: ggf. manuelle Schockauslösung; pulslos = Defibrillation nach BPR Reanimation.', 'SAA/BPR 2025, PDF-S. 34; TF4'],
  ['tf4-rhythm', 'Welche Aussagen zur Hyperkaliämie-Therapie stimmen?', ['Die SAA/BPR 2025 enthalten dafür kein Medikament für den NotSan', 'Salbutamol 2,5 mg ist nach SAA auch bei Hyperkaliämie vorgesehen', 'Calcium wirkt etwa 24 Stunden', 'Calcium schützt den Herzmuskel, senkt das Kalium aber nicht'], [0, 3], 'Calcium wirkt nur ca. 30–60 min, dann müssen Shift-Therapie und Dialyse folgen. Calcium, Insulin-Glucose, Bicarbonat und hoch dosiertes Salbutamol (10–20 mg) sind Notarzt-/Kliniktherapie. SAA Salbutamol hat nur die Indikation Bronchialobstruktion.', 'TF4; SAA/BPR 2025, PDF-S. 67'],
  ['tf4-rhythm', 'In welcher Reihenfolge verändert sich das EKG typischerweise mit steigendem Kalium?', ['Spitze T-Wellen → PQ-Verlängerung/P-Abflachung → P-Verlust und breiter QRS → Sinuswelle', 'Breiter QRS → spitze T-Wellen → U-Wellen → Sinuswelle', 'U-Wellen → ST-Senkung → flache T-Wellen → Asystolie', 'P-Verlust → spitze T-Wellen → QT-Verlängerung → Torsade'], [0], 'U-Wellen, ST-Senkung und flache T sind Zeichen der Hypokaliämie. Die Kalium-Grenzwerte der Stadien sind nur grobe Orientierung.', 'TF4'],
  ['tf4-rhythm', 'Warum kann der externe Schrittmacher bei schwerer Hyperkaliämie versagen?', ['Die Reizschwelle des Myokards steigt – Capture-Verlust', 'Kalium isoliert die Klebeelektroden', 'Der Demand-Modus ist bei Hyperkaliämie verboten', 'Die Frequenz muss dann über 120/min liegen'], [0], 'Darum bei Verdacht (EVA) früh Notarzt: Membranstabilisierung mit Calcium vor bzw. neben dem Pacing.', 'TF4; SAA/BPR 2025, PDF-S. 138'],

  ['tf4-acs', 'Inferiorer STEMI, RR 85/50 mmHg, gestaute Halsvenen, Lunge frei. Was trifft zu?', ['kein Glyceroltrinitrat', 'V2R–V4R ableiten', 'Oberkörper hoch, um das Herz zu entlasten', 'VEL vorsichtig nach Wirkung'], [0, 1, 3], 'Verdacht auf Rechtsherzinfarkt. Der rechte Ventrikel ist vorlastabhängig: flach lagern. Nitro ist bei RV-Beteiligung und RRsys < 100 mmHg kontraindiziert (SAA).', 'SAA/BPR 2025, PDF-S. 55, 117; TF4'],
  ['tf4-acs', 'Was beschreibt die Killip-Klassifikation?', ['Den Schweregrad der Linksherzinsuffizienz beim Infarkt – von „kein Rasseln“ (I) bis kardiogener Schock (IV)', 'Die Infarktlokalisation nach Ableitungen', 'Die Blutungsgefahr unter Heparin', 'Den richtigen Zeitpunkt für die Lyse'], [0], 'I kein Rasseln · II Rasseln < 50 % der Lunge / 3. Herzton · III Lungenödem · IV kardiogener Schock. Mit der Klasse steigt die Sterblichkeit.', 'TF4'],
  ['tf4-acs', 'Welche Aussagen zur Aortendissektion Stanford Typ A stimmen?', ['ST-Hebungen schließen sie aus', 'Es droht eine Perikardtamponade', 'Die Aorta ascendens ist beteiligt', 'Sie wird meist ohne Operation behandelt'], [1, 2], 'Typ A = Notfall-OP. Verlegt sie den Abgang einer Koronararterie, sieht das EKG wie ein inferiorer STEMI aus. BPR: „auch ST-Hebungen möglich“ – kein ASS, kein Heparin. Typ B (nur distal der linken A. subclavia) meist konservativ.', 'SAA/BPR 2025, PDF-S. 114; TF4'],
  ['tf4-acs', 'Was unterlässt du an der Extremität mit akutem arteriellem Verschluss?', ['Wärmflasche auflegen', 'Blutdruck messen', 'weich mit Watte polstern', 'hoch lagern'], [0, 1, 3], 'Auch keine venöse Punktion, keine i.m.-Injektion, kein Kühlpack. Watte polstert und hält warm. Dazu nach BPR: Tieflagerung, Immobilisation, Heparin 5.000 I.E. i.v.', 'SAA/BPR 2025, PDF-S. 120; TF4'],
  ['tf4-acs', 'Wie lange tolerieren Nerven und Skelettmuskel eine komplette Ischämie ungefähr?', ['Nerven ca. 2–4 h, Muskel ca. 6 h', 'Nerven ca. 12 h, Muskel ca. 24 h', 'Nerven ca. 10 min, Muskel ca. 30 min', 'Beide unbegrenzt, wenn die Extremität gekühlt wird'], [0], 'Danach drohen bleibende Schäden. Nach langer Ischämie droht bei Wiedereröffnung ein Reperfusionssyndrom (Hyperkaliämie, Azidose, Myoglobin).', 'TF4'],
  ['tf4-acs', 'RR 230/120 mmHg, die Patientin ist beschwerdefrei und neurologisch unauffällig. Was gilt laut BPR?', ['Keine RR-Senkung, solange sie symptomfrei ist', 'Bei verordneter Dauertherapie ggf. Vorziehen der Medikation', 'Urapidil 5 mg i.v. bis RRsys < 140 mmHg', 'Glyceroltrinitrat 2 Hübe zur Senkung'], [0, 1], 'Hypertensiver Notfall = RRsys > 220 mmHg plus Organsymptome. Ohne Symptome keine RR-Senkung.', 'SAA/BPR 2025, PDF-S. 131–132'],
  ['tf4-acs', 'Ein ACS-Patient bekommt ASS oral, weil kein Zugang gelingt. Welche Dosis nennt die SAA?', ['200 mg', '150–300 mg nach Wahl', '500 mg', '100 mg'], [0], 'SAA ASS: oral 200 mg, i.v. 250 mg, keine Repetition. Das Kompendium nennt 150–300 mg p.o. – prüfungsverbindlich ist die SAA.', 'SAA/BPR 2025, PDF-S. 43'],
  ['tf4-acs', 'Welche sind laut SAA Kontraindikationen für Morphin?', ['Übelkeit nach der letzten Morphin-Gabe', 'Sopor oder Koma', 'Somnolenz', 'Atemdepression'], [1, 3], 'Außerdem Überempfindlichkeit; keine Anwendung bei Kindern < 21 kgKG. Somnolenz und obstruktive Atemwegserkrankungen (z. B. COPD) sind nur „Nutzen-Risiko-Abwägung“. Das Kompendium nennt zusätzlich „GCS < 14“ und „RR < 90 mmHg“ – das steht so nicht in der SAA Morphin.', 'SAA/BPR 2025, PDF-S. 62'],

  ['tf4-schock', 'Welcher Vasopressor ist laut S3-Leitlinie beim infarktbedingten kardiogenen Schock 1. Wahl?', ['Noradrenalin', 'Dopamin', 'Adrenalin als Dauerinfusion', 'Urapidil'], [0], 'Noradrenalin (Ziel MAD ≥ 65 mmHg), als Inotropikum Dobutamin; Dopamin soll nicht verwendet werden. Katecholamin-Perfusoren sind Notarzt-Maßnahme.', 'TF4'],
  ['tf4-schock', 'Welche Aussagen zum infarktbedingten kardiogenen Schock stimmen?', ['Meist sind mindestens 40 % des linken Ventrikels ausgefallen', '1.000 ml VEL im Schuss sind die erste Maßnahme', 'Kausal hilft nur die rasche Wiedereröffnung des Gefäßes (PCI)', 'Beine hoch verbessert den Kreislauf zuverlässig'], [0, 2], 'Sinkender Blutdruck verschlechtert die Koronarperfusion – eine Abwärtsspirale. Beine hoch und viel Volumen überfluten den schwachen linken Ventrikel → Lungenödem.', 'TF4'],
  ['tf4-schock', 'Unter welchem systolischen Blutdruck ist Glyceroltrinitrat laut SAA kontraindiziert?', ['RRsys < 100 mmHg', 'RRsys < 90 mmHg', 'RRsys < 80 mmHg', 'RRsys < 120 mmHg'], [0], 'SAA Glyceroltrinitrat: KI Schock und RRsys < 100 mmHg; RRsys ≤ 120 mmHg = Vorsicht.', 'SAA/BPR 2025, PDF-S. 55'],
  ['tf4-schock', 'Was gehört zur NotSan-Versorgung beim kardiogenen Schock durch STEMI?', ['Glyceroltrinitrat gegen den Brustschmerz', 'ASS und Heparin, wenn keine KI besteht', '12-Kanal-EKG telemetrisch übertragen', 'Voranmeldung im PCI-Zentrum mit Schockraum'], [1, 2, 3], 'Nitro ist bei Schock und RRsys < 100 mmHg kontraindiziert. Katecholamine gibt der Notarzt – und dann Noradrenalin statt Dopamin.', 'SAA/BPR 2025, PDF-S. 55, 116–117; TF4']
);
window.ET_LERN.karten.push(
  ['tf4-ekg', 'STEMI-Kriterien nach ESC (ST-Hebung am J-Punkt)?', ['In ≥ 2 benachbarten Ableitungen', 'Alle außer V2–V3: ≥ 1 mm', 'V2–V3: Männer ≥ 40 J. ≥ 2 mm, Männer < 40 J. ≥ 2,5 mm, Frauen ≥ 1,5 mm', 'V7–V9 und V3R/V4R: ≥ 0,5 mm', 'Spiegelbildliche Senkungen stützen die Diagnose'], 'TF4'],
  ['tf4-ekg', 'Überdrehter Links- und Rechtstyp – woran denkst du?', ['Überdrehter Linkstyp (I pos, II/III neg): linksanteriorer Hemiblock, Z.n. Vorderwandinfarkt – immer pathologisch', 'Überdrehter Rechtstyp: linksposteriorer Hemiblock, akute Rechtsherzbelastung (LAE)', 'Neuer Rechtstyp beim Erwachsenen: an LAE denken', 'Immer auch: Elektroden vertauscht?'], 'TF4'],
  ['tf4-ekg', 'Rechts- vs. Linksschenkelblock im EKG?', ['Beide: QRS ≥ 120 ms', 'RSB: rSR’ (M-Form) in V1/V2, breites S in I und V6', 'LSB: breites, gekerbtes R in I, aVL, V5/V6; tiefes QS/rS in V1–V3', 'LSB: ST-Strecke sekundär verändert → modifizierte Sgarbossa-Zeichen'], 'TF4'],
  ['tf4-ekg', 'Modifizierte Sgarbossa-Zeichen (LSB oder Schrittmacher)?', ['Konkordante ST-Hebung ≥ 1 mm bei positivem QRS', 'Konkordante ST-Senkung ≥ 1 mm in V1–V3', 'Diskordante ST-Hebung ≥ 25 % der S-Zacke', 'Ein Zeichen reicht → OMI, behandeln wie STEMI (BPR ACS)'], 'SAA/BPR 2025, PDF-S. 117; TF4'],
  ['tf4-ekg', 'Schrittmacher-Fehlfunktionen: Exit-Block, Undersensing, Oversensing?', ['Exit-Block: Spike ohne Herzaktion (Hyperkaliämie, Ischämie, Dislokation, Batterie)', 'Undersensing: Spikes in Eigenaktionen, Spike auf T → Kammerflimmern möglich', 'Oversensing: Fremdsignale hemmen den Schrittmacher → Pausen, Asystolie', 'Immer Puls und Klinik prüfen'], 'TF4'],
  ['tf4-ekg', 'Wo klebst du beim 12-Kanal-EKG die Brustwandelektroden V1 bis V6?', ['V1 / V2: 4. ICR rechts / links neben dem Brustbein', 'V4: 5. ICR, linke Medioklavikularlinie; V3 zwischen V2 und V4', 'V5 / V6: auf Höhe V4, vordere / mittlere Axillarlinie'], 'Notfallsanitäter Heute, PDF-S. 689'],
  ['tf4-ekg', 'Wo klebst du V7, V8 und V9 und wo V3R und V4R?', ['V7–V9 auf Höhe V4: hintere Axillarlinie, Mitte Schulterblatt, neben der Wirbelsäule', 'V4R: 5. ICR, rechte Medioklavikularlinie; V3R zwischen V1 und V4R', 'Ableitungen auf dem Ausdruck von Hand umbenennen'], 'Notfallsanitäter Heute, PDF-S. 689'],
  ['tf4-ekg', 'Typische Fehlerquellen beim EKG-Schreiben?', ['Rot/Gelb vertauscht: Ableitung I negativ, falscher Rechtstyp', 'V1/V2 zu hoch geklebt: falsches Schenkelblock-/Brugada-Bild', 'Kältezittern: Pseudo-Vorhofflimmern; Heizdecke: 50-Hz-Artefakt', 'Vorschub: 50 mm/s → 1 mm = 0,02 s; 25 mm/s → 1 mm = 0,04 s'], 'TF4'],
  ['tf4-ekg', 'ST-Hebung, aber kein STEMI – welche Imitatoren kennst du?', ['Perikarditis: diffus, muldenförmig, PQ-Senkung, keine Spiegelbilder (außer aVR)', 'Aortendissektion Typ A: verlegter RCA-Abgang → inferiore Hebung – kein ASS/Heparin', 'Schrittmacher-Stimulation und LSB: sekundäre ST-Veränderungen'], 'TF4; SAA/BPR 2025, PDF-S. 114'],

  ['tf4-rhythm', 'AV-Blöcke: Merkmale und Gefahr?', ['I°: PQ > 200 ms, alle P übergeleitet', 'II° Wenckebach: PQ wird länger bis zum QRS-Ausfall – meist gutartig', 'II° Mobitz: PQ konstant, plötzlicher Ausfall – Asystoliegefahr (BPR)', 'III°: P und QRS unabhängig; breiter Ersatz < 40/min = Asystoliegefahr: kein Atropin, direkt Epinephrin (BPR)'], 'SAA/BPR 2025, PDF-S. 137–138; TF4'],
  ['tf4-rhythm', 'Tachykardien nach QRS-Breite und Regelmäßigkeit?', ['Schmal-regelmäßig: Sinustachykardie, AVNRT, Vorhofflattern (oft 150/min)', 'Schmal-unregelmäßig: Vorhofflimmern', 'Breit-regelmäßig: VT bis zum Beweis des Gegenteils', 'Breit-unregelmäßig: polymorphe VT/Torsade, FBI (Vorhofflimmern bei WPW)'], 'TF4; SAA/BPR 2025, PDF-S. 140'],
  ['tf4-rhythm', 'Synchronisierte Kardioversion vs. Defibrillation?', ['Kardioversion: Tachykardie mit Puls, Schock in die R-Zacke (Sync), Erwachsene 150 J (SAA)', 'Defibrillation: VF/pulslose VT, sofort, unsynchronisiert', 'Unsynchronisierter Schock bei VT mit Puls → Kammerflimmern möglich', 'Sync vor jedem weiteren Schock prüfen (geräteabhängig)'], 'SAA/BPR 2025, PDF-S. 33–34; TF4'],
  ['tf4-rhythm', 'Tachykardie-Medikamente des Notarztes (nicht NotSan)?', ['Adenosin: AVNRT (stabil, schmal, regelmäßig)', 'Amiodaron: VT, nach erfolgloser Kardioversion', 'Magnesium: Torsade de pointes', 'Ajmalin: FBI – dort keine AV-Knoten-Blocker'], 'TF4; SAA/BPR 2025, PDF-S. 140'],
  ['tf4-rhythm', 'Hyperkaliämie: Was kann der NotSan tun, was ist Notarzt/Klinik?', ['NotSan: erkennen (EVA, 12-Kanal-EKG), kein Metoprolol, Schrittmacher bereit, früh Notarzt, Klinik mit Dialyse', 'Notarzt/Klinik: Calciumglukonat (Membranschutz), Insulin-Glucose, ggf. Bicarbonat, Salbutamol hoch dosiert', 'Definitiv: Dialyse', 'Calcium nicht bei Digitalis-Intoxikation, nicht mit Bicarbonat im selben Zugang'], 'TF4; SAA/BPR 2025, PDF-S. 138'],
  ['tf4-rhythm', 'Hyperkaliämie-T vs. Erstickungs-T beim Infarkt?', ['Hyperkaliämie: schmalbasig, symmetrisch, spitz, in vielen Ableitungen', 'Infarkt: breitbasig, regional im Infarktgebiet', 'Bei Hyperkaliämie folgen PQ-Verlängerung, P-Verlust, breiter QRS, Sinuswelle'], 'TF4'],

  ['tf4-acs', 'Rechtsherzinfarkt: Zeichen und Konsequenz?', ['Inferiorer STEMI (proximale RCA) + Hypotonie + gestaute Halsvenen + freie Lunge', 'V2R–V4R: ST-Hebung ≥ 0,5 mm', 'Kein Glyceroltrinitrat (SAA-KI)', 'Flach lagern, VEL vorsichtig nach Wirkung (Lehrbuch)'], 'SAA/BPR 2025, PDF-S. 55, 117; TF4'],
  ['tf4-acs', 'Killip-Klassifikation?', ['I: kein Rasseln', 'II: Rasseln < 50 % der Lunge, 3. Herzton', 'III: Lungenödem', 'IV: kardiogener Schock'], 'TF4'],
  ['tf4-acs', 'Aortendissektion: Stanford A und B?', ['A: Aorta ascendens beteiligt (ca. 2/3) – Notfall-OP; Tamponade, Koronarverlegung (inferiorer STEMI möglich)', 'B: nur distal der linken A. subclavia – meist konservativ', 'Beide: kein ASS, kein Heparin; Ziel RRsys 100–120 mmHg (BPR AAS)'], 'SAA/BPR 2025, PDF-S. 114–115; TF4'],
  ['tf4-acs', 'Arterieller Verschluss: Was tust du nicht?', ['Nicht hochlagern', 'Keine RR-Messung, Punktion oder i.m.-Injektion an der betroffenen Extremität', 'Keine Wärme- oder Kälteanwendung (Watte ist richtig)', 'Zeit drängt: Nerven ca. 2–4 h, Muskel ca. 6 h Ischämietoleranz'], 'SAA/BPR 2025, PDF-S. 120; TF4'],
  ['tf4-acs', 'Hoher Blutdruck ohne Symptome – was sagt der BPR?', ['Kein hypertensiver Notfall', 'Keine RR-Senkung, wenn der Patient symptomfrei ist', 'Bei verordneter Dauertherapie ggf. Vorziehen der Medikation', 'Hypertensiver Notfall erst bei RRsys > 220 mmHg plus Organsymptomen'], 'SAA/BPR 2025, PDF-S. 131–132'],
  ['tf4-acs', 'Kompendium vs. SAA beim ACS – welche Werte gelten?', ['O₂: nur bei SpO₂ ≤ 90 %/Dyspnoe/Herzinsuffizienz, Ziel 94–96 % (nicht 94–98 %)', 'ASS: i.v. 250 mg, oral 200 mg (nicht 150–300 mg)', 'Morphin: 2 mg alle 3–4 min, max. 10 mg; KI Sopor/Koma, Atemdepression', 'Nitro: KI erst bei RRsys < 100 mmHg'], 'SAA/BPR 2025, PDF-S. 43, 55, 62, 117'],

  ['tf4-schock', 'Kardiogener Schock nach S3-Leitlinie (Notarzt/Klinik)?', ['Kausal: sofortige PCI', 'Vasopressor 1. Wahl: Noradrenalin, Ziel MAD ≥ 65 mmHg', 'Inotropikum: Dobutamin', 'Dopamin nicht verwenden, IABP nicht routinemäßig'], 'TF4'],
  ['tf4-schock', 'Abwärtsspirale im kardiogenen Schock?', ['Ausfall ≥ 40 % des linken Ventrikels → Schlagvolumen ↓', 'RR ↓ → Koronarperfusion ↓ → mehr Ischämie', 'Rückstau → Lungenödem', 'Sympathikus erhöht Nachlast und O₂-Verbrauch'], 'TF4'],
  ['tf4-schock', 'Kardiogener Schock: Was macht der NotSan?', ['Oberkörper leicht erhöht bzw. flach bei Hypotonie – keine Beine-hoch-Lagerung', 'O₂ nach Bedarf, kleine Volumenboli nur ohne Lungenstauung', 'Kein Nitro (RRsys < 100 mmHg)', 'ASS/Heparin nach BPR ACS, Voranmeldung PCI-Zentrum mit Schockraum'], 'SAA/BPR 2025, PDF-S. 55, 117; TF4'],
  // ---------- tf4-ekg Ergänzung (Schritt 39.5c, Themenabschnitt 3.1) ----------
  ['tf4-ekg', 'Welche Ableitungen bilden das 12-Kanal-EKG, und nach wem sind sie benannt?', ['Einthoven: I, II, III (bipolare Extremitätenableitungen)', 'Goldberger: aVR, aVL, aVF (unipolare Extremitätenableitungen)', 'Wilson: V1–V6 (Brustwandableitungen)', 'Zusatz: V4R (rechts), V7–V9 (Hinterwand)'], 'Themenabschnitt 3.1, Block 6']
);
