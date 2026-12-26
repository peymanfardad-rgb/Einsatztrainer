/* EinsatzTrainer – Entscheidungs-Szenarien (Fahrplan Schritt 8): Route #/szenario/<id>
 * Für Themen, die nicht als Fall-Simulation passen (Recht, Organisation, Kommunikation): eine Geschichte in Abschnitten,
 * nach jedem Abschnitt eine Frage. Daten: data/szenarien.js (window.ET_SZENARIEN), Aufbau dort im Kopf.
 *   Fragen wie im Fachwissen-Quiz: { t: 'mc', q, o: [4], k: [..], e, src, text? } / { t: 'warum', q, muster, punkte: [≥ 3], src, text? }
 *   text = Fortsetzung der Geschichte, die vor der Frage erscheint.
 * Falsche MC → Wissenslücke als Quiz (sz:…), Warum unter 60 % → Karteikarte (sw:…). Bestwert je Szenario in P.szenarien[id].
 * Im Fälle-Tab als eigener Ordner (ET.szFolderHTML), in Lernseiten als Link ['sz', id]. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, shuffle, app, P, save, route, render, hashId, gapAdd } = ET;
  const SZ = window.ET_SZENARIEN || [];
  P.szenarien = P.szenarien || {};
  const byId = (id) => SZ.find(s => s.id === id);
  const best = (id) => P.szenarien[id];
  const okList = (o, k) => `<ul>${k.map(i => `<li>${esc(o[i])}</li>`).join('')}</ul>`;
  const para = (t) => String(t).split(/\n+/).map(x => `<p>${esc(x)}</p>`).join('');

  // Prüfung eines Szenarios (Selbsttest)
  function validate(s) {
    const bad = [], id = s.id || '?', f = s.fragen || [];
    if (!s.id || !s.title || !s.szene) bad.push(id + ': id, Titel oder Szene fehlt');
    if (!(s.quellen && s.quellen.length)) bad.push(id + ': quellen fehlen');
    const mc = f.filter(q => q.t === 'mc'), wy = f.filter(q => q.t === 'warum');
    if (mc.length < 6) bad.push(`${id}: nur ${mc.length} MC-Fragen (mind. 6)`);
    if (wy.length < 2) bad.push(`${id}: nur ${wy.length} Warum-Fragen (mind. 2)`);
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

  // Karte + Ordner für den Fälle-Tab
  const card = (s) => { const b = best(s.id); return `
      <a class="case" href="#/szenario/${s.id}">
        <div class="case-top"><span class="tag">${esc(s.thema)}</span><span class="fqtag sztag" title="Entscheidungs-Szenario mit Fragen">Szenario</span></div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.kurz)}</p>
        <div class="case-bot">${b != null ? `<span class="best ${b >= 85 ? 'good' : b >= 65 ? 'warn' : 'bad'}">Bestwert ${b} %</span>` : '<span class="best none">Noch nicht bearbeitet</span>'}<span class="go">Starten</span></div>
      </a>`; };
  function folderHTML(open) {
    if (!SZ.length) return '';
    const done = SZ.filter(s => best(s.id) != null), avg = done.length ? Math.round(done.reduce((x, s) => x + best(s.id), 0) / done.length) : null;
    return `<details class="panel folder" data-f="sz" ${open ? 'open' : ''}><summary><span class="fic" aria-hidden="true">${ET.ico('⚖️')}</span><h2 class="hb">Recht, Organisation &amp; Kommunikation</h2><span class="note">${SZ.length} Szenarien${done.length ? ' · ' + done.length + ' bearbeitet' : ''}${avg != null ? ' · Ø ' + avg + ' %' : ''}</span></summary>
      <p class="note">Entscheidungs-Szenarien: Die Geschichte geht Schritt für Schritt weiter, nach jedem Abschnitt entscheidest du oder begründest wie in der mündlichen Prüfung.</p>
      <div class="cards">${SZ.map(card).join('')}</div></details>`;
  }
  const search = (q) => SZ.filter(s => [s.title, s.kurz, s.thema, s.szene].join(' ').toLowerCase().includes(q));

  route(/^\/szenario\/([\w-]+)$/, (id) => {
    const s = byId(id);
    if (!s) { location.hash = '#/faelle'; return; }
    // Zwischenstand (Kritik 19, F5): die Fragen haben eine feste Reihenfolge; sig = Hash aller Fragen, nach einer Änderung beginnt das Szenario neu
    const rk = 'szenario/' + s.id, sig = hashId(s.fragen.map(q => q.q).join('|')), alt = ET.runde.get(rk), da = alt && alt.sig === sig ? alt : null;
    const qs = s.fragen, res = da ? da.res.slice() : [];
    const merken = () => ET.runde.set(rk, { sig, res, t: 'Szenario: ' + s.title, d: res.length < qs.length ? `Frage ${res.length + 1} von ${qs.length}` : 'Alle Fragen beantwortet, Auswertung ansehen', ic: '⚖️' });
    const src = 'Szenario: ' + s.title, top = 'Szenario „' + s.title + '“';
    const head = (i) => `<div class="pagehead"><a class="btn ghost sm" href="#/faelle">← Fälle</a><h1>${esc(s.title)}</h1><p>Entscheidungs-Szenario · ${i < 0 ? qs.length + ' Fragen' : `Frage ${i + 1} von ${qs.length}`}</p></div>
      ${i < 0 ? '' : `<div class="qprog"><i style="width:${i / qs.length * 100}%"></i></div>`}`;
    const story = (t) => t ? `<section class="panel szstory"><p class="eyebrow">Wie es weitergeht</p>${para(t)}</section>` : '';
    const show = (i) => {
      if (i >= qs.length) return finish();
      const q = qs[i];
      if (q.t === 'mc') {
        const ord = shuffle([0, 1, 2, 3]), o = ord.map(j => q.o[j]), k = ord.map((j, n) => q.k.includes(j) ? n : -1).filter(n => n >= 0), sel = new Set();
        app().innerHTML = head(i) + story(q.text) + `<section class="panel quiz"><p class="eyebrow">Entscheidung · Multiple Choice</p><h2 class="qq">${esc(q.q)}</h2>
          <p class="note">Eine oder mehrere Antworten sind richtig.</p>
          <div class="mc">${o.map((x, n) => `<button type="button" class="mco" data-j="${n}" aria-pressed="false"><span class="box"></span><span>${esc(x)}</span></button>`).join('')}</div>
          <div class="row"><button class="btn primary" id="chk" disabled>Prüfen</button></div><div id="fb" role="status" aria-live="polite"></div></section>`;
        $$('.mco').forEach(b => b.onclick = () => { if (b.disabled) return; const j = +b.dataset.j; sel.has(j) ? sel.delete(j) : sel.add(j); b.classList.toggle('on', sel.has(j)); b.setAttribute('aria-pressed', sel.has(j)); $('#chk').disabled = !sel.size; });
        $('#chk').onclick = () => {
          const ok = k.length === sel.size && k.every(n => sel.has(n));
          $$('.mco').forEach(b => { const j = +b.dataset.j, r = k.includes(j), x = sel.has(j); b.disabled = true; b.classList.add(r && x ? 'right' : r ? 'missed' : x ? 'wrong' : 'neutral'); });
          $('#chk').hidden = true; res[i] = ok ? 1 : 0; merken();
          if (!ok) gapAdd(`sz:${s.id}:${hashId(q.q)}`, { src, top, front: q.q, back: okList(q.o, q.k) + `<p>${esc(q.e)}</p>`, mc: { q: q.q, o: q.o, k: q.k, e: q.e } });
          $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><h3>${ok ? 'Richtig!' : 'Nicht ganz – richtig ist:'}</h3>${ok ? '' : okList(q.o, q.k)}<p>${esc(q.e)}</p><p class="note">Quelle: ${esc(q.src)}</p>
            <button class="btn primary" id="nq">${i + 1 < qs.length ? 'Weiter' : 'Auswertung'}</button></div>`;
          $('#nq').onclick = () => show(i + 1); ET.softFocus($('#nq'), $('#fb h3'));
        };
      } else {
        app().innerHTML = head(i) + story(q.text) + `<section class="panel quiz"><p class="eyebrow">Warum? – wie in der mündlichen Prüfung</p><h2 class="qq">${esc(q.q)}</h2>
          <label class="field">Deine Antwort (optional, nur für dich)<textarea id="fqtxt" rows="4" placeholder="Stichpunkte reichen …"></textarea></label>
          <div class="row"><button class="btn primary" id="rev">Musterlösung zeigen</button></div>
          <div id="fqans" hidden><div class="answer"><p>${esc(q.muster)}</p></div>
            <p class="note"><b>Selbstcheck:</b> Welche Kernpunkte hattest du (sinngemäß)?</p>
            <div class="fqpts">${q.punkte.map((p, n) => `<label class="fqp"><input type="checkbox" data-n="${n}"><span>${esc(p)}</span></label>`).join('')}</div>
            <p class="note">Quelle: ${esc(q.src)}</p><button class="btn primary" id="nq">${i + 1 < qs.length ? 'Weiter' : 'Auswertung'}</button></div></section>`;
        $('#rev').onclick = () => { $('#rev').hidden = true; $('#fqans').hidden = false; };
        $('#nq').onclick = () => {
          const r = $$('.fqp input:checked').length / q.punkte.length; res[i] = r; merken();
          if (r < 0.6) gapAdd(`sw:${s.id}:${hashId(q.q)}`, { src, top, front: q.q, back: `<p>${esc(q.muster)}</p><ul>${q.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` });
          show(i + 1);
        };
      }
    };
    const finish = () => {
      ET.runde.del(rk);
      const pct = Math.round(res.reduce((x, r) => x + (r || 0), 0) / qs.length * 100), prev = best(s.id), newBest = prev == null || pct > prev;
      if (newBest) P.szenarien[s.id] = pct;
      save();
      const links = (s.links || []).map(l => ET.resolveLink && ET.resolveLink(l)).filter(Boolean);
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/faelle">← Fälle</a><h1>Szenario: Auswertung</h1><p>${esc(s.title)}</p></div>
        <section class="panel center"><div class="score">${pct}<small> %</small></div>
          <div class="meter"><i class="${pct >= 85 ? 'good' : pct >= 60 ? 'warn' : 'bad'}" style="width:${pct}%"></i></div>
          <p>${prev == null ? '<span class="tag">Erster Versuch</span> ' : newBest ? '<span class="tag good">Neuer Bestwert</span> ' : `Bestwert ${prev} %. `}Falsches und unsichere Warum-Fragen liegen jetzt in der Wissenslücke (Heute → Wiederholen).</p>
          <div class="row center"><a class="btn primary" href="#/szenario/${s.id}" id="again">Nochmal</a><a class="btn ghost" href="#/faelle">Fälle</a></div></section>
        ${s.merke && s.merke.length ? `<section class="panel"><h2 class="sh">Merke</h2><ul>${s.merke.map(m => `<li>${esc(m)}</li>`).join('')}</ul></section>` : ''}
        <section class="panel"><h2 class="sh">Deine Antworten</h2><ul class="checks">${qs.map((q, i) => { const r = res[i] || 0, cl = r >= 1 ? 'ok' : r >= 0.6 ? 'part' : 'no';
          return `<li class="${cl}"><span class="ic">${cl === 'ok' ? '✓' : cl === 'part' ? '◐' : '✗'}</span><span>${esc(q.q)}<span class="why">${q.t === 'mc' ? 'Multiple Choice' : `Warum · ${Math.round(r * q.punkte.length)}/${q.punkte.length} Kernpunkte`}</span></span><span class="pts">${Math.round(r * 100)} %</span></li>`; }).join('')}</ul>
          ${links.length ? `<p class="note">Passend dazu: ${links.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join(' · ')}</p>` : ''}
          <p class="note">Quellen: ${esc(s.quellen.join(' · '))}${s.stand ? ' · Stand ' + esc(s.stand) : ''}</p></section>`;
      $('#again').onclick = (e) => { e.preventDefault(); render(); };
    };
    app().innerHTML = head(-1) + `<section class="panel szstory"><p class="eyebrow">Ausgangslage</p>${para(s.szene)}</section>
      <div class="row"><button class="btn primary" id="szgo">${!da ? 'Los geht’s' : res.length < qs.length ? `Weitermachen, Frage ${res.length + 1}` : 'Auswertung ansehen'}</button>${da ? '<button type="button" class="btn" id="rneu">Neu beginnen</button>' : ''}${best(s.id) != null ? `<span class="note">Bestwert ${best(s.id)} %</span>` : ''}</div>`;
    $('#szgo').onclick = () => show(res.length);
    if ($('#rneu')) $('#rneu').onclick = () => { ET.runde.del(rk); render(); };
  });

  Object.assign(ET, { SZENARIEN: SZ, szValidate: validate, szFolderHTML: folderHTML, szSearch: search, szCard: card, szBest: best });
})(window.ET);
