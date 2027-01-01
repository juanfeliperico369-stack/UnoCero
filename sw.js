// Industry Art · service worker de la versión web.
// Con conexión muestra siempre la versión publicada (red primero); sin conexión, o si la red tarda más de
// 6 segundos, abre la copia guardada. Cada edición (carpeta) usa su propia copia y no toca la de la otra.
const EDICION = "ia2:" + new URL(self.registration.scope).pathname + ":";
const CACHE = EDICION + "4.1.0-f4597ef968";
const BASE = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "icono-512.png", "icono-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(BASE.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const ks = await caches.keys(),
        antes = ks.filter((k) => k.startsWith("industry-art-")); // copias de la 1.x, que se mostraban antes que la nueva
      await Promise.all(ks.filter((k) => antes.includes(k) || (k.startsWith(EDICION) && k !== CACHE)).map((k) => caches.delete(k)));
      await self.clients.claim();
      // Solo al pasar de una 1.x: recarga la pestaña abierta, que todavía muestra la versión vieja
      if (antes.length) for (const v of await self.clients.matchAll({ type: "window" })) if (v.url.startsWith(self.registration.scope)) v.navigate(v.url).catch(() => {});
    })(),
  );
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    (async () => {
      const c = await caches.open(CACHE),
        red = fetch(r, r.mode === "navigate" ? { cache: "no-cache" } : undefined).then((res) => {
          if (res && res.ok && res.type === "basic") c.put(r, res.clone());
          return res;
        }),
        guardado = await c.match(r, { ignoreSearch: true });
      if (!guardado) return red;
      e.waitUntil(red.catch(() => null));
      return Promise.race([red.catch(() => guardado), new Promise((ok) => setTimeout(() => ok(guardado), 6000))]);
    })(),
  );
});

// 4.1 · El estudio en la barra de notificaciones: los botones del aviso llegan a la pestaña abierta (o la abren)
self.addEventListener("notificationclick", (e) => {
  const a = /^[a-z]{2,8}$/.test(e.action || "") ? e.action : "abrir";
  e.notification.close();
  e.waitUntil(
    (async () => {
      const vs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      const v = vs.find((x) => x.url.startsWith(self.registration.scope));
      if (v) {
        v.postMessage({ iaBarra: a });
        if (a == "abrir" && v.focus) return v.focus().catch(() => {});
      } else if (self.clients.openWindow) return self.clients.openWindow("./?aviso=" + a);
    })(),
  );
});
