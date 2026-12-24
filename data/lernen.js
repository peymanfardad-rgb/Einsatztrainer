/* Lernen: Themenfelder, Unterthemen und Quizfragen
 * ------------------------------------------------------------------
 * Gliederung nach „Lern-Grundstruktur Notfallsanitäter-Staatsexamen“ (10 Themenfelder).
 * Fragen: [Unterthema, Frage, [4 Antworten], [Index/Indizes der richtigen Antworten], Erklärung, Quelle]
 *   Eine oder mehrere Antworten können richtig sein. Die Reihenfolge wird beim Abfragen gemischt.
 * Quellen-Kürzel siehe ET_LERN.quellen. Bei Abweichungen gilt die SAA/BPR 2025.
 * Zusätzlich erzeugt die App automatisch Fragen und Karteikarten aus Medikamenten, Scores,
 * Leitsymptomen, Reanimation, EKG-Lexikon und Fällen (js/app.js, Abschnitt „Lernen“).
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
window.ET_LERN = {
  quellen: {
    SAA: 'SAA und BPR 2025',
    SC: 'Notfallmedizinische Schemata & Scores (SAA BPR 2025)',
    KB: 'Kompendien „Krankheitsbilder“ / „Buch der Weisen“',
    PU: 'Patientenuntersuchung – Einsatzchecklisten',
    PW: 'Prüfungswissen Notfallsanitäter (Elsevier)',
    PT: 'Prüfungstrainer Notfallsanitäter (Elsevier)',
    EKG: 'Die 50 wichtigsten Fälle EKG (Elsevier)',
    LG: 'Lern-Grundstruktur Notfallsanitäter-Staatsexamen'
  },
  // Ausgearbeitete Themenfelder (data/themen/tfNN.js) füllen diese Listen:
  //   themen: Lernseiten je Unterthema, karten: [Unterthema, Vorderseite, Rückseite (Text oder Liste), Quelle]
  themen: [],
  karten: [],
  felder: [
    { id: 'tf1', n: 1, name: 'Medizinische Grundlagen, Anatomie & Physiologie', subs: [
      ['tf1-term', 'Fachterminologie & Krankheitslehre'], ['tf1-zell', 'Zelle, Chemie & Elektrophysiologie'], ['tf1-vns', 'Vegetatives Nervensystem & Endokrinologie'],
      ['tf1-anat', 'Bewegungsapparat & Neuroanatomie'], ['tf1-herz', 'Herz-Kreislauf-System & Hämostase'], ['tf1-atm', 'Atmung & Atemmechanik']] },
    { id: 'tf2', n: 2, name: 'Patientenversorgung, Diagnostik, Scores & Leitsymptome', subs: [
      ['tf2-abcde', '<c>ABCDE & Basismaßnahmen'], ['tf2-unters', 'Klinische Untersuchung & Monitoring'], ['tf2-anam', 'Anamnese, Anmeldung & Übergabe'],
      ['tf2-scores', 'Schemata & Scores'], ['tf2-ls', 'Leitsymptome & Differenzialdiagnostik']] },
    { id: 'tf3', n: 3, name: 'Atemwegsmanagement, Beatmung & respiratorische Notfälle', subs: [
      ['tf3-a', 'A-Probleme & Atemwegsobstruktion'], ['tf3-tech', 'Techniken & Hilfsmittel'], ['tf3-beat', 'CPAP/NIV & Beatmung'], ['tf3-krank', 'Respiratorische Krankheitsbilder']] },
    { id: 'tf4', n: 4, name: 'EKG-Diagnostik & kardiozirkulatorische Notfälle', subs: [
      ['tf4-ekg', 'Systematische EKG-Befundung'], ['tf4-rhythm', 'Rhythmusstörungen & Elektrotherapie'], ['tf4-acs', 'Koronar-, Gefäß- & Hochdrucknotfälle'], ['tf4-schock', 'Schock, Sepsis & Dehydratation']] },
    { id: 'tf5', n: 5, name: 'Reanimation & Postreanimationsbehandlung', subs: [
      ['tf5-als', 'Reanimation Erwachsene (ALS)'], ['tf5-pls', 'Kinder & Neugeborene (PLS, NLS)'], ['tf5-rosc', 'Postreanimationsphase'], ['tf5-bes', 'Besondere Situationen & Ethik']] },
    { id: 'tf6', n: 6, name: 'Neurologische, metabolische, abdominelle & toxikologische Notfälle', subs: [
      ['tf6-neuro', 'Neurologische Notfälle'], ['tf6-endo', 'Endokrinologische Notfälle'], ['tf6-abd', 'Abdominelle & urologische Notfälle'], ['tf6-tox', 'Intoxikationen & Anaphylaxie'], ['tf6-spez', 'Spezielle & seltene Notfälle']] },
    { id: 'tf7', n: 7, name: 'Traumatologie, Wundversorgung, thermische & Umwelteinflüsse', subs: [
      ['tf7-poly', 'Polytrauma & kritische Blutung'], ['tf7-spez', 'SHT, Frakturen & Wunden'], ['tf7-umwelt', 'Thermische, elektrische & Tauchnotfälle']] },
    { id: 'tf8', n: 8, name: 'Spezielle Patientengruppen (Pädiatrie, Geburtshilfe, Psychiatrie)', subs: [
      ['tf8-kind', 'Pädiatrische Notfälle'], ['tf8-gyn', 'Gynäkologie, Schwangerschaft & Geburt'], ['tf8-psych', 'Psychiatrische Notfälle & Delir']] },
    { id: 'tf9', n: 9, name: 'Pharmakologie, Analgesie & invasive Maßnahmen', subs: [
      ['tf9-allg', 'Allgemeine Pharmakologie'], ['tf9-analg', 'Analgesie & Analgosedierung'], ['tf9-saa', 'SAA-Medikamente'], ['tf9-inv', 'Invasive Maßnahmen & Zugänge'], ['tf9-gerin', 'Gerinnung, Antikoagulanzien & Dauermedikation']] },
    { id: 'tf10', n: 10, name: 'Einsatztaktik, Organisation, Kommunikation, Hygiene & Recht', subs: [
      ['tf10-komm', 'Gespräche führen & Menschen begleiten'], ['tf10-recht', 'Kommunikation, CRM & Recht'], ['tf10-haft', 'Schweigepflicht, Haftung & Verkehrsrecht'], ['tf10-rdrecht', 'Rettungsdienst- & Katastrophenschutzrecht'], ['tf10-arbeit', 'Arbeitsrecht & Arbeitsschutz'], ['tf10-qm', 'Qualitätsmanagement, CIRS & Datenschutz'], ['tf10-wirt', 'Wirtschaft, Kosten & Umwelt'], ['tf10-gesund', 'Gesundheitssystem & Rettungsdienst im Vergleich'], ['tf10-beruf', 'Beruf, Zusammenarbeit & lebenslanges Lernen'], ['tf10-hyg', 'Hygiene & Infektionsschutz'], ['tf10-org', 'Einsatzorganisation, MANV & Gefahrenabwehr'], ['tf10-funk', 'Funk, Status & Leitstelle'], ['tf10-psych', 'Belastung, Psychohygiene & Einsatznachsorge'], ['tf10-engl', 'Medizinisches Fachenglisch']] }
  ],
  fragen: []
};

window.ET_LERN.fragen.push(
  // ======================= Themenfeld 1 =======================
  ['tf1-term', 'Was bedeutet „Ätiologie“?', ['Lehre von den Krankheitsursachen', 'Lehre vom Krankheitsverlauf', 'Lehre von den Krankheitszeichen', 'Lehre von den Heilmitteln'], [0], 'Ätiologie = Ursachenlehre. Pathogenese beschreibt die Entstehung, Prognose den voraussichtlichen Verlauf.', 'PW'],
  ['tf1-term', 'Welche Lage- und Richtungsbezeichnungen sind richtig zugeordnet?', ['kranial = kopfwärts', 'distal = rumpffern', 'ventral = rückenwärts', 'lateral = zur Körpermitte hin'], [0, 1], 'ventral = bauchwärts, dorsal = rückenwärts; lateral = seitlich, medial = zur Mitte hin.', 'PW'],
  ['tf1-term', 'Welche gehören zu den klassischen Entzündungszeichen?', ['Rubor (Rötung)', 'Calor (Überwärmung)', 'Functio laesa (gestörte Funktion)', 'Pallor (Blässe)'], [0, 1, 2], 'Kardinalzeichen: Rubor, Calor, Dolor, Tumor (Schwellung), Functio laesa.', 'PW'],
  ['tf1-term', 'Welche Aussagen treffen auf maligne Tumoren zu?', ['infiltrierendes, zerstörendes Wachstum', 'Metastasierung möglich', 'immer scharf begrenzt und abgekapselt', 'grundsätzlich langsames Wachstum'], [0, 1], 'Benigne Tumoren wachsen meist langsam, verdrängend und abgekapselt; maligne infiltrierend und metastasierend.', 'PW'],
  ['tf1-term', 'Was bedeutet „Prognose“?', ['voraussichtlicher Krankheitsverlauf', 'Feststellung der Krankheit', 'Ursache der Krankheit', 'Behandlungsplan'], [0], 'Diagnose = Erkennen der Krankheit, Prognose = Vorhersage des Verlaufs.', 'PW'],

  ['tf1-zell', 'Wie hoch ist das Ruhemembranpotenzial des Arbeitsmyokards ungefähr?', ['ca. −80 bis −90 mV', 'ca. −40 mV', 'ca. +30 mV', 'ca. 0 mV'], [0], 'Aufrechterhalten durch die Na⁺/K⁺-ATPase und den K⁺-Ruhediffusionsstrom.', 'KB'],
  ['tf1-zell', 'Was transportiert die Na⁺/K⁺-ATPase pro Zyklus?', ['3 Na⁺ aus der Zelle, 2 K⁺ in die Zelle', '2 Na⁺ aus der Zelle, 3 K⁺ in die Zelle', '3 K⁺ aus der Zelle, 2 Na⁺ in die Zelle', 'Na⁺ und K⁺ gemeinsam in die Zelle'], [0], 'Unter ATP-Verbrauch. Fällt ATP aus (Ischämie), strömt Na⁺ in die Zelle, K⁺ heraus.', 'KB'],
  ['tf1-zell', 'Wodurch entsteht die Plateauphase (Phase 2) des kardialen Aktionspotenzials?', ['Ca²⁺-Einstrom über L-Typ-Kanäle', 'schnellen Na⁺-Einstrom', 'Cl⁻-Einstrom', 'Ausfall der Na⁺/K⁺-ATPase'], [0], 'Phase 0 = Na⁺-Einstrom, Phase 2 = Ca²⁺-Einstrom gegen K⁺-Ausstrom, Phase 3 = K⁺-Ausstrom.', 'KB'],
  ['tf1-zell', 'Welche Aussagen zu Schrittmacherzellen (Sinusknoten) stimmen?', ['spontane diastolische Depolarisation', 'angetrieben vom „Funny Current“ (I_f)', 'stabiles Ruhepotenzial wie das Arbeitsmyokard', 'Schwellenpotenzial ca. −40 mV'], [0, 1, 3], 'Schrittmacherzellen haben kein echtes Ruhepotenzial.', 'KB'],
  ['tf1-zell', 'Wie viel ATP liefert die anaerobe Glykolyse pro Mol Glucose (im Vergleich zu ca. 32 aerob)?', ['2 Mol ATP', '32 Mol ATP', '12 Mol ATP', 'kein ATP'], [0], 'Im Kreislaufstillstand bricht die aerobe ATP-Synthese zusammen, Laktatazidose folgt.', 'PU'],
  ['tf1-zell', 'Wo wird der größte Teil des ATP in der Zelle gebildet?', ['in den Mitochondrien', 'in den Ribosomen', 'im Golgi-Apparat', 'im Zellkern'], [0], 'Atmungskette in der inneren Mitochondrienmembran. CO und Zyanid hemmen sie (Cytochrom-c-Oxidase).', 'PW'],

  ['tf1-vns', 'Welche Wirkungen hat die Stimulation von β1-Rezeptoren am Herzen?', ['positiv chronotrop (Frequenz ↑)', 'positiv inotrop (Kraft ↑)', 'positiv dromotrop (Überleitung ↑)', 'Bronchodilatation'], [0, 1, 2], 'Bronchodilatation ist eine β2-Wirkung.', 'LG'],
  ['tf1-vns', 'Welche Wirkungen werden über α1-Rezeptoren vermittelt?', ['Vasokonstriktion', 'Mydriasis', 'Bronchodilatation', 'Steigerung der Darmperistaltik'], [0, 1], 'α1: Gefäßverengung, Pupillenerweiterung, Schleimhautabschwellung (z.B. Adrenalin vernebelt).', 'PW'],
  ['tf1-vns', 'Welche Wirkungen hat der Parasympathikus?', ['Bradykardie', 'Miosis', 'Bronchokonstriktion', 'Hemmung des Speichelflusses'], [0, 1, 2], 'Parasympathikus: „rest and digest“, fördert Speichelfluss und Verdauung. Überschuss → cholinerge Krise (SLUDGE).', 'PW'],
  ['tf1-vns', 'Welche Zuordnung von Überträgerstoffen ist richtig?', ['Parasympathikus postganglionär: Acetylcholin', 'Sympathikus postganglionär (meist): Noradrenalin', 'Nebennierenmark: v.a. Adrenalin', 'Parasympathikus postganglionär: Noradrenalin'], [0, 1, 2], 'Ganglionär wird in beiden Systemen Acetylcholin übertragen.', 'PW'],
  ['tf1-vns', 'Welche Aussagen zu Insulin und Glukagon stimmen?', ['Insulin senkt den Blutzucker', 'Insulin wird in den B-Zellen des Pankreas gebildet', 'Glukagon fördert den Glykogenabbau in der Leber', 'Insulin stammt aus den A-Zellen'], [0, 1, 2], 'Glukagon (A-Zellen) hebt den Blutzucker – daher Glucagon i.m. bei Hypoglykämie ohne Zugang.', 'PW'],

  ['tf1-anat', 'Wie viele Wirbel haben die Wirbelsäulenabschnitte?', ['7 Halswirbel', '12 Brustwirbel', '5 Lendenwirbel', '7 Lendenwirbel'], [0, 1, 2], 'Dazu Kreuzbein (5 verschmolzen) und Steißbein.', 'PW'],
  ['tf1-anat', 'Die Kompression welches Hirnnervs führt zur einseitig weiten, lichtstarren Pupille?', ['N. oculomotorius (III)', 'N. opticus (II)', 'N. facialis (VII)', 'N. vagus (X)'], [0], 'Zeichen der (transtentoriellen) Einklemmung, meist auf der Seite der Raumforderung.', 'KB'],
  ['tf1-anat', 'Aus welchen Rückenmarkssegmenten entspringt der N. phrenicus (Zwerchfell)?', ['C3–C5', 'Th1–Th5', 'L1–L3', 'C7–Th1'], [0], '„C3, 4, 5 keeps the diaphragm alive.“ Hohe Querschnittsläsionen gefährden die Atmung; Kehr-Zeichen über den N. phrenicus.', 'KB'],
  ['tf1-anat', 'Auf welcher Höhe endet das Rückenmark beim Erwachsenen etwa?', ['L1/L2', 'S1', 'Th6', 'C7'], [0], 'Darunter verlaufen die Nervenwurzeln (Cauda equina).', 'PW'],
  ['tf1-anat', 'Ab welcher Läsionshöhe tritt typischerweise ein neurogener Schock auf?', ['oberhalb Th6', 'unterhalb L2', 'nur bei Sakralverletzung', 'nur bei Schädelbasisfraktur'], [0], 'Ausfall des Sympathikus: Hypotonie, Bradykardie, warme Haut.', 'KB'],

  ['tf1-herz', 'Welche Reihenfolge der Erregungsleitung ist richtig?', ['Sinusknoten → AV-Knoten → His-Bündel → Tawara-Schenkel → Purkinje-Fasern', 'AV-Knoten → Sinusknoten → His-Bündel → Purkinje-Fasern → Tawara-Schenkel', 'Sinusknoten → His-Bündel → AV-Knoten → Tawara-Schenkel → Purkinje-Fasern', 'Purkinje-Fasern → Tawara-Schenkel → His-Bündel → AV-Knoten → Sinusknoten'], [0], 'Der AV-Knoten verzögert die Überleitung physiologisch.', 'EKG'],
  ['tf1-herz', 'Welche Eigenfrequenzen der Erregungsbildungszentren sind richtig?', ['Sinusknoten 60–100/min', 'AV-Knoten 40–60/min', 'Kammerersatzrhythmus 20–40/min', 'Purkinje-Fasern 100–120/min'], [0, 1, 2], 'Je tiefer das Ersatzzentrum, desto langsamer und breiter (Kammerersatzrhythmus).', 'PW'],
  ['tf1-herz', 'Wie berechnet sich das Herzzeitvolumen (HZV)?', ['Schlagvolumen × Herzfrequenz', 'Blutdruck × Herzfrequenz', 'Schlagvolumen ÷ Herzfrequenz', 'MAP − Hirndruck'], [0], 'Bei Kindern ist das Schlagvolumen weitgehend starr: Das HZV hängt fast nur von der Frequenz ab.', 'KB'],
  ['tf1-herz', 'Welche Aussagen zur Koronardurchblutung stimmen?', ['Sie erfolgt überwiegend in der Diastole', 'Tachykardien verschlechtern sie (kürzere Diastole)', 'Die RCA versorgt meist die Hinterwand', 'Sie erfolgt überwiegend in der Systole'], [0, 1, 2], 'Ca. 80 % der Koronarperfusion diastolisch. RIVA (LAD) versorgt die Vorderwand.', 'KB'],
  ['tf1-herz', 'Welche Aussagen zur Hämostase treffen zu?', ['ASS hemmt die COX-1 der Thrombozyten irreversibel', 'Heparin wirkt über Antithrombin', 'Tranexamsäure hemmt die Fibrinolyse', 'Heparin löst bestehende Thromben auf'], [0, 1, 2], 'Heparin verhindert das Wachstum, löst aber keine Thromben (das kann nur eine Lyse).', 'KB'],
  ['tf1-herz', 'Wie groß ist das Blutvolumen eines Erwachsenen ungefähr?', ['ca. 70 ml/kgKG (ca. 5 l)', 'ca. 20 ml/kgKG', 'ca. 150 ml/kgKG', 'ca. 1,5 l unabhängig vom Gewicht'], [0], 'Bei Kindern ca. 80 ml/kg, beim Neugeborenen ca. 85–90 ml/kg.', 'PW'],

  ['tf1-atm', 'Welche Aussagen zur Atemmechanik sind richtig?', ['Bei der Inspiration kontrahiert und senkt sich das Zwerchfell', 'Der intrapulmonale Druck sinkt bei Inspiration unter den Umgebungsdruck', 'Die Exspiration in Ruhe erfolgt passiv', 'Die Inspiration in Ruhe erfolgt passiv'], [0, 1, 2], 'Der Pleuraspalt ist subatmosphärisch (Inspiration ca. −8, Exspiration ca. −5 cmH₂O).', 'KB'],
  ['tf1-atm', 'Welche Aussagen zum Surfactant stimmen?', ['senkt die Oberflächenspannung der Alveolen', 'verhindert den Alveolenkollaps', 'wird von Typ-II-Pneumozyten gebildet', 'erhöht die Oberflächenspannung'], [0, 1, 2], 'Fehlt Surfactant (Frühgeborene, Inhalationstrauma), kollabieren Alveolen.', 'LG'],
  ['tf1-atm', 'Wie groß ist das Atemzugvolumen eines Erwachsenen in Ruhe ungefähr?', ['ca. 500 ml (6–8 ml/kgKG)', 'ca. 150 ml', 'ca. 1.500 ml', 'ca. 3.000 ml'], [0], 'Davon ca. 150 ml anatomischer Totraum.', 'PW'],
  ['tf1-atm', 'Nach Hagen-Poiseuille: Wie verändert sich der Strömungswiderstand, wenn sich der Radius halbiert?', ['er steigt um das 16-Fache', 'er verdoppelt sich', 'er vervierfacht sich', 'er bleibt gleich'], [0], 'R ~ 1/r⁴. Deshalb ist schon 1 mm Schleimhautschwellung beim Kleinkind kritisch.', 'KB'],
  ['tf1-atm', 'Was beschreibt die Compliance?', ['Volumenänderung pro Druckänderung (Dehnbarkeit)', 'Atemfrequenz pro Minute', 'Sauerstoffgehalt des Blutes', 'Widerstand der Atemwege'], [0], 'Niedrige Compliance = steife Lunge (z.B. Lungenödem, Fibrose).', 'LG'],
  ['tf1-atm', 'Warum führt unkritische hochdosierte O₂-Gabe bei AECOPD zur CO₂-Narkose?', ['Aufhebung des hypoxischen Atemantriebs', 'Aufhebung der hypoxischen Vasokonstriktion (Euler-Liljestrand)', 'Haldane-Effekt: CO₂ wird aus dem Hämoglobin verdrängt', 'Sauerstoff blockiert die Chemorezeptoren dauerhaft'], [0, 1, 2], 'Ziel-SpO₂ bei COPD: 88–92 %.', 'KB'],

  // ======================= Themenfeld 2 =======================
  ['tf2-abcde', 'Wofür steht das <c> im <c>ABCDE-Schema?', ['Critical bleeding: kritische Blutung zuerst stoppen', 'Circulation', 'C-Spine (HWS)', 'Consciousness'], [0], 'Spritzende / massive Blutung vor dem Atemweg: Kompression, Tourniquet, Packing, Beckenschlinge.', 'PU'],
  ['tf2-abcde', 'Was gehört zur B-Untersuchung?', ['Atemfrequenz', 'SpO₂', 'Thorax inspizieren und auskultieren', 'Pupillenkontrolle'], [0, 1, 2], 'Pupillen gehören zu D.', 'PU'],
  ['tf2-abcde', 'Wann wird nach ABCDE erneut beurteilt?', ['bei jeder Zustandsänderung und nach Maßnahmen', 'nur einmal an der Einsatzstelle', 'erst in der Klinik', 'nur bei Traumapatienten'], [0], '„Treat first what kills first“, danach Reassessment.', 'PU'],
  ['tf2-abcde', 'Welche Befunde sind Red Flags im Primary Survey?', ['AF < 8 oder > 30/min', 'fehlender Radialispuls', 'GCS < 9', 'Rekapillarisierungszeit 1 s'], [0, 1, 2], 'Rekap < 2 s ist normal.', 'PU'],
  ['tf2-abcde', 'Was gehört zur Beurteilung der Einsatzstelle?', ['Eigenschutz und Gefahren', 'Anzahl der Betroffenen', 'Nachforderung weiterer Kräfte', 'Medikamentengabe'], [0, 1, 2], 'Szene – Sicherheit – Situation, vor dem Patientenkontakt.', 'PW'],

  ['tf2-unters', 'Wofür steht IPPAF?', ['Inspektion, Palpation, Perkussion, Auskultation, Funktionsprüfung', 'Intubation, Punktion, Pacing, Analgesie, Fixierung', 'Inspektion, Puls, Pupillen, Atmung, Fieber', 'Immobilisation, Polsterung, Pulskontrolle, Analgesie, Funktion'], [0], 'Klinische Untersuchungstechnik.', 'LG'],
  ['tf2-unters', 'Wie lang ist die normale Rekapillarisierungszeit?', ['unter 2 Sekunden', 'unter 5 Sekunden', 'unter 10 Sekunden', 'über 3 Sekunden'], [0], 'Über 2 s: Zeichen der Zentralisation / des Schocks.', 'PU'],
  ['tf2-unters', 'Wobei findet sich ein hypersonorer Klopfschall?', ['Pneumothorax', 'Lungenemphysem', 'Hämatothorax', 'Pleuraerguss'], [0, 1], 'Flüssigkeit (Blut, Erguss) klingt gedämpft.', 'KB'],
  ['tf2-unters', 'Welche Aussagen zur Pulsoxymetrie stimmen?', ['Bei CO-Vergiftung zeigt sie falsch hohe Werte', 'Zentralisation / kalte Finger verfälschen die Messung', 'Bewegungsartefakte stören', 'Sie misst den CO₂-Gehalt'], [0, 1, 2], 'Standardgeräte unterscheiden O₂-Hb nicht von CO-Hb.', 'KB'],
  ['tf2-unters', 'Welcher etCO₂-Bereich gilt als Normokapnie?', ['35–45 mmHg', '10–20 mmHg', '50–60 mmHg', '20–30 mmHg'], [0], 'Bei SHT / Post-ROSC wird Normokapnie angestrebt.', 'PU'],

  ['tf2-anam', 'Wofür steht „E“ in SAMPLER?', ['Ereignis (was ist passiert?)', 'Erbrechen', 'EKG', 'Einweisung'], [0], 'S Symptome, A Allergien, M Medikamente, P Patientengeschichte, L letzte Mahlzeit, E Ereignis, R Risikofaktoren.', 'PU'],
  ['tf2-anam', 'Was wird bei OPQRST erfragt?', ['Q: Qualität / Charakter des Schmerzes', 'R: Region / Ausstrahlung', 'S: Stärke (z.B. NRS)', 'T: Temperatur'], [0, 1, 2], 'T = Time (zeitlicher Verlauf). O = Onset, P = Provokation / Linderung.', 'PU'],
  ['tf2-anam', 'Welche Angaben gehören in eine Traumaübergabe nach ATMIST?', ['Alter', 'Unfallmechanismus', 'Verletzungen', 'Blutgruppe'], [0, 1, 2], 'A Age, T Time, M Mechanism, I Injuries, S Signs, T Treatment.', 'KB'],
  ['tf2-anam', 'Wofür steht „S“ in SBAR / ISBAR?', ['Situation', 'Symptome', 'Schmerz', 'Sauerstoff'], [0], 'I Identifikation, S Situation, B Background, A Assessment, R Recommendation.', 'KB'],
  ['tf2-anam', 'Wofür steht das „I“ in der Übergabe nach SINNHAFT?', ['Identifikation des Patienten', 'Intubation', 'Infusion', 'Indikation'], [0], 'SINNHAFT: Start, Identifikation, Notfallereignis, Notfallpriorität, Handlung, Anamnese, Fazit, Teamfragen.', 'LG'],

  ['tf2-scores', 'Welche Aussagen zur Glasgow Coma Scale stimmen?', ['Minimal 3, maximal 15 Punkte', 'GCS ≤ 8: schwere Bewusstseinsstörung (Atemwegsgefährdung)', 'Bewertet werden Augen, verbale und motorische Reaktion', 'Höchstpunktzahl motorisch: 5'], [0, 1, 2], 'Motorik max. 6, verbal max. 5, Augen max. 4.', 'SC'],
  ['tf2-scores', 'Welche Kriterien gehören zum qSOFA (SAA/BPR 2025)?', ['Atemfrequenz ≥ 22/min', 'RRsys ≤ 100 mmHg', 'GCS < 15', 'Temperatur > 38 °C'], [0, 1, 2], 'Schon GCS 14 gibt einen Punkt. Ab 2 Punkten positiv; < 2 schließt Sepsis nicht aus.', 'KB'],
  ['tf2-scores', 'Welche Aussagen zum NEWS2 stimmen?', ['Ab 5 Punkten (bei Infektverdacht) Trigger für den BPR Sepsis', '3 Punkte in einem Einzelparameter sind eine Red Flag', 'Die Temperatur fließt nicht ein', 'Er ist nur für Kinder zugelassen'], [0, 1], 'NEWS2: AF, SpO₂, O₂-Bedarf, Temperatur, RRsys, HF, ACVPU.', 'KB'],
  ['tf2-scores', 'Welche Kriterien gehören zu NEXUS (Verzicht auf HWS-Immobilisation nur, wenn alle erfüllt)?', ['kein Druckschmerz über der HWS-Mittellinie', 'keine Intoxikation', 'normale Vigilanz (GCS 15)', 'Alter unter 65 Jahren'], [0, 1, 2], 'Dazu: kein fokal-neurologisches Defizit, keine ablenkende Verletzung. Das Alter ist ein Kriterium der Canadian C-Spine Rule.', 'SC'],
  ['tf2-scores', 'Wann darf der NotSan bei V.a. Lungenembolie Heparin geben?', ['Wells-Score ≥ 5 UND sPESI ≥ 1', 'Wells-Score ≥ 5 allein', 'sPESI ≥ 1 allein', 'bei jedem Thoraxschmerz'], [0], 'Kombinationspflicht nach BPR LAE.', 'SAA'],
  ['tf2-scores', 'Welche Herzfrequenz-Grenze gilt im sPESI?', ['HF ≥ 110/min', 'HF > 100/min', 'HF ≥ 120/min', 'HF ≥ 90/min'], [0], 'Examensfalle: Der Wells-Score verlangt HF > 100, der sPESI HF ≥ 110.', 'KB'],
  ['tf2-scores', 'Wofür stehen B und E bei BE-FAST?', ['Balance (Gleichgewicht)', 'Eyes (Sehstörung)', 'Breathing', 'Ears (Hörstörung)'], [0, 1], 'Danach Face, Arms, Speech, Time.', 'SC'],
  ['tf2-scores', 'Zu welchen Zeitpunkten wird der APGAR-Score erhoben?', ['1, 5 und 10 Minuten nach der Geburt', 'nur direkt nach der Geburt', '5, 10 und 30 Minuten', 'stündlich'], [0], 'Atmung, Puls, Grundtonus, Aussehen, Reflexe – je 0–2 Punkte.', 'SC'],

  ['tf2-ls', 'Welche Ursachen nichttraumatischen Brustschmerzes sind akut lebensbedrohlich?', ['akutes Koronarsyndrom', 'Lungenarterienembolie', 'akutes Aortensyndrom', 'Interkostalneuralgie'], [0, 1, 2], 'Dazu Spannungspneumothorax. Immer 12-Kanal-EKG und RR beidseits.', 'SAA'],
  ['tf2-ls', 'Welche Synkopenursachen sind besonders gefährlich?', ['Herzrhythmusstörungen', 'Lungenarterienembolie', 'Aortenstenose / Aortendissektion', 'vasovagale Synkope beim Blutabnehmen'], [0, 1, 2], 'Kardiale Synkopen nicht verharmlosen: 12-Kanal-EKG, Monitoring.', 'KB'],
  ['tf2-ls', 'Ein inspiratorischer Stridor deutet auf …', ['eine extrathorakale (laryngeale) Verengung', 'eine intrathorakale Trachealobstruktion', 'einen Bronchospasmus der kleinen Atemwege', 'ein Lungenödem'], [0], 'z.B. Krupp, Fremdkörper, Larynxödem. Exspiratorischer Stridor / Giemen: intrathorakal.', 'KB'],
  ['tf2-ls', 'Was ist beim zentralen neurologischen Defizit immer zu messen?', ['Blutzucker', 'Temperatur', 'Kapnografie', 'Laktat'], [0], 'Die Hypoglykämie imitiert Schlaganfall, Krampf und Bewusstseinsstörung.', 'SAA'],
  ['tf2-ls', 'Wie ist Schock definiert?', ['akutes Missverhältnis zwischen Sauerstoffangebot und -bedarf der Gewebe', 'RRsys unter 100 mmHg', 'HF über 100/min', 'Bewusstlosigkeit'], [0], 'Hypotonie ist ein spätes Zeichen, besonders bei Kindern.', 'KB'],

  // ======================= Themenfeld 3 =======================
  ['tf3-a', 'Erwachsener verschluckt sich, hustet nicht mehr effektiv, ist aber wach. Was tust du?', ['5 Schläge zwischen die Schulterblätter', 'danach bis zu 5 Oberbauchkompressionen', 'sofort Herzdruckmassage', 'blind mit dem Finger auswischen'], [0, 1], 'Wechseln, solange der Patient wach ist. Bewusstlos → CPR beginnen.', 'SAA'],
  ['tf3-a', 'Fremdkörperverlegung beim Säugling (< 1 Jahr): Was ist richtig?', ['5 Rückenschläge in Kopftieflage', '5 Thoraxkompressionen', 'Oberbauchkompressionen (Heimlich)', 'Säugling an den Beinen schütteln'], [0, 1], 'Heimlich-Manöver beim Säugling verboten (Leber- / Milzruptur).', 'KB'],
  ['tf3-a', 'Patient mit Fremdkörper wird bewusstlos. Was ist richtig?', ['sofort CPR beginnen', 'vor Beatmung Laryngoskopie und Magillzange', 'weiter Rückenschläge im Liegen', 'abwarten, bis der Notarzt kommt'], [0, 1], 'Thoraxkompressionen können den Fremdkörper lösen.', 'KB'],
  ['tf3-a', 'Atemnot bei verlegtem Tracheostoma: Was ist richtig?', ['Aufsätze und Innenkanüle entfernen', 'endobronchial absaugen', 'nach Laryngektomie gibt es keinen Atemweg über Mund / Nase', 'bei Laryngektomie über Mund und Nase beatmen'], [0, 1, 2], 'Ggf. Kanüle entfernen, Beatmung über das Stoma (z.B. Säuglingsmaske).', 'SAA'],
  ['tf3-a', 'Welche Aussagen zum Bolusgeschehen stimmen?', ['typisch plötzliches Würgen beim Essen', 'Unfähigkeit zu sprechen oder zu husten', 'Transportpflicht auch nach erfolgreicher Entlastung', 'effektiver Husten muss sofort mit Heimlich unterbrochen werden'], [0, 1, 2], 'Solange der Patient effektiv hustet: zum Husten ermutigen.', 'KB'],

  ['tf3-tech', 'Wie wird ein Guedel-Tubus richtig ausgemessen?', ['Mundwinkel bis Kieferwinkel / Ohrläppchen', 'Nasenspitze bis Kinn', 'Schneidezähne bis Kehlkopf', 'Ohr bis Schlüsselbein'], [0], 'Wendl-Tubus: Nasenspitze bis Ohrläppchen. Guedel nur bei fehlenden Schutzreflexen.', 'PW'],
  ['tf3-tech', 'Womit wird die Lage eines Tubus / extraglottischen Atemwegs sicher kontrolliert?', ['quantitative Kapnografie (Kurve)', 'Auskultation beidseits und über dem Magen', 'Beobachtung der Thoraxexkursion', 'Pulsoxymetrie als sofortiger Beweis'], [0, 1, 2], 'Ohne Kapnografie keine sichere Lagekontrolle. Die SpO₂ fällt erst verzögert ab.', 'PU'],
  ['tf3-tech', 'Welche gehören zu den extraglottischen Atemwegshilfen?', ['Larynxtubus (LTS-D)', 'Larynxmaske 2. Generation', 'i-gel', 'Guedel-Tubus'], [0, 1, 2], 'Guedel / Wendl halten nur den Rachen frei.', 'LG'],
  ['tf3-tech', 'Welche Aussagen zur Notfallkoniotomie stimmen?', ['Zugang durch das Lig. conicum zwischen Schild- und Ringknorpel', 'Ultima Ratio bei „cannot intubate, cannot oxygenate“', 'Standardzugang bei jedem Atemwegsproblem', 'Punktion unterhalb des Ringknorpels'], [0, 1], 'Nur wenn Oxygenierung anders nicht möglich ist.', 'LG'],
  ['tf3-tech', 'Welche Aussagen zur Beutel-Masken-Beatmung beim Erwachsenen stimmen?', ['C-Griff (bzw. Doppel-C-Griff zu zweit)', 'Atemzugvolumen ca. 6–8 ml/kgKG', 'ca. 10 Beatmungen pro Minute', 'Beatmungsfrequenz 30/min'], [0, 1, 2], 'Zu hohe Volumina / Drücke blähen den Magen (Aspiration).', 'PW'],

  ['tf3-beat', 'Was sind Kontraindikationen für CPAP / NIV?', ['fehlende Schutzreflexe / Bewusstlosigkeit', 'Pneumothorax', 'Erbrechen / Aspirationsgefahr', 'kardiales Lungenödem'], [0, 1, 2], 'Das kardiale Lungenödem ist eine Hauptindikation.', 'KB'],
  ['tf3-beat', 'Mit welchem PEEP wird CPAP beim Lungenödem typischerweise begonnen?', ['5 (bis 10) mbar', '20 mbar', '0 mbar', '30 mbar'], [0], 'Der PEEP öffnet Alveolen und senkt die Vorlast.', 'KB'],
  ['tf3-beat', 'Beatmeter Asthmapatient: RR fällt plötzlich auf 50/20 mmHg. Was steckt dahinter, was hilft?', ['dynamische Überblähung mit Auto-PEEP', 'Beatmungsschlauch kurz diskonnektieren, Thorax manuell entlasten', 'danach niedrige Frequenz (6–8/min) und lange Exspiration (I:E 1:3–1:4)', 'Frequenz erhöhen'], [0, 1, 2], 'Air Trapping komprimiert die Hohlvenen. Spannungspneu ausschließen.', 'KB'],
  ['tf3-beat', 'Welches Atemzugvolumen gilt bei maschineller Beatmung als lungenprotektiv?', ['6–8 ml/kg ideales Körpergewicht', '15 ml/kg', '3 ml/kg', '1.000 ml unabhängig vom Gewicht'], [0], 'FiO₂ nach SpO₂ titrieren, etCO₂ im Blick behalten.', 'PW'],

  ['tf3-krank', 'Welche Medikamente gibt der NotSan bei Bronchialobstruktion (Erwachsener) nach SAA?', ['Salbutamol 2,5 mg vernebelt', 'Ipratropiumbromid 0,5 mg vernebelt', 'Prednisolon 80 mg i.v.', 'Furosemid 20 mg i.v.'], [0, 1, 2], 'Ipratropium erst ab 6 Jahren, Salbutamol ab 4 Jahren. Prednisolon bei Anaphylaxie: 250 mg.', 'SAA'],
  ['tf3-krank', 'Welche Ziel-SpO₂ gilt bei COPD?', ['88–92 %', '94–98 %', '100 %', '80–85 %'], [0], 'Ohne Hyperkapnierisiko (z.B. Asthma) 92–96 % (SAA Sauerstoff), beim Schlaganfall 94–98 % (BPR Schlaganfall).', 'SAA'],
  ['tf3-krank', 'Was bedeutet „Silent Chest“ beim Asthmaanfall?', ['drohender Atemstillstand durch Erschöpfung', 'Besserung des Anfalls', 'Hinweis auf Lungenödem', 'normaler Befund unter Salbutamol'], [0], 'Kaum noch Luftbewegung: höchste Gefahr.', 'KB'],
  ['tf3-krank', 'Typische Zeichen des kardialen Lungenödems?', ['feuchte Rasselgeräusche beidseits', 'schaumiges Sputum', 'Orthopnoe', 'einseitig fehlendes Atemgeräusch'], [0, 1, 2], 'Einseitig fehlendes AG: Pneumothorax.', 'KB'],
  ['tf3-krank', 'Welche Aussagen unterscheiden Asthma von COPD?', ['Asthma: anfallsartig, reversibel', 'COPD: chronisch, nicht voll reversibel, meist Raucher', 'COPD: O₂ vorsichtig titrieren', 'Asthma tritt nur bei über 60-Jährigen auf'], [0, 1, 2], 'Akuttherapie ähnlich (Salbutamol, Ipratropium, Prednisolon), Unterschiede beim Sauerstoff.', 'KB'],

  // ======================= Themenfeld 4 =======================
  ['tf4-ekg', 'Ab welcher PQ-Zeit liegt ein AV-Block 1. Grades vor?', ['über 200 ms', 'über 120 ms', 'über 300 ms', 'unter 120 ms'], [0], 'Meist Leitungsverzögerung im AV-Knoten.', 'EKG'],
  ['tf4-ekg', 'Was kennzeichnet den AV-Block 2. Grades Typ Wenckebach?', ['zunehmende PQ-Verlängerung bis zum Ausfall eines QRS', 'konstante PQ-Zeit mit plötzlichen Ausfällen', 'keine Beziehung zwischen P und QRS', 'fehlende P-Wellen'], [0], 'Konstante PQ mit Ausfällen = Mobitz II (gefährlicher). Keine Beziehung = AV-Block III°.', 'EKG'],
  ['tf4-ekg', 'Wie wird der Sokolow-Lyon-Index für linksventrikuläre Hypertrophie berechnet?', ['S in V1 + größtes R in V5 / V6, positiv über 3,5 mV', 'R in I + S in III, positiv über 2,5 mV', 'R in V1 + S in V5, positiv über 1,05 mV', 'QRS-Breite über 120 ms'], [0], 'Nicht sehr sensitiv.', 'EKG'],
  ['tf4-ekg', 'Welche EKG-Zeichen passen zur Hyperkaliämie?', ['hohe, spitze T-Wellen', 'QRS-Verbreiterung', 'U-Wellen', 'flache T-Wellen'], [0, 1], 'U-Wellen und flache T sprechen für eine Hypokaliämie.', 'EKG'],
  ['tf4-ekg', 'Welche EKG-Zeichen passen zur Hypokaliämie?', ['flache T-Wellen', 'deutliche U-Wellen', 'T-U-Verschmelzung', 'hohe, spitze T-Wellen'], [0, 1, 2], 'Ursachen z.B. Erbrechen, Durchfall, Diuretika.', 'EKG'],
  ['tf4-ekg', 'Woran erkennst du ein WPW-Syndrom im Sinusrhythmus?', ['Deltawelle', 'verkürzte PQ-Zeit', 'verbreiterter QRS-Komplex', 'verlängerte PQ-Zeit'], [0, 1, 2], 'Akzessorische Bahn (Kent-Bündel) umgeht den AV-Knoten.', 'EKG'],
  ['tf4-ekg', 'Welche EKG-Zeichen sprechen für eine Rechtsherzbelastung (z.B. LAE)?', ['SI/QIII-Typ', '(in)kompletter Rechtsschenkelblock', 'T-Negativierungen in V1–V3', 'isolierte ST-Hebungen in I und aVL'], [0, 1, 2], 'Wenig spezifisch: Fehlen schließt eine LAE nicht aus.', 'EKG'],
  ['tf4-ekg', 'Breitkomplextachykardie (QRS > 120 ms, regelmäßig, 175/min). Wovon gehst du aus?', ['von einer ventrikulären Tachykardie, bis das Gegenteil bewiesen ist', 'von einer Sinustachykardie', 'von harmlosen Artefakten', 'von Vorhofflimmern'], [0], 'Gefahren: hämodynamische Instabilität, Übergang in Kammerflimmern.', 'EKG'],
  ['tf4-ekg', 'Wie bestimmst du grob den Lagetyp?', ['größtes R in I → Linkslagetyp', 'größtes R in II → Indifferenzlagetyp', 'größtes R in III → Rechtslagetyp', 'aVR positiv → Linkslagetyp'], [0, 1, 2], 'aVR positiv spricht für einen überdrehten Rechtstyp. QRS in II negativ: überdrehter Linkstyp.', 'EKG'],
  ['tf4-ekg', 'Was ist ein ventrikulärer Bigeminus?', ['auf jeden Normalschlag folgt eine ventrikuläre Extrasystole', 'zwei Extrasystolen hintereinander', 'mehr als drei Extrasystolen hintereinander', 'zwei Normalschläge, dann Pause'], [0], 'Couplet = 2 VES, Triplet = 3, Salve > 3.', 'EKG'],
  ['tf4-ekg', 'Welche ST-Hebungs-Kriterien gelten für einen STEMI (ESC, SAA/BPR 2025)?', ['≥ 0,1 mV in 2 zusammenhängenden Extremitätenableitungen', 'in V2–V3 alters- und geschlechtsabhängig ≥ 0,15–0,25 mV', 'neuer Linksschenkelblock mit Ischämiesymptomatik', 'ST-Senkung in einer einzigen Ableitung'], [0, 1, 2], 'Spiegelbildliche Senkungen stützen die Diagnose.', 'KB'],
  ['tf4-ekg', 'Welches EKG-Bild passt zu einem großen Perikarderguss?', ['Niedervoltage', 'Deltawelle', 'U-Wellen', 'überhöhte R-Zacken'], [0], 'Extremitätenableitungen ≤ 0,5 mV, Brustwand ≤ 0,7 mV. Ggf. elektrischer Alternans.', 'EKG'],
  ['tf4-ekg', 'Was ist beim Long-QT-Syndrom gefährlich?', ['Torsade-de-pointes-Tachykardie', 'AV-Block I°', 'Sinusarrhythmie', 'Linkslagetyp'], [0], 'Kann in Kammerflimmern übergehen (Synkope, plötzlicher Herztod).', 'EKG'],
  ['tf4-ekg', 'Welche Aussagen zu Vorhofflimmern / -flattern stimmen?', ['Vorhofflimmern: absolute Arrhythmie ohne P-Wellen', 'Vorhofflattern: Sägezahnwellen in II, III, aVF', 'Vorhofflattern 2:1 führt oft zu HF um 150/min', 'Vorhofflimmern: regelmäßige RR-Abstände'], [0, 1, 2], 'Emboliegefahr bei beiden (Schlaganfall, Arterienverschluss).', 'EKG'],

  ['tf4-rhythm', 'Welche Instabilitätszeichen gelten bei Brady- und Tachykardie (BPR)?', ['Schock', 'Synkope', 'Myokardischämie', 'Herzfrequenz über 100/min allein'], [0, 1, 2], 'Viertes Kriterium: schwere Herzinsuffizienz (Lungenödem).', 'SAA'],
  ['tf4-rhythm', 'Welche Aussagen zu Atropin bei Bradykardie stimmen?', ['0,5 mg i.v., Repetition bis max. 3 mg', 'unwirksam bei AV-Block III° mit breitem QRS', 'unwirksam bei Mobitz II', 'Dosen unter 0,5 mg sind besonders sicher'], [0, 1, 2], 'Unter 0,5 mg drohen paradoxe Bradykardien. Alternative: Adrenalin, Pacing.', 'KB'],
  ['tf4-rhythm', 'Was ist bei der Kardioversion einer instabilen Tachykardie entscheidend?', ['SYNC-Modus aktivieren', 'Analgosedierung, wenn der Patient wach ist', 'unsynchronisiert schocken', 'nur bei Kammerflimmern einsetzen'], [0, 1], 'Ohne Synchronisation droht ein Schock in die T-Welle (R-auf-T → Kammerflimmern).', 'KB'],
  ['tf4-rhythm', 'Welche Aussagen zum transkutanen Pacing stimmen?', ['Elektroden anterior-posterior', 'Stromstärke steigern, bis elektrisches UND mechanisches Capture vorliegt', 'mechanisches Capture am Femoralispuls prüfen', 'nur der Monitor zeigt das Capture zuverlässig'], [0, 1, 2], 'Analgosedierung vorbereiten. Muskelzuckungen täuschen einen Radialispuls vor.', 'KB'],
  ['tf4-rhythm', 'Wann ist ein Vagusmanöver (modifiziertes Valsalva) sinnvoll?', ['stabile, regelmäßige Schmalkomplextachykardie', 'instabile Breitkomplextachykardie', 'Kammerflimmern', 'Sinusbradykardie'], [0], 'Bei Instabilität: Kardioversion.', 'SAA'],

  ['tf4-acs', 'Bis wann soll beim Brustschmerz ein 12-Kanal-EKG vorliegen?', ['innerhalb von 10 Minuten nach Erstkontakt', 'innerhalb von 30 Minuten', 'erst in der Klinik', 'nach Gabe von ASS'], [0], 'Telemetrisch übertragen, PCI-Klinik voranmelden (Contact-to-Balloon < 90 min).', 'SAA'],
  ['tf4-acs', 'Wann bekommt ein ACS-Patient Sauerstoff (BPR ACS)?', ['bei SpO₂ < 90 %', 'immer 15 l/min', 'nie', 'bei SpO₂ < 98 %'], [0], 'Ziel dann 94–96 % (BPR ACS – gilt für das Krankheitsbild vor dem allgemeinen Ziel der SAA Sauerstoff 92–96 %; mit Hyperkapnierisiko wie COPD 88–92 %). Hyperoxie schadet dem Myokard.', 'SAA/BPR 2025 – BPR ACS'],
  ['tf4-acs', 'Was sind Kontraindikationen für Glyceroltrinitrat?', ['RRsys < 100 mmHg', 'Einnahme von PDE-5-Hemmern', 'inferiorer Infarkt mit Rechtsherzbeteiligung', 'Herzfrequenz 80/min'], [0, 1, 2], 'Vorher sicheren i.v.-Zugang legen. Bei RRsys ≤ 120 nur nach Nutzen-Risiko-Abwägung.', 'SAA'],
  ['tf4-acs', 'Welche Befunde sprechen für ein akutes Aortensyndrom?', ['reißender, wandernder Schmerz zwischen den Schulterblättern', 'RR-Differenz > 20 mmHg zwischen den Armen', 'Pulsdefizit', 'Besserung nach Nitro'], [0, 1, 2], 'Keine Antikoagulation (ASS / Heparin). Load and Go ins Aortenzentrum.', 'KB'],
  ['tf4-acs', 'Wie stark darf der Blutdruck beim hypertensiven Notfall in der ersten Stunde gesenkt werden?', ['im Regelfall höchstens um 20 % des Ausgangswertes', 'auf Normalwerte 120/80', 'um 50 %', 'gar nicht'], [0], 'BPR Hypertensiver Notfall (SAA/BPR 2025): max. 20 % (manche Lehrbücher nennen 20–25 % – nachrangig). Urapidil 5 mg titriert, max. 25 mg. Zu schnelle Senkung → zerebrale Minderperfusion.', 'PU'],
  ['tf4-acs', 'Welche gehören zu den 6 P nach Pratt (arterieller Verschluss)?', ['Pain', 'Pallor', 'Pulselessness', 'Pressure'], [0, 1, 2], 'Außerdem Paresthesia, Paralysis, Prostration. Extremität tief lagern, nicht wärmen, nicht kühlen.', 'KB'],

  ['tf4-schock', 'Ab welchem Schockindex (HF / RRsys) liegt ein manifester Schock vor?', ['ab ca. 1,0', 'ab 0,5', 'ab 0,7', 'ab 2,5'], [0], 'Normal 0,5–0,7. Betablocker können eine Tachykardie maskieren.', 'KB'],
  ['tf4-schock', 'Welche Befunde passen zum neurogenen Schock?', ['Hypotonie', 'relative Bradykardie', 'warme, rosige Haut', 'kaltschweißige, marmorierte Haut'], [0, 1, 2], 'Ausfall des Sympathikus (Läsion oberhalb Th6).', 'KB'],
  ['tf4-schock', 'Welche Maßnahmen gehören zum BPR Sepsis?', ['qSOFA und NEWS2 erheben', 'Dehydratation als Ursache abwägen', 'VEL mit Ziel MAP ≥ 65 mmHg', 'Antibiotika durch den NotSan'], [0, 1, 2], 'Frühe Voranmeldung: Jede Stunde bis zur Antibiose verschlechtert das Überleben.', 'KB'],
  ['tf4-schock', 'Wie viel VEL ist beim kardiogenen Schock vertretbar?', ['nur 125–250 ml als Testbolus', '2.000 ml im Schuss', 'mindestens 1.000 ml', 'keinerlei Volumen'], [0], 'Lungenstauung! Inotropika / Vasopressoren durch den Notarzt.', 'KB'],
  ['tf4-schock', 'Hämorrhagischer Schock Klasse III (ATLS): Was trifft zu?', ['Blutverlust 30–40 %', 'HF über 120/min', 'Blutdruck erniedrigt', 'Blutdruck normal, HF unter 100'], [0, 1, 2], 'Klasse I < 15 %, II 15–30 %, IV > 40 %.', 'KB'],

  // ======================= Themenfeld 5 =======================
  ['tf5-als', 'Kammerflimmern: Wann gibst du Adrenalin und Amiodaron?', ['Adrenalin 1 mg nach dem 3. Schock', 'Amiodaron 300 mg nach dem 3. Schock', 'Amiodaron 150 mg nach dem 5. Schock', 'Adrenalin vor dem 1. Schock'], [0, 1, 2], 'Danach Adrenalin alle 4 min (SAA). Alternative zu Amiodaron: Lidocain 100 mg / 50 mg.', 'SAA'],
  ['tf5-als', 'Asystolie / PEA: Wann gibst du Adrenalin?', ['so früh wie möglich', 'nach dem 3. Zyklus', 'gar nicht', 'erst nach Intubation'], [0], 'Danach alle 4 min. Keine Defibrillation.', 'SAA'],
  ['tf5-als', 'Welche Qualitätsmerkmale gelten für die Herzdruckmassage?', ['100–120/min', 'Drucktiefe 5–6 cm', 'Pausen (Hands-off) unter 5 Sekunden', 'Verhältnis 15:2 beim Erwachsenen'], [0, 1, 2], 'Erwachsene 30:2 bis zur Atemwegssicherung, Defi unter laufender Kompression laden.', 'PU'],
  ['tf5-als', 'Welche gehören zu den reversiblen Ursachen (4 H / HITS)?', ['Hypoxie', 'Hypovolämie', 'Hypothermie', 'Hypertonie'], [0, 1, 2], 'Außerdem Hypo-/Hyperkaliämie; HITS: Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.', 'SAA'],
  ['tf5-als', 'Unter CPR steigt das etCO₂ plötzlich deutlich an (> 35 mmHg). Was bedeutet das?', ['möglicher ROSC: Rhythmus- und Pulskontrolle', 'Tubusfehllage', 'Ende der Reanimation', 'Messfehler, ignorieren'], [0], 'Dauerhaft < 10 mmHg spricht für schlechte Qualität / Prognose.', 'KB'],
  ['tf5-als', 'Reanimation einer Schwangeren (ab ca. 20. SSW): Was ist richtig?', ['Uterus manuell nach links verlagern', 'bei fehlendem ROSC Notsectio innerhalb von 4–5 min anstreben', 'keine Defibrillation in der Schwangerschaft', 'Adrenalin ist kontraindiziert'], [0, 1], 'Die Vena-cava-Kompression macht Thoraxkompressionen sonst wirkungslos.', 'KB'],
  ['tf5-als', 'Reanimation bei Hypothermie (KKT < 30 °C): Was gilt?', ['keine Reanimationsmedikamente', 'max. 3 Defibrillationen', 'Pulskontrolle bis 60 Sekunden', 'Abbruch bei 32 °C ohne Wiedererwärmung'], [0, 1, 2], '„Niemand ist tot, bevor er nicht warm und tot ist.“ 30–35 °C: Adrenalin-Intervall verdoppeln.', 'KB'],
  ['tf5-als', 'Wann darf auf eine Reanimation verzichtet werden?', ['sichere Todeszeichen (Totenflecken, Totenstarre, Fäulnis)', 'mit dem Leben unvereinbare Verletzungen', 'eindeutiger, situationsbezogener Patientenwille (Patientenverfügung)', 'hohes Alter allein'], [0, 1, 2], 'Das Alter allein ist kein Kriterium.', 'KB'],

  ['tf5-pls', 'Wie beginnt die Kinderreanimation (PLS)?', ['Atemwege öffnen, 5 initiale Beatmungen', 'dann 15:2', 'sofort 30:2 ohne Beatmung', 'erst Defibrillation'], [0, 1], 'Der Stillstand beim Kind ist meist hypoxisch: Beatmung hat Priorität.', 'SAA'],
  ['tf5-pls', 'Welche Dosierungen gelten in der Kinderreanimation?', ['Defibrillation 4 J/kgKG', 'Adrenalin 0,01 mg/kgKG (10 µg/kg)', 'Amiodaron 5 mg/kgKG', 'Adrenalin 1 mg unabhängig vom Gewicht'], [0, 1, 2], 'Amiodaron nach dem 3. und 5. Schock.', 'SAA'],
  ['tf5-pls', 'Welche Aussagen zur Neugeborenen-Reanimation (NLS) stimmen?', ['5 Blähbeatmungen mit 2–3 s Inspirationszeit', 'reife Neugeborene zuerst mit Raumluft beatmen', 'Kompression : Beatmung = 3:1', 'sofort 100 % Sauerstoff'], [0, 1, 2], 'Hyperoxie schadet. O₂ nach präduktaler SpO₂ titrieren.', 'KB'],
  ['tf5-pls', 'Wann beginnst du beim Neugeborenen mit Thoraxkompressionen?', ['HF < 60/min trotz suffizienter Beatmung', 'HF < 100/min sofort nach Geburt', 'immer nach 1 Minute', 'bei Akrozyanose'], [0], 'Zwei-Daumen-Technik am unteren Sternumdrittel.', 'SAA'],
  ['tf5-pls', 'Wo misst du die präduktale SpO₂ beim Neugeborenen?', ['rechte Hand / rechtes Handgelenk', 'linker Fuß', 'rechter Fuß', 'Ohrläppchen'], [0], 'Zielwerte steigen: 2 min ca. 60 %, 5 min ca. 85 %, 10 min ca. 90 %.', 'KB'],

  ['tf5-rosc', 'Welche Zielwerte gelten nach ROSC?', ['SpO₂ 94–98 %', 'etCO₂ 35–45 mmHg', 'RRsys > 100 mmHg / MAP ≥ 65 mmHg', 'SpO₂ 100 %'], [0, 1, 2], 'Hyperoxie fördert reaktive Sauerstoffspezies.', 'PU'],
  ['tf5-rosc', 'Was gehört zur Post-ROSC-Checkliste?', ['12-Kanal-EKG', 'Blutzuckermessung', 'Atemwegs- und Tubuslagekontrolle', 'Prognose sicher an der Einsatzstelle stellen'], [0, 1, 2], 'Eine neurologische Prognose ist im Rettungsdienst in der Regel nicht möglich.', 'SAA']
);
