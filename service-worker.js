// Simple offline service worker for PWA capability
const CACHE_NAME = 'pz15-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/js/compiled/app.js',
  '/css/style.css',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  // Images (add more if needed)
  '/images/empty.png',
  '/images/t1.png', '/images/t2.png', '/images/t3.png', '/images/t4.png',
  '/images/t5.png', '/images/t6.png', '/images/t7.png', '/images/t8.png',
  '/images/t9.png', '/images/t10.png', '/images/t11.png', '/images/t12.png',
  '/images/t13.png', '/images/t14.png', '/images/t15.png',
  '/images/down.jpg', '/images/left.jpg', '/images/right.jpg', '/images/up.jpg',
  '/images/solve.jpg', '/images/space.png', '/images/arrows.png', '/images/wait.gif'
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) =>
      response || fetch(event.request)
    )
  );
});
