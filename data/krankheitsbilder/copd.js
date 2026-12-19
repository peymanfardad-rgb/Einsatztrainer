/* Krankheitsbild: COPD & akute Exazerbation (AECOPD) – Block 1 (Grunderkrankung, AECOPD) + Block 2 (Eskalation, Beatmung, besondere Gruppen).
 * Quellen: Sources/Themenbloecke/A2_Resp_COPD_AECOPD.pdf (Block 1) und A2_Resp_AECOPD_Eskalation.pdf (Block 2), Drive-Eingang 15.12.2026; je Hauptteil + Teil A/B/C.
 * Karten: Block 1 Teil A → b1–b6, Fall Herr M. 69 J. → c1–c10; Block 2 Teil A → d1–d5 (A1 = b2, A7 = b6 zusammengeführt), Fall Herr W. 72 J. → e1–e10; Kurzabfragen k1–k5.
 * Geprüft gegen SAA/BPR 2025 (BPR Bronchialobstruktion S. 123–124, BPR LAE S. 149–150, SAA CPAP/NIV S. 28, SAA Sauerstoff S. 68, Salbutamol S. 67,
 * Ipratropiumbromid S. 58, Prednisolon S. 66, Esketamin S. 50, Glyceroltrinitrat S. 55, Thoraxentlastungspunktion). Format: data/krankheitsbilder/_index.js */
