/* EinsatzTrainer – Krankheitsbilder (Fahrplan Schritt 27, entschieden 25.11.2026).
 * Daten: data/krankheitsbilder/<id>.js (window.ET_KB, Format im Kopf von data/krankheitsbilder/_index.js), Quelle Sources/Themenbloecke (seit Schritt 35; früher Sources/Krankheitsbilder).
 * Deck wie Leitsymptome (makeDeck, js/decks.js): Ordner nach Block, Nachschlagen = verdichtete Abschnitte + „Vollständiger Text“,
 * Karteikarten (FSRS, Deck 'kb'): Kernpunkte + „Ausführliche Musterlösung“ + „Alle Infos“. Muss vor js/karten.js geladen werden.
 * SAA/BPR 2025 gewinnt: Abweichungen des Kompendiums stehen in it.saa und werden mit ⚠ angezeigt. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { esc, rt, makeDeck } = ET;
  const KB = (window.ET_KB || []).slice().sort((a, b) => a.name.localeCompare(b.name, 'de'));
  const SEC = [['def', 'Definition & Pathophysiologie', 'df-ind'], ['anamnese', 'Anamnese & Schemata', 'df-ind'], ['symptome', 'Symptome & Diagnostik', 'df-ind'],
    ['dd', 'Differenzialdiagnosen', 'df-ki'], ['therapie', 'Therapie nach SAA/BPR 2025', 'df-dosis'], ['redflags', 'Red Flags, besondere Gruppen & Notarzt', 'df-vorsicht'],
    ['transport', 'Transportziel, Taktik & Übergabe', 'df-ind']];
  const ul = (arr) => `<ul>${arr.map(x => `<li>${rt(x)}</li>`).join('')}</ul>`;
  // Absätze; „• …“ = Aufzählungspunkt
  const paras = (arr) => {
    let h = '', open = false;
    arr.forEach(x => { const b = /^•\s*/.test(x); if (b && !open) { h += '<ul>'; open = true; } if (!b && open) { h += '</ul>'; open = false; } h += b ? `<li>${rt(x.replace(/^•\s*/, ''))}</li>` : `<p>${rt(x)}</p>`; });
    return h + (open ? '</ul>' : '');
  };
  const srcNote = (it) => `<p class="note">Quelle: ${esc((it.src || []).join(' · '))}. Vorrang: SAA/BPR 2025 – maßgeblich sind die SOPs deines ÄLRD.</p>`;

  // „Alle Infos“: Kennzahlen + 7 verdichtete Abschnitte (+ ⚠ Abweichungen zur SAA)
  function kbFacts(it) {
    return `<div class="dfacts kbfacts">
      ${it.zahlen && it.zahlen.length ? `<div class="kbzahlen">${it.zahlen.map(([k, v]) => `<div class="kbz"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
      ${it.saa && it.saa.length ? `<section class="df df-vorsicht kbsaa"><h3><span class="ii">${ET.ico('⚠')}</span> Abweichung im Kompendium – es gilt SAA/BPR 2025</h3>${ul(it.saa)}</section>` : ''}
      ${SEC.filter(([k]) => it.info && it.info[k] && it.info[k].length).map(([k, h, cls]) => `<section class="df ${cls}"><h3>${h}</h3>${ul(it.info[k])}</section>`).join('')}
      ${srcNote(it)}</div>`;
  }
  // Nur beim Nachschlagen: passende Fälle (mit Fachwissen-Quiz) und vollständiger Kompendiumstext, je Abschnitt aufklappbar
  function kbMore(it) {
    const fs = (it.faelle || []).map(id => (ET.CASES || []).find(c => c.id === id)).filter(Boolean);
    let cases = fs.length ? `<section class="df df-ind kbfaelle"><h3>Passende Fälle</h3><ul>${fs.map(c => `<li><a href="#/fall/${c.id}">${esc(c.title)}</a>${ET.fqHas && ET.fqHas(c.id) ? `<span class="kbtr"> · </span><a href="#/fallquiz/${c.id}">Fachwissen-Quiz</a>` : ''}</li>`).join('')}</ul></section>` : '';
    // Kritik 13, F6: gleiche Diagnose in „Verdachtsdiagnose üben“ → Leitbefunde, DD, Red Flags nachlesen
    const kv = (window.ET_KV || []).find(x => x.id === it.id);
    if (kv) cases += `<section class="df df-ind kbkv"><h3>Erkennen</h3><p><a href="#/klinische-bilder/zeige/${kv.id}">Leitbefunde, DD und Red Flags: ${esc(kv.name)}</a><span class="kbtr"> · </span><a href="#/klinische-bilder">Verdachtsdiagnose üben</a></p></section>`;
    if (!(it.voll && it.voll.length)) return cases;
    return cases + `<details class="kbvoll"><summary>Vollständiger Text (Kompendium)</summary>
      ${it.voll.map(s => `<details class="kbsec"><summary>${esc(s.h)}</summary>${paras(s.t)}</details>`).join('')}</details>`;
  }
  // Karten: Kernpunkte, darunter „Ausführliche Musterlösung“; Fallfragen mit Kurzfassung des Fallbeispiels vorne
  function kbQ(it) {
    return (it.karten || []).map(k => {
      const fall = k.fall && it.faelle_kurz && it.faelle_kurz[k.fall];
      return {
        id: `kb-${it.id}-${k.n}`, top: `${it.name}${k.typ ? ' · ' + k.typ : ''}`, main: k.q,
        pre: fall ? `<p class="kbfall"><b>Fall:</b> ${rt(fall)}</p>` : '',
        a: `${ul(k.a)}${k.lang && k.lang.length ? `<details class="kblang"><summary>Ausführliche Musterlösung</summary>${paras(k.lang)}</details>` : ''}`
      };
    });
  }
  // Ordner nach Fachgebiet (Fahrplan Schritt 35, ENTSCHIEDEN 09.12.2026; wie die Dateinamen in Sources/Themenbloecke, Symbole wie im Tab Einsatz)
  const GEBIETE = [['kardio', 'Herz & Kreislauf', '❤️'], ['gefaesse', 'Gefäße', '🩸'], ['resp', 'Atmung', '🌬️'], ['neuro', 'Neurologie', '🧠'], ['schock', 'Schock & Anaphylaxie', '⚡'], ['trauma', 'Trauma', '🚑'],
    ['gyn', 'Gynäkologie & Geburtshilfe', '🤰'], ['paed', 'Pädiatrie', '🧸'], ['tox', 'Toxikologie', '☠️'], ['umwelt', 'Thermische & Umweltnotfälle', '🔥']];
  // Schritt 39.3: resp (Asthma, COPD) → Ordner Atmung
  // Kritik 12, F15: Ordner = gemeinsame Fachgebiete (wie Fälle); Gefäße + Schock zu Herz & Kreislauf, Anaphylaxie zu Toxikologie & Allergie
  const KB_FACH = { kardio: 'herz', gefaesse: 'herz', schock: 'herz', resp: 'atmung', neuro: 'neuro', paed: 'kind', gyn: 'gyn', tox: 'tox', umwelt: 'umwelt', trauma: 'trauma' };
  const kbFach = (it) => /anaphylax/i.test(it.id + ' ' + it.name) ? 'tox' : KB_FACH[it.gebiet] || 'herz';
  const groups = (list) => ET.fachGroups(list, kbFach);

  makeDeck({
    key: 'kb', base: '/krankheitsbilder', title: 'Krankheitsbilder', one: 'Krankheitsbild', many: 'Krankheitsbilder',
    items: KB,
    intro: () => `${KB.length} Krankheitsbilder zum Nachschlagen, mit Prüfungsfragen als Karteikarten – geprüft gegen SAA/BPR 2025.`, contentFirst: true,   // Kritik 9, F9
    searchPh: 'Suchen, z. B. Killip', pickLabel: 'Ein Krankheitsbild lernen', learnLabel: 'Nur dieses Krankheitsbild lernen',
    sub: (it) => it.kurz || '', details: kbFacts, more: kbMore, questions: kbQ, groups
  });

  // Selbsttest: Datenprüfung
  function kbValidate(it) {
    const bad = [], n = it.id || '?';
    if (!it.id || !it.name || !GEBIETE.some(([g]) => g === it.gebiet)) bad.push(n + ': id, Name oder Fachgebiet (gebiet) fehlt / unbekannt');
    SEC.forEach(([k]) => { if (!(it.info && it.info[k] && it.info[k].length)) bad.push(n + ': Abschnitt ' + k + ' fehlt'); });
    if (!(it.voll && it.voll.length >= 5)) bad.push(n + ': vollständiger Text fehlt');
    const ks = it.karten || [], ids = ks.map(k => k.n);
    if (ks.length < 8) bad.push(n + ': weniger als 8 Karten');
    if (new Set(ids).size !== ids.length) bad.push(n + ': doppelte Karten-Nummer');
    ks.forEach(k => { if (!k.n || !k.q || !(k.a && k.a.length)) bad.push(n + ': Karte ' + k.n + ' unvollständig'); if (k.fall && !(it.faelle_kurz || {})[k.fall]) bad.push(n + ': Fall ' + k.fall + ' fehlt'); });
    (it.faelle || []).forEach(f => { if (!(ET.CASES || []).some(c => c.id === f)) bad.push(n + ': Fall ' + f + ' unbekannt'); });
    return bad;
  }
  // Fall → Krankheitsbild (Feld faelle in data/krankheitsbilder/<id>.js); Kasten „Alle Infos“ für Fallkarten, Fachwissen-Quiz, Auswertung
  const kbForCase = (caseId) => KB.find(it => (it.faelle || []).includes(caseId)) || null;
  const kbBox = (it, opts = {}) => it ? `<details class="kbinfo ${opts.cls || ''}"><summary>${opts.label || 'Alle Infos'}: ${esc(it.name)}</summary>${kbFacts(it)}${opts.link ? `<p><a class="btn ghost sm" href="#/krankheitsbilder/zeige/${it.id}">Ganzes Krankheitsbild öffnen (Volltext, Karten)</a></p>` : ''}</details>` : '';
  // Fragen für das Fachwissen-Quiz nach dem Fall (js/fallquiz.js): Theorie- und Kurzabfrage-Karten ohne eigenes Fallbeispiel, mind. 3 Kernpunkte
  const plain = (s) => String(s).replace(/\*\*/g, '');
  const kbQuiz = (it) => it ? (it.karten || []).filter(k => !k.fall && (k.a || []).length >= 3).map(k => ({
    t: 'warum', kb: it.id, n: k.n, q: k.q, punkte: k.a.map(plain),
    mustHtml: k.lang && k.lang.length ? paras(k.lang) : ul(k.a), src: 'Krankheitsbild „' + it.name + '“ (' + (it.src || [])[0] + ')'
  })) : [];
  ET.KB = KB; ET.kbFacts = kbFacts; ET.kbQuiz = kbQuiz; ET.kbValidate = kbValidate; ET.kbForCase = kbForCase; ET.kbBox = kbBox;
})(window.ET);
