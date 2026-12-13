/* Maßnahmen-Bibliothek
 * Jede Maßnahme kann in jedem Fall verwendet werden. Der Fall legt fest, was dabei herauskommt
 * (Befundtext, Wirkung auf die Vitalwerte, Punkte, Fehler).
 *
 * Felder:
 *   id     eindeutiger Schlüssel (wird in data/cases.js verwendet)
 *   g      Gruppe: org, x, A, B, C, D, E, med
 *   l      Beschriftung des Knopfes
 *   min    Zeitbedarf in Minuten (Spielzeit)
 *   once   true = kann nur einmal ausgeführt werden
 *   iv     true = braucht einen venösen Zugang
 *   drug   true = Medikament (erscheint im Medikamenten-Protokoll)
 *   show   Vitalwerte, die nach der Maßnahme auf dem Monitor sichtbar sind
 *   kit    Spezialmaßnahme: erscheint nur in Fällen mit passendem kits:[…] (z.B. 'geburt', 'tracheo'); auch als Liste möglich
 *   calc   Score wird aus den gemessenen Werten berechnet (js/app.js, SCALC), außer der Fall gibt res[id] vor
 *   alias  anderer Applikationsweg desselben Medikaments: zählt im Fall wie die genannte Maßnahme
 *          (Bewertung, Ereignisse, Wirkung aus res[alias]). Auch als Funktion (Fall, Patient) → id.
 *   def    Standardtext, wenn der Fall nichts Eigenes vorgibt. {hf} {rrs} {rrd} {spo2} {af} {bz} {temp} {gcs} {nrs} werden ersetzt.
 */
window.ET_GROUPS = [
  ['org', '!', 'Lage & Organisation'],
  ['x', '&lt;c&gt;', 'Kritische Blutung'],
  ['A', 'A', 'Airway'],
  ['B', 'B', 'Breathing'],
  ['C', 'C', 'Circulation'],
  ['D', 'D', 'Disability'],
  ['E', 'E', 'Exposure / Anamnese'],
  ['lag', 'L', 'Lagerung'],
  ['sc', 'Σ', 'Scores & Schemata'],
  ['med', 'Rx', 'Medikamente']
];

window.ET_TARGETS = {
  pci: 'Klinik mit Herzkatheterlabor (PCI), Voranmeldung',
  na: 'Nächste geeignete Klinik mit Notaufnahme',
  stroke: 'Klinik mit Stroke Unit, Voranmeldung',
  trauma: 'Überregionales Traumazentrum (Schockraum), Voranmeldung',
  aorta: 'Klinik mit Herz- / Gefäßchirurgie (Aortenzentrum), Voranmeldung',
  gefaess: 'Klinik mit Gefäßchirurgie / interventioneller Radiologie',
  ecls: 'Zentrum mit extrakorporaler Zirkulation (ECLS), Voranmeldung',
  verbrennung: 'Klinik nach regionalem Konzept (Brandverletztenzentrum), Voranmeldung',
  geburt: 'Klinik mit Geburtshilfe und Neonatologie, Voranmeldung',
  kinder: 'Kinderklinik, Voranmeldung',
  neurochir: 'Klinik mit Neurochirurgie und 24/7-CT, Voranmeldung',
  gyn: 'Klinik mit Gynäkologie und OP-Bereitschaft, Voranmeldung',
  hbo: 'Klinik mit Notaufnahme, Druckkammer (HBO) nach Rücksprache',
  none: 'Keine Mitnahme, Versorgung vor Ort'
};

