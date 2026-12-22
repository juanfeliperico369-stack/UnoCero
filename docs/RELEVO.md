# INDUSTRY ART — Informe de relevo

> **Al 22‑dic‑2026 (1.5, manda sobre lo de abajo):**
> - La rama `claude/eager-cerf-k4d4w0` unió la línea estable 1.4 (`claude/determined-sagan-6nvnny`) y le sumó el mando en la oficina (`src/mod/z_ofi5.js`) y el servicio en vivo con balance (`src/mod/z_vida.js`). Versión 1.5, versionCode 25. Las dos ramas Claude deben seguir desde aquí.
> - Firmas de la 1.5: se firmó con las llaves de esta sesión (Original alias `industryart`, certificado SHA‑256 `C9:92:E2:5F…C0:FC:F3`; Estudio alias `industryartestudio`, `76:2D:71:70…21:70:96`), entregadas al autor en un zip y fuera del repositorio. No son las de la 1.1–1.4 (`eb166b5f…`, `6852324d…`): quien tenga instalada una 1.4 exporta la partida, desinstala e instala la 1.5. **Antes de Google Play el autor elige una sola llave por edición y no la cambia nunca más.**
> - Web: se arma aparte con `SITIO=https://juanfeliperico369-stack.github.io/UnoCero/` (y `…/estudio/` para la Estudio) para que `og:url` sea absoluto; `dist/web*` del repositorio va sin `SITIO`.
>
> **Al 20‑dic‑2026:**
> - Hay **una sola línea**: la modular (`src/`), rama `claude/determined-sagan-6nvnny`. La línea optimizada (`industry-art/`) quedó unida y se conserva como historia; sus mejoras viven ahora en `tools/pulido.py` y `tools/pulido/`.
> - Armar: `tools/armar.sh` (base + módulos + pulido, las dos ediciones y sus carpetas web). Versión 1.4, versionCode 24 (1.1 = 21, 1.2 = 22, 1.3 = 23).
> - Paquetes: Original `com.onezero.industryart`, Estudio `com.onezero.industryart.estudio`, llaves `industryart` e `industryart-estudio` (RSA 4096, en poder del autor, fuera del repositorio). Huellas SHA-256 de los certificados: Original `eb166b5f…a100947a`, Estudio `6852324d…bdf42ee` (completas en `BITACORA.md`).
> - Web publicada (21‑dic): Original en `https://juanfeliperico369-stack.github.io/UnoCero/`, Estudio en `…/UnoCero/estudio/` (rama `gh-pages`; copiar `dist/web/` a la raíz y `dist/web-estudio/` a `estudio/`, con `og:url` absoluto).
> - Qué sigue y su estado: `docs/PLAN-POR-FASES.md`. Lo de abajo describe la estructura y sigue vigente donde no choque.


Para quien sigue mañana con el proyecto. Léelo junto con `README.md`, `BITACORA.md` (todos los cambios y pruebas) y `SECURITY.md`. El diseño del juego está en `docs/BIBLIA.md`.

---

## 1. Qué es

INDUSTRY ART 1.0 es un simulador de un estudio de arte de 1700 a 2300 en seis medios: cine, series, videojuegos, teatro, música y libros. Creado por OneZero · Infinite Tree.

- Es **un solo archivo HTML** (`dist/INDUSTRY_ART.html`, unos 5,9 MB) con todo dentro: código, fuentes, sonido e imágenes. Funciona sin conexión en cualquier navegador.
- Hay una **app Android propia** (`android/`): un WebView que sirve ese mismo HTML desde los assets, sin anuncios, sin compras, sin red.
- Cuatro idiomas: español (base), inglés, francés y portugués.
- Sin servidores: las partidas se guardan en el dispositivo y se exportan como `.iasave`.

Estado al empezar este relevo: versión 1.0 en preparación como **versionCode 17**, con la oficina en píxeles, la vida comercial de las obras, el endurecimiento de seguridad, la llave de firma nueva y la Edición Estudio. Los `.apk` y `.aab` que hay hoy en `dist/` son todavía el versionCode 16, firmados con la llave anterior (perdida): **no se publican**, hay que volver a armarlos.

---

## 2. Estructura del repositorio

