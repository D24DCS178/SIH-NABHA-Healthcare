const CACHE_NAME = 'healthcare-nabha-v1';
const urlsToCache = [
  '/',
  '/dashboard',
  '/symptom-checker',
  '/consultations',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/locales/en/common.json',
  '/locales/hi/common.json',
  '/locales/pa/common.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});