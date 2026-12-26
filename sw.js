self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('ada').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
