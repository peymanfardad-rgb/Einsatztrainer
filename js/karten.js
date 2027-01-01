/* EinsatzTrainer – Karteikarten wiederholen (FSRS): Kartenkatalog, Lernansicht mit 4 Knöpfen, Seite #/karten
 * Planung und Speicher: js/srs.js (ET.SRS). Hier: welche Karten es gibt (aus den Decks in js/decks.js und den
 * Lernen-Karten in js/lernen.js – gleiche id = dieselbe Karte) und wie sie abgefragt werden.
 */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, route, render, bindZoom, gapFront, SUBS, LCARDS, DECKS, record, setCleanup } = ET;
  const S = ET.SRS;

  // ---------- Kartenkatalog ----------
  const CARD = new Map();
  // Vorderseite erst beim ersten Ansehen bauen: EKG-Karten zeichnen sonst beim App-Start alle Streifen und 12-Kanal-Bilder
  const lazyFront = (card, make) => { let h = null; return Object.defineProperty(card, 'front', { enumerable: true, configurable: true, get: () => h == null ? (h = make()) : h, set: (v) => { h = v; } }); };
  DECKS.forEach(cfg => cfg.items.forEach(it => cfg.questions(it).forEach(q => {
    if (!q.id || CARD.has(q.id)) return;
    CARD.set(q.id, {
      id: q.id, deck: cfg.key, grp: cfg.key + ':' + it.id, sub: /^kq-/.test(q.id) ? 'tf9-saa' : undefined,
      eyebrow: q.top, front: `${q.pre || ''}<h2 class="${q.main.length > 40 ? 'long' : ''}">${esc(q.main)}</h2>`, back: q.a, custom: q.custom,
      details: () => cfg.details(it), item: it.name
    });
  })));
  LCARDS.forEach(c => {
    const ex = CARD.get(c.id);
    if (ex) { ex.sub = ex.sub || c.sub; ex.src = ex.src || c.src; return; }
    const cs = /^kc-[vzc]-(.+)$/.exec(c.id), kb = cs && ET.kbForCase && ET.kbForCase(cs[1]);
    CARD.set(c.id, lazyFront({
      id: c.id, deck: 'lernen', sub: c.sub, ...(c.subs ? { subs: c.subs } : {}), grp: cs ? 'c:' + cs[1] : c.id, ...(kb ? { details: () => ET.kbFacts(kb) } : {}),
      eyebrow: (SUBS[c.sub] ? SUBS[c.sub].tf.n + ' · ' : '') + c.top, back: c.back, src: c.src
    }, () => gapFront(c)));
  });
  // Schritt 36.3: gleiche Karten zusammenlegen (data/karten-gleich.js) – eine Karte je Fakt, in JEDEM Themenfeld / Deck der Gruppe,
  // im gemischten Plan einmal; der stärkere Lernstand bleibt (srs.js alias). Quizfragen bleiben unverändert.
  const ALIAS = {}, GLEICH_FEHLT = [], LC = new Map(LCARDS.map(c => [c.id, c]));
  (window.ET_KARTEN_GLEICH || []).forEach(([keep, ...rest]) => {
    const k = CARD.get(keep); if (!k) { GLEICH_FEHLT.push(keep, ...rest); return; }
    k.subs = k.subs || (k.sub ? [k.sub] : []); k.decks = k.decks || [k.deck];
    rest.forEach(id => {
      const o = CARD.get(id); if (!o) return GLEICH_FEHLT.push(id);
      (o.subs || [o.sub]).forEach(s => { if (s && !k.subs.includes(s)) k.subs.push(s); });
      if (!k.decks.includes(o.deck)) k.decks.push(o.deck);
      CARD.delete(id); ALIAS[id] = keep; if (LC.has(id)) LC.get(id).gleich = keep;   // Lernstand je Themenfeld zählt die behaltene Karte
    });
    if (!k.sub) k.sub = k.subs[0];
    if (k.subs.length) { const l = LC.get(keep); if (l) l.subs = k.subs; else LCARDS.push({ id: keep, sub: k.sub, subs: k.subs, top: k.eyebrow, front: k.front, back: k.back }); }
  });
  Object.entries(ET.QUIZ_ALT || {}).forEach(([o, n]) => { ALIAS['k' + o] = ALIAS['k' + n] || 'k' + n; });   // Karte zu einer zusammengelegten Quizfrage
  CARD.forEach(c => S.register(c.deck, [{ id: c.id, grp: c.grp, sub: c.sub, ...(c.subs ? { subs: c.subs } : {}), ...(c.decks && c.decks.length > 1 ? { decks: c.decks } : {}) }]));
  S.alias(ALIAS);
  Object.entries(ALIAS).forEach(([o, n]) => { const a = ET.P.lern && ET.P.lern[o]; if (!a) return; const b = ET.P.lern[n]; if (!b || a.r + a.w > b.r + b.w) ET.P.lern[n] = a; delete ET.P.lern[o]; ET.save(); });

  const DECK_NAMES = [['luecke', '🧩', 'Wissenslücke', 'Karten aus deinen Fehlern'], ['med', '💊', 'Medikamente'], ['score', '🧮', 'Scores & Schemata'], ['leit', '🩺', 'Leitsymptome'], ['kb', '📚', 'Krankheitsbilder'], ['kv', '🔎', 'Verdachtsdiagnose üben', 'Fallvignette → Verdachtsdiagnose'], ['rea', '💓', 'Reanimation'], ['lernen', '🎓', 'Themenfelder', 'Fragen, EKG, Behandlungspfade aus Fällen']];
  const deckFilter = (key) => key ? (x) => S.inDeck(x, key) : null;
  // Kritik 8, F2/F3/F5: Bereiche als ganze Zeilen (Linien-Icon, ≥ 44 px), leerer Bereich = „leer“ statt ✓
  const deckRows = (decks, mark = false) => `<div class="srsdecks">${ET.hubRows(decks.map(([k, ic, name, sub]) => { const s = S.summary(deckFilter(k)), n = S.queue(deckFilter(k)).all.length;
    return ['#/karten/lernen/' + k, ic, n ? `${name} (${n})` : name, s.total ? `${sub ? sub + ' · ' : ''}${s.due} fällig · ${s.fresh} neu · ${s.learned}/${s.total} gelernt` : `${sub ? sub + ' · ' : ''}leer – noch keine Karten`, '', mark && n ? 'hl' : '']; }))}</div>`;
  // Karte nachschlagen: Katalog oder Wissenslücke (Inhalt in P.gaps, js/luecken.js)
  const cardOf = (id) => CARD.get(id) || CARD.get(ALIAS[id]) || (/^gap:/.test(id) && ET.gapView ? ET.gapView(id) : null);
  // kurzer Text einer Karte für Listen („Schwierige Karten“)
  const cardLabel = (id) => {
    const c = CARD.get(id); if (c) return `${c.item ? c.item + ': ' : ''}${String(c.eyebrow || '').replace(/\?$/, '')}${c.item ? '' : ' – ' + c.front.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`.slice(0, 140);
    const g = /^gap:/.test(id) && (ET.P.gaps || {})[id.slice(4)]; return g ? (String(g.front) + (g.wahl ? ` (deine Antwort: ${g.wahl})` : '')).slice(0, 140) : id;
  };

  // ---------- Badge: jetzt fällige Karten (Lern- + Wiederholungskarten) ----------
  function updateSrsBadge() {
    const q = S.queue(null), n = q.learn.length + q.review.length;
    $$('[data-srsbadge]').forEach(b => { b.textContent = n > 99 ? '99+' : n; b.hidden = !n; });
  }

  // ---------- Übersicht fällig heute · neu · gelernt (auch in den Decks) ----------
  // Kritik 12, F12: scope = Name des Bereichs im Knopf („Karteikarten lernen · Medikamente (12)“), damit jeder Einstieg sagt, welche Karten er meint
  // Kritik 22, F23: ab 31 Karten ist eine Portion von 20 der Hauptknopf (je Karte rund 15 Sekunden, wie im Lernplan), „alle“ steht daneben
  const PORTION = 20, portion = (n) => n > PORTION * 1.5;
  function srsPanel(key, href, scope) {
    const now = Date.now();   // ein Zeitpunkt für Zahl und Knopf – sonst kann eine Karte dazwischen fällig werden (Zahl ≠ Knopf um 1)
    const f = typeof key === 'function' ? key : deckFilter(key), s = S.summary(f, now), q = S.queue(f, now), n = q.all.length;
    const ahead = !n && S.next(f, now), inMs = ahead ? S.nextLearnIn(f, now) : null;   // Kritik 11, F12: Lernkarte in den nächsten 20 min → schon jetzt lernbar (wie die Lernansicht)
    return `<section class="panel srsum"><div class="srstats">
        <div><b>${s.due}</b><span>jetzt fällig</span></div><div><b>${s.fresh}</b><span>neu heute</span></div><div><b>${s.learned}</b><span>gelernt von ${s.total}</span></div></div>
      ${portion(n) && /^#\/(karten|luecken)\/lernen$/.test(href) ? `<div class="row"><a class="btn primary" href="${href}/20">${PORTION} Karten, etwa 5 Minuten</a><a class="btn" href="${href}">Karteikarten lernen${scope ? ' · ' + esc(scope) : ''} (${n})</a></div>` : n ? `<div class="row"><a class="btn primary" href="${href}">Karteikarten lernen${scope ? ' · ' + esc(scope) : ''} (${n})</a></div>` : ahead ? `<div class="row"><a class="btn primary" href="${href}">Jetzt schon lernen</a></div><p class="note">Die nächste Karte wäre ${inMs ? 'in ' + S.fmtIvl(inMs) : 'gleich'} dran – frische Fehler darfst du vorziehen.</p>` : `<p class="note">Gerade ist nichts fällig${s.total ? ' – die nächsten Karten kommen, sobald sie dran sind' : ''}.</p>`}${s.later ? `<p class="note">Später heute ${s.later === 1 ? 'kommt noch 1 Karte' : `kommen noch ${s.later} Karten`} wieder.</p>` : ''}</section>`;   // Kritik 10, F10: Zahl = Knopf = Badge   // Kritik 9, F2: kein Hauptknopf ins Leere
  }

  // ---------- Lernansicht ----------
  // opts: { filter(info) → bool | null, title, backHref, backLabel, portion: true = nach 20 Karten Zwischenstopp }
  function study(opts) {
    let done = 0, keyH = null, soll = 0, bis = Infinity;
    const skip = new Set();   // Dosis-Fragen ohne passenden Patienten in dieser Runde überspringen
    const filter = (x) => !skip.has(x.id) && (!opts.filter || opts.filter(x));
    const head = (txt) => `<div class="pagehead"><a class="btn ghost sm" href="${opts.backHref}">← ${esc(opts.backLabel)}</a><h1>${esc(opts.title)}</h1><p>${txt}</p></div>`;
    setCleanup(() => { if (keyH) document.removeEventListener('keydown', keyH); });
    const rateRow = (id, only) => { const pv = S.preview(id); return `<div class="rate" role="group" aria-label="Wie gut wusstest du es?">${S.RATINGS.filter(([r]) => !only || only.includes(r)).map(([r, l, cls]) => `<button type="button" class="rbtn r-${cls}" data-r="${r}"><b>${l}</b><span>${pv[r].ivl}</span></button>`).join('')}</div>`; };
    const stueck = () => { soll = Math.min(PORTION, S.queue(filter).all.length) || PORTION; bis = done + soll; }; if (opts.portion) stueck();
    const pause = () => {   // Portion geschafft, es sind noch Karten dran
      const rest = S.queue(filter).all.length; if (!rest) return finish();
      app().innerHTML = head('Portion geschafft') + `<section class="panel center"><div class="score">${done}<small> Karten wiederholt</small></div>
        <p>${rest === 1 ? 'Heute ist noch 1 Karte dran' : `Heute sind noch ${rest} Karten dran`}. Sie laufen dir nicht weg: Die am längsten fälligen kommen immer zuerst.</p>
        <div class="row center"><button class="btn primary" id="mehr">${rest < PORTION ? (rest === 1 ? 'Noch 1 Karte' : `Noch ${rest} Karten`) : `Noch ${PORTION} Karten`}</button><a class="btn" href="#/">Für jetzt fertig</a></div></section>`;
      $('#mehr').onclick = () => { stueck(); show(); }; ET.softFocus(null, $('#app h1'));
    };
    const finish = () => {
      const left = S.nextLearnIn(filter), sm = S.summary(filter), more = sm.total - sm.learned > 0 && sm.fresh === 0;
      app().innerHTML = head(done ? `${done} ${done === 1 ? 'Karte' : 'Karten'} in dieser Runde` : 'Nichts fällig') + `<section class="panel center">
        <div class="score">${done}<small> ${done === 1 ? 'Karte' : 'Karten'} wiederholt</small></div>
        <p>${left != null ? `Die nächste Lernkarte ist in ${S.fmtIvl(left)} wieder dran.` : 'Für heute ist hier alles erledigt.'}${more && S.cfg().newPerDay > 0 ? ` Das Tageslimit für neue Karten (${S.cfg().newPerDay}) ist erreicht – einstellbar im <a href="#/lernstand">Lernstand</a>.` : ''}${S.cfg().newPerDay === 0 && sm.total > sm.learned ? ' Neue Karten sind ausgeschaltet (0 pro Tag) – einstellbar im <a href="#/profil/einstellungen">Profil</a>.' : ''}</p>
        <div class="row center">${left != null ? '<button class="btn primary" id="again">Weiter lernen</button>' : ''}<a class="btn" href="#/karten">Karten-Übersicht</a><a class="btn ghost" href="${opts.backHref}">${esc(opts.backLabel)}</a></div></section>`;
      if ($('#again')) $('#again').onclick = () => show();
    };
    const show = () => {
      const id = S.next(filter); if (!id) return finish();
      const c = cardOf(id); if (!c) { skip.add(id); return show(); }
      const q = S.queue(filter), t0 = Date.now(), wasNew = S.isNew(id);
      const sc = c.custom ? c.custom.make() : null;
      if (c.custom && !sc) { skip.add(id); return show(); }
      const rate = (r) => {
        S.rate(id, r, Date.now(), { dur: Date.now() - t0 });
        if (c.sub && record) record(id, r > 1);   // Beherrschung je Themenfeld (P.lern) bleibt erhalten
        done++; done >= bis ? pause() : show();
      };
      app().innerHTML = head(`${opts.portion ? `Karte ${done - bis + soll + 1} von ${soll} · ` : ''}${q.learn.length + q.review.length} fällig · ${q.fresh.length} neu${wasNew ? ' · <b>neue Karte</b>' : ''}`) +
        (sc ? `<section class="flash dqcard" id="card"><p class="eyebrow">${esc(c.eyebrow)}</p><div class="dq">${sc.html}</div>
            <div class="row center"><button class="btn primary big" id="chkd">Prüfen</button></div>
            <div id="ansx" hidden><div id="dqres"></div>${c.details ? `<details class="kbinfo"><summary>Alle Infos</summary>${c.details()}</details>` : ''}<div id="rrow"></div></div></section>`
          : `<section class="flash" id="card"><p class="eyebrow">${esc(c.eyebrow)}</p>${c.front}
            <button class="btn primary big" id="rev">Antwort zeigen</button>
            <div id="ansx" hidden><div class="answer" tabindex="-1">${c.back}</div>${c.details ? `<details class="kbinfo"><summary>Alle Infos</summary>${c.details()}</details>` : ''}${c.src ? `<p class="note">Quelle: ${esc(c.src)}</p>` : ''}${rateRow(id)}</div></section>`);
      bindZoom(app());
      const bindRates = () => $$('#card [data-r]').forEach(b => b.onclick = () => rate(+b.dataset.r));
      if (sc && sc.bind) sc.bind($('#card'));
      if (sc) {
        $('#chkd').onclick = () => {
          const r = sc.check();
          $('#dqres').innerHTML = `<div class="fb ${r.ok ? 'ok' : 'no'}"><h3>${r.ok ? 'Alles richtig!' : 'Nicht ganz – so ist es richtig:'}</h3>${r.html}</div>`;
          $$('#card .dq input, #card .dq select').forEach(x => { x.disabled = true; });
          $('#chkd').hidden = true; $('#ansx').hidden = false;
          // falsch = automatisch „Nochmal“, richtig = Schwer / Gut / Einfach selbst wählen
          $('#rrow').innerHTML = r.ok ? rateRow(id, [2, 3, 4]) : `<p class="note">Wird als <b>Nochmal</b> gewertet · wieder in ${S.preview(id)[1].ivl}.</p><div class="row center"><button type="button" class="btn primary" data-r="1">Weiter</button></div>`;
          bindRates(); const first = $('#rrow [data-r]'); if (first) first.focus();
        };
      } else {
        $('#rev').onclick = () => { $('#rev').hidden = true; $('#ansx').hidden = false; $('#card .answer').focus({ preventScroll: true }); };   // Kritik 10, F26: kein Bewertungsknopf vorgewählt
        bindRates();
      }
      // Tastatur: Leertaste = Antwort zeigen, 1–4 = bewerten
      if (keyH) document.removeEventListener('keydown', keyH);
      keyH = (e) => {
        if (!document.getElementById('card')) { document.removeEventListener('keydown', keyH); return; }   // Karte nicht mehr auf der Seite: Handler räumt sich selbst weg
        if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
        if ((e.key === ' ' || e.key === 'Enter') && $('#rev') && !$('#rev').hidden) { e.preventDefault(); $('#rev').click(); return; }
        if (/^[1-4]$/.test(e.key) && $('#ansx') && !$('#ansx').hidden) { const b = $(`#card [data-r="${e.key}"]`); if (b) { e.preventDefault(); b.click(); } }
      };
      document.addEventListener('keydown', keyH);
    };
    show();
  }

  // ---------- Seite „Karten wiederholen“ ----------
  route(/^\/karten$/, () => {
    app().innerHTML = `<div class="pagehead"><h1>Karteikarten</h1><p>Alle Karteikarten der App in einem gemeinsamen Plan: Die App plant, wann jede Karte wiederkommt – fällige zuerst, dann bis zu ${S.cfg().newPerDay} neue pro Tag. Nach „Antwort zeigen“ sagst du selbst, wie gut du es wusstest.</p></div>
      ${srsPanel(null, '#/karten/lernen', 'alle Bereiche')}
      <section class="panel"><h2 class="sh">Nach Bereich</h2>${deckRows(DECK_NAMES)}</section>
      <p class="note">Wie viele neue Karten pro Tag dazukommen, stellst du im <a href="#/profil/einstellungen">Profil → Einstellungen</a>. „Ein Medikament üben“ und das Quiz bleiben freies Üben und ändern keine Termine.</p>`;
  });
  route(/^\/karten\/lernen(?:\/([a-z]\w*))?(\/20)?$/, (key, p) => {
    const dn = DECK_NAMES.find(d => d[0] === key);
    study({ portion: p === '/20', filter: deckFilter(dn ? key : null), title: dn ? 'Karteikarten: ' + dn[2] : 'Karteikarten', backHref: '#/karten', backLabel: 'Karteikarten' });
  });

  Object.assign(ET, { CARD, CARD_ALIAS: ALIAS, CARD_GLEICH_FEHLT: GLEICH_FEHLT, cardOf, cardLabel, study, srsPanel, srsPortion: portion, updateSrsBadge, DECK_NAMES, deckRows });
})(window.ET);
