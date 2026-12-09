/* Service worker MV Nautilus.
   Tujuannya satu: layar pameran tetap jalan walau internet putus.
   - Halaman (HTML): ambil dari internet dulu, kalau gagal pakai salinan tersimpan.
   - Gambar, font, model 3D: pakai salinan tersimpan, lalu diperbarui diam-diam di belakang.
   - Pustaka three.js dari CDN dan file video: disimpan sekali, tidak diunduh ulang.
   Kalau mengganti isi video, beri nama file baru (atau naikkan VERSI di bawah). */
var VERSI = 'mvn-2026-12-10';
var INTI = [
  './index.html', './manifest.webmanifest',
  './fonts/cg-500.woff2', './fonts/cg-600.woff2', './fonts/cg-400i.woff2', './fonts/manrope.woff2',
  './img/senja.jpg', './img/profil.jpg', './icons/icon.svg', './icons/favicon-32.png'
];
var CDN = /^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)\//;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(INTI); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function simpan(kunci, res) {
  if (res && (res.status === 200 || res.type === 'opaque')) {
    var salin = res.clone();
    caches.open(VERSI).then(function (c) { return c.put(kunci, salin); }).catch(function () {});
  }
  return res;
}

/* Video diputar per potongan (Range). Kalau file utuh sudah tersimpan, potong sendiri dari salinan. */
function potong(res, range) {
  return res.blob().then(function (b) {
    var m = /bytes=(\d*)-(\d*)/.exec(range) || [], n = b.size, s, t;
    if (m[1] === '' && m[2]) { s = Math.max(0, n - +m[2]); t = n - 1; }
    else { s = +(m[1] || 0); t = m[2] ? Math.min(+m[2], n - 1) : n - 1; }
    if (s >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
    return new Response(b.slice(s, t + 1), { status: 206, statusText: 'Partial Content', headers: {
      'Content-Type': res.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': 'bytes ' + s + '-' + t + '/' + n,
      'Content-Length': String(t - s + 1), 'Accept-Ranges': 'bytes' } });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url), sama = url.origin === self.location.origin;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) { return simpan('./index.html', r); }).catch(function () {
      return caches.match('./index.html');
    }));
    return;
  }

  if (sama && /\.mp4$/.test(url.pathname)) {
    var range = req.headers.get('range');
    e.respondWith(caches.match(req.url, { ignoreSearch: true }).then(function (hit) {
      if (!hit) return fetch(req);
      return range ? potong(hit, range) : hit;
    }));
    return;
  }

  if (CDN.test(req.url)) {
    e.respondWith(caches.match(req.url).then(function (hit) {
      return hit || fetch(req).then(function (r) { return simpan(req.url, r); });
    }));
    return;
  }

  if (sama) {
    var baru = fetch(req).then(function (r) { return simpan(req.url.split('?')[0], r); });
    e.waitUntil(baru.catch(function () {}));
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || baru; }));
  }
});

/* Mode pameran meminta semua bahan diunduh sekali di awal (berurutan, yang penting dulu).
   Kalau terputus di tengah, kunjungan berikutnya melanjutkan yang belum tersimpan. */
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type !== 'siapkan' || !d.urls) return;
  e.waitUntil(caches.open(VERSI).then(function (c) {
    return d.urls.reduce(function (p, u) {
      return p.then(function () {
        return c.match(u, { ignoreSearch: true }).then(function (hit) {
          if (hit) return;
          var lintas = CDN.test(u);
          return fetch(u, lintas ? { mode: 'cors', credentials: 'omit' } : {}).then(function (r) {
            if (r.ok) return c.put(u, r);
          }).catch(function () {});
        });
      });
    }, Promise.resolve()).then(function () {
      return self.clients.matchAll().then(function (cs) { cs.forEach(function (cl) { cl.postMessage({ type: 'siap' }); }); });
    });
  }));
});