```
README.md            Resumen, descargas y comandos.
BITACORA.md          Qué trae cada ronda, cómo se probó y lista de lanzamiento.
LICENSE              Todos los derechos reservados (sin licencia de uso).
SECURITY.md          Protecciones del juego y de la app; cuidado de la llave.
docs/                Biblia, derechos, reclamos, patentes, relevo, mercado.
src/base.html        El motor (unas 59.000 líneas, 3,4 MB): datos, simulación e interfaz.
src/mod/*.js, *.css  Los módulos de la 1.0 (60 .js y 3 .css), en orden alfabético.
tools/               Armado, app Android y pruebas.
android/             AndroidManifest.xml, MainActivity.java y res/ (íconos, tema, nombre).
dist/                Lo que se entrega: HTML, APK y AAB (y la Edición Estudio).
```

**Módulos (`src/mod/`), por prefijo**
- `a_` a `h_`: selector con buscador, avatar y minijuegos, contenido histórico, documento de la idea, guardado nativo (`e_nativo.js`, respaldo antiguo para Capacitor; en la app propia no se activa), cronología, biblioteca de clásicos, audiencias.
- `i_dic*.js`: diccionarios francés (`DIC_FR`) y portugués (`DIC_PT`).
- `j_idioma*.js`: el motor de traducción a francés y portugués, y la regla de estabilidad del inglés.
- `k_` a `y_`: catálogo, sinopsis, tipos de obra, creador, lanzamiento, eventos, sets, clasificación, peso de las decisiones, personajes, crossovers, documento .docx, historial de talentos, la idea primero, música, fichas de obras rivales, sello, calendario, logo, música de fondo.
- `z_`: lo que debe ir al final: orden visual, temas nuevos, **`z_ofi.js` (oficina en píxeles: departamentos, pasillo y edificio)**, **`z_ofi2.js` (tu oficina en vista cenital, joystick y minimapa)** y **`z_vida.js` (vida comercial)**.

**Herramientas (`tools/`)**
| Archivo | Para qué |
|---|---|
| `build.py` | Arma `dist/INDUSTRY_ART.html` y `dist/.code.js`. |
| `android.sh` | Arma y firma el `.apk` y el `.aab`. |
| `run.js` | Abre el juego en Chromium y ejecuta código. |
| `monkey.js` | Prueba de estrés: pulsa todos los botones y busca errores y textos rotos. |
| `cov.js`, `cov2.js` | Textos que siguen sin traducir en un idioma (`cov2.js` es la versión completa). |
| `estable.js` | Textos que cambiarían si se tradujeran otra vez. Debe salir vacío. |
| `huecos.js` | Trozos largos que el francés o el portugués dejan en español. |
| `rep.py` | Reemplazos exactos en archivos grandes desde una lista JSON (`[viejo, nuevo, ancla?]`); avisa si no encuentra o si hay varias coincidencias. |

---

## 3. Armar

```bash
python3 tools/build.py
```

- Inserta el CSS de los módulos antes de `</style></head>` y el JS de los módulos justo antes de la última aparición de `aplicarCfg();\nidiomaIni();` dentro del script del juego.
- Quita las líneas que empiezan por `// ` y los separadores `/* ===== */`. **No empieces una línea con `// ` dentro de una cadena o plantilla de texto**: el armado la borraría.
- Escribe `dist/INDUSTRY_ART.html` y `dist/.code.js` (solo el código, ignorado por git).
- Revisión rápida de sintaxis: `node --check dist/.code.js`.
- **Edición Estudio:** `ED=estudio OUT=dist/INDUSTRY_ART_Estudio.html python3 tools/build.py`. Agrega `window.IA_ED = "estudio"`, que abre el juego en la oficina a pantalla completa.

---

## 4. Probar

Necesitan Node y Playwright con Chromium: `npm i -g playwright` (o local) y `npx playwright install chromium`. Todas las pruebas abren `dist/INDUSTRY_ART.html?bot=1`: arma antes de probar.

