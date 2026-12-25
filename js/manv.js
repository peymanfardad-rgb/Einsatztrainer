/* EinsatzTrainer – MANV als ganzer Einsatz (Fahrplan Schritt 9, Teil 2, 1.188.0). Daten: data/manv.js. Routen: #/sichtung/einsatz/<id> (Start), #/sichtung/einsatz/<id>/lauf
 * Schritte: mc, sicht (Patientenkarten aus js/sichtung.js), zahl (Strichliste aus der eigenen Sichtung), ordnen, sprich (laut sprechen, Kernpunkte).
 * Zwischenstand nach jedem Schritt in P.sichtung.e[<id>] = { i, res: [0..1], f: { patient: farbe } } – Weitermachen nach einer Unterbrechung.
 * Ergebnis: Durchschnitt der Schritte in P.sichtung.r[<id>] (wie die Lagen); Trainingsziel = mindestens 80 % und kein Roter übersehen. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, rt, app, P, save, route, shuffle, gapAdd, hashId } = ET;
  const M = window.ET_MANV, FARBE = { rot: 'Rot', gelb: 'Gelb', gruen: 'Grün' }, RANG = { gruen: 0, gelb: 1, rot: 2 }, ZIEL = 80;
  const S = () => { const s = P.sichtung = P.sichtung || {}; s.r = s.r || {}; s.f = s.f || {}; s.l = s.l || {}; s.e = s.e || {}; return s; };
  const abs = (t) => String(t).split('\n').map(x => `<p>${esc(x)}</p>`).join('');
  const NAME = { mc: 'Entscheidung', sicht: 'Sichtung', zahl: 'Strichliste', ordnen: 'Raumordnung', sprich: 'Übergabe' };
  const zahlen = (E, f, plus) => { const o = { rot: 0, gelb: 0, gruen: 0 }; E.pat.forEach(p => { o[f[p.id] || p.f]++; }); Object.entries(plus || {}).forEach(([k, n]) => { o[k] += n; }); return o; };

  function validate() {
    const bad = []; M.forEach(E => { if (!E.t || !E.szene || !(E.src || []).length || !(E.merke || []).length) bad.push(E.id + ': Kopf unvollständig'); bad.push(...ET.siPruefPat(E.pat, E.id));
      if (E.schritte.filter(s => s.t === 'sicht').length !== 1) bad.push(E.id + ': genau eine Sichtung');
      E.schritte.forEach((s, i) => { const n = `${E.id} Schritt ${i + 1}`; if (!s.q || !NAME[s.t]) bad.push(n + ': Frage oder Art');
        if (s.t === 'mc' && (!s.e || !s.src || (s.o || []).length !== 4 || new Set(s.o).size !== 4 || !(s.k || []).length || s.k.some(k => !(k >= 0 && k < 4)))) bad.push(n + ': Auswahl');
        if (s.t === 'ordnen' && (!s.e || !s.src || s.teile.some(([, o]) => !s.orte[o]))) bad.push(n + ': Zuordnung'); if (s.t === 'sprich' && (!s.muster || !s.src || s.punkte.length < 4)) bad.push(n + ': Übergabe'); }); });
    return bad;
  }

  // ---------- Start ----------
  route(/^\/sichtung\/einsatz\/(\w+)$/, (id) => {
    const E = M.find(x => x.id === id); if (!E) { location.replace('#/sichtung'); return; } const st = S().e[id], r = S().r[id];
    document.body.classList.remove('playing');
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung">← Sichtung</a><h1>${esc(E.t)}</h1><p>${E.schritte.length} Schritte, ${esc(E.dauer)}${r ? ` · Bestwert ${r.best} %` : ''}</p></div>
      <div class="stack"><section class="panel sisz">${abs(E.szene)}<div class="row"><a class="btn primary big" href="#/sichtung/einsatz/${id}/lauf" id="mvgo">${st ? `Weitermachen bei Schritt ${st.i + 1}` : 'Einsatz beginnen'}</a>${st ? '<button type="button" class="btn" id="mvneu">Von vorn beginnen</button>' : ''}</div></section>
      <section class="panel"><p>Du triffst Entscheidungen, sichtest acht Verletzte und meldest dann <b>deine eigenen Zahlen</b>. Nach jedem Schritt siehst du, was richtig ist und warum. Unterbrechen geht jederzeit.</p></section></div>`;
    if ($('#mvneu')) $('#mvneu').onclick = () => { delete S().e[id]; save(false); location.hash = `#/sichtung/einsatz/${id}/lauf`; };
  });

  // ---------- Ablauf ----------
  route(/^\/sichtung\/einsatz\/(\w+)\/lauf$/, (id) => { const E = M.find(x => x.id === id); if (!E) { location.replace('#/sichtung'); return; } lauf(E); });
  function lauf(E) {
    const st = S().e[E.id] = S().e[E.id] || { i: 0, res: [], f: {} }, n = E.schritte.length;
    document.body.classList.add('playing');
    const head = () => `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung/einsatz/${E.id}">← Unterbrechen</a><h1>${esc(E.t)}</h1></div>
      <div class="qsticky"><p class="qclk">Schritt ${st.i + 1} von ${n} · ${NAME[E.schritte[st.i].t]}</p><div class="qprog" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${st.i}"><i style="width:${st.i / n * 100}%"></i></div></div>`;
    const seite = (s, html, btn, an) => { app().innerHTML = head() + `<section class="panel quiz ktask">${s.text ? `<div class="sisz">${abs(s.text)}</div>` : ''}<h2 class="qq">${esc(s.q)}</h2>${html}<div id="sifb" role="status"></div></section><div class="kbar"><div class="row"><button type="button" class="btn primary" id="siw"${an ? '' : ' disabled'}>${btn}</button></div></div>`; };
    const last = () => st.i + 1 === n, weiterTxt = () => last() ? 'Auswertung' : 'Weiter';
    const fertig = (p) => { st.res[st.i] = p; };
    const weiter = () => { st.i++; if (st.i >= n) return ende(); save(false); zeig(); scrollTo(0, 0); ET.headFocus($('.ktask h2')); };
    const melde = (ok, titel, html) => { $('#sifb').innerHTML = `<div class="sifbx ${ok ? 'ok' : 'no'}"><h3>${titel}</h3>${html}</div>`; const w = $('#siw'); w.disabled = false; w.textContent = weiterTxt(); w.onclick = weiter; ET.headFocus($('#sifb h3')); $('#sifb').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    const quelle = (s) => s.src ? `<p class="note">Quelle: ${esc(s.src)}</p>` : '';

    const ART = {
      mc(s) {
        const ord = shuffle([0, 1, 2, 3]), sel = new Set(), eins = s.k.length === 1;
        seite(s, `<p class="note">${eins ? 'Eine Antwort ist richtig.' : 'Mehrere Antworten sind richtig.'}</p><div class="mc">${ord.map(j => `<button type="button" class="mco" data-j="${j}" aria-pressed="false"><span class="box"></span><span>${esc(s.o[j])}</span></button>`).join('')}</div>`, 'Prüfen');
        $$('.mco').forEach(b => { b.onclick = () => { const j = +b.dataset.j; if (eins && !sel.has(j)) sel.clear(); sel.has(j) ? sel.delete(j) : sel.add(j); $$('.mco').forEach(x => { const on = sel.has(+x.dataset.j); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); $('#siw').disabled = !sel.size; }; });
        $('#siw').onclick = () => { const ok = sel.size === s.k.length && s.k.every(k => sel.has(k)), tr = s.k.filter(k => sel.has(k)).length, fa = [...sel].filter(k => !s.k.includes(k)).length;
          $$('.mco').forEach(b => { const j = +b.dataset.j, r = s.k.includes(j), x = sel.has(j); b.disabled = true; b.classList.add(r && x ? 'right' : r ? 'missed' : x ? 'wrong' : 'neutral'); });
          fertig(ok ? 1 : eins ? 0 : Math.max(0, (tr - fa) / s.k.length));
          if (!ok) gapAdd(`si:${E.id}:${hashId(s.q)}`, { src: 'MANV: ' + E.t, top: 'MANV', front: s.q, back: `<ul>${s.k.map(k => `<li>${esc(s.o[k])}</li>`).join('')}</ul><p>${esc(s.e)}</p>`, mc: { q: s.q, o: s.o, k: s.k, e: s.e } });
          melde(ok, ok ? 'Richtig' : 'Nicht ganz', `<p>${esc(s.e)}</p>${quelle(s)}`); };
      },
      sicht(s) {
        seite(s, `<p class="note">Zu jeder Person siehst du gleich, welche PRIOR-Frage entscheidet.</p>`, 'Sichtung beginnen', 1);
        $('#siw').onclick = () => { ET.siRun({ id: E.id, t: E.t }, false, { pat: E.pat, zurueck: '#/sichtung/einsatz/' + E.id, kopf: `Schritt ${st.i + 1} von ${n} · `, last: 'Weiter', ende: (pat, ant) => {
          pat.forEach((p, k) => { st.f[p.id] = ant[k].f; }); ET.siMerke(pat, ant, 'MANV: ' + E.t); fertig(pat.filter((p, k) => ant[k].f === p.f).length / pat.length); weiter(); } }); scrollTo(0, 0); ET.headFocus($('.ktask h2')); };
      },
      zahl(s) {
        const soll = zahlen(E, st.f, s.plus), wiese = zahlen(E, st.f), wahr = zahlen(E, {}, s.plus), v = { rot: 0, gelb: 0, gruen: 0 };
        seite(s, `<p class="note">Strichliste der Wiese: ${Object.keys(FARBE).map(f => `${FARBE[f]} ${wiese[f] ? '<span class="mvstr" aria-hidden="true">' + '|'.repeat(wiese[f]) + '</span><span class="sr-only">' + wiese[f] + '</span>' : '–'}`).join(' · ')}</p>
          <div class="mvz">${Object.keys(FARBE).map(f => `<label class="mvzl"><i class="sifa" data-f="${f}" aria-hidden="true"></i><span>${FARBE[f]}</span><input type="number" inputmode="numeric" min="0" max="99" data-f="${f}" id="mvz-${f}"></label>`).join('')}</div>`, 'Melden');
        const f = $$('.mvz input'); f.forEach(x => { x.oninput = () => { $('#siw').disabled = f.some(y => y.value === ''); }; });
        $('#siw').onclick = () => { f.forEach(x => { v[x.dataset.f] = +x.value; x.disabled = true; }); const ok = Object.keys(v).every(k => v[k] === soll[k]), ab = Object.keys(v).some(k => soll[k] !== wahr[k]); fertig(ok ? 1 : 0);
          const satz = (o) => `${o.rot} rot, ${o.gelb} gelb, ${o.gruen} grün`; melde(ok, ok ? 'Richtig gezählt' : 'Verzählt', `<p>Deine Sichtung ergibt: <b>${satz(soll)}</b>, zusammen ${soll.rot + soll.gelb + soll.gruen}.</p>${ab ? `<p>Ohne die Fehler beim Sichten wären es ${satz(wahr)}. So wirkt sich eine falsche Farbe auf die Alarmierung aus.</p>` : ''}<p>${esc(s.e)}</p>`); };
      },
      ordnen(s) {
        const a = {}; seite(s, `<div class="mvo">${s.teile.map(([t], i) => `<label class="mvol"><span>${esc(t)}</span><select data-i="${i}"><option value="">Ort wählen …</option>${s.orte.map((o, j) => `<option value="${j}">${esc(o)}</option>`).join('')}</select></label>`).join('')}</div>`, 'Prüfen');
        const l = $$('.mvo select'); l.forEach(x => { x.onchange = () => { a[x.dataset.i] = x.value; $('#siw').disabled = l.some(y => y.value === ''); }; });
        $('#siw').onclick = () => { const r = s.teile.filter(([, o], i) => +a[i] === o).length, ok = r === s.teile.length; fertig(r / s.teile.length); l.forEach(x => { x.disabled = true; x.closest('.mvol').classList.add(+x.value === s.teile[+x.dataset.i][1] ? 'ok' : 'no'); });
          melde(ok, ok ? 'Richtig' : `${r} von ${s.teile.length} richtig`, `${ok ? '' : `<ul>${s.teile.map(([t, o]) => `<li>${esc(t)}: <b>${esc(s.orte[o])}</b></li>`).join('')}</ul>`}<p>${esc(s.e)}</p>${quelle(s)}`); };
      },
      sprich(s) {
        const z = zahlen(E, st.f, { gruen: ((E.schritte.find(x => x.t === 'zahl') || {}).plus || {}).gruen || 0 }); if ((st.f.be3 || 'gelb') !== 'rot' && E.id === 'bus') { z[st.f.be3 || 'gelb']--; z.rot++; }   // Nachsichtung: Oberschenkelbruch jetzt rot
        const mu = s.muster.replace(/\{(\w+)\}/g, (_, k) => z[k]);
        seite(s, '<p class="kpap">Sprich so, wie du es vor Ort sagen würdest. Danach vergleichst du.</p>', 'Vergleichen', 1);
        $('#siw').onclick = () => { const sel = new Set();
          $('#sifb').innerHTML = `<h3 class="kh">Was hast du gesagt?</h3><p class="note khint">Tippe jeden Punkt an, den du hattest.</p><div class="fqpts">${s.punkte.map((p, i) => `<label class="fqp"><input type="checkbox" data-n="${i}"><span>${esc(p)}</span></label>`).join('')}</div><details class="kmust" open><summary>So könnte es klingen</summary><p>${esc(mu)}</p></details>${quelle(s)}`;
          $$('.fqp input').forEach(c => { c.onchange = () => { c.checked ? sel.add(c.dataset.n) : sel.delete(c.dataset.n); }; }); const w = $('#siw'); w.textContent = weiterTxt(); ET.headFocus($('#sifb h3')); $('#sifb').scrollIntoView({ block: 'start' });
          w.onclick = async () => { if (!sel.size && !(await ET.ask('Du hast keinen Punkt angetippt. War wirklich nichts davon in deiner Übergabe?', 'Ja, 0 Punkte', 'Nochmal ansehen', 'weg'))) return; fertig(sel.size / s.punkte.length);
            if (sel.size / s.punkte.length < 0.6) gapAdd(`sw:${E.id}:${hashId(s.q)}`, { src: 'MANV: ' + E.t, top: 'MANV', front: 'Welche fünf Punkte gehören in deine Übergabe der Lage an LNA und OrgL?', back: `<ul>${s.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` }); weiter(); }; };
      }
    };
    function zeig() { const s = E.schritte[st.i]; ART[s.t](s); }

    function ende() {
      const s = S(), pct = Math.round(st.res.reduce((a, r) => a + (r || 0), 0) / n * 100), weg = E.pat.filter(p => p.f === 'rot' && RANG[st.f[p.id]] < RANG.rot), ziel = pct >= ZIEL && !weg.length, r = s.r[E.id] || { best: 0, ok: false, n: 0 }, res = st.res.slice(), fb = st.f;
      s.r[E.id] = { best: Math.max(r.best, pct), ok: r.ok || ziel, n: r.n + 1, l: pct, at: Date.now() }; delete s.e[E.id]; save(); document.body.classList.remove('playing');
      const okS = res.map((x, i) => [x, i]).filter(([x]) => x === 1).length, z = (x) => x >= 1 ? ['ok', '✓'] : x >= 0.5 ? ['part', '◐'] : ['no', '✗'];
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung">← Sichtung</a><h1>Ergebnis</h1><p>${esc(E.t)}</p></div>
        <div class="stack"><section class="panel center"><div class="score">${pct}<small> %</small></div><div class="meter"><i class="${ziel ? 'good' : pct >= 50 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
          <p class="verdict">${ziel ? 'Trainingsziel erreicht. Du hast die Lage bis zur Übergabe geführt.' : weg.length ? `Übergeben, aber ${weg.length === 1 ? 'ein roter Patient wurde' : `${weg.length} rote Patienten wurden`} zu niedrig eingestuft.` : `Übergeben. Trainingsziel: ${ZIEL} %.`}</p><p class="note">${okS} von ${n} Schritten ganz richtig</p>
          <div class="row center"><a class="btn primary" href="#/sichtung/einsatz/${E.id}">Nochmal</a><a class="btn" href="#/sichtung">Zur Übersicht</a></div></section>
        ${weg.length ? `<section class="panel"><h2 class="sh">Zu niedrig eingestuft</h2><ul class="teach">${weg.map(p => `<li><b>${esc(p.wer)}</b> war rot, du hattest ${FARBE[fb[p.id]]}. ${esc(p.w)}</li>`).join('')}</ul></section>` : ''}
        <section class="panel"><h2 class="sh">Merke</h2><ul class="teach">${E.merke.map(m => `<li>${rt(m)}</li>`).join('')}</ul></section>
        <section class="panel"><h2 class="sh">Deine Schritte</h2><ul class="checks">${E.schritte.map((x, i) => { const c = z(res[i] || 0); return `<li class="${c[0]}"><span class="ic" aria-hidden="true">${c[1]}</span><span>${esc(x.q)}<span class="why">${NAME[x.t]}</span></span><span class="pts">${Math.round((res[i] || 0) * 100)} %</span></li>`; }).join('')}</ul>
          <p class="note">Fehler liegen in der <a href="#/luecken">Wissenslücke</a>. <a href="#/lernen/thema/tf10-org">Lernseite: MANV und Einsatzorganisation</a></p><p class="note">Quellen: ${esc(E.src.join(' · '))}</p></section></div>`;
      scrollTo(0, 0); ET.headFocus($('#app h1')); if (ET.gameCheck) ET.gameCheck();
    }
    zeig();
  }
  Object.assign(ET, { MANV: M, mvValidate: validate });
})(window.ET);
