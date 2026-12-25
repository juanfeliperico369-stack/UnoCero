# Seguridad · Industry Art (UnoCero)

- **Sin conexión:** el juego no envía ni recibe datos. La única excepción es la app Normal de Android y iPhone, donde Google o Apple muestran los anuncios y cobran las compras; esa parte vive en la app, no en el juego. El HTML trae CSP: solo su propio código y `data:`/`blob:` (y `'self'` para el service worker y el manifiesto de la web). Sin conexiones, marcos, formularios ni scripts externos.
- **App Android** (`industry-art/android/app/`): sirve el juego desde sus assets (`https://appassets.androidplatform.net`), responde 403 a cualquier otro sitio, sin tráfico sin cifrar, sin archivos por URL, sin depuración remota, sin anuncios, cuentas ni compras.
- **Partidas:** solo en el dispositivo; exportar o importar es siempre una acción del jugador.
- **Llaves de firma:** nunca en el repositorio (`.gitignore` bloquea `*.jks`, `*.keystore`, `*.p12`, `*.pass`, `.env`, `*.pem`). La contraseña se pasa por `KSPASS` o `KSPASSFILE`. Guarda cada llave con su contraseña en dos lugares separados.
- **Recomendado al dueño (Settings):** secret scanning y push protection, reporte privado de vulnerabilidades, proteger `main` contra borrado y force‑push, verificación en dos pasos.
- **Reportar un problema:** pestaña *Security* → *Report a vulnerability*. No en un issue abierto.
