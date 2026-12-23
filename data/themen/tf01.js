/* Themenfeld 1: Medizinische Grundlagen, Anatomie & Physiologie – ausgearbeitet am 22.11.2026 (Lernseiten, Quizfragen, Karteikarten)
 * Aufbau siehe .claude/skills/themenfeld/SKILL.md. Bei Abweichungen gilt die SAA/BPR 2025.
 * Hauptquelle: Sources/Themenfelder/Themenfeld_1_.pdf (Kompendium Blöcke 1–6, PDF-S. 4–28; Text per OCR in Sources/_Text/Themenfeld_1.txt).
 * Dosierungen bewusst NICHT aus dem Kompendium übernommen (teils abweichend von der SAA, z. B. Prednisolon) – dafür Links zu den SAA-Medikamenten der App. */
window.ET_LERN.quellen.TF1 = 'Themenfeld-1-Kompendium (Sources/Themenfelder)';
window.ET_LERN.themen.push(
  {
    sub: 'tf1-term', stand: '23.12.2026',
    kurz: 'Fachsprache sorgt für **eindeutige Kommunikation** im Team und in der Dokumentation. Alle Lagebezeichnungen beziehen sich auf die **anatomische Normalposition** – und auf die Seite des Patienten, nicht des Retters.',
    abschnitte: [
      { t: 'Ebenen und Richtungen', tab: [['Begriff', 'Bedeutung'],
        ['Sagittalebene (Median)', 'von vorn nach hinten, teilt in rechte und linke Hälfte'], ['Frontalebene', 'parallel zur Stirn, teilt in vorn und hinten'], ['Transversalebene', 'horizontal, teilt in oben und unten'],
        ['medial / lateral', 'zur Mitte hin / von der Mitte weg'], ['ventral (anterior) / dorsal (posterior)', 'bauchwärts / rückenwärts'], ['kranial / kaudal', 'kopfwärts / steißwärts'],
        ['proximal / distal', 'rumpfnah / rumpffern'], ['radial / ulnar', 'daumen- / kleinfingerseitig'], ['ipsi- / kontralateral', 'gleiche / gegenüberliegende Seite']], q: 'Themenfeld-1-Kompendium, PDF-S. 4' },
      { t: 'Krankheitslehre (Nosologie)', p: [
        '**Ätiologie** = Ursache (äußere Noxen wie Trauma, Hitze, Gift, Erreger; innere wie Genetik, Autoimmunität)',
        '**Pathogenese** = Entstehung vom Einwirken der Noxe bis zur Erkrankung',
        'Verlauf: **perakut** (schlagartig, z. B. LAE, Aortendissektion), akut, **chronisch** (> 4–6 Wochen; kontinuierlich, schubweise, progredient)',
        'Ausgang: **Restitutio ad integrum** (vollständige Heilung), **Defektheilung** (Narbe, Funktionsverlust), **Rezidiv** (Wiederauftreten), **Dekompensation** (Ausgleich bricht zusammen)',
        '**Letalität** = Anteil der Erkrankten, die sterben; **Mortalität** = Todesfälle bezogen auf die Gesamtbevölkerung'], q: 'Themenfeld-1-Kompendium, PDF-S. 3–5' },
      { t: 'Zellschaden und Anpassung', p: [
        '**Nekrose:** unkontrollierter Zelltod (Hypoxie, Toxine) mit Zellschwellung und **Entzündung**; Sonderform Gangrän',
        '**Apoptose:** programmierter, energieabhängiger Zelltod **ohne** Entzündung',
        '**Atrophie** (Schwund), **Hypertrophie** (Zellvergrößerung, z. B. linkes Herz bei Hypertonie), **Hyperplasie** (mehr Zellen, z. B. Prostata)'], q: 'Themenfeld-1-Kompendium, PDF-S. 4' },
      { t: 'Entzündung: die 5 Kardinalsymptome', tab: [['Symptom', 'Entstehung'],
        ['Rubor (Rötung)', 'Vasodilatation, Mehrdurchblutung'], ['Calor (Wärme)', 'vermehrter Zustrom von warmem Blut'], ['Tumor (Schwellung)', 'gesteigerte Gefäßdurchlässigkeit, Exsudat ins Gewebe'],
        ['Dolor (Schmerz)', 'Reizung der Nozizeptoren durch Bradykinin, Prostaglandine, Gewebsdruck'], ['Functio laesa', 'Funktionseinschränkung durch Schwellung und Schmerz']], q: 'Themenfeld-1-Kompendium, PDF-S. 4–5' },
      { t: 'Entzündung: örtlich oder Sepsis?', p: [
        '**Örtliche Entzündung:** Die 5 Zeichen bleiben auf die Stelle begrenzt, Kreislauf, Atmung und Bewusstsein sind normal.',
        '**Sepsis:** Der Körper reagiert so stark, dass Organe versagen. **qSOFA** (BPR Sepsis), je 1 Punkt: Atemfrequenz **≥ 22/min**, systolischer Blutdruck **≤ 100 mmHg**, **verändertes Bewusstsein**. Ab **2 Punkten** hohes Risiko.',
        'Auch bei 0 Punkten gehört eine entzündete Wunde am selben Tag ärztlich angesehen. **Warnzeichen** erklären: Fieber, Schüttelfrost, Verwirrtheit, schnelle Atmung, sich ausbreitende Rötung → 112.'
      ], q: 'SAA/BPR 2025, PDF-S. 157–158; Themenfeld-1-Kompendium, PDF-S. 4–5; Verhalten bei Warnzeichen: Grundlagenwissen' },
      { t: 'Tumoren', p: ['**benigne:** wachsen verdrängend, oft mit Kapsel, **keine Metastasen**', '**maligne:** wachsen infiltrierend-zerstörend, metastasieren lymphogen und hämatogen; Karzinom (Epithel) vs. Sarkom (Binde- / Stützgewebe)'], q: 'Themenfeld-1-Kompendium, PDF-S. 1, 5' }
    ],
    merke: ['Lageangaben immer aus Sicht des **Patienten** (rechts = rechte Körperseite des Patienten).', 'Lokale Entzündung bleibt begrenzt – Fieber, Hypotonie und Tachypnoe deuten auf eine **Sepsis** (qSOFA).', 'Unklare Eigen-Abkürzungen vermeiden („HWI“ = Harnwegsinfekt oder Hinterwandinfarkt?).'],
    fallen: ['Patienten- und Retterseite verwechselt – häufigster Fehler bei Lagebezeichnungen.', 'Apoptose mit Entzündung – falsch, die Nekrose löst eine Entzündung aus.', 'Letalität und Mortalität gleichsetzen.'],
    links: [['score', 'qsofa'], ['algo', 'schmerzen']],
    quellen: ['Themenfeld-1-Kompendium (Sources/Themenfelder/Themenfeld_1_.pdf), PDF-S. 1–7']
  },
  {
    sub: 'tf1-zell', stand: '23.12.2026',
    kurz: 'Die Zelle gewinnt Energie (ATP) fast nur **aerob** in den Mitochondrien. Fehlt Sauerstoff, entstehen Laktat und Azidose. Das **Ruhemembranpotenzial** und das **Aktionspotenzial** erklären, warum Kalium und Hypoxie das Herz so gefährden.',
    abschnitte: [
      { t: 'Zelle und Energie', p: [
        '**Mitochondrien:** Zitratzyklus in der Matrix, Atmungskette an den Cristae',
        '**aerob** ca. 30–36 ATP pro Glucose, **anaerob** nur **2 ATP** plus **Laktat** → Laktatazidose im Schock (Laktat > 2 mmol/l)',
        'ATP-Mangel → Na⁺/K⁺-ATPase versagt → zytotoxisches Zellödem',
        'Membran frei durchlässig für O₂, CO₂ und fettlösliche Stoffe; Ionen und Glucose brauchen Kanäle oder Transporter'], q: 'Themenfeld-1-Kompendium, PDF-S. 1, 8' },
      { t: 'pH-Wert und Puffer', p: [
        'Norm **pH 7,35–7,45**; Azidose < 7,35, Alkalose > 7,45',
        '**Bikarbonatpuffer** (ca. 75 % der Pufferkapazität): CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺',
        'respiratorische Kompensation in Minuten (**Kussmaul-Atmung** bei metabolischer Azidose, z. B. Ketoazidose), renale Kompensation über Tage',
        'respiratorische Azidose: Hypoventilation (COPD, Opioide); respiratorische Alkalose: Hyperventilation → weniger freies Calcium → **Pfötchenstellung, Kribbeln**'], q: 'Themenfeld-1-Kompendium, PDF-S. 8–9' },
      { t: 'Ruhemembranpotenzial', p: [
        'entsteht durch das **K⁺-Diffusionspotenzial** und die **Na⁺/K⁺-ATPase** (3 Na⁺ hinaus, 2 K⁺ hinein, verbraucht ATP)',
        'K⁺ innen ca. 140–150 mmol/l, außen 3,5–5,0 mmol/l; Na⁺ außen 135–145 mmol/l',
        'Ruhepotenzial: Nervenzelle ca. −70 mV, Arbeitsmyokard ca. −85 bis −90 mV'], q: 'Themenfeld-1-Kompendium, PDF-S. 8' },
      { t: 'Aktionspotenzial des Arbeitsmyokards', tab: [['Phase', 'Vorgang'],
        ['0', 'schneller **Na⁺-Einstrom** (Depolarisation)'], ['1', 'frühe Repolarisation (K⁺-Ausstrom)'], ['2', '**Plateau**: Ca²⁺-Einstrom (L-Typ) → Kontraktion'],
        ['3', 'Repolarisation durch K⁺-Ausstrom'], ['4', 'Ruhemembranpotenzial']], q: 'Themenfeld-1-Kompendium, PDF-S. 8–9' },
      { t: 'Refraktärzeit und Schrittmacher', p: [
        '**absolute Refraktärzeit:** keine neue Erregung möglich – schützt vor Dauerkontraktion',
        '**relative Refraktärzeit** (Ende Phase 3): starke Reize können erregen → **R-auf-T** kann Kammerflimmern auslösen',
        'Sinusknoten hat **kein stabiles Ruhepotenzial**: langsame diastolische Depolarisation (Funny Current), Phase 0 durch Ca²⁺'], q: 'Themenfeld-1-Kompendium, PDF-S. 9' },
      { t: 'Niere: Aufgaben und was bei Nierenversagen fehlt', tab: [['Aufgabe', 'Folge beim Ausfall'],
        ['Kalium ausscheiden', 'Hyperkaliämie: Muskelschwäche, Rhythmusstörungen'],
        ['Wasser und Natrium regeln', 'Ödeme an den Beinen, Lungenödem'],
        ['Säure ausscheiden', 'metabolische Azidose, tiefe Atmung (Kussmaul)'],
        ['Abfallstoffe ausscheiden (z. B. Harnstoff)', 'Urämie: Müdigkeit, Übelkeit, Verwirrtheit, Uringeruch in der Atemluft'],
        ['Renin bilden', 'gestörter Blutdruck'],
        ['Erythropoetin bilden', 'Blutarmut (Anämie)'],
        ['Vitamin D aktivieren', 'gestörter Calciumhaushalt, brüchige Knochen']], q: 'Retten – Notfallsanitäter, Kap. 33.5.1; Notfallsanitäter Heute, Kap. 17' },
      { t: 'Kalium und EKG', p: [
        'Zu viel Kalium außerhalb der Zelle macht den Unterschied zwischen innen und außen kleiner. Das Ruhepotenzial wird **weniger negativ**, viele **Natriumkanäle bleiben inaktiv**, die Erregung läuft langsamer.',
        '**Calcium** (ärztliche Maßnahme) senkt das Kalium **nicht**. Es schützt die Herzmuskelzelle schnell, aber nur kurz. Wirklich sinkt das Kalium, wenn es **in die Zellen** verschoben (Insulin mit Glucose, Salbutamol – hier ärztlich) oder durch **Dialyse** entfernt wird.',
        'Schwere EKG-Zeichen (P-Wellen fehlen, QRS breit): Elektroden für **Defibrillator / Schrittmacher** kleben, Zugang, Notarzt, Klinik mit Dialyse.'
      ], tab: [['Störung', 'Mechanismus und EKG'],
        ['Hyperkaliämie (> 5,5 mmol/l)', 'Ruhepotenzial weniger negativ, Na⁺-Kanäle inaktiv: zeltförmige T-Wellen → P-Verlust, PQ-Verlängerung → breiter QRS → Sinuswelle → Asystolie / PEA / VF'],
        ['Hypokaliämie (< 3,5 mmol/l)', 'verzögerte Repolarisation, QT-Verlängerung → Torsade de pointes, Kammerflimmern'],
        ['Ursachen Hyperkaliämie', 'Nierenversagen / Dialyse, Rhabdomyolyse (Crush), Azidose, ACE-Hemmer, Sartane, Spironolacton']], q: 'Themenfeld-1-Kompendium, PDF-S. 9' }
    ],
    merke: ['Ohne O₂ nur 2 statt ~32 ATP – darum macht jeder Schock eine Laktatazidose.', 'Dialysepatient mit Bradykardie: an **Hyperkaliämie** denken, 12-Kanal-EKG.', 'Hyperventilationstetanie: Beruhigung, kein Calcium.'],
    fallen: ['Calcium „senkt das Kalium“ – falsch: es stabilisiert nur die Membran.', 'Hohe spitze T-Wellen sind nicht immer ein Infarkt – Hyperkaliämie als STEMI-Mimic.', 'Kussmaul-Atmung als Lungenproblem deuten – sie ist Kompensation einer metabolischen Azidose.'],
    links: [['ekg', 'lex'], ['ekg', 'rhythm'], ['algo', 'als'], ['algo', 'schock']],
    quellen: ['Themenfeld-1-Kompendium, PDF-S. 1, 8–11']
  },
  {
    sub: 'tf1-vns', stand: '22.11.2026',
    kurz: 'Das vegetative Nervensystem steuert unwillkürlich Herz, Gefäße, Bronchien und Stoffwechsel. Wer die **Rezeptoren** kennt (α1, β1, β2, M2, M3), versteht die Wirkung fast aller Notfallmedikamente.',
    abschnitte: [
      { t: 'Sympathikus und Parasympathikus', tab: [['', 'Sympathikus', 'Parasympathikus'],
        ['Funktion', '„Fight or Flight“, Energie bereitstellen', '„Rest and Digest“, Erholung, Verdauung'],
        ['Ursprung', 'thorakolumbal (Th1–L2), Grenzstrang', 'kraniosakral: Hirnnerven III, VII, IX, **X (Vagus)**, S2–S4'],
        ['Transmitter am Organ', 'Noradrenalin (Schweißdrüsen: ACh)', 'Acetylcholin an Muskarinrezeptoren'],
        ['präganglionär', 'Acetylcholin (nikotinerg)', 'Acetylcholin (nikotinerg)']], q: 'Themenfeld-1-Kompendium, PDF-S. 12' },
      { t: 'Rezeptoren und ihre Wirkung', tab: [['Rezeptor', 'Wirkung', 'Notfallbezug'],
        ['α1', 'Vasokonstriktion (Blutdruck ↑), Mydriasis', 'Epinephrin: Gefäße, Schleimhautabschwellung'],
        ['α2', 'präsynaptische Hemmung (weniger Noradrenalin), Sedierung', 'Clonidin'],
        ['β1', 'Herz: Kraft, Frequenz, Überleitung ↑; Renin ↑', 'Epinephrin; Ziel der Betablocker (Metoprolol)'],
        ['β2', 'Bronchodilatation, Gefäßerweiterung im Muskel, Kalium in die Zelle', 'Salbutamol'],
        ['M2 (Herz)', 'Frequenz und AV-Überleitung ↓ (Vagus)', 'Atropin hebt die Vaguswirkung auf'],
        ['M3', 'Bronchokonstriktion, Sekretion, Miosis', 'Ipratropiumbromid blockiert']], q: 'Themenfeld-1-Kompendium, PDF-S. 12, 15' },
      { t: 'Die β1-Wirkungen am Herzen', p: [
        '**positiv chronotrop:** Frequenz ↑', '**positiv inotrop:** Kontraktionskraft ↑', '**positiv dromotrop:** Überleitung schneller (PQ kürzer)',
        '**positiv lusitrop:** schnellere Erschlaffung', '**positiv bathmotrop:** Erregbarkeit ↑ – Gefahr von Extrasystolen und Kammerflimmern',
        'Signalweg: Gs-Protein → Adenylatzyklase → cAMP → Proteinkinase A'], q: 'Themenfeld-1-Kompendium, PDF-S. 12' },
      { t: 'Nebenniere', tab: [['Teil', 'Hormon', 'Wirkung'],
        ['Rinde: Zona glomerulosa', 'Aldosteron', 'Na⁺- und Wasser-Rückhalt, K⁺-Ausscheidung (gesteuert durch RAAS)'],
        ['Rinde: Zona fasciculata', 'Cortisol', 'Stresshormon: Blutzucker ↑, Entzündungshemmung, Gefäßtonus'],
        ['Rinde: Zona reticularis', 'Androgene', '–'],
        ['Mark', 'ca. 80 % Adrenalin, 20 % Noradrenalin', 'direkt ins Blut, systemische Sympathikuswirkung']], q: 'Themenfeld-1-Kompendium, PDF-S. 13' },
      { t: 'Klinische Bilder', p: [
        '**Addison-Krise** (akuter Mangel an Cortisol und Aldosteron, z. B. nach abruptem Absetzen von Kortison): Schock, Hypoglykämie, Hyperkaliämie, Hyponatriämie',
        '**Phäochromozytom:** Tumor des Marks mit anfallsartigen hypertensiven Krisen, Tachykardie, Kopfschmerz',
        '**neurogener Schock** (Rückenmarksläsion oberhalb Th6): Sympathikus fällt aus → **warme Haut, Bradykardie, Hypotonie**',
        '**hypovolämischer Schock:** Sympathikus maximal → kalte, blasse Haut, Tachykardie',
        'Atropin wirkt beim **herztransplantierten** (denervierten) Herzen nicht'], q: 'Themenfeld-1-Kompendium, PDF-S. 13–15' }
    ],
    merke: ['β1 = Herz (1 Herz), β2 = Lunge (2 Lungenflügel).', 'Atropin blockiert den Vagus (M2) – es steigert die Frequenz nicht direkt.', 'Bedarfstachykardie (Sepsis, Blutung, Schmerz) ist Kompensation – nicht „wegbehandeln“.'],
    fallen: ['Neurogener Schock mit kalter Haut – falsch: warm und rosig, dazu Bradykardie.', 'Nebennierenrinde und -mark verwechselt: Rinde = Steroide (Aldosteron, Cortisol), Mark = Adrenalin.'],
    links: [['med', 'atropin'], ['med', 'adre'], ['med', 'salbu'], ['med', 'ipra'], ['med', 'metoprolol'], ['med', 'predni'], ['inv', 'pacer']],
    quellen: ['Themenfeld-1-Kompendium, PDF-S. 1, 12–16']
  },
  {
    sub: 'tf1-anat', stand: '23.12.2026',
    kurz: 'Knochen, Wirbelsäule, Schädel und Hirnhäute erklären die typischen Traumafolgen. Im starren Schädel gilt die **Monro-Kellie-Doktrin**: Jede Raumforderung erhöht den Hirndruck und senkt den **zerebralen Perfusionsdruck**.',
    abschnitte: [
      { t: 'Knochen und Gelenke', p: [
        'Röhrenknochen: Epiphyse (Spongiosa, rotes Mark), Epiphysenfuge (Wachstum), Diaphyse (Kompakta, Markhöhle)',
        'Baueinheit der Kompakta: **Osteon** (Havers-System); Osteoblasten bauen auf, Osteoklasten bauen ab',
        'echte Gelenke: hyaliner Knorpel (ohne Gefäße, Ernährung über die Gelenkflüssigkeit), Gelenkkapsel, Gelenkspalt'], q: 'Themenfeld-1-Kompendium, PDF-S. 17' },
      { t: 'Wirbelsäule und Hirnhäute', p: [
        'Abschnitte: **7 Halswirbel** (C), **12 Brustwirbel** (Th), **5 Lendenwirbel** (L), Kreuzbein (5 verschmolzene Wirbel), Steißbein. Das Rückenmark endet beim Erwachsenen etwa auf Höhe **L1/L2**.',
        'Krümmungen: Hals- und Lendenlordose, Brust- und Sakralkyphose (federn Stauchungen ab)',
        '**Atlas (C1)** ohne Wirbelkörper; **Axis (C2)** mit Dens; zwischen C1 und C2 **keine Bandscheibe**',
        'Hirnhäute: Dura mater, Arachnoidea, Pia mater',
        '**Epiduralhämatom:** meist arteriell (A. meningea media), oft freies Intervall; **Subduralhämatom:** Brückenvenen; **Subarachnoidalblutung:** meist Aneurysma'], q: 'Themenfeld-1-Kompendium, PDF-S. 17' },
      { t: 'Rückenmark: Höhe und Ausfall', p: [
        'Unterhalb der Verletzung fallen Bewegung, Gefühl und die Steuerung der Gefäße aus. Die erhaltenen Bewegungen zeigen die **Höhe**.',
        '**Atmung:** Das Zwerchfell wird vom **N. phrenicus (C3–C5)** versorgt, die Zwischenrippenmuskeln aus dem **Brustmark**. Bei einer tiefen Halsverletzung bleibt nur die **Bauchatmung**: flach, schwacher Hustenstoß. Schwillt das Rückenmark nach oben an, droht der **Atemstillstand** → ständig beobachten, Beatmung bereithalten.',
        '**Kreislauf:** Der Sympathikus entspringt aus **Th1–L2**. Eine Verletzung oberhalb von **Th6** trennt ihn weitgehend vom Gehirn → Gefäße weit, Blutdruck fällt, Haut **warm und rosig**. Der **Vagus** kommt direkt aus dem Hirnstamm und wirkt ohne Gegenspieler → **langsamer Puls** (neurogener Schock).',
        '**Folgen für die Behandlung:** instabile Bradykardie nach BPR: **Atropin 0,5 mg i.v.** (blockiert den Vagus), wirkungslos → Epinephrin, dann Schrittmacher. Volumen vorsichtig: Es fehlt kein Blut, zu viel Infusion macht ein **Lungenödem**. Trotzdem immer nach einer Blutung suchen.'
      ], tab: [['Ausfall', 'Höhe etwa'],
        ['Atmung (Zwerchfell)', 'C2–C4'],
        ['Schultern heben', 'C3–C6'],
        ['Arme heben', 'C4–C7'],
        ['Ellenbogen strecken, Hände bewegen', 'C6–C7'],
        ['nur die Beine', 'unterhalb Th1']], q: 'Notfallsanitäter Heute, Kap. 31.7 (Tab. 31.3) und 32.8; Themenfeld-1-Kompendium, PDF-S. 12–15; SAA/BPR 2025, PDF-S. 45, 137' },
      { t: 'Monro-Kellie und CPP', p: [
        'Schädelinhalt konstant: Hirngewebe (ca. 80 %) + Blut (10 %) + Liquor (10 %)',
        'Raumforderung verdrängt zuerst Liquor und venöses Blut, danach steigt der Hirndruck (ICP, Norm 5–15 mmHg) steil an',
        '**CPP = MAP − ICP**; Ziel ≥ 60–70 mmHg – deshalb beim SHT **keine Hypotonie**',
        '**Normokapnie** halten: Hyperventilation verengt die Hirngefäße (Ischämie), Hypoventilation erweitert sie (ICP ↑)',
        '**Cushing-Trias** = drohende Einklemmung: Hypertonie, Bradykardie, pathologische Atmung'], q: 'Themenfeld-1-Kompendium, PDF-S. 17–19' },
      { t: 'Die wichtigsten Hirnnerven im Einsatz', tab: [['Nerv', 'Funktion', 'Notfallbezug'],
        ['II opticus', 'Sehen', 'zuführender Schenkel des Pupillenreflexes'],
        ['III oculomotorius', 'Augenmuskeln, Pupillenverengung', '**einseitig weite Pupille** bei Einklemmung'],
        ['VI abducens', 'Auge nach außen', 'Doppelbilder als frühes Hirndruckzeichen'],
        ['VII facialis', 'Mimik', 'zentral: Stirn intakt; peripher: Stirn mit betroffen'],
        ['IX / X', 'Schlucken, Würgen; Vagus: Herz, Kehlkopf', 'Schutzreflexe, vagale Synkope, Bradykardie'],
        ['XII hypoglossus', 'Zunge', 'Zunge weicht zur kranken Seite ab']], q: 'Themenfeld-1-Kompendium, PDF-S. 18' },
      { t: 'SHT und Wirbelsäule', p: [
        'SHT nach GCS: **13–15 leicht, 9–12 mittelschwer, 3–8 schwer** (SAA/BPR)',
        '**NEXUS:** Verzicht auf Immobilisation nur, wenn alle 5 Kriterien erfüllt sind (kein Mittellinien-Druckschmerz, kein neurologisches Defizit, normale Wachheit, keine Intoxikation, keine ablenkende Verletzung)',
        'Spineboard = Rettungsgerät, **Vakuummatratze** für den Transport',
        'vor und nach jeder Schienung / Reposition **pDMS** prüfen'], q: 'Themenfeld-1-Kompendium, PDF-S. 18–20; SAA/BPR 2025, PDF-S. 77' }
    ],
    merke: ['CPP = MAP − ICP: sinkt der Blutdruck, sinkt die Hirndurchblutung.', 'Einseitig weite, lichtstarre Pupille + Bewusstlosigkeit = Notfall Einklemmung.', 'Beim SHT keine permissive Hypotonie.'],
    fallen: ['Hyperventilation „senkt den Hirndruck“ und ist darum gut – falsch: sie verursacht Hirnischämie; Ziel Normokapnie.', 'Neurogener Schock wie Blutung mit viel Volumen behandeln – Gefahr Lungenödem.'],
    links: [['score', 'gcs'], ['score', 'nexus'], ['fall', 'sht'], ['algo', 'neuro'], ['inv', 'achse']],
    quellen: ['Themenfeld-1-Kompendium, PDF-S. 2, 17–20', 'SAA/BPR 2025, PDF-S. 77 (GCS-Einteilung)']
  },
  {
    sub: 'tf1-herz', stand: '23.12.2026',
    kurz: 'Aufbau, Erregungsleitung und Mechanik des Herzens, die Blutgerinnung und die Atherosklerose sind die Grundlage für ACS, Rhythmusstörungen, Lungenödem und hypertensiven Notfall.',
    abschnitte: [
      { t: 'Herzwand und Koronarien', p: [
        'Endokard – Myokard – Perikard (15–30 ml Flüssigkeit im Herzbeutel)',
        'Wanddicke **linker Ventrikel 8–12 mm**, rechter 3–5 mm',
        '**LCA** → RIVA / LAD (Vorderwand, Spitze, Septum) und RCX (Seiten-/Hinterwand); **RCA** → rechter Ventrikel, Hinterwand, meist **Sinus- und AV-Knoten** (Bradykardie beim Hinterwandinfarkt)',
        'linker Ventrikel wird fast nur in der **Diastole** durchblutet – starke Tachykardie verursacht Ischämie'], q: 'Themenfeld-1-Kompendium, PDF-S. 21' },
      { t: 'Erregungsleitung', tab: [['Struktur', 'Eigenfrequenz'],
        ['Sinusknoten', '60–100/min'], ['AV-Knoten', '40–60/min (verzögert: PQ 0,12–0,20 s)'], ['His-Bündel / Tawara-Schenkel', '20–40/min'], ['Purkinje-Fasern', '< 20–30/min']], q: 'Themenfeld-1-Kompendium, PDF-S. 22' },
      { t: 'Herzmechanik', p: [
        'Systole: Anspannungsphase (alle Klappen zu, 1. Herzton) → Austreibungsphase; Diastole: Entspannung → Füllung (Vorhofkontraktion 10–20 %)',
        'Schlagvolumen ≈ 70–80 ml; **HZV = Schlagvolumen × Herzfrequenz** ≈ 5 l/min',
        '**Vorlast** = Füllung (venöser Rückstrom), **Nachlast** = Widerstand beim Auswurf',
        '**Frank-Starling:** mehr Füllung → kräftigere Kontraktion',
        'Barorezeptoren (Karotissinus, Aortenbogen) dämpfen bei Hochdruck den Sympathikus'], q: 'Themenfeld-1-Kompendium, PDF-S. 22' },
      { t: 'Blutverlust: rechnen und Gegenregulation', p: [
        '**Blutvolumen** Erwachsene etwa **70 ml/kg**. Beispiel 80 kg: 5,6 l. Verlust 1,4 l = **25 %** → Schockklasse II nach ATLS (I < 15 %, II 15–30 %, III 30–40 %, IV > 40 %).',
        '**Herzzeitvolumen = Schlagvolumen × Herzfrequenz.** Sinkt das Schlagvolumen von 70 auf 40 ml, hält ein Puls von 116/min das Herzzeitvolumen fast normal (4,6 statt 4,9 l/min). Bei Puls 70 wären es nur 2,8 l/min. Den schnellen Puls deshalb nicht bremsen.',
        '**In Sekunden:** Barorezeptoren (Halsschlagader, Aortenbogen) melden den Druckabfall → **Sympathikus** und Adrenalin aus dem Nebennierenmark → Herz schneller und kräftiger, Gefäße in Haut, Muskel und Darm eng (**Zentralisation**): blass, kalt, lange Rekapillarisierungszeit.',
        '**In Stunden:** Die Niere hält mit dem **Renin-Angiotensin-Aldosteron-System** Natrium und Wasser zurück, **ADH** verringert die Urinmenge, Flüssigkeit strömt aus dem Gewebe nach.',
        'Der Blutdruck fällt erst, wenn diese Mechanismen nicht mehr reichen (ab etwa 30 % Verlust).'
      ], q: 'Retten – Notfallsanitäter, Kap. 24.2.3; Themenfeld-1-Kompendium, PDF-S. 12–13 und 22; Themenfeld-7-Kompendium, PDF-S. 4' },
      { t: 'Blutgerinnung', tab: [['Stufe', 'Ablauf'],
        ['primäre Hämostase', 'Gefäßverengung, Plättchen haften (vWF) und verklumpen (Thromboxan A₂, GPIIb/IIIa) → **weißer Thrombus**'],
        ['sekundäre Hämostase', 'Gerinnungskaskade: Tissue Factor → Faktor Xa → Thrombin → Fibrin → **roter Thrombus**'],
        ['Fibrinolyse', 't-PA → Plasmin baut Fibrin ab → D-Dimere'],
        ['Medikamente', '**ASS** hemmt die Thromboxanbildung der Plättchen irreversibel; **Heparin** verstärkt Antithrombin (hemmt Thrombin und Xa)']], q: 'Themenfeld-1-Kompendium, PDF-S. 23–24' },
      { t: 'Atherosklerose und Hypertonie', p: [
        'Endothelschaden → LDL in die Gefäßwand → Schaumzellen → Plaque mit fibröser Kappe → **Plaqueruptur** → Thrombose (ACS, Schlaganfall)',
        '**hypertensive Krise:** hoher Druck ohne akuten Organschaden; **hypertensiver Notfall:** mit Organschaden (Lungenödem, ACS, Blutung, Dissektion, Enzephalopathie)',
        'reißender Thoraxschmerz zwischen die Schulterblätter + Blutdruckdifferenz an den Armen → an **Aortendissektion** denken'], q: 'Themenfeld-1-Kompendium, PDF-S. 23' }
    ],
    merke: ['RCA versorgt meist Sinus- und AV-Knoten → Hinterwandinfarkt mit Bradykardie.', 'HZV = SV × HF: zu langsam oder zu schnell senkt beides den Auswurf.', 'ASS wirkt auf Plättchen, Heparin auf die plasmatische Gerinnung.'],
    fallen: ['Nitro beim Rechtsherzinfarkt – senkt die Vorlast gefährlich (siehe SAA Glyceroltrinitrat).', 'Jede hohe Blutdruckmessung präklinisch senken – nur beim hypertensiven Notfall mit Organschaden.'],
    links: [['med', 'ass'], ['med', 'heparin'], ['med', 'nitro'], ['med', 'urapidil'], ['med', 'furosemid'], ['algo', 'brustschmerz'], ['ekg', 'stemi'], ['fall', 'stemi']],
    quellen: ['Themenfeld-1-Kompendium, PDF-S. 2, 21–24']
  },
  {
    sub: 'tf1-atm', stand: '23.12.2026',
    kurz: 'Atemwege, Pleura, Surfactant und Gasaustausch erklären Asthma, COPD, Lungenödem, Pneumothorax und die Ziele der Sauerstoffgabe.',
    abschnitte: [
      { t: 'Atemwege', p: [
        '**Weg der Luft:** Nase / Mund → Rachen → **Kehlkopf** → **Luftröhre** → rechter und linker **Hauptbronchus** → Bronchien und Bronchiolen → **Lungenbläschen** (Alveolen).',
        'obere Atemwege: Nase (erwärmen, anfeuchten, reinigen), Rachen; untere: Kehlkopf, Trachea (10–12 cm, Knorpelspangen), Bronchien',
        '**Carina** auf Höhe Th4/5; **rechter Hauptbronchus** steiler, kürzer, weiter → Fremdkörper und zu tiefe Tubuslage meist rechts',
        'Notfall-Zugang am Kehlkopf: Lig. cricothyroideum (conicum)',
        'leitende Zone = **anatomischer Totraum ca. 150 ml**; Gasaustausch in den Alveolen (100–140 m²)'], q: 'Themenfeld-1-Kompendium, PDF-S. 25' },
      { t: 'Einatmen und Ausatmen', p: [
        '**Einatmen** (aktiv): Das **Zwerchfell** zieht sich zusammen und senkt sich, die **äußeren Zwischenrippenmuskeln** heben die Rippen. Der Brustraum wird größer, die Lunge folgt, in ihr entsteht ein leichter **Unterdruck** → Luft strömt ein.',
        '**Ausatmen** (in Ruhe **passiv**): Die Muskeln erschlaffen, die elastische Lunge zieht sich zusammen. Nur bei Anstrengung oder Enge helfen innere Zwischenrippen- und Bauchmuskeln.',
        'Bei Atemnot hilft die **Atemhilfsmuskulatur** an Hals und Brust, am besten mit aufgestützten Armen.'
      ], q: 'Retten – Notfallsanitäter, Kap. 20 und 23; Themenfeld-1-Kompendium, PDF-S. 25' },
      { t: 'Atemminutenvolumen und Totraum berechnen', p: [
        '**Atemminutenvolumen = Atemzugvolumen × Atemfrequenz**, normal etwa 7–8 l/min.',
        'Vom Atemzug bleiben etwa **150 ml** (2 ml/kg) im **Totraum**, also in den leitenden Atemwegen. Nur der Rest erreicht die Lungenbläschen: **(Atemzugvolumen − Totraum) × Atemfrequenz**.',
        'Beispiel ruhig: 500 ml × 14 = 7 l/min, davon (500 − 150) × 14 = **4,9 l/min** in den Lungenbläschen. Schnell und flach: 250 ml × 28 = ebenfalls 7 l/min, aber nur (250 − 150) × 28 = **2,8 l/min**.',
        'Folge: Eine **schnelle, flache Atmung** kann zu wenig sein. Immer auch auf die **Tiefe** achten; beim Beatmen sichtbar den Brustkorb heben.'
      ], q: 'Notfallsanitäter Heute, Kap. 18.4; Retten – Notfallsanitäter, Kap. 23' },
      { t: 'Vom Pneumothorax zum Spannungspneumothorax', p: [
        'Der **Pleuraspalt** liegt zwischen Lungenfell und Rippenfell und enthält wenige ml Flüssigkeit. Dort herrscht immer **Unterdruck**; er hält die Lunge an der Brustwand.',
        '**Pneumothorax:** Luft dringt in den Spalt (geplatztes Lungenbläschen, Verletzung), der Unterdruck geht verloren, die elastische Lunge zieht sich zusammen. Zeichen: Atemgeräusch einseitig leise, Klopfschall lauter und hohler. Blut fließt weiter durch die schlecht belüftete Lunge → **SpO₂ fällt**, das CO₂ atmet die andere Lunge noch ab.',
        '**Spannungspneumothorax:** Die Stelle wirkt wie ein **Ventil**, Luft kommt hinein, aber nicht heraus. Der Druck schiebt Herz und Gefäße zur anderen Seite und engt die großen **Venen** ein → weniger Blut zum Herzen, gestaute Halsvenen, **obstruktiver Schock**.',
        '**Entlastung nach SAA:** **2. Zwischenrippenraum, Medioklavikularlinie** (Monaldi) oder **4. Zwischenrippenraum, vordere Axillarlinie** (Bülau), am **Oberrand der Rippe** – am Unterrand verlaufen Vene, Arterie und Nerv.'
      ], q: 'Themenfeld-1-Kompendium, PDF-S. 25; SAA/BPR 2025, PDF-S. 32; Verlauf am Rippenunterrand: Grundlagenwissen' },
      { t: 'Atemmechanik und Surfactant', p: [
        'Pleuraspalt mit wenigen ml Flüssigkeit; Druck dort **immer negativ** (ca. −5 cmH₂O, bei Einatmung −8 bis −10) – Luft im Spalt = Pneumothorax',
        '**Laplace:** kleine Alveolen hätten höheren Kollapsdruck (P = 2γ/r)',
        '**Surfactant** (Pneumozyten Typ II) senkt die Oberflächenspannung und verhindert den Kollaps; Bildung ab der 24. SSW, Reife ca. 34.–36. SSW'], q: 'Themenfeld-1-Kompendium, PDF-S. 25' },
      { t: 'Lungenvolumina (Erwachsener)', tab: [['Größe', 'ca.'],
        ['Atemzugvolumen', '500 ml (6–8 ml/kg Idealgewicht)'], ['inspiratorisches Reservevolumen', '3.000 ml'], ['exspiratorisches Reservevolumen', '1.500 ml'],
        ['Residualvolumen', '1.200 ml'], ['Vitalkapazität', '5.000 ml'], ['Totalkapazität', '6.200 ml'], ['Tiffeneau (FEV1/FVC)', 'normal ≥ 70–80 %, obstruktiv < 70 %']], q: 'Themenfeld-1-Kompendium, PDF-S. 25' },
      { t: 'Gasaustausch und Atemregulation', p: [
        'CO₂ diffundiert rund **20-mal schneller** als O₂ → Diffusionsstörung zeigt sich zuerst als Hypoxämie, Ventilationsstörung als Hyperkapnie',
        '**Euler-Liljestrand:** schlecht belüftete Alveolen werden weniger durchblutet',
        'stärkster Atemantrieb ist **CO₂** (zentrale Chemorezeptoren); periphere Rezeptoren reagieren auf Sauerstoffmangel',
        'bei chronischer Hyperkapnie (COPD) Sauerstoff **titrieren** – Ziel-SpO₂ laut SAA 88–92 %'], q: 'Themenfeld-1-Kompendium, PDF-S. 25, 28; SAA Sauerstoff' },
      { t: 'Auskultation und Kapnografie', tab: [['Befund', 'typisch bei'],
        ['Giemen, Pfeifen', 'Asthma, COPD'], ['feinblasige RG', 'beginnendes Lungenödem, Pneumonie'], ['grobblasige RG', 'ausgeprägtes Lungenödem'],
        ['inspiratorischer Stridor', 'Enge oberhalb des Thorax: Pseudokrupp, Larynxödem, Fremdkörper'], ['Silent Chest', 'schwerster Asthmaanfall – Lebensgefahr'],
        ['„Haifischflosse“ in der Kapnografie', 'Bronchospasmus'], ['etCO₂ fällt plötzlich', 'LAE, Kreislaufversagen']], q: 'Themenfeld-1-Kompendium, PDF-S. 26' }
    ],
    merke: ['Rechts steiler – Fremdkörper meist im rechten Hauptbronchus.', 'Silent Chest ist kein gutes Zeichen, sondern Erschöpfung.', 'Asthma cardiale (Lungenödem) und Asthma bronchiale unterscheiden: verschiedene Therapie.'],
    fallen: ['Inspiratorischer Stridor = Asthma – falsch: Enge der oberen Atemwege.', 'Bei COPD O₂ ganz weglassen – falsch: titrieren, Hypoxie ist gefährlicher.'],
    links: [['med', 'salbu'], ['med', 'ipra'], ['med', 'sauerstoff'], ['algo', 'dyspnoe'], ['fall', 'copd'], ['fall', 'fremdkoerper'], ['inv', 'cpap'], ['inv', 'entlastung']],
    quellen: ['Themenfeld-1-Kompendium, PDF-S. 2, 25–28']
  }
);
window.ET_LERN.fragen.push(
  // 1.1
  ['tf1-term', 'Was bedeutet „distal“?', ['rumpffern', 'rumpfnah', 'zur Mitte hin', 'kopfwärts'], [0], 'Proximal = rumpfnah, distal = rumpffern; pDMS wird distal der Verletzung geprüft.', 'TF1'],
  ['tf1-term', 'Welche Ebene teilt den Körper in eine rechte und eine linke Hälfte?', ['Sagittalebene (Medianebene)', 'Frontalebene', 'Transversalebene', 'Horizontalebene'], [0], 'Die Frontalebene teilt in vorn und hinten, die Transversalebene in oben und unten.', 'TF1'],
  ['tf1-term', 'Welche gehören zu den 5 Kardinalsymptomen der Entzündung?', ['Rubor', 'Calor', 'Functio laesa', 'Zyanose'], [0, 1, 2], 'Rubor, Calor, Tumor, Dolor, Functio laesa.', 'TF1'],
  ['tf1-term', 'Was unterscheidet die Nekrose von der Apoptose?', ['Die Nekrose löst eine Entzündung aus', 'Die Apoptose ist ein programmierter Zelltod', 'Die Nekrose entsteht z. B. durch Hypoxie', 'Die Apoptose zerstört die Zellmembran explosionsartig'], [0, 1, 2], 'Apoptose verläuft geordnet ohne Membranzerstörung und ohne Entzündung.', 'TF1'],
  ['tf1-term', 'Was bezeichnet „Restitutio ad integrum“?', ['vollständige Heilung ohne Folgen', 'Heilung mit Narbe', 'Wiederauftreten der Krankheit', 'Zusammenbruch der Kompensation'], [0], 'Defektheilung = mit bleibendem Schaden; Rezidiv = Wiederauftreten.', 'TF1'],
  ['tf1-term', 'Welche Aussagen zu malignen Tumoren stimmen?', ['wachsen infiltrierend', 'können metastasieren', 'Karzinome gehen vom Epithel aus', 'haben immer eine Kapsel'], [0, 1, 2], 'Eine Kapsel und verdrängendes Wachstum sprechen eher für benigne Tumoren.', 'TF1'],
  ['tf1-term', 'Was beschreibt die Ätiologie?', ['die Ursache einer Krankheit', 'den zeitlichen Verlauf', 'die Behandlung', 'die Häufigkeit in der Bevölkerung'], [0], 'Pathogenese = Entstehung; Epidemiologie = Häufigkeit.', 'TF1'],
  // 1.2
  ['tf1-zell', 'Wie viel ATP liefert die anaerobe Glykolyse pro Glucose ungefähr?', ['2 ATP', '10 ATP', '32 ATP', '100 ATP'], [0], 'Aerob ca. 30–36 ATP; anaerob nur 2 ATP und Laktat.', 'TF1'],
  ['tf1-zell', 'Was pumpt die Na⁺/K⁺-ATPase?', ['3 Na⁺ hinaus und 2 K⁺ hinein', '2 Na⁺ hinaus und 3 K⁺ hinein', '3 K⁺ hinaus und 2 Na⁺ hinein', 'nur Calcium'], [0], 'Sie verbraucht dabei ATP und hält das Ruhemembranpotenzial aufrecht.', 'TF1'],
  ['tf1-zell', 'Welches Ion trägt Phase 0 des Aktionspotenzials im Arbeitsmyokard?', ['Natrium (schneller Einstrom)', 'Kalium (Ausstrom)', 'Calcium (Plateau)', 'Chlorid'], [0], 'Phase 2 (Plateau) = Calcium; Phase 3 = Kaliumausstrom.', 'TF1'],
  ['tf1-zell', 'Welcher pH-Bereich ist normal?', ['7,35–7,45', '7,0–7,2', '7,5–7,6', '6,8–7,0'], [0], 'Unter 7,35 Azidose, über 7,45 Alkalose.', 'TF1'],
  ['tf1-zell', 'Wodurch kompensiert der Körper eine metabolische Azidose kurzfristig?', ['vertiefte, schnelle Atmung (Kussmaul)', 'Hypoventilation', 'vermehrte Kaliumausscheidung in Minuten', 'Bradykardie'], [0], 'CO₂ wird abgeatmet; die Niere kompensiert erst über Tage.', 'TF1'],
  ['tf1-zell', 'Welche EKG-Zeichen passen zur Hyperkaliämie?', ['hohe, spitze T-Wellen', 'Verlust der P-Welle', 'QRS-Verbreiterung bis Sinuswelle', 'ausgeprägte U-Welle'], [0, 1, 2], 'U-Wellen und QT-Verlängerung passen zur Hypokaliämie.', 'TF1'],
  ['tf1-zell', 'Warum kribbeln bei Hyperventilation Hände und Mund?', ['Alkalose senkt das freie (ionisierte) Calcium', 'Kalium steigt stark an', 'der Blutzucker fällt', 'der Sauerstoff im Blut fehlt'], [0], 'Respiratorische Alkalose → mehr Calcium an Albumin gebunden → Tetanie.', 'TF1'],
  ['tf1-zell', 'Was schützt das Herz durch die absolute Refraktärzeit?', ['vor Dauerkontraktion (Tetanie)', 'vor Bradykardie', 'vor Hypokaliämie', 'vor hohem Blutdruck'], [0], 'In der relativen Refraktärzeit kann ein R-auf-T Kammerflimmern auslösen.', 'TF1'],
  // 1.3
  ['tf1-vns', 'Welcher Rezeptor vermittelt die Bronchodilatation durch Salbutamol?', ['β2', 'β1', 'α1', 'M3'], [0], 'M3 vermittelt die Bronchokonstriktion (blockiert durch Ipratropium).', 'TF1'],
  ['tf1-vns', 'Was bewirkt die β1-Stimulation am Herzen?', ['Frequenz ↑ (chronotrop)', 'Kraft ↑ (inotrop)', 'schnellere Überleitung (dromotrop)', 'Bronchodilatation'], [0, 1, 2], 'Bronchodilatation ist β2.', 'TF1'],
  ['tf1-vns', 'Wie wirkt Atropin?', ['blockiert muskarinerge Rezeptoren und hebt so die Vaguswirkung am Herzen auf', 'stimuliert direkt β1-Rezeptoren', 'blockiert α1-Rezeptoren', 'wirkt wie Noradrenalin'], [0], 'Parasympatholytikum; beim denervierten (transplantierten) Herzen unwirksam.', 'TF1'],
  ['tf1-vns', 'Welcher Hirnnerv ist der Hauptnerv des Parasympathikus?', ['N. vagus (X)', 'N. facialis (VII)', 'N. trigeminus (V)', 'N. hypoglossus (XII)'], [0], 'Der Vagus versorgt Herz, Lunge und Bauchorgane.', 'TF1'],
  ['tf1-vns', 'Welche Hormone bildet die Nebennierenrinde?', ['Aldosteron', 'Cortisol', 'Androgene', 'Adrenalin'], [0, 1, 2], 'Adrenalin kommt aus dem Nebennierenmark.', 'TF1'],
  ['tf1-vns', 'Woran erkennst du einen neurogenen Schock?', ['warme, rosige Haut', 'Bradykardie', 'Hypotonie', 'kalte, blasse Haut mit Tachykardie'], [0, 1, 2], 'Kalt, blass und tachykard spricht für einen hypovolämischen Schock.', 'TF1'],
  ['tf1-vns', 'Welche Befunde passen zur Addison-Krise?', ['Schock', 'Hypoglykämie', 'Hyperkaliämie', 'Hypertensive Krise'], [0, 1, 2], 'Cortisol- und Aldosteronmangel; hypertensive Krisen passen zum Phäochromozytom.', 'TF1'],
  ['tf1-vns', 'Was vermittelt der α1-Rezeptor?', ['Vasokonstriktion', 'Bronchodilatation', 'Senkung der Herzfrequenz', 'Steigerung der Darmmotilität'], [0], 'α1 → Gefäße eng, Blutdruck steigt; deshalb schwillt bei Epinephrin auch die Schleimhaut ab.', 'TF1'],
  // 1.4
  ['tf1-anat', 'Wie lautet die Formel für den zerebralen Perfusionsdruck?', ['CPP = MAP − ICP', 'CPP = ICP − MAP', 'CPP = RRsys − RRdia', 'CPP = HF × SV'], [0], 'Ziel ≥ 60–70 mmHg; deshalb beim SHT keine Hypotonie.', 'TF1'],
  ['tf1-anat', 'Was gehört zur Cushing-Trias?', ['Hypertonie', 'Bradykardie', 'pathologische Atmung', 'Tachykardie mit Hypotonie'], [0, 1, 2], 'Zeichen der drohenden Einklemmung.', 'TF1'],
  ['tf1-anat', 'Welches Hämatom entsteht typischerweise durch Verletzung der A. meningea media?', ['Epiduralhämatom', 'Subduralhämatom', 'Subarachnoidalblutung', 'intrazerebrale Blutung'], [0], 'Subdural = Brückenvenen, SAB = meist Aneurysma.', 'TF1'],
  ['tf1-anat', 'Welcher Hirnnerv verursacht bei Einklemmung eine einseitig weite Pupille?', ['N. oculomotorius (III)', 'N. opticus (II)', 'N. abducens (VI)', 'N. facialis (VII)'], [0], 'Der Okulomotorius trägt die parasympathischen Fasern zur Pupillenverengung.', 'TF1'],
  ['tf1-anat', 'Warum soll beim schweren SHT nicht hyperventiliert werden?', ['CO₂-Abfall verengt die Hirngefäße → Ischämie', 'es steigert den Hirndruck sofort', 'es senkt den Blutzucker', 'es führt zu Hyperkaliämie'], [0], 'Ziel ist Normokapnie.', 'TF1'],
  ['tf1-anat', 'Was ist anatomisch besonders am Atlas (C1)?', ['er hat keinen Wirbelkörper', 'zwischen C1 und C2 liegt keine Bandscheibe', 'er bildet mit dem Hinterhaupt das obere Kopfgelenk', 'er trägt den Dens'], [0, 1, 2], 'Der Dens gehört zum Axis (C2).', 'TF1'],
  ['tf1-anat', 'Woran unterscheidest du eine zentrale von einer peripheren Fazialisparese?', ['bei der zentralen bleibt die Stirn beweglich', 'bei der peripheren ist die Stirn mit betroffen', 'bei der zentralen ist nur die Stirn gelähmt', 'gar nicht – beide sehen gleich aus'], [0, 1], 'Zentral (z. B. Schlaganfall): Stirnrunzeln möglich.', 'TF1'],
  // 1.5
  ['tf1-herz', 'Welche Eigenfrequenz hat der AV-Knoten?', ['40–60/min', '60–100/min', '20–40/min', '100–120/min'], [0], 'Sinusknoten 60–100/min, Kammerersatz 20–40/min.', 'TF1'],
  ['tf1-herz', 'Wann wird der linke Ventrikel hauptsächlich durchblutet?', ['in der Diastole', 'in der Systole', 'gleichmäßig in beiden Phasen', 'nur bei Belastung'], [0], 'Deshalb verursacht eine starke Tachykardie eine Ischämie.', 'TF1'],
  ['tf1-herz', 'Wie berechnet sich das Herzzeitvolumen?', ['Schlagvolumen × Herzfrequenz', 'MAP − ICP', 'EDV + ESV', 'RRsys × HF'], [0], 'Normal ca. 5 l/min.', 'TF1'],
  ['tf1-herz', 'Welches Gefäß versorgt meist Sinus- und AV-Knoten?', ['rechte Koronararterie (RCA)', 'RIVA / LAD', 'RCX', 'Aorta descendens'], [0], 'Darum führt der Hinterwandinfarkt oft zu Bradykardien.', 'TF1'],
  ['tf1-herz', 'Wie wirkt ASS auf die Gerinnung?', ['hemmt irreversibel die Thromboxanbildung der Thrombozyten', 'verstärkt Antithrombin', 'löst Fibrin auf', 'blockiert Vitamin K'], [0], 'Heparin verstärkt Antithrombin.', 'TF1'],
  ['tf1-herz', 'Was beschreibt der Frank-Starling-Mechanismus?', ['mehr Füllung führt zu kräftigerer Kontraktion', 'höhere Frequenz senkt den Blutdruck', 'Barorezeptoren steigern die Herzfrequenz', 'die Vorhöfe kontrahieren vor den Kammern'], [0], 'Das Herz passt den Auswurf automatisch an die Vorlast an.', 'TF1'],
  ['tf1-herz', 'Was unterscheidet den hypertensiven Notfall von der hypertensiven Krise?', ['akuter Organschaden', 'Blutdruck über 140/90', 'Alter über 65', 'Kopfschmerzen allein'], [0], 'Nur beim Notfall (Lungenödem, ACS, Blutung …) wird präklinisch gesenkt.', 'TF1'],
  ['tf1-herz', 'Was entsteht bei der primären Hämostase?', ['ein weißer Plättchenthrombus', 'ein roter Fibrinthrombus', 'D-Dimere', 'Plasmin'], [0], 'Der rote Thrombus entsteht in der sekundären (plasmatischen) Gerinnung.', 'TF1'],
  // 1.6
  ['tf1-atm', 'Warum gelangen Fremdkörper meist in den rechten Hauptbronchus?', ['er verläuft steiler, ist kürzer und weiter', 'er ist enger als der linke', 'die Carina liegt links', 'weil die Lunge rechts kleiner ist'], [0], 'Auch zu tief liegende Tuben rutschen meist nach rechts.', 'TF1'],
  ['tf1-atm', 'Welche Aufgabe hat Surfactant?', ['senkt die Oberflächenspannung', 'verhindert den Kollaps kleiner Alveolen', 'verbessert die Dehnbarkeit der Lunge', 'transportiert Sauerstoff im Blut'], [0, 1, 2], 'Gebildet von Pneumozyten Typ II.', 'TF1'],
  ['tf1-atm', 'Wie groß ist das Atemzugvolumen eines Erwachsenen etwa?', ['500 ml', '150 ml', '1.500 ml', '5.000 ml'], [0], '150 ml ≈ anatomischer Totraum, 5.000 ml ≈ Vitalkapazität.', 'TF1'],
  ['tf1-atm', 'Was ist der stärkste physiologische Atemantrieb?', ['CO₂ (über den pH im Liquor)', 'Sauerstoffmangel', 'Blutdruck', 'Körpertemperatur'], [0], 'Der Sauerstoffmangel-Antrieb über periphere Rezeptoren spielt bei chronischer Hyperkapnie eine größere Rolle.', 'TF1'],
  ['tf1-atm', 'Wo liegt ein inspiratorischer Stridor anatomisch?', ['Enge der oberen, extrathorakalen Atemwege', 'Enge der kleinen Bronchien', 'Flüssigkeit in den Alveolen', 'Luft im Pleuraspalt'], [0], 'Exspiratorisch pfeifend = untere Atemwege (Asthma).', 'TF1'],
  ['tf1-atm', 'Was bewirkt der Euler-Liljestrand-Mechanismus?', ['schlecht belüftete Alveolen werden weniger durchblutet', 'gut belüftete Alveolen werden enger', 'die Atemfrequenz steigt bei Fieber', 'die Bronchien erweitern sich bei Hypoxie'], [0], 'Optimiert das Verhältnis von Belüftung und Durchblutung.', 'TF1'],
  ['tf1-atm', 'Welcher Tiffeneau-Wert spricht für eine Obstruktion?', ['FEV1/FVC < 70 %', 'FEV1/FVC 85 %', 'FEV1/FVC 100 %', 'FEV1/FVC 80 %'], [0], 'Normal ≥ 70–80 %.', 'TF1'],
  ['tf1-atm', 'Warum fällt bei einem Spannungspneumothorax der Blutdruck?', ['Die großen Venen werden eingeengt, es kommt weniger Blut zum Herzen', 'Das Herz wird zur gesunden Seite gedrückt', 'Der Sympathikus fällt aus', 'Die Gefäße werden wie bei einer Sepsis weit'], [0, 1], 'Obstruktiver Schock: Die Füllung des Herzens ist behindert, die Halsvenen stauen sich.', 'Themenfeld-1-Kompendium, PDF-S. 25; TF7'],
  ['tf1-atm', 'Was bedeutet eine „Silent Chest“ beim Asthmaanfall?', ['lebensbedrohliche Erschöpfung mit kaum noch Luftfluss', 'Besserung des Anfalls', 'Lungenödem', 'normaler Befund'], [0], 'Sofort Notarzt, Eskalation.', 'TF1']
);
window.ET_LERN.karten.push(
  ['tf1-term', 'Die 5 Kardinalsymptome der Entzündung?', ['Rubor (Rötung)', 'Calor (Wärme)', 'Tumor (Schwellung)', 'Dolor (Schmerz)', 'Functio laesa (Funktionsverlust)'], 'TF1'],
  ['tf1-term', 'Krankheitsausgänge?', ['Restitutio ad integrum: vollständig geheilt', 'Defektheilung: mit Narbe / Funktionsverlust', 'Rezidiv: Wiederauftreten', 'Dekompensation: Ausgleich bricht zusammen'], 'TF1'],
  ['tf1-term', 'Benigne vs. maligne Tumoren?', ['benigne: verdrängend, Kapsel, keine Metastasen', 'maligne: infiltrierend, zerstörend, Metastasen'], 'TF1'],
  ['tf1-zell', 'Phasen des Aktionspotenzials (Arbeitsmyokard)?', ['0: Na⁺-Einstrom', '1: frühe Repolarisation', '2: Plateau (Ca²⁺)', '3: K⁺-Ausstrom', '4: Ruhepotenzial'], 'TF1'],
  ['tf1-zell', 'EKG-Stufen der Hyperkaliämie?', ['zeltförmige T-Wellen', 'P-Verlust, PQ-Verlängerung', 'QRS-Verbreiterung', 'Sinuswelle → Asystolie / PEA / VF'], 'TF1'],
  ['tf1-zell', 'Normwerte Kalium, Natrium, pH?', ['K⁺ 3,5–5,0 mmol/l', 'Na⁺ 135–145 mmol/l', 'pH 7,35–7,45'], 'TF1'],
  ['tf1-vns', 'Rezeptoren und Notfallmedikamente?', ['α1: Vasokonstriktion (Epinephrin)', 'β1: Herz (Epinephrin; Betablocker)', 'β2: Bronchodilatation (Salbutamol)', 'M2: Vagus am Herzen (Atropin)', 'M3: Bronchokonstriktion (Ipratropium)'], 'TF1'],
  ['tf1-vns', 'Wirkungen von β1 am Herzen?', ['chronotrop: Frequenz', 'inotrop: Kraft', 'dromotrop: Überleitung', 'lusitrop: Erschlaffung', 'bathmotrop: Erregbarkeit'], 'TF1'],
  ['tf1-vns', 'Neurogener vs. hypovolämischer Schock?', ['neurogen: warm, rosig, Bradykardie, Hypotonie', 'hypovolämisch: kalt, blass, Tachykardie, Rekap > 2 s'], 'TF1'],
  ['tf1-anat', 'Monro-Kellie und CPP?', ['Schädelinhalt konstant: Gewebe + Blut + Liquor', 'CPP = MAP − ICP, Ziel ≥ 60–70 mmHg', 'keine Hypotonie, Normokapnie'], 'TF1'],
  ['tf1-anat', 'Epidural- vs. Subduralhämatom?', ['epidural: arteriell (A. meningea media), oft freies Intervall', 'subdural: venös (Brückenvenen), eher langsamer'], 'TF1'],
  ['tf1-anat', 'Cushing-Trias?', ['Hypertonie', 'Bradykardie', 'pathologische Atmung'], 'TF1'],
  ['tf1-herz', 'Erregungsleitung und Eigenfrequenzen?', ['Sinusknoten 60–100/min', 'AV-Knoten 40–60/min', 'Kammerersatz 20–40/min'], 'TF1'],
  ['tf1-herz', 'Koronarversorgung?', ['RIVA / LAD: Vorderwand, Spitze, Septum', 'RCX: Seiten- / Hinterwand', 'RCA: rechter Ventrikel, Hinterwand, meist Sinus- und AV-Knoten'], 'TF1'],
  ['tf1-herz', 'Gerinnung in 3 Stufen?', ['primär: Plättchen → weißer Thrombus', 'sekundär: Kaskade → Fibrin → roter Thrombus', 'Fibrinolyse: Plasmin → D-Dimere'], 'TF1'],
  ['tf1-atm', 'Lungenvolumina (Erwachsener)?', ['AZV 500 ml', 'IRV 3.000 ml', 'ERV 1.500 ml', 'RV 1.200 ml', 'VK 5.000 ml', 'TLC 6.200 ml'], 'TF1'],
  ['tf1-atm', 'Stridor inspiratorisch vs. exspiratorisch?', ['inspiratorisch: obere Atemwege (Pseudokrupp, Larynxödem, Fremdkörper)', 'exspiratorisch: untere Atemwege (Asthma, Bronchiolitis)'], 'TF1'],
  // ---------- Klausur 2 (23.12.2026) ----------
  ['tf1-zell', 'Welche Aufgaben hat die Niere, und was folgt jeweils beim Nierenversagen?', ['Kalium ausscheiden → Hyperkaliämie, Rhythmusstörungen', 'Wasser regeln → Ödeme, Lungenödem', 'Säure ausscheiden → Azidose, Kussmaul-Atmung', 'Abfallstoffe → Urämie', 'Renin, Erythropoetin → Blutdruck, Blutarmut'], 'Retten – Notfallsanitäter, Kap. 33.5.1'],
  ['tf1-anat', 'Warum atmet ein Patient mit Querschnitt an der unteren Halswirbelsäule nur noch mit dem Bauch?', ['Zwerchfell: N. phrenicus aus C3–C5, arbeitet noch', 'Zwischenrippenmuskeln: aus dem Brustmark, ausgefallen', 'Atmung flach, schwacher Hustenstoß', 'Schwellung nach oben → Atemstillstand droht'], 'Notfallsanitäter Heute, Kap. 31.7'],
  ['tf1-herz', 'Wie steuert der Körper bei einem Blutverlust gegen – in Sekunden und in Stunden?', ['Barorezeptoren melden den Druckabfall', 'Sekunden: Sympathikus, Adrenalin → Puls ↑, Zentralisation', 'Stunden: Renin-Angiotensin-Aldosteron-System, ADH → Salz und Wasser bleiben im Körper'], 'Retten – Notfallsanitäter, Kap. 24.2.3'],
  ['tf1-atm', 'Warum ist eine schnelle, flache Atmung schlechter als eine ruhige, tiefe?', ['pro Atemzug bleiben etwa 150 ml im Totraum', '500 ml × 14/min: 4,9 l/min erreichen die Lungenbläschen', '250 ml × 28/min: nur 2,8 l/min', 'das Atemminutenvolumen ist in beiden Fällen 7 l/min'], 'Notfallsanitäter Heute, Kap. 18.4'],
  ['tf1-atm', 'Atemantrieb?', ['zentral: CO₂ / pH im Liquor (stärkster Reiz)', 'peripher: Sauerstoffmangel (Glomus caroticum)', 'COPD: O₂ titrieren, Ziel-SpO₂ 88–92 %'], 'TF1']
);
