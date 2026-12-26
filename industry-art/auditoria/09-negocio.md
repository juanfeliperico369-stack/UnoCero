# 09 · Negocio

No es asesoría legal ni tributaria. Cifras en USD; TRM ≈ 3.480 ([dolar-colombia, 17-12-2026](https://www.dolar-colombia.com/2026-12-17)).

## La simulación que ya tenías
- Está bien armada (supuestos visibles y marcados como propios).
- Su «pesimista» (5.000 instalaciones y 150 copias) **no es pesimista**: sin publicidad ni audiencia, cientos es lo normal (suposición mía).
- Usa TRM 3.900; no cuenta tus horas, ni el Mac necesario para iPhone.
- Su base (30.000 instalaciones → USD 2.343) supone que alguien trae esas instalaciones, y no hay plan medible para lograrlo.

## Nueva simulación (`09-simulacion.csv`, se regenera con `09-simulacion.py`)
| Escenario | Instalaciones 1a / 3a | Neto 1 año | Neto 3 años |
|---|---|---|---|
| Nadie se entera | 150 / 400 | −222 | −415 |
| Pesimista | 2.000 / 5.000 | −317 | −693 |
| Base | 20.000 / 50.000 | −278 | −439 |
| Optimista | 150.000 / 400.000 | 7.077 | 20.279 |

No incluye tus horas. Todos los volúmenes y conversiones son **suposiciones mías**. Los pagos por anuncio usados (1–3,5 USD por mil) van en el orden de lo publicado para Latinoamérica ([Playio 2026](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)); en Norteamérica es varias veces más.

- **El supuesto que manda:** cuántas instalaciones consigues.
- Para recuperar USD 1.200 solo con móvil: unas **65.000 instalaciones** (rango 33.000–150.000).
- Para vivir con un salario mínimo colombiano ($1.750.905 COP, [decreto 0159 de 2026](https://normograma.mintic.gov.co/mintic/compilacion/docs/decreto_0159_2026.htm), ≈ USD 500/mes): unas **330.000 instalaciones al año** (163.000–750.000), antes de impuestos y seguridad social.

## Modelos
| Modelo | Juicio (opinión) |
|---|---|
| Gratis con anuncios + desbloqueo | máximo alcance, ingreso mínimo; con 1 anuncio por nivel rinde muy poco |
| Pago único | más honesto y simple; a USD 3 en PC es barato para 6 siglos, pero exige lista de deseados |
| Escuelas, universidades | la mejor conversación que no has probado: historia de las industrias culturales. Exige arreglar verosimilitud |
| Convocatorias | Crea Digital 2026 dio hasta $100 millones COP por proyecto, **solo a personas jurídicas** y con 258 participantes para 18 cupos ([MinTIC](https://mintic.gov.co/creadigital/871/w3-article-400567.html), [resultados](https://www.mintic.gov.co/portal/715/w3-article-437872.html)). Prepárate para 2027; no está confirmada |
| Licenciar el motor o la historia | improbable hoy: el código por capas no se vende |

## Plan
| Orden | Qué | Costo | Sigue si… | **Para si…** |
|---|---|---|---|---|
| 1 | Ocultar idiomas beta, arreglar H-002, H-003, H-006 | 0 USD, 2–3 semanas | pruebas verdes | — |
| 2 | Web gratis (ya existe) y 20 personas reales jugando | 0 | 8 de 20 vuelven al día siguiente | menos de 4: rediseña el inicio antes de gastar |
| 3 | Google Play: prueba cerrada de 12 personas, 14 días | 25 | cierres < 1 % | no consigues 12 personas |
| 4 | Lanzar en Android e itch.io, en español | 0 | 1.000 instalaciones y 20 % de retorno al día 1 en 2 meses | <300 instalaciones tras 3 meses de difundir |
| 5 | Steam | 100 | 2.000 en lista de deseados antes de salir | <500: no salgas aún |
| 6 | iPhone | 99/año + Mac | Android cubre el costo | si no, no lo hagas |

## Sesión 3
`docs/MERCADO_Y_FUTURO.md` (USD 14,99; 4.839 / 37.502 / 249.614 a 36 meses) quedó superado por `docs/NEGOCIO-LANZAMIENTO-COMUNIDAD.md`. Conviene borrar o marcar el viejo. `docs/PATENTES.md` no recomienda patentar. La prueba de `herramientas/simulacion.py` corre si se le da un archivo de salida.
