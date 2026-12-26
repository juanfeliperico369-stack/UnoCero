# INDUSTRY ART 1.0 — Informe de relevo

Para quien siga con el proyecto. Al 21 de diciembre de 2026 (1.0.1).

> **LO ÚLTIMO (26‑dic, 3.2.2) — manda sobre todo lo de abajo:**
> - **3.2 «Pantalla»:** `build/pantalla/` (bordes, desplazamiento, atrás, portada de carga) y `build/ruta/diario_3_2.js`. El único que se desplaza es `#app`: usa `ptaC()`, `ptaY()` y `ptaA()`, nunca `window.scrollTo`. Lo explica la BIBLIA 13.7.
> - **Kit:** `herramientas/kit.js` (capturas, publicaciones y videos) y `herramientas/privacidad.js` (página de privacidad y productos). Vuelve a correrlos si cambia la interfaz o la política.
> - **3.2.2:** se arma con `build/armar.sh` (la base está en `base/`) y se prueba con `build/comprobar.sh`. GitHub Actions compila la app de iPhone y abre el juego en Windows, Mac y Linux en cada subida: **lee el registro `PRUEBA_IA`**, ahí se vio el error de compras que las pruebas de navegador no veían.
> - **Auditoría:** `auditoria/PROMPT-AUDITORIA.md`. Lo que encuentre se decide con el autor antes de tocar el juego.
> - **Sigue:** los identificadores de AdMob del autor, sus productos y la prueba de 14 días (`COMUNIDAD-DESDE-CERO.md`).
> - **3.1 «Oficio»:** tipografías en `build/fuentes/` (con sus licencias), dibujos y estilos en `build/oficio/`, personajes en `vPersona()` (`build/ruta/vinetas_3_0.js`) y hechura por época en `hechura()` (`build/ruta/armar_ruta.py`). No vuelvas a Inter, a la sombra dura en cada tarjeta, a los números en contorno ni a los destellos ✦ en la interfaz (el del logo sí se queda).
> - **Aligerar:** `build/ligero.js` corre al final del armado y necesita `esbuild` en `NODE_PATH` (solo para armar). Sin él, el juego sale igual pero más pesado, y el armado lo avisa.
> - **El logo es el original «IA» y no se cambia** (el autor, 25‑dic). Los íconos de Android y iPhone son los de siempre.
> - **Acontecimientos a mano:** `build/idiomas/canon_<idioma>.txt`, una línea por acontecimiento.
> - **Privacidad:** el autor pidió que lo único público sea el juego que se abre. No subas documentos, historia ni código a un repositorio público. Mira primero si UnoCero ya es privado.
> - **Armar:** `python3 build/pulido_1_0.py <base 1.6.6> index.html web`; con `PLAN=completo` sale la versión de Pago. `SITIO` pone la dirección de la web.
> - **Piezas nuevas:** `build/ruta/` (La Ruta, viñetas, diseño vivo, cinemáticas), `build/idiomas/`, `build/musica/`, `android/proyecto/` (Gradle, con las variantes `normal` y `completo`), `escritorio/`, `herramientas/`.
> - **Textos:** la historia está en `build/ruta/historia.txt`, los acontecimientos en `canon.txt` y las corrientes de diseño en `corrientes.txt`. Cada línea trae es, en, fr y pt. Los siete idiomas en beta salen de `build/idiomas/glosario.txt` (a mano) y de los `.txt` por idioma (automáticos).
> - **Diseño por defecto:** Revista, el de la 1.0. No lo cambies: es decisión del autor.
> - **Guardado aparte del de la partida:** `ia30.ruta`, `ia30.museo`, `ia30.intro`. Las partidas de la 1.0 y la 2.0 abren.
> - **Pruebas:** `build/pruebas/` (`migra`, `fuzz_w`, `tofi`, `cine`, `musica`). Lo que falta del autor está en `PREGUNTAS.md`.
>
> **Prompt de relevo (3.2.2):** «Asume Industry Art 3.2.2 en juanfeliperico369-stack/UnoCero, rama claude/eager-cerf-k4d4w0. Lee industry-art/docs/PLAN.md, este RELEVO, PREGUNTAS y la BIBLIA. Trabaja el código a fondo y verifica con sintaxis y con la conexión de los archivos; pruebas largas solo si el autor las pide. No edites index.html a mano: se arma. Diseño propio, nunca copiado, y que no parezca hecho por una IA (BIBLIA 13.6) y que se comporte como aplicación (13.7). Nada se vende que no se pueda ganar jugando. Nada privado va a un repositorio público. Al cerrar, deja PLAN con estados y este relevo al día.»
>
> **Antes (25‑dic, 2.0):**
> - **La única base válida es la 1.0 definitiva del autor** (`definitiva-1.0/`, commit `b52bf0a`; se arma desde la 1.6.6 con `build/pulido_1_0.py`).
> - **No usar como base la línea modular `src/`** (ramas `claude/industry-art-v40-final-mrx6ve` y `claude/determined-sagan-6nvnny`, versiones 1.1 a 1.5): viene de otra base y le falta, entre otras cosas, el modo LAN. El 22‑dic se unió aquí por error y el 25‑dic se revirtió; sigue en la historia. De ella solo se traen módulos sueltos (`build/oficina_alt/`, `build/vida_2_0.js`).
> - **No publicar en `gh-pages` desde otra rama.** Raíz = nueva; `/alternativa/` = alternativa; `/estudio/` solo redirige.
> - APK con `android/empaquetar.py` y la clave de subida original del autor (`FC:F2:B8:2F…`), nunca con otra. versionCode 30.
> - Integrados los arreglos de seguridad de `ccr-01f9f92a-e2haoe` (22‑dic): nombres sin HTML en partidas importadas y en la sala LAN.
> - Prueba de que las partidas de la 1.0 abren: `node build/pruebas/migra.js <web 1.0> <web nueva> <puerto>`.
>
> **Antes (22‑dic, 1.0.4):** mando en la oficina (`build/oficina/ofi_mando.js`: palanca o cruceta caminan, A usa, B cierra, Start pasa la semana). Web publicada en `gh-pages` (armada con `SITIO=https://juanfeliperico369-stack.github.io/UnoCero/`). APK `versionCode 24`.
>
> **Antes (1.0.3):** servicio en vivo de los videojuegos en la vida comercial (`vivo` y `cierre` en `build/vida_1_0.js`, cobro y cierre automático en el evento `semana`). APK `versionCode 23`.
>
> **Antes (1.0.2):** la vida comercial de las obras ya está en la línea definitiva (`build/vida_1_0.js`, panel al final de la ficha de cada obra).
>
> **Antes (1.0.1):** rama `claude/eager-cerf-k4d4w0` (parte de `ccr-01f9f92a-e2haoe`). Lee `docs/PLAN.md` (pedidos con su estado y fases). La 1.0.1 trae la oficina Bastión (`build/oficina/ofi_bastion.js`), CSP y las dos ediciones en `dist/` armadas con `android/armar.sh` y llaves nuevas (ver README › Android 1.0.1). Lo siguiente es la fase 2: industrias vivas.
>
> **Prompt de relevo:** «Asume Industry Art en juanfeliperico369-stack/UnoCero, rama claude/eager-cerf-k4d4w0. Lee industry-art/docs/PLAN.md, este RELEVO y la BIBLIA. Trabaja el código a fondo y verifica con sintaxis (`node --check`) y la conexión de los archivos; pruebas largas solo si el autor las pide. Arma con build/pulido_1_0.py, no edites index.html a mano. Cada versión profesional y completa, diseño propio (inspiración, nunca copia), divertida e intuitiva. Al cerrar: PLAN.md con estados, este relevo y la bitácora al día.»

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
