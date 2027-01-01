/* EinsatzTrainer – Startseite */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, app, CASES, P, route, gapDue, L, caseSub, CPR_SCEN, render } = ET;
  const DAY0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

  // ---------- Heute empfohlen: aus Lernstand, Wissenslücke und Fällen ----------
  function recommendations() {
    const recs = [];
    // Karteikarten (FSRS): fällige zuerst, dann neue bis zum Tageslimit – Wissenslücke ist dabei
    const q = ET.SRS.queue(null), due = q.learn.length + q.review.length, gd = gapDue().length;
    if (due || q.fresh.length) recs.push({ i: '🃏', t: due ? `${due} ${due === 1 ? 'Karte' : 'Karten'} fällig${q.fresh.length ? ` · ${q.fresh.length} neu` : ''}` : `${q.fresh.length} neue Karten für heute`, d: gd ? `Davon ${gd} aus der Wissenslücke – Fehler wiederholen, solange sie frisch sind.` : 'Alle Bereiche der App: fällige zuerst, dann neue.', h: '#/karten/lernen' });
    // Kritik 13, F7: letzter Fall unter 65 % (letzte 3 Tage) → zuerst dessen Lernseite, sonst Fachwissen-Quiz, sonst Fehler üben
    const lr = P.runs[P.runs.length - 1], lc = lr && (lr.pct < 65 || lr.gef) && Date.now() - lr.at < 3 * 864e5 && CASES.find(x => x.id === lr.id);
    if (lc) {
      const sub = caseSub(lc), S = (ET.SUBS || {})[sub], of = `Zum Fall „${lc.title}“ (${lr.pct} %${lr.gef ? ', Patient gefährdet' : ''})`;
      if (ET.THEMEN && ET.THEMEN[sub]) recs.push({ i: '📖', t: `Nacharbeiten: ${S ? S.name : 'Lernseite'}`, d: `${of} – erst lesen, dann nochmal spielen.`, h: `#/lernen/thema/${sub}`, x: 'nach' });
      else if (ET.fqHas && ET.fqHas(lc.id)) recs.push({ i: '🎓', t: `Nacharbeiten: Fachwissen-Quiz „${lc.title}“`, d: `${of} – das Wissen hinter dem Fall.`, h: `#/fallquiz/${lc.id}`, x: 'nach' });
      else recs.push({ i: '🎓', t: `Nacharbeiten: Fehler aus „${lc.title}“`, d: `${of} – die fehlenden Punkte als Karten.`, h: `#/luecken/fall/${lc.id}`, x: 'nach' });
    }
    const weak = ET.tfSchwach(), wm = weak.m;
    // noch nichts geübt: kein „schwächstes Themenfeld (0 %)“, sondern ein Einstieg (Impeccable Kritik 2, F5)
    const noData = weak.art === 'neu';
    if (weak) recs.push(noData ? { i: '🎓', t: `Guter Einstieg: Themenfeld ${L.felder[0].n} – ${L.felder[0].name}`, d: 'Noch nichts geübt – 10 Fragen zum Start.', h: `#/lernen/quiz/${L.felder[0].id}/10` }
      : { i: '🎓', t: `Quiz: Themenfeld ${weak.f.n} – ${weak.f.name}`, d: weak.art === 'schwach' ? `Dein schwächstes Themenfeld: ${wm.k} von ${wm.a} beantworteten Fragen und Karten richtig, ${wm.n - wm.a} noch offen. 10 Fragen.` : wm.a ? `Hier hast du am wenigsten geübt: ${wm.a} von ${wm.n} Fragen und Karten. 10 Fragen.` : 'Hier hast du noch nichts geübt. 10 Fragen.', h: `#/lernen/quiz/${weak.f.id}/10` });   // Kritik 14, F10: nicht „schwächstes (0 %)“ nach den ersten Karten
    const subsOf = new Set(weak ? weak.f.subs.map(x => x[0]) : []);
    const unplayed = CASES.filter(c => P.best[c.id] == null), cats = new Set(CASES.filter(c => P.best[c.id] != null).map(c => c.cat));
    const c = unplayed.find(x => subsOf.has(caseSub(x)) && !cats.has(x.cat)) || unplayed.find(x => subsOf.has(caseSub(x))) || unplayed.sort((a, b) => a.level - b.level)[0]
      || CASES.filter(x => P.best[x.id] < 85).sort((a, b) => P.best[a.id] - P.best[b.id])[0];
    // Schritt 19 (1.180.0): der dritte Platz wechselt täglich – Fall, EKG, Megacode, Lernseite, Skill, Simulation
    const fest = recs.length, wechsel = []; const vor = (o) => wechsel.push(o);
    if (c) vor({ i: '🚑', t: `Fall: ${c.title}`, d: P.best[c.id] == null ? `Noch nicht gespielt · ${c.cat}` : `Bestwert ${P.best[c.id]} % – nochmal versuchen`, h: `#/fall/${c.id}` });
    if (P.ekg.rhythm == null || P.ekg.rhythm < 8) vor({ i: '💓', t: 'EKG: Rhythmus erkennen', d: P.ekg.rhythm == null ? `${Object.keys(ET.EKG.INFO).length - 1} Rhythmen – noch keine Runde gespielt.` : `Bestwert ${P.ekg.rhythm}/10 – Ziel 8.`, h: '#/ekg/rhythm' });
    else if (P.ekg.shock == null || P.ekg.shock < 9) vor({ i: '⚡', t: 'EKG: Schockbar oder nicht?', d: 'Inklusive feinem Kammerflimmern und Torsade.', h: '#/ekg/shock' });
    const cpr = CPR_SCEN.find(x => P.cpr[x.id] == null) || CPR_SCEN.find(x => P.cpr[x.id] < 85);
    if (cpr) vor({ i: '❤️', t: `Megacode: ${cpr.title}`, d: P.cpr[cpr.id] == null ? 'Noch nicht gespielt.' : `Bestwert ${P.cpr[cpr.id]} %.`, h: `#/reanimation/megacode/${cpr.id}` });
    const lastExam = (P.exams || []).slice(-1)[0];
    if (P.runs.length >= 5 && (!lastExam || Date.now() - lastExam.at > 7 * 864e5)) vor({ i: '📝', t: 'Schnelltest', d: lastExam ? 'Letzter Schnelltest ist über eine Woche her.' : 'Fall, 30 Fragen und Megacode.', h: '#/pruefung/simulation' });
    const seite = weak && !noData && weak.f.subs.map(x => x[0]).find(s => ET.THEMEN && ET.THEMEN[s] && !(P.lernSeen || {})[s]);
    if (seite) vor({ i: '📖', t: `Lesen: ${ET.SUBS[seite].name}`, d: `Lernseite aus ${weak.art === 'schwach' ? 'deinem schwächsten Themenfeld' : 'dem Themenfeld, das du am wenigsten geübt hast'}, noch ungelesen.`, h: '#/lernen/thema/' + seite });
    const sk = ET.planNextSkill && P.runs.length ? ET.planNextSkill() : null, skAt = sk && ((P.skills || {})[sk.id] || {}).at;
    if (sk && (!skAt || Date.now() - skAt > 21 * 864e5)) vor({ i: '🖐️', t: `Skill: ${sk.name}`, d: skAt ? 'Über drei Wochen nicht geübt.' : (P.skills || {})[sk.id] ? 'Länger nicht geübt.' : (P.skillsL || {})[sk.id] ? 'Im Lernmodus geübt, jetzt als Prüfung.' : 'Noch nicht geübt, Start im Lernmodus.', h: ET.skillHref(sk.id) });
    const tag = Math.floor(DAY0() / 864e5) % Math.max(1, wechsel.length), wahl = P.runs.length ? [...wechsel.slice(tag), ...wechsel.slice(0, tag)] : wechsel;   // ohne ersten Fall: Fall zuerst
    recs.splice(fest, 0, ...wahl);
    return recs.slice(0, 6);   // Heute zeigt höchstens 3 (Karten / Erster Fall werden dort ausgefiltert)
  }
  // zuletzt angefangene Runde; die Sichtung hat einen eigenen Zwischenstand (Kritik 21, F22)
  const angefangen = () => [ET.runde.neueste(), ET.siOffen ? ET.siOffen() : null].filter(Boolean).sort((a, b) => b.at - a.at)[0] || null;
  let PLAN = null;
  function todayHTML(first, skip, haupt) {   PLAN = null;   // haupt = mit Lernplan: nächster Punkt als Hauptknopf
      // first = erster Besuch: nur eine Empfehlung (Impeccable Kritik 2, F4); skip = Link, der schon als Knopf oben steht
    const t0 = DAY0();
    const runs = P.runs.filter(r => r.at >= t0).length, cpr = (P.cprRuns || []).filter(r => r.at >= t0).length;
    const ans = Object.values(P.lern || {}).filter(x => x.last >= t0).length;
    // fällige Karten und die Wissenslücke stehen unten in „Wiederholen“ (Kritik 10, F12: keine zweite Wissenslücke-Empfehlung mehr)
    // Kritik 19, F23: alle Übungen, nur was heute wirklich dran war
    const hz = P.heute && P.heute.k === new Date().toDateString() ? P.heute : {}, auf = Object.values((P.klausur || {}).t || {}).filter(x => x.at >= t0).length, ex = (P.exams || []).filter(x => x.at >= t0).length;
    const teile = [[runs, 'Fall', 'Fälle'], [cpr, 'Megacode', 'Megacodes'], [hz.ekg, 'EKG-Runde', 'EKG-Runden'], [hz.skill, 'Skill', 'Skills'], [hz.sicht, 'Sichtung', 'Sichtungen'], [auf, 'Prüfungsaufgabe', 'Prüfungsaufgaben'], [ex, 'Schnelltest', 'Schnelltests'], [ans, 'Frage / Karte', 'Fragen / Karten']].filter(x => x[0]).map(([z, e, m]) => `${z} ${z === 1 ? e : m}`);
    const erl = teile.length ? `<p class="note">Heute erledigt: ${teile.join(' · ')}</p>` : '';
    // angefangene Runde (Quiz, EKG, Skill, Sichtung …) zuerst, nur „Nacharbeiten“ nach einem schwachen Fall steht davor (Kritik 19, F5)
    const w = angefangen(), wr = w && [w.h, w.ic, 'Weitermachen: ' + w.t, w.d];
    // Lernplan (js/plan.js): eigene Tagesliste statt der Empfehlungen; nach einem schwachen Fall bleibt „Nacharbeiten“ dabei
    const na = recommendations().find(r => r.x === 'nach'), pl = ET.planToday && ET.planToday(erl, [na && [na.h, na.i, na.t, na.d], wr].filter(Boolean), haupt); if (pl) { PLAN = pl; return pl.html; }
    const sv = ET.savedCase && ET.savedCase();   // Kritik 21, F26: der laufende Fall steht schon oben als „Fall fortsetzen“
    const recs = recommendations().filter(r => r.h !== '#/karten/lernen' && r.h !== '#/luecken/lernen' && r.h !== skip && !(sv && r.h === sv.href) && !(w && r.h === w.h)).slice(0, first ? 1 : w ? 2 : 3);
    return `<section class="panel today"><h2>${first ? 'Als Nächstes' : 'Heute empfohlen'}</h2>
      ${erl}
      ${recs.length || wr ? `<div class="recs">${ET.hubRows(((z) => { if (wr) z.splice(recs[0] && recs[0].x === 'nach' ? 1 : 0, 0, wr); return z; })(recs.map(r => [r.h, r.i, r.t, r.d])))}</div>` : '<p class="note">Für heute ist alles erledigt.</p>'}${first || !ET.planToday ? '' : '<p class="note">Prüfung in Sicht? <a href="#/pruefung/plan">Lernplan erstellen →</a></p>'}</section>`;
  }
  // „Wiederholen“: Wissenslücke zuerst, dann fällige Karten, dann alle Decks als kompakte Liste
  function reviewHTML() {
    const S = ET.SRS, s = S.summary(null), n = S.queue(null).all.length, viel = ET.srsPortion(n), gd = gapDue().length, gn = (ET.gapList ? ET.gapList() : []).length;
    const decks = (ET.DECK_NAMES || []).filter(([k]) => k !== 'luecke');
    return `<section class="panel wdh"><h2>Wiederholen</h2>
      ${ET.hubRows([
        // hervorgehoben wird, wo Arbeit fällig ist (Impeccable Kritik 4, F36); Gesamtzahl der Karten steht im Profil
        ['#/luecken', '🧩', 'Wissenslücke', gn ? `${gd} fällig · ${gn} Fehler gespeichert` : 'Noch keine Fehler – Falsches landet automatisch hier', null, gd ? 'hl' : ''],   // Kritik 10, F12: Zahl steht in der Zeile, kein zweites Badge
        // Kritik 22, F23: bei vielen Karten eine Portion von 20 statt „(192)“, alle bleiben einen Tipp entfernt
        [viel ? '#/karten/lernen/20' : '#/karten/lernen', '🃏', viel ? '20 Karten, etwa 5 Minuten' : n ? `Karteikarten lernen (${n})` : 'Karteikarten lernen', `${s.due} fällig · ${s.fresh} neu heute${viel && s.due ? ' · am längsten fällige zuerst' : ''}`, null, !gd && n && !PLAN ? 'hl' : '']
      ])}${viel ? `<p class="note"><a class="pmore" href="#/karten/lernen">Alle ${n} Karten lernen →</a></p>` : ''}
      <details class="decks"><summary>Alle Decks (${decks.length})</summary>
        ${ET.deckRows(decks.map(([k, ic, name]) => [k, ic, name]), false)}
        <p class="note"><a href="#/karten">Alle Karteikarten und schwierige Karten →</a></p></details></section>`;
  }
  // ======================= Tab „Heute“ (Startseite, Schritt 29) =======================
  // Reihenfolge: Schnellaktionen · Heute empfohlen (max. 3) · Wiederholen. Level/XP, Sicherung (Warnpunkt) und Installieren: Profil-Chip oben.
  route(/^\/$/, () => {
    const lastRun = P.runs[P.runs.length - 1];
    const lastCase = lastRun && CASES.find(c => c.id === lastRun.id);
    // laufender Fall (gespeichert, js/faelle.js) → „Fall fortsetzen“ zuerst; sonst „Letzter Fall“ (nochmal spielen)
    const sv = ET.savedCase && ET.savedCase();
    const resume = sv ? `<a class="btn primary big" href="${sv.href}" id="resumeCase" title="Dort weitermachen, wo du aufgehört hast">Fall fortsetzen: ${esc(sv.title)} · Minute ${sv.t}</a>` : '';
    // Erster Besuch (Impeccable F18 / Onboarding): ein Weg zum ersten Fall statt leerer Zähler; weg nach dem ersten Fall oder „Später“
    const firstCase = CASES.filter(c => !c.kits || !c.kits.length).sort((a, b) => a.level - b.level)[0] || CASES[0];
    // Kritik 14, F10: jede Lernaktivität zählt (Quiz, Karten, Megacode, EKG – core.js zählt sie in P.days), nicht nur ein Fall;
    // wer schon gelernt, aber noch keinen Fall gespielt hat, sieht das normale Heute (fällige Karten) mit „Ersten Fall spielen“ als Hauptknopf
    const active = P.runs.length || Object.keys(P.days || {}).length || angefangen();
    const tl = ET.klDaysLeft ? ET.klDaysLeft() : null, ptag = tl != null && tl >= 0 && tl <= 2 && ET.planTag; document.body.classList.toggle('ptag', !!ptag && tl === 0);   // Prüfungstag und die zwei Tage davor (Kritik 15, F9)
    const kr = ET.klResume ? ET.klResume() : '';   // angefangene Prüfungsübung: dann ist „Weitermachen“ der einzige blaue Knopf
    const welcome = !active && !P.welcomeDone && !sv && firstCase && !ptag && !kr && !(P.klausur && P.klausur.plan);
    const firstBtn = !P.runs.length && !sv && firstCase ? `<a class="btn ${kr ? '' : 'primary '}big" href="#/fall/${firstCase.id}" id="firstCase" title="Ein leichter Fall zum Einstieg">Ersten Fall spielen: ${esc(firstCase.title)}</a>` : '';
    // nach einem schwachen Fall (< 65 %): „Nochmal“ ist der Hauptknopf, der Zufallsfall daneben (Impeccable Kritik 4, F10)
    const retry = !sv && lastCase && (lastRun.pct < 65 || !!lastRun.gef);
    // mit Lernplan ist der nächste offene Punkt der Hauptknopf (Kritik 15, F25)
    const lastBtn = lastCase ? `<a class="btn ${retry && !kr ? 'primary ' : ''}big" href="#/fall/${lastCase.id}" id="lastCase" title="Den zuletzt gespielten Fall noch einmal spielen"><span>${retry ? 'Nochmal' : 'Letzter Fall'}: ${esc(lastCase.title)}${retry ? ` <small>(${lastRun.gef ? 'Patient gefährdet' : lastRun.pct + '&nbsp;%'})</small>` : ''}</span></a>` : '';
    const pn = !kr && !sv && !ptag && !welcome && ET.planNext ? ET.planNext() : null, plan = !!(pn || (ET.planNext && ET.planNext()));
    app().innerHTML = `<div class="pagehead"><h1>Heute</h1></div>
    ${welcome ? `<section class="panel welcome" id="welcome"><h2>Willkommen im EinsatzTrainer</h2>
      <p>Du übst Fälle wie echte Einsätze nach SAA/BPR 2025: Alarmierung lesen, einschätzen, handeln, übergeben. Ein Fall dauert 5–10 Minuten, danach siehst du deine Bewertung.</p>
      <div class="row"><a class="btn primary" href="#/fall/${firstCase.id}" id="welcomeGo">Ersten Fall spielen</a><button type="button" class="btn ghost sm" id="welcomeOk">Später</button></div>
      <p class="note">Fehler landen automatisch in der Wissenslücke. Alles im Überblick: <a href="#/anleitung">So funktioniert's</a></p>
      <p class="note wlinks">Im Dienst nachschlagen: <a href="#/einsatz-ordner">Einsatz</a> · Wissen auffrischen: <a href="#/wissen">Wissen</a></p></section>` : ''}
    ${kr}${sv && (plan || ptag) ? `<div class="row qact">${resume}</div>` : ''}${welcome || plan || ptag ? '' : `<div class="row qact">${resume}${firstBtn}${retry ? lastBtn : ''}<a class="btn ${sv || retry || firstBtn || kr ? '' : 'primary '}big" href="#/fall/zufall" id="heroDice" title="Zufälliger Fall ohne Titel und Diagnose – wie eine echte Alarmierung">Zufallsfall</a>${!sv && lastCase && !retry ? lastBtn : ''}</div>${ET.lastDebLink && !sv ? `<p class="note">${ET.lastDebLink()}</p>` : ''}`}
    ${P.fsrsNotice ? `<section class="panel backupbar" id="fsrsNote"><span>🃏 <b>Karteikarten neu: Planung wie bei Anki.</b> Nach „Antwort zeigen“ bewertest du mit Nochmal / Schwer / Gut / Einfach. Der alte Kartenstand wurde gesichert (Profil → Einstellungen), die Karten beginnen neu – dein Level bleibt.</span>
      <span class="row"><a class="btn primary sm" href="#/karten">Karten ansehen</a><button class="btn ghost sm" id="fsrsOk">OK</button></span></section>` : ''}
    ${welcome ? '' : `<div class="homegrid">${ptag ? ET.planTag(tl) : todayHTML(false, firstBtn ? `#/fall/${firstCase.id}` : null, !!(pn && !pn.fertig))}
    ${ptag && tl === 0 ? '' : reviewHTML()}</div>`}
    ${!welcome && plan && !ptag ? `<div class="row qact qlater">${sv ? '' : firstBtn.replace('btn primary', 'btn') || (lastCase ? `<a class="btn big" href="#/fall/${lastCase.id}" id="lastCase"><span>${retry ? 'Nochmal' : 'Letzter Fall'}: ${esc(lastCase.title)}</span></a>` : '')}<a class="btn big" href="#/fall/zufall" id="heroDice" title="Zufälliger Fall ohne Titel und Diagnose">Zufallsfall</a></div>` : ''}
    ${welcome || !(ET.backupDue && ET.backupDue()) ? '' : `<div class="homeprof">${ET.hubRows([['#/profil', '💾', 'Lernstand sichern', 'Letzte Sicherung fehlt oder ist älter als 7 Tage – eine Datei genügt, z. B. per Messenger an dich selbst.', null, 'hl']])}</div>`}
`;
    if (PLAN) PLAN.bind();
    if ($('#heroDice')) $('#heroDice').onclick = () => { if (ET.fcNewBlind) ET.fcNewBlind(); };   // immer ein neuer Zufallsfall
    if ($('#welcomeOk')) $('#welcomeOk').onclick = () => { P.welcomeDone = 1; ET.save(false); render(); };
    if ($('#fsrsOk')) $('#fsrsOk').onclick = () => { delete P.fsrsNotice; ET.save(false); render(); };
  });

  Object.assign(ET, { recommendations });
})(window.ET);
