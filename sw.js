/* Macht den Kalender nach dem ersten Öffnen auch ohne Internet nutzbar. Mit Internet kommt immer die neueste Fassung. */
const LAGER = 'tuer-15';
const DATEIEN = ['./', 'tresor.bin', 'manifest.json', 'icon-180.png', 'icon-192.png', 'toene/raar.mp3', 'schrift/caprasimo.woff2', 'schrift/caprasimo-ext.woff2', 'schrift/figtree-400.woff2', 'schrift/figtree-ext-400.woff2', 'schrift/figtree-600.woff2', 'schrift/figtree-ext-600.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== LAGER).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* Der Film ist groß und ändert sich nicht: einmal geladen, kommt er aus dem Lager */
  if (/\/(b|film)\/\d+\.(bin|mp4)$/.test(u.pathname)) return e.respondWith(caches.open(LAGER).then(c => c.match(e.request, {ignoreSearch: true}).then(m => m || fetch(e.request).then(r => { if (r.ok && r.status === 200) c.put(e.request, r.clone()).catch(() => {}); return r; }))));
  e.respondWith(fetch(e.request).then(r => { if (r.ok && r.status === 200) { const k = r.clone(); caches.open(LAGER).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true}))); });
