// Ganti angka versi setiap kali file aplikasi diperbarui, supaya HP mengambil versi baru.
const CACHE = 'cincin-v15';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'lucide.min.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon.png',
  'icons/pipo-girang.png',
  'icons/fav-girang.png',
  'icons/pipo-sombong.png',
  'icons/fav-sombong.png',
  'icons/pipo-senang.png',
  'icons/fav-senang.png',
  'icons/pipo-kecewa.png',
  'icons/fav-kecewa.png',
  'icons/pipo-murung.png',
  'icons/fav-murung.png',
  'icons/pipo-sedih.png',
  'icons/fav-sedih.png',
  'icons/pipo-nangis.png',
  'icons/fav-nangis.png',
  'fonts/figtree-latin.woff2',
  'fonts/figtree-latin-ext.woff2',
  'fonts/fraunces-latin.woff2',
  'fonts/fraunces-latin-ext.woff2'
];

self.addEventListener('install', e => {
  // Simpan satu per satu; file yang belum ada di server tidak menggagalkan pemasangan.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Halaman: coba internet dulu supaya dapat versi terbaru. Kalau internet lambat (lebih dari 4 detik)
  // atau mati, pakai simpanan. Hanya respons yang berhasil (200) yang disimpan.
  if (req.mode === 'navigate') {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); }
      return res;
    });
    e.waitUntil(net.catch(() => null));
    e.respondWith(new Promise(resolve => {
      let done = false;
      const fallback = () => caches.match('index.html').then(hit => { if (hit && !done) { done = true; resolve(hit); } return hit; });
      const timer = setTimeout(fallback, 4000);
      net.then(res => {
        if (done) return;
        if (res.ok) { done = true; clearTimeout(timer); resolve(res); }
        else fallback().then(hit => { if (!hit && !done) { done = true; resolve(res); } });
      }).catch(() => {
        clearTimeout(timer);
        fallback().then(hit => { if (!hit && !done) { done = true; resolve(Response.error()); } });
      });
    }));
    return;
  }
  // File lain: pakai simpanan dulu. Kalau belum ada, ambil dari internet lalu simpan
  // (termasuk gambar hewan di icons/hewan dan file yang gagal disimpan saat pemasangan).
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) if ('focus' in c) return c.focus();
      return self.clients.openWindow('./');
    })
  );
});
