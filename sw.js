// Keeps the page working offline. The model files are cached separately by web-llm.
const CACHE = 'mybots-v1';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'logic.js', 'worker.js', 'manifest.json', 'icon.svg', 'vendor/web-llm.js'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Network first so updates show up; cache when offline.
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match(e.request)));
});
