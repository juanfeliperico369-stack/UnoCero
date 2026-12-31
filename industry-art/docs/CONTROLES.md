# Industry Art · Diseño de controles (4.1)

Al 31 de diciembre de 2026. Código: `build/barra/barra_4_1.js`, `build/oficina/ofi_mando.js`, `build/pantalla/pantalla.js`.

## 1. Tres reglas

1. **Todo se hace tocando.** Ningún atajo es obligatorio. Los atajos son para ir más rápido y la hoja de controles (`?`) siempre dice cuáles hay.
2. **Mismo gesto, misma idea en cada aparato.** «Avanzar» es Espacio, Start o el botón «+1 sem». «Cerrar» es Esc, B o el botón atrás del teléfono. «Menú rápido» es Q, LB o mantener «+1 sem».
3. **La mano descansa.** Lo frecuente queda bajo el pulgar (abajo en el teléfono, a la izquierda del teclado). Lo raro va en la rueda o en la hoja.

## 2. La rueda de mando (lo nuevo)

Un círculo con las ocho acciones que más se usan y la ayuda en el centro. Se elige con el dedo, el ratón, los números, las flechas o la palanca del mando.

| Posición | Acción | Número |
|---|---|---|
| Arriba | +1 semana | 1 |
| Arriba a la derecha | +1 mes | 2 |
| Derecha | Hasta el próximo evento | 3 |
| Abajo a la derecha | Automático | 4 |
| Abajo | Modo barra | 5 |
| Abajo a la izquierda | Turno de enfoque | 6 |
| Izquierda | Calendario | 7 |
| Arriba a la izquierda | Oficina | 8 |
| Centro | Hoja de controles | `?` |

**Cómo se abre:** `Q`, clic derecho en la barra de arriba, mantener «+1 sem» medio segundo (el teléfono vibra un poco) o `LB` en el mando.

**Por qué es original:** los simuladores de estudio suelen esconder el tiempo en menús. Los juegos de acción móviles ponen cada acción en un botón fijo sobre la pantalla. La rueda queda en medio: no tapa la pantalla y el tiempo queda a un gesto.

## 3. Por aparato

### Teclado y ratón

| Tecla | Acción |
|---|---|
| `Espacio` | +1 semana |
| `M` · `E` | +1 mes · hasta el próximo evento |
| `A` · `P` | automático · pausa y menú |
| `1` a `6` | Estudio, Obras, Talento, Mundo, Negocio, Salón |
| `C` | calendario |
| `Q` | rueda de mando |
| `B` · `F` | modo barra · turno de enfoque |
| Flechas y `Enter` | caminar en la oficina · usar el ambón o la puerta |
| `?` o `F1` · `Esc` | hoja de controles · cerrar |
| `F11` o `Alt+Enter` | pantalla completa (computador) |

### Toque

| Gesto | Acción |
|---|---|
| Tocar | elegir, abrir, atrapar un chispazo (la zona es generosa: un dedo no es un puntero) |
| Mantener «+1 sem» | rueda de mando |
| Arrastrar en la oficina | palanca para caminar, que aparece donde pones el dedo |
| Atrás del teléfono | cerrar lo abierto |

Todos los botones nuevos miden al menos 44 px, como pide la fase 4.

### Mando

| Botón | Acción |
|---|---|
| Palanca izquierda o cruceta | caminar en la oficina |
| `A` · `B` | usar · cerrar |
| `Start` | +1 semana |
| `LB` | rueda (la palanca elige, `A` confirma, `B` o `LB` cierra) |
| `Y` | modo barra |
| `Select` | hoja de controles |

## 4. Jugar sin mirar

| Dónde | Cómo se juega |
|---|---|
| Computador (Windows, Mac, Linux) | **Modo barra** (`B`): la ventana se vuelve una tira de 132 px sobre la barra de tareas, siempre encima. En Windows, al pasar el ratón por el ícono salen cuatro botones: +1 semana, +1 mes, chispazo y barra. El ícono muestra el avance de la obra en curso y parpadea cuando hay un chispazo |
| Navegador (Chrome y Edge de computador) | Modo barra y botón ⧉: la tira sale a una ventana flotante siempre encima, que se puede mover a cualquier lado |
| Teléfono Android | Ajuste «Estudio en notificaciones»: al salir de la app, el estudio queda en la barra de notificaciones con +1 semana, +1 mes o chispazo, y Abrir |
| Web instalada en teléfono | Lo mismo, con los botones que deja el navegador (dos) |
| iPhone | No: iOS no deja botones de juego en notificaciones locales sin un servidor. Queda escrito en `PREGUNTAS.md` |

## 5. Las dos mecánicas que van con esto

- **Chispazos:** cada 45 a 100 segundos aparece una estrella dorada sobre alguien del equipo y dura 14 segundos. Atraparla da fans y algo de prestigio. A veces la obra en curso se adelanta una semana. Atrapar varios seguidos hace racha (hasta ×5); dejar escapar uno la rompe.
- **Turnos de enfoque:** 25 minutos reales. El estudio pasa una semana cada 15 segundos (unas 100 semanas por turno) y para si hay una decisión. Al terminar, todas las obras se adelantan una semana, llegan fans y prestigio, y se cuentan los días seguidos (el premio crece hasta el quinto día). Después sugiere descansar 5 minutos.

Lo propio de la barra se guarda aparte (`ia41.barra`): la partida no cambia de formato.
