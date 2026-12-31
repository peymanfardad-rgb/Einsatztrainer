/* EinsatzTrainer – MANV als ganzer Einsatz (Fahrplan Schritt 9, Teil 2, 1.188.0). Daten: data/manv.js. Routen: #/sichtung/einsatz/<id> (Start), #/sichtung/einsatz/<id>/lauf
 * Schritte: mc, sicht (Patientenkarten aus js/sichtung.js), zahl (Strichliste aus der eigenen Sichtung), ordnen, sprich (laut sprechen, Kernpunkte).
 * Zwischenstand mit jeder Antwort (auch nach jedem Patienten) in P.sichtung.e[<id>] – Weitermachen an derselben Stelle.
 * Ergebnis: Durchschnitt der Schritte in P.sichtung.r[<id>] (wie die Lagen), letzter Durchgang in P.sichtung.z[<id>] (#/sichtung/einsatz/<id>/ergebnis).
 * Trainingsziel: mindestens 80 %, höchstens eine falsche Farbe, kein Roter übersehen und keine lebensrettende Maßnahme ausgelassen. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, rt, app, P, save, route, shuffle, gapAdd, hashId } = ET;
  const M = window.ET_MANV, FARBE = { rot: 'Rot', gelb: 'Gelb', gruen: 'Grün' }, ZIEL = 80;
  const S = () => { const s = P.sichtung = P.sichtung || {}; s.r = s.r || {}; s.f = s.f || {}; s.l = s.l || {}; s.e = s.e || {}; s.u = s.u || {}; s.z = s.z || {}; return s; };
  const abs = (t) => String(t).split('\n').map(x => `<p>${esc(x)}</p>`).join('');
  const NAME = { mc: 'Entscheidung', sicht: 'Sichtung', zahl: 'Strichliste', ordnen: 'Raumordnung', sprich: 'Übergabe' };
  const zahlen = (E, f, plus) => { const o = { rot: 0, gelb: 0, gruen: 0 }; E.pat.forEach(p => { o[f[p.id] || p.f]++; }); Object.entries(plus || {}).forEach(([k, n]) => { o[k] += n; }); return o; };

  function validate() {
    const bad = []; M.forEach(E => { if (!E.t || !E.szene || !E.karte || !(E.src || []).length || !(E.merke || []).length) bad.push(E.id + ': Kopf unvollständig'); bad.push(...ET.siPruefPat(E.pat, E.id));
      if (E.schritte.filter(s => s.t === 'sicht').length !== 1) bad.push(E.id + ': genau eine Sichtung');
      E.schritte.forEach((s, i) => { const n = `${E.id} Schritt ${i + 1}`; if (!s.q || !s.kt || !NAME[s.t]) bad.push(n + ': Frage, Kurztitel oder Art');
        if (s.t === 'mc' && (!s.e || !s.src || (s.o || []).length !== 4 || new Set(s.o).size !== 4 || !(s.k || []).length || s.k.some(k => !(k >= 0 && k < 4)))) bad.push(n + ': Auswahl');
        if (s.t === 'ordnen' && (!s.e || !s.src || s.teile.some(([, o]) => !s.orte[o]) || s.orte.length !== s.teile.length + 2)) bad.push(n + ': Zuordnung'); if (s.t === 'sprich' && (!s.muster || !s.src || s.punkte.length < 4)) bad.push(n + ': Übergabe'); }); });
    return bad;
  }

  // Wissenslücke: die Karte muss ohne den Einsatz verständlich sein – Lage + Szene + Frage (Kritik 17, F5)
  const karte = (E, s) => [E.karte, s.text || s.karte, s.q].filter(Boolean).join(' ');
  const satz = (o) => `${o.rot} rot, ${o.gelb} gelb, ${o.gruen} grün`;
  const antw = (st, E) => E.pat.map(p => ({ f: st.f[p.id], m: (st.m || {})[p.id] || (p.m || [])[0] }));

  // ---------- Start ----------
  route(/^\/sichtung\/einsatz\/(\w+)$/, (id) => {
    const E = M.find(x => x.id === id); if (!E) { location.replace('#/sichtung'); return; } const st = S().e[id], r = S().r[id], n = E.schritte.length;
    document.body.classList.remove('playing'); const wo = st && (st.i >= n ? 'Ergebnis ansehen' : `Weitermachen bei Schritt ${st.i + 1}${st.p && st.p.length ? `, Patient ${Math.min(st.p.length + 1, E.pat.length)}` : ''}`);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung">← Sichtung</a><h1>${esc(E.t)}</h1><p>${n} Schritte, ${esc(E.dauer)}${r ? ` · Bestwert ${r.best} %` : ''}</p></div>
      <div class="stack schmal"><section class="panel sisz">${abs(E.szene)}<div class="row"><a class="btn primary big" href="#/sichtung/einsatz/${id}/lauf" id="mvgo">${wo || 'Einsatz beginnen'}</a>${st ? '<button type="button" class="btn" id="mvneu">Von vorn beginnen</button>' : ''}</div>${S().z[id] ? `<p class="note"><a class="pmore" href="#/sichtung/einsatz/${id}/ergebnis">Letztes Ergebnis ansehen →</a></p>` : ''}</section>
      <section class="panel"><ul class="teach"><li>Du triffst Entscheidungen, sichtest acht Verletzte und meldest dann <b>deine eigenen Zahlen</b>. Nach jedem Schritt siehst du, was richtig ist und warum.</li><li>Am Ende sprichst du die Übergabe laut und vergleichst sie selbst mit einem Beispiel.</li><li><b>Trainingsziel der App:</b> ${ZIEL} %, mindestens ${E.pat.length - 1} von ${E.pat.length} Farben richtig, kein roter Patient zu niedrig eingestuft und keine lebensrettende Maßnahme ausgelassen.</li><li>Übe vorher am besten eine <a href="#/sichtung">Lage</a>. Unterbrechen geht jederzeit, auch mitten in der Sichtung.</li><li>Abkürzungen: LNA = Leitender Notarzt, OrgL = Organisatorischer Leiter Rettungsdienst, NEF = Notarzteinsatzfahrzeug.</li></ul></section>
      <details class="panel"><summary><b>So geht PRIOR</b></summary>${ET.siPrior()}</details></div>`;
    if ($('#mvneu')) $('#mvneu').onclick = async () => { if (!(await ET.ask(`Du hast ${st.i} von ${n} Schritten geschafft. Von vorn beginnen und das verwerfen?`, 'Von vorn beginnen', 'Behalten', 'weg'))) return; delete S().e[id]; save(false); location.hash = `#/sichtung/einsatz/${id}/lauf`; };
  });

  // ---------- Ablauf ----------
  route(/^\/sichtung\/einsatz\/(\w+)\/lauf$/, (id) => { const E = M.find(x => x.id === id); if (!E) { location.replace('#/sichtung'); return; } lauf(E); });
  let frisch = false;
  // st = { i: nächster Schritt, res, a: Antworten je Schritt, f / m: Farbe und Maßnahme je Patient, p: angefangene Sichtung, k: Zahl der Karten }; gespeichert mit jeder Antwort, nicht erst beim Weitergehen
  function lauf(E) {
    const st = S().e[E.id] || { i: 0, res: [], f: {} }, n = E.schritte.length; st.a = st.a || {}; st.m = st.m || {}; st.k = st.k || 0; let i = st.i, offenAb = 0; const rueck = i;
    document.body.classList.add('playing');
    const halt = () => { st.at = Date.now(); S().e[E.id] = st; save(false); };
    const head = () => `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung/einsatz/${E.id}">← Unterbrechen</a><h1>${esc(E.t)}</h1></div>
      <div class="qsticky schmal"><p class="qclk">Schritt ${i + 1} von ${n} · ${NAME[E.schritte[i].t]}</p><div class="qprog" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${i / n * 100}%"></i></div></div>`;
    const seite = (s, html, btn, an) => { const sz = s.text || s.karte, v = i && i === rueck && E.schritte[i - 1].t !== 'sicht' ? E.schritte[i - 1] : null; offenAb = Date.now() + ET.siSperre;   // Doppeltipp auf „Weiter“ löst den Knopf der neuen Seite nicht aus
      app().innerHTML = head() + `<section class="panel quiz ktask schmal">${v ? `<details class="kmust sirk"><summary>Letzte Erklärung ansehen</summary><p><b>${esc(v.q)}</b></p>${loesung(E, v, i - 1, st)}</details>` : ''}${sz ? `<div class="sisz" id="mvsz">${abs(sz)}</div>` : ''}<h2 class="qq" id="mvq"${sz ? ' aria-describedby="mvsz"' : ''}>${esc(s.q)}</h2>${html}<div id="sifb"></div><details class="kmust mvlage"><summary>Lage nochmal lesen</summary>${abs(E.szene)}</details></section><div class="kbar schmal"><div class="row"><button type="button" class="btn primary" id="siw"${an ? '' : ' disabled'}>${btn}</button></div></div>`; };
    const weiterTxt = () => i + 1 === n ? 'Auswertung' : 'Weiter';
    const fertig = (p, a) => { st.res[i] = p; if (a !== undefined) st.a[i] = a; st.i = i + 1; halt(); };
    const weiter = () => { i = st.i; if (i >= n) return ende(); zeig(); scrollTo(0, 0); ET.headFocus($('.ktask h2')); };
    const melde = (cls, titel, html) => { $('#sifb').innerHTML = `<div class="sifbx ${cls}"><h3>${titel}</h3>${html}</div>`; const w = $('#siw'), zu = Date.now() + ET.siSperre; w.disabled = false; w.textContent = weiterTxt(); w.onclick = () => { if (Date.now() >= zu) weiter(); }; ET.headFocus($('#sifb h3')); $('#sifb').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    const quelle = (s) => s.src ? `<p class="note">Quelle: ${esc(s.src)}</p>` : '';

    const ART = {
      mc(s) {
        const ord = shuffle([0, 1, 2, 3]), sel = new Set(), eins = s.k.length === 1;
        seite(s, `<p class="note">${eins ? 'Eine Antwort ist richtig.' : 'Mehrere Antworten sind richtig.'}</p><div class="mc mvmc${eins ? ' eins' : ''}" role="group" aria-labelledby="mvq">${ord.map(j => `<button type="button" class="mco" data-j="${j}" aria-pressed="false"><span class="box"></span><span>${esc(s.o[j])}</span></button>`).join('')}</div>`, 'Prüfen');
        $$('.mco').forEach(b => { b.onclick = () => { const j = +b.dataset.j; if (eins && !sel.has(j)) sel.clear(); sel.has(j) ? sel.delete(j) : sel.add(j); $$('.mco').forEach(x => { const on = sel.has(+x.dataset.j); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); $('#siw').disabled = !sel.size; }; });
        $('#siw').onclick = () => { const ok = sel.size === s.k.length && s.k.every(k => sel.has(k)), tr = s.k.filter(k => sel.has(k)).length, fa = [...sel].filter(k => !s.k.includes(k)).length, p = ok ? 1 : eins ? 0 : Math.max(0, (tr - fa) / s.k.length);
          $$('.mco').forEach(b => { const j = +b.dataset.j, r = s.k.includes(j), x = sel.has(j); b.disabled = true; b.classList.add(r && x ? 'right' : r ? 'missed' : x ? 'wrong' : 'neutral'); });
          if (!ok) { const q = karte(E, s); st.k++; gapAdd(`si:${E.id}:${hashId(s.q)}`, { src: 'MANV: ' + E.t, top: 'MANV', front: q, back: `<ul>${s.k.map(k => `<li>${esc(s.o[k])}</li>`).join('')}</ul><p>${esc(s.e)}</p>`, mc: { q, o: s.o, k: s.k, e: s.e } }); }
          fertig(p, [...sel]); melde(ok ? 'ok' : p > 0 ? 'part' : 'no', ok ? 'Richtig' : p > 0 ? 'Teilweise richtig' : 'Falsch', `${ok || eins ? '' : `<p>${tr} von ${s.k.length} richtigen Antworten gewählt${fa ? `, dazu ${fa === 1 ? 'eine falsche, die einen Punkt abzieht' : fa + ' falsche, die je einen Punkt abziehen'}` : ''}.</p>`}<p>${esc(s.e)}</p>${quelle(s)}`); };
      },
      sicht(s) {
        const los = () => ET.siRun({ id: E.id, t: E.t }, false, { pat: E.pat, ant: (st.p || []).map(([f, m]) => ({ f, m })), zurueck: '#/sichtung/einsatz/' + E.id, kopf: `Schritt ${i + 1} von ${n} · `, balken: [i, n], last: 'Weiter',
          halt: (ant) => { st.p = ant.map(a => [a.f, a.m || '']); halt(); },
          ende: (pat, ant) => { pat.forEach((p, k) => { st.f[p.id] = ant[k].f; st.m[p.id] = ant[k].m || ''; }); st.k += ET.siMerke(pat, ant, 'MANV: ' + E.t); delete st.p; { const W = ET.siWert(pat, ant); fertig((W.ok - W.lebWeg) / pat.length); } weiter(); } });
        if (st.p && st.p.length) return los();
        seite(s, `<p class="note">Zu jeder Person siehst du gleich, welche PRIOR-Frage entscheidet.</p>`, 'Sichtung beginnen', 1);
        $('#siw').onclick = () => { if (Date.now() < offenAb) return; los(); scrollTo(0, 0); ET.headFocus($('.ktask h2')); };
      },
      zahl(s) {
        const soll = zahlen(E, st.f, s.plus), wiese = zahlen(E, st.f), wahr = zahlen(E, {}, s.plus), v = { rot: 0, gelb: 0, gruen: 0 };
        seite(s, `<p class="note">Strichliste der Wiese: ${Object.keys(FARBE).map(f => `${FARBE[f]} ${wiese[f] ? '<span class="mvstr" aria-hidden="true">' + '|'.repeat(wiese[f]) + '</span><span class="sr-only">' + wiese[f] + '</span>' : '–'}`).join(' · ')}<br>Mira hat jede Farbe so notiert, wie du sie vergeben hast, auch wenn sie falsch war.</p>
          <div class="mvz" role="group" aria-labelledby="mvq">${Object.keys(FARBE).map(f => `<label class="mvzl"><i class="sifa" data-f="${f}" aria-hidden="true"></i><span>${FARBE[f]}</span><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" data-f="${f}" id="mvz-${f}"></label>`).join('')}</div>`, 'Melden');
        const f = $$('.mvz input'), voll = () => f.every(y => y.value !== '');
        f.forEach((x, k) => { x.oninput = () => { const z = x.value.replace(/\D/g, ''); if (z !== x.value) x.value = z; $('#siw').disabled = !voll(); }; x.onkeydown = (e) => { if (e.key !== 'Enter') return; e.preventDefault(); if (voll()) $('#siw').click(); else (f.slice(k + 1).concat(f).find(y => y.value === '') || x).focus(); }; });
        $('#siw').onclick = () => { f.forEach(x => { v[x.dataset.f] = +x.value; x.disabled = true; }); const r = Object.keys(v).filter(k => v[k] === soll[k]).length, ok = r === 3, ab = Object.keys(v).some(k => soll[k] !== wahr[k]); fertig(r / 3, v); f.forEach(x => { const g = v[x.dataset.f] === soll[x.dataset.f]; x.closest('.mvzl').insertAdjacentHTML('beforeend', `<b class="mvw${g ? '' : ' no'}">${g ? '✓' : '✕ ' + soll[x.dataset.f]}</b>`); });
          melde(ok ? 'ok' : r ? 'part' : 'no', ok ? 'Richtig gezählt' : 'Verzählt', `<p>Deine Sichtung ergibt: <b>${satz(soll)}</b>, zusammen ${soll.rot + soll.gelb + soll.gruen}. So setzt es sich zusammen: Wiese ${satz(wiese)}, dazu die ${s.plus.gruen} Grünen bei Jonas.</p>${ab ? `<p>Ohne die Fehler beim Sichten wären es ${satz(wahr)}. So wirkt sich eine falsche Farbe auf die Alarmierung aus.</p>` : ''}<p>${esc(s.e)}</p>`); };
      },
      ordnen(s) {
        const a = {}, orte = shuffle(s.orte.map((o, j) => j)), teile = shuffle(s.teile.map((t, j) => j));   // gemischt, mit überzähligen Orten (F12)
        seite(s, `<p class="note">Zwei Orte bleiben übrig.</p><div class="mvo" role="group" aria-labelledby="mvq">${teile.map(k => `<label class="mvol"><span>${esc(s.teile[k][0])}</span><select data-i="${k}"><option value="">Ort wählen …</option>${orte.map(j => `<option value="${j}">${esc(s.orte[j])}</option>`).join('')}</select></label>`).join('')}</div>`, 'Prüfen');
        const l = $$('.mvo select'); l.forEach(x => { x.onchange = () => { a[x.dataset.i] = x.value; $('#siw').disabled = l.some(y => y.value === ''); }; });
        $('#siw').onclick = () => { const r = s.teile.filter(([, o], k) => +a[k] === o).length, ok = r === s.teile.length;
          l.forEach(x => { const o = s.teile[+x.dataset.i][1], g = +x.value === o, z = x.closest('.mvol'); x.disabled = true; z.classList.add(g ? 'ok' : 'no'); z.insertAdjacentHTML('beforeend', `<span class="mvw">${g ? '✓ Richtig' : `✕ Richtig wäre: ${esc(s.orte[o])}`}</span>`); });
          if (!ok) { st.k++; gapAdd(`sw:${E.id}:${hashId(s.q)}`, { src: 'MANV: ' + E.t, top: 'MANV', front: `${E.karte} Wohin gehören: ${s.teile.map(t => t[0]).join('; ')}?`, back: `<ul>${s.teile.map(([t, o]) => `<li>${esc(t)}: <b>${esc(s.orte[o])}</b></li>`).join('')}</ul><p>${esc(s.e)}</p>` }); }
          fertig(r / s.teile.length, a); melde(ok ? 'ok' : r ? 'part' : 'no', ok ? 'Richtig' : `${r} von ${s.teile.length} richtig`, `<p>${esc(s.e)}</p>${quelle(s)}`); };
      },
      sprich(s) {
        const plus = (E.schritte.find(x => x.t === 'zahl') || {}).plus, stand = (f) => { const z = zahlen(E, f, plus); if ((f.be3 || 'gelb') !== 'rot' && E.id === 'bus') { z[f.be3 || 'gelb']--; z.rot++; } return z; };   // Nachsichtung: Oberschenkelbruch jetzt rot
        const z = stand(st.f), wahr = stand({}), mu = s.muster.replace(/\{(\w+)\}/g, (_, k) => z[k]);
        seite(s, `<p class="note">Miras Liste bei deiner zweiten Meldung: ${satz(zahlen(E, st.f, plus))}. Denk daran, was sich seitdem geändert hat.</p><p class="kpap">Sprich so, wie du es vor Ort sagen würdest. Danach vergleichst du.</p>`, 'Vergleichen', 1);
        const zeigen = () => { const sel = new Set(st.t || []), zu = Date.now() + ET.siSperre; st.t = [...sel]; halt();   // Häkchen überstehen eine Unterbrechung (F24)
          $('#sifb').innerHTML = `<h3 class="kh" id="mvh">Was hast du gesagt?</h3><p class="note khint">Tippe jeden Punkt an, den du hattest.</p><div class="fqpts" role="group" aria-labelledby="mvh">${s.punkte.map((p, k) => `<label class="fqp"><input type="checkbox" data-n="${k}"${sel.has(k) ? ' checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div><details class="kmust" open><summary>So könnte es klingen</summary><p>${esc(mu)}</p>${satz(z) === satz(wahr) ? '' : `<p><b>Achtung:</b> Das Beispiel nutzt deine Zahlen. Ohne die Fehler beim Sichten wären es ${satz(wahr)}.</p>`}</details>${quelle(s)}`;
          $$('.fqp input').forEach(c => { c.onchange = () => { c.checked ? sel.add(+c.dataset.n) : sel.delete(+c.dataset.n); st.t = [...sel]; halt(); }; }); const w = $('#siw'); w.textContent = weiterTxt(); ET.headFocus($('#sifb h3')); $('#sifb').scrollIntoView({ block: 'start' });
          w.onclick = async () => { if (Date.now() < zu) return; if (!sel.size && !(await ET.ask('Du hast keinen Punkt angetippt. War wirklich nichts davon in deiner Übergabe?', 'Ja, 0 Punkte', 'Nochmal ansehen', 'weg'))) return;
            if (sel.size / s.punkte.length < 0.6) { st.k++; gapAdd(`sw:${E.id}:${hashId(s.q)}`, { src: 'MANV: ' + E.t, top: 'MANV', front: 'Welche fünf Punkte gehören in deine Übergabe der Lage an LNA und OrgL?', back: `<ul>${s.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` }); }
            delete st.t; fertig(sel.size / s.punkte.length, [...sel]); weiter(); }; };
        $('#siw').onclick = () => { if (Date.now() >= offenAb) zeigen(); }; if (st.t) zeigen();
      }
    };
    function zeig() { const s = E.schritte[i]; ART[s.t](s); }

    function ende() {
      const s = S(), pct = Math.round(st.res.reduce((a, r) => a + (r || 0), 0) / n * 100), W = ET.siWert(E.pat, antw(st, E)), ziel = geschafft(E, pct, W), r = s.r[E.id] || { best: 0, ok: false, n: 0 };
      s.r[E.id] = { best: Math.max(r.best, pct), ok: r.ok || ziel, n: r.n + 1, l: pct, at: Date.now() }; s.z[E.id] = { res: st.res, a: st.a, f: st.f, m: st.m, k: st.k, pct, at: Date.now() }; delete s.e[E.id]; frisch = true; ET.zaehle('sicht'); save(); location.replace(`#/sichtung/einsatz/${E.id}/ergebnis`);
    }
    ET.drillKeys(ET.SI_TASTEN + ', .mvmc .mco', '#siw');
    if (i >= n) ende(); else zeig();
  }
  // Trainingsziel (Entscheidung 25.12.2026, Kritik 17, F2): 80 %, höchstens eine falsche Farbe, kein übersehener Roter; seit 1.190.0 auch keine ausgelassene lebensrettende Maßnahme (Kritik 18, F1)
  const geschafft = (E, pct, W) => pct >= ZIEL && W.ok >= W.n - 1 && !W.rotWeg && !W.lebWeg;

  // Älteren Stand an die heutigen Regeln anpassen: beim Start und nach dem Laden einer Sicherung (js/lernstand.js)
  function nachziehen() {
    const G = P.gaps || {}, s = P.sichtung || {}; let neu = false;
    // Maßnahme-Karten nur, solange genau eine Maßnahme gilt; seit 1.190.0 ist bei Schläfrigen auch „Atemweg frei machen“ vertretbar. Nicht ET.gapRemove: das zählt als Lerntag
    ET.SICHT.lagen.concat(M).forEach(l => l.pat.forEach(p => { const k = `si:${p.id}:m`; if (G[k] && (p.m || []).length !== 1) { delete G[k]; if (P.srs) delete P.srs[ET.gid(k)]; ET.SRS.unregister(ET.gid(k)); neu = true; } }));
    // Fragekarten bekommen immer die heutige Szene
    M.forEach(E => E.schritte.filter(x => x.t === 'mc').forEach(x => { const g = G[`si:${E.id}:${hashId(x.q)}`], f = karte(E, x); if (g && g.front !== f) { g.front = f; if (g.mc) g.mc.q = f; neu = true; } }));
    // Trainingsziel nach der alten Regel: nur zurücknehmen, wenn der gespeicherte Durchgang der einzige war (sonst kann ein früherer es erreicht haben)
    M.forEach(E => { const r = (s.r || {})[E.id], z = (s.z || {})[E.id]; if (r && r.ok && r.n === 1 && z && z.f && !geschafft(E, z.pct, ET.siWert(E.pat, antw(z, E)))) { r.ok = false; neu = true; } });
    if (neu) save(false);
  }
  nachziehen();

  // ---------- Ergebnis ----------
  // eigene und richtige Antwort je Schritt zum Aufklappen
  function loesung(E, s, i, z) {
    const a = (z.a || {})[i], ul = (l) => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`, paar = (d, r) => `${d ? `<h3 class="klab">Deine Antwort</h3>${d}` : ''}<h3 class="klab">Richtig</h3>${r}`;
    if (s.t === 'mc') return paar(a ? ul(a.map(k => esc(s.o[k]))) : '', ul(s.k.map(k => esc(s.o[k])))) + `<p>${esc(s.e)}</p>`;
    if (s.t === 'zahl') return paar(a ? `<p>${satz(a)}</p>` : '', `<p>${satz(zahlen(E, z.f, s.plus))}</p>`) + `<p>${esc(s.e)}</p>`;
    if (s.t === 'ordnen') return paar(a ? ul(s.teile.map(([t], k) => `${esc(t)}: ${esc(s.orte[+a[k]] || '–')}`)) : '', ul(s.teile.map(([t, o]) => `${esc(t)}: <b>${esc(s.orte[o])}</b>`))) + `<p>${esc(s.e)}</p>`;
    if (s.t === 'sprich') return ul(s.punkte.map((p, k) => `${a ? (a.includes(k) ? '✓ ' : '✗ fehlte: ') : ''}${esc(p)}`));
    const W = ET.siWert(E.pat, antw(z, E)); return `<p>${W.ok} von ${W.n} Farben richtig${W.lebWeg ? `, ${W.lebWeg === 1 ? 'eine lebensrettende Maßnahme' : W.lebWeg + ' lebensrettende Maßnahmen'} ausgelassen` : ''}.${W.unter.length || W.ueber.length || W.mass.length ? ' Die Fehler stehen oben auf dieser Seite.' : ''}</p>`;
  }
  route(/^\/sichtung\/einsatz\/(\w+)\/ergebnis$/, (id) => {
    const E = M.find(x => x.id === id), z = E && S().z[id]; if (!z) { location.replace('#/sichtung' + (E ? '/einsatz/' + id : '')); return; }
    const W = ET.siWert(E.pat, antw(z, E)), ziel = geschafft(E, z.pct, W), n = E.schritte.length, okS = z.res.filter(x => x === 1).length;
    const verd = ziel ? 'Trainingsziel erreicht. Du hast die Lage bis zur Übergabe geführt.' : 'Trainingsziel nicht erreicht: ' + (W.rotWeg ? `${W.rotWeg === 1 ? 'Ein roter Patient wurde' : `${W.rotWeg} rote Patienten wurden`} zu niedrig eingestuft.` : W.lebWeg ? `${W.lebWeg === 1 ? 'Eine lebensrettende Maßnahme wurde' : `${W.lebWeg} lebensrettende Maßnahmen wurden`} ausgelassen.` : W.ok < W.n - 1 ? `Nur ${W.ok} von ${W.n} richtig eingestuft, ${W.n - 1} sind nötig.` : `${ZIEL} % sind nötig.`);
    const reihe = (x, i) => { const r = z.res[i] || 0, c = r >= 1 ? ['ok', '✓'] : r > 0 ? ['part', '◐'] : ['no', '✗']; return `<li class="${c[0]}"><details class="kres"><summary><span class="ic" aria-hidden="true">${c[1]}</span><span class="krq">${esc(x.kt)}<span class="why">Schritt ${i + 1}: ${esc(x.q)}</span></span><span class="pts">${Math.round(r * 100)} %</span></summary><div class="kresb">${x.text || x.karte ? `<p class="note">${esc(x.text || x.karte)}</p>` : ''}${loesung(E, x, i, z)}</div></details></li>`; };
    const liste = (t, gut) => { const l = E.schritte.map((x, i) => [x, i]).filter(([, i]) => ((z.res[i] || 0) >= 1) === gut); return l.length ? `<section class="panel"><h2 class="sh">${t}</h2><ul class="kresl">${l.map(([x, i]) => reihe(x, i)).join('')}</ul></section>` : ''; };
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung">← Sichtung</a><h1>Ergebnis</h1><p>${esc(E.t)}</p></div>
      <div class="stack schmal"><section class="panel center"><div class="score">${z.pct}<small> %</small></div><div class="meter"><i class="${ziel ? 'good' : z.pct >= 50 ? 'warn' : 'bad'}" style="width:${z.pct}%"></i></div>
        <p class="verdict">${verd}</p><p class="note">${W.ok} von ${W.n} Farben richtig · ${okS} von ${n} Schritten ganz richtig</p>
        <div class="row center"><a class="btn primary" href="#/sichtung/einsatz/${E.id}">Nochmal</a><a class="btn" href="#/sichtung">Zur Übersicht</a></div>${ET.siKarten(z.k)}</section>
      ${ET.siBloecke(W, false)}${liste('Schritte mit Fehlern', false)}
      <section class="panel"><h2 class="sh">Merke</h2><ul class="teach">${E.merke.map(m => `<li>${rt(m)}</li>`).join('')}</ul></section>
      ${liste('Ganz richtig', true)}
      <section class="panel"><p class="note"><a href="#/lernen/thema/tf10-org">Lernseite: MANV und Einsatzorganisation</a></p><p class="note">Quellen: ${esc(E.src.join(' · '))}</p></section></div>`;
    if (frisch) { frisch = false; if (ET.gameCheck) ET.gameCheck(); }
  });
  Object.assign(ET, { MANV: M, mvValidate: validate, siNachziehen: nachziehen });
})(window.ET);
