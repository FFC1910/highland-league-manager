/* Offline play. The game itself is always fetched fresh when there is a signal, so updates arrive by themselves. */
const V='hlm-08dfd7c5ed',FILES=["./", "manifest.webmanifest", "archivo.woff2", "archivo-ext.woff2", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('hlm-')&&n!==V)||n.startsWith('hlm3-')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=()=>c.match('./');try{const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});net.catch(()=>{});return await Promise.race([net,new Promise((_,n)=>setTimeout(n,4000,'slow'))])}catch{return(await old())||Response.error()}})());return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
