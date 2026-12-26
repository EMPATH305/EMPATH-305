const CACHE_NAME = 'empath-cache-v24.17.0';
const CACHE_PREFIX = 'empath-cache-v';
const STATIC_ASSETS = [
    './',
    './index.html',
    './styles.css',
    './firebase-app.js',
    './firebase-client.mjs',
    './browser-runtime.mjs',
    './room-e-canvas.mjs',
    './room-e-controller.mjs',
    './room-e-feed.mjs',
    './room-m-model.mjs',
    './room-m-layout.mjs',
    './room-t-feed.mjs',
    './room-p-model.mjs',
    './room-p-canvas.mjs',
    './soul-crypto.mjs',
    './soul-model.mjs',
    './soul-view.mjs',
    './soul-actions.mjs',
    './soul-sync-controller.mjs',
    './soul-backup-service.mjs',
    './storage-resilience.mjs',
    './private-weather.mjs',
    './private-weather-model.mjs',
    './submission-service.mjs',
    './realtime-lifecycle.mjs',
    './room-a-expiry.mjs',
    './translation-boundary.mjs',
    './collective-calendar.js',
    './safety-guard.js',
    './interactions.js',
    './room-router.js',
    './room-e.html',
    './room-m.html',
    './room-p.html',
    './room-a.html',
    './room-t.html',
    './room-h.html',
    './og-image.png',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './icon-maskable-512.png'
];
const scopeURL = new URL(self.registration.scope);
const assetURLs = new Set(STATIC_ASSETS.map(path => new URL(path, scopeURL).href));

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        // A new release must not populate its cache from stale HTTP-cache bytes.
        await cache.addAll([...assetURLs].map(url => new Request(url, { cache: 'reload' })));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
            .map(name => caches.delete(name)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== scopeURL.origin) return;
    url.search = ''; url.hash = '';
    // Only the known public app shell belongs in this worker's offline fallback.
    if (!assetURLs.has(url.href)) return;

    event.respondWith((async () => {
        let response;
        try {
            response = await fetch(event.request);
            if (response.ok && event.request.mode === 'navigate') {
                const copy = response.clone();
                event.waitUntil(caches.open(CACHE_NAME)
                    .then(cache => cache.put(event.request, copy)).catch(() => {}));
            }
            if (response.status < 500) return response;
        } catch (error) {
            // Offline: use this release only, never another app's cache.
        }
        try {
            const cache = await caches.open(CACHE_NAME);
            const cached = await cache.match(event.request, { ignoreSearch: true });
            if (cached) return cached;
        } catch (error) {
            // Storage can be unavailable in an embedded/private browser.
        }
        return response || Response.error();
    })());
});
