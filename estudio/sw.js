// Esta dirección se mudó a la raíz: borra la copia guardada de las versiones retiradas y se quita.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const v of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) if (v.url.startsWith(self.registration.scope)) v.navigate("../").catch(() => {});
      await self.registration.unregister();
    })(),
  ),
);