window.ET_KB.push({
  id: 'copd', gebiet: 'resp', name: 'COPD & akute Exazerbation (AECOPD)', kurz: 'SpO₂ 88–92 %, Salbutamol 2,5 mg → Ipratropium 0,5 mg → Prednisolon 80 mg, NIV PEEP 3 / PS 5, CO₂-Narkose, Auto-PEEP',
  src: ['Kompendium Themenbloecke: A2_Resp_COPD_AECOPD (Block 1) und A2_Resp_AECOPD_Eskalation (Block 2), je Hauptteil + Fragen & Antworten', 'SAA/BPR 2025: BPR Bronchialobstruktion S. 123–124, BPR LAE S. 149–150, SAA CPAP/NIV S. 28, SAA Sauerstoff S. 68, Salbutamol S. 67, Ipratropiumbromid S. 58, Prednisolon S. 66, Esketamin S. 50'],
  pdf: ['A2_Resp_COPD_AECOPD.pdf', 'A2_Resp_AECOPD_Eskalation.pdf'],
  faelle: ['copd'],
  zahlen: [['Ziel-SpO₂ COPD / ACOS', '88–92 % (SAA Sauerstoff, Hyperkapnierisiko)'], ['Salbutamol (> 12 J.)', '2,5 mg inh., 1× Rep. nach 10 min'], ['Ipratropium (> 12 J.)', '0,5 mg inh.; KI Engwinkelglaukom'], ['Prednisolon (> 12 J.)', '80 mg i.v. früh'], ['NIV-Start (BPR)', 'FiO₂ 0,4–1,0, PEEP 3, PS 5 → PS 8–12, PEEP 5–7 mbar'], ['Beatmung (NA)', 'PCV, AF 6–10/min, I:E 1:3–1:4, VT 4–6 ml/kg']],
  saa: [
    'Rechtsgrundlage: beide Blöcke nennen „§ 4 Abs. 2 Nr. 1c NotSanG“ – die eigenständige Durchführung heilkundlicher Maßnahmen bis zum Eintreffen des Notarztes steht in **§ 4 Abs. 2 Nr. 2c** NotSanG (mit § 2a).',
    'LAE als Differenzialdiagnose: die Kompendien nennen „hochdosiert O₂“. **BPR LAE:** **bedarfsgerechte** Sauerstoffgabe, Ziel nach SAA Sauerstoff (bei Hyperkapnierisiko / COPD **88–92 %**).',
    'Block 2, Lösung A5 nennt für Ipratropium „cGMP runter“ – richtig ist (wie Block 1): M₃-Blockade → kein Gq / PLC → **IP₃ / Ca²⁺ ↓**. Prednisolon „Latenz 10–30 min“ (Block 1) – SAA: unspezifische frühe Effekte nach **10–20 min**, genomisch 30–60 min.'
  ],
  info: {
    def: [
      '**COPD:** persistierende, meist progrediente Atemwegsobstruktion, auch nach Bronchodilatatoren / Steroiden **nicht vollständig reversibel** (Abgrenzung zum Asthma); Grundlage chronisch-obstruktive Bronchitis und / oder **Lungenemphysem**.',
      '**AECOPD:** akute Verschlechterung über die Tagesschwankung hinaus (meist ≥ 2 Tage), die eine Therapieänderung erfordert; Auslöser in ~**50 %** bakterielle Infekte, dann virale Infekte, Kälte, Luftschadstoffe.',
      'Ursache der COPD in ~**80 %** Rauchen; sonst Stäube / Noxen, Alpha-1-Antitrypsinmangel.',
      'Patho: Trias Bronchospasmus, Ödem, Hyper- / Dyskrinie → exspiratorischer Bronchiolenkollaps, **Air-Trapping**; Emphysem → V/Q-Mismatch, Hypoxämie + Hyperkapnie (Globalinsuffizienz).',
      'Euler-Liljestrand → pulmonale Hypertonie → **Cor pulmonale** (Halsvenenstauung, Beinödeme). Pink Puffer (Emphysem, rosig, pCO₂ normal) vs. Blue Bloater (Bronchitis, zyanotisch, früh Cor pulmonale).',
      '**CO₂-Narkose** durch unkritische O₂-Gabe: Euler-Liljestrand aufgehoben (V/Q ↓), **Haldane-Effekt**, gedämpfter hypoxischer Atemantrieb.'
    ],
    anamnese: [
      'Bekannte COPD (GOLD-Stadium), **LTOT** (wie viel l/min?), **Heim-NIV**, letzte Exazerbation / Klinik / Intubation.',
      'Infektzeichen: Fieber, **eitriges (gelb-grünes) Sputum**; schleichend über Tage (Infekt) vs. perakut (LAE, Pneumothorax).',
      'Eigenmedikation: Hübe SABA heute, LAMA / LABA / ICS, **Betablocker** (schwächt Salbutamol), Antikoagulanzien.',
      'KI-Abfrage: **Engwinkelglaukom** (Ipratropium!), symptomatische Tachykardie / Tachyarrhythmie, Überempfindlichkeit.',
      'Komorbiditäten (KHK, Herzinsuffizienz, VHF – kardiales Lungenödem als Trigger), Patientenverfügung bei GOLD IV.'
    ],
    symptome: [
      'Ruhedyspnoe bis Orthopnoe, Sprechdyspnoe, **AF > 20–25**, verlängertes Exspirium, Giemen / Brummen, **produktiver Husten**, Kutschersitz, **spontane Lippenbremse**, Zyanose.',
      'Fassthorax, Uhrglasnägel / Trommelschlegelfinger, gestaute Halsvenen, Beinödeme (Cor pulmonale), Tachykardie / TAA, Fieber.',
      '**Drohende Erschöpfung:** AF > 35 oder beginnender Abfall, paradoxe Atmung, Agitation / Somnolenz, etCO₂ ↑.',
      '**Versagen:** Sopor / Koma (CO₂-Narkose), **Silent Chest**, Bradypnoe, Tachykardie → **Bradykardie**.',
      'Diagnostik: Auskultation im **Seitenvergleich** (einseitig still = Pneumothorax), SpO₂ (LTOT-Ausgangswert), Temperatur, BZ, 12-Kanal-EKG (P-pulmonale, Rechtstyp, RSB, TAA), etCO₂ (Haifischflosse; unterschätzt PaCO₂).',
      '**NEWS2 mit SpO₂-Skala 2:** 88–92 % = 0 Pkt., unter O₂ 93–94 % = 1, 95–96 % = 2, ≥ 97 % = 3; O₂-Gabe + 2 Pkt.'
    ],
    dd: [
      '**Asthma bronchiale:** jünger, Intervalle, Allergie, reversibel → gleicher BPR, aber Ziel-SpO₂ **> 92 %** (ACOS 88–92 %).',
      '**Kardiales Lungenödem:** feuchte Rasselgeräusche, schaumiges Sputum, Hypertonie → CPAP, Glyceroltrinitrat (RRsys ≥ 100), Furosemid; häufiger AECOPD-Trigger.',
      '**LAE:** perakut, **freie Lunge**, atemabhängiger Schmerz, TVT-Zeichen, SIQIII.',
      '**Spontan- / Spannungspneumothorax:** Bulla-Ruptur, einseitig still, hypersonor → **keine NIV**, bei Schock Nadeldekompression (> 8 cm).',
      '**Pneumonie / Sepsis:** Fieber, einseitige Rasselgeräusche, qSOFA / NEWS2 (Skala 2); oft gleichzeitig Auslöser.',
      'Atemwegsverlegung / Aspiration: Stridor, Beginn beim Essen → keine NIV.'
    ],
    therapie: [
      'Kutschersitz, **Lippenbremse**, Talk down, **nicht laufen lassen** (Tragestuhl); Monitoring inkl. etCO₂.',
      '**O₂ titriert** (z. B. 2–4 l/min Nasenbrille bzw. LTOT-Rate + 1–2 l/min), Ziel **SpO₂ 88–92 %** – Hypoxie trotzdem behandeln, nie O₂ vorenthalten.',
      'Keine symptomatische Tachykardie: **Salbutamol 2,5 mg** vernebelt (1× Repetition nach 10 min).',
      'Keine Besserung: **Ipratropium 0,5 mg** vernebelt (Repetition nach 30 min; **nicht bei Engwinkelglaukom**).',
      'i.v.-Zugang (VEL nur zum Offenhalten) + **Prednisolon 80 mg i.v.** früh.',
      'Erschöpfung / Hyperkapnie: nach 10-for-10 **NIV** (BPR: FiO₂ 0,4–1,0, **PEEP 3, PS 5 mbar** → PS 8–12, PEEP 5–7); Abbruch bei Erschöpfung, RR < 90, Bewusstseinstrübung, Intoleranz, Erbrechen.',
      'NA: Reproterol 0,09 mg i.v., MgSO₄ 2 g i.v., RSI mit Esketamin; Beatmung **PCV, AF 6–10, I:E 1:3–1:4, VT 4–6 ml/kg**.'
    ],
    redflags: [
      'Vigilanzminderung unter O₂ = **CO₂-Narkose** (O₂ auf 88–92 % herunter titrieren, nicht abdrehen).',
      '**Silent Chest**, Tachykardie → **Bradykardie** = präfinal, Reanimationsbereitschaft.',
      'Vor CPAP / NIV **Pneumothorax ausschließen** (Emphysembullae!).',
      '**Auto-PEEP** nach Intubation (RR-Sturz, Pmax-Alarm, Halsvenenstauung) → **Disconnection** 20–30 s + Thoraxkompression; DD Spannungspneu.',
      'Plötzlicher etCO₂-Abfall unter Beatmung = HZV-Einbruch, nicht Hyperventilation.',
      'Engwinkelglaukom übersehen → kein Ipratropium; NEWS2 mit Skala 1 statt Skala 2 berechnet.'
    ],
    transport: [
      'Stabilisierung vor Ort (Sitzen, Inhalation, titrierter O₂, ggf. NIV im RTW), Tragetransport.',
      'Jede behandelte AECOPD in die Klinik (BGA, Röntgen, Antibiose); Ziel: internistische Intensivstation, Pneumologie, Beatmungs- / Weaningkapazität.',
      'NIV-Versagen, CO₂-Narkose, Intubation: Voranmeldung **nicht-traumatologischer Schockraum**.',
      'NA: fehlendes Ansprechen, schwere Hypoxie, Vigilanzminderung, NIV-Indikation, symptomatische Tachykardie, Rechtsherzschock, Intubation.',
      'Heimbeatmung: Gerät (Akku ≥ 1 h), Zubehör, Ersatzkanüle mitnehmen; Übergabe inkl. O₂-Vorgeschichte (z. B. Angehörige 8 l/min).'
    ]
  },
  voll: [
    { h: 'Block 1 · 1. Krankheitsbild, Erläuterungen & Pathophysiologie', t: [
      '**Definition COPD (BPR Bronchialobstruktion 2025 / GOLD):** Die chronisch-obstruktive Lungenerkrankung (COPD) ist eine häufige, vermeidbare und behandelbare chronische Lungenerkrankung. Sie ist charakterisiert durch eine persistierende, überwiegend progrediente Atemwegsobstruktion, die auch nach Gabe von Bronchodilatatoren oder Glukokortikoiden nicht vollständig reversibel ist (Abgrenzung zum Asthma bronchiale). Sie entsteht auf dem Boden einer chronisch-obstruktiven Bronchitis (COB) und/oder eines Lungenemphysems.',
      '**Definition Akute Exazerbation (AECOPD):** Eine akute, über die normalen Tagesschwankungen hinausgehende Verschlechterung der respiratorischen Symptomatik (meist über mindestens 2 Tage), die eine Intensivierung oder Änderung der Medikation erfordert. Klinische Schweregrade: leicht (nur SABA), mittelschwer (SABA + Antibiotika/orale Steroide), schwer (stationäre Therapie).',
      '**Ätiologie:** Hauptursache der Grunderkrankung ist in ca. 80 % der Fälle das Tabakrauchen (inkl. Passivrauchen). Weitere Ursachen sind berufliche/umweltbedingte inhalative Noxen (Stäube, Chemikalien, Smog), rezidivierende Atemwegsinfekte in der Kindheit sowie genetisch der Alpha-1-Antitrypsinmangel (Protease-Inhibitor-Mangel). Auslöser einer AECOPD sind in rund 50 % bakterielle Atemwegsinfekte (oder Vermehrung residenter Keime), an zweiter Stelle virale Infekte (z. B. Influenza, Coronaviren), gefolgt von feuchtkalter Witterung, Luftschadstoffen und bronchokonstriktorischen Medikamenten.',
      '**Tiefgehende Pathophysiologie:** Langjährige Noxenexposition führt zum chronischen Umbau des Bronchialepithels mit Zilienverlust (gestörte mukoziliäre Clearance), Schleimhautödem, Hypertrophie der glatten Muskulatur und Hyper-/Dyskrinie (COPD-/Asthma-Trias). Der Atemwegswiderstand steigt nach dem Hagen-Poiseuille-Gesetz massiv an. Durch Bindegewebsumbau und Verlust elastischer Fasern kollabieren die kleinen Bronchiolen bei der forcierten Exspiration (exspiratorische Flusslimitierung /Ventilmechanismus). Es resultieren Air-Trapping, Anstieg von Residualvolumen und Totalkapazität bei sinkender Vitalkapazität. Parallel zerstören Proteasen die Alveolarwände, sodass funktionslose Lufträume (Lungenemphysem / Bullae) entstehen. Die Diffusionsfläche schrumpft, es entsteht ein Ventilations-Perfusions-Mismatch (V/Q-Mismatch) mit chronischer Hypoxämie und Hyperkapnie (respiratorische Globalinsuffizienz). Über die hypoxische pulmonale Vasokonstriktion (Euler-Liljestrand-Mechanismus) steigt der pulmonalarterielle Druck (pulmonale Hypertonie), was langfristig zur Rechtsherzhypertrophie und Dekompensation (chronisches Cor pulmonale) führt.',
      '(Im PDF: Tabelle Konstitutionstyp · Pathophysiologischer Schwerpunkt · Klinisches Erscheinungsbild & Blutgase.)',
      '• **Pink Puffer (Emphysemtyp):** Destruktion der Alveolarwände (Emphysem) steht im Vordergrund; hohe Atemarbeit hält Gasaustausch lange aufrecht. · Kachektisch / untergewichtig, schwere Dyspnoe, trockener Husten, Einsatz der Atemhilfsmuskulatur, rosige Haut (in Ruhe keine Zyanose), pO₂ leicht erniedrigt, pCO₂ meist normal.',
      '• **Blue Bloater (Bronchitistyp):** Schwere Bronchialobstruktion mit Hypersekretion und V/Q-Mismatch führt früh zu Shunt-Durchblutung und Globalinsuffizienz. · Gedrungener / übergewichtiger Habitus, ausgeprägte Zyanose, produktiver Husten, geringere subjektive Dyspnoe, früh Cor pulmonale mit Beinödemen, ausgeprägte Hypoxämie & Hyperkapnie.'
    ] },
    { h: 'Block 1 · 2. Anamnese & Schemata', t: [
      '**SAMPLER-Anamnese (fokussiert; bei schwerer Sprechdyspnoe Fremdanamnese über Angehörige!):**',
      '• **S (Symptome):** Zunehmende Ruhe-/Belastungsdyspnoe, verändertes Sputum (Menge, Farbe: gelb-grün/eitrig = Infekt), Fieber, Ödeme.',
      '• **A (Allergien):** Medikamentenallergien (z. B. Salbutamol, Atropin/Ipratropium, Prednisolon).',
      '• **M (Medikamente):** Dauer-/Bedarfsmedikation (SABA/LABA, LAMA, ICS), Heimsauerstofftherapie (LTOT: wie viel l/min?), bereits erfolgte Selbstmedikation (oft Überdosierung eigener Sprays -> Tachykardie!).',
      '• **P (Patientengeschichte):** Bekannte COPD (GOLD-Stadium?), letzte Exazerbation/Klinikaufenthalt, KHK/Herzinsuffizienz, Nikotinabusus (Pack Years).',
      '• **L (Letzte Nahrungsaufnahme):** Relevant für ggf. erforderliche NIV oder Notfallnarkose (Aspirationsrisiko).',
      '• **E (Ereignis):** Schleichende Verschlechterung über Tage (Infekt) vs. perakuter Beginn (DD LAE, Pneumothorax).',
      '• **R (Risikofaktoren):** Rauchen, Kälte/Smog, Immunsuppression, fehlende Influenza-/Pneumokokkenimpfung.',
      '**OPQRST & Relevante Schemata/Scores:** Bei Thoraxschmerz Abgrenzung atemabhängig (Pleuritis, LAE, Pneu) vs. retrosternal drückend (ACS). <c>ABCDE zeigt führendes B-Problem (Obstruktion, Hypoxie) und ggf. C-Problem (Rechtsherzdekompensation). IPPA(F)-Schema: Inspektion (Kutschersitz, Fassthorax, Zyanose, Beinödeme, Uhrglasnägel/Trommelschlegelfinger), Perkussion (hypersonor bei Emphysem/Pneu), Auskultation (Giemen, Brummen, Silent Chest). GOLD-Stadien (spirometrisch nach FEV1): I (≥ 80 % Soll), II (50–79 %), III (30–49 %), IV (< 30 %); Risikogruppen A–D nach Exazerbationen und mMRC/CAT.',
      'NEWS2-Score (SpO₂-Skala 2 bei Hyperkapnie-Risiko!): Bei COPD wird zwingend Skala 2 angewendet: 88–92 % unter O₂ = 0 Punkte, 93–94 % unter O₂ = 1 Pkt., 95–96 % = 2 Pkt., ≥ 97 % unter O₂ = 3 Punkte!'
    ] },
    { h: 'Block 1 · 3. Symptome & Diagnostik', t: [
      '**Leitsymptome:** Progrediente Ruhedyspnoe bis Orthopnoe, Sprechdyspnoe, Tachypnoe (> 20–25/min), produktiver Husten (weißlich-zäh oder gelb-grün eitrig bei Infekt), verlängertes Exspirium, Einsatz der Atemhilfsmuskulatur (Kutschersitz, Torwarthaltung, spontane Lippenbremse), Zyanose und Angst/Unruhe.',
      '**Begleitsymptome:** Fassthorax mit verstrichenen Zwischenrippenräumen, Zeichen des chronischen/akuten Cor pulmonale (gestaute Halsvenen, periphere Beinödeme), Tachykardie oder Tachyarrhythmia absoluta (TAA), Fieber bei Infektexazerbation, Vigilanzminderung bis Sopor/Koma bei zunehmender Hyperkapnie (CO₂-Narkose).',
      '**Klinische & apparative Diagnostik:** (1) Auskultation im Seitenvergleich (Pflicht): Verlängertes Exspirium mit trockenen Nebengeräuschen (Giemen, Pfeifen, Brummen); abgeschwächtes Atemgeräusch bis Silent Chest bei schwerster Obstruktion; einseitig fehlendes AG spricht gegen AECOPD und für Pneumothorax! (2) Vitalparameter & SpO₂: AF exakt auszählen, SpO₂ häufig < 88 % (Ausgangswert bei LTOT erfragen), Temperaturmessung (Fieber > 38 °C = Infekthinweis), BZ-Messung (DD Vigilanzminderung).',
      '**(3) 12-Kanal-EKG:** Ausschluss ACS/Myokardischämie; typisch bei COPD/Cor pulmonale: P-pulmonale, Rechtslagetyp, Rechtsschenkelblock, TAA. (4) Kapnographie/-metrie (etCO₂): Zeigt bei Obstruktion typische Haifischflossen-Kurve (ansteigendes Plateau); Cave: Bei schwerer COPD weicht das etCO₂ krankheitsbedingt deutlich vom arteriellen PaCO₂ ab (großer arterio-endexspiratorischer Gradient!).'
    ] },
    { h: 'Block 1 · 4. Differentialdiagnostik (Abgrenzung & Mimics)', t: [
      '(Im PDF: Tabelle Krankheitsbild (Mimic) · Typische Unterscheidungsmerkmale zur AECOPD · Präklinische Konsequenz (SAA/BPR 2025).)',
      '• **Asthma bronchiale:** Erstdiagnose meist Kindheit/Jugend; anfallsartige Dyspnoe mit beschwerdefreien Intervallen; vollständig reversible Obstruktion; meist Allergieanamnese, kein Rauchen/Emphysem. · Gleicher BPR Bronchialobstruktion, aber Ziel-SpO₂ > 92 % statt 88–92 %! (Bei Mischbild ACOS Ziel 88–92 % beachten).',
      '• **Kardiales Lungenödem (Asthma cardiale):** Feuchte, grobblasige Rasselgeräusche (basal aufsteigend bis Distanzbrodeln), oft schaumiges Sputum, Orthopnoe, meist Hypertonie oder ACS/KHK in Anamnese. · BPR Kardiales Lungenödem: Herzbettlagerung, CPAP (PEEP 5 mbar), Glyceroltrinitrat s.l. (RR ≥ 100), Furosemid 20 mg i.v. Keine Betamimetika!',
      '• **Lungenarterienembolie (LAE):** Perakuter Beginn aus voller Gesundheit, atemabhängiger Thoraxschmerz, auskultatorisch freie Lunge trotz schwerster Dyspnoe/Hypoxie, TVT-Zeichen, SIQIII im EKG. · BPR LAE: Hochdosiert O₂ [BPR LAE: O₂ bedarfsgerecht, bei Hyperkapnierisiko Ziel 88–92 %], Wells- & sPESI-Score; bei Wells ≥ 5 UND sPESI ≥ 1: 5.000 I.E. Heparin i.v.',
      '• **Spontan-/Spannungspneumothorax:** Plötzlicher einseitiger Stechschmerz (auch Ruptur einer Emphysembulla bei COPD!), einseitig fehlendes Atemgeräusch, hypersonorer Klopfschall, Schock/Halsvenenstauung. · Kein CPAP/NIV (konvertiert zum Spannungspneu!). Bei Spannungspneu sofortige Nadelentlastung (> 8 cm) nach SAA!',
      '• **Pneumonie:** Hohes Fieber, Schüttelfrost, lokalisiertes/einseitiges fein- bis grobblasiges Rasseln; kann jedoch als Infektauslöser einer AECOPD gleichzeitig vorliegen. · Sepsis-Screening (qSOFA / NEWS2 Skala 2); bei Spastik zusätzlich BPR Bronchialobstruktion.'
    ] },
    { h: 'Block 1 · 5. Therapie, Medikamente & Re-Evaluation (Vorrang SAA/BPR 2025)', t: [
      '**Basismaßnahmen:** Atemerleichternde Sitzlagerung (Kutschersitz / Torwarthaltung; bei Somnolenz 30°-OK-Hochlagerung; bei Bewusstlosigkeit Flachlagerung & Atemwegssicherung). Anleitung zur Lippenbremse (erzeugt endogenen PEEP und verhindert Bronchiolenkollaps) und ruhige Patientenführung (Talk down zur Senkung des O₂-Verbrauchs). Kontinuierliches Monitoring (AF, SpO₂, NIBP, EKG, ggf. etCO₂).',
      'Sauerstofftherapie (SAA Sauerstoff / BPR Bronchialobstruktion 2025): Bei Patienten mit Hyperkapnie-Risiko (COPD) erfolgt eine angepasste, titrierende O₂-Gabe (initial z. B. 2–4 l/min über Nasenbrille bzw. +1–2 l/min über eingestellter LTOT-Rate; Vernebelung bei Bedarf mit 6–8 l/min unter engmaschiger Vigilanzkontrolle). Verbindlicher Zielbereich: SpO₂ 88–92 %. Wichtig: Eine Hypoxämie muss dennoch behoben werden – niemals aus Angst vor CO₂-Retention Sauerstoff bei schwerer Hypoxie vorenthalten!',
      '**Invasive Maßnahmen:** Anlage eines sicheren periphervenösen Zugangs (SAA i.v.-Zugang) ohne Zeitverzug für die Inhalation; VEL nur zum Offenhalten (bei Cor pulmonale / Rechtsherzbelastung keine Volumenschwemme!). Bei fehlendem Ansprechen und Erschöpfung frühzeitige Einleitung einer nichtinvasiven Beatmung (SAA CPAP/NIV, Details in Block 2).',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025) · Indikation & Mechanismus · Absolute Kontraindikationen (NotSan) · Dosierung & Applikation (SAA 2025) · UAW & Kollisionshinweis.)',
      '• **Salbutamol (SAA S. 67):** Bronchialobstruktion (COPD/Asthma); kurzwirksamer β₂-Agonist → cAMP ↑ → Bronchospasmolyse. · Überempfindlichkeit; symptomatische Tachykardie / Tachyarrhythmie; Alter < 4 Jahre. · > 12 J.: 2,5 mg inhalativ über Verneblermaske (4–12 J.: 1,25 mg); einmalige Repetition nach 10 min möglich. · Tachykardie, HRST, Tremor, Unruhe, Hypokaliämie. Kollision: Lehrbuch oft 5 mg; SAA 2025 strikt 2,5 mg!',
      '• **Ipratropiumbromid (SAA S. 58):** Bronchialobstruktion; Parasympatholytikum (M-Rezeptor-Antagonist) → hemmt vagalen Bronchospasmus & Sekretion. · Überempfindlichkeit (auch Atropin); symptomatische Tachykardie / Tachyarrhythmie; Engwinkelglaukom; Alter < 6 Jahre. · > 12 J.: 0,5 mg (500 µg) inhalativ (6–12 J.: 0,25 mg); Repetition nach 30 min möglich; Augenschutz (fester Maskensitz!). · Mundtrockenheit, Mydriasis / Glaukomanfall bei Augenkontakt, Tachykardie. Synergismus mit Salbutamol.',
      '• **Prednisolon (SAA S. 66):** Bronchialobstruktion; Glukokortikoid → hemmt Entzündung, reduziert Schleimhautödem, steigert β₂-Rezeptor-Sensibilität. · Überempfindlichkeit (im vitalen Notfall keine absoluten KI; Schwangerschaft Nutzen-Risiko). · > 12 J.: 80 mg i.v. (≤ 12 J.: 2 mg/kg i.v. max. 80 mg oder 100 mg rektal). · Hyperglykämie. Wirkeintritt verzögert (10–30 min) [SAA: unspezifische frühe Effekte nach 10–20 min] → früh geben! Kollision: Lehrbuch oft 100 mg; SAA 2025 strikt 80 mg!',
      '• **Sauerstoff (SAA S. 68):** Hypoxämie bei COPD / Hyperkapnie-Risiko. · Keine (strenge Indikations- und Zielwertbeachtung). · Nasenbrille (< 5 l/min) oder Maske (≥ 5 l/min); Ziel-SpO₂ strikt 88–92 %. · Bei Überdosierung: CO₂-Narkose (Details Block 2), Resorptionsatelektasen.',
      '**Re-Evaluation:** Kontinuierliche Überwachung von Atemfrequenz, Atemarbeit (Einsatz Hilfsmuskulatur), SpO₂ (Ziel 88–92 %), Herzfrequenz/EKG (Achtung bei Tachyarrhythmie unter β₂-Mimetika), Blutdruck und insbesondere Vigilanz (GCS/AVPU) unter O₂-Gabe.'
    ] },
    { h: 'Block 1 · 6. Behandlungsablauf als Flussdiagramm (BPR Bronchialobstruktion 2025)', t: [
      '(Im PDF: Abb. 1 – Prüfungsverbindlicher Ablauf bei AECOPD nach BPR Bronchialobstruktion; Legende: Start / Prozess · Entscheidung · SAA / Medikament · Warnhinweis / KI / NA.) Die Schritte:',
      '• **START: BPR Bronchialobstruktion** (V.a. AECOPD / Dyspnoe) → <c>ABCDE, Kutschersitz, Lippenbremse, Ruhe; V.a. COPD: angepasste O₂-Gabe (2–4 l/min), Ziel-SpO₂ strikt 88–92 % (Cave: CO₂-Narkose!); Anschluss-BPR: Basismaßnahmen / Dyspnoe.',
      '• **Symptomatische Tachykardie / TAA?** JA → KEIN Salbutamol / Ipratropium! (absolute Kontraindikation nach SAA), Notarzt nachfordern / Basistherapie. NEIN → SAA Salbutamol 2,5 mg inhalativ (Verneblermaske 6–8 l/min; Wdh. nach 10 min).',
      '• **Ausreichende Besserung?** JA → Re-Evaluation & Monitoring, Transport ZNA / Pneumologie. NEIN → SAA Ipratropiumbromid 0,5 mg inh. (Augenschutz!); SAA i.v.-Zugang + SAA Prednisolon 80 mg i.v.',
      '• **Keine Besserung / Erschöpfung?** → CPAP / NIV erwägen; Eskalation: 10-for-10 Time-Out → SAA NIV (FiO₂ 0,4–1,0 / PEEP 3 / PS 5); NA-Ruf, Voranmeldung ICU / ZNA.'
    ] },
    { h: 'Block 1 · 7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **Geriatrie & Multimorbidität:** Hauefiges Mischbild aus Asthma und COPD (ACOS) sowie kardiale Komorbiditäten (KHK, Herzinsuffizienz, Vorhofflimmern). Vormedikation mit Betablockern kann β₂-Mimetika abschwächen; umgekehrt sind unselektive Betablocker bei Spastik riskant. Bei akuter Dekompensation stets kardiales Lungenödem als Trigger einer AECOPD prüfen!',
      '• NA-Nachforderung & Recht (§ 2a / § 4 Abs. 2 Nr. 1c NotSanG) [richtig: § 4 Abs. 2 Nr. 2c NotSanG]: Zwingende NA-Nachforderung bei fehlendem Ansprechen auf inhalative Therapie, schwerer Hypoxie, Vigilanzminderung (V.a. CO₂-Narkose), NIV-Indikation/Erschöpfung, symptomatischer Tachykardie (SAA-Kontraindikation für Salbutamol/Ipratropium) oder Cor-pulmonale-Schock.',
      '**RED FLAGS & PRÜFUNGS-FALLSTRICKE:**',
      '1. Silent Chest: Plötzlich fehlendes Atemgeräusch bedeutet totale Erschöpfung/maximale Obstruktion – akute Erstickungsgefahr!',
      '2. Tachykardie -> Bradykardie: Ein Abfall der Herzfrequenz beim schwer dyspnoischen COPD-Patienten ist ein Präfinalzeichen schwerster Hypoxie (sofortige Reanimationsbereitschaft!).',
      '3. Unkritische High-Flow-O₂-Gabe: Ziel-SpO₂ > 92 % bzw. 15 l/min ohne Überwachung droht bei chronischer Hyperkapnie eine CO₂-Narkose auszulösen (Ziel strikt 88–92 %!).',
      '4. Pneumothorax-Check vor NIV: Bei COPD mit Emphysembullae ist ein Spontanpneumothorax häufig – vor CPAP/NIV zwingend Seitengleichheit auskultieren!'
    ] },
    { h: 'Block 1 · 8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Einsatztaktik & Zielklinik:** Erststabilisierung vor Ort (aufrechter Sitz, Inhalation, angepasste O₂-Gabe, ggf. NIV im RTW); Patient keinesfalls laufen lassen (O₂-Verbrauch steigt!). Jede rettungsdienstlich behandelte AECOPD erfordert eine klinische Abklärung (BGA, Röntgen, ggf. Antibiose/NIV). Zielklinik: Zentrale Notaufnahme / Klinik mit internistischer Intensivstation, Pneumologie und Weaning-/Beatmungskapazität.',
      '**Muster-Übergabe nach ISBAR:**',
      '**I:** NotSan Weber, RTW 3/83-1 – Übergabe Herr K., 68 Jahre.',
      '**S:** Schwerste akut exazerbierte COPD (AECOPD) bei Atemwegsinfekt.',
      '**B:** COPD GOLD III mit 2 l/min LTOT bekannt, seit 3 Tagen Fieber (38,6 °C) und grün-gelbes Sputum, Spray heute wirkungslos.',
      '**A:** Initial AF 28/min, SpO₂ 80 %, HF 118/min TAA, leises AG mit exspiratorischem Giemen, Zyanose. Nach Kutschersitz, 3 l/min O₂, 2,5 mg Salbutamol + 0,5 mg Ipratropium inh. und 80 mg Prednisolon i.v. nun AF 22/min, SpO₂ 90 %, GCS 15.',
      '**R:** BGA zum Ausschluss Hyperkapnie/respiratorischer Azidose, kalkulierte Antibiose und Überwachung in der ZNA/Intensivstation.'
    ] },
    { h: 'Block 1 · 9. Fachlicher Prüfungs-Check, Auflösung & Quellen', t: [
      '• Frage 1 (Pathophysiologie & Sauerstofftherapie): Warum reicht die alleinige Erklärung \'Ausfall des hypoxischen Atemantriebs\' nicht aus, um eine CO₂-Narkose nach hochdosierter O₂-Gabe bei schwerer COPD zu erklären, und welche drei synergistischen Pathomechanismen führen zum akuten PaCO₂-Anstieg?',
      '• Frage 2 (Atemmechanik & Hämodynamik): Warum wirkt die vom Patienten spontan angewandte Lippenbremse bei einer AECOPD entlastend auf die Atemarbeit, und über welchen Mechanismus führt ein jahrelanges Lungenemphysem mit chronischer Hypoxämie langfristig zu peripheren Beinödemen und gestauten Halsvenen?',
      '**Auflösung (aus dem Lösungsteil):**',
      '2. Lippenbremse & Cor pulmonale: Die Lippenbremse erzeugt beim Ausatmen einen positiven Gegendruck (PEEP-Effekt), der sich retrograd bis in die kleinen Bronchiolen fortpflanzt. Diese werden von innen geschient, kollabieren weniger früh (weniger Air-Trapping) und senken so die Atemarbeit. Ein jahrelanges Lungenemphysem mit chronischer Hypoxämie verursacht über den Euler-Liljestrand-Mechanismus eine dauerhafte pulmonale Vasokonstriktion (pulmonale Hypertonie). Der rechte Ventrikel muss gegen diesen chronisch erhöhten Widerstand anpumpen, hypertrophiert und dekompensiert schließlich (Cor pulmonale) – das Blut staut sich vor dem rechten Herzen in den Körperkreislauf zurück, was zu gestauten Halsvenen und peripheren Beinödemen führt.',
      '**Typische Prüfer-Fallstricke (Block 1):**',
      '1. Engwinkelglaukom übersehen: Wer bei einem Patienten mit bekanntem Engwinkelglaukom reflexhaft Ipratropiumbromid vernebelt, verstößt gegen die SAA Ipratropiumbromid 2025!',
      '2. NEWS2-Skala 1 statt Skala 2: Bei COPD-Patienten muss im NEWS2 zwingend die SpO₂-Skala 2 angewendet werden – ein SpO₂ von 90 % unter O₂ ergibt hier 0 (nicht 3!) Sättigungspunkte.',
      '3. Unkritische 15 l/min O₂ bei stabilem/wachem COPD-Patienten: Führt zur CO₂-Narkose (Ziel 88–92 %); erst bei Apnoe/Silent Chest/Bradykardie unter Beutel-Masken-Beatmung gilt FiO₂ 1,0.',
      '4. Kollisionsregeln vergessen: Im Examen gelten 2,5 mg Salbutamol (nicht 5 mg) und 80 mg Prednisolon i.v. (nicht 100 mg) gemäß SAA/BPR 2025.',
      '**Verwendete Quellen**',
      '• SAA/BPR 2025 (6-Länder-Arbeitsgruppe der ÄLRD, Stand: 30.04.2025): BPR Bronchialobstruktion (S. 123–124); BPR Dyspnoe (S. 96–97); BPR Basismaßnahmen & Instabilitäten (S. 73–76); SAA Salbutamol (S. 67); SAA Ipratropiumbromid (S. 58); SAA Prednisolon (S. 66); SAA Sauerstoff (S. 68); SAA Nichtinvasives CPAP/NIV (S. 28); SAA i.v.-Zugang (S. 21).',
      '• Buch der Weisen & 00_Gesamtuebersicht: Block 3 / Block 2 Respiratorische Notfälle (COPD/AECOPD, Pharmakologie, Kollisionsregeln, 3-Säulen-CO₂-Narkose).',
      '• Schemata_Scores_Gesamtuebersicht_SAA-BPR-2025_NLM.pdf: NEWS2-Score (SpO₂-Skala 2 bei Hyperkapnie-Risiko).',
      '• Notfallsanitäter – Retten (Thieme, Kap. 23.7.2 & 23.7.3): Grunderkrankung COPD, AECOPD, Pink Puffer vs. Blue Bloater, GOLD-Stadien, NEWS2.',
      '• Notfallsanitäter Heute (Elsevier, Kap. 19, 20 & 28.2.2) & Prüfungswissen/Prüfungstrainer Notfallsanitäter (Kap. 3.2.2, Fall 3.4): ACOS, mMRC, Pharmakologie, Abgrenzung Asthma/COPD.'
    ] },
    { h: 'Block 2 · 1. AECOPD-Eskalation: Krankheitsbild & Pathophysiologie', t: [
      '**Eskalationsstadien der AECOPD:** Während leichte bis mittelschwere Exazerbationen meist durch den Patienten selbst beherrscht werden, konfrontieren schwere und sehr schwere AECOPD-Verläufe den Rettungsdienst mit einer drohenden oder manifesten ventilatorischen Insuffizienz (Atempumpversagen) sowie der Gefahr einer akuten Dekompensation durch iatrogene Sauerstoffüberdosierung oder Überdruckbeatmung.',
      '• Die Sauerstoff-Paradoxie (3-Säulen-Mechanismus der CO₂-Narkose): Eine unkritische High-Flow-O₂-Gabe (z. B. 15 l/min ohne Zielwert) bei chronischer Hyperkapnie löst über drei synergistische Mechanismen ein hyperkapnisches Koma aus: (1) Aufhebung des hypoxischen Atemantriebs: Durch chronische Bikarbonatpufferung des Liquors sind zentrale Chemorezeptoren desensibilisiert; die Atmung wird primär über periphere Chemorezeptoren (Glomera carotica/aortica auf PaO₂-Abfälle) gesteuert – ein rascher PaO₂-Anstieg dämpft diesen Antrieb zur Hypoventilation. (2) Aufhebung der hypoxischen pulmonalen Vasokonstriktion (Euler-Liljestrand-Mechanismus): Massives O₂-Überangebot dilatiert Gefäße schlecht ventilierter Alveolen unselektiv → starkes V/Q-Mismatch und Zunahme des physiologischen Totraums. (3) Haldane-Effekt: Oxygeniertes Hämoglobin bindet deutlich weniger CO₂ und H⁺-Ionen als desoxygeniertes Hb → CO₂ wird schlagartig ins Plasma verdrängt, der PaCO₂ steigt akut an → respiratorische Azidose und CO₂-Narkose.',
      '• Erschöpfung der Atempumpe & Dynamische Überblähung (DPH / Auto-PEEP): Durch Bronchospasmus, Ödem und Dyskrinie kollabieren die kleinen Atemwege in der Exspiration. Luft bleibt gefangen (Air-Trapping), der intrathorakale Druck (intrinsischer PEEP / Auto-PEEP) steigt. Unter Beatmung ohne ausreichend lange Exspirationszeit addiert sich der Druck pro Atemhub, komprimiert Vena cava superior/inferior und führt zum obstruktiven Schock.',
      '• **Atemwegswiderstand nach Hagen-Poiseuille:** Eine Halbierung des Bronchiallumens vergrößert den Strömungswiderstand um das 16-Fache (R proportional 1/r4) – die Atemarbeit steigt exponentiell bis zur muskulären Erschöpfung.'
    ] },
    { h: 'Block 2 · 2. Anamnese & Schemata (Eskalationsfokus)', t: [
      'Bei schwerer Dyspnoe erfolgt die Anamnese nach SAMPLER und OPQRST strikt parallel zur Erststabilisierung (ggf. Fremdanamnese durch Angehörige oder Pflegedienst). Zwingend erfragen: LTOT-Heimflussrate (z. B. 2 l/min), bekannte Heimbeatmung (NIV/HMV), aktuelle Infektzeichen (Fieber, eitriges Sputum), bisherige Eigenmedikation (Anzahl Hübe Salbutamol/Berodual), Vormedikation (Betablocker, Antikoagulanzien) sowie Patientenverfügung / Therapiebegrenzung bei terminaler COPD GOLD IV.',
      '• **<c>ABCDE & IPPAF:** Fokussierte Beurteilung von Atemarbeit (Einziehungen, paradoxe Atmung), Auskultation (Seitengleichheit -> Ausschluss Pneumothorax vor NIV!; Silent Chest!), Halsvenenstauung (Cor pulmonale /Spannungspneu) und Vigilanz (GCS / ACVPU als Hinweis auf CO₂-Narkose).',
      '• NEWS2-Score (SpO₂-Skala 2): Verbindliche Nutzung von Skala 2 bei Hyperkapnie-Risiko: 88–92 % unter O₂ = 0 Pkt.; 93–94 % = 1 Pkt.; 95–96 % = 2 Pkt.; ≥ 97 % unter O₂ = 3 Pkt. (Warnung vor Hyperoxie!). Trigger ≥ 5 Pkt. bzw. 3 Pkt. in einer Kategorie = kritischer Verlauf.',
      '• 10-for-10 Time-Out vor Beatmung: Verbindlicher Team-Check vor CPAP/NIV oder invasiver Beatmung: "Ist das Atemgeräusch seitengleich? Haben wir einen Pneumothorax sicher ausgeschlossen?"'
    ] },
    { h: 'Block 2 · 3. Symptome & Diagnostik im Eskalationsverlauf', t: [
      '(Im PDF: Tabelle Klinische Phase · Leitsymptome & Atemmuster · Apparative Diagnostik & Grenzwerte.)',
      '• **Kompensierte / schwere AECOPD:** Kutschersitz, Lippenbremse, Sprechdyspnoe, verlängertes Exspirium, Giemen/Brummen, Tachypnoe (AF > 25/min). · SpO₂ < 88 % (Ziel 88–92 %), Sinustachykardie/TAA im 12-Kanal-EKG, Kapnografie-Brille (Slope/Anstieg beobachten).',
      '• **Drohende Erschöpfung (NIV-Indikation):** AF > 35/min oder beginnender Abfall, interkostale/juguläre Einziehungen, Schaukel-/paradoxe Atmung, Agitation oder beginnende Somnolenz. · etCO₂ im Verlauf steigend (Cave: bei schwerer COPD weicht etCO₂ durch Totraum oft deutlich vom arteriellen PaCO₂ ab!).',
      '• **Manifestes Versagen / CO₂-Narkose:** Sopor bis Koma (GCS < 9), Silent Chest (fehlendes Atemgeräusch), Zyanose, Bradypnoe bis Apnoe, Tachykardie-Umschlag in Bradykardie. · SpO₂ weiter fallend (≤ 85 %) trotz O₂/NIV, RR-Abfall, ggf. POCUS durch NA (Ausschluss Pneumothorax / RV-Belastung).'
    ] },
    { h: 'Block 2 · 4. Differentialdiagnostik bei Beatmungspflichtigkeit', t: [
      '(Im PDF: Tabelle Krankheitsbild (Mimic) · Typische Klinik & Auskultation · Präklinische Abgrenzung & Konsequenz.)',
      '• **Kardiales Lungenödem:** Orthopnoe, brodelnde feuchte Rasselgeräusche, oft Hypertonie, schaumiges Sputum. · CPAP (PEEP 5 → 10 mbar) + GTN s.l. (RR ≥ 100) + Furosemid i.v.; häufiger Trigger einer AECOPD!',
      '• **Spontan-/Spannungspneumothorax:** Plötzlicher einseitiger Thoraxschmerz, einseitig fehlendes AG, hypersonorer Klopfschall, Halsvenenstauung, Schock. · Bei COPD-Emphysemblasen häufig! Vor NIV zwingend ausschließen; bei Schock sofort Nadeldekompression (> 8 cm).',
      '• **Lungenarterienembolie (LAE):** Perakute Dyspnoe, auskultatorisch freie Lunge, atemabhängiger Schmerz, SIQIII / RSB im EKG. · Wells ≥ 5 UND sPESI ≥ 1 → 5.000 I.E. UFH i.v. + hochdosiert O₂ (senkt pulmonalen Widerstand) [BPR LAE: O₂ bedarfsgerecht, bei Hyperkapnierisiko Ziel 88–92 %].',
      '• **Atemwegsverlegung / Aspiration:** Inspiratorischer Stridor, inverse Atmung, plötzlicher Beginn beim Essen/Trinken. · Keine NIV! Sofortige Inspektion, Absaugen, 5 Rückenschläge / 5 Heimlich bzw. Laryngoskopie.'
    ] },
    { h: 'Block 2 · 5. Eskalationstherapie: CPAP vs. NIV, Beatmung & Medikamente (SAA/BPR 2025)', t: [
      'CPAP vs. NIV/ASB (Kernunterschied): Reines CPAP hält kontinuierlich einen positiven Atemwegsdruck (PEEP) aufrecht und verhindert über eine innere Lungenschienung den exspiratorischen Bronchiolenkollaps – die Atemmuskulatur wird dadurch jedoch nicht entlastet. Erst die Kombination mit einer inspiratorischen Druckunterstützung (NIV = CPAP + ASB/PS) übernimmt Atemarbeit und senkt den PaCO₂ bei ventilatorischer Erschöpfung.',
      '(Im PDF: Tabelle Beatmungsform / Parameter · SAA/BPR 2025 Vorgabe (verbindlich!) · Lehrbuchhinweis & Praxistipps.)',
      '• **NIV bei AECOPD (BPR Bronchialobstruktion S. 124):** Start: FiO₂ 0,4–1,0 | PEEP 3 mbar | PS 5 mbar. Steigerung: PS auf 8–12 mbar, PEEP auf 5–7 mbar. · Kollisionshinweis: Allg. SAA CPAP/NIV (S. 28) nennt bei Hyperkapnie Start FiO₂ 0,4–1,0 / PEEP 0 / PS 5 mbar; im BPR Bronchialobstruktion gilt PEEP 3 / PS 5.',
      '• **NIV-Durchführung & Abbruchkriterien (SAA S. 28):** Maske erst vorhalten, nach Toleranz fixieren. Abbruch: zunehmende Erschöpfung, Kreislaufdepression (RR < 90), Bewusstseinstrübung, Intoleranz. · Steile Druckanstiegsrampe (< 0,2 s / 0,1–0,2 s), niedriger Trigger (z. B. 3 l/min), Ziel-VT 6 ml/kg Idealgewicht. Lehrbücher nennen teils PS bis 20 mbar.',
      '• **Invasive Beatmung (Ultima Ratio durch NA):** Druckkontrolliert (PCV / BIPAP); VCV wegen Druckspitzen/Auto-PEEP meiden! AF 6–10/min, verlängertes Exspirium I:E 1:3 bis 1:4, VT 4–6 ml/kg IBW. · EGA (LTS-D/LMA) bei hohem Atemwegswiderstand oft mit Leckage → ETI durch NA ist Goldstandard (BPR Atemwegsmanagement).',
      '(Im PDF: Tabelle Wirkstoff (SAA 2025 / NA) · Indikation & Mechanismus · Absolute Kontraindikationen · Dosierung & Applikation · Besonderheiten / Cave.)',
      '• **Salbutamol + Ipratropium (SAA S. 67 / 58):** Basis-Bronchodilatation (β₂-Agonist + M₁/M₃-Antagonist). · Sympt. Tachykardie / TAA; Engwinkelglaukom (Ipratropium); < 4 J. / < 6 J. · Salbutamol 2,5 mg inh. + Ipratropium 0,5 mg inh. (Verneblermaske). · Auch unter laufender NIV-Maske / Beatmung weiterführbar.',
      '• **Prednisolon (SAA S. 66):** Entzündungshemmung, Ödemrückbildung, β₂-Permissivität. · Überempfindlichkeit (im vitalen Notfall keine abs. KI). · Erw. / > 12 J.: 80 mg i.v. (Latenz 30–60 min → früh geben!). · Kollision: Lehrbücher nennen oft 100–250 mg; NotSan strikt 80 mg.',
      '• **Reproterol (NA-Kompetenz):** Systemische β₂-Bronchodilatation bei Therapieversagen. · Schwere Tachyarrhythmie, frischer Myokardinfarkt, Hyperthyreose. · 0,09 mg (90 µg) langsam i.v. über mind. 1 min (Kind: 1,2 µg/kg). · Starke Tachykardie / Arrhythmiegefahr → EKG-Monitoring!',
      '• **Magnesiumsulfat (NA-Kompetenz):** Relaxation der glatten Bronchialmuskulatur (Ca²⁺-Antagonist). · Ausgeprägte Bradykardie, AV-Block. · 2 g langsam i.v. als Kurzinfusion über 20 min (Kind: 50 mg/kg). · Blutdruckabfall / Wärmegefühl bei zu schneller Injektion.',
      '• **Esketamin + Midazolam (SAA S. 50 / 61 / NA-RSI):** Narkoseeinleitung zur RSI (Esketamin wirkt bronchodilatatorisch!). · Hypertonie > 180/100, ACS, Eklampsie, Schwangerschaft. · Narkose (NA): Esketamin 0,5–1 mg/kg i.v. + Midazolam 5 mg (0,1–0,2 mg/kg) + Rocuronium [SAA Esketamin regelt nur die Analgesie: 0,125 mg/kgKG i.v.; die Narkosedosis ist NA-Sache]. · Hypersalivation durch Esketamin → Absaugbereitschaft!',
      '**Re-Evaluation & Fehlersuche (DOPE/HAND):** Erfolgskriterien unter NIV sind Abnahme von Dyspnoe und Atemfrequenz, steigende SpO₂ (Ziel 88–92 %), bessere Vigilanz und rückläufiges etCO₂. Bei Beatmungsproblemen am intubierten Patienten strukturiert nach DOPE/HAND prüfen: Dislokation, Obstruktion (Schleimpfropf), Pneumothorax, Equipment (O₂-Flasche!) / Hubvolumen, Air-Trapping, Neue Einstellungen, Diagnostik.'
    ] },
    { h: 'Block 2 · 6. Behandlungsablauf als Flussdiagramm (Eskalation nach SAA/BPR 2025)', t: [
      '(Im PDF: Abb. 1 – Verbindlicher Eskalationsalgorithmus bei schwerer AECOPD nach BPR Bronchialobstruktion & SAA CPAP/NIV.) Die Schritte:',
      '• **AECOPD: persistierende / schwere Dyspnoe trotz Basistherapie** → <c>ABCDE + Kutschersitz + O₂ titriert (Ziel-SpO₂ 88–92 %).',
      '• **BPR Bronchialobstruktion: Medikamente (KI prüfen!)** → Salbutamol 2,5 mg + Ipratropium 0,5 mg inh. + Prednisolon 80 mg i.v. (keine Gabe von β₂ / SAMA bei sympt. Tachykardie / TAA!).',
      '• **Besserung? oder Erschöpfung / Hyperkapnie?** JA (stabil) → Re-Evaluation, Monitoring & Transport ZNA. NEIN / Erschöpfung → 10-for-10 & NIV-KI? (Pneu frei? Wach?)',
      '• **NIV ok** → SAA CPAP / NIV (BPR 2025): Start FiO₂ 0,4–1,0 / PEEP 3, PS 5 → 8–12 mbar, Maske erst vorhalten! **KI / Fail** → RED FLAG NIV-Abbruch: Koma, Apnoe, Schock, Erbrechen, Pneu, Intoleranz → NA!',
      '• **Notärztliche Medikamenten-Eskalation (vor/bei Intubation):** Reproterol 0,09 mg langsam i.v. + Magnesiumsulfat 2 g i.v. / 20 min; RSI (Ultima Ratio): Esketamin 0,5–1 mg/kg + Midazolam + Rocuronium; Beatmung: PCV/BIPAP, AF 6–10/min, I:E 1:3–1:4, VT 6 ml/kg IBW.',
      '• **NOTFALL-KOMPLIKATION Auto-PEEP / Spannungspneu:** plötzlicher RR-Sturz (z. B. 50/20 mmHg) unter Beatmung → 1. SOFORT Disconnection-Manöver (20–30 s + Thoraxkompression); 2. bei fehlendem AG / Hypersonorität: Nadeldekompression!'
    ] },
    { h: 'Block 2 · 7. Besondere Patientengruppen, NA-Nachforderung & Red Flags', t: [
      '• **ACOS (Asthma-COPD-Overlap-Syndrom):** Mischbild aus Asthma und COPD mit bronchialer Hyperreagibilität und fixer Obstruktion. Auch hier besteht ein Hyperkapnie-Risiko -> Ziel-SpO₂ strikt 88–92 % und engmaschige Vigilanzkontrolle!',
      '• **Geriatrie & Multimorbidität:** Häufige Begleiterkrankungen (KHK, Herzinsuffizienz, Vorhofflimmern). Betablocker (z. B. Metoprolol) können die Wirkung von Salbutamol abschwächen; umgekehrt sind unselektive Betablocker bei Spastik kontraindiziert (Lehrbücher bevorzugen bei stabiler Tachykardie ggf. Verapamil durch NA). Exsikkose durch fehlendes Trinken bei Dyspnoe beachten, bei Cor pulmonale jedoch keine unkritische Volumengabe!',
      '• Langzeit-Sauerstofftherapie (LTOT) & Heimbeatmung (ISB/HMV): Bei LTOT (≥ 15–16 h/Tag) initial 1–2 l/min über die Heim-Flussrate steigern (Ziel-SpO₂ 88–92 %; Befeuchter ab ≥ 2 l/min). Bei außerklinisch beatmeten Patienten (NIV/invasiv über Tracheostoma): Transport unter laufendem Heimbeatmungsgerät (Akku ≥ 1 h) mit Ersatzgerät, Zubehör und Ersatztrachealkanüle. Bei Geräteausfall/Akutproblem sofort Wechsel auf Beatmungsbeutel mit höchstem FiO₂ über Tracheostoma + NA-Ruf.',
      '• Notarztindikation & Recht (§ 2a / § 4 Abs. 2 Nr. 1c NotSanG) [richtig: § 4 Abs. 2 Nr. 2c NotSanG]: Zwingender NA-Ruf bei NIV-Versagen, Abbruchkriterien (Vigilanzverlust, RR < 90 mmHg), Intubationspflichtigkeit (ETI nicht in NotSan-Kompetenz), symptomatischer Tachykardie (SAA-KI) oder Rechtsherzschock.',
      '**RED FLAGS & PRÜFUNGS-FALLSTRICKE:**',
      '1. Auto-PEEP-Kreislaufkollaps: Stürzt der Blutdruck nach Intubation/Beatmung ab (z. B. 50/20 mmHg), sofort Disconnection-Manöver (Schlauch für 20–30 s trennen + Thoraxkompression), danach AF 6–8/min und I:E 1:3 bis 1:4.',
      '2. Unkritische O₂-Gabe (> 92 %): Provoziert über Ausfall hypoxischer Atemantrieb + Euler-Liljestrand + Haldane-Effekt eine akute CO₂-Narkose.',
      '3. Kein CPAP/NIV ohne Pneumothorax-Ausschluss: Ein unerkannter Pneumothorax wird durch Überdruck sofort zum Spannungspneumothorax.',
      '4. Präfinalzeichen: Plötzliches Verschwinden des Giemens (Silent Chest) sowie Abfall einer Tachykardie in eine Bradykardie bedeuten unmittelbare Reanimationsgefahr.'
    ] },
    { h: 'Block 2 · 8. Transportziel, Taktik & Übergabe (ISBAR)', t: [
      '**Einsatztaktik & Zielklinik:** Bei schwerer AECOPD gilt Stabilisierung vor Transport (aufrechter Sitz, Verneblung, NIV im RTW anbahnen; Patient niemals laufen lassen). Bei NIV-Versagen, CO₂-Narkose oder Intubation: zügiger Transport unter Voranmeldung in eine Klinik mit internistischer Intensivstation, Pneumologie und Weaning-/Beatmungskapazität (ggf. nicht-traumatologischer Schockraum).',
      '**Muster-Übergabe nach ISBAR:**',
      '**I:** NotSan Becker, RTW 2/83-1 mit NEF – Übergabe Herr M., 71 Jahre.',
      '**S:** Dekompensierte infektexazerbierte COPD mit hyperkapnischer Erschöpfung.',
      '**B:** COPD GOLD IV mit 2 l/min LTOT bekannt, seit 3 Tagen eitriger Auswurf, heute zunehmende Somnolenz.',
      '**A:** Initial AF 34/min, SpO₂ 78 %, GCS 13, parodoxe Atmung. Nach 2,5 mg Salbutamol + 0,5 mg Ipratropium inh., 80 mg Prednisolon i.v. und NIV (PEEP 5 mbar, PS 10 mbar, FiO₂ 0,5) nun AF 20/min, SpO₂ 90 %, GCS 15.',
      '**R:** Fortführung der NIV-Therapie, BGA und Aufnahme auf die internistische Intensivstation.'
    ] },
    { h: 'Block 2 · 9. Fachlicher Prüfungs-Check, Auflösung & Quellen', t: [
      '• Frage 1 (Beatmungsphysiologie): Warum reicht bei einer erschöpften AECOPD ein reines CPAP-System zur Entlastung der Atempumpe nicht aus, und warum muss der extrinsische PEEP (PEEP_e) bei obstruktiven Patienten dennoch mit Bedacht gewählt werden (Stichwort: innere Lungenschienung vs. Überblähung)?',
      '• Frage 2 (Pharmakologie & Notfallnarkose): Warum ist Esketamin (in Kombination mit Midazolam) bei einer unvermeidbaren Notfallnarkose (RSI) im Status asthmaticus bzw. bei schwerer AECOPD das Induktionsnarkotikum der Wahl, und welche spezifische Atemwegskomplikation macht dabei eine sofortige Absaugbereitschaft zwingend erforderlich?',
      '**Auflösung Prüfungs-Check 1 – CPAP vs. NIV & vorsichtige Wahl des extrinsischen PEEP:**',
      'Reines CPAP hält über einen konstanten Überdruck (PEEP) lediglich die kollabierenden kleinen Atemwege während der Exspiration offen (innere Lungenschienung), erleichtert aber den aktiven Atemhub nicht. Bei einer erschöpften Atempumpe (ventilatorische Insuffizienz) ist daher eine inspiratorische Druckunterstützung (PS/ASB) nötig, die bei jedem getriggerten Atemzug aktiv Volumen zuführt und die Atemmuskulatur entlastet. Der extrinsische PEEP (PEEP_e) muss dennoch behutsam gewählt werden (Start 0–3 mbar bzw. max. 5–7 mbar): Liegt er deutlich unter dem intrinsischen Auto-PEEP, schient er die Bronchiolen und senkt die Triggerschwelle; wird PEEP_e jedoch höher als der Auto-PEEP eingestellt, vergrößert er das endexspiratorische Lungenvolumen zusätzlich, verschärft die Überblähung (Air-Trapping) und komprimiert den venösen Rückstrom.',
      '**Auflösung Prüfungs-Check 2 – Esketamin / Midazolam bei RSI & Absaugbereitschaft:**',
      'Esketamin (in Kombination mit Midazolam) ist bei der unvermeidbaren RSI im Status asthmaticus / bei schwerer AECOPD Mittel der Wahl, weil es im Gegensatz zu Propofol oder Thiopental über eine zentrale Sympathikusaktivierung den Kreislauf stabilisiert und zusätzlich bronchodilatatorisch wirkt (Reduktion des Atemwegswiderstands, kein Histamin-Release). Midazolam verhindert psychotrope Emergence-Reaktionen/Albträume. Da Esketamin jedoch eine ausgeprägte Hypersalivation (starker Speichelfluss) auslöst – kombiniert mit der ohnehin bestehenden Hyper-/Dyskrinie bei COPD/Asthma –, droht bei Narkoseeinleitung eine akute Sekretverlegung bzw. Aspiration/Laryngospasmus. Eine sofort betriebsbereite Absaugpumpe ist daher vor Narkosebeginn zwingend erforderlich.',
      '**Verwendete Quellen**',
      '• SAA/BPR 2025 (6-Länder-Arbeitsgruppe der ÄLRD, Stand: 30.04.2025): BPR Bronchialobstruktion (S. 123–124); BPR Atemwegsmanagement (S. 79–81); BPR Dyspnoe (S. 96–97); SAA Nichtinvasives CPAP/NIV (S. 28); SAA Sauerstoff (S. 68); SAA Salbutamol (S. 67); SAA Ipratropiumbromid (S. 58); SAA Prednisolon (S. 66); SAA Esketamin (S. 50); SAA Midazolam (S. 61).',
      '• Buch der Weisen & 00_Gesamtuebersicht: Block 3 Respiratorische Notfälle (3-Säulen-CO₂-Narkose, 10-for-10 Time-Out, DPH/Auto-PEEP & Disconnection-Manöver, Kollisionsregeln).',
      '• Schemata_Scores_Gesamtuebersicht_SAA-BPR-2025_NLM.pdf: NEWS2-Score (SpO₂-Skala 2 bei Hyperkapnie-Risiko).',
      '• Notfallsanitäter Heute (Elsevier, Kap. 19, 20 & 28.2.2) & Notfallsanitäter – Retten (Thieme, Kap. 23.7.2 & 23.7.3): CPAP vs. NIV/ASB, DOPE/HAND-Schema, LTOT, Heimbeatmung (ISB/HMV), ACOS, Reproterol & Magnesiumsulfat.',
      '• Prüfungswissen Notfallsanitäter (Kap. 3.2.2 & 11.5) & Prüfungstrainer Notfallsanitäter (Fall 3.4 & 6.3): NIV-Einstellungen, etCO₂-PaCO₂-Differenz und geriatrische Besonderheiten.'
    ] }
  ],
  faelle_kurz: {
    c1: 'Herr M., 69 J., November, 3. OG ohne Aufzug: Kutschersitz, Lippenbremse, 2–3 Wörter, Nasenbrille mit **2 l/min LTOT**. COPD GOLD III, Hypertonie, **Engwinkelglaukom links**; seit 3 Tagen Fieber und grün-gelber Auswurf, heute 6 Hübe Salbutamol ohne Wirkung. AF 28, **SpO₂ 81 %**, HF 114 (Sinustachykardie), RR 155/90, Knöchelödeme, gestaute Halsvenen, GCS 15, 38,7 °C. **Twist nach 12 min:** SpO₂ erst 90 %, dann GCS 11, AF 9 flach, **Silent Chest**, SpO₂ 79 %, HF 134 → **52/min**.',
    e1: 'Herr W., 72 J., 78 kg, NEF ETA 10 min: COPD GOLD IV mit LTOT 2 l/min und nächtlicher Heim-NIV, KHK, Hypertonie; Bisoprolol, Ramipril, Torasemid. Nachbar hat den O₂-Konzentrator vor 15 min auf **8 l/min** gedreht – seitdem immer schläfriger. AF 32, Schaukelatmung, extrem leises Atemgeräusch, **SpO₂ 94 %** unter 8 l, HF 116, RR 155/90, **GCS 13**, 38,4 °C, Ödeme. **Twist 1:** unter NIV kurz GCS 14, dann GCS 7, Erbrechen in die Maske, AF 6, SpO₂ 76 %, HF 48. **Twist 2:** nach RSI am Respirator (VCV, AF 14, I:E 1:1,5) **RR 55/25**, Halsvenenstauung, Pmax-Alarm.'
  },
  karten: [
    { n: 'b1', typ: 'Warum-Frage', q: 'Welche drei Vorgänge verengen bei der COPD die Bronchien, warum ist vor allem die Exspiration behindert, und wie unterscheiden sich Pink Puffer und Blue Bloater – wer bekommt früher ein Cor pulmonale?',
      a: ['**Trias:** Bronchospasmus, Schleimhautödem, Hyper- / Dyskrinie mit Zilienverlust.',
        'Exspiration: positiver intrathorakaler Druck komprimiert die instabilen kleinen Bronchiolen → vorzeitiger Kollaps → **Air-Trapping**, Überblähung.',
        '**Pink Puffer** (Emphysem): kachektisch, schwere Dyspnoe, rosig, pCO₂ lange normal. **Blue Bloater** (Bronchitis): gedrungen, zyanotisch, produktiver Husten, Hypoxämie + Hyperkapnie.',
        '**Blue Bloater** → chronische Hypoxämie → Euler-Liljestrand → pulmonale Hypertonie → früher **Cor pulmonale**.'],
      lang: [
        '**COPD-Trias:** (1) Bronchospasmus (Kontraktion der glatten Bronchialmuskulatur), (2) Bronchialschleimhautödem (chronisch-entzündliche Verdickung der Bronchialwand) und (3) Hyper-/Dyskrinie (vermehrte Bildung eines zähen Sekrets bei gleichzeitigem Zilienverlust).',
        '**Exspiratorische Flusslimitierung (Air-Trapping):** Während bei der Inspiration der negative intrathorakale Druck die Atemwege passiv aufzieht, komprimiert der positive intrathorakale Druck bei der Exspiration die vorgeschädigten, durch Elastizitätsverlust instabilen kleinen Bronchiolen – sie kollabieren vorzeitig. Luft bleibt gefangen (Air-Trapping) und führt zur Überblähung.',
        '**Konstitutionstypen:** Der Pink Puffer (Emphysemtyp) ist dünn/kachektisch, leidet an schwerster Belastungs-/Ruhedyspnoe mit trockenem Husten und Einsatz der Atemhilfsmuskulatur, hält aber seinen Gasaustausch lange aufrecht (rosig, in Ruhe keine Zyanose). Der Blue Bloater (Bronchitistyp) ist gedrungen/übergewichtig, hat eine geringere subjektive Dyspnoe, aber ausgeprägte Zyanose, produktiven Husten, chronische Hypoxämie und Hyperkapnie. Durch die schwere chronische Hypoxämie entsteht beim Blue Bloater über den Euler-Liljestrand-Mechanismus (hypoxische pulmonale Vasokonstriktion) früher eine pulmonale Hypertonie und damit früher ein chronisches Cor pulmonale mit Rechtsherzinsuffizienz und Beinödemen.'
      ] },
    { n: 'b2', typ: 'Warum-Frage', q: 'Ein COPD-Patient mit chronischer Hyperkapnie bekommt 15 l/min O₂ und wird somnolent: Welche drei Mechanismen erklären die CO₂-Narkose, und welchen Ziel-SpO₂ gibt die SAA vor?',
      a: ['**Euler-Liljestrand aufgehoben:** O₂ weitet Gefäße schlecht belüfteter Areale → Shunt / Totraum ↑, weniger CO₂-Abatmung.',
        '**Haldane-Effekt:** oxygeniertes Hb bindet weniger CO₂ / H⁺ → CO₂ ins Plasma, PaCO₂ ↑.',
        '**Hypoxischer Atemantrieb gedämpft** (zentrale Chemorezeptoren durch Bikarbonatpufferung desensibilisiert) → Hypoventilation.',
        'Ziel **SpO₂ 88–92 %** (SAA Sauerstoff, Hyperkapnierisiko) – Hypoxie trotzdem behandeln.'],
      lang: [
        'Die alleinige Hypothese eines wegfallenden hypoxischen Atemantriebs erklärt den schnellen PaCO₂-Anstieg nicht vollständig. Drei synergistische Mechanismen wirken zusammen:',
        '1. Aufhebung des Euler-Liljestrand-Mechanismus (V/Q-Mismatch): Hohe inspiratorische O₂-Konzentrationen dilatieren pulmonale Gefäße auch in schlecht ventilierten Lungenarealen. Es wird wieder mehr venöses Blut durch unbelüftete Alveolen geleitet (intrapulmonaler Rechts-Links-Shunt steigt, Totraumventilation nimmt zu, CO₂-Abatmung sinkt).',
        '2. Haldane-Effekt: Oxygeniertes Hämoglobin hat eine geringere Bindungsaffinität für CO₂ und H+-Ionen als desoxygeniertes Hämoglobin. Durch die schlagartige Aufsättigung wird gebundenes CO₂ vom Hämoglobin verdrängt und strömt ins Blutplasma ab – der PaCO₂ steigt akut.',
        '3. Dämpfung des hypoxischen Atemantriebs: Da das Atemzentrum bei chronischer Hyperkapnie desensibilisiert ist und primär über den PaO₂-Mangel gesteuert wird, reduziert eine rasche Hyperoxie das Atemminutenvolumen zusätzlich. Verbindlicher Ziel-SpO₂ (SAA Sauerstoff / BPR Bronchialobstruktion 2025): Strikt 88 – 92 %!',
        'Bei chronischer Hyperkapnie puffert der Körper den Liquor über Bikarbonat ab, sodass zentrale Chemorezeptoren desensibilisiert sind. Eine unkritische High-Flow-O₂-Gabe löst über drei synergistische Effekte ein hyperkapnisches Koma aus: (1) Aufhebung des hypoxischen Atemantriebs: Die Atmung wird primär über periphere Chemorezeptoren (Glomera carotica/aortica) durch Hypoxämie gesteuert; ein rascher pO₂-Anstieg hemmt diesen Reiz und führt zur Hypoventilation. (2) Aufhebung der hypoxischen pulmonalen Vasokonstriktion (Euler-Liljestrand-Mechanismus): Hohe alveoläre O₂-Konzentrationen dilatieren Gefäße in schlecht ventilierten Arealen; dadurch steigt die Perfusion minderverentilierter Bereiche (Zunahme von V/Q-Mismatch und physiologischem Totraum), sodass weniger CO₂ abgeatmet wird. (3) Haldane-Effekt: Oxygeniertes Hämoglobin bindet deutlich weniger CO₂ und H+-Ionen als deoxygeniertes Hb; O₂-Flutung verdrängt CO₂ schlagartig ins Plasma, wodurch PaCO₂ akut ansteigt und eine respiratorische Azidose mit Somnolenz/Koma entsteht. Konsequenz (SAA Sauerstoff 2025): Strikt titrierte O₂-Gabe mit Ziel-SpO₂ 88–92 %.',
        '**Prüfer-Fallstrick:** Eine akute Hypoxie (SpO₂ < 88 %, Zyanose) muss dennoch sofort behandelt werden – Sauerstoff niemals aus Angst vor einer CO₂-Narkose vorenthalten, sondern engmaschig auf 88–92 % titrieren.'
      ] },
    { n: 'b3', typ: 'Theorie', q: 'Nenne die GOLD-Stadien I–IV nach FEV₁ und die NEWS2-Punkte der SpO₂-Skala 2 – wie zählt ein SpO₂ von 97 % unter O₂-Gabe, und welche Sonderregel gilt bei 3 Punkten in einer Kategorie?',
      a: ['**GOLD:** I ≥ 80 %, II 50–79 %, III 30–49 %, IV < 30 % des FEV₁-Solls.',
        '**Skala 2:** ≤ 83 % = 3, 84–85 % = 2, 86–87 % = 1, 88–92 % (oder ≥ 93 % ohne O₂) = 0; unter O₂ 93–94 % = 1, 95–96 % = 2, **≥ 97 % = 3**.',
        'Plus **2 Punkte** für die O₂-Gabe.',
        '3 Punkte in **einer** Kategorie = mindestens mittleres Risiko, unabhängig von der Summe.'],
      lang: [
        '**GOLD-Stadien (spirometrisch nach FEV1):** Grad I (leicht): FEV1 ≥ 80 % Soll; Grad II (mittel): FEV1 50–79 % Soll; Grad III (schwer): FEV1 30–49 % Soll; Grad IV (sehr schwer): FEV1 < 30 % Soll.',
        '**NEWS2 SpO₂-Skala 2 (gesichertes Hyperkapnie-Risiko / COPD):** ≤ 83 % = 3 Pkt.; 84–85 % = 2 Pkt.; 86–87 % = 1 Pkt.; 88–92 % (sowie ≥ 93 % bei Raumluft) = 0 Pkt.; 93–94 % unter O₂ = 1 Pkt.; 95–96 % unter O₂ = 2 Pkt.; ≥ 97 % unter O₂-Gabe = 3 Punkte (zzgl. +2 Punkte für die laufende O₂-Gabe selbst).',
        '**Sonderregel:** Erreicht ein Patient in einer einzigen Kategorie maximal 3 Punkte, besteht unabhängig vom Gesamtpunktwert mindestens ein moderates Risiko (Red Flag / Trigger für engmaschige Überwachung bzw. BPR Sepsis bei Infektverdacht).'
      ] },
    { n: 'b4', typ: 'Theorie', q: 'Grenze die AECOPD gegen Asthma, kardiales Lungenödem, LAE und Spontan- / Spannungspneumothorax ab – und warum ist vor jeder CPAP / NIV bei COPD der Pneumothorax-Check zwingend?',
      a: ['**Asthma:** jünger, Intervalle, Allergie, reversibel, Ziel > 92 %; **AECOPD:** älter, Raucher, Infekt, Dauerobstruktion, Ziel 88–92 %.',
        '**Lungenödem:** feuchte Rasselgeräusche, schaumiges Sputum, Hypertonie. **LAE:** perakut, freie Lunge, atemabhängiger Schmerz.',
        '**Pneumothorax:** einseitig abgeschwächt / still, hypersonor.',
        'Emphysembullae → Spontanpneu häufig; Überdruck macht ihn zum **Spannungspneu** → 10-for-10 mit beidseitiger Auskultation.'],
      lang: [
        '1. Asthma bronchiale: Meist jüngere Patienten, anfallsartige Dyspnoe mit beschwerdefreien Intervallen, Allergieanamnese, Obstruktion (teil-)reversibel, Ziel-SpO₂ > 92 %. Bei AECOPD dagegen höheres Alter, Raucheranamnese, Infekttrigger, Dauerobstruktion, Ziel-SpO₂ 88–92 %.',
        '2. Kardiales Lungenödem (\'Asthma cardiale\'): Feuchte, grobblasige Rasselgeräusche (basal aufsteigend), schaumiges Sputum, meist Hypertonie, KHK/Herzinsuffizienz; Therapie: Herzbettlagerung, CPAP, Glyceroltrinitrat s.l., Furosemid i.v.',
        '3. Lungenarterienembolie (LAE): Perakuter Beginn, atemabhängiger (pleuritischer) Thoraxschmerz, auskultatorisch freie Lunge trotz schwerer Hypoxie, TVT-Zeichen, EKG (SIQIII, RSB).',
        '4. Spontan-/Spannungspneumothorax: Einseitig abgeschwächtes/fehlendes Atemgeräusch, hypersonorer Klopfschall, bei Spannungspneu obstruktiver Schock und Halsvenenstauung. Bedeutung vor NIV: Durch Emphysembullae besteht bei COPD ein erhöhtes Risiko für einen Spontanpneumothorax; Überdruckbeatmung (CPAP/NIV) würde einen einfachen Pneumothorax sofort in einen lebensbedrohlichen Spannungspneumothorax überführen – daher zwingend vorheriges 10-for-10 Time-Out mit beidseitiger Auskultation!'
      ] },
    { n: 'b5', typ: 'Theorie', q: 'AECOPD beim Erwachsenen: Welche Kontraindikationen und welche Dosen nennt die SAA für Salbutamol, Ipratropium und Prednisolon?',
      a: ['**Salbutamol 2,5 mg** inh.: KI Überempfindlichkeit, symptomatische Tachykardie / Tachyarrhythmie, < 4 J.',
        '**Ipratropium 0,5 mg** inh.: zusätzlich Atropin-Überempfindlichkeit, **Engwinkelglaukom**, < 6 J.',
        '**Prednisolon 80 mg i.v.**: nur Überempfindlichkeit.',
        'Ältere Lehrbücher nennen noch Salbutamol 5 mg und Prednisolon 100–250 mg – im Examen gilt die SAA.'],
      lang: [
        '**Salbutamol (SABA):** β₂-Agonist -> Gs-Protein -> Adenylylcyclase ↑ -> cAMP ↑ -> PKA ↑ -> Senkung intrazelluläres Ca²⁺ und MLCK-Hemmung -> Bronchospasmolyse. Dosierung > 12 J.: 2,5 mg inh. (einmalige Wdh. nach 10 min; 4–12 J.: 1,25 mg). Abs. KI: Überempfindlichkeit, symptomatische Tachykardie / Tachyarrhythmie, Alter < 4 J.',
        '**Ipratropiumbromid (SAMA):** Kompetitiver Antagonist an muskarinergen M1/M3-Rezeptoren -> Blockade des Gq-Proteins -> PLC-Hemmung -> IP3/Ca²⁺ ↓ -> Hemmung des vagalen Bronchospasmus und der Dyskrinie. Überadditiver Synergismus: Parallele Aktivierung der Relaxation (cAMP ↑) bei gleichzeitiger Blockade der Kontraktion (IP3/Ca²⁺ ↓). Dosierung > 12 J.: 0,5 mg inh. (6–12 J.: 0,25 mg; Wdh. nach 30 min). Abs. KI: Überempfindlichkeit (auch Atropin), sympt. Tachykardie / TAA, Engwinkelglaukom, Alter < 6 J.',
        '**Prednisolon:** Glukokortikoid -> hemmt Genexpression proinflammatorischer Zytokine, fördert Lipocortin-1, wirkt abschwellend und erhöht die β₂-Rezeptor-Empfindlichkeit (permissiver Effekt; Latenz 30–60 min -> frühe Gabe!). Dosierung > 12 J.: 80 mg i.v. (≤ 12 J.: 2 mg/kg i.v. max. 80 mg / 100 mg rektal).',
        '**Kollisionsregeln:** Ältere Lehrbücher nennen teils 5 mg Salbutamol bzw. 100–250 mg Prednisolon – im NotSan-Examen gelten strikt 2,5 mg Salbutamol und 80 mg Prednisolon nach SAA/BPR 2025.'
      ] },
    { n: 'b6', typ: 'Theorie', q: 'Welche Maßnahmen darf der NotSan bei einer AECOPD nach § 2a / SAA bis zum Notarzt selbst durchführen, wann ist der Notarzt zwingend, und welche Zielklinik brauchst du?',
      a: ['NotSan: Basismaßnahmen, titrierter O₂ (88–92 %), i.v.-Zugang, **Salbutamol, Ipratropium, Prednisolon**, **CPAP / NIV** – wenn erlernt und sicher beherrscht.',
        'NA zwingend: kein Ansprechen, schwere Hypoxie, Vigilanzminderung, NIV-Indikation / -Versagen, symptomatische Tachykardie, Rechtsherzschock, **Intubation / RSI** (nicht NotSan-Kompetenz).',
        'Ziel: Klinik mit internistischer Intensivstation, Pneumologie, Beatmungs- / Weaningkapazität.'],
      lang: [
        'Eigenverantwortliche Maßnahmen (§ 2a / § 4 Abs. 2 Nr. 1c NotSanG) [richtig: § 4 Abs. 2 Nr. 2c NotSanG]: Bis zum Eintreffen des Notarztes führt der NotSan bei akuter Lebensbedrohung/Gefahr wesentlicher Folgeschäden eigenverantwortlich Basismaßnahmen, titrierte O₂-Gabe (88–92 %), i.v.-Zugang, Salbutamol, Ipratropiumbromid, Prednisolon sowie CPAP/NIV (nach SAA) durch, sofern er die Maßnahmen erlernt hat und sicher beherrscht.',
        '**Zwingende NA-Nachforderung:** Bei schwerer Hypoxie, fehlendem Ansprechen auf inhalative Therapie, Vigilanzminderung (CO₂-Narkose), NIV-Indikation/Erschöpfung, symptomatischer Tachykardie (SAA-KI) oder Rechtsherzschock.',
        '**ACOS & Betablocker:** Beim Asthma-COPD-Overlap-Syndrom (ACOS) liegen Merkmale beider Erkrankungen vor – auch hier gilt bei Hyperkapnie-Risiko ein Ziel-SpO₂ von 88–92 %. Vorbestehende Betablocker (insbesondere unselektive) können einerseits Bronchospasmen triggern und andererseits die bronchodilatatorische Wirkung von Salbutamol abschwächen.',
        'Nach § 2a NotSanG darf der Notfallsanitäter heilkundliche Maßnahmen bis zum Eintreffen des Notarztes eigenverantwortlich durchführen, wenn die 4 Kriterien (in Ausbildung erlernt, sicher beherrscht, akute Lebensgefahr / wesentliche Folgeschäden, kein Notarzt verfügbar) erfüllt sind. Bei der AECOPD umfasst dies nach SAA/BPR 2025: Basismaßnahmen, titrierte O₂-Gabe (88–92 %), i.v.-Zugang, Salbutamol 2,5 mg inh., Ipratropiumbromid 0,5 mg inh., Prednisolon 80 mg i.v. sowie bei entsprechender Indikation und fehlenden KI die Einleitung einer nichtinvasiven CPAP/NIV-Therapie. Zwingende Notarztindikation: Fehlendes Ansprechen auf inhalative Therapie, Vigilanzminderung (V. a. CO₂-Narkose), NIV-Versagen/Abbruchkriterien, symptomatische Tachykardie (SAA-KI), Rechtsherzschock sowie jede Notwendigkeit einer endotrachealen Intubation / RSI (ETI liegt gemäß BPR Atemwegsmanagement nicht in der NotSan-Kompetenz). Zielklinik: Klinik mit Notaufnahme, internistischer Intensivstation, Pneumologie und Weaning-/Beatmungskapazität (ggf. nicht-traumatologischer Schockraum).',
        '**Prüfer-Fallstrick:** Bei fehlender eigener Beherrschung der NIV droht ein Übernahmeverschulden – dann Basismaßnahmen optimieren und Notarzt priorisieren.'
      ] },
    { n: 'c1', typ: 'Fallfrage', fall: 'c1', q: 'Wie stufst du Herrn M. (69 J.) im Ersteindruck ein, welches <c>ABCDE-Problem führt, und welche Befunde zeigen schon eine Rechtsherzbelastung?',
      a: ['**Kritisch / lebensbedrohlich**: Sprechdyspnoe, Zyanose, SpO₂ 81 %, AF 28, Kutschersitz, Lippenbremse.',
        'Führend: **B-Problem** (Belüftung / Oxygenierung).',
        'Knöchelödeme + gestaute Halsvenen = chronisches **Cor pulmonale**.'],
      lang: [
        'Der Patient ist im Ersteindruck eindeutig kritisch / lebensbedrohlich erkrankt (ausgeprägte Sprechdyspnoe, Zyanose, SpO₂ 81 %, AF 28/min, Einsatz von Kutschersitz und Lippenbremse). Führend steht ein akutes B-Problem (Belüftungs-/Oxygenierungsstörung). Bereits initial zeigen die beidseitigen Knöchelödeme und die gestauten Halsvenen ein chronisches Cor pulmonale /Rechtsherzbelastung durch die pulmonale Hypertonie an.'
      ] },
    { n: 'c2', typ: 'Fallfrage', fall: 'c1', q: 'Welche vier Informationen der Ehefrau sind für Diagnose und Medikamentenwahl bei Herrn M. (69 J.) entscheidend?',
      a: ['**GOLD III + LTOT 2 l/min** → Hyperkapnierisiko, Ziel 88–92 %.',
        '**Fieber + grün-gelber Auswurf** seit 3 Tagen → bakterieller Infekt als Auslöser.',
        '**6 wirkungslose Hübe** Salbutamol → schwere Exazerbation.',
        '**Engwinkelglaukom** → KI für Ipratropium.'],
      lang: [
        '1. COPD GOLD III + LTOT (2 l/min): Sichert das chronische Hyperkapnie-Risiko (Ziel-SpO₂ strikt 88–92 %).',
        '2. Fieber (38,7 °C) + grün-gelbes Sputum seit 3 Tagen: Typischer Hinweis auf einen bakteriellen Atemwegsinfekt als häufigsten Auslöser einer AECOPD (~50 %).',
        '3. 6 wirkungslose Hübe Salbutamol: Zeigt ein Versagen der häuslichen Bedarfsmedikation (schwere Exazerbation, ggf. schlechte Inhalationstiefe -> Verneblermaske nötig).',
        '4. Engwinkelglaukom links: Entscheidende Kontraindikation für Ipratropiumbromid!'
      ] },
    { n: 'c3', typ: 'Fallfrage', fall: 'c1', q: 'Berechne den NEWS2 von Herrn M. (69 J.: AF 28, SpO₂ 81 % unter 2 l O₂, RR 155/90, HF 114, 38,7 °C, wach) mit der SpO₂-Skala 2 und bewerte ihn.',
      a: ['AF 3 + SpO₂ 3 + O₂-Gabe 2 + Temperatur 1 + RR 0 + HF 2 + Bewusstsein 0 = **11 Punkte**.',
        '**≥ 7 = hohes Risiko**, dazu zwei Kategorien mit 3 Punkten → sofortiges Handeln, Sepsis-Abklärung.'],
      lang: [
        '• Atemfrequenz 28/min (≥ 25/min): 3 Punkte',
        '• SpO₂ 81 % (Skala 2, ≤ 83 %): 3 Punkte',
        '• Supplementäre O₂-Gabe (2 l/min Konzentrator): 2 Punkte',
        '• Temperatur 38,7 °C (38,1–39,0 °C): 1 Punkt',
        '• Systolischer Blutdruck 155 mmHg (111–219 mmHg): 0 Punkte',
        '• Herzfrequenz 114/min (111–130/min): 2 Punkte',
        '• Bewusstsein Alert / GCS 15: 0 Punkte',
        'Gesamtpunktzahl = 11 Punkte (≥ 7 Punkte = hohes Risiko / Red Flag; zusätzlich 2 Einzelkategorien mit 3 Punkten). Trigger für sofortige Intervention und Sepsis-Abklärung in der Klinik (Infektfokus!).'
      ] },
    { n: 'c4', typ: 'Fallfrage', fall: 'c1', q: 'Wie lautet die Arbeitsdiagnose bei Herrn M. (69 J.), und welche Differenzialdiagnosen schließt du mit welchem Befund aus?',
      a: ['**Infektexazerbierte COPD (AECOPD)** GOLD III mit akuter respiratorischer Insuffizienz.',
        'Lungenödem: keine feuchten Rasselgeräusche. Spontanpneu: beidseits gleich abgeschwächt.',
        'Pneumonie / Sepsis: Fieber, NEWS2 11 → mitdenken.'],
      lang: [
        '**Arbeitsdiagnose:** Schwerste infektexazerbierte COPD (AECOPD) bei bekanntem GOLD-Stadium III mit akuter respiratorischer Insuffizienz.',
        '**Wichtige Differentialdiagnosen:** (1) Kardiales Lungenödem (bei bekannter Hypertonie und Stauungszeichen mit abzuklären – Lunge jedoch ohne feuchte Rasselgeräusche), (2) Spontanpneumothorax bei bekanntem Emphysem/Fassthorax (Auskultation jedoch beidseits gleich abgeschwächt, kein einseitig aufgehobenes AG) sowie (3) Pneumonie / Sepsis (Fieber 38,7 °C, NEWS2 = 11).'
      ] },
    { n: 'c5', typ: 'Fallfrage', fall: 'c1', q: 'Welche Basismaßnahmen ergreifst du bei Herrn M. (69 J.), wie steuerst du den Sauerstoff, und warum darf er die drei Etagen nicht laufen?',
      a: ['Kutschersitz belassen, Lippenbremse, Talk down, Monitoring (SpO₂, EKG, RR, etCO₂).',
        'O₂ titriert (z. B. 2–4 l/min), Ziel **88–92 %**, keine 15 l/min (CO₂-Narkose).',
        '**Gehverbot**: Laufen steigert den O₂-Verbrauch → Dekompensation → Tragetuch / Tragestuhl.'],
      lang: [
        '**Basismaßnahmen:** Kutschersitz/aufrechten Oberkörper belassen, ruhige Anleitung zur Lippenbremse (\'Talk down\'), kontinuierliches Monitoring (Pulsoxymetrie, EKG, RR alle 5 min, Kapnometrie erwägen), absolutes Gehverbot (Laufen über 3 Etagen steigert den O₂-Verbrauch massiv und führt zur Dekompensation -> Tragetuch/Raupenstuhl).',
        '**Sauerstofftherapie:** Titrierte O₂-Gabe (z. B. 2–4 l/min über Brille oder angepasste Maske mit ausreichendem Flow bei Vernebelung), Ziel-SpO₂ strikt 88–92 %. Keine unkritische 15 l/min-Dauergabe wegen Gefahr der CO₂-Narkose (Euler-Liljestrand-Aufhebung, Haldane-Effekt, gedämpfter hypoxischer Atemantrieb).'
      ] },
    { n: 'c6', typ: 'Fallfrage', fall: 'c1', q: 'Welche Medikamente gibst du Herrn M. (69 J.) nach BPR in welcher Dosis – und bei welchem Standardmedikament liegt eine absolute Kontraindikation vor?',
      a: ['**Salbutamol 2,5 mg** vernebelt (HF 114 = Bedarfstachykardie, keine KI).',
        '**Kein Ipratropium**: Engwinkelglaukom = absolute KI (Glaukomanfall bei Maskenleckage).',
        'i.v.-Zugang (VEL nur zum Offenhalten) + **Prednisolon 80 mg i.v.** früh.'],
      lang: [
        '• **Salbutamol:** Indiziert (keine symptomatische Tachykardie, da regelmäßiger SR 114/min als adäquate Stress-/Hypoxiereaktion ohne Instabilität). Dosierung: 2,5 mg inhalativ über Verneblermaske (Wdh. nach 10 min möglich).',
        '• Ipratropiumbromid (PRÜFER-FALLSTRICK!): Bei diesem Patienten besteht ein bekanntes Engwinkelglaukom links – laut SAA Ipratropiumbromid 2025 ist dies eine absolute Kontraindikation für die eigenverantwortliche Gabe durch den NotSan (Gefahr eines akuten Glaukomanfalls durch Mydriasis bei Maskenleckage). Daher KEIN Ipratropiumbromid geben!',
        '• **Prednisolon:** Nach Anlage eines i.v.-Zugangs (VEL nur zum Offenhalten wegen Rechtsherzbelastung!) sofort 80 mg Prednisolon i.v. (SAA 2025). Trotz verzögerten genomischen Wirkeintritts (30–60 min; erste unspezifische Effekte nach 10–20 min) muss es früh verabreicht werden, um das Schleimhautödem abzuschwellen und die β₂-Rezeptoren für Salbutamol zu sensibilisieren.'
      ] },
    { n: 'c7', typ: 'Fallfrage', fall: 'c1', q: 'Herr M. (69 J.) wird nach 12 min schläfrig (GCS 11, AF 9 flach, Silent Chest, HF 134 → 52): Wie deutest du das, warum jetzt keine NIV, und was tust du sofort?',
      a: ['**Ventilatorische Erschöpfung mit CO₂-Narkose**, Silent Chest = kein Luftfluss; Bradykardie = **Präfinalzeichen**.',
        'NIV kontraindiziert: Bewusstseinstrübung, fehlende Kooperation, insuffiziente Spontanatmung.',
        'Atemweg frei, **Beutel-Masken-Beatmung mit FiO₂ 1,0** (langsame Exspiration), Kapnografie, Reanimationsbereitschaft, ggf. EGA.'],
      lang: [
        '**Interpretation:** Der Patient erleidet eine akute ventilatorische Erschöpfung mit CO₂-Narkose (GCS 11, AF 9/min flach) und totaler Bronchialobstruktion (Silent Chest = kein Luftfluss mehr!). Der plötzliche Abfall der Herzfrequenz von 134 auf 52/min ist das Präfinalzeichen schwerster Hypoxie mit unmittelbar drohendem Herz-Kreislauf-Stillstand!',
        '**Warum NIV jetzt kontraindiziert ist:** Bei schwerer Bewusstseinstrübung (GCS 11, fehlende Kooperation), Bradypnoe/insuffizienter Spontanatmung und drohendem Atemstillstand ist CPAP/NIV nach SAA 2025 absolut kontraindiziert (Aspirations- und Erstickungsgefahr).',
        '**Sofortmaßnahme (BPR Atemwegsmanagement):** Atemwege durch Esmarch-Handgriff/Reklination freimachen, sofortige assistierte/kontrollierte Beutel-Masken-Beatmung mit FiO₂ 1,0 (15 l/min O₂ am Reservoir; langsames Exspirium beachten, um Auto-PEEP zu vermeiden!), Kapnografie anschließen, Defibrillator-/Reanimationsbereitschaft herstellen und ggf. EGA vorbereiten (bei Bewusstlosigkeit/Atemstillstand).'
      ] },
    { n: 'c8', typ: 'Fallfrage', fall: 'c1', q: 'Was re-evaluierst du bei Herrn M. (69 J.) engmaschig, und mit welchen Starteinstellungen hätte eine rechtzeitige NIV nach BPR begonnen?',
      a: ['SpO₂ (88–92 %; unter Beutelbeatmung zunächst FiO₂ 1,0), AF, Thoraxexkursion, Auskultation, HF / EKG, RR, GCS.',
        'NIV nach 10-for-10: **FiO₂ 0,4–1,0, PEEP 3, PS 5 mbar** → PS 8–12, PEEP 5–7 mbar.'],
      lang: [
        '**Re-Evaluation:** Kontinuierlich SpO₂ (Ziel 88–92 % bzw. unter akuter Beutelbeatmung bei Apnoe/Bradykardie zunächst FiO₂ 1,0 bis zur Stabilisierung), AF, Thoraxexkursion, Auskultation, HF/EKG, RR und Vigilanz (GCS). Hypothetische NIV-Startwerte (vor Erschöpfung, bei wachem Patienten nach 10-for-10 Pneumothorax-Ausschluss): Gemäß BPR Bronchialobstruktion 2025 Start mit angepasstem FiO₂ 0,4–1,0, PEEP 3 mbar und Pressure Support (PS) 5 mbar (schrittweise Steigerung PS auf 8–12 mbar, PEEP auf 5–7 mbar).'
      ] },
    { n: 'c9', typ: 'Fallfrage', fall: 'c1', q: 'Ab wann ist der Notarzt bei Herrn M. (69 J.) zwingend, und was übernimmt er über die NotSan-Kompetenz hinaus?',
      a: ['**Schon initial**: SpO₂ 81 %, Eigentherapie wirkungslos, Ipratropium wegen Glaukom nicht möglich; beim Twist höchste Priorität.',
        'NA: **Reproterol** 0,09 mg i.v., **MgSO₄** 2 g i.v., **RSI** (Esketamin + Midazolam + Relaxans), Intubation, PCV AF 6–10, I:E 1:3–1:4.'],
      lang: [
        'Die Notarzt-Nachforderung ist bereits initial zwingend (schwere Hypoxie SpO₂ 81 %, Wirkungslosigkeit der Eigentherapie, Engwinkelglaukom als KI für Ipratropium) und beim Twist hochprioritär (Vitalbedrohung, Silent Chest, Bradykardie). Bis zum NA-Eintreffen handelt der NotSan eigenverantwortlich nach § 2a NotSanG (O₂, Salbutamol, Prednisolon, Beutel-Masken-Beatmung). Der Notarzt übernimmt die erweiterte Pharmakotherapie (z. B. Reproterol 0,09 mg i.v., ggf. MgSO4 2 g i.v.) sowie als Ultima Ratio die Notfallnarkose (RSI mit Esketamin + Midazolam + Relaxans) und endotracheale Intubation (druckkontrollierte Beatmung mit AF 6–10/min, I:E 1:3–1:4).'
      ] },
    { n: 'c10', typ: 'Fallfrage', fall: 'c1', q: 'Welche Zielklinik wählst du für Herrn M. (69 J.), und wie lautet deine ISBAR-Übergabe?',
      a: ['Klinik mit internistischer Intensivstation, Pneumologie, Beatmung / Weaning; Voranmeldung **nicht-traumatologischer Schockraum**.',
        'ISBAR: dekompensierte infektexazerbierte COPD, Erschöpfung, Silent Chest, hypoxische Bradykardie; GOLD III, LTOT, Glaukom, Fieber; Salbutamol 2,5 mg + Prednisolon 80 mg, **kein Ipratropium**; Beutelbeatmung, RSI durch NA.'],
      lang: [
        '**Zielklinik:** Nächstgelegene geeignete Klinik mit internistischer Intensivstation, Pneumologie und Beatmungs-/Weaningkapazität (Anmeldung als nicht-traumatologischer Schockraum bei Beatmungspflichtigkeit/Präfinalzeichen).',
        '**Muster-Übergabe (ISBAR):**',
        '• **I:** NotSan Weber, RTW 3/83-1 mit NEF – Übergabe Herr M., 69 Jahre.',
        '• **S:** Dekompensierte infektexazerbierte COPD mit respiratorischer Erschöpfung, Silent Chest und hypoxischer Bradykardie.',
        '• **B:** COPD GOLD III mit 2 l/min LTOT und Engwinkelglaukom links bekannt; seit 3 Tagen Fieber (38,7 °C) und grün-gelbes Sputum.',
        '• **A:** Initial SpO₂ 81 %, AF 28/min, NEWS2 11 Pkt.; nach 2,5 mg Salbutamol inh. und 80 mg Prednisolon i.v. (kein Ipratropium wegen Glaukom) akuter Einbruch auf GCS 11, AF 9/min, Silent Chest und HF 52/min -> sofortige Beutel-Masken-Beatmung und RSI durch NA.',
        '• **R:** Sofortige Übernahme in den Schockraum zur BGA, fortgesetzten Beatmung und kalkulierten Antibiose auf der Intensivstation.'
      ] },
    { n: 'd1', typ: 'Warum-Frage', q: 'Warum entwickeln beatmete AECOPD-Patienten so leicht Auto-PEEP, wie führt er zum plötzlichen Blutdruckabfall, und was tust du sofort?',
      a: ['Halber Radius = **16-facher** Widerstand; instabile Bronchiolen kollabieren in der Exspiration.',
        'Bei hoher AF / kurzem Exspirium bleibt Luft gefangen → **Auto-PEEP** → intrathorakaler Druck ↑ → Hohlvenen komprimiert → **obstruktiver Schock**.',
        '**Disconnection** 20–30 s + manuelle Thoraxkompression, dann AF 6–8/min, I:E 1:3–1:4; nicht blind Volumen / Katecholamine, Spannungspneu prüfen.'],
      lang: [
        'Nach dem Hagen-Poiseuille-Gesetz (R proportional zu 1/r4) erhöht eine Halbierung des Bronchiolenradius den Strömungswiderstand um das 16-Fache. Durch Bronchospasmus, Schleimhautödem und zähes Sekret sowie den Verlust elastischer Rückstellkräfte beim Emphysem kollabieren die kleinen Atemwege während der Exspiration frühzeitig. Unter maschineller Beatmung (v. a. bei zu hoher Atemfrequenz oder zu kurzem Exspirium) kann das inspiratorisch zugeführte Volumen nicht vollständig ausgeatmet werden (Air-Trapping). Es entsteht ein intrinsischer Überdruck (Auto-PEEP / dynamische Überblähung), der den intrathorakalen Druck massiv ansteigen lässt, die Venae cavae komprimiert, den venösen Rückstrom zum rechten Herzen drosselt und so einen obstruktiven Schock mit plötzlichem Blutdruckabfall (z. B. 50/20 mmHg) auslöst. Sofortmaßnahme: Unverzügliches Disconnection-Manöver (Beatmungsschlauch für 20–30 s vom Tubus trennen + manuelle Thoraxkompression zur Entlastung der gefangenen Luft), danach Beatmung mit niedriger AF (6–8/min) und verlängertem Exspirium (I:E 1:3 bis 1:4).',
        '**Prüfer-Fallstrick:** Bei plötzlichem Blutdruckabfall nach Intubation eines Asthmatikers/COPD-Patienten nicht blind Volumen oder Katecholamine steigern, sondern sofort Auto-PEEP (Disconnection) und Spannungspneumothorax prüfen!'
      ] },
    { n: 'd2', typ: 'Theorie', q: 'Warum reicht reines CPAP bei der erschöpften AECOPD nicht, welche NIV-Startwerte nennt der BPR Bronchialobstruktion im Vergleich zur SAA CPAP / NIV, und wann brichst du ab?',
      a: ['**CPAP** schient nur die Atemwege (PEEP), entlastet die Atempumpe nicht; **NIV** = CPAP + Druckunterstützung → Atemarbeit ↓, CO₂-Elimination ↑.',
        '**BPR:** FiO₂ 0,4–1,0, **PEEP 3, PS 5** → PS 8–12, PEEP 5–7 mbar. **SAA CPAP / NIV (Hyperkapnie):** PEEP 0, PS 5.',
        'Vorher **10-for-10**; Abbruch: Erschöpfung, RR < 90, Bewusstseinstrübung, Intoleranz, Erbrechen / Aspiration, Pneumothorax.'],
      lang: [
        'Reines CPAP erzeugt nur einen konstanten positiven Atemwegsdruck (PEEP) zur inneren Lungenschienung (verhindert Bronchiolenkollaps, senkt die Schwelle zur Überwindung des Auto-PEEP), unterstützt aber den inspiratorischen Atemhub nicht – die erschöpfte Atempumpe wird nicht entlastet. Erst NIV (CPAP + Druckunterstützung PS/ASB) appliziert bei jedem Atemzug einen zusätzlichen inspiratorischen Überdruck, senkt aktiv die Atemarbeit, steigert das Tidalvolumen und verbessert die CO₂-Elimination.',
        '**10-for-10 Time-Out:** Vor Beginn jeder Überdruckbeatmung zwingend im Team prüfen, ob das Atemgeräusch seitengleich ist und ein Pneumothorax sicher ausgeschlossen wurde (Überdruck konvertiert einen einfachen Pneumothorax sofort in einen Spannungspneumothorax!). Einstellungen (Kollisionsregel): Der BPR Bronchialobstruktion 2025 nennt als Start FiO₂ 0,4–1,0 / PEEP 3 mbar /PS 5 mbar (Steigerung PS 8–12 mbar, PEEP 5–7 mbar); die allgemeine SAA CPAP/NIV 2025 nennt bei führender Hyperkapnie FiO₂ 0,4–1,0 / PEEP 0 mbar / PS 5 mbar (Steigerung PS 5–12 mbar).',
        '**Abbruchkriterien (SAA CPAP/NIV 2025):** Zunehmende respiratorische Erschöpfung, zunehmende Kreislaufdepression (RR < 90 mmHg), zunehmende Bewusstseinstrübung, Intoleranz sowie Erbrechen/Aspiration bzw. Pneumothorax.',
        '**Prüfer-Fallstrick:** Keine NIV bei Bewusstlosigkeit oder fehlenden Schutzreflexen erzwingen – Maske immer zuerst manuell vorhalten, bevor Haltebänder fixiert werden.'
      ] },
    { n: 'd3', typ: 'Theorie', q: 'Warum beatmet der Notarzt bei schwerer Obstruktion druckkontrolliert statt volumenkontrolliert, welche Beatmungsparameter gelten nach Intubation, und wie gehst du nach DOPE vor?',
      a: ['VCV erzwingt das Volumen → **Spitzendrücke** (Barotrauma, Pneu) und Air-Trapping → **PCV / BIPAP**.',
        '**AF 6–10/min, I:E 1:3–1:4, VT 4–6 ml/kg** Idealgewicht, PEEP 0–5 mbar, Ziel 88–92 %; permissive Hyperkapnie (pH > 7,20).',
        '**DOPE:** Dislokation, Obstruktion, Pneumothorax, Equipment.'],
      lang: [
        'Eine volumenkontrollierte Beatmung (VCV) erzwingt unabhängig vom Atemwegswiderstand ein fixes Tidalvolumen. Bei schwerer Obstruktion entstehen dadurch extrem hohe Spitzendrücke (Barotrauma-/Pneumothoraxgefahr) und bei fixem I:E-Verhältnis ein massives Air-Trapping. Daher wird nach Intubation druckkontrolliert (PCV / BIPAP) beatmet: AF 6–10/min, verlängertes Exspirium I:E 1:3 bis 1:4, niedriges Tidalvolumen 4–6 ml/kg Idealgewicht, PEEP niedrig (0–5 mbar) und SpO₂-Ziel 88–92 %. DOPE/HAND-Schema bei akutem Beatmungsproblem: Dislokation (Tubus verrutscht?), Obstruktion (Sekretpfropf, Abknicken, Bronchospasmus?), Pneumothorax (Spannungspneu?), Equipment (Geräte-/O₂-Ausfall, Leckage?); ergänzt durch HAND: Handbeatmung mit Beutel + O₂, Auskultation/Absaugen, Notarzt/Nachkontrolle (etCO₂, SpO₂), Dekompressionsprüfung (Auto-PEEP /Nadelentlastung).',
        '**Prüfer-Fallstrick:** Eine permissive Hyperkapnie (pH > 7,20) wird unter invasiver Beatmung bei schwerer Obstruktion bewusst in Kauf genommen – niemals durch hohe Atemfrequenzen eine Normokapnie erzwingen!'
      ] },
    { n: 'd4', typ: 'Warum-Frage', q: 'Warum gibst du Prednisolon bei der AECOPD des Erwachsenen trotz 30–60 min Latenz so früh, welche Medikamente eskaliert der Notarzt, und warum ist Esketamin zur RSI erste Wahl?',
      a: ['Prednisolon 80 mg i.v. wirkt genomisch verzögert, **β₂-permissiv** (resensibilisiert die Rezeptoren) → früh geben.',
        'NA: **Reproterol 0,09 mg** langsam i.v., **MgSO₄ 2 g** über 20 min.',
        '**Esketamin**: bronchodilatierend, Kreislauf stabil (Sympathikus); Cave **Hypersalivation** → Absaugbereitschaft; KI RR > 180/100, ACS.'],
      lang: [
        '**Synergismus:** Salbutamol (SABA; > 12 J.: 2,5 mg inh., Wdh. nach 10 min) aktiviert β₂-Rezeptoren (Gs -> cAMP hoch -> PKA hoch -> MLCK-Hemmung) zur raschen Bronchospasmolyse. Ipratropiumbromid (SAMA; > 12 J.: 0,5 mg inh., Wdh. nach 30 min) blockiert M1/M3-Rezeptoren (cGMP runter) [richtig: Gq → PLC → IP₃ / Ca²⁺ ↓, wie in Block 1] und hemmt vagale Bronchokonstriktion sowie Dyskrinie. Absolute KI (NotSan): Beide sind kontraindiziert bei Überempfindlichkeit und symptomatischer Tachykardie / Tachyarrhythmie; Ipratropium zudem bei Engwinkelglaukom und Alter < 6 J. (Salbutamol < 4 J.). Prednisolon (> 12 J.: 80 mg i.v.) hemmt über zytosolische Rezeptoren die Genexpression proinflammatorischer Zytokine (Lipocortin-1 hoch) und wirkt β₂-permissiv (stellt Ansprechbarkeit desensibilisierter β₂-Rezeptoren wieder her). Wegen der genomischen Latenz von 30–60 min muss es bereits präklinisch so früh wie möglich gegeben werden.',
        '**Notarzt-Eskalation:** Reproterol 0,09 mg langsam i.v. (> 1 min) und Magnesiumsulfat 2 g i.v. über 20 min. RSI-Narkose: Esketamin (0,5–1 mg/kg i.v.) + Midazolam (+ Rocuronium) wird bevorzugt, da Esketamin selbst bronchodilatatorisch wirkt und den Kreislauf über Sympathikusaktivierung stabilisiert; wegen ausgeprägter Hypersalivation ist eine sofortige Absaugbereitschaft zwingend (cave: KI bei RR > 180/100 mmHg, ACS).',
        '**Prüfer-Fallstrick:** Kollisionsregel SAA/BPR 2025: Verbindlich sind 2,5 mg Salbutamol inh. und 80 mg Prednisolon i.v. (Lehrbücher nennen teils 5 mg bzw. 100–250 mg).'
      ] },
    { n: 'd5', typ: 'Theorie', q: 'AECOPD beim alten Patienten: Welche Konsequenz haben ein Asthma-COPD-Overlap (ACOS), eine Betablocker-Vormedikation und fehlendes Fieber, und was machst du vor NIV mit einer festsitzenden Zahnprothese?',
      a: ['**ACOS**: Ziel 88–92 %; **Betablocker** schwächen Salbutamol; Fieber fehlt oft trotz Infekt → spät erkannt.',
        'Festsitzende Prothese **belassen** (Maskendichtigkeit), nur lockere entfernen.'],
      lang: [
        '**Geriatrie & ACOS:** Ältere Patienten zeigen häufig ein Asthma-COPD-Overlap-Syndrom (ACOS, Ziel-SpO₂ 88–92 %) sowie kardiale Komorbiditäten (KHK, VHF, Herzinsuffizienz – kardiales Lungenödem ist häufiger Trigger einer AECOPD!). Vormedikation mit Betablockern (z. B. Bisoprolol) kann β₂-Mimetika abschwächen; durch verzögerte Hypoxie-/Hyperkapnie-Antwort sowie fehlendes Fieber (trotz Infekt/Sepsis) und Exsikkose wird die Dekompensation oft spät erkannt. Bei Zahnlosigkeit verbessert eine belassene, festsitzende Zahnprothese die Maskenabdichtung (lockere Prothese entfernen!). LTOT: Langzeitsauerstofftherapie (≥ 15–16 h/Tag bei chronischer Hypoxämie); im Notfall Flow schrittweise um 1–2 l/min über Basisflow auf Ziel-SpO₂ 88–92 % anpassen. Heimbeatmung (ISB/HMV): Bei erschöpften Heimbeatmungspatienten vorhandenes Heimbeatmungsgerät und Beatmungsplan mitführen bzw. nutzen, bei Tracheostoma Innenkanüle auf Sekretverlegung prüfen.',
        '**Prüfer-Fallstrick:** Nie automatisch 15 l/min O₂ bei LTOT-Patienten belassen – aber bei schwerer Hypoxie auch nicht auf O₂ verzichten.'
      ] },
    { n: 'd6', typ: 'Theorie', q: 'AECOPD bei Langzeit-Sauerstofftherapie (LTOT) oder Heimbeatmung: Wie passt du den Sauerstofffluss an, und was gehört beim heimbeatmeten Patienten mit in den RTW?',
      a: ['**LTOT**: Flow um **1–2 l/min** über die Heim-Flussrate steigern, Ziel **88–92 %**; nie automatisch 15 l/min, bei schwerer Hypoxie aber nicht auf O₂ verzichten.',
        '**Heimbeatmung**: Transport unter laufendem eigenem Gerät (Akku ≥ 1 h) mit Ersatzgerät, Zubehör, Beatmungsplan und Ersatz-Trachealkanüle; Innenkanüle auf Sekret prüfen.',
        'Geräteausfall: Beatmungsbeutel mit hohem FiO₂ über das Tracheostoma + Notarzt.'],
      lang: [
        '• Langzeit-Sauerstofftherapie (LTOT) & Heimbeatmung (ISB/HMV): Bei LTOT (≥ 15–16 h/Tag) initial 1–2 l/min über die Heim-Flussrate steigern (Ziel-SpO₂ 88–92 %; Befeuchter ab ≥ 2 l/min). Bei außerklinisch beatmeten Patienten (NIV/invasiv über Tracheostoma): Transport unter laufendem Heimbeatmungsgerät (Akku ≥ 1 h) mit Ersatzgerät, Zubehör und Ersatztrachealkanüle. Bei Geräteausfall/Akutproblem sofort Wechsel auf Beatmungsbeutel mit höchstem FiO₂ über Tracheostoma + NA-Ruf.'
      ] },
    { n: 'e1', typ: 'Fallfrage', fall: 'e1', q: 'Wie bewertest du den Ersteindruck von Herrn W. (72 J.), und wie reagierst du auf die vom Nachbarn eingestellten 8 l/min O₂ bei SpO₂ 94 % und GCS 13?',
      a: ['Kritisch: führendes **B-Problem** (AF 32, Einziehungen, Schaukelatmung, extrem leises AG), dazu **D** (GCS 13) und C (HF 116, Rekap 2,5 s).',
        '8 l/min = Überoxygenierung → **CO₂-Narkose** (Atemantrieb, Euler-Liljestrand, Haldane).',
        'O₂ sofort auf **88–92 %** herunter titrieren (z. B. 2–3 l/min) – nicht abdrehen (Rebound-Hypoxämie).'],
      lang: [
        '**Ersteindruck (<c>ABCDE):** Kritisch kranker Patient mit führendem B-Problem (AF 32/min, Einziehungen, Schaukelatmung, extrem leises Atemgeräusch) und bereits manifestem D-Problem (GCS 13, Verwirrtheit, Somnolenz) sowie begleitender C-Problematik (Tachykardie 116/min, verlängerte Rekap-Zeit 2,5 s). Bewertung der 8 l/min O₂: Die unkontrollierte Steigerung auf 8 l/min hat den Patienten auf SpO₂ 94 % überoxygeniert und über die 3-Säulen-CO₂-Narkose (Ausfall hypoxischer Atemantrieb + Euler-Liljestrand + Haldane-Effekt) die akute Hyperkapnie mit Vigilanzminderung (GCS 13) ausgelöst bzw. aggraviert. Sofortige Reduktion der O₂-Zufuhr auf Zielkorridor 88–92 % (z. B. zunächst 2–3 l/min über Brille/angepassten Flow).',
        '**Prüfer-Fallstrick:** O₂ nicht komplett abdrehen (Rebound-Hypoxämie!), sondern sofort kontrolliert auf 88–92 % heruntertitrieren.'
      ] },
    { n: 'e2', typ: 'Fallfrage', fall: 'e1', q: 'Was folgerst du bei Herrn W. (72 J.) aus LTOT mit Heim-NIV, eitrigem Sputum, Bisoprolol und Unterschenkelödemen für Gefährdung und Medikation?',
      a: ['GOLD IV + LTOT + Heim-NIV: chronische Hyperkapnie, Atempumpe kurz vor Dekompensation.',
        'Sputum + 38,4 °C: bakterieller Infekt (Sepsis mitdenken).',
        '**Bisoprolol** schwächt Salbutamol → **Ipratropium** besonders wertvoll (wirkt β₂-unabhängig).',
        'Ödeme + Halsvenenstauung: Cor pulmonale / Rechtsherzbelastung.'],
      lang: [
        '**COPD GOLD IV + LTOT + Heim-NIV:** Hochgradige chronische Hyperkapnie-Neigung; die Atempumpe steht kurz vor der Dekompensation. Gelb-grünes Sputum + Temp. 38,4 °C: Typischer bakterieller Atemwegsinfekt als AECOPD-Trigger (erfordert in der Klinik BGA + kalkulierte Antibiose, zudem Sepsis-Screening beachten). 6 Hübe Salbutamol wirkungslos: Schwere therapierefraktäre Obstruktion mit drohender Erschöpfung. Bisoprolol 5 mg (Beta-Blocker): Kann die Wirkung von inhalativem Salbutamol abschwächen (kompetitiver Antagonismus am beta-Rezeptor) und eine noch stärkere Tachykardie maskieren. Unterschenkelödeme + Halsvenenstauung: Hinweis auf ein vorbestehendes chronisches Cor pulmonale bzw. Rechtsherzbelastung (oder begleitende kardiale Dekompensation).',
        '**Prüfer-Fallstrick:** Bei fehlendem Ansprechen auf Salbutamol unter Betablocker-Therapie ist die Kombination mit dem Anticholinergikum Ipratropiumbromid besonders wertvoll, da es über M3-Rezeptoren unabhängig vom β₂-Rezeptor wirkt.'
      ] },
    { n: 'e3', typ: 'Fallfrage', fall: 'e1', q: 'Berechne den NEWS2 von Herrn W. (72 J.: AF 32, SpO₂ 94 % unter O₂, 38,4 °C, RR 155/90, HF 116, neu verwirrt) und begründe die SpO₂-Skala.',
      a: ['**Skala 2** (gesichertes Hyperkapnierisiko).',
        'AF 3 + SpO₂ 1 + O₂-Gabe 2 + Temperatur 1 + RR 0 + HF 2 + Bewusstsein (C) 3 = **12 Punkte**.',
        'Hohes Risiko, zweimal 3 Punkte → Notarztindikation.'],
      lang: [
        'Da ein gesichertes Hyperkapnie-Risiko (COPD GOLD IV mit LTOT) vorliegt, muss zwingend SpO₂-Skala 2 angewendet werden! Berechnung aus den Initialwerten: AF 32/min (≥ 25): 3 Pkt. | SpO₂ 94 % unter O₂-Gabe (Skala 2: 93–94 % unter O₂): 1 Pkt. | Supplementärer O₂: +2 Pkt. | Temperatur 38,4 °C (38,1–39,0): 1 Pkt. | RRsyst 155 mmHg (111–219): 0 Pkt. | HF 116/min (111–130): 2 Pkt. | Bewusstsein GCS 13 / neu verwirrt (ACVPU = C): 3 Pkt. Gesamtpunktzahl: 3 + 1 + 2 + 1 + 0 + 2 + 3 = 12 Punkte! Bewertung: Hohes Risiko (≥ 7 Punkte) und zweifach ein Einzelwert von 3 Punkten -> akute vitale Bedrohung mit sofortigem Handlungsbedarf und Notarztindikation.',
        '**Prüfer-Fallstrick:** Typischer Examensfehler: Anwendung von SpO₂-Skala 1 (bei 94 % gäbe es dort 1 Punkt, bei 90 % wären es fälschlich 3 Punkte statt 0 Punkte in Skala 2) oder Vergessen der +2 Punkte für supplementären O₂.'
      ] },
    { n: 'e4', typ: 'Fallfrage', fall: 'e1', q: 'Wie lautet die Arbeitsdiagnose bei Herrn W. (72 J.), und wie grenzt du Lungenödem, Pneumonie / Sepsis und Pneumothorax ab?',
      a: ['**Infektexazerbierte COPD** mit beginnender hyperkapnischer Dekompensation (GCS 13) bei Cor pulmonale.',
        'Lungenödem: feuchte Rasselgeräusche fehlen. Sepsis: Fieber, Sputum, **qSOFA 2** (AF ≥ 22, GCS < 15).',
        'Pneumothorax: AG seitengleich leise – vor NIV trotzdem gezielt ausschließen.'],
      lang: [
        '**Arbeitsdiagnose:** Schwerste infektexazerbierte COPD (AECOPD) mit beginnender hyperkapnischer Dekompensation (CO₂-Narkose, GCS 13) bei chronischem Cor pulmonale. Differentialdiagnosen: (1)',
        '**Kardiales Lungenödem:** Zeigt feuchte, brodelnde Rasselgeräusche statt extrem leisem Atemgeräusch/Giemen und profitiert von CPAP + Nitro/Furosemid; kann aber als Trigger begleitend vorliegen. (2) Pneumonie / Sepsis: Fieber 38,4 °C, eitriges Sputum und NEWS2 12 erfüllen auch Sepsis-Kriterien (qSOFA 2: AF ≥ 22 + GCS < 15!) -> daher in Klinik Blutkulturen/Antibiose und Kreislauf engmaschig überwachen. (3) Spontan-/Spannungspneumothorax: Bei Emphysembullae häufig; dagegen spricht hier das beidseits seitengleiche (wenn auch leise) Atemgeräusch, muss aber vor NIV zwingend ausgeschlossen bleiben.',
        '**Prüfer-Fallstrick:** qSOFA ist bei Herrn W. ebenfalls positiv (2 Punkte: AF 32 ≥ 22 und GCS 13 < 15) – Infektfokus und Sepsis immer mitdenken!'
      ] },
    { n: 'e5', typ: 'Fallfrage', fall: 'e1', q: 'Welche Basismaßnahmen ergreifst du bei Herrn W. (72 J.), und wie hältst du den Ziel-SpO₂ ein, obwohl der Vernebler 6–8 l/min Gasfluss braucht?',
      a: ['Kutschersitz, Lippenbremse, Talk down, nicht belasten; Monitoring inkl. etCO₂ / Vigilanz.',
        'Vernebler mit **Druckluft** betreiben und O₂ getrennt titrieren – oder O₂-Verneblung kurz halten.',
        'SpO₂ und Vigilanz lückenlos überwachen, bei > 92 % / Somnolenz Flow sofort anpassen.'],
      lang: [
        '**Basismaßnahmen:** Aufrechte Sitzlagerung (Kutschersitz belassen, solange kreislaufstabil und noch wach), Anleitung zur Lippenbremse (erzeugt endexspiratorischen Gegendruck gegen Bronchiolenkollaps), ruhige verbale Führung (Talk down, Angstabbau), Patient keinesfalls belasten/laufen lassen. Engmaschiges Monitoring (EKG, NIBP, SpO₂, AF, Kapnometrie/Vigilanz). Sauerstoff-Praxis unter Verneblung: Die Verneblermaske benötigt einen Treibgas-Flow von ca. 6–8 l/min. Um bei COPD den Ziel-SpO₂ von 88–92 % nicht zu überschreiten, wird der Vernebler idealerweise mit Druckluft (falls vorhanden) betrieben und O₂ separat titriert, oder bei O₂-Verneblung die Dauer streng begrenzt und SpO₂ + Vigilanz lückenlos überwacht (bei Anstieg > 92 % bzw. zunehmender Somnolenz Flow sofort anpassen).',
        '**Prüfer-Fallstrick:** Patienten unter laufender O₂-Verneblung niemals unbeobachtet lassen, da eine schleichende Hyperkapnie sofort zur Somnolenz führt.'
      ] },
    { n: 'e6', typ: 'Fallfrage', fall: 'e1', q: 'Welche Medikamente gibst du Herrn W. (72 J.) nach BPR, warum leitest du eine NIV ein, und mit welchem Team-Check und welchen Startwerten?',
      a: ['HF 116 = Bedarfstachykardie, kein Glaukom → **Salbutamol 2,5 mg** + **Ipratropium 0,5 mg** inh., i.v.-Zugang + **Prednisolon 80 mg i.v.**',
        'NIV: schwere Atemarbeit, beginnende Hyperkapnie, Schutzreflexe noch erhalten.',
        '**10-for-10**, dann FiO₂ 0,4–1,0, **PEEP 3, PS 5 mbar** → PS 8–12 (hier 10); Maske erst vorhalten.'],
      lang: [
        '**KI-Prüfung:** HF 116/min bei RR 155/90 mmHg entspricht einer kompensierten Bedarfstachykardie (keine symptomatische Tachyarrhythmie); Engwinkelglaukom nicht bekannt -> Gabe zulässig. Medikation nach BPR Bronchialobstruktion 2025: (1) Salbutamol 2,5 mg inhalativ (Wdh. nach 10 min möglich), (2) Ipratropiumbromid 0,5 mg inhalativ (Augenschutz beachten), (3) peripherer i.v.-Zugang (SAA) + Prednisolon 80 mg i.v. NIV-Einleitung: Indiziert wegen schwerer Atemarbeit/Erschöpfung und beginnender Hyperkapnie bei noch erhaltenen Schutzreflexen (GCS 13). Zwingend vorher 10-for-10 Time-Out (seitengleiches AG, Pneumothorax ausgeschlossen). Starteinstellung (BPR Bronchialobstruktion 2025): FiO₂ 0,4–1,0 (Ziel-SpO₂ 88–92 %), PEEP 3 mbar, PS 5 mbar; Maske zuerst manuell vorhalten, dann schrittweise Steigerung PS auf 8–12 mbar (hier 10 mbar).',
        '**Prüfer-Fallstrick:** Wegen der nur kurzen Besserung unter NIV darf der Zeitpunkt für den Abbruch bei sekundärer Verschlechterung nicht verpasst werden.'
      ] },
    { n: 'e7', typ: 'Fallfrage', fall: 'e1', q: 'Herr W. (72 J.) erbricht unter NIV bei GCS 7, AF 6 und HF 48: Welche Akutgefahren liegen vor, in welcher Reihenfolge handelst du, und welche RSI-Medikamente wählt der Notarzt?',
      a: ['NIV-Abbruchkriterium (Bewusstlosigkeit, **Aspiration**), Erschöpfung, Bradykardie = Präfinalzeichen.',
        '1. NIV ab, Maske weg; 2. Seitenlage / **Absaugen**; 3. **Beutel-Masken-Beatmung** 100 % O₂ (8–10/min, lange Exspiration, Guedel / Wendl, ggf. EGA); 4. Defi-Pads.',
        'RSI: **Esketamin** (bronchodilatierend, kreislaufstabil) + Midazolam + Rocuronium.'],
      lang: [
        '**Akutgefahren:** Absolutes NIV-Abbruchkriterium (Bewusstlosigkeit GCS 7, Erbrechen mit akuter Aspirationsgefahr!), respiratorische Erschöpfung (Schnappatmung AF 6/min, SpO₂ 76 %) und Umschlag der Tachykardie in eine Bradykardie (48/min) als Präfinalzeichen schwerster Hypoxie (unmittelbare Reanimationsgefahr!). Sofortmaßnahmen: (1) NIV sofort abbrechen und Maske abnehmen, (2) Seitenlage / Absaugbereitschaft & sofortiges Absaugen des Mund-Rachen-Raums, (3) Beutel-Masken-Beatmung mit 100 % O₂, PEEP-Ventil, Guedel-/Wendl-Tubus und verlängerter Exspiration (langsame Frequenz ~8–10/min zur Präoxygenierung und Hypoxie-Beseitigung; ggf. EGA-Anlage bis NA-Intubation, falls Maskenbeatmung insuffizient), (4) sofortige Reanimationsbereitschaft (Defi-Pads).',
        '**RSI-Wahl (Esketamin + Midazolam + Rocuronium):** Esketamin wirkt direkt bronchodilatatorisch, erhält den Sympathikotonus und verhindert bei diesem kritisch erschöpften Patienten einen narkoseinduzierten Kreislaufkollaps (Midazolam verhindert psychotrope Albträume; Rocuronium sichert optimale Intubationsbedingungen).',
        '**Prüfer-Fallstrick:** Bei Erbrechen und GCS 7 niemals die NIV-Maske auf das Gesicht pressen – sofort abnehmen und absaugen!'
      ] },
    { n: 'e8', typ: 'Fallfrage', fall: 'e1', q: 'Nach Intubation stürzt der Blutdruck von Herrn W. (72 J.) unter VCV mit AF 14 und I:E 1:1,5 auf 55/25: Welche zwei Ursachen wägst du ab, was tust du sofort, und wie stellst du danach ein?',
      a: ['**Auto-PEEP** (zu wenig Exspirationszeit) vs. **Spannungspneumothorax**.',
        '**Disconnection** 20–30 s + Thoraxkompression, gleichzeitig auskultieren; einseitig still → Nadeldekompression.',
        'Danach **PCV / BIPAP**, AF 6–10, **I:E 1:3–1:4**, VT 4–6 ml/kg, PEEP 0–5 mbar.'],
      lang: [
        '**Differentialdiagnose des Schocks:** (1) Dynamische Überblähung (Auto-PEEP) durch falsche Standardeinstellung (VCV, AF 14/min, I:E 1:1,5 lässt keine Zeit zur Exspiration -> massiver intrathorakaler Druck -> Cava-Kompression) vs. (2) Spannungspneumothorax unter Überdruckbeatmung (einseitig fehlendes AG, hypersonorer Klopfschall). Sofortmaßnahme: Unverzügliches Disconnection-Manöver (Beatmungsschlauch für 20–30 Sekunden vom Tubus diskonnektieren + vorsichtige manuelle Thoraxkompression zur Entweichung der gefangenen Luft; gleichzeitig Auskultation zum Ausschluss eines einseitigen Spannungspneumothorax – bei Spannungspneu sofortige Nadeldekompression 2. ICR MCL / 4. ICR vordere Axillarlinie). Anpassung der Beatmungsparameter: Umstellung auf druckkontrollierte Beatmung (PCV/BIPAP), AF 6–10/min, I:E 1:3 bis 1:4 (maximale Exspirationszeit), VT 4–6 ml/kg IBW und niedriger PEEP (0–5 mbar).',
        '**Prüfer-Fallstrick:** Ein Pmax-Alarm unter VCV bei gleichzeitigem RR-Sturz und gestauten Halsvenen ist das klassische Lehrbuchbild des Auto-PEEP-Schocks.'
      ] },
    { n: 'e9', typ: 'Fallfrage', fall: 'e1', q: 'Was überwachst du bei Herrn W. (72 J.) nach der Intubation, und welche zwei Fallstricke hat die etCO₂-Messung bei COPD und im Schock?',
      a: ['EKG, NIBP alle 2–3 min, SpO₂ 88–92 %, Kapnografie, Spitzendruck / VT, Auskultation.',
        'COPD: etCO₂-PaCO₂-Differenz bis **> 15–20 mmHg** → etCO₂ unterschätzt die Hyperkapnie.',
        'Plötzlicher **etCO₂-Abfall** = HZV-Einbruch (z. B. Auto-PEEP), nicht Hyperventilation → AF nicht erhöhen.'],
      lang: [
        '**Re-Evaluation:** Kontinuierliches 3-/12-Kanal-EKG, NIBP alle 2–3 min, SpO₂ (Ziel 88–92 %), Kapnografie (etCO₂-Kurve und Trend), Spitzendruck/Atemzugvolumen am Respirator und Auskultation (Seitengleichheit). Fallstrick 1 (etCO₂-PaCO₂-Differenz): Physiologisch liegt etCO₂ ca. 3–5 mmHg unter PaCO₂; bei schwerer COPD mit massivem V/Q-Mismatch und Totraumventilation kann diese Differenz auf > 15–20 mmHg anwachsen (etCO₂ unterschätzt die reale Hyperkapnie deutlich!). Fallstrick 2 (etCO₂ im Schock): Ein plötzlicher Abfall des etCO₂ bei unveränderter Beatmung weist nicht auf Hyperventilation, sondern auf einen akuten Einbruch des Herzzeitvolumens/Blutdrucks (z. B. durch Auto-PEEP) hin, da weniger CO₂ zur Lunge transportiert wird.',
        '**Prüfer-Fallstrick:** Niemals die Atemfrequenz erhöhen, wenn das etCO₂ im Schock plötzlich abfällt – zuerst Kreislauf und Auto-PEEP prüfen!'
      ] },
    { n: 'e10', typ: 'Fallfrage', fall: 'e1', q: 'Wie entscheidest du bei Herrn W. (72 J.) über Transportzeitpunkt und Zielklinik, und wie lautet deine ISBAR-Übergabe?',
      a: ['Nach Atemwegssicherung, Disconnection und PCV (AF 8, I:E 1:3) zügiger Transport; Maximalversorger mit Intensiv / Pneumologie, **nicht-traumatologischer Schockraum**.',
        'ISBAR: intubierte infektexazerbierte COPD, hyperkapnische Dekompensation, Auto-PEEP-Schock; GOLD IV, LTOT, Heim-NIV, **8 l/min durch den Nachbarn**; Medikamente, NIV-Versuch, RSI; jetzt RR 115/70, SpO₂ 90 %.'],
      lang: [
        '**Taktik & Zielklinik:** Nach Atemwegssicherung, erfolgreichem Disconnection-Manöver und Umstellung auf PCV (AF 8/min, I:E 1:3) zügiger Transport mit Sonder- und Wegerechten unter kontinuierlichem Monitoring.',
        '**Zielklinik:** Maximalversorger / Klinik mit internistischer Intensivstation, Pneumologie und Weaning-/Beatmungskapazität (Voranmeldung als nicht-traumatologischer Schockraum).',
        '**ISBAR-Übergabe:**',
        '**I:** NotSan/NA RTW 1/83-1 – Übergabe Herr W., 72 Jahre.',
        '**S:** Intubationspflichtige infektexazerbierte COPD mit hyperkapnischer Dekompensation und passagerem Auto-PEEP-Schock.',
        '**B:** COPD GOLD IV mit LTOT (2 l/min) und Heim-NIV, seit 3 Tagen eitriges Sputum/Fieber 38,4 °C; präklinisch zunächst 8 l/min O₂ durch Angehörige erhalten.',
        '**A:** Initial GCS 13, AF 32, NEWS2 12 Pkt. Nach Salbutamol 2,5 mg + Ipratropium 0,5 mg inh., 80 mg Prednisolon i.v. und NIV-Versuch sekundär GCS 7, Erbrechen, Bradykardie 48/min -> RSI (Esketamin/Midazolam/Rocuronium). Nach Disconnection-Manöver bei Auto-PEEP unter PCV (AF 8/min, I:E 1:3, FiO₂ 0,5) nun stabil bei RR 115/70 mmHg, HF 92/min, SpO₂ 90 %.',
        '**R:** Sofortige Übernahme in den Schockraum / auf die Intensivstation, BGA, Röntgen-Thorax und kalkulierte Antibiose.',
        '**Prüfer-Fallstrick:** Die Information über die initiale 8 l/min O₂-Gabe und das erfolgreiche Disconnection-Manöver gehört zwingend in die Übergabe.'
      ] },
    { n: 'k1', typ: 'Kurzabfrage', q: 'AECOPD: Welche Leitsymptome, Auslöser und Zeichen eines Cor pulmonale erkennst du?',
      a: ['Dyspnoe bis Orthopnoe, verlängertes Exspirium, Giemen / Brummen, **produktiver Husten**, Kutschersitz, Lippenbremse, Zyanose.',
        'Auslöser: ~50 % **bakterieller Infekt**, virale Infekte, Kälte, Schadstoffe.',
        'Cor pulmonale: **gestaute Halsvenen, Beinödeme**.'] },
    { n: 'k2', typ: 'Kurzabfrage', q: 'AECOPD: Welche Differenzialdiagnosen grenzt du ab, und woran erkennst du sie?',
      a: ['**Asthma** (jünger, reversibel), **Lungenödem** (feuchte Rasselgeräusche), **LAE** (perakut, freie Lunge).',
        '**Pneumothorax** (einseitig still, hypersonor – Bulla), **Pneumonie / Sepsis** (Fieber, einseitiges Rasseln), Aspiration (Stridor).'] },
    { n: 'k3', typ: 'Kurzabfrage', q: 'AECOPD beim Erwachsenen: Welche Therapiestufen nach BPR Bronchialobstruktion mit SAA-Dosen und O₂-Ziel?',
      a: ['O₂ titriert, **SpO₂ 88–92 %**; Kutschersitz, Lippenbremse, nicht laufen.',
        '**Salbutamol 2,5 mg** → **Ipratropium 0,5 mg** (nicht bei Glaukom) → i.v.-Zugang + **Prednisolon 80 mg i.v.**',
        '**NIV** (FiO₂ 0,4–1,0, PEEP 3, PS 5 mbar) bei Erschöpfung; symptomatische Tachykardie: keine β₂-Mimetika / kein Ipratropium.'] },
    { n: 'k4', typ: 'Kurzabfrage', q: 'AECOPD: Welche Red Flags kennst du, welches SpO₂-Ziel und welche NEWS2-Skala gelten, ist Ipratropium laut SAA bei Engwinkelglaukom erlaubt, und welche zwei Ursachen prüfst du bei Blutdruckabfall nach Intubation?',
      a: ['Somnolenz unter O₂ = CO₂-Narkose; **Silent Chest**, Bradykardie = präfinal.',
        'Ziel **SpO₂ 88–92 %**, NEWS2 mit **SpO₂-Skala 2** (gesichertes Hyperkapnierisiko); Ipratropium bei **Engwinkelglaukom** = SAA-Kontraindikation (nicht geben).',
        'Vor NIV Pneumothorax ausschließen; RR-Sturz nach Intubation: **Auto-PEEP** (→ Disconnection) oder **Spannungspneumothorax** (→ Nadeldekompression).'] },
    { n: 'k5', typ: 'Kurzabfrage', q: 'AECOPD-Eskalation: Welche Einstellwerte gelten für den NIV-Start nach BPR und für die invasive Beatmung durch den Notarzt, und wie lange dauert das Disconnection-Manöver?',
      a: ['NIV (BPR): FiO₂ **0,4–1,0**, PEEP **3**, PS **5** → PS 8–12, PEEP 5–7 mbar.',
        'Beatmung (NA): **PCV / BIPAP**, AF **6–10/min**, I:E **1:3–1:4**, VT **4–6 ml/kg** IBW.',
        'Disconnection **20–30 s** + Thoraxkompression.'] }
  ]
});
