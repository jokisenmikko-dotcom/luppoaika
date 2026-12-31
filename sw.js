const CACHE_NAME = 'luppoaika-v0.4';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/storage.js',
  './js/data.js',
  './js/levels/sananlaskut.js',
  './js/levels/ryhmat.js',
  './js/levels/jarjestys.js',
  './js/levels/engine.js',
  './js/vienti.js',
  './js/views/home.js',
  './js/views/paattely.js',
  './js/views/piirtely.js',
  './js/views/uutiset.js',
  './js/views/keskustelu.js',
  './js/views/sattuma.js',
  './js/views/linkit.js',
  './js/views/asetukset.js',
  './js/views/tilastot.js',
  './js/shell.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
