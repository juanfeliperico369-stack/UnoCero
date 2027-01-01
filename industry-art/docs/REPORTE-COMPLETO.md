# Industry Art · Reporte completo del videojuego

Al 31 de diciembre de 2026. Versión **4.1.0 «Barra»**. Creado por OneZero · Infinite Tree. Reemplaza a `REPORTE-DE-ACTUALIDAD.md` (28‑dic), que queda como historia.

## 1. Qué es

Dirige un estudio de arte durante seis siglos, de 1700 a 2300. Cine, series, videojuegos, teatro, música y libros comparten talentos, dinero, franquicias y el calendario real de cada época. Es un solo archivo HTML, sin red y sin librerías, en 11 idiomas. Hay app para Android, Windows, Mac y Linux, más iPhone en simulador y la web.

**Lo que lo hace distinto:** cada decisión enseña algo real sin sentirse como una clase. Además, ahora se puede jugar sin mirar: en la barra de tareas o en las notificaciones.

## 2. Qué trae hoy

| Parte | Qué es | Desde |
|---|---|---|
| Estudio de seis medios | Obras con ficha, guion, reparto, producción, estreno, premios, piratería, archivo, secuelas y franquicias | 1.0 |
| Seiscientos años | Precios con índice real, tecnologías en su año, población, calendario y fiestas | 1.0 |
| Negocios | Banco, distribución, canal de TV, streaming, construcciones, inventos, inversiones e imperio | 1.0 |
| Oficina en píxeles | Vista desde arriba con ambones, cuatro puertas, edificio, ambientes (Aventura, Bastión, Arcade, Archipiélago…), vestuario y mando | 1.0.1 a 1.0.4 |
| Vida comercial | Demo, beta, preventa, parches, DLC, temporadas, eSports, sencillos, giras, vinilo y servicio en vivo | 1.0.2 y 1.0.3 |
| La Ruta | 100 niveles, 198 piezas, historia en viñetas, cinemáticas y El diario de hoy | 3.0 a 3.2 |
| Diseño vivo | 46 corrientes que cambian con la época, la estación y el ánimo del estudio | 3.0 |
| Oficio | Seis tipografías libres, elenco propio y hechura por época | 3.1 |
| Toda pantalla | De relojes a monitores de 3440 px, con botones o gestos | 3.2 |
| Talleres de moda y aparatos | 24 encargos con hecho real, cuatro finales, encargos sin fin y Like Book | 4.0 |
| Modo fácil y economía por época | Una obra en tres decisiones; el cine cuesta lo de su década | 4.0 |
| **Modo barra** | La tira del estudio sobre la barra de tareas, en ventana flotante o en las notificaciones | **4.1** |
| **Chispazos** | Ideas que aparecen sobre el equipo y hay que atrapar a tiempo, con racha | **4.1** |
| **Turnos de enfoque** | 25 minutos reales en los que el estudio trabaja contigo y rinde más, con días seguidos | **4.1** |
| **Rueda de mando y hoja de controles** | Ocho acciones a un gesto, con teclado, toque o mando (`CONTROLES.md`) | **4.1** |

## 3. Cómo se juega en cada aparato

| Aparato | Cómo |
|---|---|
| Teléfono | Toque y gestos; mantener «+1 sem» abre la rueda; el estudio puede quedar en las notificaciones al salir |
| Computador | Teclado, ratón o mando; modo barra sobre la barra de tareas con botones en la miniatura del ícono (Windows) |
| Navegador | Todo lo anterior; la tira sale a una ventana flotante en Chrome y Edge |
| Televisor o consola con navegador | Mando completo (palanca, A, B, Start, LB, Y, Select) |

## 4. Modelo de negocio

- **Normal:** gratis, con un anuncio por nivel y compras opcionales. Todo se puede ganar jugando.
- **De Pago (Completo):** USD 4,99, sin anuncios y con todo abierto. Es para Steam, Epic, GOG y Microsoft.
- **DLC «Moda & Tech»:** en computador, se propone USD 1,99; gratis en móvil y web.
- **La 4.1 no vende nada nuevo.** Los chispazos y los turnos dan fans y prestigio, nunca dinero que se compre.

## 5. Estado

| Parte | Estado |
|---|---|
| Juego, Ruta, oficina, talleres y modo barra | Completado |
| Español, inglés, francés y portugués | Completado. Los textos nuevos de la 4.1 traen los cuatro |
| Siete idiomas en beta | En proceso (nadie nativo los ha leído) |
| Web | Publicada en la versión 4.1.0 |
| Android | APK y AAB 4.1.0 (`versionCode 48`) compilados y firmados con la llave del 17‑dic (4B:BB…), por decisión del autor. Para Google Play falta firmar con la original (FC:F2…) |
| Windows, Mac y Linux | Código listo. Se arman con `escritorio/armar.py` o la integración continua |
| iPhone | En pausa por pedido del autor |
| Probadores, tiendas y cuentas | No completado (autor) |

## 6. Pruebas de esta entrega (31‑dic)

`build/comprobar.sh` completo:
- Botones: 494 acciones, 0 errores.
- Oficina: TODO OK en es, en, fr y pt.
- Sin errores: talleres, compras, idiomas, cinemáticas, música y pantallas hasta 3440 × 1440.

Prueba propia del modo barra en Chromium: entra con `B`; el chispazo aparece y se atrapa; el botón pasa la semana; el turno de enfoque termina y premia; la rueda (9 botones) pasa la semana con `1`; la hoja abre con `?` y cierra con `Esc`; la acción de notificación pasa el tiempo. 0 errores.

Compilado: `Aviso.java` contra Android 35. `main.js` y `preload.js` de escritorio con `node --check`.

App de Linux empaquetada, abierta de verdad: el modo barra acopla la ventana abajo (1600 × 132, siempre encima), un botón externo pasa la semana y al salir vuelve a su tamaño, sin errores. Windows, Mac y Linux abren y juegan en la integración continua.

**No probado:** teléfono real (notificaciones), botones de la miniatura en un Windows real y ventana flotante en un Chrome con pantalla.

## 7. Fortalezas y riesgos

- **Fortalezas:** profundidad real, historia verdadera, cero red y cero datos personales. Arte propio. Ahora se puede jugar mientras se trabaja, algo que pocos simuladores de gestión ofrecen.
- **Riesgos:**
  - Que nadie se entere. Es el mayor: la comunidad no ha empezado.
  - Teléfonos modestos en partidas muy largas.
  - Idiomas en beta.
  - En Android, el sistema puede cerrar la app en segundo plano. Entonces el botón de la notificación la abre en lugar de jugar por detrás.

## 8. Lo que sigue

1. **Autor:** compilar y firmar el APK 48 (`android/paquetes.sh`), probarlo en tres teléfonos y crear las cuentas de las tiendas.
2. **Autor:** si quiere capturas de videos concretos, pasar los enlaces con minuto y segundo (`INVESTIGACION.md` 6).
3. **IA:** fase 9, reimaginar con la opinión de los probadores; luego la auditoría final.
4. **Idea para después:** un «reto de la semana» que salga en la tira del modo barra.
