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
 * – NLS: Abnabeln „2 Klemmen 3 cm Abstand“ (BPR Erstversorgung: 5 cm Abstand, 15–20 cm vom Nabel); RTW „22–25 °C“ (BPR: 25 °C)
 *   Epinephrin-Repetition „0,01–0,03 mg/kg alle 4 min“ ist dagegen richtig (BPR NLS, PDF-S. 92; erste Gabe 0,01 mg/kgKG); bei Thoraxkompressionen FiO₂ 1,0 (BPR NLS) – Kompendium erwähnt das nicht
 * – Midazolam Krampf Erwachsene „5 mg i.v., 1 x Rep. nach 5 min“ (SAA: 0,1 mg/kgKG i.v., einmalige Repetition möglich)
 * – Morphin-KI „RRsys < 90 mmHg“ (nicht in der SAA-KI-Liste)
 * Midazolam-Repetition beim Kind (geklärt mit dem Nutzer 10.12.2026): BPR Krampfanfall Kind gibt den Rahmen (> 10 kgKG max. 1 Repetition,
 *   < 10 kgKG keine), die SAA Midazolam begrenzt je Applikationsweg weiter: buccal 3 Mon.–4 J. keine Repetition (ab 5 J. einmalig),
 *   nasal (MAD) Repetition erst > 10 kgKG. Beides gilt zusammen – kein Widerspruch.
 * Schritt 40 (20.12.2026): Meningokokkensepsis / Waterhouse-Friderichsen (tf8-kind, Quelle Themenabschnitt 3.2) und Abort / Ovarialtorsion /
 *   Adnexitis (tf8-gyn, Quelle Notfallsanitäter Heute Kap. 34). Nicht übernommen: TA 3.2 „VEL 30 ml/kgKG“ (SAA VEL ≤ 12 J. 10 ml/kgKG),
 *   Lehrbuch-Medikamente Metamizol / Buscopan 20 mg / Morphin 5–10 mg (es gilt der BPR Schmerzen mit den SAA-KI Schwangerschaft).
 * Lehrbuch / Leitlinie ohne SAA-Regel (so gekennzeichnet): Normwerttabelle Kind, Tubusformeln, S2k-LL 001/033 Medikamentensicherheit,
 * Magnesiumsulfat / Oxytocin / Tokolyse (Notarzt), PsychKG-Fristen (Landesrecht), S3-DAS (RASS, CAM-ICU). */
window.ET_LERN.quellen.TF8 = 'Themenfeld-8-Kompendium (Sources/Themenfelder)';

