/* Klinische Bilder – Paket 5: Gynäkologie, Geburt & Kinder (Fahrplan 28 Teil 7). Format: js/klinbilder.js.
 * Grundlage: Krankheitsbilder (data/krankheitsbilder: notgeburt, eklampsie, krampfkind, pbd, verbrennung – gegen SAA/BPR 2025 geprüft),
 * Themenfeld 8, BPR 2025 Geburtsbegleitung („Sehen, nicht tasten“, Abnabelung bis 60 s, Atonie: Kind anlegen, Blase entleeren, Uterus halten und anreiben,
 * Oxytocin durch den Notarzt), Präeklampsie ≥ 140/90 nach der 20. SSW (kein Urapidil durch NotSan – KI Schwangerschaft), SAA Midazolam (Repetition
 * nasal erst > 10 kg, buccal erst ab 5 J.), SAA Prednisolon (Pseudokrupp 100 mg rektal), SAA Epinephrin vernebelt (4 mg), SAA Tranexamsäure (KI Schwangerschaft),
 * BPR Verbrennung (Kind max. 10 ml/kg/h, keine Kühlung durch den RD), SAA VEL (≤ 12 J. 10 ml/kg), SAA Naloxon und die Fälle der App.
 * Karten-id kv-<id>-<n>: n nie ändern. */
