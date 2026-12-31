# INDUSTRY ART 4.0 — Biblia del proyecto

Creado por OneZero · Infinite Tree.

Este documento describe qué es el juego, cómo funciona y con qué reglas se diseña. Es la referencia para decidir si algo nuevo encaja. Cómo trabajar con el código está en `RELEVO.md`, y los cambios de cada versión, en el `README.md` de `industry-art/`.

> **Versión de referencia:** la 4.1.0, en `industry-art/index.html`. Las secciones 1 a 12 describen el juego base, que sigue adentro; la 13 y la 14, lo que se sumó encima. Si se contradicen, manda la de número más alto.

---

## 1. Visión y pitch

**Pitch:** dirige un estudio de arte durante seis siglos. Empiezas en 1700 con una compañía de teatro, una imprenta o un salón de música y puedes llegar a 2300 estrenando obras el mismo día en todos los mundos habitados. Cine, series, videojuegos, teatro, música y libros comparten talentos, dinero, rivales y franquicias.

**Visión:** un simulador de gestión que trata el arte como una industria real sin quitarle el gusto de crear. Cada obra nace como idea, se escribe, se produce, se lanza, se vende, gana o pierde premios, se piratea y queda en el archivo, donde puede volver como secuela, reestreno o parque temático. La historia del arte y del espectáculo es real hasta hoy y especulativa después.

**Para quién:** jugadores de simuladores de gestión y de estudios (cine, juegos, música), amantes de la historia del espectáculo y quien quiera una partida larga en el teléfono, sin conexión y sin anuncios.

**Qué lo distingue:**
- Seis medios en una sola partida, con el mismo ecosistema de talentos.
- Seiscientos años con dinero, tecnología, calendario y población de cada época.
- Obras con ficha completa, documento descargable (.docx, HTML, Markdown), canon y cronología.
- Un solo archivo HTML que funciona sin conexión, y una app Android propia sin anuncios ni compras.

---

## 2. Pilares

1. **Seis medios, una industria.** Un mismo talento puede dirigir una película, cantar en un disco y escribir una novela. Las franquicias cruzan medios.
2. **La historia como tablero.** Precios con el índice de precios real, hitos reales con contexto, tecnologías que llegan en su año y un calendario con las fechas y fiestas de cada año.
3. **Cada decisión pesa y se explica.** Tipos de obra, géneros, clasificación, especies, públicos y equipo cambian costo, crítica, público, semanas y ventas. Cada opción tiene su ayuda «i».
4. **La obra tiene vida propia.** Franquicia, canon, cronología interna, biblioteca de personajes, documento por etapa y vida comercial después del estreno.
5. **Un mundo que sigue sin ti.** Los rivales estrenan, compran, venden y archivan. Los talentos envejecen, se retiran y tienen carrera propia. Cualquier obra rival se puede abrir con ficha completa.
6. **En el bolsillo y sin conexión.** Diseñado para teléfono, en once idiomas (siete en beta), sin servidores y sin cuentas. La Normal muestra un anuncio por nivel; la Completa, ninguno.

---

## 3. Los seis medios

Los índices internos son fijos: 0 cine, 1 series, 2 videojuegos, 3 teatro, 4 música, 5 libros. Cada medio tiene sus géneros, sus tipos de obra (cada tipo con año de aparición y efecto en costo, crítica, público, semanas y ventas) y sus opciones propias en el creador.

| Medio | Desde | Cómo funciona |
|---|---|---|
| **Cine** | 1895 | Rodaje con departamentos, terreno, locación y efectos. Formato de sala (desde 2010, «Múltiple formato»). Estreno por región: retener, limitado, amplio o escalonado. Ventanas después de la sala: video doméstico, TV y streaming. Doblaje. Clasificación por edades con ingresos por franja. |
| **Series** | 1940 | Episodios, minutos por episodio y temporadas. Canal propio, plataformas o venta a cadenas. Tipos como radionovela, sitcom, anime, webserie o microserie vertical. Después del estreno: venta del formato a otros países y maratón en plataformas. |
| **Videojuegos** | 1971 | Plataformas (cada una de más cuesta un 8 %, desde la quinta un 12 %), motor y compositor. Intérprete opcional (voz o captura). Después del estreno: parches, expansiones, temporadas, eSports, herramientas para la comunidad, rebajas, suscripción y versiones para otras consolas. |
| **Teatro** | desde el inicio | Sala, funciones y temporada con deslizadores. Gira. Tradiciones del mundo: kabuki, nō, ópera de Pekín, bunraku, commedia dell'arte, teatro de sombras, circo y formas modernas. Funciones de preestreno, traslado a una sala más grande y grabación para cine y TV. |
| **Música** | desde el inicio | Artistas firmados por clase (solista, dúo, banda, grupo vocal, orquesta, DJ). La edición sale del tipo (álbum, EP, sencillo, mixtape, en vivo, jingle, partitura). Sencillos sin tope. Álbum conceptual con arco narrativo. Personajes de las canciones con su papel («Quién es en la canción»). Sello musical: los artistas piden firmar y publican su música. Plan de lanzamiento propio (sencillo adelanto, radio, álbum sorpresa, videoclip, gira primero). |
| **Libros** | desde el inicio | Tirada y formatos. Sin intérpretes: todos los personajes son de papel. Tipos como folletín, novela epistolar, librojuego, fanzine o enciclopedia. Después del estreno: bolsillo, audiolibro, libro digital, traducciones, firmas y ferias. |

