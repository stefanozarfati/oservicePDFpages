const C='oservice-impaginatore-v4';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    caches.open(C).then(cache=>cache.match(e.request).then(cached=>{
      const net=fetch(e.request).then(resp=>{ if(resp&&resp.status===200) cache.put(e.request,resp.clone()); return resp; }).catch(()=>cached);
      return cached||net;   // stale-while-revalidate: cache subito, aggiorna in background
    }))
  );
});
