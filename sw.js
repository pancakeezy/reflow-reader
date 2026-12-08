// Offline: precache every app file, serve cache-first. The cloud build rewrites FILES with the full list (pdf.js, fonts, icons).
// Voice code from jsDelivr is cached at runtime (rr-rt). The model weights live in transformers.js's own cache and must never be deleted here.
// Also adds COOP/COEP headers to our own files so the page becomes cross-origin isolated (lets the voice model use several CPU threads on GitHub Pages).
const C='rr-shell-v1';
const FILES=['./index.html','./manifest.json'];
const same=u=>u.startsWith(self.location.origin);
function iso(res){
  if(!res||res.type==='opaque'||res.status===0)return res;
  const h=new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');h.set('Cross-Origin-Resource-Policy','cross-origin');
  return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});
}
// cache:'reload' skips the browser's HTTP cache (GitHub Pages sends max-age=600), so an update never stores a stale page
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rr-shell-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||(r.cache==='only-if-cached'&&r.mode!=='same-origin'))return;
  const s=same(r.url);
  e.respondWith(caches.match(r,{ignoreSearch:s}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&/cdn\.jsdelivr\.net/.test(r.url)){const cp=res.clone();caches.open('rr-rt').then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())).then(res=>s?iso(res):res));
});
