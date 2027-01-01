/* Fälle aus den Kompendien im Ordner „Krankheitsbilder“
 * ------------------------------------------------------------------
 *  A = „Krankheitsbilder“ – Staatsexamens-Kompendium Notfallsanitäter (SAA/BPR 2025), Blöcke 1–9
 *  B = „Krankheitsbilder – Buch der Weisen“ – Notfallmedizin-Kompendium (SAA/BPR 2025), Blöcke 1–7
 * Aufbau wie data/cases-saa.js. Der Infokasten (bpr) nennt mit src / s die Quelle und den Block.
 * Zusätzliche Felder im Infokasten: patho (Pathophysiologie), cave (No-Gos), tabellen.
 * Wo die Kompendien von der SAA abweichen, gilt die SAA (z.B. Tranexamsäure nur bei Trauma, nicht in der Schwangerschaft).
 * Patienten, Szenen und Dialoge sind erfunden. Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const A = 'Kompendium „Krankheitsbilder“', B = 'Kompendium „Buch der Weisen“', AB = 'Kompendien „Krankheitsbilder“ und „Buch der Weisen“';
  const KID = { hf: [90, 150], rrs: [80, 120], af: [20, 35], spo2: [94, 100], gcs: [15, 15], bz: [70, 180], temp: [36, 38] };

  const NEW = [
    // =====================================================================
    {
      id: 'rechtsherz', title: 'Oberbauchschmerz, Übelkeit – und dann der Blutdruck', cat: 'Kardiologie', level: 3,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 58 Jahre, Oberbauchschmerzen und Übelkeit, kaltschweißig.',
      scene: 'Herr K. sitzt vornübergebeugt am Küchentisch, neben ihm ein Eimer. Er ist blass und schwitzt. Seine Frau: „Das ist bestimmt der Magen, er hat zweimal erbrochen.“',
      start: { hf: 58, rrs: 112, rrd: 70, spo2: 93, af: 20, bz: 132, temp: 36.6, gcs: 15, nrs: 7 },
      rhythm: 'stemi', ekg12: 'inferior',
      res: {
        telemetrie: 'EKG inkl. V3R/V4R an das Herzkatheterlabor übertragen.',
        voranmeldung: 'PCI-Klinik vorangemeldet: inferiorer STEMI mit Rechtsherzbeteiligung.',
        herzbett: { t: 'Herzbettlagerung: Herr K. wird blasser, der Blutdruck sinkt.', fx: { rrs: -12 }, warn: 'Rechtsherzinfarkt ist vorlastabhängig: keine Vorlastsenkung (Beine tief) – eher flach lagern.' },
        ersteindruck: 'Blass, kaltschweißig, Übelkeit, starke Schmerzen.',
        auskult: 'Vesikuläres Atemgeräusch beidseits, keine Rasselgeräusche. Die Lunge ist frei.',
        haut: 'Blass, kaltschweißig, Rekapillarisierung 2–3 s. Halsvenen im Sitzen gestaut.',
        opqrst: 'O: seit 50 min, in Ruhe. P: nicht lage- oder atemabhängig. Q: Druck im Oberbauch und hinter dem Brustbein. R: Ausstrahlung in den Unterkiefer. S: NRS 7. T: konstant.',
        sampler: 'S: Druck Oberbauch / Brust, Übelkeit, zweimal erbrochen. A: keine. M: Ramipril, Metformin, kein PDE-5-Hemmer. P: Hypertonie, Diabetes. L: Frühstück. E: beim Zeitunglesen. R: Raucher, Vater Herzinfarkt mit 60.',
        monitor: 'Monitor: Sinusrhythmus {hf}/min, ST-Strecke in Ableitung II angehoben.',
        ekg12: '12-Kanal-EKG geschrieben. Befunde es selbst (siehe Bild). BPR ACS: je nach Lokalisation zusätzliche Ableitungen schreiben (V2R–V4R oder V7–V9).',
        ekg_rechts: 'Rechtspräkordiale Ableitungen: ST-Hebung in V3R und V4R (0,15 mV). Rechtsherzbeteiligung!',
        rr_beide: 'Rechts 112/70, links 110/70 mmHg, Pulse seitengleich. Kein Hinweis auf ein Aortensyndrom.',
        pads: 'Defi-Elektroden kleben. In der Frühphase des Infarkts droht Kammerflimmern.',
        nitro: { t: 'Glyceroltrinitrat 1 Hub s.l. Wenige Minuten später: RR 68/40 mmHg, Herr K. trübt ein.', fx: { rrs: -44, rrd: -28, hf: 10, gcs: -3 }, now: { rrs: 1, rrd: 1, gcs: 0.5 }, err: 'Keine Nitrate bei Rechtsherzbeteiligung (inferiorer STEMI): Der rechte Ventrikel ist vorlastabhängig. Nitrat führt zu venösem Pooling und kardiogenem Schock.' },
        vel: { t: 'VEL-Bolus läuft zügig, der Blutdruck steigt.', fx: { rrs: 12, rrd: 6, hf: -2, gcs: 1 } },
        schocklage: { t: 'Flachlagerung, Beine hoch.', fx: { rrs: 6 } },
        ohl: 'Herr K. sitzt halb aufrecht.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 4 }, warn: 'BPR ACS: keine Routine-Sauerstoffgabe bei SpO₂ ≥ 90 %.' },
        o2nasal: { t: 'Sauerstoff über Nasenbrille.', fx: { spo2: 2 }, warn: 'BPR ACS: keine Routine-Sauerstoffgabe bei SpO₂ ≥ 90 %.' },
        ass: 'ASS 250 mg langsam i.v.',
        heparin: 'Heparin 5.000 I.E. i.v.',
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2, rrs: -3 } },
        dimenhydrinat: 'Dimenhydrinat 62 mg langsam i.v., die Übelkeit lässt nach.',
        atropin: { t: 'Atropin 0,5 mg i.v.', fx: { hf: 14 }, warn: 'Keine Indikation: HF 58/min ohne Instabilitätszeichen.' }
      },
      events: [
        { after: 'nitro', d: 1, text: 'Herr K. wird grau und sackt am Tisch zusammen: „Mir wird schwarz vor Augen …“' }
      ],
      score: [
        { l: '12-Kanal-EKG innerhalb von 10 min', any: ['ekg12'], pts: 3, by: 10, why: 'Bei jedem unklaren Oberbauchschmerz gehört ein 12-Kanal-EKG zur Basisdiagnostik (Hinterwandinfarkt!).' },
        { l: 'Halsvenen und Lunge beurteilt (Thorax: Inspektion + Auskultation)', all: ['th_i', 'th_a'], pts: 1, why: 'Gestaute Halsvenen bei freier Lunge sprechen für eine Rechtsherzbeteiligung – ein Grund mehr für V2R–V4R und gegen Nitrat.' },
        { l: 'Abdomen untersucht (IAPPF: Auskultation + Palpation)', all: ['ab_a', 'ab_pa'], pts: 1, why: 'Weiches Abdomen ohne Abwehrspannung spricht gegen Gallenkolik, Pankreatitis oder Ulkus – der Oberbauchschmerz kommt hier vom Herzen.' },
        { l: 'Rechtsventrikuläre Ableitungen', any: ['ekg_rechts'], pts: 3, why: 'Bei ST-Hebungen in II, III, aVF zwingend V2R–V4R ableiten (Rechtsherzinfarkt ausschließen).' },
        { l: 'Kein Nitrat', none: ['nitro'], pts: 3, why: 'Nitrat bei Rechtsherzbeteiligung führt zum Kreislaufkollaps.' },
        { l: 'RR an beiden Armen', any: ['rr_beide'], pts: 1, why: 'Vor ASS / Heparin ein Aortensyndrom bedenken (10-for-10).' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'ASS und Heparin', all: ['ass', 'heparin'], pts: 2, why: 'Basistherapie ACS.' },
        { l: 'Analgesie', any: ['morphin', 'fentanyl'], pts: 1, why: 'BPR ACS: Opioid, bevorzugt Morphin.' },
        { l: 'Defibrillationsbereitschaft', any: ['pads'], pts: 1, why: 'Kammerflimmern ist die häufigste Todesursache in der Frühphase.' },
        { l: 'Kein Routine-Sauerstoff', none: ['o2', 'o2nasal'], pts: 1, why: 'SpO₂ 93 %: kein O₂ nötig.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 10, why: '' }
      ],
      dx: { opts: ['Inferiorer STEMI mit Rechtsherzbeteiligung', 'Gastritis / Ulkus', 'Akute Pankreatitis', 'Aortendissektion', 'Gallenkolik'], ok: 0, pts: 3 },
      target: 'pci', targetPts: 3,
      teach: [
        'Hinterwandinfarkte zeigen sich oft mit Oberbauchschmerz, Übelkeit und Erbrechen und werden als Gastritis verkannt.',
        'ST-Hebungen in II, III, aVF → V2R–V4R ableiten. Bei ST-Senkungen in V2–V4 → V7–V9 (Hinterwand).',
        'Der rechte Ventrikel ist rein passiv auf eine hohe Vorlast angewiesen. Nitrat → venöses Pooling → Schock.',
        'Plan B nach Nitro-Kollaps: Flach- / Schocklage, rascher Volumenbolus 250–500 ml VEL, Notarzt (Noradrenalin).',
        'Rechtsherzinfarkt: Hypotonie, gestaute Halsvenen, freie Lunge.'
      ],
      bpr: {
        t: 'Rechtsherzinfarkt (inferiorer STEMI mit RV-Beteiligung)', src: AB, s: 'Block 1',
        def: 'Beteiligung des rechten Ventrikels (Versorgung über die RCA) bei inferiorem Infarkt.',
        patho: 'Der dilatierte, ischämische rechte Ventrikel kann kein aktives Schlagvolumen erzeugen und ist auf einen hohen venösen Füllungsdruck angewiesen. Nitrat senkt die Vorlast, der linke Ventrikel erhält kein Blut mehr → kardiogener Schock.',
        zeichen: ['ST-Hebung in II, III, aVF; ST-Hebung in V3R / V4R', 'Hypotonie, gestaute Halsvenen bei freier Lunge', 'oft epigastrische Schmerzen, Übelkeit, Erbrechen, Bradykardie'],
        vorgehen: ['12-Kanal-EKG < 10 min, rechtsventrikuläre Ableitungen', 'NIBP an beiden Armen', 'ASS 250 mg i.v., Heparin 5.000 I.E. i.v., Morphin titriert', 'kein Nitrat; bei Hypotonie Volumenbolus 250–500 ml VEL', 'Defibrillationsbereitschaft, Voranmeldung PCI-Labor (Contact-to-Balloon < 90 min)'],
        cave: ['Keine Nitrate bei Rechtsherzinfarkt.', 'Kein Atropin bei AV-Block III° mit breitem QRS / Mobitz II.', 'Keine Antikoagulation bei V.a. Aortendissektion (RR-Differenz > 20 mmHg).']
      }
    },
    // =====================================================================
    {
      id: 'kardiogen', title: 'Seit gestern Brustdruck, heute keine Luft', cat: 'Kardiologie', level: 3,
      alarm: 'RTW 1/83-1 + NEF: Wohnung, männlich, 71 Jahre, schwere Atemnot, kaltschweißig.',
      scene: 'Herr B. sitzt auf der Bettkante, stützt sich auf die Arme und ringt nach Luft. Die Haut ist grau-marmoriert. Er spricht nur einzelne Worte.',
      start: { etco2: 32, hf: 118, rrs: 82, rrd: 54, spo2: 86, af: 30, bz: 160, temp: 36.0, gcs: 14, nrs: 5 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'stemi', ekg12: 'anterior',
      drift: [{ k: 'spo2', d: -0.3, lim: -5, until: ['o2'] }],
      res: {
        ohl_leicht: { t: 'Oberkörper 15–30° angehoben, Beine flach.', fx: { af: -2 } },
        herzbett: { t: 'Herzbettlagerung: Der Blutdruck fällt weiter.', fx: { rrs: -8 }, warn: 'Kardiogener Schock: Oberkörper 15–30°, keine Herzbettlagerung (Vorlastsenkung).' },
        katecho_vorb: 'Noradrenalin- und Dobutamin-Perfusor für den Notarzt vorbereitet.',
        rsi_vorb: 'Narkose und Intubation vorbereitet, falls Herr B. erschöpft.',
        telemetrie: 'EKG an das Herzkatheterlabor übertragen.',
        voranmeldung: 'PCI-Klinik vorangemeldet: kardiogener Schock bei Vorderwand-STEMI.',
        ersteindruck: 'Ringt nach Luft, Haut grau-marmoriert, spricht nur einzelne Worte.',
        auskult: 'Feuchte, feinblasige Rasselgeräusche beidseits bis zur Mitte der Lunge.',
        haut: 'Kalt, blass-marmoriert, Rekapillarisierung 4 s. Halsvenen gestaut.',
        puls: 'Puls schnell und fadenförmig, {hf}/min. Schockindex über 1.',
        opqrst: 'O: gestern Abend Brustdruck, „ging dann weg“. Heute zunehmend Luftnot. S: NRS 5.',
        sampler: 'S: Luftnot, Brustdruck, Schwäche. A: keine. M: ASS 100, Simvastatin. P: KHK, Stent 2019. L: gestern Abend. E: wollte nicht ins Krankenhaus. R: Raucher.',
        ekg12: '12-Kanal-EKG: ST-Hebungen in V1–V5, I und aVL. Großer Vorderwandinfarkt.',
        rr_beide: 'Beidseits um 82/54 mmHg, Pulse seitengleich.',
        pads: 'Defi-Elektroden kleben.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 7 } },
        ohl: { t: 'Oberkörper 15–30° angehoben, Beine flach.', fx: { af: -2 } },
        schocklage: { t: 'Flach mit Beinen hoch: Herr B. ringt noch mehr nach Luft.', fx: { spo2: -4, af: 4 }, warn: 'Kardiogener Schock mit Lungenstauung: Oberkörper 15–30°, keine Beine-hoch-Lage.' },
        vel: { t: 'VEL läuft. Die Rasselgeräusche nehmen zu.', fx: { rrs: 3, spo2: -2 }, warn: 'Kardiogener Schock: strikte Flüssigkeitsrestriktion, höchstens 125–250 ml als Testbolus.' },
        furosemid: { t: 'Furosemid gegeben.', fx: { rrs: -8 }, err: 'Furosemid bei RRsys < 90 mmHg kontraindiziert.' },
        cpap: { t: 'CPAP angelegt, der Blutdruck fällt weiter.', fx: { spo2: 4, rrs: -8 }, warn: 'Im Schock senkt der PEEP die Vorlast zusätzlich. CPAP / NIV nur in Absprache mit dem Notarzt.' },
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2, rrs: -4 }, warn: 'Im Schock Opioide nur sehr vorsichtig titrieren.' },
        ass: 'ASS 250 mg langsam i.v.',
        heparin: 'Heparin 5.000 I.E. i.v.'
      },
      events: [
        { after: 'na', d: 8, text: 'Notarzt: „Noradrenalin / Dobutamin über Perfusor, wir fahren direkt ins Herzkatheterlabor.“' }
      ],
      score: [
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, by: 10, why: 'Ursache des Schocks: Vorderwand-STEMI.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 2, by: 5, why: 'SpO₂ < 90 % und Lungenödem.' },
        { l: 'Oberkörper 15–30°', any: ['ohl', 'ohl_leicht'], pts: 2, why: 'Lungenstauung: nicht flach lagern.' },
        { l: 'Kein Nitrat, kein Furosemid', none: ['nitro', 'furosemid'], pts: 3, why: 'RRsys < 90 mmHg: Nitrat ist ab RRsys < 100 kontraindiziert; Furosemid bei Hypotonie nur nach Nutzen-Risiko-Abwägung (SAA) – im Schock praktisch nie.' },
        { l: 'Keine Beine-hoch-Lage', none: ['schocklage'], pts: 1, why: '' },
        { l: 'ASS und Heparin', all: ['ass', 'heparin'], pts: 2, why: 'Basistherapie ACS.' },
        { l: 'Defibrillationsbereitschaft', any: ['pads'], pts: 1, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 3, by: 5, why: 'Inotropie / Vasopressoren sind Notarzt-Kompetenz.' }
      ],
      dx: { opts: ['Kardiogener Schock bei Vorderwand-STEMI', 'Septischer Schock', 'Lungenarterienembolie', 'Hypertensiver Notfall mit Lungenödem', 'Pneumonie'], ok: 0, pts: 3 },
      target: 'pci', targetPts: 3,
      teach: [
        'Kardiogener Schock: RRsys < 90 mmHg, Schockindex > 1, Rekap > 2 s, marmorierte kalte Haut, gestaute Halsvenen, Rasselgeräusche.',
        'Ursache meist ausgedehnter Infarkt (> 40 % der linksventrikulären Masse) oder akutes Klappenversagen.',
        'Oberkörper 15–30°, strikte Flüssigkeitsrestriktion (max. 125–250 ml VEL als Testbolus).',
        'Nitrat und Furosemid sind bei RRsys < 90 mmHg kontraindiziert.',
        'Inotropika (Dobutamin) und Noradrenalin sind Notarzt-Kompetenz. Ziel: PCI.'
      ],
      bpr: {
        t: 'Kardiogener Schock', src: AB, s: 'Block 1 / Block 3',
        def: 'Primäres Pumpversagen des Ventrikels mit akutem Missverhältnis zwischen Sauerstoffangebot und -bedarf.',
        patho: 'Schlagvolumen und HZV fallen, der linksventrikuläre enddiastolische Druck steigt und staut sich in die Lungenvenen zurück (Lungenödem). Sympathikus-Aktivierung führt zur Zentralisation, die Gewebehypoxie zu Laktatazidose.',
        zeichen: ['Hypotonie (RRsys < 90 mmHg), Tachykardie, Schockindex > 1', 'kalte, blasse, marmorierte Haut, Rekap > 2 s, Vigilanzminderung, Oligurie', 'gestaute Halsvenen, feuchte Rasselgeräusche, Orthopnoe'],
        vorgehen: ['Oberkörper 15–30°', 'Sauerstoff bedarfsgerecht', '12-Kanal-EKG, ACS-Therapie (ASS, Heparin)', 'max. 125–250 ml VEL als Testbolus', 'Notarzt für Inotropie / Vasopressoren, Transport zur PCI'],
        tabellen: [{ titel: 'Schockformen', kopf: ['Schockform', 'Halsvenen', 'Haut', 'Therapie'], zeilen: [['kardiogen', 'gestaut', 'kalt, blass', 'OK 15–30°, Flüssigkeitsrestriktion, NA'], ['hypovolämisch', 'eingefallen', 'kalt, marmoriert', 'Schocklage, VEL, ggf. TXA'], ['distributiv', 'normal bis flach', 'früh warm, rot', 'VEL, Adrenalin i.m. (Anaphylaxie)'], ['obstruktiv', 'massiv gestaut', 'zyanotisch, kalt', 'Ursache beheben (Entlastung, Lyse)']] }],
        cave: ['Kein Nitrat bei RRsys < 100 mmHg (KI). Furosemid bei Hypotonie nur nach Nutzen-Risiko-Abwägung – im Schock praktisch nie.', 'Keine großen Volumenmengen.']
      }
    },
    // =====================================================================
    {
      id: 'spannungspneu', title: 'Vom Motorrad gegen die Leitplanke', cat: 'Trauma', level: 3,
      alarm: 'RTW 1/83-1 + NEF: Bundesstraße, Motorradunfall, männlich, ca. 30 Jahre, Atemnot.',
      scene: 'Herr L. liegt neben seinem Motorrad an der Leitplanke, den Helm noch auf. Er atmet schnell und flach und hält sich die rechte Brustseite. Die Lippen sind bläulich.',
      start: { hf: 132, rrs: 78, rrd: 50, spo2: 82, af: 34, bz: 140, temp: 36.1, gcs: 14, nrs: 8 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -0.6, lim: -18, until: ['entlastung'] },
        { k: 'rrs', d: -2, lim: -24, until: ['entlastung'] },
        { k: 'hf', d: 1.5, lim: 14, until: ['entlastung'] }
      ],
      res: {
        nexus: 'NEXUS nicht erfüllt: GCS 14 und ablenkende Thoraxverletzung → HWS-Immobilisation.',
        iv2: 'Zweiter großlumiger Zugang liegt.',
        voranmeldung: 'Schockraum vorangemeldet (ATMIST).',
        rsi_vorb: 'Narkose, Intubation und Beatmung vorbereitet (nach Entlastung).',
        lage: 'Polizei sichert die Bundesstraße. Keine weitere Gefahr.',
        ersteindruck: 'Atmet schnell und flach, Lippen bläulich, hält sich die rechte Brustseite.',
        atemweg: 'Helm zu zweit abgenommen, HWS gehalten. Atemweg frei. Trachea leicht nach links verschoben.',
        auskult: 'Rechts kein Atemgeräusch, hypersonorer Klopfschall. Die rechte Thoraxhälfte hebt sich kaum. Prellmarke und Krepitation rechts.',
        haut: 'Blass-zyanotisch, kaltschweißig. Halsvenen prall gestaut. Rekapillarisierung 4 s.',
        puls: 'Radialispuls kaum tastbar, Karotispuls {hf}/min.',
        entlastung: { t: 'Punktion im 2. ICR Medioklavikularlinie rechts am Rippenoberrand mit Kanüle > 8 cm: Luft zischt heraus. Sättigung und Blutdruck steigen.', fx: { spo2: 16, rrs: 30, rrd: 18, hf: -20, af: -8 } },
        o2: { t: 'Sauerstoff 15 l/min über Maske mit Reservoir.', fx: { spo2: 3 } },
        beutel: { t: 'Du beatmest mit dem Beutel, der Widerstand ist hoch.', fx: { spo2: -2, rrs: -4 }, warn: 'Überdruckbeatmung verschlimmert einen Spannungspneumothorax: zuerst entlasten.' },
        cpap: { t: 'CPAP angelegt.', fx: { spo2: -3, rrs: -6 }, err: 'Kein CPAP bei Pneumothorax: Überdruck verstärkt den Spannungsmechanismus.' },
        bodycheck: 'Prellmarken rechter Thorax und Schulter. Abdomen weich, Becken stabil, Extremitäten ohne grobe Fehlstellung.',
        hws: 'HWS manuell stabilisiert.',
        vel: { t: 'VEL läuft.', fx: { rrs: 3 } },
        txa: 'Tranexamsäure als Kurzinfusion.',
        sampler: 'S: Atemnot, Brustschmerz rechts. A: keine. M: keine. P: gesund. L: Mittag. E: in der Kurve weggerutscht, mit der Brust gegen die Leitplanke. R: –'
      },
      events: [
        { t: 4, text: 'Herr L. wird zunehmend unruhig, die Lippen sind tiefblau.', unless: ['entlastung'] },
        { t: 9, text: 'Herr L. trübt ein, der Radialispuls ist nicht mehr tastbar.', unless: ['entlastung'], err: 'Spannungspneumothorax mit Schock nicht entlastet: drohender Kreislaufstillstand (PEA).' }
      ],
      score: [
        { l: 'Thorax auskultiert', any: ['auskult'], pts: 2, by: 3, why: 'Einseitig aufgehobenes Atemgeräusch.' },
        { l: 'Thorax perkutiert (hypersonor rechts)', any: ['th_pe'], pts: 1, by: 4, why: 'Fehlendes Atemgeräusch + hypersonorer Klopfschall auf derselben Seite = Pneumothorax; mit gestauten Halsvenen und Schock = Spannungspneumothorax. Dumpfer Klopfschall spräche für einen Hämatothorax.' },
        { l: 'Thoraxentlastungspunktion', any: ['entlastung'], pts: 4, by: 6, why: 'Spannungspneumothorax mit Schock: sofortige Entlastung, 2. ICR MCL oder 4./5. ICR vordere Axillarlinie, Kanüle > 8 cm.' },
        { l: 'Sauerstoff hochdosiert', any: ['o2'], pts: 2, by: 3, why: '' },
        { l: 'HWS-Stabilisierung', any: ['hws'], pts: 1, why: 'Hochrasanztrauma.' },
        { l: 'Kein CPAP vor Entlastung', none: ['cpap'], pts: 1, why: '' },
        { l: 'Venöser Zugang', any: ['iv', 'io'], pts: 1, why: '' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 1, why: 'Hypothermie verschlechtert die Gerinnung (tödliche Trias).' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: '' }
      ],
      dx: { opts: ['Spannungspneumothorax rechts', 'Hämatothorax rechts', 'Perikardtamponade', 'Einfacher Pneumothorax', 'Lungenkontusion'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        'Leitsymptom-Trias: schwere Atemnot / Zyanose, einseitig aufgehobenes Atemgeräusch mit hypersonorem Klopfschall, obstruktiver Schock.',
        'Gestaute Halsvenen können bei gleichzeitiger Hypovolämie fehlen.',
        'Monaldi: 2. ICR Medioklavikularlinie. Bülau: 4./5. ICR vordere Axillarlinie. Immer am Rippenoberrand (Gefäß-Nerven-Bündel am Unterrand).',
        'Kanüle > 8 cm (12–14 G): Standardkanülen (4,5 cm) erreichen den Pleuraspalt meist nicht.',
        'Überdruckbeatmung kann einen einfachen Pneumothorax in Sekunden in einen Spannungspneumothorax verwandeln.'
      ],
      bpr: {
        t: 'Spannungspneumothorax', src: AB, s: 'A Block 6 / B Block 3',
        def: 'Ventilmechanismus: Mit jeder Inspiration gelangt Luft in den Pleuraspalt, die nicht mehr entweichen kann.',
        patho: 'Steigender intrapleuraler Druck → Lungenkollaps → Mediastinalverschiebung zur Gegenseite → Abknicken der Hohlvenen → venöser Rückstrom bricht zusammen → obstruktiver Schock und PEA.',
        zeichen: ['schwere Atemnot, Zyanose, Tachypnoe', 'einseitig aufgehobenes Atemgeräusch, hypersonorer Klopfschall, asymmetrische Thoraxbewegung', 'Hypotonie, Tachykardie, gestaute Halsvenen, evtl. Trachealverschiebung'],
        vorgehen: ['Sauerstoff hochdosiert', 'Thoraxentlastungspunktion bei manifester Dekompensation (Schock, fehlender Radialispuls)', 'Monaldi (2. ICR MCL) oder Bülau (4./5. ICR vordere Axillarlinie), Rippenoberrand, 90°, Kanüle > 8 cm', 'Aspiration von Luft mit aufgesetzter Spritze bestätigt die Lage', 'Überbrückung bis zur Thoraxdrainage durch den Notarzt, Traumazentrum'],
        tabellen: [{ titel: 'Thoraxtrauma: Differenzierung', kopf: ['Krankheitsbild', 'Atemgeräusch', 'Klopfschall', 'Halsvenen', 'Kreislauf'], zeilen: [['Spannungspneumothorax', 'einseitig fehlend', 'hypersonor', 'prall gestaut*', 'obstruktiver Schock'], ['einfacher Pneumothorax', 'einseitig abgeschwächt / fehlend', 'hypersonor', 'normal', 'stabil'], ['Hämatothorax', 'einseitig abgeschwächt', 'gedämpft', 'flach', 'hämorrhagischer Schock'], ['Perikardtamponade', 'beidseits frei', 'normal', 'prall gestaut', 'obstruktiver Schock (Beck-Trias)']] }],
        cave: ['Keine Standardkanüle (zu kurz).', 'Nicht am Rippenunterrand punktieren.', 'Kein CPAP / keine Überdruckbeatmung vor der Entlastung.']
      }
    },
    // =====================================================================
    {
      id: 'sht', title: 'Treppensturz nach der Feier', cat: 'Trauma', level: 3,
      alarm: 'RTW 1/83-1 + NEF: Treppenhaus, männlich, ca. 45 Jahre, gestürzt, nicht ansprechbar.',
      scene: 'Ein Mann liegt am Fuß einer steilen Kellertreppe. Neben ihm eine zerbrochene Bierflasche, am Kopf eine Blutlache. Er schnarcht laut.',
      start: { etco2: 49, hf: 54, rrs: 178, rrd: 96, spo2: 88, af: 9, bz: 118, temp: 36.2, gcs: 7, nrs: 0 },
      evm: [1, 2, 4],   // GCS 7 = E1 V2 M4 (Fahrplan 28)
      rhythm: 'brady', ekg12: 'normal',
      drift: [{ k: 'spo2', d: -0.4, lim: -8, until: ['o2', 'beutel'] }],
      ziel: { rrs: [100, 180], hf: [60, 100] },
      res: {
        nexus: 'NEXUS nicht erfüllt: GCS 7, Alkohol → HWS immobilisieren (MILS, Headblocks, Vakuummatratze – kein starrer Kragen bei Hirndruck).',
        rsi_vorb: 'Narkose, Intubation und Beatmung für den Notarzt vorbereitet (GCS ≤ 8).',
        voranmeldung: 'Traumazentrum mit Neurochirurgie vorangemeldet: schweres SHT mit Anisokorie.',
        lage: 'Treppenhaus gesichert, Licht an. Der Nachbar hat ihn gefunden, Sturz vermutlich vor 20 min.',
        ersteindruck: 'Keine Reaktion auf Ansprache, schnarchende Atmung, Blutlache am Kopf.',
        atemweg: 'Schnarchgeräusch, die Zunge fällt zurück. Blut und Speichel im Mund.',
        esmarch: { t: 'Esmarch-Handgriff (Kiefer vorziehen ohne Reklination, HWS gehalten): Atmung leiser.', fx: { spo2: 3 } },
        absaugen: { t: 'Blut und Speichel abgesaugt.', fx: { spo2: 2 } },
        o2: { t: 'Sauerstoff 15 l/min über Maske mit Reservoir.', fx: { spo2: 8 } },
        beutel: { t: 'Assistierte Beatmung, ca. 10/min (Normoventilation).', fx: { spo2: 4, af: 3 } },
        kapno: 'Kapnografie: etCO₂ {etco2} mmHg (Hypoventilation). Ziel ist Normokapnie 35–40 mmHg.',
        gcs: 'Schnarcht laut.',
        pupillen: 'Rechte Pupille weit und lichtstarr, links eng mit prompter Reaktion. Anisokorie: Zeichen der Einklemmung!',
        neuro: 'Linke Körperseite bewegt sich auf Schmerzreiz schwächer.',
        hws: 'Manuelle In-line-Stabilisierung der HWS.',
        stiffneck: { t: 'Stiffneck angelegt.', warn: 'Bei schwerem SHT starre HWS-Orthese meiden: Sie komprimiert die Halsvenen und steigert den Hirndruck. Besser MILS, Headblocks und Vakuummatratze.' },
        vakuum: 'Achsengerecht mit der Schaufeltrage in die Vakuummatratze, Kopf neutral mit Headblocks.',
        ohl: 'Oberkörper 30° hoch (gesamte Vakuummatratze schräg), Kopf in Neutralposition.',
        schocklage: { t: 'Beine hoch.', warn: 'Bei SHT keine Kopftieflage: Der Hirndruck steigt.' },
        bodycheck: 'Kopfplatzwunde rechts temporal, Monokelhämatom rechts, Blut aus dem rechten Ohr. Thorax, Abdomen, Becken unauffällig.',
        txa: { t: 'Tranexamsäure gegeben.', err: 'Keine Tranexamsäure beim SHT als Monotrauma (SAA Tranexamsäure).' },
        morphin: { t: 'Morphin gegeben.', err: 'Keine Opioide bei GCS < 14 und Atemdepression.' },
        vel: 'VEL läuft. Ziel RRsys ≥ 90–100 mmHg (keine permissive Hypotonie bei SHT).',
        sampler: 'Nachbar: Er hat heute Geburtstag gefeiert. Medikamente unbekannt, wohl keine Blutverdünner.'
      },
      events: [
        { t: 5, text: 'Der Patient erbricht.' }
      ],
      score: [
        { l: 'Atemweg freigemacht', any: ['esmarch', 'guedel', 'wendl'], pts: 2, by: 3, why: 'Esmarch ohne Reklination (HWS!).' },
        { l: 'Absaugbereitschaft', any: ['absaugen'], pts: 1, why: 'Erbrechen, Blut im Mund.' },
        { l: 'Sauerstoff', any: ['o2', 'beutel'], pts: 2, by: 4, why: 'Hypoxie (SpO₂ < 90 %) verdoppelt die Sterblichkeit.' },
        { l: 'GCS und Pupillen', all: ['gcs', 'pupillen'], pts: 2, why: 'Anisokorie: Kompression des N. oculomotorius.' },
        { l: 'Blutzucker', any: ['bz'], pts: 1, why: 'Hypoglykämie ausschließen.' },
        { l: 'HWS-Stabilisierung', any: ['hws'], pts: 2, why: '' },
        { l: 'Kapnografie (Normokapnie)', any: ['kapno'], pts: 1, why: 'Ziel etCO₂ 35–40 mmHg.' },
        { l: 'Vakuummatratze', any: ['vakuum'], pts: 1, why: '' },
        { l: 'Kein Stiffneck, keine TXA', none: ['stiffneck', 'txa'], pts: 2, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: 'GCS ≤ 8: Atemwegssicherung durch den Notarzt.' }
      ],
      dx: { opts: ['Schweres SHT mit Zeichen der Einklemmung', 'Alkoholintoxikation', 'Hypoglykämie', 'Ischämischer Schlaganfall', 'Krampfanfall, postiktal'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        'SHT-Schweregrade: leicht GCS 15–13, mittelschwer 12–9, schwer 8–3.',
        'CPP = MAP − ICP (Ziel mind. 60–70 mmHg). Hypoxie und Hypotonie verdoppeln die Sterblichkeit.',
        'Bei SHT keine permissive Hypotonie: RRsys ≥ 90–100 mmHg bzw. MAP ca. 85 mmHg.',
        'Cushing-Trias: Hypertonie, Bradykardie, Bradypnoe (Hirndruckkrise). Einseitig weite, lichtstarre Pupille: Einklemmung.',
        'Normoventilation (etCO₂ 35–40 mmHg), 30° Oberkörper, Kopf neutral, keine starre HWS-Orthese bei Hirndruck.'
      ],
      bpr: {
        t: 'Schädel-Hirn-Trauma', src: AB, s: 'A Block 6 / B Block 5',
        def: 'Verletzung des Schädels mit Funktionsstörung des Gehirns. Schweregrad nach GCS.',
        patho: 'Monro-Kellie-Doktrin: Die Schädelkapsel ist starr (Hirn 80 %, Blut 10 %, Liquor 10 %). Ödem oder Blutung lassen den Hirndruck exponentiell steigen, der zerebrale Perfusionsdruck fällt. Es drohen Ischämie und Einklemmung.',
        zeichen: ['Bewusstseinsstörung, GCS-Abfall', 'Anisokorie (ipsilaterale Mydriasis)', 'Cushing-Trias: Hypertonie, Bradykardie, pathologisches Atemmuster', 'Brillen- / Monokelhämatom, Blut / Liquor aus Ohr oder Nase'],
        vorgehen: ['Atemweg sichern, SpO₂ ≥ 90 % (Hypoxie vermeiden)', 'Normoventilation, etCO₂ 35–40 mmHg', 'RRsys ≥ 90–100 mmHg, MAP ca. 85 mmHg', '30° Oberkörper, Kopf neutral, MILS / Headblocks / Vakuummatratze', 'BZ, Pupillen, GCS im Verlauf, Notarzt (GCS ≤ 8: Intubation), Traumazentrum mit Neurochirurgie'],
        tabellen: [{ titel: 'NEXUS-Kriterien (keine HWS-Immobilisation nur, wenn alle erfüllt)', kopf: ['Kriterium'], zeilen: [['kein Druckschmerz über der HWS-Mittellinie'], ['kein fokal-neurologisches Defizit'], ['normale Vigilanz (GCS 15)'], ['keine Intoxikation'], ['keine ablenkende schmerzhafte Verletzung']] }],
        cave: ['Keine permissive Hypotonie bei SHT.', 'Keine starre HWS-Orthese bei Hirndruck.', 'Keine Tranexamsäure beim isolierten SHT.', 'Keine Hyperventilation (außer kurzfristig bei akuter Einklemmung durch den Notarzt).']
      }
    },
    // =====================================================================
    {
      id: 'becken', title: 'Sturz vom Baugerüst', cat: 'Trauma', level: 3,
      alarm: 'RTW 1/83-1 + NEF: Baustelle, männlich, 50 Jahre, Sturz aus ca. 5 m Höhe.',
      scene: 'Herr D. liegt auf dem Betonboden neben dem Gerüst. Er ist blass, stöhnt und hält die Hände an die Hüften. Ein Bein liegt verdreht.',
      start: { hf: 128, rrs: 84, rrd: 52, spo2: 94, af: 26, bz: 140, temp: 35.6, gcs: 14, nrs: 8 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'rrs', d: -1.5, lim: -22, until: ['beckenschlinge'] },
        { k: 'hf', d: 1.5, lim: 16, until: ['beckenschlinge'] },
        { k: 'temp', d: -0.05, lim: -1, until: ['waerme'] }
      ],
      ziel: { rrs: [80, 100] },
      res: {
        nexus: 'NEXUS nicht erfüllt: ablenkende Beckenverletzung → HWS-Immobilisation (Vakuummatratze).',
        iv2: 'Zweiter großlumiger Zugang liegt.',
        druckinf: { t: 'VEL als Druckinfusion (Ziel RRsys 80–90 mmHg).', fx: { rrs: 7, hf: -4 } },
        ked: 'Kein Fahrzeug, keine Einklemmung: Rettung mit der Schaufeltrage.',
        voranmeldung: 'Schockraum vorangemeldet (ATMIST).',
        katecho_vorb: 'Noradrenalin-Perfusor vorbereitet.',
        lage: 'Baustelle gesichert, Fallhöhe ca. 5 m auf Beton. Kollegen haben ihn nicht bewegt.',
        ersteindruck: 'Wach, blass, stöhnt, hält die Hände an die Hüften, ein Bein liegt verdreht.',
        auskult: 'Vesikuläres Atemgeräusch beidseits.',
        haut: 'Blass, kaltschweißig, Rekapillarisierung 3–4 s.',
        bodycheck: 'Thorax stabil, Abdomen weich. Becken: starker Schmerz, Hämatom am Damm und in der Leiste, rechtes Bein verkürzt und außenrotiert. Keine Kompressionsprüfung nötig (KISS: Kinematik, Inspektion, Schmerz → Stabilisierung).',
        beckenschlinge: { t: 'Beckenschlinge über beiden Trochanteren major, Beine innenrotiert und zusammengebunden. Der Puls wird kräftiger.', fx: { rrs: 8, hf: -8 } },
        txa: 'Tranexamsäure 1 g als Kurzinfusion (innerhalb 3 h nach Trauma).',
        vel: { t: 'Angewärmte VEL läuft (Ziel RRsys 80–90 mmHg).', fx: { rrs: 6, hf: -4 } },
        waerme: { t: 'Wärmefolie, Decken, Fahrzeug vorgeheizt.', fx: { temp: 0.4 } },
        vakuum: 'Mit Schaufeltrage achsengerecht in die Vakuummatratze.',
        hws: 'HWS manuell stabilisiert, kein HWS-Druckschmerz.',
        esketamin: { t: 'Esketamin i.v.: deutliche Schmerzlinderung.', fx: { nrs: -5, hf: 2 } },
        morphin: { t: 'Morphin 2 mg i.v.', fx: { nrs: -2, rrs: -5 }, warn: 'Im Schock Opioide nur vorsichtig, Esketamin ist kreislaufstabiler.' },
        fentanyl: { t: 'Fentanyl 50 µg i.v.', fx: { nrs: -3, rrs: -3 }, warn: 'Im Schock Opioide nur vorsichtig.' },
        sampler: 'S: Schmerzen Becken / Leiste. A: keine. M: keine Blutverdünner. P: gesund. L: Frühstück. E: Gerüstbohle abgerutscht. R: –'
      },
      score: [
        { l: 'Becken als Blutungsquelle erkannt', any: ['bodycheck'], pts: 2, by: 5, why: 'Das Becken fasst 2,5–5 l Blut.' },
        { l: 'Beckenschlinge', any: ['beckenschlinge'], pts: 4, by: 7, why: 'Über den Trochanteren, nicht über den Beckenkämmen.' },
        { l: 'Tranexamsäure', any: ['txa'], pts: 2, why: 'Trauma mit Schock, innerhalb 3 h.' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], alt: [['io', 'vel'], ['iv', 'druckinf'], ['io', 'druckinf']], pts: 2, why: 'Permissive Hypotonie: RRsys 80–90 mmHg (kein SHT).' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 2, why: 'Tödliche Trias: Hypothermie, Azidose, Koagulopathie.' },
        { l: 'Achsengerechte Rettung', any: ['vakuum'], pts: 1, why: '' },
        { l: 'Analgesie', any: ['esketamin', 'morphin', 'fentanyl'], pts: 1, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 4, why: '' },
        { l: 'Zügig (Load and Go)', maxTime: 25, pts: 1, why: 'On-Scene-Time 15–20 min, Zugänge und Schienung im RTW.' }
      ],
      dx: { opts: ['Instabile Beckenfraktur mit hämorrhagischem Schock', 'Wirbelsäulenverletzung mit neurogenem Schock', 'Milzruptur', 'Schenkelhalsfraktur', 'Spannungspneumothorax'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        'Die 4 großen Blutungsräume: Thorax (2–3 l je Seite), Abdomen (> 5 l), Becken (2,5–5 l), Oberschenkel (1–2 l je Seite).',
        'Beckenschlinge zentriert über beiden Trochanteren major und der Symphyse, Beine innenrotieren. Nie über den Beckenkämmen.',
        'Keine wiederholte Kompressionsprüfung des Beckens (löst Gerinnsel, verstärkt die Blutung).',
        'Permissive Hypotonie ohne SHT: RRsys 80–90 mmHg (tastbarer Radialispuls). Keine Volumenschwemme („pop the clot“).',
        'Tranexamsäure 15 mg/kg (max. 1 g) als Kurzinfusion, nur innerhalb von 3 h nach Trauma.',
        'Schockindex = HF / RRsys, Schock ab 0,9–1,0.'
      ],
      bpr: {
        t: 'Instabiles Beckentrauma / hämorrhagischer Schock', src: AB, s: 'A Block 6 / B Block 5',
        patho: 'Zerreißung des präsakralen Venenplexus und von Ästen der A. iliaca interna. Der retroperitoneale Raum kann unbemerkt > 3–5 l Blut aufnehmen. Open-Book-Frakturen verlieren die Selbsttamponade.',
        zeichen: ['Schock nach Hochrasanztrauma / Sturz', 'Beckenschmerz, Hämatom im Damm- / Leistenbereich', 'Beinlängendifferenz, Rotationsfehlstellung'],
        vorgehen: ['<c> Blutstillung, Beckenschlinge bei V.a. Beckenfraktur und Kreislaufinstabilität', 'Tranexamsäure innerhalb 3 h', 'permissive Hypotonie RRsys 80–90 mmHg (mit SHT ≥ 90–100)', 'Wärmeerhalt, Vakuummatratze', 'Load and Go, Voranmeldung Schockraum (MIST / ATMIST)'],
        tabellen: [{ titel: 'Hämorrhagischer Schock (ATLS)', kopf: ['Klasse', 'Blutverlust', 'HF', 'RR', 'Bewusstsein'], zeilen: [['I', '< 15 %', '< 100', 'normal', 'normal'], ['II', '15–30 %', '> 100', 'normal', 'unruhig'], ['III', '30–40 %', '> 120', 'erniedrigt', 'verwirrt'], ['IV', '> 40 %', '> 140', 'kaum messbar', 'lethargisch']] }],
        cave: ['Keine Beckenschlinge über den Beckenkämmen.', 'Keine wiederholte Beckenpalpation.', 'Keine unkritische Volumenschwemme.']
      }
    },
    // =====================================================================
    {
      id: 'wirbelsaeule', title: 'Kopfsprung ins flache Wasser', cat: 'Trauma', level: 3,
      alarm: 'RTW 1/83-1 + NEF: Badesee, männlich, 19 Jahre, nach Sprung ins Wasser bewegungslos.',
      scene: 'Freunde haben Tim aus dem Wasser gezogen. Er liegt am Ufer auf dem Rücken, ist wach und weint: „Ich spüre meine Beine nicht.“',
      start: { hf: 48, rrs: 82, rrd: 44, spo2: 93, af: 22, bz: 110, temp: 35.9, gcs: 15, nrs: 6 },
      rhythm: 'brady', ekg12: 'normal',
      drift: [{ k: 'temp', d: -0.05, lim: -1, until: ['waerme'] }],
      res: {
        nexus: 'NEXUS eindeutig positiv: Druckschmerz über der HWS-Mittellinie, neurologisches Defizit, Alkohol → strikte HWS-Immobilisation.',
        lage: 'Badesee, Sprung vom Steg ins ca. 80 cm tiefe Wasser. Die Freunde haben ihn ohne HWS-Schutz herausgezogen.',
        ersteindruck: 'Wach, spricht, weint, bewegt die Beine nicht.',
        hws: 'Manuelle In-line-Stabilisierung durch den Kollegen.',
        stiffneck: 'HWS-Orthese angelegt (kein Hinweis auf Hirndruck).',
        vakuum: 'Mit Schaufeltrage achsengerecht in die Vakuummatratze, Kopf fixiert.',
        auskult: 'Atemgeräusch beidseits vesikulär, etwas abgeschwächt. Reine Bauchatmung (Zwerchfell).',
        haut: 'Arme kühl, Beine und Rumpf auffallend warm, rosig und trocken. Rekapillarisierung unter 2 s – trotz Hypotonie.',
        puls: 'Puls langsam und kräftig, {hf}/min.',
        neuro: 'Keine Bewegung und kein Gefühl an Beinen und Rumpf unterhalb der Brustwarzen. Arme schwach, Hände kraftlos. Priapismus.',
        bodycheck: 'Schürfwunde an der Stirn, Druckschmerz über der unteren HWS. Thorax, Abdomen, Becken unauffällig.',
        kleidung: 'Nasse Badekleidung entfernt, abgetrocknet.',
        waerme: { t: 'Decken, Wärmefolie, RTW geheizt.', fx: { temp: 0.4 } },
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 4 } },
        vel: { t: 'VEL läuft vorsichtig.', fx: { rrs: 6 } },
        atropin: { t: 'Atropin 0,5 mg i.v.: Herzfrequenz steigt.', fx: { hf: 14, rrs: 4 } },
        schocklage: { t: 'Vakuummatratze leicht kopftief gekippt, Beine hoch.', fx: { rrs: 5 } },
        sampler: 'S: Lähmung, Nackenschmerz. A: keine. M: keine. P: gesund. L: Pommes. E: Kopfsprung vom Steg. R: zwei Bier.'
      },
      score: [
        { l: 'HWS sofort stabilisiert', any: ['hws'], pts: 3, by: 2, why: '' },
        { l: 'Neurologie geprüft', any: ['neuro'], pts: 2, why: 'Motorik, Sensibilität, Höhe des Ausfalls.' },
        { l: 'Bauchatmung erkannt (Thorax-Inspektion)', any: ['th_i', 'auskult'], pts: 1, why: 'Reine Zwerchfellatmung: Die Interkostalmuskulatur ist ausgefallen – Läsion in Höhe der unteren HWS, Gefahr der Erschöpfung.' },
        { l: 'Achsengerechte Immobilisation', any: ['vakuum'], pts: 2, why: '' },
        { l: 'Wärmeerhalt', any: ['waerme', 'kleidung'], pts: 2, why: 'Gestörte Temperaturregulation unterhalb der Läsion.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: 'Atemmuskulatur teilweise ausgefallen.' },
        { l: 'Monitoring', any: ['monitor'], pts: 1, why: 'Bradykardie durch Sympathikusausfall.' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], pts: 1, why: 'Vorsichtig, keine Volumenschwemme (Lungenödem).' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 5, why: 'Vasopressoren (Noradrenalin) sind Notarzt-Kompetenz.' }
      ],
      dx: { opts: ['HWS-Verletzung mit neurogenem Schock', 'Hämorrhagischer Schock', 'Ertrinkungsunfall mit Hypoxie', 'Hypothermie', 'Schädel-Hirn-Trauma'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        'Neurogener Schock (Läsion oberhalb Th6): Hypotonie + relative Bradykardie + warme, rosige, trockene Haut.',
        'Spinaler Schock (Neurologie): schlaffe Lähmung, Areflexie, Priapismus.',
        'Forcierte Volumengabe führt zum Lungenödem: Kausaltherapie sind Vasopressoren (Notarzt).',
        'NEXUS: HWS-Immobilisation nur entbehrlich, wenn kein Mittelliniendruckschmerz, kein Defizit, GCS 15, keine Intoxikation, keine ablenkende Verletzung.',
        'Zielklinik: Traumazentrum mit Wirbelsäulenchirurgie.'
      ],
      bpr: {
        t: 'Wirbelsäulentrauma mit neurogenem Schock', src: AB, s: 'A Block 6 / B Block 5',
        patho: 'Durch die Rückenmarksläsion oberhalb Th6 fällt der Sympathikus aus: Gefäßweitstellung und fehlende Gegenregulation des Herzens. Unterhalb der Läsion fehlt die Temperaturregulation.',
        zeichen: ['Hypotonie, Bradykardie', 'warme, rosige, trockene Haut', 'Lähmung, Sensibilitätsausfall, Bauchatmung, Priapismus'],
        vorgehen: ['MILS, achsengerechte Rettung (Schaufeltrage, Vakuummatratze)', 'Sauerstoff, Monitoring', 'vorsichtig VEL, Noradrenalin durch den Notarzt', 'Wärmeerhalt', 'Traumazentrum mit Wirbelsäulenzentrum'],
        cave: ['Keine massive Volumenschwemme (Lungenödem).', 'Nicht mit hämorrhagischem Schock verwechseln.']
      }
    },
    // =====================================================================
    {
      id: 'sab', title: 'Der schlimmste Kopfschmerz meines Lebens', cat: 'Neurologie', level: 2,
      alarm: 'RTW 1/83-1: Supermarkt-Lager, weiblich, 49 Jahre, plötzlich stärkste Kopfschmerzen, Erbrechen.',
      scene: 'Frau S. sitzt auf einer Getränkekiste, hält sich mit beiden Händen den Hinterkopf und stöhnt. Das Licht ist ihr unangenehm.',
      start: { etco2: 38, hf: 62, rrs: 226, rrd: 118, spo2: 96, af: 18, bz: 124, temp: 37.0, gcs: 14, nrs: 10 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'sinus', ekg12: 'normal',
      ziel: { rrs: [180, 220] },
      res: {
        voranmeldung: 'Neurochirurgische Klinik vorangemeldet: V.a. SAB.',
        rsi_vorb: 'Narkose und Intubation vorbereitet, falls Frau S. eintrübt.',
        immobil: 'Frau S. wird nicht mobilisiert, liegend mit 30° Oberkörper getragen.',
        ersteindruck: 'Stöhnt vor stärksten Kopfschmerzen, hält sich den Hinterkopf, lichtscheu.',
        opqrst: 'O: schlagartig vor 30 min beim Anheben eines Wasserkastens. Q: explosionsartig, „wie ein Schlag auf den Hinterkopf“. R: Hinterkopf, Nacken. S: NRS 10. T: so stark wie noch nie.',
        neuro: 'Nackensteifigkeit (Meningismus). Keine Halbseitensymptomatik. Das rechte Oberlid hängt leicht.',
        befast: 'BE-FAST: Gesicht symmetrisch, Arme ohne Absinken, Sprache verlangsamt. Augen: Doppelbilder.',
        pupillen: 'Rechte Pupille etwas weiter als links, Lichtreaktion träge.',
        gcs: 'Verlangsamt, das Licht ist ihr unangenehm.',
        sampler: 'S: Kopfschmerz, Übelkeit, Lichtscheu. A: keine. M: keine. P: Bluthochdruck, nicht behandelt. L: Brötchen. E: beim Heben. R: Raucherin.',
        kapno: 'etCO₂ {etco2} mmHg (Normokapnie).',
        ohl: 'Oberkörper 30°, Kopf in Neutralposition.',
        urapidil: { t: 'Urapidil 5 mg langsam i.v.', fx: { rrs: -22, rrd: -10 } },
        nitro: { t: 'Glyceroltrinitrat gegeben.', fx: { rrs: -30 }, err: 'Kein Nitrat zur RR-Senkung bei V.a. Hirnblutung. SAA: Urapidil bei RRsys > 220 mmHg.' },
        dimenhydrinat: 'Dimenhydrinat 62 mg langsam i.v.: Übelkeit lässt nach. Erbrechen steigert den Hirndruck.',
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2 } },
        o2: { t: 'Sauerstoff über Maske.', warn: 'SpO₂ 94–98 % wird ohne Sauerstoff erreicht.' },
        o2nasal: { t: 'Sauerstoff über Nasenbrille.', warn: 'SpO₂ 94–98 % wird ohne Sauerstoff erreicht.' }
      },
      events: [
        { t: 5, text: 'Frau S. erbricht im Schwall.' }
      ],
      score: [
        { l: 'Schmerzanamnese', any: ['opqrst'], pts: 2, why: 'Plötzlicher Vernichtungskopfschmerz = SAB bis zum Beweis des Gegenteils.' },
        { l: 'Meningismus / Neurologie', any: ['neuro', 'befast'], pts: 2, why: '' },
        { l: 'Pupillen, GCS', all: ['pupillen', 'gcs'], pts: 1, why: '' },
        { l: 'Blutzucker', any: ['bz'], pts: 1, why: '' },
        { l: 'Oberkörper 30°', any: ['ohl'], pts: 2, why: 'Kopf neutral, venösen Abfluss nicht behindern.' },
        { l: 'Urapidil bei RRsys > 220', any: ['urapidil'], pts: 2, why: 'BPR Schlaganfall: ab RRsys > 220 und / oder RRdia > 120 mmHg, Ziel 180–200 mmHg systolisch.' },
        { l: 'Nicht unter 180 mmHg gesenkt', keep: { k: 'rrs', min: 180 }, pts: 2, why: 'SAA Urapidil / BPR Schlaganfall: moderate Senkung, nicht unter RRsys 180 mmHg (Perfusionsdruck).' },
        { l: 'Antiemetikum', any: ['dimenhydrinat'], pts: 1, why: 'Erbrechen steigert den Hirndruck.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 6, why: '' }
      ],
      dx: { opts: ['Subarachnoidalblutung', 'Migräneattacke', 'Hypertensiver Notfall ohne Organschaden', 'Meningitis', 'Ischämischer Schlaganfall'], ok: 0, pts: 3 },
      target: 'neurochir', targetPts: 3,
      teach: [
        'SAB: perakute Blutung in den Subarachnoidalraum, meist durch ein rupturiertes Aneurysma (Circulus Willisi). 30-Tage-Sterblichkeit ca. 45 %.',
        'Leitsymptom: schlagartiger Vernichtungskopfschmerz, oft mit Meningismus, Übelkeit, Bewusstseinsstörung.',
        'RRsys > 220 / RRdia > 120 mmHg: Urapidil 5 mg titriert, Ziel 180–200 mmHg, nicht unter 180 mmHg (BPR Schlaganfall). Lehrbücher nennen teils 140–160 bzw. 160–180 mmHg – präklinisch gilt der BPR.',
        'Normokapnie (etCO₂ 35–40), 30° Oberkörper, Kopf neutral, Antiemetikum.',
        'Hunt & Hess I–V: von leichtem Kopfschmerz bis Koma mit Einklemmungszeichen.'
      ],
      bpr: {
        t: 'Intrakranielle Blutung / Subarachnoidalblutung', src: A, s: 'Block 5',
        def: 'ICB: Blutung ins Hirngewebe (ca. 15 % aller Schlaganfälle). SAB: arterielle Blutung in den liquorgefüllten Subarachnoidalraum (80–85 % rupturiertes Aneurysma).',
        patho: 'Das Hämatom erhöht den Hirndruck (Monro-Kellie), der Perfusionsdruck (CPP = MAP − ICP) fällt. Bei drohender Einklemmung: Cushing-Trias und ipsilaterale Mydriasis.',
        zeichen: ['Vernichtungskopfschmerz, Meningismus, Übelkeit / Erbrechen', 'Bewusstseinsstörung, Hirnnervenausfälle (z.B. N. III)', 'evtl. Hemiparese, Krampfanfall'],
        vorgehen: ['30° Oberkörper, Kopf neutral, keine starre HWS-Orthese', 'Normokapnie (etCO₂ 35–40 mmHg)', 'RRsys > 220 / RRdia > 120: Urapidil 5 mg langsam i.v., Ziel 180–200, nicht unter 180 (BPR Schlaganfall)', 'Morphin 2 mg titriert (bei GCS ≥ 14), Dimenhydrinat 62 mg', 'Notarzt, Klinik mit Neurochirurgie / 24/7-CT'],
        tabellen: [{ titel: 'Hunt & Hess', kopf: ['Grad', 'Klinik', 'GCS'], zeilen: [['I', 'leichter Kopfschmerz, minimaler Meningismus', '15'], ['II', 'starker Kopfschmerz, Nackensteife, Hirnnervenausfall', '13–14'], ['III', 'Somnolenz, Verwirrtheit, leichte Defizite', '13–14'], ['IV', 'Sopor, Hemiparese, vegetative Störungen', '7–12'], ['V', 'Koma, Streckkrämpfe, Einklemmung', '3–6']] }],
        cave: ['Blutdruck nicht unter RRsys 180 mmHg senken (BPR Schlaganfall, SAA Urapidil).', 'Keine Hypo- oder Hyperventilation.']
      }
    },
    // =====================================================================
    {
      id: 'co', title: 'Alle in der Wohnung haben Kopfschmerzen', cat: 'Toxikologie', level: 2,
      alarm: 'RTW 1/83-1: Altbauwohnung, weiblich, 52 Jahre, Kopfschmerz, Übelkeit, Schwindel.',
      scene: 'Die Tochter öffnet blass die Tür: „Mama geht es so schlecht, und mir ist auch übel.“ Frau T. sitzt verwirrt im Badezimmer neben der Gastherme.',
      start: { hf: 112, rrs: 128, rrd: 78, spo2: 99, af: 24, bz: 110, temp: 36.8, gcs: 14, nrs: 5 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      res: {
        lage: 'Altbau, Gastherme im Bad, alle Fenster geschlossen. Die Tochter klagt ebenfalls über Kopfschmerz.',
        gefahr: 'Sofortiger Rückzug: Frau T. und die Tochter werden zügig ins Freie gebracht, Feuerwehr nachgefordert, die Wohnung wird von der Feuerwehr belüftet und gemessen.',
        nachalarm: 'Ein zweiter RTW kommt für die Tochter.',
        ersteindruck: 'Verwirrt, Kopfschmerz und Übelkeit. Auch die Tochter ist blass, ihr ist übel.',
        spo2: 'SpO₂ 99 %. Achtung: Das Standard-Pulsoxymeter unterscheidet nicht zwischen O₂-Hb und CO-Hb!',
        o2: { t: 'Sauerstoff 15 l/min über Maske mit Reservoir (FiO₂ ≈ 1,0).', fx: { nrs: -2, hf: -8 } },
        o2nasal: { t: 'Sauerstoff über Nasenbrille.', warn: 'Bei CO-Vergiftung höchstmögliche FiO₂: Reservoirmaske 15 l/min, unabhängig von der SpO₂.' },
        haut: 'Rosig. Kein verlässliches Zeichen.',
        gcs: 'Verlangsamt.',
        neuro: 'Unsicherer Gang, keine Halbseitenzeichen.',
        ekg12: '12-Kanal-EKG: Sinustachykardie, diskrete ST-Senkungen V4–V6 (Ischämie durch Gewebehypoxie möglich).',
        sampler: 'S: Kopfschmerz, Übelkeit, Schwindel seit dem Morgen, besser an der frischen Luft. A: keine. M: keine. P: gesund. L: Frühstück. E: Therme macht seit Tagen Geräusche. R: –',
        bz: 'BZ 110 mg/dl.'
      },
      events: [
        { t: 0, text: 'Beim Betreten der Wohnung schlägt der CO-Warner an eurem Rucksack Alarm!' },
        { t: 1, unless: ['gefahr'], text: 'Dein Kollege wird schwindelig und muss sich setzen.', err: 'Eigenschutz: Bei CO-Alarm sofort Rückzug, Betroffene ins Freie, Feuerwehr nachfordern.' }
      ],
      score: [
        { l: 'Eigenschutz / Rückzug', any: ['gefahr'], pts: 4, by: 1, why: 'CO-Warner ist Pflicht. Kein Betreten ohne Freigabe.' },
        { l: 'Weitere Betroffene versorgt', any: ['nachalarm'], pts: 1, why: '' },
        { l: 'Sauerstoff 15 l/min Reservoir', any: ['o2'], pts: 3, by: 4, why: 'Unabhängig vom SpO₂-Wert. Halbwertszeit von CO-Hb unter 100 % O₂ ca. 60–80 min (statt ca. 320 min).' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 1, why: 'Myokardiale Ischämie durch Hypoxie.' },
        { l: 'Neurologie', any: ['gcs', 'neuro'], pts: 1, why: '' }
      ],
      dx: { opts: ['Kohlenmonoxid-Vergiftung', 'Migräne', 'Gastroenteritis', 'Hypertensiver Notfall', 'Hyperventilation'], ok: 0, pts: 3 },
      target: 'hbo', targetPts: 2,
      teach: [
        'CO bindet 200- bis 300-mal stärker an Hämoglobin als O₂ und verschiebt die Sauerstoffbindungskurve nach links.',
        'Pulsoxymetrie-Täuschung: 98–100 % SpO₂ trotz lebensbedrohlicher Gewebehypoxie.',
        'Therapie: 15 l/min O₂ über Reservoirmaske, unabhängig von der SpO₂. Druckkammer (HBO) bei CO-Hb > 25 % nach Rücksprache.',
        'Typisch: mehrere Betroffene, Kopfschmerz, Übelkeit, Schwindel, Verwirrtheit, Besserung an der frischen Luft.',
        'Eigenschutz: CO-Warner, Rückzug, Feuerwehr.'
      ],
      bpr: {
        t: 'Kohlenmonoxid- / Rauchgasvergiftung', src: AB, s: 'A Block 8 / B Block 4',
        patho: 'CO-Hb blockiert den Sauerstofftransport, die O₂-Abgabe im Gewebe ist vermindert. CO hemmt zusätzlich die mitochondriale Cytochrom-c-Oxidase (zelluläre Asphyxie, Laktatazidose). Rauchgas kann zusätzlich Blausäure enthalten.',
        zeichen: ['Kopfschmerz, Schwindel, Übelkeit, Verwirrtheit bis Bewusstlosigkeit', 'Tachykardie, Tachypnoe', 'falsch normale SpO₂ (98–100 %)'],
        vorgehen: ['Eigenschutz, CO-Warner, Rückzug, Feuerwehr', '100 % O₂ (15 l/min, Reservoir)', 'bei Larynxödem nach Brand: Adrenalin-Vernebelung', '12-Kanal-EKG, Neurologie', 'Notaufnahme, HBO-Zentrum nach Rücksprache'],
        tabellen: [{ titel: 'Toxidrome', kopf: ['Toxidrom', 'Pupillen', 'Leitsymptome', 'Maßnahmen'], zeilen: [['opioid', 'Miosis', 'Koma, Bradypnoe', 'Beatmung, Naloxon titriert'], ['Kohlenmonoxid', 'unauffällig', 'Kopfschmerz, falsch normale SpO₂', '15 l/min O₂ Reservoir, HBO'], ['cholinerg (Alkylphosphat)', 'Miosis', 'SLUDGE, Bronchorrhoe, Bradykardie', 'Eigenschutz, Atropin (NA)'], ['anticholinerg', 'Mydriasis', 'trockene rote Haut, Delir, Harnverhalt', 'symptomatisch, 12-Kanal-EKG']] }],
        cave: ['Normale SpO₂ schließt CO nicht aus.', 'Kein Betreten ohne Freigabe.']
      }
    },
    // =====================================================================
    {
      id: 'alkylphosphat', title: 'Der Landwirt schwitzt und sabbert', cat: 'Toxikologie', level: 3,
      alarm: 'RTW 1/83-1 + NEF: Bauernhof, männlich, 66 Jahre, Atemnot, Erbrechen, Durchfall.',
      scene: 'Herr H. liegt vor dem Geräteschuppen. Er ist schweißnass, Speichel läuft aus dem Mund, die Atmung brodelt. Es riecht stechend nach Chemie, seine Hose ist durchnässt.',
      start: { hf: 42, rrs: 92, rrd: 54, spo2: 86, af: 28, bz: 130, temp: 37.0, gcs: 13, nrs: 4 },
      evm: [3, 4, 6],   // GCS 13 = E3 V4 M6 (Fahrplan 28)
      rhythm: 'brady', ekg12: 'normal',
      drift: [{ k: 'spo2', d: -0.4, lim: -8, until: ['absaugen'] }],
      res: {
        lage: 'Im Schuppen ein umgekippter Kanister mit altem Pflanzenschutzmittel. Chemischer Geruch.',
        gefahr: 'Doppelte Handschuhe, Schutzbrille, Patient vom Schuppen weggebracht. Feuerwehr (Gefahrgut) nachgefordert.',
        dekon: 'Kontaminierte Kleidung entfernt und luftdicht verpackt, Haut mit viel Wasser gespült (Kontaktgift).',
        asservieren: 'Kanister fotografiert. Etikett: Parathion (E 605).',
        giftnotruf: 'Giftnotruf: Alkylphosphat-Vergiftung. Atropin hochdosiert durch den Notarzt (2–5 mg i.v. alle 5–10 min, bis die Bronchialsekretion sistiert), Obidoxim in der Klinik.',
        ersteindruck: 'Schweißnass, Speichel läuft aus dem Mund, brodelnde Atmung, stechender Chemiegeruch.',
        atemweg: 'Massiver Speichelfluss, brodelnde Atmung.',
        absaugen: { t: 'Reichlich Speichel und Sekret abgesaugt.', fx: { spo2: 4 } },
        auskult: 'Grobblasige feuchte Rasselgeräusche und Giemen beidseits (Bronchorrhoe, Bronchospasmus).',
        pupillen: 'Stecknadelkopfgroße Pupillen beidseits.',
        haut: 'Schweißnass, Muskelzuckungen an den Armen.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 6 } },
        atropin: { t: 'Atropin 0,5 mg i.v.: Herzfrequenz steigt etwas, die Sekretion bleibt.', fx: { hf: 8 } },
        salbu: { t: 'Salbutamol vernebelt.', warn: 'Hauptproblem ist die Bronchorrhoe. Antidot ist Atropin in hoher Dosis (Notarzt).' },
        naloxon: { t: 'Naloxon gegeben, keine Wirkung.', err: 'Die Miosis kommt hier vom Acetylcholin-Überschuss, nicht von Opioiden.' },
        beutel: { t: 'Assistierte Beatmung nach Absaugen.', fx: { spo2: 3 } },
        sampler: 'Ehefrau: S: Übelkeit, Erbrechen, Durchfall, hat eingenässt. A: keine. M: Ramipril. P: Hypertonie. L: Mittag. E: wollte den alten Kanister umfüllen. R: –'
      },
      events: [
        { t: 3, text: 'Herr H. erbricht und nässt ein.' }
      ],
      score: [
        { l: 'Eigenschutz', any: ['gefahr'], pts: 3, by: 1, why: 'Kontaktgift: Schutzausrüstung, Abstand, Feuerwehr.' },
        { l: 'Dekontamination', any: ['dekon'], pts: 2, by: 5, why: 'Kleidung entfernen, Haut spülen.' },
        { l: 'Absaugen', any: ['absaugen'], pts: 2, why: 'Bronchorrhoe, Hypersalivation.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 2, why: '' },
        { l: 'Atropin', any: ['atropin'], pts: 1, why: 'NotSan: 0,5 mg bei Bradykardie. Hochdosis (2–5 mg) durch den Notarzt.' },
        { l: 'Substanz identifiziert', any: ['asservieren', 'giftnotruf'], pts: 1, why: '' },
        { l: 'Kein Naloxon', none: ['naloxon'], pts: 1, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 3, by: 3, why: '' }
      ],
      dx: { opts: ['Alkylphosphat-Vergiftung (cholinerge Krise)', 'Opioid-Intoxikation', 'Kardiales Lungenödem', 'Anaphylaxie', 'Hitzschlag'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Alkylphosphate (Pflanzenschutzmittel, E 605, Nervenkampfstoffe) hemmen irreversibel die Acetylcholinesterase.',
        'SLUDGE: Salivation, Lakrimation, Urination, Defäkation, GI-Krämpfe, Emesis. Dazu Bronchorrhoe, Bronchospasmus, Bradykardie, Miosis.',
        'Eigenschutz: Kontaktgift. Kleidung entfernen, Haut spülen, Feuerwehr.',
        'Atropin 2–5 mg i.v. alle 5–10 min durch den Notarzt, bis die Lunge „trocken“ ist.'
      ],
      bpr: {
        t: 'Alkylphosphat-Vergiftung (cholinerges Toxidrom)', src: A, s: 'Block 8',
        patho: 'Irreversible Hemmung der Acetylcholinesterase durch Phosphorylierung. Der Acetylcholin-Überschuss führt zur cholinergen Krise mit Hypersekretion, Bronchospasmus und Bradykardie.',
        zeichen: ['SLUDGE-Syndrom, Bronchorrhoe', 'Miosis, Bradykardie, Hypotonie', 'Muskelfaszikulationen, später Lähmung'],
        vorgehen: ['Eigenschutz, Dekontamination', 'Absaugen, Sauerstoff, ggf. Beatmung', 'Atropin hochdosiert repetitiv (Notarzt)', 'Giftnotruf, Substanz sichern'],
        cave: ['Kein Kontakt ohne Schutzausrüstung.', 'Miosis ≠ Opioid: kein Naloxon.']
      }
    },
    // =====================================================================
    {
      id: 'epiglottitis', title: 'Kloßige Stimme, der Speichel läuft', cat: 'Pädiatrie', level: 3,
      alarm: 'RTW 1/83-1: Wohnung, Kind, 4 Jahre, hohes Fieber, Atemnot.',
      scene: 'Mia sitzt auf dem Schoß ihrer Mutter, nach vorn gebeugt, den Mund offen, das Kinn vorgestreckt. Speichel läuft ihr aus dem Mund. Sie ist auffallend still und atmet mit einem leisen Ziehen ein.',
      start: { hf: 152, rrs: 98, rrd: 60, spo2: 93, af: 34, bz: 105, temp: 39.8, gcs: 15, nrs: 6 },
      normal: KID,
      rhythm: 'tachy', ekg12: 'normal',
      res: {
        ersteindruck: 'PBD: Appearance auffällig (ängstlich, still), Breathing auffällig (Stridor, Tripod-Haltung, Speichelfluss), Circulation rosig.',
        atemweg: 'Nur von außen beurteilt: Mund offen, Speichelfluss, kloßige Sprache, inspiratorischer Stridor. Kein Husten.',
        spatel: { t: 'Du drückst die Zunge mit dem Spatel herunter. Mia würgt, der Stridor wird schlagartig lauter.', fx: { spo2: -10, hf: 20 }, err: 'Bei V.a. Epiglottitis absolutes Inspektionsverbot mit Spatel: reflektorischer Laryngospasmus, totale Verlegung.' },
        o2: { t: 'Die Mutter hält die Sauerstoffmaske vor Mias Gesicht (O₂-Vorlage), Mia bleibt auf ihrem Schoß.', fx: { spo2: 5 } },
        beruhigen: { t: 'Ruhig, kein Druck, Mia bleibt bei der Mutter.', fx: { hf: -6, af: -2 } },
        iv: { t: 'Venenpunktion: Mia schreit, der Stridor nimmt zu.', fx: { spo2: -4 }, warn: 'Keine unnötigen Manipulationen: Aufregung kann die Verlegung verschlimmern.' },
        schocklage: { t: 'Mia wird hingelegt und gerät in Panik.', fx: { spo2: -6 }, err: 'Kind nicht hinlegen: sitzende Position belassen.' },
        seitenlage: { t: 'Mia wird hingelegt und gerät in Panik.', fx: { spo2: -6 }, err: 'Kind nicht hinlegen: sitzende Position belassen.' },
        adre_neb: { t: 'Adrenalin wird vernebelt, kaum Wirkung.', warn: 'Adrenalin-Vernebelung ist Standard beim Pseudokrupp. Bei Epiglottitis: Notarzt, O₂-Vorlage, schonender Transport.' },
        prednison_rek: { t: 'Zäpfchen gegeben, Mia wehrt sich.', warn: 'Keine unnötigen Manipulationen bei Epiglottitis.' },
        frischluft: { t: 'Fenster geöffnet.', warn: 'Kühle feuchte Luft hilft beim Pseudokrupp, nicht bei Epiglottitis.' },
        temp: 'Temperatur 39,8 °C (Ohr).',
        sampler: 'Mutter: seit 4 h hohes Fieber, will nicht schlucken, kein Husten. Keine Allergien. Impfungen unvollständig (keine HiB-Impfung).',
        puls: 'Puls schnell, regelmäßig, {hf}/min.'
      },
      score: [
        { l: 'PBD-Ersteindruck', any: ['ersteindruck'], pts: 1, why: '' },
        { l: 'Kind beruhigt, bei der Mutter', any: ['beruhigen'], pts: 2, why: 'Aufregung verschlimmert die Verlegung.' },
        { l: 'Sauerstoff-Vorlage', any: ['o2'], pts: 2, why: '' },
        { l: 'Kein Spatel', none: ['spatel'], pts: 3, why: 'Absolutes Inspektionsverbot.' },
        { l: 'Nicht hingelegt', none: ['schocklage', 'seitenlage'], pts: 1, why: '' },
        { l: 'Fieber gemessen', any: ['temp'], pts: 1, why: '' },
        { l: 'Notarzt sofort', any: ['na'], pts: 4, by: 2, why: 'Drohende Totalverlegung.' }
      ],
      dx: { opts: ['Akute Epiglottitis', 'Pseudokrupp (Laryngotracheitis)', 'Fremdkörperaspiration', 'Anaphylaxie', 'Tonsillitis'], ok: 0, pts: 3 },
      target: 'kinder', targetPts: 3,
      teach: [
        'Epiglottitis: bakteriell (Haemophilus influenzae B), meist 2–6 Jahre, perakut, hohes Fieber > 39 °C.',
        'Kein Husten, kloßige Sprache, Speichelfluss, Tripod-Haltung (vorgebeugt, Mund offen).',
        'Absolutes Inspektionsverbot mit dem Spatel, Kind nicht hinlegen, keine unnötigen Manipulationen.',
        'Notarzt sofort, O₂-Vorlage, maximal schonender Transport in Begleitung der Eltern.',
        'Pseudokrupp dagegen: viral, bellender Husten, Heiserkeit, mäßiges Fieber, nachts.'
      ],
      bpr: {
        t: 'Akute Epiglottitis', src: AB, s: 'B Block 3 / B Block 6',
        patho: 'Bakterielle Phlegmone des Kehldeckels. Beim Kind liegt die engste Stelle subglottisch; nach Hagen-Poiseuille (R ~ 1/r⁴) steigert schon 1 mm Schwellung den Widerstand um das 16-Fache.',
        zeichen: ['hohes Fieber, perakuter Beginn', 'inspiratorischer Stridor, kein Husten, kloßige Sprache', 'Speichelfluss, Schluckschmerz, Tripod-Haltung'],
        vorgehen: ['Kind in sitzender Position bei den Eltern lassen', 'Sauerstoff-Vorlage, Ruhe', 'Notarzt sofort', 'schonender Transport in die Kinderklinik mit Voranmeldung'],
        tabellen: [{ titel: 'Pseudokrupp oder Epiglottitis?', kopf: ['Merkmal', 'Pseudokrupp', 'Epiglottitis'], zeilen: [['Ursache, Alter', 'viral, 6 Mon. – 3 (5) J.', 'bakteriell (HiB), 2–6 J.'], ['Beginn, Fieber', 'nachts, < 38,5 °C', 'perakut, > 39 °C'], ['Leitsymptom', 'bellender Husten, Heiserkeit', 'kein Husten, kloßige Sprache, Speichelfluss'], ['Haltung', 'liegend / sitzend auf dem Arm', 'Tripod, vorgebeugt, Mund offen'], ['Therapie', 'kühle Luft, Adrenalin 4 mg vernebelt, Prednison 100 mg rektal', 'Notarzt, O₂-Vorlage, kein Spatel']] }],
        cave: ['Kein Spatel, keine Rachenspiegelung.', 'Kind nicht hinlegen, nicht von den Eltern trennen.']
      }
    },
    // =====================================================================
    {
      id: 'eklampsie', title: 'Krampf in der 34. Schwangerschaftswoche', cat: 'Geburtshilfe', level: 3,
      kits: ['schwanger'],
      alarm: 'RTW 1/83-1 + NEF: Wohnung, weiblich, 29 Jahre, schwanger, krampft.',
      scene: 'Frau R. liegt auf dem Wohnzimmerboden und krampft am ganzen Körper. Die Lippen sind bläulich. Der Ehemann: „Sie hatte seit gestern Kopfschmerzen und sah Flimmern.“',
      start: { hf: 104, rrs: 178, rrd: 116, spo2: 88, af: 22, bz: 98, temp: 36.9, gcs: 6, nrs: 0 },
      evm: [1, 1, 4],   // GCS 6 = E1 V1 M4 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [{ k: 'spo2', d: -0.4, lim: -8, until: ['midazolam'] }],
      ziel: { rrs: [140, 170] },
      res: {
        lage: 'Wohnung, keine Gefahr. Mutterpass liegt auf dem Tisch.',
        ersteindruck: 'Krampft am ganzen Körper, keine Reaktion auf Ansprache, Lippen bläulich, Schwangerschaftsbauch.',
        midazolam: { t: 'Midazolam 10 mg nasal: Der Krampf hört nach 2 Minuten auf.', fx: { spo2: 4, hf: -6, gcs: 3 } },
        linksseite: 'Linksseitenlage, Polster unter der rechten Hüfte.',
        seitenlage: 'Stabile Seitenlage nach links.',
        esmarch: { t: 'Atemweg mit Esmarch-Handgriff frei.', fx: { spo2: 2 } },
        absaugen: { t: 'Speichel und etwas Blut abgesaugt (Zungenbiss).', fx: { spo2: 2 } },
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 7 } },
        geb_anam: 'Mutterpass: 34. SSW, Erstgebärende. Zuletzt RR 150/95 mmHg, Eiweiß im Urin ++, Ödeme.',
        bodycheck: 'Ausgeprägte Ödeme an Beinen und Händen, Gesicht gedunsen. Lateraler Zungenbiss.',
        urapidil: { t: 'Urapidil 5 mg langsam i.v.', fx: { rrs: -14, rrd: -8 }, err: 'SAA Urapidil: Schwangerschaft ist eine Kontraindikation. Die vorsichtige RR-Senkung bei Präeklampsie (Ziel RRsys 150–160 mmHg) übernimmt der Notarzt.' },
        beruhigen: { t: 'Reizabschirmung: Licht gedimmt, Ruhe im Raum.', fx: { rrs: -4 } },
        sampler: 'Ehemann: S: Kopfschmerz, Augenflimmern, Schmerz im rechten Oberbauch seit gestern. A: keine. M: Eisen, Folsäure. P: bisher gesund. E: plötzlich umgefallen und gekrampft.',
        gcs: 'Krampft generalisiert.',
        schocklage: { t: 'Rückenlage, Beine hoch.', fx: { rrs: -10 }, err: 'Schwangere ab der 20. SSW nie flach auf den Rücken: Vena-cava-Kompression. Linksseitenlage!' }
      },
      events: [
        { t: 4, unless: ['midazolam'], text: 'Der Krampf hält an, inzwischen länger als 5 Minuten.', err: 'Status: Krampf sofort mit ausreichend hoher Midazolam-Dosis durchbrechen.' },
        { after: 'midazolam', d: 3, text: 'Frau R. ist schläfrig, atmet ruhig und regelmäßig.' }
      ],
      score: [
        { l: 'Krampf durchbrochen (Midazolam)', any: ['midazolam'], pts: 4, by: 4, why: '10 mg i.n. / i.m. oder 5 mg i.v. laut Kompendium; Magnesium durch den Notarzt.' },
        { l: 'Linksseitenlage', any: ['linksseite', 'seitenlage'], pts: 3, why: 'Vena-cava-Kompression vermeiden.' },
        { l: 'Atemweg / Sauerstoff', any: ['o2'], pts: 2, why: '' },
        { l: 'Blutzucker', any: ['bz'], pts: 1, why: 'Hypoglykämie als Krampfursache ausschließen.' },
        { l: 'Mutterpass', any: ['geb_anam'], pts: 1, why: '' },
        { l: 'Kein Urapidil durch NotSan', none: ['urapidil'], pts: 1, why: 'SAA Urapidil: Schwangerschaft ist eine Kontraindikation. RR-Senkung (Ziel 150–160 mmHg) durch den Notarzt.' },
        { l: 'Nicht zu tief gesenkt', keep: { k: 'rrs', min: 140 }, pts: 1, why: 'Plazentadurchblutung ist rein druckpassiv.' },
        { l: 'Keine Rückenlage', none: ['schocklage'], pts: 1, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 3, by: 3, why: '' }
      ],
      dx: { opts: ['Eklampsie bei Präeklampsie', 'Epilepsie', 'Hypoglykämie', 'Vena-cava-Kompressionssyndrom', 'Hirnblutung'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 3,
      teach: [
        'Präeklampsie: Schwangerschaftshypertonie (≥ 140/90) mit Proteinurie und Ödemen. Warnzeichen: Kopfschmerz, Augenflimmern, Oberbauchschmerz rechts (HELLP).',
        'Eklampsie: tonisch-klonische Krampfanfälle in der Schwangerschaft.',
        'Therapie: Atemweg, O₂, Midazolam, Linksseitenlage, Reizabschirmung. Magnesium durch den Notarzt.',
        'RR > 160–180 / 110: vorsichtige Senkung auf RRsys 150–160 mmHg (Plazenta ist druckpassiv). Das Kompendium nennt Urapidil; nach SAA ist die Schwangerschaft eine Kontraindikation → Notarzt.',
        'HELLP: Hämolyse, erhöhte Leberwerte, Thrombozytopenie.'
      ],
      bpr: {
        t: 'Präeklampsie / Eklampsie', src: AB, s: 'A Block 7 / B Block 6',
        patho: 'Gestörte Plazentaentwicklung → endotheliale Dysfunktion, Vasospasmus, kapilläres Leck. Zerebrale Vasokonstriktion bzw. Überperfusionsödem senkt die Krampfschwelle.',
        zeichen: ['RR ≥ 160/110 mmHg, Proteinurie, Ödeme', 'Kopfschmerz, Augenflimmern (Skotome), Oberbauchschmerz rechts', 'Eklampsie: generalisierter Krampf, Apnoe, Zyanose, Zungenbiss'],
        vorgehen: ['Atemweg sichern, Sauerstoff', 'Midazolam (10 mg i.n. / i.m. oder 5 mg i.v.)', 'Linksseitenlage, Reizabschirmung', 'RR > 160–180/110: vorsichtige Senkung auf 150–160 mmHg durch den Notarzt (SAA Urapidil: Schwangerschaft = Kontraindikation)', 'Notarzt (Magnesium), Klinik mit Geburtshilfe / Perinatalzentrum'],
        tabellen: [{ titel: 'Vena-cava-Syndrom, Präeklampsie, Eklampsie', kopf: ['Merkmal', 'Vena-cava-Syndrom', 'Präeklampsie', 'Eklampsie'], zeilen: [['Blutdruck', 'erniedrigt', '≥ 160/110', 'hypertensiv'], ['Leitsymptome', 'Schwindel, Kollaps in Rückenlage', 'Kopfschmerz, Skotome, Ödeme, Oberbauchschmerz', 'tonisch-klonischer Krampf'], ['Sofortmaßnahme', 'Linksseitenlage', 'Reizabschirmung, Linksseitenlage, O₂, vorsichtige RR-Senkung', 'Atemweg, Midazolam, Magnesium (NA)']] }],
        cave: ['Nicht flach auf den Rücken.', 'RR nicht zu stark senken.']
      }
    },
    // =====================================================================
    {
      id: 'venacava', title: 'Schwarz vor Augen auf dem Sofa', cat: 'Geburtshilfe', level: 1,
      kits: ['schwanger'],
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 31 Jahre, schwanger, kollabiert.',
      scene: 'Frau N. liegt flach auf dem Rücken auf dem Sofa, der Bauch ist hochschwanger. Sie ist blass und schwitzt: „Mir ist so schwindelig, alles dreht sich.“',
      start: { hf: 122, rrs: 82, rrd: 48, spo2: 97, af: 20, bz: 96, temp: 36.8, gcs: 15, nrs: 0 },
      rhythm: 'tachy', ekg12: 'normal',
      res: {
        lage: 'Wohnzimmer, keine Gefahr. Sie hat sich zum Ausruhen flach hingelegt.',
        ersteindruck: 'Wach, blass, schwitzt, klagt über Schwindel, liegt hochschwanger flach auf dem Rücken.',
        linksseite: { t: 'Linksseitenlage (Polster unter die rechte Hüfte). Nach 1–2 Minuten wird Frau N. wieder rosig, der Schwindel ist weg.', fx: { rrs: 34, rrd: 24, hf: -36 } },
        seitenlage: { t: 'Frau N. liegt auf der linken Seite: Es geht ihr sofort besser.', fx: { rrs: 34, rrd: 24, hf: -36 } },
        schocklage: { t: 'Beine hoch in Rückenlage: kaum Besserung.', fx: { rrs: 3 }, warn: 'Schwangere ab der 20. SSW nie flach auf den Rücken lagern: Linksseitenlage!' },
        geb_anam: 'Mutterpass: 36. SSW, unauffälliger Verlauf, RR zuletzt 115/70 mmHg.',
        sampler: 'S: Schwindel, Übelkeit, Schwitzen. A: keine. M: Eisen. P: gesund. L: Mittag. E: hat sich vor 10 min flach hingelegt. R: –. Kindsbewegungen spürt sie.',
        haut: 'Blass, feucht. Keine Ödeme.',
        vel: { t: 'VEL läuft.', fx: { rrs: 4 } },
        bz: 'BZ 96 mg/dl.'
      },
      score: [
        { l: 'Linksseitenlage', any: ['linksseite', 'seitenlage'], pts: 5, by: 3, why: 'Kausaltherapie: Entlastung der V. cava inferior.' },
        { l: 'Mutterpass', any: ['geb_anam'], pts: 2, why: 'Schwangerschaftswoche, Blutdruckverlauf.' },
        { l: 'Blutdruck', any: ['rr'], pts: 1, why: '' },
        { l: 'Blutzucker', any: ['bz'], pts: 1, why: '' },
        { l: 'Keine Rückenlage mit Beinen hoch', none: ['schocklage'], pts: 1, why: '' }
      ],
      dx: { opts: ['Vena-cava-Kompressionssyndrom', 'Präeklampsie', 'Lungenarterienembolie', 'Vorzeitige Plazentalösung', 'Hypoglykämie'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 2,
      teach: [
        'Ab der 20.–24. SSW drückt der Uterus in Rückenlage die V. cava inferior ab: Vorlast und HZV fallen um 30–50 %.',
        'Das Kind wird schon vor der Mutter gefährdet: Die Plazentadurchblutung ist rein druckpassiv (fetale Bradykardie).',
        'Sofortige Linksseitenlage 15–30° oder manuelle Uterusverschiebung nach links. Erholung binnen 1–2 Minuten.',
        'Auch unter Reanimation: Uterus manuell nach links verlagern.'
      ],
      bpr: {
        t: 'Vena-cava-Kompressionssyndrom', src: AB, s: 'A Block 7 / B Block 6',
        patho: 'Der gravide Uterus komprimiert in Rückenlage die V. cava inferior vor der Wirbelsäule. Der venöse Rückstrom sinkt, HZV und Blutdruck brechen ein. Uteroplazentare Gefäße haben keine Autoregulation.',
        zeichen: ['Schwindel, Blässe, Kollaps nur in Rückenlage', 'Hypotonie, Tachykardie', 'fetale Bradykardie (< 100/min)'],
        vorgehen: ['sofortige Linksseitenlage (15–30°) oder Uterus manuell nach links', 'O₂ bei Bedarf, ggf. 500 ml VEL', 'Klinik mit Geburtshilfe zur Kontrolle (CTG)'],
        cave: ['Schwangere ab der 20. SSW nie flach auf den Rücken lagern.']
      }
    },
    // =====================================================================
    {
      id: 'atonie', title: 'Die Hausgeburt ging gut – aber es blutet', cat: 'Geburtshilfe', level: 3,
      kits: ['geburt'],
      alarm: 'RTW 1/83-1 + NEF: Wohnung, weiblich, 34 Jahre, starke Blutung nach Hausgeburt.',
      scene: 'Frau P. liegt im Schlafzimmer, das Neugeborene liegt warm eingepackt neben ihr. Die Unterlagen sind blutdurchtränkt. Die Hebamme ist noch nicht da. Frau P. ist blass und zittrig.',
      start: { hf: 128, rrs: 86, rrd: 50, spo2: 95, af: 24, bz: 110, temp: 36.4, gcs: 15, nrs: 3 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'rrs', d: -1.5, lim: -20, until: ['fundusmassage'] },
        { k: 'hf', d: 1.5, lim: 18, until: ['fundusmassage'] }
      ],
      res: {
        apgar: 'APGAR 9 nach 5 min: Das Kind ist rosig und schreit kräftig.',
        lage: 'Kind vor 20 min geboren, Plazenta vor 5 min vollständig geboren (in einer Schüssel). Keine Gefahr.',
        ersteindruck: 'Wach, blass und zittrig, Unterlagen blutdurchtränkt.',
        fundus: 'Uterus weich und teigig, Fundus über dem Nabel, kaum abgrenzbar. Bei Druck schwallartige Blutung.',
        fundusmassage: { t: 'Kräftige Massage des Uterus von außen, Credé-Handgriff: Der Uterus wird fest, die Blutung lässt nach.', fx: { rrs: 10, hf: -8 } },
        anlegen: { t: 'Kind an die Brust angelegt (Oxytocin-Ausschüttung).', fx: { rrs: 3 } },
        blase: { t: 'Blase entleert (volle Blase behindert die Kontraktion).', fx: { rrs: 2 } },
        geb_unters: 'Damm intakt, keine sichtbare Rissverletzung. Die Blutung kommt aus dem Uterus.',
        geb_anam: 'Mutterpass: 3. Kind, 39. SSW, zügige Geburt.',
        nb_versorg: 'Neugeborenes rosig, schreit kräftig, warm eingepackt. APGAR 9.',
        geb_vorb: 'Die Geburt ist bereits erfolgt.',
        dammschutz: 'Das Kind ist bereits geboren.',
        abnabeln: 'Das Kind ist bereits abgenabelt.',
        vel: { t: 'VEL läuft zügig.', fx: { rrs: 6, hf: -3 } },
        txa: { t: 'Tranexamsäure gegeben.', warn: 'SAA Tranexamsäure: Indikation nur Trauma im hämorrhagischen Schock. Die postpartale Gabe (1 g) beschreibt das Kompendium – nach SAA durch den Notarzt.' },
        schocklage: { t: 'Flach, Beine hoch.', fx: { rrs: 5 } },
        waerme: 'Decken, Raum geheizt.',
        sampler: 'S: Schwindel, Frieren. A: keine. M: Eisen. P: zwei Geburten ohne Komplikationen. E: Blutung seit der Plazentageburt.'
      },
      events: [
        { t: 4, unless: ['fundusmassage'], text: 'Die Blutung wird stärker, die Unterlagen sind durchgeblutet (über 1 Liter).' }
      ],
      score: [
        { l: 'Uterus getastet', any: ['fundus'], pts: 2, by: 3, why: 'Weicher Uterus = Atonie.' },
        { l: 'Uterusmassage / Credé', any: ['fundusmassage'], pts: 4, by: 5, why: '' },
        { l: 'Kind angelegt', any: ['anlegen'], pts: 1, why: 'Oxytocin-Freisetzung.' },
        { l: 'Blase entleert', any: ['blase'], pts: 1, why: '' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], pts: 2, why: '2 großlumige Zugänge, balancierte VEL.' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 1, why: '' },
        { l: 'Kein Zug, keine vaginale Untersuchung', none: ['plazenta_zug', 'vaginal'], pts: 2, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 3, by: 3, why: 'Oxytocin 3–5 I.E. i.v. durch den Notarzt.' }
      ],
      dx: { opts: ['Postpartale Blutung durch Uterusatonie', 'Placenta praevia', 'Dammriss', 'Vorzeitige Plazentalösung', 'Gerinnungsstörung'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 3,
      teach: [
        'Uterusatonie: Nach der Plazentalösung kontrahiert der Uterus nicht, > 1.000 ml Blutverlust in Minuten möglich.',
        'Stufen: Kind anlegen, Blase entleeren, kräftige Uterusmassage, Credé-Handgriff (Kompression gegen die Symphyse). Ultima Ratio: Hamilton-Handgriff.',
        'Zwei großlumige Zugänge, VEL, Wärme. Oxytocin 3–5 I.E. i.v. durch den Notarzt.',
        'Nie an der Nabelschnur ziehen (Plazentaabriss, Uterusinversion).',
        'Tranexamsäure 1 g postpartal nennt das Kompendium; nach SAA ist TXA für NotSan nur beim Trauma freigegeben.'
      ],
      bpr: {
        t: 'Uterusatonie (postpartale Blutung)', src: AB, s: 'A Block 7 / B Block 6',
        patho: 'Fehlende Kontraktion des Myometriums nach der Plazentalösung: Das Blut strömt ungehindert aus den offenen Haftstellengefäßen.',
        zeichen: ['Uterus schlaff, teigig, kaum tastbar', 'massive vaginale Blutung nach Geburt des Kindes / der Plazenta', 'Schockzeichen der Mutter'],
        vorgehen: ['Kind anlegen, Blase entleeren', 'Uterusmassage, Credé-Handgriff, ggf. Hamilton-Handgriff', '2 großlumige Zugänge, VEL, Wärme', 'Notarzt: Oxytocin 3–5 I.E. i.v., ggf. TXA', 'Klinik mit Geburtshilfe'],
        tabellen: [{ titel: 'Blutungen in der Schwangerschaft', kopf: ['Krankheitsbild', 'Schmerz', 'Uterus / Blutung', 'Maßnahmen'], zeilen: [['Placenta praevia', 'schmerzlos', 'weich; hellrot, reichlich', 'keine vaginale Untersuchung, Linksseitenlage, VEL'], ['vorzeitige Plazentalösung', 'zerreißender Dauerschmerz', 'bretthart; dunkel, oft wenig nach außen', 'Schocktherapie, Linksseitenlage, Notsectio'], ['Uterusatonie', 'gering', 'schlaff, teigig; massiv', 'Massage, Credé, anlegen, Oxytocin (NA)'], ['rupturierte EUG', 'einseitiger Unterbauchschmerz', 'Abwehrspannung; wenig außen, viel innen', 'permissive Hypotonie, Notlaparotomie']] }],
        cave: ['Nie an der Nabelschnur ziehen.', 'Keine vaginale Untersuchung.']
      }
    },
    // =====================================================================
    {
      id: 'praevia', title: 'Blutung in der 32. Woche – ohne Schmerzen', cat: 'Geburtshilfe', level: 2,
      kits: ['schwanger'],
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 33 Jahre, schwanger, vaginale Blutung.',
      scene: 'Frau E. steht im Badezimmer, auf dem Boden hellrote Blutstropfen. Sie ist blass und ängstlich: „Es tut gar nicht weh, aber es hört nicht auf.“',
      start: { hf: 112, rrs: 98, rrd: 60, spo2: 97, af: 20, bz: 102, temp: 36.8, gcs: 15, nrs: 1 },
      rhythm: 'tachy', ekg12: 'normal',
      res: {
        ersteindruck: 'Wach, blass und ängstlich, hellrotes Blut auf dem Boden, sichtbar schwanger.',
        bodycheck: 'Bauch weich, nicht druckschmerzhaft, keine Wehen. Vorlage stark mit hellrotem Blut durchtränkt.',
        geb_anam: 'Mutterpass: 32. SSW, Vermerk „Placenta praevia – Kontrolle“.',
        linksseite: { t: 'Linksseitenlage.', fx: { rrs: 6, hf: -6 } },
        seitenlage: { t: 'Lagerung auf der linken Seite.', fx: { rrs: 6, hf: -6 } },
        schocklage: { t: 'Rückenlage, Beine hoch.', fx: { rrs: -2 }, warn: 'Ab der 20. SSW Linksseitenlage statt Rückenlage.' },
        vel: { t: 'VEL läuft.', fx: { rrs: 6, hf: -4 } },
        txa: { t: 'Tranexamsäure gegeben.', err: 'SAA Tranexamsäure: Schwangerschaft ist eine Kontraindikation.' },
        beruhigen: 'Du erklärst ruhig, was ihr macht. Frau E. ist etwas gefasster.',
        sampler: 'S: Blutung ohne Schmerz. A: keine. M: Eisen. P: ein Kaiserschnitt vor 3 Jahren. L: Mittag. E: plötzlich beim Aufstehen. R: –. Kindsbewegungen vorhanden.'
      },
      score: [
        { l: 'Mutterpass', any: ['geb_anam'], pts: 2, why: 'Hinweis auf Placenta praevia.' },
        { l: 'Keine vaginale Untersuchung', none: ['vaginal'], pts: 3, why: 'Gefahr der massiven Blutung aus der Plazenta.' },
        { l: 'Bauch getastet (IAPPF: Palpation)', any: ['ab_pa', 'bodycheck'], pts: 1, why: 'Weicher, schmerzloser Uterus + hellrote Blutung = Placenta praevia; harter, schmerzhafter Uterus + dunkle Blutung = vorzeitige Plazentalösung.' },
        { l: 'Linksseitenlage', any: ['linksseite', 'seitenlage'], pts: 3, why: '' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], pts: 2, why: '' },
        { l: 'Keine Tranexamsäure', none: ['txa'], pts: 1, why: 'Schwangerschaft = Kontraindikation (SAA).' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, why: '' }
      ],
      dx: { opts: ['Placenta praevia', 'Vorzeitige Plazentalösung', 'Uterusruptur', 'Vena-cava-Kompressionssyndrom', 'Beginnende Geburt'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 3,
      teach: [
        'Placenta praevia: Plazenta liegt vor dem Muttermund. Schmerzlose, hellrote, oft schwallartige Blutung, Uterus weich.',
        'Vorzeitige Plazentalösung: zerreißender Dauerschmerz, brettharter Uterus, dunkles Blut, oft wenig nach außen.',
        'Strenges vaginales Tastverbot!',
        'Linksseitenlage, großlumiger Zugang, VEL, Eiltransport mit Voranmeldung (Sectio).'
      ],
      bpr: {
        t: 'Placenta praevia', src: AB, s: 'A Block 7 / B Block 6',
        def: 'Fehllage der Plazenta vor dem inneren Muttermund. Blutungen meist im letzten Trimenon.',
        zeichen: ['schmerzlose, hellrote Blutung', 'Uterus weich, nicht druckschmerzhaft', 'Schockzeichen je nach Blutverlust'],
        vorgehen: ['keine vaginale Untersuchung', 'Linksseitenlage, großlumiger Zugang, VEL', 'Eiltransport, Voranmeldung Perinatalzentrum / Sectio'],
        cave: ['Keine vaginale Tastuntersuchung.', 'Keine Tranexamsäure durch NotSan in der Schwangerschaft.']
      }
    },
    // =====================================================================
    {
      id: 'eug', title: 'Unterbauchschmerz und Schulterschmerz', cat: 'Gynäkologie', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 27 Jahre, starke Unterbauchschmerzen, kurz bewusstlos.',
      scene: 'Frau A. liegt zusammengekrümmt auf dem Badezimmerboden. Sie ist blass und schwitzt: „Ich war auf der Toilette und bin plötzlich umgekippt.“',
      start: { hf: 126, rrs: 88, rrd: 56, spo2: 97, af: 22, bz: 98, temp: 36.6, gcs: 15, nrs: 8 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [{ k: 'rrs', d: -1, lim: -10 }],
      ziel: { rrs: [80, 100] },
      res: {
        iv2: 'Zweiter großlumiger Zugang liegt.',
        druckinf: { t: 'VEL als Druckinfusion (Ziel RRsys 80–90 mmHg).', fx: { rrs: 6, hf: -3 } },
        voranmeldung: 'Gynäkologie / OP vorangemeldet: V.a. rupturierte EUG.',
        ersteindruck: 'Wach, blass und schweißig, liegt zusammengekrümmt, starke Schmerzen.',
        opqrst: 'O: plötzlich vor 40 min, zerreißend. P: jede Bewegung schlimmer. R: linker Unterbauch, Ausstrahlung in die linke Schulter (Kehr-Zeichen). S: NRS 8. T: zunehmend.',
        sampler: 'S: Bauchschmerz, kurz ohnmächtig. A: keine. M: keine Pille, Kinderwunsch. P: Eileiterentzündung vor 2 Jahren. L: Frühstück. E: letzte Regel vor 7 Wochen, Schwangerschaftstest gestern positiv. R: –',
        bodycheck: 'Unterbauch links druckschmerzhaft, Abwehrspannung. Leichte Schmierblutung.',
        haut: 'Blass, kaltschweißig, Rekapillarisierung 3 s.',
        schocklage: { t: 'Flach, Beine hoch.', fx: { rrs: 6 } },
        vel: { t: 'VEL läuft (permissiv, Ziel RRsys 80–90 mmHg).', fx: { rrs: 6, hf: -4 } },
        txa: { t: 'Tranexamsäure gegeben.', err: 'SAA Tranexamsäure: Schwangerschaft ist eine Kontraindikation (das Kompendium nennt 1 g TXA – nach SAA nur durch den Notarzt).' },
        esketamin: { t: 'Esketamin i.v.: Schmerzen deutlich besser.', fx: { nrs: -4, hf: 2 } },
        morphin: { t: 'Morphin 2 mg i.v.', fx: { nrs: -2, rrs: -5 }, warn: 'RRsys < 90 mmHg: Opioide nur vorsichtig.' },
        nalbuphin: { t: 'Nalbuphin i.v.', fx: { nrs: -3 }, err: 'Nalbuphin: Schwangerschaft ist eine Kontraindikation.' },
        ekg12: '12-Kanal-EKG: Sinustachykardie, keine Ischämiezeichen.',
        waerme: 'Zugedeckt, Fahrzeug geheizt.'
      },
      score: [
        { l: 'Schwangerschaft erfragt', any: ['sampler'], pts: 3, why: 'Jede gebärfähige Patientin mit Unterbauchschmerz und Kollaps: EUG, bis das Gegenteil bewiesen ist.' },
        { l: 'Schmerzanamnese (Kehr-Zeichen)', any: ['opqrst'], pts: 1, why: 'Schulterschmerz durch Zwerchfellreizung.' },
        { l: 'Abdomen untersucht (IAPPF: Palpation)', any: ['ab_pa', 'bodycheck'], pts: 2, why: 'Druckschmerz und Abwehrspannung im linken Unterbauch + Kollaps: Blut im Bauchraum – rupturierte EUG, bis das Gegenteil bewiesen ist.' },
        { l: 'Schocklage', any: ['schocklage'], pts: 1, why: '' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], alt: [['iv', 'druckinf']], pts: 2, why: 'Permissive Hypotonie RRsys 80–90 mmHg.' },
        { l: 'Analgesie', any: ['esketamin', 'morphin'], pts: 1, why: '' },
        { l: 'Keine Tranexamsäure, kein Nalbuphin', none: ['txa', 'nalbuphin'], pts: 1, why: 'Schwangerschaft = Kontraindikation.' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 1, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 5, why: '' }
      ],
      dx: { opts: ['Rupturierte Extrauteringravidität', 'Appendizitis', 'Nierenkolik', 'Stielgedrehte Ovarialzyste', 'Harnwegsinfekt'], ok: 0, pts: 3 },
      target: 'gyn', targetPts: 3,
      teach: [
        'Rupturierte EUG (Tubarruptur) meist 6.–8. SSW: plötzlicher einseitiger Unterbauchschmerz, Synkope, Schock.',
        'Wenig Blutung nach außen, massive innere Blutung (Douglas-Raum). Kehr-Zeichen: Schulterschmerz.',
        'Permissive Hypotonie (RRsys 80–90), großlumige Zugänge, Voranmeldung zur Notlaparotomie.',
        'SAA: Tranexamsäure und Nalbuphin sind in der Schwangerschaft kontraindiziert.'
      ],
      bpr: {
        t: 'Rupturierte Extrauteringravidität', src: AB, s: 'A Block 7 / B Block 6',
        def: 'Einnistung außerhalb der Gebärmutter, meist im Eileiter. Die Ruptur führt zu einer lebensbedrohlichen inneren Blutung.',
        zeichen: ['Frühschwangerschaft (6.–8. SSW), oft unbekannt', 'plötzlicher einseitiger Unterbauchschmerz, Synkope', 'Abwehrspannung, geringe Schmierblutung, Schock, Kehr-Zeichen'],
        vorgehen: ['Schocklage, Wärmeerhalt', '2 großlumige Zugänge, permissive Hypotonie RRsys 80–90 mmHg', 'Analgesie', 'Notarzt, Voranmeldung Gynäkologie / OP'],
        cave: ['Bei jeder gebärfähigen Frau mit Unterbauchschmerz und Schock an EUG denken.', 'TXA und Nalbuphin: Schwangerschaft = Kontraindikation (SAA).']
      }
    },
    // =====================================================================
    {
      id: 'kolik', title: 'Kolik nach dem Schweinebraten', cat: 'Abdomen', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 54 Jahre, starke Bauchschmerzen.',
      scene: 'Frau M. krümmt sich auf dem Sofa, steht immer wieder auf und läuft unruhig umher. Sie hält sich den rechten Oberbauch.',
      start: { hf: 98, rrs: 148, rrd: 88, spo2: 97, af: 20, bz: 118, temp: 37.6, gcs: 15, nrs: 8 },
      rhythm: 'sinus', ekg12: 'normal',
      res: {
        ersteindruck: 'Wach, spricht, atmet ruhig, läuft unruhig umher, starke Schmerzen.',
        opqrst: 'O: 1 h nach einem fetten Essen. P: Bewegung bessert nicht. Q: krampfartig, wellenförmig. R: rechter Oberbauch, Ausstrahlung in die rechte Schulter. S: NRS 8. T: in Wellen.',
        bodycheck: 'Druckschmerz im rechten Oberbauch, Murphy-Zeichen positiv. Keine Abwehrspannung, Darmgeräusche vorhanden. Keine Gelbfärbung der Haut.',
        sampler: 'S: Übelkeit, einmal erbrochen. A: keine. M: keine. P: Gallensteine bekannt. Keine Herzerkrankung. L: Schweinebraten. E: nach dem Essen. R: Übergewicht.',
        ekg12: '12-Kanal-EKG: Sinusrhythmus, keine ST-Veränderungen. Kein Hinweis auf einen Hinterwandinfarkt.',
        knierolle: { t: 'Knierolle untergelegt.', fx: { nrs: -1 } },
        butylscop: { t: 'Butylscopolamin langsam i.v.: Die Krämpfe lassen nach.', fx: { nrs: -3, hf: 6 } },
        nalbuphin: { t: 'Nalbuphin i.v.', fx: { nrs: -3 } },
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2 } },
        fentanyl: { t: 'Fentanyl 50 µg i.v.', fx: { nrs: -3 } },
        paracetamol: { t: 'Paracetamol 1 g als Kurzinfusion.', fx: { nrs: -1 } },
        dimenhydrinat: 'Dimenhydrinat 62 mg langsam i.v.: Übelkeit lässt nach.',
        temp: 'Temperatur 37,6 °C.'
      },
      score: [
        { l: 'Schmerzanamnese', any: ['opqrst'], pts: 2, why: 'Viszeraler Kolikschmerz: krampfartig, schlecht lokalisierbar, vegetativ.' },
        { l: 'Abdomen untersucht (IAPPF: Palpation)', any: ['ab_pa', 'bodycheck'], pts: 2, why: 'Druckschmerz rechter Oberbauch, Murphy-Zeichen positiv, keine Abwehrspannung: Gallenkolik ohne Peritonitis.' },
        { l: 'Peritonismus ausgeschlossen (Erschütterung, Psoas)', any: ['ab_f'], pts: 1, why: 'Kein Erschütterungsschmerz, Psoas negativ: kein Hinweis auf Cholezystitis mit Peritonitis oder Appendizitis.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, why: 'Bei jedem unklaren Oberbauchschmerz Hinterwandinfarkt ausschließen.' },
        { l: 'Entlastungslagerung', any: ['knierolle'], pts: 1, why: '' },
        { l: 'Analgesie (keine Analgesiekarenz)', any: ['nalbuphin', 'morphin', 'fentanyl', 'esketamin'], pts: 2, by: 12, why: 'Analgesie entspannt die Bauchdecke und verschleiert die Diagnose nicht.' },
        { l: 'Spasmolyse', any: ['butylscop'], pts: 2, why: 'Butylscopolamin bei kolikartigen Schmerzen.' },
        { l: 'Antiemetikum', any: ['dimenhydrinat'], pts: 1, why: '' }
      ],
      dx: { opts: ['Gallenkolik', 'Inferiorer Hinterwandinfarkt', 'Akute Pankreatitis', 'Appendizitis', 'Gastroenteritis'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Viszeraler Schmerz: dumpf, krampfartig, schlecht lokalisierbar. Parietaler Schmerz: hell, stechend, gut lokalisierbar, Abwehrspannung.',
        'Übertragener Schmerz: z.B. Schulter rechts bei Gallenkolik, Kehr-Zeichen links bei Milzruptur.',
        'Keine Analgesiekarenz! Nalbuphin oder Morphin, bei Koliken Butylscopolamin 0,3 mg/kg (max. 20 mg).',
        'Butylscopolamin nicht bei paralytischem Ileus, Tachyarrhythmie, Glaukom, Kindern < 12 J.',
        'Unklarer Oberbauchschmerz: 12-Kanal-EKG (Hinterwandinfarkt).'
      ],
      bpr: {
        t: 'Akutes Abdomen / Kolik', src: B, s: 'Block 7',
        patho: 'Mechanischer Ileus: Hyperperistaltik, hochgestellte metallische Darmgeräusche. Paralytischer Ileus: „Grabesstille“ (Peritonitis, Pankreatitis, Sepsis, Hypokaliämie).',
        zeichen: ['heftiger Schmerz, Abwehrspannung (Défense), Erbrechen', 'Stuhl- / Windverhalt, Koliken', 'vegetative Begleitsymptome'],
        vorgehen: ['Knierolle, Entlastungslagerung', 'Analgesie: Nalbuphin oder Morphin', 'Butylscopolamin 0,3 mg/kg i.v. (max. 20 mg) bei Koliken', 'Dimenhydrinat bei Übelkeit', '12-Kanal-EKG, chirurgische / urologische Notaufnahme'],
        cave: ['Keine Analgesiekarenz.', 'Kein Butylscopolamin bei paralytischem Ileus oder Tachyarrhythmie.']
      }
    },
    // =====================================================================
    {
      id: 'nabelschnur', title: 'Blasensprung – und da hängt etwas', cat: 'Geburtshilfe', level: 3,
      kits: ['schwanger', 'nabel'],
      alarm: 'RTW 1/83-1 + NEF: Wohnung, weiblich, 30 Jahre, Blasensprung, „etwas hängt heraus“.',
      scene: 'Frau G. kniet aufgeregt auf dem Badezimmerboden in einer Fruchtwasserpfütze: „Da ist etwas aus mir herausgerutscht, als die Fruchtblase geplatzt ist!“',
      start: { hf: 96, rrs: 124, rrd: 76, spo2: 98, af: 22, bz: 100, temp: 36.9, gcs: 15, nrs: 5 },
      rhythm: 'sinus', ekg12: 'normal',
      res: {
        apgar: 'APGAR: Das Kind ist noch nicht geboren.',
        ersteindruck: 'Mutter wach, spricht, sehr aufgeregt. Seit dem Blasensprung hängt etwas aus der Scheide.',
        geb_anam: 'Mutterpass: 38. SSW, 2. Kind. Beim letzten Termin: Kopf noch nicht fest im Becken.',
        geb_unters: 'Vor der Scheide hängt eine pulsierende Nabelschnurschlinge. Leichte Wehen, kein Kopf sichtbar, kein Pressdrang.',
        beckenhoch: 'Knie-Ellenbogen-Lage, das Becken ist hochgelagert.',
        kopf_hoch: 'Mit sterilem Handschuh schiebst du den vorangehenden Kopf nach oben und hältst ihn dort. Die Nabelschnur pulsiert kräftiger.',
        nabel_abdecken: 'Nabelschnur mit warmen, feuchten Tüchern abgedeckt, nicht zurückgeschoben.',
        o2: 'Sauerstoff über Maske für die Mutter.',
        beruhigen: 'Du erklärst ruhig, warum sie diese Position halten muss.',
        sampler: 'S: Blasensprung, leichte Wehen. A: keine. M: Eisen. P: erste Geburt spontan. E: Blasensprung vor 5 min.'
      },
      events: [
        { t: 3, unless: ['beckenhoch', 'kopf_hoch'], text: 'Die Nabelschnur pulsiert kaum noch.', err: 'Nabelschnurvorfall: sofort Beckenhochlagerung und Entlastung, sonst perakute fetale Asphyxie.' }
      ],
      score: [
        { l: 'Inspektion (nicht getastet)', any: ['geb_unters'], pts: 2, by: 2, why: '' },
        { l: 'Beckenhochlagerung', any: ['beckenhoch'], pts: 3, by: 3, why: 'Knie-Ellenbogen-Lage oder extreme Kopftieflage.' },
        { l: 'Vorangehenden Teil hochgeschoben', any: ['kopf_hoch'], pts: 3, by: 4, why: 'Kompression der Nabelschnur aufheben, bis zur Sectio halten.' },
        { l: 'Nabelschnur feucht-warm abgedeckt', any: ['nabel_abdecken'], pts: 1, why: 'Nicht reponieren (Gefäßspasmus).' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: '' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: 'Tokolyse durch den Notarzt.' },
        { l: 'Eiltransport', maxTime: 20, pts: 1, why: 'Höchste Eile zur Notsectio.' }
      ],
      dx: { opts: ['Nabelschnurvorfall', 'Normale Austreibungsphase', 'Placenta praevia', 'Schulterdystokie', 'Vorzeitige Plazentalösung'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 3,
      teach: [
        'Nabelschnurvorfall: Nach dem Blasensprung rutscht die Nabelschnur vor den vorangehenden Teil und wird abgedrückt (fetale Asphyxie).',
        'Sofort: Beckenhochlagerung (Knie-Ellenbogen-Lage oder extreme Trendelenburg).',
        'Mit sterilem Handschuh den Kopf nach oben schieben und bis zur Sectio halten.',
        'Nabelschnur feucht-warm abdecken, nicht zurückschieben. Notarzt (Tokolyse), Eiltransport zur Notsectio.',
        'Schulterdystokie (Turtle Sign): McRoberts-Manöver + suprasymphysärer Druck. Kein Kristeller-Handgriff!'
      ],
      bpr: {
        t: 'Nabelschnurvorfall', src: AB, s: 'A Block 7 / B Block 6',
        def: 'Die Nabelschnur liegt nach dem Blasensprung vor dem vorangehenden Kindsteil und wird komprimiert.',
        zeichen: ['sichtbare, ggf. pulsierende Nabelschnur vor / in der Scheide', 'meist kurz nach dem Blasensprung'],
        vorgehen: ['Beckenhochlagerung der Mutter', 'vorangehenden Teil mit sterilem Handschuh nach kranial schieben und halten', 'Nabelschnur feucht-warm abdecken, nicht reponieren', 'Notarzt (Tokolyse), Eiltransport zur Notsectio'],
        cave: ['Nabelschnur nicht zurückschieben.', 'Bei Schulterdystokie kein Fundusdruck (Kristeller).']
      }
    }
  ];

  // Rechtspräkordiale Ableitungen im bestehenden STEMI-Fall (Hinterwand ohne RV-Beteiligung)
  const OLD = window.ET_CASES;
  const st = OLD.find(c => c.id === 'stemi');
  if (st && st.res && !st.res.ekg_rechts) st.res.ekg_rechts = 'V2R–V4R: keine ST-Hebung. Keine Rechtsherzbeteiligung, Nitrat ist bei ausreichendem Blutdruck möglich.';
  NEW.forEach(c => OLD.push(c));
})();
