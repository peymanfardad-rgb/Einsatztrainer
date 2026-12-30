/* EinsatzTrainer – Skill-Trainer für die praktische Prüfung (Fahrplan Schritt 5, entschieden 23.11.2026).
 * Daten: data/skills.js. Routen: #/skills (Übersicht), #/skills/<id> (Ablauf lernen), #/skills/<id>/ueben (Lernmodus),
 * #/skills/<id>/pruefung (Prüfungsmodus).
 * Ablauf: Schritte gemischt (mit Fallen) in der richtigen Reihenfolge antippen. Blöcke = Reihenfolge frei.
 *   richtiger Schritt → weiter; anderer Schritt → Fehler, der richtige wird gezeigt und gesetzt;
 *   übersprungener kritischer Schritt (⚠) oder Falle → im Prüfungsmodus Abbruch (0 %), im Lernmodus nur Erklärung.
 * Wertung (nur Prüfungsmodus): beim ersten Versuch richtige Schritte / alle; „bestanden“ = kein Abbruch und max. 1 Fehler.
 * Bestwert P.skills[id] = { best, ok, n }. Wissenslücke: falscher Schritt → Quizkarte sk:<id>:<hash> („Was kommt nach …?“),
 * Abbruch → Karteikarte sk:<id>:a:<hash>. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, shuffle, app, P, save, route, hashId, gapAdd } = ET;
  const SK = window.ET_SKILLS || [];
  P.skills = P.skills || {};
  const rec = (id) => P.skills[id] || null;
  P.skillsL = P.skillsL || {};                       // Lernmodus einmal durchgespielt (Kritik 9, F4)
  const learned = (id) => !!(rec(id) || P.skillsL[id]);
  ET.skillHref = (id) => `#/skills/${id}/${learned(id) ? 'pruefung' : 'ueben'}`;   // Heute und Lernplan: nie Geübtes zuerst im Lernmodus (Kritik 20, F5)

  // Datenprüfung (Selbsttest)
  function validate(s) {
    const bad = [], n = s.id;
    if (!s.id || !s.name || !(s.src && s.src.length)) bad.push(n + ': id, Name oder Quelle fehlt');
    if (!(s.steps && s.steps.length >= 8)) bad.push(n + ': mind. 8 Schritte');
    if (!(s.traps && s.traps.length >= 2)) bad.push(n + ': mind. 2 Fallen');
    const all = (s.steps || []).concat(s.traps || []), txt = all.map(x => x.t);
    if (all.some(x => !x.t || !x.why)) bad.push(n + ': Schritt ohne Text oder Begründung');
    if (new Set(txt).size !== txt.length) bad.push(n + ': doppelter Schritttext');
    if (s.inv && !(window.ET_INVASIV || []).some(x => x.id === s.inv)) bad.push(n + ': SAA-Seite ' + s.inv + ' unbekannt');
    (s.act || []).forEach(a => { if (!(window.ET_ACTIONS || []).some(x => x.id === a)) bad.push(n + ': Maßnahme ' + a + ' unbekannt'); });
    // Blöcke zusammenhängend und mind. 2 Schritte
    const seen = new Set(); let prev;
    (s.steps || []).forEach(x => { if (x.b != null && x.b !== prev && seen.has(x.b)) bad.push(n + ': Block ' + x.b + ' nicht zusammenhängend'); if (x.b != null) seen.add(x.b); prev = x.b; });
    seen.forEach(b => { if (s.steps.filter(x => x.b === b).length < 2) bad.push(n + ': Block ' + b + ' mit nur einem Schritt'); });
    return bad;
  }

  const head = (s, sub) => `<div class="pagehead"><a class="btn ghost sm" href="#/skills">← Skill-Trainer</a><h1>${esc(s.name)}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`;
  const recTxt = (s) => { const r = rec(s.id); return r ? `Bestwert ${r.best} %${r.ok ? ' · ✓ bestanden' : ''}` : 'noch nicht geübt'; };

  // ---------- Übersicht ----------
  // Kritik 9, F10: Gruppen statt flacher Liste; Modus-Erklärung oben in einer Zeile
  const SK_GROUPS = [['Zugänge', ['iv', 'io']], ['Blutung & Trauma', ['tourniquet', 'becken', 'entlastung']],
    ['Elektrotherapie', ['kardioversion', 'pacer']], ['Atemweg & Beatmung', ['cpap', 'ltsd', 'lmad', 'igel', 'bmv']]];
  const skRow = (s) => ['#/skills/' + s.id, s.icon || '🖐️', s.name, `${s.steps.length} Schritte · ${recTxt(s)}`];
  route(/^\/skills$/, () => {
    const ok = SK.filter(s => (rec(s.id) || {}).ok).length;
    const inG = new Set(SK_GROUPS.flatMap(g => g[1])), rest = SK.filter(s => !inG.has(s.id));
    const groups = SK_GROUPS.map(([t, ids]) => [t, ids.map(id => SK.find(s => s.id === id)).filter(Boolean)])
      .concat(rest.length ? [['Weitere', rest]] : []).filter(g => g[1].length);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/training">← Training</a><h1>Skill-Trainer</h1>
      <p>Schritte in der richtigen Reihenfolge antippen. Lernmodus erklärt jeden Fehler; der Prüfungsmodus bricht bei Fallen und übersprungenen ⚠-Schritten ab und legt Fehler in deine <a href="#/luecken">Wissenslücke</a>. ${ok}/${SK.length} bestanden.</p></div>
      <div class="sklist">${groups.map(([t, list]) => ET.hubGroup(t, list.map(skRow))).join('')}</div>`;
  });

  // Zwischenstand je Skill und Modus (Kritik 19, F5); sig = Texte der Schritte: nach einer Änderung des Ablaufs beginnt der Durchgang neu
  const rKey = (s, exam) => `skills/${s.id}/${exam ? 'pruefung' : 'ueben'}`, sig = (s) => hashId(s.steps.concat(s.traps).map(x => x.t).join('|'));
  const offen = (s, exam) => { const a = ET.runde.get(rKey(s, exam)); return a && a.sig === sig(s) ? a : null; };

  // ---------- Ablauf lernen ----------
  route(/^\/skills\/([\w-]+)$/, (id) => {
    const s = SK.find(x => x.id === id); if (!s) { location.hash = '#/skills'; return; }
    const one = (x, i) => `<li><b>${i + 1}.</b> ${x.crit ? '<span class="skcrit" title="kritischer Schritt">⚠</span> ' : ''}${esc(x.t)}<span class="why">${esc(x.why)}</span></li>`;
    let li = '';
    for (let i = 0; i < s.steps.length; ) {
      const b = s.steps[i].b;
      if (b == null) { li += one(s.steps[i], i); i++; continue; }
      let k = i; while (k < s.steps.length && s.steps[k].b === b) k++;
      li += `<li class="skgrp"><span class="skbh">Schritte ${i + 1}–${k} in beliebiger Reihenfolge</span><ol>${s.steps.slice(i, k).map((x, n) => one(x, i + n)).join('')}</ol></li>`;
      i = k;
    }
    const oP = offen(s, true), oL = offen(s, false), erstP = oP || (!oL && learned(s.id));   // Angefangenes zuerst
    const bP = `<a class="btn${erstP ? ' primary' : ''}" href="#/skills/${s.id}/pruefung">${oP ? `Prüfung weitermachen, Schritt ${oP.done.length + 1}` : 'Prüfungsmodus starten'}</a>`, bL = `<a class="btn${erstP ? '' : ' primary'}" href="#/skills/${s.id}/ueben">${oL ? `Weiterüben, Schritt ${oL.done.length + 1}` : 'Üben im Lernmodus'}</a>`;
    app().innerHTML = head(s, esc(s.kurz.replace(/\.$/, '')) + ' · ' + recTxt(s)) + `
      <div class="row">${erstP ? bP + bL : bL + bP}${s.inv ? `<a class="btn ghost sm" href="#/invasiv/${s.inv}">SAA-Seite</a>` : ''}</div>
      ${learned(s.id)   // Kritik 10, F33: geübter Skill → Prüfung ist der Hauptknopf, der Ablauf steht nicht offen direkt darunter
        ? `<details class="panel dmore skab"><summary><h2 class="sh">Ablauf ansehen <small>${s.steps.length} Schritte</small></h2></summary><ol class="skflow">${li}</ol><p class="note">⚠ = kritischer Schritt: übersprungen oder zu spät → Abbruch im Prüfungsmodus.</p></details>`
        : `<section class="panel"><h2 class="sh">Ablauf</h2><ol class="skflow">${li}</ol><p class="note">⚠ = kritischer Schritt: übersprungen oder zu spät → Abbruch im Prüfungsmodus.</p></section>`}
      <section class="panel"><h2 class="sh">Fallen (führen zum Abbruch)</h2><ul class="checks">${s.traps.map(x => `<li class="no"><span class="ic">✗</span><span>${esc(x.t)}<span class="why">${esc(x.why)}</span></span><span class="pts"></span></li>`).join('')}</ul></section>
      ${s.kids ? `<section class="panel"><h2 class="sh">Beim Kind</h2><p>${esc(s.kids)}</p></section>` : ''}
      <p class="note">Quellen: ${esc(s.src.join(' · '))}</p>`;
  });

  // ---------- Durchgang ----------
  route(/^\/skills\/([\w-]+)\/(ueben|pruefung)$/, (id, mode) => {
    const s = SK.find(x => x.id === id); if (!s) { location.hash = '#/skills'; return; }
    run(s, mode === 'pruefung');
  });

  function run(s, exam) {
    const N = s.steps.length;
    const alt = offen(s, exam), st = { done: new Map(alt ? alt.done : []), miss: alt ? alt.miss.slice() : [], abort: null, used: new Set(alt ? alt.used : []), msg: '' };  // done: Index → 'ok' | 'miss'
    const pool = alt ? alt.pool : shuffle(s.steps.map((_, i) => 's' + i).concat(s.traps.map((_, i) => 't' + i)));
    // erlaubte nächste Schritte: der erste offene – liegt er in einem Block, alle offenen Schritte dieses Blocks
    const allowed = () => {
      const i0 = s.steps.findIndex((_, i) => !st.done.has(i)); if (i0 < 0) return [];
      const b = s.steps[i0].b; if (b == null) return [i0];
      const out = []; for (let i = i0; i < N && s.steps[i].b === b; i++) if (!st.done.has(i)) out.push(i); return out;
    };
    // Kritik 9, F1: Rückmeldung als Leiste unten (wie im Fall), Liste springt nicht, Fokus bleibt in den Optionen
    const fb = (cls, h, p) => `<p class="${cls === 'no' ? 'err' : 'warn'}"><b>${esc(h)}.</b> ${p ? esc(p) : ''}</p>`;
    const stepLi = (i) => `<li class="${st.done.get(i)}"><span class="ic" aria-hidden="true">${st.done.get(i) === 'ok' ? '✓' : '✗'}</span>${esc(s.steps[i].t)}</li>`;
    const sub = () => `${exam ? 'Prüfungsmodus' : 'Lernmodus'} · Schritt ${Math.min(st.done.size + 1, N)} von ${N}`;
    let lastI = 0, showAll = exam;
    // Kritik 12, F7: im Lernmodus nur 4–6 Kandidaten (richtige Schritte + die nächsten + eine Falle + Zufall), „Alle Schritte zeigen“ für die ganze Liste
    const cands = () => {
      const left = pool.filter(k => !st.used.has(k)); if (showAll) return left;
      const ok = allowed(), want = new Set(ok.map(i => 's' + i));
      s.steps.map((_, i) => i).filter(i => !st.done.has(i) && !ok.includes(i)).slice(0, 2).forEach(i => want.add('s' + i));
      const tr = left.filter(k => k[0] === 't'); if (tr.length) want.add(tr[st.done.size % tr.length]);
      for (const k of left) { if (want.size >= Math.max(5, ok.length + 3)) break; want.add(k); }
      return left.filter(k => want.has(k));
    };
    const optHTML = () => cands().map(k => { const x = k[0] === 's' ? s.steps[+k.slice(1)] : s.traps[+k.slice(1)]; return `<button type="button" class="skopt" data-k="${k}">${esc(x.t)}</button>`; }).join('');
    const bindOpts = () => $$('.skopt').forEach(b => { b.onclick = () => tap(b.dataset.k); });
    const draw = () => {
      app().innerHTML = `<div class="skrun">${head(s, sub())}<div class="qprog"><i style="width:${st.done.size / N * 100}%"></i></div>${alt ? ET.runde.hinweis(`Du machst bei Schritt ${st.done.size + 1} weiter.`) : ''}
        <section class="panel"><h2 class="tileh">Bisher</h2><ol class="skdone">${st.done.size ? [...st.done.keys()].map(stepLi).join('') : '<li class="empty">Noch kein Schritt.</li>'}</ol></section>
        <h2 class="eyebrow" id="skq">Nächster Schritt?</h2>
        <div class="skopts" role="group" aria-labelledby="skq">${optHTML()}</div>
        <div class="row">${exam ? '' : '<button type="button" class="btn sm" id="skall" aria-pressed="false">Alle Schritte zeigen</button>'}<a class="btn ghost sm" href="#/skills/${s.id}">Unterbrechen</a></div></div>
        <div class="fbtoast sktoast" id="skfb" role="status" aria-live="polite" hidden></div><div class="sr-only" id="sklive" role="status" aria-live="polite"></div>`;
      bindOpts(); if ($('#rneu')) $('#rneu').onclick = () => { ET.runde.del(rKey(s, exam)); run(s, exam); };
      if ($('#skall')) $('#skall').onclick = () => { showAll = !showAll; $('#skall').textContent = showAll ? 'Nur Auswahl zeigen' : 'Alle Schritte zeigen'; $('#skall').setAttribute('aria-pressed', showAll); $('.skopts').innerHTML = optHTML(); bindOpts(); };
      $('#skfb').onclick = () => { $('#skfb').hidden = true; };
    };
    // nach jedem Tipp: nur Fortschritt, Liste, Optionen und Rückmeldung ändern – Optionen bleiben an ihrer Stelle
    const update = (k, newly) => {
      ET.runde.set(rKey(s, exam), { sig: sig(s), done: [...st.done], miss: st.miss, used: [...st.used], pool, t: 'Skill: ' + s.name, d: `${exam ? 'Prüfungsmodus' : 'Lernmodus'}, Schritt ${st.done.size + 1} von ${N}`, ic: s.icon || '🖐️' });
      const opts = $('.skopts'), y0 = opts.getBoundingClientRect().top;
      const btns = $$('.skopt'), at = btns.findIndex(b => b.dataset.k === k);
      lastI = Math.max(0, at);
      if (showAll) $$('.skopt').filter(b => st.used.has(b.dataset.k)).forEach(b => b.remove()); else { opts.innerHTML = optHTML(); bindOpts(); }
      const ol = $('.skdone'), em = ol.querySelector('.empty'); if (em) em.remove();
      newly.forEach(i => ol.insertAdjacentHTML('beforeend', stepLi(i)));
      $('.skrun .pagehead p').textContent = sub();
      $('.skrun .qprog i').style.width = (st.done.size / N * 100) + '%';
      const t = $('#skfb');
      if (st.msg) { t.innerHTML = st.msg + '<button type="button" class="fbx" aria-label="Schließen">×</button>'; t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); }
      else t.hidden = true;
      const live = $('#sklive'); if (live && !st.msg && newly.length) live.textContent = 'Richtig: ' + s.steps[newly[0]].t;
      const dy = opts.getBoundingClientRect().top - y0; if (dy) window.scrollBy(0, dy);
      const left = $$('.skopt'); if (left.length) left[Math.min(lastI, left.length - 1)].focus({ preventScroll: true });
    };
    const place = (i, how) => { st.done.set(i, how); st.used.add('s' + i); };
    function tap(k) {
      st.msg = '';
      if (k[0] === 't') {                                     // Falle
        const x = s.traps[+k.slice(1)]; st.used.add(k);
        if (exam) { st.abort = { t: x.t, why: x.why, front: `${s.name}: Warum ist „${x.t}“ falsch?` }; return finish(); }
        st.msg = fb('no', 'Falle – das wäre ein Abbruch', x.why); return update(k, []);
      }
      const j = +k.slice(1), ok = allowed(); let newly = [j];
      if (ok.includes(j)) { place(j, 'ok'); }
      else {
        const crit = ok.find(i => s.steps[i].crit), e = crit != null ? crit : ok[0], x = s.steps[e];
        if (exam && crit != null) { st.abort = { t: x.t, why: x.why, skipped: true, front: `${s.name}: Was muss vor „${s.steps[j].t}“ passieren?` }; return finish(); }
        place(e, 'miss'); st.miss.push(e); newly = [e];
        st.msg = fb(crit != null ? 'no' : 'part', crit != null ? `⚠ Kritischer Schritt übersprungen: ${x.t}` : `Zuerst: ${x.t}`, x.why);
      }
      if (st.done.size === N) return finish();
      update(k, newly);
    }
    function finish() {
      ET.runde.del(rKey(s, exam)); ET.zaehle('skill');
      const pct = st.abort ? 0 : Math.round((N - st.miss.length) / N * 100), passed = !st.abort && st.miss.length <= 1;
      let saved = '';
      if (exam) {
        const r = rec(s.id) || { best: 0, ok: false, n: 0 }, erst = !P.skills[s.id], nb = !erst && pct > r.best;
        P.skills[s.id] = { best: Math.max(r.best, pct), ok: r.ok || passed, n: r.n + 1, l: pct, at: Date.now() };   // l / at: letzter Versuch (praktische Prüfung, js/praxis.js)
        const src = 'Skill-Trainer: ' + s.name, top = 'Skill: ' + s.name;
        st.miss.forEach(e => {
          const prev = e > 0 ? s.steps[e - 1].t : null, q = prev ? `${s.name}: Was kommt nach „${prev}“?` : `${s.name}: Was ist der erste Schritt?`;
          const others = shuffle(s.steps.map((_, i) => i).filter(i => i !== e && i !== e - 1 && (s.steps[e].b == null || s.steps[i].b !== s.steps[e].b))).slice(0, 3);
          gapAdd(`sk:${s.id}:${hashId(q)}`, { src, top, front: q, back: `<p><b>${esc(s.steps[e].t)}</b></p><p>${esc(s.steps[e].why)}</p>`,
            mc: { q, o: [s.steps[e].t, ...others.map(i => s.steps[i].t)], k: [0], e: s.steps[e].why } });
        });
        if (st.abort) gapAdd(`sk:${s.id}:a:${hashId(st.abort.front)}`, { src, top, front: st.abort.front, back: `<p><b>${esc(st.abort.skipped ? st.abort.t : 'Falsch – Abbruch')}</b></p><p>${esc(st.abort.why)}</p>` });
        save();
        saved = st.abort ? '' : nb ? ' <span class="tag good">Neuer Bestwert</span>' : erst ? ' <span class="tag">Erster Versuch</span>' : '';   // Kritik 21, F14: kein Lob nach einem Abbruch
      } else if (!st.abort) { P.skillsL[s.id] = Date.now(); save(); }   // Zeitpunkt seit 1.199.0 (vorher 1): der Lernplan hakt auch den Lernmodus ab
      const verdict = st.abort ? 'Abbruch – nicht bestanden' : passed ? 'Bestanden' : 'Nicht bestanden (mehr als 1 Fehler)';
      app().innerHTML = head(s, exam ? 'Prüfungsmodus – Auswertung' : 'Lernmodus – zählt nicht für den Bestwert') + `
        <section class="panel"><h2 class="sh">Ergebnis</h2><div class="score">${pct}<small> %</small></div>
          <div class="meter"><i class="${passed ? 'good' : pct >= 65 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
          <div class="verdict">${verdict}${saved}</div>
          <p class="note">${st.abort ? (st.abort.skipped ? 'Abbruch: Pflichtschritt übersprungen' : 'Abbruch durch eine Falle') + (st.miss.length ? ` · davor ${st.miss.length} Fehler` : '') : st.miss.length + ' Fehler'}${exam && (st.miss.length || st.abort) ? ' · in der Wissenslücke gespeichert' : ''}</p>
          <div class="row"><a class="btn primary" href="#/skills/${s.id}/pruefung" id="skagain">Nochmal (Prüfung)</a><a class="btn" href="#/skills/${s.id}">Ablauf ansehen</a></div></section>
        ${st.abort ? `<section class="panel"><h2 class="sh">✗ Abbruch</h2><p><b>${esc(st.abort.skipped ? '⚠ übersprungen: ' + st.abort.t : st.abort.t)}</b></p><p>${esc(st.abort.why)}</p></section>` : ''}
        <section class="panel"><h2 class="sh">Richtiger Ablauf</h2><ol class="skflow">${s.steps.map((x, i) => `<li class="${st.miss.includes(i) ? 'skmiss' : ''}">${x.crit ? '<span class="skcrit">⚠</span> ' : ''}${esc(x.t)}${st.miss.includes(i) ? `<span class="why">${esc(x.why)}</span>` : ''}</li>`).join('')}</ol></section>`;
      $('#skagain').onclick = (ev) => { if (location.hash === '#/skills/' + s.id + '/pruefung') { ev.preventDefault(); run(s, true); } };
      if (ET.gameCheck) ET.gameCheck();
      window.scrollTo(0, 0);
    }
    draw();
  }

  ET.SKILLS = SK;
  ET.skValidate = validate;
  ET.skillFor = (invId) => SK.find(s => s.inv === invId);
  ET.skillsUsed = (done) => SK.filter(s => (s.act || []).some(a => done && done[a]));   // Fall-Auswertung: im Fall benutzte Maßnahmen
  ET.skRecTxt = recTxt;
})(window.ET);
