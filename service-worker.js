// Service worker generated to enable offline functionality
const CACHE_NAME = 'confiarapp-cache-v1';

function getBasePath() {
  try {
    const scope = self.registration && self.registration.scope;
    if (scope) {
      const u = new URL(scope);
      return u.pathname.endsWith('/') ? u.pathname : u.pathname + '/';
    }
  } catch (e) {}
  return '/';
}

const BASE = getBasePath();
const URLS_TO_CACHE = [
  BASE,
  BASE + 'index.html', BASE + 'style.css', BASE + 'app.js', BASE + 'manifest.json', BASE + 'icon-192.png', BASE + 'icon-512.png', BASE + 'logo.png', BASE + 'favicon.ico'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const url of URLS_TO_CACHE) {
      try { await cache.add(new Request(url, { cache: 'reload' })); } catch (err) { console.warn('Failed to cache', url, err); }
    }
  })());
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  event.respondWith((async () => {
    const req = event.request;
    // For navigation requests, try network first, fallback to cached index.html
    if (req.mode === 'navigate') {
      try { return await fetch(req); } catch (err) { return caches.match(BASE + 'index.html'); }
    }
    const cached = await caches.match(req);
    return cached || fetch(req);
  })());
});
