// Rumbo · funciona sin internet. Al subir una versión nueva, cambia VERSION.
const VERSION = 'rumbo-2026-12-19';
const FONTS = 'rumbo-fuentes';
const SHELL = ['./', './index.html', './styles.css', './app.js', './mb.js', './engine.js', './content.js', './store.js', './util.js', './c-business.js', './c-economics.js', './c-mates.js', './c-ess.js', './c-lengua.js', './c-ingles.js', './semana.js', './progreso.js', './herramientas.js', './voz.js', './ics.js', './duolingo.js', './c-det.js', './cartel.js', './semana.css', './progreso.css', './herramientas.css', './duolingo.css', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; })));
    return;
  }
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(r => r || fetch(req))); return; }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
