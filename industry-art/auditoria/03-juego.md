# 03 · El juego

## Ritmo
- **Primer minuto:** portada atractiva y luego formularios (ver 01).
- **10 minutos:** primera obra, crítica, dinero. Las pestañas se abren de a poco: bien.
- **1 hora (inferido de simulaciones, no jugado a mano):** el dinero deja de importar; queda coleccionar (La Ruta).

## Mecánicas (las principales; **no es el inventario completo**)
| Mecánica | Promete | ¿Funciona? | ¿Se entiende? | ¿Suma? |
|---|---|---|---|---|
| Crear obra (idea, equipo, plan) | autoría | sí | poco: demasiado | es el corazón; recortar campos |
| Crítica y público | respuesta a tus decisiones | sí, pero frases fuera de época | sí | suma |
| La Ruta (100 páginas) | progreso entre partidas | sí | sí | suma mucho |
| Seis medios | una industria entera | sí; desequilibrados | medio | suma, si cada uno rinde |
| Negocios, inversiones, TV, streaming, editorial | imperio | no auditados uno a uno | poco | candidatas a esconder |
| Casino simulado | respiro | no probado | — | **quitar**: sube la clasificación por edad y no aporta al tema |
| Sala LAN | competir en casa | no probada entre dos equipos | — | **sobra** para el lanzamiento: permisos, riesgo y soporte |
| Avatar de ~25 atributos | identidad | sí | sí | reducir |
| Ofertas de empleo | vida del autor | sí | sí | interrumpen demasiado |

## Partidas simuladas (33 y 6 de comprobación, con el bot del propio autor)
Sirven para detectar roturas, no para saber si divierte. Sin errores de página ni `NaN` en ninguna.

| Partidas | Resultado |
|---|---|
| 20 de 75 años, desde 1700 a 2226, dificultad 0–2 | sin quiebras; caja en ascenso, hasta 43.815 M (hoy) partiendo de 9 M |
| Un solo medio | cine 13.920 M; videojuegos (1990) 6.850 M; teatro 1.231 M; editorial 44 M; música 6 M; series (1990) fin de partida en 2023 (partiendo de 750–1.132 M) |
| Barato / caro | barato: 78 % de películas pierden, caja 8 M; caro: 23.050 M. **Gastar más siempre gana** |
| Sin hacer nada, 100 años | nunca quiebra, ni en dificultad 4 |
| Dificultad 4 jugando | con capital normal quiebran 4 de 5 (1808 y 1930–1932); una con solo 2 M de capital sobrevive sin ganar |

**La Ruta** (años de juego): nivel 1 en 0,1–0,8; nivel 10 en 0,6–3 jugando (~12 sin hacer nada); nivel 50 en 10–29 (56 en una partida pobre en dificultad máxima); nivel 100 en 33–74. Hay progreso incluso sin hacer nada.

## Verosimilitud y hechos
Los 26 acontecimientos (19 reales, 7 de ficción futura) y las 46 corrientes se leyeron. Con conocimiento general casi todo parece correcto; **solo comprobé con fuentes** la Catrina (H-016), además de las cifras del cine mudo. El resto queda «por encima» en COBERTURA.csv. Matiz: el origen portugués de «barroco» se discute y el juego lo da por seguro (opinión). Lo que más falla no son las fichas sino la simulación: H-002 y H-003.

## No comprobado
Estados imposibles de personas (trabajar antes de nacer o después de morir), fechas de cada medio, diversión a largo plazo.

## Sesión 2
- **Protección de menores (promesa de la biblia):** probé el validador de obra nueva con un personaje de 12 años: lo bloquea tanto con género erótico como con contenido sexual alto, y no molesta en una obra normal. No recorrí secuelas, encargos ni modo rápido.
- **59 pantallas** de las seis pestañas, partida de 2012: sin errores de consola, sin «NaN» ni «undefined», sin desbordes a lo ancho (412 px). Solo miré la parte visible de cada una.
- **Partidas viejas:** una guardada en la 1.0 y otra en la 1.6.6 abren iguales en la 3.2.2, siguen 52 semanas y vuelven a guardar. **Aprobado.**
- **Datos:** el submarino Turtle y los hongos luminosos está bien ([Marina de EE. UU.](https://history.navy.mil/research/histories/ship-histories/danfs/t/turtle-i.html)); la Alhambra, bien planteado porque la discusión sigue abierta ([Grünbaum](https://digital.lib.washington.edu/researchworks/items/555c0e30-9061-472c-8a52-085d16a24aff)); ver H-020.

## Sesión 3
- Leídas las 100 páginas de La Ruta: buena calidad literaria (opinión). No verifiqué dato por dato. Las páginas 75–76 tratan la IA mientras el juego usa traducción automática: conviene declararlo (opinión).
- Sala LAN probada entre dos equipos simulados: PIN malo se rechaza y avisa; PIN bueno conecta; mensajes cifrados; al salir desaparece. El aviso del invitado se queda en «Conectando…» ya conectado. Problemas: H-022 y H-028.
