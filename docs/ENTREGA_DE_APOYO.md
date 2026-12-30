# Entrega del asistente de apoyo (cierre)

Este documento reúne todo lo que hizo este asistente de apoyo en la rama `claude/industry-art-v40-final-mrx6ve`. Es para que la IA central del proyecto lo verifique y complete lo que falte.

Se entrega tal como quedó, sin terminar trabajos en curso. La última versión publicada es la del commit `637fddf`. Después de ese commit no hay cambios sin guardar.

---

## 1. Estado al cerrar

| Qué | Estado |
|---|---|
| Versión | 1.0, versionCode 17 (versionName 1.0) |
| Rama | `claude/industry-art-v40-final-mrx6ve`, con 46 commits sobre `main` |
| `main` | Solo tiene «Initial commit» (`980913c`). **No se actualizó:** nadie lo autorizó de forma explícita. |
| Último commit | `637fddf`: apps firmadas de las dos ediciones, huellas y pruebas finales |
| Entregables en `dist/` | `INDUSTRY_ART.html`, `INDUSTRY_ART_1.0.apk`, `INDUSTRY_ART_1.0.aab`, `INDUSTRY_ART_Estudio.html`, `INDUSTRY_ART_Estudio_1.0.apk`, `INDUSTRY_ART_Estudio_1.0.aab` |
| Huellas SHA-256 | En `docs/DERECHOS_DE_AUTOR.md`, tabla «versionCode 17» |
| Trabajo interrumpido | El enlace web para jugar en línea (sección 5.1) |

---

## 2. Qué se hizo, por commit

Los commits anteriores a `baded05` (versiones 1 a 16) están descritos uno por uno en `BITACORA.md`. Lo de la última ronda:

### `258c96d`: oficina en píxeles, vida comercial, seguridad y Edición Estudio
- **Oficina en píxeles** (`src/mod/z_ofi.js`, `src/mod/z_ofi.css`):
  - Seis salas en perspectiva isométrica.
  - Estaciones que abren las pantallas que ya existían, personaje que camina (BFS por la cuadrícula) y personal trabajando.
  - Burbujas de la semana, personalización guardada en `S.ofx`, pantalla completa y vista del edificio por pisos.
- **Vida comercial** (`src/mod/z_vida.js`):
  - Acciones de la industria según el medio, la etapa y la época, en la ficha de cada obra.
  - Fatiga si se repiten; desgaste por edad en videojuegos.
  - Lo que pagan va a la línea `vida` de las finanzas.
- **Seguridad:**
  - Política de contenido (CSP) en `src/base.html`.
  - WebView endurecido en `android/src/com/industryart/juego/MainActivity.java`: corta pedidos a otros sitios y solo abre afuera enlaces https o de correo tocados por el jugador.
  - `usesCleartextTraffic="false"` en el manifiesto.
  - `tools/android.sh` sin contraseña escrita: usa `KSPASS` o `KSPASSFILE`.
  - `.gitignore` deja fuera llaves y secretos.
  - Se agregaron `LICENSE` y `SECURITY.md`.
- **Edición Estudio:** `tools/build.py` acepta `ED=estudio OUT=...`, y `android.sh` acepta `APPID`, `NOMBRE` y `KSALIAS`.
- `README.md` reescrito y `BITACORA.md` con la sección «Ronda de cierre».

### `4edef47`: oficina en vista cenital y documentos
- **Tu oficina en vista cenital** (`src/mod/z_ofi2.js`, nuevo), pedida con una captura de referencia:
  - La perspectiva es de tres cuartos, con un diseño propio que no copia ningún juego.
  - Cámara que sigue al personaje, joystick en pantalla completa, botón de acción, rayo (+1 semana), minimapa y panel con caja, producciones y fans.
  - Cuatro puertas: Creación al norte, Talentos al oeste, Negocios al este y Mundo al sur.
  - Lámparas, máquinas, pizarra y ventana cambian con la época.
- **Las salas isométricas quedan como departamentos** fuera de la oficina. Su puerta lleva de vuelta a la oficina, y al volver se entra por la misma puerta.
- **Cambios en `z_ofi.js`:**
  - `oxRejilla()` es la parte común de celdas ocupadas y celdas de uso (paredes R, L, E y S).
  - Ganchos para la vista cenital en `oxPinta`, `oxToca`, `oxSala` e `oxIni`.
  - El bucle se pausa con una ventana abierta.
