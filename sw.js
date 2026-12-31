const cacheName='loft-treningsapp-v9'
const files=['./','./index.html','./app.webmanifest','./style.css','./app.js','./motion.js','./splits.js','./program.js','./social.js','./coach.js','./data.js','./ui.js','./views.js','./home.js','./library.js','./anatomy.js','./mark.svg','./icon-192.png','./icon-512.png','./hero.jpg','./13.jpg','./1.jpg','./4.jpg','./manrope.ttf']
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'})))).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if((key.startsWith('loft-treningsapp-v')||(!location.hostname.endsWith('.github.io')&&key.startsWith('loft-v')))&&key!==cacheName)await caches.delete(key)
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin||new URL(req.url).pathname.includes('/api/'))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const cached=await cache.match(req,{ignoreSearch:true})
  return cached||fetch(req)
 })())
})
