/* App-shell cache + saved PDFs. Network first: a new version always wins when online. Cache is only a fallback when offline.
   PDFs are never cached automatically: only files the user saves (cache hse-pdf, written by offline.js) are served when offline. No videos. */
var CACHE = 'hse-shell-v301', PDFC = 'hse-pdf';
function isShell(u) { return u.origin === location.origin && (/(^|\/)(index\.html|style\.css|app\.js|content\.js|quiz\.js|quiz-data\.js|nav\.js|notice\.js|notice\.json|counter\.js|home-extra\.js|pdfshare\.js|pdfview\.js|offline\.js|manifest\.webmanifest)$/.test(u.pathname) || /\/assets\/[^/]+\.(png|jpg|jpeg|svg|webp)$/.test(u.pathname) || /\/assets\/pdfjs\/[^/]+\.js$/.test(u.pathname) || /\/assets\/icons\/[^/]+\.png$/.test(u.pathname) || /\/HSE-Site\/$/.test(u.pathname)); }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  /* drop every old app-shell cache so a returning visitor cannot be served stale app.js/style.css; saved PDFs are kept */
  e.waitUntil(Promise.all([self.clients.claim(), caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k !== CACHE && k !== PDFC) return caches.delete(k); }));
  })]));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.pdf$/i.test(u.pathname)) {
    e.respondWith(fetch(r).catch(function () { return caches.open(PDFC).then(function (c) { return c.match(u.origin + u.pathname).then(function (m) { return m || Response.error(); }); }); }));
    return;
  }
  if (r.headers.has('range') || !isShell(u)) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok) { var c = res.clone(); caches.open(CACHE).then(function (ch) { ch.put(r, c); }); }
    return res;
  }).catch(function () { return caches.match(r, { ignoreSearch: false }).then(function (m) { return m || caches.match(r, { ignoreSearch: true }); }); }));
});
