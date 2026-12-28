/* Themenfeld 3: Atemwegsmanagement, Beatmung & respiratorische Notfälle – ausgearbeitet am 23.11.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquelle: Sources/Themenfelder/Themenfeld_3_.pdf (Kompendium Blöcke 1–8, 28 PDF-Seiten; Text in Sources/_Text/Themenfeld_3.txt):
 * Block 1 S. 3–5, Block 2 S. 6–8, Block 3 S. 9–11, Block 4 S. 12–14, Block 5 S. 15–17, Block 6 S. 18–20, Block 7 S. 21–23, Antworten S. 24–28.
 * Maßnahmen nach den SAA-Invasivmaßnahmen der App (data/invasiv.js, SAA S. 20–38), Dosierungen nach data/drugs.js.
 * Abweichung im Kompendium: Prednisolon „2 mg/kg i.v., max. 80 mg“ beim Pseudokrupp – laut SAA gilt das für die Bronchialobstruktion
 * bei Kindern ≤ 12 J.; beim Pseudokrupp nennt die SAA 100 mg rektal (Kleinkinder). */
window.ET_LERN.quellen.TF3 = 'Themenfeld-3-Kompendium (Sources/Themenfelder)';
window.ET_LERN.themen.push(
  {
    sub: 'tf3-a', stand: '23.12.2026',
    kurz: 'A-Probleme töten in Minuten. Entscheidend ist, **wo** die Verlegung sitzt und **wie gut der Patient noch hustet**: Fremdkörper, Schwellung (Pseudokrupp, Epiglottitis, Anaphylaxie) oder ein verlegtes Tracheostoma brauchen jeweils ein eigenes Vorgehen.',
    abschnitte: [
      { t: 'Fremdkörper beim Erwachsenen', tab: [['Lage', 'Vorgehen'],
        ['leicht: antwortet, hustet laut, kann vor dem Husten einatmen', 'zum Husten auffordern, beobachten'],
        ['schwer: kann nicht antworten, schwerste Atemnot, inspiratorischer Stridor, inverse Atmung (Brust und Bauch bewegen sich gegenläufig)', 'nach vorne beugen: bis zu **5 Schläge** mit der Handwurzel zwischen die Schulterblätter; hilft das nicht: bis zu **5 Oberbauchkompressionen** (Faust zwischen Nabel und Brustkorb, ruckartig nach innen und oben), dann im Wechsel'],
        ['bewusstlos', 'hinlegen, sofort **Reanimation mit 30 Kompressionen** beginnen; ohne Zeitverlust **Laryngoskopie** und den Fremdkörper mit der Magillzange unter Sicht entfernen, Flüssiges absaugen'],
        ['danach, auch bei Erfolg', '**immer Transport**: Ein Rest kann in den Atemwegen geblieben sein; nach Oberbauchkompressionen sind auch innere Verletzungen möglich']
      ], q: 'BPR A-Problem bei Fremdkörperaspiration, SAA/BPR 2025 S. 111–112; SAA Laryngoskopie (S. 27); innere Verletzungen: Themenfeld-3-Kompendium, PDF-S. 3–5' },
      { t: 'Kinder sind anders gebaut', p: [
        'Großer Hinterkopf (Kopf kippt nach vorn – Schulter unterpolstern), große Zunge, Kehlkopf höher.',
        'Engste Stelle bis etwa zum 8.–10. Lebensjahr ist der **Ringknorpel** unterhalb der Stimmritze.',
        'Widerstand ~ 1/r⁴ (Hagen-Poiseuille): **1 mm Schwellung** beim Säugling halbiert den Durchmesser → **16-facher Widerstand**.',
        'Säugling < 1 Jahr: 5 Rückenschläge + **5 Thoraxkompressionen** in Kopftieflage – **keine Oberbauchkompressionen** (Leber!). Kind > 1 Jahr: Rückenschläge + Heimlich.',
        'Bewusstlos: **Atemweg öffnen, 5 Beatmungsversuche**, dann Reanimation 15:2 (Erwachsene beginnen dagegen mit 30 Kompressionen). Fremdkörper nur entfernen, wenn sichtbar – **kein blindes Austasten**.'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 6–7; BPR A-Problem bei Fremdkörperaspiration, SAA/BPR 2025 S. 112' },
      { t: 'Pseudokrupp oder Epiglottitis?', tab: [['', 'Pseudokrupp', 'Epiglottitis'],
        ['Ursache / Alter', 'viral, meist 6 Mon.–3 J.', 'bakteriell, jedes Alter (ungeimpft)'],
        ['Beginn / Fieber', 'nachts, aus Infekt, leichtes Fieber', 'sehr schnell, hohes Fieber, schwer krank'],
        ['Husten / Stimme', '**bellender Husten**, heiser', '**kaum Husten**, kloßige Sprache'],
        ['Schlucken', 'normal', '**Speichelfluss**, Schluckschmerz'],
        ['Haltung', 'sitzt / liegt auf dem Arm', 'sitzt vorgebeugt, Mund offen'],
        ['Rachen anschauen', 'nicht nötig', '**verboten** – Laryngospasmus-Gefahr']
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 6' },
      { t: 'Pseudokrupp behandeln (SAA)', p: [
        'Kind beim Elternteil lassen, beruhigen, Sauerstoff nur vorhalten.',
        'Bei Ruhestridor/Atemnot: **Adrenalin 4 mg vernebeln** (SAA Epinephrin; Repetition nach 10 min möglich).',
        '**Prednisolon 100 mg rektal** (SAA, Kleinkinder) – wirkt verzögert (SAA: erste, unspezifische Effekte nach 10–20 Minuten), darum zuerst vernebeln.',
        'Nach dem Vernebeln kann die Schwellung zurückkommen (**Rebound**) – darum immer in die Kinderklinik.',
        'Epiglottitis: **Hands off** – nichts erzwingen (kein Spatel, kein Zugang am wachen Kind), aufrecht bei den Eltern, Notarzt, Voranmeldung.'
      ], q: 'SAA Epinephrin und Prednisolon (App-Daten); Themenfeld-3-Kompendium, PDF-S. 7' },
      { t: 'Verlegtes Tracheostoma', p: [
        '**Tracheotomie, Kehlkopf durchgängig** (z. B. nach Langzeitbeatmung): Mund/Nase und Luftröhre sind verbunden, meist **mit** Kanüle. Sauerstoff über das Tracheostoma und zusätzlich über Mund und Nase.',
        '**Laryngektomie, Kehlkopf verschlossen:** Luftröhre und Rachen sind **getrennt**, meist **ohne** Kanüle. Sauerstoff und Beatmung **nur über das Halsstoma**.',
        '**Unklar?** Behandeln wie einen verschlossenen Kehlkopf: Sauerstoff über das Tracheostoma. Dieser Weg führt bei beiden in die Lunge.'
      ], q: 'BPR Atemnot durch verlegtes Tracheostoma, SAA/BPR 2025 S. 121–122' },
      { t: 'Verlegtes Tracheostoma: Schritte nach BPR', tab: [['Schritt', 'Kehlkopf durchgängig', 'Kehlkopf verschlossen oder unklar'],
        ['1', 'Aufsätze (z. B. feuchte Nase, Sprechventil) und **Innenkanüle** entfernen', 'gleich'],
        ['2', 'Absaugkatheter einführen, **endobronchial absaugen**', 'gleich'],
        ['3 (keine Besserung)', 'Mund und Rachen absaugen, dann geblockte Kanüle **entblocken**', '–'],
        ['4 (keine Besserung)', '**Kanüle entfernen**', '**Kanüle entfernen**'],
        ['5 (keine Besserung)', '**Beutel-Masken-Beatmung**, dabei das Tracheostoma mit der Hand verschließen', '**Beutel-Tracheostoma-Beatmung**'],
        ['6 (keine Besserung)', '**Beutel-Tracheostoma-Beatmung**, dabei Mund und Nase verschließen', '–']
      ], p: [
        'Eine verlegte Kanüle, die nicht frei wird, muss bei einem erstickenden Patienten **immer** heraus: Sie ist kein Atemweg mehr, sondern der Verschluss.',
        'Für die Beatmung am Hals passt eine **Säuglingsmaske** am besten. Kapnografie nutzen: Ausgeatmetes CO₂ zeigt sicher, dass Luft bewegt wird.',
        'Ziel ist eine ausreichende Atmung **ohne neue Kanüle**. Ein Wechsel ist im Notfall in der Regel nicht nötig, die Intubation über das Tracheostoma ist Aufgabe des Notarztes.'
      ], q: 'BPR Atemnot durch verlegtes Tracheostoma, SAA/BPR 2025 S. 121–122' }
    ],
    merke: [
      'Solange der Patient wirksam hustet: nur ermutigen und beobachten.',
      'Säugling: Rückenschläge + Thoraxkompressionen, nie Heimlich.',
      'Bellender Husten = Pseudokrupp; stilles, speichelndes, hoch fieberndes Kind = Epiglottitis → Hände weg vom Rachen.',
      'Laryngektomierte atmen nur durch den Hals – Mund-/Nasenbeatmung bläht nur den Magen.',
      'Nach Adrenalin-Inhalation immer Transport (Rebound).'
    ],
    fallen: [
      'Beim Säugling Oberbauchkompressionen machen – Gefahr der Leber-/Milzverletzung.',
      'Bei Epiglottitis mit dem Spatel in den Rachen schauen – kann einen tödlichen Laryngospasmus auslösen.',
      'Bewusstloser Patient mit Fremdkörper: blind mit dem Finger austasten – schiebt den Fremdkörper tiefer.',
      'Beim Laryngektomierten Mund und Nase beatmen.',
      'Pseudokrupp-Kind nach Besserung zu Hause lassen.'
    ],
    links: [['algo', 'dyspnoe'], ['med', 'adre'], ['med', 'predni'], ['med', 'sauerstoff'], ['inv', 'laryngo'], ['inv', 'absaugen'], ['fall', 'fremdkoerper'], ['fall', 'krupp'], ['fall', 'epiglottitis'], ['fall', 'tracheo'], ['fall', 'aproblem'], ['fall', 'anaphylaxie']],
    quellen: ['Themenfeld-3-Kompendium (Sources/Themenfelder/Themenfeld_3_.pdf), PDF-S. 3–8', 'SAA Laryngoskopie (S. 27), Endobronchiales Absaugen (S. 36)', 'SAA Epinephrin, Prednisolon (App-Daten)']
  },
  {
    sub: 'tf3-tech', stand: '23.12.2026',
    kurz: 'Atemwegssicherung geht **stufenweise**: Kopf und Kiefer richtig lagern, Hilfsmittel (Guedel, Wendl), Beutel-Masken-Beatmung, dann der **extraglottische Atemweg**. Die Intubation ist Aufgabe des Notarztes – der NotSan assistiert und kontrolliert die Lage mit der **Kapnografie**.',
    abschnitte: [
      { t: 'Warum der Atemweg zufällt', p: [
        'Bewusstlose (etwa GCS ≤ 8, WASB S/B) verlieren den Muskeltonus: **Zunge und Weichteile** fallen nach hinten.',
        '**Esmarch-Handgriff** / Kopf überstrecken öffnet den Atemweg; bei Trauma **Kiefer vorziehen ohne Überstrecken** und HWS manuell stabilisieren.',
        'Beutel-Masken-Beatmung: Maske mit **C-Griff** (beidhändig: Doppel-C) dicht halten, **langsam und mit wenig Druck** beatmen – sonst Luft in den Magen (Aspiration).'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 9–10' },
      { t: 'Guedel und Wendl', tab: [['', 'Guedeltubus (oral)', 'Wendltubus (nasal)'],
        ['Größe', 'Mundwinkel bis Ohrläppchen', 'Nasenspitze bis Ohrläppchen'],
        ['Einführen', 'Erwachsene mit Drehung, Kinder direkt', 'gleitfähig, entlang dem unteren Nasengang'],
        ['Toleranz', 'nur bei fehlenden Schutzreflexen', 'auch bei erhaltenen Reflexen besser toleriert'],
        ['Vorsicht', 'Würgen/Erbrechen bei erhaltenen Reflexen', '**nicht bei Verdacht auf Schädelbasisbruch**']
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 10' },
      { t: 'Extraglottischer Atemweg (SAA)', p: [
        '**Indikation:** Herz-Kreislauf-Stillstand; Ateminsuffizienz mit Bewusstlosigkeit und fehlenden Schutzreflexen.',
        '**Kontraindikation:** erhaltene Schutzreflexe, komplette Verlegung der oberen Atemwege.',
        'Risiken: Fehllage, Dislokation, Magenüberblähung/Aspiration, Weichteilschäden.',
        'Modelle: Larynxtubus **LTS-D** (für Neugeborene, Säuglinge und Kleinkinder vom NotSan nicht empfohlen), Larynxmaske, **i-gel®** (Größen nach Gewicht: App → Invasiv → i-gel).',
        'Cuffdruck nach Hersteller kontrollieren (LTS-D: 60 cmH₂O).'
      ], q: 'SAA Extraglottischer Atemweg (S. 23–26, App-Daten); Themenfeld-3-Kompendium, PDF-S. 10–11' },
      { t: 'Lage kontrollieren', p: [
        '**Sicher:** Kapnografie mit gleichbleibender Kurve über mehrere Atemzüge.',
        '**Unsicher:** Thoraxheben, Atemgeräusch, beschlagener Tubus, SpO₂.',
        'Anfangs kann CO₂ aus dem Magen kurz eine Kurve vortäuschen – darum mehrere Atemzüge beobachten.',
        'Nach jeder Umlagerung erneut prüfen (Dislokation).'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 13' },
      { t: 'Intubation und chirurgischer Atemweg (Notarzt)', p: [
        'NotSan bereitet vor und assistiert: Präoxygenierung, Absaugung, Material, Lagerung (**verbesserte Jackson-/„Schnüffel“-Position**), Videolaryngoskop.',
        'Schwierigen Atemweg früh erkennen (z. B. **LEMON**: Look, Evaluate 3-3-2, Mallampati, Obstruktion, Neck).',
        'Kann man weder intubieren noch oxygenieren: **Koniotomie** durch den Arzt (Skalpell – Bougie – Tubus).',
        'Bolus-Suche bei Atemwegsverlegung: **Laryngoskopie + Magill-Zange** ist auch NotSan-Maßnahme (SAA).'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 12–14; SAA Laryngoskopie (S. 27)' },
      { t: 'Atemwegsmanagement Schritt für Schritt (BPR)', p: [
        '**Atmung reicht nicht**, wenn: SpO₂ unter **90 %**, Zyanose, Atemfrequenz unter **8** oder über **30**/min, Brustkorb bewegt sich auffällig.',
        '1. **Fremdkörper?** Dann BPR A-Problem bei Fremdkörperaspiration.',
        '2. **Einfache Maßnahmen:** Sauerstoff, Kopf nach hinten neigen (nicht bei Verdacht auf HWS-Verletzung), Esmarch-Handgriff, Mund absaugen, ggf. Wendltubus; bei Stridor Epinephrin vernebeln.',
        '3. Reicht nicht: **Beutel-Masken-Beatmung** mit hochdosiertem Sauerstoff, ggf. Guedel- oder Wendltubus, von Anfang an mit **Kapnografie**.',
        '4. Geht nicht: **optimieren** – Kopf besser lagern, Maske mit zwei Händen halten (doppelter C-Griff), Guedel / Wendl, technische Fehler suchen.',
        '5. Geht immer noch nicht und **keine Schutzreflexe**: extraglottischer Atemweg. Sind Schutzreflexe da, weiter die Maskenbeatmung optimieren.',
        'Klappt eine Stufe, dort bleiben: Die Beatmung wird fortgesetzt, bis der Notarzt da ist. Hilft auch der EGA nicht, zurück zur Maske.',
        'Erfolg heißt: Brustkorb hebt sich seitengleich, typische Kapnografie-Kurve, niedriger Beatmungsdruck, SpO₂ steigt.'
      ], q: 'BPR Atemwegsmanagement, SAA/BPR 2025 S. 80–81' },
      { t: 'i-gel einlegen (SAA)', p: [
        '**Größe** nach Gewicht (Verpackung prüfen): Größe 3 = 30–60 kg, 4 = 50–90 kg, 5 = über 90 kg. Sicht- und Funktionskontrolle, Gleitmittel auf Wasserbasis.',
        'Kopf **leicht überstrecken**, Kinn herunterdrücken, Erbrochenes entfernen. Die Finger bleiben aus dem Mund.',
        'Mit gleichmäßigem, sanftem Druck **am harten Gaumen entlang** bis zum spürbaren Widerstand schieben.',
        'Beatmen, **Lage prüfen**, mit Pflaster fixieren. Beatmungsdruck höchstens **40 mbar**.',
        'Magensonde über den Absaugkanal einführen und absaugen.',
        'Passt es nicht: Tiefe prüfen, Kopf lagern, neu platzieren, andere Größe, sonst zurück zur Maske.'
      ], q: 'SAA Extraglottischer Atemweg – i-gel®, SAA/BPR 2025 S. 26; Größen: Herstellerangabe Intersurgical' },
      { t: 'Laryngoskopie bei Fremdkörper (SAA)', p: [
        'Wann: Verdacht auf Verlegung durch einen Fremdkörper, Kreislaufstillstand unklarer Ursache. Nicht, wenn der Patient sich mit **Schutzreflexen** wehrt (Erbrechen, Laryngospasmus).',
        'Bereitlegen: Macintosh-Spatel, möglichst **Videolaryngoskop**, Magillzange, **Absaugung**, Beutel mit Sauerstoff.',
        'Kopf lagern (Vorsicht bei HWS-Verletzung), Mund öffnen, Sichtbares entfernen.',
        'Vom **rechten Mundwinkel** einführen, Zunge **nach links** schieben, nur unter Sicht vorgehen, keinen Kontakt zu den Zähnen.',
        'Ist der Kehldeckel sichtbar: **in Richtung des Griffs ziehen**, nicht hebeln. Fremdkörper mit der Magillzange fassen, danach noch einmal schauen.',
        'Risiken: Verletzung von Mund und Rachen, Zahnschäden, Aspiration, Laryngospasmus, **langsamer Puls** durch Reizung des Vagus.'
      ], q: 'SAA Laryngoskopie, SAA/BPR 2025 S. 27' },
      { t: 'Endobronchial absaugen (SAA)', p: [
        'Wann: Sekret, Blut oder Eiter verlegt die Atemwege **und** der Patient ist dadurch in Atemnot. Bei guter Sättigung und ruhiger Atmung verzichten.',
        'Vorher: jeden Schritt erklären, **Sauerstoff geben**, Monitor anlegen, Mund und Rachen absaugen. **Steril arbeiten**: Hände desinfizieren, sterile Handschuhe, steriler Katheter.',
        'Beim **Einatmen ohne Sog** vorschieben, bei leichtem Widerstand etwa **1 cm zurück**. Husten ist ein gutes Zeichen: Der Katheter liegt richtig.',
        'Dann Sog aufbauen und den Katheter **langsam zurückziehen**. Zum Wiederholen einen neuen sterilen Katheter nehmen.',
        '**Abbrechen** oder pausieren bei langsamem Puls (Reizung des Vagus, ggf. Atropin) und bei einem Krampf der Bronchien.',
        'Geht genauso über ein Tracheostoma oder einen Tubus.'
      ], q: 'SAA Endobronchiales Absaugen, SAA/BPR 2025 S. 36' }
    ],
    merke: [
      'Beutel-Masken-Beatmung langsam und mit wenig Druck – sonst wird der Magen beatmet.',
      'Wendltubus nicht bei Verdacht auf Schädelbasisbruch.',
      'Extraglottischer Atemweg nur ohne Schutzreflexe.',
      'Sichere Lagekontrolle = Kapnografie-Kurve über mehrere Atemzüge.',
      'LTS-D für Säuglinge und Kleinkinder vom NotSan nicht empfohlen.'
    ],
    fallen: [
      'Larynxtubus bei einem Patienten mit erhaltenen Schutzreflexen – Erbrechen und Laryngospasmus.',
      'Lage nur mit dem Stethoskop prüfen – Atemgeräusche können täuschen.',
      'Zu schnell und mit hohem Druck beatmen – Magenüberblähung, Regurgitation.',
      'Bei Trauma den Kopf überstrecken statt nur den Kiefer vorzuziehen.'
    ],
    links: [['inv', 'ega'], ['inv', 'ltsd'], ['inv', 'lmad'], ['inv', 'igel'], ['inv', 'laryngo'], ['inv', 'absaugen'], ['algo', 'als'], ['mega', 'vf'], ['fall', 'opioid'], ['fall', 'sht']],
    quellen: ['Themenfeld-3-Kompendium, PDF-S. 9–14', 'SAA Invasive Maßnahmen S. 23–27 (App-Daten)']
  },
  {
    sub: 'tf3-beat', stand: '23.12.2026',
    kurz: 'Beatmung mit **Überdruck** kehrt die normale Atmung um: Sie verbessert den Gasaustausch, senkt aber den venösen Rückstrom. **CPAP/NIV** hält die Alveolen offen und entlastet die Atemmuskulatur – beim kooperativen, spontan atmenden Patienten ohne Schock.',
    abschnitte: [
      { t: 'Spontanatmung und Überdruck', p: [
        'Spontan atmen = **Unterdruck** im Thorax: Luft und venöses Blut strömen hinein.',
        'Beatmen = **Überdruck**: weniger venöser Rückstrom (Vorlast ↓) → Blutdruck kann fallen. Beim Lungenödem ist genau das erwünscht.',
        '**PEEP** hält kollabierende Alveolen offen und verbessert die Oxygenierung.',
        '**Compliance** = Dehnbarkeit der Lunge, **Resistance** = Widerstand der Atemwege.'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 15' },
      { t: 'CPAP / NIV nach SAA', tab: [['', 'Inhalt'],
        ['Indikation', 'schwere respiratorische Partial- oder Globalinsuffizienz, CO-Vergiftung'],
        ['CPAP', 'kontinuierlicher positiver Druck, Patient atmet selbst'],
        ['NIV', 'zusätzlich Druckunterstützung beim Einatmen (z. B. bei COPD mit Erschöpfung)'],
        ['Kontraindikationen', 'bewusstlos/unkooperativ, keine Spontanatmung, **Spannungspneumothorax**, Verlegung/Erbrechen/GI-Blutung/Ileus, Gesichtsverletzung, **Schock (RRsys < 90 mmHg)**'],
        ['Durchführung', 'erklären, Maske zuerst von Hand halten, Einstellung nach Krankheitsbild (Starteinstellungen: App → Invasiv → CPAP/NIV), engmaschig AF, HF, RR, SpO₂']
      ], q: 'SAA Nichtinvasives CPAP/NIV (S. 28, App-Daten)' },
      { t: 'Maschinelle Beatmung', p: [
        '**Lungenschonend:** Atemzugvolumen ca. **6 ml/kg ideales Körpergewicht** (aus der Körpergröße, nicht dem tatsächlichen Gewicht).',
        'Atemzeitverhältnis normal **1:2**; bei Asthma/COPD **längere Ausatmung** (1:3 bis 1:4), damit die Luft entweichen kann.',
        '**Auto-PEEP:** Bei Obstruktion bleibt Luft gefangen → Druck steigt, Blutdruck fällt. Abhilfe: Beatmung kurz **diskonnektieren** und ausatmen lassen.',
        '**Damit es nicht wiederkommt:** niedrigere Atemfrequenz, kleines Atemzugvolumen, lange Ausatmung. Der nächste Atemzug kommt erst, wenn die Ausatmung beendet ist.',
        '**Rechnen:** Atemzugvolumen = 6 ml × ideales Gewicht; Atemminutenvolumen = Atemzugvolumen × Atemfrequenz. Beispiel 60 kg, 12/min: 360 ml × 12 = **4,3 l/min**.'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 16; Rechenweg: Grundlagenwissen' },
      { t: 'Kapnografie lesen', tab: [['Was du siehst', 'Was es bedeutet', 'Was du tust'],
        ['Rechteck, Wert 35–45 mmHg', 'Atemweg liegt richtig, Beatmung passt', 'weiter überwachen'],
        ['Kurve ist plötzlich weg (Null)', 'Schlauch ab, Atemweg verrutscht oder verlegt, Atemstillstand, Kreislaufstillstand', 'sofort Patient, Atemweg und Puls prüfen'],
        ['schräger Anstieg („Haifischflosse“)', 'Luft kommt nur langsam heraus: enge Bronchien', 'Ausatmung verlängern, Bronchien erweitern'],
        ['Wert steigt langsam', 'es wird zu wenig beatmet', 'Atemminutenvolumen erhöhen'],
        ['Wert ist zu niedrig oder fällt', 'zu viel beatmet **oder** wenig Blut kommt in der Lunge an (Schock, Lungenembolie)', 'Frequenz **und** Kreislauf prüfen']
      ], q: 'BPR Atemwegsmanagement S. 81 und Post-ROSC S. 94 (Normwerte), SAA/BPR 2025; Kurvenformen: Themenfeld-1-Kompendium, PDF-S. 26, und Grundlagenwissen' },
      { t: 'Problem unter Beatmung: DOPES', tab: [['Buchstabe', 'Ursache', 'prüfen / tun'],
        ['D – Dislokation', 'Tubus/EGA verrutscht', 'Kapnografie, Lage'],
        ['O – Obstruktion', 'Sekret, Abknicken, Beißen', 'absaugen, Schlauch prüfen'],
        ['P – Pneumothorax', 'Spannungspneu unter Überdruck', 'Auskultation, Entlastung'],
        ['E – Equipment', 'Sauerstoff leer, Gerät defekt', 'auf Beutel umsteigen'],
        ['S – Stacked breaths', 'Auto-PEEP bei Obstruktion', 'diskonnektieren, Ausatmen verlängern']
      ], p: [
        'Zuerst den **Patienten** ansehen, nicht das Gerät. Im Zweifel vom Gerät trennen und mit Beutel und 100 % Sauerstoff weiterbeatmen: Wird es sofort besser, lag es am Gerät oder an gefangener Luft.',
        'Vorbeugen: Beutel, Maske und Absaugung liegen **immer griffbereit**. Vor der Fahrt Sauerstoffvorrat berechnen, Schläuche sichern, nach **jedem Umlagern** Kapnografie und Atemgeräusche prüfen.'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 17; Vorbeugen: Grundlagenwissen' },
      { t: 'CPAP und NIV: Startwerte nach BPR', tab: [['', 'Kardiales Lungenödem (Sauerstoffmangel führt)', 'Asthma / COPD (CO₂-Anstieg führt)'],
        ['Start', 'FiO₂ 1,0 · PEEP 5 mbar · PS 0 mbar (= CPAP)', 'FiO₂ 0,4–1,0 angepasst · PEEP 3 mbar · PS 5 mbar (= NIV)'],
        ['Steigern', 'zuerst PEEP bis 10 mbar, dann PS 5, ggf. 8–12 mbar', 'PS auf 8–12 mbar, PEEP auf 5–7 mbar'],
        ['Warum', 'PEEP hält die Lungenbläschen offen: mehr Fläche für den Gasaustausch, weniger Atemarbeit, weniger Rückstrom zum Herzen (Vorlast ↓)', 'PS unterstützt das Einatmen: mehr Luft wird bewegt, CO₂ kann abgeatmet werden'],
        ['Unterschied SAA / BPR', 'gleich', 'SAA CPAP/NIV: Start mit PEEP 0 bei führender Hyperkapnie. **Für Asthma / COPD gilt der BPR: PEEP 3**']
      ], q: 'BPR Kardiales Lungenödem S. 144, BPR Bronchialobstruktion S. 124, SAA CPAP/NIV S. 28 (SAA/BPR 2025)' },
      { t: 'Sauerstoffvorrat berechnen', p: [
        '**Vorrat (Liter) = Flascheninhalt (Liter) × Druck (bar).** Beispiel: 2-Liter-Flasche mit 200 bar = 400 Liter.',
        '**Dauer (Minuten) = Vorrat ÷ Flow (l/min).** 400 l bei 10 l/min = 40 Minuten.',
        '**Reserve abziehen:** Rechne nicht bis null. Mit 20 bar Rest: 2 l × (200 − 20) bar = 360 Liter.',
        'Zeit für Umlagern und Verzögerungen einplanen; im RTW auf den Fahrzeugvorrat umstecken. Bei Beatmung verbraucht auch das Gerät Sauerstoff.'
      ], q: 'Grundlagenwissen (Volumen × Druck)' }
    ],
    merke: [
      'Überdruckbeatmung senkt den venösen Rückstrom – im Schock vorsichtig, beim Lungenödem hilfreich.',
      'CPAP/NIV nur beim wachen, kooperativen, spontan atmenden Patienten ohne Schock.',
      'Spannungspneumothorax ist eine Kontraindikation für CPAP/NIV.',
      'Lungenschonend ca. 6 ml/kg ideales Körpergewicht.',
      'Plötzliche Verschlechterung unter Beatmung: DOPES abarbeiten, im Zweifel auf den Beutel.'
    ],
    fallen: [
      'CPAP beim Patienten mit RRsys < 90 mmHg oder ohne ausreichende Spontanatmung.',
      'Atemzugvolumen nach dem tatsächlichen Gewicht eines adipösen Patienten berechnen.',
      'Bei Asthma/COPD zu schnell beatmen – Auto-PEEP, Blutdruckabfall.',
      'Steigende Beatmungsdrücke nur am Gerät suchen statt an Pneumothorax zu denken.'
    ],
    links: [['inv', 'cpap'], ['inv', 'entlastung'], ['inv', 'absaugen'], ['med', 'sauerstoff'], ['fall', 'lungenoedem'], ['fall', 'copd'], ['fall', 'co'], ['fall', 'spannungspneu']],
    quellen: ['Themenfeld-3-Kompendium, PDF-S. 15–17', 'SAA Nichtinvasives CPAP/NIV (S. 28, App-Daten)']
  },
  {
    sub: 'tf3-krank', stand: '28.12.2026',
    kurz: 'Die wichtigsten Atemnot-Krankheitsbilder: **Asthma** und **COPD-Exazerbation** (Obstruktion), **kardiales Lungenödem** und **Lungenembolie**. Sie unterscheiden sich in Auskultation, Vorgeschichte und Therapie – und manche Medikamente schaden beim falschen Bild.',
    abschnitte: [
      { t: 'Asthma und COPD', tab: [['', 'Asthma', 'COPD-Exazerbation'],
        ['Mechanismus', 'Bronchospasmus, Schleimhautschwellung, zäher Schleim – anfallsartig', 'chronische Entzündung, Überblähung („Air Trapping“)'],
        ['Patient', 'oft jung, Allergie, Auslöser', 'meist älter, Raucher, Infekt'],
        ['Befund', 'Giemen, verlängerte Ausatmung, Sprechdyspnoe', 'Giemen/Brummen, Lippenbremse, Fassthorax'],
        ['Sauerstoff-Ziel (SAA)', '92–96 %', '**88–92 %** (Hyperkapnierisiko)'],
        ['Alarmzeichen', '**„Silent Chest“**, Erschöpfung, Bewusstseinstrübung', 'Somnolenz (CO₂-Narkose), Erschöpfung']
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 18–19; SAA Sauerstoff (App-Daten)' },
      { t: 'Medikamente bei Bronchialobstruktion (SAA)', tab: [['Medikament', 'Dosis', 'Hinweis'],
        ['Salbutamol (inhalativ)', '> 12 J.: 2,5 mg · 4–12 J.: 1,25 mg', 'einmalige Repetition nach 10 min; nicht unter 4 Jahren'],
        ['Ipratropiumbromid (inhalativ)', '> 12 J.: 0,5 mg · 6–12 J.: 0,25 mg', '**nicht unter 6 Jahren**; Repetition nach 30 min'],
        ['Prednisolon', '> 12 J.: 80 mg i.v. · ≤ 12 J.: 2 mg/kg i.v. (max. 80 mg) oder 100 mg rektal', 'wirkt verzögert, erste unspezifische Effekte nach 10–20 min; trotzdem früh geben'],
        ['CPAP/NIV', 'bei schwerer Insuffizienz', 'besonders AECOPD mit Erschöpfung']
      ], p: [
        '**Reihenfolge (BPR, ab 6 Jahren):** Salbutamol → keine Besserung: Ipratropium → Zugang, Prednisolon → keine Besserung: NIV erwägen. Dazu Sauerstoff: Asthma 2–6 l/min, SpO₂ über 92 %.',
        '**Schneller Puls:** Er ist bei Atemnot normal und verbietet Salbutamol nicht. Vorsicht bei **symptomatischer Tachykardie**, also schnellem Puls **mit Herzbeschwerden** (Brustenge, Herzschwäche): Dann gibst du **weder Salbutamol noch Ipratropium** (BPR S. 123; beide SAA nennen es als Kontraindikation). Weiter geht es mit Sauerstoff, Zugang, Prednisolon und ggf. NIV.',
        '**Kinder (BPR):** 4–6 Jahre nur Salbutamol. **Unter 4 Jahren Epinephrin 4 mg vernebeln**, kein Salbutamol und kein Ipratropium. Danach wie oben: Sauerstoff mit SpO₂ über 92 %, Prednisolon, NIV erwägen.',
        '**NIV (Start nach BPR):** Druckunterstützung 5 mbar, PEEP 3 mbar, langsam steigern. Die Unterstützung nimmt Atemarbeit ab, der PEEP hält die Bronchien offen. Nur bei wachen, kooperativen Patienten, nicht bei Spannungspneumothorax.'
      ], q: 'SAA Salbutamol S. 67, Ipratropiumbromid S. 58, Prednisolon S. 66, Epinephrin S. 49, CPAP/NIV S. 28; BPR Bronchialobstruktion S. 123–124 (SAA/BPR 2025)' },
      { t: 'Kardiales Lungenödem', p: [
        'Linksherz staut zurück → Flüssigkeit in den Lungenbläschen: **feuchte Rasselgeräusche**, Orthopnoe, schaumiges Sputum, oft hoher Blutdruck.',
        'Kann auch **Giemen** machen („Asthma cardiale“) – Vorgeschichte und Blutdruck helfen bei der Unterscheidung.',
        'Therapie: **Oberkörper hoch, Beine tief**, Sauerstoff nach SAA, **Nitro** (nicht bei RRsys < 100, PDE-5-Hemmern, Rechtsherzinfarkt), **Furosemid 20 mg i.v.** (SAA, nicht unter 12 Jahren), **CPAP**.'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 21; SAA Glyceroltrinitrat, Furosemid (App-Daten); BPR S. 143' },
      { t: 'Lungenembolie', p: [
        'Thrombus (meist aus den Beinvenen) verlegt die Lungenarterie: **plötzliche Atemnot bei freier Lunge**, Tachykardie, atemabhängiger Schmerz, niedriges etCO₂.',
        'Der rechte Ventrikel überdehnt, drückt das Septum nach links → **obstruktiver Schock**.',
        'Volumen nur vorsichtig in kleinen Boli – zu viel verschlechtert die Rechtsherzfunktion.',
        'Heparin durch den NotSan nur bei **Wells ≥ 5 UND sPESI ≥ 1**, nach Ausschluss einer Aortendissektion.'
      ], q: 'Themenfeld-3-Kompendium, PDF-S. 22–23; SAA Heparin (App-Daten)' },
      { t: 'Atemnot einteilen (BPR Dyspnoe)', tab: [['Was führt?', 'Beispiele', 'Behandlung'],
        ['Sauerstoffmangel (Oxygenierungsproblem)', 'kardiales Lungenödem, Lungenembolie, **Asthmaanfall**', 'hochdosierter Sauerstoff, ggf. CPAP'],
        ['CO₂-Anstieg (Ventilationsproblem)', 'COPD-Exazerbation', 'angepasster Sauerstoff, ggf. NIV'],
        ['Mischform', 'Pneumonie', 'hochdosierter Sauerstoff, ggf. NIV'],
        ['Erschöpfung erkennen', 'schläfrig oder verwirrt, Atemfrequenz fällt ohne Besserung, flache Atmung, „stille Lunge“, Zyanose, Schaukelatmung, einzelne Wörter', 'Atmung unterstützen, Notarzt']
      ], p: [
        '**Asthma genau:** Der BPR Dyspnoe ordnet den Anfall beim Sauerstoffmangel ein (hochdosiert, CPAP). Der speziellere **BPR Bronchialobstruktion** nennt 2–6 l/min mit SpO₂ über 92 % und als letzte Stufe NIV. Erschöpft sich der Patient, steigt auch beim Asthma das CO₂.'
      ], q: 'BPR Dyspnoe S. 96–97 (Zuordnung am Flussdiagramm geprüft), BPR Bronchialobstruktion S. 123–124, SAA/BPR 2025; Themenfeld-3-Kompendium, PDF-S. 18–19' },
      { t: 'Wells und sPESI (BPR Lungenarterienembolie)', tab: [['Score', 'Punkte', 'Bedeutung'],
        ['Wells', 'Zeichen einer tiefen Venenthrombose 3 · andere Diagnose unwahrscheinlicher 3 · HF > 100/min 1,5 · frische OP oder Immobilisation 1,5 · frühere Thrombose / Embolie 1,5 · Tumor 1 · Bluthusten 1', '**≥ 5 = Lungenembolie wahrscheinlich**'],
        ['sPESI', 'je 1: Alter > 80 · Krebs · HF ≥ 110/min · RRsys < 100 mmHg · SpO₂ < 90 % · chronische Herz- oder Lungenerkrankung', '**≥ 1 = erhöhtes Risiko** für einen schweren Verlauf'],
        ['beide erfüllt', 'Heparin 5.000 I.E. i.v., einmalig', 'vorher Kontraindikationen prüfen'],
        ['Heparin nicht bei', 'HIT, aktiver Blutung, Magengeschwür, V.a. Schlaganfall, Aortensyndrom, großer OP / schwerem Trauma sowie Eingriff an ZNS oder Auge in den letzten 4 Wochen, unkontrollierter schwerer Hypertonie, therapeutischer Antikoagulation', 'Ausnahme Antikoagulation: nur beim ACS'],
        ['EKG', 'Rechtslagetyp, S-I-Q-III, P-pulmonale, negative T in V1–V3', 'nicht beweisend']
      ], q: 'BPR Lungenarterienembolie S. 149–150, SAA Heparin S. 56 (SAA/BPR 2025)' }
    ],
    merke: [
      'Silent Chest beim Asthma = lebensbedrohlich, nicht „besser“.',
      'COPD: Sauerstoff titrieren auf 88–92 %.',
      'Ipratropium nicht unter 6 Jahren, Salbutamol nicht unter 4 Jahren.',
      'Lungenödem: Herzbett, Nitro (KI beachten), Furosemid, CPAP.',
      'Lungenembolie: Atemnot bei freier Lunge – Wells und sPESI erheben.'
    ],
    fallen: [
      'Leise Lunge beim schweren Asthma als Besserung deuten.',
      'Beim Lungenödem flach lagern oder Volumen geben.',
      'Ipratropium beim 4-jährigen Kind vernebeln.',
      'Bei der Lungenembolie literweise Volumen geben.',
      'Prednisolon-Dosen verwechseln: Bronchialobstruktion > 12 J. 80 mg i.v., Anaphylaxie > 12 J. 250 mg i.v., Pseudokrupp 100 mg rektal.'
    ],
    links: [['algo', 'dyspnoe'], ['med', 'salbu'], ['med', 'ipra'], ['med', 'predni'], ['med', 'nitro'], ['med', 'furosemid'], ['med', 'heparin'], ['med', 'sauerstoff'], ['score', 'wells'], ['score', 'spesi'], ['inv', 'cpap'], ['fall', 'asthma'], ['fall', 'copd'], ['fall', 'lungenoedem'], ['fall', 'lae'], ['fall', 'hypervent']],
    quellen: ['Themenfeld-3-Kompendium, PDF-S. 18–23', 'SAA Salbutamol, Ipratropiumbromid, Prednisolon, Glyceroltrinitrat, Furosemid, Heparin, Sauerstoff (App-Daten)']
  }
);
window.ET_LERN.fragen.push(
  ['tf3-beat', 'Eine 2-Liter-Flasche zeigt 170 bar. Wie lange reicht sie bei 10 l/min, wenn 20 bar als Reserve bleiben?', ['30 Minuten', '34 Minuten', '17 Minuten', '60 Minuten'], [0], '2 l × 150 bar = 300 l; 300 l ÷ 10 l/min = 30 Minuten. 34 Minuten wären es ohne Reserve.', 'Grundlagenwissen'],
  // ---- tf3-a
  ['tf3-a', 'Ein Erwachsener hat sich verschluckt, hustet aber kräftig und spricht. Was tust du?', ['zum Husten ermutigen und beobachten', 'sofort Heimlich-Manöver', 'Rückenschläge', 'Laryngoskopie'], [0], 'Wirksamer Husten ist die beste Behandlung.', 'TF3'],
  ['tf3-a', 'Was ist bei unwirksamem Husten eines wachen Erwachsenen richtig?', ['5 Rückenschläge im Wechsel mit 5 Oberbauchkompressionen', 'nur Oberbauchkompressionen', 'sofort Thoraxkompressionen', 'blind mit dem Finger austasten'], [0], 'ERC/BPR: Rückenschläge und Heimlich im Wechsel.', 'TF3'],
  ['tf3-a', 'Der Patient mit Fremdkörper wird bewusstlos. Was tust du?', ['hinlegen und mit der Reanimation beginnen', 'vor dem Beatmen mit Laryngoskop und Magill-Zange unter Sicht nach dem Fremdkörper suchen', 'blind mit dem Finger austasten', 'weiter Heimlich im Liegen'], [0, 1], 'Kein blindes Austasten.', 'SAA Laryngoskopie'],
  ['tf3-a', 'Was ist beim Säugling mit unwirksamem Husten verboten?', ['Oberbauchkompressionen (Heimlich)', 'Rückenschläge in Kopftieflage', 'Thoraxkompressionen', 'Notarzt nachfordern'], [0], 'Leber und Milz liegen ungeschützt – Verletzungsgefahr.', 'TF3'],
  ['tf3-a', 'Wo liegt beim kleinen Kind die engste Stelle des Atemwegs?', ['am Ringknorpel unterhalb der Stimmritze', 'an der Stimmritze', 'in der Nase', 'an der Carina'], [0], 'Bis etwa zum 8.–10. Lebensjahr.', 'TF3'],
  ['tf3-a', 'Warum ist schon eine kleine Schwellung beim Säugling so gefährlich?', ['Der Widerstand steigt mit der 4. Potenz des kleineren Radius', 'Säuglinge atmen nur durch den Mund', 'Säuglinge haben keinen Hustenreflex', 'Weil der Kehlkopf tiefer liegt'], [0], '1 mm Schwellung kann den Widerstand ver-16-fachen.', 'TF3'],
  ['tf3-a', 'Welche Zeichen sprechen für eine Epiglottitis statt für Pseudokrupp?', ['bellender Husten', 'Speichel läuft aus dem Mund', 'Beginn nachts bei Schnupfen und Temperatur von 38 °C', 'Fieber von 39,5 °C, kloßige Sprache'], [1, 3], 'Zur Epiglottitis passen Temperatur über 38,5 °C, Speichelfluss und Schluckstörung, kaum Husten. Pseudokrupp: bellender Husten, Heiserkeit, Temperatur bis 38,5 °C.', 'BPR Obstruktion der oberen Atemwege, SAA/BPR 2025 S. 152; Themenfeld-3-Kompendium, PDF-S. 6'],
  ['tf3-a', 'Was ist bei Verdacht auf Epiglottitis absolut verboten?', ['mit dem Spatel in den Rachen schauen', 'das Kind beim Elternteil lassen', 'Notarzt nachfordern', 'Klinik voranmelden'], [0], 'Gefahr des Laryngospasmus mit Atemstillstand.', 'TF3'],
  ['tf3-a', 'Welche Adrenalin-Dosis nennt die SAA zum Vernebeln bei Schwellung der oberen Atemwege?', ['4 mg Epinephrin vernebeln', '0,5 mg i.m.', '1 mg i.v.', '0,01 mg/kg vernebeln'], [0], 'Repetition nach 10 min möglich.', 'SAA Epinephrin'],
  ['tf3-a', 'Welche Prednisolon-Gabe nennt die SAA beim Pseudokrupp des Kleinkinds?', ['100 mg rektal', '2 mg/kg i.v., max. 80 mg', '250 mg i.v.', '1 g i.v.'], [0], '2 mg/kg i.v. (max. 80 mg) gilt bei Bronchialobstruktion ≤ 12 J.', 'SAA Prednisolon'],
  ['tf3-a', 'Warum muss ein Pseudokrupp-Kind nach erfolgreicher Inhalation in die Klinik?', ['Die Schwellung kann nach Abklingen des Adrenalins zurückkehren (Rebound)', 'Weil Adrenalin süchtig macht', 'Nur zur Dokumentation', 'Es muss nicht in die Klinik'], [0], 'Rebound-Phänomen.', 'TF3'],
  ['tf3-a', 'Wie wird ein Patient nach Laryngektomie beatmet?', ['nur über das Halsstoma', 'über Mund und Nase', 'über Mund und Stoma gleichzeitig', 'gar nicht'], [0], 'Rachen und Luftröhre sind getrennt.', 'TF3'],
  ['tf3-a', 'In welcher Reihenfolge gehst du bei einem verlegten Tracheostoma vor?', ['Innenkanüle entfernen – absaugen – Cuff entblocken – Kanüle entfernen', 'Kanüle entfernen – absaugen – Innenkanüle entfernen', 'sofort Mund-zu-Mund-Beatmung', 'Cuff stärker blocken'], [0], 'Stufenweise, bis es besser wird. Danach beatmen: bei durchgängigem Kehlkopf zuerst mit der Maske (Stoma zuhalten), sonst über das Stoma.', 'BPR Tracheostoma, SAA/BPR 2025 S. 121'],
  ['tf3-a', 'Bei einem Patienten mit verlegtem Tracheostoma weiß niemand, ob der Kehlkopf entfernt wurde. Wie gibst du nach dem BPR Sauerstoff?', ['über das Tracheostoma', 'nur über Mund und Nase', 'erst nach einem Anruf beim Hausarzt', 'gar nicht, bis die Kanüle gewechselt ist'], [0], 'Unklar = behandeln wie bei verschlossenem Kehlkopf. Das Tracheostoma führt in jedem Fall in die Lunge.', 'BPR Tracheostoma, SAA/BPR 2025 S. 121'],
  ['tf3-a', 'Ein Erwachsener hat sich verschluckt. Welche Zeichen sprechen für eine schwere Atemwegsverlegung?', ['er kann nicht antworten', 'er kann vor dem Husten einatmen', 'inspiratorischer Stridor', 'inverse Atmung'], [0, 2, 3], 'Dazu kommt schwerste Atemnot. Antworten, lautes Husten und Einatmen vor dem Husten sprechen für eine leichte Verlegung.', 'BPR Fremdkörperaspiration, SAA/BPR 2025 S. 111'],
  // ---- tf3-tech
  ['tf3-tech', 'Maskenbeatmung gelingt trotz Optimierung nicht, der Patient würgt aber beim Guedeltubus. Was sagt der BPR Atemwegsmanagement?', ['Maskenbeatmung weiter optimieren', 'keinen extraglottischen Atemweg einlegen', 'sofort einen Larynxtubus einlegen', 'mit der Beatmung warten, bis die Reflexe weg sind'], [0, 1], 'Schutzreflexe sind eine Kontraindikation: Gefahr von Erbrechen und Laryngospasmus.', 'BPR Atemwegsmanagement S. 80; SAA EGA S. 23 (SAA/BPR 2025)'],
  ['tf3-tech', 'Wie führst du das Laryngoskop nach SAA?', ['vom rechten Mundwinkel, die Zunge wird nach links verlagert', 'bis zum Widerstand vorschieben, dann nach dem Kehldeckel suchen', 'sobald der Kehldeckel sichtbar ist, in Richtung des Griffs ziehen', 'Spatel an den oberen Schneidezähnen abstützen und hebeln'], [0, 2], 'Immer unter Sicht vorschieben, nie blind. Die Zähne nicht berühren: Hebeln bricht Zähne ab.', 'SAA Laryngoskopie, SAA/BPR 2025 S. 27'],
  ['tf3-tech', 'Beim endobronchialen Absaugen fällt die Herzfrequenz von 95 auf 40/min. Was tust du?', ['Absaugen sofort unterbrechen', 'Sauerstoff geben und beobachten, ggf. Atropin', 'schneller weitersaugen', 'den Katheter tiefer schieben'], [0, 1], 'Der Katheter reizt den Vagus (Reflexbradykardie).', 'SAA Endobronchiales Absaugen, SAA/BPR 2025 S. 36'],
  ['tf3-tech', 'Warum fällt beim Bewusstlosen der Atemweg zu?', ['Zunge und Weichteile erschlaffen und fallen nach hinten', 'Der Kehlkopf verkrampft immer', 'Die Lunge kollabiert', 'Weil der Puls zu langsam ist'], [0], 'Muskeltonusverlust – Esmarch, Hilfsmittel.', 'TF3'],
  ['tf3-tech', 'Wie öffnest du den Atemweg bei Verdacht auf HWS-Verletzung?', ['Kiefer vorziehen ohne Überstrecken, HWS manuell stabilisieren', 'Kopf stark überstrecken', 'Kopf zur Seite drehen', 'Kopf beugen'], [0], 'Manuelle In-line-Stabilisierung.', 'TF3'],
  ['tf3-tech', 'Was verhindert Luft im Magen bei der Beutel-Masken-Beatmung?', ['langsam und mit wenig Druck beatmen', 'schnell und kräftig beatmen', 'möglichst große Volumina', 'Maske locker halten'], [0], 'Zu hoher Druck öffnet die Speiseröhre.', 'TF3'],
  ['tf3-tech', 'Wann darf kein Wendltubus verwendet werden?', ['bei Verdacht auf Schädelbasisbruch', 'bei erhaltenen Schutzreflexen', 'bei Kindern über 10 Jahren', 'bei Bewusstlosigkeit'], [0], 'Gefahr der Fehllage nach intrakraniell.', 'TF3'],
  ['tf3-tech', 'Wie bestimmst du die Größe eines Guedeltubus?', ['Abstand Mundwinkel bis Ohrläppchen', 'Abstand Nase bis Kinn', 'nach dem Körpergewicht', 'nach dem Alter in Jahren'], [0], 'Wendl: Nasenspitze bis Ohrläppchen.', 'TF3'],
  ['tf3-tech', 'Was ist laut SAA eine Indikation für den extraglottischen Atemweg?', ['Herz-Kreislauf-Stillstand', 'Ateminsuffizienz mit Bewusstlosigkeit ohne Schutzreflexe', 'wacher Patient mit Atemnot', 'Hustenreiz'], [0, 1], 'Kontraindiziert bei erhaltenen Schutzreflexen.', 'SAA Extraglottischer Atemweg'],
  ['tf3-tech', 'Was sind laut SAA Kontraindikationen für den extraglottischen Atemweg?', ['erhaltene Schutzreflexe', 'komplette Verlegung der oberen Atemwege', 'Reanimation', 'Bewusstlosigkeit'], [0, 1], 'Bei Reanimation ist er gerade indiziert.', 'SAA Extraglottischer Atemweg'],
  ['tf3-tech', 'Für welche Patienten empfiehlt die SAA den Larynxtubus (LTS-D) dem NotSan nicht?', ['Neugeborene, Säuglinge und Kleinkinder', 'Erwachsene über 70', 'Schwangere', 'Patienten mit Reanimation'], [0], 'Altersbegrenzung laut SAA.', 'SAA Extraglottischer Atemweg'],
  ['tf3-tech', 'Was ist die sicherste Kontrolle der Tubus-/EGA-Lage?', ['Kapnografie mit Kurve über mehrere Atemzüge', 'Auskultation allein', 'beschlagener Tubus', 'Thoraxheben'], [0], 'Die anderen Zeichen sind unsicher.', 'TF3'],
  ['tf3-tech', 'Warum mehrere Atemzüge abwarten, bevor die Kapnografie als sicher gilt?', ['CO₂ aus dem Magen kann anfangs eine Kurve vortäuschen', 'Das Gerät braucht Zeit zum Aufheizen', 'Weil der Patient erst aufwachen muss', 'Gar nicht nötig'], [0], 'Bei Fehllage verschwindet die Kurve nach wenigen Atemzügen.', 'TF3'],
  ['tf3-tech', 'Welche Atemwegsmaßnahme ist laut SAA auch für den NotSan vorgesehen?', ['Laryngoskopie mit Magill-Zange zur Bolus-Entfernung', 'Koniotomie', 'endotracheale Intubation mit Narkose', 'Tracheotomie'], [0], 'Koniotomie und Narkose-Intubation sind ärztlich.', 'SAA Laryngoskopie'],
  ['tf3-tech', 'Was beschreibt die Merkhilfe LEMON?', ['Einschätzung eines schwierigen Atemwegs', 'Reihenfolge der Reanimation', 'Medikamente bei Asthma', 'Schockformen'], [0], 'Look, Evaluate 3-3-2, Mallampati, Obstruction, Neck mobility.', 'TF3'],
  // ---- tf3-beat
  ['tf3-beat', 'Was bewirkt Überdruckbeatmung am Kreislauf?', ['weniger venöser Rückstrom – Blutdruck kann fallen', 'mehr venöser Rückstrom', 'keine Wirkung', 'immer Blutdruckanstieg'], [0], 'Vorlast sinkt – beim Lungenödem erwünscht, im Schock gefährlich.', 'TF3'],
  ['tf3-beat', 'Wofür steht PEEP und was bewirkt er?', ['positiver Druck am Ende der Ausatmung – hält Alveolen offen', 'Spitzendruck beim Einatmen', 'Pulsfrequenz bei Beatmung', 'Sauerstoffanteil'], [0], 'Verbessert die Oxygenierung.', 'TF3'],
  ['tf3-beat', 'Was sind laut SAA Kontraindikationen für CPAP/NIV?', ['Spannungspneumothorax', 'Kohlenmonoxid-Vergiftung', 'RRsys von 80 mmHg', 'akute gastrointestinale Blutung'], [0, 2, 3], 'Grenze: Schock oder RRsys < 90 mmHg. Auch bei bewusstlosen oder unkooperativen Patienten nicht. Die Kohlenmonoxid-Vergiftung ist dagegen eine Indikation.', 'SAA CPAP/NIV, SAA/BPR 2025 S. 28'],
  ['tf3-beat', 'Was ist laut SAA eine Indikation für CPAP/NIV?', ['schwere respiratorische Insuffizienz', 'Kohlenmonoxid-Vergiftung', 'Atemstillstand', 'Erbrechen'], [0, 1], 'Ohne Spontanatmung ist CPAP nicht möglich.', 'SAA CPAP/NIV'],
  ['tf3-beat', 'Was unterscheidet NIV von CPAP?', ['NIV unterstützt zusätzlich das Einatmen mit Druck', 'NIV ist immer invasiv', 'CPAP gibt mehr Sauerstoff', 'Es gibt keinen Unterschied'], [0], 'CPAP: nur kontinuierlicher Druck.', 'TF3'],
  ['tf3-beat', 'Wie hilft man dem Patienten, CPAP zu tolerieren?', ['Ablauf erklären', 'Maske zuerst von Hand halten', 'Maske sofort fest anziehen', 'nichts sagen, damit er nicht nervös wird'], [0, 1], 'Laut SAA verbessert Erklären die Toleranz.', 'SAA CPAP/NIV'],
  ['tf3-beat', 'Welches Atemzugvolumen gilt als lungenschonend?', ['ca. 6 ml/kg ideales Körpergewicht', '10–12 ml/kg tatsächliches Gewicht', '500 ml bei jedem Erwachsenen', '3 ml/kg'], [0], 'Ideales Gewicht aus der Körpergröße.', 'TF3'],
  ['tf3-beat', 'Warum braucht ein Asthmatiker unter Beatmung eine lange Ausatmung?', ['damit die gefangene Luft entweichen kann (Auto-PEEP vermeiden)', 'weil er mehr Sauerstoff braucht', 'damit der Puls sinkt', 'weil die Einatmung schwerer ist'], [0], 'I:E bei Obstruktion etwa 1:3 bis 1:4.', 'TF3'],
  ['tf3-beat', 'Ein beatmeter COPD-Patient wird plötzlich hypoton, die Drücke steigen. Was hilft bei Auto-PEEP?', ['kurz diskonnektieren und ausatmen lassen', 'Frequenz erhöhen', 'größere Volumina', 'mehr PEEP'], [0], 'Danach langsamer beatmen.', 'TF3'],
  ['tf3-beat', 'Beatmeter Patient, ideales Körpergewicht 65 kg, 6 ml/kg, Atemfrequenz 12/min. Wie groß ist das Atemminutenvolumen?', ['etwa 4,7 Liter', 'etwa 3,9 Liter', 'etwa 7,8 Liter', 'etwa 0,4 Liter'], [0], '65 × 6 ml = 390 ml; 390 ml × 12 = 4.680 ml.', 'Grundlagenwissen'],
  ['tf3-beat', 'Die Kapnografie zeigt einen schrägen Anstieg wie eine Haifischflosse. Was bedeutet das?', ['Die Bronchien sind eng, Luft kommt langsam heraus', 'Der Tubus liegt in der Speiseröhre', 'Der Schlauch hat sich gelöst', 'Es wird zu viel beatmet'], [0], 'Ausatmung verlängern und Bronchien erweitern.', 'Themenfeld-1-Kompendium, PDF-S. 26'],
  ['tf3-beat', 'Wofür steht P im DOPES-Schema?', ['Pneumothorax', 'Pulslosigkeit', 'PEEP', 'Pupillen'], [0], 'D Dislokation, O Obstruktion, P Pneumothorax, E Equipment, S Stacked breaths.', 'TF3'],
  // ---- tf3-krank
  ['tf3-krank', 'Was bedeutet eine „Silent Chest“ beim schweren Asthma?', ['kaum noch Luftbewegung – lebensbedrohlich', 'Besserung des Anfalls', 'Lungenödem', 'Pneumothorax'], [0], 'Erschöpfung droht – Notarzt.', 'TF3'],
  ['tf3-krank', 'Welche Dosis Salbutamol nennt die SAA für Patienten über 12 Jahre?', ['2,5 mg inhalativ', '1,25 mg inhalativ', '5 mg i.v.', '0,5 mg inhalativ'], [0], '4–12 J.: 1,25 mg; einmalige Repetition nach 10 min.', 'SAA Salbutamol'],
  ['tf3-krank', 'Ab welchem Alter darf Ipratropiumbromid laut SAA gegeben werden?', ['ab 6 Jahren', 'ab 1 Jahr', 'ab 12 Jahren', 'in jedem Alter'], [0], 'Keine Anwendung unter 6 Jahren.', 'SAA Ipratropiumbromid'],
  ['tf3-krank', 'Welches Sauerstoff-Ziel gilt bei der COPD-Exazerbation?', ['SpO₂ 88–92 %', '92–96 %', '94–98 %', '100 %'], [0], 'Hyperkapnierisiko.', 'SAA Sauerstoff'],
  ['tf3-krank', 'Welche Befunde passen eher zur COPD-Exazerbation als zum Asthma?', ['Atemnot kurz nach Kontakt mit Katzenhaaren', 'Fassthorax und Lippenbremse', 'beschwerdefrei zwischen den Anfällen', 'seit Jahren Raucher mit täglichem Auswurf'], [1, 3], 'Dazu passen ein höheres Alter und Schläfrigkeit durch den CO₂-Anstieg. Ein Allergie-Auslöser und beschwerdefreie Zeiten passen zum Asthma.', 'TF3'],
  ['tf3-krank', 'Welche Befunde sprechen für ein kardiales Lungenödem?', ['schaumiger Auswurf', 'stechender Schmerz beim Einatmen bei freier Lunge', 'Rasseln, das man ohne Stethoskop hört', 'Orthopnoe'], [0, 2, 3], 'Auch Giemen ist möglich („Asthma cardiale“). Ein atemabhängiger Schmerz bei freier Lunge lässt an eine Lungenembolie denken.', 'BPR Kardiales Lungenödem, SAA/BPR 2025 S. 143–144; Themenfeld-3-Kompendium, PDF-S. 21'],
  ['tf3-krank', 'Welche Furosemid-Dosis nennt die SAA?', ['20 mg langsam i.v.', '40 mg i.m.', '80 mg i.v.', '1 mg/kg'], [0], 'Einmalige Repetition nach 15 min; nicht unter 12 Jahren.', 'SAA Furosemid'],
  ['tf3-krank', 'Was gehört zur Therapie des kardialen Lungenödems?', ['Oberkörper hoch, Beine tief', '500 ml Vollelektrolytlösung wegen des schnellen Pulses', 'CPAP', 'Nitro 0,4 mg s.l. bei RRsys 170 mmHg'], [0, 2, 3], 'Dazu Sauerstoff und Furosemid 20 mg i.v. Bei Nitro die Kontraindikationen beachten, z. B. RRsys < 100 mmHg und PDE-5-Hemmer. Volumen verschlechtert das Ödem.', 'BPR Kardiales Lungenödem, SAA/BPR 2025 S. 143; SAA Glyceroltrinitrat S. 55'],
  ['tf3-krank', 'Was ist typisch für die Lungenembolie?', ['plötzliche Atemnot bei freier Lunge', 'beidseits feuchte Rasselgeräusche', 'langsamer Beginn mit Fieber', 'niedriges etCO₂'], [0, 3], 'Dazu kommen Tachykardie und oft ein stechender, atemabhängiger Schmerz. Das etCO₂ sinkt, weil weniger Blut durch die Lunge fließt. Rasselgeräusche passen zum Lungenödem, ein langsamer Beginn mit Fieber zur Pneumonie.', 'BPR Lungenarterienembolie, SAA/BPR 2025 S. 149, BPR Dyspnoe S. 96; Themenfeld-3-Kompendium, PDF-S. 22'],
  ['tf3-krank', 'Warum kann bei der Lungenembolie ein Schock entstehen?', ['Der rechte Ventrikel überdehnt und der linke wird schlecht gefüllt', 'Durch Blutverlust', 'Durch allergische Reaktion', 'Durch Hypoglykämie'], [0], 'Obstruktiver Schock.', 'TF3'],
  ['tf3-krank', 'Kann ein Lungenödem Giemen verursachen?', ['ja – „Asthma cardiale“', 'nein, nie', 'nur bei Kindern', 'nur mit Fieber'], [0], 'Vorgeschichte und Blutdruck helfen bei der Abgrenzung.', 'TF3']
);
window.ET_LERN.karten.push(
  ['tf3-krank', 'Lungenembolie: Welche beiden Scores müssen vor der Heparingabe erfüllt sein?', ['Wells-Score ≥ 5 Punkte (Embolie wahrscheinlich)', 'sPESI-Score ≥ 1 Punkt (Risiko für schweren Verlauf)', 'danach Kontraindikationen prüfen, Heparin 5.000 I.E. i.v.'], 'BPR Lungenarterienembolie S. 149'],
  ['tf3-beat', 'NIV bei COPD: Startwerte nach BPR – und was nennt die SAA?', ['BPR Bronchialobstruktion: PEEP 3 mbar, PS 5 mbar, FiO₂ 0,4–1,0', 'SAA CPAP/NIV bei führender Hyperkapnie: PEEP 0, PS 5 mbar', 'für die COPD gilt der BPR'], 'BPR S. 124, SAA S. 28'],
  ['tf3-beat', 'Wie berechnest du, wie lange eine Sauerstoffflasche reicht?', ['Flascheninhalt (l) × Druck (bar) = Vorrat in Litern', 'Vorrat ÷ Flow (l/min) = Minuten', 'vorher eine Reserve abziehen, z. B. 20 bar'], 'Grundlagenwissen'],
  // ---- tf3-a
  ['tf3-a', 'Fremdkörper Erwachsener – Vorgehen?', ['Husten wirksam: ermutigen', 'unwirksam: 5 Rückenschläge / 5 Oberbauchkompressionen', 'bewusstlos: CPR 30:2, Laryngoskopie + Magill unter Sicht', 'nach Heimlich ärztlich abklären'], 'TF3'],
  ['tf3-a', 'Fremdkörper Säugling (< 1 Jahr)?', ['5 Rückenschläge in Kopftieflage', '5 Thoraxkompressionen', 'im Wechsel', 'kein Heimlich!'], 'TF3'],
  ['tf3-a', 'Pseudokrupp vs. Epiglottitis – Kernunterschied?', ['Pseudokrupp: bellender Husten, heiser, langsam, wenig Fieber', 'Epiglottitis: kaum Husten, Speichelfluss, hohes Fieber, schnell', 'Epiglottitis: Rachen nicht inspizieren'], 'TF3'],
  ['tf3-a', 'Pseudokrupp – Therapie nach SAA?', ['beruhigen, beim Elternteil lassen', 'Adrenalin 4 mg vernebeln', 'Prednisolon 100 mg rektal (Kleinkinder)', 'immer Transport (Rebound)'], 'SAA Epinephrin, Prednisolon'],
  ['tf3-a', 'Kindlicher Atemweg – Besonderheiten?', ['großer Hinterkopf', 'große Zunge, hoher Kehlkopf', 'engste Stelle: Ringknorpel', 'kleine Schwellung = großer Widerstand (1/r⁴)'], 'TF3'],
  ['tf3-a', 'Tracheostoma verlegt, aber du weißt nicht, ob der Kehlkopf durchgängig ist. Was gilt nach dem BPR?', ['behandeln wie einen verschlossenen Kehlkopf', 'Sauerstoff über das Tracheostoma', 'Grund: dieser Weg führt bei beiden Formen in die Lunge'], 'BPR Tracheostoma, SAA/BPR 2025 S. 121'],
  ['tf3-a', 'Tracheotomie vs. Laryngektomie?', ['Tracheotomie: Kehlkopf da, Verbindung Mund/Nase–Trachea besteht', 'Laryngektomie: Kehlkopf weg, nur Halsatmung', 'Laryngektomie: nur über das Stoma beatmen'], 'TF3'],
  ['tf3-a', 'Verlegtes Tracheostoma – Stufen?', ['Innenkanüle entfernen', 'absaugen', 'Cuff entblocken (Kehlkopf durchgängig)', 'Kanüle entfernen', 'beatmen – keine neue Kanüle nötig'], 'BPR Tracheostoma, SAA/BPR 2025 S. 121–122'],
  // ---- tf3-tech
  ['tf3-tech', 'Guedel vs. Wendl?', ['Guedel: Mundwinkel–Ohrläppchen, nur ohne Schutzreflexe', 'Wendl: Nasenspitze–Ohrläppchen, besser toleriert', 'Wendl nicht bei Schädelbasisbruch'], 'TF3'],
  ['tf3-tech', 'Extraglottischer Atemweg – Indikation und Kontraindikation (SAA)?', ['Indikation: Kreislaufstillstand; Bewusstlosigkeit ohne Schutzreflexe mit Ateminsuffizienz', 'KI: erhaltene Schutzreflexe, komplette obere Verlegung'], 'SAA Extraglottischer Atemweg'],
  ['tf3-tech', 'Lagekontrolle – sicher und unsicher?', ['sicher: Kapnografie-Kurve über mehrere Atemzüge', 'unsicher: Thoraxheben, Auskultation, Beschlag, SpO₂', 'nach jeder Umlagerung neu prüfen'], 'TF3'],
  ['tf3-tech', 'Beutel-Masken-Beatmung – worauf achten?', ['C-Griff, ggf. beidhändig', 'Atemweg offen (Esmarch, Guedel)', 'langsam und mit wenig Druck', 'Thoraxheben beobachten'], 'TF3'],
  ['tf3-tech', 'BPR Atemwegsmanagement: Wann reicht die Atmung nicht aus?', ['SpO₂ unter 90 %', 'Zyanose', 'Atemfrequenz unter 8 oder über 30/min', 'Brustkorb bewegt sich auffällig'], 'BPR Atemwegsmanagement, SAA/BPR 2025 S. 80'],
  ['tf3-tech', 'Maskenbeatmung klappt nicht – was verbesserst du, bevor du einen extraglottischen Atemweg einlegst?', ['Kopf besser lagern', 'Maske mit zwei Händen halten (doppelter C-Griff)', 'Guedel- oder Wendltubus', 'technische Fehler ausschließen'], 'BPR Atemwegsmanagement, SAA/BPR 2025 S. 80'],
  ['tf3-tech', 'Endobronchiales Absaugen: Wann mit Sog, wann ohne?', ['vorschieben beim Einatmen ohne Sog', 'bei leichtem Widerstand etwa 1 cm zurück', 'nur beim langsamen Zurückziehen mit Sog'], 'SAA Endobronchiales Absaugen, SAA/BPR 2025 S. 36'],
  ['tf3-tech', 'LEMON?', ['Look – äußerer Eindruck', 'Evaluate 3-3-2', 'Mallampati', 'Obstruktion', 'Neck – HWS-Beweglichkeit'], 'TF3'],
  ['tf3-tech', 'Atemwegsmaßnahmen – wer macht was?', ['NotSan: Lagerung, Hilfsmittel, BMB, EGA, Laryngoskopie + Magill (Bolus)', 'Notarzt: Narkose-Intubation, Koniotomie'], 'SAA Invasive Maßnahmen'],
  // ---- tf3-beat
  ['tf3-beat', 'CPAP/NIV – Kontraindikationen (SAA)?', ['bewusstlos / unkooperativ', 'keine Spontanatmung', 'Spannungspneumothorax', 'Erbrechen, Verlegung, GI-Blutung, Ileus', 'Gesichtsverletzung', 'Schock: RRsys < 90 mmHg'], 'SAA CPAP/NIV'],
  ['tf3-beat', 'Kapnografie: Die Kurve ist plötzlich weg. Woran denkst du?', ['Schlauch hat sich gelöst', 'Atemweg verrutscht oder verlegt', 'Atemstillstand oder Kreislaufstillstand', 'also: sofort Patient, Atemweg und Puls prüfen'], 'Grundlagenwissen'],
  ['tf3-beat', 'CPAP vs. NIV?', ['CPAP: kontinuierlicher Druck, Patient atmet selbst', 'NIV: zusätzlich Druckunterstützung beim Einatmen'], 'TF3'],
  ['tf3-beat', 'Überdruckbeatmung – Wirkung auf den Kreislauf?', ['venöser Rückstrom ↓ (Vorlast ↓)', 'Blutdruck kann fallen', 'beim Lungenödem erwünscht'], 'TF3'],
  ['tf3-beat', 'Lungenschonende Beatmung?', ['ca. 6 ml/kg ideales Körpergewicht', 'I:E 1:2, bei Obstruktion 1:3–1:4', 'PEEP'], 'TF3'],
  ['tf3-beat', 'DOPES?', ['Dislokation', 'Obstruktion', 'Pneumothorax', 'Equipment', 'Stacked breaths (Auto-PEEP)'], 'TF3'],
  ['tf3-beat', 'Auto-PEEP – Zeichen und Hilfe?', ['steigende Drücke, Blutdruckabfall bei Obstruktion', 'kurz diskonnektieren', 'Ausatemzeit verlängern, langsamer beatmen'], 'TF3'],
  // ---- tf3-krank
  ['tf3-krank', 'Bronchialobstruktion – Medikamente (SAA)?', ['Salbutamol > 12 J. 2,5 mg / 4–12 J. 1,25 mg', 'Ipratropium > 12 J. 0,5 mg / 6–12 J. 0,25 mg (nicht < 6 J.)', 'Prednisolon > 12 J. 80 mg i.v. / ≤ 12 J. 2 mg/kg i.v. (max. 80 mg) oder 100 mg rektal', 'Sauerstoff nach Ziel'], 'SAA (App-Daten)'],
  ['tf3-krank', 'Asthma vs. COPD?', ['Asthma: anfallsartig, oft jung, Allergie', 'COPD: älter, Raucher, Überblähung, Lippenbremse', 'O₂-Ziel COPD 88–92 %'], 'TF3'],
  ['tf3-krank', 'Alarmzeichen beim Asthma?', ['Silent Chest', 'Erschöpfung', 'Bewusstseinstrübung', 'Sprechen nur in Wörtern'], 'TF3'],
  ['tf3-krank', 'Kardiales Lungenödem – Therapie?', ['Oberkörper hoch, Beine tief', 'Sauerstoff nach SAA', 'Nitro (KI: RRsys < 100, PDE-5, Rechtsherzinfarkt)', 'Furosemid 20 mg i.v. (≥ 12 J.)', 'CPAP'], 'SAA (App-Daten)'],
  ['tf3-krank', 'Lungenembolie – Hinweise und Therapie?', ['Atemnot bei freier Lunge, Tachykardie, niedriges etCO₂', 'Sauerstoff, vorsichtig Volumen', 'Heparin nur bei Wells ≥ 5 UND sPESI ≥ 1'], 'SAA Heparin'],
  ['tf3-krank', 'Atemnot mit Giemen – woran außer Asthma denken?', ['COPD-Exazerbation', 'Lungenödem („Asthma cardiale“)', 'Anaphylaxie', 'Fremdkörper (einseitig)'], 'TF3']
);
