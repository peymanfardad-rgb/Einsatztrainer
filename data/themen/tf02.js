/* Themenfeld 2: Patientenversorgung, Diagnostik, Scores & Leitsymptome – ausgearbeitet am 23.11.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquelle: Sources/Themenfelder/Themenfeld_2_.pdf (Kompendium Blöcke 1–8, 30 PDF-Seiten; Text in Sources/_Text/Themenfeld_2.txt).
 * Grenzwerte und Dosierungen NICHT blind aus dem Kompendium: abgeglichen mit den SAA-geprüften App-Daten (data/drugs.js,
 * data/scores.js, data/herangehensweise.js). Abweichungen des Kompendiums: Sauerstoff-Ziel 94–98 % für alle Standardpatienten (SAA Sauerstoff: 92–96 %;
 * 94–98 % nur in BPR-Sonderfällen: Schlaganfall/neurologisches Defizit, Post-ROSC/Beatmung),
 * Urapidil „10–25 mg, max. 50 mg“ (SAA: 5 mg, max. 25 mg), Glucose (SAA Glucose 8–10 g; BPR Schlaganfall nennt 8–12 g – die App lehrt auch beim Schlaganfall 8–10 g, Schnittmenge, Nutzerentscheidung 10.12.2026), SINNHAFT-Buchstaben (SAA S. 83). */