- **Traducción:** `trVis()`, en `src/mod/x_idea.js`, traduce los nombres dentro de bloques `translate="no"`. Se aplicó a la franquicia del parque, al tipo de grupo en los sellos de música y al botón «Documento de la historia».
- **Documentos en `docs/`**, escritos con ayuda de dos asistentes de apoyo y revisados aquí:
  - `BIBLIA.md`, `DERECHOS_DE_AUTOR.md`, `RECLAMO_DE_DERECHOS.md`, `PATENTES.md`, `MERCADO_Y_FUTURO.md`, `RELEVO.md` y `README.md`.

### `637fddf`: apps firmadas, huellas y pruebas
- Las dos ediciones se armaron y firmaron con versionCode 17.
- Se corrigió un error de compilación en `MainActivity.java`: la variable `e` estaba repetida en `shouldInterceptRequest`.
- Las huellas quedaron en `docs/DERECHOS_DE_AUTOR.md` y las pruebas en `BITACORA.md`.

---

## 3. Qué se verificó (y qué no)

**Verificado con la versión final:**
- `node --check dist/.code.js` correcto.
- Prueba de estrés en español, 1990–2008 en teléfono: 3.520 pulsaciones, 0 errores, 0 textos rotos.
- Prueba de estrés en francés, 2060–2080 en pantalla ancha: 3.566 pulsaciones, 0 errores.
- `tools/estable.js pt`: vacío.
- Vida comercial: 45 acciones en los seis medios, 0 errores.
- **Oficina en vista cenital:**
  - Tocar un mueble, caminar y abrir. Tocar el suelo.
  - Botón de acción (calendario), rayo (+1 semana) y minimapa (Negocios).
  - Volver por la puerta, joystick con choque contra los muebles y salida por la puerta norte.
  - Flechas, ascensor, edificio, personalizar y cambio de idioma.
  - Todo sin errores.
- **Edición Estudio:** abre en la oficina a pantalla completa (`IA_ED=estudio`, `OXS.full=1`).
- **Como jugador, en un Pixel 7 emulado, desde el archivo:** portada → Nueva partida → cinco pasos → Empezar → la partida arranca con la oficina. Sin errores ni bloqueos de la política de contenido.
- **Apps:**
  - El HTML de cada app es idéntico al de `dist/` (MD5 igual).
  - `bundletool validate` = 0 y `jarsigner` verificado.
  - `apksigner` muestra el firmante CN=OneZero, O=Infinite Tree.
  - `aapt` muestra `com.industryart.juego` y `com.industryart.estudio`, versionCode 17.

**Verificado antes de la vista cenital** (misma ronda; conviene repetirlo):
- Prueba de estrés: español 1995–2012, inglés 2040–2060, francés 1890–1910 y portugués 1960–1980, sin errores.
- Partidas automáticas 1700–1800, 1800–1900, 1900–2000, 2000–2120 y 2120–2300, sin errores ni quiebra.
- Política de contenido: 0 bloqueos en todas las pestañas.

**No verificado:**
- `estable.js` en francés e inglés con la versión final.
- Prueba de estrés en inglés y portugués con la versión final.
- La app en un teléfono real: aquí no hay emulador de Android.
- Navegadores distintos de Chromium (Safari, Firefox).

---

## 4. Llaves de firma (sin secretos)

| Edición | Archivo | Alias | Huella SHA-256 del certificado |
|---|---|---|---|
| Principal | `industryart.jks` (PKCS12, RSA 4096) | `industryart` | `36:49:BB:4D:76:64:4B:CC:3B:45:80:41:86:9C:8F:DE:D8:D4:4D:58:5C:55:75:9B:B4:34:37:F1:52:20:05:0C` |
| Estudio | `estudio.jks` (PKCS12, RSA 4096) | `industryart-estudio` | `29:56:DD:D0:AB:78:76:A1:2C:B3:ED:11:CC:34:14:F2:1D:EA:8D:46:1C:ED:9E:2D:7A:D6:D6:6D:12:1F:E5:5E` |

- Las dos tienen el titular «CN=OneZero, O=Infinite Tree».
- Se le entregaron al dueño del proyecto por privado el 17 de diciembre de 2026, con sus contraseñas. **No están en el repositorio ni deben estarlo.**
- **La llave de la versión 16 se perdió** cuando se borró el espacio temporal donde se armaba la app. Quien tenga la versión 16 instalada debe exportar la partida, desinstalar, instalar la 17 e importarla.

