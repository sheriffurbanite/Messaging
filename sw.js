self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
// tapping a notification opens the app at that chat
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const name = e.notification.tag;
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(async list => {
    let win = list.find(c => c.url.startsWith(self.registration.scope));
    if (win) await win.focus();
    else win = await self.clients.openWindow(url);
    if (win && name !== 'test') setTimeout(() => win.postMessage({open: name}), 800);
  }));
});
