self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(self.registration.showNotification(d.title||'Real Final League',{body:d.body||'',icon:'/icon-192.png',data:{tab:d.tab||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const tab=e.notification.data?.tab||'';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{if(c[0]){c[0].postMessage({tab});return c[0].focus()}return clients.openWindow('/'+(tab?'#'+tab:''))}))});