---

## 5. Pendiente para la IA central

### 5.1 Enlace web para jugar (interrumpido)
- **El problema:** el dueño reportó que la versión web «no se ejecuta» desde los enlaces de descarga.
- **La causa:** los enlaces `github.com/.../raw/...` sirven el HTML como texto plano, así que el navegador muestra el código en vez de correr el juego.
- **El juego en sí funciona:** descargado y abierto como archivo, se probó como jugador (sección 3).
- **Qué falta:** servirlo con tipo `text/html`. La vía más simple es activar GitHub Pages en el repositorio (Settings → Pages → rama). Quedaría en una dirección como `https://<usuario>.github.io/UnoCero/dist/INDUSTRY_ART.html`.
- Este asistente no pudo cambiar ajustes del repositorio: el proxy devuelve 403.
- En el teléfono, algunos visores de archivos HTML no ejecutan JavaScript. Hay que abrirlo con Chrome.

### 5.2 Decisiones del dueño
- Actualizar `main` con esta rama.
- El historial de commits registra la herramienta con la que se hicieron. El código y el zip (`git archive`) no tienen rastros de IA. Si se quiere un historial limpio, hay que subir el zip a un repositorio nuevo.
- **Ajustes recomendados del repositorio** (público):
  - Aviso privado de fallos.
  - Protección de `main`.
  - Verificación en dos pasos.
  - Valorar hacerlo privado.

### 5.3 Para revisar o mejorar
- **Oficina en la tarjeta del teléfono:** con la escala mínima de 2 se ve una parte de la sala y la cámara sigue al personaje. En pantalla completa se ve todo el alto. Se puede ajustar la escala o el tamaño de la sala (15 × 10 en `oxSalaTD()`).
- **Joystick:** solo en pantalla completa, para no bloquear el desplazamiento de la página.
- **Documentos legales:** `PATENTES.md`, `DERECHOS_DE_AUTOR.md` y `RECLAMO_DE_DERECHOS.md` son guías, no asesoría legal. Conviene que los revise un abogado.
- **Mercado:** las cifras de `MERCADO_Y_FUTURO.md` son estimaciones con sus fuentes enlazadas. Hay que verificar las fechas de festivales y eventos de Steam antes de usarlas.
- **Pruebas por repetir:** las de la sección 3 que no se hicieron con la versión final.

---

## 6. Cómo reproducir

```bash
python3 tools/build.py                                            # dist/INDUSTRY_ART.html y dist/.code.js
node --check dist/.code.js
ED=estudio OUT=dist/INDUSTRY_ART_Estudio.html python3 tools/build.py
node tools/monkey.js 1990 2008 412 es                             # prueba de estrés
node tools/estable.js pt salida.txt                               # debe quedar vacío
node tools/run.js 'await BOT.correr({y0:1990,y1:2010}); return 1' # partida automática
```

**App Android:**
- Necesita Java, las build-tools de Android 34 (variable `BT`), el `android.jar` de la plataforma 36 y bundletool. No están en el repositorio.

```bash
BT=<build-tools> VC=18 KSPASSFILE=<archivo con la contraseña> \
  tools/android.sh dist/INDUSTRY_ART.html dist/INDUSTRY_ART_1.0 <industryart.jks> <android.jar> <bundletool.jar>

BT=<build-tools> VC=18 APPID=com.industryart.estudio NOMBRE="INDUSTRY ART Estudio" KSALIAS=industryart-estudio \
  KSPASSFILE=<archivo> tools/android.sh dist/INDUSTRY_ART_Estudio.html dist/INDUSTRY_ART_Estudio_1.0 <estudio.jks> <android.jar> <bundletool.jar>
```

El siguiente versionCode es el 18. La lista completa de cada entrega está en `docs/RELEVO.md`, sección 8.

---

## 7. Memorias de trabajo

Lo que este asistente aprendió y aplicó durante el proyecto, para que no se pierda al cerrarlo.

### Indicaciones del dueño
- La versión final se llama **1.0**: nada de «V40» ni «V41» en lo que se entrega.
- Los créditos dicen solo «OneZero · Infinite Tree».
- El código del juego va **sin rastros de uso de IA**: ni nombres de herramientas ni de modelos en los archivos.
- Idiomas: español, inglés, francés y portugués.
- **Forma de trabajar:**
  - Poco texto en el chat y sin capturas de pantalla.
  - Como máximo dos asistentes de apoyo y dos navegadores Chromium a la vez.
  - Pruebas en Chromium.
