// IELTS 6.5 Hub Service Worker — Offline-First Audio + Network-First App Shell (easy future updates!)
const CACHE_VERSION = 'ielts65-v6';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './vocab_data.js',
  './grammar_data.js',
  './data.js',
  './sync.js',
  './app.js',
  './grammar_lab.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Never intercept sync API calls or cross-origin requests (e.g., GitHub Gist API / external audio)
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Cache-first for static IPA audio & icons (instant offline playback)
  if (url.pathname.includes('/audio/') || url.pathname.includes('/icons/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first for HTML/CSS/JS so future new features update immediately when online,
  // with full offline cache fallback when disconnected!
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});

// Listen for explicit "cache all 88 IPA audio files" message from the app
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PRECACHE_AUDIO' && Array.isArray(event.data.urls)) {
    event.waitUntil(
      caches.open(CACHE_VERSION).then(async (cache) => {
        let ok = 0;
        for (const u of event.data.urls) {
          try {
            const existing = await cache.match(u);
            if (!existing) {
              const res = await fetch(u);
              if (res.ok) await cache.put(u, res);
            }
            ok++;
          } catch {
            // skip individual failures offline
          }
        }
        const clients = await self.clients.matchAll();
        clients.forEach((c) => c.postMessage({ type: 'PRECACHE_AUDIO_DONE', count: ok, total: event.data.urls.length }));
      })
    );
  }
});
