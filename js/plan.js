/* EinsatzTrainer – Lernplan nach Prüfungstermin (1.180.0, Fahrplan Schritt 42.5 / 19). Seite #/pruefung/plan, Tagesliste auch auf „Heute“ (js/start.js).
 * Drei Phasen aus der Zeit zwischen Planbeginn und Prüfung: lernen (Lernseite lesen → Quiz → offene Aufgaben, Modul für Modul) · üben (offene Aufgaben, Gespräche, Fälle, schwächstes zuerst)
 *   · simulieren (ganze Klausur, mündliche Prüfung, Prüfungstag). Die letzten 2 Tage nur Karten. Ohne Termin läuft die Lernphase ohne Zieldatum.
 * Geplant wird nach Minuten und Lerntagen pro Woche, nicht nach festen Wochentagen (Schichtdienst). Verpasste Tage zählen nicht als Schuld: Der Plan rechnet jeden Tag aus dem neu, was noch offen ist.
 * Speicher P.klausur.plan (Sicherung und Zurücksetzen dadurch automatisch): { at, min, tage, day: { d, ph, it: [{ k, ref, t, d, min, n }] } }; Termin bleibt P.klausur.datum.
 * „Erledigt“ wird nie angekreuzt, sondern aus dem echten Lernstand gelesen (done). */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, CASES, P, save, route, render, SUBS, THEMEN, QUIZ, L, mastery } = ET;
  const PR = window.ET_PRUEF, DAY = 864e5;
  const K = () => (P.klausur = P.klausur || {});
  const plan = () => K().plan;
  const plain = (s) => String(s).replace(/\*\*/g, '');
  // Reihenfolge der Module in der Lernphase: Klausur 1, 2, 3 und mündlich gemischt, damit kein Prüfungsteil bis zum Schluss liegen bleibt
  const ORDER = ['k1-basis', 'k2-grundlagen', 'k3-behandlung', 'k1-atemweg', 'k2-atmung', 'k3-straf', 'm-lage', 'k2-herz', 'k3-rd', 'k1-rea', 'k2-neuro', 'm-komm', 'k1-technik', 'k2-trauma', 'k3-arbeit', 'k1-hygiene', 'k2-pharma', 'k3-qm', 'k1-konzept', 'k2-gruppen', 'k3-wirt', 'm-medizin', 'k3-gesund', 'k3-beruf'];
  const TRY = () => kz() ? 3 : 6;   // so viele Aufgaben eines Moduls gehören zur Lernphase
  // Kurzer Plan, wenn die Zeit nicht für alles reicht (Kritik 15, F8): je Modul nur die wichtigsten Lernseiten, häufige Notfälle und jede Klausur früh dabei. Auswahl = Vorschlag der App.
  const KURZ = { 'k1-rea': ['tf5-als', 'tf5-pls'], 'k2-herz': ['tf4-acs', 'tf4-rhythm'], 'k3-behandlung': ['tf10-recht'], 'm-lage': ['tf2-abcde'], 'k2-atmung': ['tf3-krank'], 'k1-atemweg': ['tf3-a'], 'k3-straf': ['tf10-haft'], 'k2-trauma': ['tf7-poly'], 'm-komm': ['tf10-komm', 'tf2-anam'], 'k2-neuro': ['tf6-neuro', 'tf6-endo'],
    'k1-basis': ['tf10-org'], 'k3-rd': ['tf10-rdrecht'], 'k2-pharma': ['tf9-saa', 'tf9-analg'], 'k1-technik': ['tf9-inv'], 'k3-arbeit': ['tf10-arbeit'], 'k2-gruppen': ['tf8-kind'], 'k1-hygiene': ['tf10-hyg'], 'k3-qm': ['tf10-qm'], 'm-medizin': [], 'k1-konzept': ['tf10-funk'], 'k3-gesund': ['tf10-gesund'], 'k3-wirt': ['tf10-wirt'], 'k3-beruf': ['tf10-beruf'], 'k2-grundlagen': ['tf1-herz'] };
  let zwang = null;                                                               // Rechnung für den vollen bzw. kurzen Plan erzwingen
  const kz = () => zwang != null ? zwang : !!(plan() && plan().kurz);
  // Teile mit vergangenem Termin fallen weg; ab 3 Wochen vor einem Termin und zwischen zwei Prüfungsteilen kommt der nächste Teil zuerst (Kritik 16, F6)
  const teilId = (m) => (PR.teile.find(t => t.module.includes(m)) || {}).id;
  const nah = () => { const x = ET.klTermin(), n = left(); return x && x.ids.length && n >= 0 && (n <= 21 || PR.teile.some(t => ET.klVorbei(t.id))) ? x.ids : []; };
  const ordne = (l) => { const v = nah(), o = l.filter(m => !ET.klVorbei(teilId(m))); return v.length ? [...o.filter(m => v.includes(teilId(m))), ...o.filter(m => !v.includes(teilId(m)))] : o; };
  const zuTeil = (o) => ({ pfall: teilId(o.ref), klausur: o.ref, gespr: 'm', muendl: 'm', praxis: 'p', prtag: 'p', mega: 'p' })[o.k];   // Prüfungsteil eines Wochenziels
  const reihe = () => ordne(kz() ? Object.keys(KURZ) : ORDER);

  // ---------- Zeit ----------
  const t0 = () => ET.SRS.dayEnd() - DAY;                                          // Beginn des Lerntags (wie Karteikarten, Nachtdienst zählt zum Vortag)
  const w0 = () => { const d = new Date(t0() + DAY / 2); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); };   // Montag
  const left = () => ET.klDaysLeft();
  const fmt = (t) => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  // Grenzen der Phasen: Simulieren etwa 15 % der Zeit (3 Tage bis 6 Wochen), Üben etwa 30 %, der Rest Lernen
  function grenzen() {
    const p = plan(), n = left(); if (n == null) return null;
    const end = new Date(ET.klTermin().d + 'T00:00').getTime(), T = Math.max(1, Math.round((end - p.at) / DAY));
    const sim = Math.min(T, Math.max(3, Math.min(42, Math.round(T * 0.15)))), ueb = Math.round((T - sim) * 0.35);
    return { end, ueben: end - (sim + ueb) * DAY, sim: end - sim * DAY };
  }
  const PH = { lernen: ['Lernen', 'Modul für Modul: Lernseite lesen, Fragen beantworten, erste Prüfungsaufgaben.'], ueben: ['Üben', 'Offene Aufgaben, Prüfungsgespräche und Fälle. Schwächste Module zuerst.'],
    sim: ['Simulieren', 'Ganze Klausuren, mündliche Prüfung und Prüfungstag unter echten Bedingungen.'], ruhe: ['Letzte Tage', 'Nichts Neues mehr. Karten wiederholen, gut schlafen, Sachen packen.'], vorbei: ['Wie geht es weiter?', 'Steht noch ein Prüfungsteil an? Dann trag hier den nächsten Termin ein. Sonst kannst du den Plan beenden.'] };
  function phase() {
    const g = grenzen(), n = left(); if (!g) return offen().length ? 'lernen' : 'ueben';
    if (n < 0) return 'vorbei'; if (n <= 2) return 'ruhe';
    const now = Date.now(); if (now >= g.sim) return 'sim'; if (now >= g.ueben) return 'ueben';
    return offen().length ? 'lernen' : 'ueben';                                    // alles gelernt: früher mit dem Üben beginnen
  }

  // ---------- Stand der Module ----------
  const tried = (m) => { const pre = PR.module[m].pre + '-'; return Object.keys(K().t || {}).filter(k => k.startsWith(pre)).length; };
  const unread = (m) => (kz() ? KURZ[m] : PR.module[m].lern || []).filter(s => THEMEN[s] && !(P.lernSeen || {})[s]);
  const fertig = (m) => !unread(m).length && tried(m) >= Math.min(TRY(), PR.module[m].n);
  const offen = () => reihe().filter(m => !fertig(m));
  const sicher = (m) => { const pre = PR.module[m].pre + '-', t = K().t || {}; return Object.keys(t).filter(k => k.startsWith(pre) && (t[k].g || []).length >= 2).length / PR.module[m].n; };
  const schwach = () => ordne(ORDER.map(m => [m, sicher(m), tried(m)]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]));   // je Modul nur einmal rechnen
  // Lesezeit aus der Länge der Lernseite, gelesen wird zum Lernen (langsam)
  const LEN = {};
  const lies = (s) => LEN[s] || (LEN[s] = Math.max(5, Math.min(25, Math.round(JSON.stringify([THEMEN[s].kurz, THEMEN[s].abschnitte, THEMEN[s].merke, THEMEN[s].fallen]).length / 600))));

  // ---------- Bausteine ----------
  const mt = (m) => plain(PR.module[m].t);
  const teilN = (m) => (PR.teile.find(t => t.module.includes(m)) || {}).n;
  const mk = {
    karten: (min) => { const q = ET.SRS.queue(null), due = q.learn.length + q.review.length, n = due + q.fresh.length; if (!n) return null; const m = Math.max(5, Math.min(Math.round(n * 0.25), Math.round(min * 0.4))); const z = Math.min(n, m * 4); return { k: 'karten', t: `${z} Karteikarten`, d: due ? 'fällige zuerst' : 'neue Karten', min: m, n, z }; },
    lesen: (s) => ({ k: 'lesen', ref: s, t: 'Lesen: ' + plain(SUBS[s].name), d: lies(s) > 15 ? 'lange Seite, gern in zwei Teilen' : 'Lernseite', min: lies(s) }),
    quiz: (s) => ({ k: 'quiz', ref: s, t: 'Quiz: ' + plain(SUBS[s] ? SUBS[s].name : (L.felder.find(f => f.id === s) || {}).name), d: 'bis zu 10 Fragen', min: 5 }),
    aufgaben: (m) => ({ k: 'aufgaben', ref: m, t: `3 ${m.startsWith('m-') ? 'Prüfungsfragen' : 'Prüfungsaufgaben'}: ${mt(m)}`, d: teilN(m), min: 15 }),
    pfall: (m) => ({ k: 'pfall', ref: m, t: 'Ganzer Prüfungsfall: ' + mt(m), d: teilN(m), min: 45 }),
    gespr: (m) => ({ k: 'gespr', ref: m, t: 'Prüfungsgespräch: ' + mt(m), d: 'laut sprechen', min: 15 }),
    fall: (c) => ({ k: 'fall', ref: c.id, t: 'Fall: ' + c.title, d: P.best[c.id] == null ? 'noch nicht gespielt' : `Bestwert ${P.best[c.id]} %`, min: 10 }),
    praxis: () => ({ k: 'praxis', t: 'Ein Fall mit Fachgespräch', d: 'wie in der praktischen Prüfung', min: 20 }),
    mega: (s) => ({ k: 'mega', ref: s.id, t: 'Megacode: ' + s.title, d: 'Reanimation', min: 10 }),
    skill: (s) => ({ k: 'skill', ref: s.id, t: 'Skill: ' + s.name, d: 'Schritte in der richtigen Reihenfolge', min: 5 }),
    klausur: (t) => ({ k: 'klausur', ref: t.id, t: `Ganze ${t.n} schreiben`, d: 'mit Zeit, am besten auf Papier', min: 120 }),
    muendl: () => ({ k: 'muendl', t: 'Ganze mündliche Prüfung', d: 'drei Gespräche', min: 45 }),
    prtag: () => ({ k: 'prtag', t: 'Praktischer Prüfungstag', d: '4 Fälle mit Fachgespräch, auch verteilt', min: 80 })
  };
  const ICON = { karten: '🃏', lesen: '📖', quiz: '🎓', aufgaben: '📝', pfall: '📝', gespr: '🗣️', fall: '🚑', praxis: '🚑', mega: '⚡', skill: '🖐️', klausur: '📝', muendl: '🗣️', prtag: '🚑' };
  const href = (o) => ({ karten: '#/karten/lernen', lesen: '#/lernen/thema/' + o.ref, quiz: `#/lernen/quiz/${o.ref}/10`, aufgaben: '#/pruefung/modul/' + o.ref, pfall: '#/pruefung/start/45/' + o.ref, gespr: '#/pruefung/modul/' + o.ref, fall: '#/fall/' + o.ref,
    praxis: '#/pruefung/praxis', mega: '#/reanimation/megacode/' + o.ref, skill: o.k === 'skill' && ET.skillHref(o.ref), klausur: '#/pruefung/start/120/' + o.ref, muendl: '#/pruefung/start/m', prtag: '#/pruefung/praxis' }[o.k]);
  // Erledigt? Aus dem Lernstand seit t (Tagesbeginn bzw. Montag) gelesen
  function done(o, t) {
    const runs = K().runs || [], since = (x) => (x || 0) >= t;
    switch (o.k) {
      case 'karten': { const q = ET.SRS.queue(null); return q.learn.length + q.review.length + q.fresh.length <= Math.max(0, o.n - o.z); }
      case 'lesen': return since((P.lernSeen || {})[o.ref]);
      case 'quiz': { const f = QUIZ.filter(q => (q.subs || [q.sub]).some(s => s === o.ref || (SUBS[s] && SUBS[s].tf.id === o.ref))); return f.filter(q => since((P.lern[q.id] || {}).last)).length >= Math.min(5, f.length); }
      case 'aufgaben': return Object.entries(K().t || {}).filter(([k, v]) => k.startsWith(PR.module[o.ref].pre + '-') && since(v.at)).length >= 3;
      case 'pfall': return runs.some(r => !r.m && r.min === 45 && since(r.at));
      case 'gespr': return runs.some(r => r.m && r.mod && r.max >= 15 && since(r.at));
      case 'fall': return P.runs.some(r => r.id === o.ref && since(r.at));
      case 'praxis': return (K().praxisH || []).some(e => since(e.end));
      case 'mega': return (P.cprRuns || []).some(r => r.id === o.ref && since(r.at));
      case 'skill': return since(((P.skills || {})[o.ref] || {}).at) || since((P.skillsL || {})[o.ref]);
      case 'klausur': return runs.some(r => r.min === 120 && since(r.at));
      case 'muendl': return runs.some(r => r.m && !r.mod && since(r.at));
      case 'prtag': return (K().praxisH || []).some(e => !e.one && since(e.end));
    }
    return false;
  }
  const oldest = (list, at) => list.slice().sort((a, b) => at(a) - at(b))[0];
  // nächster Fall: zuerst Fachgebiete, aus denen noch kein Fall gespielt wurde, dann ungespielte, dann die schwächsten
  function naechsterFall() {
    const cats = new Set(CASES.filter(c => P.best[c.id] != null).map(c => c.cat)), neu = CASES.filter(c => P.best[c.id] == null);
    return neu.filter(c => !cats.has(c.cat)).sort((a, b) => a.level - b.level)[0] || neu.sort((a, b) => a.level - b.level)[0] || CASES.slice().sort((a, b) => P.best[a.id] - P.best[b.id])[0];
  }
  const naechsterSkill = () => oldest(ET.SKILLS, s => ((P.skills || {})[s.id] || {}).at || 0);
  const naechsterMega = () => oldest(ET.CPR_SCEN, s => Math.max(0, ...(P.cprRuns || []).filter(r => r.id === s.id).map(r => r.at)));
  // Wochenziele je Phase
  function woche(ph) {
    const t = w0(), out = [], add = (o, ok) => out.push({ ...o, ok: ok == null ? done(o, t) : ok });
    const orals = ORDER.filter(m => m.startsWith('m-') && !ET.klVorbei('m')), pr = !ET.klVorbei('p'), written = ph === 'ueben' ? schwach().filter(m => !m.startsWith('m-')) : [];
    if (ph === 'lernen') { const n = P.runs.filter(r => r.at >= t).length; add({ k: 'fall', ref: naechsterFall().id, t: `Fälle spielen (${Math.min(n, 2)} von 2)`, d: 'damit Wissen zu Handeln wird', min: 10 }, n >= 2); }
    if (ph === 'ueben') { if (written[0]) add(mk.pfall(written[0])); if (orals.length) add(mk.gespr(oldest(orals, m => sicher(m) * 1e3 + tried(m)))); if (pr) add(mk.praxis()); if (pr) add(mk.mega(naechsterMega()), (P.cprRuns || []).some(r => r.at >= t)); }
    if (ph === 'sim') { const v = nah(), ka = PR.teile.filter(x => x.art === 'Schriftlich' && !ET.klVorbei(x.id)), kn = ka.filter(x => v.includes(x.id)), kt = kn.length ? kn : ka; if (kt.length) add(mk.klausur(oldest(kt, x => Math.max(0, ...(K().runs || []).filter(r => r.min === 120 && r.teil === x.id).map(r => r.at)))));
      const odd = Math.floor(t / (7 * DAY)) % 2; const c = [pr && mk.prtag(), orals.length && mk.muendl()].filter(Boolean), w = v.includes('m') ? mk.muendl() : v.includes('p') ? mk.prtag() : c[odd % c.length]; if (w) add(w); }
    return out;
  }

  // ---------- Tagesliste ----------
  function baue(ph, min, skip = []) {
    const it = []; let rest = min;
    const has = (o) => [...skip, ...it].some(x => x.k === o.k && x.ref === o.ref);
    const add = (o) => { if (!o || has(o)) return false; it.push(o); rest -= o.min; return true; };
    const q0 = ET.SRS.queue(null); if (!skip.length && (ph !== 'ruhe' || q0.learn.length + q0.review.length)) add(mk.karten(min));   // letzte Tage: nur fällige, keine neuen Karten
    if (ph === 'ruhe' || ph === 'vorbei') return it;
    const n0 = it.length, neu = () => it.length === n0;   // mindestens ein Baustein neben den Karten, auch bei wenig Zeit
    const lesen = (s) => { add(mk.lesen(s)); if (rest >= 0 || min > 15) add(mk.quiz(s)); };   // bei 15 Minuten kommt das Quiz am nächsten Lerntag
    if (ph === 'lernen') {
      const alt = Object.entries(P.lernSeen || {}).filter(([s, t]) => THEMEN[s] && t < t0() && Date.now() - t < 14 * DAY && !mastery(s).a).sort((a, b) => b[1] - a[1])[0];
      if (alt) add(mk.quiz(alt[0]));                                                  // gelesen, aber noch keine Frage dazu beantwortet
      for (const m of offen()) {
        for (const s of unread(m)) { const o = mk.lesen(s); if (has(o)) continue; if (it.some(x => x.k === 'lesen') && rest < o.min) break; lesen(s); if (rest < 8) break; }
        if (unread(m).some(s => !has({ k: 'lesen', ref: s }))) break;                 // erst dieses Modul zu Ende lesen
        if ((rest >= 12 || neu()) && tried(m) < Math.min(TRY(), PR.module[m].n)) add(mk.aufgaben(m));
        if (rest < 10) break;
      }
      if (rest >= 8 && P.runs.filter(r => r.at >= w0()).length < 2) add(mk.fall(naechsterFall()));
    } else {
      // Üben / Simulieren: offene Wochenziele, die in die Zeit passen (längste zuerst), dann Aufgaben aus dem schwächsten Modul, Quiz und Skill zum Auffüllen
      woche(ph).filter(o => !o.ok && (!nah().length || nah().includes(zuTeil(o))) && o.min <= rest - (ph === 'ueben' && ORDER.some(m => unread(m).length) ? 15 : 0)).sort((a, b) => b.min - a.min).slice(0, 1).forEach(({ ok, ...o }) => add(o));
      const rueck = ph === 'ueben' && reihe().flatMap(unread)[0]; if (rueck) lesen(rueck);   // was in der Lernphase liegen blieb, wird nachgeholt
      for (const m of schwach()) { if (rest < 12 && !neu()) break; add(mk.aufgaben(m)); }
      const tf = L.felder.map(f => { const x = mastery(f.id); return [f.id, x.n ? x.k / x.n : 0]; }).sort((a, b) => a[1] - b[1])[0];
      if (rest >= 4) add(mk.quiz(tf[0])); if (rest >= 4) add(mk.skill(naechsterSkill()));
    }
    return it;
  }
  function heute() {
    const p = plan(), d = ET.SRS.dayKey(), ph = phase();
    if (!p.day || p.day.d !== d || (ph === 'ruhe' && p.day.ph !== ph)) { if (!p.voll && zuWenig()) p.kurz = 1; else delete p.kurz; p.day = { d, ph, it: baue(ph, p.min) }; save(false); }
    return p.day.it.map(o => ({ ...o, ok: done(o, t0()) }));
  }
  // Neue Karteikarten zuerst zum Lernstoff von heute (Kritik 21, F8): Unterthemen der heutigen Liste, noch ohne Liste das nächste offene Modul. Nur in der Lernphase, sonst gemischt
  ET.SRS.setVorrang(() => {
    const p = plan(); if (!p) return null;
    const d = p.day && p.day.d === ET.SRS.dayKey() ? p.day : null; if ((d ? d.ph : phase()) !== 'lernen') return null;
    const it = d ? d.it : [], subs = it.filter(o => o.k === 'lesen' || o.k === 'quiz').map(o => o.ref), m = it.filter(o => o.k === 'aufgaben').map(o => o.ref).concat(subs.length ? [] : offen().slice(0, 1));
    return new Set(subs.concat(m.flatMap(x => PR.module[x].lern || [])));
  });
  const karten = (o) => { const q = ET.SRS.queue(null), g = o.n - (q.learn.length + q.review.length + q.fresh.length); return g > 0 ? `${Math.min(g, o.z)} von ${o.z} geschafft` : o.d; };   // o.n = Karten zu Tagesbeginn
  const row = (o, i, l, jetzt) => [href(o), o.ok ? '✅' : ICON[o.k], o.t, o.ok ? 'erledigt' : `${jetzt === o ? 'Als Nächstes · ' : ''}${o.k === 'karten' ? karten(o) : o.d} · etwa ${o.min} Minuten`, null, o.ok ? 'pldone' : jetzt === o ? 'plnow' : ''];
  // Antippen startet Prüfungsaufgaben direkt (ohne Umweg über die Modulseite)
  const los = (o) => ({ aufgaben: () => ET.klBegin(15, o.ref), praxis: () => K().praxis ? null : ET.praxisStart([['innere', 'trauma', 'rea', 'vier'][(K().praxisH || []).length % 4]]) })[o.k];
  function bind(list, sel) {
    $$(sel + ' .hrow').forEach((a, i) => { const o = list[i]; if (!o || o.ok) return; const go = los(o);
      if (go) a.addEventListener('click', (e) => { if (o.k === 'praxis' && K().praxis) return; e.preventDefault(); go(); }); });
  }

  // ---------- Passt die Zeit? ----------
  function pruefen() {
    const p = plan(), g = grenzen(), sub = new Set(offen().flatMap(unread));
    const need = [...sub].reduce((s, x) => s + lies(x) + 5, 0) + offen().reduce((s, m) => s + Math.ceil(Math.max(0, Math.min(TRY(), PR.module[m].n) - tried(m)) / 3) * 15, 0);
    if (!g || !need) return { need, sub: sub.size };
    const wk = Math.max(0, (g.ueben - Date.now()) / (7 * DAY)), per = p.tage * 0.6, have = wk * per * p.min;   // bis 40 % der Zeit gehen in fällige Karten (mk.karten), im Selbsttest nachgerechnet
    return { need, sub: sub.size, wk, have, ok: have >= need, min: wk > 0 ? Math.ceil(need / (wk * per) / 5) * 5 : null, pro: wk > 0.5 ? sub.size / wk : null };
  }
  // Reicht die Zeit nicht einmal für die Hälfte des vollen Plans, schaltet der Plan auf den kurzen um („Alles lernen“ schaltet zurück: p.voll)
  const zuWenig = () => { if (left() == null || left() < 0) return false; const w = zwang; zwang = false; const z = pruefen(); zwang = w; return z.have != null && z.have < z.need * 0.5; };
  const naechste = (m) => optM.find(x => x >= m && x > plan().min);
  const zeitKurz = () => { const z = pruefen(), p = plan(), alle = new Set(ORDER.flatMap(m => PR.module[m].lern || [])), da = new Set(Object.values(KURZ).flat()), weg = [...alle].filter(s => THEMEN[s] && !da.has(s) && !(P.lernSeen || {})[s]), nm = z.min && naechste(z.min);
    return `<p>Für alles reicht die Zeit nicht. Der Plan nimmt deshalb aus jedem Modul nur das Wichtigste${z.need ? `: noch ${z.sub} ${z.sub === 1 ? 'Lernseite' : 'Lernseiten'} und erste Aufgaben, etwa ${Math.max(1, Math.round(z.need / 60))} Stunden` : ', und das hast du geschafft'}.${z.need && !z.ok ? (nm ? ` Mit ${p.min} Minuten pro Lerntag wird auch das knapp.` : ' Auch das wird knapp. Oben steht darum zuerst, was in Fällen am häufigsten vorkommt.') : ''}</p>
      ${weg.length ? `<p class="note">Weggelassen: ${weg.length} Lernseiten, zum Beispiel ${weg.slice(0, 3).map(s => '„' + esc(plain(SUBS[s].name)) + '“').join(', ')}. Die Auswahl ist ein Vorschlag der App, frag im Zweifel deine Schule.</p>` : ''}
      <div class="row">${z.need && !z.ok && nm ? `<button type="button" class="btn sm" data-auf="${nm}">Auf ${nm} Minuten ändern</button>` : ''}<button type="button" class="btn ghost sm" id="plvoll">Trotzdem alles lernen</button></div>`; };
  const zeitHTML = () => { if (kz()) return zeitKurz(); const z = pruefen(), nm = z.min && !z.ok && naechste(z.min); return `<p>${zeitTxt()}</p>${nm ? `<div class="row"><button type="button" class="btn sm" data-auf="${nm}">Auf ${nm} Minuten ändern</button></div>` : ''}`; };
  const zeitTxt = () => { const z = pruefen(), p = plan();
    if (!z.need) return 'Alle Module einmal durchgearbeitet. Jetzt zählt das Üben.';
    const h = `Noch ${z.sub} ${z.sub === 1 ? 'Lernseite' : 'Lernseiten'} offen, zusammen mit den ersten Aufgaben etwa ${Math.max(1, Math.round(z.need / 60))} Stunden.`;
    if (z.wk == null) return h + ' Mit einem Prüfungstermin rechnet der Plan aus, ob deine Zeit reicht.';
    if (z.ok) return `${h} Das passt in deine Lernphase${z.pro ? ` (rund ${Math.max(1, Math.round(z.pro))} Lernseiten pro Woche)` : ''}.`;
    return z.min && z.min <= 120 ? `${h} Mit ${p.min} Minuten an ${p.tage} Tagen wird es knapp. Was übrig bleibt, holt der Plan beim Üben nach.` : `${h} Das passt nicht ganz in deine Lernphase. Was übrig bleibt, holt der Plan beim Üben nach.`; };

  // ---------- Seite ----------
  const optM = [15, 30, 45, 60, 90, 120], optT = [2, 3, 4, 5, 6, 7];
  const form = (p) => `<div class="plform">${ET.klTermFelder('pld', 'plmsg')}
    <label class="field">Zeit pro Lerntag <select id="plm">${optM.map(m => `<option value="${m}"${m === (p ? p.min : 30) ? ' selected' : ''}>${m} Minuten</option>`).join('')}</select></label>
    <label class="field">Lerntage pro Woche <select id="plt">${optT.map(t => `<option value="${t}"${t === (p ? p.tage : 5) ? ' selected' : ''}>${t} Tage</option>`).join('')}</select></label></div>`;
  function sichern(neu) {
    const alt = plan(), o = ET.klTermLesen('plmsg'); if (!o) return; ET.klTermSetzen(o);
    K().plan = { at: neu || !alt ? Date.now() : alt.at, min: +$('#plm').value, tage: +$('#plt').value }; save(false); render(); scrollTo(0, 0);
  }
  route(/^\/pruefung\/plan$/, () => {
    const p = plan();
    if (!p) {
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>Lernplan</h1><p>Der Plan sagt dir jeden Tag, was als Nächstes dran ist: erst lernen, dann üben, zum Schluss simulieren.</p></div>
        <div class="stack"><section class="panel">${form()}<p class="note">Du legst keine festen Wochentage fest, das passt auch zum Schichtdienst. Kommt ein Prüfungsteil nach dem anderen, richtet sich der Plan immer nach dem nächsten.</p>
          <div class="row"><button type="button" class="btn primary big" id="plgo">Plan erstellen</button></div></section>
        <section class="panel"><h2 class="sh">So arbeitet der Plan</h2><ul class="teach"><li><b>Lernen:</b> ${PH.lernen[1]}</li><li><b>Üben:</b> ${PH.ueben[1]}</li><li><b>Simulieren:</b> ${PH.sim[1]}</li><li>Was du schon kannst, wird übersprungen. Verpasst du einen Tag, rechnet der Plan einfach neu.</li></ul></section></div>`;
      $('#plgo').onclick = () => sichern(true); return;
    }
    const ph = phase(), g = grenzen(), n = left(), it = heute(), wo = woche(ph), alle = it.every(o => o.ok);
    const lt = new Set(Object.keys(P.days || {}).filter(k => new Date(k + 'T12:00').getTime() >= w0())).size, w1 = w0() + 7 * DAY, soll = p.at > w0() ? Math.max(1, Math.min(p.tage, Math.round((w1 - Math.max(p.at, w0())) / DAY + 0.49))) : p.tage, dn = reihe().filter(fertig).length;
    const pr = !g || n < 0 ? '' : `<ol class="plph">${[['lernen', p.at, g.ueben], ['ueben', g.ueben, g.sim], ['sim', g.sim, g.end]].map(([k, a, b]) => `<li class="${(ph === 'ruhe' ? 'sim' : ph) === k ? 'on' : Date.now() >= b ? 'ab' : ''}"><b>${PH[k][0]}</b><span class="why">bis ${fmt(b)}</span></li>`).join('')}</ol>`;
    const ruhig = ph === 'ruhe' || ph === 'vorbei', aendern = `<details class="panel" id="plset"${ph === 'vorbei' ? ' open' : ''}><summary><b>${ph === 'vorbei' ? 'Nächster Termin' : 'Termine und Plan ändern'}</b></summary>${form(p)}<div class="row"><button type="button" class="btn primary" id="plok">Speichern</button><button type="button" class="btn" id="plneu">Heutige Liste neu erstellen</button><button type="button" class="btn ghost" id="plend">Plan beenden</button></div><p class="note">Dein Lernstand bleibt immer erhalten.</p></details>`;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>Lernplan</h1><p>${n == null ? 'Noch ohne Prüfungstermin.' : n > 0 ? `${ET.klNoch(n)}.` : n === 0 ? 'Heute zählt nur die Prüfung.' : 'Deine Termine sind vorbei.'}</p></div>
      <div class="stack">${ph === 'vorbei' ? `<section class="panel"><h2 class="sh">${PH[ph][0]}</h2><p>${PH[ph][1]}</p></section>${aendern}` : ph === 'ruhe' ? ET.planTag(n) : ''}
      <section class="panel" id="pltag"><h2 class="sh">${ruhig ? 'Freiwillig' : 'Heute'}</h2>${it.length ? (ruhig || alle ? '' : `<p class="note">Zusammen etwa ${it.filter(o => !o.ok).reduce((s, o) => s + o.min, 0)} Minuten</p>`) + ET.hubRows(it.map(row)) : `<p class="note">${ruhig ? 'Heute musst du nichts mehr lernen.' : 'Heute ist nichts fällig.'}</p>`}
        ${it.length && alle ? '<p class="verdict">✓ Für heute geschafft.</p>' : ''}<div class="row"><button type="button" class="btn sm" id="plmehr">${ruhig || !it.length ? '20 Minuten üben' : '20 Minuten mehr'}</button></div></section>
      ${ruhig ? '' : `<section class="panel" id="plwo"><h2 class="sh">Diese Woche</h2><p>${lt} von ${soll} ${soll === 1 ? 'Lerntag' : 'Lerntagen'}${lt >= soll ? ' ✓' : ''}</p>${wo.length ? ET.hubRows(wo.map(row)) : ''}</section>`}
      ${ruhig ? '' : `<section class="panel"><h2 class="sh">Phase: ${PH[ph][0]}</h2><p>${PH[ph][1]}</p>${pr}</section>`}
      ${ph === 'vorbei' || ph === 'ruhe' ? '' : `<section class="panel" id="plzeit"><h2 class="sh">Reicht die Zeit?</h2>${zeitHTML()}</section>`}
      <details class="panel"><summary><b>Module</b><span class="scsum">${dn} von ${reihe().length} durchgearbeitet</span></summary>${ET.hubRows(reihe().map(m => { const s = ET.klState(m), f = fertig(m); return ['#/pruefung/modul/' + m, f ? '✅' : '📖', mt(m), `${teilN(m)} · ${s.read}/${s.subs} gelesen · ${s.done} Aufgaben geübt, ${s.sich} sicher`, null, f ? 'pldone' : '']; }))}</details>
      ${ph === 'vorbei' ? '' : aendern}</div>`;
    bind(it, '#pltag'); bind(wo, '#plwo');
    $('#plmehr').onclick = () => { const more = baue(ph === 'ruhe' || ph === 'vorbei' ? 'ueben' : ph, 20, p.day.it); p.day.it.push(...more); save(false); render(); };
    $('#plneu').onclick = () => { delete p.day; save(false); render(); };
    $$('[data-auf]').forEach(b => { b.onclick = () => { p.min = +b.dataset.auf; delete p.day; save(false); render(); }; });
    if ($('#plvoll')) $('#plvoll').onclick = () => { delete p.kurz; p.voll = 1; delete p.day; save(false); render(); };
    $('#plok').onclick = () => sichern(false);
    $('#plend').onclick = async () => { if (!(await ET.ask('Lernplan beenden? Dein Lernstand bleibt erhalten.', 'Beenden', 'Behalten', 'weg'))) return; delete K().plan; save(false); render(); };
  });

  // „Heute“: Tagesliste statt der allgemeinen Empfehlungen, sobald es einen Plan gibt
  ET.planToday = (erledigt, extra, haupt) => {   // haupt: der nächste offene Punkt ist der blaue Hauptknopf der Seite (Kritik 21, F21: vorher stand er doppelt da); extra = weitere Zeilen: „Nacharbeiten“ nach einem schwachen Fall, angefangene Runde
    if (!plan()) return null; const it = heute(), ph = phase(), n = left(), ok = it.filter(o => o.ok).length, jetzt = haupt ? it.find(o => !o.ok) : null;
    const gross = woche(ph).filter(o => !o.ok && o.min > plan().min && !it.some(x => x.k === o.k));   // passt nicht in einen normalen Lerntag
    return { html: `<section class="panel today" id="pltag"><h2>Dein Plan für heute</h2><p class="note">${PH[ph][0]}${n > 0 ? ` · noch ${n} ${n === 1 ? 'Tag' : 'Tage'}` : ''} · ${ok} von ${it.length} erledigt</p>${erledigt || ''}
      ${it.length || (extra || []).length ? `<div class="recs">${ET.hubRows([...it.map(o => row(o, 0, 0, jetzt)), ...(extra || [])])}</div>` : '<p class="note">Heute ist nichts fällig.</p>'}${it.length && ok === it.length ? '<p class="verdict">✓ Für heute geschafft.</p>' : ''}${gross.length ? `<p class="note">Diese Woche noch einplanen: ${gross.map(o => `${esc(o.t)} (${o.min} Minuten)`).join(', ')}.</p>` : ''}<p class="note"><a class="pmore" href="#/pruefung/plan">Ganzen Lernplan ansehen →</a></p></section>`, bind: () => bind(it, '#pltag') }; };
  // Nächster offener Punkt des Tages: Karte „Als Nächstes“ im Tab Prüfung und Hauptknopf auf „Heute“ (F25)
  ET.planNext = () => { if (!plan() || phase() === 'vorbei') return null; const it = heute(), o = it.find(x => !x.ok);
    if (!o) return { fertig: 1, t: 'Für heute geschafft', d: `${it.length} von ${it.length} Punkten erledigt. Alles Weitere ist freiwillig.`, l: 'Lernplan ansehen', h: '#/pruefung/plan' };
    return { t: o.t, d: `Aus deinem Lernplan · ${o.d} · etwa ${o.min} Minuten`, l: 'Loslegen', h: href(o), go: los(o) }; };
  // Prüfungstag und die zwei Tage davor: keine Zähler, nur was jetzt hilft (F9)
  const TIPP = { Schriftlich: ['Lies jede Aufgabe zweimal und achte auf das Verb: nennen, beschreiben, begründen.', 'Fang mit einer Aufgabe an, die du sicher kannst.', 'Hängst du fest? Weiter zur nächsten, später zurück.'],
    'Mündlich': ['Lies den Fall in Ruhe und mach dir Stichworte.', 'Nenne zuerst den Kern, dann die Begründung.', 'Frage nicht verstanden? Nachfragen ist erlaubt.'],
    Praktisch: ['Sprich laut mit, was du siehst, tust und warum.', 'Erst Eigenschutz, dann der Patient von A bis E.', 'Fehler bemerkt? Laut korrigieren und weitermachen.'],
    '': ['Lies oder hör jede Aufgabe in Ruhe zu Ende.', 'Fang mit dem an, was du sicher kannst.', 'Hängst du fest? Kurz durchatmen, dann weiter.'] };
  ET.planTag = (n) => { const i = (ET.klTermin() || { ids: [] }).ids, art = i.length === 1 ? PR.teile.find(t => t.id === i[0]).art : '', was = esc(ET.klWas());
    return n === 0 ? `<section class="panel today ptag"><h2>Heute ist ${was}. Viel Erfolg!</h2><p>Du hast dich vorbereitet. Jetzt zählt nur noch, ruhig zu zeigen, was du kannst.</p><ul class="teach">${TIPP[art].map(t => `<li>${t}</li>`).join('')}</ul></section>`
      : `<section class="panel today ptag"><h2>${n === 1 ? `Morgen ist ${was}` : `Noch zwei Tage bis ${ET.klNoch(2).replace(/^.* bis /, '')}`}</h2><p>Nichts Neues mehr lernen. Was du jetzt kannst, reicht als Grundlage.</p><ul class="teach"><li>Einpacken: Ausweis, Einladung, zwei Stifte, Uhr, Essen und Trinken.</li><li>Weg, Raum und Uhrzeit prüfen.</li><li>Früh schlafen gehen.</li></ul><p class="note">Wenn es dir guttut: <a class="pmore" href="#/karten/lernen">ein paar Karten wiederholen →</a></p></section>`; };
  ET.planRow = () => { const p = plan(); if (!p) return ['#/pruefung/plan', '🗓️', 'Lernplan erstellen', 'Jeden Tag wissen, was als Nächstes dran ist']; const it = heute(); return ['#/pruefung/plan', '🗓️', 'Dein Lernplan', `Phase: ${PH[phase()][0]} · heute ${it.filter(o => o.ok).length} von ${it.length} erledigt`, null, 'hl']; };
  Object.assign(ET, { planOrder: ORDER, planPhase: phase, planBuild: baue, planDone: done, planWeek: woche, planTime: pruefen, planNextCase: naechsterFall, planNextSkill: naechsterSkill });
})(window.ET);
