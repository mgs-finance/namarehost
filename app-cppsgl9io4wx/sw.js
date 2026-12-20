// Guarda o app no aparelho: abre sem internet depois da primeira vez. Sempre tenta a versão nova primeiro.
var C='namare-app-v1143';var A=['./','index.html','apple-touch-icon.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return r;}).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('index.html')});}));});
