// Service worker: działanie offline po pierwszym wejściu.
// Zmień VERSION po każdej edycji plików, aby wymusić odświeżenie cache.
const VERSION = 'v10';
const CACHE = `kalkulator-ipv4-${VERSION}`;
const CORE = [
  './',
  './index.html',
  './style.css',
  './manifest.webmanifest',
  './fonts/Inter-400.woff2',
  './fonts/Inter-500.woff2',
  './fonts/Inter-600.woff2',
  './fonts/Inter-700.woff2',
  './fonts/JetBrainsMono-400.woff2',
  './fonts/JetBrainsMono-500.woff2',
  './fonts/JetBrainsMono-600.woff2',
  './fonts/JetBrainsMono-700.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Strona: najpierw sieć (świeża wersja), w razie braku internetu – cache.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Reszta (CSS, fonty, ikony): z cache, a w tle odświeżenie.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
