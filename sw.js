const V='fieldnotes-3.0.0';
const FILES=['./','index.html','styles.css','data.js','scenes.js','core.js','app.js','map.js','maplibre.js','maplibre-worker.js','maplibre.css','font-latin.woff2','font-vietnamese.woff2','pdf.js','pdf.worker.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('fieldnotes-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;
  try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return c.match('index.html');throw err}})())});
