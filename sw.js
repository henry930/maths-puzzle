/* Maths Puzzle Arcade service worker.
   Pages/scripts: network first (you always get the newest version when online), cached copy when offline.
   Voice audio (.mp3): cache first, so a lesson only downloads once.
   Test copies under /preview/ are never touched by the root worker. */
const SHELL='mp-shell-v1',AUDIO='mp-audio-v1';
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.addAll(['./','manifest.webmanifest','icons/icon-192.png'])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;                 // cloud database calls etc. go straight through
  const scope=new URL(self.registration.scope).pathname;
  if(u.pathname.startsWith(scope+'preview/')&&scope.indexOf('/preview/')<0)return;
  if(/\.mp3$/i.test(u.pathname)){
    e.respondWith(caches.open(AUDIO).then(c=>c.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n;}))));
    return;
  }
  e.respondWith(fetch(r).then(n=>{
    if(n.ok&&n.type==='basic'){const cp=n.clone();caches.open(SHELL).then(c=>c.put(r,cp));}
    return n;
  }).catch(()=>caches.match(r).then(h=>h||(r.mode==='navigate'?caches.match('./'):undefined)||Response.error())));
});
