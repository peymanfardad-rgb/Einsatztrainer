/* EinsatzTrainer – Gamification: Erfahrungspunkte (XP), Level, Lernserie (Tage in Folge), Abzeichen.
 * XP werden aus dem gespeicherten Lernstand berechnet (nichts geht verloren, nichts doppelt):
 * Fälle, Megacode, Quiz, Karteikarten, Wissenslücke, Lernseiten, EKG-Trainer, Prüfungssimulation.
 * Aktive Tage: P.days (wird in core.js bei jedem Speichern gesetzt). Freigeschaltete Abzeichen: P.badges. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, app, P, save, route, CASES } = ET;
  const LEVELS = [[0, 'Praktikant'], [100, 'Rettungshelfer'], [250, 'Rettungssanitäter'], [500, 'NotSan-Azubi (1. Jahr)'], [850, 'NotSan-Azubi (2. Jahr)'],
    [1300, 'NotSan-Azubi (3. Jahr)'], [1900, 'Notfallsanitäter'], [2700, 'Erfahrener Notfallsanitäter'], [3700, 'Praxisanleiter'], [5000, 'Lehrrettungswache-Legende']];
  const vals = (o) => Object.values(o || {});
  const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  // Karteikarten (FSRS, js/srs.js): „gelernt“ = Zustand Review
  const learnedCards = (deck) => Object.keys(P.srs || {}).filter(id => P.srs[id].c.state === 2 && (!deck || P.srs[id].deck === deck)).length;
  // XP je Bereich (Formeln bewusst einfach und nachvollziehbar)
  function xpParts() {
    const best = vals(P.best);
    return [
      ['🚑', 'Fälle gespielt', (P.runs || []).reduce((s, r) => s + Math.min(10, Math.round((r.pct || 0) / 10)), 0), 'bis 10 XP je Fall (nach Ergebnis)'],
      ['🏆', 'Fälle gemeistert (≥ 85 %)', best.filter(b => b >= 85).length * 15, '15 XP je Fall mit Bestwert ≥ 85 %'],
      ['💓', 'Megacode', (P.cprRuns || []).reduce((s, r) => s + 5 + Math.round((r.pct || 0) / 10), 0), '5–15 XP je Durchgang'],
      ['🎓', 'Quiz richtig beantwortet', vals(P.lern).reduce((s, q) => s + (q.r || 0) * 2, 0), '2 XP je richtige Antwort'],
      ['🃏', 'Karteikarten gelernt', learnedCards() * 2, '2 XP je Karte im Langzeitgedächtnis („gelernt“)'],
      ['🔁', 'Karten wiederholt', vals(P.srsRev).reduce((s, n) => s + Math.min(50, n || 0), 0), '1 XP je Bewertung, höchstens 50 am Tag'],
      ['🧠', 'Fachwissen-Quiz', vals(P.fallquiz).reduce((s, p) => s + Math.round((p || 0) / 10), 0), 'bis 10 XP je Fall (Bestwert im Quiz nach dem Fall)'],
      ['📖', 'Lernseiten gelesen', Object.keys(P.lernSeen || {}).length * 10, '10 XP je Lernseite'],
      ['🖐️', 'Skill-Trainer', vals(P.skills).reduce((s, r) => s + Math.round(((r && r.best) || 0) / 10), 0), 'bis 10 XP je Skill (Bestwert im Prüfungsmodus)'],
      ['🚨', 'Sichtung', vals((P.sichtung || {}).r).reduce((s, r) => s + Math.round(((r && r.best) || 0) / 10), 0), 'bis 10 XP je Lage (Bestwert in der Prüfung)'],
      ['📈', 'EKG-Trainer', vals(P.ekg).reduce((s, v) => s + (+v || 0) * 2, 0), '2 XP je Punkt im besten Durchgang'],
      ['📝', 'Schnelltest', (P.exams || []).reduce((s, e) => s + 30 + (e.pass ? 50 : 0), 0), '30 XP je Test, +50 am Trainingsziel']
    ];
  }
  const totalXP = () => xpParts().reduce((s, p) => s + p[2], 0);
  // Level aus XP; P.lvlFloor = Level, das bei der FSRS-Umstellung erreicht war (sinkt nie darunter)
  function levelOf(xp, noFloor) {
    let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
    const floor = noFloor ? 0 : (P.lvlFloor || 0) - 1, kept = floor > i;
    if (kept) i = floor;
    const cur = LEVELS[i][0], next = LEVELS[i + 1] ? LEVELS[i + 1][0] : null;
    return { n: i + 1, name: LEVELS[i][1], cur, next, kept, pct: kept ? 0 : next ? Math.round((xp - cur) / (next - cur) * 100) : 100 };
  }

  // ---------- Einmalige Umstellung auf FSRS (Fahrplan Schritt 24): Neustart aller Karten ----------
  // Alter Stand wird vorher in IndexedDB gesichert (Profil → Einstellungen → „Stand vor der Umstellung herunterladen“),
  // das erreichte Level bleibt als Untergrenze. Fälle, Megacode, EKG, Quiz, Lernseiten, Prüfungen bleiben unverändert.
  function fsrsMigrate() {
    if (P.fsrsStart) return false;
    const boxXP = (o) => vals(o).reduce((s, c) => s + Math.max(0, ((c && c.box) || 1) - 1) * 3, 0);
    const oldCardXP = boxXP(P.cards) + boxXP(P.scoreCards) + boxXP(P.algoCards) + vals(P.gaps).filter(g => g && g.done).length * 5;
    const had = oldCardXP > 0 || [P.cards, P.scoreCards, P.algoCards, P.gaps, P.srs].some(o => Object.keys(o || {}).length);
    if (had) {
      if (ET.SRS) ET.SRS.backupPut({ at: Date.now(), version: window.ET_VERSION, data: JSON.parse(JSON.stringify(P)) });
      P.lvlFloor = Math.max(P.lvlFloor || 0, levelOf(totalXP() + oldCardXP, true).n);
      P.fsrsNotice = 1;
    }
    delete P.cards; delete P.scoreCards; delete P.algoCards; delete P.srsDay;
    P.gaps = {}; P.srs = {}; P.srsRev = {}; P.srsClear = {};
    if (ET.SRS) { [...ET.SRS.REG.keys()].filter(id => /^gap:/.test(id)).forEach(ET.SRS.unregister); ET.SRS.logClear(); }
    P.fsrsStart = Date.now();
    save(false);   // Umstellung beim Start ist kein Lerntag
    return had;
  }
  fsrsMigrate();
  // Lernserie: Tage in Folge mit Aktivität (heute noch nichts gemacht → Serie bis gestern zählt weiter)
  function streak() {
    const days = P.days || {}; let n = 0, d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return { n, today: !!days[dayKey(Date.now())] };
  }
  const bestStreak = () => { const ks = Object.keys(P.days || {}).sort(); let b = 0, c = 0, prev = null; ks.forEach(k => { const t = new Date(k + 'T12:00'); c = prev && (t - prev) / 864e5 < 1.5 ? c + 1 : 1; b = Math.max(b, c); prev = t; }); return b; };

  // Abzeichen: [id, Symbol, Name, Beschreibung, Bedingung]
  const playedCases = () => new Set((P.runs || []).map(r => r.id)).size;
  const quizRight = () => vals(P.lern).reduce((s, q) => s + (q.r || 0), 0);
  const BADGES = [
    ['einsatz1', '🚑', 'Erster Fall', 'Den ersten Fall gespielt', () => (P.runs || []).length >= 1],
    ['einsatz10', '🚨', 'Routinier', '10 verschiedene Fälle gespielt', () => playedCases() >= 10],
    ['einsatzAlle', '🗺️', 'Alle Fälle', `Alle ${CASES.length} Fälle gespielt`, () => playedCases() >= CASES.length],
    ['meister5', '🏆', 'Meister', '5 Fälle mit Bestwert ≥ 85 %', () => vals(P.best).filter(b => b >= 85).length >= 5],
    ['meister20', '👑', 'Großmeister', '20 Fälle mit Bestwert ≥ 85 %', () => vals(P.best).filter(b => b >= 85).length >= 20],
    ['fehlerfrei', '✨', 'Fehlerfrei', 'Einen Fall ohne Fehler mit ≥ 85 % abgeschlossen', () => (P.runs || []).some(r => !r.err && r.pct >= 85)],
    ['rea1', '💓', 'Erste Reanimation', 'Einen Megacode durchgespielt', () => (P.cprRuns || []).length >= 1],
    ['reaAlle', '❤', 'Rea-Profi', 'Alle Megacode-Szenarien mit ≥ 85 %', () => (ET.CPR_SCEN || []).length > 0 && ET.CPR_SCEN.every(s => (P.cpr || {})[s.id] >= 85)],
    ['ekg', '📈', 'Rhythmus-Kenner', 'In einem EKG-Modus 8 von 10 richtig', () => vals(P.ekg).some(v => v >= 8)],
    ['quiz100', '🎓', 'Wissensdurst', '100 Quizfragen richtig beantwortet', () => quizRight() >= 100],
    ['quiz500', '🧠', 'Wandelndes Lehrbuch', '500 Quizfragen richtig beantwortet', () => quizRight() >= 500],
    ['lese10', '📖', 'Leseratte', '10 Lernseiten als gelesen markiert', () => Object.keys(P.lernSeen || {}).length >= 10],
    ['karten100', '🃏', 'Kartenprofi', '100 Karteikarten gelernt', () => learnedCards() >= 100],
    ['luecke25', '🧩', 'Lückenschließer', '25 Karten aus der Wissenslücke gelernt', () => learnedCards('luecke') >= 25],
    ['karten7', '🗓️', 'Dranbleiber', 'An 7 Tagen alle fälligen Karten erledigt', () => Object.keys(P.srsClear || {}).length >= 7],
    ['pruefung', '📝', 'Schnelltest geschafft', 'Im Schnelltest jede Station am Trainingsziel', () => (P.exams || []).some(e => e.pass)],
    ['serie3', '🔥', 'Am Ball', '3 Tage in Folge gelernt', () => bestStreak() >= 3],
    ['serie7', '🔥', 'Wochenserie', '7 Tage in Folge gelernt', () => bestStreak() >= 7],
    ['serie30', '🌟', 'Monatsserie', '30 Tage in Folge gelernt', () => bestStreak() >= 30]
  ];

  // kurze Einblendung oben (Abzeichen / Level-Aufstieg)
  function toast(html) {
    let t = document.getElementById('gtoast');
    if (!t) { t = document.createElement('div'); t.id = 'gtoast'; t.className = 'gtoast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = html; t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => { t.hidden = true; }, 4500);
  }
  // nach jedem Seitenwechsel: neue Abzeichen / neues Level melden, Kopfzeilen-Chip aktualisieren
  // quiet: nichts einblenden, sondern die Meldungen zurückgeben (Auswertung zeigt sie im Ergebnis, Impeccable Kritik 4, F9)
  function check(opt) {
    const quiet = !!(opt && opt.quiet), msgs = []; if (!quiet && /^#\/(pruefung\/(lauf|quiz|praxis\/gespraech)|sichtung\/\w+\/\w+)/.test(location.hash) && document.body.classList.contains('playing')) return msgs;   // nicht über eine laufende Prüfungsfrage legen; Meldung kommt auf der nächsten Seite
    const say = (h, txt) => quiet ? msgs.push(txt) : toast(h);
    P.badges = P.badges || {};
    const fresh = BADGES.filter(b => !P.badges[b[0]] && b[4]());
    const xp = totalXP(), lv = levelOf(xp);
    const first = P.lvlSeen == null; // erster Start: vorhandenen Stand still übernehmen
    let changed = false;
    if (fresh.length) { fresh.forEach(b => { P.badges[b[0]] = Date.now(); }); changed = true; if (!first) say(`<b>Abzeichen freigeschaltet</b><span>${fresh.map(b => esc(b[2])).join(' · ')}</span>`, `Abzeichen: ${fresh.map(b => b[2]).join(', ')}`); }
    if (P.lvlSeen !== lv.n) { if (!first && lv.n > P.lvlSeen) say(`<b>Level ${lv.n} erreicht</b><span>${esc(lv.name)} – ${xp} XP</span>`, `Level ${lv.n} erreicht: ${lv.name}`); P.lvlSeen = lv.n; changed = true; }
    if (changed) save(false);   // Abzeichen/Level merken ist kein Lernen – zählt nicht für die Serie (Impeccable Kritik 3, F20)
    const chip = document.getElementById('gchip');
    if (chip) {
      // Kritik 9, F17: erst ab 3 Fällen oder etwas Lernstand – nicht schon nach dem ersten Fall; als Zustand, nicht als Befehl
      const s = streak(), bk = backupDue();
      chip.innerHTML = `<span class="gpro">Profil</span><span class="gl">Level ${lv.n}</span>${bk ? '<span class="gdot">ungesichert</span>' : ''}`;   // Text statt rotem Punkt (Impeccable Kritik 4, F17)
      chip.title = `${lv.name} – ${xp} XP${bk ? ' · Sicherung fehlt oder ist älter als 7 Tage' : ''}`;
      chip.setAttribute('aria-label', `Profil Level ${lv.n}${bk ? ' ungesichert' : ''}, ${xp} XP${bk ? ' – Lernstand sichern!' : ''}`);   // beginnt mit dem sichtbaren Text (Kritik 20, F49)
    }
    return msgs;
  }

  // Karte für Startseite / Lernstand
  function panel() {
    const xp = totalXP(), lv = levelOf(xp), s = streak(), got = BADGES.filter(b => (P.badges || {})[b[0]]);
    const last = got.slice().sort((a, b) => P.badges[b[0]] - P.badges[a[0]]).slice(0, 4);
    return `<section class="panel gpanel">
      <div class="glv"><div class="gring" style="--p:${lv.pct}"><span>${lv.n}</span></div>
        <div class="gtxt"><span class="eyebrow">Level ${lv.n}</span><b>${esc(lv.name)}</b><div class="meter sm gbar"><i style="width:${lv.pct}%"></i></div>
        <span class="note">${xp} XP${lv.kept ? ' · Level gesichert (Umstellung der Karteikarten)' : ''}${lv.next ? ` · noch ${Math.max(0, lv.next - xp)} XP bis Level ${lv.n + 1}` : ' · höchstes Level'}</span></div></div>
      <div class="gside"><div class="gstreak ${s.today ? 'on' : ''}"><b><span class="ii">${ET.ico('🔥')}</span> ${s.n}</b><span>${s.n === 1 ? 'Tag' : 'Tage'} in Folge${s.today ? '' : s.n ? ' – heute noch lernen!' : ''}</span></div>
        ${last.length ? `<a class="gbadges" href="#/profil/erfolge">${last.map(b => `<span class="gbi" title="${esc(b[2])}">${ET.ico(b[1])}</span>`).join('')}<span class="go">${got.length}/${BADGES.length} Abzeichen ansehen</span></a>` : ''}</div>
    </section>`;
  }

  // Erfolge (Lernserie, Abzeichen, XP-Aufschlüsselung) – Ordner im Profil (js/lernstand.js), alte Seite leitet um
  function erfolgeHTML() {
    const xp = totalXP(), s = streak(), parts = xpParts();
    const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push([d, !!(P.days || {})[dayKey(d)]]); }
    return `<section class="gsec"><h3>Lernserie – letzte 14 Tage</h3><div class="gdays">${days.map(([d, on]) => `<span class="${on ? 'on' : ''}" title="${d.toLocaleDateString('de-DE')}">${['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()]}</span>`).join('')}</div>
        <p class="note">Aktuell ${s.n} ${s.n === 1 ? 'Tag' : 'Tage'} in Folge · längste Serie ${bestStreak()} Tage. Ein Tag zählt, sobald du etwas lernst (Fall, Quiz, Karte …).</p></section>
      <section class="gsec"><h3>Abzeichen</h3><div class="gbgrid">${BADGES.map(b => { const t = (P.badges || {})[b[0]]; return `<div class="gb ${t ? 'on' : ''}"><span class="gbi" aria-hidden="true">${ET.ico(b[1])}</span><b>${esc(b[2])}</b><span>${esc(b[3])}</span>${t ? `<small>seit ${new Date(t).toLocaleDateString('de-DE')}</small>` : '<small>noch offen</small>'}</div>`; }).join('')}</div></section>
      <section class="gsec"><h3>So kommen deine ${xp} XP zustande</h3><ul class="checks">${parts.map(p => `<li class="${p[2] ? 'ok' : 'none'}"><span class="ic gxi" aria-hidden="true">${ET.ico(p[0])}</span><span>${esc(p[1])}<span class="why">${esc(p[3])}</span></span><span class="pts">${p[2]} XP</span></li>`).join('')}</ul>
        <p class="note">Level: ${LEVELS.map((l, i) => `${i + 1} ${l[1]} (${l[0]})`).join(' · ')}</p></section>`;
  }
  route(/^\/erfolge$/, () => { location.replace('#/profil/erfolge'); });   // alte Seite (bis Version 1.86)

  Object.assign(ET, { gamePanel: panel, gameCheck: check, erfolgeHTML, totalXP, levelOf, streak, BADGES, dayKey, fsrsMigrate, learnedCards });
  // Kritik 9, F17 / Kritik 12, F19: Sicherung fällig – erst ab etwas Lernstand (3 Fälle, 30 Fragen/Karten oder 10 Fehler), nie / älter als 7 Tage
  function backupDue() { return !!(ET.needsBackup && ET.needsBackup() && (P.runs.length >= 3 || Object.keys(P.lern || {}).length >= 30 || Object.keys(P.gaps || {}).length >= 10)); }
  ET.backupDue = backupDue;
})(window.ET);
