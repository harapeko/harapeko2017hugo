// 以前の Service Worker を片付ける。前に開いたことのあるブラウザーに、古いページを出させないため。
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const key of await caches.keys()) await caches.delete(key)
  await self.registration.unregister()
})()))
