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
  const save = () => {
    const d = new Date(), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    P.days = P.days || {}; P.days[k] = (P.days[k] || 0) + 1;
    const ks = Object.keys(P.days); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(x => delete P.days[x]);
    store.set('et-progress', P);
  };
  const SET = store.get('et-settings', { theme: 'auto', beep: false });
  function applyTheme() { if (SET.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = SET.theme; }
  applyTheme();

  // ---------------- Router ----------------
  let cleanup = null;
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  function render() {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    const path = (location.hash || '#/').slice(1) || '/';
    // Abzeichen / Level zuerst prüfen, damit die Seite schon den neuen Stand zeigt
    if (ET.gameCheck) ET.gameCheck();
    for (const [re, fn] of routes) { const m = path.match(re); if (m) { fn(...m.slice(1).map(decodeURIComponent)); crumb(path); navState(path); if (ET.updateGapBadge) ET.updateGapBadge(); if (ET.updateSrsBadge) ET.updateSrsBadge(); return; } }
    location.hash = '#/';
  }
  // 4 Tabs (Schritt 29): „tun“ = Training, „lesen“ = Wissen, „im Einsatz nachschlagen“ = Einsatz, „wiederholen“ = Heute.
  // Pfad → Tab: der längste passende Anfang gewinnt (/ekg = Training, /ekg/lex = Wissen; /reanimation = Einsatz, /reanimation/megacode = Training).
  const TABS = [
    { id: 'heute', href: '#/', name: 'Heute', hub: '/', paths: ['/karten', '/luecken'] },
    { id: 'training', href: '#/training', name: 'Training', hub: '/training', paths: ['/faelle', '/fall/', '/fallquiz', '/pruefung', '/reanimation/megacode', '/ekg', '/skills', '/lernen/quiz', '/klinische-bilder'] },
    { id: 'wissen', href: '#/wissen', name: 'Wissen', hub: '/wissen', paths: ['/themenfelder', '/lernen/thema', '/lernen/karten', '/krankheitsbilder', '/herangehensweise', '/ekg/lex'] },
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
  // kleiner Rücksprung „← Tab“ oben – nicht auf Hubs, nicht im laufenden Fall und nicht, wenn die Seite schon einen Zurück-Knopf hat
  function crumb(path) {
    const t = tabOf(path), profil = PROFIL.some(p => path.startsWith(p));
    const parent = /^\/herangehensweise\/./.test(path) ? ['#/herangehensweise', 'Herangehensweise']
      : profil ? ['#/', 'Heute'] : t && path !== t.hub && !/^\/fall\//.test(path) ? [t.href, t.name] : null;
    if (!parent) return;
    const el = app(); if (!el || el.querySelector('.crumb, .pagehead > a.btn.ghost:first-child')) return;
    el.insertAdjacentHTML('afterbegin', `<a class="crumb" href="${parent[0]}">← ${parent[1]}</a>`);
  }
  function navState(path) {
    const t = tabOf(path);
    $$('[data-tab]').forEach(a => a.classList.toggle('on', !!t && a.dataset.tab === t.id));
    document.body.classList.toggle('playing', /^\/fall\//.test(path));
    document.body.classList.toggle('lookup', !!t && t.id === 'einsatz');
    document.body.classList.toggle('read', /^\/(lernen\/thema|herangehensweise|krankheitsbilder|wissen\/pruefungsfallen|anleitung)/.test(path));   // Lese-Seiten: Zeilenlänge ~75 Zeichen
    document.body.classList.toggle('wide', /^\/(fall\/|reanimation\/megacode\/|pruefung)/.test(path));   // Seiten mit Spalten-Layout behalten die volle Breite (Impeccable F16)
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
  function noteRecent(h) { P.recent = [h, ...(P.recent || []).filter(x => x !== h)].slice(0, 8); save(); }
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
  const hubRows = (rows) => `<div class="hubl">${rows.map(([h, ic, t, s, badge, cls]) => `<a class="hrow${cls ? ' ' + cls : ''}" href="${h}"><span class="ti" aria-hidden="true">${ic}</span><span class="ht"><b>${esc(t)}${badge ? `<span class="badge" data-${badge}badge hidden></span>` : ''}</b>${s ? `<span class="why">${esc(s)}</span>` : ''}</span><span class="go" aria-hidden="true">›</span></a>`).join('')}</div>`;
  const hubGroup = (title, rows) => `<section class="hubg"><h2 class="tileh">${esc(title)}</h2>${hubRows(rows)}</section>`;
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });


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
  const hashId = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  // ---------- EKG vergrößern ----------
  function bindZoom(root) {
    $$('.zoomable', root).forEach(el => {
      const open = () => {
        const d = document.createElement('dialog'); d.className = 'dlg zoom';
        d.innerHTML = `<div class="zoom-bar"><b>EKG</b><span><button class="btn sm" data-z="-1">−</button><button class="btn sm" data-z="1">+</button><button class="btn sm" data-x>Schließen</button></span></div><div class="zoom-body"><div class="zoom-inner">${el.innerHTML}</div></div>`;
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
  Object.assign(ET, { $, $$, esc, rt, pad2, rnd, pick, shuffle, app, EKG, CASES, ACTIONS, GROUPS, TARGETS, DRUGS, ACT, LVL, store, P, save, SET, applyTheme, route, render, navState, TABS, tabOf, hubRows, hubGroup, listHTML, tableHTML, hashId, bindZoom, setCleanup, runCleanup, META, backupData, exportProgress, shareProgress, canShareFile, daysSinceBackup, needsBackup });
})(window.ET);
