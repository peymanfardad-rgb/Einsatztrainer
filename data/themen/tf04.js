/* Themenfeld 4: EKG-Diagnostik & kardiozirkulatorische Notfälle – ausgearbeitet am 21.11.2026
 * (Lernseiten, Quizfragen, Karteikarten). Aufbau siehe .claude/skills/themenfeld/SKILL.md.
 * Seitenangaben = PDF-Seiten. Bei Abweichungen gilt die SAA/BPR 2025. */
window.ET_LERN.themen.push(
  // ======================= 4.1 Systematische EKG-Befundung =======================
  {
    sub: 'tf4-ekg', stand: '21.11.2026',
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
      ], q: 'SAA/BPR 2025, PDF-S. 116–117, 138' }
    ],
    merke: [
      'Immer dieselbe Reihenfolge: Rhythmus → Lagetyp → Frequenz → Zeiten → ST/T → Q-Zacken und R-Progression.',
      'ST-Senkung in V2–V4 → V7–V9 ableiten. ST-Hebung inferior → V2R–V4R ableiten.',
      'OMI-Bilder (De-Winter, Wellens, Sgarbossa) werden wie ein STEMI behandelt.',
      'Breiter QRS mit Spike davor = Schrittmacher-Stimulation, kein Infarktbeweis.',
      'Monitorbild ≠ Kreislauf: Puls immer tasten.'
    ],
    fallen: [
      'Den Computerbefund ungeprüft übernehmen – Frequenz und Zeiten immer selbst nachmessen.',
      '„Keine ST-Hebung, also kein Infarkt“ – auch OMI-Bilder, neue Schenkelblöcke und ST-Senkungen in V2–V4 (posteriorer Infarkt) zählen.',
      'Hohe, spitze T-Wellen übersehen: Sie sind das früheste Infarktzeichen, aber auch typisch für Hyperkaliämie.',
      'Ein normales EKG schließt ein ACS nicht aus – Verlaufs-EKG alle ca. 15 min bei weiterem Verdacht.'
    ],
    links: [['fall', 'stemi'], ['fall', 'rechtsherz'], ['fall', 'brady'], ['algo', 'brustschmerz'], ['ekg', 'rhythm']],
    quellen: ['Die 50 wichtigsten Fälle EKG, PDF-S. 9, 46, 66, 198', 'SAA/BPR 2025, PDF-S. 35, 116–117, 138']
  },
  // ======================= 4.2 Rhythmusstörungen & Elektrotherapie =======================
  {
    sub: 'tf4-rhythm', stand: '21.11.2026',
    kurz: 'Entscheidend ist nicht die Frequenz allein, sondern ob der Patient **instabil** ist. Instabile Bradykardie: **Atropin → Epinephrin → Schrittmacher**. Instabile Tachykardie mit Bewusstlosigkeit: **synchronisierte Kardioversion**. Medikamente gegen Tachykardien gibt nur der Notarzt.',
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
        ['2', '**Atropin** 0,5 mg i.v., bei Teilwirkung Repetition nach 3–5 min, max. 3 mg; wirkungslos → keine weitere Gabe'],
        ['3', '**Epinephrin**: 1 mg in 100 ml NaCl 0,9 % (10 µg/ml), **0,5 ml = 5 µg jede Minute i.v.** bis HF ansteigt; alternativ Perfusor 30 ml/h'],
        ['4', '**Externer Schrittmacher** bei anhaltender Bewusstseinsstörung – mit Schmerztherapie'],
        ['parallel', '**Asystoliegefahr** (kürzliche Asystolie, AV-Block II° Mobitz, AV-Block III° mit breitem QRS, Pausen > 3 s): Schrittmacherelektroden sofort aufkleben']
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
      ], q: 'SAA/BPR 2025, PDF-S. 60, 138' }
    ],
    merke: [
      'Erst die Frage „instabil?“, dann die Therapie.',
      'Bradykardie: Atropin 0,5 mg (max. 3 mg) → Epinephrin 5 µg/min-weise → Schrittmacher.',
      'Schrittmacher: 70/min, 25 mA Start, +10 mA bis Capture, dann +15 mA. Puls kontrollieren!',
      'Kardioversion nur beim bewusstlosen, instabilen Patienten: synchronisiert, 150 J.',
      'Breitkomplextachykardie = VT, bis das Gegenteil bewiesen ist.'
    ],
    fallen: [
      'Atropin weiter geben, obwohl es nicht wirkt – nach Wirkungslosigkeit direkt auf Epinephrin wechseln.',
      'Kardioversion im unsynchronisierten Modus oder beim wachen Patienten – KI laut SAA.',
      'Sinustachykardie kardiovertieren – sie ist Folge (Fieber, Volumenmangel, Schmerz), nicht Ursache.',
      'Captures am Monitor sehen, aber keinen Puls tasten – nur die tastbare Pulswelle beweist Auswurf.'
    ],
    links: [['med', 'atropin'], ['med', 'adre'], ['med', 'amiodaron'], ['med', 'metoprolol'], ['algo', 'tloc'], ['algo', 'als'], ['mega', 'vf'], ['ekg', 'lex']],
    quellen: ['SAA/BPR 2025, PDF-S. 34–35, 44–45, 49, 60, 137–140']
  },
  // ======================= 4.3 Koronar-, Gefäß- & Hochdrucknotfälle =======================
  {
    sub: 'tf4-acs', stand: '21.11.2026',
    kurz: 'Hinter Brustschmerz, kaltem Bein oder sehr hohem Blutdruck stecken zeitkritische Gefäßnotfälle. Die SAA/BPR 2025 geben klare Medikamente und **Blutdruck-Zielwerte** vor – und klare **Verbote**: kein ASS und kein Heparin beim Aortensyndrom.',
    abschnitte: [
      { t: 'Akutes Koronarsyndrom (BPR ACS)', p: [
        'Hinweise: retrosternaler Druck mit Ausstrahlung (Arme, Schultern, Oberbauch, Rücken, Kiefer), Belastungsabhängigkeit, Kaltschweißigkeit, Übelkeit, Dyspnoe. **Atypisch** bei Älteren, Frauen, Diabetikern, Niereninsuffizienz, Demenz.',
        '12-Kanal-EKG **< 10 min**, Telemetrie an die PCI-Klinik, Verlaufs-EKG ca. alle 15 min.',
        'O₂ **nicht routinemäßig** bei SpO₂ > 90 %; wenn indiziert (Hypoxie, Dyspnoe, Herzinsuffizienz): Ziel **94–96 %**.',
        '**Medikamente NotSan:** **ASS 250 mg i.v.** (oral 200 mg, keine Repetition), **Heparin 5.000 I.E. i.v.** (auch bei vorbestehender Antikoagulation), **Morphin** bei starken Schmerzen (NRS ≥ 6, 2 mg-weise, max. 10 mg), Antiemetikum nur bei Übelkeit, nicht prophylaktisch.',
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
      ], q: 'SAA/BPR 2025, PDF-S. 70, 114–115, 131–132' }
    ],
    merke: [
      'ACS-Basis: ASS 250 mg i.v. + Heparin 5.000 I.E. i.v. + Morphin bei NRS ≥ 6, PCI-Klinik.',
      'O₂ beim ACS nur bei SpO₂ ≤ 90 % bzw. Hypoxie/Dyspnoe/Herzinsuffizienz – Ziel 94–96 %.',
      'Aortensyndrom: kein ASS, kein Heparin; Urapidil ab 140 mmHg, Ziel 100–120 mmHg.',
      'Hypertensiver Notfall: max. 20 % senken; RR an beiden Armen messen, der höhere Wert zählt.',
      'Kaltes, blasses, pulsloses Bein: Heparin, Tieflagerung, Gefäßchirurgie.'
    ],
    fallen: [
      'Beim „Infarkt mit Rückenschmerz“ ASS geben – erst an das Aortensyndrom denken.',
      'Heparin bei Patienten mit DOAK oder Marcumar weglassen – laut BPR ACS gibt es keinen Unterschied.',
      'Lehrbuch statt SAA: Ältere Bücher nennen 25 % RR-Senkung oder 150–500 mg ASS. Prüfungsverbindlich sind 20 % und 250 mg i.v.',
      'Nitro beim inferioren Infarkt ohne V2R–V4R – bei RV-Beteiligung droht der Blutdruckabsturz.',
      'Hochlagern der Extremität beim arteriellen Verschluss – richtig ist Tieflagerung.'
    ],
    links: [['med', 'ass'], ['med', 'heparin'], ['med', 'morphin'], ['med', 'nitro'], ['med', 'metoprolol'], ['med', 'urapidil'], ['algo', 'brustschmerz'], ['ekg', 'stemi'], ['score', 'wells'], ['score', 'spesi']],
    quellen: ['SAA/BPR 2025, PDF-S. 43, 55–56, 60, 70, 114–117, 120, 131–132', 'Prüfungswissen Kap. 3, PDF-S. 79–80', 'Krankheitsbilder, PDF-S. 3']
  },
  // ======================= 4.4 Schock, Sepsis & Dehydratation =======================
  {
    sub: 'tf4-schock', stand: '21.11.2026',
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
      ], q: 'SAA/BPR 2025, PDF-S. 71' }
    ],
    merke: [
      'Schock = Perfusionsstörung → anaerober Stoffwechsel → Laktat.',
      'Tachykardie kommt vor der Hypotonie – ein normaler Blutdruck schließt Schock nicht aus.',
      'Sepsis: qSOFA ≥ 2 oder NEWS2 ≥ 5 → VEL, MAD ≥ 65 mmHg, Voranmeldung.',
      'Kardiogener Schock: Oberkörper 15–30°, nur kleine Volumenboli, kein Nitro bei RRsys < 90.',
      'VEL: > 12 J 500–1.000 ml, ≤ 12 J 10 ml/kgKG – Wirkung nur 20–30 min.'
    ],
    fallen: [
      'Jeden Schock mit Schocklage und viel Volumen behandeln – beim kardiogenen und obstruktiven Schock schadet das.',
      'Schocklage beim Traumapatienten: verstärkt innere Blutungen und bringt kaum Autotransfusion.',
      'qSOFA-Grenzen verwechseln: ≥ 22/min und ≤ 100 mmHg (Erläuterung), nicht > 25 und < 90.',
      'Bei Senioren mit Fieber und Exsikkose nur an Dehydratation denken – Sepsis immer mitprüfen.'
    ],
    links: [['algo', 'schock'], ['med', 'vel'], ['med', 'adre'], ['med', 'txa'], ['score', 'qsofa'], ['score', 'news2'], ['fall', 'anaphylaxie'], ['fall', 'spannungspneu'], ['fall', 'trauma'], ['fall', 'becken']],
    quellen: ['SAA/BPR 2025, PDF-S. 71, 106–107, 125–126, 157–158', 'Prüfungswissen Kap. 3, PDF-S. 116–118, 123–124']
  }
);

