/* Themenfeld 9: Pharmakologie, Analgesie & invasive Maßnahmen – ausgearbeitet am 10.12.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquelle: Sources/Themenfelder/Themenfeld_9_….pdf (Kompendium, 30 PDF-Seiten; Text in Sources/_Text/Themenfeld_9.txt):
 * Übersicht / Medikamentenregister / Top-10-Fallen S. 1–4, Block 1 Allgemeine & spezielle Pharmakologie S. 5–7,
 * Block 2 Analgesie & Anästhesie S. 8–11, Block 3 SAA-Medikamente I (Kardiozirkulation / Reanimation) S. 12–14,
 * Block 4 SAA-Medikamente II (Atmung, Anaphylaxie, Neurologie, Metabolik, Antidote) S. 15–18,
 * Block 5 Invasive Maßnahmen (i.v., i.o., i.m., intranasal) S. 19–21, Antwort-Block (Fragen 1.1–5.3) S. 22–30.
 * Die SAA-Einzeldaten der Medikamente stehen in data/drugs.js; Quizfragen (d-dose-/d-ki-/d-ind-) und Karten (kd-…) für tf9-saa
 * erzeugt js/lernen.js automatisch – diese Datei ergänzt Querschnittswissen, Fallen und Fallrechnungen.
 * Werte abgeglichen mit data/drugs.js, data/invasiv.js und dem SAA/BPR-Text (Vorwort § 13 Abs. 1b BtMG / § 2a NotSanG S. 8–9,
 * SAA Standardvorgehen invasive Maßnahmen S. 20, i.v. S. 21, i.o. S. 22, i.m. S. 37, intranasal S. 38,
 * Standardvorgehen Medikamentengabe / 6-R-Regel S. 41, Notfallkarte Opioid-Überdosierung S. 42, SAA-Medikamente S. 43–71,
 * ALS S. 86, PLS S. 88, NLS S. 92, BPR Schmerzen S. 104).
 * Abweichungen des Kompendiums (als Prüfungsfalle gelehrt, SAA-Wert gilt):
 * – Epinephrin Reanimation „alle 3–5 min“ (SAA/ALS: alle 4 min); Bradykardie „2–10 µg/min Perfusor“ (SAA: 1 mg auf 100 ml,
 *   0,5 ml = 5 µg als Bolus jede Minute oder Perfusor 30 ml/h); Anaphylaxie i.m. „Rep. 5–10 min“ (kein Intervall in der SAA)
 * – Urapidil „KI < 6 J.“ und „Rep. alle 5 min“, KI „AV-Shunt“ (SAA: keine Anwendung < 12 J., „Repetition möglich“, max. 25 mg;
 *   AV-Shunt steht nicht in der SAA)
 * – Glucose Kind „0,5–1,0 g/kgKG“ (SAA: 0,2 g/kgKG); VEL Kind „10–20 ml/kgKG“ bzw. „20 ml/kg“ (SAA: ≤ 12 J. 10 ml/kgKG)
 * – Tranexamsäure: Indikation „PPH“ und KI „Thrombose/Embolie“ (SAA: nur Trauma; Thrombose = Vorsicht; KI Schwangerschaft, < 6 J.)
 * – Midazolam Krampf „1 x Rep. nach 5 min“ (SAA: einmalige Repetition möglich, kein festes Intervall)
 * – Dimenhydrinat Kind „1,25 mg/kgKG i.v.“ (SAA: 6–14 J. 40 mg i.v. oder rektal, < 6 J. 40 mg rektal)
 * – Butylscopolamin KI „Prostatahyperplasie mit Restharn“ (SAA: Harnverhalt = Vorsicht; KI zusätzlich Myasthenia gravis,
 *   Schwangerschaft / Stillzeit); Ibuprofen KI „3. Trimenon“ (SAA: Schwangerschaft insgesamt)
 * – Salbutamol KI „schwere Tachyarrhythmie“ (SAA: symptomatische Tachykardie / Tachyarrhythmie)
 * – i.o.-Eskalation „nach 90–120 s bzw. 2–3 Versuchen“ (SAA ALS: i.v. nach zwei Versuchen nicht möglich oder primär ohne
 *   Erfolgsaussicht; PLS: nach zwei Versuchen in höchstens 5 min; NLS: i.o. als primärer rettungsdienstlicher Zugang)
 * – Naloxon „mindestens 6 h stationäre Überwachung“ = Lehrbuch (SAA: fortgesetzte Überwachung zwingend erforderlich)
 * Lehrbuchwissen ohne SAA-Regel (so gekennzeichnet): RSI-Medikamente, Atropin „< 0,5 mg paradox“, EZ-IO-Farben / Cook / BIG,
 * Prednisolon-Latenz, CPAP-Abbruch „RR < 90“, i.o. „binnen 24 h ersetzen“. */
window.ET_LERN.quellen.TF9 = 'Themenfeld-9-Kompendium (Sources/Themenfelder)';

