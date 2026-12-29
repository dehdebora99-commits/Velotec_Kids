const C='velotec-jardim-v7';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('velotec-jardim-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){let clone=r.clone();caches.open(C).then(c=>c.put('./index.html',clone)).catch(()=>{});}return r}).catch(()=>caches.match('./index.html')));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{let c=cs.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow('./index.html')}));});
