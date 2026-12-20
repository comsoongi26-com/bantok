const base=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||req.mode!=='navigate'||req.url.split(/[?#]/)[0]!==base)return
 event.respondWith((async()=>{
 const cache=await caches.open('bantok-home-v1')
 try{const response=await fetch(req);if(response.ok)await cache.put(base,response.clone()).catch(()=>{});return response}
 catch(err){return await cache.match(base)||Response.error()}
 })())
})