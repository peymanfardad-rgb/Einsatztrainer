/* Klinische Bilder – Paket 1: Herz-Kreislauf & Gefäße (Fahrplan 28 Teil 3). Format: js/klinbilder.js.
 * Grundlage: Krankheitsbilder-Kompendium (data/krankheitsbilder, gegen SAA/BPR 2025 geprüft), Fälle der App, BPR 2025. Karten-id kv-<id>-<n>: n nie ändern. */
window.ET_KV = window.ET_KV || [];
window.ET_KV.push(
  {
    id: 'acs', name: 'Akutes Koronarsyndrom', bereich: 1, kurz: 'STEMI / NSTE-ACS, auch atypisch',
    leit: ['Retrosternaler Druck / Enge > 20 min, Ausstrahlung in Arm, Kiefer, Rücken oder Oberbauch', 'Vegetativ: kaltschweißig, Übelkeit, Angst', 'Frauen, Ältere, Diabetiker: oft atypisch (Oberbauch, Dyspnoe, Schwäche)', '12-Kanal-EKG innerhalb von 10 min: ST-Hebungen in zusammenhängenden Ableitungen = STEMI'],
    dd: ['Lungenarterienembolie', 'Akutes Aortensyndrom', 'Spannungspneumothorax', 'Gastritis / Reflux, Gallenkolik, Pankreatitis'],
    red: ['Hypotonie, Schock, Lungenstauung (kardiogener Schock)', 'Rhythmusstörungen bis Kammerflimmern', 'Inferiorer STEMI: V4R ableiten (Rechtsherzbeteiligung – Vorsicht mit Nitrat)'],
    faelle: ['stemi', 'rechtsherz'], src: 'Krankheitsbild „Akutes Koronarsyndrom“ (Kompendium) · BPR ACS 2025',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Akutes Koronarsyndrom (STEMI inferior)',
        txt: '58 J., männlich, seit 40 Minuten drückender Schmerz hinter dem Brustbein mit Ausstrahlung in den linken Arm, kaltschweißig, Übelkeit. HF 96/min, RR 150/90 mmHg, SpO₂ 95 %. 12-Kanal-EKG: ST-Hebungen in II, III und aVF.',
        falsch: [['Lungenarterienembolie', 'Kein Thromboserisiko, keine Hypoxie – und ST-Hebungen in zusammenhängenden Ableitungen sprechen für einen Infarkt.'], ['Akutes Aortensyndrom', 'Kein reißender, wandernder Schmerz und keine Blutdruck-Seitendifferenz.'], ['Gastritis / Reflux', 'Kaltschweißig mit ST-Hebungen: nie als Magenproblem abtun.']],
        warum: ['Retrosternaler Druck mit Ausstrahlung + vegetative Zeichen', 'ST-Hebungen in II, III, aVF = inferiorer STEMI', 'Time is muscle: früh Zielklinik mit Herzkatheter'] },
      { n: 'v2', typ: 'atypisch',
        txt: '79 J., weiblich, Diabetes seit 20 Jahren. Seit dem Morgen „Magendrücken“, Übelkeit, Schwäche und leichte Luftnot, kein Brustschmerz, kein Durchfall. HF 104/min, RR 108/70 mmHg, SpO₂ 93 %, BZ 162 mg/dl, Temperatur 36,8 °C.',
        falsch: [['Gastroenteritis', 'Kein Durchfall, kein Fieber – und gerade Diabetikerinnen haben häufig Infarkte ohne typischen Brustschmerz.'], ['Hypoglykämie', 'BZ 162 mg/dl schließt sie aus.'], ['Pneumonie', 'Kein Fieber, kein Husten, kein Auswurf.']],
        warum: ['Frauen, Ältere und Diabetiker: oft atypisch – Oberbauch, Übelkeit, Dyspnoe, Schwäche', 'Bei unklaren Oberbauch- oder Thoraxbeschwerden im Alter immer 12-Kanal-EKG'] },
      { n: 'v3', typ: 'DD', richtig: 'Inferiorer STEMI mit Rechtsherzbeteiligung',
        txt: '66 J., männlich, Brustschmerz seit einer Stunde. Er hat zu Hause selbst sein Nitrospray genommen, seitdem ist ihm schwindelig. RR 82/50 mmHg, HF 58/min, Halsvenen gestaut, Lunge auskultatorisch frei. 12-Kanal-EKG: ST-Hebungen in II, III, aVF und in V4R.',
        falsch: [['Lungenarterienembolie', 'Gestaute Halsvenen und Hypotonie passen, aber die ST-Hebungen inferior und in V4R zeigen den Infarkt.'], ['Kardiales Lungenödem', 'Die Lunge ist frei – beim Linksherzversagen hörst du feuchte Rasselgeräusche.'], ['Perikardtamponade', 'Kein Trauma, keine OP; das EKG zeigt einen Infarkt.']],
        warum: ['Hypotonie nach Nitrat + gestaute Halsvenen + freie Lunge = typisch für den Rechtsherzinfarkt', 'Bei inferiorem STEMI immer V4R ableiten, bevor Nitrat gegeben wird'] }
    ]
  },
  {
    id: 'kardiogen', name: 'Kardiogener Schock', bereich: 1, kurz: 'Pumpversagen mit Minderperfusion',
    leit: ['Hypotonie (RRsys < 90 mmHg) mit Zeichen der Minderdurchblutung: kalt, marmoriert, verwirrt, wenig Urin', 'Stauung: feuchte Rasselgeräusche, gestaute Halsvenen, Ödeme', 'Häufigste Ursache: großer Infarkt (Vorderwand)'],
    dd: ['Septischer Schock (oft warm, Halsvenen leer, Fieber)', 'Hypovolämischer Schock (Halsvenen leer)', 'Lungenarterienembolie', 'Kardiales Lungenödem bei hohem Blutdruck'],
    red: ['RRsys < 90 mmHg trotz Behandlung', 'Bewusstseinsstörung', 'SpO₂-Abfall trotz Sauerstoff'],
    faelle: ['kardiogen'], src: 'Krankheitsbilder „Akutes Koronarsyndrom“ und „Schockformen“ (Kompendium) · BPR ACS 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '71 J., männlich, seit gestern Brustdruck, jetzt schwerste Luftnot. Haut grau-marmoriert, kaltschweißig, verwirrt. HF 118/min, RR 78/50 mmHg, SpO₂ 84 %, feuchte Rasselgeräusche beidseits. 12-Kanal-EKG: ST-Hebungen V1–V5.',
        falsch: [['Septischer Schock', 'Kein Fieber, kein Infektfokus, die Haut ist kalt – und das EKG zeigt einen Vorderwandinfarkt.'], ['Kardiales Lungenödem', 'Das reine Lungenödem hat meist hohen Blutdruck – hier Hypotonie mit Minderperfusion: Schock.'], ['Lungenarterienembolie', 'Feuchte Rasselgeräusche beidseits und Vorderwand-ST-Hebungen sprechen für Pumpversagen.']],
        warum: ['Hypotonie + Minderperfusion (marmoriert, verwirrt) + Lungenstauung = Pumpversagen', 'Ursache: Vorderwandinfarkt'] },
      { n: 'v2', typ: 'atypisch',
        txt: '84 J., weiblich, bekannte schwere Herzschwäche. Seit drei Tagen zunehmend schwach, heute kommt sie nicht mehr aus dem Bett. Beine kalt und marmoriert, Rekapillarisierung 4 s, kaum Urin. HF 112/min unregelmäßig, RR 84/60 mmHg, SpO₂ 90 %, Halsvenen gestaut, Unterschenkelödeme.',
        falsch: [['Dehydratation / Exsikkose', 'Gestaute Halsvenen und Ödeme: zu viel Volumen, nicht zu wenig.'], ['Sepsis', 'Kein Fieber, kein Infektfokus.'], ['Instabile Bradykardie', 'HF 112/min – keine Bradykardie.']],
        warum: ['Low-Output: kalt, marmoriert, Oligurie, Hypotonie', 'Stauungszeichen (Halsvenen, Ödeme) trennen kardiogen von hypovolämisch'] },
      { n: 'v3', typ: 'DD',
        txt: '76 J., männlich, seit gestern 38,1 °C, heute Luftnot und Verwirrtheit. Haut kalt und marmoriert, Halsvenen gestaut, feuchte Rasselgeräusche beidseits. RR 82/54 mmHg, HF 124/min, SpO₂ 86 %. 12-Kanal-EKG: neue ST-Hebungen V2–V4.',
        falsch: [['Septischer Schock', 'Das leichte Fieber lenkt ab: gestaute Halsvenen, kalte Haut und neue ST-Hebungen zeigen das Pumpversagen.'], ['Lungenarterienembolie', 'Feuchte Rasselgeräusche beidseits passen nicht zur Embolie.'], ['Exazerbierte COPD', 'Kein Giemen, keine COPD-Vorgeschichte, neue ST-Hebungen.']],
        warum: ['Fieber kann Begleitinfekt oder Infarktfolge sein – das EKG entscheidet', 'Septisch: oft warme Haut und leere Halsvenen; kardiogen: kalt und gestaut'] }
    ]
  },
  {
    id: 'lae', name: 'Lungenarterienembolie', bereich: 1, kurz: 'Plötzliche Dyspnoe bei freier Lunge',
    leit: ['Plötzliche Dyspnoe, Tachypnoe, Tachykardie, Hypoxie bei freier Lunge', 'Atemabhängiger Thoraxschmerz, Husten, evtl. Hämoptyse, Synkope', 'Risiko: OP / Immobilisation < 4 Wochen, TVT-Zeichen, Tumor, Pille + Rauchen, lange Reisen (Wells)', 'Schwer: gestaute Halsvenen, Hypotonie (Rechtsherzversagen)'],
    dd: ['Akutes Koronarsyndrom', 'Pneumothorax', 'Pneumonie mit Pleuritis', 'Hyperventilationssyndrom (Ausschlussdiagnose!)'],
    red: ['Synkope', 'Hypotonie / Schock (fulminante LAE)', 'Reanimation'],
    faelle: ['lae', 'lae2'], src: 'Krankheitsbild „Lungenarterienembolie“ (Kompendium) · BPR Lungenarterienembolie 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '42 J., weiblich, zehn Tage nach einer Knie-OP plötzlich Luftnot und stechender Brustschmerz beim Einatmen. Rechte Wade geschwollen und druckschmerzhaft. HF 118/min, AF 28/min, SpO₂ 88 %, RR 124/80 mmHg, Atemgeräusch beidseits frei.',
        falsch: [['Pneumonie mit Pleuritis', 'Kein Fieber, kein Husten, schlagartiger Beginn.'], ['Akutes Koronarsyndrom', 'Atemabhängiger Schmerz und eine klare Thrombose-Konstellation.'], ['Pneumothorax', 'Das Atemgeräusch ist beidseits vorhanden.']],
        warum: ['Plötzliche Dyspnoe + Tachykardie + Hypoxie bei freier Lunge', 'Risiko: OP < 4 Wochen + TVT-Zeichen (Wells hoch)'] },
      { n: 'v2', typ: 'atypisch',
        txt: '67 J., männlich, seit einem Schlaganfall vor zwei Wochen kaum mobil. Auf dem Weg zur Toilette kurz bewusstlos geworden, jetzt wach, aber kurzatmig und unruhig. HF 124/min, RR 92/60 mmHg, SpO₂ 86 %, Halsvenen gestaut, Lunge frei, keine neuen neurologischen Ausfälle.',
        falsch: [['Vasovagale Synkope', 'Anhaltende Hypoxie, Tachykardie und Stauungszeichen passen nicht zur harmlosen Synkope.'], ['Instabile Bradykardie', 'HF 124/min.'], ['Schlaganfall', 'Keine neuen Ausfälle – die Hypoxie erklärt er nicht.']],
        warum: ['Synkope ist ein Warnzeichen der schweren Embolie', 'Immobilisation + Hypoxie + Tachykardie + gestaute Halsvenen bei freier Lunge = Rechtsherzbelastung'] },
      { n: 'v3', typ: 'DD',
        txt: '24 J., weiblich, nimmt die Pille, raucht, vor zwei Tagen von einem 14-Stunden-Flug zurück. Plötzlich Luftnot, Kribbeln in den Händen, große Angst. AF 30/min, HF 112/min, SpO₂ 91 %, Atemgeräusch frei, kein Giemen.',
        falsch: [['Hyperventilationssyndrom', 'Bei reiner Hyperventilation ist die SpO₂ normal oder hoch – 91 % passt nicht. Hyperventilation ist eine Ausschlussdiagnose.'], ['Asthmaanfall', 'Kein Giemen, kein verlängertes Ausatmen.'], ['Akutes Koronarsyndrom', 'Junge Frau ohne Brustschmerz, dafür klares Thromboserisiko.']],
        warum: ['Pille + Rauchen + Langstreckenflug = hohes Thromboserisiko', 'Hypoxie spricht gegen eine psychogene Ursache'] }
    ]
  },
  {
    id: 'aorta', name: 'Akutes Aortensyndrom', bereich: 1, kurz: 'Dissektion: reißend, wandernd, Seitendifferenz',
    leit: ['Plötzlicher, stärkster, reißender Schmerz in Brust / Rücken (zwischen den Schulterblättern), oft wandernd', 'Blutdruck-Seitendifferenz > 20 mmHg, Pulsdefizit', 'Organischämie: neurologische Ausfälle, Paraplegie, Bauch- oder Beinischämie', 'Risiko: Hypertonie, Marfan-Syndrom, bekanntes Aneurysma'],
    dd: ['Akutes Koronarsyndrom', 'Lungenarterienembolie', 'Nierenkolik', 'Schlaganfall'],
    red: ['Schock / Hypotonie (Ruptur, Tamponade)', 'Neurologische Ausfälle', 'Vor ASS oder Heparin an das Aortensyndrom denken'],
    faelle: ['aorta'], src: 'Krankheitsbild „Akutes Aortensyndrom“ (Kompendium) · BPR 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '64 J., männlich, Bluthochdruck seit Jahren. Plötzlich stärkster, reißender Schmerz zwischen den Schulterblättern, der in den Bauch wandert. RR rechts 178/96 mmHg, links 132/80 mmHg, HF 104/min, blass, schwitzend.',
        falsch: [['Akutes Koronarsyndrom', 'Reißender, wandernder Schmerz mit Blutdruck-Seitendifferenz – vor ASS / Heparin an die Aorta denken.'], ['Nierenkolik', 'Seitendifferenz und Ausstrahlung zwischen die Schulterblätter passen nicht.'], ['Bandscheibenvorfall', 'Schlagartiger Vernichtungsschmerz mit vegetativen Zeichen und RR-Differenz.']],
        warum: ['Plötzlich, reißend, wandernd = Leitsymptom', 'RR-Seitendifferenz > 20 mmHg', 'Hypertonie als Risikofaktor'] },
      { n: 'v2', typ: 'atypisch',
        txt: '71 J., weiblich, plötzlich Brustschmerz, kurz darauf Schwäche im linken Arm und verwaschene Sprache. RR rechts 92/60 mmHg, links nicht messbar, Radialispuls links nicht tastbar. BZ 118 mg/dl.',
        falsch: [['Schlaganfall', 'Der Brustschmerz vorweg und der fehlende Puls links zeigen eine Dissektion mit Verschluss abgehender Gefäße.'], ['Akutes Koronarsyndrom', 'Erklärt weder die neurologischen Ausfälle noch das Pulsdefizit.'], ['Hypertensiver Notfall', 'Hier besteht Hypotonie.']],
        warum: ['Die Dissektion kann Schlaganfall, Pulsdefizit, Paraplegie oder Organischämie auslösen', 'Brustschmerz + neurologisches Defizit = immer an Dissektion denken'] },
      { n: 'v3', typ: 'DD',
        txt: '34 J., männlich, sehr groß und schlank, in der Kindheit an den Augenlinsen operiert (Marfan-Syndrom). Beim Krafttraining plötzlich Vernichtungsschmerz im Brustkorb, der in den Rücken zieht. RR rechts 160/90 mmHg, links 128/76 mmHg, Atemgeräusch beidseits gut.',
        falsch: [['Pneumothorax', 'Atemgeräusch beidseits vorhanden; der Schmerz zieht in den Rücken und der Blutdruck ist seitendifferent.'], ['Akutes Koronarsyndrom', 'Jung, Marfan-Syndrom, reißender Rückenschmerz und RR-Differenz.'], ['Lungenarterienembolie', 'Kein Thromboserisiko; die RR-Differenz passt nicht.']],
        warum: ['Marfan-Syndrom = Hochrisiko für Dissektion, auch bei Jungen', 'Pressen / Krafttraining als Auslöser, RR-Seitendifferenz'] }
    ]
  },
  {
    id: 'lungenoedem', name: 'Kardiales Lungenödem', bereich: 1, kurz: 'Linksherzversagen mit Lungenstauung',
    leit: ['Orthopnoe, nächtliche Atemnot, Patient sitzt aufrecht', 'Feuchte Rasselgeräusche beidseits, evtl. schaumiges Sputum', 'Oft hoher Blutdruck, Herzinsuffizienz bekannt, Gewichtszunahme / Ödeme', 'Asthma cardiale: Giemen durch Stauung'],
    dd: ['Exazerbierte COPD', 'Pneumonie', 'Asthmaanfall', 'Lungenarterienembolie'],
    red: ['SpO₂ < 90 % trotz Sauerstoff, Erschöpfung', 'Hypotonie (kardiogener Schock)', 'Auslöser ACS oder Rhythmusstörung'],
    faelle: ['lungenoedem'], src: 'Krankheitsbild „Kardiales Lungenödem“ (Kompendium) · BPR Kardiales Lungenödem 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '78 J., männlich, bekannte Herzschwäche, wacht nachts mit Erstickungsangst auf und sitzt aufrecht an der Bettkante. Brodelnde Atmung, schaumiger Auswurf. AF 32/min, SpO₂ 82 %, RR 196/104 mmHg, HF 112/min, feuchte Rasselgeräusche beidseits bis über die Mitte.',
        falsch: [['Exazerbierte COPD', 'Feuchte Rasselgeräusche und schaumiger Auswurf statt Giemen und zähem Sekret.'], ['Pneumonie', 'Kein Fieber, beidseitige Rasselgeräusche, nächtlicher Beginn.'], ['Asthmaanfall', 'Kein Giemen, Alter und Herzschwäche passen nicht.']],
        warum: ['Orthopnoe + feuchte Rasselgeräusche beidseits + schaumiges Sputum', 'Herzschwäche bekannt, hoher Blutdruck'] },
      { n: 'v2', typ: 'atypisch',
        txt: '82 J., weiblich, seit Stunden zunehmend Luftnot. Giemen und verlängertes Ausatmen, basal feine Rasselgeräusche. Beinödeme seit einer Woche, drei Kilo zugenommen. RR 170/95 mmHg, SpO₂ 86 %. Kein Asthma und keine COPD bekannt.',
        falsch: [['Asthmaanfall', 'Erstmals mit 82 ohne Vorgeschichte ist unwahrscheinlich – Ödeme und Gewichtszunahme zeigen die Stauung.'], ['Exazerbierte COPD', 'Keine COPD bekannt, dafür Zeichen der Überwässerung.'], ['Lungenarterienembolie', 'Beidseitige Ödeme, Gewichtszunahme und Rasselgeräusche passen nicht.']],
        warum: ['Asthma cardiale: die Stauung verengt die Bronchien – Giemen ist kein Beweis für Asthma', 'Gewichtszunahme + Ödeme = Dekompensation'] },
      { n: 'v3', typ: 'DD',
        txt: '69 J., männlich, Raucher, „Bronchitis“ bekannt. Seit der Nacht massive Luftnot im Liegen, im Sitzen besser. Feuchte Rasselgeräusche basal beidseits, kein Giemen, kein Fieber, kein vermehrter Auswurf. RR 188/102 mmHg, SpO₂ 85 %. Seine Wassertabletten nimmt er seit einer Woche nicht mehr.',
        falsch: [['Exazerbierte COPD', 'Feuchte Rasselgeräusche ohne Giemen, Orthopnoe und abgesetzte Diuretika sprechen für Stauung.'], ['Pneumonie', 'Kein Fieber, beidseitige Befunde.'], ['Lungenarterienembolie', 'Feuchte Rasselgeräusche beidseits passen nicht.']],
        warum: ['Orthopnoe, feuchte Rasselgeräusche, hoher Blutdruck', 'Auslöser: Diuretika abgesetzt'] }
    ]
  },
  {
    id: 'hypertensiv', name: 'Hypertensiver Notfall', bereich: 1, kurz: 'RRsys > 220 mmHg mit Organsymptomen',
    leit: ['BPR: RRsys > 220 mmHg MIT Organsymptomen', 'Kopfschmerz, Sehstörung, Übelkeit, Verwirrtheit (Enzephalopathie)', 'Brustschmerz, Luftnot (ACS, Lungenödem), neurologische Ausfälle', 'Ohne Organsymptome: asymptomatische Entgleisung – kein Notfall'],
    dd: ['Schlaganfall / Hirnblutung', 'Subarachnoidalblutung', 'Akutes Koronarsyndrom', 'Asymptomatische hypertensive Entgleisung'],
    red: ['Neurologische Ausfälle', 'Brustschmerz, Lungenödem', 'Bewusstseinsstörung, Krampfanfall'],
    faelle: ['hypertensiv'], src: 'Krankheitsbild „Hypertensiver Notfall“ (Kompendium) · BPR Hypertensiver Notfall 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '61 J., weiblich, hat ihre Blutdrucktabletten vor einer Woche abgesetzt. Seit dem Mittag stärkste Kopfschmerzen, Übelkeit und Augenflimmern. RR 236/128 mmHg, HF 88/min, BE-FAST unauffällig.',
        falsch: [['Migräneanfall', 'RRsys > 220 mmHg mit Organsymptomen – das ist der Notfall, nicht die Migräne.'], ['Schlaganfall', 'BE-FAST unauffällig (im Verlauf wiederholen!).'], ['Subarachnoidalblutung', 'Kein schlagartiger Vernichtungskopfschmerz, kein Meningismus.']],
        warum: ['BPR: RRsys > 220 mmHg + Organsymptome (Kopfschmerz, Sehstörung, Übelkeit)', 'Auslöser: Medikamente abgesetzt'] },
      { n: 'v2', typ: 'atypisch',
        txt: '74 J., männlich, von der Ehefrau verwirrt und schläfrig vorgefunden, klagt über Kopfschmerz, hat zweimal erbrochen. RR 242/130 mmHg, BZ 128 mg/dl, Temperatur 36,8 °C, keine Seitenzeichen.',
        falsch: [['Hypoglykämie', 'BZ 128 mg/dl.'], ['Intoxikation', 'Kein Hinweis auf Substanzen – dafür RRsys > 220 mmHg mit zerebralen Symptomen.'], ['Meningitis', 'Kein Fieber, kein Meningismus beschrieben.']],
        warum: ['Hypertensive Enzephalopathie: Verwirrtheit, Kopfschmerz, Erbrechen bei RR > 220 mmHg', 'Hirnblutung ist präklinisch nicht auszuschließen – Klinik mit CT'] },
      { n: 'v3', typ: 'DD',
        txt: '66 J., weiblich, bei der Kontrolle im Pflegeheim RR 224/120 mmHg. Sie sagt, es gehe ihr gut, erwähnt aber auf Nachfrage seit einer Stunde Engegefühl in der Brust und leichte Luftnot. SpO₂ 93 %, HF 92/min.',
        falsch: [['Asymptomatische hypertensive Entgleisung', 'Brustenge und Luftnot sind Organsymptome – damit ist es ein Notfall.'], ['Panikattacke', 'SpO₂ 93 % und RR > 220 mmHg erklärt keine Panik.'], ['Gastritis / Reflux', 'Brustenge mit Luftnot bei RR > 220 mmHg nie als Magen abtun.']],
        warum: ['Gezielt nach Organsymptomen fragen: Brust, Luftnot, Kopf, Sehen, Neurologie', 'Dazu 12-Kanal-EKG: ein ACS kann Ursache oder Folge sein'] }
    ]
  },
  {
    id: 'brady', name: 'Instabile Bradykardie', bereich: 1, kurz: 'Langsamer Puls mit Instabilitätszeichen',
    leit: ['HF meist < 40/min mit Instabilität: Synkope, Hypotonie / Schock, Herzinsuffizienz, Ischämie, Bewusstseinsstörung', 'EKG: AV-Block II° Mobitz / III°, Sinusbradykardie, Pausen', 'Ursachen: Infarkt (inferior), Medikamente (Betablocker, Verapamil, Digitalis), Hyperkaliämie, Hypothermie'],
    dd: ['Vasovagale Synkope', 'Sinusbradykardie bei Sportlern / unter Betablocker ohne Instabilität', 'Hypoglykämie', 'Schlaganfall'],
    red: ['Asystoliegefahr bei AV-Block III° mit breiten Ersatzrhythmen', 'Breite QRS + spitze T-Wellen: Hyperkaliämie', 'Bewusstseinsstörung, Schock'],
    faelle: ['brady'], src: 'Krankheitsbild „Instabile Bradykardie“ (Kompendium) · BPR Bradykardie 2025',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Instabile Bradykardie bei AV-Block III°',
        txt: '79 J., weiblich, war kurz bewusstlos, jetzt schwindelig, blass und kaltschweißig. HF 32/min, RR 78/44 mmHg. EKG: P-Wellen und QRS-Komplexe laufen ohne Beziehung zueinander.',
        falsch: [['Vasovagale Synkope', 'Die Bradykardie mit Hypotonie hält an, und das EKG zeigt eine AV-Dissoziation.'], ['Sinusbradykardie unter Betablocker', 'Das EKG zeigt einen AV-Block III°, keinen Sinusrhythmus.'], ['Schlaganfall', 'Keine fokalen Ausfälle – die Synkope erklärt die Rhythmusstörung.']],
        warum: ['Instabil: Synkope, Hypotonie, kaltschweißig', 'P und QRS ohne Beziehung = AV-Block III°'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Instabile Bradykardie bei Hyperkaliämie',
        txt: '68 J., männlich, Dialysepatient, hat den Termin gestern verpasst. Schwäche in den Beinen, Kribbeln, Übelkeit. HF 38/min, RR 84/50 mmHg. EKG: breite QRS-Komplexe, hohe spitze T-Wellen.',
        falsch: [['Dehydratation / Exsikkose', 'Hypoton, aber bradykard – bei Volumenmangel wäre die HF hoch.'], ['Hypoglykämie', 'Erklärt weder Bradykardie noch die EKG-Veränderungen.'], ['Sinusbradykardie unter Betablocker', 'Breite QRS und spitze T-Wellen nach verpasster Dialyse sind typisch für Hyperkaliämie.']],
        warum: ['Verpasste Dialyse + spitze T-Wellen + breite QRS = Hyperkaliämie', 'Muskelschwäche und Parästhesien passen dazu'] },
      { n: 'v3', typ: 'DD', richtig: 'Instabile Bradykardie (medikamentös)',
        txt: '82 J., weiblich, seit zwei Tagen zunehmend müde und verwirrt, mehrfach gestürzt. Nimmt Bisoprolol und Digitoxin, seit einer Woche zusätzlich Verapamil. HF 36/min, RR 82/48 mmHg, Haut kühl, BZ 104 mg/dl, keine Seitenzeichen.',
        falsch: [['Dehydratation / Exsikkose', 'HF 36/min – Volumenmangel macht eine Tachykardie.'], ['Schlaganfall', 'Keine Seitenzeichen; die Verwirrtheit erklärt die Minderdurchblutung des Gehirns.'], ['Hypoglykämie', 'BZ 104 mg/dl.']],
        warum: ['Betablocker + Verapamil (+ Digitalis) = gefährliche Kombination', 'Instabil: Hypotonie, Verwirrtheit, Stürze'] }
    ]
  },
  {
    id: 'tachy', name: 'Instabile Tachykardie', bereich: 1, kurz: 'Schneller Puls mit Instabilitätszeichen',
    leit: ['HF meist > 150/min mit Instabilität: Schock, Synkope, Ischämie (Brustschmerz), Herzinsuffizienz, Bewusstseinsstörung', 'EKG: breit (meist Kammertachykardie) oder schmal (AVNRT, Vorhofflattern / -flimmern), regelmäßig oder unregelmäßig', 'Abgrenzen: Bedarfstachykardie (Fieber, Volumenmangel, Schmerz) – Ursache behandeln'],
    dd: ['Sinustachykardie bei Fieber / Volumenmangel (Bedarfstachykardie)', 'Kammerflimmern (kein Puls)', 'Panikattacke', 'Hyperthyreose'],
    red: ['Bewusstlosigkeit', 'Hypotonie / Schock', 'Brustschmerz, Lungenödem'],
    faelle: ['tachy'], src: 'Krankheitsbild „Instabile Tachykardien“ (Kompendium) · BPR Tachykardie 2025',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Instabile Breitkomplextachykardie (Kammertachykardie)',
        txt: '61 J., männlich, Herzrasen, kurz zusammengebrochen, jetzt kaum ansprechbar, grau und schweißig. Puls schwach tastbar, HF 190/min, RR 72/40 mmHg. EKG: regelmäßige Tachykardie mit breiten Kammerkomplexen.',
        falsch: [['Kammerflimmern', 'Der Puls ist tastbar und die Komplexe sind regelmäßig und geordnet.'], ['Stabile Schmalkomplextachykardie (AVNRT)', 'Breite QRS-Komplexe und Instabilität.'], ['Sinustachykardie bei Volumenmangel', 'HF 190/min ohne Blutung oder Flüssigkeitsverlust.']],
        warum: ['Regelmäßig + breite QRS = bis zum Beweis des Gegenteils Kammertachykardie', 'Instabil: Synkope, Hypotonie, Bewusstseinsstörung'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Instabile Tachyarrhythmie bei Vorhofflimmern',
        txt: '77 J., weiblich, seit gestern „Herzstolpern“, heute Luftnot und Brustenge. HF 168/min absolut unregelmäßig, RR 88/56 mmHg, SpO₂ 88 %, basal feuchte Rasselgeräusche, kein Fieber.',
        falsch: [['Kardiales Lungenödem', 'Die Stauung ist Folge – Ursache ist die Rhythmusstörung, und der Blutdruck ist niedrig.'], ['Akutes Koronarsyndrom', 'Brustenge ist hier Ischämie durch die hohe Frequenz; das EKG zeigt die Arrhythmie.'], ['Sinustachykardie bei Sepsis', 'Absolut unregelmäßig und kein Fieber.']],
        warum: ['Absolut unregelmäßig + HF > 150/min = Tachyarrhythmie', 'Instabil: Hypotonie, Brustenge, Lungenstauung'] },
      { n: 'v3', typ: 'DD', richtig: 'Instabile Schmalkomplextachykardie (AVNRT)',
        txt: '34 J., weiblich, plötzlich Herzrasen „wie ein Schalter“, Schwindel, Angst. HF 210/min regelmäßig, schmale Kammerkomplexe, keine P-Wellen erkennbar, RR 84/50 mmHg, blass, Brustenge.',
        falsch: [['Panikattacke', 'HF 210/min regelmäßig mit Hypotonie ist kein psychogener Befund.'], ['Hyperventilationssyndrom', 'Das EKG zeigt die Rhythmusstörung.'], ['Sinustachykardie bei Volumenmangel', 'Schlagartiger Beginn, HF > 200/min ohne Ursache, keine P-Wellen.']],
        warum: ['Plötzlicher Beginn „wie ein Schalter“, regelmäßig, schmal', 'Instabil: Hypotonie, Brustenge, Schwindel – Notarzt'] }
    ]
  },
  {
    id: 'arterie', name: 'Akuter arterieller Verschluss', bereich: 1, kurz: '6 P: Schmerz, blass, pulslos …',
    leit: ['6 P nach Pratt: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration', 'Plötzlicher Beginn, Extremität kalt und blass, distale Pulse fehlen', 'Embolie: Vorhofflimmern (Antikoagulation vergessen); Thrombose: pAVK, Raucher'],
    dd: ['Tiefe Venenthrombose (warm, geschwollen, livide, Puls tastbar)', 'Ischialgie', 'Schlaganfall mit Parese', 'Erysipel'],
    red: ['Sensibilitäts- und Motorikverlust = fortgeschrittene Ischämie', 'Zeitkritisch: Gefäßchirurgie', 'Begleitende Embolien (Schlaganfall, Darm)'],
    faelle: ['arterie'], src: 'Krankheitsbild „Akuter peripherer arterieller Verschluss“ (Kompendium) · BPR 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '74 J., männlich, Vorhofflimmern, hat seinen Blutverdünner seit Tagen „vergessen“. Beim Spazierengehen plötzlich stärkster Schmerz im rechten Bein. Das Bein ist blass und kalt, Fußpulse rechts nicht tastbar, Kribbeln im Fuß.',
        falsch: [['Tiefe Beinvenenthrombose', 'Eine TVT macht ein warmes, geschwollenes, bläulich-rotes Bein mit tastbarem Puls – hier blass, kalt, pulslos.'], ['Ischialgie', 'Kein Pulsverlust, keine kalte Extremität.'], ['Schlaganfall mit Beinparese', 'Kein zentrales Defizit; Schmerz und Ischämiezeichen sind lokal.']],
        warum: ['6 P: Schmerz, blass, pulslos, Kribbeln', 'Embolie bei Vorhofflimmern ohne Antikoagulation'] },
      { n: 'v2', typ: 'atypisch',
        txt: '81 J., weiblich, plötzlich ist der linke Arm schwer, taub und kalt, die Hand blass. Radialispuls links nicht tastbar, rechts kräftig. RR rechts 148/80 mmHg, links nicht messbar. Gesicht und Sprache unauffällig.',
        falsch: [['Schlaganfall', 'Kalte, blasse, pulslose Hand bei normalem Gesicht und normaler Sprache: peripher, nicht zentral.'], ['Akutes Koronarsyndrom', 'Armbeschwerden ohne Brustschmerz, dafür Pulsverlust und Kälte.'], ['Thrombose der Armvenen', 'Eine Venenthrombose macht den Arm geschwollen, warm und bläulich – der Puls bleibt tastbar.']],
        warum: ['Auch der Arm kann embolisch verschlossen werden', 'Pulsverlust + Kälte + Blässe = arterielle Ischämie'] },
      { n: 'v3', typ: 'DD',
        txt: '58 J., männlich, Raucher, pAVK bekannt. Seit zwei Stunden Schmerzen in der linken Wade, der Fuß ist marmoriert und kalt, die Zehen kann er kaum bewegen. Fußpulse links fehlen, die Wade ist nicht geschwollen, kein Fieber.',
        falsch: [['Tiefe Beinvenenthrombose', 'Die Wade ist nicht geschwollen, der Fuß kalt und pulslos – das ist arteriell.'], ['Erysipel', 'Kein Fieber, keine Rötung oder Überwärmung.'], ['Ischialgie', 'Kein Pulsverlust bei der Ischialgie.']],
        warum: ['Kälte, Marmorierung, Pulsverlust bei pAVK = thrombotischer Verschluss', 'Motorikverlust = fortgeschrittene Ischämie, zeitkritisch'] }
    ]
  },
  {
    id: 'tamponade', name: 'Perikardtamponade', bereich: 1, kurz: 'Beck-Trias: Hypotonie, Halsvenen gestaut, leise Herztöne',
    leit: ['Beck-Trias: Hypotonie, prall gestaute Halsvenen, leise Herztöne', 'Pulsus paradoxus (inspiratorischer RR-Abfall > 10 mmHg), Kußmaul-Zeichen', 'Lunge frei, Klopfschall sonor, Atemgeräusch seitengleich', 'EKG: Niedervoltage, elektrischer Alternans; nach Perikarditis oft vorher diffuse ST-Hebungen'],
    dd: ['Spannungspneumothorax (einseitig kein Atemgeräusch, hypersonor)', 'Lungenarterienembolie', 'Rechtsherzinfarkt (ST-Hebung II, III, aVF, V4R)', 'Kardiogener Schock (Lungenstauung)'],
    red: ['Kein Nitro, kein Furosemid, keine Herzbettlagerung (Vorlastkollaps)', 'PEA droht – an die Tamponade (HITS) denken', 'Entlastung nur ärztlich: sonografisch gesteuerte Punktion'],
    faelle: ['tamponade'], src: 'Krankheitsbild „Perikarditis & Perikardtamponade“ (Kompendium) · BPR Schock 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '52 J., männlich, vor 10 Tagen grippaler Infekt, gestern stechender, atemabhängiger Brustschmerz. Heute ist der Schmerz fast weg, aber er hat Luftnot und Schwindel. RR 88/64 mmHg (beim Einatmen 16 mmHg tiefer), HF 126/min, Halsvenen prall gestaut, Herztöne leise, Lunge frei. EKG: kleine Ausschläge, wechselnde QRS-Höhe.',
        falsch: [['Spannungspneumothorax', 'Atemgeräusch seitengleich und Klopfschall sonor – kein Pneumothorax.'], ['Kardiales Lungenödem', 'Die Lunge ist frei; beim Linksherzversagen hörst du feuchte Rasselgeräusche.'], ['Akute Perikarditis ohne Komplikation', 'Der Schmerz ist zwar weg, aber Hypotonie, Stauung und Pulsus paradoxus zeigen den Erguss mit Kreislaufwirkung.']],
        warum: ['Beck-Trias: Hypotonie, Halsvenenstauung, leise Herztöne', 'Schmerz und Reiben verschwinden, wenn sich Flüssigkeit zwischen den Perikardblättern sammelt', 'Niedervoltage + elektrischer Alternans = großer Erguss'] },
      { n: 'v2', typ: 'atypisch',
        txt: '68 J., weiblich, Dialysepatientin, seit zwei Tagen zunehmend schwach und kurzatmig, kein Brustschmerz, kein Fieber. RR 92/70 mmHg, beim Einatmen kaum Puls tastbar, HF 118/min, Halsvenen gestaut, Lunge frei, Herztöne sehr leise. EKG: Sinustachykardie mit sehr kleinen Ausschlägen.',
        falsch: [['Hyperkaliämie', 'Dann eher bradykarde Rhythmusstörungen und hohe T-Wellen – nicht Niedervoltage mit gestauten Halsvenen und Pulsus paradoxus.'], ['Kardiales Lungenödem bei Überwässerung', 'Die Lunge ist frei – keine Rasselgeräusche.'], ['Hypovolämie nach Dialyse', 'Halsvenen wären leer, nicht gestaut.']],
        warum: ['Urämische Perikarditis bei Dialyse: Erguss oft ohne Schmerz', 'Pulsus paradoxus, Stauung, leise Herztöne und freie Lunge verraten die Füllungsbehinderung'] },
      { n: 'v3', typ: 'DD', richtig: 'Spannungspneumothorax',
        txt: '34 J., männlich, Messerstich links lateral am Thorax. Zunehmende Luftnot, RR 84/52 mmHg, HF 132/min, Halsvenen gestaut. Atemgeräusch links aufgehoben, Klopfschall links hypersonor, Trachea leicht nach rechts verschoben.',
        falsch: [['Perikardtamponade', 'Gestaute Halsvenen und Hypotonie passen, aber das einseitig fehlende Atemgeräusch mit hypersonorem Klopfschall zeigt den Pneumothorax.'], ['Hämatothorax', 'Klopfschall wäre gedämpft und die Halsvenen durch den Blutverlust eher flach.'], ['Lungenkontusion', 'Erklärt weder aufgehobenes Atemgeräusch noch hypersonoren Klopfschall.']],
        warum: ['Obstruktiver Schock: Tamponade und Spannungspneu haben beide gestaute Halsvenen', 'Unterscheidung über Atemgeräusch und Klopfschall: Tamponade seitengleich / sonor, Spannungspneu einseitig aufgehoben / hypersonor'] }
    ]
  },
  {
    id: 'myokarditis', name: 'Myokarditis / Perimyokarditis', bereich: 1, kurz: 'Junger Patient nach Infekt: Brustschmerz, Herzstolpern, Herzinsuffizienz',
    leit: ['Infekt vor 1–3 Wochen, oft zu frühe Belastung (Sport)', 'Brustschmerz, bei Perikardbeteiligung atem- und lageabhängig; Herzstolpern, Luftnot, Leistungsknick', 'Rhythmusstörungen: VES bis VT / VF, AV-Blockierungen', 'EKG: diffuse muldenförmige ST-Hebungen ohne Spiegelbild oder unspezifische ST-/T-Veränderungen; ggf. Zeichen der Herzinsuffizienz'],
    dd: ['ACS / STEMI (regionale Hebungen mit Spiegelbild)', 'Perikardtamponade (Beck-Trias, freie Lunge)', 'Lungenarterienembolie', 'Hypertrophe Kardiomyopathie (Synkope unter Belastung)'],
    red: ['Striktes Geh- und Belastungsverbot – Kammerflimmern droht', 'STEMI präklinisch nicht sicher ausschließbar → wie STEMI nach BPR ACS', 'Instabile VT mit Puls: synchronisierte Kardioversion 150 J'],
    faelle: ['myokarditis'], src: 'Krankheitsbild „Myokarditis & Perimyokarditis“ (Kompendium) · BPR ACS, BPR Instabile Tachykardie 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '29 J., männlich, Fußballer, vor 16 Tagen fieberhafter Infekt, seit 3 Tagen wieder Training. Beim Auslaufen Druck und Stechen in der Brust, schlimmer beim Einatmen und Hinlegen, dazu Herzstolpern und Luftnot. HF 122/min mit gehäuften Extrasystolen, RR 92/58 mmHg, SpO₂ 89 %, basal feinblasige Rasselgeräusche, 37,9 °C. EKG: muldenförmige ST-Hebungen in fast allen Ableitungen, keine Senkungen.',
        falsch: [['Vorderwand-STEMI', 'Hebungen in fast allen Ableitungen ohne Spiegelbild, Atemabhängigkeit und Infekt sprechen dagegen – präklinisch trotzdem wie STEMI behandeln.'], ['Perikardtamponade', 'Keine gestauten Halsvenen, Lunge nicht frei – hier führt die Pumpschwäche des Herzmuskels.'], ['Lungenarterienembolie', 'Keine Immobilisation oder TVT, basale Rasselgeräusche passen zur Linksherzschwäche.']],
        warum: ['Junger Sportler nach Infekt + zu frühe Belastung = klassische Konstellation', 'Herzstolpern (VES) und Stauungszeichen zeigen die Beteiligung des Herzmuskels', 'Atem-/lageabhängiger Schmerz und diffuse Hebungen = Perikardbeteiligung'] },
      { n: 'v2', typ: 'atypisch',
        txt: '41 J., weiblich, vor zwei Wochen Magen-Darm-Infekt. Seit einigen Tagen müde, nachts verschwitzt, beim Treppensteigen Luftnot, heute kurz bewusstlos beim Aufstehen. Kein Brustschmerz. HF 46/min, RR 98/60 mmHg, SpO₂ 94 %. EKG: P-Wellen und QRS-Komplexe ohne festen Bezug, breite Ersatzkomplexe.',
        falsch: [['Vasovagale Synkope', 'Erklärt nicht den AV-Block III° mit breiten Ersatzkomplexen und den Leistungsknick seit Tagen.'], ['Hyperkaliämie bei Exsikkose', 'Möglich nach Durchfall, aber ohne hohe T-Wellen; der Infekt mit nachfolgender Herzschwäche passt besser.'], ['Hinterwandinfarkt', 'Kein Brustschmerz, keine regionalen ST-Hebungen.']],
        warum: ['Myokarditis kann ohne Schmerz verlaufen: Leistungsknick, Nachtschweiß, Luftnot', 'Entzündung des Reizleitungssystems → AV-Block bis III°, Synkope', 'AV-Block III° mit breitem Ersatzrhythmus = Asystoliegefahr: nach BPR Bradykardie kein Atropin, direkt Epinephrin / Pacing'] },
      { n: 'v3', typ: 'DD', richtig: 'Vorderwand-STEMI',
        txt: '33 J., männlich, Raucher, Vater mit 45 J. Herzinfarkt. Seit 40 min drückender Brustschmerz mit Ausstrahlung in den linken Arm, nicht atemabhängig, kein Infekt. HF 98/min, RR 132/84 mmHg. EKG: ST-Hebungen in V1–V4 mit ST-Senkungen in II, III, aVF.',
        falsch: [['Perimyokarditis', 'Junges Alter allein reicht nicht: regionale Hebungen mit Spiegelbild, kein Infekt, kein atemabhängiger Schmerz.'], ['Akute Perikarditis', 'Dann diffuse Hebungen ohne Senkungen und lageabhängiger Schmerz.'], ['Aortendissektion', 'Kein reißender, wandernder Schmerz; RR-Differenz wäre zu prüfen.']],
        warum: ['Regionale ST-Hebungen (V1–V4) mit reziproken Senkungen = Infarktmuster', 'Risikofaktoren (Rauchen, Familie) auch beim jungen Patienten ernst nehmen'] }
    ]
  },
  {
    id: 'endokarditis', name: 'Infektiöse Endokarditis', bereich: 1, kurz: 'Fieber + neues Herzgeräusch + Embolien, oft Wochen nach einem Eingriff',
    leit: ['Wochenlanger Leistungsknick, Fieber, Nachtschweiß, Gewichtsverlust – Fieber kann fehlen', 'Neues oder verändertes Herzgeräusch, Herzinsuffizienz bis Lungenödem', 'Hautzeichen: Janeway-Läsionen, Osler-Knötchen, Splitterblutungen', 'Embolien: Schlaganfall, LAE (rechtsseitig, i.v.-Drogen), Niere, Milz, Extremität; Risiko: Klappenfehler, Klappenprothese, Zahn-/Eingriff < 6 Wochen'],
    dd: ['Sepsis anderer Ursache (Pneumonie, Urosepsis)', 'Akutes Koronarsyndrom', 'Peri-/Myokarditis', 'Primärer Schlaganfall'],
    red: ['Absolute Lyse-Kontraindikation – bei der Übergabe nennen', 'RRsys < 100 mmHg: kein Nitro; Furosemid bei Sepsis zurückhalten', 'Septische Hirnembolie: kein ASS, kein Heparin'],
    faelle: ['endokarditis'], src: 'Krankheitsbild „Endokarditis“ (Kompendium) · BPR Sepsis, BPR Schlaganfall 2025',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '66 J., männlich, bekannte Undichtigkeit der Mitralklappe, vor 4 Wochen Zahn gezogen. Seit 3 Wochen schlapp, Nachtschweiß, heute Ruhedyspnoe. 38,9 °C, AF 26/min, SpO₂ 86 %, RR 94/58 mmHg, HF 118/min, feuchte RG basal, neues lautes Systolikum. Schmerzlose rote Flecken an den Fußsohlen, schmerzhafte Knötchen an den Fingerbeeren.',
        falsch: [['Pneumonie mit Sepsis', 'Kein einseitiger Lungenbefund, dafür neues Herzgeräusch, Hautzeichen und Zahneingriff – das spricht für den Herzklappen-Fokus.'], ['Akutes Koronarsyndrom', 'Kein Brustschmerz, keine ST-Hebungen, dafür wochenlanges Fieber.'], ['Dekompensierte Herzinsuffizienz', 'Erklärt nicht Fieber, Nachtschweiß und die Hautzeichen.']],
        warum: ['Klappenfehler + Zahneingriff < 6 Wochen + Fieber + neues Systolikum', 'Janeway-Läsionen (schmerzlos) und Osler-Knötchen (schmerzhaft) = embolisch-immunologische Hautzeichen', 'qSOFA 3 → BPR Sepsis'] },
      { n: 'v2', typ: 'atypisch',
        txt: '81 J., weiblich, Pflegeheim, künstliche Aortenklappe seit 5 Jahren. Seit einer Woche zunehmend verwirrt, heute zweimal gestürzt. 37,4 °C, HF 104/min, RR 108/66 mmHg, SpO₂ 93 %. Auskultation: lautes Herzgeräusch, laut Pflegekraft „neu“. Feine strichförmige Blutungen unter mehreren Fingernägeln.',
        falsch: [['Delir bei Exsikkose', 'Erklärt nicht das neue Herzgeräusch und die Splitterblutungen.'], ['Harnwegsinfekt', 'Kein Hinweis auf einen Harnwegsfokus; Klappenprothese + neues Geräusch weisen aufs Herz.'], ['Sturz mit Schädel-Hirn-Trauma', 'Die Stürze sind Folge, nicht Ursache: Verwirrtheit bestand schon vorher.']],
        warum: ['Ältere Patienten: oft kaum Fieber, Leitsymptom Delir / Sturz', 'Klappenprothese = höchstes Endokarditis-Risiko', 'Splitterblutungen + neues Geräusch'] },
      { n: 'v3', typ: 'DD', richtig: 'Pneumonie mit Sepsis',
        txt: '70 J., männlich, seit 3 Tagen Husten mit gelbem Auswurf, Schüttelfrost. 39,2 °C, AF 28/min, SpO₂ 88 %, RR 96/60 mmHg, HF 112/min. Rechts basal feinblasige Rasselgeräusche und Bronchialatmen, links frei. Herztöne rein, kein Geräusch. Haut ohne Auffälligkeiten.',
        falsch: [['Infektiöse Endokarditis', 'Kein Herzgeräusch, keine Hautzeichen, kurzer Verlauf mit einseitigem Lungenbefund.'], ['Kardiales Lungenödem', 'Dann beidseitige Rasselgeräusche, eher kein hohes Fieber.'], ['Lungenarterienembolie', 'Fieber, Auswurf und einseitiger Auskultationsbefund passen nicht.']],
        warum: ['Einseitiger Lungenbefund + Husten mit Auswurf = Fokus Lunge', 'Endokarditis: Herzgeräusch und Embolien, oft ohne Lokalbefund'] }
    ]
  }
);
