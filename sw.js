// Holt immer zuerst die neueste Fassung aus dem Netz und nutzt offline die gespeicherte.
// Nach Änderungen an der App muss hier nichts angepasst werden.
const CACHE = "kapsel";
const DATEIEN = ["./", "style.css", "challenges.js", "halten.js", "timer.js", "app.js", "manifest.webmanifest", "bilder/hintergrund.jpg", "schrift/gidole.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const netz = fetch(e.request, { cache: "no-cache" }).then(async (antwort) => {
    if (antwort.ok) {
      const kopie = antwort.clone();
      await (await caches.open(CACHE)).put(e.request, kopie);
    }
    return antwort;
  });
  e.waitUntil(netz.catch(() => {}));
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const gespeichert = await cache.match(e.request, { ignoreSearch: true })
      || (e.request.mode === "navigate" ? await cache.match("./") : undefined);
    if (!gespeichert) return netz;
    // Bei sehr schlechtem Empfang nach 3 Sekunden die gespeicherte Fassung nehmen
    const warten = new Promise((r) => setTimeout(r, 3000, gespeichert));
    return Promise.race([netz.catch(() => gespeichert), warten]);
  })());
});
