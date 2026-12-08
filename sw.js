/* KmYa Conservación (antes PK-GEOLOC) · Service Worker
   SUBE LA VERSIÓN en cada publicación: kmya-cons-v1 → kmya-cons-v2...
   (y cambia también «cache» en perfil.js) */
const CACHE = 'kmya-cons-v2';

const CORE = [
  './', './index.html', './manifest.json', './perfil.js',
  './informes-core.js', './licencias-core.js', './licencias.json',
  './icon-192.png', './icon-512.png', './icon-maskable-192.png', './icon-maskable-512.png',
  './condiciones.html', './privacidad.html',
  './vendor/leaflet/leaflet.js', './vendor/leaflet/leaflet.css',
  './vendor/leaflet/images/marker-icon.png', './vendor/leaflet/images/marker-icon-2x.png',
  './vendor/leaflet/images/marker-shadow.png', './vendor/leaflet/images/layers.png', './vendor/leaflet/images/layers-2x.png',
  './fonts/barlow-latin-400-normal.woff2', './fonts/barlow-latin-500-normal.woff2', './fonts/barlow-latin-600-normal.woff2',
  './fonts/barlow-latin-700-normal.woff2', './fonts/barlow-latin-900-normal.woff2',
  './fonts/barlow-condensed-latin-500-normal.woff2', './fonts/barlow-condensed-latin-700-normal.woff2',
  './fonts/barlow-condensed-latin-900-normal.woff2',
  './fonts/roboto-mono-latin-400-normal.woff2', './fonts/roboto-mono-latin-600-normal.woff2'
];
// Grandes: se intentan guardar, pero si fallan no bloquean la instalación
const EXTRA = ['./datos_km.js', './senales_catalogo.js'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    for (const u of EXTRA) { try { await c.add(u); } catch (_) {} }
    await self.skipWaiting();
  })());
});

// Borra las cachés anteriores (también las de PK-GEOLOC). Los datos del usuario
// (IndexedDB y localStorage) NO están en estas cachés y no se tocan.
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Servicios externos (ArcGIS, satélite, OpenStreetMap, WhatsApp...): directo a red
  if (url.origin !== self.location.origin) return;

  // Páginas: red primero (siempre la última versión) y caché si no hay cobertura
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r && r.ok) { const c = await caches.open(CACHE); c.put('./index.html', r.clone()); }
        return r;
      } catch (_) {
        const c = await caches.open(CACHE);
        return (await c.match(req, { ignoreSearch: true })) || (await c.match('./index.html'));
      }
    })());
    return;
  }

  // Códigos de acceso: red primero (altas y bajas al momento) y caché sin cobertura
  if (url.pathname.endsWith('/licencias.json')) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await fetch(req, { cache: 'no-store' });
        if (r && r.ok) c.put('./licencias.json', r.clone());
        return r;
      } catch (_) {
        return (await c.match('./licencias.json')) || new Response('{}', { headers: { 'Content-Type': 'application/json' } });
      }
    })());
    return;
  }

  // Resto de archivos propios: caché primero, red como respaldo
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r && r.ok && r.type === 'basic') c.put(req, r.clone());
      return r;
    } catch (_) {
      return new Response('', { status: 503, statusText: 'Sin conexión' });
    }
  })());
});