**Reglas comunes a los seis medios**
- **Creador universal de personajes:** papel (protagonista, secundario, tercero, invitado especial, cameo), edad, sexo, arquetipo, especie (36 formas), motivación, relación y origen. En cada medio se elige si lo interpreta alguien o es virtual. No hay tope de personajes; cada uno suma un pequeño costo según el medio.
- **Personajes prestados:** se trae un personaje de otra obra sin adaptarla (dominio público gratis; obras con derechos vigentes cobran licencia).
- **Filtro de verosimilitud («el embudo»):** en ficción o en realidad solo se ofrecen géneros, temas y tramas que pueden existir juntos.
- **Clasificación por edades:** cada contenido (violencia, lenguaje, amor y deseo, consumo, miedo) tiene su escala y cada clasificación su tope.
- **Público objetivo:** hasta cinco grupos entre edades, aficionados por medio, 16 culturas, sexo e identidad y alcance.

---

## 4. Eras: 1700–2300

La partida empieza en el año que elija el jugador, de 1700 a 2300. El juego trae 106 tecnologías con su año (de 1709 a 2290); al acercarse cada una, aparece como investigable y cambia costos, calidad o mercados de los medios que toca.

| Época | Qué cambia |
|---|---|
| **1700–1849** | Solo teatro, música y libros. Pianoforte (1709), ley de derechos de autor (1710), revista ilustrada, litografía, prensa de vapor para diarios, telégrafo. Piratería de imprentas clandestinas. Precios con el índice histórico interpolado. |
| **1850–1894** | Imprenta de vapor, fonógrafo (1877), luz eléctrica en el teatro (1881), linotipia, gramófono de disco plano, kinetoscopio. Los libros se abaratan y las tiradas crecen. |
| **1895–1939** | Nace el cine con entrada pagada: mudo, sonoro (1927), color de dos y de tres tiras. Radio comercial (1920), grabación eléctrica, cinta magnética. |
| **1940–1970** | Llegan las series. TV a color (1953), sonido estereofónico en salas, cine 3D con lentes, libros de bolsillo modernos. |
| **1971–1999** | Llegan los videojuegos. Control de movimiento por computadora, juegos en CD-ROM, criaturas generadas por computadora (1993). |
| **2000–2025** | Tiendas digitales, 3D digital, streaming, producción virtual con pantallas LED. Desde 1990 pesan el alcance global y la representación; desde 2000 el público castiga los animales en el circo. |
| **2026–2300** | Futuro especulativo, marcado como «ficción»: proyección holográfica en casa (2071), conciertos en gravedad cero (2132), cielo como pantalla (2150), rodaje en Marte (2185), teatro en las colonias (2205), mundos de realidad total (2240), estrenos interplanetarios simultáneos (2262), locaciones en asteroides (2285). |

**Cómo cambian los mercados con la época**
- **Dinero:** todo se muestra en dinero de la época. Hasta 1849 el índice de precios se interpola de una tabla histórica; de 1850 a 2025 se usa un valor por año; desde 2026 la inflación se genera con la semilla de la partida (alrededor de 2,5 % anual, con años de crisis y deflaciones raras). Tocar la caja muestra todo en «dólares de hoy» (2025).
- **Precios de entrada y de venta** por medio y región, ajustados por época.
- **Población por edades** y tamaño de cada público según el año.
- **Tipos de obra y opciones** que solo existen desde su año (el videoclip para TV desde 1981, la preventa digital desde 2000, el pase de batalla desde 2017…).
- **Formas de piratería** propias de cada época.
- **Calendario real** con el día de la semana de cada fecha y sus fiestas.

---

## 5. El ciclo de juego

El creador detallado muestra arriba las etapas: **1 · Idea → 2 · Contratación y producción → 3 · Marketing → 4 · Lanzamiento**. Entre la idea y la producción va el guion.

1. **Idea.** Medio, tipo de obra, naturaleza (ficción o realidad), géneros (el primero lleva ★ y pesa el doble), subgéneros, temas, tono, época, lugar, arco narrativo, clasificación, público objetivo y personajes sin intérpretes. Se puede guardar en Proyectos, archivar como material, vender (con guion), encomendar a un rival o a tus artistas, o coproducir.
2. **Guion.** Un escritor (puede ser el jugador) la escribe en 3 a 16 semanas según complejidad, personajes y habilidad. Sale con una nota de 10 a 100 que pesa en crítica y público. Sin guion no se produce ni se vende la idea.
3. **Equipo y reparto.** Ocho oficios: escritor, director, productor, diseñador A&T, fotografía, compositor, editor e intérprete; cada medio usa los suyos (un libro no lleva intérpretes). Cada talento acepta, contraoferta, pide porcentaje o rechaza. Equipos de apoyo de producción y posproducción (hasta 200 personas cada uno) acortan semanas y pulen el resultado.
4. **Presupuesto.** Deslizador o cifra escrita a mano («12.345.678», «45,5 M», «800 K»), con mínimo y máximo de la época. Reparto por departamentos. Clase A, B o C.
5. **Producción.** Semanas de rodaje o grabación, dilemas de rodaje, huelgas, sobrecostos. Una superproducción puede dejar un set permanente que se reutiliza, se alquila y se visita.
6. **Marketing.** Con la obra terminada se paga la campaña (canales según la época). La obra puede quedar en reposo; si pasan más de 12 semanas hasta el estreno, la expectativa se enfría.
7. **Estreno.** Fecha en un calendario de dos años (temporada, competencia y fiestas que le sientan) y plan de salida por ventanas que el jugador ordena. Predicción antes de confirmar.
8. **Ventas.** Primera semana, semanas en cartelera, boca a boca (si se prometió más de lo que la obra da, se hunde), ventanas sucesivas y regalías. La **vida comercial** de la obra sigue después (ver 6.10).
9. **Premios.** Festivales con postulación, nominados y ganadores. Ceremonias en vivo con «Abrir el sobre» y discurso de aceptación.
10. **Piratería.** Cada medio tiene su nivel; se combate con decisiones, incautaciones y el minijuego «Caza de copias», o se deja circular a cambio de fans.
11. **Archivo.** La obra sale de cartelera y queda en el catálogo: licencias, bóveda, reestrenos, secuelas, adaptaciones a otros medios y parques temáticos.

