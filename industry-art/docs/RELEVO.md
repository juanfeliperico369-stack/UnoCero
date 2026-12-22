# INDUSTRY ART 1.0 — Informe de relevo

Para quien siga con el proyecto (y para las otras IAs que lo relevan). Al 22 de diciembre de 2026.

## 1. Dónde está todo

- **Repositorio:** `juanfeliperico369-stack/UnoCero` (público), rama de trabajo `ccr-01f9f92a-e2haoe`.
- **El juego:** `industry-art/index.html`, un solo archivo con código, fuentes e imágenes. La 1.0 definitiva es esta.
- **Web publicada:** <https://juanfeliperico369-stack.github.io/UnoCero/>, desde la rama `gh-pages`.
- **Rama alterna:** `claude/industry-art-v40-final-mrx6ve` es otra línea del juego, que otra sesión publicó por error. De ella solo se trajo la oficina en píxeles (`build/oficina/`). La vida comercial, los personajes prestados y la Edición Estudio siguen solo allí.

| Ruta | Qué es |
|---|---|
| `industry-art/index.html` | El juego (Android, iPhone y descarga directa) |
| `industry-art/web/` | La versión web: `index.html`, `sw.js`, `manifest.webmanifest` e imágenes |
| `industry-art/build/pulido_1_0.py` | Arma la 1.0 a partir del build publicado 1.6.6 |
| `industry-art/build/pulido_1_0.js` | Código nuevo de la 1.0: listas por páginas, guardado en segundo plano, informe de errores, web… |
| `industry-art/build/temas_1_0.js` | Los 221 temas nuevos |
| `industry-art/build/oficina/` | La oficina: motor (`ofi_motor.js`, `ofi_cenital.js`), ambiente Aventura (`ofi_aventura.js`) y estilos |
| `industry-art/build/verificar_1_0.js` | Compara pantallas y diccionarios contra una versión de referencia |
| `industry-art/build/pruebas/` | Bot de QA, fuzz de botones, partida larga y prueba de la oficina |
| `industry-art/android/` | Empaquetador de Android (AAB y APK) y la plantilla del bundle |
| `industry-art/ios/` | App de iPhone y iPad (XcodeGen + WKWebView) |
| `.github/workflows/ios.yml` | Compila la app de iPhone, la prueba en un simulador y deja la `.ipa` |
| `industry-art/docs/` | Biblia, derechos de autor, reclamo de derechos, patentes, mercado y este informe |

## 2. Armar el juego

Necesitas Python 3 y Node con `playwright` (Chromium).

```bash
git show 67016ed:industry-art/index.html > base-1.6.6.html   # el build 1.6.6 de partida
python3 industry-art/build/pulido_1_0.py base-1.6.6.html industry-art/index.html industry-art/web
```

- Cada cambio es un reemplazo exacto que comprueba cuántas veces aparece. Si el código de partida no es el esperado, el script falla en vez de romper el juego.
- Los diccionarios de francés y portugués se capturan del propio build con Chromium y viajan como JSON inerte. Solo se cargan si el jugador usa esos idiomas.
- Para cambiar el juego, añade tu cambio como un paso más del script (o un archivo `.js` nuevo que el script inserte). No edites `index.html` a mano: se regenera.

## 3. Probar

```bash
cd industry-art/build
node verificar_1_0.js <referencia.html> ../index.html <partida.json> es,en,fr,pt   # pantallas y diccionarios iguales
cd pruebas
node tofi.js ../../index.html                                   # oficina: estaciones, puertas, joystick, ambientes
QA=$PWD/qa_bot_r.js node fuzz_w.js ../../index.html fuzz.txt 2005 2012   # todos los botones de todas las pantallas
node botrun.js ../../index.html 1950 2040 agresiva partida.json            # 90 años de partida automática
```

Antes de cada entrega: el fuzz y la partida larga sin errores, `verificar_1_0.js` con diferencias solo donde se quiso cambiar, y `tofi.js` en verde.

## 4. Android

```bash
CLAVE_PW='…' python3 industry-art/android/empaquetar.py --html industry-art/index.html \
    --codigo 21 --nombre 1.0.1 --clave industry-art-subida.jks --salida salida
```

- Paquete `com.onezero.industryart`. El AAB sale de `android/plantilla/industry-art-base.aab`, y el APK universal se genera desde ese mismo AAB con bundletool.
- Historial de `versionCode`: 17 (1.6.6), 18 (1.0), 19 (temas nuevos), 20 (oficina y clave nueva). El próximo debe ser 21 o más.
- **La clave no está en el repositorio** (`.gitignore` bloquea `*.jks`). La del 3 de noviembre se perdió al reiniciarse el entorno. La actual es del 17 de diciembre (huella SHA-256 `4B:BB:E3:83:…:2E:D2`). La tiene el titular con su contraseña.
- Si se cambia el código nativo (Activity, permisos, ícono), regenera la plantilla desde Android Studio: es el AAB de release sin firmar, sin `base/assets/index.html`.

