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
| 25‑dic | Los archivos 1.0 del autor son los definitivos; entregar la versión nueva con todo lo pedido y una alternativa con la propuesta | 2.0 y Alternativa 2.0 sobre `definitiva-1.0/`, web, APK, AAB e IPA sin firmar | Completado (falta probar en teléfonos reales) |
| 22‑dic | Seguir y entregar APK y link web | 1.0.4: mando (gamepad) en la oficina; web publicada en gh-pages | Completado |
| 22‑dic | Continuar y estabilizar | 1.0.3: servicio en vivo, prueba de botones (500 acciones, 0 errores) y de la oficina, dos ediciones rearmadas | Completado |
| 21‑dic | Estabilizar el proyecto para los siguientes pasos | Todo en una rama, armado reproducible, relevo y plan al día | Completado |
| 20‑dic | Compartir skills y plugins con instrucciones para cada IA | `CLAUDE.md`, `AGENTS.md` y la skill `industry-art` en `.claude/skills/` y `.agents/skills/` de UnoCero | Completado (copiada a los 10 repositorios hermanos, rama `claude/eager-cerf-k4d4w0`) |

## Fases

1. **Estabilizar (1.0.1)** — Completado: una sola línea de trabajo (`claude/eager-cerf-k4d4w0`, desde `ccr-01f9f92a-e2haoe`), armado con `build/pulido_1_0.py`, dos ediciones con su APK/AAB en `dist/`.
2. **Industrias vivas** — Completado lo base (vida comercial 1.0.2 y servicio en vivo 1.0.3). Siguiente: regalías por reproducción visibles por obra y acceso anticipado con comunidad que vota, sin duplicar lo del motor: videojuegos (desarrollo por hitos, acceso anticipado, parches y contenido descargable, plataformas y tiendas, comunidad y streamers), música (sencillos, streaming por reproducciones, listas, giras, catálogo y regalías), y luego cine, series, teatro y libros; traer la vida comercial de la rama alterna.
3. **Oficina y edificio** — En proceso: mando y teclado Completado (1.0.4, `build/oficina/ofi_mando.js`); faltan pisos del edificio que se recorren y más decoración por época.
4. **Pulido y auditoría final** — No completado: prueba completa (HTML, APK, links, documentos) solo cuando el autor lo pida.
5. **Publicación** — En proceso: web 2.0 en `gh-pages` (Completado); Play Store con la llave de la Original (No completado).