**Ritmo:** +1 semana, +1 mes, «Hasta un evento» (se detiene en estrenos, fin de rodaje, premios, eventos o balance) y «Automático». El año cierra con impuestos, balance y logros del año. Doce semanas seguidas con la caja en rojo llevan a la quiebra.

**Modos del creador:** rápido (seis decisiones, el mismo flujo de idea y guion) y detallado (todas las listas). Hay obra recomendada y obra al azar.

---

## 6. Gestión del estudio

### 6.1 Dinero
- Caja, ingresos y gastos por categoría (taquilla y ventas, licencias, streaming, canal de TV, productos, cines propios, filiales, parques, eventos, negocios, vida comercial…; producción, talentos, marketing, gastos fijos, contratos exclusivos, infraestructura, impuestos, intereses…).
- Libro mensual de los últimos 36 meses, estado anual (caja, valor del catálogo, deudas y patrimonio) y gráfica de caja.
- Banco y cuentas, préstamos, inversiones, casino, colaboraciones, socios y junta.
- Negocios propios: distribución, canal de TV, streaming, imperio de filiales, construcciones, inventos, cines, parques temáticos.

### 6.2 Talentos
- Más de 1.000 talentos con habilidades por oficio, nivel (Promesa, Profesional, Veterano, Estrella consolidada, Leyenda viva), fama por región, energía, moral y precio de mercado.
- Contratos por obra o exclusivos. Las estrellas piden prestigio mínimo.
- Envejecen, se forman, se retiran y mueren. Cada uno tiene línea de vida e historial de proyectos (contigo, con rivales y su carrera previa).
- **Personal de planta** (productor, guionista, editor, mercadeo, analista) y **Academia** para formar talentos.
- **Avatar:** el jugador es un talento más, con retrato personalizable y eventos de vida.

### 6.3 Rivales
- Ocho estudios con nombre propio y los «Independientes». Cada uno con región, fuerza por medio, tamaño, caja y obras que estrenan cada semana.
- Sus obras se guardan como un registro corto y se abren con **ficha completa** generada siempre igual desde su semilla.
- Se les puede encargar, encomendar, coproducir, vender ideas, alquilar sets y comprar obras y franquicias. También se puede invertir en ellos o comprarlos como filiales, si la autoridad antimonopolio lo aprueba.

### 6.4 Franquicias, canon y cronología
- Cada obra nace como franquicia. Las secuelas, precuelas y adaptaciones entran a su **canon** (orden de estreno, con líneas) y a su **cronología interna**.
- **Crossovers** sin límite en el creador; **crossovers oficiales** elegidos en la ficha de la franquicia. Solo los oficiales entran al canon de ambas.
- **Biblioteca de personajes:** todo el que pasó por una entrega puede volver, con su edad actualizada.
- Franquicias compradas a rivales: llegan con sus obras y fichas, y se pueden continuar, licenciar o llevar a un parque.

### 6.5 Rankings y Salón de la Fama
- **Rankings** de obras, tuyas y de rivales; cada fila abre su ficha.
- **Salón:** Leyendas, Obras, Figuras, Personajes, Estudios, Palmarés, Tu estudio (con la cronología del estudio) y Vitrina.

### 6.6 Festivales y premios
- 18 festivales de cine con su fecha y año de fundación, y el **Festival Mundial del Arte** en cuatro fases: postulación (semana 23), nominados (24), ganadores (25) y ofertas por derechos (26).
- Ceremonias de premios por medio, convenciones y ferias.

### 6.7 Calendario
- Fechas reales de 1700 a 2300 con su día de la semana. Cada semana va de lunes a domingo.
- Fiestas fijas, calculadas (Pascua) y de tabla lunar. Cada fiesta mueve las ventas de las obras que le sientan (Halloween el terror, el Día del Libro los libros, Burning Man la música…).
- Secreto: estrenar durante una Semana de la Moda deja una pista para INDUSTRY ART 2 y un logro oculto.

### 6.8 Documentos por etapa
La obra genera un documento descargable en .docx, HTML (para leer, imprimir o guardar en PDF) y Markdown. Su contenido depende de la etapa:
- **Idea:** solo la historia (portada, logline, trama en tres actos, curva del arco, escaleta, personajes, mundo y atmósfera). Sin dinero.
- **Guion escrito:** además, quién lo escribió y su nota.
- **En producción:** etapa, presupuesto, equipo y reparto.
- **Estrenada:** estudio, franquicia y lugar en el canon, recaudación, primera semana, semanas, público, ganancia, crítica y premios.
- **Obra rival:** el mismo documento con el estudio rival.

La **ficha pop** es una tarjeta para compartir con la portada que diseñó el jugador.

