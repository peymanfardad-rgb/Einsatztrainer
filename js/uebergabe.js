/* EinsatzTrainer – SINNHAFT-Übergabe nach dem Fall (Fahrplan Schritt 4, Teil 1; SAA/BPR 2025 S. 83).
 * In der Fall-Auswertung: eigene Übergabe ins Textfeld schreiben (oder laut sprechen) → Musterübergabe zeigen →
 * die 8 SINNHAFT-Punkte selbst abhaken. Die Musterübergabe wird aus dem Fall (Alarm, Szene, SAMPLER, Verdachtsdiagnose)
 * und aus DEINEM Einsatz (Maßnahmen mit Minute/Dosis, Verlauf der Vitalwerte, bewusst Unterlassenes) erzeugt –
 * kein Text pro Fall nötig, neue Fälle bekommen sie automatisch.
 * Bestwert in P.uebergabe[id]; Selbstcheck < 60 % → Karteikarte „ue:<id>“ in der Wissenslücke. */
window.ET = window.ET || {};
(function (ET) {
  'use strict';
  const { $, $$, esc, P, save, gapAdd } = ET;
  const DOSIS = window.ET_DOSIS;

  // Maßnahmen, die in die Übergabe-„Handlung“ gehören: alles außer Untersuchung, Messung, Scores und Organisation
  const NO_H = new Set(['lage', 'ersteindruck', 'na', 'nachalarm', 'gefahr', 'giftnotruf', 'voranmeldung', 'rsi_vorb', 'katecho_vorb', 'psa', 'warten',
    'atemweg', 'af', 'spo2', 'auskult', 'thorax', 'th_i', 'th_pa', 'th_pe', 'th_a', 'th_f', 'abdomen', 'ab_i', 'ab_a', 'ab_pa', 'ab_pe', 'ab_f', 'kapno', 'puls', 'haut', 'rr', 'monitor', 'ekg12', 'ekg_rechts', 'rr_beide', 'telemetrie', 'pads', 'blutentnahme',
    'gcs', 'pupillen', 'lidreflex', 'bz', 'befast', 'neuro', 'bodycheck', 'temp', 'nrs', 'sampler', 'opqrst', 'asservieren']);
  const NORMAL = { hf: [60, 100], rrs: [100, 160], spo2: [94, 100], af: [10, 20], gcs: [15, 15], bz: [70, 180], temp: [36, 38] };
  const num = (k, x) => k === 'temp' ? (+x).toFixed(1).replace('.', ',') : String(Math.round(x));

  // Alarm „RTW …: Ort, männlich, 61 Jahre, Leitsymptom.“ → Ort / Geschlecht / Alter / Leitsymptom
  function parseAlarm(c) {
    const s = c.alarm.split('\n')[0].replace(/^[^:]*:\s*/, '').replace(/\.\s*$/, '');
    const parts = s.split(/,\s*/);
    const iSex = parts.findIndex(p => /^(männlich|weiblich|Kind\b)/.test(p));
    const iAge = parts.findIndex(p => /\d+\s*(Jahre|Monate|Wochen)/.test(p));
    const cut = Math.max(iSex, iAge);
    if (cut < 0) return { ort: parts[0] || '', sex: '', age: '', sym: parts.slice(1).join(', ') };
    const sexP = iSex >= 0 ? parts[iSex] : '', ageP = iAge >= 0 ? parts[iAge] : '';
    const sex = /weiblich/.test(sexP) ? 'weiblich' : /männlich/.test(sexP) ? 'männlich' : /Kind/.test(sexP) ? 'Kind' : '';
    const age = (ageP.match(/(ca\.\s*)?\d+\s*(Jahre|Monate|Wochen)/) || [''])[0];
    return { ort: parts.slice(0, Math.min(...[iSex, iAge].filter(i => i >= 0))).join(', '), sex, age, sym: parts.slice(cut + 1).join(', ') };
  }
  // SAMPLER-Text → { A, M, P } (sonst ganzer Text)
  function parseSampler(txt) {
    const t = String(txt || '').replace(/^[A-ZÄÖÜa-zäöü]+:\s*(?=S:)/, '');
    const out = {}; const re = /\b([SAMPLER]):\s*(.*?)(?=\s[SAMPLER]:\s|$)/g; let m;
    while ((m = re.exec(t))) if (!out[m[1]]) out[m[1]] = m[2].replace(/\.\s*$/, '');
    return Object.keys(out).length ? out : { rest: t };
  }

  // Musterübergabe: [{ L: Buchstabe, n: Name, lines: [...] }]
  function model(c, r) {
    const a = parseAlarm(c), pat = DOSIS ? DOSIS.casePatient(c) : { age: 40, kg: 70 };
    const name = (c.scene.match(/\b(Herr|Frau) [A-ZÄÖÜ]\./) || [''])[0];
    const kind = pat.ageKnown && pat.age < 13;
    const dx = c.dx.opts[c.dx.ok];
    // Gewicht beim Kind: Angabe im Fall (c.kg, Szene, Fremdanamnese) vor der Schätzung
    const kgTxt = ((c.res || {}).sampler || '').match(/(\d+)\s*kg\b/);
    const kg = pat.kgSrc === 'geschätzt' && kgTxt ? `ca. ${kgTxt[1]} kg` : `ca. ${pat.kg} kg${pat.kgSrc === 'geschätzt' ? ' (geschätzt)' : ''}`;
    const ident = [name || (a.sex === 'weiblich' ? 'Patientin' : a.sex === 'männlich' ? 'Patient' : a.sex === 'Kind' ? 'Kind' : 'Patient/in'),
      a.sex && a.sex !== 'Kind' ? a.sex : '', a.age || 'Alter unbekannt', kind ? kg : ''].filter(Boolean).join(', ');
    // Notfallpriorität aus den Anfangswerten (pathologisch = außerhalb des allgemeinen Normbereichs –
    // auch wenn der Fall z.B. bei COPD SpO₂ 88 % als Ziel akzeptiert, wird der Wert übergeben). Kinder: altersgerechte HF / AF.
    const KID = pat.age < 1 ? { hf: [100, 160], af: [30, 60] } : pat.age < 6 ? { hf: [80, 140], af: [20, 40] } : { hf: [70, 120], af: [16, 25] };
    const s = c.start, norm = (k) => (kind && KID[k]) || NORMAL[k], bad = (k) => s[k] != null && norm(k) && (s[k] < norm(k)[0] || s[k] > norm(k)[1]);
    const end = r.v || s, vv = (k, u) => `${num(k, s[k])}${u}${Math.round(end[k]) !== Math.round(s[k]) ? ` → aktuell ${num(k, end[k])}${u}` : ''}`;
    const prio = [];
    if (s.gcs <= 8) prio.push(`A-Problem: Atemweg durch Bewusstlosigkeit gefährdet (GCS ${s.gcs})`);
    const B = [bad('spo2') && `SpO₂ ${vv('spo2', ' %')}`, bad('af') && `AF ${vv('af', '/min')}`].filter(Boolean);
    const C = [bad('hf') && `HF ${vv('hf', '/min')}`, bad('rrs') && `RR ${s.rrs}/${s.rrd} mmHg${Math.round(end.rrs) !== s.rrs ? ` → aktuell ${Math.round(end.rrs)}/${Math.round(end.rrd)}` : ''}`].filter(Boolean);
    const evmT = (g) => ET.GCS && ET.GCS.exact(c) ? (x => ` (E${x[0]} V${x[1]} M${x[2]})`)(ET.GCS.evmAt(c, g)) : '';   // Fahrplan 28
    const gS = Math.round(s.gcs), gE = Math.round(end.gcs);
    const D = [bad('gcs') && `GCS ${gS}${evmT(gS)}${gE !== gS ? ` → aktuell ${gE}${evmT(gE)}` : ''}`, bad('bz') && `BZ ${vv('bz', ' mg/dl')}`].filter(Boolean);
    const E = [bad('temp') && `Temperatur ${vv('temp', ' °C')}`, s.nrs >= 4 && `Schmerz NRS ${s.nrs}`].filter(Boolean);
    [['B', B], ['C', C], ['D', D], ['E', E]].forEach(([L, x]) => { if (x.length) prio.push(`${L}-Problem: ${x.join(', ')}`); });
    if (!prio.length) prio.push('kein A-E-Problem, unauffällige Vitalparameter');
    // Handlung aus dem eigenen Einsatz
    const ACT = ET.ACT || {};
    const acts = (r.acts || []).filter(x => !NO_H.has(x.id) && ACT[x.id] && ACT[x.id].g !== 'sc');
    const hand = acts.length ? acts.map(x => `Min. ${x.m}: ${x.lab}${x.fd ? ` (${x.fd})` : ''}`) : ['keine Maßnahmen durchgeführt'];
    const omit = (c.score || []).filter(i => i.none && !i.none.some(id => r.done && r.done[id] != null)).map(i => i.l);
    if (omit.length) hand.push(`bewusst entschieden: ${omit.map(x => x.replace(/^(Kein|Nicht|Sitzend)/, (w) => w.toLowerCase())).join('; ')}`);
    // Anamnese
    const sa = parseSampler((c.res || {}).sampler);
    const anam = sa.rest ? [sa.rest] : [`Allergien: ${sa.A || 'keine bekannt'}`, `Medikation: ${sa.M || 'keine bekannt'}`, `Vorerkrankungen: ${sa.P || 'keine bekannt'}`].concat(sa.R ? [`Risikofaktoren: ${sa.R}`] : []);
    const letters = prio.map(p => p.slice(0, 1)).filter(x => x !== 'k');
    return [
      { L: 'S', n: 'Start', lines: ['„Ruhe bitte – sind alle bereit für die Übergabe?“ Face-to-Face, keine Tätigkeiten am Patienten.'] },
      { L: 'I', n: 'Identifikation', lines: [ident] },
      { L: 'N', n: 'Notfallereignis', lines: [`Was: ${a.sym || 'siehe Alarm'} – Verdachtsdiagnose: ${dx}`, a.ort ? `Wo: ${a.ort}` : null].filter(Boolean) },
      { L: 'N', n: 'Notfallpriorität', lines: prio },
      { L: 'H', n: 'Handlung', lines: hand },
      { L: 'A', n: 'Anamnese', lines: anam },
      { L: 'F', n: 'Fazit', lines: [`Das aufnehmende Team wiederholt: ${ident.split(',').slice(0, 3).join(',')}, Verdachtsdiagnose ${dx}${letters.length ? `, ${letters.length > 1 ? 'Probleme' : 'Problem'} ${letters.join(', ')}` : ''} mit den Maßnahmen (ohne Werte) – du korrigierst Fehler sofort.`] },
      { L: 'T', n: 'Teamfragen', lines: ['„Gibt es noch Fragen?“ – nur wesentliche Fragen.'] }
    ];
  }
  // Kritik 22, F11: eigene Fehldosis in der Musterübergabe markiert (r.acts[].fd aus js/faelle.js)
  const FD = /\((Fehldosis|Fehler: laut SAA)[^()]*\)$/, hl = (l) => esc(l).replace(FD, '<b class="uefd">$&</b>');
  const modelHTML = (m) => `<dl class="uemodel">${m.map(x => `<dt><b>${x.L}</b> ${esc(x.n)}</dt><dd>${x.lines.length > 1 ? `<ul>${x.lines.map(l => `<li>${hl(l)}</li>`).join('')}</ul>` : hl(x.lines[0])}</dd>`).join('')}</dl>`;

  // Fahrplan 31: „Patientendaten & aktueller Zustand“ – NUR was in diesem Durchgang erhoben wurde (wie ein Einsatzprotokoll),
  // nie die Verdachtsdiagnose. Daten aus RUN: m0 (erster Messwert), meas (letzter Messwert), seen (Monitor läuft), acts (+ li = Protokolleintrag), log.
  const BEF = ['atemweg', 'spatel', 'auskult', 'th_i', 'th_pa', 'th_pe', 'th_a', 'th_f', 'kapno', 'puls', 'haut', 'rr_beide', 'pupillen', 'lidreflex', 'gcs', 'befast', 'neuro', 'bodycheck', 'ab_i', 'ab_a', 'ab_pa', 'ab_pe', 'ab_f', 'vkof'];
  const EKG_IDS = { monitor: 'Monitor-EKG', pads: 'Defi-/Pacer-Elektroden', ekg12: '12-Kanal-EKG geschrieben', ekg_rechts: 'Erweiterte Ableitungen geschrieben', telemetrie: '12-Kanal-EKG übertragen' };
  function protokollHTML(c, r) {
    if (!r) return '';
    const acts = r.acts || [];
    const a = parseAlarm(c), pat = DOSIS ? DOSIS.casePatient(c) : { age: 40, ageKnown: false };
    const kind = pat.ageKnown && pat.age < 13;
    const KID = pat.age < 1 ? { hf: [100, 160], af: [30, 60] } : pat.age < 6 ? { hf: [80, 140], af: [20, 40] } : { hf: [70, 120], af: [16, 25] };
    const norm = (k) => (kind && KID[k]) || { ...NORMAL, etco2: [35, 45], nrs: [0, 3] }[k];
    const out = (k, w) => { if (w == null) return false; const x = ET.shown(k, w), n = norm(k); return !!n && (x < n[0] || x > n[1]); };   // angezeigter Wert zählt (Kritik 19, F6)
    const ACT = ET.ACT || {}, GR = Object.fromEntries((ET.GROUPS || []).map(g => [g[0], g[2]]));
    const m = r.meas || {}, m0 = r.m0 || {}, v = r.v || {}, end = r.t;
    const logText = (x) => { const l = x.li != null && r.log[x.li]; return l && l.b === x.lab ? l.x : ((r.log || []).find(e => e.m === x.m && e.b === x.lab) || {}).x || ''; };
    // Patient: nur was die Alarmierung / Szene sagt
    const name = (c.scene.match(/\b(Herr|Frau) [A-ZÄÖÜ]\./) || [''])[0];
    const pl = [name, a.sex, a.age, a.ort && 'Einsatzort: ' + a.ort, a.sym && 'Leitsymptom: ' + a.sym].filter(Boolean).join(' · ');
    // Vitalwerte: [Bezeichnung, Normbereich-Schlüssel, erster Messwert, aktueller Wert, Format]
    const one = (k, x) => k === 'temp' ? (+x).toFixed(1).replace('.', ',') : String(Math.round(x));
    const evm = (g) => ET.GCS && ET.GCS.exact(c) ? (x => ` (E${x[0]} V${x[1]} M${x[2]})`)(ET.GCS.evmAt(c, g)) : '';
    const mon = (k, on) => on ? { v: v[k], m: end } : null;
    const rows = [
      ['HF', 'hf', '/min', m0.hf, mon('hf', r.seen.ekg || r.seen.spo2)],
      ['RR', 'rrs', 'mmHg', m0.rr, m.rr],
      ['SpO₂', 'spo2', '%', m0.spo2, mon('spo2', r.seen.spo2)],
      ['AF', 'af', '/min', m0.af, r.seen.etco2 ? mon('af', 1) : m.af],
      ['etCO₂', 'etco2', 'mmHg', m0.etco2, mon('etco2', r.seen.etco2)],
      ['GCS', 'gcs', '', m0.gcsN, m.gcsN],
      ['BZ', 'bz', 'mg/dl', m0.bz, m.bz],
      ['Temp.', 'temp', '°C', m0.temp, m.temp],
      ['Schmerz (NRS)', 'nrs', '', m0.nrs, m.nrs]
    ];
    const val = (k, u, x) => k === 'rrs' ? `${x.s}/${x.d} ${u}` : k === 'gcs' ? `${Math.round(x.v)}${evm(Math.round(x.v))}` : `${one(k, x.v)}${u ? ' ' + u : ''}`;
    const cell = (k, u, x) => `<td${out(k, k === 'rrs' ? x.s : x.v) ? ' class="bad"' : ''}><span class="pv">${esc(val(k, u, x))}</span><span class="pmin">Min ${x.m}</span></td>`;
    const tr = rows.map(([L, k, u, f, cur]) => {
      if (!f && !cur) {
        const txt = k === 'gcs' && m.gcs ? 'nicht berechnet – Bewusstsein siehe D' : k === 'etco2' ? null : 'nicht erhoben';
        return txt ? `<tr><th>${L}</th><td colspan="2" class="ne">${txt}</td></tr>` : '';
      }
      const first = f || cur;
      return `<tr><th>${L}</th>${cell(k, u, first)}${cur && cur.m !== first.m ? cell(k, u, cur) : '<td class="ne">einmal gemessen</td>'}</tr>`;
    }).join('');
    // Befunde: neuester Text je Untersuchung, nach x/A/B/C/D/E
    const latest = new Map(); acts.forEach(x => { if (BEF.includes(x.id) || x.id === 'ersteindruck') { latest.delete(x.id); latest.set(x.id, x); } });
    const bef = [];
    const ee = latest.get('ersteindruck'); if (ee && logText(ee)) bef.push({ L: '!', n: 'Ersteindruck', lines: [`${logText(ee)} (Min ${ee.m})`] });
    ['x', 'A', 'B', 'C', 'D', 'E'].forEach(g => {
      const lines = [...latest.values()].filter(x => x.id !== 'ersteindruck' && ACT[x.id] && ACT[x.id].g === g).map(x => `${ACT[x.id].l}: ${logText(x)} (Min ${x.m})`);
      if (lines.length) bef.push({ L: g, n: GR[g] || g, lines });
    });
    // Anamnese, EKG, Ereignisse, Maßnahmen
    const an = (id, lbl) => { const x = [...acts].reverse().find(y => y.id === id); return x ? `${lbl}: ${logText(x)} (Min ${x.m})` : null; };
    const anam = [an('sampler', 'SAMPLER') || 'SAMPLER: nicht erhoben', an('opqrst', 'OPQRST')].filter(Boolean);
    const ekg = Object.keys(EKG_IDS).map(id => { const ms = acts.filter(x => x.id === id).map(x => x.m); return ms.length ? `${EKG_IDS[id]} (Min ${ms.join(', ')})` : null; }).filter(Boolean);
    const ev = (r.log || []).filter(l => l.kind === 'event').map(l => `Min ${l.m}: ${l.b ? l.b + '. ' : ''}${l.x || ''}`);
    const hand = acts.filter(x => !NO_H.has(x.id) && ACT[x.id] && ACT[x.id].g !== 'sc').map(x => `Min ${x.m}: ${x.lab}`);
    const list = (xs, none) => xs.length ? `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="note">${none}</p>`;
    return `<details class="panel uprot" id="ueprot"><summary><span class="sumt"><b>Patientendaten & aktueller Zustand</b><span class="note">dein Protokoll, Minute ${end}</span></span></summary>
      <p class="ppat">${esc(pl)}</p>
      <h4>Vitalwerte</h4><div class="ptabw"><table class="ptab"><thead><tr><th></th><th>Beginn</th><th>Aktuell</th></tr></thead><tbody>${tr}</tbody></table></div>
      <h4>Befunde</h4>${bef.length ? modelHTML(bef) : '<p class="note">Keine Untersuchung durchgeführt.</p>'}
      <h4>Anamnese</h4>${list(anam, '')}
      <h4>EKG</h4>${list(ekg, 'Kein EKG abgeleitet.')}
      ${ev.length ? `<h4>Ereignisse</h4>${list(ev, '')}` : ''}
      <h4>Maßnahmen</h4>${list(hand, 'Keine Maßnahmen durchgeführt.')}
      <p class="note">Nur was du in diesem Durchgang erhoben hast – „nicht erhoben“ = nicht gemessen bzw. nicht gefragt. Rot = außerhalb des Normbereichs. Aufklappen hat keinen Einfluss auf den Selbstcheck.</p></details>`;
  }
  ET.ueProtokoll = protokollHTML;

  ET.ueBest = (id) => (P.uebergabe || {})[id];
  ET.ueModel = model;
  // Panel für die Fall-Auswertung
  ET.ueHTML = (c, r) => `<details class="panel dmore uepanel" id="ue"><summary><span class="sumt"><h3>Übergabe üben</h3><span class="note">nach SINNHAFT, mit Musterübergabe${ET.ueBest(c.id) != null ? ` · Bestwert ${ET.ueBest(c.id)} %` : ''}</span></span></summary>
    <p class="note">Übergib den Patienten in der Klinik – schreib die Übergabe auf oder sprich sie laut. Danach vergleichst du mit der Musterübergabe und hakst ab.${ET.ueBest(c.id) != null ? ` Bestwert ${ET.ueBest(c.id)} %.` : ''}</p>
    ${protokollHTML(c, r)}
    <label class="field">Deine Übergabe (optional, nur für dich)<textarea id="uetxt" rows="6" placeholder="S – Ruhe bitte … I – … N – … N – … H – … A – … F – … T – …"></textarea></label>
    <div class="row"><button type="button" class="btn" id="uerev">Musterübergabe zeigen</button></div>
    ${helpHTML()}
    <div id="ueans" hidden></div></details>`;
  // SINNHAFT direkt in der Auswertung nachlesen (aufklappbar) – kein Seitenwechsel, die Auswertung und der Entwurf bleiben erhalten
  function helpHTML() {
    const H = ET.HERAN || {}, rows = H.sinnhaft || [];
    if (!rows.length) return '';
    const topic = (H.topics || []).find(t => t.id === 'sinnhaft'), erl = topic && (topic.abschnitte || []).find(a => a.p);
    return `<details class="panel uehelp"><summary><span class="sumt"><b>SINNHAFT nachlesen</b><span class="note">bleibt auf dieser Seite</span></span></summary>
      ${modelHTML(rows.map(r => ({ L: r[0], n: r[1], lines: [r[2]] })))}
      ${erl ? `<h4>Erläuterungen</h4><ul>${erl.p.map(p => `<li>${ET.rt(p)}</li>`).join('')}</ul>` : ''}
      <p class="note">Quelle: SAA/BPR 2025, PDF-S. 83 · ausführlich unter Wissen → Herangehensweise</p></details>`;
  }
  ET.ueBind = (c, r) => {
    const ut = $('#uetxt'); if (ut) { ut.value = r.ueText || ''; ut.oninput = () => { r.ueText = ut.value; }; }   // Entwurf bleibt beim Wiederaufruf der Auswertung erhalten
    const btn = $('#uerev'); if (!btn) return;
    btn.onclick = () => {
      const m = model(c, r), box = $('#ueans');
      btn.hidden = true; box.hidden = false;
      box.innerHTML = `<div class="answer">${modelHTML(m)}</div>
        <p class="note">„Handlung“ zeigt, was du in diesem Durchgang getan hast – ob das richtig war, steht in der Bewertung.${(r.acts || []).some(x => x.fd) ? ' Eine Fehldosis gehört in die echte Übergabe: Die Klinik muss wissen, was der Patient wirklich bekommen hat.' : ''}</p>
        <p class="note"><b>Selbstcheck:</b> Welche Punkte hattest du in deiner Übergabe (sinngemäß)?</p>
        <div class="fqpts">${m.map((x, n) => `<label class="fqp"><input type="checkbox" data-n="${n}"><span><b>${x.L}</b> ${esc(x.n)}</span></label>`).join('')}</div>
        <div class="row"><button type="button" class="btn primary" id="uesave">Selbstcheck speichern</button><span class="note" id="uepct"></span></div>
        <p class="note">Quelle: SAA/BPR 2025, PDF-S. 83 (Übergabe SINNHAFT)</p>`;
      const upd = () => { $('#uepct').textContent = `${$$('#ueans .fqp input:checked').length} / 8 Punkte`; }; upd();
      $$('#ueans .fqp input').forEach(i => { i.onchange = upd; });
      $('#uesave').onclick = () => {
        const pct = Math.round($$('#ueans .fqp input:checked').length / 8 * 100);
        P.uebergabe = P.uebergabe || {};
        const nb = P.uebergabe[c.id] == null || pct > P.uebergabe[c.id];
        if (nb) P.uebergabe[c.id] = pct;
        if (pct < 60) gapAdd(`ue:${c.id}`, { src: 'Fall: ' + c.title, top: 'Übergabe SINNHAFT', front: `SINNHAFT-Übergabe zum Fall „${c.title}“ (${c.dx.opts[c.dx.ok]})?`, back: modelHTML(m) });
        save();
        $('#uesave').disabled = true;
        $('#uepct').textContent = `${pct} %${nb ? ' · neuer Bestwert' : ''}${pct < 60 ? ' · als Karteikarte in der Wissenslücke' : ''}`;
      };
    };
  };
})(window.ET);
