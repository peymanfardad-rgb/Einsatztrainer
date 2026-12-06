/* Klinische Bilder – Paket 2: Atmung (Fahrplan 28 Teil 4). Format: js/klinbilder.js.
 * Grundlage: BPR 2025 Bronchialobstruktion (S. 123–124), A-Problem (S. 113), Fremdkörper (S. 111–112), Tracheostoma (S. 121–122),
 * Sepsis (S. 157–158), Prüfungstrainer (Hyperventilation, Trainingsfall 6.3) und die Fälle der App. Karten-id kv-<id>-<n>: n nie ändern.
 * Spannungspneumothorax → Paket 4 (Trauma), Pseudokrupp / Epiglottitis → Paket 5 (Kinder), Anaphylaxie → Paket 3. */
window.ET_KV = window.ET_KV || [];
window.ET_KV.push(
  {
    id: 'asthma', name: 'Asthmaanfall', bereich: 2, kurz: 'Akute Bronchialobstruktion bei Asthma bronchiale',
    leit: ['Exspiratorisches Giemen und Brummen, deutlich verlängertes Exspirium', 'Kutschersitz, Einsatz der Atemhilfsmuskulatur, Angst', 'Meist jüngere Pat. mit bekanntem Asthma; Auslöser: Allergen, Infekt, Anstrengung, kalte Luft', 'Variable Obstruktion: zwischen den Anfällen oft beschwerdefrei', 'Schwerer Anfall: Sprechen nur in Worten, AF > 25/min, HF > 110/min, SpO₂ < 92 %'],
    dd: ['COPD-Exazerbation', 'Kardiales Lungenödem („Asthma cardiale“)', 'Anaphylaxie (Haut, Kreislauf, Allergen)', 'Fremdkörperaspiration (plötzlich, oft einseitig)', 'Hyperventilationssyndrom (Lunge frei, SpO₂ normal)'],
    red: ['Lebensbedrohlich: „silent chest“ (kaum Atemgeräusch), Zyanose, Erschöpfung', 'Bradykardie, Bewusstseinsstörung = drohender Atemstillstand', 'Bedarfsspray ohne Wirkung, früherer Intensivaufenthalt wegen Asthma'],
    faelle: ['asthma'], src: 'BPR 2025 Bronchialobstruktion (S. 123–124) · Fall „Atemnot bei der Studentin“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '24 J., weiblich, seit einer Stunde zunehmende Atemnot, nachdem sie bei Freunden mit zwei Katzen war. Sie sitzt nach vorn gebeugt, stützt die Arme ab und spricht nur in einzelnen Worten. Lautes Pfeifen beim Ausatmen, Giemen über allen Lungenabschnitten, verlängertes Exspirium. AF 30/min, HF 118/min, SpO₂ 89 %. Ihr Bedarfsspray hat nicht geholfen. Haut ohne Ausschlag.',
        falsch: [['Anaphylaxie', 'Keine Haut- oder Kreislaufreaktion, keine Schwellung – die Katzenhaare lösen hier die Bronchialobstruktion aus.'], ['Hyperventilationssyndrom', 'SpO₂ 89 % und Giemen beidseits: Die Lunge ist eindeutig krank.'], ['Fremdkörperaspiration', 'Kein Ereignis beim Essen oder Spielen, Giemen beidseits statt einseitig.']],
        warum: ['Giemen beidseits + verlängertes Exspirium + Kutschersitz', 'Auslöser Allergen (Katzen), Bedarfsspray wirkungslos', 'Kriterien des schweren Anfalls erfüllt: Sprechen nur in Worten, AF > 25, HF > 110, SpO₂ < 92 %'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Lebensbedrohlicher Asthmaanfall („silent chest“)',
        txt: '17 J., männlich, seit Kindheit Asthma, seit dem Nachmittag Atemnot, mehrfach gesprayt. Jetzt wirkt er erschöpft und schläfrig, die Lippen sind blau. Die Atmung ist flach, du hörst beidseits kaum noch ein Atemgeräusch – auch kein Giemen. AF 10/min, HF 128/min, SpO₂ 82 %. Kein Trauma, Thorax hebt sich symmetrisch.',
        falsch: [['Spannungspneumothorax', 'Atemgeräusch beidseits gleich leise, Thorax hebt sich symmetrisch, kein Trauma.'], ['Pneumonie', 'Kein Fieber, keine Rasselgeräusche – und die Vorgeschichte ist ein stundenlanger Asthmaanfall.'], ['Opioidintoxikation', 'Kein Hinweis auf Drogen; das stille Atemgeräusch kommt von der massiven Obstruktion, nicht von einem fehlenden Atemantrieb.']],
        warum: ['Fehlendes Giemen ist hier kein gutes Zeichen: „silent chest“ = kaum noch Luftfluss', 'Erschöpfung, Zyanose, Bewusstseinstrübung, sinkende AF = drohender Atemstillstand', 'Sofort Notarzt, Therapie nach BPR Bronchialobstruktion, Beatmungsbereitschaft'] },
      { n: 'v3', typ: 'DD',
        txt: '42 J., männlich, Nichtraucher, Heuschnupfen seit der Jugend. Im Frühjahr bekommt er immer wieder „Anfälle“ von Luftnot, dazwischen ist er völlig beschwerdefrei und joggt. Heute nach dem Rasenmähen Atemnot, Giemen beidseits, verlängertes Exspirium. AF 26/min, HF 104/min, RR 132/84 mmHg, SpO₂ 91 %, keine Ödeme, Halsvenen nicht gestaut.',
        falsch: [['COPD-Exazerbation', 'Nichtraucher, zwischen den Anfällen beschwerdefrei: Die Obstruktion ist variabel und reversibel – typisch für Asthma, nicht für COPD.'], ['Kardiales Lungenödem', 'Keine Herzanamnese, keine feuchten Rasselgeräusche, keine Stauungszeichen, Blutdruck normal.'], ['Lungenarterienembolie', 'Giemen und verlängertes Exspirium passen nicht; der Auslöser (Gräser beim Rasenmähen) passt zur Allergie.']],
        warum: ['Allergische Vorgeschichte + saisonale Anfälle + beschwerdefreie Intervalle = variable Obstruktion', 'Auslöser Gräserpollen, Giemen beidseits'] }
    ]
  },
  {
    id: 'copd', name: 'COPD-Exazerbation', bereich: 2, kurz: 'Akute Verschlechterung einer chronisch obstruktiven Lungenerkrankung',
    leit: ['Langjähriger Raucher, chronischer Husten mit Auswurf, oft Heim-O₂ und mehrere Inhalatoren', 'Zunehmende Atemnot über Tage, mehr oder eitriger Auswurf (meist Infekt)', 'Lippenbremse, Fassthorax, Atemhilfsmuskulatur', 'Leises Atemgeräusch, verlängertes Exspirium, Giemen / Brummen', 'Ziel-SpO₂ 88–92 % (Hyperkapnierisiko)'],
    dd: ['Asthmaanfall (jünger, variabel, Allergie)', 'Kardiales Lungenödem (Stauung, oft hoher RR)', 'Pneumonie', 'Lungenarterienembolie', 'Pneumothorax (Emphysemblase)'],
    red: ['CO₂-Narkose: Schläfrigkeit, Kopfschmerz, warme gerötete Haut, langsame Atmung, hohes etCO₂', 'Erschöpfung, Zyanose trotz O₂', 'Symptomatische Tachykardie durch Beta-2-Sympathomimetika bei Herzvorerkrankung'],
    faelle: ['copd'], src: 'BPR 2025 Bronchialobstruktion (S. 123–124) · SAA Sauerstoff · Fall „Der Raucher bekommt keine Luft“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '69 J., männlich, raucht seit 50 Jahren. Seit drei Tagen erkältet, seitdem mehr gelb-grüner Auswurf und zunehmende Atemnot. Er sitzt mit aufgestützten Armen und atmet mit gespitzten Lippen aus. Fassthorax, leises Atemgeräusch, Giemen und Brummen beidseits. AF 28/min, HF 110/min, SpO₂ 84 %, Temperatur 37,8 °C. Auf dem Tisch drei Inhalatoren.',
        falsch: [['Asthmaanfall', 'Raucher, 69 Jahre, chronischer Auswurf, Fassthorax: eine fortschreitende, nicht vollständig reversible Obstruktion.'], ['Kardiales Lungenödem', 'Giemen und Brummen ohne feuchte Rasselgeräusche, eitriger Auswurf und Infekt passen zur Exazerbation.'], ['Lungenarterienembolie', 'Langsame Verschlechterung über Tage mit Infekt und Auswurf, Lippenbremse und Giemen.']],
        warum: ['Raucher + Lippenbremse + Fassthorax + Giemen / Brummen', 'Infekt mit mehr und eitrigem Auswurf = häufigster Auslöser', 'Sauerstoff angepasst: Ziel-SpO₂ 88–92 %'] },
      { n: 'v2', typ: 'atypisch', richtig: 'COPD-Exazerbation mit Hyperkapnie (CO₂-Narkose)',
        txt: '76 J., weiblich, bekannte COPD mit Heimsauerstoff. Die Tochter hat den Sauerstoff wegen Luftnot von 2 auf 6 l/min hochgedreht. Seit einer Stunde ist die Mutter kaum noch wach zu halten, klagte vorher über Kopfschmerzen. Haut warm und gerötet. AF 12/min, HF 104/min, RR 150/90 mmHg, SpO₂ 97 %, etCO₂ 78 mmHg, BZ 128 mg/dl. Keine Halbseitenzeichen, Pupillen mittelweit.',
        falsch: [['Schlaganfall', 'Keine Halbseitenzeichen; die Schläfrigkeit passt zum hohen etCO₂.'], ['Hypoglykämie', 'BZ 128 mg/dl schließt sie aus.'], ['Opioidintoxikation', 'Keine Opioide, Pupillen mittelweit – der Auslöser ist zu viel Sauerstoff bei COPD.']],
        warum: ['COPD + viel Sauerstoff → weniger Atemantrieb → CO₂ steigt (etCO₂ 78 mmHg)', 'Schläfrigkeit, Kopfschmerz, warme rote Haut, langsame Atmung = CO₂-Narkose', 'Bei COPD O₂ titrieren: Ziel-SpO₂ 88–92 %, Vigilanz und etCO₂ beobachten'] },
      { n: 'v3', typ: 'DD', richtig: 'Infektexazerbierte COPD',
        txt: '73 J., männlich, COPD und leichte Herzschwäche bekannt. Seit zwei Tagen Fieber und gelber Auswurf, heute deutlich mehr Luftnot. Giemen und verlängertes Exspirium beidseits, rechts basal wenige feinblasige Rasselgeräusche. AF 26/min, HF 106/min, RR 138/82 mmHg, SpO₂ 86 %, Temperatur 38,1 °C. Halsvenen nicht gestaut, keine Beinödeme, er schläft wie immer mit einem Kissen.',
        falsch: [['Kardiales Lungenödem', 'Keine Stauungszeichen (Halsvenen, Ödeme, Orthopnoe), Blutdruck normal, dazu Fieber und eitriger Auswurf.'], ['Asthmaanfall', 'Bekannte COPD bei 73 Jahren, Infekt als Auslöser – kein anfallsartiges allergisches Geschehen.'], ['Lungenarterienembolie', 'Fieber, Auswurf und Giemen über zwei Tage sprechen für den Infekt.']],
        warum: ['COPD + Infekt (Fieber, gelber Auswurf) + Obstruktion = Infektexazerbation', 'Die Herzschwäche ist eine Falle: ohne Stauungszeichen kein Lungenödem'] }
    ]
  },
  {
    id: 'fremdkoerper', name: 'Fremdkörperaspiration', bereich: 2, kurz: 'Atemwegsverlegung durch einen Fremdkörper',
    leit: ['Plötzlich beim Essen (Kinder: beim Essen oder Spielen) ohne andere Krankheitszeichen', 'Husten, Würgen, Griff an den Hals, Panik', 'Schwere Verlegung: kein Sprechen, inspiratorischer Stridor, ineffektiver Husten, Zyanose', 'Teilverlegung tiefer: einseitig abgeschwächtes Atemgeräusch oder einseitiges Giemen'],
    dd: ['Anaphylaxie / Angioödem (Schwellung)', 'Akutes Koronarsyndrom oder Herzstillstand beim Essen', 'Pseudokrupp / Epiglottitis (Kinder, Infekt)', 'Asthmaanfall'],
    red: ['Ineffektiver Husten → 5 Rückenschläge, dann 5 Oberbauchkompressionen im Wechsel (Säugling: Thoraxkompressionen)', 'Bewusstlos → sofort CPR und Laryngoskopie (Magillzange, Absaugen)', 'Nach Befreiung immer Transport: Reste und Verletzungen durch die Kompressionen möglich'],
    faelle: ['fremdkoerper'], src: 'BPR 2025 A-Problem bei Fremdkörperaspiration (S. 111–112) · Fall „Erstickungsanfall beim Geburtstagsessen“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '81 J., weiblich, Pflegeheim, Mittagessen. Plötzlich würgt sie, kann nicht mehr sprechen und greift sich mit beiden Händen an den Hals. Kaum hörbarer Husten, beim Einatmen ein pfeifendes Geräusch, das Gesicht wird bläulich. HF 128/min, SpO₂ 83 %. Keine Schwellung im Gesicht, keine Halbseitenzeichen.',
        falsch: [['Akutes Koronarsyndrom', 'Kein Brustschmerz – sie kann nicht sprechen und nicht husten, der Beginn liegt mitten im Essen.'], ['Anaphylaxie', 'Keine Haut- oder Schleimhautschwellung, Beginn in Sekunden beim Schlucken.'], ['Schlaganfall', 'Keine Halbseitenzeichen; das Problem ist der Atemweg.']],
        warum: ['Plötzlich beim Essen + kein Sprechen + Griff an den Hals', 'Ineffektiver Husten, inspiratorischer Stridor, Zyanose = schwere Verlegung', 'Sofort: 5 Rückenschläge, dann 5 Oberbauchkompressionen'] },
      { n: 'v2', typ: 'atypisch',
        txt: '2 J., Junge. Die Mutter berichtet, er habe vor einer Stunde beim Spielen neben einer Schale Erdnüsse plötzlich heftig gehustet und gewürgt. Jetzt ist er ruhiger und spielt wieder, hustet aber immer wieder. Rechts abgeschwächtes Atemgeräusch mit leisem Giemen, links frei. AF 34/min, SpO₂ 94 %, Temperatur 36,9 °C, kein Infekt in den letzten Tagen.',
        falsch: [['Pseudokrupp', 'Kein bellender Husten, kein inspiratorischer Stridor, kein Infekt, nicht nachts.'], ['Asthmaanfall', 'Giemen nur rechts, plötzlicher Beginn beim Spielen – kein beidseitiges Geschehen.'], ['Pneumonie', 'Kein Fieber, kein Infekt, schlagartiger Beginn.']],
        warum: ['Plötzlicher Hustenanfall beim Spielen / Essen, danach Beruhigung (Fremdkörper tiefer gerutscht)', 'Einseitiger Befund (rechts abgeschwächt, Giemen) – Fremdkörper rutschen oft nach rechts', 'Auch ohne Atemnot: Transport zur Bronchoskopie'] },
      { n: 'v3', typ: 'DD', richtig: 'Fremdkörperaspiration (Bolus) mit Bewusstlosigkeit',
        txt: '63 J., männlich, Hochzeitsfeier, einige Gläser Wein. Er hatte gerade ein großes Stück Braten im Mund, hustete kurz, lief blau an, griff sich an den Hals und sackte vom Stuhl. Jetzt bewusstlos, keine normale Atmung. Bei der Beutel-Masken-Beatmung hebt sich der Thorax nicht.',
        falsch: [['Plötzlicher Herztod (Kammerflimmern)', 'Würgen beim Essen und Griff an den Hals gingen voraus, und die Beatmung gelingt nicht: Der Atemweg ist verlegt. Reanimiert wird trotzdem.'], ['Alkoholintoxikation', 'Ein paar Gläser Wein erklären weder die plötzliche Zyanose noch den Thorax, der sich nicht hebt.'], ['Anaphylaxie', 'Beginn in Sekunden beim Schlucken, keine Haut- oder Schleimhautreaktion.']],
        warum: ['Zeugen: Ereignis beim Essen, Würgen, Griff an den Hals → dann bewusstlos', 'Thorax hebt sich bei der Beatmung nicht = Atemweg verlegt', 'BPR: bewusstlos → CPR mit 30 Thoraxkompressionen und sofort laryngoskopieren (Magillzange, Absaugen)'] }
    ]
  },
  {
    id: 'angiooedem', name: 'Angioödem (nicht allergisch)', bereich: 2, kurz: 'Schwellung von Lippen, Zunge, Rachen ohne Allergie – ACE-Hemmer, hereditär',
    leit: ['Schwellung von Lippen, Zunge, Gesicht oder Rachen, langsam über Stunden zunehmend', 'Keine Urtikaria, kein Juckreiz, kein Flush, kein Kreislaufproblem', 'ACE-Hemmer (-pril), auch nach Monaten oder Jahren; hereditäres Angioödem: Familie, Bauchkoliken-Attacken', 'Kloßige Sprache, Speichelfluss, Schluckstörung, inspiratorischer Stridor'],
    dd: ['Anaphylaxie (Allergen, Haut, Kreislauf, Minuten)', 'Peritonsillarabszess / Epiglottitis (Fieber, Schmerz)', 'Fremdkörper', 'Erysipel im Gesicht (Rötung, Fieber)'],
    red: ['Inspiratorischer Stridor, Schluckstörung, leiser werdende Stimme, Hypoxie', 'BPR A-Problem: ohne Hinweis auf Anaphylaxie Epinephrin vernebeln', 'Früh Notarzt: Atemwegssicherung kann sehr schwierig werden – abwägen gegen zeitnahen Transport'],
    faelle: ['aproblem'], src: 'BPR 2025 A-Problem beim Erwachsenen (S. 113) · Fall „Die Zunge wird immer dicker“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '69 J., männlich, nimmt seit Jahren Ramipril gegen Bluthochdruck. Seit drei Stunden schwillt die Zunge immer mehr an, er spricht kloßig und lässt Speichel laufen. Kein Juckreiz, keine Quaddeln, kein Insektenstich, nichts Neues gegessen. Leiser inspiratorischer Stridor. HF 92/min, RR 162/94 mmHg, SpO₂ 94 %, Temperatur 36,7 °C.',
        falsch: [['Anaphylaxie', 'Kein Allergen, keine Haut- oder Kreislaufreaktion, langsamer Verlauf über Stunden.'], ['Peritonsillarabszess', 'Kein Fieber, keine Halsschmerzen, Zunge statt einseitiger Mandelschwellung.'], ['Fremdkörperaspiration', 'Kein Ereignis beim Essen; man sieht die Schwellung der Zunge.']],
        warum: ['Schwellung ohne Urtikaria / Juckreiz, langsam zunehmend', 'ACE-Hemmer – auch nach jahrelanger Einnahme möglich', 'BPR A-Problem: Anaphylaxie unwahrscheinlich → Epinephrin vernebeln'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Hereditäres Angioödem (C1-Esterase-Inhibitor-Mangel)',
        txt: '26 J., weiblich, nach einer Zahnbehandlung heute Vormittag schwillt seit dem Nachmittag der Hals an, die Stimme wird heiser. Seit der Pubertät hat sie immer wieder Schwellungen an Händen und Gesicht und Attacken mit starken Bauchkrämpfen. Ihre Mutter „hat das auch“. Keine Quaddeln, kein Juckreiz. HF 98/min, RR 124/78 mmHg, SpO₂ 95 %. Sie nimmt keine Medikamente außer der Pille.',
        falsch: [['Anaphylaxie', 'Langsamer Verlauf über Stunden, keine Urtikaria, kein Juckreiz, kein Kreislaufproblem – dafür ähnliche Attacken seit Jahren in der Familie.'], ['Peritonsillarabszess', 'Kein Fieber, keine einseitige Schwellung; die Schwellungen kommen seit Jahren immer wieder.'], ['Hyperventilationssyndrom', 'Heiserkeit und sichtbare Schwellung am Hals sind ein echtes A-Problem.']],
        warum: ['Wiederkehrende Schwellungen + Bauchkoliken-Attacken + Familienanamnese', 'Auslöser oft kleine Eingriffe (Zahnarzt), Stress, Infekt', 'Antihistaminika und Kortison helfen nicht – Klinik mit spezifischer Therapie, Notarzt'] },
      { n: 'v3', typ: 'DD', richtig: 'Angioödem durch ACE-Hemmer',
        txt: '58 J., weiblich, hat vor einer Stunde Garnelen gegessen – die isst sie oft, eine Allergie ist nicht bekannt. Seit vier Stunden langsam zunehmende Schwellung der Oberlippe, jetzt auch der Zunge. Haut am Körper unauffällig, kein Juckreiz, keine Übelkeit, kein Fieber. HF 84/min, RR 152/88 mmHg, SpO₂ 97 %. Medikamente: seit zwei Monaten Enalapril.',
        falsch: [['Anaphylaxie', 'Die Schwellung begann schon vor dem Essen und entwickelt sich über Stunden, ohne Haut-, Magen-Darm- oder Kreislaufzeichen. (Bei Allergen + Haut / Kreislauf: BPR Anaphylaxie.)'], ['Erysipel im Gesicht', 'Keine Rötung, keine Überwärmung, kein Fieber.'], ['Fremdkörperaspiration', 'Keine Atemwegsverlegung beim Essen; die Schwellung ist sichtbar.']],
        warum: ['Die Garnelen sind eine Falle: Beginn vor dem Essen, keine Allergie bekannt', 'Schwellung ohne Urtikaria + Enalapril (ACE-Hemmer, „-pril“)', 'Ohne Anaphylaxie-Hinweise: Epinephrin vernebeln, Atemweg überwachen'] }
    ]
  },
  {
    id: 'hypervent', name: 'Hyperventilationssyndrom', bereich: 2, kurz: 'Psychisch ausgelöste Mehratmung mit Tetanie – Ausschlussdiagnose',
    leit: ['Schnelle, tiefe Atmung, subjektive Atemnot, Engegefühl, Angst zu ersticken', 'Kribbeln um den Mund und in den Händen, Pfötchenstellung, Karpfenmund', 'Rosige, warme Haut, Lunge frei, SpO₂ normal; etCO₂ niedrig', 'Auslöser: Streit, Angst, Stress; meist jüngere Pat.'],
    dd: ['Lungenarterienembolie (Pille, Immobilisation)', 'Akutes Koronarsyndrom', 'Asthmaanfall, Pneumonie', 'Kompensatorische Mehratmung bei Ketoazidose (BZ!) oder Sepsis', 'Hypoglykämie'],
    red: ['Ausschlussdiagnose: SpO₂-Abfall, Fieber, Thoraxschmerz, auffälliger BZ, Thromboserisiko → organische Ursache suchen', 'Rückatmung nie gegen den Willen, bei SpO₂-Abfall beenden', 'Keine Kalziumgabe'],
    faelle: ['hypervent'], src: 'Prüfungstrainer (Hyperventilationssyndrom) · Fall „Streit, Atemnot und Kribbeln in den Händen“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '22 J., weiblich, kurz vor einer mündlichen Prüfung. Sie atmet sehr schnell und tief, weint, sagt, sie bekomme keine Luft. Kribbeln um den Mund und in beiden Händen, die Finger stehen verkrampft. Haut rosig und warm, Lunge frei. AF 36/min, HF 124/min, SpO₂ 100 %, etCO₂ 20 mmHg, BZ 96 mg/dl.',
        falsch: [['Asthmaanfall', 'Lunge frei, kein Giemen, SpO₂ 100 %.'], ['Lungenarterienembolie', 'SpO₂ 100 %, klarer psychischer Auslöser – trotzdem gehört die LAE zu den Ausschlüssen.'], ['Hypoglykämie', 'BZ 96 mg/dl.']],
        warum: ['Auslöser Stress + Tachypnoe / Hyperpnoe + Atemnotgefühl bei SpO₂ 100 %', 'Hypokapnie (etCO₂ 20) → Tetanie: Kribbeln perioral, Pfötchenstellung', 'Beruhigen, Atemanleitung, organische Ursachen ausschließen'] },
      { n: 'v2', typ: 'atypisch',
        txt: '34 J., männlich, hat vor einer halben Stunde einen schweren Unfall auf der Autobahn beobachtet und Erste Hilfe geleistet. Jetzt Engegefühl in der Brust, Kribbeln in beiden Armen und um den Mund, Schwindel. AF 32/min, HF 122/min, RR 146/88 mmHg, SpO₂ 99 %, Lunge frei. 12-Kanal-EKG: Sinustachykardie, keine ST-Veränderungen. Kein Brustschmerz in Ruhe vorher, keine Vorerkrankungen.',
        falsch: [['Akutes Koronarsyndrom', 'Jung, keine Risikofaktoren, Kribbeln beidseits und um den Mund, EKG ohne ST-Veränderungen – ein ACS ist damit nicht sicher ausgeschlossen, aber unwahrscheinlich.'], ['Schlaganfall', 'Beidseitige Symptome, keine Lähmung, keine Sprachstörung.'], ['Asthmaanfall', 'Lunge frei, kein Giemen, SpO₂ 99 %.']],
        warum: ['Belastendes Ereignis als Auslöser', 'Engegefühl + Kribbeln beidseits und perioral + Tachypnoe bei normaler SpO₂', 'EKG trotzdem schreiben: Diagnose erst nach Ausschluss organischer Ursachen'] },
      { n: 'v3', typ: 'DD',
        txt: '19 J., weiblich, nach einem Streit mit dem Freund schnelle Atmung, Atemnot, Pfötchenstellung, sie ist ansprechbar und weint. Solche Anfälle hatte sie schon dreimal, im Krankenhaus wurde „nichts gefunden“. Keine Pille, keine Wadenschmerzen, kein Flug, keine OP. AF 34/min, SpO₂ 99 %, BZ 104 mg/dl, kein Azetongeruch. Mit ruhiger Atemanleitung bessern sich die Beschwerden nach zehn Minuten.',
        falsch: [['Lungenarterienembolie', 'Kein Thromboserisiko, SpO₂ 99 % und Besserung durch Atemanleitung – eine LAE bessert sich so nicht.'], ['Diabetische Ketoazidose', 'BZ 104 mg/dl, kein Azetongeruch – die Mehratmung ist nicht kompensatorisch.'], ['Krampfanfall', 'Sie ist durchgehend ansprechbar; die Pfötchenstellung kommt von der Hypokapnie, nicht von einem Anfall.']],
        warum: ['Gleiche Anfälle früher, Auslöser Streit, Tetanie bei normaler SpO₂', 'Organische Ursachen geprüft: kein Thromboserisiko, BZ normal, kein Azetongeruch', 'Besserung durch Atemanleitung stützt die Diagnose'] }
    ]
  },
  {
    id: 'tracheo', name: 'Tracheostoma-Notfall (verlegte Kanüle)', bereich: 2, kurz: 'Atemnot bei Tracheostoma oder nach Laryngektomie',
    leit: ['Atemnot bei Pat. mit Tracheostoma / Trachealkanüle', 'Brodelndes oder pfeifendes Geräusch aus der Kanüle, zähes Sekret, Borken', 'Kaum Luftstrom an der Kanüle, Absaugkatheter lässt sich nicht oder nur schwer einführen', 'Immer klären: durchgängiger Kehlkopf oder Laryngektomie (Mund / Nase führen nicht in die Lunge)'],
    dd: ['Pneumonie / Infekt', 'Bronchialobstruktion (Asthma, COPD)', 'Kardiales Lungenödem', 'Kanülenfehllage nach Wechsel', 'Blutung aus dem Stoma'],
    red: ['Laryngektomie: Sauerstoff und Beatmung nur über das Stoma (Säuglingsmaske)', 'Absaugkatheter geht nicht durch / keine Besserung → Kanüle entblocken bzw. entfernen', 'Kapnografie nutzen, wann immer möglich'],
    faelle: ['tracheo'], src: 'BPR 2025 Atemnot durch verlegtes Tracheostoma (S. 121–122) · Fall „Röcheln aus dem Tracheostoma“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '74 J., männlich, vor zwei Jahren Kehlkopf entfernt, trägt eine Kanüle mit Innenkanüle und Filteraufsatz. Seit zwei Tagen erkältet mit viel zähem Schleim, seit 30 Minuten schwerste Atemnot. Aus der Kanüle kommt ein brodelndes, pfeifendes Geräusch, kaum Luftstrom. AF 32/min, HF 124/min, SpO₂ 80 %, Lippen zyanotisch, er ist unruhig.',
        falsch: [['Pneumonie', 'Der Infekt ist der Auslöser – das akute, lebensbedrohliche Problem ist die Kanüle, die mit Sekret verlegt ist.'], ['Asthmaanfall', 'Kein Asthma bekannt; Geräusch und fehlender Luftstrom kommen aus der Kanüle.'], ['Kardiales Lungenödem', 'Keine Herzanamnese, zäher Schleim und Infekt passen zur Sekretverlegung.']],
        warum: ['Tracheostoma + plötzliche Atemnot + Geräusch aus der Kanüle + kaum Luftstrom', 'Viel zähes Sekret bei Infekt', 'BPR: Aufsätze ab, Innenkanüle raus, absaugen – O₂ über das Stoma'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Tracheostoma-Notfall (Kanülenfehllage nach Wechsel)',
        txt: '58 J., weiblich, Tracheostoma nach langer Beatmung, der Kehlkopf ist durchgängig. Der Pflegedienst hat vor 20 Minuten die Kanüle gewechselt, seitdem zunehmende Atemnot. Um das Stoma knistert die Haut beim Tasten, der Absaugkatheter stößt nach wenigen Zentimetern an. An der Kanüle kaum Luftstrom, keine Kapnografie-Kurve. AF 30/min, HF 118/min, SpO₂ 86 %. Kein Trauma, Atemgeräusch beidseits leise und gleich.',
        falsch: [['Spannungspneumothorax', 'Kein Trauma, Atemgeräusch beidseits gleich; das Hautemphysem sitzt am Stoma, der Katheter stößt an – die Kanüle liegt im Gewebe.'], ['Anaphylaxie', 'Keine Schwellung, keine Haut- oder Kreislaufreaktion; zeitlicher Zusammenhang mit dem Kanülenwechsel.'], ['Asthmaanfall', 'Kein Giemen, kein Asthma; der Katheter kommt nicht in die Trachea.']],
        warum: ['Beginn direkt nach dem Kanülenwechsel', 'Absaugkatheter stößt an, keine CO₂-Kurve, Hautemphysem am Stoma = Kanüle nicht in der Trachea', 'BPR: Kanüle entfernen; durchgängiger Kehlkopf → O₂ zusätzlich über Mund und Nase'] },
      { n: 'v3', typ: 'DD',
        txt: '70 J., männlich, Laryngektomie vor fünf Jahren, trägt keine Kanüle mehr, nur ein offenes Stoma am Hals. Die Nachbarin hat ihm eine Sauerstoffmaske aufs Gesicht gelegt, „aber es wird nicht besser“. Über dem Stoma sieht man eingetrocknete Krusten, es kommt kaum Luft heraus. Lunge beidseits sehr leise. AF 28/min, SpO₂ 81 %. Raucher, keine Herzerkrankung.',
        falsch: [['COPD-Exazerbation', 'Leise Lunge und Raucher passen – aber das Stoma ist durch Krusten verlegt, und die Maske im Gesicht erreicht die Lunge nicht.'], ['Asthmaanfall', 'Kein Asthma, kein Giemen; das Problem liegt am Stoma.'], ['Kardiales Lungenödem', 'Keine Herzerkrankung, keine Rasselgeräusche.']],
        warum: ['Laryngektomie: Mund und Nase haben keine Verbindung zur Lunge – O₂ ins Stoma', 'Krusten im Stoma + kaum Luftstrom = Verlegung', 'Krusten entfernen, absaugen, O₂ und ggf. Beatmung über das Stoma (Säuglingsmaske)'] }
    ]
  },
  {
    id: 'pneumonie', name: 'Pneumonie', bereich: 2, kurz: 'Lungenentzündung – im Alter oft atypisch, Gefahr der Sepsis',
    leit: ['Fieber, Schüttelfrost, Husten mit (eitrigem) Auswurf, Tachypnoe', 'Einseitige feinblasige Rasselgeräusche, evtl. atemabhängiger Thoraxschmerz (Pleuritis)', 'Ältere: oft nur Verwirrtheit, Schwäche, Sturz, kaum Fieber', 'Schluckstörung (z.B. nach Schlaganfall): Aspirationspneumonie'],
    dd: ['COPD-Exazerbation', 'Kardiales Lungenödem (beidseits, Stauung)', 'Lungenarterienembolie', 'Akutes Koronarsyndrom (bei Thoraxschmerz)'],
    red: ['qSOFA ≥ 2 (AF ≥ 22/min, RRsys ≤ 100 mmHg, Bewusstseinsveränderung) → V.a. Sepsis', 'SpO₂ < 92 %, Exsikkose, Tachyarrhythmie', 'Voranmeldung „Sepsis“, Klinik mit Intensivstation'],
    faelle: ['pflegeheim'], src: 'BPR 2025 Sepsis (S. 157–158) · Prüfungstrainer Trainingsfall 6.3 · Fall „Montagmorgen im Pflegeheim“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '46 J., männlich, seit drei Tagen Fieber bis 39,4 °C mit Schüttelfrost, Husten mit rostbraunem Auswurf. Beim tiefen Einatmen sticht es rechts. Rechts basal feinblasige Rasselgeräusche, links frei. AF 26/min, HF 108/min, RR 128/78 mmHg, SpO₂ 91 %, wach und orientiert.',
        falsch: [['Lungenarterienembolie', 'Verlauf über Tage mit hohem Fieber, Schüttelfrost und Auswurf.'], ['Akutes Koronarsyndrom', 'Der Schmerz ist atemabhängig, dazu Fieber und einseitige Rasselgeräusche.'], ['Asthmaanfall', 'Kein Giemen, kein Asthma; einseitige Rasselgeräusche und Fieber.']],
        warum: ['Fieber, Schüttelfrost, eitriger Auswurf', 'Einseitige Rasselgeräusche + atemabhängiger Schmerz (Pleuritis)', 'qSOFA 1 (nur AF) – trotzdem Vitalwerte im Verlauf beobachten'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Pneumonie mit V.a. Sepsis (qSOFA 2)',
        txt: '86 J., weiblich, Pflegeheim. Seit gestern ist sie verwirrt, isst nicht und ist heute Morgen gestürzt. Temperatur 37,6 °C, AF 28/min, HF 112/min, RR 104/60 mmHg, SpO₂ 89 %, BZ 142 mg/dl. Links basal feinblasige Rasselgeräusche. Keine Halbseitenzeichen, Zunge trocken.',
        falsch: [['Schlaganfall', 'Keine Halbseitenzeichen; die Verwirrtheit passt zur Infektion.'], ['Hypoglykämie', 'BZ 142 mg/dl.'], ['Exsikkose als alleinige Ursache', 'Sie ist ausgetrocknet – aber Tachypnoe, Hypoxie und Rasselgeräusche links basal zeigen den Fokus in der Lunge.']],
        warum: ['Im Alter oft atypisch: Verwirrtheit, Sturz, Nahrungsverweigerung, kaum Fieber', 'Rasselgeräusche links basal + Hypoxie', 'qSOFA: AF ≥ 22 + Bewusstseinsveränderung = 2 → an Sepsis denken'] },
      { n: 'v3', typ: 'DD', richtig: 'Aspirationspneumonie',
        txt: '78 J., männlich, vor drei Monaten Schlaganfall, seitdem verschluckt er sich oft beim Essen und Trinken. Seit gestern Fieber 38,6 °C, Husten, Atemnot. Rechts unten feinblasige Rasselgeräusche, links frei. AF 26/min, HF 104/min, RR 132/76 mmHg, SpO₂ 90 %. Keine neuen neurologischen Ausfälle, Halsvenen nicht gestaut, keine Ödeme.',
        falsch: [['Kardiales Lungenödem', 'Einseitige Rasselgeräusche, Fieber, keine Stauungszeichen.'], ['Erneuter Schlaganfall', 'Keine neuen neurologischen Ausfälle; die Schluckstörung ist alt.'], ['Lungenarterienembolie', 'Fieber und einseitige Rasselgeräusche nach häufigem Verschlucken.']],
        warum: ['Schluckstörung nach Schlaganfall → Aspiration', 'Rechts unten: der rechte Hauptbronchus verläuft steiler', 'Fieber, Husten, einseitige Rasselgeräusche'] }
    ]
  }
);
