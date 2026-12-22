# INDUSTRY ART · Plan por fases (vivo)

Plan flexible: cada fase se puede reabrir si aparece una falla o una idea mejor. Estados: **Completado**, **En proceso**, **Pendiente**, **No completado**.
Reglas de trabajo del autor (20‑dic‑2026): versiones profesionales y completas, nada de demos; diseño original (inspirarse, nunca copiar); divertido, atractivo, intuitivo y profundo; trabajo quirúrgico sin pruebas largas salvo que el autor las pida; cada IA deja su registro aquí y en `docs/RELEVO.md`.

## Fase 0 · Estabilizar (20‑dic)
| Pedido | Estado |
|---|---|
| Unir las dos líneas del 17‑dic (modular `src/` + optimizada `industry-art/`) en una rama, sin perder historia | Completado |
| Llevar a la línea modular el rendimiento de la 1.0 optimizada, los 221 temas, autoguardado cada 3 meses, informe de errores y versión web PWA (`tools/pulido.py`) | Completado |
| Ambiente «Aventura» de la oficina en la línea modular (`src/mod/z_ofi3.js`) | Completado |
| Un solo comando arma las dos ediciones: `tools/armar.sh` | Completado |
| Política de contenido: permite el Worker del guardado y la PWA (`worker-src 'self' blob:`, `manifest-src 'self'`) | Completado |
| APK y AAB 1.1 (versionCode 21) firmadas de las dos ediciones con llaves nuevas fuera del repositorio | Completado |
| Publicar la web 1.1 en `gh-pages`: Original en https://juanfeliperico369-stack.github.io/UnoCero/ y Estudio en …/UnoCero/estudio/ | Completado (21‑dic) |

## Fase 1 · Oficina híbrida (pedido del autor con referencias de mazmorra en píxeles y simulador de estudio)
| Pedido | Estado |
|---|---|
| Tu oficina en vista cenital con ambones; los cuartos isométricos quedan *fuera* de la oficina, tras sus 4 puertas | Completado (base) |
| Estilo híbrido «Arcade» (predeterminado): muros de bloque en los 4 lados, contorno oscuro en muebles y personas, marcador enmarcado (`src/mod/z_ofi4.js`) | Completado (1.2) |
| Al alejar la cámara se ven, tras las 4 puertas, las antesalas de cada departamento con su gente trabajando; tocar una antesala lleva a su cuarto | Completado (1.2) |
| Botón de lupa para acercar/alejar en la oficina; desde la 1.4 la vista alejada cabe entera en el teléfono | Completado (1.4) |
| Más diseños para personalizar: 6 suelos, 5 paredes, 4 maderas y 3 alfombras nuevas | Completado (1.3) |
| Mando (gamepad) en la oficina: palanca o cruceta caminan, A usa el ambón o la puerta, B cierra, Start pasa la semana (`src/mod/z_ofi5.js`) | Completado (1.5) |
| Pisos del edificio que se recorren y más decoración por época | Pendiente |

## Fase 2 · Industria más profunda (sin quitar nada)
| Pedido | Estado |
|---|---|
| Vida comercial por medio y época (demo, preventa, DLC, temporadas, giras, vinilo, sincronización, bolsillo, audiolibro…) | Completado (`src/mod/z_vida.js`) |
| Videojuegos: acceso anticipado, juego como servicio, eventos en vivo, nube y móviles, creadores de contenido, edición completa (`src/mod/z_vida2.js`) | Completado (1.3) · métricas de jugadores en la ficha y certificación de plataforma (`src/mod/z_vida3.js`): Completado (1.4) |
| Música: colaboraciones, sesión acústica, festivales, auditoría de regalías, edición deluxe, recuperar o regrabar los masters | Completado (1.3) |
| Servicio en vivo con balance propio: ingreso semanal que decae, costo de servidores, «● En vivo · balance» en la ficha, cierre manual o automático tras 12 semanas en pérdida (`z_vida.js`, acciones `vivo` y `cierre`) | Completado (1.5) |
| Regalías por reproducción visibles por canción y acceso anticipado con votos de la comunidad | Pendiente |
| Cine (estreno en festival), teatro (gira), libros (feria del libro) | Completado (1.3) · series: doblaje, sindicación, escenas en redes, pódcast oficial, reunión del elenco: Completado (1.4) |

## Fase 3 · Ediciones
| Pedido | Estado |
|---|---|
| Original (`com.onezero.industryart`) y Estudio (`com.onezero.industryart.estudio`), mismo juego y partidas compatibles, firmas distintas | Completado (1.1) |
| Arranque en la oficina (Estudio) y guía «siguiente paso» en la oficina Arcade para no saturar al nuevo jugador (ambas ediciones, se oculta en Personalizar) | Completado (1.3) |

## Fase 4 · Documentos y lanzamiento
| Pedido | Estado |
|---|---|
| Web 1.5 publicada en `gh-pages` (Original y /estudio/) y APK/AAB 1.5 (versionCode 25) | Completado (22‑dic) |
| Biblia, derechos de autor (huellas 1.3), patentes posibles: actualizados a 1.3 · reclamo y mercado siguen vigentes desde la 1.0 | Completado (1.3) |
| Prueba completa (todas las pantallas, 4 idiomas, partidas largas, teléfono real) | Pendiente: solo cuando el proyecto esté por terminar |

## Transversal
| Pedido | Estado |
|---|---|
| Skill `industry-art` compartida en los otros 10 repositorios (`.claude/skills/` y `.agents/skills/`) con instrucciones de instalación por IA | Completado (21‑dic) |
| Prueba completa con teléfono real | Pendiente: al cierre del proyecto, cuando el autor lo pida |
