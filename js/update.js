/* EinsatzTrainer – Update-Hinweis (Fahrplan Schritt 32, ENTSCHIEDEN 09.12.2026).
 * Übernimmt ein neuer Service Worker (neue Version geladen), fragt die Seite ihn nach seiner Version; ist sie neuer als
 * die laufende (window.ET_VERSION), erscheint unten die Leiste „Neue Version x bereit – Jetzt aktualisieren“ (= neu laden).
 * Nie während eines Falls (body.playing) oder einer laufenden Prüfung (P.exam) – dann beim nächsten Seitenwechsel danach.
 * Gesucht wird beim Öffnen und beim Zurückwechseln in die App, höchstens 1× pro Stunde, nur online.
 * Profil → Einstellungen: installierte Version + „Nach Update suchen“ (ET.updateRowHTML). */
(function (ET) {
  'use strict';
  const SW = 'serviceWorker' in navigator ? navigator.serviceWorker : null;
  const HOUR = 3600e3, KEY = 'et-updcheck';
  const cur = () => window.ET_VERSION;
  let ready = null;                       // neuere Version, die bereitsteht (z. B. '1.99.18')
  let known = !!(SW && SW.controller);    // erster Service Worker überhaupt → kein Update
  let waiters = [];

  const busy = () => document.body.classList.contains('playing') || !!(ET.P && ET.P.exam);

  function bar() {
    let b = document.getElementById('updBar');
    if (!ready || busy()) { if (b) b.hidden = true; return; }
    if (!b) { b = document.createElement('div'); b.id = 'updBar'; b.className = 'updbar'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
    b.innerHTML = `<span>Neue Version <b>${ready}</b> bereit</span><button type="button" class="btn primary sm" id="updGo">Jetzt aktualisieren</button>`;
    b.hidden = false;
  }

  // nur wirklich neuere Versionen melden: direkt nach einem Update kann noch der alte Service Worker antworten
  const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
  function gotVersion(v) {
    const n = String(v || '').replace(/^et-/, '');
    if (n && newer(n, cur())) { ready = n; bar(); }
    waiters.forEach((f) => f()); waiters = [];
  }
  const ask = () => { if (SW && SW.controller) SW.controller.postMessage('version'); };

  // Suche nach einer neuen Version: 'offline' | 'skip' | 'none' | 'new' | 'same'
  async function check(force) {
    if (!SW || !navigator.onLine) return 'offline';
    if (!force && Date.now() - (+localStorage.getItem(KEY) || 0) < HOUR) return 'skip';
    localStorage.setItem(KEY, String(Date.now()));
    const reg = await SW.getRegistration();
    if (!reg) return 'none';
    await reg.update();
    return reg.installing || reg.waiting ? 'new' : 'same';
  }
  const quiet = () => { check(false).catch(() => { }); };
  // nach 'new': warten, bis der neue Service Worker übernommen und seine Version gemeldet hat (max. 20 s)
  const settle = () => new Promise((res) => { waiters.push(res); setTimeout(res, 20000); });

  function updateRowHTML() {
    return `<div class="field updrow"><span>App-Version <b>${cur()}</b></span><button type="button" class="btn sm" id="updCheck">Nach Update suchen</button><span class="note" id="updMsg" role="status"></span></div>`;
  }

  document.addEventListener('click', async (e) => {
    if (e.target.closest('#updGo')) { e.target.closest('#updGo').disabled = true; location.reload(); return; }
    const btn = e.target.closest('#updCheck'); if (!btn) return;
    const out = document.getElementById('updMsg');
    btn.disabled = true; if (out) out.textContent = 'Suche …';
    let r; try { r = await check(true); if (r === 'new') await settle(); } catch (_) { r = 'err'; }
    btn.disabled = false; if (!out) return;
    out.textContent = ready ? (busy() ? `Version ${ready} ist bereit – „Jetzt aktualisieren“ erscheint nach dem laufenden Fall bzw. der Prüfung.` : `Version ${ready} ist bereit – unten „Jetzt aktualisieren“ tippen.`)
      : r === 'offline' ? 'Keine Verbindung – später nochmal versuchen.'
        : r === 'none' ? 'Update-Suche hier nicht möglich (App nicht über https geöffnet).'
          : r === 'err' ? 'Suche fehlgeschlagen – später nochmal versuchen.'
            : `Du hast die neueste Version (${cur()}).`;
  });

  if (SW) {
    SW.addEventListener('controllerchange', () => { if (!known) { known = true; return; } ask(); });
    SW.addEventListener('message', (e) => { if (e.data && e.data.version) gotVersion(e.data.version); });
    window.addEventListener('load', () => { ask(); setTimeout(quiet, 3000); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') quiet(); });
  }
  window.addEventListener('hashchange', () => setTimeout(bar, 0));   // nach Fall / Prüfung nachholen

  Object.assign(ET, { updateRowHTML, updateCheck: check, _updGot: gotVersion, _updReset: () => { ready = null; bar(); } });   // _upd*: für den Selbsttest
})(window.ET);
