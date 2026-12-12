/* EinsatzTrainer – Seite „So funktioniert's“ (#/anleitung, Fahrplan Schritt 34). Inhalt: data/anleitung.js (ET_ANLEITUNG).
 * Verlinkt vom Willkommen auf Heute und vom Profil; in der Wissen-Suche findbar. Kein Tab (Rücksprung nach Heute). */
(function (ET) {
  'use strict';
  const { $, esc, app, route } = ET;
  const A = window.ET_ANLEITUNG || { abschnitte: [] };
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const links = (ls) => ls && ls.length ? `<div class="row alinks">${ls.map(([h, t]) => `<a class="btn sm" href="${h}">${esc(t)}</a>`).join('')}</div>` : '';
  const tabHTML = (t) => `<section class="atab"><h3><span class="ii" aria-hidden="true">${ET.ico(t.icon)}</span> ${esc(t.name)}</h3><p>${md(t.text)}</p>
    ${t.items ? `<ul class="aitems">${t.items.map(([n, x]) => `<li><b>${esc(n)}</b> – ${md(x)}</li>`).join('')}</ul>` : ''}
    <a class="alink" href="${t.href}">Zu ${esc(t.name)} ›</a></section>`;
  const secHTML = (s) => `<section class="panel asec" id="a-${s.id}"><h2><span class="ii" aria-hidden="true">${ET.ico(s.icon)}</span> ${esc(s.t)}</h2>
    ${s.schritte ? `<ol class="asteps">${s.schritte.map(x => `<li>${md(x)}</li>`).join('')}</ol>` : ''}
    ${(s.p || []).map(x => `<p>${md(x)}</p>`).join('')}
    ${s.install && ET.installHelp ? `<div class="instbox ainst">${ET.installHelp()}</div>` : ''}
    ${(s.tabs || []).map(tabHTML).join('')}
    ${links(s.links)}</section>`;
  // reiner Text (für Wissen-Suche und Selbsttest)
  const strs = (x) => Array.isArray(x) ? x.map(strs).join(' ') : x && typeof x === 'object' ? Object.keys(x).filter(k => !['id', 'href', 'icon'].includes(k)).map(k => strs(x[k])).join(' ') : typeof x === 'string' && !x.startsWith('#/') ? x : '';
  const plain = () => strs(A).replace(/\*\*/g, '');

  route(/^\/anleitung$/, () => {
    app().innerHTML = `<div class="pagehead"><h1>So funktioniert's</h1><p>${md(A.intro || '')}</p></div>
      <nav class="chips llinks ajump" aria-label="Abschnitte">${A.abschnitte.map(s => `<a class="chip" href="#/anleitung" data-a="${s.id}"><span class="ii" aria-hidden="true">${ET.ico(s.icon)}</span> ${esc(s.t)}</a>`).join('')}</nav>
      ${A.abschnitte.map(secHTML).join('')}`;
    app().querySelectorAll('[data-a]').forEach(a => a.onclick = (e) => {
      e.preventDefault(); const el = $('#a-' + a.dataset.a);
      if (el) el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  ET.anleitung = { plain };
})(window.ET);
