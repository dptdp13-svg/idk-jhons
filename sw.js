// Keeps the page working offline. The model files are cached separately by web-llm.
const CACHE = 'mybots-v2';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'logic.js', 'engines.js', 'vendor/wllama.js', 'vendor/wllama.wasm', 'worker.js', 'manifest.json', 'icon.svg', 'vendor/web-llm.js'];

self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()),
));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

function isolate(res) {
  if (!res) return res;
  const headers = new Headers(res.headers);
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Network first so updates show up; cache when offline.
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
    }
    return isolate(res);
  }).catch(() => caches.match(e.request).then(isolate)));
});
