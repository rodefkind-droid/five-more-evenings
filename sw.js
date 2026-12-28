const revision = "08c7b06627b110";
const attemptId = new URL(self.location.href).searchParams.get("retry");
const id = "five-more-" + revision + (attemptId ? "-" + attemptId : "");
const files = ["./","./play.html","./mill.html","./night.html","./guests.html","./skeb.html","./manifest.webmanifest","./icon192.png","./icon512.png","./apple.png","./credits.txt","./assets/actors--SaeE_eJ.js","./assets/bus-0k92-aEY.mp3","./assets/canopy-k-mHOsOK.webp","./assets/cover-BrmwAZy_.webp","./assets/details-DgmeVBQa.mp3","./assets/films-BAF4vbEI.webp","./assets/frost-CSjAb6J1.webp","./assets/furn-BRUdPA3B.webp","./assets/furniture-DGFZ_v16.webp","./assets/gear-DL6dqR1-.mp3","./assets/goods0-CqpWrG0N.webp","./assets/goods1-CRvIESB0.webp","./assets/goods2-CdtWVIRR.webp","./assets/goods3-CTVRxjbg.webp","./assets/goods4-B3V5SEtP.webp","./assets/goods5-e69YL30z.webp","./assets/goods6-BdV-jsoO.webp","./assets/goods7-gHu5IGzY.webp","./assets/goods8-PL7Ms7sd.webp","./assets/goods9-BatuzBTf.webp","./assets/guests-I0smF_-d.mp3","./assets/hands-BlXlzmCx.mp3","./assets/houseTales-CITE0-05.webp","./assets/icons-CMdOS8bd.webp","./assets/index-CjEg_C0c.js","./assets/inserts-CtxloFMc.webp","./assets/items-4mWnU1uW.webp","./assets/kitchen-DJKReyce.mp3","./assets/knock-UPJ5CxTT.webp","./assets/lights-BnOsHRxA.mp3","./assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","./assets/manrope-extra-wght-normal-3zZWPSWo.woff2","./assets/manrope-latin-wght-normal-DJf-PKTH.woff2","./assets/note0-CLI3g6k3.mp3","./assets/note1-BSkzX_dH.mp3","./assets/note2-C8OmVMcL.mp3","./assets/note3-DL6wF1Yu.mp3","./assets/note4-Tt-8G5x-.mp3","./assets/note5-IGEM7TpR.mp3","./assets/note6-Db0H7oI2.mp3","./assets/note7-DuNnmPf0.mp3","./assets/note8-BAtxDyRH.mp3","./assets/note9-B4mhUuRL.mp3","./assets/noteextra01-Bv5rLxTq.mp3","./assets/noteextra02-se-Q83QH.mp3","./assets/noteextra03-rpYLRppB.mp3","./assets/noteextra04-fG4gpsdm.mp3","./assets/noteextra05-BBwPzvqE.mp3","./assets/noteextra06-BwigjDU6.mp3","./assets/noteextra07-BxHE9w8w.mp3","./assets/noteextra08-y664JcIn.mp3","./assets/noteextra09-0Gt0cbeR.mp3","./assets/noteextra10-BHLBHwB-.mp3","./assets/noteextra11-BgdlzrBA.mp3","./assets/noteextra12-CsFMRPtZ.mp3","./assets/noteextra13-DcxjJ2yf.mp3","./assets/noteextra14-SalZ2QKg.mp3","./assets/noteextra15-Ccu8-7sp.mp3","./assets/noteextra16-9v4neW4n.mp3","./assets/notemail-BDPk6tzJ.mp3","./assets/noten01-DviwJtmG.mp3","./assets/noten02-ClVOL9fz.mp3","./assets/noten03-Dm6QhYEH.mp3","./assets/noten04-_ztO9pWY.mp3","./assets/noten05-BtwPGt22.mp3","./assets/noten06-DUkSiEE9.mp3","./assets/noten07-UZLzKvGc.mp3","./assets/noten08-CI3_wJ23.mp3","./assets/noten09-CjFIGrkQ.mp3","./assets/noten10-Drlra0FB.mp3","./assets/noten11-PjDCudQu.mp3","./assets/noten12-Dusf4mr-.mp3","./assets/noten13-CVckUaZL.mp3","./assets/noten14-CUF1grpO.mp3","./assets/noten15-zge3Wm38.mp3","./assets/noten16-BlRmOCG1.mp3","./assets/noten17-sINT1rgw.mp3","./assets/noten18-D7eR3kWf.mp3","./assets/noten19-OoDiOyFg.mp3","./assets/noten20-CWgaH_9W.mp3","./assets/noten21-nFrOVco-.mp3","./assets/noten22-S6iNhhaK.mp3","./assets/noten23-kNj3y-kk.mp3","./assets/noten24-BG-BUULR.mp3","./assets/noten25-CKoZVqKv.mp3","./assets/noten26-5SrPKSxp.mp3","./assets/noten27-Y_BV4f-d.mp3","./assets/noten28-VCFO8y8B.mp3","./assets/noten29-g5xK5VxX.mp3","./assets/noten30-Blx8GEK6.mp3","./assets/noten31-1kc-I5lA.mp3","./assets/noten32-D03siTKN.mp3","./assets/noten33-B2YyVegV.mp3","./assets/noten34-CsTM1oPt.mp3","./assets/noten35-AZrVKORm.mp3","./assets/noten36-C6opgBE1.mp3","./assets/noten37-f2ZaAo8S.mp3","./assets/noten38-BCZDStN0.mp3","./assets/noten39-CTm8iUcx.mp3","./assets/noten40-0c0b-d5S.mp3","./assets/noten41-35RNNs3c.mp3","./assets/noten42-ZxnU_-to.mp3","./assets/noten43-BniV3ZiP.mp3","./assets/noten44-Cev1uF-0.mp3","./assets/noten45-Bkbx5yKX.mp3","./assets/noten46-3g-q-BPv.mp3","./assets/noten47-BtGJUgtG.mp3","./assets/noten48-DCQRjcME.mp3","./assets/noten49-C7BX7toz.mp3","./assets/noten50-aC0XkMwo.mp3","./assets/noteny1-DCp32ibs.mp3","./assets/noteny2-CbwDXoyS.mp3","./assets/noteny3-BbguA7Vc.mp3","./assets/pins0-Dp0N7lbt.webp","./assets/pins1-DFAplK_2.webp","./assets/pins10-zrbZRQ2R.webp","./assets/pins11-BaLIW8nG.webp","./assets/pins2-C9QDS-As.webp","./assets/pins3-CgHaVyFc.webp","./assets/pins4-0rTYiFh_.webp","./assets/pins5-DHws-Kd_.webp","./assets/pins6-C_AnrtDh.webp","./assets/pins7-B-rCzXMR.webp","./assets/pins8-DkxporcW.webp","./assets/pins9-CdzIitUK.webp","./assets/plaques-B3dlKVye.webp","./assets/room-DPao1h2n.mp3","./assets/sanya-CFFmdxz0.svg","./assets/scenes-CnhuEqFF.webp","./assets/script-DL8ObmyO.js","./assets/stickers-NMiFq3Pr.webp","./assets/stories-DG9WNI5o.webp","./assets/style-BsfaEEyu.css","./assets/trees-GIdomv_i.webp","./assets/two-I4QTUuKP.svg","./assets/visions-DM9NzIxj.webp","./assets/webgl-CM7X1OHX.js","./assets/winter-Qkv6099r.js","./assets/world-DcJ29Zcj.mp3"];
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
      if (key === "./" || key.endsWith(".html")) {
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
      let lastReport = 0;
      async function load() {
        while (!stopped && next < files.length) {
          const key = files[next++];
          await store(cache, key);
          if (stopped) return;
          completed++;
          // One progress notification can represent several local cache hits.
          const now = Date.now();
          if (completed < files.length && now - lastReport < 110) continue;
          lastReport = now;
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
      await tell({ status: "ready" }).catch(() => {});
    })(),
  );
});
// A conversation may need an old fingerprinted MP3 after another tab has
// accepted a release. Only retire previous caches when all open pages are
// running this build. After worker suspension, wait for fresh confirmations.
const informed = new Set();
async function retire() {
  const keys = (await caches.keys()).filter(
    (name) => name.startsWith("five-more-") && name !== id,
  );
  if (!keys.length) return;
  const tabs = (
    await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true,
    })
  ).filter((tab) => tab.url.startsWith(scope));
  if (!tabs.length || tabs.some((tab) => !informed.has(tab.id))) return;
  if (self.registration.installing || self.registration.waiting) return;
  await Promise.all(keys.map((name) => caches.delete(name)));
}
self.addEventListener("message", (event) => {
  if (
    (event.data?.type !== "room-status" &&
      !(
        event.data?.type === "room-confirm" && event.data.build === revision
      )) ||
    !event.source?.url?.startsWith(scope)
  )
    return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(id);
      const completed = await available(cache);
      if (completed === files.length && event.data.build === revision) {
        informed.add(event.source.id);
        await retire().catch(() => {});
      }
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
      const current = await cache.match(target, options);
      if (current) return current;
      if (req.url.startsWith(local("./assets/"))) {
        const previous = await caches.match(req, options);
        if (previous) return previous;
      }
      return fetch(req);
    })(),
  );
});
