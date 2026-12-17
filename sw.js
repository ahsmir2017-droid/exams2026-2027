/* Service Worker — Sir. Ahmed Samir exams site
   غيّر رقم VERSION بعد أي تعديل عشان الطلاب ياخدوا النسخة الجديدة */
const VERSION = 'v2-2026-12-17';
const CACHE = 'exams-' + VERSION;
const ASSETS = [
  './', 'index.html', 'schedules.html', 'calendar.html', 'services.html', 'contact.html',
  'css/style.css', 'js/data.js', 'js/main.js',
  'images/poster.jpg', 'images/favicon.svg', 'images/icon-192.png', 'images/icon-512.png',
  'manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;

  // الصفحات والبيانات: من النت الأول (عشان التحديثات) ولو مفيش نت من الكاش
  if (req.mode === 'navigate' || /\.(html|js|css|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match('index.html')))
    );
    return;
  }
  // الصور والخطوط: من الكاش الأول
  e.respondWith(
    caches.match(req).then((r) => r || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }))
  );
});