### 6.9 Metas, logros y eventos
- 112 logros (algunos ocultos) y metas.
- Eventos con requisitos verosímiles: nadie te invita a dar clases sin prestigio, y ninguna decisión de un evento se lleva más del 20 % de la caja.

### 6.10 Vida comercial (en la 1.0 definitiva desde la 1.0.2, `build/vida_1_0.js`)
Panel en la ficha de cada obra propia con lo que la industria real hace antes y después del estreno. Cada acción existe solo desde su año, tiene costo (una parte del presupuesto actualizado), espera entre usos, máximo de usos, rendimientos decrecientes si se repite mucho en un año e historial en la ficha.

| Etapa | Acciones |
|---|---|
| **Antes del estreno** | Demo jugable, preventa digital, beta abierta, micromecenazgo, sencillo de adelanto, lanzamiento sorpresa, pase de prueba con público, panel en una convención de fans, funciones de preestreno. |
| **Durante y después** | Parches, expansiones y DLC, temporada con pase de batalla, torneos de eSports, herramientas para la comunidad, rebajas, acuerdo con un servicio de suscripción, remasterizaciones y versiones para otras consolas, ediciones de coleccionista, radio, videoclip, listas de reproducción, retos virales, remezclas, vinilo, sincronización, giras, mercancía, ediciones de aniversario, bolsillo, audiolibro, libro digital, traducciones, firmas, venta del formato, maratón en plataformas, traslado a una sala más grande, grabación para cine y TV. |

---

## 7. Mundo y tono

- **Ficción sobre un fondo real.** Los estudios, talentos y obras del juego son ficción; los hechos históricos del arte y el espectáculo son reales y se cuentan con contexto (hitos y datos curiosos).
- **Tono:** elegante, cálido y con humor ligero. Celebra el oficio y no se burla de ningún medio. Las noticias, cartas de fans y crónicas cuentan lo que pasa con nombres propios.
- **Contenido adulto siempre sugerido.** La clasificación limita lo que una obra muestra y el juego exige mayoría de edad a los personajes de obras con sexo explícito.
- **Futuro especulativo optimista:** la tecnología abre escenarios (colonias, estaciones espaciales) sin dejar de ser una industria con costos y públicos.
- **Arte visual:** logo «IA» con un destello sobre una claqueta: el arte y la industria en dos letras. Retratos generados, portadas diseñadas por el jugador y la oficina en píxeles.
- **Música de fondo:** cuatro piezas tranquilas generadas por el propio juego (Salón, Vals de gala, Nocturno, Horizonte).

---

## 8. Principios de interfaz

1. **Primero el teléfono.** Se diseña y prueba a 420 px de ancho. Barra superior con caja, fecha y ritmo; barra inferior con seis pestañas (Estudio, Obras, Talento, Mundo, Negocio, Salón) y sub-pestañas. Las ventanas son hojas que suben desde abajo. Respeta las zonas seguras y el tamaño de letra del sistema.
2. **Nada se encima ni se corta.** Filas que bajan sus botones si no caben, listas con «Ver N más» en lugar de cajas con desplazamiento propio.
3. **Once idiomas:** español (base), inglés, francés y portugués escritos a mano; alemán, italiano, ruso, chino, japonés, coreano y turco en beta. Los cuatro primeros, con días, meses y fechas propios. Los nombres inventados no se traducen. Toda traducción debe ser estable: traducir dos veces da lo mismo que una.
4. **Sin conexión, un solo archivo.** `industry-art/index.html` trae código, fuentes, sonido e imágenes. El juego no necesita conexión. En las apps Normales, los anuncios y las compras sí usan la red de la tienda; la web y la Completa no se conectan a nada. En la web, un service worker lo guarda para jugar sin internet. Las partidas se guardan en el dispositivo y se exportan como `.iasave`.
5. **Apps propias:** el mismo HTML dentro de un WebView en Android (`com.onezero.industryart`) y de un WKWebView en iPhone y iPad. La Normal trae anuncios de AdMob y compras de la tienda; la Completa no trae ninguno de los dos. Exportar partidas, imágenes o PDF abre el menú de compartir del sistema.
6. **Todo se explica:** ayuda «i» en cada opción, con un dato curioso real; predicción antes de estrenar; avisos breves que se cierran al tocarlos.
7. **Accesible y a gusto:** temas Revista (predeterminado), Minimalista, Época, Papel, Alto contraste y temas especiales, con modo claro u oscuro; modo para daltonismo, tamaño de texto, animaciones y sonido.
8. **Selectores con buscador** que ignoran tildes, en orden alfabético y agrupados.

---

## 9. Oficina en píxeles (1.0)

La pestaña Estudio abre en tu oficina, en píxeles. Todo se dibuja con código sobre un lienzo (canvas): no hay archivos de imagen.

- **Tu oficina** se ve desde arriba, en tres cuartos, como la sala de un juego de mazmorras en píxeles mezclada con la oficina de un simulador de estudio: el suelo de frente y la cara de las paredes y los muebles a la vista. La cámara sigue a tu personaje.
- **Ambiente** (Personalizar):
  - **Aventura** (predeterminado): penumbra con focos de luz que titilan, suelo de piedra de castillo, muro de sillería con pilares y apliques, puertas con pilares dorados y flechas de luz en el suelo, y chispas que suben de los braseros.
  - **Clásico:** la oficina iluminada.
  - **Noche:** más oscura.
  - **Neón:** suelo de cuadrícula y tótems cian y magenta.
