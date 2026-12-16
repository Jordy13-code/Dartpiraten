const C='dartpiraten-v10';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/dartpiraten-32.png','./icons/dartpiraten-180.png','./icons/dartpiraten-192.png','./icons/dartpiraten-512.png','./icons/dartpiraten-logo.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k.startsWith('dartpiraten-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