| Prueba | Comando | Qué esperar |
|---|---|---|
| Código suelto | `node tools/run.js '<código>' [ancho] [captura.png]` | Imprime el resultado y los errores de la página. `FULL=1` imprime el resultado entero. |
| Partida automática (bots) | `node tools/run.js 'await BOT.correr({y0:1700,y1:1780,est:"normal"}); return {y:yr(), caja:S.cash, quiebra:S.qb}'` | Sin errores ni quiebra. Estrategias: `prudente`, `normal`, `agresiva`. Otras opciones: `sd` (semilla), `df` (dificultad), `sede`, `cap`. |
| Estrés de la interfaz | `node tools/monkey.js 1995 2012 420 es` | `errores` y `textosRaros` vacíos. Unas 3.000–3.500 pulsaciones. |
| Cobertura de idioma | `node tools/cov2.js fr salida.txt [largo]` | Lista de textos en español; casi todos deben ser nombres inventados. |
| Estabilidad | `node tools/estable.js fr salida.txt` | **0 textos.** Repetir con `pt` y `en`. |
| Textos largos | `node tools/huecos.js salida.json [año0] [año1]` | Trozos para traducir. |

**Batería estándar antes de una entrega** (la que se usó en cada ronda):
- Partidas 1700–1780, 1880–1960, 1960–2040 y 2040–2120.
- `monkey.js` en español (1995–2012, 420 px), francés (2040–2060, pantalla ancha, por ejemplo 1280), portugués (1930–1950) e inglés (1985–2000).
- `estable.js` en `fr`, `pt` y `en`, vacíos.
- Lo nuevo de la ronda, a mano con `run.js` y capturas a 420 px.

---

## 5. App Android

```bash
KSPASSFILE=/ruta/segura/contrasena.txt VC=17 \
BT=/ruta/android-sdk/build-tools/34.0.0 \
tools/android.sh dist/INDUSTRY_ART.html dist/INDUSTRY_ART_1.0 /ruta/segura/industryart.jks \
  /ruta/android-sdk/platforms/android-36/android.jar /ruta/bundletool.jar
```

**Qué hay que descargar (no está en el repositorio)**
- JDK (17 o más nuevo) con `javac` y `jarsigner`.
- Android SDK **build-tools 34** (`aapt2`, `d8`, `zipalign`, `apksigner`, `core-lambda-stubs.jar`) y la **plataforma android-36** (`android.jar`). Con las herramientas de línea de comandos de Android: `sdkmanager "build-tools;34.0.0" "platforms;android-36"`.
- **bundletool** (un `.jar`, de las versiones publicadas del proyecto en GitHub).
- Guárdalos fuera de carpetas temporales: el valor por defecto de `BT` (`/tmp/bt/android-14`) se borra al limpiar `/tmp`.

**Variables de `tools/android.sh`**
| Variable | Por defecto | Uso |
|---|---|---|
| `BT` | `/tmp/bt/android-14` | Carpeta de las build-tools 34. |
| `VC` | `17` | versionCode. Súbelo en cada entrega. |
| `VN` | `1.0` | versionName. |
| `KSALIAS` | `industryart` | Alias de la llave. |
| `KSPASS` / `KSPASSFILE` | (ninguno) | Contraseña de la llave, o archivo que la contiene. Sin una de las dos, el script se detiene. |
| `APPID` | `com.industryart.juego` | Paquete. La Edición Estudio usa `com.industryart.estudio`. |
| `NOMBRE` | (el de `res/values/strings.xml`) | Nombre visible de la app. |

Edición Estudio: `APPID=com.industryart.estudio NOMBRE="INDUSTRY ART Estudio" KSALIAS=industryart-estudio`, con su propia llave, sobre `dist/INDUSTRY_ART_Estudio.html` y salida `dist/INDUSTRY_ART_Estudio_1.0`.

**Qué hace el script:** compila recursos con `aapt2` (minSdk 24, targetSdk 36), compila `MainActivity.java` y lo pasa a dex, arma y firma el `.apk` (`apksigner`, sin firma v4) y lo verifica, arma el `.aab` con bundletool, lo firma con `jarsigner` y lo valida.

**La app (`MainActivity.java`)**
- Sirve el juego en `https://appassets.androidplatform.net/index.html` desde `assets/public/`.
- Corta con 403 cualquier pedido a otro sitio; solo abre afuera los enlaces `https` o `mailto` que el jugador toca. Sin tráfico sin cifrar, sin acceso a archivos por URL, sin contenido mixto, sin geolocalización ni depuración remota.
- Puente `AndroidBridge` con tres funciones: `guardar`, `guardarB64` (a Descargas/INDUSTRY ART) e `imprimir` (servicio de impresión, guarda en PDF).
- El botón Atrás pregunta al juego (`window.atrasAndroid`) si hay una ventana que cerrar; al pausar llama a `window.alPausar` (detiene la música).