- No eliminar nada de lo hecho: mejorar y adaptar.
- **Seguridad:** sin fugas. Llaves y contraseñas nunca en el repositorio, que es público.
- **Pedidos pendientes de la última ronda:**
  - Modernizar cine, series, videojuegos, teatro, música y libros sin perder nada. La vida comercial es la primera parte.
  - Dos ediciones, la original y otra «con firmas diferentes». Ya están: principal y Estudio.

### Cómo está hecho el juego
- **Armado:** `src/base.html` más `src/mod/*.js` y `*.css`, que `tools/build.py` inyecta en orden alfabético en un solo HTML.
- **Cambiar funciones:** las declaraciones `function` se pueden reasignar (patrón de envoltura: `const f0 = f; f = function () {...}`). Las `const` no.
- **Ganchos:**
  - `V37.ficha` para agregar tarjetas a la ficha de una obra.
  - `on("semana", fn)` para algo que pasa cada semana.
  - `ACT[nombre]` para los botones `data-a` / `data-v`, y `act(a, v)` para llamarlos desde código.
- **Funciones útiles:**
  - Navegación: `irA(tab, sub)`; ventanas: `op()` y `cx()`; volver a dibujar: `pg()`.
  - Dinero: `gana(cat, n)` y `gasta(cat, n)`. Fecha: `yr()`, `wk()` y `fechaR(t)`.
- **Idiomas:**
  - `tx4(es, en, fr, pt)` para textos en los cuatro idiomas.
  - Los bloques con `translate="no"` no los traduce el traductor de pantalla: dentro de ellos se usa `tx4` o `trVis()`.
  - Cada texto nuevo debe salir estable en `tools/estable.js`.
- **Datos:**
  - Obras en `S.pj`. `P.m` es el medio (0 cine, 1 series, 2 videojuegos, 3 teatro, 4 música, 5 libros) y `P.st` la etapa (0 producción, 1 lista, 2 marketing, 3 en mercado, 4 archivo).
  - En producción, `P.pl` son las semanas que faltan y `P.pw` el total.
  - Talentos en `S.tl`, personal en `S.stf`. Configuración en `CFG`, que se guarda con `cfgSv()`.
- **Pruebas sin interfaz:**
  - `?bot=1` en la dirección, y `BOT.nueva({...})` o `BOT.correr({y0, y1, est, sd})`.
  - Para probar como jugador hay que pasar por la portada sin `?bot`.

### Oficina
- **Tu oficina (vista cenital):**
  - Se define en `oxSalaTD()` y se dibuja en `oxPintaTD()`. Baldosa de 16 px y pared de 26 px de alto.
  - Se pinta en un lienzo pequeño que se amplía en número entero: escala mínima 2, o 1 en la vista previa.
  - El fondo fijo va en caché (`OXS.tdC`). Muebles y personas se ordenan por el borde inferior.
- **Departamentos (isométricos):** `oxSalaDef()`; `oxOrden()` ordena por huellas, para que las mesas anchas no tapen a la gente.
- `OXS.ui` guarda los botones dibujados en el lienzo (minimapa, acción, rayo). `oxUI()` los atiende antes que el resto de los toques.
- **Errores ya resueltos, que no deben volver:**
  - Usar `>>>` (no `>>`) al tomar bits del hash, para no sacar índices negativos.
  - Para tocar muebles, usar polígonos exactos y no cajas.
  - Los letreros de puerta van en píldoras de color, legibles sobre paredes claras.

### Android
- **La app** es propia, sin anuncios ni compras, con un solo permiso (Internet). Sirve el juego desde los assets con el host interno `HOST`.
- **Las dos ediciones** se distinguen con `APPID` (`--rename-manifest-package`) y `NOMBRE` (`app_name`).
- **Firma:** el .apk con `apksigner` (sin v4) y el .aab con `jarsigner`. La contraseña siempre por variable de entorno o archivo.

### Herramientas del entorno
- **Archivos temporales:** el espacio temporal del contenedor se borra solo. Las herramientas de Android y las llaves deben guardarse fuera de él; así se perdió la llave de la versión 16.
- **Ajustes del repositorio:** GitHub solo se usa por REST (`gh api`), y el proxy rechaza los cambios de ajustes del repositorio (403).