window.ET_LERN.themen.push(
  {
    sub: 'tf8-kind', stand: '23.12.2026',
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
      { t: 'Wenn dem Kind die Kraft ausgeht', p: [
        '**Warnzeichen der Erschöpfung** bei Atemnot: das Kind wird **schlapp** und reagiert kaum, Stridor oder Atemgeräusch werden **leiser** (es strömt kaum noch Luft), die Sättigung fällt, der Puls wird **langsamer**. Das ist keine Beruhigung, sondern der Schritt vor dem Kreislaufstillstand.',
        'Sofort mit **Beutel und Maske und hochdosiertem Sauerstoff** beatmen, **Notarzt**. Herzfrequenz **< 60/min** durch Sauerstoffmangel mit schlechter Durchblutung → **Reanimation**, auch wenn noch ein Puls tastbar ist (BPR PLS).',
        'Nach einer Besserung durch vernebeltes Epinephrin trotzdem in die **Kinderklinik**: Epinephrin hat eine **sehr kurze Halbwertszeit**, die Schwellung kann wiederkommen; Prednisolon wirkt erst **verzögert**.'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 4; SAA/BPR 2025, PDF-S. 87–88 (PLS), 49, 66, 151' },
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
      ], q: 'SAA/BPR 2025, PDF-S. 43–71, 147' },
      { t: 'Fieberkrampf und BPR Krampfanfall Kind', p: [
        '**Fieberkrampf**: Alter etwa **6 Monate bis 5 Jahre**, ausgelöst durch den **schnellen Fieberanstieg** bei einem Infekt, nicht durch die Höhe des Fiebers. **Einfach**: ganzer Körper, wenige Minuten, hört von selbst auf. **Kompliziert**: länger als 15 Minuten, nur ein Körperteil betroffen oder mehrere Anfälle.',
        'Er ist eine **Ausschlussdiagnose**. Andere Ursachen: Hirnhautentzündung, Unterzuckerung, Schädel-Hirn-Trauma oder Blutung, Epilepsie, Vergiftung, Sauerstoffmangel, Elektrolytstörung → **Blutzucker** und **Temperatur** messen, Haut auf Petechien ansehen, immer in die Kinderklinik.',
        '**Status epilepticus** (BPR): Anfall **> 5 min** oder mehrere Anfälle ohne Erwachen → Benzodiazepin nasal, buccal, i.m. oder rektal; vor Verletzungen schützen, kein Beißkeil.',
        '**Midazolam nach SAA:** nasal (Zerstäuber) ab dem 3. Lebensmonat bis 10 kg **2,5 mg**, 10–20 kg **5 mg**, > 20 kg **10 mg**, Wiederholung erst > 10 kg. Buccal 3–11 Monate 2,5 mg, 1–4 Jahre 5 mg (beide **ohne** Wiederholung), 5–9 Jahre 7,5 mg, ab 10 Jahren 10 mg (einmal wiederholen).',
        'Nasal immer die **stärkste Lösung (5 mg/ml)**: höchstens **1 ml je Nasenloch**. Beispiel 11 kg: 5 mg = 1 ml, also 0,5 ml je Seite. Mit 1 mg/ml wären es 5 ml, das meiste liefe in den Rachen.',
        '**Nach dem Anfall:** kein Midazolam vorbeugend, Seitenlage oder Oberkörper hoch, Überwachung. Ab 38,5 °C Paracetamol oder Ibuprofen, aber nur, **wenn die Eltern noch nichts gegeben haben** (Abstand > 6 Stunden).'
      ], q: 'SAA/BPR 2025, PDF-S. 147–148, 38, 57, 61, 65; Notfallsanitäter Heute, Kap. 35.7' },
      { t: 'Fieber mit Petechien: Meningokokkensepsis / Waterhouse-Friderichsen', p: [
        'Erreger **Neisseria meningitidis** (Tröpfchen), betroffen vor allem **Kinder und Jugendliche**. Verlauf **perakut** – innerhalb von Stunden vom „Infekt“ zum Schock.',
        'Zeichen: hohes Fieber, Kopfschmerz, Meningismus, Lichtscheu, Bewusstseinstrübung, kalte Akren / Schock – und **nicht wegdrückbare Petechien** bis flächige Einblutungen (**Glastest**: die Flecken verblassen unter Druck nicht).',
        '**Waterhouse-Friderichsen-Syndrom:** Endotoxine → Verbrauchskoagulopathie (**DIC**) und Einblutung in **beide Nebennierenrinden** → Ausfall von Kortisol und Aldosteron → Schock, der kaum auf Katecholamine anspricht; Letalität bis 90 %.',
        'Vorgehen: **Eigenschutz** (FFP2, Schutzbrille, Kittel, Handschuhe; Patient mit Mund-Nasen-Schutz, wenn möglich) – **BPR Sepsis** (qSOFA / NEWS2), O₂ nach SAA (92–96 %), Zugang (im Schock i.o.), **VEL nach SAA** (≤ 12 J. 10 ml/kgKG, Repetition möglich), BZ, **Notarzt**, Voranmeldung. Antibiotika gibt es präklinisch nicht → keine Zeit vor Ort verlieren.',
        'Infektionsschutz: **Meldepflicht nach § 6 IfSG** (bei Transport meldet die Klinik, § 8). Nach ungeschütztem engem Kontakt (z. B. Absaugen, Beatmung ohne Maske) **Chemoprophylaxe so früh wie möglich** – sofort über Betriebsarzt / Gesundheitsamt klären.'
      ], q: 'Themenabschnitt 3.2, Block 6 und Antwort-Block (Frage 6.1); SAA/BPR 2025 (BPR Sepsis, SAA VEL, SAA Sauerstoff)' }
    ],
    merke: [
      'Bradykardie beim Kind = Hypoxie, bis das Gegenteil bewiesen ist.',
      'Fieber + nicht wegdrückbare Petechien = Meningokokkensepsis, bis das Gegenteil bewiesen ist – Eigenschutz, BPR Sepsis, Notarzt.',
      'Kinder kompensieren lange und dekompensieren plötzlich – Rekap-Zeit und Bewusstsein im Verlauf beobachten.',
      'Pseudokrupp: Ruhe, Schoß der Eltern, Prednison 100 mg rektal, Epinephrin 4 mg vernebelt.',
      'Epiglottitis: kein Spatel, sitzen lassen, Notarzt.',
      'Jede Kinderdosis über Gewicht + Hilfsmittel + laut wiederholen – 10-fach-Fehler vermeiden.'
    ],
    fallen: [
      'Beim stabilen Pseudokrupp einen Zugang erzwingen – Weinen verstärkt die Obstruktion.',
      'Herzfrequenz 75/min beim Säugling für „normal“ halten – das ist bereits eine Hypoxie-Bradykardie.',
      'Beim 2-jährigen Kind mit 12 kg nach buccalem Midazolam wiederholen, „weil > 10 kg“ – SAA buccal 1–4 J.: keine Repetition; nasal (MAD) wäre sie möglich.',
      'Fieber mit roten Flecken für einen harmlosen Infekt halten – Glastest machen.',
      'Themenabschnitt 3.2: VEL „30 ml/kgKG“ bei Sepsis – SAA VEL: ≤ 12 J. 10 ml/kgKG (Repetition möglich), > 12 J. 500–1.000 ml; der BPR Sepsis sagt nur „angepasste Volumengabe“.'
    ],
    abw: [
      { gilt: 'SAA Pseudokrupp: Prednisolon **100 mg rektal**. 2 mg/kgKG i.v. ist die Dosis bei Bronchialobstruktion ≤ 12 J.', lb: 'Prednisolon beim Pseudokrupp „alternativ 2 mg/kgKG i.v.“' },
      { gilt: 'SAA Glucose Kind: **0,2 g/kgKG**.', lb: 'Glucose beim Kind „0,5–1,0 g/kgKG“' },
      { gilt: 'SAA Sauerstoff: **92–96 %**. Der BPR Pseudokrupp nennt nur „Sauerstoff bei Zyanose“.', lb: 'O₂-Ziel „≥ 95 %“ beim Pseudokrupp' }
    ],
    links: [['fall', 'sepsis'], ['med', 'vel'], ['algo', 'pls'], ['mega', 'kind'], ['mega', 'saeugling'], ['fall', 'krupp'], ['fall', 'epiglottitis'], ['fall', 'fieberkrampf'], ['fall', 'fremdkoerper'], ['fall', 'verbrennung_kind'], ['med', 'adre'], ['med', 'predni'], ['med', 'midazolam'], ['med', 'paracetamol'], ['med', 'ibuprofen'], ['med', 'glukose'], ['inv', 'nasal'], ['inv', 'io']],
    quellen: ['Themenfeld-8-Kompendium, PDF-S. 4–9', 'SAA/BPR 2025, PDF-S. 43–71, 147–148, 151–152, 157–158 (Sepsis)', 'Themenabschnitt 3.2, Block 6 (Meningokokkensepsis / Waterhouse-Friderichsen)']
  },
  {
    sub: 'tf8-gyn', stand: '29.12.2026',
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
      { t: 'Unterbauchschmerz und Blutung: Abort, Ovarialtorsion, Adnexitis', p: [
        'Bei **jeder Frau im gebärfähigen Alter** mit Unterbauchschmerz oder vaginaler Blutung: **letzte Regel / mögliche Schwangerschaft** erfragen – eine **EUG** ist bis zum Beweis des Gegenteils möglich (Schock, Schulterschmerz).',
        'Analgesie nach **BPR Schmerzen**; ist eine Schwangerschaft möglich, die SAA-KI beachten (Ibuprofen, Butylscopolamin, Esketamin, Fentanyl, Nalbuphin).'
      ], tab: [['Bild', 'Erkennen', 'Gefahr', 'Maßnahmen'],
        ['**Abort (Fehlgeburt)**: bis zur 24. SSW; Frühabort bis Ende der 12. SSW', 'vaginale Blutung, oft wie eine verstärkte Regelblutung, evtl. Blutkoagel / Gewebe; Spätabort (ab ca. 16. SSW) **geburtsähnlich** mit Wehen', 'meist wenig Blutverlust; verbleibende Gewebereste → Entzündung, Nachblutung', 'sterile Vorlage, **Fritsch-Lagerung**, Kreislauf überwachen (Schock → BPR Schock), **immer gynäkologische Klinik**'],
        ['**Ovarialtorsion** (Stieldrehung des Eierstocks)', 'plötzlicher **einseitiger, krampfartiger** Unterbauchschmerz, oft nach Drehbewegung (Sport, Tanzen), Zyste bekannt; keine Blutung, meist kreislaufstabil', 'venöse Stauung → Ischämie, **Nekrose des Eierstocks**; rechts **DD Appendizitis**', 'Knierolle, Analgesie nach BPR Schmerzen, zügig in die Gynäkologie'],
        ['**Adnexitis / PID** (aufsteigende Infektion, meist Chlamydien)', 'über Tage zunehmende, oft **beidseitige** dumpfe Unterbauchschmerzen, **Fieber**, Ausfluss / Schmierblutung', 'Peritonitis, **Sepsis**', 'qSOFA / NEWS2 → ggf. **BPR Sepsis**; Analgesie nach BPR Schmerzen, Gynäkologie']
      ], q: 'Notfallsanitäter Heute, Kap. 34 (Adnexitis, Stieldrehung, Fehlgeburt); Themenfeld-8-Kompendium, PDF-S. 10; SAA/BPR 2025 (BPR Schmerzen, Sepsis)' },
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
        '**HF < 60/min** trotz Beatmung: Thoraxkompression **3 : 1**, 2-Daumen-Technik, 1/3 Thoraxtiefe, dann FiO₂ 1,0; Epinephrin **0,01 mg/kgKG**, Wiederholung 0,01–0,03 mg/kgKG alle 4 min, Zugang i.o. erwägen',
        'Akzeptable präduktale SpO₂ (rechte Hand): 2 min 60 %, 3 min 70 %, 4 min 80 %, 5 min 85 %, 10 min 90 %; APGAR nach 1, 5, 10 min (7–10 / 4–6 / 0–3)'
      ], q: 'SAA/BPR 2025, PDF-S. 89–92' },
      { t: 'APGAR: Punkte vergeben', tab: [
        ['Zeichen', '0 Punkte', '1 Punkt', '2 Punkte'],
        ['Atmung', 'fehlt', 'unregelmäßig', 'regelmäßig, kräftiges Schreien'],
        ['Puls', 'fehlt', '< 100/min', '> 100/min'],
        ['Grundtonus', 'schlaff', 'Arme und Beine leicht gebeugt', 'aktive Bewegung'],
        ['Aussehen', 'blass oder blau', 'Körper rosig, Hände und Füße blau', 'ganz rosig'],
        ['Reflexe', 'keine', 'verzieht das Gesicht', 'schreit kräftig, niest, hustet']
      ], p: ['Bestimmen nach **1, 5 und 10 Minuten**. **7–10** normal · **4–6** mäßige Depression · **0–3** schwere Depression.', 'Die Entscheidung zur Beatmung wartet nicht auf den APGAR: Schnappatmung, schlaffer Muskeltonus oder HF < 100/min → sofort handeln.'], q: 'SAA/BPR 2025, PDF-S. 89' },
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
      'Atonie: Kind anlegen, Blase leer, Uterus halten und anreiben.',
      'Unterbauchschmerz bei einer Frau im gebärfähigen Alter: immer nach der letzten Regel fragen – EUG?'
    ],
    fallen: [
      'Ovarialtorsion als „Blinddarm“ abtun und die Gynäkologie nicht einplanen – der Eierstock ist zeitkritisch.',
      'Neugeborenes initial mit 100 % O₂ beatmen – BPR NLS: Raumluft; FiO₂ 1,0 erst bei Thoraxkompressionen.',
      'NLS mit 15 : 2 oder ohne die 5 initialen Beatmungen.',
      'An der Nabelschnur ziehen, um die Plazenta zu holen – Gefahr der Uterusinversion.'
    ],
    abw: [
      { gilt: 'SAA Tranexamsäure: **Indikation nur Trauma, KI Schwangerschaft**; postpartal entscheidet der Notarzt.', lb: '„1 g TXA bei PPH“ als Rettungsdienst-Maßnahme' },
      { gilt: 'BPR Erstversorgung: Klemmen mit **5 cm Abstand**, 15–20 cm vom Nabel.', lb: 'Abnabelklemmen „3 cm Abstand“' }
    ],
    links: [['algo', 'neugeborene'], ['algo', 'nls'], ['score', 'apgar'], ['fall', 'geburt'], ['fall', 'geburt2'], ['fall', 'atonie'], ['fall', 'nabelschnur'], ['fall', 'eklampsie'], ['fall', 'venacava'], ['fall', 'praevia'], ['fall', 'eug'], ['med', 'urapidil'], ['med', 'txa'], ['med', 'midazolam'], ['med', 'vel'], ['med', 'adre']],
    quellen: ['Themenfeld-8-Kompendium, PDF-S. 10–14', 'SAA/BPR 2025, PDF-S. 89–92, 127–128', 'Notfallsanitäter Heute, Kap. 34 (Adnexitis, Stieldrehung, Fehlgeburt)']
  },
  {
    sub: 'tf8-psych', stand: '29.12.2026',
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
        'Verweigerung, **Behandlungspflichtigkeit hoch**: einwilligungsfähig → verschärfte Aufklärung, **Notarzt**; nicht einwilligungsfähig oder unklar → **Notarzt**, gesetzlichen Vertreter fragen; ist keiner erreichbar: Behandlung und Transport nach gesetzlichen Grundlagen (§ 34 StGB, PsychKG)',
        'Verweigerung, **Behandlungspflichtigkeit niedrig**: einwilligungsfähig → verschärfte Aufklärung, **Angehörige** einbeziehen; nicht einwilligungsfähig oder unklar → **Notarzt / TNA**, gesetzlichen Vertreter einbeziehen',
        'Bleibt es bei der Ablehnung: Formblatt, Zeugen, Kopie für den Patienten, Hilfe sicherstellen (112, 116 117, Hausarzt), dokumentieren',
        '**PsychKG** (Landesrecht): psychische Störung + akute erhebliche Eigen- oder Fremdgefährdung + nicht anders abwendbar; Anordnung durch die zuständige Stelle / Arzt, Zwang durch die Polizei, richterliche Entscheidung zeitnah. NotSan wenden Zwang nur im Rahmen von **Notwehr (§ 32 StGB)** oder **Notstand (§ 34 StGB)** an'
      ], q: 'SAA/BPR 2025, PDF-S. 16–17; Themenfeld-8-Kompendium, PDF-S. 16 (PsychKG = Landesrecht)' },
      { t: 'Entzugsdelir und Abgrenzung zur Demenz', p: [
        '**Alkoholentzugsdelir (Delirium tremens):** Wer lange viel getrunken hat und plötzlich aufhört (z. B. wegen Krankheit oder Klinikaufenthalt), kann nach **Stunden bis Tagen** ein Delir bekommen. Es ist **lebensbedrohlich**. Auch der Entzug von Benzodiazepinen kann ein Delir und Krampfanfälle auslösen.',
        'Zeichen: **desorientiert**, unruhig, **optische Halluzinationen** (oft kleine Tiere), Nesteln, **grobes Zittern**, dazu Schwitzen, schneller Puls, hoher Blutdruck und Fieber; nachts schlimmer. Gefahr: **Krampfanfälle**, Rhythmusstörungen.',
        'Vorgehen: Eigenschutz, reizarme Umgebung, Monitor, **Blutzucker**, Temperatur, EKG, Sturz erfragen (Hirnblutung?), Zugang wenn möglich, **Notarzt**, Transport in eine Klinik mit Intensivstation. Kein Entzug zu Hause.'
      ], tab: [
        ['Merkmal', 'Delir', 'Demenz'],
        ['Beginn', 'plötzlich, Stunden bis Tage', 'schleichend, Monate bis Jahre'],
        ['Verlauf', 'schwankend, nachts schlimmer, kann sich zurückbilden', 'langsam zunehmend, meist nicht umkehrbar'],
        ['Bewusstsein', 'getrübt, Aufmerksamkeit gestört', 'klar; Gedächtnis und Denken gestört'],
        ['Körperliche Zeichen', 'oft Zittern, Schwitzen, schneller Puls, Fieber', 'meist keine']
      ], q: 'Retten – Notfallsanitäter, Kap. 37.7.1; Notfallsanitäter Heute, Kap. 39.3; Themenfeld-8-Kompendium, PDF-S. 15–16' },
      { t: 'Suizidalität: das Gespräch führen', p: [
        '**Direkt fragen**, ob der Patient daran denkt, sich das Leben zu nehmen. Die Frage bringt niemanden auf die Idee, sie entlastet meist. Danach nach einem **konkreten Plan** und nach **früheren Versuchen** fragen. Je konkreter der Plan, desto höher die Gefahr.',
        '**Zuhören und ernst nehmen**: nicht verharmlosen („Das wird schon wieder“), keine Vorwürfe, keine schnellen Ratschläge, nichts versprechen, was du nicht halten kannst.',
        '**Nicht allein lassen**, auch nicht auf der Toilette; gefährliche Gegenstände entfernen.',
        '**Plötzliche Ruhe oder Heiterkeit** nach großer Verzweiflung ist ein **Warnzeichen**: Der Entschluss kann gefallen sein.',
        'Suizidalität kann nach BPR die **Einwilligungsfähigkeit** aufheben: nicht mit einer Unterschrift zurücklassen. Notarzt, psychiatrische Untersuchung; bei Weigerung zuständige Stelle nach **PsychKG** und Polizei. Aussagen **wörtlich** dokumentieren und übergeben.'
      ], q: 'Themenfeld-8-Kompendium, PDF-S. 16; Notfallsanitäter Heute, Kap. 9 und 39.5; SAA/BPR 2025, PDF-S. 16–17; Frage nach Suizidgedanken löst keine aus: Grundlagenwissen' },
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
      'Midazolam zur Beruhigung eines erregten Patienten durch den NotSan – keine SAA-Indikation.'
    ],
    abw: [
      { gilt: 'SAA Morphin-KI: **kein RR-Grenzwert** in der KI-Liste. Blutdruckabfall ist UAW, Vorsicht im Schock.', lb: 'Morphin-KI „RRsys < 90 mmHg“' }
    ],
    links: [['sz', 'psych'], ['fall', 'hypo'], ['fall', 'hypervent'], ['fall', 'opioid'], ['fall', 'sepsis'], ['fall', 'co'], ['score', 'gcs'], ['score', 'qsofa'], ['med', 'midazolam'], ['med', 'glukose'], ['med', 'naloxon']],
    quellen: ['Themenfeld-8-Kompendium, PDF-S. 15–20', 'SAA/BPR 2025, PDF-S. 16–17, 61']
  }
);

