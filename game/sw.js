// Service worker for 4 Ceria Ilmu: keeps the game playable offline.
// Bump VERSION whenever a game file changes, so installed apps pick up the new files.
const VERSION = 'v1';
const APP_CACHE = `ceria-app-${VERSION}`;
const FONT_CACHE = 'ceria-fonts';
const APP_FILES = [
  './',
  './index.html',
  './three.module.min.js',
  './RoundedBoxGeometry.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(APP_CACHE).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ceria-app-') && k !== APP_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve the saved copy at once and refresh it in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(caches.open(FONT_CACHE).then(async cache => {
      const cached = await cache.match(req);
      const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(() => cached);
      return cached || fresh;
    }));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Game files: saved copy first, network as fallback. Page loads fall back to the cached game page offline.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).catch(() =>
      req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
