const id = "five-more-b14be790f8d1de";
const files = ["./","./play.html","./manifest.webmanifest","./icon192.png","./icon512.png","./apple.png","./credits.txt","./assets/canopy-k-mHOsOK.webp","./assets/cover-BrmwAZy_.webp","./assets/films-BAF4vbEI.webp","./assets/furniture-DGFZ_v16.webp","./assets/icons-CMdOS8bd.webp","./assets/index-DUuSMtIK.js","./assets/items-4mWnU1uW.webp","./assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","./assets/manrope-extra-wght-normal-3zZWPSWo.woff2","./assets/manrope-greek-wght-normal-v5EedjdI.woff2","./assets/manrope-latin-ext-wght-normal-pZew50i2.woff2","./assets/manrope-latin-wght-normal-DJf-PKTH.woff2","./assets/manrope-vietnamese-wght-normal-DbIfQeFN.woff2","./assets/pins0-Dp0N7lbt.webp","./assets/pins1-DFAplK_2.webp","./assets/pins2-C9QDS-As.webp","./assets/pins3-CgHaVyFc.webp","./assets/plaques-B3dlKVye.webp","./assets/scenes-CnhuEqFF.webp","./assets/stickers-NMiFq3Pr.webp","./assets/style-BfX8YJ5q.css","./assets/trees-GIdomv_i.webp","./assets/visions-DM9NzIxj.webp"];
const scope = self.registration.scope;
const local = (key) => new URL(key, scope).href;
const index = local("./index.html");
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(id);
      // Fingerprinted assets are immutable. Reuse the first visit's network cache.
      await cache.addAll(
        files.map(
          (key) =>
            new Request(local(key), {
              cache: key.startsWith("./assets/") ? "force-cache" : "reload",
            }),
        ),
      );
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("five-more-") && k !== id)
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(scope)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(id);
      const target = req.url.split("?")[0] === index ? scope : req;
      return (
        (await cache.match(target, { ignoreSearch: true, ignoreVary: true })) ||
        fetch(req)
      );
    })(),
  );
});
