/* Krankheitsbild: Synkope & kurzzeitige Bewusstlosigkeit (TLOC) – Block 1 (Reflex-/orthostatische Synkope) + Block 2 (kardiale & zerebrovaskuläre Synkope).
 * Quellen: Sources/Themenbloecke/A2_Kardio_Synkope_TLOC_Vagal_Orthostatisch.pdf (Block 1) und A2_Kardio_Synkope_Kardial_Zerebrovaskulaer.pdf (Block 2),
 * Drive-Eingang 15.12.2026; je Hauptteil + Teil A/B/C. Volltext: Block 1 (Abschnitte 1–9), dann Block 2 (Abschnitte 1–8 + Quellen).
 * Karten: Block 1 Teil A → b1–b6, Fall Herr K. 72 J. → c1–c10; Block 2 Teil A → d1–d6 (d2 nur Pseudosynkope, Krampf-Abgrenzung steht in b3),
 * Prüfungs-Check → d7–d8, Fall Herr K. 66 J. → e1–e10; Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Kurzzeitige Bewusstlosigkeit S. 100–101, BPR ACS S. 116–117, BPR Instabile Bradykardie / Tachykardie S. 137–140,
 * BPR LAE S. 149–150; SAA Kardioversion S. 34, Schrittmacher S. 35, ASS S. 43, Amiodaron S. 44, Atropin S. 45, Epinephrin S. 49, Heparin S. 56,
 * Metoprolol S. 60, Sauerstoff S. 68, Urapidil S. 70, VEL S. 71). Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'synkope', gebiet: 'kardio', name: 'Synkope & kurzzeitige Bewusstlosigkeit (TLOC)', kurz: 'PPP vs. CHESS: vagal / orthostatisch vs. kardial (Adams-Stokes) – 12-Kanal-EKG + BZ bei jedem TLOC',
  src: ['Kompendium Themenbloecke: A2_Kardio_Synkope_TLOC_Vagal_Orthostatisch (Block 1) und A2_Kardio_Synkope_Kardial_Zerebrovaskulaer (Block 2), je Hauptteil + Fragen & Antworten', 'SAA/BPR 2025: BPR Kurzzeitige Bewusstlosigkeit S. 100–101, BPR ACS S. 116–117, BPR Instabile Bradykardie / Tachykardie S. 137–140, BPR LAE S. 149–150, SAA Kardioversion S. 34, Schrittmacher S. 35, ASS S. 43, Amiodaron S. 44, Atropin S. 45, Epinephrin S. 49, Heparin S. 56, Metoprolol S. 60, Sauerstoff S. 68, Urapidil S. 70, VEL S. 71'],
  pdf: ['A2_Kardio_Synkope_TLOC_Vagal_Orthostatisch.pdf', 'A2_Kardio_Synkope_Kardial_Zerebrovaskulaer.pdf'],
  faelle: [],
  zahlen: [['TLOC / Synkope', 'schlagartig, meist < 20 s, spontane rasche Erholung'], ['Low-Risk', 'PPP: Prodromi + Posture (Stehen) + Provokation, EKG normal'], ['High-Risk', 'CHESS – schon 1 Kriterium; RRsys < 90 mmHg'], ['Pflichtdiagnostik', '12-Kanal-EKG + BZ (< 60 mg/dl) + Sturz-Check'], ['Adams-Stokes', '20–40 s Asystolie / VF, keine Prodromi, oft konvulsiv'], ['15 %-Synkopen', 'LAE, ACS, Aortendissektion, SAB, GI-Blutung']],
  saa: [
    'Sauerstoff: Block 1 nennt als „Ziel-SpO₂ (SAA 2025) 94–98 %“, Block 2 94–98 % bei Hypoxie / Schock / LAE. **SAA Sauerstoff:** Ziel allgemein **92–96 %** (mit Hyperkapnierisiko 88–92 %); 94–96 % gilt nach **BPR ACS**, 94–98 % nach **BPR Schlaganfall**. Die Lösungen A4 / B5 von Block 1 nennen richtig 92–96 %.',
    'Atropin: Die Tabellen nennen „Repetition alle 3–5 min bis max. 3 mg“. **SAA Atropin:** Repetition nach 3–5 min nur **bei nachweisbarer, aber nicht ausreichender Wirkung** (max. 3 mg); wirkungslos → keine weitere Gabe, **Wechsel auf Epinephrin**; keine Anwendung < 18 J.',
    'Asystoliegefahr: Tabellen, Lösungen und Musterübergaben geben auch bei AV-Block II° Mobitz und AV-Block III° zuerst Atropin. **BPR Instabile Bradykardie (S. 137):** bei Asystoliegefahr (kürzliche Asystolie, AV-Block II° Mobitz, AV-Block III° mit breitem QRS, Pausen > 3 s) **kein Atropin, direkt Epinephrin**, Pads kleben – in der App korrigiert.',
    'Vollelektrolytlösung: Block 1 nennt „akute Herzinsuffizienz“ als absolute KI. **SAA VEL:** keine Anwendung bei **Hypervolämie** (kardiale Dekompensation, Lungenödem) und Niereninsuffizienz mit Oligo-/Anurie; **Herzinsuffizienz / pulmonale Stauung = Nutzen-Risiko-Abwägung**. Dosis > 12 J. 500–1.000 ml, ≤ 12 J. 10 ml/kgKG.'
  ],
  info: {
    def: [
      '**TLOC:** spontaner, schlagartiger, kurzer Bewusstseinsverlust (meist **< 20 s**) mit Tonusverlust und rascher, vollständiger Erholung.',
      '**Synkope** (BPR Kurzzeitige Bewusstlosigkeit) = nur **kardiovaskuläre** Ursache (globale zerebrale Minderperfusion); Krampfanfall, Hypoglykämie, SHT, psychogener Anfall sind andere TLOC.',
      '**Reflexsynkope (vasovagal):** häufigste Form, Junge; langes Stehen → Pooling → überschießende Kontraktion reizt Mechanorezeptoren → **paradoxer Vagusreiz** (Vasodilatation + Bradykardie). Sonderformen: situativ, Karotissinus.',
      '**Orthostatische Synkope:** Ältere; Aufstehen ohne Gegenregulation → RR-Abfall, eher Tachykardie; Exsikkose, autonome Neuropathie, **Medikamente** (Diuretika, Antihypertensiva, Nitrate, Urapidil, Neuroleptika).',
      '**Kardiale Synkope** (immer High-Risk): rhythmogen (**Adams-Stokes**: AV-Block II° Mobitz / III°, VT, SVT), ischämisch (ACS, LAE), mechanisch (Aortenstenose, HOCM, Tamponade, Myxom).',
      '**Zerebrovaskulär:** Subclavian-Steal (Armarbeit über Kopf → Strömungsumkehr A. vertebralis). **Pseudosynkope:** ohne Minderperfusion, psychogen.'
    ],
    anamnese: [
      'Prodromi? (Schwarzwerden, Ohrensausen, Übelkeit, Schwitzen) – **fehlende Prodromi = kardial verdächtig**.',
      'Situation: im Stehen / nach Aufstehen / Hitze / Schmerz (vagal, orthostatisch) vs. **im Liegen, Sitzen, unter Belastung** (kardial).',
      'Palpitationen, Dyspnoe, Brust-, Rücken- oder Kopfschmerz vor dem Ereignis? Dauer, Zuckungen, Zungenbiss, Urin, Erholung (Fremdanamnese).',
      'M: Diuretika, Antihypertensiva, Betablocker, Nitrate, **Antikoagulanzien** (Sturz-SHT); P: KHK, Herzinsuffizienz, Klappenfehler, Schrittmacher / ICD, frühere Synkopen, plötzlicher Herztod in der Familie.',
      'Schlüsselfrage: „Woran erinnern Sie sich als Erstes?“ – klare Erinnerung an die Bodenlage = Synkope.',
      '**CHESS** (High-Risk, schon 1 Kriterium): Herzerkrankung, Hb ↓, EKG-Anomalie, Dyspnoe, **RRsys < 90**. BPR-Risikofaktoren: Auftreten im Liegen / unter Belastung, Palpitationen, Herzvorerkrankung, EKG-Pathologie.'
    ],
    symptome: [
      'Synkope: schlagartiger Bewusstseins- und Tonusverlust, Sturz (Gesichts-/Kopfverletzung), Amnesie; danach blass, kaltschweißig, **sofort reorientiert**.',
      'Vagal: initial Bradykardie; orthostatisch: eher Tachykardie; Adams-Stokes: aschfahl → Zyanose, ggf. Zucken < 1 min, ab ~30 s Atemstillstand.',
      '**Konvulsive Synkope vs. Krampfanfall:** Zucken asynchron **< 1 min** vs. synchron 1–3 min; blass vs. zyanotisch; kein lateraler Zungenbiss; Reorientierung **sofort** vs. > 5 min postiktal.',
      '**Pflicht bei jedem TLOC:** **12-Kanal-EKG** (AV-Block, Schenkelblock, Pausen > 3 s, VT / SVT, QT, Brugada, ST-Hebung / -Senkung), **BZ**, Neurostatus (GCS, Pupillen, BE-FAST), Bodycheck.',
      'RR **an beiden Armen** (Aortendissektion, Subclavian-Steal), Auskultation (Herzgeräusch, leise Herztöne), Halsvenen, etCO₂.'
    ],
    dd: [
      '**Krampfanfall:** Aura, Initialschrei, synchrone Krämpfe, lateraler Zungenbiss, postiktal → BPR Krampfanfall.',
      '**Hypoglykämie** (BZ < 60 mg/dl), **Schlaganfall / TIA / ICB** (BE-FAST-Defizit → BPR Schlaganfall), SHT.',
      '**15 %-Synkopen:** LAE, ACS, Aortendissektion, SAB, intraabdominelle / GI-Blutung.',
      '**Pseudosynkope:** lang, fluktuierend, zugekniffene Augen, normale Vitalwerte – erst nach Ausschluss High-Risk.',
      'Kollaps (ohne Bewusstseinsverlust), Präsynkope (nur Prodromi), Intoxikation, Vena-cava-Kompression, Hängesyndrom.'
    ],
    therapie: [
      'Kein Medikament im BPR selbst – Anschluss-BPR je Ursache (Schlaganfall, Krampfanfall, ACS, LAE, instabile Brady-/Tachykardie, Polytrauma).',
      'Bewusstlos mit Atmung: stabile Seitenlage; wach + Hypotonie bei vagal / orthostatisch: **flach**, ggf. Beine hoch; kardial / Dyspnoe: 30° OK hoch; Trauma: achsengerecht.',
      'O₂ nur bei SpO₂ < 90 %, Dyspnoe oder Schock – Ziel nach SAA **92–96 %** (ACS 94–96 %, COPD 88–92 %).',
      'i.v.-Zugang (High-Risk, Hypotonie, Exsikkose); **VEL 500–1.000 ml** (> 12 J.), bei Herzinsuffizienz vorsichtig fraktioniert mit Auskultation.',
      'Instabile Bradykardie: bei **Asystoliegefahr** (Mobitz, AV-Block III° mit breitem QRS, Pausen > 3 s) **direkt Epinephrin**; sonst **Atropin 0,5 mg i.v.** (max. 3 mg; wirkungslos → sofort Epinephrin) → **Epinephrin 5 µg/min** → **Pacing** (Demand 70/min, Start 25 mA, +10 mA bis Capture, **+15 mA**, Puls tasten).',
      'Instabile Tachykardie + Bewusstlosigkeit: **SYNC-Kardioversion 150 J** (QRS-Marker prüfen, bis 3 Schocks); Amiodaron außerhalb der CPR nur Notarzt. ACS: ASS 250 mg + Heparin 5.000 I.E. nach Ausschluss Aortensyndrom.'
    ],
    redflags: [
      'Synkope **im Liegen / Sitzen / unter Belastung**, **ohne Prodromi**, mit Palpitationen, Brustschmerz, Dyspnoe oder EKG-Auffälligkeit.',
      '**CHESS ≥ 1** = High-Risk mit Notarzt; Mobitz II / AV-Block III° = Asystolierisiko.',
      'Synkope unter Sport bei Kindern / Jungen (HOCM, Long-QT, WPW); Schwangere ab 20. SSW: **Linksseitenlage**.',
      'Wacher Patient mit GCS 15 ist **nicht** harmlos – nie ohne 12-Kanal-EKG entlassen; Pseudosynkope nie vorschnell.',
      'Synkope mit inferiorem STEMI kann eine **Typ-A-Dissektion** sein → RR beidseits vor ASS / Heparin. GTN / Urapidil bei Aortenstenose / HOCM → HZV-Kollaps.',
      'Transportverweigerung nach Bewusstlosigkeit / Amnesie / GCS < 15 rechtlich hochproblematisch.'
    ],
    transport: [
      'Ambulant (BPR) nur bei zuvor Gesunden **ohne Risikofaktoren**, ohne Sturzverletzung, mit unauffälligen Befunden und plausibler Orthostase – alle anderen **mit Monitor in die Notaufnahme**.',
      'Low-Risk: Stabilisierung, geordneter Transport in die ZNA (Labor, Troponin, Echo); bei Sturz-SHT CT / Neurochirurgie.',
      'High-Risk: Load-and-Go mit NA, Defi-Bereitschaft; Zielklinik nach Ursache: **PCI / CPU** (ACS), Kardiologie mit Schrittmacher / Intensiv (rhythmogen), CT-Angio / Herzchirurgie (LAE, Aorta), Stroke Unit.',
      'Übergabe ISBAR / SINNHAFT mit EKG-Ausdruck, Prodromi, Dauer, Zuckungen und Medikation.'
    ]
  },
  voll: [
    { h: 'Block 1 · 1. Krankheitsbild, Erläuterungen & Pathophysiologie (TLOC, Reflex- & orthostatische Synkope)', t: [
      '**Begriffsabgrenzung nach SAA/BPR 2025 (BPR Kurzzeitige Bewusstlosigkeit, S. 100–101) & ESC**',
      '**TLOC (Transient Loss of Consciousness):** Spontaner, vorübergehender Bewusstseinsverlust von kurzer Dauer (Sekunden bis wenige Minuten, i. d. R. < 20 s), oft mit Sturz oder Zusammensacken durch Muskeltonusverlust. Beginn schlagartig, Erholung spontan, zügig und vollständig (mit Amnesie für die Bewusstlosigkeitsdauer).',
      '**Synkope (Vorrangregel SAA/BPR 2025):** Der Begriff Synkope ist ausdrücklich einer kardiovaskulären Ursache (vorübergehende globale zerebrale Minderperfusion) vorbehalten. Nicht-kardiovaskuläre TLOC-Ursachen (z. B. Krampfanfall, psychogener Anfall, Hypoglykämie, SHT) sind abzugrenzen.',
      'Kollaps vs. Präsynkope: Beim Kreislaufkollaps tritt ein Tonusverlust ohne vollständigen Bewusstseinsverlust auf (lückenlose Erinnerung). Eine Präsynkope bezeichnet Prodromi ohne nachfolgende Bewusstlosigkeit.',
      '**Ätiologie & Pathophysiologie der Block-1-Formen**',
      '**1. Reflexsynkope (vasovagal / neurokardiogen)**',
      '**Epidemiologie:** Häufigste Synkopenform; v. a. gesunde Jugendliche und junge Erwachsene.',
      '**Pathophysiologie:** Langes Stehen (venöses Pooling in den Beinen → Vorlast/Preload ↓ → SV & HZV ↓) löst zunächst eine sympathische Gegenregulation aus. Die übersteigerte Kontraktion des schlecht gefüllten Herzens reizt kardiale Mechanorezeptoren → paradoxe N.-vagus-Stimulation → Vasodilatation (Arterien/Venolen) + Herzfrequenzabfall → Hypotonie → kurzzeitige zerebrale Hypoperfusion. In Horizontallage rasche Rückverteilung und Reperfusion.',
      '**Sonderformen:** Situativ (Pressen bei Stuhlgang/Miktion, Husten, maßlose Nahrungsaufnahme, eiskaltes Trinken); Karotissinus-Syndrom (Druck auf Barorezeptoren am Karotissinus in Höhe C4, z. B. Krawatte, Rasur, Kopfwendung → kardioinhibitorisch/Bradykardie oder vasodepressorisch/RR-Abfall > 50 mmHg).',
      '**2. Orthostatische Synkope (& medikamentöse Synkope)**',
      '**Epidemiologie:** Zweithäufigste Form (v. a. Ältere > 70 Jahre; selten < 40 Jahre).',
      '**Pathophysiologie:** Schneller Lagewechsel (Liegen/Sitzen → Stehen) bei unzureichender Sympathikus-Gegenregulation bzw. fehlender Vasokonstriktion → venöses Pooling in der unteren Körperhälfte → venöser Rückstrom ↓ → SV/HMV ↓ → Blutdruckabfall → zerebrale Hypoperfusion. Typischerweise keine initiale Bradykardie (keine Vagusreizung); nach Erwachen oft reflektorische Tachykardie.',
      '**Ursachen/Auslöser:** Volumenmangel (Exsikkose, Diarrhö, Hitze/Hitzekollaps), autonome Neuropathie (Diabetes mellitus, M. Parkinson, MS, Guillain-Barré, Multisystematrophie).',
      '**Medikamentöse Synkope:** Überdosierung oder Kombination (inkl. Alkohol) von Antihypertensiva, Betablockern, α-Blockern (Urapidil), Kalziumkanalblockern, Schleifendiuretika (Furosemid), Nitroglyzerin, Neuroleptika.'
    ] },
    { h: 'Block 1 · 2. Anamnese & Schemata', t: [
      '**SAMPLER & OPQRST (Synkopen-Fokus)**',
      '**S / O:** Plötzlicher Beginn vs. Ankündigung (Prodromi: Schwarzwerden vor Augen, Ohrensausen, Übelkeit)? Sturzverletzungen (Gesicht, Kopf)?',
      '**P (Provocation/Posture):** Im Stehen (nach langem Stehen/Hitze), nach raschem Aufstehen, beim Pressen/Husten oder im Liegen/Sitzen/unter Belastung (Red Flag!)?',
      '**Q / R / S / T:** Palpitationen, Dyspnoe, retrosternales Engegefühl vor/nach dem Ereignis? Dauer der Bewusstlosigkeit (< 20 s)?',
      '**A / M:** Allergien; herzwirksame/kreislaufaktive Medikamente (Betablocker, Diuretika, Nitrate, Antihypertensiva, Antikoagulanzien/DOAK)?',
      '**P / L / E / R:** KHK, Herzinsuffizienz, Rhythmusstörungen, Diabetes, Parkinson, frühere Synkopen? Trinkmenge/Exsikkose? Familiäre plötzliche frühe Todesfälle?',
      '**Klinische Schemata & Risikostratifizierung**',
      '**<c>ABCDE & WASB/GCS:** Ausschluss kritischer Sturzblutung (<c>), Sicherung A/B, C-Evaluation (Puls, RR, Rekap-Zeit, 12-Kanal-EKG), D (WASB, GCS, Pupillen, BZ, BE-FAST), E (Sturztraumacheck).',
      '**Low-Risk (PPP-Synkope):** Prodromi vorhanden + Posture (Stehen) + Provokation (Schmerz, Blut, Hitze, langes Stehen) & unauffälliges EKG.',
      '**High-Risk (CHESS-Kriterien):** Congestive heart failure (Herzerkrankung), Hämatokrit/Hb ↓, EKG-Anomalie, Shortness of breath (Dyspnoe), Systolischer RR < 90 mmHg. Bereits 1 Kriterium begründet High-Risk-Verdacht!',
      '**Schlüsselfrage (DD Krampfanfall):** „Woran erinnern Sie sich als Erstes?“ Klare Erinnerung (peinliches Aufwachen am Boden) = Synkope.'
    ] },
    { h: 'Block 1 · 3. Symptome & Diagnostik', t: [
      '(Im PDF: Tabelle Kategorie · Klinische & apparative Befunde nach SAA/BPR 2025 & Fachquellen.)',
      '• **Prodromi (Warnsymptome):** Schwarzwerden vor Augen, Ohrensausen/Tinnitus, Schwindel, Schwäche/Leere im Kopf, Wärmegefühl, Übelkeit, Gesichtsblässe, Kaltschweißigkeit. Fehlen von Prodromi ist hochverdächtig auf kardiale/rhythmogene Synkope!',
      '• **Symptome in/nach Synkope:** Schlagartiger Bewusstseins- und Tonusverlust (< 20 s), Sturz (oft Gesichts-/Kopfverletzungen durch fehlenden Schutzreflex), Amnesie für das Ereignis. Postsynkopal: Blässe, Kaltschweißigkeit, bei Reflexsynkope initial Bradykardie/Bradypnoe, bei Orthostase eher Tachykardie, rasche vollständige Re-Orientierung.',
      '• **Basismonitoring & Vitalwerte:** AF, SpO₂, Rekapillarisierungszeit (< 2 s vs. > 2 s), peripherer/zentraler Puls, NIBP (bei Aortensyndrom-Verdacht beidseits!), Körpertemperatur, kontinuierliches EKG-Monitoring (Ereignisspeicher nutzen).',
      '• **Pflichtdiagnostik:** 12-Kanal-EKG bei jedem Synkopenpatienten (Suche nach AV-Block ≥ II° Mobitz, Schenkelblock, VT/SVT, QT-Verlängerung, ST-Hebung/-Senkung). BZ-Messung obligat (Ausschluss Hypoglykämie). Neurostatus (GCS, Pupillen, BE-FAST) & kraniokaudaler Bodycheck (SHT/Frakturen).'
    ] },
    { h: 'Block 1 · 4. Differentialdiagnostik (TLOC & Synkopen-Mimics)', t: [
      '(Im PDF: Tabelle Krankheitsbild · Typische Klinik & Unterscheidungsmerkmale · Präklinische Abgrenzung (SAA/BPR 2025).)',
      '• **Reflex- / Orthost. Synkope:** PPP-Kriterien erfüllt, rasche Erholung in Horizontallage, kein fokal-neurologisches Defizit, unauffälliges 12-Kanal-EKG. · Ausschlussdiagnose erst nach sicherem Ausschluss von High-Risk-/CHESS-Kriterien und Sturztrauma.',
      '• **Kardiale Synkope:** Auftreten im Liegen/Sitzen/bei Belastung, fehlende Prodromi, Palpitationen, Dyspnoe, Thoraxschmerz, ggf. konvulsiv (MAS-Anfall). · 12-Kanal-EKG (Arrhythmie, Ischämie, QT), CHESS-Kriterien → Immer High-Risk! (Detail in Block 2).',
      '• **Epileptischer Krampfanfall:** Evtl. Aura/Initialschrei, synchrone tonisch-klonische Krämpfe (> 1–3 min), Zyanose, lateraler Zungenbiss, Urinabgang. · Verzögerte Re-Orientierung (> 5–15 min, postiktaler Dämmerzustand) vs. sofortiges Erwachen bei konvulsiver Synkope (< 1 min, asynchron).',
      '• **Pseudosynkope (psychogen):** Oft prolongiert, fluktuierend, krampfhaft zugekniffene Augen (Widerstand beim Öffnen), keine Zyanose, normale Vitalwerte. · Vorsicht: Nie vorschnell annehmen! Zuerst zwingend organische/High-Risk-Synkope ausschließen.',
      '• **Hypoglykämie / TIA / ICB:** Hypoglykämie: Schwitzen, Tremor, fokal-neurologische Ausfälle/Koma. TIA/ICB: Lähmung, Aphasie, Vernichtungskopfschmerz. · BZ < 60 mg/dl (3,3 mmol/l) klärt Hypoglykämie; BE-FAST-Defizit führt zum BPR Schlaganfall.'
    ] },
    { h: 'Block 1 · 5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      'Basismaßnahmen (BPR Basismaßnahmen / BPR Kurzzeitige Bewusstlosigkeit, S. 73–74, 100): Vitalfunktionen nach <c>ABCDE sichern. Patient in ruhige Umgebung (RTW) bringen, vor Sturz/Sekundärverletzung schützen, Wärmeerhalt, beruhigende Betreuung.',
      '**Lagerung:** Bei anhaltender Bewusstlosigkeit (erhaltene Atmung/Kreislauf): stabile Seitenlage. Bei wiedererwachtem Patienten mit v. a. Reflex-/orthostatischer Synkope und Hypotonie: Flachlagerung (ggf. Beine leicht anheben / Schocklage); bei Atemnot/kardialer Ursache 30°-Oberkörperhochlagerung (bei V. a. Trauma achsengerecht flach).',
      'Sauerstoffgabe (SAA Sauerstoff, S. 68): Keine Routine-O₂-Gabe bei SpO₂ ≥ 90 %! Titrierende Gabe nur bei Hypoxie (SpO₂ < 90 %) oder Schock/Dyspnoe mit Ziel-SpO₂ 94–98 % (bei COPD 88–92 %) [SAA Sauerstoff: Ziel 92–96 %; 94–98 % gilt im BPR Schlaganfall].',
      '**Invasive Maßnahmen:** Peripherer i.v.-Zugang (SAA i.v.-Zugang, S. 21) bei Low-Risk vorbereiten, bei Hypotonie, Dehydratation oder High-Risk-Verdacht zwingend anlegen.',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation · Absolute Kontraindikationen · Dosierung & Applikation · Wichtigste UAW.)',
      '• **Sauerstoff (SAA S. 68):** Hypoxie (SpO₂ < 90 %), Dyspnoe, Schock · KI: Keine bei vitaler Hypoxie (Cave: Hyperoxie bei COPD vermeiden) · 0,5–15 l/min über Brille/Maske; Ziel-SpO₂ 94–98 % (COPD 88–92 %) [SAA: Ziel 92–96 %] · UAW: CO₂-Retention bei COPD, Hyperoxie.',
      '• **Vollelektrolytlösung (VEL) (SAA S. 71):** Orthostatische Hypotonie, Dehydratation, Schock (außer kardiogen) · KI: Kardiales Lungenödem, schwere Hypervolämie / akute Herzinsuffizienz [SAA: Herzinsuffizienz = Nutzen-Risiko-Abwägung] · Erw.: 500–1.000 ml i.v.; Kind ≤ 12 J.: 10 ml/kgKG i.v. (Repetition möglich) · UAW: Hyperhydratation, Lungenödem, Dilution.',
      '• **Atropin (SAA S. 45 / BPR Inst. Bradykardie):** Übergang in instabile Bradykardie (z. B. Karotissinus/AV-Block) · KI: Überempfindlichkeit, Engwinkelglaukom [SAA: auch < 18 J.] · 0,5 mg i.v. Bolus; Repetition alle 3–5 min bis max. 3 mg [SAA: nur bei nachweisbarer, nicht ausreichender Wirkung; sonst Epinephrin] · UAW: Paradoxe Bradykardie (< 0,5 mg), Tachykardie, Mydriasis.',
      '• **Epinephrin (SAA S. 49):** Atropin-refraktäre instabile Bradykardie; CPR · KI: Entfällt bei vitaler Bedrohung · Bradykardie: 1 mg/100 ml NaCl (10 µg/ml), 0,5 ml (5 µg)/min titriert bis HF > 50/min · UAW: Tachyarrhythmien, Myokardischämie, Hypertonie.',
      '**Hinweis:** Im BPR Kurzzeitige Bewusstlosigkeit (S. 100–101) selbst ist keine spezifische Medikation hinterlegt; bei Vorliegen zugrunde liegender Notfälle erfolgt die leitliniengerechte Verzweigung in die jeweiligen Anschluss-BPR.',
      '**Re-Evaluation & Verlaufsbeobachtung**',
      'Engmaschige Kontrolle von Bewusstsein (WASB/GCS), Herzfrequenz/EKG-Rhythmus, NIBP (alle 3–5 min nach Lagerung/VEL), SpO₂ und Rekap-Zeit.',
      '**Erfolgskriterium bei Reflex-/orthostatischer Synkope:** rasche Normalisierung von RR, HF und Wohlbefinden in Horizontallage. Bei Persistenz von Hypotonie, erneuter Synkope oder EKG-Auffälligkeiten sofortige Eskalation (High-Risk / NA / Anschluss-BPR).'
    ] },
    { h: 'Block 1 · 6. Behandlungsablauf als Flussdiagramm (BPR Kurzzeitige Bewusstlosigkeit)', t: [
      '(Im PDF: Flussdiagramm; Start / Prozess, Entscheidung (Ja/Nein), SAA / Maßnahme, Warnhinweis / Red Flag, Anschluss-BPR / Transport.) Die Schritte:',
      '• **Kurzzeitige Bewusstlosigkeit (TLOC)** → Basismaßnahmen (<c>ABCDE, WASB/GCS, SAMPLER) → 12-Kanal-EKG + BZ-Messung + Sturzverletzung prüfen.',
      '• **V. a. SHT / Trauma? (relevante Kinematik)** JA → BPR Polytrauma / SHT: WS-Schutz, NA, Schockraum.',
      '• NEIN → Ursache zuordnen: **Fokal-neurolog. Defizit (BE-FAST positiv)** → BPR Schlaganfall | **Krampfanfall (synchron, > 1 min, postiktal)** → BPR Krampfanfall | **Synkope (kardiovaskulär): vagal / orthostatisch / kardial** | **Andere / psychogen:** Hypoglykämie, Intox, Pseudosynkope.',
      '• Synkope → **CHESS / EKG auffällig?** NEIN (PPP) → Vagale / orthostatische Synkope: Flachlage, ggf. VEL (SAA), Wärmeerhalt, Monitoring, Abklärung Zielklinik. JA → High-Risk / kardiale Synkope (NA!): i.v.-Zugang, Defi-Bereitschaft → BPR ACS / Inst. Brady-/Tachykardie / LAE (Block 2).',
      '• **Re-Evaluation ABCDE** → Transport / strukturierte Übergabe (ISBAR / SINNHAFT).'
    ] },
    { h: 'Block 1 · 7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '**Besondere Patientengruppen**',
      '**Kinder & Jugendliche:** Vasovagale/orthostatische Dysregulation in der Pubertät häufig. Bei Kleinkindern Abgrenzung zu Affektkrämpfen (Wut/Schmerz) und Fieberkrämpfen; BRUE bei Säuglingen (< 1 min) immer klinisch abklären.',
      'Schwangere (ab 20. SSW): Vena-cava-Kompressionssyndrom in Rückenlage (Uterus komprimiert V. cava inferior → Vorlast ↓ → Hypotonie, Synkope & fetale Bradykardie). Sofortmaßnahme: strikte Linksseitenlage (15–30°)! Zudem Präeklampsie & LAE bedenken.',
      '**Geriatrie & Multimorbide:** Orthostatische Synkope oft durch Exsikkose + Polypharmazie (Antihypertensiva, Diuretika, Betablocker). Achtung: Betablocker maskieren reflektorische Tachykardie! Atypische Präsentation eines stummen ACS oder einer LAE als Synkope. Hohes Sturz-/SHT-Risiko unter Antikoagulation (DOAK/VKA).',
      '**NA-Nachforderung, Recht (§ 2a) & Red Flags**',
      '**NA-Indikation:** Jede High-Risk-Synkope (CHESS-Kriterien), anhaltende Bewusstseinsstörung, instabile Rhythmusstörung, Thoraxschmerz/ACS-Verdacht, Schock (RR < 90 mmHg), V. a. LAE oder Aortendissektion.',
      '**Eigenverantwortlich (§ 2a NotSanG / SAA 2025):** <c>ABCDE, Lagerung (Flach-/Linksseitenlage), O₂ nach Zielkorridor, 12-Kanal-EKG, i.v.-Zugang, VEL-Gabe bei Hypovolämie/Orthostase; bei vitaler Dekompensation Atropin/Epinephrin/Pacing nach SAA.',
      '**Red Flags & Prüfungsfallen:** 1. Verweigerungs-Falle: Nach kurzzeitiger Bewusstlosigkeit oder bei GCS < 15 ist eine Transportverweigerung rechtlich hoch problematisch (Checkliste: direkt zuvor bestehende Bewusstlosigkeit = Transportempfehlung!). 2. Nie ohne 12-Kanal-EKG eine Synkope als „harmlos“ einstufen. 3. Sturz-Folge vs. Ursache: Immer prüfen, ob die Synkope Ursache des Sturzes/Unfalls war.'
    ] },
    { h: 'Block 1 · 8. Transportziel, Taktik & Übergabe (ISBAR / SINNHAFT)', t: [
      '**Einsatztaktik:** Bei Low-Risk-Synkope Stabilisierung vor Ort (Flachlage, ggf. VEL, 12-Kanal-EKG) und geordneter Transport zur klinischen Abklärung (Ausschluss okkulter Ursachen/Sturzfolgen). Bei High-Risk-Synkope Load-and-Go bzw. zügige Stabilisierung mit NA.',
      '**Transportziel:** Geeignete Zentrale Notaufnahme (ZNA) mit internistischer/kardiologischer Überwachungs- und Labordiagnostik (BGA, Hb, Troponin, Elektrolyte, Echo); bei V. a. Sturz-SHT mit Neurochirurgie/CT.',
      '**Muster-Übergabe nach ISBAR (Orthostatische Synkope bei Exsikkose)**',
      '**I (Identifikation):** NotSan [Name], RTW 1/83-1, Übergabe Frau M., 78 Jahre.',
      '**S (Situation):** Z. n. kurzzeitiger Bewusstlosigkeit (~15 s) nach raschem Aufstehen in der Wohnung; aktuell wach, orientiert (GCS 15).',
      '**B (Background):** Bekannte Hypertonie, Medikation: Ramipril, Furosemid; heute wenig getrunken bei Sommerhitze, kein Thoraxschmerz, keine Dyspnoe.',
      '**A (Assessment):** Initial RR 85/55 mmHg, HF 98/min, trockene Schleimhäute, BZ 95 mg/dl, 12-Kanal-EKG ohne Ischämie-/Rhythmusauffälligkeiten, keine Sturzverletzung. Nach Flachlagerung und 500 ml VEL i.v. aktuell RR 115/70 mmHg, HF 82/min, SpO₂ 97 % unter Raumluft.',
      '**R (Recommendation):** Übernahme in die ZNA zur Synkopenabklärung, Laborkontrolle (Elektrolyte/Nierenwerte) und Überwachung.'
    ] },
    { h: 'Block 1 · 9. Verwendete Quellen', t: [
      '1. SAA/BPR 2025 (6-Länder-Arbeitsgruppe der ÄLRD, Stand: 30.04.2025) [Vorrangquelle]: BPR Kurzzeitige Bewusstlosigkeit (S. 100–101), BPR Basismaßnahmen (S. 73–74), BPR <c>ABCDE & Instabilitäten (S. 75–76), BPR WASB/GCS & SAMPLER/OPQRST (S. 77–79), BPR Handreichung Übergabe SINNHAFT (S. 83), BPR Instabile Bradykardie (S. 137–138), BPR Instabile Tachykardie (S. 139–140), SAA Sauerstoff (S. 68), SAA Vollelektrolytlösung (S. 71), SAA Atropin (S. 45), SAA Epinephrin (S. 49), SAA Peripherer i.v.-Zugang (S. 21).',
      '2. Notfallsanitäter – Retten (Thieme, Kap. 6): Kap. 26 Synkope (S. 702–710: Definition, PPP vs. CHESS, Reflex-/Orthostase-/Kardiale Synkope, Pseudosynkope, Medikamente), Kap. 40.1.2 Hitzekollaps (S. 1223–1224).',
      '3. Prüfungswissen Notfallsanitäter (Elsevier): Kap. 3.1.5 Synkope (S. 61–64), Kap. 6 Vena-cava-Kompressionssyndrom (S. 193–194), Kap. 2.4.2 SAMPLER-OPQRST.',
      '4. Notfallsanitäter Heute (Elsevier, Kap. G & H): Kap. 27.2.8 Synkope (S. 665–666), Kap. 48 Checkliste Versorgungs-/Beförderungsablehnung.',
      '5. Buch der Weisen & Schemata/Scores Gesamtübersicht (SAA/BPR 2025): Konvulsive Synkope & DD Krampfanfall, GCS/SHT-Kollisionsregeln.'
    ] },
    { h: 'Block 2 · 1. Kardiale & zerebrovaskuläre Synkope: Krankheitsbild & Pathophysiologie', t: [
      '**Prüfungsrelevanz & Vorrangregel:** Nach BPR Kurzzeitige Bewusstlosigkeit (SAA/BPR 2025, S. 100–101) ist der Begriff Synkope streng für kardiovaskulär bedingte vorübergehende globale zerebrale Minderperfusionen reserviert. Jede kardiale Synkope gilt grundsätzlich als High-Risk-Synkope mit unmittelbarem Risiko für einen plötzlichen Herztod.',
      '• Rhythmogene Synkope (häufigste kardiale Ursache): Extreme Bradykardien (AV-Block ≥ II° Typ 2/Mobitz, AV-Block III°, beidseitiger Schenkelblock, Sick-Sinus-Syndrom, Sinusbradykardie, Intoxikationen) senken direkt das Herzzeitvolumen (HZV = SV × HF). Extreme Tachykardien (ventrikuläre Tachykardie [VT], supraventrikuläre Tachykardie [SVT]) verkürzen die Diastolendauer massiv, sodass ventrikuläre Füllung und Koronarperfusion (80 % diastolisch) einbrechen. Adams-Stokes-Anfall (Morgagni-Adams-Stokes-Anfall, MAS): Transiente Asystolie oder transientes Kammerflimmern im Sinne eines vorübergehenden funktionellen Herzstillstands (Dauer i. d. R. 20–40 s, fehlende Prodromi, häufig konvulsiv, ab ca. 30 s begleitender Atemstillstand). Mit Wiedereinsetzen eines Eigen- oder Ersatzrhythmus erwacht der Patient.',
      '• **Ischämisch bedingte Synkope:** Bei Angina pectoris oder akutem Myokardinfarkt (ACS) reduziert die Myokardischämie die Kontraktionskraft (Schlagvolumen ↓ -> HZV ↓ -> Hypotonie) oder löst maligne Arrhythmien aus. Auch eine akute Lungenarterienembolie (LAE) verlegt die Lungenstrombahn, steigert akut den pulmonalen Gefäßwiderstand (obstruktiver Schock, akutes Cor pulmonale) und senkt die linksventrikuläre Vorlast.',
      '• **Mechanisch bedingte Synkope:** Strukturelle Abfluss- oder Füllungshindernisse verhindern einen bedarfsgerechten HZV-Anstieg, insbesondere unter Belastung: Aorten- oder Mitralklappenstenose (fixes Schlagvolumen), hypertroph-obstruktive Kardiomyopathie (HOCM) (verdicktes Septum verlegt Ausflusstrakt, diastolische Füllung ↓), Perikardtamponade (diastolische Kompression), kardiales Myxom (80 % im linken Vorhof, intermittierender Klappenverschluss) sowie ein Spannungspneumothorax (Mediastinalshift, V.-cava-Kompression).',
      '• Zerebrovaskuläre Synkope (Subclavian-Steal-Syndrom): Bei Stenose der A. subclavia proximal des Abgangs der A. vertebralis führt körperliche Belastung des betroffenen Arms (v. a. Überkopfarbeit) durch den erhöhten Blutbedarf zu einer Strömungsumkehr in der A. vertebralis („Anzapfen“ von Hirnblut) mit Hirnstamm-Minderperfusion und Synkope.',
      '• Pseudosynkope (psychogene Synkope) & medikamentöse Synkope: Die Pseudosynkope ist ein kurzzeitiger Bewusstseinsverlust ohne zerebrale Minderperfusion (Auslöser: Hyperventilation, starke Emotionen, Angst-/Belastungsstörung, häufig vor „geeignetem Publikum“). Die medikamentöse Synkope entsteht durch Überdosierung/Interaktion von Nitraten, Betablockern, Alpha-Blockern (z. B. Urapidil), Kalziumantagonisten (Verapamil/Nifedipin), Neuroleptika oder Schleifendiuretika.'
    ] },
    { h: 'Block 2 · 2. Anamnese & Schemata (SAMPLER, OPQRST, CHESS & Risikofaktoren)', t: [
      '(Im PDF: Tabelle Schema / Kriterium · Spezifische Befragung & Befunde für Block 2.)',
      '• **SAMPLER:** S: Palpitationen/Herzrasen, Dyspnoe, Thorax-/Rücken- oder Kopfschmerz vor Kollaps? A: Kontrastmittel/Medikamente. M: Antiarrhythmika, Betablocker, Kalziumantagonisten, Diuretika, Antikoagulanzien (DOAK/VKA), orale Kontrazeptiva. P: KHK, Z. n. Infarkt, Herzklappenfehler, Schrittmacher/ICD, TVT, bekannte Epilepsie, plötzliche frühe Todesfälle in der Familie. E: Im Liegen, Sitzen, bei körperlicher Belastung oder Überkopfarbeit (Subclavian-Steal)?',
      '• **OPQRST & Schlüsselfrage:** O: Schlagartig ohne Vorwarnung („plötzlich auf dem Boden wach geworden“) → V. a. rhythmogen! P/Q/R: Druck/Enge (ACS), reißend-wandernd zwischen Schulterblättern (Aortendissektion), atemabhängig (LAE). Schlüsselfrage zur Postiktalphase: „Woran können Sie sich als Erstes erinnern?“',
      '• **CHESS-Kriterien (High-Risk):** Bereits 1 Kriterium = High-Risk-Synkope: Congestive heart failure (Herzerkrankung), Hämatokrit/Hb ↓, EKG-Anomalie, Shortness of breath (Dyspnoe), Systolischer RR < 90 mmHg.',
      '• **<c>ABCDE & Scores:** <c>: Sturzblutung (Kopf/Gesicht durch fehlenden Stützreflex!). A/B: Atemstillstand > 30 s bei MAS, SpO₂. C: Puls (bradykard/tachykard/arrhythmisch), RR an beiden Armen! D: WASB/GCS, Pupillen, BE-FAST, BZ. Bei LAE-Verdacht: Wells-Score + sPESI.'
    ] },
    { h: 'Block 2 · 3. Symptome & Diagnostik (klinisch & apparativ)', t: [
      '• **Leit- und Begleitsymptome:** Schlagartiger Bewusstseinsverlust meist ohne Prodromi im Liegen, Sitzen oder bei Belastung, häufig Sturzverletzungen (Gesicht/Kopf). Begleitend je nach Ursache: Palpitationen, Dyspnoe, retrosternaler Schmerz, gestaute Halsvenen (Tamponade, LAE, Spannungspneu), asymmetrische Pulse/RR-Differenz > 20 mmHg (Aortendissektion, Subclavian-Steal). Bei Adams-Stokes: aschfahle Blässe -> Zyanose, ggf. konvulsive Zuckungen (< 1 min), rasche Re-Orientierung.',
      '• 12-Kanal-EKG (obligat & lückenloses Monitoring!): Dokumentation vor, während und nach Intervention.',
      '**Suchen nach:** AV-Block II° Typ Mobitz / III°, bi-/trifaszikulärem Schenkelblock, Pausen > 3 s, VT/SVT, Long-QT-/Brugada-Syndrom, STEMI/OMI-Zeichen (ST-Hebungen ≥ 0,1 mV bzw. ≥ 0,15–0,25 mV in V2–V3), SIQIII-Typ / RSB / T-Negativierung V1–V3 (LAE).',
      '• **Basis- & Differentialdiagnostik:** Beidseitige Blutdruckmessung (Seitendifferenz > 20 mmHg!), Auskultation (Herzgeräusche bei Klappenstenose, gedämpfte Herztöne bei Tamponade, freie Lunge bei LAE vs. einseitig fehlend bei Pneu), BZ-Messung (Ausschluss Hypoglykämie < 60 mg/dl bzw. < 3,3 mmol/l), Temp., BE-FAST, etCO2 (erniedrigt < 25–30 mmHg bei LAE).'
    ] },
    { h: 'Block 2 · 4. Differentialdiagnostik: 15%-Synkopen, Krampfanfall & Pseudosynkope', t: [
      '**Merke „15%-Synkopen“ (Notfallsanitäter – Retten):** Folgende fünf lebensbedrohliche Erkrankungen manifestieren sich in ca. 15 % der Fälle als Erstsymptom mit einer Synkope: (1) Lungenarterienembolie, (2) Myokardinfarkt (ACS), (3) Aortendissektion, (4) Subarachnoidalblutung (SAB) und (5) intraabdominelle / GI-Blutung.',
      '(Im PDF: Tabelle Merkmal (BPR S. 101 / Buch d. Weisen) · Generalisierter Krampfanfall · Konvulsive Synkope (kardial) · Psychogene Pseudosynkope.)',
      '• **Prodromi / Auslöser:** Krampfanfall: ggf. Aura oder perakut; Initialschrei möglich · Konvulsive Synkope: fehlende Prodromi (kardial) oder Übelkeit/Schweiß (vagal) · Pseudosynkope: starke Emotionen, Hyperventilation, oft vor Publikum.',
      '• **Dauer & Motorik:** Krampfanfall: 1–3 min (Status > 5 min); synchron, rhythmisch · Konvulsive Synkope: < 15–30 s (< 1 min); asynchron, regellos · Pseudosynkope: prolongiert (> 10–30 min), fluktuierend; Beckenheben.',
      '• **Hautfarbe & Augen:** Krampfanfall: Zyanose, Schaum; Augen offen, Bulbusdeviation · Konvulsive Synkope: blass/grau/aschfahl; Augen geschlossen oder starr · Pseudosynkope: normale Hautfarbe; Augen zugekniffen (Widerstand!).',
      '• **Zungenbiss & Urin:** Krampfanfall: oft lateraler Zungenrandbiss, Urinabgang häufig · Konvulsive Synkope: kein lateraler Biss (max. Zungenspitze bei Sturz), selten Urin · Pseudosynkope: selten (max. Lippe/Zungenspitze), extrem selten Urin.',
      '• **Re-Orientierung:** Krampfanfall: langsam (> 5–15 min), postiktale Somnolenz/Verwirrtheit · Konvulsive Synkope: sofort (< 1–2 min), klare Erinnerung an Bodenlage · Pseudosynkope: rasches situatives Aufklaren, oft Weinen.'
    ] },
    { h: 'Block 2 · 5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '• **Basismaßnahmen & Elektrotherapie:** Sofortige Flachlagerung bei Schock/Bewusstlosigkeit (Oberkörper 30° nur bei Lungenödem/stabilem ACS), absolute Ruhe (nicht laufen lassen!), Wärmeerhalt. Sauerstoff (SAA S. 68): Keine Routinegabe bei SpO₂ ≥ 90 %; bei Hypoxie/Schock/LAE Ziel-SpO₂ 94–98 % (ACS: 94–96 %; COPD: 88–92 %) [SAA Sauerstoff: Ziel 92–96 %; BPR LAE: bedarfsgerecht]. Reanimationsbereitschaft herstellen (Defi-Pads kleben). Bei instabiler Tachykardie + Bewusstlosigkeit: synchronisierte Kardioversion (150 J biphasisch, SYNC-Taste prüfen!). Bei Atropin-/Epinephrin-refraktärer instabiler Bradykardie: externes Pacing (Demand, 70/min, Start 25 mA +10 mA bis elektr. + mechan. Capture [Puls tasten!], +15 mA Sicherheitsmarge).',
      '(Im PDF: Tabelle Wirkstoff / Maßnahme (SAA 2025) · Indikation · Absolute KI (NotSan) · Dosierung & Applikation · UAW / Fallstricke.)',
      '• **Atropin (SAA S. 45):** Instabile Bradykardie (HR < 60 + Instabilität) · KI: Überempfindlichkeit, Engwinkelglaukom; < 18 J. · 0,5 mg i.v. Bolus; Rep. alle 3–5 min bis max. 3 mg; bei Unwirksamkeit → Epinephrin [SAA: Repetition nur bei nachweisbarer, nicht ausreichender Wirkung] · UAW: Tachykardie, paradoxe Bradykardie (< 0,5 mg), wirkungslos bei distalem AV-Block III°!',
      '• **Epinephrin (SAA S. 49):** Atropin-refraktäre instabile Bradykardie; CPR · KI: Entfällt bei vitaler Bedrohung · Bradykardie: 1 mg/100 ml NaCl (10 µg/ml), 0,5 ml (5 µg)/min i.v. bis HF > 50/min (CPR: 1 mg) · UAW: Tachyarrhythmien, myokardiale Ischämie, Hypertonie.',
      '• **Amiodaron (SAA S. 44):** CPR (VF/pVT nach 3. Schock); Tachykardie nur durch NA! · KI: Jodallergie (entfällt bei CPR); < 3 J. · CPR: 300 mg i.v./i.o. nach 3. Schock (150 mg nach 5.); NotSan bereitet 300 mg in G5% für NA vor · UAW: Hypotonie, Bradykardie, QT-Verlängerung (Torsades).',
      '• **ASS + Heparin (SAA S. 43/56):** ACS (ASS + Heparin); LAE (nur Heparin bei Wells ≥ 5 & sPESI ≥ 1) · KI: Akutes Aortensyndrom / Blutung / Schlaganfall! · ASS: 250 mg i.v.; Heparin: 5.000 I.E. i.v. Einmalbolus · UAW: Tödliche Blutung bei unerkannter Aortendissektion / SAB!',
      '• **Urapidil (SAA S. 70):** Hypertensiver Notfall; Aortensyndrom (RRsyst > 140) · KI: Aortenisthmusstenose, Schwangerschaft, < 12 J.; Aortenstenose (Nutzen-Risiko)! · 5 mg langsam i.v., Rep. nach 5 min, max. 25 mg (Aorta Ziel: 100–120 mmHg) · UAW: Starker RR-Abfall (bei Aortenstenose/HOCM kritisch!).',
      '**Re-Evaluation:** Kontinuierliches EKG-, SpO₂- und Pulsoxymetrie-Monitoring; NIBP alle 3–5 min (nach Urapidil/Atropin); beim externen Pacing zwingend manuelle Pulskontrolle (elektrisches Capture ≠ mechanischer Auswurf / PEA-Gefahr!).'
    ] },
    { h: 'Block 2 · 6. Behandlungsablauf als Flussdiagramm (High-Risk-Synkope)', t: [
      '(Im PDF: Flussdiagramm mit vier Ursachen-Spalten.) Die Schritte:',
      '• **HIGH-RISK TLOC / SYNKOPE** (CHESS ≥ 1 | fehlende Prodromi | Belastung/Liegen) → <c>ABCDE + Basismonitoring: 12-Kanal-EKG, RR beidseitig, BZ, SpO₂, NA-Ruf; Defibrillationsbereitschaft & i.v.-Zugang; Reanimationsbereitschaft (plötzl. Herztod!) → Klinische & EKG-Weiche: Welche Ursache liegt vor?',
      '• **1. Rhythmogen (MAS):** AV-Block ≥ IIb / VT / SVT, Pausen > 3 s, Long-QT → Bradykardie: Atropin 0,5 mg i.v. (max. 3 mg) [BPR: bei Asystoliegefahr kein Atropin] → Epinephrin → ext. Pacer (Demand 70); Tachykardie: SYNC 150 J → Anschluss-BPR Instab. Brady-/Tachykardie (S. 137/139).',
      '• **2. Ischämisch / embolisch:** ACS (STEMI/NSTE-ACS) oder LAE (Wells + sPESI) → ACS: ASS 250 mg + Heparin 5.000 I.E. (NACH Aorten-Ausschluss!); LAE: 10–15 l O₂ [BPR LAE: O₂ bedarfsgerecht, Ziel nach SAA 92–96 %]; Heparin nur bei Wells ≥ 5 UND sPESI ≥ 1 → Anschluss-BPR ACS (PCI) / BPR LAE (S. 116/149).',
      '• **3. Mechanisch / Aorta:** Aortenstenose / HOCM, Tamponade / Aortensyndrom → Klappenstenose / HOCM: GTN & Urapidil KI! (Vorlast!); Aortensyndrom: ASS/Hep. KI!, Urapidil Ziel-RR 100–120 → Anschluss-BPR Akutes Aortensyndrom / Schock (S. 114/106).',
      '• **4. Zerebrovaskulär / Mimics:** Subclavian-Steal / SAB, Krampfanfall / Pseudosynkope → BE-FAST + BZ (< 60 mg/dl?); Krampf > 5 min: Midazolam; Pseudosynkope: erst High-Risk sicher ausschließen! → Anschluss-BPR Krampfanfall / Schlaganfall (S. 145/155).',
      '• **Transport & Übergabe (ISBAR / SINNHAFT):** lückenloses Monitoring + Defi-Bereitschaft. Zielklinik: CPU / HKL (ACS), Kardiologie/Intensiv (Rhythmus), Schockraum/CT (LAE/Aorta), Stroke Unit (ZNS).'
    ] },
    { h: 'Block 2 · 7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Besondere Patientengruppen:** Geriatrie/Diabetiker/Frauen: Stumme Myokardinfarkte (ACS) äußern sich oft primär durch Synkope, Dyspnoe oder Übelkeit ohne Thoraxschmerz! Betablocker maskieren eine Schock-Tachykardie. Kinder/Jugendliche: Synkope unter sportlicher Belastung ist hochverdächtig auf angeborene Vitien, HOCM, Long-QT oder WPW-Syndrom (NA!). Schwangere: Ab 20. SSW Vena-cava-Kompressionssyndrom (15–30° Linksseitenlage), erhöhtes LAE-Risiko (Hyperkoagulabilität).',
      '• NA-Nachforderung & § 2a NotSanG: Jede High-Risk-/kardiale Synkope (CHESS ≥ 1, EKG-Anomalie, V. a. ACS/LAE/Aorta/SAB) begründet eine zwingende Notarztindikation. Eigenverantwortlich bis NA-Eintreffen: 12-Kanal-EKG, i.v.-Zugang, O₂ nach Zielkorridor, Atropin/Epinephrin/externes Pacing bei instabiler Bradykardie, Kardioversion bei bewusstloser instabiler Tachykardie, ASS/Heparin bei gesichertem ACS nach Ausschluss Aortensyndrom.',
      '**RED FLAGS & PRÜFUNGSHINWEISE:** (1) Vermeintlich „unauffälliger“ wacher Patient: Auch bei GCS 15 und normwertigen Vitalwerten kann ein Adams-Stokes-Anfall oder eine 15%-Synkope vorliegen – immer 12-Kanal-EKG und Klinikabklärung! (2) ASS/Heparin-Falle: Hinter einer Synkope mit inferiorem STEMI (II, III, aVF) kann eine Typ-A-Aortendissektion stecken -> immer RR beidseits messen! (3) GTN/Urapidil bei Aortenstenose/HOCM: Vorlastsenkung führt zum irreversiblen HZV-Kollaps! (4) Niemals vorschnell „Pseudosynkope“ diagnostizieren, bevor High-Risk ausgeschlossen ist.'
    ] },
    { h: 'Block 2 · 8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '• **Einsatztaktik & Zielklinik:** Bei High-Risk-Synkope rascher Transport unter lückenlosem Monitoring und Defibrillationsbereitschaft (Load-and-Go bei LAE, Aortensyndrom, instabilem ACS/Schock). Zielklinik nach Ursache: PCI-Zentrum / Chest Pain Unit (ACS), Kardiologie mit Schrittmacher-/Intensivbereitschaft (Rhythmogen/MAS), Maximalversorger mit CT-Angio/Herzchirurgie (LAE, Aortensyndrom), Stroke Unit (zerebrovaskulär).',
      '**Muster-Übergabe (ISBAR – Kardiale Synkope / Adams-Stokes-Anfall)**',
      '**I:** NotSan Müller, RTW 1/83-1, Übergabe Herr T., 76 Jahre.',
      '**S:** Rezidivierende kardiale Synkopen (Adams-Stokes-Anfälle) bei intermittierendem AV-Block III° mit kardiogenem Schock.',
      '**B:** KHK, Z. n. Stent, Bisoprolol; vor 15 min schlagartiger Kollaps im Sitzen ohne Prodromi mit 20 s Zucken und sofortigem Erwachen.',
      '**A:** Initial HF 30/min, RR 70/45 mmHg, GCS 11. Atropin wegen Asystoliegefahr übersprungen (BPR); unter Epinephrin fraktioniert und ext. Pacing (Demand 70/min, 65 mA) Puls tastbar, RR 105/70 mmHg, GCS 14.',
      '**R:** Direkte Übernahme in den kardiologischen Schockraum / Intensivstation zur Anlage eines passageren/permanenten Schrittmachers.'
    ] },
    { h: 'Block 2 · Verwendete Quellen', t: [
      '1. SAA/BPR 2025 (6-Länder-Arbeitsgruppe der ÄLRD, Stand: 30.04.2025): BPR Kurzzeitige Bewusstlosigkeit (S. 100–101), BPR Basismaßnahmen & <c>ABCDE (S. 73–76), BPR Nichttraumatischer Brustschmerz (S. 102–103), BPR Akutes Aortensyndrom (S. 114–115), BPR ACS (S. 116–117), BPR Instabile Bradykardie (S. 137–138), BPR Instabile Tachykardie (S. 139–140), BPR Krampfanfall Erwachsene (S. 145–146), BPR LAE (S. 149–150), BPR Schlaganfall (S. 155), BPR Übergabe SINNHAFT (S. 83); SAA Kardioversion (S. 34), SAA Externe Schrittmacheranlage (S. 35), SAA ASS (S. 43), SAA Amiodaron (S. 44), SAA Atropin (S. 45), SAA Epinephrin (S. 49), SAA Heparin (S. 56), SAA Sauerstoff (S. 68), SAA Urapidil (S. 70), SAA VEL (S. 71).',
      '2. Notfallsanitäter – Retten (Thieme, Kap. 6): Kap. 26 Synkope (S. 702–710), Kap. 24.9 Herzrhythmusstörungen.',
      '3. Notfallsanitäter Heute (Elsevier, Kap. G & H): Kap. 27.2.8 Synkope (S. 665–666), Kap. 27.2.9 Adams-Stokes-Anfall.',
      '4. Prüfungswissen Notfallsanitäter (Elsevier): Kap. 3.1.5 Synkope (S. 61–64).',
      '5. Buch der Weisen & 00_Gesamt_Krankheitsbilder: Kollisionsregeln ACS vs. Aortendissektion, Konvulsive Synkope vs. Grand-Mal.'
    ] }
  ],
  faelle_kurz: {
    c1: 'Herr K., 72 J., Freiluftveranstaltung bei 29 °C: nach langem Stehen **Schwarzwerden vor Augen**, dann ~15 s am Boden mit kurzem unregelmäßigem Armzucken, **sofort wieder klar**; Schürfwunde Stirn. Ramipril, **Furosemid, Bisoprolol**; leichte Herzinsuffizienz (NYHA II); seit gestern Durchfall, kaum getrunken. AF 18, SpO₂ 95 %, blass-kaltschweißig, Rekap 2,5 s, HF 58 leicht arrhythmisch, **RR 86/54**, BZ 94, GCS 15. **Nach 6 min:** Schwindel, **AV-Block II° Mobitz, HF 36**, RR 72/45.',
    e1: 'Herr K., 66 J., Kfz-Mechaniker: sackte **im Sitzen ohne Vorwarnung** zusammen, ~20 s unregelmäßiges Armzucken, aschfahl, kein Zungenbiss, kein Urin; jetzt wach, GCS 15, erinnert sich an die Bodenlage. Leichter Brustdruck (NRS 4), KHK (Z. n. NSTEMI), Metoprolol, ASS. AF 22, SpO₂ 91 %, Puls arrhythmisch ~48, RR 105/65 re / 100/60 li, blass-kaltschweißig. EKG: **AV-Block II° Mobitz (2:1)** + **ST-Hebungen V2–V4 (0,25 mV)**. **Twist:** Herzrasen, GCS 3, **monomorphe VT 190/min**, Karotispuls schwach tastbar.'
  },
  karten: [
    { n: 'b1', typ: 'Theorie', q: 'Grenze TLOC und Synkope nach BPR Kurzzeitige Bewusstlosigkeit ab und erkläre den paradoxen Mechanismus der vasovagalen Reflexsynkope nach langem Stehen.',
      a: ['**TLOC:** Sammelbegriff für jeden schlagartigen, kurzen Bewusstseinsverlust (< 20 s) mit Tonusverlust und rascher Erholung (auch Krampf, Hypoglykämie, SHT, psychogen).',
        '**Synkope:** nur **kardiovaskuläre** Ursache (globale zerebrale Minderperfusion).',
        'Langes Stehen → venöses Pooling → Vorlast, SV, RR ↓ → Sympathikus ↑.',
        'Überschießende Kontraktion des leeren Ventrikels reizt **Mechanorezeptoren** → paradoxer **Vagusreiz** → Vasodilatation + Bradykardie → Synkope; Horizontallage → rasches Erwachen.'],
      lang: [
        '1. Abgrenzung (BPR Kurzzeitige Bewusstlosigkeit, SAA/BPR 2025, S. 100–101): Ein TLOC (Transient Loss of Consciousness) ist der übergeordnete Sammelbegriff für jeden spontanen, schlagartigen und vorübergehenden Bewusstseinsverlust von kurzer Dauer (i. d. R. < 20 s) mit Muskeltonusverlust (Sturz/Zusammensacken) und rascher, vollständiger Erholung (Ursachen z. B. auch Krampfanfall, psychogener Anfall, Hypoglykämie, SHT). Der Begriff Synkope ist gemäß SAA/BPR 2025 ausschließlich kardiovaskulären Ursachen (vorübergehende globale zerebrale Minderperfusion) vorbehalten.',
        '2. Pathophysiologie der vasovagalen Reflexsynkope (Notfallsanitäter Heute / Retten): Durch langes Stehen (oder Hitze/Schmerz) versackt Blut schwerkraftbedingt in den Beinvenen (venöses Pooling). Die kardiale Vorlast (Preload), das Schlagvolumen und der Blutdruck sinken. Barorezeptoren lösen zunächst eine kompensatorische Sympathikusaktivierung aus (Steigerung von HF, Kontraktilität und Gefäßwiderstand). Die übersteigerte Kontraktion des schlecht gefüllten linken Ventrikels reizt jedoch kardiale Mechanorezeptoren, die paradoxerweise eine überschießende Aktivierung des N. vagus (Parasympathikus) triggern. Dies bewirkt eine periphere Vasodilatation sowie eine Bradykardie mit weiterem Blutdruckabfall und zerebraler Minderperfusion. Durch den Sturz in die Horizontale strömt Blut zurück zum Herzen, sodass der Patient rasch erwacht.'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Nenne die PPP-Kriterien (Low-Risk) und die fünf CHESS-Kriterien (High-Risk) mit Blutdruck-Grenzwert – wie viele CHESS-Kriterien reichen für High-Risk?',
      a: ['**PPP:** Prodromi + Posture (im Stehen) + Provokation (Schmerz, Hitze, langes Stehen, Blut) bei unauffälligem 12-Kanal-EKG.',
        '**CHESS:** Congestive heart failure, Hämatokrit / Hb ↓, EKG-Anomalie, Shortness of breath, **Systolischer RR < 90 mmHg**.',
        '**Schon 1 Kriterium** (oder fehlende Prodromi / Synkope im Liegen, Sitzen, unter Belastung) = High-Risk mit Notarzt.'],
      lang: [
        '**Low-Risk-Kriterien (PPP-Schema):** Prodromi vorhanden (Schwarzwerden vor Augen, Ohrensausen, Schwindel, Übelkeit, Blässe, Kaltschweißigkeit) + Posture (Auftreten im Stehen) + Provokation (eindeutiger Auslöser wie Schmerz, Hitze, langes Stehen, Anblick von Blut) bei unauffälligem 12-Kanal-EKG.',
        '**High-Risk-Kriterien (CHESS-Schema):** Congestive heart failure (Herzerkrankung in der Vorgeschichte), Hämatokrit/Hb erniedrigt, EKG-Anomalie (z. B. Arrhythmien, AV-Block, ST-Veränderungen, QT-Verlängerung), Shortness of breath (Dyspnoe vor/nach Synkope), Systolischer Blutdruck < 90 mmHg.',
        '**Prüfer-Fallstrick:** Es müssen nicht alle CHESS-Kriterien erfüllt sein! Bereits ein einziges positives CHESS-Kriterium (oder fehlende Prodromi bzw. Synkope im Liegen/Sitzen/bei Belastung) stuft die Synkope als High-Risk ein und begründet den Verdacht auf eine potenziell lebensbedrohliche (v. a. kardiale) Ursache mit Notarzt-Indikation.'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Konvulsive Synkope vs. Krampfanfall nach BPR Kurzzeitige Bewusstlosigkeit: Wie unterscheiden sich Prodromi, Initialschrei, Krampfen, Hautfarbe, Zungenbiss, Urin / Reorientierung – und ab welchem BZ liegt eine Hypoglykämie vor?',
      a: ['**Prodromi:** Übelkeit, Schweiß, Schwarzwerden vs. ggf. Aura. **Initialschrei:** nie vs. manchmal.',
        '**Krampfen:** asynchron, **< 1 min** vs. synchron tonisch-klonisch. **Hautfarbe:** blass / grau vs. zyanotisch.',
        '**Zungenbiss:** nein (allenfalls Kinn) vs. manchmal, seitlich. **Urin / Reorientierung:** selten, **sofort** vs. manchmal, **langsam > 5 min**.',
        'Hypoglykämie: **BZ < 60 mg/dl** (3,3 mmol/l) – bei jedem TLOC messen.'],
      lang: [
        '**Gemäß BPR Kurzzeitige Bewusstlosigkeit (SAA/BPR 2025, S. 100) erfolgt die Abgrenzung über sechs Merkmale:**',
        '• **Prodromi:** Synkope = Übelkeit, Schweißausbruch, „Schwarzwerden vor Augen“ | Krampfanfall = u. U. Aura.',
        '• **Initialschrei:** Synkope = nie | Krampfanfall = manchmal.',
        '• **Krampfen:** Synkope = asynchron, < 1 Minute | Krampfanfall = synchron (tonisch-klonisch).',
        '• **Hautfarbe:** Synkope = blass oder grau | Krampfanfall = u. U. zyanotisch.',
        '• **Zungenbiss:** Synkope = nein (allenfalls bei Sturz auf das Kinn) | Krampfanfall = manchmal, meist seitlich.',
        '• **Urinabgang & Re-Orientierung:** Synkope = selten Urinabgang, Re-Orientierung sofort | Krampfanfall = manchmal Urinabgang, Re-Orientierung langsam (> 5 Minuten, postiktal). Hypoglykämie-Grenzwert (BPR Hypoglykämie, S. 133): BZ < 60 mg/dl bzw. < 3,3 mmol/l (obligat bei jedem TLOC zu messen).'
      ] },
    { n: 'b4', typ: 'Theorie', q: 'Nenne für Sauerstoff, VEL, Atropin und Epinephrin (instabile Bradykardie) Indikation, Erwachsenendosis und Kontraindikationen nach SAA – und wann du von Atropin auf Epinephrin wechselst.',
      a: ['**O₂:** Hypoxie (SpO₂ < 90 %), Atemnot, Schock; 0,5–15 l/min, Ziel **92–96 %** (Hyperkapnierisiko 88–92 %).',
        '**VEL:** Volumenmangel, Dehydratation, Schock; > 12 J. **500–1.000 ml**; KI Hypervolämie (Dekompensation, Lungenödem), Oligo-/Anurie; Herzinsuffizienz = Abwägung.',
        '**Atropin:** **0,5 mg i.v.**, max. **3 mg**; KI Überempfindlichkeit, Engwinkelglaukom, < 18 J.',
        '**Epinephrin:** 1 mg / 100 ml (10 µg/ml), **5 µg/min** i.v. (Perfusor 30 ml/h).',
        'Wechsel: Atropin **wirkungslos** → keine weitere Gabe, sofort Epinephrin (ggf. Pacing). **Asystoliegefahr** (z. B. Mobitz, AV-Block III° mit breitem QRS) → **gar kein Atropin**, direkt Epinephrin.'],
      lang: [
        '• Sauerstoff (SAA S. 68): Indikation: Hypoxie (SpO₂ < 90 %), schwere Atemnot, Schock/kritisch krank.',
        '**Dosierung:** 0,5–15 l/min; Ziel-SpO₂ 92–96 % (bzw. 94–98 % je nach BPR; bei COPD/Hyperkapnierisiko 88–92 %). Keine Routinegabe bei SpO₂ ≥ 90 %! KI: Entfällt bei vitaler Hypoxie (Hyperoxie vermeiden).',
        '• Vollelektrolytlösung (VEL, SAA S. 71): Indikation: Volumenmangel, Dehydratation, Schock. Dosierung Erw. (> 12 J.): 500–1.000 ml i.v. (Repetition möglich). Absolute KI: Hypervolämie (kardiale Dekompensation, Lungenödem), Niereninsuffizienz mit Oligo-/Anurie (strenge Nutzen-Risiko-Abwägung bei Herzinsuffizienz).',
        '• Atropin (SAA S. 45): Indikation: Instabile Bradykardie. Dosierung: 0,5 mg i.v. Bolus; Repetition alle 3–5 min bis adäquaten HF-Anstieg (Maximaldosis 3 mg) [SAA: Repetition nur bei nachweisbarer, aber nicht ausreichender Wirkung; wirkungslos → Epinephrin]. Absolute KI: Überempfindlichkeit, Engwinkelglaukom, Alter < 18 Jahre.',
        '• Epinephrin (SAA S. 49): Indikation: Atropin-refraktäre instabile Bradykardie. Dosierung: 1 mg auf 100 ml NaCl 0,9 % (10 µg/ml); davon 0,5 ml (5 µg) jede Minute i.v. bis adäquatem HF-Anstieg (alternativ Perfusor 30 ml/h). Absolute KI: Entfällt bei vitaler Gefährdung.',
        '**Wechselregel:** Bleibt Atropin wirkungslos, erfolgt keine weitere Atropingabe, sondern der sofortige Wechsel auf Epinephrin (und ggf. externes Pacing). Bei Asystoliegefahr (z. B. AV-Block II° Mobitz, AV-Block III° mit breitem QRS) entfällt Atropin ganz (BPR S. 137).'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'Erkläre das Vena-cava-Kompressionssyndrom ab der 20. SSW mit Sofortmaßnahme und nenne die Synkopen-Risiken bei geriatrischen Patienten und beim Hängesyndrom.',
      a: ['Uterus drückt in Rückenlage die V. cava inferior ab → Rückstrom / HZV **−30–50 %** → mütterliche Synkope, fetale Bradykardie → **15–30° Linksseitenlage** (oder Uterus manuell verschieben).',
        '**Geriatrie:** stummer Infarkt als Synkope; **Betablocker** verhindern Kompensations-Tachykardie; Diuretika / Antihypertensiva verstärken Orthostase; Antikoagulation → ICB nach Sturz.',
        '**Hängesyndrom:** Pooling in hängenden Beinen, der rettende Sturz in die Horizontale bleibt aus → anhaltende Hirnminderperfusion → sofort in die Horizontale retten.'],
      lang: [
        '• **Schwangere (Vena-cava-Kompressionssyndrom):** Ab der 20. SSW komprimiert der gravide Uterus in Rückenlage die V. cava inferior vor der LWS. Der venöse Rückstrom und das HZV brechen um 30–50 % (bis 80 %) ein; die Plazentaperfusion (rein druckpassiv ohne Autoregulation) fällt ab -> fetale Bradykardie (< 100/min) und mütterliche Synkope. Kausaltherapie: Sofortige 15–30°-Linksseitenlage (oder manueller Uterus-Shift).',
        '• **Geriatrie:** Atypische/stumme Verläufe (z. B. stummer Myokardinfarkt als Synkope); Betablocker verhindern die kompensatorische Tachykardie bei Hypovolämie/Schock; Diuretika/Antihypertensiva verstärken orthostatische Blutdruckabfälle; Antikoagulanzien erhöhen das Risiko intrakranieller Blutungen nach Sturz massiv.',
        '• **Hängesyndrom:** Venöses Pooling in den herabhängenden Beinen + neurokardiogener Reflex führen zur Synkope. Da der Patient im Gurt hängt, bleibt der rettende Sturz in die Horizontale aus -> anhaltende zerebrale Hypoperfusion mit Lebensgefahr (akute Rettung in die Horizontale!).'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Transportverweigerung nach vasovagaler Synkope: Welche Voraussetzungen müssen erfüllt sein, und warum ist ein Verzicht nach Bewusstlosigkeit mit Amnesie nicht anzuraten?',
      a: ['Kumulativ: **≥ 18 J.**, volle **Einwilligungsfähigkeit** (orientiert, GCS 15, keine Intoxikation / Demenz / Suizidalität), **verschärfte Aufklärung**, Zeuge, schriftliche Dokumentation, Hilfe sichergestellt (112 / 116117).',
        'Nach Bewusstlosigkeit / Amnesie / ABCDE-Problem ist ein Verzicht laut Checkliste **nicht anzuraten**: Einwilligungsfähigkeit fraglich, Ursache (kardial, Krampf, SHT) unklar → Transportempfehlung, ggf. Notarzt.'],
      lang: [
        '• Transportverweigerung (BPR Einwilligungsfähigkeit / Transportverweigerung, SAA/BPR 2025 S. 15–16): Voraussetzungen sind kumulativ: Alter ≥ 18 J., volle Einwilligungsfähigkeit (4-fach orientiert, GCS = 15, keine Intoxikation, kein Delir/Demenz, keine Suizidalität, volle Einsicht in Tragweite), vollständige/verschärfte Aufklärung über Risiken (inkl. erneute Synkope/Tod), Zeugenhinzuziehung, schriftliche Dokumentation auf Verweigerungsformular (Kopie beim Patienten) sowie Sicherstellung angemessener Hilfe (112/116117). Prüfer-Fallstrick: Nach Checkliste Versorgungs-/Beförderungsablehnung ist bei vorliegendem ABCDE-Problem, objektivierbarer schwerer Erkrankung oder Amnesie/Unsicherheit ein Verzicht nicht anzuraten.',
        '• § 2a NotSanG: Erlaubt eigenverantwortliche heilkundliche Maßnahmen (z. B. i.v.-Zugang, VEL, Atropin/Epinephrin bei instabiler Bradykardie), wenn in der Ausbildung erlernt/sicher beherrscht, akute Lebensgefahr oder wesentliche Folgeschäden drohen und kein Notarzt rechtzeitig vor Ort ist. Bei High-Risk-Kriterien bleibt die NA-Nachforderung zwingend.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Beurteile Herrn K. (72 J.) nach <c>ABCDE: Welche zwei kritischen Befunde stehen im Vordergrund, und worauf musst du wegen der Stirnwunde achten?',
      a: ['C führt: **RR 86/54** (Hypotonie) und **HF 58 arrhythmisch** bei blass-kaltschweißiger Haut, Rekap 2,5 s.',
        'B suffizient (AF 18, SpO₂ 95 %); D GCS 15, BZ 94 – aber 15 s TLOC.',
        'Stirnwunde = Sturz in Bewusstlosigkeit → **SHT und HWS-Verletzung** ausschließen (Bodycheck, Pupillen, pDMS).'],
      lang: [
        '**<c>:** Keine kritische Blutung (Stirnschürfwunde leicht blutend). A: Frei. B: AF 18/min, SpO₂ 95 % unter Raumluft (aktuell suffizient). C (führendes Problem): RR 86/54 mmHg (Hypotonie!), HF 58/min leicht arrhythmisch, blass-kaltschweißige Haut, Rekap-Zeit 2,5 s (> 2 s). D: Aktuell GCS 15, 4-fach orientiert, BZ 94 mg/dl (normoglykämisch), aber anamnestisch 15 s TLOC. E: Temp. 36,9 °C, Stirnwunde rechts (Sturzfolge!). Wichtig: Durch den Sturz bei Bewusstlosigkeit muss zwingend ein begleitendes SHT sowie eine HWS-Verletzung (Bodycheck, Pupillen, pDMS) abgeklärt bzw. ausgeschlossen werden.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche gezielten Fragen stellst du Herrn K. und seiner Frau, und was spricht gegen einen Krampfanfall?',
      a: ['Prodromi? (hier: ja, Schwarzwerden), Palpitationen / Brustschmerz / Luftnot vorher?, frühere Synkopen oder Herzerkrankung?, **Gerinnungshemmer** (Stirn-Sturz)?',
        'Gegen Krampfanfall: kurzes (~15 s), **asynchrones** Zucken, **blass**, **sofort reorientiert** ohne postiktale Phase → konvulsive Synkope.'],
      lang: [
        '**Gezielte Fragen nach SAMPLER/OPQRST:** (1) Waren vor dem Sturz typische Prodromi vorhanden (Schwarzwerden vor Augen, Schwindel – hier: ja)? (2) Gab es präsynkopale Palpitationen, Brustschmerz oder Luftnot? (3) Sind frühere Synkopen oder Herzerkrankungen bekannt? (4) Nehmen Sie gerinnungsaktive Medikamente (DOAK/ASS/VKA) ein (wichtig wegen Stirn-Sturz!)? Abgrenzung zum Krampfanfall (BPR S. 100): Das kurze (~15 s), unregelmäßige (asynchrone) Zucken der Arme bei blasser Hautfarbe und sofortiger vollständiger Re-Orientierung ohne postiktalen Dämmerzustand spricht eindeutig für eine konvulsive Synkope und gegen einen generalisierten Krampfanfall.'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Stratifiziere das Risiko bei Herrn K.: Was spricht für PPP, und welche CHESS-Kriterien sind schon initial erfüllt?',
      a: ['Scheinbar PPP: Prodromi, im Stehen, Provokation (Hitze, langes Stehen, Exsikkose).',
        'CHESS: **Herzinsuffizienz** (NYHA II) + **RRsys < 90** (86 mmHg), evtl. EKG-Anomalie (arrhythmischer Puls).',
        '→ **High-Risk-Synkope** mit Notarzt-Indikation.'],
      lang: [
        '**Für Low-Risk (PPP) sprechen scheinbar:** Vorhandene Prodromi (Schwarzwerden/Schwindel), Auftreten im Stehen (Posture) und Provokation (Hitze + langes Stehen + Exsikkose).',
        '**Aber:** Es liegen bereits initial zwei (potenziell drei) CHESS-Kriterien vor:',
        '1. Congestive heart failure: bekannte leichte Herzinsuffizienz (NYHA II).',
        '2. Systolischer Blutdruck < 90 mmHg (aktuell 86/54 mmHg).',
        '3. Ggf. EKG-Anomalie (leicht arrhythmischer Puls -> 12-Kanal-EKG zwingend!).',
        '**Konsequenz:** Herr K. ist zwingend als High-Risk-Synkope einzustufen (NA-Indikation!).'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Wie lautet deine Arbeitsdiagnose bei Herrn K., und welche „15 %-Synkopen“ behältst du im Blick?',
      a: ['High-Risk-Synkope, multifaktoriell: **Orthostase / Exsikkose** unter Diuretikum + ACE-Hemmer bei Hitze, DD **rhythmogen** unter Betablocker; leichtes Sturztrauma.',
        '15 %-Synkopen: **ACS / rhythmogen**, **LAE**, **Aortensyndrom**, **ICB / SAB** (Sturz), **GI-/intraabdominelle Blutung**.'],
      lang: [
        '**Initiale Arbeitsdiagnose:** High-Risk-Synkope bei V. a. multifaktorielle Genese (orthostatische Hypotonie/Exsikkose unter Diuretikum + ACE-Hemmer bei Hitze, DD kardiale/rhythmogene Synkope unter Betablocker) mit leichtem Sturztrauma (Stirnschürfwunde, Ausschluss SHT).',
        '**Wichtige Differentialdiagnosen („15%-Synkopen“):** (1) Rhythmogene Synkope / ACS (stummer Infarkt im Alter!), (2) Lungenarterienembolie (LAE), (3) Akutes Aortensyndrom, (4) Intrakranielle Blutung/SAB (insbes. bei Sturz auf den Kopf), (5) Gastrointestinale/intraabdominelle Blutung.'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Welche Basismaßnahmen ergreifst du bei Herrn K., und bekommt er bei SpO₂ 95 % Sauerstoff?',
      a: ['**Flach lagern** (Beine leicht hoch, solange keine Dyspnoe), aus der Sonne in den RTW.',
        'Monitoring (12-Kanal-EKG sofort, NIBP alle 3–5 min), Defi-Bereitschaft, Stirnwunde steril abdecken, Wärmeerhalt.',
        '**Kein O₂** bei SpO₂ 95 % ohne Dyspnoe; erst bei < 90 %, Dyspnoe oder Schock titriert auf **92–96 %**.'],
      lang: [
        '• **Lagerung:** Sofortige Flachlagerung (ggf. leichte Beinhochlagerung bei Hypotonie, solange keine Dyspnoe/Lungenödem besteht) und Transfer aus der prallen Sonne in den gekühlten RTW.',
        '• **Monitoring & Wundversorgung:** Kontinuierliches Monitoring (12-Kanal-EKG sofort, NIBP alle 3–5 min, SpO₂), Defibrillationsbereitschaft, sterile Wundabdeckung der Stirnschürfwunde, Wärmeerhalt/Schutz vor Auskühlung im RTW.',
        '• Sauerstoff (SAA S. 68): Bei SpO₂ 95 % und fehlender Dyspnoe ist initial keine Routine-O₂-Gabe indiziert (erst bei SpO₂ < 90 %, Dyspnoe oder Schock/Instabilität titriert auf Ziel-SpO₂ 92–96 %).'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'Welche Infusionstherapie prüfst du bei Herrn K. (RR 86/54, Exsikkose), und was beachtest du wegen seiner Herzinsuffizienz?',
      a: ['i.v.-Zugang und **VEL** bei klarer Exsikkose und Hypotonie (SAA VEL).',
        'Herzinsuffizienz = **Nutzen-Risiko-Abwägung**: Lunge auskultieren, **fraktioniert 250–500 ml** unter RR- und Auskultationskontrolle statt 1.000 ml am Stück.',
        'Lungenödem / Hypervolämie wäre eine KI.'],
      lang: [
        '**Maßnahme:** Anlage eines sicheren periphervenösen Zugangs (SAA i.v.-Zugang, S. 21) und vorsichtige Volumengabe mit balancierter Vollelektrolytlösung (VEL, SAA S. 71) bei klarer Exsikkose-Anamnese (Diarrhö, Hitze, kaum getrunken) und RR 86/54 mmHg.',
        '**Nutzen-Risiko-Abwägung:** Da eine bekannte leichte Herzinsuffizienz (NYHA II) vorliegt, besteht bei rascher Volumengabe das Risiko einer kardialen Dekompensation / eines Lungenödems (absolute KI bei manifester Hypervolämie/Lungenödem). Daher: Auskultation der Lunge (frei?) und fraktionierte/vorsichtige Gabe (z. B. 250–500 ml VEL unter engmaschiger Lungenauskultation und RR-Kontrolle), statt unkontrolliert 1.000 ml einlaufen zu lassen.'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Herr K. entwickelt einen AV-Block II° Mobitz mit HF 36 und RR 72/45. Wie gehst du nach BPR Instabile Bradykardie vor?',
      a: ['O₂ bedarfsgerecht, **Defi-/Pacer-Pads** kleben.',
        'Mobitz = **Asystoliegefahr** → **kein Atropin**, direkt Epinephrin.',
        '**Epinephrin** 1 mg / 100 ml, **5 µg/min** i.v. (oder 30 ml/h) bis adäquater HF-Anstieg.',
        'Versagen / Schock: **externes Pacing** (Demand ~70/min, mA bis Capture + Sicherheitszuschlag, Puls tasten; Analgosedierung durch NA).'],
      lang: [
        'Mit HF 36/min, RR 72/45 mmHg und erneuter Präsynkope/Schwindel liegen eindeutige Instabilitätszeichen vor -> sofortiger Einstieg in den BPR Instabile Bradykardie (SAA/BPR 2025, S. 137–138):',
        '1. Basismaßnahmen & O₂: Bedarfsgerechte O₂-Gabe bei Schock/Instabilität, Defi-/Pacer-Pads kleben (a.p. oder a.l. für sofortige Pacing-/CPR-Bereitschaft).',
        '2. Kein Atropin: Der AV-Block II° Typ Mobitz bedeutet Asystoliegefahr. Der BPR führt dann ohne Atropin direkt zu Epinephrin. Prüfer-Fallstrick: Atropin wirkt beim infranodalen Block häufig nicht oder kann die Überleitung verschlechtern. [Korrektur der App: Die Kompendium-Lösung gab hier zuerst 0,5 mg Atropin – das ist nur der Weg ohne Asystoliegefahr.]',
        '3. Epinephrin (SAA S. 49): 1 mg auf 100 ml NaCl 0,9 % (10 µg/ml); davon 0,5 ml (5 µg) jede Minute i.v. (oder Perfusor 30 ml/h) titrieren bis HF > 50/min bzw. adäquatem Anstieg.',
        '4. Externes Schrittmacher-Pacing (SAA S. 35): Bei Versagen der Pharmakotherapie und Bewusstlosigkeit/Schock (Demand-Modus, Frequenz ca. 70/min, Stromstärke steigern bis elektr./mech. Capture + Sicherheitszuschlag; bei wachem Patienten Analgosedierung über NA).'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Wie oft und woran re-evaluierst du Herrn K. nach Therapiebeginn, und woran erkennst du Stabilisierung?',
      a: ['Alle **2–5 min** bzw. kontinuierlich: GCS, HF / Rhythmus, NIBP, Rekap, SpO₂, AF, **Lunge** (Stauung unter VEL).',
        'Erfolg: Schwindel weg, **HF > 50** / keine Pausen, **RRsys > 90–100**, Radialispuls tastbar, Rekap < 2 s.'],
      lang: [
        '**Kontrollintervall:** Engmaschig alle 2–5 Minuten bzw. kontinuierlich am Monitor.',
        '**Zu prüfende Parameter:** Bewusstsein (WASB/GCS), Herzfrequenz und Rhythmus im EKG (12-Kanal-EKG nach Stabilisierung), Blutdruck (NIBP), Rekapillarisierungszeit, SpO₂, Atemfrequenz und Lungenauskultation (Ausschluss Stauung unter VEL).',
        '**Erfolgskriterien:** Rückgang von Schwindel/Übelkeit, adäquater HF-Anstieg (> 50/min bzw. Aufhebung der Pausen), RR systolisch > 90–100 mmHg, tastbarer Radialispuls, Rekap-Zeit < 2 s.'
      ] },
    { n: 'c9', typ: 'Fallfrage', fall: 'c1', q: 'Wann forderst du bei Herrn K. den Notarzt nach, und stabilisierst du vor Ort oder transportierst du zügig?',
      a: ['NA **schon initial** (2 CHESS-Kriterien), spätestens beim Twist (instabile Bradykardie, Asystolierisiko).',
        'NEF 10 min, Klinik 12 min → im RTW sofort stabilisieren (Zugang, Epinephrin, Pads), dann NEF entgegen bzw. zügig mit NA-Begleitung.'],
      lang: [
        '**NA-Indikation:** Bereits initial wegen der zwei erfüllten CHESS-Kriterien (Herzerkrankung + RR < 90 mmHg) zwingend indiziert; spätestens beim Twist (instabile Bradykardie HF 36/min mit AV-Block II° Mobitz und RR 72/45 mmHg) besteht akute Lebensgefahr/Asystolierisiko.',
        '**Taktik:** Da das NEF ca. 10 min Anfahrt hat und die Zielklinik 12 min entfernt ist, wird im RTW umgehend stabilisiert (i.v.-Zugang, Epinephrin, Pacer-Pads) und dem NEF ggf. nach Rücksprache entgegengefahren bzw. nach Stabilisierung zügig unter NA-Begleitung transportiert.'
      ] },
    { n: 'c10', typ: 'Fallfrage', fall: 'c1', q: 'Welche Zielklinik wählst du für Herrn K., und wie lautet deine ISBAR-Übergabe?',
      a: ['Innere / Kardiologie / CPU mit **Schrittmachertherapie** und Überwachungs- / Intensivstation; bei anhaltender Instabilität Schockraum.',
        'ISBAR: High-Risk-Synkope bei Hitze / Exsikkose, Twist instabile Bradykardie bei Mobitz II; Hypertonie, Herzinsuffizienz, Ramipril / Furosemid / Bisoprolol, Stirnwunde; 250 ml VEL, Epinephrin (Atropin wegen Asystoliegefahr übersprungen) → HF 64, RR 105/65.'],
      lang: [
        '**Zielklinik:** Geeignete Klinik mit Innerer Medizin / Kardiologie / Chest Pain Unit (CPU) und Möglichkeit zur Schrittmachertherapie sowie Überwachungs-/Intensivstation (Schockraum-Voranmeldung bei anhaltender Instabilität).',
        '**Muster-Übergabe (ISBAR):**',
        '• **I (Identify):** „NotSan [Name], RTW [Funkrufname]. Ich übergebe Herrn K., 72 Jahre.“',
        '• **S (Situation):** „High-Risk-Synkope bei Hitze/Exsikkose mit Verlaufskomplikation: instabile Bradykardie bei AV-Block II° Typ Mobitz.“',
        '• **B (Background):** „Bekannte art. Hypertonie und leichte Herzinsuffizienz unter Ramipril, Furosemid und Bisoprolol; leichte Stirnschürfwunde nach Sturz, GCS durchgehend 15.“',
        '• **A (Assessment):** „Initial RR 86/54 mmHg, HF 58/min, BZ 94 mg/dl. Im Verlauf Abfall auf HF 36/min, RR 72/45 mmHg. Nach i.v.-Zugang, vorsichtig 250 ml VEL und titriertem Epinephrin i.v. (Atropin wegen Asystoliegefahr nach BPR übersprungen) aktuell stabil bei HF 64/min, RR 105/65 mmHg, SpO₂ 96 %.“',
        '• **R (Recommendation):** „Übernahme auf Überwachungsstation/Kardiologie zur Schrittmacherabklärung und Abklärung eines Sturz-SHT.“'
      ] },
    { n: 'd1', typ: 'Warum-Frage', q: 'Warum führen sowohl extreme Bradykardie als auch extreme Tachykardie zur kardialen Synkope, und was kennzeichnet einen Adams-Stokes-Anfall?',
      a: ['**HZV = SV × HF:** Bradykardie senkt das HZV direkt; Tachykardie verkürzt die **Diastole** → Füllung und Koronarperfusion (~80 % diastolisch) brechen ein.',
        '**Adams-Stokes (MAS):** transiente Asystolie oder Kammerflimmern, **keine Prodromi**, meist **20–40 s**, oft konvulsiv, ab ~30 s Atemstillstand; Erwachen mit Eigen- / Ersatzrhythmus.'],
      lang: [
        '**Lösung A1 (Pathophysiologie & Adams-Stokes-Anfall):** Nach HZV = SV × HF senkt eine extreme Bradykardie (z. B. AV-Block ≥ II° Mobitz, AV-Block III°) das Herzzeitvolumen direkt, da das Schlagvolumen (SV) den Frequenzabfall nicht mehr kompensieren kann. Der diastolische Koronarperfusionsdruck bricht ein (< 40–50 mmHg), die globale zerebrale Perfusion fällt ab. Bei einer extremen Tachykardie (VT, SVT) verkürzt sich elektrophysiologisch die Diastolendauer massiv: Da sowohl die ventrikuläre Füllung als auch ca. 80 % der Koronarperfusion in der Diastole stattfinden, sinkt das Schlagvolumen rapide ab und das HZV bricht ein.',
        '**Adams-Stokes-Anfall (MAS-Anfall):** Vorübergehender funktioneller Herzstillstand durch transiente Asystolie oder transientes Kammerflimmern. Charakteristika: (1) fehlende Prodromi, (2) Dauer i. d. R. 20–40 Sekunden, (3) häufig konvulsiver Verlauf (hypoxische Zuckungen), (4) ab ca. 30 s begleitender Atemstillstand. Mit Wiedereinsetzen eines Eigen- oder Ersatzrhythmus erwacht der Patient rasch.'
      ] },
    { n: 'd2', typ: 'Theorie', q: 'Woran erkennst du eine psychogene Pseudosynkope, und warum darfst du sie im Rettungsdienst nie vorschnell annehmen?',
      a: ['Bewusstseinsverlust **ohne zerebrale Minderperfusion**: oft lang, fluktuierend, **zugekniffene Augen** mit Widerstand, emotional getriggert, normale Vitalwerte.',
        'Erst nach sicherem Ausschluss einer **High-Risk-Synkope** (12-Kanal-EKG, CHESS) – sonst wird eine lebensbedrohliche Ursache übersehen.'],
      lang: [
        '• **Pseudosynkope:** Bewusstseinsverlust ohne zerebrale Minderperfusion (oft lang andauernd, zugekniffene Augen mit Widerstand beim Öffnen, emotional getriggert). Prüfer-Fallstrick: Eine Pseudosynkope darf erst nach sicherem Ausschluss einer High-Risk-Synkope (12-Kanal-EKG, CHESS-Kriterien) angenommen werden.'
      ] },
    { n: 'd3', typ: 'Theorie', q: 'Erkläre das Subclavian-Steal-Syndrom und nenne die fünf lebensbedrohlichen Ursachen, die sich in ca. 15 % der Fälle zuerst als Synkope zeigen (je eine aus Lunge, Herz, Aorta, Gehirn und Bauch).',
      a: ['Stenose der **A. subclavia vor dem Abgang der A. vertebralis**: Armarbeit (über Kopf) → Strömungsumkehr in der A. vertebralis → Hirnstamm-Minderperfusion → Schwindel / Synkope.',
        '15 %-Synkopen: **LAE**, **ACS**, **Aortendissektion**, **SAB**, **intraabdominelle / GI-Blutung**.'],
      lang: [
        '**Lösung A3 (Subclavian-Steal-Syndrom & 15%-Synkopen):** Subclavian-Steal-Syndrom: Bei einer Stenose der A. subclavia proximal des Abgangs der A. vertebralis führt körperliche Belastung des betroffenen Arms (typisch: Überkopfarbeit) zu einem erhöhten Blutbedarf der Armmuskulatur. Über Kollateralen kehrt sich die Flussrichtung in der A. vertebralis um („Anzapfen“ von Hirnblut in den Arm), was zur akuten Hirnstamm-Minderperfusion mit Schwindel oder Synkope führt.',
        '**Die fünf „15%-Synkopen“:** Lungenarterienembolie (LAE), akuter Myokardinfarkt (ACS), Aortendissektion, Subarachnoidalblutung (SAB) sowie intraabdominelle bzw. gastrointestinale (GI-)Blutungen äußern sich in ca. 15 % der Fälle initial mit einer Synkope.'
      ] },
    { n: 'd4', typ: 'Fallfrage', q: '69 J., Synkope, atemabhängiger Thoraxschmerz, SpO₂ 92 %, Wade +3 cm, HF 105, RR 118/72, keine Vorerkrankungen, LAE am wahrscheinlichsten: Wells (LAE), sPESI – Heparin durch NotSan?',
      a: ['**Wells:** TVT-Zeichen 3 + alternative Diagnose unwahrscheinlicher 3 + HF > 100 1,5 = **7,5** (≥ 5).',
        '**sPESI = 0:** Alter ≤ 80, kein Tumor, keine Herz-/Lungenerkrankung, RR ≥ 100, SpO₂ ≥ 90 %, **HF < 110**.',
        '**Kein Heparin** durch NotSan – SAA Heparin / BPR LAE fordern **Wells ≥ 5 UND sPESI ≥ 1**; O₂ bedarfsgerecht, NA, CT-Angio-Zentrum.'],
      lang: [
        '**Lösung A4 (LAE-Scores & Kollisionsregel SAA/BPR 2025):** 1. Wells-Score (LAE, Original Wells I nach BPR LAE 2025): Klinische Zeichen einer TVT (+3,0 P.) + Alternative Diagnose unwahrscheinlicher als LAE (+3,0 P.) + HF > 100/min bei 105/min (+1,5 P.) = 7,5 Punkte (≥ 5 Punkte = LAE wahrscheinlich; Kriterium 1 erfüllt).',
        '2. sPESI-Score (nach BPR LAE 2025): Alter 69 J. (0 P.), kein Tumor (0 P.), keine chron. Herz-/Lungenerkrankung (0 P.), RR 118 mmHg (0 P.), SpO₂ 92 % (0 P.), HF 105/min = 0 Punkte!',
        '**Prüfungs-Kollisionsregel:** Nach SAA/BPR 2025 verlangt der sPESI zwingend HF ≥ 110/min (nicht ≥ 100/min wie in manchen Sekundärquellen). Damit beträgt der sPESI = 0 Punkte.',
        '3. Entscheidung: NEIN, der NotSan darf Heparin nicht eigenverantwortlich verabreichen, da die SAA Heparin / BPR LAE 2025 kumulativ Wells ≥ 5 UND sPESI ≥ 1 vorschreibt. Maßnahme: O₂ bedarfsgerecht, Immobilisation, NA-Nachforderung und Transport in ein Zentrum mit CT-Angiographie.'
      ] },
    { n: 'd5', typ: 'Warum-Frage', q: 'Warum musst du bei der Kardioversion (SAA, 150 J) die SYNC-Taste aktivieren, und worin unterscheiden sich elektrisches Capture und mechanischer Auswurf beim externen Pacing?',
      a: ['SYNC löst den Schock **auf der R-Zacke** aus; unsynchronisiert droht ein Treffer in die vulnerable T-Welle (**R-auf-T**) → Kammerflimmern.',
        'Elektrisches Capture = Spike mit breitem QRS, beweist **keine** Kontraktion (PEA-Gefahr) → **Puls tasten**.',
        'Pacing: Demand 70/min, Start 25 mA, +10 mA bis Capture, dann **+15 mA**.'],
      lang: [
        'Lösung A5 (SYNC-Kardioversion & Elektrischer vs. Mechanischer Capture): SYNC-Taste bei Kardioversion (SAA Kardioversion, S. 34): Die synchrone Kardioversion (Erw. 150 J) triggert den Stromstoß exakt auf die R-Zacke. Erfolgt die Schockabgabe unsynchronisiert bei einer Tachykardie mit erhaltenem Puls, trifft der Stromstoß mit hoher Wahrscheinlichkeit in die vulnerable Repolarisationsphase der T-Welle (R-auf-T-Phänomen) und löst unmittelbar Kammerflimmern aus. Elektrischer Capture vs. Mechanischer Auswurf (SAA Externe Schrittmacheranlage, S. 35): Ein sichtbarer Schrittmacher-Spike mit folgendem breiten QRS-Komplex im EKG (elektrisches Capture) beweist lediglich die elektrische Erregung, aber noch keine mechanische Kontraktion (Gefahr der Pseudo-Erfolgsannahme bei PEA!). Daher muss zwingend zeitgleich die periphere oder zentrale Pulswelle getastet werden (Demand-Modus 70/min, Start 25 mA, +10 mA-Schritte bis Capture, dann +15 mA Sicherheitsüberschuss).'
      ] },
    { n: 'd6', typ: 'Theorie', q: 'Was beachtest du bei Kardioversion / Defibrillation von Schrittmacher- oder ICD-Trägern, und was darf der NotSan bei instabiler Tachykardie selbst, was nur der Notarzt?',
      a: ['Pads **≥ 10 cm** vom Aggregat, bevorzugt **anterior-posterior**; danach Schrittmacherkontrolle in der Klinik.',
        'NotSan: **SYNC-Kardioversion 150 J** bei instabiler Tachykardie **mit Bewusstlosigkeit** (SAA Kardioversion).',
        'Notarzt: wacher instabiler Patient (Narkose), **Amiodaron** außerhalb der CPR – NotSan bereitet vor.'],
      lang: [
        '**Lösung A6 (Schrittmacher-/ICD-Träger & Recht / § 2a NotSanG):** Schrittmacher-/ICD-Patienten: Mindestens 10 cm Sicherheitsabstand der Defibrillations-/Kardioversions-Elektroden zum implantierten Aggregat einhalten; bevorzugt anterior-posteriore (a.p.) Elektrodenposition wählen (elektrisches Feld steht im 90°-Winkel zur Sonde). Klinische Schrittmacherkontrolle nach Schockabgabe obligat. Rechtliche Abgrenzung (BPR Instabile Tachykardie 2025, S. 139–140): Bei instabiler Tachykardie mit Bewusstlosigkeit darf der NotSan eigenverantwortlich nach SAA Kardioversion (150 J synchronisiert) intervenieren. Bei wachem instabilen Patienten (benötigt Narkose) sowie bei der medikamentösen Tachykardie-Therapie (z. B. Amiodaron 300 mg in G5% außerhalb der Reanimation) liegt die Kompetenz beim Notarzt; der NotSan bereitet vor und fordert den NA nach.'
      ] },
    { n: 'd7', typ: 'Warum-Frage', q: 'Warum ist Glyceroltrinitrat bei hochgradiger Aortenstenose oder HOCM nach Synkope gefährlich, und warum wirkt Atropin beim distalen AV-Block III° mit breitem Ersatzrhythmus oft nicht?',
      a: ['Schlagvolumen ist durch das Hindernis **fixiert** und braucht hohe **Vorlast**; Nitro senkt die Vorlast → HZV- und Koronarperfusion brechen ein (kardiogener Schock).',
        'Atropin wirkt nur an **Sinus- und AV-Knoten** (Vagus); das Ersatzzentrum unterhalb des His-Bündels ist nicht vagal innerviert → wirkungslos → früh Epinephrin / Pacing.'],
      lang: [
        '1. GTN bei Aortenstenose/HOCM & Atropin bei distalem AV-Block III°: Bei hochgradiger Aortenstenose oder HOCM ist das Schlagvolumen durch das mechanische Abfluss-/Füllungshindernis fixiert und zwingend von einer ausreichenden ventrikulären Vorlast (Frank-Starling-Mechanismus) abhängig. Glyceroltrinitrat dilatiert venöse Kapazitätsgefäße, senkt die Vorlast abrupt und führt dadurch zu einem unaufhaltbaren Einbruch des HZV und der Koronarperfusion (kardiogener Schock). Atropin wirkt als Parasympatholytikum ausschließlich an Sinus- und AV-Knoten (N. vagus). Bei einem distalen AV-Block III° unterhalb des His-Bündels (breiter Kammerersatzrhythmus) besteht keine vagale Innervation des tertiären Schrittmacherzentrums – Atropin bleibt wirkungslos und verschwendet wertvolle Zeit vor Epinephrin bzw. externem Pacing.'
      ] },
    { n: 'd8', typ: 'Warum-Frage', q: 'Warum kann eine Typ-A-Aortendissektion mit Synkope und ST-Hebungen in II, III und aVF auftreten, und welche Prüfung verhindert vor ASS / Heparin eine tödliche Komplikation?',
      a: ['Das falsche Lumen kann retrograd die **Karotiden** (Synkope) und das **RCA-Ostium** (inferiore Hebungen) verlegen.',
        '**RR und Puls an beiden Armen**: Differenz **> 20 mmHg** oder Pulsdefizit → Aortensyndrom → **kein ASS / Heparin**.'],
      lang: [
        '2. Typ-A-Aortendissektion als inferiorer STEMI & RR-Kollisionsregel: Wühlt sich das falsche Lumen einer Typ-A-Dissektion retrograd in die Aortenwurzel vor, kann es die Karotiden (Synkope) und das Ostium der rechten Koronararterie (RCA -> ST-Hebungen in II, III, aVF) verlegen. Die zwingende beidseitige Blutdruck- und Pulsmessung vor jeder ASS-/Heparingabe deckt eine Seitendifferenz > 20 mmHg oder ein Pulsdefizit auf und verhindert so die tödliche Verblutung durch Antikoagulation.'
      ] },
    { n: 'e1', typ: 'Fallfrage', fall: 'e1', q: 'Beurteile Herrn K. (66 J.) nach <c>ABCDE vor dem Twist: Warum besteht trotz GCS 15 akute Lebensgefahr?',
      a: ['B: AF 22, **SpO₂ 91 %**, Lunge frei; C führt: **arrhythmische Bradykardie ~48**, blass-kaltschweißig, Rekap 2,5 s, RR noch 105/65; D: GCS 15, BZ 118, BE-FAST unauffällig.',
        'Synkope **im Sitzen ohne Prodromi** = High-Risk; dahinter **Vorderwand-STEMI mit Mobitz II** → plötzlicher Herztod droht.'],
      lang: [
        '**Lösung B1 (Ersteindruck & <c>ABCDE):** <c>: Keine kritische äußere Blutung. A: Atemweg frei. B: Tachypnoe (AF 22/min), leichte Hypoxie (SpO₂ 91 % unter Raumluft), Lunge auskultatorisch frei. C: Führendes C-Problem mit arrhythmischer Bradykardie (48/min), beginnender Zentralisation (blass-kaltschweißig, Rekap 2,5 s), RR noch kompensiert (105/65 mmHg). D: Aktuell GCS 15, BZ 118 mg/dl, BE-FAST unauffällig nach vorangegangenem TLOC. E: Keine Sturzverletzung.',
        '**Lebensgefahr trotz GCS 15:** Die Synkope trat im Sitzen ohne Prodromi auf (klassisches High-Risk-Signal). Dahinter verbirgt sich ein akuter Vorderwand-STEMI mit höhergradigem AV-Block (drohender plötzlicher Herztod).'
      ] },
    { n: 'e2', typ: 'Fallfrage', fall: 'e1', q: 'Welche Falldaten sprechen bei Herrn K. (66 J.) für eine konvulsive Synkope und gegen einen Grand-Mal-Anfall?',
      a: ['Zucken nur **~20 s** (< 1 min), **asynchron**, **aschfahl** statt zyanotisch.',
        'Kein lateraler Zungenbiss, kein Urinabgang, **sofort reorientiert** (GCS 15) ohne postiktale Phase.'],
      lang: [
        '**Lösung B2 (Anamnese & Abgrenzung konvulsive Synkope):** Für eine konvulsive Synkope (Adams-Stokes-Anfall) sprechen im Fall eindeutig: (1) kurze Dauer der Zuckungen (ca. 20 s, < 1 min), (2) unregelmäßige (asynchrone) Motorik der Arme, (3) aschfahle Blässe statt Zyanose, (4) fehlender lateraler Zungenbiss und fehlender Urinabgang sowie (5) die sofortige vollständige Re-Orientierung (GCS 15) ohne postiktalen Dämmerzustand.'
      ] },
    { n: 'e3', typ: 'Fallfrage', fall: 'e1', q: 'Welche CHESS-Kriterien erfüllt Herr K. (66 J.), und wie interpretierst du sein 12-Kanal-EKG?',
      a: ['CHESS: **Herzerkrankung** (KHK, Z. n. NSTEMI) + **EKG-Anomalie** → High-Risk (RR 105 > 90, Dyspnoe nur leicht).',
        'EKG: **akuter Vorderwand-STEMI** (V2–V4 0,25 mV) mit **AV-Block II° Mobitz** – Asystolierisiko (BPR Instabile Bradykardie).'],
      lang: [
        '**Lösung B3 (CHESS-Kriterien & 12-Kanal-EKG):** CHESS-Bewertung: Bereits 1 Kriterium definiert eine High-Risk-Synkope. Bei Herrn K. sind 2 Kriterien erfüllt: Congestive heart failure / Herzerkrankung (bekannte KHK, Z. n. NSTEMI) und EKG-Anomalien (AV-Block II° Typ 2 + ST-Hebungen V2–V4). (H, S/Dyspnoe leicht, S/RR 105 > 90).',
        '**EKG-Interpretation:** Akuter Vorderwand-STEMI (ST-Hebungen V2–V4 ≥ 0,25 mV) mit begleitendem AV-Block II° Typ 2 (Mobitz). Der Mobitz-II-Block zählt nach BPR Instabile Bradykardie (S. 137) zu den expliziten Asystolie-Risikozeichen (Gefahr des sofortigen Übergangs in einen AV-Block III° oder Asystolie).'
      ] },
    { n: 'e4', typ: 'Fallfrage', fall: 'e1', q: 'Wie lautet deine Arbeitsdiagnose bei Herrn K. (66 J.), und warum misst du vor ASS / Heparin den Blutdruck an beiden Armen?',
      a: ['Kardiale High-Risk-Synkope (**Adams-Stokes**) bei akutem **Vorderwand-STEMI** mit Mobitz II.',
        'RR beidseits schließt ein **Aortensyndrom** aus: Differenz > 20 mmHg = KI für ASS / Heparin; hier 5 mmHg – unauffällig.'],
      lang: [
        '**Lösung B4 (Arbeitsdiagnose & beidseitige RR-Messung):** Arbeitsdiagnose: Kardiale High-Risk-Synkope (Adams-Stokes-Anfall) bei akutem Vorderwand-STEMI mit AV-Block II° Typ 2 (Mobitz).',
        '**Bedeutung der beidseitigen RR-Messung:** Vor jeder ASS- und Heparingabe muss ein akutes Aortensyndrom (Typ-A-Aortendissektion) ausgeschlossen werden (Kollisionsregel BPR Nichttraumatischer Brustschmerz / ACS). Eine Blutdruckdifferenz > 20 mmHg zwischen beiden Armen (hier: 105/65 vs. 100/60 mmHg = 5 mmHg, unauffällig) wäre ein Warnsignal für eine Dissektion, bei der ASS und Heparin absolut kontraindiziert sind.'
      ] },
    { n: 'e5', typ: 'Fallfrage', fall: 'e1', q: 'Welche Lagerung, welches Monitoring und welche O₂-Therapie wählst du bei Herrn K. (66 J.) bei SpO₂ 91 %?',
      a: ['**30° Oberkörper hoch** bei kompensiertem Kreislauf, Talk down, Wärme, Monitoring mit **Defi-/Pacing-Pads**, i.v.-Zugang.',
        'O₂: keine Routine bei SpO₂ > 90 %, aber **leichte Dyspnoe** → titriert über Nasenbrille, Ziel **94–96 %** (BPR ACS).'],
      lang: [
        '**Lösung B5 (Basismaßnahmen & Sauerstoff nach SAA/BPR 2025):** Lagerung & Basis: 30°-Oberkörperhochlagerung (Herzbett) bei noch kompensiertem Kreislauf (RR 105/65 mmHg), Beruhigung („Talk down“), Wärmeerhalt, kontinuierliches Monitoring (inkl. Defi-/Pacing-Pads in Bereitschaft), i.v.-Zugang.',
        '**Sauerstofftherapie (BPR ACS / SAA Sauerstoff 2025):** Keine Routine-O₂-Gabe bei SpO₂ ≥ 90 %. Bei Herrn K. besteht jedoch eine leichte Dyspnoe bei SpO₂ 91 %, daher ist eine titrierte O₂-Gabe (Nasenbrille) mit einem Ziel-SpO₂ von 94–96 % (BPR ACS, S. 117) indiziert.'
      ] },
    { n: 'e6', typ: 'Fallfrage', fall: 'e1', q: 'Welche Medikamente gibst du Herrn K. (66 J.) beim Vorderwand-STEMI, und warum sind Metoprolol und Glyceroltrinitrat hier kritisch?',
      a: ['**ASS 250 mg i.v.** + **Heparin 5.000 I.E. i.v.** nach KI-Prüfung (Dauer-ASS 100 mg kein Hindernis); Morphin erst ab NRS ≥ 6 (hier 4).',
        '**Metoprolol kontraindiziert:** Bradykardie < 60, **AV-Block II°/III°**, RRsys < 120.',
        '**Nitro riskant:** RR 105/65 nahe 100, AV-Block – RR-Abfall gefährdet die Koronarperfusion.'],
      lang: [
        '**Lösung B6 (Initiale Pharmakotherapie & Kontraindikationen):** ACS-Medikation (SAA 2025): Nach Ausschluss von Kontraindikationen (keine aktive Blutung, kein Apoplex, kein Aortensyndrom, keine Allergie; Dauermedikation ASS 100 mg kein Hindernis): 250 mg ASS i.v. (SAA ASS, S. 43) und 5.000 I.E. Heparin i.v. als Einmalbolus (SAA Heparin, S. 56). (Morphin erst ab NRS ≥ 6; hier NRS 4).',
        '**Warum kein Metoprolol / Vorsicht GTN:** Metoprolol ist nach SAA Metoprolol (S. 60) bei Bradykardie (< 60/min), AV-Block II°/III° und RR < 120 mmHg absolut kontraindiziert. Glyceroltrinitrat ist bei grenznahem RR (105/65 mmHg) und AV-Block II° extrem risikobehaftet (drohender RR-Abfall < 100 mmHg mit Koronarminderperfusion).'
      ] },
    { n: 'e7', typ: 'Fallfrage', fall: 'e1', q: 'Twist: Herr K. (66 J.) ist bewusstlos mit monomorpher VT 190/min und schwach tastbarem Karotispuls. Welcher BPR und welche SAA greifen, und wie führst du die Maßnahme durch?',
      a: ['**BPR Instabile Tachykardie + SAA Kardioversion** (Puls tastbar, Schock, Bewusstlosigkeit).',
        'Pads kleben → **SYNC-Taste**, QRS-Marker prüfen → **150 J** → laden, warnen (O₂ weg) → auslösen und halten.',
        'Bis zu 2 Wiederholungen; pulslos → BPR ALS. Amiodaron außerhalb CPR nur Notarzt.'],
      lang: [
        'Lösung B7 (Komplikationsmanagement beim Twist – Monomorphe VT): Pfad: BPR Instabile Tachykardie (S. 139–140) + SAA Kardioversion (S. 34), da eine kardiale Tachykardie (190/min) mit hämodynamischer Instabilität (RR nicht messbar) UND Bewusstlosigkeit (GCS 3) vorliegt.',
        '**Durchführung Schritt für Schritt:** (1) Defi-Pads kleben (Sternum-Apex oder a.p.), (2) Defibrillationsmodus wählen, (3) SYNC-Taste aktivieren und QRS-Markierung auf dem Monitor zwingend prüfen! (4) Energie auf 150 Joule einstellen, (5) Laden, deutliche Warnung an Team/Umfeld (Abstand zu O₂!), (6) Schock auslösen (Auslösetaste gedrückt halten bis synchrone Abgabe erfolgt). Bei Fortbestehen bis zu 2 Wiederholungen; bei Pulslosigkeit sofort BPR ALS. Hinweis: Amiodaron (300 mg in G5%) bleibt außerhalb der CPR dem Notarzt vorbehalten.'
      ] },
    { n: 'e8', typ: 'Fallfrage', fall: 'e1', q: 'Nach der Kardioversion zeigt Herr K. (66 J.) Sinusrhythmus 76/min. Was kontrollierst du sofort?',
      a: ['EKG-Rhythmus **und manueller Puls** (zentral / peripher).',
        'Komplette <c>ABCDE-Re-Evaluation (SpO₂, RR, AF, GCS).',
        '**Neues 12-Kanal-EKG** zur Verlaufsdokumentation der ST-Strecken.'],
      lang: [
        '**Lösung B8 (Re-Evaluation nach Kardioversion):** Unmittelbar nach Konversion in einen Sinusrhythmus (76/min) gemäß SAA Kardioversion (S. 34): (1) EKG-Rhythmuskontrolle und manuelle Pulskontrolle (zentral/peripher), (2) vollständige <c>ABCDE-Re-Evaluation (SpO₂, RR, AF, Bewusstsein/GCS), (3) Ableitung eines neuen 12-Kanal-EKGs zur Verlaufsdokumentation der ST-Strecken.'
      ] },
    { n: 'e9', typ: 'Fallfrage', fall: 'e1', q: 'Warum ist bei Herrn K. (66 J.) der Notarzt zwingend, welche Transporttaktik wählst du, und warum bleibt Reanimationsbereitschaft bestehen?',
      a: ['NA: High-Risk-Synkope (CHESS 2), **STEMI mit Mobitz II**, instabile VT mit Kardioversion.',
        '**Load-and-Go** nach Stabilisierung (Contact-to-Balloon < 90 min).',
        'Pads bleiben, Defi im Blick: jederzeit erneutes VF oder Asystolie aus Mobitz II möglich.'],
      lang: [
        '**Lösung B9 (Taktik, NA-Indikation & Reanimationsbereitschaft):** Notarzt-Indikation: Zwingend gegeben wegen High-Risk-Synkope (CHESS 2), akutem STEMI mit AV-Block II° Typ 2 und stattgehabter instabiler VT mit Kardioversion.',
        '**Taktik:** Zügiges Load-and-Go nach initialer Stabilisierung („Time is Muscle“ beim STEMI, Ziel Contact-to-Balloon < 90 min). Durchgehende Reanimationsbereitschaft (Pads belassen, Defi im Blick), da jederzeit erneutes Kammerflimmern oder eine Asystolie aus dem Mobitz-II-Block eintreten kann.'
      ] },
    { n: 'e10', typ: 'Fallfrage', fall: 'e1', q: 'Welche Zielklinik wählst du für Herrn K. (66 J.), was meldest du vorab, und wie lautet deine ISBAR-Übergabe?',
      a: ['Nächstes **24/7-Herzkatheterlabor**, Voranmeldung + **12-Kanal-EKG telemetrisch**, direkte Übernahme ins HKL.',
        'ISBAR: kardiale Synkope (Adams-Stokes) bei Vorderwand-STEMI + Mobitz II, einmal SYNC 150 J bei VT; KHK, Metoprolol; jetzt SR 76, RR 115/70; ASS 250 mg, Heparin 5.000 I.E.'],
      lang: [
        '**Lösung B10 (Zielklinik & ISBAR-Übergabe):** Zielklinik: Nächstgelegenes 24/7-Herzkatheterlabor (PCI-Zentrum) mit Voranmeldung und telemetrischer Übertragung des 12-Kanal-EKGs zur direkten Übernahme ins HKL.',
        '**Muster-Übergabe (ISBAR):**',
        '**I:** NotSan [Name], RTW 1/83-1, Übergabe Herr K., 66 Jahre.',
        '**S:** Kardiale Synkope (Adams-Stokes) bei Vorderwand-STEMI (ST-Hebungen V2–V4) und AV-Block II° Typ 2, im Verlauf einmalig synchron kardiovertierte instabile VT.',
        '**B:** KHK, Z. n. NSTEMI; im Sitzen ohne Prodromi kollabiert (20 s Zucken, rasches Erwachen). Medikation: ASS, Metoprolol, Ramipril.',
        '**A:** Nach 1x 150 J SYNC-Kardioversion aktuell stabil im Sinusrhythmus 76/min, RR 115/70 mmHg, SpO₂ 95 % unter 2 l O₂, GCS 15. Therapie: 250 mg ASS i.v., 5.000 I.E. Heparin i.v.',
        '**R:** Direkte Übernahme ins Herzkatheterlabor zur Notfall-PCI empfohlen.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'Synkope: Welche Merkmale sprechen für eine harmlose Reflex- / orthostatische Synkope und welche für eine kardiale High-Risk-Synkope?',
      a: ['Harmlos (PPP): **Prodromi**, im **Stehen**, klarer Auslöser (Hitze, Schmerz, Aufstehen), unauffälliges EKG.',
        'Kardial: **ohne Prodromi**, im **Liegen / Sitzen / unter Belastung**, Palpitationen, Brustschmerz, Dyspnoe, Herzerkrankung, EKG-Pathologie.',
        '**CHESS ≥ 1** = High-Risk.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'Synkope: Welche Differenzialdiagnosen eines TLOC grenzt du ab, und mit welchem Befund?',
      a: ['**Krampfanfall:** synchron, > 1 min, Zungenbiss lateral, postiktal.',
        '**Hypoglykämie:** BZ < 60 mg/dl. **Schlaganfall / ICB / SAB:** BE-FAST, Kopfschmerz.',
        '**15 %-Synkopen:** LAE, ACS, Aortendissektion, SAB, GI-Blutung.',
        '**Pseudosynkope:** zugekniffene Augen, normale Vitalwerte – zuletzt.'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'Synkope beim Erwachsenen: Was machst du nach BPR und SAA bei vagaler / orthostatischer und bei bradykarder kardialer Synkope?',
      a: ['Jeder TLOC: <c>ABCDE, **12-Kanal-EKG**, **BZ**, Neurostatus, Sturz-Check.',
        'Vagal / orthostatisch: **flach**, Wärme, bei Hypotonie / Exsikkose **VEL 500–1.000 ml i.v.** (Herzinsuffizienz: vorsichtig).',
        'Instabile Bradykardie: **Atropin 0,5 mg i.v.** (max. 3 mg; bei Asystoliegefahr überspringen) → **Epinephrin 5 µg/min i.v.** → **Pacing** (Demand 70, +15 mA).',
        'Instabile VT + bewusstlos: **SYNC 150 J**.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'Synkope: Welche Prüfungsfallen gibt es beim wachen Patienten mit GCS 15, beim inferioren STEMI, bei Aortenstenose / HOCM und bei der Transportverweigerung?',
      a: ['**GCS 15 ≠ harmlos:** Adams-Stokes / 15 %-Synkope möglich – immer 12-Kanal-EKG und Klinik.',
        '**Inferiorer STEMI:** kann Typ-A-Dissektion sein → RR beidseits vor ASS / Heparin.',
        '**Aortenstenose / HOCM:** kein GTN, kein Urapidil (Vorlast).',
        '**Verweigerung** nach Bewusstlosigkeit / Amnesie / GCS < 15 rechtlich hochproblematisch.'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'Synkope: Wie lange dauert typisch ein TLOC, wie lange die Bewusstlosigkeit beim Adams-Stokes-Anfall, und welche RR-Grenze hat CHESS?',
      a: ['TLOC meist **< 20 s**.',
        'Adams-Stokes: Asystolie / VF meist **20–40 s**, ab ~30 s Atemstillstand.',
        'CHESS: **RRsys < 90 mmHg** = High-Risk.'] }
  ]
});
