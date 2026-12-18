const CACHE="bancada-pwa-20261217-v3-launcher";
const SHELL=["/","/index.html","/manifest.webmanifest","/icon-192.png","/icon-512.png","/apple-touch-icon.png"];
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting()})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("bancada-pwa-")&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin)return;
 if(req.mode==="navigate"){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req,{cache:"no-cache"});if(response.ok&&response.headers.get("content-type")?.includes("text/html"))await cache.put("/",response.clone());return response}catch{return (await cache.match("/"))||Response.error()}})());return;
 }
 if(SHELL.includes(url.pathname)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response}catch{return (await cache.match(req))||Response.error()}})());
 }
});