window.ET_LERN.fragen.push(
  // ======================= 4.1 Systematische EKG-Befundung =======================
  ['tf4-ekg', 'Was gehört zur systematischen EKG-Befundung nach Checkliste?', ['Rhythmus: Sinusrhythmus ja/nein', 'Lagetyp bestimmen', 'Zeiten messen (P, PQ, QRS, QT)', 'Frequenz vom EKG-Computer ungeprüft übernehmen'], [0, 1, 2], 'Reihenfolge: Rhythmus, Lagetyp, Frequenz, Zeiten, Erregungsrückbildung, Q-Zacken/R-Progression. Computerwerte immer selbst prüfen.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Woran erkennst du einen Sinusrhythmus?', ['Vor jedem QRS-Komplex eine P-Welle in gleichem Abstand', 'Positive P-Wellen in I, II und III', 'QRS-Komplexe breiter als 120 ms', 'Fehlende P-Wellen mit unregelmäßigen RR-Abständen'], [0, 1], 'Durch die Lage des Sinusknotens sind positive P-Wellen in I, II und III zu fordern.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Welche Normalwerte nennt die EKG-Checkliste?', ['P-Welle < 100 ms', 'PQ-Zeit < 200 ms', 'QRS < 110 ms', 'QT-Zeit immer unter 300 ms'], [0, 1, 2], 'Die QT-Zeit ist frequenzabhängig und wird nach Tabellen beurteilt.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'ACS-Verdacht mit ST-Senkungen in V2–V4. Was leitest du zusätzlich ab?', ['V7–V9', 'V2R–V4R', 'Nur ein Verlaufs-EKG nach 2 Stunden', 'Keine weiteren Ableitungen nötig'], [0], 'ST-Senkungen in V2–V4 können das Spiegelbild eines posterioren Infarkts sein.', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],
  ['tf4-ekg', 'ST-Hebungen in II, III und aVF. Welche Ableitungen ergänzt du laut BPR ACS?', ['V2R–V4R', 'V7–V9', 'aVR allein', 'Keine, der Befund ist eindeutig'], [0], 'Gesucht wird eine rechtsventrikuläre Beteiligung – wichtig vor jeder Nitro-Gabe.', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],
  ['tf4-ekg', 'Was versteht die BPR ACS unter „OMI“?', ['Alle EKG-Bilder, die einen akuten Koronarverschluss anzeigen', 'Dazu zählen z.B. De-Winter-T-Wellen und Wellens-Syndrom', 'Nur ST-Hebungen über 2 mm', 'Einen NSTE-ACS ohne Risikofaktoren'], [0, 1], 'OMI = okklusiver Myokardinfarkt, wird wie ein STEMI behandelt (auch modifizierte Sgarbossa-Zeichen im LSB).', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],
  ['tf4-ekg', 'Was ist bei thorakalen Beschwerden das früheste EKG-Zeichen eines Myokardinfarkts?', ['Hohe, spitze T-Welle', 'Pathologische Q-Zacke', 'Terminal negative T-Welle', 'Niedervoltage'], [0], 'Dieses Stadium 0 wird oft verpasst, weil schnell ST-Hebungen folgen.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 66'],
  ['tf4-ekg', 'Hohe, spitze T-Wellen: An welche Differenzialdiagnosen denkst du?', ['Frühes Infarktstadium', 'Hyperkaliämie', 'Vagotonie / Bradykardie', 'Hypokaliämie'], [0, 1, 2], 'Hypokaliämie zeigt flache T-Wellen und U-Wellen.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 66'],
  ['tf4-ekg', 'Welche Aussagen zu Q-Zacken und R-Progression stimmen?', ['Q-Zacken ab 40 ms Breite gelten als pathologisch', 'Die R-Zacke wird von V1 nach V6 größer', 'Spätestens in V4 ist R größer als S', 'R ist in V1 normalerweise höher als in V6'], [0, 1, 2], 'Pathologische Q-Zacken sind Hinweise auf Myokardnarben.', 'Die 50 wichtigsten Fälle EKG, PDF-S. 9'],
  ['tf4-ekg', 'Warum ist die ST-Strecke bei Kammerstimulation durch einen Schrittmacher kaum beurteilbar?', ['Die Erregung startet in der rechten Ventrikelspitze', 'Es entstehen breite, LSB-ähnliche Kammerkomplexe', 'Kammerstimulation erzeugt schmale QRS-Komplexe', 'Schrittmacher unterdrücken alle ST-Veränderungen'], [0, 1], 'Die ST-Veränderungen sind Folge der aberranten Erregungsausbreitung.', 'Die 50 wichtigsten Fälle EKG, Fall 46, PDF-S. 198'],
  ['tf4-ekg', 'Was bedeutet der Schrittmachercode DDD?', ['Stimulation in Vorhof und Kammer', 'Wahrnehmung in Vorhof und Kammer', 'Betriebsart Inhibition und Triggerung', 'Starrfrequente Stimulation ohne Wahrnehmung'], [0, 1, 2], '1. Buchstabe Stimulationsort, 2. Wahrnehmungsort, 3. Betriebsart (0, I, T, D).', 'Die 50 wichtigsten Fälle EKG, PDF-S. 46, 198'],
  ['tf4-ekg', 'Woran erkennst du eine wirksame externe Schrittmacherstimulation?', ['Jede Stimulation wird mit einer Herzaktion beantwortet (Capture)', 'Eine tastbare Pulswelle passend zu den Captures', 'Sichtbare Spikes allein reichen', 'Die eingestellte Frequenz am Display'], [0, 1], 'Immer die Auswurfleistung prüfen: Puls tasten.', 'SAA/BPR 2025, SAA Externe Schrittmacheranlage, PDF-S. 35'],
  ['tf4-ekg', 'Warum tastest du bei jeder Rhythmusstörung zusätzlich den Puls?', ['Um ein peripheres Pulsdefizit aufzudecken', 'Weil der Monitor nur die elektrische Aktivität zeigt', 'Weil das Pulstasten das 12-Kanal-EKG ersetzt', 'Das ist nur bei Kindern nötig'], [0, 1], 'Pulsmessung an A. radialis oder A. carotis ist laut BPR bei jeder Rhythmusstörung notwendig.', 'SAA/BPR 2025, PDF-S. 138, 140'],
  ['tf4-ekg', 'Wie oft schreibst du beim ACS ohne bestätigten STEMI ein Verlaufs-EKG?', ['Ca. alle 15 Minuten', 'Bei Änderung der Symptome', 'Nur einmal in der Klinik', 'Alle 60 Minuten'], [0, 1], 'Bei bestätigtem STEMI sind Verlaufs-EKGs nicht erforderlich.', 'SAA/BPR 2025, BPR ACS, PDF-S. 117'],

  // ======================= 4.2 Rhythmusstörungen & Elektrotherapie =======================
  ['tf4-rhythm', 'Welche Befunde bedeuten laut BPR eine Asystolie-Gefahr?', ['Kürzliche Asystolie', 'AV-Block II° Typ Mobitz', 'AV-Block III° mit breitem QRS-Komplex', 'AV-Block I°'], [0, 1, 2], 'Außerdem ventrikuläre Pausen > 3 s. Dann Schrittmacherelektroden aufkleben.', 'SAA/BPR 2025, BPR Instabile Bradykardie, PDF-S. 137–138'],
  ['tf4-rhythm', 'Wie dosierst du Epinephrin bei instabiler Bradykardie?', ['1 mg in 100 ml NaCl 0,9 %, davon 0,5 ml (5 µg) jede Minute i.v.', 'Alternativ Perfusor: 1 mg in 100 ml mit 30 ml/h', '1 mg i.v. als Bolus', '0,5 mg i.m.'], [0, 1], 'Bolusweise bis zum adäquaten Frequenzanstieg, dann regelmäßig reevaluieren.', 'SAA/BPR 2025, SAA Epinephrin, PDF-S. 49'],
  ['tf4-rhythm', 'Wann wechselst du von Atropin auf Epinephrin?', ['Atropin ist wirkungslos', 'Instabile Bradykardie besteht trotz Atropin weiter', 'Höchstdosis 3 mg erreicht ohne ausreichenden Erfolg', 'Sofort bei jeder Sinusbradykardie'], [0, 1, 2], 'Wirkungsloses Atropin wird nicht wiederholt.', 'SAA/BPR 2025, SAA Atropin, PDF-S. 45'],
  ['tf4-rhythm', 'Welche Einstellungen nennt die SAA Externe Schrittmacheranlage?', ['Frequenz 70/min', 'Start mit 25 mA, Steigerung in 10-mA-Schritten', 'Nach sicherem Capture +15 mA Sicherheitsüberschuss', 'Start mit 150 J synchronisiert'], [0, 1, 2], 'Möglichst Demand-Modus, Elektroden anterior-posterior oder rechts-pectoral-apical.', 'SAA/BPR 2025, PDF-S. 35'],
  ['tf4-rhythm', 'Was gehört zur Schrittmachertherapie dazu?', ['Analgesie nach BPR Schmerzen', 'Abstand zu implantiertem Schrittmacher/ICD', 'Elektroden direkt über den implantierten Schrittmacher kleben', 'Stimulation auch beim wachen, stabilen Patienten'], [0, 1], 'Der bewusstseinsklare, stabile Patient ist eine Kontraindikation.', 'SAA/BPR 2025, PDF-S. 35, 138'],
  ['tf4-rhythm', 'Wann ist eine Kardioversion laut SAA kontraindiziert?', ['Fehlende Bewusstlosigkeit', 'Sinustachykardie', 'Instabile VT beim bewusstlosen Patienten', 'Tachykardie mit Schock und Bewusstlosigkeit'], [0, 1], 'Indikation: kardial bedingte Tachykardie mit Instabilität und Bewusstlosigkeit.', 'SAA/BPR 2025, SAA Kardioversion, PDF-S. 34'],
  ['tf4-rhythm', 'Mit welcher Energie kardiovertierst du einen Erwachsenen laut SAA?', ['150 J im synchronisierten Modus', '200 J unsynchronisiert', '4 J/kgKG', '50 J unsynchronisiert'], [0], 'Ggf. zweimalige Wiederholung. Breitkomplex braucht eher mehr Energie als Schmalkomplex.', 'SAA/BPR 2025, PDF-S. 34, 140'],
  ['tf4-rhythm', 'Der Sync-Modus erkennt bei sehr breiten QRS-Komplexen keine Kammerkomplexe. Was tust du?', ['Ggf. manuelle Schockauslösung', 'Kardioversion abbrechen und nur beobachten', 'Energie auf 10 J senken', 'Atropin geben'], [0], 'Gerätespezifische Besonderheiten beachten.', 'SAA/BPR 2025, SAA Kardioversion, PDF-S. 34'],
  ['tf4-rhythm', 'Wer führt laut BPR die spezifische medikamentöse Therapie einer Tachykardie durch?', ['Der Notarzt', 'Der NotSan mit Amiodaron 300 mg', 'Der NotSan mit Metoprolol bei jeder Tachykardie', 'Niemand präklinisch'], [0], 'Amiodaron ist für den NotSan nur bei der Reanimation (refraktäres VF/pVT) freigegeben.', 'SAA/BPR 2025, PDF-S. 44, 140'],
  ['tf4-rhythm', 'Wofür steht „EVA“ beim Verdacht auf Hyperkaliämie?', ['EKG', 'Vormedikation', 'Anamnese', 'Elektrolytmessung vor Ort'], [0, 1, 2], 'Passendes EKG, Vormedikation und Anamnese (z.B. Dialyse) machen den Verdacht wahrscheinlich.', 'SAA/BPR 2025, PDF-S. 138'],
  ['tf4-rhythm', 'Welche Rhythmusstörungen kann eine Hyperkaliämie auslösen?', ['Sinusarrest', 'Höhergradige AV-Blockierungen', 'Ventrikuläre Ersatzrhythmen und Asystolie', 'Sinustachykardie als typisches Leitzeichen'], [0, 1, 2], 'Deshalb ist die Hyperkaliämie die wichtigste reversible Ursache im BPR Bradykardie.', 'SAA/BPR 2025, PDF-S. 138'],
  ['tf4-rhythm', 'Warum gibst du bei Hinweis auf Hyperkaliämie kein Metoprolol?', ['Gefahr des BRASH-Syndroms bis zum Kreislaufstillstand', 'Metoprolol senkt das Kalium zu stark', 'Metoprolol wirkt dann gar nicht', 'Es gibt keinen Grund, es ist erlaubt'], [0], 'Betablockade und Hyperkaliämie verstärken sich gegenseitig.', 'SAA/BPR 2025, SAA Metoprolol, PDF-S. 60'],
  ['tf4-rhythm', 'Was bedeutet „schwere Herzinsuffizienz“ als Instabilitätszeichen?', ['Manifestes Lungenödem', 'Deutliche Halsvenenstauung', 'Knöchelödeme seit Wochen', 'Belastungsdyspnoe nur beim Treppensteigen'], [0, 1], 'So definieren es die Erläuterungen der BPR Brady- und Tachykardie.', 'SAA/BPR 2025, PDF-S. 138, 140'],
  ['tf4-rhythm', 'Wie führst du das modifizierte Valsalva-Manöver (Revert-Trial) durch?', ['Oberkörper erhöht ca. 15 s pressen, z.B. in eine Spritze pusten', 'Danach flach hinlegen und Beine hochlagern', 'Beidseitige Karotismassage gleichzeitig', 'Nur bei Breitkomplextachykardie'], [0, 1], 'Indiziert bei stabiler, regelmäßiger Schmalkomplextachykardie.', 'SAA/BPR 2025, PDF-S. 140'],

  // ======================= 4.3 Koronar-, Gefäß- & Hochdrucknotfälle =======================
  ['tf4-acs', 'Welche Medikamente gehören zur ACS-Basistherapie durch den NotSan?', ['ASS 250 mg i.v.', 'Heparin 5.000 I.E. i.v.', 'Morphin bei starken Schmerzen (NRS ≥ 6)', 'Metoprolol routinemäßig bei jedem ACS'], [0, 1, 2], 'Metoprolol nur bei STEMI/OMI mit tachykardem VHF oder multiplen VES.', 'SAA/BPR 2025, PDF-S. 43, 56, 117'],
  ['tf4-acs', 'Wann darfst du ASS laut SAA nicht geben?', ['Verdacht auf akutes Aortensyndrom', 'Aktuell bestehende innere Blutung', 'Letztes Trimenon der Schwangerschaft', 'Bekannter Diabetes mellitus'], [0, 1, 2], 'Weitere KI: Trauma mit nicht komprimierbarer Blutung, Blutungsneigung, Überempfindlichkeit.', 'SAA/BPR 2025, SAA ASS, PDF-S. 43'],
  ['tf4-acs', 'Ein ACS-Patient nimmt ein DOAK. Was gilt für Heparin?', ['Heparin 5.000 I.E. trotzdem geben', 'Heparin nie bei DOAK', 'Nur bei Vitamin-K-Antagonisten weglassen', 'Halbe Dosis geben'], [0], 'Laut BPR ACS keine unterschiedliche Handhabung bei vorbestehender Antikoagulation.', 'SAA/BPR 2025, PDF-S. 56, 117'],
  ['tf4-acs', 'Welche Reperfusionsstrategie gilt beim STEMI?', ['Primäre PCI bevorzugt, möglichst direkt ins Herzkatheterlabor', 'Lyse durch NA erwägen, wenn PCI nicht innerhalb 120 min möglich', 'Immer präklinische Lyse', 'Nächstes Krankenhaus, auch ohne Herzkatheter'], [0, 1], 'Regionale Zuweisungskonzepte beachten.', 'SAA/BPR 2025, PDF-S. 116–117'],
  ['tf4-acs', 'Was macht einen NSTE-ACS zum „NSTE-ACS mit Risikofaktoren“?', ['Hämodynamische Instabilität', 'Fortbestehende Beschwerden trotz Therapie', 'Lebensbedrohliche Arrhythmien', 'Schmerzfreiheit nach ASS'], [0, 1, 2], 'Außerdem akute Herzinsuffizienz, kardiogener Schock, dynamische ST-/T-Veränderungen. Dann PCI-Klinik wie beim STEMI.', 'SAA/BPR 2025, PDF-S. 117'],
  ['tf4-acs', 'Wann ist Metoprolol laut SAA indiziert?', ['STEMI/OMI mit nicht schmerzbedingtem tachykardem Vorhofflimmern > 100/min', 'STEMI/OMI mit multiplen VES', 'Jede Sinustachykardie beim ACS', 'Kardiogener Schock'], [0, 1], 'Dosis: 2 mg i.v., Repetition 2 mg und 1 mg, max. 5 mg.', 'SAA/BPR 2025, SAA Metoprolol, PDF-S. 60'],
  ['tf4-acs', 'Was sind Kontraindikationen für Metoprolol?', ['RRsys < 120 mmHg', 'AV-Block II° oder III°', 'Zeichen akuter Herzinsuffizienz', 'RRsys 150 mmHg mit Sinusrhythmus 95/min'], [0, 1, 2], 'Außerdem Bradykardie < 60/min, Verapamil-Vormedikation, Hyperkaliämie-Zeichen.', 'SAA/BPR 2025, PDF-S. 60'],
  ['tf4-acs', 'Bei welchen Patienten verläuft ein ACS laut BPR häufig untypisch?', ['Ältere Menschen', 'Frauen', 'Diabetiker', 'Junge Leistungssportler'], [0, 1, 2], 'Außerdem fortgeschrittene Niereninsuffizienz und Demenz.', 'SAA/BPR 2025, PDF-S. 116'],
  ['tf4-acs', 'Welcher Blutdruck-Zielwert gilt beim akuten Aortensyndrom?', ['RRsys 100–120 mmHg', 'Möglichst nicht unter 80 mmHg', 'RRsys unter 180 mmHg reicht', 'Keine Senkung, um die Perfusion zu sichern'], [0, 1], 'Dazu normale Herzfrequenz, adäquate Analgesie, Tachykardie vermeiden.', 'SAA/BPR 2025, PDF-S. 70, 115'],
  ['tf4-acs', 'Akutes Aortensyndrom mit RRsys 190 mmHg: Welchen Zielwert nennst du im Examen, und was steht im BPR Hypertensiver Notfall?', ['RRsys 100–120 mmHg (BPR Akutes Aortensyndrom, SAA Urapidil)', 'Der BPR Hypertensiver Notfall nennt beim Aortensyndrom RRsys < 140 mmHg als Zielwert', 'RRsys < 180 mmHg wie beim Lungenödem', 'Nicht unter 180 mmHg wie beim Schlaganfall'], [0, 1], 'Die SAA nennt zwei Werte: 100–120 mmHg im spezifischen BPR Akutes Aortensyndrom und auf dem Urapidil-Blatt, < 140 mmHg in den Ausnahmen des BPR Hypertensiver Notfall. Im Examen 100–120 nennen (spezifischer BPR), < 140 als Obergrenze kennen. Urapidil 5 mg, Repetition nach 5 min, max. 25 mg.', 'SAA/BPR 2025, PDF-S. 70, 115, 132'],
  ['tf4-acs', 'Ab welchem systolischen Wert gibst du beim akuten Aortensyndrom Urapidil?', ['RRsys > 140 mmHg', 'RRsys > 220 mmHg', 'RRsys > 180 mmHg', 'Nie, Urapidil ist kontraindiziert'], [0], 'Urapidil 5 mg langsam i.v., Repetition möglich, max. 25 mg.', 'SAA/BPR 2025, PDF-S. 70, 114'],
  ['tf4-acs', 'Welche Medikamente sind beim akuten Aortensyndrom kontraindiziert?', ['ASS', 'Heparin', 'Urapidil', 'Analgetika nach BPR Schmerzen'], [0, 1], 'Beide stehen in der SAA unter „keine Anwendung, wenn: akutes Aortensyndrom“.', 'SAA/BPR 2025, PDF-S. 43, 56'],
  ['tf4-acs', 'Was ist laut BPR der stärkere Hinweis auf eine Aortendissektion?', ['Pulsdefizit', 'Blutdruckdifferenz > 20 mmHg an den Armen', 'Beide sind gleich stark', 'Bradykardie'], [0], '„Thoraxschmerz plus 1“: Pulsdefizit, RR-Differenz, neurologische Symptome, Schock.', 'SAA/BPR 2025, PDF-S. 115'],
  ['tf4-acs', 'Was gehört zur Therapie des akuten arteriellen Verschlusses?', ['Heparin 5.000 I.E. i.v.', 'Tieflagerung und Immobilisation der Extremität', 'Hochlagerung der Extremität', 'Wärmflasche direkt auf das Bein'], [0, 1], 'Dazu Analgesie und Transport in eine geeignete (gefäßchirurgische) Klinik.', 'SAA/BPR 2025, PDF-S. 120'],
  ['tf4-acs', 'Welche Risikofaktoren nennt der BPR für einen akuten arteriellen Verschluss?', ['Vorhofflimmern', 'Kürzlicher Myokardinfarkt', 'Aorten- oder Poplitealaneurysma', 'Niedriger Blutdruck bei Dehydratation'], [0, 1, 2], 'Außerdem Klappenerkrankung/-ersatz, Z.n. Stent/Bypass, arterielles Trauma, Hyperkoagulabilität.', 'SAA/BPR 2025, PDF-S. 120'],
  ['tf4-acs', 'Wann liegt laut BPR ein hypertensiver Notfall vor?', ['RRsys > 220 mmHg', 'Zusätzlich Symptome durch Organschäden', 'RRsys 190 mmHg ohne Beschwerden', 'Jeder Blutdruck über 160 mmHg'], [0, 1], 'Ohne Symptome erfolgt keine RR-Senkung.', 'SAA/BPR 2025, PDF-S. 131–132'],
  ['tf4-acs', 'Hypertensiver Notfall mit Angina pectoris oder Lungenödem: Welcher Zielwert gilt?', ['RRsys < 180 mmHg', 'RRsys < 140 mmHg', 'RRsys 100–120 mmHg', 'Keine Senkung'], [0], 'Ausnahmen: Aortensyndrom deutlich tiefer, Schlaganfall nicht unter 180 mmHg.', 'SAA/BPR 2025, PDF-S. 132'],
  ['tf4-acs', 'Du misst den Blutdruck an beiden Armen. Nach welchem Wert richtet sich die Therapie?', ['Nach dem höheren Wert', 'Nach dem niedrigeren Wert', 'Nach dem Mittelwert', 'Immer nach dem rechten Arm'], [0], 'So steht es in den Hinweisen zum BPR Hypertensiver Notfall.', 'SAA/BPR 2025, PDF-S. 132'],

  // ======================= 4.4 Schock, Sepsis & Dehydratation =======================
  ['tf4-schock', 'Welche gehören zu den 4 Hauptgruppen der Schockklassifikation im BPR Schock?', ['Distributiver Schock', 'Obstruktiver Schock', 'Kardiogener Schock', 'Vasovagaler Schock'], [0, 1, 2], 'Vierte Gruppe: hypovolämischer/hämorrhagischer Schock. Eine vasovagale Synkope ist kein Schock.', 'SAA/BPR 2025, PDF-S. 107'],
  ['tf4-schock', 'Welche klinischen Schockzeichen nennt der BPR?', ['RRsys < 90 mmHg', 'Verlängerte Rekapillarisierungszeit', 'Agitation oder Bewusstseinsstörung', 'Bradykardie als typisches Frühzeichen'], [0, 1, 2], 'Außerdem Blässe und Kaltschweißigkeit. Frühzeichen ist die Tachykardie.', 'SAA/BPR 2025, PDF-S. 106'],
  ['tf4-schock', 'Was passiert pathophysiologisch im Schock?', ['Verminderte Perfusion lebenswichtiger Organe', 'Anaerober Stoffwechsel mit Laktatanstieg', 'Primär steigender Sauerstoffverbrauch ohne Perfusionsstörung', 'Ursache ist immer eine Hyperglykämie'], [0, 1], 'Hält der Schock an, drohen irreversible Zellschäden.', 'SAA/BPR 2025, PDF-S. 107'],
  ['tf4-schock', 'Welche Schockformen sind distributiv?', ['Anaphylaktischer Schock', 'Septischer Schock', 'Neurogener Schock', 'Hämorrhagischer Schock'], [0, 1, 2], 'Distributiv = Gefäßinsuffizienz mit Fehlverteilung des Volumens.', 'Prüfungswissen Kap. 3, PDF-S. 117'],
  ['tf4-schock', 'Welche Ursachen führen zum obstruktiven Schock?', ['Lungenarterienembolie', 'Spannungspneumothorax', 'Perikardtamponade', 'Myokarditis'], [0, 1, 2], 'Myokarditis ist eine myogene Ursache des kardiogenen Schocks.', 'Prüfungswissen Kap. 3, PDF-S. 117, 124'],
  ['tf4-schock', 'Welche Aussagen zum kompensierten Schock stimmen?', ['Tachykardie ist ein frühes Zeichen', 'Der Blutdruck kann noch normal sein', 'Typisch ist eine Bradykardie', 'Der RRsys liegt immer unter 90 mmHg'], [0, 1], 'Die sympathoadrenerge Reaktion hält den Blutdruck anfangs aufrecht.', 'Prüfungswissen Kap. 3, PDF-S. 117–118'],
  ['tf4-schock', 'Warum keine Schocklage beim Traumapatienten?', ['Sie kann innere Blutungen verstärken', 'Der Autotransfusionseffekt ist gering', 'Das Zwerchfell wird komprimiert', 'Sie verbessert die Hirndurchblutung entscheidend'], [0, 1, 2], 'Außerdem unnötige Bewegung des Patienten.', 'Prüfungswissen Kap. 3, PDF-S. 123'],
  ['tf4-schock', 'Welche Kriterien hat der qSOFA laut Erläuterung im BPR Sepsis?', ['Atemfrequenz ≥ 22/min', 'RRsys ≤ 100 mmHg', 'Eingeschränkter mentaler Status (GCS < 15)', 'Körpertemperatur > 38,5 °C'], [0, 1, 2], 'Je 1 Punkt; ≥ 2 Punkte plus Infektionsverdacht = hohes Risiko.', 'SAA/BPR 2025, PDF-S. 158'],
  ['tf4-schock', 'Ab wann folgst du laut BPR dem Sepsis-Pfad mit Volumengabe und Voranmeldung?', ['qSOFA ≥ 2 Punkte', 'NEWS2 ≥ 5 Punkte', 'NEWS2 ≥ 1 Punkt', 'qSOFA 1 Punkt ohne Infektionsverdacht'], [0, 1], 'Voraussetzung: Sepsis ist die wahrscheinlichste Ursache, Dehydratation unwahrscheinlich.', 'SAA/BPR 2025, PDF-S. 157'],
  ['tf4-schock', 'Welche Therapieziele nennt der BPR Sepsis?', ['MAD ≥ 65 mmHg', 'Ziel-SpO₂ 92–96 %', 'RRsys > 140 mmHg', 'Präklinische Antibiotikagabe durch den NotSan'], [0, 1], 'Antibiotika werden in Deutschland derzeit nicht auf Rettungsmitteln vorgehalten.', 'SAA/BPR 2025, PDF-S. 157–158'],
  ['tf4-schock', 'Ein Parameter im NEWS2 erreicht 3 Punkte, die Summe ist 4. Wie bewertest du das?', ['Mindestens moderates Risiko', 'Leichtes Risiko, da Summe ≤ 4', 'Der Score ist ungültig', 'Hohes Risiko ab sofort Reanimation'], [0], 'Der maximale Ausschlag in einer Kategorie zählt unabhängig von der Summe.', 'SAA/BPR 2025, PDF-S. 158'],
  ['tf4-schock', 'Welche Zeichen passen zur Dehydratation?', ['Trockene Axilla, borkige Zunge', 'Rekapillarisierungszeit > 2 s', 'Tachykardie und Hypotonie', 'Bradykardie mit Hypertonie'], [0, 1, 2], 'Außerdem Desorientierung, Schwindel, konzentrierter Urin, Obstipation, Durst.', 'SAA/BPR 2025, PDF-S. 125'],
  ['tf4-schock', 'Wie gehst du bei Dehydratation laut BPR vor?', ['Wach und schluckfähig: zum Trinken animieren', 'Sonst i.v.-Zugang und VEL', 'Zuerst Furosemid geben', 'Vorher prüfen, ob Hinweise auf Sepsis bestehen'], [0, 1, 3], 'Bei Sepsis-Hinweis Wechsel in den BPR Sepsis.', 'SAA/BPR 2025, PDF-S. 125'],
  ['tf4-schock', 'Welche Aussagen zur SAA Vollelektrolytlösung stimmen?', ['> 12 Jahre: 500–1.000 ml i.v.', '≤ 12 Jahre: 10 ml/kgKG i.v.', 'Intravasaler Volumeneffekt nur 20–30 min', 'Kontraindiziert bei schwerer Dehydratation'], [0, 1, 2], 'Schwere Dehydratation ist gerade eine Indikation.', 'SAA/BPR 2025, SAA VEL, PDF-S. 71'],
  ['tf4-schock', 'Wann ist VEL kontraindiziert?', ['Kardiale Dekompensation / Lungenödem', 'Niereninsuffizienz mit Oligo-/Anurie', 'Septischer Schock', 'Verbrennung'], [0, 1], 'KI ist die Hypervolämie. Sepsis und Verbrennung sind Indikationen.', 'SAA/BPR 2025, PDF-S. 71'],
  ['tf4-schock', 'Warum sind alte Menschen besonders oft dehydriert?', ['Physiologisch vermindertes Durstgefühl', 'Dysphagie und Harninkontinenz', 'Sommerhitze', 'Weil Exsikkose im Alter selten Symptome macht'], [0, 1, 2], 'Die Diagnose wird eher aus dem Gesamtbild gestellt, einzelne Kriterien sind wenig sensitiv.', 'SAA/BPR 2025, PDF-S. 126'],
  ['tf4-schock', 'Welche sind rhythmogene Ursachen eines kardiogenen Schocks?', ['AV-Block III°', 'Ventrikuläre Tachykardie', 'Myokardinfarkt', 'Spannungspneumothorax'], [0, 1], 'Myokardinfarkt ist myogen, Spannungspneu mechanisch (obstruktiv).', 'Prüfungswissen Kap. 3, PDF-S. 124'],
  ['tf4-schock', 'Wie lagerst du einen Patienten im kardiogenen Schock?', ['Oberkörper 15–30° erhöht', 'Schocklage mit Beinen hoch', 'Flach auf dem Rücken', 'Sitzend mit 90° und herabhängenden Beinen'], [0], 'Schocklage würde das insuffiziente Herz zusätzlich mit Volumen belasten.', 'Prüfungswissen Kap. 3, PDF-S. 72, 79']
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
  ['tf4-rhythm', 'Stufenschema instabile Bradykardie?', ['Atropin 0,5 mg i.v., Repetition nach 3–5 min, max. 3 mg', 'Wirkungslos → Epinephrin 5 µg i.v. jede Minute (1 mg/100 ml, 0,5 ml)', 'Anhaltende Bewusstseinsstörung → externer Schrittmacher + Analgesie'], 'SAA/BPR 2025, PDF-S. 45, 49, 137'],
  ['tf4-rhythm', 'Kriterien der Asystolie-Gefahr – und die Konsequenz?', ['Kürzliche Asystolie', 'AV-Block II° Typ Mobitz', 'AV-Block III° mit breitem QRS', 'Ventrikuläre Pausen > 3 s', '→ Schrittmacherelektroden sofort aufkleben'], 'SAA/BPR 2025, PDF-S. 137–138'],
  ['tf4-rhythm', 'SAA Externe Schrittmacheranlage: Einstellungen?', ['Demand-Modus, 70/min', 'Start 25 mA, +10 mA bis jede Stimulation beantwortet wird', 'Dann +15 mA Sicherheitsüberschuss', 'Erfolg: Captures + tastbarer Puls'], 'SAA/BPR 2025, PDF-S. 35'],
  ['tf4-rhythm', 'SAA Kardioversion: Indikation, Kontraindikation, Energie?', ['Indikation: Tachykardie mit Instabilität und Bewusstlosigkeit', 'KI: fehlende Bewusstlosigkeit, Sinustachykardie', 'Synchronisiert, Erwachsene 150 J, ggf. 2× wiederholen'], 'SAA/BPR 2025, PDF-S. 34'],
  ['tf4-rhythm', 'Regelmäßige Breitkomplextachykardie (QRS > 120 ms) – wovon gehst du aus?', 'Von einer Kammertachykardie, bis das Gegenteil bewiesen ist.', 'SAA/BPR 2025, PDF-S. 140'],
  ['tf4-rhythm', 'Modifiziertes Valsalva-Manöver (Revert-Trial)?', ['Nur bei stabiler, regelmäßiger Schmalkomplextachykardie', 'Oberkörper erhöht ca. 15 s pressen (in Spritze pusten)', 'Dann flach hinlegen, Beine hochlagern'], 'SAA/BPR 2025, PDF-S. 140'],
  ['tf4-rhythm', 'Hyperkaliämie: Verdacht und Folgen?', ['Verdacht nach EVA: EKG, Vormedikation, Anamnese', 'Folgen: Sinusarrest, AV-Blockierungen, Ersatzrhythmen, Asystolie', 'Kein Metoprolol (BRASH-Syndrom)'], 'SAA/BPR 2025, PDF-S. 60, 138'],
  ['tf4-rhythm', 'Atropin: Kontraindikationen und Altersgrenze laut SAA?', ['KI: Überempfindlichkeit, Engwinkelglaukom', 'Vorsicht: Myasthenia gravis, Ileus, Schwangerschaft', 'Keine Anwendung < 18 Jahre'], 'SAA/BPR 2025, PDF-S. 45'],
  ['tf4-rhythm', 'Wer darf eine Tachykardie medikamentös behandeln?', 'Nur der Notarzt. Der NotSan behandelt die instabile, bewusstlose Tachykardie elektrisch (Kardioversion).', 'SAA/BPR 2025, PDF-S. 140'],

  // ======================= 4.3 Koronar-, Gefäß- & Hochdrucknotfälle =======================
  ['tf4-acs', 'ACS: Medikamente des NotSan mit Dosis?', ['ASS 250 mg i.v. (oral 200 mg), keine Repetition', 'Heparin 5.000 I.E. i.v., keine Repetition', 'Morphin bei NRS ≥ 6: 2 mg-weise, max. 10 mg', 'Antiemetikum nur bei Übelkeit'], 'SAA/BPR 2025, PDF-S. 43, 56, 117'],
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
