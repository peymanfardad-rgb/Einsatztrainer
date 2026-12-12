/* Themenfeld 8: Spezielle Patientengruppen (Pädiatrie, Gynäkologie / Geburt, Psychiatrie) – ausgearbeitet am 10.12.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025 (für ein Krankheitsbild der BPR vor der allgemeinen SAA).
 * Hauptquelle: Sources/Themenfelder/Themenfeld_8_….pdf (Kompendium, 25 PDF-Seiten; Text in Sources/_Text/Themenfeld_8.txt, Umlaute fehlen dort):
 * Übersicht S. 1–3, Block 1 Pädiatrie / Pseudokrupp / Epiglottitis S. 4–6, Block 2 Medikamentensicherheit Kind (S2k-LL 001/033) S. 7–9,
 * Block 3 Gynäkologische und Schwangerschaftsnotfälle S. 10–11, Block 4 Geburtshilfe / NLS / PPH S. 12–14,
 * Block 5 Psychiatrische Notfälle / Recht S. 15–17, Block 6 Analgesie, Sedierung & Delir (S3-DAS) S. 18–20, Antwort-Block S. 21–25.
 * Werte abgeglichen mit data/drugs.js, data/scores.js (APGAR) und dem SAA/BPR-Text: Einwilligungsfähigkeit S. 16, Transportverweigerung S. 17,
 * Erstversorgung Neugeborener S. 89–90, NLS S. 91–92, Geburtsbegleitung S. 127–128, Krampfanfall Kind S. 147–148,
 * Obstruktion der oberen Atemwege Säugling / Kleinkind S. 151–152.
 * Abweichungen des Kompendiums (als Prüfungsfalle gelehrt):
 * – Pseudokrupp: Prednisolon „Alt. 2 mg/kgKG i.v., max. 80 mg“ (SAA: Pseudokrupp 100 mg rektal; 2 mg/kg i.v. ist Bronchialobstruktion ≤ 12 J.)
 * – O₂ bei Pseudokrupp „Ziel ≥ 95 % bzw. > 92 %“ (BPR obere Atemwege: Sauerstoffgabe bei Zyanose, keine Zahl → SAA Sauerstoff 92–96 %)
 * – Glucose Kind „0,5–1,0 g/kgKG“ (SAA Glucose: 0,2 g/kgKG)
 * – Tranexamsäure „1 g bei PPH“ im NotSan-Algorithmus (SAA: Indikation nur Trauma, KI Schwangerschaft → postpartal Notarzt-Entscheidung)
 * – NLS: Abnabeln „2 Klemmen 3 cm Abstand“ (BPR Erstversorgung: 5 cm Abstand, 15–20 cm vom Nabel); RTW „22–25 °C“ (BPR: 25 °C);
 *   Epinephrin-Repetition „0,01–0,03 mg/kg“ (SAA/BPR: 0,01 mg/kgKG); bei Thoraxkompressionen FiO₂ 1,0 (BPR NLS) – Kompendium erwähnt das nicht
 * – Midazolam Krampf Erwachsene „5 mg i.v., 1 x Rep. nach 5 min“ (SAA: 0,1 mg/kgKG i.v., einmalige Repetition möglich)
 * – Morphin-KI „RRsys < 90 mmHg“ (nicht in der SAA-KI-Liste)
 * Midazolam-Repetition beim Kind (geklärt mit dem Nutzer 10.12.2026): BPR Krampfanfall Kind gibt den Rahmen (> 10 kgKG max. 1 Repetition,
 *   < 10 kgKG keine), die SAA Midazolam begrenzt je Applikationsweg weiter: buccal 3 Mon.–4 J. keine Repetition (ab 5 J. einmalig),
 *   nasal (MAD) Repetition erst > 10 kgKG. Beides gilt zusammen – kein Widerspruch.
 * Lehrbuch / Leitlinie ohne SAA-Regel (so gekennzeichnet): Normwerttabelle Kind, Tubusformeln, S2k-LL 001/033 Medikamentensicherheit,
 * Magnesiumsulfat / Oxytocin / Tokolyse (Notarzt), PsychKG-Fristen (Landesrecht), S3-DAS (RASS, CAM-ICU). */
window.ET_LERN.quellen.TF8 = 'Themenfeld-8-Kompendium (Sources/Themenfelder)';

