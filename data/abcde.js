/* <c>ABCDE nach Notfallart – Prüfen, Normwerte, Sofortmaßnahmen (Fahrplan Schritt 36.2, Plan 14.12.2026).
 * Seite: Wissen → Herangehensweise → „<c>ABCDE – Herangehensweise“ (#/herangehensweise/abcde/<patient>-<notfall>[-<alter>]),
 * Abkürzung in Einsatz → Scores & Schemata. Darstellung: js/herangehensweise.js.
 * Aufbau aus Bausteinen: base (jeder Patient) + notfall[n] (markiert mit dem Notfall) + patient[p] (markiert mit dem Patienten).
 * Eintrag = Text oder { t: Text, nicht: ['kind'] } (gilt nicht für diese Patienten).
 * Quellen: SAA/BPR 2025 S. 75–76 (<c>ABCDE, Instabilitäten), SAA Sauerstoff S. 68, SAA Glucose S. 54, SAA VEL S. 71, BPR ACS, BPR Schlaganfall,
 *   BPR Sepsis (qSOFA), BPR Hyperglykämie, BPR Hypothermie, BPR Polytrauma / Schockraumkriterien (S3-LL), BPR PLS / NLS;
 *   Prüfungswissen Notfallsanitäter Kap. 2, Tab. 2.6 (GEMS), 2.7 (Trauma), 2.8 (internistisch-neurologisch), 2.9 (Kind), 2.10 (Geriatrie);
 *   Lehrbuch Retten Tab. 35.1 (Normwerte Kinder), Kap. 19 (SpO₂ 94–98 %, BZ 60–100 nüchtern, AF < 8 / > 30), Kap. 36 (Geriatrie);
 *   Notfallsanitäter Heute Kap. 17 (Temperatur 36,0–37,5 °C, Brady-/Tachypnoe = unter / über der Altersnorm); Kompendium Themenbloecke Gyn
 *   (Blutvolumen + 30–50 %); App-Krankheitsbilder (SAA-geprüft). Werte-Quelle je Stufe: 'S' = SAA/BPR, 'L' = Lehrbuch. SAA/BPR gewinnt. */
