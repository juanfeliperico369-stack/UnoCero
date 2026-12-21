# INDUSTRY ART — Análisis de patentes

> **Aviso:** análisis orientativo, no asesoría legal. La decisión de patentar requiere una búsqueda de arte previo y la opinión de un agente de patentes. Las cifras son aproximadas y cambian; verifica las tasas oficiales.

## Resumen

- Patentar el juego como tal no es posible: las reglas de juego y los programas «como tales» están excluidos en la Comunidad Andina y en Europa, y son muy difíciles de patentar en Estados Unidos.
- Hay cuatro mecanismos técnicos que se podrían defender como invención. Ninguno tiene una patentabilidad mejor que **media** y todos tienen arte previo cercano.
- **El código ya es público.** En Europa eso destruye la novedad de lo publicado. En Estados Unidos y en la Comunidad Andina queda un plazo de gracia de un año desde la primera divulgación.
- **Recomendación:** no patentar por ahora. Proteger con derecho de autor, marca y evidencia (ver `DERECHOS_DE_AUTOR.md`). Si se quiere conservar la opción sobre un mecanismo, consultar a un agente de patentes y presentar una solicitud provisional en Estados Unidos antes de que venza el año de gracia.

---

## 1. Por qué el software y los juegos son difíciles de patentar

Una patente protege una **invención técnica** nueva, con nivel inventivo y aplicación industrial, durante 20 años. Exige describirla en público y pagar tasas hasta el final.

### Comunidad Andina (Colombia) — Decisión 486
- **Art. 15:** no se consideran invenciones, entre otras: los descubrimientos, las teorías científicas y los métodos matemáticos; las obras protegidas por el derecho de autor; **los planes, reglas y métodos para actividades intelectuales, juegos o actividades económico-comerciales**; **los programas de ordenador o el soporte lógico, como tales**; y las formas de presentar información.
- «Como tales» deja una puerta: un procedimiento implementado en computador que resuelve un problema técnico con medios técnicos puede pasar. En la práctica, la SIC es estricta con las solicitudes de software.
- **Art. 17:** no se pierde la novedad por una divulgación hecha por el propio inventor dentro del **año** anterior a la solicitud.

### Europa — Convenio sobre la Patente Europea (CPE)
- **Art. 52(2) y (3):** no son invenciones, «como tales», los métodos matemáticos, las creaciones estéticas, los planes, reglas y métodos para actividades intelectuales, **juegos** o negocios, **los programas de ordenador** y las formas de presentar información.
- La Oficina Europea concede patentes a invenciones implementadas en computador solo si producen un **efecto técnico adicional**, y para el nivel inventivo solo cuentan los rasgos técnicos (las reglas del juego no suman). Las simulaciones siguen el mismo criterio (decisión G 1/19).
- **No hay plazo de gracia general.** Todo lo publicado antes de la solicitud forma parte del estado de la técnica.

### Estados Unidos — después de *Alice* (2014)
- *Alice Corp. v. CLS Bank* (2014) fija dos pasos: ¿la reivindicación se dirige a una idea abstracta? Si es así, ¿agrega un «concepto inventivo» que la transforme en algo más? Las reglas de juego se consideran abstractas (por ejemplo, *In re Smith*, 2016, sobre reglas de un juego de cartas).
- Pasan las mejoras concretas al funcionamiento del computador (*Enfish v. Microsoft*, 2016) o técnicas específicas que antes no se automatizaban (*McRO v. Bandai Namco*, 2016, reglas para sincronizar labios en animación).
- **Plazo de gracia de un año** para las divulgaciones del propio inventor (35 U.S.C. § 102(b)(1)).
- Existe la **solicitud provisional**: barata, sin examen, reserva la fecha durante 12 meses.

### México
La ley de propiedad industrial también excluye los programas de computación y las reglas de juego, y prevé un plazo de gracia de 12 meses para las divulgaciones del inventor.

---

## 2. Estado de la novedad

| Hecho | Fecha |
|---|---|
| Primer commit del repositorio | 27 de octubre de 2026 |
| Traducción estable en los cuatro idiomas (mecanismo 3) | 29 de octubre de 2026 |
| Fichas completas de obras rivales y documento según la etapa (mecanismos 1 y 2) | 31 de octubre de 2026 |
| Modelo de inflación (mecanismo 4) | 27 de octubre de 2026 (ya venía en el motor base) |
| Oficina en píxeles y vida comercial | 16 de diciembre de 2026 |

