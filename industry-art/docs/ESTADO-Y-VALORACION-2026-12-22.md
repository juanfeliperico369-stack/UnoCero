# INDUSTRY ART · Estado, valoración y plan de lanzamiento (22‑dic‑2026)

> **Corregido el 25‑dic:** la versión vigente es la 2.0 (ver `RELEVO.md`). El problema de las llaves quedó resuelto: se usa la clave de subida original. Lo de mercado y valoración sigue igual.

Versión vigente: **1.5** (rama `claude/eager-cerf-k4d4w0`, versionCode 25). Web: https://juanfeliperico369-stack.github.io/UnoCero/ (Estudio: …/estudio/).
Las cifras de mercado salen de `docs/MERCADO_Y_FUTURO.md` (con fuentes). La valoración es una estimación propia, no un avalúo profesional.

## 1. Qué pasó en las últimas sesiones
| Versión | Qué trajo |
|---|---|
| 1.0.1–1.0.2 | Oficina «Bastión» (tipo mazmorra), vida comercial portada, política de seguridad del contenido (CSP), app Android endurecida, dos ediciones firmadas |
| 1.1–1.4 (otra sesión de Claude, en paralelo) | Una sola línea modular (`src/` + `tools/armar.sh`), oficina «Arcade», 15 procesos de la industria, guía de siguiente paso, 18 diseños, métricas de jugadores, negocio de series, web publicada |
| 1.0.3–1.0.4 → 1.5 | Servicio en vivo con balance y cierre automático; mando (gamepad) en la oficina; unión de las dos líneas sin perder historia; web y APK 1.5 |

## 2. En qué fase está
| Fase | Estado |
|---|---|
| 0 · Estabilizar (una sola línea, un comando de armado, seguridad) | Completado |
| 1 · Oficina híbrida (cenital + cuartos tras 4 puertas, lupa, mando, diseños) | Completado · faltan pisos del edificio recorribles y decoración por época |
| 2 · Industria más profunda (6 medios, vida comercial, servicio en vivo) | Completado · faltan regalías por canción visibles y acceso anticipado con votos |
| 3 · Ediciones (Original y Estudio) | Completado · falta decidir la llave definitiva de cada una |
| 4 · Documentos (biblia, derechos, patentes, mercado, relevo) | Completado (huellas al día) |
| 5 · Cierre de producto para lanzamiento | **No empezado: aquí estamos** |

**Cuánto falta:** contenido y sistemas del juego ≈ 85–90 %. Listo para lanzar en tiendas ≈ 55 %. Lo que falta no es más contenido, sino pulido, pruebas reales, escritorio para Steam y comunidad.

## 3. Puntos débiles y mejoras necesarias (por prioridad)
1. **Firmas:** hay dos juegos de llaves (1.1–1.4 y 1.5). Elegir una por edición antes de Google Play; una app publicada no puede cambiar de llave sin perder a sus usuarios (salvo con Play App Signing desde el primer día, que es lo recomendado).
2. **Ramas:** `main` no tiene lo último; hay 3 PR viejos abiertos y varias ramas de sesiones. Unir todo en `main` por PR y cerrar lo viejo.
3. **Prueba en teléfono real** (gama baja y media): nunca se ha hecho. El archivo pesa ≈ 6 MB y la oficina dibuja en canvas cada cuadro.
4. **Primeros 15 minutos:** el género se queja de tutoriales flojos. Hace falta un recorrido guiado corto dentro de la oficina.
5. **Final de partida:** la otra queja típica (se vuelve repetitivo). Metas de largo plazo por era, rivales que reaccionan, legado del estudio.
6. **Traducciones:** francés y portugués se generaron con diccionarios; necesitan revisión de hablantes nativos (o sacarlos del lanzamiento y dejar español e inglés).
7. **Escritorio para Steam:** envoltorio (Electron o similar), guardado en archivo, logros de Steam (ya hay 112 en el juego) y nube.
8. **Arte y sonido de tienda:** cápsula, tráiler, capturas, música propia.
9. **Legal:** búsqueda de marca «INDUSTRY ART», registro en la DNDA (gratis y en línea), política de privacidad para Play (aunque no recoja datos), clasificación IARC.