- **Ambones:** cada estación tiene un marcador que flota encima y un círculo rúnico en el suelo que se enciende al acercarte. Tu personaje lleva un anillo verde.
- **Los departamentos** están fuera de la oficina, detrás de sus cuatro puertas, y se ven en perspectiva isométrica.

**Salas**
- **Mi oficina:**
  - Estaciones: escritorio de creación, tablero de proyectos, archivo de obras, vitrina de trofeos (Salón de la Fama), mapa del mundo, calendario, personal de planta, mesa de negocios y el ascensor (una escalera antes de 1880).
  - Cuatro lámparas sobre pedestales cambian con la época: braseros, globos de gas, lámparas de pantalla, columnas de luz y orbes flotantes.
  - El archivo se llena de libros a medida que estrenas obras, y la vitrina se llena con los premios ganados.
  - Puertas: Creación al norte, Talentos al oeste, Negocios al este y Mundo al sur. Por cada puerta se ve el suelo del departamento.
- **Pasillo:** las puertas de todos los departamentos y el ascensor, en una sola vista.
- **Creación:** escritorio de creación, mesa de guionistas, tablero de proyectos, material y derechos, franquicias y taxonomía.
- **Negocios:** finanzas, caja fuerte y banco, distribución, construcciones, inversiones, sala de juntas y piratería.
- **Talentos:** escenario de casting, sala de talentos, personal, academia y espejo del avatar.
- **Mundo:** cartelera, rivales, premios, prensa y revista, noticias, rankings, tendencias, mapa y calendario.
- **Edificio:** la vista del edificio que crece con lo que construyes. Tocar un piso lleva a su sala.

**Cómo se juega**
- **Caminar:** se toca el suelo y el personaje busca el camino entre los muebles. En pantalla completa también hay un joystick. En computador se usan las flechas.
- **Usar una estación:** se toca el mueble, o se camina hasta él y se pulsa el botón de acción (o Enter). Se abre la pantalla de siempre.
- **Cambiar de sala:** caminando hacia una puerta, tocándola o tocando el minimapa.
- **Avanzar:** el botón del rayo pasa una semana.
- Las pantallas abiertas desde la oficina muestran «Volver a la oficina».
- Las secciones que la guía todavía no abrió avisan en lugar de abrirse.
- Hay botones con el nombre de cada estación debajo del lienzo, para quien prefiera no caminar.
- **En pantalla completa** hay un panel con la caja, el avance de las producciones y los fans, el minimapa con la fecha, el joystick y los botones.

**La simulación se ve**
- El personal de planta y el equipo de las obras en producción aparecen trabajando.
- Al pasar las semanas salen burbujas: dinero ganado o perdido, avance de la producción, fans nuevos y premios.
- La máquina del escritorio cambia con la época: pluma (hasta 1869), máquina de escribir (1870–1979), monitor de tubo (1980–1999), pantalla plana (2000–2079) y holograma (desde 2080).
- Por la ventana se ve un horizonte de la época, con ventanas encendidas desde 1900 y luces futuristas desde 2050; el cielo cambia con el mes.

**Personalizar**
- Suelo y paredes de cada sala, madera de los muebles, alfombra y sofá.
- Personaje: ropa, pelo, piel y peinado (corto, largo, moño, rapado, gorra, sombrero).
- Decoración: plantas, pósters de tus obras, reloj, lámpara, globo, cuadro, estatua y gato de la oficina; el acuario desde 1850 y la máquina expendedora desde 1950.
- La oficina se puede ocultar y volver a la vista clásica del Estudio.

**Ampliar:** modo a pantalla completa con fecha, caja, +1 semana y Automático, para ver la oficina mientras corre la simulación.

**Bastión (1.0.1):** cámara cercana (toda la sala, cerca o muy cerca), muros gruesos de bloques con el vacío afuera, estandartes del estudio, contorno y sombra en muebles y personas, y tu gente en racha con llamas y burbujas de +puntos. Tus creativos ocupan los puestos libres de la oficina.

**Código:** `industry-art/build/oficina/` (`ofi_bastion.js` para el Bastión). El motor de la oficina (`ofi_motor.js`, `ofi_cenital.js`) viene de la rama alterna. El ambiente Aventura está en `ofi_aventura.js`. La Edición Estudio de la rama alterna no forma parte de la 1.0 definitiva.

---

## 10. Resumen del modelo de datos

Toda la partida vive en un objeto global `S`, que se guarda entero como JSON. Las configuraciones del jugador van aparte en `CFG`.

### `S` (partida)
| Campo | Qué guarda |
|---|---|
| `v`, `sd`, `rng` | Versión del motor, semilla de la partida (texto) y estado del generador de azar (cuatro enteros). |
| `pn`, `sn`, `sp`, `tg` | Nombre del jugador, nombre del estudio, especialidades y temas de la compañía. |
| `y0`, `t` | Año inicial y semanas transcurridas. El año es `y0 + floor(t/52)`. |
| `sede`, `reg`, `esc`, `df` | Sede, región, escala y dificultad. |
| `cash`, `cap0`, `rev`, `revR` | Caja, capital inicial, ingresos acumulados y en dólares de hoy. |
| `fy`, `lm`, `hist`, `neg` | Año fiscal por categorías, libro mensual (36 meses), caja de las últimas 60 semanas y semanas en rojo. |
| `pj` | Obras propias (ver abajo). |
| `tl`, `me` | Talentos (1.000 más el jugador) e índice del jugador. |
| `rv`, `rw` | Estudios rivales y registro corto de sus obras. |
| `mk` | Mercado y cartelera de cada medio. |
| `fr` | Franquicias por id: nombre, líneas de canon, crossovers y crónica. |
| `stf`, `sets`, `ideas` | Personal de planta, sets permanentes e ideas guardadas. |
| `pop`, `fans`, `nom`, `win` | Prestigio, fans, nominaciones y victorias. |
| `ah`, `hof` | Palmarés y Salón de la Fama. |
| `nw`, `co`, `inf` | Noticias (últimas 60), tendencias por continente y niveles de infraestructura. |
| `ofx` | Oficina en píxeles: colores por sala, muebles, personaje y decoración. |
| `vcA` | Uso reciente de cada acción de vida comercial (para los rendimientos decrecientes). |

