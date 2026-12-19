/* Krankheitsbild: Asthma bronchiale, akuter Asthmaanfall & Status asthmaticus – Block 1 (Asthmaanfall) + Block 2 (Status asthmaticus, Eskalation).
 * Quellen: Sources/Themenbloecke/A2_Resp_Asthma_bronchiale.pdf (Block 1) und A2_Resp_Status_asthmaticus.pdf (Block 2), Drive-Eingang 15.12.2026; je Hauptteil + Teil A/B/C.
 * Karten: Block 1 Teil A → b1–b7, Fall Frau K. 34 J. → c1–c10; Block 2 Teil A → d1–d7, Fall Herr B. 38 J. → e1–e10; Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Bronchialobstruktion S. 123–124, SAA CPAP/NIV S. 28, SAA Epinephrin S. 49, Ipratropiumbromid S. 58,
 * Prednisolon S. 66, Salbutamol S. 67, Sauerstoff S. 68, Esketamin S. 50). Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'asthma', gebiet: 'resp', name: 'Asthma bronchiale & Status asthmaticus', kurz: 'Salbutamol 2,5 mg → Ipratropium 0,5 mg → Prednisolon 80 mg, SpO₂ > 92 %, Silent Chest, Auto-PEEP',
  src: ['Kompendium Themenbloecke: A2_Resp_Asthma_bronchiale (Block 1) und A2_Resp_Status_asthmaticus (Block 2), je Hauptteil + Fragen & Antworten', 'SAA/BPR 2025: BPR Bronchialobstruktion S. 123–124, SAA CPAP/NIV S. 28, SAA Esketamin S. 50, Epinephrin S. 49, Ipratropiumbromid S. 58, Prednisolon S. 66, Salbutamol S. 67, Sauerstoff S. 68'],
  pdf: ['A2_Resp_Asthma_bronchiale.pdf', 'A2_Resp_Status_asthmaticus.pdf'],
  faelle: ['asthma'],
  zahlen: [['Ziel-SpO₂ Asthma', '> 92 % (BPR), O₂ 2–6 l/min; COPD / ACOS 88–92 %'], ['Salbutamol (> 12 J.)', '2,5 mg inh., 1× Rep. nach 10 min; < 4 J. nicht'], ['Ipratropium (> 12 J.)', '0,5 mg inh., Rep. nach 30 min; < 6 J. nicht'], ['Prednisolon (> 12 J.)', '80 mg i.v. früh (≤ 12 J. 2 mg/kgKG, max. 80 mg)'], ['Kind < 4 J.', 'Epinephrin 4 mg vernebeln'], ['Beatmung (NA)', 'AF 6–10/min, I:E 1:3–1:4, VT 4–6 ml/kg']],
  saa: [
    'Sauerstoff: **BPR Bronchialobstruktion:** Asthma **O₂ 2–6 l/min, SpO₂ > 92 %** anstreben, COPD angepasst 88–92 % – für das Krankheitsbild gilt der BPR-Wert (SAA Sauerstoff allgemein 92–96 %). Die initiale High-Flow-Gabe 10–15 l/min (Block 1) und SpO₂ > 95 % bei Schwangeren sind Lehrbuchangaben, nicht SAA/BPR.',
    'NIV: Block 1 nennt als Start „FiO₂ 1,0, PEEP 5, PS 5–12 mbar“. **BPR Bronchialobstruktion:** FiO₂ **0,4–1,0**, **PEEP 3 mbar, PS 5 mbar**, Steigerung PS auf 8–12 und PEEP auf 5–7 mbar (Block 2 nennt das richtig). Die allgemeine SAA CPAP/NIV (Hyperkapnie führend: FiO₂ 0,4–1,0, PEEP 0, PS 5 mbar) gilt außerhalb dieses BPR.',
    'Rechtsgrundlage: Block 1 nennt „§ 4 Abs. 2 Nr. 1c NotSanG“ – die eigenständige Durchführung heilkundlicher Maßnahmen bis zum Eintreffen des Notarztes steht in **§ 4 Abs. 2 Nr. 2c** NotSanG (mit § 2a).'
  ],
  info: {
    def: [
      '**Asthma bronchiale** (BPR Bronchialobstruktion): chronisch-entzündliche Atemwegserkrankung mit bronchialer **Hyperreagibilität** und **variabler, reversibler** Obstruktion.',
      'Extrinsisch (allergisch, IgE, eher Kinder / Jugendliche) vs. intrinsisch (Infekt, Kälte, Belastung, NSAR, Erstmanifestation meist > 40 J.).',
      '**Trias:** Bronchospasmus, Schleimhautödem, Hyper- / Dyskrinie → Widerstand ↑ (Hagen-Poiseuille: halber Radius = 16-facher Widerstand), v. a. **Exspiration** behindert → **Air-Trapping**, dynamische Überblähung.',
      '**Status asthmaticus:** trotz adäquater Bronchodilatation anhaltender, lebensbedrohlicher Anfall (Lehrbuch > 12 h bzw. ≥ 24 h) – heute „lebensbedrohlicher Asthmaanfall“.',
      'Eskalation: Auto-PEEP → intrathorakaler Druck ↑ → venöser Rückstrom ↓ → **obstruktiver Schock**; Erschöpfung → Hyperkapnie, **CO₂-Narkose**, hypoxischer Kreislaufstillstand.'
    ],
    anamnese: [
      'Bekanntes Asthma? Trigger (Allergen, Infekt, Kälte, Belastung, **NSAR / ASS**)? Beginn oft nachts / frühmorgens.',
      'Eigenmedikation: **wie viele Hübe SABA** heute? Inhalative Steroide / LABA, Kortison-Dauertherapie, **Betablocker**?',
      '**Frühere Intensivaufenthalte / Intubationen** wegen Asthma = Hochrisiko; Schwangerschaft? COPD-Mischbild (ACOS)?',
      'KI-Abfrage für die Inhalation: **symptomatische Tachykardie / Tachyarrhythmie**, **Engwinkelglaukom**, Überempfindlichkeit, Alter.',
      'Anaphylaxie ausschließen: Haut / Schleimhaut, Stridor, Hypotonie nach Allergenkontakt.'
    ],
    symptome: [
      'Anfallsartige Dyspnoe, **verlängertes Exspirium**, Giemen / Brummen, Reizhusten, Kutschersitz, Atemhilfsmuskulatur, Unruhe.',
      '**Schwer:** nur einzelne Wörter, **AF > 25/min**, **HF > 110/min**, lautes Giemen, PEF < 55 %.',
      '**Lebensbedrohlich:** kein Sprechen, Vigilanz ↓, **Silent Chest**, flache / paradoxe Atmung, **SpO₂ < 92 %** + Zyanose, **Bradykardie** / Hypotonie, PEF < 33 %.',
      'Diagnostik: Auskultation im Seitenvergleich, AF auszählen, SpO₂, **etCO₂** (Anstieg = Erschöpfung), NIBP, EKG (Sinustachykardie vs. Tachyarrhythmie / ACS), BZ, Temperatur.'
    ],
    dd: [
      '**AECOPD:** älter, Raucher, chronische Belastungsdyspnoe, nicht voll reversibel → Ziel-SpO₂ **88–92 %**.',
      '**Kardiales Lungenödem („Asthma cardiale“):** feuchte Rasselgeräusche, schaumiges Sputum, kardiale Anamnese, Hypertonie.',
      '**LAE:** perakute Dyspnoe, **freie Lunge**, atemabhängiger Schmerz, TVT-Zeichen, SIQIII.',
      '**Spannungspneumothorax:** einseitig fehlendes Atemgeräusch, hypersonor, gestaute Halsvenen, Schock (auch unter Überdruckbeatmung!).',
      '**Anaphylaxie** (Haut, Stridor, Hypotonie → Epinephrin i.m.), **Hyperventilation** (SpO₂ normal, Pfötchenstellung), beim Kind **Pseudokrupp** (Stridor, bellender Husten).'
    ],
    therapie: [
      'Kutschersitz, Talk down, **Lippenbremse**, Allergen meiden, **nicht laufen lassen**; **O₂ 2–6 l/min, Ziel SpO₂ > 92 %** (BPR; COPD / ACOS 88–92 %).',
      '**Salbutamol** > 12 J. **2,5 mg** (4–12 J. 1,25 mg) vernebeln, einmalige Repetition nach **10 min**; keine Anwendung < 4 J.',
      'Keine Besserung: **Ipratropium** > 12 J. **0,5 mg** (6–12 J. 0,25 mg), Repetition nach **30 min**; Maske dicht (Glaukom).',
      'Keine Besserung: i.v.-Zugang + **Prednisolon** > 12 J. **80 mg i.v.** (≤ 12 J. 2 mg/kgKG, max. 80 mg, oder 100 mg rektal).',
      '**Kind < 4 J.:** **Epinephrin 4 mg** vernebeln (Repetition nach 10 min); 4–6 J. nur Salbutamol.',
      '**Symptomatische Tachykardie:** keine β₂-Mimetika / kein Ipratropium → Prednisolon, NA.',
      'Weiter keine Besserung: **NIV erwägen** (BPR: FiO₂ 0,4–1,0, **PEEP 3, PS 5 mbar** → PS 8–12, PEEP 5–7) nach 10-for-10-Check; NA: Reproterol, MgSO₄ 2 g, Esketamin-RSI, Beatmung AF 6–10, I:E 1:3–1:4.'
    ],
    redflags: [
      '**Silent Chest** = maximale Obstruktion, keine Besserung.',
      'Umschlag **Tachykardie → Bradykardie** = Präfinalzeichen; Vigilanz ↓, etCO₂ ↑ = CO₂-Narkose.',
      'Viele wirkungslose SABA-Hübe, frühere Intubation, SpO₂ < 92 % trotz Therapie.',
      '**Auto-PEEP** unter Beatmung: RR-Sturz → **Disconnection** 20–30 s + Thoraxkompression, dann AF 6–8, I:E 1:3–1:4.',
      'Vor CPAP / NIV **Pneumothorax ausschließen** (Seitengleichheit) – Überdruck macht ihn zum Spannungspneu.',
      'Betablocker (z. B. Metoprolol) bei Asthma kontraindiziert; keine Volumenschwemme.'
    ],
    transport: [
      'Stabilisierung vor Ort (Sitzen, Inhalation, O₂), Tragetransport.',
      'Jeder medikamentös behandelte Anfall in die ZNA; schwer / NIV / Intubation: **nicht-traumatologischer Schockraum**, Intensiv mit Beatmung; Kinder: Kinderklinik mit PICU.',
      'NA: schwerer / lebensbedrohlicher Anfall, Silent Chest, Hypoxie trotz Therapie, NIV-Indikation, symptomatische Tachykardie, Kind mit schwerer Atemnot.',
      'Übergabe ISBAR: Anzahl Hübe, Medikamente mit Dosis und Zeit, SpO₂ / AF / etCO₂-Verlauf.'
    ]
  },
  voll: [
    { h: 'Block 1 · 1. Krankheitsbild, Erläuterungen & Pathophysiologie (Asthmaanfall, Erwachsene)', t: [
      '**Definition (SAA/BPR 2025 & S2k-Leitlinie):** Das Asthma bronchiale ist eine chronisch-entzündliche Erkrankung der Atemwege, die durch eine bronchiale Hyperreagibilität und eine variable, (zumindest teilweise) reversible Atemwegsobstruktion charakterisiert ist. Ein akuter Asthmaanfall äußert sich durch anfallsartig auftretende Dyspnoe, Brustenge, Giemen und unproduktiven Husten. Dauert eine schwere, therapieresistente Asthmaexazerbation trotz adäquater Bronchodilatation an (Lehrbuchdefinitionen: > 12 Std. bzw. ≥ 24 Std.), liegt ein akut lebensbedrohlicher Status asthmaticus vor.',
      '• Ätiologie – Extrinsisches (allergisches) Asthma: Vorwiegend bei Kindern und Jugendlichen. IgE-vermittelte Typ-I-Allergie (Pollen, Hausstaubmilben, Tierepithelien, Nahrungsmittel) führt zur schlagartigen Mastzelldegranulation mit Freisetzung von Histamin und Entzündungsmediatoren.',
      '• Ätiologie – Intrinsisches (nicht-allergisches) Asthma: Erstmanifestation meist im mittleren Erwachsenenalter (> 40 Jahre). Unspezifische Trigger: virale Atemwegsinfekte (häufigste Form bei Erwachsenen), kalte Luft, Rauch, körperliche Belastung oder Medikamente (z. B. NSAR wie ASS beim Analgetika-Asthma).',
      '• **Pathophysiologische Asthma-Trias:** (1) Bronchospasmus (Kontraktion der glatten Bronchialmuskulatur), (2) Schleimhautödem (entzündliche Schwellung der Bronchialwand) und (3) Hyper- und Dyskrinie (vermehrte Produktion eines zähen, kaum abhustbaren Sekrets).',
      '• **Atemmechanik & Air-Trapping:** Durch die Lumenverengung steigt der Atemwegswiderstand dramatisch. Da sich die Bronchiolen physiologisch während der Ausatmung verengen, ist primär die Exspiration behindert. Luft bleibt distal der Stenose gefangen (Air-Trapping), die Lunge überbläht dynamisch, der intrathorakale Druck steigt (venöser Rückstrom sinkt → obstruktiver Schock möglich) und die Atemmuskulatur erschöpft.'
    ] },
    { h: 'Block 1 · 2. Anamnese & Schemata', t: [
      '(Im PDF: Tabelle Schema · Gezielte Anwendung & typische Befunde beim Asthmaanfall.)',
      '• **<c>ABCDE:** A: Frei (Abgrenzung zu oberer Verlegung/Stridor). B: Leitsymptom! Tachypnoe (> 25/min), verlängertes Exspirium, Giemen/Brummen oder Silent Chest, Kutschersitz, SpO₂-Abfall. C: Tachykardie (> 110/min), ggf. Pulsus paradoxus, Bradykardie = Präfinalzeichen! D: Unruhe/Angst → Verwirrtheit/Somnolenz (CO₂-Narkose). E: Trigger (Allergene, Kälte, Infekt).',
      '• **SAMPLER:** S: Perakute Dyspnoe, Hustenreiz. A: Bekannte Allergien (Medikamente, Pollen, Tiere, NSAR). M: Controller (inhalative Steroide, LABA) & Reliever (SABA wie Salbutamol – bereits wie oft inhaliert?), Betablocker? P: Asthma seit Kindheit? Vor-Intubationen/ICU-Aufenthalte? L: Letzte Nahrung. E: Auslöser vor Anfall. R: Infekt, Rauchen, Schwangerschaft.',
      '• **OPQRST:** O: Plötzlicher Beginn (oft nachts/frühe Morgenstunden nach 3 Uhr). P/P: Besserung durch aufrechtes Sitzen/Lippenbremse, Verschlechterung im Liegen/bei Kälte. Q: Engegefühl, Erstickungsangst. R: Thorakales Engegefühl. S: Sprechdyspnoe (Ganze Sätze vs. einzelne Wörter). T: Dauer (> 12–24 h = Status asthmaticus).',
      '• **NEWS2 / IPPA(F):** IPPA(F): Inspektion (Einziehungen, Zyanose, Kutschersitz), Auskultation (Giemen/Brummen vs. Silent Chest), Funktion (SpO₂, AF). NEWS2 (BPR Sepsis): Sensitives Scoring bei Infekttrigger (AF ≥ 25 = 3 Pkt., SpO₂ ≤ 91 % = 3 Pkt., O₂-Bedarf = +2 Pkt.; bei Hyperkapnie-Risiko/ACOS Skala 2 beachten!).'
    ] },
    { h: 'Block 1 · 3. Symptome & Diagnostik', t: [
      '**Leit- und Begleitsymptome:** Plötzliche anfallsartige Dyspnoe bis Orthopnoe, verlängerte und erschwerte Exspiration, trockener Reizhusten (evtl. zähes, klares Sputum), exspiratorisches Giemen/Pfeifen/Brummen, Unruhe/Angst, Einsatz der Atemhilfsmuskulatur (Kutschersitz), Tachypnoe und Tachykardie. Im schweren/lebensbedrohlichen Stadium: Zyanose, Vigilanzminderung (Hypoxie/Hyperkapnie), Silent Chest.',
      '(Im PDF: Tabelle Schweregrad · Sprechen & Vigilanz · Atmung & Auskultation · Kreislauf & Messwerte.)',
      '• **Leichter / mittelschwerer Anfall:** Ganze Sätze möglich; Patient wach, evtl. leicht unruhig · AF < 25/min; kein/geringer Einsatz Atemhilfsmuskulatur; endexspiratorisches Giemen · HF < 110/min; SpO₂ ≥ 92 % (Raumluft).',
      '• **Schwerer Anfall:** Sprechdyspnoe (nur einzelne Wörter); agitiert, aufgeregt · AF > 25/min; Kutschersitz; deutlicher Einsatz Atemhilfsmuskulatur; lautes in-/exspiratorisches Giemen · HF > 110/min; Pulsus paradoxus; SpO₂ meist < 92 % (oder erniedrigt > 92 % je nach Quelle); PEF < 55 %.',
      '• **Lebensbedrohlicher Anfall / Status:** Kein Sprechen möglich; verwirrt, schläfrig, komatös (CO₂-Narkose) · Flache, paradoxe Atmung, frustrane Atemarbeit; Silent Chest (kein Atemgeräusch!) · Bradykardie (Umschlag aus Tachykardie!), arterielle Hypotonie; SpO₂ < 92 % + Zyanose; PEF < 33 %.',
      '**Klinische & Apparative Diagnostik:** Pulmonale Auskultation (ventral, lateral, dorsal im Seitenvergleich!), AF exakt auszählen, Pulsoxymetrie (SpO₂), Kapnometrie/etCO₂ unter Spontanatmung (Anstieg signalisiert respiratorische Erschöpfung/Hyperkapnie; Cave: arterioendexpiratorische Differenz bei schwerer Obstruktion erhöht!), NIBP, 6-/12-Kanal-EKG (Ausschluss ACS/Arrhythmie, Rechtsherzbelastung), BZ-Messung, Temperatur (Infekttrigger?).'
    ] },
    { h: 'Block 1 · 4. Differentialdiagnostik (Mimics & Abgrenzung)', t: [
      '(Im PDF: Tabelle Krankheitsbild · Gemeinsamkeiten · Sichere präklinische Abgrenzung zum Asthma bronchiale.)',
      '• **COPD-Exazerbation:** Exspiratorisches Giemen/Brummen, verlängertes Exspirium, Dyspnoe · Erstdiagnose meist 5.–6. Lebensdekade, Raucheranamnese, kontinuierliche Belastungsdyspnoe ohne beschwerdefreie Intervalle, oft Infektzeichen/Fieber/purulentes Sputum; Obstruktion nicht voll reversibel; O₂-Ziel strikt 88–92 %!',
      '• **Kardiales Lungenödem („Asthma cardiale“):** Orthopnoe, Dyspnoe, teils exspiratorisches Giemen durch Schleimhautödem · Feuchte, grobblasige Rasselgeräusche basal aufsteigend, schaumiges Sputum, KHK/Hypertonie/Herzinsuffizienz bekannt, oft Hypertonie oder kardiogener Schock, periphere Ödeme.',
      '• **Lungenarterienembolie (LAE):** Perakute Dyspnoe, Tachypnoe, Tachykardie, Hypoxie · Auskultatorisch freie Lunge (vesikulär!) trotz schwerer Hypoxie, atemabhängiger Thoraxschmerz, gestaute Halsvenen, TVT-Zeichen, EKG (SIQIII, RSB), Wells-Score & sPESI.',
      '• **Spannungspneumothorax:** Akute Dyspnoe, Tachykardie, Zyanose, Schock · Einseitig aufgehobenes Atemgeräusch, hypersonorer Klopfschall, asymmetrische Thoraxexkursion, gestaute Halsvenen, ggf. Hautemphysem/Trauma.',
      '• **Anaphylaxie (Grad II/III):** Bronchospasmus (Giemen), Dyspnoe, Hypoxie · Perakut nach Allergenkontakt (Stich, Nahrung, Medikament) + Haut-/Schleimhautzeichen (Urtikaria, Flush, Angioödem), inspiratorischer Stridor, Hypotonie → sofort Epinephrin i.m.!',
      '• **Hyperventilationssyndrom:** Subjektive Erstickungsangst, Tachypnoe, junge Patienten · SpO₂ normal (98–100 %), Lunge auskultatorisch frei, Parästhesien (perioral/Hände), Pfötchenstellung/Karpopedalspasmen, psychischer Auslöser.'
    ] },
    { h: 'Block 1 · 5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '• **Basismaßnahmen:** Atemerleichternde Sitzhaltung (Oberkörper 60–90° hoch, Kutschersitz; bei Schock 15–30°), enge Kleidung öffnen, ruhige und angstabbauende Betreuung („Talk down“), Anleitung zur Lippenbremse (erzeugt endexspiratorischen Gegendruck, hält Bronchiolen offen), ggf. Allergenexposition beenden.',
      '• Sauerstofftherapie (SAA Sauerstoff / BPR Bronchialobstruktion 2025): Titrierte O₂-Gabe 2–6 l/min über Maske/Verneblermaske mit Ziel-SpO₂ > 92% (bei lebensbedrohlicher Hypoxie initial High-Flow 10–15 l/min) [BPR Bronchialobstruktion: O₂ 2–6 l/min, SpO₂ > 92 % anstreben; High-Flow ist Lehrbuch].',
      '**Nachrangiger Lehrbuchhinweis:** S2k-Leitlinie nennt 92–95% bzw. 93–95%. Bei Mischbild mit COPD (ACOS) strikt SpO₂ 88–92%!',
      '• **Invasive Maßnahmen:** Peripherer i.v.-Zugang (SAA i.v.-Zugang) – darf die inhalative Akuttherapie nicht verzögern! Balancierte VEL zurückhaltend (nur zum Offenhalten bzw. 250–500 ml). Bei therapierefraktärer Erschöpfung/Hypoxie: CPAP/NIV erwägen (Start: FiO₂ 1,0, PEEP 5 mbar, PS 5–12 mbar [BPR Bronchialobstruktion: FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar; Steigerung PS auf 8–12, PEEP auf 5–7 mbar]; KI beachten: Bewusstlosigkeit, Pneumothorax, bedrohter Atemweg, unkontrollierte Agitation).',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation & Mechanismus · Absolute Kontraindikationen (NotSan) · Dosierung & Applikation (SAA 2025) · UAW & Kollisionshinweis.)',
      '• **Salbutamol (SAA S. 67):** Bronchialobstruktion; kurzwirksames β₂-Sympathomimetikum (cAMP ↑ → Bronchospasmolyse) · Überempfindlichkeit; symptomatische Tachykardie / Tachyarrhythmie; Alter < 4 Jahre · > 12 J.: 2,5 mg inh. (Verneblermaske 6–8 l O₂/min); 4–12 J.: 1,25 mg inh.; 1× Repetition nach 10 min möglich · UAW: Tachykardie, HRST, Tremor, Unruhe, Hypokaliämie. Kollision: Lehrbücher nennen teils 5 mg; SAA 2025 strikt 2,5 mg!',
      '• **Ipratropiumbromid (SAA S. 58):** Bronchialobstruktion; SAMA (M₁/M₃-Antagonist → hemmt vagalen Spasmus & Dyskrinie) · Überempfindlichkeit (auch Atropin); sympt. Tachykardie / Tachyarrhythmie; Engwinkelglaukom; Alter < 6 Jahre · > 12 J.: 0,5 mg (500 µg) inh.; 6–12 J.: 0,25 mg (250 µg) inh.; Repetition nach 30 min möglich · UAW: Mundtrockenheit, Tachykardie, Sehstörungen (Maske dicht aufsetzen – Augenschutz!).',
      '• **Prednisolon (SAA S. 66):** Bronchialobstruktion; Glukokortikoid (Ödemrückbildung, Entzündungshemmung, β₂-Permissivität) · Überempfindlichkeit (im vitalen Notfall keine abs. KI) · > 12 J.: 80 mg i.v.; ≤ 12 J.: 2 mg/kgKG i.v. (max. 80 mg) oder 100 mg rektal · UAW: Hyperglykämie. Latenz 10–20 min (genomisch 30–60 min) → frühe Gabe! Kollision: Lehrbuch oft 100 mg; SAA 2025 strikt 80 mg i.v.!',
      '• **Epinephrin (SAA S. 49):** Kind < 4 Jahre im BPR Bronchialobstruktion (Mukosa-α₁-Vasokonstriktion) · Keine bei vitaler Bedrohung · 4 mg unverdünnt über Verneblermaske (O₂ 6–8 l/min) · UAW: Tachykardie, Blässe, Tremor, Hypertonie.',
      '**Re-Evaluation & NA-Eskalation:** Engmaschige Kontrolle von SpO₂, AF, Auskultation (Zunahme des Atemgeräuschs bei sich lösender Obstruktion!), HF/EKG-Rhythmus (Tachykardie-Anstieg unter β₂-Agonisten!) und Vigilanz/etCO₂ alle 5 min. Bei fehlender Besserung durch NA: Reproterol 0,09 mg langsam i.v. (Wdh. nach 10 min), Terbutalin 0,25–0,5 mg s.c., Magnesiumsulfat 2 g i.v. (Kurzinfusion über 20 min), Ultima Ratio: Narkose (Esketamin 1 mg/kg KG + Midazolam + Relaxans) und Intubation.'
    ] },
    { h: 'Block 1 · 6. Behandlungsablauf als Flussdiagramm (BPR Bronchialobstruktion 2025)', t: [
      '(Im PDF: Abb. 1 – Verbindlicher Behandlungsablauf bei Asthma bronchiale / Bronchialobstruktion, SAA/BPR 2025, S. 123–124.) Der BPR in Schritten:',
      '• **Bronchialobstruktion** → O₂: Asthma 2–6 l/min, SpO₂ > 92 % anstreben; COPD angepasste O₂-Gabe, SpO₂ 88–92 % ausreichend (SAA Sauerstoff).',
      '• **Symptomatische Tachykardie?** nein → nach Alter: > 6 J. Salbutamol-Vernebelung → keine Besserung → Ipratropium-Vernebelung; 4–6 J. Salbutamol-Vernebelung; < 4 J. Epinephrin-Vernebelung. Ja → keine β₂-Mimetika.',
      '• **Keine Besserung** → i.v.-Zugang + Prednisolon (SAA i.v.-Zugang, SAA Prednisolon) → keine Besserung → **NIV erwägen** (SAA CPAP / NIV) → Transport.'
    ] },
    { h: 'Block 1 · 7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Pädiatrie:** Rasche Dekompensation durch kleine funktionelle Residualkapazität und doppelten O₂-Bedarf (6–8 ml/kg/min). Ersteinschätzung via Pädiatrischem Beurteilungsdreieck (PBD). Therapie nach Alter gestaffelt: < 4 J.: Epinephrin 4 mg inh. (kein Salbutamol/Ipratropium!); 4–6 J.: Salbutamol 1,25 mg inh. (kein Ipratropium!); 6–12 J.: Salbutamol 1,25 mg + Ipratropium 0,25 mg inh. Prednisolon ≤ 12 J.: 2 mg/kg i.v. (max. 80 mg) oder 100 mg rektal. Kind auf Schoß der Eltern beruhigen!',
      '• **Schwangere:** Ab der 20. SSW droht in Rückenlage das Vena-cava-Kompressionssyndrom → konsequente Sitz- bzw. 15–30°-Linksseitenlage. Ziel-SpO₂ laut Fachliteratur bei schwerem Asthma > 95% (Sicherung der fetalen Oxygenierung). Salbutamol & Ipratropium nach Nutzen-Risiko-Abwägung (Salbutamol wirkt wehenhemmend).',
      '• **Geriatrie & Multimorbide:** Häufiges Mischbild aus Asthma und COPD (ACOS) → Ziel-SpO₂ 88–92% beachten. Vormedikation mit Betablockern kann β₂-Mimetika abschwächen (umgekehrt sind Betablocker wie Metoprolol bei Asthma bronchiale absolut kontraindiziert!). Kardiale Begleiterkrankungen (Asthma cardiale, KHK) sorgfältig abgrenzen.',
      '• Notarztindikation & Recht (§ 2a / § 4 Abs. 2 Nr. 1c NotSanG) [richtig: § 4 Abs. 2 Nr. 2c NotSanG]: NA-Nachforderung zwingend bei schwerem/lebensbedrohlichem Anfall, Silent Chest, Hypoxie trotz Therapie, NIV-Indikation, fehlendem Ansprechen auf inhalative Therapie, symptomatischer Tachykardie (KI) oder Kindern mit schwerer Atemnot.',
      '**Eigenverantwortliche Maßnahmen bis NA-Eintreffen:** Basismaßnahmen, O₂, i.v.-Zugang, Salbutamol, Ipratropium, Prednisolon nach SAA/BPR 2025.',
      '**RED FLAGS & PRÜFUNGS-FALLSTRICKE:**',
      '1. Silent Chest (Silent Lung): Fehlendes Atemgeräusch bedeutet KEINE Besserung, sondern totale Erschöpfung und maximale Obstruktion – akute Erstickungsgefahr!',
      '2. Tachykardie → Bradykardie: Ein Abfall der Herzfrequenz beim schwer dyspnoischen Asthmatiker ist ein Präfinalzeichen schwerster Hypoxie (sofortige Reanimationsbereitschaft!).',
      '3. Dynamische Überblähung (DPH) & Auto-PEEP unter Beatmung: Bei Beatmung mit zu hoher Frequenz/zu kurzem Exspirium staut sich Luft an → intrathorakaler Druck steigt → venöser Rückstrom bricht zusammen (RR-Sturz auf 50/20 mmHg). Sofortmaßnahme: Disconnection-Manöver (Beatmungsschlauch vom Tubus trennen + manuelle Thoraxkompression für 20–30 s), dann mit AF 6–8/min und I:E 1:3 bis 1:4 beatmen!',
      '4. Pneumothorax-Check vor NIV: Vor CPAP/NIV zwingend Seitengleichheit des Atemgeräuschs prüfen (10-for-10 Time-Out), da Überdruck einen einfachen Pneumothorax sofort in einen Spannungspneumothorax konvertiert!'
    ] },
    { h: 'Block 1 · 8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Einsatztaktik & Zielklinik:** Zügige respiratorische Stabilisierung vor Ort (Situp-/Kutschersitz, Inhalation, O₂); Patient keinesfalls selbst laufen lassen (O₂-Bedarf steigt!). Jeder medikamentös behandelte Asthmaanfall bedarf der klinischen Abklärung. Zielklinik: Zentrale Notaufnahme mit Intensivstation und Beatmungskapazität (bei schwerer Hypoxie/NIV-Indikation Anmeldung als nicht-traumatologischer Schockraum).',
      '**Muster-Übergabe (ISBAR):**',
      '**I:** NotSan Müller, RTW 1/83-1 – Übergabe Frau L., 29 Jahre.',
      '**S:** Schwerer akuter Asthmaanfall mit initialer Hypoxie und Sprechdyspnoe.',
      '**B:** Bekanntes allergisches Asthma, seit 3 Tagen Atemwegsinfekt, heute 3 wirkungslose Hübe eigenes Salbutamol-Spray.',
      '**A:** Initial AF 28/min, SpO₂ 86%, HF 124/min SR, beidseits Giemen. Nach Kutschersitz, 6 l O₂, 2,5 mg Salbutamol + 0,5 mg Ipratropium inh. sowie 80 mg Prednisolon i.v. nun AF 20/min, SpO₂ 95%, deutliche Besserung.',
      '**R:** Weiterführende Überwachung, ggf. BGA und stationäre Abklärung in der ZNA empfohlen.'
    ] },
    { h: 'Block 1 · 9. Fachlicher Prüfungs-Check & verwendete Quellen', t: [
      '• Frage 1 (Pharmakodynamik): Über welche intrazellulären Signalkaskaden vermitteln Salbutamol und Ipratropiumbromid ihre bronchodilatatorische Wirkung, und warum führt ihre Kombination zu einem überadditiven Effekt?',
      '• Frage 2 (Pathophysiologie & Pharmakologie): Warum tritt bei einem schweren, beatmungspflichtigen Asthmaanfall häufig ein plötzlicher, dramatischer Blutdruckabfall auf (Auto-PEEP / dynamische Überblähung), und warum muss Prednisolon trotz seiner genomischen Latenz von 30–60 Minuten bereits präklinisch so früh wie möglich verabreicht werden?',
      '**Hinweis:** Die ausführlichen Musterlösungen zu diesen Verständnisfragen finden sich im Lösungsteil der separaten Prüfungsfragen-PDF zu Block 1.',
      '**Verwendete Quellen**',
      '• SAA/BPR 2025 (6-Länder-Arbeitsgruppe der ÄLRD, Stand: 30.04.2025): BPR Bronchialobstruktion (S. 123–124); BPR Dyspnoe (S. 96–97); BPR Basismaßnahmen & Instabilitäten (S. 73–76); SAA Salbutamol (S. 67); SAA Ipratropiumbromid (S. 58); SAA Prednisolon (S. 66); SAA Epinephrin (S. 49); SAA Sauerstoff (S. 68); SAA Nichtinvasives CPAP/NIV (S. 28); SAA i.v.-Zugang (S. 21); Handreichung Patientenanmeldung (S. 81–84).',
      '• Buch der Weisen / 00_Gesamtuebersicht (SAA/BPR 2025 Kompendium): Block 3 Respiratorische Notfälle (Pharmakologie, Kollisionsregeln, DHP/Auto-PEEP).',
      '• Notfallsanitäter – Retten (Thieme, Kap. 23): Respiratorische Notfälle, Asthma bronchiale & Status asthmaticus (S. 552–560), Schweregradeinteilung (Tab. 23.13), Abgrenzung COPD (Tab. 23.12).',
      '• Notfallsanitäter Heute (Elsevier, Kap. 28 & 35) & Prüfungswissen Notfallsanitäter (Kap. 3.2.1 & 5.5): Pathogenese, besondere Patientengruppen (Kinder, Schwangere), Schockraumkriterien (Tab. 43.5) und Übergabeschema ISBAR.'
    ] },
    { h: 'Block 2 · 1. Status asthmaticus: Krankheitsbild & Pathophysiologie', t: [
      '**Definition (Status asthmaticus):** Als Status asthmaticus bezeichnet man eine trotz adäquater Bronchodilatator-Therapie schwer zu durchbrechende, lebensbedrohliche Asthmaexazerbation (Lehrbuchdefinitionen: > 12 Stunden bzw. mindestens 24 Stunden anhaltend; in neueren Klassifikationen auch unter dem Begriff „lebensbedrohlicher Asthmaanfall“ zusammengefasst). Es handelt sich um einen akut vital bedrohlichen Notfall mit zwingender intensivmedizinischer Überwachungspflicht.',
      '**Pathophysiologische Eskalationskaskade:** Die Asthma-Trias (Bronchospasmus der glatten Muskulatur, Schleimhautödem und Hyper-/Dyskrinie mit zähem Sekret) verengt das Bronchiallumen extrem. Nach dem Hagen-Poiseuille-Gesetz steigt der Atemwegswiderstand bei Halbierung des Radius um das 16-Fache. Während die Inspiration durch die Atemhilfsmuskulatur noch aktiv erzwungen werden kann, kollabieren die kleinen Atemwege während der passiven Exspiration (Ventilmechanismus). Es resultiert massives Air-Trapping mit progredienter dynamischer Lungenüberblähung (DPH).',
      '• Hämodynamische Dekompensation (Obstruktiver Schock): Durch die zunehmende Überblähung steigt der intrathorakale Druck (intrinsischer PEEP / Auto-PEEP) stark an. Dies komprimiert die Hohlvenen (V. cava), drosselt den venösen Rückstrom zum rechten Herzen, erhöht den pulmonalvaskulären Widerstand und führt zur akuten Rechtsherzbelastung bis zum kardiogen-obstruktiven Schock (Blutdruckabfall, Pulsus paradoxus).',
      '• **Ventilatorische Erschöpfung & CO₂-Narkose:** Die enorme Atemarbeit gegen die hohen Strömungswiderstände erschöpft die Atemmuskulatur (Atempumpe). Die Atmung wird flach und ineffektiv (Rapid Shallow Breathing -> Bradypnoe). Das entstehende CO₂ kann nicht mehr abgeatmet werden: Es folgt eine Hyperkapnie (PaCO₂ > 45 mmHg) mit respiratorischer Azidose, Vigilanzminderung bis zum Koma (CO₂-Narkose) und schließlich zum hypoxischen Herz-Kreislauf-Stillstand.'
    ] },
    { h: 'Block 2 · 2. Anamnese & Schemata (SAMPLER / OPQRST / Scores)', t: [
      'Bei schwerer Sprechdyspnoe erfolgt die Anamnese fokussiert über Angehörige oder in kurzen Ja/Nein-Fragen während laufender Basistherapie:',
      '• **SAMPLER-Fokus Eskalation:** S: Seit wann keine Besserung? Erschöpfungszeichen? A: Bekannte Allergene, NSAR/ASS-Unverträglichkeit? M: Wieviele Hübe SABA bereits inhaliert? Kortison-Dauertherapie? Cave Betablocker (z. B. Metoprolol): schwächen β₂-Mimetika ab und sind bei Asthma absolut kontraindiziert! P: Frühere Intensivaufenthalte oder Intubationen wegen Asthma? (Hochrisikofaktor für letalen Verlauf!), Schwangerschaft?, COPD-Mischbild (ACOS)? L/E: Infekt als Trigger, plötzliche Kälte, Allergenkontakt, Non-Compliance?',
      '• **Verbindliche Schemata & Scores:** <c>ABCDE (Fokus A/B und C-Rückwirkung), Pädiatrisches Beurteilungsdreieck (PBD) bei Kindern binnen 15–30 s ohne Körperkontakt (Aussehen, Atemarbeit, Hautdurchblutung), NEWS2 (Atemfrequenz ≥ 25 = 3 Pkt.; SpO₂-Skala 2 nur bei chronischer Hyperkapnie/ACOS!), GCS (Abfall < 15 als Warnzeichen der CO₂-Narkose) sowie das 10-for-10 Time-Out vor jeder Überdruckbeatmung (CPAP/NIV/Intubation).'
    ] },
    { h: 'Block 2 · 3. Symptome & Diagnostik im Status asthmaticus', t: [
      '(Im PDF: Tabelle Bereich · Befunde beim lebensbedrohlichen Anfall / Status asthmaticus · Präklinische Diagnostik & Bewertung.)',
      '• **A / B – Atmung:** Unfähigkeit zu sprechen, Orthopnoe, frustrane/flache oder paradoxe thorakoabdominale Atmung, sichtbare Erschöpfung, zentrale Zyanose, Silent Chest (Silent Lung). · Auskultation im Seitenvergleich (fehlendes AG beidseits = Silent Chest; einseitig = Pneumothorax-Verdacht!), SpO₂ < 92 %, PEF < 33 % (falls patienteneigen vorhanden).',
      '• **C – Kreislauf:** Initial Sinustachykardie (> 110–120/min) & Hypertonie; im Verlauf Pulsus paradoxus, Hypotonie, obere Einflussstauung; Präfinal: Umschlag in Bradykardie! · 6-/12-Kanal-EKG (Rechtsherzbelastung? Ausschluss ACS/Arrhythmie als KI für Salbutamol), enge NIBP-Messung (1–3 min), Rekapillarisierungszeit.',
      '• **D / E – Neuro / Meta:** Unruhe, Todesangst; Umschlag in Agitiertheit, Verwirrtheit, Somnolenz bis Koma (CO₂-Narkose). Warmschweißigkeit. · GCS-Verlauf, etCO₂-Messung (auch bei Spontanatmung/NIV; Cave: arterio-endexspiratorische Differenz bei schwerer Obstruktion oft deutlich erhöht!), BGA klinisch (PaCO₂ > 45 mmHg).'
    ] },
    { h: 'Block 2 · 4. Differentialdiagnostik (Abgrenzung im Eskalationsfall)', t: [
      '(Im PDF: Tabelle Krankheitsbild · Leitsymptome & Abgrenzung zum Status asthmaticus · Entscheidende Therapiekonsequenz (SAA/BPR 2025).)',
      '• **AECOPD:** Meist > 50 J., Raucher, Fassthorax, chronischer Husten/Auswurf, schleichender Infektbeginn, nicht voll reversibel. · Ziel-SpO₂ strikt 88–92 % (Vermeidung CO₂-Narkose durch Wegfall hypox. Atemantrieb, Euler-Liljestrand & Haldane-Effekt). Frühzeitig NIV (CPAP/ASB).',
      '• **Spannungspneumothorax:** Plötzlicher Thoraxschmerz, einseitig aufgehobenes AG, hypersonorer Klopfschall, gestaute Halsvenen, obstruktiver Schock. Kann unter Überdruckbeatmung beim Asthmatiker entstehen! · Absolute Kontraindikation für CPAP/NIV! Sofortige Nadeldekompression (> 8 cm, Monaldi/Bülau) bzw. Minithorakotomie durch NA.',
      '• **Kardiales Lungenödem:** Ältere/kardiale Patienten, brodelnde feuchte Rasselgeräusche basal aufsteigend (ggf. „Asthma cardiale“ mit Giemen), schaumiges Sputum, Hypertonie. · Herzbettlagerung, CPAP (PEEP 5–10 mbar), Glyceroltrinitrat 0,4 mg s.l. + Furosemid 20 mg i.v. (bei RR ≥ 100 mmHg). Keine unnötige VEL!',
      '• **LAE / Anaphylaxie / Pseudokrupp (Kind):** LAE: Perakute Dyspnoe, atemabh. Schmerz, freie Lunge! Anaphylaxie: Haut/Schleimhaut + Schock. Pseudokrupp: Kind < 3–6 J., bellender Husten, insp. Stridor. · LAE: Hochdosis-O₂ [BPR LAE: O₂ bedarfsgerecht], Heparin (Wells ≥ 5 & sPESI ≥ 1). Anaphylaxie: Epinephrin 0,5 mg i.m. sofort! Pseudokrupp: Epinephrin 4 mg inh. + Prednison 100 mg rektal [SAA: Prednisolon 100 mg rektal].'
    ] },
    { h: 'Block 2 · 5. Eskalationstherapie, Beatmung & Medikamente (Vorrang SAA/BPR 2025)', t: [
      '**Basismaßnahmen & Sauerstoff:** Aufrechte Sitzhaltung (Kutschersitz) bei wachen Patienten; bei Schwangeren ab 20. SSW 15–30°-Linksseitenlage/Sitzposition. O₂-Gabe 2–6 l/min (Ziel-SpO₂ > 92%; Schwangere > 95%; ACOS/COPD 88–92%). Absaugbereitschaft (Hypersalivation unter Esketamin!), kein Selbstlaufen lassen.',
      '• CPAP / Nichtinvasive Beatmung (NIV) nach SAA CPAP/NIV (S. 28) & BPR Bronchialobstruktion (S. 123–124): Indiziert bei Versagen der medikamentösen Therapie / ventilatorischer Erschöpfung.',
      '**Voraussetzung:** 10-for-10 Time-Out (Pneumothorax ausgeschlossen!). Absolute KI: Bewusstlosigkeit, fehlende Spontan-/Schnappatmung, Spannungspneumothorax, Atemwegsverlegung, Erbrechen/Ileus/GI-Blutung, Gesichtsschädeltrauma, hämodynamische Instabilität (RRsyst < 90 mmHg), Maskenintoleranz. Starteinstellung (Kollisionshinweis SAA 2025): Im BPR Bronchialobstruktion: FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar (Steigerung PS auf 8–12 mbar, PEEP auf 5–7 mbar); in der allgemeinen SAA CPAP/NIV: FiO₂ 1,0, PEEP 5 mbar, PS 0 mbar -> Steigerung PEEP 5–10 mbar, PS 5–12 mbar (Ziel-AZV 6–8 ml/kg Idealgewicht, etCO₂ 35–45 mmHg). Maske zunächst von Hand aufsetzen, erst bei Toleranz Gurte fixieren.',
      '• Endotracheale Intubation & Beatmung (Ultima Ratio durch NA): ETI liegt gemäß BPR Atemwegsmanagement (S. 80–81) nicht im Kompetenzbereich des NotSan. Indikation bei SpO₂ < 92% trotz NIV, Vigilanzverlust/Koma, Hyperkapnie, Atemstillstand oder Maskenintoleranz. Einstellungen bei Status asthmaticus: Druckkontrollierte Beatmung (PCV/BIPAP) (volumenkontrollierte Beatmung kontraindiziert wegen Spitzendruck/Auto-PEEP!), niedrige Atemfrequenz 6–10/min (Low Frequency Ventilation), verlängertes Exspirium I:E 1:3 bis 1:4, Ziel-Tidalvolumen 4–6 ml/kg KG Idealgewicht, P_insp kurzfristig bis 40 mbar tolerierbar. Immer PEEP-Ventil am Beatmungsbeutel bereithalten!',
      '(Im PDF: Tabelle Wirkstoff (SAA / NA) · Indikation & Mechanismus · Kontraindikationen · Dosierung & Applikation (SAA/BPR 2025) · UAW & Eskalationshinweis.)',
      '• **Salbutamol (SAA S. 67):** Bronchialobstruktion; SABA (β₂ → cAMP ↑ → Bronchodilatation). · Überempfindlichkeit; sympt. Tachykardie / Tachyarrhythmie; Alter < 4 J. · > 12 J.: 2,5 mg inh. | 4–12 J.: 1,25 mg inh. (Vernebler 6–8 l O₂/min). 1× Wdh. nach 10 min. · Tachykardie, Tremor, Hypokaliämie, Wehenhemmung (Lehrbuch teils 5 mg → SAA: 2,5 mg!).',
      '• **Ipratropiumbromid (SAA S. 58):** Kombination mit Salbutamol; SAMA (M₁/M₃-Blockade). · Überempfindlichkeit (Atropin); sympt. Tachykardie; Engwinkelglaukom; < 6 J. · > 12 J.: 0,5 mg inh. | 6–12 J.: 0,25 mg inh. Wdh. nach 30 min. Maske dicht (Augenschutz!). · Mundtrockenheit, Mydriasis/Glaukomanfall bei Augenkontakt, Harnverhalt.',
      '• **Prednisolon (SAA S. 66):** Entzündungshemmung, Ödemrückgang, β₂-Permissivität. · Überempfindlichkeit (vitaler Notfall: keine abs. KI). · > 12 J.: 80 mg i.v. | ≤ 12 J.: 2 mg/kg i.v. (max. 80 mg) oder 100 mg rektal. · Genomische Latenz 30–60 min (frühe Effekte 10–20 min) → frühestmöglich geben!',
      '• **Epinephrin (SAA S. 49):** Bronchialobstruktion < 4 J. (BPR); Pseudokrupp; Anaphylaxie. · Keine bei vitaler Bedrohung. · Kind < 4 J. / Pseudokrupp: 4 mg unverdünnt inh. (Wdh. nach 10 min). · Tachykardie, Hypertonie, Blässe, Tremor. Engmaschige Pulskontrolle beim Kleinkind.',
      '• **Reproterol (NA-Eskalation):** Systemisches β₂-Mimetikum bei Versagen der Inhalation. · Schwere Tachyarrhythmie, frischer Myokardinfarkt. · Erw.: 0,09 mg langsam i.v. (Wdh. nach 10 min) bzw. Perfusor. Kind: 1,2 µg/kg (1 µg/kg) i.v. · Starke Tachykardie, HRST, Tremor. Alternativ: Terbutalin 0,25–0,5 mg s.c.',
      '• **Magnesiumsulfat (NA-Eskalation):** Lebensbedrohlicher Anfall; Relaxierung glatter Bronchialmuskulatur. · Ausgeprägte Bradykardie, AV-Block. · Erw.: 2 g i.v. als Kurzinfusion über 20 min (CPR: 10 min). Kind: 50 mg/kg (max. 2 g) i.v. · Blutdruckabfall, Bradykardie, Wärmegefühl. Inh. 1 ml + 3 ml NaCl möglich.',
      '• **Esketamin + Midazolam (NA):** RSI/Narkose im Status asthmaticus (eigenständige Bronchodilatation). · Hypertonie > 180/100, ACS, ICP-Anstieg, Schwangerschaft. · Esketamin 0,5–1 mg/kg i.v. (Ketamin 2 mg/kg) + Midazolam 0,1–0,2 mg/kg + Rocuronium 1 mg/kg. · Hypersalivation (Absaugung!), Albträume (daher Midazolam). Alternativ: Propofol 1–2 mg/kg.',
      '**Re-Evaluation:** Kontinuierliche Kontrolle (alle 5 min bzw. unter NIV fortlaufend) von Atemfrequenz, SpO₂, etCO₂ (Ziel 35–45 mmHg; bei schwerem Status permissive Hyperkapnie unter Klinikabsprache), Auskultation (Rückkehr des Atemgeräuschs bei Silent Chest als Therapieerfolg!), Vigilanz und Blutdruck (Ausschluss Auto-PEEP / Spannungspneumothorax).'
    ] },
    { h: 'Block 2 · 6. Behandlungsablauf als Flussdiagramm (Eskalation SAA/BPR 2025)', t: [
      '(Im PDF: Flussdiagramm; Blau = Start/Transport, Grün = SAA/Medikament, Orange = Entscheidung/Check, Rot = Warnung/Notarzt/Eskalation.) Die Schritte:',
      '• **START: Status asthmaticus** → <c>ABCDE, Kutschersitz, O₂ 2–6 l, Ziel-SpO₂ > 92 % (> 95 % Schwangerschaft).',
      '• **Sympt. Tachykardie / KI? oder Alter < 4 Jahre?** JA → Warnung / Alternative: < 4 J. Epinephrin 4 mg inh.; Tachykardie: KEIN Salbutamol → NA! NEIN → SAA-Kombination + Steroid (frühzeitig!): > 12 J. Salbutamol 2,5 mg + Ipratropium 0,5 mg inh.; i.v.-Zugang + Prednisolon 80 mg i.v. (≤ 12 J. 2 mg/kg).',
      '• **Besserung nach Inhalations-/Steroidgabe?** JA → Stabilisierung, Monitoring, Re-Evaluation, Transport in ZNA. NEIN → 10-for-10 Time-Out & NIV-Check: seitengleiches AG? (kein Pneu!) wach/kooperativ? RR ≥ 90?',
      '• **NIV möglich** → SAA CPAP/NIV (BPR 2025): FiO₂ 0,4–1,0 | PEEP 3 (5) mbar | PS 5 → 8–12 mbar | PEEP 5–7. **Abbruch** → NA-Eskalation (Status): Reproterol 0,09 mg i.v. (NA), MgSO₄ 2 g i.v. / 20 min (NA).',
      '• **Erschöpfung / SpO₂ < 92 %** → Ultima Ratio: RSI & Beatmung (NA): Esketamin + Midazolam + Relaxans; PCV/BIPAP | AF 6–10/min | I:E 1:3–1:4 | VT 4–6 ml/kg.',
      '• **RR-Sturz – Notfall: Auto-PEEP / DPH / Spannungspneu:** 1. Disconnection-Manöver (20–30 s + Thoraxkompression); 2. Seitenvergleich → ggf. Nadeldekompression!'
    ] },
    { h: 'Block 2 · 7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Kinder & Säuglinge:** Kleine FRK bei doppeltem O₂-Verbrauch (6–8 ml/kg/min) -> rasche Hypoxie; HZV rein frequenzabhängig (Bradykardie = sofortiger Kreislaufkollaps!). Ersteinschätzung via PBD. Altersstaffelung BPR Bronchialobstruktion: < 4 J.: Epinephrin 4 mg inh.; 4–6 J.: Salbutamol 1,25 mg inh.; 6–12 J.: Salbutamol 1,25 mg + Ipratropium 0,25 mg inh.; Prednisolon ≤ 12 J.: 2 mg/kg i.v. (max. 80 mg) oder 100 mg rektal. Bei Kindern droht durch O₂ kein Verlust des Atemantriebs -> großzügig O₂ bei Hypoxie; Kind auf Schoß der Eltern beruhigen! Tubusgröße (NA): (Alter / 4) + 3,5 (cuffed).',
      '• **Schwangere:** Ab der 20. SSW droht in Rückenlage das Vena-cava-Kompressionssyndrom -> konsequente Sitz- bzw. 15–30°-Linksseitenlage. Da die Plazentaperfusion rein druckpassiv ohne Autoregulation erfolgt, führen mütterliche Hypotonie und Hypoxie sofort zur fetalen Azidose. Ziel-SpO₂ > 95%! Salbutamol/Ipratropium/Prednisolon nach strenger Nutzen-Risiko-Abwägung (Salbutamol wirkt wehenhemmend); Esketamin ist laut SAA/Lehrbuch in der Schwangerschaft kontraindiziert.',
      '• **Geriatrie & Multimorbide:** Häufiges Mischbild aus Asthma und COPD (ACOS -> Ziel-SpO₂ 88–92% beachten). Vormedikation mit Betablockern schwächt β₂-Mimetika ab (umgekehrt ist Metoprolol bei Asthma absolut kontraindiziert!). Kardiale Begleiterkrankungen (Asthma cardiale, KHK) abgrenzen.',
      '• Notarztindikation & Recht (§ 2a NotSanG): Zwingende NA-Nachforderung bei Status asthmaticus, Silent Chest, fehlendem Ansprechen auf Inhalation, NIV-Indikation, symptomatischer Tachykardie (SAA-KI), schwerer Atemnot beim Kind sowie zur Intubation/Narkose (ETI außerhalb der NotSan-Regelkompetenz).',
      '**Eigenverantwortliche Maßnahmen bis NA-Eintreffen:** Basis/O₂, i.v.-Zugang, Salbutamol/Ipratropium/Epinephrin/Prednisolon sowie ggf. CPAP/NIV nach SAA/BPR 2025.',
      '**RED FLAGS & PRÜFUNGS-FALLSTRICKE:**',
      '1. Dynamische Überblähung (DPH) & Auto-PEEP unter Beatmung: Bei zu hoher AF oder zu kurzem Exspirium staut sich Luft in den Alveolen -> intrathorakaler Druck steigt -> venöser Rückstrom bricht zusammen -> Blutdrucksturz auf z. B. 50/20 mmHg! Sofortmaßnahme: Disconnection-Manöver (Beatmungsschlauch vom Tubus trennen + manuelle Thoraxkompression für 20–30 s zum Entweichen der gefangenen Luft), danach Beatmung mit AF 6–8/min und I:E 1:3 bis 1:4!',
      '2. 10-for-10 Time-Out vor CPAP/NIV: Zwingend Seitengleichheit des Atemgeräuschs prüfen! Überdruckbeatmung konvertiert einen einfachen Pneumothorax binnen Sekunden in einen letalen Spannungspneumothorax.',
      '3. Silent Chest & Tachykardie-Umschlag in Bradykardie: Silent Chest = totale Erschöpfung/maximale Obstruktion (keine Besserung!). Abfallende HF = Präfinalzeichen schwerster Hypoxie (sofortige Reanimationsbereitschaft!).',
      '4. Keine Volumenschwemme: Frühere Empfehlungen zu großen Infusionsmengen zur Sekretverflüssigung sind bei drohender Rechtsherzbelastung/obstruktivem Schock kritisch bzw. kontraindiziert!'
    ] },
    { h: 'Block 2 · 8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Taktik & Zielklinik:** Zügige respiratorische Stabilisierung vor Ort (Sitzlagerung, Inhalation, ggf. CPAP/NIV), Patient keinesfalls selbst laufen lassen. Bei Status asthmaticus, NIV-Pflichtigkeit oder Intubation erfolgt die Anmeldung als nicht-traumatologischer Schockraum bzw. direkte Übernahme auf eine Intensivstation mit Beatmungskapazität (bei Kindern: Kinderklinik mit pädiatrischer Intensivstation).',
      '**Muster-Übergabe (ISBAR):** I: NotSan Weber, RTW 3/83-1 / NEF 3/82-1 – Übergabe Herr K., 34 Jahre. S: Status asthmaticus mit respiratorischer Erschöpfung, initial Silent Chest und SpO₂ 81%, aktuell intubiert/beatmet. B: Bekanntes allergisches Asthma, seit 14 Stunden zunehmende Dyspnoe ohne Ansprechen auf Eigenmedikation. A: Nach 2,5 mg Salbutamol + 0,5 mg Ipratropium inh. und 80 mg Prednisolon i.v. fehlende Besserung; nach 2 g MgSO4 i.v. und Esketamin/Midazolam-RSI durch NA nun druckkontrolliert beatmet (AF 8/min, I:E 1:3,5, SpO₂ 94%, etCO₂ 52 mmHg, RR 115/70 mmHg nach Ausschluss Auto-PEEP/Pneu). R: Sofortige Übernahme auf die Intensivstation, BGA-Kontrolle und Fortführung der Bronchodilatation empfohlen.'
    ] },
    { h: 'Block 2 · 9. Fachlicher Prüfungs-Check & verwendete Quellen', t: [
      '**Verständnisfrage 1 (Atemmechanik & Beatmungsphysiologie):** Warum ist bei einem intubierten Patienten im Status asthmaticus eine volumenkontrollierte Beatmung kontraindiziert, und weshalb müssen eine niedrige Atemfrequenz (6–10/min) sowie ein stark verlängertes Exspirium (I:E 1:3 bis 1:4) gewählt werden?',
      'Verständnisfrage 2 (Besondere Patientengruppen & SAA/BPR 2025): Warum sieht der BPR Bronchialobstruktion 2025 bei Kindern unter 4 Jahren eine Vernebelung von 4 mg Epinephrin statt Salbutamol/Ipratropium vor, und weshalb gilt bei Schwangeren mit schwerem Asthma ein erhöhtes SpO₂-Ziel (> 95%) bei strenger Vermeidung der Rückenlage?',
      '**Hinweis:** Die ausführlichen Musterlösungen finden sich im Lösungsteil der separaten Prüfungsfragen-PDF zu Block 2.',
      '**Verwendete Quellen**',
      '• SAA/BPR 2025 (6-Länder-AG der ÄLRD, Stand: 30.04.2025): BPR Bronchialobstruktion (S. 123–124); BPR Dyspnoe (S. 96–97); BPR Atemwegsmanagement (S. 79–81); SAA Nichtinvasives CPAP/NIV (S. 28); SAA Salbutamol (S. 67); SAA Ipratropiumbromid (S. 58); SAA Prednisolon (S. 66); SAA Epinephrin (S. 49); SAA Sauerstoff (S. 68); SAA Esketamin (S. 50); SAA Midazolam (S. 61).',
      '• Buch der Weisen / 00_Gesamt_Krankheitsbilder: Block 3 Respiratorische Notfälle (DPH/Auto-PEEP, 10-for-10 Time-Out, Kollisionsregeln) & Block 6 Pädiatrie/Gynäkologie (PBD, feto-maternale Physiologie).',
      '• Notfallsanitäter – Retten (Thieme, Kap. 23): Akuter Asthmaanfall & Status asthmaticus (S. 552–560), NIV-Einstellungen (Tab. 23.10–23.11), Reproterol, Magnesiumsulfat, Propofol/Ketamin.',
      '• Notfallsanitäter Heute (Elsevier, Kap. 19, 20, 28, 35) & Prüfungswissen Notfallsanitäter (Kap. 2, 3, 5, 11): Beatmung bei schwerem Asthma (AF 6–10/min, I:E 1:3–1:4, VT 4–6 ml/kg), Pharmakologie (Esketamin, MgSO4, Reproterol), Pädiatrie (PBD, Tubusformel) & ISBAR-Übergabe.'
    ] }
  ],
  faelle_kurz: {
    c1: 'Frau K., 34 J., 68 kg, Bürogebäude, NEF 18 min entfernt: nach Betreten eines verstaubten Archivs seit 45 min zunehmende Luftnot, **6 Hübe Salbutamol** ohne Wirkung; allergisches Asthma (Hausstaubmilbe, Katze), Budesonid/Formoterol unregelmäßig. Kutschersitz, Lippenzyanose, **nur einzelne Wörter**. AF 29, **SpO₂ 87 %**, HF 126 (Sinustachykardie), RR 145/85, GCS 15, lautes Giemen beidseits. **Twist nach 12 min:** AF 10, **Silent Chest**, GCS 11, SpO₂ 81 %, etCO₂ 58; nach RSI und Beatmung (AF 18, I:E 1:1,5) **RR 55/30**.',
    e1: 'Herr B., 38 J., 80 kg: seit gestern Infekt und Dyspnoe, heute **> 10 Hübe Salbutamol** ohne Effekt, allergisches Asthma. Bettkante, Kutschersitz, einzelne Worte, periorale Zyanose. AF 34, Einziehungen, Giemen beidseits gleich, **SpO₂ 83 %**, HF 126 (Sinustachykardie), RR 155/95, GCS 15. **Twist:** unter Inhalation und CPAP/NIV kurz SpO₂ 91 %, dann **GCS 8**, AF 9, **Silent Chest**, SpO₂ 78 %; nach RSI durch den NA **RR 55/25** mit steilen Beatmungsdrücken.'
  },
  karten: [
    { n: 'b1', typ: 'Warum-Frage', q: 'Erkläre die Asthma-Trias und begründe mit Hagen-Poiseuille und den Kaliberschwankungen der Bronchiolen, warum beim Asthmaanfall vor allem die Ausatmung behindert ist und Air-Trapping entsteht.',
      a: ['**Trias:** Bronchospasmus, Schleimhautödem, Hyper- / Dyskrinie.',
        '**Hagen-Poiseuille:** R ∝ 1/r⁴ – halber Radius = **16-facher** Widerstand.',
        'Bronchiolen weiten sich bei der Inspiration (negativer Pleuradruck) und verengen sich bei der Exspiration → verengte Atemwege kollabieren vorzeitig → Luft bleibt gefangen (**Air-Trapping**, dynamische Überblähung).'],
      lang: [
        '**Asthma-Trias:** (1) Bronchospasmus (Kontraktion der glatten Bronchialmuskulatur), (2) Bronchialschleimhautödem (entzündliche Schwellung der Bronchialwand) und (3) Hyper- und Dyskrinie (vermehrte Bildung eines zähen, kaum abhustbaren Sekrets).',
        '**Hagen-Poiseuille-Gesetz:** Der Strömungswiderstand R verhält sich umgekehrt proportional zur vierten Potenz des Radius (R ∝ 1/r⁴). Bereits eine Halbierung des Bronchiolenradius (z. B. durch Ödem, Schleim und Spasmus) steigert den Atemwegswiderstand um das 16-Fache!',
        '**Warum primär Exspiration behindert ist:** Physiologisch erweitern sich die intrathorakalen Bronchiolen während der Inspiration (durch den negativen Pleuradruck) und verengen sich während der Exspiration. Bei vorgeschädigten, entzündlich verengten Atemwegen kollabieren die kleinen Bronchiolen bei forcierter Ausatmung vorzeitig. Die eingeatmete Luft kann nicht vollständig entweichen (Air-Trapping), wodurch Residualvolumen und funktionelle Residualkapazität steigen (dynamische Überblähung).'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Grenze den schweren vom lebensbedrohlichen Asthmaanfall nach Sprechen, AF, HF, Vigilanz, Auskultation, SpO₂ und PEF ab – und warum ist der Umschlag von Tachykardie in Bradykardie ein Präfinalzeichen?',
      a: ['**Schwer:** einzelne Wörter, **AF > 25**, **HF > 110**, agitiert, lautes Giemen, PEF < 55 %.',
        '**Lebensbedrohlich:** kein Sprechen, Vigilanz ↓, **Silent Chest**, flache / paradoxe Atmung, Zyanose, **SpO₂ < 92 %**, Bradykardie / Hypotonie, PEF < 33 %.',
        'Bradykardie = kritische myokardiale Hypoxie und Erschöpfung → **Kreislaufstillstand droht**, Reanimationsbereitschaft.'],
      lang: [
        '**Schwerer Asthmaanfall:** Sprechdyspnoe (nur einzelne Wörter), AF > 25/min, HF > 110/min, agitiert/unruhig, atemerleichternde Haltung (Kutschersitz), lautes in- und exspiratorisches Giemen, SpO₂ erniedrigt (aber meist noch > 92% bzw. < 92% je nach Lehrbuchtabelle), PEF < 55%.',
        '**Lebensbedrohlicher Asthmaanfall:** Kein Sprechen möglich, Vigilanzminderung (verwirrt, schläfrig, komatös), Silent Chest (fehlendes Atemgeräusch), flache oder paradoxe Atmung, Orthopnoe, Zyanose, SpO₂ < 92%, Bradykardie oder Hypotonie, PEF < 33%.',
        '**Präfinalzeichen Tachykardie → Bradykardie:** Initial kompensiert der Körper die Hypoxie und Atemarbeit sympathoadrenerg mit einer Tachykardie. Schlägt diese in eine Bradykardie um, ist dies Ausdruck einer kritischen myokardialen Hypoxie und Erschöpfung – ein Herz-Kreislauf-Stillstand steht unmittelbar bevor (sofortige Reanimationsbereitschaft!).'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Grenze den Asthmaanfall von AECOPD, Asthma cardiale und LAE ab und begründe, warum nach BPR bei COPD 88–92 %, bei Asthma aber SpO₂ > 92 % angestrebt wird.',
      a: ['**Asthma:** jung, Intervalle, Trigger, reversibel, Giemen. **AECOPD:** älter, Raucher, chronisch, nicht reversibel, produktiver Husten.',
        '**Asthma cardiale:** kardiale Anamnese, feuchte Rasselgeräusche. **LAE:** perakut, freie Lunge, atemabhängiger Schmerz, SIQIII, etCO₂ ↓.',
        'COPD: viel O₂ dämpft den hypoxischen Atemantrieb, hebt die **Euler-Liljestrand**-Vasokonstriktion auf (V/Q ↓) und setzt über den **Haldane-Effekt** CO₂ frei → Hyperkapnie, CO₂-Narkose.'],
      lang: [
        '**Abgrenzung:** (1) Asthma: Meist Beginn in Kindheit/Jugend, anfallsartige Dyspnoe mit beschwerdefreien Intervallen, Trigger (Allergene/Infekt/Kälte), reversible Obstruktion, trockene RGs (Giemen). (2) AECOPD: Meist 5.–6. Lebensdekade, Raucheranamnese, kontinuierliche Belastungsdyspnoe, progredient, nicht voll reversibel, oft produktiver Husten/Infekt. (3) Asthma cardiale (Lungenödem): Meist ältere/kardial vorerkrankte Patienten, Hypertonie oder Schock, feuchte grobblasige Rasselgeräusche (basal aufsteigend) zusätzlich zu evtl. Giemen. (4) LAE: Perakute Dyspnoe, atemabhängiger Thoraxschmerz, persistierende Zyanose trotz O₂, auskultatorisch freie Lunge, S₁Q₃-Typ/RSB, erniedrigtes etCO₂.',
        '**Ziel-SpO₂ (SAA/BPR 2025):** Beim Asthma bronchiale gilt SpO₂ > 92%. Bei der COPD gilt strikt SpO₂ 88–92%, weil unkritische hochdosierte O₂-Gabe den hypoxischen Atemantrieb dämpft, über den Euler-Liljestrand-Mechanismus (Aufhebung der hypoxischen pulmonalen Vasokonstriktion) das V/Q-Mismatch verschlechtert und über den Haldane-Effekt (oxygeniertes Hb bindet weniger CO₂/H⁺) CO₂ ins Plasma verdrängt → akute Hyperkapnie und CO₂-Narkose.'
      ] },
    { n: 'b4', typ: 'Warum-Frage', q: 'Wie wirken Salbutamol und Ipratropium an der Bronchialmuskulatur, warum wirkt ihre Kombination stärker, und welche SAA-Dosen gelten bei > 12 J. für beide und für Prednisolon?',
      a: ['**Salbutamol:** β₂ → Gs → cAMP ↑ → PKA → Ca²⁺ ↓ → Relaxation.',
        '**Ipratropium:** M₁/M₃-Blockade → kein Gq / IP₃ → weniger Ca²⁺, weniger vagaler Spasmus und Dyskrinie.',
        'Zwei unabhängige Signalwege → **überadditiv**.',
        'SAA: **Salbutamol 2,5 mg**, **Ipratropium 0,5 mg** inhalativ, **Prednisolon 80 mg i.v.** (Lehrbuch teils 5 mg / 100–250 mg).'],
      lang: [
        '**Salbutamol (SABA):** Stimuliert β₂-Adrenozeptoren → Aktivierung des G_s-Proteins → Adenylylcyclase ↑ → cAMP ↑ → Proteinkinase A (PKA) ↑ → Senkung des intrazellulären Ca²⁺ und Hemmung der Myosin-Leichtketten-Kinase (MLCK) → rasche Relaxation der glatten Bronchialmuskulatur.',
        '**Ipratropiumbromid (SAMA):** Kompetitiver Antagonist an muskarinergen M₁/M₃-Rezeptoren → Blockade des G_q-Proteins → Hemmung der Phospholipase C (PLC) → kein IP₃/DAG → verminderte Ca²⁺-Freisetzung aus dem sarkoplasmatischen Retikulum → Aufhebung des vagalen Bronchospasmus und Reduktion der Dyskrinie.',
        '**Überadditiver Synergismus:** Beide Wirkstoffe greifen an zwei unabhängigen Rezeptor- und Second-Messenger-Systemen an (cAMP ↑ aktivierend vs. IP₃/Ca²⁺ ↓ hemmend). Kollisionsregeln SAA/BPR 2025 (Erw. > 12 J.): Verbindlich gelten Salbutamol 2,5 mg inh. (ältere Lehrbücher teils 5 mg), Ipratropiumbromid 0,5 mg inh. und Prednisolon 80 mg i.v. (ältere Lehrbücher oft 100–250 mg).'
      ] },
    { n: 'b5', typ: 'Warum-Frage', q: 'Warum ist Ipratropium bei Engwinkelglaukom kontraindiziert, welche SAA-Altersgrenzen gelten für Salbutamol und Ipratropium, und was folgt aus einer symptomatischen Tachykardie?',
      a: ['Vernebeltes Ipratropium im Auge → Mydriasis → Kammerwinkel verlegt → **Glaukomanfall**; Maske dicht.',
        'Salbutamol **nicht < 4 J.** (dann Epinephrin 4 mg inhalativ über Vernebler); Ipratropium **nicht < 6 J.**',
        'Symptomatische Tachykardie / Tachyarrhythmie = **KI** für beide → keine β₂-Mimetika / kein Ipratropium; Erwachsene: Prednisolon 80 mg i.v., Notarzt.'],
      lang: [
        '**Engwinkelglaukom:** Gelangt vernebeltes Ipratropiumbromid in die Augen, bewirkt die lokale M-Rezeptor-Blockade eine Mydriasis mit Verlegung des Kammerwinkels und Anstieg des Augeninnendrucks (akuter Glaukomanfall). Daher ist Engwinkelglaukom eine absolute KI und die Maske muss dicht sitzen.',
        '**Altersgrenzen (SAA 2025):** Salbutamol keine Anwendung < 4 Jahre (stattdessen Epinephrin 4 mg inh.); Ipratropiumbromid keine Anwendung < 6 Jahre.',
        '**Symptomatische Tachykardie / Tachyarrhythmie:** Laut SAA Salbutamol (S. 67) und SAA Ipratropiumbromid (S. 58) sowie BPR Bronchialobstruktion (S. 123) besteht bei symptomatischer Tachykardie / Tachyarrhythmie eine absolute Kontraindikation (keine Gabe von Salbutamol/Ipratropium durch NotSan; sofortige NA-Nachforderung).'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Schwerer Asthmaanfall bei einer Schwangeren in der 30. SSW und bei einem 3-jährigen Kind: Welche Lagerung und welche Medikamente mit Dosis setzt du jeweils nach BPR Bronchialobstruktion ein?',
      a: ['**Schwangere:** Sitz- oder **15–30°-Linksseitenlage** (Vena-cava-Kompression); Salbutamol / Ipratropium / Prednisolon nach Nutzen-Risiko (SAA: Vorsicht Schwangerschaft; Salbutamol wehenhemmend); SpO₂ > 95 % ist Lehrbuchziel.',
        '**3 Jahre (< 4 J.):** kein Salbutamol / Ipratropium → **Epinephrin 4 mg** vernebeln (Repetition nach 10 min), O₂ 2–6 l/min (SpO₂ > 92 %), **Prednisolon 2 mg/kgKG i.v.** (max. 80 mg) oder **100 mg rektal**; auf dem Schoß der Eltern.'],
      lang: [
        '(a) Schwangere (30. SSW): Ab der 20. SSW droht in Rückenlage das Vena-cava-Kompressionssyndrom → konsequente Sitz- bzw. 15–30°-Linksseitenlagerung. Ziel-SpO₂ laut Fachliteratur bei schwerem Asthma > 95% zur Sicherung der fetalen Oxygenierung. Salbutamol, Ipratropium und Prednisolon nach SAA 2025 streng nach Nutzen-Risiko-Abwägung (Cave: Salbutamol wirkt über β₂-Rezeptoren am Uterus wehenhemmend).',
        '**(b) 3-jähriges Kleinkind (< 4 Jahre):** Nach BPR Bronchialobstruktion 2025 ist bei Kindern < 4 Jahren weder Salbutamol noch Ipratropium freigegeben. Stattdessen erfolgt die Vernebelung von Epinephrin 4 mg pur (Repetition nach 10 min möglich) sowie O₂ 2–6 l/min (Ziel-SpO₂ > 92%) und Prednisolon 2 mg/kgKG i.v. (max. 80 mg) oder 100 mg rektal. Beruhigung auf dem Schoß der Eltern; bei heftiger Abwehr Maske vorsichtig vorhalten (Eltern einbinden).'
      ] },
    { n: 'b7', typ: 'Theorie', q: 'Unter welchen vier Voraussetzungen darf der NotSan nach § 2a NotSanG heilkundlich tätig werden, und welche Komplikation schließt das Team beim „10-for-10 Time-Out“ vor CPAP / NIV per Auskultation aus – warum?',
      a: ['§ 2a: in der Ausbildung **erlernt**, **sicher beherrscht**, zur Abwendung von **Lebensgefahr / wesentlichen Folgeschäden** erforderlich, **kein Notarzt rechtzeitig** verfügbar. Salbutamol / Prednisolon nach SAA laufen dagegen über § 4 Abs. 2 Nr. 2c.',
        '10-for-10: kurzer Team-Check vor Start – **Atemgeräusch seitengleich? Pneumothorax ausgeschlossen?**',
        'Grund: Überdruck macht aus einem einfachen Pneumothorax in Sekunden einen **Spannungspneumothorax**.'],
      lang: [
        '§ 2a NotSanG (4 kumulative Voraussetzungen): (1) Maßnahme in der Ausbildung erlernt, (2) Maßnahme sicher beherrscht, (3) Abwendung einer Lebensgefahr oder wesentlicher Folgeschäden erforderlich und (4) Notarzt (noch) nicht rechtzeitig verfügbar.',
        '**10-for-10 Time-Out vor CPAP/NIV:** Kurzer verbindlicher Team-Check („Ist das Atemgeräusch seitengleich? Ist ein Pneumothorax sicher ausgeschlossen?“). Begründung: Eine Überdruckbeatmung (CPAP/NIV) konvertiert einen unentdeckten einfachen Pneumothorax binnen Sekunden in einen lebensbedrohlichen Spannungspneumothorax.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Wie stufst du Frau K. (34 J.) im Ersteindruck ein, und welche Befunde ordnest du dem <c>ABCDE-Schema zu?',
      a: ['**Sofort kritisch:** führendes B-Problem (Sprechdyspnoe, Zyanose, Kutschersitz).',
        'B: AF 29, **SpO₂ 87 %**, Giemen / Brummen beidseits, verlängertes Exspirium; C: HF 126, RR 145/85, Rekap < 2 s; D: GCS 15, agitiert, BZ 108; E: 36,8 °C.'],
      lang: [
        '**Ersteindruck:** Sofort kritische Patientin (führendes B-Problem mit Sprechdyspnoe, Zyanose, Orthopnoe/Kutschersitz).',
        '**<c>:** Keine kritische äußere Blutung. A: Obere Atemwege frei, jedoch Sprechdyspnoe. B: Tachypnoe (AF 29/min), SpO₂ 87% unter Raumluft, Lippenzyanose, Kutschersitz, beidseits verlängertes Exspirium mit lautem in-/exspiratorischem Giemen und Brummen. C: Sinustachykardie (HF 126/min), RR 145/85 mmHg, Rekap.-Zeit < 2 s. D: GCS 15, agitiert, BZ 108 mg/dl. E: Temp. 36,8 °C, keine äußeren Verletzungen.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche gezielten Nachfragen stellst du Frau K. (34 J.) zu Eigenmedikation, Infekt und Anaphylaxie?',
      a: ['Wann genau die **6 Hübe Salbutamol**? Heute schon Kortison?',
        'Vorausgehender Infekt (Fieber, Auswurf)?',
        '**Anaphylaxie** ausschließen: Urtikaria, Juckreiz, Schleimhautschwellung, Bauchbeschwerden.',
        'KI: **Glaukom**, bekannte Herzrhythmusstörungen.'],
      lang: [
        'Genaue Erfassung der Eigenmedikation (Wann wurden die 6 Hübe Salbutamol genommen? Wurde heute schon Kortison eingenommen?), Abklärung eines vorangegangenen Atemwegsinfekts (Fieber, Auswurf), gezielter Ausschluss einer Anaphylaxie (Hautausschlag/Urtikaria, Juckreiz, Schleimhautschwellung, abdominelle Beschwerden nach Archivbetreten) sowie Ausschluss einer Kontraindikation (Glaukom, bekannte Herzrhythmusstörungen).'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Welcher Schweregrad liegt bei Frau K. (34 J.) initial vor, und welche Differenzialdiagnosen schließt du mit welchen Befunden aus?',
      a: ['**Schwerer Anfall** mit Übergang zum lebensbedrohlichen: einzelne Wörter, AF 29 > 25, HF 126 > 110, SpO₂ 87 % < 92 %.',
        'Anaphylaxie (keine Haut / Stridor / Hypotonie), Hyperventilation (Hypoxie, Giemen), LAE (Giemen, kein Risiko), Pneumothorax (seitengleich), AECOPD (34 J., Nichtraucherin).'],
      lang: [
        '**Schweregrad:** Initial liegt ein schwerer akuter Asthmaanfall vor (Sprechdyspnoe nur einzelne Wörter, AF 29/min [> 25], HF 126/min [> 110], lautes in-/exspiratorisches Giemen, Kutschersitz, SpO₂ 87% [< 92%] bereits mit Übergangstendenz zum lebensbedrohlichen Anfall).',
        '**Differentialdiagnosen:** Allergische/anaphylaktische Reaktion mit Bronchospasmus (kein Hautausschlag/Stridor/Hypotonie), Hyperventilationssyndrom (ausgeschlossen durch Hypoxie SpO₂ 87% und Giemen), LAE (ausgeschlossen durch lautes Giemen, junge Nichtraucherin ohne Pille/OP, akuter Staubtrigger), Spontanpneumothorax (ausgeschlossen durch seitengleiches Atemgeräusch) sowie AECOPD (ausgeschlossen durch Alter 34 J., Nichtraucherin, bekanntes allergisches Asthma).'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Welche Basismaßnahmen ergreifst du bei Frau K. (34 J.), und mit welchem O₂-Flow und Ziel-SpO₂ versorgst du sie nach BPR?',
      a: ['**Nicht laufen lassen**, Kutschersitz belassen, Talk down, **Lippenbremse**, Frischluft / Allergen meiden.',
        'O₂ **2–6 l/min** (zum Vernebeln 6–8 l/min über die Verneblermaske), Ziel **SpO₂ > 92 %** (BPR Bronchialobstruktion).'],
      lang: [
        'Patientin keinesfalls laufen lassen (O₂-Bedarf steigt!), atemerleichternde Lagerung im Kutschersitz belassen, ruhige Ansprache / Talk down, Anleitung zur Lippenbremse (erzeugt physiologischen PEEP gegen Bronchiolenkollaps), Allergenexposition beenden (Fenster öffnen / Frischluft).',
        '**O₂-Therapie (BPR Bronchialobstruktion):** O₂-Gabe 2–6 l/min (bzw. bei Vernebelung 6–8 l/min O₂-Flow über Verneblermaske) mit Ziel-SpO₂ > 92%.'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Welche Medikamente gibst du Frau K. (34 J.) in welcher Reihenfolge, Dosis und Form, und welche KI prüfst du vorher?',
      a: ['KI: Überempfindlichkeit, Engwinkelglaukom, Alter; HF 126 = **Bedarfstachykardie**, keine symptomatische Tachyarrhythmie.',
        '**Salbutamol 2,5 mg** vernebelt (Repetition nach 10 min möglich).',
        'Ohne Besserung **Ipratropium 0,5 mg** vernebelt, Maske dicht.',
        'i.v.-Zugang ohne Verzögerung + **Prednisolon 80 mg i.v.**'],
      lang: [
        '1. KI-Prüfung vorab: Keine Überempfindlichkeit, kein Engwinkelglaukom, Alter > 12 J., und die Sinustachykardie (126/min) ist hier eine physiologische Stress-/Hypoxiekompensation (keine primäre symptomatische Tachyarrhythmie).',
        '2. Salbutamol 2,5 mg inhalativ über O₂-Verneblermaske (6–8 l/min Flow; einmalige Repetition nach 10 min möglich).',
        '3. Bei unzureichender Besserung Kombination mit Ipratropiumbromid 0,5 mg inhalativ über Verneblermaske (Maske dicht aufsetzen – Augenschutz wegen Glaukomgefahr!).',
        '4. Parallel peripherer i.v.-Zugang (ohne Therapieverzögerung!) + Prednisolon 80 mg i.v. (einmalig, SAA Prednisolon 2025).'
      ] },
    { n: 'c6', typ: 'Warum-Frage', fall: 'c1', q: 'Warum gibst du Frau K. (34 J.) Prednisolon so früh wie möglich, obwohl die genomische Wirkung erst nach 30–60 min einsetzt?',
      a: ['Genomische Wirkung (Zytokinhemmung, Ödemrückbildung) braucht **30–60 min**, frühe Effekte nach 10–20 min.',
        'Stellt die **β₂-Empfindlichkeit** wieder her (nach Salbutamol-Übergebrauch).',
        'Je früher gegeben, desto eher wirkt es im weiteren Verlauf.'],
      lang: [
        'Glukokortikoide wirken über zytosolische Rezeptoren auf die Genexpression (Hemmung proinflammatorischer Zytokine, Lipocortin-1-Induktion, Ödemrückbildung) mit einer genomischen Latenz von 30–60 Minuten (unspezifische frühe Effekte nach 10–20 min). Zudem stellen sie die β₂-Rezeptor-Empfindlichkeit (Permissivität) wieder her, was bei Patienten mit Salbutamol-Übergebrauch (Tachyphylaxie) entscheidend ist. Je früher die Gabe erfolgt, desto eher greift der Effekt im weiteren Verlauf.'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Twist bei Frau K. (34 J.): Giemen verschwindet bei AF 10, GCS 11 und etCO₂ 58. Wie deutest du das, was tust du bis zur Intubation, und warum jetzt keine NIV?',
      a: ['**Silent Chest** = maximale Obstruktion, Erschöpfung, Hyperkapnie, beginnende **CO₂-Narkose** – keine Besserung.',
        '**Assistierte Beutel-Masken-Beatmung** mit 100 % O₂, lange Exspiration, Absaugung, Intubation vorbereiten.',
        'Keine NIV: Bewusstseinstrübung, fehlende Kooperation, Bradypnoe = **Abbruchkriterien / KI**.'],
      lang: [
        '**Interpretation:** Das plötzliche Verschwinden des Giemens (Silent Chest) ist KEINE Besserung, sondern Zeichen maximaler Bronchialobstruktion mit fehlendem Atemfluss und drohendem Atemstillstand! AF 10/min, GCS 11 und etCO₂ 58 mmHg belegen eine akute respiratorische Erschöpfung mit Hyperkapnie und beginnender CO₂-Narkose (Übergang in den lebensbedrohlichen Asthmaanfall / Status asthmaticus).',
        '**Sofortmaßnahmen:** Assistierte Beutel-Masken-Beatmung mit 100% O₂ (FiO₂ 1,0) behutsam mit langer Exspiration beginnen, Absaugbereitschaft und Intubation vorbereiten. Warum keine NIV jetzt? Bei zunehmender Bewusstseinstrübung (GCS 11, fehlende Kooperation/Schutzreflexe) und Erschöpfung mit Bradypnoe (AF 10/min) liegen Abbruchkriterien bzw. Kontraindikationen für NIV (SAA CPAP/NIV 2025) vor – es besteht zwingende Intubationsindikation.'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Welches Narkotikum eignet sich bei Frau K. (34 J.) für die RSI, und was verursacht den RR-Sturz auf 55/30 nach Beatmungsbeginn mit AF 18 und I:E 1:1,5 – wie behebst du ihn?',
      a: ['**Esketamin** (bronchodilatierend, Kreislauf stabil; Cave Hypersalivation).',
        '**Auto-PEEP / dynamische Überblähung** durch zu hohe AF und kurzes Exspirium → Hohlvenen komprimiert → obstruktiver Schock.',
        '**Disconnection** 20–30 s + manuelle Thoraxkompression, dann **AF 6–8/min, I:E 1:3–1:4**.'],
      lang: [
        '**Narkotikum der Wahl:** Esketamin (oder Ketamin, z. B. kombiniert mit Midazolam/Propofol laut NA-Standard), da Esketamin selbst eine bronchodilatatorische Wirkung besitzt und Spontanatmung/Kreislauf stabil hält (Cave: Hypersalivation → Absaugung bereithalten!).',
        '**Ursache des RR-Absturzes (55/30 mmHg):** Durch die zu hohe Atemfrequenz (18/min) und das zu kurze Exspirium (I:E 1:1,5) entsteht eine massive dynamische Überblähung (DPH) / Auto-PEEP. Der extrem hohe intrathorakale Druck komprimiert die Hohlvenen, sodass der venöse Rückstrom zum Herzen zusammenbricht (obstruktiver Schock!).',
        '**Sofortmaßnahme (Disconnection-Manöver):** Beatmungsschlauch sofort vom Tubus trennen und über 20–30 s eine vorsichtige manuelle Thoraxkompression durchführen, damit die gefangene Luft entweichen kann (RR erholt sich schlagartig). Anschließend Beatmung mit niedriger AF (6–8/min) und stark verlängerter Exspiration (I:E 1:3 bis 1:4).'
      ] },
    { n: 'c9', typ: 'Fallfrage', fall: 'c1', q: 'Was re-evaluierst du bei Frau K. (34 J.) engmaschig, und warum war der Notarzt von Anfang an zwingend?',
      a: ['Kontinuierlich SpO₂, **etCO₂** (nach Intubation obligat), AF, Auskultation (Seitengleichheit – Spannungspneu?), HF / EKG, RR alle 2–3 min, GCS.',
        'NA ab Ersteinschätzung: **schwerer Anfall mit Hypoxie** (87 %) und Sprechdyspnoe; später Silent Chest und Beatmungspflicht.'],
      lang: [
        '**Re-Evaluation:** Kontinuierlich SpO₂, etCO₂ (Kapnographie nach Intubation obligat!), AF, Auskultation (Seitengleichheit – Ausschluss Spannungspneumothorax!), HF/EKG, RR alle 2–3 min sowie Vigilanz (GCS) vor Narkose.',
        '**NA-Indikation:** Zwingend ab Ersteinschätzung wegen schwerem Asthmaanfall mit Hypoxie (SpO₂ 87%) und Sprechdyspnoe (NA-Indikationskatalog); im Verlauf zusätzlich eskaliert durch Silent Chest, Erschöpfung und Intubations-/Beatmungspflichtigkeit.'
      ] },
    { n: 'c10', typ: 'Fallfrage', fall: 'c1', q: 'Welche Zielklinik und Voranmeldung wählst du für Frau K. (34 J.), und wie lautet deine ISBAR-Übergabe?',
      a: ['ZNA mit **Intensivstation und Beatmung**, Voranmeldung als **nicht-traumatologischer Schockraum**.',
        'ISBAR: lebensbedrohlicher Status asthmaticus, intubiert; allergisches Asthma, Staubexposition, 6 Hübe; Salbutamol 2,5 mg + Ipratropium 0,5 mg + Prednisolon 80 mg; Silent Chest → RSI (Esketamin); Auto-PEEP gelöst, jetzt AF 7, I:E 1:3, RR 115/75, SpO₂ 96 %.'],
      lang: [
        '**Zielklinik:** Zentrale Notaufnahme eines Hauses mit Intensivstation und Beatmungskapazität unter Voranmeldung als nicht-traumatologischer Schockraum.',
        '**Muster-Übergabe (ISBAR):**',
        '**I:** NotSan [Name], RTW 1/83-1 mit NA – Übergabe Frau K., 34 Jahre.',
        '**S:** Lebensbedrohlicher Status asthmaticus, intubiert und beatmet nach respiratorischer Erschöpfung.',
        '**B:** Bekanntes allergisches Asthma, akuter Anfall nach Staubexposition im Archiv, 6 wirkungslose Hübe Salbutamol vorab.',
        '**A:** Initial AF 29/min, SpO₂ 87%, Giemen; nach 2,5 mg Salbutamol + 0,5 mg Ipratropium inh. sowie 80 mg Prednisolon i.v. Entwicklung von Silent Chest (GCS 11, etCO₂ 58 mmHg). Nach Intubation (Esketamin) kurzzeitig Auto-PEEP mit RR 55/30 mmHg, durch Disconnection-Manöver und AF 7/min (I:E 1:3) nun stabil bei RR 115/75 mmHg, SpO₂ 96%, etCO₂ 44 mmHg.',
        '**R:** Sofortige Übernahme in den Schockraum / auf die Intensivstation zur fortgeführten Bronchodilatation und BGA-Kontrolle.'
      ] },
    { n: 'd1', typ: 'Warum-Frage', q: 'Erkläre dynamische Überblähung und Auto-PEEP beim beatmeten Patienten im Status asthmaticus – warum führen zu hohe Atemfrequenz oder zu kurzes Exspirium zum plötzlichen Blutdruckabfall?',
      a: ['Kleine Atemwege kollabieren in der Exspiration; bei hoher AF / I:E < 1:3 wird nicht vollständig ausgeatmet → Restluft pro Hub → **Auto-PEEP** steigt.',
        'Intrathorakaler Druck komprimiert **V. cava und rechten Vorhof** → Vorlast und HZV brechen ein → **obstruktiver Schock**.',
        'Falle: als Narkoseüberdosis deuten und Volumen geben ohne Druckentlastung.'],
      lang: [
        '**Pathophysiologie:** Durch die Asthma-Trias (Bronchospasmus, Schleimhautödem, Hyper-/Dyskrinie) steigt der Atemwegswiderstand massiv an, sodass die kleinen Atemwege während der passiven Exspiration frühzeitig kollabieren. Bei einer zu hohen Atemfrequenz oder einem zu kurzen Exspirium (I:E < 1:3) reicht die Zeit nicht aus, um das gesamte Tidalvolumen vollständig auszuatmen. Mit jedem Beatmungshub verbleibt Restluft in den Alveolen (Air-Trapping), wodurch der endexspiratorische Lungendruck progressiv ansteigt (Auto-PEEP / intrinsischer PEEP).',
        '**Kreislaufeinbruch:** Der massiv erhöhte intrathorakale Druck komprimiert die Vena cava superior/inferior sowie den rechten Vorhof. Der venöse Rückstrom zum Herzen bricht zusammen, die kardiale Vorlast sinkt dramatisch und das Herzzeitvolumen fällt ab – es resultiert ein akuter obstruktiver Schock mit plötzlichem Blutdrucksturz (z. B. auf 50/20 mmHg).',
        '**Prüfer-Fallstrick:** Verwechslung des Blutdruckabfalls mit einer Narkoseüberdosierung (Propofol/Midazolam) und Gabe von Flüssigkeit ohne Druckentlastung.'
      ] },
    { n: 'd2', typ: 'Theorie', q: 'Worin unterscheiden sich CPAP und NIV, welche Start- und Steigerungswerte nennt der BPR Bronchialobstruktion im Vergleich zur SAA CPAP / NIV, und welche KI gelten?',
      a: ['**CPAP:** nur kontinuierlicher PEEP; **NIV:** PEEP + inspiratorische Druckunterstützung (PS / ASB) entlastet die Atempumpe.',
        '**BPR Bronchialobstruktion:** FiO₂ **0,4–1,0**, **PEEP 3, PS 5 mbar** → PS 8–12, PEEP 5–7.',
        '**SAA CPAP / NIV:** Hypoxie FiO₂ 1,0 / PEEP 5 / PS 0; Hyperkapnie FiO₂ 0,4–1,0 / PEEP 0 / PS 5 (Steigerung PEEP 5–10, PS 5–12).',
        'KI: bewusstlos / unkooperativ, keine Spontanatmung, **Spannungspneu**, Atemwegsverlegung / Erbrechen / GI-Blutung / Ileus, Gesichtsverletzung, **RRsys < 90**; vorher 10-for-10.'],
      lang: [
        '**Abgrenzung:** Reines CPAP hält die Atemwege durch einen kontinuierlich positiven Druck (PEEP) offen, entlastet die Atemmuskulatur bei der Einatmung jedoch nicht aktiv. NIV kombiniert PEEP mit einer inspiratorischen Druckunterstützung (PS / ASB), die bei jeder Eigenatmung (Trigger) einen inspiratorischen Überdruck aufbaut und so die erschöpfte Atempumpe entlastet.',
        '**Kollisionsregel Parameter (SAA/BPR 2025):** Im BPR Bronchialobstruktion (S. 124) gilt: Start mit FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar (Steigerung PS auf 8–12 mbar, PEEP auf 5–7 mbar). In der allgemeinen SAA Nichtinvasives CPAP/NIV (S. 28) gilt für Hypoxie: FiO₂ 1,0, PEEP 5 mbar, PS 0 mbar; für Hyperkapnie: FiO₂ 0,4–1,0, PEEP 0 mbar, PS 5 mbar (Steigerung PEEP 5–10 mbar, PS 5–12 mbar). Absolute KI (SAA S. 28): Bewusstlosigkeit/Unkooperativität, fehlende Spontanatmung/Schnappatmung, Spannungspneumothorax, Atemwegsverlegung/Erbrechen/GI-Blutung/Ileus, Gesichtsverletzung mit Blutung/Fraktur, hämodynamische Instabilität (RRsyst < 90 mmHg).',
        '**Team-Check:** Zwingendes 10-for-10 Time-Out vor Start (Seitengleichheit des Atemgeräuschs prüfen; Pneumothorax ausschließen!).'
      ] },
    { n: 'd3', typ: 'Warum-Frage', q: 'Warum beatmet der Notarzt im Status asthmaticus druckkontrolliert statt volumenkontrolliert, welche Beatmungsform und Zielwerte (AF, I:E, Tidalvolumen) gelten, und was tust du beim Auto-PEEP-Kreislaufeinbruch?',
      a: ['VCV erzwingt das Volumen gegen den Widerstand → Spitzendrücke, **Barotrauma**, Überblähung → **druckkontrolliert (PCV / BIPAP)**.',
        '**AF 6–10/min**, **I:E 1:3–1:4**, **VT 4–6 ml/kg** Idealgewicht (Pinsp kurz bis 40 mbar).',
        'Kollaps: **Disconnection** 20–30 s + manuelle Thoraxkompression.'],
      lang: [
        'Warum keine VCV? Bei volumenkontrollierter Beatmung (VCV) erzwingt das Gerät ein festes Volumen unabhängig vom Atemwegswiderstand, was bei schwerster Bronchospastik zu extremen Spitzendrücken, Barotrauma (Spannungspneumothorax) und rascher dynamischer Überblähung führt. Daher ist eine druckkontrollierte Beatmung (PCV / BIPAP) indiziert.',
        '**Zielparameter (Status asthmaticus):** Niedrige Atemfrequenz 6–10/min (Low Frequency Ventilation), stark verlängertes Exspirium I:E 1:3 bis 1:4, lungenprotektives Tidalvolumen 4–6 ml/kg Idealgewicht (kurzfristig können Inspirationsdrücke bis 40 mbar nötig sein).',
        '**Sofortmaßnahme bei Auto-PEEP-Kollaps:** Unverzügliches Disconnection-Manöver – Beatmungsschlauch für 20–30 Sekunden vom Tubus trennen und durch sanfte manuelle Thoraxkompression die gefangene Luft entweichen lassen; der Kreislauf erholt sich meist schlagartig.',
        '**Prüfer-Fallstrick:** Fortführung der Beatmung mit Standardfrequenz (12–15/min) und I:E 1:2 – dies führt unweigerlich zum erneuten Kreislaufstillstand (PEA).'
      ] },
    { n: 'd4', typ: 'Theorie', q: 'Nenne Wirkmechanismus, Dosis und Kontraindikationen von Reproterol und Magnesiumsulfat (Notarzt) im Status asthmaticus und begründe, warum Esketamin zur Narkoseeinleitung bevorzugt wird.',
      a: ['**Reproterol:** systemisches β₂-Mimetikum, **0,09 mg** langsam i.v. (Kind 1,2 µg/kg); Cave Tachyarrhythmie, schwere KHK / ACS.',
        '**MgSO₄:** **2 g** i.v. über 20 min (Kind 50 mg/kg); Ca²⁺-Kanal-Blockade, weniger ACh; KI Bradykardie, AV-Block, Myasthenie.',
        '**Esketamin** 0,5–1 mg/kg: bronchodilatierend, Sympathikus erhalten, RR stabil; UAW **Hypersalivation** → Absaugung.'],
      lang: [
        '**Reproterol:** Systemisches β₂-Sympathomimetikum (0,09 mg langsam i.v., Kind 1,2 µg/kg KG); stimuliert β₂-Rezeptoren über Gs → cAMP↑ → Bronchodilatation. KI/Cave: Tachyarrhythmie, schwere KHK/ACS (verstärkt Tachykardie/Tremor).',
        '**Magnesiumsulfat (MgSO₄):** 2 g i.v. als Kurzinfusion über 20 min (Kind: 50 mg/kg KG); blockiert Kalziumkanäle an glatten Muskelzellen und hemmt die Acetylcholinfreisetzung → Relaxierung der Bronchialmuskulatur. KI: Bradykardie, höhergradiger AV-Block, Myasthenia gravis.',
        '**Esketamin (+ Midazolam) zur RSI:** Dosis 0,5–1 mg/kg KG i.v. (+ Midazolam zur Vermeidung psychotroper Albträume + Rocuronium). Begründung: Esketamin wirkt als NMDA-Antagonist direkt bronchodilatatorisch, erhält den Sympathikotonus und senkt den Blutdruck nicht weiter ab. Spezielle UAW: Ausgeprägte Hypersalivation (erhöhter Speichelfluss) → zwingende Absaugbereitschaft vor und während der Intubation!'
      ] },
    { n: 'd5', typ: 'Warum-Frage', q: 'Warum ist die Plazentaperfusion bei mütterlicher Hypoxie oder Hypotonie so gefährdet, und welche Einschränkung nennt die SAA in der Schwangerschaft für Salbutamol, Ipratropium und Esketamin?',
      a: ['Spiralarterien ohne glatte Muskulatur → **keine Autoregulation**: Plazentaperfusion hängt passiv von mütterlichem RR und O₂-Gehalt ab → fetale Hypoxie / Azidose.',
        'Salbutamol (wehenhemmend), Ipratropium, Prednisolon: **Nutzen-Risiko** (SAA: Vorsicht Schwangerschaft) – die Mutter geht vor.',
        '**Esketamin:** SAA-KI in der Schwangerschaft.'],
      lang: [
        '**Begründung Ziel-SpO₂ > 95 %:** Die uterinen Spiralarterien verlieren in der Schwangerschaft ihre glatte Muskulatur und besitzen keine myogene Autoregulation – die Plazentaperfusion ist rein druck- und sauerstoffangebotsabhängig. Bereits eine geringe mütterliche Hypoxie oder Hypotonie führt unmittelbar zu fetaler Hypoxie und Azidose. Lagerung ab 20. SSW: Konsequente Oberkörperhochlagerung bzw. 15–30°-Linksseitenlage, da der gravide Uterus in Rückenlage die Vena cava inferior komprimiert (Vena-cava-Kompressionssyndrom → HZV-Abfall).',
        '**Medikamente (SAA 2025):** Salbutamol (wirkt über β₂-Rezeptoren am Uterus zusätzlich wehenhemmend), Ipratropiumbromid und Prednisolon sind in der Schwangerschaft nach sorgfältiger Nutzen-Risiko-Abwägung indiziert (Vitalität der Mutter hat Vorrang). Esketamin hingegen ist laut SAA Esketamin in der Schwangerschaft absolut kontraindiziert (Uteruskontraktionen/Blutdruckanstieg).'
      ] },
    { n: 'd6', typ: 'Theorie', q: 'Stelle die altersgestaffelte Bronchialobstruktions-Therapie beim Kind nach BPR dar (< 4, 4–6, 6–12 J., Prednisolon) und nenne zwei Besonderheiten, die eine rasche Dekompensation begünstigen.',
      a: ['**< 4 J.:** Epinephrin 4 mg inhalativ. **4–6 J.:** Salbutamol 1,25 mg. **6–12 J.:** Salbutamol 1,25 mg + Ipratropium 0,25 mg.',
        '**Prednisolon ≤ 12 J.:** 2 mg/kgKG i.v. (max. 80 mg) oder 100 mg rektal.',
        'Kleine **FRC** bei doppeltem O₂-Verbrauch (6–8 ml/kg/min); **HZV frequenzabhängig** (Bradykardie = Kollaps).'],
      lang: [
        '**Altersgestaffelte Therapie (BPR Bronchialobstruktion 2025, S. 123):**',
        '• < 4 Jahre: Epinephrin 4 mg pur inhalativ (kein Salbutamol / kein Ipratropium wegen Altersgrenze!).',
        '• 4–6 Jahre: Salbutamol 1,25 mg inhalativ (kein Ipratropium wegen Altersgrenze < 6 J.!).',
        '• 6–12 Jahre: Salbutamol 1,25 mg + Ipratropiumbromid 0,25 mg inhalativ.',
        '• Prednisolon (≤ 12 Jahre): 2 mg/kg KG i.v. (max. 80 mg) oder 100 mg rektal (Suppositorium).',
        '**Physiologische Besonderheiten:** (1) Kleine funktionelle Residualkapazität (FRK) bei doppelt so hohem O₂-Verbrauch (6–8 ml/kg/min) → extrem rasche Hypoxieentwicklung; (2) Starres Schlagvolumen → das HZV ist strikt frequenzabhängig (hypoxische Bradykardie führt zum sofortigen HZV-Kollaps!).'
      ] },
    { n: 'd7', typ: 'Theorie', q: 'Was darf der NotSan im Status asthmaticus nach § 2a / SAA selbst, was bleibt dem Notarzt, und warum ist die Intubation nach BPR Atemwegsmanagement keine NotSan-Maßnahme?',
      a: ['NotSan: Basismaßnahmen, O₂, i.v.-Zugang, **Salbutamol, Ipratropium, Prednisolon** (Kind < 4 J. Epinephrin), **CPAP / NIV**.',
        'Notarzt: **Reproterol** i.v., **Magnesiumsulfat** i.v., Notfallnarkose (RSI) mit Intubation.',
        'ETI (BPR Atemwegsmanagement / S1-Leitlinie): komplex, Risiko Fehlintubation / Hypoxie, meist Narkose nötig → nicht nichtärztlich.'],
      lang: [
        'Eigenverantwortliche NotSan-Kompetenz (§ 2a NotSanG & SAA/BPR 2025): Sofern in der Ausbildung erlernt, sicher beherrscht, akute Lebensgefahr/wesentliche Folgeschäden drohen und kein Notarzt rechtzeitig verfügbar ist, darf der NotSan Basismaßnahmen, O₂-Gabe, i.v.-Zugang, Salbutamol, Ipratropiumbromid, Prednisolon sowie CPAP/NIV eigenverantwortlich durchführen.',
        '**Ärztliche Maßnahmen (NA-Indikation):** Gabe von Reproterol i.v., Magnesiumsulfat i.v. sowie die Einleitung einer Notfallnarkose (RSI) mit endotrachealer Intubation (ETI). Begründung ETI (BPR Atemwegsmanagement, S. 81): Gemäß S1-Leitlinie Prähospitales Atemwegsmanagement liegt die ETI aufgrund ihrer Komplexität, des Schwierigkeitsgrades und der Risiken (Fehlintubation, Hypoxie) aus Gründen der Patientensicherheit nicht im Kompetenzbereich des nichtärztlichen Personals; zudem ist fast immer eine ärztliche Notfallnarkose erforderlich.'
      ] },
    { n: 'e1', typ: 'Fallfrage', fall: 'e1', q: 'Beschreibe Ersteindruck und <c>ABCDE-Befunde bei Herrn B. (38 J.) und schätze den Schweregrad ein.',
      a: ['Akut kritisch, respiratorisch dekompensierend (Einzelworte, Zyanose, Kutschersitz).',
        'B: AF 34, Einziehungen, Giemen beidseits gleich, **SpO₂ 83 %**; C: HF 126, RR 155/95; D: GCS 15, agitiert; E: 37,2 °C, leeres Spray.',
        'Übergang **schwer → lebensbedrohlich** (AF > 25, HF > 110, SpO₂ < 92 % + Zyanose).'],
      lang: [
        '**Ersteindruck:** Akut kritisch kranker, respiratorisch dekompensierender Patient (Sprechdyspnoe, Zyanose, Kutschersitz).',
        '**<c>ABCDE:** <c> Keine kritische Blutung; A: Atemwege frei, Patient spricht nur einzelne abgehackte Worte; B: Tachypnoe 34/min, suprasternale Einziehungen, beidseitiges exspiratorisches Giemen (re. = li.), SpO₂ 83 % (schwere Hypoxie); C: Sinustachykardie 126/min, RR 155/95 mmHg, Rekap < 2 s; D: GCS 15, massiv agitiert; E: Temp. 37,2 °C, leeres Salbutamol-Spray.',
        '**Schweregrad:** Übergang vom schweren zum lebensbedrohlichen Asthmaanfall (Sprechdyspnoe auf Einzelworte, AF > 25/min, HF > 110/min, SpO₂ < 92 % + Zyanose).'
      ] },
    { n: 'e2', typ: 'Fallfrage', fall: 'e1', q: 'Welche zwei anamnestischen Punkte klärst du bei Herrn B. (38 J.) vor Medikamenten und Beatmung zwingend ab?',
      a: ['**KI:** Herzerkrankung / Tachyarrhythmie (Salbutamol), **Engwinkelglaukom** (Ipratropium).',
        '**Vormedikation / Allergien:** Betablocker, Dauerkortison, wann genau die > 10 Hübe, Infekt oder Allergenkontakt.'],
      lang: [
        '1. Kardiale Vorerkrankungen / Tachyarrhythmie / Engwinkelglaukom: Ausschluss absoluter Kontraindikationen für Salbutamol (symptomatische Tachykardie/Tachyarrhythmie) und Ipratropiumbromid (Engwinkelglaukom).',
        '2. Allergien / Vormedikation (z. B. Betablocker, Dauerkortison) & genaue Eigenmedikation: Wann wurden die > 10 Hübe Salbutamol genau inhaliert, und liegt eine infektiöse Verschlechterung oder ein erneuter Allergenkontakt vor?'
      ] },
    { n: 'e3', typ: 'Fallfrage', fall: 'e1', q: 'Welche apparative Diagnostik führst du bei Herrn B. (38 J.) sofort durch, und wie grenzt du Lungenödem und LAE klinisch ab?',
      a: ['Monitoring: SpO₂, NIBP alle 3–5 min, **EKG** (Sinustachykardie vs. Tachyarrhythmie / ACS), **etCO₂**, BZ, Temperatur.',
        'Lungenödem: **feuchte** grobblasige Rasselgeräusche (Asthma: trockenes Giemen).',
        'LAE: meist **freie Lunge**, atemabhängiger Schmerz, SIQIII, TVT-Zeichen.'],
      lang: [
        '**Diagnostik:** Kontinuierliches Monitoring (SpO₂, NIBP alle 3–5 min, 4-/12-Kanal-EKG zur Differenzierung Sinustachykardie vs. Tachyarrhythmie/ACS), Kapnometrie/-grafie (etCO₂-Trend unter Spontanatmung/NIV), Blutzucker, Temperatur.',
        '**Abgrenzung:** Kardiales Lungenödem zeigt feuchte, grobblasige Rasselgeräusche (Asthma: trockenes Giemen/Brummen); LAE zeigt meist eine auskultatorisch freie Lunge, atemabhängigen Thoraxschmerz, ggf. S_I Q_III-Typ und TVT-Zeichen.'
      ] },
    { n: 'e4', typ: 'Fallfrage', fall: 'e1', q: 'Wie lautet die Arbeitsdiagnose bei Herrn B. (38 J.) zu Einsatzbeginn, und welche drei Red Flags weisen schon initial auf eine Dekompensation hin?',
      a: ['Schwerer bis lebensbedrohlicher Asthmaanfall, **drohender Status asthmaticus**.',
        'Red Flags: **SpO₂ 83 %** mit Zyanose; **Einzelworte + AF 34** (Erschöpfung droht); **> 10 wirkungslose Hübe** Salbutamol.'],
      lang: [
        '**Arbeitsdiagnose:** Schwerer bis lebensbedrohlicher akuter Asthmaanfall (drohender Status asthmaticus bei fehlendem Ansprechen auf Eigenmedikation).',
        '**Red Flags:** (1) SpO₂ 83 % mit perioraler Zyanose trotz maximaler Atemarbeit; (2) Ausgeprägte Sprechdyspnoe (nur Einzelworte) und AF 34/min (drohende muskuläre Erschöpfung); (3) > 10 wirkungslose Hübe des eigenen Salbutamol-Sprays.'
      ] },
    { n: 'e5', typ: 'Fallfrage', fall: 'e1', q: 'Welche Basismaßnahmen ergreifst du bei Herrn B. (38 J.), und wie gestaltest du die O₂-Therapie nach BPR?',
      a: ['Kutschersitz, **nicht flach legen, nicht laufen lassen**, Lippenbremse, Talk down.',
        'O₂ sofort **2–6 l/min** (zum Vernebeln 6–8 l/min über die Verneblermaske), Ziel **SpO₂ > 92 %**.'],
      lang: [
        '**Basismaßnahmen:** Kutschersitz/aufrechte Lagerung belassen (keinesfalls flach legen oder laufen lassen!), ruhige Anleitung zur Lippenbremse und gezieltes „Talk down“ zur Angst- und O₂-Bedarfsreduktion.',
        'Sauerstofftherapie (SAA Sauerstoff / BPR Bronchialobstruktion 2025): Sofortige O₂-Gabe (initial 2–6 l/min bzw. bedarfsgerecht über Verneblermaske mit hohem Flow 6–8 l/min zum Vernebeln) mit dem verbindlichen Ziel-SpO₂ > 92 %.'
      ] },
    { n: 'e6', typ: 'Fallfrage', fall: 'e1', q: 'Welche Medikamente gibst du Herrn B. (38 J.) nach BPR Bronchialobstruktion mit Dosis, Weg und absoluten KI?',
      a: ['HF 126 = Bedarfstachykardie → β₂-Mimetika erlaubt.',
        '**Salbutamol 2,5 mg** vernebelt (KI Überempfindlichkeit, symptomatische Tachykardie, < 4 J.; 1× Repetition nach 10 min).',
        '**Ipratropium 0,5 mg** vernebelt (KI Atropin-Allergie, symptomatische Tachykardie, Engwinkelglaukom, < 6 J.).',
        '**Prednisolon 80 mg i.v.** früh (KI Überempfindlichkeit).'],
      lang: [
        'Da bei HF 126/min eine reine Sinustachykardie (Bedarfstachykardie bei Hypoxie/Dyspnoe) ohne Anhalt für eine symptomatische Tachyarrhythmie vorliegt, sind die β₂-Mimetika indiziert:',
        '1. Salbutamol: 2,5 mg inhalativ über O₂-Verneblermaske (KI: Überempfindlichkeit, sympt. Tachykardie/Tachyarrhythmie, Alter < 4 J.; 1x Repetition nach 10 min möglich).',
        '2. Ipratropiumbromid: 0,5 mg inhalativ (ggf. kombiniert im Vernebler; KI: Überempfindlichkeit/Atropinallergie, sympt. Tachykardie, Engwinkelglaukom – festen Maskensitz gegen Augenkontakt prüfen!, Alter < 6 J.).',
        '3. Prednisolon: Nach Anlage eines i.v.-Zugangs 80 mg i.v. (KI: Überempfindlichkeit; frühzeitig geben wegen 30–60 min Latenz!).'
      ] },
    { n: 'e7', typ: 'Fallfrage', fall: 'e1', q: 'Die Inhalation reicht bei Herrn B. (38 J.) nicht: Welchen Team-Check machst du vor CPAP / NIV, und welche Startwerte wählst du nach BPR Bronchialobstruktion?',
      a: ['**10-for-10 Time-Out:** Atemgeräusch seitengleich, Pneumothorax ausgeschlossen?',
        'Start: **FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar**; Maske erst von Hand, dann fixieren; Steigerung PS 8–12, PEEP 5–7 mbar.'],
      lang: [
        '**Team-Check:** Zwingendes 10-for-10 Time-Out: „Ist das Atemgeräusch seitengleich? Ist ein Pneumothorax ausgeschlossen?“ (Überdruck würde einen Pneumothorax sofort zum Spannungspneumothorax konvertieren!). Startparameter (BPR Bronchialobstruktion 2025, S. 124): Angepasste O₂-Gabe FiO₂ 0,4–1,0, PEEP 3 mbar, Druckunterstützung (PS) 5 mbar (Maske erst manuell vorhalten, nach Toleranz mit Bändern fixieren; Steigerung PS auf 8–12 mbar, PEEP auf 5–7 mbar; allgemeine SAA CPAP/NIV nennt alternativ FiO₂ 1,0, PEEP 5, PS 0–5 mbar).'
      ] },
    { n: 'e8', typ: 'Fallfrage', fall: 'e1', q: 'Erkläre den Verlauf bei Herrn B. (38 J.): (a) Silent Chest mit AF 9 und GCS 8, (b) RR-Sturz auf 55/25 nach Intubation – Ursache, Differenzialdiagnose, Sofortmanöver?',
      a: ['(a) Ventilatorische Erschöpfung mit **CO₂-Narkose**, maximale Obstruktion → NIV-Abbruch, Beutel-Masken-Beatmung bis zur RSI.',
        '(b) **Auto-PEEP** (obstruktiver Schock); DD **Spannungspneumothorax** (Seitenvergleich).',
        '**Disconnection** 20–30 s + Thoraxkompression; bleibt es einseitig still → **Nadeldekompression**.'],
      lang: [
        '**(a) Silent Chest, AF 9/min, GCS 8:** Akute ventilatorische Erschöpfung mit CO₂-Narkose! Silent Chest bedeutet maximale Obstruktion und Erliegen des Atemflusses – akute Erstickungsgefahr (NIV-Abbruchkriterium erfüllt, sofortige Beutel-Masken-Beatmung bis zur RSI durch NA).',
        '**(b) RR-Sturz 55/25 mmHg nach Intubation:** Wahrscheinlichste Ursache ist eine dynamische Überblähung (Auto-PEEP) mit Kompression der Hohlvenen (obstruktiver Schock). Zwingende Differentialdiagnose: Spannungspneumothorax (Auskultation im Seitenvergleich!).',
        '**Sofortmanöver:** Unverzügliches Disconnection-Manöver (Beatmungsschlauch 20–30 s vom Tubus trennen + manuelle Thoraxkompression zum Entweichen der gefangenen Luft). Falls Auskultation einseitig aufgehoben bleibt → sofortige Nadeldekompression!'
      ] },
    { n: 'e9', typ: 'Fallfrage', fall: 'e1', q: 'Welche Beatmungseinstellungen gelten nach dem Rettungsmanöver für Herrn B. (38 J., 80 kg, 180 cm), und was überwachst du?',
      a: ['**PCV / BIPAP**, AF **6–10/min** (z. B. 8), **I:E 1:3–1:4**, VT **4–6 ml/kg** Idealgewicht (~350–450 ml), PEEP niedrig, Pinsp kurz bis 40 mbar.',
        'NIBP alle 1–2 min, SpO₂, **etCO₂**-Kurve, Atemwegsdrücke, Auskultation.'],
      lang: [
        'Beatmungseinstellung (80 kg, 180 cm → Idealgewicht ca. 75 kg): Druckkontrollierte Beatmung (PCV/BIPAP), niedrige Atemfrequenz 6–10/min (z. B. 8/min), verlängertes Exspirium I:E 1:3 bis 1:4, Tidalvolumen 4–6 ml/kg Idealgewicht (ca. 350–450 ml), P_insp kurzfristig bis 40 mbar tolerabel, PEEP niedrig (0–5 mbar).',
        '**Re-Evaluation:** Kontinuierliches Monitoring von NIBP (alle 1–2 min nach Disconnection), SpO₂, etCO₂-Kurve (Ziel: Rückgang der Hyperkapnie ohne Hyperventilation), Atemwegsdrücken und Auskultation.'
      ] },
    { n: 'e10', typ: 'Fallfrage', fall: 'e1', q: 'Welche Zielklinik wählst du für Herrn B. (38 J.), wie meldest du ihn an, und wie lautet deine ISBAR-Übergabe?',
      a: ['Maximalversorger / ZNA mit **nicht-traumatologischem Schockraum** und Intensivbeatmung, telefonische Voranmeldung.',
        'ISBAR: beatmeter Status asthmaticus nach Erschöpfung und Auto-PEEP-Schock; Asthma, Infekt, > 10 Hübe; Salbutamol, Ipratropium, Prednisolon, CPAP / NIV, RSI; jetzt RR 115/70, SpO₂ 94 %, PCV AF 8, I:E 1:4.'],
      lang: [
        '**Zielklinik:** Maximalversorger / ZNA mit nicht-traumatologischem Schockraum und Intensivstation mit Beatmungskapazität (rechtzeitige telefonische Voranmeldung).',
        '**ISBAR:** I: NotSan [Name], RTW 1/83-1, Übergabe Herr B., 38 J. | S: Intubierter und beatmeter Status asthmaticus nach respiratorischer Erschöpfung und passagerem Auto-PEEP-Schock. | B: Bekanntes allergisches Asthma, seit gestern Infekt, heute > 10 wirkungslose Hübe Salbutamol. | A: Initial SpO₂ 83 %, AF 34/min; nach 2,5 mg Salbutamol, 0,5 mg Ipratropium, 80 mg Prednisolon und CPAP/NIV Entwicklung von Silent Chest und GCS 8 → RSI mit Esketamin/Midazolam/Rocuronium durch NA; nach Disconnection-Manöver bei Auto-PEEP jetzt RR 115/70 mmHg, SpO₂ 94 %, PCV mit AF 8/min, I:E 1:4. | R: Direkte Schockraumübernahme zur BGA, fortgeführten Bronchodilatation und Intensivtherapie.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'Asthmaanfall: Woran erkennst du einen schweren und woran einen lebensbedrohlichen Anfall?',
      a: ['**Schwer:** Einzelworte, AF > 25, HF > 110, Kutschersitz, lautes Giemen.',
        '**Lebensbedrohlich:** kein Sprechen, Vigilanz ↓, **Silent Chest**, Zyanose, SpO₂ < 92 %, Bradykardie / Hypotonie.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'Asthmaanfall: Welche Differenzialdiagnosen grenzt du ab, und mit welchem Leitbefund?',
      a: ['**AECOPD** (älter, Raucher, chronisch), **Lungenödem** (feuchte Rasselgeräusche), **LAE** (freie Lunge).',
        '**Spannungspneu** (einseitig still, hypersonor), **Anaphylaxie** (Haut, Stridor, Hypotonie), **Hyperventilation** (SpO₂ normal), Kind: **Pseudokrupp** (Stridor).'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'Asthmaanfall beim Erwachsenen: Welche Stufen nach BPR Bronchialobstruktion mit SAA-Dosen?',
      a: ['O₂ **2–6 l/min**, SpO₂ **> 92 %**; Kutschersitz, Lippenbremse.',
        '**Salbutamol 2,5 mg** inh. (1× Rep. nach 10 min) → **Ipratropium 0,5 mg** inh. (Rep. nach 30 min).',
        'i.v.-Zugang + **Prednisolon 80 mg i.v.** → **NIV erwägen** (FiO₂ 0,4–1,0, PEEP 3, PS 5 mbar).',
        'Symptomatische Tachykardie: keine β₂-Mimetika / kein Ipratropium.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'Asthmaanfall beim Erwachsenen: Was bedeutet eine Silent Chest, welche SAA-Dosen gelten für Salbutamol und Prednisolon, wie beatmest du (AF, I:E), und welche Komplikation schließt du vor NIV aus?',
      a: ['**Silent Chest** ist keine Besserung; Tachykardie → Bradykardie = präfinal.',
        'Dosen nach SAA: **Salbutamol 2,5 mg** inhalativ, **Prednisolon 80 mg i.v.** (nicht 5 mg / 100 mg).',
        'Beatmung nie mit AF 12–15: **AF 6–8, I:E 1:3–1:4**; RR-Sturz → Disconnection.',
        'Vor NIV Pneumothorax ausschließen (10-for-10).'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'Asthma bei Kindern nach BPR Bronchialobstruktion: Was bekommt ein Kind unter 4, mit 4–6 und mit 6–12 Jahren?',
      a: ['**< 4 J.:** Epinephrin **4 mg** vernebeln.',
        '**4–6 J.:** Salbutamol **1,25 mg** (kein Ipratropium).',
        '**6–12 J.:** Salbutamol **1,25 mg** + Ipratropium **0,25 mg**.',
        'Prednisolon ≤ 12 J.: **2 mg/kgKG i.v.** (max. 80 mg) oder **100 mg rektal**.'] }
  ]
});
