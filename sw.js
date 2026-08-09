/* 紫微斗数排盘 PWA · Service Worker
   缓存策略：安装时预缓存全部静态资源；运行时 cache-first（离线可用），
   有网络时后台更新缓存。改动文件后把 CACHE_VERSION 加一即可让用户端更新。*/
const CACHE_VERSION = "ziwei-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable.png"
];

self.addEventListener("install", (e)=>{
  e.waitUntil(
    caches.open(CACHE_VERSION).then(c=> c.addAll(ASSETS)).then(()=> self.skipWaiting())
  );
});

self.addEventListener("activate", (e)=>{
  e.waitUntil(
    caches.keys().then(keys=>
      Promise.all(keys.filter(k=> k!==CACHE_VERSION).map(k=> caches.delete(k)))
    ).then(()=> self.clients.claim())
  );
});

self.addEventListener("fetch", (e)=>{
  if(e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(cached=>{
      const network = fetch(e.request).then(resp=>{
        if(resp && resp.status === 200 && resp.type === "basic"){
          const copy = resp.clone();
          caches.open(CACHE_VERSION).then(c=> c.put(e.request, copy));
        }
        return resp;
      }).catch(()=> cached);
      return cached || network;
    })
  );
});
