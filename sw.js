const revision = "8264083f3f83b3";
const attemptId = new URL(self.location.href).searchParams.get("retry");
const id = "five-more-" + revision + (attemptId ? "-" + attemptId : "");
const files = ["./","./play.html","./night.html","./manifest.webmanifest","./icon192.png","./icon512.png","./apple.png","./credits.txt","./assets/bus-0k92-aEY.mp3","./assets/canopy-k-mHOsOK.webp","./assets/cover-BrmwAZy_.webp","./assets/details-DgmeVBQa.mp3","./assets/films-BAF4vbEI.webp","./assets/furn-BRUdPA3B.webp","./assets/furniture-DGFZ_v16.webp","./assets/gear-DL6dqR1-.mp3","./assets/goods0-CqpWrG0N.webp","./assets/goods1-CRvIESB0.webp","./assets/goods2-CdtWVIRR.webp","./assets/goods3-CTVRxjbg.webp","./assets/goods4-B3V5SEtP.webp","./assets/goods5-e69YL30z.webp","./assets/goods6-BdV-jsoO.webp","./assets/goods7-gHu5IGzY.webp","./assets/goods8-PL7Ms7sd.webp","./assets/goods9-BatuzBTf.webp","./assets/hands-BlXlzmCx.mp3","./assets/icons-CMdOS8bd.webp","./assets/index-i4LAs5lw.js","./assets/items-4mWnU1uW.webp","./assets/kitchen-DJKReyce.mp3","./assets/lights-BnOsHRxA.mp3","./assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","./assets/manrope-extra-wght-normal-3zZWPSWo.woff2","./assets/manrope-latin-wght-normal-DJf-PKTH.woff2","./assets/note0-DSUK1ceP.mp3","./assets/note1-DZqaXotX.mp3","./assets/note2-CqlazyIm.mp3","./assets/note3-ClBSGc3m.mp3","./assets/note4-CvKscaJ4.mp3","./assets/note5-CURX8nND.mp3","./assets/note6-DNRfW5rz.mp3","./assets/note7-ilmgLzOr.mp3","./assets/note8-2VppWFRN.mp3","./assets/note9-1g7RlRs9.mp3","./assets/notemail-DHhyUwoH.mp3","./assets/pins0-Dp0N7lbt.webp","./assets/pins1-DFAplK_2.webp","./assets/pins2-C9QDS-As.webp","./assets/pins3-CgHaVyFc.webp","./assets/pins4-0rTYiFh_.webp","./assets/pins5-DHws-Kd_.webp","./assets/pins6-C_AnrtDh.webp","./assets/pins7-B-rCzXMR.webp","./assets/plaques-B3dlKVye.webp","./assets/room-DPao1h2n.mp3","./assets/sanya-CFFmdxz0.svg","./assets/scenes-CnhuEqFF.webp","./assets/stickers-NMiFq3Pr.webp","./assets/stories-DG9WNI5o.webp","./assets/style-C9M-J1h9.css","./assets/trees-GIdomv_i.webp","./assets/visions-DM9NzIxj.webp","./assets/webgl-B4Kx3RbZ.js","./assets/world-DcJ29Zcj.mp3"];
const scope = self.registration.scope;
const local = (key) => new URL(key, scope).href;
const index = local("./index.html");
const options = { ignoreSearch: true, ignoreVary: true };
const tell = async (message) => {
  const tabs = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });
  for (const tab of tabs)
    if (tab.url.startsWith(scope))
      tab.postMessage({ room: revision, ...message });
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function store(cache, key) {
  const asset = key.startsWith("./assets/");
  const target = local(key);
  // Reuse the completed part of an interrupted download.
  if ((await cache.match(target, options))?.ok) return;
  if (asset) {
    // A previous release can share only fingerprinted content.
    const reusable = await caches.match(target, options);
    if (reusable?.ok) {
      await cache.put(target, reusable);
      return;
    }
  }
  for (let pass = 0; pass < 3; pass++) {
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 85000);
    try {
      const url = new URL(target);
      // Reload the canonical entry first. WebKit may serve a previously
      // visited document straight from memory even after a worker upgrade.
      // A versioned fallback is useful only if the first response was stale.
      if (pass) url.searchParams.set("v", revision);
      const response = await fetch(url, {
        signal: abort.signal,
        cache: asset && !pass ? "force-cache" : "reload",
      });
      if (response.status !== 200)
        throw Error("HTTP " + response.status + " " + key);
      if (key === "./" || key === "./play.html" || key === "./night.html") {
        const content = await response.clone().text();
        if (!content.includes('name="release" content="' + revision + '"'))
          throw Error("Page has not updated yet");
      }
      await cache.put(target, response);
      return;
    } catch (e) {
      if (pass === 2) throw e;
      await sleep(650 * (pass + 1));
    } finally {
      clearTimeout(timeout);
    }
  }
}
// Query the exact responses the offline route will use. On WebKit a key
// enumeration can omit records from earlier workers with a Vary header.
async function available(cache) {
  const hits = await Promise.all(
    files.map(async (key) =>
      Boolean((await cache.match(local(key), options))?.ok),
    ),
  );
  return hits.filter(Boolean).length;
}
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(id);
      let completed = 0;
      let next = 0;
      let stopped = false;
      async function load() {
        while (!stopped && next < files.length) {
          const key = files[next++];
          await store(cache, key);
          if (stopped) return;
          completed++;
          await tell({
            status: "saving",
            completed,
            total: files.length,
          }).catch(() => {});
        }
      }
      try {
        // Leave the previous worker in control until all resources are readable.
        await Promise.all([load(), load(), load(), load()]);
        const stored = await available(cache);
        if (stored !== files.length) throw Error("Incomplete game cache");
        await self.skipWaiting();
      } catch (e) {
        stopped = true;
        await tell({ status: "failed" }).catch(() => {});
        throw e;
      }
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("five-more-") && k !== id)
          .map((k) => caches.delete(k)),
      );
      await tell({ status: "ready" }).catch(() => {});
    })(),
  );
});
self.addEventListener("message", (event) => {
  if (
    event.data?.type !== "room-status" ||
    !event.source?.url?.startsWith(scope)
  )
    return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(id);
      const completed = await available(cache);
      event.source.postMessage({
        room: revision,
        status: completed === files.length ? "ready" : "failed",
        completed,
        total: files.length,
      });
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
      return (await cache.match(target, options)) || fetch(req);
    })(),
  );
});
