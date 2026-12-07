const CACHE_NAME = 'empath-cache-v24.13.0'; // Shared realtime subscription lifecycle

self.addEventListener('install', (event) => {
    self.skipWaiting(); // 強制立即更新守護者
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll([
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
            ]);
        })
    );
});

self.addEventListener('activate', (event) => {
    // 清除舊版的快取，確保拿到最新畫面
    event.waitUntil(
        Promise.all([
            caches.keys().then((cacheNames) => Promise.all(
                cacheNames.map((cacheName) => cacheName !== CACHE_NAME ? caches.delete(cacheName) : Promise.resolve())
            )),
            self.clients.claim()
        ])
    );
});

// 網路優先 (Network First) 策略：適合還要持續更新的產品
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    event.respondWith(
        fetch(event.request).then((response) => {
            if (response && response.ok && event.request.mode === 'navigate') {
                const copy = response.clone();
                caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return response;
        }).catch(async () => {
            if (event.request.mode === 'navigate') {
                return (await caches.match(event.request, { ignoreSearch: true })) || (await caches.match('./index.html')) || (await caches.match('./'));
            }
            return caches.match(event.request, { ignoreSearch: true });
        })
    );
});
