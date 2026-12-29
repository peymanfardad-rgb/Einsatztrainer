/* EinsatzTrainer – Profil (Lernstand, Erfolge, Sicherung, Einstellungen), Installation – startet die App */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, app, EKG, CASES, DRUGS, store, P, save, SET, applyTheme, route, render, gapList, gapDue, updateGapBadge, MODES, ROUND, CPR_SCEN, L, mastery, tfStand, exportProgress, shareProgress, canShareFile, daysSinceBackup, needsBackup } = ET;
  // ======================= Profil (Schritt 29 Teil 2): Level · Lernfortschritt · Erfolge · Sicherung · Einstellungen · Installieren =======================
  // Erreichbar über den Chip oben; #/profil/<ordner> öffnet einen Ordner (erfolge, sicherung, einstellungen, install, fortschritt).
  route(/^\/lernstand$/, () => { location.replace('#/profil'); });   // alte Seite „Lernstand“ (bis Version 1.86)
  route(/^\/profil(?:\/(\w+))?$/, (focus) => {
    const runs = P.runs.slice().reverse().slice(0, 20);
    // Ordner-Zustand merken (Gerät, Schlüssel wie früher im Lernstand): welche Bereiche offen sind
    const OPEN = store.get('et-lernstand-open', ['fortschritt']);
    if (focus && !OPEN.includes(focus)) { OPEN.push(focus); store.set('et-lernstand-open', OPEN); }
    const op = (id) => OPEN.includes(id) ? 'open' : '';
    const bar = (p) => `<span class="meter sm"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></span>`;
    // Kennzahlen je Bereich für die Kopfzeile des aufklappbaren Abschnitts
    const oldBest = (P.runs || []).some(r => !r.v);   // Durchgänge vor 1.77 (ohne Pflichtpunkte Ersteindruck, Lagerung, SAMPLER, Absaugbereitschaft)
    const played = CASES.filter(c => P.best[c.id] != null), avg = played.length ? Math.round(played.reduce((s, c) => s + P.best[c.id], 0) / played.length) : 0;
    const tfAll = L.felder.map(f => mastery(f.id)), tfK = tfAll.reduce((s, m) => s + m.k, 0);
    // Schritt 18: Tabelle wie in der Lern-Grundstruktur (S. 4), Unterthemen je Themenfeld gezählt (js/lernen.js tfStand)
    const gapKeys = new Set(gapDue().map(g => g.key)), STUFEN = [['aus', 'Ausgearbeitet'], ['wdh', 'Wiederholt'], ['reif', 'Prüfungsreif']];
    const lfZeilen = L.felder.map(f => { const s = f.subs.map(([id]) => tfStand(id, gapKeys)); return { f, n: s.length, next: (s.find(x => x.next) || {}).next, z: STUFEN.map(([k]) => s.filter(x => x[k]).length) }; });
    const lfN = lfZeilen.reduce((s, r) => s + r.n, 0), lfSum = STUFEN.map((_, i) => lfZeilen.reduce((s, r) => s + r.z[i], 0));
    const lfZelle = (z, n, i) => `<td role="cell" class="${z === n ? 'ok' : z ? '' : 'none'}"><span class="lfk" aria-hidden="true">${STUFEN[i][1]}</span><span class="lfw">${z === n ? '✓ ' : ''}${z}/${n}</span></td>`;
    const lfTab = () => `<details class="adv lfhow"><summary>So wird gezählt</summary><ul class="lfdef"><li><b>Ausgearbeitet:</b> Lernseite gelesen.</li><li><b>Wiederholt:</b> mindestens 10 verschiedene Fragen beantwortet, im Quiz oder als Karteikarte. Gibt es weniger, dann alle.</li><li><b>Prüfungsreif:</b> beides, dazu mindestens die Hälfte aller Fragen beantwortet, davon 80\u00a0% zuletzt richtig, und keine Lücke daraus fällig.</li></ul><p class="note">Der Link in jeder Zeile führt zum nächsten Schritt. Fälle, Skills und Prüfungsaufgaben zählen hier nicht mit.</p></details><table class="lft" role="table"><caption>Unterthemen je Themenfeld</caption><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Themenfeld</th>${STUFEN.map(x => `<th role="columnheader" scope="col">${x[1]}</th>`).join('')}</tr></thead>
      <tbody role="rowgroup">${lfZeilen.map(r => `<tr role="row"><th role="rowheader" scope="row"><span class="lfn">${r.f.n}. ${esc(r.f.name)}</span>${r.next ? `<a href="${r.next[1]}">${esc(r.next[0])}</a>` : '<span class="lfok">alles prüfungsreif</span>'}</th>${r.z.map((z, i) => lfZelle(z, r.n, i)).join('')}</tr>`).join('')}</tbody>
      <tfoot role="rowgroup"><tr role="row"><th role="rowheader" scope="row">Alle Themenfelder</th>${lfSum.map((z, i) => lfZelle(z, lfN, i)).join('')}</tr></tfoot></table>`;
    const cprDone = CPR_SCEN.filter(c => P.cpr[c.id] != null), cprGood = CPR_SCEN.filter(c => P.cpr[c.id] >= 85).length;
    const ekgModes = Object.entries(MODES).filter(([k]) => k !== 'lex'), ekgDone = ekgModes.filter(([k]) => P.ekg[k] != null), ekgBest = ekgDone.length ? Math.round(ekgDone.reduce((s, [k]) => s + P.ekg[k], 0) / ekgDone.length / ROUND * 100) : 0;
    const SKL = ET.SKILLS || [], skDone = SKL.filter(s => (P.skills || {})[s.id]), skOk = skDone.filter(s => P.skills[s.id].ok).length;
    const exams = P.exams || [], lastExam = exams[exams.length - 1];
    const sec = (id, icon, title, sumTxt, pct, body) => `<details class="lsec" data-o="${id}" ${op(id)}><summary><span class="lsi" aria-hidden="true">${ET.ico(icon)}</span><b>${title}</b><span class="lsn">${sumTxt}</span>${pct != null ? bar(pct) : ''}</summary><div class="lsb">${body}</div></details>`;
    // Kritik 20, F16: ganze Zeile antippbar (Link deckt sie ab), Quiz als eigener Knopf; gespielte Fälle offen, der Rest zugeklappt
    const fallZeile = (c) => { const b = P.best[c.id], n = P.runs.filter(r => r.id === c.id).length, q = b != null && ET.fqHas && ET.fqHas(c.id), qb = q ? ET.fqBest(c.id) : null;
      return `<li class="${b == null ? 'none' : b >= 85 ? 'ok' : b >= 65 ? 'part' : 'no'}"><span class="ic">${b == null ? '○' : b >= 85 ? '✓' : '◐'}</span><span><a href="#/fall/${c.id}">${esc(c.title)}</a>${b == null ? '' : `<span class="why">${n}× gespielt · Bestwert ${b}\u00a0%</span>`}</span>${q ? `<a class="btn sm" href="#/fallquiz/${c.id}" aria-label="Fachwissen-Quiz: ${esc(c.title)}">Quiz${qb != null ? ` ${qb}\u00a0%` : ''}</a>` : ''}</li>`; };
    const days = daysSinceBackup(), bkTxt = days == null ? 'noch nie gesichert' : days === 0 ? 'heute gesichert' : `vor ${days} ${days === 1 ? 'Tag' : 'Tagen'} gesichert`;
    const got = (ET.BADGES || []).filter(b => (P.badges || {})[b[0]]).length, st = ET.streak ? ET.streak() : { n: 0 };
    const fresh = !played.length && !tfK && !Object.keys(P.days || {}).length && !Object.keys(P.runde || {}).length;   // Kritik 8, F16: ohne Daten keine leeren Balken; Kritik 19, F4: jede Lernaktivität zählt (core.js: P.days), auch eine angefangene Runde
    app().innerHTML = `<div class="pagehead"><h1>Profil</h1><p>Level, Lernfortschritt, Erfolge, Sicherung und Einstellungen – alles liegt nur auf diesem Gerät.</p><p class="aprof"><a href="#/anleitung">${ET.ico('📖')} So funktioniert's – Einstieg in die App</a></p></div>
      ${fresh ? `<section class="panel welcome"><h2>Noch nichts geübt</h2><p>Nach deinem ersten Fall stehen hier Bestwerte, Fortschritt je Themenfeld und deine Abzeichen.</p><div class="row"><a class="btn primary" href="#/fall/${(CASES.filter(c => !c.kits || !c.kits.length).sort((a, b) => a.level - b.level)[0] || CASES[0]).id}">Ersten Fall spielen</a></div></section>` : ''}
      ${ET.gamePanel ? ET.gamePanel() : ''}
      ${needsBackup() ? `<section class="panel backupbar" id="bkWarn"><span>${ET.ico('💾')} <b>${days == null ? 'Dein Lernstand wurde noch nie gesichert.' : `Letzte Sicherung vor ${days} Tagen.`}</b> Er liegt nur in diesem Browser – sichere ihn regelmäßig.</span>
        <span class="row"><button class="btn primary sm" id="bkNow">Jetzt sichern</button><a class="btn sm" href="#/profil/sicherung">Teilen / Übertragen</a></span></section>` : ''}
      ${fresh ? '' : `<details class="panel folder" data-o="fortschritt" ${op('fortschritt')}><summary><span class="fic" aria-hidden="true">${ET.ico('📊')}</span><h2 class="hb">Lernfortschritt</h2><span class="note">9 Bereiche</span></summary>
        <div class="lsecs">
        ${oldBest ? '<p class="note lsold">Einige Bestwerte stammen aus einer älteren, einfacheren Bewertung (ohne Ersteindruck, Lagerung, SAMPLER und Absaugbereitschaft) und bleiben erhalten.</p>' : ''}
        ${sec('faelle', '🚑', 'Fälle', `${played.length}/${CASES.length} gespielt${played.length ? ` · Ø ${avg} %` : ''}`, played.length / CASES.length * 100,
          `${played.length ? `<ul class="checks zl zq">${played.map(fallZeile).join('')}</ul>` : ''}${played.length < CASES.length ? `<details class="adv zoffen"><summary>Noch nicht gespielt (${CASES.length - played.length})</summary><ul class="checks zl">${CASES.filter(c => P.best[c.id] == null).map(fallZeile).join('')}</ul></details>` : ''}`)}
        ${sec('themen', '🎓', 'Themenfelder', `${lfSum[0]}/${lfN} ausgearbeitet · ${lfSum[2]} prüfungsreif · ${gapKeys.size} ${gapKeys.size === 1 ? 'Lücke' : 'Lücken'} fällig`, lfSum[0] / lfN * 100,
          `${lfTab()}<p class="note">Wissenslücke: ${gapKeys.size} fällig · ${gapList().filter(g => !(g.s && g.s.c.state === ET.SRS.F.State.Review)).length} in Arbeit · ${gapList().filter(g => g.s && g.s.c.state === ET.SRS.F.State.Review).length} gelernt · <a href="#/karten">Karten wiederholen</a>: ${ET.SRS.summary().learned} von ${ET.SRS.summary().total} gelernt</p>`)}
        ${sec('mega', '⚡', 'Reanimation (Megacode)', `${cprDone.length}/${CPR_SCEN.length} gespielt · ${cprGood} sicher`, cprDone.length / CPR_SCEN.length * 100,
          `<ul class="checks zl">${CPR_SCEN.map(c => { const b = P.cpr[c.id]; const cl = b == null ? 'none' : b >= 85 ? 'ok' : b >= 65 ? 'part' : 'no'; return `<li class="${cl}"><span class="ic">${b == null ? '○' : b >= 85 ? '✓' : '◐'}</span><span><a href="#/reanimation/megacode/${c.id}">${esc(c.title)}</a></span><span class="pts">${b == null ? '–' : b + ' %'}</span></li>`; }).join('')}</ul>`)}
        ${sec('skills', '🖐️', 'Skill-Trainer', `${skOk}/${SKL.length} bestanden${skDone.length ? ` · ${skDone.length} geübt` : ''}`, SKL.length ? skOk / SKL.length * 100 : 0,
          `<ul class="checks zl">${SKL.map(s => { const r = (P.skills || {})[s.id]; const cl = !r ? 'none' : r.ok ? 'ok' : 'part'; return `<li class="${cl}"><span class="ic">${!r ? '○' : r.ok ? '✓' : '◐'}</span><span><a href="#/skills/${s.id}">${esc(s.name)}</a><span class="why">${r ? r.n + '× geübt' : 'noch nicht geübt'}</span></span><span class="pts">${r ? r.best + ' %' : '–'}</span></li>`; }).join('')}</ul>`)}
        ${ET.SICHT ? sec('sichtung', '🚨', 'Sichtung', `${ET.siGut()}/${ET.SICHT.lagen.length} Lagen am Trainingsziel`, ET.siGut() / ET.SICHT.lagen.length * 100, `<ul class="checks zl">${ET.SICHT.lagen.concat([{ id: 'mix', t: 'Gemischt' }], (ET.MANV || []).map(e => ({ id: e.id, t: e.t, h: 'einsatz/' + e.id }))).map(l => { const r = ((P.sichtung || {}).r || {})[l.id]; return `<li class="${!r ? 'none' : r.ok ? 'ok' : 'part'}"><span class="ic">${!r ? '○' : r.ok ? '✓' : '◐'}</span><span><a href="#/sichtung/${l.h || l.id}">${esc(l.t)}</a><span class="why">${r ? r.n + '× geprüft' : 'noch nicht geprüft'}</span></span><span class="pts">${r ? r.best + ' %' : '–'}</span></li>`; }).join('')}</ul>`) : ''}
        ${sec('ekg', '📈', 'EKG-Trainer', `${ekgDone.length}/${ekgModes.length} Modi${ekgDone.length ? ` · Ø ${ekgBest} %` : ''}`, ekgDone.length ? ekgBest : 0,
          `<ul class="checks zl">${ekgModes.map(([k, m]) => `<li class="${P.ekg[k] == null ? 'none' : P.ekg[k] >= 8 ? 'ok' : 'part'}"><span class="ic">${P.ekg[k] == null ? '○' : '✓'}</span><span><a href="#/ekg/${k}">${m.t}</a></span><span class="pts">${P.ekg[k] == null ? '–' : P.ekg[k] + '/' + ROUND}</span></li>`).join('')}</ul>`)}
        ${(() => { const t = (P.klausur || {}).t || {}, ids = Object.keys(t), all = Object.values((window.ET_PRUEF || { module: {} }).module).reduce((s, m) => s + (m.n || 0), 0), si = ids.filter(k => (t[k].g || []).length >= 2).length;
          return sec('aufgaben', '⚖️', 'Offene Prüfungsaufgaben', `${ids.length}/${all} geübt · ${si} sicher`, all ? si / all * 100 : 0, `<p>Sicher ist eine Aufgabe, wenn du sie an zwei Tagen mit mindestens 70 % gelöst hast.</p><p><a href="#/pruefung">Zum Tab Prüfung</a></p>`); })()}
        ${sec('pruefung', '📝', 'Schnelltest', lastExam ? `zuletzt ${lastExam.total} % · ${lastExam.pass ? 'am Trainingsziel' : 'noch nicht am Trainingsziel'}` : 'noch keine', lastExam ? lastExam.total : null,
          exams.length ? `<ul class="checks">${exams.slice().reverse().slice(0, 5).map(h => `<li class="${h.pass ? 'ok' : 'no'}"><span class="ic">${h.pass ? '✓' : '✗'}</span><span>${new Date(h.at).toLocaleDateString('de-DE')}<span class="why">Fall ${h.case} % · Fragen ${h.quiz} % · Megacode ${h.cpr} %</span></span><span class="pts">${h.total} %</span></li>`).join('')}</ul>` : '<p class="empty">Noch keine Simulation. <a href="#/pruefung">Jetzt starten</a></p>')}
        ${sec('letzte', '📋', 'Letzte Fälle', runs.length ? `${runs.length} zuletzt gespielt` : 'noch keine', null,
          runs.length ? `<ul class="checks zl">${runs.map(r => { const c = CASES.find(x => x.id === r.id); return `<li class="${r.pct >= 85 ? 'ok' : r.pct >= 65 ? 'part' : 'no'}"><span class="ic">•</span><span>${c && ET.fcDebAt && ET.fcDebAt(r.id, r.at) ? `<a href="#/fall/${r.id}/auswertung/${r.at}">${esc(c.title)}</a>` : esc(c ? c.title : r.id)}<span class="why">${new Date(r.at).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} · ${r.t} min · ${r.err} Fehler</span></span><span class="pts">${r.pct} %</span></li>`; }).join('')}</ul>` : '<p class="empty">Noch keine Fälle gespielt.</p>')}
        </div>
      </details>`}
      <div class="folders lsfold">
        <details class="panel folder" data-o="erfolge" ${op('erfolge')}><summary><span class="fic" aria-hidden="true">${ET.ico('🏅')}</span><h2 class="hb">Erfolge</h2><span class="note">${got ? `${got}/${(ET.BADGES || []).length} Abzeichen` : `${(ET.BADGES || []).length} Abzeichen zu holen`}${st.n ? ` · <span class="ii">${ET.ico('🔥')}</span> ${st.n} ${st.n === 1 ? 'Tag' : 'Tage'}` : ''}</span></summary><div class="lsb">${ET.erfolgeHTML ? ET.erfolgeHTML() : ''}</div></details>
        <details class="panel folder" data-o="sicherung" ${op('sicherung')}><summary><span class="fic" aria-hidden="true">${ET.ico('💾')}</span><h2 class="hb">Sicherung & Übertragen</h2><span class="note${needsBackup() ? ' bkdue' : ''}">${bkTxt}</span></summary><div class="lsb">
          <div class="row"><button class="btn primary" id="exp">Lernstand sichern (Datei)</button>${canShareFile() ? '<button class="btn" id="share">Teilen / auf anderes Gerät</button>' : ''}<label class="btn">Sicherung laden<input type="file" id="imp" accept="application/json" hidden></label></div>
          <p class="note">Letzte Sicherung: ${days == null ? 'noch nie' : days === 0 ? 'heute' : `vor ${days} Tagen`}. Übertragen auf ein anderes Gerät: Datei sichern oder teilen (z.B. per Messenger, E-Mail, Cloud), dort „Sicherung laden“. Die Datei enthält auch deinen Karteikarten-Plan mit allen Bewertungen.</p>
          <p class="note" id="msg"></p>
        </div></details>
        <details class="panel folder" data-o="einstellungen" ${op('einstellungen')}><summary><span class="fic" aria-hidden="true">${ET.ico('⚙️')}</span><h2 class="hb">Einstellungen</h2><span class="note">Darstellung, Ton, Karteikarten</span></summary><div class="lsb">
          <h3 class="sr-only">Einstellungen</h3>${ET.updateRowHTML ? ET.updateRowHTML() : ''}
          <label class="field">Darstellung <select id="theme"><option value="auto">Wie das Gerät</option><option value="light">Hell</option><option value="dark">Dunkel</option></select></label>
          <label class="field"><input type="checkbox" id="beepSet" ${SET.beep ? 'checked' : ''}> Monitor-Ton standardmäßig an</label>
          <h4>Karteikarten</h4>
          <label class="field">Neue Karten pro Tag <input type="number" id="srsNew" min="0" max="200" step="1" inputmode="numeric" value="${ET.SRS.cfg().newPerDay}"></label>
          <label class="field">Gewünschte Merkquote <select id="srsRet">${[70, 75, 80, 85, 88, 90, 92, 94, 95, 97].map(p => `<option value="${p}" ${Math.round(ET.SRS.cfg().retention * 100) === p ? 'selected' : ''}>${p} %</option>`).join('')}</select></label>
          <p class="note">Merkquote = wie viel Prozent der Karten du beim Wiederholen noch wissen sollst. Höher = Karten kommen früher wieder, also mehr Wiederholungen pro Tag. Gilt ab der nächsten Bewertung.</p>
          <details class="adv"><summary>Für Fortgeschrittene</summary>
            <p class="note">Planungsverfahren: ${esc(ET.SRS.version)} (wie Anki). Die Tabelle enthält jede Bewertung mit Zeitpunkt – z.B. zum Auswerten in einer Tabellenkalkulation.</p>
            <div class="row"><button class="btn" id="srsCsv">Bewertungen als Tabelle (CSV) exportieren</button><span class="note" id="srsLogN"></span></div></details>
          <div class="row" id="oldbk" hidden><button class="btn" id="oldbkDl">Stand vor der Umstellung herunterladen</button><span class="note" id="oldbkN"></span></div>
          <h4>Zurücksetzen</h4>
          <div class="row"><button class="btn bad" id="reset">Alles zurücksetzen</button><span class="note">Löscht deinen gesamten Fortschritt auf diesem Gerät, auch Level, Abzeichen und Lernserie. Deine Notizen, Begriffe und Einstellungen bleiben. Vorher sichern.</span></div>
        </div></details>
        <details class="panel folder" data-o="install" ${op('install')}><summary><span class="fic" aria-hidden="true">${ET.ico('📲')}</span><h2 class="hb">App installieren</h2><span class="note">${isInstalled() ? 'installiert' : 'für den Startbildschirm'}</span></summary><div class="lsb"><p>Als installierte App startet der EinsatzTrainer vom Startbildschirm wie eine normale App und funktioniert ohne Internet.</p>${isInstalled() ? '<p class="note"><b>✓ Die App läuft bereits als installierte App.</b></p>' : '<button class="btn primary" id="inst">Jetzt installieren</button><div id="instmsg"></div>'}<p class="note">Inhalte: ${CASES.length} Fälle · ${DRUGS.length} Medikamente · ${Object.keys(EKG.INFO).length - 1} Rhythmen · Version ${window.ET_VERSION}</p>${window.ET_SAA ? `<p class="note" id="saaprof">${ET.ico('📚')} ${esc(window.ET_SAA.text())}</p>` : ''}</div></details>
      </div>`;
    // geöffnete Bereiche merken
    app().querySelectorAll('details[data-o]').forEach(el => el.addEventListener('toggle', () => {
      const s = new Set(store.get('et-lernstand-open', ['fortschritt'])); el.open ? s.add(el.dataset.o) : s.delete(el.dataset.o); store.set('et-lernstand-open', [...s]);
    }));
    $('#theme').value = SET.theme;
    $('#theme').onchange = (e) => { SET.theme = e.target.value; store.set('et-settings', SET); applyTheme(); };
    $('#beepSet').onchange = (e) => { SET.beep = e.target.checked; store.set('et-settings', SET); };
    $('#srsNew').onchange = (e) => { ET.SRS.setConfig({ newPerDay: e.target.value }); e.target.value = ET.SRS.cfg().newPerDay; };
    $('#srsRet').onchange = (e) => { ET.SRS.setConfig({ retention: +e.target.value / 100 }); };
    $('#srsCsv').onclick = () => ET.SRS.exportCSV();
    ET.SRS.logCount().then(n => { const el = $('#srsLogN'); if (el) el.textContent = `${n} Bewertungen gespeichert`; });
    // Sicherung, die bei der Umstellung auf FSRS automatisch angelegt wurde (js/gamify.js fsrsMigrate)
    ET.SRS.backupGet().then(bk => {
      if (!bk || !$('#oldbk')) return;
      $('#oldbk').hidden = false; $('#oldbkN').textContent = `Alte Lernkartei, gesichert am ${new Date(bk.at).toLocaleDateString('de-DE')} (Version ${bk.version})`;
      $('#oldbkDl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(bk.data)], { type: 'application/json' })); a.download = `einsatztrainer-vor-fsrs-${new Date(bk.at).toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
    });
    $('#exp').onclick = async () => { await exportProgress(); render(); };
    if ($('#bkNow')) $('#bkNow').onclick = async () => { await exportProgress(); render(); };
    // #/profil/<ordner>: geöffneten Ordner in den Blick holen
    if (focus) { const f = app().querySelector(`details[data-o="${focus}"]`); if (f && f.scrollIntoView) f.scrollIntoView({ block: 'start' }); }
    if ($('#share')) $('#share').onclick = async () => { if (await shareProgress()) render(); };
    // Sicherung laden: Karteikarten (P.srs, Wissenslücke, Review-Log) nur aus Sicherungen ab der FSRS-Umstellung (fsrsStart);
    // ältere Dateien bringen alles andere mit, die Karten beginnen dann neu (wie bei der Umstellung).
    $('#imp').onchange = async (e) => {
      try {
        const d = JSON.parse(await e.target.files[0].text()); if (typeof d !== 'object' || !d.best) throw 0;
        const fsrs = !!d.fsrsStart;
        Object.assign(P, { best: d.best || {}, runs: Array.isArray(d.runs) ? d.runs : [], ekg: d.ekg || {}, cpr: d.cpr || {}, lern: d.lern || {}, lernSeen: d.lernSeen || {}, heranSeen: d.heranSeen || {}, fallquiz: d.fallquiz || {}, klausur: d.klausur || P.klausur || {}, skills: d.skills || {}, sichtung: d.sichtung || {}, runde: d.runde || {}, skillsL: d.skillsL || {}, uebergabe: d.uebergabe || {}, szenarien: d.szenarien || P.szenarien || {}, days: { ...(d.days || {}), ...(P.days || {}) }, notizen: { ...(P.notizen || {}), ...(d.notizen || {}) }, drugNotes: { ...(P.drugNotes || {}), ...(d.drugNotes || {}) }, recent: Array.isArray(d.recent) ? d.recent : (P.recent || []), cprRuns: d.cprRuns || [], exams: d.exams || [], badges: { ...(d.badges || {}), ...(P.badges || {}) },
          gaps: fsrs ? d.gaps || {} : {}, srs: fsrs ? d.srs || {} : {}, srsRev: fsrs ? d.srsRev || {} : {}, srsClear: fsrs ? d.srsClear || {} : {}, lvlFloor: Math.max(P.lvlFloor || 0, d.lvlFloor || 0), fsrsStart: d.fsrsStart || P.fsrsStart || Date.now() });
        delete P.exam; delete P.srsDay; delete P.fsrsNotice;
        [...ET.SRS.REG.keys()].filter(id => /^gap:/.test(id)).forEach(ET.SRS.unregister); ET.gapSync(); if (ET.siNachziehen) ET.siNachziehen();
        if (fsrs) await ET.SRS.logImport(d._revlog || []);
        if (ET.begriffe) ET.begriffe.build();
        save(); render();
      } catch (err) { $('#msg').textContent = 'Die Datei ist keine gültige Sicherung.'; }
    };
    // Alles zurücksetzen (1.163.1): der ganze Fortschritt; es bleiben P.notizen, P.drugNotes, P.recent und die Einstellungen (et-settings)
    $('#reset').onclick = async () => {
      if (!(await ET.ask('Gesamten Fortschritt löschen? Fälle samt Auswertungen, Karten, Quiz, Prüfungen, Level, Abzeichen und Lernserie sind danach weg. Deine Notizen, Begriffe und Einstellungen bleiben. Zurückholen geht nur mit einer Sicherung; die gespeicherten Auswertungen sind darin nicht enthalten.', 'Löschen', 'Abbrechen', 'bad'))) return;
      [...ET.SRS.REG.keys()].filter(id => /^gap:/.test(id)).forEach(ET.SRS.unregister); ET.SRS.logClear();
      Object.assign(P, { best: {}, runs: [], ekg: {}, cpr: {}, lern: {}, lernSeen: {}, heranSeen: {}, fallquiz: {}, klausur: {}, skills: {}, sichtung: {}, runde: {}, skillsL: {}, uebergabe: {}, szenarien: {}, badges: {}, days: {}, gaps: {}, srs: {}, srsRev: {}, srsClear: {}, cprRuns: [], exams: [] });
      delete P.exam; delete P.heute; delete P.srsDay; delete P.lvlFloor; delete P.lvlSeen; if (ET.fcDebClear) ET.fcDebClear();
      save(false); updateGapBadge(); render(); };   // save(false): Löschen ist kein Lerntag
    if ($('#inst')) $('#inst').onclick = installApp;
  });

  // ---------------- Installation & Offline ----------------
  // Der Browser bietet das Installationsfenster nur manchmal an (einmalig, nicht auf iPhone/Firefox).
  // Deshalb: Fenster nutzen, wenn vorhanden – sonst immer eine passende Schritt-für-Schritt-Anleitung zeigen.
  let deferredPrompt = null;
  const isInstalled = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferredPrompt = e;
    const m = $('#instmsg'); if (m && m.textContent) m.innerHTML = '<p class="note"><b>Jetzt geht es auch per Knopf:</b> tippe noch einmal auf „Jetzt installieren“.</p>';
  });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; const m = $('#instmsg'); if (m) m.innerHTML = '<p class="note"><b>✓ Installiert.</b> Du findest den EinsatzTrainer jetzt auf deinem Startbildschirm bzw. bei deinen Apps.</p>'; });
  function installHelp() {
    const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const android = /Android/.test(ua), edge = /Edg\//.test(ua), firefox = /Firefox|FxiOS/.test(ua), samsung = /SamsungBrowser/.test(ua);
    if (!window.isSecureContext) return '<p><b>Hier ist keine Installation möglich:</b> Die Seite ist nicht über eine sichere Verbindung (https) geöffnet. Installieren geht erst, wenn die App online ist (z.B. Netlify-Adresse mit https://). Auf dem PC zum Testen: <code>http://localhost:8765</code> statt der IP-Adresse verwenden.</p>';
    if (ios) return '<p><b>iPhone/iPad:</b> Seite in <b>Safari</b> öffnen → unten auf <b>Teilen</b> (Quadrat mit Pfeil nach oben) → <b>„Zum Home-Bildschirm“</b> → „Hinzufügen“.</p>';
    if (android && samsung) return '<p><b>Samsung Internet:</b> Menü ☰ unten rechts → <b>„Seite hinzufügen zu“</b> → <b>„Startbildschirm“</b>.</p>';
    if (android && firefox) return '<p><b>Firefox (Android):</b> Menü ⋮ → <b>„Installieren“</b> bzw. „Zum Startbildschirm hinzufügen“.</p>';
    if (android) return '<p><b>Android (Chrome):</b> Menü <b>⋮</b> oben rechts → <b>„App installieren“</b> oder „Zum Startbildschirm hinzufügen“ → bestätigen.</p>';
    if (edge) return '<p><b>Microsoft Edge (PC):</b> Menü <b>⋯</b> oben rechts → <b>„Apps“</b> → <b>„Diese Website als App installieren“</b>. Oder das kleine App-Symbol rechts in der Adressleiste anklicken.</p>';
    if (firefox) return '<p><b>Firefox (PC)</b> kann Web-Apps nicht installieren. Öffne die Seite in Chrome oder Edge.</p>';
    return '<p><b>Chrome (PC):</b> Symbol „Installieren“ rechts in der Adressleiste anklicken, oder Menü <b>⋮</b> → <b>„Streamen, speichern und teilen“</b> → <b>„Seite als App installieren“</b>.</p>';
  }
  async function installApp() {
    const m = $('#instmsg'), p = deferredPrompt;
    if (p) {
      deferredPrompt = null;   // das Fenster kann der Browser nur einmal anbieten
      try {
        await p.prompt();
        const r = await p.userChoice;
        if (r && r.outcome === 'accepted') { if (m) m.innerHTML = '<p class="note">Wird installiert …</p>'; return; }
        if (m) m.innerHTML = '<p class="note">Installation abgebrochen. So geht es jederzeit von Hand:</p>' + installHelp();
        return;
      } catch (err) { /* Browser hat das Fenster verweigert → Anleitung */ }
    }
    if (m) m.innerHTML = `<div class="instbox"><p><b>Dein Browser bietet die Installation per Knopf gerade nicht an.</b> Chrome erlaubt das erst, wenn die Seite etwa 30 Sekunden benutzt wurde, und eine Weile gar nicht, wenn das Angebot schon einmal abgelehnt wurde. <b>Über das Browser-Menü geht es immer:</b></p>${installHelp()}<p class="note">Steht im Menü nur „Zum Startbildschirm hinzufügen“, geht das auch – die App funktioniert dann genauso.</p></div>`;
  }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  const net = () => { const o = $('#offline'); if (o) o.hidden = navigator.onLine; };
  window.addEventListener('online', net); window.addEventListener('offline', net); net();

  Object.assign(ET, { net, installApp, isInstalled, installHelp });
  render();
})(window.ET);