window.ET_LERN.themen.push(
  {
    sub: 'tf9-allg', stand: '29.12.2026',
    kurz: 'Wie wirkt ein Medikament (**Pharmakodynamik**), was macht der Körper damit (**Pharmakokinetik, LADME**), welche Rezeptoren sprechen Sympathomimetika und Parasympatholytika an – und das **verbindliche Standardvorgehen bei Medikamentengabe** nach SAA mit 6-R-Regel. Grundlage für jede Dosis und jede Kontraindikation.',
    abschnitte: [
      { t: 'Pharmakodynamik – was macht das Arzneimittel mit dem Körper?', p: [
        '4 Wirkprinzipien: **Rezeptor** (Schlüssel-Schloss), **Enzym** (Heparin aktiviert Antithrombin III), **Ionenkanal / Transporter** (Furosemid hemmt den Na⁺/2Cl⁻/K⁺-Kotransporter), Wirkung auf **Mikroorganismen**',
        '**Affinität** = Bindungsneigung an den Rezeptor (kleine Dissoziationskonstante K_D = hohe Affinität); **intrinsische Aktivität** = löst die Bindung eine Zellantwort aus?',
        '**Agonist**: Affinität + intrinsische Aktivität. **Kompetitiver Antagonist**: nur Affinität, verdrängt den Agonisten konzentrationsabhängig von derselben Bindungsstelle (Naloxon ↔ Opioide, Atropin ↔ Acetylcholin) – Maximaleffekt bleibt mit mehr Agonist erreichbar',
        '**Nicht-kompetitiver Antagonist**: bindet allosterisch oder in der Kanalpore (Esketamin am NMDA-Rezeptor) und senkt den Maximaleffekt',
        '**Therapeutische Breite** (LD50 / ED50): kleine Breite = hohes Überdosierungsrisiko. **Toleranz** durch Rezeptordesensibilisierung / Downregulation (z.B. Opioid-Dauertherapie)'
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 5' },
      { t: 'Pharmakokinetik – LADME', tab: [
        ['Schritt', 'Bedeutung', 'Notfallrelevanz'],
        ['L – Liberation', 'Freisetzung aus der Darreichungsform', 'Tablette / Zäpfchen langsam, Injektionslösung sofort'],
        ['A – Absorption', 'Aufnahme ins Blut; Bioverfügbarkeit = unverändert systemisch ankommender Anteil', 'i.v. = 100 %; oral: hepatischer First-Pass-Effekt'],
        ['D – Distribution', 'zuerst gut durchblutete Organe (Herz, Gehirn, Leber, Niere), später Muskel / Fett', 'schneller Wirkeintritt zentral wirksamer Mittel i.v.'],
        ['M – Metabolisierung', 'Leber, Cytochrom-P450 (Phase I / II); Prodrugs werden aktiviert, toxische Metaboliten möglich', 'Interaktionen, Leberinsuffizienz'],
        ['E – Elimination', 'Niere, Galle / Darm, Lunge, Muttermilch; Halbwertszeit (HWZ) = Abfall auf 50 %', 'nach 4–5 HWZ gilt ein Stoff als eliminiert']
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 5' },
      { t: 'Applikationsweg und First-Pass-Effekt', p: [
        'Oral aufgenommene Stoffe gelangen über die Pfortader zuerst in die Leber und werden teilweise abgebaut (**First-Pass-Effekt**) → geringere Bioverfügbarkeit, langsamer Wirkeintritt',
        '**i.v., i.o., i.m., s.l. und i.n. umgehen den First-Pass-Effekt**',
        'i.o. entspricht pharmakokinetisch dem zentralvenösen Weg → **gleiche Dosis wie i.v.**',
        'i.m. braucht eine intakte Muskeldurchblutung – im Schock anderer Genese / Kreislaufstillstand unzuverlässig (SAA-KI)'
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 5 und 19' },
      { t: 'Adrenozeptoren und Muskarinrezeptoren', tab: [
        ['Rezeptor (G-Protein)', 'Wirkung', 'Beispiele'],
        ['α1 (Gq)', 'Vasokonstriktion (RR ↑), Schleimhautabschwellung, Mydriasis', 'Epinephrin (hoch dosiert); Urapidil blockiert α1'],
        ['α2 (Gi)', 'präsynaptische Hemmung der Noradrenalinfreisetzung', '–'],
        ['β1 (Gs)', 'Herz positiv chrono-, ino-, dromo-, bathmo-, lusitrop; Reninfreisetzung', 'Epinephrin; Metoprolol blockiert β1'],
        ['β2 (Gs)', 'cAMP ↑ → MLCK-Hemmung: Bronchodilatation, Vasodilatation Skelettmuskel, Tokolyse, Mastzellstabilisierung', 'Salbutamol, Epinephrin'],
        ['M2 (Gi) / M3 (Gq)', 'M2: Herz (HF ↓); M3: glatte Muskulatur / Drüsen (Bronchokonstriktion, Sekretion, Spasmen)', 'Atropin, Butylscopolamin, Ipratropium blockieren kompetitiv']
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 5' },
      { t: 'Parasympatholytika und Toxidrome', p: [
        '**Tertiäre Amine** (lipophil, ZNS-gängig): **Atropin**. **Quartäre Ammoniumverbindungen** (nicht ZNS-gängig): **Butylscopolamin, Ipratropiumbromid**',
        'Salbutamol (β2, cAMP ↑) + Ipratropium (M3-Blockade, IP3 / Ca²⁺ ↓) wirken über zwei getrennte Systeme → **überadditive Bronchodilatation**',
        '**Sympathomimetisches Toxidrom**: „heiß & feucht“ – tachykard, hyperton, agitiert, Mydriasis, Schwitzen',
        '**Anticholinerges Toxidrom**: „heiß & trocken“ – gerötete trockene Haut, maximale Mydriasis, Tachykardie, Harnverhalt, fehlende Peristaltik, Halluzinationen bis Krampfanfall (klinisches Antidot Physostigmin, ärztlich); bei TZA-Intoxikation EKG auf QRS-Verbreiterung',
        '**Opioides Toxidrom** (Notfallkarte SAA): Atemdepression (AF ↓, SpO₂ ↓, etCO₂ ↑) + Bewusstseinsstörung + Miosis'
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 5–7' },
      { t: 'Standardvorgehen bei Medikamentengabe (SAA)', p: [
        '**Indikation** bestätigt? → **Kontraindikationen** ausgeschlossen? (für NotSan ohne NA / TNA absolut) → Aufklärung → Einwilligung (oder mutmaßlicher Wille)',
        'Liegt eine Kontraindikation vor: **Alternative laut BPR** nutzen. Gibt es keine Alternative: **keine Gabe**, dokumentieren',
        '**6-R-Regel, 6-mal mit „ja“ bestätigt**: richtiger **Patient**, richtiges **Medikament**, richtige **Dosierung**, richtiger **Zeitpunkt**, richtige **Konzentration**, richtige **Applikationsart**',
        '**8-R-Regel (Lehrbuch):** richtiges Medikament, richtiger Patient, richtige Menge, Konzentration und Applikationsart – dazu **richtige Lagerung** (verschlossen, kein Frostschaden), **richtige Temperatur** (Infusionen) und **richtige Vorbereitung** (gelöst, gemischt). Der Zeitpunkt aus der SAA fehlt dort. Für den Einsatz gilt die **6-R-Regel der SAA**; fragt die Schule nach 8 R, nenne die des Lehrbuchs.',
        'Medikationssicherheit: Spritze mit **DIVI-ISO-Aufkleber**, **4-Augen-Prinzip**, **gesicherte Kommunikation** (Read-back von Präparat und Dosis)',
        'danach Durchführung, Verlaufskontrolle und Dokumentation. Wirkt es nicht wie gewünscht: Gründe bedenken, Folgemaßnahmen, dann wieder bei der **Indikation** beginnen',
        'Recht: **§ 2a NotSanG** (in der Ausbildung erlernt, sicher beherrscht, Abwendung von Lebensgefahr / wesentlichen Folgeschäden, Arzt nicht rechtzeitig verfügbar); BtM-Gabe durch NotSan nur auf Grundlage standardisierter schriftlicher ärztlicher Vorgaben (**§ 13 Abs. 1b BtMG**, Ende 2023)'
      ], q: 'SAA/BPR 2025, PDF-S. 41 (Standardvorgehen Medikamentengabe) und PDF-S. 8–9 (Vorwort); 8-R-Regel: Notfallsanitäter Heute, Kap. 20, PDF-S. 506' }
    ],
    merke: [
      'Kompetitiver Antagonist verdrängt (Naloxon, Atropin) – nicht-kompetitiver senkt den Maximaleffekt (Esketamin am NMDA-Rezeptor).',
      'i.v., i.o., i.m., s.l. und i.n. umgehen den First-Pass-Effekt; i.o. = gleiche Dosis wie i.v.',
      'Nach 4–5 Halbwertszeiten gilt ein Stoff als eliminiert – Antidot mit kurzer HWZ kann kürzer wirken als das Gift.',
      'QISSS: α1 = Gq, α2 = Gi, β = Gs.',
      '6-R nach SAA: Patient, Medikament, Dosierung, Zeitpunkt, Konzentration, Applikationsart.',
      'Alle SAA-Kontraindikationen sind für den NotSan ohne Notarzt absolut.'
    ],
    fallen: [
      '„Dokumentation“ oder „Applikationsweg“ statt **Konzentration** als 6. R nennen – die SAA zählt Konzentration und Applikationsart getrennt; die Dokumentation folgt danach.',
      'Atropin für ein quartäres Amin halten – Atropin ist tertiär und ZNS-gängig, Butylscopolamin und Ipratropium sind quartär.',
      'Anticholinerges und sympathomimetisches Toxidrom verwechseln: entscheidend ist die Haut – trocken (anticholinerg) vs. feucht (sympathomimetisch).',
      'Glauben, i.o. brauche eine eigene, niedrigere Dosis – i.o. wird wie i.v. dosiert.'
    ],
    links: [['med', 'adre'], ['med', 'salbu'], ['med', 'ipra'], ['med', 'atropin'], ['med', 'butylscopolamin'], ['med', 'naloxon'], ['med', 'metoprolol'], ['med', 'urapidil'], ['med', 'heparin'], ['med', 'furosemid'], ['fall', 'opioid'], ['fall', 'alkylphosphat'], ['fall', 'brady'], ['fall', 'asthma'], ['inv', 'standard']],
    quellen: ['Themenfeld-9-Kompendium, PDF-S. 5–7 und 22–24', 'SAA/BPR 2025, PDF-S. 8–9, 41–42']
  },
  {
    sub: 'tf9-analg', stand: '29.12.2026',
    kurz: 'Schmerz erkennen, messen und nach **BPR Schmerzen** stufengerecht behandeln: Nicht-Opioide ab **NRS ≥ 3**, Opioid oder Esketamin / Midazolam ab **NRS ≥ 6**, bei **NRS ≥ 9** sofort Opioid bzw. Esketamin zuerst. Dazu Abgrenzung Analgesie / Analgosedierung / Narkose und die typischen Fallen (Konzentrationen, Nalbuphin bei Opioid-Dauertherapie, Re-Narkotisierung nach Naloxon).',
    abschnitte: [
      { t: 'Schmerz – Definition und Folgen', p: [
        '**IASP**: unangenehmes Sinnes- oder Gefühlserlebnis, das mit tatsächlicher oder potenzieller Gewebeschädigung einhergeht oder so beschrieben wird',
        'Gewebeschaden → Prostaglandine sensibilisieren Nozizeptoren → Rückenmark → Gehirn; absteigende Bahnen modulieren',
        '**Schmerz-Angst-Kreislauf**: Sympathikotonus ↑, myokardialer O₂-Verbrauch ↑ → bei vorgeschädigtem Herzen Ischämie / Arrhythmie – konsequente Analgesie bricht den Kreislauf',
        'Analgesiekarenz beim akuten Abdomen ist obsolet'
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 8 und 10' },
      { t: 'Analgesie – Analgosedierung – Narkose', tab: [
        ['Begriff', 'Bewusstsein / Reflexe', 'Bemerkung'],
        ['Analgesie', 'erhalten', 'nur Schmerzlinderung'],
        ['Analgosedierung', 'ansprechbar auf verbale / taktile Reize', 'Analgetikum + Sedativum (z.B. Esketamin + Midazolam); tiefe Sedierung beim nicht nüchternen Patienten wegen Aspiration obsolet'],
        ['Dissoziative Anästhesie', 'Schutzreflexe und Spontanatmung meist erhalten', 'Esketamin: Entkopplung der Wahrnehmung, Amnesie'],
        ['Allgemeinanästhesie (Narkose)', 'aufgehoben, Atemstillstand möglich', 'Atemwegssicherung + Beatmung zwingend – ärztliche Maßnahme (RSI: Opioid + Hypnotikum + Muskelrelaxans, Lehrbuch)']
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 8 und 10' },
      { t: 'Schmerzmessung', tab: [
        ['Patientengruppe', 'Skala'],
        ['wache Erwachsene und Kinder ab ca. 6 J. ohne Delir', 'NRS 0–10 (alternativ VAS, VRS)'],
        ['Kinder < 6 J. / Säuglinge', 'Smiley-/Gesichterskala, KUSS (Mimik, Gestik, Motorik)'],
        ['beatmete / vigilanzgeminderte Patienten', 'BPS (Behavioral Pain Scale)'],
        ['Menschen mit Demenz', 'BESD (max. 10 Punkte, 2 min Beobachtung)']
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 8–9' },
      { t: 'BPR Schmerzen – Stufen', p: [
        'Basis immer: Betreuung, schonende Lagerung, Ruhigstellung / Immobilisation, bei Trauma **Kühlung**; Anamnese SAMPLER + OPQRST, bereits genommene Schmerzmittel erfragen',
        '**NRS ≥ 3**: i.v.-Zugang, Paracetamol oder Ibuprofen; kolikartig ggf. Butylscopolamin',
        '**NRS ≥ 6** zusätzlich: nichttraumatischer Brustschmerz → Opioid; abdominell → Opioid; Trauma / andere Ursache → Opioid **oder** Esketamin + Midazolam',
        '**ACS ist ein eigener Weg:** kein Paracetamol oder Ibuprofen, ab NRS ≥ 6 **Morphin**',
        '**NRS ≥ 9**: Opioid bzw. Esketamin / Midazolam kann zuerst gegeben werden, Paracetamol / Ibuprofen danach',
        'Bereitstellen vor Analgosedierung: Beutel-Masken-Beatmung, Guedel, Absaugung, etCO₂-Monitoring'
      ], q: 'SAA/BPR 2025, PDF-S. 104 (BPR Schmerzen); Themenfeld-9-Kompendium, PDF-S. 9–10' },
      { t: 'Esketamin und Midazolam: rechnen und überwachen', p: [
        '**Esketamin i.v.:** 0,125 mg/kg, einmal wiederholen, höchstens 0,25 mg/kg. Beispiel **72 kg**: 9 mg = **1,8 ml** (5 mg/ml), höchstens 18 mg. Dieselben 1,8 ml aus der Ampulle mit **25 mg/ml** wären **45 mg** – das **Fünffache**.',
        '**Midazolam dazu** (1 mg/ml): Erwachsene und Jugendliche > 50 kg **2 mg** = 2 ml langsam i.v.; über 60 Jahre, < 50 kg oder mit einschränkenden Krankheiten **1 mg**; Kinder > 10 kg 1 mg.',
        '**Wirkung:** Esketamin blockiert den **NMDA-Rezeptor** und entkoppelt die Wahrnehmung. Blutdruck und Puls **steigen**. Morphin aktiviert dagegen den **µ-Rezeptor**, Blutdruck und Puls können **fallen**. Die Atmung können beide dämpfen, Morphin stärker.',
        '**Keine Anwendung (SAA):** ACS / Herzinfarkt, dekompensierte Herzinsuffizienz, RR **> 180/100 mmHg**, gesteigerter Hirndruck, Schwangerschaft, Sopor / Koma, Vergiftung mit Alkohol, Opioiden oder psychoaktiven Stoffen, unbehandelte Hyperthyreose, Theophyllin, < 10 kg.',
        '**Typisch und kein Alarm:** abwesender Blick, Doppelbilder, Augenzittern, Speichelfluss, schnellerer Puls → ruhige Umgebung, wenig Licht und Lärm, Angehörige aufklären, Speichel absaugen.',
        '**Alarm:** Schnarchen, langsame Atmung, SpO₂ fällt → Atemweg freimachen, ansprechen, Sauerstoff, Beutel-Masken-Beatmung, Notarzt. **Naloxon hilft nicht** (kein Opioid); Flumazenil gegen Midazolam ist ärztliche Maßnahme.'
      ], q: 'SAA/BPR 2025, PDF-S. 50, 61, 62, 64; Themenfeld-9-Kompendium, PDF-S. 9–11' },
      { t: 'Schmerztherapie beim Kind: rechnen nach SAA', p: [
        '**Zuerst ohne Medikamente:** Bezugsperson, altersgerecht erklären, ablenken, Arm oder Bein ruhigstellen und lagern, bei Trauma vorsichtig kühlen. Notarzt früh hinzuziehen (BPR).',
        '**Paracetamol:** 15–50 kg **15 mg/kg** als Kurzinfusion über 15 Minuten. Beispiel **28 kg**: 420 mg = 42 ml (10 mg/ml); aus der 50-ml-Flasche vorher **8 ml verwerfen**. Rektal: 7–12 kg 125 mg, 13–25 kg 250 mg, 26–43 kg 500 mg.',
        '**Esketamin nasal** (ab 10 kg): **1 mg/kg**. Beispiel 28 kg: 28 mg = **1,12 ml mit 25 mg/ml**, also 0,56 ml je Nasenloch. Mit 5 mg/ml wären es 5,6 ml – zu viel (höchstens 1 ml je Nasenloch).',
        '**Opioide erst ab 21 kg** (etwa 6 Jahre). Morphin i.v. **0,05 mg/kg** alle 3–4 Minuten: bei 28 kg 1,4 mg. Fentanyl nasal 2 µg/kg. Gefahr: **Atemdepression** → überwachen, Beatmungsbeutel bereit.',
        '**Gegen Zehnerpotenz-Fehler:** Gewicht laut nennen und aufschreiben, Tabelle oder Rechner nutzen, zweite Person rechnet selbst nach, Wirkstoff, Konzentration, mg und ml laut wiederholen, kleine beschriftete Spritzen.',
        '**Einwilligung:** Kinder unter 14 Jahren gelten als nicht einwilligungsfähig (Anhaltswert BPR), es entscheiden die **Sorgeberechtigten**, auch mündlich am Telefon. Erklären: Grund, Nutzen, Risiken, Alternativen. Nicht erreichbar: nach dem mutmaßlichen Willen behandeln und dokumentieren. Das Kind altersgerecht einbeziehen.'
      ], q: 'SAA/BPR 2025, PDF-S. 14–16, 38, 50–51, 62, 65, 104–105; Themenfeld-8-Kompendium, PDF-S. 7–8' },
      { t: 'Butylscopolamin und Dimenhydrinat', p: [
        '**Butylscopolamin** besetzt den **Muskarinrezeptor (M3)** und verdrängt **Acetylcholin**: Die glatte Muskulatur von Darm und Gallenwegen entspannt sich. Als quartäre Verbindung kommt es nicht ins Gehirn, Atropin schon.',
        '**Dosis (SAA):** 0,3 mg/kg langsam i.v., höchstens **20 mg** (1 Ampulle = 1 ml). Ab etwa 67 kg ist die Höchstdosis mit der ersten Gabe erreicht, dann keine Wiederholung. Bei Nierenkoliken nicht mehr angezeigt.',
        '**Keine Anwendung:** schneller Puls, Engwinkelglaukom, Ileus, Engstelle im Magen-Darm-Trakt, Myasthenia gravis, Schwangerschaft und Stillzeit, < 12 Jahre.',
        '**Unerwünscht** (Parasympathikus gehemmt): schneller Puls, weite Pupille und unscharfes Sehen, trockener Mund, erschwertes Wasserlassen, Verstopfung.',
        '**Dimenhydrinat** gegen Übelkeit: Erwachsene und ab 14 Jahren 62 mg langsam i.v. **Keine Anwendung:** Long-QT-Syndrom, Engwinkelglaukom, Krampfanfälle, akute Bronchialobstruktion, Phäochromozytom, Porphyrie, MAO-Hemmer. Alternative: Oberkörper hoch, frische Luft, Schmerz behandeln, Opioid langsam geben.'
      ], q: 'SAA/BPR 2025, PDF-S. 46, 47, 62; Themenfeld-9-Kompendium, PDF-S. 5–6; Retten – Notfallsanitäter, Kap. 21' },
      { t: 'Die Wirkstoffe im Vergleich', tab: [
        ['Wirkstoff', 'Wirkprinzip', 'Prüfungsrelevante Besonderheit (SAA)'],
        ['Paracetamol', 'zentrale COX-Hemmung, antipyretisch, keine Gerinnungshemmung', '> 50 kg 1.000 mg als Kurzinfusion über 15 min, keine Repetition; KI Leberschaden, G6PD-Mangel; > 6 h Abstand'],
        ['Ibuprofen', 'COX-Hemmer (antiphlogistisch)', '600 mg i.v. erst ab 18 J.; KI u.a. ACS, Schwangerschaft, schwere Dehydratation; < 6 Mon. / 7 kg nicht'],
        ['Butylscopolamin', 'quartäres Parasympatholytikum (Spasmolyse)', '0,3 mg/kgKG langsam i.v., max. 20 mg; < 12 J. nicht'],
        ['Esketamin', 'nicht-kompetitiver NMDA-Antagonist', 'i.v. 0,125 mg/kgKG, max. 0,25 mg/kgKG; i.v. mit Midazolam kombinieren; Ampullen 5 und 25 mg/ml!'],
        ['Morphin (BtM)', 'reiner µ-Agonist, Vor- und Nachlastsenkung', '2 mg alle 3–4 min, max. 10 mg; < 21 kgKG nicht'],
        ['Fentanyl (BtM)', 'µ-Agonist', '50-µg-Schritte alle 3–4 min, max. 2 µg/kgKG; KI Schwangerschaft; < 21 kgKG nicht'],
        ['Nalbuphin (kein BtM)', 'κ-Agonist, partieller µ-Antagonist, Ceiling-Effekt', 'KI Dauertherapie mit µ-Agonisten / Methadon-Substitution → Entzug'],
        ['Naloxon', 'kompetitiver Opioidantagonist', '0,4 mg + 3 ml NaCl 0,9 % = 0,1 mg/ml; 0,1 mg alle 2 min; kurze Wirkdauer → Re-Narkotisierung']
      ], q: 'SAA/BPR 2025, PDF-S. 46, 50–51, 57, 61–65; Themenfeld-9-Kompendium, PDF-S. 9–11' }
    ],
    merke: [
      'NRS ≥ 3 Nicht-Opioid, NRS ≥ 6 Opioid oder Esketamin / Midazolam, NRS ≥ 9 stark wirksam zuerst.',
      'Esketamin i.v. nie ohne Midazolam-Kombination planen: Erwachsene > 50 kg 2 mg, > 60 J. / < 50 kg / Vorerkrankung / Kind > 10 kg 1 mg.',
      'Esketamin gibt es als 5 mg/ml und 25 mg/ml – Verwechslung = 5-fache Dosis.',
      'Morphin, Fentanyl und Nalbuphin: keine Anwendung unter 21 kgKG (ca. 6 J.).',
      'Naloxon wirkt kürzer als viele Opioide – nach Naloxon immer weiter überwachen und transportieren.'
    ],
    fallen: [
      'Nalbuphin bei Patienten mit Fentanylpflaster, Opioid-Dauertherapie oder Methadon-Substitution – SAA-KI, löst ein akutes Entzugssyndrom aus.',
      'Esketamin beim ACS oder bei RR > 180/100 – beides SAA-KI; beim nichttraumatischen Brustschmerz ist das Opioid vorgesehen.',
      'Analgesie beim akuten Abdomen „wegen der Diagnostik“ zurückhalten – obsolet, BPR sieht ab NRS ≥ 6 ein Opioid vor.',
      'Naloxon unverdünnt als Bolus „bis wach“ – SAA: verdünnt auf 0,1 mg/ml, 0,1 mg alle 2 min titrieren, Ziel ausreichende Spontanatmung und Schutzreflexe, nicht volles Erwachen.'
    ],
    abw: [
      { gilt: 'SAA: fortgesetzte Überwachung **zwingend**; eine feste Stundenzahl nennt die SAA nicht.', lb: '„mindestens 6 h stationär nach Naloxon“' }
    ],
    links: [['algo', 'schmerzen'], ['med', 'paracetamol'], ['med', 'ibuprofen'], ['med', 'butylscopolamin'], ['med', 'esketamin'], ['med', 'midazolam'], ['med', 'morphin'], ['med', 'fentanyl'], ['med', 'nalbuphin'], ['med', 'naloxon'], ['med', 'dimenhydrinat'], ['fall', 'trauma'], ['fall', 'kolik'], ['fall', 'opioid'], ['fall', 'stemi'], ['inv', 'nasal']],
    quellen: ['Themenfeld-9-Kompendium, PDF-S. 8–11 und 24–25', 'SAA/BPR 2025, PDF-S. 8–9, 42, 46, 50–51, 57, 61–65, 104']
  },
  {
    sub: 'tf9-saa', stand: '29.12.2026',
    kurz: 'Die 29 SAA-Medikamente nach Einsatzgebieten geordnet, mit den Querschnittsfallen der Prüfung: **Konzentrationen**, **Altersgrenzen**, **Inkompatibilitäten** und die häufigsten **falschen Kompendium- / Lehrbuchwerte**. Einzeldosen stehen im Medikamente-Tab (Dosisrechner) – hier geht es um den Überblick.',
    abschnitte: [
      { t: 'Aufbau einer SAA-Medikamentenseite', p: [
        'Indikation → **Kontraindikationen** (absolut für NotSan ohne NA) → Vorsicht → **Altersgrenze** („keine Anwendung bei …“) → Durchführung / Dosierung → UAW / Überdosierung → Besonderheiten → zugehörige BPR',
        'Vor jeder Gabe Standardvorgehen Medikamentengabe mit 6-R-Regel (SAA PDF-S. 41)',
        'Bei Abweichungen zwischen Lehrbuch / Kompendium und SAA gilt die **SAA/BPR 2025**'
      ], q: 'SAA/BPR 2025, PDF-S. 41–71' },
      { t: 'Einsatzgebiete', tab: [
        ['Gebiet', 'SAA-Medikamente'],
        ['Reanimation / Rhythmus', 'Epinephrin, Amiodaron (Alternative Lidocain), Atropin, Metoprolol'],
        ['ACS / Kreislauf / Gefäße', 'ASS, Heparin, Glyceroltrinitrat, Morphin, Urapidil, Furosemid, VEL'],
        ['Atmung / Anaphylaxie', 'Sauerstoff, Salbutamol, Ipratropiumbromid, Epinephrin (i.m. / inhalativ), Prednisolon, Dimetinden'],
        ['Neurologie / Metabolik', 'Midazolam, Glucose, Glucagon'],
        ['Schmerz / Übelkeit', 'Paracetamol, Ibuprofen, Butylscopolamin, Esketamin, Fentanyl, Morphin, Nalbuphin, Dimenhydrinat'],
        ['Trauma / Antidot', 'Tranexamsäure; Naloxon']
      ], q: 'SAA/BPR 2025, PDF-S. 43–71; Themenfeld-9-Kompendium, PDF-S. 1–4' },
      { t: 'Konzentrationen – Verwechslungsgefahr', tab: [
        ['Wirkstoff', 'Ampullen laut SAA', 'Falle'],
        ['Esketamin', '5 mg/ml (25 mg / 5 ml) und 25 mg/ml (50 mg / 2 ml, 250 mg / 10 ml)', '5-fache Überdosierung'],
        ['Midazolam', '1 mg/ml (i.v.) und 5 mg/ml (i.n. / i.m.)', 'nasal immer die hohe Konzentration (kleines Volumen)'],
        ['Heparin', '25.000 I.E./ml (5.000 I.E. / 0,2 ml) und 5.000 I.E./ml (25.000 I.E. / 5 ml, 5.000 I.E. / 1 ml)', 'Ampullenstärke doppelt prüfen'],
        ['Morphin', '10 mg/ml und 20 mg/ml', 'auf 2-mg-Schritte verdünnen'],
        ['Atropin', '0,5 mg/ml oder 1 mg/ml', 'Einzeldosis 0,5 mg'],
        ['Naloxon', '0,4 mg/ml → mit 3 ml NaCl auf 0,1 mg/ml', 'titrieren statt Bolus']
      ], q: 'SAA/BPR 2025, PDF-S. 45, 50, 56, 61–62, 64' },
      { t: 'Altersgrenzen („keine Anwendung bei …“)', tab: [
        ['Grenze', 'Wirkstoffe'],
        ['< 3 Monate', 'Midazolam (Analgosedierung erst ab 10 kgKG)'],
        ['< 3 Jahre', 'Amiodaron (→ Lidocain)'],
        ['< 4 Jahre', 'Salbutamol; Glucagon nasal erst ab 4 J.'],
        ['< 6 Monate / 7 kg', 'Ibuprofen'],
        ['< 6 Jahre', 'Ipratropiumbromid, Tranexamsäure'],
        ['< 10 kgKG (ca. 12 Monate)', 'Esketamin'],
        ['< 21 kgKG (ca. 6 Jahre)', 'Morphin, Fentanyl, Nalbuphin'],
        ['< 12 Jahre', 'Butylscopolamin, Dimetinden, Furosemid, Glyceroltrinitrat, Urapidil'],
        ['< 18 Jahre', 'Atropin, ASS, Metoprolol; Ibuprofen i.v. erst ab 18 J.']
      ], q: 'SAA/BPR 2025, PDF-S. 43–71 (jeweils „Altersgrenze“)' },
      { t: 'Querschnittsfallen aus Block 3 und 4', p: [
        '**Aortensyndrom** als ACS-Mimic: ASS und Heparin sind kontraindiziert → vor antithrombotischer Gabe RR an beiden Armen; Urapidil ab RRsyst > 140 mmHg (der höhere Wert zählt), Ziel 100–120 mmHg systolisch',
        '**Rechtsherzinfarkt**: Glyceroltrinitrat senkt die Vorlast → schwere Hypotonie',
        '**Atropin wirkungslos** (AV-Block II° Mobitz / III° mit breitem QRS) → keine weitere Gabe, Wechsel auf Epinephrin (SAA: 1 mg auf 100 ml, 5 µg-Bolus jede Minute oder Perfusor 30 ml/h)',
        '**Epinephrin** nicht mit NaHCO₃ über denselben Zugang; Amiodaron-Perfusor in Glucose 5 %',
        '**Midazolam** beim primär hypoxischen Krampfanfall kontraindiziert (Ursache Hypoxie behandeln)',
        '**Urapidil** in der Schwangerschaft (Präeklampsie) SAA-KI → Notarzt'
      ], q: 'Themenfeld-9-Kompendium, PDF-S. 12–18; SAA/BPR 2025, PDF-S. 44–45, 49, 61, 70' }
    ],
    merke: [
      'Dosen immer aus der SAA bzw. dem Dosisrechner – Kompendium und Lehrbücher weichen ab.',
      'Zwei Konzentrationen bei Esketamin, Midazolam, Heparin und Morphin: vor dem Aufziehen laut vorlesen (Read-back).',
      'Altersgrenzen-Merkreihe: Amiodaron < 3 J., Salbutamol < 4 J., Ipratropium / TXA < 6 J., Opioide < 21 kg, Urapidil / GTN / Furosemid / Dimetinden / Butylscopolamin < 12 J., Atropin / ASS / Metoprolol < 18 J.',
      'Kind: Glucose 0,2 g/kgKG, VEL 10 ml/kgKG (≤ 12 J.).',
      'Tranexamsäure nur beim Trauma, ≤ 3 h, KI Schwangerschaft.'
    ],
    fallen: [
      'Kompendium-Werte übernehmen: Urapidil „< 6 J.“ (SAA < 12 J.), Glucose Kind „0,5–1 g/kg“ (SAA 0,2 g/kg), VEL Kind „20 ml/kg“ (SAA 10 ml/kg).',
      'Epinephrin bei Bradykardie als „2–10 µg/min“ angeben – die SAA beschreibt 1 mg auf 100 ml, 5 µg jede Minute oder 30 ml/h per Perfusor.',
      'Epinephrin in der Reanimation „alle 3–5 min“ – nach SAA/ALS alle 4 min.',
      'Tranexamsäure bei postpartaler Blutung als NotSan-Indikation nennen – SAA-Indikation ist nur Trauma; Schwangerschaft ist KI.',
      'Dimenhydrinat beim Kind nach kg dosieren – SAA: 6–14 J. 40 mg, < 6 J. 40 mg rektal (nicht < 1 J. rektal).'
    ],
    links: [['algo', 'als'], ['algo', 'pls'], ['fall', 'anaphylaxie'], ['fall', 'asthma'], ['fall', 'hypo'], ['fall', 'krampf'], ['fall', 'lungenoedem'], ['fall', 'aorta'], ['fall', 'brady'], ['fall', 'stemi'], ['mega', 'vf']],
    quellen: ['SAA/BPR 2025, PDF-S. 41–71', 'Themenfeld-9-Kompendium, PDF-S. 1–4 und 12–18']
  },
  {
    sub: 'tf9-inv', stand: '29.12.2026',
    kurz: 'Die vier Applikationswege des NotSan nach SAA: **i.v.**, **i.o.**, **i.m.** und **intranasal** – Indikationen, absolute Kontraindikationen, Technik und Erfolgskontrolle, eingebettet in das **Standardvorgehen bei invasiven Maßnahmen**.',
    abschnitte: [
      { t: 'Standardvorgehen bei invasiven Maßnahmen (SAA)', p: [
        'Geplante Maßnahme → **Indikation** bestätigt? → **Kontraindikationen** ausgeschlossen? → **Aufklärung** → **Einwilligung**',
        'Liegt eine Kontraindikation vor: **Alternative laut BPR** nutzen. Gibt es keine Alternative, fehlt die Indikation oder die Einwilligung: **Abbruch**, dokumentieren',
        'Durchführung → erfolgreich? (nein: Gegenmaßnahmen, Gründe bedenken und dokumentieren, **Indikation neu prüfen**) → Verlaufskontrolle → **Dokumentation**',
        'Aufklärungsumfang nach Dringlichkeit; Einwilligung nach geäußertem oder mutmaßlichem Willen; **kein schriftliches Einverständnis** nötig, Dokumentation im Einsatzprotokoll Pflicht',
        'Jede invasive Maßnahme ist rechtlich eine Körperverletzung – gerechtfertigt durch Indikation + wirksame Einwilligung'
      ], q: 'SAA/BPR 2025, PDF-S. 20; Themenfeld-9-Kompendium, PDF-S. 19' },
      { t: 'Die vier Wege im Vergleich', tab: [
        ['Weg', 'Indikation (SAA)', 'Absolute KI (SAA)', 'Ort / Material'],
        ['i.v.', 'Infusion oder (zu erwartende) i.v.-Medikation', 'Infektion an der Punktionsstelle, Dialyse-Shunt / Z.n. axillärer Lymphknotenentfernung, paretische oder verletzte Extremität', 'peripher nach zentral, Ellenbeuge möglichst meiden'],
        ['i.o.', 'Kreislaufstillstand; lebensbedrohlich + zwingend parenteral + i.v. unmöglich', 'Fraktur der Tibia, Vorversuch am selben Knochen, Infektion / Endoprothese / Implantat, massive Weichteilschäden', 'proximale Tibia medial der Tuberositas tibiae'],
        ['i.m.', 'Epinephrin (Anaphylaxie), Glucagon, Opioide / Esketamin, Midazolam (Krampf)', 'Kreislaufstillstand / Schock anderer Genese, Infektion oder Minderdurchblutung, paretische / verletzte Extremität, Antikoagulation / Blutungsneigung', 'mittleres Drittel lateraler Oberschenkel (ggf. Oberarm); 18–22 G, 25–70 mm'],
        ['intranasal', 'Status epilepticus, Schmerz, Hypoglykämie (Glucagon)', 'Nasenverletzung, Nasenbluten, übermäßige Schleimbildung', 'Zerstäuber (MAD), höchste Konzentration, max. 1 ml pro Nasenloch']
      ], q: 'SAA/BPR 2025, PDF-S. 21, 22, 37, 38' },
      { t: 'i.v.-Zugang – Kanülen', tab: [
        ['Gauge', 'Farbe', 'Durchfluss (ml/min, SAA)'],
        ['14 G', 'orange', '343'],
        ['16 G', 'grau', '196'],
        ['17 G', 'weiß', '128'],
        ['18 G', 'grün', '96'],
        ['20 G', 'rosa', '61'],
        ['22 G', 'blau', '36'],
        ['24 G', 'gelb', '22']
      ], q: 'SAA/BPR 2025, PDF-S. 21 (Durchfluss); Farben: Grundlagenwissen (nicht in deinen Quellen)' },
      { t: 'Venenzugang Schritt für Schritt (SAA)', p: [
        '**Stelle suchen**: von der Hand Richtung Körper, Ellenbeuge möglichst meiden. So bleibt nach einem Fehlversuch weiter oben noch eine Vene.',
        'Haut reinigen und **desinfizieren**, Vene **stauen**, erneut desinfizieren, Einwirkzeit abwarten (Lehrbuch: mindestens 30 Sekunden, am behaarten Bein 60). Danach die Stelle nicht mehr berühren.',
        '**Punktieren**, bis Blut in der Kammer erscheint. Dann die **Kunststoffkanüle vorschieben**, der Stahlmandrin bleibt dabei liegen.',
        '**Stauung lösen**, Mandrin herausziehen und sofort in den **stichfesten Behälter**, nie in die Kappe zurückstecken.',
        'Infusion anschließen oder Probeinjektion, **fixieren**, dokumentieren.'
      ], q: 'SAA i.v.-Zugang, SAA/BPR 2025 S. 21; Einwirkzeit: Notfallsanitäter – Retten, PDF-S. 516–517; Kanülen entsorgen: TRBA 250 (11/2025) Nr. 4.2.5' },
      { t: 'Liegt der Zugang richtig?', tab: [['Befund', 'Bedeutung', 'Was du tust'],
        ['Infusion läuft frei, keine Schwellung, Rücklaufprobe positiv', 'Kanüle liegt in der Vene', 'nutzen, weiter beobachten'],
        ['Schwellung, Schmerz, Infusion läuft langsam', '**Paravasat**: Flüssigkeit läuft ins Gewebe', 'sofort stoppen, nichts mehr spritzen, Kanüle entfernen, abdrücken, neu punktieren (anderer Arm oder weiter oben)'],
        ['hellrotes Blut, das pulsiert', '**Arterie** getroffen', 'Kanüle nicht nutzen, entfernen, mehrere Minuten fest drücken'],
        ['stechender Schmerz, Kribbeln in der Hand', '**Nerv** gereizt', 'Nadel sofort zurück, andere Stelle, dokumentieren']
      ], p: [
        'Ein Paravasat ist bei manchen Mitteln gefährlich, z. B. bei hochprozentiger Glucose: Gewebe kann absterben.'
      ], q: 'SAA i.v.-Zugang, SAA/BPR 2025 S. 21; SAA Glucose S. 54; arterielle Punktion, Nervenreizung: Grundlagenwissen' },
      { t: 'Infusionsdauer berechnen', p: [
        '**Dauer = Volumen ÷ Durchfluss.** Beispiel 1.000 ml: über 14 G (343 ml/min) etwa 3 Minuten, über 22 G (36 ml/min) etwa 28 Minuten.',
        'Diese Werte gelten im Labor mit frei laufender Flüssigkeit. Beim Patienten dauert es **länger** (Gegendruck der Vene, Höhe des Beutels, Schlauch).',
        'Für schnellen Durchfluss: **kurz und dick**. Deshalb bei großem Blutverlust eine möglichst große Kanüle oder zwei Zugänge.'
      ], q: 'SAA i.v.-Zugang, SAA/BPR 2025 S. 21 (Durchflussraten); Rechenweg: Grundlagenwissen' },
      { t: 'i.o.-Zugang', p: [
        'Physiologie: metaphysärer Markraum mit weiten Sinusoiden, Abfluss über Emissarvenen; kollabiert im Schock nicht → **Dosis wie i.v.**',
        'Wann: ALS – i.v. nach **zwei Versuchen** nicht möglich oder primär ohne Erfolgsaussicht; PLS – nach zwei Versuchen in **höchstens 5 min**; NLS – **primärer** rettungsdienstlicher Zugang',
        'Ablauf (SAA): reinigen / desinfizieren, Verlängerung + Dreiwegehahn entlüften, senkrecht bis Knochenkontakt, einbohren bis Widerstandsverlust, fixieren, Trokar entfernen, Aspiration, **keine Lidocaingabe durch NotSan**, mit **ca. 10 ml** kristalloider Lösung spülen, Infusion anschließen',
        'EZ-IO-Nadeln (Lehrbuch): rosa 15 mm (3–39 kg), blau 25 mm (≥ 40 kg), gelb 45 mm (Adipositas / Humerus)',
        'Komplikationen: Paravasat / Kompartmentsyndrom (Gegenkortikalis durchbohrt, Dislokation) → Wade regelmäßig tasten; zweiter Versuch nie am selben Knochen'
      ], q: 'SAA/BPR 2025, PDF-S. 22, 86, 88, 92; Themenfeld-9-Kompendium, PDF-S. 19–20' },
      { t: 'i.m. und intranasal – Technik', p: [
        '**i.m.**: Haut spannen, Muskel locker, senkrecht einstechen, langsam injizieren (bei Knochenkontakt etwas zurückziehen), rasch herausziehen, steril komprimieren',
        'i.m. bei Antikoagulation → Muskelhämatom; im Schock anderer Genese keine zuverlässige Resorption – **Epinephrin bei Anaphylaxie bleibt i.m.**',
        '**i.n.**: höchstkonzentrierte Lösung, kleinstes Volumen, MAD auf Luer-Lock, Luft eliminieren, Hinterkopf halten, zügig sprühen (Stempel nach oben / zur Seite)',
        'Mehr als **1 ml pro Nasenloch** läuft in den Rachen, wird geschluckt und unterliegt dem First-Pass-Effekt → Wirkverlust; über Brennen aufklären',
        'Beispiel: Midazolam 10 mg (5 mg/ml) = 2 ml → **1 ml je Nasenloch**'
      ], q: 'SAA/BPR 2025, PDF-S. 37–38; Themenfeld-9-Kompendium, PDF-S. 20–21' },
      { t: 'Kein Zugang möglich: Welcher Weg passt?', tab: [['Weg', 'Vorteil', 'Grenze'],
        ['i.v.', 'wirkt am schnellsten, gut zu steuern', 'braucht eine Vene und einen ruhigen Arm'],
        ['i.m.', 'schnell gemacht, auch beim zuckenden Patienten', 'nicht bei Gerinnungshemmern oder Schock (Ausnahme: Epinephrin bei Anaphylaxie)'],
        ['nasal', 'keine Nadel, keine Stichgefahr', 'nicht bei Nasenbluten, Verletzung, viel Schleim; höchstens 1 ml pro Nasenloch'],
        ['bukkal (Wangentasche)', 'keine Nadel, auch bei Nasenbluten', 'ein Teil kann geschluckt werden oder herauslaufen'],
        ['i.o.', 'gelingt auch bei leeren Venen, Dosis wie i.v.', 'nur bei Lebensgefahr, wenn ein Zugang zwingend ist']
      ], p: [
        '**Midazolam beim Krampfanfall, Erwachsene (SAA):** 0,1 mg/kg i.v. **oder** 10 mg i.m. **oder** 10 mg nasal **oder** 10 mg bukkal. Einmal wiederholen, höchstens 20 mg.',
        '**Konzentration beachten:** 1 mg/ml ist für die Vene, 5 mg/ml für nasal und i.m.',
        'Danach überwachen: **Atmung**, SpO₂, Bewusstsein, Blutdruck. Beatmungsbeutel bereitlegen, Blutzucker messen.'
      ], q: 'SAA/BPR 2025 S. 21, 22, 37, 38 und SAA Midazolam S. 61; Vor- und Nachteile: Grundlagenwissen' },
      { t: 'Thoraxentlastung: Ablauf, Erfolg, Fehler (SAA)', p: [
        '**Wann:** Spannungspneumothorax, wenn Kreislauf **und** Atmung rasch schlechter werden. Nicht bei jedem Pneumothorax und nicht „zur Sicherheit“.',
        '**Wo:** 2. Zwischenrippenraum in der Mitte des Schlüsselbeins (Monaldi) **oder** 4. Zwischenrippenraum an der vorderen Achsellinie (Bülau). Kanüle **länger als 8 cm**, möglichst dick.',
        '**Wie:** desinfizieren, Spritze halb mit NaCl füllen und aufsetzen, senkrecht am **Oberrand der Rippe** einstechen, dabei ziehen. Steigen Luftblasen auf, ist der Pleuraspalt erreicht. Kunststoffkanüle vorschieben, Mandrin entfernen, gegen Knicken sichern.',
        '**Warum der Oberrand?** Am Unterrand jeder Rippe laufen Gefäße und Nerv.',
        '**Gefahren:** zu weit innen die A. thoracica interna, zu weit unten Leber oder Milz.',
        '**Erfolg:** Luft entweicht, Blutdruck steigt, Halsvenen fallen zusammen, Atmung und SpO₂ werden besser.',
        '**Wird es wieder schlechter:** Kanüle geknickt, verstopft oder verrutscht. **Zweite Punktion**, ggf. an der anderen Stelle. Die Kanüle überbrückt nur bis zur **Thoraxdrainage** durch den Arzt.'
      ], q: 'SAA Thoraxentlastungspunktion, SAA/BPR 2025 S. 32; Lage der Gefäße: Grundlagenwissen' },
      { t: 'Kardioversion oder Defibrillation?', tab: [['', 'Kardioversion', 'Defibrillation'],
        ['Patient', 'bewusstlos, instabil, **Puls vorhanden**', 'Kreislaufstillstand, **kein Puls**'],
        ['Rhythmus', 'schnelle Tachykardie vom Herzen (keine Sinustachykardie)', 'Kammerflimmern, pulslose Kammertachykardie'],
        ['Modus', '**synchronisiert** auf die R-Zacke', 'nicht synchronisiert'],
        ['Energie Erwachsene', '**150 J**, bis zu zweimal wiederholen', 'nach Angabe des Herstellers'],
        ['Danach', '**Rhythmus und Puls prüfen**', 'sofort 2 Minuten weiterdrücken']
      ], p: [
        'Warum synchronisiert? Ein Schock in die **T-Welle** kann Kammerflimmern auslösen. Das Gerät wartet deshalb auf die nächste R-Zacke, der Schock kommt mit kurzer Verzögerung: Taste gedrückt halten.',
        'Nach jedem Schock prüfen, ob der **Sync-Modus noch an ist**; manche Geräte schalten ihn aus.',
        'Wird der Patient pulslos: **BPR Reanimation**, Sync aus (ohne R-Zacke löst das Gerät nicht aus), defibrillieren.',
        '**Sicherheit bei jedem Schock:** laut warnen, niemand berührt Patient oder Trage. Sauerstoff mit Abstand ablegen. Brustkorb trocken, Elektroden dicht auf haarfreie Haut, Abstand zu einem implantierten Schrittmacher oder ICD.'
      ], q: 'SAA Kardioversion S. 34, SAA Manuelle Defibrillation S. 33, SAA Externe Schrittmacheranlage S. 35 (SAA/BPR 2025); T-Welle, Sync-Modus nach dem Schock: Grundlagenwissen' }
    ],
    merke: [
      'Standardvorgehen: Indikation – KI – Aufklärung – Einwilligung – Durchführung – Erfolg – Verlauf – Dokumentation.',
      'i.o. am Erwachsenen: proximale Tibia medial der Tuberositas tibiae, kein Lidocain durch NotSan, ca. 10 ml spülen.',
      'Nach misslungenem i.o.-Versuch nie denselben Knochen erneut punktieren.',
      'i.m.-KI: Kreislaufstillstand / Schock anderer Genese, Infektion / Minderdurchblutung, verletzte / paretische Extremität, Antikoagulation.',
      'Intranasal: max. 1 ml pro Nasenloch, höchste Konzentration.'
    ],
    fallen: [
      'i.v.-Zugang am Shunt-Arm oder am Arm nach axillärer Lymphknotenentfernung – SAA-KI; bei beiden Armen betroffen → i.o.',
      'i.m.-Injektion bei einem Patienten unter NOAK / Marcumar – SAA-KI (Blutungsneigung).',
      'Lidocain vor i.o.-Infusion beim wachen Patienten durch den NotSan – SAA: keine Lidocaingabe durch NotSan.'
    ],
    abw: [
      { gilt: 'SAA/ALS: i.o. **nach zwei Versuchen**; PLS: zwei Versuche in höchstens 5 min.', lb: '„i.o. nach 90–120 s bzw. 2–3 Versuchen“' }
    ],
    links: [['inv', 'standard'], ['inv', 'iv'], ['inv', 'io'], ['inv', 'im'], ['inv', 'nasal'], ['algo', 'als'], ['algo', 'pls'], ['algo', 'nls'], ['med', 'adre'], ['med', 'midazolam'], ['med', 'glucagon'], ['fall', 'anaphylaxie'], ['fall', 'krampf'], ['fall', 'hypo'], ['mega', 'kind']],
    quellen: ['SAA/BPR 2025, PDF-S. 20–22, 37–38, 86, 88, 92', 'Themenfeld-9-Kompendium, PDF-S. 19–21 und 29–30']
  },
  {
    sub: 'tf9-gerin', stand: '23.12.2026',
    kurz: 'Wie Blutstillung funktioniert (**primäre** und **sekundäre Hämostase**, **Fibrinolyse**), wo ASS, Heparin, Tranexamsäure, Vitamin-K-Antagonisten und DOAK angreifen – und welche **Dauermedikation** im Einsatz gefährlich wird (Antikoagulanzien, Antidiabetika, CYP-Interaktionen). Grundlage für die SAA-Kontraindikationen von ASS, Heparin und Tranexamsäure.',
    abschnitte: [
      { t: 'Thrombozyten und primäre Hämostase', p: [
        'Thrombozyten: **kernlose** Zellfragmente aus den Megakaryozyten des Knochenmarks, Normwert **150.000–400.000/µl**, Lebensdauer etwa **5–12 Tage**, Abbau in Milz und Leber. Ohne Zellkern können sie **keine Enzyme neu bilden**.',
        '1. **Vaskuläre Phase** (Sekunden): Vasokonstriktion, die Durchblutung im verletzten Gefäß sinkt.',
        '2. **Adhäsion:** Das verletzte Endothel legt **Kollagen** frei; der **von-Willebrand-Faktor** verbindet Kollagen mit dem **GPIb-Rezeptor** der Thrombozyten.',
        '3. **Aktivierung:** Formwandel mit Pseudopodien; Freisetzung von **ADP** (aus den δ-Granula, bindet an **P2Y12**), Thromboxan A2 und Serotonin – positive Rückkopplung.',
        '4. **Aggregation:** Der Fibrinogenrezeptor **GPIIb/IIIa** wird aktiv, Fibrinogen vernetzt die Plättchen zum **weißen Thrombus** (Blutungszeit 1–3 min).'
      ], q: 'Modul Hämostase & Notfallpharmakologie, Block 1; COX-1 in Thrombozyten (Lernzusammenfassung)' },
      { t: 'COX-1, Thromboxan A2 und ASS', p: [
        'Reaktionskette: Membranphospholipide → (**Phospholipase A2**) Arachidonsäure → (**COX-1**) Prostaglandin H2 → (**Thromboxansynthase**) **Thromboxan A2**.',
        'COX-1 ist in Thrombozyten **dauerhaft vorhanden** (konstitutiv) – es wird bei einer Verletzung nicht erst gebildet.',
        '**ASS hemmt COX-1 irreversibel** (Acetylierung) → weniger Thromboxan A2 → weniger Aggregation. Weil Thrombozyten keinen Zellkern haben, hält die Hemmung für ihre ganze Lebensdauer an (Wirkung etwa **7–10 Tage** bis zur Neubildung).'
      ], tab: [['', 'Thromboxan A2', 'Prostacyclin (PGI2)'],
        ['Herkunft', 'aktivierte Thrombozyten', 'intaktes Endothel'],
        ['Thrombozyten', 'Aggregation ↑', 'Aggregation ↓'],
        ['Gefäße', 'Vasokonstriktion', 'Vasodilatation']
      ], q: 'COX-1 in Thrombozyten (Lernzusammenfassung), S. 1–2; SAA/BPR 2025, PDF-S. 43 (SAA ASS)' },
      { t: 'Sekundäre Hämostase – die Gerinnungskaskade', p: [
        '**Extrinsischer Weg** (Hauptweg in vivo, Sekunden): Gewebsfaktor (**Tissue Factor, Faktor III**) + **Faktor VIIa** + Ca²⁺ aktivieren Faktor X.',
        '**Intrinsischer Weg** (Minuten): Kontaktaktivierung von **Faktor XII** → XI → IX; IXa + VIIIa aktivieren ebenfalls Faktor X.',
        '**Gemeinsame Endstrecke:** **Xa + Va** (Prothrombinase) spalten Prothrombin (II) zu **Thrombin (IIa)**; Thrombin macht aus **Fibrinogen Fibrin**, **Faktor XIIIa** vernetzt es zum stabilen **roten Thrombus**.',
        '**Vitamin-K-abhängig** (Merkzahl **„1972“**): Faktoren **X, IX, VII, II** sowie Protein C und S – Angriffspunkt der Vitamin-K-Antagonisten (Phenprocoumon / Marcumar).',
        '**Calcium (Faktor IV)** ist für die Komplexe nötig – Citrat / EDTA im Blutröhrchen machen Blut deshalb ungerinnbar.'
      ], q: 'Modul Hämostase & Notfallpharmakologie, Block 2' },
      { t: 'Gegenspieler: Inhibitoren und Fibrinolyse', p: [
        '**Antithrombin III** hemmt vor allem **Thrombin (IIa) und Faktor Xa**; **Heparin** steigert seine Wirkung etwa **1.000-fach**.',
        '**Protein C / Protein S** (Vitamin-K-abhängig) inaktivieren die Faktoren Va und VIIIa; bei **Faktor-V-Leiden** (APC-Resistenz) ist diese Bremse gestört → Thromboserisiko.',
        '**Fibrinolyse:** **tPA** (aus dem Endothel) macht aus Plasminogen **Plasmin**, Plasmin spaltet Fibrin – es entstehen u. a. **D-Dimere**. Fibrinolytika (Alteplase, Tenecteplase) nutzen diesen Weg – **ärztliche Maßnahme**.',
        '**Tranexamsäure** ist ein Lysin-Analogon: Sie verhindert die Bindung von Plasminogen an Fibrin und **hemmt so die Fibrinolyse** – nach SAA nur bei Blutung nach schwerem Trauma im hämorrhagischen Schock (15 mg/kgKG, max. 1.000 mg über 15 min).'
      ], q: 'Modul Hämostase & Notfallpharmakologie, Block 2; SAA/BPR 2025 (SAA Tranexamsäure, Heparin)' },
      { t: 'Antikoagulanzien und Antidote – Überblick', tab: [['Wirkstoff', 'Angriffspunkt', 'Bedeutung im Einsatz'],
        ['ASS', 'COX-1 irreversibel → Thromboxan A2 ↓', 'SAA ASS: nur ACS, 250 mg i.v., durch NotSan erst ab 18 J.; KI u. a. innere Blutung, V.a. Aortensyndrom, Blutungsneigung'],
        ['Heparin (UFH)', 'Antithrombin III ↑ → IIa und Xa ↓', 'SAA Heparin: ACS, LAE, arterieller Verschluss, 5.000 I.E.; KI u. a. Antikoagulation im therapeutischen Bereich (Ausnahme BPR ACS)'],
        ['Phenprocoumon (Marcumar)', 'Vitamin-K-Antagonist → II, VII, IX, X ↓', 'Marcumar-Ausweis / INR erfragen; Antidot (Klinik): PPSB + Vitamin K'],
        ['Rivaroxaban, Apixaban, Edoxaban', 'direkte Faktor-Xa-Hemmer (DOAK)', 'Antidot (Klinik): Andexanet alfa bzw. PPSB'],
        ['Dabigatran', 'direkter Thrombinhemmer (DOAK)', 'Antidot (Klinik): Idarucizumab'],
        ['Tranexamsäure', 'Hemmung der Fibrinolyse', 'SAA: Trauma mit hämorrhagischem Schock']
      ], q: 'Modul Hämostase & Notfallpharmakologie, Übersicht; Themenabschnitt 3.4, Block 5; SAA/BPR 2025 (SAA ASS, Heparin, Tranexamsäure)' },
      { t: 'Dauermedikation: Wirkung kurz erklärt', tab: [
        ['Gruppe', 'Beispiele', 'Wirkung'],
        ['Direkte Faktor-Xa-Hemmer (DOAK)', 'Apixaban, Rivaroxaban, Edoxaban', 'hemmen Gerinnungsfaktor Xa'],
        ['Betablocker', 'Bisoprolol, Metoprolol', 'blockieren β1-Rezeptoren am Herzen: Puls und Blutdruck sinken'],
        ['Sulfonylharnstoffe', 'Glimepirid, Glibenclamid', 'Bauchspeicheldrüse schüttet mehr Insulin aus → Unterzuckerung möglich'],
        ['Biguanide', 'Metformin', 'Leber bildet weniger Zucker, Gewebe nimmt mehr auf; allein keine Unterzuckerung']
      ], q: 'Retten – Notfallsanitäter, Kap. 21; Modul Hämostase & Notfallpharmakologie, Übersicht' },
      { t: 'Dauermedikation mit Notfallpotenzial', p: [
        '**Antikoagulanzien** (OAK, ASS + P2Y12-Hemmer, Triple-Therapie): schon nach Bagatelltrauma **ICB** oder schwere Blutung möglich – Wirkstoff und **letzte Einnahme** erfragen und an die Klinik (mit CT) weitergeben, GCS und Pupillen wiederholt prüfen. Tranexamsäure wird bei alleiniger Kopfverletzung laut SAA nicht empfohlen.',
        '**Betablocker / Calciumantagonisten** verhindern den kompensatorischen Pulsanstieg bzw. die Vasokonstriktion – ein normaler Puls schließt einen Schock dann nicht aus. Auch Herzrasen und Zittern bei einer **Unterzuckerung** können fehlen.',
        '**Metformin:** bei Exsikkose, Sepsis, Hypoxie oder Niereninsuffizienz **Laktatazidose** (Kußmaul-Atmung ohne Acetongeruch, Schock unabhängig vom BZ). Grund: Bei Flüssigkeitsmangel arbeiten die Nieren schlechter, Metformin sammelt sich an.',
        '**Sulfonylharnstoffe** (Glibenclamid, Glimepirid): lang wirksam, **Hypoglykämie kann über 24 h und länger wiederkehren** → nach Glucose trotzdem Transport; bei Kleinkindern kann schon eine Tablette gefährlich sein.',
        '**SGLT2-Hemmer** (-gliflozin): **euglykämische Ketoazidose** – Kußmaul-Atmung und Azidose bei nur mäßig erhöhtem BZ (< 250 mg/dl); außerdem Exsikkose durch Glukosurie.',
        '**CYP3A4-Interaktionen:** Hemmer (Amiodaron, Makrolide, Grapefruitsaft) erhöhen Spiegel anderer Medikamente, Induktoren (Carbamazepin, Rifampicin, Johanniskraut) senken sie. **Polypharmazie** = ab 5 Dauermedikamenten.'
      ], q: 'Themenabschnitt 3.4, Block 5–6' },
      { t: 'Kinetik 1. und 0. Ordnung', p: [
        '**1. Ordnung** (die meisten Notfallmedikamente): pro Zeiteinheit wird ein **konstanter Anteil** eliminiert, die Halbwertszeit bleibt gleich; nach **4–5 Halbwertszeiten** ist der Stoff weitgehend ausgeschieden.',
        '**Rechnen:** Nach jeder Halbwertszeit bleibt die Hälfte: 50 % → 25 % → 12,5 % → rund 6 %. Bei 12 Stunden Halbwertszeit sind nach 24 Stunden noch 25 % da, weitgehend ausgeschieden ist der Stoff nach 48–60 Stunden.',
        '**0. Ordnung** (z. B. **Ethanol**): Die abbauenden Enzyme sind gesättigt, pro Zeiteinheit wird nur eine **konstante Menge** abgebaut – lineare Abnahme, hohes Kumulationsrisiko.'
      ], q: 'Themenabschnitt 3.4, Block 1' }
    ],
    merke: [
      'Primäre Hämostase = Thrombozyten (weißer Thrombus), sekundäre Hämostase = Gerinnungskaskade (roter Thrombus mit Fibrin).',
      'ASS hemmt COX-1 irreversibel – kernlose Thrombozyten bilden kein neues Enzym.',
      'Vitamin-K-abhängig: „1972“ = Faktoren X, IX, VII, II.',
      'Heparin wirkt über Antithrombin III (IIa und Xa), DOAK hemmen Xa oder Thrombin direkt.',
      'Tranexamsäure hemmt die Fibrinolyse – nach SAA nur beim Trauma mit hämorrhagischem Schock.',
      'Antidote gegen Antikoagulanzien (PPSB, Vitamin K, Idarucizumab, Andexanet alfa) gibt die Klinik – präklinisch zählt die Anamnese.'
    ],
    fallen: [
      'COX-1 für ein Enzym halten, das erst bei Verletzung gebildet wird – es ist in Thrombozyten dauerhaft vorhanden.',
      'Glauben, ASS wirke nur so lange, wie es im Blut ist – die Hemmung hält bis zur Neubildung der Thrombozyten an.',
      'Unter Betablocker einen normalen Puls als „kein Schock“ deuten.',
      'Euglykämische Ketoazidose übersehen, weil der BZ „nur“ 200 mg/dl beträgt.',
      'Nach Glucose bei Sulfonylharnstoff-Hypoglykämie auf den Transport verzichten.',
      'Die Kompendium-Angabe „Glucose max. 20 %ig“ übernehmen: Maßgeblich ist SAA Glucose (8–10 g); der RTW führt Glucose 10 % (80–100 ml).'
    ],
    links: [['med', 'ass'], ['med', 'heparin'], ['med', 'txa'], ['med', 'glukose'], ['med', 'glucagon'], ['fall', 'stemi'], ['fall', 'lae'], ['fall', 'icb'], ['fall', 'hypo']],
    quellen: ['Modul Hämostase & Notfallpharmakologie (Themenabschnitt-Reihe, Blöcke 1–2)', 'COX-1 in Thrombozyten – Lernzusammenfassung', 'Themenabschnitt 3.4 Pharmakologie, Blöcke 1, 5, 6', 'SAA/BPR 2025: SAA ASS, Heparin, Tranexamsäure']
  }
);

window.ET_LERN.fragen.push(
  // ---------- tf9-allg ----------
  ['tf9-allg', 'Welche Aussagen zu einem kompetitiven Antagonisten stimmen?', ['lässt sich durch mehr Agonist verdrängen', 'Beispiel: Esketamin am NMDA-Rezeptor', 'bindet an dieselbe Stelle wie der Agonist', 'senkt den Maximaleffekt'], [0, 2], 'Beispiel: Naloxon am Opioidrezeptor. Die Kurve verschiebt sich nach rechts, der Maximaleffekt bleibt erreichbar. Den Maximaleffekt senkt der nicht-kompetitive Antagonist (z.B. Esketamin am NMDA-Rezeptor).', 'TF9'],
  ['tf9-allg', 'Wie wirkt Esketamin am NMDA-Rezeptor?', ['als nicht-kompetitiver Antagonist (Bindung in der Kanalpore)', 'als kompetitiver Agonist', 'als partieller µ-Agonist', 'als GABA-A-Agonist'], [0], 'Nicht-kompetitive Antagonisten senken den Maximaleffekt.', 'TF9'],
  ['tf9-allg', 'Was beschreibt die therapeutische Breite?', ['den Abstand zwischen wirksamer und toxischer Dosis (LD50 / ED50)', 'die Zeit bis zum Wirkeintritt', 'die Verteilung im Fettgewebe', 'die maximale Infusionsgeschwindigkeit'], [0], 'Kleine therapeutische Breite = hohes Überdosierungsrisiko.', 'TF9'],
  ['tf9-allg', 'Welche Applikationswege umgehen den hepatischen First-Pass-Effekt?', ['über eine Magensonde', 'intraossär', 'sublingual', 'oral als Tablette'], [1, 2], 'Auch i.v., i.m. und intranasal umgehen ihn. Was über Magen und Darm aufgenommen wird, kommt über die Pfortader zuerst in die Leber.', 'TF9'],
  ['tf9-allg', 'Nach wie vielen Halbwertszeiten gilt ein Arzneistoff (Kinetik 1. Ordnung) als weitgehend eliminiert?', ['4–5', '1', '2', '10–12'], [0], 'Nach 4–5 HWZ sind über 90 % ausgeschieden.', 'TF9'],
  ['tf9-allg', 'Wofür steht das „M“ im LADME-Modell?', ['Metabolisierung (v.a. Leber, Cytochrom P450)', 'Membranpotenzial', 'Maximaldosis', 'Muskelresorption'], [0], 'L Liberation, A Absorption, D Distribution, M Metabolisierung, E Elimination.', 'TF9'],
  ['tf9-allg', 'Welche Wirkungen vermittelt der β1-Rezeptor am Herzen?', ['positiv chronotrop (Puls steigt)', 'positiv inotrop (Herz schlägt kräftiger)', 'AV-Knoten leitet langsamer', 'Bronchien werden weit'], [0, 1], 'Auch positiv dromotrop: Der AV-Knoten leitet schneller. Langsamere Überleitung macht der Vagus (M2-Rezeptor), weite Bronchien der β2-Rezeptor.', 'TF9'],
  ['tf9-allg', 'An welches G-Protein ist der α1-Adrenozeptor gekoppelt (Merkhilfe QISSS)?', ['Gq', 'Gi', 'Gs', 'gar nicht – Ionenkanal'], [0], 'α1 = Gq, α2 = Gi, β1/β2/β3 = Gs.', 'TF9'],
  ['tf9-allg', 'Welches Parasympatholytikum ist ein tertiäres Amin und ZNS-gängig?', ['Atropin', 'Butylscopolamin', 'Ipratropiumbromid', 'Salbutamol'], [0], 'Butylscopolamin und Ipratropium sind quartär und nicht ZNS-gängig; Salbutamol ist ein β2-Agonist.', 'TF9'],
  ['tf9-allg', 'Ein Patient ist tachykard, hat eine heiße, gerötete, trockene Haut, weite Pupillen und einen Harnverhalt. Welches Toxidrom liegt nahe?', ['anticholinerg', 'sympathomimetisch', 'opioid', 'cholinerg'], [0], 'Anticholinerg = „heiß & trocken“; sympathomimetisch = „heiß & feucht“.', 'TF9'],
  ['tf9-allg', 'Welche Trias kennzeichnet das opioide Toxidrom?', ['Atemdepression, Bewusstseinsstörung, enge Pupillen', 'trockene Haut, Harnverhalt, weite Pupillen', 'Unruhe, Schwitzen, weite Pupillen', 'Speichelfluss, Durchfall, langsamer Puls'], [0], 'Die Trias steht auf der Notfallkarte der SAA: Atemdepression, Bewusstseinsstörung, Miosis. Bei langer Hypoxie sind auch weite Pupillen möglich. Die anderen: sympathomimetisch, anticholinerg, cholinerg.', 'SAA/BPR 2025, PDF-S. 42'],
  ['tf9-allg', 'Was gilt nach SAA für die Kontraindikationen einer SAA-Medikamentengabe, wenn kein Notarzt vor Ort ist?', ['sie sind für den NotSan absolut', 'sie sind nur Empfehlungen', 'sie gelten nur bei Kindern', 'sie können bei NRS ≥ 9 übergangen werden'], [0], 'Standardvorgehen Medikamentengabe: Kontraindikation nicht ausgeschlossen → keine Applikation.', 'SAA/BPR 2025, PDF-S. 41'],
  ['tf9-allg', 'Welche Maßnahmen zur Medikationssicherheit nennt das SAA-Standardvorgehen?', ['alle Medikamente schon auf der Wache aufziehen', 'gesicherte Kommunikation (Anordnung laut wiederholen)', '4-Augen-Prinzip', 'leere Ampulle sofort entsorgen'], [1, 2], 'Dazu gehört die Spritze mit DIVI-ISO-Aufkleber. Direkt vor der Gabe: 6-R-Regel, 6-mal mit „ja“ bestätigt.', 'SAA/BPR 2025, PDF-S. 40–41'],
  ['tf9-allg', 'Worauf stützt sich die Gabe von Betäubungsmitteln (z.B. Morphin) durch Notfallsanitäter?', ['§ 13 Abs. 1b BtMG mit standardisierten schriftlichen ärztlichen Vorgaben (SAA/BPR)', 'allein auf die mündliche Anordnung der Leitstelle', 'auf das Infektionsschutzgesetz', 'auf die Straßenverkehrsordnung'], [0], 'Die Ergänzung des BtMG (Ende 2023) erlaubt die BtM-Gabe nur auf Grundlage standardisierter schriftlicher ärztlicher Vorgaben.', 'SAA/BPR 2025, PDF-S. 8–9'],

  // ---------- tf9-analg ----------
  ['tf9-analg', 'Was empfiehlt das BPR Schmerzen bei NRS ≥ 3?', ['Paracetamol oder Ibuprofen', 'bei kolikartigen Schmerzen ggf. Butylscopolamin', 'sofort Esketamin i.v.', 'keine medikamentöse Therapie'], [0, 1], 'Opioide bzw. Esketamin / Midazolam sind ab NRS ≥ 6 vorgesehen.', 'SAA/BPR 2025, PDF-S. 104'],
  ['tf9-analg', 'Welche Therapie sieht das BPR Schmerzen bei nichttraumatischem Brustschmerz mit NRS ≥ 6 vor?', ['Opioid', 'Esketamin + Midazolam', 'Ibuprofen i.v.', 'Butylscopolamin'], [0], 'Beim ACS nennt der BPR gezielt Morphin. Esketamin ist beim ACS kontraindiziert, Ibuprofen ebenfalls (SAA).', 'SAA/BPR 2025, PDF-S. 104'],
  ['tf9-analg', 'Was gilt nach BPR Schmerzen bei unerträglichen Schmerzen (NRS ≥ 9)?', ['Opioid bzw. Esketamin / Midazolam darf sofort zuerst gegeben werden', 'erst Paracetamol abwarten', 'nur Kühlung', 'Analgesie erst in der Klinik'], [0], 'Paracetamol oder Ibuprofen folgen danach.', 'SAA/BPR 2025, PDF-S. 104'],
  ['tf9-analg', 'Welche Schmerzskala eignet sich für Menschen mit Demenz?', ['BESD', 'NRS', 'KUSS', 'APGAR'], [0], 'BESD: Beobachtung von Atmung, Lautäußerung, Mimik, Körpersprache und Trost (max. 10 Punkte).', 'TF9'],
  ['tf9-analg', 'Welche Schmerzskala nutzt du bei einem 3-jährigen Kind?', ['KUSS bzw. Smiley-/Gesichterskala', 'NRS 0–10', 'BPS', 'GCS'], [0], 'Die NRS setzt Zahlenverständnis voraus (ca. ab 6 J.).', 'TF9'],
  ['tf9-analg', 'Was unterscheidet die Analgosedierung von der Narkose?', ['Patient reagiert auf Ansprache oder Berührung', 'Atemwegssicherung ist nur bei der Narkose zwingend', 'bei der Analgosedierung droht keine Atemdepression', 'Analgosedierung braucht ein Muskelrelaxans'], [0, 1], 'Bei der Analgosedierung bleiben die Schutzreflexe weitgehend erhalten. Atemdepression ist trotzdem möglich: überwachen, Beatmungsbeutel bereit. Muskelrelaxanzien gehören zur Narkose (RSI, ärztlich).', 'TF9'],
  ['tf9-analg', 'Eine 60 kg schwere Patientin mit Sprunggelenksluxationsfraktur (NRS 8) erhält Esketamin i.v. nach SAA. Welche Dosen stimmen?', ['Midazolam 6 mg i.v. (0,1 mg/kgKG)', 'Esketamin 7,5 mg langsam i.v.', 'Midazolam 2 mg langsam i.v. dazu', 'Esketamin 15 mg als erste Dosis'], [1, 2], '0,125 mg/kgKG × 60 kg = 7,5 mg, einmal wiederholen, insgesamt max. 15 mg (0,25 mg/kgKG). Midazolam über 60 Jahren oder mit einschränkenden Krankheiten nur 1 mg. 0,1 mg/kgKG gilt beim Krampfanfall.', 'SAA/BPR 2025, PDF-S. 50, 61'],
  ['tf9-analg', 'Wie viel ml sind 7,5 mg Esketamin aus der 5-mg/ml-Ampulle – und aus der 25-mg/ml-Ampulle?', ['1,5 ml bzw. 0,3 ml', '0,3 ml bzw. 1,5 ml', '7,5 ml bzw. 1,5 ml', '1,5 ml bzw. 7,5 ml'], [0], 'Wer die 25-mg/ml-Ampulle wie 5 mg/ml aufzieht, gibt die 5-fache Dosis.', 'SAA/BPR 2025, PDF-S. 50'],
  ['tf9-analg', 'Ein 72-jähriger Tumorpatient mit Fentanylpflaster hat NRS 8. Warum ist Nalbuphin hier kontraindiziert?', ['Dauertherapie mit µ-Agonisten ist SAA-KI', 'Nalbuphin verdrängt am µ-Rezeptor und löst einen akuten Entzug aus', 'wegen des Alters über 65 Jahren', 'weil Nalbuphin ein Betäubungsmittel ist'], [0, 1], 'Ab 65 J. wird Nalbuphin nur halbiert (0,1 mg/kgKG), es ist kein BtM. Alternative: Morphin oder Fentanyl titriert.', 'SAA/BPR 2025, PDF-S. 63'],
  ['tf9-analg', 'Welche Midazolam-Dosis gibst du zur Analgosedierung mit Esketamin einer 70-jährigen Patientin (65 kg)?', ['1 mg langsam i.v.', '2 mg langsam i.v.', '0,1 mg/kgKG i.v.', '10 mg nasal'], [0], 'Patienten > 60 J. und / oder < 50 kgKG und / oder mit einschränkenden Erkrankungen: 1 mg.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf9-analg', 'Wie bereitest du Naloxon nach SAA-Notfallkarte vor und wie gibst du es?', ['0,4 mg unverdünnt als Bolus', '1 Ampulle (0,4 mg) mit 3 ml NaCl 0,9 % verdünnen', '0,1 mg langsam i.v., alle 2 min wiederholen', 'wiederholen, bis der Patient hellwach ist'], [1, 2], 'Ergibt 0,1 mg/ml, also 1-ml-Schritte. Ziel: ausreichende Spontanatmung und Schutzreflexe. Vorher Kommandoatmung, O₂, Beutel-Masken-Beatmung: Naloxon ist Ultima Ratio.', 'SAA/BPR 2025, PDF-S. 42, 64'],
  ['tf9-analg', 'Warum muss ein Patient nach erfolgreicher Naloxongabe weiter überwacht und transportiert werden?', ['Atmung kann erneut aussetzen (Re-Narkotisierung)', 'Naloxon wirkt kürzer als viele Opioide', 'Naloxon macht das Opioid zu einem Gift', 'Naloxon selbst dämpft später die Atmung'], [0, 1], 'Naloxon verdrängt das Opioid nur vom Rezeptor, es ist noch im Körper. Naloxon kann auch ein Entzugssyndrom und Schmerzen auslösen. SAA: fortgesetzte Überwachung zwingend erforderlich.', 'SAA/BPR 2025, PDF-S. 64'],
  ['tf9-analg', 'Welche Aussagen zu Paracetamol nach SAA stimmen?', ['Repetition nach 30 min möglich', 'hemmt die Thrombozyten wie ASS', 'Kontraindikation: schwere Leberfunktionsstörung', '> 50 kgKG: 1.000 mg i.v. über 15 min'], [2, 3], 'Keine Repetition, > 6 h Abstand zur letzten Gabe. Kontraindiziert auch bei G6PD-Mangel. Keine relevante Gerinnungshemmung: Vorteil gegenüber NSAR.', 'SAA/BPR 2025, PDF-S. 65'],
  ['tf9-analg', 'Was gehört vor einer Analgosedierung bereitgelegt?', ['aufgezogenes Muskelrelaxans', 'Beutel-Masken-Beatmung', 'Absaugung', 'etCO₂-Monitoring'], [1, 2, 3], 'Atemdepression ist die gefährlichste UAW von Opioiden und Midazolam. Auch einen Guedel-Tubus bereitlegen. Muskelrelaxanzien gehören zur Narkose.', 'TF9'],
  ['tf9-analg', 'Ein Kind (28 kg) soll nach SAA Paracetamol als Kurzinfusion bekommen (Flasche 500 mg / 50 ml). Wie gehst du vor?', ['42 ml als schnellen Bolus spritzen', 'vorher 8 ml abziehen und verwerfen', 'ganze Flasche geben, 500 mg sind ab 26 kgKG erlaubt', '420 mg = 42 ml geben'], [1, 3], '15–50 kgKG: 15 mg/kgKG × 28 kg = 420 mg, als Kurzinfusion über 15 min. 500 mg sind die rektale Dosis bei 26–43 kgKG.', 'SAA/BPR 2025, PDF-S. 65'],

  // ---------- tf9-saa ----------
  ['tf9-saa', 'Bei welchen SAA-Medikamenten gibt es Ampullen in zwei Konzentrationen (Verwechslungsgefahr)?', ['Fentanyl', 'Heparin', 'Esketamin', 'Midazolam'], [1, 2, 3], 'Esketamin 5 und 25 mg/ml, Midazolam 1 und 5 mg/ml, Heparin 5.000 und 25.000 I.E./ml. Auch Morphin (10 und 20 mg/ml) und Atropin (0,5 und 1 mg/ml). Fentanyl hat zwei Ampullengrößen, aber immer 50 µg/ml.', 'SAA/BPR 2025, PDF-S. 45, 50, 51, 56, 61, 62'],
  ['tf9-saa', 'Welche SAA-Medikamente dürfen bei Kindern unter 12 Jahren nicht gegeben werden?', ['Urapidil', 'Butylscopolamin', 'Ipratropiumbromid', 'Dimetinden'], [0, 1, 3], 'Auch Glyceroltrinitrat und Furosemid erst ab 12 Jahren. Ipratropiumbromid ab 6 Jahren (6–12 J.: 0,25 mg), Salbutamol ab 4 Jahren (4–12 J.: 1,25 mg).', 'SAA/BPR 2025, PDF-S. 46, 48, 52, 55, 58, 67, 70'],
  ['tf9-saa', 'Unter welchem Körpergewicht dürfen Morphin, Fentanyl und Nalbuphin nicht gegeben werden?', ['21 kgKG (ca. 6 Jahre)', '10 kgKG', '30 kgKG', '50 kgKG'], [0], '10 kgKG ist die Grenze für Esketamin und die Midazolam-Analgosedierung.', 'SAA/BPR 2025, PDF-S. 51, 62, 63'],
  ['tf9-saa', 'Welches Medikament ersetzt Amiodaron bei Kindern unter 3 Jahren in der Reanimation?', ['Lidocain', 'Atropin', 'Metoprolol', 'Adenosin'], [0], 'Amiodaron: keine Anwendung < 3 J. (Benzylalkohol); Lidocain Kind 1 mg/kgKG, dann 0,5 mg/kgKG.', 'SAA/BPR 2025, PDF-S. 44, 59'],
  ['tf9-saa', 'Was ist bei Epinephrin und Natriumhydrogencarbonat zu beachten?', ['nicht gleichzeitig über denselben Zugang geben', 'NaHCO₃ schwächt die Epinephrin-Wirkung ab', 'beide in einer Spritze mischen', 'NaHCO₃ verstärkt Epinephrin'], [0, 1], 'SAA Epinephrin, Besonderheiten.', 'SAA/BPR 2025, PDF-S. 49'],
  ['tf9-saa', 'Wie wird Epinephrin bei instabiler Bradykardie nach SAA gegeben?', ['1 mg unverdünnt i.v. alle 4 min', '0,5 mg i.m. in den Oberschenkel', '1 mg mit 100 ml NaCl 0,9 % verdünnen', '0,5 ml (5 µg) als Bolus jede Minute'], [2, 3], 'Bis die Herzfrequenz ausreichend steigt. Alternativ Perfusor 30 ml/h (gleiche Lösung). 1 mg alle 4 min ist die Reanimationsdosis, 0,5 mg i.m. die bei Anaphylaxie. Das Kompendium nennt „2–10 µg/min“, das ist nicht die SAA-Angabe.', 'SAA/BPR 2025, PDF-S. 49'],
  ['tf9-saa', 'Ein Patient hat vernichtenden Thoraxschmerz zwischen den Schulterblättern, RR rechts 195/100, links 145/80 mmHg. Was ist nach SAA/BPR richtig?', ['Esketamin gegen den Schmerz', 'Urapidil 5 mg langsam i.v., Ziel 100–120 mmHg systolisch', 'Glyceroltrinitrat, um den Blutdruck zu senken', 'V.a. akutes Aortensyndrom: kein ASS, kein Heparin'], [1, 3], 'Der höhere Wert zählt: 195 mmHg. Urapidil gibst du laut BPR über 140 mmHg. Gegen den Schmerz ein Opioid; Esketamin steigert den Blutdruck und ist über 180/100 mmHg kontraindiziert. ASS und Heparin verstärken die Blutung.', 'SAA/BPR 2025, PDF-S. 43, 50, 56, 70, 104, 114–115'],
  ['tf9-saa', 'Welche Glucose-Einzeldosis sieht die SAA für ein Kind (< 30 kgKG) vor?', ['0,2 g/kgKG', '0,5–1 g/kgKG', '8–10 g', '2 g/kgKG'], [0], 'Das Kompendium nennt 0,5–1,0 g/kgKG – SAA-Wert ist 0,2 g/kgKG (max. 20 %ige Lösung, mit laufender VEL).', 'SAA/BPR 2025, PDF-S. 54'],
  ['tf9-saa', 'Welche Aussagen zu Tranexamsäure nach SAA stimmen?', ['1 g als schneller Bolus i.v.', 'bei Trauma nur in den ersten 3 h', 'auch bei Magen-Darm-Blutung empfohlen', '15 mg/kgKG, max. 1 g, als Kurzinfusion über 15 min'], [1, 3], 'SAA-Indikation ist nur die Blutung nach schwerem Trauma im hämorrhagischen Schock, nicht die Blutung nach der Geburt. Zu schnelle Gabe senkt den Blutdruck. Nicht empfohlen beim alleinigen Schädel-Hirn-Trauma und bei Magen-Darm-Blutung. Kontraindikation: Schwangerschaft. Keine Anwendung unter 6 Jahren.', 'SAA/BPR 2025, PDF-S. 69'],
  ['tf9-saa', 'Ein Kind krampft wegen einer Hypoxie (z.B. Bolusgeschehen). Was gilt für Midazolam?', ['primär hypoxischer Krampfanfall ist eine SAA-KI', 'Ursache beheben: Atemweg freimachen, Oxygenierung', 'Midazolam 0,1 mg/kgKG sofort i.v.', 'Midazolam doppelt dosieren'], [0, 1], 'SAA Midazolam, Kontraindikationen.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf9-saa', 'Wo wird ein Amiodaron-Perfusor angesetzt (Trägerlösung)?', ['Glucose 5 %', 'NaCl 0,9 %', 'Ringer-Laktat', 'Natriumhydrogencarbonat'], [0], 'SAA Amiodaron: Perfusor in Glucose 5 % ansetzen.', 'SAA/BPR 2025, PDF-S. 44'],
  ['tf9-saa', 'Wie hoch ist die VEL-Einzeldosis bei einem Kind ≤ 12 Jahre nach SAA?', ['10 ml/kgKG', '20 ml/kgKG', '500 ml pauschal', '1 ml/kgKG'], [0], 'Das Kompendium nennt „10–20 ml/kgKG“ bzw. „20 ml/kg“ – SAA: 10 ml/kgKG, Repetition möglich.', 'SAA/BPR 2025, PDF-S. 71'],

  // ---------- tf9-inv ----------
  ['tf9-inv', 'Welche Kontraindikationen nennt die SAA für den peripheren i.v.-Zugang?', ['Einnahme von Gerinnungshemmern', 'Z.n. axillärer Lymphknotenentfernung', 'schlecht gefüllte Venen', 'Dialyse-Shunt'], [1, 3], 'Auch Infektion an der Punktionsstelle und paretische oder verletzte Extremität. Gerinnungshemmer sind eine Kontraindikation für die i.m.-Injektion.', 'SAA/BPR 2025, PDF-S. 21'],
  ['tf9-inv', 'Welche Kontraindikationen nennt die SAA für den i.o.-Zugang?', ['Einnahme von Gerinnungshemmern', 'Fraktur der entsprechenden Tibia', 'vorheriger Punktionsversuch am selben Knochen', 'Alter unter 1 Jahr'], [1, 2], 'Weitere Kontraindikationen: Infektion, Endoprothese oder Implantat an der Punktionsstelle, massive Weichteilschäden. Hauptindikation ist der Kreislaufstillstand, in jedem Alter.', 'SAA/BPR 2025, PDF-S. 22'],
  ['tf9-inv', 'Welche Kontraindikationen nennt die SAA für die i.m.-Injektion?', ['hypovolämischer Schock', 'Therapie mit Antikoagulanzien', 'anaphylaktischer Schock', 'Krampfanfall'], [0, 1], 'SAA: Kreislaufstillstand oder manifester Schock anderer Genese. Beim anaphylaktischen Schock ist Epinephrin i.m. die erste Wahl. Weitere Kontraindikationen: Blutungsneigung, Infektion oder schlechte Durchblutung an der Stelle, paretische oder verletzte Extremität.', 'SAA/BPR 2025, PDF-S. 37'],
  ['tf9-inv', 'Welche Kontraindikationen hat die intranasale Medikamentengabe nach SAA?', ['übermäßige Schleimbildung', 'Alter unter 6 Jahren', 'Einnahme von Gerinnungshemmern', 'Nasenbluten'], [0, 3], 'Auch eine Verletzung der Nase. Gerade bei Kindern ist der nasale Weg (z.B. Midazolam) eine wichtige Alternative.', 'SAA/BPR 2025, PDF-S. 38'],
  ['tf9-inv', 'Was gilt nach SAA bei der Anlage eines i.o.-Zugangs durch den NotSan?', ['Punktionsort proximale Tibia medial der Tuberositas tibiae', 'mit ca. 10 ml kristalloider Lösung spülen', 'Hautschnitt vor dem Einbohren', 'beim wachen Patienten vorher Lidocain über die Nadel geben'], [0, 1], 'Keine Lidocaingabe durch NotSan. Die Nadel wird senkrecht durch die Haut bis zum Knochenkontakt gestochen, dann bis zum Widerstandsverlust eingebohrt.', 'SAA/BPR 2025, PDF-S. 22'],
  ['tf9-inv', 'Wann ist nach ALS-Algorithmus beim Erwachsenen der i.o.-Zugang angezeigt?', ['wenn der i.v.-Zugang nach zwei Versuchen nicht möglich ist', 'wenn i.v. primär ohne Erfolgsaussicht ist', 'immer als erster Zugang', 'erst nach 10 min Reanimation'], [0, 1], 'Beim Neugeborenen (NLS) ist i.o. der primäre rettungsdienstliche Zugang.', 'SAA/BPR 2025, PDF-S. 86'],
  ['tf9-inv', 'Welcher Zugang ist beim Neugeborenen nach NLS der primäre rettungsdienstliche Zugang?', ['intraossär', 'peripher-venös am Handrücken', 'intramuskulär', 'intranasal'], [0], 'SAA/BPR NLS.', 'SAA/BPR 2025, PDF-S. 92'],
  ['tf9-inv', 'Ein Patient mit Dialyse-Shunt links und Z.n. Achsellymphknotenentfernung rechts ist reanimationspflichtig. Welcher Zugang?', ['i.o. an der proximalen Tibia', 'i.v. am Shunt-Arm', 'i.v. am rechten Arm', 'i.m. Oberschenkel'], [0], 'Beide Arme sind für i.v. kontraindiziert; i.m. ist im Kreislaufstillstand kontraindiziert.', 'TF9'],
  ['tf9-inv', 'Welche Kanülen nennt die SAA für die i.m.-Injektion?', ['18–22 G, Länge 25–70 mm', '14 G, 50 mm', '24 G, 19 mm', '26 G, 10 mm (s.c.-Nadel)'], [0], 'SAA i.m.: 18 G / 19 G / 21 G / 22 G, 25–70 mm.', 'SAA/BPR 2025, PDF-S. 37'],
  ['tf9-inv', 'Du gibst 10 mg Midazolam (5 mg/ml) intranasal. Wie verteilst du das Volumen?', ['1 ml pro Nasenloch', '2 ml in ein Nasenloch', '0,5 ml pro Nasenloch', 'in 4 Portionen à 0,5 ml in ein Nasenloch'], [0], 'Max. 1 ml pro Nasenloch – mehr läuft in den Rachen und verliert durch den First-Pass-Effekt an Wirkung.', 'SAA/BPR 2025, PDF-S. 38, 61'],
  ['tf9-inv', 'Welche Komplikation ist beim i.o.-Zugang unter Druckinfusion besonders gefürchtet?', ['Paravasat mit Kompartmentsyndrom', 'Luftembolie über die Lunge', 'Hypoglykämie', 'Pneumothorax'], [0], 'Wade regelmäßig auf Schwellung tasten.', 'TF9'],
  ['tf9-inv', 'Nach einer Thoraxentlastungspunktion ging es dem Patienten besser, nach 10 Minuten fällt der Blutdruck wieder und die SpO₂ sinkt. Woran denkst du, und was tust du?', ['Kanüle geknickt, verstopft oder verrutscht', 'erneute Punktion, ggf. an der anderen Stelle', 'abwarten, die Kanüle liegt ja noch', 'die Kanüle mit Luft durchblasen'], [0, 1], 'Eine liegende Kanüle garantiert keine dauerhafte Entlastung.', 'SAA Thoraxentlastungspunktion, SAA/BPR 2025 S. 32'],
  ['tf9-inv', 'Ein krampfender Erwachsener hat Nasenbluten und nimmt Phenprocoumon. Ein Venenzugang gelingt nicht. Welcher Weg passt nach SAA für Midazolam?', ['bukkal, 10 mg', 'nasal, 10 mg', 'i.m., 10 mg', 'i.m., 5 mg'], [0], 'Nasenbluten spricht gegen nasal, Gerinnungshemmer sprechen gegen i.m.', 'SAA/BPR 2025 S. 37, 38, 61'],
  ['tf9-inv', 'Warum wird bei der Kardioversion synchronisiert?', ['Der Schock soll nicht in die T-Welle fallen', 'Sonst droht Kammerflimmern', 'Damit der Patient keine Schmerzen hat', 'Damit das Gerät weniger Strom braucht'], [0, 1], 'Das Gerät gibt den Schock mit der R-Zacke ab, deshalb kommt er leicht verzögert.', 'SAA Kardioversion, SAA/BPR 2025 S. 34'],
  ['tf9-inv', 'Was muss nach SAA immer dokumentiert werden?', ['die Einwilligung (oder der mutmaßliche Wille)', 'die invasive Maßnahme im Einsatzprotokoll', 'die Chargennummer der Venenkanüle', 'eine Unterschrift des Patienten zur Einwilligung'], [0, 1], 'Klappt die Maßnahme nicht, gehören auch die Gründe dafür ins Protokoll. Ein schriftliches Einverständnis ist nicht erforderlich. Eine Charge verlangt die SAA nur bei Glucagon.', 'SAA/BPR 2025, PDF-S. 20–22, 53'],
  // ---------- tf9-gerin (Schritt 39.5a, 20.12.2026) ----------
  ['tf9-gerin', 'Welcher Faktor verbindet bei der Thrombozytenadhäsion das freigelegte Kollagen mit dem GPIb-Rezeptor der Thrombozyten?', ['von-Willebrand-Faktor', 'Fibrinogen', 'Thrombin', 'Antithrombin III'], [0], 'Fibrinogen verknüpft erst bei der Aggregation die Plättchen über GPIIb/IIIa.', 'Modul Hämostase, Block 1'],
  ['tf9-gerin', 'Warum hält die Wirkung von ASS auf einen einzelnen Thrombozyten bis zu dessen Abbau an?', ['ASS hemmt COX-1 irreversibel', 'Thrombozyten haben keinen Zellkern und können kein neues COX-1 bilden', 'ASS wird in den Thrombozyten gespeichert und langsam freigesetzt', 'ASS hat eine Halbwertszeit von 10 Tagen'], [0, 1], 'Die Hemmung endet erst mit der Neubildung von Thrombozyten (etwa 7–10 Tage).', 'COX-1 in Thrombozyten'],
  ['tf9-gerin', 'Welche Wirkungen hat Thromboxan A2?', ['Thrombozytenaggregation ↑', 'Vasokonstriktion', 'Hemmung der Aggregation', 'Vasodilatation'], [0, 1], 'Hemmung der Aggregation und Vasodilatation sind Wirkungen des Gegenspielers Prostacyclin (PGI2) aus dem Endothel.', 'COX-1 in Thrombozyten'],
  ['tf9-gerin', 'Welche Gerinnungsfaktoren sind Vitamin-K-abhängig (Merkzahl „1972“)?', ['Faktor VIII', 'Faktor X', 'Faktor VII', 'Faktor IX'], [1, 2, 3], 'Merkzahl 1972: X, IX, VII und II (Prothrombin), dazu Protein C und S. Vitamin-K-Antagonisten (Marcumar) senken diese Faktoren.', 'Modul Hämostase, Block 2'],
  ['tf9-gerin', 'Wie wirkt unfraktioniertes Heparin?', ['es verstärkt Antithrombin III etwa 1.000-fach und hemmt so vor allem Thrombin und Faktor Xa', 'es hemmt COX-1 irreversibel', 'es löst bestehende Thromben auf', 'es hemmt die Vitamin-K-Epoxidreduktase'], [0], 'Heparin löst keine Thromben auf – das tun Fibrinolytika (ärztlich).', 'Modul Hämostase, Block 2'],
  ['tf9-gerin', 'Wie wirkt Tranexamsäure?', ['sie hemmt die Fibrinolyse, indem sie die Bindung von Plasminogen an Fibrin blockiert', 'sie aktiviert die Thrombozyten', 'sie ersetzt fehlende Gerinnungsfaktoren', 'sie wirkt als Vitamin-K-Antagonist'], [0], 'SAA Tranexamsäure: Blutung nach schwerem Trauma im hämorrhagischen Schock, 15 mg/kgKG langsam i.v., max. 1.000 mg.', 'SAA/BPR 2025 (SAA Tranexamsäure)'],
  ['tf9-gerin', 'Welche Zuordnungen von Antikoagulans und Antidot (Klinik) stimmen?', ['Rivaroxaban – Idarucizumab', 'Apixaban – Vitamin K', 'Phenprocoumon – PPSB + Vitamin K', 'Dabigatran – Idarucizumab'], [2, 3], 'Apixaban und Rivaroxaban hemmen Faktor Xa: Andexanet alfa bzw. PPSB. Die Antidote gibt die Klinik. Präklinisch wichtig: Wirkstoff und letzte Einnahme erfragen und übergeben.', 'Themenabschnitt 3.4, Block 5'],
  ['tf9-gerin', 'Was kennzeichnet eine Eliminationskinetik 0. Ordnung?', ['pro Zeiteinheit wird eine konstante Menge abgebaut', 'typisches Beispiel ist Ethanol', 'die Halbwertszeit bleibt konstant', 'nach 4–5 Halbwertszeiten ist der Stoff sicher eliminiert'], [0, 1], 'Konstante Halbwertszeit und die 4–5-HWZ-Regel gelten für die Kinetik 1. Ordnung.', 'Themenabschnitt 3.4, Block 1'],
  ['tf9-gerin', 'Ein Diabetiker unter Empagliflozin hat Kußmaul-Atmung, Erbrechen und einen BZ von 210 mg/dl. Woran musst du denken?', ['euglykämische Ketoazidose unter SGLT2-Hemmer', 'harmlose Hyperventilation, weil der BZ kaum erhöht ist', 'Hypoglykämie', 'Sulfonylharnstoff-Überdosierung'], [0], 'SGLT2-Hemmer können eine Ketoazidose bei nur mäßig erhöhtem BZ (< 250 mg/dl) auslösen.', 'Themenabschnitt 3.4, Block 5'],
  ['tf9-gerin', 'Warum transportierst du einen Patienten mit Hypoglykämie unter Glibenclamid auch dann, wenn er nach Glucose wieder wach ist?', ['Sulfonylharnstoffe wirken lange – die Hypoglykämie kann über 24 h und länger wiederkehren', 'Glucose wirkt nur 5 Minuten', 'Glibenclamid erhöht den Blutdruck', 'nach Glucose ist immer ein CT nötig'], [0], 'Rebound-Hypoglykämie: stationäre Überwachung nötig.', 'Themenabschnitt 3.4, Block 5'],
  ['tf9-gerin', 'Welche Stoffe hemmen CYP3A4 und können so die Spiegel anderer Medikamente erhöhen?', ['Johanniskraut', 'Carbamazepin', 'Amiodaron', 'Grapefruitsaft'], [2, 3], 'Auch Makrolid-Antibiotika (z. B. Clarithromycin) hemmen CYP3A4. Johanniskraut, Carbamazepin und Rifampicin sind Induktoren: Sie senken die Spiegel.', 'Themenabschnitt 3.4, Block 6'],
  ['tf9-gerin', 'Ein Mittel hat eine Halbwertszeit von 12 Stunden (Kinetik 1. Ordnung). Wie viel Prozent einer Dosis sind nach 24 Stunden noch im Körper?', ['25 %', '50 %', '0 %', '12,5 %'], [0], '24 Stunden sind zwei Halbwertszeiten: 50 % → 25 %. Weitgehend ausgeschieden erst nach 4–5 Halbwertszeiten.', 'Themenabschnitt 3.4, Block 1']
);

window.ET_LERN.karten.push(
  // ---------- tf9-allg ----------
  ['tf9-allg', 'Pharmakodynamik: die 4 Wirkprinzipien?', ['Rezeptor (Schlüssel-Schloss)', 'Enzym (Heparin → Antithrombin III)', 'Ionenkanal / Transporter (Furosemid)', 'Mikroorganismen'], 'TF9'],
  ['tf9-allg', 'Kompetitiver vs. nicht-kompetitiver Antagonist?', ['kompetitiv: gleiche Bindungsstelle, verdrängbar, Maximaleffekt bleibt (Naloxon, Atropin)', 'nicht-kompetitiv: allosterisch / Kanalpore, Maximaleffekt sinkt (Esketamin am NMDA-Rezeptor)'], 'TF9'],
  ['tf9-allg', 'LADME?', ['Liberation', 'Absorption (Bioverfügbarkeit, i.v. = 100 %)', 'Distribution', 'Metabolisierung (Leber, CYP450)', 'Elimination (HWZ; 4–5 HWZ = eliminiert)'], 'TF9'],
  ['tf9-allg', 'Welche Wege umgehen den First-Pass-Effekt?', ['i.v., i.o., i.m.', 's.l., i.n.', 'nicht: oral (Pfortader → Leber)'], 'TF9'],
  ['tf9-allg', 'QISSS – Kopplung der Adrenozeptoren?', ['α1 = Gq (Vasokonstriktion)', 'α2 = Gi (präsynaptische Hemmung)', 'β1 / β2 = Gs (cAMP ↑)'], 'TF9'],
  ['tf9-allg', 'Tertiäre vs. quartäre Parasympatholytika?', ['tertiär, ZNS-gängig: Atropin', 'quartär, nicht ZNS-gängig: Butylscopolamin, Ipratropiumbromid'], 'TF9'],
  ['tf9-allg', 'Anticholinerges vs. sympathomimetisches Toxidrom?', ['anticholinerg: „heiß & trocken“, Mydriasis, Harnverhalt, Delir', 'sympathomimetisch: „heiß & feucht“, Tachykardie, Hypertonie, Agitation', 'opioid: Atemdepression, Bewusstseinsstörung, Miosis'], 'TF9'],
  ['tf9-allg', 'Nenne die acht Punkte der 8-R-Regel (Notfallsanitäter Heute).', ['richtiges Medikament, richtiger Patient', 'richtige Menge, Konzentration und Applikationsart', 'richtige Lagerung, Temperatur und Vorbereitung', 'im Einsatz gilt die 6-R-Regel der SAA – dort zusätzlich der Zeitpunkt'], 'Notfallsanitäter Heute, PDF-S. 506'],
  ['tf9-allg', '6-R-Regel nach SAA?', ['Patient', 'Medikament', 'Dosierung', 'Zeitpunkt', 'Konzentration', 'Applikationsart'], 'SAA/BPR 2025, PDF-S. 41'],
  ['tf9-allg', 'Standardvorgehen Medikamentengabe (SAA) – Ablauf?', ['Indikation bestätigt? → KI ausgeschlossen? (sonst Alternative laut BPR)', 'Aufklärung → Einwilligung', 'DIVI-ISO-Aufkleber, 4-Augen-Prinzip, gesicherte Kommunikation', '6-R 6-mal mit „ja“ → Durchführung → Verlauf / Folgemaßnahmen'], 'SAA/BPR 2025, PDF-S. 41'],
  ['tf9-allg', '§ 2a NotSanG – die 4 Voraussetzungen?', ['in der Ausbildung erlernt', 'sicher beherrscht', 'zur Abwendung von Lebensgefahr / wesentlichen Folgeschäden erforderlich', 'Arzt nicht rechtzeitig verfügbar'], 'TF9'],

  // ---------- tf9-analg ----------
  ['tf9-analg', 'BPR Schmerzen – Stufen nach NRS?', ['≥ 3: Paracetamol / Ibuprofen (Kolik: ggf. Butylscopolamin)', '≥ 6 zusätzlich: Brustschmerz / abdominell → Opioid; Trauma → Opioid oder Esketamin + Midazolam', 'ACS: kein Paracetamol / Ibuprofen, ab NRS ≥ 6 Morphin', '≥ 9: stark wirksames Mittel zuerst, Paracetamol / Ibuprofen danach', 'Basis: Lagerung, Ruhigstellung, Kühlung bei Trauma'], 'SAA/BPR 2025, PDF-S. 104'],
  ['tf9-analg', 'Schmerzskalen nach Patientengruppe?', ['wach, ab ca. 6 J.: NRS 0–10', '< 6 J.: KUSS / Gesichterskala', 'beatmet: BPS', 'Demenz: BESD'], 'TF9'],
  ['tf9-analg', 'Analgesie – Analgosedierung – Narkose?', ['Analgesie: Bewusstsein + Reflexe erhalten', 'Analgosedierung: ansprechbar auf Reize', 'Narkose: Bewusstsein + Reflexe aufgehoben → Atemwegssicherung', 'Esketamin: dissoziativ, Reflexe meist erhalten'], 'TF9'],
  ['tf9-analg', 'Esketamin i.v. bei 60 kg – Dosis?', ['0,125 mg/kgKG = 7,5 mg', 'Maximaldosis 0,25 mg/kgKG = 15 mg', 'vorab Midazolam 2 mg (> 50 kg)', '5 mg/ml → 1,5 ml; 25 mg/ml → 0,3 ml'], 'SAA/BPR 2025, PDF-S. 50, 61'],
  ['tf9-analg', 'Midazolam zur Analgosedierung (mit Esketamin) – Dosis?', ['Erwachsene / Jugendliche > 50 kgKG: 2 mg', '> 60 J., < 50 kgKG, einschränkende Erkrankung: 1 mg', 'Kinder > 10 kgKG: 1 mg', '< 10 kgKG: keine Analgosedierung'], 'SAA/BPR 2025, PDF-S. 61'],
  ['tf9-analg', 'Nalbuphin – wann nicht?', ['Dauertherapie mit µ-Agonisten (z.B. Fentanylpflaster)', 'Opioidabhängigkeit / Methadon-Substitution → akuter Entzug', 'Schwangerschaft, schwere Leber-/Nierenschäden', 'Sopor / Koma, Atemdepression, < 21 kgKG'], 'SAA/BPR 2025, PDF-S. 63'],
  ['tf9-analg', 'Naloxon nach SAA-Notfallkarte?', ['zuerst Kommandoatmung, O₂, Beutel-Masken-Beatmung', '0,4 mg + 3 ml NaCl = 0,1 mg/ml', '0,1 mg langsam i.v. alle 2 min (Kind 0,01 mg/kgKG)', 'Ziel: Spontanatmung + Schutzreflexe; danach weiter überwachen'], 'SAA/BPR 2025, PDF-S. 42, 64'],
  ['tf9-analg', 'Schmerz-Angst-Kreislauf?', ['Schmerz + Angst → Sympathikus ↑', 'HF, RR und myokardialer O₂-Bedarf ↑', 'Gefahr Ischämie / Arrhythmie', 'Analgesie bricht den Kreislauf'], 'TF9'],
  ['tf9-analg', 'Vorbereitung vor Analgosedierung?', ['Beutel-Masken-Beatmung, Guedel', 'Absaugbereitschaft', 'etCO₂-Monitoring', 'bei Esketamin Licht- und Lärmschutz'], 'TF9'],
  ['tf9-analg', 'Esketamin nasal beim Kind mit 28 kg: Dosis, Ampulle und Volumen nach SAA?', ['1 mg/kgKG = 28 mg', 'Ampulle 25 mg/ml: 1,12 ml', 'aufteilen: 0,56 ml je Nasenloch (höchstens 1 ml)', 'mit 5 mg/ml wären es 5,6 ml – zu viel'], 'SAA/BPR 2025, PDF-S. 38, 50'],
  ['tf9-analg', 'Welche Wirkungen von Esketamin sind typisch und noch kein Alarmzeichen?', ['abwesender Blick, Doppelbilder, Augenzittern', 'Speichelfluss', 'Blutdruck und Puls steigen', 'Alarm erst bei Schnarchen, langsamer Atmung, fallender SpO₂'], 'SAA/BPR 2025, PDF-S. 50'],
  ['tf9-analg', 'Bei welchen Vorerkrankungen darfst du nach SAA kein Dimenhydrinat geben?', ['Long-QT-Syndrom', 'Engwinkelglaukom', 'Krampfanfälle (Epilepsie, Eklampsie)', 'akute Bronchialobstruktion (Asthma / COPD)', 'Phäochromozytom, Porphyrie, MAO-Hemmer'], 'SAA/BPR 2025, PDF-S. 47'],

  // ---------- tf9-saa ----------
  ['tf9-saa', 'SAA-Medikamente mit zwei Konzentrationen?', ['Esketamin 5 und 25 mg/ml', 'Midazolam 1 und 5 mg/ml', 'Heparin 25.000 und 5.000 I.E./ml', 'Morphin 10 und 20 mg/ml'], 'SAA/BPR 2025, PDF-S. 50, 56, 61, 62'],
  ['tf9-saa', 'Altersgrenzen der SAA-Medikamente – Merkreihe?', ['< 3 J.: Amiodaron', '< 4 J.: Salbutamol', '< 6 J.: Ipratropium, TXA', '< 21 kgKG: Morphin, Fentanyl, Nalbuphin', '< 12 J.: Urapidil, GTN, Dimetinden, Butylscopolamin', '< 18 J.: Atropin'], 'SAA/BPR 2025, PDF-S. 43–71'],
  ['tf9-saa', 'Epinephrin bei instabiler Bradykardie (SAA)?', ['1 mg auf 100 ml verdünnen', '0,5 ml = 5 µg als Bolus jede Minute', 'oder Perfusor 30 ml/h', 'wenn Atropin wirkungslos war'], 'SAA/BPR 2025, PDF-S. 49'],
  ['tf9-saa', 'Inkompatibilitäten, die du kennen musst?', ['Epinephrin nicht mit NaHCO₃ über denselben Zugang', 'Amiodaron-Perfusor in Glucose 5 %', 'Glucose i.v. nur mit laufender VEL, max. 20 %'], 'SAA/BPR 2025, PDF-S. 44, 49, 54'],
  ['tf9-saa', 'Kinderdosen, bei denen das Kompendium falsch liegt?', ['Glucose: 0,2 g/kgKG (nicht 0,5–1 g/kg)', 'VEL ≤ 12 J.: 10 ml/kgKG (nicht 20 ml/kg)', 'Urapidil: keine Anwendung < 12 J. (nicht < 6 J.)', 'Dimenhydrinat: 6–14 J. 40 mg (nicht 1,25 mg/kg)'], 'SAA/BPR 2025, PDF-S. 47, 54, 70, 71'],
  ['tf9-saa', 'Aortensyndrom – Medikamentenfallen?', ['kein ASS, kein Heparin', 'RR an beiden Armen messen', 'Urapidil 5 mg, Ziel 100–120 mmHg systolisch', 'Analgesie mit Opioid'], 'TF9'],
  ['tf9-saa', 'Tranexamsäure nach SAA?', ['nur Trauma, ≤ 3 h', '15 mg/kgKG, max. 1 g, über 15 min', 'KI: Schwangerschaft; keine Anwendung < 6 J.', 'isoliertes SHT / GI-Blutung: nicht empfohlen'], 'SAA/BPR 2025, PDF-S. 69'],
  ['tf9-saa', 'Atropin wirkungslos – was dann?', ['keine weitere Atropingabe', 'Wechsel auf Epinephrin (SAA)', 'typisch bei AV-Block II° Mobitz / III° mit breitem QRS', 'ggf. externer Schrittmacher'], 'SAA/BPR 2025, PDF-S. 45'],

  // ---------- tf9-inv ----------
  ['tf9-inv', 'Standardvorgehen invasive Maßnahmen (SAA)?', ['Indikation → KI → Aufklärung → Einwilligung', 'Bei KI: Alternative laut BPR nutzen, sonst Abbruch', 'Durchführung → Erfolg? (sonst Gegenmaßnahmen)', 'Verlaufskontrolle → Dokumentation'], 'SAA/BPR 2025, PDF-S. 20'],
  ['tf9-inv', 'i.v.-Zugang – Kontraindikationen (SAA)?', ['Infektion an der Punktionsstelle', 'Dialyse-Shunt / Z.n. axillärer Lymphknotenentfernung', 'paretische Extremität', 'verletzte oder vorgeschädigte Extremität'], 'SAA/BPR 2025, PDF-S. 21'],
  ['tf9-inv', 'i.o.-Zugang – Kontraindikationen (SAA)?', ['Fraktur der Tibia', 'Vorversuch am selben Knochen', 'Infektion, Endoprothese, Implantat', 'massive Weichteilschäden'], 'SAA/BPR 2025, PDF-S. 22'],
  ['tf9-inv', 'i.o.-Zugang – Ablauf nach SAA?', ['proximale Tibia medial der Tuberositas tibiae', 'Verlängerung + Dreiwegehahn entlüften', 'einbohren bis Widerstandsverlust, Trokar raus, aspirieren', 'kein Lidocain durch NotSan, ca. 10 ml spülen'], 'SAA/BPR 2025, PDF-S. 22'],
  ['tf9-inv', 'Wann i.o. statt i.v. (ALS / PLS / NLS)?', ['ALS: i.v. nach zwei Versuchen nicht möglich oder primär aussichtslos', 'PLS: nach zwei Versuchen in höchstens 5 min', 'NLS: i.o. primärer rettungsdienstlicher Zugang'], 'SAA/BPR 2025, PDF-S. 86, 88, 92'],
  ['tf9-inv', 'i.m.-Injektion – Kontraindikationen (SAA)?', ['Kreislaufstillstand / Schock anderer Genese', 'Infektion / Minderdurchblutung an der Stelle', 'paretische, verletzte Extremität', 'Antikoagulation / Blutungsneigung'], 'SAA/BPR 2025, PDF-S. 37'],
  ['tf9-inv', 'i.m.-Injektion – Ort und Material?', ['mittleres Drittel lateraler Oberschenkel (ggf. Oberarm)', '18–22 G, 25–70 mm', 'Haut spannen, senkrecht, langsam injizieren'], 'SAA/BPR 2025, PDF-S. 37'],
  ['tf9-inv', 'Intranasale Gabe – Regeln?', ['KI: Nasenverletzung, Nasenbluten, viel Schleim', 'höchste Konzentration, kleinstes Volumen', 'MAD auf Luer-Lock, Hinterkopf halten, zügig sprühen', 'max. 1 ml pro Nasenloch'], 'SAA/BPR 2025, PDF-S. 38'],
  ['tf9-inv', 'Venenverweilkanülen – Durchfluss (SAA)?', ['14 G 343 ml/min', '16 G 196', '17 G 128', '18 G 96', '20 G 61', '22 G 36', '24 G 22'], 'SAA/BPR 2025, PDF-S. 21'],
  ['tf9-inv', 'Paravasat am Venenzugang – woran erkennst du es, was tust du?', ['Schwellung, Schmerz, Infusion läuft langsam', 'sofort stoppen, nichts mehr spritzen', 'Kanüle entfernen, abdrücken, neu punktieren'], 'SAA i.v.-Zugang, SAA/BPR 2025 S. 21'],
  ['tf9-inv', 'Thoraxentlastungspunktion: Warum stichst du am Oberrand der Rippe ein?', ['am Unterrand laufen Gefäße und Nerv', 'so sinkt die Gefahr einer Blutung'], 'SAA Thoraxentlastungspunktion, SAA/BPR 2025 S. 32'],
  ['tf9-inv', 'Kardioversion und Defibrillation – was sind die Unterschiede?', ['Kardioversion: Puls vorhanden, bewusstlos, synchronisiert, 150 J', 'Defibrillation: kein Puls, nicht synchronisiert, Energie nach Hersteller', 'danach: Rhythmus und Puls prüfen bzw. sofort weiterdrücken'], 'SAA/BPR 2025 S. 33–34'],
  ['tf9-inv', 'EZ-IO-Nadeln (Lehrbuch)?', ['rosa 15 mm: 3–39 kg', 'blau 25 mm: ≥ 40 kg', 'gelb 45 mm: Adipositas / Humerus'], 'TF9'],
  // ---------- tf9-gerin (Schritt 39.5a, 20.12.2026) ----------
  ['tf9-gerin', 'Nenne die vier Teilschritte der primären Hämostase – von der Gefäßreaktion bis zum weißen Thrombus.', ['vaskuläre Phase: Vasokonstriktion', 'Adhäsion: von-Willebrand-Faktor verbindet Kollagen mit GPIb', 'Aktivierung: Formwandel, ADP (P2Y12), Thromboxan A2, Serotonin', 'Aggregation: GPIIb/IIIa + Fibrinogen → weißer Thrombus'], 'Modul Hämostase, Block 1'],
  ['tf9-gerin', 'Wie entsteht Thromboxan A2 – mit welchen Enzymen?', ['Membranphospholipide → Arachidonsäure (Phospholipase A2)', 'Arachidonsäure → Prostaglandin H2 (COX-1)', 'PGH2 → Thromboxan A2 (Thromboxansynthase)'], 'COX-1 in Thrombozyten'],
  ['tf9-gerin', 'Wie unterscheiden sich Thromboxan A2 und Prostacyclin?', ['Thromboxan A2: aus Thrombozyten, Aggregation ↑, Vasokonstriktion', 'Prostacyclin (PGI2): aus intaktem Endothel, Aggregation ↓, Vasodilatation'], 'COX-1 in Thrombozyten'],
  ['tf9-gerin', 'Wie laufen extrinsischer, intrinsischer Weg und gemeinsame Endstrecke der Gerinnung ab?', ['extrinsisch: Tissue Factor + VIIa → X (Sekunden, Hauptweg)', 'intrinsisch: XII → XI → IX, IXa + VIIIa → X (Minuten)', 'gemeinsam: Xa + Va → Thrombin, Thrombin → Fibrin', 'XIIIa vernetzt Fibrin → roter Thrombus'], 'Modul Hämostase, Block 2'],
  ['tf9-gerin', 'Welche körpereigenen Bremsen der Gerinnung gibt es, und wie läuft die Fibrinolyse?', ['Antithrombin III hemmt IIa und Xa (Heparin verstärkt)', 'Protein C / S inaktivieren Va und VIIIa', 'tPA: Plasminogen → Plasmin, Plasmin spaltet Fibrin (D-Dimere)', 'Tranexamsäure hemmt die Fibrinolyse'], 'Modul Hämostase, Block 2'],
  ['tf9-gerin', 'Wo greifen ASS, Heparin, Marcumar und die DOAK an?', ['ASS: COX-1 irreversibel → Thromboxan A2 ↓', 'Heparin: Antithrombin III ↑ → IIa / Xa ↓', 'Marcumar: Vitamin-K-Antagonist → II, VII, IX, X ↓', 'DOAK: Xa direkt (Rivaroxaban, Apixaban, Edoxaban) oder Thrombin (Dabigatran)'], 'Modul Hämostase; Themenabschnitt 3.4'],
  ['tf9-gerin', 'Welche drei Notfälle drohen durch Metformin, Sulfonylharnstoffe und SGLT2-Hemmer?', ['Metformin: Laktatazidose bei Exsikkose, Sepsis, Niereninsuffizienz', 'Sulfonylharnstoffe: lange Hypoglykämie, Rebound über 24 h und länger → Transport', 'SGLT2-Hemmer: euglykämische Ketoazidose, Exsikkose'], 'Themenabschnitt 3.4, Block 5'],
  ['tf9-gerin', 'Warum kann ein Patient unter Betablocker im Schock sein, obwohl sein Puls normal ist?', ['Betablocker verhindern den kompensatorischen Pulsanstieg', 'Calciumantagonisten verhindern zusätzlich die Vasokonstriktion', 'deshalb auf RR, Rekap, Haut und Bewusstsein achten', 'auch Hypoglykämie-Warnzeichen (Tachykardie, Zittern) können fehlen'], 'Themenabschnitt 3.4, Block 5']
);
