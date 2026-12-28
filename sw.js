const O='https://mysite20261222.sitearchehost.online';
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.pathname.includes('影视.php')){e.respondWith(caches.open('m').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(O+u.pathname+u.search);if(r.ok&&u.searchParams.get('mode')==='play')c.put(e.request,r.clone());return r;}))}});
