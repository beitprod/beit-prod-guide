const CACHE='bp-guide-v25';
const CORE=['./','index.html','manifest.webmanifest','assets/fonts.css','assets/icon-192.png','assets/icon-512.png','assets/icon-180.png','heliotrope/','heliotrope/index.html','film/','film/index.html','eras/','eras/index.html','colour/','meter/','brief/','lens/','posters/','condition/','dubai/','hang/','rugs/','light/','care/','assets/app.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const fresh=e.request.mode==='navigate'||/\.(html|css|js|webmanifest)$|\/$/.test(new URL(e.request.url).pathname);
  e.respondWith(fetch(e.request,fresh?{cache:'no-cache'}:{}).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
