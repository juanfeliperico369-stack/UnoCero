# Industry Art · Plan vivo por fases

Plan flexible: se vuelve a pulir lo que quede atrás y se suman ideas nuevas. Estados: **Completado**, **En proceso**, **No completado**.

## Pedidos del autor

| Fecha | Pedido | Qué se hace | Estado |
|---|---|---|---|
| 17‑dic | Oficina central con ambones, cuatro puertas a los departamentos, edificio, personalización | Motor de oficina, cuartos isométricos, edificio, Personalizar | Completado |
| 19‑dic | Oficina con perspectiva tipo mazmorra en píxeles (referencia: un roguelike de acción y un simulador de estudio), híbrida y original; los cuartos quedan fuera de la oficina | Bastión: cámara cercana, muros gruesos, contorno, sombras, gente en racha con llamas y +puntos | Completado (1.0.1) |
| 17‑dic | Seguridad sin fugas | CSP en el HTML, app Android endurecida, llaves fuera del repositorio | Completado (1.0.1) |
| 17‑dic | Dos versiones (Original y la mejorada) con firmas distintas, APK y web | Original `com.onezero.industryart` y Estudio `com.industryart.estudio`, cada una con su llave | Completado (1.0.1) |
| 17‑dic | Biblia, patentes, derechos de autor y reclamo | `docs/` | Completado (falta añadir la 1.0.1 en detalle) |
| 17‑dic | Investigación de futuro, mercado y lanzamiento | `docs/MERCADO_Y_FUTURO.md` | Completado |
| 17‑dic | Revisar las industrias (videojuegos y música primero, luego las demás) contra cómo funcionan hoy y cómo las adaptan otros juegos, sin quitar nada | Vida comercial traída (demo, beta, preventa, parches, DLC, temporadas, eSports, suscripción, sencillos, playlists, retos virales, vinilo, sincronización, giras…). Servicio en vivo de videojuegos (1.0.3): ingreso semanal que decae, costo fijo, balance en la ficha y cierre automático tras 12 semanas en pérdida. Acceso anticipado y streaming de música ya existían en el motor base (plan de salida «Acceso anticipado → versión final» y ventana «Catálogo por suscripción»); no se duplican | Completado (1.0.3) |
| 17‑dic | Vida comercial de las obras (rama alterna) en la línea definitiva | `build/vida_1_0.js`: panel en la ficha de cada obra con las jugadas reales de cada industria | Completado (1.0.2) |
| 25‑dic | Juego terminado (3.0): gratis con compras, todo se gana jugando, un anuncio por nivel, versión de Pago a USD 3 sin anuncios | La Ruta (100 niveles, 198 piezas), tienda, plan Normal y Completo, compras y anuncios en Android | Completado en código. En proceso: identificadores de AdMob y productos en las tiendas (solo el autor) |
| 25‑dic | Estética de novela gráfica con vectores 2D | Diez tintas, viñetas vectoriales propias, 19 escenas | Completado |
| 25‑dic | El diseño principal de la 1.0 queda por defecto y los diseños cambian solos con la época y otras variables | Diseño vivo (`build/ruta/vivo_3_0.js`): 46 corrientes, estación, ánimo del estudio y medio más fuerte. Museo del diseño | Completado |
| 25‑dic | Cinemáticas para las historias | `build/ruta/cine_3_0.js`: comienzo, 10 aperturas, 10 cierres, 26 acontecimientos y créditos | Completado |
| 25‑dic | Referencias culturales en los diseños, como los datos curiosos | Cada corriente trae un dato real en `build/ruta/corrientes.txt` | Completado |
| 25‑dic | Más idiomas | 11: es, en, fr, pt y, en beta, de, it, ru, zh, ja, ko, tr | Completado. No completado: revisión por hablantes |
| 25‑dic | Mejorar la música | 42 piezas con instrumentos por síntesis, sala y volumen parejo (`build/musica/`) | Completado. Falta oírla en teléfonos |
| 25‑dic | Unir la propuesta de la Alternativa como algo opcional | Ambiente Archipiélago dentro de la oficina, a elección | Completado |
| 25‑dic | Windows, Mac y Linux | `escritorio/` arma los tres paquetes | Completado sin firmar; abierto y jugado en Windows, Mac y Linux (3.2.2) |
| 25‑dic | iPhone | Compras con StoreKit 2 (`ios/IndustryArt/Tienda.swift`) | En proceso: hay que compilarlo en un Mac |
| 25‑dic | Negocio, lanzamiento y comunidad | `NEGOCIO-LANZAMIENTO-COMUNIDAD.md` y su hoja de cálculo | Completado |
| 25‑dic | La historia para leer | `HISTORIA.md` y PDF ilustrado (`herramientas/libro.js`) | Completado |
| 25‑dic | Que los diseños no parezcan hechos por una IA: tipografías nuevas y dibujos con más carácter, detallando y sin rehacer | 3.1 «Oficio»: seis tipografías libres, elenco propio, un objeto dibujado por sección y hechura por época | Completado |
| 25‑dic | No cambiar los logos: se queda el original «IA», sin el fantasmita | 3.1.1: logo original en el juego, la web y todas las apps | Completado |
| 25‑dic | Terminar lo que falte y optimizar | Los 26 acontecimientos a mano en los siete idiomas; código aligerado (750 KB menos) | Completado |
| 25‑dic | Revisar los diez repositorios de un reel (JoltPhysics, Terrain3D, Effekseer, godot_voxel, recastnavigation, material-maker, ozz-animation, meshoptimizer, FastNoise2, The-Forge) | Ninguno sirve aquí: son para 3D nativo o Godot y este juego es 2D sin dependencias. Para Motor City 6, Run City y Turno Cero convienen meshoptimizer, recastnavigation y JoltPhysics, que tienen versión web | Completado |
| 25‑dic | Optimizar y adaptar a toda pantalla, con botones o gestos, sin que se mueva como una página | 3.2 «Pantalla» (BIBLIA 13.7) | Completado. No completado: verlo en teléfonos reales |
| 25‑dic | Dejarlo listo para lanzar | Paquetes 3.2.2, página de privacidad, fichas, capturas y lista de productos (`herramientas/kit.js`, `privacidad.js`) | Completado lo que no pide las cuentas del autor |
| 25‑dic | Plan de comunidad desde cero para pasar la prueba de Google | `COMUNIDAD-DESDE-CERO.md`, `TEXTOS-LISTOS.md`, 46 publicaciones, 4 videos y El diario de hoy | Completado el plan. No completado: ejecutarlo |
| 26‑dic | Prompt para que otra IA audite todo y deje sus anotaciones, con la reflexión y el negocio definitivo | `auditoria/PROMPT-AUDITORIA.md`; armado, pruebas y textos listos para auditar | Completado el prompt. No completado: la auditoría |
| 26‑dic | Publicar y actualizar todo | 3.2.2: web, Android, computador e iPhone | Completado |
| 26‑dic | Mudar todo a un repositorio privado y dejar público solo lo público | Falta crear el repositorio privado | En proceso |
| 25‑dic | Repositorios limpios y privados; público solo el juego | La rama se subió a UnoCero por decisión del autor (25‑dic) mientras se hace la mudanza | En proceso |
| 25‑dic | Los archivos 1.0 del autor son los definitivos; entregar la versión nueva con todo lo pedido y una alternativa con la propuesta | 2.0 y Alternativa 2.0 sobre `definitiva-1.0/`, web, APK, AAB e IPA sin firmar | Completado (falta probar en teléfonos reales) |
| 22‑dic | Seguir y entregar APK y link web | 1.0.4: mando (gamepad) en la oficina; web publicada en gh-pages | Completado |
| 22‑dic | Continuar y estabilizar | 1.0.3: servicio en vivo, prueba de botones (500 acciones, 0 errores) y de la oficina, dos ediciones rearmadas | Completado |
| 21‑dic | Estabilizar el proyecto para los siguientes pasos | Todo en una rama, armado reproducible, relevo y plan al día | Completado |
| 20‑dic | Compartir skills y plugins con instrucciones para cada IA | `CLAUDE.md`, `AGENTS.md` y la skill `industry-art` en `.claude/skills/` y `.agents/skills/` de UnoCero | Completado (copiada a los 10 repositorios hermanos, rama `claude/eager-cerf-k4d4w0`) |

