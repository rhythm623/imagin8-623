
const CACHE_NAME = 'imagin8-623-v0.2.0';

const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(
        APP_FILES.map(file =>
          new Request(file, { cache: 'reload' })
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith('imagin8-623-') &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (
    event.request.method !== 'GET' ||
    new URL(event.request.url).origin !== self.location.origin ||
    !event.request.url.startsWith(self.registration.scope)
  ) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(event.request);

        if (response.ok) {
          try {
            await cache.put(
              event.request,
              response.clone()
            );
          } catch (error) {
            console.warn('Cache update failed', error);
          }
        }

        return response;

      } catch (error) {
        const cached = await cache.match(event.request);

        if (cached) return cached;

        if (event.request.mode === 'navigate') {
          const page = await cache.match('./index.html');
          if (page) return page;
        }

        return new Response(
          'Offline resource unavailable',
          { status: 503 }
        );
      }
    })()
  );
});
