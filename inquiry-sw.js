'use strict';
// No caching of private pages, attachments or login state.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function windowsForInbox(){
 const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 return list.filter(w=>w.url.startsWith(self.registration.scope)&&w.frameType==='top-level');
}
self.addEventListener('push',event=>{
 event.waitUntil(Promise.all([
  self.registration.showNotification('김포고 수강신청 · 문의 채팅',{
   body:'새로운 문의 메시지가 도착했습니다.',lang:'ko',tag:'gimpo-inquiry',renotify:true,
   icon:new URL('inquiry-192.png',self.registration.scope).href
  }),
  windowsForInbox().then(list=>list.forEach(w=>w.postMessage('inquiry130')))
 ]));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const list=await windowsForInbox();
  const app=list.find(w=>w.focused)||list[0];
  if(app){await app.focus();app.postMessage('open-inquiry130');return;}
  await self.clients.openWindow(new URL('#inquiry',self.registration.scope).href);
 })());
});
