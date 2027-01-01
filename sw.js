// Önce internetten al; bağlantı yoksa son kaydedilen dosyayı kullan.
const C='taraftarium-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}
    return r;
  }).catch(()=>caches.match(e.request)));
});
