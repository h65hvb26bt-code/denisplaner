self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:'Страна Вопросов',body:e.data?e.data.text():''}}
  const icon=self.registration.scope+'icon-192.png';
  const bump=caches.open('nb').then(c=>c.match('/nb-count').then(r=>r?r.text():'0').then(t=>{const n=(+t||0)+1;c.put('/nb-count',new Response(String(n)));if(self.navigator&&self.navigator.setAppBadge)return self.navigator.setAppBadge(n)})).catch(()=>{});
  e.waitUntil(bump.then(()=>self.registration.showNotification(d.title||'Напоминание',{body:d.body||'',icon,badge:icon,tag:d.tag||undefined,data:{url:d.url||self.registration.scope}})))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&'focus' in c)return c.focus()}return self.clients.openWindow(url)}))});
