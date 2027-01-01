const CACHE_NAME = 'guinan-lcars-pwa-v4';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./data/guinan_wisdom.json",
  "./backgrounds/manifest.json",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./backgrounds/bg_01_ten_forward_nebula.png",
  "./backgrounds/bg_02_enterprise_warp.png",
  "./backgrounds/bg_03_el_aurian_gold.png",
  "./backgrounds/bg_04_nexus_ribbon.png",
  "./backgrounds/bg_05_deep_space_teal.png",
  "./backgrounds/bg_06_crimson_alert.png",
  "./backgrounds/bg_07_starfield_indigo.png",
  "./backgrounds/bg_08_lounge_twilight.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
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
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
