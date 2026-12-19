/* Krankheitsbild: KHK mit stabiler Angina pectoris (Block 1 Kardiozirkulatorische Notfälle).
 * Quelle: Sources/Themenbloecke/A2_Kardio_KHK_Stabile_Angina_pectoris.pdf (Drive-Eingang „Block_XX_KHK_Wissen“, 15.12.2026; Hauptteil + Teil A/B/C).
 * Karten: Teil A (A1–A6) → b1–b6, Teil B Fallfragen (B1–B8, Herr H. 66 J. auf der Parkbank, Twist inferiorer STEMI) → c1–c8, Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Nichttraumatischer Brustschmerz S. 102–103, BPR Schmerzen S. 104–105, BPR ACS S. 116–117;
 * SAA ASS S. 43, Dimenhydrinat S. 47, Glyceroltrinitrat S. 55, Heparin S. 56, Metoprolol S. 60, Morphin S. 62, Sauerstoff S. 68).
 * Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'khk', gebiet: 'kardio', name: 'KHK & stabile Angina pectoris', kurz: 'Belastungs-AP ≤ 20 min, Nitrat wirkt – RD-Einsatz = bis zum Beweis des Gegenteils ACS',
  src: ['Kompendium Themenbloecke: A2_Kardio_KHK_Stabile_Angina_pectoris (Hauptteil + Fragen & Antworten)', 'SAA/BPR 2025: BPR Nichttraumatischer Brustschmerz S. 102–103, BPR Schmerzen S. 104–105, BPR ACS S. 116–117, SAA ASS S. 43, Dimenhydrinat S. 47, Glyceroltrinitrat S. 55, Heparin S. 56, Metoprolol S. 60, Morphin S. 62, Sauerstoff S. 68'],
  pdf: ['A2_Kardio_KHK_Stabile_Angina_pectoris.pdf'],
  faelle: [],
  zahlen: [['12-Kanal-EKG', '< 10 min bei Brustschmerz + RR an beiden Armen'], ['Ziel-SpO₂ (BPR ACS)', '94–96 % – keine Routine-O₂ bei SpO₂ > 90 %'], ['Stabile AP', 'klingt in Ruhe ≤ 20 min bzw. nach Nitrat ~5 min ab'], ['Ischämie-Schwelle', 'ab ~50 % Stenose unter Belastung, ab 70–80 % in Ruhe'], ['Nitrat-Falle', 'PDE-5-Hemmer, RV-Infarkt, RRsys < 100 – vorher i.v.-Zugang']],
  saa: [
    'Erweiterte EKG-Ableitungen: Das Kompendium nennt V3R–V6R bei inferioren Hebungen und V7–V9 bei Senkungen in V1–V3. **BPR ACS:** zusätzlich **V2R–V4R**, wenn Hebungen in II, III und aVF, und **V7–V9**, wenn ST-Senkungen in **V2–V4**; Verlaufs-EKG ca. alle 15 min bzw. bei Änderung der Symptomatik.',
    'Metoprolol: Das Kompendium nennt es „beim ACS fakultativ indiziert“. **SAA Metoprolol:** nur bei STEMI / OMI mit nicht schmerzbedingtem tachykardem Vorhofflimmern (> 100/min) oder multiplen VES; keine Anwendung u. a. bei RRsys < 120 mmHg, akuter Herzinsuffizienz, Bradykardie, AV-Block II°/III°, < 18 J.; 2 mg i.v., Repetition 2 mg + 1 mg (max. 5 mg). Keine zeitgleiche Gabe mit Glyceroltrinitrat (stimmt überein).',
    'PDE-5-Hemmer: Die Zeitfenster (Sildenafil / Vardenafil < 24 h, Tadalafil < 48 h) sind Lehrbuch- / Fachinfo-Werte. **SAA Glyceroltrinitrat** nennt nur „gleichzeitige Einnahme von PDE-5-Hemmern“ als Kontraindikation – im Zweifel kein Nitrat.'
  ],
  info: {
    def: [
      '**KHK:** Atherosklerose der Koronararterien (**~95 %**) mit Minderversorgung des Myokards; selten Spasmen (Prinzmetal), Mikroangiopathie, Embolie.',
      '**Stabile AP** (Chronisches Koronarsyndrom, CCS): bekannte Brustenge bei bekannter Belastung, **Ischämie ohne Nekrose**, klingt in Ruhe **≤ 20 min** oder nach Nitrat **~5 min** ab.',
      'Ischämie ab **~50 %** Stenose unter Belastung, ab **70–80 %** schon in Ruhe; Koronarreserve gesund 4-fach, stenosiert oft nur 2-fach.',
      '**Plaqueruptur** → Thrombus → Übergang in ein **ACS** (instabile AP / NSTEMI / STEMI).',
      '**CCS 0–IV:** 0 stumm, I nur schwere Belastung, II leichte, III erhebliche Einschränkung, **IV Ruhe-AP = immer als ACS werten**.'
    ],
    anamnese: [
      'O: unter bekannter Belastung (stabil) vs. **in Ruhe oder erstmalig** (ACS).',
      'P: Belastung / Kälte verstärken; Ruhe und Nitrat bessern; **atem- und druckunabhängig**.',
      'Q/R: dumpfer Druck / Enge retrosternal, Ausstrahlung linker Arm, Hals, Unterkiefer, Rücken, Epigastrium.',
      'T: **> 20 min trotz Ruhe / Nitrat = V. a. ACS**; Zunahme gegenüber früher = Instabilität.',
      'M: ASS, Statin, Betablocker, Nitrospray, **DOAK / VKA**, aktiv nach **PDE-5-Hemmern** fragen (Erektionsstörung, pulmonale Hypertonie).',
      'Risikofaktoren: Nikotin, Hypertonie, Dyslipidämie, Diabetes, Adipositas, Familie, Alter (Männer ≥ 45, Frauen ≥ 55 J.).'
    ],
    symptome: [
      'Retrosternales Druck- / Engegefühl unter Belastung mit Ausstrahlung; Dyspnoe, Übelkeit, Schwindel, Angst.',
      '**Atypisch / stumm** bei Diabetikern, Frauen, Älteren, Niereninsuffizienz, Demenz: Dyspnoe, Übelkeit, Oberbauchschmerz, Leistungsknick.',
      'Untersuchung: AF, SpO₂, Puls (Pulsdefizit), Rekap, **NIBP an beiden Armen**, Lunge, BZ, Temperatur, Neurostatus.',
      '**12-Kanal-EKG < 10 min:** im Intervall oft normal; in der Ischämie horizontale / deszendierende ST-Senkungen, T-Veränderungen; ST-Hebung / neuer LSB / OMI → STEMI-Pfad.'
    ],
    dd: [
      '**ACS:** erstmalig, in Ruhe, > 20 min, steigender Nitratbedarf, EKG-Ischämie.',
      '**Akutes Aortensyndrom:** reißender, wandernder Schmerz, **RR-Differenz > 20 mmHg**, Pulsdefizit – dann **kein ASS / Heparin**.',
      '**LAE:** perakute Dyspnoe, atemabhängiger Schmerz, freie Lunge, S1Q3 / T-Neg. V1–V3, Wells / sPESI.',
      '**Spannungspneumothorax:** einseitig kein Atemgeräusch, hypersonor, gestaute Halsvenen.',
      '**Myo- / Perikarditis:** atem-/lageabhängig, Infekt, diffuse muldenförmige ST-Hebungen. Ösophagusruptur, Reflux, Hyperventilation.'
    ],
    therapie: [
      '**RD-Einsatz bei bekannter KHK = bis zum Beweis des Gegenteils ACS** (der Patient kommt mit seiner stabilen AP nicht mehr zurecht).',
      'Ruhe, „Talk down“, nicht gehen lassen, Oberkörper 30–60° (Hypotonie: flach), Wärme, Monitoring mit Defi-Bereitschaft, i.v.-Zugang (keine i.m.-Injektion).',
      'O₂ nach BPR ACS nur bei Hypoxie (SpO₂ ≤ 90 %), Dyspnoe oder Herzinsuffizienz → Ziel **94–96 %** (Hyperkapnierisiko 88–92 %).',
      '**Glyceroltrinitrat 0,4 mg s.l.** (1 Hub, 1× Rep. nach 5 min) nur nach i.v.-Zugang und KI-Check (RRsys ≥ 100, kein PDE-5-Hemmer, kein RV-Infarkt) – **kein diagnostischer Nitro-Test**.',
      'V. a. ACS: **ASS 250 mg i.v.** (200 mg p.o.) + **Heparin 5.000 I.E. i.v.** (Vor-Antikoagulation keine KI); NRS ≥ 6: **Morphin 2 mg i.v.** alle 3–4 min, max. 10 mg; Antiemetikum nur bei Übelkeit (Dimenhydrinat 62 mg i.v.); sehr ängstlich: Midazolam erwägen (BPR).',
      'Re-Evaluation alle 5 min, Verlaufs-EKG ca. alle 15 min bzw. bei Änderung; Ziel NRS ≤ 3–4.'
    ],
    redflags: [
      '**Erst-AP, Ruhe-AP, CCS IV, Crescendo, > 20 min** → instabile AP = ACS.',
      '**Nitrat-Falle:** PDE-5-Hemmer und **RV-Infarkt** (inferior → V2R–V4R ableiten) – letaler RR-Abfall.',
      'Ansprechen auf Nitro schließt einen Infarkt **nie** aus.',
      'RR-Differenz > 20 mmHg → Aortensyndrom: keine Antikoagulation.',
      'NA: jeder ACS-Verdacht, Instabilität (RRsys < 90–100), kardiogener Schock, Arrhythmien, therapierefraktäre Beschwerden.'
    ],
    transport: [
      'Stabile, rasch sistierende bekannte AP: schonender Transport nach 12-Kanal-EKG in **CPU / Kardiologie**.',
      'V. a. ACS: höchste Priorität, **EKG telemetrisch**, Voranmeldung in eine **PCI-Klinik mit 24/7-Herzkatheter** (STEMI möglichst direkt ins HKL).',
      'Patient nicht laufen lassen, Reanimationsbereitschaft; Übergabe nach ISBAR mit PDE-5-Anamnese und gegebenen Medikamenten.'
    ]
  },
  voll: [
    { h: '1. Krankheitsbild, Erläuterungen & Pathophysiologie', t: [
      '**Definition & Einordnung (Chronisches Koronarsyndrom / CCS)**',
      'Die Koronare Herzkrankheit (KHK, ischämische Herzkrankheit) ist die Manifestation der Atherosklerose in den Koronararterien mit chronischer und/oder akuter Minderversorgung des Myokards mit Sauerstoff. Die stabile Angina pectoris (AP; nach ESC 2019: Chronisches Koronarsyndrom, CCS) ist das typische Leitsymptom und beschreibt eine anfallsartige, schmerzhafte Brustenge infolge einer vorübergehenden Myokardischämie ohne Nekrose von Herzmuskelzellen. Charakteristisch ist, dass die Beschwerden wiederholt durch bekannte Belastungen ausgelöst werden und in Ruhe (innerhalb von ≤ 20 Min.) oder nach Nitratgabe (nach ca. 5 Min.) abklingen.',
      '**Ätiologie & Risikofaktoren**',
      '**Hauptursache (~95 %):** Atherosklerose mit Plaquebildung in der Gefäßintima.',
      '**Seltene Ursachen:** Koronarspasmen (Prinzmetal-Angina), Mikroangiopathien (z. B. Diabetes mellitus), Koronarembolien, Gefäßanomalien.',
      '**Risikofaktoren:** Nikotin, Kokain, art. Hypertonie, Dyslipidämie, Adipositas, Bewegungsmangel, Diabetes mellitus, psychosozialer Stress, familiäre Disposition, Alter (Männer ≥ 45 J., Frauen ≥ 55 J.; Männer ca. 2x häufiger).',
      '**Lokalisation & Stenosegrad**',
      '**Gefäßbefall:** Ein-, Zwei- oder Dreigefäßerkrankung sowie hochgefährliche Hauptstammstenose der linken Koronararterie (LCA).',
      '**Klinische Schwellenwerte:** Ab ca. 50 % Lumeneinengung Ischämie unter Belastung; ab 70–80 % auch bereits in Ruhe.',
      '**Koronarreserve:** Gesundes Herz steigert Durchblutung bis auf das 4-Fache; bei stenosierten Gefäßen oft maximal Verdopplung möglich.',
      '**Tiefgehende Pathophysiologie:** Durch Plaquewachstum in der Gefäßintima sinken Gefäßlumen und Elastizität. Steigt durch physische oder psychische Belastung (sympathoadrenerge Reaktion) der myokardiale O₂-Verbrauch über das reduzierte Angebot, entsteht eine Myokardischämie mit Ischämieschmerz. Zellulär akkumulieren infolge der Hypoxie Laktat und saure Metaboliten, der pH-Wert fällt, Membranproteine verändern ihre Funktion und es kommt zum zellulären Kaliumverlust (Kontraktilitätsstörung). Reißt eine Plaque ein (Plaqueruptur), induzieren subendotheliales Kollagen und Gewebefaktor eine Thrombozytenaktivierung mit Thrombusbildung und Übergang in ein Akutes Koronarsyndrom (ACS).'
    ] },
    { h: '2. Anamnese & Schemata', t: [
      '**SAMPLER-Anamnese (BPR Basismaßnahmen)**',
      '**S:** Retrosternaler Druck-/Engeschmerz, Ausstrahlung, Dyspnoe, Übelkeit, Schwindel.',
      '**A:** Unverträglichkeiten (Nitrate, Pfefferminzöl, ASS, Heparin).',
      '**M:** Dauer-/Bedarfsmedikation (ASS, Statin, Betablocker, ACE-Hemmer, Nitrospray), Antikoagulanzien (DOAK, VKA). Obligat: PDE-5-Hemmer (Sildenafil, Vardenafil < 24 h; Tadalafil < 48 h, Lehrbuch teils bis 72 h)!',
      '**P:** Bekannte KHK, Z. n. Infarkt/PCI/Stent/ACVB, Hypertonie, Diabetes, pAVK.',
      '**L:** Letzte (umfangreiche) Mahlzeit als möglicher Auslöser.',
      '**E:** Auslöser (Belastung, Stress, Kälte vs. Ruhe).',
      '**R:** Nikotin, Hypertonie, Dyslipidämie, Diabetes, Adipositas.',
      '**OPQRST-Anamnese (Abgrenzung stabil vs. ACS)**',
      '**O (Onset):** Unter bekannter Belastung vs. in Ruhe oder erstmalig.',
      '**P (Provocation/Palliation):** Verstärkung durch Belastung/Kälte; Besserung durch Ruhe (≤ 20 Min.) und Nitrat (~5 Min.); atem-/druckunabhängig.',
      '**Q (Quality):** Dumpfes Druck-, Enge- oder Beklemmungsgefühl.',
      '**R (Region/Radiation):** Retrosternal; Ausstrahlung in linken Arm/Schulter (selten rechts), Hals, Unterkiefer, Zähne, Rücken, Epigastrium.',
      '**S (Severity):** NRS 0–10; Zunahme im Vergleich zu früher spricht für Instabilität.',
      '**T (Time):** ≤ 20 Min. bei stabiler AP; > 20 Min. trotz Ruhe/Nitrat = V. a. ACS!',
      '(Im PDF: Tabelle CCS-Stadium · Klinische Beschreibung (Canadian Cardiovascular Society) · Typische Beispiele & Bewertung.)',
      '• **CCS 0:** Stumme Ischämie (keine Beschwerden) · Keine Einschränkungen (cave: Diabetiker).',
      '• **CCS I:** Keine AP bei normaler körperlicher Belastung · Beschwerden nur bei schwerer Belastung (z. B. Bergsteigen, Ballsport).',
      '• **CCS II:** Geringe Beeinträchtigung normaler Aktivität · Zügiges Gehen, mehrere Stockwerke Treppensteigen, Kälte, Stress.',
      '• **CCS III:** Erhebliche Beeinträchtigung normaler Aktivität · Normales Gehen, 1 Stockwerk Treppensteigen.',
      '• **CCS IV:** AP bei geringster Belastung oder Ruheschmerzen · Anziehen, Toilettengang → Immer als instabile AP (ACS) werten!'
    ] },
    { h: '3. Symptome & Diagnostik', t: [
      '**Klinische Symptomatik & Apparative Diagnostik (SAA/BPR 2025)**',
      '**Leit- und Begleitsymptome:** Retrosternales Druck-/Engegefühl (Stenokardie) unter Belastung mit typischer Ausstrahlung; begleitend Dyspnoe, Übelkeit, Schwindelgefühl, Unruhe/Angst.',
      '**Basismonitoring & Untersuchung:** AF, SpO₂, Pulsfrequenz (Rhythmus, Pulsdefizit), Rekap-Zeit (< 2 s), NIBP zwingend an beiden Armen (Ausschluss RR-Differenz > 20 mmHg), Lungenauskultation, BZ, Temperatur, Neurostatus.',
      '12-Kanal-EKG (Pflicht < 10 Min. bei nichttraumatischem Brustschmerz): Im Intervall oft unauffällig; während Ischämie horizontale/deszendierende ST-Senkungen oder T-Veränderungen. Bei ST-Hebungen oder neuem LBBB V. a. STEMI/OMI (J-Punkt in ≥ 2 benachbarten Ableitungen: V2–V3 ≥ 0,25 mV Männer < 40 J., ≥ 0,20 mV Männer ≥ 40 J., ≥ 0,15 mV Frauen; übrige ≥ 0,10 mV).'
    ] },
    { h: '4. Differentialdiagnostik (Mimics & präklinische Abgrenzung)', t: [
      '(Im PDF: Tabelle Krankheitsbild (Mimic) · Leitsymptome & Charakteristik · Präklinische Abgrenzung (SAA/BPR 2025).)',
      '• **Akutes Koronarsyndrom:** Erstmalige AP, Ruheschmerz, Dauer > 20 Min., zunehmender Nitratbedarf · 12-Kanal-EKG (ST-Hebungen/-Senkungen, OMI); fehlendes Ansprechen auf Nitrospray.',
      '• **Akutes Aortensyndrom:** Schlagartiger, zerreißender, wandernder Schmerz (oft interskapulär) · RR-Differenz > 20 mmHg zwischen beiden Armen, Pulsdefizit, neurologische Ausfälle.',
      '• **Lungenarterienembolie:** Perakute Dyspnoe, Tachypnoe, atemabhängiger stechender Thoraxschmerz · Lunge auskultatorisch frei, Wells-Score / sPESI, EKG (S1Q3-Typ, T-Negativierung V1–V3).',
      '• **Spannungspneumothorax:** Atemnot, einseitig stechender Schmerz, Schock, Halsvenenstauung · Einseitig aufgehobenes Atemgeräusch, hypersonorer Klopfschall, Tracheadeviation.',
      '• **Myo- / Perikarditis:** Atem-/lageabhängiger Schmerz (Besserung beim Vornüberbeugen), Infekt · Diffuse, muldenförmige ST-Hebungen ohne reziproke Senkungen.',
      '• **Gastrointestinal / Hypervent.:** Brennender Oberbauchschmerz, Reflux vs. Tachypnoe, Kribbelparästhesien · Unauffälliges 12-Kanal-EKG; abdominelle Druckdolenz vs. Pfötchenstellung/Karpfenmund.'
    ] },
    { h: '5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '**Präklinische Grundregel & Basismaßnahmen**',
      'Wird der Rettungsdienst zu einem KHK-Patienten mit aktuellen pektanginösen Beschwerden gerufen, kommt dieser mit seiner stabilen AP nicht mehr zurecht → bis zum Beweis des Gegenteils als instabile AP (ACS) werten und behandeln!',
      '**Lagerung & Betreuung:** Physische/psychische Ruhe ("Talk down"), keine Eigenbelastung. Stabil: Oberkörper 30–60° hoch (Herzbett); Hypotonie/Schock: Flachlagerung. Kontinuierliches Monitoring inkl. Defibrillationsbereitschaft, Wärmeerhalt.',
      '**Sauerstofftherapie (SAA Sauerstoff / BPR ACS 2025):** Keine Routine-O₂-Gabe bei SpO₂ ≥ 90 %! Indiziert nur bei SpO₂ < 90 %, Dyspnoe oder Herzinsuffizienz mit Ziel-SpO₂ 94–96 % (COPD: 88–92 %). (Nachrangig: Ältere Lehrbücher nennen teils 94–98 %.)',
      '**Invasive Maßnahmen:** Periphervenöser i.v.-Zugang vor jeder Medikamentengabe (zwingend vor GTN!). Keine i.m.-Injektionen (Lysegefahr!).',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation · Absolute Kontraindikationen (NotSan) · Dosierung & Applikation · Wichtigste UAW.)',
      '• **Glyceroltrinitrat:** Kardiales Lungenödem; hypertensiver Notfall (kardial); Myokardinfarkt (nicht routinemäßig) · KI: Hypotonie (RR syst. < 100 mmHg), Schock, PDE-5-Hemmer (< 24–48 h) [SAA: „gleichzeitige Einnahme“, Stunden = Lehrbuch], RV-Infarkt, schwere Klappenstenosen, HOCM, Hirndruck, < 12 J. · 0,4 mg (1 Hub) s.l. (nicht schütteln); 1x Rep. nach 5 Min. Zwingend i.v.-Zugang vorab! · UAW: Blutdruckabfall, Kollaps, Reflextachykardie, Kopfschmerz, Flush.',
      '• **Acetylsalicylsäure (ASS):** Akutes Koronarsyndrom (bei Übergang in iAP/Infarkt) · KI: Überempfindlichkeit, aktive innere Blutung, Trauma mit Blutungsgefahr, V. a. Aortensyndrom, 3. Trimenon, < 18 J. · 250 mg langsam i.v. (oder 200 mg p.o.); keine Repetition · UAW: Blutungsgefahr, Bronchospasmus, GI-Beschwerden.',
      '• **Heparin:** Akutes Koronarsyndrom (bei Übergang in iAP/Infarkt) · KI: HIT, aktive Blutung, Trauma/OP < 4 Wo., V. a. ICB/Apoplex, Aortensyndrom, schwerste Hypertonie (Vor-Antikoagulation bei ACS keine KI!) · 5.000 I.E. i.v. Einmalbolus; keine Repetition · UAW: Blutungsgefahr, Allergie, HIT.',
      '• **Morphin:** Starke Schmerzen beim ACS (NRS ≥ 6) · KI: Überempfindlichkeit, schwere Bewusstseinsstörung, Atemdepression, < 21 kgKG (~6 J.) · 2 mg fraktioniert i.v. alle 3–4 Min.; Max.: 10 mg · UAW: Atemdepression, Hypotonie, Bradykardie, Übelkeit.',
      '**Nachrangiger Lehrbuchhinweis:** Ältere Lehrbücher nennen teils 1–3 Hübe GTN (0,4–1,2 mg) oder 150–500 mg ASS; verbindlich nach SAA 2025 sind 0,4 mg GTN pro Gabe und 250 mg ASS i.v.',
      '**Re-Evaluation:** Alle 5 Min. Vitalparameter (NIBP, HF, SpO₂, Rhythmus) kontrollieren; Ziel Schmerzreduktion NRS ≤ 3–4; nach Morphin AF/Kapnometrie überwachen; bei Beschwerdedynamik Verlaufs-12-Kanal-EKG [BPR ACS: Verlaufs-EKG ca. alle 15 min bzw. bei Änderung der Symptomatik].'
    ] },
    { h: '6. Behandlungsablauf als Flussdiagramm (SAA/BPR 2025)', t: [
      '(Im PDF: Flussdiagramm; Farben: Start/Stopp, Prozess, Ja/Nein-Entscheidung, SAA / Medikament / Anschluss-BPR, Warnhinweis / KI.) Die Schritte:',
      '• **Nichttraumatischer Brustschmerz / AP** → BPR Basismaßnahmen & <c>ABCDE: Ruhe, OK 30–60°, RR an BEIDEN Armen, 12-Kanal-EKG < 10 Min., SpO₂.',
      '• **RR-Diff. > 20 mmHg o. reißend?** JA → BPR Akutes Aortensyndrom: KI: KEIN ASS / KEIN Heparin! Ziel-RR 100–120 mmHg, NA.',
      '• NEIN → **SpO₂ < 90 % o. Dyspnoe / HI?** JA → SAA Sauerstoff: Ziel-SpO₂ 94–96 % (bei COPD 88–92 %).',
      '• NEIN / nach O₂ → **Erst-AP, Ruhe, > 20 min, CCS 4 oder EKG-Ischämie? (V. a. ACS)** JA → Anschluss-BPR Akutes Koronarsyndrom (S. 116) & NA-Ruf: i.v.-Zugang, Telemetrie-EKG (bei Inf. V3R–V6R) [BPR ACS: V2R–V4R], KI-Check: ASS 250 mg i.v. + Heparin 5.000 I.E. i.v.; bei NRS ≥ 6: Morphin 2 mg titriert i.v. (max. 10 mg); bei Pneu/LAE: Wechsel in BPR Dyspnoe / BPR LAE.',
      '• NEIN → **SAA Glyceroltrinitrat (bei Beschw.):** vorab i.v.-Zugang + KI-Check (RR ≥ 100, kein PDE-5 < 48 h, kein RV-Infarkt): 0,4 mg s.l.',
      '• **Re-Evaluation alle 5 Min. & Transport:** CPU / 24/7-Herzkatheterlabor (PCI) → Übergabe (ISBAR): Schockraum / CPU / HKL.'
    ] },
    { h: '7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '**Besondere Patientengruppen**',
      '**Geriatrie, Diabetiker & Frauen:** Häufig atypische Symptomatik oder stumme Ischämie (diabetische Neuropathie) ohne Brustschmerz; oft isolierte Dyspnoe, Übelkeit, Oberbauchschmerz (Frauen: NAN-Syndrom Nase-Arm-Nabel) oder Leistungsknick.',
      '**Vormedikation:** Betablocker maskieren Tachykardie; Vor-Antikoagulation (DOAK/VKA) ist beim ACS keine KI gegen Heparin.',
      '**Kinder & Schwangere:** Eigenständige KHK-Verläufe: Hinweis: In den vorliegenden Quellen nicht dokumentiert. Altersgrenzen SAA 2025 beachten (GTN ≥ 12 J., ASS ≥ 18 J., ASS im 3. Trimenon KI).',
      '**Red Flags & Prüfungsfallstricke**',
      '**Erstmanifestation & CCS 4:** Jede erstmalige AP und CCS 4 gelten zwingend als instabile AP (ACS).',
      '**Kein diagnostischer Nitro-Test:** Nitrospray schließt einen Herzinfarkt niemals sicher aus.',
      '**Nitrat-Falle (RV-Infarkt & PDE-5):** Bei inferiorem STEMI (II, III, aVF) erst V3R–V6R ableiten; bei PDE-5-Hemmern droht letaler RR-Abfall.',
      '**NA-Indikation & § 2a NotSanG:** NA zwingend bei ACS-Verdacht, Instabilität, Arrhythmien oder refraktären Schmerzen; bis Eintreffen eigenverantwortlich Basismaßnahmen, EKG, O₂, i.v.-Zugang, GTN und bei ACS ASS, Heparin, Morphin.'
    ] },
    { h: '8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Taktik & Zielklinik:** Bei stabiler, rasch sistierender bekannter AP schonender Transport nach 12-Kanal-EKG zur Abklärung (CPU / Kardiologie). Bei V. a. ACS (instabile AP/Infarkt) höchste Transportpriorität mit Voranmeldung in eine Klinik mit 24/7-Herzkatheterlabor (Ziel: Contact-to-Balloon < 90 Min.).',
      '**ISBAR-Übergabe:** I: NotSan Weber, RTW 2/83-1, Übergabe Herr M., 64 J. | S: Bekannte KHK, heute belastungsabhängiger AP-Anfall mit verzögertem Abklingen (> 15 Min.), V. a. Übergang in instabile AP (NSTE-ACS). | B: 2-Gefäß-KHK, Hypertonie; ASS 100 mg, Bisoprolol, Ramipril; keine PDE-5-Hemmer. | A: RR beidseits 145/85 mmHg, HF 76/min SR, SpO₂ 97 % (Raumluft); 12-Kanal-EKG ohne ST-Hebung, transiente ST-Senkung V4–V5; nach 1 Hub GTN (0,4 mg s.l.), 250 mg ASS & 5.000 I.E. Heparin i.v. aktuell beschwerdefrei (NRS 0). | R: Übernahme auf die Chest Pain Unit zur seriellen Troponin-Kontrolle.'
    ] },
    { h: '9. Verwendete Quellen', t: [
      '1. SAA/BPR 2025 (6-Länder-AG der ÄLRD, Stand 30.04.2025): Vorwort/Recht (S. 7–10), SAA i.v.-Zugang (S. 21), ASS (S. 43), GTN (S. 55), Heparin (S. 56), Metoprolol (S. 60), Morphin (S. 62), Sauerstoff (S. 68); BPR Basismaßnahmen/<c>ABCDE/SAMPLER/OPQRST (S. 73–78), Nichttraumatischer Brustschmerz (S. 102–103), Schmerzen (S. 104–105), Akutes Koronarsyndrom (S. 116–117). | 2. 00_Gesamt_Krankheitsbilder.pdf: Block 1 (S. 1–3, 8). | 3. Notfallsanitäter – Retten (Thieme, Kap. 1–6): Kap. 23.3.5, Kap. 24.7 (KHK/stabile AP, S. 613–617), Kap. 24.8 (ACS, S. 617–624). | 4. Notfallsanitäter Heute (Elsevier, Kap. F & G): Kap. 27.1.1, Kap. 27.2.4–27.2.5 (KHK, CCS, S. 652–655). | 5. Prüfungswissen Notfallsanitäter (Elsevier): Kap. 3.1.1 (KHK, stabile/instabile AP, S. 44– 46).'
    ] }
  ],
  faelle_kurz: {
    c1: 'Herr H., 66 J., bekannte Zweigefäß-KHK (Stent), sitzt bei 2 °C auf einer Parkbank: beim Tragen der Einkäufe dumpfer retrosternaler Druck (NRS 7) mit Ausstrahlung in linken Arm und Unterkiefer – **früher nur bei schwerer Gartenarbeit, heute bei leichtem Gehen**, seit 15 min in Ruhe keine Besserung, eigenes Nitrospray nur gering wirksam (NRS 6). **Tadalafil vor 36 h.** AF 20, leichte Dyspnoe, SpO₂ 94 %, Lunge frei, HF 74, RR 155/90 re / 150/88 li, GCS 15. EKG: **neue ST-Senkungen 0,15 mV in V4–V5**. **Nach 10 min:** NRS 8, kaltschweißig, RR 95/60, HF 102, **ST-Hebungen 0,25 mV in II, III, aVF**.'
  },
  karten: [
    { n: 'b1', typ: 'Theorie', q: 'KHK: Erkläre die Koronarreserve (gesund vs. stenosiert), die Stenose-Schwellen für Belastungs- und Ruheischämie, die zellulären Folgen der Hypoxie und den Übergang ins ACS.',
      a: ['Koronarreserve: gesund **4-fach**, stenosiert oft nur **2-fach**.',
        'Ischämie ab **~50 %** Lumeneinengung unter Belastung, ab **70–80 %** in Ruhe.',
        'Hypoxie → anaerobe Glykolyse, **Laktat**, pH ↓, Kaliumverlust, Ca²⁺-Überladung → Kontraktilität und elektrische Stabilität ↓.',
        '**Plaqueruptur** → Kollagen / Gewebefaktor frei → Thrombozyten + Gerinnung → Thrombus: partiell (iAP / NSTEMI) oder komplett (STEMI / OMI).'],
      lang: [
        'In rund 95 % der Fälle liegt der KHK eine Atherosklerose mit Plaquebildung in der Gefäßintima zugrunde. Durch Größenzunahme der Atherome verengt sich das Gefäßlumen und die Wandelastizität sinkt. Während ein gesundes Koronarsystem die Durchblutung bei Bedarf auf das Vierfache steigern kann, ist bei stenosierten Gefäßen oft maximal eine Verdopplung möglich (eingeschränkte Koronarreserve).',
        '• **Schwellenwerte:** Ab ca. 50 % Lumeneinengung treten unter Belastung ischämische Zustände mit Kontraktionsverlust auf; ab 70–80 % auch bereits in Ruhe.',
        '• **Zelluläre Folgen:** Steigt der O₂-Bedarf über das Angebot, kommt es zur Hypoxie mit Umschaltung auf anaerobe Glykolyse. Es akkumulieren Laktat und saure Metaboliten, der intrazelluläre pH-Wert sinkt, Membranproteine verändern ihre Funktion und es resultiert ein zellulärer Kaliumverlust (sowie intrazelluläre Ca2+-Überladung), was Kontraktilität und elektrische Stabilität beeinträchtigt.',
        '• **Übergang zum ACS:** Reißt die Oberfläche einer Plaque ein (Plaqueruptur), werden subendotheliales Kollagen und Gewebefaktor (TF) freigelegt. Thrombozytenadhäsion/-aktivierung (vWF, TXA2, ADP) und plasmatische Gerinnung bilden einen Thrombus, der das Gefäß partiell (iAP/NSTEMI) oder komplett (STEMI/OMI) verschließt.',
        '**Prüfer-Fallstrick / Red Flag:** Auch geringgradig stenosierende, aber lipidreiche („vulnerable“) Plaques können durch Ruptur unmittelbar ein ACS auslösen.'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Nenne die CCS-Stadien der stabilen AP, die Kriterien einer stabilen AP und die Merkmale, bei denen du präklinisch von einer instabilen AP (ACS) ausgehst.',
      a: ['**CCS 0** stumm, **I** nur schwere Belastung, **II** geringe, **III** erhebliche Einschränkung, **IV** geringste Belastung / Ruhe.',
        'Stabil (alle): AP bekannt, Auslöser bekannt, Abklingen in Ruhe **≤ 20 min**, Nitrat wirkt in **~5 min**.',
        'Instabil (eines genügt): **Erstmanifestation**, Ruhe-AP / **CCS IV**, Crescendo, **> 20 min** trotz Ruhe / Nitrat, steigender Nitratbedarf.'],
      lang: [
        'Die CCS-Klassifikation (Canadian Cardiovascular Society) gliedert die stabile AP in: CCS 0 (stumme Ischämie), CCS I (AP nur bei schwerer körperlicher Belastung), CCS II (geringe Beeinträchtigung normaler Aktivität, z. B. zügiges Gehen, mehrere Treppen), CCS III (erhebliche Beeinträchtigung normaler Aktivität, z. B. 1 Stockwerk, normales Gehen) und CCS IV (AP bei geringster Belastung oder Ruheschmerzen).',
        '• Kriterien der stabilen AP (alle müssen erfüllt sein): (1) AP ist dem Patienten bekannt, (2) Auslöser und Belastungsstufe sind bekannt, (3) spontanes Abklingen in Ruhe innerhalb von ≤ 20 min, (4) gutes Ansprechen auf Nitrate innerhalb von ca. 5 min.',
        '• Übergang in instabile AP (ACS) (1 Kriterium genügt): Jede Erstmanifestation, Ruheangina bzw. Stadium CCS IV, Zunahme von Schwere/Dauer/Häufigkeit (Crescendo-AP), Schmerzdauer > 20 min trotz Ruhe/Nitrat oder steigender Nitratbedarf.',
        '**Prüfer-Fallstrick / Red Flag:** Stadium CCS IV sowie jede erstmalig aufgetretene AP sind im Rettungsdienst zwingend wie eine instabile AP (ACS) zu behandeln.'
      ] },
    { n: 'b3', typ: 'Warum-Frage', q: 'Warum ist ein „diagnostischer Nitro-Test“ obsolet, und wie unterscheiden sich beim Erwachsenen SAA/BPR 2025 und ältere Lehrbücher bei Glyceroltrinitrat, ASS und Sauerstoff?',
      a: ['Nitro-Ansprechen schließt einen Infarkt **nicht** aus → nur therapeutisch einsetzen; RD-Einsatz bei bekannter KHK = ACS bis zum Beweis des Gegenteils.',
        '**GTN:** SAA **0,4 mg** s.l., 1× Rep. nach 5 min (Lehrbuch 1–3 Hübe).',
        '**ASS:** SAA **250 mg i.v.** / 200 mg p.o., keine Repetition (Lehrbuch 150–500 mg).',
        '**O₂ (BPR ACS):** keine Routine bei SpO₂ > 90 %; bei Hypoxie / Dyspnoe / Herzinsuffizienz Ziel **94–96 %** (Lehrbuch teils 94–98 % / High-Flow).'],
      lang: [
        '**Kein diagnostischer Nitro-Test:** Das Ansprechen auf Nitrospray schließt einen akuten Myokardinfarkt nicht sicher aus; Nitrate dürfen ausschließlich therapeutisch eingesetzt werden. Zudem gilt: Wird der Rettungsdienst zu einem Patienten mit bekannter KHK gerufen, kommt dieser mit seiner stabilen AP nicht mehr zurecht – die Situation ist bis zum Beweis des Gegenteils als ACS zu werten.',
        '**Kollisionsregeln (SAA/BPR 2025 schlägt ältere Lehrbücher):**',
        '1. Glyceroltrinitrat: SAA 2025 strikt 0,4 mg (1 Hub) s.l., 1× Repetition nach 5 min (nicht routinemäßig beim Infarkt). Ältere Lehrbücher nennen 1–3 Hübe (0,4–1,2 mg).',
        '2. Acetylsalicylsäure (ASS): SAA 2025 strikt 250 mg langsam i.v. (oder 200 mg p.o.), keine Repetition. Ältere Lehrbücher nennen 150–500 mg.',
        '3. Sauerstoff: SAA/BPR ACS 2025 strikt keine Routine-O₂-Gabe bei SpO₂ ≥ 90 %! Gabe nur bei SpO₂ < 90 %, Dyspnoe oder Herzinsuffizienz mit Ziel-SpO₂ 94–96 % (bei COPD/Hyperkapnierisiko 88–92 %). Ältere Lehrbücher nennen teils 94–98 % oder generelle High-Flow-Gabe.',
        '**Prüfer-Fallstrick / Red Flag:** In Prüfungen führt unkritische Sauerstoffgabe bei SpO₂ ≥ 90 % ohne Dyspnoe zur Hyperoxämie-Falle (koronare Vasokonstriktion!).'
      ] },
    { n: 'b4', typ: 'Theorie', q: 'Wie grenzt du KHK / ACS präklinisch gegen Aortensyndrom, LAE, Spannungspneumothorax und Perikarditis ab?',
      a: ['**Aortensyndrom:** reißender, wandernder Schmerz, **RR-Differenz > 20 mmHg**, Pulsdefizit, Neurologie (Typ A kann inferioren STEMI imitieren).',
        '**LAE:** perakute Dyspnoe, atemabhängiger Schmerz, **freie Lunge**, S1Q3 / T-Neg. V1–V3, Wells / sPESI.',
        '**Spannungspneu:** einseitig kein Atemgeräusch, **hypersonor**, Trachealdeviation, Halsvenenstau.',
        '**Perikarditis:** atem-/lageabhängig, Infekt, **diffuse muldenförmige ST-Hebungen** ohne reziproke Senkungen.'],
      lang: [
        '1. Akutes Aortensyndrom: Schlagartiger, zerreißender, oft wandernder Vernichtungsschmerz (häufig zwischen den Schulterblättern). Abgrenzung: RR-Differenz > 20 mmHg zwischen beiden Armen, Pulsdefizit, evtl. neurologische Ausfälle (Cave: Typ-A-Dissektion kann RCA verlegen und inferioren STEMI imitieren!).',
        '2. Lungenarterienembolie (LAE): Perakute Dyspnoe, Tachypnoe, atemabhängiger stechender Thoraxschmerz, persistierende Zyanose. Abgrenzung: auskultatorisch freie Lunge trotz schwerer Atemnot, ggf. SIQIII-Typ / T-Negativierung V1–V3, Wells-Score & sPESI.',
        '3. Spannungspneumothorax: Akute Dyspnoe, einseitiger stechender Schmerz, Schock, Halsvenenstauung. Abgrenzung: einseitig aufgehobenes Atemgeräusch, hypersonorer Klopfschall, Tracheadeviation.',
        '4. Myo-/Perikarditis: Atem- und lageabhängiger stechender Schmerz (Besserung beim Vornüberbeugen, Verschlimmerung im Liegen), Infektanamnese. Abgrenzung: diffuse, muldenförmige ST-Hebungen ohne reziproke Senkungen.',
        '**Prüfer-Fallstrick / Red Flag:** Die beidseitige RR-Messung vor ASS/Heparin ist überlebenswichtig: Bei verkanntem Aortensyndrom führt Antikoagulation zum Verbluten.'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'Wie wirkt Glyceroltrinitrat, welchen Zugang brauchst du vor der Gabe, welche Kontraindikationen nennt die SAA – und warum nicht zeitgleich mit Metoprolol?',
      a: ['NO → Guanylylcyclase → **cGMP** → Gefäßrelaxation, v. a. **venös** (Vorlast ↓), Koronardilatation.',
        'Vorher **sicherer i.v.-Zugang** (Volumen bei RR-Sturz).',
        'KI (SAA): Unverträglichkeit (auch Pfefferminzöl), Schock, **RRsys < 100**, **RV-Infarkt**, **PDE-5-Hemmer**, schwere Klappenstenosen, HOCM, Hirndruck, **< 12 J.**',
        'Metoprolol und GTN sind beide hypotensiv → laut SAA Metoprolol **keine zeitgleiche Gabe**.'],
      lang: [
        '**Wirkmechanismus Glyceroltrinitrat:** Freisetzung von NO → Aktivierung der Guanylylcyclase → cGMP-Anstieg → Relaxation der glatten Gefäßmuskulatur → primär venöse Vasodilatation (Vorlastsenkung durch venöses Pooling), geringere Nachlastsenkung und Dilatation der Koronararterien → Verbesserung der myokardialen O₂-Bilanz.',
        '**Zwingende Voraussetzung:** Vor der Nitratgabe muss zwingend ein sicherer i.v.-Zugang etabliert sein (um bei einem Blutdrucksturz sofort Volumen geben zu können).',
        '**Absolute Kontraindikationen (SAA 2025):** Hypotonie (RRsyst < 100 mmHg), Schock, Einnahme von PDE-5-Hemmern (Sildenafil/Vardenafil < 24 h, Tadalafil < 48 h), inferiorer Infarkt mit Rechtsherzbeteiligung (RV-Infarkt), schwere Klappenstenosen (Aorten-/Mitralstenose), HOCM, erhöhter Hirndruck, Überempfindlichkeit, Alter < 12 Jahre.',
        '**Metoprolol-Kollision:** Beide beim ACS fakultativ indizierten Medikamente (Metoprolol und Glyceroltrinitrat) wirken hypotensiv. Gemäß SAA Metoprolol 2025 ist eine zeitgleiche Gabe strikt zu unterlassen.',
        '**Prüfer-Fallstrick / Red Flag:** Spray vor Applikation nicht schütteln; Mundschleimhaut sollte feucht sein. Keine i.m.-Injektionen beim ACS wegen Lysegefahr!'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Bei wem verläuft eine Myokardischämie atypisch oder stumm, welche Ersatzsymptome zeigen sich, und wann ist bei KHK / ACS der Notarzt zwingend?',
      a: ['**Diabetiker** (Polyneuropathie), **Frauen**, **Ältere**, Niereninsuffizienz, Demenz.',
        'Ersatzsymptome: isolierte **Dyspnoe**, Übelkeit, Oberbauchschmerz, Schwindel, Synkope, Leistungsknick.',
        'NA zwingend: **jeder ACS-Verdacht**, RRsys < 90–100 / kardiogener Schock, maligne Arrhythmien, therapierefraktäre Beschwerden, respiratorische Insuffizienz.',
        'Vor-Antikoagulation (DOAK / VKA) ist beim ACS **keine KI** für Heparin.'],
      lang: [
        '**Atypische / stumme Ischämien:** Häufig bei Diabetikern (diabetische Polyneuropathie schädigt schmerzleitende Fasern), Frauen, geriatrischen Patienten (> 75 J.), chronischer Niereninsuffizienz und Demenz. Typische Ersatzsymptome sind isolierte Dyspnoe, Übelkeit/Erbrechen, Oberbauchschmerzen, Schwindel, Synkope oder akuter Leistungsknick. § 2a NotSanG (4 kumulative Voraussetzungen): (1) Maßnahme in Ausbildung erlernt, (2) wird sicher beherrscht, (3) dient der Abwendung von Lebensgefahr oder wesentlicher Folgeschäden, (4) Notarzt ist nicht rechtzeitig verfügbar.',
        '**Zwingende Notarztindikation:** Jeder Verdacht auf ACS (instabile AP, NSTEMI, STEMI/OMI), hämodynamische Instabilität (RRsyst < 90–100 mmHg), kardiogener Schock, maligne Arrhythmien, therapierefraktäre Beschwerden oder drohende respiratorische Insuffizienz.',
        '**Prüfer-Fallstrick / Red Flag:** Vorbestehende Antikoagulation (DOAK/VKA) stellt beim ACS laut BPR 2025 keine Kontraindikation gegen die Heparingabe (5.000 I.E. i.v.) dar!'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Wie schätzt du Herrn H. ein, wie ordnest du seine Befunde nach <c>ABCDE, und was folgt aus RR 155/90 rechts vs. 150/88 links?',
      a: ['Nichttraumatischer Brustschmerz = **potenziell kritisch**.',
        'B: leichte Dyspnoe, AF 20, SpO₂ 94 %, Lunge frei; C: HF 74, RR 155/90, **ST-Senkungen V4–V5**; D: GCS 15, BZ 118; E: Kälte.',
        'RR beidseits Pflicht (BPR Brustschmerz): Differenz **5 mmHg < 20 mmHg** → kein Hinweis auf Aortensyndrom, ASS / Heparin nicht blockiert.'],
      lang: [
        '**Ersteindruck & Einstufung:** Patient mit Leitsymptom „nichttraumatischer Brustschmerz“ ist bis zum Beweis des Gegenteils immer als potenziell kritisch einzustufen. <c>ABCDE-Befundung: <c> keine kritische Blutung | A Atemwege frei, spricht | B leichte Dyspnoe, AF 20/min, SpO₂ 94 % (Raumluft), Lunge bds. frei | C Radialispuls 74/min regelmäßig kräftig, Rekap < 2 s, RR rechts 155/90 mmHg, links 150/88 mmHg, EKG mit ST-Senkungen V4–V5 | D GCS 15, BZ 118 mg/dl | E 36,6 °C, Kälteexposition.',
        '**Beidseitige RR-Messung:** Zwingend nach BPR Nichttraumatischer Brustschmerz (S. 102) zum Ausschluss eines Akuten Aortensyndroms (Grenzwert: Differenz > 20 mmHg). Die Differenz von 5 mmHg ist unauffällig – es liegt kein Anhalt für eine Aortendissektion vor, sodass die antithrombotische ACS-Therapie (ASS/Heparin) nicht blockiert ist.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'In welches CCS-Stadium ordnest du Herrn H. ein, warum liegt keine stabile AP mehr vor, und wie lautet deine Arbeitsdiagnose vor dem Twist?',
      a: ['Früher **CCS I** (nur schwere Gartenarbeit), jetzt bei leichtem Gehen → **CCS III/IV**.',
        'Belastungsschwelle gesunken, > 15 min in Ruhe keine Besserung, **Nitrat wirkt kaum**, neue **ST-Senkungen**.',
        'Arbeitsdiagnose: **NSTE-ACS** (instabile AP / NSTEMI) bei bekannter Zweigefäß-KHK.'],
      lang: [
        '**CCS-Einordnung:** Früher entsprachen die Beschwerden (nur bei schwerer Gartenarbeit) dem Stadium CCS I. Aktuell treten sie bereits bei leichtem Gehen auf und klingen in Ruhe über 15 Minuten sowie auf Nitrat nicht ab → klinisch Verschlechterung bis in den Übergangsbereich CCS III/IV.',
        '**Ausschluss stabile AP:** Für eine stabile AP müssten Belastungsschwelle, Ruhelinderung (≤ 20 min) und gutes Nitratansprechen konstant vorliegen. Durch die deutliche Herabsetzung der Belastungsschwelle, die unzureichende Nitratwirkung und die neu aufgetretenen ST-Senkungen in V4–V5 sind die Kriterien der Instabilität erfüllt.',
        '**Arbeitsdiagnose vor Twist:** Akutes Koronarsyndrom ohne ST-Hebung (NSTE-ACS / instabile AP bzw. NSTEMI) auf dem Boden einer bekannten Zweigefäß-KHK.'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Welche Basismaßnahmen ergreifst du bei Herrn H., und bekommt er bei SpO₂ 94 % mit leichter Dyspnoe Sauerstoff?',
      a: ['Nicht laufen lassen, „Talk down“, Oberkörper **30–60°**, **Wärmeerhalt** (Kälte = Koronarkonstriktion), Monitoring + Defi-Bereitschaft, i.v.-Zugang, keine i.m.-Injektion.',
        'O₂: keine Routine bei SpO₂ > 90 %, aber **Dyspnoe** ist eine Indikation → niedrig dosiert, titriert (z. B. 2–4 l/min) auf **94–96 %** (BPR ACS).'],
      lang: [
        '**Basismaßnahmen:** Sofortige Beendigung jeder körperlichen Anstrengung (Patient nicht laufen lassen), ruhige Ansprache („Talk down“) zur Sympathikus-Senkung, Oberkörperhochlagerung 30–60° (Herzbett bei stabilem Kreislauf), Wärmeerhalt (Kälte triggert Koronarkonstriktion!), kontinuierliches Monitoring (EKG, NIBP, SpO₂, AF) inkl. Defibrillationsbereitschaft sowie Anlage eines i.v.-Zugangs (vorzugsweise linker Arm, keine i.m.-Injektion).',
        '**Sauerstofftherapie nach SAA/BPR ACS 2025:** Bei SpO₂ ≥ 90 % erfolgt keine Routinegabe; bei bestehender Dyspnoe (hier: leichte Dyspnoe + AF 20/min) ist jedoch eine niedrig-dosierte, titrierende O₂-Gabe (z. B. 2–4 l/min über Nasenbrille) indiziert mit dem verbindlichen Ziel-SpO₂ von 94–96 % (Hyperoxämie vermeiden).'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Herr H. hat RR 155/90 und NRS 6. Warum gibst du trotzdem kein Glyceroltrinitrat?',
      a: ['**Tadalafil vor 36 h** – PDE-5-Hemmer = absolute KI (SAA: gleichzeitige Einnahme; Tadalafil wirkt **≥ 48 h**).',
        'Nitrat (cGMP-Bildung) + PDE-5-Hemmer (cGMP-Abbau gehemmt) → **lebensbedrohlicher RR-Abfall**.',
        'Vor jedem Nitrat aktiv und diskret nach PDE-5-Hemmern fragen.'],
      lang: [
        'Obwohl der systolische Blutdruck mit 155 mmHg ausreichend hoch erscheint, liegt eine absolute Kontraindikation gegen Glyceroltrinitrat vor: Herr H. hat vor 36 Stunden Tadalafil (10 mg) eingenommen. Tadalafil ist ein langwirksamer Phosphodiesterase-5-Hemmer mit einer Wirk-/Sperrzeit von mindestens 48 Stunden (nach Lehrbuch bis 72 Stunden). Da sowohl Nitrate (über cGMP-Bildung) als auch PDE-5-Hemmer (über Hemmung des cGMP-Abbaus) denselben Signalweg verstärken, droht bei Kombination ein unkontrollierbarer, lebensbedrohlicher Blutdruckabfall mit Kreislaufkollaps und kritischer Koronarhypoperfusion.',
        '**Prüfer-Fallstrick / Red Flag:** Niemals Nitrospray geben, ohne explizit und diskret nach PDE-5-Hemmern (Erektionsstörung / pulmonale Hypertonie) gefragt zu haben!'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Welche Medikamente gibst du Herrn H. vor dem Twist nach BPR ACS und BPR Schmerzen – mit Dosis, Weg und Überwachung?',
      a: ['**ASS 250 mg langsam i.v.** (alternativ 200 mg p.o.), keine Repetition.',
        '**Heparin 5.000 I.E. i.v.**, keine Repetition.',
        '**Morphin 2 mg i.v.** alle 3–4 min bis NRS ≤ 3–4, **max. 10 mg** (NRS 6); Naloxon bereit, AF / Vigilanz / Kapnometrie.',
        'Antiemetikum nur bei Übelkeit (Dimenhydrinat 62 mg i.v.) – nicht prophylaktisch (BPR ACS).'],
      lang: [
        'Nach Ausschluss der Kontraindikationen (keine aktive Blutung, kein Aortensyndrom, keine Allergie, keine schwere Bewusstseins-/Atemstörung) werden gemäß BPR ACS & BPR Schmerzen verabreicht:',
        '1. Acetylsalicylsäure (SAA ASS 2025): 250 mg langsam i.v. (alternativ 200 mg p.o.), keine Repetition (Thrombozytenaggregationshemmung via COX-1).',
        '2. Heparin (SAA Heparin 2025): 5.000 I.E. i.v. als Einmalbolus, keine Repetition (Antithrombin-III-Aktivierung).',
        '3. Morphin (SAA Morphin / BPR Schmerzen 2025): Indiziert ab NRS ≥ 6 (hier NRS 6/10). Dosierung: 2 mg fraktioniert langsam i.v. alle 3–4 min bis Schmerzreduktion (Ziel NRS ≤ 3–4), Maximaldosis 10 mg. Antiemetikum (z. B. Dimenhydrinat 62 mg i.v. bei Bedarf/Übelkeit) und Naloxon bereithalten; engmaschige Überwachung von AF, Vigilanz und SpO₂/Kapnometrie.',
        '**Prüfer-Fallstrick / Red Flag:** Im BPR Schmerzen / ACS 2025 ist Morphin erst ab NRS ≥ 6 indiziert; ASS strikt 250 mg i.v. (nicht 300–500 mg!).'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'Twist: RR 95/60, HF 102, neue ST-Hebungen in II, III, aVF. Welche Komplikation vermutest du, welche Ableitungen schreibst du, und wie passt du Lagerung, Volumen und Nitrat an?',
      a: ['**Inferiorer STEMI** (meist RCA) mit V. a. **RV-Infarkt** (Hypotonie).',
        'BPR ACS: **V2R–V4R** (Kompendium: V3R–V6R); V7–V9 bei ST-Senkungen in V2–V4.',
        'Flach bzw. 15–30° statt Herzbett; ohne Lungenstauung vorsichtig **VEL 125–250 ml** unter Kontrolle.',
        'Nitrat **doppelt kontraindiziert** (RRsys < 100 + RV-Infarkt, dazu PDE-5).'],
      lang: [
        '**Analyse:** Die neu aufgetretenen ST-Hebungen (0,25 mV) in II, III und aVF belegen den akuten Übergang in einen inferioren STEMI (Hinterwandinfarkt, meist RCA-Verschluss). Der plötzliche Blutdruckabfall auf 95/60 mmHg mit Schwindel und Tachykardie deutet auf eine rechtsventrikuläre Beteiligung (RV-Infarkt) hin.',
        '**Erweiterte Diagnostik:** Zwingende Ableitung der rechtspräkordialen Ableitungen V3R–V6R (Nachweis des RV-Infarkts) sowie ggf. V7–V9 (streng posteriorer Infarkt bei V1–V3-Senkung).',
        '**Therapeutische Konsequenz:** (1) Flachlagerung (ggf. leichte Oberkörpererhöhung 15–30° statt Herzbett wegen Hypotonie), (2) Glyceroltrinitrat bleibt nun doppelt absolut kontraindiziert (RRsyst < 100 mmHg + V. a. RV-Infarkt → Gefahr des letalen Vorlastkollapses!), (3) bei fehlender Lungenstauung vorsichtiger kristalloider Volumenbolus (125–250 ml VEL i.v.) zur Sicherung der rechtsventrikulären Vorlast unter Auskultations-/RR-Kontrolle.'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Wie oft und woran re-evaluierst du Herrn H. nach Medikamenten und Twist, und warum ist der Notarzt zwingend?',
      a: ['Vitalwerte **alle 5 min** (NIBP, HF, SpO₂, AF, Rhythmus), besonders nach Morphin und Volumen; auf Atemdepression achten.',
        'Bei Beschwerdedynamik neues 12-Kanal-EKG, telemetrisch übermitteln.',
        'NA zwingend: **STEMI**, hämodynamische Instabilität, Risiko **maligner Arrhythmien** (VF / AV-Block bei RCA-Infarkt).'],
      lang: [
        '**Re-Evaluation:** Vitalparameter (NIBP, HF, SpO₂, AF, Herzrhythmus) engmaschig alle 5 Minuten kontrollieren (insbesondere nach Morphin- und Volumengabe). Nach Morphin auf die Atemdepressions-Trias (Hypoventilation, Miosis, Somnolenz) achten. Bei jeder Beschwerdedynamik erneutes 12-Kanal-EKG schreiben und telemetrisch übermitteln.',
        '**Notarztindikation:** Zwingend gegeben durch den Übergang in einen STEMI, die hämodynamische Instabilität (RR 95/60 mmHg) und das hohe Risiko maligner Arrhythmien (Kammerflimmern/AV-Block bei RCA-Infarkt). Bis zum Eintreffen des NEF handelt der NotSan im Rahmen des § 2a NotSanG / SAA/BPR 2025 eigenverantwortlich zur Abwendung von Lebensgefahr und Folgeschäden.'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Welche Taktik und Zielklinik wählst du für Herrn H. nach dem Twist, und wie lautet deine ISBAR-Übergabe?',
      a: ['Höchste Priorität, Sonderrechte, Reanimationsbereitschaft; **PCI-Klinik mit 24/7-HKL**, telemetrische Voranmeldung, möglichst **direkt ins HKL**.',
        'ISBAR: inferiorer STEMI mit V. a. RV-Beteiligung aus NSTE-ACS; Zweigefäß-KHK, **Tadalafil vor 36 h**; RR 95/60 → 105/65 nach 250 ml VEL; ASS 250 mg, Heparin 5.000 I.E., Morphin 4 mg, **kein Nitrat**.'],
      lang: [
        '**Einsatztaktik & Zielklinik:** Höchste Transportpriorität („Time is Muscle“), zügiger Transport ohne körperliche Belastung des Patienten unter Reanimationsbereitschaft (Sonderrechte) in ein überregionales Zentrum mit 24/7-Herzkatheterlabor (PCI-Klinik) unter direkter telemetrischer Voranmeldung (Ziel: Contact-to-Balloon-Zeit < 90 min; direkte Übergabe ins Herzkatheterlabor).',
        '**Muster-Übergabe (ISBAR):**',
        '• **I:** NotSan Weber, RTW 2/83-1, Übergabe von Herrn H., 66 Jahre.',
        '• **S:** Akuter inferiorer STEMI (II, III, aVF) mit V. a. Rechtsherzbeteiligung, initial aus einer instabilen AP (ST-Senkung V4–V5) entwickelt; EKG telemetrisch übermittelt.',
        '• **B:** Bekannte Zweigefäß-KHK (Z. n. Stent), Hypertonus; Dauermedikation ASS, Ramipril, Bisoprolol; Tadalafil vor 36 h eingenommen.',
        '• **A:** Im Verlauf RR-Abfall auf 95/60 mmHg, HF 102/min, SpO₂ 95 % unter 2 l O₂, Schmerzen NRS 8. Therapie: 250 mg ASS i.v., 5.000 I.E. Heparin i.v., 4 mg Morphin i.v. (aktuell NRS 3), kein Nitrat, 250 ml VEL i.v. (RR jetzt 105/65 mmHg).',
        '• **R:** Direkte Übernahme ins Herzkatheterlabor zur primären PCI empfohlen.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'KHK: Woran erkennst du eine stabile Angina pectoris, und welche Merkmale machen sie instabil?',
      a: ['Stabil: bekannte AP bei bekannter Belastung, dumpfer Druck retrosternal, Abklingen in Ruhe **≤ 20 min** / Nitrat **~5 min**.',
        'Instabil: **erstmalig**, in **Ruhe**, **> 20 min**, Crescendo, steigender Nitratbedarf, **CCS IV**, EKG-Ischämie.',
        'Atypisch bei Diabetikern, Frauen, Älteren: Dyspnoe, Übelkeit, Oberbauchschmerz.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'KHK: Was musst du vor Glyceroltrinitrat beim Erwachsenen prüfen?',
      a: ['**i.v.-Zugang** liegt.',
        '**RRsys ≥ 100 mmHg**, kein Schock (≤ 120 mmHg nur nach Abwägung).',
        '**Kein PDE-5-Hemmer**, kein **RV-Infarkt** (inferior → V2R–V4R), keine schwere Klappenstenose / HOCM, kein Hirndruck.',
        'Dosis **0,4 mg s.l.**, 1× Repetition nach 5 min.'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'KHK mit V. a. ACS: Wie behandelst du einen Erwachsenen nach BPR ACS (mit Dosierungen)?',
      a: ['Ruhe, 30–60°, Monitoring, Defi-Bereitschaft, i.v.-Zugang, **12-Kanal-EKG < 10 min**, telemetrisch an PCI-Klinik.',
        'O₂ nur bei Hypoxie / Dyspnoe / Herzinsuffizienz → **94–96 %**.',
        '**ASS 250 mg i.v.** + **Heparin 5.000 I.E. i.v.** (RR beidseits, kein Aortensyndrom).',
        'NRS ≥ 6: **Morphin 2 mg i.v.** alle 3–4 min, max. **10 mg**; Nitrat 0,4 mg s.l. nur nach KI-Check.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'KHK: Welche Prüfungsfallen gibt es beim Nitro-Test, bei Erektionsmitteln, beim inferioren Infarkt und bei Sauerstoff?',
      a: ['**Nitro-Test:** Ansprechen schließt einen Infarkt nicht aus.',
        '**PDE-5-Hemmer:** absolute KI für Nitrat – aktiv fragen.',
        '**Inferiorer Infarkt:** erst rechtspräkordial ableiten (RV-Infarkt = Nitrat-KI, Volumen statt Nitro).',
        '**Sauerstoff:** keine Routine bei SpO₂ > 90 % (Hyperoxämie).'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'KHK / ACS nach BPR ACS: Zeitziel für das 12-Kanal-EKG, ab welcher SpO₂ O₂ gegeben wird und mit welchem Ziel – und welche RR-Differenz zwischen den Armen lässt an ein Aortensyndrom denken?',
      a: ['12-Kanal-EKG **≤ 10 min** nach Erstkontakt.',
        'O₂ nur bei **SpO₂ < 90 %** (bzw. Dyspnoe / Herzinsuffizienz), Ziel **94–96 %** (BPR ACS; SAA Sauerstoff allgemein 92–96 %).',
        'RR-Differenz **> 20 mmHg** → Aortensyndrom, kein ASS / Heparin.'] }
  ]
});
