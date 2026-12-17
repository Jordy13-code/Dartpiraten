const C='dartpiraten-v18';
const CORE=['./','./index.html'];
const OPTIONAL=['./manifest.webmanifest?v=18','./apple-touch-icon.png?v=18','./dartpiraten-favicon.png?v=18','./dartpiraten-192.png?v=18','./dartpiraten-512.png?v=18','./tim-cheese.mp3?v=18'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);await Promise.allSettled(OPTIONAL.map(url=>c.add(url)))}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k.startsWith('dartpiraten-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())||Response.error()));
});
