/* Fallbeispiele
 * ------------------------------------------------------------------
 * Neue Fälle einfach unten an die Liste anhängen. Aufbau eines Falls:
 *
 *  id       eindeutiger Kurzname (wird in der Adresse verwendet: #/fall/<id>)
 *  title    Titel in der Übersicht
 *  cat      Kategorie (Kardiologie, Atmung, Neurologie, Stoffwechsel, Trauma, …)
 *  level    Schwierigkeit 1–3
 *  alarm    Alarmierungstext der Leitstelle
 *  scene    Was ihr beim Eintreffen seht
 *  start    Vitalwerte zu Beginn: hf, rrs, rrd, spo2, af, bz, temp, gcs, nrs
 *  rhythm   Monitor-Rhythmus: sinus, tachy, brady, stemi, afib, vt, vf, asys
 *  ekg12    Bild des 12-Kanal-EKGs: normal, inferior, anterior, lateral
 *  drift    Verschlechterung ohne Behandlung: [{ k:'spo2', d:-0.5, lim:-10, until:['o2'] }]
 *           k = Wert, d = Änderung pro Minute, lim = maximale Gesamtänderung,
 *           until = Maßnahmen, die die Verschlechterung stoppen
 *  res      Ergebnis je Maßnahme (id aus data/actions.js):
 *           'Text'  oder  { t:'Text', fx:{ spo2:+4 }, err:'Begründung', warn:'Hinweis' }
 *           fx  = Wirkung auf die Vitalwerte, err = Fehler (−2 Punkte), warn = Hinweis
 *  events   Lagemeldungen: { t:5, text } (nach Minute) oder { after:'glukose', d:2, text }
 *           optional fx:{ hf:+60 } (Wertänderung) und rh:'vt' (Rhythmuswechsel, z.B. VT-Twist; rhythmAfter gilt danach erst für Maßnahmen ab diesem Zeitpunkt)
 *           und res:{ neuro:'…', befast:'…' } (neue Befunde ab dem Ereignis; einmalige Untersuchungen lassen sich danach erneut erheben)
 *  score    Bewertung: { l:'Bezeichnung', any:['ass'], pts:2, by:10, why:'Erklärung' }
 *           by = bis Minute X für volle Punkte (danach die Hälfte)
 *  dx       Verdachtsdiagnosen: { opts:[…], ok:Index der richtigen, pts:3 }
 *  target   richtiges Transportziel (Schlüssel aus ET_TARGETS) und targetPts
 *  teach    Lernpunkte für die Auswertung
 * ------------------------------------------------------------------
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
window.ET_CASES = [
  // =====================================================================
  {
    id: 'stemi', title: 'Brustschmerz beim Rasenmähen', cat: 'Kardiologie', level: 2,
    alarm: 'RTW 1/83-1: Einfamilienhaus, männlich, 61 Jahre, Brustschmerz seit 30 Minuten.',
    scene: 'Herr B. sitzt blass und schweißig auf der Gartenbank. Er hält sich die Hand auf die Brust. Seine Frau öffnet euch das Gartentor.',
    start: { hf: 58, rrs: 128, rrd: 78, spo2: 95, af: 20, bz: 141, temp: 36.6, gcs: 15, nrs: 8 },
    rhythm: 'stemi', ekg12: 'inferior',
    drift: [
      { k: 'rrs', d: -1.5, lim: -26, until: ['vel'] },
      { k: 'hf', d: -0.8, lim: -12, until: [] },
      { k: 'nrs', d: 0, lim: 0, until: [] }
    ],
    res: {
        telemetrie: 'EKG an das Herzkatheterlabor übertragen. Rückmeldung: „Wir nehmen ihn direkt ins Katheterlabor.“',
        voranmeldung: 'PCI-Klinik vorangemeldet (STEMI, Ankunft in 20 min).',
        immobil: 'Der Patient darf nicht selbst laufen, ihr tragt ihn mit dem Tragestuhl.',
        herzbett: { t: 'Herzbettlagerung.', fx: { rrs: -6 } },
      ersteindruck: 'Grau-blasse, schweißige Haut, wirkt ängstlich, Hand auf der Brust.',
      atemweg: 'Atemweg frei, Patient spricht in ganzen Sätzen.',
      auskult: 'Vesikuläres Atemgeräusch beidseits, keine Rasselgeräusche.',
      haut: 'Haut blass, kaltschweißig. Rekapillarisierung 2 s.',
      puls: 'Puls radial tastbar, regelmäßig, etwas langsam: {hf}/min.',
      monitor: 'Monitor-EKG: Sinusrhythmus, Frequenz grenzwertig niedrig. In Ableitung II wirkt die ST-Strecke angehoben.',
      ekg12: 'Das 12-Kanal-EKG ist geschrieben. Befunde es selbst (siehe Bild). BPR ACS: je nach Lokalisation zusätzliche Ableitungen schreiben (V2R–V4R oder V7–V9) und das EKG telemetrisch an die PCI-Klinik übertragen.',
      opqrst: 'O: Beginn vor 35 min beim Rasenmähen, plötzlich. P: Ruhe bessert nicht. Q: drückend, „wie ein Elefant auf der Brust“. R: Ausstrahlung in den Unterkiefer und Oberbauch. S: NRS 8. T: konstant seit Beginn.',
      sampler: 'S: Brustdruck, Übelkeit. A: keine bekannt. M: Ramipril, Atorvastatin. Vor zwei Stunden hat er Sildenafil genommen („für später, meine Frau weiß nichts davon“). P: Bluthochdruck, Hypercholesterinämie. L: Frühstück um 8 Uhr. E: körperliche Anstrengung. R: Raucher, 30 Packungsjahre.',
      nrs: 'Schmerz NRS {nrs} von 10.',
      o2: { t: 'Sauerstoff läuft.', warn: 'Bei SpO₂ ≥ 90 % ist beim akuten Koronarsyndrom kein Sauerstoff indiziert (Hyperoxie kann schaden).' },
      o2nasal: { t: 'Sauerstoff läuft über Nasenbrille.', warn: 'Bei SpO₂ ≥ 90 % ist beim akuten Koronarsyndrom kein Sauerstoff indiziert.' },
      ass: { t: 'ASS 250 mg i.v. gegeben.' },
      heparin: { t: 'Heparin 5.000 I.E. i.v. gegeben.' },
      nitro: { t: 'Glyceroltrinitrat gegeben. Kurz darauf wird Herr B. sehr blass, der Blutdruck fällt deutlich.', fx: { rrs: -38, rrd: -22, hf: 6, gcs: -2 }, err: 'Kontraindikation: Sildenafil (PDE-5-Hemmer) vor weniger als 24 h. Außerdem ist bei Hinterwandinfarkt mit rechtsventrikulärer Beteiligung Nitro gefährlich.' },
      vel: { t: 'VEL 500 ml läuft.', fx: { rrs: 8, rrd: 4 } },
      esketamin: { t: 'Esketamin gegeben, der Schmerz lässt nach, Blutdruck und Herzfrequenz steigen.', fx: { nrs: -4, hf: 10, rrs: 12 }, err: 'Laut SAA Esketamin keine Anwendung bei ACS / Myokardinfarkt (steigert den myokardialen Sauerstoffverbrauch). Beim ACS bevorzugt Morphin.' },
      morphin: { t: 'Morphin 2 mg langsam i.v. Der Druck auf der Brust lässt etwas nach.', fx: { nrs: -2, af: -1 } },
      fentanyl: { t: 'Fentanyl 50 µg langsam i.v. Der Schmerz lässt nach.', fx: { nrs: -2 } },
      dimenhydrinat: { t: 'Dimenhydrinat 62 mg langsam i.v., die Übelkeit bessert sich.' },
      beruhigen: { t: 'Du erklärst ruhig, was du tust. Herr B. atmet etwas ruhiger.', fx: { hf: 0, af: -2 } },
      schocklage: { t: 'Flach gelagert.', warn: 'Bei ACS ohne Schock ist eine leichte Oberkörperhochlagerung angenehmer und entlastet das Herz.' },
      ohl: 'Herr B. liegt mit leicht erhöhtem Oberkörper auf der Trage.'
    },
    events: [
      { t: 6, text: 'Herr B.: „Mir ist so schlecht … ich glaube, ich muss mich übergeben.“' },
      { t: 14, text: 'Seine Frau: „Wird er wieder gesund? Er war doch nie krank!“' },
      { after: 'nitro', d: 1, text: 'Herr B. wird kurz bewusstlos und kommt nach wenigen Sekunden wieder zu sich.' }
    ],
    score: [
      { l: 'Monitoring (EKG, SpO₂, RR)', all: ['monitor', 'spo2', 'rr'], pts: 2, by: 6, why: 'Patienten mit Brustschmerz sofort monitoren: Rhythmusstörungen sind die häufigste frühe Todesursache beim Infarkt.' },
      { l: '12-Kanal-EKG innerhalb von 10 min', any: ['ekg12'], pts: 3, by: 10, why: 'Das 12-Kanal-EKG entscheidet über die Diagnose STEMI und das Zielkrankenhaus.' },
      { l: 'Schmerzanamnese (OPQRST)', any: ['opqrst'], pts: 1, why: 'Typische Angina: drückend, Ausstrahlung, Beginn bei Belastung.' },
      { l: 'SAMPLER mit Medikamentenanamnese', any: ['sampler'], pts: 2, by: 12, why: 'Hier versteckt sich die Kontraindikation für Nitro: Sildenafil.' },
      { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
      { l: 'ASS gegeben', any: ['ass'], pts: 2, why: 'Thrombozytenaggregationshemmung so früh wie möglich.' },
      { l: 'Heparin gegeben', any: ['heparin'], pts: 2, why: 'Antikoagulation beim STEMI nach SOP.' },
      { l: 'Analgesie mit Opioid (bevorzugt Morphin)', any: ['morphin', 'fentanyl'], pts: 2, why: 'BPR ACS: Basistherapie ASS, Heparin, Opioid (bevorzugt Morphin), ggf. Antiemetikum.' },
      { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 8, why: 'STEMI = vital bedrohlich, Gefahr von Kammerflimmern und kardiogenem Schock.' },
      { l: 'Kein Nitro gegeben', none: ['nitro'], pts: 2, why: 'PDE-5-Hemmer < 24 h und Hinterwandinfarkt: Nitro kann einen schweren Blutdruckabfall auslösen.' },
      { l: 'Kein Sauerstoff bei SpO₂ ≥ 90 %', none: ['o2', 'o2nasal'], pts: 1, why: 'BPR ACS: keine routinemäßige O₂-Gabe über 90 %; wenn indiziert, Ziel-SpO₂ 94–96 %.' }
    ],
    dx: { opts: ['Akuter Hinterwandinfarkt (STEMI inferior)', 'Vorderwandinfarkt (STEMI anterior)', 'Lungenembolie', 'Aortendissektion', 'Gastritis / Reflux'], ok: 0, pts: 3 },
    target: 'pci', targetPts: 3,
    teach: [
      'ST-Hebungen in II, III und aVF mit spiegelbildlichen Senkungen in I und aVL sprechen für einen Hinterwandinfarkt.',
      'Bei Hinterwandinfarkt an eine rechtsventrikuläre Beteiligung denken: laut BPR zusätzlich V2R–V4R ableiten (bei ST-Senkungen in V2–V4 zusätzlich V7–V9). Dann ist das Herz vorlastabhängig: kein Nitro, eher Volumen.',
      '12-Kanal-EKG innerhalb von 10 min nach Erstkontakt, Verlaufs-EKG ca. alle 15 min bzw. bei Änderung der Symptome (nicht nötig bei bestätigtem STEMI). EKG telemetrisch an die PCI-Klinik.',
      'Vor Nitro immer nach PDE-5-Hemmern fragen (Sildenafil < 24 h, Tadalafil < 48 h).',
      'Sauerstoff erst bei SpO₂ < 90 % (BPR ACS: keine routinemäßige Gabe über 90 %).',
      'Schmerztherapie beim ACS: bevorzugt Morphin 2 mg fraktioniert i.v. Esketamin ist beim ACS kontraindiziert.',
      'Basistherapie NotSan (BPR ACS): ASS i.v., Heparin i.v., Opioid (bevorzugt Morphin) i.v., ggf. Antiemetikum (nicht prophylaktisch). Bestehende Antikoagulation ändert nichts an der Heparingabe.',
      'PCI-Klinik möglichst direkt ins Herzkatheterlabor; ist eine primäre PCI nicht innerhalb von 120 min möglich, präklinische Lyse durch den NA erwägen.'
    ]
  },

  // =====================================================================
  {
    id: 'hypo', title: 'Verwirrte Seniorin', cat: 'Stoffwechsel', level: 1,
    alarm: 'RTW 1/83-1: Wohnung, weiblich, 78 Jahre, „verhält sich komisch“, Pflegedienst vor Ort.',
    scene: 'Frau H. sitzt im Sessel, schwitzt stark und reagiert nur verlangsamt. Die Pflegekraft sagt, sie habe heute Morgen nichts gegessen.',
    start: { hf: 104, rrs: 152, rrd: 86, spo2: 96, af: 18, bz: 36, temp: 36.1, gcs: 13, nrs: 0 },
    evm: [3, 4, 6],   // GCS 13: Augen auf Ansprache, desorientiert, befolgt Aufforderungen (Fahrplan 28)
    rhythm: 'tachy', ekg12: 'normal',
    drift: [
      { k: 'gcs', d: -0.25, lim: -4, until: ['glukose'] },
      { k: 'bz', d: -0.5, lim: -8, until: ['glukose', 'glukose_oral'] }
    ],
    res: {
      ersteindruck: 'Reagiert nur verlangsamt, Haut kaltschweißig.',
      atemweg: 'Atemweg frei, Schutzreflexe erhalten.',
      auskult: 'Vesikuläres Atemgeräusch beidseits.',
      haut: 'Haut blass, feucht, kaltschweißig. Rekapillarisierung unter 2 s.',
      gcs: 'Reagiert verlangsamt.',
      pupillen: 'Pupillen mittelweit, isokor, lichtreagibel.',
      befast: 'Keine Seitenzeichen, Sprache verwaschen aber ohne Wortfindungsstörung.',
      neuro: 'Alle Extremitäten werden bewegt, seitengleich. Leichtes Zittern der Hände.',
      sampler: 'Fremdanamnese durch die Pflegekraft. S: seit dem Vormittag verwirrt. A: Penicillin. M: Glibenclamid, Metformin, Bisoprolol. P: Diabetes Typ 2, Bluthochdruck. L: gestern Abend, heute nichts gegessen. E: heute Morgen trotzdem Tabletten genommen. R: lebt allein.',
      opqrst: 'Frau H. kann keine Schmerzen angeben.',
      glukose_oral: { t: 'Du versuchst, Frau H. Glucosegel zu geben. Sie verschluckt sich und hustet heftig.', fx: { spo2: -3 }, err: 'Frau H. ist verlangsamt, verwirrt und spricht verwaschen – nicht sicher wach und schluckfähig: keine orale Gabe (Aspirationsgefahr), Glucose i.v.' },
      glukose: { t: 'Glucose 8 g i.v. (80 ml Glucose 10 %) über die laufende VEL gegeben. Nach etwa einer Minute wird Frau H. deutlich wacher.', fx: { bz: 95, gcs: 4, hf: -14 }, now: { bz: 1, gcs: 0.5 } },
      glucagon: { t: 'Glucagon 1 mg i.m. gegeben. Frau H. wird nach etwa 10 Minuten langsam wacher.', fx: { bz: 50, gcs: 2 }, warn: 'BPR Hypoglykämie: Glucagon ist die Alternative, wenn kein i.v.-Zugang möglich ist. Hier gelingt der Zugang problemlos: Glucose i.v. wirkt schneller.' },
      vel: 'Trägerlösung läuft.',
      bodycheck: 'Keine Verletzungen, kein Hinweis auf einen Sturz. Beine ohne Ödeme.',
      temp: 'Temperatur {temp} °C.',
      ekg12: '12-Kanal-EKG: Sinustachykardie, keine ST-Veränderungen.'
    },
    events: [
      { t: 5, text: 'Pflegekraft: „Sie hat heute früh gesagt, dass ihr das Essen nicht schmeckt.“' },
      { after: 'glukose', d: 2, text: 'Frau H.: „Was machen Sie denn alle hier? Ich habe wohl wieder vergessen zu essen.“' }
    ],
    score: [
      { l: 'Blutzucker gemessen', any: ['bz'], pts: 3, by: 6, why: 'Bei jeder Bewusstseinsstörung sofort BZ messen.' },
      { l: 'Bewusstsein beurteilt (GCS)', any: ['gcs'], pts: 1, why: '' },
      { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
      { l: 'Glucose i.v. gegeben', any: ['glukose'], pts: 3, by: 12, why: 'Bei Bewusstseinsstörung Glucose 10 % i.v. 8–10 g (80–100 ml) in die laufende VEL, titrieren, bis die Patientin wach ist; BZ-Kontrolle nach ca. 5 min.' },
      { l: 'BZ-Kontrolle nach Gabe', after: ['bz', 'glukose'], pts: 2, why: 'BPR: BZ-Kontrolle nach ca. 5 min, Ziel > 90 mg/dl (5 mmol/l); sonst Repetition bzw. weitere Versorgung.' },
      { l: 'SAMPLER (Fremdanamnese)', any: ['sampler'], pts: 2, why: 'Sulfonylharnstoff (Glibenclamid) = Gefahr einer langen, wiederkehrenden Hypoglykämie.' },
      { l: 'Ausschluss Schlaganfall (BE-FAST)', any: ['befast', 'neuro'], pts: 1, why: 'Hypoglykämie kann wie ein Schlaganfall aussehen und umgekehrt.' },
      { l: 'Keine orale Glucose bei Bewusstseinsstörung', none: ['glukose_oral'], pts: 1, why: 'Aspirationsgefahr.' }
    ],
    dx: { opts: ['Hypoglykämie', 'Schlaganfall', 'Hyperglykämie (Ketoazidose)', 'Delir bei Infekt', 'Intoxikation'], ok: 0, pts: 3 },
    target: 'na', targetPts: 2,
    teach: [
      'Bewusstseinsstörung: „Ohne BZ kein Abschluss der Untersuchung.“',
      'Hypoglykämie: BZ < 60 mg/dl (3,3 mmol/l). Bei Symptomen kann auch bei höheren Werten eine Therapie nötig sein.',
      'Wach und schluckfähig → Glucose oral. Sonst i.v.: 8–10 g, höher konzentrierte Lösungen verdünnen (max. 20 %), zusammen mit laufender VEL. Ohne Zugang ggf. Glucagon 1 mg i.m.',
      'BZ-Kontrolle nach ca. 5 und 10 min, Ziel > 90 mg/dl. Klart der Patient nicht auf: andere Ursachen der Bewusstseinsstörung suchen.',
      'Unter Sulfonylharnstoffen (z. B. Glibenclamid) hält die Hypoglykämie lange an und kehrt zurück: Transport und Überwachung, keine Versorgung vor Ort.',
      'Betablocker können die typischen Warnzeichen (Zittern, Herzrasen) abschwächen.'
    ]
  },

  // =====================================================================
  {
    id: 'asthma', title: 'Atemnot bei der Studentin', cat: 'Atmung', level: 2,
    alarm: 'RTW 1/83-1: Studentenwohnheim, weiblich, 23 Jahre, schwere Atemnot.',
    scene: 'Lea sitzt nach vorn gebeugt auf der Bettkante und stützt die Arme auf den Knien ab. Man hört ein Pfeifen beim Ausatmen. Neben ihr liegt ein leeres Spray.',
    start: { etco2: 32, hf: 122, rrs: 138, rrd: 84, spo2: 88, af: 30, bz: 112, temp: 37.0, gcs: 15, nrs: 0 },
    rhythm: 'tachy', ekg12: 'normal',
    drift: [
      { k: 'spo2', d: -0.6, lim: -10, until: ['salbu'] },
      { k: 'af', d: 0.4, lim: 6, until: ['salbu'] },
      { k: 'hf', d: 0.8, lim: 12, until: ['salbu'] }
    ],
    res: {
        atemanleitung: { t: 'Lippenbremse und Kutschersitz erklärt. Die Patientin atmet etwas ruhiger aus.', fx: { af: -2, spo2: 1 } },
        rueckatmung: { t: 'Rückatmung begonnen.', fx: { spo2: -6 }, err: 'Keine Rückatmung beim Asthmaanfall: Die Hypoxie wird verstärkt.' },
      ersteindruck: 'Schwere Atemnot, Kutschersitz, spricht nur einzelne Worte, Pfeifen beim Ausatmen hörbar.',
      atemweg: 'Atemweg frei. Kein inspiratorischer Stridor.',
      auskult: 'Deutlich verlängertes Exspirium, Giemen und Brummen über allen Lungenabschnitten. Einsatz der Atemhilfsmuskulatur.',
      af: 'Atemfrequenz {af}/min, flache Atmung.',
      haut: 'Haut leicht zyanotisch an den Lippen, schweißig.',
      sampler: 'S: Atemnot seit einer Stunde, zunehmend. A: Hausstaub, Katzenhaare. M: Salbutamol-Spray bei Bedarf (heute 6 Hübe, ohne Wirkung), Budesonid/Formoterol. P: Asthma bronchiale seit der Kindheit. L: Mittagessen. E: Besuch bei einer Freundin mit zwei Katzen. R: letzter schwerer Anfall vor 2 Jahren mit Intensivaufenthalt.',
      opqrst: 'Keine Schmerzen, nur ein Engegefühl in der Brust.',
      o2: { t: 'Sauerstoff über Maske läuft.', fx: { spo2: 4 } },
      o2nasal: { t: 'Sauerstoff über Nasenbrille läuft.', fx: { spo2: 2 } },
      vernebler: 'Verneblermaske mit Sauerstoff (8 l/min) vorbereitet.',
      salbu: { t: 'Salbutamol wird vernebelt. Die Atmung wird nach einigen Minuten etwas leichter.', fx: { spo2: 4, af: -5, hf: 6 } },
      ipra: { t: 'Ipratropium wird zusätzlich vernebelt.', fx: { spo2: 2, af: -2 } },
      predni: { t: 'Prednisolon 80 mg i.v. gegeben (SAA: Bronchialobstruktion > 12 Jahre). Die volle Wirkung setzt verzögert ein.' },
      ohl: 'Lea bleibt sitzend, mit aufgestützten Armen. So bekommt sie am besten Luft.',
      schocklage: { t: 'Du legst Lea flach hin. Sie gerät in Panik und ringt nach Luft.', fx: { spo2: -5, af: 4 }, err: 'Bei Atemnot niemals flach lagern: sitzende Position (Kutschersitz) erleichtert den Einsatz der Atemhilfsmuskulatur.' },
      beruhigen: { t: 'Du sprichst ruhig mit Lea und leitest die Lippenbremse an.', fx: { af: -2 } },
      beutel: { t: 'Lea wehrt die Maske ab.', warn: 'Bei wacher, ausreichend atmender Patientin keine assistierte Beatmung.' },
      ekg12: '12-Kanal-EKG: Sinustachykardie, P pulmonale angedeutet, keine ST-Veränderungen.',
      esketamin: { t: 'Esketamin gegeben.', warn: 'Esketamin ist beim therapierefraktären Status asthmaticus eine Option des Notarztes, nicht der erste Schritt.' },
      cpap: { t: 'NIV-Maske angelegt (PEEP 3, PS 5, langsam gesteigert). Lea toleriert sie nach Zureden.', fx: { spo2: 3, af: -4 } }
    },
    events: [
      { t: 4, text: 'Lea: „Ich … krieg … keine … Luft.“' },
      { t: 10, text: 'Lea wird ruhiger und schläfrig.', unless: ['salbu'] },
      { after: 'salbu', d: 3, text: 'Lea kann wieder kurze Sätze sprechen.' }
    ],
    score: [
      { l: 'Auskultation', any: ['auskult'], pts: 2, by: 5, why: 'Giemen, verlängertes Exspirium. Achtung: „silent chest“ = lebensbedrohlich.' },
      { l: 'SpO₂ gemessen', any: ['spo2'], pts: 1, by: 3, why: '' },
      { l: 'Sauerstoff gegeben', any: ['o2', 'o2nasal', 'vernebler'], pts: 2, by: 6, why: 'BPR Bronchialobstruktion (Asthma): O₂ 2–6 l/min, SpO₂ > 92 % anstreben.' },
      { l: 'Salbutamol vernebelt', any: ['salbu'], pts: 3, by: 8, why: 'Kurzwirksames Beta-2-Sympathomimetikum ist Mittel der ersten Wahl.' },
      { l: 'Ipratropium ergänzt', any: ['ipra'], pts: 1, why: 'BPR: bei fehlender Besserung nach Salbutamol (SAA: > 12 Jahre 0,5 mg).' },
      { l: 'Prednisolon gegeben', any: ['predni'], pts: 2, why: 'SAA Prednisolon, Bronchialobstruktion: > 12 Jahre 80 mg i.v.' },
      { l: 'Sitzende Lagerung', none: ['schocklage'], pts: 1, why: '' },
      { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 6, why: 'Schwerer Anfall: Sprechdyspnoe, SpO₂ < 92 %, HF > 120, Intensivaufenthalt in der Anamnese.' }
    ],
    dx: { opts: ['Schwerer Asthmaanfall', 'Anaphylaxie', 'Hyperventilation', 'Pneumothorax', 'Lungenödem'], ok: 0, pts: 3 },
    target: 'na', targetPts: 2,
    teach: [
      'Kriterien des schweren Anfalls: Sprechen nur in Worten, AF > 25/min, HF > 110/min, SpO₂ < 92 %.',
      'Lebensbedrohlich: „silent chest“, Zyanose, Erschöpfung, Bradykardie, Bewusstseinsstörung.',
      'Stufen nach BPR: Salbutamol 2,5 mg vernebelt → keine Besserung: Ipratropium 0,5 mg → i.v.-Zugang, Prednisolon 80 mg → keine Besserung: NIV erwägen.',
      'NIV-Start: FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar; Steigerung PS 8–12, PEEP 5–7 mbar.',
      'Kinder 4–6 Jahre: Salbutamol; unter 4 Jahren: Epinephrin vernebeln.',
      'Lagerung immer sitzend. Lippenbremse anleiten, beruhigend wirken.'
    ]
  },

  // =====================================================================
  {
    id: 'anaphylaxie', title: 'Wespenstich im Biergarten', cat: 'Allergie', level: 3,
    alarm: 'RTW 1/83-1: Biergarten, männlich, 41 Jahre, nach Insektenstich Atemnot und Ausschlag.',
    scene: 'Herr K. sitzt am Tisch, das Gesicht ist gerötet und geschwollen. Er kratzt sich an den Armen. Seine Stimme klingt heiser.',
    start: { hf: 128, rrs: 86, rrd: 48, spo2: 91, af: 26, bz: 118, temp: 36.9, gcs: 15, nrs: 3 },
    evm: [4, 5, 6],   // GCS 15 = E4 V5 M6 (Fahrplan 28)
    rhythm: 'tachy', ekg12: 'normal',
    drift: [
      { k: 'rrs', d: -2.5, lim: -28, until: ['adre_im'] },
      { k: 'rrd', d: -1.2, lim: -14, until: ['adre_im'] },
      { k: 'spo2', d: -0.6, lim: -9, until: ['adre_im'] },
      { k: 'hf', d: 1.2, lim: 18, until: ['adre_im'] },
      { k: 'gcs', d: -0.25, lim: -4, until: ['adre_im'] }
    ],
    res: {
        katecho_vorb: 'Adrenalin-Perfusor für den Notarzt vorbereitet.',
        rsi_vorb: 'Atemwegssicherung vorbereitet (Larynxödem).',
      ersteindruck: 'Gesicht gerötet und geschwollen, heisere Stimme, Atemnot, kratzt sich an den Armen.',
      atemweg: 'Zunge und Lippen geschwollen, beginnender inspiratorischer Stridor.',
      auskult: 'Leises Giemen beidseits.',
      haut: 'Generalisierte Urtikaria, Gesicht gerötet. Rekapillarisierung 3 s, Hände kühl.',
      puls: 'Puls radial schwach tastbar, schnell: {hf}/min.',
      sampler: 'S: Juckreiz, Atemnot, Schwindel. A: „Bisher nichts bekannt.“ M: keine. P: keine. L: Bier und Brezel vor 20 min. E: Wespenstich am Hals vor 10 min. R: keine.',
      opqrst: 'Leichter Schmerz an der Einstichstelle am Hals, kein Brustschmerz.',
      bodycheck: 'Einstichstelle seitlich am Hals, deutliche Schwellung. Urtikaria am ganzen Körper.',
      adre_im: { t: 'Adrenalin 0,5 mg i.m. in den lateralen Oberschenkel. Nach wenigen Minuten bessern sich Blutdruck und Atmung.', fx: { rrs: 26, rrd: 14, spo2: 5, hf: -14, gcs: 2, af: -4 } },
      o2: { t: 'Sauerstoff hochdosiert über Maske.', fx: { spo2: 4 } },
      vel: { t: 'VEL 500 ml läuft als Druckinfusion.', fx: { rrs: 8, rrd: 4 } },
      dimetinden: 'Dimetinden 8 mg langsam i.v. (0,1 mg/kg, max. 8 mg).',
      adre_neb: { t: 'Adrenalin 4 mg wird zusätzlich vernebelt. Der Stridor wird leiser.', fx: { spo2: 3, af: -2 } },
      predni: 'Prednisolon 250 mg i.v. gegeben (SAA: Anaphylaxie > 12 Jahre).',
      salbu: { t: 'Salbutamol wird vernebelt, das Giemen wird leiser.', fx: { spo2: 2 } },
      schocklage: { t: 'Herr K. liegt flach mit angehobenen Beinen. Er sagt, er bekomme so schlechter Luft.', warn: 'Bei Anaphylaxie mit Atemnot und Schock: Rückenlage mit leicht erhöhtem Oberkörper oder Beine hoch je nach Leitsymptom. Nicht plötzlich aufsetzen lassen!' },
      ohl: { t: 'Herr K. sitzt aufrecht. Ihm wird schwarz vor Augen.', fx: { rrs: -8, gcs: -1 }, warn: 'Bei schwerer Hypotonie kann aufrechtes Sitzen zum Kreislaufstillstand führen.' },
      gcs: 'Etwas verlangsamt.',
      ekg12: '12-Kanal-EKG: Sinustachykardie, keine Ischämiezeichen.'
    },
    events: [
      { t: 3, text: 'Herr K.: „Mein Hals wird so eng …“' },
      { t: 8, text: 'Herr K. wird zunehmend benommen, die Lippen werden bläulich.', unless: ['adre_im'] },
      { after: 'adre_im', d: 3, text: 'Herr K.: „Jetzt bekomme ich wieder besser Luft.“' }
    ],
    score: [
      { l: 'Adrenalin i.m. früh gegeben', any: ['adre_im'], pts: 4, by: 5, why: 'Adrenalin i.m. ist das wichtigste Medikament bei Anaphylaxie und wird nicht verzögert (keine Zugangssuche vorher).' },
      { l: 'Atemweg beurteilt', any: ['atemweg'], pts: 2, by: 3, why: 'Schwellung von Zunge/Rachen und Stridor = drohende Atemwegsverlegung.' },
      { l: 'Adrenalin vernebelt (Stridor)', any: ['adre_neb'], pts: 2, why: 'BPR Anaphylaxie: bei Dysphonie, Uvulaschwellung oder inspiratorischem Stridor zusätzlich zur i.m.-Gabe Epinephrin vernebeln.' },
      { l: 'Salbutamol bei Bronchialobstruktion', any: ['salbu'], pts: 1, why: 'BPR: bei Dyspnoe / bronchialer Obstruktion Salbutamol vernebeln.' },
      { l: 'Sauerstoff hochdosiert', any: ['o2'], pts: 1, why: '' },
      { l: 'Volumengabe', any: ['vel'], pts: 2, why: 'Anaphylaktischer Schock = relativer Volumenmangel durch Gefäßweitstellung.' },
      { l: 'Antihistaminikum + Kortison', all: ['dimetinden', 'predni'], pts: 1, why: 'Ergänzend, wirken aber nicht sofort.' },
      { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 4, why: '' },
      { l: 'Kreislaufkontrolle nach Adrenalin', after: ['rr', 'adre_im'], pts: 1, why: 'Wirkung prüfen, bei Bedarf nach 5 min wiederholen.' }
    ],
    dx: { opts: ['Anaphylaxie Grad III (Schock)', 'Lokale Reaktion auf Insektenstich', 'Asthmaanfall', 'Angioödem durch ACE-Hemmer', 'Vasovagale Synkope'], ok: 0, pts: 3 },
    target: 'na', targetPts: 2,
    teach: [
      'Anaphylaxie: Haut + Atemwege/Atmung + Kreislauf nach Allergenkontakt.',
      'Allergenexposition stoppen. Adrenalin i.m. ab Grad II: Erwachsene / > 12 J. 0,5 mg, 6–12 J. 0,3 mg, < 6 J. 0,15 mg; Repetition alle 5 min bis zur Stabilisierung.',
      'Stridor, Dysphonie, Uvulaschwellung: zusätzlich 4 mg Adrenalin vernebeln. Bronchialobstruktion: Salbutamol vernebeln.',
      'Danach VEL, Dimetinden 0,1 mg/kg (max. 8 mg), Prednisolon 250 mg i.v. (> 12 J.). H2-Blocker werden nicht standardmäßig empfohlen.',
      'Antihistaminika und Kortison sind Ergänzung, nicht Ersatz für Adrenalin.',
      'Biphasische Reaktionen sind möglich: immer Transport und Überwachung.'
    ]
  },

  // =====================================================================
  {
    id: 'stroke', title: 'Plötzlich keine Worte mehr', cat: 'Neurologie', level: 2,
    alarm: 'RTW 1/83-1: Bäckerei, männlich, 69 Jahre, plötzliche Sprachstörung.',
    scene: 'Herr M. sitzt auf einem Stuhl in der Bäckerei. Der rechte Mundwinkel hängt, er versucht zu sprechen, bringt aber nur einzelne Laute heraus. Eine Verkäuferin hat den Notruf gewählt.',
    start: { hf: 84, rrs: 186, rrd: 102, spo2: 96, af: 16, bz: 128, temp: 36.7, gcs: 12, nrs: 0 },
    evm: [4, 2, 6],   // GCS 12 = E4 V2 M6 (Fahrplan 28)
    rhythm: 'afib', ekg12: 'normal',
    drift: [],
    res: {
        nexus: 'NEXUS: Kein Trauma – nicht anwendbar.',
        voranmeldung: 'Stroke Unit vorangemeldet: Symptombeginn, Antikoagulation, Alter.',
        immobil: 'Der Patient wird nicht mobilisiert und getragen.',
      ersteindruck: 'Wach, atmet ruhig. Rechter Mundwinkel hängt, bringt nur einzelne Laute heraus.',
      atemweg: 'Atemweg frei, Schlucken erschwert.',
      gcs: 'Versteht offenbar, was du sagst, bringt aber nur einzelne Laute heraus (Aphasie – der Verbal-Wert sinkt trotzdem).',
      pupillen: 'Pupillen isokor, prompte Lichtreaktion. Blick leicht nach links gerichtet.',
      befast: 'Balance: unsicherer Sitz. Eyes: Blickwendung nach links. Face: rechter Mundwinkel hängt. Arm: rechter Arm sinkt sofort ab. Speech: Wortfindungsstörung. Time: Verkäuferin hat ihn um 9:40 Uhr noch normal sprechen gehört.',
      neuro: 'Kraftminderung rechter Arm und rechtes Bein (Kraftgrad 2/5), Sensibilität rechts vermindert.',
      monitor: 'Monitor-EKG: absolute Arrhythmie, schmale Kammerkomplexe.',
      puls: 'Puls unregelmäßig, {hf}/min.',
      ekg12: '12-Kanal-EKG: Vorhofflimmern mit normofrequenter Überleitung, keine ST-Hebungen.',
      sampler: 'Fremdanamnese durch die Verkäuferin und den Ausweis: S: Sprachstörung seit ca. 9:40 Uhr. A: unbekannt. M: Medikamentenplan in der Geldbörse: Apixaban, Metoprolol. P: Vorhofflimmern, Bluthochdruck. L: Kaffee am Morgen. E: plötzlich beim Bezahlen. R: Alter, Vorhofflimmern.',
      opqrst: 'Herr M. kann keine Angaben machen und schüttelt den Kopf, als du nach Kopfschmerzen fragst.',
      ass: { t: 'ASS gegeben.', err: 'Kein ASS beim Schlaganfall vor der Bildgebung: Eine Hirnblutung ist ohne CT nicht auszuschließen.' },
      heparin: { t: 'Heparin gegeben.', err: 'Keine Antikoagulation vor der Bildgebung (Blutung nicht ausgeschlossen, Patient nimmt bereits Apixaban).' },
      nitro: { t: 'Nitro gegeben, der Blutdruck fällt.', fx: { rrs: -40, rrd: -18 }, err: 'Blutdruck beim Schlaganfall nicht senken, solange er unter 220 mmHg liegt: Das Gehirn braucht den Perfusionsdruck.' },
      glukose: { t: 'Glucose gegeben.', fx: { bz: 90 }, err: 'Glucose nur bei nachgewiesener Hypoglykämie.' },
      ohl: 'Oberkörper 30° hochgelagert.',
      o2: { t: 'Sauerstoff läuft.', warn: 'BPR Schlaganfall: titrierende O₂-Gabe mit Ziel-SpO₂ 94–98 %. Bei 96 % ist kein Sauerstoff nötig.' },
      iv: 'Venöser Zugang am linken, nicht gelähmten Arm.',
      urapidil: { t: 'Urapidil gegeben, der Blutdruck fällt.', fx: { rrs: -30, rrd: -14 }, err: 'BPR Schlaganfall: Blutdruck erst ab RRsys > 220 und / oder RRdia > 120 mmHg senken (Ziel 180–200 mmHg). Darunter braucht die Penumbra den Perfusionsdruck.' },
      temp: 'Temperatur {temp} °C (kein Fieber, keine Temperatursenkung nötig).',
      bodycheck: 'Keine Sturzverletzungen, keine Zungenbisse.'
    },
    events: [
      { t: 5, text: 'Die Verkäuferin: „Er kommt jeden Morgen um halb zehn. Um 9:40 Uhr hat er noch ganz normal bestellt.“' }
    ],
    score: [
      { l: 'BE-FAST durchgeführt', any: ['befast'], pts: 3, by: 5, why: 'Schneller Schlaganfall-Test inkl. Zeitpunkt „zuletzt gesund gesehen“.' },
      { l: 'Blutzucker gemessen', any: ['bz'], pts: 2, by: 8, why: 'Hypoglykämie ist die wichtigste Differenzialdiagnose.' },
      { l: 'Blutdruck gemessen', any: ['rr'], pts: 1, why: '' },
      { l: 'Monitor-EKG / 12-Kanal', any: ['monitor', 'ekg12'], pts: 1, why: 'Vorhofflimmern als mögliche Ursache (Embolie).' },
      { l: 'Medikamentenanamnese (Antikoagulation)', any: ['sampler'], pts: 2, why: 'Apixaban ist wichtig für die Entscheidung zur Lyse oder Thrombektomie in der Klinik.' },
      { l: '30°-Oberkörperhochlagerung', any: ['ohl'], pts: 1, why: 'BPR Schlaganfall: 30°-Oberkörperhochlagerung.' },
      { l: 'Temperatur gemessen', any: ['temp'], pts: 1, why: 'Temperatur > 38 °C → physikalische Temperatursenkung.' },
      { l: 'Kurze Vor-Ort-Zeit', maxTime: 20, pts: 2, why: '„Time is brain“: zügiger Transport, frühzeitig RTH erwägen.' },
      { l: 'Keine blutdrucksenkenden / gerinnungshemmenden Medikamente', none: ['ass', 'heparin', 'nitro', 'urapidil'], pts: 2, why: 'RR 186/102 mmHg liegt unter der Senkungsgrenze von 220/120 mmHg.' }
    ],
    dx: { opts: ['Schlaganfall (linke Hirnhälfte)', 'Schlaganfall (rechte Hirnhälfte)', 'Hypoglykämie', 'Krampfanfall mit Todd-Parese', 'Migräne mit Aura'], ok: 0, pts: 3 },
    target: 'stroke', targetPts: 3,
    teach: [
      'Rechtsseitige Lähmung + Sprachstörung (Aphasie) + Blick nach links = linke Hirnhälfte betroffen.',
      'Der Zeitpunkt „zuletzt gesund gesehen“ ist entscheidend für die Therapie in der Klinik.',
      'Kein ASS, kein Heparin. Blutdruck erst ab RRsys > 220 / RRdia > 120 mmHg mit Urapidil auf 180–200 mmHg senken; RRsys < 120 mmHg → 500 ml VEL (Cave Herzinsuffizienz).',
      'Basis: Ziel-SpO₂ 94–98 %, 30°-Oberkörperhochlagerung, Zugang am nicht gelähmten Arm, BZ < 60 mg/dl → 8–10 g Glucose i.v. (80–100 ml Glucose 10 %; BPR Schlaganfall nennt 8–12 g; nicht oral vor Schluckprüfung), Temperatur > 38 °C → physikalisch senken.',
      'NA-Indikation (instabil): GCS < 11, starker Kopfschmerz, Krampfanfall, RRsys > 220 oder < 120 mmHg, relevante Tachy-/Bradykardie, SpO₂-Störung, Hypo-/kritische Hyperglykämie, relevante Verletzungen. Herr M. ist stabil.',
      'Antikoagulanzien (Apixaban, Rivaroxaban, Marcumar) immer mit Uhrzeit der letzten Einnahme übergeben.',
      'Voranmeldung in der Stroke Unit spart wertvolle Minuten.'
    ]
  },

  // =====================================================================
  {
    id: 'trauma', title: 'Motorradunfall auf der Landstraße', cat: 'Trauma', level: 3,
    alarm: 'RTW 1/83-1: Landstraße L 512, Motorrad gegen Leitplanke, eine Person verletzt.',
    scene: 'Ein junger Motorradfahrer liegt neben der Leitplanke, der Helm ist noch auf. Aus dem rechten Oberschenkel spritzt hellrotes Blut, die Hose ist durchtränkt. Die Polizei sichert die Unfallstelle.',
    start: { hf: 132, rrs: 92, rrd: 58, spo2: 95, af: 26, bz: 132, temp: 36.0, gcs: 14, nrs: 9 },
    evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
    rhythm: 'tachy', ekg12: 'normal',
    drift: [
      { k: 'rrs', d: -4, lim: -50, until: ['tourniquet'] },
      { k: 'rrd', d: -2, lim: -26, until: ['tourniquet'] },
      { k: 'hf', d: 2, lim: 24, until: ['tourniquet'] },
      { k: 'gcs', d: -0.4, lim: -6, until: ['tourniquet'] },
      { k: 'temp', d: -0.08, lim: -1.5, until: ['waerme'] }
    ],
    res: {
        nexus: 'NEXUS nicht erfüllt: Schock und ablenkende Verletzungen → HWS-Immobilisation.',
        iv2: 'Zweiter großlumiger Zugang liegt.',
        voranmeldung: 'Schockraum vorangemeldet (ATMIST).',
        druckinf: { t: 'VEL als Druckinfusion (permissive Hypotonie beachten).', fx: { rrs: 6, hf: -3 } },
      lage: 'Unfallstelle durch Polizei abgesichert. Kein Brand, kein Kraftstoffaustritt.',
      ersteindruck: 'Spritzende hellrote Blutung am rechten Oberschenkel, Patient blass.',
      kompression: { t: 'Du drückst fest auf die Wunde. Die Blutung wird schwächer, aber deine Hände sind gebunden.', fx: { rrs: 2 } },
      tourniquet: { t: 'Tourniquet proximal am rechten Oberschenkel angelegt und festgezogen, bis die Blutung steht. Uhrzeit notiert.', fx: { rrs: 4, hf: -4 } },
      druckverband: { t: 'Der Druckverband färbt sich sofort durch.', warn: 'Bei spritzender Extremitätenblutung ist ein Tourniquet das Mittel der Wahl.' },
      beckenschlinge: 'Becken bei der vorsichtigen Untersuchung stabil. Beckenschlinge angelegt.',
      atemweg: 'Helm abgenommen (zu zweit, mit HWS-Stabilisierung). Atemweg frei.',
      hws: 'HWS manuell stabilisiert. Später Stifneck angelegt.',
      auskult: 'Atemgeräusch beidseits vorhanden, seitengleich. Thorax stabil, keine Prellmarken.',
      haut: 'Haut blass, kalt, Rekapillarisierung 4 s.',
      puls: 'Puls radial schwach, fadenförmig: {hf}/min.',
      pupillen: 'Pupillen isokor, lichtreagibel.',
      neuro: 'Alle Extremitäten werden bewegt, Sensibilität intakt.',
      bodycheck: 'Kopf: Schürfwunde an der Stirn. Thorax stabil. Abdomen weich. Becken stabil. Rechter Oberschenkel: offene Fraktur mit arterieller Blutung. Rücken ohne Befund.',
      sampler: 'S: Schmerzen im Bein. A: keine. M: keine. P: keine. L: Mittagessen. E: in der Kurve weggerutscht. R: –',
      vel: { t: 'VEL 500 ml läuft.', fx: { rrs: 8, rrd: 4 } },
      txa: 'Tranexamsäure 15 mg/kgKG (bei 75 kg ca. 1 g) als Kurzinfusion über 15 min.',
      esketamin: { t: 'Esketamin i.v. gegeben, die Schmerzen werden erträglicher.', fx: { nrs: -5, rrs: 4 } },
      waerme: 'Rettungsdecke, im Fahrzeug Heizung auf Maximum.',
      schocklage: { t: 'Beine angehoben.', warn: 'Bei Oberschenkelfraktur Beine nicht anheben: Achsengerecht lagern, Vakuummatratze.' },
      o2: { t: 'Sauerstoff hochdosiert über Maske.', fx: { spo2: 3 } },
      nitro: { t: 'Nitro gegeben.', fx: { rrs: -30 }, err: 'Völlig falsch im Volumenmangelschock.' }
    },
    events: [
      { t: 2, text: 'Der Patient stöhnt: „Mein Bein …“', unless: ['tourniquet'] },
      { t: 5, text: 'Die Blutlache unter dem Bein wird größer.', unless: ['tourniquet', 'kompression'] },
      { after: 'tourniquet', d: 1, text: 'Patient: „Aaah, das tut weh!“ Die Blutung steht.' }
    ],
    score: [
      { l: 'Kritische Blutung zuerst (Tourniquet)', any: ['tourniquet'], pts: 4, by: 2, why: '<c>ABCDE: Die lebensbedrohliche Blutung wird vor dem Atemweg versorgt.' },
      { l: 'HWS-Stabilisierung', any: ['hws'], pts: 1, why: 'Hochrasanztrauma: Wirbelsäulenverletzung möglich.' },
      { l: 'Bodycheck', any: ['bodycheck'], pts: 2, why: 'Weitere Verletzungen suchen (Becken, Thorax, Abdomen).' },
      { l: 'Zugang + Volumen', all: ['iv', 'vel'], pts: 1, alt: [['io', 'vel']], why: 'Permissive Hypotonie: RRsys um 80–90 mmHg ohne Schädel-Hirn-Trauma.' },
      { l: 'Tranexamsäure', any: ['txa'], pts: 2, why: 'Innerhalb von 3 Stunden nach Trauma bei relevanter Blutung.' },
      { l: 'Wärmeerhalt', any: ['waerme'], pts: 2, why: 'Hypothermie verschlechtert die Blutgerinnung (letale Trias).' },
      { l: 'Analgesie', any: ['esketamin'], pts: 1, why: '' },
      { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: '' },
      { l: 'Becken untersucht / Beckenschlinge erwogen', any: ['bodycheck', 'beckenschlinge'], pts: 1, why: 'BPR kritische Blutung: Beckenschlinge bei Indikation frühzeitig.' }
    ],
    dx: { opts: ['Hämorrhagischer Schock bei offener Oberschenkelfraktur', 'Spannungspneumothorax', 'Schädel-Hirn-Trauma', 'Spinaler Schock', 'Beckenfraktur'], ok: 0, pts: 3 },
    target: 'trauma', targetPts: 3,
    teach: [
      '<c>ABCDE: Bei spritzender Blutung kommt das Tourniquet vor allem anderen.',
      'Tourniquet so proximal wie nötig, so fest, bis die Blutung steht. Uhrzeit notieren.',
      'Letale Trias: Hypothermie, Azidose, Gerinnungsstörung. Wärmeerhalt ist Therapie!',
      'Permissive Hypotonie bei nicht stillbaren (inneren) Blutungen bis zur chirurgischen Blutstillung, außer bei Schädel-Hirn-Trauma.',
      'Tranexamsäure (SAA): 15 mg/kg langsam i.v. als Kurzinfusion über 15 min, max. 1 g, bei Blutung nach schwerem Trauma im hämorrhagischen Schock.',
      'Schockraum-Kriterien hier erfüllt: HF > 120/min, Schockindex > 0,9 (132/92 ≈ 1,4), Tourniquet angelegt.',
      'Kurze Vor-Ort-Zeit: „Treat and run“ ins Traumazentrum.'
    ]
  }
];
