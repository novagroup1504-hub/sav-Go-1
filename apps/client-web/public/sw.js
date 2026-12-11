const CACHE_NAME = 'sav-go-v2';
const STATIC_ASSETS = [
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Ne jamais intercepter les chunks Next.js (ils changent à chaque rebuild)
  if (url.pathname.startsWith('/_next/')) return;
  // Ne pas intercepter les API
  if (url.pathname.startsWith('/api/')) return;

  // Network first pour les pages HTML (toujours fraîches)
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok && !url.pathname.includes('.')) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
