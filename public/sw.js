// Version 1.14.0
importScripts('version.js');
// Hält die App-Dateien für den Offline-Start bereit. Die Listen selbst speichert Firebase offline.
const C='meine-listen-'+self.APP_VERSION;
const FILES=['./','index.html','version.js','rezepte.js','app.js','firebase-config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/logo.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Erst Netz (immer die neueste Version), bei fehlender Verbindung aus dem Speicher
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