window.ET_ACTIONS = [
  // Lage & Organisation
  { id: 'lage', g: 'org', l: 'Lage erkunden & Eigenschutz', min: 0, once: true, def: 'Einsatzstelle sicher, keine weiteren Gefahren erkennbar.' },
  { id: 'ersteindruck', g: 'org', l: 'Ersteindruck (kritisch / nicht kritisch)', min: 0, once: true, def: 'Patient wach, ansprechbar.' },
  { id: 'na', g: 'org', l: 'Notarzt nachfordern', min: 0, once: true, def: 'Notarzt ist alarmiert, Eintreffen in ca. 8 Minuten.' },
  { id: 'nachalarm', g: 'org', l: 'Weitere Kräfte nachfordern', min: 0, once: true, def: 'Ein weiterer RTW ist alarmiert.' },
  { id: 'gefahr', g: 'org', l: 'Gefahrenbereich sichern (Abstand, Feuerwehr / Fachdienst)', min: 0, once: true, def: 'Keine besonderen Gefahren, kein Fachdienst nötig.' },
  { id: 'giftnotruf', g: 'org', l: 'Giftnotrufzentrale anrufen', min: 1, once: true, def: 'Giftnotruf: ohne konkrete Substanz keine spezifische Empfehlung.' },
  { id: 'voranmeldung', g: 'org', l: 'Zielklinik voranmelden', min: 1, once: true, def: 'Zielklinik ist über die Leitstelle voranmeldet.' },
  { id: 'rsi_vorb', g: 'org', l: 'Narkose & Intubation für den Notarzt vorbereiten', min: 2, once: true, def: 'Material und Medikamente für Narkose, Intubation und Beatmung liegen bereit.' },
  { id: 'katecho_vorb', g: 'org', l: 'Katecholamin-Perfusor für den Notarzt vorbereiten', min: 2, once: true, def: 'Perfusor vorbereitet (z.B. Noradrenalin 5 mg auf 50 ml).' },
  { id: 'psa', g: 'org', l: 'Schutzausrüstung (Handschuhe, Schutzbrille)', min: 0, once: true, def: 'Handschuhe und Schutzbrille angelegt.' },
  { id: 'warten', g: 'org', l: 'Abwarten / beobachten (1 min)', min: 1, def: 'Du beobachtest den Patienten eine Minute lang.' },

  // Kritische Blutung
  { id: 'kompression', g: 'x', l: 'Manuelle Kompression', min: 0, once: true, def: 'Keine relevante äußere Blutung.' },
  { id: 'tourniquet', g: 'x', l: 'Tourniquet anlegen', min: 1, once: true, def: 'Kein Tourniquet nötig: keine Extremitätenblutung.' },
  { id: 'druckverband', g: 'x', l: 'Druckverband', min: 1, once: true, def: 'Kein Druckverband nötig.' },
  { id: 'beckenschlinge', g: 'x', l: 'Beckenschlinge anlegen', min: 2, once: true, def: 'Becken stabil, keine Beckenschlinge nötig.' },

  // Airway
  { id: 'rautek', g: 'A', l: 'Sofortrettung (Rautek-Rettungsgriff)', min: 0, once: true, def: { t: 'Du ziehst den Patienten mit dem Rautek-Griff aus dem Gefahrenbereich.', warn: 'Sofortrettung nur bei akuter Gefahr an der Einsatzstelle oder vitaler Bedrohung, die vor Ort nicht behandelbar ist.' } },
  { id: 'ked', g: 'A', l: 'Schonende Rettung (KED / Spineboard)', min: 3, once: true, def: 'Keine technische Rettung nötig: Der Patient ist frei zugänglich.' },
  { id: 'atemweg', g: 'A', l: 'Atemweg inspizieren', min: 0, once: true, def: 'Atemweg frei, keine Fremdkörper.' },
  { id: 'absaugen', g: 'A', l: 'Absaugen', min: 1, def: 'Nichts abzusaugen.' },
  { id: 'esmarch', g: 'A', l: 'Esmarch-Handgriff', min: 0, def: 'Nicht nötig, der Atemweg ist frei.' },
  { id: 'agb', g: 'A', l: 'Absaugbereitschaft herstellen', min: 0, once: true, def: 'Absaugpumpe geprüft, großlumiger Katheter angeschlossen, griffbereit am Kopf.' },
  { id: 'guedel', g: 'A', l: 'Guedel-Tubus (oropharyngeal)', min: 1, once: true, calc: 'guedel' },
  { id: 'wendl', g: 'A', l: 'Wendl-Tubus (nasopharyngeal)', min: 1, once: true, calc: 'wendl' },
  { id: 'hws', g: 'A', l: 'HWS manuell stabilisieren', min: 0, once: true, def: 'HWS manuell stabilisiert.' },
  { id: 'stiffneck', g: 'A', l: 'HWS-Orthese (Stiffneck) anlegen', min: 1, once: true, def: 'HWS-Orthese angelegt.' },
  { id: 'spatel', g: 'A', l: 'Mund / Rachen mit Spatel inspizieren', min: 0, once: true, def: 'Rachen gerötet, sonst unauffällig.' },
  { id: 'seitenlage', g: 'lag', l: 'Stabile Seitenlage', min: 0, def: 'Patient liegt in stabiler Seitenlage.' },
  { id: 'rueckenschlag', g: 'A', l: '5 Schläge auf den Rücken', min: 0, def: { t: 'Du schlägst fünfmal zwischen die Schulterblätter.', warn: 'Kein Hinweis auf eine Fremdkörperverlegung.' } },
  { id: 'heimlich', g: 'A', l: '5 Oberbauchkompressionen (Heimlich-Manöver)', min: 0, def: { t: 'Oberbauchkompressionen durchgeführt.', err: 'Keine Indikation: Oberbauchkompressionen nur bei Fremdkörperverlegung mit ineffektivem Husten (Verletzungsgefahr).' } },
  { id: 'laryngo', g: 'A', l: 'Laryngoskopie & Magillzange / Absaugen', min: 1, once: true, def: 'Laryngoskopie: kein Fremdkörper im Rachen sichtbar.' },
  { id: 'tracheo', g: 'A', kit: 'tracheo', l: 'Tracheostoma prüfen: Aufsätze & Innenkanüle entfernen', min: 1, once: true, def: 'Kein Tracheostoma vorhanden.' },
  { id: 'tracheo_abs', g: 'A', kit: 'tracheo', l: 'Absaugkatheter einführen, endobronchial absaugen', min: 1, def: 'Kein Tracheostoma vorhanden.' },
  { id: 'kanuele_ex', g: 'A', kit: 'tracheo', l: 'Trachealkanüle entblocken / entfernen', min: 1, once: true, def: 'Keine Trachealkanüle vorhanden.' },

  // Breathing
  { id: 'af', g: 'B', l: 'Atemfrequenz zählen', min: 0, show: ['af'], def: 'Atemfrequenz {af}/min.' },
  { id: 'spo2', g: 'B', l: 'Pulsoxymetrie anlegen', min: 0, once: true, show: ['spo2'], def: 'SpO₂ {spo2} %.' },
  { id: 'auskult', g: 'B', l: 'Thorax inspizieren & auskultieren', min: 1, def: 'Vesikuläres Atemgeräusch beidseits, keine Nebengeräusche.' },
  { id: 'o2', g: 'B', l: 'Sauerstoff über Maske (10 l/min)', min: 0, once: true, def: 'Sauerstoff läuft über Maske mit Reservoir.' },
  { id: 'o2nasal', g: 'B', l: 'Sauerstoff über Nasenbrille (2–4 l/min)', min: 0, once: true, def: 'Sauerstoff läuft über Nasenbrille.' },
  { id: 'beutel', g: 'B', l: 'Assistierte Beutel-Masken-Beatmung', min: 1, def: 'Du beatmest assistiert.' },
  { id: 'vernebler', g: 'B', l: 'Verneblermaske vorbereiten', min: 1, once: true, def: 'Verneblermaske ist vorbereitet.' },
  { id: 'o2_tracheo', g: 'B', kit: 'tracheo', l: 'Sauerstoff über das Tracheostoma', min: 0, once: true, def: 'Kein Tracheostoma vorhanden.' },
  { id: 'kapno', g: 'B', l: 'Kapnografie anschließen', min: 0, once: true, show: ['etco2', 'af'], def: 'Kapnografie: regelmäßige CO₂-Kurve, etCO₂ {etco2} mmHg, AF {af}/min.' },
  { id: 'entlastung', g: 'B', l: 'Thoraxentlastungspunktion (Kanüle > 8 cm)', min: 1, once: true, def: { t: 'Du brichst ab.', err: 'Keine Indikation: Thoraxentlastung nur bei Spannungspneumothorax mit Schock.' } },
  { id: 'atemanleitung', g: 'B', l: 'Atemanleitung (ruhig atmen, Lippenbremse)', min: 1, def: { t: 'Du leitest zu ruhigem, langsamem Atmen an.', fx: { af: -1 } } },
  { id: 'rueckatmung', g: 'B', l: 'CO₂-Rückatmung (Hyperventilationsmaske)', min: 1, once: true, def: { t: 'Rückatmung über Maske ohne Sauerstoff.', fx: { spo2: -3 }, warn: 'Keine Indikation: CO₂-Rückatmung nur beim Hyperventilationssyndrom nach Ausschluss organischer Ursachen.' } },
  { id: 'cpap', g: 'B', l: 'CPAP / NIV anlegen', min: 2, once: true, def: { t: 'CPAP-Maske angelegt.', warn: 'Keine Indikation für CPAP / NIV erkennbar.' } },

  // Circulation
  { id: 'puls', g: 'C', l: 'Puls tasten (radial / zentral)', min: 0, show: ['hf'], def: 'Puls radial gut tastbar, regelmäßig, {hf}/min.' },
  { id: 'haut', g: 'C', l: 'Haut & Rekapillarisierung prüfen', min: 0, def: 'Haut rosig, warm, trocken. Rekapillarisierung unter 2 s.' },
  { id: 'rr', g: 'C', l: 'Blutdruck messen (NIBP)', min: 1, show: ['rr'], def: 'RR {rrs}/{rrd} mmHg.' },
  { id: 'monitor', g: 'C', l: 'EKG-Monitoring (3-/6-Kanal)', min: 0, once: true, show: ['ekg', 'hf'], def: 'Monitor-EKG angelegt: Sinusrhythmus.' },
  { id: 'ekg12', g: 'C', l: '12-Kanal-EKG schreiben', min: 2, show: ['ekg', 'hf'], def: '12-Kanal-EKG: Sinusrhythmus, keine ST-Hebungen.' },
  { id: 'ekg_rechts', g: 'C', l: 'Erweiterte Ableitungen V2R–V4R / V7–V9', min: 1, once: true, def: 'Rechtspräkordiale und posteriore Ableitungen ohne ST-Hebung.' },
  { id: 'iv', g: 'C', l: 'Venösen Zugang legen', min: 2, once: true, def: 'Venöser Zugang (18 G) liegt am Unterarm.' },
  { id: 'io', g: 'C', l: 'Intraossären Zugang legen', min: 2, once: true, def: 'Intraossärer Zugang liegt an der proximalen Tibia.' },
  { id: 'vel', g: 'C', l: 'Infusion VEL 500 ml', min: 0, iv: true, drug: true, def: 'Vollelektrolytlösung 500 ml läuft.' },
  { id: 'iv2', g: 'C', l: 'Zweiten großlumigen Zugang legen', min: 2, once: true, def: 'Zweiter großlumiger Zugang liegt.' },
  { id: 'blutentnahme', g: 'C', l: 'Blutentnahme für die Klinik', min: 1, once: true, iv: true, def: 'Blutröhrchen für die Klinik abgenommen und beschriftet.' },
  { id: 'druckinf', g: 'C', l: 'VEL als Druckinfusion', min: 0, iv: true, drug: true, def: { t: 'VEL läuft als Druckinfusion.', warn: 'Druckinfusion nur bei relevantem Volumenmangel / Schock.' } },
  { id: 'herzbett', g: 'lag', l: 'Herzbettlagerung (Oberkörper hoch, Beine tief)', min: 0, once: true, def: 'Herzbettlagerung: Oberkörper hoch, Beine tief.' },
  { id: 'ohl_leicht', g: 'lag', l: 'Oberkörper leicht erhöht (15–30°)', min: 0, once: true, def: 'Oberkörper leicht erhöht (15–30°).' },
  { id: 'telemetrie', g: 'C', l: '12-Kanal-EKG telemetrisch übertragen', min: 1, once: true, def: 'EKG an die Zielklinik übertragen.' },
  { id: 'schocklage', g: 'lag', l: 'Schocklage (flach, Beine angehoben)', min: 0, once: true, def: 'Patient liegt flach, Beine angehoben.' },
  { id: 'flach', g: 'lag', l: 'Flache Rückenlage', min: 0, once: true, def: 'Patient liegt flach auf dem Rücken.' },
  { id: 'ohl', g: 'lag', l: 'Oberkörperhochlagerung', min: 0, once: true, def: 'Patient sitzt mit erhöhtem Oberkörper.' },
  { id: 'rr_beide', g: 'C', l: 'Pulse & RR seitenvergleichend (Arme, Leisten, Füße)', min: 2, once: true, def: 'Pulse an Armen und Beinen seitengleich tastbar, RR-Differenz unter 10 mmHg.' },
  { id: 'pads', g: 'C', l: 'Defi-/Pacer-Elektroden aufkleben', min: 1, once: true, show: ['ekg', 'hf'], def: 'Klebeelektroden sitzen, Defibrillator ist bereit.' },
  { id: 'valsalva', g: 'C', l: 'Modifiziertes Valsalva-Manöver', min: 1, def: { t: 'Valsalva-Manöver durchgeführt, keine Änderung.', warn: 'Vagusreiz nur bei stabiler, regelmäßiger Schmalkomplextachykardie.' } },
  { id: 'kardioversion', g: 'C', l: 'Synchronisierte Kardioversion', min: 1, def: { t: 'Du brichst ab: keine Indikation.', err: 'Kardioversion nur bei instabiler Tachykardie (bewusstlos) laut BPR.' } },
  { id: 'pacing', g: 'C', l: 'Transkutanes Pacing', min: 1, def: { t: 'Pacing gestartet.', err: 'Keine Indikation für eine Schrittmachertherapie.' } },
  { id: 'tieflage', g: 'lag', l: 'Extremität tief lagern & weich polstern', min: 0, once: true, def: 'Extremität tief gelagert.' },
  { id: 'hochlage', g: 'lag', l: 'Extremität hoch lagern', min: 0, once: true, def: 'Extremität hochgelagert.' },
  { id: 'linksseite', g: 'lag', l: 'Linksseitenlage 15–30° (Schwangere)', min: 0, once: true, def: 'Patient liegt auf der linken Seite.' },

  // Disability
  { id: 'gcs', g: 'D', l: 'Bewusstsein prüfen (AVPU / GCS)', min: 0, show: ['gcs'], def: 'Wach und orientiert, GCS {gcs}.' },
  { id: 'pupillen', g: 'D', l: 'Pupillen prüfen', min: 0, def: 'Pupillen mittelweit, isokor, prompte Lichtreaktion.' },
  { id: 'lidreflex', g: 'D', l: 'Lidschlussreflex prüfen (Schutzreflexe)', min: 0, calc: 'lidreflex' },
  { id: 'bz', g: 'D', l: 'Blutzucker messen', min: 1, show: ['bz'], def: 'Blutzucker {bz} mg/dl.' },
  { id: 'befast', g: 'D', l: 'BE-FAST-Test', min: 1, once: true, def: 'BE-FAST unauffällig.' },
  { id: 'neuro', g: 'D', l: 'Grobneurologie (Motorik, Sensibilität)', min: 1, def: 'Motorik und Sensibilität an allen Extremitäten seitengleich.' },

  // Exposure / Anamnese
  { id: 'bodycheck', g: 'E', l: 'Bodycheck (Kopf bis Fuß)', min: 2, once: true, def: 'Keine Verletzungen, keine Auffälligkeiten.' },
  { id: 'temp', g: 'E', l: 'Temperatur messen', min: 0, show: ['temp'], def: 'Temperatur {temp} °C.' },
  { id: 'nrs', g: 'E', l: 'Schmerzstärke erfragen (NRS)', min: 0, show: ['nrs'], def: 'Schmerz NRS {nrs} von 10.' },
  { id: 'sampler', g: 'E', l: 'SAMPLER-Anamnese', min: 2, once: true, def: 'Keine Auffälligkeiten in der Anamnese.' },
  { id: 'opqrst', g: 'E', l: 'OPQRST (Schmerzanamnese)', min: 1, once: true, def: 'Keine Schmerzen.' },
  { id: 'waerme', g: 'E', l: 'Wärmeerhalt (Rettungsdecke, Heizung)', min: 0, once: true, def: 'Patient ist zugedeckt, Fahrzeug geheizt.' },
  { id: 'abschirmen', g: 'E', l: 'Patient abschirmen (Zuschauer, Konflikt)', min: 0, once: true, def: 'Du schirmst den Patienten vor Zuschauern ab.' },
  { id: 'immobil', g: 'E', l: 'Nicht mobilisieren, liegend / sitzend tragen', min: 0, once: true, def: 'Der Patient wird nicht mobilisiert und getragen.' },
  { id: 'beruhigen', g: 'E', l: 'Patient beruhigen & aufklären', min: 0, def: 'Du erklärst ruhig, was du tust. Der Patient wirkt etwas entspannter.' },
  { id: 'vakuum', g: 'E', l: 'Schaufeltrage & Vakuummatratze (achsengerecht)', min: 2, once: true, def: 'Patient liegt achsengerecht in der Vakuummatratze.' },
  { id: 'reposition', g: 'E', l: 'Fraktur reponieren (Zug in Achse, nach Analgesie)', min: 1, once: true, def: { t: 'Du ziehst die Extremität in die Achse.', warn: 'SAA Achsengerechte Immobilisation: nur bei dislozierter Fraktur mit Durchblutungsstörung / Gewebespannung – und nur nach Analgesie.' } },
  { id: 'schiene', g: 'E', l: 'Extremität schienen (Vakuumschiene über 2 Gelenke)', min: 1, once: true, def: 'Keine Extremitätenfraktur zu schienen.' },
  { id: 'dekon', g: 'E', l: 'Kontaminierte Kleidung entfernen, Haut spülen (Schutzausrüstung)', min: 2, once: true, def: 'Keine Kontamination erkennbar.' },
  { id: 'knierolle', g: 'lag', l: 'Knierolle / Entlastungslagerung (Bauch)', min: 0, once: true, def: 'Knierolle untergelegt.' },
  { id: 'trinken', g: 'E', l: 'Zum Trinken animieren', min: 1, def: 'Ein Glas Wasser wird getrunken.' },
  { id: 'asservieren', g: 'E', l: 'Hinweise sichern (Blister, Verpackungen, Pflaster)', min: 1, once: true, def: 'Keine Hinweise auf Substanzen gefunden.' },
  { id: 'kleidung', g: 'E', l: 'Nasse Kleidung aufschneiden, abtrocknen', min: 1, once: true, def: 'Die Kleidung ist trocken.' },
  { id: 'kuehlen', g: 'E', l: 'Aktiv kühlen (Wasser)', min: 1, def: { t: 'Du kühlst mit Wasser.', warn: 'Keine Indikation für aktive Kühlung.' } },
  { id: 'kuehl_stop', g: 'E', l: 'Laufende Kühlung beenden', min: 0, once: true, def: 'Es wird nicht gekühlt.' },
  { id: 'temp_senk', g: 'E', l: 'Physikalische Temperatursenkung', min: 1, once: true, def: { t: 'Patient abgedeckt, Stirn gekühlt.', warn: 'Kein Fieber: Temperatursenkung nicht nötig.' } },
  { id: 'vkof', g: 'E', l: 'VKOF abschätzen (Handflächenregel)', min: 1, once: true, def: 'Keine Verbrennung vorhanden.' },
  { id: 'steril', g: 'E', l: 'Wunden steril & trocken abdecken', min: 1, once: true, def: 'Keine Wunden abzudecken.' },
  { id: 'frischluft', g: 'E', l: 'Kühle, feuchte Luft (Fenster öffnen)', min: 0, once: true, def: 'Fenster ist geöffnet.' },
  { id: 'geb_anam', g: 'E', kit: ['geburt', 'schwanger'], l: 'Geburtshilfliche Anamnese (Mutterpass)', min: 1, once: true, def: 'Mutterpass gesichtet.' },
  { id: 'geb_unters', g: 'E', kit: ['geburt', 'nabel'], l: 'Wehen tasten, Vulva / Damm inspizieren', min: 1, once: true, def: 'Untersuchung durchgeführt.' },
  { id: 'vaginal', g: 'E', kit: ['geburt', 'schwanger'], l: 'Vaginale Untersuchung', min: 1, once: true, def: { t: 'Du untersuchst vaginal.', err: '„Die Notfallgeburt wird gesehen und nicht getastet“: keine vaginale Untersuchung.' } },
  { id: 'geb_vorb', g: 'E', kit: 'geburt', l: 'Geburt vorbereiten (Wärme, Tücher, Abnabelungsset, Steinschnittlage)', min: 2, once: true, def: 'Alles ist vorbereitet.' },
  { id: 'dammschutz', g: 'E', kit: 'geburt', l: 'Kind entwickeln: Dammschutz, kein Zug', min: 2, once: true, def: 'Kind entwickelt.' },
  { id: 'zug', g: 'E', kit: 'geburt', l: 'Am Kopf ziehen, um die Geburt zu beschleunigen', min: 0, once: true, def: { t: 'Du ziehst am kindlichen Kopf.', err: 'Kein Zug an Kindsteilen, kein Dammschnitt (Verletzung von Kind und Mutter).' } },
  { id: 'nb_versorg', g: 'E', kit: 'geburt', l: 'Neugeborenes abtrocknen, wärmen, beurteilen (APGAR)', min: 1, once: true, def: 'Neugeborenes versorgt.' },
  { id: 'abnabeln', g: 'E', kit: 'geburt', l: 'Abnabeln (nach 1 min, 15–20 cm vom Nabel)', min: 1, once: true, def: 'Abgenabelt.' },
  { id: 'anlegen', g: 'E', kit: 'geburt', l: 'Kind anlegen (Atonieprophylaxe)', min: 0, once: true, def: 'Kind liegt an der Brust.' },
  { id: 'fundus', g: 'E', kit: 'geburt', l: 'Fundus tasten, Blutung kontrollieren', min: 0, def: 'Uterus fest, keine verstärkte Blutung.' },
  { id: 'fundusmassage', g: 'E', kit: 'geburt', l: 'Uterus massieren / Credé-Handgriff', min: 1, def: { t: 'Uterus massiert.', warn: 'Keine Atonie: Uterus ist fest.' } },
  { id: 'blase', g: 'E', kit: 'geburt', l: 'Blase entleeren lassen', min: 1, once: true, def: 'Blase entleert.' },
  { id: 'plazenta_zug', g: 'E', kit: 'geburt', l: 'An der Nabelschnur ziehen (Plazenta lösen)', min: 0, once: true, def: { t: 'Du ziehst an der Nabelschnur.', err: 'Nie an der Nabelschnur ziehen: Plazentaabriss, Uterusinversion. Die Plazentageburt wird präklinisch nicht erzwungen.' } },
  { id: 'beckenhoch', g: 'lag', kit: 'nabel', l: 'Beckenhochlagerung (Knie-Ellenbogen-Lage)', min: 0, once: true, def: 'Becken hochgelagert.' },
  { id: 'kopf_hoch', g: 'E', kit: 'nabel', l: 'Vorangehenden Teil steril nach oben schieben & halten', min: 1, once: true, def: 'Vorangehender Teil wird gehalten.' },
  { id: 'nabel_abdecken', g: 'E', kit: 'nabel', l: 'Nabelschnur feucht-warm abdecken (nicht reponieren)', min: 0, once: true, def: 'Nabelschnur abgedeckt.' },

  // Scores & Schemata (Inhalte siehe Score-Tab)
  { id: 'news2', g: 'sc', l: 'NEWS2 berechnen', min: 0, calc: 'news2' },
  { id: 'qsofa', g: 'sc', l: 'qSOFA erheben', min: 0, calc: 'qsofa' },
  { id: 'si', g: 'sc', l: 'Schockindex (HF / RRsys)', min: 0, calc: 'si' },
  { id: 'wells', g: 'sc', l: 'Wells-Score (LAE)', min: 0, calc: 'wells' },
  { id: 'wellstvt', g: 'sc', l: 'Wells-Score (TVT)', min: 0, calc: 'wellstvt' },
  { id: 'spesi', g: 'sc', l: 'sPESI berechnen', min: 0, calc: 'spesi' },
  { id: 'nexus', g: 'sc', l: 'NEXUS-Kriterien (HWS)', min: 0, calc: 'nexus' },
  { id: 'apgar', g: 'sc', l: 'APGAR-Score (Neugeborenes)', min: 0, calc: 'apgar' },
  { id: 'gcsscore', g: 'sc', l: 'GCS berechnen', min: 0, calc: 'gcsscore' },
  { id: 'befastscore', g: 'sc', l: 'BE-FAST-Schema auswerten', min: 0, calc: 'befastscore' },

  // Medikamente (Dosierungen gelten für Erwachsene, maßgeblich sind die SOPs deines ÄLRD)
  { id: 'ass', g: 'med', l: 'Acetylsalicylsäure 250 mg i.v.', min: 0, once: true, iv: true, drug: true, def: 'ASS 250 mg i.v. gegeben.' },
  { id: 'ass_oral', g: 'med', l: 'Acetylsalicylsäure 200 mg oral', min: 0, once: true, drug: true, alias: 'ass', def: 'ASS 200 mg oral gegeben.' },
  { id: 'heparin', g: 'med', l: 'Heparin 5.000 I.E. i.v.', min: 0, once: true, iv: true, drug: true, def: 'Heparin 5.000 I.E. i.v. gegeben.' },
  { id: 'nitro', g: 'med', l: 'Glyceroltrinitrat 0,4 mg s.l.', min: 0, drug: true, def: 'Glyceroltrinitrat 1 Hub sublingual gegeben.' },
  { id: 'salbu', g: 'med', l: 'Salbutamol 2,5 mg vernebelt', min: 1, drug: true, def: 'Salbutamol 2,5 mg wird vernebelt.' },
  { id: 'ipra', g: 'med', l: 'Ipratropiumbromid 0,5 mg vernebelt', min: 0, once: true, drug: true, def: 'Ipratropiumbromid 0,5 mg zum Vernebler gegeben.' },
  { id: 'predni', g: 'med', l: 'Prednisolon i.v. (Dosis nach SAA)', min: 0, once: true, iv: true, drug: true, def: 'Prednisolon i.v. gegeben.' },
  { id: 'adre_im', g: 'med', l: 'Adrenalin 0,5 mg i.m.', min: 0, drug: true, def: 'Adrenalin 0,5 mg i.m. in den lateralen Oberschenkel.' },
  { id: 'dimetinden', g: 'med', l: 'Dimetinden 0,1 mg/kg i.v. (max. 8 mg)', min: 0, once: true, iv: true, drug: true, def: 'Dimetinden langsam i.v. gegeben.' },
  { id: 'glukose', g: 'med', l: 'Glucose 10 %: 8–10 g = 80–100 ml i.v. in laufende VEL (Vollelektrolytlösung)', min: 1, iv: true, drug: true, def: 'Glucose 10 %: 8 g (80 ml) i.v. langsam in die laufende VEL gegeben.' },
  { id: 'glukose_oral', g: 'med', l: 'Glucose oral (Gel / Saft)', min: 1, drug: true, def: 'Glucose oral gegeben.' },
  { id: 'txa', g: 'med', l: 'Tranexamsäure 15 mg/kg i.v. (max. 1 g)', min: 0, once: true, iv: true, drug: true, def: 'Tranexamsäure 15 mg/kgKG als Kurzinfusion über 15 min.' },
  { id: 'esketamin_nasal', g: 'med', l: 'Esketamin 1 mg/kg nasal (MAD) / i.m.', min: 0, drug: true, def: 'Esketamin nasal über Zerstäuber gegeben.' },
  { id: 'esketamin', g: 'med', l: 'Esketamin 0,125 mg/kg i.v. (Analgesie)', min: 0, iv: true, drug: true, def: 'Esketamin i.v. gegeben.' },
  { id: 'paracetamol', g: 'med', l: 'Paracetamol 1 g i.v.', min: 0, once: true, iv: true, drug: true, def: 'Paracetamol 1 g i.v. als Kurzinfusion.' },
  { id: 'ibuprofen', g: 'med', l: 'Ibuprofen p.o. / Supp. (nach Gewicht)', min: 0, once: true, drug: true, alias: (c, p) => p.age < 18 ? 'fieber_rek' : null, def: 'Ibuprofen gewichtsadaptiert gegeben.' },
  { id: 'ibuprofen_iv', g: 'med', l: 'Ibuprofen 600 mg i.v.', min: 0, once: true, iv: true, drug: true, def: 'Ibuprofen 600 mg i.v. als Kurzinfusion.' },
  { id: 'dimenhydrinat', g: 'med', l: 'Dimenhydrinat 62 mg i.v.', min: 0, once: true, iv: true, drug: true, def: 'Dimenhydrinat 62 mg langsam i.v. gegeben.' },
  { id: 'dimenhydrinat_rek', g: 'med', l: 'Dimenhydrinat 40 mg rektal', min: 0, once: true, drug: true, alias: 'dimenhydrinat', def: 'Dimenhydrinat-Zäpfchen 40 mg gegeben.' },
  { id: 'nalbuphin', g: 'med', l: 'Nalbuphin 0,2 mg/kg i.v. (≥ 65 J.: 0,1 mg/kg)', min: 1, iv: true, drug: true, def: 'Nalbuphin langsam i.v. gegeben.' },
  { id: 'nalbuphin_nasal', g: 'med', l: 'Nalbuphin 0,2 mg/kg nasal / i.m.', min: 0, drug: true, alias: 'nalbuphin', def: 'Nalbuphin nasal über Zerstäuber gegeben.' },
  { id: 'butylscop', g: 'med', l: 'Butylscopolamin 0,3 mg/kg i.v. (max. 20 mg)', min: 0, once: true, iv: true, drug: true, def: { t: 'Butylscopolamin langsam i.v. gegeben.', warn: 'Butylscopolamin nur bei kolikartigen Schmerzen.' } },
  { id: 'morphin', g: 'med', l: 'Morphin 2 mg i.v. (fraktioniert)', min: 1, iv: true, drug: true, def: 'Morphin 2 mg langsam i.v. gegeben.' },
  { id: 'fentanyl', g: 'med', l: 'Fentanyl 50 µg i.v. (fraktioniert)', min: 1, iv: true, drug: true, def: 'Fentanyl 50 µg langsam i.v. gegeben.' },
  { id: 'fentanyl_nasal', g: 'med', l: 'Fentanyl 2 µg/kg nasal (MAD) / i.m.', min: 0, drug: true, alias: 'fentanyl', def: 'Fentanyl nasal über Zerstäuber gegeben.' },
  { id: 'midazolam', g: 'med', l: 'Midazolam 10 mg nasal (Krampfanfall)', min: 0, drug: true, def: 'Midazolam 10 mg nasal über Zerstäuber (5 mg je Nasenloch).' },
  { id: 'midazolam_kind', g: 'med', l: 'Midazolam Kind buccal / nasal (Dosis nach Alter / Gewicht)', min: 0, drug: true, def: 'Midazolam altersgerecht gegeben.' },
  // weitere Wege: zählen bei Kindern als „Midazolam Kind“, sonst als Midazolam (Krampfanfall)
  { id: 'midazolam_buccal', g: 'med', l: 'Midazolam buccal (Krampfanfall)', min: 0, drug: true, alias: (c, p) => p.age < 18 ? 'midazolam_kind' : 'midazolam', def: 'Midazolam buccal in die Wangentasche gegeben.' },
  { id: 'midazolam_iv', g: 'med', l: 'Midazolam 0,1 mg/kg i.v. (Krampfanfall)', min: 0, iv: true, drug: true, alias: (c, p) => p.age < 18 ? 'midazolam_kind' : 'midazolam', def: 'Midazolam i.v. gegeben.' },
  { id: 'midazolam_im', g: 'med', l: 'Midazolam 10 mg i.m. (Krampfanfall)', min: 0, drug: true, alias: (c, p) => p.age < 18 ? 'midazolam_kind' : 'midazolam', def: 'Midazolam i.m. gegeben.' },
  { id: 'midazolam_analgo', g: 'med', l: 'Midazolam 1–2 mg i.v. (Analgosedierung mit Esketamin)', min: 0, iv: true, drug: true, def: 'Midazolam langsam i.v. gegeben.' },
  { id: 'adre_neb', g: 'med', l: 'Adrenalin 4 mg vernebelt', min: 1, drug: true, def: 'Adrenalin 4 mg wird vernebelt.' },
  { id: 'adre_brady', g: 'med', l: 'Adrenalin 5 µg Bolus i.v. (1 mg / 100 ml, 0,5 ml)', min: 1, iv: true, drug: true, def: 'Adrenalin 5 µg i.v. gegeben.' },
  { id: 'adre_rea', g: 'med', l: 'Adrenalin 1 mg i.v. / i.o. (Reanimation)', min: 0, iv: true, drug: true, def: { t: 'Du brichst ab.', err: 'Kein Kreislaufstillstand: Adrenalin 1 mg als Bolus nur bei Reanimation. Anaphylaxie: i.m.; instabile Bradykardie: 5-µg-Bolus.' } },
  { id: 'amiodaron', g: 'med', l: 'Amiodaron 300 mg i.v. / i.o. (Reanimation)', min: 0, iv: true, drug: true, def: { t: 'Du brichst ab.', err: 'Amiodaron ist in der SAA nur bei Reanimation freigegeben (refraktäres Kammerflimmern / pulslose VT nach dem 3. Schock).' } },
  { id: 'lidocain', g: 'med', l: 'Lidocain 100 mg i.v. / i.o. (Reanimation)', min: 0, iv: true, drug: true, def: { t: 'Du brichst ab.', err: 'Lidocain ist in der SAA nur bei Reanimation freigegeben (Alternative zu Amiodaron bei VF / pVT).' } },
  { id: 'metoprolol', g: 'med', l: 'Metoprolol 2 mg i.v.', min: 1, iv: true, drug: true, def: { t: 'Metoprolol 2 mg langsam i.v. gegeben.', err: 'Keine Indikation: Metoprolol nur bei STEMI / OMI mit tachykardem Vorhofflimmern (> 100/min) oder multiplen VES.' } },
  { id: 'atropin', g: 'med', l: 'Atropin 0,5 mg i.v.', min: 1, iv: true, drug: true, def: 'Atropin 0,5 mg i.v. gegeben.' },
  { id: 'urapidil', g: 'med', l: 'Urapidil 5 mg i.v. (titriert)', min: 1, iv: true, drug: true, def: 'Urapidil 5 mg langsam i.v. gegeben.' },
  { id: 'furosemid', g: 'med', l: 'Furosemid 20 mg i.v.', min: 0, iv: true, drug: true, def: 'Furosemid 20 mg langsam i.v. gegeben.' },
  { id: 'naloxon', g: 'med', l: 'Naloxon 0,1 mg i.v. (fraktioniert)', min: 1, iv: true, drug: true, def: 'Naloxon 0,1 mg langsam i.v. gegeben.' },
  { id: 'glucagon', g: 'med', l: 'Glucagon 1 mg i.m.', min: 0, once: true, drug: true, def: 'Glucagon 1 mg i.m. gegeben.' },
  { id: 'glucagon_nasal', g: 'med', l: 'Glucagon 3 mg nasal', min: 0, once: true, drug: true, alias: 'glucagon', def: 'Glucagon 3 mg nasal gegeben.' },
  { id: 'prednison_rek', g: 'med', l: 'Prednisolon / Prednison 100 mg rektal', min: 0, once: true, drug: true, def: 'Zäpfchen 100 mg rektal gegeben.' },
  { id: 'fieber_rek', g: 'med', l: 'Paracetamol rektal (nach Gewicht)', min: 0, once: true, drug: true, def: 'Paracetamol-Zäpfchen gewichtsadaptiert gegeben.' }
];
