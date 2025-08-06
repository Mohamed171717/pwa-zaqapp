self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open('pwa-cache-v1').then(function(cache) {
            return cache.addAll([
                './',
                './index.html',
                './about.html',
                './contact.html',
                './styles.css',
                './app.js',
                'images/icons/web-app-manifest-192x192.png',
                'images/icons/web-app-manifest-512x512.png',
                './manifest.json'
            ]);
        })
    );
});

self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request).then(function(response) {
            return response || fetch(event.request);
        })
    );
});