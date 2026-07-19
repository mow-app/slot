const CACHE_NAME = 'vip-slot-v2';
// オフライン時に必要となるファイルをすべてリストアップ
const ASSETS = [
  'index.html',
  'manifest.json',
  'back.png',
  'icon.png'
];

// インストール時にファイルをスマホ本体にキャッシュ
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// 古いキャッシュを削除
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// オフライン時はキャッシュからファイルを返す（ネットワークが繋がっていなくても起動する）
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});