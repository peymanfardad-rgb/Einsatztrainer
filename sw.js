/* Service Worker: speichert die komplette App für die Offline-Nutzung.
   Nach Änderungen an Inhalten VERSION erhöhen, damit Geräte die neue Fassung laden. */
const VERSION = 'et-1.165.0';
const FILES = ['./', './index.html', './manifest.webmanifest', './css/app.css', './js/app.bundle.js', './data/pruefung/k3-behandlung.js', './data/fallquiz/endokarditis.js', './data/fallquiz/myokarditis.js', './data/fallquiz/tamponade.js', './data/fallquiz/stemi.js', './data/fallquiz/stroke2.js', './data/fallquiz/asthma.js', './data/fallquiz/rechtsherz.js', './data/fallquiz/kardiogen.js', './data/fallquiz/lae2.js', './data/fallquiz/aorta.js', './data/fallquiz/arterie.js', './data/fallquiz/hypertensiv.js', './data/fallquiz/brady.js', './data/fallquiz/tachy.js', './data/fallquiz/lungenoedem.js', './data/fallquiz/lae.js', './data/fallquiz/fremdkoerper.js', './data/fallquiz/aproblem.js', './data/fallquiz/tracheo.js', './data/fallquiz/copd.js', './data/fallquiz/hypervent.js', './data/fallquiz/sab.js', './data/fallquiz/krampf.js', './data/fallquiz/stroke.js', './data/fallquiz/hypo.js', './data/fallquiz/hyperglyk.js', './data/fallquiz/dka2.js', './data/fallquiz/dehydratation.js', './data/fallquiz/sepsis.js', './data/fallquiz/sepsis2.js', './data/fallquiz/co.js', './data/fallquiz/alkylphosphat.js', './data/fallquiz/opioid.js', './data/fallquiz/anaphylaxie.js', './data/fallquiz/kolik.js', './data/fallquiz/eklampsie.js', './data/fallquiz/venacava.js', './data/fallquiz/atonie.js', './data/fallquiz/praevia.js', './data/fallquiz/eug.js', './data/fallquiz/nabelschnur.js', './data/fallquiz/geburt.js', './data/fallquiz/geburt2.js', './data/fallquiz/epiglottitis.js', './data/fallquiz/fieberkrampf.js', './data/fallquiz/krupp.js', './data/fallquiz/verbrennung_kind.js', './data/fallquiz/spannungspneu.js', './data/fallquiz/sht.js', './data/fallquiz/becken.js', './data/fallquiz/wirbelsaeule.js', './data/fallquiz/trauma.js', './data/fallquiz/hypothermie.js', './data/fallquiz/strom.js', './data/fallquiz/verbrennung.js', './data/fallquiz/pflegeheim.js', './data/fallquiz/icb.js', './data/fallquiz/lenker.js', './data/fallquiz/kindopioid.js', './data/fallquiz/beifahrerin.js', './data/fallquiz/reiter.js', './data/fallquiz/leiter.js', './data/fallquiz/unterschenkel.js', './fonts/Barlow-400.woff2', './fonts/Barlow-500.woff2', './fonts/Barlow-600.woff2', './fonts/Barlow-700.woff2', './fonts/BarlowSemiCondensed-600.woff2', './fonts/BarlowSemiCondensed-700.woff2', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Update-Hinweis (js/update.js): die Seite fragt den neuen Service Worker nach seiner Version
self.addEventListener('message', e => { if (e.data === 'version' && e.source) e.source.postMessage({ version: VERSION }); });
// Veröffentlichte App (gebündelt, deploy/bundle.py): alles kommt aus dem Speicher dieser Version – Start sofort, auch bei schlechtem oder
// hängendem Netz (1.164.1; vorher Netz zuerst: ohne Antwort vom Server blieb die installierte App leer). Neue Versionen lädt der Browser
// im Hintergrund (install oben, frisch mit cache: 'reload'), js/update.js zeigt dann „Neue Version bereit – Jetzt aktualisieren“.
// Entwicklung (Einzeldateien): Netz zuerst, damit Änderungen ohne neue VERSION sichtbar sind.
const RELEASE = FILES.includes('./js/app.bundle.js');
const INDEX = new URL('./index.html', self.location).href, HOME = new URL('./', self.location).href;
const fromNet = (req) => fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; });
const fallback = (req) => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = url.origin + url.pathname === HOME ? INDEX : e.request;
  if (RELEASE) e.respondWith(caches.open(VERSION).then(c => c.match(key, { ignoreSearch: true })).then(hit => hit || fromNet(e.request)).catch(() => fallback(e.request)));
  else e.respondWith(fromNet(e.request).catch(() => fallback(e.request)));
});
