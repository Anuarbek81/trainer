// сначала сеть (чтобы приходили обновления), без сети — из кэша
const C='trainer-v4',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>new URL(e.request.url).origin===location.origin&&e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request))));
