/* EinsatzTrainer – Praktische Prüfung (1.179.0) nach NotSan-APrV § 17: vier Fallbeispiele (internistisch, traumatologisch, Reanimation, ein weiteres), jedes mit Fachgespräch.
 * Seiten: #/pruefung/praxis (Übersicht) · #/pruefung/praxis/gespraech/<art> · #/pruefung/praxis/bericht/<n>. Oder nur ein Fall mit Fachgespräch (one).
 * Die Fälle laufen in js/faelle.js und js/megacode.js; gewertet wird der erste Durchgang nach dem Start (P.runs / P.cprRuns mit at ≥ Start).
 * Fachgespräch: Arbeitsdiagnose begründen · 3 „Warum?“-Fragen (data/fallquiz/<fall>.js bzw. data/pruefung/p-rea.js) · bei einem Fall Zielklinik, Anmeldung und Übergabe
 *   (SINNHAFT aus dem eigenen Einsatz, ET.ueModel) · Reflexion. Nach dem Fall kommt keine Auswertung mit Lösung, sondern zuerst das Gespräch (ET.praxisNach; Kritik 15, F7).
 * Selbstcheck mit Kernpunkten wie in der mündlichen Prüfung; unter 60 % → Wissenslücke.
 * Speicher in P.klausur (Sicherung und Zurücksetzen dadurch automatisch): praxis { at, st: [{ k, id, kl }], g: { <art>: { q, i, sel, sp, pct } }, skill, one } · praxisH die letzten 10 Ergebnisse.
 * Fallnote = 70 % Fall + 30 % Fachgespräch: Trainingsregel der App, die APrV kennt nur Noten. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, app, CASES, TARGETS, P, save, route, render, shuffle, gapAdd, hashId, store } = ET;
  const PR = window.ET_PRUEF, ZIEL = PR.ziel, LUECKE = 60;
  const K = () => (P.klausur = P.klausur || {});
  const X = () => K().praxis;
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const CPR = () => ET.CPR_SCEN;

  // ---------- Fallarten ----------
  const INNERE = ['Kardiologie', 'Atmung', 'Stoffwechsel', 'Allergie', 'Neurologie', 'Gefäße', 'Toxikologie', 'Infektion', 'Abdomen'];
  const ART = {
    innere: { t: 'Internistischer Notfall', icon: '🫀', pool: (c) => INNERE.includes(c.cat) },
    trauma: { t: 'Traumatologischer Notfall', icon: '🩹', pool: (c) => c.cat === 'Trauma' },
    rea: { t: 'Kreislaufstillstand mit Reanimation', icon: '⚡' },
    vier: { t: 'Das vierte Fallbeispiel', d: 'Kinder, Geburt, Gynäkologie oder Umwelt', icon: '🚑', pool: (c) => c.cat !== 'Trauma' && !INNERE.includes(c.cat) }   // Kinder, Geburt, Gynäkologie, Umwelt
  };
  const ORDER = ['innere', 'trauma', 'rea', 'vier'];
  const titel = (s) => s.k === 'rea' ? (CPR().find(x => x.id === s.id) || {}).title : (CASES.find(x => x.id === s.id) || {}).title;
  // Auswahl: mittel / schwer, zuletzt geprüfte Fälle nach hinten, dann ungespielte und schwache zuerst
  function waehle(k) {
    const last = new Set((K().praxisH || []).slice(-3).flatMap(h => h.st.map(s => s.id)));
    if (k === 'rea') return shuffle(CPR().slice()).sort((a, b) => last.has(a.id) - last.has(b.id) || ((P.cpr[a.id] || 0) >= 85) - ((P.cpr[b.id] || 0) >= 85))[0].id;
    return shuffle(CASES.filter(c => c.level >= 2 && ART[k].pool(c))).sort((a, b) => last.has(a.id) - last.has(b.id) || ((P.best[a.id] || 0) >= 85) - ((P.best[b.id] || 0) >= 85))[0].id;
  }
  const run = (s) => (s.k === 'rea' ? P.cprRuns : P.runs).find(r => r.id === s.id && r.at >= X().at);
  const talk = (s) => (X().g || {})[s.k];
  const fertig = (s) => { const g = talk(s); return !!run(s) && !!g && g.pct != null; };
  const gesamt = (fall, ge) => Math.round(fall * 0.7 + ge * 0.3);

  async function start(arten) {
    if (X() && !(await ET.ask('Du hast eine angefangene praktische Prüfung. Verwerfen und neu beginnen?', 'Verwerfen', 'Weitermachen', 'weg', 'Abbrechen'))) { if (($('#askdlg') || {}).returnValue === 'no') location.hash = '#/pruefung/praxis'; return; }
    const st = arten.map(k => ({ k, id: waehle(k) }));
    // § 17 Abs. 2: mindestens ein Fall mit Zielklinik, Leitstelle, Anmeldung und Übergabe
    const kl = shuffle(st.filter(s => s.k !== 'rea' && (CASES.find(c => c.id === s.id) || {}).target !== 'none'))[0]; if (kl) kl.kl = 1;
    st.forEach(s => { if (s.k === 'rea') ET.megaNeu(s.id); });   // Prüfung beginnt von vorn, nicht mit einem angefangenen Megacode
    K().praxis = { at: Date.now(), st, g: {}, ...(arten.length === 1 ? { one: 1 } : { skill: shuffle(ET.SKILLS.slice())[0].id }) }; save(false);
    if (location.hash === '#/pruefung/praxis') render(); else location.hash = '#/pruefung/praxis';
  }

  // ---------- Übersicht ----------
  const best = (p) => `<span class="best ${p >= ZIEL ? 'good' : p >= 50 ? 'warn' : 'bad'}">${p} %</span>`;
  const skillRes = () => { const x = X(), r = x.skill && (P.skills || {})[x.skill]; return r && r.at >= x.at ? r.l : null; };
  route(/^\/pruefung\/praxis$/, () => {
    const x = X(), h = (K().praxisH || []);
    const kopf = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/teil/p">← Praktische Prüfung</a><h1>${x && x.one ? 'Fall mit Fachgespräch' : 'Praktischer Prüfungstag'}</h1>`;
    if (!x) {
      app().innerHTML = `${kopf}<p>Vier Fallbeispiele wie in § 17 NotSan-APrV. Nach jedem Fall folgt das Fachgespräch: erklären, begründen, zurückblicken.</p></div>
        <section class="panel"><ul class="teach"><li>Fälle: internistisch, traumatologisch, Reanimation und ein weiterer</li><li>Bei einem Fall kommen <b>Zielklinik, Anmeldung und Übergabe</b> dazu</li><li>Zusatz der App: eine Skill-Station</li><li>In der Prüfung dauert jeder Fall mit Gespräch 20 bis 40 Minuten. Hier etwa 20. Zwischen den Fällen kannst du beliebig lange Pause machen, auch über mehrere Tage</li></ul>
          <div class="row"><button type="button" class="btn primary big" id="pxgo">Prüfungstag starten</button></div></section>
        <section class="hubg"><h2 class="tileh">Weniger Zeit? Ein Fall mit Fachgespräch</h2><div class="ptimes">${ORDER.map(k => `<button type="button" class="btn ptime" data-art="${k}"><b>${esc(ART[k].t)}</b><span>${ART[k].d ? esc(ART[k].d) : 'etwa 20 Minuten'}</span></button>`).join('')}</div></section>
        ${h.length ? `<section class="panel"><h2 class="sh">Bisherige Ergebnisse</h2><ul class="checks">${h.map((e, n) => ({ e, n })).reverse().map(({ e, n }) => `<li class="${ET.klStufe(Math.min(...e.st.map(s => s.pct)))[0]}"><span class="ic" aria-hidden="true">${ET.klStufe(Math.min(...e.st.map(s => s.pct)))[1]}</span><span><a class="pmore" href="#/pruefung/praxis/bericht/${n}">${e.one ? esc(ART[e.st[0].k].t) : 'Prüfungstag'}</a><span class="why">${new Date(e.at).toLocaleDateString('de-DE')} · ${e.st.map(s => s.pct + ' %').join(' · ')}</span></span></li>`).join('')}</ul></section>` : ''}`;
      $('#pxgo').onclick = () => start(ORDER);
      $$('[data-art]').forEach(b => { b.onclick = () => start([b.dataset.art]); });
      return;
    }
    const done = x.st.filter(fertig).length, all = done === x.st.length, sk = x.skill && ET.SKILLS.find(s => s.id === x.skill), sr = skillRes();
    // ein nächster Schritt, der Rest kompakt (Kritik 15, F24): zuerst ein offenes Fachgespräch, sonst der nächste Fall
    const nx = x.st.find(s => run(s) && !fertig(s)) || x.st.find(s => !fertig(s)), ziel = (s) => (s.k === 'rea' ? '#/reanimation/megacode/' : '#/fall/') + s.id, rest = x.st.filter(s => s !== nx), nr = (s) => x.st.indexOf(s) + 1;
    app().innerHTML = `${kopf}<p>${all ? (x.one ? 'Fall und Gespräch sind geschafft.' : 'Alle Fälle geschafft.') : x.one ? 'Erst der Fall, dann das Gespräch darüber.' : `${done} von ${x.st.length} Fällen abgeschlossen.`}</p></div>
      <div class="stack">${all ? '<section class="panel"><h2 class="sh">Geschafft</h2><p>Jetzt siehst du, wie Fälle und Gespräche gelaufen sind.</p><div class="row"><button type="button" class="btn primary big" id="pxfin">Auswertung ansehen</button></div></section>' : ''}
        ${nx ? (() => { const r = run(nx), g = talk(nx); return `<section class="panel pxs" data-k="${nx.k}"><p class="eyebrow">${x.one ? 'Dein Fall' : `Fall ${nr(nx)} von ${x.st.length}`}</p><h2 class="sh">${esc(ART[nx.k].t)}</h2>
          <p>${r ? (g ? 'Du bist mitten im Fachgespräch.' : 'Fall beendet. Jetzt erklärst und begründest du dein Vorgehen. ' + (nx.k === 'rea' ? 'Was gefehlt hat, siehst du am Ende.' : 'Die Auswertung mit der Lösung siehst du nach dem Gespräch.')) : `${ART[nx.k].d ? esc(ART[nx.k].d) + '. ' : ''}Erst versorgst du den Patienten, danach folgt das Fachgespräch.${nx.kl ? ' Hier gehören Zielklinik, Anmeldung und Übergabe dazu.' : ''}`}</p>
          <div class="row"><a class="btn primary big" href="${r ? '#/pruefung/praxis/gespraech/' + nx.k : ziel(nx)}" id="pxnx">${r ? (g ? 'Fachgespräch fortsetzen' : 'Zum Fachgespräch') : 'Fall starten'}</a></div></section>`; })() : ''}
        ${rest.length ? `<section class="panel"><h2 class="sh">${nx ? 'Die anderen Fälle' : 'Deine Fälle'}</h2><div class="pxrest">${rest.map(s => { const ok = fertig(s); return `<div class="pxr${ok ? ' ok' : ''}" data-k="${s.k}"><span class="ic" aria-hidden="true">${ok ? '✓' : nr(s)}</span><span class="krq"><b>${esc(ART[s.k].t)}</b><span class="why">${ok ? esc(titel(s)) + (debrief(s) ? ` · <a class="pmore" href="#/fall/${s.id}/auswertung/${run(s).at}">Auswertung</a>` : '') : s.kl ? 'mit Anmeldung und Übergabe' : ART[s.k].d ? esc(ART[s.k].d) : 'noch offen'}</span></span>${ok ? best(gesamt(run(s).pct, talk(s).pct)) : run(nx) ? '' : `<a class="btn sm" href="${ziel(s)}">Zuerst machen</a>`}</div>`; }).join('')}</div></section>` : ''}
        ${sk ? `<section class="panel"><h2 class="sh">Skill-Station: ${esc(sk.name)}</h2><p class="note">Zusatz der App: Schritte in der richtigen Reihenfolge. Freiwillig, zählt nicht für das Bestehen.</p>${sr != null ? `<p>Ergebnis: ${best(sr)}</p>` : `<div class="row"><a class="btn" href="#/skills/${sk.id}/pruefung">Skill starten</a></div>`}</section>` : ''}</div>
      ${all ? '' : '<p class="pxweg"><button type="button" class="btn ghost sm" id="pxno">Prüfung verwerfen</button></p>'}`;
    if (all) $('#pxfin').onclick = abschluss;
    if ($('#pxno')) $('#pxno').onclick = async () => { if (!(await ET.ask('Diese praktische Prüfung verwerfen? Die Ergebnisse dieses Durchgangs sind dann weg.', 'Verwerfen', 'Weitermachen', 'weg'))) return; delete K().praxis; save(false); if (ET.examBar) ET.examBar(); render(); };
  });

  // ---------- Fachgespräch ----------
  const debrief = (s) => { const r = run(s); if (!r || s.k === 'rea') return null; const l = store.get('et-debriefs', []); return (Array.isArray(l) ? l : []).find(e => e.id === s.id && e.at === r.at) || null; };
  const quelle = (t) => String(t).replace(/A2_[A-Za-zÄÖÜäöü]+_([\wÄÖÜäöüß-]+)/g, (_, n) => 'Kompendium ' + n.replace(/_/g, ' ')).replace(/PDF-S\./g, 'S.');   // keine Dateinamen zeigen (F50)
  // Fragen einmal zusammenstellen und speichern, damit sie beim Weitermachen gleich bleiben
  async function fragen(s) {
    const q = [], add = (o) => q.push(o);
    if (s.k === 'rea') {
      const c = CPR().find(e => e.id === s.id), D = await ET.klLoad('p-rea');
      add({ q: 'Fassen Sie die Reanimation zusammen: Welcher Rhythmus lag vor, welche Ursache haben Sie vermutet und was waren Ihre wichtigsten Schritte?', punkte: [`Rhythmus: ${{ vf: 'Kammerflimmern, schockbar', asys: 'Asystolie, nicht schockbar', pea: 'PEA, nicht schockbar' }[c.rh]}`, 'eine wahrscheinliche Ursache genannt und begründet, oder gesagt, dass die Suche (4 Hs und HITS) gefehlt hat', c.mode === 'pls' ? '5 Beatmungen zuerst, dann 15 : 2' : 'Herzdruckmassage 30 : 2 mit kurzen Pausen, früher Schock oder frühes Epinephrin', 'Reihenfolge und Zeitpunkte nachvollziehbar erklärt'], muster: c.hits, src: c.mode === 'pls' ? 'BPR Reanimation Kinder, SAA/BPR 2025 S. 87–88' : 'BPR Reanimation Erwachsene, SAA/BPR 2025 S. 85–86' });
      shuffle((D.fragen[s.id] || []).slice()).slice(0, 3).forEach(w => add({ ...w, gap: 1 }));
    } else {
      const c = CASES.find(e => e.id === s.id), dx = c.dx.opts[c.dx.ok], b = c.bpr || {}, D = await ET.fqLoad(s.id);
      add({ q: 'Was war Ihre Arbeitsdiagnose, und welche Befunde haben Sie dahin geführt?', punkte: [`Arbeitsdiagnose: ${dx}`, 'mindestens zwei passende Befunde aus dem Einsatz genannt', 'eine andere gefährliche Ursache genannt und gesagt, warum sie weniger passt', 'gesagt, wie dringend es war und warum'],
        muster: `Arbeitsdiagnose: ${dx}.${(b.zeichen || []).length ? ` Typische Hinweise: ${b.zeichen.slice(0, 3).join('; ')}.` : ''} Abzugrenzen zum Beispiel: ${c.dx.opts.filter((_, i) => i !== c.dx.ok).slice(0, 2).join(', ')}.`, src: b.t ? `${b.src ? quelle(b.src) : 'SAA/BPR 2025, BPR ' + b.t}${b.s ? ', S. ' + String(b.s).replace(/^S\. ?/, '') : ''}` : 'Fallbeispiel der App' });
      shuffle(D.fragen.filter(f => f.t === 'warum')).slice(0, 3).forEach(w => add({ q: w.sie || w.q, ...(w.sie ? { fq: w.q } : {}), punkte: w.punkte, muster: w.muster, src: quelle(w.src), gap: 1 }));
      if (s.kl) {
        add({ q: 'Welche Klinik haben Sie gewählt? Sprechen Sie mir vor, was Sie der Leitstelle sagen und wie Sie den Patienten in der Klinik anmelden.', punkte: [`Zielklinik: ${TARGETS[c.target]}`, 'Grund für diese Klinik genannt', 'Leitstelle: Ziel, Dringlichkeit, ggf. Notarzt oder weitere Kräfte', 'Anmeldung: Ankunftszeit, Alter, Geschlecht, Verdachtsdiagnose', 'Anmeldung: krankhafte Befunde nach ABCDE', 'Besonderheiten: Gerinnungshemmer, Infektion, Schwangerschaft, wichtige Uhrzeit'],
          muster: `Ziel: ${TARGETS[c.target]}. Der Leitstelle nenne ich Ziel und Dringlichkeit und bitte um die Anmeldung oder spreche selbst mit der Klinik. Dort nenne ich nach ZOABCDE zuerst die Ankunftszeit, dann Alter, Geschlecht, was passiert ist und die Verdachtsdiagnose „${dx}“, danach nur die krankhaften Befunde und zum Schluss Besonderheiten.`, src: 'Handreichung Patientenanmeldung, SAA/BPR 2025 S. 82' });
        const d = debrief(s), m = d && ET.ueModel ? ET.ueModel(c, d.run) : null;
        add({ q: 'Übergeben Sie mir den Patienten jetzt nach SINNHAFT, als wäre ich die Ärztin im Schockraum.', punkte: ['S – Start: Ruhe, alle hören zu', 'I – Identifikation', 'N – Notfallereignis', 'N – Notfallpriorität nach <c>ABCDE', 'H – Handlung: Maßnahmen mit Dosis und Wirkung', 'A – Anamnese', 'F – Fazit: Team wiederholt', 'T – Teamfragen'], ue: m ? m.map(e => [e.L + ' ' + e.n, e.lines]) : null, muster: m ? '' : 'Struktur: Start, Identifikation, Notfallereignis, Notfallpriorität, Handlung, Anamnese, Fazit, Teamfragen.', src: 'Handreichung Übergabe SINNHAFT, SAA/BPR 2025 S. 83' });
      }
    }
    const d = debrief(s), miss = d ? [...(d.run.errs || []).filter(e => e.sev === 'err').map(e => `${e.t}: ${e.w}`), ...(d.d.items || []).filter(i => i.pts < i.max).sort((a, b) => (b.max - b.pts) - (a.max - a.pts)).map(i => i.label)].slice(0, 4) : (s.ev && s.ev.mi || []).slice(0, 4);
    add({ q: 'Blicken Sie zurück: Was ist Ihnen gut gelungen, und was würden Sie beim nächsten Mal anders machen?', punkte: ['etwas Gelungenes genannt und gesagt, warum es wichtig war', 'einen eigenen Fehler oder eine Lücke offen benannt', 'gesagt, was das für den Patienten bedeutet hätte', 'einen konkreten Vorsatz für das nächste Mal genannt'], miss, refl: 1,
      muster: 'Gute Antworten sind ehrlich und konkret: „Gut war, dass ich den Atemweg sofort gesichert habe. Den Blutzucker habe ich zu spät gemessen. Beim nächsten Mal arbeite ich D vollständig ab, bevor ich weitergehe.“ Wer Fehler selbst erkennt, überzeugt mehr, als wer sie verteidigt.', src: '§ 17 Abs. 3 NotSan-APrV: Handeln erläutern, begründen und reflektieren' });
    return q;
  }
  route(/^\/pruefung\/praxis\/gespraech\/(\w+)$/, (k) => {
    const s = X() && X().st.find(e => e.k === k);
    if (!s || !run(s) || fertig(s)) { location.replace('#/pruefung/praxis'); return; }
    const hash = location.hash, x = X();
    if (talk(s)) return gespraech(s);
    app().innerHTML = '<p class="note">Lädt …</p>';
    fragen(s).then(q => { if (location.hash !== hash || X() !== x) return; x.g[k] = { q, i: 0, sel: {}, sp: 0 }; save(false); gespraech(s); }, () => { app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/praxis">← Übersicht</a><h1>Fachgespräch</h1></div><section class="panel"><p>Das Fachgespräch lässt sich gerade nicht laden. Bist du offline? Öffne die App einmal mit Internet. Dein Fall ist gespeichert.</p><div class="row"><button type="button" class="btn primary" id="pxneu">Nochmal versuchen</button></div></section>`; $('#pxneu').onclick = render; });
  });
  function gespraech(s) {
    const g = talk(s), n = g.q.length; let sp0 = 0, timer = null;
    const spoken = () => g.sp + (sp0 ? Math.round((Date.now() - sp0) / 1000) : 0);
    const c = s.k === 'rea' ? CPR().find(e => e.id === s.id) : CASES.find(e => e.id === s.id);
    const head = (sub, w) => `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/praxis">← Unterbrechen</a><h1>Fachgespräch</h1></div>
      <div class="qsticky"><p class="qclk">${sub}</p><div class="qprog" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${g.i + (w ? 1 : 0)}"><i style="width:${(g.i + (w ? 1 : 0)) / n * 100}%"></i></div></div>
      <details class="panel klage"><summary><b>${esc(titel(s))}</b><span class="scsum">Dein Fall</span></summary><p>${esc(c.alarm.split('\n')[0])}</p><p>${esc(c.scene)}</p></details>${prot}`;
    // eigenes Protokoll zum Nachsehen (F18): Befunde, Werte, Maßnahmen – nie die Verdachtsdiagnose
    const dbf = debrief(s), prot = s.k === 'rea' ? (s.ev && s.ev.lg ? `<details class="panel klage"><summary><b>Dein Protokoll</b></summary><ol class="pxlog">${s.ev.lg.map(l => `<li>${esc(l)}</li>`).join('')}</ol></details>` : '') : dbf && ET.ueProtokoll ? ET.ueProtokoll(c, dbf.run) : '';
    const up = () => { scrollTo(0, 0); ET.headFocus($('.ktask h2')); };
    function ask() {
      const q = g.q[g.i]; sp0 = Date.now();
      app().innerHTML = head(`<b id="clk">${mmss(spoken())}</b> Sprechzeit · Frage ${g.i + 1} von ${n}`) + `<section class="panel quiz ktask"><p class="eyebrow">${q.refl ? 'Reflexion' : 'Prüfungsfrage'}</p><h2 class="qq">${esc(q.q)}</h2>
        <p class="kpap">Sprich deine Antwort laut und in ganzen Sätzen. Nenne zuerst den Kern, dann die Begründung.</p>
        </section><div class="kbar"><div class="row"><button type="button" class="btn primary" id="pxshow">Antwort vergleichen</button></div></div>`;
      $('#pxshow').onclick = () => { g.sp = spoken(); sp0 = 0; g.ph = 'k'; save(false); check(); up(); };
    }
    function check() {
      const q = g.q[g.i], sel = new Set(g.sel[g.i] || []), last = g.i + 1 === n;
      app().innerHTML = head(`Frage ${g.i + 1} von ${n}`, 1) + `<section class="panel quiz ktask"><p class="eyebrow">${q.refl ? 'Reflexion' : 'Prüfungsfrage'}</p><h2 class="qq">${esc(q.q)}</h2>
        <h3 class="kh">Kernpunkte: Was hast du sinngemäß gesagt?</h3><p class="note khint">Tippe jeden Punkt an, den du hattest.</p>
        <div class="fqpts">${q.punkte.map((t, i) => `<label class="fqp"><input type="checkbox" data-n="${i}" ${sel.has(i) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
        <p class="kscore" id="kscore" role="status"></p>
        ${q.miss && q.miss.length ? `<h3 class="kh">Das fehlte in deinem Fall oder war falsch</h3><ul class="teach pxmiss">${q.miss.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${q.ue ? `<details class="kmust" open><summary>Musterübergabe aus deinem Einsatz</summary><dl class="uemodel">${q.ue.map(([t, l]) => `<dt><b>${esc(t)}</b></dt><dd>${l.length > 1 ? `<ul>${l.map(z => `<li>${esc(z)}</li>`).join('')}</ul>` : esc(l[0])}</dd>`).join('')}</dl></details>` : ''}
        ${q.muster ? `<details class="kmust" open><summary>So könnte eine gute Antwort klingen</summary><p>${esc(q.muster)}</p></details>` : ''}
        <p class="note">Quelle: ${esc(q.src)}</p>
        </section><div class="kbar"><div class="row"><button type="button" class="btn" id="pxback">Nochmal</button><button type="button" class="btn primary" id="pxnext">${last ? 'Gespräch beenden' : 'Nächste Frage'}</button></div></div>`;
      const draw = () => { $('#kscore').innerHTML = `<b>${sel.size} von ${q.punkte.length} Kernpunkten</b>`; }; draw();
      $$('.fqp input').forEach(e => { e.onchange = () => { const i = +e.dataset.n; e.checked ? sel.add(i) : sel.delete(i); g.sel[g.i] = [...sel]; draw(); save(false); }; });
      $('#pxback').onclick = () => { g.ph = 'w'; save(false); ask(); up(); };
      $('#pxnext').onclick = async () => {
        if (!sel.size && !(await ET.ask('Du hast keinen Kernpunkt angetippt. War wirklich nichts davon in deiner Antwort?', 'Ja, 0 Punkte', 'Nochmal ansehen', 'weg'))) return;
        g.sel[g.i] = [...sel];
        if (q.gap && sel.size / q.punkte.length * 100 < LUECKE) gapAdd(`fw:${s.k === 'rea' ? 'rea-' : ''}${s.id}:${hashId(q.fq || q.q)}`, { src: 'Fachgespräch: ' + titel(s), top: s.k === 'rea' ? 'Megacode „' + titel(s) + '“' : 'Fall „' + titel(s) + '“', front: q.fq || q.q, back: `<p>${esc(q.muster)}</p><ul>${q.punkte.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` });
        if (!last) { g.i++; g.ph = 'w'; save(false); ask(); up(); return; }
        g.pct = Math.round(g.q.reduce((a, e, i) => a + (g.sel[i] || []).length / e.punkte.length, 0) / n * 100);
        g.res = g.q.map((e, i) => [e.q, Math.round((g.sel[i] || []).length / e.punkte.length * 100)]); delete g.q;   // Texte nicht weiter speichern
        save(); location.hash = '#/pruefung/praxis';
      };
    }
    timer = setInterval(() => { const e = $('#clk'); if (e && sp0) e.textContent = mmss(spoken()); }, 1000);
    ET.setCleanup(() => { clearInterval(timer); if (sp0) { g.sp = spoken(); sp0 = 0; } save(false); });
    if (g.ph === 'k') check(); else ask();
  }

  // ---------- Auswertung ----------
  function abschluss() {
    const x = X(), sk = skillRes();
    const st = x.st.map(s => { const f = run(s).pct, g = talk(s); return { k: s.k, id: s.id, kl: s.kl, at: run(s).at, mi: s.ev && s.ev.mi, fall: f, ge: g.pct, sp: g.sp, pct: gesamt(f, g.pct), res: g.res }; });
    K().praxisH = [...(K().praxisH || []), { at: x.at, end: Date.now(), one: x.one, st, pass: st.every(s => s.pct >= ZIEL), ...(sk != null ? { skill: x.skill, skp: sk } : {}) }].slice(-10);
    delete K().praxis; save(); if (ET.examBar) ET.examBar();
    location.replace('#/pruefung/praxis/bericht/' + (K().praxisH.length - 1));
  }
  // Lernseite zu einem Fall oder Megacode: Krankheitsbild vor Grundlagen; passt keine, gibt es keinen Vorschlag
  const SEITE = { stemi: 'tf4-acs', kardiogen: 'tf4-schock', icb: 'tf6-neuro', lae2: 'tf3-krank', sepsis: 'tf10-hyg', sepsis2: 'tf10-hyg' }, VOR = ['tf8-gyn', 'tf4-acs', 'tf3-krank', 'tf6-neuro', 'tf6-endo', 'tf6-abd', 'tf7-poly', 'tf7-spez', 'tf6-tox', 'tf7-umwelt', 'tf4-rhythm', 'tf4-schock', 'tf3-a', 'tf8-kind'];
  const seiteZu = (s) => s.k === 'rea' ? ((CPR().find(c => c.id === s.id) || {}).mode === 'pls' ? 'tf5-pls' : 'tf5-als') : SEITE[s.id] || VOR.find(k => ((ET.THEMEN[k] || {}).links || []).some(([a, b]) => a === 'fall' && b === s.id));
  route(/^\/pruefung\/praxis\/bericht\/(\d+)$/, (n) => {
    const e = (K().praxisH || [])[+n]; if (!e) { location.replace('#/pruefung/praxis'); return; }
    const href = (s) => (s.k === 'rea' ? '#/reanimation/megacode/' : '#/fall/') + s.id, sk = e.skill && ET.SKILLS.find(s => s.id === e.skill);
    // wie im schriftlichen Ergebnis: Stärke zuerst, dann was sich lohnt, ein Hauptknopf (Kritik 16, F8)
    const da = (s) => s.k !== 'rea' && store.get('et-debriefs', []).some(d => d.id === s.id && d.at === s.at), ausw = (s) => `#/fall/${s.id}/auswertung/${s.at}`;
    const sort = e.st.slice().sort((a, b) => a.pct - b.pct), low = sort[0], top = sort[sort.length - 1], okn = e.st.filter(s => s.pct >= ZIEL).length, gutQ = e.st.flatMap(s => s.res || []).filter(r => r[1] >= ZIEL).sort((a, b) => b[1] - a[1])[0], ls = low.pct < ZIEL && seiteZu(low);
    const lob = top.pct >= ZIEL ? `Stark: „${esc(titel(top))}“ mit ${top.pct} %.` : gutQ ? `Stark im Gespräch: „${esc(gutQ[0].length > 90 ? gutQ[0].slice(0, 88).replace(/\s+\S*$/, '') + ' …' : gutQ[0])}“ mit ${gutQ[1]} %.` : e.one ? 'Du hast den Fall und das Gespräch bis zum Ende geschafft.' : `Du hast alle ${e.st.length} Fälle mit Fachgespräch bis zum Ende geschafft.`;
    app().innerHTML = `<div class="pagehead"><a class="btn ghost sm" href="#/pruefung/praxis">← Praktische Prüfung</a><h1>Ergebnis</h1><p>${new Date(e.at).toLocaleDateString('de-DE')}</p></div>
      <div class="stack"><section class="panel center">${e.one ? `<div class="score">${low.pct}<small> %</small></div>` : `<div class="score">${okn}<small> von ${e.st.length} Fällen am Trainingsziel</small></div>`}<p class="verdict">${e.pass ? (e.one ? 'Trainingsziel erreicht.' : 'Trainingsziel in jedem Fall erreicht.') : e.one ? `Trainingsziel: ${ZIEL} %.` : `Noch offen: ${esc(sort.filter(s => s.pct < ZIEL).map(s => ART[s.k].t).join(', '))}.`}</p>
        <ul class="teach kgut"><li>${lob}</li></ul><div class="row center">${e.pass ? '<a class="btn primary" href="#/pruefung">Zur Übersicht</a>' : `<a class="btn primary" id="pxlow" href="${da(low) ? ausw(low) : href(low)}">${da(low) ? (e.one ? 'Fehler ansehen' : 'Schwächsten Fall ansehen') : (e.one ? 'Fall wiederholen' : 'Schwächsten Fall wiederholen')}</a><a class="btn" href="#/pruefung">Zur Übersicht</a>`}</div></section>
      ${ls ? `<section class="panel"><h2 class="sh">Das lohnt sich jetzt</h2>${ET.hubRows([['#/lernen/thema/' + ls, '📖', ET.SUBS[ls].name, 'Passt zu: ' + titel(low)]])}</section>` : ''}
      <section class="panel">        <p class="note">In der Prüfung muss jedes einzelne Fallbeispiel mindestens „ausreichend“ sein, ein starker Fall gleicht einen schwachen nicht aus (§ 17 NotSan-APrV). Die Prozente sind eine Trainingsregel der App: 70 % zählt der Fall, 30 % dein Fachgespräch nach eigener Einschätzung.</p></section>
      ${e.st.map(s => `<section class="panel"><p class="eyebrow">${esc(ART[s.k].t)}</p><h2 class="sh">${esc(titel(s))} ${best(s.pct)}</h2><p>Fall ${s.fall} % · Fachgespräch ${s.ge} %${s.sp ? ` · Sprechzeit ${s.sp < 90 ? 'etwa 1 Minute' : Math.round(s.sp / 60) + ' Minuten'}` : ''}</p>
        <ul class="checks">${(s.res || []).map(([q, p]) => { const c = ET.klStufe(p)[0]; return `<li class="${c}"><span class="ic" aria-hidden="true">${c === 'ok' ? '✓' : c === 'part' ? '◐' : '✗'}</span><span>${esc(q)}</span><span class="pts">${p} %</span></li>`; }).join('')}</ul>
        ${s.mi && s.mi.length ? `<p class="klab">Das fehlte im Megacode oder war falsch</p><ul class="teach">${s.mi.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}<div class="row">${s.k !== 'rea' && store.get('et-debriefs', []).some(d => d.id === s.id && d.at === s.at) ? `<a class="btn" href="${ausw(s)}">Auswertung des Falls</a>` : ''}<a class="btn" href="${href(s)}">Fall wiederholen</a></div></section>`).join('')}
      ${sk ? `<section class="panel"><h2 class="sh">Skill-Station: ${esc(sk.name)} ${best(e.skp)}</h2></section>` : ''}
      <p class="note">Schwache „Warum?“-Fragen liegen in deiner <a href="#/luecken">Wissenslücke</a>.</p></div>`;
  });

  // Fall oder Megacode beendet (js/faelle.js, js/megacode.js): in der laufenden Prüfung direkt zurück zur Übersicht mit „Zum Fachgespräch“, Auswertung erst danach
  ET.praxisNach = (rea, id, info) => { const x = X(), s = x && x.st.find(e => (e.k === 'rea') === rea && e.id === id); if (!s || talk(s)) return false;
    const r = run(s), all = rea ? P.cprRuns : P.runs; if (!r || r !== all[all.length - 1]) return false;   // nur der erste, gewertete Durchgang
    if (info) s.ev = info; save(false); history.replaceState(null, '', '#/pruefung/praxis'); render(); scrollTo(0, 0); return true; };
  ET.praxisFall = (id) => { const x = X(), s = x && x.st.find(e => e.k !== 'rea' && e.id === id); return !!s && !run(s); };   // Fall wie eine echte Alarmierung: ohne Titel (F51)
  // „Weitermachen“ auf Heute und im Tab Prüfung statt einer schwebenden Leiste (F5)
  ET.praxisResume = () => { const x = X(); if (!x) return ''; const s = x.st.find(e => run(e) && !fertig(e)), n = x.st.filter(fertig).length;
    return `<div class="row"><a class="btn primary big" href="${s ? '#/pruefung/praxis/gespraech/' + s.k : '#/pruefung/praxis'}" id="presume"><span><b>Weitermachen</b><small>${x.one ? 'Fall mit Fachgespräch' : `Praktische Prüfung · ${n} von ${x.st.length} Fällen`}${s ? ' · jetzt das Fachgespräch' : ''}</small></span></a></div>`; };
  // Datenprüfung (Selbsttest)
  ET.praxisCheck = async () => { const bad = [], D = await ET.klLoad('p-rea');
    CPR().forEach(s => { const f = D.fragen[s.id] || []; if (f.length < 3) bad.push(`p-rea: ${s.id} nur ${f.length} Fragen`); f.forEach((q, i) => { if (!q.q || !q.muster || !q.src || !Array.isArray(q.punkte) || q.punkte.length < 3) bad.push(`p-rea: ${s.id} Frage ${i + 1} unvollständig`); }); });
    Object.keys(ART).filter(k => ART[k].pool).forEach(k => { const n = CASES.filter(c => c.level >= 2 && ART[k].pool(c)).length; if (n < 5) bad.push(`Fallart ${k}: nur ${n} Fälle`); });
    CASES.forEach(c => { if (!Object.keys(ART).some(k => ART[k].pool && ART[k].pool(c))) bad.push('Fall ohne Prüfungsart: ' + c.id); });
    // Fachgespräch zu jedem Fall und jedem Szenario zusammenstellen (mit Zielklinik und Übergabe)
    const keep = K().praxis; K().praxis = { at: 0, st: [], g: {} };
    for (const s of [...CASES.map(c => ({ k: 'innere', id: c.id, kl: c.target === 'none' ? 0 : 1 })), ...CPR().map(c => ({ k: 'rea', id: c.id }))]) {
      try { const q = await fragen(s), n = s.k === 'rea' ? 5 : s.kl ? 6 : 4; if (q.length < n || q.some(e => !e.q || !e.src || !(e.muster || e.ue) || e.punkte.length < 3 || /undefined|\*\*/.test(JSON.stringify(e)))) bad.push('Fachgespräch ' + s.id + ': ' + q.length + ' Fragen'); } catch (e) { bad.push('Fachgespräch ' + s.id + ': ' + e.message); } }
    if (keep) K().praxis = keep; else delete K().praxis; return bad; };
  Object.assign(ET, { praxisStart: start });
})(window.ET);
