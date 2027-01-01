/* Fall nach „Prüfungstrainer Notfallsanitäter“, Kap. 6 „Trainingsfälle für die praktische Prüfung“ (Fall 6.3 „Atemnot“).
 * Der Prüfungstrainer (2018) gibt nur Szene, Befunde und Kompetenzerwartungen vor – Vorgehen und Dosierungen
 * hier nach SAA/BPR 2025 (BPR Sepsis, BPR Bronchialobstruktion, SAA Sauerstoff). Für die App umgeschrieben.
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const NEW = [
    // ===================================================================== 6.3
    {
      id: 'pflegeheim', title: 'Montagmorgen im Pflegeheim', cat: 'Atmung', level: 3,
      alarm: 'RTW 1/83-1 (NEF in anderem Einsatz gebunden): Pflegeheim, weiblich, 80 Jahre, Atemnot und Vigilanzminderung.',
      scene: 'Die Pflegerin bringt euch mit dem großen Aufzug in ein ordentliches Einzelzimmer. Die alte Dame liegt flach auf dem Rücken im Bett und reagiert nicht, als ihr hereinkommt. Sie atmet schnell, die Lippen sind leicht bläulich, die Haut wirkt grau und faltig.',
      start: { etco2: 48, hf: 137, rrs: 150, rrd: 90, spo2: 88, af: 32, bz: 196, temp: 39.2, gcs: 13, nrs: 0 },
      evm: [3, 4, 6],   // GCS 13 = E3 V4 M6 (Fahrplan 28)
      rhythm: 'afib', ekg12: 'normal', normal: { spo2: [88, 100] }, ziel: { spo2: [88, 92] },
      drift: [
        { k: 'spo2', d: -0.4, lim: -5, until: ['o2nasal', 'vernebler', 'o2'] },
        { k: 'rrs', d: -1.2, lim: -30, until: ['vel', 'druckinf'] },
        { k: 'gcs', d: -0.15, lim: -2, until: ['o2nasal', 'vernebler'] }
      ],
      res: {
        lage: 'Einsatzstelle sicher. Zimmer unauffällig, großer Aufzug für die Trage. Die Pflegerin bleibt da und kennt die Bewohnerin.',
        ersteindruck: 'Reagiert nicht auf euer Eintreten, atmet schnell, Lippen leicht bläulich, Haut grau und trocken.',
        atemweg: 'Atemweg frei. Mundschleimhaut und Zunge sehr trocken.',
        auskult: 'Rechts oben grobblasige Rasselgeräusche. Über beiden Lungen exspiratorisches Giemen, verlängertes Exspirium.',
        haut: 'Blass, warm und trocken, stehende Hautfalten am ganzen Körper. Rekapillarisierung 2–3 s. Halsvenen nicht gestaut.',
        puls: 'Radialispuls schnell, unregelmäßig, mäßig gefüllt – weniger Pulsschläge als Herzaktionen am Monitor (Pulsdefizit).',
        monitor: 'Monitor: absolute Arrhythmie mit schmalen Kammerkomplexen, Frequenz um {hf}/min.',
        ekg12: '12-Kanal-EKG: Tachyarrhythmia absoluta bei Vorhofflimmern, schmale QRS-Komplexe, keine ST-Hebungen.',
        pupillen: 'Pupillen isokor, Lichtreaktion prompt.',
        neuro: 'Keine Lähmungen, Sensibilität und Motorik seitengleich.',
        befast: 'BE-FAST unauffällig: kein Hinweis auf Schlaganfall.',
        bz: 'Blutzucker {bz} mg/dl.',
        temp: 'Temperatur {temp} °C.',
        sampler: 'Pflegerin: S: Luftnot seit etwa 1 Stunde, steht heute nicht auf. A: keine bekannt. M: Salbutamol-Spray, Tiotropium, Metformin, Metoprolol, ein Magnesium-/Kalium-Präparat. P: COPD, Vorhofflimmern, Diabetes Typ 2, Bluthochdruck. L: Abendessen gestern 18 Uhr, heute nichts gegessen, kaum getrunken. E: hat gestern Abend schon gehustet. R: siehe Medikamente.',
        bodycheck: 'Am ganzen Körper Zeichen der Austrocknung. Keine Verletzungen, keine Druckgeschwüre, keine Beinschwellung.',
        o2nasal: { t: 'Sauerstoff 2 l/min über Nasenbrille. Die Sättigung steigt langsam.', fx: { spo2: 4 } },
        vernebler: { t: 'Verneblermaske mit niedrigem Sauerstofffluss.', fx: { spo2: 3 } },
        o2: { t: 'Sauerstoff 10 l/min über Maske. Die Sättigung steigt rasch, die Patientin wird aber schläfriger.', fx: { spo2: 9, gcs: -2, af: -5, etco2: 10 }, warn: 'COPD mit Hyperkapnierisiko: angepasste O₂-Gabe, Ziel-SpO₂ 88–92 % (nicht 92–96 % wie sonst im BPR Sepsis).' },
        kapno: 'etCO₂ über Nasenbrille {etco2} mmHg – CO₂ wird zurückgehalten (COPD).',
        ohl: { t: 'Oberkörper hochgelagert, Kopf gestützt.', fx: { spo2: 2, af: -2 } },
        schocklage: { t: 'Beine hoch, Oberkörper flach. Die Atemnot nimmt zu.', fx: { spo2: -3, af: 3 }, err: 'Bei Atemnot nicht flach lagern – Oberkörper hoch.' },
        beruhigen: 'Du sprichst langsam, laut und deutlich von vorne (Hörgerät liegt auf dem Nachttisch) und erklärst jeden Schritt. Die Pflegerin hält ihre Hand.',
        iv: 'Venöser Zugang – die Venen sind durch die Austrocknung schlecht gefüllt.',
        vel: { t: 'VEL 500 ml zügig, danach Re-Evaluation von Lunge, Halsvenen und Kreislauf.', fx: { hf: -8, rrs: 6 } },
        druckinf: { t: 'VEL als Druckinfusion.', fx: { hf: -8, rrs: 8 }, warn: 'Hochbetagte Herzpatientin: Volumen angepasst in 500-ml-Schritten mit Re-Evaluation (Lunge, Halsvenen), nicht im Schwall.' },
        blutentnahme: 'Blut abgenommen; Blutkulturen nach Absprache mit Notarzt / Klinik.',
        salbu: { t: 'Salbutamol vernebelt. Das Giemen wird etwas leiser, die Herzfrequenz steigt.', fx: { hf: 10, spo2: 1 }, warn: 'SAA Salbutamol: Kontraindikation symptomatische Tachykardie / Tachyarrhythmie – hier absolute Arrhythmie mit 137/min. Nutzen und Risiko mit dem Notarzt abwägen; die Obstruktion ist nicht das Hauptproblem.' },
        ipra: { t: 'Ipratropium vernebelt.', fx: { hf: 4, spo2: 1 }, warn: 'SAA Ipratropium: Kontraindikation symptomatische Tachykardie / Tachyarrhythmie.' },
        predni: 'Prednisolon 80 mg i.v. (SAA: Bronchialobstruktion, Pat. > 12 Jahre).',
        cpap: { t: 'NIV-Maske angesetzt. Die Patientin wird unruhig und zieht an der Maske.', warn: 'SAA CPAP/NIV: Kontraindikation unkooperativer Patient / Intoleranz der Maske. Bei Somnolenz und Exsikkose zuerst Ursachen behandeln; Eskalation durch den Notarzt.' },
        metoprolol: { t: 'Metoprolol 2 mg i.v. Der Blutdruck fällt.', fx: { rrs: -20, hf: -10 }, err: 'SAA Metoprolol nur bei STEMI/OMI mit tachykardem Vorhofflimmern. Hier ist die hohe Frequenz Folge von Fieber, Sepsis und Volumenmangel – Betablockade nimmt die Kompensation.' },
        kardioversion: { t: 'Kardioversion vorbereitet.', err: 'SAA Kardioversion nur bei kardial bedingter Tachykardie mit Instabilität UND Bewusstlosigkeit. Hier: Bedarfstachykardie bei Sepsis und Exsikkose.' },
        amiodaron: { t: 'Amiodaron aufgezogen.', err: 'Amiodaron ist in der SAA nur zur Reanimation (refraktäres Kammerflimmern / pulslose VT) freigegeben.' },
        furosemid: { t: 'Furosemid aufgezogen.', err: 'SAA Furosemid: Kontraindikation Hypovolämie / schwergradige Dehydratation. Kein Lungenödem (Halsvenen flach, Rasselgeräusche nur rechts oben).' },
        trinken: { t: 'Du reichst ihr ein Glas Wasser. Sie verschluckt sich und hustet.', fx: { spo2: -2 }, err: 'Somnolente Patientin: Aspirationsgefahr – nichts zu trinken geben.' },
        paracetamol: { t: 'Paracetamol 1 g als Kurzinfusion.', fx: { temp: -0.4 } },
        na: 'Leitstelle: Das NEF ist gebunden. Ein Notarzt aus dem Nachbarbereich ist alarmiert, Eintreffen in ca. 20 Minuten – ggf. Rendezvous auf dem Weg.',
        voranmeldung: 'Klinik mit Notaufnahme und Intensivstation vorangemeldet: V.a. Sepsis bei Pneumonie, COPD, Tachyarrhythmie, Exsikkose, Diabetikerin unter Metformin.'
      },
      events: [
        { t: 5, text: 'Die Patientin hustet und bringt zähen, gelb-grünen Schleim hervor.' },
        { after: 'o2', d: 3, text: 'Die Patientin antwortet nur noch verlangsamt und schläft immer wieder ein.' },
        { after: 'vel', d: 3, text: 'Die Haut ist etwas besser durchblutet, die Herzfrequenz sinkt leicht.' }
      ],
      score: [
        { l: 'Auskultation', any: ['auskult'], pts: 2, by: 5, why: 'Rasselgeräusche rechts oben (Pneumonie) und Giemen (COPD) – zwei Probleme auf einmal.' },
        { l: 'Angepasste O₂-Gabe (Ziel 88–92 %)', any: ['o2nasal', 'vernebler'], pts: 2, by: 5, why: 'COPD mit Hyperkapnierisiko: niedrig dosiert, SpO₂ 88–92 % reicht.' },
        { l: 'Keine hochdosierte O₂-Maske', none: ['o2'], pts: 1, why: 'Hohe O₂-Gaben können bei COPD zur CO₂-Narkose führen.' },
        { l: 'Sepsis-Screening (qSOFA / NEWS2)', any: ['qsofa', 'news2'], pts: 2, why: 'qSOFA 2 (AF ≥ 22, GCS < 15) bei Infektverdacht → BPR Sepsis.' },
        { l: 'Temperatur und Blutzucker', all: ['temp', 'bz'], pts: 2, why: 'Fieber 39,2 °C als Infektzeichen; Diabetikerin mit Vigilanzminderung → BZ.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 1, why: 'Absolute Arrhythmie bei Vorhofflimmern, kein STEMI.' },
        { l: 'Zugang + angepasste VEL', all: ['iv', 'vel'], pts: 2, why: 'Exsikkose und Sepsis: VEL in 500-ml-Schritten mit Re-Evaluation, Ziel MAP ≥ 65 mmHg.' },
        { l: 'Keine Frequenzsenkung', none: ['metoprolol', 'kardioversion', 'amiodaron'], pts: 2, why: 'Bedarfstachykardie: Ursache behandeln (O₂, Volumen), nicht die Frequenz.' },
        { l: 'Oberkörper hoch', any: ['ohl'], pts: 1, why: 'Atemnot: aus der flachen Rückenlage aufsetzen.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 4, why: 'Vigilanzminderung, SpO₂ 88 %, Sepsisverdacht – auch wenn das eigene NEF gebunden ist.' },
        { l: 'Voranmeldung', any: ['voranmeldung'], pts: 1, why: 'Verdacht „Sepsis“ klar benennen.' }
      ],
      dx: { opts: ['Sepsis bei Pneumonie mit infektexazerbierter COPD, Exsikkose und Tachyarrhythmie', 'Kardiales Lungenödem bei Tachyarrhythmie', 'Asthmaanfall', 'Lungenarterienembolie', 'Hyperglykämische Entgleisung als alleinige Ursache'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Alte Patienten haben oft mehrere Probleme gleichzeitig: hier Pneumonie (Fieber, Rasselgeräusche rechts oben) mit Sepsis (qSOFA 2), COPD-Obstruktion, Exsikkose und Tachyarrhythmie bei Vorhofflimmern.',
        'Sauerstoff: BPR Sepsis nennt Ziel-SpO₂ 92–96 %; bei COPD mit Hyperkapnierisiko gilt 88–92 % (SAA Sauerstoff) – niedrig dosiert titrieren und die Vigilanz beobachten.',
        'Die hohe Frequenz ist eine Bedarfstachykardie (Fieber, Volumenmangel): Ursachen behandeln. SAA: Metoprolol nur bei STEMI/OMI, Kardioversion nur mit Bewusstlosigkeit, Amiodaron nur zur Reanimation.',
        'Salbutamol und Ipratropium haben in der SAA die Kontraindikation „symptomatische Tachykardie / Tachyarrhythmie“ – bei 137/min kritisch abwägen; Prednisolon 80 mg i.v. ist möglich.',
        'Volumen bei Hochbetagten in 500-ml-Schritten mit Re-Evaluation (Lunge, Halsvenen). Metformin plus Austrocknung / Sepsis: Gefahr der Laktatazidose (Klinik informieren).',
        'NEF gebunden: Notarzt trotzdem nachfordern und abwägen, ob ein Rendezvous auf dem Weg in die nahe Klinik (10 min) schneller ist als Warten.',
        'Kommunikation: Hör- und Sehminderung beachten, langsam und deutlich sprechen, Pflegekraft für Fremdanamnese einbinden.',
        'Prüfungstrainer 2018 (Trainingsfall 6.3) gibt nur Befunde und Kompetenzen vor – das Vorgehen hier folgt SAA/BPR 2025.'
      ],
      bpr: {
        t: 'Sepsis bei Pneumonie (mit COPD, Exsikkose, Tachyarrhythmie)', src: 'Prüfungstrainer (Trainingsfall 6.3 „Atemnot“) / SAA/BPR 2025', s: '157–158',
        zeichen: ['Fieber 39,2 °C, Tachypnoe, Somnolenz (qSOFA 2)', 'Rasselgeräusche rechts oben, Giemen, verlängertes Exspirium', 'stehende Hautfalten, trockene Schleimhäute', 'absolute Arrhythmie 137/min, kein STEMI'],
        vorgehen: ['Oberkörper hoch, angepasste O₂-Gabe (COPD: SpO₂ 88–92 %)', 'qSOFA / NEWS2, Temperatur, BZ, 12-Kanal-EKG', 'Zugang, VEL angepasst (Ziel MAP ≥ 65 mmHg), Re-Evaluation', 'Notarzt nachfordern (NEF gebunden: Rendezvous erwägen)', 'Voranmeldung „Sepsis“, Klinik mit Intensivstation'],
        cave: ['Keine Frequenzsenkung bei Bedarfstachykardie.', 'Beta-Sympathomimetika bei Tachyarrhythmie kritisch (SAA-KI).', 'Kein Furosemid bei Exsikkose.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