window.ET_LERN.quellen.TF2 = 'Themenfeld-2-Kompendium (Sources/Themenfelder)';
window.ET_LERN.themen.push(
  {
    sub: 'tf2-abcde', stand: '23.12.2026',
    kurz: 'Das **<c>ABCDE-Schema** ordnet die Erstuntersuchung nach Lebensgefahr: **Treat first what kills first.** Jedes gefundene Problem wird sofort behandelt, bevor der nächste Buchstabe kommt – der Primary Survey dauert nur rund 90 Sekunden.',
    abschnitte: [
      { t: 'Warum die Reihenfolge zählt', p: [
        'Ohne Sauerstoff stoppt die **oxidative Phosphorylierung**: aus Glucose entstehen nur noch **2 statt rund 32 ATP**, Pyruvat wird zu **Laktat** → metabolische Azidose.',
        'ATP-Mangel lässt die **Na⁺/K⁺-ATPase** versagen → Natrium und Wasser strömen in die Zelle (zytotoxisches Ödem), das Membranpotenzial bricht zusammen.',
        'Der Körper kompensiert über **Barorezeptoren** (Sinus caroticus, Aortenbogen) und den **Sympathikus**: α-Vasokonstriktion (Zentralisation für Gehirn und Herz), β-Steigerung von Frequenz und Kontraktilität.',
        'Erschöpft sich die Kompensation, droht das **Multiorganversagen** – deshalb Perfusion und Oxygenierung vor jeder Detaildiagnostik.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 3' },
      { t: '<c>ABCDE auf einen Blick', tab: [['Schritt', 'Worauf achten', 'Sofortmaßnahmen'],
        ['<c> kritische Blutung', 'spritzende Blutung, Amputation, große Blutlache', 'Druck, Druckverband, Tourniquet, Wundpacking, Beckenschlinge'],
        ['A Atemweg', 'Schnarchen, Gurgeln, Stridor, Fremdkörper, Blut/Erbrochenes', 'Esmarch, Absaugen, Guedel/Wendl, Magill-Zange; bei Trauma HWS manuell stabilisieren'],
        ['B Belüftung', 'Atemfrequenz, Zyanose, Thoraxbewegung, Auskultation, SpO₂, etCO₂', 'Sauerstoff nach SAA, Beutel-Masken-Beatmung, Entlastung bei Spannungspneu'],
        ['C Kreislauf', 'Puls zentral/peripher, Rekap > 2 s, Haut, RR, EKG', 'Lagerung, Zugang (i.v./i.o.), VEL, 12-Kanal-EKG'],
        ['D Neurologie', 'WASB/GCS, Pupillen, **Blutzucker**, BE-FAST', 'Glucose bei Hypoglykämie, Seitenlage, Stroke Unit'],
        ['E Exposure', 'Ganzkörper, Temperatur, Verletzungen, Haut, Schmerz (NRS)', 'Wärmeerhalt, Analgesie, Wunden versorgen']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 4–5; SAA/BPR 2025, PDF-S. 75–76' },
      { t: 'Instabilitätszeichen – sofort Notarzt', p: [
        '**Schock** (Hypoperfusion: RRsys < 90 mmHg, blass, kaltschweißig, Rekap > 2 s)',
        '**Bewusstseinsstörung** (akut, GCS < 15)',
        '**Synkope** (kurzzeitiger Bewusstseinsverlust)',
        '**Myokardischämie** (Brustschmerz, Ischämiezeichen im EKG)',
        '**schwere Herzinsuffizienz** (Lungenödem, Orthopnoe, gestaute Halsvenen)',
        'Schon **ein** Zeichen = instabiler Patient: Notarzt nachfordern, zügig handeln, engmaschig re-evaluieren.'
      ], q: 'SAA/BPR 2025, PDF-S. 137 und 139–140 (instabile Bradykardie / Tachykardie); Themenfeld-2-Kompendium, PDF-S. 3' },
      { t: 'Grenzwerte: Wann ist der Patient instabil? (BPR)', tab: [['Schritt', 'Zeichen und Grenzwerte'],
        ['<c>', 'anhaltend spritzende Blutung, ausgeprägte Blässe'],
        ['A', 'gefährdeter Atemweg, Schnarchen, Gurgeln, Stridor, Verlegung durch Erbrochenes, Blut oder Fremdkörper'],
        ['B', 'Atemfrequenz **unter 8 oder über 30**/min, SpO₂ **unter 90 %**, Einziehungen, krankhaftes Atemgeräusch'],
        ['C', 'RRsys **unter 80 oder über 200** mmHg, Herzfrequenz **unter 40 oder über 130**/min, schwache Pulse, Rekapillarisierung **über 2 Sekunden**, kühle oder feuchte Haut'],
        ['D', 'bewusstlos oder eingetrübt, Lähmung, Gefühlsstörung, Blutzucker entgleist'],
        ['E', 'Unterkühlung oder Überwärmung, schlechter Gesamteindruck']
      ], p: [
        'Der BPR Schock nennt für den **Schock** RRsys **unter 90** mmHg. Ein Patient kann also im Schock sein, bevor er die Grenze von 80 erreicht.',
        'Diese Werte gelten für **Erwachsene**. Ein einzelner Wert ersetzt nicht den Blick auf den Patienten.'
      ], q: '<c>ABCDE – Instabilitäten, SAA/BPR 2025 S. 76; BPR Schock S. 106' },
      { t: 'Basismonitoring und Verlauf', p: [
        '**Basismonitoring (BPR):** EKG mit Herzfrequenz, Atemfrequenz, SpO₂ mit Pulsfrequenz, Blutdruck systolisch und diastolisch. Dazu nach Lage Blutzucker, Temperatur, Kapnografie.',
        '**Erneut beurteilen**: nach jeder Maßnahme, bei jeder Änderung, vor und nach dem Umlagern, vor der Abfahrt. Kritische Patienten etwa alle 5 Minuten, stabile etwa alle 15 Minuten.',
        'Den **Verlauf** aufschreiben: Ein einzelner Blutdruck sagt wenig, drei Werte zeigen die Richtung.'
      ], q: 'BPR Basismaßnahmen S. 73 und <c>ABCDE S. 75 (SAA/BPR 2025); Abstände: Grundlagenwissen (Lehrbuch)' },
      { t: 'Sauerstoff nach SAA – zielwertgesteuert', tab: [['Situation', 'Ziel'],
        ['ohne Hyperkapnierisiko', 'SpO₂ **92–96 %**'],
        ['mit Hyperkapnierisiko (COPD, Mukoviszidose, Thoraxdeformität, neuromuskulär, BMI > 40)', 'SpO₂ **88–92 %**'],
        ['Reanimation / kritisch krank ohne SpO₂-Signal, schwere Atemnot, CO-Vergiftung, Tauchunfall', '**15 l/min ohne Zielwert**'],
        ['Sonderfälle laut BPR: Schlaganfall / neurologisches Defizit, nach ROSC / unter Beatmung', 'SpO₂ **94–98 %**'],
        ['Nasenbrille / Maske', 'Nasenbrille < 5 l/min, Gesichtsmaske ≥ 5 l/min']
      ], q: 'SAA Sauerstoff (App: Medikamente → Sauerstoff); SAA/BPR 2025 – BPR Schlaganfall / Post-ROSC. Das Kompendium nennt 94–98 % für alle Standardpatienten – das gilt laut SAA nur in diesen Sonderfällen.' },
      { t: 'Lagerung und Kreislauf', p: [
        'Atemnot / kardiales Lungenödem: **Oberkörper hoch, Beine tief** (Herzbett, Vorlastsenkung).',
        'Bewusstlos mit Spontanatmung: **stabile Seitenlage** (bei Trauma mit HWS-Stabilisierung).',
        'Hypovolämie ohne Trauma: Schocklage. Akuter arterieller Extremitätenverschluss: Bein **tief und weich**, nicht wärmen, nicht kühlen, nicht komprimieren.',
        'Polytrauma ohne SHT: **permissive Hypotension** (RRsys ca. 80–90 mmHg) bis zur Blutstillung; mit SHT **keine** permissive Hypotension – das Gehirn braucht seinen Perfusionsdruck.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 4; Leitlinie S3 Polytrauma (in der App unter Leitlinien)' },
      { t: 'Team und Taktik', p: [
        '**10-for-10:** nach dem Primary Survey oder bei Änderung 10 Sekunden innehalten und die nächsten 10 Minuten planen (Lage, Arbeitsdiagnose, Aufgaben, Plan B).',
        '**Closed-Loop-Kommunikation:** Auftrag – Wiederholung – Bestätigung.',
        'Verschlechtert sich der Patient: Diagnostik abbrechen, **wieder bei <c>/A beginnen**; bei Pulslosigkeit sofort Reanimation (ALS).',
        'Kritisches Trauma mit innerer Blutung: **Load and Go** – vor Ort nur, was das Leben sichert.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 4' }
    ],
    merke: [
      'Erst <c>: Eine arterielle Blutung tötet in 1–2 Minuten – die Untersuchung beginnt nicht am Kopf, wenn das Bein spritzt.',
      'Bei jeder Bewusstseinsstörung den **Blutzucker** messen – Hypoglykämie imitiert Schlaganfall und Intoxikation.',
      'Sauerstoff ist ein Medikament: ohne Hyperkapnierisiko SpO₂ 92–96 %, mit Risiko 88–92 %.',
      'Ein Instabilitätszeichen reicht für die Notarztnachforderung.',
      '„Trust the patient, not the monitor“ – Befund am Patienten prüfen, bevor ein Messwert behandelt wird.'
    ],
    fallen: [
      'Sauerstoff-Ziel 94–98 % für jeden Patienten nennen – nach SAA gilt allgemein 92–96 % (mit Hyperkapnierisiko 88–92 %); 94–98 % nur in Sonderfällen wie Schlaganfall oder nach ROSC.',
      'COPD-Patient mit 15 l/min „flutet“ – Gefahr der CO₂-Narkose; titrieren auf 88–92 %.',
      'Permissive Hypotension auch beim Schädel-Hirn-Trauma – falsch, das SHT braucht Normotension.',
      'Nach einer Verschlechterung einfach weiter untersuchen statt bei <c>/A neu zu beginnen.'
    ],
    links: [['algo', 'blutung'], ['algo', 'schock'], ['med', 'sauerstoff'], ['med', 'vel'], ['med', 'txa'], ['inv', 'tourniquet'], ['inv', 'becken'], ['inv', 'achse'], ['score', 'gcs'], ['fall', 'trauma'], ['fall', 'hypo']],
    quellen: ['Themenfeld-2-Kompendium (Sources/Themenfelder/Themenfeld_2_.pdf), PDF-S. 3–5', 'SAA/BPR 2025, PDF-S. 75–76', 'SAA Sauerstoff (App-Daten, SAA-geprüft)']
  },
  {
    sub: 'tf2-unters', stand: '23.11.2026',
    kurz: 'Im **Secondary Survey** wird der Patient von Kopf bis Fuß untersucht – nach **IPPAF**: Inspektion, Palpation, Perkussion, Auskultation, Funktion. Beim **Abdomen** gilt die Reihenfolge **IAPPF**: erst hören, dann tasten. Dazu gehört das Monitoring mit sicher gedeuteten Messwerten.',
    abschnitte: [
      { t: 'IPPAF – was du findest', tab: [['Schritt', 'Technik', 'typische Befunde'],
        ['Inspektion', 'von Kopf bis Fuß, entkleiden', 'Blässe/Marmorierung (Schock), Zyanose, Kutschersitz, gestaute Halsvenen'],
        ['Palpation', 'schmerzfern beginnen, Seitenvergleich', 'Krepitation/Hautemphysem (Pneu), Abwehrspannung, Loslassschmerz, Pulsdefizit; pulsierender Tumor → sofort aufhören (Aneurysma)'],
        ['Perkussion', 'Finger-Finger, Seitenvergleich', 'sonor = normal; hypersonor = Pneumothorax/Emphysem; gedämpft = Blut, Erguss, Infiltrat'],
        ['Auskultation', 'Lunge beidseits, Abdomen 4 Quadranten', 'Giemen/Brummen (Obstruktion), Rasselgeräusche (Ödem), Stridor, „Silent Chest“; Darm: metallisch (Ileus), Stille (Peritonitis)'],
        ['Funktion', 'Beweglichkeit, Kraft, Pupillen, **DMS**; an Thorax und Abdomen: **Schmerzprovokation**', 'Paresen, Sensibilitätsstörung; DMS vor und nach jeder Schienung/Umlagerung. Thorax: Kompressionsschmerz (Rippenfraktur), atemabhängiger Schmerz (Pleuritis, LAE). Abdomen: Erschütterungsschmerz, Psoas-Zeichen (Peritonismus, Appendizitis)']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 6' },
      { t: 'Abdomen: IAPPF', p: [
        'Tasten und Klopfen regt die Darmbewegung an und kann Darmgeräusche **vortäuschen**.',
        'Darum beim Bauch zuerst **auskultieren**, dann palpieren und perkutieren.',
        'Metallisch-klingende Darmgeräusche sprechen für einen **mechanischen Ileus**, „Totenstille“ für Peritonitis bzw. paralytischen Ileus.',
        'Bei pulsierender Resistenz (Aortenaneurysma) sofort aufhören zu tasten. In den Fällen der App: „Abdomen untersuchen (IAPPF)“ – jeden Schritt einzeln wählen; wer vor dem Hören tastet, bekommt einen Hinweis.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 6' },
      { t: 'Normwerte und Alarmgrenzen (Erwachsene)', tab: [['Parameter', 'Norm', 'Alarm / Bedeutung'],
        ['Atemfrequenz', '12–20 /min', '< 12 Bradypnoe (Opioide, ZNS); > 20 Tachypnoe = frühester Marker für Schock, Sepsis, Azidose; kritisch < 8 / > 30 (SAA/BPR)'],
        ['SpO₂', '94–98 % an Raumluft; Ziel unter O₂ nach SAA 92–96 % (Hyperkapnierisiko 88–92 %)', '< 90 % Hypoxämie; CO-Vergiftung täuscht normale Werte vor'],
        ['etCO₂', '35–45 mmHg', '< 25 mmHg bei normaler Atmung: Schock oder Lungenembolie; plötzlicher Anstieg unter Reanimation: ROSC'],
        ['RR', 'um 120/80 mmHg', '< 90 mmHg systolisch: Schock; > 220/120 mit Organschaden: hypertensiver Notfall'],
        ['Herzfrequenz', '60–100 /min', 'Brady-/Tachykardie: Instabilitätszeichen prüfen; Pulsdefizit z. B. bei Vorhofflimmern'],
        ['MAD (mittlerer arterieller Druck)', '70–100 mmHg', '< 65 mmHg: Organdurchblutung (Gehirn, Niere, Herz) gefährdet; BPR Sepsis: Ziel **MAD ≥ 65 mmHg**'],
        ['Schockindex (HF/RRsys)', '0,5–0,7', '≥ 1: Volumenmangel trotz „normalem“ RR'],
        ['Blutzucker', '60–100 mg/dl nüchtern', '< 60 mg/dl Hypoglykämie (SAA Glucose)'],
        ['Temperatur', '36,0–37,5 °C', '< 35 °C Hypothermie (Gerinnung!), > 38 °C Fieber']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 6–7; SpO₂ 94–98 % Retten Kap. 19; Temperatur Notfallsanitäter Heute Kap. 17; Sauerstoff-Ziele nach SAA (App-Daten); MAD: Kompendium Vitalparameter S. 3, Ziel BPR Sepsis' },
      { t: 'Weitere Richtwerte: MAD, Kinder-Blutdruck, Blut- und Atemzugvolumen', p: [
        '**MAD** ≈ RRdiast + ⅓ × (RRsys − RRdiast) – die Diastole dauert länger, darum liegt der MAD näher am unteren Wert (120/80 → ca. 93 mmHg). Unter **65 mmHg** versagt die Autoregulation von Gehirn, Niere und Herz. Ziel **≥ 65 mmHg** nennt die **BPR Sepsis**; nach ROSC gibt die BPR dagegen **RRsys > 100 mmHg** vor.',
        '**Blutdruck Kind (1–10 Jahre):** normal etwa **90 + 2 × Alter**, Hypotonie unter **70 + 2 × Alter** mmHg – z. B. 4 Jahre: normal ~98, Hypotonie unter 78 mmHg. Ein RR-Abfall ist beim Kind ein Spätzeichen; Rekap > 2 s und Tachykardie warnen früher.',
        '**Blutvolumen:** Erwachsene ca. **70 ml/kg** (≈ 5 l), Neugeborene ca. **85 ml/kg** (3 kg ≈ 250 ml) – 80 ml Blutverlust sind beim Neugeborenen schon fast ein Drittel.',
        '**Atemzugvolumen:** **6–8 ml/kg Idealkörpergewicht** (Erwachsene ca. 500 ml) – beim Adipösen nach Körpergröße rechnen, nicht nach dem tatsächlichen Gewicht.',
        '**Hypertonie-Grade** (Ruhemessung): Grad 1 **140–159 / 90–99** · Grad 2 **160–179 / 100–109** · Grad 3 **≥ 180 / ≥ 110** mmHg. Präklinisch entscheidet nicht der Grad, sondern der **Organschaden**: hypertensiver Notfall = RRsys > 220 mmHg mit Symptomen (BPR); ohne Symptome keine RR-Senkung.'
      ], q: 'Kompendium „Präklinische Vitalparameter & Richtwerte“ (Drive-Eingang 21.12.2026), S. 1–3; BPR Sepsis (MAD ≥ 65), BPR Post-ROSC (RRsys > 100), BPR hypertensiver Notfall; Kinder-Formeln wie Lernseite PBD' },
      { t: 'Kapnografie verstehen', p: [
        'etCO₂ hängt von drei Dingen ab: **Stoffwechsel** (CO₂-Produktion), **Lungendurchblutung** (Herzzeitvolumen) und **Belüftung**.',
        'Fällt etCO₂ bei gleicher Atmung ab, ist meist die **Perfusion** eingebrochen – Schock, Lungenembolie, Kreislaufstillstand.',
        'Ein niedriger Wert ist also nicht automatisch „Hyperventilation“ – Rückatmung wäre dann gefährlich.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 6, 8' },
      { t: 'Pulskurve (Pleth) lesen', p: [
        'Die blaue Kurve am Monitor heißt **Pleth** (Plethysmogramm, Pulskurve). Der SpO₂-Sensor misst, wie sich die Blutmenge am Messort mit jedem Herzschlag ändert: **eine Welle = ein Puls**, der dort ankommt.',
        '**Erst die Kurve, dann die Zahl:** Dem SpO₂-Wert nur trauen, wenn die Wellen gleichmäßig und klar sind. Auch dann stimmt er je nach Gerät erst nach **15–40 s**.',
        '**Flache oder zackige Kurve:** Sitz des Sensors, Bewegung, Kälte, Nagellack (blau, grün, schwarz) und Durchblutung (Schock, Zentralisation) prüfen. Bei schlechter Durchblutung am **Ohr** oder an der **Nase** messen.',
        '**QRS ohne Welle:** Der Schlag kommt in der Peripherie kaum an (Pulsdefizit, z. B. bei Vorhofflimmern) → Puls tasten.',
        '**Grenzen:** Die Kurve misst keinen Blutdruck und ersetzt das Pulstasten nicht. Bei CO-Vergiftung ist die SpO₂ trotz guter Kurve falsch normal.'
      ], q: 'Notfallsanitäter Heute Kap. 28 (Pulskurve, 15–40 s); Arbeitstechniken Kap. 1.5, S. 33–34 (Messort, Nagellack); Kompendium Patientenuntersuchung & Diagnostik, Abschnitt 1.2; Pulsdefizit: Themenfeld-2-Kompendium, PDF-S. 6–7' },
      { t: 'Messfehler und Besonderheiten', p: [
        'Pulsoxymetrie unzuverlässig bei Zentralisation, Kälte, Bewegung; bei **CO-Vergiftung** falsch hoch.',
        'Blutdruck: zu schmale Manschette misst **falsch hoch**.',
        'Rekapillarisierungszeit (> 2 s) auch verlängert bei Kälte, pAVK, hohem Alter, Vasokonstriktoren – nicht nur im Schock.',
        '**Kinder** halten den Blutdruck lange über Tachykardie – ein RR-Abfall ist ein **Spätzeichen**.',
        '**Ältere** mit Hypertonie: 110 mmHg kann schon Minderperfusion bedeuten; **Betablocker** verhindern die Schocktachykardie.',
        'Monitor zeigt Asystolie, der Patient spricht → Elektrode ab. Sinusrhythmus schließt eine **PEA** nicht aus → Puls fühlen.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 7–8' }
    ],
    merke: [
      'IPPAF – beim Abdomen IAPPF (Auskultation vor Palpation).',
      'Die Atemfrequenz ist der früheste Warnwert für Schock und Sepsis – immer zählen.',
      'etCO₂ < 25 mmHg bei normaler Atmung = an Schock oder Lungenembolie denken.',
      'Schockindex ≥ 1 zeigt einen Volumenmangel, auch wenn der Blutdruck noch normal wirkt.',
      'DMS vor und nach jeder Schienung, Reposition oder Umlagerung.'
    ],
    fallen: [
      'Beim Bauch erst tasten, dann hören – die Peristaltik wird künstlich angeregt.',
      'Niedriges etCO₂ als „Hyperventilation“ deuten und Rückatmung anleiten, obwohl ein Schock vorliegt.',
      'Normale SpO₂ bei Rauchgas/CO-Verdacht als Entwarnung werten.',
      'Normaler Blutdruck beim Kind = kein Schock – falsch, Kinder dekompensieren spät und plötzlich.'
    ],
    abw: [
      { gilt: 'SAA Sauerstoff: Ziel-SpO₂ **92–96 %**, bei Hyperkapnierisiko **88–92 %**. 94–98 % nennen nur die BPR Schlaganfall und Post-ROSC für ihr Krankheitsbild.', lb: '„Ziel-SpO₂ 94–98 % (SAA 2025)“ als allgemeine Regel' },
      { gilt: 'BPR Post-ROSC: Ziel **RRsys > 100 mmHg**. Das Ziel **MAD ≥ 65 mmHg** stammt aus der BPR Sepsis.', lb: '„Sepsis & Post-ROSC: MAP ≥ 65 mmHg“' },
      { gilt: 'SAA Glucose: **8–10 g** = 80–100 ml **Glucose 10 %** (der RTW führt G10 % und G5 %); die BPR Schlaganfall nennt 8–12 g.', lb: '„Hypoglykämie: 8–12 g Glukose i.v., max. 20 %ig“' },
      { gilt: 'SAA Morphin: keine Anwendung bei **Sopor oder Koma**; Somnolenz = Nutzen-Risiko-Abwägung. Eine GCS-Grenze nennt die SAA nicht.', lb: '„GCS < 14: Morphin-KI“' }
    ],
    links: [['score', 'news2'], ['score', 'gcs'], ['inv', 'standard'], ['ekg', 'lex'], ['fall', 'co'], ['fall', 'sepsis'], ['fall', 'spannungspneu'], ['fall', 'kolik']],
    quellen: ['Themenfeld-2-Kompendium, PDF-S. 6–8', 'Notfallsanitäter Heute Kap. 28', 'Arbeitstechniken Kap. 1.5', 'SAA Sauerstoff (App-Daten)', 'Kompendium „Präklinische Vitalparameter & Richtwerte“ (Sources/Schemas, Drive-Eingang 21.12.2026), S. 1–4', 'SAA/BPR 2025: BPR Sepsis, BPR Post-ROSC, BPR hypertensiver Notfall, SAA Glucose, SAA Morphin']
  },
  {
    sub: 'tf2-anam', stand: '27.12.2026',
    abw: [
      { gilt: 'BPR Polytrauma: Nach einem Trauma gehört der Patient schon ab **GCS ≤ 12** in den Schockraum (S3-Leitlinie).', lb: '„Zwingende Schockraum-Voranmeldung: GCS ≤ 8“' }
    ],
    kurz: 'Unter Stress gehen bei Übergaben leicht **bis zu 70 %** der Informationen verloren. Feste Schemata – **SAMPLER(S)**, **OPQRST**, **Voranmeldung** und **SINNHAFT** – entlasten das Gedächtnis und machen die Übergabe vollständig.',
    abschnitte: [
      { t: 'SAMPLER(S)', tab: [['Buchstabe', 'Frage', 'warum wichtig'],
        ['S', 'Symptome', 'Leitsymptom, Begleitbeschwerden'],
        ['A', 'Allergien', 'Medikamente, Latex, Insektengift – Anaphylaxie-Risiko'],
        ['M', 'Medikamente', '**Antikoagulanzien** (Blutung, SHT!), **PDE-5-Hemmer** (kein Nitro), Antidiabetika, Betablocker'],
        ['P', 'Patientengeschichte', 'Vorerkrankungen, OPs, Schrittmacher/ICD'],
        ['L', 'Letzte Mahlzeit / Ausscheidung', 'nicht nüchtern = Aspirationsgefahr bei Narkose; Teerstuhl?'],
        ['E', 'Ereignis', 'Was hat die Beschwerden ausgelöst?'],
        ['R', 'Risikofaktoren', 'Rauchen, Immobilisation (Thrombose/LAE), Familie'],
        ['(S)', 'Schwangerschaft', 'bei Frauen im gebärfähigen Alter immer fragen']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 9; SAA/BPR 2025, PDF-S. 78 (SAMPLER)' },
      { t: 'OPQRST – Schmerz genau erfassen', tab: [['Buchstabe', 'Frage', 'Hinweis'],
        ['O', 'Onset – Beginn', 'schlagartig: Dissektion, Ruptur, Pneumothorax; schleichend: Entzündung'],
        ['P', 'Provokation / Linderung', 'atemabhängig: Pleura, Perikard, Pneu – spricht gegen ACS'],
        ['Q', 'Qualität', 'drückend/brennend (Herz), reißend (Aorta), stechend (Pleura), kolikartig'],
        ['R', 'Radiation – Ausstrahlung', 'Arm/Hals/Kiefer/Oberbauch (ACS), Rücken/Schulterblätter (Dissektion)'],
        ['S', 'Severity – Stärke', 'NRS 0–10 vor und nach Analgesie dokumentieren'],
        ['T', 'Time – Verlauf', 'Dauer, Wellen, frühere Episoden']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 9; SAA/BPR 2025, PDF-S. 79 (OPQRST)' },
      { t: 'Somatischer und viszeraler Schmerz', p: [
        '**Somatisch** (Haut, Muskeln, parietales Bauchfell): schnelle Aδ-Fasern – hell, stechend, **gut lokalisierbar**.',
        '**Viszeral** (Organe, z. B. Herz, Darm): langsame C-Fasern – dumpf, drückend, **schlecht lokalisierbar**, oft mit Übelkeit und Schweiß.',
        'Viszerale Schmerzen strahlen über gemeinsame Rückenmarkssegmente in Hautareale aus (**Head-Zonen**): Herz → linker Arm, Hals, Oberbauch.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 9' },
      { t: 'Übergabe nach SINNHAFT (SAA)', tab: [['Buchstabe', 'Inhalt'],
        ['S – Start', 'Ruhe, Bereitschaft, Blickkontakt; keine Tätigkeiten am Patienten'],
        ['I – Identifikation', 'Geschlecht, Nachname, Alter (Kind: + Gewicht)'],
        ['N – Notfallereignis', 'Was? Wie? Wann?'],
        ['N – Notfallpriorität', '<c>ABCDE mit krankhaften Befunden und Vitalwerten'],
        ['H – Handlung', 'Maßnahme, Dosis/Umfang/Zeit, Wirkung, bewusst Unterlassenes'],
        ['A – Anamnese', 'Allergien, Medikation, Vorerkrankungen, Infektionen, Soziales'],
        ['F – Fazit', 'aufnehmendes Team wiederholt, Fehler sofort korrigieren'],
        ['T – Teamfragen', 'offene Fragen des aufnehmenden Teams']
      ], q: 'SAA/BPR 2025, PDF-S. 83 (Übergabe SINNHAFT)' },
      { t: 'Voranmeldung', p: [
        'Früh und knapp: Alter/Geschlecht, Verdachtsdiagnose, <c>ABCDE-Status, Maßnahmen, **Ankunftszeit**.',
        '**Schockraum** nach Trauma: z. B. RRsys < 90 mmHg, **GCS ≤ 12**, SpO₂ < 90 %, penetrierende Verletzung an Rumpf oder Hals, instabiles Becken / instabiler Thorax.',
        '**Herzkatheter:** STEMI im 12-Kanal-EKG, kardiogener Schock.',
        '**Stroke Unit:** positiver BE-FAST mit **„zuletzt gesund gesehen“**-Zeit (nicht die Auffindezeit!).',
        'Ausführlich: Lernen → Herangehensweise → Patientenanmeldung (ZOABCDE).'
      ], q: 'SAA/BPR 2025, PDF-S. 82 und 154; Themenfeld-2-Kompendium, PDF-S. 10' }
    ],
    merke: [
      'M im SAMPLER: immer nach Gerinnungshemmern fragen – beim Sturz auf den Kopf lebenswichtig.',
      'PDE-5-Hemmer (Sildenafil, Tadalafil) + Nitrat = schwerer Blutdruckabfall.',
      'Atemabhängiger Brustschmerz spricht gegen ein ACS – aber für Pleura, Perikard oder Pneumothorax.',
      'Beim Schlaganfall zählt die Zeit „zuletzt gesund gesehen“, nicht die Auffindezeit.',
      'Offene W-Fragen statt Suggestivfragen („Strahlt der Schmerz aus? Wohin?“).'
    ],
    fallen: [
      'SINNHAFT mit falschen Begriffen: Das Kompendium schreibt z. B. „Situation“, „Historie“, „Feedback“, „Transport“ – nach SAA heißt es Start, Notfallereignis, Notfallpriorität, Handlung, Anamnese, Fazit, Teamfragen.',
      'Übergabe als chronologische Geschichte erzählen statt strukturiert mit Befund und Arbeitsdiagnose.',
      'Linderung durch Nitro als Beweis für ein ACS werten – auch Ösophagusspasmen sprechen darauf an.',
      'Oberbauchschmerz als „Gastritis“ abtun – zuerst an einen Hinterwandinfarkt denken (12-Kanal-EKG).'
    ],
    links: [['algo', 'brustschmerz'], ['algo', 'schmerzen'], ['med', 'nitro'], ['med', 'heparin'], ['fall', 'stemi'], ['fall', 'aorta'], ['fall', 'stroke']],
    quellen: ['Themenfeld-2-Kompendium, PDF-S. 9–11', 'SAA/BPR 2025, PDF-S. 78–79, 82–83']
  },
  {
    sub: 'tf2-scores', stand: '27.12.2026',
    kurz: 'Scores machen Befunde **vergleichbar** und lösen **Pfade** aus: GCS und WASB fürs Bewusstsein, BE-FAST für den Schlaganfall, APGAR beim Neugeborenen, NEWS2 und qSOFA für die Sepsis, NEXUS für die HWS, Wells und sPESI für die Lungenembolie.',
    abschnitte: [
      { t: 'Bewusstsein: WASB und GCS', p: [
        '**WASB** (AVPU) für den schnellen Blick unter D: **W**ach – reagiert auf **A**nsprache – auf **S**chmerz – **B**ewusstlos. S oder B entspricht etwa GCS ≤ 8.',
        '**GCS** 3–15 Punkte: Augen 1–4, Verbal 1–5, Motorik 1–6.',
        '**SHT nach SAA/BPR:** 15–13 leicht · 12–9 mittelschwer · 8–3 schwer (Lehrbuch teils 8–12 / 3–7 – es gilt die SAA).',
        'GCS ≤ 8: Schutzreflexe gefährdet → Atemweg sichern, Notarzt.',
        '**Kinder-GCS** (unter etwa 3 Jahren): verbal z. B. Plappern 5, tröstbares Schreien 4, untröstbares Schreien 3.'
      ], q: 'SAA/BPR 2025, PDF-S. 77; Themenfeld-2-Kompendium, PDF-S. 12' },
      { t: 'BE-FAST und Schlaganfall', p: [
        '**B**alance, **E**yes, **F**ace, **A**rms, **S**peech, **T**ime („zuletzt gesund gesehen“). Schon **ein** auffälliges Zeichen = Schlaganfallverdacht.',
        'B und E decken das **hintere Stromgebiet** auf (Kleinhirn, Hirnstamm: Schwindel, Ataxie, Doppelbilder).',
        'Blutdruck nur senken ab **> 220/120 mmHg**: Urapidil nach SAA (5 mg langsam i.v., höchstens 25 mg), nur moderat.',
        'Darunter nicht senken – die **Penumbra** lebt vom Blutdruck.',
        'Blutzucker messen (Hypoglykämie als „Stroke Mimic“), Zugang am **nicht gelähmten** Arm.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 12–13; SAA Urapidil (App-Daten)' },
      { t: 'APGAR – nach 1, 5 und 10 Minuten', tab: [['Punkte', 'Bedeutung (SAA/BPR)'],
        ['7–10', 'normal, gesund'], ['4–6', 'mäßige Depression'], ['0–3', 'schwere Depression']
      ], q: 'Schemata & Scores (SAA/BPR 2025); App: Scores → APGAR' },
      { t: 'Sepsis: NEWS2 und qSOFA', tab: [['Score', 'Kriterien', 'Auswertung'],
        ['qSOFA', 'AF ≥ 22/min · RRsys ≤ 100 mmHg · GCS < 15', '≥ 2 Punkte: hohes Risiko; < 2 schließt Sepsis nicht aus'],
        ['NEWS2', 'AF, SpO₂ (2 Skalen), Sauerstoffgabe (+2), Temperatur, RRsys, HF, Bewusstsein (ACVPU)', '≤ 4 leicht · 5–6 moderat · ≥ 7 hoch; 3 Punkte in einer Kategorie = mindestens moderat'],
        ['Trigger BPR Sepsis', 'NEWS2 ≥ 5 und/oder qSOFA ≥ 2', 'Sauerstoff nach SAA, Zugänge, VEL, Notarzt, Voranmeldung']
      ], q: 'Schemata & Scores (SAA/BPR 2025); Themenfeld-2-Kompendium, PDF-S. 15' },
      { t: 'NEXUS und Polytrauma', p: [
        'HWS-Immobilisation ist nur verzichtbar, wenn **alle fünf** NEXUS-Fragen mit Nein beantwortet sind: kein Mittellinien-Druckschmerz, keine Neurologie, **wach und orientiert** (GCS 15), **keine Intoxikation**, **keine ablenkende Verletzung**.',
        'Ein „Ja“ oder Unklarheit → achsengerecht immobilisieren.',
        'Schockraum-Kriterien nach Trauma (BPR Polytrauma, S3-Leitlinie) u. a.: RRsys < 90 mmHg, Herzfrequenz > 120/min, Schockindex > 0,9, **GCS ≤ 12**, SpO₂ < 90 %, Atemfrequenz < 10 oder > 29/min, < 35,0 °C, penetrierende Verletzung an Rumpf oder Hals, instabiler Thorax oder instabiles Becken, Sturz aus über 3 m.'
      ], q: 'SAA/BPR 2025, PDF-S. 154; Themenfeld-2-Kompendium, PDF-S. 16; Schemata & Scores (SAA/BPR 2025)' },
      { t: 'Lungenembolie: Wells und sPESI', p: [
        '**Wells (LAE):** TVT-Zeichen 3 · andere Diagnose unwahrscheinlicher 3 · HF > 100 1,5 · OP/Immobilisation 1,5 · frühere TVT/LAE 1,5 · Hämoptyse 1 · Krebs 1. **≥ 5 = LAE wahrscheinlich.**',
        '**sPESI:** Alter > 80, Krebs, chronische Herz-/Lungenerkrankung, **HF ≥ 110**, RRsys < 100, SpO₂ < 90 % – je 1 Punkt.',
        'Heparin durch den NotSan nur bei **Wells ≥ 5 UND sPESI ≥ 1** (SAA Heparin, 5.000 I.E. i.v.).',
        'Vorher Aortendissektion, frische OP/Blutung und laufende Antikoagulation ausschließen.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 16–17; SAA Heparin (App-Daten)' }
    ],
    merke: [
      'SHT nach SAA: 15–13 leicht, 12–9 mittelschwer, 8–3 schwer.',
      'qSOFA: AF ≥ 22, RRsys ≤ 100, GCS < 15 – ab 2 Punkten hohes Risiko.',
      'NEWS2 ≥ 5 oder qSOFA ≥ 2 löst den BPR Sepsis aus.',
      'Wells ≥ 5 UND sPESI ≥ 1 – beides nötig für Heparin durch den NotSan.',
      'APGAR nie vor der Versorgung: Ein schlaffes, blaues Neugeborenes bekommt sofort Wärme, Stimulation und Beatmung.'
    ],
    fallen: [
      'Wells 6 Punkte, sPESI 0 → trotzdem Heparin geben – falsch, beide Bedingungen müssen erfüllt sein.',
      'Herzfrequenz verwechselt: im Wells > 100/min, im sPESI ≥ 110/min.',
      'NEXUS „negativ“, obwohl der Patient alkoholisiert ist oder eine schmerzhafte Fraktur hat – Intoxikation und ablenkende Verletzung machen NEXUS ungültig.',
      'Schlaganfall mit RR 190/100 „vorsichtshalber“ senken – unter 220/120 wird nicht gesenkt.',
      'Beim Kleinkind die Erwachsenen-GCS benutzen und Plappern als „verwirrt“ werten.'
    ],
    links: [['score', 'gcs'], ['score', 'befast'], ['score', 'apgar'], ['score', 'news2'], ['score', 'qsofa'], ['score', 'nexus'], ['score', 'wells'], ['score', 'spesi'], ['score', 'wellstvt'], ['med', 'urapidil'], ['med', 'heparin'], ['algo', 'neugeborene'], ['fall', 'stroke'], ['fall', 'lae'], ['fall', 'sepsis'], ['fall', 'wirbelsaeule']],
    quellen: ['Themenfeld-2-Kompendium, PDF-S. 12–17', 'Schemata & Scores (SAA/BPR 2025)', 'SAA/BPR 2025, PDF-S. 77']
  },
  {
    sub: 'tf2-ls', stand: '27.12.2026',
    kurz: 'Leitsymptome sind der Einstieg, wenn die Diagnose noch offen ist. Die BPR geben je Leitsymptom einen Pfad vor: **Dyspnoe, kritische Blutung, Schock, kurzzeitige Bewusstlosigkeit, nichttraumatischer Brustschmerz, Schmerzen, neurologisches Defizit**. Ziel: die lebensbedrohlichen Ursachen zuerst ausschließen.',
    abschnitte: [
      { t: 'BPR und SAA: So arbeitest du damit', p: [
        '**BPR** (Behandlungspfad) = der **Weg**: Was tue ich bei diesem Leitsymptom oder Krankheitsbild, in welcher Reihenfolge? **SAA** (Standard-Arbeitsanweisung) = das **Werkzeug**: Wie führe ich eine Maßnahme durch, wie dosiere ich ein Medikament?',
        '**Reihenfolge:** Basismaßnahmen und <c>ABCDE → BPR zum **Leitsymptom** → BPR zum **Krankheitsbild** → passende SAA → neu beurteilen.',
        '**Unterscheiden sich die Werte**, gilt der BPR für sein Krankheitsbild, die SAA bleibt die allgemeine Regel. Beispiel Sauerstoff: SAA 92–96 %, BPR Akutes Koronarsyndrom 94–96 % – und dort nur bei Hypoxie, Atemnot oder Herzschwäche, nicht routinemäßig über 90 %.',
        '**Kontraindikationen:** Was in einer SAA unter **„keine Anwendung, wenn …“** steht, ist für Notfallsanitäter **absolut**, solange kein (Tele-)Notarzt beteiligt ist. Viele Medikamenten-SAA haben dazu eine zweite Liste: „Anwendung nach sorgfältiger Nutzen-/Risiko-Abwägung“. Beispiel Acetylsalicylsäure: Überempfindlichkeit gegen den Wirkstoff = keine Anwendung; Asthmaanfall = abwägen.',
        '**Freigabe:** SAA und BPR gelten erst, wenn die **Ärztliche Leitung Rettungsdienst** sie bei euch freigegeben hat. Sie trägt die Anordnungsverantwortung, du die **Durchführungsverantwortung**.',
        '**Notarzt:** Bei kritischen Patienten in der Regel dazurufen. Du entscheidest nach Zustand, Risiko, Nutzen für den Patienten und Zeitvorteil bis zur Klinik. Auch wenn du ihn abbestellst, muss der Patient **ärztlich gesehen** werden.',
        'Fehlt eine Freigabe und besteht Lebensgefahr, kann **§ 2a NotSanG** greifen: gelernt und beherrscht, Arzt nicht rechtzeitig da, Maßnahme nötig und zumutbar.'
      ], q: 'SAA/BPR 2025, Vorwort S. 8–10, SAA Medikamente S. 40, SAA Acetylsalicylsäure S. 43; SAA Sauerstoff S. 68; BPR Akutes Koronarsyndrom; § 2a NotSanG' },
      { t: 'Wege im BPR: Brustschmerz und Schock', p: [
        '**Brustschmerz ohne Verletzung:** Basismaßnahmen mit **Blutdruck an beiden Armen**, **12-Kanal-EKG**. Dann der Reihe nach: akutes Koronarsyndrom? Pneumothorax? Lungenembolie? akutes Aortensyndrom? Bei „ja“ weiter mit diesem BPR, sonst Schmerztherapie und Transport.',
        '**Schock:** RRsys unter 90 mmHg, Rekapillarisierung verlängert, blass, kaltschweißig, unruhig, eingetrübt. Dann fragen: Trauma? kardiogen? Anaphylaxie? Sepsis? Dehydratation? Jede Antwort führt zum passenden BPR.',
        'Der BPR stellt keine Diagnose. Er sorgt dafür, dass die **gefährlichen Ursachen zuerst** geprüft werden.'
      ], q: 'BPR Nichttraumatischer Brustschmerz S. 102, BPR Schock S. 106 (SAA/BPR 2025)' },
      { t: 'Dyspnoe – vier Mechanismen', p: [
        '**Obstruktion** (Asthma, COPD): halber Bronchiendurchmesser = **16-facher** Widerstand (Hagen-Poiseuille); bei COPD „Air Trapping“ mit Überblähung.',
        '**Kardiales Lungenödem**: Linksherzversagen → Flüssigkeit in den Alveolen, Rasselgeräusche, Orthopnoe.',
        '**Spannungspneumothorax**: Ventilmechanismus → einseitig kein Atemgeräusch, gestaute Halsvenen, Schock → Entlastung.',
        '**Lungenembolie**: plötzliche Atemnot bei freier Lunge, Tachykardie, niedriges etCO₂.'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 18; BPR Dyspnoe (App: Leitsymptome)' },
      { t: 'Schockformen', tab: [['Form', 'Ursache', 'Hinweis'],
        ['hypovolämisch', 'Blutung, Flüssigkeitsverlust, Verbrennung', 'flache Halsvenen, Blässe'],
        ['kardiogen', 'Pumpversagen (Infarkt, Rhythmus)', 'Lungenödem, gestaute Halsvenen'],
        ['distributiv', 'Anaphylaxie, Sepsis, neurogen', 'warme Haut (früh), Gefäßweitstellung'],
        ['obstruktiv', 'Spannungspneu, Lungenembolie, Tamponade', 'gestaute Halsvenen bei Schock']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 18; BPR Schock (App: Leitsymptome)' },
      { t: 'Kritische Blutung', p: [
        'Stufen an der Extremität: **Druck → Druckverband → Tourniquet** (handbreit oberhalb der Wunde, nicht über Gelenken); Wundpacking an Rumpfübergängen.',
        'Becken: **Beckenschlinge** in Höhe der großen Rollhügel (Trochanter major), Becken nicht „federn“.',
        '**Tödliche Trias:** Unterkühlung (< 35 °C), Azidose, Gerinnungsstörung – darum früh Wärmeerhalt.',
        'Tranexamsäure nach SAA bei Blutung nach schwerem Trauma im Schock (Dosis: App → Medikamente).'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 18–19; BPR Kritische Blutung (App: Leitsymptome)' },
      { t: 'Brustschmerz: die „Big Five“', tab: [['Ursache', 'typische Hinweise'],
        ['Akutes Koronarsyndrom', 'drückend, Ausstrahlung Arm/Kiefer/Oberbauch, vegetativ; 12-Kanal-EKG in 10 min'],
        ['Aortendissektion', 'schlagartig, reißend, in den Rücken; RR-Seitendifferenz'],
        ['Lungenembolie', 'Atemnot, atemabhängiger Schmerz, Tachykardie, TVT-Zeichen'],
        ['Spannungspneumothorax', 'einseitig fehlendes Atemgeräusch, hypersonor, Schock'],
        ['Perikardtamponade / Boerhaave', 'gestaute Halsvenen + leise Herztöne / Schmerz nach Erbrechen']
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 21–22; BPR Nichttraumatischer Brustschmerz (App: Leitsymptome)' },
      { t: 'Bewusstlosigkeit und Neurologie', p: [
        '**Synkope**: kurzer Bewusstseinsverlust durch Minderdurchblutung des Gehirns (schon wenige Sekunden reichen) – reflektorisch oder **kardial** (gefährlich: Rhythmusstörung, Belastungssynkope). EKG!',
        '**Neurologisches Defizit**: BE-FAST, Blutzucker, Zeitfenster, Stroke Unit.',
        '**Krampfanfall**: Status epilepticus ab **5 Minuten** Dauer → Midazolam nach SAA (Wege und Dosis: App → Medikamente).'
      ], q: 'Themenfeld-2-Kompendium, PDF-S. 21–23; BPR Kurzzeitige Bewusstlosigkeit und Zentrales neurologisches Defizit (App)' },
      { t: 'Vor Nitro: drei Fragen', p: [
        'PDE-5-Hemmer in den letzten Tagen?',
        'Blutdruck zu niedrig? (SAA: keine Gabe bei RRsys < 100 mmHg)',
        'Inferiorer Infarkt mit Rechtsherzbeteiligung? (dann kein Nitro – das rechte Herz braucht die Vorlast). Bei jedem Hinterwandinfarkt zuerst **V2R–V4R** ableiten.'
      ], q: 'SAA Glyceroltrinitrat (App-Daten); Themenfeld-2-Kompendium, PDF-S. 22' }
    ],
    merke: [
      'Leitsymptom zuerst auf die lebensbedrohlichen Ursachen prüfen – dann die häufigen.',
      'Schock mit gestauten Halsvenen: kardiogen oder obstruktiv (Pneu, Embolie, Tamponade) – kein Volumen „auf Verdacht“.',
      'Bei Brustschmerz: 12-Kanal-EKG innerhalb von 10 Minuten.',
      'Synkope bei Belastung oder mit Herzrasen = kardial bis zum Beweis des Gegenteils.',
      'Krampfanfall länger als 5 Minuten = Status epilepticus.'
    ],
    fallen: [
      'Bei der LAE oder im kardiogenen Schock literweise Volumen geben – der rechte Ventrikel dekompensiert.',
      'Nitro beim Hinterwandinfarkt mit Rechtsherzbeteiligung oder bei RRsys < 100 mmHg.',
      'Reißenden Rückenschmerz als „Hexenschuss“ deuten statt an eine Aortendissektion zu denken.',
      'Beckenschlinge zu hoch (über dem Beckenkamm) anlegen – sie gehört auf Höhe der Trochanteren.'
    ],
    links: [['algo', 'dyspnoe'], ['algo', 'blutung'], ['algo', 'schock'], ['algo', 'tloc'], ['algo', 'brustschmerz'], ['algo', 'schmerzen'], ['algo', 'neuro'], ['med', 'nitro'], ['med', 'midazolam'], ['med', 'txa'], ['inv', 'tourniquet'], ['inv', 'becken'], ['inv', 'entlastung'], ['fall', 'asthma'], ['fall', 'lungenoedem'], ['fall', 'aorta'], ['fall', 'spannungspneu'], ['fall', 'krampf'], ['fall', 'tachy']],
    quellen: ['Themenfeld-2-Kompendium, PDF-S. 18–23', 'BPR Leitsymptome (SAA/BPR 2025; in der App unter Leitsymptome)', 'SAA Glyceroltrinitrat (App-Daten)']
  }
);
window.ET_LERN.fragen.push(
  // ---- tf2-abcde
  ['tf2-abcde', 'Warum steht im <c>ABCDE-Schema die kritische Blutung noch vor dem Atemweg?', ['Eine starke arterielle Blutung kann in 1–2 Minuten zum Tod führen', 'Weil Blutungen leichter zu erkennen sind', 'Weil der Atemweg erst nach dem Notarzt gesichert wird', 'Nur bei Kindern'], [0], 'Treat first what kills first: Verbluten geht schneller als Ersticken.', 'TF2'],
  ['tf2-abcde', 'Welche Ziel-SpO₂ gilt nach SAA Sauerstoff für Patienten ohne Hyperkapnierisiko?', ['92–96 %', '94–98 %', '88–92 %', '100 %'], [0], 'SAA Sauerstoff: 92–96 %; mit Hyperkapnierisiko 88–92 %. 94–98 % nennen die BPR nur für Sonderfälle (Schlaganfall, nach ROSC / Beatmung).', 'SAA Sauerstoff'],
  ['tf2-abcde', 'In welchen Situationen gibt man laut SAA 15 l/min Sauerstoff ohne Zielwert?', ['CO-Vergiftung', 'Schlaganfall mit SpO₂ 95 %', 'Tauchunfall', 'akutes Koronarsyndrom ohne Atemnot mit SpO₂ 95 %'], [0, 2], 'SAA: 15 l/min ohne Zielwert bei schwerer Atemnot, CO-Vergiftung, Tauchunfall und bei kritisch Kranken ohne SpO₂-Signal (z. B. Reanimation). Schlaganfall: Ziel 94–98 % (BPR). ACS: über 90 % keine routinemäßige Gabe (BPR).', 'SAA Sauerstoff'],
  ['tf2-abcde', 'Welche Zeichen gehören zu den Instabilitätskriterien?', ['Synkope', 'Herzfrequenz über 100/min', 'Myokardischämie', 'Fieber über 38 °C'], [0, 2], 'Die fünf Zeichen nach BPR (instabile Bradykardie / Tachykardie): Schock, Bewusstseinsstörung, Synkope, Myokardischämie, schwere Herzinsuffizienz. Eine schnelle Herzfrequenz allein macht einen Patienten nicht instabil.', 'SAA/BPR 2025, PDF-S. 137 und 139–140'],
  ['tf2-abcde', 'Ein Instabilitätszeichen liegt vor. Was folgt daraus?', ['Notarzt nachfordern', 'Zügig handeln und engmaschig re-evaluieren', 'Erst die vollständige Anamnese abwarten', 'Kein Transport bis zur Stabilisierung vor Ort'], [0, 1], 'Instabil = Notarzt, kurze Versorgungszeit, laufende Neubewertung.', 'TF2'],
  ['tf2-abcde', 'Was gehört unter D zwingend zur Erstuntersuchung?', ['Blutzuckermessung', 'Pupillenkontrolle', 'Bewusstsein (WASB/GCS)', 'Körpertemperatur'], [0, 1, 2], 'Dazu Motorik und Sensibilität. Die Temperatur gehört zu E. Hypoglykämie imitiert Schlaganfall und Intoxikation – BZ immer messen.', 'SAA/BPR 2025, PDF-S. 75'],
  ['tf2-abcde', 'Wie wird ein Patient mit kardialem Lungenödem gelagert?', ['Oberkörper hoch, Beine tief', 'Schocklage', 'flach auf dem Rücken', 'stabile Seitenlage'], [0], 'Herzbett: weniger venöser Rückstrom, leichteres Atmen.', 'TF2'],
  ['tf2-abcde', 'Welche Lagerung ist beim akuten arteriellen Verschluss eines Beines richtig?', ['Bein tief und weich lagern', 'Bein hochlagern', 'Bein kühlen', 'Bein warm einpacken und komprimieren'], [0], 'Tief lagern fördert die Restdurchblutung; nicht wärmen, kühlen oder komprimieren.', 'TF2'],
  ['tf2-abcde', 'Was gilt beim Polytrauma mit Schädel-Hirn-Trauma für den Blutdruck?', ['Keine permissive Hypotension – das Gehirn braucht seinen Perfusionsdruck', 'RRsys 70 mmHg reichen', 'Blutdruck immer medikamentös senken', 'Blutdruck spielt keine Rolle'], [0], 'Ohne SHT: permissive Hypotension bis zur Blutstillung; mit SHT normoton.', 'TF2'],
  ['tf2-abcde', 'Was bedeutet „10-for-10“?', ['10 Sekunden innehalten, um die nächsten 10 Minuten zu planen', '10 Minuten Versorgung, 10 Minuten Transport', '10 Kompressionen, 10 Beatmungen', '10 l Sauerstoff für 10 Minuten'], [0], 'Kurzes Team-Time-out: Lage, Arbeitsdiagnose, Aufgaben, Plan B.', 'TF2'],
  ['tf2-abcde', 'Der Patient verschlechtert sich während der Untersuchung. Was tust du?', ['Wieder bei <c>/A beginnen', 'Die Untersuchung zu Ende führen', 'Nur den Blutdruck nachmessen', 'Warten, bis der Notarzt eintrifft'], [0], '„Start at A again“ – bei Pulslosigkeit sofort Reanimation.', 'TF2'],
  ['tf2-abcde', 'Warum führt Gewebehypoxie zur Azidose?', ['Pyruvat wird anaerob zu Laktat abgebaut', 'Weil zu viel CO₂ abgeatmet wird', 'Weil die Niere zu viel Bicarbonat bildet', 'Weil Sauerstoff sauer ist'], [0], 'Ohne O₂ nur anaerobe Glykolyse: 2 ATP und Laktat.', 'TF2'],
  // ---- tf2-unters
  ['tf2-unters', 'In welcher Reihenfolge untersuchst du das Abdomen?', ['Inspektion – Auskultation – Palpation – Perkussion', 'Inspektion – Palpation – Perkussion – Auskultation', 'Palpation – Inspektion – Auskultation', 'Perkussion – Palpation – Auskultation'], [0], 'IAPPF: Tasten regt die Peristaltik an und verfälscht die Darmgeräusche.', 'TF2'],
  ['tf2-unters', 'Welcher Perkussionsbefund passt zum Spannungspneumothorax?', ['hypersonor (Schachtelton)', 'gedämpft', 'sonor', 'kein Unterschied zur Gegenseite'], [0], 'Luft klingt hypersonor; Blut/Erguss gedämpft.', 'TF2'],
  ['tf2-unters', 'Welche Darmgeräusche sprechen für einen mechanischen Ileus?', ['metallisch, hochgestellt', 'völlige Stille', 'normales Gluckern', 'Reibegeräusch'], [0], 'Stille eher bei Peritonitis / paralytischem Ileus.', 'TF2'],
  ['tf2-unters', 'Was ist der früheste Warnwert für Schock, Sepsis und Azidose?', ['erhöhte Atemfrequenz', 'erniedrigter Blutdruck', 'erniedrigte SpO₂', 'Fieber'], [0], 'Die Tachypnoe kommt vor dem Blutdruckabfall.', 'TF2'],
  ['tf2-unters', 'Ein normal atmender Patient hat plötzlich ein etCO₂ von 18 mmHg. Woran denkst du?', ['Schock mit verminderter Lungendurchblutung', 'Lungenembolie', 'harmlose Hyperventilation – Rückatmung anleiten', 'Messfehler, ignorieren'], [0, 1], 'etCO₂ hängt von Stoffwechsel, Perfusion und Belüftung ab – bei gleicher Atmung sinkt es durch Perfusionsabfall.', 'TF2'],
  ['tf2-unters', 'Was zeigt ein plötzlicher etCO₂-Anstieg unter Reanimation an?', ['wahrscheinlich ROSC', 'Tubusfehllage', 'zu tiefe Kompression', 'Hyperventilation'], [0], 'Mit wiederkehrendem Kreislauf wird CO₂ wieder zur Lunge transportiert.', 'TF2'],
  ['tf2-unters', 'Wann ist die Pulsoxymetrie unzuverlässig?', ['CO-Vergiftung', 'Zentralisation im Schock', 'starke Kälte', 'Fieber mit warmen Händen'], [0, 1, 2], 'CO-Hb täuscht hohe Werte vor; schlechte Durchblutung stört das Signal. Warme, gut durchblutete Finger messen gut.', 'TF2'],
  ['tf2-unters', 'Wie berechnet man den Schockindex und ab wann ist er auffällig?', ['Herzfrequenz geteilt durch RRsys, auffällig ab 1', 'RRsys geteilt durch HF, auffällig ab 2', 'Atemfrequenz mal HF', 'RRdia geteilt durch RRsys'], [0], 'Norm 0,5–0,7; ≥ 1 spricht für Volumenmangel.', 'TF2'],
  ['tf2-unters', 'Wie berechnest du den mittleren arteriellen Druck (MAD) näherungsweise?', ['RRdiast + ⅓ × (RRsys − RRdiast)', '(RRsys + RRdiast) ÷ 2', 'RRsys − RRdiast', 'RRsys ÷ Herzfrequenz'], [0], 'Die Diastole dauert länger als die Systole, darum liegt der MAD näher am diastolischen Wert: 120/80 → ca. 93 mmHg. RRsys − RRdiast ist die Blutdruckamplitude, RRsys ÷ HF nichts Gebräuchliches.', 'Kompendium Vitalparameter & Richtwerte, S. 3'],
  ['tf2-unters', 'Welchen mittleren arteriellen Druck (MAD) soll die Volumengabe nach BPR Sepsis erreichen?', ['≥ 65 mmHg', '≥ 90 mmHg', '≥ 50 mmHg', '≥ 110 mmHg'], [0], 'BPR Sepsis: VEL mit Zielwert MAD ≥ 65 mmHg; reicht das nicht, erwägt der Notarzt Vasopressoren. Unter 65 mmHg bricht die Autoregulation von Gehirn, Niere und Herz zusammen.', 'SAA/BPR 2025, BPR Sepsis (Erläuterungen)'],
  ['tf2-unters', 'Ein 4-jähriges Kind hat einen systolischen Blutdruck von 75 mmHg. Wie bewertest du den Wert?', ['Hypotonie – Grenze 70 + 2 × Alter = 78 mmHg', 'normal – Kinder haben immer niedrige Werte', 'normal – die Grenze liegt bei 60 mmHg für alle Kinder', 'leicht erhöht'], [0], 'Normal wäre etwa 90 + 2 × Alter = 98 mmHg, Hypotonie unter 70 + 2 × Alter = 78 mmHg (1–10 Jahre). Beim Kind ist der RR-Abfall ein Spätzeichen des Schocks.', 'Kompendium Vitalparameter & Richtwerte, S. 1; Lernseite PBD'],
  ['tf2-unters', 'Was kann die Rekapillarisierungszeit verlängern, ohne dass ein Schock vorliegt?', ['Kälte', 'pAVK', 'gefäßverengende Medikamente', 'Fieber mit warmer, geröteter Haut'], [0, 1, 2], 'Auch im hohen Alter ist sie oft länger. Fieber weitet die Hautgefäße. Die Rekap ist ein grobes Zeichen – Umgebung und Gefäße beachten.', 'TF2'],
  ['tf2-unters', 'Warum ist ein Blutdruckabfall beim Kind ein Alarmzeichen?', ['Kinder kompensieren lange über Tachykardie – der Abfall kommt spät', 'Kinder haben immer niedrigen Blutdruck', 'Der Blutdruck ist bei Kindern nicht messbar', 'Weil Kinder keine Schockzeichen haben'], [0], 'Ein RR-Abfall zeigt die Dekompensation kurz vor dem Kollaps.', 'TF2'],
  ['tf2-unters', 'Der Monitor zeigt Asystolie, der Patient spricht mit dir. Was liegt vor?', ['Elektrodenproblem / Artefakt', 'Asystolie – sofort reanimieren', 'PEA', 'Kammerflimmern'], [0], '„Trust the patient, not the monitor.“', 'TF2'],
  ['tf2-unters', 'Was prüfst du vor und nach jeder Schienung?', ['Durchblutung, Motorik, Sensibilität (DMS)', 'nur den Puls am Hals', 'den Blutzucker', 'die Pupillen'], [0], 'DMS-Verlust nach Schienung droht durch Druck oder Dislokation.', 'TF2'],
  // ---- tf2-anam
  ['tf2-anam', 'Wofür steht das M im SAMPLER-Schema und was ist dabei besonders wichtig?', ['Medikamente – vor allem Gerinnungshemmer', 'Mahlzeit – nüchtern?', 'Mobilität – kann der Patient gehen?', 'Mutterpass'], [0], 'Antikoagulanzien sind bei Trauma und Kopfschmerz lebenswichtig.', 'TF2'],
  ['tf2-anam', 'Warum fragst du nach PDE-5-Hemmern (z. B. Sildenafil)?', ['Zusammen mit Nitraten droht ein schwerer Blutdruckabfall', 'Sie verstärken die Wirkung von ASS', 'Sie verursachen Hypoglykämien', 'Sie sind Gerinnungshemmer'], [0], 'Vor Nitro immer nach PDE-5-Hemmern fragen.', 'TF2'],
  ['tf2-anam', 'Warum ist das L (letzte Mahlzeit) bei kritisch Kranken wichtig?', ['Aspirationsgefahr bei Bewusstlosigkeit oder Narkose', 'Für die Berechnung der Dosis', 'Wegen der Laborwerte', 'Für das Transportziel'], [0], 'Nicht nüchtern = höheres Risiko der Aspiration.', 'TF2'],
  ['tf2-anam', 'Welche Angaben im OPQRST sprechen eher für eine Aortendissektion als für ein ACS?', ['schlagartiger, reißender Schmerz', 'drückender Schmerz wie ein Ring um die Brust', 'Schmerz, der zwischen den Schulterblättern beginnt und wandert', 'Ausstrahlung in Unterkiefer und linken Arm'], [0, 2], 'Dissektion: schlagartig, reißend, oft im Rücken, oft wandernd. ACS: eher drückend, zunehmend, Ausstrahlung in Arm, Kiefer oder Oberbauch.', 'SAA/BPR 2025, PDF-S. 103; Themenfeld-2-Kompendium'],
  ['tf2-anam', 'Ein Brustschmerz verstärkt sich deutlich beim Atmen. Wofür spricht das eher?', ['Pleura, Perikard oder Pneumothorax', 'typisches ACS', 'Aortendissektion', 'Hypoglykämie'], [0], 'Atemabhängigkeit spricht gegen einen myokardialen Schmerz.', 'TF2'],
  ['tf2-anam', 'Wie unterscheidet sich viszeraler von somatischem Schmerz?', ['Viszeral: dumpf, schlecht lokalisierbar, oft mit Übelkeit/Schweiß', 'Somatisch: hell, stechend, gut lokalisierbar', 'Viszeral: immer stechend und punktgenau', 'Somatisch: läuft über C-Fasern'], [0, 1], 'Somatisch über schnelle Aδ-Fasern, viszeral über langsame C-Fasern.', 'TF2'],
  ['tf2-anam', 'Wofür stehen die beiden N im SINNHAFT-Schema nach SAA?', ['Notfallereignis und Notfallpriorität', 'Name und Nebendiagnosen', 'Notarzt und Nachforderung', 'Normalwerte und Nachblutung'], [0], 'Notfallereignis (was, wie, wann) und Notfallpriorität (<c>ABCDE mit Befunden).', 'SAA/BPR 2025, PDF-S. 83'],
  ['tf2-anam', 'Was passiert beim F („Fazit“) der SINNHAFT-Übergabe?', ['Das aufnehmende Team wiederholt das Wichtigste, Fehler werden sofort korrigiert', 'Der RD verabschiedet sich', 'Die Transportzeit wird genannt', 'Das Formular wird unterschrieben'], [0], 'Closed Loop: Wiederholung durch den Empfänger.', 'SAA/BPR 2025, PDF-S. 83'],
  ['tf2-anam', 'Welche Zeit meldest du beim Schlaganfall?', ['Wann der Patient zuletzt gesund gesehen wurde', 'Wann er gefunden wurde', 'Wann der Notruf kam', 'Wann ihr eingetroffen seid'], [0], 'Für Lyse und Thrombektomie zählt „last seen well“.', 'TF2'],
  ['tf2-anam', 'Was gehört in eine Voranmeldung?', ['Alter/Geschlecht und Verdachtsdiagnose', 'Vitalstatus / <c>ABCDE', 'voraussichtliche Ankunftszeit', 'vollständige Liste der Dauermedikamente'], [0, 1, 2], 'Knapp, damit die Klinik Ressourcen bereitstellen kann. Von den Medikamenten nur, was sofort wichtig ist, vor allem Gerinnungshemmer.', 'SAA/BPR 2025, PDF-S. 82'],
  ['tf2-anam', 'Wann wird ein Schockraum vorangemeldet?', ['nach Trauma mit GCS 11', 'nach Trauma mit geschlossener Unterarmfraktur, sonst unauffällig', 'bei einer Stichverletzung am Rumpf', 'nach Trauma mit Schockindex 0,6, sonst unauffällig'], [0, 2], 'Kriterien nach BPR (S3-Leitlinie) u. a.: GCS ≤ 12, RRsys < 90 mmHg, Herzfrequenz > 120/min, Schockindex > 0,9, SpO₂ < 90 %, Atemfrequenz < 10 oder > 29/min, < 35,0 °C, penetrierende Verletzung an Rumpf oder Hals, instabiler Thorax oder instabiles Becken.', 'SAA/BPR 2025, PDF-S. 154'],
  ['tf2-anam', 'Welche Frageform ist bei der Schmerzanamnese am besten?', ['offene W-Fragen', 'Suggestivfragen', 'nur Ja/Nein-Fragen', 'gar nicht fragen, nur messen'], [0], '„Wohin strahlt der Schmerz?“ statt „Er strahlt nicht in den Rücken, oder?“', 'TF2'],
  // ---- tf2-scores
  ['tf2-scores', 'Wie teilt die SAA/BPR das Schädel-Hirn-Trauma nach GCS ein?', ['15–13 leicht, 12–9 mittelschwer, 8–3 schwer', '15–12 leicht, 11–8 mittel, 7–3 schwer', '15–14 leicht, 13–10 mittel, 9–3 schwer', 'nur leicht und schwer'], [0], 'Lehrbücher teils abweichend – es gilt die SAA.', 'SAA/BPR 2025, PDF-S. 77'],
  ['tf2-scores', 'Wie viele Punkte gibt es in der GCS für die beste motorische Antwort maximal?', ['6', '5', '4', '15'], [0], 'Augen 4, Verbal 5, Motorik 6.', 'TF2'],
  ['tf2-scores', 'Ein 2-jähriges Kind plappert zufrieden. Wie viele Punkte gibt es in der Kinder-GCS für die verbale Reaktion?', ['5', '1', '3', '2'], [0], 'Altersgerechtes Plappern = 5 Punkte; tröstbares Schreien = 4.', 'TF2'],
  ['tf2-scores', 'Welche Teile von BE-FAST zeigen besonders Störungen im hinteren Stromgebiet (Kleinhirn/Hirnstamm)?', ['Balance', 'Eyes', 'Face', 'Arms'], [0, 1], 'Schwindel, Ataxie, Doppelbilder – leicht als „Neuritis“ verkannt.', 'TF2'],
  ['tf2-scores', 'Ab welchem Blutdruck wird beim Schlaganfall präklinisch gesenkt?', ['> 220/120 mmHg', '> 180/100 mmHg', '> 160/90 mmHg', 'gar nicht'], [0], 'Urapidil nach SAA, nur moderat. Darunter braucht die Penumbra den Druck.', 'SAA Urapidil'],
  ['tf2-scores', 'Welche Urapidil-Dosierung nennt die SAA?', ['5 mg langsam i.v., Repetition möglich, maximal 25 mg', '10–25 mg, maximal 50 mg', '25 mg als Bolus', '1 mg/kg'], [0], 'Das Kompendium nennt an einer Stelle 10–25 mg/max. 50 mg – das entspricht nicht der SAA.', 'SAA Urapidil'],
  ['tf2-scores', 'Wie wird ein APGAR von 5 Punkten eingeordnet?', ['mäßige Depression', 'normal', 'schwere Depression', 'nicht auswertbar'], [0], '7–10 normal, 4–6 mäßig, 0–3 schwer.', 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'Welche Kriterien gehören zum qSOFA?', ['Atemfrequenz ≥ 22/min', 'RRsys ≤ 100 mmHg', 'GCS < 15', 'Herzfrequenz > 90/min'], [0, 1, 2], 'Die Herzfrequenz zählt im NEWS2, nicht im qSOFA. Auch Fieber gehört nicht dazu – Sepsis kann ohne Fieber verlaufen.', 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'Was löst den BPR Sepsis aus?', ['NEWS2 ≥ 5', 'qSOFA ≥ 2', 'jede Temperatur über 37,5 °C', 'NEWS2 ≥ 1'], [0, 1], 'NEWS2 ≥ 5 und/oder qSOFA ≥ 2.', 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'Wie viele Punkte gibt der NEWS2 für zusätzlichen Sauerstoff?', ['2', '1', '3', '0'], [0], 'Sauerstoffbedarf ist selbst ein Warnzeichen.', 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'Wann ist nach NEXUS ein Verzicht auf die HWS-Immobilisation möglich?', ['Wenn alle fünf Kriterien mit Nein beantwortet sind', 'Wenn der Patient keine Schmerzen angibt', 'Wenn der GCS mindestens 13 ist', 'Wenn der Patient gehen kann'], [0], 'Kein Druckschmerz, keine Neurologie, GCS 15, keine Intoxikation, keine ablenkende Verletzung.', 'TF2'],
  ['tf2-scores', 'Ein betrunkener Patient mit Unterarmfraktur gibt keine Nackenschmerzen an. Was gilt nach NEXUS?', ['Immobilisation nötig – Intoxikation und ablenkende Verletzung', 'Kein Stiffneck nötig, da schmerzfrei', 'Nur Halskrause ohne Vakuummatratze', 'NEXUS gilt nur bei Kindern'], [0], 'Beides macht die Untersuchung der HWS unzuverlässig.', 'TF2'],
  ['tf2-scores', 'Wann darf der NotSan nach SAA Heparin bei Verdacht auf Lungenembolie geben?', ['Wells ≥ 5 UND sPESI ≥ 1', 'Wells ≥ 5 allein', 'sPESI ≥ 1 allein', 'bei jeder Atemnot'], [0], 'Beide Bedingungen; vorher Dissektion, Blutung und laufende Antikoagulation ausschließen.', 'SAA Heparin'],
  ['tf2-scores', 'Welche Herzfrequenz zählt im sPESI?', ['≥ 110/min', '> 100/min', '> 120/min', '< 60/min'], [0], 'Wells: > 100/min (1,5 Punkte), sPESI: ≥ 110/min (1 Punkt).', 'TF2'],
  // ---- tf2-ls
  ['tf2-ls', 'In einer SAA steht „keine Anwendung, wenn …“. Wie verbindlich ist das, solange kein Notarzt oder Telenotarzt beteiligt ist?', ['absolut: Das Medikament wird nicht gegeben', 'eine Empfehlung, die der Notfallsanitäter abwägen darf', 'nur bei Kindern verbindlich', 'nur bei Betäubungsmitteln verbindlich'], [0], 'Abwägen darf hier nur ein Arzt. Für andere Punkte gibt es in der SAA eine eigene Liste „nach sorgfältiger Nutzen-/Risiko-Abwägung“.', 'SAA/BPR 2025 S. 8 und 40'],
  ['tf2-ls', 'Um wie viel steigt der Atemwegswiderstand, wenn sich der Bronchusdurchmesser halbiert?', ['16-fach', '2-fach', '4-fach', '8-fach'], [0], 'Hagen-Poiseuille: Widerstand ~ 1/r⁴.', 'TF2'],
  ['tf2-ls', 'Schock mit gestauten Halsvenen – welche Formen kommen in Frage?', ['kardiogen', 'obstruktiv (Spannungspneu, LAE, Tamponade)', 'hypovolämisch', 'anaphylaktisch in der Frühphase'], [0, 1], 'Beim Volumenmangel sind die Halsvenen flach.', 'TF2'],
  ['tf2-ls', 'Wie lautet die Stufenfolge bei einer starken Extremitätenblutung?', ['Druck – Druckverband – Tourniquet', 'Tourniquet – Druckverband – Druck', 'Hochlagern – Kühlen – Druck', 'Abwarten – Druckverband'], [0], 'Bei lebensbedrohlicher Blutung sofort Tourniquet.', 'TF2'],
  ['tf2-ls', 'Wo wird die Beckenschlinge angelegt?', ['in Höhe der großen Rollhügel (Trochanter major)', 'über dem Beckenkamm', 'um die Taille', 'um die Oberschenkelmitte'], [0], 'Zu hoch angelegt wirkt sie nicht.', 'SAA Beckenschlinge'],
  ['tf2-ls', 'Was gehört zur „tödlichen Trias“ beim Trauma?', ['Unterkühlung', 'Azidose', 'Gerinnungsstörung', 'Hypotonie'], [0, 1, 2], 'Die drei verstärken sich gegenseitig. Hypotonie ist oft dabei, gehört aber nicht zur Trias. Darum früh Wärmeerhalt und Blutstillung.', 'TF2'],
  ['tf2-ls', 'Welche Erkrankungen gehören zu den lebensbedrohlichen Ursachen des Brustschmerzes?', ['akutes Koronarsyndrom', 'Perikardtamponade', 'Ösophagusruptur (Boerhaave-Syndrom)', 'Gürtelrose (Herpes zoster)'], [0, 1, 2], 'Dazu Aortendissektion, Lungenembolie und Spannungspneumothorax. Eine Gürtelrose schmerzt stark, ist aber nicht akut lebensbedrohlich.', 'TF2'],
  ['tf2-ls', 'Innerhalb welcher Zeit soll bei Brustschmerz ein 12-Kanal-EKG vorliegen?', ['10 Minuten', '30 Minuten', '60 Minuten', 'erst in der Klinik'], [0], 'STEMI früh erkennen und Katheterlabor voranmelden.', 'TF2'],
  ['tf2-ls', 'Wann ist Nitro nach SAA nicht erlaubt?', ['RRsys < 100 mmHg', 'Einnahme von PDE-5-Hemmern', 'inferiorer Infarkt mit rechtsventrikulärer Beteiligung', 'RRsys 130 mmHg bei kardialem Lungenödem'], [0, 1, 2], 'Das kardiale Lungenödem ist eine Indikation. Schwangerschaft und RRsys bis 120 mmHg: sorgfältig abwägen. Weitere Kontraindikationen: Schock, schwere Klappenstenose, HOCM, Verdacht auf erhöhten Hirndruck, Alter unter 12 Jahren.', 'SAA Glyceroltrinitrat'],
  ['tf2-ls', 'Welche Synkope ist besonders gefährlich?', ['Synkope unter Belastung', 'Synkope mit vorherigem Herzrasen', 'Synkope beim langen Stehen in warmer Umgebung', 'Synkope beim Blutabnehmen'], [0, 1], 'Kardiale Synkopen (Rhythmus, Klappen) haben eine schlechte Prognose.', 'TF2'],
  ['tf2-ls', 'Ab wann spricht man vom Status epilepticus?', ['Anfall länger als 5 Minuten', 'Anfall länger als 30 Sekunden', 'Anfall länger als 30 Minuten', 'nur bei zwei Anfällen am Tag'], [0], 'Ab 5 Minuten medikamentös durchbrechen (SAA Midazolam).', 'TF2'],
  ['tf2-ls', 'Warum ist viel Volumen bei der fulminanten Lungenembolie gefährlich?', ['Der rechte Ventrikel wird überdehnt und drückt das Septum nach links', 'Volumen löst Thromben auf', 'Volumen senkt den Blutdruck', 'Es gibt keine Gefahr'], [0], 'Nur vorsichtige, kleine Boli.', 'TF2']
);
window.ET_LERN.karten.push(
  // ---- tf2-abcde
  ['tf2-abcde', '<c>ABCDE: Was steckt hinter jedem Buchstaben?', ['<c> kritische Blutung', 'A Atemweg', 'B Belüftung/Atmung', 'C Kreislauf', 'D Neurologie (inkl. Blutzucker)', 'E Exposure/Umgebung, Wärme'], 'TF2'],
  ['tf2-abcde', 'Die 5 Instabilitätszeichen?', ['Schock', 'Bewusstseinsstörung', 'Synkope', 'Myokardischämie', 'schwere Herzinsuffizienz', '→ Notarzt'], 'SAA/BPR 2025, PDF-S. 137 und 139–140'],
  ['tf2-abcde', 'Sauerstoff-Zielwerte nach SAA?', ['ohne Hyperkapnierisiko 92–96 %', 'mit Hyperkapnierisiko 88–92 %', '15 l/min ohne Ziel: Reanimation/kritisch krank, schwere Atemnot, CO, Tauchunfall', 'Sonderfälle laut BPR (Schlaganfall, nach ROSC / Beatmung): 94–98 %'], 'SAA Sauerstoff; BPR Schlaganfall / Post-ROSC'],
  ['tf2-abcde', 'Was zählt als Hyperkapnierisiko (SAA)?', ['COPD', 'Mukoviszidose', 'Thoraxdeformität', 'neuromuskuläre Erkrankungen', 'Adipositas mit BMI > 40'], 'SAA Sauerstoff'],
  ['tf2-abcde', 'Lagerung nach Leitbefund?', ['Atemnot/Lungenödem: Oberkörper hoch, Beine tief', 'Bewusstlos mit Atmung: stabile Seitenlage', 'Volumenmangel ohne Trauma: Schocklage', 'arterieller Verschluss: tief und weich'], 'TF2'],
  ['tf2-abcde', 'Instabil nach BPR: Grenzwerte für Atemfrequenz, SpO₂, Blutdruck und Herzfrequenz (Erwachsene)?', ['Atemfrequenz unter 8 oder über 30/min', 'SpO₂ unter 90 %', 'RRsys unter 80 oder über 200 mmHg', 'Herzfrequenz unter 40 oder über 130/min'], '<c>ABCDE – Instabilitäten, SAA/BPR 2025 S. 76'],
  ['tf2-abcde', 'Permissive Hypotension – wann ja, wann nein?', ['Ja: Polytrauma mit Blutung ohne SHT (RRsys ca. 80–90 mmHg bis zur Blutstillung)', 'Nein: mit SHT – Gehirn braucht Perfusionsdruck'], 'TF2'],
  ['tf2-abcde', 'Was tun, wenn sich der Patient verschlechtert?', ['Untersuchung abbrechen', 'wieder bei <c>/A beginnen', 'bei Pulslosigkeit Reanimation'], 'TF2'],
  ['tf2-abcde', 'Was ist „10-for-10“?', ['10 Sekunden Team-Time-out', 'für die nächsten 10 Minuten: Lage, Arbeitsdiagnose, Aufgaben, Plan B'], 'TF2'],
  // ---- tf2-unters
  ['tf2-unters', 'IPPAF – wofür stehen die Buchstaben?', ['Inspektion', 'Palpation', 'Perkussion', 'Auskultation', 'Funktion (DMS)', 'Abdomen: IAPPF – erst hören'], 'TF2'],
  ['tf2-unters', 'Perkussionsbefunde am Thorax?', ['sonor: normal', 'hypersonor: Pneumothorax, Emphysem', 'gedämpft: Blut, Erguss, Infiltrat'], 'TF2'],
  ['tf2-unters', 'Normwerte Erwachsene?', ['AF 12–20/min', 'HF 60–100/min', 'RR um 120/80 mmHg', 'etCO₂ 35–45 mmHg', 'Temperatur 36,0–37,5 °C', 'Schockindex 0,5–0,7'], 'TF2'],
  ['tf2-unters', 'Was bestimmt den etCO₂-Wert?', ['Stoffwechsel (CO₂-Produktion)', 'Lungendurchblutung (Herzzeitvolumen)', 'Belüftung', '→ Abfall bei gleicher Atmung = Perfusion gesunken'], 'TF2'],
  ['tf2-unters', 'Wann misst die Pulsoxymetrie falsch?', ['CO-Vergiftung (falsch hoch)', 'Zentralisation, Kälte', 'Bewegung', 'Methämoglobinämie'], 'TF2'],
  ['tf2-unters', 'Richtwerte in ml/kg: Blutvolumen (Erwachsene, Neugeborene) und Atemzugvolumen (bezogen auf welches Gewicht)?', ['Blutvolumen Erwachsene ca. 70 ml/kg (Quellen 65–80; ≈ 5 l)', 'Blutvolumen Neugeborene ca. 85 ml/kg (Quellen 80–90; 3 kg ≈ 250 ml)', 'Atemzugvolumen 6–8 ml/kg Idealkörpergewicht (nach Größe, nicht Ist-Gewicht; Erwachsene ca. 500 ml)'], 'Kompendium Vitalparameter & Richtwerte, S. 1–2'],
  ['tf2-unters', 'Hypertonie-Grade 1 bis 3 nach ESC/ESH-Leitlinie (Praxis-Ruhemessung): Grenzwerte in mmHg?', ['Grad 1: 140–159 / 90–99 mmHg', 'Grad 2: 160–179 / 100–109 mmHg', 'Grad 3: ≥ 180 / ≥ 110 mmHg', 'liegen RRsys und RRdiast in verschiedenen Graden, zählt der höhere', 'präklinisch entscheidet der Organschaden: hypertensiver Notfall = RRsys > 220 mmHg mit Symptomen (BPR)'], 'Kompendium Vitalparameter & Richtwerte, S. 3 (Einteilung nach ESC/ESH); BPR hypertensiver Notfall'],
  ['tf2-unters', 'Schockindex – Berechnung und Bedeutung?', ['HF ÷ RRsys', 'Norm 0,5–0,7', '≥ 1: Volumenmangel trotz scheinbar normalem RR', 'unzuverlässig bei Betablocker, Schwangerschaft'], 'TF2'],
  ['tf2-unters', 'Besonderheiten Kinder und Ältere im Schock?', ['Kinder: lange Tachykardie, RR-Abfall = Spätzeichen', 'Ältere: 110 mmHg kann schon zu wenig sein', 'Betablocker verhindern die Schocktachykardie'], 'TF2'],
  ['tf2-unters', 'Darmgeräusche – was bedeuten sie?', ['normales Gluckern', 'metallisch: mechanischer Ileus', 'Stille: Peritonitis / paralytischer Ileus'], 'TF2'],
  // ---- tf2-anam
  ['tf2-anam', 'SAMPLER(S)?', ['Symptome', 'Allergien', 'Medikamente', 'Patientengeschichte', 'Letzte Mahlzeit/Ausscheidung', 'Ereignis', 'Risikofaktoren', '(Schwangerschaft)'], 'SAA/BPR 2025, PDF-S. 78'],
  ['tf2-anam', 'OPQRST – wofür stehen die Buchstaben?', ['Onset – Beginn', 'Provokation/Linderung', 'Qualität', 'Radiation – Ausstrahlung', 'Severity – Stärke (NRS)', 'Time – Verlauf'], 'SAA/BPR 2025, PDF-S. 79'],
  ['tf2-anam', 'SINNHAFT nach SAA?', ['Start', 'Identifikation', 'Notfallereignis', 'Notfallpriorität', 'Handlung', 'Anamnese', 'Fazit', 'Teamfragen'], 'SAA/BPR 2025, PDF-S. 83'],
  ['tf2-anam', 'ACS oder Aortendissektion – Hinweise aus dem OPQRST?', ['ACS: drückend, zunehmend, Arm/Kiefer/Oberbauch', 'Dissektion: schlagartig, reißend, Rücken/Schulterblätter'], 'TF2'],
  ['tf2-anam', 'Somatischer vs. viszeraler Schmerz?', ['somatisch: Aδ-Fasern, hell, stechend, gut lokalisierbar', 'viszeral: C-Fasern, dumpf, diffus, vegetativ', 'Head-Zonen: Herz → linker Arm, Hals, Oberbauch'], 'TF2'],
  ['tf2-anam', 'Was gehört in die Voranmeldung?', ['Alter/Geschlecht', 'Verdachtsdiagnose', '<c>ABCDE-Status, Maßnahmen', 'Ankunftszeit', 'Schlaganfall: „zuletzt gesund gesehen“'], 'TF2'],
  ['tf2-anam', 'Medikamente, nach denen du immer fragst?', ['Gerinnungshemmer (DOAK, Marcumar)', 'PDE-5-Hemmer (vor Nitro)', 'Antidiabetika', 'Betablocker'], 'TF2'],
  // ---- tf2-scores
  ['tf2-scores', 'GCS – Aufbau und SHT-Einteilung (SAA)?', ['Augen 1–4, Verbal 1–5, Motorik 1–6', '15–13 leicht', '12–9 mittelschwer', '8–3 schwer'], 'SAA/BPR 2025, PDF-S. 77'],
  ['tf2-scores', 'WASB?', ['W wach', 'A reagiert auf Ansprache', 'S reagiert auf Schmerz', 'B bewusstlos', 'S/B ≈ GCS ≤ 8'], 'TF2'],
  ['tf2-scores', 'BE-FAST?', ['Balance', 'Eyes', 'Face', 'Arms', 'Speech', 'Time – zuletzt gesund gesehen', 'ein auffälliges Zeichen reicht'], 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'Blutdruck beim Schlaganfall?', ['nur senken ab > 220/120 mmHg', 'Urapidil 5 mg langsam i.v., max. 25 mg (SAA)', 'nur moderat senken – Penumbra braucht Druck'], 'SAA Urapidil'],
  ['tf2-scores', 'APGAR – Auswertung?', ['7–10 normal', '4–6 mäßige Depression', '0–3 schwere Depression', 'nach 1, 5, 10 min – Versorgung nie verzögern'], 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'qSOFA?', ['AF ≥ 22/min', 'RRsys ≤ 100 mmHg', 'GCS < 15', '≥ 2 = hohes Risiko'], 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'NEWS2 – Auswertung?', ['≤ 4 leicht', '5–6 moderat', '≥ 7 hoch', '3 Punkte in einer Kategorie = mind. moderat', 'Trigger Sepsis: NEWS2 ≥ 5 und/oder qSOFA ≥ 2'], 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'NEXUS – die 5 Kriterien?', ['kein Mittellinien-Druckschmerz', 'keine Neurologie', 'wach und orientiert (GCS 15)', 'keine Intoxikation', 'keine ablenkende Verletzung', 'alle Nein → Verzicht möglich'], 'Schemata & Scores (SAA/BPR 2025)'],
  ['tf2-scores', 'Heparin bei LAE-Verdacht durch NotSan?', ['Wells ≥ 5 UND sPESI ≥ 1', '5.000 I.E. i.v. (SAA Heparin)', 'vorher Dissektion, Blutung, laufende Antikoagulation ausschließen'], 'SAA Heparin'],
  // ---- tf2-ls
  ['tf2-ls', 'BPR und SAA – was ist der Unterschied?', ['BPR: der Weg bei Leitsymptom oder Krankheitsbild', 'SAA: wie eine Maßnahme oder ein Medikament angewendet wird', 'bei Unterschieden gilt der BPR für sein Krankheitsbild'], 'SAA/BPR 2025 S. 8–10'],
  ['tf2-ls', 'Die vier Schockformen?', ['hypovolämisch', 'kardiogen', 'distributiv (Anaphylaxie, Sepsis, neurogen)', 'obstruktiv (Spannungspneu, LAE, Tamponade)'], 'TF2'],
  ['tf2-ls', 'Big Five beim Brustschmerz?', ['akutes Koronarsyndrom', 'Aortendissektion', 'Lungenembolie', 'Spannungspneumothorax', 'Perikardtamponade / Boerhaave'], 'TF2'],
  ['tf2-ls', 'Blutstillung an der Extremität – Stufen?', ['Druck', 'Druckverband', 'Tourniquet (handbreit oberhalb, nicht über Gelenk)', 'Rumpfübergang: Wundpacking'], 'TF2'],
  ['tf2-ls', 'Tödliche Trias?', ['Unterkühlung (< 35 °C)', 'Azidose', 'Gerinnungsstörung'], 'TF2'],
  ['tf2-ls', 'Drei Fragen vor Nitro?', ['PDE-5-Hemmer?', 'RRsys < 100 mmHg?', 'inferiorer Infarkt mit Rechtsherzbeteiligung? (V2R–V4R)'], 'SAA Glyceroltrinitrat'],
  ['tf2-ls', 'Dyspnoe – vier Mechanismen?', ['Obstruktion (Asthma/COPD)', 'Lungenödem', 'Spannungspneumothorax', 'Lungenembolie'], 'TF2'],
  ['tf2-ls', 'Gefährliche Synkope – Warnzeichen?', ['unter Belastung', 'mit Herzrasen/Palpitationen', 'im Liegen', 'bekannte Herzerkrankung'], 'TF2'],
  ['tf2-ls', 'Leitsymptom-Pfade der BPR?', ['Dyspnoe', 'kritische Blutung', 'Schock', 'kurzzeitige Bewusstlosigkeit', 'nichttraumatischer Brustschmerz', 'Schmerzen', 'zentrales neurologisches Defizit'], 'SAA/BPR 2025']
);
