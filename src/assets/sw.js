const CACHE_NAME = "foundercode-v3";

const PRECACHE_URLS = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/contact",
  "/careers",
  "/gallery",
  "/experts",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  const isImage =
    event.request.destination === "image" ||
    url.pathname.startsWith("/_next/image") ||
    /\.(png|jpe?g|svg|webp|avif|gif|ico)$/i.test(url.pathname);

  if (isImage) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        // Use no-cors for cross-origin image requests (Vercel CDN)
        const fetchRequest = new Request(event.request, { mode: "no-cors" });
        return fetch(fetchRequest)
          .then((response) => {
            if (!response || (response.status !== 0 && response.status !== 200)) return response;
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            return response;
          })
          .catch(() => caches.match(event.request));
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
