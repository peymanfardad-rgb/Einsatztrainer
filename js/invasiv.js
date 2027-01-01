/* EinsatzTrainer – Tab „Invasive Maßnahmen“ (SAA/BPR 2025, S. 20–38): Ordner nach Bereich, Einträge A–Z,
 * je Maßnahme Indikation, Kontraindikation, Alternativen, Aufklärung, Durchführung, Erfolgsprüfung, Gegenmaßnahmen, Verlauf. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, store, route, listHTML, tableHTML } = ET;
  const ITEMS = window.ET_INVASIV || [], GROUPS = window.ET_INVASIV_GROUPS || [], X = window.ET_DOSIS;
  const KEY = 'et-invasiv';
  const S = Object.assign({ open: [], fopen: [] }, store.get(KEY, {}));
  const saveS = () => store.set(KEY, S);
  const byName = (a, b) => a.name.localeCompare(b.name, 'de');

  const FIELDS = [
    ['ind', 'Indikationen', 'ind'], ['ki', 'Kontraindikationen', 'ki'], ['alt', 'Alternativen', 'bpr'], ['risiken', 'Aufklärung / Risiken', 'vorsicht'],
    ['einw', 'Einwilligung', 'bes'], ['durchf', 'Durchführung', 'dosis'], ['besond', 'Besonderheiten', 'bes'], ['erfolg', 'Erfolgsprüfung', 'ind'],
    ['gegen', 'Gegenmaßnahmen', 'vorsicht'], ['verlauf', 'Verlaufskontrolle', 'bes'], ['abbruch', 'Abbruchkriterien', 'ki'], ['anm', 'Anmerkungen', 'bes']
  ];
  // Medikamente, die laut SAA auf diesem Weg gegeben werden (Sprung in den Tab Einsatz)
  const drugsByRoute = (r) => {
    const out = [];
    Object.entries(X.D).forEach(([dr, list]) => list.forEach(s => { if ((s.routes || []).includes(r)) out.push({ dr, s }); }));
    const name = (id) => ((ET.DRUGS || []).find(d => d.id === id) || { name: id }).name;
    return out.sort((a, b) => name(a.dr).localeCompare(name(b.dr), 'de')).map(o => `<a class="chip cchip" href="#/einsatz/${o.dr}/${o.s.id}">${esc(name(o.dr))} <small>· ${esc(o.s.l)}</small></a>`).join('');
  };
  function body(it) {
    const flow = it.flow ? `<ol class="flow">${it.flow.map(([a, b]) => `<li><b>${esc(a)}</b>${b ? `<span>${esc(b)}</span>` : ''}</li>`).join('')}</ol>` : '';
    const secs = FIELDS.filter(([k]) => it[k] && it[k].length).map(([k, l, cls]) => `<section class="df df-${cls}"><h3>${esc(l)}</h3>${listHTML(it[k])}</section>`
      + (k === 'durchf' ? (it.tabellen || []).map(tableHTML).join('') : '')).join('');
    const siehe = (it.siehe || []).map(id => ITEMS.find(x => x.id === id)).filter(Boolean);
    // Größentabelle mit Farbcode und Auswahl nach Gewicht (i-gel®)
    const sz = it.sizes ? `<section class="df df-combo"><h3>Größe nach Gewicht</h3>
      <label class="dinp"><span>Gewicht</span><span class="pin"><input class="szkg" inputmode="decimal" placeholder="kg" aria-label="Gewicht in kg"><b>kg</b></span></label>
      <p class="szres note">Gewicht eingeben → passende Größe(n).</p>
      <div class="tblwrap"><table class="stbl"><thead><tr><th>Farbe</th><th>Größe</th><th>Patient</th><th>Gewicht</th></tr></thead><tbody>${it.sizes.rows.map(r => `<tr data-min="${r.min}" data-max="${r.max == null ? '' : r.max}"><td><span class="swatch" style="background:${r.css}"></span>${esc(r.color)}</td><td><b>${esc(r.size)}</b></td><td>${esc(r.group)}</td><td>${r.max == null ? `über ${r.min}` : `${r.min}–${r.max}`} kg</td></tr>`).join('')}</tbody></table></div>
      ${listHTML(it.sizes.rules)}<p class="note">Quelle: ${esc(it.sizes.src)}</p></section>` : '';
    const meds = (it.routes || []).map(drugsByRoute).join('');
    const sk = ET.skillFor && ET.skillFor(it.id);   // Skill-Trainer (js/skills.js)
    const rtw = window.ET_RTW && ET_RTW.inv[it.id] ? `<p class="note rtwnote">🚑 <b>${esc(ET_RTW.name)}:</b> ${esc(ET_RTW.inv[it.id])} <span class="muted">(Bestückungsliste, keine SAA-Regel)</span></p>` : '';
    return `<div class="dfacts">${flow}${sz}${secs}${rtw}
      ${siehe.length ? `<section class="df df-combo"><h3>Siehe auch</h3><div class="cgo">${siehe.map(x => `<a class="chip cchip" href="#/invasiv/${x.id}">→ ${esc(x.name)}</a>`).join('')}</div></section>` : ''}
      ${meds ? `<section class="df df-combo"><h3>Medikamente auf diesem Weg (Tab Einsatz)</h3><div class="cgo">${meds}</div></section>` : ''}
      <p class="note">Quelle: ${esc(window.ET_INVASIV_SOURCE || '')}, SAA S. ${it.s}</p>
      ${sk ? `<section class="df ueben"><h3>Üben</h3><div class="row"><a class="btn primary sm" href="#/skills/${sk.id}">Skill üben: ${esc(sk.name)}</a><span class="note">Schritte in der richtigen Reihenfolge – Lernmodus oder Prüfung</span></div></section>` : ''}</div>`;
  }
  const HITOPEN = new Set();   // Schritt 36.1: in der Suche geöffnete Maßnahmen (nur diese Sitzung)
  const itemHTML = (it, fid) => `<details class="panel drug" data-id="${it.id}" data-f="${fid}" id="i-${fid}-${it.id}" ${S.open.includes(fid + ':' + it.id) || (fid === 'suche' && HITOPEN.has(it.id)) ? 'open' : ''}><summary><h3 class="hb">${esc(it.name)}</h3><span>SAA S. ${it.s}</span></summary><div class="dbody"></div></details>`;

  route(/^\/invasiv(?:\/([\w-]+))?$/, (focus) => {
    const fit = focus && ITEMS.find(x => x.id === focus);
    if (fit) { if (!S.fopen.includes(fit.gruppe)) S.fopen.push(fit.gruppe); const k = fit.gruppe + ':' + fit.id; if (!S.open.includes(k)) S.open.push(k); saveS(); }
    app().innerHTML = `<div class="pagehead"><h1>Invasive Maßnahmen</h1><p>${ITEMS.length} SAA invasive Maßnahmen (SAA/BPR 2025): Indikation, Durchführung, Erfolgsprüfung.</p></div>
      <div class="row"><input class="search" id="iq" type="search" placeholder="Suchen, z. B. Zugang" aria-label="Maßnahmen durchsuchen"></div><div class="row frow"><button type="button" class="btn sm" id="iAll">Alle Ordner öffnen</button></div>
      <div id="isearch" class="drugs"></div>
      <div class="folders" id="ifold">${GROUPS.map(g => { const list = ITEMS.filter(x => x.gruppe === g.id).sort(byName); return `<details class="panel folder" data-f="${g.id}" ${S.fopen.includes(g.id) ? 'open' : ''}><summary><span class="fic" aria-hidden="true">${ET.ico(g.icon)}</span><h2 class="hb">${esc(g.name)}</h2><span class="note">${list.length} ${list.length === 1 ? 'Maßnahme' : 'Maßnahmen'}</span></summary>
        <div class="drugs fdrugs">${list.map(it => itemHTML(it, g.id)).join('')}</div></details>`; }).join('')}</div>
      <p class="note">Nur zu Ausbildungszwecken. Maßgeblich sind die SAA/BPR 2025 und die Freigaben deines ÄLRD. Größentabellen für Larynxtubus und i-gel® stehen in der SAA nur als Abbildung (S. 24 / 26).</p>`;
    const fill = (el) => {
      const it = ITEMS.find(x => x.id === el.dataset.id); el.querySelector('.dbody').innerHTML = el.open ? body(it) : '';
      const inp = el.querySelector('.szkg'); if (!inp) return;
      // Gewicht → passende Zeilen markieren (Überlappung: beide Größen, Hinweis auf klinische Einschätzung)
      inp.oninput = () => {
        const kg = parseFloat(inp.value.replace(',', '.')), rows = [...el.querySelectorAll('tr[data-min]')];
        const hit = rows.filter(r => !isNaN(kg) && kg >= +r.dataset.min && (r.dataset.max === '' || kg <= +r.dataset.max));
        rows.forEach(r => r.classList.toggle('szhit', hit.includes(r)));
        const names = hit.map(r => `Größe ${r.children[1].textContent} (${r.children[0].textContent.trim()})`);
        el.querySelector('.szres').textContent = isNaN(kg) ? 'Gewicht eingeben → passende Größe(n).' : !hit.length ? 'Kein passender Bereich (unter 2 kg).' : names.length > 1 ? `${names.join(' oder ')} – Grenzbereich: nach Körperbau und Mundöffnung entscheiden.` : names[0];
      };
    };
    const bind = (el) => {
      if (el.open) fill(el);
      el.addEventListener('toggle', () => { const k = el.dataset.f + ':' + el.dataset.id; if (el.dataset.f !== 'suche') { S.open = S.open.filter(x => x !== k); if (el.open) S.open.push(k); saveS(); } else if (el.open) HITOPEN.add(el.dataset.id); else HITOPEN.delete(el.dataset.id); fill(el); });
    };
    $$('#ifold details.drug').forEach(bind);
    $$('#ifold details.folder').forEach(f => f.addEventListener('toggle', () => { S.fopen = S.fopen.filter(x => x !== f.dataset.f); if (f.open) S.fopen.push(f.dataset.f); saveS(); }));
    const setAll = (on) => { $$('#ifold details.folder').forEach(f => { f.open = on; }); S.fopen = on ? GROUPS.map(g => g.id) : []; saveS(); };
    // Kritik 12, F16: ein Umschalter wie in Fälle / Einsatz / Nachschlagen
    const iLbl = () => { $('#iAll').textContent = $$('#ifold details.folder').some(f => !f.open) ? 'Alle Ordner öffnen' : 'Alle schließen'; };
    $('#iAll').onclick = () => { setAll($$('#ifold details.folder').some(f => !f.open)); iLbl(); }; $$('#ifold details.folder').forEach(f => f.addEventListener('toggle', iLbl)); iLbl();
    let IDX = null;   // Kritik 22, F19: Suche wie im Tab Einsatz („Braunüle“, „Bohrer“, „Meintest du: Tourniquet“)
    $('#iq').oninput = () => {
      const q = $('#iq').value.trim(), srch = ET.einsatzSearch;
      $('#ifold').hidden = !!q; $('#iAll').parentElement.hidden = !!q;
      if (q && !IDX) IDX = srch.listIndex(ITEMS, (it) => '#/invasiv/' + it.id);
      const hits = q ? srch.searchHits(IDX, q).map(e => e.it) : [];
      $('#isearch').innerHTML = q ? (hits.length ? hits.map(it => itemHTML(it, 'suche')).join('') : srch.noneHTML(IDX, q, /\s/.test(q) ? 'Weniger Wörter versuchen.' : 'Andere Schreibweise versuchen.', [srch.searchIndex()])) : '';
      srch.bindSugg($('#isearch'), $('#iq'), $('#iq').oninput);
      $$('#isearch details.drug').forEach(bind);
    };
    ET.keepSearch($('#iq'), $('#iq').oninput, { skip: !!fit });   // Schritt 36.1 – nicht beim Direktsprung zu einer Maßnahme
    if (fit) { const el = $(`#i-${fit.gruppe}-${fit.id}`); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
  });
  Object.assign(ET, { INVASIV: ITEMS });
})(window.ET);
