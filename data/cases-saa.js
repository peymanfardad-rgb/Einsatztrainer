/* Fälle zu allen Krankheitsbildern aus „SAA und BPR 2025“ (Stand 30.04.2025)
 * ------------------------------------------------------------------
 * Aufbau wie in data/cases.js. Zusätzlich:
 *  bpr     Inhalt des Behandlungspfads (wird in der Auswertung angezeigt):
 *          { t: Titel, s: Seite, def: Definition, zeichen: [], vorgehen: [], merke: [] }
 *  kits    Spezialmaßnahmen, die nur in diesem Fall erscheinen (z.B. 'geburt', 'tracheo')
 *  normal  abweichende Normalbereiche für die Monitor-Alarme (z.B. Kinder)
 *  ziel    Zielbereiche für die Verlaufskurven in der Auswertung: { hf:[..], rrs:[..], spo2:[..] }
 *  rhythmAfter  Rhythmuswechsel nach Maßnahme: [{ after:'kardioversion', r:'sinus' }]
 *  score.keep  { k:'rrs', min:190 }: Wert darf im Verlauf nicht darunter fallen
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const KID = { hf: [90, 150], rrs: [80, 120], af: [20, 35], spo2: [94, 100], gcs: [15, 15], bz: [70, 180], temp: [36, 38] };

  const NEW = [
    // =====================================================================
    {
      id: 'fremdkoerper', title: 'Erstickungsanfall beim Geburtstagsessen', cat: 'Atmung', level: 2,
      alarm: 'RTW 1/83-1: Restaurant, männlich, 72 Jahre, „bekommt keine Luft mehr“, Gäste vor Ort.',
      scene: 'Herr F. steht vornübergebeugt am Tisch und greift sich mit beiden Händen an den Hals. Er bekommt kein Wort heraus, das Gesicht ist rot-bläulich. Auf seinem Teller liegt ein Steak.',
      start: { hf: 124, rrs: 172, rrd: 96, spo2: 84, af: 34, bz: 128, temp: 36.7, gcs: 15, nrs: 0 },
      evm: [4, 5, 6],   // GCS 15 = E4 V5 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -3, lim: -30, until: ['heimlich', 'laryngo'] },
        { k: 'gcs', d: -1.2, lim: -12, until: ['heimlich', 'laryngo'] },
        { k: 'hf', d: 2, lim: 20, until: ['heimlich', 'laryngo'] }
      ],
      res: {
        ersteindruck: 'Greift sich an den Hals, bekommt kein Wort heraus, Gesicht rot-bläulich.',
        atemweg: 'Herr F. versucht zu husten, es kommt aber kaum ein Geräusch. Einatmung vor dem Husten kaum möglich, inspiratorischer Stridor. Hinweise für eine schwere Atemwegsverlegung.',
        rueckenschlag: { t: 'Du beugst Herrn F. nach vorn und schlägst fünfmal mit der Handwurzel zwischen die Schulterblätter. Der Fremdkörper löst sich nicht.', fx: { spo2: 1 } },
        heimlich: { t: 'Du stellst dich hinter ihn, Faust zwischen Nabel und Brustkorb, ruckartig nach innen und oben. Beim dritten Stoß fliegt ein großes Stück Fleisch heraus. Herr F. holt laut Luft und hustet.', fx: { spo2: 22, gcs: 12, hf: -22, af: -14, rrs: -20 } },
        laryngo: { t: 'Laryngoskopie: Ein großes Stück Fleisch sitzt im Rachen. Du entfernst es mit der Magillzange. Herr F. atmet wieder.', fx: { spo2: 22, gcs: 12, hf: -22, af: -14, rrs: -20 } },
        auskult: 'Atemgeräusch beidseits leise, kein Giemen.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 4 } },
        esmarch: { t: 'Esmarch-Handgriff hilft nicht: Der Fremdkörper sitzt tiefer.' },
        beutel: { t: 'Du versuchst zu beatmen, der Beutel lässt sich kaum zusammendrücken.', warn: 'Solange der Fremdkörper sitzt, ist die Beatmung kaum möglich. Bei Bewusstsein: Rückenschläge und Oberbauchkompressionen.' },
        sampler: 'Ehefrau: S: Erstickungsanfall beim Essen. A: keine. M: Ramipril. P: Bluthochdruck, Zahnprothese. L: gerade eben (Steak). E: hat beim Erzählen gelacht und dabei geschluckt. R: –',
        haut: 'Gesicht rot-bläulich, Lippen zyanotisch.',
        gcs: 'Panisch.',
      },
      events: [
        { t: 2, text: 'Herr F. wird zunehmend blau und sackt in sich zusammen.', unless: ['heimlich', 'laryngo'] },
        { t: 4, text: 'Herr F. ist bewusstlos. Jetzt: BPR Reanimation (30 Thoraxkompressionen) und sofortige Laryngoskopie!', unless: ['heimlich', 'laryngo'] },
        { after: 'heimlich', d: 3, text: 'Ehefrau: „Jetzt geht es ihm doch wieder gut. Muss er wirklich mit ins Krankenhaus?“' },
        { after: 'laryngo', d: 3, text: 'Ehefrau: „Muss er wirklich mit ins Krankenhaus?“' }
      ],
      score: [
        { l: 'Atemweg / Hustenstoß beurteilt', any: ['atemweg', 'ersteindruck'], pts: 2, by: 1, why: 'Leichte Verlegung (lautes Husten, Sprechen) → zum Husten auffordern. Schwere Verlegung (kein Sprechen, Stridor, ineffektiver Husten) → Rückenschläge.' },
        { l: '5 Schläge auf den Rücken', any: ['rueckenschlag'], pts: 2, by: 2, why: 'Beim wachen Pat. mit ineffektivem Husten zuerst bis zu 5 Rückenschläge.' },
        { l: 'Danach 5 Oberbauchkompressionen', after: ['heimlich', 'rueckenschlag'], pts: 3, why: 'Sind die Rückenschläge unwirksam: bis zu 5 Oberbauchkompressionen, dann im Wechsel.' },
        { l: 'Atemweg innerhalb von 3 min frei', any: ['heimlich', 'laryngo'], pts: 3, by: 3, why: '' },
        { l: 'Sauerstoff / SpO₂ nach der Befreiung', any: ['o2', 'spo2'], pts: 1, why: '' },
        { l: 'Untersuchung nach der Befreiung (Auskultation)', any: ['auskult'], pts: 1, why: 'Ein Teil des Fremdkörpers kann in den Atemwegen verblieben sein.' }
      ],
      dx: { opts: ['Schwere Atemwegsverlegung durch Fremdkörper', 'Anaphylaxie', 'Asthmaanfall', 'Hyperventilation', 'Akutes Koronarsyndrom'], ok: 0, pts: 3 },
      target: 'na', targetPts: 3,
      teach: [
        'Wach + effektiver Husten: zum Husten auffordern. Wach + ineffektiver Husten: 5 Rückenschläge, dann 5 Oberbauchkompressionen, im Wechsel bis zur Besserung oder Bewusstlosigkeit.',
        'Säuglinge (< 1 Jahr): 5 Rückenschläge und 5 Thoraxkompressionen im Wechsel (keine Oberbauchkompressionen).',
        'Bewusstlos: Erwachsene sofort CPR mit 30 Thoraxkompressionen, Kinder PLS mit 5 Beatmungen. Ohne Zeitverzug laryngoskopieren (Videolaryngoskop, Magillzange, Absaugen).',
        'Nach erfolgreicher Befreiung immer Transport ins Krankenhaus: Fremdkörperreste und Verletzungen durch die Kompressionen sind möglich.'
      ],
      bpr: {
        t: 'A-Problem bei Fremdkörperaspiration', s: '111–112',
        def: 'An eine Fremdkörperverlegung denken, wenn plötzlich beim Essen (Kinder: beim Essen oder Spielen mit kleinen Gegenständen) Husten, Würgen, Atemnot oder Unfähigkeit zu sprechen auftreten, ohne andere Krankheitszeichen.',
        zeichen: ['Leichtgradige Verlegung: verbale Antwort oder Schreien, lautes Husten, Einatmung vor Husten möglich', 'Schwere Verlegung: schwerste Dyspnoe, inspiratorischer Stridor, inverse Atmung, Antworten nicht möglich'],
        vorgehen: ['Hustenstoß effektiv → zum Husten auffordern', 'Hustenstoß ineffektiv, wach → 5 Schläge auf den Rücken (vornübergebeugt, Handwurzel zwischen die Schulterblätter)', 'Erfolglos → 5 Oberbauchkompressionen (Heimlich; Faust zwischen Nabel und Brustkorb, ruckartig nach innen und oben), dann im Wechsel', 'Kind < 1 Jahr: 5 Rückenschläge und 5 Thoraxkompressionen im Wechsel', 'Bewusstlos → ALS / PLS; unmittelbar Laryngoskopie und Fremdkörperentfernung (Magillzange, Absaugen)'],
        merke: ['Nach erfolgreicher Entfernung sorgfältig nachuntersuchen, Transport ins Krankenhaus ist erforderlich.']
      }
    },

    // =====================================================================
    {
      id: 'aproblem', title: 'Die Zunge wird immer dicker', cat: 'Atmung', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 66 Jahre, Schwellung im Gesicht, Atemnot.',
      scene: 'Frau A. sitzt aufrecht am Küchentisch. Lippen und Zunge sind massiv geschwollen, sie spricht kloßig und lässt Speichel in ein Taschentuch laufen. Ein Ausschlag ist nicht zu sehen.',
      start: { hf: 98, rrs: 162, rrd: 90, spo2: 93, af: 22, bz: 118, temp: 36.8, gcs: 15, nrs: 2 },
      evm: [4, 5, 6],   // GCS 15 = E4 V5 M6 (Fahrplan 28)
      rhythm: 'sinus', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -0.5, lim: -9, until: ['adre_neb'] },
        { k: 'af', d: 0.4, lim: 6, until: ['adre_neb'] }
      ],
      res: {
        ersteindruck: 'Lippen und Zunge massiv geschwollen, kloßige Sprache, Speichel läuft aus dem Mund.',
        atemweg: 'Zunge und Lippen stark geschwollen, Uvula ödematös. Leiser inspiratorischer Stridor. Schlucken erschwert. Kein Fremdkörper.',
        auskult: 'Fortgeleitetes Stridorgeräusch, kein Giemen.',
        haut: 'Haut blass-rosig, keine Urtikaria, kein Flush. Rekapillarisierung unter 2 s.',
        bodycheck: 'Keine Hautreaktion am Körper, keine Einstichstelle.',
        sampler: 'S: Schwellung seit 2 h zunehmend. A: keine bekannt. M: Ramipril seit 3 Wochen neu, Amlodipin. P: Bluthochdruck. L: Frühstück (wie immer). E: keine neue Nahrung, kein Insektenstich, keine neuen Kosmetika. R: hatte vor einer Woche schon einmal eine geschwollene Lippe.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 3 } },
        adre_neb: { t: 'Adrenalin 4 mg wird vernebelt. Nach einigen Minuten klingt der Stridor leiser.', fx: { spo2: 4, af: -4, hf: 10 } },
        adre_im: { t: 'Adrenalin i.m. gegeben, die Herzfrequenz steigt.', fx: { hf: 16, rrs: 14 }, warn: 'Kein Hinweis auf Anaphylaxie (kein Allergen, keine Haut-/Kreislaufreaktion). BPR A-Problem: bei Ödem ohne Anaphylaxie Epinephrin vernebeln.' },
        dimetinden: { t: 'Dimetinden gegeben, keine Wirkung auf die Schwellung.', warn: 'Antihistaminika gehören zur Therapie der Anaphylaxie. Hier ist eine anaphylaktische Reaktion unwahrscheinlich.' },
        predni: { t: 'Prednisolon gegeben, keine akute Wirkung.', warn: 'Kortison gehört zur Anaphylaxie-Therapie, hier ist eine Anaphylaxie unwahrscheinlich.' },
        schocklage: { t: 'Frau A. liegt flach und gerät in Atemnot.', fx: { spo2: -4 }, err: 'Bei oberer Atemwegsobstruktion nicht flach lagern.' },
        ohl: 'Frau A. sitzt aufrecht.',
      },
      events: [
        { t: 6, text: 'Frau A. kann kaum noch schlucken, die Stimme wird leiser.', unless: ['adre_neb'] },
        { after: 'adre_neb', d: 3, text: 'Frau A.: „Es fühlt sich ein bisschen freier an.“' }
      ],
      score: [
        { l: 'Atemweg inspiziert', any: ['atemweg'], pts: 2, by: 3, why: 'Hinweise für obere Atemwegsobstruktion: Dyspnoe, inspiratorischer Stridor, inverse Atmung, Sprechen nicht möglich, Schluckstörung, Hypoxie.' },
        { l: 'Anaphylaxie geprüft (Anamnese, Haut)', any: ['sampler', 'bodycheck', 'haut'], pts: 2, why: 'Allergenexposition bei bekannter Allergie? Typische Anaphylaxie-Symptome? Hier nein → andere Ursachen bedenken (nicht-allergisches angioneurotisches Ödem).' },
        { l: 'Sauerstoff gegeben', any: ['o2'], pts: 1, why: '' },
        { l: 'Adrenalin vernebelt', any: ['adre_neb'], pts: 3, by: 8, why: 'BPR A-Problem: bei Ödem / Schwellung im Oropharynx Epinephrin vernebeln.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 6, why: 'Abwägung zwischen erweiterter Atemwegssicherung (NA) und zeitnahem Transport.' },
        { l: 'Sitzende Lagerung', none: ['schocklage'], pts: 1, why: '' }
      ],
      dx: { opts: ['Nicht-allergisches Angioödem (V.a. ACE-Hemmer)', 'Anaphylaxie', 'Fremdkörperverlegung', 'Peritonsillarabszess', 'Asthmaanfall'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'A-Problem: erst Fremdkörper ausschließen, dann nach Ödem / Schwellung im Oropharynx suchen.',
        'Ödem + Hinweise auf Anaphylaxie (Allergen, Haut, Kreislauf) → BPR Anaphylaxie. Ohne diese Hinweise → Epinephrin vernebeln und andere Ursachen bedenken.',
        'Andere Ursachen laut BPR: nicht-allergisches angioneurotisches Ödem, Tumor, Entzündung / Abszess.',
        'Je nach Schweregrad: Abwägung zwischen erweiterter notärztlicher Atemwegssicherung und zeitnahem Transport.'
      ],
      bpr: {
        t: 'A-Problem beim Erwachsenen', s: '113',
        zeichen: ['Dyspnoe', 'inspiratorischer Stridor', 'inverse Atmung', 'Sprechen nicht möglich, Schluckstörung', 'Hypoxiezeichen'],
        vorgehen: ['Basismaßnahmen, Sauerstoffgabe', 'Fremdkörper? → Fremdkörper entfernen (BPR Fremdkörper, SAA Laryngoskopie)', 'Bewusstlos? → Atemwegsmanagement', 'Ödem / Schwellung im Oropharynx? → Anaphylaxie wahrscheinlich? ja → Therapie Anaphylaxie; nein → Epinephrin vernebeln', 'Überwachung, Re-Evaluation, Transport'],
        merke: ['Andere Ursachen: nicht-allergisches angioneurotisches Ödem, Tumor, Entzündung / Abszess.', 'Je nach Schweregrad Abwägung zwischen erweiterten notärztlichen Maßnahmen zur Atemwegssicherung und zeitnahem Transport.']
      }
    },

    // =====================================================================
    {
      id: 'aorta', title: 'Reißender Schmerz zwischen den Schulterblättern', cat: 'Kardiologie', level: 3,
      alarm: 'RTW 1/83-1: Büro, männlich, 54 Jahre, plötzlicher starker Rückenschmerz.',
      scene: 'Herr D. kniet neben seinem Schreibtisch, kaltschweißig, und stöhnt vor Schmerz. Er sagt, es habe „wie ein Messer zwischen den Schulterblättern“ angefangen.',
      start: { hf: 106, rrs: 188, rrd: 102, spo2: 96, af: 22, bz: 132, temp: 36.6, gcs: 15, nrs: 9 },
      rhythm: 'tachy', ekg12: 'normal', ziel: { rrs: [100, 140] },
      drift: [
        { k: 'hf', d: 0.6, lim: 10, until: ['morphin', 'fentanyl'] }
      ],
      res: {
        immobil: 'Der Patient wird nicht mobilisiert und liegend getragen (keine Anstrengung).',
        iv2: 'Zweiter großlumiger Zugang liegt (Rupturgefahr).',
        voranmeldung: 'Aortenzentrum vorangemeldet, Gefäßchirurgie informiert.',
        rsi_vorb: 'Narkose vorbereitet – strenge Indikationsstellung wegen Kreislaufinstabilität (Notarzt).',
        ersteindruck: 'Kaltschweißig, unruhig, stöhnt vor stärksten Schmerzen.',
        atemweg: 'Atemweg frei, spricht in Sätzen.',
        auskult: 'Vesikuläres Atemgeräusch beidseits.',
        haut: 'Blass, kaltschweißig.',
        puls: 'Puls rechts radial kräftig, links radial deutlich schwächer: {hf}/min.',
        rr: 'RR rechts {rrs}/{rrd} mmHg.',
        rr_beide: 'RR rechter Arm {rrs}/{rrd} mmHg, linker Arm 146/84 mmHg (Differenz > 20 mmHg). Leistenpuls links nicht tastbar, rechts tastbar. Das linke Bein ist kühler.',
        opqrst: 'O: schlagartig vor 25 min im Sitzen. P: nichts lindert. Q: reißend, „wie ein Messer“. R: zwischen den Schulterblättern, jetzt wandert er in den Bauch. S: NRS 9–10. T: maximal von Anfang an.',
        sampler: 'S: Rücken- und Bauchschmerz. A: keine. M: Candesartan (nimmt er „nicht regelmäßig“). P: Bluthochdruck, „Erweiterung der Hauptschlagader“, die beobachtet wird. L: Mittagessen. E: keine Anstrengung. R: Vater mit 60 an „geplatzter Ader“ verstorben.',
        neuro: 'Motorik und Sensibilität seitengleich, keine Ausfälle.',
        ekg12: '12-Kanal-EKG: Sinustachykardie, keine ST-Hebungen.',
        o2: { t: 'Sauerstoff läuft.', warn: 'SpO₂ ≥ 96 %: Sauerstoff nur bedarfsgerecht.' },
        urapidil: { t: 'Urapidil 5 mg langsam i.v.', fx: { rrs: -22, rrd: -10 } },
        morphin: { t: 'Morphin 2 mg langsam i.v., der Schmerz lässt etwas nach.', fx: { nrs: -2, hf: -6, rrs: -6 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v., der Schmerz lässt etwas nach.', fx: { nrs: -3, hf: -6, rrs: -6 } },
        esketamin: { t: 'Esketamin gegeben. Blutdruck und Herzfrequenz steigen deutlich.', fx: { nrs: -4, hf: 14, rrs: 20 }, err: 'BPR Aortensyndrom: Hypertension und Tachykardie sind zu vermeiden. Esketamin steigert Blutdruck und Herzfrequenz.' },
        ass: { t: 'ASS gegeben.', err: 'Bei V.a. akutes Aortensyndrom keine Thrombozytenaggregationshemmung: Blutungsgefahr (BPR Aortensyndrom sieht kein ASS vor).' },
        heparin: { t: 'Heparin gegeben.', err: 'Bei V.a. akutes Aortensyndrom keine Antikoagulation: Blutungsgefahr.' },
        nitro: { t: 'Glyceroltrinitrat gegeben, Herr D. wird tachykarder.', fx: { rrs: -16, hf: 12 }, warn: 'Mittel der Wahl zur RR-Senkung ist laut BPR Urapidil. Reflextachykardie ist zu vermeiden.' },
        beruhigen: { t: 'Du sprichst beruhigend mit Herrn D.', fx: { hf: -3 } },
        bodycheck: 'Keine Verletzungen. Abdomen weich, druckschmerzhaft im Oberbauch.'
      },
      events: [
        { t: 8, text: 'Herr D.: „Jetzt zieht es in den Bauch … und mein linkes Bein fühlt sich komisch an.“' }
      ],
      score: [
        { l: 'Schmerzanamnese (OPQRST)', any: ['opqrst'], pts: 2, why: 'Hochrisiko-Schmerz: abrupt, sehr stark, reißend, Brust / Rücken / Bauch, wandernd.' },
        { l: 'Pulse & RR seitenvergleichend', any: ['rr_beide'], pts: 3, by: 12, why: '„Thoraxschmerz plus 1“: Pulsdefizit ist ein stärkerer Hinweis auf eine Dissektion als eine Blutdruckdifferenz. Der höhere Wert zählt.' },
        { l: 'Abdomen vorsichtig untersucht (Palpation)', any: ['ab_pa'], pts: 1, why: 'Der Schmerz wandert in den Bauch: Druckschmerz im Oberbauch, kein pulsierender Tumor. Bei pulsierender Resistenz sofort aufhören (Rupturgefahr).' },
        { l: 'Erweiterte Anamnese', any: ['sampler'], pts: 2, why: 'Bekanntes Aortenaneurysma und positive Familienanamnese = Hochrisiko-Anamnese.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, by: 12, why: 'ACS als Differenzialdiagnose. Vorsicht: Auch ST-Hebungen sind beim Aortensyndrom möglich.' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Urapidil bei RRsys > 140 mmHg', any: ['urapidil'], pts: 2, why: 'Zielwert RRsys 100–120 mmHg, möglichst nicht unter 80 mmHg.' },
        { l: 'Analgesie mit Opioid', any: ['morphin', 'fentanyl'], pts: 2, why: 'Schmerzreduzierter, angstfreier Pat. mit normaler Herzfrequenz.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 5, why: '' },
        { l: 'Kein ASS / Heparin', none: ['ass', 'heparin'], pts: 2, why: '' },
        { l: 'Load-go-and-treat (Vor-Ort-Zeit ≤ 25 min)', maxTime: 25, pts: 1, why: 'Strategie-Prüfung im BPR: Load-go-and-treat.' }
      ],
      dx: { opts: ['Akutes Aortensyndrom (V.a. Aortendissektion)', 'Akutes Koronarsyndrom', 'Lungenarterienembolie', 'Nierenkolik', 'Bandscheibenvorfall'], ok: 0, pts: 3 },
      target: 'aorta', targetPts: 3,
      teach: [
        'Das Wichtigste: an eine Aortenpathologie denken und sie in die Differenzialdiagnose einbeziehen.',
        'Hochrisiko-Befund „Thoraxschmerz plus 1“: Pulsdefizit / Pulsdifferenz, RR-Differenz > 20 mmHg, neurologische Symptome, Schock.',
        'Therapieziel: schmerzarm, angstfrei, RRsys 100–120 mmHg, normale Herzfrequenz. Hypertension und Tachykardie vermeiden.',
        'Blutdruck an beiden Armen messen: Der höhere Wert zählt als realer systolischer Blutdruck.',
        'Regionale Zuweisungskonzepte beachten (Klinik mit Herz- / Gefäßchirurgie).'
      ],
      bpr: {
        t: 'Akutes Aortensyndrom', s: '114–115',
        def: 'Sammelbegriff: klassische Aortendissektion, intramurales Hämatom, umschriebene Dissektion, penetrierendes Aortenulcus / Plaqueruptur, iatrogene / traumatische Dissektion. Präklinisch meist nicht zu unterscheiden.',
        zeichen: ['Schmerzbeginn häufig im Rücken / zwischen den Schulterblättern', 'reißender, häufig wandernder Schmerz, abrupter Beginn, hohe Intensität', 'Blutdruckdifferenz > 20 mmHg (Arme), einseitig fehlender Radialispuls, fehlende Pulse Leiste / Beine', 'neurologische Symptome, Hypotension / Schock', 'Vorsicht: auch ST-Streckenhebungen möglich', 'Hochrisiko-Anamnese: Marfan / Bindegewebserkrankung, Familienanamnese, Aortenklappenerkrankung, bekanntes Aneurysma, Herzkatheter / Herz-OP, Kokain / Amphetamine'],
        vorgehen: ['Basismaßnahmen, erweiterte spezifische Anamnese und Diagnostik (Pulsdifferenz, RR beidseits, 12-Kanal-EKG, Neurologie)', 'bedarfsgerechte Sauerstoffgabe, venöser Zugang', 'RRsys > 140 mmHg → Urapidil', 'ggf. Schmerztherapie (BPR Schmerzen)', 'Strategie-Prüfung: Load-go-and-treat, regionale Zuweisungskonzepte'],
        merke: ['Zielwert RRsys 100–120 mmHg; ggf. permissive Hypotonie, möglichst nicht unter 80 mmHg.', 'Hypertension und Tachykardien sind zu vermeiden.']
      }
    },

    // =====================================================================
    {
      id: 'arterie', title: 'Das Bein ist plötzlich kalt', cat: 'Gefäße', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 77 Jahre, starke Schmerzen im rechten Bein.',
      scene: 'Frau V. sitzt auf dem Sofa und hält ihr rechtes Bein. Der Unterschenkel ist marmoriert und blass, sie jammert vor Schmerz.',
      start: { hf: 108, rrs: 148, rrd: 86, spo2: 95, af: 18, bz: 126, temp: 36.5, gcs: 15, nrs: 8 },
      rhythm: 'afib', ekg12: 'normal',
      drift: [],
      res: {
        hochlage: { t: 'Das Bein wird hochgelagert und noch blasser.', err: 'Arterieller Verschluss: Extremität tief lagern, nicht hoch (Perfusion sinkt).' },
        voranmeldung: 'Gefäßchirurgie vorangemeldet (Ischämiezeit läuft).',
        ersteindruck: 'Wach, spricht, atmet ruhig, starke Schmerzen. Rechter Unterschenkel blass und marmoriert.',
        atemweg: 'Atemweg frei.',
        puls: 'Puls radial unregelmäßig, {hf}/min.',
        monitor: 'Monitor-EKG: absolute Arrhythmie bei Vorhofflimmern.',
        ekg12: '12-Kanal-EKG: Vorhofflimmern, keine ST-Hebungen.',
        haut: 'Rechter Unterschenkel und Fuß blass, kalt, marmoriert. Linkes Bein rosig und warm.',
        rr_beide: 'Leistenpuls rechts tastbar, Kniekehle und Fußpulse rechts nicht tastbar. Links alle Pulse tastbar. Arme seitengleich.',
        neuro: 'Rechter Fuß: Kribbeln und Taubheit, Zehen kann sie nur schwach bewegen. Links unauffällig.',
        opqrst: 'O: plötzlich vor 1 Stunde beim Aufstehen. P: nichts hilft. Q: stechend, „wie abgeschnürt“. R: rechter Unterschenkel. S: NRS 8. T: konstant.',
        sampler: 'S: Schmerz, Taubheit rechtes Bein. A: keine. M: Apixaban seit 5 Tagen pausiert (Zahn-OP), Bisoprolol. P: Vorhofflimmern, Herzinfarkt vor 2 Jahren. L: Mittag. E: beim Aufstehen. R: Vorhofflimmern ohne Antikoagulation.',
        heparin: 'Heparin 5.000 I.E. i.v. gegeben.',
        morphin: { t: 'Morphin 2 mg langsam i.v., der Schmerz lässt etwas nach.', fx: { nrs: -2 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v.', fx: { nrs: -2 } },
        esketamin: { t: 'Esketamin gegeben, die Schmerzen lassen nach.', fx: { nrs: -4, hf: 8, rrs: 10 } },
        tieflage: 'Rechtes Bein tief gelagert und mit Watte weich gepolstert.',
        schocklage: { t: 'Beine hochgelagert. Frau V. schreit vor Schmerz.', fx: { nrs: 1 }, err: 'Betroffene Extremität tief lagern, nicht hochlagern (verschlechtert die Durchblutung).' },
        waerme: 'Zugedeckt, das betroffene Bein locker in Watte gepackt.',
        kuehlen: { t: 'Du kühlst das Bein.', err: 'Keine Kühlung bei Ischämie: verschlechtert die Durchblutung.' },
        bodycheck: 'Keine Verletzung, keine Schwellung des Beins.'
      },
      events: [
        { t: 10, text: 'Frau V.: „Ich spüre meine Zehen kaum noch.“' }
      ],
      score: [
        { l: 'Pulsstatus beider Beine', any: ['rr_beide'], pts: 3, by: 10, why: '„6 P“: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration.' },
        { l: 'Motorik / Sensibilität / Hautkolorit', all: ['neuro', 'haut'], pts: 2, why: 'Spezifische Untersuchung laut BPR.' },
        { l: 'Risikofaktoren erfragt', any: ['sampler'], pts: 2, why: 'Vorhofflimmern ohne Antikoagulation, kürzlicher Myokardinfarkt.' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Heparin gegeben', any: ['heparin'], pts: 3, why: 'Arterieller Verschluss wahrscheinlich → Heparin.' },
        { l: 'Extremität tief gelagert & immobilisiert', any: ['tieflage'], pts: 2, why: '' },
        { l: 'Analgesie', any: ['morphin', 'fentanyl', 'esketamin'], pts: 2, why: 'BPR Schmerzen.' },
        { l: 'Keine Hochlagerung / Kühlung', none: ['schocklage', 'kuehlen'], pts: 1, why: '' }
      ],
      dx: { opts: ['Akuter arterieller Verschluss (Embolie) rechtes Bein', 'Tiefe Beinvenenthrombose', 'Ischialgie', 'Schlaganfall mit Beinparese', 'Erysipel'], ok: 0, pts: 3 },
      target: 'gefaess', targetPts: 3,
      teach: [
        '„6 P“ des akuten arteriellen Verschlusses: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Prostration.',
        'Wichtigste Risikofaktoren: Vorhofflimmern, kürzlicher Myokardinfarkt, andere kardiale Erkrankungen, Aneurysmen, Z.n. Stent / Bypass.',
        'Therapie: Heparin, Immobilisation und Tieflagerung der Extremität, Schmerztherapie, zügiger Transport.',
        'Nicht hochlagern, nicht kühlen.'
      ],
      bpr: {
        t: 'Akuter arterieller Verschluss peripherer Arterien', s: '120',
        zeichen: ['plötzliches Auftreten der „6 P“: Pain (Schmerz), Pallor (Blässe), Pulselessness (Pulslosigkeit), Paresthesia (Sensibilitätsstörung), Paralysis (Lähmung), Prostration (Schock)'],
        vorgehen: ['Basismaßnahmen', 'spezifische Anamnese (Symptome, Risikofaktoren) und körperliche Untersuchung (Motorik, Sensibilität, Pulsstatus, Hautkolorit)', 'venöser Zugang', 'arterieller Verschluss wahrscheinlich → Heparin', 'Immobilisation und Tieflagerung der betroffenen Extremität', 'ggf. Schmerztherapie (BPR Schmerzen), Transport'],
        merke: ['Risikofaktoren: Vorhofflimmern, kürzlicher Myokardinfarkt, Endokarditis, Klappenerkrankung / -ersatz, Vorhofmyxom, Atherosklerose der Aorta, Aortenprothese, Aorten- / Poplitealaneurysma, Z.n. PTA / Stent / Bypass, arterielles Trauma, Hyperkoagulabilität, TVT bei offenem Foramen ovale.']
      }
    },

    // =====================================================================
    {
      id: 'tracheo', title: 'Röcheln aus dem Tracheostoma', cat: 'Atmung', level: 3,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 68 Jahre, Atemnot, Patient hat ein Tracheostoma.',
      scene: 'Herr T. sitzt im Bett und ringt nach Luft. Aus der Trachealkanüle am Hals kommt ein pfeifendes, brodelndes Geräusch. Die Ehefrau hält einen Zettel hoch: „Kehlkopf entfernt 2023“.',
      start: { hf: 126, rrs: 166, rrd: 94, spo2: 80, af: 32, bz: 134, temp: 37.4, gcs: 14, nrs: 0 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal', kits: ['tracheo'], ziel: { spo2: [92, 100] },
      drift: [
        { k: 'spo2', d: -1.5, lim: -22, until: ['tracheo_abs', 'kanuele_ex'] },
        { k: 'gcs', d: -0.35, lim: -6, until: ['tracheo_abs', 'kanuele_ex'] },
        { k: 'hf', d: 1, lim: 14, until: ['tracheo_abs', 'kanuele_ex'] }
      ],
      res: {
        gcs: 'Kann nach der Kehlkopfentfernung nicht sprechen – verständigt sich mit Gesten, wirkt dabei unruhig und nicht sicher orientiert.',
        ersteindruck: 'Ringt nach Luft, unruhig, Lippen bläulich, brodelndes Geräusch aus der Trachealkanüle.',
        sampler: 'Ehefrau: S: Atemnot seit 30 min. A: keine. M: Levothyroxin. P: Kehlkopfkrebs, Laryngektomie 2023, Kanüle mit Innen- und Außenkanüle. L: Mittag. E: seit zwei Tagen erkältet, „viel zäher Schleim“. R: verschlossener Kehlkopf.',
        atemweg: 'Tracheostoma mit Kanüle und aufgesetztem HME-Filter (feuchte Nase). Mund und Nase haben keine Verbindung zur Lunge (Laryngektomie).',
        tracheo: { t: 'HME-Aufsatz abgenommen, Innenkanüle entfernt: Sie ist mit zähem, eingetrocknetem Sekret fast verschlossen. Herr T. atmet etwas leichter.', fx: { spo2: 5, af: -3 } },
        tracheo_abs: { t: 'Absaugkatheter lässt sich einführen. Du saugst reichlich zähes Sekret ab. Herr T. atmet deutlich freier.', fx: { spo2: 14, af: -10, hf: -18, gcs: 2 } },
        kanuele_ex: { t: 'Kanüle entfernt, das Stoma ist frei. Herr T. atmet über das Stoma.', fx: { spo2: 10, af: -6, hf: -10, gcs: 1 }, warn: 'Kanüle entfernen, wenn Einführen / Absaugen nicht möglich ist oder keine Besserung eintritt. Das Wiedereinlegen kann schwierig sein.' },
        o2_tracheo: { t: 'Sauerstoff über das Tracheostoma.', fx: { spo2: 5 } },
        o2: { t: 'Du hältst Herrn T. eine Sauerstoffmaske vor Mund und Nase. Keine Besserung.', err: 'Nach Laryngektomie (verschlossener Kehlkopf) führt der Weg über Mund und Nase nicht in die Lunge: Sauerstoff über das Tracheostoma geben.' },
        o2nasal: { t: 'Nasenbrille angelegt. Keine Wirkung.', err: 'Nach Laryngektomie führt der Weg über die Nase nicht in die Lunge.' },
        beutel: { t: 'Du beatmest mit einer Säuglingsmaske über dem Tracheostoma.', fx: { spo2: 3 }, warn: 'Beatmung nur über das Tracheostoma (Säuglingsmaske umschließt das Stoma), nicht über Mund / Nase.' },
        absaugen: { t: 'Du saugst den Mund ab. Es ändert sich nichts an der Atmung.', warn: 'Bei verschlossenem Kehlkopf liegt das Problem im Tracheostoma: endobronchial über das Stoma absaugen.' },
        kapno: 'Kapnografie am Tracheostoma: CO₂-Kurve vorhanden, nach dem Absaugen deutlich regelmäßiger.',
        auskult: 'Grobblasige Rasselgeräusche beidseits, verlängertes Exspirium.',
        temp: 'Temperatur {temp} °C.',
        haut: 'Zyanose der Lippen, schweißig.'
      },
      events: [
        { t: 4, text: 'Herr T. wird schläfrig, die Atmung wird flacher.', unless: ['tracheo_abs', 'kanuele_ex'] },
        { after: 'tracheo_abs', d: 2, text: 'Herr T. zeigt mit dem Daumen nach oben.' }
      ],
      score: [
        { l: 'Art des Tracheostomas geklärt', any: ['sampler', 'atemweg'], pts: 2, by: 3, why: 'Durchgängiger oder verschlossener Kehlkopf? Das kann lebensrettend sein.' },
        { l: 'Aufsätze & Innenkanüle entfernt', any: ['tracheo'], pts: 3, by: 4, why: 'Die Innenkanüle ist oft verlegt. Sie kann unter fließendem Wasser gereinigt und wieder eingesetzt werden.' },
        { l: 'Endobronchial abgesaugt', any: ['tracheo_abs'], pts: 3, by: 7, why: '' },
        { l: 'Sauerstoff über das Tracheostoma', any: ['o2_tracheo'], pts: 2, why: 'Möglichst ununterbrochen bis zur Besserung.' },
        { l: 'Kapnografie', any: ['kapno'], pts: 1, why: 'Ausgeatmetes CO₂ zeigt die Atemtätigkeit verlässlich an.' },
        { l: 'Kein Sauerstoff über Mund / Nase', none: ['o2', 'o2nasal'], pts: 2, why: 'Nach Laryngektomie wirkungslos.' }
      ],
      dx: { opts: ['Verlegte Trachealkanüle (Sekret) nach Laryngektomie', 'Pneumonie', 'Asthmaanfall', 'Kardiales Lungenödem', 'Anaphylaxie'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Immer zuerst klären: durchgängiger Kehlkopf (meist mit Kanüle) oder verschlossener Kehlkopf nach Laryngektomie (Weg über Mund / Nase führt nicht in die Lunge).',
        'Reihenfolge: Aufsätze entfernen, Innenkanüle entfernen, Absaugkatheter einführen und endobronchial absaugen. Bei Erfolglosigkeit Kanüle entblocken / entfernen.',
        'Eine verlegte Kanüle, die nicht durchgängig gemacht werden kann, muss bei einem erstickenden Pat. immer entfernt werden.',
        'Beatmung über das Stoma mit einer Säuglingsmaske. Bei durchgängigem Kehlkopf dabei Mund und Nase verschließen.',
        'Sekundäre Atemwegssicherung (Intubation über das Tracheostoma, Tubus-ID 6,0 mm) ist notärztliche Aufgabe.'
      ],
      bpr: {
        t: 'Atemnot durch verlegtes Tracheostoma', s: '121–122',
        def: 'Basiert z.T. auf den Empfehlungen des britischen „National Tracheostomy Safety Project“.',
        zeichen: ['durchgängiger Kehlkopf: Pat. überwiegend mit Trachealkanüle', 'verschlossener Kehlkopf (Laryngektomie): Pat. überwiegend ohne Trachealkanüle, Weg durch Nase und Mund führt nicht in die Lunge'],
        vorgehen: ['Sauerstoff über das Tracheostoma (bei durchgängigem Kehlkopf zusätzlich über Mund und Nase)', 'Offenheit prüfen: vorhandene Aufsätze entfernen, Innenkanüle entfernen', 'Absaugkatheter einführen, endobronchial absaugen', 'Einführen nicht möglich / keine Besserung: Kanüle entblocken bzw. entfernen', 'weiter keine Besserung: Beutel-Tracheostoma-Beatmung (bei durchgängigem Kehlkopf Mund / Nase verschließen) bzw. Beutel-Masken-Beatmung mit verschlossenem Stoma'],
        merke: ['Kapnografie verwenden, wann immer möglich.', 'Ziel ist ausreichende Atmung ohne Neueinlage der Kanüle. Ein Kanülenwechsel ist meist nicht notwendig.', 'Beutel-Masken-Beatmung über das Stoma mit Säuglingsmaske.']
      }
    },

    // =====================================================================
    {
      id: 'copd', title: 'Der Raucher bekommt keine Luft', cat: 'Atmung', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 71 Jahre, zunehmende Atemnot seit 2 Tagen.',
      scene: 'Herr C. sitzt am Küchentisch, die Arme aufgestützt, und atmet mit gespitzten Lippen aus. Auf dem Tisch stehen ein Aschenbecher und mehrere Inhalatoren.',
      start: { etco2: 55, hf: 112, rrs: 154, rrd: 88, spo2: 83, af: 28, bz: 142, temp: 37.9, gcs: 15, nrs: 0 },
      rhythm: 'tachy', ekg12: 'normal', normal: { spo2: [88, 100] }, ziel: { spo2: [88, 92] },
      drift: [
        { k: 'spo2', d: -0.4, lim: -6, until: ['salbu', 'o2nasal', 'o2'] },
        { k: 'af', d: 0.3, lim: 5, until: ['salbu'] }
      ],
      res: {
        atemanleitung: { t: 'Lippenbremse angeleitet, Kutschersitz. Die Ausatmung wird länger.', fx: { af: -2, spo2: 1 } },
        rueckatmung: { t: 'Rückatmung begonnen.', fx: { spo2: -6 }, err: 'Keine Rückatmung bei COPD: Hypoxie und Hyperkapnie werden verstärkt.' },
        ersteindruck: 'Atemnot, Arme aufgestützt, Lippenbremse, Atemhilfsmuskulatur im Einsatz.',
        atemweg: 'Atemweg frei, spricht in kurzen Sätzen.',
        auskult: 'Leises Atemgeräusch, verlängertes Exspirium, Giemen und Brummen beidseits. Rechts basal feinblasige Rasselgeräusche.',
        haut: 'Lippen zyanotisch, Fassthorax.',
        sampler: 'S: Atemnot, gelb-grüner Auswurf. A: keine. M: Tiotropium, Formoterol, Salbutamol bei Bedarf. P: COPD (Heimsauerstoff wurde angeboten, „brauche ich nicht“), Herzinsuffizienz leicht. L: Frühstück. E: seit 2 Tagen erkältet. R: raucht seit 50 Jahren, 1 Packung täglich.',
        o2: { t: 'Sauerstoff 10 l/min über Maske. Die Sättigung steigt rasch, Herr C. wird aber schläfrig.', fx: { spo2: 11, gcs: -3, af: -6, etco2: 12 }, warn: 'COPD = Hyperkapnierisiko: angepasste O₂-Gabe mit Ziel-SpO₂ 88–92 %.' },
        o2nasal: { t: 'Sauerstoff 2 l/min über Nasenbrille.', fx: { spo2: 5 } },
        vernebler: 'Verneblermaske vorbereitet. Du betreibst sie mit Druckluft bzw. niedrig dosiertem Sauerstoff.',
        salbu: { t: 'Salbutamol wird vernebelt, die Atmung wird etwas leichter.', fx: { spo2: 3, af: -4, hf: 6 } },
        ipra: { t: 'Ipratropium wird zusätzlich vernebelt.', fx: { spo2: 2, af: -2 } },
        predni: 'Prednisolon 80 mg i.v. gegeben (SAA: Bronchialobstruktion > 12 Jahre).',
        cpap: { t: 'NIV-Maske angelegt (PEEP 3, PS 5, schrittweise gesteigert). Herr C. toleriert die Maske nach Zureden.', fx: { spo2: 4, af: -6, hf: -6, etco2: -8 } },
        ohl: 'Herr C. bleibt sitzend mit aufgestützten Armen.',
        schocklage: { t: 'Du legst Herrn C. flach. Er ringt nach Luft.', fx: { spo2: -4, af: 4 }, err: 'Bei Atemnot niemals flach lagern.' },
        beruhigen: { t: 'Du leitest die Lippenbremse an.', fx: { af: -2 } },
        temp: 'Temperatur {temp} °C.',
        ekg12: '12-Kanal-EKG: Sinustachykardie, P pulmonale, keine ST-Veränderungen.'
      },
      events: [
        { t: 8, text: 'Herr C.: „Das Spray hilft gar nicht mehr.“' },
        { after: 'o2', d: 3, text: 'Herr C. wird schläfrig und antwortet nur noch verlangsamt.' }
      ],
      score: [
        { l: 'Auskultation', any: ['auskult'], pts: 2, by: 5, why: '' },
        { l: 'Angepasste O₂-Gabe (Ziel 88–92 %)', any: ['o2nasal', 'vernebler'], pts: 2, by: 6, why: 'COPD mit Hyperkapnierisiko: SpO₂ 88–92 % ausreichend.' },
        { l: 'Keine hochdosierte O₂-Maske', none: ['o2'], pts: 2, why: 'Hohe Sauerstoffgaben können bei COPD zur CO₂-Narkose führen.' },
        { l: 'Salbutamol vernebelt', any: ['salbu'], pts: 3, by: 8, why: '' },
        { l: 'Ipratropium vernebelt', any: ['ipra'], pts: 2, why: 'BPR: bei COPD und fehlender Besserung Ipratropium.' },
        { l: 'Prednisolon i.v.', any: ['predni'], pts: 1, why: '' },
        { l: 'NIV erwogen', any: ['cpap'], pts: 1, why: 'Eskalation bei fehlender Besserung: NIV mit Druckunterstützung.' },
        { l: 'Sitzende Lagerung', none: ['schocklage'], pts: 1, why: '' }
      ],
      dx: { opts: ['Akut exazerbierte COPD (Infektexazerbation)', 'Asthmaanfall', 'Kardiales Lungenödem', 'Lungenarterienembolie', 'Spannungspneumothorax'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'COPD: Ziel-SpO₂ 88–92 % (Hyperkapnierisiko). Asthma: SpO₂ > 92 % anstreben, O₂ 2–6 l/min.',
        'Stufen: Salbutamol → Ipratropium → Prednisolon → NIV.',
        'NIV-Starteinstellung: FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar. Steigerung je nach Toleranz auf PS 8–12 und PEEP 5–7 mbar.',
        'Bei kardial vorerkrankten Pat. Beta-2-Sympathomimetika kritisch prüfen: Gefahr der symptomatischen Tachykardie und Dekompensation.'
      ],
      bpr: {
        t: 'Bronchialobstruktion', s: '123–124',
        def: 'Asthma: chronisch-entzündliche Erkrankung mit bronchialer Hyperreagibilität und variabler Obstruktion. COPD: progrediente, nicht vollständig reversible Obstruktion bei chronischer Bronchitis und / oder Emphysem.',
        vorgehen: ['Asthma: O₂ 2–6 l/min, SpO₂ > 92 % anstreben; COPD: angepasste O₂-Gabe, SpO₂ 88–92 % ausreichend', 'Salbutamol-Vernebelung (Kinder 4–6 J. ebenfalls; unter 4 J. Epinephrin-Vernebelung)', 'keine Besserung: Ipratropium-Vernebelung (ab > 6 Jahre)', 'i.v.-Zugang, Prednisolon', 'keine Besserung: NIV erwägen (SAA CPAP / NIV)'],
        merke: ['Problem symptomatische Tachykardie: Verschlechterung der kardialen Situation durch Beta-Sympathomimetika vermeiden.', 'NIV: Start FiO₂ 0,4–1,0, PEEP 3 mbar, PS 5 mbar; Steigerung PS 8–12 mbar, PEEP 5–7 mbar.']
      }
    },

    // =====================================================================
    {
      id: 'dehydratation', title: 'Hitzewelle im Seniorenheim', cat: 'Stoffwechsel', level: 1,
      alarm: 'RTW 1/83-1: Seniorenheim, weiblich, 89 Jahre, seit heute verwirrt und schwach.',
      scene: 'Frau E. liegt im Bett in einem stickigen Zimmer. Sie wirkt schläfrig und fragt mehrmals, wo sie ist. Auf dem Nachttisch steht ein volles Glas Wasser.',
      start: { hf: 108, rrs: 98, rrd: 58, spo2: 95, af: 18, bz: 138, temp: 37.5, gcs: 14, nrs: 0 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [],
      res: {
        ersteindruck: 'Schläfrig und verwirrt, Haut trocken.',
        atemweg: 'Atemweg frei. Zunge trocken und borkig.',
        haut: 'Haut trocken (auch in der Achsel), stehende Hautfalten. Rekapillarisierung 3 s. Schleimhäute trocken.',
        puls: 'Puls schwach, schnell: {hf}/min, geringe Druckamplitude.',
        gcs: 'Schläfrig, fragt mehrmals, wo sie ist.',
        auskult: 'Vesikuläres Atemgeräusch, keine Rasselgeräusche.',
        sampler: 'Pflegekraft: S: seit heute verwirrt, schwach, wenig Urin (dunkel). A: keine. M: Torasemid, Ramipril, Donepezil. P: Demenz, Herzinsuffizienz, Harninkontinenz („trinkt absichtlich wenig“). L: Frühstück halb. E: seit Tagen über 32 °C im Zimmer. R: Alter, Diuretikum.',
        bodycheck: 'Keine Verletzungen, kein Hinweis auf einen Sturz. Kein Infektfokus erkennbar, Urin konzentriert, nicht trüb.',
        befast: 'Keine Seitenzeichen, Sprache flüssig, aber verwirrt.',
        trinken: { t: 'Frau E. trinkt mit Hilfe langsam ein Glas Wasser, schluckt sicher.', fx: { hf: -3 } },
        vel: { t: 'VEL 500 ml läuft langsam.', fx: { rrs: 12, rrd: 6, hf: -10, gcs: 1 } },
        temp: 'Temperatur {temp} °C.',
        ekg12: '12-Kanal-EKG: Sinustachykardie, keine Ischämiezeichen.',
        waerme: { t: 'Du deckst Frau E. warm zu.', warn: 'Das Zimmer ist überhitzt. Eher für Abkühlung der Umgebung sorgen.' }
      },
      events: [
        { t: 6, text: 'Pflegekraft: „Sie trinkt kaum, weil sie dann so oft auf Toilette muss.“' }
      ],
      score: [
        { l: 'Haut, Schleimhäute & Rekapillarisierung', any: ['haut'], pts: 2, why: 'Trockene Achsel, borkige Zunge, Rekapillarisierung > 2 s, schwacher Puls.' },
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 2, by: 8, why: 'Desorientierung: Hypoglykämie ausschließen.' },
        { l: 'Temperatur gemessen', any: ['temp'], pts: 1, why: 'Hinweis auf Sepsis? Dann BPR Sepsis.' },
        { l: 'Anamnese (Diuretikum, Trinkmenge)', any: ['sampler'], pts: 2, why: 'Vermindertes Durstgefühl im Alter, Harninkontinenz, Diuretika, Hitze.' },
        { l: 'Flüssigkeit (trinken oder VEL)', any: ['trinken', 'vel'], pts: 3, why: 'Wach und schluckfähig: zum Trinken animieren. Sonst i.v.-Zugang und VEL.' },
        { l: 'Kreislaufkontrolle nach Volumengabe', after: ['rr', 'vel'], pts: 1, why: 'Bei Herzinsuffizienz Gefahr der Flüssigkeitsüberladung.' }
      ],
      dx: { opts: ['Dehydratation / Exsikkose', 'Sepsis', 'Schlaganfall', 'Hypoglykämie', 'Akutes Koronarsyndrom'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Dehydratation gehört bei alten Menschen zu den häufigsten Diagnosen. Die Diagnose ergibt sich aus dem Gesamtbild.',
        'Symptome: Desorientierung, Lethargie, Schwindel, trockene Haut (Achsel) und Schleimhäute, borkige Zunge, konzentrierter Urin, Tachykardie, Hypotonie.',
        'Wach und schluckfähig → zum Trinken animieren. Sonst i.v.-Zugang und VEL. Risiko der Flüssigkeitsüberladung beachten.',
        'Immer an Sepsis als Ursache denken (BPR Sepsis).'
      ],
      bpr: {
        t: 'Dehydratation', s: '125–126',
        def: 'Unphysiologisch niedriger Wassergehalt des Organismus.',
        zeichen: ['Desorientierung, Agitiertheit, Lethargie, Schwindel, Kopfschmerz', 'trockene Haut (insbesondere Axilla), trockene Schleimhäute („borkige Zunge“)', 'konzentrierter Urin, Obstipation, Durst', 'Puls schwach, niedrige Druckamplitude, Rekapillarisierung > 2 s, Tachykardie, Hypotonie'],
        vorgehen: ['Basismaßnahmen', 'Hinweis auf Sepsis? → BPR Sepsis', 'wach und schluckfähig → zum Trinken animieren', 'sonst i.v.-Zugang und VEL', 'weitere (ggf. notärztliche) Versorgung, Transport'],
        merke: ['Ursachen: vermindertes Durstgefühl im Alter, Diarrhoe, Fieber, Dysphagie, Harninkontinenz, Sommerhitze.', 'Flüssigkeitsbedarf nur grob abschätzbar: Risiko der Überladung berücksichtigen.']
      }
    },

    // =====================================================================
    {
      id: 'geburt', title: 'Das dritte Kind hat es eilig', cat: 'Geburtshilfe', level: 3,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 31 Jahre, Wehen, „das Kind kommt“.',
      scene: 'Frau G. kniet stöhnend vor dem Sofa, die Fruchtblase ist vor 20 Minuten geplatzt. Ihr Mann hält den Mutterpass in der Hand. Die Wehen kommen fast pausenlos.',
      start: { hf: 104, rrs: 128, rrd: 78, spo2: 98, af: 22, bz: 102, temp: 36.9, gcs: 15, nrs: 9 },
      rhythm: 'tachy', ekg12: 'normal', kits: ['geburt'],
      drift: [],
      res: {
        apgar: 'APGAR nach 1 min: Atmung 2, Puls 2, Tonus 1, Aussehen 1 (Akrozyanose), Reflexe 2 = 8; nach 5 min 9 → unauffällig.',
        ersteindruck: 'Wach, spricht zwischen den Wehen, stöhnt. Die Wehen kommen fast pausenlos.',
        geb_anam: 'Mutterpass: 3. Schwangerschaft, 2 Spontangeburten. Errechneter Termin in 8 Tagen. Kind in Schädellage, Plazenta unauffällig. Keine Risiken eingetragen.',
        geb_unters: 'Presswehen alle 2 min, Uterus in der Wehe nicht eindrückbar. In der Wehe ist der kindliche Kopf in der Vulva sichtbar, der Anus klafft. Austreibungsphase: Geburt unmittelbar bevorstehend, Transport nicht mehr sinnvoll.',
        geb_vorb: 'Raum geheizt, Licht an, warme Tücher und Abnabelungsset liegen bereit. Frau G. liegt in Steinschnittlage auf dem Sofa. Der Ehemann hilft.',
        dammschutz: { t: 'Du leitest das Pressen an, bremst den Kopf mit der Hand am Damm, senkst den Kopf ohne Zug: die vordere Schulter kommt, dann die hintere. Ein Junge wird geboren.', fx: { nrs: -7, hf: -12 } },
        nb_versorg: 'Neugeborenes abgetrocknet, in warme Tücher gewickelt, Mütze auf. Es schreit kräftig. APGAR nach 1 min: 8 (Hände und Füße bläulich, Muskeltonus etwas schlaff).',
        abnabeln: 'Nach einer Minute abgenabelt, 15–20 cm vom Nabel entfernt. Uhrzeit dokumentiert.',
        anlegen: 'Das Kind liegt an der Brust der Mutter und beginnt zu saugen.',
        fundus: 'Fundus tastbar in Nabelhöhe, Uterus fest kontrahiert. Geringe Blutung.',
        iv: 'Venöser Zugang (18 G) bei der Mutter.',
        vel: 'VEL läuft langsam.',
        nachalarm: 'Ein zweiter RTW für das Neugeborene ist alarmiert.',
        na: 'Notarzt ist alarmiert. Du bittest die Leitstelle zusätzlich, eine Hebamme zu informieren.',
        sampler: 'S: Wehen seit 1 h, Blasensprung vor 20 min (klares Fruchtwasser). A: keine. M: Eisen, Folsäure. P: keine. L: Frühstück. E: Wehen sehr schnell stärker geworden. R: letzte Geburt dauerte nur 2 Stunden.',
        temp: 'Temperatur Mutter {temp} °C.',
        waerme: 'Fenster zu, Heizung an, Raum aufgewärmt.',
        schocklage: { t: 'Beine hochgelagert.', warn: 'Für die Geburt: Steinschnittlage. Für einen Transport: (Links-)Seitenlagerung.' }
      },
      events: [
        { t: 4, text: 'Frau G.: „Ich muss pressen!“' },
        { t: 9, text: 'Mit der nächsten Wehe wird das Kind ohne Unterstützung geboren und rutscht auf das Sofa.', unless: ['dammschutz'] },
        { after: 'dammschutz', d: 1, text: 'Der Junge schreit nach wenigen Sekunden kräftig.' },
        { t: 18, text: 'Es blutet jetzt stärker aus der Scheide.', unless: ['anlegen', 'fundus'] },
        { after: 'anlegen', d: 3, text: 'Der Uterus zieht sich zusammen, die Blutung ist gering.' }
      ],
      score: [
        { l: 'Geburtshilfliche Anamnese (Mutterpass)', any: ['geb_anam'], pts: 2, why: 'Wann ist der Termin? Wievieltes Kind?' },
        { l: 'Geburtsphase beurteilt', any: ['geb_unters'], pts: 3, by: 4, why: 'Austreibungsphase: Presswehen alle 3–5 min, Kopf in der Vulva sichtbar, klaffender Anus.' },
        { l: 'Geburt vorbereitet', any: ['geb_vorb'], pts: 2, by: 8, why: 'Wärme, Licht, Ruhe; Steinschnittlage; warme Tücher und Abnabelungsset bereit.' },
        { l: 'Venöser Zugang Mutter', any: ['iv'], pts: 1, why: '' },
        { l: 'Kind mit Dammschutz entwickelt', any: ['dammschutz'], pts: 3, by: 9, why: 'Dammschutz = Kopfbremse; seitlich fassen, ohne Zug.' },
        { l: 'Neugeborenes versorgt (Wärme!)', any: ['nb_versorg'], pts: 2, why: 'Neugeborene kühlen sehr schnell aus.' },
        { l: 'Abnabeln nach der Geburt', after: ['abnabeln', 'dammschutz'], pts: 1, why: 'Eine Minute abwarten, 15–20 cm vom Nabel.' },
        { l: 'Atonieprophylaxe (anlegen, Fundus)', any: ['anlegen', 'fundus'], pts: 2, why: 'Anlegen löst Uteruskontraktionen aus. Regelmäßig Fundus und Blutung prüfen.' },
        { l: 'Zweiter Patient: Kräfte nachgefordert', any: ['nachalarm', 'na'], pts: 2, by: 6, why: 'Mutter und Neugeborenes brauchen je eine Versorgung.' },
        { l: 'Keine vaginale Untersuchung, kein Zug', none: ['vaginal', 'zug'], pts: 2, why: '„Die Notfallgeburt wird gesehen und nicht getastet.“' }
      ],
      dx: { opts: ['Unmittelbar nahende Geburt (Austreibungsphase)', 'Eröffnungsphase, Transport möglich', 'Vorwehen', 'Vorzeitiger Blasensprung ohne Wehen', 'Vorzeitige Plazentalösung'], ok: 0, pts: 3 },
      target: 'geburt', targetPts: 2,
      teach: [
        'Kein sicheres Zeichen der nahenden Geburt: vorzeitiger Blasensprung. Sicher: Presswehen, Kindsteil in der Vulva, klaffender Anus.',
        'Kontraindikationen für eine Geburt vor Ort: Querlage, Placenta praevia, Kopf-Becken-Missverhältnis, vital bedrohliche Blutung, Vorfall von Extremitäten, Uterusruptur.',
        'Keine vaginale Untersuchung, kein Zug am Kind, kein Dammschnitt.',
        'Abnabeln nach einer Minute, 15–20 cm vom Nabel. Plazentageburt nicht vor Ort abwarten.',
        'Plazentarperiode: Kind anlegen, Oxytocin 3–5 IE i.v. durch NA, Fundus und Blutung prüfen. Bei Atonie: Uterus von außen halten und anreiben, Harnblase entleeren.',
        'Transport der nicht entbundenen Schwangeren liegend in (Links-)Seitenlage.'
      ],
      bpr: {
        t: 'Geburtsbegleitung (ungeplant, außerklinisch)', s: '127–128',
        zeichen: ['Vorwehen: unregelmäßig, seltener als alle 5 min', 'Eröffnungswehen: (un-)regelmäßig bis alle 3–5 min, Uterus deutlich tonisiert', 'Austreibungsphase: Presswehen mind. alle 3–5 min, Uterus in der Wehe nicht eindrückbar, Kindsteil in der Vulva, Klaffen des Anus'],
        vorgehen: ['geburtshilfliche Anamnese (Termin? wievieltes Kind? Mutterpass), Untersuchung (Wehen tasten, Vulva und Damm inspizieren)', '1. Geburtsfortschritt beobachten (keine vaginale Untersuchung)', '2. vorbereiten: Wärme, Licht, Intimität, Steinschnittlage, warme Tücher, Abnabelungsbesteck, i.v.-Zugang', '3. Geburt von Kopf und Körper: Dammschutz, Pressen anleiten, Kopf ohne Zug senken (vordere Schulter), dann heben (hintere Schulter)', '4. Abnabeln nach 1 min, 15–20 cm vom Nabel; Erstversorgung des Neugeborenen', '5. aktive Leitung der Plazentarperiode: anlegen, Oxytocin durch NA, Fundus- und Blutungskontrolle'],
        merke: ['Wenn möglich Hebamme hinzuziehen.', 'Dokumentation: Zeitpunkt, Ort, Umstände, Neugeborenenversorgung. Plazenta sichern, falls geboren.']
      }
    },

    // =====================================================================
    {
      id: 'hyperglyk', title: 'Ständig Durst und schwere Atmung', cat: 'Stoffwechsel', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 19 Jahre, Erbrechen, „sehr schläfrig“.',
      scene: 'Jonas liegt auf dem Sofa, neben ihm mehrere leere Wasserflaschen. Er atmet tief und schnell. Die Mutter sagt, er habe in den letzten Wochen stark abgenommen.',
      start: { etco2: 24, hf: 124, rrs: 104, rrd: 64, spo2: 97, af: 30, bz: 520, temp: 37.2, gcs: 13, nrs: 4 },
      evm: [3, 4, 6],   // GCS 13 = E3 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'gcs', d: -0.15, lim: -2, until: ['vel'] }
      ],
      res: {
        iv2: 'Zweiter großlumiger Zugang liegt.',
        blutentnahme: 'Blut für Labor (Elektrolyte, BGA in der Klinik) abgenommen.',
        rsi_vorb: 'Intubation vorbereitet, falls der Patient weiter eintrübt.',
        ersteindruck: 'Schläfrig, atmet tief und schnell, Haut und Lippen trocken.',
        atemweg: 'Atemweg frei. Der Atem riecht obstartig.',
        auskult: 'Vesikuläres Atemgeräusch, tiefe, regelmäßige Atemzüge.',
        af: 'Atemfrequenz {af}/min, auffallend tief.',
        haut: 'Haut und Schleimhäute trocken, stehende Hautfalten. Rekapillarisierung 3 s.',
        gcs: 'Verlangsamt, nur zur eigenen Person orientiert.',
        bz: 'Blutzucker: „HI“ bzw. {bz} mg/dl.',
        sampler: 'Mutter: S: seit Wochen Durst, viel Wasserlassen, 8 kg Gewichtsverlust, seit gestern Erbrechen und Bauchschmerzen. A: keine. M: keine. P: keine bekannt. L: gestern. E: Magen-Darm-Infekt vor einer Woche. R: Opa hat Diabetes.',
        opqrst: 'Diffuse Bauchschmerzen seit gestern, NRS 4.',
        vel: { t: 'VEL 1.000 ml läuft zügig.', fx: { hf: -14, rrs: 10, rrd: 6, gcs: 1 } },
        glukose: { t: 'Glucose gegeben.', fx: { bz: 40 }, err: 'Hyperglykämie: Glucose kontraindiziert.' },
        ekg12: '12-Kanal-EKG: Sinustachykardie, T-Wellen leicht überhöht und spitz. (Hinweis auf Elektrolytstörung möglich.)',
        temp: 'Temperatur {temp} °C.',
        bodycheck: 'Abdomen diffus druckschmerzhaft, weich. Keine Verletzungen. Kein Infektfokus.'
      },
      events: [
        { t: 6, text: 'Jonas übergibt sich erneut.' }
      ],
      score: [
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 3, by: 5, why: 'Kritische BZ-Erhöhung: Erwachsene > 250 mg/dl, Kinder > 200 mg/dl.' },
        { l: 'Temperatur gemessen', any: ['temp'], pts: 1, why: 'Laut BPR Messung der Körpertemperatur (Infekt als Auslöser?).' },
        { l: 'Erweiterte Anamnese', any: ['sampler'], pts: 2, why: 'Bekannter Diabetes? Neumanifestation? Infekt? Therapieänderung? Diätfehler? Steroide? Insulinpumpe?' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Vollelektrolytlösung', any: ['vel'], pts: 3, by: 12, why: 'Präklinisch: symptomatische Therapie nach ABCDE und angepasste Volumengabe. Insulin ist präklinisch schlecht praktikabel.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, why: 'Teil des BPR Hyperglykämie (Elektrolytverschiebungen).' },
        { l: 'Keine Glucose', none: ['glukose'], pts: 1, why: '' }
      ],
      dx: { opts: ['Hyperglykämie mit V.a. Ketoazidose (Diabetes-Erstmanifestation)', 'Hypoglykämie', 'Gastroenteritis mit Exsikkose', 'Intoxikation', 'Hyperventilation'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Kritische Hyperglykämie: Erwachsene > 250 mg/dl (13 mmol/l), Kinder > 200 mg/dl (10,5 mmol/l), plus Allgemeinsymptome bis Koma.',
        'Tiefe, schnelle Atmung und obstartiger Geruch sprechen für eine Ketoazidose.',
        'Präklinisch: ABCDE, Volumen (VEL), 12-Kanal-EKG, Temperatur. Kein Insulin im Rettungsdienst.',
        'Bei Bewusstseinsstörung immer auch andere Ursachen erwägen.'
      ],
      bpr: {
        t: 'Hyperglykämie', s: '129–130',
        def: 'Kritische Blutzuckererhöhung: Erwachsene > 250 mg/dl (13 mmol/l), Kinder > 200 mg/dl (10,5 mmol/l), mit Allgemeinsymptomen, ggf. Vigilanzminderung, Koma diabeticum, ggf. Störung weiterer Vitalfunktionen.',
        vorgehen: ['Basismaßnahmen, Messung der Körpertemperatur', 'i.v.-Zugang, Vollelektrolytlösung', 'erweiterte spezifische Anamnese: bekannter Diabetes? Neumanifestation? Infekt? Therapieänderung? Diätfehler? Steroide? Insulinpumpe?', '12-Kanal-EKG', 'weitere Versorgung, Transport'],
        merke: ['Die Toleranz ist individuell sehr unterschiedlich.', 'Insulin ist präklinisch schlecht praktikabel: symptomatische Therapie nach ABCDE und angepasste Volumensubstitution.', 'Bei Bewusstseinseinschränkung weitere Ursachen erwägen.']
      }
    },

    // =====================================================================
    {
      id: 'hypertensiv', title: 'Kopfschmerz und Flimmern vor den Augen', cat: 'Kardiologie', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 63 Jahre, starke Kopfschmerzen, Sehstörungen.',
      scene: 'Frau H. sitzt mit geröteten Wangen im Sessel, hält sich den Kopf und hat eine Schüssel auf dem Schoß. Sie sagt, sie sehe „alles verschwommen“.',
      start: { hf: 88, rrs: 236, rrd: 126, spo2: 97, af: 18, bz: 118, temp: 36.8, gcs: 15, nrs: 8 },
      rhythm: 'sinus', ekg12: 'normal', ziel: { rrs: [180, 200] },
      drift: [],
      res: {
        ersteindruck: 'Wach, Gesicht gerötet, hält sich den Kopf, sieht „alles verschwommen“.',
        atemweg: 'Atemweg frei.',
        auskult: 'Vesikuläres Atemgeräusch, keine Rasselgeräusche.',
        rr_beide: 'RR rechts {rrs}/{rrd} mmHg, links 228/120 mmHg. Der höhere Wert (rechts) ist maßgeblich.',
        befast: 'Balance, Eyes (Gesichtsfeld grob intakt, aber verschwommenes Sehen beidseits), Face, Arm, Speech unauffällig.',
        neuro: 'Keine Lähmungen, keine Sensibilitätsstörung.',
        pupillen: 'Pupillen isokor, lichtreagibel.',
        opqrst: 'O: seit 2 h zunehmend. P: Liegen bessert nicht. Q: pochend, im ganzen Kopf. R: keine Ausstrahlung. S: NRS 8. T: zunehmend. Kein Brustschmerz, keine Atemnot.',
        sampler: 'S: Kopfschmerz, Übelkeit, Sehstörung. A: keine. M: Amlodipin, Ramipril, seit 3 Tagen nicht genommen („die Packung war leer“). P: Bluthochdruck. L: Mittag. E: keine. R: keine Schwangerschaft.',
        ekg12: '12-Kanal-EKG: Sinusrhythmus, Linksherzhypertrophiezeichen, keine ST-Hebungen.',
        urapidil: { t: 'Urapidil 5 mg langsam i.v.', fx: { rrs: -20, rrd: -10, nrs: -1 } },
        nitro: { t: 'Glyceroltrinitrat gegeben. Der Kopfschmerz wird stärker.', fx: { rrs: -14, nrs: 1 }, warn: 'Ohne pectanginöse Beschwerden / Lungenödem ist laut BPR Urapidil das Mittel der ersten Wahl.' },
        furosemid: { t: 'Furosemid gegeben.', warn: 'Kein Lungenödem: keine Indikation.' },
        o2: { t: 'Sauerstoff läuft.', warn: 'SpO₂ 97 %: Sauerstoff nur bedarfsgerecht.' },
        ohl: 'Frau H. sitzt mit erhöhtem Oberkörper.',
        dimenhydrinat: { t: 'Dimenhydrinat 62 mg langsam i.v., die Übelkeit bessert sich.' },
        beruhigen: { t: 'Du beruhigst Frau H.', fx: { rrs: -4 } }
      },
      events: [
        { t: 8, text: 'Frau H.: „Mir ist so schlecht, ich muss gleich brechen.“' }
      ],
      score: [
        { l: 'RR an beiden Armen', any: ['rr_beide'], pts: 2, by: 8, why: 'Therapie orientiert sich am höheren Wert.' },
        { l: 'Schlaganfall ausgeschlossen (BE-FAST)', any: ['befast', 'neuro'], pts: 2, why: 'Bei V.a. Schlaganfall → BPR Schlaganfall (RRsys nicht unter 180 mmHg).' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, why: 'Bei jedem Pat. obligat (ACS?).' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Urapidil titriert', any: ['urapidil'], pts: 3, why: 'Mittel der ersten Wahl: 5 mg bolusweise, ggf. Repetition nach 5 min.' },
        { l: 'Blutdruckkontrolle nach Urapidil', after: ['rr', 'urapidil'], pts: 2, why: 'Laut BPR alle 5 min.' },
        { l: 'RR-Senkung max. 20 % (nicht unter ca. 190 mmHg)', keep: { k: 'rrs', min: 185 }, pts: 2, why: 'Die maximale RR-Senkung soll 20 % des Ausgangswertes im Regelfall nicht überschreiten.' }
      ],
      dx: { opts: ['Hypertensiver Notfall mit zerebralen Symptomen', 'Schlaganfall', 'Migräneanfall', 'Asymptomatische hypertensive Entgleisung', 'Akutes Koronarsyndrom'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Hypertensiver Notfall: RRsys > 220 mmHg plus klinische Symptome durch Organschäden (zerebral, kardial, vaskulär).',
        'Urapidil 5 mg bolusweise, ggf. Repetition nach 5 min. RR alle 5 min kontrollieren.',
        'Maximal 20 % senken. Ausnahmen: ACS / Lungenödem < 180 mmHg, Aortensyndrom < 140 mmHg, Schlaganfall nicht unter 180 mmHg.',
        'Symptomfrei: keine RR-Senkung, ggf. verordnete Dauermedikation vorziehen.',
        'Schwangerschaft: an Präeklampsie / Eklampsie denken.'
      ],
      bpr: {
        t: 'Hypertensiver Notfall', s: '131–132',
        def: 'Kritischer Blutdruckanstieg (über 220 mmHg systolisch) und klinische Symptome durch Organschäden mit akuter vitaler Gefährdung.',
        zeichen: ['kardial: pectanginöse Beschwerden, Herzinsuffizienz, Lungenödem, Rhythmusstörungen', 'zerebral: Enzephalopathie, Blutung, Schlaganfall, Kopfschmerzen, Schwindel, Sehstörungen, Übelkeit, Krampfanfälle, Somnolenz, Paresen', 'vaskulär: akutes Aortensyndrom, Epistaxis', 'Gravidität: EPH-Gestose, Präeklampsie'],
        vorgehen: ['klinische Symptome? nein → verordnete antihypertensive Dauertherapie vorziehen', 'ja → 12-Kanal-EKG, bedarfsgerechte Sauerstoffgabe', 'V.a. Lungenödem / ACS / Aortensyndrom / Schlaganfall → jeweiligen BPR', 'sonst i.v.-Zugang, Urapidil i.v. (5 mg bolusweise, ggf. Repetition nach 5 min), RR-Kontrolle alle 5 min'],
        merke: ['RR an beiden Armen messen, der höhere Wert zählt.', 'Maximale Senkung 20 % des Ausgangswertes.', 'Ausnahmen: ACS / Lungenödem RRsys < 180 mmHg; Aortensyndrom < 140 mmHg; Schlaganfall nicht unter 180 mmHg; symptomfrei keine Senkung.']
      }
    },

    // =====================================================================
    {
      id: 'hypothermie', title: 'Die Nacht im Garten', cat: 'Umwelt', level: 3,
      alarm: 'RTW 1/83-1: Kleingartenanlage, männlich, 81 Jahre, seit gestern Abend vermisst, jetzt aufgefunden.',
      scene: 'Bei 2 °C und Nieselregen liegt Herr K. in nasser Kleidung neben einer Gartenlaube. Er murmelt unverständlich und zittert nicht. Die Polizei hat ihn gefunden.',
      start: { hf: 46, rrs: 96, rrd: 58, spo2: 91, af: 10, bz: 96, temp: 29.6, gcs: 9, nrs: 0 },
      evm: [2, 2, 5],   // GCS 9 = E2 V2 M5 (Fahrplan 28)
      rhythm: 'brady', ekg12: 'normal', normal: { temp: [35, 38] },
      drift: [
        { k: 'temp', d: -0.06, lim: -1, until: ['kleidung', 'waerme'] }
      ],
      res: {
        lage: 'Kalte, nasse Umgebung. Zügige Rettung in den beheizten RTW, ohne den Patienten aktiv bewegen zu lassen.',
        ersteindruck: 'Murmelt unverständlich, nasse Kleidung, Haut kalt, kein Kältezittern.',
        atemweg: 'Atemweg frei.',
        af: 'Atemfrequenz {af}/min, flach.',
        auskult: 'Leises vesikuläres Atemgeräusch beidseits.',
        puls: 'Puls langsam, schwach tastbar: {hf}/min. Du tastest bewusst eine volle Minute.',
        monitor: 'Monitor-EKG: Sinusbradykardie, J-Wellen (Osborn-Wellen) angedeutet.',
        ekg12: '12-Kanal-EKG: Sinusbradykardie, J-Wellen, Muskelzittern-Artefakte fehlen.',
        haut: 'Haut eiskalt, blass. Rekapillarisierung nicht beurteilbar.',
        gcs: 'Murmelt vor sich hin, zittert nicht mehr.',
        temp: 'Ohrthermometer zeigt „LO“ (nicht geeignet für tiefe Temperaturen). Rektal gemessen: {temp} °C.',
        spo2: 'Pulsoxymetrie: schlechtes Signal an den kalten Fingern, am Ohr {spo2} %.',
        sampler: 'Fremdanamnese Polizei / Tochter (Telefon): S: seit gestern 20 Uhr vermisst. A: keine. M: Donepezil, Ramipril. P: Demenz, Bluthochdruck. L: gestern Abend. E: verlässt nachts öfter das Haus. R: Alter, Demenz, nasse Kälte.',
        kleidung: { t: 'Nasse Kleidung aufgeschnitten (nicht ausgezogen), Haut vorsichtig abgetrocknet.', fx: { temp: 0.2 } },
        waerme: { t: 'Rettungsdecke, Wolldecken, Kopf bedeckt, RTW auf maximale Heizung.', fx: { temp: 0.4 } },
        vel: { t: 'Gewärmte VEL läuft.', fx: { rrs: 6, temp: 0.1 } },
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 5 } },
        trinken: { t: 'Du versuchst, Herrn K. warmen Tee zu geben. Er verschluckt sich.', fx: { spo2: -3 }, err: 'Warme Getränke nur im Stadium I (bewusstseinsklar). Bei Bewusstseinsstörung Aspirationsgefahr.' },
        ohl: { t: 'Du setzt Herrn K. auf. Kurz darauf wird der Puls unregelmäßig.', fx: { hf: -4 }, warn: 'Aktive Bewegung und unnötige Lagewechsel vermeiden: Afterdrop, Reizschwelle für Kammerflimmern erniedrigt.' },
        atropin: { t: 'Atropin gegeben, keine Wirkung.', warn: 'Die Bradykardie ist Folge der Hypothermie. Therapie: Wärmeerhalt und schonende Wiedererwärmung.' },
        bodycheck: 'Keine Verletzungen erkennbar, keine Sturzzeichen. Hände und Füße eiskalt.',
        bz: 'Blutzucker {bz} mg/dl.'
      },
      events: [
        { t: 5, text: 'Die Tochter am Telefon: „Er geht nachts manchmal raus und findet nicht zurück.“' }
      ],
      score: [
        { l: 'Temperatur korrekt gemessen', any: ['temp'], pts: 2, why: 'Infrarot-Tympanothermometer sind für tiefe Temperaturen ungeeignet: Ösophagus oder rektal.' },
        { l: 'Nasse Kleidung aufgeschnitten', any: ['kleidung'], pts: 2, by: 8, why: 'Aufschneiden statt ausziehen (Bewegung vermeiden).' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 3, by: 8, why: 'Isolation, warme Umgebung, ggf. externe aktive Wiedererwärmung.' },
        { l: 'Monitor-EKG (Reanimationsbereitschaft)', any: ['monitor', 'pads'], pts: 2, by: 6, why: 'Vitalfunktionen sichern: Gefahr von Kammerflimmern.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: 'Bedarfsgerechte Sauerstoffgabe.' },
        { l: 'Zugang + gewärmte VEL', all: ['iv', 'vel'], pts: 1, why: '' },
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 1, why: 'Bewusstseinsstörung.' },
        { l: 'Keine aktive Bewegung, keine Getränke', none: ['ohl', 'trinken'], pts: 2, why: '' }
      ],
      dx: { opts: ['Akzidentielle Hypothermie Stadium II', 'Hypothermie Stadium I', 'Hypothermie Stadium IV', 'Hypoglykämie', 'Schlaganfall'], ok: 0, pts: 3 },
      target: 'ecls', targetPts: 3,
      teach: [
        'Schweizer Stadien: I bewusstseinsklar, frierend (35–32 °C); II beeinträchtigtes Bewusstsein ohne Frieren (32–28 °C); III bewusstlos (28–24 °C); IV keine Vitalzeichen (< 24 °C).',
        'Risiko für Kreislaufstillstand (Kerntemperatur < 30 °C, ventrikuläre Arrhythmie, RRsys < 90 mmHg) → möglichst direkt in ein Zentrum mit ECLS.',
        'Kleidung aufschneiden, nicht ausziehen. Aktive Bewegung und Afterdrop vermeiden.',
        'Reanimation: unter 30 °C keine Medikamente und maximal drei Defibrillationen; 30–35 °C doppeltes Intervall. „Niemand ist tot, ehe er nicht warm und tot ist.“'
      ],
      bpr: {
        t: 'Hypothermie', s: '135–136',
        def: 'Akzidentielle Hypothermie: Körperkerntemperatur fällt unbeabsichtigt unter 35 °C. Einteilung nach dem Schweizer Stadienmodell.',
        zeichen: ['Stadium I: bewusstseinsklar, frierend (35–32 °C)', 'Stadium II: beeinträchtigtes Bewusstsein ohne Frieren (32–28 °C)', 'Stadium III: bewusstlos (28–24 °C)', 'Stadium IV: keine Vitalzeichen (< 24 °C) → BPR Reanimation'],
        vorgehen: ['zügige Rettung aus der kalten Umgebung unter Beachtung möglicher Komplikationen', 'Stadium I: warme Umgebung, trockene Kleidung, ggf. warme Getränke', 'Stadium II / III: bedarfsgerechte Sauerstoffgabe, Immobilisation, Wärmeerhalt, ggf. Atemwegssicherung, ggf. i.v.-Zugang und gewärmte VEL, externe aktive Wiedererwärmung erwägen'],
        merke: ['Temperatur: Ösophagus- oder rektale Messung, Infrarot-Tympanothermometer ungeeignet.', 'Risikofaktoren: Immobilität bei Kälte / Wind, Immersion, Alter, Neugeborene, Drogen / Alkohol, Trauma.', 'Pat. mit Risiko für Kreislaufstillstand (< 30 °C, ventrikuläre Arrhythmie, RRsys < 90 mmHg) direkt in ein ECLS-Zentrum.', 'Intermittierende CPR bei < 28 °C möglich (5 min CPR / ≤ 5 min Pause), wenn kontinuierliche CPR nicht durchführbar.']
      }
    },

    // =====================================================================
    {
      id: 'brady', title: 'Schwindel und ein sehr langsamer Puls', cat: 'Kardiologie', level: 3,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 79 Jahre, kurz bewusstlos, jetzt schwindelig.',
      scene: 'Frau B. liegt auf dem Teppich im Flur, blass und kaltschweißig. Sie ist wach, sagt aber, ihr werde „immer wieder schwarz vor Augen“.',
      start: { hf: 32, rrs: 78, rrd: 44, spo2: 93, af: 18, bz: 112, temp: 36.4, gcs: 14, nrs: 0 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'avb3',
      drift: [
        { k: 'gcs', d: -0.15, lim: -3, until: ['pacing', 'adre_brady'] }
      ],
      res: {
        ersteindruck: 'Wach, blass und kaltschweißig, ihr wird immer wieder schwarz vor Augen.',
        atemweg: 'Atemweg frei.',
        auskult: 'Feinblasige Rasselgeräusche basal beidseits.',
        puls: 'Puls radial sehr langsam und schwach: {hf}/min, regelmäßig.',
        haut: 'Blass, kaltschweißig. Rekapillarisierung 4 s.',
        monitor: 'Monitor-EKG: P-Wellen und breite Kammerkomplexe ohne Beziehung zueinander. Kammerfrequenz um {hf}/min.',
        ekg12: '12-Kanal-EKG geschrieben. Befunde den Rhythmus selbst (siehe Ausdruck).',
        gcs: 'Leicht verlangsamt, zeitlich nicht sicher orientiert.',
        sampler: 'S: Schwindel, kurz bewusstlos. A: keine. M: Bisoprolol, Ramipril, Spironolacton, Kaliumbrause. P: Herzinsuffizienz, Niereninsuffizienz, Bluthochdruck. L: Frühstück. E: zweimal heute „weggesackt“. R: Niereninsuffizienz mit Spironolacton und Kalium.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 4 } },
        pads: 'Pacer-Elektroden anterior-posterior aufgeklebt, Gerät bereit.',
        atropin: { t: 'Atropin 0,5 mg i.v. Die Kammerfrequenz ändert sich nicht.', warn: 'Asystoliegefahr (AV-Block III° mit breitem QRS): Der BPR sieht hier kein Atropin vor, sondern direkt Epinephrin (5 µg bolusweise), bei anhaltender Bewusstseinsstörung die Schrittmachertherapie. Atropin wirkt bei breiten Ersatzrhythmen meist nicht.' },
        adre_brady: { t: 'Adrenalin 5 µg i.v. Die Frequenz steigt leicht.', fx: { hf: 8, rrs: 10, rrd: 4 } },
        pacing: { t: 'Transkutanes Pacing mit Frequenz 70/min, Stromstärke schrittweise erhöht bis zum elektrischen und mechanischen Capture. Leistenpuls 70/min tastbar. Frau B. verzieht das Gesicht vor Schmerz.', fx: { hf: 38, rrs: 34, rrd: 18, gcs: 1, nrs: 6 } },
        morphin: { t: 'Morphin 2 mg langsam i.v., die Schmerzen durch das Pacing lassen nach.', fx: { nrs: -3 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v., die Schmerzen durch das Pacing lassen nach.', fx: { nrs: -3 } },
        midazolam: { t: 'Midazolam nasal gegeben, Frau B. wird schläfrig.', fx: { gcs: -2 }, warn: 'Im BPR ist für das Pacing eine Schmerztherapie vorgesehen.' },
        schocklage: { t: 'Beine hochgelagert.', fx: { rrs: 4 }, warn: 'Achtung bei Lungenstauung (Rasselgeräusche).' },
        vel: { t: 'VEL läuft.', fx: { rrs: 2 } },
        nrs: 'Schmerz NRS {nrs} von 10.',
        bodycheck: 'Kleine Platzwunde am Hinterkopf vom Sturz, keine weiteren Verletzungen.'
      },
      events: [
        { t: 6, text: 'Frau B. wird für einige Sekunden bewusstlos, auf dem Monitor eine Pause von 4 Sekunden.', unless: ['pacing', 'adre_brady'] },
        { after: 'pacing', d: 1, text: 'Frau B.: „Das brennt so auf der Brust!“', unless: ['morphin', 'fentanyl'] }
      ],
      score: [
        { l: 'Monitor-EKG früh', any: ['monitor', 'pads'], pts: 2, by: 3, why: '' },
        { l: 'Puls getastet', any: ['puls'], pts: 1, why: 'Bei jeder Rhythmusstörung Monitor plus Palpation (Pulsdefizit).' },
        { l: 'EKG ausgedruckt / geschrieben', any: ['ekg12'], pts: 2, why: 'Vor, ggf. während und nach einer Intervention.' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Pacer-Elektroden aufgeklebt', any: ['pads'], pts: 3, by: 10, why: 'Asystoliegefahr: AV-Block III° mit breitem QRS, ventrikuläre Pausen > 3 s.' },
        { l: 'Schrittmachertherapie', any: ['pacing'], pts: 3, by: 16, why: 'Instabil mit Asystoliegefahr: Epinephrin, bei anhaltender Bewusstseinsstörung (Pausen, Bewusstlosigkeit) Schrittmachertherapie.' },
        { l: 'Analgesie beim Pacing', any: ['morphin', 'fentanyl'], pts: 2, why: 'Im Rahmen einer Schrittmachertherapie muss in der Regel eine Schmerztherapie erfolgen.' },
        { l: 'Medikamentenanamnese (EVA: Hyperkaliämie?)', any: ['sampler'], pts: 2, why: 'Passendes EKG, Vormedikation (Spironolacton, Kalium), Anamnese (Niereninsuffizienz).' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 4, why: '' }
      ],
      dx: { opts: ['Instabile Bradykardie bei AV-Block III° (V.a. Hyperkaliämie)', 'Sinusbradykardie unter Betablocker', 'Vasovagale Synkope', 'Hypoglykämie', 'Schlaganfall'], ok: 0, pts: 3 },
      target: 'pci', targetPts: 2,
      teach: [
        'Instabilitätszeichen: HF < 40 und / oder Schock, Bewusstseinsstörung, Synkope, Myokardischämie, schwere Herzinsuffizienz.',
        'Asystoliegefahr: kürzliche Asystolie, AV-Block II° Mobitz, AV-Block III° mit breitem QRS, ventrikuläre Pausen > 3 s → Pacer-Elektroden kleben, kein Atropin, direkt Adrenalin 5 µg bolusweise; bei anhaltender Bewusstseinsstörung Schrittmachertherapie.',
        'Ohne Asystoliegefahr: Atropin 0,5 mg (bis 3 mg), bei fehlender Wirkung Adrenalin 5 µg bolusweise, bei anhaltender Bewusstseinsstörung Pacing.',
        'Reversible Ursachen suchen, vor allem Hyperkaliämie („EVA“: EKG, Vormedikation, Anamnese).',
        'Pacing ist schmerzhaft: Analgesie einplanen.'
      ],
      bpr: {
        t: 'Instabile Bradykardie', s: '137–138',
        zeichen: ['Bradykardie HF < 60/min', 'Instabilitätszeichen: HF < 40/min und / oder Schock, Bewusstseinsstörung, Synkope, Myokardischämie, schwere Herzinsuffizienz', 'Asystoliegefahr: kürzliche Asystolie, AV-Block II° Typ 2 (Mobitz), AV-Block III° mit breitem QRS, ventrikuläre Pausen > 3 s'],
        vorgehen: ['Basismaßnahmen, bedarfsgerechte Sauerstoffgabe, 12-Kanal-EKG sobald möglich', 'instabil → i.v.-Zugang', 'Asystoliegefahr → Pacer-Elektroden kleben, direkt Epinephrin', 'sonst Atropin; HF steigt nicht → Epinephrin; anhaltende Bewusstseinsstörung → Schrittmachertherapie', 'Fortsetzung Basismaßnahmen, reversible Ursachen (insbes. Hyperkaliämie), regelmäßige ABCDE-Re-Evaluation, ggf. Schmerztherapie'],
        merke: ['Nicht jede Bradykardie ist instabil: hohe individuelle Frequenztoleranz.', 'Schwere Herzinsuffizienz = manifestes Lungenödem und / oder deutliche Halsvenenstauung.', 'Bei Instabilität auch an kardiale Ischämie als Ursache denken.']
      }
    },

    // =====================================================================
    {
      id: 'tachy', title: 'Herzrasen und plötzlich weg', cat: 'Kardiologie', level: 3,
      alarm: 'RTW 1/83-1: Supermarkt, männlich, 61 Jahre, Herzrasen, kurz zusammengebrochen.',
      scene: 'Herr R. liegt zwischen den Regalen auf dem Boden. Er reagiert kaum, ist grau und schweißig. Eine Kassiererin sagt, er habe „mein Herz rast“ gesagt und sei dann umgefallen.',
      start: { hf: 192, rrs: 72, rrd: 44, spo2: 90, af: 24, bz: 128, temp: 36.6, gcs: 7, nrs: 0 },
      evm: [1, 2, 4],   // GCS 7 = E1 V2 M4 (Fahrplan 28)
      rhythm: 'vt', rhythmAfter: [{ after: 'kardioversion', r: 'sinus' }],
      drift: [
        { k: 'rrs', d: -2, lim: -16, until: ['kardioversion'] },
        { k: 'gcs', d: -0.3, lim: -3, until: ['kardioversion'] }
      ],
      res: {
        ersteindruck: 'Reagiert kaum, grau und schweißig, Atmung vorhanden.',
        atemweg: 'Atemweg frei, schnarchende Atmung.',
        esmarch: 'Esmarch-Handgriff: Die Atmung wird ruhiger.',
        puls: 'Karotispuls tastbar, sehr schnell und schwach: {hf}/min. Radial kaum tastbar. Kein Kreislaufstillstand!',
        monitor: 'Monitor-EKG: regelmäßige Breitkomplextachykardie, Frequenz um {hf}/min.',
        pads: 'Defi-Elektroden kleben, der Rhythmus ist gut zu sehen.',
        ekg12: '12-Kanal-EKG geschrieben. Befunde den Rhythmus selbst (siehe Ausdruck).',
        haut: 'Grau, kaltschweißig. Rekapillarisierung 4 s.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 5 } },
        kardioversion: { t: 'Synchronisierte Kardioversion mit hoher Energie (Breitkomplex). Nach dem Schock: Sinusrhythmus 90/min. Herr R. öffnet die Augen.', fx: { hf: -100, rrs: 52, rrd: 28, gcs: 6, spo2: 5 } },
        valsalva: { t: 'Herr R. kann nicht mitarbeiten.', err: 'Vagusreiz nur bei stabiler, regelmäßiger Schmalkomplextachykardie. Hier: instabil, breite Kammerkomplexe, bewusstlos.' },
        sampler: 'Fremdanamnese (Ehefrau, Telefon): S: Herzrasen. A: keine. M: ASS, Bisoprolol, Atorvastatin. P: Herzinfarkt vor 4 Jahren, „Narbe am Herzen“. L: Mittag. E: beim Einkaufen. R: KHK.',
        bz: 'Blutzucker {bz} mg/dl.',
        schocklage: 'Beine hochgelagert.',
        adre_brady: { t: 'Adrenalin gegeben, die Frequenz steigt weiter.', fx: { hf: 10 }, err: 'Kein Adrenalin bei Tachykardie.' }
      },
      events: [
        { t: 3, text: 'Herr R. reagiert nicht mehr auf Ansprache.', unless: ['kardioversion'] },
        { after: 'kardioversion', d: 2, text: 'Herr R.: „Was ist passiert?“' }
      ],
      score: [
        { l: 'Puls getastet (Kreislaufstillstand ausgeschlossen)', any: ['puls'], pts: 3, by: 1, why: 'Puls vorhanden → BPR Tachykardie, kein Reanimationsalgorithmus.' },
        { l: 'Monitor / Defi-Elektroden', any: ['monitor', 'pads'], pts: 2, by: 2, why: '' },
        { l: 'Kardioversion', any: ['kardioversion'], pts: 4, by: 5, why: 'Instabil und bewusstlos → elektrische Kardioversion durch NotSan. Breitkomplex: höhere Energie.' },
        { l: 'EKG nach der Kardioversion', after: ['ekg12', 'kardioversion'], pts: 2, why: 'EKG vor, ggf. während und nach der Intervention, auch auf Ischämiezeichen prüfen.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: '' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Reversible Ursachen (BZ)', any: ['bz'], pts: 1, why: 'Hyperkaliämie, Hypovolämie, Hypoglykämie.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: 'Weitere spezifische (medikamentöse) Therapie durch NA.' }
      ],
      dx: { opts: ['Instabile Breitkomplextachykardie (Kammertachykardie)', 'Stabile Schmalkomplextachykardie (AVNRT)', 'Kammerflimmern', 'Sinustachykardie bei Volumenmangel', 'Vorhofflimmern, normofrequent'], ok: 0, pts: 3 },
      target: 'pci', targetPts: 2,
      teach: [
        'Instabilitätszeichen: Schock, Bewusstseinsstörung, Synkope, Myokardischämie, schwere Herzinsuffizienz.',
        'Instabil und bewusstlos → Kardioversion. Instabil, aber wach → spezifische Therapie durch den NA.',
        'Regelmäßige Breitkomplextachykardie (QRS > 120 ms) = Kammertachykardie bis zum Beweis des Gegenteils.',
        'Stabile Schmalkomplextachykardie: modifiziertes Valsalva-Manöver (15 s pressen, dann flach mit Beinen hoch).',
        'Immer Puls tasten: Monitorbild und Puls gehören zusammen.'
      ],
      bpr: {
        t: 'Instabile Tachykardie', s: '139–140',
        zeichen: ['Tachykardie mit erhaltenem Puls', 'Instabilitätszeichen: Schock, Bewusstseinsstörung, Synkope, Myokardischämie, schwere Herzinsuffizienz'],
        vorgehen: ['Basismaßnahmen, bedarfsgerechte Sauerstoffgabe, 12-Kanal-EKG sobald möglich', 'instabil → i.v.-Zugang', 'bewusstlos → Kardioversion (SAA Kardioversion)', 'nicht bewusstlos → weitere spezifische (medikamentöse) Therapie durch NA', 'reversible Ursachen prüfen (Hyperkaliämie, Hypovolämie, Hypoglykämie), regelmäßige Re-Evaluation, Transport'],
        merke: ['Breitkomplex-Tachykardie: höhere Energie als bei schmalen Komplexen.', 'Stabile regelmäßige Schmalkomplextachykardie: Vagusreiz, z.B. modifiziertes Valsalva-Manöver (Revert Trial).', 'Spezifische medikamentöse Therapie bleibt dem NA vorbehalten.']
      }
    },

    // =====================================================================
    {
      id: 'opioid', title: 'Leblos auf der Bahnhofstoilette', cat: 'Toxikologie', level: 2,
      alarm: 'RTW 1/83-1: Hauptbahnhof, Toilette, männlich, ca. 30 Jahre, nicht ansprechbar.',
      scene: 'Ein junger Mann sitzt zusammengesackt auf dem Boden der Toilettenkabine. Neben ihm liegen ein Löffel, ein Feuerzeug und eine Spritze. Er atmet kaum.',
      start: { etco2: 65, hf: 54, rrs: 94, rrd: 56, spo2: 76, af: 4, bz: 104, temp: 35.9, gcs: 5, nrs: 0 },
      evm: [1, 2, 2],   // GCS 5 = E1 V2 M2 (Fahrplan 28)
      rhythm: 'brady', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -1.5, lim: -16, until: ['beutel', 'naloxon'] },
        { k: 'hf', d: -0.8, lim: -10, until: ['beutel', 'naloxon'] }
      ],
      res: {
        lage: 'Eigenschutz: benutzte Spritze am Boden. Du sicherst sie mit Handschuhen in einen Abwurfbehälter.',
        ersteindruck: 'Keine Reaktion auf Ansprache, kaum sichtbare Atmung, Haut bläulich.',
        atemweg: 'Atemweg durch zurückgefallene Zunge teilweise verlegt, Schnarchen.',
        esmarch: { t: 'Kopf überstreckt, Esmarch-Handgriff: Atemweg frei.', fx: { spo2: 2 } },
        af: 'Atemfrequenz {af}/min, sehr flach.',
        beutel: { t: 'Beutel-Masken-Beatmung mit Sauerstoff. Der Thorax hebt sich gut.', fx: { spo2: 16, hf: 10 } },
        o2: { t: 'Sauerstoff über Maske, aber kaum Atemzüge.', fx: { spo2: 3 } },
        pupillen: 'Pupillen beidseits stecknadelkopfgroß (Miosis), kaum Lichtreaktion.',
        bodycheck: 'Frische Einstichstellen in der Ellenbeuge, alte Narben an beiden Unterarmen. Keine Verletzungen am Kopf.',
        naloxon: { t: 'Naloxon 0,1 mg langsam i.v. Die Atmung wird tiefer.', fx: { af: 4, spo2: 4, gcs: 2, hf: 4, etco2: -12 }, now: { af: 0.5, gcs: 0.5, etco2: 0.5 } },
        io: 'Intraossärer Zugang liegt (Venen schwer zu finden).',
        iv: 'Venöser Zugang am Handrücken nach zwei Versuchen.',
        asservieren: 'Spritze, Löffel und ein leeres Tütchen gesichert. Ein Fentanylpflaster-Rest liegt im Mülleimer.',
        sampler: 'Ein Bekannter: S: hat „was genommen“. A: ? M: Substitution mit Methadon, „hat heute aber noch was drauf genommen“. P: Hepatitis C. L: ? E: vor 15 min. R: –',
        temp: 'Temperatur {temp} °C.',
        seitenlage: { t: 'Stabile Seitenlage.', warn: 'Bei unzureichender Atmung zuerst Atemweg und Beatmung, dann Naloxon.' },
        ekg12: '12-Kanal-EKG: Sinusbradykardie, sonst unauffällig.'
      },
      events: [
        { t: 3, text: 'Die Lippen werden grau.', unless: ['beutel', 'naloxon'] },
        { after: 'naloxon', d: 6, text: 'Der Mann öffnet die Augen, ist unruhig und will gehen: „Lasst mich, mir geht’s gut!“' }
      ],
      score: [
        { l: 'Eigenschutz (Spritze)', any: ['lage'], pts: 1, by: 1, why: '' },
        { l: 'Atemweg freigemacht', any: ['esmarch', 'guedel', 'wendl', 'atemweg'], pts: 2, by: 2, why: '' },
        { l: 'Beatmung mit Beutel und Sauerstoff', any: ['beutel'], pts: 3, by: 4, why: 'Primäre Maßnahmen: Kommandoatmung, Sauerstoff, assistierte Beutel-Masken-Beatmung.' },
        { l: 'Pupillen geprüft (Miosis)', any: ['pupillen'], pts: 2, why: 'Opioides Toxidrom: Miosis, Bradypnoe bis Apnoe, Hypotonie, Bradykardie.' },
        { l: 'Blutzucker (DD)', any: ['bz'], pts: 1, why: '' },
        { l: 'Zugang', any: ['iv', 'io'], pts: 1, why: '' },
        { l: 'Naloxon titriert', any: ['naloxon'], pts: 3, why: '0,1 mg alle 2 min, bis Spontanatmung und Schutzreflexe ausreichend sind.' },
        { l: 'Beatmung vor Naloxon', after: ['naloxon', 'beutel'], pts: 1, why: 'Erst oxygenieren, dann antagonisieren.' },
        { l: 'Hinweise gesichert', any: ['asservieren', 'bodycheck'], pts: 1, why: 'Einstichstellen, Opiatpflaster, Material.' }
      ],
      dx: { opts: ['Opioid-Intoxikation (opioides Toxidrom)', 'Hypoglykämie', 'Alkoholintoxikation', 'Schädel-Hirn-Trauma', 'Postiktaler Zustand'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Opioides Toxidrom: Miosis, Bradypnoe bis Apnoe, Hypotonie und Bradykardie, Einstichstellen / Pflaster.',
        'Kritisches A- oder B-Problem zuerst lösen (Atemweg, Beutel-Masken-Beatmung mit O₂), dann Naloxon 0,1 mg fraktioniert alle 2 min.',
        'Ziel ist ausreichende Spontanatmung, nicht ein vollständig wacher Patient (Entzug, Aggression).',
        'Naloxon wirkt kürzer als viele Opioide (z.B. Methadon): Überwachung und Transport.',
        'Telefonat mit dem Giftnotruf darf die Erstversorgung nicht verzögern.'
      ],
      bpr: {
        t: 'Intoxikation', s: '141–142',
        def: 'Intoxikationen machen 5–10 % aller Notfalleinsätze aus und zählen bei unter 35-Jährigen zu den häufigsten Todesursachen.',
        zeichen: ['V.a. opioides Toxidrom: Miosis (Stecknadelkopfpupillen), Bradypnoe bis Apnoe, Hypotonie und Bradykardie, Einstichstellen / Opiatpflaster, Hinweise auf Opiatkonsum'],
        vorgehen: ['Eigenschutz: Rückzug? Feuerwehr? Schutzkleidung? Giftexposition beenden', 'Basismaßnahmen, venöser Zugang', 'kritisches A- / B-Problem lösbar? Opioides Toxidrom → Naloxon', 'Rauchgas / CO → hochdosierte Sauerstoffgabe (FiO₂ 1,0), ggf. CPAP', 'Hinweise sichern, Material asservieren, symptomorientierte Therapie, Giftnotrufzentrale, Re-Evaluation'],
        merke: ['Wer? Was? Wieviel (maximale Menge annehmen)? Wovon? Wann? Wie?', 'Symptomatische vor spezifischen Maßnahmen, lebensrettende Sofortmaßnahmen haben Priorität.', 'Übergabe: Unfall oder Suizid? Blister / Behältnisse mitgeben. Wurde ein Giftnotruf kontaktiert, mit welcher Empfehlung?']
      }
    },

    // =====================================================================
    {
      id: 'lungenoedem', title: 'Nachts keine Luft, es brodelt', cat: 'Kardiologie', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 78 Jahre, schwerste Atemnot.',
      scene: 'Herr L. sitzt auf der Bettkante, die Beine aus dem Bett, und ringt nach Luft. Man hört das Brodeln schon an der Tür. Auf dem Taschentuch ist rosa Schaum.',
      start: { etco2: 32, hf: 118, rrs: 194, rrd: 104, spo2: 82, af: 32, bz: 156, temp: 36.7, gcs: 15, nrs: 0 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -0.8, lim: -10, until: ['cpap', 'nitro'] },
        { k: 'af', d: 0.3, lim: 4, until: ['cpap', 'nitro'] }
      ],
      res: {
        herzbett: { t: 'Herzbettlagerung: Die Atemnot wird etwas leichter.', fx: { af: -3, spo2: 2 } },
        atemanleitung: { t: 'Du beruhigst und leitest zu ruhigerem Atmen an.', fx: { af: -1 } },
        rueckatmung: { t: 'Rückatmung begonnen.', fx: { spo2: -6 }, err: 'Keine Rückatmung beim Lungenödem: Hypoxie wird verstärkt.' },
        rsi_vorb: 'Narkose und Intubation vorbereitet, falls CPAP nicht ausreicht.',
        ersteindruck: 'Ringt nach Luft, unruhig und ängstlich, Rasseln auf Distanz hörbar.',
        atemweg: 'Atemweg frei, rosa schaumiges Sekret im Mund.',
        auskult: 'Feuchte, grobblasige Rasselgeräusche über beiden Lungen bis zur Mitte, leises exspiratorisches Giemen.',
        haut: 'Blass, kaltschweißig, Lippen zyanotisch. Halsvenen gestaut, Unterschenkelödeme.',
        puls: 'Puls schnell, flach: {hf}/min.',
        sampler: 'S: Atemnot seit einer Stunde, im Liegen schlimmer. A: keine. M: Torasemid, Ramipril, Bisoprolol. Kein Sildenafil o.ä. P: Herzinsuffizienz, Bluthochdruck, KHK. L: Abendessen (salzig). E: wachte mit Atemnot auf. R: hat Tabletten vergessen.',
        opqrst: 'Kein Brustschmerz, nur Atemnot.',
        ekg12: '12-Kanal-EKG: Sinustachykardie, Linksherzhypertrophie, keine ST-Hebungen.',
        o2: { t: 'Sauerstoff hochdosiert über Maske.', fx: { spo2: 4 } },
        ohl: 'Herr L. sitzt aufrecht, die Beine hängen herab.',
        nitro: { t: 'Glyceroltrinitrat 0,4 mg sublingual. Die Atmung wird etwas ruhiger.', fx: { rrs: -22, rrd: -10, spo2: 3, af: -3 } },
        furosemid: { t: 'Furosemid 20 mg langsam i.v.', fx: { spo2: 2, rrs: -6 } },
        cpap: { t: 'CPAP-Maske (FiO₂ 1,0, PEEP 5, schrittweise auf 8 mbar). Nach anfänglicher Angst toleriert Herr L. die Maske.', fx: { spo2: 10, af: -8, hf: -12, rrs: -10 } },
        schocklage: { t: 'Du legst Herrn L. flach. Er bekommt schlagartig keine Luft mehr.', fx: { spo2: -8, af: 4 }, err: 'Beim Lungenödem niemals flach lagern: Oberkörper hoch, Beine tief.' },
        vel: { t: 'Infusion läuft.', fx: { spo2: -3 }, err: 'Volumengabe verschlechtert das Lungenödem.' },
        beruhigen: { t: 'Du beruhigst Herrn L.', fx: { af: -2 } },
        salbu: { t: 'Salbutamol vernebelt. Herr L. wird noch tachykarder.', fx: { hf: 10 }, warn: 'Das Giemen ist hier Folge der Stauung (Asthma cardiale). Therapie: Vorlastsenkung und CPAP.' }
      },
      events: [
        { t: 6, text: 'Herr L.: „Ich ersticke!“' },
        { after: 'cpap', d: 3, text: 'Herr L. kann wieder in kurzen Sätzen sprechen.' }
      ],
      score: [
        { l: 'Auskultation', any: ['auskult'], pts: 2, by: 4, why: 'Rasselgeräusche, evtl. zusätzlich Giemen.' },
        { l: 'Oberkörper hoch, Beine tief', any: ['ohl'], pts: 1, why: '' },
        { l: 'Sauerstoff', any: ['o2', 'cpap'], pts: 1, by: 4, why: '' },
        { l: 'Medikamentenanamnese vor Nitro', any: ['sampler'], pts: 1, why: 'PDE-5-Hemmer? Hier nicht vorhanden.' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Glyceroltrinitrat s.l.', any: ['nitro'], pts: 3, by: 10, why: 'Vorlastsenkung.' },
        { l: 'Furosemid i.v.', any: ['furosemid'], pts: 2, why: 'Reduktion des intravasalen Volumens.' },
        { l: 'CPAP', any: ['cpap'], pts: 3, by: 12, why: 'PEEP vermindert Atemarbeit und senkt den Druck im Lungenkreislauf.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 1, why: 'Ursache ACS? Arrhythmie?' },
        { l: 'Keine Flachlagerung / kein Volumen', none: ['schocklage', 'vel'], pts: 1, why: '' }
      ],
      dx: { opts: ['Kardiales Lungenödem (dekompensierte Herzinsuffizienz)', 'Exazerbierte COPD', 'Pneumonie', 'Lungenarterienembolie', 'Asthmaanfall'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Ursache ist ein Pumpversagen des linken Herzens: chronische / akute Herzinsuffizienz (z.B. ACS), Arrhythmien, hypertensive Entgleisung.',
        'Therapie: Sauerstoff, Glyceroltrinitrat s.l., Furosemid i.v., und vor allem frühes CPAP.',
        'CPAP-Start: FiO₂ 1,0, PEEP 5 mbar, PS 0. Steigerung PEEP auf 5–10 mbar, dann ggf. PS.',
        'Giemen beim Lungenödem ist möglich (Asthma cardiale): kein Grund für Beta-2-Mimetika.'
      ],
      bpr: {
        t: 'Kardiales Lungenödem', s: '143–144',
        def: 'Flüssigkeitsansammlung in den Alveolen durch Pumpversagen des linken Herzens.',
        zeichen: ['Leitsymptom Atemnot, anfangs Hustenreiz, Rasselgeräusche (auch auf Distanz), evtl. schaumiger Auswurf', 'Unruhe, Angst', 'Tachykardie mit flachem Puls, evtl. Zyanose', 'Anamnese: Herzinsuffizienz, Hypertonie, KHK'],
        vorgehen: ['Sauerstoffgabe, 12-Kanal-EKG, i.v.-Zugang', 'Glyceroltrinitrat s.l., Furosemid i.v.', 'CPAP / NIV', 'Zustand verbessert? nein → notärztliche Weiterbehandlung; Verschlechterung → BPR Atemwegsmanagement', 'Transport'],
        merke: ['CPAP-Start: FiO₂ 1,0, PEEP 5 mbar, PS 0 mbar; Steigerung PEEP 5–10 mbar, dann PS 5, ggf. 8–12 mbar (Tidalvolumen 6–8 ml/kg, etCO₂ 35–45 mmHg).', 'High-Flow kann bei schnellerer Verfügbarkeit anstelle von CPAP / NIV erwogen werden.']
      }
    },

    // =====================================================================
    {
      id: 'krampf', title: 'Krampfanfall im Supermarkt', cat: 'Neurologie', level: 2,
      alarm: 'RTW 1/83-1: Supermarkt, männlich, 34 Jahre, krampft seit mehreren Minuten.',
      scene: 'Ein Mann liegt am Boden vor der Kasse und krampft am ganzen Körper. Aus dem Mund läuft blutiger Speichel. Ein Mitarbeiter sagt, es gehe schon „bestimmt sieben Minuten“ so.',
      start: { etco2: 50, hf: 134, rrs: 168, rrd: 96, spo2: 85, af: 8, bz: 118, temp: 37.4, gcs: 3, nrs: 0 },
      evm: [1, 1, 1],   // GCS 3 = E1 V1 M1 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -0.8, lim: -10, until: ['midazolam'] },
        { k: 'hf', d: 0.8, lim: 10, until: ['midazolam'] }
      ],
      res: {
        ersteindruck: 'Krampft am ganzen Körper, keine Reaktion auf Ansprache, blutiger Speichel am Mund.',
        lage: 'Gefahrenquellen (Regal, Einkaufswagen) entfernt, Kopf mit einer Jacke abgepolstert.',
        atemweg: 'Kiefer verkrampft, blutiger Speichel (Zungenbiss), schnarchende Atmung.',
        af: 'Unregelmäßige, flache Atmung, ca. {af}/min.',
        guedel: { t: 'Du versuchst, etwas zwischen die Zähne zu schieben.', err: 'Kein Beißkeil und kein Guedel-Tubus im Krampfanfall: Verletzungsgefahr für Patient und Helfer.' },
        midazolam: { t: 'Midazolam 10 mg nasal (5 mg je Nasenloch) über Zerstäuber. Nach etwa 2 Minuten hören die Krämpfe auf.', fx: { hf: -24, spo2: 4, rrs: -24, af: 6, gcs: 4 } },
        iv: 'Bei krampfendem Arm gelingt der Zugang erst im zweiten Versuch.',
        o2: { t: 'Sauerstoff über Maske vorgehalten.', fx: { spo2: 4 } },
        pupillen: 'Pupillen mittelweit, isokor, träge Lichtreaktion.',
        gcs: 'Krampft generalisiert.',
        bz: 'Blutzucker {bz} mg/dl.',
        temp: 'Temperatur {temp} °C.',
        sampler: 'Begleiterin: S: Krampfanfall seit ca. 7 min. A: keine. M: Levetiracetam, „hat er die letzten Tage vergessen“. P: Epilepsie seit Jugend. L: Frühstück. E: wenig geschlafen, gestern viel Alkohol. R: Notfallausweis in der Geldbörse.',
        seitenlage: 'Nach dem Anfall in stabile Seitenlage gebracht. Speichel läuft ab.',
        bodycheck: 'Zungenbiss seitlich, eingenässt. Prellung an der Stirn, keine weiteren Verletzungen.',
        ohl: 'Oberkörper um 30° hochgelagert.',
        beutel: { t: 'Assistierte Beatmung schwierig, solange er krampft.', fx: { spo2: 2 } }
      },
      events: [
        { t: 3, text: 'Er krampft weiter, die Lippen werden bläulich.', unless: ['midazolam'] },
        { t: 8, text: 'Immer noch Krämpfe. Ohne Benzodiazepin hört dieser Status nicht von selbst auf.', unless: ['midazolam'] },
        { after: 'midazolam', d: 2, text: 'Die Krämpfe haben aufgehört. Der Patient schnarcht, reagiert auf Schmerz (postiktal).' }
      ],
      score: [
        { l: 'Benzodiazepin früh (Midazolam nasal)', any: ['midazolam'], pts: 4, by: 4, why: 'Status epilepticus: frühestmöglich durchbrechen. Nasal / buccal / i.m., wenn kein Zugang liegt. Unterdosierungen vermeiden.' },
        { l: 'Schutz vor Sekundärverletzungen', any: ['lage'], pts: 1, why: 'Kein Beißkeil.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: '' },
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 2, by: 10, why: 'An Temperatur- und Blutzuckerkontrolle denken.' },
        { l: 'Temperatur gemessen', any: ['temp'], pts: 1, why: '' },
        { l: 'Anfallsanamnese', any: ['sampler'], pts: 2, why: 'Dauer, Auslöser (Schlafentzug, Alkohol), Medikamente, bekanntes Krampfleiden.' },
        { l: 'Lagerung nach dem Anfall', after: ['seitenlage', 'midazolam'], pts: 1, alt: [], why: 'Postiktal: Oberkörper ≥ 30° hoch, evtl. stabile Seitenlage.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 1, by: 4, why: '' },
        { l: 'Kein Beißkeil', none: ['guedel'], pts: 1, why: '' }
      ],
      dx: { opts: ['Status epilepticus (generalisiert tonisch-klonisch)', 'Konvulsive Synkope', 'Psychogener (dissoziativer) Anfall', 'Hypoglykämie', 'Schlaganfall'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Status epilepticus: Anfall > 5 min oder mehrere Anfälle ohne Wiedererlangen des Bewusstseins.',
        'Midazolam Erwachsene: 10 mg i.m. oder nasal (5 mg je Nasenloch) oder buccal, alternativ 0,1 mg/kg i.v. Maximal einmal wiederholen (Höchstdosis 20 mg).',
        'Nasal: höchstmögliche Konzentration verwenden, Zerstäuber verbessert die Aufnahme.',
        'Postiktal: keine antikonvulsive Therapie, ggf. Zugang und VEL, Transport unter Monitorkontrolle.',
        'Kein Beißkeil. BZ und Temperatur messen.'
      ],
      bpr: {
        t: 'Krampfanfall Erwachsene', s: '145–146',
        def: 'Status epilepticus: Krampfanfall > 5 min oder mehrere Anfälle mit kurzen Unterbrechungen ohne Wiedererlangen des Bewusstseins.',
        zeichen: ['tonische / klonische Krämpfe, Bewusstseinstrübung bis Bewusstlosigkeit', 'evtl. Initialschrei, Zungenbiss, Speichelfluss, Einnässen, Einkoten', 'unregelmäßige, flache Atmung, kurzzeitige Apnoe, Zyanose', 'postiktal: verwirrt, desorientiert, z.T. aggressiv, evtl. Todd’sche Parese'],
        vorgehen: ['Basismaßnahmen; Anfall beendet → postiktaler Zustand: ggf. i.v.-Zugang und VEL, keine antikonvulsive Therapie', 'Status epilepticus → Benzodiazepin (Midazolam) i.v., alternativ nasal, buccal, i.m.', 'nicht beendet → einmalige Repetition', 'weiter nicht beendet → weitere Versorgung mit NA'],
        merke: ['Anamnese: Prodromi, Aura, Beginn, Dauer, Auslöser (Anstrengung, Schlafentzug, Alkoholentzug, Infekt), Erstereignis, Notfallausweis, Medikamente / Drogen.', 'Differenzialdiagnosen: dissoziativer / psychogener Anfall, konvulsive Synkope.', 'Lagerung: Oberkörper ≥ 30°, evtl. stabile Seitenlage; Schutz vor Sekundärverletzungen, kein Beißkeil.']
      }
    },

    // =====================================================================
    {
      id: 'fieberkrampf', title: 'Das Kleinkind zuckt und ist heiß', cat: 'Pädiatrie', level: 3,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 2 Jahre, Krampfanfall, Eltern sehr aufgeregt.',
      scene: 'Ben (2 Jahre, ca. 12 kg) liegt auf dem Wickeltisch und zuckt rhythmisch an Armen und Beinen. Er ist heiß und blass um den Mund. Die Mutter weint, der Vater sagt: „Seit mindestens 6 Minuten!“',
      start: { hf: 172, rrs: 98, rrd: 60, spo2: 89, af: 38, bz: 102, temp: 39.6, gcs: 3, nrs: 0 },
      evm: [1, 1, 1],   // GCS 3 = E1 V1 M1 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal', normal: KID, ziel: { hf: [90, 150], rrs: [80, 120] },
      drift: [
        { k: 'spo2', d: -0.7, lim: -9, until: ['midazolam_kind'] }
      ],
      res: {
        ersteindruck: 'Zuckt rhythmisch an Armen und Beinen, keine Reaktion auf Ansprache, blass um den Mund.',
        atemweg: 'Speichel im Mund, Atemweg frei.',
        absaugen: 'Speichel aus dem Mund abgesaugt.',
        af: 'Atemfrequenz {af}/min, unregelmäßig.',
        midazolam_kind: { t: 'Midazolam 5 mg buccal (SAA: 1–4 Jahre 5 mg buccal) in die Wangentasche gegeben. Nach knapp 2 Minuten hört das Zucken auf.', fx: { hf: -30, spo2: 5, af: -8, gcs: 5 } },
        midazolam: { t: 'Midazolam 10 mg nasal gegeben. Das Zucken hört auf, aber Ben atmet kaum noch.', fx: { hf: -30, spo2: -10, af: -24, gcs: 2 }, err: 'Erwachsenendosis! SAA Midazolam nasal: 10–20 kg = 5 mg, buccal 1–4 Jahre = 5 mg.' },
        o2: { t: 'Sauerstoff über Kindermaske vorgehalten (Vater hält sie).', fx: { spo2: 5 } },
        temp: 'Temperatur rektal {temp} °C.',
        fieber_rek: 'Paracetamol 125 mg rektal (7–12 kgKG).',
        temp_senk: 'Ben ausgezogen bis auf die Windel, Raum gelüftet.',
        bz: 'Blutzucker {bz} mg/dl.',
        gcs: 'Krampft rhythmisch an Armen und Beinen.',
        beruhigen: 'Du erklärst den Eltern ruhig, was passiert, und gibst dem Vater eine Aufgabe (Maske halten).',
        sampler: 'Eltern: S: seit heute Mittag Fieber, jetzt Krampfanfall. A: keine. M: kein Fiebermittel gegeben. P: gesund, alle Impfungen. L: Mittag wenig gegessen. E: Erkältung seit 2 Tagen. R: Vater hatte als Kind Fieberkrämpfe.',
        bodycheck: 'Keine Verletzungen, keine Petechien, Fontanelle geschlossen. Rötung im Rachen.',
        seitenlage: 'Ben liegt in Seitenlage.',
        iv: { t: 'Du versuchst einen Zugang am krampfenden Kind, es dauert lange.', warn: 'Beim Kind ist der Weg laut BPR nasal, buccal, i.m. oder rektal, ohne Zeitverlust durch Zugangssuche.' },
        guedel: { t: 'Du versuchst, einen Guedel einzulegen.', err: 'Keinen Beißkeil / Guedel im Krampfanfall.' }
      },
      events: [
        { t: 4, text: 'Mutter: „Tun Sie doch was!“', unless: ['midazolam_kind', 'midazolam'] },
        { after: 'midazolam_kind', d: 3, text: 'Ben schläft tief, atmet ruhig und regelmäßig.' }
      ],
      score: [
        { l: 'Midazolam altersgerecht', any: ['midazolam_kind'], pts: 4, by: 5, why: 'Kinder: nasal, buccal, i.m. oder rektal. BPR: > 10 kg max. eine Repetition, < 10 kg keine; SAA Midazolam je Weg: buccal 1–4 J. keine Repetition, nasal erst > 10 kg.' },
        { l: 'Temperatur gemessen', any: ['temp'], pts: 2, why: 'Fieberkrampf bei Temperatur > 38,5 °C (rektal).' },
        { l: 'Antipyretikum rektal', any: ['fieber_rek'], pts: 2, why: 'Paracetamol oder Ibuprofen gewichtsadaptiert, falls nicht schon von den Eltern gegeben.' },
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 2, why: '' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: '' },
        { l: 'Eltern einbezogen / beruhigt', any: ['beruhigen'], pts: 1, why: '' },
        { l: 'Keine Erwachsenendosis', none: ['midazolam'], pts: 2, why: '' }
      ],
      dx: { opts: ['Fieberkrampf mit Status epilepticus', 'Erstmanifestation Epilepsie ohne Fieber', 'Meningitis', 'Hypoglykämie', 'Intoxikation'], ok: 0, pts: 3 },
      target: 'kinder', targetPts: 2,
      teach: [
        'Midazolam Kinder: buccal 3–11 Monate 2,5 mg, 1–4 Jahre 5 mg, 5–9 Jahre 7,5 mg, ab 10 Jahre 10 mg. Nasal: bis 10 kg 2,5 mg, 10–20 kg 5 mg, > 20 kg 10 mg.',
        'Repetition: BPR > 10 kg max. einmal, < 10 kg keine – dazu SAA Midazolam je Weg: buccal 3 Monate–4 Jahre keine Repetition (ab 5 J. einmal), nasal (MAD) erst > 10 kg. Ben (2 J., 12 kg): nach buccal keine, nach nasal eine Repetition möglich.',
        'Fiebersenkung ab 38,5 °C rektal: Paracetamol oder Ibuprofen gewichtsadaptiert rektal.',
        'Kinder unter 3 Monaten: Dosierungen besonders sorgfältig (Dosiertabellen).',
        'Bei Fieber + Krampf auch an Meningitis denken (Petechien? Nackensteife?).'
      ],
      bpr: {
        t: 'Krampfanfall Kind', s: '147–148',
        def: 'Status epilepticus: Krampfanfall > 5 min oder mehrere Anfälle ohne Wiedererlangen des Bewusstseins.',
        vorgehen: ['Basismaßnahmen; Anfall beendet → postiktal: ggf. i.v.-Zugang und VEL', 'Status epilepticus → Benzodiazepin nasal, buccal, i.m. oder rektal', '> 10 kgKG: maximal 1 Repetition; < 10 kgKG: keine Repetition', 'nicht beendet → weitere Versorgung mit NA', 'Fieberkrampf mit Temperatur > 38,5 °C → ggf. Antipyretikum rektal (Paracetamol / Ibuprofen)'],
        merke: ['Bei Kindern über 3 Monaten kann die buccale Gabe von Midazolam erwogen werden.', 'Nasal die höchstmögliche Konzentration verwenden (kleines Volumen).', 'Kein Beißkeil; Lagerung Oberkörper ≥ 30° bzw. stabile Seitenlage.']
      }
    },

    // =====================================================================
    {
      id: 'lae', title: 'Stechender Schmerz nach der Knie-OP', cat: 'Kardiologie', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 46 Jahre, plötzliche Atemnot und Brustschmerz.',
      scene: 'Frau P. sitzt auf dem Sofa, das linke Bein mit einer Schiene hochgelegt. Sie atmet schnell und hält sich die rechte Brustseite. Unterarmgehstützen lehnen am Tisch.',
      start: { hf: 118, rrs: 108, rrd: 68, spo2: 89, af: 28, bz: 112, temp: 37.2, gcs: 15, nrs: 6 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -0.3, lim: -4, until: ['o2'] }
      ],
      res: {
        wells: 'Wells (LAE): TVT-Zeichen 3, alternative Diagnose unwahrscheinlicher 3, HF > 100 1,5, OP / Immobilisation 1,5 = 9 Punkte (mit Hämoptyse 10) → LAE wahrscheinlich (≥ 5).',
        wellstvt: 'Wells (TVT): Unterschenkel links geschwollen (> 3 cm Differenz), Druckschmerz entlang der tiefen Venen, Kniearthroskopie vor 12 Tagen → TVT wahrscheinlich.',
        immobil: 'Frau P. darf nicht aufstehen, ihr tragt sie (Gefahr weiterer Embolien).',
        rueckatmung: { t: 'Rückatmung begonnen.', fx: { spo2: -6 }, err: 'Keine Rückatmung: Bei Lungenembolie verstärkt sie die Hypoxie. Hyperventilationssyndrom ist eine Ausschlussdiagnose.' },
        voranmeldung: 'Klinik mit CT und Intensivstation vorangemeldet.',
        ersteindruck: 'Wach, ängstlich, Atemnot, atmet schnell, hält sich die rechte Brustseite.',
        atemweg: 'Atemweg frei.',
        auskult: 'Vesikuläres Atemgeräusch beidseits, keine Rasselgeräusche, kein Giemen.',
        haut: 'Blass, leicht zyanotisch an den Lippen.',
        opqrst: 'O: plötzlich vor 40 min beim Aufstehen. P: tiefes Einatmen verstärkt. Q: stechend. R: rechte Brustseite. S: NRS 6. T: konstant.',
        sampler: 'S: Atemnot, stechender Schmerz, einmal Blut gehustet. A: keine. M: Pille, Heparin-Spritzen „die letzten drei Tage vergessen“. P: Kniearthroskopie (Meniskus) vor 12 Tagen, ambulant. L: Mittag. E: seit der OP kaum bewegt. R: Raucherin, keine Thrombose bekannt, kein Krebs.',
        bodycheck: 'Linker Unterschenkel geschwollen, warm, druckschmerzhaft an der Wade, Umfang deutlich größer als rechts (Zeichen einer tiefen Venenthrombose).',
        ekg12: '12-Kanal-EKG: Sinustachykardie, SI-QIII-Typ, T-Negativierungen in V1–V3 (Rechtsherzbelastungszeichen, nicht beweisend).',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 6 } },
        o2nasal: { t: 'Sauerstoff über Nasenbrille.', fx: { spo2: 3 } },
        heparin: 'Heparin 5.000 I.E. i.v. gegeben (Wells-Score 9, sPESI 1 Punkt).',
        ass: { t: 'ASS gegeben.', warn: 'Kein Hinweis auf ACS. BPR Lungenembolie: Heparin bei Wells ≥ 5 und sPESI ≥ 1.' },
        nitro: { t: 'Glyceroltrinitrat gegeben, der Blutdruck fällt.', fx: { rrs: -22, hf: 8 }, err: 'Keine Indikation. Bei Lungenembolie ist das rechte Herz vorlastabhängig.' },
        ohl: 'Frau P. sitzt mit erhöhtem Oberkörper.',
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2 } },
        beruhigen: { t: 'Du beruhigst Frau P.', fx: { af: -2 } },
        puls: 'Puls schnell, regelmäßig: {hf}/min.'
      },
      events: [
        { t: 6, text: 'Frau P. hustet und hat etwas Blut im Taschentuch.' }
      ],
      score: [
        { l: 'Wells und sPESI erhoben', all: ['wells', 'spesi'], pts: 2, why: 'Kombinationspflicht für Heparin: Wells ≥ 5 UND sPESI ≥ 1.' },
        { l: 'Erweiterte Anamnese', any: ['sampler'], pts: 2, why: 'Immobilität, OP, Thrombose / LAE in der Anamnese, Gerinnungsstörung, Tumor, Rauchen, Hormontherapie, Schwangerschaft.' },
        { l: 'Zeichen einer TVT gesucht', any: ['bodycheck'], pts: 2, why: 'Wells-Score: Zeichen einer TVT = 3 Punkte.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, why: 'Rechtsherzbelastung (SI-QIII, T neg. V1–V3) möglich, aber nicht beweisend.' },
        { l: 'Sauerstoff', any: ['o2', 'o2nasal'], pts: 2, by: 6, why: '' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Heparin nach Wells & sPESI', any: ['heparin'], pts: 3, why: 'Wells ≥ 5 (hier 9) und sPESI ≥ 1 (HF ≥ 110) → Heparin.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 8, why: '' },
        { l: 'Kein Nitro', none: ['nitro'], pts: 1, why: '' }
      ],
      dx: { opts: ['Lungenarterienembolie', 'Akutes Koronarsyndrom', 'Pneumothorax', 'Pneumonie mit Pleuritis', 'Panikattacke'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Wells-Score: TVT-Zeichen 3, alternative Diagnose unwahrscheinlicher 3, HF > 100 1,5, OP / Immobilisation 1,5, frühere TVT / LAE 1,5, Hämoptyse 1, Tumor 1. Ab 5 Punkten LAE wahrscheinlich.',
        'sPESI: Alter > 80, Krebs, HF ≥ 110, RRsys < 100, SpO₂ < 90 %, chronische Herz- / Lungenerkrankung je 1 Punkt. Ab 1 Punkt 30-Tage-Mortalität ca. 10,5 % statt 1 %.',
        'Wells ≥ 5 und sPESI ≥ 1 → Heparin i.v. durch NotSan begründet.',
        'EKG-Zeichen der Rechtsherzbelastung sind nicht beweisend.', 'Vor Heparin die SAA-Kontraindikationen prüfen: „großer operativer Eingriff in den letzten 4 Wochen“ – eine ambulante Kniearthroskopie gilt nicht als großer Eingriff (die Patientin bekam ohnehin Thromboseprophylaxe). Nach größeren OPs (z.B. Knie-TEP) Heparin nur nach Rücksprache mit dem Notarzt.'
      ],
      bpr: {
        t: 'Lungenarterienembolie', s: '149–150',
        def: 'Die Diagnose ist präklinisch selten eindeutig. Wichtig sind Symptome, Anamnese und Risikofaktoren.',
        zeichen: ['akut einsetzende, oft stechende, evtl. atemabhängige Schmerzen', 'Dyspnoe, beschleunigte Atmung', 'evtl. Hustenreiz, Hämoptysen, Synkopen, Schockzeichen'],
        vorgehen: ['Basismaßnahmen, erweiterte spezifische Anamnese, bedarfsgerechte Sauerstoffgabe, venöser Zugang, 12-Kanal-EKG', 'Wells-Score ≥ 5 und sPESI ≥ 1 → Heparin', 'weitere (notärztliche) Versorgung nach Pat.-Zustand, erwäge NIV, Transport'],
        merke: ['Wells: TVT / LAE in Anamnese 1,5; OP / Immobilisation 1,5; Tumor 1; Hämoptyse 1; HF > 100 1,5; Zeichen TVT 3; alternative Diagnose unwahrscheinlicher 3.', 'sPESI: Alter > 80, Krebs, HF ≥ 110, RRsys < 100, SpO₂ < 90 %, chron. Herz- / Lungenerkrankung je 1 Punkt.']
      }
    },

    // =====================================================================
    {
      id: 'krupp', title: 'Bellender Husten in der Nacht', cat: 'Pädiatrie', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, weiblich, 3 Jahre, Atemnot, „pfeift beim Einatmen“.',
      scene: 'Mia (3 Jahre, ca. 14 kg) sitzt auf dem Schoß der Mutter. Sie hustet bellend wie ein Seehund und zieht beim Einatmen hörbar Luft. Sie weint, wenn du näher kommst.',
      start: { hf: 142, rrs: 100, rrd: 62, spo2: 93, af: 38, bz: 108, temp: 38.0, gcs: 15, nrs: 0 },
      rhythm: 'tachy', ekg12: 'normal', normal: KID, ziel: { hf: [90, 150], rrs: [80, 120] },
      drift: [
        { k: 'spo2', d: -0.3, lim: -4, until: ['adre_neb'] },
        { k: 'af', d: 0.3, lim: 6, until: ['adre_neb', 'beruhigen'] }
      ],
      res: {
        ersteindruck: 'Wach und kräftig, weint. Hörbares Ziehen beim Einatmen, Einziehungen, bellender Husten.',
        atemweg: 'Lauter inspiratorischer Stridor, Heiserkeit. Kein Speichelfluss, Schlucken möglich.',
        auskult: 'Fortgeleiteter Stridor, sonst seitengleiches Atemgeräusch.',
        haut: 'Haut gräulich-blass, keine Zyanose.',
        temp: 'Temperatur {temp} °C.',
        sampler: 'Mutter: S: seit 2 Tagen erkältet, nachts plötzlich bellender Husten und Atemnot. A: keine. M: keine. P: gesund. L: Abendbrot. E: kein Verschlucken, nicht mit Kleinteilen gespielt. R: hatte letzten Winter schon einmal „Pseudo-Krupp“.',
        beruhigen: { t: 'Mia bleibt auf dem Schoß der Mutter. Du sprichst ruhig, ohne Hektik. Mia weint weniger.', fx: { af: -4, hf: -8 } },
        frischluft: { t: 'Fenster geöffnet, kühle, feuchte Nachtluft strömt herein.', fx: { af: -2 } },
        adre_neb: { t: 'Adrenalin 4 mg wird vernebelt, die Mutter hält die Maske vor Mias Gesicht. Der Stridor wird leiser.', fx: { spo2: 4, af: -8, hf: 8 } },
        prednison_rek: 'Prednison 100 mg Zäpfchen rektal (SAA: Kleinkinder 100 mg rektal).',
        predni: { t: 'Prednisolon i.v. geplant.', warn: 'Beim Pseudokrupp laut SAA 100 mg rektal (kein Zugang nötig, keine Aufregung).' },
        iv: { t: 'Du versuchst einen Zugang. Mia schreit, der Stridor wird lauter.', fx: { spo2: -3, af: 6 }, err: '„Keinen Stress zulassen“: Aufregung verstärkt die Atemwegsobstruktion. Medikamente vernebelt und rektal.' },
        absaugen: { t: 'Du versuchst abzusaugen. Mia wehrt sich heftig.', fx: { spo2: -3, af: 6 }, err: 'Kein Stress: Rachenmanipulationen können die Obstruktion verschlimmern.' },
        o2: { t: 'Sauerstoff wird vorgehalten (Mutter hält die Maske).', fx: { spo2: 3 } },
        salbu: { t: 'Salbutamol vernebelt, keine Wirkung auf den Stridor.', warn: 'Obere Atemwegsobstruktion: Epinephrin vernebeln. Salbutamol wirkt auf die unteren Atemwege.' },
        schocklage: { t: 'Du legst Mia hin. Sie gerät in Panik.', fx: { spo2: -3, af: 6 }, err: 'Kind beim Elternteil sitzen lassen.' }
      },
      events: [
        { t: 5, text: 'Mutter: „Ist das wieder dieser Krupp? Letztes Mal war es nicht so schlimm.“' },
        { after: 'adre_neb', d: 3, text: 'Mia hustet noch, der Stridor ist in Ruhe kaum noch zu hören.' }
      ],
      score: [
        { l: 'Kind & Eltern beruhigt, Kind auf dem Schoß', any: ['beruhigen'], pts: 2, by: 3, why: '„Keinen Stress zulassen“, Nähe der Bezugsperson ermöglichen.' },
        { l: 'Kühle, feuchte Luft', any: ['frischluft'], pts: 1, why: '„Fenster auf“.' },
        { l: 'Temperatur gemessen (DD Epiglottitis)', any: ['temp'], pts: 1, why: 'Epiglottitis: Temperatur > 38,5 °C, Speichelfluss, Schluckstörung.' },
        { l: 'Adrenalin vernebelt', any: ['adre_neb'], pts: 3, by: 8, why: 'SAA Epinephrin: 4 mg vernebeln, Repetition nach 10 min möglich.' },
        { l: 'Prednison rektal', any: ['prednison_rek'], pts: 3, why: 'SAA: Kleinkinder 100 mg rektal.' },
        { l: 'Fremdkörper ausgeschlossen (Anamnese)', any: ['sampler'], pts: 1, why: 'BPR: Atemwegsverlegung durch Fremdkörper?' },
        { l: 'Kein Stress (kein Zugang, kein Absaugen)', none: ['iv', 'absaugen', 'schocklage'], pts: 2, why: '' }
      ],
      dx: { opts: ['Pseudokrupp (Laryngotracheobronchitis)', 'Epiglottitis', 'Fremdkörperaspiration', 'Asthmaanfall', 'Anaphylaxie'], ok: 0, pts: 3 },
      target: 'kinder', targetPts: 2,
      teach: [
        'Pseudokrupp (viral): bellender Husten, Heiserkeit, lauter inspiratorischer Stridor, Temperatur 36,5–38,5 °C.',
        'Epiglottitis (bakteriell): Dyspnoe, Speichelfluss, Schluckstörung, Temperatur > 38,5 °C, Zyanose.',
        'Therapie: Beruhigung, Kind beim Elternteil, kühle feuchte Luft, Epinephrin 4 mg vernebelt, Prednison 100 mg rektal.',
        'Sauerstoff bei Zyanose. Keine unnötigen Maßnahmen, die das Kind aufregen.'
      ],
      bpr: {
        t: 'Obstruktion der oberen Atemwege Säugling / Kleinkind', s: '151–152',
        zeichen: ['Laryngo-Tracheo-Bronchitis („Pseudo-Krupp“, viral): bellender Husten, Heiserkeit, lauter inspiratorischer Stridor, Temperatur 36,5–38,5 °C, Haut gräulich bis zyanotisch', 'Epiglottitis (bakteriell): Dyspnoe, Tachypnoe, Speichelfluss, Schluckstörung, Temperatur > 38,5 °C, Zyanose'],
        vorgehen: ['Basismaßnahmen, bedarfsgerechte Sauerstoffgabe', 'Fremdkörper? → BPR A-Problem bei Fremdkörperaspiration', 'Epinephrin-Vernebelung, Prednison supp.', 'keine Besserung → erneute Epinephrin-Vernebelung', 'nach Schweregrad: Abwägung zwischen erweiterten notärztlichen Maßnahmen und zeitnahem Transport'],
        merke: ['Kind und Eltern beruhigen („keinen Stress zulassen“), Kind auf dem Schoß der Bezugsperson.', 'Für kühle, feuchte Luft sorgen („Fenster auf“). Sauerstoff bei Zyanose.']
      }
    },

    // =====================================================================
    {
      id: 'sepsis', title: 'Fieber, Schüttelfrost, verwirrt', cat: 'Infektion', level: 2,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 76 Jahre, Fieber, seit heute verwirrt.',
      scene: 'Herr S. liegt zitternd im Bett, die Stirn glüht. Er erkennt seine Frau nicht richtig. Am Bett hängt ein Urinbeutel mit trübem Urin.',
      start: { etco2: 30, hf: 118, rrs: 88, rrd: 50, spo2: 91, af: 26, bz: 164, temp: 39.3, gcs: 14, nrs: 2 },
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (Fahrplan 28)
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'rrs', d: -0.8, lim: -12, until: ['vel'] },
        { k: 'rrd', d: -0.4, lim: -6, until: ['vel'] },
        { k: 'gcs', d: -0.1, lim: -2, until: ['vel'] }
      ],
      res: {
        blutentnahme: 'Blut für die Klinik abgenommen (Blutkulturen nimmt die Klinik / der Notarzt).',
        iv2: 'Zweiter Zugang liegt.',
        voranmeldung: 'Klinik mit Intensivstation vorangemeldet: V.a. Sepsis, qSOFA 2.',
        katecho_vorb: 'Noradrenalin-Perfusor für den Notarzt vorbereitet.',
        ersteindruck: 'Verwirrt, zittert, Haut heiß, atmet schnell.',
        atemweg: 'Atemweg frei.',
        auskult: 'Vesikuläres Atemgeräusch beidseits, keine Rasselgeräusche.',
        af: 'Atemfrequenz {af}/min.',
        haut: 'Haut heiß, marmoriert an den Knien. Rekapillarisierung 3 s. Keine Petechien.',
        gcs: 'Erkennt seine Frau nicht richtig.',
        temp: 'Temperatur {temp} °C.',
        sampler: 'Ehefrau: S: Schüttelfrost seit gestern, heute verwirrt. A: keine. M: Tamsulosin, Metformin, Ramipril. P: Prostatavergrößerung mit Dauerkatheter seit 3 Monaten, Diabetes Typ 2. L: Frühstück kaum. E: Urin seit 2 Tagen trüb und übelriechend. R: Katheter.',
        bodycheck: 'Urin im Beutel trüb, flockig, übelriechend. Kein Hautinfekt, keine Nackensteife.',
        o2: { t: 'Sauerstoff über Maske.', fx: { spo2: 5 } },
        o2nasal: { t: 'Sauerstoff 3 l/min über Nasenbrille.', fx: { spo2: 4 } },
        vel: { t: 'VEL 500 ml läuft zügig.', fx: { rrs: 14, rrd: 8, hf: -10, gcs: 1 } },
        ekg12: '12-Kanal-EKG: Sinustachykardie, keine ST-Veränderungen.',
        befast: 'Keine Seitenzeichen.',
        paracetamol: 'Paracetamol 1 g als Kurzinfusion.',
        waerme: { t: 'Du deckst Herrn S. dick zu.', warn: 'Bei 39,3 °C nicht zusätzlich wärmen; gegen den Schüttelfrost reicht eine leichte Decke.' }
      },
      events: [
        { t: 8, text: 'Ehefrau: „Das hatte er schon einmal mit dem Katheter. Damals lag er auf der Intensivstation.“' }
      ],
      score: [
        { l: 'Sepsis-Screening (qSOFA / NEWS2)', any: ['qsofa', 'news2'], pts: 2, why: 'BPR Sepsis: qSOFA ≥ 2 und / oder NEWS2 ≥ 5 bei Infektverdacht.' },
        { l: 'Temperatur gemessen', any: ['temp'], pts: 2, why: 'Fieber > 38 °C (nicht zwingend).' },
        { l: 'qSOFA erhoben (AF, RR, GCS)', all: ['af', 'rr', 'gcs'], pts: 2, by: 10, why: 'AF ≥ 22, RRsys ≤ 100, GCS < 15 → hier 3 Punkte.' },
        { l: 'Infektfokus gesucht', any: ['sampler', 'bodycheck'], pts: 2, why: 'Harnwegsinfekt bei Dauerkatheter.' },
        { l: 'Sauerstoff (Ziel 92–96 %)', any: ['o2', 'o2nasal'], pts: 1, why: '' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Volumen (VEL)', any: ['vel'], pts: 3, by: 15, why: 'Ziel MAP ≥ 65 mmHg.' },
        { l: 'Kreislaufkontrolle nach VEL', after: ['rr', 'vel'], pts: 1, why: 'Re-Evaluation / Überwachung.' },
        { l: 'Zügiger Transport (≤ 25 min)', maxTime: 25, pts: 2, why: 'Die lebensrettende Antibiotikagabe und Fokussanierung erfolgen in der Klinik.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 1, why: 'Bei unzureichender Volumenwirkung Vasopressoren durch NA.' }
      ],
      dx: { opts: ['Sepsis (Urosepsis)', 'Dehydratation', 'Harnwegsinfekt ohne Organdysfunktion', 'Schlaganfall', 'Hypoglykämie'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Sepsis: akut lebensbedrohliche Organdysfunktion durch eine inadäquate Wirtsantwort auf eine Infektion.',
        'qSOFA: RRsys ≤ 100 mmHg, AF ≥ 22/min, veränderter mentaler Status (GCS < 15). Ab 2 Punkten + Infektverdacht hohes Risiko.',
        'NEWS2: ≤ 4 leichtes, 5–6 moderates, ≥ 7 hohes Risiko. Ein Einzelwert mit 3 Punkten bedeutet mindestens moderates Risiko.',
        'Therapie: VEL (Ziel MAP ≥ 65 mmHg), O₂ (Ziel 92–96 %), Voranmeldung, rascher Transport.'
      ],
      bpr: {
        t: 'Sepsis', s: '157–158',
        def: 'Akut lebensbedrohliche Organdysfunktion, hervorgerufen durch eine inadäquate Wirtsantwort auf eine Infektion.',
        zeichen: ['Fieber > 38 °C (nicht zwingend), Husten, grippale Symptome', 'Hauterscheinungen (Petechien, Erysipel), gastroenteritische Beschwerden', 'Hinweise auf Harnwegsinfekt oder Meningitis', 'qSOFA ≥ 2 und / oder NEWS2 ≥ 5 Punkte'],
        vorgehen: ['Basismaßnahmen, bedarfsgerechte Sauerstoffgabe (Ziel-SpO₂ 92–96 %), venöser Zugang', 'Sepsis wahrscheinlichste Ursache? → VEL, Ziel-MAP ≥ 65 mmHg', 'Dehydratation als Ursache? → BPR Dehydratation', 'Voranmeldung, Re-Evaluation, Transport'],
        merke: ['NEWS2: Bewusstsein, AF, RRsys, SpO₂, O₂-Gabe, HF, Temperatur. ≤ 4 leicht, 5–6 moderat, ≥ 7 hohes Risiko.', 'Reicht Volumen nicht: Vasopressoren durch NA erwägen.', 'Keine Empfehlung zur Vorhaltung von Antibiotika auf Rettungsmitteln.']
      }
    },

    // =====================================================================
    {
      id: 'strom', title: 'Stromschlag auf der Baustelle', cat: 'Trauma', level: 2,
      alarm: 'RTW 1/83-1: Rohbau, männlich, 42 Jahre, Stromunfall, ansprechbar.',
      scene: 'Ein Elektriker sitzt auf dem Boden neben einer Kabeltrommel und hält sich die rechte Hand. Ein Kollege ruft: „Er hat an die 400-Volt-Leitung gefasst!“ Das Kabel liegt noch neben ihm.',
      start: { hf: 112, rrs: 146, rrd: 88, spo2: 97, af: 20, bz: 118, temp: 36.8, gcs: 15, nrs: 6 },
      rhythm: 'afib', ekg12: 'normal',
      drift: [],
      res: {
        lage: 'Das Kabel an der Kabeltrommel ist noch eingesteckt. Niederspannung (< 1.000 V): Sicherheitsabstand 1 Meter, Stromkreis unterbrechen.',
        gefahr: 'Der Kollege zieht auf deine Anweisung den Netzstecker und entfernt die Sicherung. Spannungsfreiheit bestätigt.',
        ersteindruck: 'Wach, spricht, atmet ruhig, hält sich die rechte Hand, klagt über Herzklopfen.',
        atemweg: 'Atemweg frei.',
        puls: 'Puls unregelmäßig, {hf}/min.',
        monitor: 'Monitor-EKG: absolute Arrhythmie (neu aufgetretenes Vorhofflimmern).',
        ekg12: '12-Kanal-EKG: Vorhofflimmern mit schneller Überleitung, keine ST-Hebungen.',
        bodycheck: 'Strommarke an der rechten Handinnenfläche (Eintritt) und am linken Fuß (Austritt), grau-weißlich, scharf begrenzt. Muskelschmerzen im rechten Unterarm.',
        neuro: 'Kribbeln in der rechten Hand, Motorik intakt.',
        opqrst: 'Schmerz in der rechten Hand und im Unterarm, NRS 6. Herzklopfen seit dem Unfall.',
        sampler: 'S: Schmerz, Herzklopfen. A: keine. M: keine. P: keine. L: Frühstück. E: Leitung beim Anschluss nicht freigeschaltet, Weg Hand–Fuß. R: Stromweg durch den Oberkörper.',
        steril: 'Strommarken steril und trocken abgedeckt.',
        vkof: 'Nur kleine Strommarken, < 1 % KOF. Achtung: Die tiefe Schädigung kann deutlich größer sein als die Haut zeigt.',
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v.', fx: { nrs: -2 } },
        paracetamol: { t: 'Paracetamol 1 g als Kurzinfusion.', fx: { nrs: -1 } },
        kuehlen: { t: 'Die Hand wird kurz gekühlt.', warn: 'Strommarken steril abdecken, keine großflächige Kühlung.' }
      },
      events: [
        { t: 1, text: 'Du hast den Patienten berührt, bevor der Stromkreis unterbrochen war. Ein Kribbeln läuft durch deinen Arm!', unless: ['gefahr'], err: 'Eigenschutz vor Patientenkontakt: Sicherheitsabstand (Niederspannung 1 m, Hochspannung 5 m), Spannungsquelle abschalten.' },
        { t: 7, text: 'Der Patient: „Muss ich wirklich mit? Mir geht’s doch eigentlich gut.“' }
      ],
      score: [
        { l: 'Eigenschutz: Stromkreis unterbrochen', any: ['gefahr'], pts: 4, by: 0, why: 'Unfallstelle unter Spannung? Niederspannung: Sicherung, Stecker, Gerät aus, 1 m Abstand. Hochspannung: 5 m, nur Fachpersonal.' },
        { l: 'Monitor-EKG', any: ['monitor'], pts: 2, by: 4, why: 'Schwere Herzrhythmusstörungen bei Stromfluss durch den Oberkörper.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, by: 10, why: '' },
        { l: 'Ein- und Austrittsstellen gesucht', any: ['bodycheck'], pts: 2, why: 'Strommarken, Verbrennungen, Weichteilverletzungen, Myalgien.' },
        { l: 'Strommarken steril abgedeckt', any: ['steril'], pts: 1, why: '' },
        { l: 'Venöser Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Schmerztherapie', any: ['morphin', 'fentanyl', 'paracetamol'], pts: 1, why: 'BPR Schmerzen.' }
      ],
      dx: { opts: ['Stromunfall (Niederspannung) mit Herzrhythmusstörung', 'Thermische Verletzung der Hand', 'Akutes Koronarsyndrom', 'Panikattacke', 'Krampfanfall'], ok: 0, pts: 3 },
      target: 'na', targetPts: 3,
      teach: [
        'Erst Eigenschutz: Niederspannung (< 1.000 V) 1 m Abstand, Stecker ziehen, Sicherung raus. Hochspannung (> 1.000 V) 5 m Abstand, Rettung nur durch Fachpersonal.',
        'Der Strom folgt dem geringsten Widerstand und fließt am Knochen entlang: Tiefe Muskelschäden sind größer, als die Haut zeigt.',
        'Bei Stromweg durch den Oberkörper droht eine schwere Rhythmusstörung: Monitor und 12-Kanal-EKG, Transport.',
        'Weiter je nach Symptomen: BPR thermische Verletzung, Tachykardie, Bradykardie, Krampfanfall, ACS.'
      ],
      bpr: {
        t: 'Stromunfall', s: '159–160',
        def: 'Verletzung durch elektrischen Strom. Das Ausmaß hängt von Stromart, Kontaktdauer, Stromstärke, Kontaktfläche und Stromweg ab.',
        zeichen: ['Strommarken, Verbrennungen, Weichteilverletzungen', 'Herzrhythmusstörungen, Myalgien', 'Krampfanfall, neurologische Ausfälle'],
        vorgehen: ['Eigenschutz, Sicherheitsabstand, Abschalten der Spannungsquelle (ggf. durch Fachpersonal, z.B. Feuerwehr)', 'Kreislaufstillstand? → BPR Reanimation', 'Basismaßnahmen, i.v.-Zugang, 12-Kanal-EKG', 'Behandlung nach klinischen Symptomen (thermische Verletzung, Tachykardie, Bradykardie, Krampfanfall, ACS, Schmerzen), Transport'],
        merke: ['Niederspannung (< 1.000 V): Sicherung entfernen, Stecker ziehen, Gerät ausschalten, isolierender Standort, 1 m Abstand.', 'Hochspannung (> 1.000 V): 5 m Abstand, Gefahr durch Spannungsüberschlag; Freischalten, gegen Wiedereinschalten sichern, Spannungsfreiheit feststellen, erden und kurzschließen, benachbarte Teile abdecken.']
      }
    },

    // =====================================================================
    {
      id: 'verbrennung', title: 'Grillunfall mit Brandbeschleuniger', cat: 'Trauma', level: 3,
      alarm: 'RTW 1/83-1: Garten, männlich, 35 Jahre, Verbrennung beim Grillen.',
      scene: 'Herr W. sitzt auf einem Gartenstuhl, seine Frau hält seit einer Viertelstunde den Gartenschlauch auf Brust und Arme. Er zittert stark. Gesicht und Unterarme sind gerötet, an der Brust hängen Hautfetzen.',
      start: { hf: 124, rrs: 138, rrd: 82, spo2: 94, af: 24, bz: 128, temp: 35.4, gcs: 15, nrs: 9 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'temp', d: -0.12, lim: -2, until: ['kuehl_stop'] }
      ],
      res: {
        lage: 'Feuer am Grill ist gelöscht, Spiritusflasche sichergestellt. Keine weitere Gefahr.',
        ersteindruck: 'Wach, zittert stark, großflächige Verbrennung an Brust und Armen, starke Schmerzen.',
        kuehl_stop: 'Du bittest die Frau, den Schlauch wegzulegen. Herr W. wird in trockene Tücher gelegt.',
        atemweg: 'Gesichtsbehaarung und Augenbrauen versengt, Ruß an der Nase. Stimme leicht heiser, kein Stridor.',
        auskult: 'Vesikuläres Atemgeräusch, vereinzelt trockene Nebengeräusche.',
        vkof: 'Handflächenregel: Brust und Bauch ca. 12 %, beide Unterarme je ca. 4 %, Gesicht / Hals ca. 4 %. Gesamt ca. 24 % VKOF, überwiegend 2. Grad (Blasen, Hautfetzen), Teile der Brust weißlich (tiefer).',
        steril: 'Wunden mit sterilen, trockenen, nicht verklebenden Verbandtüchern abgedeckt. Der Schmerz durch Zugluft lässt nach.',
        waerme: { t: 'Wärmefolie, Decken, RTW vorgeheizt.', fx: { temp: 0.5 } },
        iv: 'Venöser Zugang am unverbrannten Handrücken links.',
        vel: { t: 'Angewärmte VEL läuft (max. 1 l/h).', fx: { rrs: 4, hf: -4 } },
        temp: 'Temperatur {temp} °C (Ohrthermometer).',
        esketamin: { t: 'Esketamin i.v., die Schmerzen werden erträglich.', fx: { nrs: -5, hf: 4 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v.', fx: { nrs: -3 } },
        morphin: { t: 'Morphin 2 mg langsam i.v.', fx: { nrs: -2 } },
        o2: { t: 'Sauerstoff hochdosiert über Maske (Brandgas: an CO denken).', fx: { spo2: 4 } },
        kuehlen: { t: 'Du kühlst weiter.', fx: { temp: -0.5 }, err: 'Keine aktive Kühlung durch Rettungsdienstpersonal; bereits laufende Kühlung beenden (Unterkühlung vermeiden).' },
        predni: { t: 'Prednisolon gegeben.', err: 'Keine Cortison-Gabe in jeglicher Form bei thermischen Verletzungen.' },
        sampler: 'S: Schmerzen, Kältezittern. A: keine. M: keine. P: keine. L: Würstchen. E: Spiritus in die Glut gegossen, Stichflamme. R: Gesicht und Oberkörper ungeschützt.',
        bodycheck: 'Verbrennungen Gesicht, Hals, Brust, Bauch, beide Unterarme. Keine weiteren Verletzungen.',
        salbu: { t: 'Salbutamol vernebelt.', warn: 'Beta-Sympathomimetika nur bei Bronchialobstruktion.' }
      },
      events: [
        { t: 3, text: 'Die Frau kühlt weiter mit dem Gartenschlauch. Herr W. zittert immer stärker.', unless: ['kuehl_stop'] },
        { t: 9, text: 'Herr W.: „Meine Stimme klingt so komisch.“' }
      ],
      score: [
        { l: 'Kühlung beendet', any: ['kuehl_stop'], pts: 3, by: 2, why: 'Unterkühlung vermeiden. Normothermie (> 36 °C) ist prognostisch günstig.' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 2, by: 8, why: 'Vorgeheiztes Fahrzeug, Wärmefolien, vorgewärmte Infusionen.' },
        { l: 'VKOF abgeschätzt', any: ['vkof'], pts: 2, why: 'Handfläche des Patienten = 1 % KOF.' },
        { l: 'Wunden steril & trocken abgedeckt', any: ['steril'], pts: 2, why: 'Teil des Analgesie-Managements.' },
        { l: 'Inhalationstrauma erkannt (Atemweg)', any: ['atemweg'], pts: 2, why: 'Versengte Gesichtsbehaarung, Ruß, Heiserkeit.' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], pts: 2, why: 'Angewärmte VEL, Erwachsene max. 1 l/h.' },
        { l: 'Analgesie i.v.', any: ['esketamin', 'fentanyl', 'morphin'], pts: 2, why: 'Frühzeitig einleiten.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 5, why: 'Inhalationstrauma / große Fläche.' },
        { l: 'Keine aktive Kühlung, kein Cortison', none: ['kuehlen', 'predni'], pts: 2, why: '' }
      ],
      dx: { opts: ['Verbrennung 2. Grades ca. 25 % VKOF mit V.a. Inhalationstrauma', 'Verbrennung < 10 % VKOF ohne Inhalationstrauma', 'Verbrühung', 'Isolierte CO-Intoxikation', 'Stromunfall'], ok: 0, pts: 3 },
      target: 'verbrennung', targetPts: 3,
      teach: [
        'Keine aktive Kühlung durch den Rettungsdienst, laufende Kühlung beenden. Unterkühlung vermeiden!',
        'Handflächenregel: Die Handfläche des Betroffenen entspricht 1 % KOF.',
        'Angewärmte VEL: Erwachsene max. 1 l/h, Kinder max. 10 ml/kg/h.',
        'Hinweise auf Inhalationstrauma: Rauch / Flamme / heiße Gase, geschlossene Räume, Gesichtsverbrennung, versengte Haare, Ruß, Stridor. An CO-Intoxikation denken.',
        'Kein Cortison. Intubation allein wegen Verdacht auf Inhalationstrauma bei stabiler Atmung vermeiden.'
      ],
      bpr: {
        t: 'Thermische Verletzungen', s: '161–162',
        def: 'Schwere Schädigung von Haut und tieferen Geweben durch Flammen, heiße Flüssigkeiten, Dampf, Gase, Strahlung, heiße Stoffe, Explosionen, Reibung, Strom oder Chemikalien.',
        zeichen: ['Inhalationstrauma: Gesichtsverbrennung, versengte Gesichts- / Nasenbehaarung, Ruß im Gesicht oder Sputum, Stridor, Ödem, Schleimhautschäden'],
        vorgehen: ['Kühlung beenden, Unterkühlung vermeiden, Wärmeerhalt', 'Abschätzung der VKOF (Handflächenregel)', 'steriles, trockenes Abdecken der Wunden', 'i.v.-Zugang (unverbrannte Haut, ggf. i.o.), VEL', 'bei Inhalationstrauma oder ab 30 % VKOF besonders vor Unterkühlung schützen', 'ggf. Schmerztherapie, regionale Zuweisungskonzepte beachten'],
        merke: ['Volumen: Erwachsene max. 1 l/h, Kinder max. 10 ml/kgKG/h; Kinder < 10 % VKOF: Zugang verzichtbar, wenn nicht sofort möglich und Klinik < 30 min.', 'Keine Cortison-Gabe in jeglicher Form.', 'Thermomonitoring, Ziel > 36 °C, kurze Versorgungszeiten.']
      }
    }
  ];

  // BPR-Inhalte für die bestehenden Fälle in data/cases.js
  const BPR_OLD = {
    stemi: {
      t: 'Akutes Koronarsyndrom (ACS)', s: '116–117',
      def: 'Beschwerden durch Einschränkung der Koronardurchblutung, mit / ohne persistierende ST-Hebungen, ggf. auch mit unauffälligem EKG.',
      zeichen: ['retrosternaler Schmerz / Druck, Ausstrahlung (Arme, Schultern, Oberbauch, Rücken, Kiefer), Verstärkung unter Belastung', 'Kaltschweißigkeit, Übelkeit, Dyspnoe', 'EKG: ST-Veränderungen, OMI, neue Schenkelblockbilder', 'Vorsicht: untypische Beschwerden bei älteren Menschen, Frauen, Diabetikern, Niereninsuffizienz, Demenz'],
      vorgehen: ['Basismaßnahmen, Sauerstoff nur bei SpO₂ < 90 % (dann Ziel 94–96 %)', '12-Kanal-EKG innerhalb von 10 min, ggf. V7–V9 bzw. V2R–V4R, Verlaufs-EKG ca. alle 15 min', 'i.v.-Zugang', 'STEMI / OMI / NSTE-ACS mit Risikofaktoren: ASS + Heparin, EKG telemetrisch an PCI-Klinik, PCI-Klinik möglichst direkt ins HKL', 'ggf. Schmerztherapie (Morphin), ggf. Therapie von Rhythmusstörungen'],
      merke: ['Basistherapie NotSan: ASS i.v., Heparin i.v., Opioid (bevorzugt Morphin) i.v., ggf. Antiemetikum (nicht prophylaktisch).', 'Betablocker nur bei sicherer primärer PCI und ohne Kontraindikationen (RRsys < 120, AV-Block II°/III°, Bradykardie, Herzinsuffizienz, Schock, pAVK, Asthma).', 'Primäre PCI nicht innerhalb von 120 min möglich: präklinische Lyse durch NA erwägen.']
    },
    hypo: {
      t: 'Hypoglykämie', s: '133–134',
      def: 'Blutzucker unter 60 mg/dl bzw. 3,3 mmol/l. Bei klinischen Symptomen kann auch bei höheren Werten eine Therapie nötig sein.',
      vorgehen: ['Basismaßnahmen', 'wach und Schluckfähigkeit erhalten → orale Glucose', 'sonst i.v.-Zugang und Glucose i.v. (ggf. Glucagon, wenn kein Zugang)', 'BZ-Kontrolle nach ca. 5 bzw. 10 min, Ziel > 90 mg/dl (5 mmol/l)', 'nicht erreicht → Glucose erneut geben (oral bzw. i.v.) und wieder messen; danach weitere (ggf. notärztliche) Versorgung, regelmäßige Re-Evaluation, Transport'],
      merke: ['Glucose: Erwachsene und Kinder > 30 kg 8–10 g i.v., Kinder 0,2 g/kg; max. 20 %ige Lösung, mit laufender VEL – auf dem RTW Glucose 10 %: 80–100 ml (Kinder 2 ml/kg).', 'Glucagon: 1 mg i.m. (Kinder < 25 kg 0,5 mg) oder 3 mg nasal.', 'Klart der Pat. nicht auf, unbedingt andere Ursachen der Bewusstseinsstörung erwägen.']
    },
    asthma: {
      t: 'Bronchialobstruktion', s: '123–124',
      vorgehen: ['Asthma: O₂ 2–6 l/min, SpO₂ > 92 % anstreben', 'Salbutamol-Vernebelung', 'keine Besserung → Ipratropium-Vernebelung', 'i.v.-Zugang, Prednisolon', 'keine Besserung → NIV erwägen'],
      merke: ['Kinder 4–6 Jahre: Salbutamol; unter 4 Jahren: Epinephrin-Vernebelung.', 'Symptomatische Tachykardie durch Beta-Sympathomimetika vermeiden.']
    },
    anaphylaxie: {
      t: 'Anaphylaxie', s: '118–119',
      def: 'Akute systemische Reaktion mit Symptomen einer allergischen Sofortreaktion, potenziell lebensbedrohlich.',
      zeichen: ['A: Schwellung, Heiserkeit, inspiratorischer Stridor', 'B: Tachypnoe, Dyspnoe, Giemen, Zyanose, SpO₂ < 92 %', 'C: Kaltschweißigkeit, RRsys < 90 mmHg, Tachykardie, Rekap. > 2 s', 'D: Vigilanzminderung bis Bewusstlosigkeit', 'E: Juckreiz, Exanthem, Urtikaria, Angioödem, Flush, Erbrechen, Durchfall, Inkontinenz'],
      vorgehen: ['Allergenexposition stoppen', 'A-, B-, C- oder D-Problem (Grad II / III) → Epinephrin i.m., Repetition alle 5 min', 'Stridor / Dysphonie / Uvulaschwellung → Epinephrin-Vernebelung; Bronchialobstruktion → Salbutamol', 'bedarfsgerechte Sauerstoffgabe, i.v.-Zugang, VEL', 'Dimetinden i.v., Prednisolon i.v.', 'Kreislaufstillstand (Grad IV) → BPR Reanimation'],
      merke: ['Prodromi: Juckreiz / Brennen an Handflächen, Fußsohlen, Genitalbereich, metallischer Geschmack, Angst, Kopfschmerz.', 'Bei schwerer Anaphylaxie keine Kontraindikation für Epinephrin.', 'H2-Blocker werden nicht standardmäßig empfohlen.']
    },
    stroke: {
      t: 'Schlaganfall', s: '155–156',
      def: 'Präklinisch ist eine sichere Unterscheidung zwischen Ischämie und Blutung nicht möglich.',
      zeichen: ['Bewusstseinsstörung, Vernichtungskopfschmerz, Halbseitensymptomatik', 'Sprach- und Sprechstörungen, Persönlichkeitsveränderung, Sehstörungen', 'neuer Schwindel, Gleichgewichts- / Koordinationsstörung, Übelkeit', 'BE-FAST pathologisch'],
      vorgehen: ['Atemwege sichern, Ziel-SpO₂ 94–98 %, 30°-Oberkörperhochlagerung', 'i.v.-Zugang am nicht gelähmten Arm', 'BZ < 60 mg/dl → 8–10 g Glucose i.v. (Glucose 10 %: 80–100 ml; der BPR nennt 8–12 g)', 'RRsys > 220 / RRdia > 120 → Urapidil (Ziel 180–200 mmHg); RRsys < 120 → 500 ml VEL', 'Temperatur > 38 °C → physikalische Temperatursenkung', 'Voranmeldung Stroke Unit, früh RTH erwägen'],
      merke: ['NA-Indikation (instabil): GCS < 11, starker Kopfschmerz, Krampfanfall, RRsys > 220 oder < 120, relevante Tachy- / Bradykardie, SpO₂-Störung, Hypo- / kritische Hyperglykämie, relevante Verletzungen.', 'Differenzialdiagnosen: Hypoglykämie, Hypovolämie, Epilepsie, Intoxikation, Sepsis.']
    },
    trauma: {
      t: 'Polytrauma', s: '153–154',
      zeichen: ['Sturz > 3 m, Herausschleudern, Tod eines Insassen, Fußgänger / Radfahrer angefahren', 'Motorrad- / Autounfall mit hoher Geschwindigkeit, Einklemmung, Explosion, starke Deformierung'],
      vorgehen: ['<c> kritische Blutung: manuelle Kompression, Hochhalten, Kompressionsverband (ggf. Hämostyptika), Tourniquet', 'A: HWS-Immobilisation, Atemwege freimachen, Atemwegsmanagement', 'B: bedarfsgerechte O₂-Gabe, ggf. Beatmung, Kapnografie, Thoraxentlastung', 'C: großlumiger Zugang, Infusion, ggf. Packing / Beckenschlinge', 'D: Aspirationsschutz, BZ', 'E: Entkleiden, Wärmeerhalt, Wundversorgung, Reposition / Immobilisation, SAMPLER'],
      merke: ['Schockraum-Kriterien: SpO₂ < 90 %, AF < 10 oder > 29, RRsys < 90, HF > 120, Schockindex > 0,9, GCS ≤ 12, Temperatur < 35 °C.', 'Verletzungen: instabiler Thorax / Becken, penetrierende Rumpf-Hals-Verletzung, Amputation proximal Hand / Fuß, Querschnitt, Tourniquet, ≥ 2 große Röhrenknochen, Verbrennung > 20 % KOF ≥ 2b.']
    }
  };

  const OLD = window.ET_CASES;
  OLD.forEach(c => { if (BPR_OLD[c.id] && !c.bpr) c.bpr = BPR_OLD[c.id]; });
  const tr = OLD.find(c => c.id === 'trauma'); if (tr && !tr.ziel) tr.ziel = { rrs: [80, 100] };
  NEW.forEach(c => OLD.push(c));
})();
