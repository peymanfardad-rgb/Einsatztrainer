/* Krankheitsbild: Endokarditis (Block 1 Entzündliche Herzerkrankungen).
 * Quelle: Sources/Themenbloecke/A2_Kardio_Endokarditis.pdf (Drive-Eingang „Block_XX_Endokarditis_Wissen“, 15.12.2026; Hauptteil + Teil A/B/C).
 * Ältere Fassung „Block_01_Endokarditis_Wissen“ + „…_Fragen_und_Antworten“ nicht eingepflegt (Plan 19.12.2026: neuere Block_XX-Fassung).
 * Karten: Teil A (A1–A6) → b1–b6, Teil B Fallfragen (B1–B10, Herr K.) → c1–c10, Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Sepsis S. 157–158, BPR Kardiales Lungenödem S. 143–144, BPR Schlaganfall S. 155–156,
 * SAA ASS S. 43, Furosemid S. 52, Glyceroltrinitrat S. 55, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71, CPAP).
 * Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'endokarditis', gebiet: 'kardio', name: 'Endokarditis', kurz: 'Entzündliche Herzerkrankung: Sepsis, Klappendestruktion, septische Embolien – Lyse-KI',
  src: ['Kompendium Themenbloecke: A2_Kardio_Endokarditis (Hauptteil + Fragen & Antworten)', 'SAA/BPR 2025: BPR Sepsis S. 157–158, BPR Kardiales Lungenödem S. 143–144, BPR Schlaganfall S. 155–156, SAA ASS S. 43, Furosemid S. 52, Glyceroltrinitrat S. 55, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71'],
  pdf: ['A2_Kardio_Endokarditis.pdf'],
  faelle: ['endokarditis'],
  zahlen: [['Haupterreger perakut', 'Staphylokokken (~70 %)'], ['Subakut (Endocarditis lenta)', 'α-hämolysierende Streptokokken'], ['2 Hauptkomplikationen', 'Sepsis & Embolie (Apoplex, LAE, Nieren-/Milzinfarkt)'], ['Pflicht-Anamnese', '≥ 6 Wochen: Infekte, Zahn-OP, Katheter'], ['Prognose', '70 % Überleben bei rechtzeitiger Antibiose / OP']],
  saa: [
    'Morphin: Das Kompendium nennt „starke Schmerzen / Dyspnoestress (NRS ≥ 6)“. SAA Morphin: Indikation nur **starke Schmerzen NRS ≥ 6** – Atemnot allein ist keine NotSan-Indikation.',
    'Paracetamol: Im Flussdiagramm steht „bei Schmerz/Fieber ggf. Paracetamol 1 g i.v.“. SAA Paracetamol: beim Erwachsenen nur **Schmerzen NRS ≥ 3**; Fiebersenkung nur beim Kind nach Fieberkrampf (so auch Lösung B6 des Kompendiums).',
    'Sauerstoff: Das Kompendium schreibt „keine Routinegabe bei SpO₂ ≥ 90 %“. SAA Sauerstoff / BPR Sepsis: Ziel-SpO₂ **92–96 %** (mit Hyperkapnierisiko 88–92 %) – O₂ also schon unter 92 %.',
    'Septische LAE im Flussdiagramm: „O₂ 10–15 l/min“. BPR Lungenarterienembolie: **bedarfsgerechte** O₂-Gabe nach SAA Sauerstoff; hochdosiert nur bei schwerer Atemnot / kritisch krank ohne Pulsoximetrie.',
    'Glyceroltrinitrat: Im Flussdiagramm „RR > 100“. SAA Glyceroltrinitrat: Kontraindikation ab **RRsys < 100 mmHg** (Vorsicht ≤ 120 mmHg); außerdem KI bei schweren stenosierenden Klappenfehlern – bei Endokarditis-Vitien besonders prüfen.'
  ],
  info: {
    def: [
      'Entzündung der Herzinnenhaut (**Endokard**), vor allem der **Herzklappen** (Mitral- und Aortenklappe); bei Besiedlung von Schrittmacher-/ICD-Sonden: **Sondenendokarditis**.',
      '**Infektiös** (meist bakteriell): **Staphylokokken ~70 %** → akut / perakut; **α-hämolysierende Streptokokken** → subakut (**Endocarditis lenta**).',
      '**Abakteriell:** immunologisch (rheumatisches Fieber nach Streptokokken-Infekt / Scharlach, Lupus), Malignom; kann sekundär superinfiziert werden.',
      'Auf vorgeschädigtem Endokard (Vitium, Klappenersatz, Z. n. Infarkt) entstehen **Vegetationen** → Klappenzerstörung (akute Insuffizienz → Lungenödem, kardiogener Schock), Überleitungsstörungen.',
      'Abgelöste Vegetationen → **septische Embolien** (Schlaganfall, septische LAE, Nieren-/Milzinfarkt, arterieller Verschluss) und **Sepsis**.',
      'Eintrittspforten: Zahnextraktion, Harnwege, Abszesse, **unsteril gelegte i.v.-/i.o.-Zugänge**, ZVK, i.v.-Drogenkonsum.'
    ],
    anamnese: [
      'SAMPLER **mindestens 6 Wochen** rückblickend (subakute Verläufe!).',
      'E: **Zahneingriff**, Infekte (Atemwege, Harnwege), Scharlach, Krankenhaus / Katheter in den letzten 6 Wochen.',
      'P: Klappenfehler, **künstliche Herzklappe**, Schrittmacher/ICD, Herz-OP, i.v.-Drogen, Dialyse.',
      'M: Immunsuppressiva, Antikoagulanzien (Klappenersatz), abgebrochene Antibiose; **Betablocker** maskieren die Tachykardie.',
      'Bei Infektverdacht **qSOFA** (RRsys ≤ 100, AF ≥ 22, GCS < 15; ≥ 2 Pkt.) und **NEWS2** (≥ 5 oder 3 Pkt. in einer Kategorie) – BPR Sepsis.'
    ],
    symptome: [
      'Leistungsknick, **Fieber**, Schüttelfrost, Nachtschweiß, Gewichtsverlust, Anämie – oft nach „überstandenem“ Infekt. **Fehlendes Fieber schließt nichts aus.**',
      '**Neues oder wechselndes Herzgeräusch**, Tachykardie, Dyspnoe bis Lungenödem, septischer / kardiogener Schock.',
      'Haut (unter E gezielt suchen): **Janeway-Läsionen** (schmerzlose Flecken an Hand-/Fußsohlen), **Osler-Knötchen** (schmerzhafte Knötchen an den Fingerbeeren), **Splitterblutungen** unter den Nägeln.',
      'Embolie-Zeichen: Hemiparese / Aphasie, akute Dyspnoe / Thoraxschmerz, Flanken-/Bauchschmerz, 6 P an einer Extremität.',
      '12-Kanal-EKG: subakut oft **normal**; akut unspezifische ST-/T-Veränderungen, LSB, **AV-Block** (Abszess, Myokardbeteiligung).'
    ],
    dd: [
      '**ACS:** retrosternaler Vernichtungsschmerz ohne 6-Wochen-Infektanamnese, ohne Fieber und Hautzeichen.',
      '**Peri-/Myokarditis:** atem-/lageabhängiger Schmerz, Perikardreiben, diffuse muldenförmige ST-Hebungen (Perikarditis).',
      '**Sepsis anderer Fokus:** Pneumonie (einseitiger Auskultationsbefund, Sputum), Harnwegsinfekt (Flankenklopfschmerz, Dysurie) – bei Endokarditis oft kein Lokalbefund, aber Herzgeräusch + Embolien.',
      '**Primärer Schlaganfall / LAE:** bei jungen oder fiebernden Pat. ohne Risikofaktoren mit Herzgeräusch an eine **kardioembolische Ursache** denken.'
    ],
    therapie: [
      'Kein eigener BPR: **leitsymptomorientiert** nach BPR Basismaßnahmen, Sepsis, Schock, Kardiales Lungenödem, ACS, Schmerzen. Antibiose / Klappen-OP nur in der Klinik.',
      'O₂ bedarfsgerecht: Ziel-SpO₂ **92–96 %** (BPR Sepsis), 94–96 % bei ACS, **94–98 %** nach Schlaganfall, 88–92 % mit Hyperkapnierisiko.',
      'i.v.-Zugang **streng aseptisch** (Desinfektion + Einwirkzeit).',
      'Sepsis / Schock: **VEL** 500–1.000 ml, Ziel-**MAP ≥ 65 mmHg**; bei Lungenstauung nur kleine Boli (z. B. 250 ml) mit Auskultation.',
      'Lungenödem: Oberkörper hoch (wenn RRsys ≥ 100), **CPAP** (FiO₂ 1,0, PEEP 5–10 mbar), **Glyceroltrinitrat** 0,4 mg s.l. (nur RRsys ≥ 100, nicht bei Klappenstenose), **Furosemid 20 mg** i.v.',
      'Schmerz NRS ≥ 3: Paracetamol 1 g i.v. (> 50 kg); NRS ≥ 6: Morphin 2 mg-weise, max. 10 mg. **Kein ASS als Fiebersenker** (SAA ASS nur ACS). **Kein Antibiotikum** für NotSan.',
      'Septische Hirnembolie: BPR Schlaganfall – **kein ASS, kein Heparin**, keine RR-Senkung unter 220/120 mmHg.'
    ],
    redflags: [
      'Infektiöse Endokarditis = **absolute Lyse-Kontraindikation** (Blutung aus entzündeten Klappen / mykotischen Aneurysmen) – bei Übergabe betonen!',
      '**Nitrat** bei akuter Klappenstenose oder Rechtsherzbeteiligung → Vorlastkollaps.',
      '**Unhygienische Zugänge** sind eine direkte Ursache rechtsseitiger Endokarditiden.',
      'NA-Indikation: **septischer / kardiogener Schock**, akutes Lungenödem, AV-Block II° Mobitz / III°, fokal-neurologisches Defizit, V. a. Klappendestruktion.',
      'Ältere Pat.: oft **ohne Fieber**, Leitsymptom Delir / Sturz; Schwangere ab 20. SSW Linksseitenlage.'
    ],
    transport: [
      '**Load-and-Go** bei Sepsis, Schock, Lungenödem oder Embolie (Antibiose binnen 1 h; jede Stunde Verzögerung kostet 7–8 % Überleben).',
      'Ziel: Maximal-/Schwerpunktversorgung mit **Kardiologie, Intensivstation, 24/7-TEE**, ggf. Herzchirurgie; bei Hirnembolie **Stroke Unit mit Thrombektomie**.',
      'Übergabe ISBAR mit Verdacht Endokarditis, 6-Wochen-Anamnese, Hautzeichen, qSOFA/NEWS2 und **Hinweis Lyse-KI**.'
    ]
  },
  voll: [
    { h: '1. Krankheitsbild, Erläuterungen & Pathophysiologie', t: [
      '**Definition:** Die Endokarditis ist eine Entzündung der Herzinnenhaut (Endokard), von der vorwiegend die Herzklappen (besonders Mitral- und Aortenklappe wegen hoher mechanischer Belastung) sowie das angrenzende Gewebe betroffen sind. Meist liegt eine bakterielle Infektion zugrunde; bei Besiedlung von Schrittmachersonden spricht man von einer Sondenendokarditis.',
      '**Einteilung & Ätiologie:** Man unterscheidet die infektiöse Endokarditis (meist Bakterien: Staphylokokken ca. 70 % mit häufig perakutem Verlauf, α-hämolysierende Streptokokken bei subakutem Verlauf = Endocarditis lenta, Enterokokken, gramnegative Erreger; selten Viren oder Pilze) von der abakteriellen Endokarditis (immunologisch vermittelte Entzündungsreaktion als Spätfolge des rheumatischen Fiebers nach unzureichend behandeltem Streptokokken-Infekt wie Scharlach, bei Lupus erythematodes, Sepsis oder Malignomen mit Hyperviskosität). Eintrittspforten sind entfernte Infektionsherde (Zahnfleisch/Zahnextraktion, Harnwege, Abszesse) sowie iatrogene Zugänge (unhygienisch gelegte i.v.-, i.o.-Zugänge oder ZVKs).',
      '**Tiefgehende Pathophysiologie:** Begünstigend wirkt eine Vorschädigung des Endokards (z. B. nach Infarkt, Klappenersatz, angeborenen/erworbenen Vitien). An diesen Läsionen bildet sich ein Netz aus Fibrin und Thrombozyten, das Wirbelbildungen hervorruft und eingeschwemmten Bakterien als Haftgrundlage dient. Insbesondere bei geschwächter Abwehr vermehren sich die Erreger lokal und bilden große Bakterienkolonien (Vegetationen). Kraterförmige Ulzerationen können zur Zerstörung der Herzklappe (akute Klappeninsuffizienz mit Volumenüberlastung oder narbige Klappenstenose mit Druckbelastung) und des angrenzenden Myokards führen (akute Herzinsuffizienz, Überleitungsstörungen). Durch den Blutstrom lösen sich Teile der Vegetationen ab und verursachen septische Mikro- und Makroembolien (Hirninfarkt, septische LAE, Nieren-/Milzinfarkt, peripherer Gefäßverschluss) sowie eine fulminante Sepsis.'
    ] },
    { h: '2. Anamnese & Schemata', t: [
      '**SAMPLER-Anamnese (Zeitraum mind. 6 Wochen rückblickend wegen subakuter Verläufe!):**',
      '• **S (Symptome):** Leistungsknick, Fieber, Schüttelfrost, Nachtschweiß, Gewichtsverlust, Dyspnoe, Thoraxschmerz oder plötzliche neurologische/embolische Ausfälle.',
      '• **A (Allergien):** Bekannte Medikamentenunverträglichkeiten (insbesondere gegen Analgetika oder Antibiotika für die Klinikübergabe).',
      '• **M (Medikation):** Immunsuppressiva, Antikoagulanzien (bei Klappenersatz!), kürzliche oder abgebrochene Antibiotikatherapie.',
      '• **P (Patientengeschichte):** Vorschädigung der Herzklappen, künstlicher Herzklappenersatz, Schrittmacher/ICD, Z. n. Infarkt/Herz-OP, i.v.-Drogenkonsum, Dialyse.',
      '• **L (Letzte Nahrungsaufnahme):** Nüchternheit relevant für mögliche notfallmäßige Herzklappen-OP oder TEE in der Klinik.',
      '• **E (Ereignisse):** Zahnärztliche Eingriffe (Extraktion), Infekte der oberen Atemwege/Harnwege, Scharlach oder stationäre Aufenthalte/Katheteranlagen in den letzten 6 Wochen.',
      '• **R (Risikofaktoren):** Immunsuppression, Diabetes mellitus, maligne Erkrankungen, höheres Lebensalter (> 60 J.), fehlende Asepsis bei Gefäßzugängen.',
      '**OPQRST & Relevante Schemata/Scores (SAA/BPR 2025):** OPQRST bei begleitendem Thorax-, Flanken- (Nieren-/Milzinfarkt) oder Extremitätenschmerz. Zwingende Anwendung des <c>ABCDE-Schemas (Instabilitätskriterien nach BPR Basismaßnahmen) sowie bei Infekt-/Sepsisverdacht des qSOFA-Scores (RRsyst ≤ 100 mmHg, AF ≥ 22/min, GCS < 15; je 1 Punkt; ab ≥ 2 Pkt. hohes Risiko) und des NEWS2-Scores (Trigger ab ≥ 5 Pkt. oder 3 Pkt. in einer Einzelkategorie).'
    ] },
    { h: '3. Symptome & Diagnostik', t: [
      '(Im PDF: Tabelle Bereich · Typische Befunde & Leitsymptome · Präklinische Diagnostik & Bewertung.)',
      '• **Allgemein & Infektion:** Schlechter Allgemeinzustand nach scheinbar überstandenem Infekt; plötzlich oder subakut auftretendes Fieber, Schüttelfrost, Nachtschweiß, Gewichtsverlust, Anämie. · Temperaturmessung obligat (Cave: fehlendes Fieber schließt Sepsis/Endokarditis nicht aus!); qSOFA- und NEWS2-Screening durchführen.',
      '• **Kardial & Hämodynamik:** Neu aufgetretene oder wechselnde Herzgeräusche (Klappeninsuffizienz/-stenose), Tachykardie, Dyspnoe bis Lungenödem, Bewusstseinstrübung, septischer/kardiogener Schock. · Auskultation (Herzgeräusche, pulmonale Rasselgeräusche), RR an beiden Armen, Rekap-Zeit (> 2 s), SpO₂, AF. 12-Kanal-EKG: subakut oft normal; akut unspezifische ST-/T-Veränderungen, Infarktzeichen, LSB oder AV-Block (bei Abszess/Myokardbeteiligung).',
      '• **Hautbefunde (Spezifisch!):** Janeway-Läsionen (1–4 mm große, schmerzlose erythematöse/hämorrhagische Makulae an Hand-/Fußsohlen), Osler-Knötchen/-Splits (kleine, feste, dunkle, schmerzhafte Knötchen an Akren), Splitterblutungen unter Finger-/Zehennägeln. · Gezielte Inspektion von Händen, Füßen und Nagelbetten unter E (Exposure)! Wichtiger klinischer Hinweis auf bakterielle Genese.',
      '• **Septische Embolien:** Hemiparese/Aphasie (Schlaganfall), akute Dyspnoe/Thoraxschmerz (septische LAE), Flanken-/Abdominalschmerz (Nieren-/Milzinfarkt), 6 P (arterieller Verschluss). · BE-FAST-Screening, BZ-Messung, abdominelle/Flanken-Palpation, DMS-Status aller Extremitäten.'
    ] },
    { h: '4. Differentialdiagnostik (Mimics & präklinische Abgrenzung)', t: [
      '(Im PDF: Tabelle Differenzialdiagnose · Gemeinsamkeiten mit Endokarditis · Sichere präklinische Abgrenzung.)',
      '• **Akutes Koronarsyndrom (ACS):** Thoraxschmerz, Dyspnoe, Schock, ST-/T-Veränderungen oder LSB im 12-Kanal-EKG. · Beim ACS meist akuter retrosternaler Vernichtungsschmerz ohne 6-Wochen-Infektanamnese, ohne Fieber und ohne Osler-/Janeway-Hautzeichen.',
      '• **Peri-/Myokarditis:** Fieber, Leistungsknick, vorangegangener Infekt, EKG-Veränderungen, Herzinsuffizienz. · Perikarditis: atem-/lageabhängiger Schmerz, Perikardreiben, diffuse muldenförmige ST-Hebungen. Endokarditis: Herzklappengeräusche, Hautembolien, septische Makroembolien.',
      '• **Sepsis anderen Fokus (z. B. Pneumonie, HWI):** Fieber, Schüttelfrost, Tachykardie, Hypotonie, qSOFA ≥ 2 / NEWS2 ≥ 5. · Pneumonie zeigt asymmetrischen pulmonalen Auskultationsbefund/eitriges Sputum; HWI zeigt Flankenklopfschmerz/Dysurie. Bei Endokarditis oft fehlender Lokalbefund, aber Herzgeräusch + Embolien.',
      '• **Primärer Schlaganfall / LAE:** Akute Hemiparese/Aphasie (BE-FAST+) bzw. akute Dyspnoe und Zyanose. · Bei jungem oder fieberndem Patienten ohne klassische KHK-/TVT-Risikofaktoren plus Herzgeräusch an kardioembolische Ursache (Endokarditis) denken!'
    ] },
    { h: '5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '**Grundsatz (SAA/BPR 2025):** Für die Endokarditis existiert kein isolierter BPR; die präklinische Versorgung erfolgt strikt leitsymptomorientiert nach den verbindlichen Pfaden BPR Basismaßnahmen, BPR Sepsis, BPR Schock, BPR Kardiales Lungenödem, BPR Nichttraumatischer Brustschmerz / ACS sowie BPR Schmerzen. Eine kausale Erregertherapie (mind. 4-wöchige gezielte Antibiose nach Blutkultur/Antibiogramm, ggf. Klappenersatz) ist nur innerklinisch möglich.',
      '• **Basismaßnahmen:** Oberkörperhochlagerung (30–60° bzw. Herzbett bei Lungenödem und RR ≥ 100 mmHg), Flachlagerung bei septischem/kardiogenem Schock. Körperliche Schonung, Reizabschirmung, kontinuierliches Monitoring (12-Kanal-EKG, SpO₂, NIBP, AF, Temp.).',
      '• **Sauerstofftherapie (SAA Sauerstoff):** Keine Routinegabe bei SpO₂ ≥ 90 %. Bei Sepsis/Dyspnoe bedarfsgerecht titrieren: Ziel-SpO₂ 92–96 % (BPR Sepsis) bzw. 94–96 % (BPR ACS); bei COPD strikt 88–92 %.',
      '• Invasive Maßnahmen (SAA 2025): Peripherer i.v.-Zugang unter strenger Asepsis (Hautdesinfektion + Einwirkzeit beachten, um keine weitere Keimverschleppung zu verursachen!). Bei Lungenödem frühzeitig CPAP/NIV (FiO₂ 1,0; PEEP 5–10 mbar).',
      '**Vorrangregel SAA/BPR 2025 vs. Lehrbuch (Prüfungs-Kollision!):**',
      '• **Fiebersenkung mit ASS:** Das Lehrbuch Retten nennt bei V. a. Endokarditis ASS zur Fiebersenkung nach ACS-Pfad. Nach verbindlichem SAA Acetylsalicylsäure 2025 ist ASS ausschließlich bei ACS / Myokardinfarkt (250 mg i.v.) freigegeben, nicht als Antipyretikum! Zur Schmerztherapie ab NRS ≥ 3 steht nach BPR Schmerzen Paracetamol oder Ibuprofen zur Verfügung.',
      '• **Präklinische Antibiotikagabe:** Während Notfallsanitäter Heute bei septischem Schock bereits präklinisch Antibiotika (z. B. Unacid 3 g i.v.) diskutiert und Retten auf die Klinik verweist, enthalten die SAA/BPR 2025 kein Antibiotikum für NotSan. Fokus: rascher Transport & SBAR-Voranmeldung innerhalb der Golden Hour!',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation im Kontext · Absolute Kontraindikationen (NotSan) · Dosierung & Applikation · Wichtigste UAW.)',
      '• **Vollelektrolytlösung (VEL):** Septischer Schock / Hypotonie (BPR Sepsis / Schock) · KI: Hypervolämie, kardiale Dekompensation mit Lungenödem, Anurie. · 500–1.000 ml i.v. (Ziel-MAP ≥ 65 mmHg); bei kardialer Stauung nur vorsichtiger Testbolus. · UAW: Lungenödem bei Überwässerung, Dilution.',
      '• **Paracetamol:** Schmerzen (NRS ≥ 3) ohne ACS-Verdacht (BPR Schmerzen) · KI: Überempfindlichkeit, schwere Leberfunktionsstörung, G6PD-Mangel. · > 50 kg: 1.000 mg i.v. als Kurzinfusion über 15 min (einmalig, keine Rep.). · UAW: Hypotonie, Leberwerterhöhung, Allergie.',
      '• **Morphin:** Starke Schmerzen / Dyspnoestress (NRS ≥ 6) [SAA: Indikation nur Schmerzen NRS ≥ 6] · KI: Überempfindlichkeit, Sopor/Koma, Atemdepression, Kinder < 21 kgKG (~6 J.). · 2 mg langsam i.v. alle 3–4 min titriert; Maximaldosis 10 mg. · UAW: Atemdepression, Hypotonie, Bradykardie, Übelkeit.',
      '• **Glyceroltrinitrat (bei Lungenödem):** Kardiales Lungenödem durch akute Klappeninsuffizienz · KI: Schock, RR_syst < 100 mmHg, PDE-5-Hemmer, stenosierende Klappenfehler (Aortenstenose!), HOCM. · 0,4 mg (1 Hub) s.l. nach i.v.-Zugang; Rep. nach 5 min (Vorsicht bei Endokarditis-Vitien!). · UAW: Massiver RR-Abfall, Kollaps, Reflextachykardie.',
      '• **Furosemid (bei Lungenödem):** Kardiales Lungenödem (BPR Lungenödem) · KI: Hypovolämie, Dehydratation, Anurie, Leberkoma, schwere Hypokaliämie/-natriämie, < 12 J. · 20 mg langsam i.v.; einmalige Repetition nach 15 min möglich. · UAW: Hypotonie, Elektrolytverlust, Ototoxizität.',
      '**Re-Evaluation & Verlaufsbeobachtung:** Engmaschige Kontrolle von NIBP, HF, SpO₂, AF, Rekap-Zeit und Vigilanz (GCS) alle 5 Minuten sowie nach jeder Medikamenten-/Volumengabe. Bei Volumengabe unter Endokarditis-Verdacht zwingend Auskultation der Lunge (frühes Erkennen einer akuten Klappeninsuffizienz-Dekompensation!). Erfolgskriterien: MAP ≥ 65 mmHg, SpO₂ im Zielkorridor, Abnahme der Dyspnoe/NRS ≤ 3, keine neuen neurologischen Defizite.'
    ] },
    { h: '6. Behandlungsablauf als Flussdiagramm (SAA/BPR 2025)', t: [
      '(Im PDF: Flussdiagramm; Blau = Start/Prozess/Ziel, Orange = Entscheidung, Grün = SAA/BPR-Therapie, Rot = Red Flag / KI.) Die Schritte:',
      '• **START:** V. a. Endokarditis / unklares Fieber & AZ-Reduktion → <c>ABCDE & BPR Basismaßnahmen: Monitoring (RR bds., SpO₂, AF, Temp., 12-Kanal-EKG), SAMPLER (6 Wo.).',
      '• **qSOFA ≥ 2 / NEWS2 ≥ 5 oder septischer Schock?** JA → Anschluss-BPR Sepsis / Schock: Ziel-SpO₂ 92–96 %, i.v.-Zugang, SAA VEL (Ziel-MAP ≥ 65 mmHg), NA-Ruf, SBAR-Voranmeldung.',
      '• NEIN → **Akute Herzinsuffizienz, Lungenödem oder ACS-Bild?** JA → Anschluss-BPR Lungenödem / ACS: Herzbett, CPAP (PEEP 5–10 mbar), GTN 0,4 mg s.l. (RR > 100) [SAA: KI erst RRsys < 100 mmHg], Furosemid 20 mg i.v. Warnung: Keine Lyse bei infektiöser Endokarditis!',
      '• NEIN → **Septische Embolie? (BE-FAST+, 6 P, LAE-Zeichen)** JA → Anschluss-BPR Embolie-Pfad: Stroke: BPR Schlaganfall (KEIN ASS/Heparin!); Art. Verschluss: Tieflagerung, SAA Heparin 5.000 I.E.; LAE: O₂ 10–15 l/min [SAA/BPR LAE: bedarfsgerecht], Wells ≥ 5 & sPESI ≥ 1 prüfen.',
      '• NEIN → **Symptomatische Therapie (SAA/BPR 2025):** Schonende Lagerung, bedarfsgerechte O₂-Gabe, steriler i.v.-Zugang, bei Schmerz/Fieber ggf. Paracetamol 1 g i.v. (BPR Schmerzen) [SAA: beim Erwachsenen nur bei Schmerzen NRS ≥ 3]; engmaschige Re-Evaluation.',
      '• **RED FLAG / NA-INDIKATION:** Schock, Lungenödem, fokal-neurolog. Defizit, AV-Block II°/III° oder V. a. Klappendestruktion → sofort NA!',
      '• **ZIEL:** Zügiger Transport (Kardiologie / Intensiv / Stroke Unit) & ISBAR-Übergabe.'
    ] },
    { h: '7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Geriatrische & multimorbide Patienten:** Häufig atypische Präsentation ohne klassisches Fieber (Immunseneszenz); Leitsymptom oft akutes Delir, Verwirrtheit, Sturz oder unspezifische Verschlechterung des Allgemeinzustands. Betablocker in der Dauermedikation maskieren eine kompensatorische Tachykardie!',
      '• **Kinder & Jugendliche:** Besonderes Risiko bei angeborenen Herzfehlern (S. 650 Retten) oder nach unbehandelten Streptokokken-Infekten (rheumatisches Fieber). Beurteilung mittels Pädiatrischem Beurteilungsdreieck (PBD); niederschwellige NA-Nachforderung.',
      '• **Schwangere:** Ab der 20. SSW Gefahr des Vena-cava-Kompressionssyndroms → konsequente Linksseitenlage (15–30°). Strenge Nutzen-Risiko-Abwägung bzw. absolute KI vieler Medikamente beachten.',
      '• NA-Nachforderung & § 2a NotSanG: Zwingende NA-Indikation bei septischem/kardiogenem Schock, akutem Lungenödem, höhergradigem AV-Block (II° Mobitz / III°), akutem neurologischem Defizit (Embolie) oder V. a. akute Klappendestruktion. Eigenverantwortlich nach § 2a NotSanG / SAA/BPR 2025 bis NA-Eintreffen: <c>ABCDE, 12-Kanal-EKG, O₂-Titration, steriler i.v.-Zugang, VEL bei Sepsis/Schock bzw. CPAP/GTN/Furosemid bei Lungenödem.',
      '**RED FLAGS & TYPISCHE PRÜFUNGSFEHLER (TÖDLICHE FALLSTRICKE!):**',
      '1. Absolute Lyse-Kontraindikation: Eine infektiöse Endokarditis ist eine absolute Kontraindikation für eine Fibrinolyse (Gefahr tödlicher zerebraler/systemischer Blutungen aus mykotischen Aneurysmen und entzündeten Klappen)!',
      '2. Keine unkritische Vorlastsenkung: Bei akuter Klappenstenose oder Rechtsherzbeteiligung führt Glyceroltrinitrat zum Vorlastkollaps!',
      '3. Iatrogene Infektion: Unhygienisches Arbeiten bei i.v.-Zugängen im Rettungsdienst ist eine direkte Ursache für rechtsseitige Endokarditiden!'
    ] },
    { h: '8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Einsatztaktik & Zielklinik:** Bei Sepsis, Schock, Lungenödem oder Embolie gilt Load-and-Go mit rascher Stabilisierung der Vitalfunktionen vor Ort (bei Sepsis sinkt das Überleben pro Stunde Verzögerung der Antibiose um 7–8 %!). Zielklinik ist ein Krankenhaus der Maximalversorgung /Schwerpunktversorgung mit Kardiologie, Intensivstation, 24/7-Echokardiografie (TEE) und ggf. Herzchirurgie (bei zerebraler Embolie primär Stroke Unit).',
      '**Muster-Übergabe (ISBAR):**',
      '**I:** NotSan [Name], RTW 1/83-1, wir übergeben Herrn M., 54 Jahre.',
      '**S:** Dringender Verdacht auf akute infektiöse Endokarditis mit beginnender Sepsis (qSOFA 2 Pkt., NEWS2 7 Pkt.).',
      '**B:** Vor 4 Wochen Zahnextraktion; Z. n. biologischem Aortenklappenersatz. Seit 3 Tagen Fieber, Schüttelfrost und akute Dyspnoe. Keine Antikoagulation.',
      '**A:** RR 92/55 mmHg, HF 118/min, AF 24/min, Temp. 39,2 °C, SpO₂ 91 % unter 4 l O₂, GCS 14. Neues Systolikum auskultierbar, Janeway-Läsionen an den Handflächen.',
      '**R:** Steriler i.v.-Zugang gelegt, 500 ml VEL gestartet. Wir empfehlen direkte Schockraum-/ITS-Übernahme zur Blutkulturabnahme, TEE und kalkulierten Antibiose.'
    ] },
    { h: '9. Verwendete Quellen', t: [
      '• SAA/BPR 2025 (6-Länder-Arbeitsgruppe der ÄLRD, Stand: 30.04.2025): BPR Basismaßnahmen & <c>ABCDE (S. 73–76); BPR Nichttraumatischer Brustschmerz (S. 102–103); BPR Schmerzen (S. 104–105); BPR Schock (S. 106–107); BPR ACS (S. 116–117); BPR Kardiales Lungenödem (S. 143–144); BPR Sepsis (S. 157–158); SAA i.v.-Zugang (S. 21); SAA Acetylsalicylsäure (S. 43); SAA Furosemid (S. 52); SAA Glyceroltrinitrat (S. 55); SAA Morphin (S. 62); SAA Paracetamol (S. 65); SAA Sauerstoff (S. 68); SAA VEL (S. 71).',
      '• Notfallmedizinische Schemata & Scores – Gesamtübersicht (SAA/BPR 2025): qSOFA-Score (S. 6–7), NEWS2-Score (S. 4–5), BE-FAST & Kollisionsregeln (S. 2, 10–11).',
      '• Notfallsanitäter – Retten (Kap. 6, Thieme): Kap. 24.12 Endokarditis (S. 651–653), Kap. 24.6 Herzinsuffizienz (S. 607–612), Kap. 36 Geriatrische Notfälle (Tab. 36.3).',
      '• Notfallsanitäter Heute (Kap. G, Elsevier): Kap. 27.2.2 Entzündliche Herzerkrankungen – Endokarditis (S. 647–648), Tab. 27.6 Lyse-Kontraindikationen (S. 661).',
      '• **Prüfungswissen Notfallsanitäter (Elsevier):** Kap. 3.1.9 Embolien kardialer Genese, Kap. 3.1.13 Schockformen.'
    ] }
  ],
  faelle_kurz: {
    c1: 'Herr K., 66 J., seit 3 Wochen abgeschlagen, Nachtschweiß; bekannte **Mitralinsuffizienz**, vor 4 Wochen **Zahnextraktion** ohne Antibiose. Seit 2 h Ruhedyspnoe. AF 26, SpO₂ 86 % (Raumluft), feuchte RG basal, **neues Systolikum**, RR 94/58, HF 118, Rekap 3,5 s, GCS 14, 38,9 °C. Flecken an Hand-/Fußsohlen, schmerzhafte Knötchen an den Fingerbeeren. **Nach 8 min:** Mundwinkel rechts hängt, Armschwäche rechts, Aphasie; RR 145/85.'
  },
  karten: [
    { n: 'b1', typ: 'Theorie', q: 'Wie entsteht eine infektiöse Endokarditis, wie grenzt du sie von der abakteriellen Form ab, und welche zwei Erregergruppen mit welchem Verlauf sind die wichtigsten?',
      a: ['Vorgeschädigtes Endokard → Fibrin-/Thrombozytennetz → Erreger siedeln sich an → **Vegetationen**.',
        'Folgen: **Klappenzerstörung** (akute Insuffizienz → Lungenödem, Schock), **septische Embolien**, Sepsis.',
        '**Abakteriell:** immunologisch (rheumatisches Fieber, Lupus) oder Malignom – ohne direkte Erregerbesiedlung, kann superinfiziert werden.',
        '**Staphylokokken (~70 %):** akut / perakut. **α-häm. Streptokokken:** subakut (Endocarditis lenta), oft nur milde Zeichen.'],
      lang: [
        '**Infektiöse Endokarditis:** Begünstigend wirkt eine Vorschädigung des Endokards (z. B. nach Infarkt, Klappenersatz oder chronischem Vitium). An diesen Läsionen lagern sich Fibrin und Thrombozyten an; eingeschwemmte Erreger besiedeln das Netz und bilden bakterielle Kolonien (Vegetationen). Durch ulzerative Prozesse können die betroffenen Herzklappen (vorrangig Mitral- und Aortenklappe) zerstört werden, was zu akuten Klappeninsuffizienzen mit hämodynamischer Dekompensation (Lungenödem, kardiogener Schock) führt. Zudem können sich Vegetationsteile durch den Blutstrom ablösen und septische Embolien (z. B. Schlaganfall, Nieren-, Milz- oder Lungeninfarkt) sowie eine fulminante Sepsis auslösen.',
        '**Abgrenzung abakterielle Endokarditis:** Sie entsteht ohne direkte Erregerbesiedlung meist immunologisch durch Immunkomplexablagerungen (z. B. Spätfolge des rheumatischen Fiebers nach Streptokokkeninfekt oder Lupus erythematodes) oder Hyperkoagulabilität bei Malignomen; sekundär kann sie bakteriell superinfiziert werden.',
        '**Erregergruppen:** (1) Staphylokokken (~70 %): häufig akuter bis perakuter (fulminanter) Verlauf. (2) Streptokokken (v. a. alpha-hämolysierende): häufig subakuter, schleichender Verlauf (Endocarditis lenta).',
        '**Prüfer-Fallstrick:** Nicht jede Endokarditis verläuft hochfieberhaft – die subakute Endocarditis lenta zeigt oft nur milde, schleichende Symptome (Gewichtsverlust, Anämie).'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Endokarditis mit Fieber: Nenne die qSOFA-Kriterien des BPR Sepsis mit Grenzwerten und die 3-Punkte-Regel des NEWS2.',
      a: ['qSOFA je 1 Pkt.: **RRsys ≤ 100 mmHg**, **AF ≥ 22/min**, **GCS < 15** (schon GCS 14!) – positiv ab **≥ 2** bei Infektverdacht.',
        'NEWS2: **3 Punkte in einer Kategorie** lösen unabhängig von der Summe den BPR Sepsis aus (Trigger sonst ≥ 5).',
        'qSOFA < 2 schließt eine Sepsis **nicht** aus → NEWS2 parallel.'],
      lang: [
        '**qSOFA-Parameter (je 1 Punkt, positiv ab ≥ 2 Punkten bei Infektionsverdacht):**',
        '• Systolischer Blutdruck ≤ 100 mmHg (Flowchart-Vorderseite: < 100 mmHg)',
        '• Atemfrequenz ≥ 22/min (Flowchart-Vorderseite: > 22/min)',
        '• **Akute Vigilanzminderung:** GCS < 15 (bereits ab GCS 14! Kollisionsregel: Ältere Lehrbücher nennen teils erst GCS ≤ 13 – verbindlich nach SAA/BPR 2025 ist strikt GCS < 15).',
        '**NEWS2-Sonderregel:** Erreicht eine einzelne Kategorie des NEWS2 den Maximalausschlag von 3 Punkten (z. B. Temp. ≤ 35,0 °C, HF ≥ 131/min, AF ≥ 25/min oder akute Bewusstseinsveränderung ACVPU), besteht unabhängig vom Gesamtsummenwert mindestens ein moderates Sepsis-Risiko (Trigger BPR Sepsis).',
        '**Kollisionsregel HF:** 91–110/min = 1 Punkt nach SAA/BPR 2025.',
        '**Weichenstellung Dehydratation:** Vor Einleitung des BPR Sepsis prüft der Algorithmus explizit: „Dehydratation als Ursache unwahrscheinlich?“ Spricht die Gesamtkonstellation für eine reine Exsikkose ohne Infektfokus, erfolgt der Wechsel in den BPR Dehydratation.',
        '**Prüfer-Fallstrick:** Ein qSOFA < 2 schließt eine Sepsis wegen geringer Sensitivität niemals aus! Deshalb fordert der BPR Sepsis das parallele NEWS2-Screening.'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Warum wird eine Endokarditis im Rettungsdienst oft verkannt? Nenne 4 kardiopulmonale Differenzialdiagnosen und was das EKG zeigt.',
      a: ['Sehr variable Symptome, Erregernachweis (Blutkultur, TEE) präklinisch unmöglich; oft stehen **Komplikationen** (Lungenödem, Schlaganfall) im Vordergrund.',
        'DD: **ACS**, **Pneumonie**, **LAE**, **Perimyokarditis** (weitere: Pleuraerguss, akutes Abdomen, andere Schockformen).',
        'EKG subakut meist **normal**; akut unspezifische ST-/T-Veränderungen, selten **AV-Block**, **LSB** oder Infarktzeichen.',
        'Normales EKG schließt eine Endokarditis **nicht** aus.'],
      lang: [
        '**Verkennung im Rettungsdienst:** Die Symptomatik ist extrem variabel; ein Erregernachweis (Blutkultur, TEE) ist präklinisch unmöglich. Oft stehen unspezifischer schlechter Allgemeinzustand nach einem Infekt oder sekundäre Komplikationen (Lungenödem, Schlaganfall) im Vordergrund.',
        '**4 relevante Differentialdiagnosen:** (1) Akutes Koronarsyndrom (ACS / Myokardinfarkt), (2) Pneumonie, (3)',
        'Lungenarterienembolie (LAE), (4) Perimyokarditis (weitere: Pleuraerguss, akutes Abdomen, andere Schockformen).',
        '**12-Kanal-EKG-Befunde:** Im subakuten Verlauf ist das 12-Kanal-EKG meist unauffällig/normal. Bei akuten und perakuten Verläufen können unspezifische ST-Strecken- und T-Wellen-Veränderungen (T-Negativierung), seltener ein AV-Block, ein Linksschenkelblock (LSB) oder Infarktzeichen auftreten.',
        '**Prüfer-Fallstrick:** Ein unauffälliges 12-Kanal-EKG schließt eine Endokarditis (insbesondere die subakute Verlaufsform) keinesfalls aus.'
      ] },
    { n: 'b4', typ: 'Warum-Frage', q: 'Begründe, warum eine infektiöse Endokarditis eine absolute Lyse-Kontraindikation ist, und ordne nach SAA ASS als Fiebersenker, Antibiotika und Nitro bei Klappeninsuffizienz vs. -stenose ein.',
      a: ['**Lyse:** lebensbedrohliche Blutungen aus ulzerierten Klappen und septischen (zerebralen) Mikroaneurysmen.',
        '**ASS** nur bei ACS (250 mg i.v. / 200 mg p.o.) – **nicht** als Antipyretikum.',
        '**Kein Antibiotikum** im SAA/BPR für NotSan → schneller Transport, Antibiose in der Klinik binnen 1 h.',
        '**Nitro:** akute Insuffizienz mit Lungenödem und RRsys ≥ 100 → Vorlastsenkung hilft; **schwere stenosierende Klappenfehler = KI** (Abfall von Vorlast und HZV).'],
      lang: [
        '**Absolute Lyse-Kontraindikation:** Gemäß Leitlinien (ESC/DGK) ist eine infektiöse Endokarditis eine absolute Kontraindikation für jede Fibrinolyse, da an den ulzerierten Klappenläsionen und septischen Mikroaneurysmen (insbesondere zerebral) lebensbedrohliche Blutungen drohen.',
        '**Kollisionsregeln SAA/BPR 2025:** (1) ASS als Antipyretikum: Ältere Lehrbücher nennen ASS zur Fiebersenkung; nach SAA ASS 2025 ist ASS ausschließlich für das ACS (250 mg i.v. / 200 mg p.o.) freigegeben, nicht als Antipyretikum. (2) Präklinische Antibiose: Lehrbücher erwähnen teils präklinische Antibiotika (z. B. Unacid); laut BPR Sepsis 2025 gibt es in Deutschland derzeit keine Empfehlung zur Vorhaltung auf Rettungsmitteln – entscheidend ist der rasche Transport zur Blutkulturabnahme und Antibiose binnen 1 Stunde.',
        '**Glyceroltrinitrat bei Klappenvitien:** Bei akuter Klappeninsuffizienz mit Lungenödem (und RRsyst ≥ 100 mmHg) senkt Nitro die Vorlast und entlastet den Lungenkreislauf. Bei schweren stenosierenden Herzklappenfehlern (z. B. Aorten-/Mitralstenose) ist Glyceroltrinitrat nach SAA 2025 absolut kontraindiziert (kritischer Abfall von Vorlast und Herzzeitvolumen).',
        '**Prüfer-Fallstrick:** Bei septischer Hirnembolie (Schlaganfall-Symptomatik) ist auch im Rahmen der prähospitalen Schlaganfallversorgung die Information über eine mögliche Endokarditis entscheidend, um eine Lyse in der Klinik zu verhindern.'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'Welche iatrogene Gefahr birgt der venöse Zugang, was ist eine Sondenendokarditis, und worauf achtest du bei alten oder immunsupprimierten Patienten?',
      a: ['Unhygienische Punktion schleppt Keime in die Vene → direkt ins **rechte Herz** → rechtsseitige Endokarditis.',
        '**Sondenendokarditis:** Erreger / Vegetationen auf Schrittmacher- oder ICD-Sonden.',
        'Alte / Immunsupprimierte: oft **ohne Fieber**, Delir oder Sturz als Leitsymptom; **Betablocker** maskieren die Tachykardie.',
        'Herz-/Niereninsuffizienz → wenig Spielraum für Volumen.'],
      lang: [
        '**Iatrogene Gefährdung:** Unhygienisches Arbeiten bei der Anlage eines peripheren i.v.-Zugangs (oder ZVK/i.o.-Zugangs) kann Bakterien in die venöse Strombahn einschleppen. Diese gelangen mit dem Blutstrom direkt in das rechte Herz und begünstigen eine rechtsseitige Endokarditis.',
        '**Sondenendokarditis:** Besiedlung von in das Herz eingebrachtem Fremdmaterial (z. B. Herzschrittmacher- oder ICD-Sonden) mit Erregern/Vegetationen.',
        '**Geriatrie & Immunsuppression:** Ältere oder immunsupprimierte Patienten entwickeln häufig atypische, fieberfreie Verläufe (fehlendes Fieber schließt eine Sepsis nicht aus!). Eine Vormedikation mit Betablockern kann die kompensatorische Tachykardie maskieren; Multimorbidität und vorbestehende Herz-/Niereninsuffizienz verengen das therapeutische Fenster für die Volumengabe.',
        '**Prüfer-Fallstrick:** Fieberfreiheit bei einem geriatrischen Patienten mit neu aufgetretener Verwirrtheit (GCS < 15) und Tachypnoe darf niemals zum Ausschluss einer Sepsis/Endokarditis führen.'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Nenne die 4 Voraussetzungen nach § 2a NotSanG und grenze bei Endokarditis eigenverantwortliche Maßnahmen von zwingender NA-Nachforderung ab.',
      a: ['§ 2a: in der Ausbildung **erlernt**, **sicher beherrscht**, **erforderlich** gegen Lebensgefahr / wesentliche Folgeschäden, **kein Notarzt** rechtzeitig verfügbar.',
        'Eigenverantwortlich: Basismaßnahmen, 12-Kanal-EKG, O₂, i.v.-Zugang, VEL bei Sepsis, CPAP / Nitro / Furosemid bei Lungenödem (nach KI-Prüfung).',
        'Zwingend NA: **septischer / kardiogener Schock** (Katecholamine), Lungenödem mit Erschöpfung, höhergradiger AV-Block, **fokal-neurologisches Defizit**.',
        'Fehlt eine Voraussetzung → Übernahmeverschulden.'],
      lang: [
        '**4 kumulative Voraussetzungen nach § 2a NotSanG:** (1) Maßnahme in der Ausbildung erlernt, (2) sicher beherrscht, (3) erforderlich zur Abwendung von Lebensgefahr oder wesentlicher Folgeschäden, (4) kein Notarzt rechtzeitig vor Ort verfügbar.',
        '**Abgrenzung:** Eigenverantwortlich (NotSan): Basismaßnahmen, 12-Kanal-EKG, O₂-Gabe, i.v.-Zugang, angepasste VEL-Gabe bei Sepsis, CPAP/Glyceroltrinitrat/Furosemid bei stabilem/hypertonem Lungenödem (nach Ausschluss der KI).',
        '**Zwingende NA-Nachforderung:** Septischer oder kardiogener Schock (Bedarf an Katecholaminen/Noradrenalin), akutes Lungenödem mit respiratorischer Erschöpfung (Intubations-/RSI-Bereitschaft), höhergradige AV-Blockierungen/Arrhythmien oder akutes fokal-neurologisches Defizit (septische Hirnembolie).',
        '**Prüfer-Fallstrick:** Fehlt eine der 4 Voraussetzungen (z. B. fehlende Beherrschung), liegt ein Übernahmeverschulden vor.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Bewerte die Erstbefunde von Herrn K. nach <c>ABCDE – welche Probleme sind akut lebensbedrohlich?',
      a: ['**B:** AF 26, SpO₂ 86 %, feuchte RG beidseits (beginnendes Lungenödem).',
        '**C:** RR 94/58, HF 118, Rekap 3,5 s, Marmorierung, **neues Systolikum**.',
        '**D:** GCS 14 (desorientiert), BZ normal.',
        '**E:** Fieber 38,9 °C, Hautläsionen an Händen und Füßen.'],
      lang: [
        '**<c>:** Keine kritische äußere Blutung. A: Atemweg frei, Patient spricht noch in kurzen Sätzen. B (kritisch): Tachypnoe (AF 26/min), schwere Hypoxämie (SpO₂ 86 % RL), feuchte Rasselgeräusche beidseits (beginnendes kardiales Lungenödem). C (kritisch): Arterielle Hypotonie (RR 94/58 mmHg, MAP ~70 mmHg), Tachykardie (HF 118/min), verlängerte Rekap-Zeit (3,5 s), Kniemarmorierung (Mikrozirkulationsstörung), neu aufgetretenes Systolikum. D (kritisch): Akute Vigilanzminderung (GCS 14, zeitlich desorientiert), BZ 118 mg/dl unauffällig. E: Fieber (38,9 °C), charakteristische Hautläsionen an Händen und Füßen.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche Hinweise lenken bei Herrn K. auf eine Endokarditis, und wie heißen die Hautbefunde an Handflächen/Fußsohlen und Fingerbeeren?',
      a: ['Vorgeschädigte Klappe (**Mitralinsuffizienz**), **Zahnextraktion vor 4 Wochen** ohne Antibiose (im 6-Wochen-Fenster).',
        '3 Wochen Abgeschlagenheit und Nachtschweiß, **neues lautes Systolikum**.',
        'Schmerzlose Flecken an Hand-/Fußsohlen = **Janeway-Läsionen**.',
        'Schmerzhafte dunkle Knötchen an den Fingerbeeren = **Osler-Knötchen**.'],
      lang: [
        '**Anamnese:** (1) Vorschädigung durch bekannte Mitralklappeninsuffizienz (Prädilektionsstelle), (2) komplizierte Zahnextraktion vor 4 Wochen ohne Antibiotikaschutz (typische Eintrittspforte innerhalb des 6-Wochen-Anamneseintervalls!), (3) 3 Wochen Abgeschlagenheit und Nachtschweiß, (4) neu aufgetretenes lautes Systolikum (Verdacht auf akute Klappendestruktion/Mitralinsuffizienz).',
        '**Hautbefunde:** Die schmerzlosen erythematös-hämorrhagischen Flecken an Handflächen und Fußsohlen sind Janeway-Läsionen. Die schmerzhaften, dunklen Knötchen an den Fingerbeeren sind Osler-Knötchen (Osler-Splits).'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Berechne qSOFA und NEWS2 für Herrn K. (Raumluft) – welche Konsequenz hat das?',
      a: ['qSOFA: AF 26 + RRsys 94 + GCS 14 = **3 Punkte**.',
        'NEWS2: AF 3 + SpO₂ 3 + Temp 1 + RR 2 + HF 2 + Bewusstsein 3 = **14 Punkte** (≥ 7 = hohes Risiko, dreimal 3 Punkte).',
        'Infektverdacht, Dehydratation unwahrscheinlich → **BPR Sepsis**.'],
      lang: [
        'qSOFA-Score: AF 26/min (≥ 22/min → 1 Pkt.) + RRsyst 94 mmHg (≤ 100 mmHg → 1 Pkt.) + GCS 14 (< 15 → 1 Pkt.) = 3 Punkte (positiv ab ≥ 2 Pkt.).',
        '**NEWS2-Score (unter Raumluft):**',
        '• AF 26/min (≥ 25): 3 Pkt. | SpO₂ 86 % (≤ 91 %): 3 Pkt. | Raumluft: 0 Pkt.',
        '• Temp. 38,9 °C (38,1–39,0): 1 Pkt. | RRsyst 94 mmHg (91–100): 2 Pkt. | HF 118/min (111–130): 2 Pkt. | Bewusstsein (GCS 14 / C): 3 Pkt.',
        '• **Gesamtsumme:** 14 Punkte (≥ 7 Punkte = hohes Risiko; zudem dreifacher 3-Punkte-Einzelausschlag).',
        '**Konsequenz:** Bei Infektionsverdacht und unwahrscheinlicher reiner Dehydratation wird sofort der BPR Sepsis getriggert.'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Wie lautet deine Arbeitsdiagnose für Herrn K., und wie grenzt du Pneumonie und ACS ab?',
      a: ['V. a. **akute bakterielle Endokarditis** mit **Sepsis** und beginnender **Linksherzdekompensation**.',
        'Gegen Pneumonie: **neues Systolikum**, Zahn-OP-Anamnese, Osler/Janeway.',
        'Gegen ACS: kein Vernichtungsschmerz, keine STEMI-Kriterien; ST-Senkungen V4–V6 durch Tachykardie / Hypoxie erklärbar.'],
      lang: [
        '**Arbeitsdiagnose:** Verdacht auf akute bakterielle Endokarditis (nach Zahnextraktion bei vorgeschädigter Mitralklappe) mit Sepsis (qSOFA 3, NEWS2 14) und beginnender akuter Linksherzdekompensation /Lungenstauung.',
        '**Abgrenzung Pneumonie:** Zwar liegen Fieber, Dyspnoe und Rasselgeräusche vor, jedoch sprechen das neue Herzgeräusch (Systolikum), die Zahn-OP-Anamnese sowie Osler-Knötchen/Janeway-Läsionen eindeutig für eine Endokarditis.',
        '**Abgrenzung ACS:** Kein typischer retrosternaler Vernichtungsschmerz, keine STEMI-Kriterien im 12-Kanal-EKG; unspezifische ST-Senkungen in V4–V6 sind durch Tachykardie, Hypoxie und Myokardbeteiligung erklärbar.'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Wie lagerst du Herrn K. und welche Sauerstofftherapie mit welchem Ziel wählst du?',
      a: ['**Moderat ca. 30°** Oberkörper hoch – keine steile Herzbettlagerung mit hängenden Beinen bei RR 94/58.',
        'O₂ bedarfsgerecht (Maske / Nasenbrille), Ziel-SpO₂ **92–96 %** (BPR Sepsis).'],
      lang: [
        '**Lagerung:** Moderate Oberkörperhochlagerung (ca. 30°) zur Atemerleichterung und Entlastung des Lungenkreislaufs. Wichtig: Keine steile Herzbettlagerung mit tief hängenden Beinen erzwingen, da bei RR 94/58 mmHg sonst ein kritischer Blutdruckabfall droht; ggf. Kompromisslagerung nach Kreislaufreaktion.',
        '**Sauerstofftherapie:** Bedarfsgerechte O₂-Gabe (initial z. B. über Maske oder Nasenbrille je nach Sättigungsanstieg) mit dem verbindlichen Ziel-SpO₂ 92–96 % nach BPR Sepsis.'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'Prüfe für Herrn K. vor dem Twist: Glyceroltrinitrat, Furosemid, Paracetamol, VEL.',
      a: ['**Nitro: kontraindiziert** (RRsys 94 < 100 mmHg).',
        '**Furosemid: zurückhalten** (Hypotonie, septisches Kapillarleck).',
        '**Paracetamol: nicht indiziert** – keine Schmerzen, Fiebersenkung beim Erwachsenen ist keine SAA-Indikation.',
        '**VEL: vorsichtig titriert** (z. B. 250-ml-Boli, Ziel-MAP ≥ 65) mit Auskultation der Lunge.'],
      lang: ['Eine strukturierte Prüfung der vier Wirkstoffe anhand der SAA/BPR 2025 ergibt folgendes Bild:',
        '• **Glyceroltrinitrat – KONTRAINDIZIERT:** RRsyst 94 mmHg (< 100 mmHg = absolute KI laut SAA!). Gefahr des Kreislaufkollapses.',
        '• **Furosemid – ZURÜCKHALTEN / KI:** Hypotonie (Nutzen-Risiko) und relative Hypovolämie durch septisches Kapillarleck; verstärkt RR-Abfall.',
        '• **Paracetamol – NICHT INDIZIERT:** SAA Paracetamol gilt für Schmerzen (NRS ≥ 3) oder Fieberkrampf beim Kind – nicht zur reinen Fiebersenkung beim Erwachsenen.',
        '• **VEL (balanciert) – VORSICHTIG TITRIERT:** BPR Sepsis: Ziel-MAP ≥ 65 mmHg; wegen feuchter Rasselgeräusche (Lungenstauung) nur kleine Boli (z. B. 250 ml) unter Auskultationskontrolle!'] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Nach 8 Minuten: Hemiparese rechts und Aphasie. Wie erklärst du das, was tust du, und was ist jetzt streng verboten?',
      a: ['**Septische Hirnembolie:** Vegetation von der Mitralklappe in den großen Kreislauf.',
        '**BE-FAST**, Uhrzeit Symptombeginn, O₂-Ziel **94–98 %**, 30° Oberkörper hoch, Zugang am **nicht gelähmten** Arm.',
        'Verboten: **ASS und Heparin**, **Urapidil** (RR 145/85 weit unter 220/120), **Lyse** in der Klinik (Endokarditis = absolute KI) – bei Übergabe betonen.'],
      lang: [
        '**Pathophysiologie:** Ablösung eines Vegetationsteils von der infizierten Mitralklappe in den großen Kreislauf mit septischer Hirnembolie (ischämischer Schlaganfall im linken Stromgebiet).',
        '**Schema & Maßnahmen:** Sofortige Anwendung des BE-FAST-Schemas, Dokumentation der genauen Uhrzeit (Last seen normal / Symptombeginn), Anpassung der O₂-Therapie auf Ziel-SpO₂ 94–98 % (BPR Schlaganfall), 30°-Oberkörperhochlagerung, i.v.-Zugang am nicht gelähmten linken Arm.',
        '**Streng verboten:** (1) ASS und Heparin (Gefahr der intrazerebralen Einblutung!), (2) Blutdrucksenkung mit Urapidil (RR 145/85 mmHg liegt weit unter 220/120 mmHg – Erfordernishochdruck für Penumbra!), (3) Fibrinolyse in der Klinik (infektiöse Endokarditis = absolute Lyse-KI!).',
        '**Prüfer-Fallstrick:** Bei neu aufgetretenem Schlaganfall unter Endokarditis-Verdacht muss die Verdachtsdiagnose Endokarditis bei Übergabe zwingend hervorgehoben werden (Lyse-Verbot, ggf. mechanische Thrombektomie).'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Was kontrollierst du bei Herrn K. bis zur Übergabe, und wie oft?',
      a: ['Alle **2–5 min**: EKG (Rhythmus, AV-Block?), SpO₂ (94–98 %), NIBP (MAP ≥ 65, nicht > 220/120).',
        'AF und **Lungenauskultation** unter VEL (mehr Rasselgeräusche?).',
        'GCS, Pupillen, Motorik (neurologische Verschlechterung?).'],
      lang: [
        '**Engmaschige Re-Evaluation alle 2–5 Minuten:** Kontinuierliches EKG-Monitoring (Rhythmus, AV-Block?), Pulsoxymetrie (Ziel 94–98 % nach Twist), NIBP (kein Abfall unter MAP 65 mmHg, kein Anstieg > 220/120 mmHg), Atemfrequenz und pulmonale Auskultation (Zunahme der Rasselgeräusche unter VEL?), sowie engmaschige Kontrolle von GCS und Pupillen/Motorik (Neuro-Verschlechterung?).'
      ] },
    { n: 'c9', typ: 'Fallfrage', fall: 'c1', q: 'Welche Einsatztaktik wählst du bei Herrn K., und warum muss der Notarzt mitfahren?',
      a: ['**Load-and-Go** nach Monitoring, O₂ und Zugang: Sepsis (Antibiose binnen 1 h) und Hirnembolie (Thrombektomie-Fenster) sind zeitkritisch.',
        'NA: drohender **septischer / kardiogener Schock** (Noradrenalin), respiratorische Insuffizienz, schweres **fokal-neurologisches Defizit** (Aspirationsgefahr).'],
      lang: [
        '**Taktik:** Zügiges Load-and-Go nach Anlage von Monitoring, O₂-Gabe und i.v.-Zugang, da sowohl die Sepsis (Antibiose binnen 1 Stunde!) als auch die akute Hirnembolie (Zeitfenster für mechanische Thrombektomie!) hochgradig zeitkritisch sind.',
        '**NA-Indikation:** (1) Drohender septischer/kardiogener Schock (Vorbereitung Noradrenalin-Perfusor), (2) akute respiratorische Insuffizienz bei Lungenstauung, (3) akutes schweres fokal-neurologisches Defizit (Vigilanzabfall/Aspirationsgefahr).'
      ] },
    { n: 'c10', typ: 'Fallfrage', fall: 'c1', q: 'Welche Zielklinik braucht Herr K., und wie lautet deine Übergabe nach ISBAR?',
      a: ['Maximalversorger mit **Stroke Unit + Neuroradiologie (Thrombektomie)**, Kardiologie / Herzchirurgie, Intensivstation.',
        'ISBAR: V. a. Endokarditis mit Sepsis, Lungenstauung und **septischer Hirnembolie** (Zeit!), Anamnese + Hautzeichen, qSOFA 3 / NEWS2 14.',
        'Empfehlung: CT / Thrombektomie-Prüfung, **Lyse-KI** nennen, Blutkulturen + Antibiose.'],
      lang: [
        '**Zielklinik:** Haus der Maximalversorgung mit Stroke Unit inkl. Neuroradiologie (mechanische Thrombektomie!), Kardiologie/Herzchirurgie und Intensivstation (mit 24/7-Labor/Blutkulturen).',
        '**ISBAR-Übergabe:**',
        '**I:** NotSan [Name], RTW 1/83-1 mit Notarzt, wir übergeben Herrn K., 66 Jahre.',
        '**S:** V. a. akute bakterielle Endokarditis mit Sepsis, Lungenstauung und frischer septischer Hirnembolie rechts (Symptombeginn vor 12 min).',
        '**B:** Bekannte Mitralinsuffizienz, Zahnextraktion vor 4 Wochen, seit 3 Wochen Abgeschlagenheit; Janeway-Läsionen, Osler-Knötchen, neues Systolikum; qSOFA 3, NEWS2 14.',
        '**A/R:** Aktuell RR 145/85 mmHg, HF 118/min, SpO₂ 93 % unter 4 l O₂, GCS 14, Hemiparese rechts + Aphasie; i.v.-Zugang links, vorsichtig VEL. Empfehlung: Sofortige CT-Diagnostik/Thrombektomie-Prüfung (Lyse-KI!) sowie Blutkulturen und kalkulierte Antibiose.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'Endokarditis: Nenne die drei typischen Hautzeichen und wo du sie suchst.',
      a: ['**Janeway-Läsionen:** schmerzlose, kleine rot-hämorrhagische Flecken an Hand- und Fußsohlen.',
        '**Osler-Knötchen:** kleine, **schmerzhafte**, dunkle Knötchen an Fingerbeeren / Akren.',
        '**Splitterblutungen** unter Finger- und Zehennägeln.',
        'Gezielt unter **E (Exposure)** suchen.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'Endokarditis: Welche Komplikationen drohen, und woran erkennst du sie präklinisch?',
      a: ['**Klappenzerstörung** → neues Herzgeräusch, Lungenödem, kardiogener Schock.',
        '**Sepsis** → qSOFA / NEWS2, septischer Schock.',
        '**Septische Embolien:** Schlaganfall (BE-FAST), septische LAE, Nieren-/Milzinfarkt (Flanken-/Bauchschmerz), arterieller Verschluss (6 P).',
        '**Überleitungsstörungen** (AV-Block, LSB) bei Abszess / Myokardbeteiligung.'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'Endokarditis: Welche Medikamente darfst du beim Erwachsenen nach SAA einsetzen – und welche nicht?',
      a: ['Sepsis / Schock: **VEL** 500–1.000 ml (Ziel-MAP ≥ 65), bei Stauung kleine Boli.',
        'Lungenödem: **CPAP**, **Nitro 0,4 mg s.l.** (RRsys ≥ 100, keine Klappenstenose), **Furosemid 20 mg**.',
        'Schmerz: **Paracetamol 1 g i.v.** (> 50 kg, NRS ≥ 3), **Morphin i.v.** 2 mg-weise bis 10 mg (NRS ≥ 6).',
        '**Nicht:** ASS als Fiebersenker, Antibiotika (nicht im SAA), ASS / Heparin bei septischer Hirnembolie.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'Endokarditis: Nenne die Red Flags und die Notarzt-Indikationen.',
      a: ['**Absolute Lyse-KI** – bei jeder Übergabe nennen (v. a. bei Schlaganfall).',
        'Nitro bei Klappenstenose / Rechtsherzbeteiligung → Vorlastkollaps.',
        'NA: **septischer / kardiogener Schock**, akutes Lungenödem, **AV-Block II° Mobitz / III°**, fokal-neurologisches Defizit, V. a. Klappendestruktion.',
        'Ältere ohne Fieber: Delir / Sturz als einziges Zeichen.'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'Endokarditis mit Sepsis-Verdacht beim Erwachsenen: Welche Ziel-SpO₂ gilt nach SAA Sauerstoff (allgemein, mit Hyperkapnierisiko), welche nach BPR Schlaganfall bei septischer Hirnembolie, und welcher Ziel-MAP nach BPR Sepsis?',
      a: ['Sepsis allgemein **92–96 %** (BPR Sepsis / SAA Sauerstoff).',
        'Mit Hyperkapnierisiko (COPD) **88–92 %**.',
        'Bei septischer Hirnembolie mit Schlaganfallzeichen **94–98 %** (BPR Schlaganfall).',
        'Ziel-MAP **≥ 65 mmHg** (VEL 500–1.000 ml, bei Stauung kleine Boli).'] }
  ]
});
