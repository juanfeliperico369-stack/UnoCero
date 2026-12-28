# Industry Art · Plan vivo de 10 fases

Al 28 de diciembre de 2026, con la 4.0.0 «El hilo y la chispa». El plan cambia: al cerrar cada fase se corrige lo que quedó atrás y se suman ideas. Estados: **Completado**, **En proceso**, **No completado**.

| # | Fase | Qué incluye | Estado |
|---|---|---|---|
| 1 | Investigación | Oficio de la moda y la tecnología, juegos parecidos, precios, DLC, hechos históricos con fuente | Completado: `INVESTIGACION.md` |
| 2 | Plan que cambia | Este documento, `PROPUESTAS.md` y `PREGUNTAS.md` | Completado, y sigue abierto |
| 3 | Desarrollo principal | Los dos talleres, 24 encargos con historia, encargos sin fin, archivo, mejoras, cuatro finales y conexión con Like Book | Completado |
| 4 | Accesibilidad, controles e inclusión | Teclado y lector de pantalla en los talleres, botones de 44 px, «reducir movimiento», tres cuerpos y cinco tonos de piel, tamaño de letra del teléfono, modo fácil de tres decisiones | Completado en código. No completado: probarlo con personas |
| 5 | Segundo desarrollo: estabilizar | Economía por época, costo de ser grande, partidas largas más livianas, idiomas | Completado. Parcial: partidas de 200 años (ver fase 8) |
| 6 | Errores | Los 31 hallazgos de la auditoría: 25 cerrados, 4 parciales y 2 que son del autor | Completado lo que depende del código: `../auditoria/RESPUESTA-4.0.md` |
| 7 | Tercer desarrollo y detalles | Piezas para la mesa de trabajo, retos «¡Más raro!», impresos, datos poco conocidos, sucesos entre encargos | Completado |
| 8 | Optimización | Semana simulada un 31 % más rápida en partida de 90 años y guardado un 10 % menor | En proceso: falta medir 200 años y teléfonos reales |
| 9 | Reimaginar todo el proyecto | Mirar el juego entero desde cero: qué sobra, qué se une, qué se reescribe. Conviene hacerlo con opiniones de los probadores, no antes | No completado |
| 10 | Estabilización total y auditoría final | Prueba larga única, auditoría con `../auditoria/PROMPT-AUDITORIA.md` y una vuelta más de arreglos con sus notas | En proceso: el prompt está listo; falta correrlo sobre la 4.0 |

## Lo que sigue, en orden

1. **Autor:** repositorio privado, identificadores de AdMob y productos en las tiendas.
2. **Autor y probadores:** tres teléfonos reales y la prueba de 14 días de Google.
3. **Otra IA:** auditar la 4.0.
4. **Con todo eso en la mano:** fase 9 y, después, la estabilización de la fase 10.

## Cómo se sabe que una fase terminó

- El juego se arma igual dos veces (`build/armar.sh`) y `build/comprobar.sh` termina sin errores.
- Lo que no se pudo probar queda escrito, no escondido.
- `PLAN.md`, `RELEVO.md` y `PREGUNTAS.md` quedan al día.