## 5. iPhone y iPad

- `industry-art/ios/project.yml` (XcodeGen). La app carga `../index.html` con el esquema `industryart://`, para que IndexedDB guarde las partidas. Usa el mismo puente que Android (`window.AndroidBridge`, con `ios: true`) para exportar archivos y PDF con el menú de compartir.
- GitHub Actions compila y prueba en cada cambio de `index.html` o de `ios/` (`.github/workflows/ios.yml`). El artefacto `industry-art-1.0-ios` trae la `.ipa` sin firmar y dos capturas.
- Para instalar en un iPhone: Sideloadly o AltStore con un Apple ID. Para TestFlight o App Store: en un Mac, `brew install xcodegen && cd industry-art/ios && xcodegen`, eliges el equipo y haces Product → Archive (cuenta de desarrollador de Apple).

## 6. Web

```bash
git fetch origin gh-pages && git worktree add ../ghp gh-pages
cp industry-art/web/* ../ghp/
# en ../ghp/index.html, poner og:image y og:url absolutos (https://juanfeliperico369-stack.github.io/UnoCero/)
cd ../ghp && git add -A && git commit -m "…" && git push origin gh-pages
```

- Si la página da 404, revisa en GitHub → Settings → Pages que el origen sea la rama `gh-pages`. Ya pasó una vez que se desactivó sola.
- El service worker sirve el juego desde la caché y lo actualiza en segundo plano. Una versión nueva llega a los jugadores la siguiente vez que abren el juego.

## 7. Riesgos y pendientes

- **Clave de Android:** quien la pierda no puede actualizar la app instalada. Guarda dos copias. En Play, la firma de apps permite restablecer la clave de subida.
- **Sin pruebas en un teléfono real:** el APK y la `.ipa` se validaron con las herramientas oficiales y en un simulador de iPhone, nunca en un dispositivo físico.
- **Partidas muy largas:** a los 75 años pesan 12 MB y el autoguardado mensual tarda en teléfonos lentos. Para que pesen menos hay que decidir qué historial antiguo se puede resumir.
- **Por traer de la rama alterna:** vida comercial de las obras, personajes prestados y sus herramientas de prueba de idiomas.
- **Oficina en teléfonos de gama baja:** cada fotograma cuesta unos 2 ms en un computador (unos 8 ms con la CPU limitada a la de un móvil, a 15 fotogramas por segundo). Si molesta, el ambiente Clásico no dibuja la iluminación.

## 8. Lista para cada entrega

1. Armar con `pulido_1_0.py` y pasar las pruebas de la sección 3.
2. Subir el `versionCode` y empaquetar Android con la clave.
3. Esperar el workflow de iOS en verde y bajar la `.ipa`.
4. Publicar `web/` en `gh-pages` y comprobar el enlace.
5. Anotar las huellas SHA-256 en `DERECHOS_DE_AUTOR.md` (sección 6).
6. Commit, push y una etiqueta (`git tag v1.0.x`).

## 9. Estado de lo pedido

| Pedido | Estado |
|---|---|
| Crasheo del catálogo, optimización, versión 1.0 | Completado |
| Temas nuevos (705), web instalable, informe de errores | Completado |
| Oficina estilo mazmorra en píxeles (ambones, 4 puertas, ambientes) | Completado |
| Documentos: biblia, derechos, reclamo, patentes, mercado, relevo | Completado |
| Clave de Android nueva y APK/AAB firmados (versionCode 21) | Completado |
| Seguridad: nombres importados o de la sala LAN sin HTML, escapes en las pantallas de medios y Periódico, política de contenido (CSP) | Completado |
| Segunda edición (otra firma, mismas partidas, mejoras propias) | No completado |
| Videojuegos y música más profundos (vida comercial de la rama alterna) | No completado |
| Skills y plugins compartidos para otras IAs | No completado |
| Prueba en teléfono real | No completado (la hace el titular) |

## 10. Reglas de trabajo (del titular)

- Cada versión sale completa y profesional, nunca demo.
- El diseño es original: las referencias inspiran, no se copian.
- El juego tiene que ser divertido, intuitivo y profundo.
- Trabajo preciso y sin gasto innecesario: pruebas largas solo cuando el titular las pida o antes de publicar.
- Actualizar este relevo y la tabla de estado en cada entrega.
