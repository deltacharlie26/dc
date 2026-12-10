const C="bc-brochure-0daf1252",F=['./', 'index.html', 'favicon.ico', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'page1.jpg', 'page2.jpg', 'page3.jpg', 'page4.jpg', 'page5.jpg'];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("bc-brochure-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
