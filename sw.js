/* IMS Stock — service worker (makes the dashboard and entry tool installable as apps).
   Pages and icons of this site: network first, so a new version shows as soon as it is pushed;
   the last copy is kept only for opening the app without internet. The sheet (script.google.com),
   fonts and other sites are never touched: they always go straight to the network. */
const CACHE = 'ims-shell-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match(new URL('./', r.url).href))));
});
