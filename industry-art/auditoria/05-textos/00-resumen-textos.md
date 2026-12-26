# 05 · Textos en 11 idiomas

## Veredicto por idioma

| Idioma | Veredicto | Motivo |
|---|---|---|
| es | **Publicar** (con los arreglos de fondo) | Es el original; los problemas son de verosimilitud, no de lengua |
| fr, pt | **Publicar tras revisión** | La muestra leída es buena; quedan cadenas sin traducir |
| en | **Arreglar antes de publicar** | Aún sale español, y frases mezcladas |
| de, it, ru, zh, ja, ko, tr | **Ocultar** | Traducción automática sin revisar, con errores en botones principales |

**Cuánto se revisó (no es todo):** comprobación automática de las 13.766 cadenas es/en/fr/pt y las 20.093 beta (variables, vacíos, repetidos), más búsquedas dirigidas y muestras pequeñas al azar. **No leí una por una todas las cadenas, así que no doy porcentaje de error global: sería inventado.** Domino bien es, en, fr, pt; razonablemente de, it; en ru, zh, ja, ko, tr solo señalo errores claros (conviene un hablante nativo).

## Medido

| Idioma | Celdas vacías (de ~20.093) | Variables `{est}` rotas |
|---|---|---|
| de | 2.552 (13 %) | 2 |
| it | 2.624 (13 %) | 5 (sale `{st}` en vez del nombre del estudio) |
| ru | 1.156 (6 %) | 5 |
| zh | 2.507 (12 %) | 5 |
| ja | 2.473 (12 %) | 2 (sale 「est」 literal) |
| ko | 3.826 (19 %) | 2 |
| tr | 1.833 (9 %) | 5 |

Una celda vacía se ve en inglés: en la captura `aleman-mezcla.png` conviven «Today's paper is here», «My office», «Doors» y «New page · level 39» con el resto en alemán, y «Ereignis» se monta sobre «Überspringen».

Inglés: de 680 cadenas españolas candidatas, **ninguna** cambia a inglés limpio al pasarlas por el traductor del juego, y 80 quedan mezcladas (`ingles-sin-traducir.tsv`). Algunas son nombres propios correctos; muchas no. Ejemplo de mezcla: «ingresa about everything of october a marzo and adds +# prestige a year for level».

## Correcciones prioritarias (comprobadas en el juego en marcha)

| Idioma | Actual | Qué dice en realidad | Corrección | Dónde | Gravedad |
|---|---|---|---|---|---|
| de | Feuer | llama, fuego | Entlassen | botón Despedir | grave |
| it | Fuoco | llama | Licenzia | Despedir | grave |
| ru | Огонь | llama | Уволить | Despedir | grave |
| zh | 开火 | abrir fuego (arma) | 解雇 | Despedir | grave |
| ja | 火 | fuego | 解雇 | Despedir | grave |
| ko | 화재가 발생했다 | «se ha producido un incendio» | 해고 | Despedir | grave |
| tr | Ateş | fuego | İşten çıkar | Despedir | grave |
| de | Vermietung | alquiler | Einstellen | Contratar | grave |
| it | Noleggio | alquiler | Assumi | Contratar | grave |
| tr | Kiralık | «se alquila» | İşe al | Contratar | grave |
| de, it, ru, zh, ja, ko | Theaterstück, Opera teatrale, Пьеса, 话剧, 舞台, 연극 작품 | «obra de teatro» | el verbo «jugar» | botón Play | grave |
| de, it, ru, zh | …Ventilator…, ventilatori, вентиляторов, 风扇 | ventiladores eléctricos | Fans, fan, фанаты, 粉丝 | fans | grave |
| ru | бросок | un lanzamiento | актёрский состав | reparto (cast) | media |
| ru | Стреляй / стрельба | disparar | съёмки | rodaje | media |
| de | Erschießende Länder | «países que fusilan» | Drehländer | países de rodaje | grave (ofensivo) |
| zh | 释放 | liberar (a un preso) | 发行 | estrenar | media |
| zh | 玩耍 | retozar | 玩法 / 游玩 | cómo jugar | media |
| de | «funktioniert» por «works» | «funciona» | Werke | «# obras» | media |

La causa común: el diccionario beta usa **la palabra inglesa suelta como clave**, sin contexto (`fire`, `hire`, `play`, `fans`, `works`, `shoot`). Arreglar estas entradas es poco trabajo; revisar 7 × 20.000 cadenas no lo es.
