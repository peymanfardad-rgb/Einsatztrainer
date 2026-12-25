/* EinsatzTrainer – Sichtungs-Trainer (Fahrplan Schritt 9, Teil 1, entschieden 25.12.2026): Vorsichtung nach PRIOR, ein Patient nach dem anderen.
 * Daten: data/sichtung.js. Routen: #/sichtung (Übersicht) · #/sichtung/<lage|mix> · #/sichtung/<lage|mix>/lernen | pruefung.
 * Lernen: nach jedem Patienten die Begründung. Prüfung: Uhr läuft mit (kein Zeitlimit, Richtwert 1 Minute), Auswertung am Ende.
 * Wertung: richtige Farbe je Patient. Trainingsziel = mindestens 80 % und kein roter Patient zu niedrig eingestuft (Untertriage ist gefährlicher als Übertriage).
 * Speicher P.sichtung = { r: { <lage>: { best, ok, n, l, at, sec } }, f: { <patient>: 1 richtig | 0 falsch }, l: { <lage>: 1 gelernt } }.
 * Wissenslücke: falsche Farbe si:<patient>, falsche Sofortmaßnahme si:<patient>:m (beide als Auswahlfrage). */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, P, save, route, shuffle, gapAdd } = ET;
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const D = window.ET_SICHTUNG, FARBE = { rot: 'Rot', gelb: 'Gelb', gruen: 'Grün' }, RANG = { gruen: 0, gelb: 1, rot: 2 }, ZIEL = 80, N = 10;
  const TUN = { atem: 'Atemweg frei machen', blut: 'Blutung stoppen', ohne: 'Weder noch: rot markieren und weiter' };
  const S = () => { const s = P.sichtung = P.sichtung || {}; s.r = s.r || {}; s.f = s.f || {}; s.l = s.l || {}; return s; };
  const ALLE = D.lagen.flatMap(l => l.pat.map(p => ({ ...p, lage: l })));
  const schritt = (k) => D.schritte.find(s => s.k === k);
  const MIX = { id: 'mix', t: 'Gemischt', text: 'Zehn Patienten aus allen Lagen, zuerst die, die du noch nicht kennst oder zuletzt falsch hattest. Bei jedem Patienten steht dabei, was passiert ist.' };
  const lage = (id) => id === 'mix' ? MIX : D.lagen.find(l => l.id === id);
  const recTxt = (id) => { const r = S().r[id]; return r ? `Bestwert ${r.best} %${r.ok ? ' · ✓ Trainingsziel erreicht' : ''}` : S().l[id] ? 'gelernt, noch keine Prüfung' : 'noch nicht geübt'; };

  // ein Patient: vollständig, Schritt passt zur Farbe, Sofortmaßnahme nur bei Rot (auch für data/manv.js)
  function pruefPat(list, wo) {
    const bad = []; list.forEach(p => { const s = schritt(p.s); if (!p.wer || !p.b || !p.w || !FARBE[p.f] || !s) return bad.push(`${wo} ${p.id}: unvollständig`); if (s.r !== p.f) bad.push(p.id + ': Schritt passt nicht zur Farbe');
      if ((p.f === 'rot') !== !!(p.m && p.m.length) || (p.m || []).some(m => !TUN[m])) bad.push(p.id + ': Sofortmaßnahme'); }); return bad;
  }
  function validate() {
    const bad = [], ids = new Set();
    D.lagen.forEach(l => { if (!l.id || !l.t || !l.text || l.pat.length !== N) bad.push(l.id + ': Titel, Text oder Zahl der Patienten');
      if (!['rot', 'gelb', 'gruen'].every(f => l.pat.filter(p => p.f === f).length >= 2)) bad.push(l.id + ': von jeder Farbe mindestens zwei');
      l.pat.forEach(p => { if (ids.has(p.id)) bad.push('doppelt: ' + p.id); ids.add(p.id); }); bad.push(...pruefPat(l.pat, l.id)); });
    return bad;
  }

  // PRIOR als Liste: Frage, Erkennungszeichen, Farbe
  const punkt = (f) => `<i class="sifa" data-f="${f}" aria-hidden="true"></i>`;
  const priorHTML = () => `<ol class="siprior">${D.schritte.map(s => `<li>${punkt(s.r)}<span><b>${/[A-E]/.test(s.k) ? s.k + ' – ' : ''}${esc(s.f)}</b><span class="why">${esc(s.ja)}${s.tun ? `. Sofort: ${esc(s.tun)}` : ''}</span></span><span class="sifn">${FARBE[s.r]}</span></li>`).join('')}</ol>
    <p>Geh die Fragen von oben nach unten durch. <b>Das erste „Ja“ entscheidet</b>, danach fragst du nicht weiter.</p><p class="note">${esc(D.kinder)}</p>`;

  // ---------- Übersicht ----------
  route(/^\/sichtung$/, () => {
    const neu = !Object.keys(S().r).length && !Object.keys(S().l).length;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/training">← Training</a><h1>Sichtung üben</h1><p>Viele Verletzte, wenige Helfer: Wer braucht zuerst Hilfe? Du sichtest nach PRIOR.</p></div>
      <div class="stack">${neu ? `<section class="panel"><h2 class="sh">Zum ersten Mal hier?</h2><p>Lies kurz die acht Fragen, dann sichtest du zehn Verletzte und bekommst zu jedem eine Erklärung.</p><div class="row"><a class="btn primary big" href="#/sichtung/${D.lagen[0].id}">Erste Lage: ${esc(D.lagen[0].t)}</a></div></section><section class="panel"><h2 class="sh">So geht PRIOR</h2>${priorHTML()}</section>` : ''}
      ${ET.MANV ? ET.hubGroup('Ganzer Einsatz', ET.MANV.map(e => ['#/sichtung/einsatz/' + e.id, '🚑', e.t, `${e.kurz} · ${S().e && S().e[e.id] ? `angefangen, Schritt ${S().e[e.id].i + 1}` : recTxt(e.id) === 'noch nicht geübt' ? e.dauer : recTxt(e.id)}`])) : ''}
      ${ET.hubGroup('Lagen', D.lagen.map(l => ['#/sichtung/' + l.id, '🚨', l.t, `${l.pat.length} Patienten · ${recTxt(l.id)}`]).concat([['#/sichtung/mix', '🔁', MIX.t, `${N} Patienten aus allen Lagen · ${recTxt('mix')}`]]))}
      ${neu ? '' : `<details class="panel"><summary><b>So geht PRIOR</b></summary>${priorHTML()}</details>`}
      <section class="panel"><h2 class="sh">Gut zu wissen</h2><ul class="teach"><li>Was du machst, heißt <b>Vorsichtung</b>. Du vergibst nur Rot, Gelb und Grün.</li><li><b>Blau</b> (ohne Überlebenschance) und den <b>Tod</b> stellt nur ein Arzt fest.</li><li>Behandelt wird nur zweierlei: Atemweg frei machen und starke Blutungen stoppen.</li><li>Höchstens etwa eine Minute pro Patient. Ändert sich der Zustand, wird neu gesichtet.</li></ul>
        <p class="note">Welcher Algorithmus gilt, legt dein Rettungsdienst fest. Manche nutzen mSTaRT, das in einer anderen Reihenfolge fragt. Frag auf deiner Wache nach. <a class="pmore" href="#/lernen/thema/tf10-org">Lernseite: MANV und Einsatzorganisation →</a></p></section></div>`;
  });

  route(/^\/sichtung\/(\w+)$/, (id) => {
    const l = lage(id); if (!l) { location.replace('#/sichtung'); return; }
    const da = S().l[id] || S().r[id], a = (m, t, p) => `<a class="btn${p ? ' primary big' : ''}" href="#/sichtung/${id}/${m}">${t}</a>`;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung">← Sichtung</a><h1>${esc(l.t)}</h1><p>${recTxt(id)}</p></div>
      <div class="stack"><section class="panel"><p>${esc(l.text)}</p><div class="row">${da ? a('pruefung', 'Prüfung starten', 1) + a('lernen', 'Nochmal lernen') : a('lernen', 'Lernen', 1) + a('pruefung', 'Prüfung starten')}</div></section>
      <section class="panel"><ul class="teach"><li><b>Lernen:</b> Nach jedem Patienten siehst du, welche Frage entschieden hat und warum.</li><li><b>Prüfung:</b> Die Uhr läuft mit, die Auswertung kommt am Ende. Niemand wird übersprungen.</li><li><b>Trainingsziel der App:</b> mindestens ${ZIEL} % richtig und kein roter Patient übersehen.</li></ul></section></div>`;
  });

  // ---------- Durchgang ----------
  const waehle = (id) => id !== 'mix' ? shuffle(ALLE.filter(p => p.lage.id === id))
    : (() => { const f = S().f, r = (p) => f[p.id] === 0 ? 0 : f[p.id] == null ? 1 : 2, q = shuffle(ALLE.slice()).sort((a, b) => r(a) - r(b)), o = []; // je Farbe eine Mindestzahl, damit man nicht nur Rot sieht
      const nr = 3 + Math.floor(Math.random() * 3), ng = 2 + Math.floor(Math.random() * 2); Array.from({ length: N }, (_, j) => j < nr ? 'rot' : j < nr + ng ? 'gelb' : 'gruen').forEach(c => { const p = q.find(x => x.f === c && !o.includes(x)); if (p) o.push(p); }); return shuffle(o); })();
  route(/^\/sichtung\/(\w+)\/(lernen|pruefung)$/, (id, m) => { const l = lage(id); if (!l) { location.replace('#/sichtung'); return; } run(l, m === 'pruefung'); });

  const gutF = (p, a) => a.f === p.f, gutM = (p, a) => p.f !== 'rot' || a.f !== 'rot' || p.m.includes(a.m);
  // Fehler als Auswahlfragen in die Wissenslücke, letzter Stand je Patient
  function merke(pat, ant, src) {
    const s = S(); pat.forEach((p, k) => { s.f[p.id] = gutF(p, ant[k]) ? 1 : 0; const a = ant[k], top = 'Vorsichtung nach PRIOR', grund = `${p.s === '0' ? 'Alle Fragen „nein“.' : (/[A-E]/.test(p.s) ? p.s + ' – ' : '') + schritt(p.s).f} ${p.w}`;
      if (!gutF(p, a)) gapAdd('si:' + p.id, { src, top, front: `${p.wer}: ${p.b} Welche Farbe nach PRIOR?`, back: `<p><b>${FARBE[p.f]}</b></p><p>${esc(grund)}</p>`, mc: { q: `${p.wer}: ${p.b} Welche Farbe nach PRIOR?`, o: ['Rot', 'Gelb', 'Grün', 'Blau'], k: [RANG.rot - RANG[p.f]], e: grund } });
      else if (!gutM(p, a) && p.m.length === 1) { const q = `${p.wer}: ${p.b} Was machst du in der Vorsichtung sofort?`; gapAdd('si:' + p.id + ':m', { src, top, front: q, back: `<p><b>${esc(TUN[p.m[0]])}</b></p><p>${esc(p.w)}</p>`, mc: { q, o: [TUN.atem, TUN.blut, TUN.ohne, 'Zugang legen und Infusion geben'], k: [['atem', 'blut', 'ohne'].indexOf(p.m[0])], e: p.w } }); } });
  }
  // ext (js/manv.js): eigene Patientenliste in fester Reihenfolge, Zurück-Ziel, Text vor dem Zähler, Rückgabe der Antworten statt Ergebnisseite
  function run(l, exam, ext = {}) {
    const pat = ext.pat || waehle(l.id), n = pat.length, ant = []; let i = 0, t0 = Date.now(), timer = null;
    document.body.classList.add('playing');
    const sek = () => Math.round((Date.now() - t0) / 1000);
    const opt = (p, a, zu) => Object.keys(FARBE).map(f => `<button type="button" class="sic${a.f === f ? ' on' : ''}${zu ? (f === p.f ? ' right' : a.f === f ? ' wrong' : ' neutral') : ''}" data-f="${f}" aria-pressed="${a.f === f}" ${zu ? 'disabled' : ''}>${punkt(f)}<span>${FARBE[f]}</span></button>`).join('');
    const tun = (p, a, zu) => Object.entries(TUN).map(([k, t]) => { const r = zu && p.f === 'rot' && p.m.includes(k); return `<button type="button" class="mco${a.m === k ? ' on' : ''}${zu ? (r ? ' right' : a.m === k ? ' wrong' : ' neutral') : ''}" data-m="${k}" aria-pressed="${a.m === k}" ${zu ? 'disabled' : ''}><span class="box"></span><span>${esc(t)}</span></button>`; }).join('');

    function draw() {
      const p = pat[i], a = ant[i] = ant[i] || {}, last = i + 1 === n;
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="${ext.zurueck || '#/sichtung/' + l.id}">← ${ext.zurueck ? 'Unterbrechen' : 'Beenden'}</a><h1>${esc(l.t)}</h1></div>
        <div class="qsticky"><p class="qclk">${exam ? `<b id="siclk">${mmss(sek())}</b> · ` : ''}${ext.kopf || ''}Patient ${i + 1} von ${n}</p><div class="qprog" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${i / n * 100}%"></i></div></div>
        <section class="panel quiz ktask"><h2 class="qq">${esc(p.wer)}</h2>${l.id === 'mix' ? `<p class="note">Lage: ${esc(p.lage.t)}</p>` : ''}<p class="sib">${esc(p.b)}</p>
          <div class="sics" role="group" aria-label="Welche Farbe?">${opt(p, a)}</div>
          <div id="situn" ${a.f === 'rot' ? '' : 'hidden'}><h3 class="kh">Was machst du sofort?</h3><div class="mc">${tun(p, a)}</div></div>
          <div id="sifb" role="status"></div></section>
        <div class="kbar"><div class="row"><button type="button" class="btn primary" id="siw" disabled>${exam ? (last ? 'Auswertung' : 'Nächster Patient') : 'Prüfen'}</button></div></div>`;
      const bereit = () => { $('#siw').disabled = !(a.f && (a.f !== 'rot' || a.m)); };
      const wahl = (sel, key) => $$(sel).forEach(b => { b.onclick = () => { a[key] = b.dataset[key]; $$(sel).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        if (key === 'f') { const r = a.f === 'rot', box = $('#situn'); box.hidden = !r; if (!r) { delete a.m; $$('.mco').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', false); }); } else if (box.getBoundingClientRect().bottom > innerHeight - 90) box.scrollIntoView({ block: 'center' }); }
        bereit(); }; });
      wahl('.sic', 'f'); wahl('.mco', 'm'); bereit();
      $('#siw').onclick = () => { if (exam) return weiter(); pruefe(p, a, last); };
    }
    // Lernen: Begründung zeigen
    function pruefe(p, a, last) {
      const s = schritt(p.s), ok = gutF(p, a);
      $('.sics').innerHTML = opt(p, a, 1); $('#situn').hidden = p.f !== 'rot'; $('#situn .mc').innerHTML = tun(p, a, 1);
      $('#sifb').innerHTML = `<div class="sifbx ${ok ? 'ok' : 'no'}"><h3>${ok ? 'Richtig' : 'Richtig wäre'}: ${FARBE[p.f]}</h3><p class="sis">${p.s === '0' ? 'Alle Fragen „nein“, kann gehen.' : `Es entscheidet: <b>${/[A-E]/.test(p.s) ? p.s + ' – ' : ''}${esc(s.f)}</b>`}</p><p>${esc(p.w)}</p>${ok && !gutM(p, a) ? `<p><b>Sofortmaßnahme:</b> ${esc(p.m.map(m => TUN[m]).join(' oder '))}.</p>` : ''}</div>`;
      const w = $('#siw'); w.textContent = last ? ext.last || 'Auswertung' : 'Nächster Patient'; w.onclick = weiter;
      const h = $('#sifb h3'); ET.headFocus(h); $('#sifb').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    function weiter() { if (++i < n) { draw(); scrollTo(0, 0); ET.headFocus($('.ktask h2')); } else ende(); }

    function ende() {
      if (ext.ende) return ext.ende(pat, ant);
      clearInterval(timer); const sec = sek(), s = S(), ok = pat.filter((p, k) => gutF(p, ant[k])).length, pct = Math.round(ok / n * 100);
      const unter = pat.filter((p, k) => RANG[ant[k].f] < RANG[p.f]), ueber = pat.filter((p, k) => RANG[ant[k].f] > RANG[p.f]), rotWeg = unter.filter(p => p.f === 'rot').length;
      const rk = pat.map((p, k) => [p, ant[k]]).filter(([p, a]) => p.f === 'rot' && a.f === 'rot'), mok = rk.filter(([p, a]) => p.m.includes(a.m)).length, ziel = pct >= ZIEL && !rotWeg;
      if (!exam) pat.forEach((p, k) => { s.f[p.id] = gutF(p, ant[k]) ? 1 : 0; });
      if (exam) {
        const r = s.r[l.id] || { best: 0, ok: false, n: 0 }; s.r[l.id] = { best: Math.max(r.best, pct), ok: r.ok || ziel, n: r.n + 1, l: pct, at: Date.now(), sec };
        merke(pat, ant, 'Sichtung: ' + l.t);
      } else s.l[l.id] = 1;
      save(); document.body.classList.remove('playing');
      const falsch = unter.length + ueber.length, zeile = (p) => { const a = ant[pat.indexOf(p)], g = gutF(p, a); return `<li class="${g ? 'ok' : RANG[a.f] < RANG[p.f] ? 'no' : 'part'}"><details class="kres"><summary>${punkt(p.f)}<span class="krq">${esc(p.wer)}<span class="why">${g ? `${FARBE[p.f]}, richtig${gutM(p, a) ? '' : ' · Sofortmaßnahme falsch'}` : `Richtig: ${FARBE[p.f]}, du hattest ${FARBE[a.f]}`}</span></span></summary><div class="kresb"><p>${esc(p.b)}</p><p class="sis">${p.s === '0' ? 'Alle Fragen „nein“, kann gehen.' : `Es entscheidet: <b>${/[A-E]/.test(p.s) ? p.s + ' – ' : ''}${esc(schritt(p.s).f)}</b>`}</p><p>${esc(p.w)}</p>${p.f === 'rot' ? `<p class="note">Sofort: ${esc(p.m.map(m => TUN[m]).join(' oder '))}</p>` : ''}</div></details></li>`; };
      const block = (t, d, list) => list.length ? `<section class="panel"><h2 class="sh">${t}</h2><p class="note">${d}</p><ul class="kresl">${list.map(zeile).join('')}</ul></section>` : '';
      const gut = pat.filter((p, k) => gutF(p, ant[k]));
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung/${l.id}">← ${esc(l.t)}</a><h1>Ergebnis</h1><p>${exam ? 'Prüfung' : 'Lernen, zählt nicht für den Bestwert'}</p></div>
        <div class="stack"><section class="panel center"><div class="score">${ok}<small> von ${n} richtig</small></div><div class="meter"><i class="${ziel ? 'good' : pct >= 50 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
          <p class="verdict">${ziel ? 'Trainingsziel erreicht.' : rotWeg ? `${rotWeg === 1 ? 'Ein roter Patient wurde' : `${rotWeg} rote Patienten wurden`} zu niedrig eingestuft.` : `Trainingsziel: ${ZIEL} %.`}</p>
          <p class="note">${rk.length ? `Sofortmaßnahme richtig: ${mok} von ${rk.length}` : ''}${exam ? `${rk.length ? ' · ' : ''}${mmss(sec)} Minuten, etwa ${Math.max(1, Math.round(sec / n))} Sekunden pro Patient (Richtwert: höchstens 60)` : ''}</p>
          <div class="row center"><a class="btn primary" id="siagain" href="#/sichtung/${l.id}/pruefung">${exam ? 'Nochmal' : 'Jetzt die Prüfung'}</a><a class="btn" href="#/sichtung">Andere Lage</a></div></section>
        ${block('Zu niedrig eingestuft', 'Das ist der gefährlichere Fehler: Diese Patienten würden zu lange warten.', unter)}
        ${block('Zu hoch eingestuft', 'Weniger gefährlich, bindet aber Helfer, die den Roten fehlen.', ueber)}
        ${block('Richtig', 'Antippen zeigt die Begründung.', gut)}
        ${exam && falsch ? '<p class="note">Deine Fehler liegen jetzt in der <a href="#/luecken">Wissenslücke</a>.</p>' : ''}</div>`;
      $('#siagain').onclick = (e) => { if (exam) { e.preventDefault(); run(l, true); ET.headFocus($('.ktask h2')); scrollTo(0, 0); } };
      scrollTo(0, 0); ET.headFocus($('#app h1')); if (ET.gameCheck) ET.gameCheck();
    }
    if (exam) { timer = setInterval(() => { const c = $('#siclk'); if (c) c.textContent = mmss(sek()); }, 1000); ET.setCleanup(() => clearInterval(timer)); }
    draw();
  }

  Object.assign(ET, { SICHT: D, siValidate: validate, siPruefPat: pruefPat, siRun: run, siMerke: merke, siRecTxt: recTxt, siGut: () => D.lagen.filter(l => (S().r[l.id] || {}).ok).length });
})(window.ET);
