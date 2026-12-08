// Service worker del gestionale: serve solo per le notifiche dei nuovi ordini
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || "Nuovo ordine", {
      body: data.body,
      tag: data.tag,
      icon: "/icons/192",
      requireInteraction: true,
      vibrate: [200, 100, 200, 100, 200],
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      const open = list.find((c) => new URL(c.url).pathname === "/admin/ordini");
      return open ? open.focus() : clients.openWindow("/admin/ordini");
    }),
  );
});
