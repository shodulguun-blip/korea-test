const CACHE_NAME = 'korea-guide-v1';
const ASSETS = [
  'index.html',
  'manifest.json'
];

// Апп анх асах үед файлуудыг кэшэнд хадгалах
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Интернэтгүй үед кэшнээс файлуудыг унших
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});