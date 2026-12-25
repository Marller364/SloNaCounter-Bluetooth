const CACHE='slona-ble-viewer-r49';
const root=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(root))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('slona-ble-viewer-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.mode!=='navigate')return;
 const u=new URL(e.request.url);if(u.href!==root&&u.href!==root+'index.html')return;
 e.respondWith(fetch(e.request).then(async r=>{if(!r.ok)throw Error('Viewer unavailable');const c=await caches.open(CACHE);await c.put(root,r.clone());return r}).catch(()=>caches.match(root).then(r=>r||Response.error())));
});



