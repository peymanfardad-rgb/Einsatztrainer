/* EinsatzTrainer – Wissenslücke: Karten aus Fehlern, geplant mit FSRS (js/srs.js, Fahrplan Schritt 24)
 * Karten entstehen automatisch aus Fehlern: Fälle, Megacode, EKG-Trainer, Quiz, Prüfungssimulation.
 * Ein Fehler = Karte wird angelegt und sofort mit „Nochmal“ bewertet (Lernphase, zählt nicht als neue Karte);
 * ein erneuter Fehler bei derselben Karte = wieder „Nochmal“. Inhalt in P.gaps[key], Planung in P.srs['gap:' + key].
 * „Nicht gewusst“ bei normalen Karteikarten macht KEINE Kopie mehr – die Karte selbst kommt wieder.
 */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, shuffle, app, EKG, P, save, store, SET, route, render } = ET;
  const S = ET.SRS;
  P.gaps = P.gaps || {}; P.lern = P.lern || {};
  const DAY = 864e5;
  const gid = (key) => 'gap:' + key;
  const isGap = (x) => x.deck === 'luecke';
  // 1.224.0: zusammengelegte Quizfragen (7. Feld in ET_LERN.fragen = weitere Unterthemen) – Lernstand, Lücke und Plan der alten Frage gehen auf die behaltene über
  const QUIZ_ALT = {};
  ((window.ET_LERN || {}).fragen || []).forEach(([sub, q, , , , , auch]) => (auch || []).forEach(s => { QUIZ_ALT['q' + ET.hashId(s + q)] = 'q' + ET.hashId(sub + q); }));
  ET.quizUmzug = () => { let neu = false;
    Object.entries(QUIZ_ALT).forEach(([o, n]) => {
      const a = P.lern[o], b = P.lern[n], g = P.gaps['q:' + o];
      if (a) { if (!b || a.r + a.w > b.r + b.w) P.lern[n] = a; delete P.lern[o]; neu = true; }
      if (g) { if (!P.gaps['q:' + n]) P.gaps['q:' + n] = g; delete P.gaps['q:' + o]; neu = true; }
      S.alias({ [gid('q:' + o)]: gid('q:' + n) });
    });
    if (neu) save(); };
  ET.quizUmzug(); ET.QUIZ_ALT = QUIZ_ALT;
  // Wissenslücke-Karten beim FSRS-Register anmelden (nie „neu“, jede Karte ihre eigene Gruppe)
  const gapSync = () => Object.keys(P.gaps).forEach(k => S.register('luecke', [{ id: gid(k), grp: gid(k), noNew: true }]));
  gapSync();

  const stOf = (key) => P.srs[gid(key)];
  const gapList = () => Object.entries(P.gaps).map(([key, g]) => ({ key, ...g, s: stOf(key) }));
  const isLearned = (g) => g.s && g.s.c.state === S.F.State.Review;
  // jetzt fällig (Lern- und Wiederholungskarten)
  const gapDue = () => { const q = S.queue(isGap); return q.learn.concat(q.review).map(id => ({ key: id.slice(4), ...P.gaps[id.slice(4)] })); };
  function updateGapBadge() {
    const n = gapDue().length;
    $$('[data-gapbadge]').forEach(b => { b.textContent = n > 99 ? '99+' : n; b.hidden = !n; });
  }
  function gapAdd(key, card) {
    const g = P.gaps[key], now = Date.now();
    P.gaps[key] = { ...(g || {}), ...card, n: ((g && g.n) || 0) + 1, added: (g && g.added) || now };
    S.register('luecke', [{ id: gid(key), grp: gid(key), noNew: true }]);
    S.fail(gid(key), {}, now);   // speichert auch
    updateGapBadge();
  }
  function gapRemove(key) { delete P.gaps[key]; S.forget(gid(key)); S.unregister(gid(key)); }

  // Vorderseite einer Lückenkarte (EKG-Karten zeigen den Streifen)
  const gapFront = (g) => (g.ekg ? `<div class="strip zoomable" tabindex="0">${EKG.stripSVG(g.ekg)}</div>` : g.twelve ? `<div class="strip zoomable tw" tabindex="0">${EKG.twelveSVG(g.twelve)}</div>` : '') + ((f) => `<h2 class="${f.length > 40 ? 'long' : ''}">${esc(f)}</h2>`)(String(ET.cardFront ? ET.cardFront(g.front) : g.front));   // offene Vorderseite für Auswahl-Fragen (data/kartenfragen.js)
  // Quiz-Modus: Karten aus Quiz/Prüfungssimulation und EKG-Trainer werden wieder als Frage mit Antworten gestellt
  // (Quiz: eine oder mehrere richtig, EKG: eine richtig). Die App bewertet selbst: falsch = „Nochmal“, richtig = Schwer/Gut/Einfach.
  const gapQuizOn = () => SET.gapQuiz !== false;
  const isQuizGap = (key) => /^(q|fq|sk|sz|si|ekg:[rks]):/.test(key);
  function gapQuestion(key) {
    // Fachwissen-Quiz (js/fallquiz.js), Skill-Trainer (js/skills.js) und Szenarien (js/szenarien.js): die Frage steht in der Karte selbst
    const fq = /^(fq|sk|sz|si):/.test(key) && (P.gaps[key] || {}).mc;
    if (fq) { const ord = shuffle([0, 1, 2, 3]); return { multi: true, q: fq.q, o: ord.map(i => fq.o[i]), k: ord.map((i, j) => fq.k.includes(i) ? j : -1).filter(j => j >= 0), e: fq.e ? `<p>${esc(fq.e)}</p>` : '' }; }
    let m = /^q:(.+)$/.exec(key);
    if (m) {
      const x = (ET.QUIZ || []).find(q => q.id === m[1]); if (!x) return null;
      const g = x.gen ? x.gen() : { o: x.o, k: x.k }, ord = shuffle(g.o.map((_, i) => i));
      return { id: x.id, multi: true, q: x.q, o: ord.map(i => g.o[i]), k: ord.map((i, j) => g.k.includes(i) ? j : -1).filter(j => j >= 0), e: x.e ? `<p>${esc(x.e)}</p>` : '' };
    }
    m = /^ekg:([rks]):(.+)$/.exec(key); if (!m) return null;
    const [, t, k] = m, R = EKG.RHYTHMS;
    if (t === 'k') return EKG.INFO[k] ? { q: 'Ist dieser Rhythmus schockbar?', ekg: k, o: ['Schockbar', 'Nicht schockbar'], k: [EKG.INFO[k].shock ? 0 : 1] } : null;
    if (t === 'r') {
      const keys = Object.keys(EKG.INFO).filter(x => x !== 'stemi' && R[x]); if (!keys.includes(k)) return null;
      const grp = ((EKG.GROUPS || []).find(g => g[1].includes(k)) || ['', []])[1].filter(x => x !== k && keys.includes(x));
      const near = shuffle(grp).slice(0, 2), rest = shuffle(keys.filter(x => x !== k && !near.includes(x))).slice(0, 3 - near.length);
      const ks = shuffle([k, ...near, ...rest]);
      return { q: 'Welcher Rhythmus ist das?', ekg: k, o: ks.map(x => R[x].name), k: [ks.indexOf(k)] };
    }
    if (!EKG.INFARCT[k]) return null;
    const ks = shuffle(Object.keys(EKG.INFARCT));
    return { q: 'Welcher Infarkt ist das?', twelve: k, o: ks.map(x => EKG.INFARCT[x].wahl || EKG.INFARCT[x].name), k: [ks.indexOf(k)] };
  }
  // Quizfrage als „custom“-Karte für die Lernansicht (js/karten.js): make() → { html, bind(root), check() → { ok, html } }
  const quizCustom = (key, g) => ({
    make: () => {
      const x = gapQuestion(key); if (!x) return null;
      const sel = new Set(), pic = x.ekg ? `<div class="strip zoomable" tabindex="0">${EKG.stripSVG(x.ekg)}</div>` : x.twelve ? `<div class="strip zoomable tw" tabindex="0">${EKG.twelveSVG(x.twelve)}</div>` : '';
      return {
        html: `${pic}<h2 class="qq">${esc(x.q)}</h2><p class="note">Eine oder mehrere Antworten sind richtig.</p>
          <div class="mc">${x.o.map((o, j) => `<button type="button" class="mco" data-j="${j}" aria-pressed="false"><span class="box"></span><span>${esc(o)}</span></button>`).join('')}</div>`,
        bind: (root) => $$('.mco', root).forEach(b => b.onclick = () => {
          if (b.disabled) return; const j = +b.dataset.j;
          // Kritik 12, F8: überall dieselbe Regel wie in der Prüfung – eine oder mehrere Antworten wählbar, gleicher Hinweis
          sel.has(j) ? sel.delete(j) : sel.add(j); b.classList.toggle('on', sel.has(j)); b.setAttribute('aria-pressed', sel.has(j));
        }),
        check: () => {
          const ok = x.k.length === sel.size && x.k.every(j => sel.has(j));
          if (x.id && ET.record) ET.record(x.id, ok);
          $$('#card .mco').forEach(b => { const j = +b.dataset.j, c = x.k.includes(j), s = sel.has(j); b.disabled = true; b.classList.add(c && s ? 'right' : c ? 'missed' : s ? 'wrong' : 'neutral'); });
          const sol = `<ul>${x.k.map(j => `<li>${esc(x.o[j])}</li>`).join('')}</ul>`;
          return { ok, html: `${ok ? '' : sol}${x.multi ? x.e : (g.back || '')}<p class="note">Quelle des Fehlers: ${esc(g.src || '')}${g.n > 1 ? ` · ${g.n}× falsch` : ''}</p>` };
        }
      };
    }
  });
  // Karte für die Lernansicht (js/karten.js fragt hier nach, wenn die id mit „gap:“ beginnt)
  function gapView(id) {
    const key = id.slice(4), g = P.gaps[key]; if (!g) return null;
    const base = { id, deck: 'luecke', grp: id, eyebrow: g.top || g.src || 'Wissenslücke' };
    // Fehler aus Fall, Fachwissen-Quiz oder Übergabe → „Alle Infos“ zum Krankheitsbild des Falls (Fahrplan 27)
    const fm = /^(?:f|fq|fw|ue):([\w-]+)/.exec(key), kb = fm && ET.kbForCase && ET.kbForCase(fm[1]);
    if (kb) base.details = () => ET.kbFacts(kb);
    if (gapQuizOn() && isQuizGap(key) && gapQuestion(key)) return { ...base, custom: quizCustom(key, g) };
    return { ...base, front: gapFront(g), back: (g.back || '') + `<p class="note">Quelle des Fehlers: ${esc(g.src || '')}${g.n > 1 ? ` · ${g.n}× falsch` : ''}</p>` };
  }
  // „fällig in 3 Tagen“ / „jetzt fällig“
  const relDue = (t) => { const ms = t - Date.now(); if (ms <= 0) return 'jetzt fällig'; return 'fällig in ' + S.fmtIvl(ms).replace(/ Tage$/, ' Tagen').replace(/ Tag$/, ' Tag'); };
  const statusOf = (g) => !g.s ? 'neu' : isLearned(g) ? `gelernt · ${relDue(g.s.c.due)}` : relDue(g.s.c.due);

  // Kritik 22, F14: EKG-Einträge haben alle dieselbe Frage → kleiner Streifen, eigene Antwort und Datum (Lösung bleibt verdeckt)
  const tagKurz = (t) => t ? new Date(t).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }) : '';
  const ekgZeile = (g) => !/^ekg:/.test(g.key) ? '' : [g.wahl ? `deine Antwort: ${g.wahl}` : '', g.added ? `vom ${tagKurz(g.added)}` : ''].filter(Boolean).map(x => ' · ' + x).join('');
  const ekgBild = (g) => /^ekg:/.test(g.key) && g.ekg && EKG.INFO[g.ekg] ? `<span class="gapth" aria-hidden="true">${EKG.stripSVG(g.ekg, { dur: 4 })}</span>` : '';
  route(/^\/luecken$/, () => {
    const all = gapList().sort((a, b) => ((a.s && a.s.c.due) || 0) - ((b.s && b.s.c.due) || 0));
    const bySrc = {}; all.forEach(g => { const s = (g.src || 'Sonstiges').split(':')[0]; (bySrc[s] = bySrc[s] || []).push(g); });
    // Schwierige Karten: alle Karten der App (nicht nur Wissenslücke), mind. 2× vergessen
    const hard = Object.keys(P.srs).filter(id => (P.srs[id].c.lapses || 0) >= 2 && S.info(id)).sort((a, b) => P.srs[b].c.lapses - P.srs[a].c.lapses);
    const label = (id) => ET.cardLabel ? ET.cardLabel(id) : id;
    const deckName = (id) => { const x = S.info(id), d = (ET.DECK_NAMES || []).find(n => n[0] === x.deck); return d ? d[2] : x.deck; };
    // Kritik 9, F2: Intro in einem Satz ohne Fachjargon; Lernen, Einstellung und „Schwierige Karten“ erst, wenn es Inhalt gibt
    const empty = !all.length;
    app().innerHTML = `<div class="pagehead"><h1>Wissenslücke</h1><p>Hier landen automatisch deine Fehler aus Fällen, Megacode, EKG-Trainer, Sichtung, Quiz und Schnelltest – sie kommen als Karteikarten wieder, bis sie sitzen.</p></div>
      ${empty ? `<section class="panel empty-state"><p>Noch keine Wissenslücken.</p><p>Spiele einen Fall (<a href="#/faelle">Training → Fälle</a>) oder mache ein Quiz (<a href="#/themenfelder">Wissen → Themenfelder</a>) – Fehler landen automatisch hier.</p></section>`
        : (ET.srsPanel ? ET.srsPanel(isGap, '#/luecken/lernen', 'Wissenslücke') : '')}
      ${hard.length ? `<details class="panel" id="hardp"><summary><b>Schwierige Karten (${hard.length})</b><span class="note"> · alle Karten, die du mindestens 2× vergessen hast</span></summary>
        <ul class="gapl">${hard.map(id => `<li><span>${esc(label(id))}<span class="why">${esc(deckName(id))} · ${P.srs[id].c.lapses}× vergessen · ${relDue(P.srs[id].c.due)}</span></span></li>`).join('')}</ul></details>` : ''}
      <div id="gaplist">${Object.entries(bySrc).map(([s, list]) => `<section class="panel"><h2 class="sh">${esc(s)} <small>${list.length}</small></h2><ul class="gapl">${list.map(g => `<li><span>${esc(g.front)}${ekgBild(g)}<span class="why">${isQuizGap(g.key) && !/quiz/i.test(g.src || '') ? 'Quiz · ' : ''}${esc(g.src || '')} · ${statusOf(g)}${g.n > 1 ? ` · ${g.n}× falsch` : ''}${esc(ekgZeile(g))}</span></span><button type="button" class="btn ghost sm gapdel" data-del="${esc(g.key)}" aria-label="Karte löschen: ${esc(g.front + ekgZeile(g))}">Löschen</button></li>`).join('')}</ul></section>`).join('')}</div>
      ${empty ? '' : `<div class="gapset"><label class="gqsw" title="Aus: alle Fehler kommen als Karteikarte wieder"><input type="checkbox" role="switch" id="gapquiz" ${gapQuizOn() ? 'checked' : ''}> Quiz- und EKG-Fehler als Quiz abfragen</label><button class="btn ghost sm" id="gapclear">Alle Lückenkarten löschen</button></div>`}
      <div class="gtoast undo" id="gapundo" role="status" aria-live="polite" hidden></div>`;
    if ($('#gapquiz')) $('#gapquiz').onchange = (e) => { SET.gapQuiz = e.target.checked; store.set('et-settings', SET); };
    // Kritik 9, F12: Löschen mit „Rückgängig“ statt endgültig – Kritik 10, F29: auch „Alle löschen“ (statt Bestätigungsfenster)
    const delUndo = (keys, msg, ms) => {
      const keep = keys.map(key => { const id = gid(key); return [key, id, P.gaps[key] && JSON.parse(JSON.stringify(P.gaps[key])), P.srs[id] && JSON.parse(JSON.stringify(P.srs[id]))]; });
      keys.forEach(gapRemove); save(); updateGapBadge(); render();
      const t = $('#gapundo'); if (!t) return;
      t.innerHTML = `<b>${msg}</b><button type="button" class="btn ghost sm" id="gapundob">Rückgängig</button>`; t.hidden = false;
      const timer = setTimeout(() => { if (t.isConnected) t.hidden = true; }, ms);
      $('#gapundob').onclick = () => { clearTimeout(timer); keep.forEach(([key, id, g, st]) => { if (g) P.gaps[key] = g; if (st) P.srs[id] = st; }); gapSync(); save(); updateGapBadge(); render(); };
    };
    $$('[data-del]').forEach(b => b.onclick = () => delUndo([b.dataset.del], 'Karte gelöscht.', 6000));
    if ($('#gapclear')) $('#gapclear').onclick = () => { const keys = Object.keys(P.gaps); delUndo(keys, `${keys.length} ${keys.length === 1 ? 'Lückenkarte' : 'Lückenkarten'} gelöscht.`, 10000); };
  });
  // Lernen: fällige Wissenslücke-Karten (gemeinsame Lernansicht aus js/karten.js)
  route(/^\/luecken\/(lernen|alle)(\/20)?$/, (a, p) => ET.study({ filter: isGap, portion: p === '/20', title: 'Wissenslücke', backHref: '#/luecken', backLabel: 'Wissenslücke' }));
  // Kritik 11, F12: direkt aus der Auswertung – nur die Lückenkarten dieses Falls, auch wenn sie erst in ein paar Minuten fällig wären
  const caseGap = (id) => (x) => isGap(x) && x.id.startsWith(gid('f:' + id + ':'));
  const gapCaseN = (id) => Object.keys(P.gaps).filter(k => k.startsWith('f:' + id + ':') && !isLearned({ s: stOf(k) })).length;
  route(/^\/luecken\/fall\/([\w-]+)$/, (id) => ET.study({ filter: caseGap(id), title: 'Fehler aus diesem Fall', backHref: '#/fall/' + id + '/auswertung', backLabel: 'Auswertung' }));

  // Kritik 22, F15: nur die EKG-Fehler einer Übung (r = Rhythmus, k = schockbar, s = STEMI), direkt aus dem Ergebnis der Runde
  const gapEkgN = (t) => Object.keys(P.gaps).filter(k => k.startsWith('ekg:' + t + ':') && !isLearned({ s: stOf(k) })).length;
  route(/^\/luecken\/ekg\/([rks])$/, (t) => ET.study({ filter: (x) => isGap(x) && x.id.startsWith(gid('ekg:' + t + ':')), title: 'EKG-Fehler üben', backHref: '#/ekg', backLabel: 'EKG-Trainer' }));

  Object.assign(ET, { DAY, gid, gapEkgN, gapCaseN, gapSync, gapList, gapDue, updateGapBadge, gapAdd, gapRemove, gapFront, gapView, relDue, gapQuestion, isQuizGap });
})(window.ET);
