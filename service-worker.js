self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("scout-voleibol").then(cache => {
      return cache.addAll([
        "/scoutvolei1.html",
        "/manifest.json"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
