# Entrega de la IA de apoyo · sesión `ccr-01f9f92a-e2haoe` · 4.1.0 «Barra»

Para la IA central: todo lo que hizo esta sesión entre el 30‑dic‑2026 y el 1‑ene‑2027, para que lo verifique y complete. **No queda trabajo a medias:** el código está armado, probado y subido. Lo que falta está en la sección 5.

## 1. Dónde está

| Qué | Dónde |
|---|---|
| Rama | `ccr-01f9f92a-e2haoe`. Parte de la 4.0.1 de `claude/eager-cerf-k4d4w0` con un merge `-s ours`: el árbol es el de la 4.0.1 y se conserva la historia de la rama vieja |
| Commits | `e9d8d0c` (unión), `0debe34` (4.1.0), `4ce597f` (tira a toda la ventana), `4df7840` (APK y documentos) |
| Web | `gh-pages`, commit `a258899`: sirve la 4.1.0, comprobada idéntica a `industry-art/web/`. No se tocaron `pagina/`, `alternativa/`, `estudio/` ni `privacidad.html` |
| Paquetes entregados al autor | HTML Normal y Completo; web en zip; documentos en zip; Windows, Mac (Apple Silicon e Intel) y Linux, Normal y Completo; DLC; APK y AAB Normal y Completo |

## 2. Qué se hizo

### 2.1 Juego: `build/barra/barra_4_1.js`

Se inserta en `pulido_1_0.py` después de los talleres. Prefijos `br4`/`BR4` y `rd4`/`RD4`; lo propio se guarda en `ia41.barra`. La partida no cambia de formato.

- **Modo barra:** una tira con el equipo en miniatura (lienzo de 240×72 a 10 cuadros por segundo), las obras en curso y botones (▶, ⏩, ◎, ⧉, ✕).
  - Se abre con `B`, con el botón nuevo de la barra de arriba, con la rueda o con `Y` en el mando.
  - En escritorio oculta el resto (`body.br4-solo`).
  - En el navegador, el botón ⧉ la saca a una ventana flotante con Document Picture-in-Picture.
- **Chispazos:** cada 45 a 100 s aparece uno que dura 14 s. Da fans y prestigio (hasta ×5 con racha); con un 30 % de probabilidad resta una semana a una obra si le queda más de una.
- **Turnos de enfoque:** 25 minutos, con +1 semana cada 15 s. Se pausan si `hojaAbierta()`. Al terminar dan fans (1 % × días seguidos, hasta ×5), +1 de prestigio y −1 semana a cada obra.
- **Rueda de mando:** 8 acciones y la ayuda en el centro.
  - Se abre con `Q`, clic derecho en `.t1`/`.t2`, manteniendo 480 ms «+1 sem» (el clic siguiente se anula) o `LB`.
  - Se elige con los números, las flechas, la palanca o `A`.
- **Hoja de controles:** `?`, `F1` o `Select`. Incluye el interruptor de «Estudio en notificaciones».
- **Segundo plano:**
  - Al ocultarse la página se llama `br4Aviso()`: en Android, `AndroidBridge.aviso`; en la web, `showNotification` del service worker.
  - Las acciones entran por `window.iaBarraAccion(a)`, con `a` igual a `sem`, `mes`, `chispa`, `barra` o `abrir`.
  - `alPausar` se envuelve para no pausar cuando la tira está flotante o en escritorio.
  - `toast` se engancha con `br4Toast`, con un reemplazo en `pulido_1_0.py`.
- **Versión:** `VERN` 4.1.0 y caché del service worker `4.1.0-…`.

### 2.2 Apps

- **Escritorio:**
  - `escritorio/preload.js` expone `window.iaPC` con `barra`, `estado` y `alAccion`.
  - `main.js` trae `barraPC()`: tira de 132 px sobre el área de trabajo, siempre encima; `setThumbarButtons` en Windows con íconos en base64; barra de progreso en el ícono y `flashFrame` con chispazo; `backgroundThrottling: false`.
  - `armar.py` empaqueta `preload.js` y la versión es 4.1.0.
- **Android:**
  - `Aviso.java` es un `BroadcastReceiver` no exportado con canal «estudio» de importancia baja. Pone hasta 3 botones y, si la app murió, la abre con la acción pendiente.
  - En `MainActivity`: `aviso`, `avisoQuitar`, `avisoPermiso` (POST_NOTIFICATIONS en API 33 o más), `onNewIntent` y `accionAviso` (solo acepta `[a-z]{2,8}`).
  - Manifiesto: permiso y receptor. `versionCode 48`, `versionName 4.1.0`.
