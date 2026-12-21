/* Notfallmedizinische Schemata & Scores
 * Quelle: „Notfallmedizinische Schemata & Scores – Gesamtübersicht (SAA BPR 2025)“ (12 Seiten).
 * Kollisionsregel der Quelle: Bei Abweichungen gilt die SAA/BPR 2025 als verbindlicher Prüfungsstandard;
 * nachrangige Lehrbuchangaben sind als „nachrangig“ gekennzeichnet.
 *
 * Felder:
 *   id, name, kurz (Untertitel), s (Seite in der Quelle)
 *   anwendung   Anwendung & SAA/BPR-2025-Verknüpfung (Liste)
 *   tabellen    [{ titel, kopf:[…], zeilen:[[…], …] }]  (Zeile mit leerer 1. Zelle = gehört zur Zeile darüber)
 *   ergebnis    Ergebnisbedeutung (Liste)
 *   massnahmen  Maßnahmen (Liste)
 *   merke       Merkhilfen / Red Flags / Prüfungsfallen (Liste)
 *   fehlt       Hinweise, was in der Quelle nicht dokumentiert ist (Liste)
 *   karten      Karteikarten: [{ q:'Frage', a:['Antwort', '## Zwischenüberschrift', …] }]
 */
window.ET_SCORES_SOURCE = 'Notfallmedizinische Schemata & Scores – Gesamtübersicht (SAA BPR 2025)';
window.ET_SCORES = [
  {
    id: 'apgar', name: 'APGAR-Score', kurz: 'Anpassung und Vitalität des Neugeborenen', s: '1–2',
    anwendung: [
      'Schnelle, standardisierte Beurteilung der kardiorespiratorischen Anpassung und Vitalität von Neugeborenen 1, 5 und 10 Minuten nach der Geburt (bzw. Abnabelung).',
      'SAA/BPR 2025: direkt mit dem BPR Erstversorgung Neugeborener und dem Übergang in den BPR Reanimation Neugeborene (NLS) verknüpft.',
      'Nicht bei Frühgeborenen anwenden: Das Ergebnis hängt stark vom Entwicklungsstadium ab.',
      'Dient primär der Dokumentation der Anpassung, weder als prognostischer Marker noch als alleiniges Steuerungsinstrument für Maßnahmen.'
    ],
    tabellen: [{ titel: 'Wertung (SAA/BPR 2025)', kopf: ['Kategorie', '0 Punkte', '1 Punkt', '2 Punkte'], zeilen: [
      ['Atmung', 'fehlt', 'unregelmäßig', 'regelmäßig, kräftiges Schreien'],
      ['Puls', 'fehlt', '< 100/min', '> 100/min'],
      ['Grundtonus', 'schlaff', 'teilweise Beugung der Extremitäten', 'aktive Bewegung'],
      ['Aussehen', 'blass, zyanotisch', 'Stamm rosig, Extremitäten zyanotisch', 'rosig'],
      ['Reflexe', 'keine', 'Grimassieren', 'kräftiges Schreien, Niesen, Husten']
    ] }],
    ergebnis: [
      '7–10 Punkte: normal, gesund (nachrangig: teils 9–10 ideal, 7–8 noch normal)',
      '4–6 Punkte: mäßige Depression (nachrangig: eine Quelle fasst 4–7 zusammen)',
      '0–3 Punkte: schwere Depression (schwere kardiorespiratorische Depression mit peripherer Vasokonstriktion bei Hypoxämie)'
    ],
    massnahmen: [
      '7–10 Punkte: Abnabeln, Übergabe zur Mutter, engmaschige Überwachung',
      'Depression bzw. fehlendes Schreien: taktile Stimulation, sofortiges Abnabeln, bei anhaltender Beeinträchtigung direkter Übergang in den BPR Reanimation Neugeborene',
      'nachrangig (Lehrbuch): 4–7 Punkte intensive Untersuchung, O₂, Atemwegssicherung; 0–3 Punkte bzw. APGAR < 5 sofortige Reanimation'
    ],
    merke: [
      'Merkhilfe: Appearance (Aussehen), Pulse (Herzaktion), Grimace (Grimassieren beim Absaugen), Activity (Muskeltonus), Respiration (Atmung)',
      'Auch gesunde, reife Neugeborene haben unmittelbar postpartal noch zyanotische Extremitäten: typischer Höchstwert nach 1/5/10 min = 9/10/10'
    ],
    karten: [
      { q: 'Wann wird der APGAR-Score erhoben?', a: ['1, 5 und 10 Minuten nach der Geburt (bzw. Abnabelung)', 'nicht bei Frühgeborenen anwenden'] },
      { q: 'Mit welchen BPR ist der APGAR-Score in der SAA/BPR 2025 verknüpft?', a: ['BPR Erstversorgung Neugeborener', 'Übergang in den BPR Reanimation Neugeborene (NLS)'] },
      { q: 'Welche 5 Kategorien hat der APGAR-Score (SAA/BPR 2025)?', a: ['Atmung', 'Puls', 'Grundtonus', 'Aussehen', 'Reflexe', 'je 0–2 Punkte, Summe 0–10'] },
      { q: 'APGAR: Wie wird die Atmung bewertet?', a: ['0: fehlt', '1: unregelmäßig', '2: regelmäßig, kräftiges Schreien'] },
      { q: 'APGAR: Wie wird der Puls bewertet?', a: ['0: fehlt', '1: < 100/min', '2: > 100/min'] },
      { q: 'APGAR: Wie wird der Grundtonus bewertet?', a: ['0: schlaff', '1: teilweise Beugung der Extremitäten', '2: aktive Bewegung'] },
      { q: 'APGAR: Wie wird das Aussehen bewertet?', a: ['0: blass, zyanotisch', '1: Stamm rosig, Extremitäten zyanotisch', '2: rosig'] },
      { q: 'APGAR: Wie werden die Reflexe bewertet?', a: ['0: keine', '1: Grimassieren', '2: kräftiges Schreien, Niesen, Husten'] },
      { q: 'APGAR: Was bedeuten die Punktwerte (SAA/BPR 2025)?', a: ['7–10: normal, gesund', '4–6: mäßige Depression', '0–3: schwere Depression'] },
      { q: 'APGAR: Welche Maßnahmen bei 7–10 Punkten?', a: ['Abnabeln', 'Übergabe zur Mutter', 'engmaschige Überwachung'] },
      { q: 'APGAR: Welche Maßnahmen bei Depression bzw. fehlendem Schreien?', a: ['taktile Stimulation', 'sofortiges Abnabeln', 'bei anhaltender Beeinträchtigung: BPR Reanimation Neugeborene'] },
      { q: 'Typischer APGAR-Höchstwert eines gesunden reifen Neugeborenen nach 1 / 5 / 10 min?', a: ['9 / 10 / 10', 'unmittelbar postpartal sind die Extremitäten noch zyanotisch'] },
      { q: 'Wofür steht die Merkhilfe A-P-G-A-R?', a: ['Appearance – Aussehen', 'Pulse – Herzaktion', 'Grimace – Grimassieren', 'Activity – Muskeltonus', 'Respiration – Atmung'] }
    ]
  },
  {
    id: 'befast', name: 'BE-FAST-Schema', kurz: 'Schlaganfall-Screening & Zeitfenster', s: '2–4',
    anwendung: [
      'Im (c)ABCDE-Schema unter D – Disability zur raschen Früherkennung eines akuten Schlaganfalls bzw. zentralen neurologischen Defizits.',
      'SAA/BPR 2025: verbindlich im BPR Schlaganfall verankert.',
      'AWMF-S2e-Leitlinie „Akuttherapie des ischämischen Schlaganfalls“ (030-046): prähospitaler Einsatz etablierter Screening-Skalen empfohlen.',
      'Präklinisch keine sichere Unterscheidung zwischen Ischämie und Blutung: Vitalstabilisierung, symptomatische Therapie, minimaler Zeitverlust.'
    ],
    tabellen: [
      { titel: 'BE-FAST', kopf: ['Kürzel', 'Prüfung', 'Auffälliger Befund'], zeilen: [
        ['B – Balance', 'auf einer Linie gehen / auf einem Bein stehen', 'neue Gleichgewichts- / Koordinationsstörung (Links-/Rechtsneigung), oft mit Schwindel'],
        ['E – Eyes', 'gezielt nach akuten Sehstörungen fragen', 'Doppelbilder, unscharfes Sehen, plötzlicher einseitiger Sehverlust, Gesichtsfeldeinschränkung'],
        ['F – Face', 'lächeln lassen', 'Lähmung einer Gesichtshälfte, herabhängender Mundwinkel'],
        ['A – Arms', 'beide Arme nach vorn heben, Handflächen nach oben', 'ein Arm sinkt ab, dreht sich oder hängt tiefer'],
        ['S – Speech', 'einfachen Satz nachsprechen lassen', 'Worte nicht korrekt wiederholbar, undeutlich, verwaschen'],
        ['T – Time', 'exakten Symptombeginn („last seen normal“) erfragen', 'keine Zeit verlieren, Zeitfenster sichern']
      ] },
      { titel: 'Innerklinische Zeitfenster (AWMF 030-046 & AMBOSS)', kopf: ['Therapie', 'Regulär', 'Erweitert / unklar'], zeilen: [
        ['i.v.-Thrombolyse', 'bis 4,5 h nach Symptombeginn / letztem symptomfreien Zeitpunkt', '4,5–9 h bei Infarktkern-Penumbra-Mismatch (CT/MRT)'],
        ['Wake-up / unknown onset', 'bis 4,5 h nach Bemerken bei DWI-FLAIR-Mismatch', 'Lyse bei Penumbra-Nachweis erwägen; ohne Mismatch keine Lyse'],
        ['Mechanische Thrombektomie', 'bis 6 h (Zeit bis Leistenpunktion)', '6–24 h nach „last seen normal“ bei Großgefäßverschluss und rettbarem Gewebe (keine Altersgrenze > 80 J.)']
      ] }
    ],
    ergebnis: ['Eine numerische Punktewertung ist in den Quellen nicht dokumentiert.', 'Bereits eine Auffälligkeit begründet den dringenden Schlaganfallverdacht.'],
    massnahmen: [
      'Basisdiagnostik unter D: AVPU/GCS, Orientierung, Pupillen, pDMS / Kreuzgriff / Beinmotorik, SAMPLER, zeitnahe BZ-Messung',
      'BPR Basismaßnahmen, Atemwege sichern / ggf. beatmen, 30°-Oberkörperhochlagerung, i.v.-Zugang am nicht gelähmten Arm',
      'titrierende O₂-Gabe, Ziel-SpO₂ 94–98 %',
      'erst ab RRsys > 220 und / oder RRdia > 120 mmHg vorsichtig mit Urapidil auf 180–200 mmHg systolisch senken',
      'RRsys < 120 mmHg: 500 ml VEL (Cave Herzinsuffizienz); BZ < 60 mg/dl: 8–10 g Glucose i.v. (80–100 ml Glucose 10 %; BPR nennt 8–12 g); Temperatur > 38 °C: physikalisch senken',
      'Load-and-Go in eine Stroke Unit, frühzeitig RTH erwägen, Voranmeldung: Symptome, Beginn, Antikoagulation, Vorerkrankungen, Alter, Angehörigen-Telefonnummer'
    ],
    merke: [
      'Pflicht-Differenzialdiagnosen BPR Schlaganfall: Hypoglykämie, Hypovolämie, Epilepsie, Intoxikationen, Sepsis',
      'Red Flag: Werte ≤ 220/120 mmHg nicht senken (Erfordernishochdruck zur Penumbra-Perfusion)',
      'KI Urapidil: Überempfindlichkeit, nicht korrigierte Aortenisthmusstenose, Schwangerschaft, < 12 Jahre',
      'Auch jenseits von 4,5 h und beim Wake-up-Stroke höchste Eile (erweiterte Lyse bis 9 h, Thrombektomie bis 24 h)'
    ],
    fehlt: ['Eine numerische Punktewertung für BE-FAST ist in den Quellen nicht dokumentiert.'],
    karten: [
      { q: 'Wofür stehen die Buchstaben B-E-F-A-S-T?', a: ['Balance – Gleichgewicht', 'Eyes – Augen', 'Face – Gesicht', 'Arms – Arme', 'Speech – Sprache', 'Time – Zeit'] },
      { q: 'BE-FAST: Wie prüfst du „B“ und was ist auffällig?', a: ['auf einer Linie gehen / auf einem Bein stehen', 'auffällig: neue Gleichgewichts- / Koordinationsstörung, oft Schwindel'] },
      { q: 'BE-FAST: Wie prüfst du „E“ und was ist auffällig?', a: ['gezielt nach akuten Sehstörungen fragen', 'auffällig: Doppelbilder, unscharfes Sehen, einseitiger Sehverlust, Gesichtsfeldeinschränkung'] },
      { q: 'BE-FAST: Wie prüfst du „F“, „A“ und „S“?', a: ['F: lächeln lassen (hängender Mundwinkel?)', 'A: beide Arme heben, Handflächen nach oben (Absinken?)', 'S: Satz nachsprechen (verwaschen, falsche Worte?)'] },
      { q: 'BE-FAST: Was ist bei „T“ zu tun?', a: ['exakten Symptombeginn bzw. „last seen normal“ erfragen', 'Zeitfenster sichern, keine Zeit verlieren'] },
      { q: 'Ab wann gilt BE-FAST als positiv?', a: ['bereits eine Auffälligkeit = dringender Schlaganfallverdacht', 'keine Punktewertung dokumentiert'] },
      { q: 'Pflicht-Differenzialdiagnosen im BPR Schlaganfall?', a: ['Hypoglykämie', 'Hypovolämie', 'Epilepsie', 'Intoxikationen', 'Sepsis'] },
      { q: 'Schlaganfall: Ab welchem Blutdruck wird gesenkt, womit und auf welchen Zielwert?', a: ['erst ab RRsys > 220 und / oder RRdia > 120 mmHg', 'Urapidil i.v.', 'Ziel 180–200 mmHg systolisch', 'Werte ≤ 220/120 nicht senken (Penumbra)'] },
      { q: 'Schlaganfall: Ziel-SpO₂, Lagerung, Zugang?', a: ['Ziel-SpO₂ 94–98 %, titrierend', '30°-Oberkörperhochlagerung', 'i.v.-Zugang am nicht gelähmten Arm'] },
      { q: 'Schlaganfall: Maßnahmen bei RRsys < 120 mmHg, BZ < 60 mg/dl, Temperatur > 38 °C?', a: ['RRsys < 120: 500 ml VEL (Cave Herzinsuffizienz)', 'BZ < 60: 8–10 g Glucose i.v. (80–100 ml G10 %; BPR nennt 8–12 g)', '> 38 °C: physikalische Temperatursenkung'] },
      { q: 'Was gehört in die Voranmeldung an die Stroke Unit?', a: ['Symptome', 'Symptombeginn / „last seen normal“', 'Vormedikation, v.a. Antikoagulation', 'Vorerkrankungen, Alter', 'Kontakt / Telefonnummer der Angehörigen'] },
      { q: 'Zeitfenster i.v.-Thrombolyse?', a: ['regulär bis 4,5 h nach Symptombeginn', 'erweitert 4,5–9 h bei Infarktkern-Penumbra-Mismatch', 'Wake-up-Stroke: bis 4,5 h nach Bemerken bei DWI-FLAIR-Mismatch'] },
      { q: 'Zeitfenster mechanische Thrombektomie?', a: ['regulär bis 6 h (bis Leistenpunktion)', '6–24 h nach „last seen normal“ bei Großgefäßverschluss und rettbarem Gewebe'] }
    ]
  },
  {
    id: 'gcs', name: 'GCS (Glasgow Coma Scale) & Kinder-GCS', kurz: 'Bewusstseinszustand, 3–15 Punkte', s: '3–5',
    anwendung: [
      'Unter D – Disability: Bewusstseinszustand standardisiert quantifizieren, im Verlauf beobachten, eindeutig übergeben.',
      'Kinder < 36 Monate: modifizierte Kinder-GCS (PGCS).',
      'SAA/BPR 2025: BPR Bewusstseinsstörung, <c>ABCDE – Instabilitäten, SHT-Einteilung (BPR Polytrauma), BPR Sepsis (qSOFA: GCS < 15), BPR Einwilligungsfähigkeit (GCS < 15); GCS 15 ist Voraussetzung der NEXUS-Kriterien.'
    ],
    tabellen: [{ titel: 'Wertung (SAA/BPR 2025)', kopf: ['Kategorie', 'Erwachsene', 'Kinder < 36 Monate', 'Pkt.'], zeilen: [
      ['Augen öffnen', 'spontan', 'spontan', '4'], ['', 'auf Aufforderung', 'auf Schreien', '3'], ['', 'auf Schmerzreiz', 'auf Schmerzreiz', '2'], ['', 'keine Reaktion', 'keine Reaktion', '1'],
      ['Verbale Antwort', 'kommunikationsfähig, orientiert', 'Plappern, Brabbeln', '5'], ['', 'kommunikationsfähig, desorientiert', 'Schreien, aber tröstbar', '4'], ['', 'inadäquate Äußerung / Wortsalat', 'Schreien, untröstbar', '3'], ['', 'unverständliche Laute', 'Stöhnen, unverständliche Laute', '2'], ['', 'keine Reaktion', 'keine Reaktion', '1'],
      ['Motorische Antwort', 'auf Aufforderung', 'spontane Bewegungen', '6'], ['', 'auf Schmerzreiz gezielt', 'auf Schmerzreiz gezielt', '5'], ['', 'normale Beugeabwehr (ungezielt)', 'normale Beugeabwehr', '4'], ['', 'Beugesynergismen', 'abnorme Abwehr', '3'], ['', 'Strecksynergismen', 'Strecksynergismen', '2'], ['', 'keine Reaktion', 'keine Reaktion', '1']
    ] }],
    ergebnis: [
      '15 Punkte: normaler Wachzustand; Minimum 3 Punkte',
      '< 15 Punkte: Vigilanzminderung / eingeschränkter mentaler Status (relevant für qSOFA, Einwilligungsfähigkeit, NEXUS)',
      'SHT (SAA/BPR 2025 verbindlich): 15–13 leicht, 12–9 mittelschwer, 8–3 schwer (nachrangig: „Notfallsanitäter Heute“ 8–12 / 3–7)',
      'Red Flag GCS ≤ 8: schwere Bewusstseinsstörung mit drohendem / manifestem Verlust der Schutzreflexe, akute Lebensgefahr'
    ],
    massnahmen: [
      'BPR Basismaßnahmen und systematische <c>ABCDE-Sicherung',
      'Fremdkörper / Atemwegsverlegung: SAA Laryngoskopie / Magillzange; Aspiration: SAA endobronchiales Absaugen',
      'stabile Seitenlage, sofern Atmung und Kreislauf es zulassen',
      'Pupillen, neurologische Prüfung, zeitnahe BZ-Messung, engmaschige Verlaufskontrolle',
      'Ursachen abklären: hämodynamisch (z.B. instabile Bradykardie), neurologisch, metabolisch, psychiatrisch, toxisch',
      'Bewusstlos nach Trauma: bis zum Ausschluss von einer Wirbelsäulenverletzung ausgehen (S3 Polytrauma 1.7.2)'
    ],
    karten: [
      { q: 'Welche drei Kategorien hat die GCS und wie viele Punkte jeweils?', a: ['Augen öffnen: 1–4', 'beste verbale Antwort: 1–5', 'beste motorische Antwort: 1–6', 'Summe 3–15'] },
      { q: 'GCS: Wie wird das Augenöffnen bewertet?', a: ['4: spontan', '3: auf Aufforderung', '2: auf Schmerzreiz', '1: keine Reaktion'] },
      { q: 'GCS Erwachsene: Wie wird die verbale Antwort bewertet?', a: ['5: kommunikationsfähig, orientiert', '4: kommunikationsfähig, desorientiert', '3: inadäquate Äußerung / Wortsalat', '2: unverständliche Laute', '1: keine Reaktion'] },
      { q: 'GCS Erwachsene: Wie wird die motorische Antwort bewertet?', a: ['6: auf Aufforderung', '5: auf Schmerzreiz gezielt', '4: normale Beugeabwehr (ungezielt)', '3: Beugesynergismen', '2: Strecksynergismen', '1: keine Reaktion'] },
      { q: 'Kinder-GCS (< 36 Monate): verbale Antwort?', a: ['5: Plappern, Brabbeln', '4: Schreien, aber tröstbar', '3: Schreien, untröstbar', '2: Stöhnen / unverständliche Laute', '1: keine Reaktion'] },
      { q: 'Kinder-GCS: Was ist anders bei Augen und Motorik?', a: ['Augen 3 Punkte: auf Schreien (statt auf Aufforderung)', 'Motorik 6: spontane Bewegungen', 'Motorik 3: abnorme Abwehr'] },
      { q: 'SHT-Schweregrade nach GCS (SAA/BPR 2025)?', a: ['15–13: leichtes SHT', '12–9: mittelschweres SHT', '8–3: schweres SHT', 'nicht 8–12 / 3–7 (nachrangig)'] },
      { q: 'Was bedeutet GCS ≤ 8?', a: ['schwere Bewusstseinsstörung', 'drohender / manifester Verlust der Schutzreflexe', 'akute Lebensgefahr'] },
      { q: 'Wo ist GCS < 15 in der SAA/BPR 2025 relevant?', a: ['qSOFA (BPR Sepsis)', 'Einwilligungsfähigkeit', 'NEXUS setzt GCS 15 voraus'] },
      { q: 'Maßnahmen bei Bewusstseinsstörung (BPR)?', a: ['<c>ABCDE-Sicherung', 'Laryngoskopie / Magillzange bzw. endobronchiales Absaugen bei Bedarf', 'stabile Seitenlage, wenn A und C es zulassen', 'Pupillen, Neurologie, BZ, Verlauf', 'Ursachen: hämodynamisch, neurologisch, metabolisch, psychiatrisch, toxisch'] },
      { q: 'Bewusstlos nach Trauma: Wovon gehst du aus?', a: ['bis zum Beweis des Gegenteils von einer Wirbelsäulenverletzung (S3 Polytrauma 1.7.2)'] }
    ]
  },
  {
    id: 'news2', name: 'NEWS2-Score', kurz: 'National Early Warning Score 2 · Sepsis-Screening', s: '5–6',
    anwendung: [
      'Royal College of Physicians 2017: Erkrankungsschwere, Behandlungsdringlichkeit, 24-h-Mortalität, sensitives Sepsis-Screening.',
      'SAA/BPR 2025: verbindlich im BPR Sepsis (Abzweig BPR Dehydratation).',
      'Höhere Sensitivität als qSOFA; eigene SpO₂-Skala 2 für gesichertes hyperkapnisches Atemversagen.'
    ],
    tabellen: [{ titel: 'Wertung (SpO₂-Skala 1, Standardpatient)', kopf: ['Parameter', '3', '2', '1', '0', '1', '2', '3'], zeilen: [
      ['Atemfrequenz /min', '≤ 8', '–', '9–11', '12–20', '–', '21–24', '≥ 25'],
      ['SpO₂ Skala 1 (%)', '≤ 91', '92–93', '94–95', '≥ 96', '–', '–', '–'],
      ['Supplementärer O₂', '–', 'ja', '–', 'Raumluft', '–', '–', '–'],
      ['Temperatur (°C)', '≤ 35,0', '–', '35,1–36,0', '36,1–38,0', '38,1–39,0', '≥ 39,1', '–'],
      ['RRsys (mmHg)', '≤ 90', '91–100', '101–110', '111–219', '–', '–', '≥ 220'],
      ['Herzfrequenz /min', '≤ 40', '–', '41–50', '51–90', '91–110', '111–130', '≥ 131'],
      ['Bewusstsein (ACVPU)', '–', '–', '–', 'Alert', '–', '–', 'C / V / P / U']
    ] }],
    ergebnis: [
      '≤ 4 Punkte: leichtes Risiko für eine Sepsis mit schwerem Verlauf',
      '5–6 Punkte: moderates Risiko (Trigger BPR Sepsis: NEWS2 ≥ 5 und / oder qSOFA ≥ 2)',
      '≥ 7 Punkte: hohes Risiko (Red Flag)',
      'Sonderregel: 3 Punkte in einer einzelnen Kategorie = unabhängig von der Summe mindestens moderates Risiko'
    ],
    massnahmen: [
      'Bei positivem Screening zwei Fragen: (1) Sepsis wahrscheinlichste Ursache? (2) Dehydratation als Ursache unwahrscheinlich? (sonst BPR Dehydratation)',
      'Infektzeichen: Fieber > 38 °C (nicht zwingend!), Husten / grippal, Petechien / Erysipel, Erbrechen / Diarrhoe, Harnwegsinfekt, Meningitis',
      'BPR Basismaßnahmen, SAA Sauerstoff (Ziel-SpO₂ 92–96 %), i.v.-Zugang, SAA VEL (Ziel-MAP ≥ 65 mmHg)',
      'frühzeitige Voranmeldung (Übergabe nach SBAR), Transport, kontinuierliche Re-Evaluation'
    ],
    merke: [
      'Prüfungsverbindlich: HF 91–110/min = 1 Punkt (abweichende Lehrbuchgrenze 91–100 ist nachrangig)',
      'Supplementärer Sauerstoff zählt +2 Punkte',
      'Jede neue Verwirrtheit (C) bzw. V, P, U = 3 Punkte'
    ],
    fehlt: ['Die exakten Grenzwerte der SpO₂-Skala 2 und die innerklinischen Monitoring-Intervalle sind in den Quellen nicht vollständig dokumentiert.'],
    karten: [
      { q: 'Welche 7 Parameter bewertet der NEWS2?', a: ['Atemfrequenz', 'SpO₂', 'supplementärer Sauerstoff', 'Temperatur', 'systolischer Blutdruck', 'Herzfrequenz', 'Bewusstsein (ACVPU)'] },
      { q: 'NEWS2: Punkte für die Atemfrequenz?', a: ['≤ 8: 3', '9–11: 1', '12–20: 0', '21–24: 2', '≥ 25: 3'] },
      { q: 'NEWS2: Punkte für SpO₂ (Skala 1) und Sauerstoffgabe?', a: ['≤ 91 %: 3', '92–93 %: 2', '94–95 %: 1', '≥ 96 %: 0', 'Sauerstoffgabe: +2'] },
      { q: 'NEWS2: Punkte für die Temperatur?', a: ['≤ 35,0 °C: 3', '35,1–36,0: 1', '36,1–38,0: 0', '38,1–39,0: 1', '≥ 39,1: 2'] },
      { q: 'NEWS2: Punkte für den systolischen Blutdruck?', a: ['≤ 90: 3', '91–100: 2', '101–110: 1', '111–219: 0', '≥ 220: 3'] },
      { q: 'NEWS2: Punkte für die Herzfrequenz?', a: ['≤ 40: 3', '41–50: 1', '51–90: 0', '91–110: 1', '111–130: 2', '≥ 131: 3'] },
      { q: 'NEWS2: Punkte für das Bewusstsein?', a: ['Alert: 0', 'C / V / P / U (neue Verwirrtheit, Reaktion auf Ansprache / Schmerz, keine Reaktion): 3'] },
      { q: 'NEWS2: Was bedeuten die Summenwerte (SAA/BPR 2025)?', a: ['≤ 4: leichtes Risiko', '5–6: moderates Risiko', '≥ 7: hohes Risiko'] },
      { q: 'NEWS2: Welche Sonderregel gilt?', a: ['3 Punkte in einer einzelnen Kategorie = mindestens moderates Risiko, unabhängig von der Summe'] },
      { q: 'Ab welchen Werten wird der BPR Sepsis ausgelöst?', a: ['NEWS2 ≥ 5 und / oder qSOFA ≥ 2'] },
      { q: 'BPR Sepsis: Welche zwei Fragen nach positivem Screening?', a: ['Sepsis wahrscheinlichste Ursache?', 'Dehydratation als Ursache unwahrscheinlich? (sonst BPR Dehydratation)'] },
      { q: 'BPR Sepsis: Zielwerte für Sauerstoff und Kreislauf?', a: ['Ziel-SpO₂ 92–96 %', 'Ziel-MAP ≥ 65 mmHg (VEL)'] }
    ]
  },
  {
    id: 'nexus', name: 'NEXUS-Kriterien & S3 Polytrauma 1.7', kurz: 'Wirbelsäulenimmobilisation nach Trauma', s: '6–7',
    anwendung: [
      'NEXUS (National Emergency X-Radiography Utilization Study; Studienname, keine Merkhilfe): Entscheidung, ob auf HWS- bzw. Ganzkörperimmobilisation verzichtet werden kann.',
      'Sensitivität 95 %, negativer Vorhersagewert 99,5 %; Übertragung auf BWS/LWS gerechtfertigt.',
      'NEXUS ist kein eigener Score in der SAA/BPR 2025. Das Wirbelsäulentrauma ist im BPR <c>ABCDE – Instabilitäten (A: HWS-Immobilisation), im BPR Polytrauma und in der SAA Achsengerechte Immobilisation verankert; verbindlich ist Abschnitt 1.7 der S3-Leitlinie Polytrauma (AWMF 187-023).'
    ],
    tabellen: [{ titel: 'NEXUS-Kriterien', kopf: ['Nr.', 'Kriterium', 'Antwort'], zeilen: [
      ['1', 'kein Druckschmerz über der Mittellinie der HWS (kein Muskelhartspann)', 'Ja / Nein'],
      ['2', 'kein fokal-neurologisches Defizit', 'Ja / Nein'],
      ['3', 'keine Bewusstseinsstörung (GCS = 15)', 'Ja / Nein'],
      ['4', 'kein Hinweis auf Intoxikation', 'Ja / Nein'],
      ['5', 'keine schwere, ablenkende Verletzung (z.B. Extremitätentrauma)', 'Ja / Nein']
    ] }],
    ergebnis: [
      'Alle 5 Kriterien „Ja“: HWS-Verletzung unwahrscheinlich, auf Immobilisation kann verzichtet werden',
      'Mindestens 1× „Nein“ (oder bewusstlos): HWS- bzw. Ganzkörperimmobilisation indiziert (nicht zwingend starrer Kragen; auch Gurte mit Headblocks / Vakuummatratze)'
    ],
    massnahmen: [
      'S3 1.7.1 / 1.7.2 (A): gezielte Untersuchung inkl. Wirbelsäule und pDMS; bewusstlos = bis zum Beweis des Gegenteils Wirbelsäulenverletzung',
      'S3 1.7.3 / 1.7.4 (GPP): HWS vor technischer Rettung immobilisieren, Ausnahme Sofortrettung (Feuer, Explosion); Transport schonend und schmerzfrei',
      'S3 1.7.5 (B): neurologische Ausfälle + vermutete WS-Verletzung → Traumazentrum mit Wirbelsäulenchirurgie',
      'Intubation: manuelle In-line-Stabilisation bei temporärer Öffnung der HWS-Schiene',
      'Hämorrhagischer Schock + SHT (GCS < 9) und / oder spinales Trauma mit Neurologie: Ziel-MAP ca. 85 mmHg'
    ],
    merke: [
      'Red Flag: Starrer Kragen kann bei schwerem SHT den Hirndruck (ICP) steigern → zurückhaltend, Alternativen',
      'SAA Achsengerechte Immobilisation: bei absoluter Intoleranz des Patienten kontraindiziert (kein Erzwingen)',
      'Stets engmaschige pDMS- und Schmerzkontrolle'
    ],
    karten: [
      { q: 'Wofür werden die NEXUS-Kriterien verwendet?', a: ['Entscheidung, ob nach Trauma auf eine HWS- bzw. Ganzkörperimmobilisation verzichtet werden kann'] },
      { q: 'Nenne die 5 NEXUS-Kriterien.', a: ['kein Druckschmerz über der HWS-Mittellinie', 'kein fokal-neurologisches Defizit', 'keine Bewusstseinsstörung (GCS 15)', 'kein Hinweis auf Intoxikation', 'keine ablenkende schwere Verletzung'] },
      { q: 'NEXUS: Wann darf auf die Immobilisation verzichtet werden?', a: ['wenn alle 5 Kriterien erfüllt sind („Ja“)', 'bei mindestens einem „Nein“ oder Bewusstlosigkeit: Immobilisation'] },
      { q: 'NEXUS: Sensitivität und negativer Vorhersagewert?', a: ['Sensitivität 95 %', 'negativer Vorhersagewert 99,5 %'] },
      { q: 'Ist NEXUS ein eigener Score in der SAA/BPR 2025?', a: ['nein', 'WS-Trauma: BPR <c>ABCDE – Instabilitäten, BPR Polytrauma, SAA Achsengerechte Immobilisation', 'verbindlich: S3-Leitlinie Polytrauma Abschnitt 1.7'] },
      { q: 'S3 Polytrauma 1.7: Wovon gehst du beim bewusstlosen Traumapatienten aus?', a: ['bis zum Beweis des Gegenteils von einer Wirbelsäulenverletzung'] },
      { q: 'S3 1.7: Wann darf die HWS-Immobilisation vor der Rettung entfallen?', a: ['bei Sofortrettung, z.B. Feuer- oder Explosionsgefahr'] },
      { q: 'Welchen Ziel-MAP bei hämorrhagischem Schock mit SHT (GCS < 9) oder spinalem Trauma mit Neurologie?', a: ['ca. 85 mmHg'] },
      { q: 'Red Flags bei der HWS-Immobilisation?', a: ['starrer Kragen kann bei schwerem SHT den ICP erhöhen', 'absolute Intoleranz des Patienten = Kontraindikation, nicht erzwingen'] }
    ]
  },
  {
    id: 'qsofa', name: 'qSOFA-Score', kurz: 'quick Sepsis-related Organ Failure Assessment', s: '7–8',
    anwendung: [
      'Präklinische, laborfreie Kurzform des SOFA-Scores (6 Organsysteme: Lunge, ZNS, Kreislauf, Niere, Leber, Gerinnung; sepsisdefinierend ab Anstieg ≥ 2).',
      'SAA/BPR 2025: im BPR Sepsis verankert.',
      'Voraussetzung: klinischer Verdacht auf eine Infektion.'
    ],
    tabellen: [{ titel: 'Kriterien (SAA/BPR 2025)', kopf: ['Kriterium', 'Grenzwert', 'Punkte'], zeilen: [
      ['1', 'systolischer Blutdruck ≤ 100 mmHg (Flowchart-Vorderseite: < 100)', '1'],
      ['2', 'Atemfrequenz ≥ 22/min (Flowchart-Vorderseite: > 22)', '1'],
      ['3', 'eingeschränkter mentaler Status: GCS < 15 (Desorientiertheit, Verwirrtheit, Unruhe, Delir)', '1']
    ] }],
    ergebnis: [
      '≥ 2 Punkte bei Infektionsverdacht: hohes Risiko für schweren Verlauf oder Tod (Validierung: 24 % der Fälle, aber 70 % aller Todesfälle)',
      '< 2 Punkte: schließt eine Sepsis nicht aus! qSOFA nicht als alleiniges Screening (NEWS2 ist sensitiver)'
    ],
    massnahmen: [
      'gemeinsam mit „und / oder NEWS2 ≥ 5“ Einstieg in den BPR Sepsis',
      'BPR Basismaßnahmen, SAA Sauerstoff (Ziel-SpO₂ 92–96 %), i.v.-Zugang, angepasste VEL (Ziel-MAP ≥ 65 mmHg) nach Ausschluss reiner Dehydratation',
      'Voranmeldung und Transport in die Notaufnahme (klinisch: SOFA, BGA / Laktat, Blutbild, Gerinnung, PCT, ggf. Vasopressoren)'
    ],
    merke: [
      'Prüfungsfalle: Nach SAA/BPR 2025 zählt bereits GCS < 15 (also GCS 14), nicht erst ≤ 13 wie in manchen Lehrbüchern',
      'Maßgeblich sind ≤ 100 mmHg und ≥ 22/min (kleine Abweichung zwischen Vorder- und Rückseite des BPR kennen)',
      'Fehlendes Fieber schließt eine Sepsis nie aus'
    ],
    karten: [
      { q: 'Nenne die 3 qSOFA-Kriterien (SAA/BPR 2025).', a: ['RRsys ≤ 100 mmHg', 'Atemfrequenz ≥ 22/min', 'eingeschränkter mentaler Status (GCS < 15)', 'je 1 Punkt'] },
      { q: 'qSOFA: Ab welcher GCS gibt es den Punkt für den mentalen Status?', a: ['bei GCS < 15, also schon bei 14', 'nicht erst ≤ 13 (nachrangige Lehrbuchangabe)'] },
      { q: 'qSOFA: Was bedeuten ≥ 2 Punkte?', a: ['bei Infektionsverdacht hohes Risiko für schweren Verlauf oder Tod', 'Validierung: 24 % der Fälle, 70 % aller Todesfälle'] },
      { q: 'qSOFA: Was bedeuten < 2 Punkte?', a: ['Sepsis ist nicht ausgeschlossen', 'qSOFA nicht als alleiniges Screening, NEWS2 ist sensitiver'] },
      { q: 'Welche Voraussetzung hat der qSOFA?', a: ['klinischer Verdacht auf eine Infektion'] },
      { q: 'Welche Organsysteme erfasst der vollständige SOFA-Score?', a: ['Lunge (PaO₂/FiO₂)', 'ZNS (GCS)', 'Kreislauf (MAP, Vasopressoren)', 'Niere (Kreatinin, Diurese)', 'Leber (Bilirubin)', 'Gerinnung (Thrombozyten)'] },
      { q: 'Maßnahmen bei positivem qSOFA (BPR Sepsis)?', a: ['Basismaßnahmen', 'O₂ mit Ziel-SpO₂ 92–96 %', 'i.v.-Zugang, VEL mit Ziel-MAP ≥ 65 mmHg', 'Voranmeldung, Transport'] }
    ]
  },
  {
    id: 'spesi', name: 'sPESI', kurz: 'simplified Pulmonary Embolism Severity Index', s: '8–9',
    anwendung: [
      'Risikoabschätzung der 30-Tage-Mortalität bei hämodynamisch stabilen Patienten mit Verdacht auf oder gesicherter Lungenarterienembolie.',
      'SAA/BPR 2025: im BPR Lungenarterienembolie das zweite verbindliche Kriterium neben dem Wells-Score (LAE) für die i.v.-Heparingabe durch NotSan.'
    ],
    tabellen: [{ titel: 'Kriterien (SAA/BPR 2025)', kopf: ['Kriterium', 'Punkte', 'Hinweis'], zeilen: [
      ['Alter > 80 Jahre', '1', 'übereinstimmend'],
      ['Krebserkrankung / aktive Malignomerkrankung', '1', 'übereinstimmend'],
      ['Herzfrequenz ≥ 110/min', '1', 'AMBOSS nennt ≥ 100 (nachrangig) – verbindlich ≥ 110'],
      ['RRsys < 100 mmHg', '1', 'übereinstimmend'],
      ['SpO₂ < 90 % (Raumluft)', '1', 'übereinstimmend'],
      ['chron. Herzinsuffizienz und / oder chron. Lungenerkrankung', '1', 'beide zusammen = nur 1 Punkt']
    ] }],
    ergebnis: [
      '0 Punkte: niedriges Risiko, 30-Tage-Mortalität ca. 1 % (kein Trigger für NotSan-Heparin)',
      '≥ 1 Punkt: erhöhtes (mindestens intermediäres) Risiko, 30-Tage-Mortalität 10,5 % (nachrangig AMBOSS: ca. 11 %)',
      'Cave: sPESI 0 schließt eine Rechtsherzdysfunktion oder erhöhtes Troponin nicht aus'
    ],
    massnahmen: [
      'BPR Basismaßnahmen, bedarfsgerechte (bei Hypoxie hochdosierte) O₂-Gabe, i.v.-Zugang, 12-Kanal-EKG, ggf. NIV, ggf. Analgesie',
      'Nur bei Wells (LAE) ≥ 5 UND sPESI ≥ 1: einmalig 5.000 I.E. Heparin i.v. (SAA Heparin, keine Repetition)',
      'im Zweifel, bei Kontraindikationen oder Instabilität: Notarzt (Sonografie / Echo)',
      'innerklinisch: stabil → CT-Angiografie; instabil → Echokardiografie'
    ],
    merke: [
      'EKG-Rechtsherzbelastungszeichen (Rechtslagetyp, SIQIII, P pulmonale, T negativ V1–V3) sind möglich, aber nicht beweisend',
      'Absolute KI Heparin: Unverträglichkeit, HIT, erhöhte Blutungsgefahr, große OP / schweres Trauma / ZNS- oder Augen-OP < 4 Wochen, akute zerebrovaskuläre Erkrankung, GI- / urogenitale Blutung, Ulkus, akutes Aortensyndrom, unkontrollierbare schwere Hypertonie, therapeutische Antikoagulation (Ausnahme BPR ACS)',
      'Relative KI: Schwangerschaft. UAW: allergische Reaktion, Blutung, HIT'
    ],
    karten: [
      { q: 'Nenne die 6 sPESI-Kriterien.', a: ['Alter > 80 Jahre', 'Krebserkrankung', 'Herzfrequenz ≥ 110/min', 'RRsys < 100 mmHg', 'SpO₂ < 90 %', 'chronische Herzinsuffizienz und / oder Lungenerkrankung', 'je 1 Punkt'] },
      { q: 'sPESI: Welche Herzfrequenz-Grenze gilt nach SAA/BPR 2025?', a: ['≥ 110/min', 'nicht ≥ 100/min (AMBOSS, nachrangig)', 'HF 105 ohne weitere Punkte → kein Heparin'] },
      { q: 'sPESI: Wie viele Punkte bei Herzinsuffizienz UND COPD?', a: ['nur 1 Punkt'] },
      { q: 'sPESI: 30-Tage-Mortalität bei 0 bzw. ≥ 1 Punkt?', a: ['0 Punkte: ca. 1 %', '≥ 1 Punkt: 10,5 %'] },
      { q: 'Wann darf NotSan bei V.a. LAE Heparin geben?', a: ['Wells-Score (LAE) ≥ 5 UND sPESI ≥ 1', '5.000 I.E. i.v. einmalig, keine Repetition', 'Kontraindikationen streng prüfen'] },
      { q: 'Was schließt ein sPESI von 0 nicht aus?', a: ['eine relevante Rechtsherzdysfunktion', 'erhöhte Troponinwerte'] },
      { q: 'Absolute Kontraindikationen für Heparin (SAA)?', a: ['Unverträglichkeit, HIT', 'erhöhte Blutungsgefahr (Leber-/Niereninsuffizienz, Thrombozytopenie)', 'große OP, schweres Trauma, ZNS-/Augen-OP < 4 Wochen', 'akute zerebrovaskuläre Erkrankung', 'GI- / urogenitale Blutung, Ulkus', 'akutes Aortensyndrom', 'unkontrollierbare schwere Hypertonie', 'therapeutische Antikoagulation (außer BPR ACS)'] },
      { q: 'Welche EKG-Zeichen können auf eine LAE hinweisen?', a: ['Rechtslagetyp', 'SI-QIII-Typ', 'P pulmonale', 'T-Negativierungen V1–V3', 'nicht beweisend'] }
    ]
  },
  {
    id: 'wells', name: 'Wells-Score (LAE)', kurz: 'Wahrscheinlichkeit einer Lungenembolie', s: '9–10',
    anwendung: [
      'Klinische Vortestwahrscheinlichkeit einer Lungenarterienembolie.',
      'SAA/BPR 2025: Originalversion (Wells I) verbindlich im BPR Lungenarterienembolie.',
      'Nicht mit dem Wells-Score für TVT verwechseln.'
    ],
    tabellen: [{ titel: 'Kriterien', kopf: ['Kriterium', 'SAA/BPR (Wells I)', 'Kurzform (Wells II, nachrangig)'], zeilen: [
      ['klinische Zeichen einer TVT', '3', '1'],
      ['alternative Diagnose unwahrscheinlicher', '3', '1'],
      ['frühere LAE oder TVT', '1,5', '1'],
      ['frische OP oder Immobilisation (letzter Monat)', '1,5', '1'],
      ['Herzfrequenz > 100/min', '1,5', '1'],
      ['aktive Tumorerkrankung', '1', '1'],
      ['Hämoptyse', '1', '1']
    ] }],
    ergebnis: [
      '< 5 Punkte: LAE unwahrscheinlich',
      '≥ 5 Punkte: LAE wahrscheinlich',
      'nachrangig Wells II: 0–1 unwahrscheinlich, ≥ 2 wahrscheinlich'
    ],
    massnahmen: [
      'mit sPESI ≥ 1: 5.000 I.E. Heparin i.v. (SAA Heparin, keine Repetition, KI prüfen)',
      'innerklinisch: bei geringer Wahrscheinlichkeit D-Dimere (negativ = Ausschluss), sonst CT-Angiografie bzw. Echo bei Instabilität'
    ],
    merke: [
      'Kombipflicht: Wells ≥ 5 allein genügt nicht, erst zusammen mit sPESI ≥ 1',
      'Vor Heparin ausschließen: akutes Aortensyndrom, frische OP / Trauma < 4 Wochen, HIT, therapeutische Antikoagulation',
      'Punktelogik nie mit Wells TVT vermischen (LAE: 3 / 1,5 / 1, Cut-off ≥ 5)'
    ],
    karten: [
      { q: 'Welche Kriterien geben im Wells-Score (LAE) je 3 Punkte?', a: ['klinische Zeichen einer TVT', 'alternative Diagnose unwahrscheinlicher als LAE'] },
      { q: 'Welche Kriterien geben im Wells-Score (LAE) je 1,5 Punkte?', a: ['frühere LAE oder TVT', 'frische OP oder Immobilisation', 'Herzfrequenz > 100/min'] },
      { q: 'Welche Kriterien geben im Wells-Score (LAE) je 1 Punkt?', a: ['aktive Tumorerkrankung', 'Hämoptyse'] },
      { q: 'Wells (LAE): Ab wie vielen Punkten ist eine LAE wahrscheinlich?', a: ['ab 5 Punkten (Wells I, SAA/BPR 2025)', 'nachrangig Wells II: ab 2 Punkten'] },
      { q: 'Welche Version des Wells-Scores gilt in der SAA/BPR 2025?', a: ['die Originalversion Wells I', 'Wells II nur nachrangig'] },
      { q: 'Reicht Wells ≥ 5 allein für Heparin durch NotSan?', a: ['nein', 'zusätzlich sPESI ≥ 1 nötig', 'dann 5.000 I.E. i.v. einmalig'] },
      { q: 'Wells (LAE): Wie geht es innerklinisch weiter?', a: ['geringe Wahrscheinlichkeit: D-Dimere (negativ = Ausschluss)', 'sonst CT-Angiografie, bei Instabilität Echokardiografie'] }
    ]
  },
  {
    id: 'wellstvt', name: 'Wells-Score (TVT)', kurz: 'Wahrscheinlichkeit einer tiefen Beinvenenthrombose', s: '10',
    anwendung: [
      'Klinische Vortestwahrscheinlichkeit einer tiefen Beinvenenthrombose für den innerklinischen Diagnosepfad.',
      'Ein eigener BPR für die isolierte TVT ist in der SAA/BPR 2025 nicht dokumentiert.'
    ],
    tabellen: [{ titel: 'Kriterien (AWMF / AMBOSS & Lehrbuch)', kopf: ['Kriterium', 'Punkte'], zeilen: [
      ['aktive Tumorerkrankung', '+1'],
      ['Ruhigstellung eines Beines (gelenküberschreitender Verband) oder Parese', '+1'],
      ['Bettruhe ≥ 3 Tage oder große OP in den letzten 3 Monaten', '+1'],
      ['Druckschmerz / Verhärtung entlang der tiefen Venen', '+1'],
      ['Schwellung des gesamten Beines', '+1'],
      ['Unterschenkelschwellung ≥ 3 cm Umfangsdifferenz', '+1'],
      ['einseitiges eindrückbares Ödem', '+1'],
      ['prominente, nicht-variköse oberflächliche Kollateralvenen', '+1'],
      ['frühere dokumentierte TVT', '+1'],
      ['alternative Diagnose mindestens ebenso wahrscheinlich', '−2']
    ] }],
    ergebnis: [
      '2-stufig: 0–1 Punkt niedrige, ≥ 2 Punkte hohe Wahrscheinlichkeit',
      '3-stufig: ≤ 0 niedrig (ca. 5 %), 1–2 mittel (ca. 17 %), ≥ 3 hoch (ca. 53 %)'
    ],
    massnahmen: [
      'präklinisch: Zeichen einer Lungenembolie (BPR LAE) und einer akuten arteriellen Ischämie („6 P“, Phlegmasia coerulea dolens) ausschließen',
      'bei akutem peripherem Arterienverschluss: BPR arterieller Verschluss (i.v.-Zugang, Heparin, Tieflagerung, Immobilisation)',
      'innerklinisch: D-Dimere / weitere Abklärung'
    ],
    merke: [
      'Phlegmasia coerulea dolens: Letalität ca. 10 %, bei Gangrän bis 50 %',
      'Nicht mit dem Wells-Score (LAE) vermischen: TVT +1 / −2, Cut-off ≥ 2'
    ],
    karten: [
      { q: 'Wells (TVT): Welche Kriterien geben je +1 Punkt?', a: ['aktive Tumorerkrankung', 'Ruhigstellung / Parese des Beines', 'Bettruhe ≥ 3 Tage oder große OP < 3 Monate', 'Druckschmerz entlang der tiefen Venen', 'Schwellung des ganzen Beines', 'Unterschenkel ≥ 3 cm dicker', 'einseitiges eindrückbares Ödem', 'Kollateralvenen', 'frühere TVT'] },
      { q: 'Wells (TVT): Welches Kriterium gibt Punktabzug?', a: ['alternative Diagnose mindestens ebenso wahrscheinlich: −2'] },
      { q: 'Wells (TVT): Auswertung?', a: ['2-stufig: 0–1 niedrig, ≥ 2 hoch', '3-stufig: ≤ 0 niedrig (5 %), 1–2 mittel (17 %), ≥ 3 hoch (53 %)'] },
      { q: 'Gibt es einen eigenen BPR für die TVT?', a: ['nein, in der SAA/BPR 2025 nicht dokumentiert', 'präklinisch LAE und arterielle Ischämie ausschließen'] },
      { q: 'Wie unterscheiden sich Wells LAE und Wells TVT in der Punktelogik?', a: ['LAE: 3 / 1,5 / 1 Punkte, Cut-off ≥ 5', 'TVT: je +1, alternative Diagnose −2, Cut-off ≥ 2'] }
    ]
  },
  {
    id: 'fallen', name: 'Prüfungsfallen & SAA-/BPR-Unterschiede', kurz: 'Häufige Verwechslungen im Examen – und was gilt, wenn SAA und BPR sich unterscheiden', s: '10–11; ergänzt aus Kompendium Themenbloecke A1 (GCS & Kollisionsregeln) und A7 (SAA/BPR-Kollisionsregeln)',
    anwendung: [
      'Zusammenfassung der Abweichungen zwischen Lehrbüchern / Nachschlagewerken und der SAA/BPR 2025. Im Staatsexamen gilt die SAA/BPR 2025.',
      'Warum weichen SAA/BPR ab? Im Pyramidenprozess hat die 6-Länder-AG der ÄLRD die Leitlinien der Fachgesellschaften für nichtärztliches Personal unter präklinischen Bedingungen angepasst. Indikationen, Kontraindikationen, Altersgrenzen und Dosierungen können deshalb bewusst von Fachinformation und Lehrbuch abweichen.',
      'Die Kontraindikationen der SAA gelten für NotSan als absolut, solange kein NA / TNA eingebunden ist.',
      'Wenn SAA und BPR sich unterscheiden: Die SAA (z.B. SAA Sauerstoff, SAA Glucose) beschreibt den allgemeinen Fall, der BPR das Krankheitsbild. Weichen beide ab, gilt für dieses Krankheitsbild der BPR – die SAA bleibt die allgemeine Regel. Beispiele: Ziel-SpO₂ allgemein 92–96 %, BPR ACS 94–96 %, BPR Schlaganfall / Post-ROSC 94–98 %. Ausnahme Glucose beim Schlaganfall: BPR 8–12 g, SAA Glucose 8–10 g → gegeben werden 8–10 g (Schnittmenge, mit beiden konform). Die Grenzen der Medikamenten-SAA je Weg, Alter und Gewicht gelten im BPR-Rahmen weiter: BPR Krampfanfall Kind > 10 kgKG max. 1 Repetition – SAA Midazolam buccal 1–4 J. keine Repetition, nasal (MAD) erst > 10 kgKG.',
      'Vorab-Delegation (§ 4 Abs. 2 Nr. 2c NotSanG, Handeln nach SAA/BPR): Die Anordnungsverantwortung liegt beim ÄLRD, der NotSan trägt die Durchführungsverantwortung.',
      '§ 2a NotSanG (eigenverantwortliche Heilkunde ohne Delegation): Indikations- und Durchführungsverantwortung liegen beim NotSan. Es gelten 4 Bedingungen, die alle erfüllt sein müssen: in der Ausbildung erlernt, sicher beherrscht, nötig gegen Lebensgefahr oder wesentliche Folgeschäden, kein NA rechtzeitig verfügbar.'
    ],
    tabellen: [
      { titel: 'GCS & Bewusstsein: SAA/BPR 2025 vs. Lehrbuch', kopf: ['Thema', 'SAA/BPR 2025', 'Lehrbuch / Kompendium (nachrangig)', 'Prüfungskonsequenz'], zeilen: [
        ['SHT-Schweregrad', '15–13 leicht, 12–9 mittelschwer, 8–3 schwer', 'teils 12–8 mittelschwer, 7–3 schwer', 'Die Grenze liegt zwischen 9 und 8: GCS 8 = schweres SHT'],
        ['Schwere Bewusstseinsstörung', 'GCS ≤ 8 (Scores-Übersicht / S3-Leitlinie); BPR: Koma = keine Schutzreflexe', 'teils GCS < 8 oder < 9', 'Schon bei genau 8 Punkten: Atemweg sichern, NA nachfordern'],
        ['qSOFA (Bewusstsein)', 'Punkt bei GCS < 15', 'teils erst ab GCS ≤ 13', 'Schon GCS 14 ergibt 1 Punkt'],
        ['Einwilligungsfähigkeit', 'GCS < 15, Desorientierung, Alkohol / Drogen oder Zustand direkt nach Krampfanfall / Hypoglykämie sprechen gegen Einwilligungsfähigkeit (BPR)', 'teils nur „klinische Gesamtschau“', 'Eine Verweigerung bei GCS < 15 ist nicht wirksam: NA / TNA hinzuziehen, nach mutmaßlichem Willen handeln'],
        ['Morphin und Bewusstsein', 'KI: Sopor, Koma, Atemdepression; Somnolenz = Vorsicht', 'Kompendium: „absolute KI ab GCS < 14“', 'Entscheidend ist der WASB-Befund, nicht ein fester GCS-Wert'],
        ['Schlaganfall', 'instabil (NA) u. a. bei GCS < 11 (BPR Schlaganfall)', '–', 'NA nachfordern'],
        ['Schockraum nach Trauma', 'D-Problem: GCS ≤ 12 (S3-Kriterien im BPR Polytrauma)', '–', 'Schockraum voranmelden'],
        ['HWS bei schwerem SHT', 'MILS, Headblocks, Vakuummatratze; ein starrer Kragen staut die Halsvenen und erhöht den Hirndruck', 'teils Kragen bei jedem Trauma', 'Kragen zurückhaltend einsetzen, Immobilisation nicht erzwingen'],
        ['Kinder-GCS (< 36 Monate)', 'V: Plappern / Brabbeln 5, Schreien aber tröstbar 4, untröstbar 3, Stöhnen 2, keine Reaktion 1; E3 = auf Schreien; M6 = spontane Bewegungen', 'Erwachsenen-GCS', 'Bei Kleinkindern immer die Kinder-GCS verwenden']
      ] },
      { titel: 'Sauerstoff, Kreislauf und Trauma', kopf: ['Bereich', 'SAA/BPR 2025', 'Lehrbuch / Kompendium (nachrangig)', 'Prüfungskonsequenz'], zeilen: [
        ['O₂ allgemein', 'bedarfsgerecht, Ziel-SpO₂ 92–96 % (SAA Sauerstoff)', 'pauschal 94–98 % oder 95–98 %', 'Sauerstoff ist ein Medikament: titrieren'],
        ['O₂ mit Hyperkapnierisiko', '88–92 % (COPD, Mukoviszidose, Thoraxdeformität, neuromuskulär, BMI > 40)', '–', 'Haldane-Effekt: zu viel O₂ setzt CO₂ frei → CO₂-Narkose'],
        ['O₂ beim ACS', 'keine Routinegabe bei SpO₂ über 90 %; bei Hypoxie, Dyspnoe oder Herzinsuffizienz Ziel 94–96 % (BPR ACS)', 'pauschale O₂-Gabe', 'Hyperoxie verengt die Koronarien'],
        ['O₂ Schlaganfall / nach ROSC', '94–98 % (BPR)', '–', 'Sonderfälle im BPR'],
        ['O₂ ohne Zielwert', '15 l/min bei CO-Intoxikation, Tauchunfall, schwerer Atemnot, kritisch krank ohne SpO₂-Signal', '–', 'Bei CO zeigt das Pulsoxymeter falsch-normale Werte'],
        ['Neugeborene (NLS)', 'Start mit Raumluft; präduktale SpO₂ rechter Arm: 2 min 60 %, 3 min 70 %, 4 min 80 %, 5 min 85 %, 10 min 90 %', 'teils sofort O₂', 'Nicht routinemäßig 100 % O₂'],
        ['Permissive Hypotonie', 'isolierte Blutung RRsyst 80–90 mmHg; mit SHT RRsyst ≥ 90–100 (S3-Leitlinie, der BPR nennt keine Zahl)', 'teils > 110–120 bei SHT', 'Bei SHT ist permissive Hypotonie verboten (CPP = MAP − ICP)'],
        ['Beckenschlinge', 'Kompression in Höhe der Trochanteren majores; im Rettungsdienst nicht öffnen', 'manuelle Stabilitätsprüfung, Anlage über den Beckenkämmen', 'Kein Kompressionstest; zu hoch angelegt sprengt sie das Becken auf'],
        ['Akuter arterieller Verschluss', 'Extremität tief und weich lagern, keine Wärme oder Kälte', 'Hochlagerung (Verwechslung mit Ödem)', 'Hochlagern oder Gehen beendet die Restdurchblutung'],
        ['Akutes Aortensyndrom', 'RRsyst > 140 mmHg: Urapidil, Ziel RRsyst 100–120 mmHg', '–', 'Kein ASS, kein Heparin'],
        ['Schlaganfall-Blutdruck', 'erst über 220/120 mmHg senken, nicht unter 180 mmHg', '–', 'Penumbra braucht Perfusionsdruck'],
        ['Kardioversion (NotSan)', 'nur Tachykardie mit Instabilität UND Bewusstlosigkeit; 150 J synchronisiert, bis zu 2× wiederholen', '–', 'Bei wachem Patienten KI für NotSan'],
        ['CPAP / NIV', 'Abbruch bei zunehmender Bewusstseinstrübung, Kreislaufdepression, Erschöpfung oder Intoleranz', 'Kompendium: feste Grenze „RR < 90“', 'Abbruchkriterien kennen']
      ] },
      { titel: 'Medikamente: SAA 2025 vs. Lehrbuch', kopf: ['Wirkstoff', 'SAA 2025', 'Lehrbuch / Kompendium (nachrangig)', 'Falle / Kontraindikation'], zeilen: [
        ['ASS', '250 mg langsam i.v. oder 200 mg p.o., keine Repetition', '150–500 mg', 'KI: V. a. Aortensyndrom, letztes Trimenon; nicht < 18 J.'],
        ['Heparin', '5.000 I.E. i.v., keine Repetition', '70–100 I.E./kgKG', 'LAE nur bei Wells ≥ 5 UND sPESI ≥ 1; KI: OP / schweres Trauma < 4 Wochen, Aortensyndrom, ICB / Schlaganfall'],
        ['Prednisolon', 'Bronchialobstruktion > 12 J. 80 mg i.v., ≤ 12 J. 2 mg/kgKG (max. 80 mg) oder 100 mg rektal; Anaphylaxie > 12 J. 250 mg; Pseudokrupp 100 mg rektal', 'pauschal 100 oder 250 mg', 'Die Dosis hängt von der Indikation ab'],
        ['Salbutamol', '> 12 J. 2,5 mg, 4–12 J. 1,25 mg inhalativ; 1× Repetition nach 10 min', 'teils 5 mg', 'Nicht < 4 J.; Ipratropium nicht < 6 J.'],
        ['Morphin', 'ab NRS ≥ 6; 2 mg langsam i.v. alle 3–4 min, max. 10 mg', 'teils ab NRS ≥ 4', 'KI: Sopor / Koma, Atemdepression; nicht < 21 kgKG'],
        ['Nalbuphin', 'ab NRS ≥ 6; < 65 J. 0,2 mg/kgKG, ≥ 65 J. 0,1 mg/kgKG, max. 20 mg', '„universeller Morphin-Ersatz“', 'KI: Dauertherapie mit µ-Agonisten / Methadon (Entzug!), Schwangerschaft; nicht < 21 kgKG'],
        ['Midazolam (Krampfanfall)', 'Erwachsene 10 mg i.m. / nasal / buccal oder 0,1 mg/kgKG i.v.; 1× Repetition, max. 20 mg; Kinder buccal 3 Monate–4 J. ohne Repetition, nasal Repetition erst > 10 kgKG', 'Kompendium: „5 mg i.v.“, „Repetition nach 5 min“', 'KI: primär hypoxischer Krampf; keine Anwendung < 3 Monate'],
        ['Urapidil', '5 mg langsam i.v., Repetition möglich, max. 25 mg', '12,5–50 mg, Nitrendipin', 'KI: Schwangerschaft, nicht korrigierte Aortenisthmusstenose; nicht < 12 J.'],
        ['Tranexamsäure', '15 mg/kgKG (max. 1 g) als Kurzinfusion über 15 min, nur innerhalb von 3 h nach Trauma', 'i.v.-Bolus; Kompendium: „10–15 min“', 'KI: Schwangerschaft; nicht < 6 J.; bei isoliertem SHT nicht empfohlen'],
        ['Epinephrin (Anaphylaxie ab Stadium II)', '0,5 mg i.m. (> 12 J.), 0,3 mg (6–12 J.), 0,15 mg (< 6 J.)', 'i.v.-Gabe', 'Sofort i.m., kein Zeitverlust durch Venenzugang; keine unverdünnten i.v.-Boli'],
        ['Naloxon', 'erst Kommandoatmung, O₂, Beutel-Maske; dann 0,1 mg langsam i.v. alle 2 min (Kinder 0,01 mg/kgKG) bis Spontanatmung und Schutzreflexe', 'voller Bolus 0,4 mg', 'Nicht wach spritzen (Entzug); Opioid wirkt länger → weiter überwachen'],
        ['Glucose', 'BZ < 60 mg/dl; 8–10 g i.v. (SAA Glucose; Kinder 0,2 g/kgKG); auch beim Schlaganfall 8–10 g (BPR nennt 8–12 g; Schnittmenge); RTW: Glucose 10 % = 80–100 ml, Glucose 5 % nur Trägerlösung; wach und schluckfähig → p.o. (Schlaganfall: erst nach Schluckprüfung)', 'Kompendium: 8–12 g für alle', 'Bei jeder Bewusstseinsstörung BZ messen'],
        ['Esketamin', 'ab NRS ≥ 6', '–', 'KI u. a.: RR > 180/100, ACS, gesteigerter Hirndruck, Schwangerschaft, Sopor / Koma'],
        ['Butylscopolamin', '0,3 mg/kgKG langsam i.v., max. 20 mg', 'bei Nierenkolik', 'Bei Nierenkolik laut Leitlinie nicht mehr angezeigt; KI: Ileus, Engwinkelglaukom, Tachyarrhythmie; nicht < 12 J.']
      ] },
      { titel: 'Alters- und Gewichtsgrenzen (SAA 2025)', kopf: ['Grenze', 'keine Anwendung durch NotSan'], zeilen: [
        ['< 3 Monate', 'Midazolam'],
        ['< 4 Jahre', 'Salbutamol'],
        ['< 6 Jahre', 'Ipratropiumbromid, Tranexamsäure'],
        ['< 10 kgKG', 'Esketamin; Midazolam zur Analgosedierung'],
        ['< 12 Jahre', 'Urapidil, Dimetinden, Butylscopolamin, Furosemid, Glyceroltrinitrat'],
        ['< 18 Jahre', 'ASS, Metoprolol'],
        ['< 21 kgKG (ca. 6 J.)', 'Morphin, Fentanyl, Nalbuphin'],
        ['Einwilligung Minderjähriger', 'Kinder < 14 J. nicht einwilligungsfähig, Jugendliche > 16 J. oft schon (Einzelfall)']
      ] },
      { titel: 'Abweichende Angaben in den Kompendien A1 / A7 (SAA gilt)', kopf: ['Kompendium', 'SAA/BPR 2025'], zeilen: [
        ['Morphin: „absolute KI bei GCS < 14“', 'KI nur Sopor / Koma und Atemdepression; Somnolenz = Vorsicht'],
        ['Midazolam Status: „5 mg i.v. (> 60 J. / < 50 kg: 1 mg), Repetition nach 5 min“', '0,1 mg/kgKG i.v. oder 10 mg i.m. / nasal / buccal; 1× Repetition ohne festes Intervall, max. 20 mg (1 mg / 2 mg gilt für die Analgosedierung)'],
        ['Glucose: „8–12 g“, KI Hyperglykämie', '8–10 g (SAA Glucose), auch beim Schlaganfall (BPR nennt 8–12 g, 8–10 g erfüllt beide); KI: entfällt'],
        ['Tranexamsäure: „KI isoliertes SHT, vor der Geburt“; Kurzinfusion „10–15 min“', 'KI Schwangerschaft (gesamte), < 6 J.; isoliertes SHT „nicht empfohlen“; Kurzinfusion über 15 min'],
        ['O₂ „Stroke / ROSC 94–98 %“ als Regel für alle', 'allgemein 92–96 %; 94–98 % nur in den BPR Schlaganfall / Post-ROSC'],
        ['„NA bei GCS ≤ 8“, „Intubation ab GCS ≤ 8“', 'GCS ≤ 8 steht in der Scores-Übersicht / S3-Leitlinie; der BPR beschreibt Schutzreflexe, keine GCS-Zahl'],
        ['SHT: RRsyst ≥ 90–100 / MAP ≥ 80–90, kurze Hyperventilation etCO₂ 30–35 mmHg', 'S3-Leitlinie / Lehrbuch; der BPR fordert Normoventilation und nennt keine Zahl'],
        ['Naloxon: 0,4 mg auf 4 ml verdünnen, „mindestens 6 h Klinik“', 'SAA-Notfallkarte: 0,4 mg + 3 ml NaCl = 0,1 mg/ml, 0,1 mg alle 2 min, fortgesetzte Überwachung zwingend; nur „mind. 6 h“ = Lehrbuch'],
        ['CPAP / NIV: Abbruch bei „RR < 90 mmHg“', 'Abbruch bei zunehmender Kreislaufdepression / Bewusstseinstrübung (keine Zahl)']
      ] }
    ],
    ergebnis: [
      'sPESI: HF ≥ 110/min (nicht ≥ 100). HF 105 ohne weitere Punkte → kein Heparin.',
      'Heparin bei LAE: erst Wells ≥ 5 UND sPESI ≥ 1. Vorher Aortensyndrom, OP / Trauma < 4 Wochen, HIT, therapeutische Antikoagulation ausschließen.',
      'qSOFA: Punkt schon bei GCS < 15 (nicht erst ≤ 13); fehlendes Fieber schließt Sepsis nicht aus.',
      'NEWS2: 3 Punkte in einer Kategorie = mindestens moderates Risiko; HF 91–110 = 1 Punkt.',
      'GCS / SHT: 15–13 leicht, 12–9 mittelschwer, 8–3 schwer; Kleinkinder < 36 Monate Kinder-GCS.',
      'Schlaganfall: ≤ 220/120 mmHg nicht senken; Ziel 180–200 mmHg; Lyse bis 9 h, Thrombektomie bis 24 h im erweiterten Fenster.',
      'Wells LAE vs. TVT nie vermischen; bei schwerem SHT ICP-Anstieg durch starren Kragen bedenken; Immobilisation nicht erzwingen.'
    ],
    merke: [
      '## Die 5 größten Prüfungs-Red-Flags',
      'ASS / Heparin ohne RR-Messung an beiden Armen (Aortensyndrom) oder bei Schlaganfall vor der Bildgebung.',
      'Unverdünnte Epinephrin-i.v.-Boli bei Anaphylaxie, statt sofort i.m.',
      'Heparin bei LAE ohne Wells ≥ 5 UND sPESI ≥ 1 (HF ≥ 110/min!).',
      'Permissive Hypotonie bei SHT, starrer Kragen bei schwerem SHT, Beckenschlinge über den Beckenkämmen.',
      'Transportverweigerung bei GCS < 15 akzeptieren.',
      '## Weitere Fallen',
      'Cushing-Trias (Hypertonie + Bradykardie + Atemstörung) mit einseitig weiter, lichtstarrer Pupille = Einklemmung. Den Blutdruck nicht senken.',
      'Inferiorer STEMI + Rücken- / Schulterblattschmerz + RR-Differenz > 20 mmHg = Aortensyndrom, bis das Gegenteil bewiesen ist (Dissektion in die rechte Koronararterie).',
      'Bei jeder Bewusstseinsstörung den BZ messen. Eine gefundene Ursache schließt eine zweite nie aus (z. B. Hypoglykämie + Sturz).',
      'Scores nie ohne klinischen Kontext: qSOFA nur bei Infektverdacht, Wells / sPESI nicht bei Hinweisen auf ein Aortensyndrom.',
      'Nalbuphin bei Dauertherapie mit µ-Opioiden (Oxycodon, Fentanyl-Pflaster, Methadon) löst einen Entzug aus.',
      'Kinder: kein Heimlich-Manöver < 1 J. (5 Rückenschläge + 5 Thoraxkompressionen); bei Verdacht auf Epiglottitis keine Racheninspektion mit Spatel.',
      'Notgeburt: nicht vaginal tasten, nicht an der Nabelschnur ziehen.',
      'NotSan-Analgesie erst ab NRS ≥ 6; Naloxon nur bis zur Spontanatmung titrieren, danach weiter überwachen.'
    ],
    karten: [
      { q: 'Patient mit V.a. LAE, HF 105/min, sonst keine sPESI-Kriterien. Heparin?', a: ['nein', 'sPESI = 0 (Grenze HF ≥ 110/min)', 'Wells ≥ 5 allein reicht nicht'] },
      { q: 'Infektpatient, GCS 14, AF 23/min, RR 118/70. qSOFA?', a: ['2 Punkte (GCS < 15 und AF ≥ 22)', 'positiv → BPR Sepsis'] },
      { q: 'NEWS2-Summe 4, aber Atemfrequenz 26/min. Risiko?', a: ['mindestens moderat', '3 Punkte in einer Kategorie (AF ≥ 25)'] },
      { q: 'Schlaganfall, RR 210/115 mmHg. Senken?', a: ['nein', 'erst ab > 220 / > 120 mmHg'] },
      { q: 'GCS 12 nach Sturz. Welcher SHT-Grad nach SAA/BPR 2025?', a: ['mittelschweres SHT (12–9)'] },
      { q: 'Unfallopfer verweigert vehement den Stiffneck. Was gilt?', a: ['absolute Intoleranz = Kontraindikation, nicht erzwingen', 'Alternativen (Headblocks, Vakuummatratze), engmaschige pDMS-Kontrolle'] },
      { q: 'Monro-Kellie-Doktrin: Warum steigt der Hirndruck plötzlich steil an?', a: ['Schädel starr: Hirn ~80 %, Blut ~10 %, Liquor ~10 %, Gesamtvolumen konstant', 'zuerst werden Liquor und venöses Blut verdrängt', 'sind die Reserven erschöpft, steigt der ICP schon bei wenigen ml exponentiell (normal < 15, pathologisch > 20–25 mmHg)', 'CPP = MAP − ICP (Ziel ≥ 60–70 mmHg) bricht ein → sekundäre Hirnischämie'] },
      { q: 'Cushing-Trias und einseitig weite Pupille: Was bedeutet das?', a: ['Hypertonie (hält den CPP gegen den ICP), Bradykardie (Barorezeptoren), pathologische Atmung (Cheyne-Stokes, Biot)', 'weite, lichtstarre Pupille auf der Seite der Läsion: Herniation drückt auf den N. oculomotorius (III)', '= drohende Einklemmung', 'Blutdruck nicht senken, sonst bricht der CPP ein'] },
      { q: 'Nenne die 4 GCS-Kollisionsregeln SAA/BPR 2025 vs. Lehrbuch.', a: ['SHT: 15–13 leicht, 12–9 mittelschwer, 8–3 schwer', 'schwere Bewusstseinsstörung / Schutzreflexverlust: GCS ≤ 8 (nicht < 8)', 'qSOFA-Punkt schon bei GCS < 15', 'Kinder < 36 Monate: Kinder-GCS (Plappern 5, tröstbar 4, untröstbar 3, Stöhnen 2, nichts 1)'] },
      { q: 'Akute Bewusstseinsstörung: Welche 5 Ursachengruppen klärst du ab (BPR Zentrales neurologisches Defizit)?', a: ['A/B: Hypoxie, Hyperkapnie, Atemwegsverlegung', 'C: Schock, instabile Brady- / Tachykardie, Synkope', 'neurologisch: Schlaganfall, ICB / SAB, SHT, Krampfanfall', 'metabolisch: Hypoglykämie < 60 mg/dl, Hyperglykämie', 'toxisch / sonstige: Opioide, Alkohol, CO, Sepsis, Hypo- / Hyperthermie, Delir'] },
      { q: 'Generalisierter Anfall, konvulsive Synkope, dissoziativer Anfall: Wie unterscheidest du sie?', a: ['generalisiert: 1–3 min, synchrone Kloni, Augen offen, lateraler Zungenbiss, langsame Reorientierung (> 5–15 min)', 'Synkope: < 15–30 s, asynchrone Zuckungen, blass, rasch wieder orientiert (< 1–2 min)', 'dissoziativ: lange Dauer, Beckenheben / Kopfschütteln, Augen zugekniffen (Widerstand beim Öffnen), rasches Aufklaren'] },
      { q: 'Kinder < 36 Monate, Demenz, Schwangere: Was beachtest du bei Bewusstseinsstörung?', a: ['Kleinkind: Pädiatrisches Beurteilungsdreieck, AVPU, Kinder-GCS, immer BZ (1. Lebensjahr an der Ferse)', 'Demenz / Aphasie: verbaler Score kaum verwertbar, entscheidend ist die Änderung zum Ausgangszustand (Fremdanamnese)', 'Schwangere ab 20. SSW: 15–30° Linksseitenlage; an Präeklampsie / Eklampsie denken', 'Urapidil in der Schwangerschaft = KI (SAA)'] },
      { q: 'Verwirrter, alkoholisierter Patient (GCS 14) nach Sturz auf den Kopf lehnt alles ab. Was gilt?', a: ['nicht einwilligungsfähig (BPR: GCS < 15, Alkohol, Desorientierung)', 'Unterschrift unter einer Verweigerung ist unwirksam', 'Garantenstellung (§ 13 StGB): nach mutmaßlichem Willen handeln, ggf. § 34 StGB', 'NA / TNA und ggf. Polizei hinzuziehen, alles dokumentieren'] },
      { q: 'Fall Fahrradsturz: 58 J., ohne Helm, öffnet die Augen auf Aufforderung, desorientiert, wehrt Schmerz gezielt ab. GCS und SHT-Grad?', a: ['E3 + V4 + M5 = GCS 12', 'mittelschweres SHT (12–9)', 'NEXUS nicht erfüllt (GCS ≠ 15) → achsengerecht immobilisieren', 'Vakuummatratze + Headblocks, MILS, kein starrer Kragen'] },
      { q: 'Fall Fahrradsturz (GCS 12, Kopfschmerz NRS 7): Welche gezielten SAMPLER-Fragen?', a: ['M: Gerinnungshemmer (DOAK, Marcumar, ASS, Clopidogrel) → Blutungsrisiko', 'E / P: Ging dem Sturz etwas voraus (Synkope, Krampf, Brustschmerz, Hypoglykämie)? Amnesie?', 'L: letzte Mahlzeit (Aspirationsrisiko bei Narkose)'] },
      { q: 'Fall Fahrradsturz: Arbeitsdiagnose und welche Sturzursachen klärst du ab?', a: ['mittelschweres SHT, V. a. intrakranielle Blutung (Epiduralhämatom nach freiem Intervall, Subduralhämatom)', 'Hypoglykämie (BZ 102 → ausgeschlossen)', 'kardiale Synkope / Rhythmusstörung → 12-Kanal-EKG', 'Schlaganfall / SAB oder Intoxikation'] },
      { q: 'Fall Fahrradsturz (GCS 12, RR 145/85, SpO₂ 93 %, NRS 7): Basismaßnahmen und Analgesie?', a: ['30° Oberkörper hoch in Neutralposition (kreislaufstabil)', 'O₂ bedarfsgerecht, Ziel 92–96 % (SAA)', 'i.v.-Zugang, Monitoring, GCS und Pupillen engmaschig', 'Morphin: nur mit Vorsicht (Somnolenz); Esketamin: KI bei Zeichen von Hirndruck → Analgesie mit NA absprechen'] },
      { q: 'Fall Fahrradsturz, Verlauf: Augen auf Schmerz, Stöhnen, Beugesynergismen, RR 195/105, HF 48, AF 10, linke Pupille weit. Bewertung und Sofortmaßnahmen?', a: ['E2 + V2 + M3 = GCS 7 → schweres SHT, Lebensgefahr', 'Cushing-Trias + Anisokorie = Einklemmung', 'Atemweg freimachen (Esmarch, Wendl / Guedel unter MILS), Absaugbereitschaft', 'Beutel-Masken-Beatmung FiO₂ 1,0, ggf. EGA, Kapnographie; NA sofort'] },
      { q: 'Fall Fahrradsturz (GCS 7, Einklemmung): Ziel-Blutdruck und Ziel-etCO₂?', a: ['keine permissive Hypotonie: RRsyst ≥ 90–100 mmHg (S3-Leitlinie)', 'den Cushing-Hochdruck nicht senken', 'Normoventilation etCO₂ 35–40 mmHg', 'kurze milde Hyperventilation (30–35 mmHg) nur bei manifester Einklemmung, mit NA (Lehrbuch)'] },
      { q: 'Fall Fahrradsturz (GCS 7): Taktik, Zielklinik und ISBAR?', a: ['NA mit höchster Dringlichkeit, RTH prüfen', 'Vakuummatratze + Headblocks ohne Kragen, Intubation durch NA vorbereiten', 'überregionales Traumazentrum mit CT, Schockraum, Neurochirurgie', 'ISBAR: Identifikation – Situation (GCS 12 → 7, Anisokorie) – Background – Assessment / Recommendation'] },
      { q: 'Warum darf die SAA/BPR 2025 von Lehrbuch und Fachinformation abweichen?', a: ['Pyramidenprozess: Leitlinien für nichtärztliches Personal präklinisch angepasst', 'Indikation, KI, Altersgrenzen und Dosis bewusst verändert', 'SAA-KI sind für NotSan ohne NA / TNA absolut', 'im Examen gilt ausnahmslos die SAA/BPR 2025'] },
      { q: 'Vorab-Delegation oder § 2a NotSanG: Was ist der Unterschied?', a: ['Vorab-Delegation (§ 4 Abs. 2 Nr. 2c): Handeln nach SAA/BPR, NotSan trägt die Durchführungsverantwortung', '§ 2a: eigenverantwortlich, NotSan trägt Indikations- und Durchführungsverantwortung', '§ 2a nur, wenn alle 4 erfüllt: erlernt, beherrscht, Lebensgefahr / wesentlicher Folgeschaden, kein NA rechtzeitig'] },
      { q: 'Inferiorer STEMI (II, III, aVF): Warum misst du vor ASS / Heparin den RR an beiden Armen?', a: ['eine Typ-A-Dissektion kann die rechte Koronararterie verlegen → inferiores STEMI-Bild', 'Verlegung der A. subclavia links → RR-Differenz > 20 mmHg, Pulsdefizit', 'ASS / Heparin würden die Blutung verstärken (Ruptur)', 'Aortensyndrom: RRsyst > 140 → Urapidil, Ziel 100–120 mmHg'] },
      { q: 'Permissive Hypotonie, Beckenschlinge, TXA: Was sind die Trauma-Fallen?', a: ['isolierte Blutung: RRsyst 80–90 mmHg; mit schwerem SHT verboten (CPP)', 'Beckenschlinge auf Höhe der Trochanteren majores, kein Kompressionstest', 'TXA 15 mg/kgKG (max. 1 g) über 15 min, nur ≤ 3 h nach Trauma', 'TXA-KI: Schwangerschaft, < 6 J.; bei isoliertem SHT nicht empfohlen'] },
      { q: 'Nenne die SpO₂-Zielbereiche nach SAA/BPR 2025.', a: ['allgemein 92–96 %, mit Hyperkapnierisiko (COPD) 88–92 %', 'ACS: keine Routine über 90 %, bei Indikation 94–96 %', 'Schlaganfall und nach ROSC 94–98 %', 'NLS: Start mit Raumluft, präduktal 5 min 85 %, 10 min 90 %', 'CO-Intoxikation: 15 l/min ohne Zielwert (SpO₂ falsch normal)'] },
      { q: 'Morphin, Nalbuphin, Naloxon: Was sind die SAA-Fallen?', a: ['Morphin: ab NRS ≥ 6, 2 mg alle 3–4 min, max. 10 mg; KI Sopor / Koma, Atemdepression; nicht < 21 kgKG', 'Nalbuphin: < 65 J. 0,2 / ≥ 65 J. 0,1 mg/kgKG; KI µ-Opioid-Dauertherapie / Methadon, Schwangerschaft', 'Naloxon: 0,1 mg alle 2 min bis Spontanatmung; Opioid wirkt länger → Überwachung'] },
      { q: 'ASS, Prednisolon, Salbutamol, Epinephrin: Welche SAA-Dosis gilt (Erwachsene)?', a: ['ASS 250 mg i.v. / 200 mg p.o.; KI Aortensyndrom, letztes Trimenon, < 18 J.', 'Prednisolon > 12 J.: Bronchialobstruktion 80 mg, Anaphylaxie 250 mg i.v.', 'Salbutamol > 12 J. 2,5 mg (4–12 J. 1,25 mg), nicht < 4 J.', 'Epinephrin Anaphylaxie 0,5 mg i.m. (6–12 J. 0,3, < 6 J. 0,15 mg)'] },
      { q: 'Nenne Alters- und Gewichtsgrenzen der SAA 2025.', a: ['Midazolam nicht < 3 Monate; Krampf-Repetition buccal erst ab 5 J., nasal erst > 10 kgKG', 'Ipratropium und TXA nicht < 6 J.', 'Urapidil, Dimetinden, Butylscopolamin, Furosemid, Glyceroltrinitrat nicht < 12 J.', 'ASS, Metoprolol nicht < 18 J.; Morphin, Fentanyl, Nalbuphin nicht < 21 kgKG'] },
      { q: 'Kinder und Notgeburt: Welche absoluten Verbote gelten?', a: ['Säugling < 1 J.: kein Heimlich-Manöver (5 Rückenschläge + 5 Thoraxkompressionen)', 'V. a. Epiglottitis: keine Racheninspektion mit Spatel (Laryngospasmus)', 'Notgeburt: nicht vaginal tasten, nicht an der Nabelschnur ziehen', 'Verweigerung bei GCS < 15 ist unwirksam'] },
      { q: 'Fall Einkaufsmarkt: 62 J., Kollaps, reißender Schmerz zwischen den Schulterblättern, RR re 195/105, li 155/85, ST-Hebung II/III/aVF. Diagnose?', a: ['akutes Aortensyndrom Typ A (Dissektion)', 'Beteiligung der rechten Koronararterie → inferiores STEMI-Bild', 'A. subclavia links → RR-Differenz 40 mmHg, schwacher Puls links', 'DD: isoliertes ACS, LAE, Pneumothorax'] },
      { q: 'Fall Einkaufsmarkt: Nimmt Oxycodon retard, Knie-TEP vor 2 Wochen. Welche Medikamente sind KI?', a: ['ASS: V. a. Aortensyndrom', 'Heparin: Aortensyndrom und OP < 4 Wochen', 'Nalbuphin: µ-Opioid-Dauertherapie → Entzug', 'Esketamin: RR > 180/100 und ACS-Bild'] },
      { q: 'Fall Einkaufsmarkt (GCS 14, RR 195/105, NRS 8): Was gibst du?', a: ['Urapidil 5 mg langsam i.v., Repetition möglich, max. 25 mg; Ziel RRsyst 100–120 mmHg', 'Analgesie: Morphin 2 mg alle 3–4 min (max. 10 mg) oder Fentanyl 50 µg-Schritte (max. 2 µg/kgKG)', 'Somnolenz = Vorsicht, engmaschig Atmung und RR kontrollieren', '30–45° Oberkörper hoch, absolute Ruhe'] },
      { q: 'Fall Einkaufsmarkt: qSOFA rein rechnerisch – und warum hilft er hier nicht?', a: ['AF 24 (≥ 22) = 1, GCS 14 (< 15) = 1 → 2 Punkte', 'aber kein Infektverdacht – Kreislauf / Gefäß führend', 'sPESI: HF 106 < 110 → 0 Punkte', 'Scores nie ohne klinischen Kontext anwenden'] },
      { q: 'Fall Einkaufsmarkt, Verlauf: GCS 7, Schnarchen, SpO₂ 86 %, RR 82/50. Was jetzt?', a: ['Urapidil sofort stoppen', 'Atemweg: Esmarch, Absaugen, Beutel-Maske FiO₂ 1,0, EGA / Intubation durch NA vorbereiten', 'V. a. Ruptur / Tamponade: zurückhaltend Volumen, RRsyst 80–90 mmHg (Leitlinie)', 'flach bzw. stabile Seitenlage; Load-go-and-treat, NA sofort'] },
      { q: 'Fall Einkaufsmarkt: Zielklinik und SINNHAFT-Übergabe?', a: ['Maximalversorger mit Herz- / Gefäßchirurgie, Schockraum, 24/7-CT-Angiographie', 'direkte Schockraum-Voranmeldung', 'Übergabe: Aortensyndrom Typ A, RR-Differenz 40 mmHg, Verschlechterung auf GCS 7 / RR 82/50', 'kein ASS / Heparin (Dissektion, Knie-TEP), Oxycodon-Dauertherapie'] },
      { q: 'Patient GCS 14 lehnt den Transport ab („Ich nehme zu Hause meine Tablette“). Darf er das?', a: ['nein, die Verweigerung ist unwirksam', 'BPR: GCS < 15 / Desorientierung → nicht einwilligungsfähig', 'nach mutmaßlichem Willen versorgen', 'NA / TNA, ggf. Polizei; dokumentieren'] },
      { q: 'SAA und BPR nennen unterschiedliche Werte – was gilt?', a: ['für das Krankheitsbild gilt der BPR', 'die SAA bleibt die allgemeine Regel', 'O₂: allgemein 92–96 %, ACS 94–96 %, Schlaganfall / Post-ROSC 94–98 %', 'Ausnahme Glucose: auch beim Schlaganfall 8–10 g (BPR 8–12 g, Schnittmenge)', 'Grenzen der Medikamenten-SAA je Weg / Alter / Gewicht gelten im BPR-Rahmen weiter (Midazolam Kind: buccal 1–4 J. keine Repetition, nasal erst > 10 kg)'] }
    ]
  }
];