### `S.pj[i]` (obra propia)
`id`, `n` (título), `m` (medio), `gn` (géneros), `tone`, `ty` (tipo), `tm` (temas), `cast` (personajes), `crew` (oficio → talento), `bud` (presupuesto), `y` (año), `st` (etapa: 0 producción, 1 lista, 2 con fecha, 3 estrenada, 4 archivo), `rt` (semana de estreno), `c` y `a` (crítica y público), `E` (expectativa), `gross`, `gR`, `earn`, `mkc` (marketing), `aw` (premios), `fid` (franquicia), `xf` (crossovers), `vc` (vida comercial: usos, última semana e historial).

### `S.tl[i]` (talento)
`id`, `n`, `r` (oficio principal), `s` (habilidad en cada oficio), `e` (energía), `age`, `ge`, `na` (origen), `pot` (potencial), `bx` (taquilla acumulada), `pj` (obras), `ex` (contrato exclusivo), `ret`, `dead`, `you` (el jugador).

### `S.rw[i]` (obra rival, registro corto)
`id`, `n`, `o` (estudio), `m`, `g0` (género principal), `ag`, `A` y `C` (público y crítica), `E`, `b` (presupuesto), `y`, `d` y `a` (dirección y protagonista), `gR`. La ficha completa se genera al abrirla.

### `CFG` (configuración)
Tema, tamaño de texto, sonido, animaciones, daltonismo, autoguardado, dólares de hoy, velocidad del modo automático, idioma y si se muestra la oficina.

---

## 11. Glosario

- **Archivo:** obras que salieron de cartelera; siguen generando licencias y pueden volver.
- **Ayuda «i»:** ficha que explica una opción y trae un dato curioso real.
- **Canon:** orden oficial de las obras de una franquicia, por líneas.
- **Cartelera:** obras en su ventana principal de venta.
- **Cronología interna:** orden de los hechos dentro de la ficción, distinto del orden de estreno.
- **Crossover oficial / no oficial / con licencia:** cruce de franquicias; solo el oficial entra al canon de ambas; con licencia, cuando la otra es de un rival.
- **Dólares de hoy:** cifras convertidas a dinero de 2025 para comparar épocas.
- **Ambiente:** estilo visual de la oficina (Aventura, Clásico, Noche o Neón).
- **Ambón:** estación de la oficina. Al acercarse se enciende y abre una pantalla del juego.
- **Embudo:** filtro de verosimilitud que deja solo combinaciones posibles en ficción o realidad.
- **Encargar / encomendar / coproducir:** pedir una obra a otro estudio; dar una idea propia a un rival o a tus artistas; producir a medias con un rival.
- **Estación:** mueble de la oficina en píxeles que abre una pantalla del juego.
- **Expectativa:** lo que el público espera; si la obra queda por debajo, el boca a boca la hunde.
- **Ficha pop:** tarjeta para compartir una obra con su portada.
- **Franquicia:** grupo de obras que nacen de una original; toda obra nace como franquicia.
- **Género principal (★):** el primer género elegido; pesa el doble.
- **Material:** obras de dominio público, derechos comprados e ideas archivadas que se pueden adaptar.
- **Medio:** cine, series, videojuegos, teatro, música o libros.
- **Personaje prestado:** personaje de otra obra traído sin adaptarla; no une franquicias.
- **Plan de salida:** orden y fechas de las ventanas de venta de una obra.
- **Semilla:** texto que fija el azar de una partida o de una obra rival; la misma semilla da el mismo resultado.
- **Set permanente:** construcción que deja una superproducción; se reutiliza, se alquila y se visita.
- **Tipo de obra:** formato dentro de un medio (cortometraje, sitcom, soulslike, kabuki, EP, folletín…).
- **Ventana:** canal de venta en su momento: sala, físico, TV, streaming, radio, gira, digital.
- **Vida comercial:** acciones de la industria real antes y después del estreno, en la ficha de cada obra.

---

## 12. Lo propio de la 1.0 definitiva

Además de lo descrito arriba, la 1.0 definitiva trae lo siguiente:

- **Portada de revista:** «Edición 1.0», Partida rápida (el dado elige época, país y estudio), sumario con la campaña **Seis siglos**, el **Reto de la semana** (el mismo mundo para todos durante 10 años) y el **modo LAN** con amigos en la misma red Wi-Fi.
- **705 temas en 44 grupos**, con 16 grupos nuevos: guerra y vida militar, western y frontera, noir y justicia, ciencia ficción y espacio, fantasía y criaturas, terror y monstruos, catástrofes, arcos y viajes del héroe, mundo antiguo, de la Edad Media al Barroco, siglos XIX y XX, mitologías del mundo y culturas de Asia, África y Oceanía, América y Europa. Los temas históricos tienen año y épocas. Los fantásticos solo valen para ficción. Los violentos no se pueden usar en obras infantiles.
- **Rendimiento:**
  - El catálogo de streaming y «Tus licencias» van por páginas, con buscador. Antes, 5.000 títulos colgaban la app.
  - Las franquicias se calculan con un índice: Negocios pasó de 1 s a 27 ms.
  - El guardado comprime en segundo plano.
  - Los diccionarios en francés y portugués se cargan solo si se usan.
