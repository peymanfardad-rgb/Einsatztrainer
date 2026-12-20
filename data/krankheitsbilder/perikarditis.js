/* Krankheitsbild: Perikarditis & Perikardtamponade (Block 3 Entzündliche Herzerkrankungen).
 * Quelle: Sources/Themenbloecke/A2_Kardio_Perikarditis_Perikardtamponade.pdf (Drive-Eingang „Block_XX_Perikarditis_Tamponade_Wissen“, 15.12.2026; Hauptteil + Teil A/B/C).
 * Karten: Teil A (A1–A6) → b1–b6, Teil B Fallfragen (B1–B10, 52-jähriger Patient mit Twist Tamponade) → c1–c10, Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Nichttraumatischer Brustschmerz S. 102–103, BPR Schmerzen S. 104–105, BPR Schock S. 106–107, BPR ACS S. 116–117,
 * BPR Polytrauma S. 153–154; SAA ASS S. 43, Glyceroltrinitrat S. 55, Heparin S. 56, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71).
 * Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'perikarditis', gebiet: 'kardio', name: 'Perikarditis & Perikardtamponade', kurz: 'Atem-/lageabhängiger Schmerz, Reibegeräusch – Tamponade: Beck-Trias, Pulsus paradoxus, kein Nitro',
  src: ['Kompendium Themenbloecke: A2_Kardio_Perikarditis_Perikardtamponade (Hauptteil + Fragen & Antworten)', 'SAA/BPR 2025: BPR Nichttraumatischer Brustschmerz S. 102–103, BPR Schmerzen S. 104–105, BPR Schock S. 106–107, BPR ACS S. 116–117, BPR Polytrauma S. 153–154, SAA ASS S. 43, Glyceroltrinitrat S. 55, Heparin S. 56, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71'],
  pdf: ['A2_Kardio_Perikarditis_Perikardtamponade.pdf'],
  faelle: ['tamponade'],
  zahlen: [['Akute Tamponade-Schwelle', '~150 ml Erguss / 75–200 ml Blut (chronisch > 300 ml)'], ['Kardinalsymptome', 'Beck-Trias: Hypotonie + Halsvenenstau + leise Herztöne'], ['Pulsus paradoxus', '> 10 mmHg inspiratorischer RRsys-Abfall'], ['Niedervoltage', 'R < 0,5 mV in den Extremitätenableitungen'], ['Trauma-Relevanz', '~10 % der TCA – reversible Ursache (4H/HITS)']],
  saa: [
    'Rechtsgrundlage: Das Kompendium nennt die Vorab-Delegation „§ 4 Abs. 2 Nr. 1c/2c NotSanG“. Nr. 1c ist das eigenverantwortliche Durchführen der Erstversorgung (Ausbildungsziel, Bezug zu § 2a); die **Vorab-Delegation durch den ÄLRD (SAA) ist Nr. 2c**.',
    'Sauerstoff: Das Kompendium nennt O₂ „bei Hypoxie (SpO₂ < 90 %)/Dyspnoe, Ziel 94–96 %“. SAA Sauerstoff: Ziel-SpO₂ allgemein **92–96 %** (O₂ also schon unter 92 %); 94–96 % gilt nach **BPR ACS**. Hochdosiert 15 l/min ohne Zielwert nur bei **schwerer Atemnot** / kritisch Kranken ohne Pulsoximetrie – im obstruktiven Schock mit SpO₂ 88 % passt das.',
    'Morphin: Das Kompendium nennt „Schock/Hypotonie (RR < 90), GCS < 14“ als absolute KI. SAA Morphin: KI sind **Sopor / Koma und Atemdepression**; Blutdruckabfall ist eine UAW – im Schock trotzdem nicht geben (Nutzen-Risiko-Abwägung, so auch Lösung B7).'
  ],
  info: {
    def: [
      '**Perikarditis:** Entzündung des Herzbeutels; mit äußeren Myokardschichten = **Perimyokarditis** (präklinisch nicht trennbar).',
      'Ursachen: **30–50 % viral** (Coxsackie), bakteriell (Streptokokken, Tbc), autoimmun, **urämisch** (Dialyse), **Dressler-Syndrom** (Tage bis Wochen nach Infarkt / Herz-OP).',
      '**Sicca (trocken):** Fibrin → schmerzhaftes Reiben. **Exsudativ (feucht):** Erguss trennt die Blätter → **Schmerz und Reiben lassen nach**.',
      '**Perikardtamponade:** Erguss oder Blut im starren Herzbeutel – akut schon **~150 ml** (Trauma 75–200 ml), chronisch erst > 300 ml → RV wird komprimiert, Füllung bricht ein → **obstruktiver Schock bis PEA**.',
      '**Panzerherz** (konstriktive Perikarditis): vernarbtes, verkalktes Perikard schnürt das Herz ein → Einflussstauung.'
    ],
    anamnese: [
      'P: **Infekt** vor Tagen / Wochen, **Infarkt / Herz-OP** (Dressler), Dialyse, Malignom / Bestrahlung, Thoraxtrauma.',
      'M: **Antikoagulanzien** (Blutung ins Perikard!), NSAR, Immunsuppressiva; vor Nitro **PDE-5-Hemmer** erfragen.',
      'OPQRST: P entscheidend – **schlechter im Liegen, beim Einatmen und Husten, besser im Sitzen / Vornüberbeugen**; Ausstrahlung linke Schulter, Hals, Oberbauch.',
      '**Nachlassender Schmerz** kann Erguss / Tamponade bedeuten, nicht Besserung.',
      'Schemata: <c>ABCDE (C-Problem obstruktiver Schock), **Beck-Trias**, **Pulsus paradoxus**, **Kußmaul-Zeichen**, 4H/HITS; bei Fieber qSOFA / NEWS2.'
    ],
    symptome: [
      'Trocken: atem-/lageabhängiger retrosternaler Schmerz, Fieber, Gliederschmerzen, **systolisches Reibegeräusch**.',
      'Exsudativ: Schmerz und Reiben verschwinden, **Herztöne werden leise**, Rechtsherzstauung.',
      'Tamponade: **Beck-Trias** (Hypotonie, prall gestaute Halsvenen, leise Herztöne), Tachykardie, Dyspnoe, Zyanose, Kaltschweißigkeit, Rekap > 2 s; **Lunge frei, Klopfschall sonor**.',
      '**Pulsus paradoxus** > 10 mmHg, **Kußmaul-Zeichen** (Halsvenen füllen sich beim Einatmen stärker).',
      'EKG: Perimyokarditis **diffuse muldenförmige ST-Hebungen** ohne reziproke Senkungen; Erguss: **Niedervoltage** (< 0,5 mV), **elektrischer Alternans** (Swinging Heart).'
    ],
    dd: [
      '**STEMI:** koronar zugeordnete Hebungen + reziproke Senkungen, Schmerz nicht atem-/lageabhängig – präklinisch **nicht ausschließbar** → wie STEMI behandeln.',
      '**Spannungspneumothorax:** einseitig fehlendes Atemgeräusch, **hypersonor**, ggf. Trachealdeviation.',
      '**LAE:** freie Lunge, persistierende Zyanose, S1Q3 / T-Neg. V1–V3, TVT, Wells / sPESI.',
      '**Hämatothorax:** einseitig abgeschwächt, **gedämpfter** Klopfschall, **flache** Halsvenen.',
      '**Aortensyndrom:** reißender Schmerz, RR-Differenz > 20 mmHg – Typ A kann selbst eine Tamponade auslösen. **RV-Infarkt:** Hebung II, III, aVF + V3R–V6R.'
    ],
    therapie: [
      'Kein eigener BPR: leitsymptomorientiert (Brustschmerz, ACS bei ST-Hebung, Schmerzen, Schock, Polytrauma / ALS).',
      'Stabile Perikarditis: Oberkörper hoch / **vornübergebeugt**, Ruhe, 12-Kanal-EKG, Defi-Bereitschaft; Schmerz: **Paracetamol 1 g** (NRS ≥ 3), **Morphin** 2 mg-weise bis 10 mg (NRS ≥ 6, nicht im Schock).',
      'ST-Hebung: **wie STEMI** – ASS 250 mg + Heparin 5.000 I.E. nach KI-Prüfung (bei Erguss-/Hämoperikardverdacht Rücksprache: Blutungsrisiko).',
      'Tamponade: **flach (keine Schocklage)**, O₂ hochdosiert bei Schock / schwerer Atemnot, 2 großlumige Zugänge, **VEL 250–500 ml** (RV-Vorlast stützen; Trauma zurückhaltend, permissive Hypotonie 80–90 mmHg).',
      '**Kein Glyceroltrinitrat** bei Tamponade / Einflussstauung (Vorlastkollaps); kein Morphin im Schock.',
      'Kausal nur Notarzt / Klinik: **sonografisch gesteuerte Perikardiozentese**; Trauma / TCA: **Clamshell-Thorakotomie** (Blut gerinnt, blinde Punktion obsolet).'
    ],
    redflags: [
      '**Nitro-Falle:** Glyceroltrinitrat bei Tamponade → sofortiger Kreislaufstillstand.',
      '**Schmerzabnahme-Falle:** Schmerz weg + Reiben weg = oft **Erguss / Tamponade**, nicht Besserung.',
      '**Blinde Punktion** ohne Sonografie obsolet (RV-Perforation, Koagel verstopfen die Kanüle).',
      'NA zwingend: V. a. Tamponade, obstruktiver Schock, ST-Hebung, instabile Arrhythmie, TCA.',
      'Schwangere ab 20. SSW: **Linksseitenlage 15–30°** statt flacher Rückenlage; Betablocker maskieren die Tachykardie; DOAK / VKA → Hämoperikard.'
    ],
    transport: [
      'Tamponade: striktes **Load-and-Go** (Rendezvous mit NEF), sofern vor Ort keine POCUS-gezielte Entlastung durch den Notarzt.',
      'Nicht-traumatisch: **Kardiologie mit Intensivstation, 24/7-Echo und Herzkatheter**; Trauma / TCA: **Traumazentrum mit Thoraxchirurgie**.',
      'Übergabe ISBAR (Trauma ATMIST): Beck-Trias, Pulsus paradoxus, EKG (Niedervoltage), Therapie – **„kein Nitro gegeben“**.'
    ]
  },
  voll: [
    { h: '1. Krankheitsbild, Erläuterungen & Pathophysiologie', t: [
      '**Definitionen:** Die Perikarditis ist eine Entzündung des Herzbeutels (parietales und viszerales Blatt). Sind gleichzeitig äußere Herzmuskelschichten betroffen, liegt eine Perimyokarditis vor (präklinisch nicht sicher trennbar). Bei der Perikardtamponade (Herzbeuteltamponade) sammelt sich Flüssigkeit (Erguss oder Blut als Hämoperikard) im Herzbeutel an, wodurch die mechanische Herzaktion und diastolische Füllung lebensbedrohlich behindert werden.',
      '• **Ätiologie der Perikarditis:** In 30–50 % viral (z. B. Coxsackie-Viren), seltener bakteriell (Streptokokken, Tuberkulose), autoimmun, urämisch bei Niereninsuffizienz oder postinfarktisch/postoperativ als Dressler-Syndrom (Antikörperbildung gegen Zellbestandteile Tage bis Wochen nach Myokardinfarkt oder Herz-OP).',
      '• Trockene vs. exsudative Form: Die Pericarditis sicca (trocken) führt zu Fibrinablagerungen und schmerzhafter mechanischer Reibung. Die Pericarditis exsudativa (feucht) bildet einen serösen, hämorrhagischen, purulenten oder chylösen Erguss; durch die Flüssigkeitsseparierung der Blätter nimmt der Schmerz meist ab.',
      '• **Panzerherz (konstriktive Perikarditis):** Nicht-seröse Ergüsse vernarben und verkalken häufig. Das geschrumpfte, starre Perikard schnürt das Herz ein, erhöht die Vorhof-/Ventrikeldrücke, senkt die diastolische Füllung und führt zur Einflussstauung sowie langfristig zur Myokardatrophie.',
      '• **Pathophysiologie der Perikardtamponade:** Da der Herzbeutel kaum dehnbar ist, genügen bei rascher Entstehung bereits ca. 150 ml Erguss bzw. traumatisch 75–200 ml Blut (chronisch erst > 300 ml bis 2.000 ml), um den intraperikardialen Druck kritisch zu steigern. Der rechte Ventrikel wird komprimiert, die diastolische Füllung bricht ein, das Herz schlägt „leer“. Folgen: obere Einflussstauung, kompensatorische Tachykardie und Vasokonstriktion, RR-Abfall und obstruktiver Schock bis zur PEA.'
    ] },
    { h: '2. Anamnese (SAMPLER / OPQRST) & Schemata', t: [
      '(Im PDF: Tabelle Schema / Element · Gezielte Befragung & typische Befunde bei Perikarditis / Tamponade.)',
      '• **SAMPLER:** S: Stechender retrosternaler Schmerz oder dumpfes Druckgefühl, Dyspnoe, Schwindel, Synkope. A: Analgetika-/ASS-/Heparinallergie. M: Antikoagulanzien (Blutungsrisiko ins Perikard!), NSAR, Immunsuppressiva. P: Kürzlicher Atemwegsinfekt, Myokardinfarkt/Herz-OP vor Tagen/Wochen (Dressler), Niereninsuffizienz/Dialyse (Urämie), Malignom/Thoraxbestrahlung, Thoraxtrauma/Drainage. L/E/R: Beginn nach Belastung, Trauma oder Infekt.',
      '• **OPQRST:** O: Subakut (Entzündung) vs. perakut (Trauma/Ruptur). P (entscheidend!): Schmerzverstärkung im Liegen, bei tiefer Inspiration und beim Husten; Linderung im Aufrechtsitzen/Vornüberbeugen. Bei Ergusszunahme Schmerzabnahme! Q: Stechend (sicca) bis dumpf drückend (Tamponade). R: Retrosternal mit Ausstrahlung in linke Schulter, Hals oder Oberbauch. S/T: Variabel bis NRS 8–10.',
      '• **Schemata & Scores:** <c>ABCDE: Führendes C-Problem (obstruktiver Schock) + B-Problem (Dyspnoe). Beck-Trias: Hypotonie, gestaute Halsvenen, leise Herztöne. Pulsus paradoxus: Inspiratorischer RRsyst-Abfall > 10 mmHg. Kußmaul-Zeichen: Paradox zunehmende Halsvenenfüllung bei Inspiration. 4H/HITS: Herzbeuteltamponade als reversible Ursache beim HKS/TCA. Bei Infekt/Fieber: qSOFA (≥ 2) / NEWS2 (≥ 5).'
    ] },
    { h: '3. Symptome & klinisch-apparative Diagnostik', t: [
      '• **Leit- & Begleitsymptome:** Trockene Perikarditis: atem-/lageabhängiger retrosternaler Schmerz, Fieber, Gliederschmerzen, systolisches perikardiales Reibegeräusch. Exsudative Perikarditis: nachlassender Schmerz, Verschwinden des Reibens, leiser werdende Herztöne, Rechtsherzstauung. Tamponade: Beck-Trias, Tachykardie, Dyspnoe/Tachypnoe, Zyanose, Kaltschweißigkeit, Rekap-Zeit > 2 s, Oberbauchschmerz.',
      '• **Klinische Diagnostik:** Auskultation von Herz (Reibegeräusch vs. gedämpfte Herztöne) und Lunge (beidseits vesikulär/frei!), Klopfschall (sonor), Halsveneninspektion (prall gestaut, Kußmaul-Zeichen), inspiratorische Blutdruckmessung (Pulsus paradoxus > 10 mmHg), NIBP an beiden Armen, Temperatur.',
      '• 12-Kanal-EKG (< 10 min): Perimyokarditis: diffuse, muldenförmige ST-Hebungen aus aufsteigender S-Zacke über nahezu allen Ableitungen (nicht auf ein Koronargebiet begrenzt, keine reziproken Senkungen), T-Negativierungen. Perikarderguss/Tamponade: Niedervoltage (R-Zacken < 0,5 mV in Extremitätenableitungen), elektrischer Alternans (wechselnde R-Zacken-Größen durch „Swinging Heart“) und Sinustachykardie.',
      '• **Präklinische Bildgebung:** Notfallsonografie (POCUS / E-FAST / Focused Cardiac Ultrasound) durch Notarzt zur sicheren Erguss- bzw. Tamponadendiagnostik (sofern vorgehalten).'
    ] },
    { h: '4. Differentialdiagnostik (Mimics & präklinische Abgrenzung)', t: [
      '(Im PDF: Tabelle Krankheitsbild · Gemeinsamkeiten · Präklinische Abgrenzung zu Perikarditis / Tamponade.)',
      '• **STEMI / ACS:** Retrosternaler Schmerz, ST-Hebungen, Schock. · Koronargebiet-bezogene ST-Hebungen + reziproke Senkungen; Schmerz nicht atem-/lageabhängig. Cave: Präklinisch bei ST-Hebung nicht sicher ausschließbar → wie STEMI behandeln!',
      '• **Spannungspneu:** Obstruktiver Schock, Halsvenenstauung, Dyspnoe. · Einseitig fehlendes Atemgeräusch + hypersonorer Klopfschall, ggf. Tracheadeviation (bei Tamponade: Lunge bds. vesikulär, Klopfschall sonor).',
      '• **Lungenarterienembolie (LAE):** Obstruktiver Schock, Halsvenenstau, freie Lunge. · Perakute Dyspnoe, persistierende Zyanose, SI QIII-Typ / T-Neg. V1–V3, TVT-Zeichen, Wells-Score ≥ 5 / sPESI ≥ 1.',
      '• **Hämatothorax:** Trauma, Dyspnoe, Schock. · Einseitig abgeschwächtes/fehlendes AG, hyposonorer (dumpfer) Klopfschall, flache/kollabierte Halsvenen (hämorrhagischer Schock).',
      '• **Akutes Aortensyndrom:** Vernichtender Thoraxschmerz, Schock. · Zerreißender/wandernder Schmerz zwischen Schulterblättern, RR-Differenz > 20 mmHg / Pulsdefizit (Typ-A-Ruptur kann selbst Tamponade auslösen!).'
    ] },
    { h: '5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      'Es existiert kein eigener BPR Perikarditis/Tamponade; die Versorgung erfolgt leitsymptomorientiert nach BPR Basismaßnahmen, BPR Nichttraumatischer Brustschmerz, BPR ACS (bei ST-Hebung), BPR Schmerzen, BPR Schock sowie BPR Polytrauma / ALS (4H/HITS).',
      '• **Basismaßnahmen & Lagerung:** Bei stabiler Perikarditis Oberkörperhochlagerung (vornübergebeugt oft lindernd). Im obstruktiven Schock Flachlagerung (bei Dyspnoe 15–30° OK hoch); Schocklagerung kontraindiziert! Sauerstoff bei Hypoxie (SpO₂ < 90 %)/Dyspnoe (Ziel 94–96 % bzw. hochdosiert 10–15 l/min im Schock). Absolute Ruhe, Wärmeerhalt, 12-Kanal-EKG, Defi-Bereitschaft.',
      '• **Invasive & kausale Maßnahmen:** 1–2 großlumige i.v.-Zugänge. Bei Tamponade vorsichtiger Volumenbolus (250–500 ml VEL) zur Erhöhung des rechtsventrikulären Füllungsdrucks (bei Seite 3 unkontrollierter Traumablutung zurückhaltend!). Kausale Entlastung durch Notarzt: sonografisch gesteuerte Perikardiozentese (nicht-traumatisch; blinde Punktion wegen RV-Verletzungsgefahr obsolet!) bzw. Clamshell-Thorakotomie bei traumatischem Hämoperikard/TCA (da Blut im Perikard gerinnt!).',
      '• **Re-Evaluation:** Kontinuierliches Monitoring (NIBP, HF, SpO₂, EKG, Rekap-Zeit, Vigilanz) alle 5 Minuten; bei Morphin engmaschige AF-/Kapnometrie-Kontrolle.',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation · Absolute KI (NotSan) · Dosierung & Applikation · Wichtigste UAW.)',
      '• **Vollelektrolytlösung (VEL):** Drohende Tamponade / Schock (RV-Vorlast stützen) · KI: Kardiales Lungenödem, Hypervolämie, Anurie · Erw.: 250–500 ml (bis 1.000 ml) i.v. unter engmaschiger Kontrolle · UAW: Hyperhydratation, Gerinnungsverdünnung.',
      '• **Paracetamol:** Perikarditisschmerz (NRS ≥ 3) ohne ACS · KI: Schwere Leberinsuffizienz, G6PD-Mangel · > 50 kg: 1.000 mg i.v. als Kurzinfusion über 15 min · UAW: Hypotonie (schnelle Inf.), Leberschaden.',
      '• **Morphin:** Starke Schmerzen (NRS ≥ 6) ohne Schock · KI: Schock/Hypotonie (RR < 90), GCS < 14, Atemdepression, < 21 kgKG [SAA: KI Sopor/Koma, Atemdepression; Hypotonie = UAW] · 2 mg langsam i.v. alle 3–4 min (Max. 10 mg) · UAW: Atemdepression, RR-Abfall, Übelkeit.',
      '• **ASS + Heparin:** NUR bei V. a. ACS / ST-Hebung (Ausschluss nicht mögl.) · KI: Aktive Blutung, Aortensyndrom, Trauma/OP < 4 Wo., Hämoperikard-V. a. · ASS 250 mg i.v. + Heparin 5.000 I.E. i.v. (Einmalgabe) · UAW: Blutungsverstärkung (tödlich bei Hämoperikard!).',
      '• **Glyceroltrinitrat – BEI TAMPONADE KONTRAINDIZIERT!** · KI: Schock, RR < 100 mmHg, Tamponade/Einflussstau, PDE-5-Hemmer · Keine Gabe bei Tamponade! (Sonst 0,4 mg s.l. nach i.v.-Zugang) · UAW: Akuter Vorlastverlust → Kreislaufkollaps!'
    ] },
    { h: '6. Behandlungsablauf als Flussdiagramm (SAA/BPR 2025)', t: [
      '(Im PDF: Flussdiagramm; Dunkelblau = Start/Prozess, Orange = Entscheidung, Grün = Maßnahme/SAA, Rot = Red Flag/KI.) Die Schritte:',
      '• **START: V. a. Perikarditis / Tamponade** (Thoraxschmerz, Dyspnoe, Infekt/Trauma) → <c>ABCDE & BPR Basismaßnahmen: Monitoring, SpO₂, NIBP bds., 12-Kanal-EKG < 10 min, Auskultation (Reibegeräusch / leise Herztöne / Lunge).',
      '• **Obstruktiver Schock / Beck-Trias? (RR < 90, Halsvenenstau, leise Herztöne, Pulsus paradoxus > 10 mmHg)** JA (Tamponade) → SOFORT NA-RUF & BPR Schock: Flachlagerung (KEINE Schocklage!), O₂ hochdosiert (10–15 l/min), 2x i.v.-Zugang; SAA VEL & KI-Check: vorsichtig VEL 250–500 ml (RV-Vorlast stützen); ABSOLUT KI: Glyceroltrinitrat!',
      '• **Trauma / TCA oder POCUS?** POCUS: NA-Punktion; Trauma: Clamshell / Load & Go → LOAD-AND-GO: Schockraum / Kardiologie, Voranmeldung (ISBAR/ATMIST), Echo/OP.',
      '• NEIN (stabil) → **12-Kanal-EKG: ST-Hebung?** (Perimyokarditis vs. STEMI präklinisch nicht sicher trennbar!) JA → Anschluss-BPR ACS (bis Ausschluss): Telemetrie, O₂ nur bei SpO₂ < 90 % / Dyspnoe [SAA: Ziel 92–96 %, bei ACS 94–96 %], ASS 250 mg i.v. + Heparin 5.000 I.E. (KI prüfen!).',
      '• NEIN / Analgesie → **BPR Schmerzen & Re-Evaluation:** OK-Hochlagerung, Paracetamol 1 g (NRS ≥ 3), Morphin 2 mg titriert (NRS ≥ 6); Kontrolle alle 5 min. Transport: Kardiologie / PCI-Klinik. Bei Verschlechterung → sofort zurück zu Tamponade.'
    ] },
    { h: '7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Kinder:** Selten (meist viral oder postoperativ nach Korrektur angeborener Herzfehler). Lange Kompensation durch Tachykardie, danach abrupter Blutdruckabfall. Jede Bradykardie < 60/min gilt als hypoxisch/ischämisch und erfordert sofortige Beatmung/CPR (PLS).',
      '• **Schwangere:** Ab der 20. SSW komprimiert der Uterus in Rückenlage die V. cava inferior. Bei Perikardtamponade zwingend 15–30° Linksseitenlage (statt flacher Rückenlage!), da sonst der doppelte Vorlastverlust zum sofortigen Kreislaufkollaps führt.',
      '• **Geriatrie & Multimorbide:** Häufiger urämische Perikarditis (Dialyse), Dressler-Syndrom nach Infarkt oder Hämoperikard unter DOAK/VKA. Vormedikation mit Betablockern maskiert die kompensatorische Tachykardie im obstruktiven Schock!',
      '• NA-Nachforderung & Recht (§ 2a NotSanG / SAA 2025): Zwingende NA-Indikation bei V. a. Perikardtamponade, obstruktivem Schock, ST-Hebung, instabilen Arrhythmien und TCA.',
      '**Eigenverantwortliche NotSan-Maßnahmen (§ 2a):** <c>ABCDE, 12-Kanal-EKG, O₂, i.v.-Zugang, VEL-Vorlaststütze, Analgesie (Paracetamol/Morphin), ggf. ACS-Medikation bei unklarer ST-Hebung. POCUS, Perikardiozentese und Clamshell-Thorakotomie sind ärztliche Maßnahmen.',
      '**RED FLAGS & PRÜFUNGSFALLEN:** (1) Nitro-Falle: Glyceroltrinitrat bei Perikardtamponade oder Rechtsherzkompression führt durch Vorlastsenkung zum sofortigen Herzstillstand! (2)',
      '**Schmerzabnahme-Falle:** Nachlassender Perikarditisschmerz bei Verschwinden des Reibegeräuschs bedeutet oft nicht Besserung, sondern Entwicklung eines Ergusses/Tamponade! (3) Blinde Punktion: Ohne Sonografie obsolet (RV-Perforation); beim traumatischen Hämoperikard gerinnt das Blut und verstopft Kanülen (Clamshell/Load-and-Go!).'
    ] },
    { h: '8. Transportziel, Taktik & Übergabe (ISBAR / ATMIST)', t: [
      '**Taktik & Zielklinik:** Bei Perikardtamponade striktes Load-and-Go (sofern vor Ort keine POCUS-gezielte Entlastung durch NA erfolgt). Zielklinik bei nicht-traumatischer Peri(myo)karditis/Tamponade: Kardiologie mit Intensivstation, 24/7-Echokardiografie und Herzkatheterlabor. Bei traumatischem Hämoperikard/TCA: Überregionales Traumazentrum (Schockraum mit Thoraxchirurgie).',
      '**Muster-Übergabe (ISBAR):** I: NotSan [Name], Übergabe Herr K., 64 J. | S: V. a. nicht-traumatische Perikardtamponade im obstruktiven Schock. B: Z. n. Atemwegsinfekt vor 2 Wochen, gestern stechender Thoraxschmerz, seit 1 h zunehmend Dyspnoe und Schwindel. A: Beck-Trias (RR 82/54 mmHg, gestaute Halsvenen, gedämpfte Herztöne), HF 118/min, Pulsus paradoxus 14 mmHg, SpO₂ 89 %, Lunge bds. frei, EKG: Niedervoltage. Therapie: Flachlagerung, 15 l O₂, 2x i.v.-Zugang, 500 ml VEL (kein Nitro!). | R: Sofortige Übernahme in den Schockraum / Intensiv zur Notfall-Echokardiografie und Perikardiozentese.'
    ] },
    { h: '9. Verwendete Quellen', t: [
      '• SAA/BPR 2025 (6-Länder-AG der ÄLRD, Stand 30.04.2025): BPR Basismaßnahmen & <c>ABCDE (S. 73–76), BPR Nichttraumatischer Brustschmerz (S. 102–103), BPR Schmerzen (S. 104–105), BPR Schock (S. 106–107), BPR ACS (S. 116–117), BPR Polytrauma (S. 153–154), BPR ALS/PLS (S. 85–88); SAA ASS (S. 43), Fentanyl (S. 51), Glyceroltrinitrat (S. 55), Heparin (S. 56), Morphin (S. 62), Paracetamol (S. 65), Sauerstoff (S. 68), VEL (S. 71).',
      '• Schemata_Scores_Gesamtuebersicht_SAA-BPR-2025_NLM.pdf & 00_Gesamt_Krankheitsbilder.pdf: qSOFA, NEWS2, 4H/HITS, Schockformen und Kollisionsregeln.',
      '• Notfallsanitäter – Retten Kap. 6 (Thieme): Kap. 24.13 Myokarditis und Perikarditis (S. 653–655), Kap. 24.14 Perikardtamponade (S. 656–657), Kap. 27.4.2 Obstruktiver Schock (S. 720–721), Kap. 30.8.4/30.12 Perikardtamponade & TCA (S. 857, 913), Kap. 36 Geriatrische Notfälle.',
      '• Notfallsanitäter Heute Kap. G & F (Elsevier): Kap. 27.2.2 Perikarditis, Perimyokarditis & Dressler-Syndrom (S. 647–649), Kap. 31.5.4/31.12.3 Traumatische Perikardtamponade & Clamshell-Thorakotomie (S. 801), Kap. 32.4 Obstruktiver Schock (S. 824).'
    ] }
  ],
  faelle_kurz: {
    c1: 'Mann, 52 J., 82 kg, sitzt **vornübergebeugt**: seit Nachmittag stechender retrosternaler Schmerz (NRS 7), **schlechter beim Einatmen, Husten und Liegen, besser vornübergebeugt**; **grippaler Infekt vor 10 Tagen**. AF 20, Lunge frei, SpO₂ 95 %, HF 104, RR 126/78 re / 124/76 li, 38,1 °C, **kratzendes Reibegeräusch**. EKG: diffuse muldenförmige ST-Hebungen ohne reziproke Senkungen. **Nach 8 min:** Schmerz lässt nach, aber Luftnot, Schwindel; Halsvenen prall gestaut, Reiben weg, Herztöne leise, Lunge frei; AF 26, SpO₂ 88 %, HF 128, **Niedervoltage**, RR 82/56, inspiratorischer RR-Abfall 16 mmHg.'
  },
  karten: [
    { n: 'b1', typ: 'Theorie', q: 'Erkläre, warum akut schon ~150 ml Erguss (bzw. 75–200 ml Blut) einen obstruktiven Schock auslösen, chronisch aber erst > 300 ml – und wie daraus ein Panzerherz entstehen kann.',
      a: ['Das Perikard ist **kaum dehnbar**: akut steigt der Druck steil an → **RV und Vorhöfe** werden in der Diastole komprimiert → Füllung und Schlagvolumen brechen ein → obstruktiver Schock bis PEA.',
        'Chronisch dehnt sich der Herzbeutel langsam → erst > 300 ml (bis 2.000 ml) kritisch.',
        '**Panzerherz:** nicht-seröse Ergüsse vernarben und verkalken → starres Perikard → hohe Füllungsdrücke, wenig Füllung, Einflussstauung.'],
      lang: [
        '1. Akute vs. chronische Ergussdynamik: Der Herzbeutel (Perikard) besteht aus einem straffen, nur geringfügig dehnbaren Bindegewebe. Entsteht ein Erguss (serös, hämorrhagisch, purulent oder chylös) innerhalb kurzer Zeit, kann sich das Perikard nicht anpassen. Bereits ab ca. 150 ml (beim traumatischen Hämoperikard laut Notfallsanitäter Heute bereits ab 75–100 ml bzw. laut Retten ab ca. 200 ml) steigt der intraperikardiale Druck steil an. Dieser komprimiert zunächst den dünnwandigen rechten Ventrikel und die Vorhöfe während der Diastole. Die diastolische Füllung bricht ein, das Schlagvolumen (SV) sinkt drastisch und es entsteht ein obstruktiver Schock bis zur pulslosen elektrischen Aktivität (PEA). Entwickelt sich der Erguss hingegen chronisch über Tage bis Wochen, dehnt sich der Herzbeutel langsam auf, sodass erst Volumina von > 300 ml (bis zu vielen 100 ml oder 2.000 ml) hämodynamisch kritisch werden.',
        '2. Entstehung des Panzerherzens (konstriktive Perikarditis): Während Fibrinablagerungen und seröse Ergüsse folgenlos abheilen können, führen nicht-seröse (z. B. purulente, hämorrhagische) Ergüsse oft zu Granulationsgewebe, Vernarbung und Kalkeinlagerungen. Das starre, geschrumpfte Perikard umklammert das Herz wie ein Panzer, erhöht die Füllungsdrücke in Vorhöfen und Ventrikeln, senkt die diastolische Füllung und verursacht eine chronische obere/untere Einflussstauung sowie langfristig eine Myokardatrophie.',
        '**Prüfer-Fallstrick:** Verwechseln Sie die akute Ergussmenge (~150 ml bzw. 75–200 ml Blut) nicht mit chronischen Ergüssen (> 300 ml).'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Welche EKG-Zeichen zeigen Perimyokarditis und Tamponade (mit Schwellenwert der Niedervoltage), was ist ein elektrischer Alternans – und welche Regel gilt bei ST-Hebung?',
      a: ['Perimyokarditis: **diffuse muldenförmige ST-Hebungen** aus aufsteigender S-Zacke, nicht koronar zugeordnet, **ohne reziproke Senkungen**.',
        'Tamponade: **Niedervoltage** (R < 0,5 mV in den Extremitätenableitungen) und **elektrischer Alternans** (wechselnde R-Amplituden durch das pendelnde Herz).',
        'Regel: **jeder Thoraxschmerz mit ST-Hebung = STEMI**, bis das Gegenteil bewiesen ist (BPR ACS, PCI-Klinik).'],
      lang: [
        '1. Perimyokarditis-EKG: Durch Mitbeteiligung der äußeren Myokardschichten entstehen typischerweise diffuse, muldenförmige ST-Strecken-Hebungen aus einer aufsteigenden S-Zacke über nahezu allen Ableitungen (nicht auf ein koronares Versorgungsgebiet begrenzt), begleitet von T-Wellen-Abflachung/-Negativierung und ohne reziproke ST-Senkungen.',
        '2. Perikardtamponade-EKG: Typisch (aber nicht immer vorhanden!) ist eine Niedervoltage (R-Zacken-Amplitude < 0,5 mV in den Extremitätenableitungen) durch die elektrische Dämpfung des Ergusses sowie ein elektrischer Alternans (wechselnde R-Zacken-Amplituden und Lagetypen durch das im Erguss pendelnde Herz = Swinging Heart).',
        '3. Verbindliche Handlungs- und Kollisionsregel: Ein STEMI lässt sich präklinisch im 12-Kanal-EKG nicht sicher gegen eine Perimyokarditis abgrenzen. Deshalb gilt nach BPR ACS und Fachlehrbüchern zwingend: Jeder Thoraxschmerz mit ST-Hebungen muss präklinisch bis zum Beweis des Gegenteils wie ein STEMI (BPR ACS) behandelt werden (inklusive Telemetrie und Transport in eine PCI-Klinik).',
        '**Prüfer-Fallstrick:** Niemals ST-Hebungen allein wegen jungem Alter oder vorangegangenem Infekt als ‚sichere Perikarditis‘ abtun und ein ACS übersehen!'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Wie grenzt du die Perikardtamponade präklinisch von Spannungspneumothorax, fulminanter LAE und Aortensyndrom / RV-Infarkt ab?',
      a: ['**Tamponade:** Lunge **frei**, Klopfschall sonor, **leise Herztöne**, gestaute Halsvenen, Pulsus paradoxus, Niedervoltage.',
        '**Spannungspneu:** einseitig **kein Atemgeräusch, hypersonor**, Trachealdeviation → Entlastungspunktion.',
        '**LAE:** freie Lunge bei schwerster Dyspnoe, Zyanose, S1Q3 / T-Neg. V1–V3.',
        '**Aortensyndrom:** RR-Differenz > 20 mmHg (ASS / Heparin KI); **RV-Infarkt:** Hebung II, III, aVF + V3R–V6R (Nitrat KI).'],
      lang: [
        'Die präklinische Abgrenzung der Perikardtamponade von ihren wichtigsten Mimics stützt sich auf Auskultation, Perkussion, Halsvenen und Zusatzbefunde (vgl. Gegenüberstellung):',
        '(Im PDF: Gegenüberstellung Krankheitsbild · Auskultation & Klopfschall · Halsvenen & Leitbefunde · EKG / BPR-Abgrenzung.)',
        '• **Perikardtamponade:** Lunge beidseits frei (vesikulär), Klopfschall sonor; Herztöne leise/gedämpft · Prall gestaute Halsvenen, Beck-Trias, Pulsus paradoxus (> 10 mmHg), Kußmaul-Zeichen · Niedervoltage (< 0,5 mV), elektr. Alternans; BPR Schock / Nichttraum. Brustschmerz.',
        '• **Spannungspneumothorax:** Einseitig aufgehobenes Atemgeräusch, hypersonorer Klopfschall · Prall gestaute Halsvenen (außer bei Hypovolämie!), Trachealdeviation, Hautemphysem · Sofortige Thoraxentlastungspunktion (Monaldi 2. ICR MCL) nach SAA.',
        '• **Fulminante LAE:** Lunge auskultatorisch frei bei schwerster Dyspnoe; Klopfschall sonor · Gestaute Halsvenen, perakute Dyspnoe, pleuritischer Schmerz, persistierende Zyanose · S1Q3-Typ (McGinn-White), T-Neg. V1–V3, RSB; BPR LAE (Wells ≥ 5 & sPESI ≥ 1 → Heparin).',
        '• **Aortensyndrom / RV-Infarkt:** Lunge frei (ggf. Diastolikum über Erb bei Typ A); Klopfschall sonor · AAS: RR-Differenz > 20 mmHg, Pulsdefizit; RV-Infarkt: gestaute Halsvenen bei Hypotonie · AAS: ASS/Heparin absolut KI! RV-Infarkt: Hebungen II, III, aVF + V3R–V6R; Nitrate KI!'
      ] },
    { n: 'b4', typ: 'Warum-Frage', q: 'Warum ist Glyceroltrinitrat bei Perikardtamponade absolut kontraindiziert? Nenne Indikation, Dosis und KI von Paracetamol und die Rolle der VEL bei nicht-traumatischer Tamponade vs. Hämoperikard.',
      a: ['Das Herz braucht bei Tamponade einen **hohen Füllungsdruck**; Nitro → venöses Pooling → **Vorlast bricht zusammen** → Kollaps / Stillstand (außerdem KI bei RRsys < 100 und Schock).',
        '**Paracetamol:** NRS ≥ 3 ohne ACS, > 50 kg **1.000 mg** (15–50 kg 15 mg/kg) als Kurzinfusion, keine Repetition; KI Überempfindlichkeit, schwere Leberfunktionsstörung, G6PD-Mangel.',
        '**VEL nicht-traumatisch:** vorsichtig 250–500 ml stützt den RV-Füllungsdruck. **Hämoperikard mit Blutung:** zurückhaltend, permissive Hypotonie 80–90 mmHg.'],
      lang: [
        '1. Absolutes Nitratverbot (Glyceroltrinitrat): Bei einer Perikardtamponade ist die ventrikuläre Füllung durch den äußeren Druck massiv behindert; das Herz ist strikt auf einen hohen venösen Füllungsdruck (Vorlast) angewiesen. Glyceroltrinitrat führt über NO-Freisetzung zum venösen Pooling (Vorlastsenkung) und bricht den letzten Füllungsdruck zusammen → akuter Kreislaufkollaps/Stillstand! Zudem besteht bei Hypotonie (RRsyst < 100 mmHg) und Schock eine absolute Kontraindikation nach SAA Glyceroltrinitrat.',
        '2. Paracetamol (SAA 2025): Indiziert bei Schmerzen NRS ≥ 3 (ohne ACS). Dosierung (> 50 kgKG): 1.000 mg i.v. (15–50 kgKG: 15 mg/kgKG) als einmalige Kurzinfusion über 15 Minuten (keine Repetition).',
        '**Absolute KI für NotSan:** Überempfindlichkeit, schwere Leberfunktionsstörung, bekannter G6PD-Mangel.',
        '3. Differenzierte VEL-Gabe: Bei drohender nicht-traumatischer Tamponade kann eine vorsichtige Gabe von VEL (250–500 ml i.v. unter engmaschiger Kontrolle) den rechtsventrikulären Füllungsdruck erhöhen und gegen den Perikarddruck stabilisieren. Beim traumatischen Hämoperikard mit unkontrollierter Blutung droht durch unkritische Volumengabe jedoch eine Dilutionskoagulopathie und Blutungszunahme (daher zurückhaltend bzw. permissive Hypotonie RRsyst 80–90 mmHg).',
        '**Prüfer-Fallstrick:** Bei ST-Hebungen und NRS ≥ 6 greift im Zweifel der BPR ACS mit Morphin (2 mg i.v. titriert, max. 10 mg), sofern kein Schock/keine Hypotonie vorliegt.'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'Welche Besonderheit gilt bei Perikarditis / Tamponade für Schwangere ab 20. SSW, Urämie, geriatrische Pat. unter Betablocker / Antikoagulanzien und das Dressler-Syndrom?',
      a: ['**Schwangere:** V.-cava-Kompression + Tamponade = doppelter Vorlastverlust → **15–30° Linksseitenlage** (nie flach auf dem Rücken).',
        '**Urämie:** urämische Perikarditis; keine NSAR, Dialysemöglichkeit der Zielklinik.',
        '**Geriatrie:** **Betablocker** verhindern die Warn-Tachykardie; **DOAK / VKA** → rasches Hämoperikard.',
        '**Dressler:** autoimmune Perikarditis Tage bis Wochen nach Infarkt / Herz-OP – Verwechslung mit **Re-Infarkt**.'],
      lang: [
        '1. Schwangere (ab 20. SSW): Der gravide Uterus komprimiert in Rückenlage die V. cava inferior (Vena-cava-Kompressionssyndrom) und senkt die Vorlast zusätzlich zur Tamponade dramatisch. Zwingende 15–30°-Linksseitenlage (oder manuelle Uterusverlagerung) sowie Normotension als Kreislaufziel.',
        '2. Niereninsuffizienz (Urämie): Toxische Stoffwechselprodukte lösen eine urämische Perikarditis aus.',
        '**Cave:** Nephrotoxische NSAR (z. B. Ibuprofen) und kolloidale Lösungen sind bei Niereninsuffizienz kontraindiziert; Dialysefähigkeit der Zielklinik beachten.',
        '3. Geriatrie / Dauermedikation: Unter Betablockern bleibt die kompensatorische Tachykardie bei beginnender Tamponade aus (späte Dekompensation); unter Antikoagulanzien (DOAK/VKA) droht ein rasch progredientes Hämoperikard.',
        '4. Dressler-Syndrom: Autoimmunvermittelte Perikarditis Tage bis Wochen nach Myokardinfarkt oder Herz-OP durch Antikörperbildung gegen freigesetzte Myokardzellbestandteile. Wichtige Verwechslungsgefahr mit einem Re-Infarkt!',
        '**Prüfer-Fallstrick:** Bei Schwangeren im obstruktiven Schock niemals flache Rückenlage ohne Linksverlagerung des Uterus anwenden!'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Welche Rolle spielt die Tamponade beim traumatischen Kreislaufstillstand, warum ist die blinde Punktion obsolet, was ist Therapie der Wahl – und was darfst du als NotSan?',
      a: ['Ursache von **~10 % der TCA** (v. a. penetrierende Verletzungen der „Cardiac Box“).',
        'Blinde Punktion obsolet: Blut **gerinnt** (Koagel verstopfen die Kanüle), hohe **RV-Verletzungsgefahr**.',
        'Therapie der Wahl bei TCA < 10 min: notärztliche **Clamshell-Thorakotomie**.',
        'NotSan (§ 2a / SAA): <c>ABCDE, 12-Kanal-EKG, O₂, Zugänge, vorsichtige VEL, Analgesie, Vorbereitung von POCUS / Punktion / ALS – Perikardiozentese und Thorakotomie sind ärztlich.'],
      lang: [
        '1. Traumatisches Hämoperikard (10 % der TCA): Eine Perikardtamponade ist Ursache von ca. 10 % aller traumatischen Kreislaufstillstände (oft penetrierende Verletzungen der ‚Cardiac Box‘, seltener stumpfes Thoraxtrauma). Eine blinde Nadelpunktion ist obsolet, weil (a) das Blut im Herzbeutel rasch gerinnt und Koagel die Kanüle verstopfen, und (b) die Gefahr einer Verletzung des rechten Ventrikels ohne Sonografie extrem hoch ist. Therapie der Wahl bei TCA < 10 min ist die notärztliche Clamshell-Thorakotomie (offene Perikarderöffnung und Koagelausräumung).',
        '2. Kompetenzabgrenzung (§ 2a NotSanG / SAA/BPR 2025): Perikardiozentese und Clamshell-Thorakotomie sind rein notärztliche Maßnahmen. Bis zum Eintreffen des Notarztes führt der Notfallsanitäter eigenverantwortlich (bei Vorliegen der 4 kumulativen Voraussetzungen des § 2a NotSanG bzw. via Vorab-Delegation § 4 Abs. 2 Nr. 1c/2c): <c>ABCDE-Sicherung, 12-Kanal-EKG, hochdosierte O₂-Gabe, i.v.-Zugänge, vorsichtige VEL-Gabe, Analgesie (BPR Schmerzen) sowie die Vorbereitung von POCUS/Punktion bzw. ALS/TCA-Reanimation durch.',
        '**Prüfer-Fallstrick:** Im Staatsexamen immer die 4 kumulativen Voraussetzungen des § 2a NotSanG nennen: (1) in Ausbildung erlernt, (2) sicher beherrscht, (3) zur Abwendung von Lebensgefahr/wesentlichen Folgeschäden erforderlich, (4) Notarzt noch nicht verfügbar.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Bewerte den 52-Jährigen beim Erstkontakt nach <c>ABCDE: kritisch oder potenziell kritisch, und was ist das führende Problem?',
      a: ['**Potenziell kritisch:** Infekt + Brustschmerz NRS 7 + HF 104 + Fieber.',
        'A frei, B AF 20, Lunge frei, SpO₂ 95 % (kompensiert).',
        '**C führend:** Tachykardie, perikardiales Reiben, retrosternaler Schmerz, noch normoton.',
        'D GCS 15, BZ 108; E 38,1 °C, kein Trauma.'],
      lang: [
        '**Einstufung:** Initial potenziell kritischer Patient (Infekt + retrosternaler Schmerz NRS 7 + Tachykardie 104/min + Temperatur 38,1 °C → Risiko für Perimyokarditis/ACS/Ergussentwicklung).',
        '**<c>ABCDE-Befund:** <c> Keine kritische Blutung; A frei; B AF 20/min, Lunge bds. frei, SpO₂ 95 % (noch kompensiert); C führendes Problem (Tachykardie 104/min, perikardiales Reibegeräusch, retrosternaler Schmerz, noch normotens); D GCS 15, BZ 108 mg/dl; E Fieber 38,1 °C, kein Trauma.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche zwei Zusatzfragen musst du beim 52-Jährigen vor weiteren Medikamenten klären?',
      a: ['**Antikoagulanzien / Blutungsanamnese:** vor ASS / Heparin und wegen Hämoperikard-Risiko.',
        '**Herz-OP, Koronareingriff, Bestrahlung, Dialyse** in den letzten Wochen: Dressler, iatrogene Tamponade, urämische Perikarditis.',
        'Vor jeder Nitrat-Erwägung: **PDE-5-Hemmer**.'],
      lang: [
        '1. Gerinnungsaktive Medikamente / Antikoagulation & Blutungsanamnese: Zwingend vor eventueller ASS-/Heparin-Gabe (falls Behandlung nach BPR ACS erfolgt) und zur Einschätzung des Hämoperikard-Risikos.',
        '2. Herz-OPs, Koronareingriffe, Bestrahlungen oder Dialysepflichtigkeit in den letzten Wochen: Abklärung von Dressler-Syndrom, iatrogener Tamponade oder urämischer Perikarditis (zudem bei Frauen Schwangerschaftsausschluss).',
        '**Prüfer-Fallstrick:** Die Frage nach PDE-5-Hemmern (< 24–48 h) wurde bereits dokumentiert – im Prüfungsgespräch immer aktiv erwähnen, dass sie vor jeder Nitrat-Erwägung Pflicht ist.'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Warum sind beim 52-Jährigen RR an beiden Armen, 12-Kanal-EKG < 10 min und Auskultation von Herz und Lunge so wichtig – und wie hoch ist sein qSOFA?',
      a: ['RR beidseits: **Differenz > 20 mmHg** → Aortensyndrom (hier 126 vs. 124 – unauffällig).',
        '12-Kanal-EKG: ST-Hebungen (Perimyokarditis vs. STEMI) und Niedervoltage erkennen.',
        'Auskultation: Reiben bzw. dessen Verschwinden, leise Herztöne; freie Lunge gegen Lungenödem.',
        'qSOFA: RR 126 (0) + AF 20 (0) + GCS 15 (0) = **0** – aber Verlauf beobachten (NEWS2).'],
      lang: [
        '1. Beidseitige NIBP-Messung: Pflicht im BPR Nichttraumatischer Brustschmerz (Ausschluss Blutdruckdifferenz > 20 mmHg → Akutes Aortensyndrom; hier 126 vs. 124 mmHg unauffällig).',
        '2. 12-Kanal-EKG < 10 min: Unverzichtbar zur Erfassung von ST-Hebungen (Perimyokarditis vs. STEMI) und Niedervoltage.',
        '3. Auskultation Herz & Lunge: Nachweis des systolischen Reibegeräuschs bzw. dessen Verschwinden + leise Herztöne bei Erguss; freie Lunge grenzt vom kardialen Lungenödem ab.',
        '4. Sepsis-Screening (qSOFA aus Initialwerten): Bei Infektverdacht (Temp. 38,1 °C): RRsyst 126 mmHg (> 100 = 0 Pkt.), AF 20/min (< 22 = 0 Pkt.), GCS 15 (0 Pkt.) → qSOFA = 0 Punkte (initial kein Sepsis-Trigger).',
        '**Prüfer-Fallstrick:** Auch wenn qSOFA = 0 ist, muss bei Fieber/Tachykardie der Verlauf (z. B. mittels NEWS2) beobachtet werden.'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Welche Arbeitsdiagnose stellst du beim Erstbefund – und warum darfst du ACS und LAE nicht vorschnell ausschließen?',
      a: ['**Akute Perimyokarditis** (viral nach Infekt): atem-/lageabhängiger Schmerz, Reiben, Fieber, diffuse muldenförmige ST-Hebungen.',
        '**STEMI** präklinisch nicht sicher abgrenzbar (erst Troponin / Echo / HKL).',
        '**LAE** macht ebenfalls atemabhängigen Schmerz, Tachykardie und freie Lunge.',
        'Keine diagnostische Nitro-Gabe zur Unterscheidung.'],
      lang: [
        '**Arbeitsdiagnose:** Akute Perimyokarditis (wahrscheinlich viral nach grippalem Infekt vor 10 Tagen; typischer atem-/liegeabhängiger Schmerz mit Besserung beim Vornüberbeugen, Reibegeräusch, Fieber, diffuse muldenförmige ST-Hebungen). Warum ACS und LAE nicht vorschnell ausschließen?',
        '• **ACS / STEMI:** Präklinisch ist die sichere Abgrenzung von Perimyokarditis und Myokardinfarkt trotz typischer Klinik und diffuser Hebungen nicht möglich (erst Klinik via Troponin/Echo/HKL).',
        '• **LAE:** Verursacht ebenfalls atemabhängigen Thoraxschmerz, Tachykardie und freie Lunge (Wells-Score hier allerdings niedrig).',
        '**Prüfer-Fallstrick:** Keine diagnostische Nitro-Gabe zur ‚Unterscheidung‘ zwischen Perikarditis und Angina pectoris!'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Wie lagerst du den 52-Jährigen beim Erstkontakt, und braucht er bei SpO₂ 95 % Sauerstoff?',
      a: ['Kreislaufstabil: Oberkörper **30–60°** hoch bzw. **leicht vorgebeugt sitzen** – nicht flach hinlegen; kein Gehen.',
        '**Kein O₂** bei SpO₂ 95 % ohne Dyspnoe (BPR ACS Ziel 94–96 %).',
        'Erst im Twist (SpO₂ 88 %, Dyspnoe, Schock) hochdosiert O₂.'],
      lang: [
        '**Lagerung:** Bei kreislaufstabilem Patienten (RR 126/78 mmHg) schmerzerleichternde Oberkörperhochlagerung (30–60°) bzw. leicht vorgebeugte Sitzposition (Patient nicht flach hinlegen, da dies Schmerzen verstärkt!) und strikte körperliche Schonung (kein Gehen).',
        '**Oxygenierung (SAA Sauerstoff / BPR ACS):** Bei SpO₂ 95 % ohne Dyspnoe ist keine Routine-O₂-Gabe indiziert (Grenzwert im BPR ACS: erst bei SpO₂ < 90 % oder Dyspnoe/Herzinsuffizienz; Ziel-SpO₂ 94–96 %).',
        '**Prüfer-Fallstrick:** Erst im Twist (SpO₂ 88 % + Dyspnoe + Schock) wird hochdosiert Sauerstoff gegeben!'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'NRS 7 und diffuse ST-Hebungen: Wie entscheidest du beim 52-Jährigen über ASS, Heparin, Morphin, Paracetamol und Glyceroltrinitrat?',
      a: ['ST-Hebung → **wie STEMI**: Telemetrie, PCI-Klinik, **Morphin** 2 mg-weise bis 10 mg (Ziel NRS ≤ 3).',
        '**ASS 250 mg i.v. + Heparin 5.000 I.E.** nach Ausschluss Aortensyndrom / Blutung – bei Erguss-Verdacht Rücksprache (Blutung ins Perikard).',
        'Ohne ACS-Verdacht: **Paracetamol 1.000 mg** (NRS ≥ 3), bei NRS ≥ 6 plus Morphin.',
        '**Nitro:** nicht routinemäßig, bei Erguss-Verdacht kontraindiziert.'],
      lang: [
        '**Kollisionsregelung im BPR Nichttraumatischer Brustschmerz:**',
        '1. Bei Verdacht auf Perimyokarditis mit ST-Hebungen gilt die Sicherheitsregel ‚Behandlung wie STEMI bis zum Beweis des Gegenteils‘: Telemetrie an PCI-Klinik, i.v.-Zugang. Bei NRS 7/10 ist Morphin (2 mg langsam i.v. alle 3–4 min, max. 10 mg; Ziel NRS ≤ 3) indiziert (KI ausgeschlossen: GCS 15, keine Atemdepression, RR > 100 mmHg, > 21 kgKG). Nach BPR ACS zudem ASS 250 mg i.v. + Heparin 5.000 I.E. i.v. (nach sicherem Ausschluss Aortensyndrom/Blutung – Cave: bei starkem Verdacht auf Perikarderguss/Hämoperikard Rücksprache mit (Tele-)Notarzt wegen Blutungsrisiko in den Herzbeutel!).',
        '2. Ohne ACS-Verdacht (BPR Schmerzen): Bei NRS ≥ 3 zunächst Paracetamol 1.000 mg i.v. als Kurzinfusion über 15 min (antipyretisch + analgetisch; keine KI), bei NRS ≥ 6 ergänzt durch Morphin 2 mg i.v. titriert.',
        '3. Glyceroltrinitrat: Auch initial nicht routinemäßig beim ACS und bei Perikarditis/Ergussverdacht extrem zurückhaltend bzw. kontraindiziert.',
        '**Prüfer-Fallstrick:** Fehlende ärztliche Rücksprache / fehlende Begründung bei ASS/Heparin trotz Perikarditis-Verdacht: Lehrbücher fordern bei ST-Hebung STEMI-Therapie, während bei Erguss/Tamponade Antikoagulation gefährlich ist – im Examen beide Perspektiven sauber abwägen!'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Nach 8 min: Schmerz weg, Reiben weg, Herztöne leise, Halsvenen gestaut, RR 82/56, Pulsus paradoxus 16 mmHg, Niedervoltage. Was ist passiert, und was tust du sofort?',
      a: ['**Akute Perikardtamponade** mit obstruktivem Schock (Beck-Trias, Pulsus paradoxus, Niedervoltage).',
        '**Flach lagern** (keine Schocklage), **O₂ 10–15 l/min** über Reservoirmaske.',
        '2. großlumiger Zugang, **VEL 250–500 ml** unter RR- und Auskultationskontrolle.',
        '**Verboten:** Nitro, weiteres Morphin, erneut ASS / Heparin. Sofort Notarzt.'],
      lang: [
        '**Diagnose im Twist:** Übergang der exsudativen Perikarditis in eine akute Perikardtamponade mit obstruktivem Schock! Beweisend sind das plötzliche Nachlassen des Reibeschmerzes, das Verschwinden des Reibegeräuschs, die komplette Beck-Trias (Hypotonie 82/56 mmHg, prall gestaute Halsvenen, leise/gedämpfte Herztöne), der Pulsus paradoxus (inspiratorischer RR-Abfall 16 mmHg > 10 mmHg) sowie die Niedervoltage (< 0,5 mV) im EKG.',
        '**Sofortmaßnahmen:**',
        '• **Lagerung:** Sofortige Flachlagerung (keine Schocklage bei obstruktivem Schock/Herzbeutelkompression; bei leichter Dyspnoe minimaler OK-Winkel tolerierbar, solange RR es zulässt).',
        '• **Sauerstoff:** Sofort hochdosierte O₂-Gabe (10–15 l/min über Maske mit Reservoir bei SpO₂ 88 % und Schock).',
        '• **Volumen (SAA VEL):** 2. großlumigen i.v.-Zugang etablieren, vorsichtige Gabe von 250–500 ml VEL i.v. unter engmaschiger RR- und Auskultationskontrolle (Erhöhung des rechtsventrikulären Füllungsdrucks gegen den Perikarddruck).',
        '• **STRIKTE VERBOTE:** Kein Glyceroltrinitrat (tödlicher Vorlastkollaps!), kein Morphin bei RR 82/56 mmHg (Vasodilatation!), keine erneute ASS/Heparin-Gabe (Hämoperikard-Risiko!).',
        '**Prüfer-Fallstrick:** Im Schock bei Tamponade darf Morphin wegen Vasodilatation/Hypotonie nicht weiter appliziert werden – stattdessen Flachlage, O₂, VEL und sofortiger Notarztruf.'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Was kontrollierst du nach den Akutmaßnahmen wie oft, woran erkennst du Erfolg, und welche Komplikation droht?',
      a: ['EKG, SpO₂, Puls kontinuierlich; **NIBP alle 2–5 min** und nach jedem VEL-Bolus; Rekap, GCS, Halsvenen.',
        'Erfolg: RRsys ≥ 90–100, SpO₂ > 92–94 %, bessere Vigilanz, weniger Tachykardie.',
        'Drohend: **PEA** – ALS-Bereitschaft; bei Stillstand 4H/HITS → Tamponade.'],
      lang: [
        '• **Kontrollintervall:** Kontinuierliches EKG-, SpO₂- und Puls-Monitoring; NIBP-Messung engmaschig alle 2–5 Minuten (bzw. nach jedem VEL-Bolus), Rekap-Zeit, Vigilanz (GCS) und Halsvenenfüllung prüfen.',
        '• **Erfolgskriterien:** RRsyst-Anstieg ≥ 90–100 mmHg, Besserung von SpO₂ (> 92–94 %) und Vigilanz, Abnahme von Tachykardie/Zyanose.',
        '• **Drohende Komplikation:** Rasche Progression in eine pulslose elektrische Aktivität (PEA) als Endpunkt des obstruktiven Schocks (permanente Defibrillations- und ALS-Bereitschaft; bei Stillstand ‚4 H & HITS‘ → Herzbeuteltamponade!).'
      ] },
    { n: 'c9', typ: 'Fallfrage', fall: 'c1', q: 'Warum musst du den Notarzt nachfordern, und entscheidest du dich für Load-and-Go oder Stay-and-Play?',
      a: ['NA **zwingend**: obstruktiver Schock, Katecholamine / Narkose, POCUS und **Perikardiozentese** (ärztlich).',
        '**Load-and-Go** (Load-go-and-treat) mit Sonderrechten im Rendezvous: Entlastung im RTW ohne NA nicht möglich, Stillstand in 5–10 min möglich.',
        'Keine blinde Punktion – rasch in die Klinik.'],
      lang: [
        '**Notarzt-Nachforderung:** Absolut zwingend (Nachforderung sofort bei Erstkontakt bzw. allerspätestens beim Twist mit höchster Dringlichkeit/Rendezvous). Begründung: Manifester obstruktiver Schock, Bedarf an Katecholaminen/Narkose und ggf. präklinischer POCUS-Sonografie sowie ultraschallgezielter Perikardiozentese (rein notärztliche Maßnahme).',
        '**Taktik:** Klares Load-and-Go (bzw. Load-go-and-treat)! Da eine kausale Entlastung des Herzbeutels im RTW ohne POCUS/NA nicht möglich ist und sich innerhalb von 5–10 Minuten ein Kreislaufstillstand entwickeln kann, darf am Einsatzort keine Zeit verloren werden. Transport unter Sonder- und Wegerechten im Rendezvous mit dem NEF.',
        '**Prüfer-Fallstrick:** Eine blinde Perikardpunktion ohne Sonografie ist auch für den Notarzt wegen des extremen Risikos einer RV-Verletzung zu vermeiden – daher rascher Kliniktransport!'
      ] },
    { n: 'c10', typ: 'Fallfrage', fall: 'c1', q: 'Welche Zielklinik wählst du für den 52-Jährigen, und wie lautet deine ISBAR-Übergabe?',
      a: ['Maximalversorger / kardiologisches Zentrum mit **Schockraum, 24/7-Echo, Herzkatheter, Intensivstation** (ideal Herzchirurgie); Voranmeldung.',
        'ISBAR: akute Tamponade im obstruktiven Schock nach Perimyokarditis; Infekt, Reiben, ST-Hebungen, Umschlag vor 10 min; Beck-Trias, Pulsus paradoxus 16 mmHg, Niedervoltage; 2 Zugänge, 500 ml VEL – Empfehlung Echo + Perikardiozentese.'],
      lang: [
        '**Zielklinik:** Haus der Maximalversorgung / Kardiologisches Zentrum mit Schockraum, 24/7-Echokardiografie, Herzkatheterlabor (CPU) und kardiologischer Intensivstation (ideal: Herzchirurgie). Obligate telefonische Voranmeldung.',
        '**Muster-Übergabe nach ISBAR:**',
        '• **I (Identify):** NotSan [Name], RTW 1/83-1, wir übergeben Herrn M., 52 Jahre, mit NEF-Begleitung.',
        '• **S (Situation):** Akute Perikardtamponade im obstruktiven Schock nach Perimyokarditis.',
        '• **B (Background):** Vor 10 Tagen Virusinfekt; initial stechende, atemabhängige Brustschmerzen mit Reibegeräusch und diffusen ST-Hebungen; vor 10 Minuten akuter Umschlag mit Schmerzabnahme und Kreislaufeinbruch.',
        '• **A (Assessment):** Beck-Trias positiv (RR 82/56 mmHg, gestaute Halsvenen, leise Herztöne), Pulsus paradoxus 16 mmHg, HF 128/min mit Niedervoltage (< 0,5 mV), SpO₂ unter 15 l O₂ auf 93 % stabilisiert.',
        '• **R (Recommendation):** 2x i.v.-Zugänge, 500 ml VEL i.v. laufend; wir empfehlen sofortige Schockraumübernahme zur Notfall-Echokardiografie und Perikardiozentese.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'Perikarditis: Wie unterscheidet sich der Schmerz vom ACS, und welche Befunde stützen den Verdacht?',
      a: ['**Stechend, atem- und lageabhängig:** schlechter im Liegen / beim Einatmen / Husten, **besser vornübergebeugt**.',
        'Infekt vor Tagen / Wochen, Fieber, **Perikardreiben**.',
        'EKG: **diffuse muldenförmige ST-Hebungen ohne reziproke Senkungen** – trotzdem wie STEMI behandeln.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'Perikardtamponade: Nenne die klinischen Zeichen und EKG-Befunde.',
      a: ['**Beck-Trias:** Hypotonie, gestaute Halsvenen, leise Herztöne.',
        '**Pulsus paradoxus > 10 mmHg**, **Kußmaul-Zeichen**, Tachykardie, Dyspnoe, Zyanose; **Lunge frei, Klopfschall sonor**.',
        'EKG: **Niedervoltage < 0,5 mV**, **elektrischer Alternans**, Sinustachykardie.',
        'Warnzeichen: Schmerz und Reiben verschwinden plötzlich.'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'Perikardtamponade: Was tust du als NotSan – und was ist verboten?',
      a: ['**Flach** (keine Schocklage; Schwangere Linksseitenlage), O₂ hochdosiert bei Schock / schwerer Atemnot.',
        '2 großlumige Zugänge, **VEL 250–500 ml** (Trauma zurückhaltend).',
        'Sofort **Notarzt**, Load-and-Go, Voranmeldung (Echo, Perikardiozentese / Clamshell).',
        '**Verboten:** Glyceroltrinitrat, Morphin im Schock, ASS / Heparin bei Hämoperikard-Verdacht.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'Perikarditis / Tamponade: Welche Prüfungsfallen gibt es bei Nitro-Gabe, bei nachlassendem Schmerz und bei der Perikardpunktion – und wann forderst du zwingend den Notarzt?',
      a: ['**Nitro-Falle:** Glyceroltrinitrat bei Tamponade / Rechtsherzkompression → Vorlastkollaps, Stillstand.',
        '**Schmerzabnahme-Falle:** Schmerz und Reiben verschwinden = oft **Erguss / Tamponade**, nicht Besserung.',
        '**Blinde Punktion:** ohne Sonografie obsolet (RV-Perforation; beim Hämoperikard gerinnt das Blut) → Clamshell / Load-and-Go.',
        'NA zwingend: V. a. **Tamponade**, obstruktiver Schock, **ST-Hebung**, instabile Arrhythmie, **TCA**.'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'Perikardtamponade: Ab welcher Ergussmenge droht sie akut bzw. chronisch, ab welchem inspiratorischen RRsys-Abfall liegt ein Pulsus paradoxus vor, und welche R-Amplitude in den Extremitätenableitungen gilt als Niedervoltage?',
      a: ['Akut schon ab **~150 ml** Erguss (traumatisch **75–200 ml** Blut), chronisch erst **> 300 ml** (bis 2.000 ml).',
        'Pulsus paradoxus: inspiratorischer RRsys-Abfall **> 10 mmHg**.',
        'Niedervoltage: R-Zacken **< 0,5 mV** in den Extremitätenableitungen.'] }
  ]
});