window.ET_LERN.themen.push(
  {
    sub: 'tf8-kind', stand: '10.12.2026',
    kurz: 'Kinder sind keine kleinen Erwachsenen: wenig Reserve (kleine FRK, hoher O₂-Verbrauch), **Hypoxie → Bradykardie**, Schock wird lange kompensiert und kippt dann abrupt. Dazu die obere Atemwegsobstruktion (**Pseudokrupp vs. Epiglottitis**) nach BPR und die **Medikamentensicherheit** mit den SAA-Alters- und Gewichtsgrenzen.',
    abschnitte: [
      { t: 'Physiologische Besonderheiten', p: [
        'Kleine **funktionelle Residualkapazität** bei etwa doppelt so hohem O₂-Verbrauch (ca. 6–8 ml/kgKG/min) → Hypoxie entsteht schnell; mehr Atemminutenvolumen fast nur über die Atemfrequenz',
        'Engste Stelle des kindlichen Atemwegs **subglottisch (Ringknorpel)** – schon wenig Schleimhautschwellung erhöht den Widerstand stark',
        'Schlagvolumen weitgehend starr → **HZV frequenzabhängig**; Hypoxie führt zuerst zur **Bradykardie** und dann zum Kreislaufkollaps',
        'Blutvolumen ca. **80–85 ml/kgKG** (12-kg-Kind ≈ 1 l); Volumenverlust lange normotensiv kompensiert, dann **abrupte Dekompensation**',
        'Große relative Körperoberfläche → Säuglinge **kühlen schnell aus**'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 4' },
      { t: 'Ersteinschätzung und Notfallformeln', p: [
        '**Pädiatrisches Beurteilungsdreieck** (15–30 s, ohne Berührung): Erscheinungsbild (TICLS: Tonus, Interaktion, Tröstbarkeit, Blick, Sprache / Schreien), Atemarbeit, Hautdurchblutung – danach <c>ABCDE',
        'Säuglingskopf in **Neutralposition**, Puls an A. brachialis, Rekapillarisierungszeit als Perfusionszeichen; SAMPLER inkl. Impfstatus (HiB)',
        'Gewicht ab 1 J.: **(Alter + 4) × 2 kg**; Fünf-Finger-Regel 1 J. 10 kg – 3 J. 15 kg – 5 J. 20 kg – 7 J. 25 kg – 9 J. 30 kg; besser: Eltern fragen oder Notfalllineal',
        'Minimaler systolischer RR (1–10 J.): **70 + 2 × Alter** mmHg',
        'Bradykardie beim Kind ist ein **Hypoxiezeichen** → zuerst oxygenieren / beatmen'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 4 und 7 (Lehrbuchformeln)' },
      { t: 'Pseudokrupp oder Epiglottitis?', tab: [
        ['Merkmal', 'Pseudokrupp (Laryngotracheobronchitis)', 'Epiglottitis'],
        ['Ursache / Alter', 'viral, ca. 6 Monate – 3 (5) Jahre', 'bakteriell (HiB), ca. 2–7 Jahre'],
        ['Beginn / Fieber', 'langsam aus Infekt, oft nachts; 36,5–38,5 °C', 'perakut in Stunden; > 38,5 °C'],
        ['Leitsymptome', 'bellender Husten, Heiserkeit, lauter inspiratorischer Stridor', 'kein Husten, kloßige Sprache, Schluckstörung, Speichelfluss'],
        ['Haltung', 'oft auf dem Arm der Eltern', 'schwer krank, sitzt vornübergebeugt (Tripod)'],
        ['Verbot', 'unnötiger Stress (keine Punktion beim stabilen Kind)', 'kein Mundspatel, keine Rachen-Inspektion (Laryngospasmus)']
      ], q: 'SAA/BPR 2025, PDF-S. 152 (Differentialdiagnose); Themenfeld-8-Kompendium, PDF-S. 5' },
      { t: 'BPR Obstruktion der oberen Atemwege (Säugling / Kleinkind)', p: [
        'Basismaßnahmen; **Sauerstoff bei Zyanose** (Ziel nach SAA Sauerstoff 92–96 %; Maske von den Eltern vorhalten lassen)',
        'Zuerst fragen: **Fremdkörper?** → BPR A-Problem bei Fremdkörperaspiration',
        'Sonst: **Prednison supp.** (Pseudokrupp 100 mg rektal) + **Epinephrin-Vernebelung 4 mg** (Repetition nach 10 min möglich); keine Besserung → erneut vernebeln, Abwägung Notarzt vs. zeitnaher Transport',
        'Begleitend: Kind und Eltern beruhigen, Kind auf dem Schoß lassen, kühle feuchte Luft („Fenster auf“)',
        'Epiglottitis: Kind sitzen lassen, nichts in den Mund, O₂ vorhalten, **Notarzt**, Transport in Kinderklinik mit Anästhesie / Intensiv'
      ], q: 'SAA/BPR 2025, PDF-S. 151–152, 49, 66' },
      { t: 'Medikamentensicherheit beim Kind', p: [
        'Häufigste schwere Fehler: **Zehnerpotenz-Fehler** (10-fache Dosis), Fehler beim Aufziehen / Verdünnen, Verwechslungen ähnlich aussehender Ampullen (Leitlinie S2k 001/033)',
        'Gewicht vor jeder Gabe festlegen und notieren; ohne Waage und ohne sichere Elternangabe **längenbezogen schätzen** (Notfalllineal); bei Adipositas Sedativa / Opioide nach **Normalgewicht** dosieren',
        'Verdünnen: erst Trägerlösung, dann Wirkstoff aufziehen; kleine Spritzen; Spritzen beschriften (ISO-26852-Etikett längs, Skala frei)',
        '**Closed-Loop**: Wirkstoff, Konzentration und Dosis laut wiederholen; bei Zweifel Speaking-up – die aufziehende Person nicht ablenken',
        'Atraumatische Wege bevorzugen (intranasal max. 1 ml pro Nasenloch, buccal, rektal); im Schock / bei CPR sofort **i.o.** (Dosis wie i.v.)'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 7–8 (S2k-LL 001/033)' },
      { t: 'SAA-Grenzen und Kinderdosen', tab: [
        ['Regel', 'SAA/BPR 2025'],
        ['Opioide (Morphin, Fentanyl, Nalbuphin)', 'keine Anwendung < 21 kgKG (ca. 6 J.)'],
        ['Esketamin; Midazolam zur Analgosedierung', 'keine Anwendung < 10 kgKG (ca. 12 Monate)'],
        ['Amiodaron', 'keine Anwendung < 3 J. → Lidocain'],
        ['Salbutamol / Ipratropium', 'nicht < 4 J. / nicht < 6 J.'],
        ['Ibuprofen', 'nicht < 6 Monate / 7 kgKG; Paracetamol rektal nach Gewicht'],
        ['Glucose / VEL', '0,2 g/kgKG / 10 ml/kgKG (≤ 12 J.)'],
        ['Epinephrin Reanimation / Naloxon', '0,01 mg/kgKG / 0,01 mg/kgKG alle 2 min'],
        ['Krampfanfall Kind', 'BPR-Rahmen: Benzodiazepin nasal, buccal, i.m. oder rektal; > 10 kgKG max. 1 Repetition, < 10 kgKG keine. Dazu SAA Midazolam je Weg: buccal 3 Mon.–4 J. keine Repetition (ab 5 J. einmalig), nasal (MAD) Repetition erst > 10 kgKG']
      ], q: 'SAA/BPR 2025, PDF-S. 43–71, 147' }
    ],
    merke: [
      'Bradykardie beim Kind = Hypoxie, bis das Gegenteil bewiesen ist.',
      'Kinder kompensieren lange und dekompensieren plötzlich – Rekap-Zeit und Bewusstsein im Verlauf beobachten.',
      'Pseudokrupp: Ruhe, Schoß der Eltern, Prednison 100 mg rektal, Epinephrin 4 mg vernebelt.',
      'Epiglottitis: kein Spatel, sitzen lassen, Notarzt.',
      'Jede Kinderdosis über Gewicht + Hilfsmittel + laut wiederholen – 10-fach-Fehler vermeiden.'
    ],
    fallen: [
      'Kompendium: Prednisolon beim Pseudokrupp „alternativ 2 mg/kgKG i.v.“ – SAA: Pseudokrupp 100 mg rektal; 2 mg/kgKG i.v. ist die Dosis bei Bronchialobstruktion ≤ 12 J.',
      'Kompendium: Glucose beim Kind „0,5–1,0 g/kgKG“ – SAA Glucose 0,2 g/kgKG.',
      'Kompendium: O₂-Ziel „≥ 95 %“ beim Pseudokrupp – der BPR nennt nur „Sauerstoff bei Zyanose“, damit gilt die SAA Sauerstoff (92–96 %).',
      'Beim stabilen Pseudokrupp einen Zugang erzwingen – Weinen verstärkt die Obstruktion.',
      'Herzfrequenz 75/min beim Säugling für „normal“ halten – das ist bereits eine Hypoxie-Bradykardie.',
      'Beim 2-jährigen Kind mit 12 kg nach buccalem Midazolam wiederholen, „weil > 10 kg“ – SAA buccal 1–4 J.: keine Repetition; nasal (MAD) wäre sie möglich.'
    ],
    links: [['algo', 'pls'], ['mega', 'kind'], ['mega', 'saeugling'], ['fall', 'krupp'], ['fall', 'epiglottitis'], ['fall', 'fieberkrampf'], ['fall', 'fremdkoerper'], ['fall', 'verbrennung_kind'], ['med', 'adre'], ['med', 'predni'], ['med', 'midazolam'], ['med', 'paracetamol'], ['med', 'ibuprofen'], ['med', 'glukose'], ['inv', 'nasal'], ['inv', 'io']],
    quellen: ['Themenfeld-8-Kompendium, PDF-S. 4–9', 'SAA/BPR 2025, PDF-S. 43–71, 147–148, 151–152']
  },
  {
    sub: 'tf8-gyn', stand: '10.12.2026',
    kurz: 'Schwangere: **Linksseitenlage**, Blutung in der Spätschwangerschaft **nie vaginal tasten**, viele SAA-Medikamente sind in der Schwangerschaft kontraindiziert. Geburt nach **BPR Geburtsbegleitung** in 5 Schritten, Neugeborenes nach **BPR Erstversorgung / NLS**, dazu die Komplikationen (Atonie, Nabelschnurvorfall, Schulterdystokie).',
    abschnitte: [
      { t: 'Schwangerschaft – was ändert sich?', p: [
        'Ab ca. **20. SSW** drückt der Uterus in Rückenlage die V. cava inferior ab (Rückstrom deutlich vermindert) → **Linksseitenlage 15–30°** oder Uterus manuell nach links schieben',
        'Plazentagängige Medikamente: bis ca. 8. Woche Fehlbildungen (Embryopathie), danach Fetopathie',
        'SAA-**Kontraindikation Schwangerschaft**: Urapidil, Tranexamsäure, Esketamin, Fentanyl, Nalbuphin, Ibuprofen, Butylscopolamin, Dimetinden, Midazolam zur Analgosedierung; ASS im letzten Trimenon',
        'Bei jeder Frau im gebärfähigen Alter: letzte Regelblutung, mögliche Schwangerschaft, Mutterpass'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 10; SAA/BPR 2025, PDF-S. 43–71' },
      { t: 'Notfälle in der Schwangerschaft', tab: [
        ['Bild', 'Kreislauf', 'Schmerz / Uterus', 'Blutung / Leitsymptom'],
        ['Extrauteringravidität (Tubarruptur)', 'rascher hämorrhagischer Schock', 'plötzlicher einseitiger Unterbauchschmerz, Abwehrspannung', 'wenig Blutung außen, massiv innen; ggf. Schulterschmerz'],
        ['Vena-cava-Kompression', 'Hypotonie + Tachykardie nur in Rückenlage', 'keine Bauchschmerzen', 'Schwindel, Synkope; besser in Linksseitenlage'],
        ['Präeklampsie / Eklampsie / HELLP', 'RR ≥ 140/90 (schwer ≥ 160/110) nach der 20. SSW', 'HELLP: rechter Oberbauchschmerz', 'Kopfschmerz, Augenflimmern, Ödeme; Krampfanfall = Eklampsie'],
        ['Placenta praevia', 'Abfall entsprechend dem Blutverlust', 'schmerzlos, Uterus weich', 'plötzliche hellrote Blutung im 3. Trimenon'],
        ['Vorzeitige Plazentalösung', 'Schock stärker als die sichtbare Blutung', 'Dauerschmerz, brettharter Uterus', 'wenig dunkle Blutung, Kind akut gefährdet']
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 10' },
      { t: 'Maßnahmen bei Schwangerschaftsnotfällen', p: [
        'Blutung in der Spätschwangerschaft: **kein vaginales Tasten**, keine Tamponade; Fritsch-Lagerung (Vorlage vor die Vulva, Beine überkreuzt), Schocktherapie mit VEL, Notarzt, rascher Transport',
        'Präeklampsie / Eklampsie: Reizabschirmung, O₂ nach Bedarf, Linksseitenlage, Notarzt; **Urapidil ist in der Schwangerschaft SAA-KI**; Magnesiumsulfat ist Notarzt-Medikament',
        'Eklamptischer Anfall: antikonvulsiv **Midazolam** nach SAA (die KI Schwangerschaft gilt nur für die Analgosedierung)',
        'Reanimation einer Schwangeren: ALS mit manueller Uterusverlagerung nach links, frühe Voranmeldung zur Notsectio'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 10–11; SAA/BPR 2025, PDF-S. 61, 70' },
      { t: 'BPR Geburtsbegleitung – die 5 Schritte', p: [
        'Austreibungsphase: regelmäßige Wehen mind. alle 3–5 min, Uterus in der Wehe nicht eindrückbar, Kindsteil in der Vulva sichtbar, Klaffen des Anus → Geburt vor Ort; ein Blasensprung allein ist kein sicheres Zeichen',
        'KI gegen Geburt vor Ort: geburtsunmögliche Lage (Querlage, Placenta praevia, Missverhältnis), nicht beherrschbare Komplikation (vitale Blutung, Extremitätenvorfall, Uterusruptur)',
        '**1. Beobachten** – keine vaginale Untersuchung („gesehen, nicht getastet“); **2. Vorbereiten** – Wärme, Steinschnittlage, Tücher, Abnabelungsbesteck, i.v.-Zugang',
        '**3. Geburt** – Dammschutz = Kopfbremse; Kopf ohne Zug nach dorsal (vordere Schulter), dann nach ventral (hintere Schulter); kein Zug, kein Dammschnitt',
        '**4. Abnabeln** – nach bis zu 1 min, 15–20 cm vom Nabel; **5. Plazentarperiode** – Kind anlegen, Fundus und Blutung kontrollieren, Oxytocin 3–5 IE durch Notarzt; Plazenta mitnehmen'
      ], q: 'SAA/BPR 2025, PDF-S. 127–128' },
      { t: 'Erstversorgung und Reanimation des Neugeborenen', p: [
        'Abtrocknen, warm halten (RTW auf 25 °C, Ziel 36,5–37,5 °C), taktil stimulieren, Uhrzeit notieren; **kein routinemäßiges Absaugen**',
        'Vitales Kind: bis 60 s abwarten, dann abnabeln (2 Klemmen, 5 cm Abstand, 15–20 cm vom Nabel); **nicht atmend / schlaff / HF < 100 → sofort abnabeln**',
        'NLS: **5 Beatmungen** à 2–3 s mit ca. **30 cmH₂O**, **Raumluft** (21 %); dann AF 30/min; HF und Atmung **alle 30 s**',
        '**HF < 60/min** trotz Beatmung: Thoraxkompression **3 : 1**, 2-Daumen-Technik, 1/3 Thoraxtiefe, dann FiO₂ 1,0; Epinephrin **0,01 mg/kgKG**, Zugang i.o. erwägen',
        'Akzeptable präduktale SpO₂ (rechte Hand): 2 min 60 %, 3 min 70 %, 4 min 80 %, 5 min 85 %, 10 min 90 %; APGAR nach 1, 5, 10 min (7–10 / 4–6 / 0–3)'
      ], q: 'SAA/BPR 2025, PDF-S. 89–92' },
      { t: 'Geburtskomplikationen', tab: [
        ['Komplikation', 'Erkennen', 'Maßnahmen'],
        ['Postpartale Blutung', '≥ 500 ml; Ursachen 4 T: Tonus (am häufigsten), Trauma, Tissue (Plazentareste), Thrombin', 'Kind anlegen, Blase entleeren, Uterus halten und anreiben, VEL, Notarzt (Oxytocin, TXA ärztlich)'],
        ['Rissblutung', 'Blutung bei festem, kontrahiertem Uterus', 'lokale Kompression, kein Oxytocin-Effekt zu erwarten'],
        ['Nabelschnurvorfall', 'Nabelschnur sichtbar / tastbar vor dem Kind', 'Beckenhochlagerung (Knie-Ellenbogen), vorangehenden Teil hochschieben und halten, Nabelschnur feucht-warm abdecken, Eiltransport'],
        ['Schulterdystokie', 'Kopf geboren, zieht sich zurück („Turtle“)', 'McRoberts-Manöver + suprasymphysärer Druck; nie am Kopf ziehen, kein Fundusdruck'],
        ['Beckenendlage', 'Steiß / Beine voran', 'wenn möglich Transport; Manualhilfe nur durch Erfahrene (Lehrbuch)']
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 12–13; SAA/BPR 2025, PDF-S. 128' }
    ],
    merke: [
      'Ab der 20. SSW nie flach auf den Rücken – Linksseitenlage.',
      'Blutung in der Spätschwangerschaft: nicht tasten, nicht tamponieren.',
      'Urapidil, TXA, Esketamin, Fentanyl, Nalbuphin: SAA-KI Schwangerschaft.',
      'Neugeborenes: abtrocknen, warm, stimulieren – Beatmung mit Raumluft, Kompression 3 : 1 erst bei HF < 60.',
      'Atonie: Kind anlegen, Blase leer, Uterus halten und anreiben.'
    ],
    fallen: [
      'Kompendium: „1 g TXA bei PPH“ als Rettungsdienst-Maßnahme – SAA Tranexamsäure: Indikation nur Trauma, KI Schwangerschaft; postpartal entscheidet der Notarzt.',
      'Neugeborenes initial mit 100 % O₂ beatmen – BPR NLS: Raumluft; FiO₂ 1,0 erst bei Thoraxkompressionen.',
      'NLS mit 15 : 2 oder ohne die 5 initialen Beatmungen.',
      'An der Nabelschnur ziehen, um die Plazenta zu holen – Gefahr der Uterusinversion.',
      'Kompendium: Abnabelklemmen „3 cm Abstand“ – BPR Erstversorgung: 5 cm Abstand, 15–20 cm vom Nabel.'
    ],
    links: [['algo', 'neugeborene'], ['algo', 'nls'], ['score', 'apgar'], ['fall', 'geburt'], ['fall', 'geburt2'], ['fall', 'atonie'], ['fall', 'nabelschnur'], ['fall', 'eklampsie'], ['fall', 'venacava'], ['fall', 'praevia'], ['fall', 'eug'], ['med', 'urapidil'], ['med', 'txa'], ['med', 'midazolam'], ['med', 'vel'], ['med', 'adre']],
    quellen: ['Themenfeld-8-Kompendium, PDF-S. 10–14', 'SAA/BPR 2025, PDF-S. 89–92, 127–128']
  },
  {
    sub: 'tf8-psych', stand: '10.12.2026',
    kurz: 'Psychiatrische Notfälle machen rund jeden zehnten Einsatz aus. Erst **Eigenschutz**, dann **organische Ursachen ausschließen** (BZ, SpO₂, Temperatur, EKG), dann deeskalieren. Dazu die Rechtslage nach **BPR Einwilligungsfähigkeit / Transportverweigerung** und PsychKG sowie Grundlagen zu **Delir und Sedierung** (S3-DAS).',
    abschnitte: [
      { t: 'Begriffe', p: [
        '**Psychiatrischer Notfall**: akute psychische Störung mit Gefahr für Leben oder Gesundheit des Betroffenen oder anderer',
        '**Psychose** (z.B. Schizophrenie): Realitätsbezug gestört – Wahn, Halluzinationen, Ich-Störungen; **Neurose** (z.B. Angststörung): Realitätsbezug erhalten',
        '**Erregungszustand**: gesteigerter Antrieb, Enthemmung, Kontrollverlust – psychiatrisch oder organisch (Hypoglykämie, Drogen, Entzug, Demenz)',
        '**Delir**: akuter, fluktuierender Verwirrtheitszustand mit **immer organischer Ursache** (Entzug, Infekt / Sepsis, Exsikkose, Hypoglykämie, Hypoxie, Hirnblutung, Medikamente)'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 15' },
      { t: 'Eigenschutz und somatischer Ausschluss', p: [
        'Einsatzstelle: Abstand halten, nach Waffen / gefährlichen Gegenständen schauen, **Fluchtweg frei**, Raum nie mit dem Rücken zum Patienten verlassen; früh Polizei',
        'Fremdanamnese (Angehörige, Betreuer, Polizei) ist oft entscheidend',
        'Immer **<c>ABCDE + Basismonitoring**: AF, SpO₂, Puls, RR, **Blutzucker**, **Temperatur**, GCS, 12-Kanal-EKG',
        'Gefährliche Mimics: Hypoglykämie, Hypoxie, Schlaganfall / Blutung, Sepsis, CO-Vergiftung, Intoxikation; Panikattacke erst nach Ausschluss von ACS / LAE'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 15 und 17' },
      { t: 'Krankheitsbilder im Überblick', tab: [
        ['Bild', 'Leitsymptome', 'Worauf achten'],
        ['Akuter Erregungszustand', 'Unruhe, Schreien, Enthemmung, Aggressivität', 'Eigenschutz; plötzliche Ruhe kann trügen'],
        ['Delir', 'Desorientierung, optische Halluzinationen, Tremor, Schwitzen, Tachykardie, Fieber', 'immer organisch; nachts schlimmer; hypoaktives Delir wird oft übersehen'],
        ['Schizophrenie / Psychose', 'Wahn, Stimmenhören (befehlende Stimmen), Ich-Störungen', 'Wahn nicht ausreden; Eigen- und Fremdgefährdung'],
        ['Depression / Suizidalität', 'Hoffnungslosigkeit, Schuldgefühle, Todeswünsche', 'Suizidalität direkt erfragen; plötzliche Ruhe = Warnsignal; nie allein lassen'],
        ['Angst- / Panikattacke', 'Todesangst, Hyperventilation, Engegefühl, Tachykardie', 'somatische Ursachen ausschließen (EKG, BZ)']
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 15–16' },
      { t: 'Vorgehen und Medikamente', p: [
        '**Talk down**: ruhig, klar, kurze Sätze, auf Augenhöhe, ohne Drohung; Wahninhalte nicht diskutieren',
        'Suizidalität: offen ansprechen, gefährliche Gegenstände entfernen, Patient **keinen Moment allein** lassen (auch nicht auf der Toilette)',
        'Die SAA sehen **keine NotSan-Sedierung bei isolierter psychiatrischer Erregung** vor – Midazolam nur beim Krampfanfall und zur Analgosedierung mit Esketamin → Notarzt nachfordern',
        'Notarzt-Medikamente (Lehrbuch): Benzodiazepine (z.B. Lorazepam), Neuroleptika (Haloperidol – i.v. nur unter EKG-Monitoring, QT-Verlängerung)'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 16; SAA/BPR 2025, PDF-S. 61' },
      { t: 'Recht: Einwilligung, Verweigerung, Unterbringung', p: [
        'Einwilligungsfähig ist, wer Informationen versteht, verarbeitet, bewertet und seinen Willen bestimmen kann (BPR)',
        'Gegen Einwilligungsfähigkeit sprechen u.a.: **GCS < 15**, örtliche / zeitliche / situative Desorientierung, erhebliche Alkohol- / Drogen- / Medikamentenwirkung, Zustand **unmittelbar nach Krampfanfall oder Hypoglykämie**, Delir, Demenz, Wahn, Manie, Depression, **Suizidalität**',
        'Minderjährige: < 14 J. nicht einwilligungsfähig, > 16 J. oft schon (Einzelfall); entscheidend sind die Sorgeberechtigten',
        'Verweigerung bei hoher Behandlungspflichtigkeit: verschärfte Aufklärung, Notarzt / TNA hinzuziehen; nicht einwilligungsfähig → gesetzlichen Vertreter einbeziehen, Notarzt, Angehörige einbeziehen; Dokumentation',
        '**PsychKG** (Landesrecht): psychische Störung + akute erhebliche Eigen- oder Fremdgefährdung + nicht anders abwendbar; Anordnung durch die zuständige Stelle / Arzt, Zwang durch die Polizei, richterliche Entscheidung zeitnah. NotSan wenden Zwang nur im Rahmen von **Notwehr (§ 32 StGB)** oder **Notstand (§ 34 StGB)** an'
      ], q: 'SAA/BPR 2025, PDF-S. 16–17; Themenfeld-8-Kompendium, PDF-S. 16 (PsychKG = Landesrecht)' },
      { t: 'Delir und Sedierung (S3-DAS, Grundlagen)', p: [
        'Ziel der Leitlinie: Patienten **wach, aufmerksam, schmerz-, angst- und delirfrei**; Ziel-RASS **0 bis −1**',
        '**RASS**: +4 streitlustig … 0 wach und ruhig … −3 Bewegung auf Ansprache ohne Blickkontakt … −5 nicht erweckbar',
        '**CAM-ICU** (nur ab RASS ≥ −3): akuter / fluktuierender Verlauf + Aufmerksamkeitsstörung + (veränderte Bewusstseinslage oder unorganisiertes Denken)',
        'Risikofaktoren: hohes Alter, Demenz, Benzodiazepine, anticholinerge Medikamente, Hypoxie, Sepsis, BZ-Entgleisung, Fixierung, Schlafentzug, fehlende Brille / Hörgerät',
        'Vorbeugung ohne Medikamente: Reorientierung, Brille / Hörgerät **mit in die Klinik geben**; Unruhe ist oft Schmerz, Hypoxie oder Harnverhalt – zuerst danach suchen'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 18–19 (S3-Leitlinie DAS 001/012)' }
    ],
    merke: [
      'Eigenschutz zuerst – Fluchtweg frei, früh Polizei.',
      'Jede psychische Auffälligkeit: Blutzucker, SpO₂, Temperatur, EKG.',
      'Delir ist immer organisch.',
      'GCS < 15, Intoxikation, Suizidalität → Verweigerung nicht wirksam.',
      'Keine NotSan-Sedierung bei isolierter Erregung – Notarzt.'
    ],
    fallen: [
      'Transportverweigerung eines alkoholisierten, desorientierten Patienten (GCS 14) unterschreiben lassen und gehen – nach BPR nicht einwilligungsfähig.',
      'Selbst fixieren oder „einweisen“ – Zwang und Unterbringung sind Sache von Polizei, Arzt und Gericht (Ausnahme: Notwehr / Notstand).',
      'Wahnvorstellungen ausreden wollen – verstärkt Misstrauen und Erregung.',
      'Midazolam zur Beruhigung eines erregten Patienten durch den NotSan – keine SAA-Indikation.',
      'Kompendium: Morphin-KI „RRsys < 90 mmHg“ – steht nicht in der SAA-KI-Liste (Blutdruckabfall ist UAW, Vorsicht im Schock).'
    ],
    links: [['sz', 'psych'], ['fall', 'hypo'], ['fall', 'hypervent'], ['fall', 'opioid'], ['fall', 'sepsis'], ['fall', 'co'], ['score', 'gcs'], ['score', 'qsofa'], ['med', 'midazolam'], ['med', 'glukose'], ['med', 'naloxon']],
    quellen: ['Themenfeld-8-Kompendium, PDF-S. 15–20', 'SAA/BPR 2025, PDF-S. 16–17, 61']
  }
);

window.ET_LERN.fragen.push(
  // ---------- tf8-kind ----------
  ['tf8-kind', 'Warum entwickeln Kinder bei Atemstörungen schneller eine Hypoxie als Erwachsene?', ['kleine funktionelle Residualkapazität', 'etwa doppelt so hoher O₂-Verbrauch pro kg', 'Atemminutenvolumen steigt fast nur über die Frequenz', 'größere Lungenreserve'], [0, 1, 2], 'Kleine Reserve + hoher Bedarf → schnelle Erschöpfung und Hypoxie.', 'TF8'],
  ['tf8-kind', 'Warum ist das Herzzeitvolumen beim Kleinkind stark frequenzabhängig?', ['das Schlagvolumen ist weitgehend starr', 'das Herz hat weniger Muskelmasse', 'deshalb führt eine Hypoxie-Bradykardie schnell zum Kreislaufkollaps', 'Kinder haben keine Sympathikusreaktion'], [0, 1, 2], 'HZV = SV × HF; sinkt die HF, sinkt das HZV.', 'TF8'],
  ['tf8-kind', 'Wie hoch ist das Blutvolumen eines Kindes ungefähr?', ['80–85 ml/kgKG', '40 ml/kgKG', '150 ml/kgKG', '20 ml/kgKG'], [0], 'Ein 12-kg-Kind hat nur etwa 1 l Blut – kleine Verluste sind relevant.', 'TF8'],
  ['tf8-kind', 'Wo liegt beim Kleinkind die engste Stelle des Atemwegs (Kompendium)?', ['subglottisch auf Höhe des Ringknorpels', 'an den Stimmlippen', 'in der Trachea über der Carina', 'im Nasenrachen'], [0], 'Schon eine dünne Schleimhautschwellung (Pseudokrupp) erhöht den Widerstand stark.', 'TF8'],
  ['tf8-kind', 'Was gehört zu „Appearance“ im Pädiatrischen Beurteilungsdreieck (TICLS)?', ['Tonus', 'Interaktion / Tröstbarkeit', 'Blick und Sprache / Schreien', 'Blutdruck'], [0, 1, 2], 'TICLS: Tone, Interactivity, Consolability, Look / Gaze, Speech / Cry – ohne Berührung, in 15–30 s.', 'TF8'],
  ['tf8-kind', 'Welche Schritte sieht der BPR Obstruktion der oberen Atemwege (Säugling / Kleinkind) nach Ausschluss eines Fremdkörpers vor?', ['Prednison als Zäpfchen', 'Epinephrin-Vernebelung', 'bei fehlender Besserung erneut Epinephrin vernebeln', 'Salbutamol als erstes Mittel'], [0, 1, 2], 'Salbutamol wirkt auf die unteren Atemwege, nicht auf die subglottische Schwellung.', 'SAA/BPR 2025, PDF-S. 151'],
  ['tf8-kind', 'Welche begleitenden Maßnahmen nennt der BPR bei Pseudokrupp?', ['Kind und Eltern beruhigen', 'Kind auf dem Schoß der Bezugsperson lassen', 'kühle, feuchte Luft', 'Rachen mit dem Spatel inspizieren'], [0, 1, 2], 'Stress verstärkt die Obstruktion.', 'SAA/BPR 2025, PDF-S. 152'],
  ['tf8-kind', 'Wann gibt der BPR bei oberer Atemwegsobstruktion des Kleinkindes Sauerstoff an?', ['bei Zyanose', 'immer 15 l/min', 'nie', 'erst nach Intubation'], [0], 'Ziel dann nach SAA Sauerstoff 92–96 %; das Kompendium nennt „≥ 95 %“.', 'SAA/BPR 2025, PDF-S. 152'],
  ['tf8-kind', 'Welche Prednison-Dosis nennt die SAA beim Pseudokrupp?', ['100 mg rektal', '2 mg/kgKG i.v.', '250 mg i.v.', '10 mg oral'], [0], '2 mg/kgKG i.v. (max. 80 mg) ist die Dosis bei Bronchialobstruktion ≤ 12 J., 250 mg die Anaphylaxie-Dosis > 12 J.', 'SAA/BPR 2025, PDF-S. 66'],
  ['tf8-kind', 'Welche Fehler verursachen nach Leitlinie die schwersten Medikamentenfehler beim Kind?', ['Zehnerpotenz-Rechenfehler', 'Fehler beim Aufziehen und Verdünnen', 'Verwechslung ähnlich aussehender Ampullen', 'zu langsames Spritzen'], [0, 1, 2], 'Gegenmittel: Gewicht festlegen, Hilfsmittel, Beschriftung, Closed-Loop-Kommunikation.', 'TF8'],
  ['tf8-kind', 'Ein stark übergewichtiges 10-jähriges Kind braucht ein Opioid. Nach welchem Gewicht wird dosiert?', ['nach dem Normalgewicht (Idealgewicht) und titriert', 'nach dem tatsächlichen Gewicht', 'immer nach Erwachsenendosis', 'nach dem Gewicht der Eltern'], [0], 'Sedativa und Opioide verteilen sich kaum ins Fett (S2k-LL 001/033).', 'TF8'],
  ['tf8-kind', 'Ein 4-jähriges Kind (16 kgKG) hat eine Unterarmfraktur mit NRS 8. Was darf der NotSan nach SAA geben?', ['Esketamin nasal 1 mg/kgKG = 16 mg', 'Ibuprofen 150 mg p.o. bzw. Paracetamol nach Gewicht', 'Morphin 0,05 mg/kgKG i.v.', 'Fentanyl 2 µg/kgKG nasal'], [0, 1], 'Opioide: keine Anwendung < 21 kgKG. Esketamin ab 10 kgKG möglich.', 'SAA/BPR 2025, PDF-S. 50, 57, 62'],
  ['tf8-kind', 'Welche Repetitionsregel nennt der BPR Krampfanfall Kind für das Benzodiazepin?', ['> 10 kgKG maximal 1 Repetition', '< 10 kgKG keine Repetition', 'beliebig wiederholen bis der Anfall endet', 'erst nach 20 min wiederholen'], [0, 1], 'Innerhalb dieses Rahmens gilt die SAA Midazolam je Weg: buccal erst ab 5 Jahren eine Repetition, nasal (MAD) erst > 10 kgKG.', 'SAA/BPR 2025, PDF-S. 147'],
  ['tf8-kind', 'Ben (2 Jahre, 12 kgKG) krampft seit 6 Minuten. Welche Aussagen zur Midazolam-Repetition stimmen?', ['nach 5 mg buccal ist keine Repetition erlaubt (SAA: 1–4 Jahre)', 'nach 5 mg nasal (MAD) ist eine Repetition möglich (> 10 kgKG)', 'der Applikationsweg entscheidet über die Repetition mit', 'buccal ist ab 10 kgKG immer eine Repetition erlaubt'], [0, 1, 2], 'BPR Krampfanfall Kind: > 10 kgKG max. 1 Repetition – die SAA Midazolam begrenzt je Weg weiter. Soll die Repetition offen bleiben, nasal geben.', 'SAA/BPR 2025, PDF-S. 61, 147'],

  // ---------- tf8-gyn ----------
  ['tf8-gyn', 'Welche SAA-Medikamente sind in der Schwangerschaft kontraindiziert?', ['Urapidil', 'Tranexamsäure', 'Esketamin', 'Paracetamol'], [0, 1, 2], 'Paracetamol steht bei Schwangerschaft nur unter „Vorsicht“. Ebenfalls KI: Fentanyl, Nalbuphin, Ibuprofen, Butylscopolamin, Dimetinden.', 'SAA/BPR 2025, PDF-S. 43–71'],
  ['tf8-gyn', 'Eine Schwangere krampft (Eklampsie). Darf der NotSan Midazolam geben?', ['ja, antikonvulsiv nach SAA – die KI Schwangerschaft gilt nur für die Analgosedierung', 'nein, Midazolam ist in der Schwangerschaft immer KI', 'nur nach Rücksprache mit der Hebamme', 'nur rektal'], [0], 'Magnesiumsulfat ist das Mittel der Wahl, aber ärztlich.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf8-gyn', 'Was unterscheidet die vorzeitige Plazentalösung von der Placenta praevia?', ['Lösung: Dauerschmerz und brettharter Uterus', 'Lösung: Schock stärker als die sichtbare Blutung', 'Praevia: schmerzlose hellrote Blutung', 'Praevia: brettharter Uterus'], [0, 1, 2], 'Bei beiden: nicht vaginal tasten.', 'TF8'],
  ['tf8-gyn', 'Woran erkennst du die Austreibungsphase (BPR Geburtsbegleitung)?', ['Wehen mind. alle 3–5 min, Uterus in der Wehe nicht eindrückbar', 'Kindsteil in der Vulva sichtbar', 'Klaffen des Anus', 'Blasensprung allein'], [0, 1, 2], 'Ein vorzeitiger Blasensprung ist kein sicheres Zeichen einer unmittelbar nahenden Geburt.', 'SAA/BPR 2025, PDF-S. 127–128'],
  ['tf8-gyn', 'Welche Situationen sind nach BPR eine Kontraindikation gegen die Geburt vor Ort?', ['Querlage', 'Placenta praevia', 'Vorfall fetaler Extremitäten', 'Mehrgebärende'], [0, 1, 2], 'Weitere: Missverhältnis Kopf / Becken, vital bedrohliche Blutung, Uterusruptur.', 'SAA/BPR 2025, PDF-S. 128'],
  ['tf8-gyn', 'Wie entwickelst du das Kind nach BPR Geburtsbegleitung?', ['Kopf ohne Zug nach dorsal senken (vordere Schulter)', 'dann nach ventral heben (hintere Schulter)', 'Dammschutz als Kopfbremse', 'routinemäßiger Dammschnitt'], [0, 1, 2], 'Kein Zug an Kindsteilen, kein Dammschnitt.', 'SAA/BPR 2025, PDF-S. 128'],
  ['tf8-gyn', 'Wie wird ein vitales Neugeborenes nach BPR abgenabelt?', ['nach bis zu 60 s', '2 Klemmen im Abstand von 5 cm', '15–20 cm vom Nabel entfernt', 'sofort direkt am Bauch'], [0, 1, 2], 'Nicht atmende oder schlaffe Neugeborene werden sofort abgenabelt.', 'SAA/BPR 2025, PDF-S. 90'],
  ['tf8-gyn', 'Wie beginnst du die Beatmung beim Neugeborenen nach BPR NLS?', ['5 Beatmungen à 2–3 s', 'ca. 30 cmH₂O', 'mit Raumluft (21 %)', 'sofort mit FiO₂ 1,0 und 15 l/min'], [0, 1, 2], 'FiO₂ wird nach präduktaler SpO₂ angepasst; 1,0 erst, wenn Thoraxkompressionen nötig sind.', 'SAA/BPR 2025, PDF-S. 91–92'],
  ['tf8-gyn', 'Wann beginnst du beim Neugeborenen mit Thoraxkompressionen und in welchem Verhältnis?', ['HF < 60/min trotz suffizienter Beatmung, 3 : 1', 'HF < 100/min, 15 : 2', 'sofort nach Geburt, 30 : 2', 'HF < 80/min, 5 : 1'], [0], 'Auch ohne Lebenszeichen. 2-Daumen-Technik, 1/3 Thoraxtiefe.', 'SAA/BPR 2025, PDF-S. 91'],
  ['tf8-gyn', 'Welche präduktale SpO₂ ist 5 Minuten nach der Geburt akzeptabel?', ['85 %', '60 %', '95 %', '100 %'], [0], '2 min 60 %, 3 min 70 %, 4 min 80 %, 5 min 85 %, 10 min 90 % – Messung an der rechten Hand.', 'SAA/BPR 2025, PDF-S. 89'],
  ['tf8-gyn', 'Was sind die 4 T der postpartalen Blutung?', ['Tonus', 'Trauma', 'Tissue (Plazentareste) und Thrombin', 'Temperatur'], [0, 1, 2], 'Tonus (Atonie) ist die häufigste Ursache.', 'TF8'],
  ['tf8-gyn', 'Darf der NotSan bei postpartaler Blutung nach SAA Tranexamsäure geben?', ['nein – SAA-Indikation ist nur das Trauma; Entscheidung des Notarztes', 'ja, immer 1 g', 'ja, aber nur vor der Geburt des Kindes', 'ja, 15 mg/kgKG ohne Höchstdosis'], [0], 'Das Kompendium nennt „1 g TXA bei PPH“ – das ist keine NotSan-Maßnahme nach SAA.', 'SAA/BPR 2025, PDF-S. 69'],

  // ---------- tf8-psych ----------
  ['tf8-psych', 'Was unterscheidet eine Psychose von einer Neurose?', ['bei der Psychose ist der Realitätsbezug gestört', 'Wahn und Halluzinationen sprechen für eine Psychose', 'bei der Neurose bleibt der Realitätsbezug erhalten', 'Neurosen sind immer organisch'], [0, 1, 2], 'Beispiele: Schizophrenie (Psychose), Angststörung (Neurose).', 'TF8'],
  ['tf8-psych', 'Was gehört bei jedem psychiatrischen Notfall zur Basisdiagnostik?', ['Blutzucker', 'SpO₂ und Temperatur', '12-Kanal-EKG', 'Röntgen-Thorax'], [0, 1, 2], 'Hypoglykämie, Hypoxie, Infekt und Rhythmusstörungen können psychische Symptome machen.', 'TF8'],
  ['tf8-psych', 'Welche Aussagen zum Delir stimmen?', ['es hat immer eine organische Ursache', 'optische Halluzinationen (z.B. kleine Tiere) sind typisch', 'Verschlechterung abends / nachts ist typisch', 'ein Delir ist immer hyperaktiv'], [0, 1, 2], 'Das hypoaktive Delir ist häufig und wird ohne Screening übersehen.', 'TF8'],
  ['tf8-psych', 'Was spricht nach BPR gegen die Einwilligungsfähigkeit?', ['GCS < 15', 'Zustand unmittelbar nach Krampfanfall oder Hypoglykämie', 'Suizidalität', 'Alter über 70 Jahre'], [0, 1, 2], 'Weitere: Desorientierung, erhebliche Alkohol- / Drogenwirkung, Delir, Demenz, Wahn, Manie, Depression.', 'SAA/BPR 2025, PDF-S. 16'],
  ['tf8-psych', 'Ab welchem Alter gelten Minderjährige nach BPR als Anhaltswert „oft schon einwilligungsfähig“?', ['über 16 Jahre', 'ab 10 Jahren', 'erst ab 18 Jahren', 'ab 12 Jahren'], [0], 'Unter 14 Jahren gelten Kinder als nicht einwilligungsfähig; dazwischen Einzelfall.', 'SAA/BPR 2025, PDF-S. 16'],
  ['tf8-psych', 'Ein alkoholisierter Mann (GCS 14, desorientiert) mit Kopfprellung lehnt den Transport ab. Was gilt?', ['die Ablehnung ist nicht wirksam – nicht einwilligungsfähig', 'Notarzt hinzuziehen', 'nicht einfach gehen, sondern Gefährdung abwenden und dokumentieren', 'Unterschrift genügt, dann Einsatz beenden'], [0, 1, 2], 'BPR Transportverweigerung + Einwilligungsfähigkeit.', 'SAA/BPR 2025, PDF-S. 16–17'],
  ['tf8-psych', 'Was gilt beim einwilligungsfähigen Patienten mit hoher Behandlungspflichtigkeit, der ablehnt (BPR)?', ['verschärfte Aufklärung', 'Notarzt / TNA hinzuziehen', 'Angehörige einbeziehen und dokumentieren', 'Transport gegen seinen Willen durch den RD'], [0, 1, 2], 'Ein einwilligungsfähiger Patient darf ablehnen – Zwang wäre Freiheitsberaubung / Nötigung.', 'SAA/BPR 2025, PDF-S. 17'],
  ['tf8-psych', 'Welche Voraussetzungen hat eine Unterbringung nach PsychKG (Grundsatz)?', ['psychische Erkrankung', 'akute erhebliche Eigen- oder Fremdgefährdung', 'Gefahr nicht anders abwendbar', 'Wunsch der Angehörigen'], [0, 1, 2], 'Anordnung durch die zuständige Stelle / Arzt, Zwang durch die Polizei, richterliche Entscheidung – Details regelt das Landesrecht.', 'TF8'],
  ['tf8-psych', 'Darf der NotSan einem erregten, nicht krampfenden Patienten Midazolam zur Beruhigung geben?', ['nein – keine SAA-Indikation; Notarzt nachfordern', 'ja, 10 mg nasal', 'ja, 2 mg i.v.', 'ja, wenn die Polizei zustimmt'], [0], 'SAA Midazolam: Krampfanfall und Analgosedierung mit Esketamin.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf8-psych', 'Welcher RASS-Bereich ist laut S3-DAS das Regelziel der Sedierung?', ['0 bis −1', '−3 bis −4', '+1 bis +2', '−5'], [0], 'Wach, aufmerksam, kooperativ. Tiefe Sedierung nur bei strenger Indikation.', 'TF8'],
  ['tf8-psych', 'Ein unruhiger älterer Patient wirkt delirant. Woran denkst du zuerst?', ['Schmerz', 'Hypoxie', 'Harnverhalt / Hypoglykämie', 'ein Benzodiazepin zur Beruhigung'], [0, 1, 2], 'Benzodiazepine fördern bei Älteren ein Delir (Ausnahme: Alkoholentzugsdelir, ärztlich).', 'TF8']
);

window.ET_LERN.karten.push(
  // ---------- tf8-kind ----------
  ['tf8-kind', 'Kind: physiologische Besonderheiten?', ['kleine FRK, hoher O₂-Verbrauch → schnelle Hypoxie', 'engste Stelle subglottisch (Ringknorpel)', 'HZV frequenzabhängig: Hypoxie → Bradykardie', 'Blutvolumen 80–85 ml/kg, späte abrupte Dekompensation', 'schnelle Auskühlung'], 'TF8'],
  ['tf8-kind', 'PBD – was beurteilst du ohne Berührung?', ['Erscheinungsbild (TICLS)', 'Atemarbeit', 'Hautdurchblutung', '15–30 s, danach <c>ABCDE'], 'TF8'],
  ['tf8-kind', 'Pseudokrupp vs. Epiglottitis – die Unterschiede?', ['Krupp: viral, langsam, bellender Husten, Stridor, < 38,5 °C', 'Epiglottitis: bakteriell, perakut, > 38,5 °C, kein Husten, kloßig, Speichelfluss, Tripod', 'Epiglottitis: kein Spatel, Notarzt'], 'SAA/BPR 2025, PDF-S. 152'],
  ['tf8-kind', 'BPR Obstruktion obere Atemwege – Ablauf?', ['Basismaßnahmen, O₂ bei Zyanose', 'Fremdkörper? → BPR A-Problem', 'sonst Prednison supp. + Epinephrin 4 mg vernebelt', 'keine Besserung → erneut vernebeln, NA / Transport abwägen'], 'SAA/BPR 2025, PDF-S. 151'],
  ['tf8-kind', 'Gewicht beim Kind schätzen?', ['Eltern fragen oder Notfalllineal (längenbezogen)', '(Alter + 4) × 2 kg ab 1 J.', 'Fünf-Finger-Regel: 1 J. 10 kg, 3 J. 15, 5 J. 20, 7 J. 25, 9 J. 30', 'bei Adipositas: Normalgewicht für Opioide / Sedativa'], 'TF8'],
  ['tf8-kind', 'Medikamentensicherheit Kind – Barrieren?', ['Gewicht festlegen und notieren', 'Hilfsmittel (Tabelle, Lineal, Rechner)', 'Closed-Loop: Wirkstoff, Konzentration, Dosis laut wiederholen', 'erst Trägerlösung, dann Wirkstoff; Spritzen beschriften'], 'TF8'],
  ['tf8-kind', 'SAA-Grenzen beim Kind – die wichtigsten?', ['< 21 kgKG: kein Morphin, Fentanyl, Nalbuphin', '< 10 kgKG: kein Esketamin, keine Midazolam-Analgosedierung', '< 3 J.: kein Amiodaron', '< 4 J.: kein Salbutamol; < 6 J.: kein Ipratropium'], 'SAA/BPR 2025, PDF-S. 43–71'],
  ['tf8-kind', 'Kinderdosen ohne Rechenfehler?', ['Glucose 0,2 g/kgKG', 'VEL 10 ml/kgKG', 'Epinephrin CPR 0,01 mg/kgKG', 'Naloxon 0,01 mg/kgKG alle 2 min'], 'SAA/BPR 2025, PDF-S. 49, 54, 64, 71'],
  ['tf8-kind', 'Krampfanfall Kind – Repetition?', ['BPR-Rahmen: > 10 kgKG max. 1 Repetition, < 10 kgKG keine', 'SAA Midazolam buccal: 3 Mon.–4 J. keine Repetition, ab 5 J. einmal', 'SAA Midazolam nasal (MAD): Repetition erst > 10 kgKG', 'der Weg entscheidet mit – beides prüfen'], 'SAA/BPR 2025, PDF-S. 61, 147'],

  // ---------- tf8-gyn ----------
  ['tf8-gyn', 'SAA-KI Schwangerschaft – welche Medikamente?', ['Urapidil, Tranexamsäure', 'Esketamin, Fentanyl, Nalbuphin', 'Ibuprofen, Butylscopolamin, Dimetinden', 'Midazolam zur Analgosedierung; ASS im letzten Trimenon'], 'SAA/BPR 2025, PDF-S. 43–71'],
  ['tf8-gyn', 'Notfälle in der Schwangerschaft – Leitsymptome?', ['EUG: einseitiger Schmerz, Schock, wenig Blutung außen', 'Vena-cava: Hypotonie nur in Rückenlage', 'Präeklampsie: RR ≥ 140/90 nach 20. SSW, Kopfschmerz, Augenflimmern', 'Praevia schmerzlos hellrot – Lösung Schmerz, harter Uterus'], 'TF8'],
  ['tf8-gyn', 'BPR Geburtsbegleitung – 5 Schritte?', ['1. beobachten (nicht tasten)', '2. vorbereiten (Wärme, Steinschnittlage, Tücher, Zugang)', '3. Geburt: Dammschutz, ohne Zug', '4. abnabeln nach bis zu 1 min', '5. Plazentarperiode: anlegen, Fundus / Blutung kontrollieren'], 'SAA/BPR 2025, PDF-S. 127–128'],
  ['tf8-gyn', 'Kontraindikationen gegen Geburt vor Ort?', ['Querlage, Placenta praevia, Missverhältnis Kopf / Becken', 'vital bedrohliche Blutung', 'Vorfall fetaler Extremitäten, Uterusruptur'], 'SAA/BPR 2025, PDF-S. 128'],
  ['tf8-gyn', 'Erstversorgung Neugeborenes?', ['abtrocknen, warm halten (RTW 25 °C), stimulieren', 'kein routinemäßiges Absaugen', 'vital: bis 60 s warten, dann abnabeln (15–20 cm, Klemmen 5 cm Abstand)', 'avital / HF < 100: sofort abnabeln'], 'SAA/BPR 2025, PDF-S. 89–90'],
  ['tf8-gyn', 'NLS – die Zahlen?', ['5 Beatmungen à 2–3 s, ca. 30 cmH₂O, Raumluft', 'HF / Atmung alle 30 s', 'HF < 60: 3 : 1, dann FiO₂ 1,0', 'Epinephrin 0,01 mg/kgKG, i.o. erwägen'], 'SAA/BPR 2025, PDF-S. 91–92'],
  ['tf8-gyn', 'Präduktale SpO₂-Ziele nach Geburt?', ['2 min 60 %', '3 min 70 %', '4 min 80 %', '5 min 85 %', '10 min 90 %'], 'SAA/BPR 2025, PDF-S. 89'],
  ['tf8-gyn', 'Postpartale Blutung / Atonie – Maßnahmen?', ['4 T: Tonus, Trauma, Tissue, Thrombin', 'Kind anlegen, Blase entleeren', 'Uterus halten und anreiben, VEL', 'Notarzt: Oxytocin; TXA ärztlich'], 'SAA/BPR 2025, PDF-S. 128'],
  ['tf8-gyn', 'Nabelschnurvorfall und Schulterdystokie?', ['Vorfall: Becken hoch, vorangehenden Teil hochhalten, Schnur feucht-warm, Eiltransport', 'Dystokie: McRoberts + suprasymphysärer Druck', 'nie am Kopf ziehen, kein Fundusdruck'], 'TF8'],

  // ---------- tf8-psych ----------
  ['tf8-psych', 'Psychiatrischer Notfall – erste Schritte?', ['Eigenschutz: Abstand, Fluchtweg, Waffen?, Polizei', '<c>ABCDE + BZ, SpO₂, Temperatur, EKG', 'Fremdanamnese', 'Talk down'], 'TF8'],
  ['tf8-psych', 'Delir – Kennzeichen?', ['akut, fluktuierend, Aufmerksamkeitsstörung', 'immer organische Ursache', 'optische Halluzinationen, vegetative Zeichen', 'hypoaktive Form wird oft übersehen'], 'TF8'],
  ['tf8-psych', 'Was spricht gegen Einwilligungsfähigkeit (BPR)?', ['GCS < 15, Desorientierung', 'erhebliche Alkohol- / Drogenwirkung', 'direkt nach Krampfanfall / Hypoglykämie', 'Delir, Demenz, Wahn, Manie, Depression, Suizidalität'], 'SAA/BPR 2025, PDF-S. 16'],
  ['tf8-psych', 'Transportverweigerung – Vorgehen (BPR)?', ['Behandlungspflichtigkeit einschätzen', 'Einwilligungsfähigkeit prüfen', 'verschärfte Aufklärung, NA / TNA, Angehörige / Vertreter einbeziehen', 'dokumentieren'], 'SAA/BPR 2025, PDF-S. 17'],
  ['tf8-psych', 'Suizidalität – Verhalten?', ['direkt und offen ansprechen', 'nicht allein lassen (auch Toilette)', 'gefährliche Gegenstände entfernen', 'plötzliche Ruhe = Warnsignal'], 'TF8'],
  ['tf8-psych', 'PsychKG und Zwang?', ['psychische Störung + akute erhebliche Gefährdung + nicht anders abwendbar', 'Anordnung zuständige Stelle / Arzt, Zwang durch Polizei, Richter', 'NotSan: nur Notwehr § 32 / Notstand § 34 StGB'], 'TF8'],
  ['tf8-psych', 'RASS und CAM-ICU (S3-DAS)?', ['Ziel-RASS 0 bis −1', 'CAM-ICU nur ab RASS ≥ −3', 'CAM-ICU: akut / fluktuierend + Unaufmerksamkeit + (Bewusstsein verändert oder Denken unorganisiert)'], 'TF8'],
  ['tf8-psych', 'Delir vorbeugen – ohne Medikamente?', ['Reorientierung, Uhr, Tageslicht', 'Brille / Hörgerät mitgeben', 'Schmerz, Hypoxie, Harnverhalt behandeln', 'Benzodiazepine bei Älteren meiden'], 'TF8']
);