- **Autoguardado** cada mes, cada 3 meses o cada año. Avisa si guardar ya tarda.
- **Bóveda del streaming:** muestra los lugares libres y pide confirmar la compra si sobran.
- **Informe de errores** en Ajustes: se guarda solo en el dispositivo y se puede copiar.
- **Búsquedas sin tildes** en todas las listas por nombre.
- **Web instalable** (`https://juanfeliperico369-stack.github.io/UnoCero/`): funciona sin conexión, se puede añadir a la pantalla de inicio del teléfono y pide almacenamiento persistente para las partidas.
- **App de iPhone y iPad** (`industry-art/ios/`), compilada y probada en un simulador con GitHub Actions.

## 13. Lo propio de la 3.0

### 13.1 La Ruta
- 100 niveles. Llegar al nivel *n* cuesta 40·n + 4·n² puntos en total: unos 44.000 para el 100.
- Cada nivel abre una página de la historia: diez temporadas de diez páginas. La historia completa está en `HISTORIA.md`.
- 198 piezas: diseños, oficinas, mascotas, marcos, pisos y más. Todas se ganan jugando; también se pueden comprar una por una, por temporada o todas.
- 26 acontecimientos del mundo que pasan si juegas esos años, cada uno con una decisión.

### 13.2 Diseño vivo
El juego abre con la Revista, el diseño de la 1.0. Encima, la interfaz cambia sola:

| Qué lo mueve | Qué cambia |
|---|---|
| El año | 46 corrientes, del Barroco a 2300: color, textura, letra de los títulos, forma de los botones y viñeta de la portada |
| La estación y el país | La franja de arriba y unas pocas hojas, copos o gotas. En el sur va al revés y en el trópico hay lluvia o sol |
| Cómo va el estudio | Gloria tras un premio, cinta de alerta si debes plata, luto en guerras y pestes |
| Tu medio más fuerte | El motivo de la franja: cinta, líneas de pantalla, píxeles, telón, pentagrama o libros |

- El color siempre cumple el contraste AA: el armado falla si una corriente no lo cumple.
- Cada corriente trae un dato real. Desde 2040 los estilos son imaginados y así se dice, pero el dato sigue siendo real.
- El **Museo del diseño** guarda las que viviste y deja fijar una. Se puede apagar en Ajustes.

### 13.3 Cinemáticas
Planos con cámara sobre viñetas vectoriales, con lluvia, polvo, chispas, papel o tinta. Hay una para empezar, una al abrir y al cerrar cada temporada y una por acontecimiento. La última trae los créditos con el nombre de tu estudio. Se avanza con un toque, se saltan con un botón y respetan «reducir movimiento».

### 13.4 Negocio dentro del juego
Un anuncio por nivel en la Normal, al cerrar la página. Ninguno en la de Pago. Ninguna compra da ventaja sobre lo que se consigue jugando. Ver `NEGOCIO-LANZAMIENTO-COMUNIDAD.md`.

### 13.5 Idiomas
Español, inglés, francés y portugués, escritos a mano. Alemán, italiano, ruso, chino, japonés, coreano y turco en beta: la historia y el glosario a mano y el resto automático. Desde la 3.1 los 26 acontecimientos también están traducidos a mano en los siete. Sin red: todo viaja dentro del archivo.

### 13.6 Oficio (3.1): que se note la mano
El pedido del autor: que nada parezca hecho por una IA, detallando y sin rehacerlo todo.

| Antes | Ahora |
|---|---|
| Letra Inter, la más usada por las plantillas | Seis tipografías con historia: Londrina Solid (sacada de los letreros de São Paulo), Asap y Alegreya (fundidoras argentinas), Grenze Gotisch, Chivo Mono y Mansalva para los globos del cómic |
| La misma tarjeta con la misma sombra en todas partes | La hechura cambia con la época: doble filete de grabado, cartel, imprenta corrida, pantalla y porvenir |
| Números «01» en contorno y rayas onduladas | Un objeto dibujado en cada sección: casa, claqueta, boina, catalejo, bombín y copa. La raya es una pincelada |
| Todas las personas con la misma cara | Un elenco: tú, con bufanda, mechón y la mano manchada; Nina Cobre, con gafas de ácido y delantal; Baltasar Ocre, con bombín y narizón; Lázaro Neón, con cresta y audífonos; y Terca, la prensa, con ojos y dientes |
| Mascotas como círculos de color | Cada pieza de la colección, dibujada |

- **El logo no cambia:** es el original, «IA» con el destello sobre la claqueta (el autor, 25‑dic). Tinta vive en la historia y en la colección, no en los logos.
- **Regla:** el contorno se dibuja irregular y con un halo de papel, para que las figuras se lean sobre cualquier fondo.
- **Dónde está:** `build/oficio/`, `build/fuentes/`, `hechura()` en `build/ruta/armar_ruta.py` y `vPersona()` en `build/ruta/vinetas_3_0.js`.
- **Peso:** el armado quita comentarios y espacios (`build/ligero.js`). El juego pesa 9,2 MB y se lee menos por dentro.

### 13.7 Pantalla (3.2 y 3.2.2): una aplicación, no una página

