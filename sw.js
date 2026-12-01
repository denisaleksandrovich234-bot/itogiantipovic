const C="itogi-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"].map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
const same=u.origin===location.origin,gs=u.hostname==="www.gstatic.com"&&u.pathname.startsWith("/firebasejs/");
if(!same&&!gs)return;
if(gs){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x})));return}
e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))))});
