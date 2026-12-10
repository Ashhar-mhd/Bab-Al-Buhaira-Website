// Bab Al Buhaira web app: pages always load fresh from the internet.
// Only the offline page is kept on the phone, for when there is no connection.
var CACHE = 'bab-offline-v1';
var OFFLINE = '/offline.html';
var FILES = [OFFLINE, '/assets/logo.png?v=20261109', '/assets/fav-192.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return; // CSS, images, etc. go straight to the internet
  e.respondWith(fetch(e.request).catch(function () { return caches.match(OFFLINE); }));
});
