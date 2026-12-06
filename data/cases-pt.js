/* Fälle nach „Prüfungstrainer Notfallsanitäter“ (Elsevier, Kap. 5 / Antworten Kap. 10)
 * und „Prüfungswissen Notfallsanitäter“ (Elsevier, Kap. 3 Internistische Notfälle).
 * Aufbau wie data/cases-kb.js. Bei Abweichungen gilt die SAA/BPR 2025.
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const PT = 'Prüfungstrainer (Fallbeispiel 5.4) und Prüfungswissen (Kap. 3.2.3)';
  const NEW = [
    {
      id: 'hypervent', title: 'Streit, Atemnot und Kribbeln in den Händen', cat: 'Atmung', level: 2,
      alarm: 'RTW 1/83-1: Einfamilienhaus, weiblich, 20 Jahre, akute Atemnot.',
      scene: 'Die junge Frau sitzt weinend auf einem Stuhl in ihrem Zimmer, die Mutter hält sie an der Schulter. Sie atmet extrem schnell und tief, ihre Hände sind verkrampft. Im Flur schimpft der Vater laut und zündet sich eine Zigarette an.',
      start: { etco2: 22, hf: 140, rrs: 140, rrd: 80, spo2: 99, af: 40, bz: 94, temp: 37.0, gcs: 15, nrs: 3 },
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'af', d: 1, lim: 4, until: ['beruhigen', 'atemanleitung', 'abschirmen'] },
        { k: 'hf', d: 1, lim: 8, until: ['beruhigen', 'atemanleitung', 'abschirmen'] }
      ],
      res: {
        lage: 'Einsatzstelle sicher. Es gab einen lauten Streit zwischen Vater und Tochter, der Vater ist weiter aufgebracht.',
        gefahr: 'Eigengefährdung derzeit gering, aber der Vater kann eskalieren: ruhig bleiben, nicht provozieren, Rückzugsweg freihalten, ggf. Polizei.',
        ersteindruck: 'Potenziell kritisch: massive Atemnot und Panik. Aber: wach, rosig, spricht in kurzen Sätzen.',
        atemweg: 'Atemweg frei.',
        auskult: 'Vesikuläres Atemgeräusch beidseits, keine Nebengeräusche, Thorax hebt sich symmetrisch.',
        spo2: 'SpO₂ {spo2} % – trotz subjektiver Atemnot.',
        haut: 'Rosig, warm, trocken. Rekapillarisierung unter 2 s. Halsvenen unauffällig.',
        neuro: 'Kribbeln und Taubheit in beiden Händen und um den Mund, Pfötchenstellung, Karpfenmund. Keine Lähmungen.',
        kapno: 'etCO₂ {etco2} mmHg (Hypokapnie durch Hyperventilation).',
        ekg12: '12-Kanal-EKG: Sinustachykardie, keine ST-Veränderungen, keine Rechtsherzbelastungszeichen.',
        sampler: 'S: Atemnot, Kribbeln, Engegefühl. A: keine. M: Pille. P: gesund. L: Abendessen, ein Glas Rotwein. E: Streit mit dem Vater wegen der Trennung vom Freund. R: Nichtraucherin, keine Thrombose bekannt.',
        opqrst: 'O: plötzlich während des Streits. P: Aufregung verschlimmert. Q: „Ich krieg keine Luft“, Enge in der Brust. R: keine Ausstrahlung. S: NRS 3. T: zunehmend.',
        bodycheck: 'Keine Beinschwellung, keine Thrombosezeichen, keine Verletzungen.',
        abschirmen: { t: 'Du bittest den Vater freundlich und ohne Vorwurf, kurz draußen zu warten, damit ihr in Ruhe behandeln könnt. Die Mutter bleibt bei ihrer Tochter.', fx: { af: -4, hf: -6 } },
        beruhigen: { t: 'Du sprichst ruhig, stellst dich vor, erklärst, was passiert (Talk down).', fx: { af: -6, hf: -10 } },
        atemanleitung: { t: 'Du atmest langsam vor, sie versucht mitzuatmen. Die Atemzüge werden ruhiger.', fx: { af: -10, hf: -12, etco2: 10 } },
        rueckatmung: { t: 'Hyperventilationsmaske erklärt und mit ihrem Einverständnis angelegt. Das Kribbeln lässt nach, SpO₂ bleibt bei 98 %.', fx: { af: -8, hf: -8, etco2: 8 } },
        o2: { t: 'Sauerstoff über Maske.', fx: {} },
        iv: { t: 'Venenpunktion: Die Patientin erschrickt, die Atmung wird schneller.', fx: { af: 4, hf: 6 }, warn: 'In der Frühphase ist kein Zugang nötig: zusätzlicher Stress und Schmerz. Erst wenn Beruhigung und Rückatmung versagen.' },
        midazolam: { t: 'Midazolam gegeben, sie wird schläfrig.', fx: { af: -10 }, err: 'Keine initiale Sedierung: erst wenn Beruhigung, Atemanleitung und Rückatmung versagen (ca. 10 % der Fälle), dann mit Notarzt.' },
        beutel: { t: 'Du versuchst zu beatmen, die Patientin wehrt sich panisch.', fx: { af: 4 }, err: 'Keine Beatmung: Die Patientin atmet suffizient (SpO₂ 99 %).' }
      },
      events: [
        { t: 3, unless: ['abschirmen'], text: 'Der Vater kommt ins Zimmer und brüllt seine Tochter an. Die Atemnot und Unruhe nehmen schlagartig zu.' }
      ],
      score: [
        { l: 'Lunge auskultiert, SpO₂ gemessen', all: ['auskult', 'spo2'], pts: 2, by: 4, why: 'Freie Lunge und SpO₂ 99 % trotz Atemnot sprechen gegen LAE, Asthma und Lungenödem.' },
        { l: 'Organische Ursachen bedacht', all: ['sampler', 'bz'], pts: 2, why: 'Pille (LAE-Risiko), Blutzucker. Das Hyperventilationssyndrom ist eine Ausschlussdiagnose.' },
        { l: 'Auslöser abgeschirmt', any: ['abschirmen'], pts: 2, by: 4, why: 'Psychische Erste Hilfe: vor Zuschauern / dem Konflikt abschirmen. Kein Vorwurf an den Vater.' },
        { l: 'Beruhigung und Atemanleitung', any: ['beruhigen', 'atemanleitung'], pts: 3, by: 3, why: 'Basismaßnahme Nr. 1: Zuwendung, Talk down, langsames Atmen vormachen.' },
        { l: 'CO₂-Rückatmung', any: ['rueckatmung'], pts: 1, why: 'Hyperventilations- oder Reservoirmaske ohne Rückschlagventil, nur mit Einverständnis.' },
        { l: 'Kein Zugang, keine Sedierung initial', none: ['iv', 'midazolam'], pts: 2, why: 'Stufenschema: erst Zuwendung und Rückatmung.' }
      ],
      dx: { opts: ['Hyperventilationssyndrom', 'Fulminante Lungenarterienembolie', 'Asthmaanfall', 'Diabetische Ketoazidose', 'Akutes Koronarsyndrom'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Hyperventilationssyndrom: psychisch ausgelöste Tachypnoe / Hyperpnoe mit Hypokapnie und respiratorischer Alkalose. Meist 2.–3. Lebensjahrzehnt.',
        'Typisch: Parästhesien, periorales Kribbeln, Pfötchenstellung, Karpfenmund, Engegefühl, rosige Haut, gute SpO₂ trotz subjektiver Atemnot.',
        'Ausschlussdiagnose: an LAE (Pille!), ACS, Asthma, Pneumonie und kompensatorische Hyperventilation bei Ketoazidose denken.',
        'Stufen: Beruhigung und Abschirmung → Atemanleitung → CO₂-Rückatmung (nie gegen den Willen) → erst dann Sedierung durch den Notarzt.',
        'Kalziumgabe ist obsolet (nur relative Hypokalzämie). Initialer Sauerstoff schadet nicht.',
        'Konfliktsituation: deeskalieren; wenn der Angehörige nicht zu beruhigen ist, die Behandlung im RTW fortsetzen (dort gilt euer Hausrecht).'
      ],
      bpr: {
        t: 'Hyperventilationssyndrom', src: PT, s: '',
        def: 'Psychisch bedingte, anfallsartige Tachypnoe und Hyperpnoe mit tetanischen Symptomen.',
        patho: 'CO₂-Abatmung > CO₂-Produktion → Hypokapnie (pCO₂ < 35 mmHg) → respiratorische Alkalose → mehr ionisiertes Kalzium an Albumin gebunden, Phosphatabfall → neuromuskuläre Übererregbarkeit (Tetanie). Sympathikusaktivierung verstärkt Angst und Atemantrieb.',
        zeichen: ['Tachypnoe, Hyperpnoe, subjektive Atemnot, Engegefühl', 'Parästhesien, Pfötchenstellung, Karpfenmund, Muskelkrämpfe', 'Tachykardie, RR-Anstieg, rosige warme Haut, normale SpO₂', 'Panik, Angst zu ersticken'],
        vorgehen: ['Beruhigung, Abschirmung, Talk down', 'zu ruhigem Atmen anleiten', 'CO₂-Rückatmung (Hyperventilationsmaske oder Reservoirmaske ohne Rückschlagventil)', 'nur wenn erfolglos: Zugang und Sedierung (Notarzt)', 'soziales Umfeld klären, Konfliktmanagement, Transport zur Abklärung'],
        cave: ['Diagnose erst nach Ausschluss organischer Ursachen.', 'Rückatmung nie gegen den Willen, bei SpO₂-Abfall beenden.', 'Keine Kalziumgabe.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
