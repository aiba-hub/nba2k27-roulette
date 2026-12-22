// 本体を保存し、オフラインでも起動できるようにする
const CACHE='roulette-bd77799378';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('roulette-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  // 選手の写真など外部サイトの通信には関与しない
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // 画面は最新版を優先し、つながらなければ保存版を使う
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