### La llave de firma
- **La llave (`.jks`) y su contraseña no están en el repositorio** y nunca deben estarlo (`.gitignore` bloquea llaves y archivos de contraseñas).
- La llave anterior se perdió con el almacenamiento temporal donde se armaba la app. Desde el versionCode 17 hay **una llave nueva** (`industryart`, CN=OneZero, O=Infinite Tree, RSA de 4096 bits) y otra para la Edición Estudio (`industryart-estudio`).
- El dueño debe guardar cada llave con su contraseña **en dos lugares seguros y separados** (por ejemplo, un gestor de contraseñas y una memoria USB cifrada). Anota también la huella SHA-256 del certificado (`keytool -list -v -keystore industryart.jks -alias industryart`); no es secreta y sirve para comprobar firmas.
- Versiones anteriores del script traían una contraseña por defecto escrita en el código, que quedó en el historial de git. **No la uses para ninguna llave.**
- **Google Play:** al crear la app, activa la Firma de apps de Google Play y sube el `.aab`; esta llave queda como llave de subida. Si se pierde, el dueño de la cuenta debe pedir en Play Console un **restablecimiento de la llave de subida** (genera una llave nueva y envía su certificado); las actualizaciones quedan detenidas hasta que Google lo apruebe. Si alguna vez se subió a Play un `.aab` firmado con la llave perdida, hay que hacer ese restablecimiento antes de subir el versionCode 17.
- **Fuera de la tienda:** una app con firma distinta no se instala encima de la anterior. Quien tenga el versionCode 16 debe exportar su partida, desinstalar, instalar el 17 e importar.

---

## 6. Convenciones del código

**Orden de los módulos.** `build.py` los concatena en orden alfabético de nombre de archivo, **dentro del mismo script**. Consecuencias:
- Un módulo puede usar y envolver todo lo que definen `base.html` y los módulos anteriores.
- El orden es lexicográfico: `i_dic10.js` va antes que `i_dic2.js`.
- **Todos comparten el mismo ámbito.** Un nombre `const`/`let`/`function` de primer nivel repetido en dos módulos es un error de sintaxis que rompe el juego entero. Usa nombres con el sufijo o prefijo del módulo (`ox…` en la oficina, `vc…` en la vida comercial, `rw…` en las obras rivales).

**Patrón de envoltura.** Para extender una función de la base sin tocarla:

```js
const pg0ox = pg;
pg = function () {
  const r = pg0ox.apply(this, arguments);
  // lo nuevo
  return r;
};
```

Solo se puede con funciones declaradas con `function` o variables `let` (por ejemplo `trX`); las `const` no se reasignan. El nombre de la original guardada debe ser único (`pg0ox`, `vE0ox`, `docDatosOb`).

**Ganchos `V37.*`.** Listas de funciones que el motor llama en su punto; un módulo hace `V37.ficha.push((P) => html)`:
- `comp(S)`: al cargar o crear partida (migración de guardados).
- `def(W)`: valores por defecto del borrador del creador.
- `costo(W)`, `sem(W)`: multiplicador de costo y semanas extra de producción.
- `mods(P, add)`: crítica y público.
- `ventas(P)`: multiplicador de ventas.
- `prod(P, W)`: al arrancar la producción.
- `ficha(P)`: HTML extra en la ficha de la obra (así entra la vida comercial).
- `estreno(P)`: al estrenar.
- También `err`, `dib`, `pir`, `pirP` y `premio`.
- Eventos del motor con `on("semana" | "mes" | "anual", fn)`.

**Acciones e interfaz.**
- Los botones llevan `data-a` (acción) y `data-v` (valor). Un clic llama a `act(a, v, el)`, que ejecuta `ACT[a](v, el)`. Nueva acción: `ACT["miaccion"] = (v) => {…}`. Revisa que el nombre no exista: dos acciones con el mismo nombre se pisan (pasó: la «Rueda de prensa» de una convención organizaba tu propio Fest, y marcar un idioma de doblaje pedía un préstamo).
- `bt(a, v, texto)` crea un botón; `ic(nombre)` un ícono.
- `pg()` vuelve a dibujar la pestaña actual; `irA(pestaña, sub)` navega; `op(html)` abre una hoja (ventana) y `cx()` la cierra; `det(id)` abre la ficha de una obra; `toast(texto)` muestra un aviso.

