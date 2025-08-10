
const CACHE_NAME = 'napoli-pwa-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './offline.html',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null)))
  );
  self.clients.claim();
});

// Cache-first for same-origin and common CDNs; network-first for APIs
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const isAPI = /open-meteo\.com|nominatim\.openstreetmap\.org/i.test(url.host);
  const isCDN = /unpkg\.com|tile\.openstreetmap\.org/i.test(url.host);

  if (event.request.method !== 'GET') return;

  if (isAPI) {
    // network-first for live data
    event.respondWith(
      fetch(event.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return res;
      }).catch(() => caches.match(event.request).then(r => r || caches.match('./offline.html')))
    );
    return;
  }

  if (isCDN || url.origin === self.location.origin) {
    // cache-first
    event.respondWith(
      caches.match(event.request).then(cached => {
        return cached || fetch(event.request, {mode: 'no-cors'}).then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return res;
        }).catch(() => caches.match('./offline.html'));
      })
    );
  }
});
