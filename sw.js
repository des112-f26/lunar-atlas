/* Lunar Atlas · offline service worker. Memories stay in IndexedDB; this only caches the app itself. */
const VERSION = 'lunar-atlas-v18-6';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './apple-touch-icon.png',
  ...['alley', 'boat', 'clouds', 'dusk', 'lake', 'lantern', 'mist', 'moon', 'path', 'rain', 'snow', 'window'].map(k => `./assets/demo/${k}.jpg`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lunar-atlas-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.includes('/docs/')) return;  /* the project documentation site is not part of the app */
  /* the page itself: network first so updates arrive, cached copy when offline */
  if (req.mode === 'navigate' && url.origin === location.origin){
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; }).catch(() => caches.match('./index.html', {ignoreSearch:true})));
    return;
  }
  /* same-origin files and the heading font: cache first, refresh in the background */
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req, {ignoreSearch:true}).then(hit => {
      const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')){ const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; }).catch(() => hit);
      return hit || net;
    }));
  }
});
