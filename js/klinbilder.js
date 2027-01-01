/* EinsatzTrainer – „Klinische Bilder“ (Fahrplan Schritt 28 C, entschieden 29.11.2026): MC-Karten Vignette → Verdachtsdiagnose.
 * Daten: data/klinbilder/<bereich>.js → window.ET_KV.push({ … }) (Format unten). Deck 'kv' (makeDeck, js/decks.js), FSRS wie die Dosis-Fragen:
 * falsch = automatisch „Nochmal“, richtig = Schwer / Gut / Einfach. Karten derselben Diagnose sind Geschwister (nie zwei am selben Tag).
 * Kein freies Üben je Diagnose (würde die Antwort verraten). Muss nach js/krankheitsbilder.js und vor js/karten.js geladen werden.
 *
 * Format je Diagnose:
 *   { id, name (= richtige Antwort), bereich: 1–5, kurz, leit: [Leitbefunde], dd: [Differenzialdiagnosen], red: [Red Flags],
 *     faelle: [Fall-ids], src,
 *     v: [{ n: 'v1' (stabil, nie umnummerieren), typ: 'typisch' | 'atypisch' | 'DD', richtig?: 'genauere Antwort',
 *           txt: 'Vignette', falsch: [['Distraktor', 'warum nicht'] ×3], warum: ['Leitbefund …'] }] }
 *   Karten-id: kv-<id>-<n>. SAA/BPR 2025 gewinnt.
 */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { esc, rt, shuffle, makeDeck, listHTML } = ET;
  const BEREICH = { 1: ['Herz-Kreislauf & Gefäße', '❤️'], 2: ['Atmung', '🫁'], 3: ['Neurologie, Stoffwechsel, Infektion & Toxikologie', '🧠'], 4: ['Trauma & Umwelt', '🚑'], 5: ['Gynäkologie, Geburt & Kinder', '👶'] };
  const KV = (window.ET_KV || []).slice().sort((a, b) => a.bereich - b.bereich || a.name.localeCompare(b.name, 'de'));
  const TYP = { typisch: 'typisch', atypisch: 'atypisch', DD: 'knifflige Differenzialdiagnose' };
  const right = (it, v) => v.richtig || it.name;
  const caseOf = (id) => (ET.CASES || []).find(c => c.id === id);
  const kbOf = (it) => { for (const f of it.faelle || []) { const k = ET.kbForCase && ET.kbForCase(f); if (k) return k; } return null; };

  // „Alle Infos“ / Nachschlagen: Leitbefunde, DD, Red Flags, Krankheitsbild, passende Fälle
  function kvFacts(it) {
    const kb = kbOf(it), fs = (it.faelle || []).map(caseOf).filter(Boolean);
    return `<div class="dfacts">
      <section class="df df-ind"><h3>Leitbefunde</h3>${listHTML(it.leit)}</section>
      <section class="df df-ki"><h3>Differenzialdiagnosen</h3>${listHTML(it.dd)}</section>
      <section class="df df-vorsicht"><h3>Red Flags</h3>${listHTML(it.red)}</section>
      ${kb && ET.kbBox ? ET.kbBox(kb, { link: true }) : ''}
      ${fs.length ? `<section class="df df-bpr"><h3>Passender Fall</h3><ul>${fs.map(c => `<li><a href="#/fall/${c.id}">${esc(c.title)}</a></li>`).join('')}</ul></section>` : ''}
      <p class="note">Quelle: ${esc(it.src)}. Vorrang: SAA/BPR 2025 – maßgeblich sind die SOPs deines ÄLRD.</p></div>`;
  }

  // MC-Karte: 4 Optionen (richtige + 3 Distraktoren), Reihenfolge jedes Mal neu
  function makeMC(it, v) {
    const ok = right(it, v), opts = shuffle([ok, ...v.falsch.map(f => f[0])]), name = 'kv' + Math.random().toString(36).slice(2, 8);
    const why = Object.fromEntries(v.falsch);
    return {
      html: `<p class="kvtxt">${rt(v.txt)}</p><h2 class="long">Verdachtsdiagnose?</h2>
        <div class="kvopts" role="radiogroup">${opts.map((o, i) => `<label class="kvopt"><input type="radio" name="${name}" value="${i}"><span>${esc(o)}</span></label>`).join('')}</div>`,
      bind: (card) => { card.querySelectorAll('.kvopt input').forEach(x => { x.onchange = () => card.querySelectorAll('.kvopt').forEach(l => l.classList.toggle('on', l.querySelector('input').checked)); }); },
      check: () => {
        const sel = document.querySelector(`input[name="${name}"]:checked`), pick = sel ? opts[+sel.value] : null, good = pick === ok;
        document.querySelectorAll('.kvopt').forEach(l => { const o = opts[+l.querySelector('input').value]; l.classList.add(o === ok ? 'right' : o === pick ? 'wrong' : 'off'); });
        return { ok: good, html: `<p><b>${esc(ok)}</b></p>${!pick ? '<p>Keine Antwort gewählt.</p>' : !good ? `<p><b>Deine Wahl – ${esc(pick)}:</b> ${rt(why[pick])}</p>` : ''}
          <h3>Warum?</h3>${listHTML(v.warum)}
          <h3>Die anderen Optionen</h3><ul>${v.falsch.filter(f => f[0] !== pick).map(([o, w]) => `<li><b>${esc(o)}:</b> ${rt(w)}</li>`).join('')}</ul>` };
      }
    };
  }
  const kvQ = (it) => (it.v || []).map(v => ({
    id: `kv-${it.id}-${v.n}`, top: `Fallvignette · ${(ET.FACH.find(f => f.id === kvFach(it)) || { name: BEREICH[it.bereich][0] }).name}${v.typ ? ' · ' + TYP[v.typ] : ''}`, main: 'Verdachtsdiagnose?', a: '',
    custom: { make: () => makeMC(it, v) }
  }));
  // Kritik 12, F15: Ordner = gemeinsame Fachgebiete (wie Fälle und Krankheitsbilder) statt fünf nummerierter Pakete
  const kvFach = (it) => { const n = it.name;
    if (it.bereich === 1) return 'herz'; if (it.bereich === 2) return 'atmung';
    if (it.bereich === 3) return /Hypogly|Ketoazid|Exsikk/.test(n) ? 'stoff' : /Schlaganfall|Blutung|Krampf/.test(n) ? 'neuro' : /Sepsis/.test(n) ? 'infekt' : /Gallen/.test(n) ? 'abdomen' : 'tox';
    if (it.bereich === 4) return /Hypotherm|Strom|Verbrenn/.test(n) ? 'umwelt' : 'trauma';
    return /Fieberkrampf|Pseudokrupp|Epiglott|Kind|Kleinkind/.test(n) ? 'kind' : 'gyn'; };
  const groups = (list) => ET.fachGroups(list, kvFach);
  const nV = KV.reduce((s, it) => s + (it.v || []).length, 0);

  makeDeck({
    key: 'kv', base: '/klinische-bilder', title: 'Verdachtsdiagnose üben', one: 'Diagnose', many: 'Diagnosen',   // Kritik 13, F6: vorher „Klinische Bilder“ (zu nah an „Krankheitsbilder“)
    many: 'Diagnosen', noSingle: true,
    items: KV,
    intro: () => `${nV} Fallvignetten zu ${KV.length} Verdachtsdiagnosen: Patientenbild lesen, Verdachtsdiagnose wählen (typisch, atypisch, knifflige Differenzialdiagnose). Falsch = die Karte kommt bald wieder. Darunter zum Nachschlagen: Leitbefunde, DD und Red Flags je Diagnose.`,
    searchPh: 'Suchen, z. B. Halsvenen', pickLabel: 'Eine Diagnose', learnLabel: '',
    sub: (it) => `${it.kurz || ''} · ${(it.v || []).length} Vignetten`, details: kvFacts, questions: kvQ, groups
  });

  // Selbsttest: Datenprüfung
  function kvValidate(it) {
    const bad = [], n = it.id || '?';
    if (!it.id || !it.name || !BEREICH[it.bereich]) bad.push(n + ': id, Name oder Bereich fehlt');
    ['leit', 'dd', 'red'].forEach(k => { if (!(it[k] && it[k].length)) bad.push(n + ': ' + k + ' fehlt'); });
    if (!it.src) bad.push(n + ': Quelle fehlt');
    const vs = it.v || [], ns = vs.map(v => v.n);
    if (vs.length < 3) bad.push(n + ': weniger als 3 Vignetten');
    if (new Set(ns).size !== ns.length) bad.push(n + ': doppelte Vignetten-Nummer');
    vs.forEach(v => {
      const o = [right(it, v), ...(v.falsch || []).map(f => f[0])];
      if (!v.n || !v.txt || !TYP[v.typ]) bad.push(`${n}.${v.n}: n, Text oder Typ fehlt`);
      if ((v.falsch || []).length !== 3 || v.falsch.some(f => !f[0] || !f[1])) bad.push(`${n}.${v.n}: nicht genau 3 Distraktoren mit Begründung`);
      if (new Set(o).size !== o.length) bad.push(`${n}.${v.n}: Optionen doppelt`);
      if (!(v.warum && v.warum.length >= 2)) bad.push(`${n}.${v.n}: Warum fehlt`);
      if (new RegExp(right(it, v).split(/[ (]/)[0], 'i').test(v.txt)) bad.push(`${n}.${v.n}: Vignette verrät die Diagnose`);
    });
    (it.faelle || []).forEach(f => { if (!caseOf(f)) bad.push(n + ': Fall ' + f + ' unbekannt'); });
    return bad;
  }
  ET.KV = KV; ET.kvValidate = kvValidate; ET.KV_BEREICH = BEREICH; ET.kvFach = kvFach;
})(window.ET);
