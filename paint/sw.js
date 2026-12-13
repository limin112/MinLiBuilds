/* 离线也能画：第一次打开时把所有文件存下来，以后先用存好的，同时在后台取新版本 */
const CACHE = 'my-paint-v1';
const FILES = [
  './',
  './style.css',
  './js/textures.js',
  './js/engine.js',
  './js/app.js',
  './fonts/kuaile.woff',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // 打开页面（不管是 ./ 还是 ./index.html）一律用存好的 ./，避免网站的跳转让离线缓存出错
  const key = req.mode === 'navigate' ? './' : req;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(key, { ignoreSearch: true });
      const fresh = fetch(key)
        .then((res) => {
          if (res.ok && !res.redirected) c.put(key, res.clone());
          return res;
        })
        .catch(() => hit);
      if (hit) {
        e.waitUntil(fresh);
        return hit;
      }
      return fresh;
    })
  );
});
