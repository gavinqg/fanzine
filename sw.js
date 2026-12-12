// Service worker do Fanwisp: recebe os avisos (push) e abre o app ao tocar.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { title: 'Fanwisp', body: event.data ? event.data.text() : '' }; }
  event.waitUntil(self.registration.showNotification(d.title || 'Fanwisp', {
    body: d.body || '',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: d.tag || undefined,
    data: { url: d.url || '/' },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const alvo = '/';
  event.waitUntil((async () => {
    const todos = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of todos) {
      if ('focus' in c) { await c.focus(); return; }
    }
    await self.clients.openWindow(alvo);
  })());
});
