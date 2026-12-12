/* EinsatzTrainer – Startseite */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, esc, app, CASES, P, route, gapDue, L, mastery, caseSub, CPR_SCEN, render } = ET;
  const DAY0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

  // ---------- Heute empfohlen: aus Lernstand, Wissenslücke und Fällen ----------
  function recommendations() {
    const recs = [];
    // Karteikarten (FSRS): fällige zuerst, dann neue bis zum Tageslimit – Wissenslücke ist dabei
    const q = ET.SRS.queue(null), due = q.learn.length + q.review.length, gd = gapDue().length;
    if (due || q.fresh.length) recs.push({ i: '🃏', t: due ? `${due} ${due === 1 ? 'Karte' : 'Karten'} fällig${q.fresh.length ? ` · ${q.fresh.length} neu` : ''}` : `${q.fresh.length} neue Karten für heute`, d: gd ? `Davon ${gd} aus der Wissenslücke – Fehler wiederholen, solange sie frisch sind.` : 'Karten wiederholen: fällige zuerst, dann neue.', h: '#/karten/lernen' });
    const tfs = L.felder.map(f => { const m = mastery(f.id); return { f, p: m.n ? m.k / m.n : 0 }; }).sort((a, b) => a.p - b.p);
    const weak = tfs[0];
    // noch nichts geübt: kein „schwächstes Themenfeld (0 %)“, sondern ein Einstieg (Impeccable Kritik 2, F5)
    const noData = tfs.every(t => !t.p);
    if (weak) recs.push(noData ? { i: '🎓', t: `Guter Einstieg: Themenfeld ${L.felder[0].n} – ${L.felder[0].name}`, d: 'Noch nichts geübt – 10 Fragen zum Start.', h: `#/lernen/quiz/${L.felder[0].id}/10` }
      : { i: '🎓', t: `Quiz: Themenfeld ${weak.f.n} – ${weak.f.name}`, d: `Dein schwächstes Themenfeld (${Math.round(weak.p * 100)} % sicher gelernt). 10 Fragen.`, h: `#/lernen/quiz/${weak.f.id}/10` });
    const subsOf = new Set(weak ? weak.f.subs.map(x => x[0]) : []);
    const unplayed = CASES.filter(c => P.best[c.id] == null);
    const c = unplayed.find(x => subsOf.has(caseSub(x))) || unplayed.sort((a, b) => a.level - b.level)[0]
      || CASES.filter(x => P.best[x.id] < 85).sort((a, b) => P.best[a.id] - P.best[b.id])[0];
    if (c) recs.push({ i: '🚑', t: `Fall: ${c.title}`, d: P.best[c.id] == null ? `Noch nicht gespielt · ${c.cat}` : `Bestwert ${P.best[c.id]} % – nochmal versuchen`, h: `#/fall/${c.id}` });
    if (P.ekg.rhythm == null || P.ekg.rhythm < 8) recs.push({ i: '💓', t: 'EKG: Rhythmus erkennen', d: P.ekg.rhythm == null ? '34 Rhythmen – noch keine Runde gespielt.' : `Bestwert ${P.ekg.rhythm}/10 – Ziel 8.`, h: '#/ekg/rhythm' });
    else if (P.ekg.shock == null || P.ekg.shock < 9) recs.push({ i: '⚡', t: 'EKG: Schockbar oder nicht?', d: 'Inklusive feinem Kammerflimmern und Torsade.', h: '#/ekg/shock' });
    const cpr = CPR_SCEN.find(x => P.cpr[x.id] == null) || CPR_SCEN.find(x => P.cpr[x.id] < 85);
    if (cpr) recs.push({ i: '❤️', t: `Megacode: ${cpr.title}`, d: P.cpr[cpr.id] == null ? 'Noch nicht gespielt.' : `Bestwert ${P.cpr[cpr.id]} %.`, h: `#/reanimation/megacode/${cpr.id}` });
    const lastExam = (P.exams || []).slice(-1)[0];
    if (P.runs.length >= 5 && (!lastExam || Date.now() - lastExam.at > 7 * 864e5)) recs.push({ i: '📝', t: 'Prüfungssimulation', d: lastExam ? 'Letzte Simulation ist über eine Woche her.' : 'Fall, 30 Fragen und Megacode – wie im Examen.', h: '#/pruefung' });
    return recs.slice(0, 4);
  }
  function todayHTML(first) {   // first = erster Besuch: nur eine Empfehlung (Impeccable Kritik 2, F4)
    const t0 = DAY0();
    const runs = P.runs.filter(r => r.at >= t0).length, cpr = (P.cprRuns || []).filter(r => r.at >= t0).length;
    const ans = Object.values(P.lern || {}).filter(x => x.last >= t0).length;
    // fällige Karten stehen unten in „Wiederholen“; frische Fehler aus der Wissenslücke bleiben als Empfehlung (max. 3 Karten)
    const gd = gapDue().length;
    const recs = [...(gd ? [{ i: '🧩', t: `${gd} Fehler aus der Wissenslücke`, d: 'Wiederholen, solange sie frisch sind.', h: '#/luecken/lernen' }] : []),
      ...recommendations().filter(r => r.h !== '#/karten/lernen')].slice(0, first ? 1 : 3);
    return `<section class="panel today"><h2>${first ? 'Als Nächstes' : 'Heute empfohlen'}</h2>
      ${runs + cpr + ans ? `<p class="note">Heute erledigt: ${runs} ${runs === 1 ? 'Fall' : 'Fälle'} · ${cpr} Megacode · ${ans} Fragen / Karten</p>` : ''}
      ${recs.length ? `<div class="recs">${recs.map(r => `<a class="rec" href="${r.h}"><span class="ri" aria-hidden="true">${ET.ico(r.i)}</span><span><b>${esc(r.t)}</b><span class="why">${esc(r.d)}</span></span></a>`).join('')}</div>` : '<p class="note">Für heute ist alles erledigt.</p>'}</section>`;
  }
  // „Wiederholen“: Wissenslücke zuerst, dann fällige Karten, dann alle Decks als kompakte Liste
  function reviewHTML() {
    const S = ET.SRS, s = S.summary(null), n = S.queue(null).all.length, gd = gapDue().length, gn = (ET.gapList ? ET.gapList() : []).length;
    const decks = (ET.DECK_NAMES || []).filter(([k]) => k !== 'luecke');
    return `<section class="panel wdh"><h2>Wiederholen</h2>
      ${ET.hubRows([
        // hervorgehoben wird, wo Arbeit fällig ist (Impeccable Kritik 4, F36); Gesamtzahl der Karten steht im Profil
        ['#/luecken', '🧩', 'Wissenslücke', gn ? `${gd} fällig · ${gn} Fehler gespeichert` : 'Noch keine Fehler – Falsches landet automatisch hier', 'gap', gd ? 'hl' : ''],
        ['#/karten/lernen', '🃏', n ? `Karten lernen (${n})` : 'Karten lernen', `${s.due} fällig · ${s.fresh} neu heute`, 'srs', !gd && n ? 'hl' : '']
      ])}
      <details class="decks"><summary>Alle Decks (${decks.length})</summary>
        <ul class="checks srsdecks">${decks.map(([k, ic, name]) => { const f = (x) => x.deck === k, d = S.summary(f), q = S.queue(f).all.length;
          return `<li class="${q ? 'part' : 'ok'}"><span class="ic" aria-hidden="true">${ET.ico(ic)}</span><span><a href="#/karten/lernen/${k}">${esc(name)}</a><span class="why">${d.due} fällig · ${d.fresh} neu · ${d.learned}/${d.total} gelernt</span></span><span class="pts">${q || '✓'}</span></li>`; }).join('')}</ul>
        <p class="note"><a href="#/karten">Karten-Übersicht und schwierige Karten →</a></p></details></section>`;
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
    const welcome = !P.runs.length && !P.welcomeDone && !sv && firstCase;
    // nach einem schwachen Fall (< 65 %): „Nochmal“ ist der Hauptknopf, der Zufallsfall daneben (Impeccable Kritik 4, F10)
    const retry = !sv && lastCase && lastRun.pct < 65;
    const lastBtn = lastCase ? `<a class="btn ${retry ? 'primary ' : ''}big" href="#/fall/${lastCase.id}" id="lastCase" title="Den zuletzt gespielten Fall noch einmal spielen">${retry ? 'Nochmal' : 'Letzter Fall'}: ${esc(lastCase.title)}${retry ? ` <small>(${lastRun.pct} %)</small>` : ''}</a>` : '';
    app().innerHTML = `<div class="pagehead"><h1>Heute</h1></div>
    ${welcome ? `<section class="panel welcome" id="welcome"><h2>Willkommen im EinsatzTrainer</h2>
      <p>Du übst Fälle wie echte Einsätze nach SAA/BPR 2025: Alarmierung lesen, einschätzen, handeln, übergeben. Ein Fall dauert 5–10 Minuten, danach siehst du deine Bewertung.</p>
      <div class="row"><a class="btn primary" href="#/fall/${firstCase.id}" id="welcomeGo">Ersten Fall spielen</a><button type="button" class="btn ghost sm" id="welcomeOk">Später</button></div>
      <p class="note">Fehler landen automatisch in der Wissenslücke. Alles im Überblick: <a href="#/anleitung">So funktioniert's</a></p>
      <p class="note wlinks">Im Dienst nachschlagen: <a href="#/einsatz-ordner">Einsatz</a> · Wissen auffrischen: <a href="#/wissen">Wissen</a></p></section>` : ''}
    ${welcome ? '' : `<div class="row qact">${resume}${retry ? lastBtn : ''}<a class="btn ${sv || retry ? '' : 'primary '}big" href="#/fall/zufall" id="heroDice" title="Zufälliger Fall ohne Titel und Diagnose – wie eine echte Alarmierung">Zufallsfall</a>${!sv && lastCase && !retry ? lastBtn : ''}</div>`}
    ${P.fsrsNotice ? `<section class="panel backupbar" id="fsrsNote"><span>🃏 <b>Karteikarten neu: Planung wie bei Anki (FSRS).</b> Nach „Antwort zeigen“ bewertest du mit Nochmal / Schwer / Gut / Einfach. Der alte Kartenstand wurde gesichert (Profil → Einstellungen), die Karten beginnen neu – dein Level bleibt.</span>
      <span class="row"><a class="btn primary sm" href="#/karten">Karten ansehen</a><button class="btn ghost sm" id="fsrsOk">OK</button></span></section>` : ''}
    ${welcome ? '' : `<div class="homegrid">${todayHTML()}
    ${reviewHTML()}</div>`}
    ${welcome ? '' : `<p class="homeprof"><a class="btn" href="#/profil">Profil: Lernstand, Sicherung, Einstellungen</a></p>`}
`;
    if ($('#heroDice')) $('#heroDice').onclick = () => { if (ET.fcNewBlind) ET.fcNewBlind(); };   // immer ein neuer Zufallsfall
    if ($('#welcomeOk')) $('#welcomeOk').onclick = () => { P.welcomeDone = 1; ET.save(false); render(); };
    if ($('#fsrsOk')) $('#fsrsOk').onclick = () => { delete P.fsrsNotice; ET.save(false); render(); };
  });

  Object.assign(ET, { recommendations });
})(window.ET);
