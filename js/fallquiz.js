/* EinsatzTrainer – Fachwissen-Quiz nach einem Fall (offline, keine KI): Route #/fallquiz/<fallId>
 * Fragen je Fall in data/fallquiz/<id>.js (Verzeichnis data/fallquiz/_index.js), Aufbau: .claude/skills/fallquiz/SKILL.md
 *   { t: 'mc', q, o: [4 Antworten], k: [richtige], e: Erklärung, src }          – App bewertet
 *   { t: 'warum', q, muster: Musterantwort, punkte: [Kernpunkte ≥ 3], src }     – Selbstcheck mit Checkliste
 * Falsche MC-Frage / Warum-Frage unter 60 % → Karte in der Wissenslücke (FSRS): MC als Quiz (Schlüssel fq:…), Warum als Karteikarte (fw:…).
 * Bestwert je Fall in P.fallquiz[id] (Prozent). Je Durchgang 10 zufällige Fragen (8 MC + 2 Warum, siehe pickRun),
 * bei Fällen mit Krankheitsbild + 2 Krankheitsbild-Fragen (ET.kbQuiz, Selbstcheck wie Warum, Wissenslücke ebenfalls fw:…). */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, shuffle, app, CASES, P, save, route, render, hashId, gapAdd } = ET;
  const FQ = window.ET_FALLQUIZ || { ids: [], data: {} };
  P.fallquiz = P.fallquiz || {};
  const has = (id) => FQ.ids.includes(id);
  const best = (id) => P.fallquiz[id];

  // Quizdatei bei Bedarf nachladen (offline aus dem Service-Worker-Cache)
  function load(id) {
    if (FQ.data[id]) return Promise.resolve(FQ.data[id]);
    return new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'data/fallquiz/' + id + '.js';
      s.onload = () => FQ.data[id] ? ok(FQ.data[id]) : no(new Error('Quizdatei ohne Inhalt: ' + id));
      s.onerror = () => no(new Error('Quizdatei fehlt: ' + id));
      document.head.appendChild(s);
    });
  }

  // Prüfung einer Quizdatei (Selbsttest und Skill /fallquiz)
  function validate(id, quiz) {
    const bad = [], c = CASES.find(x => x.id === id);
    if (!c) bad.push('unbekannter Fall ' + id);
    const f = (quiz && quiz.fragen) || [];
    const mc = f.filter(q => q.t === 'mc'), wy = f.filter(q => q.t === 'warum');
    if (mc.length < 6) bad.push(`${id}: nur ${mc.length} MC-Fragen (mind. 6)`);
    if (wy.length < 2) bad.push(`${id}: nur ${wy.length} Warum-Fragen (mind. 2)`);
    if (!(quiz && quiz.quellen && quiz.quellen.length)) bad.push(id + ': quellen fehlen');
    f.forEach((q, i) => {
      const n = `${id} Frage ${i + 1}`;
      if (!q.q || !q.src) bad.push(n + ': Frage oder Quelle fehlt');
      if (q.t === 'mc') {
        if (!Array.isArray(q.o) || q.o.length !== 4 || new Set(q.o).size !== 4) bad.push(n + ': keine 4 verschiedenen Antworten');
        if (!Array.isArray(q.k) || !q.k.length || q.k.some(k => !(k >= 0 && k < 4)) || new Set(q.k).size !== q.k.length) bad.push(n + ': richtige Antworten ungültig');
        if (!q.e) bad.push(n + ': Erklärung fehlt');
      } else if (q.t === 'warum') {
        if (!q.muster) bad.push(n + ': Musterantwort fehlt');
        if (!Array.isArray(q.punkte) || q.punkte.length < 3) bad.push(n + ': mind. 3 Kernpunkte');
      } else bad.push(n + ': unbekannter Typ ' + q.t);
    });
    const qs = f.map(q => q.q); if (new Set(qs).size !== qs.length) bad.push(id + ': doppelte Frage');
    return bad;
  }

  const okList = (o, k) => `<ul>${k.map(i => `<li>${esc(o[i])}</li>`).join('')}</ul>`;

  route(/^\/fallquiz\/([\w-]+)$/, (id) => {
    const c = CASES.find(x => x.id === id);
    if (!c || !has(id)) { location.hash = '#/faelle'; return; }
    app().innerHTML = `<div class="pagehead"><h1>Fachwissen-Quiz</h1><p>Lädt …</p></div>`;
    const hash = location.hash;
    load(id).then(quiz => { if (location.hash === hash) run(c, quiz); })
      .catch(err => { app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/faelle">← Fälle</a><h1>Fachwissen-Quiz</h1></div><p class="empty">${esc(err.message)}</p>`; });
  });

  // Je Durchgang 10 zufällige Fragen: 8 MC + 2 Warum (bei weniger vorhandenen entsprechend weniger), MC zuerst;
  // hat der Fall ein Krankheitsbild (Feld faelle in data/krankheitsbilder/<id>.js), kommen 2 zufällige Krankheitsbild-Fragen dazu (= 12)
  const RUN_N = 10, RUN_W = 2, RUN_KB = 2;
  function pickRun(all, kbPool) {
    const mc = shuffle(all.filter(q => q.t === 'mc')), wy = shuffle(all.filter(q => q.t !== 'mc'));
    const nW = Math.min(RUN_W, wy.length), nM = Math.min(RUN_N - nW, mc.length);
    return mc.slice(0, nM).concat(wy.slice(0, nW), shuffle(kbPool || []).slice(0, RUN_KB));
  }

  function run(c, quiz) {
    const kbIt = ET.kbForCase ? ET.kbForCase(c.id) : null, kbPool = ET.kbQuiz ? ET.kbQuiz(kbIt) : [];
    // Zwischenstand (Kritik 19, F5): gemerkt werden die Fragen (Hash des Textes) und der Anteil richtig je Frage; fehlt eine Frage nach einem Update, beginnt das Quiz neu
    const rk = 'fallquiz/' + c.id, alt = ET.runde.get(rk), alle = quiz.fragen.concat(kbPool), altQ = alt && alt.q.map(h => alle.find(q => hashId(q.q) === h)), da = altQ && altQ.every(Boolean) ? alt : null, ab = da ? da.res.length : -1;
    const qs = da ? altQ : pickRun(quiz.fragen, kbPool), res = da ? da.res.slice() : [], poolN = quiz.fragen.length + kbPool.length;   // res[i] = Anteil richtig 0–1
    const src = 'Fachwissen-Quiz: ' + c.title, top = 'Fall „' + c.title + '“';
    const kbx = ET.kbBox ? ET.kbBox(kbIt) : '';   // „Alle Infos“ zum Krankheitsbild (Fahrplan 27)
    const pt = (q, p) => q.kb ? ET.rt(p) : esc(p);   // Krankheitsbild-Kernpunkte dürfen **fett** enthalten (kbQuiz entfernt es für die Checkliste)
    const deb = ET.fcHasDebrief && ET.fcHasDebrief(c.id);   // Auswertung des gerade gespielten Falls noch da → dorthin zurück
    const head = (i) => `<div class="pagehead"><a class="btn ghost sm" href="#/fall/${c.id}${deb ? '/auswertung' : ''}">← ${deb ? 'Auswertung' : 'Fall'} „${esc(c.title)}“</a><h1>Fachwissen-Quiz</h1><p>${esc(c.title)} · Frage ${i + 1} von ${qs.length}${poolN > qs.length ? ` <span class="note">(zufällig aus ${poolN})</span>` : ''}</p></div>
      <div class="qprog"><i style="width:${i / qs.length * 100}%"></i></div>`;
    const merken = () => ET.runde.set(rk, { q: qs.map(q => hashId(q.q)), res, t: src, d: res.length < qs.length ? `Frage ${res.length + 1} von ${qs.length}` : 'Alle Fragen beantwortet, Auswertung ansehen', ic: '🎓' });
    const weiterab = (i) => { if (i !== ab) return; $('.qprog').insertAdjacentHTML('afterend', ET.runde.hinweis(`Du machst bei Frage ${i + 1} weiter.`)); $('#rneu').onclick = () => { ET.runde.del(rk); render(); }; };
    const show = (i) => {
      if (i >= qs.length) return finish();
      const q = qs[i];
      if (q.t === 'mc') {
        const ord = shuffle([0, 1, 2, 3]), o = ord.map(j => q.o[j]), k = ord.map((j, n) => q.k.includes(j) ? n : -1).filter(n => n >= 0), sel = new Set();
        app().innerHTML = head(i) + `<section class="panel quiz"><p class="eyebrow">Multiple Choice</p><h2 class="qq">${esc(q.q)}</h2>
          <p class="note">Eine oder mehrere Antworten sind richtig.</p>
          <div class="mc">${o.map((x, n) => `<button type="button" class="mco" data-j="${n}" aria-pressed="false"><span class="box"></span><span>${esc(x)}</span></button>`).join('')}</div>
          <div class="row"><button class="btn primary" id="chk" disabled>Prüfen</button></div><div id="fb" role="status" aria-live="polite"></div></section>`; weiterab(i);
        $$('.mco').forEach(b => b.onclick = () => { if (b.disabled) return; const j = +b.dataset.j; sel.has(j) ? sel.delete(j) : sel.add(j); b.classList.toggle('on', sel.has(j)); b.setAttribute('aria-pressed', sel.has(j)); $('#chk').disabled = !sel.size; });
        $('#chk').onclick = () => {
          const ok = k.length === sel.size && k.every(n => sel.has(n));
          $$('.mco').forEach(b => { const j = +b.dataset.j, r = k.includes(j), s = sel.has(j); b.disabled = true; b.classList.add(r && s ? 'right' : r ? 'missed' : s ? 'wrong' : 'neutral'); });
          $('#chk').hidden = true; res[i] = ok ? 1 : 0; merken();
          if (!ok) gapAdd(`fq:${c.id}:${hashId(q.q)}`, { src, top, front: q.q, back: okList(q.o, q.k) + `<p>${esc(q.e)}</p>`, mc: { q: q.q, o: q.o, k: q.k, e: q.e } });
          $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><h3>${ok ? 'Richtig!' : 'Nicht ganz – richtig ist:'}</h3>${ok ? '' : okList(q.o, q.k)}<p>${esc(q.e)}</p><p class="note">Quelle: ${esc(ET.srcShow(q.src))}</p>${kbx}
            <button class="btn primary" id="nq">${i + 1 < qs.length ? 'Weiter' : 'Auswertung'}</button></div>`;
          $('#nq').onclick = () => show(i + 1); ET.softFocus($('#nq'), $('#fb h3'));
        };
      } else {
        app().innerHTML = head(i) + `<section class="panel quiz"><p class="eyebrow">${q.kb ? `📚 Krankheitsbild: ${esc(kbIt.name)}` : 'Warum? – wie in der mündlichen Prüfung'}</p><h2 class="qq">${esc(q.q)}</h2>
          <label class="field">Deine Antwort (optional, nur für dich)<textarea id="fqtxt" rows="4" placeholder="Stichpunkte reichen …"></textarea></label>
          <div class="row"><button class="btn primary" id="rev">Musterlösung zeigen</button></div>
          <div id="fqans" hidden><div class="answer">${q.kb ? q.mustHtml : `<p>${esc(q.muster)}</p>`}</div>
            <p class="note"><b>Selbstcheck:</b> Welche Kernpunkte hattest du (sinngemäß)?</p>
            <div class="fqpts">${q.punkte.map((p, n) => `<label class="fqp"><input type="checkbox" data-n="${n}"><span>${pt(q, p)}</span></label>`).join('')}</div>
            <p class="note">Quelle: ${esc(ET.srcShow(q.src))}</p>${kbx}<button class="btn primary" id="nq">${i + 1 < qs.length ? 'Weiter' : 'Auswertung'}</button></div></section>`;
        weiterab(i); $('#rev').onclick = () => { $('#rev').hidden = true; $('#fqans').hidden = false; };
        $('#nq').onclick = () => {
          const r = $$('.fqp input:checked').length / q.punkte.length; res[i] = r; merken();
          if (r < 0.6) gapAdd(`fw:${c.id}:${hashId(q.q)}`, { src, top, front: q.q, back: q.kb ? `<ul>${q.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${q.mustHtml}` : `<p>${esc(q.muster)}</p><ul>${q.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` });
          show(i + 1);
        };
      }
    };
    const finish = () => {
      ET.runde.del(rk);
      const pct = Math.round(res.reduce((s, r) => s + (r || 0), 0) / qs.length * 100), prev = best(c.id), newBest = prev == null || pct > prev;
      if (newBest) { P.fallquiz[c.id] = pct; }
      save();
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/faelle">← Fälle</a><h1>Fachwissen-Quiz: Auswertung</h1><p>${esc(c.title)}</p></div>
        <section class="panel center"><div class="score">${pct}<small> %</small></div>
          <div class="meter"><i class="${pct >= 85 ? 'good' : pct >= 60 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
          <p>${prev == null ? '<span class="tag">Erster Versuch</span> ' : newBest ? '<span class="tag good">Neuer Bestwert</span> ' : `Bestwert ${prev} %. `}Falsches und unsichere Warum-Fragen liegen jetzt in der Wissenslücke (Heute → Wiederholen).</p>
          <div class="row center"><a class="btn primary" href="#/fallquiz/${c.id}" id="again">Quiz nochmal</a>${deb ? `<a class="btn" href="#/fall/${c.id}/auswertung">Zur Fall-Auswertung</a>` : ''}<a class="btn" href="#/fall/${c.id}">Fall nochmal spielen</a><a class="btn ghost" href="#/faelle">Fälle</a></div></section>
        <section class="panel"><h2 class="sh">Deine Antworten</h2><ul class="checks">${qs.map((q, i) => { const r = res[i] || 0, cl = r >= 1 ? 'ok' : r >= 0.6 ? 'part' : 'no';
          return `<li class="${cl}"><span class="ic">${cl === 'ok' ? '✓' : cl === 'part' ? '◐' : '✗'}</span><span>${esc(q.q)}<span class="why">${q.t === 'mc' ? 'Multiple Choice' : `${q.kb ? 'Krankheitsbild' : 'Warum'} · ${Math.round(r * q.punkte.length)}/${q.punkte.length} Kernpunkte`}</span></span><span class="pts">${Math.round(r * 100)} %</span></li>`; }).join('')}</ul>
          <p class="note">Quellen: ${esc(quiz.quellen.concat(kbPool.length ? [kbPool[0].src] : []).join(' · '))}${quiz.stand ? ' · Stand ' + esc(quiz.stand) : ''}</p></section>`;
      $('#again').onclick = (e) => { e.preventDefault(); render(); };
    };
    show(da ? ab : 0);
  }

  Object.assign(ET, { fqHas: has, fqBest: best, fqLoad: load, fqValidate: validate, FALLQUIZ: FQ });
})(window.ET);