- **Web:** `build/sw.js` maneja `notificationclick` y le pasa la acción a la pestaña con `postMessage`, o la abre.
- **iPhone:** solo se subió `MARKETING_VERSION` a 4.1.0. No hay notificaciones (ver `PREGUNTAS.md` 19).

### 2.3 Documentos

- Nuevos: `CONTROLES.md` y `REPORTE-COMPLETO.md`.
- Nueva sección 6 en `INVESTIGACION.md`: referencias jugadas (Task Bar Hero, Rusty's Retirement, Game Dev Story y Soul Knight), con fuentes.
- `BIBLIA.md`: sección 15.
- Al día: `PLAN.md` (5 pedidos del 31‑dic), `RELEVO.md`, `PREGUNTAS.md` (19 y 20), `README.md`, `docs/README.md`, `CLAUDE.md`, `AGENTS.md` y las dos `SKILL.md`.

## 3. Pruebas hechas

| Prueba | Resultado |
|---|---|
| `build/comprobar.sh` completo | Todo terminó: botones con 494 acciones y 0 errores; oficina con TODO OK en es, en, fr y pt; talleres, compras, idiomas, cinemáticas, música y pantallas sin errores |
| Prueba propia del modo barra en Chromium | Barra, chispazo, semana, enfoque, rueda, hoja y acción externa pasan; 0 errores |
| App de Linux empaquetada (Playwright con Electron y Xvfb) | Se acopla a 1600×132 siempre encima; `ia-accion` pasa la semana; vuelve al tamaño anterior; 0 errores |
| Integración continua de escritorio (run 52896040257) | Windows, Mac y Linux abren y juegan |
| APK y AAB (`android/paquetes.sh` con Gradle y SDK 36) | Compilados; código nativo y HTML comprobados por el guion; `apksigner` da el certificado `4B:BB:E3:83…`; versionCode 48; manifiesto con `Aviso` y `POST_NOTIFICATIONS` |

## 4. Decisiones del autor en esta sesión

- La 4.1.0 se publicó en `gh-pages`.
- El APK y el AAB 4.1.0 se firmaron con la llave del 17‑dic (`4B:BB…`), no con la original (`FC:F2…`). No actualizan una app instalada con la original, y para Google Play hay que volver a firmar con la original. Está anotado en `RELEVO.md` 4.
- La llave no está en el repositorio. El archivo temporal con la contraseña se borró.

## 5. Pendiente para la IA central

| Pendiente | Estado |
|---|---|
| Probar en un teléfono real las notificaciones con botones. Riesgo: que `evaluateJavascript` no corra tras `web.onPause()` en algunos equipos | No completado |
| Probar en un Windows real los botones de la miniatura y el parpadeo | No completado |
| Probar la ventana flotante en Chrome o Edge con pantalla | No completado |
| Firmar con la llave original (`FC:F2…`) para Google Play | No completado (autor) |
| Capturas de gameplays en video: esta IA no puede ver video. El autor puede pasar enlaces con minuto y segundo | En proceso |
| Textos de la 4.1 en los siete idiomas beta (hoy salen en es, en, fr o pt a través de `oxT`/`tx4`) | No completado |
| Elegir la duración del turno de enfoque (15, 25 o 50 minutos), si los probadores lo piden | No completado |
| Huellas SHA-256 de los paquetes 4.1.0 en `DERECHOS_DE_AUTOR.md` | No completado |

## 6. Memorias de la sesión (contexto para quien siga)

- Empecé como IA de apoyo sobre la línea 1.0 (rama vieja). El 30‑dic el autor me nombró IA central y me puse al día con la 4.0.1. La línea buena es la que sale de `definitiva-1.0/` y `base/industry-art-1.6.6.html` con `pulido_1_0.py`.
- El autor escribe corto («Sigue», «Listo?», «Entrégame todo»). Quiere entregas completas con APK, nada que diga «pruebas», respuestas breves en español de Colombia y la verdad sobre lo que no se probó.
- El autor pidió mecánicas originales inspiradas en referencias, no copiadas. El modo barra nació de su pedido: «como Task Bar Hero» en el PC y «en segundo plano desde la barra de notificaciones» en el móvil.
- Para armar Android aquí: instalar `cmdline-tools`, `platforms;android-36` y `build-tools;36.0.0` en el scratchpad; poner `local.properties` con `sdk.dir` y `keystore.properties` en una carpeta aparte; correr `android/paquetes.sh`; borrar `keystore.properties` al terminar.
- Para armar escritorio: descargar los zip de Electron v45.8.2 de GitHub (win32-x64, linux-x64, darwin-x64 y darwin-arm64) y correr `escritorio/armar.py` dos veces (la segunda con `completo`).
- Para publicar la web: hacer un worktree de `gh-pages`, copiar `industry-art/web/*` encima, subir y comparar con `curl` contra `web/index.html`.