window.ET_KV = window.ET_KV || [];
window.ET_KV.push(
  {
    id: 'geburt', name: 'Austreibungsphase (Geburt steht unmittelbar bevor)', bereich: 5, kurz: 'Geburt vor Ort statt Transport',
    leit: ['Presswehen alle 2–3 min oder häufiger, unwillkürlicher Pressdrang („wie Stuhldrang“)', 'In der Wehe klafft die Vulva, der kindliche Kopf wird sichtbar', 'Blasensprung, Mehrgebärende oft sehr schnell', 'Mutterpass: Termin, Kindslage, Risiken'],
    dd: ['Eröffnungsphase (regelmäßige Wehen, kein Pressdrang – Transport möglich)', 'Vorwehen', 'Vorzeitiger Blasensprung ohne Wehen', 'Vorzeitige Plazentalösung / Placenta praevia (Blutung)', 'Obstipation / Kolik bei nicht bemerkter Schwangerschaft'],
    red: ['Kopf sichtbar oder Pressdrang: Geburt vor Ort vorbereiten, nicht transportieren', '„Sehen, nicht tasten“ (BPR) – keine vaginale Untersuchung', 'Frühgeburt, Beckenendlage, Mehrlinge, grünes Fruchtwasser, Blutung = Risikogeburt → Notarzt, Neonatologie', 'Abnabeln: bis 60 s warten, 15–20 cm vom Nabel; Neugeborenes trocknen und warm halten, APGAR nach 1 / 5 / 10 min'],
    faelle: ['geburt', 'geburt2'], src: 'Krankheitsbild „Notgeburt“ (Kompendium) · BPR 2025 Geburtsbegleitung · Fälle „Das dritte Kind hat es eilig“, „Presswehen im 3. Stock“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '31 J., dritte Schwangerschaft, 39. SSW. Die Fruchtblase ist vor 20 Minuten geplatzt, die Wehen kommen alle 1–2 Minuten, sie stöhnt und presst bei jeder Wehe unwillkürlich mit. In der Wehe siehst du dunkle Haare am Scheideneingang. Beide Kinder vorher kamen „sehr schnell“. HF 104/min, RR 128/78 mmHg.',
        falsch: [['Eröffnungsphase, Transport möglich', 'Pressdrang und sichtbarer Kopf sind Zeichen der Austreibungsphase – jetzt nicht mehr transportieren.'], ['Vorwehen', 'Vorwehen sind unregelmäßig und machen keinen Pressdrang, keinen Blasensprung und keinen sichtbaren Kopf.'], ['Vorzeitige Plazentalösung', 'Keine Blutung, kein Dauerschmerz, Uterus entspannt sich zwischen den Wehen.']],
        warum: ['Wehen alle 1–2 min, unwillkürlicher Pressdrang', 'Kopf in der Wehe sichtbar', 'Mehrgebärende mit schnellen Geburten → Geburt vor Ort vorbereiten'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Austreibungsphase bei nicht bemerkter Schwangerschaft',
        txt: '19 J., übergewichtig, sitzt seit einer halben Stunde auf der Toilette: „Ich hab so Bauchkrämpfe und muss dauernd drücken, als ob ich Stuhlgang hätte.“ Die Krämpfe kommen etwa alle 2 Minuten. Eine Schwangerschaft schließt sie aus, die Regel sei „schon immer unregelmäßig“. Klare Flüssigkeit ist abgegangen, im Becken siehst du in einer Krampfwelle etwas Rundes mit Haaren. HF 112/min, RR 134/82 mmHg.',
        falsch: [['Obstipation / Darmkolik', 'Regelmäßige Krämpfe alle 2 min mit Pressdrang, Fruchtwasser und sichtbarem Kopf – das ist eine Geburt.'], ['Nierenkolik', 'Kolikschmerz passt, aber nicht Pressdrang, Flüssigkeitsabgang und sichtbarer Kopf.'], ['Rupturierte Extrauteringravidität', 'Die macht in den ersten Wochen Schmerz und Schock, keine Wehen mit sichtbarem Kind.']],
        warum: ['„Stuhldrang“ alle 2 min = Presswehen', 'Blasensprung (klare Flüssigkeit), Kopf sichtbar', 'Nicht bemerkte Schwangerschaft möglich – Kind nicht in die Toilette gebären lassen, Geburt vor Ort'] },
      { n: 'v3', typ: 'DD',
        txt: '26 J., erstes Kind, 40. SSW. Seit 9 Stunden Wehen, jetzt alle 2 Minuten für 60–90 Sekunden. Der Partner meint, „beim ersten Kind dauert es noch, wir fahren in die Klinik“. Sie sagt, sie müsse pressen, und tut es in der Wehe. Dabei wölbt sich der Damm vor und die Vulva klafft. Keine Blutung, Fruchtwasser klar. HF 100/min, RR 126/80 mmHg.',
        falsch: [['Eröffnungsphase, Transport möglich', 'Auch bei Erstgebärenden: Pressdrang + vorgewölbter Damm + klaffende Vulva = Austreibungsphase. Eine Geburt im RTW in Bewegung wäre gefährlicher.'], ['Vorzeitiger Blasensprung ohne Wehen', 'Hier gibt es kräftige, regelmäßige Wehen.'], ['Placenta praevia', 'Keine Blutung.']],
        warum: ['Wehen alle 2 min, 60–90 s, nach 9 Stunden', 'Pressdrang, Damm wölbt sich vor, Vulva klafft', 'Geburt vor Ort vorbereiten, Hebamme / Notarzt nachfordern'] }
    ]
  },
  {
    id: 'eklampsie', name: 'Eklampsie', bereich: 5, kurz: 'Krampfanfall bei Präeklampsie – ab der 20. SSW bis Tage nach der Geburt',
    leit: ['RR ≥ 140/90 mmHg nach der 20. SSW (schwer ≥ 160/110)', 'Prodromi: Kopfschmerz, Augenflimmern, Übelkeit, rechter Oberbauchschmerz (HELLP), lebhafte Reflexe, Ödeme', 'Generalisierter tonisch-klonischer Anfall', 'Auch im Wochenbett (bis Tage nach der Geburt)'],
    dd: ['Epilepsie', 'Hypoglykämie', 'Hirnblutung / Sinusvenenthrombose', 'Vena-cava-Kompressionssyndrom (Hypotonie)', 'Gallenkolik / Gastritis (bei HELLP-Schmerz)'],
    red: ['Linksseitenlage 15–30°, Atemweg, O₂ nach SAA', 'Status > 5 min: Midazolam nach SAA', 'Kein Urapidil durch NotSan (KI Schwangerschaft); Magnesium und RR-Senkung = Notarzt (nicht unter 150/100)', 'Rechter Oberbauchschmerz = HELLP (Leberkapselruptur)'],
    faelle: ['eklampsie'], src: 'Krankheitsbild „Präeklampsie, Eklampsie, HELLP & Vena-cava-Syndrom“ (Kompendium) · SAA Urapidil, Midazolam · Fall „Krampf in der 34. Schwangerschaftswoche“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '29 J., 34. SSW, erste Schwangerschaft. Der Ehemann: „Seit gestern Kopfschmerzen und Flimmern vor den Augen, die Füße sind ganz dick.“ Jetzt liegt sie auf dem Boden und krampft am ganzen Körper, die Lippen sind bläulich. RR 178/116 mmHg, HF 104/min, SpO₂ 88 %, BZ 98 mg/dl. Keine Epilepsie bekannt.',
        falsch: [['Epilepsie', 'Keine Epilepsie bekannt; Hochdruck + Kopfschmerz + Augenflimmern in der Schwangerschaft zeigen die Ursache.'], ['Hypoglykämie', 'BZ 98 mg/dl schließt sie aus.'], ['Vena-cava-Kompressionssyndrom', 'Das macht Hypotonie und Schwindel, keinen Krampfanfall mit RR 178/116 mmHg.']],
        warum: ['Schwangerschaft > 20. SSW + RR ≥ 160/110 mmHg', 'Prodromi: Kopfschmerz, Augenflimmern, Ödeme', 'Generalisierter Anfall → Linksseitenlage, Midazolam bei > 5 min nach SAA, Notarzt'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Eklampsie im Wochenbett',
        txt: '33 J., hat vor drei Tagen in der Klinik ein gesundes Kind geboren und ist seit gestern zu Hause. Seit heute früh starker Kopfschmerz und Sehstörungen, jetzt hatte sie einen Krampfanfall mit Zuckungen am ganzen Körper, sie ist noch verwirrt. Zungenbiss. RR 168/110 mmHg, HF 96/min, BZ 104 mg/dl, Temp. 36,9 °C.',
        falsch: [['Epilepsie (Erstanfall)', 'Bei Hochdruck, Kopfschmerz und Sehstörung wenige Tage nach der Geburt zuerst an die Eklampsie denken.'], ['Hypoglykämie', 'BZ 104 mg/dl schließt sie aus.'], ['Psychogener Anfall', 'Zungenbiss, postiktale Verwirrtheit und RR 168/110 mmHg sprechen dagegen.']],
        warum: ['Eklampsie ist bis Tage nach der Geburt möglich', 'Kopfschmerz, Sehstörung, RR ≥ 160/110 mmHg', 'Generalisierter Anfall mit Zungenbiss'] },
      { n: 'v3', typ: 'DD', richtig: 'Schwere Präeklampsie mit V.a. HELLP (drohende Eklampsie)',
        txt: '35 J., 33. SSW. Seit zwei Stunden heftiger Schmerz unter dem rechten Rippenbogen, Übelkeit, einmal erbrochen. Dazu Kopfschmerz und „Sternchen sehen“. Gesicht und Hände geschwollen, die Reflexe sind sehr lebhaft. Kein Krampf. RR 172/112 mmHg, HF 98/min, Temp. 36,8 °C.',
        falsch: [['Gallenkolik', 'Rechter Oberbauch passt – aber RR 172/112 mmHg, Kopfschmerz und Augenflimmern in der Schwangerschaft machen den HELLP-Schmerz (Leberkapsel) viel wahrscheinlicher.'], ['Migräne', 'Migräne erklärt weder den Oberbauchschmerz noch RR 172/112 mmHg mit Ödemen.'], ['Akute Gastritis', 'Übelkeit passt, aber nicht der Hochdruck mit neurologischen Prodromi.']],
        warum: ['RR ≥ 160/110 mmHg nach der 20. SSW', 'Rechter Oberbauchschmerz = HELLP-Verdacht', 'Kopfschmerz, Augenflimmern, lebhafte Reflexe = Krampf droht → Linksseitenlage, Reizabschirmung, Notarzt'] }
    ]
  },
  {
    id: 'venacava', name: 'Vena-cava-Kompressionssyndrom', bereich: 5, kurz: 'Uterus drückt in Rückenlage die untere Hohlvene ab (ab ca. 20. SSW)',
    leit: ['Schwangere ab ca. 20. SSW in Rückenlage', 'Schwindel, Schwarzwerden vor Augen, Blässe, Schwitzen, Übelkeit', 'Hypotonie, Tachykardie', 'Besserung in Linksseitenlage innerhalb von 1–2 min'],
    dd: ['Blutung (Plazentalösung, Trauma)', 'Lungenarterienembolie', 'Vasovagale Synkope', 'Hypoglykämie', 'Präeklampsie (aber Hypertonie)'],
    red: ['Keine Rückenlage ab der 20. SSW – auch auf Trage und Vakuummatratze 15–30° links kippen', 'Keine Besserung nach Lagerung → andere Ursache (Blutung, LAE)', 'Minderdurchblutung des Kindes', 'Reanimation Schwangerer: Uterus manuell nach links verschieben'],
    faelle: ['venacava'], src: 'Krankheitsbild „Präeklampsie, Eklampsie, HELLP & Vena-cava-Syndrom“ (Kompendium) · Fall „Schwarz vor Augen auf dem Sofa“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '30 J., 36. SSW, liegt flach auf dem Rücken auf dem Sofa, blass und schweißig: „Mir ist so schwindelig, alles wird schwarz.“ Keine Bauchschmerzen, keine Blutung, keine Atemnot. RR 82/48 mmHg, HF 122/min, SpO₂ 97 %, BZ 96 mg/dl. Nach dem Drehen auf die linke Seite: nach 2 Minuten RR 114/70 mmHg, HF 94/min, ihr geht es besser.',
        falsch: [['Lungenarterienembolie', 'Keine Atemnot, SpO₂ 97 %, und die schnelle Besserung durch Lagerung passt nicht.'], ['Vorzeitige Plazentalösung', 'Kein Dauerschmerz, keine Blutung, kein harter Uterus.'], ['Hypoglykämie', 'BZ 96 mg/dl schließt sie aus.']],
        warum: ['Spätschwangerschaft + Rückenlage', 'Hypotonie, Tachykardie, Blässe, Schwindel', 'Besserung in Linksseitenlage innerhalb von 2 min'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Vena-cava-Kompressionssyndrom bei Immobilisation in Rückenlage',
        txt: '27 J., 30. SSW, nach einem Auffahrunfall mit geringer Geschwindigkeit wegen Nackenschmerz auf der Vakuummatratze immobilisiert. Nach einigen Minuten wird ihr übel und schwindelig, sie wird blass. Keine Bauchschmerzen, keine Blutung, Neurologie unauffällig. RR 86/52 mmHg, HF 124/min. Ihr kippt die Vakuummatratze um 20° nach links – nach 2 Minuten RR 116/72 mmHg, HF 96/min.',
        falsch: [['Hämorrhagischer Schock (innere Blutung)', 'Muss nach Trauma immer mitgedacht werden – aber die rasche Normalisierung allein durch das Kippen spricht für die Kompression. Weiter überwachen.'], ['Neurogener Schock', 'Keine neurologischen Ausfälle, keine Bradykardie.'], ['Vasovagale Synkope', 'Die Besserung kam durch Linkskippen, nicht durch Flachlagerung – sie lag ja schon flach.']],
        warum: ['30. SSW + Rückenlage auf der Vakuummatratze', 'Hypotonie und Tachykardie ohne Blutungszeichen', 'Besserung nach Kippen um 15–30° links'] },
      { n: 'v3', typ: 'DD',
        txt: '34 J., 38. SSW, hat sich in der warmen Badewanne weit zurückgelehnt, beim Aufstehen wurde ihr schwarz vor Augen, der Mann hat sie auf den Rücken auf den Badezimmerboden gelegt. Sie ist wach, blass, schwitzt, ihr ist übel. Kein Krampf, keine Blutung, Bauch weich, keine Wehen. RR 84/50 mmHg, HF 118/min, BZ 92 mg/dl. Auf der linken Seite geht es ihr nach kurzer Zeit deutlich besser.',
        falsch: [['Vasovagale Synkope', 'Bei der Reflexsynkope wird der Puls langsam und Flachlagerung hilft – hier Tachykardie, und erst die Linksseitenlage bessert.'], ['Vorzeitige Plazentalösung', 'Bauch weich, keine Schmerzen, keine Blutung.'], ['Präeklampsie', 'Präeklampsie macht Hochdruck, nicht RR 84/50 mmHg.']],
        warum: ['Am Termin in Rückenlage (Wanne, dann Boden)', 'Wärme verstärkt den Blutdruckabfall', 'Hypotonie + Tachykardie, Besserung in Linksseitenlage'] }
    ]
  },
  {
    id: 'atonie', name: 'Postpartale Blutung (Uterusatonie)', bereich: 5, kurz: 'Blutung ≥ 500 ml nach der Geburt, zu 80 % durch einen schlaffen Uterus',
    leit: ['Blutung nach Geburt des Kindes / der Plazenta, oft schwallartig, Blutverlust wird unterschätzt', 'Uterus weich, groß, Fundus am oder über dem Nabel', 'Schockzeichen: Tachykardie, Blässe, Unruhe, später Hypotonie', 'Risiko: viele Geburten, großes Kind, Mehrlinge, lange oder sehr schnelle Geburt'],
    dd: ['Geburtsverletzung (Damm-, Scheiden-, Zervixriss – Uterus hart)', 'Plazentareste / unvollständige Plazenta', 'Gerinnungsstörung', 'Uterusruptur'],
    red: ['Kind anlegen, Harnblase entleeren, Uterus von außen halten und anreiben (BPR)', 'Oxytocin durch den Notarzt; Tranexamsäure postpartal = Notarzt-Entscheidung (SAA: KI Schwangerschaft)', 'Plazenta mitnehmen (Vollständigkeit)', 'Schock: VEL, Wärme, Eiltransport mit Voranmeldung'],
    faelle: ['atonie'], src: 'Krankheitsbild „Notgeburt“ (Kompendium) · BPR 2025 Geburtsbegleitung · Fall „Die Hausgeburt ging gut – aber es blutet“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '36 J., vor 40 Minuten zu Hause das vierte Kind geboren, 4.200 g, die Plazenta kam vor 20 Minuten. Die Unterlagen sind blutdurchtränkt, du schätzt mindestens 1 Liter. Der Uterus ist von außen weich und reicht bis über den Nabel. Sie ist blass und zittrig. HF 128/min, RR 86/50 mmHg, SpO₂ 95 %.',
        falsch: [['Dammriss', 'Ein Riss blutet bei hartem, gut kontrahiertem Uterus – hier ist der Uterus weich und groß.'], ['Placenta praevia', 'Das ist eine Blutung vor der Geburt.'], ['Gerinnungsstörung', 'Keine Hinweise (keine Petechien, keine Vorerkrankung); 80 % der Blutungen nach der Geburt sind atonisch.']],
        warum: ['Blutung ≥ 500 ml nach der Geburt', 'Uterus weich, Fundus über dem Nabel', 'Risiko: viertes Kind, großes Kind'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Postpartale Blutung (Uterusatonie) nach Stunden',
        txt: '38 J., hat vor drei Stunden zu Hause ihr sechstes Kind geboren, die Hebamme ist danach gegangen. Jetzt ruft der Mann: Sie sei so müde und kaum wach zu halten, die Vorlage sei „ein bisschen voll“. Unter ihr liegt ein großer Blutfleck im Bett. Der Uterus ist weich und reicht bis zum Nabel. Blass, kalt. HF 118/min, RR 100/62 mmHg.',
        falsch: [['Normale Nachblutung (Wochenfluss)', 'Der Wochenfluss macht keine Müdigkeit, Blässe und HF 118/min – der Blutverlust im Bett wird unterschätzt.'], ['Vasovagale Synkope', 'Kalt, blass und tachykard bei weichem Uterus: Das ist Volumenmangel, keine Reflexreaktion.'], ['Geburtsverletzung (Scheidenriss)', 'Dann wäre der Uterus hart kontrahiert.']],
        warum: ['Atonie auch Stunden nach der Geburt möglich', 'Viele Geburten = Risiko', 'Müdigkeit, Blässe, Tachykardie, weicher Uterus'] },
      { n: 'v3', typ: 'DD',
        txt: '30 J., Geburt vor 30 Minuten, Plazenta vollständig mitgebracht. Es blutet schwallweise. Wenn du den Uterus von außen hältst und anreibst, wird er hart und die Blutung lässt deutlich nach; lässt du los, wird er wieder weich und es blutet erneut. Keine Petechien. HF 116/min, RR 98/60 mmHg.',
        falsch: [['Geburtsverletzung (Damm- / Scheidenriss)', 'Ein Riss blutet unabhängig vom Tonus des Uterus weiter; hier steuert der Uterustonus die Blutung.'], ['Plazentaretention', 'Die Plazenta ist vollständig geboren.'], ['Gerinnungsstörung', 'Die Blutung lässt beim Anreiben nach – das spricht für eine mechanische Ursache, nicht für fehlende Gerinnung.']],
        warum: ['Blutung abhängig vom Uterustonus', 'Anreiben → Uterus hart → Blutung weniger', 'Weiter halten und anreiben, Blase entleeren, Kind anlegen, Notarzt (Oxytocin)'] }
    ]
  },
  {
    id: 'praevia', name: 'Placenta praevia', bereich: 5, kurz: 'Plazenta liegt vor dem Muttermund – schmerzlose Blutung im letzten Drittel',
    leit: ['Schmerzlose, hellrote vaginale Blutung, meist ab der 28. SSW', 'Uterus weich, nicht druckschmerzhaft, keine Dauerkontraktion', 'Oft wiederholte (Warn-)Blutungen, Auslöser z.B. Geschlechtsverkehr', 'Mutterpass: „tiefsitzende Plazenta“; Risiko: frühere Kaiserschnitte'],
    dd: ['Vorzeitige Plazentalösung (Dauerschmerz, brettharter Uterus, Schock größer als sichtbare Blutung)', 'Zeichnungsblutung bei Geburtsbeginn', 'Uterusruptur', 'Blutung aus Scheide / Muttermund'],
    red: ['Nie vaginal untersuchen oder tamponieren', 'Linksseitenlage, Schockbehandlung, Eiltransport in eine Klinik mit Geburtshilfe und Neonatologie', 'Schwangere kompensieren lange – Blutdruck fällt spät', 'Keine Tranexamsäure (SAA: KI Schwangerschaft)'],
    faelle: ['praevia'], src: 'Krankheitsbild „Notgeburt“ (Kompendium) · Fall „Blutung in der 32. Woche – ohne Schmerzen“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '33 J., 32. SSW, steht im Badezimmer, auf dem Boden hellrote Blutstropfen: „Es tut gar nicht weh, aber es hört nicht auf.“ Der Bauch ist weich, nicht druckschmerzhaft, keine Wehen. Im Mutterpass: „Plazenta tiefsitzend, Kontrolle“. HF 112/min, RR 98/60 mmHg.',
        falsch: [['Vorzeitige Plazentalösung', 'Die macht heftigen Dauerschmerz und einen brettharten Uterus; hier schmerzlos und weich.'], ['Uterusruptur', 'Plötzlicher heftiger Schmerz, meist unter der Geburt oder nach Kaiserschnitt – hier schmerzlos.'], ['Beginnende Geburt', 'Keine Wehen, 32. SSW, hellrote Blutung statt blutig-schleimiger Zeichnung.']],
        warum: ['Schmerzlose hellrote Blutung im letzten Drittel', 'Uterus weich, keine Wehen', 'Mutterpass: tiefsitzende Plazenta → nicht vaginal untersuchen'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Placenta praevia (Warnblutung)',
        txt: '29 J., 30. SSW, nach dem Geschlechtsverkehr eine kleine Menge hellroten Blutes, „nur ein paar Tropfen“, keine Schmerzen. Vor zwei Wochen sei das schon einmal passiert und habe von selbst aufgehört, beim Frauenarzt war sie noch nicht. Bauch weich, keine Wehen. HF 88/min, RR 118/72 mmHg.',
        falsch: [['Zeichnungsblutung (Geburtsbeginn)', 'Erst kurz vor der Geburt, mit Wehen; hier 30. SSW ohne Wehen.'], ['Harmlose Kontaktblutung am Muttermund', 'Möglich – aber wiederholte schmerzlose Blutungen im letzten Drittel müssen bis zum Beweis des Gegenteils als Placenta-Warnblutung gelten.'], ['Vorzeitige Plazentalösung', 'Keine Schmerzen, Uterus weich.']],
        warum: ['Wiederholte schmerzlose Blutung ab der 28. SSW', 'Auslöser Geschlechtsverkehr', 'Kleine Blutung kann jederzeit massiv werden → Klinik, nicht vaginal untersuchen'] },
      { n: 'v3', typ: 'DD',
        txt: '37 J., 34. SSW, zwei frühere Kaiserschnitte. Plötzlich starke hellrote Blutung, das Badetuch ist durchtränkt. Keine Schmerzen, der Uterus ist zwischen deinen Händen weich, keine Kontraktion tastbar. Sie ist blass und ängstlich. HF 124/min, RR 96/58 mmHg.',
        falsch: [['Vorzeitige Plazentalösung', 'Typisch wären Dauerschmerz und brettharter Uterus, dunkles Blut und ein Schock, der größer ist als die sichtbare Blutung.'], ['Uterusruptur', 'Frühere Kaiserschnitte erhöhen das Risiko – aber eine Ruptur macht heftigen Schmerz, meist unter Wehen.'], ['Fehlgeburt', 'In der 34. SSW spricht man nicht mehr von Fehlgeburt; und es gibt keine Wehen.']],
        warum: ['Schmerzlos, hellrot, Uterus weich', 'Risiko: frühere Kaiserschnitte', 'Schockzeichen → Linksseitenlage, VEL, Eiltransport mit Voranmeldung'] }
    ]
  },
  {
    id: 'eug', name: 'Rupturierte Extrauteringravidität', bereich: 5, kurz: 'Schwangerschaft außerhalb der Gebärmutter (meist Eileiter) – innere Blutung',
    leit: ['Frau im gebärfähigen Alter, Regel ausgeblieben (meist 5.–10. Woche)', 'Plötzlicher einseitiger Unterbauchschmerz, oft Schmierblutung', 'Schulterschmerz (Blut unter dem Zwerchfell), Stuhldrang, Kollaps auf der Toilette', 'Schock bei geringer vaginaler Blutung', 'Risiko: Spirale, frühere Eileiterentzündung oder EUG, künstliche Befruchtung'],
    dd: ['Appendizitis', 'Stielgedrehte / rupturierte Ovarialzyste', 'Fehlgeburt (starke vaginale Blutung, Schmerz mittig)', 'Nierenkolik', 'Harnwegsinfekt'],
    red: ['Bei jeder Frau mit Unterbauchschmerz oder Schock: letzte Regel? Schwangerschaft möglich?', 'Keine Tranexamsäure (SAA: KI Schwangerschaft)', 'Schocktherapie, Eiltransport in eine Klinik mit Gyn-OP, Voranmeldung'],
    faelle: ['eug'], src: 'Krankheitsbild „Notgeburt“ (Kompendium) · Themenfeld 8 · Fall „Unterbauchschmerz und Schulterschmerz“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '28 J., auf der Toilette plötzlich kollabiert, jetzt zusammengekrümmt auf dem Badezimmerboden. Stechender Schmerz im linken Unterbauch, dazu Schmerz in der linken Schulter. Die letzte Regel war vor sieben Wochen, „die kommt bei mir oft später“. Etwas Schmierblutung. Blass, schweißig. HF 126/min, RR 88/56 mmHg, Temp. 36,6 °C.',
        falsch: [['Appendizitis', 'Eher rechts, langsamer Beginn, Fieber; kein Schock und kein Schulterschmerz.'], ['Nierenkolik', 'Flankenschmerz mit Ausstrahlung in die Leiste, unruhig umherlaufend, kein Schock.'], ['Stielgedrehte Ovarialzyste', 'Heftiger einseitiger Schmerz passt, aber kein Schock mit Schulterschmerz – und die Regel ist ausgeblieben.']],
        warum: ['Regel 7 Wochen her = Frühschwangerschaft möglich', 'Einseitiger Unterbauchschmerz + Kollaps + Schock', 'Schulterschmerz: Blut reizt das Zwerchfell'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Rupturierte Extrauteringravidität trotz Spirale',
        txt: '34 J., hat seit Jahren eine Spirale, „schwanger kann ich nicht sein“. Vor drei Wochen hatte sie eine schwache, kurze Blutung, die sie für die Regel hielt. Seit einer Stunde krampfartiger Unterbauchschmerz rechts, Stuhldrang, auf der Toilette wurde ihr schwarz vor Augen. Bauch gespannt, Schulter rechts schmerzt beim Hinlegen. HF 120/min, RR 92/58 mmHg, Temp. 36,8 °C.',
        falsch: [['Gastroenteritis', 'Stuhldrang passt (Blut im Douglas-Raum), aber nicht Schock, gespannter Bauch und Schulterschmerz.'], ['Vasovagale Synkope', 'Nach einer Reflexsynkope erholt man sich; hier bleiben Tachykardie, Hypotonie und Bauchschmerz.'], ['Harnwegsinfekt', 'Kein Brennen, kein Fieber; der Schock passt nicht.']],
        warum: ['Spirale schützt vor Schwangerschaft in der Gebärmutter, erhöht aber den Anteil der EUG', 'Schwache „Regel“ kann eine Schmierblutung gewesen sein', 'Schock, Stuhldrang, Schulterschmerz = innere Blutung'] },
      { n: 'v3', typ: 'DD',
        txt: '31 J., schwanger nach künstlicher Befruchtung, 6. Woche, Ultraschall war noch nicht. Plötzlich stechender Schmerz im rechten Unterbauch, wenig dunkle Schmierblutung, dann Schwindel und Kaltschweißigkeit. Der Bauch ist im rechten Unterbauch druckschmerzhaft und zunehmend gespannt. HF 122/min, RR 90/54 mmHg, Temp. 36,7 °C.',
        falsch: [['Stielgedrehte Ovarialzyste', 'Kann ähnlich schmerzen, macht aber meist keinen Schock; Schwangerschaft in der 6. Woche + Schock = EUG, bis das Gegenteil bewiesen ist.'], ['Fehlgeburt', 'Bei einer Fehlgeburt blutet es stark aus der Scheide, der Schmerz ist krampfartig in der Mitte; hier wenig Blutung, aber Schock.'], ['Appendizitis', 'Kein Fieber, plötzlicher Beginn mit Schock.']],
        warum: ['Frühschwangerschaft ohne gesicherte Lage in der Gebärmutter', 'Einseitiger Schmerz + wenig Blutung + Schock', 'Künstliche Befruchtung erhöht das Risiko'] }
    ]
  },
  {
    id: 'nabelschnur', name: 'Nabelschnurvorfall', bereich: 5, kurz: 'Nabelschnur liegt nach dem Blasensprung vor dem Kind – Kompression, kindliche Asphyxie',
    leit: ['Nach Blasensprung: Strang (weißlich-bläulich, glänzend, evtl. pulsierend) in oder vor der Scheide', 'Risiko: Beckenendlage, Querlage, Frühgeburt, Mehrlinge (zweiter Zwilling), viel Fruchtwasser', 'Mutter selbst oft stabil – Gefahr für das Kind'],
    dd: ['Normale Austreibungsphase', 'Beckenendlage mit Fuß in der Scheide', 'Nachgeburt (Plazenta)', 'Placenta praevia (Blutung)'],
    red: ['Zeitkritisch: Beckenhochlagerung bzw. Knie-Ellenbogen-Lage, nicht pressen lassen', 'Vorangehenden Teil vaginal hochdrücken und halten, Nabelschnur nicht zurückschieben, feucht-warm abdecken', 'Eiltransport mit Voranmeldung (Notsectio), Notarzt (Tokolyse)'],
    faelle: ['nabelschnur'], src: 'Krankheitsbild „Notgeburt“ (Kompendium) · BPR 2025 Geburtsbegleitung · Fall „Blasensprung – und da hängt etwas“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '32 J., 37. SSW, Kind in Beckenendlage laut Mutterpass. Beim Blasensprung im Badezimmer sei „etwas herausgerutscht“: Vor der Scheide hängt ein glänzender, bläulich-weißer Strang, der pulsiert. Leichte, unregelmäßige Wehen, kein Pressdrang, keine Blutung. HF 96/min, RR 124/76 mmHg.',
        falsch: [['Normale Austreibungsphase', 'Kein Pressdrang, kein Kopf sichtbar – stattdessen ein pulsierender Strang.'], ['Placenta praevia', 'Keine Blutung; die Plazenta ist kein pulsierender Strang.'], ['Schulterdystokie', 'Die tritt erst auf, wenn der Kopf geboren ist und die Schultern stecken bleiben.']],
        warum: ['Blasensprung + pulsierender Strang vor der Scheide', 'Risiko: Beckenendlage', 'Sofort Beckenhochlagerung / Knie-Ellenbogen, Kind hochdrücken, Eiltransport'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Nabelschnurvorfall beim zweiten Zwilling',
        txt: '28 J., Zwillinge, 35. SSW, das erste Kind kam vor zehn Minuten überraschend zu Hause, ist abgenabelt und schreit. Jetzt platzt eine zweite Fruchtblase, und vor der Scheide erscheint eine glänzende, pulsierende Schlinge. Die Plazenta ist noch nicht geboren. Keine starke Blutung. HF 104/min, RR 118/74 mmHg.',
        falsch: [['Nachgeburt (Plazenta des ersten Zwillings)', 'Die Plazenta ist ein flacher, schwammiger Kuchen, kein pulsierender Strang – und es gab gerade einen zweiten Blasensprung.'], ['Normale Austreibung des zweiten Zwillings', 'Vor dem Kind liegt die Nabelschnur – das ist der Notfall.'], ['Placenta praevia', 'Keine Blutung, die Geburt ist schon im Gang.']],
        warum: ['Zweiter Zwilling: viel Platz, oft keine Kopflage → Vorfall-Risiko', 'Pulsierende Schlinge nach dem zweiten Blasensprung', 'Gefahr für das zweite Kind, Mutter stabil'] },
      { n: 'v3', typ: 'DD',
        txt: '30 J., 36. SSW. Nach dem Blasensprung zu Hause sieht der Partner „etwas in der Scheide“. Du siehst einen weißlich glänzenden, fingerdicken Strang, in dem es leicht pulsiert. Keine Zehen, keine Haut, keine Haare zu sehen. Noch keine kräftigen Wehen, kein Pressdrang, klares Fruchtwasser.',
        falsch: [['Beckenendlage mit Fuß in der Scheide', 'Ein Fuß hat Haut und Zehen und pulsiert nicht; hier ist es ein glänzender, pulsierender Strang.'], ['Normale Austreibungsphase', 'Kein Pressdrang, kein sichtbarer Kopf.'], ['Vorzeitiger Blasensprung ohne Komplikation', 'Ein Blasensprung allein zeigt kein Gewebe in der Scheide.']],
        warum: ['Pulsierender, glänzender Strang nach Blasensprung', 'Kind ist noch nicht im Becken fixiert → Schnur rutscht vor', 'Nicht zurückschieben, feucht-warm abdecken, Becken hoch'] }
    ]
  },
  {
    id: 'fieberkrampf', name: 'Fieberkrampf', bereich: 5, kurz: 'Krampfanfall bei Fieber, 6 Monate bis 5 Jahre',
    leit: ['Alter 6 Monate – 5 Jahre, Fieber (oft rascher Anstieg), häufig Infekt der oberen Atemwege', 'Generalisierter tonisch-klonischer Anfall, meist < 5 min', 'Danach kurze Müdigkeit, dann wieder wach und spielt', 'Oft Familienangehörige mit Fieberkrämpfen'],
    dd: ['Meningitis / Enzephalitis (Nackensteife, Petechien, lange Eintrübung, < 12 Monate)', 'Epilepsie', 'Hypoglykämie', 'Schüttelfrost (ohne Bewusstseinsverlust)', 'Intoxikation'],
    red: ['Status > 5 min: Midazolam nach SAA nach Gewicht (Repetition nasal erst > 10 kg, buccal erst ab 5 J.)', 'Antipyrese ab > 38,5 °C nach SAA', 'Komplizierter Verlauf: > 15 min, fokal, mehrfach in 24 h, < 6 Monate → immer Klinik', 'Nicht wegdrückbare Petechien = Meningokokken'],
    faelle: ['fieberkrampf'], src: 'Krankheitsbild „Krampfanfall beim Kind“ (Kompendium) · SAA Midazolam · Fall „Das Kleinkind zuckt und ist heiß“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '20 Monate, seit dem Nachmittag Schnupfen und Fieber. Die Eltern: Er sei plötzlich steif geworden und habe etwa zwei Minuten an Armen und Beinen gezuckt, die Augen verdreht. Jetzt ist er müde, weint aber kräftig, wenn du ihn untersuchst, und bewegt alle Glieder. Keine Hautflecken. Temp. 39,4 °C, HF 150/min, SpO₂ 97 %, BZ 104 mg/dl.',
        falsch: [['Meningitis', 'Er weint kräftig, bewegt alles, keine Petechien – trotzdem auf Nackensteife und Bewusstsein im Verlauf achten.'], ['Epilepsie (Erstmanifestation ohne Fieber)', 'Hier hat er Fieber im typischen Alter – das ist der Auslöser.'], ['Schüttelfrost', 'Beim Schüttelfrost bleibt das Kind wach; hier war es bewusstlos mit verdrehten Augen.']],
        warum: ['Alter 6 Monate – 5 Jahre + Fieber', 'Generalisierter Anfall ca. 2 min', 'Rasche Erholung, keine fokalen Zeichen'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Fieberkrampf mit Status epilepticus',
        txt: '2 J., ca. 12 kg, liegt auf dem Wickeltisch und zuckt rhythmisch an Armen und Beinen. Der Vater: „Seit mindestens sechs Minuten!“ Er ist heiß, blass um den Mund, reagiert nicht. Temp. 39,6 °C, HF 172/min, SpO₂ 89 %, BZ 102 mg/dl.',
        falsch: [['Schüttelfrost bei Fieber', 'Er reagiert nicht und zuckt rhythmisch – das ist ein Anfall.'], ['Meningitis', 'Muss nach dem Anfall geprüft werden (Petechien, Nackensteife, Bewusstsein) – jetzt zählt der Anfall > 5 min.'], ['Hypoglykämie', 'BZ 102 mg/dl schließt sie aus.']],
        warum: ['Anfall > 5 min = Status', 'Fieber im typischen Alter', 'Midazolam nach SAA nach Gewicht, O₂, Seitenlage'] },
      { n: 'v3', typ: 'DD',
        txt: '3 J., seit gestern Grippe, Fieber 39,8 °C. Die Mutter hat einen Anfall von drei Minuten mit Zuckungen am ganzen Körper gesehen. Jetzt, 20 Minuten später, sitzt das Kind auf dem Schoß, trinkt und will spielen. Den Kopf kann es frei nach vorn beugen. Am Bauch ein paar kleine rote Flecken, die unter einem Glas verschwinden. Alle Impfungen sind gemacht. BZ 98 mg/dl.',
        falsch: [['Meningitis', 'Das Kind ist wieder wach, trinkt, spielt, keine Nackensteife, keine nicht wegdrückbaren Petechien. Anders bei Säuglingen < 12 Monate oder langer Eintrübung.'], ['Epilepsie', 'Hohes Fieber im typischen Alter ist der Auslöser.'], ['Hypoglykämie', 'BZ 98 mg/dl schließt sie aus.']],
        warum: ['Kurzer generalisierter Anfall bei hohem Fieber', 'Rasche, vollständige Erholung', 'Keine Meningitis-Zeichen (Nacken frei, Glastest negativ)'] }
    ]
  },
  {
    id: 'krupp', name: 'Pseudokrupp', bereich: 5, kurz: 'Virale Laryngotracheitis: bellender Husten, inspiratorischer Stridor',
    leit: ['6 Monate – ca. 6 Jahre, meist nachts, oft im Herbst / Winter', 'Bellender („Seehund“-)Husten, Heiserkeit, inspiratorischer Stridor', 'Vorher Schnupfen, Fieber meist < 38,5 °C', 'Kind nicht schwer krank wirkend, kein Speichelfluss'],
    dd: ['Epiglottitis (hohes Fieber, kein Husten, Speichelfluss)', 'Fremdkörperaspiration', 'Anaphylaxie / Angioödem', 'Bakterielle Tracheitis'],
    red: ['Kind beruhigen, auf dem Schoß der Eltern lassen, nicht in den Rachen schauen', 'SAA: Prednisolon 100 mg rektal; bei Ruhestridor / Atemnot Epinephrin 4 mg vernebelt (Repetition nach 10 min möglich)', 'Leiser werdender Stridor + Schläfrigkeit + Zyanose = Erschöpfung, nicht Besserung'],
    faelle: ['krupp'], src: 'Krankheitsbild „Pädiatrischer Notfall / PBD“ (Kompendium) · SAA Prednisolon, Epinephrin · Fall „Bellender Husten in der Nacht“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '3 J., ca. 14 kg, seit zwei Tagen Schnupfen. Nachts aufgewacht mit bellendem Husten „wie ein Seehund“ und hörbarem Ziehen beim Einatmen. Heisere Stimme, weint, wenn du näherkommst. Kein Speichelfluss. Temp. 38,0 °C, AF 38/min, HF 142/min, SpO₂ 93 %.',
        falsch: [['Epiglottitis', 'Dafür typisch: hohes Fieber, kein Husten, Speichelfluss, kloßige Sprache – hier bellender Husten bei 38 °C.'], ['Fremdkörperaspiration', 'Kein Ereignis beim Essen oder Spielen, vorher Infekt, bellender Husten.'], ['Asthmaanfall', 'Asthma pfeift beim Ausatmen; hier Stridor beim Einatmen.']],
        warum: ['Bellender Husten + Heiserkeit + inspiratorischer Stridor', 'Nachts, nach Schnupfen, mäßiges Fieber', 'Kind auf dem Schoß lassen, Prednisolon rektal, bei Ruhestridor Epinephrin vernebelt (SAA)'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Schwerer Pseudokrupp mit drohender Erschöpfung',
        txt: '2 J., seit dem Abend bellender Husten und Stridor, die Eltern haben es mit kühler Luft am Fenster versucht. Jetzt ist das Kind auffallend ruhig und schläfrig, der Stridor ist leiser geworden, aber es zieht tief zwischen den Rippen und an der Drosselgrube ein. Haut blass-grau. AF 48/min, HF 176/min, SpO₂ 86 %, Temp. 38,2 °C.',
        falsch: [['Besserung eines Infekts der Atemwege', 'Leiser Stridor mit Schläfrigkeit, Einziehungen und SpO₂ 86 % bedeutet: Es kommt kaum noch Luft durch – Erschöpfung.'], ['Epiglottitis', 'Vorher bellender Husten, mäßiges Fieber, kein Speichelfluss.'], ['Sepsis', 'Kein Fokus außer den Atemwegen; das Bild erklärt sich durch die Atemwegsenge.']],
        warum: ['Stridor wird leiser, Kind wird ruhig = Alarmzeichen', 'Einziehungen, SpO₂ 86 %, Tachykardie, grau-blasse Haut', 'Sofort Epinephrin vernebelt nach SAA, O₂, Notarzt, Beatmungsbereitschaft'] },
      { n: 'v3', typ: 'DD',
        txt: '18 Monate, abends mit leichtem Schnupfen ins Bett gegangen, gegen 1 Uhr plötzlich aufgewacht mit Atemnot, rauem, bellendem Husten und Ziehen beim Einatmen. Kein Essen, kein Spielzeug im Bett, vorher kein Hustenanfall beim Spielen. Er schluckt normal, kein Speichel. Temp. 37,9 °C, AF 36/min, SpO₂ 95 %. Haut unauffällig.',
        falsch: [['Fremdkörperaspiration', 'Der plötzliche Beginn nachts ist typisch für Pseudokrupp; ein Fremdkörper beginnt beim Essen / Spielen mit einem Hustenanfall.'], ['Epiglottitis', 'Kind schluckt normal, kein Speichelfluss, Husten vorhanden, kaum Fieber.'], ['Anaphylaxie', 'Kein Auslöser, keine Hautzeichen, keine Kreislaufreaktion.']],
        warum: ['Plötzlich nachts aus dem Schlaf, nach leichtem Infekt', 'Bellender Husten + inspiratorischer Stridor', 'Kein Speichelfluss, kein hohes Fieber'] }
    ]
  },
  {
    id: 'epiglottitis', name: 'Epiglottitis', bereich: 5, kurz: 'Bakterielle Kehldeckelentzündung – perakut, lebensbedrohlich',
    leit: ['Perakut (Stunden), hohes Fieber > 38,5–39 °C, schwer krank wirkend', 'Kein Husten, kloßige Sprache, Speichelfluss, Schluckschmerz', 'Sitzt nach vorn gebeugt (Tripod), Mund offen, leiser inspiratorischer Stridor', 'Meist ungeimpfte Kinder 2–7 J. (Hib), auch Erwachsene'],
    dd: ['Pseudokrupp (bellender Husten, wenig Fieber)', 'Peritonsillarabszess (Kieferklemme, einseitige Vorwölbung)', 'Fremdkörperaspiration', 'Anaphylaxie / Angioödem'],
    red: ['Kein Mundspatel, nicht in den Rachen schauen, nicht hinlegen – Laryngospasmus, komplette Verlegung', 'Kind bei den Eltern lassen, O₂ vorhalten, Notarzt, Klinik mit Anästhesie / HNO vorinformieren', 'Keine unnötigen Maßnahmen (Zugang) beim wachen Kind'],
    faelle: ['epiglottitis'], src: 'Krankheitsbild „Pädiatrischer Notfall / PBD“ (Kompendium) · BPR obere Atemwege · Fall „Kloßige Stimme, der Speichel läuft“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '4 J., nicht geimpft. Seit dem Mittag hohes Fieber, jetzt sitzt sie auf dem Schoß der Mutter, nach vorn gebeugt, Mund offen, Kinn vorgestreckt. Speichel läuft aus dem Mund, sie spricht kaum und wenn, dann kloßig. Kein Husten. Leises Ziehen beim Einatmen. Temp. 39,8 °C, AF 34/min, HF 152/min, SpO₂ 93 %.',
        falsch: [['Pseudokrupp (Laryngotracheitis)', 'Kein bellender Husten, hohes Fieber, Speichelfluss und kloßige Sprache – das passt nicht.'], ['Tonsillitis', 'Halsschmerz und Fieber passen, aber nicht Speichelfluss, Tripod-Haltung und Stridor.'], ['Fremdkörperaspiration', 'Kein Ereignis, hohes Fieber, Verlauf über Stunden.']],
        warum: ['Perakut, hohes Fieber, ungeimpft', 'Kein Husten, kloßige Sprache, Speichelfluss, Tripod', 'Kein Mundspatel, Kind nicht hinlegen, Notarzt'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Epiglottitis beim Erwachsenen',
        txt: '46 J., männlich, seit dem Morgen rasch zunehmende Halsschmerzen, kann nicht mehr schlucken und spuckt seinen Speichel in ein Taschentuch. Die Stimme klingt kloßig, er sitzt nach vorn gebeugt. Der Hausarzt habe gestern „einen fast normalen Rachen“ gesehen. Leiser Stridor beim Einatmen. Temp. 39,2 °C, HF 118/min, SpO₂ 94 %.',
        falsch: [['Tonsillitis (Angina)', 'Der Rachen ist fast unauffällig – Speichelfluss, kloßige Stimme und Stridor sprechen für eine Schwellung tiefer, am Kehldeckel.'], ['Peritonsillarabszess', 'Typisch sind Kieferklemme und einseitige, sichtbare Vorwölbung im Rachen.'], ['Angioödem (nicht allergisch)', 'Hohes Fieber und rascher Schmerzbeginn sprechen für eine Infektion.']],
        warum: ['Auch Erwachsene erkranken (Hib-Impfung schützt Kinder)', 'Schluckunfähig, Speichelfluss, kloßige Stimme, Stridor, Fieber', 'Unauffälliger Rachen schließt sie nicht aus'] },
      { n: 'v3', typ: 'DD',
        txt: '5 J., hatte schon zweimal Pseudokrupp, die Eltern denken „das ist wieder das“. Aber: Seit vier Stunden steigt das Fieber auf 40 °C, das Kind hustet nicht, will nichts trinken, Speichel läuft aus dem Mund, es sitzt still nach vorn gebeugt und spricht nicht. Kaum hörbares Ziehen beim Einatmen. Nicht geimpft. AF 32/min, HF 160/min.',
        falsch: [['Pseudokrupp', 'Kein bellender Husten, sehr hohes Fieber, Speichelfluss, schwer krank – das ist ein anderes Bild als die früheren Anfälle.'], ['Fremdkörperaspiration', 'Kein Ereignis, Fieber, Verlauf über Stunden.'], ['Anaphylaxie', 'Kein Auslöser, keine Hautzeichen, Fieber.']],
        warum: ['Kein Husten, hohes Fieber, Speichelfluss, Tripod', 'Ungeimpft', 'Eltern-Vermutung („wieder Pseudokrupp“) kritisch prüfen'] }
    ]
  },
  {
    id: 'verbrkind', name: 'Verbrennung / Verbrühung beim Kind', bereich: 5, kurz: 'Thermische Verletzung beim Kind – Kleinkinder meist durch heiße Flüssigkeit',
    leit: ['Kleinkinder: Verbrühung (Tasse, Wasserkocher, Topf) – Ablaufmuster Kinn, Hals, Brust, Arm, Spritzer', 'Ältere Kinder: Flammen, Brandbeschleuniger, Grill', 'Haut dünner → tiefer; Kopf ist ein großer Anteil der Körperoberfläche', 'VKOF: Handfläche des Kindes inkl. Finger = 1 %; Grad I zählt nicht'],
    dd: ['Misshandlung (scharfe Grenzen, symmetrisch, Strumpf- / Handschuhmuster, Geschichte passt nicht)', 'Stromunfall', 'Verätzung', 'Hautinfektion'],
    red: ['Keine Kühlung durch den Rettungsdienst, Laienkühlung beenden – Kinder kühlen schnell aus', 'VEL ab 30 % VKOF oder Inhalationstrauma: max. 10 ml/kg/h (BPR); < 10 % VKOF: Zugang verzichtbar, wenn nicht sofort möglich und Klinik < 30 min', 'Analgesie nach SAA', 'Misshandlungsverdacht: Befund genau dokumentieren, nicht konfrontieren, Klinik informieren'],
    faelle: ['verbrennung_kind'], src: 'Krankheitsbild „Verbrennungstrauma & Inhalationstrauma“ (Kompendium) · BPR 2025 Verbrennung · Themenfeld 8 · Fall „Spiritus in den Grill – 10-jähriger Junge“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Verbrühung beim Kleinkind',
        txt: '15 Monate, hat sich am Tischtuch hochgezogen, eine Tasse frisch aufgebrühter Tee ist über ihn gekippt. Kinn, Hals, rechte Brustseite und rechter Oberarm sind gerötet, mit teils prallen Blasen, nach unten auslaufend, daneben kleine Spritzer. Er schreit. Die Mutter hat ihn kurz unter laufendes Wasser gehalten. Temp. 36,4 °C, HF 168/min.',
        falsch: [['Verbrennung durch Flammen', 'Kein Feuer – heißer Tee ist eine Flüssigkeit; das Ablaufmuster mit Spritzern ist typisch.'], ['Allergische Hautreaktion', 'Blasen direkt nach heißem Tee an der Stelle, wo er hinlief – das ist thermisch.'], ['Verätzung', 'Keine Chemikalie, sondern heißes Wasser.']],
        warum: ['Häufigster Mechanismus beim Kleinkind: heißes Getränk von oben', 'Ablaufmuster (Kinn → Hals → Brust → Arm) mit Spritzern = Unfallmuster', 'Kühlung beenden, warm halten, Analgesie, Handfläche = 1 %'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Verbrennung beim Kind mit V.a. Inhalationstrauma',
        txt: '10 J., hat Spiritus in den glühenden Grill gegossen, eine Stichflamme traf Gesicht, Hals, Brust und Arme. Haare und Augenbrauen vorn fast vollständig weg, im Gesicht Blasen und Ruß, Ruß auch an den Nasenlöchern, die Stimme wird heiser. Nasse Kleidung, er zittert. Temp. 36,0 °C, AF 35/min, HF 140/min, SpO₂ 96 %.',
        falsch: [['Verbrühung ohne Atemwegsbeteiligung', 'Es war eine Flamme, und Ruß, versengte Haare und Heiserkeit zeigen die Atemwege mit beteiligt.'], ['Isolierte CO-Vergiftung', 'CO kann dazukommen, erklärt aber nicht die Blasen und die Heiserkeit.'], ['Pseudokrupp', 'Heiserkeit hier durch Hitze und Rauch, kein Infekt, kein bellender Husten.']],
        warum: ['Stichflamme ins Gesicht', 'Versengte Haare, Ruß an Nase / Mund, Heiserkeit = Inhalationstrauma', 'Kind kühlt schnell aus (36,0 °C) → nasse Kleidung weg, warm halten'] },
      { n: 'v3', typ: 'DD', richtig: 'Verbrühung mit Verdacht auf Misshandlung',
        txt: '2 J., der Freund der Mutter sagt, der Junge sei „allein in die Badewanne geklettert und habe das heiße Wasser aufgedreht“. Beide Füße und Unterschenkel sind gleichmäßig rot mit Blasen, mit einer scharfen, geraden Grenze auf gleicher Höhe, wie Socken. Keine Spritzer, die Fußsohlen sind ausgespart. Der Junge ist still und weint nicht. An den Oberarmen ältere blaue Flecken.',
        falsch: [['Unfallbedingte Verbrühung', 'Beim Unfall zieht das Kind reflexartig weg: unregelmäßige Grenzen, Spritzer, asymmetrisch. Symmetrisches Strumpfmuster mit ausgesparten Sohlen spricht für Eintauchen und Festhalten.'], ['Stromunfall', 'Keine Strommarken, beidseits gleichmäßig.'], ['Sonnenbrand (Grad I)', 'Blasen und scharfe Wasserlinie passen nicht.']],
        warum: ['Symmetrisch, scharfe Wasserspiegelgrenze, Strumpfmuster, Sohlen ausgespart', 'Geschichte passt nicht zum Entwicklungsstand / Verletzungsmuster', 'Ältere Hämatome, auffällig stilles Kind → dokumentieren, Klinik informieren, nicht konfrontieren'] }
    ]
  },
  {
    id: 'bauchkind', name: 'Stumpfes Bauchtrauma beim Kind', bereich: 5, kurz: 'Milz- / Leberverletzung ohne Rippenbruch – kompensierter Schock',
    leit: ['Mechanismus: Fahrradlenker, Beckengurt, Sturz auf Kante, Tritt', 'Prellmarke, Bauchschmerz, Abwehrspannung; Schmerz in der linken Schulter (Milz)', 'Kinderrippen sind elastisch → Organverletzung ohne Rippenbruch', 'Kompensierter Schock: Tachykardie, Rekap. > 2 s, blass, still – Blutdruck lange normal'],
    dd: ['Bauchwandprellung', 'Rippenfraktur mit Pneumothorax', 'Appendizitis', 'Schädel-Hirn-Trauma', 'Wirbelsäulenverletzung (Gurt)'],
    red: ['Blutdruckabfall beim Kind = spätes Zeichen, Kinder kippen abrupt', 'VEL nach SAA ≤ 12 J. 10 ml/kg', 'Gurtmarke über dem Bauch: Darm- und LWS-Verletzung, oft verzögert', 'Zielklinik mit Kinderchirurgie / Traumazentrum'],
    faelle: ['lenker'], src: 'Krankheitsbild „Spezielle Organverletzungen“ (Kompendium) · Themenfeld 8 · SAA VEL · Fall „Mit dem Fahrrad aus der Einfahrt“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Stumpfes Bauchtrauma mit V.a. Milzverletzung (kompensierter Schock)',
        txt: '8 J., ca. 24 kg, mit dem Fahrrad gegen ein Auto, der Lenker hat sich in den linken Oberbauch gebohrt. Er sitzt still am Bordstein, hält sich den Bauch, sagt kaum etwas. Runde Prellmarke links unter dem Rippenbogen, Bauch dort gespannt, Schmerz auch in der linken Schulter. Blass, Rekap. 3 s. HF 132/min, RR 100/66 mmHg, AF 28/min, GCS 15, Helm getragen.',
        falsch: [['Isolierte Schulterprellung links', 'Der Schulterschmerz kommt hier vom Zwerchfell (Blut an der Milz) – Prellmarke, gespannter Bauch und Tachykardie zeigen den Bauch.'], ['Akute Appendizitis', 'Klarer Unfallmechanismus, Schmerz links oben, nicht rechts unten.'], ['Schädel-Hirn-Trauma mit beginnender Eintrübung', 'Helm, GCS 15; „still“ ist hier ein Schockzeichen.']],
        warum: ['Lenkeranprall linker Oberbauch → Milz', 'Prellmarke, Abwehrspannung, Schmerz linke Schulter', 'Kompensierter Schock: HF 132/min, Rekap. 3 s bei noch normalem RR'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Stumpfes Bauchtrauma durch den Beckengurt (Darm, ggf. LWS)',
        txt: '9 J., saß auf dem Rücksitz ohne Sitzerhöhung, nur mit Beckengurt, Frontalzusammenstoß mit etwa 50 km/h. Quer über den Unterbauch ein roter Streifen. Er klagt über Bauchschmerz und Schmerzen im unteren Rücken, ist übel. Beine bewegt er normal. HF 118/min, RR 108/70 mmHg, Rekap. 2 s, GCS 15.',
        falsch: [['Bauchwandprellung', 'Eine Gurtmarke über dem Bauch ist ein Hochrisikozeichen: Darm- und Gefäßverletzungen zeigen sich oft erst nach Stunden.'], ['Isolierte LWS-Prellung', 'Rückenschmerz passt zur typischen Biegungsverletzung der LWS beim Beckengurt – aber zusammen mit Bauchschmerz und Übelkeit muss der Bauch mitgedacht werden.'], ['Angstreaktion', 'Tachykardie kann auch Angst sein – aber Gurtmarke + Bauch- und Rückenschmerz verlangen die Klinik.']],
        warum: ['Kind ohne Sitzerhöhung: Beckengurt liegt auf dem Bauch statt auf dem Becken', 'Gurtmarke + Bauchschmerz + Rückenschmerz', 'Verzögerte Verschlechterung möglich → Traumazentrum, wiederholt untersuchen'] },
      { n: 'v3', typ: 'DD', richtig: 'Stumpfes Bauchtrauma mit V.a. Leberverletzung',
        txt: '6 J., vom Klettergerüst mit dem rechten Oberbauch auf eine Holzkante gefallen. Er weint kaum noch, ist blass und will liegen. Schmerz unter dem rechten Rippenbogen, dort ist der Bauch gespannt. Die Rippen sind nicht druckschmerzhaft verformt, Atemgeräusch seitengleich. HF 140/min, RR 96/62 mmHg, Rekap. 3 s, GCS 15.',
        falsch: [['Rippenserienfraktur mit Pneumothorax', 'Atemgeräusch seitengleich; Kinderrippen sind elastisch – die Kraft geht ohne Bruch auf die Leber.'], ['Bauchwandprellung', 'Blässe, Tachykardie, Rekap. 3 s und gespannter Bauch sprechen für eine innere Blutung.'], ['Schädel-Hirn-Trauma', 'Kein Kopfanprall, GCS 15; die Ruhe ist ein Schockzeichen.']],
        warum: ['Anprall rechter Oberbauch → Leber', 'Kompensierter Schock: HF 140/min, Rekap. 3 s, RR noch normal', 'Keine Rippenfraktur nötig für eine Organverletzung beim Kind'] }
    ]
  },
  {
    id: 'kindvergiftung', name: 'Opioidintoxikation beim Kleinkind', bereich: 5, kurz: 'Ingestion von Opioiden der Angehörigen – „eine Tablette kann töten“',
    leit: ['Kleinkind 1–4 J., unbeobachtet, Tabletten / Pflaster / Methadon von Angehörigen', 'Miosis, Bradypnoe, Somnolenz bis Koma, Zyanose', 'Retardpräparate: Wirkung verzögert und lang', 'Hinweise: offene Handtasche, Blister, Saftbecher, Hustentropfen'],
    dd: ['Hypoglykämie', 'Postiktaler Zustand', 'Schädel-Hirn-Trauma (unbeobachteter Sturz, Misshandlung)', 'Meningitis / Sepsis', 'Andere Ingestion (Benzodiazepine, Alkohol, Clonidin)'],
    red: ['Zuerst beatmen, dann Naloxon nach SAA (0,01 mg/kg) titrieren', 'Re-Sedierung bei Retard / Methadon → immer Klinik, lange Überwachung', 'Packungen / Reste mitnehmen, Giftnotruf', 'BZ immer messen'],
    faelle: ['kindopioid'], src: 'Krankheitsbild „Intoxikationen“ (Kompendium) · SAA Naloxon · Fall „Der Zweijährige lässt sich nicht wecken“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '2 J., ca. 12 kg, die Mutter hält den schlaffen Jungen auf dem Arm. Die Oma ist zu Besuch, ihre Handtasche steht offen, auf dem Teppich Bonbons und Papierschnipsel eines Blisters. Er atmet langsam und schnarchend, die Lippen sind bläulich, die Pupillen stecknadelkopfgroß. Kein Fieber, keine Verletzungen. AF 8/min, SpO₂ 84 %, HF 88/min, BZ 96 mg/dl.',
        falsch: [['Hypoglykämie', 'BZ 96 mg/dl schließt sie aus.'], ['Postiktaler Zustand nach Fieberkrampf', 'Kein Fieber, kein Anfall gesehen; Miosis mit AF 8/min passt zu einer Vergiftung.'], ['Schädel-Hirn-Trauma nach unbeobachtetem Sturz', 'Keine Verletzungszeichen, Pupillen beidseits eng statt einseitig weit.']],
        warum: ['Offene Handtasche, Blisterreste – Medikamente der Oma', 'Miosis + Bradypnoe + Somnolenz = opioides Toxidrom', 'Erst beatmen, dann Naloxon nach SAA titrieren, lange überwachen (Retard)'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Opioidintoxikation durch Methadon',
        txt: '18 Monate, die Eltern sind im Substitutionsprogramm. Auf dem Couchtisch steht ein Becher mit orangefarbener Flüssigkeit, „Saft“, sagt der Vater. Seit zwei Stunden sei das Kind „so müde“, jetzt kaum weckbar. Enge Pupillen, flache Atmung. AF 6/min, SpO₂ 82 %, HF 84/min, Temp. 36,6 °C, BZ 86 mg/dl.',
        falsch: [['Alkoholintoxikation', 'Alkohol macht keine Stecknadelkopfpupillen mit AF 6/min; Methadon wird oft mit Saft verdünnt abgegeben.'], ['Meningitis', 'Kein Fieber, keine Nackensteife; Miosis und Bradypnoe sprechen für eine Vergiftung.'], ['Hypoglykämie', 'BZ 86 mg/dl schließt sie aus.']],
        warum: ['Substitution der Eltern + „Saft“-Becher', 'Miosis, AF 6/min, Somnolenz', 'Methadon wirkt sehr lange → Re-Sedierung, stationäre Überwachung'] },
      { n: 'v3', typ: 'DD',
        txt: '3 J., die Mutter fand ihn schläfrig auf dem Sofa: „Er ist bestimmt vom Sofa gefallen.“ Keine Beule, keine Prellmarke, das Sofa ist niedrig. Beide Pupillen eng und gleich, Atmung langsam und flach. Auf dem Küchentisch steht ein offenes Fläschchen Codein-Hustentropfen. Kein Fieber. AF 7/min, SpO₂ 86 %, HF 90/min, BZ 92 mg/dl.',
        falsch: [['Schädel-Hirn-Trauma nach Sturz', 'Keine Verletzungszeichen, niedriges Sofa, beide Pupillen eng und gleich statt einseitig weit.'], ['Postiktaler Zustand', 'Kein Anfall gesehen, kein Fieber; postiktal ist die Atmung eher schnell.'], ['Hypoglykämie', 'BZ 92 mg/dl schließt sie aus.']],
        warum: ['Codein ist ein Opioid – offenes Fläschchen in Reichweite', 'Miosis beidseits, AF 7/min, Somnolenz', 'Erklärung „Sturz“ passt nicht zum Befund'] }
    ]
  }
);
