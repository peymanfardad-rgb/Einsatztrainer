/* EinsatzTrainer – Kern: Hilfsfunktionen, Speicher, Router und gemeinsame Bausteine */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');   // **fett** im Lerntext
  const pad2 = (n) => String(n).padStart(2, '0');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const app = () => $('#app');
  const EKG = window.ET_EKG;
  const CASES = window.ET_CASES, ACTIONS = window.ET_ACTIONS, GROUPS = window.ET_GROUPS, TARGETS = window.ET_TARGETS, DRUGS = window.ET_DRUGS;
  const ACT = Object.fromEntries(ACTIONS.map(a => [a.id, a]));
  const LVL = ['', 'leicht', 'mittel', 'schwer'];

  // ---------------- Speicher (nur auf diesem Gerät) ----------------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* voll oder gesperrt */ } }
  };
  const P = store.get('et-progress', null) || { best: {}, runs: [], ekg: {} };
  P.best = P.best || {}; P.runs = P.runs || []; P.ekg = P.ekg || {}; P.cpr = P.cpr || {}; P.cprRuns = P.cprRuns || []; P.exams = P.exams || [];
  // jedes Speichern = Aktivität an diesem Tag (für die Lernserie in js/gamify.js)
  // save(false): nur speichern, ohne den Tag als Lerntag zu zählen (Einstellungen, Abzeichen, Hinweise schließen)
  const save = (learn = true) => {
    if (learn) { const d = new Date(), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      P.days = P.days || {}; P.days[k] = (P.days[k] || 0) + 1;
      const ks = Object.keys(P.days); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(x => delete P.days[x]); }
    store.set('et-progress', P);
  };
  // Angefangene Übungsrunden (Quiz, Fachwissen-Quiz, Szenario, EKG, Skill; Kritik 19, F5): P.runde[<Adresse ohne „#/“>] = { at, t: Titel, d: Stand, ic: Symbol, …Daten }.
  // Höchstens 6, nach 7 Tagen verworfen. Fall, Klausur, Schnelltest und Sichtung haben eigene Zwischenstände.
  const runden = () => { const r = P.runde = P.runde || {}; Object.keys(r).forEach(k => { if (!(Date.now() - r[k].at < 7 * 864e5)) delete r[k]; }); return r; };
  const nachAlter = (r) => Object.keys(r).sort((a, b) => r[b].at - r[a].at);
  const runde = {
    get: (k) => runden()[k] || null,
    set(k, o) { const r = runden(); r[k] = { ...o, at: Date.now() }; nachAlter(r).slice(6).forEach(x => delete r[x]); save(false); },
    del(k) { if ((P.runde || {})[k]) { delete P.runde[k]; save(false); } },
    neueste() { const r = runden(), k = nachAlter(r)[0]; return k ? { ...r[k], h: '#/' + k } : null; },
    hinweis: (t) => `<p class="note rweiter"><span>${t}</span><button type="button" class="btn sm" id="rneu">Neu beginnen</button></p>`
  };
  // „Heute erledigt“ für Übungen ohne eigenen Zeitstempel (EKG-Runde, Skill, Sichtung); vor save() aufrufen (F23)
  const zaehle = (art) => { const k = new Date().toDateString(); if (!P.heute || P.heute.k !== k) P.heute = { k }; P.heute[art] = (P.heute[art] || 0) + 1; };
  const SET = store.get('et-settings', { theme: 'auto', beep: false });
  function applyTheme() { if (SET.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = SET.theme; }
  applyTheme();

  // ---------------- Router ----------------
  let cleanup = null;
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  // Schritt 36.1: Suchfelder merken sich den Begriff, solange die App offen ist (sessionStorage). Beim Zurückkehren kommen
  // Begriff, Trefferliste und Scrollposition wieder. Gespeichert wird beim Verlassen der Seite (auch nach × / Esc / „Meintest du“).
  let searches = [], searchBack = false, revisit = false;   // revisit: Eintrag schon besucht (Zurück / Vor / Neuladen) – Kritik 11, F4
  // Art des Seitenwechsels über die Navigation API (Chrome / Edge / Android): „push“ = Tab oder Link → leeres Suchfeld, „traverse“ = Zurück / Vor.
  // Ohne Navigation API (ältere Browser) bleibt es beim Wiederherstellen wie vor Kritik 11. Kein replaceState je Seite: Chromium sperrt den Verlauf nach ~200 Änderungen in 10 s.
  const NAV = window.navigation && typeof window.navigation.addEventListener === 'function' ? window.navigation : null;
  let navType = NAV && NAV.activation && NAV.activation.navigationType || 'push';
  if (NAV) NAV.addEventListener('navigate', (e) => { navType = e.navigationType; });
  const SKEY = (k) => 'etq:' + k;
  // pre = Begriff, den die Seite beim Direktsprung selbst gesetzt hat: unverändert → nichts speichern (die Liste soll später nicht gefiltert aufgehen)
  const saveSearches = () => { searches.forEach(([inp, k, pre]) => { try { const v = inp.value.trim(); if (pre != null && v === pre) return; v ? sessionStorage.setItem(SKEY(k), v) : sessionStorage.removeItem(SKEY(k)); } catch (e) { /* privat-Modus */ } }); };
  // keepSearch(Eingabefeld, Zeichnen, { key: Speichername (Standard: id des Feldes), skip: true = Seite setzt selbst einen Begriff (Direktsprung) })
  const keepSearch = (inp, draw, o = {}) => {
    if (!inp) return false;
    const k = o.key || inp.id;
    searches.push([inp, k, o.skip ? inp.value.trim() : null]);
    inp.addEventListener('focus', () => { if (inp.value) setTimeout(() => { if (document.activeElement === inp) inp.select(); }, 0); });   // Antippen markiert, Tippen ersetzt
    // Kritik 12, F4: Sprung aus der Suche des anderen Tabs („Im Tab Einsatz: 3 Treffer“) bringt den Begriff mit
    if (ET.xSearch && ET.xSearch.k === k) { inp.value = ET.xSearch.q; ET.xSearch = null; draw(); return true; }
    if (o.skip || inp.value || !revisit) return false;   // neuer Seitenaufruf (Tab, Link) = leeres Suchfeld
    let v = ''; try { v = sessionStorage.getItem(SKEY(k)) || ''; } catch (e) { /* privat-Modus */ }
    if (!v) return false;
    inp.value = v; draw(); searchBack = true;
    return true;
  };
  window.addEventListener('pagehide', saveSearches);
  // Kritik 14, F24: gestapelte Tabellen (td display:block, Kopf nur visuell versteckt) behalten ihre Tabellen-Semantik –
  // explizite ARIA-Rollen an jeder .stbl (bei normaler Darstellung gleich den impliziten Rollen)
  const tblRoles = (root) => root && root.querySelectorAll && root.querySelectorAll('table.stbl:not([role])').forEach(t => {
    t.setAttribute('role', 'table'); t.querySelectorAll('thead,tbody').forEach(g => g.setAttribute('role', 'rowgroup'));
    t.querySelectorAll('tr').forEach(r => r.setAttribute('role', 'row')); t.querySelectorAll('th').forEach(h => h.setAttribute('role', 'columnheader'));
    t.querySelectorAll('td').forEach(d => d.setAttribute('role', 'cell'));
  });
  const tblObs = () => { tblRoles(document.body); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) tblRoles(n.matches('table') ? n.parentNode : n); }))).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) tblObs(); else document.addEventListener('DOMContentLoaded', tblObs);
  let drawn = null;   // zuletzt gezeichnete Adresse
  function render() {
    saveSearches(); searches = []; searchBack = false;
    revisit = !NAV || navType === 'traverse' || navType === 'reload';   // Zurück / Vor / Neuladen → Suchbegriff wiederherstellen
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    const path = (location.hash || '#/').slice(1) || '/';
    // Kritik 16, F55: dieselbe Seite neu gezeichnet (z. B. „Speichern“) → Fokus zurück auf denselben Knopf, sonst auf die Überschrift
    const fa = document.activeElement, fid = drawn === path && fa && fa !== document.body && $('#app') && $('#app').contains(fa) ? fa.id || ' ' : ''; drawn = path;
    if (fid) requestAnimationFrame(() => { if (document.activeElement !== document.body) return; const n = document.getElementById(fid); if (n && n.matches('button,a,select,summary')) n.focus({ preventScroll: true }); if (document.activeElement === document.body) focusPage(); });
    // Abzeichen / Level zuerst prüfen, damit die Seite schon den neuen Stand zeigt
    if (ET.gameCheck) ET.gameCheck();
    for (const [re, fn] of routes) { const m = path.match(re); if (m) { const tb = tabFor(path); if (tb) curTab = tb; if (/^\/pruefung(\/(teil|modul|bericht)\/[\w-]+|\/(plan|ergebnis|simulation|praxis(\/bericht\/\d+)?))?$/.test(path)) ET.prOrt = path; fn(...m.slice(1).map(decodeURIComponent)); crumb(path); if (!PROFIL.some(p => path.startsWith(p))) lastMain = path; navState(path); requestAnimationFrame(() => setTitle()); if (ET.updateGapBadge) ET.updateGapBadge(); if (ET.updateSrsBadge) ET.updateSrsBadge(); return; } }
    location.hash = '#/';
  }
  // 5 Tabs (Schritt 29; „Prüfung“ seit 1.165.0): „tun“ = Training, „lesen“ = Wissen, „im Einsatz nachschlagen“ = Einsatz, „wiederholen“ = Heute.
  // Pfad → Tab: der längste passende Anfang gewinnt (/ekg = Training, /ekg/lex = Wissen; /reanimation = Einsatz, /reanimation/megacode = Training).
  const TABS = [
    { id: 'heute', href: '#/', name: 'Heute', hub: '/', paths: ['/luecken'] },
    { id: 'training', href: '#/training', name: 'Training', hub: '/training', paths: ['/faelle', '/fall/', '/fallquiz', '/reanimation/megacode', '/ekg', '/skills', '/sichtung', '/lernen/quiz', '/klinische-bilder'] },
    { id: 'wissen', href: '#/wissen', name: 'Wissen', hub: '/wissen', paths: ['/karten', '/themenfelder', '/lernen/thema', '/lernen/karten', '/krankheitsbilder', '/herangehensweise', '/ekg/lex'] },
    { id: 'pruefung', href: '#/pruefung', name: 'Prüfung', hub: '/pruefung', paths: ['/pruefung/'] },
    { id: 'einsatz', href: '#/einsatz-ordner', name: 'Einsatz', hub: '/einsatz-ordner', paths: ['/einsatz', '/invasiv', '/reanimation', '/leitsymptome', '/score', '/medikamente'] }
  ];
  const PROFIL = ['/profil', '/lernstand', '/erfolge', '/anleitung'];   // Profil (Chip oben, kein Tab) – Rücksprung nach Heute
  function tabOf(path) {
    let best = null, len = -1;
    for (const t of TABS) {
      if (path === t.hub) return t;
      for (const p of [t.hub, ...t.paths]) if (p !== '/' && path.startsWith(p) && p.length > len) { best = t; len = p.length; }
    }
    return best;
  }
  // Kritik 9, F3: Seiten, die aus zwei Tabs erreichbar sind, behalten den Tab, aus dem man kam (sonst Standard nach tabOf)
  const SHARED = [['/lernen/quiz', ['training', 'wissen', 'pruefung']], ['/lernen/thema', ['wissen', 'pruefung']], ['/lernen/karten', ['wissen', 'pruefung']], ['/szenario', ['training', 'pruefung']], ['/karten', ['heute', 'wissen']], ['/luecken', ['heute', 'wissen']], ['/herangehensweise/abcde', ['wissen', 'einsatz']], ['/wissen/begriffe', ['wissen', 'pruefung']]];   // Schritt 36.2: <c>ABCDE auch aus Einsatz → Scores & Schemata
  let curTab = null;
  function tabFor(path) {
    const sh = SHARED.find(([p]) => path === p || path.startsWith(p + '/'));
    return sh && curTab && sh[1].includes(curTab.id) ? curTab : tabOf(path);
  }
  // kleiner Rücksprung „← Tab“ oben – nicht auf Hubs, nicht im laufenden Fall und nicht, wenn die Seite schon einen Zurück-Knopf hat
  let lastMain = null;   // Kritik 8, F15: letzte Seite außerhalb von Profil / Anleitung
  function crumb(path) {
    const t = tabFor(path), profil = PROFIL.some(p => path.startsWith(p));
    const parent = /^\/herangehensweise\/abcde/.test(path) && t && t.id === 'einsatz' ? ['#/einsatz-scores', 'Scores & Schemata']
      : /^\/herangehensweise\/./.test(path) ? ['#/herangehensweise', 'Herangehensweise']
      : profil ? (lastMain ? ['#' + lastMain, 'Zurück'] : ['#/', 'Heute']) : t && path !== t.hub && !/^\/fall\//.test(path) ? [t.href, t.name] : null;
    if (!parent) return;
    const el = app(); if (!el || el.querySelector('.crumb, .pagehead > a.btn.ghost:first-child, .playbar > a.btn.ghost:first-child')) return;   // Kritik 12, F10: Spieler-Leiste hat ihren eigenen Zurück-Pfeil
    el.insertAdjacentHTML('afterbegin', `<a class="crumb" href="${parent[0]}">← ${parent[1]}</a>`);
  }
  function navState(path) {
    const t = tabFor(path);
    $$('[data-tab]').forEach(a => a.classList.toggle('on', !!t && a.dataset.tab === t.id));
    const gc = document.getElementById('gchip'); if (gc) { if (PROFIL.some(p => path.startsWith(p))) gc.setAttribute('aria-current', 'page'); else gc.removeAttribute('aria-current'); }   // Kritik 13, F15
    document.body.classList.toggle('playing', !document.querySelector('#app > .keinfall') && /^\/(fall\/(?![\w-]+\/auswertung)|reanimation\/megacode\/|sichtung\/(\w+\/(lernen|pruefung)$|einsatz\/\w+\/lauf$)|pruefung\/(quiz|lauf|praxis\/gespraech\/\w+)$)/.test(path));   // Kritik 10, F17: auch Megacode und schriftliche Prüfung ohne Tab-Leiste
    document.body.classList.toggle('footfull', /^\/(profil|anleitung|einsatz)/.test(path));   // ausführliche Fußzeile nur hier (Impeccable Kritik 6, F24)
    document.body.classList.toggle('lookup', !!t && t.id === 'einsatz');
    document.body.classList.toggle('read', /^\/(lernen\/thema|herangehensweise|krankheitsbilder|wissen\/pruefungsfallen|anleitung)/.test(path));   // Lese-Seiten: Zeilenlänge ~75 Zeichen
    document.body.classList.toggle('wide', /^\/(fall\/|reanimation\/megacode\/|pruefung\/bericht)/.test(path));   // Seiten mit Spalten-Layout behalten die volle Breite (Impeccable F16)
    const look = lookupHref(path); if (look) noteRecent(look);
  }
  // „Zuletzt“ im Tab Einsatz (Impeccable Kritik 2, F16): zuletzt geöffnete Medikamente, Scores, Algorithmen, invasive Maßnahmen (nur auf dem Gerät, im Backup)
  function lookupHref(path, id) {
    const m = /^\/(einsatz|einsatz-scores|invasiv)\/([\w-]+)/.exec(path) || /^\/(reanimation|leitsymptome)\/zeige\/([\w-]+)/.exec(path)
      || (id && /^\/(einsatz-scores|einsatz|invasiv|reanimation|leitsymptome)(\/|$)/.exec(path));
    if (!m) return null;
    const kind = m[1], key = id || m[2];
    if (!key || key === 'medikamente' || key === 'megacode') return null;
    return kind === 'reanimation' || kind === 'leitsymptome' ? `#/${kind}/zeige/${key}` : `#/${kind}/${key}`;
  }
  function noteRecent(h) { P.recent = [h, ...(P.recent || []).filter(x => x !== h)].slice(0, 8); save(false); }   // Nachschlage-Verlauf zählt nicht als Lerntag
  // Eintrag in einer Nachschlage-Liste aufgeklappt – nur nach echter Eingabe (beim Neuzeichnen geöffnete Einträge zählen nicht)
  let lastInput = 0;
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => { lastInput = Date.now(); }, true));
  document.addEventListener('toggle', (e) => {
    const d = e.target;
    if (!d.open || Date.now() - lastInput > 1500 || !d.matches || !d.matches('details.panel.drug[data-id]') || !document.body.classList.contains('lookup')) return;
    const h = lookupHref(location.hash.slice(1), d.dataset.id); if (h) noteRecent(h);
  }, true);
  // Hub-Seiten (Training, Wissen, Einsatz): Gruppen mit kompakten Listenzeilen statt Kachelraster
  // row: [href, icon, Titel, Untertitel, badge ('srs' | 'gap' | ''), extra Klasse ('hl' = hervorgehoben)]
  // Linien-Icons statt Emoji (Impeccable Kritik 3, F7): ein Stil wie die Tableiste, auf jedem Gerät gleich.
  // Die Daten behalten ihr Emoji als Schlüssel; ico() zeichnet daraus das SVG. Teile: Pfad | c:cx,cy,r | r:x,y,w,h,rx
  const ICO = {
    '❤': 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
    '💓': 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z|M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3',
    '🌬': 'M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2|M9.6 4.6A2 2 0 1 1 11 8H2|M12.6 19.4A2 2 0 1 0 14 16H2',
    '💨': 'M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2|M9.6 4.6A2 2 0 1 1 11 8H2|M12.6 19.4A2 2 0 1 0 14 16H2',
    '🫁': 'M12 3v8|M12 9c-1-1.2-2.6-2-4-2-2.2 0-3.5 2.4-3.5 6v4c0 1.6 1 2.5 2.3 2.5C9 19.5 12 18 12 14|M12 9c1-1.2 2.6-2 4-2 2.2 0 3.5 2.4 3.5 6v4c0 1.6-1 2.5-2.3 2.5C15 19.5 12 18 12 14',
    '🧠': 'M12 5a3 3 0 0 0-5.8-1A3 3 0 0 0 4 9a3 3 0 0 0 0 6 3 3 0 0 0 3 4 3 3 0 0 0 5 1Z|M12 5a3 3 0 0 1 5.8-1A3 3 0 0 1 20 9a3 3 0 0 1 0 6 3 3 0 0 1-3 4 3 3 0 0 1-5 1Z|M12 5v15',
    '🩸': 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 3c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7Z',
    '🦠': 'c:12,12,5|M12 2v3|M12 19v3|M2 12h3|M19 12h3|M4.9 4.9 7 7|M17 17l2.1 2.1|M4.9 19.1 7 17|M17 7l2.1-2.1',
    '☠': 'M12 3a8 8 0 0 0-5 14.2V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2.8A8 8 0 0 0 12 3Z|c:9,12,1.5|c:15,12,1.5|M12 17v4',
    '🩺': 'M5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1|M8 15v1a6 6 0 0 0 12 0v-4|c:20,10,2',
    '🤰': 'c:11,4.5,2.5|M9 9h3a5 5 0 0 1 5 5 3 3 0 0 1-3 3h-2v4|M9 9v12',
    '🧸': 'c:12,13,7|c:6.5,6,2|c:17.5,6,2|M9.5 12h.01|M14.5 12h.01|M10 16c1.2.8 2.8.8 4 0',
    '🎈': 'M12 16c-3 0-6-3.6-6-7.5a6 6 0 0 1 12 0C18 12.4 15 16 12 16Z|M12 16l-1 2h2l-1-2|M12 18c0 2 1.5 2.5 1 4',
    '🚑': 'M10 10H6|M8 8v4|M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2|M19 18h2a1 1 0 0 0 1-1v-3.3a1 1 0 0 0-.7-.9l-1.9-.7a1 1 0 0 1-.6-.5l-1.5-3a1 1 0 0 0-.9-.6H14|M9 18h6|c:7,18,2|c:17,18,2',
    '🔥': 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3 0 1.4 1.1 2.5 2.5 2.5Z',
    '☀': 'c:12,12,4|M12 2v2|M12 20v2|M4.9 4.9l1.4 1.4|M17.7 17.7l1.4 1.4|M2 12h2|M20 12h2|M6.3 17.7l-1.4 1.4|M19.1 4.9l-1.4 1.4',
    '💊': 'M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z|M8.5 8.5l7 7',
    '💉': 'M18 2l4 4|M17 7l3-3|M19 9L8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5|M9 11l4 4|M5 19l-3 3|M14 4l6 6',
    '⚡': 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
    '📋': 'r:8,2,8,4,1|M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|M9 12h6|M9 16h4',
    '📝': 'r:8,2,8,4,1|M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|M9 14l2 2 4-4',
    '🗣': 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z|M8 9h8|M8 13h5',
    '🧭': 'c:12,12,10|M16.2 7.8l-1.8 5.4-5.4 1.8 1.8-5.4Z',
    '🦺': 'M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z',
    '🦴': 'M17 10c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-7 7c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5Z',
    '🦵': 'M10 2v8l-2 6v6|M14 2v8l1 6-1 6|M8 22h7',
    '🔤': 'M4 7V4h16v3|M9 20h6|M12 4v16',
    '☑': 'M3 5.5l1.5 1.5L7.5 4|M3 12l1.5 1.5 3-3|M3 18.5 4.5 20l3-3|M11 6h10|M11 12h10|M11 18h10',   // Kritik 11, F19: Prüfliste für <c>ABCDE statt Schrift-Symbol
    '🔁': 'M17 2l4 4-4 4|M3 11v-1a4 4 0 0 1 4-4h14|M7 22l-4-4 4-4|M21 13v1a4 4 0 0 1-4 4H3',
    '📲': 'r:5,2,14,20,2|M12 18h.01',
    '📞': 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z',
    '📖': 'M12 7v14|M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z',
    '💾': 'M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z|M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7|M7 3v4a1 1 0 0 0 1 1h7',
    '🎯': 'c:12,12,10|c:12,12,6|c:12,12,2',
    '⚠': 'M21.7 18l-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z|M12 9v4|M12 17h.01',
    '🧮': 'r:4,2,16,20,2|M8 6h8|M8 10h.01|M12 10h.01|M16 10h.01|M8 14h.01|M12 14h.01|M16 14h.01|M8 18h.01|M12 18h4',
    '📈': 'M22 12h-4l-3 9L9 3l-3 9H2',
    '🃏': 'r:3,7,13,14,2|M8 3h11a2 2 0 0 1 2 2v12',
    '🗣': 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z|M8 8h8|M8 12h5',   // mündliche Prüfung
    '✅': 'c:12,12,10|M8 12.5l2.7 2.7L16 9.5',   // Lernplan: erledigt
    '🔎': 'c:11,11,8|M21 21l-4.3-4.3',
    '📚': 'M16 6l4 14|M12 6v14|M8 8v12|M4 4v16',
    '🎓': 'M21.4 10.9a1 1 0 0 0 0-1.8l-8.6-3.9a2 2 0 0 0-1.6 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0Z|M22 10v6|M6 12.5V16a6 3 0 0 0 12 0v-3.5',
    '🧩': 'M15.4 4.4a1 1 0 0 0 1.7-.5 2.5 2.5 0 1 1 3 3 1 1 0 0 0-.5 1.7l1.7 1.7a2.4 2.4 0 0 1 0 3.4l-1.6 1.6a1 1 0 0 1-1.7-.5 2.5 2.5 0 1 0-3.2 3.2 1 1 0 0 1 .5 1.7l-1.6 1.6a2.4 2.4 0 0 1-3.4 0l-1.7-1.7a1 1 0 0 0-1.7.5 2.5 2.5 0 1 1-3-3 1 1 0 0 0 .5-1.7l-1.7-1.7a2.4 2.4 0 0 1 0-3.4l1.6-1.6a1 1 0 0 1 1.7.5 2.5 2.5 0 1 0 3.2-3.2 1 1 0 0 1-.5-1.7l1.6-1.6a2.4 2.4 0 0 1 3.4 0Z',
    '🖐': 'M18 11V6a2 2 0 0 0-4 0v5|M14 10V4a2 2 0 0 0-4 0v6|M10 10.5V6a2 2 0 0 0-4 0v8|M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15',
    '🔖': 'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z',
    '📊': 'M3 3v16a2 2 0 0 0 2 2h16|M18 17V9|M13 17V5|M8 17v-3',
    '🏅': 'c:12,8,6|M15.5 12.9 17 22l-5-3-5 3 1.5-9.1',
    // Kritik 10, F41: Abzeichen als Linien-Icons
    '🚨': 'M7 18v-6a5 5 0 1 1 10 0v6|M5 21a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1z|M21 12h1|M18.5 4.5 18 5|M2 12h1|M12 2v1|M4.9 4.9l.7.7|M12 12v6',
    '🗺': 'M14.1 5.6a2 2 0 0 0 1.8 0l3.7-1.9A1 1 0 0 1 21 4.6v12.8a1 1 0 0 1-.6.9l-4.5 2.3a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.7 1.9A1 1 0 0 1 3 19.4V6.6a1 1 0 0 1 .6-.9l4.5-2.3a2 2 0 0 1 1.8 0z|M15 5.8v15|M9 3.2v15',
    '🏆': 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6|M18 9h1.5a2.5 2.5 0 0 0 0-5H18|M4 22h16|M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22|M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8|M18 2H6v7a6 6 0 0 0 12 0z',
    '👑': 'M11.6 3.3a.5.5 0 0 1 .9 0l2.9 5.6a1 1 0 0 0 1.5.3l4.3-3.7a.5.5 0 0 1 .8.5l-2.8 10.3a1 1 0 0 1-1 .7H5.8a1 1 0 0 1-1-.7L2 6a.5.5 0 0 1 .8-.5l4.3 3.7a1 1 0 0 0 1.5-.3z|M5 21h14',
    '✨': 'M9.9 15.5a2 2 0 0 0-1.4-1.4l-6.1-1.6a.5.5 0 0 1 0-1l6.1-1.6a2 2 0 0 0 1.4-1.4l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z|M20 3v4|M22 5h-4',
    '🗓': 'M8 2v4|M16 2v4|r:3,4,18,18,2|M3 10h18|M9 16l2 2 4-4',
    '🌟': 'M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2.1 2.1 0 0 0 1.6 1.2l5.2.8a.5.5 0 0 1 .3.9l-3.7 3.6a2.1 2.1 0 0 0-.6 1.9l.9 5.1a.5.5 0 0 1-.8.6l-4.6-2.4a2.1 2.1 0 0 0-2 0L6.4 21a.5.5 0 0 1-.8-.6l.9-5.1a2.1 2.1 0 0 0-.6-1.9L2.2 9.8a.5.5 0 0 1 .3-.9l5.1-.8a2.1 2.1 0 0 0 1.6-1.2z',
    '⚙': 'M21 4h-7|M10 4H3|M21 12h-9|M8 12H3|M21 20h-5|M12 20H3|M14 2v4|M8 10v4|M16 18v4',
    '⚖': 'M12 3v18|M7 21h10|M3 7h18|M6 7l-3 7a3 3 0 0 0 6 0Z|M18 7l-3 7a3 3 0 0 0 6 0Z',
    '🔊': 'M11 5 6 9H2v6h4l5 4V5Z|M15.5 8.5a5 5 0 0 1 0 7|M19 5a10 10 0 0 1 0 14',   // Monitor: Ton an (Impeccable Kritik 5, F2)
    '🔈': 'M11 5 6 9H2v6h4l5 4V5Z|M22 9l-6 6|M16 9l6 6',   // Ton aus
    '🖨': 'M6 9V2h12v7|M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2|r:6,14,12,8,1',   // Streifen drucken
    '📁': 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'
  };
  const ico = (e) => {
    const k = String(e || '').replace(/️/g, ''), d = ICO[k] || ICO['📁'];
    return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d.split('|').map(p => {
      if (p.startsWith('c:')) { const [cx, cy, r] = p.slice(2).split(','); return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`; }
      if (p.startsWith('r:')) { const [x, y, w, h, rx] = p.slice(2).split(','); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`; }
      return `<path d="${p}"/>`; }).join('')}</svg>`;
  };
  const hubRows = (rows) => `<div class="hubl">${rows.map(([h, ic, t, s, badge, cls]) => `<a class="hrow${cls ? ' ' + cls : ''}" href="${h}"><span class="ti" aria-hidden="true">${ico(ic)}</span><span class="ht"><b>${esc(t)}${badge ? `<span class="badge" data-${badge}badge hidden></span>` : ''}</b>${s ? `<span class="why">${esc(s)}</span>` : ''}</span><span class="go" aria-hidden="true">›</span></a>`).join('')}</div>`;
  // Kritik 7, F16: jeder Dialog bekommt seinen Namen für Screenreader von der ersten Überschrift (sofern kein eigener Name)
  if (window.HTMLDialogElement && !HTMLDialogElement.prototype.etNamed) {
    const sm = HTMLDialogElement.prototype.showModal; let n = 0;
    HTMLDialogElement.prototype.etNamed = true;
    HTMLDialogElement.prototype.showModal = function () {
      try { if (!this.hasAttribute('aria-label') && (!this.hasAttribute('aria-labelledby') || this.dataset.etl)) { const h = this.querySelector('h1,h2,h3,h4,[role=heading],legend');
        if (h) { if (!h.id) h.id = 'dlgh' + (++n); this.setAttribute('aria-labelledby', h.id); this.dataset.etl = '1'; } } } catch (e) { /* nur Beschriftung */ }
      return sm.apply(this, arguments); };
  }
  const hubGroup = (title, rows) => `<section class="hubg"><h2 class="tileh">${esc(title)}</h2>${hubRows(rows)}</section>`;
  // Seitenwechsel für Screenreader (Impeccable Kritik 5, F22/F23): Titel je Seite, Fokus auf die Überschrift der neuen Seite
  const pageName = () => {
    const drug = location.hash.startsWith('#/einsatz/') && $('#app details.panel.drug[open] > summary .hb');
    const el = drug || $('.playbar .pt .hb, .playbar .pt b') || $('#app h1');
    return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  };
  const setTitle = () => { const n = pageName(); document.title = n && n !== 'EinsatzTrainer' ? n + ' – EinsatzTrainer' : 'EinsatzTrainer'; };
  const focusPage = () => {
    const a = document.activeElement, app = $('#app');
    if (!app || (a && a !== document.body && a !== app && (app.contains(a) || a.closest('dialog[open]')))) return;   // Seite hat selbst fokussiert (z. B. Suche)
    const h = $('#app h1') || $('.playbar .pt b') || app;
    if (h !== app && !h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  };
  // Kritik 11, F22: Fokus nach einer Antwort / in einem Fenster – mit Maus oder Tastatur auf den Knopf, auf Touch auf die Überschrift
  // (kein Fokusring auf dem Knopf unter dem Daumen; Screenreader hören trotzdem, wo sie sind)
  const softFocus = (btn, head) => { const fine = !!(window.matchMedia && matchMedia('(pointer: fine)').matches), el = fine ? btn : head || btn; if (!el) return;
    if (el === head && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: !fine });
    // Kritik 12, F6: auf dem Handy Rückmeldung samt „Weiter“-Knopf ins Bild holen (der Knopf klebt unten über der Tab-Leiste)
    if (!fine) { const box = (btn || head).closest('.fb, #fb') || btn || head; box.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } };
  // Kritik 16, F54: nächste Aufgabe / Auswertung → Fokus auf die Überschrift, auch mit Maus und Tastatur
  // Hinweis unten zeigen (Fall, Megacode): Höhe für den Platz am Seitenende merken, Fokusziel der Tastatur darüber holen (Kritik 22, F54)
  ET.fbShow = (fb) => {
    fb.hidden = false; fb.classList.remove('show'); void fb.offsetWidth; fb.classList.add('show');
    document.documentElement.style.setProperty('--fbh', fb.offsetHeight + 'px'); requestAnimationFrame(() => focusFrei(document.activeElement));
  };
  // Liste neu zeichnen, ohne dass die Tastatur ihren Platz verliert (Kritik 22, F54): Fokus auf denselben Knopf, sonst auf sonst() bzw. den Knopf an dieser Stelle
  ET.keepFocus = (sel, draw, sonst) => {
    const knopf = () => $$(sel + ' button').filter(b => !b.disabled), a = document.activeElement, f = a && a.closest(sel) ? a : null, n = f ? knopf().indexOf(f) : -1;
    draw();
    if (n < 0 || document.contains(f)) return;
    const l = knopf(), gleich = l.find(x => f.id ? x.id === f.id : ['a', 'drug', 'mj', 'c'].some(k => f.dataset[k] && x.dataset[k] === f.dataset[k])), z = gleich || (sonst && sonst()) || l[Math.min(n, l.length - 1)];
    if (z) z.tagName === 'BUTTON' ? z.focus({ preventScroll: true }) : ET.headFocus(z);
  };
  ET.headFocus = (h) => { if (!h) return; if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); };
  // Kritik 16, F56: mit der Tab-Taste angesprungene Elemente nie hinter Kopfzeile, Uhr, Knopfleiste oder Tab-Leiste lassen
  // Kritik 22, F54: auch nicht hinter dem Hinweis unten oder der Fall-Leiste
  const focusFrei = (t) => { const ap = $('#app'); if (!t || !ap || !ap.contains(t) || t === ap || t.closest('.kbar,.casebar,.fbtoast') || t.getAttribute('tabindex') === '-1' || !t.matches(':focus-visible') || (t.matches('input,textarea') && matchMedia('(pointer: coarse)').matches)) return;
    requestAnimationFrame(() => { if (document.activeElement !== t) return; let oben = 0, unten = innerHeight; const r = t.getBoundingClientRect();
      ['body>header.top', '.qsticky', '.playbar'].forEach(s => { const x = $(s), c = x && getComputedStyle(x); if (!x || !/sticky|fixed/.test(c.position) || x.contains(t)) return; const b = x.getBoundingClientRect(); if (b.height && b.top <= oben + 1) oben = Math.max(oben, b.bottom); });
      ['.kbar', '.tabbar', '.casebar', '.fbtoast:not([hidden])'].forEach(s => { const x = $(s); if (!x || !/fixed|sticky/.test(getComputedStyle(x).position)) return; const b = x.getBoundingClientRect(); if (b.height && b.top > innerHeight / 2 && b.left < r.right && b.right > r.left) unten = Math.min(unten, b.top); });
      if (r.top < oben + 4) scrollBy(0, r.top - oben - 12); else if (r.bottom > unten - 4) scrollBy(0, Math.min(r.bottom - unten + 12, r.top - oben - 12)); }); };
  document.addEventListener('focusin', (e) => focusFrei(e.target));
  // Kritik 12, F4: Querverweis unter den Treffern – dieselbe Suche im anderen Tab (Begriff wird mitgenommen)
  const crossSearch = (box, q, n, o) => {
    if (!box || !q || !n) return '';   // keine Treffer drüben → kein Verweis ins Leere
    box.onclick = (e) => { if (e.target.closest('a.hrow.xs')) ET.xSearch = { k: o.k, q }; };
    return `<div class="xsearch">${hubRows([[o.href, o.icon, `Im Tab ${o.tab}: ${n} Treffer`, o.sub, null, 'xs']])}</div>`;
  };
  // Kritik 12, F15: eine Fachgebiet-Liste für Fälle, Krankheitsbilder und Klinische Bilder (gleiche Namen, Icons, Reihenfolge, keine Nummern)
  const FACH = [
    { id: 'herz', name: 'Herz & Kreislauf', icon: '❤️' }, { id: 'atmung', name: 'Atmung', icon: '🌬️' }, { id: 'neuro', name: 'Neurologie', icon: '🧠' },
    { id: 'stoff', name: 'Stoffwechsel', icon: '🩸' }, { id: 'infekt', name: 'Infektion & Sepsis', icon: '🦠' }, { id: 'tox', name: 'Toxikologie & Allergie', icon: '☠️' },
    { id: 'abdomen', name: 'Abdomen', icon: '🩺' }, { id: 'gyn', name: 'Gynäkologie & Geburtshilfe', icon: '🤰' }, { id: 'kind', name: 'Pädiatrie', icon: '🧸' },
    { id: 'trauma', name: 'Trauma', icon: '🚑' }, { id: 'umwelt', name: 'Thermische & Umweltnotfälle', icon: '🔥' }
  ];
  // Einträge (Krankheitsbild, Klinisches Bild) in Fachgebiet-Ordner sortieren: fachOf(item) → FACH-id
  const fachGroups = (list, fachOf) => FACH.map(f => { const items = list.filter(it => fachOf(it) === f.id); return items.length ? { name: f.name, items, icon: f.icon } : null; }).filter(Boolean);
  // Satzende ohne doppelten Punkt: „… i.v.“ hat schon einen (Kritik 21, F35)
  const mitPunkt = (s) => /[.!?:…]$/.test(String(s)) ? String(s) : s + '.';
  // Kritik 12, F31: Rückfrage als App-Dialog (wie Übergabe / Dosis) statt Browser-confirm() → Promise<true|false>
  // abLabel: dritter Knopf, der nichts tut (Kritik 22, F12; returnValue „ab“, das Versprechen liefert false)
  const ask = (msg, okLabel = 'OK', noLabel = 'Zurück', okCls = 'primary', abLabel = '') => new Promise((res) => {
    let d = document.getElementById('askdlg');
    if (!d) { d = document.createElement('dialog'); d.id = 'askdlg'; d.className = 'dlg askdlg'; document.body.append(d); }
    const weg = okCls === 'weg';   // verwirft etwas: dann ist „Behalten / Weitermachen“ der Hauptknopf (Kritik 15, F15)
    d.innerHTML = `<form method="dialog" class="ho"><p class="askq" id="askq">${esc(msg)}</p><div class="askact"><button class="btn${weg ? ' primary' : ''}" value="no" id="askno">${esc(noLabel)}</button><button class="btn ${weg ? '' : okCls}" value="ok" id="askok">${esc(okLabel)}</button>${abLabel ? `<button class="btn ghost" value="ab" id="askab">${esc(abLabel)}</button>` : ''}</div></form>`;
    d.setAttribute('aria-labelledby', 'askq'); d.returnValue = '';
    d.onclose = () => res(d.returnValue === 'ok');
    d.showModal(); if (!(window.matchMedia && matchMedia('(pointer: fine)').matches)) $('#askno', d).focus();
  });
  // Kritik 22, F12: Beim Seitenwechsel gehen Fenster zu, die nicht zur Seite gehören (body > dialog). Eine offene Rückfrage bleibt unbeantwortet:
  // ihr Versprechen wird nie eingelöst, sonst würde die alte Seite noch weiterleiten. Neues Element für die nächste Frage (verspätetes „close“).
  const fensterZu = () => $$('body > dialog[open]').forEach(d => { if (d.id === 'askdlg') { d.onclose = null; d.close(); d.remove(); } else d.close(); });
  // Scrollposition je Seite (nur in dieser Sitzung): zurück zu einer Suche mit gemerktem Begriff → dieselbe Stelle der Trefferliste
  const SCROLL = {}; let shownPath = (location.hash || '#/').slice(1) || '/';
  window.addEventListener('hashchange', () => {
    SCROLL[shownPath] = window.scrollY; fensterZu();
    render(); shownPath = (location.hash || '#/').slice(1) || '/';
    window.scrollTo(0, searchBack ? SCROLL[shownPath] || 0 : 0);
    requestAnimationFrame(() => { setTitle(); focusPage(); });
  });
  // für Seitenwechsel ohne hashchange (Fall → Auswertung): Rücksprung aus Profil + Kopf / Tab-Leiste passen zur neuen Adresse (Kritik 11, F1 + F3)
  ET.pageChanged = () => {
    const p = (location.hash || '#/').slice(1) || '/'; shownPath = p;
    if (!PROFIL.some(x => p.startsWith(x))) lastMain = p;
    navState(p); requestAnimationFrame(() => { setTitle(); focusPage(); });
  };


  const listHTML = (v) => {
    if (!Array.isArray(v)) return `<p>${esc(v)}</p>`;
    let h = '', open = false;
    for (const line of v) {
      if (line.startsWith('## ')) { if (open) { h += '</ul>'; open = false; } h += `<p class="sub">${esc(line.slice(3))}</p>`; }
      else { if (!open) { h += '<ul>'; open = true; } h += `<li>${esc(line)}</li>`; }
    }
    return h + (open ? '</ul>' : '');
  };
  const tableHTML = (t) => `<div class="tblwrap"><table class="stbl">${t.titel ? `<caption>${esc(t.titel)}</caption>` : ''}<thead><tr>${t.kopf.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map(r => `<tr${r[0] ? ' class="trg"' : ''}>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  // Handelsname, über den die Suche ein Medikament gefunden hat („dormi“ → „Dormicum“); leer, wenn schon Name oder Wirkstoff passen (Kritik 19, F2)
  const nameKey = (t) => String(t || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
  const tradeName = (d, q) => { const own = nameKey(d.name + ' ' + (d.wirkstoff || '')), ws = [q].concat(String(q).split(/\s+/)).map(nameKey).filter(w => w.length > 1);
    for (const w of ws) { if (own.includes(w)) return ''; const h = (d.handel || []).find(x => nameKey(x).startsWith(w)); if (h) return h; } return ''; };
  const hashId = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  // ---------- Doppeltipp (Kritik 21, F37) ----------
  // Im Fall und im Megacode: Nach einer Maßnahme oder einem geschlossenen Fenster zählt ein weiteres Tippen 350 ms lang nicht –
  // sonst läuft „Blutdruck messen“ zweimal oder der zweite Tipp auf „Geben“ trifft den Knopf dahinter. Tastatur (detail 0) bleibt frei.
  // Zeit = Zeitstempel des Ereignisses, also auch richtig, wenn das Zeichnen dazwischen lange dauert.
  ET.tapSperre = 350; ET.tapTest = false;   // tapTest: der Selbsttest klickt per Skript, sonst zählen nur echte Klicks
  let tapT = -1e9;
  document.addEventListener('click', (e) => {
    if (!(ET.tapTest || (e.isTrusted && e.detail > 0)) || !e.target.closest || !$('#acts, #cacts')) return;
    if (e.timeStamp - tapT < ET.tapSperre) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (e.target.closest('#acts [data-a], #cacts [data-c], #cmain button, [data-step]')) tapT = e.timeStamp;
  }, true);
  document.addEventListener('close', (e) => { if (e.target.tagName === 'DIALOG') tapT = e.timeStamp; }, true);
  // ---------- EKG vergrößern ----------
  // Kritik 14, F13: die Kopie im Zoom bekommt eigene ids (Raster-Muster gs/gb), sonst zeigt url(#gs40) auf das Original –
  // ist das versteckt (zugeklappt, <template>), fehlt im Zoom das mm-Raster
  let zoomN = 0;
  const zoomCopy = (html) => { const k = '-z' + (++zoomN); return html.replace(/\bid="([^"]+)"/g, `id="$1${k}"`).replace(/url\(#([^)]+)\)/g, `url(#$1${k})`).replace(/href="#([^"]+)"/g, (m, i) => html.includes(`id="${i}"`) ? `href="#${i}${k}"` : m); };
  ET.zoomCopy = zoomCopy;
  function bindZoom(root) {
    $$('.zoomable', root).forEach(el => {
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-haspopup', 'dialog');   // Kritik 21, F40: Art und Name an einer Stelle, der Name verrät im Quiz nichts
      el.setAttribute('aria-label', (el.querySelector('svg.twelve') ? '12-Kanal-EKG' : 'EKG-Streifen') + ' vergrößern');
      const open = () => {
        const d = document.createElement('dialog'); d.className = 'dlg zoom'; d.setAttribute('aria-label', 'EKG vergrößert');
        d.innerHTML = `<div class="zoom-bar"><b>EKG</b><span><button class="btn sm" data-z="-1" aria-label="Kleiner">−</button><button class="btn sm" data-z="1" aria-label="Größer">+</button><button class="btn sm" data-x>Schließen</button></span></div><div class="zoom-body"><div class="zoom-inner">${zoomCopy((el.querySelector('template.zfull') || el).innerHTML)}</div></div>`;
        document.body.appendChild(d); d.showModal();
        let z = 1.5; const inner = d.querySelector('.zoom-inner'); const ap = () => inner.style.width = (z * 100) + '%'; ap();
        d.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { z = Math.max(1, Math.min(4, z + (+b.dataset.z) * 0.5)); ap(); });
        d.querySelector('[data-x]').onclick = () => d.close();
        d.onclick = (e) => { if (e.target === d) d.close(); };
        d.onclose = () => d.remove();
      };
      el.onclick = open; el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
  }


  // ---------- Sicherung: Datei herunterladen oder teilen (z.B. an ein anderes Gerät) ----------
  const META = store.get('et-meta', {});
  const backupName = () => `einsatztrainer-lernstand-${new Date().toISOString().slice(0, 10)}.json`;
  const markBackup = () => { META.lastBackup = Date.now(); store.set('et-meta', META); };
  // Sicherungsdatei = Lernstand P + Review-Log der Karteikarten (IndexedDB, js/srs.js) als _revlog
  const backupData = async () => ({ ...P, _revlog: ET.SRS ? (await ET.SRS.logAll()).map(e => { const c = { ...e }; delete c.k; return c; }) : [] });
  async function exportProgress() {
    const b = new Blob([JSON.stringify(await backupData())], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = backupName(); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000); markBackup();
  }
  const canShareFile = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['{}'], 'x.json', { type: 'application/json' })] })); } catch (e) { return false; } };
  async function shareProgress() {
    const file = new File([JSON.stringify(await backupData())], backupName(), { type: 'application/json' });
    try { await navigator.share({ files: [file], title: 'EinsatzTrainer – Lernstand' }); markBackup(); return true; }
    catch (e) { if (e && e.name === 'AbortError') return false; exportProgress(); return true; }
  }
  const daysSinceBackup = () => META.lastBackup ? Math.floor((Date.now() - META.lastBackup) / 864e5) : null;
  // Sicherung nötig: es gibt einen Lernstand und er wurde noch nie oder vor 7+ Tagen gesichert (Warnpunkt am Profil-Chip)
  const needsBackup = () => !!(P.runs.length || Object.keys(P.lern || {}).length > 10 || Object.keys(P.gaps || {}).length || Object.keys(P.notizen || {}).length || Object.keys(P.drugNotes || {}).length) && (daysSinceBackup() == null || daysSinceBackup() >= 7);
  const setCleanup = (fn) => { cleanup = fn; };
  const runCleanup = () => { if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; } };
  ET.navTab = () => (curTab ? curTab.id : null);
  // Kritik 9, F20: Übungen am Computer – Ziffer n wählt Antwort n, Enter = Prüfen / Weiter (nicht beim Tippen, nicht auf Knöpfen)
  ET.drillKeys = (opt, next, extra) => {
    const h = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '')) return;
      if (/^[1-9]$/.test(e.key)) { const b = $$(opt)[+e.key - 1]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
      else if (e.key === 'Enter' && !(e.target && e.target.closest && e.target.closest('button, a, summary, label'))) { const b = $$(next).find(x => !x.disabled && !x.hidden); if (b) { e.preventDefault(); b.click(); } }
    };
    document.addEventListener('keydown', h); setCleanup(() => { document.removeEventListener('keydown', h); if (extra) extra(); });   // extra: weiteres Aufräumen der Seite (setCleanup merkt sich nur eine Funktion)
  };
  Object.assign(ET, { $, $$, esc, rt, pad2, rnd, pick, shuffle, app, EKG, CASES, ACTIONS, GROUPS, TARGETS, DRUGS, ACT, LVL, store, P, save, SET, applyTheme, route, render, keepSearch, navState, TABS, tabOf, hubRows, hubGroup, ico, softFocus, mitPunkt, ask, crossSearch, FACH, fachGroups, listHTML, tableHTML, runde, zaehle, tradeName, nameKey, hashId, bindZoom, setCleanup, runCleanup, META, backupData, exportProgress, shareProgress, canShareFile, daysSinceBackup, needsBackup });
})(window.ET);
