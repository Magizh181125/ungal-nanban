/* Ungal Nanban: open from the phone's saved copy, refresh it in the background */
var C='un-app-1',CDN=/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com)$/;
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(['./','index.html','manifest.webmanifest'].map(function(u){return fetch(u,{cache:'reload'}).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var q=e.request,u=new URL(q.url),same=u.origin===location.origin;
 if(q.method!=='GET'||u.searchParams.has('uv')||!(same||CDN.test(u.hostname)))return;
 var key=same?u.origin+u.pathname:q;
 var net=fetch(q).then(function(r){if(r.ok||r.type==='opaque'){var copy=r.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(key,copy)}).catch(function(){}))}return r});
 e.waitUntil(net.catch(function(){}));
 e.respondWith(caches.open(C).then(function(c){return c.match(key).then(function(hit){return hit||net.catch(function(){if(q.mode==='navigate')return c.match('index.html');throw new Error('offline')})})}));
});

self.addEventListener('push',function(e){e.waitUntil(self.registration.showNotification('Ungal Nanban',{body:'⏰ நினைவூட்டல் நேரம் · Reminder time',tag:'un-rem',renotify:true,vibrate:[300,150,300]}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(function(l){return l.length?l[0].focus():clients.openWindow('./')}))});
