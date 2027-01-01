/* EinsatzTrainer – Tab „Einsatz“: alle Medikamente mit Dosisrechner (Alter, Gewicht, Weg, Besonderheiten)
 * Ordner wie im Fälle-Tab (nach Indikation); ein Medikament steht in jedem passenden Ordner, A–Z sortiert.
 * Aufbau je Anwendung: 1. Gabe → Repetition (Dosis, frühester Abstand, Anzahl) → Höchstdosis gesamt → Dosierschema.
 * Keine angezeigte Dosis liegt über der Höchstdosis (Begrenzung in data/dosis.js, doseFor).
 * Außerdem: doseQuiz(d) – Dosis-Fragen für den Lernmodus im Tab Medikamente. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, DRUGS, store, route, pick, gapAdd } = ET;
  const X = window.ET_DOSIS;
  const KEY = 'et-einsatz';
  const S = Object.assign({ age: '', unit: 'j', kg: '', preg: false, hyperkap: false, pick: {}, open: {}, fopen: [] }, store.get(KEY, {}));
  S.fopen = S.fopen || [];
  // Kritik 22, F13: geöffnete Medikamente je Seite ({ '#/einsatz': [Schlüssel] }), nach einer Stunde oder „Neuer Patient“ wieder zu (bis 1.219.0 eine Liste für immer)
  if (Array.isArray(S.open) || !S.open) S.open = {};
  const saveS = () => store.set(KEY, S);
  // Kritik 21, F5: Der eingestellte Patient bleibt, aber nach einer Stunde ohne Änderung fragt die App nach (Entscheidung des Nutzers 30.12.2026).
  // S.at = letzte Änderung an Alter, Gewicht, Risiko oder „Kind“; fehlt es (Stand vor 1.212.0), wird ebenfalls gefragt.
  const STALE = 36e5;
  const openKeys = () => { if (!(Date.now() - (S.openAt || 0) < STALE)) S.open = {}; return S.open[location.hash] || []; };
  const setOpen = (l) => { const h = location.hash; openKeys(); if (l.length) S.open[h] = l; else delete S.open[h];
    const hs = Object.keys(S.open); if (hs.length > 8) delete S.open[hs.find(x => x !== h)]; S.openAt = Date.now(); saveS(); };
  const patSet = () => !!(String(S.age).trim() || String(S.kg).trim() || S.preg || S.hyperkap || Object.keys(S.kid || {}).length);
  const patStale = () => patSet() && !(Date.now() - (S.at || 0) < STALE);
  const touchPat = () => { S.at = Date.now(); saveS(); };
  const newPat = () => { Object.assign(S, { age: '', unit: 'j', kg: '', preg: false, hyperkap: false, kid: {}, at: 0, odd: '' }); saveS(); };
  // Seite nach langer Pause wieder im Vordergrund (Handy in der Tasche): Frage auch ohne Neuladen zeigen
  let patHook = null, oddHook = null;
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-odd]'); if (b && oddHook) oddHook(b.dataset.odd, b); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && patHook) patHook(); });
  const byName = (a, b) => a.name.localeCompare(b.name, 'de');
  const items = DRUGS.slice().sort(byName);
  const drugName = (id) => (DRUGS.find(d => d.id === id) || { name: id }).name;

  // Zwei Ebenen: Bereich (wie im Fälle-Tab) → Indikation = Behandlungspfad der SAA/BPR 2025 (mit Seite) → Medikamente.
  // Jedes Medikament ist im BPR dieser Seite genannt (data/drugs.js, Feld bpr; der Selbsttest prüft das).
  // Einträge 'drug' oder 'drug:anwendung' (Anwendung wird vorausgewählt). Sauerstoff nur, wo der BPR ihm eine eigene Rolle gibt.
  const AREAS = [
    { id: 'rea', name: 'Reanimation', icon: '💓', inds: [
      { t: 'Reanimation Erwachsene – ALS', s: 85, list: ['adre:rea', 'amiodaron:rea', 'lidocain:rea'] },
      { t: 'Reanimation Kinder – PLS', s: 87, list: ['adre:rea', 'amiodaron:rea', 'lidocain:rea', 'sauerstoff'] },
      { t: 'Reanimation Neugeborene – NLS', s: 91, list: ['adre:rea'] }] },
    { id: 'herz', name: 'Herz & Kreislauf', icon: '❤️', inds: [
      { t: 'Akutes Koronarsyndrom (ACS)', s: 116, list: ['ass:iv', 'dimenhydrinat:iv', 'heparin', 'metoprolol', 'midazolam:analgo', 'morphin', 'sauerstoff'] },
      { t: 'Akutes Aortensyndrom', s: 114, list: ['urapidil'] },
      { t: 'Arterieller Verschluss', s: 120, list: ['heparin'] },
      { t: 'Hypertensiver Notfall', s: 131, list: ['urapidil'] },
      { t: 'Instabile Bradykardie', s: 137, list: ['atropin', 'adre:brady'] },
      { t: 'Instabile Tachykardie', s: 139, list: ['sauerstoff'] },
      { t: 'Kardiales Lungenödem', s: 143, list: ['furosemid', 'nitro'] },
      { t: 'Lungenarterienembolie', s: 149, list: ['heparin', 'sauerstoff'] },
      { t: 'Schock', s: 106, list: ['vel'] }] },
    { id: 'atmung', name: 'Atmung', icon: '🌬️', inds: [
      { t: 'A-Problem beim Erwachsenen', s: 113, list: ['adre:neb'] },
      { t: 'Atemnot durch verlegtes Tracheostoma', s: 121, list: ['sauerstoff'] },
      { t: 'Bronchialobstruktion', s: 123, list: ['adre:neb', 'ipra', 'predni:obstr', 'salbu'] },
      { t: 'Dyspnoe', s: 96, list: ['sauerstoff'] }] },
    { id: 'neuro', name: 'Neurologie', icon: '🧠', inds: [
      { t: 'Krampfanfall Erwachsene', s: 145, list: ['midazolam:nasal', 'vel'] },
      { t: 'Schlaganfall', s: 155, list: ['glukose', 'sauerstoff', 'urapidil', 'vel'] }] },
    { id: 'stoff', name: 'Stoffwechsel', icon: '🩸', inds: [
      { t: 'Dehydratation', s: 125, list: ['vel'] },
      { t: 'Hyperglykämie', s: 129, list: ['vel'] },
      { t: 'Hypoglykämie', s: 133, list: ['glucagon', 'glukose'] }] },
    { id: 'infekt', name: 'Infektion & Sepsis', icon: '🦠', inds: [
      { t: 'Sepsis', s: 157, list: ['vel'] }] },
    { id: 'tox', name: 'Toxikologie & Allergie', icon: '☠️', inds: [
      { t: 'Anaphylaxie', s: 118, list: ['adre:im', 'dimetinden', 'predni:anaph', 'salbu', 'vel'] },
      { t: 'Intoxikation', s: 141, list: ['naloxon', 'sauerstoff'] }] },
    { id: 'gyn', name: 'Gynäkologie & Geburtshilfe', icon: '🤰', inds: [
      { t: 'Geburtsbegleitung (ungeplant, außerklinisch)', s: 127, list: ['vel'] }] },
    { id: 'kind', name: 'Pädiatrie', icon: '🧸', inds: [
      { t: 'Krampfanfall Kind', s: 147, list: ['ibuprofen:po', 'midazolam:buccal', 'paracetamol:rektal', 'vel'] },
      { t: 'Obstruktion der oberen Atemwege Säugling / Kleinkind', s: 151, list: ['adre:neb', 'predni:krupp'] }] },
    { id: 'trauma', name: 'Trauma & Schmerz', icon: '🚑', inds: [
      { t: 'Kritische Blutung', s: 98, list: ['txa', 'vel'] },
      { t: 'Polytrauma', s: 153, list: ['vel'] },
      { t: 'Schmerzen', s: 104, list: ['butylscopolamin', 'dimenhydrinat:iv', 'esketamin', 'fentanyl', 'ibuprofen', 'midazolam:analgo', 'morphin', 'nalbuphin', 'paracetamol:iv'] }] },
    { id: 'umwelt', name: 'Thermische & Umweltnotfälle', icon: '🔥', inds: [
      { t: 'Hypothermie', s: 135, list: ['vel'] },
      { t: 'Thermische Verletzung', s: 161, list: ['vel'] }] }
  ].map(a => ({ ...a, inds: a.inds.slice().sort((x, y) => x.t.localeCompare(y.t, 'de')).map(i => ({ ...i,
    entries: i.list.map(x => { const [id, s] = x.split(':'), d = DRUGS.find(dd => dd.id === id); return { d, s: s || null, note: d && ((d.bpr || []).find(b => b.s === i.s) || {}).note }; }).filter(e => e.d).sort((x, y) => byName(x.d, y.d)) })) }));
  // flache Sicht für Sprünge / Tests: jede Indikation als „Ordner“, plus alle Medikamente A–Z
  const FOLDERS = AREAS.flatMap(a => a.inds.map(i => ({ id: 's' + i.s, area: a.id, name: i.t, entries: i.entries })))
    .concat([{ id: 'alle', area: 'alle', name: 'Alle Medikamente (A–Z)', entries: items.map(d => ({ d, s: null })) }]);

  // Eingabe als Zahl: leer → null, keine reine Zahl („-3“, „abc“) → NaN
  const numIn = (v) => { const t = String(v == null ? '' : v).trim(); return !t ? null : /^(\d+([.,]\d*)?|[.,]\d+)$/.test(t) ? parseFloat(t.replace(',', '.')) : NaN; };
  // Patient aus den Eingaben (leeres Gewicht → aus dem Alter geschätzt)
  // Kritik 21, F7: außerhalb von 0–120 Jahren / 0,3–300 kg oder keine Zahl → bad (Meldung am Feld, keine Dosis) statt still weiterzurechnen
  function patient() {
    const aIn = numIn(S.age), kIn = numIn(S.kg), aJ = aIn == null ? null : S.unit === 'm' ? aIn / 12 : aIn, bad = [];
    if (aJ != null && !(aJ >= 0 && aJ <= 120)) bad.push({ k: 'age', t: 'Alter prüfen: eine Zahl von 0 bis 120 Jahren, z. B. 4.' });
    if (kIn != null && !(kIn >= 0.3 && kIn <= 300)) bad.push({ k: 'kg', t: 'Gewicht prüfen: eine Zahl von 0,3 bis 300 kg, z. B. 16.' });
    const age = bad.some(b => b.k === 'age') ? null : aJ, k = kIn == null || bad.some(b => b.k === 'kg') ? NaN : kIn;
    const kg = !isNaN(k) && k > 0 ? k : X.estKg(age == null ? 40 : age);
    // nur Gewicht eingegeben (< 45 kg): Alter daraus schätzen, damit Alters-Stufen der SAA automatisch greifen
    const ageEst = age == null && !isNaN(k) && k > 0 ? X.estAge(k) : null;
    return { age: age != null ? age : ageEst != null ? ageEst : 40, ageKnown: age != null, ageEst: ageEst != null, kg, kgEst: isNaN(k) || k <= 0, preg: !!S.preg, hyperkap: !!S.hyperkap, bad };
  }
  // Patient für ein bestimmtes Medikament: Häkchen „Kind“ (S.kid[id]) überschreibt Erwachsener / Kind.
  // Ohne Altersangabe wird für die Kinderdosis ein Schulkind (8 Jahre) angenommen – Gewicht eintragen!
  const kidOf = (id, p) => S.kid && S.kid[id] != null ? S.kid[id] : ((p.ageKnown || p.ageEst) && p.age < 18);
  // 16 und 17 Jahre: Kind oder Erwachsener? Bei Anwendungen ohne Altersgrenze in der SAA wird nachgefragt
  const greyAge = (p) => p.ageKnown && p.age >= 16 && p.age < 18;
  const mustAsk = (d, sid) => { const s = (X.D[d.id] || []).find(x => x.id === sid); return !!(s && s.kidBox && !(S.kid && S.kid[d.id] != null) && greyAge(patient())); };
  const resultOrAsk = (d, sid) => patient().bad.length ? `<p class="dwarn">Keine Dosis, solange die Angaben zum Patienten nicht stimmen. ${esc(patient().bad.map(b => b.t).join(' '))}</p>` : mustAsk(d, sid) ? `<p class="dwarn">Bitte zuerst oben wählen: Kinder- oder Erwachsenendosis.</p>` : resultHTML(d, sid, patientFor(d.id));
  function patientFor(id) {
    const p = patient(), k = S.kid && S.kid[id];
    if (k == null) return p;
    if (k) { const q = { ...p, kid: true }; if (!p.ageKnown && !p.ageEst) { q.age = 8; if (p.kgEst) q.kg = X.estKg(8); } return q; }
    return { ...p, kid: false, age: Math.max(p.age, 18) };
  }
  // Alter und eingetragenes Gewicht passen nicht zusammen (Kind: < 60 % oder > 160 % des Schätzgewichts, Erwachsener: < 40 kg) → Leiste ocker (Impeccable Kritik 7)
  // Kritik 22, F10: dieselbe Warnung steht auch direkt an der Dosis; „Angaben stimmen“ gilt für genau dieses Alter und Gewicht (S.odd)
  const oddKey = () => [S.age, S.unit, S.kg].join('|');
  const patOdd = (p) => !!p.bad.length || S.odd !== oddKey() && patSelten(p);
  const patSelten = (p) => p.ageKnown && !p.kgEst && (p.age < 18 ? (p.kg < 0.6 * X.estKg(p.age) || p.kg > 1.6 * X.estKg(p.age)) : p.kg < 40);
  const patTxt = (p) => `${p.ageKnown ? X.ageTxt(p.age) : p.ageEst ? `ca. ${X.ageTxt(p.age < 1 ? p.age : Math.floor(p.age))} (aus dem Gewicht geschätzt)` : 'Erwachsener (Alter nicht angegeben)'} · ${X.n(p.kg)}\u00a0kg${p.kgEst ? ' (geschätzt)' : ''}${p.preg ? ' · schwanger' : ''}${p.hyperkap ? ' · Hyperkapnierisiko' : ''}${patOdd(p) ? ' – Alter und Gewicht prüfen' : ''}`;

  const patLine = (p) => p.bad.length ? 'Keine Dosis: ' + p.bad.map(b => b.k === 'age' ? 'Alter' : 'Gewicht').join(' und ') + ' prüfen' : 'Berechnet für: ' + patTxt(p);
  // „Noch derselbe Patient?“ (F5) – auf der Medikamentenseite an Stelle der Patientenzeile, auf der Startseite des Tabs auch vor Ablauf der Stunde als kurze Zeile
  const kidTxt = () => { const l = Object.keys(S.kid || {}).filter(id => DRUGS.some(d => d.id === id)); return l.length ? ` · Kinder- oder Erwachsenendosis gewählt bei ${l.map(drugName).join(', ')}` : ''; };
  const patNow = (p) => p.bad.length ? p.bad.map(b => b.t).join(' ') : patTxt(p) + kidTxt();
  const patAskHTML = () => `<p id="patqt"><b>Noch derselbe Patient?</b> <span>${esc(patNow(patient()))}</span></p><div class="row"><button type="button" class="btn sm" data-pat="neu">Neuer Patient</button><button type="button" class="btn sm" data-pat="ja">Ja, derselbe</button></div>`;
  // Patientenfelder – oben und in jedem geöffneten Medikament, alle synchron (data-k)
  const patFields = (compact) => {
    const p = patient();
    return `<div class="patf ${compact ? 'compact' : ''}">
      <label><span>Alter</span><span class="pin"><input data-k="age" inputmode="decimal" placeholder="z. B. 4" value="${esc(S.age)}" aria-label="Alter" aria-describedby="patErr" aria-invalid="${p.bad.some(b => b.k === 'age')}"><select data-k="unit" aria-label="Einheit"><option value="j" ${S.unit === 'j' ? 'selected' : ''}>Jahre</option><option value="m" ${S.unit === 'm' ? 'selected' : ''}>Monate</option></select></span></label>
      <label><span>Gewicht</span><span class="pin"><input data-k="kg" inputmode="decimal" placeholder="≈ ${X.n(p.kg)}" value="${esc(S.kg)}" aria-label="Gewicht in kg" aria-describedby="patErr" aria-invalid="${p.bad.some(b => b.k === 'kg')}"><b>kg</b></span></label>
      <p class="dwarn paterr" id="patErr" role="alert"${p.bad.length ? '' : ' hidden'}>${esc(p.bad.map(b => b.t).join(' '))}</p>
      <label class="pchk"><input type="checkbox" data-k="preg" ${S.preg ? 'checked' : ''}> Schwangerschaft</label>
      ${compact ? '' : `<label class="pchk"><input type="checkbox" data-k="hyperkap" ${S.hyperkap ? 'checked' : ''}> Hyperkapnierisiko (COPD …)</label>`}
    </div>`;
  };

  // Zwischenüberschrift der SAA-Listen („## bei Analgosedierung:“) → Thema und ob es zur gewählten Anwendung gehört
  const secName = (t) => t.replace(/^## /, '').replace(/:$/, '').replace(/^bei /, '');
  const secFor = (d, sid, t) => { const s = (X.D[d.id] || []).find(x => x.id === sid); return !s || s.l.toLowerCase().includes(secName(t).toLowerCase()); };
  // Schwangerschafts-Hinweise aus den SAA-Listen (mit Zwischenüberschrift, z.B. „bei Analgosedierung“)
  function pregNotes(d, sid) {
    const out = [];
    [['ki', 'Keine Anwendung'], ['vorsicht', 'Nutzen-/Risiko-Abwägung']].forEach(([k, l]) => {
      let ctx = '';
      (d[k] || []).forEach(line => {
        if (line.startsWith('## ')) { ctx = line.slice(3).replace(/:$/, ''); return; }
        if (/schwanger|trimenon|wehen/i.test(line)) out.push(!ctx || secFor(d, sid, ctx) ? { ki: k === 'ki', t: `${l}${ctx ? ' (' + ctx + ')' : ''}: ${line}` } : { andere: true, t: `${line}: ${k === 'ki' ? 'Kontraindikation' : 'Nutzen-/Risiko-Abwägung'} nur ${ctx} (SAA)` });
      });
    });
    return out;
  }

  // Repetition: Dosis (schon auf den Rest bis zur Höchstdosis begrenzt), Zeitpunkt, Anzahl
  const drawn = (d, res, x) => X.drawAmount(d.id, res, x);
  function repHTML(d, res) {
    if (!res.rep) return '<b>keine Repetition</b> laut SAA';
    const e = X.expectedDose(res, 1, res.hi);
    if (e.none) return `<b>keine weitere Gabe</b> – ${esc(e.none)} (schon mit der 1. Gabe)`;
    const r = res.rep, u = res.unit;
    const dose = r.seq ? res.plan.filter(s => s.k > 0).map(s => `${X.n(s.d)} ${u}`).join(', dann ') : ((q) => q.t + (q.genau ? ` (genau ${q.genau})` : ''))(X.drawDose(d.id, res, e.lo, e.hi, res.maxTot != null ? res.maxTot - drawn(d, res, res.hi) : null));
    const nTxt = res.repMaxN != null ? `höchstens ${res.repMaxN}×` : res.maxTot != null ? 'bis zur Höchstdosis' : 'nach Wirkung';
    const raw = !r.seq && res.repRaw(1), cut = raw && raw[1] > e.hi + 1e-9;
    return `<b>${esc(dose)}</b>${r.every ? ` · ${esc(r.every)}` : ''} · ${nTxt}${r.txt && !r.seq ? `<span class="dcalc">${esc(r.txt)}${cut ? ` → begrenzt auf den Rest bis zur Höchstdosis: ${X.n(e.hi)} ${u}` : ''}</span>` : ''}`;
  }

  // Kritik 21, F1/F3: nennt die SAA mehrere Konzentrationen, steht das Volumen für die Ampulle auf dem RTW zuerst, die anderen sind als „nicht an Bord“ markiert
  function volHTML(d, res) {
    const { on, mark, vs } = X.rtwVols(d.id, res.vols);
    return vs.map(v => { const x = X.drawTxt(v, res.per, res.maxTot), g = x.genau ? `(genau ${esc(x.genau)}) ` : '';   // F27: aufziehbarer Wert zuerst
      return mark && v.c !== on ? `<span class="muted voff">${esc(x.t)} ${g}bei ${esc(v.l)} – nicht an Bord</span>` : `<b>${esc(x.t)}</b> <span class="muted">${g}bei ${esc(v.l)}${mark ? ' (RTW)' : ''}</span>`; }).join('<br>');
  }
  function resultHTML(d, sid, p) {
    const res = X.doseFor(d.id, sid, p); if (!res) return '';
    const head = `<p class="dhead"><b>${esc(d.name)}</b> · ${esc(res.scheme.l)}</p>`;   // Kritik 22, F4: Medikament und Weg stehen direkt an der Dosis
    if (res.info) return `<div class="dres">${head}<ul class="dlist">${res.info.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
    const preg = p.preg && !res.stop ? pregNotes(d, sid) : [];
    const row = (k, v, raw) => v ? `<div class="drow"><span>${k}</span><span>${raw ? v : esc(v)}</span></div>` : '';
    const u = res.unit;
    // Schema mit denselben gerundeten Mengen; jede Gabe höchstens der Rest bis zur Höchstdosis
    let sum = 0; const gaben = res.plan.map(s => { const m = X.drawAmount(d.id, res, s.d, res.maxTot != null ? res.maxTot - sum : null); sum = Math.round((sum + m) * 1e6) / 1e6; return { ...s, d: m, sum }; }).filter(s => s.d > 0);
    const plan = gaben.length > 1 ? `<div class="tblwrap"><table class="stbl dplan"><caption>Dosierschema bis zur Höchstdosis</caption><thead><tr><th>Gabe</th><th>Dosis</th><th>Summe</th></tr></thead><tbody>${gaben.map(s => `<tr><td>${s.k === 0 ? '1. Gabe' : s.k + '. Repetition'}</td><td>${X.n(s.d)} ${u}${s.capped ? ' <small>(Rest bis Höchstdosis)</small>' : ''}</td><td>${X.n(s.sum)} ${u}</td></tr>`).join('')}</tbody></table></div>` : '';
    // Gewicht nur geschätzt und Dosis hängt vom Gewicht ab: neutral statt grün + Hinweis (Impeccable F5); Kinder haben eigenen Hinweis
    const dq = X.drawDose(d.id, res), P0 = patient(), selten = patSelten(P0), offen = selten && patOdd(P0);
    const est = !res.stop && p.kgEst && p.age >= 18 && /\/kg ×/.test(res.firstTxt || '');
    const zahl = `<div class="dbig"><span class="dlab">${res.stop ? '1. Gabe laut Schema (hier nicht anwendbar)' : '1. Gabe (Initialdosis)'}</span><b>${esc(dq.t)}</b>${dq.genau ? `<span class="muted">genau ${esc(dq.genau)}</span>` : ''}</div>
      ${res.firstTxt ? `<p class="dcalc">${esc(res.firstTxt)}${res.capped ? ` → begrenzt auf die Höchstdosis ${X.n(res.maxTot)} ${u}` : ''}</p>` : ''}
      ${res.vols.length ? row('Volumen', volHTML(d, res), true) : ''}
      ${row('Repetition', repHTML(d, res), true)}
      ${row('Höchstdosis gesamt', res.maxTot != null ? `<b>${X.n(res.maxTot)} ${esc(u)}</b>${res.maxTxt ? ` <span class="muted">(${esc(res.maxTxt)})</span>` : ''}` : esc(res.maxTxt || 'SAA nennt keine Höchstdosis'), true)}
      ${plan}
      ${row('Applikation', res.how)}`;
    return `<div class="dres ${res.stop ? 'stop' : ''}${est || offen ? ' est' : ''}">
      ${head}
      ${selten && !res.stop ? offen ? `<div class="dodd"><p class="dwarn">⚠️ ${esc(X.ageTxt(P0.age))} und ${X.n(P0.kg)} kg passen kaum zusammen${P0.age < 18 ? ` (üblich sind etwa ${X.n(X.estKg(P0.age))} kg)` : ''}. Bitte prüfen.</p><div class="row"><button type="button" class="btn sm" data-odd="ok">Angaben stimmen</button><button type="button" class="btn sm" data-odd="edit">Ändern</button></div></div>` : `<p class="note">Ungewöhnliches Gewicht für das Alter, von dir bestätigt.</p>` : ''}
      ${est ? `<p class="dwarn">⚠️ Gewicht geschätzt (${X.n(p.kg)} kg) – für die genaue Dosis oben Gewicht eintragen.</p>` : ''}
      ${res.stop ? `<p class="dstop">⛔ ${/keine( \S+)? Anwendung/.test(res.stop) ? 'Laut SAA:' : 'Laut SAA keine Anwendung:'} ${esc(res.stop)}</p>` : ''}
      ${preg.map(x => x.andere ? `<p class="note">${esc(x.t)}</p>` : `<p class="${x.ki ? 'dstop' : 'dwarn'}">${x.ki ? '⛔' : '⚠️'} ${esc(x.t)}</p>`).join('')}
      ${res.stop ? `<details class="dschema"><summary>Schema trotzdem ansehen</summary><div class="dschb">${zahl}</div></details>` : zahl}
      ${d.alter && !/^(keine|entfällt)$/i.test(d.alter) ? row('Altersgrenze', d.alter) : ''}
    </div>`;
  }

  // Kombinationen / Alternativen mit Sprung zum anderen Medikament (href oder data-Attribute je nach Ort)
  function comboHTML(id, link) {
    const list = X.combosFor(id); if (!list.length) return '';
    return `<section class="df df-combo"><h3>Kombinationen & Alternativen</h3><ul class="combos">${list.map(c => `<li><span class="ck ck-${c.kind}">${esc(X.COMBO_KIND[c.kind])}</span><span>${esc(c.t)}<span class="cgo">${c.others.map(o => link(o)).join('')}</span></span></li>`).join('')}</ul></section>`;
  }
  const einsatzLink = (o) => `<a class="chip cchip" href="#/einsatz/${o.id}${o.s ? '/' + o.s : ''}">→ ${esc(drugName(o.id))}</a>`;

  // gewählte Anwendung: im Ordner gewählt > vom Ordner vorgegeben > zuletzt gewählt > erste
  // Suche mit vorgegebener Anwendung („Asthma“ → Prednisolon bei Bronchialobstruktion): eigener Merker, sonst gälte die Wahl aus einer anderen Suche
  const pickKey = (fid, id, fs) => fid + ':' + id + (fid === 'suche' && fs ? ':' + fs : '');
  const schemeOf = (d, fid, fs) => {
    const sch = X.D[d.id] || [], ok = (s) => s && sch.some(x => x.id === s);
    const k = pickKey(fid, d.id, fs);
    return ok(S.pick[k]) ? S.pick[k] : ok(fs) ? fs : ok(S.pick[d.id]) ? S.pick[d.id] : (sch[0] || {}).id;
  };
  // Häkchen „Kind“ nur bei Anwendungen, deren Kinderdosis in der SAA keine Altersgrenze hat
  const kidBoxHTML = (d, sid) => {
    const s = (X.D[d.id] || []).find(x => x.id === sid); if (!s || !s.kidBox || patient().bad.length) return '';
    if (mustAsk(d, sid)) return `<div class="kidrow kidask"><p><b>Patient ${X.ageTxt(patient().age)}:</b> Für ${esc(d.name)} (${esc(s.l)}) nennt die SAA keine Altersgrenze zwischen Kinder- und Erwachsenendosis. Welche Dosis soll gelten?</p>
      <div class="row"><button type="button" class="btn sm" data-kidset="1" data-d="${d.id}">Kinderdosis</button><button type="button" class="btn sm" data-kidset="0" data-d="${d.id}">Erwachsenendosis</button></div></div>`;
    const p = patient(), on = kidOf(d.id, p), q = patientFor(d.id);
    const warn = on && p.kgEst ? ` <span class="dwarn kidw">Gewicht ${p.ageKnown ? 'aus dem Alter ' : ''}geschätzt (${X.n(q.kg)} kg) – für die Kinderdosis Gewicht eintragen</span>` : '';
    // Kritik 13, F17: „ohne Altersgrenze“ meinte den Wechsel Kinder-/Erwachsenendosis – die Mindestgrenze (d.alter) steht jetzt daneben
    const at = (d.alter || '').trim(), lim = !at || /^(keine\.?|entfällt|siehe\b.*)$/i.test(at) ? '' : /^keine\b/i.test(at) ? at.replace(/^./, (x) => x.toUpperCase()) : 'Altersgrenze laut SAA: ' + at;
    return `<div class="kidrow"><label class="pchk kidbox"><input type="checkbox" data-kid="${d.id}" ${on ? 'checked' : ''}> Kind</label><span class="note">Kinderdosis laut SAA – ein Alter für den Wechsel zur Erwachsenendosis nennt die SAA nicht.</span>${lim ? `<span class="dwarn kidlim">${esc(lim)}</span>` : ''}${warn}</div>`;
  };
  // „Meine Notiz“ je Medikament (Fahrplan Schritt 33, ENTSCHIEDEN 09.12.2026): eine Freitext-Notiz je Medikament in P.drugNotes
  // = { <id>: { n, at } } (et-progress → Sicherung). Direkt unter der Dosis, zugeklappt mit erster Zeile; nur im Einsatz-Tab, nie in Fällen / Prüfung.
  const dnote = (id) => ((ET.P.drugNotes || {})[id] || {}).n || '';
  const firstLine = (s) => { const l = String(s).trim().split(/\n/)[0]; return l.length > 70 ? l.slice(0, 68) + ' …' : l; };
  const dnMark = (id) => dnote(id) ? '<span class="dnmark" role="img" aria-label="mit eigener Notiz" title="Meine Notiz">📝</span>' : '';
  const noteHTML = (d) => { const n = dnote(d.id);
    return `<details class="dnote" data-dn="${d.id}"><summary><span class="dnic" aria-hidden="true">${ET.ico('📝')}</span><b>Meine Notiz</b><span class="dnprev">${n ? esc(firstLine(n)) : 'hinzufügen'}</span></summary>
      <textarea class="dntext" rows="4" aria-label="Meine Notiz zu ${esc(d.name)}" placeholder="z. B. auf unserer Wache als Fertigspritze, Fach 3">${esc(n)}</textarea>
      <p class="note dnst">Wird automatisch gespeichert – nur auf diesem Gerät (und in der Sicherung).</p></details>`; };
  let dnTimer = null;
  function setNote(id, val) {
    const P = ET.P; P.drugNotes = P.drugNotes || {};
    const v = String(val).replace(/\s+$/, ''), has = !!v.trim();
    if (has) P.drugNotes[id] = { n: v, at: Date.now() }; else delete P.drugNotes[id];
    clearTimeout(dnTimer); dnTimer = setTimeout(() => ET.save(), 400);
    $$(`.dnote[data-dn="${id}"] .dnprev`).forEach(e => { e.textContent = has ? firstLine(v) : 'hinzufügen'; });
    $$(`details.drug[data-id="${id}"] > summary`).forEach(s => {
      const m = s.querySelector('.dnmark');
      if (has && !m) s.querySelector('.hb, b').insertAdjacentHTML('afterend', dnMark(id));
      if (!has && m) m.parentNode.removeChild(m);
    });
  }
  // Erst die Kontraindikationen (Impeccable Kritik 2, F2): rote Zeile über der Dosis, springt zu „Keine Anwendung, wenn …“ im selben Medikament
  // Kritik 4, F11: die Liste selbst steht offen über der Dosis (zuklappbar), unten im Medikament nicht noch einmal
  // Kritik 20, F3: „entfällt …“ heißt: keine Kontraindikation. „entfällt bei vitaler Gefährdung“ (Epinephrin) als ruhige Zeile, nicht als rote Kontraindikation
  const kiEcht = (d) => (d.ki || []).filter(x => !/^entfällt/i.test(x)), kiKeine = (d) => (d.ki || []).map(x => (x.match(/^entfällt\s+(.+)/i) || [])[1]).find(Boolean);
  // Kritik 22, F5: zuerst, was für die gewählte Anwendung gilt; Punkte nur für eine andere stehen zugeklappt darunter – keiner fällt weg
  const kiTeile = (d, sid) => { const hier = [], extra = []; let ziel = hier; kiEcht(d).forEach(x => { if (x.startsWith('## ')) { ziel = secFor(d, sid, x) ? hier : null; if (!ziel) extra.push({ t: secName(x), l: ziel = [] }); else hier.push(x); } else ziel.push(x); });
    return { hier, extra: extra.map(e => ({ t: e.t, l: e.l })) }; };
  const kiTop = (d, sid) => { const { hier: l, extra } = kiTeile(d, sid), n = l.filter(x => !x.startsWith('## ')).length;
    return n ? `<details class="df df-ki kitop" open><summary><h3><span class="ii">${ET.ico('⚠')}</span> Erst prüfen: keine Anwendung, wenn … <small>${n} ${n === 1 ? 'Kontraindikation' : 'Kontraindikationen'}</small></h3></summary>${ET.listHTML(l)}${extra.map(e => `<details class="kisub"><summary>Nur bei ${esc(e.t)} (${e.l.length})</summary>${ET.listHTML(e.l)}</details>`).join('')}</details>` : kiKeine(d) ? `<p class="note kikeine">Keine Kontraindikation ${esc(kiKeine(d))} (SAA).</p>` : ''; };
  // Kritik 7, F7: Dosis der 1. Gabe schon im Anwendungs-Chip (die Kontraindikationen bleiben darunter offen und vor der Dosisbox)
  const chipDose = (d, sid) => { if (!sid || patient().bad.length || mustAsk(d, sid)) return ''; const res = X.doseFor(d.id, sid, patientFor(d.id));
    return res && !res.stop && !res.info && res.lo != null ? `<span class="cdose"> · ${esc(X.drawDose(d.id, res).t)}</span>` : ''; };
  // Kritik 21, F29: das Volumen in der gewählten Anwendung – nie ohne die Konzentration und nur, wenn die Ampulle eindeutig ist
  // (nicht: Medikament fehlt auf dem RTW oder mehrere Konzentrationen / Verdünnungen möglich; dann nur unten in der Dosisbox)
  const chipVol = (d, sid) => { if (!chipDose(d, sid) || ((window.ET_RTW || {}).alt || {})[d.id]) return ''; const res = X.doseFor(d.id, sid, patientFor(d.id)), { vs, mark } = X.rtwVols(d.id, res.vols);
    return vs.length === 1 || mark ? `<span class="cvol">${esc(X.drawTxt(vs[0], res.per, res.maxTot).t)} bei ${esc(vs[0].l)}${mark ? ' (RTW)' : ''}</span>` : ''; };
  // Kritik 14, F3: RTW-Köln-Bestückung direkt unter der Dosis statt ~3.000 px tiefer – fehlt das Medikament an Bord,
  // warm getönt mit Chips zu den Alternativen auf dem RTW (Bestückungsliste, keine SAA-Regel)
  // fehlt es an Bord: vor Kontraindikationen und Dosis (die Dosisbox ist bis ~700 px hoch); sonst (nur andere Konzentration/Form) direkt nach der Dosis
  const rtwTop = (d, first) => { const R = window.ET_RTW, t = R && R.drugs[d.id]; if (!t) return '';
    const alt = (R.alt || {})[d.id]; if ((!!alt || (R.oben || []).includes(d.id)) !== first) return '';
    return `<div class="rtwtop${alt ? ' miss' : ''}"><span class="ii">${ET.ico('🚑')}</span><div><p><b>${esc(R.name)}:</b> ${esc(t)}</p>${alt ? `<div class="chips llinks rtwalt" role="group" aria-label="${esc(alt.l)}"><span>${esc(alt.l)}:</span>${alt.ids.map(i => einsatzLink({ id: i })).join('')}</div>` : ''}<p class="rtwsrc">Bestückungsliste, keine SAA-Regel</p></div></div>`; };
  function drugBody(d, p, fid, fs) {
    const sch = X.D[d.id] || [], sid = schemeOf(d, fid, fs);
    return `${sch.length > 1 ? `<div class="chips llinks dsch" role="group" aria-label="Anwendung">${sch.map(s => `<button type="button" class="chip ${s.id === sid ? 'on' : ''}" data-s="${s.id}" aria-pressed="${s.id === sid}">${esc(s.l)}${chipDose(d, s.id)}${s.id === sid ? chipVol(d, s.id) : ''}</button>`).join('')}</div>` : sch.length ? `<p class="dsch1" data-s="${sch[0].id}">${esc(sch[0].l)}${chipDose(d, sch[0].id)}${chipVol(d, sch[0].id)}</p>` : ''}
      ${rtwTop(d, true)}
      ${kiTop(d, sid)}
      ${kidBoxHTML(d, sid)}
      <div class="dresw" data-s="${sid || ''}">${sid ? resultOrAsk(d, sid) : ''}</div>
      ${rtwTop(d, false)}
      ${noteHTML(d)}
      ${comboHTML(d.id, einsatzLink)}
      ${ET.drugFacts(d, true, ['rtw'].concat(kiEcht(d).some(x => !x.startsWith('## ')) ? ['ki'] : []))}
      ${uebenHTML(d)}`;
  }
  // „Üben“ ganz unten im Medikament (Schritt 29: Nachschlagen zuerst, Üben als zweite Tür): freies Üben aller Karten inkl. Dosis-Fragen
  function uebenHTML(d) {
    const D = ET.DRUG_DECK, it = D && D.learnable.find(x => x.id === d.id); if (!it) return '';
    const [k, n] = D.learnedOf(it);
    return `<section class="df ueben"><h3>Üben</h3><div class="row"><a class="btn primary sm" href="#/medikamente/karten/${d.id}">${esc(d.name)} üben</a><span class="note">${n} Karten inkl. Dosis-Fragen · ${k}/${n} gelernt · freies Üben, ändert keine Termine</span></div></section>`;
  }
  let OFFEN = [];   // offene Medikamente dieser Seite, beim Zeichnen gesetzt (F13)
  const HITOPEN = new Set();   // Schritt 36.1: in der Suche geöffnete Medikamente (nur diese Sitzung) – zurück aus einem Link → wieder offen
  // Kritik 20, F6: alle Indikationen statt der ersten zwei; nur Beispiele und Nebenangaben in Klammern fallen weg (Einschränkungen wie „keine routinemäßige Gabe“ bleiben)
  const indKurz = (d) => (d.ind || []).filter(x => !x.startsWith('## ')).map(x => x.replace(/\s*\((?:z\.\s?B\.|möglichst|Erwachsene)[^)]*\)/g, '')).join('\u00a0· ');
  const drugDetails = (d, fid, fs, note, tn) => {   // tn: Handelsname, über den die Suche es gefunden hat
    const key = fid + ':' + d.id, sch = fs && (X.D[d.id] || []).find(s => s.id === fs);
    const sub = [sch ? sch.l : '', note ? 'BPR: ' + note : ''].filter(Boolean).join(' · ') || indKurz(d);
    return `<details class="panel drug" data-id="${d.id}" data-f="${fid}" data-fs="${fs || ''}" id="d-${fid}-${d.id}" ${OFFEN.includes(key) || (fid === 'suche' && HITOPEN.has(d.id)) ? 'open' : ''}><summary><h${fid === 'alle' ? 3 : 4} class="hb">${esc(d.name)}${tn ? ` (${esc(tn)})` : ''}</h${fid === 'alle' ? 3 : 4}>${dnMark(d.id)}<span>${esc(sub)}</span></summary><div class="dbody"></div></details>`;
  };
  // Bereich → Indikationen (BPR mit Seite) → Medikamente; zusätzlich „Alle Medikamente (A–Z)“
  // Reihenfolge: „Alle Medikamente (A–Z)“ zuerst, dann Reanimation und die übrigen Bereiche
  const areaHTML = () => `<details class="panel folder" data-f="alle" ${S.fopen.includes('alle') ? 'open' : ''}><summary><span class="fic" aria-hidden="true">${ET.ico('💊')}</span><h2 class="hb">Alle Medikamente <span class="nw">(A–Z)</span></h2><span class="note">${items.length} Medikamente</span></summary>
      <div class="drugs fdrugs">${items.map(d => drugDetails(d, 'alle', null)).join('')}</div></details>` + AREAS.map(a => `<details class="panel folder" data-f="${a.id}" ${S.fopen.includes(a.id) ? 'open' : ''}><summary><span class="fic" aria-hidden="true">${ET.ico(a.icon)}</span><h2 class="hb">${esc(a.name)}</h2><span class="note">${a.inds.length} ${a.inds.length === 1 ? 'Indikation' : 'Indikationen'}</span></summary>
      <div class="inds">${a.inds.map(i => { const fid = 's' + i.s; return `<details class="ind" data-f="${fid}" ${S.fopen.includes(fid) ? 'open' : ''}><summary><h3 class="hb">${esc(i.t)}</h3><span class="note">BPR S. ${i.s} · ${i.entries.length} ${i.entries.length === 1 ? 'Medikament' : 'Medikamente'}</span></summary>
        <div class="drugs fdrugs">${i.entries.map(e => drugDetails(e.d, fid, e.s, e.note)).join('')}</div></details>`; }).join('')}</div></details>`).join('');

  route(/^\/einsatz(?:\/([\w-]+)(?:\/([\w-]+))?)?$/, (focus, fsch) => {
    let focusKey = null;
    if (focus && DRUGS.some(d => d.id === focus)) {
      // Sprung (Kombination, Link): Ordner mit passender Anwendung öffnen, sonst „Alle Medikamente“
      const okS = fsch && (X.D[focus] || []).some(s => s.id === fsch);
      // zuerst Indikation mit genau dieser Anwendung, dann eine Indikation ohne festgelegte Anwendung, sonst „Alle“
      // Kritik 11, F2: unter mehreren Indikationen die, die in der SAA-Indikation des Medikaments steht (Glucose → Hypoglykämie, nicht Schlaganfall)
      const indTxt = fold(flat(DRUGS.find(d => d.id === focus).ind)), prim = (f) => indTxt.includes(fold(f.name).split(/[\s(/–-]+/)[0]) ? 0 : 1;
      const best = (l) => l.slice().sort((x, y) => prim(x) - prim(y))[0];
      const f = best(FOLDERS.filter(f => f.id !== 'alle' && f.entries.some(e => e.d.id === focus && okS && e.s === fsch)))
        || best(FOLDERS.filter(f => f.id !== 'alle' && f.entries.some(e => e.d.id === focus && !e.s)))
        || FOLDERS.find(f => f.id === 'alle');
      if (okS) S.pick[f.id + ':' + focus] = fsch;
      focusKey = f.id + ':' + focus;
      [f.area, f.id].forEach(x => { if (!S.fopen.includes(x)) S.fopen.push(x); });
    }
    OFFEN = openKeys().slice(); if (focusKey && !OFFEN.includes(focusKey)) OFFEN.push(focusKey);
    setOpen(OFFEN);
    const p = patient();
    // Nachschlagen im Dienst (Impeccable F4, F6): Suche zuerst, Patient als eine Zeile (antippen zum Ändern), Erklärung unten
    app().innerHTML = `<div class="pagehead"><h1>Medikamente & Dosisrechner</h1><p>${DRUGS.length} Medikamente (SAA/BPR 2025) · nie über der Höchstdosis</p></div>
    <div class="row msearch"><input class="search" id="dq" type="search" placeholder="Medikament oder Indikation" aria-label="Medikamente oder Indikation suchen, z. B. Krampf, Schmerz, Kind"></div>
    <div class="panel patq" id="patq" role="group" aria-labelledby="patqt" hidden></div>
    <details class="panel pat patbar ${patOdd(p) ? 'patodd' : patSet() ? 'patset' : ''}"><summary class="patsum"><span class="note" id="pTxt">${esc(patLine(p))}</span><span class="psedit"></span></summary>${patFields(true)}
      <p class="patdose" id="patDose" aria-live="polite" hidden></p>
      <div class="patfoot"><label class="pchk sm"><input type="checkbox" data-k="hyperkap" ${S.hyperkap ? 'checked' : ''}> Hyperkapnierisiko</label><button type="button" class="btn ghost sm" id="pReset">Neuer Patient</button></div>
    </details>
    <div class="row frow"><button type="button" class="btn sm" id="fAll">Alle Ordner öffnen</button></div>
    <div id="dsearch" class="drugs"></div>
    <div class="folders" id="dfold">${areaHTML()}</div>
    ${(() => { const n = ET.SRS ? ET.SRS.queue((x) => ET.SRS.inDeck(x, 'med')).all.length : 0; return `<section class="panel ueben"><h2>Üben</h2><div class="row"><a class="btn sm" href="#/medikamente/karten" id="medDeck">Karteikarten Medikamente${n ? ` (${n})` : ''}</a><span class="note">Fällige und neue Karten aller Medikamente inkl. Dosis-Fragen. Ein einzelnes Medikament: im Medikament ganz unten „üben“.</span></div></section>`; })()}
    <p class="note mfoot">Für jede Anwendung: 1. Gabe, Repetition, Höchstdosis und Dosierschema – nie über der Höchstdosis. Alter und Gewicht kannst du oben („Berechnet für …“ antippen) oder direkt im geöffneten Medikament eingeben. Nur zu Ausbildungszwecken. Maßgeblich sind die SAA/BPR 2025 und die Freigaben deines ÄLRD. Ohne Gewicht wird es aus dem Alter geschätzt, ohne Alter gilt ein Erwachsener. Volumenangaben „Beispiel“ sind übliche Verdünnungen, keine SAA-Vorgabe.</p>`;

    const bindPat = (root) => $$('[data-k]', root).forEach(el => {
      el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {
        S[el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value;
        // neues Alter / Gewicht: Häkchen „Kind“ wieder automatisch aus Alter / Gewicht ableiten
        if (['age', 'kg', 'unit'].includes(el.dataset.k)) S.kid = {};
        touchPat(); refresh(el);
      });
    });
    // Antwort auf die Rückfrage (16–17 Jahre): gilt für dieses Medikament, alle offenen Stellen neu
    const bindKidSet = (root) => $$('[data-kidset]', root).forEach(b => b.onclick = () => {
      S.kid = S.kid || {}; S.kid[b.dataset.d] = b.dataset.kidset === '1'; touchPat();
      $$(`details.drug[open][data-id="${b.dataset.d}"]`).forEach(fillBody);
    });
    const fillBody = (el) => {
      const d = DRUGS.find(x => x.id === el.dataset.id), body = el.querySelector('.dbody'), fid = el.dataset.f;
      body.innerHTML = el.open ? drugBody(d, patient(), fid, el.dataset.fs || null) : '';
      $$('.dsch .chip', body).forEach(b => b.onclick = () => { S.pick[pickKey(fid, d.id, el.dataset.fs)] = b.dataset.s; S.pick[d.id] = b.dataset.s; saveS(); fillBody(el); const an = el.querySelector('.dsch .chip.on'); if (an) an.focus({ preventScroll: true }); zeigDose(); });
      bindPat(body);
      // „Kind“ gilt für dieses Medikament überall (alle offenen Stellen neu berechnen)
      $$('[data-kid]', body).forEach(cb => cb.onchange = () => {
        S.kid = S.kid || {}; S.kid[d.id] = cb.checked; touchPat();
        $$(`details.drug[open][data-id="${d.id}"]`).forEach(fillBody);
      });
      bindKidSet(body);
      // Überschriften im Medikament eine Ebene unter dem Medikamentnamen (Impeccable F26)
      $$('.df h4', body).forEach(h => h.setAttribute('aria-level', fid === 'alle' ? 4 : 5));
      $$('.dntext', body).forEach(ta => ta.addEventListener('input', () => {
        setNote(d.id, ta.value);
        $$(`.dnote[data-dn="${d.id}"] .dntext`).forEach(o => { if (o !== ta) o.value = ta.value; });   // dasselbe Medikament in einem anderen Ordner
      }));
    };
    // Kritik 22, F6: das offene Patientenfeld verdeckt Medikament und Dosis → beides steht im Feld selbst.
    // aktives Medikament = das, in dem die Seite gerade steht (sonst das nächste sichtbare darunter)
    const aktiv = () => { const bar = $('details.patbar'), y = bar ? bar.querySelector('summary').getBoundingClientRect().bottom : 60, l = $$('details.drug[open]').filter(e => e.offsetHeight);
      return l.find(e => { const r = e.getBoundingClientRect(); return r.top <= y + 1 && r.bottom > y; }) || l.find(e => { const r = e.getBoundingClientRect(); return r.top > y && r.top < window.innerHeight; }) || null; };
    let aktEl = null;
    const zeigDose = () => { const o = $('#patDose'), bar = $('details.patbar'); if (!o || !bar) return; const w = aktEl && aktEl.isConnected && aktEl.open ? aktEl.querySelector('.dresw') : null, d = w && DRUGS.find(x => x.id === aktEl.dataset.id), s = d && w.dataset.s && X.D[d.id].find(x => x.id === w.dataset.s);
      let t = ''; if (bar.open && s && !patient().bad.length) { const r = X.doseFor(d.id, s.id, patientFor(d.id)), k = `${d.name} · ${s.l}: `; t = mustAsk(d, s.id) ? k + 'Kinder- oder Erwachsenendosis wählen' : !r || r.info || r.lo == null ? '' : r.stop ? k + 'laut SAA keine Anwendung' : k + X.drawDose(d.id, r).t; }
      o.hidden = !t; if (o.textContent !== t) o.textContent = t; };
    // „Neuer Patient“: nur das Medikament, das gerade angesehen wird, bleibt offen
    const nurAktiv = () => { const a = aktiv(); S.open = {}; setOpen(a && a.dataset.f !== 'suche' ? [a.dataset.f + ':' + a.dataset.id] : []); $$('details.drug[open]').forEach(e => { if (e !== a) e.open = false; }); };
    // Eingabe geändert: alle anderen Felder angleichen, Ergebnisse neu rechnen (Fokus bleibt im Feld)
    function refresh(src) {
      const p = patient();
      $('#pTxt').textContent = patLine(p); const pb = $('#pTxt').closest('.patbar'), er = $('#patErr'); if (pb) { pb.classList.toggle('patodd', patOdd(p)); pb.classList.toggle('patset', !patOdd(p) && patSet()); }
      if (er) { const t = p.bad.map(b => b.t).join(' '); er.hidden = !t; if (er.textContent !== t) er.textContent = t; }
      ['age', 'kg'].forEach(k => $$(`[data-k="${k}"]`).forEach(el => el.setAttribute('aria-invalid', p.bad.some(b => b.k === k))));
      $$('[data-k]').forEach(el => {
        if (el === src) return; const v = S[el.dataset.k];
        if (el.type === 'checkbox') el.checked = !!v; else el.value = v == null ? '' : v;
      });
      $$('[data-k="kg"]').forEach(el => { el.placeholder = '≈ ' + X.n(X.estKg(p.ageKnown ? p.age : 40)); });
      $$('details.drug[open]').forEach(el => {
        const d = DRUGS.find(x => x.id === el.dataset.id), w = el.querySelector('.dresw');
        if (w && w.dataset.s) {
          w.innerHTML = resultOrAsk(d, w.dataset.s);
          // Häkchen / Rückfrage neu zeichnen (Alter kann sich geändert haben)
          const kb = el.querySelector('.kidrow'), html = kidBoxHTML(d, w.dataset.s);
          if (kb) kb.outerHTML = html || ''; else if (html) w.insertAdjacentHTML('beforebegin', html);
          $$('[data-kid]', el).forEach(cb => cb.onchange = () => { S.kid = S.kid || {}; S.kid[d.id] = cb.checked; touchPat(); $$(`details.drug[open][data-id="${d.id}"]`).forEach(fillBody); });
          bindKidSet(el);
        }
        $$('.dsch .chip, .dsch1', el).forEach(b => { b.querySelectorAll('.cdose, .cvol').forEach(o => o.remove()); b.insertAdjacentHTML('beforeend', chipDose(d, b.dataset.s) + (b.matches('.on, .dsch1') ? chipVol(d, b.dataset.s) : '')); });   // Chip-Dosis nach Patientenänderung
      });
      zeigDose();
    }
    const bindDrug = (el) => {
      if (el.open) fillBody(el);
      el.addEventListener('toggle', () => {
        const key = el.dataset.f + ':' + el.dataset.id;
        if (el.dataset.f !== 'suche') { if (!el.isConnected) return; const l = openKeys().filter(x => x !== key); if (el.open) l.push(key); setOpen(l); }
        else if (el.open) HITOPEN.add(el.dataset.id); else HITOPEN.delete(el.dataset.id);
        fillBody(el);
      });
    };
    bindPat($('.pat'));
    $('details.patbar').addEventListener('toggle', (e) => { if (e.target.open) aktEl = aktiv(); zeigDose(); });
    // „Angaben stimmen“ / „Ändern“ an der Dosis (F10)
    oddHook = (was, el) => { if (was === 'edit') { const bar = $('details.patbar'); bar.open = true; const i = bar.querySelector('[data-k="kg"]'); i.focus(); return; }
      S.odd = oddKey(); saveS(); const dr = el.closest('details.drug'); refresh(null); const b = dr && dr.querySelector('.dres'); if (b) { b.tabIndex = -1; b.focus({ preventScroll: true }); } };
    // F5: nach einer Stunde fragt die Zeile nach, bis eine Antwort kommt; der alte Patient gilt solange weiter
    const askPat = () => { const q = $('#patq'), bar = $('details.patbar'); if (!q || !bar) { patHook = null; return; }
      const on = patStale(); if (on === !q.hidden) return;
      q.innerHTML = on ? patAskHTML() : ''; q.hidden = !on; bar.hidden = on;
      $$('[data-pat]', q).forEach(b => b.onclick = () => { if (b.dataset.pat === 'neu') { newPat(); nurAktiv(); bar.open = true; } else touchPat();
        refresh(null); askPat(); const s = bar.querySelector('summary'); if (s) s.focus({ preventScroll: true }); }); };
    patHook = askPat; askPat();
    $$('#dfold details.drug').forEach(bindDrug);
    $$('#dfold details.folder, #dfold details.ind').forEach(f => f.addEventListener('toggle', () => { S.fopen = S.fopen.filter(x => x !== f.dataset.f); if (f.open) S.fopen.push(f.dataset.f); saveS(); }));
    $('#pReset').onclick = () => { newPat(); nurAktiv(); ET.render(); };
    // „Alle Ordner öffnen“ öffnet Bereiche und Indikationen
    const setAll = (on) => { $$('#dfold details.folder, #dfold details.ind').forEach(f => { f.open = on; }); S.fopen = on ? $$('#dfold [data-f]').filter(x => x.matches('.folder, .ind')).map(x => x.dataset.f) : []; saveS(); };
    const anyShut = () => $$('#dfold details.folder, #dfold details.ind').some(f => !f.open), fLbl = () => { $('#fAll').textContent = anyShut() ? 'Alle Ordner öffnen' : 'Alle schließen'; };   // ein Umschalter (Impeccable Kritik 5, F41)
    $('#fAll').onclick = () => { setAll(anyShut()); fLbl(); }; fLbl();
    $$('#dfold details.folder, #dfold details.ind').forEach(f => f.addEventListener('toggle', fLbl));
    // Suche: flache Trefferliste (jedes Medikament einmal), Ordner ausgeblendet. Seit Kritik 21 (F2) dieselbe Suche wie im Tab Einsatz: mehrere Wörter,
    // Alltagswörter („Asthma“, „STEMI“) → alle Medikamente des BPR in dessen Reihenfolge, mit der passenden Anwendung
    const MIDX = drugIndex();
    $('#dq').oninput = () => {
      const q = $('#dq').value.trim();
      $('#dfold').hidden = !!q; $('.msearch').classList.toggle('searching', !!q);
      const hits = q ? searchHits(MIDX, q).map(e => ({ d: e.drug, t: themeOf(q, e) || {} })) : [];
      // keine Treffer: ähnliche Namen vorschlagen und zurück zur Liste A–Z (Impeccable F18)
      const near = () => { if (foreign(q)) return []; const w = fold(q).slice(0, 3), tok = (d) => [d.name, d.wirkstoff, ...d.handel].join(' ').toLowerCase().split(/[\s(),/-]+/);
        const st = items.filter(d => tok(d).some(t => t.startsWith(w)));
        return (st.length ? st : w.length > 2 ? items.filter(d => tok(d).some(t => t.includes(w))) : []).slice(0, 5); };
      const none = () => { const nm = near().map(d => d.name), n = nm.length || foreign(q) ? nm : suggest(MIDX, q); return `<div class="empty dnone"><p>${esc(foreign(q) || `Kein Medikament zu „${q}“ gefunden.`)}</p>${n.length ? `<p>Meintest du: ${n.map(x => `<button type="button" class="chip" data-dq="${esc(x)}">${esc(x)}</button>`).join(' ')}</p>` : ''}<button type="button" class="btn sm" id="dqAll">Alle Medikamente A–Z zeigen</button></div>`; };
      $('#dsearch').innerHTML = q ? (hits.length ? hits.map(({ d, t }) => drugDetails(d, 'suche', t.a, t.note, ET.tradeName(d, q))).join('') : none()) : '';
      $$('#dsearch details.drug').forEach(bindDrug);
      $$('#dsearch [data-dq]').forEach(b => b.onclick = () => { $('#dq').value = b.dataset.dq; $('#dq').oninput(); });
      const all = $('#dqAll'); if (all) all.onclick = () => { $('#dq').value = ''; $('#dq').oninput(); const f = $('#dfold details.folder[data-f="alle"]'); if (f) { f.open = true; f.scrollIntoView({ block: 'start' }); } };
    };
    ET.keepSearch($('#dq'), $('#dq').oninput, { skip: !!focusKey });   // Schritt 36.1 – nicht beim Direktsprung zu einem Medikament
    // Sprung zum Medikament: nach kurzem Warten erneut prüfen (die Seite kann beim Start noch einmal neu gezeichnet werden);
    // nur scrollen, wenn das Medikament nicht schon oben sichtbar ist (Impeccable F3)
    if (focusKey) { const sel = '#d-' + focusKey.replace(':', '-'), h = location.hash;
      [30, 300, 900].forEach(ms => setTimeout(() => { if (location.hash !== h) return; const el = $(sel); if (!el) return;
        const t = el.getBoundingClientRect().top; if (t < 0 || t > window.innerHeight * 0.4) el.scrollIntoView({ block: 'start' }); }, ms)); }
  });

  // ======================= Dosis-Fragen für den Lernmodus (Tab Medikamente) =======================
  // Je Indikation eines Medikaments eine Frage. Beim Anzeigen wird eine Anwendung (Weg) und ein dazu
  // passender Patient gewählt (Alter / Gewicht innerhalb der SAA-Grenzen, Kind / Erwachsener je nach Anwendung).
  const POOL = [
    { age: 0.5, kg: 7, kid: 1 }, { age: 1, kg: 10, kid: 1 }, { age: 2, kg: 12, kid: 1 }, { age: 4, kg: 16, kid: 1 }, { age: 6, kg: 22, kid: 1 },
    { age: 8, kg: 26, kid: 1 }, { age: 10, kg: 32, kid: 1 }, { age: 13, kg: 45, kid: 1 }, { age: 16, kg: 60, kid: 1 },
    { age: 24, kg: 62, w: 1 }, { age: 35, kg: 90 }, { age: 48, kg: 72, w: 1 }, { age: 60, kg: 80 }, { age: 67, kg: 95 }, { age: 72, kg: 68, w: 1 }, { age: 84, kg: 55, w: 1 }
  ];
  const patLabel = (p) => `${p.kid ? (p.w ? 'Mädchen' : 'Junge') : (p.w ? 'Frau' : 'Mann')}, ${X.ageTxt(p.age)}, ${X.n(p.kg)} kg`;
  const validFor = (drId, s, p) => { const r = X.doseFor(drId, s.id, p); return r && !r.info && !r.stop; };
  // 16–17 Jahre nicht bei Anwendungen ohne Altersgrenze (Kind / Erwachsener wäre dort offen)
  const poolFor = (drId, s) => POOL.filter(p => (s.who === 'adult' ? !p.kid : s.who === 'kid' ? p.kid : true) && !(s.kidBox && p.age >= 16 && p.age < 18) && validFor(drId, s, p));
  const REP_OPTS = [['0', 'keine Repetition'], ['1', '1 ×'], ['2', '2 ×'], ['3', '3 ×'], ['bis', 'mehrfach bis zur Höchstdosis'], ['wirk', 'nach Wirkung (keine Höchstdosis)']];

  function makeDoseQ(d, ind) {
    const group = (X.D[d.id] || []).filter(s => s.ind === ind);
    const usable = group.filter(s => poolFor(d.id, s).length);
    if (!usable.length) return null;
    const s = pick(usable), pp = pick(poolFor(d.id, s)), p = { ...pp, w: pp.kid ? Math.random() < 0.5 : pp.w, preg: false };
    const res = X.doseFor(d.id, s.id, p), u = res.unit;
    const okRoutes = [...new Set(group.filter(x => validFor(d.id, x, p)).flatMap(x => x.routes || []))];
    const notRoutes = group.filter(x => !validFor(d.id, x, p)).map(x => `${(x.routes || []).join(' / ')}: ${X.doseFor(d.id, x.id, p).stop}`);
    const repOk = !res.rep ? ['0'] : res.repMaxN != null ? [String(res.repMaxN)] : res.maxTot != null ? ['bis'] : ['wirk'];
    // bei „bis zur Höchstdosis“ zählt auch die tatsächliche Anzahl laut Schema
    if (res.rep && res.repMaxN == null && res.maxTot != null) { const k = res.plan.length - 1; if (k <= 3) repOk.push(String(k)); }
    if (res.rep && res.repMaxN != null && res.plan.length) { const k = res.plan.length - 1; if (k !== res.repMaxN && k <= 3) repOk.push(String(k)); }
    const route = (s.l.split(' – ')[1] || (s.routes || []).join(' / '));
    const text = `${patLabel(p)} – ${X.IND[ind]}. ${d.name} ${route}:`;
    const html = `<p class="dqcase">${esc(text)}</p>
      <div class="dqf">
        <label class="dinp"><span>Initialdosis (1. Gabe)</span><span class="pin"><input id="dq1" inputmode="decimal" autocomplete="off"><b>${esc(u)}</b></span></label>
        <label class="dinp"><span>Höchstdosis gesamt</span><span class="pin"><input id="dq2" inputmode="decimal" autocomplete="off"><b>${esc(u)}</b></span></label>
        <label class="pchk"><input type="checkbox" id="dq2n"> SAA nennt keine Höchstdosis</label>
        <label class="dinp"><span>Wie oft darf wiederholt werden?</span><select id="dq3" class="dqsel"><option value="">– wählen –</option>${REP_OPTS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></label>
        <fieldset class="dqr"><legend>Welche Applikationswege sind bei dieser Indikation für diesen Patienten laut SAA möglich?</legend>${X.ROUTES.map(r => `<label class="opt"><input type="checkbox" value="${esc(r)}"><span>${esc(r)}</span></label>`).join('')}</fieldset>
      </div>`;
    const num = (id) => parseFloat(($(id).value || '').replace(',', '.'));
    const near = (v, lo, hi) => !isNaN(v) && v >= lo * 0.95 - 1e-9 && v <= hi * 1.05 + 1e-9;
    function check() {
      const v1 = num('#dq1'), v2 = num('#dq2'), noMax = $('#dq2n').checked, v3 = $('#dq3').value;
      const routes = $$('.dqr input:checked').map(x => x.value);
      const r1 = near(v1, res.lo, res.hi);
      const r2 = res.maxTot == null ? noMax : !noMax && near(v2, res.maxTot, res.maxTot);
      const r3 = repOk.includes(v3);
      const r4 = routes.length === okRoutes.length && okRoutes.every(r => routes.includes(r));
      const ok = r1 && r2 && r3 && r4;
      const line = (good, l, yours, right, why) => `<li class="${good ? 'ok' : 'no'}"><span class="ic">${good ? '✓' : '✗'}</span><span>${esc(l)}: <b>${esc(right)}</b>${why ? `<span class="why">${esc(why)}</span>` : ''}</span><span class="pts">${esc(yours)}</span></li>`;
      const repRight = !res.rep ? 'keine Repetition' : res.rep.seq ? `${res.repMaxN} × (${res.rep.seq.map(x => X.n(x) + ' ' + u).join(', dann ')})` : res.repMaxN != null ? `${res.repMaxN} ×` : res.maxTot != null ? 'mehrfach bis zur Höchstdosis' : 'nach Wirkung, keine Höchstdosis';
      const html = `<ul class="checks">
        ${line(r1, 'Initialdosis', isNaN(v1) ? '–' : `${X.n(v1)} ${u}`, X.fmtDose(res), res.firstTxt || '')}
        ${line(r2, 'Höchstdosis gesamt', noMax ? 'keine' : isNaN(v2) ? '–' : `${X.n(v2)} ${u}`, res.maxTot != null ? `${X.n(res.maxTot)} ${u}` : 'keine Höchstdosis in der SAA', res.maxTxt || '')}
        ${line(r3, 'Repetition', (REP_OPTS.find(o => o[0] === v3) || ['', '–'])[1], repRight, res.rep ? [res.rep.every, res.plan.length > 1 ? 'Schema: ' + res.plan.map(x => X.n(x.d)).join(' + ') + ' = ' + X.n(res.plan[res.plan.length - 1].sum) + ' ' + u : ''].filter(Boolean).join(' · ') : '')}
        ${line(r4, 'Applikationswege', routes.join(', ') || '–', okRoutes.join(', '), notRoutes.length ? 'Nicht für diesen Patienten: ' + notRoutes.join('; ') : '')}
      </ul>`;
      return { ok, html, front: text + ' Initialdosis, Höchstdosis, Repetition, Wege?', back: html };
    }
    // key: Musterlösung (für den Selbsttest)
    return (ET.lastDoseQ = { html, check, key: { first: res.lo, max: res.maxTot, rep: repOk[0], routes: okRoutes, p, s: s.id } });
  }
  // Fragen je Indikation eines Medikaments (Sauerstoff hat keine Dosis → keine Frage)
  const DQ = new Map();   // je Medikament einmal berechnen (Decks, Lernen und Kartenkatalog fragen beim Start alle danach)
  function doseQuiz(d) {
    if (DQ.has(d.id)) return DQ.get(d.id);
    const inds = [...new Set((X.D[d.id] || []).map(s => s.ind).filter(Boolean))];
    const qs = inds.filter(ind => (X.D[d.id] || []).some(s => s.ind === ind && poolFor(d.id, s).length))
      .map(ind => ({ id: `kq-${d.id}-${ind}`, top: 'Dosierung – ' + X.IND[ind], main: `${d.name}: ${X.IND[ind]}`, a: '', custom: { make: () => makeDoseQ(d, ind) } }));
    DQ.set(d.id, qs); return qs;
  }

  // ======================= Tab „Einsatz“: Suche + Bereiche (Medikamente & Dosisrechner, Scores, Algorithmen, Invasiv) =======================
  route(/^\/anwendung$/, () => { location.replace('#/einsatz-ordner'); }); // alter Link (Version 1.26)
  // ======================= Einsatz-Suche (Schritt 29 Teil 6): eine Suche über Medikamente, Scores, Algorithmen und Invasiv =======================
  // Index wird beim Öffnen des Tabs gebaut (Daten sind dann alle geladen). Treffer: Name beginnt mit … > Name enthält … > Inhalt enthält …
  const fold = (t) => String(t || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/glukos/g, 'glucos');   // „Glukose“ findet „Glucose“ (wie wFold in js/lernen.js)
  const flat = (v) => Array.isArray(v) ? v.join(' ') : v || '';
  // Kritik 21, F2/F4: Alltagswörter je BPR (data/suchworte.js). th = [{ w, z, s, l: [{ k: Link, a: Anwendung, note }] }]
  const SU = window.ET_SUCH || { THEMEN: [], MEHR: {}, FREMD: [] }, sTok = (t) => fold(t).split(/\s+/).filter(Boolean);
  const TH = SU.THEMEN.map(t => ({ s: t.s, w: sTok(t.w), z: sTok(t.z), l: t.l.map(x => { if (x[0] === '#') return { k: x };
    const [id, a] = x.split(':'), d = DRUGS.find(y => y.id === id); return { k: '#/einsatz/' + id, a: a || null, note: d && ((d.bpr || []).find(b => b.s === t.s) || {}).note || '' }; }) }));
  const hitTok = (q, l) => l.some(w => w === q || (q.length > 2 && w.startsWith(q)));
  // Themen zur Eingabe: jedes Wort gehört zum Thema, mindestens eines davon ist ein Hauptwort
  const themes = (q) => { const ws = sTok(q); return ws.length ? TH.filter(t => ws.some(w => hitTok(w, t.w)) && ws.every(w => hitTok(w, t.w) || hitTok(w, t.z))) : []; };
  const themeOf = (q, e) => { for (const t of themes(q)) { const x = t.l.find(y => y.k === e.href); if (x) return x; } return null; };
  // Reihenfolge: zuerst Algorithmen, Scores und Maßnahmen, dann die Medikamente in der Reihenfolge des BPR
  const themeRank = (q) => { const m = new Map(), l = themes(q).flatMap(t => t.l), dr = (x) => x.k.startsWith('#/einsatz/'); l.filter(x => !dr(x)).concat(l.filter(dr)).forEach(x => { if (!m.has(x.k)) m.set(x.k, m.size); }); return m; };
  // KRANK gilt für dieselbe id bei Krankheitsbildern und Verdachtsdiagnosen (Kritik 22, F18 / F21)
  const krank = (href) => { const m = /^#\/(?:krankheitsbilder|klinische-bilder)\/zeige\/(.+)$/.exec(href); return (m && (SU.KRANK || {})[m[1]]) || []; };
  const themeWords = (href) => TH.filter(t => t.l.some(x => x.k === href)).map(t => t.w.concat(t.z).join(' ')).concat(SU.MEHR[href] || [], krank(href)).join(' ');
  // Index für eine Liste (Leitsymptome, Reanimation, Krankheitsbilder, Verdachtsdiagnosen, Invasiv): gleiche Suche wie im Tab Einsatz (Kritik 22, F17–F19, F21)
  const allText = (x) => Array.isArray(x) ? x.map(allText).join(' ') : x && typeof x === 'object' ? Object.values(x).map(allText).join(' ') : x == null ? '' : String(x);
  const listIndex = (items, hrefOf) => items.map(it => { const w = themeWords(hrefOf(it)); return { it, name: it.name, href: hrefOf(it), n: fold(it.name), w: sTok(w), t: fold([allText(it).replace(/\*\*/g, ''), w].join(' ')) }; });
  const foreign = (q) => { const w = fold(q).trim(); return (SU.FREMD.find(f => f.w.some(x => w.length > 4 && (x.startsWith(w) || w.startsWith(x)))) || {}).t || ''; };
  const drugIndex = () => searchIndex().filter(e => e.drug);
  function searchIndex() {
    const out = [], add = (type, icon, name, sub, href, extra, low) => out.push({ type, icon, name, sub, href, low, n: fold(name), w: sTok(themeWords(href)), t: fold([name, sub, extra, themeWords(href)].join(' ')) });
    DRUGS.forEach(d => add('Medikament', '💊', d.name, d.gruppe || '', '#/einsatz/' + d.id, [d.wirkstoff, flat(d.ind), (d.bpr || []).map(b => b.t).join(' '), (X.D[d.id] || []).map(s => s.l).join(' '), dnote(d.id), d.handel.join(' '), d.handel.map(ET.nameKey).join(' ')].join(' ')));
    out.forEach((e, i) => { e.drug = DRUGS[i]; });   // für den Handelsnamen am Treffer
    const SCH = (window.ET_SCHEMATA || { S: [] }).S, REF = window.ET_SCORES || [];
    REF.filter(r => !(ET.WISSEN_SCORES || {})[r.id]).forEach(r => add('Score', '🧮', r.name, r.kurz || '', '#/einsatz-scores/' + r.id, flat(r.anwendung)));
    SCH.filter(x => !REF.some(r => r.id === (x.ref || x.id))).forEach(x => add('Score', '🧮', x.name, x.id === 'si' ? 'Herzfrequenz / RR systolisch' : x.kurz || '', '#/einsatz-scores/' + x.id, ''));
    add('Schema', '☑', '<c>ABCDE nach Notfallart', 'Prüfen, Normwerte, Sofortmaßnahmen – Erwachsen, Kind, Schwanger, Geriatrisch', '#/herangehensweise/abcde', 'normwerte normalwerte grenzwerte atemfrequenz tachypnoe bradypnoe spo2 blutzucker blutdruck temperatur herzfrequenz kind saeugling schwangerschaft geriatrie trauma xabcde cabcde primary survey');
    add('Score', '🗣️', 'SINNHAFT – Übergabe', 'Übergabe in der Klinik Schritt für Schritt', '#/einsatz-scores/sinnhaft', 'uebergabe klinik');
    (ET.ALGOS || []).forEach(a => add(a.gruppe === 'Reanimation' ? 'Reanimation' : 'Leitsymptom (BPR)', a.gruppe === 'Reanimation' ? '💓' : '🩺', a.name, a.kurz || '', '#/' + (a.gruppe === 'Reanimation' ? 'reanimation' : 'leitsymptome') + '/zeige/' + a.id, [a.def, flat(a.zeichen)].join(' ')));
    (ET.KB || []).forEach(k => add('Krankheitsbild', '📚', k.name, k.kurz || '', '#/krankheitsbilder/zeige/' + k.id, '', true));   // Kritik 13, F19 (low: eigene kurze Gruppe unter den Treffern): BPR-Vorgehen je Krankheitsbild auch im Einsatz-Tab
    const GR = window.ET_INVASIV_GROUPS || [];
    (window.ET_INVASIV || []).forEach(v => add('Invasive Maßnahme', '💉', v.name, 'SAA S. ' + v.s + ' · ' + ((GR.find(g => g.id === v.gruppe) || {}).name || ''), '#/invasiv/' + v.id, flat(v.ind)));
    return out;
  }
  // Rang: genauer Titel (4) > Titel beginnt so (3) > Thema des BPR (2.5) > ganzes Alltagswort (2.2) > Titel enthält (2) > Anfang eines Alltagsworts (1.8) > nur im Text (1);
  // bei Alltagswörtern gleichauf stehen Pfade und Maßnahmen vor Medikamenten
  function searchHits(IDX, q) {
    const words = fold(q).split(/\s+/).filter(Boolean), ganz = words.join(' '), rank = themeRank(q), pos = (e) => rank.has(e.href) ? rank.get(e.href) : 99; if (!words.length) return [];
    return IDX.filter(e => words.every(w => e.t.includes(w)) || (words.length === 1 && e.drug && ET.tradeName(e.drug, q)))
      // Gleichstand: wie oft die Suchwörter im Inhalt vorkommen (zentrale Treffer zuerst, z.B. „Krampf“ → Midazolam vor Ibuprofen), dann A–Z
      .map(e => ({ e, r: e.n === ganz ? 4 : e.n.startsWith(words[0]) || (e.drug && ET.tradeName(e.drug, q)) || (e.syn && words.every(w => e.syn.includes(w))) ? 3 : rank.has(e.href) ? 2.5 : e.w && e.w.includes(ganz) ? (e.n.includes(ganz) ? 2.25 : 2.2) : words.every(w => e.n.includes(w)) ? 2 : e.w && words.every(w => hitTok(w, e.w) || e.n.includes(w)) ? 1.8 : 1, k: words.reduce((s, w) => s + e.t.split(w).length - 1, 0) }))
      .sort((a, b) => (a.e.low ? 1 : 0) - (b.e.low ? 1 : 0) || b.r - a.r || pos(a.e) - pos(b.e) || (a.r === 2.2 || a.r === 1.8 ? (a.e.drug ? 1 : 0) - (b.e.drug ? 1 : 0) : 0) || b.k - a.k || a.e.name.localeCompare(b.e.name, 'de')).map(x => x.e);
  }
  // Kritik 14, F11: keine Treffer → ähnliche Wörter aus den Titeln vorschlagen („morfin“ → Morphin, „adrenalni“ → Adrenalin).
  // Abstand = Tippfehler (ersetzen, einfügen, löschen, zwei Buchstaben vertauscht); nur Vorschläge, die selbst Treffer bringen.
  const osa = (a, b) => {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  };
  const TOK = new WeakMap(), ALLTAG = SU.THEMEN.map(t => t.w).concat(Object.values(SU.MEHR), Object.values(SU.KRANK || {})).map(name => ({ name }));   // Kritik 21, F12: auch Alltagswörter vorschlagen („herzinfakt“ → Herzinfarkt)
  const idxTokens = (IDX) => { if (!TOK.has(IDX)) { const m = new Map();
    IDX.forEach(e => [e.name].concat(e.drug ? e.drug.handel : []).join(' ').split(/[^\p{L}\p{N}]+/u).forEach(raw => { const t = fold(raw); if (t.length < 4) return; const x = m.get(t); if (x) x.n++; else m.set(t, { raw, n: 1 }); }));
    TOK.set(IDX, m); } return TOK.get(IDX); };
  function suggest(IDX, q, max = 3, more = []) {   // more: weitere Indizes nur als Wortquelle (Wissen-Suche nimmt die Einsatz-Titel dazu)
    const orig = q.trim().split(/\s+/), words = orig.map(fold), bad = words.findIndex(w => !IDX.some(e => e.t.includes(w)));
    if (bad < 0 || words[bad].length < 4) return [];
    const w = words[bad], lim = w.length <= 5 ? 1 : w.length <= 8 ? 2 : 3, out = [];
    const toks = new Map(); [IDX, ...more, ALLTAG].forEach(I => idxTokens(I).forEach((x, t) => { const y = toks.get(t); toks.set(t, y ? { raw: y.raw, n: y.n + x.n } : x); }));
    toks.forEach((x, t) => { if (Math.abs(t.length - w.length) > lim && !(t.length > w.length && w.length >= 5)) return;
      const d = Math.min(osa(w, t), t.length > w.length && w.length >= 5 ? osa(w, t.slice(0, w.length)) : 99);
      if (d <= lim) out.push({ d, n: x.n, raw: x.raw }); });
    out.sort((a, b) => a.d - b.d || b.n - a.n || a.raw.localeCompare(b.raw, 'de'));
    const res = [];
    for (const o of out) { const s = orig.map((x, i) => i === bad ? o.raw : x).join(' ');
      if (!res.some(r => fold(r) === fold(s)) && searchHits(IDX, s).length) res.push(s); if (res.length >= max) break; }
    return res;
  }
  const noneHTML = (IDX, q, hint, more) => { const fr = foreign(q); if (fr) return `<p class="empty">${esc(fr)}</p>`; const s = suggest(IDX, q, 3, more);
    return `<p class="empty">Nichts gefunden zu „${esc(q)}“.${s.length ? '' : ' ' + hint}</p>` + (s.length ? `<p class="esugg"><span>Meintest du:</span> ${s.map(x => `<button type="button" class="chip" data-sq="${esc(x)}">${esc(x)}</button>`).join('')}</p>` : ''); };
  const bindSugg = (box, inp, draw) => box.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => { inp.value = b.dataset.sq; draw(); });
  route(/^\/einsatz-ordner$/, () => {
    // Tab „Einsatz“: Sofort-Suche oben, darunter die Bereiche
    const inv = (window.ET_INVASIV || []).length, IDX = searchIndex(), MAX = 12;
    app().innerHTML = `<div class="pagehead"><h1>Einsatz</h1><p>Schnell nachschlagen nach ${esc(window.ET_DRUGS_SOURCE || 'SAA/BPR 2025')}: Dosis, Scores, Algorithmen, invasive Maßnahmen.</p></div>
      <div class="esearch"><input class="search" id="eq" type="search" enterkeyhint="go" autocomplete="off" placeholder="Medikament, Score, Maßnahme …" aria-label="Im Einsatz-Tab suchen" aria-controls="ehits"></div>
      <div id="ehits" aria-live="polite"></div>
      <div id="ehub">
      <div class="epat" id="epat" role="group" aria-label="Eingestellter Patient" hidden></div>
      ${(() => { const rec = (ET.P.recent || []).map(h => IDX.find(e => e.href === h)).filter(Boolean).slice(0, 4);   // „Zuletzt“ (Impeccable Kritik 2, F16)
        return rec.length ? `<nav class="erecent" aria-label="Zuletzt nachgeschlagen"><span class="note">Zuletzt</span>${rec.map(e => `<a class="chip" href="${e.href}"><span class="ii" aria-hidden="true">${ET.ico(e.icon)}</span> ${esc(e.name)}</a>`).join('')}</nav>` : ''; })()}
      ${ET.hubGroup('Medikamente & Scores', [
        ['#/einsatz', '💊', 'Medikamente & Dosisrechner', `${DRUGS.length} Medikamente nach Indikation (BPR), Dosis für Alter und Gewicht`, '', 'hl'],
        ['#/einsatz-scores', '🧮', 'Scores & Schemata', 'Schnellrechner: GCS, BE-FAST, NEXUS, qSOFA, NEWS2, Schockindex, Wells, sPESI, APGAR']
      ])}
      ${ET.hubGroup('Algorithmen', [
        ['#/reanimation', '💓', 'Reanimation', 'ALS, PLS, Neugeborene, Post-ROSC'],
        ['#/leitsymptome', '🩺', 'Leitsymptome (BPR)', 'Dyspnoe, Brustschmerz, Synkope, Blutung, Schock, Neuro …']
      ])}
      ${ET.hubGroup('Maßnahmen', [
        ['#/invasiv', '💉', 'Invasive Maßnahmen', `${inv} SAA: Zugänge, Atemweg, Blutung, Elektrotherapie`]
      ])}</div>`;
    const inp = $('#eq');
    let hits = [], WIDX = null;
    const goTo = (e) => { const t = e.drug && themeOf(inp.value, e); return e.href + (t && t.a ? '/' + t.a : ''); };
    // F5: eingestellten Patienten schon hier zeigen; nach einer Stunde als Frage
    const showPat = () => { const b = $('#epat'); if (!b) { patHook = null; return; }
      b.hidden = !patSet(); b.classList.toggle('patq', patStale());
      b.innerHTML = b.hidden ? '' : patStale() ? patAskHTML() : `<a href="#/einsatz">Eingestellter Patient: ${esc(patNow(patient()))}</a><button type="button" class="btn sm" data-pat="neu">Neuer Patient</button>`;
      $$('[data-pat]', b).forEach(x => x.onclick = () => { if (x.dataset.pat === 'neu') newPat(); else touchPat(); showPat(); const f = $('a', b) || $('#ehub a'); if (f) f.focus({ preventScroll: true }); }); };
    patHook = showPat; showPat();
    const draw = () => {
      const q = inp.value.trim();
      $('#ehub').hidden = !!q;
      hits = q ? searchHits(IDX, q) : [];
      // Kritik 13, F19: Krankheitsbilder (BPR-Vorgehen) als eigene Gruppe unter den Treffern, höchstens 3 – Medikamente / Scores bleiben oben
      const mainH = hits.filter(e => !e.low), kbH = hits.filter(e => e.low).slice(0, 3), tn = (e) => e.drug && ET.tradeName(e.drug, q), row = (e) => { const t = e.drug && themeOf(q, e), an = t && t.a && (X.D[e.drug.id].find(s => s.id === t.a) || {}).l, sub = t ? [an, t.note].filter(Boolean).join(' · ') : '';   // Alltagswort: gleich die passende Anwendung („Asthma“ → Bronchialobstruktion)
        return [goTo(e), e.icon, e.name + (tn(e) ? ` (${tn(e)})` : ''), e.type + (sub || e.sub ? ' · ' + (sub || e.sub) : '')]; };
      $('#ehits').innerHTML = !q ? '' : hits.length
        ? ET.hubRows(mainH.slice(0, MAX).map(row)) + (mainH.length > MAX ? `<p class="note">${mainH.length - MAX} weitere Treffer – genauer suchen.</p>` : '')
          + (kbH.length ? `<h2 class="sh ekbh">Krankheitsbilder</h2>${ET.hubRows(kbH.map(e => [...row(e), '', 'xk']))}` : '')
        : noneHTML(IDX, q, 'Andere Schreibweise oder einen Wirkstoff / ein Symptom versuchen.');
      bindSugg($('#ehits'), inp, draw);
      if (q && ET.wissenIndex) { if (!WIDX) WIDX = ET.wissenIndex(); const n = searchHits(WIDX, q).length;
        $('#ehits').insertAdjacentHTML('beforeend', ET.crossSearch($('#ehits'), q, n, { k: 'wq', href: '#/wissen', tab: 'Wissen', icon: '🩺', sub: 'Lernseiten, Krankheitsbilder, Herangehensweise, Begriffe' })); }
    };
    inp.oninput = draw;
    inp.onkeydown = (e) => {
      if (e.key === 'Enter' && hits[0]) { e.preventDefault(); location.hash = goTo(hits[0]); }
      else if (e.key === 'Escape') { inp.value = ''; draw(); }
    };
    const back = ET.keepSearch(inp, draw);   // Schritt 36.1: Begriff bleibt nach „Treffer → zurück“
    // Tastatur nur mit Maus/Trackpad sofort im Feld (auf dem Handy keine aufspringende Tastatur); zurück aus einem Treffer: nicht fokussieren (sonst Sprung nach oben)
    if (!back && window.matchMedia && matchMedia('(pointer: fine)').matches) inp.focus({ preventScroll: true });
  });

  Object.assign(ET, { searchFold: fold, drugNote: dnote, einsatzSearch: { searchIndex, listIndex, themeWords, searchHits, suggest, noneHTML, bindSugg, themeOf }, comboHTML, einsatzLink, einsatzPatient: patient, doseQuiz, EINSATZ_FOLDERS: FOLDERS, EINSATZ_AREAS: AREAS });
})(window.ET);
