/* Krankheitsbild: Tiefe Venenthrombose (TVT) / akuter peripherer venöser Verschluss.
 * Quelle: Sources/Themenbloecke/A2_Gefaesse_TVT_Venoeser_Verschluss.pdf (Drive-Eingang 15.12.2026; Hauptteil + Teil A/B/C).
 * Karten: Teil A → b1–b6, Prüfungs-Check → b7–b8, Fall Frau M. 54 J. → c1–c8, Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Schmerzen S. 104–105, BPR Akuter arterieller Verschluss S. 120, BPR LAE S. 149–150; SAA Heparin S. 56,
 * Ibuprofen S. 57, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71). Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'tvt', gebiet: 'gefaesse', name: 'Tiefe Venenthrombose (TVT)', kurz: 'Virchow-Trias, Wells (TVT) ≠ Wells (LAE), Gehverbot, Bein leicht hoch – Heparin bei isolierter TVT nur durch den Notarzt',
  src: ['Kompendium Themenbloecke: A2_Gefaesse_TVT_Venoeser_Verschluss (Hauptteil + Fragen & Antworten)', 'SAA/BPR 2025: BPR Schmerzen S. 104–105, BPR Akuter arterieller Verschluss S. 120, BPR LAE S. 149–150, SAA Heparin S. 56, Ibuprofen S. 57, Morphin S. 62, Paracetamol S. 65, Sauerstoff S. 68, VEL S. 71'],
  pdf: ['A2_Gefaesse_TVT_Venoeser_Verschluss.pdf'],
  faelle: [],
  zahlen: [['Wells (TVT)', '≥ 2 Punkte = hohe Wahrscheinlichkeit (3-stufig ≥ 3)'], ['Umfangsdifferenz', '≥ 3 cm am Unterschenkel'], ['Heparin', 'isolierte TVT: nur Notarzt – NotSan nur LAE (Wells ≥ 5 + sPESI ≥ 1), ACS, art. Verschluss'], ['Lagerung', 'Bein leicht hoch, Gehverbot (art. Verschluss: tief)'], ['Phlegmasia coerulea dolens', 'Letalität ca. 10 %, mit Gangrän bis 50 %']],
  saa: [
    'Sauerstoff bei LAE: Flussdiagramm und Lösung B7 nennen „O₂ hochdosiert, 10–15 l/min über Maske mit Reservoir“. **BPR LAE:** **bedarfsgerechte** Sauerstoffgabe, Ziel nach **SAA Sauerstoff 92–96 %** (Hyperkapnierisiko 88–92 %); der Abschnitt 5 nennt zusätzlich 94–98 % – das ist der Zielwert des BPR Schlaganfall.',
    'Analgesie bei NRS 7 (Lösung B5): Das PDF gibt nur Morphin. **BPR Schmerzen:** ab NRS ≥ 3 zuerst **Paracetamol oder Ibuprofen**, bei weiter NRS ≥ 6 zusätzlich ein Opioid (nur bei NRS ≥ 9 darf das Opioid zuerst kommen). Ibuprofen ist vor 2 h schon genommen (SAA Ibuprofen: Kombination mit NSAR = Vorsicht, Zeitfenster beachten) → **Paracetamol 1.000 mg i.v.** (> 50 kgKG) als Basis, dann Morphin 2 mg fraktioniert (max. 10 mg).'
  ],
  info: {
    def: [
      'Akuter Verschluss einer **tiefen Vene** durch einen Thrombus, meist Bein- / Beckenvenen (Phlebothrombose), links häufiger; in rund der Hälfte V. femoralis. Häufig ab **> 60 J.** (1–2 / 100).',
      '**Virchow-Trias:** (1) **Stase** (Immobilisation, Flug-/Busreise, Herzinsuffizienz, VHF), (2) **Gefäßwandschaden** (OP, Trauma, ZVK, Varizen), (3) **Hyperkoagulabilität** (Tumor, Schwangerschaft, „Pille“, Exsikkose, AT-III-Mangel).',
      'Venöser Abstrom blockiert, arterieller Einstrom erhalten → **venöse Hypertonie** → Ödem, Ausschöpfungszyanose, Kollateralvenen; Fußpulse bleiben tastbar.',
      'Hauptgefahr: Thrombusablösung → **Lungenarterienembolie**. Maximalvariante **Phlegmasia coerulea dolens** (sekundäre arterielle Kompression, Schock; Letalität ~10 %, mit Gangrän bis 50 %).',
      'Kein eigener BPR für die isolierte TVT: BPR Basismaßnahmen, BPR Schmerzen, bei Komplikation BPR LAE bzw. BPR Akuter arterieller Verschluss.'
    ],
    anamnese: [
      'Reise / Bettruhe / Gips, **OP < 3 Monate**, frühere TVT / LAE, Tumor, Schwangerschaft, „Pille“ / Hormontherapie, Rauchen.',
      'Antikoagulanzien (DOAK / VKA), **HIT II**, Blutungs- und OP-Anamnese (Heparin-KI für den Notarzt vorbereiten).',
      'OPQRST: zunehmendes Spannungs- / Schweregefühl über Stunden–Tage; **besser bei Hochlagerung**, schlechter beim Stehen; Wade, Kniekehle, Oberschenkel, Leiste, Fußsohle.',
      '**Immer nach LAE-Zeichen fragen:** plötzliche Luftnot, atemabhängiger Thoraxschmerz, Synkope, Hämoptysen.',
      '**Wells (TVT):** je +1 (Tumor, Parese / Gips, Bettruhe ≥ 3 d / große OP < 3 Mon., Venendruckschmerz, ganzes Bein geschwollen, Unterschenkel ≥ 3 cm, einseitiges eindrückbares Ödem, Kollateralvenen, frühere TVT), **−2** alternative Diagnose ebenso wahrscheinlich; **≥ 2 = hoch**.'
    ],
    symptome: [
      '**Einseitige Schwellung** (Umfangsdifferenz **≥ 3 cm**), Schwere- und Spannungsgefühl, Wadenschmerz, Druckschmerz (auch Fußsohle).',
      '**Rötlich-livide, überwärmte Glanzhaut**, prall gefüllte oberflächliche Venen („**Pratt-Warnvenen**“ an der Schienbeinkante, Leiste).',
      '**Fußpulse tastbar**, Schmerzlinderung bei Hochlagerung; ggf. Tachykardie, leichte Temperaturerhöhung.',
      'Untersuchung im **Seitenvergleich**: Umfang, Farbe, Temperatur, Venenzeichnung, Pulse, Rekap, pDMS.',
      'Basismonitoring + **12-Kanal-EKG** (Rechtsherzbelastung als LAE-Hinweis: SIQIII, T-Negativierung V1–V3, RSB, Sinustachykardie).'
    ],
    dd: [
      '**Akuter arterieller Verschluss** (6 P: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration): blass, **kalt, pulslos**, leere Venen, Linderung bei **Tief**lagerung.',
      '**Phlegmasia coerulea dolens:** Bein massiv blauschwarz geschwollen, Spannungsblasen, sekundär pulslos, Schock.',
      'Bandscheibenvorfall / Ischialgie (dermatombezogen, keine Schwellung), chronische pAVK III/IV (schleichend, Ulzera).',
      'Weitere: Muskelfaserriss, rupturierte Baker-Zyste, Erysipel, Lymphödem, Herzinsuffizienz-Ödem (beidseits).'
    ],
    therapie: [
      '**Gehverbot**, nicht zur Trage laufen lassen; Oberkörper 30° hoch, **Bein leicht hochlagern** und weich polstern.',
      '**i.v.-Zugang** und RR-Manschette nur an einer **nicht betroffenen** Extremität.',
      'O₂ nur bei Hypoxie / Dyspnoe – Ziel nach **SAA 92–96 %** (COPD 88–92 %).',
      'BPR Schmerzen: NRS ≥ 3 **Paracetamol 1.000 mg i.v.** (> 50 kgKG) oder **Ibuprofen** (600 mg i.v. ab 18 J.); NRS ≥ 6 **Morphin 2 mg** fraktioniert alle 3–4 min, max. **10 mg**.',
      '**Heparin 5.000 I.E. i.v.** bei isolierter TVT **nur durch den Notarzt**; NotSan nur bei LAE (**Wells ≥ 5 UND sPESI ≥ 1**), ACS oder akutem arteriellem Verschluss.',
      'Schock / Phlegmasia / LAE: VEL > 12 J. 500–1.000 ml (bei LAE vorsichtig), NA.'
    ],
    redflags: [
      '**Plötzliche Dyspnoe, Thoraxschmerz, SpO₂-Abfall, Tachykardie, Synkope** → LAE (BPR LAE), oft beim Umlagern / Aufstehen.',
      '**Lagerungsverwechslung:** TVT leicht hoch – arterieller Verschluss **tief**.',
      '**Punktionsverbot** am betroffenen Bein; keine i.m.-Injektionen.',
      '**SAA-Heparin-Falle:** isolierte TVT ohne LAE-Kombination ist keine NotSan-Indikation; Wells (TVT) nie mit Wells (LAE) verwechseln.',
      'Betablocker maskieren die Tachykardie einer beginnenden LAE; Schwangere: hohes TVT- / LAE-Risiko, ab 20. SSW Linksseitenlage.',
      'Blauschwarzes, pralles Bein mit Schock = Phlegmasia coerulea dolens.'
    ],
    transport: [
      'Stabile isolierte TVT: schonender Transport **liegend** in eine Klinik mit Innerer Medizin / Gefäßchirurgie (**Duplexsonografie**, Antikoagulation).',
      'V. a. LAE oder Phlegmasia: Load-and-Go mit NA in einen Maximalversorger (CT-Angiographie, Gefäßchirurgie, Intensiv).',
      'NA-Indikation: V. a. LAE, Instabilität / Schock, Phlegmasia / arterielle Ischämie, Heparinbedarf bei isolierter TVT, nicht beherrschbare Schmerzen.',
      'Übergabe ISBAR: Seitenvergleich (cm), Pulse, Wells (TVT), Risikofaktoren, Antikoagulation, LAE-Zeichen, Zugang (Seite).'
    ]
  },
  voll: [
    { h: '1. Krankheitsbild, Erläuterungen & Pathophysiologie', t: [
      '**Definition:** Unter einem akuten peripheren venösen Gefäßverschluss versteht man die plötzlich auftretende partielle oder vollständige Verlegung einer Vene durch einen Blutpfropf (Thrombus). Betroffen sind überwiegend die tiefen Bein- oder Beckenvenen (Tiefe Venenthrombose, TVT; Phlebothrombose); Thrombosen an den oberen Extremitäten sind möglich, aber selten. Das linke Bein ist häufiger betroffen als das rechte. In rund der Hälfte der Fälle verlegt der Thrombus die V. femoralis, seltener die V. poplitea, Unterschenkelvenen oder die V. iliaca. Besonders bei älteren Menschen (> 60 Jahre) ist die TVT häufig (1–2 Fälle pro 100 Personen).',
      '**Ätiologie & Virchow-Trias (1856):** Die pathologische Thrombenbildung entsteht durch das Zusammenwirken dreier Faktoren: (1) Veränderungen der Blutströmung (Verlangsamung/Stase durch Bettlägerigkeit, Immobilisation, lange Flug-/Busreisen, Herzinsuffizienz, Vorhofflimmern), (2) Veränderungen der Gefäßwand / Endothelschaden (posttraumatisch, postoperativ, ZVK, lokale Entzündungen, altersbedingte Gefäßveränderungen, Varizen) und (3) Veränderungen der Bluteigenschaften / Hyperkoagulabilität (Gerinnungsstörungen wie AT-III-Mangel, Tumorerkrankungen/paraneoplastisches Syndrom, Schwangerschaft, orale Kontrazeptiva [„Pille“], Exsikkose).',
      '**Tiefgehende Pathophysiologie:** Am geschädigten Endothel bildet sich ein Fibrinnetz, in dem Erythrozyten, Leukozyten und Thrombozyten gebunden werden. Der Thrombus verlegt die Vene meist vollständig: Der venöse Abstrom zum Herzen ist vermindert oder aufgehoben, während der arterielle Einstrom zunächst erhalten bleibt. Durch den Rückstau steigt der intravasale Druck stark an (venöse Hypertonie). Flüssigkeit wird ins Interstitium abgepresst, was zum ausgeprägten Ödem (Volumenzunahme) führt. Durch Stase und lokale Hypoxie entsteht eine Ausschöpfungszyanose (rötlich-livide Haut). Bei inkomplettem oder länger bestehendem Verschluss bilden sich oberflächliche Umgehungskreisläufe (Kollateralvenen). Während der isolierte Venenverschluss an sich nicht unmittelbar tödlich ist, droht jederzeit die Ablösung von Thrombusanteilen und die Einschwemmung in die Lungenstrombahn (Lungenarterienembolie, LAE). Als Maximalvariante kann eine massive venöse Abflussblockade zur sekundären arteriellen Kompression und zum Schock führen (Phlegmasia coerulea dolens; Letalität ca. 10 %, bei Gangrän bis 50 %).'
    ] },
    { h: '2. Anamnese & Schemata (SAMPLER, OPQRST & Wells-Score TVT)', t: [
      '**SAMPLER-Anamnese (fokussiert):** S: Schwellung, Spannungs-/Schweregefühl, Schmerz, ggf. Dyspnoe/Thoraxschmerz (LAE!). A: Allergien (v. a. Heparin/HIT II, Analgetika). M: Orale Kontrazeptiva („Pille“), Hormontherapie, Antikoagulanzien (DOAK/VKA). P: Frühere TVT oder LAE, Tumorerkrankungen, Gerinnungsstörungen, Herzinsuffizienz, OPs in den letzten 12 Wochen / 3 Monaten. L: Letzte Mahlzeit (bei möglicher Intervention). E: Auslöser (längere Bettruhe, Flug-/Busreise, Trauma). R: Alter > 60 J., Immobilisation, Rauchen, Schwangerschaft.',
      '**OPQRST-Schema:** O: Akut bis subakut zunehmendes Spannungsgefühl/Schmerz. P: Schmerzlinderung bei Hochlagerung, Verstärkung beim Herabhängen/Belasten. Q: Dumpf, ziehend, drückend, Spannungsgefühl. R: Wade, Oberschenkel, Leiste oder Fußsohle. S: NRS-Erfassung (oft mäßig bis stark). T: Stunden bis Tage progredient.',
      '(Im PDF: Tabelle TVT-Wells-Kriterium (AWMF / Fachquellen) · Punkte.)',
      '• Aktive Tumorerkrankung +1 · Unterschenkelschwellung ≥ 3 cm Umfangsdifferenz +1',
      '• Ruhigstellung Bein (Verband) oder Parese +1 · Einseitiges (eindrückbares) Ödem am symptomatischen Bein +1',
      '• Bettruhe ≥ 3 Tage oder große OP < 3 Monate +1 · Prominente, nicht-variköse Kollateralvenen +1',
      '• Druckschmerz / Verhärtung entlang tiefer Venen +1 · Frühere dokumentierte TVT +1',
      '• Schwellung des gesamten Beines +1 · Alternative Diagnose mindestens ebenso wahrscheinlich −2',
      '**Auswertung Wells-Score (TVT) & Abgrenzung zu Wells (LAE):**',
      '• 2-stufig (klinischer Alltag): 0–1 Pkt. = niedrige Wahrscheinlichkeit | ≥ 2 Pkt. = hohe Wahrscheinlichkeit.',
      '• 3-stufig: ≤ 0 Pkt. = niedrig (~5 %) | 1–2 Pkt. = mittel (~17 %) | ≥ 3 Pkt. = hoch (~53 %).',
      '• **Prüfungswissen:** Den Wells-Score TVT niemals mit dem Wells-Score LAE (Original Wells I) verwechseln! Nur bei V. a. LAE greift die Kombination Wells (LAE) ≥ 5 + sPESI ≥ 1 nach BPR LAE (SAA/BPR 2025).'
    ] },
    { h: '3. Symptome & Diagnostik', t: [
      'Leitsymptome (immer im Seitenvergleich prüfen!): (1) Einseitige Schwellung (Ödem, Umfangsdifferenz > 3 cm zur Gegenseite), (2) Zunehmendes Schwere- und Spannungsgefühl, (3) Schmerzen in Wade/Oberschenkel bzw. Druckschmerz (inkl. Fußsohlendruckschmerz), (4) Rötlich-livide Verfärbung („zyanotische Glanzhaut“), (5) Überwärmte Haut (erhöhte Temperatur möglich), (6) Sichtbare, prall gefüllte oberflächliche Venen an der Schienbeinvorderkante („Pratt-Warnvenen“) oder Leistenregion, (7) Schmerzlinderung bei Hochlagerung, (8) Arterielle Pulse distal gut tastbar.',
      '**Begleitsymptome & Apparative/Klinische Diagnostik:** Tachykardie (auch schmerz-/stressbedingt), ggf. Sensibilitätsstörungen. Untersuchung nach <c>ABCDE & DMS: Seitenvergleichende Inspektion und Palpation (Umfang, Hautfarbe, Temperatur, Venenzeichnung, periphere Pulse, Rekapillarisierungszeit).',
      '**Basismonitoring:** AF, SpO₂, NIBP, HF, BZ, Temperatur. 12-Kanal-EKG: Obligat zum Ausschluss von Rechtsherzbelastungszeichen einer beginnenden LAE (SIQIII-Typ, T-Negativierungen V1–V3, RSB, Sinustachykardie).'
    ] },
    { h: '4. Differentialdiagnostik (Mimics & präklinische Abgrenzung)', t: [
      '(Im PDF: Tabelle Krankheitsbild (Mimic) · Unterscheidungsmerkmale zur TVT · Präklinische Abgrenzung.)',
      '• **Akuter peripherer arterieller Verschluss:** 6 P nach Pratt (Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration); Schmerzlinderung bei Tieflagerung. · Bein blass, eingefallen, eiskalt; Pulse distal fehlend (vs. TVT: geschwollen, warm, livide, Pulse tastbar, Hochlagerung lindert).',
      '• **Phlegmasia coerulea dolens:** Maximalvariante der TVT mit sekundärer arterieller Kompression und Schock. · Extremität massiv blauschwarz geschwollen, pralle Spannungsblasen, sekundär fehlende Pulse & Schockzeichen.',
      '• **Bandscheibenvorfall / Ischialgie:** Schmerzausstrahlung entlang eines Dermatoms; neurologische Ausfälle. · Keine Schwellung, keine livide Verfärbung, Haut normal temperiert, Pulse seitengleich kräftig.',
      '• **Chronische pAVK (Stadium III/IV):** Chronische Ruheschmerzen seit Wochen, atrophische Haut, trophische Ulzera. · Schleichender Verlauf in der Anamnese; fehlende akute Beinschwellung und fehlender akuter Beginn.'
    ] },
    { h: '5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '**Wichtiger SAA/BPR-2025-Grundsatz:** Für die isolierte TVT ist in den SAA/BPR 2025 kein eigener Behandlungspfad (BPR) dokumentiert. Das Handeln folgt dem BPR Basismaßnahmen, ggf. BPR Schmerzen und bei Komplikationen dem BPR Lungenarterienembolie bzw. BPR Arterieller Verschluss.',
      '**Basismaßnahmen:** Oberkörperhochlagerung 30°, betroffene Extremität mindestens horizontal bzw. leicht hochlagern und weich unterpolstern (Schmerzlinderung!). Immobilisation & Gehverbot: Patient nicht laufen lassen (Gefahr der Thrombusablösung → LAE; nachrangiger Lehrbuchhinweis Heute Kap. G: strenge Immobilisation unter adäquater Antikoagulation in der Klinik obsolet, präklinisch jedoch bis zur ärztlichen Abklärung strikt einhalten). Sauerstofftherapie (SAA Sauerstoff): Nur bei Begleiterkrankungen oder Hypoxie (Ziel-SpO₂ 94–98 % bzw. 92–96 %, bei COPD 88–92 %) [SAA Sauerstoff: Ziel 92–96 %]. Wärmeerhalt, Beruhigung, lückenloses Monitoring.',
      'Invasive Maßnahmen (SAA i.v.-Zugang): Periphervenöser i.v.-Zugang zwingend an einer NICHT betroffenen Extremität (Punktionsverbot am thrombosierten Bein/Arm!).',
      '(Im PDF: Tabelle Wirkstoff / SAA · Indikation (SAA/BPR 2025) · Absolute Kontraindikationen (NotSan) · Dosierung & Applikation · Wichtigste UAW.)',
      '• **Heparin (UFH) (SAA Heparin, S. 56):** SAA 2025 NotSan-Freigabe: ACS, LAE (Wells ≥ 5 + sPESI ≥ 1), akuter art. Verschluss. Isolierte TVT: Gabe durch Notarzt! · Unverträglichkeit, HIT II, aktive/erhöhte Blutungsgefahr, OP/Trauma/ZNS-/Augen-OP < 4 Wo., V. a. ICB/SAB/Apoplex, GI-/urogen. Blutung, Ulcus, Aortensyndrom, unkontroll. Hypertonie, therap. Antikoagulation. · 5.000 I.E. i.v. als Einmalbolus; keine Repetition (Altersbegrenzung entfällt). · Blutungsgefahr, allergische Reaktion, HIT.',
      '• **Morphin (SAA Morphin, S. 62 / BPR Schmerzen):** Starke Schmerzen (NRS ≥ 6) bei Versagen/Unzureichen von Basisanalgesie. · Überempfindlichkeit, schwere Bewusstseinsstörung (Sopor/Koma), Atemdepression, Alter < 21 kgKG (~6 J.). · 2 mg fraktioniert i.v. alle 3–4 min; Maximaldosis 10 mg (Ziel NRS ≤ 4). · Atemdepression, Hypotonie, Bradykardie, Übelkeit, Sedierung.',
      '• **Paracetamol / Ibuprofen (BPR Schmerzen, S. 104):** Mäßige Schmerzen (NRS ≥ 3) im Rahmen BPR Schmerzen. · Überempfindlichkeit; schwere Leber-/Niereninsuffizienz; bei Ibuprofen: GI-Ulkus, 3. Trimenon, Dehydratation [SAA Ibuprofen: KI Schwangerschaft generell, schwergradige Dehydratation; ACS, schwere Herzinsuffizienz NYHA IV]. · Gemäß SAA Paracetamol / Ibuprofen (Standarddosis) [SAA: Paracetamol > 50 kgKG 1.000 mg i.v. als Kurzinfusion; Ibuprofen 600 mg i.v. ab 18 J.]. · GI-Beschwerden, Leber-/Nierenbelastung, Allergie.',
      '• **Vollelektrolytlösung (VEL) (SAA VEL, S. 71):** Kreislaufinstabilität / Schock (z. B. Phlegmasia oder LAE-Begleitung). · Hypervolämie, Lungenödem, Niereninsuffizienz mit Oligo-/Anurie. · > 12 J.: 500–1.000 ml i.v. (bei LAE-Verdacht extrem vorsichtig!). · Hyperhydratation, Dilution.',
      '**Re-Evaluation & Verlaufsbeobachtung:** Vitalparameter (RR, HF, AF, SpO₂) alle 5–15 min prüfen. Nach Opioidgabe zwingend Atemfrequenz, SpO₂ und Vigilanz kontrollieren. Engmaschige pDMS-Kontrolle der betroffenen Extremität sowie permanente Beobachtung auf LAE-Warnzeichen (plötzliche Dyspnoe, Thoraxschmerz, Sättigungsabfall, Tachykardie, Hypotonie).'
    ] },
    { h: '6. Behandlungsablauf als Flussdiagramm (SAA/BPR 2025)', t: [
      '(Im PDF: Flussdiagramm; Start/Prozess, Entscheidung, Therapie/SAA, Red Flag/KI/NA, Anschluss/Transport.) Die Schritte:',
      '• **V. a. akuter peripherer venöser Verschluss (TVT)** → Ersteindruck & <c>ABCDE + Basismaßnahmen → Monitoring (RR, HF, SpO₂, AF, 12-Kanal-EKG) → SAMPLER / OPQRST + Seitenvergleich Beine.',
      '• **Hinweise auf LAE?** (Dyspnoe, Thoraxschmerz, Hypoxie, Schock) JA → Anschluss-BPR LAE (S. 149): O₂ hochdosiert [BPR LAE: bedarfsgerecht, Ziel 92–96 %], NA-Ruf, Wells ≥ 5 & sPESI ≥ 1 → 5.000 I.E. Heparin i.v.',
      '• NEIN → **Arterielle Ischämie / 6 P?** (pulslos, kalt, blass / Phlegmasia coerulea) JA → Anschluss-BPR Arterieller Verschluss: Tieflagerung! SAA Heparin 5.000 I.E. i.v. (KI prüfen), NA-Nachforderung.',
      '• NEIN → **Lagerung, Immobilisation & i.v.-Zugang:** Gehverbot! OK 30°, Bein leicht hoch / unterpolstert; SAA i.v.-Zugang an NICHT betroffener Extremität. CAVE / SAA-2025-Hinweis: Kein eigener BPR für isolierte TVT! Heparin i.v. bei isolierter TVT via NA.',
      '• **Starke Schmerzen (NRS ≥ 3 / ≥ 6) oder Schockzeichen?** JA → BPR Schmerzen / NA-Ruf: NRS ≥ 3 Paracetamol / Ibuprofen; NRS ≥ 6 Morphin 2 mg i.v. (max. 10).',
      '• **Re-Evaluation & Transport (ISBAR):** alle 5–15 min SpO₂, AF, HF, RR, pDMS, LAE-Zeichen; Zielklinik Innere / Gefäßchirurgie (Duplexsono).'
    ] },
    { h: '7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '**Besondere Patientengruppen:** Schwangere: Durch Hyperkoagulabilität und Uteruskompression der Beckenvenen/V. cava inferior deutlich erhöhtes TVT- und LAE-Risiko. Ab der 20. SSW strikte Linksseitenlagerung (15–30°) zur Vermeidung des Vena-cava-Kompressionssyndroms; Heparin laut SAA 2025 in der Schwangerschaft nur nach strenger Nutzen-/Risiko-Abwägung. Geriatrie/Multimorbide: Patienten > 60 Jahre stellen das Hauptkollektiv; häufig atypische Schmerzwahrnehmung, Immobilität und relevante Vormedikation (DOAK, VKA, Betablocker maskieren Tachykardie bei beginnender LAE!). Kinder: Hinweis: In den vorliegenden Quellen nicht dokumentiert (allgemein gelten pädiatrische Altersgrenzen der SAA-Medikamente).',
      '**NA-Nachforderung & Recht (§ 2a NotSanG / SAA 2025):** Zwingende NA-Nachforderung bei: (1) V. a. Lungenarterienembolie, (2) hämodynamischer Instabilität / Schock, (3) Phlegmasia coerulea dolens /arterieller Ischämie, (4) Notwendigkeit einer Heparingabe bei isolierter TVT (da kein eigener NotSan-BPR existiert) oder nicht beherrschbaren Schmerzen. Eigenverantwortlich nach § 2a NotSanG / SAA 2025 erfolgen Basismaßnahmen, Lagerung, Monitoring, 12-Kanal-EKG, i.v.-Zugang (Gegenseite), bedarfsgerechte O₂-Gabe sowie bei Erfüllung der jeweiligen BPR-Kriterien die Schmerztherapie bzw. das LAE-/Arterien-Protokoll.',
      '**RED FLAGS & TYPISCHE PRÜFUNGSFALLEN:**',
      '1. Mobilisationsverbot: Patienten niemals aufstehen oder laufen lassen – akute Gefahr der Thrombusablösung und fulminanten LAE!',
      '2. Lagerungsverwechslung: TVT = leicht hochlagern (lindert Stauungsschmerz) vs. Akuter arterieller Verschluss = tief lagern (erhöht Perfusionsdruck)!',
      '3. Punktionsverbot: Niemals i.v.-Zugang oder Blutdruckmanschette an der betroffenen Extremität anlegen.',
      '4. SAA-Heparin-Falle: Isolierte TVT ohne LAE (Wells ≥ 5 + sPESI ≥ 1) und ohne art. Verschluss ist keine eigenverantwortliche NotSan-Heparin-Indikation.'
    ] },
    { h: '8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Einsatztaktik & Zielklinik:** Bei stabiler isolierter TVT ruhiger, schonender Transport ohne Erschütterung in eine Klinik mit Innerer Medizin / Gefäßchirurgie (farbkodierte Duplexsonografie, Antikoagulation, Kompressionstherapie). Bei V. a. LAE oder Phlegmasia coerulea dolens: Load-and-Go in einen Maximalversorger mit CT-Angiographie, Gefäßchirurgie und Intensivstation.',
      '**Muster-Übergabe (ISBAR):**',
      '**I:** NotSan Müller, RTW 1/83-1, wir übergeben Frau K., 67 Jahre.',
      '**S:** Dringender Verdacht auf tiefe Beinvenenthrombose (TVT) links ohne klinische Hinweise auf LAE.',
      '**B:** Seit gestern progrediente Unterschenkelschwellung und Spannungsschmerz nach 10-stündiger Busreise. Keine Antikoagulation, keine Vor-OPs.',
      '**A:** Linker Unterschenkel +4 cm Umfangsdifferenz, überwärmt, livide Glanzhaut, Fußpulse kräftig tastbar, 12-Kanal-EKG ohne Rechtsherzzeichen, SpO₂ 97 %, RR 135/80 mmHg, HF 88/min. Maßnahmen: Ruhigstellung, leichte Hochlagerung, i.v.-Zugang rechter Arm.',
      '**R:** Übernahme zur Duplexsonografie und Einleitung einer therapeutischen Antikoagulation.'
    ] },
    { h: '9. Fachlicher Prüfungs-Check & verwendete Quellen', t: [
      '1. Pathophysiologie & Lagerung: Warum führt eine Hochlagerung der betroffenen Extremität bei einer TVT zur Schmerzlinderung, während dieselbe Maßnahme bei einem akuten peripheren arteriellen Verschluss zu einer lebens- bzw. extremitätenbedrohlichen Verschlechterung der Ischämie führt?',
      '2. SAA/BPR-2025-Kompetenz & Pharmakologie: Warum darf der Notfallsanitäter bei einer isolierten TVT ohne Hinweise auf eine Lungenarterienembolie nach SAA/BPR 2025 kein Heparin (5.000 I.E. i.v.) eigenverantwortlich verabreichen, obwohl Heparin pathophysiologisch im venösen System wirkt und in der Klinik Standardtherapie ist?',
      '**Verwendete Quellen**',
      '• SAA/BPR 2025 (6-Länder-AG der ÄLRD, Stand: 30.04.2025): SAA i.v.-Zugang (S. 21), SAA Heparin (S. 56), SAA Morphin (S. 62), SAA Sauerstoff (S. 68), SAA VEL (S. 71), BPR Basismaßnahmen (S. 73–76), BPR Schmerzen (S. 104–105), BPR Akuter arterieller Verschluss (S. 120), BPR Lungenarterienembolie (S. 149–150).',
      '• Notfallmedizinische Schemata & Scores Gesamtübersicht (SAA/BPR 2025): Abschnitt 8: Wells-Score (LAE & TVT, S. 8–9), Phlegmasia coerulea dolens & Abgrenzung (S. 9, 11–12).',
      '• Notfallsanitäter – Retten Kap. 6 (Thieme): Kap. 24.17 Akuter peripherer venöser Gefäßverschluss (S. 661–662) & Virchow-Trias (Abb. 24.2).',
      '• **Prüfungswissen Notfallsanitäter (Elsevier):** Kap. 3.1.10 Akuter venöser Gefäßverschluss (S. 81–82).',
      '• Notfallsanitäter Heute Kap. G (Elsevier): Kap. 27.3.3 Venöser Gefäßverschluss / tiefe Venenthrombose (S. 674).'
    ] }
  ],
  faelle_kurz: {
    c1: 'Frau M., 54 J., 72 kg, gestern **11-h-Langstreckenflug**, kombinierte „Pille“, Raucherin (15 Zig./d); seit heute Morgen zunehmende Schmerzen linke Wade / Kniekehle (**NRS 7**), Ibuprofen 400 mg p.o. ohne Wirkung. AF 16, SpO₂ 97 %, HF 96, RR 145/85, GCS 15. Linker Unterschenkel **+4,5 cm**, überwärmt, rötlich-livide Glanzhaut, Kollateralvenen, Venendruckschmerz Wade / Fußsohle, **Fußpulse kräftig**. **Twist beim Umlagern:** stechender atemabhängiger Thoraxschmerz rechts, Luftnot, AF 28, **SpO₂ 87 %**, **HF 118**, RR 105/70, EKG **SIQIII** + T-Negativierung V1–V3.'
  },
  karten: [
    { n: 'b1', typ: 'Warum-Frage', q: 'Erkläre mit Virchow-Trias und Druckverhältnissen, warum das Bein bei TVT warm, rötlich-livide und geschwollen ist, die Fußpulse tastbar bleiben und Hochlagerung lindert – anders als beim arteriellen Verschluss.',
      a: ['**Virchow:** Stase, Gefäßwandschaden, Hyperkoagulabilität.',
        'Venöser Abstrom blockiert, **arterieller Einstrom erhalten** → venöse Hypertonie → Ödem; langsame Passage → Ausschöpfungszyanose (livide, warm), Kollateralvenen; Pulse tastbar.',
        '**Hochlagerung** senkt den hydrostatischen Venendruck → weniger Dehnungsschmerz.',
        'Arterieller Verschluss: Hochlagerung senkt den Rest-Perfusionsdruck → Ischämie ↑ → dort **Tieflagerung**.'],
      lang: [
        '**Virchow-Trias:** Thromben entstehen durch (1) Stase/verlangsamten Blutfluss (Immobilisation, Flugreise, Herzinsuffizienz), (2) Gefäßwandschaden (OP, Trauma, ZVK, CVI) und (3) Hyperkoagulabilität (Tumoren, Schwangerschaft, orale Kontrazeptiva, Rauchen).',
        '**Hämodynamik:** Der Thrombus verlegt den venösen Abstrom, während der arterielle Einstrom erhalten bleibt. Folge sind ein starker Druckanstieg (venöse Hypertonie), Abpressen von Flüssigkeit ins Interstitium (Ödem, Schwellung > 3 cm) und verlangsamte Kapillarpassage mit erhöhter O₂-Ausschöpfung (Ausschöpfungszyanose: rötlich-livide, überwärmte Glanzhaut; Kollateralvenen wie Pratt-Warnvenen). Die Fußpulse bleiben tastbar, da die Arterien offen sind.',
        '**Lagerungseffekt:** Leichte Hochlagerung nutzt die Schwerkraft zur Unterstützung des venösen Rückstroms, senkt den hydrostatischen Venendruck und lindert den Dehnungsschmerz. Beim akuten arteriellen Verschluss würde Hochlagerung den ohnehin kritischen Perfusionsdruck weiter senken und die Ischämie verschlimmern (dort zwingend Tieflagerung!).'
      ] },
    { n: 'b2', typ: 'Theorie', q: 'Grenze Wells (TVT) und Wells (LAE) nach Punkten und Cut-off (TVT zwei- und dreistufig) ab – und warum darf der NotSan bei isolierter TVT kein Heparin geben?',
      a: ['**Wells (TVT):** 9 Kriterien je +1, alternative Diagnose ebenso wahrscheinlich −2; **≥ 2 = hoch** (3-stufig: ≤ 0 niedrig, 1–2 mittel, ≥ 3 hoch).',
        '**Wells (LAE):** TVT-Zeichen 3, alternative Diagnose unwahrscheinlicher 3, frühere TVT / LAE 1,5, OP / Immobilisation 1,5, HF > 100 1,5, Tumor 1, Hämoptyse 1; **≥ 5 = wahrscheinlich**.',
        'SAA Heparin für NotSan nur bei **ACS, LAE, akutem arteriellem Verschluss** – kein BPR für isolierte TVT → Heparin durch den Notarzt.',
        'LAE: **Wells ≥ 5 UND sPESI ≥ 1**.'],
      lang: [
        '**Wells-Score (TVT):** 9 Kriterien je +1 Pkt. (Tumor, Verband/Parese, Bettruhe ≥ 3 d/OP < 3 Mon., Venendruckschmerz, ganzes Bein geschwollen, US ≥ 3 cm, einseitiges Ödem, Kollateralvenen, frühere TVT) und -2 Pkt. (alternative Diagnose mindestens ebenso wahrscheinlich). Cut-offs: 2-stufig ≥ 2 Pkt. hoch (0–1 niedrig); 3-stufig ≤ 0 niedrig, 1–2 mittel, ≥ 3 hoch.',
        '**Wells-Score (LAE, Wells I):** Gewichtete Punkte: TVT-Zeichen (3,0), alt. DD unwahrscheinlicher (3,0), frühere TVT/LAE (1,5), OP/Immob. < 4 Wo. (1,5), HF > 100/min (1,5), Tumor (1,0), Hämoptyse (1,0). Cut-off: ≥ 5 Pkt. = LAE wahrscheinlich.',
        '**SAA/BPR 2025 Begründung:** Für die isolierte TVT existiert kein eigener BPR; SAA Heparin (5.000 I.E. i.v.) ist für NotSan ausschließlich bei ACS, LAE und akutem arteriellem Verschluss freigegeben (bei isolierter TVT erfolgt Heparin durch den NA). Bei V. a. LAE greift zwingend die Kombinationspflicht: Wells-Score (LAE) ≥ 5 UND sPESI ≥ 1 (erhöhtes 30-Tage-Mortalitätsrisiko 10,5 %).'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Grenze akute TVT, akuten arteriellen Verschluss und Phlegmasia coerulea dolens nach Haut, Pulsen, Venen und Lagerung ab – mit Letalität der Phlegmasia.',
      a: ['**TVT:** warm, rötlich-livide Glanzhaut, **Pulse tastbar**, Venen prall, Hochlagerung lindert.',
        '**Arterieller Verschluss (6 P):** blass, eiskalt, **pulslos**, leere Venen, Tieflagerung lindert.',
        '**Phlegmasia coerulea dolens:** massiv blauschwarz, Spannungsblasen, sekundär pulslos, Schock; Letalität **~10 %**, mit Gangrän **bis 50 %**.'],
      lang: [
        '• **Akute TVT:** Haut überwärmt, rötlich-livide Glanzhaut; Fußpulse tastbar; Venen prall gefüllt (Pratt-Warnvenen); Schmerzlinderung bei Hochlagerung.',
        '• Akuter arterieller Verschluss (6 P nach Pratt): Pain, Pallor (blass, eiskalt, scharfe Temperaturgrenze), Pulselessness (Pulse fehlend), Paresthesia, Paralysis, Prostration; Venen eingefallen („leere Venen“); Schmerzlinderung bei Tieflagerung.',
        '• Phlegmasia coerulea dolens (Maximalvariante der TVT): Massive venöse Abflussblockade mit sekundärer arterieller Kompression → Extremität massiv blauschwarz geschwollen, pralle Spannungsblasen, sekundär fehlende Pulse und Schock. Letalität: ca. 10 %, bei Gangrän bis 50 %.'
      ] },
    { n: 'b4', typ: 'Warum-Frage', q: 'Warum legst du bei V. a. TVT Zugang und Blutdruckmanschette an die nicht betroffene Extremität, und welche sechs absoluten KI hat Heparin nach SAA?',
      a: ['Betroffene Seite: venöse Stase, Hämatom- / Infektionsgefahr, Thromboseverschleppung; die Manschette kann den Thrombus mobilisieren und verstärkt Schmerzen.',
        'KI: Unverträglichkeit, bekannte **HIT**, erhöhte Blutungsgefahr, **große OP / Trauma / ZNS- oder Augen-OP < 4 Wochen**, akute zerebrovaskuläre Erkrankung (ICB, SAB, Apoplex), GI- / urogenitale Blutung, Ulcus, **akutes Aortensyndrom**, unkontrollierbare Hypertonie, therapeutische Antikoagulation (außer BPR ACS).'],
      lang: [
        '**Zugang/RR-Messung auf Gegenseite:** Ein i.v.-Zugang am thrombosierten Bein (oder betroffenen Arm) ist wegen venöser Stase, gestörter Resorption, Hämatom-/Infektionsgefahr und Thromboseverschleppung kontraindiziert. Eine RR-Manschette komprimiert gestaute Gefäße, verstärkt Schmerzen und kann einen Thrombus mechanisch mobilisieren.',
        '**Absolute Kontraindikationen SAA Heparin (Auswahl ≥ 6):** (1) Unverträglichkeit, (2) bekannte HIT II, (3) erhöhte Blutungsgefahr (schwere Leber-/hochgradige Niereninsuffizienz, schwere Thrombozytopenie), (4) große OP/schweres Trauma/ZNS- oder Augen-OP < 4 Wochen, (5) akute zerebrovaskuläre Erkrankung (ICB, SAB, Apoplex), (6) GI-/urogenitale Blutung oder aktuelles Ulcus ventriculi/duodeni, (7) akutes Aortensyndrom, (8) unkontrollierbare schwergradige Hypertonie, (9) therapeutische Vor-Antikoagulation (Ausnahme: BPR ACS).'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'Warum haben Schwangere ein erhöhtes TVT-Risiko, und welche Fallstricke gibt es bei geriatrischen Patienten und unter Betablockern oder Antikoagulanzien?',
      a: ['Schwangere erfüllen alle drei Virchow-Faktoren: Uterus komprimiert V. cava / Beckenvenen (Stase), mehr Gerinnungsfaktoren, Venendilatation / Geburtstrauma; Heparin nur nach Nutzen-Risiko-Abwägung (SAA: Vorsicht).',
        'Geriatrie: maskierte Schmerzen (Polyneuropathie, Demenz), vorbestehende Ödeme → strenger Seitenvergleich.',
        '**Betablocker** verschleiern die Tachykardie einer beginnenden LAE (Wells / sPESI); **therapeutische Antikoagulation** = KI für NotSan-Heparin (außer ACS).'],
      lang: [
        '• **Schwangere:** Erfüllen alle drei Faktoren der Virchow-Trias: (1) Kompression der V. cava inferior / Beckenvenen durch den wachsenden Uterus (Stase), (2) hormonell bedingte Zunahme von Gerinnungsfaktoren (Hyperkoagulabilität), (3) venöse Gefäßdilatation / Geburtstrauma (Gefäßwand). Cave: Heparin in der Schwangerschaft unter strenger Nutzen-Risiko-Abwägung (NA-Entscheidung).',
        '• **Geriatrie/Multimorbide:** Häufig atypische oder maskierte Schmerzen (Polyneuropathie, Demenz); vorbestehende Beinödeme (Herzinsuffizienz/CVI) erschweren die Blickdiagnose (strenger Seitenvergleich!).',
        '• **Vormedikation:** Betablocker können eine kompensatorische Tachykardie bei beginnender LAE verschleiern (Prüfungsfalle bei Wells/sPESI!). Therapeutische Antikoagulanzien (DOAK/VKA) sind bei Heparin-Gabe (außer ACS) eine absolute KI für NotSan.'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Nenne die vier Voraussetzungen für eigenverantwortliches Handeln nach § 2a NotSanG und die Situationen, in denen du bei TVT zwingend den Notarzt nachforderst.',
      a: ['§ 2a: in der Ausbildung erlernt, sicher beherrscht, erforderlich zur Abwendung von Lebensgefahr / wesentlichen Folgeschäden, **kein Notarzt rechtzeitig** verfügbar.',
        'NA bei TVT: **V. a. LAE**, Instabilität / Schock, **Phlegmasia coerulea dolens**, nicht beherrschbare Schmerzen, **Heparinbedarf bei isolierter TVT**.'],
      lang: [
        '**4 kumulative Voraussetzungen § 2a NotSanG:** (1) Maßnahme in der Ausbildung erlernt, (2) Maßnahme sicher beherrscht, (3) erforderlich zur Abwendung von Lebensgefahr oder wesentlichen Folgeschäden, (4) kein Notarzt rechtzeitig vor Ort.',
        '**Zwingende NA-Indikation bei TVT:** Verdacht auf Lungenarterienembolie (LAE), hämodynamische Instabilität /Schock, Phlegmasia coerulea dolens, stärkste Schmerzen mit BtM-Bedarf (wenn nicht eigenverantwortlich abgedeckt) sowie Indikationsstellung zur Heparingabe bei isolierter TVT ohne LAE/art. Verschluss.'
      ] },
    { n: 'b7', typ: 'Warum-Frage', q: 'Wie wirkt Heparin (UFH), und warum löst es einen bestehenden Thrombus nicht auf?',
      a: ['Bindet an **Antithrombin III** und beschleunigt die Hemmung von **Thrombin (IIa)** und **Faktor Xa** (~1.000-fach).',
        'Verhindert Fibrinneubildung und Thrombuswachstum; die Auflösung leisten erst körpereigene Fibrinolyse, Lyse oder Thrombektomie.'],
      lang: [
        'Heparin (UFH) bindet allosterisch an Antithrombin III (AT III) und beschleunigt die Inaktivierung von Thrombin (IIa) und Faktor Xa um das ca. 1.000-Fache. Es verhindert damit die Neubildung von Fibrin und das Thrombuswachstum, löst den bestehenden Thrombus aber nicht aktiv auf (dies erfolgt erst durch die körpereigene Fibrinolyse oder klinische Lyse/Thrombektomie). Nach SAA Heparin 2025 ist die eigenverantwortliche Gabe (5.000 I.E. i.v.) durch NotSan auf unmittelbar lebens- oder extremitätenbedrohliche Indikationen beschränkt (ACS, LAE mit Wells ≥ 5 & sPESI ≥ 1, akuter arterieller Verschluss); bei einer isolierten TVT ohne diese Komplikationen bleibt die Antikoagulation dem Arzt vorbehalten.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Beurteile Frau M. (54 J.) nach <c>ABCDE vor dem Twist: Wie kritisch ist sie, und welche taktische Sofortmaßnahme ordnest du an?',
      a: ['Initial nicht kritisch: A frei, B suffizient (AF 16, SpO₂ 97 %), C stabil (HF 96, RR 145/85, Rekap < 2 s), D GCS 15; E: linkes Bein +4,5 cm, warm, livide, NRS 7.',
        '**Striktes Geh- und Mobilisationsverbot** – nicht zur Trage laufen lassen (Muskelpumpe kann den frischen Thrombus lösen → LAE).'],
      lang: [
        'Initial ist Frau M. potenziell nicht kritisch / kreislaufstabil: <c> keine Blutung, A frei, B suffizient (AF 16/min, SpO₂ 97 %, Lunge frei), C stabil (HF 96/min SR, RR 145/85 mmHg, Rekap < 2 s), D GCS 15, E einseitige Beinschwellung links (+4,5 cm, überwärmt, glänzend, Kollateralvenen, Schmerz NRS 7).',
        '**Erste taktische Sofortmaßnahme:** Striktes Geh- und Mobilisationsverbot! Patientin keinesfalls aufstehen oder zur Trage laufen lassen (Muskelpumpe und Blutdruckschwankungen können den frischen Thrombus lösen → tödliche LAE).'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche Virchow-Faktoren hat Frau M. (54 J.), und was fragst du vor einer möglichen Antikoagulation noch ab?',
      a: ['**Stase:** 11-h-Flug im Sitzen. **Hyperkoagulabilität:** „Pille“ + Rauchen.',
        'Vor Heparin: aktive Blutung, Ulkus, **HIT**, OP / Trauma / ZNS- / Augen-OP < 4 Wochen, Schlaganfall / ICB, Leber- / Nierenerkrankung, **mögliche Schwangerschaft**.'],
      lang: [
        'Virchow-Trias bei Frau M.: (1) Stase/Verlangsamung: 11-stündiger Langstreckenflug gestern (Immobilisation im Sitzen); (2) Hyperkoagulabilität: Kombination aus oraler Kontrazeption („Pille“) und Rauchen (15 Zig./d).',
        '**Zwingende Zusatzfragen vor Antikoagulation:** Aktive/innere Blutungen, Magen-Darm-Ulzera, bekannte HIT II, OP/schweres Trauma/ZNS-/Augen-OP in den letzten 4 Wochen, Schlaganfall/ICB-Anamnese, Leber-/Nierenerkrankungen, Schwangerschaftsmöglichkeit.'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Berechne für Frau M. (54 J.) den Wells-Score (TVT) Punkt für Punkt und interpretiere ihn zwei- und dreistufig.',
      a: ['Venendruckschmerz +1, Unterschenkel ≥ 3 cm (+4,5) +1, einseitiges Ödem +1, Kollateralvenen +1, keine gleich wahrscheinliche Alternative 0 → **4 Punkte**.',
        'Zweistufig ≥ 2 = **hoch**; dreistufig ≥ 3 = **hoch** (~53 %).'],
      lang: [
        '• Druckschmerz entlang der tiefen Venen (Wade/Fußsohle): +1 Pkt.',
        '• Unterschenkelschwellung ≥ 3 cm Umfangsdifferenz (+4,5 cm): +1 Pkt.',
        '• **Einseitiges Ödem am symptomatischen Bein:** +1 Pkt.',
        '• Prominente, nicht-variköse oberflächliche Kollateralvenen: +1 Pkt.',
        '• Alternative Diagnose mindestens ebenso wahrscheinlich (-2 Pkt.): 0 Pkt. (keine andere Diagnose wahrscheinlicher)',
        '**Gesamtscore:** 4 Punkte. Interpretation: Hohe klinische Wahrscheinlichkeit für eine TVT (2-stufig: ≥ 2 Pkt. hoch; 3-stufig: ≥ 3 Pkt. hoch, ca. 53 % Nachweiswahrscheinlichkeit).'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Wie lautet deine Arbeitsdiagnose bei Frau M. (54 J.), und woran schließt du einen arteriellen Verschluss aus?',
      a: ['**Akute TVT links.**',
        'Gegen arteriellen Verschluss: Bein **warm, livide, geschwollen**, **Fußpulse kräftig**, Venen prall (Kollateralen), Hochlagerung lindert – arteriell wäre es blass, kalt, pulslos mit leeren Venen.'],
      lang: [
        '**Arbeitsdiagnose:** Akute tiefe Beinvenenthrombose (TVT) links.',
        '**Sichere Abgrenzung zum akuten arteriellen Verschluss:** Bei Frau M. ist das Bein überwärmt, rötlich-livide und geschwollen, die Fußpulse sind kräftig tastbar, die Venen sind prall gefüllt (Kollateralen) und Hochlagerung lindert den Schmerz. Beim arteriellen Verschluss wäre das Bein blass/eiskalt, pulslos, die Venen eingefallen („leere Venen“) und Hochlagerung würde die Schmerzen massiv verstärken.'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Welche Lagerung, O₂-Therapie und welchen Zugangsort wählst du bei Frau M. (54 J.), und wie behandelst du NRS 7 nach BPR Schmerzen, wenn sie vor 2 h Ibuprofen 400 mg genommen hat?',
      a: ['OK 30°, linkes Bein **leicht hoch** und gepolstert, Immobilisation; **kein O₂** bei SpO₂ 97 % ohne Dyspnoe; Zugang am **Arm**, keine Manschette am linken Bein.',
        'Kein weiteres Ibuprofen (NSAR-Zeitfenster); NRS ≥ 3 → **Paracetamol 1.000 mg i.v.** (BPR Schmerzen).',
        'NRS ≥ 6 → **Morphin 2 mg** fraktioniert alle 3–4 min, max. **10 mg**; AF / SpO₂ / Vigilanz überwachen.'],
      lang: [
        '**Lagerung:** Oberkörper 30° hoch, linkes Bein leicht hochgelagert und weich unterpolstert, Immobilisation.',
        '**O₂-Gabe:** Initial keine Routine-O₂-Gabe bei SpO₂ 97 % und fehlender Dyspnoe. Zugang: Peripherer i.v.-Zugang zwingend am Arm (nicht am betroffenen Bein; auch keine RR-Manschette dort).',
        '**Analgesie (NRS 7, BPR Schmerzen 2025):** Ibuprofen wurde bereits vor 2 Std. eingenommen (Mindestabstand > 6 Std. beachten → kein weiteres Ibuprofen!) [SAA Ibuprofen: Kombination mit NSAR = Vorsicht, Zeitfenster beachten; BPR Schmerzen: bei NRS ≥ 3 zuerst Paracetamol oder Ibuprofen → hier Paracetamol 1.000 mg i.v. (> 50 kgKG) als Kurzinfusion]. Bei NRS ≥ 6 (hier NRS 7) nach Ausschluss von KI (GCS 15, keine Atemdepression, > 21 kgKG): Morphin 2 mg fraktioniert langsam i.v. alle 3–4 min bis NRS ≤ 3/4 (Maximaldosis 10 mg), ggf. begleitend Antiemetikum und zwingend SpO₂-/AF-Überwachung.'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'Twist beim Umlagern: Welcher Notfall liegt bei Frau M. (54 J.) vor? Berechne Wells (LAE) und sPESI Punkt für Punkt.',
      a: ['**Akute LAE** durch Thrombusablösung.',
        '**Wells (LAE):** TVT-Zeichen 3 + alternative Diagnose unwahrscheinlicher 3 + HF > 100 (118) 1,5 = **7,5** (≥ 5).',
        '**sPESI:** HF ≥ 110 +1, SpO₂ < 90 % (87 %) +1; Alter, Krebs, RRsys (105), Herz- / Lungenerkrankung 0 = **2** (≥ 1).'],
      lang: [
        '**Eingetretener Notfall:** Akute Lungenarterienembolie (LAE) durch Thrombusablösung aus der linken Beinvene.',
        '**Wells-Score (LAE, Wells I):** Klinische Zeichen einer TVT (+3,0) + Alternative Diagnose unwahrscheinlicher (+3,0) + HF > 100/min (118/min: +1,5) = 7,5 Punkte (≥ 5 Pkt. → LAE wahrscheinlich). sPESI-Score: Alter > 80 J. (0) + Krebs (0) + HF ≥ 110/min (118/min → +1) + RRsyst < 100 mmHg (105 mmHg → 0) + SpO₂ < 90 % (87 % → +1) + chron. Herz-/Lungenerkrankung (0) = 2 Punkte (≥ 1 Pkt. → erhöhtes 30-Tage-Mortalitätsrisiko ca. 10,5 %).'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Darfst du Frau M. (54 J.) jetzt eigenverantwortlich Heparin geben, und welche weiteren Sofortmaßnahmen leitest du ein?',
      a: ['**Ja:** Wells (LAE) 7,5 ≥ 5 **und** sPESI 2 ≥ 1; nach KI-Prüfung **5.000 I.E. Heparin i.v.**, keine Repetition (BPR LAE).',
        '**O₂ bedarfsgerecht** (BPR LAE), Ziel 92–96 %; OK 30–45° hoch (bei Schock flach), absolute Ruhe.',
        '**Sofort Notarzt** (Rechtsherzbelastung im EKG, drohende Dekompensation, Lysebereitschaft).'],
      lang: [
        '**Heparin-Gabe durch NotSan:** JA! Beide Kriterien der Kombinationspflicht sind erfüllt: Wells (LAE) = 7,5 (≥ 5) UND sPESI = 2 (≥ 1). Nach Ausschluss aller absoluten KI (keine Blutung, keine OP/Trauma < 4 Wo., keine HIT II, kein Aortensyndrom, keine Vor-Antikoagulation) erfolgt die einmalige Gabe von 5.000 I.E. Heparin i.v. als Bolus (keine Repetition; Wechsel in Anschluss-BPR LAE S. 149).',
        '**Weitere Sofortmaßnahmen:** (1) Hochdosierte O₂-Gabe (10–15 l/min über Maske mit Reservoir; durchbricht Euler-Liljestrand-Vasokonstriktion) [BPR LAE: bedarfsgerechte O₂-Gabe, Ziel nach SAA Sauerstoff 92–96 %], (2) Oberkörper 30–45° hochlagern (bei RR 105/70 mmHg stabil; bei Schock flach), (3) absolute Ruhe, (4) sofortige Notarzt-Nachforderung (EKG zeigt akute Rechtsherzbelastung SIQIII / T-Negativierung V1–V3; drohende Dekompensation/Lysebereitschaft).'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Was überwachst du nach den Maßnahmen bei Frau M. (54 J.), welches Transportziel wählst du, und wie lautet deine ISBAR-Übergabe?',
      a: ['Kontinuierlich RR, HF, EKG, SpO₂, AF, **etCO₂**, GCS (alle 5 min); keine i.m.-Injektionen.',
        'Maximalversorger mit **24/7-CT-Angiographie**, Intensivstation, Schockraum (Voranmeldung).',
        'ISBAR: V. a. LAE als Komplikation einer TVT links; Flug, Pille, Rauchen; Wells (TVT) 4, Wells (LAE) 7,5, sPESI 2; Werte unter O₂, Heparin 5.000 I.E., Morphin; Empfehlung CT-Angio.'],
      lang: [
        '**Re-Evaluation:** Kontinuierliches Monitoring (RR, HF, EKG, SpO₂, AF, Kapnometrie/etCO2, GCS) alle 5 min; keine i.m.-Injektionen.',
        '**Transportziel:** Klinik der Maximalversorgung mit Intensivstation, 24/7-CT-Angiographie und Schockraum (Voranmeldung).',
        '**ISBAR-Musterübergabe:**',
        '**I:** NotSan [Name], RTW 1/83-1, Übergabe Frau M., 54 Jahre.',
        '**S:** V. a. akute Lungenarterienembolie als Komplikation einer frischen TVT links.',
        '**B:** Gestern 11-h-Langstreckenflug, orale Kontrazeption, Raucherin. Initial TVT links (Wells TVT 4 Pkt.); beim Umlagern akute Dyspnoe und rechts-thorakaler Schmerz. Wells LAE 7,5 Pkt., sPESI 2 Pkt.',
        '**A/R:** Unter 15 l O₂ SpO₂ 94 % (initial 87 %), HF 112/min (EKG: SIQIII, T-Neg. V1–V3), RR 105/70 mmHg, Lunge frei.',
        '**Therapie:** 5.000 I.E. Heparin i.v., 4 mg Morphin i.v. (NRS 7→3). Empfehlung: Schockraum / CT-Angiographie.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'TVT: Nenne die Leitsymptome und den entscheidenden Untersuchungsbefund im Seitenvergleich.',
      a: ['Einseitige Schwellung **≥ 3 cm**, Schwere- / Spannungsgefühl, Wadenschmerz, Druckschmerz (auch Fußsohle).',
        'Rötlich-livide, **warme** Glanzhaut, Pratt-Warnvenen / Kollateralen.',
        '**Fußpulse tastbar**, Linderung bei Hochlagerung.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'TVT: Welche Differenzialdiagnosen grenzt du am geschwollenen oder schmerzenden Bein ab?',
      a: ['**Akuter arterieller Verschluss** (6 P, kalt, pulslos).',
        '**Phlegmasia coerulea dolens** (blauschwarz, Schock).',
        'Ischialgie, pAVK III/IV, Muskelfaserriss, Baker-Zyste, Erysipel, beidseitige Ödeme (Herzinsuffizienz).'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'TVT beim Erwachsenen: Welche Maßnahmen und Medikamente nach SAA/BPR – und wer gibt Heparin?',
      a: ['**Gehverbot**, OK 30°, Bein leicht hoch; Zugang an der **Gegenseite**; O₂ nur bei Hypoxie (92–96 %).',
        'BPR Schmerzen: NRS ≥ 3 **Paracetamol 1.000 mg i.v.** oder Ibuprofen; NRS ≥ 6 **Morphin 2 mg** fraktioniert, max. 10 mg.',
        'Isolierte TVT: **Heparin nur Notarzt**; NotSan 5.000 I.E. nur bei LAE (Wells ≥ 5 + sPESI ≥ 1), ACS, arteriellem Verschluss.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'TVT: Woran erkennst du eine LAE als Komplikation, und was ist richtig bei Lagerung des Beins (hoch oder tief), Zugang / Manschette, Gehen zur Trage und Heparin durch den NotSan?',
      a: ['**LAE-Zeichen:** plötzliche Dyspnoe, Thoraxschmerz, SpO₂-Abfall, Tachykardie, Synkope.',
        'Bein **leicht hoch** (arterieller Verschluss: tief); Zugang / Manschette nur an der **Gegenseite**; **Gehverbot**, Tragetransport.',
        'Isolierte TVT: **kein NotSan-Heparin** (Notarzt); Betablocker maskieren die Tachykardie einer LAE.'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'TVT: Ab welcher Umfangsdifferenz am Unterschenkel gibt es den Wells-Punkt, wie viel Heparin gibt der NotSan bei LAE nach SAA (inklusive Repetitionsregel), und was ist die gefürchtete Maximalvariante mit Schock?',
      a: ['Unterschenkel **≥ 3 cm** Umfangsdifferenz.',
        'Heparin **5.000 I.E. i.v.**, **keine Repetition** (nur bei Wells ≥ 5 UND sPESI ≥ 1).',
        '**Phlegmasia coerulea dolens** (Letalität ~10 %, mit Gangrän bis 50 %).'] }
  ]
});
