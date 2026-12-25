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
| 8 | ¿Quién corrige los siete idiomas en beta? | La historia se tradujo a mano; el resto es automático, y los 26 acontecimientos siguen en inglés | `build/idiomas/glosario.txt` |
| 9 | Nombre que firma el juego | OneZero, como en la 1.0 | `CREADOR` en el armado |
