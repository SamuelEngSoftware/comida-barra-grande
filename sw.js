// Internet primeiro; sem sinal, usa a última cópia da página.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('comida-v1').then(c=>c.addAll(['./','manifest.webmanifest','icone-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open('comida-v1');
    try{const r=await fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache'}):e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}
    catch(x){return await c.match(e.request)||(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}
  })());
});
