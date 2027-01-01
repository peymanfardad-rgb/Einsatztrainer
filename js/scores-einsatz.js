/* EinsatzTrainer – Einsatz → „Scores & Schemata“: die eine Seite je Score (Schritt 29 Teil 4).
 * Kriterien antippen wie im Fall, Ergebnis sofort, darunter Bedeutung, Tabellen & Merke aus data/scores.js
 * und ganz unten „Üben“ (Karteikarten des Scores, #/score/karten/<id>). #/score(/zeige/<id>) leitet hierher um. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, route, listHTML } = ET;
  const SCH = window.ET_SCHEMATA || { S: [] }, REF = window.ET_SCORES || [];
  // SINNHAFT (SAA/BPR 2025 S. 83): Übergabe Buchstabe für Buchstabe abhaken – kein Punktwert
  const SINN = { id: 'sinnhaft', name: 'SINNHAFT – Übergabe', kurz: 'Übergabe in der Klinik Schritt für Schritt abhaken', type: 'toggle', check: true,
    items: ((window.ET_HERAN || {}).sinnhaft || []).map((r, i) => ({ k: 's' + i, letter: r[0], l: r[1], d: r[2], pts: 1 })),
    result: (sum, sel, d) => { const miss = d.items.filter(it => !sel[it.k]); return { big: sum ? `${sum}/${d.items.length}` : '–', txt: !sum ? 'Antippen, was du übergeben hast' : miss.length ? 'Fehlt noch: ' + miss.map(it => it.letter + ' ' + it.l).join(', ') : 'Vollständig übergeben', bad: false }; } };
  // Nachschlage-Einträge ohne Rechner (z.B. „Prüfungsfallen & Kollisionsregeln“): nur Inhalt + Üben
  const REFONLY = REF.filter(r => !SCH.S.some(s => (s.ref || s.id) === r.id) && !(ET.WISSEN_SCORES || {})[r.id]).map(r => ({ id: r.id, name: r.name, kurz: r.kurz, ref: r.id, refOnly: true }));
  const def = (id) => id === 'sinnhaft' ? SINN : SCH.S.find(s => s.id === id) || REFONLY.find(s => s.id === id);
  // Ordner wie im Fälle-Tab
  const FOLDERS = [
    { id: 'neuro', name: 'Bewusstsein & Neurologie', icon: '🧠', ids: ['gcsscore', 'befastscore', 'nexus'] },
    { id: 'kreis', name: 'Sepsis & Kreislauf', icon: '❤️', ids: ['qsofa', 'news2', 'si'] },
    { id: 'lae', name: 'Lungenembolie & Thrombose', icon: '🌬️', ids: ['wells', 'spesi', 'wellstvt'] },
    { id: 'geburt', name: 'Geburt', icon: '🤰', ids: ['apgar'] },
    { id: 'uebergabe', name: 'Übergabe', icon: '🗣️', ids: ['sinnhaft'] },
    { id: 'pruef', name: 'Weitere Übersichten', icon: '📋', ids: REFONLY.map(r => r.id), closed: true }
  ].filter(f => f.ids.length);
  const state = {}; // Auswahl je Score (nur für diese Sitzung)
  const refOf = (d) => REF.find(r => r.id === (d.ref || d.id));

  function calcHTML(d) {
    const sel = state[d.id] = state[d.id] || { copd: false }; sel._ok = false;   // Kritik 22, F1: beim Öffnen nie eine alte Entwarnung
    const items = d.id === 'news2' && sel.copd ? d.items.map(it => it.k === 'spo2' ? d.spo2Scale2 : it) : d.items;
    const body = d.check ? items.map(it => `<button type="button" class="scb sinn" data-k="${it.k}"><span class="sl">${esc(it.letter)}</span><span class="st"><b>${esc(it.l)}</b><small>${esc(it.d)}</small></span></button>`).join('')
      : d.type === 'toggle' ? items.map(it => `<button type="button" class="scb" data-k="${it.k}">${esc(it.l)}<small>${it.pts > 0 ? '+' : ''}${String(it.pts).replace('.', ',')}</small></button>`).join('')
      : d.type === 'levels' ? items.map(it => `<div class="sclev"><span>${esc(it.l)}</span><div class="scopts">${it.opts.map((o, i) => `<button type="button" class="scb sm" data-k="${it.k}" data-i="${i}">${esc(o[0])}<small>${o[1]}</small></button>`).join('')}</div></div>`).join('')
      : `<div class="patf"><label class="dinp"><span>Herzfrequenz</span><span class="pin"><input data-v="hf" inputmode="decimal" placeholder="/min"></span></label><label class="dinp"><span>RR systolisch</span><span class="pin"><input data-v="rr" inputmode="decimal" placeholder="mmHg"></span></label></div>`;
    const r = refOf(d);
    return `<div class="scres" data-res><span class="scn">${esc(d.name)}</span><b data-big>–</b><span data-txt></span></div>
      ${d.id === 'news2' ? `<label class="pchk sm"><input type="checkbox" data-copd ${sel.copd ? 'checked' : ''}> Hyperkapnierisiko / COPD (SpO₂-Skala 2)</label>` : ''}
      <div class="scitems">${body}${d.type === 'toggle' && !d.check ? `<button type="button" class="scb scok" data-ok aria-pressed="false">${SCH.okTxt(items, sel)}</button>` : ''}</div>
      <div class="row"><button type="button" class="btn ghost sm" data-reset>Zurücksetzen</button>${d.check ? '<a class="btn ghost sm" href="#/herangehensweise/sinnhaft">Wissen: SINNHAFT mit Erläuterungen →</a>' : ''}</div>
      ${r ? `<details class="dinstr"><summary>Bedeutung, Tabellen & Merke</summary>${ET.scoreFacts(r)}</details>` : ''}
      ${uebenHTML(r)}`;
  }
  // „Üben“ ganz unten (Schritt 29: Nachschlagen zuerst, Üben als zweite Tür): freies Üben der Karteikarten dieses Scores
  function uebenHTML(r) {
    const D = ET.SCORE_DECK, it = r && D && D.learnable.find(x => x.id === r.id); if (!it) return '';
    const [k, n] = D.learnedOf(it);
    return `<section class="df ueben"><h3>Üben</h3><div class="row"><a class="btn primary sm" href="#/score/karten/${r.id}">${esc(r.name)} üben</a><span class="note">${n} Karten · ${k}/${n} gelernt · freies Üben, ändert keine Termine</span></div></section>`;
  }
  function bindCalc(el, d) {
    const sel = state[d.id];
    const items = () => d.id === 'news2' && sel.copd ? d.items.map(it => it.k === 'spo2' ? d.spo2Scale2 : it) : d.items;
    const draw = () => {
      let sum;
      if (d.type === 'input') {
        const hf = parseFloat((el.querySelector('[data-v=hf]').value || '').replace(',', '.')), rr = parseFloat((el.querySelector('[data-v=rr]').value || '').replace(',', '.'));
        sum = hf > 0 && rr > 0 ? Math.round(hf / rr * 100) / 100 : null;
      } else sum = items().reduce((s, it) => s + (d.type === 'toggle' ? (sel[it.k] ? it.pts : 0) : (sel[it.k] != null ? it.opts[sel[it.k]][1] : 0)), 0);
      const okB = el.querySelector('[data-ok]'); if (okB) { okB.textContent = SCH.okTxt(items(), sel); okB.classList.toggle('on', !!sel._ok); okB.setAttribute('aria-pressed', !!sel._ok); }
      $$('.scb[data-k]', el).forEach(b => { const on = b.dataset.i != null ? sel[b.dataset.k] === +b.dataset.i : !!sel[b.dataset.k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      const res = SCH.show(d, items(), sum, sel);
      el.querySelector('[data-big]').textContent = res.big; el.querySelector('[data-txt]').textContent = res.txt;
      const box = el.querySelector('[data-res]'); box.classList.toggle('bad', !!res.bad); box.classList.toggle('good', !res.bad && !res.part && res.big !== '–');   // Kritik 10, F35: Zwischenstand neutral
    };
    { const okB = el.querySelector('[data-ok]'); if (okB) okB.onclick = () => { sel._ok = !sel._ok; draw(); }; }
    $$('.scb[data-k]', el).forEach(b => b.onclick = () => { if (b.dataset.i != null) sel[b.dataset.k] = sel[b.dataset.k] === +b.dataset.i ? null : +b.dataset.i; else sel[b.dataset.k] = !sel[b.dataset.k]; draw(); });
    $$('[data-v]', el).forEach(i => { i.oninput = draw; });
    const cp = el.querySelector('[data-copd]'); if (cp) cp.onchange = () => { sel.copd = cp.checked; delete sel.spo2; fill(el, d); };
    el.querySelector('[data-reset]').onclick = () => { state[d.id] = { copd: false }; fill(el, d); };
    draw();
  }
  function fill(el, d) {
    if (d.refOnly) { const r = refOf(d); el.querySelector('.dbody').innerHTML = el.open ? ET.scoreFacts(r) + uebenHTML(r) : ''; return; }
    el.querySelector('.dbody').innerHTML = el.open ? calcHTML(d) : ''; if (el.open) bindCalc(el, d);
  }

  route(/^\/einsatz-scores(?:\/([\w-]+))?$/, (open) => {
    // #/einsatz-scores/<id>: Rechner-id oder Score-id aus data/scores.js (gcs → gcsscore, befast → befastscore)
    if (open && (ET.WISSEN_SCORES || {})[open]) { location.replace(ET.WISSEN_SCORES[open]); return; }   // z.B. Prüfungsfallen → Tab Wissen
    if (open && !def(open)) open = (SCH.S.find(s => s.ref === open) || {}).id;
    app().innerHTML = `<div class="pagehead"><h1>Scores & Schemata</h1><p>Kriterien antippen. Eine Entwarnung erscheint erst, wenn alles geprüft ist.</p></div>
      <div class="scabcde">${ET.hubRows([['#/herangehensweise/abcde', '☑', '<c>ABCDE nach Notfallart', 'Prüfen, Normwerte, Sofortmaßnahmen – Erwachsen, Kind, Schwanger, Geriatrisch']])}</div>
      <div class="folders" id="scfold">${FOLDERS.map(f => `<details class="panel folder" data-f="${f.id}" ${f.closed && !f.ids.includes(open) ? '' : 'open'}><summary><span class="fic" aria-hidden="true">${ET.ico(f.icon)}</span><h2 class="hb">${esc(f.name)}</h2><span class="note">${f.id === 'uebergabe' ? 'Schema' : f.id === 'pruef' ? f.ids.length + (f.ids.length === 1 ? ' Übersicht' : ' Übersichten') : f.ids.length + ' ' + (f.ids.length === 1 ? 'Score' : 'Scores')}</span></summary>
        <div class="drugs fdrugs">${f.ids.map(def).filter(Boolean).map(d => { const r = refOf(d); return `<details class="panel drug" data-id="${d.id}" id="sc-${d.id}"><summary><h3 class="hb">${esc(d.name)}</h3><span>${esc(r ? r.kurz : d.kurz || (d.id === 'si' ? 'Herzfrequenz / RR systolisch' : ''))}</span></summary><div class="dbody"></div></details>`; }).join('')}</div></details>`).join('')}</div>`;
    app().insertAdjacentHTML('beforeend', (() => { const n = ET.SRS ? ET.SRS.queue((x) => ET.SRS.inDeck(x, 'score')).all.length : 0; return `<section class="panel ueben"><h2 class="sh">Üben</h2><div class="row"><a class="btn sm" href="#/score/karten" id="scoreDeck">Karteikarten Scores & Schemata${n ? ` (${n})` : ''}</a><span class="note">Fällige und neue Karten aller Scores. Ein einzelner Score: im Score ganz unten „üben“.</span></div></section>`; })());
    $$('#scfold details.drug').forEach(el => el.addEventListener('toggle', () => fill(el, def(el.dataset.id))));
    // direkt geöffnet (z.B. #/einsatz-scores/sinnhaft aus der Lernseite)
    const el = open && $('#sc-' + open); if (el) { el.open = true; fill(el, def(open)); setTimeout(() => el.scrollIntoView({ block: 'start' }), 0); }
  });
})(window.ET);
