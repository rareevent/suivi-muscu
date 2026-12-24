const V='suivi-v33',SHELL=['./','index.html','library.json','t2.jpg','h/pecs-bras.webp','h/pecs-triceps.webp','h/jambes.webp','h/dos.webp','h/legs.webp','h/pecs.webp','h/epaules.webp','h/bras.webp','h/full.webp','zxing.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('.mp4')){e.respondWith(vid(e.request,u.pathname));return}
  e.respondWith(fetch(e.request,e.request.mode==='navigate'||/(\.html|\.json|\/)$/.test(u.pathname)?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});

/* vidéos : gardées après la première lecture, servies par morceaux (Safari les demande ainsi) */
async function vid(req,k){const c=await caches.open(V);let r=await c.match(k);
  if(!r){r=await fetch(k);if(r.status!==200)return r;await c.put(k,r.clone())}
  const g=req.headers.get('range');if(!g)return r;
  const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(g),s=m?+m[1]:0,n=Math.min(m&&m[2]?+m[2]:b.byteLength-1,b.byteLength-1);
  return new Response(b.slice(s,n+1),{status:206,headers:{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(n-s+1),'Content-Range':`bytes ${s}-${n}/${b.byteLength}`}})}
