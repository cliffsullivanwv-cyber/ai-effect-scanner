/* The AI Trail Game — offline support for the installed app.
   Pages and code: try the network first so updates show up, fall back to the saved copy offline.
   Pictures and fonts: use the saved copy (they rarely change).
   Live sync (Firebase) still needs the internet; only its script files are saved here. */
var VERSION = 'trail-v1';
var CORE = [
  './', 'index.html', 'display.html', 'scan.html', 'cards.html',
  'manifest.webmanifest', 'firebase-config.js', 'scenarios.js',
  'lib/trail.css', 'lib/trail-core.js', 'lib/trail-sync.js', 'lib/trail-dictionary.js',
  'lib/aruco.js', 'lib/cv.js', 'lib/qrcode.js', 'lib/app.js',
  'lib/fonts/lilita-one.woff2', 'lib/fonts/nunito.woff2', 'lib/fonts/nunito-italic.woff2',
  'img/gus-point.webp', 'img/gus-think.webp', 'img/gus-cheer.webp', 'img/gus-laptop.webp',
  'img/gus-hike.webp', 'img/gus-head.png', 'img/favicon.png', 'img/apple-touch-icon.png',
  'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(VERSION).then(function (cache) { return cache.addAll(CORE); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function saved(request) {
  return caches.match(request, { ignoreSearch: true });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // Firebase's script files: keep a copy so the pages load offline (sync itself still needs a connection)
  if (url.hostname === 'www.gstatic.com' && url.pathname.indexOf('/firebasejs/') === 0) {
    event.respondWith(caches.open(VERSION).then(function (cache) {
      return cache.match(req).then(function (hit) {
        var live = fetch(req).then(function (res) { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; });
        return hit || live;
      });
    }));
    return;
  }
  if (url.origin !== self.location.origin) return; // database traffic and everything else: untouched

  var isAsset = /\.(webp|png|woff2)$/.test(url.pathname);
  if (isAsset) {
    event.respondWith(saved(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); return res;
      });
    }));
    return;
  }

  // pages, scripts, styles, scenarios: newest when online, saved copy when offline
  event.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return saved(req).then(function (hit) { return hit || saved('index.html'); });
  }));
});