window.ET_ABCDE = {
  quelle: 'SAA/BPR 2025 S. 75–76; Prüfungswissen Notfallsanitäter Tab. 2.6–2.10; Normwerte Kinder: Retten Tab. 35.1',
  patienten: [['erw', 'Erwachsene'], ['kind', 'Kind'], ['schwanger', 'Schwanger'], ['geri', 'Geriatrisch']],
  notfaelle: [['allg', 'Allgemein'], ['trauma', 'Trauma'], ['kardio', 'Herz-Kreislauf'], ['atmung', 'Atmung'], ['stoff', 'Stoffwechsel / Sepsis'], ['neuro', 'Neurologie'], ['intox', 'Intoxikation / Umwelt']],   // Kritik 11, F8: ganze Wörter
  alter: [['ng', 'Neugeborenes', '0–28 Tage'], ['sgl', 'Säugling', '< 1 Jahr'], ['kk', 'Kleinkind', '1–5 Jahre'], ['sk', 'Schulkind', '6–12 Jahre']],
  buchstaben: [['c', '<c>', 'Critical bleeding – kritische Blutung'], ['a', 'A', 'Airway – Atemweg'], ['b', 'B', 'Breathing – Atmung'], ['c2', 'C', 'Circulation – Kreislauf'], ['d', 'D', 'Disability – Neurologie'], ['e', 'E', 'Exposure / Environment – Entkleiden, Umgebung']],

  // ---------- Grundlage für jeden Patienten (SAA/BPR S. 75–76, Prüfungswissen Tab. 2.7 / 2.8) ----------
  base: {
    c: { pruef: ['sichtbare **spritzende Blutung**? (offene Wunden, Extremitätenstümpfe)', 'ausgeprägte Blässe'],
      sofort: ['manuelle Kompression, Druckverband, an der Extremität ggf. **Tourniquet** → BPR kritische Blutung', 'erst die Blutung stoppen, dann A („Treat first what kills first“)'] },
    a: { pruef: ['Atemweg frei? Spricht der Patient, ist A frei', 'Mund-Rachen-Raum: Fremdkörper, Blut, Erbrochenes, Zähne / Prothese, Schwellung', 'Atemgeräusch: Schnarchen, Gurgeln, **Stridor**'],
      sofort: [{ t: 'Atemwege freimachen: Kopf überstrecken / Esmarch, absaugen', nicht: ['kind'] }, 'freihalten: stabile Seitenlage, Guedel- / Wendl-Tubus', 'eskalierendes Atemwegsmanagement → BPR A-Problem / Atemwegsmanagement'] },
    b: { pruef: ['Atemfrequenz **eine Minute auszählen**', 'Atemtiefe, Atemmuster, Einziehungen, Atemhilfsmuskulatur', 'Thorax: Exkursion seitengleich? Auskultation im Seitenvergleich', 'Halsvenen: Einflussstauung?', 'Haut- / Lippenfarbe (Zyanose), **SpO₂**'],
      sofort: ['Sauerstoff nach SAA: Ziel SpO₂ **92–96 %**, bei Hyperkapnierisiko (COPD …) **88–92 %**', 'assistierte / kontrollierte Beatmung bei insuffizienter Atmung', 'Oberkörper hoch bei Atemnot (wenn der Kreislauf es zulässt)'] },
    c2: { pruef: ['Puls zentral und peripher: Frequenz, Rhythmus, Qualität', 'Haut: Farbe, Temperatur, Feuchte; **Rekapillarisierungszeit**', 'Blutdruck, EKG-Monitoring', 'Blutungszeichen: außen, Brust, Bauch, Becken, Beine'],
      sofort: ['bei Instabilität **i.v.-Zugang** (sonst i.o.)', { t: 'Volumenmangel: VEL nach SAA (> 12 J.: 500–1.000 ml i.v.)', nicht: ['kind'] }, 'Lagerung nach Kreislauf (Schocklage, Oberkörper hoch bei Atemnot)', 'Kreislaufstillstand → Reanimation'] },
    d: { pruef: ['Bewusstsein: **WASB**, dann **GCS**', 'Pupillen: Größe, Seitengleichheit, Lichtreaktion', 'Motorik und Sensibilität aller Extremitäten', '**Blutzucker** bei jeder Bewusstseinsstörung'],
      sofort: [{ t: 'Hypoglykämie: **Glucose 10 %: 8–10 g = 80–100 ml i.v.** in laufende VEL (SAA Glucose); wach + schluckfähig: oral', nicht: ['kind'] }, 'bewusstlos mit Schutzreflexen: stabile Seitenlage', 'neurologisches Defizit → BPR zentrales neurologisches Defizit / Schlaganfall'] },
    e: { pruef: ['entkleiden (so viel wie nötig), von Kopf bis Fuß ansehen', 'Verletzungen, Hautveränderungen, Einstichstellen, Pflaster', '**Temperatur** messen', 'Umgebung: Kälte, Hitze, Hinweise am Einsatzort'],
      sofort: ['Wärmeerhalt: zudecken, RTW heizen', 'Entscheidung: **kritisch oder nicht kritisch**? Kritisch → Notarzt, Neubeurteilung alle 3–5 min'] }
  },

  // ---------- Zusätze je Notfallart ----------
  notfall: {
    trauma: {
      c: { pruef: ['Unfallmechanismus (Kinematik): Hochrasanz, Sturzhöhe, Einklemmung', 'Amputation, spritzende Extremitätenblutung, Blutung am Rumpf'],
        sofort: ['Extremität: Kompressionsverband / Hämostyptikum, Hochlagerung, **Tourniquet** (BPR kritische Blutung)', 'Rumpf: Hämostyptikum und Packing, Kompressionsverband, **Beckenschlinge**'] },
      a: { pruef: ['Verdacht auf Wirbelsäulenverletzung? (Mechanismus, Nackenschmerz, Neurologie)', 'Gesichts- und Halsverletzungen, Blut im Mund, Zahntrümmer'],
        sofort: ['**manuelle HWS-Stabilisierung** in Neutralposition', 'Esmarch statt Überstrecken'] },
      b: { pruef: ['Thorax: Prellmarken, Hämatome, penetrierende Verletzung, **paradoxe Atmung**', 'tasten: Stabilität, Krepitation, Hautemphysem, Druckschmerz', '**Spannungspneumothorax**: einseitig kein Atemgeräusch, gestaute Halsvenen, Schock', 'ggf. Perkussion: hypersonor (Pneu) / gedämpft (Blut)'],
        sofort: ['Spannungspneumothorax: **Entlastungspunktion** (SAA)'] },
      c2: { pruef: ['Blutungsräume: Thorax, **Abdomen** (Prellmarken, Abwehrspannung), **Becken** (Mechanismus, Schmerz – nicht federn), Oberschenkel', '**Schockindex** HF / RRsys'],
        sofort: ['instabiles Becken vermutet: **Beckenschlinge**', { t: '**Tranexamsäure** nach SAA (15 mg/kg, max. 1 g, innerhalb 3 h; nicht bei Kindern < 6 J.)', nicht: ['schwanger'] }, { t: 'Ziel-RR ohne SHT **80–90 mmHg** systolisch, mit SHT **≥ 90–100** (S3-LL)', nicht: ['kind', 'schwanger'] }, 'Analgesie nach SAA'] },
      d: { pruef: ['GCS im Verlauf, Pupillen (Anisokorie?)', 'Durchblutung, Motorik, Sensibilität an allen Extremitäten – Querschnitt?'],
        sofort: ['SHT: keine permissive Hypotonie, Normoventilation, Kopf in Neutralposition'] },
      e: { pruef: ['Body-Check von Kopf bis Fuß, Rücken mit **Logroll** (achsengerechte 90°-Drehung)', 'Auskühlung = Teil der **tödlichen Trias** (Hypothermie, Azidose, Gerinnungsstörung)'],
        sofort: ['aktiver Wärmeerhalt', 'Immobilisation nach Indikation (NEXUS)', 'Schockraum-Kriterium erfüllt? → Voranmeldung'] }
    },
    kardio: {
      b: { pruef: ['feuchte Rasselgeräusche, schaumiges Sputum, Orthopnoe (**Lungenödem**)'],
        sofort: ['Lungenödem: Oberkörper hoch, Beine tief, **CPAP** nach BPR', { t: '**ACS: kein Sauerstoff bei SpO₂ über 90 %** (BPR ACS)', nicht: ['kind'] }] },
      c2: { pruef: [{ t: '**12-Kanal-EKG** innerhalb 10 min (STEMI?)', nicht: ['kind'] }, 'Brady- / Tachykardie: **Instabilitätskriterien** – Schock, Bewusstseinsstörung, Synkope, Myokardischämie, schwere Herzinsuffizienz (BPR)', 'RR an beiden Armen (Aortensyndrom, hypertensiver Notfall)', 'Schmerz nach OPQRST'],
        sofort: [{ t: 'ACS: ASS 250 mg i.v.; bei STEMI / OMI / NSTE-ACS mit Risikofaktoren dazu Heparin 5.000 I.E. i.v. (BPR ACS)', nicht: ['kind'] }, { t: 'Nitro 0,4 mg s.l. nur bei RRsys ≥ 100 mmHg', nicht: ['kind'] }, 'instabile Brady- / Tachykardie → BPR (Medikamente, Schrittmacher, Kardioversion durch NA)'] },
      d: { pruef: ['Synkope? Verwirrtheit durch Minderdurchblutung'] },
      e: { pruef: ['Beinödeme (Herzinsuffizienz), einseitig geschwollenes Bein (Thrombose → LAE)'] }
    },
    atmung: {
      a: { pruef: ['inspiratorischer **Stridor**, kloßige Sprache, Schwellung (Anaphylaxie, Epiglottitis, Fremdkörper)'],
        sofort: ['Fremdkörper / Atemwegsverlegung → BPR A-Problem', 'Anaphylaxie ab Grad II: **Epinephrin i.m.** – > 12 J. 0,5 mg · 6–12 J. 0,3 mg · < 6 J. 0,15 mg'] },
      b: { pruef: ['Giemen, Brummen, verlängerte Ausatmung, **Silent Chest**', 'Sprechdyspnoe (nur Wörter?), Lippenbremse, Kutschersitz', 'Hyperkapnierisiko bekannt? (COPD, Mukoviszidose, Thoraxdeformität, neuromuskulär, BMI > 40)'],
        sofort: ['Bronchialobstruktion: **Salbutamol** (+ Ipratropiumbromid) vernebeln nach SAA', 'COPD: Ziel SpO₂ **88–92 %**', 'Erschöpfung / AF fällt: assistiert beatmen, CPAP / NIV nach BPR'] },
      c2: { pruef: ['Tachykardie (Hypoxie, Salbutamol)'] },
      d: { pruef: ['Somnolenz bei Atemnot = Erschöpfung oder CO₂-Anstieg – Alarmzeichen'] },
      e: { pruef: ['Fieber (Pneumonie), Urtikaria (Anaphylaxie)'] }
    },
    stoff: {
      b: { pruef: ['tiefe, schnelle **Kussmaul-Atmung**, Azetongeruch (Ketoazidose)', 'Sepsis: AF **≥ 22/min** = qSOFA-Punkt'] },
      c2: { pruef: ['Exsikkose: stehende Hautfalten, trockene Schleimhäute', 'Sepsis: marmorierte oder warme Haut, Rekap > 2 s, RRsys **≤ 100** = qSOFA-Punkt'],
        sofort: ['Sepsis: Volumen nach BPR Sepsis, früh Voranmeldung', 'Hyperglykämie: großzügig VEL (BPR Hyperglykämie)'] },
      d: { pruef: ['**BZ immer** messen', 'Sepsis: GCS < 15 = qSOFA-Punkt', 'Hypoglykämie: Schwitzen, Unruhe, Krampf, auch Halbseitenlähmung möglich'] },
      e: { pruef: ['Temperatur: Fieber **> 38 °C** oder Hypothermie', 'Infektfokus: Haut, Wunden, Katheter, Urin, Lunge'] }
    },
    neuro: {
      a: { pruef: ['Zungenbiss, Erbrochenes, Schluckstörung – **Aspirationsgefahr**'], sofort: ['bewusstlos: stabile Seitenlage, absaugbereit'] },
      b: { pruef: ['pathologische Atemmuster (Cheyne-Stokes, Schnappatmung) bei Hirndruck'] },
      c2: { pruef: [{ t: 'RR: beim Schlaganfall **bis 220/120 tolerieren**', nicht: ['kind'] }, 'Herzrhythmus: Vorhofflimmern (Embolie)?'] },
      d: { pruef: [{ t: '**BE-FAST**, Zeitpunkt „zuletzt gesund gesehen“', nicht: ['kind'] }, 'GCS, Pupillen, Meningismus', 'Krampf: Dauer – **> 5 min = Status epilepticus**'],
        sofort: ['Status: **Midazolam** nach SAA / BPR Krampfanfall', { t: 'Schlaganfall: Stroke Unit mit Voranmeldung; keine orale Glucose vor Ausschluss einer Schluckstörung', nicht: ['kind'] }] },
      e: { pruef: ['Sturzverletzungen, Einnässen, Zungenbiss', 'Temperatur: Fieber (Meningitis? beim Schlaganfall Outcome schlechter)'] }
    },
    intox: {
      a: { pruef: ['Erbrochenes, Aspirationsgefahr bei Bewusstseinsstörung', 'Brand: Ruß im Mund, Heiserkeit, Stridor (**Inhalationstrauma**)'] },
      b: { pruef: ['Bradypnoe (**Opioide**)', '**CO**: SpO₂ zeigt falsch normale Werte', 'Reizgase: Husten, Lungenödem auch verzögert'],
        sofort: ['CO / Rauchgas: **15 l/min O₂ über Reservoir** – unabhängig von der SpO₂', 'Opioid-Atemdepression: beatmen, **Naloxon** titriert nach SAA'] },
      c2: { pruef: ['Rhythmusstörungen (Antidepressiva, Strom)', 'Hypothermie: Bradykardie, Kammerflimmern bei Bewegung'] },
      d: { pruef: ['Pupillen: **Miosis** (Opioide) / **Mydriasis** (Sympathomimetika, Anticholinergika)', 'BZ (Alkohol → Hypoglykämie)'] },
      e: { pruef: ['Eigenschutz: Gase, CO-Warner, Strom', 'Einstichstellen, Tablettenpackungen, Geruch', '**Kerntemperatur**: Hypothermie < 35 °C, Hitze', 'Strom: Ein- und Austrittsmarken'],
        sofort: ['Hypothermie: horizontal, nicht aktiv bewegen (**Afterdrop**), Wärmeerhalt', 'Verbrennung: Laienkühlung beenden, keine Kühlung durch den RD (BPR)'] }
    }
  },

  // ---------- Besonderheiten je Patient ----------
  patient: {
    kind: {
      a: { pruef: ['großer Kopf: Säugling in Neutralposition, nicht überstrecken (Schnüffelposition: nur leicht)', 'Stridor: Pseudokrupp oder Epiglottitis – bei Epiglottis-Verdacht nicht in den Rachen schauen'],
        sofort: ['Atemwege freimachen: Säugling Neutralposition, Kleinkind leichte Schnüffelposition, Esmarch, absaugen'] },
      b: { pruef: ['Einziehungen (interkostal, jugulär), Nasenflügeln, Kopfnicken', 'Atemfrequenz fällt bei Erschöpfung – **Alarmzeichen**, keine Besserung'] },
      c2: { pruef: ['Rekap an Stirn / Brustbein', '**Bradykardie = Hypoxie**, bis das Gegenteil bewiesen ist', 'RR-Abfall ist ein **spätes** Zeichen', 'Säugling: Fontanelle eingefallen (Dehydratation) / vorgewölbt (Hirndruck)'],
        sofort: ['Zugang: i.v. 2 Versuche in max. 5 min, sonst **i.o.** (BPR PLS)', 'Volumen: **VEL 10 ml/kgKG** (SAA, ≤ 12 J.)', 'HF < 60 mit Hypoxiezeichen trotz Beatmung → CPR (BPR PLS)', 'keine permissive Hypotonie – Ziel Normotension'] },
      d: { pruef: ['**Pädiatrisches Beurteilungsdreieck** (Tonus, Interaktion, Trösten, Blick, Sprache / Schreien)', 'Kinder-GCS unter 36 Monaten'],
        sofort: ['Hypoglykämie: **Glucose 0,2 g/kgKG** i.v. = 2 ml/kg Glucose 10 % (SAA; > 30 kg wie Erwachsene)'] },
      e: { pruef: ['kühlt schnell aus – Säuglinge zittern nicht', 'passt die Verletzung zur Schilderung? (Misshandlung)', 'Petechien (Meningokokken-Sepsis)'],
        sofort: ['nach der Untersuchung sofort wieder zudecken', 'Eltern einbeziehen, auf Augenhöhe untersuchen'] }
    },
    schwanger: {
      a: { pruef: ['erhöhte **Aspirationsgefahr**'] },
      b: { pruef: ['Zwerchfell hochgedrängt: weniger Reserve, Hypoxie kommt schneller'] },
      c2: { pruef: ['ab der **20. SSW**: RR-Abfall in Rückenlage = **Vena-cava-Kompression**', 'Blutvolumen + 30–50 %: Blutverlust wird lange kompensiert – normaler RR schließt Schock nicht aus', 'vaginale Blutung? (keine vaginale Untersuchung)'],
        sofort: ['**Linksseitenlage 15–30°** (auch auf der Vakuummatratze)', 'Ziel **Normotension** – keine permissive Hypotonie', 'SAA-Kontraindikation Schwangerschaft u. a.: Tranexamsäure, Esketamin, Urapidil'] },
      d: { pruef: ['Krampf, Kopfschmerz, Augenflimmern → **Eklampsie** (RR ≥ 140/90 nach der 20. SSW)'] },
      e: { pruef: ['SSW, Mutterpass, Kindsbewegungen, Wehen, Blasensprung', 'bretthart druckschmerzhafter Bauch + Schock = vorzeitige Plazentalösung'] }
    },
    geri: {
      a: { pruef: ['Zahnprothese: locker? entfernen', 'Kyphose: Kopf unterpolstern statt überstrecken'] },
      b: { pruef: ['Pneumonie oft **ohne** Fieber und Husten'] },
      c2: { pruef: ['**Betablocker**: im Schock oft keine Tachykardie', 'Hypertoniker: „normaler“ RR kann schon zu niedrig sein', 'Antikoagulanzien → Blutungsgefahr (auch intrakraniell)', 'ACS oft ohne Brustschmerz (Schwäche, Synkope, Verwirrtheit)'] },
      d: { pruef: ['**Delir oder Demenz**? Was ist neu? Angehörige / Pflege fragen', 'Hirnblutung auch ohne Bewusstseinsstörung möglich', 'Sturz: innere Ursache? (Synkope, Hypoglykämie, Infekt)'],
        sofort: ['Medikamente vorsichtig titrieren (z. B. Midazolam > 60 J. 1 mg)'] },
      e: { pruef: ['Temperatur **unzuverlässig**: Sepsis auch ohne Fieber', 'Hinweise vor Ort (GEMS): Medikamente, Schmerzpflaster, Hygiene, Vernachlässigung', 'Liegetrauma: Druckstellen, Auskühlung'] }
    }
  },

  // ---------- Werte je Buchstabe ----------
  werte: { b: ['af', 'spo2'], c2: ['hf', 'rr', 'rekap', 'si'], d: ['gcs', 'bz'], e: ['temp'] },
  // Stufe = [Text, 'S' | 'L']; erw = Erwachsene, kind = je Altersgruppe (fehlt = für Kinder nicht anzeigen)
  wert: {
    af: { n: 'Atemfrequenz',
      erw: [['12–20/min (**Normopnoe**)', 'L'], ['< 12 **Bradypnoe** · > 20 **Tachypnoe**', 'L'], ['< 8 oder > 30/min oder Atemstillstand', 'S']],
      kind: {
        ng: [['30–60/min', 'L'], ['darunter Bradypnoe, darüber Tachypnoe', 'L'], ['Apnoe / Schnappatmung → beatmen (BPR NLS)', 'S']],
        sgl: [['25–45/min', 'L'], ['< 25 Bradypnoe · > 45 Tachypnoe', 'L'], ['Apnoe, Schnappatmung oder fallende AF bei Erschöpfung', 'L']],
        kk: [['20–35/min', 'L'], ['< 20 Bradypnoe · > 35 Tachypnoe', 'L'], ['Apnoe, Schnappatmung oder fallende AF bei Erschöpfung', 'L']],
        sk: [['12–30/min', 'L'], ['< 12 Bradypnoe · > 30 Tachypnoe', 'L'], ['Apnoe, Schnappatmung oder fallende AF bei Erschöpfung', 'L']] } },
    spo2: { n: 'SpO₂',
      erw: [['94–98 % an Raumluft', 'L'], ['darunter: O₂ nach SAA, Ziel **92–96 %** (Hyperkapnierisiko **88–92 %**)', 'S'], ['< 90 %', 'S']],
      kind: {
        ng: [['nach der Geburt langsam steigend (präduktal, rechter Arm): 2 min 60 % · 3 min 70 % · 4 min 80 % · 5 min 85 % · 10 min 90 %', 'S'], ['unter diesen Werten: Atmung / Beatmung prüfen (BPR NLS)', 'S'], ['reife Neugeborene mit Raumluft beatmen, O₂ nach SpO₂ steigern (BPR NLS)', 'S']],
        sgl: [['94–98 %', 'L'], ['darunter: O₂, Ziel **92–96 %** (SAA)', 'S'], ['< 90 %', 'S']],
        kk: [['94–98 %', 'L'], ['darunter: O₂, Ziel **92–96 %** (SAA)', 'S'], ['< 90 %', 'S']],
        sk: [['94–98 %', 'L'], ['darunter: O₂, Ziel **92–96 %** (SAA)', 'S'], ['< 90 %', 'S']] } },
    hf: { n: 'Herzfrequenz',
      erw: [['60–100/min', 'L'], ['< 60 Bradykardie · > 100 Tachykardie', 'L'], ['< 40 oder > 130/min (dazu Instabilitätskriterien der BPR Brady- / Tachykardie)', 'S']],
      kind: {
        ng: [['120–140/min', 'L'], ['deutlich darunter: Hypoxie! · deutlich darüber: Fieber, Schmerz, Volumenmangel', 'L'], ['HF < 100 → beatmen · HF < 60 → Thoraxkompression (BPR NLS)', 'S']],
        sgl: [['110–130/min', 'L'], ['deutlich darunter: Hypoxie! · deutlich darüber: Fieber, Schmerz, Volumenmangel', 'L'], ['HF < 60 mit Hypoxiezeichen trotz Beatmung → CPR (BPR PLS)', 'S']],
        kk: [['100–120/min', 'L'], ['deutlich darunter: Hypoxie! · deutlich darüber: Fieber, Schmerz, Volumenmangel', 'L'], ['HF < 60 mit Hypoxiezeichen trotz Beatmung → CPR (BPR PLS)', 'S']],
        sk: [['80–110/min', 'L'], ['deutlich darunter: Hypoxie! · deutlich darüber: Fieber, Schmerz, Volumenmangel', 'L'], ['HF < 60 mit Hypoxiezeichen trotz Beatmung → CPR (BPR PLS)', 'S']] } },
    rr: { n: 'Blutdruck',
      erw: [['um 120/80 mmHg', 'L'], ['RRsys < 90 Schockverdacht · ≥ 140/90 Hypertonie', 'L'], ['RRsys < 80 oder > 200 mmHg', 'S']],
      kind: {
        ng: [['um 65/40 mmHg', 'L'], ['RR-Abfall kommt spät – Schockzeichen zählen (Rekap, Haut, HF)', 'L'], ['niedriger RR = dekompensierter Schock', 'L']],
        sgl: [['um 80/50 mmHg', 'L'], ['RR-Abfall kommt spät – Schockzeichen zählen (Rekap, Haut, HF)', 'L'], ['niedriger RR = dekompensierter Schock', 'L']],
        kk: [['um 100/55 mmHg', 'L'], ['RR-Abfall kommt spät – Schockzeichen zählen', 'L'], ['RRsys < **70 + 2 × Alter** (1–10 J.)', 'L']],
        sk: [['um 110/60 mmHg', 'L'], ['RR-Abfall kommt spät – Schockzeichen zählen', 'L'], ['RRsys < **70 + 2 × Alter** (1–10 J.), ab 10 J. < 90', 'L']] } },
    rekap: { n: 'Rekapillarisierungszeit',
      erw: [['≤ 2 s', 'S'], null, ['> 2 s', 'S']],
      kind: { ng: [['≤ 2 s (Stirn / Brustbein)', 'S'], null, ['> 2 s', 'S']], sgl: [['≤ 2 s (Stirn / Brustbein)', 'S'], null, ['> 2 s', 'S']], kk: [['≤ 2 s', 'S'], null, ['> 2 s', 'S']], sk: [['≤ 2 s', 'S'], null, ['> 2 s', 'S']] } },
    si: { n: 'Schockindex (HF / RRsys)',
      erw: [['0,5–0,7', 'L'], ['≥ 1: Volumenmangel trotz „normalem“ RR', 'L'], null] },
    gcs: { n: 'GCS',
      erw: [['15', 'L'], ['14–9: Ursache suchen (BZ, Hypoxie, Intoxikation, Blutung)', 'L'], ['≤ 8: Schutzreflexe gefährdet → Atemweg sichern, Notarzt', 'S']],
      kind: { ng: [['wach, kräftiges Schreien, guter Tonus', 'L'], ['schlaff, schläfrig, schwaches Schreien', 'L'], ['keine Reaktion', 'L']],
        sgl: [['15 (Kinder-GCS < 36 Monate)', 'L'], ['14–9', 'L'], ['≤ 8', 'S']], kk: [['15 (Kinder-GCS < 36 Monate)', 'L'], ['14–9', 'L'], ['≤ 8', 'S']], sk: [['15', 'L'], ['14–9', 'L'], ['≤ 8', 'S']] } },
    bz: { n: 'Blutzucker',
      erw: [['60–100 mg/dl nüchtern (3,3–5,6 mmol/l), nach dem Essen bis 140 mg/dl (7,8 mmol/l)', 'L'], ['> 140 mg/dl (7,8 mmol/l): erhöht – Diabetes? im Verlauf kontrollieren', 'L'], ['< 60 mg/dl (3,3 mmol/l) **Hypoglykämie** → SAA Glucose · > 250 mg/dl (13 mmol/l) mit Allgemeinsymptomen → BPR Hyperglykämie', 'S']],
      kind: {
        ng: [['Messung an der Ferse', 'L'], ['niedrige Werte bei Trinkschwäche, Unterkühlung', 'L'], ['< 60 mg/dl → Glucose 0,2 g/kgKG (SAA)', 'S']],
        sgl: [['60–100 mg/dl nüchtern', 'L'], ['erhöht über 140 mg/dl', 'L'], ['< 60 mg/dl → Glucose 0,2 g/kgKG (SAA) · > 200 mg/dl (10,5 mmol/l) mit Allgemeinsymptomen (BPR)', 'S']],
        kk: [['60–100 mg/dl nüchtern', 'L'], ['erhöht über 140 mg/dl', 'L'], ['< 60 mg/dl → Glucose 0,2 g/kgKG (SAA) · > 200 mg/dl (10,5 mmol/l) mit Allgemeinsymptomen (BPR)', 'S']],
        sk: [['60–100 mg/dl nüchtern', 'L'], ['erhöht über 140 mg/dl', 'L'], ['< 60 mg/dl → Glucose 0,2 g/kgKG (SAA) · > 200 mg/dl (10,5 mmol/l) mit Allgemeinsymptomen (BPR)', 'S']] } },
    temp: { n: 'Temperatur',
      erw: [['36,0–37,5 °C', 'L'], ['> 38 °C Fieber · < 35 °C Hypothermie', 'S'], ['< 32 °C (Hypothermie ab Stadium II) · > 40 °C sehr hohes Fieber', 'S']],
      kind: {
        ng: [['36,5–37,5 °C (Ziel nach der Geburt, BPR NLS)', 'S'], ['kühlt sehr schnell aus: RTW auf 25 °C heizen', 'S'], ['< 36,5 °C trotz Wärme: aktiv wärmen', 'S']],
        sgl: [['36,0–37,5 °C', 'L'], ['> 38,5 °C: Fieber senken (BPR Krampfanfall Kind)', 'S'], ['< 35 °C · Säuglinge zittern nicht', 'L']],
        kk: [['36,0–37,5 °C', 'L'], ['> 38,5 °C: Fieberkrampf-Grenze, Fieber senken (BPR)', 'S'], ['< 35 °C Hypothermie', 'S']],
        sk: [['36,0–37,5 °C', 'L'], ['> 38,5 °C: Fieber senken (BPR)', 'S'], ['< 35 °C Hypothermie', 'S']] } }
  },
  // Hinweise zu einem Wert je Patient / Notfall: [Text, 'S' | 'L', nicht?]
  hinweis: {
    schwanger: { spo2: ['Zwerchfellhochstand: weniger Reserve – Hypoxie früh behandeln', 'L'], hf: ['Tachykardie ernst nehmen: Blutverlust wird lange maskiert (Blutvolumen + 30–50 %)', 'L'],
      rr: ['≥ 140/90 nach der 20. SSW = Schwangerschaftshypertonie / Präeklampsie (schwer ≥ 160/110) · RR-Abfall in Rückenlage = Vena-cava-Kompression', 'L'], si: ['normaler RR schließt Schock nicht aus', 'L'] },
    geri: { hf: ['Betablocker: im Schock oft keine Tachykardie', 'L'], rr: ['Hypertoniker: „normaler“ RR kann schon zu niedrig sein', 'L'], si: ['Betablocker verfälschen den Schockindex', 'L'],
      gcs: ['Vergleich mit dem Normalzustand: Delir ist akut, Demenz nicht', 'L'], temp: ['Basaltemperatur oft niedriger – Sepsis auch ohne Fieber', 'L'] },
    trauma: { af: ['Schockraum: AF < 10 oder > 29/min', 'S'], spo2: ['Schockraum: SpO₂ < 90 %', 'S'], hf: ['Schockraum: HF > 120/min', 'S'], rr: ['Schockraum: RRsys < 90 mmHg · Ziel ohne SHT 80–90, mit SHT ≥ 90–100 (S3-LL)', 'S', ['kind', 'schwanger']],
      si: ['Schockraum: Schockindex > 0,9', 'S'], gcs: ['Schockraum: GCS ≤ 12', 'S'], temp: ['Schockraum: < 35,0 °C', 'S'] },
    kardio: { spo2: ['ACS: O₂ nur bei SpO₂ < 90 % (oder Dyspnoe / Herzinsuffizienz), dann Ziel 94–96 % (BPR ACS)', 'S', ['kind']], rr: ['hypertensiver Notfall: RRsys > 220 mmHg + Organsymptome (BPR) · Nitro nur bei RRsys ≥ 100', 'S', ['kind']] },
    atmung: { spo2: ['Hyperkapnierisiko (COPD …): Ziel 88–92 % (SAA Sauerstoff)', 'S', ['kind']], af: ['steigende AF trotz Therapie oder Erschöpfung = drohende Dekompensation', 'L'] },
    stoff: { af: ['Sepsis: AF ≥ 22/min = 1 qSOFA-Punkt', 'S', ['kind']], rr: ['Sepsis: RRsys ≤ 100 mmHg = 1 qSOFA-Punkt', 'S', ['kind']], gcs: ['Sepsis: GCS < 15 = 1 qSOFA-Punkt', 'S', ['kind']], temp: ['fehlendes Fieber schließt Sepsis nicht aus', 'S'] },
    neuro: { spo2: ['Schlaganfall: Ziel 94–98 % (BPR Schlaganfall)', 'S', ['kind']], rr: ['Schlaganfall: bis 220/120 tolerieren · RRsys < 120 → 500 ml VEL (BPR)', 'S', ['kind']], bz: ['Schlaganfall: < 60 mg/dl → Glucose 8–10 g (BPR Schlaganfall nennt 8–12 g); danach BZ und Neurologie kontrollieren', 'S', ['kind']], temp: ['Fieber > 38 °C verschlechtert das Outcome – senken', 'L'] },
    intox: { spo2: ['CO: SpO₂ unbrauchbar (Pulsoxymeter zählt CO-Hb mit) – trotzdem 15 l/min O₂', 'S'], af: ['Opioide: Bradypnoe → beatmen, Naloxon titriert (SAA)', 'S'], temp: ['Hypothermie (BPR): I 35–32 °C · II 32–28 °C · III 28–24 °C · IV < 24 °C', 'S'] }
  },
  merke: ['Problem gefunden → **sofort behandeln**, dann weiter zum nächsten Buchstaben.', 'Am Ende immer entscheiden: **kritisch oder nicht kritisch** – kritisch heißt Neubeurteilung alle 3–5 min und nach jeder Änderung.', 'Kind: Bradykardie und RR-Abfall sind **späte** Zeichen – Atemarbeit, Rekap und Bewusstsein zählen früher.']
};

