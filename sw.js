/* عامل خدمة بسيط: بيخلّي المتصفح يعرض «تثبيت». الشبكة الأول دايمًا، والنسخة المحفوظة
   بس لو مفيش نت خالص. أي نداء لجوجل (POST) مابيتلمسش ومابيتخزّنش، فالأسعار والحالة دايمًا لحظية. */
var C = 'rollsoury-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(Promise.all([self.clients.claim(),
    caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); })); })]));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== self.location.origin) return;   /* بس ملفات الصفحة نفسها */
  e.respondWith(fetch(r).then(function (res) {
    if (res && res.ok) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); }
    return res;
  }).catch(function () { return caches.match(r); }));
});
