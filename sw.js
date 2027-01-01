const CACHE_NAME = 'luppoaika-v0.6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/storage.js',
  './js/pelaajat.js',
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
  './js/upotus.js',
  './js/shell.js',
  './js/app.js',
  // APPS-BEGIN (tools/sync_apps.py päivittää)
  './apps/jumppatuokio/css/tyyli.css',
  './apps/jumppatuokio/index.html',
  './apps/jumppatuokio/js/asetukset.js',
  './apps/jumppatuokio/js/config.js',
  './apps/jumppatuokio/js/hahmotus.js',
  './apps/jumppatuokio/js/kieli.js',
  './apps/jumppatuokio/js/logiikka.js',
  './apps/jumppatuokio/js/matematiikka.js',
  './apps/jumppatuokio/js/muisti.js',
  './apps/jumppatuokio/js/peli.js',
  './apps/jumppatuokio/js/util.js',
  './apps/jumppatuokio/luppoaika-upotus.css',
  './apps/jumppatuokio/luppoaika-upotus.js',
  './apps/tietotuokio/css/tyyli.css',
  './apps/tietotuokio/data/ajankohtaista.json',
  './apps/tietotuokio/data/kysymykset.json',
  './apps/tietotuokio/editori.html',
  './apps/tietotuokio/index.html',
  './apps/tietotuokio/js/ajankohtaista-data.js',
  './apps/tietotuokio/js/asetukset.js',
  './apps/tietotuokio/js/config.js',
  './apps/tietotuokio/js/editori.js',
  './apps/tietotuokio/js/kysymykset-data.js',
  './apps/tietotuokio/js/peli.js',
  './apps/tietotuokio/js/tallennus.js',
  './apps/tietotuokio/luppoaika-upotus.css',
  './apps/tietotuokio/luppoaika-upotus.js',
  './apps/tietotuokio/manifest.webmanifest',
  // APPS-END
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      // Vain Luppoajan vanhat välimuistit; samassa osoitteessa on myös muita sovelluksia.
      Promise.all(keys.filter((k) => k.startsWith('luppoaika-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open(CACHE_NAME)
      .then((cache) => cache.match(event.request))
      .then((cached) => cached || fetch(event.request))
  );
});
