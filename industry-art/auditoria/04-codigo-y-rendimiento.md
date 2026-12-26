# 04 · Código y rendimiento

## En cristiano
El juego funciona y casi no se rompe, pero está construido **por capas**: en vez de cambiar una pieza, se le pone otra encima. Funciona hoy; cada cambio futuro cuesta más. ¿Podría continuarlo otra persona? Sí, con semanas de estudio.

## Detalle técnico
- Un HTML de 9,2 MB (86.673 líneas al volverlo legible), armado desde la 1.6.6 con un script de Python que parchea, más módulos.
- 1.480 funciones declaradas; **204 funciones globales se reasignan después (319 veces)**; `pg()` (repintar) 14 veces; 45 de 775 acciones `ACT` redefinidas.
- **Armado reproducible:** sí. `armar.sh` da el mismo contenido que `index.html` (solo cambian bytes de compresión).
- **Pruebas:** botones (492 acciones, 0 errores), partidas en es/en/fr/pt, pantallas: pasan. Ver H-013. Las escribió quien hizo el juego: prueban que no revienta, no que sea correcto.

## Errores provocados
| Prueba | Resultado |
|---|---|
| Archivo basura, JSON roto, truncado | rechazado con mensaje; la partida sigue |
| Disco lleno al guardar | «No hay espacio para guardar» |
| Ranura más reciente corrupta + Continuar | cargó partida (cayó a otra) |
| Doble toque en avanzar 1 semana | avanzó 1 |
| Reloj del sistema −10 años | sin errores |
| 320×568 y 860×412 | sin desbordes |
| Datos imposibles con suma correcta | H-011 |

No probado: cierre a media escritura, sin sonido, paquetes `.iapack`.

## Seguridad
- CSP estricta (`default-src 'none'`), sin red.
- **Llaves en el historial (151 commits): no encontré ninguna** (búsqueda por patrones; solo el archivo de ejemplo).
- Nombres maliciosos en partidas: no se ejecutaron.
- Android: `allowBackup="true"`; los enlaces externos se abren con cualquier esquema (sospecha de abuso, no demostrado). LAN: H-008 y H-015.

## Compras y anuncios (solo lectura, no probadas con tiendas reales)
`Tienda.java` maneja pendiente, restauración y retiro por reembolso; no verifica en servidor (un teléfono modificado puede desbloquearse; aceptable a USD 3). `Tienda.swift` usa StoreKit 2 con transacciones verificadas y revocaciones. **Antes de publicar hay que probar compra, cancelación, pendiente, reembolso y restauración en los dos sistemas.**

## Rendimiento
Método: Chromium sin pantalla, 412×860, CPU frenada por el navegador, en una máquina de 2 núcleos. No es un teléfono.

| Arranque (5 veces) | Primer pintado mediana / peor | Jugable mediana / peor |
|---|---|---|
| ×1 | 64 / 76 ms | 404 / 430 ms |
| ×4 | 244 / 264 ms | 1.823 / 1.831 ms |
| ×6 | 372 / 396 ms | 2.983 / 3.577 ms |

El README dice «primera imagen en 0,2 s»: compatible; jugable tarda 2–3 s en gama baja.

| Año de partida | Semana ×4 med/peor | ×6 med/peor | Repintar Inicio ×4 | fps ×4 | Memoria | Guardar ×4 | Guardado |
|---|---|---|---|---|---|---|---|
| 1 | 16/43 | 42/834 | 39 | 60 | 21 MB | 0,1 s | 0,2 MB |
| 25 | 20/83 | 40/896 | 55 | 59 | 29 MB | 0,25 s | 0,7 MB |
| 75 | 67/295 | 78/422 | 93 | 58 | 54 MB | 0,8 s | 1,7 MB |
| 150 | 159/683 | 296/1479 | 160 | 36 | 89 MB | 1,5 s | 3,4 MB |

Semanas sin frenar el procesador, partida larga: 1910: 2,8 ms · 1950: 7,5 · 2000: 20 · 2050: 45 · 2100: 58 · 2130: 70. **El tiempo se va en recorrer una historia que nunca se poda.** No medido: memoria tras una hora real, batería.

## Sesión 2
Partidas de la 1.0 y la 1.6.6 abren iguales en la 3.2.2 (`build/pruebas/migra.js`; para la 1.6.6 quité la espera del service worker, que esa versión no tiene).

## Sesión 3
- `build/comprobar.sh` sobre una copia: todo pasa (492 acciones sin errores, compras, partidas es/en/fr/pt, 13 tamaños de pantalla). La prueba de cine avisa de una capa que sigue 700 ms después en tres escenas; repetidas a mano, las tres se cierran.
- El juego dentro del APK y del IPA es idéntico al HTML publicado. No hay archivos de llaves dentro de los paquetes.
- APK normal: pide ID de publicidad, facturación e internet; el completo, solo internet y difusión local. Firmados, no depurables, con copia de seguridad activada. Identificadores de anuncios: de prueba (H-024).
- **Corrige la sesión 1:** «nombres maliciosos en partidas: no se ejecutaron» sigue siendo cierto, pero en paquetes y sala LAN sí hay ejecución (H-022).
- Música: 41 mediciones, sin errores ni piezas mudas; volumen medio entre −22,6 y −19,9 dB; picos (H-031).