- Si el repositorio es público desde su creación, el plazo de gracia andino y estadounidense de los mecanismos 1 a 4 vence hacia **finales de octubre de 2027**. Confirma desde qué día es público el repositorio y si alguna versión anterior del juego (la V40 o la app 1.0 previa) se publicó o se compartió antes: la fecha que cuenta es la primera divulgación.
- Además, `dist/INDUSTRY_ART.html` es legible por cualquiera que lo abra: distribuir el juego ya divulga el código.
- En Europa, lo ya publicado no se puede patentar.

---

## 3. Mecanismos candidatos

### 3.1 Generación determinista de cada obra desde su semilla

**Qué hace.** Las obras de los rivales se guardan como un registro corto (unos 14 campos: título, estudio, medio, género principal, presupuesto, crítica, público, expectativa, año, dirección, protagonista, recaudación). Al abrir una, el juego calcula una semilla con el hash de «obra | semilla de la partida | clave de la obra», cambia por un momento el estado del generador de azar de la partida por uno sembrado con ella, genera la ficha completa (géneros, personajes con actores, equipo, costos, semanas en cartelera) respetando como restricción los datos ya conocidos, y devuelve el generador a su estado. La partida no altera su secuencia de azar. Si la obra es una secuela, primero expande la original y hereda su mundo y sus personajes con la edad correcta. Solo se guarda lo que el jugador fija. Así cualquier obra rival de seis siglos se puede ver completa sin almacenarla.

**Riesgo de arte previo:** muy alto. Generación procedural desde semillas en juegos desde los años ochenta (universos, mazmorras, historias de mundos), evaluación perezosa y generadores de azar basados en hash.

**Patentabilidad probable:** **baja.** El argumento técnico sería la reducción de memoria y del tamaño de la partida guardada, con aislamiento del generador principal. Es débil frente al arte previo.

**Protección más barata:** derecho de autor sobre el código. No sirve el secreto comercial porque el código es público.

### 3.2 Generador de documentos según la etapa

**Qué hace.** A partir de los datos de una obra arma un modelo intermedio de bloques (títulos, párrafos, tablas, imágenes como la curva del arco). Un filtro por etapa decide qué secciones existen: en la idea no hay dinero; con el guion aparece quién lo escribió y su nota; en producción, presupuesto, equipo y reparto; estrenada, cifras, canon y premios. El mismo modelo se convierte en .docx (el juego escribe por su cuenta el ZIP y el XML, con su verificación CRC), HTML y Markdown. Sirve igual para obras propias y rivales.

**Riesgo de arte previo:** muy alto. Ensamblado de documentos con plantillas, combinación de correspondencia, generadores de informes y exportadores a varios formatos.

**Patentabilidad probable:** **baja.** Es, en esencia, una forma de presentar información (excluida en el art. 15 de la Decisión 486 y en el art. 52 del CPE).

**Protección más barata:** derecho de autor sobre el código, las plantillas y los textos.

### 3.3 Capa de traducción autoestabilizante

