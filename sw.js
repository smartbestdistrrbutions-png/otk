// OTK ilovasi: internetsiz ochilishi uchun fayllarni planshetda saqlaydi
const V='otk-v11',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const page=r.mode==='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname);
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const up=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});
  // sahifa: internet bo'lsa yangisi (3 soniyagacha kutadi), bo'lmasa saqlangani; boshqa fayllar: avval saqlangani
  if(page&&hit)return Promise.race([up,new Promise(ok=>setTimeout(()=>ok(hit),3000))]).catch(()=>hit);
  return hit||up.catch(()=>hit)}))});
