/* EinsatzTrainer – Wissen → Herangehensweise (BPR Basismaßnahmen bis Übergabe SINNHAFT, SAA/BPR 2025 S. 72–83).
 * Inhalt: data/herangehensweise.js. Ordner auf der Lernen-Seite (ET.heranFolder) + eine Seite je Thema. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, app, route, store, P, save, render, CASES, SCORES, ALGOS } = ET;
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
      <div class="panel tffold"><ul class="herl">${T.map(t => `<li><a href="#/herangehensweise/${t.id}"><span class="hi" aria-hidden="true">${ET.ico(t.icon)}</span><span><b>${esc(t.t)}</b><span class="why">SAA/BPR S. ${esc(t.s)}${seen(t.id) ? ' · gelesen ✓' : ''}</span></span><span class="hgo" aria-hidden="true">›</span></a></li>`).join('')}</ul>
      <p class="note">Quelle: SAA und BPR 2025, S. 72–83. Fragen und Karten dazu stecken auch im Quiz von Themenfeld 2.</p></div>`;
  });
  route(/^\/herangehensweise\/([\w-]+)$/, (id) => {
    const i = T.findIndex(x => x.id === id), t = T[i]; if (!t) { location.hash = '#/herangehensweise'; return; }
    const prev = T[i - 1], next = T[i + 1], ln = links(t);
    app().innerHTML = `<div class="pagehead"><h1><span class="hic">${ET.ico(t.icon)}</span> ${esc(t.t)}</h1><p>Herangehensweise · SAA/BPR 2025, S. ${esc(t.s)}</p></div>
      <section class="panel lkurz"><p>${rt(t.kurz)}</p></section>
      ${t.abschnitte.map(a => `<section class="panel lab"><h2 class="sh">${rt(a.t)}</h2>${a.p ? `<ul class="teach">${a.p.map(x => `<li>${rt(x)}</li>`).join('')}</ul>` : ''}${a.tab ? tbl(a.tab) : ''}${a.q ? `<p class="note">Quelle: ${esc(a.q)}</p>` : ''}</section>`).join('')}
      ${t.merke && t.merke.length ? `<section class="panel lmerke"><h2 class="sh">Merke</h2><ul class="teach">${t.merke.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
      ${t.fallen && t.fallen.length ? `<section class="panel lfallen"><h2 class="sh">Prüfungsfallen</h2><ul class="teach">${t.fallen.map(x => `<li>${rt(x)}</li>`).join('')}</ul></section>` : ''}
      <section class="panel"><h2 class="sh">Üben</h2><div class="row"><a class="btn primary" href="#/lernen/quiz/${t.sub}/10">Quiz zum Thema</a><a class="btn" href="#/lernen/karten/${t.sub}">Karteikarten</a>${t.id === 'sinnhaft' ? '<a class="btn" href="#/einsatz-scores/sinnhaft">SINNHAFT im Einsatz abhaken</a>' : ''}</div><p class="note">Fragen aus Themenfeld 2 – ${esc((window.ET_LERN.felder[1].subs.find(s => s[0] === t.sub) || [, ''])[1])}.</p></section>
      ${ln.length ? `<section class="panel"><h2 class="sh">Passt dazu in der App</h2><div class="chips llinks">${ln.map(([l, h]) => `<a class="chip" href="${h}">${esc(l)}</a>`).join('')}</div></section>` : ''}
      <div class="row"><button class="btn ${seen(t.id) ? 'good' : ''}" id="hseen">${seen(t.id) ? '✓ Als gelesen markiert' : 'Als gelesen markieren'}</button>
        ${prev ? `<a class="btn ghost" href="#/herangehensweise/${prev.id}">← ${esc(prev.t)}</a>` : ''}${next ? `<a class="btn ghost" href="#/herangehensweise/${next.id}">${esc(next.t)} →</a>` : ''}</div>`;
    $('#hseen').onclick = () => { if (seen(t.id)) delete P.heranSeen[t.id]; else P.heranSeen[t.id] = Date.now(); save(); render(); };
  });

  Object.assign(ET, { HERAN: H });
})(window.ET);
