/* Herangehensweise – BPR Basismaßnahmen, <c>ABCDE, Bewusstsein, SAMPLER, OPQRST, Atemwegsmanagement,
 * Patientenanmeldung und Übergabe SINNHAFT. Erstellt am 22.11.2026.
 * Quellen: SAA und BPR 2025, PDF-S. 72–83 (S. 83 SINNHAFT aus der gerenderten Seite übernommen);
 * ergänzend: Patientenuntersuchung – Einsatzchecklisten (Primary / Secondary Survey). Bei Abweichungen gilt die SAA/BPR 2025.
 * Lernseiten: Wissen → Herangehensweise (#/herangehensweise). SINNHAFT zusätzlich in Einsatz → Scores & Schemata. */
window.ET_HERAN = {
  quelle: 'SAA und BPR 2025',
  topics: [
    {
      id: 'sicherheit', icon: '🦺', t: 'Sicherheit & Einsatzplanung', sub: 'tf2-abcde', s: '73–74',
      kurz: 'Vor jeder medizinischen Maßnahme steht die **universelle Gefahrenbeurteilung** – zum Eigen- und Patientenschutz. Sie läuft **dynamisch**: auf der Anfahrt, 50 m auf Sicht, nach der Fahrzeugaufstellung und während des ganzen Einsatzes.',
      abschnitte: [
        { t: 'Gefahrenbeurteilung', p: [
          '**dynamisch:** mindestens auf der Anfahrt, 50 m auf Sicht / nach vorläufiger Fahrzeugaufstellung / nach Frontalansicht und im Einsatz',
          '**Wirkkette:** „Ursache – Wirkung – bedrohtes Objekt?“',
          '**Priorisierung:** „Welche Gefahr muss zuerst bekämpft werden?“',
          '**Gefahrenabwehr:** Ursache bekämpfen / Wirkung unterbrechen / Objekt entfernen / **Rückzug bei unkalkulierbaren Risiken** („kein Heldentod im Einsatz“)'], q: 'SAA/BPR 2025, PDF-S. 73–74' },
        { t: 'Merkregeln für Gefahren', tab: [['Merkregel', 'Bedeutung'],
          ['Allgemein', 'Wasser / Wetter / Verkehr / Dunkelheit'],
          ['A A A A', 'Atemgifte / Ausbreitung / Atomare Gefahren / Angstreaktion'],
          ['C', 'Chemische (und biologische) Gefahrstoffe'],
          ['E E E E', 'Explosion & Brand / Erkrankung oder Verletzung / Elektrizität / Einsturz & Absturz']], q: 'SAA/BPR 2025, PDF-S. 73' },
        { t: 'Reihenfolge der Gefahrenpriorisierung', p: [
          '1. Gefahren, die die Gefahrenabwehr **zunichte machen** (häufig Verkehrs- und Maschinengefahren, Brand- oder Explosionsgefahren)',
          '2. Gefahren für die **am meisten bedrohten** Menschen',
          '3. Gefahren für bedrohte Menschen',
          '4. Gefahren für Umwelt & Sachwerte'], q: 'SAA/BPR 2025, PDF-S. 74' },
        { t: 'Persönliche Schutzausrüstung (PSA)', p: [
          '**allgemein:** RD-Schutzkleidung (lange Hose über den Einsatzschuhen, geschlossene Jacke), Einmalhandschuhe',
          '**„raue“ Umgebung** (Verkehrsunfall, Brand / Explosion, Terror): Helm mit Visier und Nackenschutz, Schnittschutzhandschuhe',
          '**biologische / infektiologische Gefahren:** Infektionsschutzanzug / Schutzkittel, FFP2- bzw. FFP3-Maske, Schutzbrille, doppelte Einmalhandschuhe; Symptome möglichst mit Abstand abfragen, Kontakt auf das Mindestmaß beschränken, **Voranmeldung** mit Angabe der (vermuteten) Gefahr'], q: 'SAA/BPR 2025, PDF-S. 73–74' },
        { t: 'Fahrzeugaufstellung', p: [
          'außerhalb von Gefahrenbereich, Zufahrtswegen und **Aufstellflächen für Facheinsatzmittel** (Drehleiter, Löschfahrzeug, Rüstwagen, Kran, RTH)',
          'gleiche Rettungsmittel **gesammelt, nicht verteilt**',
          'Verkehrsabsicherung nötig → ersten RTW in Fahrtrichtung **vor** die Einsatzstelle; sonst RTW **hinter** die Einsatzstelle (sichere Abfahrt)',
          'NEF nachrangig, wenn nicht Führungsmittel'], q: 'SAA/BPR 2025, PDF-S. 73–74' },
        { t: 'Danach: Erfassung und Basismonitoring', p: [
          'Schemata: <c>ABCDE (Herangehensweise und Instabilitäten), WASB und GCS, SAMPLER, OPQRST',
          'Basismonitoring: **EKG und HF, AF, SpO₂ und Pulsfrequenz, RR systolisch und diastolisch**',
          'Nachforderung oder Abbestellung des (Tele-)NA: entscheidet der NotSan individuell; bei kritischen Pat. im Regelfall NA hinzuziehen'], q: 'SAA/BPR 2025, PDF-S. 73–74' }
      ],
      merke: ['Gefahrenbeurteilung ist **dynamisch** – nicht einmalig beim Aussteigen.', 'Angst selbst ist keine relevante Wirkung, nur die **Angstreaktion** (z. B. Flucht in die Gefahr) zählt.', 'Bei unkalkulierbarer Gefahr (Gefahrstoff, Explosion, Einsturz) ist **Rückzug** erlaubt.'],
      fallen: ['RTW immer „vor“ die Einsatzstelle stellen – falsch: nur wenn eine Verkehrsabsicherung nötig ist, sonst dahinter für die sichere Abfahrt.', 'Rettungsmittel verteilt aufstellen – falsch: gleiche Einsatzmittel gesammelt.'],
      links: [['algo', 'blutung']]
    },
    {
      id: 'abcde', icon: '🔤', t: '<c>ABCDE – Herangehensweise', sub: 'tf2-abcde', s: '75',
      such: 'Normwerte Normalwerte Grenzwerte Atemfrequenz Normopnoe Bradypnoe Tachypnoe SpO2 Sättigung Herzfrequenz Blutdruck Rekapillarisierungszeit Schockindex GCS Blutzucker Temperatur Fieber Hypothermie Kind Neugeborenes Säugling Kleinkind Schulkind Schwangerschaft Schwangere Geriatrie Trauma Kardio Atmung Sepsis Stoffwechsel Neuro Intoxikation Umwelt Primary Survey xABCDE',
      kurz: 'Strukturierte Erstuntersuchung nach dem Leitsatz **„Treat first what kills first“**: Jedes Problem wird sofort behandelt, bevor es weitergeht. Danach Versorgungsstrategie nach Leitsymptom, passende BPR / SAA und **regelmäßige Re-Evaluation**.',
      abschnitte: [
        { t: 'Untersuchung und Sofortmaßnahme je Buchstabe', tab: [['', 'Prüfen', 'Sofortmaßnahme'],
          ['<c> critical bleeding', 'primär erkennbare kritische Blutung?', 'Kompression, ggf. bis **Tourniquet** (Extremitäten) → BPR kritische Blutung'],
          ['A Airway', 'Atemweg frei?', 'Atemwege freimachen, ggf. HWS-Immobilisation → BPR A-Problem'],
          ['B Breathing', 'Frequenz, Hautkolorit, Tidalvolumen / Thoraxexkursion, Auskultation (Seitenvergleich), SpO₂', 'Sauerstoff, ggf. Atemweg sichern und beatmen, ggf. Entlastung Spannungspneumothorax → BPR Atemwegsmanagement'],
          ['C Circulation', 'Puls (Frequenz, Qualität, Rhythmus), Hauttemperatur, Hautkolorit, Rekap (> / < 2 s), Blutungszeichen: außen, Brust und Bauch, Becken („Open-Book“), Beine und Arme', 'bei Instabilität **i.v.-Zugang**, Blutung stoppen, ggf. „Load-Go-Treat“; Kreislaufstillstand → Reanimation'],
          ['D Disability', 'Bewusstsein (WASB / GCS), Sensorik und Motorik, Pupillen, **Blutzucker**', '→ BPR zentrales neurologisches Defizit'],
          ['E Exposure / Environment', 'entkleiden, Ganzkörperuntersuchung, ggf. **Logroll** (achsengerechte 90°-en-bloc-Drehung), Temperatur', 'vor Auskühlung schützen']], q: 'SAA/BPR 2025, PDF-S. 75' },
        { t: 'Nach dem Primary Survey', p: [
          'Versorgungsstrategie nach **Leitsymptomen** priorisieren, passende BPR wählen',
          'invasive Maßnahmen nach **SAA** durchführen',
          '**regelmäßige Re-Evaluation** – bei jeder Zustandsänderung sofort wieder bei <c>/A beginnen',
          'Secondary Survey erst nach Stabilisierung: SAMPLER(S), OPQRST, Untersuchung nach **IPPAF** (Inspektion, Palpation, Perkussion, Auskultation, Funktion)'], q: 'SAA/BPR 2025, PDF-S. 75; Patientenuntersuchung – Einsatzchecklisten, S. 1' }
      ],
      merke: ['<c> vor A: eine spritzende Blutung tötet schneller als ein verlegter Atemweg.', 'Blutzucker gehört zu **D** – bei jeder Bewusstseinsstörung messen.', 'Problem gefunden → **sofort behandeln**, dann erst zum nächsten Buchstaben.'],
      fallen: ['Pupillen bei B prüfen – falsch, das ist D.', 'Erst komplett untersuchen, dann behandeln – falsch: „Treat first what kills first“.'],
      links: [['algo', 'blutung'], ['algo', 'dyspnoe'], ['algo', 'schock'], ['algo', 'neuro'], ['inv', 'tourniquet'], ['inv', 'becken']]
    },
    {
      id: 'instab', icon: '⚠️', t: '<c>ABCDE – Instabilitäten', sub: 'tf2-abcde', s: '76',
      kurz: 'Diese Befunde zeigen einen **kritischen Patienten** an. Jede Instabilität verlangt sofortige Behandlung und spricht im Regelfall für die Nachforderung des Notarztes. Manche Lehrbücher schreiben **xABCDE** – gemeint ist dasselbe: zuerst die kritische Blutung (<c> = critical bleeding, x = eXsanguination).',
      abschnitte: [
        { t: 'Kritische Befunde nach Buchstaben', tab: [['', 'Instabil, wenn …'],
          ['<c>', 'anhaltend „spritzende“ Blutung (offene Wunden, Extremitätenstümpfe), ausgeprägte Blässe'],
          ['A', 'gefährdeter Atemweg, pathologisches Atemgeräusch (Schnarchen, Gurgeln, **Stridor**), Obstruktion durch Erbrochenes, Blut, Flüssigkeit, Fremdkörper'],
          ['B', 'AF **< 8 oder > 30/min** oder Atemstillstand, **SpO₂ < 90 %**, Hypoxiezeichen, pathologische Atemmuster / Einziehungen, pathologische Auskultation'],
          ['C', 'schwache / fehlende periphere Pulse, RR **< 80 oder > 200 mmHg** systolisch, HF **< 40 oder > 130/min**, arrhythmischer Puls, Zyanose oder Blässe, feucht-kühle Haut, Rekap **> 2 s**, starkes Durstgefühl'],
          ['D', 'Bewusstlosigkeit, eingeschränkte Bewusstseinslage, Lähmungen, Sensibilitätsstörungen, Blutzuckerentgleisung'],
          ['E', 'Hypo- oder Hyperthermie, sonstige Eindrücke, die auf einen kritischen Zustand hinweisen']], q: 'SAA/BPR 2025, PDF-S. 76' }
      ],
      merke: ['Grenzwerte: **AF < 8 / > 30**, **SpO₂ < 90 %**, **RR < 80 / > 200**, **HF < 40 / > 130**, **Rekap > 2 s**.', 'Starkes Durstgefühl kann ein Schockzeichen sein (C).'],
      fallen: ['HF 120/min gilt schon als instabil – nein, die BPR-Grenze liegt bei > 130/min.', 'SpO₂ 92 % ist eine B-Instabilität – nein, Grenze < 90 %.'],
      links: [['score', 'news2'], ['score', 'qsofa'], ['algo', 'schock']]
    },
    {
      id: 'bewusstsein', icon: '🧠', t: 'Bewusstseinslage: WASB & GCS', sub: 'tf2-scores', s: '77',
      kurz: 'Schnelle Einschätzung mit **WASB**, genauere Graduierung (v. a. beim SHT) mit der **Glasgow Coma Scale**.',
      abschnitte: [
        { t: 'WASB', tab: [['', 'Frage', 'Bewertung'],
          ['W', 'wach?', 'ja → wach (ggf. verwirrt)'],
          ['A', 'Reaktion auf Ansprache?', 'ja → **Somnolenz**, ggf. verwirrt'],
          ['S', 'Reaktion auf Schmerzreiz?', 'ja → **Sopor**'],
          ['B', 'bewusstlos', '**Koma**, keine Schutzreflexe']], q: 'SAA/BPR 2025, PDF-S. 77' },
        { t: 'GCS zur Beurteilung des SHT', tab: [['GCS', 'Schweregrad'], ['15–13', 'leichtes SHT'], ['12–9', 'mittelschweres SHT'], ['8–3', 'schweres SHT']], q: 'SAA/BPR 2025, PDF-S. 77' },
        { t: 'Im Einsatz', p: ['GCS aus Augen öffnen (4), verbaler Antwort (5), motorischer Reaktion (6) – Höchstwert 15, Mindestwert 3', 'GCS < 9 oder einseitig weite / lichtstarre Pupille = Red Flag', 'Bewusstseinsstörung immer mit **BZ-Messung** (D) abklären'], q: 'SAA/BPR 2025, PDF-S. 77; Patientenuntersuchung – Einsatzchecklisten, S. 1' }
      ],
      merke: ['WASB: Wach – Ansprache – Schmerz – Bewusstlos.', 'GCS ≤ 8 = schweres SHT.'],
      fallen: ['Sopor heißt Reaktion auf Ansprache – falsch: auf Ansprache = Somnolenz, nur auf Schmerz = Sopor.', 'Die GCS beginnt bei 0 – falsch, der Mindestwert ist 3.'],
      links: [['score', 'gcs'], ['score', 'befast'], ['fall', 'sht'], ['algo', 'neuro']]
    },
    {
      id: 'sampler', icon: '📋', t: 'SAMPLER – akute Situation', sub: 'tf2-anam', s: '78',
      kurz: 'Strukturierte **Anamnese der akuten Situation** – für den Secondary Survey, die Anmeldung und die Übergabe.',
      abschnitte: [
        { t: 'SAMPLER', tab: [['', 'Inhalt'],
          ['S Symptome / Schmerzen', 'aktuelle Beschwerden; zur Spezifizierung **OPQRST**'],
          ['A Allergien', 'bekannte Allergien'],
          ['M Medikamente', 'Dauer- und Bedarfsmedikation, Medikamentenplan, planmäßig eingenommen?, **gerinnungsaktive** Medikamente (Pradaxa®, Xarelto®, Eliquis®, Heparin, ASS, Marcumar …)'],
          ['P Patientengeschichte', 'aktuelle und frühere Erkrankungen, Operationen, Defizite, **Schwangerschaft**, chronische Erkrankungen'],
          ['L Letzte …', 'Mahlzeit (Zeitpunkt, Art), Stuhlgang / Miktion, Krankenhausaufenthalt, bei Frauen letzte Regelblutung'],
          ['E Ereignis', 'Was hat zum Notruf geführt? Wie hat sich die Situation entwickelt?'],
          ['R Risikofaktoren', 'z. B. Rauchen, Alkohol, Drogen, Schwangerschaft – welche Risikofaktoren bestehen für die aktuelle Situation?']], q: 'SAA/BPR 2025, PDF-S. 78' }
      ],
      merke: ['Antikoagulation (M) aktiv erfragen – entscheidend bei Blutung, Sturz, Schlaganfall.', 'Bei Frauen im gebärfähigen Alter: Schwangerschaft (P) und letzte Regelblutung (L).'],
      fallen: ['„L“ steht nur für die letzte Mahlzeit – falsch: auch Stuhlgang / Miktion, letzter KH-Aufenthalt, letzte Regel.'],
      links: [['algo', 'brustschmerz'], ['algo', 'schmerzen']]
    },
    {
      id: 'opqrst', icon: '🎯', t: 'OPQRST – akute Symptomatik', sub: 'tf2-anam', s: '79',
      kurz: 'Präzisiert das „S“ aus SAMPLER: **Beginn, Auslöser, Qualität, Ort, Stärke und Verlauf** eines Symptoms oder Schmerzes.',
      abschnitte: [
        { t: 'OPQRST', tab: [['', 'Fragen'],
          ['O Onset', 'Wann begann es? Akut oder schleichend? Was haben Sie gerade gemacht?'],
          ['P Provocation / Palliation', 'Was macht es schlimmer oder besser?'],
          ['Q Quality', 'Charakteristik (z. B. Dreh- / Schwankschwindel, Taubheit, Kribbeln); Schmerz **hell** (stechend, brennend), **dumpf** (drückend, klopfend), **wechselnd** (an- und abschwellend, kolikartig)'],
          ['R Radiation', 'Wo sind die Hauptbeschwerden? Strahlt der Schmerz aus?'],
          ['S Severity', 'Stärke auf der **NRS 0–10**; wie belastend?'],
          ['T Time', 'Wie war der zeitliche Verlauf?']], q: 'SAA/BPR 2025, PDF-S. 79' }
      ],
      merke: ['NRS ≥ 6 = starker Schmerz (Analgesie-Indikation in den SAA).', 'Kolikartig = wechselnde Schmerzqualität (z. B. Nieren-, Gallenkolik).'],
      fallen: ['R steht für „Risiko“ – falsch: Radiation (Lokalisation und Ausstrahlung).'],
      links: [['algo', 'schmerzen'], ['algo', 'brustschmerz']]
    },
    {
      id: 'atemweg', icon: '🌬️', t: 'Atemwegsmanagement', sub: 'tf2-abcde', s: '80–81',
      kurz: 'Eskalierendes Vorgehen bei **insuffizienter Atmung und Bewusstlosigkeit**: erst einfache Maßnahmen, dann Beutel-Masken-Beatmung, dann extraglottischer Atemweg – mit ständiger Erfolgskontrolle. Ziel ist ausreichende **Oxygenierung und Ventilation**.',
      abschnitte: [
        { t: 'Spontanatmung insuffizient, wenn', p: ['SpO₂ < 90 %', 'Zyanose', 'AF < 8 oder > 30/min', 'pathologische Thoraxexkursion'], q: 'SAA/BPR 2025, PDF-S. 80' },
        { t: 'Stufen', p: [
          '**Fremdkörper?** → BPR A-Problem bei Fremdkörperaspiration',
          '**Einfache Maßnahmen:** Sauerstoff, bei Stridor Epinephrin vernebeln; Atemwege freimachen: Reklination (Cave HWS-Trauma), **Esmarch-Handgriff**, oral absaugen / Fremdkörper ausräumen, ggf. nasopharyngealer Tubus',
          '**Beutel-Masken-Beatmung:** hochdosiert O₂, ggf. naso- / oropharyngeale Hilfsmittel, Kapnografie',
          'nicht möglich → **Optimierung:** Kopflagerung, 2-Hand-Technik / doppelter C-Griff, Hilfsmittel, technische Fehler ausschließen',
          'weiter nicht möglich oder keine Schutzreflexe → **EGA-Anlage** (SAA Extraglottischer Atemweg), Beatmung fortsetzen bis Eintreffen NA'], q: 'SAA/BPR 2025, PDF-S. 80' },
        { t: 'Erfolgskontrolle', p: ['Thorax hebt und senkt sich **seitengleich**', 'typisches **Kapnografie**-Signal mit Normwerten (Hypo- / Hyperventilation vermeiden)', 'niedriger Beatmungsdruck', 'SpO₂ steigt adäquat an'], q: 'SAA/BPR 2025, PDF-S. 80–81' },
        { t: 'Grenzen der Kompetenz', p: [
          'Endotracheale Intubation und Koniotomie liegen laut S1-Leitlinie **nicht im Kompetenzbereich** des nichtärztlichen RD – vorbereiten bis der NA eintrifft',
          'Notfallkoniotomie = Ultima ratio bei „can’t intubate / can’t oxygenate“',
          'bei Versagen aller Maßnahmen, fehlendem NA und drohender Reanimation kann ein Rettungsversuch je nach Fähigkeiten gerechtfertigt sein'], q: 'SAA/BPR 2025, PDF-S. 81' }
      ],
      merke: ['Einfach vor invasiv: freimachen → Beutel-Maske → optimieren → EGA.', 'Kapnografie ist die wichtigste Erfolgskontrolle der Beatmung.'],
      fallen: ['Bei schlechter Maskenbeatmung sofort intubieren – falsch: erst optimieren, dann EGA; Intubation ist NA-Maßnahme.'],
      links: [['inv', 'ega'], ['inv', 'igel'], ['inv', 'absaugen'], ['fall', 'fremdkoerper'], ['algo', 'dyspnoe']]
    },
    {
      id: 'anmeldung', icon: '📞', t: 'Patientenanmeldung (ZOABCDE)', sub: 'tf2-anam', s: '82',
      kurz: 'Kurze, strukturierte **Voranmeldung** in der Klinik, damit das Team dort vorbereitet ist.',
      abschnitte: [
        { t: 'Handreichung Patientenanmeldung', tab: [['', 'Inhalt'],
          ['Z Zeiten', 'Anmeldezeit, Ankunftszeit'],
          ['O Opening', 'Name, Alter, Geschlecht; in einem Satz „Was ist passiert?“; Verdachtsdiagnose; Symptome seit wann; Trauma oder Erkrankung; Dringlichkeit'],
          ['A Airway', 'spontan frei, gefährdet, gesichert (intubiert, supraglottisch), Tracheostoma'],
          ['B Breathing', 'O₂-pflichtig, nicht invasiv beatmet oder CPAP, invasiv beatmet, V. a. Pneumothorax (Entlastung?)'],
          ['C Circulation', 'stabil / instabil, Schock, katecholaminpflichtig, Reanimation (ROSC, laufend?), HRST, Blutung'],
          ['D Disability', 'wach und orientiert, neurologisches Defizit (BE-FAST), erweckbar auf Ansprache / Schmerzreiz, Koma'],
          ['E Extras', 'Verletzungsmuster, Antikoagulation, Demenz, Erbrechen / Durchfall, Infektion / Isolation, Schwangerschaft, Eigen- und Fremdgefährdung, sonstige Besonderheiten']], q: 'SAA/BPR 2025, PDF-S. 82' }
      ],
      merke: ['Anmeldung (ZOABCDE) = vor der Ankunft, Übergabe (SINNHAFT) = am Patienten in der Klinik.', 'Infektion / Isolation gehört in die Anmeldung, damit die Klinik sich schützen kann.'],
      fallen: ['Bei der Anmeldung die ganze Anamnese erzählen – falsch: kurz, strukturiert, nur was die Klinik zur Vorbereitung braucht.'],
      links: [['score', 'befast']]
    },
    {
      id: 'sinnhaft', icon: '🗣️', t: 'Übergabe nach SINNHAFT', sub: 'tf2-anam', s: '83',
      kurz: 'Standardisierte Übergabe in der Klinik im **Stakkato-Stil**: Jeder Teilaspekt wird ausdrücklich genannt und leitet den nächsten Schritt ein. Fehlen Informationen, wird auch das gesagt.',
      abschnitte: [
        { t: 'SINNHAFT', tab: [['', 'Inhalt'],
          ['S Start', '**RUHE!** Bereit für die Übergabe? Face-to-Face; möglichst keine Tätigkeiten am Patienten'],
          ['I Identifikation', 'Geschlecht, Nachname und Alter; pädiatrisch zusätzlich **Gewicht**'],
          ['N Notfallereignis', '1. Was? (Leitsymptom / Verdachtsdiagnose) 2. Wie? (Ursache) 3. Wann? (Zeitpunkt); optional Wo / Woher? (Ort, Auffindesituation)'],
          ['N Notfallpriorität', 'nach **<c>ABCDE** mit pathologischen Befunden und pathologischen Vitalparametern'],
          ['H Handlung', 'durchgeführte Maßnahmen: Maßnahme, Dosis / Umfang / Zeitpunkt, Wirkung, bewusst unterlassene Handlungen'],
          ['A Anamnese', 'Allergien, Medikation, Vorerkrankungen, Infektionen, Soziales / Organisatorisches, Besonderheiten'],
          ['F Fazit', 'Wiederholung durch das aufnehmende Personal: Identifikation, Notfallereignis, Notfallpriorität (ohne Vitalparameter) gekoppelt an die Handlung (ohne Wirkung)'],
          ['T Teamfragen', 'Möglichkeit für zusätzliche **wesentliche** Fragen des aufnehmenden Personals']], q: 'SAA/BPR 2025, PDF-S. 83' },
        { t: 'Erläuterungen', p: [
          '**Notfallpriorität:** ein Problem (z. B. „C-Problem“) wird übergeben, wenn Maßnahmen zur Behebung nötig waren oder noch sind – mit allen pathologischen Vitalparametern und Befunden',
          'kein A–E-Problem und Vitalparameter normal → „**kein A-E-Problem**“ und „**unauffällige Vitalparameter**“',
          'pathologische Werte ohne Bezug zum Krankheitsbild trotzdem nennen (z. B. BZ 300 mg/dl beim OSG-Supinationstrauma)',
          'Begleitverletzungen aus dem Bodycheck und additive Maßnahmen (Analgesie, Wärmemanagement) unter „E“',
          '**Handlung** immer direkt an die Notfallpriorität koppeln: A-Problem → zugehörige Handlung, dann erst zu B',
          '**Anamnese:** mündlich, was für die Behandlungsprioritäten und die lebensrettende Versorgung wichtig ist; eine leere Anamnese trotzdem erwähnen; Infektionen mit Auswirkung auf die Klinik (Isolation); soziale Aspekte (Patientenverfügung, häusliche Gewalt); Besonderheiten (z. B. Ablehnung von Transfusionen, DNR / DNI)',
          '**Fazit:** fehlerhafte Wiederholung durch die ZNA → sofortige Korrektur durch den RD'], q: 'SAA/BPR 2025, PDF-S. 83' }
      ],
      merke: ['S-I-N-N-H-A-F-T: Start, Identifikation, Notfallereignis, Notfallpriorität, Handlung, Anamnese, Fazit, Teamfragen.', 'Notfallpriorität und Handlung gehören zusammen (Buchstabe für Buchstabe).', 'Das Fazit spricht das **aufnehmende** Team, nicht der Rettungsdienst.'],
      fallen: ['Übergabe schon beim Umlagern beginnen – falsch: Start = Ruhe, keine Tätigkeiten am Patienten.', 'Normale Befunde weglassen – falsch: „kein A-E-Problem, unauffällige Vitalparameter“ ausdrücklich nennen.', 'Beim Kind das Gewicht vergessen – bei der Identifikation gehört es dazu.'],
      links: []
    }
  ],
  // Einsatz → Scores & Schemata: SINNHAFT zum Abhaken während der Übergabe
  sinnhaft: [
    ['S', 'Start', 'Ruhe! Bereit? Face-to-Face, keine Tätigkeiten am Patienten'],
    ['I', 'Identifikation', 'Geschlecht, Nachname, Alter (Kind: + Gewicht)'],
    ['N', 'Notfallereignis', 'Was? Wie? Wann? (optional Wo / Woher?)'],
    ['N', 'Notfallpriorität', '<c>ABCDE mit pathologischen Befunden und Vitalparametern'],
    ['H', 'Handlung', 'Maßnahme, Dosis / Umfang / Zeit, Wirkung, bewusst Unterlassenes'],
    ['A', 'Anamnese', 'Allergien, Medikation, Vorerkrankungen, Infektionen, Soziales, Besonderheiten'],
    ['F', 'Fazit', 'Aufnehmendes Team wiederholt; Fehler sofort korrigieren'],
    ['T', 'Teamfragen', 'wesentliche Fragen des aufnehmenden Teams']
  ]
};

