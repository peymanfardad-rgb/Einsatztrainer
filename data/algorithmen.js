/* Leitsymptome & Reanimation (Behandlungspfade Rettungsdienst)
 * Quelle: SAA und BPR 2025 (Stand 30.04.2025), S. 85–109.
 * Felder: id, name, gruppe ('Reanimation' | 'Leitsymptom'), kurz, s (Seite),
 *         def, zeichen[], vorgehen[], merke[], tabellen[{titel,kopf,zeilen}], karten[{q,a[]}]
 * In Listen leiten '## ' Zwischenüberschriften ein.
 */
window.ET_ALGOS_SOURCE = 'SAA und BPR 2025 (Stand 30.04.2025)';
window.ET_ALGOS = [
  // ============================ REANIMATION ============================
  {
    id: 'als', name: 'Reanimation Erwachsene – ALS', gruppe: 'Reanimation', kurz: 'Advanced Life Support', s: '85–86',
    def: 'Oberste Priorität: qualitativ hochwertige Thoraxkompressionen mit minimalen Unterbrechungen, schnellstmögliche Defibrillation und Therapie der reversiblen Ursachen.',
    vorgehen: [
      '## Start',
      'Herzdruckmassage starten, wenn keine Reaktion und keine bzw. keine normale Atmung',
      'Oberkörper freimachen, Defi einschalten, Elektroden kleben, laden; Feedback-System vorbereiten',
      '## Zyklen à 2 min',
      '1. Rhythmusanalyse: VF / pVT → Defibrillation; Asystolie / PEA → keine Defibrillation, Defi entladen',
      'nach jeder Analyse sofort 2 min CPR (100–120/min, Tiefe 5–6 cm)',
      'Beatmung starten (Beutel-Maske 30 : 2), Zugang i.v. / i.o., EGA einlegen, Kapnografie',
      'Asystolie / PEA: Epinephrin so früh wie möglich',
      'VF / pVT: Epinephrin und Amiodaron (bzw. Lidocain) nach dem 3. Schock',
      'Atemweg und Beatmung überprüfen, 4 Hs und HITS bedenken, ggf. Positionswechsel, ggf. Magensonde',
      'nach EGA: möglichst ununterbrochene Kompressionen (bei starker Undichtigkeit 30 : 2)'
    ],
    tabellen: [
      { titel: 'Medikamente (SAA)', kopf: ['Medikament', 'VF / pVT', 'Asystolie / PEA'], zeilen: [
        ['Epinephrin 1 mg i.v./i.o.', 'nach dem 3. Schock, dann alle 4 min', 'so früh wie möglich, dann alle 4 min'],
        ['Amiodaron', '300 mg nach dem 3. Schock, 150 mg nach dem 5. Schock', '–'],
        ['Lidocain (Alternative)', '100 mg nach dem 3. Schock, 50 mg nach dem 5. Schock', '–']
      ] },
      { titel: '4 Hs und HITS', kopf: ['4 Hs', 'HITS'], zeilen: [
        ['Hypoxie', 'Herzbeuteltamponade'], ['Hypovolämie', 'Intoxikation'], ['Hypo- / Hyperkaliämie', 'Thromboembolie'], ['Hypothermie', 'Spannungspneumothorax']
      ] }
    ],
    merke: [
      'Hands-off vor und während der Defibrillation (inkl. Analyse) < 10 s; nach dem Schock sofort weiterdrücken',
      'Pulskontrolle nur bei auswurffähigem Rhythmus und < 10 s',
      'Beatmung: AF 10/min, AZV 6–8 ml/kg, FiO₂ 1,0; maschinelle Beatmung in der Regel erst nach ROSC (Ausnahme: FiO₂ 1,0, AF 10, AZV 6–8 ml/kg, Pmax 60 mbar)',
      'Kapnografie: Tubuslage, Effektivität der HDM (Soll etCO₂ > 15 mmHg), ROSC früh erkennen, Hyperventilation nach ROSC vermeiden',
      'i.o.-Zugang, wenn i.v. nach zwei Versuchen nicht möglich oder ohne Erfolgsaussicht',
      'Defibrillation: Rhythmusanalyse durch den Anwender (AED-Modus nur bei Unsicherheit), 1. Schock mit Herstellerenergie, Steigerung möglich',
      'Beenden der CPR: ethische (ERC 2021, Kap. 11) und lokale Kriterien beachten'
    ],
    karten: [
      { q: 'ALS: Wann startest du die Herzdruckmassage?', a: ['keine Reaktion und', 'keine Atmung oder keine normale Atmung'] },
      { q: 'ALS: Frequenz und Tiefe der Thoraxkompressionen?', a: ['100–120/min', '5–6 cm'] },
      { q: 'ALS: Verhältnis Kompression : Beatmung?', a: ['30 : 2', 'nach EGA möglichst ununterbrochene Kompressionen (bei starker Undichtigkeit 30 : 2)'] },
      { q: 'ALS: Wann gibst du Epinephrin bei VF / pVT?', a: ['1 mg nach dem 3. Schock', 'danach alle 4 min'] },
      { q: 'ALS: Wann gibst du Epinephrin bei Asystolie / PEA?', a: ['1 mg so früh wie möglich', 'danach alle 4 min'] },
      { q: 'ALS: Dosierung Amiodaron?', a: ['300 mg nach dem 3. Schock', '150 mg nach dem 5. Schock', 'alternativ Lidocain 100 mg / 50 mg'] },
      { q: 'Nenne die 4 Hs und HITS.', a: ['## 4 Hs', 'Hypoxie', 'Hypovolämie', 'Hypo- / Hyperkaliämie', 'Hypothermie', '## HITS', 'Herzbeuteltamponade', 'Intoxikation', 'Thromboembolie', 'Spannungspneumothorax'] },
      { q: 'ALS: Wie lange darf die Hands-off-Zeit bei der Defibrillation sein?', a: ['< 10 Sekunden vor und während der Defibrillation (inkl. Analyse)', 'danach sofort weiterdrücken'] },
      { q: 'ALS: Wann wird der Puls kontrolliert?', a: ['nur bei auswurffähigem EKG-Rhythmus', 'maximal 10 Sekunden'] },
      { q: 'ALS: Wann i.o.-Zugang?', a: ['wenn i.v.-Zugang nach zwei Versuchen nicht möglich oder primär ohne Erfolgsaussicht'] },
      { q: 'ALS: Wozu Kapnografie und welcher etCO₂-Wert ist Ziel?', a: ['Tubuslage bestätigen und überwachen', 'Effektivität der HDM: etCO₂ > 15 mmHg', 'ROSC früh erkennen', 'Hyperventilation nach ROSC vermeiden'] },
      { q: 'ALS: Orientierende Beatmungswerte?', a: ['AF 10/min', 'AZV 6–8 ml/kg', 'FiO₂ 1,0'] }
    ]
  },
  {
    id: 'pls', name: 'Reanimation Kinder – PLS', gruppe: 'Reanimation', kurz: 'Paediatric Life Support (0–18 Jahre)', s: '87–88',
    def: 'Gilt für Kinder von 0–18 Jahren außer Neugeborenen direkt nach der Geburt. Jugendliche mit entsprechender Größe können nach dem Erwachsenen-BPR behandelt werden.',
    vorgehen: [
      'Atemwege öffnen, 5 initiale Beatmungen mit Sauerstoff (FiO₂ 1,0)',
      'keine Lebenszeichen nach den 5 Beatmungen → Thoraxkompressionen starten, 15 : 2',
      'Oberkörper freimachen, Defi einschalten, Elektroden kleben, Pulsoxymetrie',
      'Rhythmusanalyse alle 2 min: pVT / VF → Defibrillation 4 J/kg; Asystolie / PEA → Defi entladen',
      'Zugang i.v. / i.o.; Asystolie / PEA: Epinephrin so früh wie möglich',
      'EGA erwägen, Kapnografie, Atemweg und Beatmung überprüfen, 4 Hs und HITS'
    ],
    tabellen: [{ titel: 'Thoraxkompression', kopf: ['Alter', 'Tiefe', 'Technik'], zeilen: [
      ['Säugling (< 1 Jahr)', 'mind. 1/3 des Thoraxdurchmessers', 'thoraxumfassende 2-Daumen-Technik'],
      ['Kind (ab 1 Jahr)', 'mind. 1/3 des Thoraxdurchmessers', '1-Handballen-Technik'],
      ['Jugendliche', 'ca. 5 cm, max. 6 cm', '2-Hand-Technik']
    ] }],
    merke: [
      'Hämodynamisch relevante Bradykardie (HF < 60/min) bei Hypoxie / Ischämie: CPR auch bei tastbarem Puls',
      'Defibrillation 4 J/kg biphasisch; bei refraktärem VF (> 6 Schocks) schrittweise bis max. 8 J/kg',
      'Beutel-Maske primär (ggf. 2-Helfer-Technik), AZV 6–8 ml/kg, Inspiration ca. 1 s, Hyperventilation vermeiden',
      'AF nach Intubation: 25 (Säugling), 20 (1–8 J.), 15 (8–12 J.), 10 (> 12 J.)',
      'i.o., wenn i.v. nach zwei Versuchen in höchstens 5 min nicht möglich',
      'Reversible Ursachen beim Kind zusätzlich: Hypoglykämie, Hyperthermie'
    ],
    karten: [
      { q: 'PLS: Womit beginnt die Reanimation beim Kind?', a: ['Atemwege öffnen', '5 initiale Beatmungen mit O₂ (FiO₂ 1,0)', 'keine Lebenszeichen → Kompressionen'] },
      { q: 'PLS: Verhältnis Kompression : Beatmung?', a: ['15 : 2', 'mit EGA ggf. kontinuierliche Kompressionen mit altersentsprechender Beatmungsfrequenz'] },
      { q: 'PLS: Kompressionstiefe und Technik beim Säugling?', a: ['mind. 1/3 des Thoraxdurchmessers', 'thoraxumfassende 2-Daumen-Technik', '100–120/min'] },
      { q: 'PLS: Energie für die Defibrillation?', a: ['4 J/kg biphasisch', 'refraktär (> 6 Schocks): schrittweise bis max. 8 J/kg'] },
      { q: 'PLS: Wann CPR trotz tastbarem Puls?', a: ['bei hämodynamisch relevanter Bradykardie (HF < 60/min) durch Hypoxie oder Ischämie'] },
      { q: 'PLS: Epinephrin-Dosis?', a: ['0,01 mg/kg i.v. / i.o.', 'Asystolie / PEA so früh wie möglich, dann alle 4 min', 'VF nach dem 3. Schock'] },
      { q: 'PLS: Amiodaron- bzw. Lidocain-Dosis?', a: ['Amiodaron 5 mg/kg nach dem 3. und 5. Schock (max. 300 / 150 mg), nicht unter 3 Jahren', 'Lidocain 1 mg/kg nach dem 3., 0,5 mg/kg nach dem 5. Schock'] },
      { q: 'PLS: Beatmungsfrequenz nach Intubation?', a: ['Säugling 25/min', '1–8 Jahre 20/min', '8–12 Jahre 15/min', '> 12 Jahre 10/min'] },
      { q: 'PLS: Wann i.o.-Zugang?', a: ['wenn i.v. nach zwei Versuchen in höchstens 5 min nicht möglich oder ohne Erfolgsaussicht'] }
    ]
  },
  {
    id: 'neugeborene', name: 'Erstversorgung Neugeborener', gruppe: 'Reanimation', kurz: 'Direkt nach der Geburt', s: '89–90',
    vorgehen: [
      'Abtrocknen (Käseschmiere belassen), Wärmefolie, Uhrzeit und Ort notieren',
      'Schnappatmung, schwacher Muskeltonus oder HF < 100/min? nein → Wärmeerhalt, bis zu 60 s abwarten, abnabeln, APGAR, zur Mutter, engmaschig überwachen',
      'ja → taktile Stimulation, sofort abnabeln, nach ca. 60 s erneut beurteilen',
      'weiter Schnappatmung, schwacher Tonus oder HF < 100/min → BPR Reanimation Neugeborene'
    ],
    tabellen: [
      { titel: 'Akzeptable präduktale SpO₂ (rechter Arm)', kopf: ['Zeit nach Geburt', 'SpO₂'], zeilen: [['2 min', '60 %'], ['3 min', '70 %'], ['4 min', '80 %'], ['5 min', '85 %'], ['10 min', '90 %']] }
    ],
    merke: [
      'Vorbereitung: RTW auf 25 °C (Frühgeborene > 25 °C), Zugluft abstellen, Tücher, Wärmedecken, Abnabelungsbesteck, Beutel mit Maske, Stethoskop',
      'Frühgeborenes ohne Abtrocknen einwickeln, Kopf bedecken; Ziel-Temperatur rektal 36,5–37,5 °C',
      'Abnabeln: 2 sterile Klemmen (5 cm Abstand) 15–20 cm vom Nabel, mit steriler Schere durchtrennen, Enden steril abdecken',
      'Kein routinemäßiges Absaugen bei Mekonium; bei befürchteter Verlegung großlumiger Katheter (12/14/16 Ch), max. 0,2 bar, Mund vor Nase'
    ],
    karten: [
      { q: 'Erstversorgung Neugeborener: Welche drei Zeichen führen zur taktilen Stimulation und sofortigen Abnabelung?', a: ['Schnappatmung', 'schwacher Muskeltonus', 'Herzfrequenz < 100/min'] },
      { q: 'Wann wird ein vitales Neugeborenes abgenabelt?', a: ['nach Abwarten von bis zu 60 Sekunden', 'Neugeborene, die nicht atmen oder schreien: sofort'] },
      { q: 'Wie wird abgenabelt?', a: ['2 sterile Klemmen mit 5 cm Abstand', '15–20 cm vom Nabel', 'mit steriler Schere durchtrennen, Enden steril abdecken (Klemmen belassen)'] },
      { q: 'Akzeptable präduktale SpO₂ nach 2, 5 und 10 min?', a: ['2 min: 60 %', '5 min: 85 %', '10 min: 90 %', 'Messung am rechten Arm / an der rechten Hand'] },
      { q: 'Zieltemperatur des Neugeborenen und Raumtemperatur im RTW?', a: ['rektal 36,5–37,5 °C', 'RTW auf 25 °C, Frühgeborene > 25 °C'] },
      { q: 'Absaugen beim Neugeborenen: Was gilt?', a: ['kein routinemäßiges Absaugen bei mekoniumhaltigem Fruchtwasser', 'bei befürchteter Trachealverlegung: großlumiger Katheter, max. 0,2 bar', 'Mund vor Nase', 'Cave: Bradykardie, Laryngospasmus, verzögerte Spontanatmung'] }
    ]
  },
  {
    id: 'nls', name: 'Reanimation Neugeborene – NLS', gruppe: 'Reanimation', kurz: 'Newborn Life Support', s: '91–92',
    def: 'Nur für die Reanimation unmittelbar nach der Geburt. Oberste Priorität: gute Belüftung der Lunge mit adäquater Oxygenierung.',
    vorgehen: [
      'Atemwege öffnen, 5 initiale Beatmungen über Gesichtsmaske (2–3 s Inspiration, ca. 30 cmH₂O, Raumluft)',
      'Pulsoxymetrie rechte Hand, EKG-Elektroden; Herzfrequenz alle 30 s beurteilen',
      'HF steigt nicht: erneut 5 Beatmungen; keine Spontanatmung: Atemweg optimieren, technische Probleme ausschließen',
      'HF < 60/min oder keine Lebenszeichen: Thoraxkompressionen 3 : 1, 120/min, 1/3 Thoraxdurchmesser, FiO₂ 1,0',
      'Asystolie oder HF < 60/min: i.o.-Zugang erwägen, Epinephrin 0,01 mg/kg, wenn Zugang liegt',
      'protrahiert: EGA und kontinuierliche Beatmung erwägen, Kapnografie, 4 Hs und HITS'
    ],
    tabellen: [{ titel: 'Epinephrin beim Neugeborenen', kopf: ['Indikation', 'Dosis', 'Repetition'], zeilen: [['HF < 60/min trotz suffizienter Beatmung und Kompression', '0,01 mg/kg i.v. / i.o.', '0,01–0,03 mg/kg alle 4 min']] }],
    merke: [
      'Beatmung mit Raumluft (21 %) beginnen, bei dauerhaft schlechter SpO₂ FiO₂ steigern; bei Kompressionen FiO₂ 1,0',
      'Weiter beatmen mit AF 30/min; Ziel: atemsynchrones Heben und Senken des Thorax',
      'Kompression mit 2-Daumen-Technik auf der unteren Sternumhälfte',
      'i.o.-Zugang ist der primäre rettungsdienstliche Zugang; Nabelvenenkatheter nur durch Ausgebildete',
      'Zieltemperatur 36,5–37,5 °C; an kongenitale Abnormalitäten denken'
    ],
    karten: [
      { q: 'NLS: Wie sehen die 5 initialen Beatmungen aus?', a: ['über Gesichtsmaske', '2–3 s Inspirationszeit', 'ca. 30 cmH₂O', 'mit Raumluft (21 %)'] },
      { q: 'NLS: Wann beginnst du mit Thoraxkompressionen?', a: ['HF < 60/min', 'oder keine Lebenszeichen', 'erst nach effektiver Beatmung'] },
      { q: 'NLS: Verhältnis, Frequenz und Tiefe der Kompressionen?', a: ['3 : 1', '120/min', '1/3 des Thoraxdurchmessers, 2-Daumen-Technik'] },
      { q: 'NLS: Wie oft wird die Herzfrequenz beurteilt?', a: ['alle 30 Sekunden'] },
      { q: 'NLS: Epinephrin-Indikation und -Dosis?', a: ['HF < 60/min trotz suffizienter Beatmung und Kompression', '0,01 mg/kg i.v. / i.o.', 'Repetition 0,01–0,03 mg/kg alle 4 min'] },
      { q: 'NLS: Welcher Zugang ist primär?', a: ['intraossärer Zugang', 'Nabelvenenkatheter nur durch ausgebildetes Personal'] },
      { q: 'NLS: Welche FiO₂?', a: ['Beginn mit Raumluft (21 %)', 'bei dauerhaft schlechter SpO₂ steigern', 'während Kompressionen FiO₂ 1,0'] }
    ]
  },
  {
    id: 'postrosc', name: 'Postreanimationstherapie (Post-ROSC)', gruppe: 'Reanimation', kurz: 'Nach Rückkehr des Spontankreislaufs', s: '93–94',
    def: 'Die Qualität der Postreanimationsbehandlung ist entscheidend für Überleben und Lebensqualität. Sie beginnt unmittelbar nach ROSC am Einsatzort.',
    tabellen: [{ titel: 'Ziele nach ABCDE', kopf: ['', 'Maßnahme / Ziel'], zeilen: [
      ['A', 'Atemweg frei? Lagekontrolle EGA / Tubus'],
      ['B', 'Normoventilation etCO₂ 35–45 mmHg; Normoxämie SpO₂ 94–98 %; AZV 6 ml/kg, PEEP 5, AF 12/min; durch NA endotracheale Umintubation erwägen'],
      ['C', 'RR alle 1–3 min, Ziel RRsys > 100 mmHg; 12-Kanal-EKG (STEMI / OMI?), ggf. an Zielklinik; Normovolämie (Kristalloide)'],
      ['D', 'Normoglykämie 70–180 mg/dl'],
      ['E', 'Körpertemperatur messen, Ziel 32–36 °C; Fieber > 38 °C behandeln; Oberkörper 30° hoch (bei RRsys > 100 mmHg)']
    ] }],
    vorgehen: ['spontanes Erwachen? → BPR Basismaßnahmen', 'sonst ABCDE nach Tabelle, (Analgo-)Sedierung und Relaxierung durch NA optimieren', 'Transport in geeignete Klinik nach regionalem Zuweisungskonzept'],
    merke: ['BZ-Messung bei jeder Reanimation', 'Neurologische Prognose ist im Rettungsdienst in der Regel nicht möglich', 'Grundeinstellungen stetig kontrollieren und anpassen'],
    karten: [
      { q: 'Post-ROSC: Ziel-SpO₂ und Ziel-etCO₂?', a: ['SpO₂ 94–98 %', 'etCO₂ 35–45 mmHg (4,7–6,0 kPa)'] },
      { q: 'Post-ROSC: Beatmungs-Grundeinstellung?', a: ['AZV 6 ml/kg', 'PEEP 5 cmH₂O', 'AF 12/min'] },
      { q: 'Post-ROSC: Kreislaufziel und Überwachung?', a: ['RRsys > 100 mmHg', 'Blutdruck alle 1–3 min', '12-Kanal-EKG (STEMI / OMI?)', 'Normovolämie mit Kristalloiden'] },
      { q: 'Post-ROSC: Blutzucker- und Temperaturziel?', a: ['Normoglykämie 70–180 mg/dl', 'Körpertemperatur 32–36 °C, Fieber > 38 °C behandeln'] },
      { q: 'Post-ROSC: Lagerung?', a: ['Oberkörper 30° hoch, wenn RRsys > 100 mmHg'] }
    ]
  },

  // ============================ LEITSYMPTOME ============================
  {
    id: 'dyspnoe', name: 'Dyspnoe', gruppe: 'Leitsymptom', kurz: 'Atemnot strukturiert einordnen', s: '96–97',
    def: 'Nach Behebung bzw. Ausschluss eines A-Problems richtet sich der Blick auf die häufigen Ursachen des B-Problems: hypoxisch, hyperkapnisch oder Mischform.',
    vorgehen: [
      'Basismaßnahmen; inspiratorischer Stridor / Aspiration / Atemwegsverlegung? → BPR A-Problem bei Fremdkörperaspiration',
      'Hinweis auf Spannungspneumothorax? → SAA Thoraxentlastungspunktion',
      'unzureichende Spontanatmung (Brady-/Tachypnoe, zunehmende Vigilanzminderung, Erschöpfung) → BPR Atemwegsmanagement',
      'sonst Differenzialdiagnosen bedenken und passenden BPR wählen'
    ],
    tabellen: [
      { titel: 'Differenzierung', kopf: ['Befund', 'Verdacht', 'Therapie'], zeilen: [
        ['plötzlich, Giemen / Brummen, kein Fieber', 'Asthmaanfall (Hypoxie führend)', 'hochdosiert O₂, CPAP, BPR Bronchialobstruktion'],
        ['schleichend, Giemen / Brummen, Fieber', 'infektexazerbierte COPD (Hyperkapnie führend)', 'angepasste O₂-Gabe, NIV'],
        ['Knistern / grobblasige RG, kein Fieber, ggf. Ödeme', 'Lungenödem (Hypoxie führend)', 'hochdosiert O₂, CPAP, BPR Lungenödem'],
        ['schleichend, Knistern / grobblasige RG, Fieber', 'Pneumonie (Mischform)', 'hochdosiert O₂, NIV, BPR Sepsis'],
        ['plötzlich, unauffällige Auskultation, Anamnese passt', 'Lungenarterienembolie (Hypoxie führend)', 'hochdosiert O₂, BPR LAE']
      ] }
    ],
    merke: [
      'Primär hypoxisch → hochdosiert O₂, ggf. CPAP; primär hyperkapnisch → angepasste O₂-Gabe, ggf. NIV; Mischform → hochdosiert O₂, ggf. NIV',
      'CPAP = positiver endexspiratorischer Druck (PEEP); NIV = PEEP plus Druckunterstützung bei der Einatmung (PS / ASB)',
      'Strukturiert vorgehen: ABCDE, SAMPLER, OPQRST'
    ],
    karten: [
      { q: 'Dyspnoe: In welche drei Kategorien lassen sich die Ursachen des B-Problems einteilen?', a: ['hypoxisch (Oxygenierungsproblem)', 'hyperkapnisch (Ventilationsproblem)', 'Mischformen'] },
      { q: 'Dyspnoe: Therapie je nach Kategorie?', a: ['hypoxisch: hochdosiert O₂, ggf. CPAP', 'hyperkapnisch: angepasste O₂-Gabe, ggf. NIV', 'Mischform: hochdosiert O₂, ggf. NIV'] },
      { q: 'Was ist der Unterschied zwischen CPAP und NIV?', a: ['CPAP: positiver endexspiratorischer Druck (PEEP)', 'NIV: zusätzlich Druckunterstützung in der Einatmung (PS / ASB)'] },
      { q: 'Dyspnoe: plötzlicher Beginn, Giemen und Brummen, kein Fieber?', a: ['V.a. Asthmaanfall', 'Hypoxie führend: hochdosiert O₂, CPAP, BPR Bronchialobstruktion'] },
      { q: 'Dyspnoe: schleichend, Giemen und Brummen, Fieber?', a: ['V.a. infektexazerbierte COPD', 'Hyperkapnie führend: angepasste O₂-Gabe, NIV'] },
      { q: 'Dyspnoe: Knistern / grobblasige RG ohne Fieber, ggf. Ödeme?', a: ['V.a. Lungenödem', 'hochdosiert O₂, CPAP, BPR Lungenödem'] },
      { q: 'Dyspnoe: schleichend, Knistern / RG mit Fieber?', a: ['V.a. Pneumonie (Mischform)', 'hochdosiert O₂, NIV, an BPR Sepsis denken'] },
      { q: 'Dyspnoe: plötzlich, Auskultation unauffällig?', a: ['V.a. Lungenarterienembolie', 'hochdosiert O₂, BPR LAE'] },
      { q: 'Dyspnoe: Zeichen unzureichender Spontanatmung?', a: ['Bradypnoe / Tachypnoe', 'zunehmende Vigilanzminderung', 'respiratorische Erschöpfung', '→ BPR Atemwegsmanagement'] }
    ]
  },
  {
    id: 'blutung', name: 'Kritische Blutung', gruppe: 'Leitsymptom', kurz: '<c> – vor dem Atemweg', s: '98–99',
    def: 'Primäres Therapieziel ist die unverzügliche Blutstillung, soweit möglich.',
    vorgehen: [
      'Basismaßnahmen (<c>ABCDE), manuelle Kompression soweit möglich',
      '## Extremitäten',
      'Kompressionsverband / lokales Hämostyptikum, Hochlagerung, Anlage Tourniquet',
      '## Körperstamm (zugängliche Blutungsquelle)',
      'lokales Hämostyptikum und Packing, Kompressionsverband wenn möglich, Beckenschlinge',
      '## Weiter',
      'Gefäßzugang i.v. / i.o., bedarfsgerechte Volumengabe mit VEL, Tranexamsäure',
      'Temperaturmanagement, achsengerechte Lagerung / Immobilisation, Nasentamponade wenn indiziert',
      'ggf. permissive Hypotonie bei nicht zugänglichen (inneren) Blutungen',
      'load-go-treat-Situation? Re-Evaluation <c>ABCDE, Zusatzverletzungen, ggf. Schmerztherapie, Transport'
    ],
    merke: [
      'Reihenfolge der Maßnahmen richtet sich nach Verletzung und Einsatzsituation',
      'Tranexamsäure: 15 mg/kg langsam i.v. als Kurzinfusion über 15 min, max. 1 g (SAA)',
      'Beckenschlinge bei Indikation frühzeitig',
      'Früher Wärmeerhalt: Hypothermie verstärkt Gerinnungsstörungen',
      'Nicht kontrollierbare Blutung: frühe Transportplanung, kurze Versorgungszeit, Zielklinik vorab informieren, ggf. Luftrettung'
    ],
    karten: [
      { q: 'Kritische Blutung: Was ist das primäre Therapieziel?', a: ['unverzügliche Blutstillung, soweit möglich'] },
      { q: 'Kritische Blutung an der Extremität: Maßnahmen?', a: ['manuelle Kompression', 'Kompressionsverband / Hämostyptikum', 'Hochlagerung', 'Tourniquet'] },
      { q: 'Kritische Blutung am Körperstamm: Maßnahmen?', a: ['manuelle Kompression', 'Hämostyptikum und Packing', 'Kompressionsverband wenn möglich', 'Beckenschlinge'] },
      { q: 'Wann ist eine permissive Hypotonie akzeptabel?', a: ['bei nicht stillbaren / nicht zugänglichen (inneren) Blutungen, z.B. intraabdominal, intrathorakal', 'sofern keine Kontraindikationen bestehen'] },
      { q: 'Warum ist das Temperaturmanagement bei Blutungen wichtig?', a: ['Hypothermie verursacht Gerinnungsstörungen', 'dadurch verstärkte / verlängerte Blutungen'] },
      { q: 'Tranexamsäure: Dosierung nach SAA?', a: ['15 mg/kg langsam i.v.', 'Kurzinfusion über 15 min', 'max. 1.000 mg'] },
      { q: 'Kritische Blutung: Was gilt einsatztaktisch?', a: ['frühe Transportplanung', 'kurze Versorgungszeit', 'Zielklinik früh informieren', 'ggf. Luftrettung'] }
    ]
  },
  {
    id: 'tloc', name: 'Kurzzeitige Bewusstlosigkeit', gruppe: 'Leitsymptom', kurz: 'TLOC / Synkope', s: '100–101',
    def: 'TLOC (transient loss of consciousness): spontaner, vorübergehender Bewusstseinsverlust von kurzer Dauer, oft mit Sturz durch Tonusverlust; schlagartiger Beginn, meist spontane, zügige und vollständige Erholung. Der Begriff Synkope ist kardiovaskulären Ursachen vorbehalten.',
    vorgehen: [
      'Eigensicherung, Basismaßnahmen nach ABCDE einschließlich 12-Kanal-EKG',
      'V.a. SHT → BPR Polytrauma',
      'Hinweise auf Krampfanfall → BPR Krampfanfall; Schlaganfall → BPR Schlaganfall; psychogener Anfall, andere Ursachen bedenken',
      'Synkope: vagal, orthostatisch oder kardial',
      'kardiale Synkope: rhythmogen → BPR instabile Brady-/Tachykardie; Ischämie → BPR ACS; embolisch → BPR Lungenembolie; strukturell (Aortenstenose, Mitralinsuffizienz)'
    ],
    merke: [
      'Risikofaktoren, die eine klinische Abklärung erfordern: Auftreten im Liegen oder unter Belastung, Palpitationen, Herzvorerkrankungen, EKG-Pathologien',
      'Ambulante Versorgung nur bei zuvor Gesunden ohne Risikofaktoren oder Sturzverletzungen, unauffälligen Befunden und plausiblem Orthostaseereignis',
      'Alle anderen Patienten unter Monitorüberwachung in eine Notaufnahme'
    ],
    karten: [
      { q: 'Was ist ein TLOC?', a: ['spontaner, vorübergehender Bewusstseinsverlust von kurzer Dauer', 'oft mit Sturz durch Tonusverlust', 'schlagartiger Beginn, spontane, zügige, vollständige Erholung'] },
      { q: 'Was unterscheidet TLOC und Synkope?', a: ['Synkope ist kardiovaskulären Ursachen vorbehalten', 'TLOC ist der Oberbegriff'] },
      { q: 'Welche Formen der Synkope unterscheidet der BPR?', a: ['vagale Synkope', 'orthostatische Synkope', 'kardiale Synkope: rhythmogen, ischämisch, embolisch, strukturell'] },
      { q: 'TLOC: Welche Risikofaktoren erfordern immer eine Klinikabklärung?', a: ['Auftreten im Liegen oder unter Belastung', 'Palpitationen', 'Herzvorerkrankungen', 'EKG-Pathologien'] },
      { q: 'TLOC: Wann ist eine ambulante Versorgung möglich?', a: ['zuvor gesund, keine Risikofaktoren', 'keine Sturzverletzungen', 'unauffällige Befunde inkl. 12-Kanal-EKG', 'plausibles Orthostaseereignis'] },
      { q: 'TLOC: Welche strukturellen Herzerkrankungen nennt der BPR?', a: ['Aortenstenose', 'Mitralklappeninsuffizienz'] }
    ]
  },
  {
    id: 'brustschmerz', name: 'Nichttraumatischer Brustschmerz', gruppe: 'Leitsymptom', kurz: 'ACS, LAE, Aorta, Pneumothorax', s: '102–103',
    vorgehen: [
      'Basismaßnahmen mit RR-Messung an beiden Armen, 12-Kanal-EKG',
      'Anhalt für ACS → BPR ACS; für Lungenembolie → BPR LAE; für Aortensyndrom → BPR Aortensyndrom',
      'Anhalt für Pneumothorax → ggf. Thoraxentlastungspunktion',
      'ggf. Schmerztherapie (BPR Schmerzen), Transport'
    ],
    tabellen: [{ titel: 'Hinweise', kopf: ['Verdacht', 'Typische Zeichen'], zeilen: [
      ['ACS', 'retrosternaler Schmerz, ST- / T-Veränderungen, OMI, neuer Schenkelblock, Ausstrahlung, Blässe, Übelkeit, Dyspnoe, Synkope'],
      ['Lungenembolie', 'akut, stechend, atemabhängig, Dyspnoe, Tachypnoe, Hämoptysen, Synkope, Schock'],
      ['Aortensyndrom', 'Beginn Rücken / zwischen den Schulterblättern, reißend, wandernd, RR-Differenz > 20 mmHg, fehlende Pulse, Neurologie, evtl. ST-Hebung']
    ] }],
    merke: [
      'Untypische oder fehlende Beschwerden häufig bei älteren Menschen, Frauen, Diabetikern, Niereninsuffizienz, Demenz',
      'Differenzialdiagnosen: Peri-/Myokarditis, Kardiomyopathie, Klappenerkrankungen, Rhythmusstörungen, Pleuritis, Pneumothorax, hypertensiver Notfall, Ösophagitis, Ulkus, Pankreatitis, Gallenwege, Brustwandsyndrom, Herpes zoster, Rippenfrakturen, psychovegetativ'
    ],
    karten: [
      { q: 'Brustschmerz: Welche Basismaßnahme ist im BPR besonders genannt?', a: ['RR-Messung an beiden Armen', 'plus 12-Kanal-EKG'] },
      { q: 'Brustschmerz: Welche vier lebensbedrohlichen Ursachen prüft der BPR?', a: ['akutes Koronarsyndrom', 'Lungenembolie', 'akutes Aortensyndrom', 'Pneumothorax'] },
      { q: 'Bei wem sind ACS-Beschwerden oft untypisch?', a: ['ältere Menschen', 'Frauen', 'Diabetiker', 'fortgeschrittene Niereninsuffizienz', 'Demenz'] },
      { q: 'Typische Hinweise auf ein akutes Aortensyndrom?', a: ['Beginn im Rücken / zwischen den Schulterblättern', 'reißend, wandernd', 'RR-Differenz > 20 mmHg', 'fehlende Pulse', 'neurologische Symptome'] },
      { q: 'Nenne 5 Differenzialdiagnosen des nichttraumatischen Brustschmerzes.', a: ['Peri- / Myokarditis', 'Pleuritis / Pneumonie', 'hypertensiver Notfall', 'Reflux-Ösophagitis, Ulkus, Pankreatitis, Galle', 'Brustwandsyndrom, Herpes zoster, Rippenfrakturen', 'psychovegetative Ursachen'] }
    ]
  },
  {
    id: 'schmerzen', name: 'Schmerzen', gruppe: 'Leitsymptom', kurz: 'Analgesie nach NRS', s: '104–105',
    def: 'Schmerz ist subjektiv; gemessen wird mit der 11-teiligen Numerischen Rating-Skala (NRS 0–10). Die Behandlung orientiert sich an der Angabe des Patienten und setzt Aufklärung und Einwilligung voraus.',
    vorgehen: [
      'ABCDE, unter E bereits eingenommene Schmerzmittel erfassen; OPQRST; Lagerung',
      'NRS ≥ 3 → i.v.-Zugang, Behandlung je nach Ursache',
      'kolikartig → ggf. Butylscopolamin',
      'ACS: kein Paracetamol / Ibuprofen; NRS ≥ 6 → Morphin',
      'nichttraumatischer Brustschmerz ohne ACS: Paracetamol oder Ibuprofen; NRS ≥ 6 zusätzlich Opioid',
      'Trauma / andere Ursache: Paracetamol oder Ibuprofen; NRS ≥ 6 zusätzlich Opioid oder Esketamin / Midazolam (bei Trauma ggf. Kühlung)',
      'abdominell: Paracetamol oder Ibuprofen; NRS ≥ 6 zusätzlich Opioid',
      'Sauerstoffgabe prüfen, Atemfrequenz überwachen; ggf. weitere (notärztliche) Versorgung'
    ],
    merke: [
      'NRS ≥ 9 (unerträglich): zuerst Opioid bzw. Esketamin / Midazolam, danach Paracetamol / Ibuprofen',
      'Opioide titrieren: Bolus nach SAA mit Mindestabstand wiederholen, bis Linderung oder Maximaldosis',
      'Keine Verzögerung der Schmerztherapie, um diagnostische Erkenntnisse zu gewinnen',
      'Kinder: besondere Anforderungen, NA niederschwellig und früh hinzuziehen'
    ],
    karten: [
      { q: 'Womit wird Schmerz gemessen?', a: ['11-teilige Numerische Rating-Skala (NRS) 0–10', '0 = kein, 10 = stärkster vorstellbarer Schmerz'] },
      { q: 'Ab welchem NRS-Wert beginnt die Therapie nach BPR, ab wann Opioide?', a: ['ab NRS ≥ 3', 'ab NRS ≥ 6 Opioid bzw. Esketamin / Midazolam'] },
      { q: 'Was gilt bei NRS ≥ 9?', a: ['zuerst Opioid bzw. Esketamin / Midazolam', 'danach Paracetamol / Ibuprofen'] },
      { q: 'Welches Analgetikum beim ACS?', a: ['Morphin'] },
      { q: 'Kolikartiger Schmerz: Welches Zusatzmedikament?', a: ['ggf. Butylscopolamin'] },
      { q: 'Wie werden Opioide dosiert?', a: ['titrierend', 'Bolus nach SAA mit Mindestabstand wiederholen, bis Linderung oder Maximaldosis'] },
      { q: 'Was wird unter „E“ bei Schmerzpatienten besonders erfasst?', a: ['bereits eingenommene Schmerzmedikamente (Unverträglichkeit, Überdosierung)'] }
    ]
  },
  {
    id: 'schock', name: 'Schock', gruppe: 'Leitsymptom', kurz: 'Verminderte Organperfusion', s: '106–107',
    def: 'Fundamentale Störung ist die verminderte Perfusion lebensnotwendiger Organe: Mikrozirkulationsstörung, anaerober Stoffwechsel, Laktat, bis zur irreversiblen Zellschädigung.',
    zeichen: ['arterielle Hypotonie, RRsys < 90 mmHg', 'verlängerte Rekapillarisierungszeit', 'Blässe, Kaltschweißigkeit', 'Agitation, Bewusstseinsstörung'],
    vorgehen: [
      'Basismaßnahmen, i.v.-Zugang, VEL',
      'Trauma → BPR kritische Blutung / Polytrauma',
      'Anaphylaxie → BPR Anaphylaxie',
      'Sepsis → BPR Sepsis; Dehydratation → BPR Dehydratation',
      'kardiogen → BPR nichttraumatischer Brustschmerz',
      'weitere Differenzialdiagnosen, bedarfsgerechte Therapie, Re-Evaluation ABCDE, Transport'
    ],
    tabellen: [{ titel: 'Klassifikation (4 Hauptgruppen)', kopf: ['Schockform', 'Untergruppen'], zeilen: [['hypovolämisch / hämorrhagisch', '4'], ['distributiv', '3'], ['kardiogen', '–'], ['obstruktiv', '–']] }],
    merke: ['Die Therapie richtet sich nach Schockform und Ursache.'],
    karten: [
      { q: 'Klinische Schockzeichen nach BPR?', a: ['RRsys < 90 mmHg', 'verlängerte Rekapillarisierungszeit', 'Blässe', 'Kaltschweißigkeit', 'Agitation', 'Bewusstseinsstörung'] },
      { q: 'Was ist die fundamentale Störung beim Schock?', a: ['verminderte Perfusion lebensnotwendiger Organe', 'O₂-Mangel → anaerober Stoffwechsel, Laktat', 'bis zur irreversiblen Zellschädigung'] },
      { q: 'Nenne die 4 Hauptgruppen der Schockformen.', a: ['hypovolämisch / hämorrhagisch', 'distributiv', 'kardiogen', 'obstruktiv'] },
      { q: 'Schock: In welche BPR verzweigt der Pfad?', a: ['Trauma → kritische Blutung / Polytrauma', 'Anaphylaxie', 'Sepsis', 'Dehydratation', 'kardiogen → nichttraumatischer Brustschmerz'] }
    ]
  },
  {
    id: 'neuro', name: 'Zentrales neurologisches Defizit', gruppe: 'Leitsymptom', kurz: 'Bewusstseinsstörung strukturiert abklären', s: '108–109',
    def: 'Bewusstsein = Zusammenspiel von Aufmerksamkeit / Wachheit, Orientierung, Denken, Erinnerung und Handeln. Eine Störung erfordert immer eine weitergehende Untersuchung.',
    vorgehen: [
      'A: Stridor / Aspiration / Atemwegsverlegung? Fremdkörper entfernen (Laryngoskopie / Magillzange), endobronchiales Absaugen',
      'B: Behinderung der Ventilation → BPR Dyspnoe',
      'C: hämodynamische Störungen → BPR instabile Brady-/Tachykardie, Schock, Sepsis',
      'D: neurologisch → BPR Schlaganfall, Krampfanfall; metabolisch → BPR Hypo-/Hyperglykämie',
      'E: toxisch → BPR Intoxikation; psychiatrische Ursachen erst nach Ausschluss somatischer Ursachen',
      'weitere Differenzialdiagnosen, Re-Evaluation ABCDE, Transport'
    ],
    zeichen: ['Weitere Ursachen: hepatisches, thyreotoxisches, renales Syndrom; Hypo- / Hyperthermie; Demenz, Psychose, Delir'],
    merke: [
      'Jede Minderung der Wachheit birgt die Gefahr der Atemwegsverlegung',
      'Häufig mehrere Ursachen gleichzeitig (z.B. Alkohol und Hypoglykämie)',
      'Eine gefundene Ursache schließt eine weitere nicht aus, auch bei gebesserter Vigilanz',
      'Akute Bewusstseinsstörung kann Ausdruck einer chronischen Erkrankung sein'
    ],
    karten: [
      { q: 'Zentrales neurologisches Defizit: Welche Gefahr besteht bei jeder Minderung der Wachheit?', a: ['Atemwegsverlegung'] },
      { q: 'Welche Ursachengruppen für Bewusstseinsstörungen nennt der BPR?', a: ['hämodynamisch', 'neurologisch', 'metabolisch', 'psychiatrisch', 'toxisch'] },
      { q: 'Wann darf eine psychiatrische Ursache angenommen werden?', a: ['erst nach Evaluation und Ausschluss somatischer Krankheitsbilder'] },
      { q: 'Nenne seltenere Ursachen einer Bewusstseinsstörung laut BPR.', a: ['hepatisches, thyreotoxisches, renales Syndrom', 'Intoxikation', 'Hypo- / Hyperthermie', 'Demenz, Psychose, Delir'] },
      { q: 'Was gilt, wenn eine Ursache gefunden ist?', a: ['eine weitere gleichzeitige Ursache ist nicht ausgeschlossen (z.B. Alkohol + Hypoglykämie), auch bei gebesserter Vigilanz'] }
    ]
  }
];