**Qué hace.** La interfaz se escribe en español. Un observador de cambios del documento traduce cada texto y atributo cuando aparece en pantalla, con diccionarios por idioma, plantillas con números («#») y segmentación por separadores; también traduce el texto que se dibuja en canvas. El problema técnico: el propio cambio vuelve a disparar el observador, y si traducir dos veces no da lo mismo que traducir una (el espacio francés antes de «:» que se agrega en cada pasada, «sem.» que suma puntos, «reality show show»), la pantalla entra en un ciclo que crece hasta congelar la app. La solución combina:
- un registro de las salidas ya producidas, que no se vuelven a traducir;
- reglas de segmentación que no reinsertan separadores;
- caché de traducciones;
- marcas para no traducir nombres propios;
- una prueba automática (`tools/estable.js`) que traduce dos veces cada texto visible de todas las pantallas y exige que nada cambie.

**Riesgo de arte previo:** medio a alto. Bibliotecas de internacionalización, traducción de páginas en los navegadores y servicios que traducen el documento en vivo con observadores. La idempotencia como garantía es un principio conocido en programación.

**Patentabilidad probable:** **baja a media.** Es el candidato con más carácter técnico: evita ciclos de mutación y consumo de recursos en el dispositivo. En contra: el arte previo y la divulgación del 29 de octubre de 2026.

**Protección más barata:** derecho de autor. Si no se patenta, su publicación ya sirve como arte previo para que nadie más lo patente.

### 3.4 Dinero normalizado por inflación en 600 años

**Qué hace.** Un índice de precios en tres tramos: tabla histórica interpolada antes de 1850, un valor por año de 1850 a 2025 y, de 2026 a 2300, inflación generada año a año desde la semilla con un hash (tendencia cercana al 2,5 %, años de crisis con probabilidad del 5 %, deflaciones raras), reproducible sin guardar la serie. Todas las cifras se guardan en dinero de su época y se convierten a dólares de 2025 al mostrarlas. Los precios salen de un precio base de 2025 por un factor de época por el índice.

**Riesgo de arte previo:** alto. Deflactar con índices de precios es economía básica, y los simuladores históricos y de negocios manejan precios por época.

**Patentabilidad probable:** **baja** (método matemático y económico).

**Protección más barata:** derecho de autor sobre el código. La tabla histórica son datos y no se protege por sí sola; su selección y su orden sí, como compilación.

### 3.5 Otros elementos revisados

- **Oficina en píxeles:** salas isométricas dibujadas por código, sin imágenes, con objetos de cada época, caminos entre muebles y estaciones que abren pantallas. Arte previo muy alto en juegos de gestión con oficinas y edificios por pisos. Patentabilidad baja como invención. Si se quiere proteger la **apariencia**, existe el registro de diseño de interfaces gráficas en la Unión Europea y la patente de diseño en Estados Unidos, ambos con un plazo de gracia de 12 meses para la divulgación del propio diseñador (verifica las condiciones y si la oficina colombiana acepta interfaces como diseño industrial).
- **Oficina Arcade con antesalas (1.2):** una sala central vista desde arriba cuyas cuatro puertas llevan, por pasillos cortos, a antesalas donde trabaja el personal real de cada departamento; alejar la cámara muestra el conjunto, y tocar una antesala lleva al cuarto isométrico del departamento. Es una forma de navegar menús de gestión moviendo un personaje. Arte previo alto (juegos de gestión y de mazmorras). No patentable como invención en Colombia; protegible su apariencia como diseño de interfaz donde exista esa figura y, siempre, por derecho de autor.
- **Vida comercial, embudo de verosimilitud, clasificación por contenido, crossovers y demás sistemas del juego:** son reglas de juego. Excluidos. Se protegen sus textos y su código con derecho de autor.

---

## 4. Estrategia recomendada

1. **No presentar patentes por ahora.** La relación entre costo y probabilidad de éxito es mala, y una patente de software solo vale si hay dinero para hacerla cumplir.
2. **Derecho de autor en cada versión:** registro en la DNDA (sin costo) y, si se vende en Estados Unidos, en la Copyright Office.
3. **Marca «INDUSTRY ART»** en la SIC (clases 9, 28 y 41) y luego por el Protocolo de Madrid.
4. **Evidencia:** historial de git, huellas SHA-256 de cada entrega con sello de tiempo y copias fuera del repositorio.
5. **Si se quiere conservar la opción sobre el mecanismo 3 (o el 1):** antes de octubre de 2027, encargar a un agente de patentes una búsqueda de arte previo y una opinión. Si es favorable, presentar una solicitud provisional en Estados Unidos y, dentro de los 12 meses siguientes, la solicitud definitiva y, si se quiere más países, una solicitud internacional PCT. La solicitud en Colombia también debe entrar dentro del año de gracia.
6. **Para las ideas futuras:** documentarlas en privado (fecha, descripción, código) y evaluarlas **antes** de publicarlas. Considerar hacer privado el repositorio: lo que no se publica conserva la novedad y puede ser secreto comercial, aunque lo que viaja dentro del HTML del juego se puede leer.

---

## 5. Costos orientativos

Cifras aproximadas en dólares; los honorarios varían mucho por país y por despacho. Verifica las tasas oficiales vigentes.

| Protección | Tasas oficiales | Con abogado o agente |
|---|---|---|
| Derecho de autor en Colombia (DNDA) | sin costo | opcional |
| Derecho de autor en EE. UU. | USD 45–65 por solicitud | opcional |
| Marca en Colombia (SIC), por clase | tasa anual de la SIC (descuento para personas naturales y mipymes) | USD 300–800 por marca |
| Registro de diseño de interfaz (UE) | unos cientos de euros por diseño | USD 500–1.500 |
| Solicitud provisional de patente (EE. UU.) | USD 65–325 según el tamaño de la entidad | USD 2.000–5.000 para redactarla bien |
| Patente de software en EE. UU. hasta la concesión | algunos cientos a pocos miles de USD (con descuentos para microentidades) | USD 10.000–25.000 o más |
| Patente en Colombia (SIC) hasta la concesión | algunos cientos de USD | USD 3.000–8.000 |
| Solicitud internacional PCT | USD 2.000–4.000 (puede haber reducciones para personas naturales de ciertos países) | USD 3.000–6.000 adicionales |
| Cada fase nacional después del PCT | variable | USD 3.000–10.000 por país |
| Mantenimiento de una patente durante 20 años | anualidades crecientes en cada país | — |
