/* EinsatzTrainer – Wissen → Herangehensweise (BPR Basismaßnahmen bis Übergabe SINNHAFT, SAA/BPR 2025 S. 72–83).
 * Inhalt: data/herangehensweise.js. Ordner auf der Lernen-Seite (ET.heranFolder) + eine Seite je Thema. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, route, store, P, save, render, CASES, SCORES, ALGOS } = ET;
  const H = window.ET_HERAN || { topics: [] }, T = H.topics;
  const rt = ET.rt;
  const tbl = (tab) => `<div class="tblwrap"><table class="stbl${tab[0].length >= 3 ? ' stack' : ''}"><thead><tr>${tab[0].map(h => `<th>${rt(h)}</th>`).join('')}</tr></thead><tbody>${tab.slice(1).map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(String(tab[0][i] || '').replace(/\*\*/g, ''))}">${rt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  P.heranSeen = P.heranSeen || {};
  const seen = (id) => !!P.heranSeen[id];
  const LINK = {
    score: (id) => { const s = (SCORES || []).find(x => x.id === id); return s && ['Score: ' + s.name, ET.scoreHref(id)]; },
    algo: (id) => { const a = (ALGOS || []).find(x => x.id === id); return a && [a.name, '#/' + (a.gruppe === 'Reanimation' ? 'reanimation' : 'leitsymptome') + '/zeige/' + id]; },
    fall: (id) => { const c = (CASES || []).find(x => x.id === id); return c && ['Fall: ' + c.title, '#/fall/' + id]; },
    inv: (id) => { const v = (window.ET_INVASIV || []).find(x => x.id === id); return v && [(v.name || v.t || id), '#/invasiv/' + id]; }
  };
  const links = (t) => (t.links || []).map(([k, id]) => LINK[k] && LINK[k](id)).filter(Boolean);

  // Übersichtsseite (Tab Wissen)
  route(/^\/herangehensweise$/, () => {
    const n = T.filter(t => seen(t.id)).length;
    app().innerHTML = `<div class="pagehead"><h1>Herangehensweise</h1><p>${T.length} Themen von der Sicherheit bis zur Übergabe · ${n}/${T.length} gelesen.</p></div>
      ${ET.hubRows(T.map(t => ['#/herangehensweise/' + t.id, t.icon, t.t, 'SAA/BPR S. ' + t.s + (seen(t.id) ? ' · gelesen' : '')]))}
      <p class="note">Quelle: SAA und BPR 2025, S. 72–83. Fragen und Karten dazu stecken auch im Quiz von Themenfeld 2.</p>`;   // Kritik 11, F18: dieselben Zeilen wie die anderen Übersichten
  });
  // Seitenende jeder Lernseite: Merke, Prüfungsfallen, Üben, Passt dazu, gelesen, vor / zurück
  const tail = (t, i, extraLinks = []) => {
    const prev = T[i - 1], next = T[i + 1], ln = [...extraLinks, ...links(t)];
    return `${t.merke && t.merke.length ? `<section class="panel lmerke"><h2 class="sh">Merke</h2><ul class="teach">${t.merke.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
      ${t.fallen && t.fallen.length ? `<section class="panel lfallen"><h2 class="sh">Prüfungsfallen</h2><ul class="teach">${t.fallen.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
      <section class="panel"><h2 class="sh">Üben</h2><div class="row"><a class="btn primary" href="#/lernen/quiz/${t.sub}/10">Quiz zum Thema</a><a class="btn" href="#/lernen/karten/${t.sub}">Karteikarten zum Thema</a>${t.id === 'sinnhaft' ? '<a class="btn" href="#/einsatz-scores/sinnhaft">SINNHAFT im Einsatz abhaken</a>' : ''}</div><p class="note">Fragen aus Themenfeld 2 – ${esc((window.ET_LERN.felder[1].subs.find(s => s[0] === t.sub) || [, ''])[1])}.</p></section>
      ${ln.length ? `<section class="panel"><h2 class="sh">Passt dazu in der App</h2><div class="chips llinks">${ln.map(([l, h]) => `<a class="chip" href="${h}">${esc(l)}</a>`).join('')}</div></section>` : ''}
      <div class="row"><button class="btn ${seen(t.id) ? 'good' : ''}" id="hseen">${seen(t.id) ? '✓ Als gelesen markiert' : 'Als gelesen markieren'}</button>
        ${prev ? `<a class="btn ghost" href="#/herangehensweise/${prev.id}">← ${esc(prev.t)}</a>` : ''}${next ? `<a class="btn ghost" href="#/herangehensweise/${next.id}">${esc(next.t)} →</a>` : ''}</div>`;
  };
  const bindSeen = (t) => { $('#hseen').onclick = () => { if (seen(t.id)) delete P.heranSeen[t.id]; else P.heranSeen[t.id] = Date.now(); save(); render(); }; };
  const section = (a) => `<section class="panel lab"><h2 class="sh">${rt(a.t)}</h2>${a.p ? `<ul class="teach">${a.p.map(x => `<li>${rt(x)}</li>`).join('')}</ul>` : ''}${a.tab ? tbl(a.tab) : ''}${a.q ? `<p class="note">Quelle: ${esc(a.q)}</p>` : ''}</section>`;

  // ---------- Schritt 36.2: <c>ABCDE nach Patient × Notfall (× Alter beim Kind), data/abcde.js ----------
  // Adresse #/herangehensweise/abcde/<patient>-<notfall>[-<alter>]; Auswahl gemerkt in SET.abcde; Wechsel per replaceState (kein Sprung nach oben)
  const AB = window.ET_ABCDE;
  const has = (list, v) => list.some(x => x[0] === v);
  const lbl = (list, k) => (list.find(x => x[0] === k) || [, ''])[1];
  // Kritik 11, F8: kein stilles Kleinkind – ohne gewähltes Alter fragt die Seite nach (zuletzt gewähltes Alter bleibt gemerkt)
  const abParse = (seg) => { const [p, n, a] = String(seg || '').split('-'), mem = ET.SET.abcdeA;
    return { p: has(AB.patienten, p) ? p : 'erw', n: has(AB.notfaelle, n) ? n : 'allg', a: has(AB.alter, a) ? a : has(AB.alter, mem) ? mem : null }; };
  const abSeg = (s) => s.p + '-' + s.n + (s.p === 'kind' && s.a ? '-' + s.a : '');
  // Kritik 11, F20: nur SAA/BPR-Werte tragen ein Etikett; Lehrbuch-Werte stehen ohne (Erklärung unter „Merke zu den Werten“)
  const srcTag = (q) => q === 'S' ? '<span class="abq saa">SAA/BPR</span>' : '';
  const usable = (it, p) => typeof it === 'string' ? it : (it.nicht || []).includes(p) ? null : it.t;
  // Einträge eines Buchstabens: Grundlage + Notfall (markiert) + Patient (markiert)
  const abItems = (s, k, field) => {
    const out = [], push = (blk, tag) => (((blk || {})[k] || {})[field] || []).forEach(it => { const x = usable(it, s.p); if (x) out.push([x, tag]); });
    push(AB.base, '');
    if (s.n !== 'allg') push(AB.notfall[s.n], lbl(AB.notfaelle, s.n));
    if (s.p !== 'erw') push(AB.patient[s.p], lbl(AB.patienten, s.p));
    return out;
  };
  const abList = (xs) => `<ul class="teach abli">${xs.map(([x, tag]) => `<li${tag ? ' class="abextra"' : ''}>${tag ? `<span class="abx">${esc(tag)}</span> ` : ''}${rt(x)}</li>`).join('')}</ul>`;
  const LV = ['normal', 'auffällig', 'kritisch'];
  const abWerte = (s, k) => (AB.werte[k] || []).map(key => {
    const w = AB.wert[key], lv = s.p === 'kind' ? (w.kind || {})[s.a] : w.erw; if (!lv) return '';
    const notes = [[s.p, lbl(AB.patienten, s.p)], [s.n, lbl(AB.notfaelle, s.n)]].map(([g, name]) => { const h = (AB.hinweis[g] || {})[key]; return h && !(h[2] || []).includes(s.p) ? [h, name] : null; }).filter(Boolean);
    return `<div class="abw" data-w="${key}"><h4 class="abwn">${esc(w.n)}</h4><dl class="abst">${LV.map((n, i) => lv[i] ? `<div class="lv${i}"><dt>${n}</dt><dd>${rt(lv[i][0])} ${srcTag(lv[i][1])}</dd></div>` : '').join('')}</dl>${notes.map(([h, name]) => `<p class="abhn"><span class="abx">${esc(name)}</span> ${rt(h[0])} ${srcTag(h[1])}</p>`).join('')}</div>`;
  }).join('');
  const noAge = (s) => s.p === 'kind' && !s.a;
  const abBody = (s) => (noAge(s) ? '<p class="panel abask">Alter oben wählen – die Normwerte bei Kindern hängen vom Alter ab. Prüfen und Sofortmaßnahmen stehen schon hier.</p>' : '') + AB.buchstaben.map(([k, L, name]) => {
    const pr = abItems(s, k, 'pruef'), so = abItems(s, k, 'sofort'), w = abWerte(s, k);
    return `<section class="panel abletter" data-l="${k}"><h2 class="sh" tabindex="-1"><span class="abL">${esc(L)}</span> ${esc(name)}</h2>${pr.length ? `<h3 class="abh">Prüfen</h3>${abList(pr)}` : ''}${w ? `<h3 class="abh abhw">Werte</h3><div class="abws">${w}</div>` : ''}${so.length ? `<h3 class="abh">Sofort</h3>${abList(so)}` : ''}</section>`;
  }).join('');
  // Kritik 11, F8: Patient als Segment-Leiste, Alter (nur Kind) als 2 × 2 mit Altersangabe, Notfall in einer Zeile zum Wischen mit ganzen Wörtern
  const abBtn = (g, k, cur, inner) => `<button type="button" class="chip abc${k === cur ? ' on' : ''}" data-g="${g}" data-k="${k}" aria-pressed="${k === cur}">${inner}</button>`;
  const abRow = (name, label, cls, html) => `<div class="abrow" role="group" aria-label="${name}"><span class="abrl" aria-hidden="true">${label}</span><div class="${cls}">${html}</div></div>`;
  const abPick = (s) => abRow('Patient', 'Patient', 'abchips abpat', AB.patienten.map(([k, n]) => abBtn('p', k, s.p, esc(n))).join(''))
    + (s.p === 'kind' ? abRow('Alter', s.a ? 'Alter' : 'Alter – bitte wählen', 'abchips abage', AB.alter.map(([k, n, sub]) => abBtn('a', k, s.a, `<b>${esc(n)}</b><small>${esc(sub)}</small>`)).join('')) : '')
    + abRow('Notfall', 'Notfall', 'abchips abscroll', AB.notfaelle.map(([k, n]) => abBtn('n', k, s.n, esc(n))).join(''));
  const abNow = (s) => `${lbl(AB.patienten, s.p)}${s.p === 'kind' ? (s.a ? ' (' + AB.alter.find(x => x[0] === s.a).slice(1).join(', ') + ')' : ' – Alter noch nicht gewählt') : ''} · ${lbl(AB.notfaelle, s.n)}${s.n === 'allg' && s.p === 'erw' ? '' : ' – markierte Punkte gelten zusätzlich'}`;
  const abHint = (s) => s.n === 'allg' && s.p === 'erw' ? '' : 'Markierte Punkte gelten zusätzlich.';   // Kritik 12, F32
  const abShort = (s) => [lbl(AB.patienten, s.p), s.p === 'kind' ? (s.a ? lbl(AB.alter, s.a) : 'Alter?') : '', lbl(AB.notfaelle, s.n)].filter(Boolean).join(' · ');
  // Kritik 11, F7: Leiste mit der Auswahl bleibt oben stehen; Sprung zu <c> A B C D E; „Nur Werte“ zum schnellen Nachschlagen
  const abVals = () => !!ET.SET.abcdeVals;
  const abBar = (s) => `<div class="abbar" id="abbar"><div class="abbar1"><button type="button" class="abnowb" id="abnowb"><span id="abshort">${esc(abShort(s))}</span><span class="abedit" aria-hidden="true">ändern</span></button><button type="button" class="chip abvt${abVals() ? ' on' : ''}" id="abvals" aria-pressed="${abVals()}">Nur Werte</button></div>
      <nav class="abjump" aria-label="Zu Buchstabe springen">${AB.buchstaben.map(([k, L, name]) => `<button type="button" data-j="${k}" aria-label="${esc(name)}">${esc(L)}</button>`).join('')}</nav></div>`;
  route(/^\/herangehensweise\/abcde(?:\/([\w-]+))?$/, (seg) => {
    const i = T.findIndex(x => x.id === 'abcde'), t = T[i];
    if (!AB || !t) { location.hash = '#/herangehensweise'; return; }
    const s = abParse(seg && seg !== 'undefined' ? seg : ET.SET.abcde);   // Router reicht fehlende Gruppen als „undefined“ weiter
    const href = '#/herangehensweise/abcde/' + abSeg(s);
    if (location.hash !== href) history.replaceState(null, '', href);
    app().innerHTML = `<div class="pagehead"><h1><span class="hic">${ET.ico(t.icon)}</span> ${esc(t.t)}</h1><p>Prüfen → Werte → Sofortmaßnahme, nach Patient und Notfall · SAA/BPR 2025, S. ${esc(t.s)}</p></div>
      <section class="panel lkurz"><p>${rt(t.kurz)}</p></section>
      <section class="panel abpick"><h2 class="sr-only">Auswahl</h2><div id="abpick">${abPick(s)}</div><p class="note abnow" id="abhint">${esc(abHint(s))}</p><p class="sr-only" id="abnow" aria-live="polite">${esc(abNow(s))}</p></section>
      <div class="abwrap">${abBar(s)}<div id="abbody" class="${abVals() ? 'abvals' : ''}">${abBody(s)}</div></div>
      ${t.abschnitte.slice(1).map(section).join('')}
      <section class="panel lmerke abmerke"><h2 class="sh">Merke zu den Werten</h2><ul class="teach">${AB.merke.map(x => `<li>${rt(x)}</li>`).join('')}</ul><p class="note">Werte mit <span class="abq saa">SAA/BPR</span> stehen in der SAA/BPR 2025. Werte ohne Etikett sind Anhaltspunkte aus Lehrbüchern (${esc(AB.quelle)}). Bei Abweichungen gilt die SAA/BPR.</p></section>
      ${tail(t, i, [['<c>ABCDE – Instabilitäten', '#/herangehensweise/instab'], ['Normwerte und Alarmgrenzen (Themenfeld 2)', '#/lernen/thema/tf2-unters']])}`;
    const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const below = (el, gap) => { const bar = $('#abbar'), top = parseFloat(getComputedStyle(bar).top) || 0; return el.getBoundingClientRect().top + scrollY - top - (gap ? bar.offsetHeight : 0) - 8; };
    // Buchstaben ohne sichtbaren Inhalt („Nur Werte“: <c> und A haben keine Werte) sind nicht anwählbar; der Buchstabe im Bild ist markiert
    const jumps = () => $$('#abbar [data-j]').forEach(b => { const sec = $(`#abbody .abletter[data-l="${b.dataset.j}"]`); b.disabled = !sec || !sec.offsetParent; });
    const spy = () => { const bar = $('#abbar'); if (!bar) return; const lim = bar.getBoundingClientRect().bottom + 16; let cur = null;
      $$('#abbody .abletter').forEach(sec => { if (sec.offsetParent && sec.getBoundingClientRect().top <= lim) cur = sec.dataset.l; });
      $$('#abbar [data-j]').forEach(b => { if (b.dataset.j === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
    let raf = 0; const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); };
    let io = null; window.addEventListener('scroll', onScroll, { passive: true }); ET.setCleanup(() => { window.removeEventListener('scroll', onScroll); if (io) io.disconnect(); });
    $$('#abbar [data-j]').forEach(b => b.onclick = () => { const sec = $(`#abbody .abletter[data-l="${b.dataset.j}"]`); if (!sec) return;
      window.scrollTo({ top: Math.max(0, below(sec, true)), behavior: smooth() }); const h = sec.querySelector('h2'); if (h) h.focus({ preventScroll: true }); });
    $('#abnowb').onclick = () => { window.scrollTo({ top: Math.max(0, below($('.abpick'), false)), behavior: smooth() }); const c = $('#abpick .abc.on') || $('#abpick .abc'); if (c) c.focus({ preventScroll: true }); };
    $('#abvals').onclick = () => { ET.SET.abcdeVals = !abVals(); store.set('et-settings', ET.SET); const on = abVals();
      $('#abvals').classList.toggle('on', on); $('#abvals').setAttribute('aria-pressed', on); $('#abbody').classList.toggle('abvals', on); jumps(); spy(); };
    const bind = () => $$('#abpick .abc').forEach(b => { b.onclick = () => {
      s[b.dataset.g] = b.dataset.k; if (b.dataset.g === 'a') ET.SET.abcdeA = b.dataset.k;
      ET.SET.abcde = abSeg(s); store.set('et-settings', ET.SET);
      history.replaceState(null, '', '#/herangehensweise/abcde/' + abSeg(s));
      $('#abpick').innerHTML = abPick(s); $('#abnow').textContent = abNow(s); $('#abhint').textContent = abHint(s); $('#abshort').textContent = abShort(s); $('#abbody').innerHTML = abBody(s); bind(); jumps(); spy();
      if (ET.begriffe && ET.begriffe.remark) ET.begriffe.remark();   // eigene Begriffe im neuen Inhalt wieder markieren
      const f = $(`#abpick .abc[data-g="${b.dataset.g}"][data-k="${b.dataset.k}"]`); if (f) { f.focus({ preventScroll: true }); if (b.dataset.g === 'n') f.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    }; });
    bind(); jumps(); spy(); bindSeen(t);
    if (window.IntersectionObserver) { io = new IntersectionObserver(([e]) => { const b = $('#abbar'); if (b) b.classList.toggle('pickvis', e.isIntersecting); }, { rootMargin: '-120px 0px 0px 0px' }); io.observe($('.abpick')); }
    { const on = $('#abpick .abscroll .abc.on'); if (on && on.parentNode.scrollWidth > on.parentNode.clientWidth) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.offsetLeft - 16; }   // gewählter Notfall im Bild
  });

  route(/^\/herangehensweise\/([\w-]+)$/, (id) => {
    const i = T.findIndex(x => x.id === id), t = T[i]; if (!t) { location.hash = '#/herangehensweise'; return; }
    app().innerHTML = `<div class="pagehead"><h1><span class="hic">${ET.ico(t.icon)}</span> ${esc(t.t)}</h1><p>Herangehensweise · SAA/BPR 2025, S. ${esc(t.s)}</p></div>
      <section class="panel lkurz"><p>${rt(t.kurz)}</p></section>
      ${t.abschnitte.map(section).join('')}
      ${tail(t, i, t.id === 'instab' ? [['<c>ABCDE nach Notfallart mit Normwerten', '#/herangehensweise/abcde']] : [])}`;
    bindSeen(t);
  });

  Object.assign(ET, { HERAN: H });
})(window.ET);
