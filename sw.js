const PREFIX="tactical-8-";
const CACHE=PREFIX+"v3";
const ASSETS=["./","./index.html","./manifest.webmanifest","./apple-touch-icon.png","./icon-512.png"];
const URLS=new Set(ASSETS.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>name!==CACHE&&name.startsWith(PREFIX)).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET"||!URLS.has(request.url))return;
 event.respondWith(fetch(request).catch(async()=>{
  const cache=await caches.open(CACHE);
  return await cache.match(request)|| (request.mode==="navigate"?await cache.match("./index.html"):undefined)||Response.error();
 }));
});
