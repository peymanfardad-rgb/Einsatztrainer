/* Klinische Bilder – Paket 3: Neurologie, Stoffwechsel, Infektion & Toxikologie (Fahrplan 28 Teil 5). Format: js/klinbilder.js.
 * Grundlage: Krankheitsbilder (data/krankheitsbilder: schlaganfall, icb, sab, krampfanfall, anaphylaxie, intox, abdomen – gegen SAA/BPR 2025 geprüft),
 * Themenfeld 6, BPR 2025 (Hypoglykämie, Schlaganfall, Krampfanfall, Sepsis: qSOFA AF ≥ 22/min, RRsys ≤ 100 mmHg, GCS < 15 [BPR-Erläuterung S. 158; Flowchart S. 157: > 22 / < 100]; Anaphylaxie, Intoxikation)
 * und die Fälle der App. Gallenkolik (Abdomen) liegt hier mit, weil kein anderes Paket passt. Karten-id kv-<id>-<n>: n nie ändern. */
window.ET_KV = window.ET_KV || [];
window.ET_KV.push(
  {
    id: 'hypo', name: 'Hypoglykämie', bereich: 3, kurz: 'Unterzuckerung, BZ < 60 mg/dl',
    leit: ['BZ < 60 mg/dl (3,3 mmol/l) bzw. Symptome bei niedrigem BZ', 'Adrenerg: Schwitzen, Zittern, Unruhe, Heißhunger, Tachykardie', 'Neuroglukopenisch: Verwirrtheit, Aggressivität, „wie betrunken“, Krampfanfall, Koma', 'Auch Halbseitensymptomatik möglich (Stroke-Mimic)', 'Risiko: Insulin, Sulfonylharnstoffe, Alkohol, ausgelassene Mahlzeit, Niereninsuffizienz'],
    dd: ['Schlaganfall', 'Alkoholintoxikation', 'Krampfanfall / postiktaler Zustand', 'Delir bei Infekt', 'Diabetische Ketoazidose'],
    red: ['Bewusstlosigkeit oder nicht sicher schluckfähig → keine orale Glukose (Aspiration), Glucose 10 % 8–10 g = 80–100 ml i.v.', 'Sulfonylharnstoffe / langwirksames Insulin: erneuter BZ-Abfall nach Stunden', 'Bei jeder Bewusstseinsstörung und jedem Stroke-Verdacht: BZ messen'],
    faelle: ['hypo'], src: 'BPR 2025 Hypoglykämie · SAA Glucose · Fall „Verwirrte Seniorin“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '67 J., weiblich, Typ-2-Diabetes, spritzt seit Kurzem Insulin. Hat heute früh gespritzt, aber nicht gefrühstückt. Die Pflegekraft findet sie verlangsamt im Sessel, sie ist kaltschweißig und zittert. HF 104/min, RR 152/86 mmHg, SpO₂ 96 %, Temp. 36,1 °C. Keine Lähmungen, Pupillen isokor. Das BZ-Messgerät liegt noch in deiner Tasche.',
        falsch: [['Schlaganfall', 'Keine Lähmung, kein Hängen des Mundwinkels – und Schwitzen + Zittern nach Insulin ohne Frühstück sind adrenerge Zeichen.'], ['Diabetische Ketoazidose', 'Entwickelt sich über Tage, mit Durst, Exsikkose und Kussmaul-Atmung; hier akut, schweißnass nach Insulin.'], ['Delir bei Infekt', 'Kein Fieber, kein Fokus; die Kombination Insulin + keine Mahlzeit + kalter Schweiß erklärt alles. Erst BZ messen.']],
        warum: ['Insulin gespritzt, Mahlzeit ausgelassen', 'Kaltschweißig, Zittern, Tachykardie (adrenerg) + Verwirrtheit (neuroglukopenisch)', 'Sofort BZ messen: < 60 mg/dl bestätigt den Verdacht'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Hypoglykämie mit Halbseitensymptomatik (Stroke-Mimic)',
        txt: '78 J., männlich, seit dem Mittag „spricht er komisch“, der rechte Arm ist schwach. Er nimmt Glibenclamid, hat eine eingeschränkte Nierenfunktion und isst seit zwei Tagen wegen eines Magen-Darm-Infekts kaum. Leicht feuchte Haut. HF 92/min, RR 148/82 mmHg, SpO₂ 95 %. BZ 34 mg/dl.',
        falsch: [['Schlaganfall', 'Bei BZ 34 mg/dl ist die Halbseitensymptomatik zuerst der Unterzuckerung zuzuschreiben: Glukose geben und Neurologie neu prüfen. Bleibt sie danach bestehen → Stroke-Verdacht.'], ['Todd-Parese nach Krampfanfall', 'Kein Anfall beobachtet, keine Epilepsie, kein Zungenbiss – und der BZ ist massiv erniedrigt.'], ['Exsikkose (Dehydratation)', 'Der Infekt erklärt die Trinkmenge, aber nicht die Halbseitensymptomatik; der BZ von 34 mg/dl ist der Schlüssel.']],
        warum: ['BZ 34 mg/dl < 60 mg/dl', 'Sulfonylharnstoff + Niereninsuffizienz + kaum gegessen = langer, wiederkehrender BZ-Abfall', 'Hypoglykämie kann jeden fokalen Ausfall imitieren – deshalb BZ bei jedem Schlaganfallverdacht'] },
      { n: 'v3', typ: 'DD',
        txt: '34 J., männlich, die Polizei hat ihn aus der Bar geholt: lallt, schwankt, ist aggressiv, riecht nach Bier. Am Oberarm klebt ein Glukosesensor, in der Jackentasche steckt ein Insulinpen. Er ist blass und schweißnass. HF 112/min, RR 138/80 mmHg, SpO₂ 97 %. BZ 42 mg/dl.',
        falsch: [['Alkoholintoxikation', 'Die Fahne lenkt ab: Alkohol hemmt die Zuckerneubildung in der Leber – Insulin + Alkohol + BZ 42 mg/dl erklären das Bild.'], ['Psychiatrischer Erregungszustand', 'Kaltschweißig, BZ 42 mg/dl: Das ist eine körperliche Ursache.'], ['Schädel-Hirn-Trauma', 'Keine Verletzungszeichen, keine Sturzanamnese; trotzdem nach Glukosegabe erneut untersuchen.']],
        warum: ['Insulinpflichtiger Diabetiker (Sensor, Pen) + Alkohol', 'Kaltschweißig, aggressiv, „wie betrunken“ = neuroglukopenisch', 'BZ 42 mg/dl < 60 mg/dl – bei jeder „Betrunkenheit“ den BZ messen'] }
    ]
  },
  {
    id: 'dka', name: 'Diabetische Ketoazidose', bereich: 3, kurz: 'Insulinmangel mit Ketoazidose, oft Erstmanifestation Typ-1-Diabetes',
    leit: ['Polyurie, Polydipsie, Gewichtsverlust über Tage bis Wochen', 'Kussmaul-Atmung (tief, schnell), obstartiger Azetongeruch', 'Exsikkose: trockene Schleimhäute, stehende Hautfalten, Tachykardie', 'Übelkeit, Erbrechen, Bauchschmerz (Pseudoperitonitis)', 'BZ meist > 250 mg/dl, oft „HI“; etCO₂ niedrig (respiratorische Kompensation)'],
    dd: ['Hyperosmolares hyperglykämes Syndrom (älter, Typ 2, kaum Azidose)', 'Gastroenteritis / akutes Abdomen', 'Sepsis', 'Hyperventilationssyndrom', 'Intoxikation (z.B. Salizylate, Methanol)'],
    red: ['Bewusstseinsminderung, Schock', 'Kussmaul-Atmung als „Hyperventilation“ abtun – nie Tütenrückatmung', 'Euglykäme Ketoazidose unter SGLT-2-Hemmern (BZ nur leicht erhöht)', 'Kinder: Hirnödemgefahr bei zu schneller Volumengabe'],
    faelle: ['hyperglyk', 'dka2'], src: 'Themenfeld 6 (Stoffwechsel) · Fälle „Ständig Durst und schwere Atmung“, „Seit Tagen Grippe – jetzt nicht mehr wach“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '19 J., männlich, keine Vorerkrankungen. Seit Wochen großer Durst, ständiges Wasserlassen, 8 kg abgenommen. Seit gestern Erbrechen und Bauchschmerzen, jetzt schläfrig. Tiefe, schnelle Atmung, die Luft riecht obstartig, trockene Schleimhäute. AF 30/min, HF 124/min, RR 104/64 mmHg, etCO₂ 24 mmHg, BZ „HI“.',
        falsch: [['Hyperventilationssyndrom', 'Tiefe Atmung mit niedrigem etCO₂ ist hier Kompensation einer metabolischen Azidose – Azetongeruch und BZ „HI“ zeigen die Ursache.'], ['Gastroenteritis mit Exsikkose', 'Erklärt Erbrechen und Austrocknung, aber nicht Wochen mit Durst, Gewichtsverlust und BZ „HI“.'], ['Hyperosmolares hyperglykämes Syndrom', 'Typisch für ältere Typ-2-Diabetiker ohne Azetongeruch und ohne Kussmaul-Atmung.']],
        warum: ['Polydipsie, Polyurie, Gewichtsverlust = Erstmanifestation Typ-1-Diabetes', 'Kussmaul-Atmung + Azetongeruch + etCO₂ 24 mmHg', 'BZ „HI“, Exsikkose, Pseudoperitonitis'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Diabetische Ketoazidose (euglykäm unter SGLT-2-Hemmer)',
        txt: '58 J., weiblich, Typ-2-Diabetes, nimmt Metformin und Empagliflozin. Nach einer Zahn-OP isst sie seit drei Tagen kaum. Jetzt Übelkeit, Bauchschmerz, große Schwäche. Sie atmet tief und schnell, die Ausatemluft riecht obstartig. AF 28/min, HF 112/min, RR 112/70 mmHg, SpO₂ 98 %, etCO₂ 22 mmHg, BZ 210 mg/dl.',
        falsch: [['Hyperventilationssyndrom', 'Niedriges etCO₂ bei tiefer Atmung, Azetongeruch, Schwäche: Das ist Kompensation einer Azidose, keine Panik.'], ['Hyperosmolares hyperglykämes Syndrom', 'Dafür wäre der BZ viel höher (oft > 600 mg/dl) und es gäbe keinen Azetongeruch.'], ['Akute Pankreatitis', 'Bauchschmerz und Übelkeit passen, aber nicht Kussmaul-Atmung und Azetongeruch.']],
        warum: ['SGLT-2-Hemmer (-gliflozin) + Nahrungskarenz → Ketoazidose schon bei mäßig erhöhtem BZ', 'Kussmaul-Atmung, Azetongeruch, etCO₂ 22 mmHg', 'Ein BZ „nur“ 210 mg/dl schließt die Ketoazidose nicht aus'] },
      { n: 'v3', typ: 'DD',
        txt: '11 J., weiblich, seit gestern Bauchschmerzen und mehrfach Erbrechen, die Mutter denkt an einen Blinddarm. Das Kind ist müde, hat in den letzten Wochen viel getrunken und nachts wieder eingenässt. Der Bauch ist diffus druckschmerzhaft, ohne Abwehrspannung. AF 32/min, tiefe Atemzüge, HF 130/min, Rekap. 3 s, Temp. 36,9 °C, BZ 480 mg/dl.',
        falsch: [['Appendizitis', 'Kein Fieber, Schmerz diffus, und die Vorgeschichte (Durst, Einnässen) plus BZ 480 mg/dl zeigen die Stoffwechselursache – „Pseudoperitonitis“.'], ['Gastroenteritis', 'Kein Durchfall; Gastroenteritis erklärt weder Wochen mit Durst noch BZ 480 mg/dl noch die tiefe Atmung.'], ['Harnwegsinfekt', 'Einnässen passt zur Polyurie, aber kein Fieber und keine Dysurie – und ein Infekt allein erklärt nicht den BZ.']],
        warum: ['Polydipsie, sekundäres Einnässen = Polyurie', 'Tiefe, schnelle Atmung, Exsikkose (Rekap. 3 s)', 'BZ 480 mg/dl + Bauchschmerz = Pseudoperitonitis diabetica'] }
    ]
  },
  {
    id: 'exsikkose', name: 'Exsikkose (Dehydratation)', bereich: 3, kurz: 'Flüssigkeitsmangel, v.a. bei älteren Menschen',
    leit: ['Ältere, Pflegebedürftige, Hitze, Diuretika, Durchfall / Erbrechen, wenig Durstgefühl', 'Trockene Schleimhäute und Zunge, stehende Hautfalten, wenig konzentrierter Urin', 'Tachykardie, Hypotonie, orthostatischer Schwindel', 'Akute Verwirrtheit, Schläfrigkeit', 'Temperatur normal bis leicht erhöht'],
    dd: ['Sepsis (Fokus? qSOFA?)', 'Hitzeerschöpfung / Hitzschlag', 'Schlaganfall', 'Hypoglykämie / Hyperglykämie', 'Akute Blutung (z.B. gastrointestinal)'],
    red: ['Schock, Bewusstseinsminderung', 'Fieber oder Infektfokus → an Sepsis denken', 'Nierenversagen, Elektrolytentgleisung (Diuretika)', 'Kerntemperatur > 40 °C mit ZNS-Störung = Hitzschlag'],
    faelle: ['dehydratation'], src: 'Themenfeld 6 · Fall „Hitzewelle im Seniorenheim“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '88 J., weiblich, Pflegeheim, seit vier Tagen 34 °C draußen. Nimmt Furosemid. Sie ist schläfrig und fragt mehrmals, wo sie ist. Zunge trocken und borkig, Hautfalten am Handrücken bleiben stehen. Das Trinkglas auf dem Nachttisch ist voll. AF 20/min, HF 108/min, RR 98/58 mmHg, SpO₂ 95 %, Temp. 37,5 °C, BZ 138 mg/dl. Keine Lähmung, Lunge frei, Urin dunkel und wenig.',
        falsch: [['Sepsis', 'RRsys ≤ 100 + Vigilanz wären qSOFA 2 – qSOFA gilt aber nur bei Infektverdacht, und hier gibt es keinen Fokus (Lunge frei, Urin ohne Infektzeichen, Temp. 37,5 °C). Trotzdem im Verlauf neu bewerten – Sepsis ist die wichtigste DD.'], ['Schlaganfall', 'Keine fokalen Ausfälle; die Verwirrtheit ist global und passt zur Austrocknung.'], ['Hitzschlag', 'Dafür wären eine Kerntemperatur > 40 °C und schwere ZNS-Störungen typisch.']],
        warum: ['Hitze + Diuretikum + kaum getrunken', 'Trockene Zunge, stehende Hautfalten, wenig dunkler Urin', 'Tachykardie, niedriger Blutdruck, Verwirrtheit'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Exsikkose mit orthostatischer Synkope',
        txt: '81 J., männlich, ist beim Aufstehen aus dem Bett kurz „weggesackt“, war sofort wieder wach, keine Zuckungen, kein Zungenbiss. Seit drei Tagen Durchfall, isst und trinkt wenig. Im Liegen HF 96/min, RR 118/70 mmHg; nach dem Aufsetzen HF 124/min, RR 86/52 mmHg und Schwindel. Trockene Schleimhäute. EKG: Sinustachykardie, sonst unauffällig. BZ 112 mg/dl.',
        falsch: [['Kardiale Synkope (Rhythmusstörung)', 'Synkope beim Aufstehen mit deutlichem RR-Abfall und Pulsanstieg; EKG ohne Rhythmusstörung. Bei älteren Menschen trotzdem Monitor.'], ['Krampfanfall', 'Sofort wieder orientiert, keine Zuckungen, kein Zungenbiss, keine Nachschlafphase.'], ['Lungenarterienembolie', 'Keine Atemnot, kein Hinweis auf Thrombose; die Orthostase erklärt sich durch den Flüssigkeitsverlust.']],
        warum: ['Durchfall + wenig Trinken = Volumenmangel', 'Orthostase: RR sinkt, HF steigt beim Aufsetzen', 'Trockene Schleimhäute, kurze Bewusstlosigkeit mit rascher Erholung'] },
      { n: 'v3', typ: 'DD',
        txt: '79 J., weiblich, lebt allein, Nachbarin findet sie verwirrt in der überhitzten Dachwohnung. Sie hat seit gestern kaum getrunken, „weil sie sonst so oft zur Toilette muss“. Kein Husten, kein Brennen beim Wasserlassen, Bauch weich, Lunge frei. Temp. 37,6 °C, AF 18/min, HF 104/min, RR 104/62 mmHg, SpO₂ 96 %, BZ 126 mg/dl, Schleimhäute trocken, keine Lähmung.',
        falsch: [['Sepsis', 'qSOFA 1 (nur Vigilanz), kein Fokus, kaum Fieber. Austrocknung erklärt das Bild – im Verlauf erneut prüfen.'], ['Schlaganfall', 'BE-FAST unauffällig, Verwirrtheit ohne fokale Zeichen.'], ['Hypoglykämie', 'BZ 126 mg/dl schließt sie aus.']],
        warum: ['Hitze + absichtlich wenig getrunken', 'Trockene Schleimhäute, Tachykardie, grenzwertiger Blutdruck', 'Kein Infektfokus, kein fokales Defizit, BZ normal'] }
    ]
  },
  {
    id: 'schlaganfall', name: 'Schlaganfall', bereich: 3, kurz: 'Akutes fokal-neurologisches Defizit (Ischämie oder Blutung) – Zeit ist Hirn',
    leit: ['Plötzlicher Beginn: Hemiparese, Fazialisparese, Sprach- / Sprechstörung, Sehstörung', 'BE-FAST: Balance, Eyes, Face, Arms, Speech, Time', 'Zentrale Fazialisparese: Stirnrunzeln bleibt möglich', 'Hintere Strombahn: Drehschwindel, Doppelbilder, Ataxie, Dysarthrie, Übelkeit', 'Ischämie und Blutung präklinisch nicht sicher zu unterscheiden – nur CT'],
    dd: ['Hypoglykämie (immer BZ!)', 'Postiktale Todd-Parese', 'Migräne mit Aura', 'Periphere Fazialisparese', 'Intoxikation, Hirntumor, hypertensive Enzephalopathie'],
    red: ['Bewusstseinsminderung, Erbrechen, starker Kopfschmerz → V.a. Blutung / Hirndruck', 'Zeitfenster: letzter sicher gesunder Zeitpunkt („last seen well“) dokumentieren', 'RR bis 220/120 mmHg tolerieren; erst > 220 systolisch und / oder > 120 diastolisch Urapidil nach BPR Schlaganfall', 'Schluckstörung: nichts oral'],
    faelle: ['stroke', 'stroke2'], src: 'Krankheitsbild „Schlaganfall“ (Kompendium) · BPR 2025 Schlaganfall · Fälle „Plötzlich keine Worte mehr“, „Die Kaffeetasse fällt aus der Hand“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '72 J., männlich, in der Bäckerei plötzlich keine Worte mehr, vor 35 Minuten noch normal. Rechter Mundwinkel hängt, der rechte Arm sinkt im Halteversuch ab. Er versteht dich, bringt aber nur einzelne Laute heraus. Vorhofflimmern bekannt, „Blutverdünner vergessen“. HF 84/min unregelmäßig, RR 186/102 mmHg, SpO₂ 96 %, BZ 128 mg/dl.',
        falsch: [['Hypoglykämie', 'BZ 128 mg/dl schließt sie aus.'], ['Migräne mit Aura', 'Keine Kopfschmerzen, kein langsames „Wandern“ der Symptome, plötzlicher Beginn mit Ausfällen (Negativsymptomen).'], ['Krampfanfall mit Todd-Parese', 'Kein Anfall beobachtet, keine Epilepsie, kein Zungenbiss.']],
        warum: ['Plötzlicher Beginn, klares Zeitfenster', 'BE-FAST positiv: Face, Arm, Speech (motorische Aphasie)', 'Vorhofflimmern ohne Antikoagulation = Emboliequelle'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Schlaganfall (hintere Strombahn / Kleinhirn)',
        txt: '61 J., männlich, Hypertoniker, Raucher, trinkt keinen Alkohol. Seit einer Stunde heftiger Drehschwindel, Erbrechen und Doppelbilder. Er kann nicht allein sitzen, fällt nach links. Sprache verwaschen. Arme und Beine kräftig, Gesicht symmetrisch. Finger-Nase-Versuch links ausfahrend. HF 78/min, RR 178/96 mmHg, BZ 104 mg/dl.',
        falsch: [['Neuritis vestibularis (Gleichgewichtsnerv)', 'Doppelbilder, verwaschene Sprache und Ataxie sind zentrale Zeichen – beim peripheren Schwindel fehlen sie.'], ['Alkoholintoxikation', 'Kein Alkohol, plötzlicher Beginn, einseitige Ataxie.'], ['Hypoglykämie', 'BZ 104 mg/dl schließt sie aus.']],
        warum: ['Drehschwindel + Doppelbilder + Dysarthrie + Ataxie = hintere Strombahn', 'FAST kann hier negativ sein – deshalb BE-FAST (Balance, Eyes)', 'Gefäßrisikofaktoren, plötzlicher Beginn'] },
      { n: 'v3', typ: 'DD',
        txt: '55 J., weiblich, beim Mittagessen ist ihr plötzlich Wasser aus dem linken Mundwinkel gelaufen. Der linke Mundwinkel hängt, sie kann die Stirn aber auf beiden Seiten gleich runzeln. Der linke Arm sinkt leicht ab, die Sprache ist verwaschen. Kein Kopfschmerz, kein Anfall. HF 88/min, RR 168/94 mmHg, BZ 116 mg/dl.',
        falsch: [['Periphere Fazialisparese', 'Peripher wäre auch die Stirn gelähmt – und der absinkende Arm passt gar nicht dazu.'], ['Migräne mit Aura', 'Kein Kopfschmerz, plötzlicher Ausfall statt langsam wandernder Reizsymptome.'], ['Hypoglykämie', 'BZ 116 mg/dl schließt sie aus.']],
        warum: ['Zentrale Fazialisparese: Stirnrunzeln erhalten', 'Plus Armschwäche und Dysarthrie auf derselben Seite', 'Plötzlicher Beginn, BZ normal'] }
    ]
  },
  {
    id: 'icb', name: 'Intrazerebrale Blutung', bereich: 3, kurz: 'Hämorrhagischer Schlaganfall, oft unter Antikoagulation oder bei hohem Blutdruck',
    leit: ['Fokale Ausfälle wie beim Schlaganfall, dazu oft Kopfschmerz und Erbrechen', 'Rasche Bewusstseinsverschlechterung', 'Sehr hoher Blutdruck, Antikoagulation, Kokain / Amphetamin', 'Hirndruckzeichen: Cushing (RR ↑, HF ↓, unregelmäßige Atmung), Anisokorie', 'Sicher nur im CT von der Ischämie zu unterscheiden'],
    dd: ['Ischämischer Schlaganfall', 'Subarachnoidalblutung', 'Hypertensive Enzephalopathie', 'Postiktaler Zustand', 'Hypoglykämie'],
    red: ['Abfallende GCS, Anisokorie, Cushing-Reflex = Einklemmung droht', 'Antikoagulation (Name, letzte Einnahme) an die Klinik übergeben', 'RR > 220 systolisch und / oder > 120 diastolisch → Urapidil nach BPR, Ziel 180–200 mmHg systolisch (nicht tiefer); Zielklinik mit Stroke Unit / Neurochirurgie'],
    faelle: ['icb'], src: 'Krankheitsbild „Intrazerebrale Blutung“ (Kompendium) · BPR 2025 Schlaganfall · Fall „Kopfschmerz auf der Toilette“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '76 J., männlich, nimmt Apixaban. Beim Pressen auf der Toilette plötzlich heftiger Kopfschmerz, dann Erbrechen. Der linke Arm liegt schlaff im Schoß, er schläft beim Sprechen fast ein. Pupillen rechts > links. HF 56/min, RR 235/125 mmHg, AF 16/min unregelmäßig, BZ 114 mg/dl.',
        falsch: [['Ischämischer Schlaganfall', 'Klinisch nie sicher abzugrenzen – aber Antikoagulation, Kopfschmerz, Erbrechen, rasche Eintrübung und Hirndruckzeichen sprechen für eine Blutung.'], ['Subarachnoidalblutung', 'Vernichtungskopfschmerz passt, aber die deutliche Halbseitenlähmung spricht für eine Blutung im Hirngewebe.'], ['Hypertensive Enzephalopathie', 'Fokale Ausfälle und Anisokorie zeigen eine umschriebene Läsion, nicht nur eine Blutdruckentgleisung.']],
        warum: ['Antikoagulation + plötzlicher Kopfschmerz + Erbrechen + Hemiparese', 'Rasche Eintrübung, Anisokorie', 'Cushing: RR 235/125 mmHg bei HF 56/min'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Intrazerebrale Blutung nach Kokainkonsum',
        txt: '29 J., männlich, auf einer Party. Freunde berichten von „Koks“. Vor 20 Minuten Kopfschmerz, dann konnte er das rechte Bein nicht mehr bewegen und spricht verwaschen. Weite Pupillen, schweißig, unruhig. HF 128/min, RR 228/130 mmHg, Temp. 37,8 °C, BZ 102 mg/dl.',
        falsch: [['Kokainintoxikation ohne Hirnbeteiligung', 'Weite Pupillen, Tachykardie, Schwitzen passen – aber eine Halbseitenlähmung ist eine Hirnkomplikation.'], ['Postiktaler Zustand', 'Kein Anfall beobachtet, die Ausfälle kamen nach dem Kopfschmerz.'], ['Migräne mit Aura', 'Lähmung + extrem hoher Blutdruck + Kokain: Hier ist es eine Blutung, bis das CT etwas anderes zeigt.']],
        warum: ['Sympathomimetikum (Kokain) → Blutdruckspitzen → Hirnblutung auch bei Jungen', 'Kopfschmerz, dann fokale Ausfälle', 'Sehr hoher Blutdruck'] },
      { n: 'v3', typ: 'DD',
        txt: '68 J., weiblich, lange schlecht eingestellter Bluthochdruck, Tabletten „seit Wochen weggelassen“. Seit einer Stunde Kopfschmerz und Übelkeit, jetzt zunehmend schläfrig. Die rechte Hand ist kraftlos, die linke Pupille ist weiter als die rechte. HF 62/min, RR 242/132 mmHg, BZ 128 mg/dl.',
        falsch: [['Hypertensive Enzephalopathie', 'Kopfschmerz, Übelkeit und RR 242/132 passen – aber Halbseitenschwäche und Anisokorie sind fokale Zeichen einer Blutung.'], ['Hypertensiver Notfall ohne Organschaden', 'Schläfrigkeit, Parese und Anisokorie sind schwere Organschäden.'], ['Hypoglykämie', 'BZ 128 mg/dl schließt sie aus.']],
        warum: ['Unbehandelte Hypertonie, sehr hoher RR', 'Fokales Defizit + Bewusstseinsminderung + Anisokorie', 'Relative Bradykardie bei hohem RR = Hirndruck'] }
    ]
  },
  {
    id: 'sab', name: 'Subarachnoidalblutung', bereich: 3, kurz: 'Meist rupturiertes Aneurysma: Vernichtungskopfschmerz',
    leit: ['Schlagartiger „Donnerschlag“-Kopfschmerz, Maximum in Sekunden („schlimmster meines Lebens“)', 'Oft bei Anstrengung, Pressen, Sex', 'Übelkeit, Erbrechen, Licht- und Lärmscheu, Meningismus (nach Stunden)', 'Kurze Bewusstlosigkeit zu Beginn möglich', 'Oft Hypertonie, Bradykardie bei Hirndruck'],
    dd: ['Migräne', 'Meningitis', 'Intrazerebrale Blutung', 'Hypertensiver Notfall', 'Spannungskopfschmerz / Zervikalsyndrom'],
    red: ['Bewusstseinsminderung, Krampfanfall, Pupillenstörung (Okulomotorius)', 'Warnblutung: heftiger Kopfschmerz Tage vorher', 'Bei Erbrechen + Eintrübung Aspirationsgefahr'],
    faelle: ['sab'], src: 'Krankheitsbild „Subarachnoidalblutung“ (Kompendium) · Fall „Der schlimmste Kopfschmerz meines Lebens“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '46 J., weiblich, beim Tragen schwerer Getränkekisten schlagartig stärkster Kopfschmerz im Hinterkopf, „wie ein Schlag“, NRS 10. Seither Übelkeit, zweimal Erbrechen, Licht ist ihr unangenehm. Nacken schmerzhaft steif. HF 62/min, RR 226/118 mmHg, Temp. 37,0 °C, GCS 14, keine Lähmung.',
        falsch: [['Migräneattacke', 'Migräne baut sich über Minuten bis Stunden auf – Maximum in Sekunden bei Anstrengung ist ein Warnzeichen.'], ['Meningitis', 'Kein Fieber, kein Infekt, schlagartiger statt schleichender Beginn.'], ['Hypertensiver Notfall ohne Organschaden', 'Der hohe RR kann Folge der Blutung sein; Donnerschlag + Meningismus + Erbrechen sind Organbeteiligung.']],
        warum: ['Donnerschlagkopfschmerz bei Anstrengung, Maximum sofort', 'Meningismus, Erbrechen, Photophobie', 'Relative Bradykardie, hoher RR'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Subarachnoidalblutung nach Warnblutung',
        txt: '52 J., männlich, vor vier Tagen beim Sport plötzlich heftiger Kopfschmerz, der nach einem Tag besser wurde („ich dachte, Nacken verspannt“). Heute beim Stuhlgang erneut schlagartig stärkster Kopfschmerz, er war kurz bewusstlos. Jetzt verwirrt, erbricht, das rechte Oberlid hängt, rechte Pupille weit. HF 58/min, RR 198/104 mmHg.',
        falsch: [['Zervikalsyndrom (verspannter Nacken)', 'Plötzliches Maximum, Bewusstlosigkeit und Pupillenstörung sind nie eine Verspannung.'], ['Synkope (vasovagal)', 'Die kurze Bewusstlosigkeit folgt dem Kopfschmerz, danach bleibt er verwirrt – das ist keine harmlose Synkope.'], ['Migräne', 'Keine bekannte Migräne, Bewusstlosigkeit und Okulomotoriusparese passen nicht.']],
        warum: ['Erster Donnerschlag vor Tagen = Warnblutung', 'Jetzt erneut mit Bewusstlosigkeit und Erbrechen', 'Ptosis + weite Pupille: Okulomotorius durch Aneurysma'] },
      { n: 'v3', typ: 'DD',
        txt: '38 J., weiblich, kennt ihre Migräne seit Jahren. Heute aber „ganz anders“: Beim Joggen von einer Sekunde auf die andere stärkster Kopfschmerz im ganzen Kopf, kein Flimmersehen vorher. Erbrechen, Nackenschmerzen. Temp. 36,9 °C, HF 66/min, RR 172/96 mmHg, GCS 15, keine Lähmung.',
        falsch: [['Migräneattacke', 'Die Patientin kennt ihre Migräne – und sagt, dieser Kopfschmerz ist anders und schlagartig. Das ist ein Red Flag.'], ['Meningitis', 'Kein Fieber, schlagartiger Beginn.'], ['Spannungskopfschmerz', 'Drückend und mäßig, nie schlagartig mit Erbrechen.']],
        warum: ['„Anders als sonst“ + Maximum in Sekunden', 'Auslöser Anstrengung', 'Erbrechen + Nackenschmerz ohne Fieber (Meningismus kommt oft erst nach Stunden)'] }
    ]
  },
  {
    id: 'krampf', name: 'Generalisierter Krampfanfall', bereich: 3, kurz: 'Tonisch-klonischer Anfall, Status bei > 5 min',
    leit: ['Plötzlicher Bewusstseinsverlust, tonische Streckung, dann rhythmische Zuckungen', 'Augen offen, Blick verdreht; seitlicher Zungenbiss, Einnässen', 'Danach Nachschlafphase, Verwirrtheit (postiktal), Muskelkater', 'Status epilepticus: Anfall > 5 min oder Serie ohne Wiedererlangen des Bewusstseins (BPR)', 'Auslöser: Epilepsie, Medikamentenpause, Schlafmangel, Alkoholentzug, Hypoglykämie, Hirnblutung'],
    dd: ['Konvulsive Synkope (kurze Zuckungen, rasch orientiert)', 'Psychogener (dissoziativer) Anfall', 'Hypoglykämie', 'Schlaganfall / Hirnblutung', 'Intoxikation, Entzug'],
    red: ['Status epilepticus (> 5 min) → Midazolam nach SAA, nicht weiter abwarten', 'Hypoxie, Aspiration', 'Erstanfall, Fieber, Kopfschmerz, Fokalität → symptomatische Ursache suchen', 'Bleibende Lähmung nach dem Anfall: Todd-Parese oder Schlaganfall?'],
    faelle: ['krampf'], src: 'Krankheitsbild „Krampfanfall“ (Kompendium) · BPR 2025 Krampfanfall · SAA Midazolam · Fall „Krampfanfall im Supermarkt“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Generalisierter Krampfanfall (postiktal)',
        txt: '24 J., männlich, bekannte Epilepsie, hat zwei Nächte kaum geschlafen. Kollegen: Er sei plötzlich mit einem Schrei umgefallen, steif geworden und habe dann etwa zwei Minuten an Armen und Beinen gezuckt, die Augen offen. Jetzt atmet er schnarchend, lässt sich schwer wecken, ist desorientiert. Blut am seitlichen Zungenrand, Hose nass. HF 108/min, RR 148/88 mmHg, BZ 104 mg/dl.',
        falsch: [['Konvulsive Synkope', 'Dabei dauern die Zuckungen nur Sekunden und der Patient ist sofort wieder orientiert – hier lange Nachschlafphase.'], ['Psychogener (dissoziativer) Anfall', 'Augen offen, seitlicher Zungenbiss, Einnässen und postiktale Verwirrtheit sprechen für einen epileptischen Anfall.'], ['Hypoglykämie', 'BZ 104 mg/dl schließt sie als Auslöser aus.']],
        warum: ['Bekannte Epilepsie + Schlafmangel', 'Initialschrei, tonisch, dann klonisch ca. 2 min, Augen offen', 'Seitlicher Zungenbiss, Einnässen, Nachschlafphase'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Status epilepticus',
        txt: '45 J., männlich, liegt vor der Supermarktkasse und zuckt rhythmisch am ganzen Körper. Ein Mitarbeiter: „Seit bestimmt sieben Minuten, zwischendurch hat er kurz aufgehört, ist aber nicht wach geworden.“ Blutiger Speichel, Zyanose. AF 8/min, SpO₂ 85 %, HF 134/min, etCO₂ 50 mmHg, BZ 118 mg/dl.',
        falsch: [['Psychogener (dissoziativer) Anfall', 'Zyanose, SpO₂ 85 %, blutiger Speichel und fehlendes Erwachen zwischen den Phasen: Das ist ein echter, gefährlicher Anfall.'], ['Konvulsive Synkope', 'Dauert Sekunden, nicht Minuten.'], ['Hypoglykämie', 'BZ 118 mg/dl schließt sie aus.']],
        warum: ['Anfall > 5 min bzw. Serie ohne Wiedererlangen des Bewusstseins', 'Hypoxie (SpO₂ 85 %), Hyperkapnie (etCO₂ 50 mmHg)', 'Sofort Midazolam nach SAA – nicht weiter abwarten'] },
      { n: 'v3', typ: 'DD', richtig: 'Generalisierter Krampfanfall bei Alkoholentzug',
        txt: '52 J., männlich, trinkt täglich eine Flasche Schnaps, seit zwei Tagen wegen Magenschmerzen nichts mehr. Seine Frau: Er sei plötzlich umgefallen, steif geworden und habe gut eine Minute an Armen und Beinen gezuckt. Jetzt nach 15 Minuten noch verwirrt, zittrig, schwitzt. Blut am seitlichen Zungenrand. HF 112/min, RR 162/94 mmHg, Temp. 37,6 °C, BZ 92 mg/dl, keine Lähmung, keine Kopfverletzung.',
        falsch: [['Konvulsive Synkope', 'Dabei zuckt es nur Sekunden, und der Patient ist sofort wieder orientiert – hier eine Minute Zuckungen, Zungenbiss und lange Verwirrtheit.'], ['Psychogener (dissoziativer) Anfall', 'Seitlicher Zungenbiss und postiktale Verwirrtheit sprechen für einen epileptischen Anfall; der Entzug ist ein klarer Auslöser.'], ['Hypoglykämie', 'BZ 92 mg/dl schließt sie als Auslöser aus – bei Alkoholikern trotzdem immer messen.']],
        warum: ['Täglicher Alkohol, seit 2 Tagen Abstinenz = Entzug (Zittern, Schwitzen, Tachykardie)', 'Tonisch, dann klonisch ca. 1 min, Zungenbiss, Nachphase mit Verwirrtheit', 'Konvulsive Synkope: < 30 s, sofort orientiert'] }
    ]
  },
  {
    id: 'sepsis', name: 'Sepsis', bereich: 3, kurz: 'Lebensbedrohliche Organdysfunktion durch eine Infektion',
    leit: ['Infektverdacht (Fokus: Lunge, Harnwege, Haut, Bauch, Katheter)', 'qSOFA (BPR Sepsis, Erläuterung): AF ≥ 22/min, RRsys ≤ 100 mmHg, akute Vigilanzminderung (GCS < 15) – ≥ 2 + Infektverdacht = hohes Risiko; das Flowchart nennt > 22 / < 100; NEWS2 ≥ 5', 'Fieber oder Hypothermie, Schüttelfrost, Tachykardie', 'Verwirrtheit, marmorierte Haut, Rekap. > 2 s, wenig Urin', 'Septischer Schock: Hypotonie trotz Volumen (MAP < 65)'],
    dd: ['Exsikkose', 'Pneumonie / Harnwegsinfekt ohne Organdysfunktion', 'Lungenarterienembolie', 'Anaphylaxie', 'Hitzschlag, Intoxikation'],
    red: ['qSOFA < 2 schließt Sepsis nicht aus', 'Alte, Immunsupprimierte, Chemotherapie: oft ohne Fieber, rasch kritisch', 'Nicht wegdrückbare Petechien + Fieber = Meningokokken – Eigenschutz', 'Volumen nach BPR, Ziel MAP ≥ 65, Voranmeldung'],
    faelle: ['sepsis', 'sepsis2'], src: 'BPR 2025 Sepsis · Themenfeld 6 · Fälle „Fieber, Schüttelfrost, verwirrt“, „Das Zimmer unterm Dach“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '81 J., männlich, Dauerkatheter, im Beutel trüber Urin. Seit gestern Schüttelfrost, heute erkennt er seine Frau nicht richtig. Stirn heiß, Haut an den Knien marmoriert. AF 26/min, HF 118/min, RR 88/50 mmHg, SpO₂ 91 %, Temp. 39,3 °C, Rekap. 3 s, BZ 164 mg/dl.',
        falsch: [['Harnwegsinfekt ohne Organdysfunktion', 'Verwirrtheit, AF 26 und RRsys 88 = qSOFA 3: Organe sind bereits betroffen.'], ['Exsikkose (Dehydratation)', 'Fieber 39,3 °C, Schüttelfrost und klarer Fokus sprechen für eine Infektion als Ursache.'], ['Schlaganfall', 'Keine fokalen Ausfälle; die Verwirrtheit ist septisch-enzephalopathisch.']],
        warum: ['Fokus: Dauerkatheter mit trübem Urin', 'qSOFA 3: AF ≥ 22, RRsys ≤ 100, Vigilanzminderung', 'Fieber, Schüttelfrost, marmorierte Haut'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Sepsis ohne Fieber (Pneumonie)',
        txt: '89 J., weiblich, Pflegeheim, seit zwei Tagen „nicht wie sonst“, isst nicht, heute nicht mehr richtig ansprechbar. Kein Fieber gemessen. Leichter Husten, rechts basal feinblasige Rasselgeräusche. Temp. 35,8 °C, AF 28/min, HF 112/min, RR 92/54 mmHg, SpO₂ 89 %, BZ 148 mg/dl. Keine Lähmung.',
        falsch: [['Exsikkose (Dehydratation)', 'Rasselgeräusche, SpO₂ 89 % und AF 28 zeigen einen Fokus in der Lunge; Hypothermie ist bei Alten ein Warnzeichen.'], ['Schlaganfall', 'Keine fokalen Zeichen.'], ['Pneumonie ohne Organdysfunktion', 'qSOFA 3 (AF, RR, Vigilanz): Die Lungenentzündung hat bereits zur Sepsis geführt.']],
        warum: ['Alte Menschen: oft Hypothermie statt Fieber, „nicht wie sonst“', 'qSOFA 3', 'Pulmonaler Fokus: Husten, Rasselgeräusche, SpO₂ 89 %'] },
      { n: 'v3', typ: 'DD', richtig: 'Septischer Schock',
        txt: '54 J., weiblich, vor acht Tagen Chemotherapie bei Brustkrebs. Seit dem Morgen Schüttelfrost, „wie eine Grippe“, jetzt schwach und verlangsamt. Haut kalt und marmoriert an den Beinen. AF 28/min, HF 132/min, RR 78/45 mmHg, SpO₂ 94 %, Temp. 38,9 °C. Nach 1.000 ml VEL RR 84/48 mmHg. Keine Hautausschläge, kein Thoraxschmerz, keine Beinschwellung.',
        falsch: [['Influenza', 'Eine Grippe macht keinen anhaltenden Schock trotz Volumen – nach Chemotherapie ist jedes Fieber eine Sepsis, bis das Gegenteil bewiesen ist.'], ['Lungenarterienembolie', 'Tumor und Chemotherapie erhöhen das Risiko – aber Fieber mit Schüttelfrost, kein Thoraxschmerz, keine Beinschwellung und SpO₂ 94 % sprechen für eine Infektion. Präklinisch nie sicher auszuschließen.'], ['Exsikkose (Dehydratation)', 'Volumen bessert kaum, dazu hohes Fieber nach Chemotherapie (Neutropenie).']],
        warum: ['Chemotherapie vor 8 Tagen = Neutropenie-Risiko', 'Fieber + qSOFA 3', 'Hypotonie trotz Volumen = Schock'] }
    ]
  },
  {
    id: 'opioid', name: 'Opioidintoxikation', bereich: 3, kurz: 'Opioides Toxidrom: Miosis, Atemdepression, Koma',
    leit: ['Trias: Stecknadelkopfpupillen, Bradypnoe / Apnoe (AF < 8), Bewusstseinsminderung', 'Hohes etCO₂, Zyanose, Bradykardie, Hypotonie', 'Hinweise: Spritzbesteck, Einstiche, Schmerzpflaster (Fentanyl), Methadon, Tabletten', 'Bei Hypoxie können die Pupillen weit werden'],
    dd: ['Hypoglykämie (immer BZ)', 'Ponsblutung / ICB / Schädel-Hirn-Trauma', 'Alkohol, Benzodiazepine, GHB (Mischintoxikation)', 'Cholinerge Vergiftung (Miosis, aber feucht)', 'Postiktaler Zustand'],
    red: ['Atemstillstand: zuerst beatmen, dann Naloxon nach SAA titrieren', 'Wirkdauer Naloxon kürzer als viele Opioide → Re-Sedierung', 'Fentanylpflaster + Fieber / Wärme = höhere Aufnahme', 'Entzugssymptome und Aggression nach Naloxon, Eigenschutz (Nadeln)'],
    faelle: ['opioid'], src: 'Krankheitsbild „Intoxikationen“ (Kompendium) · SAA Naloxon · Fall „Leblos auf der Bahnhofstoilette“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '27 J., männlich, auf dem Boden der Bahnhofstoilette, neben ihm Löffel, Feuerzeug und Spritze. Reagiert nur auf Schmerz mit Stöhnen. Pupillen stecknadelkopfgroß. Lippen blau, AF 4/min, SpO₂ 76 %, etCO₂ 65 mmHg, HF 54/min, RR 94/56 mmHg, BZ 104 mg/dl.',
        falsch: [['Hypoglykämie', 'BZ 104 mg/dl schließt sie aus.'], ['Alkoholintoxikation', 'Alkohol macht keine Stecknadelkopfpupillen und selten AF 4/min – und das Spritzbesteck liegt daneben.'], ['Postiktaler Zustand', 'Postiktal ist die Atmung meist schnell und tief, nicht AF 4/min mit Miosis.']],
        warum: ['Trias: Miosis, Atemdepression, Koma', 'etCO₂ 65 mmHg = Hypoventilation', 'Spritzbesteck am Fundort'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Opioidintoxikation durch Fentanylpflaster',
        txt: '84 J., weiblich, Tumorschmerzen, seit drei Tagen Fieber bei Blasenentzündung, gestern ein neues Schmerzpflaster. Heute kaum weckbar, die Tochter hat ihr eine Wärmflasche auf den Rücken gelegt – genau dort klebt das Pflaster. Enge Pupillen. AF 6/min, SpO₂ 84 %, HF 58/min, RR 102/60 mmHg, Temp. 38,4 °C, BZ 132 mg/dl. Keine Lähmung.',
        falsch: [['Sepsis', 'Fieber und Infekt sind da, aber Miosis und AF 6/min passen nicht – eine Sepsis macht Tachypnoe.'], ['Schlaganfall', 'Keine fokalen Ausfälle; enge Pupillen und Bradypnoe sprechen für eine Vergiftung.'], ['Hypoglykämie', 'BZ 132 mg/dl schließt sie aus.']],
        warum: ['Fentanylpflaster + Fieber + Wärmflasche = deutlich höhere Aufnahme', 'Miosis, AF 6/min, Somnolenz', 'Pflaster entfernen, beatmen, Naloxon nach SAA titrieren'] },
      { n: 'v3', typ: 'DD',
        txt: '22 J., männlich, nach einer Party von Freunden im Hauseingang gefunden, riecht nach Alkohol. Keine Verletzungszeichen am Kopf. Reagiert nicht auf Ansprache, nur Abwehr auf Schmerz. Pupillen eng, schnarchende Atmung, AF 6/min, etCO₂ 58 mmHg, SpO₂ 82 %, HF 60/min, BZ 98 mg/dl. In der Jacke ein fast leerer Blister Oxycodon.',
        falsch: [['Alkoholintoxikation', 'Alkohol kann dabei sein, erklärt aber nicht die engen Pupillen mit AF 6/min – und Oxycodon ist ein Opioid.'], ['Schädel-Hirn-Trauma', 'Keine Verletzungszeichen; trotzdem nach Besserung erneut untersuchen.'], ['Hypoglykämie', 'BZ 98 mg/dl schließt sie aus.']],
        warum: ['Miosis + Bradypnoe + Koma = opioides Toxidrom', 'Hyperkapnie (etCO₂ 58 mmHg)', 'Oxycodon-Blister; Mischintoxikation mit Alkohol häufig – Alkohol verstärkt die Atemdepression'] }
    ]
  },
  {
    id: 'co', name: 'Kohlenmonoxidvergiftung', bereich: 3, kurz: 'CO-Vergiftung: Gastherme, Ofen, Grill, Shisha, Brand',
    leit: ['Mehrere Betroffene am selben Ort mit ähnlichen Beschwerden', 'Kopfschmerz, Übelkeit, Schwindel, Verwirrtheit, Synkope, Krampfanfall', 'SpO₂ normal oder hoch (Pulsoxymeter unterscheidet CO-Hb nicht)', 'Bestätigung präklinisch nur mit CO-Oxymeter (SpCO), CO-Warner am Rucksack', '„Rosige Haut“ ist spät und unzuverlässig'],
    dd: ['Influenza / Virusinfekt (mehrere Betroffene)', 'Gastroenteritis, Lebensmittelvergiftung', 'Migräne', 'Hyperventilationssyndrom', 'Alkohol- oder andere Intoxikation'],
    red: ['Eigenschutz: CO-Warner, Raum verlassen, Feuerwehr', 'Bewusstseinsstörung, Krampfanfall, Brustschmerz (myokardiale Schädigung), Schwangere', 'Hochdosiert O₂ trotz normaler SpO₂', 'Spätschäden des Nervensystems möglich'],
    faelle: ['co'], src: 'Krankheitsbild „Intoxikationen“ (Kompendium) · Fall „Alle in der Wohnung haben Kopfschmerzen“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: 'Kalter Winterabend. 44 J., weiblich, sitzt verwirrt im Badezimmer neben der Gastherme, klagt über pochenden Kopfschmerz und Übelkeit. Ihre Tochter ist blass, ihr ist auch übel, der Hund liegt apathisch im Flur. Beim Betreten der Wohnung piept der Warner an deinem Rucksack. HF 112/min, RR 128/78 mmHg, AF 24/min, SpO₂ 99 %.',
        falsch: [['Gastroenteritis', 'Mehrere Personen und ein Tier gleichzeitig, Verwirrtheit und ein piepender Warner sprechen für ein Gas.'], ['Migräne', 'Migräne betrifft nicht die ganze Familie samt Hund zur gleichen Zeit.'], ['Hyperventilationssyndrom', 'Verwirrtheit und mehrere Betroffene passen nicht; die normale SpO₂ ist hier trügerisch.']],
        warum: ['Mehrere Betroffene (auch Haustier) am selben Ort', 'Kopfschmerz, Übelkeit, Verwirrtheit neben einer Gastherme', 'SpO₂ 99 % schließt nichts aus; CO-Warner schlägt an → Eigenschutz'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Kohlenmonoxidvergiftung durch Shisha',
        txt: '19 J., männlich, in einer Shisha-Bar kurz bewusstlos vom Stuhl gerutscht, jetzt wach, aber benommen. Starker Kopfschmerz, Übelkeit, Schwindel. Er habe „nur Wasserpfeife geraucht, keinen Alkohol“. Der Raum ist eng, die Fenster geschlossen. HF 108/min, RR 124/76 mmHg, SpO₂ 98 %, BZ 96 mg/dl, EKG Sinustachykardie.',
        falsch: [['Vasovagale Synkope', 'Kopfschmerz, Übelkeit und Benommenheit halten an – bei einer Reflexsynkope erholt man sich rasch vollständig.'], ['Alkoholintoxikation', 'Er hat keinen Alkohol getrunken; die Kohleglut der Shisha in einem engen Raum ist die Quelle.'], ['Hyperventilationssyndrom', 'Keine Kribbelparästhesien, keine Atemnot; Bewusstlosigkeit und Kopfschmerz sprechen für eine Vergiftung.']],
        warum: ['Shisha = Kohleglut in geschlossenem Raum', 'Synkope, Kopfschmerz, Übelkeit, Schwindel', 'SpO₂ 98 % ist trügerisch – SpCO messen'] },
      { n: 'v3', typ: 'DD',
        txt: 'Ein Paar, beide ca. 70 J., seit drei Tagen „Grippe“: Kopfschmerz, Übelkeit, Müdigkeit. Kein Fieber, kein Husten, kein Schnupfen. Auffällig: Beim Spaziergang draußen ging es beiden besser, zu Hause wieder schlechter. Sie heizen mit einem alten Kaminofen. Er wirkt verlangsamt. HF 104/min, Temp. 36,8 °C, SpO₂ 98 %.',
        falsch: [['Influenza', 'Kein Fieber, keine Atemwegssymptome – und die Besserung außerhalb der Wohnung zeigt eine Quelle im Haus.'], ['Gastroenteritis', 'Kein Durchfall, kein Erbrechen; die Ortsabhängigkeit passt nicht.'], ['Migräne', 'Zwei Personen gleichzeitig, ortsabhängig – das spricht für eine Vergiftung.']],
        warum: ['Mehrere Betroffene, „Grippe ohne Fieber“', 'Besserung außer Haus, Verschlechterung zu Hause', 'Kaminofen als Quelle; SpO₂ unauffällig'] }
    ]
  },
  {
    id: 'alkylphosphat', name: 'Alkylphosphatvergiftung (cholinerge Krise)', bereich: 3, kurz: 'Organophosphate (Pflanzenschutz, E 605) hemmen die Cholinesterase',
    leit: ['„Feucht und langsam“: Miosis, Bradykardie, Schwitzen, Speichelfluss, Tränen', 'SLUDGE: Speichel, Tränen, Urin, Stuhl, Magen-Darm, Erbrechen', 'Bronchorrhö und Bronchospasmus („brodelnde Atmung“)', 'Nikotinerg: Muskelfaszikulationen, später Muskelschwäche, Atemlähmung', 'Knoblauch- oder Chemikaliengeruch, Pflanzenschutzmittel'],
    dd: ['Kardiales Lungenödem', 'Opioidintoxikation (Miosis, aber trocken)', 'Gastroenteritis', 'Anaphylaxie', 'Hitzschlag'],
    red: ['Eigenschutz: Handschuhe, Kleidung entfernen, Kontamination (Erbrochenes, Haut)', 'Atemlähmung, massive Bronchorrhö → Absaugen, O₂, Beatmung, Notarzt: hochdosiert Atropin 2–5 mg i.v. (nicht SAA) + ggf. Obidoxim', 'Kein Mund-zu-Mund'],
    faelle: ['alkylphosphat'], src: 'Krankheitsbild „Intoxikationen“ (Kompendium) · Themenfeld 6 · Fall „Der Landwirt schwitzt und sabbert“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '58 J., männlich, Landwirt, hat ohne Schutz Pflanzenschutzmittel gemischt. Er liegt schweißnass vor dem Schuppen, Speichel läuft aus dem Mund, die Atmung brodelt, die Hose ist nass. Stecknadelkopfpupillen, Zucken der Muskeln an den Oberarmen, Geruch nach Knoblauch. HF 42/min, RR 92/54 mmHg, AF 28/min, SpO₂ 86 %.',
        falsch: [['Opioidintoxikation', 'Miosis passt, aber Opioide machen keine nasse Haut, keinen Speichelfluss und keine Bronchorrhö – und AF 28 statt Bradypnoe.'], ['Kardiales Lungenödem', 'Brodelnde Atmung passt, aber nicht Miosis, Speichelfluss, Einnässen und Muskelzucken.'], ['Hitzschlag', 'Hitzschlag macht Kerntemperatur > 40 °C und Tachykardie – nicht Miosis, Speichelfluss und HF 42/min.']],
        warum: ['Pflanzenschutzmittel ohne Schutz', '„Feucht und langsam“: Schwitzen, Speichel, Bronchorrhö, Einnässen, Bradykardie, Miosis', 'Faszikulationen (nikotinerg), Knoblauchgeruch'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Leichte Alkylphosphatvergiftung',
        txt: '41 J., weiblich, hat am Vormittag im Schrebergarten ein Insektenmittel aus einer unbeschrifteten Flasche gespritzt. Seit dem Mittag Übelkeit, Erbrechen, Durchfall, Bauchkrämpfe, sie schwitzt stark und sieht „verschwommen“. Pupillen eng. Augenlider zucken. HF 56/min, RR 108/66 mmHg, AF 20/min, SpO₂ 95 %, Temp. 36,8 °C.',
        falsch: [['Gastroenteritis', 'Erbrechen und Durchfall passen, aber nicht enge Pupillen, langsamer Puls, starkes Schwitzen und Lidzucken nach Insektenmittel.'], ['Hitzeerschöpfung', 'Dabei wäre der Puls schnell, die Pupillen nicht eng – und Lidzucken passt nicht.'], ['Hypoglykämie', 'Bradykardie, Miosis und Durchfall passen nicht – trotzdem BZ messen.']],
        warum: ['Exposition gegenüber Insektenmittel', 'Muskarinerg: Miosis, Bradykardie, Schwitzen, Erbrechen, Durchfall', 'Nikotinerg: Faszikulationen (Lidzucken)'] },
      { n: 'v3', typ: 'DD',
        txt: '72 J., männlich, seine Frau findet ihn in der Garage, wo er „Ungeziefermittel“ umgefüllt hat. Massive brodelnde Atemgeräusche über beiden Lungen, schaumiger Speichel, Atemnot. Er ist nass geschwitzt, die Augen tränen, enge Pupillen. AF 30/min, HF 44/min, RR 96/58 mmHg, SpO₂ 84 %. Keine Herzerkrankung bekannt, keine Ödeme.',
        falsch: [['Kardiales Lungenödem', 'Rasselgeräusche passen, aber nicht Tränenfluss, Speichelfluss, Miosis und Bradykardie – und keine Herzvorgeschichte.'], ['Opioidintoxikation', 'Enge Pupillen passen, aber Opioide machen trockene Atemwege und Bradypnoe, nicht Bronchorrhö.'], ['Anaphylaxie', 'Keine Urtikaria, keine Schwellung; Anaphylaxie macht Tachykardie, nicht HF 44/min.']],
        warum: ['Exposition (Ungeziefermittel)', 'Bronchorrhö + Speichel + Tränen + Schwitzen + Miosis + Bradykardie', 'Lungenödem-Mimic: an die cholinerge Krise denken'] }
    ]
  },
  {
    id: 'anaphylaxie', name: 'Anaphylaxie', bereich: 3, kurz: 'Akute systemische allergische Reaktion',
    leit: ['Minuten nach Auslöser (Insektenstich, Nahrungsmittel, Medikament)', 'Haut: Urtikaria, Flush, Juckreiz, Angioödem – Schock auch ohne Hautzeichen möglich!', 'Atmung: Heiserkeit, Stridor, Giemen', 'Kreislauf: Tachykardie, Hypotonie, Schock', 'Magen-Darm: Krämpfe, Erbrechen, Durchfall'],
    dd: ['Vasovagale Synkope', 'Asthmaanfall', 'Angioödem (Bradykinin, ACE-Hemmer) – ohne Urtikaria', 'Panikattacke / Hyperventilation', 'Lokalreaktion'],
    red: ['Stridor, Heiserkeit, Kreislaufbeteiligung → Adrenalin i.m. nach SAA, nicht zögern', 'Biphasischer Verlauf: Überwachung in der Klinik', 'Betablocker können die Adrenalinwirkung abschwächen'],
    faelle: ['anaphylaxie'], src: 'Krankheitsbild „Anaphylaxie“ (Kompendium) · BPR 2025 Anaphylaxie · SAA Adrenalin · Fall „Wespenstich im Biergarten“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '42 J., männlich, wurde vor zehn Minuten im Biergarten von einer Wespe in den Unterarm gestochen. Jetzt Gesicht gerötet und geschwollen, Quaddeln an Armen und Bauch, starker Juckreiz. Die Stimme klingt heiser. HF 128/min, RR 86/48 mmHg, AF 26/min, SpO₂ 91 %, leises Giemen.',
        falsch: [['Lokale Reaktion auf Insektenstich', 'Die Reaktion ist am ganzen Körper, mit Atemweg und Kreislauf – das ist systemisch.'], ['Asthmaanfall', 'Giemen passt, aber Quaddeln, Schwellung, Heiserkeit und Hypotonie zeigen die allergische Systemreaktion.'], ['Vasovagale Synkope', 'Dabei gäbe es Bradykardie und blasse Haut, keine Quaddeln und keine Heiserkeit.']],
        warum: ['Minuten nach dem Stich', 'Haut (Urtikaria, Schwellung) + Atemweg (Heiserkeit, Giemen) + Kreislauf (RR 86/48 mmHg)', 'Adrenalin i.m. nach SAA'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Anaphylaxie ohne Hautbeteiligung',
        txt: '35 J., weiblich, 20 Minuten nach einem Garnelen-Curry starke Bauchkrämpfe, zweimal Erbrechen, Durchfall, dann wird ihr schwarz vor Augen. Haut blass, keine Quaddeln, kein Juckreiz. HF 132/min, RR 78/44 mmHg, AF 24/min, SpO₂ 95 %. Sie hatte vor Jahren nach Krabben „geschwollene Lippen“.',
        falsch: [['Gastroenteritis', 'Eine Magen-Darm-Infektion beginnt nicht 20 Minuten nach dem Essen mit Schock.'], ['Vasovagale Synkope', 'Bei Reflexsynkope sinkt die HF; hier HF 132/min mit anhaltendem Schock.'], ['Lebensmittelvergiftung (Toxine)', 'Toxine wirken meist nach Stunden; Schock nach 20 Minuten und frühere Reaktion auf Krabben sprechen für Allergie.']],
        warum: ['Bekannter Auslöser (Schalentiere), frühere Reaktion', 'Magen-Darm + Kreislauf = zwei Organsysteme', 'Fehlende Haut schließt Anaphylaxie nicht aus'] },
      { n: 'v3', typ: 'DD',
        txt: '63 J., männlich, nimmt seit Jahren Ramipril. 15 Minuten nach der ersten Tablette eines neuen Antibiotikums Lippenschwellung, Quaddeln am Hals, Juckreiz, Engegefühl in der Brust, Giemen beidseits. HF 118/min, RR 98/60 mmHg, SpO₂ 92 %.',
        falsch: [['Angioödem durch ACE-Hemmer', 'Das Bradykinin-Angioödem kommt ohne Quaddeln und ohne Juckreiz – hier Urtikaria + Giemen + neues Medikament.'], ['Asthmaanfall', 'Kein Asthma bekannt; Lippenschwellung und Quaddeln zeigen eine Systemreaktion.'], ['Panikattacke', 'Quaddeln, Giemen und SpO₂ 92 % sind objektive Befunde.']],
        warum: ['Neues Medikament, Minuten zuvor', 'Urtikaria + Juckreiz = Mastzell-vermittelt', 'Haut + Atmung beteiligt'] }
    ]
  },
  {
    id: 'gallenkolik', name: 'Gallenkolik', bereich: 3, kurz: 'Kolik durch Gallensteine, oft nach fettem Essen',
    leit: ['Krampfartiger, wellenförmiger Schmerz im rechten Oberbauch oder Epigastrium', 'Ausstrahlung in den Rücken / rechte Schulter', 'Patient unruhig, läuft umher (Kolik) – anders als bei Peritonitis', 'Oft nach fettreicher Mahlzeit, abends / nachts', 'Übelkeit, Erbrechen; Murphy-Zeichen positiv'],
    dd: ['Hinterwandinfarkt (12-Kanal-EKG!)', 'Akute Pankreatitis', 'Nierenkolik', 'Cholezystitis / Cholangitis (Fieber, Ikterus)', 'Appendizitis, Ulkus'],
    red: ['Fieber, Ikterus, Schüttelfrost = Cholangitis → Sepsisgefahr', 'Gürtelförmiger Dauerschmerz = Pankreatitis', 'Oberbauchschmerz bei Älteren, Frauen, Diabetikern: immer an ACS denken'],
    faelle: ['kolik'], src: 'Krankheitsbild „Akutes Abdomen“ (Kompendium) · Themenfeld 6 · Fall „Kolik nach dem Schweinebraten“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '46 J., weiblich, übergewichtig, zwei Stunden nach einem Schweinebraten wellenartige, heftige Schmerzen im rechten Oberbauch mit Ausstrahlung in die rechte Schulter, NRS 8. Sie läuft unruhig umher, hat erbrochen. Beim Tasten unter dem rechten Rippenbogen stoppt sie die Einatmung. HF 98/min, RR 148/88 mmHg, Temp. 37,6 °C, 12-Kanal-EKG ohne Auffälligkeiten.',
        falsch: [['Akute Pankreatitis', 'Eher gürtelförmiger Dauerschmerz, oft nach Alkohol; hier wellenförmig, rechts, Murphy positiv.'], ['Inferiorer Hinterwandinfarkt', 'Immer mitdenken – aber das 12-Kanal-EKG ist unauffällig und der Schmerz ist kolikartig und druckabhängig.'], ['Appendizitis', 'Beginnt eher periumbilikal und wandert in den rechten Unterbauch.']],
        warum: ['Nach fettreicher Mahlzeit', 'Kolikartig im rechten Oberbauch, Ausstrahlung rechte Schulter, Unruhe', 'Murphy-Zeichen positiv'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Gallensteinleiden mit V.a. Cholangitis',
        txt: '74 J., männlich, bekannte Gallensteine. Seit dem Vorabend krampfartige Schmerzen im rechten Oberbauch, heute Schüttelfrost. Die Augen sind gelblich, der Urin dunkel wie Cola. Er ist leicht verwirrt. Temp. 39,2 °C, HF 116/min, RR 102/62 mmHg, AF 24/min.',
        falsch: [['Hepatitis', 'Ikterus passt, aber Schüttelfrost, hohes Fieber und kolikartiger Beginn sprechen für einen Steinverschluss mit Infektion.'], ['Akute Pankreatitis', 'Ikterus und hohes Fieber mit Schüttelfrost passen besser zur Gallengangsinfektion.'], ['Urosepsis', 'Kein Harnwegsfokus; Ikterus + rechter Oberbauch zeigen die Gallenwege.']],
        warum: ['Charcot-Trias: Schmerz rechter Oberbauch + Fieber + Ikterus', 'Schüttelfrost, Verwirrtheit, AF 24 = beginnende Sepsis', 'Bekannte Gallensteine: Stein verschließt den Gallengang → Infektion (Sepsisgefahr)'] },
      { n: 'v3', typ: 'DD',
        txt: '39 J., weiblich, nachts heftige, an- und abschwellende Schmerzen rechts oben im Bauch, Ausstrahlung zum rechten Schulterblatt. Druckschmerz unter dem rechten Rippenbogen. Kein Flankenschmerz, kein Brennen beim Wasserlassen, Urin klar. Kein Alkohol. Temp. 37,4 °C, HF 92/min, RR 138/84 mmHg, 12-Kanal-EKG unauffällig.',
        falsch: [['Nierenkolik', 'Typisch wären Flankenschmerz mit Ausstrahlung in die Leiste und Blut im Urin – hier rechter Oberbauch zum Schulterblatt.'], ['Akute Pankreatitis', 'Kein Alkohol, kein gürtelförmiger Dauerschmerz.'], ['Inferiorer Hinterwandinfarkt', 'EKG unauffällig, Schmerz druckabhängig und kolikartig – ein normales EKG schließt das ACS aber nicht sicher aus.']],
        warum: ['Wellenförmig im rechten Oberbauch, Ausstrahlung Schulterblatt', 'Druckschmerz rechter Rippenbogen', 'Nieren- und Herzursachen klinisch weniger wahrscheinlich'] }
    ]
  }
);
