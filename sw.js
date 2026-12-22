const CACHE = "antono-macos-v3";
const ASSETS = [
  "./",
  "index.html",
  "cv.html",
  "offline.html",
  "manifest.webmanifest",
  "assets/css/desktop.css?v=20251223-v3",
  "assets/css/apps.css?v=20251223-v3",
  "assets/css/mobile.css?v=20251223-v3",
  "assets/css/themes/macos.css?v=20251223-v3",
  "assets/css/core/portfolio.css?v=20251223-v3",
  "assets/css/cv.css",
  "assets/js/themes/macos.js?v=20251223-v3",
  "assets/js/core/data.js?v=20251223-v3",
  "assets/js/core/main.js?v=20251223-v3",
  "assets/js/core/portfolio.js?v=20251223-v3",
  "assets/js/core/cv.js",
  "assets/js/apps.js?v=20251223-v3",
  "assets/js/os.js?v=20251223-v3",
  "assets/img/avatar.jpg",
  "assets/img/favicon-64.png?v=20251223-v3",
  "assets/img/favicon-180.png?v=20251223-v3",
  "assets/img/icon-192.png",
  "assets/img/icon-512.png",
  "assets/img/og-cover.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && new URL(request.url).origin === location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match("offline.html"));
    })
  );
});
