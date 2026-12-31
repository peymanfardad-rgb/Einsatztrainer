/* Schemata & Scores zum Selbstberechnen im Fall (Gruppe Σ).
 * Kriterien und Punkte wie in data/scores.js (Quelle: „Notfallmedizinische Schemata & Scores – Gesamtübersicht (SAA BPR 2025)“).
 *
 * Schema: { id, name, type: 'toggle' | 'levels' | 'input', items, result(sum, sel) → { big, txt, bad }, truth(pt) → Musterlösung }
 *   toggle: items [{ k, l, pts, need? }]     → Auswahl: { k: true/false }
 *   levels: items [{ k, l, opts: [[Text, Punkte]], need? }] → Auswahl: { k: Index der Option }
 *   input:  items [{ k, l, need? }]          → Eingabe einer Zahl (Schockindex)
 *   need: Messwert, ohne den das Kriterium nicht beurteilbar ist ('hf', 'rr', 'spo2', 'af', 'gcs', 'temp')
 * pt (Patient im Fall): { age, hf, rrs, spo2, af, gcs, temp, o2, copd, facts, seen }
 * FACTS: Musterlösung für Kriterien, die nicht aus Messwerten folgen (aus den Befundtexten der Fälle).
 */
(function () {
  const f = (pt, s, k) => !!((pt.facts[s] || []).includes(k));
  const idx = (v, lims) => { let i = 0; while (i < lims.length && v > lims[i]) i++; return i; };
  const n = (x) => (Math.round(x * 100) / 100).toLocaleString('de-DE');

  const S = [
    { id: 'news2', name: 'NEWS2-Score', type: 'levels', early: true,
      items: [
        { k: 'af', l: 'Atemfrequenz /min', need: 'af', opts: [['≤ 8', 3], ['9–11', 1], ['12–20', 0], ['21–24', 2], ['≥ 25', 3]] },
        { k: 'spo2', l: 'SpO₂ (Skala 1)', need: 'spo2', opts: [['≤ 91 %', 3], ['92–93 %', 2], ['94–95 %', 1], ['≥ 96 %', 0]] },
        { k: 'o2', l: 'Sauerstoffgabe', opts: [['Raumluft', 0], ['Sauerstoff', 2]] },
        { k: 'temp', l: 'Temperatur °C', need: 'temp', opts: [['≤ 35,0', 3], ['35,1–36,0', 1], ['36,1–38,0', 0], ['38,1–39,0', 1], ['≥ 39,1', 2]] },
        { k: 'rr', l: 'RR systolisch mmHg', need: 'rr', opts: [['≤ 90', 3], ['91–100', 2], ['101–110', 1], ['111–219', 0], ['≥ 220', 3]] },
        { k: 'hf', l: 'Herzfrequenz /min', need: 'hf', opts: [['≤ 40', 3], ['41–50', 1], ['51–90', 0], ['91–110', 1], ['111–130', 2], ['≥ 131', 3]] },
        { k: 'bw', l: 'Bewusstsein (ACVPU)', need: 'gcs', opts: [['Alert (wach, orientiert)', 0], ['C / V / P / U', 3]] }
      ],
      // COPD: SpO₂-Skala 2 (eigene Optionen, siehe forCase)
      spo2Scale2: { k: 'spo2', l: 'SpO₂ (Skala 2, Hyperkapnie)', need: 'spo2', opts: [['≤ 83 %', 3], ['84–85 %', 2], ['86–87 %', 1], ['88–92 % (oder ≥ 93 % ohne O₂)', 0], ['93–94 % mit O₂', 1], ['95–96 % mit O₂', 2], ['≥ 97 % mit O₂', 3]] },
      truth: (pt) => ({
        af: idx(pt.af, [8, 11, 20, 24]),
        spo2: pt.copd ? (pt.spo2 <= 83 ? 0 : pt.spo2 <= 85 ? 1 : pt.spo2 <= 87 ? 2 : (pt.spo2 <= 92 || !pt.o2) ? 3 : pt.spo2 <= 94 ? 4 : pt.spo2 <= 96 ? 5 : 6) : idx(pt.spo2, [91, 93, 95]),
        o2: pt.o2 ? 1 : 0, temp: idx(pt.temp, [35, 36, 38, 39]), rr: idx(pt.rrs, [90, 100, 110, 219]), hf: idx(pt.hf, [40, 50, 90, 110, 130]), bw: pt.gcs < 15 ? 1 : 0 }),
      result: (sum, sel, def) => {
        const red = def.items.some(it => sel[it.k] != null && it.opts[sel[it.k]][1] === 3);
        const r = sum >= 7 ? 'hohes Risiko (Red Flag)' : sum >= 5 ? 'moderates Risiko – Trigger BPR Sepsis' : red ? 'mind. moderates Risiko (3 Punkte in einem Parameter)' : 'leichtes Risiko';
        return { big: `${sum} Punkte`, txt: r, bad: sum >= 5 || red };
      } },

    { id: 'qsofa', name: 'qSOFA-Score', type: 'toggle',
      items: [{ k: 'rr', l: 'RR systolisch ≤ 100 mmHg', pts: 1, need: 'rr' }, { k: 'af', l: 'Atemfrequenz ≥ 22/min', pts: 1, need: 'af' }, { k: 'gcs', l: 'eingeschränkter mentaler Status (GCS < 15)', pts: 1, need: 'gcs' }],
      truth: (pt) => ({ rr: pt.rrs <= 100, af: pt.af >= 22, gcs: pt.gcs < 15 }),
      result: (sum) => ({ big: `${sum} / 3 Punkte`, txt: sum >= 2 ? 'positiv: hohes Risiko – bei Infektverdacht BPR Sepsis' : 'unter 2: schließt Sepsis nicht aus (NEWS2 ergänzen)', bad: sum >= 2 }) },

    { id: 'si', name: 'Schockindex', type: 'input',
      items: [{ k: 'si', l: 'Schockindex = Herzfrequenz / RR systolisch', need: 'hf', need2: 'rr' }],
      truth: (pt) => ({ si: Math.round(pt.hf / pt.rrs * 100) / 100 }),
      result: (v) => v == null || isNaN(v) ? { big: '–', txt: 'Wert eintragen', bad: false } : { big: n(v), txt: v >= 1 ? 'ab 1,0: manifester Schock' : v > 0.9 ? 'über 0,9: Schockgefahr' : 'normal (0,5–0,7) bis grenzwertig', bad: v > 0.9 } },

    { id: 'wells', name: 'Wells-Score (LAE)', type: 'toggle',
      items: [{ k: 'tvt', l: 'klinische Zeichen einer TVT', pts: 3 }, { k: 'alt', l: 'alternative Diagnose unwahrscheinlicher', pts: 3 }, { k: 'prior', l: 'frühere LAE oder TVT', pts: 1.5 }, { k: 'op', l: 'frische OP oder Immobilisation (letzter Monat)', pts: 1.5 }, { k: 'hf', l: 'Herzfrequenz > 100/min', pts: 1.5, need: 'hf' }, { k: 'tumor', l: 'aktive Tumorerkrankung', pts: 1 }, { k: 'haemo', l: 'Hämoptyse', pts: 1 }],
      truth: (pt) => ({ tvt: f(pt, 'wells', 'tvt'), alt: f(pt, 'wells', 'alt'), prior: f(pt, 'wells', 'prior'), op: f(pt, 'wells', 'op'), hf: pt.hf > 100, tumor: f(pt, 'wells', 'tumor'), haemo: f(pt, 'wells', 'haemo') }),
      result: (sum) => ({ big: `${n(sum)} Punkte`, txt: sum >= 5 ? 'Lungenembolie wahrscheinlich' : 'Lungenembolie unwahrscheinlich', bad: sum >= 5 }) },

    { id: 'wellstvt', name: 'Wells-Score (TVT)', type: 'toggle',
      items: [{ k: 'tumor', l: 'aktive Tumorerkrankung', pts: 1 }, { k: 'ruhig', l: 'Ruhigstellung / Parese des Beines', pts: 1 }, { k: 'bett', l: 'Bettruhe ≥ 3 Tage oder große OP < 3 Monate', pts: 1 }, { k: 'druck', l: 'Druckschmerz entlang der tiefen Venen', pts: 1 }, { k: 'bein', l: 'Schwellung des gesamten Beines', pts: 1 }, { k: 'ws3', l: 'Unterschenkel ≥ 3 cm Umfangsdifferenz', pts: 1 }, { k: 'oedem', l: 'einseitiges eindrückbares Ödem', pts: 1 }, { k: 'kollat', l: 'Kollateralvenen (nicht variköse)', pts: 1 }, { k: 'prior', l: 'frühere dokumentierte TVT', pts: 1 }, { k: 'alt', l: 'alternative Diagnose mindestens ebenso wahrscheinlich', pts: -2 }],
      truth: (pt) => Object.fromEntries(['tumor', 'ruhig', 'bett', 'druck', 'bein', 'ws3', 'oedem', 'kollat', 'prior', 'alt'].map(k => [k, f(pt, 'wellstvt', k)])),
      result: (sum) => ({ big: `${n(sum)} Punkte`, txt: sum >= 2 ? 'TVT wahrscheinlich (hohe Wahrscheinlichkeit)' : 'TVT unwahrscheinlich (niedrige Wahrscheinlichkeit)', bad: sum >= 2 }) },

    { id: 'spesi', name: 'sPESI', type: 'toggle',
      items: [{ k: 'age', l: 'Alter > 80 Jahre', pts: 1 }, { k: 'tumor', l: 'Krebserkrankung', pts: 1 }, { k: 'hl', l: 'chron. Herzinsuffizienz und / oder Lungenerkrankung', pts: 1 }, { k: 'hf', l: 'Herzfrequenz ≥ 110/min', pts: 1, need: 'hf' }, { k: 'rr', l: 'RR systolisch < 100 mmHg', pts: 1, need: 'rr' }, { k: 'spo2', l: 'SpO₂ < 90 %', pts: 1, need: 'spo2' }],
      truth: (pt) => ({ age: pt.age > 80, tumor: f(pt, 'spesi', 'tumor'), hl: pt.copd || f(pt, 'spesi', 'hl'), hf: pt.hf >= 110, rr: pt.rrs < 100, spo2: pt.spo2 < 90 }),
      result: (sum) => ({ big: `${sum} Punkte`, txt: sum >= 1 ? 'erhöhtes Risiko (30-Tage-Mortalität ca. 10,5 %)' : 'niedriges Risiko (ca. 1 %)', bad: sum >= 1 }) },

    { id: 'nexus', name: 'NEXUS-Kriterien', type: 'toggle',
      items: [{ k: 'neuro', l: 'Neurologisches Defizit', pts: 1 }, { k: 'druck', l: 'Druckschmerz Mittellinie der HWS', pts: 1 }, { k: 'gcs', l: 'GCS < 15', pts: 1, need: 'gcs' }, { k: 'intox', l: 'Intoxikation', pts: 1 }, { k: 'ablenk', l: 'Andere schmerzhafte (ablenkende) Verletzungen', pts: 1 }],
      applies: (c) => /Trauma|Sturz|Unfall|gestürzt/i.test(c.cat + ' ' + c.alarm + ' ' + c.title),
      na: 'Kein Trauma – die NEXUS-Kriterien sind hier nicht anwendbar.',
      truth: (pt) => ({ neuro: f(pt, 'nexus', 'neuro'), druck: f(pt, 'nexus', 'druck'), gcs: pt.gcs < 15, intox: f(pt, 'nexus', 'intox'), ablenk: f(pt, 'nexus', 'ablenk') }),
      result: (sum) => sum ? { big: 'HWS-Immobilisierung', txt: `Mindestens 1 Kriterium erfüllt (${sum})`, bad: true } : { big: 'Keine HWS-Immobilisierung', txt: 'Kein Kriterium erfüllt', bad: false } },

    // GCS (Fahrplan 28): Fälle geben E/V/M vor (c.evm) → jedes Item wird bewertet; nur Fälle mit eigenem Befundtext ohne c.evm: Summe (totalOnly)
    { id: 'gcsscore', ref: 'gcs', name: 'GCS (Glasgow Coma Scale)', type: 'levels', totalOnly: true,
      items: [
        { k: 'augen', l: 'Augen öffnen', need: 'gcs', opts: [['spontan', 4], ['auf Aufforderung', 3], ['auf Schmerzreiz', 2], ['keine Reaktion', 1]] },
        { k: 'verbal', l: 'Verbale Antwort', need: 'gcs', opts: [['orientiert', 5], ['desorientiert', 4], ['inadäquate Worte', 3], ['unverständliche Laute', 2], ['keine Reaktion', 1]] },
        { k: 'motorik', l: 'Motorische Antwort', need: 'gcs', opts: [['befolgt Aufforderungen', 6], ['gezielte Abwehr', 5], ['ungezielte Abwehr (normale Beugung)', 4], ['Beugesynergismen', 3], ['Strecksynergismen', 2], ['keine Reaktion', 1]] }
      ],
      // Kinder < 36 Monate: modifizierte Kinder-GCS (SAA/BPR 2025, Tabelle in data/scores.js)
      kidItems: [
        { k: 'augen', l: 'Augen öffnen (Kind < 36 Mon.)', need: 'gcs', opts: [['spontan', 4], ['auf Schreien', 3], ['auf Schmerzreiz', 2], ['keine Reaktion', 1]] },
        { k: 'verbal', l: 'Verbale Antwort (Kind < 36 Mon.)', need: 'gcs', opts: [['Plappern, Brabbeln', 5], ['Schreien, aber tröstbar', 4], ['Schreien, untröstbar', 3], ['Stöhnen, unverständliche Laute', 2], ['keine Reaktion', 1]] },
        { k: 'motorik', l: 'Motorische Antwort (Kind < 36 Mon.)', need: 'gcs', opts: [['spontane Bewegungen', 6], ['auf Schmerzreiz gezielt', 5], ['normale Beugeabwehr', 4], ['abnorme Abwehr', 3], ['Strecksynergismen', 2], ['keine Reaktion', 1]] }
      ],
      // Fall: E/V/M der letzten Bewusstseinsprüfung (pt.evm, js/faelle.js); exact = Fall gibt E/V/M vor → jedes Item wird bewertet
      truth: (pt) => {
        if (pt.evm) { const [e, v, m] = pt.evm; return { augen: 4 - e, verbal: 5 - v, motorik: 6 - m, total: e + v + m, exact: !!pt.gcsExact }; }
        const g = Math.max(3, Math.min(15, pt.gcs)), e = g >= 14 ? 4 : g >= 11 ? 3 : g >= 7 ? 2 : 1, r = g - e, m = Math.min(6, r - 1); return { augen: 4 - e, verbal: 5 - (r - m), motorik: 6 - m, total: g };
      },
      result: (sum, sel) => {
        // Kritik 10, F35: Zwischenstand ab dem ersten Teil, offene Teile werden genannt
        const open = [['augen', 'Augen'], ['verbal', 'Verbal'], ['motorik', 'Motorik']].filter(([k]) => sel[k] == null).map(([, l]) => l);
        if (open.length) return { big: sum ? `${sum} (Zwischenstand)` : '–', txt: open.length === 3 ? 'Augen, Verbal und Motorik bewerten' : 'Noch offen: ' + open.join(' und '), bad: false, part: true };
        return { big: `GCS ${sum}`, txt: sum >= 15 ? 'wach, orientiert' : `${sum >= 13 ? 'leichtes' : sum >= 9 ? 'mittelschweres' : 'schweres'} SHT nach GCS${sum <= 8 ? ' – Red Flag: Schutzreflexe gefährdet' : ''}`, bad: sum < 15 };
      } },

    { id: 'befastscore', ref: 'befast', name: 'BE-FAST-Schema', type: 'toggle',
      items: [{ k: 'b', l: 'B – Balance: neue Gleichgewichts- / Koordinationsstörung', pts: 1 }, { k: 'e', l: 'E – Eyes: akute Sehstörung (Doppelbilder, unscharf, Ausfall)', pts: 1 }, { k: 'f', l: 'F – Face: hängender Mundwinkel', pts: 1 }, { k: 'a', l: 'A – Arms: Arm sinkt ab / dreht sich', pts: 1 }, { k: 's', l: 'S – Speech: verwaschen, falsche Worte', pts: 1 }],
      truth: (pt) => Object.fromEntries(['b', 'e', 'f', 'a', 's'].map(k => [k, f(pt, 'befast', k)])),
      result: (sum) => sum ? { big: 'Schlaganfallverdacht', txt: `${sum} von 5 auffällig – T: Symptombeginn erfragen, Stroke Unit`, bad: true } : { big: 'BE-FAST unauffällig', txt: 'kein Hinweis auf Schlaganfall (T: trotzdem Zeitpunkt dokumentieren)', bad: false } },

    { id: 'apgar', name: 'APGAR-Score', type: 'levels',
      items: [
        { k: 'atmung', l: 'Atmung', opts: [['fehlt', 0], ['unregelmäßig', 1], ['regelmäßig, kräftiges Schreien', 2]] },
        { k: 'puls', l: 'Puls', opts: [['fehlt', 0], ['< 100/min', 1], ['> 100/min', 2]] },
        { k: 'tonus', l: 'Grundtonus', opts: [['schlaff', 0], ['teilweise Beugung', 1], ['aktive Bewegung', 2]] },
        { k: 'aussehen', l: 'Aussehen', opts: [['blass, zyanotisch', 0], ['Stamm rosig, Extremitäten zyanotisch', 1], ['rosig', 2]] },
        { k: 'reflexe', l: 'Reflexe', opts: [['keine', 0], ['Grimassieren', 1], ['kräftiges Schreien, Niesen, Husten', 2]] }
      ],
      applies: (c, pt) => !!pt.facts.apgar,
      na: 'Hier gibt es (noch) kein Neugeborenes zu beurteilen.',
      truth: (pt) => { const a = pt.facts.apgar || []; return { atmung: a[0], puls: a[1], tonus: a[2], aussehen: a[3], reflexe: a[4] }; },
      result: (sum) => ({ big: `${sum} Punkte`, txt: sum >= 7 ? 'normal, gesund' : sum >= 4 ? 'mäßige Depression' : 'schwere Depression', bad: sum < 7 }) }
  ];

  // Musterlösung je Fall für Kriterien ohne Messwert (aus den Befundtexten der Fälle)
  const FACTS = {
    lae: { wells: ['tvt', 'alt', 'op'], wellstvt: ['bett', 'druck', 'ws3'] },
    lae2: { wells: ['alt'] },
    trauma: { nexus: ['ablenk'] },
    spannungspneu: { nexus: ['ablenk'] },
    sht: { nexus: ['intox'] },
    becken: { nexus: ['ablenk'] },
    lenker: { nexus: ['ablenk'] },
    beifahrerin: { nexus: ['ablenk'] },
    reiter: { nexus: ['neuro'] },
    leiter: { nexus: ['ablenk'] },
    unterschenkel: { nexus: ['ablenk'] },
    wirbelsaeule: { nexus: ['druck', 'neuro', 'intox'] },
    geburt: { apgar: [2, 2, 1, 1, 2] },
    geburt2: { apgar: [1, 2, 1, 1, 1] },
    atonie: { apgar: [2, 2, 2, 1, 2] },
    // BE-FAST aus den Befundtexten der Fälle
    stroke: { befast: ['b', 'e', 'f', 'a', 's'] },
    stroke2: { befast: ['b', 'e', 'f', 'a', 's'] },
    icb: { befast: ['b', 'e', 'f', 'a', 's'] },
    sab: { befast: ['e', 's'] },
    hypertensiv: { befast: ['e'] },
    hypo: { befast: ['s'] }
  };
  // Welche Scores passen zum Fall? (★ in der Σ-Gruppe)
  function fits(c) {
    const ids = S.map(s => s.id), out = new Set();
    (c.score || []).forEach(s => [...(s.any || []), ...(s.all || [])].forEach(a => { if (ids.includes(a)) out.add(a); }));
    const fc = FACTS[c.id] || {};
    Object.keys(fc).forEach(k => out.add(k));
    if (c.cat === 'Infektion' || /sepsis|fieber/i.test(c.id + ' ' + c.title)) { out.add('qsofa'); out.add('news2'); }
    if (/^lae/.test(c.id)) { out.add('wells'); out.add('spesi'); }
    if (/Trauma|Sturz|Unfall|gestürzt/i.test(c.cat + ' ' + c.alarm + ' ' + c.title)) { out.add('nexus'); out.add('si'); }
    if (c.start && (c.start.rrs < 100 || c.start.hf / c.start.rrs > 0.9)) out.add('si');
    if (c.start && c.start.gcs < 15) out.add('gcsscore');
    if (c.cat === 'Neurologie' || /stroke|sab/.test(c.id)) out.add('befastscore');
    return [...out];
  }
  // Kritik 22, F1/F2: Ergebnis für die Anzeige. „Nicht geprüft“ darf nicht aussehen wie „geprüft und unauffällig“:
  // - Kriterien zum Antippen: Entwarnung erst nach „Alle geprüft“ (sel._ok); ein erreichter Grenzwert steht sofort da
  // - Werte-Scores: Urteil erst, wenn alles bewertet ist; NEWS2 kann nur steigen (early), Warnstufen stehen darum schon vorher als „mindestens“
  // def.result bleibt das reine Rechenergebnis (Bewertung im Fall).
  function show(def, items, sum, sel) {
    const res = def.result(sum, sel, { ...def, items });
    if (def.check || def.type === 'input' || res.part) return res;
    if (def.type === 'toggle') {
      if (sel._ok) return res;
      const offen = items.filter(it => !sel[it.k]), weniger = offen.reduce((s, it) => s + Math.min(0, it.pts), 0);   // Minuspunkte, die noch kommen können (Wells TVT)
      if (res.bad && (!weniger || def.result(sum + weniger, sel, { ...def, items }).bad)) return res;
      return { big: offen.length === items.length ? '–' : res.big, txt: offen.length === items.length ? 'Kriterien prüfen und antippen' : 'Zwischenstand: übrige Kriterien prüfen', bad: false, part: true };
    }
    const da = items.filter(it => sel[it.k] != null).length;
    if (da === items.length) return res;
    if (!da) return { big: '–', txt: `Alle ${items.length} Werte bewerten`, bad: false, part: true };
    const st = `${da} von ${items.length} bewertet`;
    return def.early && res.bad ? { big: `mindestens ${res.big}`, txt: `${/^(mind|hohes)/.test(res.txt) ? '' : 'mindestens '}${res.txt} · ${st}`, bad: true, part: true }
      : { big: res.big, txt: `Zwischenstand: ${st}`, bad: false, part: true };
  }
  const okTxt = (items, sel) => items.some(it => sel[it.k]) ? 'Übrige geprüft, treffen nicht zu' : 'Alle geprüft, keins trifft zu';
  window.ET_SCHEMATA = { S, FACTS, fits, show, okTxt };
})();
