// Guarda o leitor do guia no celular depois da primeira abertura: o guia abre mesmo sem sinal.
var C='namare-guia-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.add('guia.html')}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!/guia\.html$/.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put('guia.html',cp)});return r;}).catch(function(){return caches.match('guia.html');}));
});
