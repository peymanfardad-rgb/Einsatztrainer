/* Klinische Bilder – Paket 4: Trauma & Umwelt (Fahrplan 28 Teil 6). Format: js/klinbilder.js.
 * Grundlage: Krankheitsbilder (data/krankheitsbilder: thorax, polytrauma, sht, organtrauma, hypothermie, verbrennung, traumamed – gegen SAA/BPR 2025 geprüft),
 * Themenfeld 7, SAA 2025 (Thoraxentlastung > 8 cm 2. ICR MCL / 4. ICR VAL, Beckenschlinge über den Trochanteren, Tranexamsäure 15 mg/kg max. 1 g ≤ 3 h),
 * BPR Hypothermie (Swiss Staging), BPR Verbrennung (keine Kühlung durch den RD, VEL ab 30 % VKOF max. 1 l/h, kein Cortison), S3-LL Polytrauma
 * (permissive Hypotonie 80–90 mmHg, mit SHT / Spinaltrauma ≥ 90–100) und die Fälle der App. Blitzunfall: Lehrbuchwissen.
 * Verbrennung beim Kind → Paket 5. Karten-id kv-<id>-<n>: n nie ändern. */
window.ET_KV = window.ET_KV || [];
window.ET_KV.push(
  {
    id: 'spannungspneu', name: 'Spannungspneumothorax', bereich: 4, kurz: 'Ventilmechanismus: Luft im Pleuraspalt verdrängt Lunge und Mediastinum – obstruktiver Schock',
    leit: ['Zunehmende Atemnot, Tachypnoe, SpO₂-Abfall', 'Einseitig abgeschwächtes bis fehlendes Atemgeräusch, hypersonorer Klopfschall', 'Tachykardie, Hypotonie (obstruktiver Schock)', 'Gestaute Halsvenen – fehlen bei gleichzeitigem Blutverlust!', 'Unter Beatmung: Beutel geht immer schwerer, Beatmungsdruck steigt; Hautemphysem; Trachealverschiebung spät'],
    dd: ['Hämatothorax (Klopfschall gedämpft, Halsvenen flach)', 'Perikardtamponade (Atemgeräusch seitengleich, leise Herztöne)', 'Einfacher Pneumothorax (kreislaufstabil)', 'Lungenkontusion', 'Einseitige Intubation / Tubus- oder EGA-Fehllage'],
    red: ['Entlastung nach SAA: Kanüle > 8 cm, 2. ICR Medioklavikularlinie oder 4. ICR vordere Axillarlinie; zweite Punktion erlaubt', 'Schock + einseitig fehlendes Atemgeräusch nach Trauma: nicht auf gestaute Halsvenen warten', 'Traumatischer Kreislaufstillstand: beidseits entlasten', 'Auch ohne Trauma möglich: Emphysemblase bei COPD, unter Beatmung'],
    faelle: ['spannungspneu', 'leiter'], src: 'Krankheitsbild „Thoraxtrauma & Spannungspneumothorax“ (Kompendium) · SAA 2025 Thoraxentlastungspunktion · Fälle „Vom Motorrad gegen die Leitplanke“, „Sechs Meter von der Leiter“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '38 J., männlich, mit dem Motorrad gegen die Leitplanke, hält sich die rechte Brustseite. Er atmet schnell und flach, die Lippen sind bläulich. Rechts kein Atemgeräusch, Klopfschall rechts hypersonor, Knistern unter der Haut an der rechten Brustwand, Halsvenen gestaut. AF 34/min, SpO₂ 82 %, HF 132/min, RR 78/50 mmHg.',
        falsch: [['Hämatothorax', 'Auch einseitig leises Atemgeräusch – aber der Klopfschall wäre gedämpft und die Halsvenen durch den Blutverlust flach.'], ['Perikardtamponade', 'Gestaute Halsvenen und Schock passen, aber das Atemgeräusch wäre beidseits gleich, der Klopfschall normal.'], ['Einfacher Pneumothorax', 'Ein einfacher Pneu macht keinen Schock und keine gestauten Halsvenen.']],
        warum: ['Einseitig fehlendes Atemgeräusch + hypersonorer Klopfschall', 'Obstruktiver Schock: Hypotonie, Tachykardie, gestaute Halsvenen', 'Hautemphysem nach Thoraxtrauma → sofort entlasten (SAA)'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Spannungspneumothorax unter Beatmung',
        txt: '45 J., männlich, Sturz vom Dach, GCS 6, ihr beatmet über eine Larynxmaske mit dem Beutel. Nach zehn Minuten geht der Beutel immer schwerer, die SpO₂ fällt von 94 auf 80 %, RR von 100/60 auf 70/40 mmHg, HF 148/min. Links ist das Atemgeräusch jetzt deutlich leiser als rechts, die linke Thoraxhälfte hebt sich kaum. Halsvenen flach, Kapnografie-Kurve vorhanden.',
        falsch: [['Fehllage der Larynxmaske', 'Bei Fehllage verschwindet die Kapnografie-Kurve und die Belüftung fehlt meist beidseits – hier Kurve vorhanden, nur links leise.'], ['Hämorrhagischer Schock', 'Ein Blutverlust erklärt Hypotonie und flache Halsvenen, aber nicht den steigenden Beatmungsdruck und das einseitige Atemgeräusch.'], ['Bronchospasmus', 'Ein Bronchospasmus wäre beidseits mit Giemen und verlängerter Exspiration.']],
        warum: ['Überdruckbeatmung pumpt Luft in den Pleuraspalt → Spannung entwickelt sich oft erst unter Beatmung', 'Steigender Beatmungsdruck + einseitig leises Atemgeräusch + Schock', 'Halsvenen flach: Blutverlust kann die Stauung verdecken'] },
      { n: 'v3', typ: 'DD',
        txt: '67 J., männlich, schwere COPD mit Emphysem, Heim-Sauerstoff. Beim Husten plötzlich stechender Schmerz links im Brustkorb, seither rasch zunehmende Atemnot. Links fast kein Atemgeräusch, rechts leises Giemen, links hypersonorer Klopfschall. Halsvenen gestaut. AF 36/min, SpO₂ 78 % unter 2 l O₂, HF 138/min, RR 82/54 mmHg. Kein Trauma.',
        falsch: [['COPD-Exazerbation', 'Die COPD erklärt leise Atemgeräusche beidseits – aber nicht den plötzlichen Brustschmerz, das einseitig fehlende Atemgeräusch und den Schock.'], ['Lungenarterienembolie', 'Atemnot, Tachykardie und Schock passen, aber das Atemgeräusch bliebe seitengleich und der Klopfschall normal.'], ['Akutes Koronarsyndrom', 'Plötzlicher stechender Schmerz beim Husten mit einseitigem Auskultationsbefund spricht für die Lunge; trotzdem 12-Kanal-EKG.']],
        warum: ['Emphysemblase rupturiert beim Husten (Spontanpneumothorax)', 'Einseitig fehlendes Atemgeräusch, hypersonor, gestaute Halsvenen, Schock', 'Auch ohne Trauma: Entlastung nach SAA'] }
    ]
  },
  {
    id: 'haemschock', name: 'Hämorrhagischer Schock', bereich: 4, kurz: 'Schock durch Blutverlust – sichtbar oder in Thorax, Bauch, Becken, Oberschenkel',
    leit: ['Kalt, blass, kaltschweißig, Rekapillarisierung > 2 s, Unruhe → Bewusstseinsminderung', 'Tachykardie früh, Hypotonie spät (Schockindex HF / RRsys > 1)', 'Blutungsräume: Becken 2,5–5 l, Thorax 2–3 l je Seite, Abdomen > 5 l, Oberschenkel 1–2 l', 'Äußere Blutung: spritzend, Blutlache, durchtränkte Kleidung'],
    dd: ['Neurogener Schock (warm, Brady- / Normokardie)', 'Spannungspneumothorax', 'Perikardtamponade', 'Schmerz- und Angstreaktion'],
    red: ['<c>: kritische Blutung zuerst – Druck, Tourniquet nach SAA', 'Permissive Hypotonie RRsys 80–90 mmHg, bei SHT / Spinaltrauma ≥ 90–100 (S3-LL)', 'Tranexamsäure nach SAA: 15 mg/kg, max. 1 g, ≤ 3 h nach Trauma', 'Betablocker, Schrittmacher, Ältere: Tachykardie kann fehlen · Junge und Kinder kompensieren lange', 'Lethal Triad: Wärmeerhalt (< 35 °C stört die Gerinnung)'],
    faelle: ['trauma', 'beifahrerin'], src: 'Krankheitsbild „Polytrauma“ und „Spezielle Organverletzungen“ (Kompendium) · SAA 2025 Tourniquet, Tranexamsäure · Fälle „Motorradunfall auf der Landstraße“, „Frontal gegen den Baum“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '24 J., männlich, Motorradunfall auf der Landstraße. Aus dem rechten Oberschenkel spritzt hellrotes Blut, die Hose ist durchtränkt, darunter eine Blutlache. Er ist blass, kaltschweißig und unruhig, Rekap. 4 s. Atemgeräusch seitengleich. HF 132/min, RR 92/58 mmHg, AF 26/min, SpO₂ 95 %, GCS 14.',
        falsch: [['Spannungspneumothorax', 'Atemgeräusch seitengleich – die Ursache liegt sichtbar am Oberschenkel.'], ['Neurogener Schock', 'Neurogen = warme Haut und langsamer Puls; hier kalt, blass, HF 132/min.'], ['Schädel-Hirn-Trauma', 'GCS 14 mit Unruhe passt zur Minderdurchblutung im Schock; zuerst die Blutung stoppen.']],
        warum: ['Spritzende Blutung = <c> zuerst (Tourniquet)', 'Kalt, blass, Rekap. 4 s, Tachykardie, Schockindex 1,4', 'Unruhe als frühes Zeichen der Hirnminderdurchblutung'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Hämorrhagischer Schock durch innere Blutung (Betablocker maskiert die Tachykardie)',
        txt: '74 J., männlich, mit dem Fahrrad gegen einen Poller, Lenker in den linken Oberbauch. Er nimmt Bisoprolol und Ramipril, sein Blutdruck sei „sonst 160“. Jetzt blass, kalt, kaltschweißig, zunehmend verlangsamt. Prellmarke links unter dem Rippenbogen, Bauch gespannt. HF 78/min, RR 94/60 mmHg, Rekap. 4 s, GCS 14, keine Kopfverletzung.',
        falsch: [['Vasovagale Synkope', 'Die Reflexsynkope erholt sich im Liegen rasch; hier kalte Haut, Rekap. 4 s und zunehmende Verlangsamung.'], ['Schädel-Hirn-Trauma', 'Keine Kopfverletzung; die Verlangsamung passt zur Minderdurchblutung.'], ['Akutes Koronarsyndrom', 'Kein Brustschmerz; der Lenkeranprall in den linken Oberbauch (Milz) erklärt das Bild.']],
        warum: ['Betablocker verhindert die Tachykardie – „normale“ HF schließt Schock nicht aus', 'RR 94 bei sonst 160 mmHg = deutlicher Abfall', 'Lenkeranprall linker Oberbauch → Milzverletzung, Bauch gespannt'] },
      { n: 'v3', typ: 'DD', richtig: 'Hämorrhagischer Schock bei geschlossener Oberschenkelfraktur',
        txt: '31 J., weiblich, als Fußgängerin von einem Auto erfasst. Der linke Oberschenkel ist stark geschwollen, verkürzt und in der Mitte abnorm beweglich, die Haut ist intakt. Sie ist blass und kaltschweißig, Rekap. 3 s, NRS 9. Becken stabil, Bauch weich, Atemgeräusch seitengleich. HF 126/min, RR 98/62 mmHg, SpO₂ 96 %.',
        falsch: [['Schmerzbedingte Tachykardie', 'Schmerz macht Tachykardie, aber nicht kalte, blasse Haut mit Rekap. 3 s – in einen Oberschenkel passen 1–2 l Blut.'], ['Fettembolie', 'Entwickelt sich meist erst nach Stunden mit Atemnot, Verwirrtheit und Petechien.'], ['Neurogener Schock', 'Keine Wirbelsäulenverletzung, kalt statt warm, Tachykardie statt Bradykardie.']],
        warum: ['Oberschenkelfraktur = Blutverlust 1–2 l auch ohne Wunde', 'Kalt, blass, Rekap. 3 s, HF 126/min', 'Andere Blutungsräume (Thorax, Bauch, Becken) unauffällig'] }
    ]
  },
  {
    id: 'becken', name: 'Beckenfraktur (instabil)', bereich: 4, kurz: 'Hochrasanztrauma, massiver verdeckter Blutverlust (2,5–5 l)',
    leit: ['Kinematik: Sturz aus großer Höhe, Motorrad, Überrollen, Fußgänger gegen Pkw', 'Schmerz in Becken, Leiste, Gesäß oder unterem Rücken', 'Beinlängendifferenz, Außenrotation, Hämatom an Damm / Hoden / Leiste, Blut an der Harnröhrenöffnung', 'Schock ohne äußere Blutung'],
    dd: ['Schenkelhalsfraktur', 'Intraabdominelle Blutung (Milz, Leber)', 'Wirbelsäulenverletzung mit neurogenem Schock', 'Hüftluxation, Oberschenkelfraktur'],
    red: ['Becken nicht „federn“ oder zusammendrücken – Blutgerinnsel lösen sich', 'Bei Verdacht (Kinematik, Schmerz, Schock): Beckenschlinge nach SAA über beiden Trochanteren, Beine innenrotiert, nie über den Beckenkämmen', 'Permissive Hypotonie, Tranexamsäure nach SAA, Wärmeerhalt, schnell in den Schockraum'],
    faelle: ['becken'], src: 'Krankheitsbild „Spezielle Organverletzungen“ und „Polytrauma“ (Kompendium) · SAA 2025 Beckenschlinge · Fall „Sturz vom Baugerüst“',
    v: [
      { n: 'v1', typ: 'typisch',
        txt: '43 J., männlich, aus 5 m Höhe vom Baugerüst auf Beton gefallen. Er ist blass, stöhnt und hält die Hände an die Hüften. Das rechte Bein liegt verkürzt und nach außen gedreht, am Hodensack bildet sich ein Bluterguss. Keine äußere Blutung, Atemgeräusch seitengleich, Bauch weich. HF 128/min, RR 84/52 mmHg, Rekap. 4 s, GCS 14.',
        falsch: [['Schenkelhalsfraktur', 'Kann ein verkürztes, außenrotiertes Bein machen – aber nicht diesen Schock und kein Hämatom am Hodensack; Sturz aus 5 m ist Hochrasanz.'], ['Milzruptur', 'Bauch weich, kein Schmerz im linken Oberbauch; der Schmerz sitzt an den Hüften.'], ['Wirbelsäulenverletzung mit neurogenem Schock', 'Neurogen = warm und bradykard; hier kalt, blass, HF 128/min.']],
        warum: ['Sturz > 3 m + Schmerz am Becken + Schock ohne äußere Blutung', 'Hämatom am Hodensack, Beinfehlstellung', 'Beckenschlinge über den Trochanteren, nicht federn'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Beckenfraktur (instabil, noch kompensiert)',
        txt: '22 J., männlich, Motorradfahrer, bei 80 km/h über den Lenker geschleudert, ist mit dem Becken gegen den Tank geprallt. Er ist wach und sagt nur „der Rücken unten tut weh“, NRS 7. Bluterguss am Damm, ein Blutstropfen an der Harnröhrenöffnung. Haut etwas blass, Rekap. 2–3 s. HF 112/min, RR 122/78 mmHg, AF 22/min, Bauch weich.',
        falsch: [['Prellung der Lendenwirbelsäule', 'Der Blutdruck ist noch gut – aber Kinematik (Tankanprall), Hämatom am Damm und Blut an der Harnröhre sprechen für eine Verletzung des Beckenrings.'], ['Isolierte Harnröhrenverletzung', 'Eine Harnröhrenverletzung bei diesem Mechanismus ist ein Zeichen der Beckenringverletzung, nicht deren Ersatz.'], ['Wirbelsäulenverletzung', 'Rückenschmerz passt, aber keine neurologischen Ausfälle; die Zeichen am Damm weisen aufs Becken.']],
        warum: ['Hochrasanz + Tankanprall = typischer Mechanismus', 'Dammhämatom, Blut an der Harnröhrenöffnung', 'Junge kompensieren lange: HF 112/min ist schon ein Schockzeichen'] },
      { n: 'v3', typ: 'DD',
        txt: '56 J., weiblich, als Fußgängerin seitlich von einem Lieferwagen erfasst. Starker Schmerz in der linken Leiste und Hüfte, kann die Beine nicht bewegen ohne heftigen Schmerz. Linkes Bein leicht verkürzt. Bauch weich, kein Druckschmerz im Oberbauch. Oberschenkel nicht geschwollen. Atemgeräusch seitengleich. Blass, kaltschweißig, HF 124/min, RR 88/56 mmHg.',
        falsch: [['Milzruptur', 'Bauch weich, kein Oberbauchschmerz – möglich bleibt sie trotzdem; der Schmerz sitzt aber an Leiste und Hüfte.'], ['Oberschenkelfraktur', 'Oberschenkel nicht geschwollen und nicht abnorm beweglich.'], ['Spannungspneumothorax', 'Atemgeräusch seitengleich.']],
        warum: ['Seitlicher Anprall (laterale Kompression) auf das Becken', 'Schock ohne äußere Blutung, Thorax und Bauch unauffällig', 'Leistenschmerz + Beinverkürzung → Becken als Blutungsquelle'] }
    ]
  },
  {
    id: 'sht', name: 'Schädel-Hirn-Trauma', bereich: 4, kurz: 'Leicht GCS 15–13, mittel 12–9, schwer 8–3 – Hirndruck und Einklemmung',
    leit: ['Kopfanprall, Platzwunde, Brillen- oder Battle-Hämatom, Blut / Liquor aus Nase oder Ohr', 'Bewusstseinsminderung, Amnesie, Erbrechen, Kopfschmerz, Krampfanfall', 'Anisokorie, Beuge- / Strecksynergismen', 'Cushing: RR ↑, HF ↓, unregelmäßige Atmung = Einklemmung', 'Freies Intervall (epidural) oder langsame Eintrübung über Tage (subdural, Antikoagulation)'],
    dd: ['Alkoholintoxikation', 'Hypoglykämie', 'Schlaganfall / intrazerebrale Blutung (Sturz als Folge?)', 'Postiktaler Zustand'],
    red: ['GCS ≤ 8 = Schutzreflexe gefährdet → Atemweg sichern, Notarzt', 'Keine permissive Hypotonie: RRsys ≥ 90–100 mmHg (S3-LL), Hypoxie vermeiden, beatmet etCO₂ 35–40 mmHg', 'Antikoagulation: auch nach „leichtem“ Sturz in die Klinik (CT)', 'Alkohol erklärt nie eine Anisokorie'],
    faelle: ['sht'], src: 'Krankheitsbild „Schädel-Hirn-Trauma & Wirbelsäulentrauma“ (Kompendium) · BPR Polytrauma · Fall „Treppensturz nach der Feier“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Schweres Schädel-Hirn-Trauma mit Einklemmungszeichen',
        txt: '48 J., männlich, am Fuß einer steilen Kellertreppe, daneben eine zerbrochene Bierflasche, große Platzwunde am Hinterkopf. Er atmet schnarchend, öffnet die Augen nicht, stöhnt nur unverständlich, auf Schmerz Strecken beider Arme. Rechte Pupille weit und lichtstarr. HF 54/min, RR 178/96 mmHg, AF 9/min unregelmäßig, SpO₂ 88 %, BZ 118 mg/dl.',
        falsch: [['Alkoholintoxikation', 'Alkohol erklärt nie eine einseitig weite, lichtstarre Pupille und keinen Cushing-Reflex.'], ['Hypoglykämie', 'BZ 118 mg/dl schließt sie aus.'], ['Ischämischer Schlaganfall', 'Treppensturz mit großer Kopfwunde: Die Blutung ist traumatisch – und Cushing + Anisokorie zeigen Hirndruck.']],
        warum: ['GCS 5 (Augen 1, verbal 2, Strecken 2) = schweres SHT (≤ 8)', 'Einklemmung: Anisokorie + Strecksynergismen + Cushing (RR ↑, HF ↓, Atemstörung)', 'Sturz mit Kopfwunde'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Schädel-Hirn-Trauma mit V.a. subdurales Hämatom (Antikoagulation)',
        txt: '81 J., weiblich, nimmt Rivaroxaban wegen Vorhofflimmern. Vor zwei Tagen im Bad gestürzt und mit dem Kopf an das Waschbecken gestoßen, „nichts passiert“. Seitdem zunehmend Kopfschmerz, heute verwirrt, erbricht, der linke Arm ist etwas schwächer. GCS 13, HF 84/min unregelmäßig, RR 168/92 mmHg, BZ 124 mg/dl, Temp. 36,7 °C.',
        falsch: [['Ischämischer Schlaganfall', 'Klinisch nicht sicher zu trennen – aber Kopfanprall unter Antikoagulation + langsam zunehmende Beschwerden über Tage sprechen für eine traumatische Blutung. Klinik mit CT und Neurochirurgie.'], ['Delir bei Exsikkose', 'Die Armschwäche ist ein fokales Zeichen; Delir macht keine Halbseitensymptomatik.'], ['Hypoglykämie', 'BZ 124 mg/dl schließt sie aus.']],
        warum: ['Antikoagulation + Kopfanprall = Blutungsrisiko auch nach Tagen', 'Zunehmender Kopfschmerz, Erbrechen, Verwirrtheit, fokales Defizit', 'Langsamer Verlauf typisch für eine venöse (subdurale) Blutung'] },
      { n: 'v3', typ: 'DD', richtig: 'Schädel-Hirn-Trauma mit V.a. epidurales Hämatom (freies Intervall)',
        txt: '19 J., männlich, beim Skateboarden ohne Helm mit der linken Schläfe auf eine Bordsteinkante gefallen, kurz bewusstlos. Danach eine Stunde wach und orientiert, er wollte nach Hause. Jetzt zunehmend Kopfschmerz, Erbrechen, er wird schläfrig. Linke Pupille weiter als die rechte, rechter Arm schwächer. HF 58/min, RR 164/90 mmHg, BZ 102 mg/dl, kein Alkohol.',
        falsch: [['Gehirnerschütterung (Commotio)', 'Eine Gehirnerschütterung bessert sich – erneute Eintrübung, Anisokorie und Armschwäche zeigen eine wachsende Blutung.'], ['Postiktaler Zustand', 'Kein Anfall beobachtet; die Verschlechterung kommt nach einem klaren Intervall.'], ['Migräne', 'Schläfenanprall, Anisokorie und Halbseitenschwäche passen nicht zu Migräne.']],
        warum: ['Schläfenanprall (Arteria meningea media) + kurze Bewusstlosigkeit', 'Freies Intervall, dann rasche Eintrübung', 'Anisokorie auf der Seite der Blutung, Armschwäche gegenüber, beginnender Cushing'] }
    ]
  },
  {
    id: 'wirbelsaeule', name: 'Wirbelsäulenverletzung', bereich: 4, kurz: 'Fraktur / Rückenmarkverletzung, ggf. neurogener Schock',
    leit: ['Mechanismus: Kopfsprung in flaches Wasser, Sturz aus Höhe, Reitunfall, Hochrasanz, Sturz älterer Menschen auf das Gesicht', 'Nacken- oder Rückenschmerz, Druck- / Klopfschmerz der Dornfortsätze', 'Sensible / motorische Ausfälle unterhalb einer Höhe, Parästhesien, Priapismus, Blasenstörung', 'Hohe HWS: Zwerchfellatmung (Bauchatmung)', 'Neurogener Schock: Hypotonie + Brady- / Normokardie + warme, rosige Haut unterhalb der Läsion'],
    dd: ['Hämorrhagischer Schock (kalt, tachykard)', 'Schädel-Hirn-Trauma', 'Hyperventilation (Kribbeln an Händen und Mund)', 'Plexusläsion (einseitig)', 'Schlaganfall (halbseitig)'],
    red: ['Neurogener Schock kann einen Blutungsschock maskieren', 'Aufsteigende Ausfälle = Verschlechterung, hohe HWS → Atemlähmung', 'NEXUS zur Entscheidung, Immobilisation mit Vakuummatratze / Schaufeltrage', 'Wärmeerhalt (Vasodilatation), Ziel-RRsys ≥ 90–100 mmHg bei Spinaltrauma (S3-LL)'],
    faelle: ['wirbelsaeule', 'reiter'], src: 'Krankheitsbild „Schädel-Hirn-Trauma & Wirbelsäulentrauma“ (Kompendium) · Themenfeld 7 · Fälle „Kopfsprung ins flache Wasser“, „Abgeworfen beim Springtraining“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Wirbelsäulenverletzung (HWS) mit neurogenem Schock',
        txt: '17 J., männlich, Kopfsprung in einen flachen Badesee, von Freunden ans Ufer gezogen. Er ist wach und weint: „Ich spüre meine Beine nicht.“ Die Beine sind schlaff, die Hände kann er kaum bewegen. Er atmet mit dem Bauch. Haut an Beinen und Rumpf warm und rosig. HF 48/min, RR 82/44 mmHg, AF 22/min, SpO₂ 93 %, GCS 15.',
        falsch: [['Hämorrhagischer Schock', 'Blutungsschock = kalt, blass und schneller Puls; hier warme Haut und HF 48/min.'], ['Ertrinkungsunfall mit Hypoxie', 'SpO₂ 93 %, wach und orientiert – Hypoxie erklärt keine schlaffe Lähmung der Beine.'], ['Schädel-Hirn-Trauma', 'GCS 15; die Ausfälle betreffen Arme und Beine beidseits unterhalb einer Höhe.']],
        warum: ['Kopfsprung in flaches Wasser = Stauchung der HWS', 'Schlaffe Lähmung beider Beine, Hände schwach, Bauchatmung', 'Neurogener Schock: Hypotonie + Bradykardie + warme Haut'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Wirbelsäulenverletzung (HWS) mit zentralem Halsmarksyndrom',
        txt: '79 J., männlich, auf der Treppe gestolpert und mit der Stirn gegen die Wand geprallt, der Kopf wurde nach hinten überstreckt. Platzwunde an der Stirn. Er ist wach und orientiert. Die Hände brennen und kribbeln, er kann beide Hände kaum schließen, die Beine bewegt er fast normal. Nackenschmerz. HF 76/min, RR 138/80 mmHg, BZ 112 mg/dl.',
        falsch: [['Schlaganfall', 'Ein Schlaganfall wäre halbseitig – hier beide Hände betroffen, nach einer Überstreckung der HWS.'], ['Schädel-Hirn-Trauma', 'Die Stirnwunde passt zum Sturz, aber eine Kopfverletzung macht keine beidseitige Handschwäche bei klarem Bewusstsein.'], ['Plexusläsion (Armnervengeflecht)', 'Eine Plexusläsion betrifft einen Arm, nicht beide.']],
        warum: ['Ältere: Sturz auf die Stirn → Überstreckung der (oft verengten) HWS', 'Arme / Hände deutlich schwächer als die Beine, Brennen in den Händen', 'Nackenschmerz → Immobilisation, Traumazentrum'] },
      { n: 'v3', typ: 'DD', richtig: 'Wirbelsäulenverletzung (BWS) mit inkomplettem Querschnitt',
        txt: '26 J., männlich, beim Springtraining vom Pferd abgeworfen, auf den Rücken gefallen. Starker Druckschmerz über der mittleren Brustwirbelsäule. Er spürt ein Kribbeln in beiden Beinen, das langsam höher steigt, unterhalb des Bauchnabels fühlt sich die Haut „taub“ an. Hände und Mund normal. AF 18/min, HF 118/min, RR 130/80 mmHg, GCS 15, Becken stabil.',
        falsch: [['Hyperventilationssyndrom', 'AF 18/min; Hyperventilation kribbelt an Händen und um den Mund, nicht an den Beinen mit einer Grenze am Rumpf.'], ['Hämorrhagischer Schock bei Beckenfraktur', 'RR 130/80 mmHg, Becken stabil; die Tachykardie passt zu Schmerz und Angst.'], ['Schädel-Hirn-Trauma', 'GCS 15, Ausfälle unterhalb einer Rumpfhöhe = Rückenmark.']],
        warum: ['Mechanismus (Reitunfall) + Druckschmerz BWS', 'Sensibilitätsgrenze am Rumpf, aufsteigende Parästhesien = Rückenmark', 'Immobilisation (Schaufeltrage, Vakuummatratze), Neurologie wiederholt prüfen'] }
    ]
  },
  {
    id: 'hypothermie', name: 'Hypothermie (akzidentell)', bereich: 4, kurz: 'Kerntemperatur < 35 °C – Swiss Staging I–IV',
    leit: ['Swiss Staging (BPR): I 35–32 °C wach, zittert · II 32–28 °C beeinträchtigt, kein Zittern · III 28–24 °C bewusstlos · IV < 24 °C keine Vitalzeichen', 'Zittern hört auf = Abrutschen in Stadium II', 'Bradykardie, Bradypnoe, Vorhofflimmern, J-Welle (Osborn)', 'Risiko: Alkohol, Alter, Nässe, Wind, Wasser, Sturz mit langem Liegen, auch in der kalten Wohnung'],
    dd: ['Hypoglykämie', 'Alkohol- / Drogenintoxikation', 'Schädel-Hirn-Trauma', 'Schlaganfall', 'Sepsis (Hypothermie als Sepsiszeichen)'],
    red: ['Bergungstod / Afterdrop: horizontal und erschütterungsfrei retten, nicht aufrichten, Extremitäten nicht bewegen', 'Vitalzeichen bis 60 s prüfen (Puls + EKG)', 'CPR < 30 °C: keine Medikamente, max. 3 Schocks; 30–35 °C Intervall verdoppeln', 'KKT < 30 °C, ventrikuläre Arrhythmie, RRsys < 90 oder Stillstand → ECLS-Zentrum'],
    faelle: ['hypothermie'], src: 'Krankheitsbild „Akzidentelle Hypothermie“ (Kompendium) · BPR 2025 Hypothermie · Fall „Die Nacht im Garten“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Hypothermie Stadium II',
        txt: '58 J., männlich, bei 2 °C und Nieselregen in nasser Kleidung neben einer Gartenlaube gefunden, Alkoholgeruch. Er murmelt unverständlich, öffnet die Augen auf Ansprache und zittert nicht mehr. Kerntemperatur 29,6 °C. HF 46/min, RR 96/58 mmHg, AF 10/min, SpO₂ 91 %, BZ 96 mg/dl. EKG: Sinusbradykardie mit J-Wellen.',
        falsch: [['Hypothermie Stadium I', 'Stadium I = wach und zitternd (35–32 °C). Er zittert nicht mehr und ist beeinträchtigt.'], ['Hypothermie Stadium III', 'Stadium III = bewusstlos (28–24 °C). Er reagiert noch auf Ansprache.'], ['Hypoglykämie', 'BZ 96 mg/dl schließt sie aus – bei Alkohol und Kälte trotzdem immer messen.']],
        warum: ['Beeinträchtigtes Bewusstsein, kein Zittern, 32–28 °C = Stadium II', 'Bradykardie, Bradypnoe, J-Wellen', 'Ab Stadium II horizontal und erschütterungsfrei retten'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Hypothermie Stadium I nach Sturz in der kalten Wohnung',
        txt: '86 J., weiblich, im Oktober von der Nachbarin auf dem Wohnzimmerboden gefunden, sie liegt dort seit dem Vorabend und kam nicht mehr hoch. Die Heizung ist aus, im Zimmer 15 °C. Sie ist wach, etwas verlangsamt und zittert stark. Kerntemperatur 33,6 °C. HF 58/min, RR 112/64 mmHg, BZ 88 mg/dl. Keine Lähmung, Hüfte frei beweglich, Druckstelle an der Hüfte.',
        falsch: [['Schlaganfall', 'Keine fokalen Ausfälle; Ursache des langen Liegens bleibt aber zu klären.'], ['Exsikkose (Dehydratation)', 'Nach einer Nacht ohne Trinken wahrscheinlich dabei, erklärt aber nicht Kerntemperatur 33,6 °C mit Zittern.'], ['Hypoglykämie', 'BZ 88 mg/dl schließt sie aus.']],
        warum: ['Auskühlung auch in der Wohnung: alt, langes Liegen, kalter Raum', 'Wach + zittert + 35–32 °C = Stadium I', 'An Folgen des Liegetraumas denken (Druckstellen, Muskelzerfall)'] },
      { n: 'v3', typ: 'DD', richtig: 'Hypothermie Stadium III',
        txt: '34 J., männlich, Wanderer, nach einem Sturz eine Nacht in einer Schneerinne gelegen, von der Bergwacht geborgen. Er reagiert nicht auf Schmerz, Pupillen weit und träge. Du tastest 60 s lang: Carotispuls schwach, etwa 30/min; flache Atmung etwa 5/min. EKG: langsamer Rhythmus mit breiten Komplexen. Kerntemperatur 26,2 °C.',
        falsch: [['Hypothermie Stadium IV (Kreislaufstillstand)', 'Er hat Puls und Atmung – deshalb bis 60 s prüfen. Ohne Stillstand keine Thoraxkompressionen (Gefahr von Kammerflimmern).'], ['Hypothermie Stadium II', 'Stadium II reagiert noch; er ist bewusstlos.'], ['Schädel-Hirn-Trauma', 'Möglich nach Sturz und mitzudenken – aber 26,2 °C erklärt die Bewusstlosigkeit und die weiten Pupillen.']],
        warum: ['Bewusstlos, Vitalzeichen vorhanden, 28–24 °C = Stadium III', 'Bergungstod vermeiden: horizontal, erschütterungsfrei', 'KKT < 30 °C → ECLS-Zentrum anfahren'] }
    ]
  },
  {
    id: 'strom', name: 'Stromunfall', bereich: 4, kurz: 'Niederspannung < 1.000 V, Hochspannung > 1.000 V, Blitz',
    leit: ['Strommarken an Ein- und Austrittsstelle (oft klein)', 'Niederspannung: Rhythmusstörungen bis Kammerflimmern, Muskelkrämpfe („nicht loslassen können“)', 'Hochspannung / Lichtbogen: tiefe Verbrennungen, Sturz, Muskelzerfall, Kompartment – innen schlimmer als außen', 'Blitz: Atem- / Kreislaufstillstand, farnartige Hautzeichnung, Trommelfellriss, vorübergehende Lähmung kalter, blasser Beine'],
    dd: ['Krampfanfall', 'Akutes Koronarsyndrom', 'Thermische Verbrennung', 'Sturztrauma', 'Panikattacke'],
    red: ['Eigenschutz: Niederspannung ≥ 1 m, Hochspannung ≥ 5 m Abstand, nur Fachpersonal schaltet frei und erdet', 'Immer 12-Kanal-EKG und Monitor', 'Kleine Strommarke ≠ kleiner Schaden', 'Hochspannung: Verbrennungszentrum, Volumen, Kompartment'],
    faelle: ['strom'], src: 'Themenfeld 7 (Umwelt) · Fall „Stromschlag auf der Baustelle“ · Blitzunfall: Lehrbuch',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Stromunfall (Niederspannung) mit Herzrhythmusstörung',
        txt: '36 J., männlich, Elektriker, hat an eine 400-Volt-Leitung gefasst und konnte „nicht loslassen“, bis ein Kollege die Sicherung herausdrehte. Jetzt sitzt er neben der Kabeltrommel, hält sich die rechte Hand, sein Herz „stolpert“. Grau-weiße, eingedellte Hautstelle an der rechten Handfläche, eine zweite am linken Fuß. HF 112/min unregelmäßig, EKG: gehäufte Extrasystolen. RR 146/88 mmHg, GCS 15.',
        falsch: [['Thermische Verletzung der Hand', 'Zwei Marken (Hand und Fuß) bedeuten, dass der Strom durch den Körper geflossen ist – mit Rhythmusstörung.'], ['Akutes Koronarsyndrom', 'Kein Brustschmerz, klarer Auslöser; die Extrasystolen sind Folge der Durchströmung.'], ['Panikattacke', 'Das Herzstolpern ist im EKG objektiv nachweisbar.']],
        warum: ['400 V = Niederspannung; Ein- und Austrittsmarke (Hand → Fuß)', 'Muskelkrampf: „nicht loslassen können“', 'Rhythmusstörung → Monitor, 12-Kanal-EKG, Klinik'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Stromunfall durch Blitzschlag',
        txt: '52 J., männlich, Golfspieler, bei einem Gewitter auf dem Platz zusammengebrochen. Er war kurz bewusstlos, ist jetzt verwirrt und hört schlecht, aus dem rechten Ohr läuft etwas Blut. Am Rücken eine rötliche, farnartig verzweigte Hautzeichnung. Beide Beine kann er nicht bewegen, sie sind kühl und blass, die Fußpulse schwach. HF 104/min, RR 150/90 mmHg.',
        falsch: [['Krampfanfall', 'Gewitter, farnartige Hautzeichnung und Trommelfellverletzung zeigen den Auslöser.'], ['Wirbelsäulenverletzung', 'Kein Sturz aus Höhe; kalte, blasse Beine mit schwachen Pulsen bei Gewitter sprechen für eine vorübergehende Gefäß- und Nervenreaktion nach Blitz – trotzdem immobilisieren, falls er gestürzt ist.'], ['Hitzschlag', 'Keine Hitzebelastung, keine erhöhte Kerntemperatur genannt; die Hautzeichnung ist typisch für Blitz.']],
        warum: ['Gewitter + kurzzeitige Bewusstlosigkeit', 'Farnartige Hautzeichnung (Lichtenberg-Figur), Trommelfellriss', 'Vorübergehende Lähmung mit kalten, blassen Beinen'] },
      { n: 'v3', typ: 'DD', richtig: 'Stromunfall (Hochspannung, Lichtbogen)',
        txt: '16 J., männlich, ist auf einen abgestellten Güterwaggon geklettert. Zeugen hörten einen Knall und sahen einen grellen Blitz, er fiel etwa 4 m herunter. Kleidung teils verbrannt, tiefe weiße Hautareale am rechten Arm, an der rechten Hand und am linken Fuß kleine schwarze Hautdefekte. Der Unterarm ist prall geschwollen. GCS 13, HF 124/min, RR 104/66 mmHg.',
        falsch: [['Verbrennung durch Flammen', 'Flammen machen keine kleinen Marken an Hand und Fuß; Oberleitung (15.000 V) + Knall + Blitz = Durchströmung mit Lichtbogen.'], ['Sturztrauma ohne Durchströmung', 'Der Sturz kommt dazu – aber Strommarken und verbrannte Kleidung zeigen die Durchströmung.'], ['Explosionstrauma', 'Keine Explosion; der Knall entsteht durch den Lichtbogen.']],
        warum: ['Bahnoberleitung = Hochspannung → Eigenschutz: erst Freischalten und Erden durch die Bahn', 'Strommarken Hand → Fuß, tiefe Verbrennung, praller Unterarm (Kompartment)', 'Zusätzlich Sturztrauma aus 4 m'] }
    ]
  },
  {
    id: 'verbrennung', name: 'Verbrennung', bereich: 4, kurz: 'Thermische Verletzung – Tiefe, Ausdehnung (VKOF) und Inhalationstrauma',
    leit: ['Grad I: Rötung (zählt nicht zur VKOF) · IIa: pralle Blasen, feucht-roter Grund, wegdrückbar, sehr schmerzhaft · IIb: blass, kaum wegdrückbar, weniger Schmerz · III: weiß bis lederartig, schmerzlos', 'VKOF: Handfläche inkl. Finger = 1 %, Neunerregel', 'Inhalationstrauma: geschlossener Raum, Gesichtsverbrennung, versengte Nasenhaare, Ruß im Mund / Sputum, Heiserkeit, Stridor', 'Brandrauch: an CO und Zyanid denken'],
    dd: ['Verbrühung (heiße Flüssigkeit)', 'Stromunfall', 'Verätzung (Säure, Lauge)', 'CO- / Zyanidintoxikation'],
    red: ['Keine Kühlung durch den Rettungsdienst, Laienkühlung beenden; Wärmeerhalt > 36 °C, RTW 25–28 °C', 'VEL ab 30 % VKOF oder Inhalationstrauma: Erwachsene max. 1 l/h (BPR)', 'Kein Cortison (BPR); Stridor → Notarzt, Atemweg früh sichern', 'Zirkuläre tiefe Verbrennungen an Thorax oder Extremität, Gesicht, Hände, Genitale → Verbrennungszentrum'],
    faelle: ['verbrennung'], src: 'Krankheitsbild „Verbrennungstrauma & Inhalationstrauma“ (Kompendium) · BPR 2025 Verbrennung · Fall „Grillunfall mit Brandbeschleuniger“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Verbrennung Grad II, ca. 20–25 % VKOF, mit V.a. Inhalationstrauma',
        txt: '52 J., männlich, hat Spiritus in den Grill gegossen, eine Stichflamme traf Gesicht, Hals, Brust und beide Unterarme. Rote Haut mit prallen, teils geplatzten Blasen, sehr schmerzhaft. Augenbrauen und Nasenhaare versengt, Ruß an den Lippen, die Stimme wird heiser. Seine Frau kühlt seit 15 Minuten mit dem Gartenschlauch, er zittert. HF 124/min, AF 24/min, SpO₂ 94 %, Temp. 35,4 °C.',
        falsch: [['Verbrennung unter 10 % VKOF ohne Inhalationstrauma', 'Gesicht, Hals, Brust und beide Unterarme sind deutlich mehr (Neunerregel) – und Heiserkeit, Ruß und versengte Nasenhaare zeigen die Atemwegsbeteiligung.'], ['Verbrühung', 'Eine Verbrühung entsteht durch heiße Flüssigkeit; hier war es eine Stichflamme.'], ['Isolierte CO-Intoxikation', 'Kann beim Brand dazukommen, erklärt aber nicht die Blasen und die versengten Haare; im Freien weniger wahrscheinlich.']],
        warum: ['Blasen, feucht, sehr schmerzhaft = Grad II', 'Gesicht + Hals + Brust + beide Unterarme ≈ 20–25 % VKOF (Neunerregel; Grad I zählt nicht)', 'Versengte Nasenhaare, Ruß, Heiserkeit = Inhalationstrauma; Kühlung beenden (Temp. 35,4 °C)'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Inhalationstrauma bei Zimmerbrand (kaum Hautbeteiligung)',
        txt: '71 J., weiblich, von der Feuerwehr aus ihrer verrauchten Wohnung gerettet. Die Haut ist bis auf eine leichte Rötung im Gesicht unversehrt. Sie hustet schwarzen Schleim, die Stimme ist heiser, beim Einatmen ein leises Pfeifen am Hals. Kopfschmerz, Übelkeit, sie ist verlangsamt. AF 28/min, SpO₂ 98 %, HF 112/min, RR 146/84 mmHg.',
        falsch: [['Asthmaanfall', 'Inspiratorisches Pfeifen am Hals ist Stridor (obere Atemwege), nicht exspiratorisches Giemen; dazu Rauchexposition und Ruß.'], ['Hyperventilationssyndrom', 'Heiserkeit, Stridor und Rußsputum sind objektive Atemwegsbefunde.'], ['Leichte Gesichtsverbrennung ohne Atemwegsbeteiligung', 'Die Haut ist kaum betroffen – das Problem sind die Atemwege: Stridor kann rasch zur Verlegung führen.']],
        warum: ['Rauch im geschlossenen Raum, Rußsputum, Heiserkeit, Stridor', 'Kopfschmerz, Übelkeit, Verlangsamung: CO / Zyanid mitdenken – SpO₂ 98 % ist trügerisch', 'Stridor → Notarzt, früh Atemweg sichern; Verbrennungszentrum'] },
      { n: 'v3', typ: 'DD', richtig: 'Verbrennung Grad III (tiefe Verbrennung)',
        txt: '44 J., männlich, beim Schweißen fing die Hose Feuer. Am rechten Unterschenkel ein handtellergroßes Areal, das weiß-grau, trocken und lederartig aussieht; es blutet nicht, Nadelstiche dort spürt er nicht, die Härchen fehlen. Rundherum ein Saum mit prallen Blasen auf rotem Grund, der stark schmerzt. HF 96/min, RR 142/84 mmHg.',
        falsch: [['Verbrennung Grad IIa', 'IIa hat pralle Blasen auf feucht-rotem, schmerzhaftem Grund – das trifft nur auf den Saum zu, nicht auf das weiße Zentrum.'], ['Verbrennung Grad I', 'Grad I ist nur gerötet ohne Blasen und zählt nicht zur VKOF.'], ['Verätzung', 'Kein chemischer Stoff; die Ursache ist eine Flamme.']],
        warum: ['Weiß, trocken, lederartig, schmerzlos = Grad III (Nervenendigungen zerstört)', 'Schmerzlos heißt nicht harmlos – heilt nicht von selbst', 'Saum Grad IIa: dort starke Schmerzen → Analgesie'] }
    ]
  },
  {
    id: 'fraktur', name: 'Offene Fraktur', bereich: 4, kurz: 'Knochenbruch mit Verbindung zur Haut – Infektion, Blutung, Durchblutungsstörung',
    leit: ['Sichere Frakturzeichen: offene Wunde mit Knochen, Fehlstellung, abnorme Beweglichkeit, Krepitation (nicht prüfen)', 'Auch kleine Wunde über einer Fraktur zählt (Durchspießung von innen), Fetttröpfchen im Blut', 'DMS (Durchblutung, Motorik, Sensibilität) distal vor und nach jeder Maßnahme', 'Blutverlust: Unterschenkel bis ca. 1 l, Oberschenkel 1–2 l'],
    dd: ['Geschlossene Fraktur mit Hautabschürfung', 'Luxation', 'Weichteilverletzung ohne Fraktur', 'Kompartmentsyndrom (pralle Loge, Schmerz bei passiver Dehnung)'],
    red: ['Pulslos distal / grobe Fehlstellung → achsengerechte Immobilisation (Reposition) nach SAA unter Analgesie, danach DMS', 'Wunde steril abdecken, Fremdkörper nicht entfernen, Foto für die Klinik', 'Analgesie nach BPR (NRS ≥ 6: Opioid oder Esketamin + Midazolam)', 'Tastbarer Puls schließt ein Kompartmentsyndrom nicht aus'],
    faelle: ['unterschenkel'], src: 'Themenfeld 7 · Krankheitsbild „Notfallmedikamente bei Trauma“ (Kompendium) · Fall „Von der Stoßstange erfasst“',
    v: [
      { n: 'v1', typ: 'typisch', richtig: 'Offene, dislozierte Unterschenkelfraktur mit Durchblutungsstörung',
        txt: '27 J., männlich, als Fußgänger von der Stoßstange eines Autos erfasst. Rechter Unterschenkel abgeknickt, aus einer 10 cm langen Wunde ragt ein Knochenende, die Hose ist blutig. Der Fuß ist blass und kühl, der Fußpuls nicht tastbar, Zehen bewegt er kaum. NRS 9. HF 102/min, RR 145/88 mmHg, GCS 15.',
        falsch: [['Geschlossene Unterschenkelfraktur', 'Sichtbarer Knochen in der Wunde = Verbindung nach außen.'], ['Kniegelenksluxation', 'Die Fehlstellung liegt mitten im Unterschenkel, nicht am Knie.'], ['Polytrauma mit hämorrhagischem Schock', 'Kreislauf stabil, GCS 15, keine weiteren Verletzungen genannt – trotzdem komplett untersuchen.']],
        warum: ['Knochen sichtbar = offene Fraktur (hier Grad III)', 'Fehlstellung, Fuß blass, kühl, pulslos = Durchblutungsstörung', 'Analgesie, achsengerechte Immobilisation (Reposition) nach SAA, DMS danach, Wunde steril abdecken'] },
      { n: 'v2', typ: 'atypisch', richtig: 'Offene Fraktur (kleine Durchspießungswunde)',
        txt: '38 J., weiblich, beim Skifahren gestürzt. Der linke Unterschenkel ist in der Mitte geschwollen, leicht verformt und schmerzt stark. An der Schienbeinkante eine knapp 1 cm kleine Wunde, aus der langsam Blut mit kleinen Fetttröpfchen sickert. Fuß warm, Puls tastbar, Zehen beweglich, Gefühl normal. HF 94/min, RR 128/78 mmHg.',
        falsch: [['Geschlossene Fraktur mit Hautabschürfung', 'Die Wunde liegt direkt über der Fraktur und es tritt Fett aus dem Knochenmark aus – also Verbindung zur Fraktur.'], ['Schnittverletzung ohne Fraktur', 'Schwellung, Verformung und Fetttröpfchen zeigen den Knochenbruch.'], ['Kompartmentsyndrom', 'Fuß warm, DMS intakt, kein Schmerz bei passiver Dehnung genannt – im Verlauf aber darauf achten.']],
        warum: ['Kleine Wunde über einer Fraktur = Durchspießung von innen (Grad I)', 'Fetttröpfchen im Blut = Kontakt zum Knochenmark', 'Infektionsgefahr: steril abdecken, Klinik informieren'] },
      { n: 'v3', typ: 'DD', richtig: 'Offene Unterarmfraktur',
        txt: '61 J., männlich, von der Leiter auf den ausgestreckten rechten Arm gefallen. Der Unterarm ist bajonettartig verformt, an der Beugeseite eine 3 cm lange Wunde, in der Tiefe etwas Weißes sichtbar, es blutet stetig. Hand warm, Radialispuls tastbar, Finger beweglich, Gefühl intakt. Ellenbogen und Schulter frei beweglich. HF 88/min, RR 152/90 mmHg.',
        falsch: [['Ellenbogenluxation', 'Ellenbogen frei beweglich; die Fehlstellung liegt am Unterarm.'], ['Geschlossene Unterarmfraktur mit Schnittwunde', 'Weißes in der Tiefe der Wunde über der Fehlstellung = Knochen – das ist eine offene Fraktur.'], ['Weichteilverletzung ohne Fraktur', 'Die bajonettartige Fehlstellung ist ein sicheres Frakturzeichen.']],
        warum: ['Sichere Frakturzeichen: Fehlstellung + Knochen in der Wunde', 'DMS distal intakt – dokumentieren und nach Schienung erneut prüfen', 'Blutung mit Druck stillen, steril abdecken, schienen'] }
    ]
  }
);
