# INDUSTRY ART · Estado, valoración y camino al lanzamiento (22‑dic‑2026)

Versión actual: **1.4** (versionCode 24), ediciones Original y Estudio. Web: https://juanfeliperico369-stack.github.io/UnoCero/ y `/estudio/`. Las cifras de mercado parten de `docs/MERCADO_Y_FUTURO.md` (con sus fuentes); lo demás es estimación propia y se dice.

## 1. Dónde estamos

| Fase | Contenido | Estado |
|---|---|---|
| 0 · Estabilizar | Dos líneas del juego unidas, rendimiento, 705 temas, web instalable, APK firmadas | Completado |
| 1 · Oficina híbrida | Oficina Arcade, antesalas con tu gente, cuartos isométricos detrás, lupa, 18 diseños nuevos | Completado |
| 2 · Industria profunda | 58 acciones de vida comercial en 6 medios, métricas de jugadores, certificación | Completado |
| 3 · Ediciones | Original y Estudio, firmas distintas, partidas compatibles, guía «siguiente paso» | Completado |
| 4 · Calidad y prelanzamiento | Pruebas completas, teléfono real, primeros 30 minutos, tienda, legal | **Empieza ahora** |

Tamaño: unas 72.000 líneas de código en un solo HTML de 6 MB, 65 módulos, 94 commits desde el 27‑oct‑2026, 4 idiomas, 1700–2300, seis medios, 112 logros.

**Valoración:** el juego está completo en contenido (≈ 85 %), pero listo para venderse solo en ≈ 55–60 %. Lo que falta no es contenido: es prueba, pulido de la entrada, empaque para tiendas y marketing.

## 2. Lo que falta y lo que hay que mejorar (por prioridad)

1. **Nunca se ha probado en un teléfono real.** El APK solo se ha validado con herramientas. Riesgo alto: rendimiento con 6 MB y la oficina animada en gama baja.
2. **Batería completa de pruebas desde la unión** (estrés de botones en 4 idiomas, partidas de siglos, guardados de la 1.0 cargando en la 1.4). Solo se han hecho pruebas rápidas.
3. **Los primeros 30 minutos.** Es la queja nº 1 del género (tutoriales débiles). La guía «siguiente paso» ayuda, pero falta un tutorial jugable dentro de la oficina y revisar el equilibrio del arranque.
4. **Final de partida repetitivo** (queja nº 2 del género): hacen falta metas de largo plazo (rivales que reaccionan, crisis por era, legado del estudio).
5. **Versión de escritorio para Steam** (envoltorio Electron, logros de Steam, guardado en la nube) y **demo**: no existen todavía.
6. **Tienda:** capturas actuales (las de Play son de la 1.6), tráiler, cápsula, ficha, política de privacidad revisada. Google Play exige a cuentas personales nuevas una prueba cerrada con 12 personas durante 14 días antes de publicar.
7. **Legal:** registro en la DNDA (gratis, en línea) con las huellas de la 1.4; marca «INDUSTRY ART» en la SIC; revisar nombres reales de obras y personas del catálogo histórico.
8. **Seguridad:** el repositorio es público (cualquiera lee y copia el código). Recomendado volverlo privado antes de anunciar el juego. Las llaves están fuera del repositorio y en tu poder.
9. **iPhone:** el flujo de compilación de iOS apunta a la línea vieja (`industry-art/index.html`); hay que apuntarlo a `dist/`.
10. **Peso:** 6 MB de HTML; se puede bajar comprimiendo fuentes y datos si el teléfono real lo pide.

## 3. Valoración económica (estimación propia)

Un juego sin ventas todavía no tiene precio de mercado; se valora de tres formas:

| Método | Cómo | Valor |
|---|---|---|
| **Costo de reposición** | Lo que costaría rehacerlo: 12–18 meses de un desarrollador más arte y traducción. Con sueldos de Colombia (USD 1.500–2.500/mes) | USD 25.000–45.000 |
| | Con tarifas de EE. UU. o Europa | USD 90.000–150.000 |
| **Ingresos esperados** | Valor esperado de la simulación (sección 4) a 36 meses, descontado al 20 % anual | ≈ USD 45.000–50.000 |
| **Mercado** | Los juegos indie se compran por 1–3 veces su ganancia anual; sin ventas, por su potencial | Hoy: USD 10.000–40.000 · con 8.000 wishlists: USD 40.000–100.000 · tras un lanzamiento base: USD 25.000–70.000 |