## 4. Valoración económica (estimación)
| Método | Valor | Cómo se calcula |
|---|---|---|
| Costo de rehacerlo | USD 40.000–100.000 (tarifas de Colombia) · USD 125.000–320.000 (EE. UU./Europa) | Motor de ≈ 59.000 líneas, 68 módulos, 4 idiomas, oficina en píxeles, app Android y documentos: ≈ 2.500–4.000 horas de un equipo pequeño, a USD 15–25/h o USD 50–80/h |
| Valor por ingresos esperados (hoy, sin comunidad) | ≈ USD 25.000–30.000 | Promedio de los escenarios a 36 meses ponderado (60 % pesimista, 30 % base, 10 % optimista ≈ USD 39.000) con descuento por riesgo y tiempo |
| Lo que pagaría hoy un comprador o editor | ≈ USD 10.000–40.000 | Un juego sin lanzar y sin listas de deseos se valora por debajo de su costo; con 8.000+ wishlists los editores empiezan a ofrecer anticipos |

El valor sube casi en línea con las listas de deseos de Steam: es el número que hay que hacer crecer.

## 5. Simulación de ganancias (neto para el autor, antes de impuesto de renta)
Supuestos en `MERCADO_Y_FUTURO.md` § 5: Steam a USD 14,99 (≈ USD 5,95 netos por copia), Google Play a USD 4,99 (≈ USD 2,35).

| Escenario | Qué tiene que pasar | Neto 12 meses | Neto 36 meses |
|---|---|---|---|
| Solo web y Play, sin Steam | Lanzar en Play sin trabajo de comunidad | ≈ USD 700–4.700 | ≈ USD 1.300–9.400 |
| Pesimista | Steam con < 5.000 wishlists (lo más común) | ≈ USD 3.100 | ≈ USD 4.800 |
| Base | ≈ 8.000 wishlists (≈ 30 al día por 9 meses) | ≈ USD 22.300 | ≈ USD 37.500 |
| Optimista | ≈ 30.000 wishlists; un video o un creador «prende» | ≈ USD 130.600 | ≈ USD 249.600 |
| Muy viral (raro, < 2 %) | ≈ 100.000 wishlists, ventas largas y DLC | ≈ USD 360.000 | ≈ USD 600.000–1.000.000 |

Costos de salida: Steam Direct USD 100 (se recupera), Google Play USD 25 una vez, cápsula y tráiler USD 300–1.500 si se encargan, revisión nativa FR/PT USD 1.000–3.000 (opcional).
Cada 1.000 wishlists más al lanzar ≈ USD 2.200 netos más el primer año (caso base).

## 6. Plan y pasos a seguir
| Fase | Fechas | Qué |
|---|---|---|
| 5 · Cierre de producto | ene–feb 2027 | Elegir llaves y activar Play App Signing; unir ramas en `main`; prueba en teléfonos reales; recorrido guiado; final de partida; rendimiento; decidir idiomas del lanzamiento |
| 6 · Escritorio y tienda | feb–mar 2027 | Versión de escritorio con logros y nube; ficha «Próximamente» en Steam; cápsula, capturas y tráiler; Discord; demo |
| 7 · Prelanzamiento | mar–jun 2027 | Prueba cerrada en Play (cuentas personales nuevas: 12 probadores por 14 días antes de producción); videos cortos cada semana; inscribirse al Steam Next Fest antes del 25‑abr; festival del 14 al 21‑jun |
| 8 · Lanzamiento | fin ago–mediados sep 2027 | Steam y Google Play el mismo día; parches la primera semana |
| 9 · Después | sep 2027 → | Parches, DLC pequeños, rebajas, iOS, consolas si funciona |

**Esta semana:**
1. Decidir qué llave queda en cada edición.
2. Autorizar el PR de `claude/eager-cerf-k4d4w0` a `main` y cerrar los PR viejos.
3. Inscribir el juego gratis en el BIG Festival antes del **15‑ene‑2027**.
4. Instalar la APK 1.5 en un teléfono real y anotar lo que falle.
