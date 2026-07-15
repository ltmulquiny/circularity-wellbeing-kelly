const CACHE_NAME = 'circularity-shell-kelly-v19';

const SHELL_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/styles.css',
  './src/main.js',
  './src/content.js',
  './src/db.js',
  './src/ring.js',
  './src/icons.js',
  './src/journal.js',
  './src/breathe.js',
  './src/descent.js',
  './src/breathe-protocols.js',
  './src/move.js',
  './src/move-content.js',
  './src/exercise-icons.js',
  './src/nourish.js',
  './src/nourish-content.js',
  './src/progress.js',
  './src/wake-lock.js',
  './src/theme.js',
  './src/voice.js',
  './src/ambient.js',
  './src/ocr.js',
  './src/curiosity.js',
  './src/curiosity-content.js',
  './src/curiosity-archive.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  // Tesseract.js OCR engine: the JS glue is precached (small); the WASM
  // core (~3.9MB) and English trained data (~2.9MB) are cached on first
  // real OCR use instead, via the runtime fetch handler below, so a fresh
  // install doesn't force a ~7MB download for a feature not everyone uses.
  './vendor/tesseract/tesseract.min.js',
  './vendor/tesseract/worker.min.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached || caches.match('./index.html'));
      return cached || network;
    })
  );
});
