/* Fall-Varianten nach „Prüfungstrainer Notfallsanitäter“ (Fallbeispiele 5.1, 5.3, 5.6, 5.7, 5.8, 5.9; Antworten Kap. 10)
 * ergänzt um „Prüfungswissen“ Kap. 3. Der Prüfungstrainer (2018) folgt ERC 2015 – Dosierungen und Abläufe
 * hier nach SAA/BPR 2025. Patienten und Abläufe angelehnt an die Fallbeispiele, für die App umgeschrieben.
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const PT = (n) => `Prüfungstrainer (Fallbeispiel ${n}) / Prüfungswissen`;
  const KID = { hf: [70, 120], rrs: [95, 130], af: [16, 25], spo2: [94, 100], gcs: [15, 15], bz: [70, 180], temp: [36, 38] };
  const NEW = [
    // ===================================================================== 5.1
    {
      id: 'stroke2', title: 'Die Kaffeetasse fällt aus der Hand', cat: 'Neurologie', level: 3,
      alarm: 'RTW 1/83-1: Einfamilienhaus, männlich, 65 Jahre, unklare Vigilanzminderung.',
      scene: 'Auf der Gartenterrasse sitzt ein Mann zur Seite gekippt im Gartenstuhl, die Armlehne hält ihn. Er starrt an dir vorbei, aus dem linken Mundwinkel läuft Speichel, die linke Wange flattert bei jeder Ausatmung. Die Hose ist eingenässt. Seine Frau: „Er wollte die Tasse abstellen und hat plötzlich nur noch undeutlich gesprochen.“',
      start: { hf: 94, rrs: 260, rrd: 100, spo2: 92, af: 22, bz: 112, temp: 36.9, gcs: 11, nrs: 0 },
      evm: [4, 2, 5],   // GCS 11 = E4 V2 M5 (Fahrplan 28)
      rhythm: 'sinus', ekg12: 'normal',
      drift: [
        { k: 'gcs', d: -0.4, lim: -4 },
        { k: 'spo2', d: -0.5, lim: -6, until: ['esmarch', 'guedel', 'seitenlage'] }
      ],
      ziel: { rrs: [180, 260] },
      res: {
        lage: 'Einsatzstelle sicher. Uhrzeit des Symptombeginns: vor 15 Minuten (Ehefrau).',
        ersteindruck: 'Sitzt zur Seite gekippt, starrt an dir vorbei, Speichel läuft aus dem linken Mundwinkel, spricht kaum verständlich.',
        atemweg: 'Reichlich Speichel im Mund, Zunge fällt leicht zurück.',
        absaugen: { t: 'Speichel abgesaugt.', fx: { spo2: 2 } },
        esmarch: { t: 'Esmarch-Handgriff: Das Schnarchen hört auf.', fx: { spo2: 3 } },
        seitenlage: { t: 'Stabile Seitenlage auf die rechte, nicht gelähmte Seite.', fx: { spo2: 3 } },
        o2: { t: 'Sauerstoff über Maske (SpO₂ 92 % → Ziel 94–98 %).', fx: { spo2: 5 } },
        auskult: 'Vesikuläres Atemgeräusch beidseits.',
        befast: 'B: kann nicht aufrecht sitzen. E: Blick nach rechts. F: linker Mundwinkel hängt. A: linker Arm sinkt sofort ab. S: verwaschen, kaum verständlich. T: Beginn vor 15 min.',
        pupillen: 'Anisokorie: links weiter als rechts, Lichtreaktion verzögert.',
        gcs: 'Verlangsamt, verwaschene, kaum verständliche Sprache; die linke Körperhälfte bewegt er auch auf Schmerzreiz kaum.',
        neuro: 'Linksseitige Hemiparese, Fazialisparese links.',
        iv: 'Venöser Zugang am rechten, nicht gelähmten Arm.',
        urapidil: { t: 'Urapidil 5 mg langsam i.v.', fx: { rrs: -22, rrd: -8 } },
        ass: { t: 'ASS gegeben.', err: 'Kein ASS beim Schlaganfall (Blutung nicht ausgeschlossen) – und der Patient hat eine ASS-Allergie!' },
        nitro: { t: 'Nitro gegeben.', fx: { rrs: -40 }, err: 'Kein Nitro zur Blutdrucksenkung beim Schlaganfall. SAA: Urapidil erst ab RR > 220/120.' },
        rsi_vorb: 'Narkose und Intubation für den Notarzt vorbereitet (zunehmende Eintrübung, Aspirationsgefahr).',
        voranmeldung: 'Maximalversorger mit Stroke Unit und Neurochirurgie vorangemeldet: Symptombeginn vor 15 min, RR 260/100, GCS fallend.',
        sampler: 'Ehefrau: S: Sprachstörung, Lähmung. A: Aspirin, Penicillin, Diclofenac! M: Esidrix, Delix. P: Hypertonie seit 20 Jahren. L: Kaffee und Kuchen vor 30 min. E: seit Tagen Kopfschmerzen, plötzlicher Beginn vor 15 min. R: Raucher (20 / Tag).',
        temp: 'Temperatur {temp} °C (Fieber > 37,5 °C würde den Infarkt vergrößern).'
      },
      events: [
        { t: 6, text: 'Der Patient trübt zunehmend ein, es sind schnarchende Atemgeräusche zu hören.' }
      ],
      score: [
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 2, by: 6, why: 'Hypoglykämie imitiert einen Schlaganfall – sofort ausschließen.' },
        { l: 'BE-FAST', any: ['befast'], pts: 2, why: 'Ein pathologisches Kriterium: ca. 72 % Wahrscheinlichkeit für einen Schlaganfall.' },
        { l: 'Pupillen und GCS', all: ['pupillen', 'gcs'], pts: 1, why: 'Anisokorie und GCS-Abfall: an Blutung / Hirndruck denken.' },
        { l: 'Atemweg gesichert', any: ['esmarch', 'guedel', 'wendl', 'seitenlage', 'absaugen'], pts: 2, by: 9, why: 'Eintrübung mit Schnarchen: Esmarch, Wendl-Tubus (Schutzreflexe vermindert), Seitenlage auf die nicht gelähmte Seite.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 2, why: 'SpO₂ 92 %: Ziel 94–98 %.' },
        { l: 'Urapidil bei RR > 220/120', any: ['urapidil'], pts: 2, why: 'SAA: 5 mg titriert. Nicht mehr als ca. 25 % senken.' },
        { l: 'RR nicht zu tief gesenkt', keep: { k: 'rrs', min: 180 }, pts: 1, why: 'Penumbra braucht den Perfusionsdruck (vorbestehende Hypertonie: Ziel ca. 180 mmHg).' },
        { l: 'Kein ASS, kein Nitro', none: ['ass', 'nitro'], pts: 1, why: 'ASS-Allergie und Blutung nicht ausgeschlossen.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: 'GCS fallend: Narkose und Intubation durch den Notarzt.' },
        { l: 'Narkose vorbereitet, Klinik vorangemeldet', all: ['rsi_vorb', 'voranmeldung'], pts: 1, why: 'Zeitpunkt des Symptombeginns ist entscheidend (Lyse bis 4,5 h).' }
      ],
      dx: { opts: ['Schlaganfall (Ischämie oder Blutung) mit Bewusstseinsminderung', 'Hypoglykämie', 'Postiktaler Zustand', 'Intoxikation', 'Hypertensive Enzephalopathie ohne Insult'], ok: 0, pts: 3 },
      target: 'neurochir', targetPts: 3,
      teach: [
        'DD Vigilanzminderung mit Halbseitenzeichen: Schlaganfall, ICB / SAB, Hypoglykämie, Z.n. Krampfanfall, Intoxikation.',
        'Blutzucker immer messen. Fieber > 37,5 °C und BZ > 200 mg/dl verschlechtern das Outcome.',
        'Zugang, RR-Messung und Lagerung nie auf der gelähmten Seite.',
        'RR > 220/120: Urapidil titriert; nicht mehr als ca. 25 % senken.',
        'Anisokorie und fallender GCS: Blutung wahrscheinlich – Klinik mit Stroke Unit UND Neurochirurgie, Narkose durch den Notarzt.',
        'Bei Sprachstörung: ruhig, geduldig, nonverbale Kommunikation nutzen, Gehörtes rückversichern.'
      ],
      bpr: {
        t: 'Schlaganfall mit Bewusstseinsminderung', src: PT('5.1'), s: '',
        zeichen: ['plötzliche Sprachstörung, Hemiparese, Fazialisparese', 'Vigilanzminderung, Anisokorie, Einnässen', 'massive Hypertonie (RR 260/100)'],
        vorgehen: ['Atemweg sichern (Absaugen, Esmarch, Seitenlage auf die gesunde Seite), O₂ bei SpO₂ < 94 %', 'BZ, Temperatur, BE-FAST, GCS, Pupillen', 'Zugang am nicht gelähmten Arm; Urapidil bei RR > 220/120', 'Notarzt: Narkose / Intubation bei Ateminsuffizienz', 'Voranmeldung mit Symptombeginn (Time is brain)'],
        cave: ['Kein ASS präklinisch.', 'Blutdruck nicht zu stark senken.']
      }
    },
    // ===================================================================== 5.3
    {
      id: 'lae2', title: 'Plötzlich blau beim Vorlesen', cat: 'Kardiologie', level: 3,
      alarm: 'RTW 1/83-1 + NEF (Anfahrt 15 min): Zweifamilienhaus, weiblich, 30 Jahre, Thoraxschmerz, Atemnot.',
      scene: 'Ein aufgeregter Mann öffnet, hinter ihm zwei verängstigte Kinder (3 und 5 Jahre) mit Kuscheltieren. Seine Frau sitzt aufrecht im Sessel, stützt die Arme auf und ringt nach Luft. Gesicht und Lippen sind tiefblau, das T-Shirt schweißnass.',
      start: { etco2: 24, hf: 136, rrs: 80, rrd: 60, spo2: 82, af: 36, bz: 88, temp: 36.5, gcs: 15, nrs: 5 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'rrs', d: -1, lim: -10 },
        { k: 'gcs', d: -0.3, lim: -3 }
      ],
      ziel: { rrs: [80, 120] },
      res: {
        wellstvt: 'Wells (TVT): Keine Beinschwellung, kein Druckschmerz – keine Hinweise auf TVT.',
        ersteindruck: 'Ringt nach Luft, Gesicht und Lippen tiefblau, schweißnass, spricht nur einzelne Worte.',
        auskult: 'Vesikuläres Atemgeräusch beidseits apikal und basal – trotz massiver Atemnot!',
        haut: 'Halsvenen deutlich gestaut, blass, kaltschweißig, Akrozyanose, Rekap 4 s.',
        o2: { t: 'Sauerstoff 15 l/min über Maske mit Reservoir: SpO₂ steigt kaum.', fx: { spo2: 2 } },
        ekg12: '12-Kanal-EKG: Sinustachykardie, SI-QIII-Typ, T-Negativierung in III und V1–V3, inkompletter Rechtsschenkelblock (Rechtsherzbelastung).',
        sampler: 'S: plötzliche Atemnot beim Vorlesen, Brustschmerz. A: keine. M: Pille, gelegentlich Ibuprofen. P: gesund. L: Mittag vor 3 h. E: saß auf dem Sofa. R: Nichtraucherin, Alkohol nur am Wochenende.',
        bodycheck: 'Keine Beinschwellung, keine Verletzungen.',
        wells: 'Wells (LAE): HF > 100 = 1,5; alternative Diagnose unwahrscheinlicher = 3; keine TVT-Zeichen, keine OP, keine frühere TVT, keine Hämoptyse, kein Tumor → 4,5 Punkte (< 5). Trotzdem hochgradiger klinischer Verdacht (Schock, gestaute Halsvenen).',
        heparin: { t: 'Heparin 5.000 I.E. i.v.', warn: 'SAA: Heparin durch den NotSan nur bei Wells ≥ 5 UND sPESI ≥ 1. Hier Wells 4,5 → Heparin und ggf. Lyse durch den Notarzt.' },
        nitro: { t: 'Nitro gegeben, der Blutdruck bricht ein.', fx: { rrs: -20 }, err: 'Keine Vorlastsenkung bei Rechtsherzbelastung und Schock.' },
        vel: { t: 'VEL als vorsichtiger Bolus (125–250 ml).', fx: { rrs: 4 } },
        schocklage: { t: 'Flachlagerung: Die Atemnot wird schlimmer.', fx: { spo2: -3 }, warn: 'Kardialer Schock mit Atemnot: Oberkörper 15–30°.' },
        ohl_leicht: 'Oberkörper 15–30° erhöht, Beine flach.',
        immobil: 'Frau B. wird nicht mobilisiert und liegend getragen.',
        pads: 'Defi-Elektroden kleben: Reanimationsbereitschaft (Stadium III, jederzeit Kreislaufstillstand möglich).',
        katecho_vorb: 'Dobutamin- und Noradrenalin-Perfusor für den Notarzt vorbereitet.',
        rsi_vorb: 'Narkose und Intubation vorbereitet.',
        abschirmen: 'Der Vater geht mit den Kindern ins Nebenzimmer, bleibt aber in Rufweite. Die Kinder dürfen kurz winken.',
        nachalarm: 'Zweiter RTW und Notfallseelsorge für die Familie angefordert.',
        beruhigen: 'Du erklärst ruhig, was ihr tut. Frau B. nickt.',
        kapno: 'etCO₂ {etco2} mmHg – deutlich erniedrigt (schlechte Lungenperfusion).',
        voranmeldung: 'Uniklinik vorangemeldet: V.a. fulminante LAE im Schock, Lysebereitschaft.'
      },
      events: [
        { t: 7, text: 'Frau B. greift deinen Arm und sackt in sich zusammen (Synkope). Sie ist danach somnolent – jederzeit droht der Kreislaufstillstand (PEA).' },
        { after: 'na', d: 8, text: 'Notarzt: „Fulminante LAE. Lyse vorbereiten. Falls sie reanimationspflichtig wird: Lyse unter Reanimation, dann 60–90 min weiter reanimieren.“' }
      ],
      score: [
        { l: 'Atemweg, Lunge, Halsvenen beurteilt', all: ['auskult', 'haut'], pts: 2, why: 'Freie Lunge + gestaute Halsvenen + Schock = obstruktiver Schock (LAE).' },
        { l: 'Sauerstoff hochdosiert', any: ['o2'], pts: 2, by: 2, why: 'Basistherapie bei LAE.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 1, why: 'Rechtsherzbelastungszeichen (nicht beweisend).' },
        { l: 'Wells und sPESI erhoben', all: ['wells', 'spesi'], pts: 2, why: 'Wells 4,5 (< 5) → kein Heparin durch NotSan; sPESI 3 (HF ≥ 110, RRsys < 100, SpO₂ < 90).' },
        { l: 'Reanimationsbereitschaft', any: ['pads'], pts: 2, by: 8, why: 'Stadium III: Kreislaufstillstand jederzeit möglich.' },
        { l: 'Kein Nitro, keine Flachlagerung', none: ['nitro', 'schocklage'], pts: 1, why: '' },
        { l: 'Nicht mobilisiert', any: ['immobil'], pts: 1, why: '' },
        { l: 'Notarzt-Maßnahmen vorbereitet', any: ['katecho_vorb', 'rsi_vorb'], pts: 1, why: 'Katecholamine, Narkose, Lyse.' },
        { l: 'Familie betreut', any: ['abschirmen', 'nachalarm'], pts: 1, why: 'Kinder nicht allein lassen, Notfallseelsorge / KIT.' }
      ],
      dx: { opts: ['Fulminante Lungenarterienembolie', 'Hyperventilationssyndrom', 'Akutes Koronarsyndrom', 'Aortendissektion', 'Spannungspneumothorax'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Fulminante LAE: plötzliche Dyspnoe, Tachypnoe, Zyanose trotz O₂, gestaute Halsvenen, Schock – bei freier Lunge.',
        'Stadium III (Schock) kann jederzeit in Stadium IV (Kreislaufstillstand, meist PEA) übergehen: Defi-Elektroden früh kleben.',
        'Wells-Falle: Ohne TVT-Zeichen und Risikofaktoren aus dem Score bleibt der Wells < 5 – Heparin dann nur durch den Notarzt (SAA).',
        'Bei Kreislaufstillstand durch LAE: Lyse unter Reanimation, danach 60–90 min weiter reanimieren; mechanische Thoraxkompression für den Transport.',
        'etCO₂ ist bei LAE erniedrigt (Totraumventilation).',
        'Kinder: egozentrisches Denken („Ich bin schuld“) – altersgerecht widersprechen, nicht allein lassen.'
      ],
      bpr: {
        t: 'Fulminante Lungenarterienembolie', src: PT('5.3'), s: '',
        zeichen: ['plötzliche Dyspnoe, Tachypnoe, atemabhängiger Thoraxschmerz', 'Zyanose trotz O₂, gestaute Halsvenen, Schock', 'Synkope als Warnzeichen'],
        vorgehen: ['O₂ hochdosiert, Oberkörper 15–30°, nicht mobilisieren', '12-Kanal-EKG, Wells / sPESI, Zugang, vorsichtiger Volumenbolus 125–250 ml', 'Defi-Bereitschaft, Notarzt (Katecholamine, Lyse, Narkose)', 'Familie betreuen, Notfallseelsorge'],
        cave: ['Keine Nitrate.', 'Keine i.m.-Injektionen (Lyse).', 'Heparin durch NotSan nur bei Wells ≥ 5 UND sPESI ≥ 1.']
      }
    },
    // ===================================================================== 5.6
    {
      id: 'geburt2', title: 'Presswehen im 3. Stock', cat: 'Geburtshilfe', level: 3,
      kits: ['geburt'],
      alarm: 'RTW 1/83-1: Mehrfamilienhaus 3. OG ohne Aufzug, weiblich, 30 Jahre, einsetzende Geburt, 38. SSW.',
      scene: 'Schon im Treppenhaus hörst du Schreie. Die Patientin sitzt mit angezogenen Beinen auf einer Schlafcouch, die Nachbarin redet ihr gut zu. Bei der nächsten Wehe presst sie sichtbar mit. Sie sagt: „Ich bin im Methadonprogramm und habe Hepatitis C – passen Sie auf sich auf.“',
      start: { hf: 108, rrs: 124, rrd: 76, spo2: 98, af: 22, bz: 96, temp: 36.8, gcs: 15, nrs: 9 },
      rhythm: 'tachy', ekg12: 'normal',
      res: {
        ersteindruck: 'Wach, spricht zwischen den Wehen, presst bei der Wehe sichtbar mit.',
        lage: 'Wohnung einfach, Tabakgeruch, keine Gefahr. Zwei weitere Kinder (7 und 8 J.) sind noch bis 13 Uhr in der Schule.',
        psa: 'Doppelte Handschuhe und Schutzbrille angelegt, Abwurfbehälter für Kanülen bereit (Hepatitis C).',
        geb_anam: 'Mutterpass: 38. SSW, Schädellage, 2 regelrechte Geburten. Vermerke: Hepatitis C, Thrombozytopenie, Methadonsubstitution.',
        geb_unters: 'Bei jeder Presswehe wird der Kopf in der Vulva sichtbar: Geburt vor Ort.',
        geb_vorb: 'Raum gewärmt, warme Tücher, Abnabelungsset, Neugeborenen-Beutel und -Maske, Pulsoxymetrie-Sensor bereit. Halbsitzende Lagerung.',
        dammschutz: 'Dammschutz, Kopf gebremst, keine Nabelschnurumschlingung. Kind um 12:41 geboren.',
        nb_versorg: 'Abgetrocknet und gewärmt: Kind schlaff, atmet nur flach (Methadon!). Nach taktiler Stimulation HF 110/min. Pulsoxymetrie an der rechten Hand.',
        apgar: 'APGAR nach 1 min: Atmung 1 (flach), Puls 2 (> 100), Tonus 1, Aussehen 1 (Stamm rosig), Reflexe 1 = 6 → mäßige Depression. Engmaschig überwachen, bei Bedarf beatmen (Raumluft).',
        abnabeln: 'Nach 1 Minute abgenabelt, 15–20 cm vom Nabel.',
        anlegen: 'Kind liegt Haut an Haut bei der Mutter.',
        fundus: 'Uterus fest, mäßige Blutung. Die Plazenta ist noch nicht geboren.',
        plazenta_zug: { t: 'Du ziehst an der Nabelschnur.', err: 'Nie an der Nabelschnur ziehen. Die Hebamme bat ausdrücklich darum, die Nachgeburt wegen der Thrombozytopenie präklinisch nicht zu provozieren.' },
        iv: 'Großlumiger Zugang (Thrombozytopenie: Blutungsrisiko).',
        o2: { t: 'Sauerstoff über Maske.', fx: {} },
        nachalarm: 'Baby-Notarzt / Neonatologie nachgefordert (Atemdepression durch Methadon zu erwarten).',
        voranmeldung: 'Kreißsaal der Uniklinik vorangemeldet. Hebamme: Tokolyse nach der Geburt durch den Notarzt erwägen, Plazenta möglichst in der Klinik.',
        abschirmen: 'Die Nachbarin holt die beiden Schulkinder ab (bekannte Bezugsperson).',
        beruhigen: 'Du erklärst ruhig, dass ihr die Geburt hier begleitet.',
        sampler: 'S: Presswehen. A: keine. M: Methadon. P: Hepatitis C, Thrombozytopenie. E: Wehen seit 2 h, Blasensprung vor 30 min.'
      },
      events: [
        { t: 2, text: 'Neue Presswehe: „Ich kann das Kind nicht mehr halten!“' }
      ],
      score: [
        { l: 'Eigenschutz (Hepatitis C)', any: ['psa'], pts: 2, by: 3, why: 'Handschuhe (wechseln), Schutzbrille, sichere Kanülenentsorgung.' },
        { l: 'Mutterpass', any: ['geb_anam'], pts: 1, why: '' },
        { l: 'Inspektion (nicht getastet)', any: ['geb_unters'], pts: 2, why: '„Gesehen, nicht getastet.“' },
        { l: 'Keine vaginale Untersuchung', none: ['vaginal'], pts: 1, why: '' },
        { l: 'Geburt vorbereitet', any: ['geb_vorb'], pts: 2, why: '' },
        { l: 'Kind entwickelt (Dammschutz)', any: ['dammschutz'], pts: 2, why: '' },
        { l: 'Neugeborenes versorgt, APGAR', all: ['nb_versorg', 'apgar'], pts: 2, why: 'Erst abtrocknen und wärmen; Tonus, Atmung, Herzfrequenz beurteilen.' },
        { l: 'Neonatologie nachgefordert', any: ['nachalarm'], pts: 2, why: 'Methadon: atemdepressives Neugeborenes.' },
        { l: 'Zugang (Blutungsrisiko)', any: ['iv'], pts: 1, why: 'Thrombozytopenie: lebensbedrohliche Nachblutung möglich.' },
        { l: 'Kein Zug an der Nabelschnur', none: ['plazenta_zug'], pts: 1, why: '' }
      ],
      dx: { opts: ['Notgeburt bei Risikoschwangerschaft (Methadon, Hepatitis C, Thrombozytopenie)', 'Normale Eröffnungsphase', 'Placenta praevia', 'Vorzeitige Plazentalösung', 'Uterusatonie'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 2,
      teach: [
        'Hepatitis C: parenterale Übertragung – Handschuhe, Schutzbrille, sichere Entsorgung.',
        'Thrombozytopenie: Gefahr einer lebensbedrohlichen Nachblutung nach der Plazentalösung.',
        'Methadon / Opioide in der Schwangerschaft: Neugeborenes oft atemdepressiv – Neonatologie nachfordern.',
        'Neugeborenes: abtrocknen, wärmen, Tonus / Atmung / HF beurteilen; Beatmung mit Raumluft, präduktale SpO₂ rechte Hand.',
        'Akzeptable SpO₂: 2 min 60 %, 3 min 70 %, 4 min 80 %, 5 min 85 %, 10 min 90 %.',
        'Organisation: Wer holt die anderen Kinder? Bezugsperson (Nachbarin) einbinden.'
      ],
      bpr: {
        t: 'Notgeburt mit Risikofaktoren', src: PT('5.6'), s: '',
        vorgehen: ['Eigenschutz, Mutterpass, Inspektion', 'Geburt vorbereiten: Wärme, Tücher, Abnabelungsset, Neugeborenen-Equipment', 'Dammschutz, kein Zug, Abnabeln nach 1 min', 'Neugeborenes: Erstversorgung, APGAR, Pulsoxymetrie rechte Hand', 'Mutter: Zugang, Blutung beobachten, Plazenta nicht provozieren, Notarzt / Neonatologie'],
        cave: ['Keine vaginale Untersuchung.', 'Nie an der Nabelschnur ziehen.', 'Neugeborene nicht primär mit 100 % O₂ beatmen.']
      }
    },
    // ===================================================================== 5.7
    {
      id: 'dka2', title: 'Seit Tagen Grippe – jetzt nicht mehr wach', cat: 'Stoffwechsel', level: 3,
      alarm: 'RTW 1/83-1 + NEF (10 min später): Wohnung 2. OG, männlich, 14 Jahre, unklare Bewusstseinsstörung.',
      scene: 'Ein Junge liegt im Bett und reagiert nicht. Er atmet tief und schnell, die Ausatemluft riecht obstartig. Die Mutter: „Er hat seit drei Tagen Grippe, viel getrunken, kaum gegessen und deutlich abgenommen.“',
      start: { etco2: 18, hf: 140, rrs: 80, rrd: 60, spo2: 95, af: 36, bz: 464, temp: 36.3, gcs: 3, nrs: 0 },
      evm: [1, 1, 1],   // GCS 3 = E1 V1 M1 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [{ k: 'rrs', d: -0.6, lim: -8, until: ['vel'] }],
      res: {
        lage: 'Wohnung sicher. Aufzug zu klein für die Trage.',
        ersteindruck: 'Keine Reaktion auf Ansprache, atmet tief und schnell, Atem riecht obstartig.',
        atemweg: 'Atemweg frei, Schleimhäute trocken, deutlicher Azetongeruch.',
        auskult: 'Vesikuläres Atemgeräusch beidseits. Tiefe, schnelle Atmung (Kussmaul).',
        haut: 'Blass, trocken, Hautturgor vermindert, Rekap 3 s, Halsvenen nicht sichtbar.',
        seitenlage: 'Stabile Seitenlage (Schutzreflexe fehlen).',
        esmarch: { t: 'Esmarch-Handgriff.', fx: {} },
        o2: { t: 'Sauerstoff 15 l/min über Maske mit Reservoir.', fx: { spo2: 3 } },
        kapno: 'etCO₂ {etco2} mmHg – erniedrigt: respiratorische Kompensation der Ketoazidose.',
        iv: 'Großlumiger Zugang.',
        iv2: 'Zweiter großlumiger Zugang.',
        vel: { t: 'Balancierte VEL 500 ml zügig.', fx: { rrs: 6, hf: -4 } },
        blutentnahme: 'Blut für Labor (Elektrolyte, Kalium!) abgenommen.',
        rsi_vorb: 'Narkose und Intubation für den Notarzt vorbereitet (GCS 3, Schutzreflexe fehlen).',
        beruhigen: { t: 'Du erklärst den Eltern ruhig und ohne Gegenvorwurf, was du vermutest und warum ihr jetzt handeln müsst. Der Vater lässt dich weiterarbeiten.' },
        sampler: 'Mutter: S: Durst, viel Wasserlassen, Müdigkeit, Gewichtsverlust. A: keine. M: Grippostad, Aspirin Plus C. P: gesund, Leistungssportler. L: kaum gegessen. E: seit Mittag schläfrig. R: –',
        voranmeldung: 'Klinik mit (Kinder-)Intensivstation vorangemeldet: V.a. diabetische Ketoazidose, Koma, Schock.'
      },
      events: [
        { t: 3, unless: ['beruhigen'], text: 'Der Vater: „Das kann nicht sein, der Junge ist kerngesund! Hören Sie auf, bis ein richtiger Arzt da ist!“' }
      ],
      score: [
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 2, by: 4, why: 'Koma: immer BZ.' },
        { l: 'Atemweg geschützt', any: ['seitenlage', 'esmarch', 'guedel', 'wendl'], pts: 2, why: 'GCS 3: Schutzreflexe fehlen, Aspirationsgefahr.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: '' },
        { l: 'Zugang + balancierte VEL', all: ['iv', 'vel'], pts: 3, why: 'Hypovolämischer Schock durch osmotische Diurese: 500–1.000 ml balancierte VEL (keine NaCl-Mengen: hyperchlorämische Azidose).' },
        { l: 'Kapnografie', any: ['kapno'], pts: 1, why: 'Kussmaul-Atmung kompensiert die Azidose – etCO₂ niedrig.' },
        { l: 'Eltern deeskaliert', any: ['beruhigen'], pts: 2, why: 'Ruhig bleiben, keine Gegenvorwürfe, Notwendigkeit erklären (4-Seiten-Modell: Hinter dem Appell steckt Angst).' },
        { l: 'Notarzt nachgefordert, Intubation vorbereitet', all: ['na', 'rsi_vorb'], pts: 2, why: '' },
        { l: 'Keine Glucose', none: ['glukose'], pts: 1, why: 'BZ 464 mg/dl. Insulin präklinisch kontraindiziert (Hypokaliämie).' }
      ],
      dx: { opts: ['Diabetische Ketoazidose (Erstmanifestation Typ-1-Diabetes)', 'Hypoglykämie', 'Sepsis bei Grippe', 'Intoxikation mit Grippemitteln', 'Meningitis'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Typ-1-Diabetes: absoluter Insulinmangel, oft Erstmanifestation nach Virusinfekt. Polyurie, Polydipsie, Gewichtsverlust.',
        'Ketoazidose: Kussmaul-Atmung, Azetongeruch, Exsikkose bis zum hypovolämischen Schock, Koma.',
        'Therapie: Atemweg, O₂, großlumige Zugänge, 500–1.000 ml balancierte VEL. Kein Insulin präklinisch (Hypokaliämie → Rhythmusstörungen), kein Natriumbikarbonat.',
        'etCO₂ ist bei metabolischer Azidose mit Kussmaul-Atmung erniedrigt.',
        'Angehörige im Schock reagieren oft mit Abwehr: ruhig, empathisch, nicht provozieren.'
      ],
      bpr: {
        t: 'Diabetische Ketoazidose', src: PT('5.7'), s: '',
        zeichen: ['Bewusstseinsstörung bis Koma', 'Kussmaul-Atmung, Azetongeruch', 'Exsikkose, Hypotonie, Tachykardie'],
        vorgehen: ['Atemweg schützen (Seitenlage), O₂', '1–2 großlumige Zugänge, balancierte VEL 500–1.000 ml (SAA > 12 J.), Repetition möglich', 'BZ-Kontrollen, Kapnografie', 'Notarzt: Intubation bei GCS ≤ 8, Klinik mit Intensivstation'],
        cave: ['Kein Insulin präklinisch.', 'Keine großen Mengen NaCl 0,9 %.', 'Keine Glucose.']
      }
    },
    // ===================================================================== 5.8
    {
      id: 'sepsis2', title: 'Das Zimmer unterm Dach', cat: 'Infektion', level: 3,
      alarm: 'RTW 1/83-1: städtisches Männerwohnheim, männlich, ca. 55 Jahre, unklare Vigilanzminderung.',
      scene: 'Der Pförtner führt dich ins Dachgeschoss über eine schmale Wendeltreppe. Der Mann liegt nur in Shorts auf dem Bett, die Augen offen, er reagiert nicht auf Ansprache. Er atmet schnell, der Mund ist trocken, er hat eingenässt. Neben dem Bett: ein Eimer mit grün-gelb verschmierten Taschentüchern.',
      start: { etco2: 25, hf: 150, rrs: 70, rrd: 40, spo2: 84, af: 26, bz: 155, temp: 39.8, gcs: 10, nrs: 0 },
      evm: [4, 1, 5],   // GCS 10 = E4 V1 M5 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [{ k: 'rrs', d: -0.8, lim: -10, until: ['vel', 'druckinf'] }],
      res: {
        gcs: 'Starrt mit offenen Augen an dir vorbei.',
        lage: 'Dachgeschoss, nur über eine schmale Wendeltreppe erreichbar, großes Fenster zur Straße.',
        ersteindruck: 'Augen offen, keine Reaktion auf Ansprache, atmet schnell, Mund trocken.',
        nachalarm: 'Feuerwehr mit Drehleiter nachgefordert (Aufstellfläche vor dem Fenster, Tragenlagerung). Ansprechpartner: Fahrzeugführer der Drehleiter bzw. Einsatzleiter.',
        atemweg: 'Atemweg frei, aber durch die Vigilanzminderung bedroht.',
        auskult: 'Grobblasige Rasselgeräusche über beiden Lungen.',
        haut: 'Extrem warm und trocken, Rekap 5 s.',
        asservieren: 'Rezept für ein Antibiotikum auf dem Nachttisch, Eimer mit eitrigem Sputum.',
        sampler: 'Pförtner: Husten und Atemnot seit Tagen, Arztbesuch vor einigen Tagen, zuletzt vorgestern gesehen. Raucher, Alkohol. Sonst nichts bekannt.',
        bodycheck: 'Leichte Druckstellen am Gesäß, keine Verletzungen, kein Zungenbiss.',
        o2: { t: 'Sauerstoff 15 l/min über Maske mit Reservoir.', fx: { spo2: 6 } },
        iv: 'Venöser Zugang.',
        iv2: 'Zweiter großlumiger Zugang.',
        vel: { t: 'Balancierte VEL zügig: 500–1.000 ml i.v. (SAA VEL), Repetition nach Kreislauf.', fx: { rrs: 6, hf: -4 } },
        druckinf: { t: 'VEL als Druckinfusion (500–1.000 ml, Ziel MAP ≥ 65 mmHg).', fx: { rrs: 7, hf: -5 } },
        kapno: 'etCO₂ {etco2} mmHg (nasal) – erniedrigt durch schlechte Perfusion.',
        blutentnahme: 'Blut abgenommen; Blutkulturen (aerob vor anaerob, steril) auf Anweisung des Notarztes.',
        katecho_vorb: 'Noradrenalin-Perfusor vorbereitet (Narkose senkt den Blutdruck weiter).',
        rsi_vorb: 'Narkose vorbereitet – kreislaufschonend (z.B. Esketamin), Vasopressor bereit (Notarzt).',
        seitenlage: 'Stabile Seitenlage.',
        paracetamol: { t: 'Paracetamol 1 g als Kurzinfusion.', fx: { temp: -0.5 } },
        voranmeldung: 'Klinik mit Intensivstation vorangemeldet: V.a. septischer Schock bei Pneumonie.'
      },
      score: [
        { l: 'Sepsis-Screening (qSOFA / NEWS2)', any: ['qsofa', 'news2'], pts: 2, why: 'qSOFA 3 (AF ≥ 22, RRsys ≤ 100, GCS < 15), NEWS2 weit über 7.' },
        { l: 'Infektfokus gesucht', any: ['asservieren', 'sampler', 'auskult'], pts: 1, why: 'Pneumonie ist eine häufige Sepsisursache.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 2, by: 3, why: '' },
        { l: 'Zugang + Volumen', all: ['iv', 'vel'], alt: [['iv', 'druckinf']], pts: 2, why: 'BPR Sepsis: angepasste Volumengabe VEL, Ziel-MAP ≥ 65 mmHg; SAA VEL > 12 J.: 500–1.000 ml i.v., Repetition möglich. (S3-Leitlinie Sepsis: Richtwert 30 ml/kg in 3 h – nachrangig.)' },
        { l: 'Drehleiter nachgefordert', any: ['nachalarm'], pts: 2, by: 5, why: 'Schmale Wendeltreppe: Menschenrettung über die Drehleiter.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: '' },
        { l: 'Temperatur gemessen', any: ['temp'], pts: 1, why: '' },
        { l: 'Voranmeldung', any: ['voranmeldung'], pts: 1, why: 'Verdachtsdiagnose „Sepsis“ klar benennen: Antibiose innerhalb 1 h.' }
      ],
      dx: { opts: ['Septischer Schock bei Pneumonie', 'Alkoholintoxikation', 'Schlaganfall', 'Dehydratation', 'Hypoglykämie'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Sepsis: lebensbedrohliche Organdysfunktion durch eine fehlregulierte Wirtsantwort auf eine Infektion.',
        'Septischer Schock: Vasopressoren nötig für MAP ≥ 65 mmHg und Laktat > 2 mmol/l trotz Volumen (Sterblichkeit > 40 %).',
        'Pathophysiologie: Kapillarleck, Vasodilatation, septische Kardiomyopathie, Gerinnungsstörung, endokrine Dysfunktion.',
        'Volumen nach BPR Sepsis: angepasste VEL-Gabe (SAA VEL: 500–1.000 ml, Repetition), Ziel MAP ≥ 65 mmHg; die S3-Leitlinie nennt 30 ml/kg in 3 h (nachrangig). Narkose kreislaufschonend, Vasopressor durch den Notarzt.',
        'Soziale Not (Armut, Vereinsamung, Verwahrlosung) erkennen und respektvoll bleiben.',
        'Drehleiter: Aufstellfläche, Erreichbarkeit des Fensters, Gewichtsgrenze beachten.'
      ],
      bpr: {
        t: 'Septischer Schock bei Pneumonie', src: PT('5.8'), s: '',
        zeichen: ['Fieber, Tachypnoe, Tachykardie, Hypotonie', 'Vigilanzminderung (septische Enzephalopathie)', 'Infektfokus: Husten, eitriges Sputum, Antibiotikum-Rezept'],
        vorgehen: ['O₂ hochdosiert, Atemweg sichern', 'qSOFA / NEWS2, Temperatur, BZ', '2 Zugänge, VEL 500–1.000 ml, Repetition nach Kreislauf (Ziel MAP ≥ 65 mmHg)', 'Notarzt (Vasopressoren, Narkose), Drehleiter zur Rettung', 'Voranmeldung „Sepsis“'],
        cave: ['Fehlendes Fieber schließt Sepsis nicht aus.', 'Narkoseeinleitung senkt den Blutdruck.']
      }
    },
    // ===================================================================== 5.9
    {
      id: 'verbrennung_kind', title: 'Spiritus in den Grill – 10-jähriger Junge', cat: 'Pädiatrie', level: 3,
      normal: KID,
      alarm: 'RTW 1/83-1 + NEF (15 min später): Garten, Kind 10 Jahre, Grillunfall.',
      scene: 'Der Junge liegt in nasser Jeans und verbranntem T-Shirt auf einer Gartenliege, weint, zittert und ruft nach seiner Mutter. Haare und Augenbrauen vorn sind fast vollständig verbrannt, im Gesicht Blasen und Ruß. Der Vater schreit: „Machen Sie schneller!“ und gibt sich selbst die Schuld.',
      start: { hf: 140, rrs: 110, rrd: 70, spo2: 96, af: 35, bz: 110, temp: 36.0, gcs: 15, nrs: 9 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'temp', d: -0.08, lim: -1.5, until: ['kleidung'] },
        { k: 'spo2', d: -0.25, lim: -5 }
      ],
      res: {
        lage: 'Grill ist aus, Spiritusflasche weggestellt. Die Mutter hat ihn mit einem Eimer Wasser gelöscht.',
        ersteindruck: 'Wach, weint, zittert. Blasen und Ruß im Gesicht, Haare und Augenbrauen vorn verbrannt.',
        atemweg: 'Inspiratorischer Stridor, Zunge leicht geschwollen, Ruß im Rachen: Inhalationstrauma!',
        auskult: 'Seitengleich belüftet, inspiratorischer Stridor.',
        o2: { t: 'Sauerstoff 15 l/min über Maske.', fx: { spo2: 2 } },
        adre_neb: { t: 'Adrenalin 4 mg vernebelt: Der Stridor wird etwas leiser.', fx: { spo2: 2 } },
        kleidung: 'Nasse Jeans und T-Shirt entfernt (Festklebendes belassen).',
        waerme: { t: 'Rettungsdecke, warme Decken, RTW vorgeheizt.', fx: { temp: 0.4 } },
        kuehlen: { t: 'Du kühlst weiter.', fx: { temp: -0.5 }, err: 'Keine Kühlung durch den Rettungsdienst: Das Kind kühlt aus.' },
        kuehl_stop: 'Es wird nicht weiter gekühlt.',
        vkof: 'Gesicht / Kopf, Brust und beide Arme: ca. 25–30 % VKOF, Grad 2 und teilweise 3 (weißlicher Grund). Handfläche des Kindes = 1 %.',
        steril: 'Wunden trocken und steril abgedeckt (keine Salben, keine feuchten Kompressen).',
        beruhigen: { t: 'KASPERLE: auf Augenhöhe, Name, Mama bleibt dabei, Kuscheltier geholt. Der Junge wird etwas ruhiger.', fx: { hf: -6, af: -2 } },
        abschirmen: 'Der Vater wird eingebunden: Er holt das Kuscheltier und hält die Hand seines Sohnes.',
        esketamin_nasal: { t: 'Esketamin nasal (1 mg/kg, ca. 30 mg) über MAD.', fx: { nrs: -5, hf: -6 } },
        esketamin: { t: 'Esketamin i.v.', fx: { nrs: -5 } },
        fentanyl: { t: 'Fentanyl i.v. (gewichtsadaptiert).', fx: { nrs: -3 } },
        midazolam_kind: 'Midazolam zur Kombination mit Esketamin (nach SAA).',
        iv: 'Zugang an unverbrannter Haut (Handrücken).',
        vel: { t: 'VEL 10 ml/kg (ca. 300 ml) in der ersten Stunde.', fx: { hf: -4 } },
        predni: { t: 'Prednisolon gegeben.', err: 'Kein Cortison bei thermischen Verletzungen.' },
        rsi_vorb: 'Intubation vorbereitet: Tubus ID 6,0 mm geblockt (Alter/4 + 3,5), AZV ca. 180 ml (6 ml/kg), AF 15–20/min.',
        nachalarm: 'RTH nachgefordert: Zentrum für brandverletzte Kinder ist 90 km entfernt. Landeplatz ohne Hindernisse einweisen.',
        voranmeldung: 'Bettennachweis über die Leitstelle: Brandverletztenzentrum für Kinder angefragt.',
        sampler: 'Mutter: S: Schmerzen, Kältezittern. A: keine. M: keine. P: gesund, ca. 30 kg. L: Mittag. E: Spiritus in die Glut gespritzt, Stichflamme. R: –'
      },
      events: [
        { t: 6, text: 'Die Stimme des Jungen wird heiser, der Stridor lauter.' }
      ],
      score: [
        { l: 'Inhalationstrauma erkannt', any: ['atemweg'], pts: 3, by: 2, why: 'Stridor, Zungenschwellung, Ruß: Die Schwellung nimmt zu – frühe Atemwegssicherung durch den Notarzt.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: '' },
        { l: 'Nasse Kleidung entfernt, Wärmeerhalt', all: ['kleidung', 'waerme'], pts: 2, why: 'Auskühlung verschlechtert die Prognose.' },
        { l: 'VKOF abgeschätzt', any: ['vkof'], pts: 2, why: 'Kinder ab 10 % VKOF ins Zentrum.' },
        { l: 'Wunden steril & trocken', any: ['steril'], pts: 1, why: '' },
        { l: 'Analgesie', any: ['esketamin_nasal', 'esketamin', 'fentanyl'], pts: 2, by: 8, why: 'Nasal über MAD geht ohne Zugang.' },
        { l: 'Kind und Vater betreut', any: ['beruhigen', 'abschirmen'], pts: 1, why: 'KASPERLE; Vater ernst nehmen und einbinden, nicht als Störfaktor behandeln.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 2, why: '' },
        { l: 'RTH / Zielklinik organisiert', any: ['nachalarm', 'voranmeldung'], pts: 1, why: '' },
        { l: 'Keine Kühlung, kein Cortison', none: ['kuehlen', 'predni'], pts: 1, why: '' }
      ],
      dx: { opts: ['Verbrennung ca. 25–30 % VKOF mit Inhalationstrauma', 'Verbrühung ohne Atemwegsbeteiligung', 'Pseudokrupp', 'Anaphylaxie', 'Isolierte CO-Vergiftung'], ok: 0, pts: 3 },
      target: 'verbrennung', targetPts: 3,
      teach: [
        'Größte Gefahr: das Inhalationstrauma (thermisch / chemisch) mit zunehmender Atemwegsschwellung.',
        'Handregel: Handfläche inkl. Finger des Patienten = 1 % KOF. Grad 1 zählt nicht mit.',
        'Kinder ab 10 % VKOF in ein spezialisiertes Zentrum.',
        'Nasse Kleidung entfernen, Wärmeerhalt. Keine Kühlung, keine Salben, kein Cortison.',
        'Volumen: Kinder max. 10 ml/kg in der ersten Stunde (BPR 2025).',
        'Tubus Kind: geblockt Alter/4 + 3,5 (hier 6,0). KASPERLE: Kontakt, Ablenkung, Selbstkontrolle, Personen, Erklären, Reaktionen akzeptieren, Lieblingsspielzeug, Ermutigen.'
      ],
      bpr: {
        t: 'Verbrennung im Kindesalter mit Inhalationstrauma', src: PT('5.9'), s: '',
        zeichen: ['Stridor, Heiserkeit, Ruß im Rachen, versengte Haare', 'Verbrennung Grad 2–3, ca. 25–30 % VKOF', 'Kältezittern'],
        vorgehen: ['Atemweg: O₂, ggf. Adrenalin vernebeln, frühe Intubation durch den Notarzt', 'nasse Kleidung entfernen, Wärmeerhalt, steril-trocken abdecken', 'Analgesie (Esketamin nasal / i.v.), VEL 10 ml/kg/h', 'RTH, Zentrum für brandverletzte Kinder'],
        cave: ['Keine Kühlung durch den Rettungsdienst.', 'Kein Cortison.', 'Kind nicht von den Eltern trennen.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