// Quizfragen und Karteikarten (erscheinen auch in Themenfeld 2)
window.ET_LERN.fragen.push(
  ['tf2-abcde', 'Wann erfolgt laut BPR Basismaßnahmen die Gefahrenbeurteilung?', ['dynamisch: auf der Anfahrt, 50 m auf Sicht, nach der Fahrzeugaufstellung und im Einsatz', 'einmalig beim Aussteigen', 'nur bei Verkehrsunfällen', 'erst nach der Erstuntersuchung'], [0], 'Die Gefahrenbeurteilung ist fortlaufend (dynamisch).', 'SAA'],
  ['tf2-abcde', 'Wie lautet die Wirkkette der Gefahrenbeurteilung?', ['Ursache – Wirkung – bedrohtes Objekt', 'Gefahr – Schaden – Hilfe', 'Erkennen – Melden – Handeln', 'Sichern – Retten – Versorgen'], [0], 'Die Gefahrenabwehr greift an einem Glied dieser Kette an (Ursache bekämpfen, Wirkung unterbrechen, Objekt entfernen).', 'SAA'],
  ['tf2-abcde', 'Wohin stellst du den ersten RTW, wenn eine Verkehrsabsicherung nötig ist?', ['in Fahrtrichtung vor die Einsatzstelle', 'hinter die Einsatzstelle', 'auf die Aufstellfläche der Drehleiter', 'direkt neben den Patienten auf die Fahrbahn'], [0], 'Ohne Absicherungsbedarf: hinter die Einsatzstelle, damit die Abfahrt sicher ist.', 'SAA'],
  ['tf2-abcde', 'Welche Gefahr wird bei der Priorisierung zuerst bekämpft?', ['eine Gefahr, die die Gefahrenabwehr zunichte macht (z. B. Verkehr, Brand, Explosion)', 'Gefahren für Sachwerte', 'Gefahren für die Umwelt', 'immer die Gefahr für den Patienten mit der schwersten Verletzung'], [0], 'Reihenfolge: Gefahrenabwehr zunichte machend → am meisten bedrohte Menschen → bedrohte Menschen → Umwelt / Sachwerte.', 'SAA'],
  ['tf2-abcde', 'Welche Werte gelten laut BPR als B- oder C-Instabilität?', ['AF > 30/min', 'SpO₂ < 90 %', 'HF > 130/min', 'RR systolisch 150 mmHg'], [0, 1, 2], 'Grenzen: AF < 8 / > 30, SpO₂ < 90 %, RR < 80 / > 200, HF < 40 / > 130, Rekap > 2 s.', 'SAA'],
  ['tf2-abcde', 'Was gehört laut BPR zur C-Untersuchung?', ['Rekapillarisierungszeit', 'Suche nach Blutungen in Brust, Bauch, Becken und Extremitäten', 'Puls nach Frequenz, Qualität und Rhythmus', 'Blutzuckermessung'], [0, 1, 2], 'Der Blutzucker gehört zu D.', 'SAA'],
  ['tf2-abcde', 'Welche Stufe folgt laut BPR Atemwegsmanagement, wenn die Maskenbeatmung trotz Optimierung nicht möglich ist?', ['Anlage eines extraglottischen Atemwegs', 'endotracheale Intubation durch den NotSan', 'sofortige Koniotomie', 'Abwarten auf den Notarzt ohne weitere Maßnahmen'], [0], 'Intubation und Koniotomie liegen nicht im Kompetenzbereich des nichtärztlichen RD (nur Ultima ratio bei drohender Reanimation).', 'SAA'],
  ['tf2-abcde', 'Woran erkennst du laut BPR eine erfolgreiche Beatmung?', ['seitengleiches Heben und Senken des Thorax', 'typisches Kapnografie-Signal', 'adäquater SpO₂-Anstieg', 'hoher Beatmungsdruck'], [0, 1, 2], 'Gefordert ist ein niedriger Beatmungsdruck.', 'SAA'],
  ['tf2-scores', 'Ein Patient öffnet die Augen nur auf Schmerzreiz und reagiert nicht auf Ansprache. Wie heißt diese Bewusstseinslage nach WASB?', ['Sopor', 'Somnolenz', 'Koma', 'wach, verwirrt'], [0], 'Reaktion auf Ansprache = Somnolenz, nur auf Schmerzreiz = Sopor, keine Reaktion = Koma.', 'SAA'],
  ['tf2-scores', 'Welcher GCS-Bereich entspricht laut BPR einem mittelschweren SHT?', ['12–9 Punkte', '15–13 Punkte', '8–3 Punkte', '14–10 Punkte'], [0], '15–13 leicht, 12–9 mittelschwer, 8–3 schwer.', 'SAA'],
  ['tf2-anam', 'Wofür steht das „L“ im SAMPLER-Schema?', ['Letzte Mahlzeit, Stuhlgang / Miktion, KH-Aufenthalt, Regelblutung', 'Lagerung', 'Lebensalter', 'Leitsymptom'], [0], '„Letzte …“ fasst mehrere Zeitpunkte zusammen.', 'SAA'],
  ['tf2-anam', 'Welche Medikamente fragst du bei „M“ laut BPR gezielt ab?', ['gerinnungsaktive Medikamente wie Xarelto®, Eliquis®, Marcumar', 'ob die Medikamente planmäßig eingenommen wurden', 'Dauer- und Bedarfsmedikation', 'nur rezeptfreie Medikamente'], [0, 1, 2], 'Medikamentenplan mitnehmen; Antikoagulation ist bei Blutung, Sturz und Schlaganfall entscheidend.', 'SAA'],
  ['tf2-anam', 'Wofür steht das „R“ in OPQRST?', ['Radiation – Lokalisation und Ausstrahlung', 'Risikofaktoren', 'Reaktion auf Medikamente', 'Rhythmus'], [0], 'Risikofaktoren sind das R im SAMPLER.', 'SAA'],
  ['tf2-anam', 'Wie wird ein kolikartiger Schmerz in OPQRST eingeordnet?', ['wechselnde Schmerzqualität (Q)', 'heller Schmerz (Q)', 'dumpfer Schmerz (Q)', 'Ausstrahlung (R)'], [0], 'Hell = stechend / brennend, dumpf = drückend / klopfend, wechselnd = an- und abschwellend, kolikartig.', 'SAA'],
  ['tf2-anam', 'Was gehört laut Handreichung Patientenanmeldung zu „O – Opening“?', ['Name, Alter, Geschlecht', '„Was ist passiert?“ in einem Satz', 'Verdachtsdiagnose und Dringlichkeit', 'Ankunftszeit'], [0, 1, 2], 'Die Zeiten stehen unter „Z“.', 'SAA'],
  ['tf2-anam', 'Wofür stehen die Buchstaben S-I-N-N in SINNHAFT?', ['Start, Identifikation, Notfallereignis, Notfallpriorität', 'Sicherheit, Information, Name, Notarzt', 'Symptome, Inspektion, Neurologie, Narkose', 'Start, Injektion, Notfall, Nachsorge'], [0], 'Danach folgen Handlung, Anamnese, Fazit, Teamfragen.', 'SAA'],
  ['tf2-anam', 'Wer spricht beim „F – Fazit“ der SINNHAFT-Übergabe?', ['das aufnehmende Personal wiederholt die Kernpunkte', 'der Notarzt fasst die Therapie zusammen', 'der Patient bestätigt die Angaben', 'der Rettungsdienst liest das Protokoll vor'], [0], 'Das Team wiederholt Identifikation, Notfallereignis und Notfallpriorität mit Handlung; der RD korrigiert Fehler sofort.', 'SAA'],
  ['tf2-anam', 'Was übergibst du nach SINNHAFT, wenn kein A–E-Problem vorliegt?', ['„kein A-E-Problem“ und „unauffällige Vitalparameter“', 'nichts – nur pathologische Befunde werden genannt', 'alle gemessenen Werte einzeln', 'nur die GCS'], [0], 'Fehlende oder normale Informationen werden ausdrücklich genannt.', 'SAA'],
  ['tf2-anam', 'Was gehört bei SINNHAFT zur Identifikation eines Kindes zusätzlich?', ['das Gewicht', 'die Impfungen', 'die Telefonnummer der Eltern', 'die Schulklasse'], [0], 'Erwachsene: Geschlecht, Nachname, Alter; pädiatrisch zusätzlich Gewicht.', 'SAA']
);
window.ET_LERN.karten.push(
  ['tf2-abcde', 'Merkregel AAAA-C-EEEE?', ['Atemgifte, Ausbreitung, Atomare Gefahren, Angstreaktion', 'Chemische (und biologische) Gefahrstoffe', 'Explosion & Brand, Erkrankung / Verletzung, Elektrizität, Einsturz & Absturz'], 'SAA'],
  ['tf2-abcde', 'Die vier Möglichkeiten der Gefahrenabwehr?', ['Ursache bekämpfen', 'Wirkung unterbrechen', 'Objekt entfernen', 'Rückzug bei unkalkulierbaren Risiken'], 'SAA'],
  ['tf2-abcde', 'Basismonitoring laut BPR Basismaßnahmen?', ['EKG und Herzfrequenz', 'Atemfrequenz', 'SpO₂ und Pulsfrequenz', 'RR systolisch und diastolisch'], 'SAA'],
  ['tf2-abcde', 'Grenzwerte der <c>ABCDE-Instabilität?', ['AF < 8 oder > 30/min, SpO₂ < 90 %', 'RR sys < 80 oder > 200 mmHg', 'HF < 40 oder > 130/min', 'Rekapillarisierungszeit > 2 s'], 'SAA'],
  ['tf2-abcde', 'Stufen des BPR Atemwegsmanagement?', ['Fremdkörper ausschließen', 'einfache Maßnahmen: O₂, Atemwege freimachen (Reklination, Esmarch, absaugen)', 'Beutel-Masken-Beatmung, ggf. optimieren (2-Hand-Technik)', 'EGA-Anlage, Beatmung bis NA'], 'SAA'],
  ['tf2-scores', 'WASB – was bedeuten die Stufen?', ['W: wach', 'A: Reaktion auf Ansprache = Somnolenz', 'S: Reaktion auf Schmerzreiz = Sopor', 'B: bewusstlos = Koma, keine Schutzreflexe'], 'SAA'],
  ['tf2-anam', 'SAMPLER?', ['Symptome / Schmerzen', 'Allergien', 'Medikamente', 'Patientengeschichte', 'Letzte … (Mahlzeit, Stuhlgang, KH, Regel)', 'Ereignis', 'Risikofaktoren'], 'SAA'],
  ['tf2-anam', 'OPQRST?', ['Onset (Beginn)', 'Provocation / Palliation', 'Quality', 'Radiation (Ort, Ausstrahlung)', 'Severity (NRS 0–10)', 'Time (Verlauf)'], 'SAA'],
  ['tf2-anam', 'Patientenanmeldung – Buchstaben?', ['Z: Zeiten', 'O: Opening', 'A: Airway', 'B: Breathing', 'C: Circulation', 'D: Disability', 'E: Extras'], 'SAA'],
  ['tf2-anam', 'SINNHAFT?', ['Start (Ruhe!)', 'Identifikation', 'Notfallereignis (Was? Wie? Wann?)', 'Notfallpriorität (<c>ABCDE)', 'Handlung', 'Anamnese', 'Fazit (Team wiederholt)', 'Teamfragen'], 'SAA'],
  ['tf2-anam', 'SINNHAFT: Was gehört zur „Handlung“?', ['Maßnahme', 'Dosis / Umfang / Zeitpunkt', 'Wirkung', 'bewusst unterlassene Handlungen'], 'SAA']
);
