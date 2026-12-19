/* Kinder-Fälle (Fahrplan Schritt 13): Kinder-Trauma und Vergiftung beim Kleinkind.
 * Quellen: SAA/BPR 2025 (BPR Polytrauma S. 153–154, BPR Intoxikation S. 141–142; SAA VEL, Tranexamsäure,
 * Esketamin, Fentanyl, Ibuprofen, Naloxon), Prüfungswissen Kap. 4 (Abdominaltrauma, S. 174–175) und
 * Kap. 5.6 (Pädiatrisches Trauma, S. 205), Kompendium Krankheitsbilder (Naloxon-HWZ, S. 36).
 * Prüfungswissen nennt beim Kind 20 ml/kg VEL in 10 min (max. 40 ml/kg) – hier gilt die SAA VEL (≤ 12 J.: 10 ml/kg, Repetition).
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const SCHULKIND = { hf: [70, 120], rrs: [90, 120], af: [18, 25], spo2: [94, 100], gcs: [15, 15], bz: [70, 180], temp: [36, 38] };
  const KLEINKIND = { hf: [90, 150], rrs: [80, 120], af: [20, 35], spo2: [94, 100], gcs: [15, 15], bz: [70, 180], temp: [36, 38] };
  const NEW = [
    // ===================================================================== Kinder-Trauma
    {
      id: 'lenker', title: 'Mit dem Fahrrad aus der Einfahrt', cat: 'Pädiatrie', level: 3,
      normal: SCHULKIND, kg: 24,
      alarm: 'RTW 1/83-1 + NEF: Wohnstraße, Kind 7 Jahre, mit dem Fahrrad von Pkw erfasst, ansprechbar.',
      scene: 'Ein Junge (ca. 24 kg) sitzt mit Helm am Bordstein, das Fahrrad mit verdrehtem Lenker liegt vor einem Pkw. Er hält sich mit beiden Händen den Bauch und sagt kaum etwas. Die Fahrerin weint: „Er kam aus der Einfahrt geschossen, ich war vielleicht mit 30 unterwegs!“',
      start: { hf: 132, rrs: 100, rrd: 66, spo2: 97, af: 28, bz: 118, temp: 36.4, gcs: 15, nrs: 7 },
      evm: [4, 5, 6],
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'rrs', d: -1.2, lim: -30 },
        { k: 'hf', d: 1, lim: 28 },
        { k: 'gcs', d: -0.15, lim: -2, until: ['vel'] },
        { k: 'temp', d: -0.05, lim: -1, until: ['waerme'] }
      ],
      res: {
        lage: 'Polizei sperrt die Straße. Ein verletztes Kind; die Fahrerin ist unverletzt, aber aufgelöst. Mechanismus: Radfahrer von Pkw erfasst (BPR Polytrauma: an schwere Verletzungen denken).',
        ersteindruck: 'Kritisch: Der Junge ist auffällig still und blass – nach einem Unfall ist ein ruhiges, blasses Kind ein Warnzeichen.',
        atemweg: 'Atemweg frei, er antwortet leise in kurzen Sätzen.',
        hws: 'Kollegin stabilisiert die HWS manuell. Der Junge gibt keine Nackenschmerzen an.',
        stiffneck: 'HWS-Orthese in Kindergröße angelegt.',
        af: 'Atemfrequenz {af}/min – für 7 Jahre erhöht.',
        auskult: 'Seitengleich belüftet, keine Rasselgeräusche. Thorax stabil, keine Prellmarken.',
        o2: { t: 'Sauerstoff über Maske (bedarfsgerecht nach BPR Polytrauma).', fx: { spo2: 1 } },
        haut: 'Blass, Hände und Füße kühl, Rekapillarisierung 3 s.',
        puls: 'Radialispuls schwach und schnell: {hf}/min.',
        bodycheck: 'Kopf: Helm intakt, keine Prellmarke. Thorax stabil. Abdomen: runde Prellmarke im linken Oberbauch (Lenkerende), Abwehrspannung und Druckschmerz links oben. Becken stabil. Schürfwunde am rechten Knie. Er klagt über Schmerzen in der linken Schulter, die selbst unverletzt ist.',
        opqrst: 'O: seit dem Aufprall. P: jede Bewegung tut weh. Q: dumpf. R: zieht in die linke Schulter (Kehr-Zeichen). S: NRS {nrs}. T: zunehmend.',
        sampler: 'Mutter (kommt dazu): S: Bauch- und Schulterschmerz, Übelkeit. A: keine. M: keine. P: gesund, 24 kg. L: Mittagessen vor 2 h. E: beim Aufprall mit dem Bauch auf das Lenkerende. R: –',
        iv: 'Venöser Zugang (22 G) am Handrücken nach zwei Versuchen – die Venen sind eng gestellt.',
        io: 'Intraossärer Zugang an der proximalen Tibia links.',
        vel: { t: 'VEL 240 ml (10 ml/kg) als Bolus. Die Herzfrequenz sinkt etwas, die Rekapillarisierung wird besser.', fx: { rrs: 10, rrd: 6, hf: -10, gcs: 1 } },
        txa: 'Tranexamsäure 360 mg (15 mg/kg) als Kurzinfusion über 15 min.',
        esketamin_nasal: { t: 'Esketamin nasal 24 mg (1 mg/kg) über MAD. Der Junge entspannt sich etwas.', fx: { nrs: -4 } },
        esketamin: { t: 'Esketamin i.v. (0,125 mg/kg = 3 mg). Der Schmerz lässt nach.', fx: { nrs: -4 } },
        fentanyl_nasal: { t: 'Fentanyl nasal 48 µg (2 µg/kg).', fx: { nrs: -3 } },
        fentanyl: { t: 'Fentanyl i.v. gewichtsadaptiert (max. 2 µg/kg).', fx: { nrs: -3 } },
        ibuprofen: { t: 'Ibuprofen gegeben.', err: 'SAA Ibuprofen: Kontraindikation bei aktiver Blutung bzw. erhöhter Blutungsgefahr – hier Verdacht auf innere Blutung.' },
        paracetamol: { t: 'Paracetamol gegeben, der Schmerz bleibt stark.', warn: 'Bei starken Schmerzen nach Trauma reicht Paracetamol nicht – Esketamin (nasal) oder Fentanyl nach SAA.' },
        trinken: { t: 'Er trinkt einen Schluck Wasser.', err: 'Nichts zu trinken bei Verdacht auf innere Verletzung: Erbrechen/Aspiration, und er braucht womöglich bald eine Narkose.' },
        waerme: { t: 'Kleidung nach der Untersuchung aufgeschnitten, Rettungsdecke und Decken, RTW vorgeheizt.', fx: { temp: 0.3 } },
        vakuum: 'Achsengerecht mit der Schaufeltrage in die Vakuummatratze.',
        schocklage: 'Flach gelagert in der Vakuummatratze.',
        beruhigen: { t: 'Du erklärst ihm kindgerecht, was du machst; die Mutter hält seine Hand.', fx: { hf: -3 } },
        abschirmen: 'Die Fahrerin wird von der Polizei betreut, die Mutter bleibt beim Kind.',
        voranmeldung: 'Schockraum eines Traumazentrums mit Kinderchirurgie voranmeldet: 7 J., Lenkertrauma, V.a. Milzverletzung, Schockzeichen.',
        nachalarm: 'Kein zusätzliches Rettungsmittel nötig – das NEF ist mitalarmiert, die Kinderchirurgie ist 15 min entfernt.',
        ekg12: '12-Kanal-EKG: Sinustachykardie, sonst unauffällig.'
      },
      events: [
        { t: 5, text: 'Der Junge flüstert: „Mir ist so komisch …“ und wird noch blasser.' },
        { t: 12, text: 'Er wird schläfrig und antwortet nur noch verzögert. Kinder halten den Kreislauf lange – und dekompensieren dann plötzlich.', unless: ['vel'] },
        { t: 9, text: 'Die Mutter: „Er hatte doch den Helm auf – dann ist doch nichts passiert, oder?“' }
      ],
      score: [
        { l: 'HWS manuell stabilisiert', any: ['hws', 'stiffneck'], pts: 1, by: 4, why: 'Mechanismus Radfahrer gegen Pkw: HWS-Trauma bis zum Ausschluss annehmen (BPR Polytrauma).' },
        { l: 'Kreislauf beurteilt (Rekapillarisierung, Puls)', all: ['haut', 'puls'], pts: 2, by: 6, why: 'Beim Kind sind Tachykardie und verlängerte Rekapillarisierung die frühen Schockzeichen – der Blutdruck fällt erst spät.' },
        { l: 'Abdomen untersucht (IAPPF: Palpation)', any: ['ab_pa'], pts: 1, by: 10, why: 'Abwehrspannung links oben + Schulterschmerz links (Kehr-Zeichen) = V.a. Milzverletzung: Load and go, Traumazentrum mit Kinderchirurgie.' },
        { l: 'Prellmarke im Oberbauch gefunden (Inspektion / Bodycheck)', any: ['ab_i', 'bodycheck'], pts: 2, by: 8, why: 'Lenkerende im Bauch: kleine Prellmarke, große innere Verletzung (Milz, Leber, Pankreas).' },
        { l: 'Monitoring (EKG, SpO₂, RR)', all: ['monitor', 'spo2', 'rr'], pts: 1, by: 10, why: '' },
        { l: 'Zugang i.v. oder i.o.', any: ['iv', 'io'], pts: 1, by: 14, why: 'Gelingt beim Kind im Schock kein schneller i.v.-Zugang, früh i.o.' },
        { l: 'VEL gewichtsbezogen', any: ['vel'], pts: 2, by: 16, why: 'SAA VEL: ≤ 12 Jahre 10 ml/kg i.v. (hier 240 ml), Repetition nach Kreislauf. Prüfungswissen nennt 20 ml/kg – es gilt die SAA.' },
        { l: 'Tranexamsäure', any: ['txa'], pts: 1, why: 'SAA Tranexamsäure: 15 mg/kg (max. 1 g) als Kurzinfusion bei Blutung nach schwerem Trauma im hämorrhagischen Schock – keine Anwendung unter 6 Jahren.' },
        { l: 'Analgesie', any: ['esketamin_nasal', 'fentanyl_nasal', 'esketamin', 'fentanyl'], pts: 2, by: 18, why: 'Nasal ohne Zugang: Esketamin 1 mg/kg (ab 10 kg) oder Fentanyl 2 µg/kg (ab 21 kg).' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 1, why: 'Kinder kühlen schneller aus (relativ große Körperoberfläche); Hypothermie verschlechtert die Gerinnung.' },
        { l: 'Traumazentrum voranmeldet', any: ['voranmeldung'], pts: 1, why: 'Zuweisung nach regionalem Konzept, beim Kind möglichst mit Kinderchirurgie.' },
        { l: 'Kein Ibuprofen, nichts zu trinken', none: ['ibuprofen', 'trinken'], pts: 1, why: 'Ibuprofen ist bei Blutung kontraindiziert; Nüchternheit wegen möglicher Narkose.' }
      ],
      dx: { opts: ['Stumpfes Bauchtrauma mit V.a. Milzverletzung, kompensierter hämorrhagischer Schock', 'Isolierte Schulterprellung links', 'Rippenserienfraktur mit Pneumothorax', 'Schädel-Hirn-Trauma mit beginnender Eintrübung', 'Akute Appendizitis'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        'Lenkertrauma: Das Lenkerende hinterlässt eine kleine Prellmarke, darunter oft schwere Verletzungen von Milz, Leber oder Pankreas. Linker Schulterschmerz = Kehr-Zeichen (Milz).',
        'Kinder kompensieren Volumenverluste lange über Tachykardie und Vasokonstriktion. Der Blutdruck fällt spät und dann abrupt – ein stilles, blasses Kind nach Unfall ist kritisch.',
        'Volumen nach SAA VEL: ≤ 12 Jahre 10 ml/kg i.v., Repetition nach Kreislauf. Prüfungswissen (Lehrbuch): 20 ml/kg in 10 min, max. 40 ml/kg; permissive Hypotension ist beim Kind nicht belegt.',
        'Tranexamsäure 15 mg/kg (max. 1 g), erst ab 6 Jahren. Kein Ibuprofen bei Blutung.',
        'Analgesie ohne Zugang: Esketamin nasal 1 mg/kg (ab 10 kg) oder Fentanyl nasal 2 µg/kg (ab 21 kg).',
        'BPR Polytrauma: Radfahrer angefahren = Mechanismus für schwere Verletzungen. Wärmeerhalt (Kinder kühlen schnell aus), Traumazentrum mit Kinderchirurgie voranmelden.'
      ],
      bpr: {
        t: 'Stumpfes Bauchtrauma beim Kind (Lenkertrauma)', src: 'Prüfungswissen Kap. 4/5.6; SAA/BPR 2025 – BPR Polytrauma', s: '153–154',
        zeichen: ['stilles, blasses Kind, Tachykardie, Rekapillarisierung > 2 s', 'Prellmarke im Oberbauch, Abwehrspannung', 'Schulterschmerz links (Kehr-Zeichen)', 'Blutdruck anfangs noch normal'],
        vorgehen: ['<c>ABCDE, HWS-Stabilisierung', 'Zugang i.v. / früh i.o., VEL 10 ml/kg, Repetition nach Kreislauf', 'Tranexamsäure 15 mg/kg (ab 6 J.)', 'Analgesie nasal (Esketamin / Fentanyl)', 'Wärmeerhalt, Vakuummatratze, Traumazentrum mit Kinderchirurgie'],
        cave: ['Normaler Blutdruck schließt beim Kind keinen Schock aus.', 'Kein Ibuprofen bei Blutung.', 'Nichts trinken lassen.']
      }
    },
    // ===================================================================== Vergiftung Kleinkind
    {
      id: 'kindopioid', title: 'Der Zweijährige lässt sich nicht wecken', cat: 'Pädiatrie', level: 3,
      normal: KLEINKIND, kg: 12,
      alarm: 'RTW 1/83-1: Wohnung, Kind 2 Jahre, „schläft so komisch, lässt sich nicht richtig wecken“.',
      scene: 'Die Mutter hält einen schlaffen Jungen (ca. 12 kg) auf dem Arm. Er atmet langsam und schnarchend, die Lippen sind bläulich. Die Oma ist zu Besuch; im Wohnzimmer steht ihre Handtasche offen auf dem Sofa, auf dem Teppich liegen Bonbons und Papierschnipsel.',
      start: { hf: 88, rrs: 78, rrd: 44, spo2: 84, af: 8, bz: 96, temp: 36.5, gcs: 7, nrs: 0 },
      evm: [1, 2, 4],
      rhythm: 'brady', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -1.5, lim: -14, until: ['beutel', 'naloxon'] },
        { k: 'hf', d: -1, lim: -15, until: ['beutel', 'naloxon'] }
      ],
      res: {
        lage: 'Keine Gefahr für euch. Die Oma kommt aufgeregt aus der Küche.',
        ersteindruck: 'Kritisch: Kind kaum erweckbar, langsame schnarchende Atmung, bläuliche Lippen.',
        atemweg: 'Schnarchende Atmung – die Zunge verlegt den Atemweg teilweise. Mund leer, kein Fremdkörper.',
        esmarch: { t: 'Kopf in Neutralposition (Kleinkind nicht überstrecken), Esmarch-Handgriff: Die Atmung wird freier.', fx: { spo2: 3 } },
        absaugen: 'Etwas Speichel abgesaugt, keine Tablettenreste.',
        guedel: 'Guedeltubus wird toleriert – die Schutzreflexe sind abgeschwächt.',
        af: 'Atemfrequenz {af}/min, flach – für ein Kleinkind viel zu langsam (normal etwa 20–35/min).',
        auskult: 'Seitengleich, abgeschwächt durch die flache Atmung. Keine Rasselgeräusche.',
        beutel: { t: 'Beutel-Masken-Beatmung mit Kindermaske und O₂, der Thorax hebt sich gut.', fx: { spo2: 12, hf: 15 } },
        o2: { t: 'O₂ über Kindermaske – bei 8 flachen Atemzügen pro Minute kommt wenig an.', fx: { spo2: 3 }, warn: 'Bei Bradypnoe reicht O₂ allein nicht: assistiert mit Beutel und Maske beatmen (BPR Basismaßnahmen / SAA Naloxon: primäre Maßnahmen).' },
        pupillen: 'Pupillen beidseits stecknadelkopfgroß, kaum Lichtreaktion.',
        haut: 'Blass, Lippen zyanotisch, Rekapillarisierung 2 s.',
        bodycheck: 'Keine Verletzungen, keine Prellmarken. Weiße Krümel im Mundwinkel und am Pullover.',
        asservieren: 'In Omas Handtasche: Oxycodon 20 mg retard (gegen Rückenschmerzen). Im Blister fehlen 2 Tabletten, eine angelutschte Tablette liegt unter dem Sofa. Packung kommt mit in die Klinik.',
        sampler: 'Mutter: S: seit ca. 40 min „müde“, dann nicht mehr richtig wach. A: keine. M: keine. P: gesund, 12 kg. L: Brei vor 2 h. E: hat allein im Wohnzimmer gespielt, Omas Tasche stand offen. R: –',
        giftnotruf: 'Giftnotruf: Bei 12 kg ist schon eine Tablette Oxycodon 20 mg retard lebensbedrohlich. Die Retard-Form wirkt viele Stunden – nach Naloxon kann die Atemdepression wiederkehren. Stationäre Überwachung mit Monitoring.',
        iv: 'Venöser Zugang am Handrücken nach mehreren Versuchen.',
        io: 'Intraossärer Zugang an der proximalen Tibia.',
        naloxon: { t: 'Naloxon 0,12 mg (0,01 mg/kg) langsam i.v. Nach 1–2 min atmet der Junge tiefer und beginnt zu weinen.', fx: { af: 14, spo2: 8, gcs: 5, hf: 20, rrs: 8 } },
        glukose: { t: 'Glucose gegeben.', warn: 'BZ ist normal – Glucose ist hier nicht indiziert.' },
        trinken: { t: 'Du versuchst, ihm Wasser einzuflößen.', err: 'Bei Bewusstseinsstörung nichts oral geben und kein Erbrechen auslösen – Aspirationsgefahr.' },
        seitenlage: { t: 'Stabile Seitenlage.', warn: 'Bei Bradypnoe mit SpO₂ unter 90 % zuerst Atemweg und Beatmung; Seitenlage erst bei ausreichender Spontanatmung.' },
        beruhigen: 'Du sprichst ruhig mit Mutter und Oma – keine Vorwürfe, ihr braucht ihre Informationen.',
        abschirmen: 'Die Oma holt ihren Medikamentenplan; die Mutter bleibt beim Kind.',
        voranmeldung: 'Kinderklinik mit Intensivstation voranmeldet: 2 J., 12 kg, Oxycodon-retard-Ingestion, Naloxon gegeben.',
        ekg12: '12-Kanal-EKG: Sinusbradykardie, sonst unauffällig.'
      },
      events: [
        { t: 3, text: 'Die Lippen werden grau, die Atempausen länger.', unless: ['beutel', 'naloxon'] },
        { t: 8, text: 'Die Mutter: „Kann er nicht einfach hier ausschlafen? Er ist doch nur müde.“' },
        { after: 'naloxon', d: 12, text: 'Der Junge wird wieder schläfrig, die Atemfrequenz fällt auf 12/min – die Retard-Tablette wirkt länger als Naloxon.' }
      ],
      score: [
        { l: 'Atemweg freigemacht (Neutralposition)', any: ['esmarch', 'atemweg', 'guedel'], pts: 2, by: 3, why: 'Beim Kleinkind Kopf in Neutral- bzw. leichter Schnüffelposition – Überstrecken knickt die weiche Trachea ab.' },
        { l: 'Atemfrequenz gezählt, Monitoring', all: ['af', 'monitor', 'spo2'], pts: 1, by: 5, why: 'AF 8/min ist beim Kleinkind eine schwere Bradypnoe.' },
        { l: 'Beutel-Masken-Beatmung mit O₂', any: ['beutel'], pts: 3, by: 6, why: 'Primäre Maßnahmen (SAA Naloxon): Kommandoatmung, O₂, assistierte Beutel-Masken-Beatmung – vor dem Antidot.' },
        { l: 'Pupillen geprüft (Miosis)', any: ['pupillen'], pts: 2, by: 12, why: 'Opioides Toxidrom: Miosis, Bradypnoe bis Apnoe, Hypotonie und Bradykardie (BPR Intoxikation).' },
        { l: 'Blutzucker gemessen (DD)', any: ['bz'], pts: 1, by: 14, why: 'Bewusstseinsgestörtes Kind: Hypoglykämie immer ausschließen.' },
        { l: 'Zugang i.v. oder i.o.', any: ['iv', 'io'], pts: 1, by: 16, why: '' },
        { l: 'Naloxon gewichtsbezogen titriert', any: ['naloxon'], pts: 3, by: 18, why: 'SAA Naloxon: Kinder 0,01 mg/kg (hier 0,12 mg) alle 2 min, bis Spontanatmung und Schutzreflexe ausreichen; i.m. / nasal mit Dosisanpassung möglich.' },
        { l: 'Beatmung vor Naloxon', after: ['naloxon', 'beutel'], pts: 1, why: 'Erst oxygenieren, dann antagonisieren.' },
        { l: 'Substanz gesichert / Giftnotruf', any: ['asservieren', 'giftnotruf'], pts: 2, by: 20, why: 'BPR Intoxikation: wer, was, wieviel (maximale Menge annehmen), wovon, wann, wie – das Telefonat darf die Erstversorgung nicht verzögern.' },
        { l: 'Nichts oral, keine Glucose ohne Hypoglykämie', none: ['trinken', 'glukose'], pts: 1, why: 'Aspirationsgefahr; BZ normal.' }
      ],
      dx: { opts: ['Opioid-Intoxikation (Oxycodon retard) beim Kleinkind', 'Hypoglykämie', 'Postiktaler Zustand nach Fieberkrampf', 'Schädel-Hirn-Trauma nach unbeobachtetem Sturz', 'Meningitis'], ok: 0, pts: 3 },
      target: 'kinder', targetPts: 3,
      teach: [
        'Opioides Toxidrom (BPR Intoxikation): Miosis, Bradypnoe bis Apnoe, Bewusstseinsminderung, Hypotonie und Bradykardie.',
        'Erst Atemweg und Beatmung (Kleinkind: Kopf in Neutralposition, Beutel-Masken-Beatmung mit O₂), dann Naloxon: SAA Kinder 0,01 mg/kg i.v. alle 2 min titrieren; i.m. und nasal mit Dosisanpassung möglich.',
        'Retard-Opioide, Methadon und Fentanylpflaster wirken viel länger als Naloxon (HWZ 30–60 min): Re-Sedierung droht – immer in die Klinik, nie „zu Hause ausschlafen“.',
        'Beim Kleinkind die maximal mögliche Menge annehmen (BPR Intoxikation: wer, was, wieviel, wovon, wann, wie). Eine einzige Tablette eines starken Opioids kann tödlich sein.',
        'Giftnotruf ja – aber das Telefonat darf die Erstversorgung nicht verzögern. Packung mitnehmen.',
        'Kein Erbrechen auslösen, nichts oral bei Bewusstseinsstörung. BZ immer messen (DD Hypoglykämie).'
      ],
      bpr: {
        t: 'Opioid-Ingestion beim Kleinkind', src: 'SAA/BPR 2025 – BPR Intoxikation, SAA Naloxon; Kompendium Krankheitsbilder S. 36', s: '141–142',
        zeichen: ['kaum erweckbar, GCS 7', 'Bradypnoe 8/min, SpO₂ 84 %', 'Miosis', 'Bradykardie, niedriger Blutdruck'],
        vorgehen: ['Atemweg (Neutralposition), Beutel-Masken-Beatmung mit O₂', 'Zugang i.v. / i.o.', 'Naloxon 0,01 mg/kg, alle 2 min titrieren', 'Substanz asservieren, Giftnotruf', 'Kinderklinik mit Überwachung, Re-Sedierung erwarten'],
        cave: ['Naloxon wirkt kürzer als Retard-Opioide.', 'Kopf beim Kleinkind nicht überstrecken.', 'Nichts oral, kein Erbrechen auslösen.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