**Traducción (capas y regla de idempotencia).**
- El texto del juego se escribe **en español**.
- **Inglés:** diccionario del motor y `trTxt`, aplicados por un observador de cambios del DOM cuando `IDI == "en"`. `L37(es, en)` elige entre dos literales; `T40(es, en)` además registra el par en el diccionario.
- **Francés y portugués:** `DIC_FR` y `DIC_PT` (en `i_dic*.js`) y `trX`, aplicados por otro observador. Con `CFG.idi` en `fr` o `pt`, `IDI` sigue en `es`: el juego genera español y la capa lo traduce. También traduce el texto dibujado en canvas.
- **`tx4(es, en, fr, pt)`:** literal en los cuatro idiomas. Se pone dentro de `<span translate="no">` para que ninguna capa lo vuelva a traducir. Lo mismo para nombres propios.
- Plantillas: los números van como `#` en las claves («# años», «crítica #»).
- **Regla de idempotencia:** para todo texto, traducirlo dos veces debe dar lo mismo que una. Si no, el observador entra en un ciclo y la pantalla se congela (pasó con el espacio francés antes de «:», «sem.» que sumaba puntos, «reality show show», «Listo» → «Pronto» → «Em breve»). Al agregar textos o traducciones: ningún valor traducido puede ser a su vez una clave que cambie, no agregues separadores que ya existen y corre `estable.js` en `fr`, `pt` y `en` (debe salir vacío).

**Azar determinista.**
- `semilla(texto)` convierte un texto en el estado de un generador; `S.rng` es el estado de la partida y `R()` saca el siguiente número. `ri`, `pk` y `gauss` usan `R()`.
- La misma semilla y las mismas decisiones dan la misma partida (los bots lo aprovechan con `sd`).
- **No llames `R()` al dibujar** (pantallas, fichas, canvas): cambiaría la secuencia de la partida. Para lo cosmético usa `RU` (`Math.random`) o un hash local.
- Para generar algo a pedido sin tocar la partida (como las fichas de obras rivales): guarda `S.rng`, pon `S.rng = semilla("obra|" + S.sd + "|" + clave)`, genera y restaura en un `finally`.

**Guardados compatibles.**
- La partida entera (`S`) se guarda como JSON en el almacenamiento local (claves que empiezan por `industryart.v1.`; la configuración en `ia16.cfg`).
- Campo nuevo: créalo al usarlo (`S.x = S.x || {}`) o en `V37.comp`.
- No cambies el orden de listas con índice guardado (sub-pestañas, temas, tipos): agrega al final.

**Interfaz.** Diseña y revisa a 420 px. Nada externo: la política de contenido de la página bloquea conexiones, y todo va dentro del HTML.

---

## 7. Riesgos conocidos y trabajo pendiente

**De `BITACORA.md`, «Lo que queda pendiente»**
- Probar la app en un teléfono real. Aquí no se puede: el contenedor no tiene la aceleración que necesita el emulador de Android. El envoltorio se probó en Chromium con el mismo origen y el mismo puente.
- De la versión 1.0 no se trajo «Quitar anuncios», porque esta versión no tiene anuncios.

**Otros riesgos**
- **Llave nueva:** el versionCode 17 no se instala encima del 16; hay que avisar a quien tenga instalada la anterior (exportar, desinstalar, instalar, importar).
- **`dist/` mezcla versiones:** el HTML ya es de esta ronda y el `.apk`/`.aab` siguen en el versionCode 16. Volver a armar ambos antes de entregar.
- **Pérdida de la llave o de las herramientas** si se guardan en carpetas temporales (así se perdió la anterior).
- **Repositorio público:** cualquiera puede leer el código. `LICENSE` reserva todos los derechos, pero conviene evaluar hacerlo privado (ver `SECURITY.md` y `docs/PATENTES.md`).
- **Nombres y personajes de terceros** en el contenido (hitos y catálogo de obras famosas): revisión legal antes del lanzamiento comercial (`docs/DERECHOS_DE_AUTOR.md`).
- **Archivos muy grandes:** `src/base.html` y los diccionarios pesan varios MB. Busca con `grep` y edita con reemplazos exactos (`tools/rep.py`); no los reescribas enteros.
- **Choques de nombres** entre módulos y entre acciones `ACT` (sección 6).
- **Traducciones inestables** con cada texto nuevo (sección 6).
- **Rendimiento en teléfonos modestos:** el HTML pesa casi 6 MB y la oficina anima un canvas; probar en un teléfono de gama baja.

---

## 8. Lista para cada entrega

1. **Subir el versionCode** (`VC`; el siguiente después del 17 es el 18) y, si cambia, el versionName (`VN`).
2. **Armar:** `python3 tools/build.py` (y la Edición Estudio si se entrega). `node --check dist/.code.js`.
3. **Probar:** la batería de la sección 4. Cero errores, cero textos rotos, `estable.js` vacío en `fr`, `pt` y `en`.
4. **Armar la app** con `tools/android.sh` (contraseña por `KSPASSFILE`).
5. **El juego dentro de la app es el mismo HTML:**
   ```bash
   md5sum dist/INDUSTRY_ART.html
   unzip -p dist/INDUSTRY_ART_1.0.apk assets/public/index.html | md5sum
   unzip -p dist/INDUSTRY_ART_1.0.aab base/assets/public/index.html | md5sum
   ```
   Las tres sumas deben coincidir.
6. **Validar el paquete:** `java -jar bundletool.jar validate --bundle=dist/INDUSTRY_ART_1.0.aab`.
7. **Verificar firmas:** `$BT/apksigner verify --print-certs dist/INDUSTRY_ART_1.0.apk` (la huella debe ser la de la llave de subida) y `jarsigner -verify dist/INDUSTRY_ART_1.0.aab`. Comprueba el versionCode con `$BT/aapt2 dump badging dist/INDUSTRY_ART_1.0.apk | head -1`.
8. **Huellas:** `sha256sum` de los tres archivos, anotadas en `docs/DERECHOS_DE_AUTOR.md` (tabla nueva por versión) y en `BITACORA.md`.
9. **Actualizar `BITACORA.md`:** qué cambió, cómo se probó, versionCode y lista de lanzamiento. Completa «Cambios de esta ronda» en este documento.
10. Commit, etiqueta de la versión y copia de los tres archivos fuera del repositorio.

---

## Cambios de esta ronda

Versión 1.0, versionCode 17. El detalle está en `BITACORA.md` («Ronda de cierre»).

- **Oficina en píxeles:**
  - `z_ofi2.js` dibuja tu oficina en vista cenital de tres cuartos, con cámara que sigue al personaje, joystick en pantalla completa, botón de acción, rayo (+1 semana), minimapa y cuatro puertas.
  - `z_ofi.js` dibuja los departamentos en isométrica, el pasillo, el edificio y la ventana de personalizar.
  - Para mover algo de sitio en la oficina, edita `oxSalaTD()`: las celdas ocupadas y las de uso se calculan solas (`oxRejilla`).
- **Vida comercial** (`z_vida.js`): acciones de la industria por medio, etapa y época en la ficha de cada obra. Pagan a la línea `vida` de las finanzas, con fatiga si se repiten y desgaste por edad en videojuegos.
- **Seguridad:**
  - Política de contenido en `src/base.html`.
  - WebView endurecido en `MainActivity.java`, y `usesCleartextTraffic="false"`.
  - `android.sh` sin contraseña escrita: usa `KSPASS` o `KSPASSFILE`.
  - `.gitignore` deja fuera llaves y secretos.
  - Se agregaron `LICENSE` y `SECURITY.md`.
- **Llaves:**
  - La llave anterior se perdió. Desde el versionCode 17 se usa `industryart` (RSA 4096, CN=OneZero, O=Infinite Tree).
  - La Edición Estudio usa `industryart-estudio`.
  - Ninguna está en el repositorio.
  - Quien tenga la versión 16 debe exportar la partida, desinstalar e instalar la nueva.
- **Edición Estudio:** se arma con `ED=estudio OUT=dist/INDUSTRY_ART_Estudio.html python3 tools/build.py`, y la app con `APPID=com.industryart.estudio NOMBRE="INDUSTRY ART Estudio" KSALIAS=industryart-estudio`.
- **Traducción:** los nombres dentro de bloques `translate="no"` (parque de una franquicia, sellos de música) pasan por `trVis()` para salir en el idioma del jugador.
- **Pruebas de cierre:**
  - Prueba de estrés en español, inglés, francés y portugués.
  - Partidas 1700–2300 sin errores ni quiebra.
  - Prueba de interacción de la oficina.
  - Vida comercial en los seis medios.
  - Cero bloqueos de la política de contenido.
