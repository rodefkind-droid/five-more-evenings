
const id='five-more-'+"6bb10478c4f33d",files=["./","./index.html","./manifest.webmanifest","./icon192.png","./icon512.png","./apple.png","./credits.txt"]
self.addEventListener('install',e=>e.waitUntil(caches.open(id).then(c=>c.addAll(files.map(url=>new Request(new URL(url,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('five-more-')&&k!==id).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(id).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
})