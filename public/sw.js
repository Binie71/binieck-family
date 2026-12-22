// Version 1.15.0
importScripts('version.js');
// Schnellstart: App-Dateien kommen sofort aus dem Speicher des Handys.
// Neue Versionen lädt der Service Worker im Hintergrund – dann erscheint „Neue Version verfügbar“.
const C='meine-listen-'+self.APP_VERSION, SDK='firebase-sdk-12.14.0';
const FILES=['./','index.html','version.js','rezepte.js','app.js','firebase-config.js','manifest.webmanifest',
  'icons/icon-192.png','icons/icon-512.png','icons/logo.svg','fonts/manrope-400.woff2','fonts/manrope-600.woff2','fonts/manrope-800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==SDK).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // Firebase-Bausteine (feste Version, ändern sich nie): einmal laden, dann aus dem Speicher
  if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')){
    e.respondWith(caches.open(SDK).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  if(u.origin!==location.origin)return;
  // Eigene Dateien: zuerst aus dem Speicher, sonst aus dem Netz
  e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&!u.pathname.endsWith('sw.js'))c.put(r,res.clone());return res})
    .catch(()=>r.mode==='navigate'?c.match('index.html'):Response.error()))));
});
