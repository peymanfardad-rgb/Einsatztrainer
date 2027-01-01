/* EinsatzTrainer – Karteikarten-Engine, Medikamente, Scores, Leitsymptome und Reanimation (Nachschlagen) */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, DRUGS, P, route, render, listHTML, tableHTML } = ET;
  // ======================= Karteikarten-Engine (Medikamente, Scores, Leitsymptome, Reanimation) =======================
  // Planung mit FSRS (js/srs.js, gemeinsamer Speicher): „Karteikarten lernen“ = fällige + neue Karten dieses Decks
  // (Seite aus js/karten.js). „Ein … lernen“ = freies Üben aller Karten eines Eintrags, ändert keine Termine.
  const DECKS = [];

  function makeDeck(cfg) {
    // cfg: key (Deck für FSRS), base ('/medikamente'), items (A–Z), one/many (Bezeichnungen), title, intro(),
    //      questions(it) → [{ id (stabil!), top, main, a (HTML) | custom }], details(it) → HTML, sub(it) → Text, learnLabel
    const build = cfg.questions, QS = new Map();
    const learnable = cfg.items.filter(it => build(it).length);
    // danach je Eintrag nur einmal bauen. Erst merken, wenn ET.doseQuiz (js/einsatz.js, lädt nach dieser Datei) da ist – sonst fehlen die Dosis-Fragen
    cfg.questions = (it) => { if (!ET.doseQuiz) return build(it); if (!QS.has(it)) QS.set(it, build(it)); return QS.get(it); };
    // cfg.noSingle: kein „Ein … lernen“ / freies Üben je Eintrag (Klinische Bilder: würde die Antwort verraten)
    // cfg.lookup: Nachschlage-Seite (Schritt 29 Teil 5): ohne Karten-Panel / Auswahl oben; je Eintrag Inhalt → cfg.links(it) („Passend dazu“)
    //   → „Üben“ ganz unten; am Seitenende Deck-Zeile + cfg.uebenExtra() (z.B. Megacode)
    // cfg.redirect(id) → Hash: keine eigene Übersicht, #<base> und #<base>/zeige/<id> leiten auf die kanonische Seite um (Schritt 29:
    //   „eine Seite, zwei Türen“); cfg.home = Ziel der Zurück-Knöpfe (sonst #<base>)
    DECKS.push(cfg);
    // Kartenstand eines Eintrags: gelernt (FSRS-Zustand Review) von allen Karten
    const learnedOf = (it) => { const ids = cfg.questions(it).map(q => q.id); return [ids.filter(id => ET.SRS.stateOf(id) === ET.SRS.F.State.Review).length, ids.length]; };
    const pickId = 'pick-' + cfg.key;
    // Kritik 10, F27: Auswahl wirkt sofort (kein „Lernen“-Knopf); beim Üben eines Eintrags heißt sie „Wechseln zu“ und wiederholt den Titel nicht
    const pickerHTML = (cur = '') => `<label class="picker"><span>${cur ? 'Wechseln zu' : esc(cfg.pickLabel)}:</span><select id="${pickId}"><option value="">– auswählen –</option>${learnable.filter(it => it.id !== cur).map(it => `<option value="${it.id}">${esc(it.name)}</option>`).join('')}</select></label>`;
    const bindPicker = () => { $('#' + pickId).onchange = () => { const v = $('#' + pickId).value; if (v) location.hash = '#' + cfg.base + '/karten/' + v; }; };
    let curCard = null;
    // q.custom.make() → { html, check() → { ok, html, front, back } }: Eingabe-Frage (z.B. Dosis eintippen) statt Karteikarte
    const cardHTML = (it, q) => {
      curCard = { it, q, sc: q.custom ? q.custom.make() : null };
      if (curCard.sc) return `<section class="flash dqcard" id="card"><p class="eyebrow">${esc(q.top)}</p><div class="dq">${curCard.sc.html}</div>
        <div class="row center"><button class="btn primary big" id="chkd">Prüfen</button></div>
        <div id="ansx" hidden><div id="dqres"></div><details class="kbinfo"><summary>Alle Infos</summary>${cfg.details(it)}</details>
        <div class="row center"><button class="btn primary" id="nextd">Weiter</button></div></div></section>`;
      return `<section class="flash" id="card"><p class="eyebrow">${esc(q.top)}</p>${q.pre || ''}<h2 class="${q.main.length > 40 ? 'long' : ''}">${esc(q.main)}</h2>
      <button class="btn primary big" id="rev">Antwort zeigen</button><div id="ansx" hidden><div class="answer" tabindex="-1">${q.a}</div><details class="kbinfo"><summary>Alle Infos</summary>${cfg.details(it)}</details>
      <div class="row center fcact"><button class="btn bad" id="no">Nicht gewusst</button><button class="btn good" id="yes">Gewusst</button></div></div></section>`;
    };
    const bindCard = (rate) => {
      const c = curCard;
      if (c && c.sc) {
        $('#chkd').onclick = () => {
          const r = c.sc.check();
          $('#dqres').innerHTML = `<div class="fb ${r.ok ? 'ok' : 'no'}"><h3>${r.ok ? 'Alles richtig!' : 'Nicht ganz – so ist es richtig:'}</h3>${r.html}</div>`;
          $$('#card .dq input, #card .dq select').forEach(x => { x.disabled = true; });
          $('#chkd').hidden = true; $('#ansx').hidden = false;
          $('#nextd').onclick = () => rate(r.ok); $('#nextd').focus();
        };
        return;
      }
      $('#rev').onclick = () => { $('#rev').hidden = true; $('#ansx').hidden = false; $('#card .answer').focus({ preventScroll: true }); }; $('#yes').onclick = () => rate(true); $('#no').onclick = () => rate(false);
    };
    const home = cfg.home || '#' + cfg.base;
    const back = `<a class="btn ghost sm" href="${home}">← ${esc(cfg.title)}</a>`;

    // ---------- Übersicht: FSRS-Stand des Decks, Suche, Einträge ----------
    // #/<tab>/zeige/<id> öffnet die Übersicht mit genau diesem Eintrag (Links von den Lernseiten)
    if (cfg.redirect) route(new RegExp('^' + cfg.base + '(?:/zeige/([\\w-]+))?$'), (showId) => { location.replace(cfg.redirect(showId)); });
    else route(new RegExp('^' + cfg.base + '(?:/zeige/([\\w-]+))?$'), (showId) => {
      const deckN = cfg.lookup && ET.SRS ? ET.SRS.queue((x) => ET.SRS.inDeck(x, cfg.key)).all.length : 0;
      app().innerHTML = `<div class="pagehead"><h1>${esc(cfg.title)}</h1><p>${cfg.intro()}</p></div>
      ${cfg.lookup || cfg.contentFirst ? '' : ET.srsPanel ? ET.srsPanel(cfg.key, '#' + cfg.base + '/karten') : ''}
      ${cfg.noSingle || cfg.lookup || cfg.contentFirst ? '' : `<div class="row">${pickerHTML()}</div>`}
      <div class="row"><input class="search" id="q" type="search" placeholder="${esc(cfg.searchPh)}" aria-label="Suchen"></div><div class="row frow" id="dVollRow" hidden><button type="button" class="btn sm" id="dVoll">Alle ${cfg.items.length} ${esc(cfg.many)} zeigen</button></div>${cfg.groups ? '<div class="row frow" id="dAllRow"><button type="button" class="btn sm" id="dAll">Alle Ordner öffnen</button></div>' : ''}
      <div class="drugs" id="items"></div>
      ${cfg.contentFirst && ET.srsPanel ? `<h2 class="sh deckh">Karteikarten ${esc(cfg.title)}</h2>${ET.srsPanel(cfg.key, '#' + cfg.base + '/karten')}` : ''}
      ${cfg.lookup ? `<section class="panel ueben" id="deckUeben"><h2 class="sh">Üben</h2><div class="row"><a class="btn sm" href="#${cfg.base}/karten">Karteikarten ${esc(cfg.title)}${deckN ? ` (${deckN})` : ''}</a>${cfg.uebenExtra ? cfg.uebenExtra() : ''}</div><p class="note">Fällige und neue Karten. Ein einzelner Eintrag: ganz unten „üben“.</p></section>` : ''}`;
      if (!cfg.noSingle && !cfg.lookup && !cfg.contentFirst) bindPicker();
      let IDX = null;   // Kritik 22, F17 / F18 / F21: Suche wie im Tab Einsatz – Alltagswörter, mehrere Wörter, Titel vor Alltagswort vor Text, „Meintest du“
      const draw = () => {
        const q = $('#q').value.trim(), srch = ET.einsatzSearch, fq = ET.searchFold(q);
        if (q && !IDX) IDX = srch.listIndex(cfg.items, (it) => '#' + cfg.base + '/zeige/' + it.id);
        const genau = q && cfg.items.find(it => ET.searchFold(it.name) === fq);   // ganzer Titel (Link zu einem Eintrag): nur dieser ist offen
        const nm = (it) => q && (genau ? it === genau : ET.searchFold(it.name).includes(fq));
        const list = !q ? cfg.items : genau && /\s/.test(q) ? [genau] : srch.searchHits(IDX, q).map(e => e.it);
        const nNm = list.filter(nm).length; $('#dVollRow').hidden = !q || list.length === cfg.items.length;   // Kritik 21, F34: von einem Eintrag (Link mit Suchbegriff) zu allen
        // Nachschlage-Modus: Inhalt → „Passend dazu“ → „Üben“ ganz unten
        const lookupHTML = (it) => { const can = learnable.includes(it), [lk, ln] = can ? learnedOf(it) : [0, 0]; return `<details class="panel drug" data-id="${it.id}" ${list.length === 1 || (nm(it) && nNm <= 2) ? 'open' : ''}><summary><h2 class="hb">${esc(it.name)}</h2><span>${esc(cfg.sub(it))}</span></summary>
          ${cfg.details(it)}${cfg.links ? cfg.links(it) : ''}${can ? `<section class="df ueben"><h3>Üben</h3><div class="row"><a class="btn primary sm" href="#${cfg.base}/karten/${it.id}">${esc(it.name)} üben</a><span class="note">${ln} Karten · ${lk}/${ln} gelernt · freies Üben, ändert keine Termine</span></div></section>` : ''}</details>`; };
        // Inhalt geschlossener Einträge erst beim Öffnen bauen (Krankheitsbilder: sonst > 12.000 verborgene Elemente je Aufruf)
        const full = (it) => cfg.details(it) + (cfg.more ? cfg.more(it) : ''), body = (it, open) => open ? full(it) : `<div data-lazy="${it.id}"></div>`;
        const itemHTML = (it) => { if (cfg.lookup) return lookupHTML(it); const can = learnable.includes(it), [lk, ln] = can ? learnedOf(it) : [0, 0]; return `<details class="panel drug" ${list.length === 1 || (nm(it) && nNm <= 2) ? 'open' : ''}><summary><h2 class="hb">${esc(it.name)}</h2><span>${esc(cfg.sub(it))}</span>${can ? `<span class="fach" title="Karten im Langzeitgedächtnis (FSRS „gelernt“)">${lk}/${ln} gelernt</span>` : '<span class="fach">keine Karten</span>'}</summary>
          ${can && !cfg.noSingle ? `<div class="row"><a class="btn primary sm" href="#${cfg.base}/karten/${it.id}">${esc(cfg.learnLabel)}</a><span class="note">${ln} Karten · freies Üben</span></div>` : ''}${body(it, list.length === 1 || (nm(it) && nNm <= 2))}</details>`; };
        // cfg.groups(list) → [{ name, items }]: Ordner (z.B. Krankheitsbilder nach Block); bei Suche flache Liste
        const groups = cfg.groups && !q ? cfg.groups(list) : null;
        $('#items').innerHTML = (groups ? groups.map(g => `<details class="panel folder dfold" ${g.open ? 'open' : ''}><summary><span class="fic" aria-hidden="true">${ET.ico(g.icon)}</span><h2 class="hb">${esc(g.name)}</h2><span class="note">${g.items.length} ${g.items.length === 1 ? cfg.one : cfg.many}</span></summary><div class="drugs">${g.items.map(itemHTML).join('')}</div></details>`).join('')
          : list.map(itemHTML).join('')) || srch.noneHTML(IDX, q, /\s/.test(q) ? 'Weniger Wörter versuchen.' : 'Andere Schreibweise versuchen.', [srch.searchIndex()]);
        srch.bindSugg($('#items'), $('#q'), draw);
        const fill = (el) => { const z = el.querySelector(':scope > [data-lazy]'), it = z && cfg.items.find(x => x.id === z.dataset.lazy); if (it) z.outerHTML = full(it); };
        // beim Antippen (vor dem Aufklappen, kein leerer Moment) und bei jedem anderen Öffnen
        $$('#items details.drug').forEach(el => { el.querySelector('summary').addEventListener('click', () => fill(el)); el.addEventListener('toggle', () => { if (el.open) fill(el); }); });
        ET.deckFillAll = () => $$('#items details.drug').forEach(fill);   // Selbsttest: Inhalte ohne Aufklappen prüfen
        // Kritik 12, F16: ein Umschalter wie in Fälle / Einsatz (nur bei Ordnern, nicht in der Suchliste)
        const da = $('#dAll'); if (da) { const fs = () => $$('#items details.dfold'), lbl = () => { da.textContent = fs().some(f => !f.open) ? 'Alle Ordner öffnen' : 'Alle schließen'; };
          $('#dAllRow').hidden = !groups; da.onclick = () => { const on = fs().some(f => !f.open); fs().forEach(f => { f.open = on; }); lbl(); }; fs().forEach(f => f.addEventListener('toggle', lbl)); lbl(); }
      };
      $('#q').oninput = draw; $('#dVoll').onclick = () => { $('#q').value = ''; draw(); const s = $('#items summary'); if (s) s.focus({ preventScroll: true }); window.scrollTo(0, 0); };
      const shown = showId && cfg.items.find(it => it.id === showId);
      if (shown) $('#q').value = shown.name;
      if (!ET.keepSearch($('#q'), draw, { key: 'deck-' + cfg.key, skip: !!shown })) draw();   // Schritt 36.1: Begriff je Liste
      if (shown) { const d = $('#items details[open]'); if (d) d.scrollIntoView({ block: 'start' }); }
    });

    // ---------- Karteikarten lernen: fällige + neue Karten dieses Decks (FSRS) ----------
    route(new RegExp('^' + cfg.base + '/karten$'), () => ET.study({ filter: (x) => ET.SRS.inDeck(x, cfg.key), title: 'Karteikarten: ' + cfg.title, backHref: home, backLabel: cfg.title }));

    // ---------- Ein ausgewähltes Element: freies Üben aller Karten (ändert keine FSRS-Termine) ----------
    route(new RegExp('^' + cfg.base + '/karten/([\\w-]+)$'), (id) => {
      const it = !cfg.noSingle && learnable.find(x => x.id === id);
      if (!it) { location.hash = home; return; }
      const all = cfg.questions(it); const queue = all.map((q, i) => ({ q, i })), firstTry = {}; let done = 0;
      const show = () => {
        if (!queue.length) return finish();
        const cur = queue[0], repeat = firstTry[cur.i] != null;
        app().innerHTML = `<div class="pagehead">${back}<h1>${esc(it.name)} üben</h1><p>${repeat ? 'Wiederholung · ' : ''}${done} von ${all.length} Karten gewusst · freies Üben, ändert keine Termine</p></div>
        <div class="qprog"><i style="width:${done / all.length * 100}%"></i></div><div class="row">${pickerHTML(it.id)}</div>${cardHTML(it, cur.q)}`;
        bindPicker();
        bindCard((ok) => {
          queue.shift();
          if (firstTry[cur.i] == null) firstTry[cur.i] = ok;
          if (ok) done++; else queue.push(cur);
          show();
        });
      };
      const finish = () => {
        const known = all.filter((q, i) => firstTry[i]).length, allKnown = known === all.length;
        const idx = learnable.indexOf(it), next = learnable[(idx + 1) % learnable.length];
        const msg = allKnown ? `Alles beim ersten Versuch gewusst!` : `Nicht alles gewusst – die Karten kommen beim regulären Wiederholen (Karteikarten lernen) wieder.`;
        app().innerHTML = `<div class="pagehead">${back}<h1>${esc(it.name)}: geschafft</h1></div>
        <section class="panel center"><div class="score">${known}<small> / ${all.length} beim ersten Versuch gewusst</small></div>
        <div class="meter"><i class="${allKnown ? 'good' : known / all.length >= 0.6 ? 'warn' : 'bad'}" style="width:${known / all.length * 100}%"></i></div>
        <p>${msg}</p>
        <div class="row center"><a class="btn primary" href="#${cfg.base}/karten/${it.id}" id="again">Nochmal</a><a class="btn" href="#${cfg.base}/karten/${next.id}">Nächstes: ${esc(next.name)}</a><a class="btn ghost" href="${home}">Übersicht</a></div></section>`;
        $('#again').onclick = (e) => { e.preventDefault(); render(); };
      };
      show();
    });
    return { learnable, learnedOf };
  }

  // ======================= Medikamente =======================
  const DRUG_FIELDS = [
    ['ind', 'Indikationen'], ['ki', 'Keine Anwendung, wenn'], ['vorsicht', 'Nutzen-/Risiko-Abwägung, wenn'], ['alter', 'Altersbegrenzung'],
    ['dosis', 'Durchführung / Dosierung'], ['uaw', 'Unerwünschte Wirkungen / Risiken'], ['ueber', 'Überdosierung / Gegenmaßnahmen'], ['bes', 'Besonderheiten']
  ];
  const bprHTML = (b) => !b || !b.length ? '<p class="note">In keinem BPR-Ablauf genannt.</p>'
    : `<ul class="bpr">${b.map(x => `<li><span class="area a-${x.area === 'Krankheitsbild' ? 'kb' : x.area === 'Leitsymptom' ? 'ls' : 'ks'}">${esc(x.area)}</span><span><b>${esc(x.t)}</b>${x.note ? ` <span class="muted">– ${esc(x.note)}</span>` : ''}</span><span class="pg">S. ${x.s}</span></li>`).join('')}</ul>`;
  const hasVal = (v) => v && (!Array.isArray(v) || v.length) && !(Array.isArray(v) ? v.length === 1 && /^entfällt/i.test(v[0]) : /^entfällt/i.test(v));
  // Kritik 22, F28: Felder, in denen die SAA nur „entfällt“ sagt, stehen zusammen in einer ruhigen Zeile statt in roten und ockerfarbenen Kästen
  const ENTF = { ki: 'Kontraindikationen', vorsicht: 'Nutzen-/Risiko-Abwägung', alter: 'Altersgrenze' }, entf = (v) => /^entfällt\.?$/i.test(String(Array.isArray(v) ? v.length === 1 ? v[0] : '' : v || '').trim());
  const entfHTML = (d, skip) => { const l = Object.keys(ENTF).filter(k => !skip.includes(k) && entf(d[k])).map(k => ENTF[k]); return l.length ? `<p class="note">Laut SAA entfällt: ${l.join(', ')}.</p>` : ''; };
  // noCombo: Kombinationen nicht anzeigen (der Einsatz-Tab zeigt sie selbst weiter oben)
  const drugFacts = (d, noCombo, skip = []) => `<div class="dfacts">
    ${d.wirkstoff ? `<div class="dmeta"><span><b>Wirkstoff:</b> ${esc(d.wirkstoff)}</span>${d.konz ? `<span><b>Konzentration:</b> ${esc(d.konz)}</span>` : ''}<span><b>Gruppe:</b> ${esc(d.gruppe)}</span></div>` : ''}
    ${noCombo !== true && ET.comboHTML ? ET.comboHTML(d.id, ET.einsatzLink) + `<p class="note"><a href="#/einsatz/${d.id}">Dosis für einen Patienten berechnen (Tab Einsatz) →</a></p>` : ''}
    <section class="df df-bpr"><h3>Krankheitsbilder (BPR)</h3>${bprHTML(d.bpr)}</section>
    ${entfHTML(d, skip)}${DRUG_FIELDS.filter(([k]) => !skip.includes(k) && d[k] != null && !(ENTF[k] && entf(d[k])) && (Array.isArray(d[k]) ? d[k].length : d[k])).map(([k, l]) => `<section class="df df-${k}"><h3>${l}</h3>${listHTML(d[k])}</section>`).join('')}
    ${(window.ET_RTW && ET_RTW.drugs[d.id] && !skip.includes('rtw')) ? `<p class="note rtwnote">🚑 <b>${esc(ET_RTW.name)}:</b> ${esc(ET_RTW.drugs[d.id])}${(ET_RTW.alt || {})[d.id] ? ` ${esc(ET_RTW.alt[d.id].l)}: ${esc(ET_RTW.alt[d.id].ids.map(i => (DRUGS.find(x => x.id === i) || {}).name || i).join(', '))}.` : ''} <span class="muted">(Bestückungsliste, keine SAA-Regel)</span></p>` : ''}
    ${d.s ? `<p class="note">Quelle: ${esc(window.ET_DRUGS_SOURCE || '')}, SAA S. ${d.s}</p>` : ''}</div>`;
  const DRUG_ASK = [['bpr', 'In welchen Krankheitsbildern (BPR) wird das Medikament eingesetzt'], ['ind', 'Indikationen'], ['dosis', 'Dosierung'], ['ki', 'Keine Anwendung, wenn …'], ['vorsicht', 'Nutzen-/Risiko-Abwägung, wenn …'], ['alter', 'Altersbegrenzung'], ['uaw', 'Unerwünschte Wirkungen'], ['bes', 'Besonderheiten'], ['gruppe', 'Arzneimittelgruppe'], ['konz', 'Konzentration']];
  const DRUG_DECK = makeDeck({
    key: 'med', base: '/medikamente', title: 'Medikamente', one: 'Medikament', many: 'Medikamente',
    items: DRUGS.slice().sort((a, b) => a.name.localeCompare(b.name, 'de')),
    intro: () => `${DRUGS.length} Medikamente (SAA/BPR 2025) – nachschlagen oder mit Karteikarten lernen.`,
    searchPh: 'Suchen, z. B. Ketamin', pickLabel: 'Ein Medikament lernen', learnLabel: 'Nur dieses Medikament lernen',
    sub: (d) => d.gruppe, details: drugFacts,
    // eine Seite je Medikament: Einsatz (Nachschlagen + Dosisrechner, unten „Üben“) – #/medikamente(/zeige/<id>) leitet dorthin um
    redirect: (id) => '#/einsatz' + (id && DRUGS.some(d => d.id === id) ? '/' + id : ''), home: '#/einsatz',
    // Dosierung als Eingabe-Frage (Initialdosis, Höchstdosis, Repetition, Wege) mit passendem Patienten – je Indikation eine;
    // nur Medikamente ohne berechenbare Dosis (Sauerstoff) behalten die Dosierungs-Karteikarte
    questions: (d) => {
      const dq = ET.doseQuiz ? ET.doseQuiz(d) : [];
      // ids wie die Themenfeld-9-Karten in js/lernen.js (kd-…): dieselbe Karte, ein FSRS-Zustand
      return DRUG_ASK.filter(([k]) => hasVal(d[k]) && !(k === 'dosis' && dq.length)).map(([k, l]) => ({ id: `kd-${d.id}-${k}`, top: l + '?', main: d.name, a: k === 'bpr' ? bprHTML(d.bpr) : listHTML(d[k]) })).concat(dq);
    }
  });

  // ======================= Scores & Schemata =======================
  const scoreFacts = (s) => `<div class="dfacts">
    ${s.anwendung ? `<section class="df df-ind"><h3>Anwendung & SAA/BPR 2025</h3>${listHTML(s.anwendung)}</section>` : ''}
    ${(s.tabellen || []).map(tableHTML).join('')}
    ${s.ergebnis ? `<section class="df df-dosis"><h3>Ergebnisbedeutung</h3>${listHTML(s.ergebnis)}</section>` : ''}
    ${s.massnahmen ? `<section class="df df-bpr"><h3>Maßnahmen</h3>${listHTML(s.massnahmen)}</section>` : ''}
    ${s.merke ? `<section class="df df-vorsicht"><h3>Merke</h3>${listHTML(s.merke)}</section>` : ''}
    ${s.fehlt ? `<section class="df df-fehlt"><h3>In der Quelle nicht dokumentiert</h3>${listHTML(s.fehlt)}</section>` : ''}
    <p class="note">Quelle: ${esc(window.ET_SCORES_SOURCE || '')}, S. ${s.s}</p></div>`;
  const SCORES = window.ET_SCORES || [];
  // Score-Einträge, die kein Einsatz-Werkzeug sind, liegen im Tab Wissen (Schritt 29 Teil 8: „Prüfungsfallen & Kollisionsregeln“)
  const WISSEN_SCORES = { fallen: '#/wissen/pruefungsfallen' };
  const scoreHref = (id) => WISSEN_SCORES[id] || '#/einsatz-scores/' + id;
  const SCORE_DECK = makeDeck({
    key: 'score', base: '/score', title: 'Scores & Schemata', one: 'Score', many: 'Scores',
    items: SCORES,
    intro: () => `${SCORES.length} Schemata und Scores nach „${esc(window.ET_SCORES_SOURCE || '')}“. Bei Abweichungen gilt die SAA/BPR 2025.`,
    searchPh: 'Suchen, z. B. Sepsis', pickLabel: 'Einen Score lernen', learnLabel: 'Nur diesen Score lernen',
    sub: (s) => s.kurz || '', details: scoreFacts,
    // eine Seite je Score: Einsatz → Scores & Schemata (Rechner + Bedeutung, unten „Üben“) – #/score(/zeige/<id>) leitet dorthin um
    redirect: (id) => id && SCORES.some(s => s.id === id) ? scoreHref(id) : '#/einsatz-scores', home: '#/einsatz-scores',
    questions: (s) => (s.karten || []).map((k, i) => ({ id: `ks-${s.id}-${i}`, top: s.name, main: k.q, a: listHTML(k.a) }))
  });

  // ======================= Leitsymptome & Reanimation =======================
  const ALGOS = window.ET_ALGOS || [];
  P.cpr = P.cpr || {};
  const algoFacts = (a) => `<div class="dfacts">
    ${a.def ? `<section class="df df-ind"><h3>Definition / Grundsatz</h3>${listHTML([a.def])}</section>` : ''}
    ${a.zeichen ? `<section class="df df-ki"><h3>Hinweise / Symptome</h3>${listHTML(a.zeichen)}</section>` : ''}
    ${a.vorgehen ? `<section class="df df-dosis"><h3>Vorgehen nach BPR</h3>${listHTML(a.vorgehen)}</section>` : ''}
    ${(a.tabellen || []).map(tableHTML).join('')}
    ${a.merke ? `<section class="df df-vorsicht"><h3>Merke</h3>${listHTML(a.merke)}</section>` : ''}
    <p class="note">Quelle: ${esc(window.ET_ALGOS_SOURCE || '')}, BPR S. ${esc(a.s)}</p></div>`;
  const LS_ITEMS = ALGOS.filter(a => a.gruppe === 'Leitsymptom'), REA_ITEMS = ALGOS.filter(a => a.gruppe === 'Reanimation');
  const algoQ = (a) => (a.karten || []).map((k, i) => ({ id: `ka-${a.id}-${i}`, top: a.name, main: k.q, a: listHTML(k.a) }));
  // „Passend dazu“ (Schritt 29 Teil 5): Leitsymptom → Krankheitsbilder (+ deren Fälle) und Fälle der Kategorie; Reanimation → Megacode
  const LS_LINKS = { dyspnoe: { kb: ['lungenoedem', 'lae'], cat: ['Atmung'] }, brustschmerz: { kb: ['acs', 'aorta', 'lae'] }, tloc: { kb: ['brady', 'tachy'] },
    schock: { kb: ['schock'] }, neuro: { kb: ['schlaganfall', 'hypertensiv'], cat: ['Neurologie'] }, blutung: { cat: ['Trauma'] }, schmerzen: { kb: ['arterie', 'aorta'], cat: ['Abdomen'] } };
  const REA_MODE = { als: ['als'], pls: ['pls'], neugeborene: ['pls'], nls: ['pls'], postrosc: ['als', 'pls'] };
  const chip = (h, t) => `<a class="chip cchip" href="${h}">${esc(t)}</a>`;
  const linksBox = (chips) => chips.length ? `<section class="df df-combo passend"><h3>Passend dazu</h3><div class="cgo">${chips.join('')}</div></section>` : '';
  const lernseite = (sub) => ET.SUBS && ET.SUBS[sub] ? [chip('#/lernen/thema/' + sub, 'Lernseite: ' + ET.SUBS[sub].name)] : [];
  function lsLinks(a) {
    const m = LS_LINKS[a.id] || {}, kbs = (m.kb || []).map(id => (ET.KB || []).find(k => k.id === id)).filter(Boolean);
    const caseIds = [...new Set([...kbs.flatMap(k => k.faelle || []), ...(ET.CASES || []).filter(c => (m.cat || []).includes(c.cat)).map(c => c.id)])];
    const cs = caseIds.map(id => (ET.CASES || []).find(c => c.id === id)).filter(Boolean).slice(0, 6);
    return linksBox([...kbs.map(k => chip('#/krankheitsbilder/zeige/' + k.id, k.name)), ...cs.map(c => chip('#/fall/' + c.id, 'Fall: ' + c.title)), ...lernseite('tf2-ls')]);
  }
  function reaLinks(a) {
    const modes = REA_MODE[a.id] || ['als', 'pls'];
    const sc = (ET.CPR_SCEN || []).filter(x => modes.includes(x.mode));
    return linksBox([...sc.map(x => chip('#/reanimation/megacode/' + x.id, 'Megacode: ' + x.title)), ...lernseite((ET.ALGO_SUB || {})[a.id])]);
  }
  makeDeck({
    key: 'leit', base: '/leitsymptome', title: 'Leitsymptome', one: 'Leitsymptom', many: 'Leitsymptome',
    items: LS_ITEMS,
    intro: () => `${LS_ITEMS.length} BPR-Pfade (SAA/BPR 2025): Vorgehen, Tabellen, Merke.`,
    searchPh: 'Suchen, z. B. Synkope', pickLabel: 'Ein Leitsymptom lernen', learnLabel: 'Nur dieses Leitsymptom lernen',
    sub: (a) => a.kurz || '', details: algoFacts, questions: algoQ, lookup: true, links: lsLinks
  });
  makeDeck({
    key: 'rea', base: '/reanimation', title: 'Reanimation', one: 'Pfad', many: 'Pfade',
    items: REA_ITEMS,
    intro: () => `${REA_ITEMS.length} Pfade: ALS, PLS, Neugeborene, Post-ROSC (SAA/BPR 2025).`,
    searchPh: 'Suchen, z. B. Amiodaron', pickLabel: 'Einen Pfad lernen', learnLabel: 'Nur diesen Pfad lernen',
    sub: (a) => a.kurz || '', details: algoFacts, questions: algoQ, lookup: true, links: reaLinks,
    uebenExtra: () => '<a class="btn sm" href="#/reanimation/megacode" id="megaLink">Megacode (Training)</a>'
  });
  route(/^\/algorithmen(\/.*)?$/, () => { location.replace('#/leitsymptome'); });

  Object.assign(ET, { DECKS, makeDeck, DRUG_FIELDS, bprHTML, hasVal, drugFacts, DRUG_ASK, DRUG_DECK, scoreFacts, SCORES, SCORE_DECK, WISSEN_SCORES, scoreHref, ALGOS, algoFacts, LS_ITEMS, REA_ITEMS, algoQ });
})(window.ET);
