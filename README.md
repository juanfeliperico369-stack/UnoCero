# INDUSTRY ART 1.5

**Jugar en la web:** https://juanfeliperico369-stack.github.io/UnoCero/ (Edición Estudio: …/UnoCero/estudio/). APK: `dist/INDUSTRY_ART_1.5.apk` y `dist/INDUSTRY_ART_Estudio_1.5.apk`.

Simulador de un estudio de arte de 1700 a 2300: cine, series, videojuegos, teatro, música y libros. Creado por OneZero · Infinite Tree. Todos los derechos reservados (ver `LICENSE`).

## Descargas
- `dist/INDUSTRY_ART.html`: el juego completo en un solo archivo. Funciona sin conexión en cualquier navegador.
- `dist/INDUSTRY_ART_1.0.apk`: la app para instalar en Android.
- `dist/INDUSTRY_ART_1.0.aab`: la app para Google Play.
- `dist/INDUSTRY_ART_Estudio.html`, `dist/INDUSTRY_ART_Estudio_1.0.apk` y `dist/INDUSTRY_ART_Estudio_1.0.aab`: la Edición Estudio. Es el mismo juego y lee las mismas partidas, pero abre directamente en la oficina en píxeles. Se instala como otra app, con otra firma.

## Documentos
- `BITACORA.md`: qué trae esta versión, cómo se probó y la lista para el lanzamiento.
- `SECURITY.md`: cómo está protegido el juego y cómo cuidar la llave de firma.
- `docs/`: biblia del proyecto, derechos de autor, guía para reclamarlos, análisis de patentes, informe de relevo y estudio de mercado y lanzamiento.

## Desarrollo
- `src/base.html`: el motor del juego.
- `src/mod/*.js` y `src/mod/*.css`: los módulos, que se cargan en orden alfabético.
  - `z_ofi.js` es la oficina en píxeles (departamentos, pasillo, edificio y personalizar) y `z_ofi2.js`, tu oficina en vista cenital con joystick, minimapa y botones.
  - `z_vida.js` es la vida comercial de las obras.
- `python3 tools/build.py`: arma `dist/INDUSTRY_ART.html`.
- `ED=estudio OUT=dist/INDUSTRY_ART_Estudio.html python3 tools/build.py`: arma la Edición Estudio.
- `android/`: la app Android. Es una pantalla con el juego, sin anuncios, sin servicios externos y sin acceso a la red.
- `tools/android.sh`: arma y firma el `.apk` y el `.aab`.
  - La contraseña de la llave va en `KSPASS` o en un archivo indicado en `KSPASSFILE`; nunca en el repositorio.
  - `APPID` y `NOMBRE` cambian el paquete y el nombre de la app (la Edición Estudio usa `com.industryart.estudio`).

## Pruebas (necesitan Node y Playwright con Chromium)
- `node tools/run.js '<código>'`: abre el juego y ejecuta código. Por ejemplo, `node tools/run.js 'await BOT.correr({y0:1990,y1:2010}); return 1'` juega una partida automática.
- `node tools/monkey.js <año inicial> <año final> <ancho> [es|en|fr|pt]`: prueba de estrés de la interfaz. Pulsa los botones de todas las pestañas y detecta errores y textos rotos.
- `node tools/cov2.js fr salida.txt`: lista los textos que siguen sin traducir en un idioma (pestañas, creador, ajustes y plan de salida).
- `node tools/estable.js fr salida.txt`: lista los textos que cambiarían si se tradujeran otra vez. Debe salir vacío; un texto inestable haría que la traducción automática de la pantalla no terminara nunca.