window.ET_LERN.fragen.push(
  // ---------- tf8-kind ----------
  ['tf8-kind', 'Warum entwickeln Kinder bei Atemstörungen schneller eine Hypoxie als Erwachsene?', ['kleine funktionelle Residualkapazität', 'größeres Atemzugvolumen pro kg', 'starrer Brustkorb, der sich kaum dehnt', 'etwa doppelt so hoher O₂-Verbrauch pro kg'], [0, 3], 'Kleine Reserve + hoher Bedarf → schnelle Hypoxie. Das Atemminutenvolumen steigt fast nur über die Frequenz, das erschöpft. Der Brustkorb ist weich, das Atemzugvolumen pro kg etwa wie beim Erwachsenen.', 'TF8'],
  ['tf8-kind', 'Warum ist das Herzzeitvolumen beim Kleinkind stark frequenzabhängig?', ['das Herz hat weniger Muskelmasse und kann kaum kräftiger schlagen', 'der normale Blutdruck ist höher als beim Erwachsenen', 'das Blutvolumen pro kg ist kleiner als beim Erwachsenen', 'das Schlagvolumen ist weitgehend starr'], [0, 3], 'HZV = SV × HF; sinkt die HF, sinkt das HZV. Deshalb führt eine Hypoxie-Bradykardie schnell zum Kreislaufkollaps. Das Blutvolumen ist pro kg sogar größer (80–85 ml).', 'TF8'],
  ['tf8-kind', 'Wie hoch ist das Blutvolumen eines Kindes ungefähr?', ['80–85 ml/kgKG', '40 ml/kgKG', '150 ml/kgKG', '20 ml/kgKG'], [0], 'Ein 12-kg-Kind hat nur etwa 1 l Blut – kleine Verluste sind relevant.', 'TF8'],
  ['tf8-kind', 'Wo liegt beim Kleinkind die engste Stelle des Atemwegs (Kompendium)?', ['subglottisch auf Höhe des Ringknorpels', 'an den Stimmlippen', 'in der Trachea über der Carina', 'im Nasenrachen'], [0], 'Schon eine dünne Schleimhautschwellung (Pseudokrupp) erhöht den Widerstand stark.', 'TF8'],
  ['tf8-kind', 'Was gehört zu „Appearance“ im Pädiatrischen Beurteilungsdreieck (TICLS)?', ['Tröstbarkeit und Blick', 'Hautfarbe', 'Muskeltonus', 'Nasenflügeln'], [0, 2], 'TICLS: Tone, Interactivity, Consolability, Look / Gaze, Speech / Cry – ohne Berührung, in 15–30 s. Hautfarbe gehört zur Hautdurchblutung, Nasenflügeln zur Atemarbeit.', 'TF8'],
  ['tf8-kind', 'Welche Schritte sieht der BPR Obstruktion der oberen Atemwege (Säugling / Kleinkind) nach Ausschluss eines Fremdkörpers vor?', ['i.v.-Zugang für Prednisolon', 'Epinephrin vernebeln, bei fehlender Besserung erneut', 'Salbutamol vernebeln', 'Prednison als Zäpfchen'], [1, 3], 'Salbutamol wirkt auf die unteren Atemwege, nicht auf die subglottische Schwellung. Ein Zugang macht Stress und verstärkt die Obstruktion.', 'SAA/BPR 2025, PDF-S. 151'],
  ['tf8-kind', 'Welche begleitenden Maßnahmen nennt der BPR bei Pseudokrupp?', ['Kind auf dem Schoß der Bezugsperson lassen', 'Kind flach auf der Trage lagern', 'kühle, feuchte Luft', 'Rachen mit dem Spatel inspizieren'], [0, 2], 'Kind und Eltern beruhigen: Stress verstärkt die Obstruktion. Sauerstoff bei Zyanose.', 'SAA/BPR 2025, PDF-S. 152'],
  ['tf8-kind', 'Wann gibt der BPR bei oberer Atemwegsobstruktion des Kleinkindes Sauerstoff an?', ['bei Zyanose', 'immer 15 l/min', 'nie', 'erst nach Intubation'], [0], 'Ziel dann nach SAA Sauerstoff 92–96 %; das Kompendium nennt „≥ 95 %“.', 'SAA/BPR 2025, PDF-S. 152'],
  ['tf8-kind', 'Welche Prednison-Dosis nennt die SAA beim Pseudokrupp?', ['100 mg rektal', '2 mg/kgKG i.v.', '250 mg i.v.', '10 mg oral'], [0], '2 mg/kgKG i.v. (max. 80 mg) ist die Dosis bei Bronchialobstruktion ≤ 12 J., 250 mg die Anaphylaxie-Dosis > 12 J.', 'SAA/BPR 2025, PDF-S. 66'],
  ['tf8-kind', 'Welche Fehler verursachen nach Leitlinie die schwersten Medikamentenfehler beim Kind?', ['Zehnerpotenz-Rechenfehler', 'Fehler beim Aufziehen und Verdünnen', 'abgelaufenes Haltbarkeitsdatum', 'zu langsames Spritzen'], [0, 1], 'Dazu die Verwechslung ähnlich aussehender Ampullen. Gegenmittel: Gewicht festlegen, Hilfsmittel, Beschriftung, Closed-Loop-Kommunikation.', 'TF8'],
  ['tf8-kind', 'Ein stark übergewichtiges 10-jähriges Kind braucht ein Opioid. Nach welchem Gewicht wird dosiert?', ['nach dem Normalgewicht (Idealgewicht) und titriert', 'nach dem tatsächlichen Gewicht', 'immer nach Erwachsenendosis', 'nach dem Gewicht der Eltern'], [0], 'Sedativa und Opioide verteilen sich kaum ins Fett (S2k-LL 001/033).', 'TF8'],
  ['tf8-kind', 'Ein 4-jähriges Kind (16 kgKG) hat eine Unterarmfraktur mit NRS 8. Was darf der NotSan nach SAA geben?', ['Esketamin nasal 1 mg/kgKG = 16 mg', 'Ibuprofen 150 mg p.o. bzw. Paracetamol nach Gewicht', 'Morphin 0,05 mg/kgKG i.v.', 'Fentanyl 2 µg/kgKG nasal'], [0, 1], 'Opioide: keine Anwendung < 21 kgKG. Esketamin ab 10 kgKG möglich.', 'SAA/BPR 2025, PDF-S. 50, 57, 62'],
  ['tf8-kind', 'Welche Repetitionsregel nennt der BPR Krampfanfall Kind für das Benzodiazepin?', ['> 10 kgKG maximal 1 Repetition', '< 10 kgKG keine Repetition', 'beliebig wiederholen bis der Anfall endet', 'erst nach 20 min wiederholen'], [0, 1], 'Innerhalb dieses Rahmens gilt die SAA Midazolam je Weg: buccal erst ab 5 Jahren eine Repetition, nasal (MAD) erst > 10 kgKG.', 'SAA/BPR 2025, PDF-S. 147'],
  ['tf8-kind', 'Ben (2 Jahre, 12 kgKG) krampft seit 6 Minuten. Welche Aussagen zur Midazolam-Repetition stimmen?', ['buccal ist ab 10 kgKG immer eine Repetition erlaubt', 'nasal sind ab 10 kgKG zwei Repetitionen erlaubt', 'nach 5 mg nasal (MAD) ist eine Repetition möglich (> 10 kgKG)', 'nach 5 mg buccal ist keine Repetition erlaubt (SAA: 1–4 Jahre)'], [2, 3], 'BPR Krampfanfall Kind: > 10 kgKG max. 1 Repetition – die SAA Midazolam begrenzt je Applikationsweg weiter. Soll die Repetition offen bleiben, nasal geben.', 'SAA/BPR 2025, PDF-S. 61, 147'],
  // ---------- tf8-kind Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf8-kind', 'Ein 16-Jähriger (65 kg) hat seit dem Morgen hohes Fieber, Kopfschmerz und Lichtscheu. Jetzt: AF 26/min, RR 88/52 mmHg, HF 134/min, GCS 14, nicht wegdrückbare Flecken an den Beinen. Was ist richtig?', ['V.a. Meningokokkensepsis', 'qSOFA 2 Punkte, denn GCS 14 zählt noch nicht', 'qSOFA 3 Punkte → Vorgehen nach BPR Sepsis', 'Handschuhe reichen als Eigenschutz'], [0, 2], 'Eigenschutz: FFP2-Maske, Schutzbrille, Kittel und Handschuhe. qSOFA: AF ≥ 22, RRsys ≤ 100, GCS < 15. Dazu O₂, Zugänge, VEL nach SAA, Notarzt, Voranmeldung – Antibiotika gibt es erst in der Klinik. Schwerste Form: Waterhouse-Friderichsen-Syndrom.', 'Themenabschnitt 3.2, Antwort-Block (Frage 6.1); SAA/BPR 2025, PDF-S. 157–158'],
  ['tf8-kind', 'Was passiert beim Waterhouse-Friderichsen-Syndrom?', ['Verbrauchskoagulopathie (DIC) mit Haut- und Organblutungen', 'Überschuss an Kortisol und Aldosteron', 'Einblutung in beide Nebennierenrinden', 'Schock, der gut auf Katecholamine anspricht'], [0, 2], 'Kortisol und Aldosteron fallen aus, der Schock spricht kaum auf Katecholamine an. Perakute Meningokokkensepsis, Letalität bis 90 % – jede Minute zählt.', 'Themenabschnitt 3.2, Block 6'],
  ['tf8-kind', 'Du hast einen Patienten mit V.a. Meningokokkensepsis ohne Maske abgesaugt und ihn in die Klinik gebracht. Was gilt jetzt?', ['Chemoprophylaxe für dich so früh wie möglich klären (Betriebsarzt / Gesundheitsamt)', 'die Meldung nach § 6 IfSG übernimmt die aufnehmende Klinik (§ 8 IfSG)', 'Meningokokken werden nicht von Mensch zu Mensch übertragen', 'erst bei eigenen Symptomen handeln'], [0, 1], 'Übertragung durch Tröpfchen; ein getragener Mund-Nasen-Schutz schützt meist zuverlässig.', 'Themenabschnitt 3.2, Block 6 (IfSG §§ 6, 8)'],

  // ---------- tf8-gyn ----------
  ['tf8-gyn', 'Welche SAA-Medikamente sind in der Schwangerschaft kontraindiziert?', ['Tranexamsäure', 'Morphin', 'Esketamin', 'Paracetamol'], [0, 2], 'Paracetamol und Morphin stehen bei Schwangerschaft unter „Nutzen-Risiko-Abwägung“. Ebenfalls KI: Urapidil, Fentanyl, Nalbuphin, Ibuprofen, Butylscopolamin, Dimetinden, Midazolam zur Analgosedierung, ASS im letzten Trimenon.', 'SAA/BPR 2025, PDF-S. 43–71'],
  ['tf8-gyn', 'Eine Schwangere krampft (Eklampsie). Darf der NotSan Midazolam geben?', ['ja, antikonvulsiv nach SAA – die KI Schwangerschaft gilt nur für die Analgosedierung', 'nein, Midazolam ist in der Schwangerschaft immer KI', 'nur nach Rücksprache mit der Hebamme', 'nur rektal'], [0], 'Magnesiumsulfat ist das Mittel der Wahl, aber ärztlich.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf8-gyn', 'Was unterscheidet die vorzeitige Plazentalösung von der Placenta praevia?', ['Lösung: Dauerschmerz und brettharter Uterus', 'Lösung: vaginale Tastuntersuchung erlaubt', 'Praevia: Schock stärker als die sichtbare Blutung', 'Praevia: schmerzlose hellrote Blutung'], [0, 3], 'Bei der Lösung blutet es hinter die Plazenta: Der Schock ist stärker als die sichtbare Blutung. Bei beiden: nicht vaginal tasten.', 'TF8'],
  ['tf8-gyn', 'Woran erkennst du die Austreibungsphase (BPR Geburtsbegleitung)?', ['unregelmäßige Wehen, seltener als alle 5 min', 'Blasensprung', 'Klaffen des Anus', 'Kindsteil in der Vulva sichtbar'], [2, 3], 'Dazu Pressdrang, Wehen mind. alle 3–5 min, Uterus in der Wehe nicht eindrückbar. Ein vorzeitiger Blasensprung ist kein sicheres Zeichen einer unmittelbar nahenden Geburt.', 'SAA/BPR 2025, PDF-S. 127–128'],
  ['tf8-gyn', 'Welche Situationen sind nach BPR eine Kontraindikation gegen die Geburt vor Ort?', ['vorzeitiger Blasensprung', 'Vorfall fetaler Extremitäten', 'Mehrgebärende', 'Querlage'], [1, 3], 'Weitere: Placenta praevia, Missverhältnis Kopf / Becken, vital bedrohliche Blutung, Uterusruptur.', 'SAA/BPR 2025, PDF-S. 128'],
  ['tf8-gyn', 'Wie entwickelst du das Kind nach BPR Geburtsbegleitung?', ['Kopf zuerst nach ventral heben, bis die hintere Schulter kommt', 'Dammschnitt, wenn der Damm stark spannt', 'Dammschutz als Kopfbremse', 'Kopf ohne Zug nach dorsal senken, bis die vordere Schulter kommt'], [2, 3], 'Erst dorsal (vordere Schulter), dann ventral (hintere Schulter), der Körper folgt. Kein Zug an Kindsteilen, kein Dammschnitt.', 'SAA/BPR 2025, PDF-S. 128'],
  ['tf8-gyn', 'Wie wird ein vitales Neugeborenes nach BPR abgenabelt?', ['15–20 cm vom Nabel entfernt', '2 Klemmen im Abstand von 5 cm', 'etwa 5 cm vom Nabel entfernt', 'erst nach der Geburt der Plazenta'], [0, 1], 'Beim vitalen Kind bis zu 60 s abwarten, dann abnabeln. Nicht atmende oder schlaffe Neugeborene werden sofort abgenabelt.', 'SAA/BPR 2025, PDF-S. 90'],
  ['tf8-gyn', 'Wie beginnst du die Beatmung beim Neugeborenen nach BPR NLS?', ['mit Raumluft (21 %)', '5 Beatmungen à 2–3 s', 'ca. 30 cmH₂O', 'im Wechsel mit Thoraxkompressionen 15 : 2'], [0, 1, 2], 'FiO₂ wird nach präduktaler SpO₂ angepasst; 1,0 erst, wenn Thoraxkompressionen nötig sind (HF < 60/min, dann 3 : 1).', 'SAA/BPR 2025, PDF-S. 91–92'],
  ['tf8-gyn', 'Wann beginnst du beim Neugeborenen mit Thoraxkompressionen und in welchem Verhältnis?', ['HF < 60/min trotz suffizienter Beatmung, 3 : 1', 'HF < 100/min, 15 : 2', 'sofort nach Geburt, 30 : 2', 'HF < 80/min, 5 : 1'], [0], 'Auch ohne Lebenszeichen. 2-Daumen-Technik, 1/3 Thoraxtiefe.', 'SAA/BPR 2025, PDF-S. 91'],
  ['tf8-gyn', 'Welche präduktale SpO₂ ist 5 Minuten nach der Geburt akzeptabel?', ['85 %', '60 %', '95 %', '100 %'], [0], '2 min 60 %, 3 min 70 %, 4 min 80 %, 5 min 85 %, 10 min 90 % – Messung an der rechten Hand.', 'SAA/BPR 2025, PDF-S. 89'],
  ['tf8-gyn', 'Was sind die 4 T der postpartalen Blutung?', ['Trauma (Geburtsverletzung)', 'Temperatur (Unterkühlung)', 'Tissue (Plazentareste)', 'Tonus (Atonie)'], [0, 2, 3], 'Das vierte T ist Thrombin (Gerinnungsstörung). Tonus ist die häufigste Ursache.', 'TF8'],
  ['tf8-gyn', 'Darf der NotSan bei postpartaler Blutung nach SAA Tranexamsäure geben?', ['nein – SAA-Indikation ist nur das Trauma; Entscheidung des Notarztes', 'ja, immer 1 g', 'ja, aber nur vor der Geburt des Kindes', 'ja, 15 mg/kgKG ohne Höchstdosis'], [0], 'Das Kompendium nennt „1 g TXA bei PPH“ – das ist keine NotSan-Maßnahme nach SAA.', 'SAA/BPR 2025, PDF-S. 69'],
  // ---------- tf8-gyn Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf8-gyn', 'Eine 24-Jährige hat beim Tanzen plötzlich starke, krampfartige Schmerzen im rechten Unterbauch bekommen. Bekannt ist eine Eierstockzyste; keine Blutung, RR 125/80 mmHg. Welche Verdachtsdiagnosen musst du bedenken?', ['Extrauteringravidität', 'vorzeitige Plazentalösung', 'Ovarialtorsion (Stieldrehung)', 'Appendizitis'], [0, 2, 3], 'Immer nach der letzten Regel fragen – eine EUG ist bis zum Beweis des Gegenteils möglich. Eine Plazentalösung gibt es erst in der Spätschwangerschaft.', 'Notfallsanitäter Heute, Kap. 34; Themenfeld-8-Kompendium, PDF-S. 10'],
  ['tf8-gyn', 'Eine Frau in der 9. SSW hat eine Blutung wie eine starke Regelblutung mit Blutkoageln; RR 118/76 mmHg, HF 88/min. Was tust du?', ['gynäkologische Klinik, auch bei stabilem Kreislauf', 'Scheide austamponieren, um die Blutung zu stoppen', 'Tranexamsäure 1 g i.v.', 'sterile Vorlage und Fritsch-Lagerung'], [0, 3], 'Kreislauf überwachen, Schockzeichen → BPR Schock. Verbleibende Gewebereste können zu Entzündung oder Nachblutung führen. Tranexamsäure: SAA-KI Schwangerschaft.', 'Notfallsanitäter Heute, Kap. 34'],
  ['tf8-gyn', 'Eine 27-Jährige hat seit drei Tagen zunehmende Schmerzen im ganzen Unterbauch, 39,0 °C Fieber und Ausfluss. AF 24/min, RR 96/60 mmHg, wach und orientiert. Was ist richtig?', ['V.a. Adnexitis / PID', 'qSOFA 1 Punkt, denn sie ist wach und orientiert', 'qSOFA 2 Punkte → Vorgehen nach BPR Sepsis', 'V.a. Ovarialtorsion'], [0, 2], 'Aufsteigende Infektion: Beginn über Tage, Fieber, Ausfluss. qSOFA: AF ≥ 22/min und RRsys ≤ 100 mmHg, auch bei GCS 15 also 2 Punkte. Schwangerschaft trotzdem erfragen (EUG?). Eine Ovarialtorsion beginnt plötzlich und einseitig.', 'Notfallsanitäter Heute, Kap. 34; SAA/BPR 2025, PDF-S. 157–158'],

  // ---------- tf8-psych ----------
  ['tf8-psych', 'Was unterscheidet eine Psychose von einer Neurose?', ['Wahn und Halluzinationen sprechen für eine Psychose', 'eine Psychose entsteht nur durch Drogen', 'bei der Neurose hören die Betroffenen oft Stimmen', 'bei der Psychose ist der Realitätsbezug gestört'], [0, 3], 'Bei der Neurose bleibt der Realitätsbezug erhalten. Beispiele: Schizophrenie (Psychose), Angststörung (Neurose).', 'TF8'],
  ['tf8-psych', 'Was gehört bei jedem psychiatrischen Notfall zur Basisdiagnostik?', ['Drogenschnelltest', 'SpO₂ und Temperatur', 'Uhrentest auf Demenz', 'Blutzucker'], [1, 3], 'Dazu AF, Puls, RR, GCS und 12-Kanal-EKG. Hypoglykämie, Hypoxie, Infekt und Rhythmusstörungen können psychische Symptome machen.', 'TF8'],
  ['tf8-psych', 'Welche Aussagen zum Delir stimmen?', ['es hat immer eine organische Ursache', 'die Patienten sind immer unruhig und laut', 'optische Halluzinationen (z. B. kleine Tiere) sind typisch', 'morgens ist es meist am stärksten'], [0, 2], 'Abends und nachts wird es typischerweise schlimmer. Das hypoaktive Delir ist häufig und wird ohne Screening übersehen.', 'TF8'],
  ['tf8-psych', 'Was spricht nach BPR gegen die Einwilligungsfähigkeit?', ['eine Entscheidung, die du für unvernünftig hältst', 'GCS 14', 'Suizidalität', 'Alter über 70 Jahre'], [1, 2], 'Weitere: Desorientierung, erhebliche Alkohol- / Drogenwirkung, direkt nach Krampfanfall oder Hypoglykämie, Delir, Demenz, Wahn, Manie, Depression. Auch eine unvernünftige Entscheidung bindet, wenn der Patient einwilligungsfähig ist.', 'SAA/BPR 2025, PDF-S. 16'],
  ['tf8-psych', 'Ab welchem Alter gelten Minderjährige nach BPR als Anhaltswert „oft schon einwilligungsfähig“?', ['über 16 Jahre', 'ab 10 Jahren', 'erst ab 18 Jahren', 'ab 12 Jahren'], [0], 'Unter 14 Jahren gelten Kinder als nicht einwilligungsfähig; dazwischen Einzelfall.', 'SAA/BPR 2025, PDF-S. 16'],
  ['tf8-psych', 'Ein alkoholisierter Mann (GCS 14, desorientiert) mit Kopfprellung lehnt den Transport ab. Was gilt?', ['Notarzt hinzuziehen', 'mit Unterschrift und Zeugen ist der Einsatz beendet', 'die Ablehnung ist nicht wirksam', 'zu Hause ausschlafen lassen, wenn Angehörige aufpassen'], [0, 2], 'GCS < 15, Desorientierung und Alkohol: nicht einwilligungsfähig. Nach BPR Notarzt, gesetzlichen Vertreter klären, sonst Behandlung und Transport nach gesetzlichen Grundlagen (§ 34 StGB). Ausführlich dokumentieren.', 'SAA/BPR 2025, PDF-S. 16–17'],
  ['tf8-psych', 'Was gilt beim einwilligungsfähigen Patienten mit hoher Behandlungspflichtigkeit, der ablehnt (BPR)?', ['Transport gegen seinen Willen mit der Polizei', 'gesetzlichen Vertreter entscheiden lassen', 'Notarzt hinzuziehen', 'verschärfte Aufklärung'], [2, 3], 'Bleibt er dabei: Formblatt, Zeugen, Kopie, Hilfe sicherstellen (112, 116 117, Hausarzt), dokumentieren. Ein einwilligungsfähiger Patient darf ablehnen – Zwang wäre Freiheitsberaubung / Nötigung.', 'SAA/BPR 2025, PDF-S. 17'],
  ['tf8-psych', 'Welche Voraussetzungen hat eine Unterbringung nach PsychKG (Grundsatz)?', ['psychische Erkrankung', 'Antrag der Angehörigen', 'akute erhebliche Eigen- oder Fremdgefährdung', 'Gefahr nicht anders abwendbar'], [0, 2, 3], 'Anordnung durch die zuständige Stelle / Arzt, Zwang durch die Polizei, richterliche Entscheidung – Details regelt das Landesrecht.', 'TF8'],
  ['tf8-psych', 'Darf der NotSan einem erregten, nicht krampfenden Patienten Midazolam zur Beruhigung geben?', ['nein – keine SAA-Indikation; Notarzt nachfordern', 'ja, 10 mg nasal', 'ja, 2 mg i.v.', 'ja, wenn die Polizei zustimmt'], [0], 'SAA Midazolam: Krampfanfall und Analgosedierung mit Esketamin.', 'SAA/BPR 2025, PDF-S. 61'],
  ['tf8-psych', 'Welcher RASS-Bereich ist laut S3-DAS das Regelziel der Sedierung?', ['0 bis −1', '−3 bis −4', '+1 bis +2', '−5'], [0], 'Wach, aufmerksam, kooperativ. Tiefe Sedierung nur bei strenger Indikation.', 'TF8'],
  ['tf8-psych', 'Ein unruhiger älterer Patient wirkt delirant. Woran denkst du zuerst?', ['Schizophrenie', 'beginnende Demenz', 'Hypoxie', 'Harnverhalt'], [2, 3], 'Auch Schmerz, Hypoglykämie und Infekt. Ein Delir ist immer organisch und beginnt plötzlich. Benzodiazepine fördern es bei Älteren (Ausnahme: Alkoholentzugsdelir, ärztlich).', 'TF8'],
  // ---------- Klausur 2 (23.12.2026) ----------
  ['tf8-kind', 'Welche Merkmale machen einen Fieberkrampf zu einem komplizierten Fieberkrampf?', ['Kind ist nach dem Anfall schläfrig', 'Fieber über 39 °C', 'nur ein Körperteil krampft', 'Dauer über 15 Minuten'], [2, 3], 'Oder mehrere Anfälle nacheinander. Die Höhe des Fiebers zählt nicht, Schläfrigkeit danach ist normal. Behandelt wird nach BPR schon ab 5 Minuten (Status epilepticus).', 'Notfallsanitäter Heute, Kap. 35.7.1'],
  ['tf8-psych', 'Was spricht bei einer verwirrten Seniorin für ein Delir und gegen eine reine Demenz?', ['Aufmerksamkeit erhalten, Kurzzeitgedächtnis gestört', 'Wortfindungsstörungen seit einem Jahr', 'getrübtes Bewusstsein', 'Beginn innerhalb von Stunden bis Tagen'], [2, 3], 'Dazu gestörte Aufmerksamkeit und ein stark schwankender Verlauf, nachts schlimmer. Ein Delir kann zu einer Demenz hinzukommen – dann nach der körperlichen Ursache suchen.', 'Notfallsanitäter Heute, Kap. 39.3']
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
  // ---------- tf8-kind Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf8-kind', 'Wie gehst du bei Fieber mit nicht wegdrückbaren Petechien vor?', ['V.a. Meningokokkensepsis – perakut, oft Kinder / Jugendliche', 'Eigenschutz: FFP2, Schutzbrille, Kittel, Handschuhe; Patient mit Mund-Nasen-Schutz', 'BPR Sepsis: O₂ 92–96 %, Zugang (im Schock i.o.), VEL nach SAA (≤ 12 J. **10 ml/kgKG**)', 'Notarzt, Voranmeldung, keine Zeit verlieren (Antibiose erst in der Klinik)'], 'Themenabschnitt 3.2, Block 6; SAA/BPR 2025, PDF-S. 157–158, 71'],
  ['tf8-kind', 'Was ist das Waterhouse-Friderichsen-Syndrom?', ['perakute Verlaufsform der Meningokokkensepsis', 'Endotoxine → DIC: flächige Haut- und Organblutungen', 'Einblutung in beide Nebennierenrinden → Kortisol- und Aldosteronausfall', 'katecholaminrefraktärer Schock, Letalität bis **90 %**'], 'Themenabschnitt 3.2, Block 6'],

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
  // ---------- tf8-gyn Ergänzung (Schritt 40, 20.12.2026) ----------
  ['tf8-gyn', 'Unterbauchschmerz bei einer Frau im gebärfähigen Alter: welche lebensbedrohliche Ursache musst du immer bedenken, und was fragst du deshalb?', ['**EUG** – bis zum Beweis des Gegenteils möglich (Schock, Schulterschmerz)', 'deshalb: letzte Regel, mögliche Schwangerschaft, Mutterpass erfragen', 'weitere DD: Ovarialtorsion, Adnexitis / PID, Appendizitis, Nierenkolik', 'Analgesie: SAA-KI Schwangerschaft beachten'], 'Themenfeld-8-Kompendium, PDF-S. 10; Themenfeld-6-Kompendium'],
  ['tf8-gyn', 'Wie versorgst du eine Patientin mit Fehlgeburt (Abort)?', ['Leitsymptom: Blutung wie eine verstärkte Regel, evtl. Koagel / Gewebe; Spätabort (ab ca. 16. SSW) geburtsähnlich', 'sterile Vorlage, Fritsch-Lagerung, Kreislauf überwachen', 'Schockzeichen → BPR Schock', 'immer gynäkologische Klinik (Gewebereste → Entzündung, Nachblutung)'], 'Notfallsanitäter Heute, Kap. 34'],
  ['tf8-gyn', 'Woran erkennst du eine Ovarialtorsion (Stieldrehung)?', ['plötzlicher **einseitiger, krampfartiger** Unterbauchschmerz', 'oft nach Drehbewegung (Sport, Tanzen), Zyste bekannt', 'keine Blutung, meist kreislaufstabil', 'rechts: DD Appendizitis – und immer an eine EUG denken'], 'Notfallsanitäter Heute, Kap. 34; Themenfeld-8-Kompendium, PDF-S. 10'],
  ['tf8-gyn', 'Welche Zeichen sprechen für eine Adnexitis / PID?', ['aufsteigende Infektion (meist Chlamydien), Beginn über Tage', 'oft beidseitige, dumpfe Unterbauchschmerzen', 'Fieber, Ausfluss / Schmierblutung', 'Gefahr: Peritonitis, Sepsis → qSOFA / NEWS2'], 'Notfallsanitäter Heute, Kap. 34'],

  // ---------- tf8-psych ----------
  ['tf8-psych', 'Psychiatrischer Notfall – erste Schritte?', ['Eigenschutz: Abstand, Fluchtweg, Waffen?, Polizei', '<c>ABCDE + BZ, SpO₂, Temperatur, EKG', 'Fremdanamnese', 'Talk down'], 'TF8'],
  ['tf8-psych', 'Delir – Kennzeichen?', ['akut, fluktuierend, Aufmerksamkeitsstörung', 'immer organische Ursache', 'optische Halluzinationen, vegetative Zeichen', 'hypoaktive Form wird oft übersehen'], 'TF8'],
  ['tf8-psych', 'Was spricht gegen Einwilligungsfähigkeit (BPR)?', ['GCS < 15, Desorientierung', 'erhebliche Alkohol- / Drogenwirkung', 'direkt nach Krampfanfall / Hypoglykämie', 'Delir, Demenz, Wahn, Manie, Depression, Suizidalität'], 'SAA/BPR 2025, PDF-S. 16'],
  ['tf8-psych', 'Transportverweigerung – Vorgehen (BPR)?', ['Behandlungspflichtigkeit einschätzen', 'Einwilligungsfähigkeit prüfen', 'einwilligungsfähig: verschärfte Aufklärung, dazu Notarzt (Pflichtigkeit hoch) oder Angehörige (niedrig)', 'nicht einwilligungsfähig / unklar: Notarzt (bei niedriger auch TNA), gesetzlicher Vertreter', 'Ablehnung: Formblatt, Zeugen, Kopie, Hilfe sicherstellen, dokumentieren'], 'SAA/BPR 2025, PDF-S. 17'],
  ['tf8-psych', 'Suizidalität – Verhalten?', ['direkt und offen ansprechen', 'nicht allein lassen (auch Toilette)', 'gefährliche Gegenstände entfernen', 'plötzliche Ruhe = Warnsignal'], 'TF8'],
  ['tf8-psych', 'PsychKG und Zwang?', ['psychische Störung + akute erhebliche Gefährdung + nicht anders abwendbar', 'Anordnung zuständige Stelle / Arzt, Zwang durch Polizei, Richter', 'NotSan: nur Notwehr § 32 / Notstand § 34 StGB'], 'TF8'],
  ['tf8-psych', 'RASS und CAM-ICU (S3-DAS)?', ['Ziel-RASS 0 bis −1', 'CAM-ICU nur ab RASS ≥ −3', 'CAM-ICU: akut / fluktuierend + Unaufmerksamkeit + (Bewusstsein verändert oder Denken unorganisiert)'], 'TF8'],
  ['tf8-psych', 'Delir vorbeugen – ohne Medikamente?', ['Reorientierung, Uhr, Tageslicht', 'Brille / Hörgerät mitgeben', 'Schmerz, Hypoxie, Harnverhalt behandeln', 'Benzodiazepine bei Älteren meiden'], 'TF8'],
  // ---------- Klausur 2 (23.12.2026) ----------
  ['tf8-kind', 'Woran erkennst du, dass ein Kind mit Atemnot erschöpft ist, und was tust du sofort?', ['wird schlapp, reagiert kaum', 'Stridor / Atemgeräusch wird leiser, SpO₂ fällt', 'Puls wird langsamer', 'sofort Beutel-Masken-Beatmung mit viel Sauerstoff, Notarzt', 'HF < 60/min mit schlechter Durchblutung → Reanimation'], 'TF8; SAA/BPR 2025, PDF-S. 87–88'],
  ['tf8-kind', 'Warum nimmst du für die nasale Midazolam-Gabe beim Kind immer die Lösung mit 5 mg/ml?', ['höchstens 1 ml je Nasenloch', 'Beispiel 5 mg: 1 ml statt 5 ml mit 1 mg/ml', 'der Rest läuft in den Rachen: zu wenig Wirkung, Aspirationsgefahr'], 'SAA/BPR 2025, PDF-S. 38, 61, 148'],
  ['tf8-psych', 'Welche Zeichen sprechen für ein Alkoholentzugsdelir?', ['plötzlicher Trinkstopp vor Stunden bis Tagen', 'desorientiert, unruhig, optische Halluzinationen (kleine Tiere)', 'grobes Zittern', 'Schwitzen, schneller Puls, hoher Blutdruck, Fieber', 'Gefahr: Krampfanfälle'], 'Retten – Notfallsanitäter, Kap. 37.7.1; TF8']
);
