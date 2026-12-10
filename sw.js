var C="r12c-1.0.1",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){
 var r=e.request,rg=r.headers.get("range");
 if(r.url.indexOf("version.json")>=0)return; // toujours demandé au réseau (bouton MAJ)
 e.respondWith(caches.match(r.url).then(function(c){
  var p=c?Promise.resolve(c):fetch(rg?new Request(r.url):r).then(function(n){if(n.ok){var cp=n.clone();caches.open(C).then(function(x){x.put(r.url,cp)})}return n});
  return p.then(function(res){
   if(!rg||res.status!=200)return res;
   return res.blob().then(function(b){var m=/bytes=(\d+)-(\d*)/.exec(rg),s=+m[1],en=m[2]?+m[2]+1:b.size;
    return new Response(b.slice(s,en),{status:206,headers:{"Content-Type":res.headers.get("Content-Type")||"video/mp4","Content-Range":"bytes "+s+"-"+(en-1)+"/"+b.size}})})
  })}))});
