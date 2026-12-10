// RS3 Profit Calculator: shows price alerts sent to this phone (Web Push), and opens the Alerts tab when one is tapped.
// It doesn't cache anything: the page always loads fresh from the site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "RS3 price alert", {
    body: d.body || "", tag: d.tag || "rs3-alert", renotify: true,
    icon: "icon-192.png", badge: "icon-192.png", data: { url: d.url || "./#alerts" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./#alerts";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) {
      if (w.url.startsWith(self.registration.scope) && "focus" in w) { if (w.navigate) w.navigate(url).catch(() => {}); return w.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
