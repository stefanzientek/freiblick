const C='freiblick-v49',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('freiblick-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Zuerst das Netz. Bei schlechtem Empfang nach 3,5 Sekunden die gespeicherte Fassung, das Netz holt im Hintergrund weiter */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),netz=fetch(q).then(async r=>{if(r.ok)await c.put(q,r.clone());return r});if(q.cache==='reload')return netz;const alt=await c.match(q,{ignoreSearch:true});if(!alt)return netz;e.waitUntil(netz.catch(()=>{}));return Promise.race([netz.catch(()=>alt),new Promise(r=>setTimeout(()=>r(alt),3500))])})())});
