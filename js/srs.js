/* EinsatzTrainer – Karteikarten-Planung mit FSRS (Bibliothek ts-fsrs 5.2.3, js/vendor/)
 * Ein gemeinsamer Speicher für alle Karten (Fahrplan Schritt 24, entschieden 22.11.2026):
 *   P.srs[id]  = FSRS-Zustand einer Karte (Zeiten in ms) + deck + grp (Geschwister-Gruppe)
 *   P.srsDay   = { d: Tag (Wechsel 4:00), nNew: heute begonnene neue Karten, grp: { Gruppe: 1 } }
 *   P.srsRev   = { Tag: Anzahl Bewertungen } (XP), P.srsClear = { Tag: 1 } = an dem Tag alle fälligen Karten erledigt
 *   SET.newPerDay (20), SET.retention (0,9)  – nur diese beiden sind einstellbar
 *   Review-Log in IndexedDB „einsatztrainer“ / Store „revlog“ (für späteres Feintuning, CSV-Export)
 * Karten-Inhalte bleiben in den Datendateien; Quellen melden ihre Karten mit SRS.register() an.
 */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { P, save, SET, store, hashId } = ET;
  const F = window.FSRS;
  const MIN = 60e3, HOUR = 3600e3, DAY = 864e5, CUT = 4; // Tageswechsel 4:00 Uhr
  const LEARN_AHEAD = 20 * MIN;                          // Lernkarte darf bis 20 min früher kommen, wenn sonst nichts ansteht
  P.srs = P.srs || {};

  // ---------- Einstellungen ----------
  const cfg = () => ({
    newPerDay: Math.max(0, Math.min(200, Math.round(SET.newPerDay == null ? 20 : SET.newPerDay))),
    retention: Math.max(0.7, Math.min(0.97, SET.retention == null ? 0.9 : SET.retention))
  });
  function setConfig(c) {
    if (c.newPerDay != null && String(c.newPerDay).trim() !== '') SET.newPerDay = Math.max(0, Math.min(200, Math.round(+c.newPerDay || 0)));
    if (c.retention != null) SET.retention = Math.max(0.7, Math.min(0.97, +c.retention));
    store.set('et-settings', SET);
  }
  let sched = null, schedFor = null;
  const scheduler = () => {
    const r = cfg().retention;
    if (!sched || schedFor !== r) {
      sched = F.fsrs(F.generatorParameters({ request_retention: r, maximum_interval: 365, enable_fuzz: true, enable_short_term: true, learning_steps: ['1m', '10m'], relearning_steps: ['10m'] }));
      schedFor = r;
    }
    return sched;
  };

  // ---------- Tag mit Wechsel um 4:00 ----------
  const dayKey = (t = Date.now()) => { const d = new Date(t - CUT * HOUR); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dayEnd = (t = Date.now()) => { const d = new Date(t - CUT * HOUR); d.setHours(CUT, 0, 0, 0); return d.getTime() + DAY; };
  const today = (t) => { const k = dayKey(t); if (!P.srsDay || P.srsDay.d !== k) P.srsDay = { d: k, nNew: 0, grp: {} }; return P.srsDay; };

  // ---------- Karten-Register (Inhalte aus den Datendateien) ----------
  // id → { id, deck, grp, sub?, noNew? }; dieselbe Karte kann aus mehreren Quellen kommen (z.B. Medikamente + Themenfeld 9):
  // dann bleibt das erste Deck, weitere Felder (sub) werden ergänzt. Nur angemeldete Karten kommen in die Warteschlange.
  // noNew: Karte ist nie „neu“ (Wissenslücke: entsteht erst durch einen Fehler und startet mit „Nochmal“).
  const REG = new Map();
  // Reihenfolge neuer Karten (Kritik 21, F8): reihum aus jedem Deck, im Deck nach Hash der id gemischt – vorher Anmelde-Reihenfolge
  // (tagelang nur „In welchen Krankheitsbildern …“ von A bis Z). Fest je Karte, damit sie sich beim Lernen und beim Neuladen nicht ändert.
  // vorrang() → Set der Unterthemen, deren neue Karten zuerst kommen (js/plan.js: heutiger Lernstoff), oder null.
  let FOLGE = null, vorrang = null;
  const misch = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return (h ^ (h >>> 16)) >>> 0; };
  function folge() {
    if (FOLGE) return FOLGE;
    const decks = new Map(); REG.forEach(x => { if (x.noNew) return; if (!decks.has(x.deck)) decks.set(x.deck, []); decks.get(x.deck).push([misch(x.id), x.id]); });
    const alle = []; let d = 0;
    decks.forEach(l => { l.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).forEach(([, id], i) => alle.push([i, d, id])); d++; });
    return (FOLGE = alle.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]));
  }
  function register(deck, items) {
    items.forEach(it => { const old = REG.get(it.id); if (!old && !it.noNew) FOLGE = null; REG.set(it.id, old ? { ...it, ...old, sub: old.sub || it.sub } : { ...it, deck, grp: it.grp || it.id }); });
  }
  const unregister = (id) => REG.delete(id);
  // Schritt 36.3: zusammengelegte Karte gehört zu mehreren Decks (decks) und Themenfeldern (subs)
  const inDeck = (x, key) => x.deck === key || !!(x.decks && x.decks.includes(key));
  // Lernstand zusammengelegter Karten: der stärkere bleibt (mehr Wiederholungen, bei Gleichstand späteres Fälligkeitsdatum)
  function alias(map) {
    let ch = false;
    Object.entries(map || {}).forEach(([old, neu]) => {
      const a = P.srs[old]; if (!a) return;
      const b = P.srs[neu], x = REG.get(neu);
      if (!b || (a.c.reps || 0) > (b.c.reps || 0) || ((a.c.reps || 0) === (b.c.reps || 0) && a.c.due > b.c.due)) P.srs[neu] = { ...a, deck: x ? x.deck : a.deck, grp: x ? x.grp : a.grp };
      delete P.srs[old]; ch = true;
    });
    if (ch) save();
  }
  const info = (id) => REG.get(id) || null;

  // FSRS-Karte <-> gespeicherter Zustand (Date ↔ ms)
  const toCard = (s) => ({ ...s.c, due: new Date(s.c.due), last_review: s.c.last_review ? new Date(s.c.last_review) : undefined });
  const fromCard = (c) => { const o = {}; Object.keys(c).forEach(k => { const v = c[k]; o[k] = v instanceof Date ? v.getTime() : v; }); return o; };
  const cardOf = (id, now) => P.srs[id] ? toCard(P.srs[id]) : F.createEmptyCard(new Date(now));
  const isNew = (id) => !P.srs[id] || P.srs[id].c.state === F.State.New;
  const stateOf = (id) => P.srs[id] ? P.srs[id].c.state : F.State.New;

  // ---------- Warteschlange ----------
  // filter: { deck: 'name' | [namen] } oder Funktion(info) → true/false
  const match = (filter) => !filter ? () => true : typeof filter === 'function' ? filter
    : (x) => [].concat(filter.deck).some(d => inDeck(x, d));
  function queue(filter, now = Date.now()) {
    const m = match(filter), day = today(now), end = dayEnd(now), learn = [], rev = [], fresh = [];
    for (const id of Object.keys(P.srs)) {
      const s = P.srs[id], x = info(id); if (!x || !m(x) || s.c.state === F.State.New) continue;
      if (s.c.state === F.State.Review) { if (s.c.due < end) rev.push(id); }
      else if (s.c.due <= now) learn.push(id);   // Lernen / Wiederlernen: nur wenn wirklich fällig
    }
    const byDue = (a, b) => P.srs[a].c.due - P.srs[b].c.due;
    learn.sort(byDue); rev.sort(byDue);
    // Geschwister begraben: pro Gruppe höchstens eine Karte am Tag (Lernkarten ausgenommen)
    const used = { ...day.grp }, out = [...learn];
    learn.forEach(id => { used[info(id).grp] = 1; });
    for (const id of rev) { const g = info(id).grp; if (used[g]) continue; used[g] = 1; out.push(id); }
    const left = Math.max(0, cfg().newPerDay - day.nNew);
    const vor = left && vorrang ? vorrang() : null;
    for (const zuerst of vor && vor.size ? [true, false] : [false]) for (const id of left ? folge() : []) {
      if (fresh.length >= left) break;
      const x = REG.get(id); if (!x || x.noNew || !m(x) || !isNew(id) || used[x.grp]) continue;
      if (zuerst && !(x.subs || [x.sub]).some(s => vor.has(s))) continue;
      used[x.grp] = 1; fresh.push(id);
    }
    return { learn, review: out.slice(learn.length), fresh, all: out.concat(fresh) };
  }
  // nächste Karte; sonst früheste Lernkarte innerhalb von 20 min (wie Anki „vorauslernen“)
  function next(filter, now = Date.now()) {
    const q = queue(filter, now); if (q.all.length) return q.all[0];
    const m = match(filter), soon = Object.keys(P.srs).filter(id => { const s = P.srs[id], x = info(id); return x && m(x) && s.c.state !== F.State.Review && s.c.state !== F.State.New && s.c.due <= now + LEARN_AHEAD; })
      .sort((a, b) => P.srs[a].c.due - P.srs[b].c.due);
    return soon[0] || null;
  }
  // Zeit bis zur nächsten Lernkarte (für „In 7 Min geht es weiter“), null = heute nichts mehr
  function nextLearnIn(filter, now = Date.now()) {
    const m = match(filter), end = dayEnd(now);
    const t = Object.keys(P.srs).filter(id => { const s = P.srs[id], x = info(id); return x && m(x) && s.c.state !== F.State.Review && s.c.state !== F.State.New && s.c.due < end; })
      .map(id => P.srs[id].c.due).sort((a, b) => a - b)[0];
    return t == null ? null : Math.max(0, t - now);
  }

  // ---------- Übersicht: fällig heute · neu · gelernt ----------
  function summary(filter, now = Date.now()) {
    const m = match(filter), end = dayEnd(now), q = queue(filter, now);
    // Kritik 10, F10: „fällig“ = jetzt abfragbar (wie Badge und Lernen-Knopf); Lernkarten, die später heute dran sind, zählen extra
    let later = 0, learned = 0;
    for (const id of Object.keys(P.srs)) {
      const s = P.srs[id], x = info(id); if (!x || !m(x)) continue;
      if (s.c.state === F.State.Review) learned++;
      else if (s.c.state !== F.State.New && s.c.due > now && s.c.due < end) later++;
    }
    return { due: q.learn.length + q.review.length, later, fresh: q.fresh.length, learned, total: [...REG.values()].filter(x => m(x) && (!x.noNew || P.srs[x.id])).length };
  }

  // ---------- Intervalle anzeigen ----------
  const n1 = (x) => (Math.round(x * 10) / 10).toLocaleString('de-DE');
  function fmtIvl(ms) {
    if (ms < HOUR) return Math.max(1, Math.round(ms / MIN)) + ' Min';
    if (ms < DAY) return Math.round(ms / HOUR) + ' Std';
    const d = ms / DAY;
    if (d < 30) { const r = Math.round(d); return r + (r === 1 ? ' Tag' : ' Tage'); }
    if (d < 365) return n1(d / 30) + ' Mon.';
    return n1(d / 365) + ' J.';
  }
  const RATINGS = [[1, 'Nochmal', 'again'], [2, 'Schwer', 'hard'], [3, 'Gut', 'good'], [4, 'Einfach', 'easy']];
  // Vorschau für die vier Knöpfe: { 1: { due, ivl: '1 Min' }, … }
  function preview(id, now = Date.now()) {
    const p = scheduler().repeat(cardOf(id, now), new Date(now)), out = {};
    RATINGS.forEach(([r]) => { const due = p[r].card.due.getTime(); out[r] = { due, ivl: fmtIvl(due - now) }; });
    return out;
  }

  // ---------- Bewerten ----------
  // rating 1–4 (Nochmal/Schwer/Gut/Einfach); opt: { dur: Antwortzeit ms, noNewCount: Fehlerkarte zählt nicht als neu }
  function rate(id, rating, now = Date.now(), opt = {}) {
    const x = info(id) || { id, deck: opt.deck || 'sonst', grp: opt.grp || id };
    const before = P.srs[id], card = cardOf(id, now), wasNew = card.state === F.State.New;
    const r = scheduler().next(card, new Date(now), rating);
    P.srs[id] = { c: fromCard(r.card), deck: x.deck, grp: x.grp };
    const day = today(now);
    if (wasNew && !opt.noNewCount) day.nNew++;
    day.grp[x.grp] = 1;
    // für XP / Abzeichen: Bewertungen je Tag, Tage an denen alles Fällige erledigt wurde (nicht bei Fehlerkarten)
    P.srsRev = P.srsRev || {}; P.srsRev[day.d] = (P.srsRev[day.d] || 0) + 1;
    if (!opt.noNewCount) { const q = queue(null, now); if (!q.learn.length && !q.review.length) { P.srsClear = P.srsClear || {}; P.srsClear[day.d] = 1; } }
    save();
    logAdd({
      card_id: id, card_num: parseInt(hashId(id), 36), deck: x.deck, rating, review_time: now, review_duration: opt.dur || 0,
      state: r.log.state, elapsed_days: r.log.elapsed_days, last_interval: before ? before.c.scheduled_days : 0,
      scheduled_days: r.card.scheduled_days, due: r.card.due.getTime(), stability: r.card.stability, difficulty: r.card.difficulty
    });
    return P.srs[id];
  }
  // Fehler (Fall, Megacode, EKG, Quiz, Dosis-Frage): Karte anlegen und sofort „Nochmal“ – zählt nicht als neue Karte
  const fail = (id, meta = {}, now = Date.now()) => rate(id, 1, now, { ...meta, noNewCount: true });
  const forget = (id) => { delete P.srs[id]; save(); };

  // ---------- Review-Log (IndexedDB) ----------
  // Version 2: zusätzlich Store „backup“ (Stand vor der FSRS-Umstellung, js/gamify.js fsrsMigrate)
  const DB = 'einsatztrainer', ST = 'revlog', BK = 'backup';
  let dbp = null, mem = [];  // mem: Einträge, falls IndexedDB nicht verfügbar ist (privater Modus)
  const db = () => dbp || (dbp = new Promise((ok, no) => {
    try {
      const rq = indexedDB.open(DB, 2);
      rq.onupgradeneeded = () => {
        const d = rq.result;
        if (!d.objectStoreNames.contains(ST)) { const s = d.createObjectStore(ST, { keyPath: 'k', autoIncrement: true }); s.createIndex('card', 'card_id'); s.createIndex('time', 'review_time'); }
        if (!d.objectStoreNames.contains(BK)) d.createObjectStore(BK);
      };
      rq.onsuccess = () => ok(rq.result); rq.onerror = () => no(rq.error);
    } catch (e) { no(e); }
  }));
  const tx = (mode, fn, store = ST) => db().then(d => new Promise((ok, no) => { const t = d.transaction(store, mode), r = fn(t.objectStore(store)); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }));
  let pending = Promise.resolve();
  function logAdd(e) { pending = pending.then(() => tx('readwrite', s => s.add(e))).catch(() => { mem.push(e); }); return pending; }
  const logAll = () => pending.then(() => tx('readonly', s => s.getAll())).catch(() => []).then(a => (a || []).concat(mem));
  const logCount = () => logAll().then(a => a.length);
  // Einträge löschen (Tests), ganz leeren (Zurücksetzen), aus einer Sicherung übernehmen (ersetzt den Log)
  const logDelete = (pred) => pending.then(() => logAll()).then(a => Promise.all(a.filter(pred).filter(e => e.k != null).map(e => tx('readwrite', s => s.delete(e.k))))).then(() => { mem = mem.filter(e => !pred(e)); });
  const logClear = () => { mem = []; pending = pending.then(() => tx('readwrite', s => s.clear())).catch(() => { }); return pending; };
  const logImport = (entries) => { logClear(); (entries || []).forEach(e => { const c = { ...e }; delete c.k; logAdd(c); }); return pending; };
  // Sicherung des alten Lernstands vor der Umstellung (ein Eintrag „vor-fsrs“)
  const backupPut = (obj) => tx('readwrite', s => s.put(obj, 'vor-fsrs'), BK).catch(() => { });
  const backupGet = () => tx('readonly', s => s.get('vor-fsrs'), BK).catch(() => null);
  const backupDel = () => tx('readwrite', s => s.delete('vor-fsrs'), BK).catch(() => { });

  // CSV im Format des FSRS-Optimizers (card_id, review_time, review_rating, review_state, review_duration) + Zusatzspalten
  const CSV_COLS = ['card_id', 'review_time', 'review_rating', 'review_state', 'review_duration', 'card_key', 'deck', 'elapsed_days', 'last_interval', 'scheduled_days'];
  const csvCell = (v) => { const s = String(v == null ? '' : v); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const toCSV = (a) => [CSV_COLS.join(',')].concat(a.sort((x, y) => x.review_time - y.review_time).map(e => [e.card_num, e.review_time, e.rating, e.state, e.review_duration, e.card_id, e.deck, e.elapsed_days, e.last_interval, e.scheduled_days].map(csvCell).join(','))).join('\n');
  async function exportCSV() {
    const csv = toCSV(await logAll());
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `einsatztrainer-reviewlog-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    return csv;
  }

  ET.SRS = { F, cfg, setConfig, dayKey, dayEnd, today, register, unregister, inDeck, alias, REG, info, isNew, stateOf, queue, setVorrang: (fn) => { vorrang = fn; }, next, nextLearnIn, summary, fmtIvl, RATINGS, preview, rate, fail, forget, logAdd, logAll, logCount, logDelete, logClear, logImport, backupPut, backupGet, backupDel, toCSV, exportCSV, CSV_COLS, version: F.FSRSVersion };
})(window.ET);
