/* EinsatzTrainer – Seite „So funktioniert's“ (Fahrplan Schritt 34, ENTSCHIEDEN 09.12.2026): Einstieg für neue Nutzer.
 * AKTUELL HALTEN: Jede sichtbare Änderung an der App (neuer Hub-Eintrag, neuer Tab, neue Funktion) hier nachtragen –
 * der Skill /release fragt danach, und der Selbsttest prüft, dass jeder Eintrag der Hubs Training, Wissen und Einsatz
 * hier mit seinem Namen vorkommt (Schritt 8zc in tests/run.html).
 * Aufbau: abschnitte[] mit t (Überschrift), icon, p[] (Absätze), optional tabs[] (Rundgang), schritte[] (nummeriert),
 * links[] ([href, Text]), install: true (Installationshilfe für das aktuelle Gerät einfügen). **fett** ist erlaubt. */
window.ET_ANLEITUNG = {
  intro: 'Der EinsatzTrainer ist dein Übungs-Rettungswagen: Fälle wie echte Einsätze spielen, Wissen nachlesen und im Dienst schnell nachschlagen – alles nach SAA/BPR 2025 und komplett offline. Hier siehst du, wie alles zusammenhängt; tippe unten an, was dich interessiert.',
  abschnitte: [
    {
      id: 'start', icon: '📲', t: 'Installieren, offline, Updates',
      p: [
        'Installiere die App auf deinem Handy: Dann startet sie wie eine normale App vom Startbildschirm und funktioniert **ohne Internet**.',
        'Nach dem ersten Öffnen liegt alles auf deinem Gerät – Fälle, Lernseiten, Karten, Medikamente. Im Funkloch auf der Wache geht alles weiter.',
        'Neue Versionen lädt die App selbst. Ist eine bereit, erscheint unten **„Jetzt aktualisieren“** – antippen, fertig. Mitten im Fall oder in der Prüfung stört der Hinweis nicht, er kommt danach. Von Hand: Profil → Einstellungen → „Nach Update suchen“.',
        'Auf welchem Stand die Inhalte sind (**SAA/BPR 2025, Stand 30.04.2025**, nächste geplante Überarbeitung Juli 2027), steht ganz unten auf dieser Seite, im Profil und im Tab Einsatz – im Profil zusätzlich unter „App installieren“.'
      ],
      install: true,
      links: [['#/profil/install', 'App installieren']]
    },
    {
      id: 'tabs', icon: '🧭', t: 'Die fünf Tabs',
      p: ['Unten (am PC oben) wechselst du zwischen fünf Bereichen. Oben rechts ist dein **Profil**.'],
      tabs: [
        { name: 'Heute', href: '#/', icon: '☀️', text: 'Dein Startpunkt: beim allerersten Öffnen eine kurze Begrüßung, die verschwindet, sobald du irgendetwas lernst (Fall, Quiz, Karten …); solange du noch keinen Fall gespielt hast, steht „Ersten Fall spielen“ oben. Danach: Fall fortsetzen, Zufallsfall (ohne Titel – wie eine echte Alarmierung) – nach einem schwachen Fall zuerst „Nochmal“ –, Empfehlungen für heute und „Wiederholen“ mit Wissenslücke und fälligen Karten.' },
        { name: 'Training', href: '#/training', icon: '🚑', text: 'Selbst handeln und üben.', items: [
          ['Fälle', 'Mit Live-Monitor – von der Alarmierung bis zur Übergabe, mit Auswertung; dazu der Ordner ⚖️ Recht, Organisation & Kommunikation mit Entscheidungs-Szenarien (Geschichte in Abschnitten, nach jedem eine Frage). Die Suche findet Fälle auch über Diagnose und Alltagswörter („Herzinfarkt“, „Unterzucker“)'],
          ['Megacode', 'Reanimation nach ALS und PLS; bei der Rhythmusanalyse liest du den Rhythmus selbst am Monitor ab – das Protokoll nennt ihn erst nach deiner Entscheidung. Du kannst jederzeit unterbrechen und später weitermachen'],
          ['EKG-Trainer', 'Rhythmus erkennen, schockbar oder nicht, STEMI lokalisieren; nach einer falschen Antwort siehst du, warum deine Wahl nicht passt; am Ende stehen alle verwechselten Streifen mit Link ins Lexikon und „Fehler üben“'],
          ['Skill-Trainer', 'Maßnahmen Schritt für Schritt, mit den typischen Fallen; Heute und der Lernplan öffnen einen neuen Skill zuerst im Lernmodus'],
          ['Sichtung (MANV)', 'viele Verletzte nacheinander nach PRIOR einstufen: Rot, Gelb oder Grün; Lernen mit Begründung oder Prüfung mit Uhr; dazu ein Busunfall als ganzer Einsatz von der ersten Meldung bis zur Übergabe'],
          ['Quiz gemischt', '10 Fragen aus allen Themenfeldern'],
          ['Verdachtsdiagnose üben', 'kurze Fallvignette → Verdachtsdiagnose']
        ] },
        { name: 'Wissen', href: '#/wissen', icon: '📖', text: 'Nachlesen und verstehen. Die Suche oben findet Lernseiten, Abschnitte, Krankheitsbilder, die Bilder im EKG-Lexikon („Kammerflimmern“, „WPW“) und deine eigenen Notizen.', items: [
          ['Themenfelder', 'Lernseiten, Quiz und Karteikarten je Themenfeld der Ausbildung; auf langen Lernseiten bleibt beim Scrollen oben eine Leiste „Inhalt“ – sie zeigt, in welchem Abschnitt du bist, und springt zu jedem anderen. Wo das Lehrbuch (Themenfeld-Kompendium) von der SAA/BPR abweicht, steht das am Ende der Lernseite unter „Abweichungen im Lehrbuch“ – oben der SAA/BPR-Wert, darunter die Lehrbuch-Angabe'],
          ['Karteikarten', 'alle Karten der App in einem Plan: fällige zuerst, dann neue; im Themenfeld nur die Karten dieses Themenfelds. Jede Frage gibt es nur einmal – passt sie zu mehreren Themenfeldern, steht sie in jedem davon und zählt überall mit'],
          ['Krankheitsbilder', 'Kompendium mit Prüfungsfragen'],
          ['Herangehensweise', 'von der Einsatzstelle (Sicherheit) bis zur Übergabe; <c>ABCDE mit Normwerten: oben Patient (Erwachsene, Kind, Schwanger, Geriatrisch) und Notfall (z. B. Trauma, Neuro) antippen – die App merkt sich deine Auswahl'],
          ['EKG: Rhythmus-Lexikon', 'alle Rhythmen mit Kriterien und Beispiel-EKG'],
          ['Prüfungsfallen & SAA-/BPR-Unterschiede', 'die häufigsten Verwechslungen im Examen und was gilt, wenn SAA und BPR sich unterscheiden'],
          ['Meine Begriffe', 'deine eigenen Erklärungen und Notizen zu Medikamenten']
        ] },
        { name: 'Prüfung', href: '#/pruefung', icon: '🎓', text: 'Vorbereitung nach dem Aufbau des Staatsexamens. Trag deinen Prüfungstermin ein und wähle, wie viel Zeit du hast: 5, 15, 45 oder 120 Minuten. Du beantwortest offene Aufgaben – in der App oder auf Papier – und vergleichst sie mit Kernpunkten und Musterlösung. Unterbrichst du, bleibt alles erhalten; bei 45 und 120 Minuten läuft die Zeit weiter. Neu im Thema? Bei 5 und 15 Minuten zeigt dir „Erst kurz lesen“ vorher die passenden Abschnitte.', items: [
          ['Lernplan', 'Prüfungstermin, Zeit pro Lerntag und Lerntage pro Woche eintragen. Danach zeigt „Heute“ jeden Tag eine kurze Liste: erst lernen, dann üben, zum Schluss simulieren. Erledigtes hakt sich selbst ab, und nach verpassten Tagen rechnet der Plan neu'],
          ['Klausur 1, Klausur 2, Klausur 3', 'je Prüfungsteil Module mit Lernseiten, Quiz und Karten; offene Prüfungsaufgaben gibt es für alle Module der drei Klausuren. Bei 120 Minuten wählst du, welche Klausur du schreibst. Vor langen Übungen siehst du, was dich erwartet; die Uhr startet erst danach, und Pause hält sie an'],
          ['Mündliche Prüfung', 'Prüfungsgespräche zu den drei Themenbereichen: Fall lesen, jede Frage laut beantworten (die Sprechzeit läuft mit), mit den Kernpunkten vergleichen und auf die Nachfrage der Prüferin antworten. Wer lieber schreibt, wählt „Stichworte schreiben“. „Ganze mündliche Prüfung üben“ nimmt je ein Gespräch aus jedem Bereich'],
          ['Praktische Prüfung', '„Prüfungstag“ mit vier Fällen (internistisch, Trauma, Reanimation, ein weiterer) und Fachgespräch nach jedem Fall; bei einem Fall kommen Zielklinik, Anmeldung und Übergabe dazu. In jedem Modul geht auch nur ein Fall mit Fachgespräch (etwa 20 Minuten)'],
          ['Eigene Notizen zu Fachwörtern', 'in Falltext, Frage, Kernpunkten und Musterlösung ein Wort markieren und „Notiz“ tippen; alle Notizen stehen unter Wissen → „Meine Begriffe“'],
          ['Schnelltest', 'Fall, 30 Fragen und Megacode mit Bericht']
        ] },
        { name: 'Einsatz', href: '#/einsatz-ordner', icon: '💊', text: 'Schnell nachschlagen im Dienst. Die Suche oben findet Medikamente (auch über gängige Handelsnamen, z. B. Dormicum, und Alltagswörter: „Asthma“ oder „STEMI“ zeigt alle Medikamente des BPR in dessen Reihenfolge), Scores, Algorithmen und Maßnahmen; bei einem Tippfehler schlägt sie vor, was du meintest („Meintest du: …“). Genauso suchst du in Leitsymptomen, Reanimation, Krankheitsbildern und invasiven Maßnahmen („Ohnmacht“, „Stromstoß“, „Lungenembolie“, „Braunüle“); oben steht, was im Titel oder als Alltagswort passt. Jede Suche merkt sich deinen Begriff, solange die App offen ist: Treffer öffnen, zurück – Begriff und Treffer stehen noch da. Antippen markiert ihn, Tippen ersetzt ihn.', items: [
          ['Medikamente & Dosisrechner', 'jede Anwendung nach SAA/BPR 2025, Dosis für Alter und Gewicht – nie über der Höchstdosis; die Kontraindikationen der gewählten Anwendung stehen offen über der Dosis, solche nur für eine andere Anwendung zugeklappt darunter; das Dosisfeld nennt Medikament und Weg; darf der Patient das Medikament laut SAA nicht bekommen, steht dort der Grund statt der Zahl (Rechenwert hinter „Schema trotzdem ansehen“); passen Alter und Gewicht kaum zusammen, fragt die App direkt an der Dosis nach; krumme Dosen sind passend zum Volumen gerundet („≈ 9,5 mg“, genauer Wert daneben); fehlt ein Medikament auf dem RTW Köln, steht das gleich darüber, mit Knöpfen zu den Alternativen an Bord; das Volumen für die Ampulle auf dem RTW steht zuerst, gerundet auf das, was du aufziehen kannst („≈ 0,38 ml“), der genaue Wert daneben – im Fall genauso. Ist die Ampulle eindeutig, steht das Volumen mit der Konzentration schon oben in der gewählten Anwendung. Alter und Gewicht bleiben eingestellt – nach einer Stunde fragt die App „Noch derselbe Patient?“'],
          ['Scores & Schemata', 'Schnellrechner: GCS, BE-FAST, NEXUS, qSOFA, NEWS2 und mehr; eine Entwarnung erscheint erst, wenn alles bewertet ist oder du „Alle geprüft, keins trifft zu“ antippst; ganz oben <c>ABCDE nach Notfallart mit Normwerten'],
          ['Reanimation', 'ALS, PLS, Neugeborene, Post-ROSC'],
          ['Leitsymptome (BPR)', 'Dyspnoe, Brustschmerz, Synkope, Blutung, Schock, Neuro …'],
          ['Invasive Maßnahmen', 'Zugänge, Atemweg, Blutung, Elektrotherapie nach SAA']
        ] }
      ],
      links: [['#/profil', '👤 Profil: Level, Lernfortschritt, Erfolge, Sicherung, Einstellungen']]
    },
    {
      id: 'lernen', icon: '🔁', t: 'So lernst du mit der App',
      schritte: [
        '**Fall spielen:** Alarmierung lesen, Patient untersuchen (<c>ABCDE), Maßnahmen und Medikamente wählen, übergeben nach SINNHAFT. Thorax und Abdomen untersuchst du Schritt für Schritt: „Thorax untersuchen (IPPAF)“ unter B, „Abdomen untersuchen (IAPPF)“ unter E – jeder Schritt einzeln, der Befund steht direkt beim Schritt. Beim Bauch erst hören, dann tasten. Medikamente stehen nach Indikation gruppiert, oben die zuletzt gegebenen; ob die Dosis abgefragt wird, stellst du unter Fall-Einstellungen ein. Braucht ein Medikament einen Zugang und es liegt noch keiner, bietet die App „Zugang legen“ an. Am Handy steht das Ergebnis der letzten Maßnahme oben neben der Uhr; Antippen öffnet das ganze Protokoll. Der Monitor zeigt Kurven, sobald EKG, SpO₂ oder Kapnografie angeschlossen sind; das „?“ beim SpO₂-Wert erklärt die blaue Pulskurve (Pleth). Während Fall, Megacode und schriftlicher Prüfung ist die Tab-Leiste ausgeblendet. Auf dem Handy zeigt die Leiste oben neue Befunde (sie blinkt kurz; Hinweise und Fehler erscheinen zusätzlich unten über der Fall-Leiste – Antippen öffnet das Protokoll) und die Vitalwerte, sobald der Monitor aus dem Bild scrollt, und die Leiste unten hat Rückgängig, den Sprung zwischen Monitor und Maßnahmen und die Übergabe („Fall neu starten“ steht unter Fall-Einstellungen); fehlen bei der Übergabe Verdachtsdiagnose oder Transportziel, fragt die App einmal nach. „Abbrechen ohne Wertung“ (in der Übergabe und unter Fall-Einstellungen) beendet den Fall, ohne dass er zählt. Am Computer gehen Tasten: / Maßnahme suchen, Z Rückgängig, P Protokoll, E Einschätzung, U Übergabe.',
        '**Kritisch oder nicht?** Du entscheidest zweimal. Zu Beginn der Ersteindruck: „potenziell kritisch“ oder „potenziell nicht kritisch“ – nur nach dem, was du siehst. Nach dem <c>ABCDE legst du dich mit dem Knopf „Einschätzung“ über den Maßnahmen fest: kritisch, zeitkritisch oder nicht kritisch. Gemeint ist der Zustand beim Eintreffen. Erst dann kommt die Auflösung für beides. Spätestens nach dem Antippen von „Übergabe“ fragt die App danach; dann ist es Schritt 1 von 2, Diagnose und Transportziel folgen. Ausschalten kannst du beide Fragen unter Fall-Einstellungen.',
        '**Auswertung lesen:** oben dein Ergebnis mit „Nochmal spielen“ (ab 65 %: Fachwissen-Quiz) und „Nächster Fall“; Quiz, Zufallsfall und passende Skills stehen unter „Weiter üben“. Hast du dem Patienten geschadet, steht das direkt darunter. Nach einer schädlichen Dosis (mehr als 10 % über der SAA-Dosis, über der Höchstdosis oder laut SAA nicht erlaubt) und nach einem Medikament, das in diesem Fall falsch ist (z. B. Glyceroltrinitrat beim Hinterwandinfarkt), lautet das Urteil „Patient gefährdet“. Die Punkte bleiben sichtbar; ein falsch dosiertes Medikament bringt aber keine. Dann „Gut gemacht“ (bis zu drei erfüllte Punkte) und „Beim nächsten Mal zuerst“ mit den bis zu drei Punkten, die am meisten gekostet haben; alle Bewertungspunkte zum Aufklappen. Dazu die Musterübergabe. Die Auswertung bleibt gespeichert (auch nach Neuladen); ältere öffnest du im Profil unter „Letzte Fälle“.',
        '**Unterbrechen:** Fall, Quiz, Szenario, EKG-Runde, Skill, Sichtung und Prüfungsaufgaben kannst du jederzeit verlassen. Beim nächsten Öffnen geht es an derselben Stelle weiter; die zuletzt angefangene Runde (Quiz, Szenario, EKG, Skill, Megacode oder Sichtung) steht auf Heute unter „Weitermachen“. Nach 7 Tagen beginnt sie neu. Von den Fällen bleibt immer einer offen: Startest du einen anderen, fragt die App, ob du den offenen fortsetzen oder verwerfen willst.',
        '**Wissenslücke:** Jeder Fehler aus Fällen, Quiz und Prüfung landet automatisch dort und kommt wieder, bis er sitzt.',
        '**Karteikarten:** Planung wie bei Anki (FSRS). Sind mehr als 30 Karten dran, gibt es eine Portion von 20 Karten (etwa 5 Minuten), die am längsten fälligen zuerst. Nach „Antwort zeigen“ bewertest du mit Nochmal / Schwer / Gut / Einfach – die App plant die nächste Wiederholung. Alle Karten der App stehen in einem gemeinsamen Plan: unter Heute → „Wiederholen“ und unter Wissen → „Karteikarten“; im Themenfeld lernst du nur die Karten dieses Themenfelds. Neue Karten kommen gemischt aus allen Bereichen; mit Lernplan zuerst die zum heutigen Stoff.',
        '**XP und Level:** Für Fälle, Quiz und Karten gibt es XP. Level, Abzeichen und deine Lernserie (Flamme = Tage in Folge – nur Tage, an denen du wirklich gelernt hast) siehst du im Profil.',
        '**Wie weit bin ich?** Profil → „Lernfortschritt“ → „Themenfelder“ zeigt für alle zehn Themenfelder, wie viele Unterthemen ausgearbeitet (Lernseite gelesen), wiederholt (Fragen beantwortet) und prüfungsreif sind. Der Link in jeder Zeile führt zum nächsten Schritt. Dieselben Stufen stehen unter Wissen → „Themenfelder“ an jedem Unterthema.'
      ],
      p: [
        '**Meine Begriffe:** Auf einer Wissen-Seite oder in einer Prüfungsaufgabe ein Wort markieren (am Handy gedrückt halten) → „Notiz“ → eigene Erklärung schreiben. Oder unten „+ Eigene Notiz zu einem Begriff“ tippen. Das Wort ist danach auf den Wissen-Seiten und im Tab Prüfung markiert; antippen zeigt deine Notiz.',
        '**Meine Notiz:** Im Medikament (Tab Einsatz) direkt unter der Dosis kannst du eigene Hinweise speichern – z. B. wo es auf deiner Wache liegt. Die Suche findet sie wieder.'
      ],
      links: [['#/faelle', '🚑 Zu den Fällen'], ['#/luecken', '🧩 Wissenslücke'], ['#/karten/lernen', '🃏 Karteikarten lernen']]
    },
    {
      id: 'sicherung', icon: '💾', t: 'Dein Lernstand und die Sicherung',
      p: [
        'Dein Fortschritt liegt **nur auf diesem Gerät** – kein Konto, keine Cloud.',
        'Sichere ihn regelmäßig: Profil → „Sicherung & Übertragen“ → **„Lernstand sichern (Datei)“**. Wird es Zeit, steht am Profil-Chip oben „Sichern“.',
        '**Neues Handy:** die Sicherungsdatei auf das neue Gerät schicken (Messenger, E-Mail, Cloud) und dort „Sicherung laden“. Karten-Plan, Begriffe und Notizen kommen mit.',
        '**Neu anfangen:** Profil → „Einstellungen“ → „Alles zurücksetzen“ löscht deinen ganzen Fortschritt, auch Level und Abzeichen. Deine Notizen und Begriffe bleiben.',
        'Achtung: Browserdaten löschen oder die App deinstallieren löscht alles, auch deine Notizen – vorher sichern.'
      ],
      links: [['#/profil/sicherung', '💾 Zur Sicherung']]
    }
  ]
};