## Fases

1. **Estabilizar (1.0.1)** — Completado: una sola línea de trabajo (`claude/eager-cerf-k4d4w0`, desde `ccr-01f9f92a-e2haoe`), armado con `build/pulido_1_0.py`, dos ediciones con su APK/AAB en `dist/`.
2. **Industrias vivas** — Completado lo base (vida comercial 1.0.2 y servicio en vivo 1.0.3). Siguiente: regalías por reproducción visibles por obra y acceso anticipado con comunidad que vota, sin duplicar lo del motor: videojuegos (desarrollo por hitos, acceso anticipado, parches y contenido descargable, plataformas y tiendas, comunidad y streamers), música (sencillos, streaming por reproducciones, listas, giras, catálogo y regalías), y luego cine, series, teatro y libros; traer la vida comercial de la rama alterna.
3. **Oficina y edificio** — En proceso: mando y teclado Completado (1.0.4, `build/oficina/ofi_mando.js`); faltan pisos del edificio que se recorren y más decoración por época.
4. **La 3.0 a la 3.2.2** — Completado en código: La Ruta, tienda, diseño vivo, cinemáticas, música, idiomas, Android, computador y el oficio de la 3.1.
5. **Probar con personas** — No completado: tres teléfonos reales, 25 probadores inscritos para que terminen 12 y corrección de idiomas.
6. **Publicar** — No completado: por fases, según `NEGOCIO-LANZAMIENTO-COMUNIDAD.md`.
