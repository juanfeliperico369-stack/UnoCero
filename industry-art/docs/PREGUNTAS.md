# Preguntas pendientes del autor

Cada una trae lo que se decidió mientras tanto. Todo se puede deshacer.

| # | Pregunta | Qué se hizo mientras tanto | Cómo se cambia |
|---|---|---|---|
| 1 | La web, ¿gradual o con todo abierto? El pedido decía las dos cosas | Gradual, igual que la Normal | `window.IA_TODO = 1` en la página |
| 2 | ¿Por dónde se reciben donaciones en la página? | El botón no aparece hasta que haya enlace | `build/enlaces.json`, campo `donar` |
| 3 | Identificadores de AdMob | Anuncios de prueba de Google, que no pagan | `android/proyecto/publicidad.properties` |
| 4 | Enlaces de las tiendas | Dicen «pronto» | `build/enlaces.json` |
| 5 | ¿Qué diseño abre el juego? | El principal de la 1.0 (Revista), con el diseño vivo encima | Ajustes › Diseño vivo |
| 6 | ¿Las cinemáticas se ven siempre? | Sí, y se pueden saltar o apagar | Ajustes › Cinemáticas |
| 7 | Polaco | Se quitó: la traducción automática salía vacía | Agregar un modelo o un traductor |
| 8 | ¿Quién corrige los siete idiomas en beta? | La historia y los 26 acontecimientos se tradujeron a mano; el resto es automático | `build/idiomas/glosario.txt` |
| 9 | Nombre que firma el juego | OneZero, como en la 1.0 | `CREADOR` en el armado |
| 10 | ¿Cómo se llama el repositorio público que tendrá solo el juego? `industry-art` choca con el viejo `INDUSTRY-ART` | Se propone `industry-art-juego` | Al crearlo |
| 11 | El repositorio viejo `INDUSTRY-ART` (V16 a V36) también es público y muestra código | No se tocó | El autor lo pone privado |
| 12 | Enlace del grupo de la comunidad y del formulario de opiniones | Los botones no aparecen hasta que haya enlace | `build/enlaces.json`, campos `comunidad` y `opinion` |
| 13 | ¿Dominio propio? | La privacidad vive en la dirección de GitHub; cambia si el juego se muda de repositorio | Un dominio, y poner ahí `app-ads.txt` |
| 14 | ¿Hindi y otros idiomas ahora? | No: son unas 20.000 líneas y en automático salen errores como los que halló la auditoría. Primero se revisan los siete en beta | Un archivo por idioma en `build/idiomas/` y otro en `build/talleres/idiomas/` |
| 15 | ¿Cuánto cuesta el DLC «Moda & Tech»? | Se propone USD 1,99 en computador; gratis en móvil y web | En cada tienda y en `herramientas/simulacion.py` |
| 16 | ¿El casino vuelve a la versión Normal? | No: puede subir la edad a 18 años en varias tiendas. Queda en la Completa | `build/seguro/facil_4_0.js` |
| 17 | ¿Las partidas viejas también cambian de economía? | No, para no dañar lo que ya jugaste | `build/seguro/economia_4_0.js` |
| 18 | ¿Se publican las descargas de computador en la página? | No todavía: pediste que lo único público fuera el juego. La página dice «pronto» | `build/enlaces.json`, campos `win`, `mac`, `linux` y `apk` |
| 19 | ¿Estudio en notificaciones también en iPhone? | No: iOS no deja botones de juego en avisos locales sin servidor, y iPhone está en pausa | `ios/` cuando vuelva |
| 20 | ¿El turno de enfoque dura 25 minutos para todos? | Sí, por ahora. Si los probadores lo piden, se puede elegir 15, 25 o 50 | `build/barra/barra_4_1.js`, `br4Foco` |
