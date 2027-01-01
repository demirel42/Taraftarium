// Kayıtlı kopyayı hemen açar, yenisini arkada indirir (güncelleme sonraki açılışta görünür).
const C='taraftarium-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||u.startsWith('https://www.gstatic.com/firebasejs/')))return;
  const net=caches.open(C).then(c=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}));
  e.respondWith(caches.match(e.request).then(x=>x||net));
  e.waitUntil(net.catch(()=>{}));
});
