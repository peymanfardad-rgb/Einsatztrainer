/* EinsatzTrainer – Sichtungs-Trainer (Fahrplan Schritt 9, Teil 1, entschieden 25.12.2026): Vorsichtung nach PRIOR, ein Patient nach dem anderen.
 * Daten: data/sichtung.js. Routen: #/sichtung (Übersicht) · #/sichtung/<lage|mix> · #/sichtung/<lage|mix>/lernen | pruefung.
 * Lernen: nach jedem Patienten die Begründung. Prüfung: Uhr läuft mit (kein Zeitlimit, Richtwert 1 Minute), Auswertung am Ende.
 * Wertung: richtige Farbe je Patient. Trainingsziel = mindestens 80 %, kein roter Patient zu niedrig eingestuft (Untertriage ist gefährlicher als Übertriage)
 *   und keine lebensrettende Maßnahme ausgelassen (Entscheidung 25.12.2026, Kritik 17, F1). Ergebnis unter #/sichtung/<lage|mix>/ergebnis (letzte Runde).
 * Speicher P.sichtung = { r: { <lage>: { best, ok, n, l, at, sec } }, f: { <patient>: 1 richtig | 0 falsch }, l: { <lage>: 1 gelernt }, u: angefangene Runden, z: letzte Runde je Lage }.
 * Wissenslücke: falsche Farbe si:<patient>, falsche Sofortmaßnahme si:<patient>:m (beide als Auswahlfrage). */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, P, save, route, shuffle, gapAdd } = ET;
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const D = window.ET_SICHTUNG, FARBE = { rot: 'Rot', gelb: 'Gelb', gruen: 'Grün' }, RANG = { gruen: 0, gelb: 1, rot: 2 }, ZIEL = 80, N = 10;
  const TUN = { atem: 'Atemweg frei machen', blut: 'Blutung stoppen', ohne: 'Weder noch: rot markieren und weiter' };
  const S = () => { const s = P.sichtung = P.sichtung || {}; s.r = s.r || {}; s.f = s.f || {}; s.l = s.l || {}; s.u = s.u || {}; s.z = s.z || {}; return s; };
  const ALLE = D.lagen.flatMap(l => l.pat.map(p => ({ ...p, lage: l })));
  const schritt = (k) => D.schritte.find(s => s.k === k);
  const MIX = { id: 'mix', t: 'Gemischt', text: 'Zehn Patienten aus allen Lagen, zuerst die, die du noch nicht kennst oder zuletzt falsch hattest. Bei jedem Patienten steht dabei, was passiert ist.' };
  const lage = (id) => id === 'mix' ? MIX : D.lagen.find(l => l.id === id);
  const recTxt = (id) => { const r = S().r[id]; return r ? `Bestwert ${r.best} %${r.ok ? ' · ✓ Trainingsziel erreicht' : ''}` : S().l[id] ? 'gelernt, noch keine Prüfung' : 'noch nicht geübt'; };

  // ein Patient: vollständig, Schritt passt zur Farbe, Sofortmaßnahme nur bei Rot (auch für data/manv.js)
  function pruefPat(list, wo) {
    const bad = []; list.forEach(p => { const s = schritt(p.s); if (!p.wer || !p.b || !p.w || !FARBE[p.f] || !s) return bad.push(`${wo} ${p.id}: unvollständig`); if (s.r !== p.f) bad.push(p.id + ': Schritt passt nicht zur Farbe');
      if ((p.f === 'rot') !== !!(p.m && p.m.length) || (p.m || []).some(m => !TUN[m])) bad.push(p.id + ': Sofortmaßnahme'); if (p.ib && !(/[CE]/.test(p.s) && p.m && p.m[0] === 'ohne')) bad.push(p.id + ': ib passt nicht'); }); return bad;
  }
  function validate() {
    const bad = [], ids = new Set();
    D.lagen.forEach(l => { if (!l.id || !l.t || !l.text || l.pat.length !== N) bad.push(l.id + ': Titel, Text oder Zahl der Patienten');
      if (!['rot', 'gelb', 'gruen'].every(f => l.pat.filter(p => p.f === f).length >= 2)) bad.push(l.id + ': von jeder Farbe mindestens zwei');
      l.pat.forEach(p => { if (ids.has(p.id)) bad.push('doppelt: ' + p.id); ids.add(p.id); }); bad.push(...pruefPat(l.pat, l.id)); });
    return bad;
  }

  // PRIOR als Liste: Frage, Erkennungszeichen, Farbe; ent = entscheidende Frage hervorheben (nach der Antwort)
  const punkt = (f) => `<i class="sifa" data-f="${f}" aria-hidden="true"></i>`;
  const priorHTML = (ent) => `<ol class="siprior">${D.schritte.map(s => `<li data-k="${s.k}"${ent === s.k ? ' class="ent"' : ''}>${punkt(s.r)}<span>${ent === s.k ? '<span class="sient">Hier fällt die Entscheidung</span>' : ''}<b>${s.k === '0' ? 'Siebenmal „nein“' : (/[A-E]/.test(s.k) ? s.k + ' – ' : '') + esc(s.f)}</b><span class="why">${esc(s.ja)}${s.tun ? `. Sofort: ${esc(s.tun)}` : ''}</span></span><span class="sifn">${FARBE[s.r]}</span></li>`).join('')}</ol>
    <p>Geh die Fragen von oben nach unten durch. <b>Das erste „Ja“ entscheidet</b>, danach fragst du nicht weiter.</p><p class="note">${esc(D.kinder)}</p>`;

  // ---------- Zwischenstand (Kritik 17, F8): u[<lage>:<lernen|pruefung>] = { p: [ids], a: [[farbe, maßnahme]], sec } ----------
  const offen = (id, m) => { const u = S().u[id + ':' + m]; return u ? Math.min(u.a.length + 1, u.p.length) : 0; };
  const voll = (id, m) => { const u = S().u[id + ':' + m]; return !!u && u.a.length >= u.p.length; };
  const zeilTxt = (id) => { const e = offen(id, 'pruefung'), l = offen(id, 'lernen'), st = (m, w, k) => !k ? '' : voll(id, m) ? w + ' fertig, noch nicht ausgewertet' : `${w} angefangen, Patient ${k}`, t = [st('pruefung', 'Prüfung', e), st('lernen', 'Lernen', l)].filter(Boolean); return (S().r[id] || !t.length ? [recTxt(id)] : []).concat(t).join(' · '); };

  // ---------- Übersicht ----------
  // Ein Vorschlag für alle, die schon geübt haben: Angefangenes, dann die nächste Lage ohne Trainingsziel, dann der ganze Einsatz
  // Angefangenes, zuletzt Geübtes zuerst; Stände von vor 1.218.0 haben noch keine Zeit (at) und bekommen sie hier
  function angefangen() {
    const s = S(), o = [], zeit = (u) => u.at || (u.at = Date.now());
    D.lagen.concat(MIX).forEach(l => [['pruefung', 'Prüfung'], ['lernen', 'Lernen']].forEach(([m, w]) => { const k = offen(l.id, m); if (k) o.push({ at: zeit(s.u[l.id + ':' + m]), n: l.t, h: `#/sichtung/${l.id}/${m}`, d: voll(l.id, m) ? w + ' fertig, Auswertung ansehen' : `${w}, Patient ${k} von ${s.u[l.id + ':' + m].p.length}` }); }));
    (ET.MANV || []).forEach(e => { const u = (s.e || {})[e.id]; if (u) o.push({ at: zeit(u), n: e.t, h: `#/sichtung/einsatz/${e.id}/lauf`, d: u.i >= e.schritte.length ? 'Alle Schritte fertig, Ergebnis ansehen' : `Ganzer Einsatz, Schritt ${u.i + 1} von ${e.schritte.length}` }); });
    return o.sort((a, b) => b.at - a.at);
  }
  // „Weitermachen“ auf Heute (Kritik 21, F22), wie ET.runde.neueste(): nach 7 Tagen nur noch hier in der Sichtung
  const siOffen = () => { const a = angefangen()[0]; return a && Date.now() - a.at < 7 * 864e5 ? { at: a.at, h: a.h, ic: '🚨', t: 'Sichtung: ' + a.n, d: a.d } : null; };
  function vorschlag() {
    const s = S(), M = ET.MANV || [], da = angefangen()[0]; if (da) return ['Weitermachen: ' + da.n, da.h];
    const l = D.lagen.find(x => !(s.r[x.id] || {}).ok); if (l) return [(s.l[l.id] || s.r[l.id] ? 'Prüfung: ' : 'Nächste Lage: ') + l.t, '#/sichtung/' + l.id];
    const e = M.find(x => !(s.r[x.id] || {}).ok); return e ? ['Ganzer Einsatz: ' + e.t, '#/sichtung/einsatz/' + e.id] : ['Gemischt üben', '#/sichtung/mix'];
  }
  route(/^\/sichtung$/, () => {
    const s = S(), neu = !Object.keys(s.r).length && !Object.keys(s.l).length && !Object.keys(s.u).length && !Object.keys(s.e || {}).length, v = neu ? null : vorschlag();
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/training">← Training</a><h1>Sichtung üben</h1><p>Viele Verletzte, wenige Helfer (MANV, Massenanfall von Verletzten): Wer braucht zuerst Hilfe? Du sichtest nach PRIOR, einem festen Ablauf mit sieben Fragen.</p></div>
      <div class="stack schmal">${neu ? `<section class="panel"><h2 class="sh">Zum ersten Mal hier?</h2><p>Lies kurz die sieben Fragen. Dann sichtest du zehn Verletzte und bekommst zu jedem eine Erklärung. Die Fragen kannst du dabei jederzeit aufklappen.</p><div class="row"><a class="btn primary big" href="#/sichtung/${D.lagen[0].id}/lernen">Erste Lage lernen: ${esc(D.lagen[0].t)}</a></div></section><section class="panel"><h2 class="sh">Die sieben Fragen</h2>${priorHTML()}</section>` : `<section class="panel"><h2 class="sh">Als Nächstes</h2><div class="row"><a class="btn primary big" href="${v[1]}">${esc(v[0])}</a></div></section>`}
      ${ET.hubGroup('Lagen', D.lagen.map(l => ['#/sichtung/' + l.id, '🚨', l.t, `${l.pat.length} Patienten · ${zeilTxt(l.id)}`]).concat([['#/sichtung/mix', '🔁', MIX.t, `${N} Patienten aus allen Lagen · ${zeilTxt('mix')}`]]))}
      ${ET.MANV ? ET.hubGroup('Danach: ganzer Einsatz', ET.MANV.map(e => ['#/sichtung/einsatz/' + e.id, '🚑', e.t, `${e.kurz} · ${s.e && s.e[e.id] ? `angefangen, Schritt ${Math.min(s.e[e.id].i + 1, e.schritte.length)}` : recTxt(e.id) === 'noch nicht geübt' ? e.dauer : recTxt(e.id)}`])) : ''}
      ${neu ? '' : `<details class="panel"><summary><b>So geht PRIOR</b></summary>${priorHTML()}</details>`}
      <section class="panel"><h2 class="sh">Gut zu wissen</h2><ul class="teach"><li>Was du machst, heißt <b>Vorsichtung</b>. Du vergibst nur Rot, Gelb und Grün. In Büchern heißen sie auch Sichtungskategorie (SK) I, II und III.</li><li><b>Blau</b> (ohne Überlebenschance) und den <b>Tod</b> stellt nur ein Arzt fest.</li><li>Behandelt wird nur zweierlei: Atemweg frei machen und starke Blutungen stoppen.</li><li>Höchstens etwa eine Minute pro Patient. Ändert sich der Zustand, wird neu gesichtet.</li></ul>
        <p class="note">Welcher Algorithmus gilt, legt dein Rettungsdienst fest. Manche nutzen mSTaRT, das in einer anderen Reihenfolge fragt. Frag auf deiner Wache nach. <a class="pmore" href="#/lernen/thema/tf10-org">Lernseite: MANV und Einsatzorganisation →</a></p></section></div>`;
  });

  route(/^\/sichtung\/(\w+)$/, (id) => {
    const l = lage(id); if (!l) { location.replace('#/sichtung'); return; }
    const da = S().l[id] || S().r[id], ex = offen(id, 'pruefung'), le = offen(id, 'lernen'), erstP = ex || (!le && da), a = (m, t, p) => `<a class="btn${p ? ' primary big' : ''}" href="#/sichtung/${id}/${m}">${t}</a>`;
    const bP = a('pruefung', ex ? (voll(id, 'pruefung') ? 'Prüfung auswerten' : `Prüfung weitermachen, Patient ${ex}`) : 'Prüfung starten', erstP), bL = a('lernen', le ? (voll(id, 'lernen') ? 'Lernen auswerten' : `Weiterlernen, Patient ${le}`) : da ? 'Nochmal lernen' : 'Lernen', !erstP);
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung">← Sichtung</a><h1>${esc(l.t)}</h1><p>${zeilTxt(id)}</p></div>
      <div class="stack schmal"><section class="panel"><p>${esc(l.text)}</p><div class="row">${erstP ? bP + bL : bL + bP}${ex || le ? '<button type="button" class="btn ghost" id="sineu">Neu beginnen</button>' : ''}</div>${S().z[id] ? `<p class="note"><a class="pmore" href="#/sichtung/${id}/ergebnis">Letztes Ergebnis ansehen →</a></p>` : ''}</section>
      <section class="panel"><ul class="teach"><li><b>Lernen:</b> Nach jedem Patienten siehst du, welche Frage entschieden hat und warum. Die PRIOR-Fragen kannst du jederzeit aufklappen.</li><li><b>Prüfung:</b> Die Uhr läuft mit und hält an, wenn du die App verlässt. Die Auswertung kommt am Ende. Niemand wird übersprungen.</li><li><b>Trainingsziel der App:</b> mindestens ${ZIEL} % der Farben richtig, kein roter Patient zu niedrig eingestuft und keine lebensrettende Maßnahme ausgelassen (Blutung stoppen, Atemweg frei machen).</li><li>Du kannst jederzeit aufhören und später beim selben Patienten weitermachen.</li></ul></section></div>`;
    if ($('#sineu')) $('#sineu').onclick = async () => { if (!(await ET.ask(ex && le ? `Deine angefangene Prüfung (bis Patient ${ex}) und dein angefangenes Lernen (bis Patient ${le}) werden beide verworfen.` : `${ex ? 'Deine angefangene Prüfung' : 'Dein angefangenes Lernen'} (bis Patient ${ex || le}) wird verworfen.`, 'Neu beginnen', 'Behalten', 'weg'))) return; delete S().u[id + ':pruefung']; delete S().u[id + ':lernen']; save(false); ET.render(); };
  });

  // ---------- Durchgang ----------
  const waehle = (id) => id !== 'mix' ? shuffle(ALLE.filter(p => p.lage.id === id))
    : (() => { const f = S().f, r = (p) => f[p.id] === 0 ? 0 : f[p.id] == null ? 1 : 2, q = shuffle(ALLE.slice()).sort((a, b) => r(a) - r(b)), o = []; // je Farbe eine Mindestzahl, damit man nicht nur Rot sieht
      const nr = 3 + Math.floor(Math.random() * 3), ng = 2 + Math.floor(Math.random() * 2); Array.from({ length: N }, (_, j) => j < nr ? 'rot' : j < nr + ng ? 'gelb' : 'gruen').forEach(c => { const p = q.find(x => x.f === c && !o.includes(x)); if (p) o.push(p); }); return shuffle(o); })();
  route(/^\/sichtung\/(\w+)\/(lernen|pruefung)$/, (id, m) => { const l = lage(id); if (!l) { location.replace('#/sichtung'); return; } run(l, m === 'pruefung'); });

  const gutF = (p, a) => a.f === p.f, gutM = (p, a) => p.f !== 'rot' || a.f !== 'rot' || p.m.includes(a.m);
  const lebens = (p) => p.f === 'rot' && !p.m.includes('ohne');   // Blutung stoppen oder Atemweg frei machen ist hier zwingend
  const sofort = (p) => p.m.includes('ohne') ? 'nichts von beidem, rot markieren und weitergehen' : p.m.map(m => TUN[m]).join(' oder ');
  // Warum die gewählte Maßnahme falsch war (F4). Gilt für alle Patienten: Wer „ohne“ braucht, spricht oder atmet frei und hat keine sichtbare starke Blutung (Selbsttest prüft die Zuordnung)
  const warum = (p, m) => p.m.includes('blut') ? (m === 'atem' ? 'Zuerst die Blutung: Bei PRIOR kommt sie noch vor dem Atemweg.' : 'Ohne gestoppte Blutung verblutet dieser Mensch, während du weitergehst.')
    : !p.m.includes('ohne') ? (m === 'blut' ? 'Das Problem ist hier der Atemweg, nicht eine Blutung.' : 'Ohne freien Atemweg erstickt dieser Mensch, während du weitergehst.')
    : m === 'atem' ? 'Der Atemweg ist frei, denn dieser Mensch spricht mit dir. Hier kostet die Maßnahme nur Zeit, die anderen fehlt.' : `Du siehst keine Blutung, die du stoppen könntest.${p.ib ? ' Eine innere Blutung ist möglich, lässt sich hier aber nicht stillen: rot markieren und schnell melden.' : /[CE]/.test(p.s) ? ' Rot markieren und schnell melden.' : ''}`;
  const TUNK = { atem: 'Atemweg frei machen', blut: 'Blutung stoppen', ohne: 'keine Maßnahme' };
  const entsch = (p) => p.s === '0' ? 'Alle Fragen „nein“, kann gehen.' : `Es entscheidet: <b>${/[A-E]/.test(p.s) ? p.s + ' – ' : ''}${esc(schritt(p.s).f)}</b>`;
  // Fehler als Auswahlfragen in die Wissenslücke, letzter Stand je Patient; Rückgabe = Zahl der Karten
  function merke(pat, ant, src) {
    let c = 0; const s = S(); pat.forEach((p, k) => { s.f[p.id] = gutF(p, ant[k]) ? 1 : 0; const a = ant[k], top = 'Vorsichtung nach PRIOR', grund = `${p.s === '0' ? 'Alle Fragen „nein“.' : (/[A-E]/.test(p.s) ? p.s + ' – ' : '') + schritt(p.s).f} ${p.w}`;
      if (!gutF(p, a)) { c++; gapAdd('si:' + p.id, { src, top, front: `${p.wer}: ${p.b} Welche Farbe nach PRIOR?`, back: `<p><b>${FARBE[p.f]}</b></p><p>${esc(grund)}</p>`, mc: { q: `${p.wer}: ${p.b} Welche Farbe nach PRIOR?`, o: ['Rot', 'Gelb', 'Grün', 'Blau'], k: [RANG.rot - RANG[p.f]], e: grund } }); }
      else if (!gutM(p, a) && p.m.length === 1) { c++; const q = `${p.wer}: ${p.b} Was machst du in der Vorsichtung sofort?`; gapAdd('si:' + p.id + ':m', { src, top, front: q, back: `<p><b>${esc(TUN[p.m[0]])}</b></p><p>${esc(p.w)}</p>`, mc: { q, o: [TUN.atem, TUN.blut, TUN.ohne, 'Zugang legen und Infusion geben'], k: [['atem', 'blut', 'ohne'].indexOf(p.m[0])], e: p.w } }); } });
    return c;
  }
  const kartenTxt = (c) => c ? `<p class="note">${c === 1 ? 'Ein Fehler liegt' : c + ' Fehler liegen'} als ${c === 1 ? 'Karte' : 'Karten'} in der <a href="#/luecken">Wissenslücke</a>.</p>` : '';

  // Auswertung einer Runde (auch js/manv.js): zu niedrig (Rote zuerst), zu hoch, Farbe richtig aber Maßnahme falsch, ganz richtig
  function wertung(pat, ant) {
    const x = pat.map((p, k) => [p, ant[k]]), f = (t) => x.filter(([p, a]) => t(p, a)), unter = f((p, a) => RANG[a.f] < RANG[p.f]).sort((u, v) => RANG[v[0].f] - RANG[u[0].f]), ueber = f((p, a) => RANG[a.f] > RANG[p.f]);
    const mass = f((p, a) => gutF(p, a) && !gutM(p, a)), ok = pat.length - unter.length - ueber.length;
    return { n: pat.length, ok, pct: Math.round(ok / pat.length * 100), unter, ueber, mass, fehlt: mass.filter(([p]) => lebens(p)), unnoetig: mass.filter(([p]) => !lebens(p)), gut: f((p, a) => gutF(p, a) && gutM(p, a)), rotWeg: unter.filter(([p]) => p.f === 'rot').length, lebWeg: mass.filter(([p]) => lebens(p)).length };
  }
  const anfang = (p) => { const t = (/^.*?[.!?](?=\s|$)/.exec(p.b) || [p.b])[0]; return t.length > 80 ? t.slice(0, 76).replace(/\s\S*$/, '') + ' …' : t; };
  const zeile = ([p, a], cls) => `<li class="${cls}"><details class="kres"><summary>${punkt(p.f)}<span class="krq">${esc(p.wer)}<span class="why">${esc(anfang(p))}</span><span class="siwas">${gutF(p, a) ? (gutM(p, a) ? `${FARBE[p.f]}, richtig` : `Sofort dran: ${TUNK[p.m[0]]}, du hattest: ${TUNK[a.m] || '–'}`) : `Richtig: ${FARBE[p.f]}, du hattest ${FARBE[a.f]}`}</span></span></summary><div class="kresb"><p>${esc(p.b)}</p><p class="sis">${entsch(p)}</p>${gutF(p, a) && !gutM(p, a) && a.m ? `<p><b>Deine Maßnahme:</b> ${esc(warum(p, a.m))}</p>` : ''}<p>${esc(p.w)}</p>${p.f === 'rot' ? `<p><b>Sofort dran:</b> ${esc(sofort(p))}.</p>` : ''}</div></details></li>`;
  const block = (t, d, list, cls) => list.length ? `<section class="panel"><h2 class="sh">${t}</h2><p class="note">${d}</p><ul class="kresl">${list.map(x => zeile(x, cls)).join('')}</ul></section>` : '';
  const bloecke = (W, gut) => block('Zu niedrig eingestuft', 'Das ist der gefährlichere Fehler: Diese Patienten würden zu lange warten.', W.unter, 'no') + block('Lebensrettende Maßnahme ausgelassen', 'Die Farbe stimmt. Aber Atemweg frei machen und starke Blutung stoppen wirken sofort und dürfen nicht fehlen.', W.fehlt, 'no')
    + block('Zu hoch eingestuft', 'Weniger gefährlich, bindet aber Helfer, die den Roten fehlen.', W.ueber, 'part') + block('Unnötige Maßnahme', 'Die Farbe stimmt. Hier war aber keine der beiden Maßnahmen nötig: Das kostet Zeit, die anderen fehlt.', W.unnoetig, 'part') + (gut ? block('Richtig', 'Antippen zeigt die Begründung.', W.gut, 'ok') : '');

  // ext (js/manv.js): eigene Patientenliste in fester Reihenfolge, bisherige Antworten, Zurück-Ziel, Text vor dem Zähler, Balken [Schritt, Schritte], halt(antworten) nach jedem Patienten, ende(pat, ant)
  ET.siSperre = 400;   // ms: ein Doppeltipp auf „Prüfen“ überspringt die Erklärung nicht (F20; der Selbsttest setzt 0)
  function run(l, exam, ext = {}) {
    const key = `${l.id}:${exam ? 'pruefung' : 'lernen'}`, u = ext.pat ? null : S().u[key], altP = u && u.p.map(x => ALLE.find(p => p.id === x)), alt = altP && altP.length && altP.every(Boolean) ? u : null;
    const pat = ext.pat || (alt ? altP : waehle(l.id)), n = pat.length, ant = ext.ant ? ext.ant.slice() : alt ? alt.a.map(([f, m]) => ({ f, m })) : []; let i = ant.length, a = {}, auf = false, ms = alt ? alt.sec * 1000 : 0, seg = document.hidden ? 0 : Date.now(); const rueck = exam ? -1 : i;
    document.body.classList.add('playing');
    const sek = () => Math.round((ms + (seg ? Date.now() - seg : 0)) / 1000);   // hält an, solange die App im Hintergrund ist (F10)
    const halt = () => { if (ext.halt) return ext.halt(ant); S().u[key] = { p: pat.map(p => p.id), a: ant.map(x => [x.f, x.m || '']), sec: sek(), at: Date.now() }; save(false); };
    const opt = (p, zu) => Object.keys(FARBE).map(f => { const r = f === p.f, on = a.f === f, w = !zu ? '' : r ? (on ? '✓ Richtig' : 'Richtig wäre') : on ? '✕ Deine Wahl' : ''; return `<button type="button" class="sic${on ? ' on' : ''}${zu ? (r ? ' right' : on ? ' wrong' : ' neutral') : ''}" data-f="${f}" aria-pressed="${on}" ${zu ? 'disabled' : ''}>${punkt(f)}<span>${FARBE[f]}</span>${w ? `<span class="sicw">${w}</span>` : ''}</button>`; }).join('');
    // nach der Antwort: erste Maßnahme in p.m = richtig, weitere = auch vertretbar (F13)
    const tunCls = (p, k) => { const on = a.m === k, j = p.m.indexOf(k); return j === 0 ? (on ? ' right' : gutM(p, a) ? ' missed besser' : ' missed') : j > 0 ? (on ? ' right auch' : ' neutral auch') : on ? ' wrong' : ' neutral'; };
    const tun = (p, zu) => Object.entries(TUN).map(([k, t]) => `<button type="button" class="mco${a.m === k ? ' on' : ''}${zu ? tunCls(p, k) : ''}" data-m="${k}" aria-pressed="${a.m === k}" ${zu ? 'disabled' : ''}><span class="box"></span><span>${esc(t)}</span></button>`).join('');

    function draw() {
      const p = pat[i], last = i + 1 === n, pr = ext.balken ? (ext.balken[0] + i / n) / ext.balken[1] * 100 : i / n * 100; a = {};
      app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="${ext.zurueck || '#/sichtung/' + l.id}">← Unterbrechen</a><h1>${esc(l.t)}</h1></div>
        <div class="qsticky schmal"><p class="qclk">${exam ? `<b id="siclk">${mmss(sek())}</b> · ` : ''}${ext.kopf || ''}Patient ${i + 1} von ${n}</p><div class="qprog" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pr)}" aria-valuetext="Patient ${i + 1} von ${n}"><i style="width:${pr}%"></i></div></div>
        <section class="panel quiz ktask schmal">${i && i === rueck ? `<details class="kmust sirk"><summary>Letzte Erklärung ansehen</summary><ul class="kresl">${zeile([pat[i - 1], ant[i - 1]], '').replace('<details class="kres"', '<details class="kres" open')}</ul></details>` : ''}<h2 class="qq">${esc(p.wer)}</h2>${l.id === 'mix' ? `<p class="note">Lage: ${esc(p.lage.t)}</p>` : ''}<p class="sib">${esc(p.b)}</p>
          <div class="sics" role="group" aria-label="Welche Farbe?">${opt(p)}</div>
          <div id="situn" hidden><h3 class="kh" id="sitq">Was machst du sofort?</h3><div class="mc eins" role="group" aria-labelledby="sitq">${tun(p)}</div></div><p class="sr-only" id="sihint" role="status"></p>
          <div id="sifb"></div>
          ${exam ? '' : `<details class="kmust sipr"${auf ? ' open' : ''}><summary>PRIOR-Fragen ansehen</summary><div class="siprw">${priorHTML()}</div></details>`}</section>
        <div class="kbar schmal"><div class="row"><button type="button" class="btn primary" id="siw" disabled>${exam ? (last ? 'Auswertung' : 'Nächster Patient') : 'Prüfen'}</button></div></div>`;
      const bereit = () => { $('#siw').disabled = !(a.f && (a.f !== 'rot' || a.m)); $('#sihint').textContent = a.f === 'rot' && !a.m ? 'Wähle noch, was du sofort machst.' : ''; };
      const wahl = (sel, key) => $$(sel).forEach(b => { b.onclick = () => { a[key] = b.dataset[key]; $$(sel).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        if (key === 'f') { const r = a.f === 'rot', box = $('#situn'); box.hidden = !r; if (!r) { delete a.m; $$('.mco').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', false); }); } else if (box.getBoundingClientRect().bottom > innerHeight - 90) box.scrollIntoView({ block: 'center' }); }
        bereit(); }; });
      wahl('.sic', 'f'); wahl('.mco', 'm');
      if ($('.sipr')) $('.sipr').ontoggle = () => { auf = $('.sipr').open; };
      $('#siw').onclick = () => { ant[i] = a; halt(); if (exam) return weiter(); pruefe(p, last); };
    }
    // Lernen: Begründung zeigen
    function pruefe(p, last) {
      const ok = gutF(p, a), mok = gutM(p, a), zu = Date.now() + ET.siSperre;
      $('.sics').innerHTML = opt(p, 1); $('#situn').hidden = !(p.f === 'rot' && a.f === 'rot'); if (!$('#situn').hidden) $('#situn .mc').innerHTML = tun(p, 1);
      const dran = p.f === 'rot' ? `<p><b>Sofort wäre dran:</b> ${esc(sofort(p))}.</p>` : '';
      $('#sifb').innerHTML = `<div class="sifbx ${!ok ? 'no' : mok ? 'ok' : 'part'}"><h3>${!ok ? 'Richtig wäre: ' + FARBE[p.f] : mok ? 'Richtig: ' + FARBE[p.f] : 'Farbe richtig, Sofortmaßnahme falsch'}</h3>${ok && !mok ? dran + `<p>${esc(warum(p, a.m))}</p>` : ''}<p class="sis">${entsch(p)}</p><p>${esc(p.w)}</p>${ok ? '' : dran}</div>`;
      if ($('.siprw')) $('.siprw').innerHTML = priorHTML(p.s);
      const w = $('#siw'); w.textContent = last ? ext.last || 'Auswertung' : 'Nächster Patient'; w.onclick = () => { if (Date.now() >= zu) weiter(); };
      ET.headFocus($('#sifb h3')); $('#sifb').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    function weiter() { if (++i < n) { draw(); scrollTo(0, 0); ET.headFocus($('.ktask h2')); } else ende(); }

    function ende() {
      if (ext.ende) return ext.ende(pat, ant);
      const sec = sek(), s = S(), W = wertung(pat, ant), ziel = W.pct >= ZIEL && !W.rotWeg && !W.lebWeg;
      if (exam) { const r = s.r[l.id] || { best: 0, ok: false, n: 0 }; s.r[l.id] = { best: Math.max(r.best, W.pct), ok: r.ok || ziel, n: r.n + 1, l: W.pct, at: Date.now(), sec }; } else s.l[l.id] = 1;
      s.z[l.id] = { e: exam ? 1 : 0, p: pat.map(p => p.id), a: ant.map(x => [x.f, x.m || '']), sec, k: merke(pat, ant, 'Sichtung: ' + l.t), at: Date.now() };
      delete s.u[key]; frisch = true; ET.zaehle('sicht'); save(); location.replace(`#/sichtung/${l.id}/ergebnis`);
    }
    if (!ext.pat) { const timer = exam ? setInterval(() => { const c = $('#siclk'); if (c) c.textContent = mmss(sek()); }, 1000) : null;
      const uhr = () => { const x = S().u[key]; if (x && exam) { x.sec = sek(); save(false); } }, weg = () => { if (document.hidden) { if (seg) ms += Date.now() - seg; seg = 0; uhr(); } else if (!seg) seg = Date.now(); };
      document.addEventListener('visibilitychange', weg); addEventListener('pagehide', uhr);
      ET.drillKeys(TASTEN, '#siw', () => { clearInterval(timer); document.removeEventListener('visibilitychange', weg); removeEventListener('pagehide', uhr); uhr(); }); }   // beim Verlassen den Uhrstand sichern
    if (i < n) draw(); else if (exam || !n) ende();
    else { i = n - 1; draw(); a = ant[i]; $('#siw').disabled = false; pruefe(pat[i], true); }   // beim letzten Patienten unterbrochen: erst seine Erklärung, dann die Auswertung
  }
  const TASTEN = '.sic, #situn:not([hidden]) .mco'; let frisch = false;

  // ---------- Ergebnis (eigene Adresse, bleibt nach Neuladen: F9) ----------
  route(/^\/sichtung\/(\w+)\/ergebnis$/, (id) => {
    const l = lage(id), z = l && S().z[id], pat = z && z.p.map(x => ALLE.find(p => p.id === x)); if (!z || !pat.every(Boolean)) { location.replace('#/sichtung' + (l ? '/' + id : '')); return; }
    const exam = !!z.e, ant = z.a.map(([f, m]) => ({ f, m })), W = wertung(pat, ant), ziel = W.pct >= ZIEL && !W.rotWeg && !W.lebWeg, soll = Math.ceil(W.n * ZIEL / 100), pp = Math.max(1, Math.round(z.sec / W.n)), rk = W.mass.length + W.gut.filter(([p]) => p.f === 'rot').length;
    const nicht = exam ? 'Trainingsziel nicht erreicht: ' : 'Für das Trainingsziel reicht das noch nicht: ', satz = W.rotWeg ? `${nicht}${W.rotWeg === 1 ? 'Ein roter Patient wurde' : W.rotWeg + ' rote Patienten wurden'} zu niedrig eingestuft.` : W.lebWeg ? `${nicht}${W.lebWeg === 1 ? 'Eine lebensrettende Maßnahme wurde' : W.lebWeg + ' lebensrettende Maßnahmen wurden'} ausgelassen.` : ziel ? (exam ? 'Trainingsziel erreicht.' : 'Das würde in der Prüfung für das Trainingsziel reichen.') : `${nicht}${W.ok} von ${W.n} Farben richtig, ${soll} sind nötig.`;
    const zeit = exam ? `${z.sec < 60 ? (z.sec === 1 ? '1 Sekunde' : z.sec + ' Sekunden') : mmss(z.sec) + ' Minuten'}, etwa ${pp === 1 ? '1 Sekunde' : pp + ' Sekunden'} pro Patient (Richtwert: höchstens 60)` : '';
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/sichtung/${id}">← ${esc(l.t)}</a><h1>Ergebnis</h1><p>${exam ? 'Prüfung' : 'Lernen, zählt nicht für den Bestwert'}</p></div>
      <div class="stack schmal"><section class="panel center"><div class="score">${W.ok}<small> von ${W.n} Farben richtig</small></div><div class="meter"><i class="${ziel ? 'good' : W.pct >= 50 ? 'warn' : 'bad'}" style="width:${W.pct}%"></i></div>
        <p class="verdict">${satz}</p>${rk ? `<p class="note">Sofortmaßnahme richtig: ${rk - W.mass.length} von ${rk}</p>` : ''}${zeit ? `<p class="note">${zeit}</p>` : ''}
        <div class="row center">${exam ? `<a class="btn primary" href="#/sichtung/${id}/pruefung">Nochmal</a><a class="btn" href="#/sichtung">Zur Übersicht</a>` : !ziel ? `<a class="btn primary" href="#/sichtung/${id}/lernen">Nochmal lernen</a><a class="btn" href="#/sichtung">Zur Übersicht</a>` : `<a class="btn primary" href="#/sichtung/mix/pruefung">Gemischte Prüfung</a>${id === 'mix' ? '<a class="btn" href="#/sichtung">Zur Übersicht</a>' : `<a class="btn" href="#/sichtung/${id}/pruefung">Dieselben zehn prüfen</a>`}`}</div>
        ${exam || !ziel ? '' : '<p class="note">Die gemischte Prüfung zeigt vor allem Patienten, die du noch nicht kennst oder zuletzt falsch hattest.</p>'}${kartenTxt(z.k)}</section>
      ${bloecke(W, true)}<p class="note"><a class="pmore" href="#/lernen/thema/tf10-org">Lernseite: MANV und Einsatzorganisation →</a></p></div>`;
    if (frisch) { frisch = false; if (ET.gameCheck) ET.gameCheck(); }
  });

  Object.assign(ET, { SICHT: D, siOffen, siValidate: validate, siPruefPat: pruefPat, siRun: run, siMerke: merke, siWert: wertung, siBloecke: bloecke, siPrior: priorHTML, siKarten: kartenTxt, SI_TASTEN: TASTEN, siRecTxt: recTxt, siGut: () => D.lagen.filter(l => (S().r[l.id] || {}).ok).length });
})(window.ET);
