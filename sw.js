/* MIA: funcionamiento sin internet. Guarda la app en el teléfono; los datos del usuario nunca pasan por aquí. */
const VERSION = 'mia-sw-1';
const PROPIOS = ['./', 'index.html', 'manifest.json', 'mia-juegos.js', 'mia-ayuda.js', 'mia-actualizar.js', 'icon-192.png', 'icon-512.png', 'mia-apple-touch-icon-180.png', 'mia-logo-dorado.png',
  'logos/av-villas.png', 'logos/banco-agrario.png', 'logos/banco-de-bogota.png', 'logos/banco-de-occidente.png', 'logos/banco-popular.png', 'logos/bancolombia.png', 'logos/bbva.png', 'logos/caja-social.png', 'logos/colpatria.png', 'logos/daviplata.png', 'logos/davivienda.png', 'logos/falabella.png', 'logos/itau.png', 'logos/lulo.png', 'logos/nequi.png', 'logos/nu.png', 'logos/santander.png', 'logos/uala.png'];
const EXTERNOS = ['https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js', 'https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js', 'https://cdn.jsdelivr.net/npm/@babel/standalone/babel.min.js', 'https://cdn.tailwindcss.com'];
const HOSTS_EXTERNOS = ['cdn.jsdelivr.net', 'cdn.tailwindcss.com'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(PROPIOS.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await Promise.all(EXTERNOS.map((u) => fetch(u, { mode: 'no-cors' }).then((r) => c.put(u, r)).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

function conLimite(promesa, ms) { return new Promise((ok, no) => { const t = setTimeout(() => no(new Error('lento')), ms); promesa.then((r) => { clearTimeout(t); ok(r); }, (er) => { clearTimeout(t); no(er); }); }); }

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('version.json')) return; // siempre fresco
  if (url.origin === self.location.origin) {
    // Página y archivos propios: primero internet (para que las actualizaciones lleguen); sin internet o muy lento, la copia guardada
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      try {
        const r = await conLimite(fetch(req), 5000);
        if (r && r.ok) c.put(req.mode === 'navigate' ? 'index.html' : req, r.clone()).catch(() => {});
        return r;
      } catch (err) {
        const g = (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await c.match('index.html', { ignoreSearch: true }) : null);
        if (g) return g;
        return new Response('Sin conexión', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }
  if (HOSTS_EXTERNOS.includes(url.hostname)) {
    // Librerías: la copia guardada primero (no cambian), y se refresca por detrás
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const g = await c.match(req.url);
      const red = fetch(req.url, { mode: 'no-cors' }).then((r) => { c.put(req.url, r.clone()).catch(() => {}); return r; }).catch(() => null);
      if (g) { e.waitUntil(red); return g; }
      return (await red) || new Response('', { status: 503 });
    })());
  }
});
