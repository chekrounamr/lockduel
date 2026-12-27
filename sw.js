// The page comes from the network when there is one, so updates show at once; the saved copy is for offline.
const C='vaultbreak-bc551b3408',SHELL=["./","manifest.webmanifest","fonts/big-shoulders-stencil-display-latin-600-normal.woff2","fonts/big-shoulders-stencil-display-latin-800-normal.woff2","fonts/barlow-latin-400-normal.woff2","fonts/barlow-latin-500-normal.woff2","fonts/barlow-latin-600-normal.woff2","fonts/jetbrains-mono-latin-500-normal.woff2","fonts/jetbrains-mono-latin-700-normal.woff2","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vaultbreak-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate')e.respondWith(fetch(q).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(q).then(r=>r||fetch(q)));
});