// Karteikarten nur zu den Normwerten (Plan 14.12.2026) – aus denselben Daten, damit Seite und Karten nie auseinanderlaufen
(function () {
  const A = window.ET_ABCDE, L = window.ET_LERN;
  if (!A || !L || !L.karten) return;
  const st = (lv) => ['normal', 'auffällig', 'kritisch'].map((n, i) => lv[i] ? `${n}: ${lv[i][0].replace(/\*\*/g, '')} (${lv[i][1] === 'S' ? 'SAA/BPR' : 'Lehrbuch'})` : null).filter(Boolean);
  const SRC = 'SAA/BPR 2025 S. 75–76; Lehrbuch (Retten, Notfallsanitäter Heute)';
  [['af', 'Atemfrequenz Erwachsene: normal, Brady- / Tachypnoe, kritisch?'], ['spo2', 'SpO₂ Erwachsene: normal, Zielbereich unter Sauerstoff, kritisch?'], ['hf', 'Herzfrequenz Erwachsene: normal, auffällig, kritisch?'],
    ['rr', 'Blutdruck Erwachsene: normal, auffällig, kritisch?'], ['bz', 'Blutzucker: normal, erhöht, kritisch?'], ['temp', 'Körpertemperatur: normal, Fieber / Hypothermie, kritisch?']]
    .forEach(([k, q]) => L.karten.push(['tf2-abcde', q, st(A.wert[k].erw), SRC]));
  A.alter.forEach(([k, n, sub]) => L.karten.push(['tf2-abcde', `Normwerte ${n} (${sub}): Atemfrequenz, Herzfrequenz, Blutdruck?`,
    [`AF ${A.wert.af.kind[k][0][0]}`, `HF ${A.wert.hf.kind[k][0][0]}`, `RR ${A.wert.rr.kind[k][0][0]}`, `kritisch: ${A.wert.hf.kind[k][2][0]}`].map(x => x.replace(/\*\*/g, '')), 'Retten Tab. 35.1 (Lehrbuch); SAA/BPR 2025 (NLS / PLS)']));
})();
