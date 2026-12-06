const CACHE='salah-v5';
const ASSETS=['./','./index.html','./manifest.webmanifest','./hero-day.jpg','./hero-night.jpg','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{const key=r.mode==='navigate'?'./index.html':r;const hit=await c.match(key);
  const net=fetch(r).then(res=>{if(res.ok)c.put(key,res.clone());return res}).catch(()=>hit);return hit||net}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true})
 .then(l=>{for(const c of l)if('focus' in c)return c.focus();return self.clients.openWindow('./')}))});
