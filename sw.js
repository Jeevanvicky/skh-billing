// SKH Billing offline cache. Change VERSION when the app files change.
const VERSION='skh-v2';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  // Firebase traffic goes straight to the network (Firestore keeps its own offline copy)
  if(/googleapis\.com$/.test(u.hostname)&&!/fonts\.googleapis\.com$/.test(u.hostname))return;
  if(u.hostname.endsWith('firebaseio.com')||u.pathname.includes('/google.firestore'))return;
  // the app page: network first so updates arrive, cache when offline
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put('./index.html',c));return r}).catch(()=>caches.match('./index.html')));return}
  // everything else (icons, fonts, Firebase SDK files): cache first
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r})))});
