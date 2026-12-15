const CACHE_NAME = 'libranet-v2';
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./add-librarian.html",
  "./assets/placeholder.png",
  "./css/styles.css",
  "./js/dashboard.js",
  "./js/add-librarian-js.js",
  "./icons/book-open-192.png",
  "./icons/book-open-512.png",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css",
  "https://cdn.jsdelivr.net/npm/chart.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
