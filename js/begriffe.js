/* EinsatzTrainer – „Meine Begriffe“ (Fahrplan Schritt 30, ENTSCHIEDEN 06.12.2026): eigenes Glossar auf den Wissen-Seiten, seit 1.176.0 auch im Tab Prüfung.
 * Text auswählen → schwebender Knopf „📝 Notiz“ → Bottom-Sheet (Begriff + Notiz). Eine Notiz je Begriff, markiert auf ALLEN
 * Wissen-Seiten (Wortanfang + beliebige Endung, Groß/klein egal, < 3 Buchstaben nur exakt, längster Treffer gewinnt).
 * Markierung antippen → kleines Info-Fenster am Wort (Bearbeiten / Löschen), schließt bei Tippen woanders oder Scrollen.
 * Übersicht #/wissen/begriffe. Speicher: P.notizen = { <begriff klein>: { t, n, at } } (in et-progress → Sicherung automatisch).
 * Markiert wird per MutationObserver auf #app (auch nach dem Neuzeichnen, z.B. Suche in den Krankheitsbildern) –
 * nie in Links, Knöpfen, Akkordeon-Titeln, Eingabefeldern, Grafiken und Üben-Blöcken. Muss nach js/core.js geladen werden. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, P, save, route, app } = ET;
  P.notizen = P.notizen || {};
  const NOTES = () => (P.notizen = P.notizen || {});
  const keyOf = (t) => String(t).trim().replace(/\s+/g, ' ').toLowerCase();
  const clean = (t) => String(t || '').replace(/\s+/g, ' ').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').slice(0, 60).trim();
  const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');
  const all = () => Object.values(NOTES()).sort((a, b) => a.t.localeCompare(b.t, 'de'));
  const nl2br = (s) => esc(s).replace(/\n/g, '<br>');

  // Seiten mit Markierung: Lernseiten, Krankheitsbilder, Herangehensweise, EKG-Lexikon, Prüfungsfallen, Tab Prüfung mit den offenen Aufgaben (nicht: Hubs, Karteikarten, Übersicht, Prüfungssimulation)
  const ON = [/^\/lernen\/thema\/[\w-]+(\/ls-[\w-]+)?$/, /^\/krankheitsbilder(\/zeige\/[\w-]+)?$/, /^\/herangehensweise(\/[\w-]+){0,2}$/, /^\/ekg\/lex$/, /^\/wissen\/pruefungsfallen$/,
    /^\/pruefung(\/teil\/\w+|\/modul\/[\w-]+|\/lauf|\/ergebnis|\/praxis\/gespraech\/\w+)?$/];
  const path = () => (location.hash || '#/').slice(1) || '/';
  const active = () => ON.some(re => re.test(path()));
  const exam = () => /^\/pruefung/.test(path());
  const SKIP = 'a,button,summary,input,textarea,select,label:not(.fqp),option,svg,canvas,script,style,mark,.ueben,.ubpop,.ubsheet';

  // ---------- Treffer-Regel ----------
  const W = '[\\p{L}\\p{N}]';
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  let RX = null, TERMS = [];
  function build() {
    TERMS = all().map(x => x.t).filter(t => t.length >= 2).sort((a, b) => b.length - a.length);
    RX = TERMS.length ? new RegExp(`(?<!${W})(?:${TERMS.map(t => t.length >= 3 ? `(${reEsc(t)}${W}*)` : `(${reEsc(t)})(?!${W})`).join('|')})`, 'giu') : null;
  }
  function markIn(root) {
    if (!RX || !root) return 0;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => !n.nodeValue.trim() || !n.parentElement || n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    let hits = 0;
    nodes.forEach(tn => {
      const s = tn.nodeValue; let m, last = 0; const frag = document.createDocumentFragment();
      RX.lastIndex = 0;
      while ((m = RX.exec(s))) {
        const gi = m.findIndex((g, i) => i > 0 && g !== undefined);
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const mk = document.createElement('mark');
        mk.className = 'ub'; mk.dataset.k = keyOf(TERMS[gi - 1]); mk.tabIndex = 0; mk.setAttribute('role', 'button'); mk.textContent = m[0];
        frag.appendChild(mk); last = m.index + m[0].length; hits++;
      }
      if (last) { if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last))); tn.parentNode.replaceChild(frag, tn); }
    });
    return hits;
  }
  // MutationObserver: jede neue Seite / jedes Neuzeichnen markieren (während des Markierens abgeschaltet → keine Schleife)
  const obs = new MutationObserver((ms) => { if (ms.some(m => m.target.id !== 'clk')) run(); });   // die Prüfungsuhr (#clk) tickt jede Sekunde – kein Grund, neu zu markieren
  const watch = () => { const el = app(); if (el) obs.observe(el, { childList: true, subtree: true }); };
  function run() {
    obs.disconnect();
    if (active()) { markIn(app()); addBtn(); }
    watch();
  }
  // Kritik 10, F36: sichtbarer Einstieg statt nur der versteckten Geste (Wort markieren → „Notiz“)
  function addBtn() {
    const el = app(), ph = el && el.querySelector('.pagehead'); if (!ph || el.querySelector('.ubadd')) return;   // Kritik 13, F18: Knopf am Seitenende (Meta-Aktion, nicht vor dem Inhalt)
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn ghost sm ubadd'; b.textContent = '+ Eigene Notiz zu einem Begriff';   // Kritik 12, F20: Zweck im Namen
    b.title = 'Tipp: Wort auf der Seite markieren, dann „Notiz“ tippen';
    b.onclick = () => openSheet('');
    const row = document.createElement('p'); row.className = 'ubaddrow'; row.append(b);
    if (exam()) {   // 1.176.0: im Tab Prüfung mit Hinweis auf die Geste; Weg zur Übersicht nur, wenn keine Übung läuft
      const n = Object.keys(NOTES()).length;
      if (n && path() !== '/pruefung/lauf') { const a = document.createElement('a'); a.className = 'btn ghost sm'; a.href = '#/wissen/begriffe'; a.textContent = `Meine Begriffe (${n})`; row.append(a); }
      const h = document.createElement('span'); h.className = 'note'; h.textContent = 'Fachwort unklar? Wort markieren (am Handy gedrückt halten), dann „Notiz“ tippen.'; row.append(h);
    }
    el.append(row);
  }
  // Begriffe geändert → alle Markierungen neu
  function remark() {
    obs.disconnect();
    const el = app();
    if (el) { el.querySelectorAll('mark.ub').forEach(m => m.replaceWith(document.createTextNode(m.textContent))); el.normalize(); el.querySelectorAll('.ubaddrow').forEach(x => x.remove()); }
    build(); run();
  }
  function changed() { save(); hidePop(); if (path() === '/wissen/begriffe') ET.render(); else remark(); }

  // ---------- Knopf „📝 Notiz“ an der Auswahl ----------
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'ubfab'; fab.id = 'ubfab'; fab.textContent = 'Notiz'; fab.hidden = true;
  let selTxt = '', selKey = '', selT = 0;
  const hideFab = () => { fab.hidden = true; };
  function checkSel() {
    const s = window.getSelection(), txt = s && !s.isCollapsed && s.rangeCount ? s.toString().replace(/\s+/g, ' ').trim() : '';
    if (!txt || txt.length < 2 || !active() || document.querySelector('dialog.ubsheet[open]')) return hideFab();   // nur ein offenes Notiz-Fenster blockiert (das geschlossene bleibt im DOM)
    const r = s.getRangeAt(0), c = r.commonAncestorContainer, host = c.nodeType === 1 ? c : c.parentElement;
    if (!host || !app().contains(host) || host.closest('input,textarea,a,button,summary')) return hideFab();
    const mk = host.closest('mark.ub'); selKey = mk ? mk.dataset.k : '';   // markiertes Wort ausgewählt → dessen Notiz bearbeiten
    selTxt = txt;
    const rect = r.getBoundingClientRect();
    fab.hidden = false;
    const w = fab.offsetWidth || 100, top = rect.bottom + 30 > innerHeight - 60 ? Math.max(8, rect.top - 52) : rect.bottom + 30;
    fab.style.top = top + 'px';
    fab.style.left = Math.max(8, Math.min(innerWidth - w - 8, rect.left + rect.width / 2 - w / 2)) + 'px';
  }
  document.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(checkSel, 180); });
  fab.addEventListener('pointerdown', (e) => e.preventDefault());   // Auswahl bleibt erhalten
  fab.addEventListener('mousedown', (e) => e.preventDefault());
  fab.onclick = () => {
    const t = selKey && NOTES()[selKey] ? NOTES()[selKey].t : clean(selTxt);
    hideFab(); const s = window.getSelection(); if (s) s.removeAllRanges();
    openSheet(t);
  };

  // ---------- Bottom-Sheet: anlegen / bearbeiten ----------
  function openSheet(term) {
    hidePop(); hideFab();
    const ex = term ? NOTES()[keyOf(term)] : null, origKey = ex ? keyOf(ex.t) : null;
    const d = document.createElement('dialog'); d.className = 'dlg ubsheet'; d.id = 'ubsheet';
    d.innerHTML = `<form method="dialog"><h3>${ex ? 'Notiz bearbeiten' : 'Neue Notiz'}</h3>
      <label class="ubf">Begriff<input id="ubT" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(ex ? ex.t : term || '')}"></label>
      <label class="ubf">Notiz<textarea id="ubN" rows="4" maxlength="500" placeholder="Erklärung oder Definition …">${esc(ex ? ex.n : '')}</textarea></label>
      <p class="note" id="ubMsg">${ex || Object.keys(NOTES()).length ? '' : 'Deine eigene Erklärung zu einem Fachwort. Das Wort wird danach auf den Wissen-Seiten und im Tab Prüfung markiert – antippen zeigt deine Notiz. '}Gilt auch mit Endungen („Katecholamin“ findet „Katecholamine“).</p>
      <div class="row end"><button type="button" class="btn ghost" id="ubX">Abbrechen</button><button type="submit" class="btn primary" id="ubOk">Speichern</button></div></form>`;
    document.body.appendChild(d); d.showModal();
    const T = d.querySelector('#ubT'), N = d.querySelector('#ubN'), msg = d.querySelector('#ubMsg');
    (term ? N : T).focus();
    d.querySelector('#ubOk').onclick = (e) => {
      e.preventDefault();
      const t = clean(T.value), n = N.value.trim(), k = keyOf(t);
      if (t.length < 2) { msg.textContent = 'Der Begriff braucht mindestens 2 Zeichen.'; T.focus(); return; }
      if (!n) { msg.textContent = 'Bitte eine Notiz eingeben.'; N.focus(); return; }
      if (k !== origKey && NOTES()[k] && !window.confirm(`Zu „${NOTES()[k].t}“ gibt es schon eine Notiz. Ersetzen?`)) return;
      if (origKey && origKey !== k) delete NOTES()[origKey];
      NOTES()[k] = { t, n: n.slice(0, 500), at: Date.now() };
      d.close(); changed();
    };
    d.querySelector('#ubX').onclick = () => d.close();
    d.onclick = (e) => { if (e.target === d) d.close(); };
    d.onclose = () => d.remove();
  }
  function del(k) {
    const it = NOTES()[k]; if (!it) return;
    if (!window.confirm(`Notiz zu „${it.t}“ löschen?`)) return;
    delete NOTES()[k]; changed();
  }

  // ---------- Info-Fenster am Wort ----------
  const pop = document.createElement('div');
  pop.className = 'ubpop'; pop.id = 'ubpop'; pop.hidden = true; pop.setAttribute('role', 'dialog');
  function hidePop() { pop.hidden = true; }
  function showPop(mk) {
    const k = mk.dataset.k, it = NOTES()[k]; if (!it) return;
    pop.innerHTML = `<b>${esc(it.t)}</b><p>${nl2br(it.n)}</p>
      <div class="row end"><button type="button" class="btn sm ghost" data-e>Bearbeiten</button><button type="button" class="btn sm ghost" data-d>Löschen</button></div>`;
    pop.querySelector('[data-e]').onclick = () => openSheet(it.t);
    pop.querySelector('[data-d]').onclick = () => del(k);
    pop.hidden = false;
    const r = mk.getBoundingClientRect(), h = pop.offsetHeight, w = pop.offsetWidth;
    let top = r.bottom + 6; if (top + h > innerHeight - 8 && r.top - h - 6 > 8) top = r.top - h - 6;
    pop.style.top = Math.max(8, top) + 'px';
    pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px';
  }
  document.addEventListener('click', (e) => {
    const mk = e.target.closest && e.target.closest('mark.ub');
    // Kernpunkte im Tab Prüfung sind Ankreuzfelder: Wort markieren hakt nicht an
    if (active() && e.target.closest && e.target.closest('.fqp') && !e.target.matches('input')) { const s = window.getSelection(); if (s && !s.isCollapsed) { e.preventDefault(); return; } }
    if (mk && app().contains(mk)) { const s = window.getSelection(); if (s && !s.isCollapsed) return; e.preventDefault(); showPop(mk); return; }
    if (!pop.hidden && !pop.contains(e.target)) hidePop();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hidePop();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('mark.ub')) { e.preventDefault(); showPop(e.target); }
  });
  window.addEventListener('scroll', () => { hidePop(); if (!fab.hidden) { clearTimeout(selT); selT = setTimeout(checkSel, 120); } }, { passive: true, capture: true });
  window.addEventListener('resize', hidePop);
  window.addEventListener('hashchange', () => { hidePop(); hideFab(); });

  // ---------- Übersicht ----------
  route(/^\/wissen\/begriffe$/, () => {
    app().innerHTML = `<div class="pagehead"><h1>Meine Begriffe</h1><p>Deine eigenen Erklärungen. Auf den Wissen-Seiten (Lernseiten, Krankheitsbilder, Herangehensweise, Prüfungsfallen, EKG-Lexikon) und in den Aufgaben im Tab Prüfung ist jeder Begriff markiert – antippen zeigt die Notiz. Neuer Begriff: Wort markieren, dann „Notiz“ tippen.</p></div>
      <div class="row"><input class="search" id="ubq" type="search" placeholder="Begriffe durchsuchen" aria-label="Begriffe durchsuchen"><button type="button" class="btn primary" id="ubAdd">+ Begriff hinzufügen</button></div>
      <div id="ubl"></div>`;
    const draw = () => {
      const q = fold($('#ubq').value.trim()), xs = all().filter(x => !q || fold(x.t + ' ' + x.n).includes(q));
      $('#ubl').innerHTML = xs.length ? `<ul class="ublist">${xs.map((x, i) => `<li class="panel"><b>${esc(x.t)}</b><p>${nl2br(x.n)}</p>
          <div class="row"><button type="button" class="btn sm" data-e="${i}">Bearbeiten</button><button type="button" class="btn sm ghost" data-d="${i}">Löschen</button></div></li>`).join('')}</ul>`
        : `<p class="empty">${all().length ? 'Nichts gefunden.' : 'Noch keine Begriffe. Wähle auf einer Wissen-Seite oder in einer Prüfungsaufgabe ein Wort aus und tippe auf „Notiz“ – oder füge oben einen Begriff hinzu.'}</p>`;
      // Schritt 33: eigene Notizen zu Medikamenten (bearbeiten im Medikament, Tab Einsatz)
      const dn = Object.entries(P.drugNotes || {}).map(([id, x]) => ({ id, n: x.n || '', name: (ET.DRUGS.find(d => d.id === id) || {}).name }))
        .filter(x => x.name && x.n && (!q || fold(x.name + ' ' + x.n).includes(q))).sort((a, b) => a.name.localeCompare(b.name, 'de'));
      if (dn.length) $('#ubl').insertAdjacentHTML('beforeend', `<h2 class="ubh">Notizen zu Medikamenten</h2><ul class="ublist">${dn.map(x => `<li class="panel"><b>${esc(x.name)}</b><p>${nl2br(x.n)}</p>
          <div class="row"><a class="btn sm" href="#/einsatz/${x.id}">Im Medikament bearbeiten</a></div></li>`).join('')}</ul>`);
      $('#ubl').querySelectorAll('[data-e]').forEach(b => { b.onclick = () => openSheet(xs[+b.dataset.e].t); });
      $('#ubl').querySelectorAll('[data-d]').forEach(b => { b.onclick = () => del(keyOf(xs[+b.dataset.d].t)); });
    };
    $('#ubq').oninput = draw; $('#ubAdd').onclick = () => openSheet('');
    if (!ET.keepSearch($('#ubq'), draw)) draw();   // Schritt 36.1: Begriff bleibt
  });

  document.addEventListener('DOMContentLoaded', () => { document.body.append(fab, pop); });
  if (document.body) document.body.append(fab, pop);
  build(); watch();
  ET.begriffe = { count: () => Object.keys(NOTES()).length, build, markIn, remark, openSheet, keyOf };
})(window.ET);
