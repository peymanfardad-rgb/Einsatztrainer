/* EinsatzTrainer – Schnelltest (bis 1.184 „Prüfungssimulation“): Fall + 30 Fragen (Zeitlimit) + Megacode mit Abschlussbericht */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, app, CASES, P, save, route, render, pick, shuffle, L, SUBS, QUIZ, CPR_SCEN, gapAdd, okList, record, mmss } = ET;
  const QN = 30, QTIME = 45 * 60;           // 30 Fragen, 45 Minuten
  P.exams = P.exams || []; P.cprRuns = P.cprRuns || [];
  const LVL3 = (c) => c.level >= 2;

  // ---------- Stationen auswerten ----------
  const caseResult = (ex) => { const r = P.runs.find(x => x.id === ex.caseId && x.at >= ex.at); return r ? r.pct : null; };
  const cprResult = (ex) => { const r = P.cprRuns.find(x => x.id === ex.cprId && x.at >= ex.at); return r ? r.pct : null; };
  const stations = (ex) => [
    { k: 'case', t: 'Praktischer Teil: Fallbeispiel', d: (CASES.find(c => c.id === ex.caseId) || {}).title || '', href: '#/fall/' + ex.caseId, pct: caseResult(ex) },
    { k: 'quiz', t: `Schriftlicher Teil: ${QN} Fragen, ${QTIME / 60} Minuten`, d: ex.quiz ? `${ex.quiz.up ? 'Die Zeit war um. ' : ''}${ex.quiz.right} von ${ex.quiz.n} richtig${ex.quiz.leer ? `, ${ex.quiz.leer} nicht beantwortet` : ''}` : ex.quizDraft ? 'Angefangen, die Uhr steht' : '3 Fragen je Themenfeld, Rückmeldung erst am Ende', href: '#/pruefung/quiz', pct: ex.quiz ? ex.quiz.pct : null },
    { k: 'cpr', t: 'Reanimation: Megacode', d: (CPR_SCEN.find(s => s.id === ex.cprId) || {}).title || '', href: '#/reanimation/megacode/' + ex.cprId, pct: cprResult(ex) }
  ];
  function newExam() {
    const cand = CASES.filter(LVL3);
    const fresh = cand.filter(c => P.best[c.id] == null || P.best[c.id] < 85);
    const c = pick(fresh.length ? fresh : cand), s = pick(CPR_SCEN);
    P.exam = { at: Date.now(), caseId: c.id, cprId: s.id, quiz: null }; ET.megaNeu(s.id);
    save();
  }

  // ---------- Hinweisleiste während einer laufenden Prüfung ----------
  function examBar() {
    let bar = document.getElementById('examBar');
    const path = (location.hash || '#/').slice(1);
    // nie über einem laufenden Fall oder Megacode (Kritik 15, F5); die praktische Prüfung hat „Weitermachen“ auf Heute und im Tab Prüfung
    const show = P.exam && !document.body.classList.contains('playing') && !/^\/pruefung(\/|$)/.test(path);
    if (!show) { if (bar) bar.hidden = true; return; }
    if (!bar) { bar = document.createElement('a'); bar.id = 'examBar'; bar.className = 'exambar'; bar.href = '#/pruefung/simulation'; document.body.appendChild(bar); }
    const done = stations(P.exam).filter(s => s.pct != null).length;
    bar.textContent = `Schnelltest: ${done} von 3 Stationen →`;
    bar.hidden = false;
  }
  window.addEventListener('hashchange', () => setTimeout(examBar, 0));
  setTimeout(examBar, 0);

  // ---------- Übersicht ----------
  route(/^\/pruefung\/simulation$/, () => {
    const ex = P.exam;
    const hist = P.exams.slice().reverse().slice(0, 8);
    if (!ex) {
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>Schnelltest</h1><p>Zum Testen deines Stands: ein Fallbeispiel (praktisch), ${QN} Fragen aus allen 10 Themenfeldern in ${QTIME / 60} Minuten (schriftlich) und ein Megacode (Reanimation). Am Ende bekommst du einen Bericht mit deinen Stärken und Lücken.</p></div>
        <section class="panel"><div class="row"><button class="btn primary big" id="start">Schnelltest starten</button></div><p class="note"><b>Dauer:</b> etwa ${QTIME / 60 + 20} Minuten – Fall ca. 10, schriftlich ${QTIME / 60}, Megacode ca. 10. <b>Pause:</b> jederzeit. Verlässt du den schriftlichen Teil, hält die Uhr an.</p><p class="note">Die Stationen kannst du in beliebiger Reihenfolge machen. Trainingsziel: jede Station mindestens 70 %. Falsche Antworten landen in der Wissenslücke.</p></section>
        ${hist.length ? `<section class="panel"><h2 class="sh">Bisherige Schnelltests</h2><ul class="checks">${hist.map((h, k) => `<li class="${h.pass ? 'ok' : 'no'}"><span class="ic">${h.pass ? '✓' : '✗'}</span><span>${new Date(h.at).toLocaleDateString('de-DE')}<span class="why">Fall ${h.case} % · Fragen ${h.quiz} % · Megacode ${h.cpr} %${h.qz ? ` · <a href="#/pruefung/bericht/${P.exams.length - 1 - k}">Bericht ansehen</a>` : ''}</span></span><span class="pts">${h.total} %</span></li>`).join('')}</ul></section>` : ''}`;
      $('#start').onclick = () => { newExam(); render(); };
      return;
    }
    const st = stations(ex), all = st.every(s => s.pct != null);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung">← Prüfung</a><h1>Schnelltest</h1><p>Gestartet ${new Date(ex.at).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })}. Bearbeite alle drei Stationen.</p></div>
      <h2 class="sr-only">Stationen</h2><div class="cards">${st.map((s, i) => `<a class="case" href="${s.href}"><div class="case-top"><span class="tag">Station ${i + 1}</span>${s.pct != null ? `<span class="best ${s.pct >= 70 ? 'good' : 'bad'}">${s.pct} %</span>` : ''}</div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div class="case-bot"><span class="go">${s.pct != null ? 'Erledigt' : 'Starten'}</span></div></a>`).join('')}</div>
      <div class="row">${all ? '<button class="btn primary big" id="fin">Ergebnis ansehen</button>' : '<p class="note">Das Ergebnis siehst du, sobald alle drei Stationen erledigt sind.</p>'}<button class="btn ghost" id="abort">Schnelltest verwerfen</button></div>`;
    if (all) $('#fin').onclick = () => finish();
    $('#abort').onclick = async () => { if (await ET.ask('Diesen Schnelltest verwerfen? Die Ergebnisse sind dann weg.', 'Verwerfen', 'Weitermachen', 'weg')) { delete P.exam; save(); examBar(); render(); } };
  });

  // ---------- Schriftlicher Teil ----------
  route(/^\/pruefung\/quiz$/, () => {
    const ex = P.exam; if (!ex) { location.hash = '#/pruefung/simulation'; return; }
    if (ex.quiz) { location.hash = '#/pruefung/simulation'; return; }
    // Entwurf in P.exam.quizDraft: Fragen, Antworten und aktuelle Frage bleiben erhalten, wenn man die Seite verlässt
    // (Zurück-Link, Menü) – beim Wiederkommen geht es dort weiter. Verlassen hält die Uhr an (Kritik 16, F16): D.ms = verbrauchte Zeit.
    if (!ex.quizDraft) {
      const pool = [];
      L.felder.forEach(f => { pool.push(...shuffle(QUIZ.filter(q => SUBS[q.sub] && SUBS[q.sub].tf.id === f.id)).slice(0, QN / L.felder.length)); });
      const fresh = shuffle(pool).map(x => { const g = x.gen ? x.gen() : { o: x.o, k: x.k }; const ord = shuffle(g.o.map((_, i) => i)); return { id: x.id, sub: x.sub, q: x.q, e: x.e, o: ord.map(i => g.o[i]), k: ord.map((i, j) => g.k.includes(i) ? j : -1).filter(j => j >= 0), sel: [] }; });
      ex.quizDraft = { qs: fresh, ms: 0, i: 0 }; save();
    }
    const D = ex.quizDraft, qs = D.qs; let i = D.i || 0, timer = null, seg = Date.now();
    if (D.ms == null) D.ms = Math.min((QTIME - 60) * 1e3, Math.max(0, Date.now() - (D.t0 || Date.now())));   // angefangen vor 1.185
    const used = () => D.ms + (seg ? Date.now() - seg : 0);
    const keep = () => { D.i = i; D.ms = used(); if (seg) seg = Date.now(); save(); };   // nur bei Fragewechsel und beim Verlassen speichern (save zählt auch Lerntage-Aktivität)
    const left = () => Math.max(0, QTIME - Math.round(used() / 1000));
    const end = (up) => {
      clearInterval(timer);
      delete ex.quizDraft;
      const per = {}; let right = 0;
      qs.forEach(q => {
        const ok = q.k.length === q.sel.length && q.k.every(j => q.sel.includes(j)); q.ok = ok; if (ok) right++;
        const tf = SUBS[q.sub].tf.id; per[tf] = per[tf] || { r: 0, n: 0 }; per[tf].n++; if (ok) per[tf].r++;
        if (!q.sel.length) return;   // nicht beantwortet zählt als falsch, ist aber keine Wissenslücke
        record(q.id, ok);
        if (!ok) gapAdd('q:' + q.id, { src: 'Schnelltest: ' + SUBS[q.sub].name, top: SUBS[q.sub].name, front: q.q, back: okList(q.o, q.k) + (q.e ? `<p>${esc(q.e)}</p>` : '') });
      });
      ex.quiz = { pct: Math.round(right / qs.length * 100), right, n: qs.length, per, sec: QTIME - left(), leer: qs.filter(q => !q.sel.length).length, ...(up ? { up: 1 } : {}), wrong: qs.filter(q => !q.ok).map(q => ({ q: q.q, a: q.k.map(j => q.o[j]) })) };
      save(); location.hash = '#/pruefung/simulation';
    };
    const show = () => {
      const q = qs[i];
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/simulation" id="qleave">← Pause</a><h1>Schriftlicher Teil</h1></div>
        <div class="qsticky"><p class="qclk"><b id="clk">${mmss(left())}</b> verbleibend · Frage ${i + 1} von ${qs.length} · ${qs.filter(x => x.sel.length).length} beantwortet</p><div class="qprog"><i style="width:${i / qs.length * 100}%"></i></div></div>
        <section class="panel quiz"><p class="eyebrow">${esc(SUBS[q.sub].tf.n + ' · ' + SUBS[q.sub].name)}</p><h2 class="qq">${esc(q.q)}</h2><p class="note">Eine oder mehrere Antworten sind richtig.</p>
          <div class="mc">${q.o.map((o, j) => `<button type="button" class="mco ${q.sel.includes(j) ? 'on' : ''}" data-j="${j}" aria-pressed="${q.sel.includes(j)}"><span class="box"></span><span>${esc(o)}</span></button>`).join('')}</div>
          <div class="row"><button class="btn" id="prev" ${i ? '' : 'disabled'}>Zurück</button>${i + 1 < qs.length ? '<button class="btn primary" id="next">Weiter</button>' : '<button class="btn primary" id="done">Abgeben</button>'}</div></section>`;
      document.querySelectorAll('.mco').forEach(b => b.onclick = () => { const j = +b.dataset.j; q.sel = q.sel.includes(j) ? q.sel.filter(x => x !== j) : [...q.sel, j]; b.classList.toggle('on'); b.setAttribute('aria-pressed', q.sel.includes(j)); });
      $('#prev').onclick = () => { i--; keep(); show(); };
      if ($('#next')) $('#next').onclick = () => { i++; keep(); show(); };
      if ($('#done')) $('#done').onclick = async () => { const open = qs.filter(x => !x.sel.length).length; if (!open || await ET.ask(`${open === 1 ? 'Eine Frage ist' : `${open} Fragen sind`} noch leer. Trotzdem abgeben?`, 'Abgeben', 'Zurück', 'weg')) end(); };
    };
    if (!left()) { end(true); return; }
    timer = setInterval(() => { const c = $('#clk'); if (c) c.textContent = mmss(left()); if (seg && !left()) end(true); }, 1000);
    const vis = () => { if (document.hidden) { keep(); seg = 0; } else if (!seg) seg = Date.now(); }; document.addEventListener('visibilitychange', vis);   // andere App oder Bildschirm aus: Pause
    ET.setCleanup(() => { clearInterval(timer); document.removeEventListener('visibilitychange', vis); if (ex.quizDraft === D) keep(); });
    show();
  });

  // ---------- Bericht ----------
  // Bericht wird mit der Prüfung gespeichert (Details der letzten 5 Prüfungen) und hat eine eigene Adresse
  // #/pruefung/bericht/<n> – so führen die Links „Quiz üben“, „Fall wiederholen“ … nicht mehr ins Leere.
  function finish() {
    const ex = P.exam, cs = caseResult(ex), cp = cprResult(ex), qz = ex.quiz;
    const total = Math.round((cs + qz.pct + cp) / 3), pass = cs >= 70 && qz.pct >= 70 && cp >= 70;
    P.exams.push({ at: ex.at, case: cs, quiz: qz.pct, cpr: cp, total, pass, caseId: ex.caseId, cprId: ex.cprId, qz: { ...qz } });
    P.exams.slice(0, -5).forEach(h => { delete h.qz; });
    delete P.exam; save(); examBar();
    const n = P.exams.length - 1;
    history.replaceState(null, '', '#/pruefung/bericht/' + n);
    report(n);
  }
  route(/^\/pruefung\/bericht\/(\d+)$/, (n) => report(+n));
  function report(n) {
    const h = P.exams[n];
    if (!h || !h.qz) { location.replace('#/pruefung/simulation'); return; }
    const { case: cs, cpr: cp, total, pass } = h, qz = { pct: h.quiz, ...h.qz };
    const per = L.felder.map(f => ({ f, ...(qz.per[f.id] || { r: 0, n: 0 }) }));
    const weak = per.filter(x => x.n && x.r / x.n < 0.67);
    const c = CASES.find(x => x.id === h.caseId), s = CPR_SCEN.find(x => x.id === h.cprId);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/simulation">← Schnelltest</a><h1>Ergebnis</h1><p>${new Date(h.at).toLocaleDateString('de-DE')} · jederzeit wieder aufrufbar unter „Bisherige Schnelltests“</p></div>
      <section class="panel center"><div class="score">${total}<small> % gesamt</small></div><div class="meter"><i class="${pass ? 'good' : 'bad'}" style="width:${total}%"></i></div>
        <p class="verdict">${pass ? '✓ Trainingsziel erreicht: jede Station mindestens 70 %.' : '✗ Trainingsziel noch nicht erreicht: mindestens eine Station unter 70 %.'}</p></section>
      <div class="result"><div class="stack">
        <section class="panel"><h2 class="sh">Stationen</h2><ul class="checks">
          <li class="${cs >= 70 ? 'ok' : 'no'}"><span class="ic">1</span><span>Fallbeispiel<span class="why">${esc(c ? c.title : '')}</span></span><span class="pts">${cs} %</span></li>
          <li class="${qz.pct >= 70 ? 'ok' : 'no'}"><span class="ic">2</span><span>Schriftlich<span class="why">${qz.right}/${qz.n} richtig in ${mmss(qz.sec)}</span></span><span class="pts">${qz.pct} %</span></li>
          <li class="${cp >= 70 ? 'ok' : 'no'}"><span class="ic">3</span><span>Megacode<span class="why">${esc(s ? s.title : '')}</span></span><span class="pts">${cp} %</span></li></ul></section>
        <section class="panel"><h2 class="sh">Schriftlich nach Themenfeld</h2><ul class="checks">${per.map(x => `<li class="${!x.n ? 'none' : x.r / x.n >= 0.67 ? 'ok' : 'no'}"><span class="ic">${x.f.n}</span><span>${esc(x.f.name)}</span><span class="pts">${x.r}/${x.n}</span></li>`).join('')}</ul></section>
      </div><div class="stack">
        <section class="panel"><h2 class="sh">Nächste Schritte</h2><ul class="teach">
          ${weak.map(x => `<li>Themenfeld ${x.f.n} (${esc(x.f.name)}): <a href="#/lernen/quiz/${x.f.id}/10">Quiz üben</a></li>`).join('')}
          ${cs < 70 && c ? `<li>Fall wiederholen: <a href="#/fall/${c.id}">${esc(c.title)}</a></li>` : ''}
          ${cp < 70 && s ? `<li>Megacode wiederholen: <a href="#/reanimation/megacode/${s.id}">${esc(s.title)}</a></li>` : ''}
          <li>Falsche Antworten liegen in der <a href="#/luecken">Wissenslücke</a>.</li></ul></section>
        ${qz.wrong.length ? `<section class="panel"><h2 class="sh">Falsch beantwortet (${qz.wrong.length})</h2><ul class="teach">${qz.wrong.map(w => `<li><b>${esc(w.q)}</b><br>Richtig: ${w.a.map(esc).join(' · ')}</li>`).join('')}</ul></section>` : ''}
      </div></div>`;
  }

  Object.assign(ET, { examBar });
})(window.ET);