- **Bordes:** el juego sabe si el teléfono usa botones o gestos, dónde está la cámara y cuánto mide cada barra. Android se lo pasa por `ptaBordes()`; en iPhone y la web lo da el navegador.
- **Movimiento:** la página está fija y solo se desplaza el contenido. No hay rebote, zoom ni menú de tecla larga. Atrás cierra la hoja, vuelve al Estudio y pregunta antes de salir.
- **Tamaños:** probado de 280 a 3440 px de ancho, vertical y horizontal. En horizontal la oficina se reparte en tres columnas.
- **Rendimiento, con un procesador 4 veces más lento, 3.1.1 → 3.2:** primera imagen de 1,5 s a 0,2 s; oficina, un 25 % menos de trabajo; sección quieta, de 20–25 a 3–6 ms por segundo.
- **El diario de hoy:** un dato real y un sello por día. Son 14 y los que faltan no se pierden: premia volver, no castiga faltar.
- **Tu opinión:** arma un texto que el jugador comparte a mano. El juego no envía nada solo.
- **Dónde está:** `build/pantalla/`, `build/ruta/diario_3_2.js`, `MainActivity.java`. Pruebas: `build/pruebas/pantallas.js` y `aplicacion.js`.

## 14. Lo propio de la 4.0: «El hilo y la chispa»

### 14.1 La idea
Al fondo del cuarto prestado hay otra puerta. Ahí viven **Hebra**, un hilo que recuerda todas las manos que lo tocaron, y **Chispa**, una luz que solo sabe preguntar «¿y si…?». El Blanco no borra cosas: borra los nombres de quienes las hicieron. El vestido queda en el museo; la costurera, no. Cada encargo es una oportunidad de anotar un nombre.

**La pregunta del modo:** ¿quién hizo lo que llevas puesto y lo que tienes en la mano?

### 14.2 Un encargo, en cinco pasos

| Paso | Moda | Tecnología |
|---|---|---|
| Escuchar | El cliente dice dos o tres deseos y esconde otro. Alcanza el tiempo para una pregunta de tres | Igual |
| Diseñar | 39 piezas, vuelo, largo, ajuste y un patrón propio de 12 × 12 | 40 piezas |
| Cortar o conectar | Acomodar moldes gastando poca tela | Girar cables hasta que la energía llegue a todo |
| Hacer | Tus manos, taller del barrio, máquina propia o fábrica lejana. Se decide si la etiqueta lleva nombres | Igual |
| Mostrar | Pasarela con poses y foto | Tres pruebas (tumbarlo de la mesa, dejarlo prendido toda la noche, dárselo a alguien sin explicar) y una presentación donde exagerar tiene costo |

El corte y la conexión se pueden dejar al taller: queda bien, pero no tan bien como a mano.

### 14.3 Historia, mundo libre y sin fin
- **24 encargos** de 1726 a 2300, con un hecho real y un dilema sin respuesta perfecta.
- **Cuatro finales** según dos medidas que el juego no muestra: cuánto cuidaste a la gente y cuánto cuidaste el oficio.
- **Encargos sin fin:** se elige la época y llega alguien nuevo. Algunos clientes vuelven y recuerdan lo que les hiciste.
- **Dibujar por gusto:** sin cliente, sin reloj y con todas las piezas.
- **Like Book:** los personajes de tus libros entran a pedir algo.

### 14.4 Reglas
1. Su azar y su dinero son aparte: el taller nunca daña la partida del estudio (`ia40.taller`).
2. La deuda tiene fondo: se empeña una pieza o se cierra una temporada. Nadie pierde el taller.
3. Cada pieza tiene años de vida. No hay poliéster en 1800.
4. Los temas duros (Triangle, Rana Plaza) se cuentan con respeto, sin imágenes de la tragedia y desde quien trabajaba ahí.
5. Las 12 piezas de la mesa de trabajo se ganan en La Ruta, y no dan ventaja.

### 14.5 Lo demás de la 4.0
- **Modo fácil:** una obra nueva en tres decisiones. Es el modo de quien ha estrenado menos de ocho obras; se cambia cuando se quiera.
- **Dinero por época:** el cine cuesta lo de su década, en partidas nuevas. Ser muy grande cuesta mantenimiento.
- **Casino:** solo en la Completa.
- **Dónde está:** `build/talleres/`, `build/seguro/` y `build/idiomas/arreglos.txt`.


## 15. Lo propio de la 4.1: «Barra»

### 15.1 La idea
El estudio no se detiene cuando miras para otro lado. La 4.1 deja jugar mientras trabajas: una tira en la barra de tareas, una ventana flotante o una notificación con botones.

### 15.2 Mecánicas
- **Chispazos:** una estrella dorada sobre alguien del equipo, 14 segundos para atraparla. Da fans y prestigio y a veces adelanta la obra en curso una semana. La racha llega hasta ×5.
- **Turnos de enfoque:** 25 minutos reales con una semana cada 15 segundos. Para si hay una decisión. Premia con fans, prestigio, una semana menos en cada obra y días seguidos.
- **Rueda de mando y hoja de controles:** ver `CONTROLES.md`.

### 15.3 Reglas
1. Nada se compra: los premios son fans y prestigio, que también se ganan jugando.
2. La partida no cambia de formato; lo propio va en `ia41.barra`.
3. La tira nunca toma decisiones por el jugador: si hay una, avisa y espera.
4. Sin servidor: los avisos son locales y los botones solo pasan el tiempo o atrapan chispazos.
