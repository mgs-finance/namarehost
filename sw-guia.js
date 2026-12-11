// Guarda o guia no celular depois da primeira abertura: abre mesmo sem sinal. Sempre tenta a versão nova primeiro.
var C='namare-guia-v2';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('namare-guia')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!/\/(guia\.html|g\/(index\.html)?|g\/[A-Za-z0-9]+\.json)$/.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(u.pathname,cp)});}return r;}).catch(function(){return caches.match(u.pathname);}));
});
