/* Fälle nach dem Kompendium Sources/Themenbloecke (A2_…, Teil C Fallbeispiel), für die App umgeschrieben.
 * Werte und Abläufe nach SAA/BPR 2025 (BPR Schlaganfall, SAA Urapidil, SAA Sauerstoff).
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const TB = (f) => `Kompendium Themenbloecke (${f}, Teil C) / SAA/BPR 2025`;
  const NEW = [
    // ===================================================================== ICB
    {
      id: 'icb', title: 'Kopfschmerz auf der Toilette', cat: 'Neurologie', level: 3,
      alarm: 'RTW: Mehrfamilienhaus 2. OG, männlich, 69 Jahre, „plötzlich starke Kopfschmerzen, kann nicht mehr aufstehen“.',
      scene: 'Im engen Badezimmer lehnt ein älterer Mann neben der Toilette an der Wand, die Hose noch halb heruntergezogen. Er hält sich mit der rechten Hand den Kopf, der linke Arm liegt schlaff im Schoß. Er blinzelt dich an und schläft fast wieder ein. Die Ehefrau: „Er hat auf dem Klo stark gedrückt, dann hat er geschrien, dass ihm der Kopf platzt, und ist zur Seite gerutscht.“',
      start: { hf: 56, rrs: 235, rrd: 125, spo2: 92, af: 16, bz: 114, temp: 37.2, gcs: 12, nrs: 7 },
      evm: [3, 4, 5],   // GCS 12 = E3 V4 M5
      rhythm: 'afib', ekg12: 'normal',
      drift: [
        { k: 'gcs', d: -0.6, lim: -8 },
        { k: 'spo2', d: -0.5, lim: -8, until: ['esmarch', 'guedel', 'wendl', 'seitenlage', 'beutel'] },
        { k: 'af', d: -0.6, lim: -9, until: ['beutel'] },
        { k: 'hf', d: -0.8, lim: -12 },
        { k: 'rrs', d: 1, lim: 10, until: ['urapidil'] }
      ],
      ziel: { rrs: [180, 240] },
      res: {
        lage: 'Einsatzstelle sicher, enges Bad – Trage passt nicht hinein, Tragetuch nötig. Beginn vor 25 Minuten (Ehefrau).',
        ersteindruck: 'Kritisch: plötzlicher Vernichtungskopfschmerz, Halbseitenlähmung links, zunehmend schläfrig.',
        atemweg: 'Leises Schnarchen, Atemweg sonst frei; Schluckreflex vorhanden.',
        esmarch: { t: 'Esmarch-Handgriff: Das Schnarchen hört auf.', fx: { spo2: 3 } },
        wendl: { t: 'Wendl-Tubus eingelegt, wird toleriert.', fx: { spo2: 3 } },
        guedel: { t: 'Guedel-Tubus.', fx: { spo2: 2 }, warn: 'Bei erhaltenem Würgereflex löst der Guedel Erbrechen aus – Erbrechen steigert den Hirndruck. Besser Wendl-Tubus.' },
        absaugen: 'Kein Sekret im Mund.',
        seitenlage: { t: 'Seitenlage auf die rechte, nicht gelähmte Seite.', fx: { spo2: 2 } },
        o2: { t: 'Sauerstoff über Maske (Ziel SpO₂ 94–98 % nach BPR Schlaganfall).', fx: { spo2: 5 } },
        beutel: { t: 'Assistierte Beutel-Masken-Beatmung mit O₂, ca. 10 Hübe / min, Normoventilation.', fx: { spo2: 8, af: 5 } },
        kapno: 'Kapnografie: etCO₂ 41 mmHg – Ziel Normokapnie 35–45 mmHg, nicht hyperventilieren.',
        auskult: 'Vesikuläres Atemgeräusch beidseits.',
        puls: 'Puls langsam (ca. {hf}/min), kräftig, unregelmäßig.',
        rr: 'RR {rrs}/{rrd} mmHg (rechter Arm).',
        ekg12: '12-Kanal-EKG: absolute Arrhythmie bei Vorhofflimmern, bradykard, keine ST-Hebungen.',
        befast: 'B: kann nicht allein sitzen. E: Blick weicht nach rechts ab. F: linker Mundwinkel hängt. A: linker Arm kann nicht angehoben werden. S: verwaschen (Dysarthrie). T: Beginn vor 25 min, beim Pressen.',
        pupillen: 'Pupillen leicht entrundet: rechts etwas weiter als links, beide reagieren noch auf Licht.',
        neuro: 'Hemiparese links (Arm betont), Fazialisparese links, Dysarthrie.',
        bz: 'BZ {bz} mg/dl – keine Hypoglykämie.',
        temp: 'Temperatur {temp} °C.',
        iv: 'Zugang am rechten, nicht gelähmten Arm.',
        ohl: { t: 'Oberkörper 30° hoch, Kopf gerade (Halsvenen frei).', fx: { rrs: -4 } },
        ohl_leicht: { t: 'Oberkörper 30° hoch, Kopf in Mittelstellung.', fx: { rrs: -4 } },
        urapidil: { t: 'Urapidil 5 mg langsam i.v. titriert.', fx: { rrs: -25, rrd: -10 } },
        nitro: { t: 'Nitro gegeben.', fx: { rrs: -40 }, err: 'Glyceroltrinitrat ist bei V. a. erhöhten Hirndruck / intrakranielle Blutung kontraindiziert (SAA). Zur Senkung bei RR > 220/120: Urapidil.' },
        ass: { t: 'ASS gegeben.', err: 'Kein ASS beim Schlaganfall – Blutung nicht ausgeschlossen, Patient zudem unter Apixaban (Eliquis).' },
        heparin: { t: 'Heparin gegeben.', err: 'Kein Heparin: akute zerebrovaskuläre Erkrankung ist KI (SAA Heparin), Patient bereits antikoaguliert.' },
        morphin: { t: 'Morphin gegeben.', fx: { af: -3, gcs: -1 }, err: 'Morphin ist bei Sopor / Koma kontraindiziert und verschleiert die Neurologie (SAA Morphin).' },
        dimenhydrinat: { t: 'Dimenhydrinat gegeben.', warn: 'Dimenhydrinat sediert und verschleiert die Vigilanz; nach SAA zudem KI bei Krampfanfällen.' },
        sampler: 'Ehefrau: S: Vernichtungskopfschmerz, Lähmung links. A: keine. M: Ramipril, Bisoprolol, Eliquis (Apixaban) – heute früh genommen. P: Hypertonie (Tabletten „mal so, mal so“), Vorhofflimmern. L: Frühstück vor 2 h. E: beim Stuhlgang stark gepresst. R: Raucher.',
        opqrst: 'O: schlagartig beim Pressen. P: nichts lindert. Q: „als würde der Kopf platzen“. R: ganzer Kopf. S: NRS 7. T: seit 25 min.',
        na: 'Notarzt nachgefordert: Bewusstseinsminderung, Anisokorie, Antikoagulation.',
        rsi_vorb: 'Narkose und Intubation für den Notarzt vorbereitet (fallender GCS, Aspirationsgefahr, beginnende Einklemmung).',
        voranmeldung: 'Klinik mit Neurochirurgie, 24/7-CT und Stroke Unit voranmeldet: V. a. intrazerebrale Blutung unter Apixaban, Beginn vor 25 min, RR 235/125, GCS fallend, Anisokorie.'
      },
      events: [
        { t: 9, text: 'Beim Umlagern erbricht der Patient schwallartig. Er reagiert nicht mehr auf Ansprache, die Augen bleiben zu, auf Schmerzreiz streckt er Arme und Beine. Die rechte Pupille ist jetzt weit und lichtstarr, die Atmung wird unregelmäßig mit Pausen.' }
      ],
      score: [
        { l: 'Blutzucker gemessen', any: ['bz'], pts: 1, by: 6, why: 'Hypoglykämie als Stroke-Mimic immer ausschließen.' },
        { l: 'BE-FAST, GCS, Pupillen', all: ['befast', 'gcs', 'pupillen'], pts: 2, why: 'Halbseitenzeichen + Vernichtungskopfschmerz + Anisokorie = Blutung mit Hirndruck wahrscheinlich.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 3, why: 'GCS 12 fallend, Anisokorie, Antikoagulation: Narkose / Intubation durch den NA.' },
        { l: 'Atemweg offen gehalten', any: ['esmarch', 'wendl', 'seitenlage'], pts: 2, by: 6, why: 'Schnarchen bei Eintrübung: Esmarch / Wendl; Guedel bei Würgereflex provoziert Erbrechen.' },
        { l: 'Sauerstoff', any: ['o2'], pts: 1, why: 'SpO₂ 92 %: BPR Schlaganfall Ziel 94–98 %.' },
        { l: 'Oberkörper 30°, Kopf gerade', any: ['ohl', 'ohl_leicht'], pts: 1, why: 'Verbessert den venösen Abfluss und senkt den Hirndruck.' },
        { l: 'Urapidil bei RR > 220/120', any: ['urapidil'], pts: 2, why: 'BPR Schlaganfall: Urapidil titriert, Ziel RRsys 180–200 – nicht darunter.' },
        { l: 'RR nicht zu tief gesenkt', keep: { k: 'rrs', min: 170 }, pts: 1, why: 'Bei Hirndruck braucht das Gehirn den Perfusionsdruck (CPP = MAP − ICP).' },
        { l: 'Beatmung bei Einklemmung', any: ['beutel'], pts: 2, by: 14, why: 'AF 7 mit Pausen, SpO₂ fällt: assistierte Beutel-Masken-Beatmung, Normoventilation (etCO₂ 35–45).' },
        { l: 'Kein ASS, Heparin, Nitro, Morphin', none: ['ass', 'heparin', 'nitro', 'morphin'], pts: 1, why: 'Blutung + Antikoagulation; Nitro KI bei Hirndruck; Morphin KI bei Sopor / Koma.' },
        { l: 'Narkose vorbereitet, Klinik voranmeldet', all: ['rsi_vorb', 'voranmeldung'], pts: 1, why: 'Neurochirurgie + CT sofort, Antikoagulans und Einnahmezeit melden (Antagonisierung).' }
      ],
      dx: { opts: ['Intrazerebrale Blutung unter Antikoagulation mit Hirndruckzeichen', 'Ischämischer Schlaganfall', 'Hypertensive Enzephalopathie ohne Blutung', 'Postiktaler Zustand nach Krampfanfall', 'Hypoglykämie'], ok: 0, pts: 3 },
      target: 'neurochir', targetPts: 3,
      teach: [
        'Vernichtungskopfschmerz beim Pressen + Halbseitenzeichen + rasche Eintrübung unter Antikoagulation: an eine intrazerebrale Blutung denken – präklinisch nicht sicher von einer Ischämie zu unterscheiden.',
        'Cushing-Reflex (RR ↑, HF ↓, unregelmäßige Atmung) + einseitig weite, lichtstarre Pupille + Strecksynergismen = Einklemmung → Beatmung, NA, sofort Neurochirurgie.',
        'BPR Schlaganfall: Oberkörper 30°, SpO₂ 94–98 %, Urapidil erst ab RR > 220/120, Ziel 180–200 – nie zu tief senken.',
        'Kein ASS, kein Heparin, kein Nitro (SAA: KI bei Hirndruck / intrakranieller Blutung); Morphin KI bei Sopor / Koma.',
        'Beatmung bei Hirndruck: Normoventilation (etCO₂ 35–45 mmHg); Hyperventilation verengt die Hirngefäße und verschlechtert die Durchblutung.',
        'Übergabe: Antikoagulans (Apixaban) und letzte Einnahme nennen – die Klinik plant danach die Antagonisierung.'
      ],
      bpr: {
        t: 'Intrazerebrale Blutung mit Hirndruck', src: TB('A2_Neuro_ICB_Hirndruckmanagement'), s: '',
        zeichen: ['plötzlicher Vernichtungskopfschmerz beim Pressen', 'Hemiparese links, Dysarthrie, Vigilanzminderung', 'RR 235/125 bei HF 56, Anisokorie, Antikoagulation'],
        vorgehen: ['Atemweg (Esmarch / Wendl, Seitenlage auf die gesunde Seite), O₂ Ziel 94–98 %', 'BZ, BE-FAST, GCS, Pupillen engmaschig', 'Oberkörper 30°, Kopf gerade; Zugang am gesunden Arm', 'Urapidil bei RR > 220/120, Ziel 180–200', 'Einklemmung: Beutel-Masken-Beatmung (Normoventilation), Narkose durch NA', 'Voranmeldung Neurochirurgie / CT inkl. Antikoagulans'],
        cave: ['Kein ASS, Heparin oder Nitro.', 'Nicht hyperventilieren, RR nicht zu tief senken.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
