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
    },
    // ===================================================================== Perikardtamponade (Schritt 39.4)
    {
      id: 'tamponade', title: 'Erst Schmerz, jetzt Luftnot', cat: 'Kardiologie', level: 3, kg: 82,
      alarm: 'RTW 2/83-1: Wohnung, männlich, 52 Jahre, Atemnot und Schwindel, seit gestern Brustschmerzen.',
      scene: 'Herr S. sitzt vornübergebeugt auf der Sofakante, blass und verschwitzt, und atmet schnell. Seine Frau: „Gestern hatte er starke Schmerzen in der Brust, die sind jetzt fast weg – aber seit einer halben Stunde kriegt er kaum Luft, und ihm wird schwarz vor Augen.“',
      start: { hf: 126, rrs: 88, rrd: 64, spo2: 89, af: 26, bz: 108, temp: 38.1, gcs: 15, nrs: 3, etco2: 31 },
      rhythm: 'tachy', ekg12: 'perikard',
      drift: [
        { k: 'rrs', d: -1.4, lim: -20, until: [] },
        { k: 'hf', d: 1, lim: 14, until: [] },
        { k: 'spo2', d: -0.4, lim: -6, until: ['o2'] },
        { k: 'gcs', d: -0.1, lim: -2, until: ['vel'] }
      ],
      res: {
        lage: 'Einsatzstelle sicher. Wohnung im Erdgeschoss, die Trage passt bis ins Wohnzimmer. Die Ehefrau ist anwesend.',
        ersteindruck: 'Kritisch: blass-grau, kaltschweißig, Tachypnoe, spricht nur in kurzen Sätzen.',
        atemweg: 'Atemweg frei, Herr S. spricht in kurzen Sätzen.',
        haut: 'Blass-grau, kaltschweißig, Lippen leicht zyanotisch. Rekapillarisierung 3 s. Halsvenen prall gestaut – auch im Sitzen.',
        puls: 'Radialispuls schnell und flach; beim Einatmen wird er deutlich schwächer und ist kaum noch tastbar (Pulsus paradoxus).',
        rr_beide: 'RR rechts und links gleich, beim Einatmen fällt der systolische Wert um etwa 16 mmHg. Pulse an Armen und Leisten seitengleich – kein Hinweis auf eine Aortendissektion.',
        monitor: 'Monitor-EKG: Sinustachykardie {hf}/min mit auffallend kleinen Kammerkomplexen; die Höhe der QRS-Komplexe wechselt von Schlag zu Schlag (elektrischer Alternans).',
        ekg12: 'Das 12-Kanal-EKG ist geschrieben. Befunde es selbst (siehe Bild). Zusätzlich fällt auf: alle Ausschläge sind klein (Niedervoltage, < 0,5 mV in den Extremitätenableitungen), PQ-Strecken gesenkt.',
        ekg_rechts: 'V2R–V4R ohne ST-Hebung – kein Hinweis auf einen Rechtsherzinfarkt.',
        telemetrie: 'EKG an die Klinik übertragen. Kardiologe: „Diffuse Hebungen ohne Spiegelbild und Niedervoltage – bringt ihn mit Verdacht auf Perikarderguss in den Schockraum, das Echo steht bereit.“',
        sampler: 'S: Luftnot seit 30 min, Schwindel; Brustschmerz seit gestern, jetzt fast weg. A: keine bekannt. M: seit gestern Ibuprofen 400 mg vom Hausarzt; keine Blutverdünner, keine Potenzmittel. P: vor 10 Tagen grippaler Infekt, sonst gesund; keine Herz-OP, keine Dialyse, kein Unfall. L: Frühstück um 8 Uhr. E: Der Hausarzt hat gestern eine „Herzbeutelentzündung“ festgestellt. R: Nichtraucher.',
        opqrst: 'O: Schmerz seit gestern Nachmittag, Luftnot seit 30 min. P: Schmerz schlimmer beim Einatmen, Husten und Hinlegen, besser vornübergebeugt. Q: stechend. R: etwas in die linke Schulter. S: gestern NRS 7, jetzt 3. T: Schmerz nimmt ab, Luftnot nimmt zu.',
        nrs: 'Schmerz NRS {nrs} von 10 – „der Schmerz ist fast weg, aber ich kriege keine Luft“.',
        bz: 'Blutzucker {bz} mg/dl.',
        temp: 'Temperatur {temp} °C.',
        pupillen: 'Pupillen isokor, Lichtreaktion prompt.',
        neuro: 'Keine Lähmungen, Sprache klar, Herr S. ist orientiert, aber zunehmend unruhig.',
        bodycheck: 'Kein Hinweis auf ein Trauma, keine Beinschwellung, keine Ödeme.',
        o2: { t: 'Sauerstoff 15 l/min über Reservoirmaske. Die Sättigung steigt etwas.', fx: { spo2: 5 } },
        o2nasal: { t: 'Sauerstoff 2 l/min über Nasenbrille. Kaum Wirkung.', fx: { spo2: 1 }, warn: 'Schock mit SpO₂ < 90 % und Atemnot: hochdosiert über Reservoirmaske (SAA Sauerstoff).' },
        flach: { t: 'Herr S. liegt flach, Kopf auf einem Kissen. Er toleriert es, der Kreislauf hält sich.' },
        ohl_leicht: 'Oberkörper leicht erhöht (15–30°) – so verträgt Herr S. die Luftnot besser.',
        ohl: { t: 'Oberkörper weit aufgerichtet. Der Blutdruck fällt etwas.', fx: { rrs: -4 }, warn: 'Im obstruktiven Schock nicht stark aufrichten – flach oder Oberkörper nur leicht erhöht.' },
        herzbett: { t: 'Beine tief. Der Blutdruck fällt weiter, Herr S. wird schwindeliger.', fx: { rrs: -10, hf: 6 }, err: 'Herzbettlagerung senkt die Vorlast – bei der Tamponade braucht der rechte Ventrikel jeden Milliliter Füllung.' },
        schocklage: { t: 'Beine hoch, Oberkörper flach. Die Atemnot nimmt zu.', fx: { spo2: -2, af: 3 }, warn: 'Keine Schocklage: Sie entlastet den gefüllten Herzbeutel nicht und verstärkt die Atemnot – flach lagern.' },
        iv: 'Großlumiger Zugang (14 G) am Unterarm.',
        iv2: 'Zweiter großlumiger Zugang liegt.',
        vel: { t: 'VEL 500 ml zügig unter RR-Kontrolle. Der Blutdruck steigt etwas, die Halsvenen bleiben prall, die Lunge bleibt frei.', fx: { rrs: 9, hf: -5 } },
        druckinf: { t: 'VEL als Druckinfusion.', fx: { rrs: 9, hf: -5 }, warn: 'Kompendium: VEL 250–500 ml unter RR- und Auskultationskontrolle, nicht unkontrolliert.' },
        nitro: { t: 'Nitrospray gegeben. Herr S. sackt zusammen, der Blutdruck ist kaum noch messbar.', fx: { rrs: -30, hf: 12, gcs: -5 }, err: 'Glyceroltrinitrat bei Tamponade / Einflussstauung: Vorlastkollaps bis zum Kreislaufstillstand (SAA: KI Schock, RRsys < 100 mmHg).' },
        morphin: { t: 'Morphin 2 mg i.v. Der Blutdruck fällt weiter.', fx: { rrs: -8, af: -3 }, err: 'Kein Morphin: NRS 3 (SAA-Indikation erst NRS ≥ 6) und Schock – Atemnot ist hier ein Kreislaufproblem.' },
        furosemid: { t: 'Furosemid aufgezogen.', err: 'Gestaute Halsvenen ohne Lungenödem: Furosemid senkt die Vorlast weiter und verschlimmert den obstruktiven Schock.' },
        ass: { t: 'ASS 250 mg i.v. gegeben.', err: 'Kein ACS-Bild (diffuse Hebungen ohne Spiegelbild, Erguss): ASS / Heparin erhöhen das Risiko einer Einblutung in den Herzbeutel.' },
        heparin: { t: 'Heparin 5.000 I.E. i.v. gegeben.', err: 'Bei Erguss / Tamponade kein Heparin: Gefahr der Einblutung ins Perikard (Hämoperikard).' },
        urapidil: { t: 'Urapidil aufgezogen.', err: 'Der Patient ist hypoton – keine Blutdrucksenkung.' },
        entlastung: { t: 'Du brichst ab.', err: 'Kein Spannungspneumothorax: Atemgeräusch beidseits, Klopfschall sonor. Die Tamponade entlastet nur der Arzt (sonografisch gesteuerte Perikardiozentese).' },
        pads: 'Klebeelektroden sitzen, Defibrillator bereit – bei Dekompensation droht eine PEA.',
        katecho_vorb: 'Noradrenalin-Perfusor für den Notarzt vorbereitet.',
        immobil: 'Herr S. darf nicht laufen – ihr lagert ihn auf der Trage.',
        beruhigen: 'Du erklärst ruhig, was ihr macht. Die Ehefrau sucht den Arztbrief vom Hausarzt heraus.',
        na: 'Leitstelle: NEF alarmiert, Eintreffen in ca. 9 Minuten – Rendezvous möglich.',
        voranmeldung: 'Kardiologisches Zentrum (Schockraum, Echo, Herzkatheter, Herzchirurgie) vorangemeldet: V.a. Perikardtamponade im obstruktiven Schock nach Perimyokarditis, Echo und Perikardiozentese erbeten.'
      },
      events: [
        { t: 3, text: 'Herr S.: „Mir wird ganz komisch.“ Er wird unruhiger und hält sich am Sofa fest.' },
        { t: 8, unless: ['vel'], text: 'Der Puls wird noch flacher, Herr S. antwortet nur noch verlangsamt.' },
        { after: 'na', d: 8, text: 'Der Notarzt bestätigt im Ultraschall einen großen Perikarderguss mit kollabierendem rechtem Vorhof – Load-and-Go in die Kardiologie, Punktion dort.' }
      ],
      score: [
        { l: 'Halsvenen und Haut beurteilt', any: ['haut', 'th_i'], pts: 2, by: 5, why: 'Prall gestaute Halsvenen + Hypotonie + kalte Haut: obstruktiver Schock.' },
        { l: 'Thorax auskultiert (Herz + Lunge)', any: ['th_a', 'auskult'], pts: 2, by: 6, why: 'Leise Herztöne (Beck-Trias), Lunge frei und seitengleich – kein Lungenödem, kein Spannungspneumothorax.' },
        { l: 'Puls / Pulsus paradoxus', any: ['puls', 'rr_beide'], pts: 1, by: 6, why: 'Inspiratorischer RR-Abfall > 10 mmHg (Pulsus paradoxus) spricht für die Tamponade.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, by: 10, why: 'Diffuse muldenförmige ST-Hebungen ohne Spiegelbild (Perimyokarditis), Niedervoltage und elektrischer Alternans (Erguss).' },
        { l: 'O₂ hochdosiert', any: ['o2'], pts: 2, by: 6, why: 'Schock mit SpO₂ 89 % und Atemnot: 15 l/min über Reservoirmaske.' },
        { l: 'Lagerung flach bzw. Oberkörper leicht erhöht', any: ['flach', 'ohl_leicht'], pts: 1, why: 'Keine Vorlastsenkung durch Herzbettlagerung, keine Schocklage.' },
        { l: 'Keine Vorlastsenker / Analgetika im Schock', none: ['nitro', 'furosemid', 'herzbett', 'morphin'], pts: 2, why: 'Nitro, Furosemid, Herzbettlage und Morphin senken die Vorlast bzw. den Blutdruck – Kreislaufstillstand droht.' },
        { l: 'Zugang + VEL', all: ['iv', 'vel'], pts: 2, by: 12, why: 'VEL 250–500 ml stützt die Füllung des rechten Ventrikels – unter RR- und Auskultationskontrolle.' },
        { l: 'Kein ASS / Heparin', none: ['ass', 'heparin'], pts: 1, why: 'Erguss / Tamponade: Einblutungsgefahr ins Perikard.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 4, why: 'Obstruktiver Schock: Ultraschall, Katecholamine und Perikardiozentese sind ärztlich.' },
        { l: 'Voranmeldung', any: ['voranmeldung'], pts: 1, why: 'Schockraum mit Echo und Punktionsbereitschaft – Zeitgewinn.' }
      ],
      dx: { opts: ['Perikardtamponade bei Perimyokarditis (obstruktiver Schock)', 'Spannungspneumothorax', 'Lungenarterienembolie', 'Rechtsherzinfarkt (inferiorer STEMI)', 'Kardiogener Schock bei Myokarditis'], ok: 0, pts: 3 },
      target: 'pci', targetPts: 2,
      teach: [
        'Schmerz weg + Luftnot + Schwindel bei bekannter Perikarditis ist keine Besserung: Der Erguss trennt die Perikardblätter (Reiben weg) und füllt den Herzbeutel – Tamponade.',
        'Beck-Trias: Hypotonie, prall gestaute Halsvenen, leise Herztöne; dazu Pulsus paradoxus (> 10 mmHg), Kußmaul-Zeichen, freie Lunge mit sonorem Klopfschall.',
        'EKG: Perimyokarditis mit diffusen, muldenförmigen ST-Hebungen ohne reziproke Senkungen; der Erguss zeigt sich als Niedervoltage und elektrischer Alternans.',
        'Kein eigener BPR: leitsymptomorientiert (BPR Schock, Nichttraumatischer Brustschmerz). Flach lagern, O₂ hochdosiert (SAA Sauerstoff), 2 großlumige Zugänge, VEL 250–500 ml.',
        'Verboten: Glyceroltrinitrat (Vorlastkollaps; SAA-KI Schock / RRsys < 100), Furosemid, Herzbettlagerung, Morphin im Schock; ASS / Heparin erhöhen die Einblutungsgefahr.',
        'Die Entlastung (sonografisch gesteuerte Perikardiozentese) ist ärztlich – Notarzt früh, Load-and-Go in ein Zentrum mit Echo, Herzkatheter und Herzchirurgie. Bei PEA an die Tamponade (HITS) denken.',
        'Kompendium Perikarditis/Perikardtamponade: Ziel-SpO₂ 94–96 % stammt aus dem BPR ACS; die SAA Sauerstoff nennt allgemein 92–96 %, im Schock mit Atemnot zunächst hochdosiert.'
      ],
      bpr: {
        t: 'Perikardtamponade bei Perimyokarditis (obstruktiver Schock)', src: TB('A2_Kardio_Perikarditis_Perikardtamponade'), s: '106–107',
        zeichen: ['Schmerz rückläufig, Luftnot und Schwindel zunehmend nach Perikarditis', 'Beck-Trias: RR 88/64, gestaute Halsvenen, leise Herztöne', 'Pulsus paradoxus 16 mmHg, Lunge frei, Klopfschall sonor', 'EKG: diffuse ST-Hebungen, Niedervoltage, elektrischer Alternans'],
        vorgehen: ['Flach lagern (keine Herzbettlage, keine Schocklage), O₂ 15 l/min', '12-Kanal-EKG, RR beidseits, Pads kleben', '2 großlumige Zugänge, VEL 250–500 ml unter Kontrolle', 'Notarzt nachfordern, Katecholamin-Perfusor vorbereiten', 'Load-and-Go, Voranmeldung Zentrum mit Echo / Herzchirurgie'],
        cave: ['Kein Nitro, kein Furosemid, kein Morphin im Schock.', 'Kein ASS / Heparin bei Erguss.', 'Keine Thoraxentlastungspunktion ohne Spannungspneumothorax.']
      }
    },
    // ===================================================================== Perimyokarditis mit VT (Schritt 39.4)
    {
      id: 'myokarditis', title: 'Nach dem Training', cat: 'Kardiologie', level: 3, kg: 78,
      alarm: 'RTW 1/83-2: Sportplatz, männlich, 29 Jahre, Brustschmerzen und Luftnot nach dem Fußballtraining.',
      scene: 'Am Spielfeldrand sitzt ein junger Fußballer vornübergebeugt auf der Bank, blass und verschwitzt, und hält sich die Brust. Der Trainer: „Beim Auslaufen hat er plötzlich angehalten. Er will gleich zu Fuß zum Auto gehen.“',
      start: { hf: 122, rrs: 92, rrd: 58, spo2: 89, af: 24, bz: 102, temp: 37.9, gcs: 15, nrs: 7, etco2: 33 },
      rhythm: 'tachy', ekg12: 'perikard', rhythmAfter: [{ after: 'kardioversion', r: 'sinus' }],
      drift: [
        { k: 'spo2', d: -0.3, lim: -4, until: ['o2nasal', 'o2'] },
        { k: 'rrs', d: -0.6, lim: -6, until: ['kardioversion'] }
      ],
      res: {
        lage: 'Sportplatz, Einsatzstelle sicher. Der RTW kann bis an den Spielfeldrand fahren. Trainer und Mitspieler sind da.',
        ersteindruck: 'Kritisch: blass, kaltschweißig, Brustschmerz und Luftnot, spricht in kurzen Sätzen.',
        atemweg: 'Atemweg frei, er spricht in kurzen Sätzen.',
        haut: 'Blass, kaltschweißig, kühle Hände. Rekapillarisierung 3 s. Halsvenen nicht gestaut.',
        puls: 'Radialispuls schnell, unregelmäßig durch Extraschläge, mäßig gefüllt.',
        rr_beide: 'RR rechts 92/58, links 90/56 mmHg – kein relevanter Seitenunterschied, Pulse seitengleich.',
        monitor: 'Monitor-EKG: Sinustachykardie {hf}/min mit gehäuften ventrikulären Extrasystolen, teils als Paare.',
        ekg12: 'Das 12-Kanal-EKG ist geschrieben. Befunde es selbst (siehe Bild). Dazu: gehäufte VES.',
        ekg_rechts: 'V2R–V4R ohne zusätzliche Hebungen.',
        telemetrie: 'EKG an die Klinik übertragen. Kardiologe: „Diffuse Hebungen ohne Spiegelbild, eher Perimyokarditis – aber wir können keinen Infarkt ausschließen. Bringt ihn direkt zu uns, Herzkatheter ist bereit.“',
        sampler: 'S: Brustschmerz, Luftnot, Herzstolpern seit 45 min. A: keine bekannt. M: keine Dauermedikation, keine Potenzmittel, keine Blutverdünner. P: vor 16 Tagen fieberhafter Infekt mit Halsschmerzen, seit 3 Tagen wieder volles Training; keine Blutungen, keine OP. L: Mittagessen vor 4 Stunden. E: beim Auslaufen plötzlich Druck und Stechen in der Brust. R: keine, Nichtraucher.',
        opqrst: 'O: vor 45 min beim Auslaufen. P: schlimmer beim Einatmen und Hinlegen, besser vornübergebeugt. Q: Druck und Stechen. R: keine Ausstrahlung. S: NRS 7. T: seitdem anhaltend.',
        nrs: 'Schmerz NRS {nrs} von 10.',
        bz: 'Blutzucker {bz} mg/dl.',
        temp: 'Temperatur {temp} °C.',
        pupillen: 'Pupillen isokor, Lichtreaktion prompt.',
        neuro: 'Keine neurologischen Ausfälle.',
        bodycheck: 'Keine Verletzungen, keine Beinschwellung.',
        immobil: 'Du verbietest ihm zu laufen – er kommt auf der Trage in den RTW, der Trainer trägt die Tasche.',
        o2nasal: { t: 'Sauerstoff 4 l/min über Nasenbrille, titriert. Die Sättigung steigt.', fx: { spo2: 5 } },
        o2: { t: 'Sauerstoff über Maske. Die Sättigung steigt.', fx: { spo2: 6 } },
        ohl_leicht: 'Oberkörper leicht erhöht (15–30°) auf der Trage.',
        herzbett: { t: 'Oberkörper hoch, Beine tief. Der Blutdruck fällt etwas.', fx: { rrs: -6 }, warn: 'RR 92/58 mit Stauungszeichen: Oberkörper nur leicht erhöht (15–30°), keine stärkere Vorlastsenkung.' },
        schocklage: { t: 'Beine hoch. Die Luftnot nimmt zu.', fx: { spo2: -3, af: 3 }, err: 'Beginnende Linksherzinsuffizienz (feinblasige RG): keine Schocklage.' },
        pads: 'Klebeelektroden sitzen, Defibrillator im Monitorbetrieb – bereit für Kardioversion oder Defibrillation.',
        iv: 'Venöser Zugang am Unterarm.',
        vel: { t: 'VEL läuft langsam.', warn: 'Beginnende Stauung: Volumen höchstens als Testbolus 125–250 ml mit Auskultation.' },
        ass: 'ASS 250 mg i.v. (BPR ACS: ST-Hebung, Aortensyndrom ausgeschlossen).',
        heparin: 'Heparin 5.000 I.E. i.v. (BPR ACS).',
        morphin: { t: 'Morphin 2 mg i.v. Der Schmerz lässt etwas nach.', fx: { nrs: -2, rrs: -3 }, warn: 'RR 92/58: Morphin nur in kleinen Schritten, Blutdruck und Atmung eng kontrollieren.' },
        nitro: { t: 'Nitrospray gegeben. Der Blutdruck fällt deutlich.', fx: { rrs: -18, hf: 8 }, err: 'SAA Glyceroltrinitrat: keine Anwendung bei RRsys < 100 mmHg.' },
        metoprolol: { t: 'Metoprolol aufgezogen.', err: 'SAA Metoprolol: keine Anwendung bei RRsys < 120 mmHg und akuter Herzinsuffizienz (Stauung).' },
        kardioversion: { t: 'Synchronisierte Kardioversion 150 J (SYNC-Marker auf jedem QRS). Nach dem Schock: Sinusrhythmus um 95/min, er öffnet die Augen.', fx: { hf: -91, rrs: 35, rrd: 20, gcs: 11, spo2: 4 } },
        amiodaron: { t: 'Amiodaron aufgezogen.', err: 'Amiodaron gibt der NotSan laut SAA nur in der Reanimation – bei der VT mit Puls entscheidet der Notarzt.' },
        kompression: { t: 'Du beginnst mit der Herzdruckmassage.', err: 'Karotispuls tastbar: kein Kreislaufstillstand – synchronisierte Kardioversion statt Herzdruckmassage.' },
        na: 'Leitstelle: NEF alarmiert, Eintreffen in ca. 10 Minuten.',
        voranmeldung: 'Kardiologisches Zentrum mit 24/7-Herzkatheter und Intensivstation vorangemeldet: V.a. Perimyokarditis, DD STEMI, ggf. Zustand nach VT / Kardioversion.'
      },
      events: [
        { t: 4, text: 'Er sagt: „Mir geht’s schon besser, ich kann selbst gehen.“' },
        { t: 8, rh: 'vt', fx: { hf: 63, rrs: -22, rrd: -14, gcs: -12, spo2: -4 }, text: 'Im RTW verdreht er plötzlich die Augen und reagiert nicht mehr. Monitor: regelmäßige Breitkomplextachykardie um 185/min. Karotispuls schwach tastbar, Atmung vorhanden.' },
        { after: 'kardioversion', d: 1, text: 'Er ist wieder wach: „Was war los?“' }
      ],
      score: [
        { l: 'Gehverbot / Transport auf der Trage', any: ['immobil'], pts: 2, by: 5, why: 'Belastung bei Myokarditis kann Kammerflimmern auslösen – nie laufen lassen.' },
        { l: 'Defi-Pads früh geklebt', any: ['pads'], pts: 2, by: 8, why: 'Gehäufte VES bei V.a. Myokarditis: Rhythmusereignis jederzeit möglich.' },
        { l: 'Thorax auskultiert', any: ['th_a', 'auskult'], pts: 1, by: 8, why: 'Feinblasige Rasselgeräusche basal: beginnende Linksherzinsuffizienz.' },
        { l: '12-Kanal-EKG', any: ['ekg12'], pts: 2, by: 8, why: 'Diffuse muldenförmige ST-Hebungen ohne Spiegelbild – Perimyokarditis, aber STEMI präklinisch nicht ausschließbar.' },
        { l: 'Sauerstoff titriert', any: ['o2nasal', 'o2'], pts: 1, by: 8, why: 'SpO₂ 89 %: O₂ nach BPR ACS auf 94–96 % titrieren.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 5, why: 'ST-Hebung, Stauung, Hypotonie, gehäufte VES.' },
        { l: 'Zugang + ASS + Heparin', all: ['iv', 'ass', 'heparin'], pts: 2, why: 'ST-Hebung: wie STEMI nach BPR ACS behandeln (Aortensyndrom vorher ausgeschlossen).' },
        { l: 'Kein Nitro, kein Metoprolol', none: ['nitro', 'metoprolol'], pts: 2, why: 'RRsys 92 mmHg und Stauung: beide kontraindiziert.' },
        { l: 'Kardioversion der instabilen VT', any: ['kardioversion'], pts: 4, by: 13, why: 'VT mit Puls, bewusstlos und hypoton: synchronisierte Kardioversion 150 J (SAA Kardioversion).' },
        { l: '12-Kanal-EKG nach der Kardioversion', after: ['ekg12', 'kardioversion'], pts: 1, why: 'Nach jeder Rhythmusintervention ein neues 12-Kanal-EKG.' },
        { l: 'Voranmeldung', any: ['voranmeldung'], pts: 1, why: 'Herzkatheter-Zentrum mit Intensivstation, EKG telemetrisch.' }
      ],
      dx: { opts: ['Akute Perimyokarditis mit beginnender Herzinsuffizienz und instabiler VT', 'Vorderwand-STEMI', 'Perikardtamponade', 'Lungenarterienembolie', 'Hypertrophe Kardiomyopathie mit Belastungssynkope'], ok: 0, pts: 3 },
      target: 'pci', targetPts: 2,
      teach: [
        'Junger Sportler, Infekt vor gut 2 Wochen, zu früh zurück im Training, atem- und lageabhängiger Brustschmerz, Herzstolpern: an eine Myokarditis bzw. Perimyokarditis denken.',
        'Striktes Geh- und Belastungsverbot: Katecholamine bei Belastung können am entzündeten Myokard Kammerflimmern auslösen. Defi-Pads früh kleben.',
        'Diffuse muldenförmige ST-Hebungen ohne reziproke Senkungen sprechen für die Perimyokarditis – präklinisch ist ein STEMI aber nicht sicher ausschließbar: nach BPR ACS behandeln (ASS 250 mg, Heparin 5.000 I.E. nach Ausschluss Aortensyndrom), PCI-Zentrum.',
        'Sauerstoff: BPR ACS Ziel 94–96 % (SAA Sauerstoff allgemein 92–96 %). RRsys < 100 mmHg: kein Nitro; Metoprolol bei RRsys < 120 mmHg und Stauung kontraindiziert.',
        'VT mit tastbarem Puls, bewusstlos und hypoton: BPR Instabile Tachykardie → synchronisierte Kardioversion 150 J (SAA). Keine Herzdruckmassage, solange ein Puls tastbar ist; Amiodaron bei Tachykardie nur durch den Notarzt.',
        'Nach der Kardioversion: neues 12-Kanal-EKG, Re-Evaluation mindestens alle 5 min, Reanimationsbereitschaft, Voranmeldung im Herzkatheter-Zentrum.'
      ],
      bpr: {
        t: 'Perimyokarditis mit instabiler VT', src: TB('A2_Kardio_Myokarditis'), s: '116–117, 139–140',
        zeichen: ['Infekt vor 16 Tagen, Training zu früh wieder aufgenommen', 'atem-/lageabhängiger Brustschmerz, Herzstolpern, Luftnot', 'diffuse ST-Hebungen ohne Spiegelbild, gehäufte VES', 'nach 8 min: VT 185/min mit Puls, bewusstlos'],
        vorgehen: ['Gehverbot, Trage, Pads kleben, Monitoring', '12-Kanal-EKG, RR beidseits, O₂ titriert (94–96 %)', 'Zugang, ASS 250 mg + Heparin 5.000 I.E. (BPR ACS)', 'Instabile VT: SYNC-Kardioversion 150 J, danach 12-Kanal-EKG', 'Notarzt, Voranmeldung Herzkatheter-Zentrum'],
        cave: ['Kein Nitro bei RRsys < 100, kein Metoprolol.', 'Keine Schocklage bei Stauung.', 'Puls tastbar: Kardioversion, keine Herzdruckmassage.']
      }
    },
    // ===================================================================== Endokarditis mit Sepsis und Hirnembolie (Schritt 39.4)
    {
      id: 'endokarditis', title: 'Seit Wochen nicht mehr fit', cat: 'Kardiologie', level: 3, kg: 84,
      alarm: 'RTW 1/83-1: Wohnung, männlich, 66 Jahre, Atemnot und Fieber.',
      scene: 'Ein älterer Mann sitzt schwer atmend am Küchentisch, blass und verschwitzt. Seine Frau: „Seit drei Wochen ist er nicht mehr fit, nachts nass geschwitzt. Seit zwei Stunden bekommt er keine Luft mehr.“',
      start: { hf: 118, rrs: 94, rrd: 58, spo2: 86, af: 26, bz: 112, temp: 38.9, gcs: 14, nrs: 0, etco2: 30 },
      rhythm: 'tachy', ekg12: 'normal',
      evm: [4, 4, 6],   // GCS 14 = E4 V4 M6 (desorientiert)
      drift: [
        { k: 'spo2', d: -0.4, lim: -5, until: ['o2', 'o2nasal', 'cpap'] },
        { k: 'rrs', d: -0.8, lim: -10, until: ['vel'] }
      ],
      res: {
        lage: 'Wohnung im Erdgeschoss, Einsatzstelle sicher. Die Ehefrau öffnet.',
        ersteindruck: 'Kritisch: Atemnot in Ruhe, blass-marmoriert, kaltschweißig, leicht verwirrt.',
        atemweg: 'Atemweg frei, er spricht in kurzen Sätzen.',
        haut: 'Blass, an den Knien marmoriert, kaltschweißig. Rekapillarisierung 3,5 s. Halsvenen nicht gestaut.',
        puls: 'Radialispuls schnell, regelmäßig, schwach gefüllt.',
        rr_beide: 'RR rechts 94/58, links 92/58 mmHg – kein relevanter Seitenunterschied.',
        monitor: 'Monitor-EKG: Sinustachykardie {hf}/min.',
        ekg12: 'Das 12-Kanal-EKG ist geschrieben. Befunde es selbst (siehe Bild). Dazu: leichte ST-Senkungen V4–V6, keine ST-Hebungen.',
        sampler: 'S: Atemnot seit 2 Stunden, seit 3 Wochen schlapp, Nachtschweiß, 4 kg abgenommen. A: keine bekannt. M: Ramipril, Torasemid. P: bekannte Undichtigkeit der Mitralklappe; vor 4 Wochen Zahn gezogen, ohne Antibiotikum. L: kaum gegessen, viel Tee. E: Atemnot im Sitzen, schlimmer im Liegen. R: Klappenfehler, früher Raucher.',
        opqrst: 'Keine Schmerzen – „nur die Luft fehlt und mir ist abwechselnd heiß und kalt“.',
        nrs: 'Keine Schmerzen (NRS {nrs}).',
        bz: 'Blutzucker {bz} mg/dl.',
        temp: 'Temperatur {temp} °C.',
        pupillen: 'Pupillen isokor, Lichtreaktion prompt.',
        neuro: 'Motorik und Sensibilität an allen Extremitäten seitengleich, Sprache flüssig, Mundwinkel symmetrisch.',
        befast: 'BE-FAST unauffällig: kein Schwindel, Sehen normal, Gesicht symmetrisch, Arme halten, Sprache flüssig.',
        bodycheck: 'An Handflächen und Fußsohlen schmerzlose rötliche Flecken, an zwei Fingerbeeren kleine schmerzhafte Knötchen; unter mehreren Fingernägeln feine strichförmige Blutungen. Keine Verletzungen, keine Beinschwellung.',
        o2: { t: 'Sauerstoff über Maske, titriert. Die Sättigung steigt.', fx: { spo2: 8 } },
        o2nasal: { t: 'Sauerstoff über Nasenbrille. Die Sättigung steigt nur wenig.', fx: { spo2: 3 } },
        cpap: { t: 'CPAP-Maske angelegt. Die Sättigung steigt, der Blutdruck fällt etwas.', fx: { spo2: 7, rrs: -6 }, warn: 'SAA CPAP / NIV: KI hämodynamische Instabilität / Schock (RRsys < 90). Bei RR 94/58 und drohendem septischen Schock zuerst O₂ über Maske, CPAP nur nach Abwägung mit engmaschiger RR-Kontrolle.' },
        ohl_leicht: 'Oberkörper etwa 30° erhöht.',
        herzbett: { t: 'Oberkörper hoch, Beine tief. Der Blutdruck fällt.', fx: { rrs: -8 }, err: 'Sepsis mit RR 94/58: keine Herzbettlagerung – Beine tief senkt die Vorlast weiter.' },
        schocklage: { t: 'Beine hoch. Die Atemnot nimmt deutlich zu.', fx: { spo2: -4, af: 4 }, err: 'Lungenstauung mit Rasselgeräuschen: keine Schocklage.' },
        iv: 'Zugang am Unterarm, streng aseptisch gelegt (Sprühdesinfektion, Einwirkzeit abgewartet).',
        vel: { t: 'VEL als 250-ml-Bolus, danach Auskultation: Rasselgeräusche unverändert, der Blutdruck steigt etwas.', fx: { rrs: 10, rrd: 5, hf: -6 } },
        druckinf: { t: 'VEL läuft im Schuss. Die Rasselgeräusche nehmen zu.', fx: { spo2: -4, rrs: 6 }, err: 'Lungenstauung: Volumen nur in kleinen Boli (z. B. 250 ml) mit Auskultation, Ziel-MAP ≥ 65 mmHg.' },
        nitro: { t: 'Nitrospray gegeben. Der Blutdruck fällt deutlich.', fx: { rrs: -15, hf: 6 }, err: 'SAA Glyceroltrinitrat: KI bei RRsys < 100 mmHg und Schock; Vorsicht bei Klappenfehlern.' },
        furosemid: { t: 'Furosemid 20 mg i.v. Der Blutdruck fällt.', fx: { rrs: -6 }, err: 'Sepsis mit RR 94/58: relative Hypovolämie (SAA Furosemid: KI Hypovolämie, Hypotonie nur nach Abwägung) – zurückhalten.' },
        paracetamol: { t: 'Paracetamol vorbereitet.', err: 'SAA Paracetamol: beim Erwachsenen nur bei Schmerzen NRS ≥ 3 – Fiebersenkung ist keine Indikation, er hat keine Schmerzen.' },
        ass: { t: 'ASS aufgezogen.', err: 'SAA ASS: nur bei ACS – kein Fiebersenker. Nach der Hirnembolie nach BPR Schlaganfall ohnehin kein ASS.' },
        heparin: { t: 'Heparin aufgezogen.', err: 'Kein ACS – und bei septischer Hirnembolie droht eine Einblutung: kein Heparin.' },
        urapidil: { t: 'Urapidil aufgezogen.', err: 'BPR Schlaganfall: RR-Senkung erst ab 220/120 mmHg – RR 145/85 bleibt unangetastet.' },
        na: 'Leitstelle: NEF alarmiert, Eintreffen in ca. 8 Minuten.',
        voranmeldung: 'Maximalversorger mit Stroke Unit / Thrombektomie, Kardiologie und Intensivstation vorangemeldet: V.a. Endokarditis mit Sepsis und Hirnembolie, Symptombeginn genannt – Lyse kontraindiziert.'
      },
      events: [
        { t: 8, fx: { rrs: 51, rrd: 27, gcs: -1 }, res: {
            neuro: 'Rechter Arm sinkt ab und ist kraftlos, rechter Mundwinkel hängt. Er findet keine Worte mehr (Aphasie).',
            befast: 'BE-FAST positiv: Gesicht rechts hängt, rechter Arm sinkt ab, Sprache gestört (Aphasie). Beginn eben, Uhrzeit notiert.' },
          text: 'Seine Frau ruft: „Er spricht so komisch!“ Der rechte Mundwinkel hängt, der rechte Arm fällt herunter.' },
        { t: 14, text: 'Die Ehefrau fragt, ob er „so eine Spritze gegen den Schlaganfall“ bekommt, wie ihr Nachbar damals.' }
      ],
      score: [
        { l: 'Thorax auskultiert', any: ['th_a', 'auskult'], pts: 1, by: 8, why: 'Feuchte Rasselgeräusche basal und ein neues lautes Systolikum – Leitbefund der Endokarditis.' },
        { l: 'Haut / Bodycheck', any: ['bodycheck'], pts: 1, by: 12, why: 'Janeway-Läsionen, Osler-Knötchen, Splitterblutungen gezielt suchen.' },
        { l: 'Sepsis erkannt (Temperatur + qSOFA)', all: ['temp', 'qsofa'], alt: [['temp', 'news2']], pts: 2, by: 10, why: 'Fieber 38,9 °C, qSOFA 3 → BPR Sepsis.' },
        { l: 'Sauerstoff', any: ['o2', 'o2nasal', 'cpap'], pts: 2, by: 6, why: 'SpO₂ 86 %: Ziel 92–96 % (BPR Sepsis / SAA Sauerstoff).' },
        { l: 'Zugang + VEL-Bolus', all: ['iv', 'vel'], pts: 2, by: 12, why: 'Aseptischer Zugang, VEL in kleinen Boli mit Auskultation (Ziel-MAP ≥ 65).' },
        { l: 'Kein Nitro, kein Furosemid', none: ['nitro', 'furosemid'], pts: 2, why: 'RRsys 94 mmHg bei Sepsis: Vorlastsenkung und Diurese verschlechtern den Kreislauf.' },
        { l: 'Kein Paracetamol als Fiebersenker', none: ['paracetamol'], pts: 1, why: 'SAA Paracetamol: Erwachsene nur bei Schmerzen NRS ≥ 3.' },
        { l: 'BE-FAST / Neurologie geprüft', any: ['befast', 'neuro'], pts: 2, by: 14, why: 'Plötzliche Hemiparese und Aphasie: septische Hirnembolie – Uhrzeit, BE-FAST, Stroke Unit.' },
        { l: 'Kein ASS, kein Heparin, kein Urapidil', none: ['ass', 'heparin', 'urapidil'], pts: 2, why: 'BPR Schlaganfall: keine Antikoagulation, RR-Senkung erst ab 220/120 mmHg; Endokarditis = Lyse-KI.' },
        { l: 'Notarzt nachgefordert', any: ['na'], pts: 2, by: 6, why: 'Drohender septischer Schock, Hypoxie, später fokales Defizit.' },
        { l: 'Voranmeldung', any: ['voranmeldung'], pts: 1, why: 'Stroke Unit mit Thrombektomie, Kardiologie, Intensivstation – Hinweis Lyse-KI.' }
      ],
      dx: { opts: ['Infektiöse Endokarditis mit Sepsis, Linksherzinsuffizienz und septischer Hirnembolie', 'Pneumonie mit Sepsis und zusätzlichem Schlaganfall', 'Akutes Koronarsyndrom mit kardiogenem Schock', 'Hypertensive Entgleisung mit Lungenödem', 'Urosepsis'], ok: 0, pts: 3 },
      target: 'stroke', targetPts: 2,
      teach: [
        'Klappenfehler + Zahneingriff in den letzten 6 Wochen + wochenlanger Leistungsknick, Fieber, Nachtschweiß + neues Herzgeräusch: an eine infektiöse Endokarditis denken. Fehlendes Fieber schließt sie nicht aus.',
        'Hautzeichen unter E gezielt suchen: Janeway-Läsionen (schmerzlos, Hand-/Fußsohlen), Osler-Knötchen (schmerzhaft, Fingerbeeren), Splitterblutungen unter den Nägeln.',
        'Kein eigener BPR: leitsymptomorientiert nach BPR Sepsis (qSOFA, O₂-Ziel 92–96 %, VEL – bei Lungenstauung in 250-ml-Boli mit Auskultation, Ziel-MAP ≥ 65 mmHg), aseptischer Zugang.',
        'RRsys < 100 mmHg: kein Nitro; Furosemid bei Sepsis zurückhalten; Paracetamol beim Erwachsenen nur bei Schmerzen NRS ≥ 3, ASS nur beim ACS – beide keine Fiebersenker nach SAA.',
        'CPAP: SAA nennt hämodynamische Instabilität / Schock / RRsys < 90 als KI – bei drohendem septischem Schock zuerst O₂ über Maske.',
        'Septische Hirnembolie: BPR Schlaganfall (BE-FAST, Uhrzeit, O₂-Ziel 94–98 %, kein ASS / Heparin, RR-Senkung erst ab 220/120 mmHg). Endokarditis ist eine absolute Lyse-Kontraindikation – bei der Übergabe ausdrücklich nennen; Thrombektomie bleibt möglich.',
        'Ziel: Maximalversorger mit Stroke Unit / Thrombektomie, Kardiologie (TEE) und Intensivstation, Load-and-Go mit Notarzt.'
      ],
      bpr: {
        t: 'Endokarditis mit Sepsis und septischer Hirnembolie', src: TB('A2_Kardio_Endokarditis'), s: '155–158',
        zeichen: ['Mitralklappenfehler, Zahnextraktion vor 4 Wochen ohne Antibiotikum', '3 Wochen Leistungsknick, Nachtschweiß, Fieber 38,9 °C', 'neues Systolikum, feuchte RG basal, qSOFA 3', 'Janeway-Läsionen, Osler-Knötchen, Splitterblutungen', 'nach 8 min: Hemiparese rechts, Aphasie, RR 145/85'],
        vorgehen: ['O₂ über Maske (Ziel 92–96 %, nach Embolie 94–98 %)', 'Oberkörper ca. 30°, aseptischer Zugang, VEL 250-ml-Boli mit Auskultation', 'qSOFA / Temperatur, Bodycheck mit Hautzeichen', 'Embolie: BE-FAST, Uhrzeit, BZ, Zugang am nicht gelähmten Arm', 'Notarzt, Voranmeldung Stroke Unit / Thrombektomie – Lyse-KI nennen'],
        cave: ['Kein Nitro, kein Furosemid bei RRsys 94.', 'Kein Paracetamol / ASS als Fiebersenker.', 'Kein ASS, Heparin, Urapidil nach der Embolie.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