**Lectura honesta:** hoy vale sobre todo como propiedad intelectual y como costo de reposición (USD 25.000–45.000 en Colombia). Su valor real se decide con los wishlists antes del lanzamiento: es la cifra que hay que mover.

## 4. Simulación de ganancias (neto para ti, tras tiendas, impuestos al consumo y reembolsos)

Precios: Steam USD 14,99 (neto ≈ USD 5,95 por copia), Google Play USD 4,99 con prueba gratuita (neto ≈ USD 2,35). Supuestos detallados en `MERCADO_Y_FUTURO.md` § 5.

| Escenario | Qué pasa | Probabilidad (estimación) | Neto 12 meses | Neto 36 meses |
|---|---|---|---|---|
| Pesimista | Se publica sin comunidad (< 5.000 wishlists) | 55 % | ≈ USD 3.100 | ≈ USD 4.800 |
| Base | 8.000 wishlists (≈ 30 por día durante 9 meses) | 30 % | ≈ USD 22.300 | ≈ USD 37.500 |
| Optimista | Un video o creador mediano lo impulsa (30.000 wishlists) | 10 % | ≈ USD 130.600 | ≈ USD 249.600 |
| Éxito de nicho | 80.000 wishlists, 300.000 pruebas en Play | 5 % | ≈ USD 342.000 | ≈ USD 638.000 |

Valor esperado a 36 meses: ≈ USD 71.000, pero el resultado más probable es el pesimista si no se trabaja la comunidad. Cada 1.000 wishlists suman ≈ USD 2.200 netos el primer año. No incluye impuesto de renta.

## 5. Plan de lanzamiento

| Fecha | Hito |
|---|---|
| **15‑ene‑2027** | Inscribir la demo en BIG Festival (gamescom latam), gratis. **Primera fecha límite.** |
| Ene–feb 2027 | Página de Steam (USD 100) con cápsula, tráiler de 60 s y capturas de la oficina Arcade: empiezan los wishlists. Videos cortos semanales (TikTok, Shorts, Reels) del estudio a través de los siglos. |
| Mar 2027 | Prueba cerrada de Play (12 personas, 14 días) y prueba con 15 jugadores del nicho: meta 10 de 15 estrenan su primera obra. |
| 25‑abr‑2027 | Cierre de inscripción del Steam Next Fest de junio. |
| 14–21‑jun‑2027 | Steam Next Fest con la demo. |
| Ago–sep 2027 | Lanzamiento el mismo día en Steam (USD 14,99, −10 % la primera semana) y Google Play (USD 4,99 con prueba). Prensa y creadores de simuladores en español, inglés y portugués. |
| Meses 4–6 | Actualización gratuita grande y después DLC estético (decoración por época). Nunca monedas de pago, cajas ni anuncios. |

## 6. Cuánto falta y pasos a seguir

Unas **8–10 semanas de trabajo** para tener el producto listo para tiendas, más la campaña de wishlists en paralelo hasta el lanzamiento (ago–sep 2027).

| Fase | Trabajo | Duración |
|---|---|---|
| 4 · Calidad | Batería completa de pruebas, prueba en tu teléfono, guardados viejos, rendimiento en gama baja, arreglos | 2 semanas |
| 5 · Primeros 30 minutos | Tutorial jugable en la oficina, equilibrio del arranque, metas de largo plazo | 2–3 semanas |
| 6 · Escritorio y demo | Versión Electron, logros y nube de Steam, demo con partida transferible | 2 semanas |
| 7 · Tienda y legal | Capturas, tráiler, fichas, privacidad, DNDA, marca, revisión de nombres, repositorio privado | 1–2 semanas (en paralelo) |
| 8 · Marketing | BIG Festival, Steam, videos cortos, Next Fest | Continuo hasta el lanzamiento |
| 9 · Prueba final | Prueba completa de todo antes de publicar (la que pidió el autor) | 1 semana |

**Lo que necesito de ti:** probar la 1.4 en tu teléfono y decirme qué falla; decidir si el repositorio pasa a privado; crear las cuentas de Steamworks (USD 100) y Google Play Console (USD 25) a tu nombre, porque no puedo crearlas yo.
