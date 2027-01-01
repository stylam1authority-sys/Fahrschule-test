const CACHE='driver-v2';
const EIGEN=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const FREMD=["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css", "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js", "https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&display=swap", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(EIGEN);await Promise.allSettled(FREMD.map(u=>c.add(u)))}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('driver-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.searchParams.has('t')||u.hostname.endsWith('openstreetmap.org'))return;
 const merken=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k))}return r};
 if(u.origin===location.origin)e.respondWith(fetch(e.request).then(merken).catch(()=>caches.match(e.request,{ignoreSearch:true})));
 else e.respondWith(caches.match(e.request).then(t=>t||fetch(e.request).then(merken)));
});
