/* Light app-shell cache. Network first: a new version always wins when online. Cache is only a fallback when offline. No PDFs, videos or photos. */
var CACHE = 'hse-shell';
function isShell(u) { return u.origin === location.origin && /(^|\/)(index\.html|style\.css|app\.js|content\.js|manifest\.webmanifest|assets\/icons\/[^/]+\.png)$|\/HSE-Site\/$/.test(u.pathname); }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || r.headers.has('range') || !isShell(u)) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok) { var c = res.clone(); caches.open(CACHE).then(function (ch) { ch.put(r, c); }); }
    return res;
  }).catch(function () { return caches.match(r, { ignoreSearch: false }).then(function (m) { return m || caches.match(r, { ignoreSearch: true }); }); }));
});
