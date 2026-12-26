# 02 · Hallazgos, de más a menos grave

Certeza: *comprobado* = reproducido o leído en el código; *probable*; *sospecha*.

### H-001 · Los 7 idiomas beta tienen botones principales mal traducidos
Gravedad: bloquea el lanzamiento (en esos idiomas)
Tipo: texto
Certeza: comprobado
Dónde: diccionario beta (`build/idiomas/*.txt`); Talento › Oficina
Cómo repetirlo: Ajustes › Deutsch › Talente › Büro. El botón de despedir dice «Feuer» (`05-textos/aleman-despedir-feuer.png`).
Qué pasa y qué debería pasar: Despedir = «fuego / incendio / abrir fuego»; Contratar = «alquiler»; Jugar = «obra de teatro»; fans = «ventiladores». Deberían ser Entlassen, Einstellen, etc.
A quién afecta y cuánto: a todo el que juegue en de, it, ru, zh, ja, ko, tr. La etiqueta «beta» no salva esto.
Cómo lo arreglarías y cuánto trabajo pide: ocultar los 7 (minutos) y publicar es/fr/pt/en; después, traducción con contexto y revisor nativo por idioma.

### H-002 · El cine mudo de 1925 se comporta como el de hoy
Gravedad: grave
Tipo: error
Certeza: comprobado
Dónde: `RF` (legible.html ~10641, sin filtro de año); frases `guion@3` (~47747) y `mus` (~63396), sin filtro de época
Cómo repetirlo: partida Cine mudo, Nueva York, 1925; producir y estrenar.
Qué pasa y qué debería pasar: el plan de salida ofrece «Digital / streaming» y «Disco / físico»; la crítica de una película muda elogia los diálogos y «una banda sonora para escuchar aparte»; el calendario muestra «Pop days» (lista `FESTV`, desde 1850). Todo debería depender del año.
A quién afecta y cuánto: a cualquiera que empiece antes de 1930 (es la partida por defecto que probé). Rompe la promesa central: la historia.
Cómo lo arreglarías y cuánto trabajo pide: año mínimo por formato, frase y festival; una prueba que recorra cada época. Unos días.

### H-003 · El presupuesto «típico» de 1925 es absurdo
Gravedad: grave
Tipo: equilibrio
Certeza: comprobado
Dónde: `TB()` (~14924), `MKP` cine `tb=105` (~12442); pantalla de nueva partida
Cómo repetirlo: nueva partida en 1925: «$10,2 M» de la época por película.
Qué pasa y qué debería pasar: el promedio de un largometraje de MGM rondaba los 158.000 dólares y «Ben-Hur», la muda más cara, 3,9 millones ([Ben-Hur](https://en.wikipedia.org/wiki/Ben-Hur_(1925_film)), [Guinness](https://www.guinnessworldrecords.com/world-records/69905-most-expensive-film-produced-silent-genre)). El juego pone como *normal* unas 65 veces ese promedio y 2,6 veces Ben-Hur.
A quién afecta y cuánto: a toda la economía de las épocas antiguas.
Cómo lo arreglarías y cuánto trabajo pide: curva de presupuesto por década con anclas documentadas, y reequilibrar. Una o dos semanas.

### H-004 · Las partidas largas se arrastran
Gravedad: grave
Tipo: rendimiento
Certeza: comprobado (medido dos veces, en computador; el teléfono es simulado)
Dónde: simulación semanal y tamaño del estado
Cómo repetirlo: jugar (bot) desde 1900; medir cada 10 años.
Qué pasa y qué debería pasar: una semana pasa de 2,8 ms (1910) a 70 ms (2130) sin frenar el procesador; el estado pasa de 4,9 MB (1950) a 21,8 MB (2100). Con procesador ×4, año 150: semana 159 ms (peor 683), guardar 1,5 s, 36 fotogramas/s. El juego promete de 1700 a 2300.
A quién afecta y cuánto: justo a tus jugadores más fieles, y más en teléfonos baratos.
Cómo lo arreglarías y cuánto trabajo pide: podar o resumir historia vieja (obras, noticias, personas retiradas), índices en lo que recorre todo cada semana. Una a tres semanas.

### H-005 · No hay riesgo real, salvo en el extremo, donde jugar es peor que no hacer nada
Gravedad: grave
Tipo: equilibrio
Certeza: comprobado con el bot del autor (no es una persona)
Dónde: economía general; dificultad 4
Cómo repetirlo: `build/pruebas/qa_bot_r.js`, partidas desde 1925.
Qué pasa y qué debería pasar: en dificultades 0–2, casi ninguna partida llega a caja negativa y la caja suele crecer cientos o miles de veces. En dificultad 4: jugando con capital normal, quiebran 4 de 5 partidas (1808 y 1930–1932); sin hacer nada durante 25–100 años, se sobrevive con millones. El cine da fortunas; con solo música la caja baja de 1.126 M a 6 M (dólares de hoy) en 40 años aunque ninguna obra figure como pérdida.
A quién afecta y cuánto: a la rejugabilidad: sin amenaza no hay decisión.
Cómo lo arreglarías y cuánto trabajo pide: costos fijos ligados al tamaño, ingresos decrecientes, rentabilidad comparable entre medios, y una prueba automática de equilibrio. Varias semanas.

### H-006 · El modo inglés todavía habla español
Gravedad: grave
Tipo: texto
Certeza: comprobado que el traductor no las traduce; probable su aparición exacta en cada pantalla
Dónde: `05-textos/ingles-sin-traducir.tsv`
Cómo repetirlo: pasar esas cadenas por el juego en inglés.
Qué pasa y qué debería pasar: 680 candidatas quedan en español o mezcladas («ingresa about everything of october a marzo»). Algunas son nombres propios correctos; muchas no.
A quién afecta y cuánto: al mercado más grande.
Cómo lo arreglarías y cuánto trabajo pide: traducir por frase completa, no por palabras; prueba que falle si queda español. Dos o tres días.

### H-007 · Demasiado formulario antes de jugar
Gravedad: media
Tipo: arte
Certeza: comprobado (medidas); la molestia es opinión
Dónde: Nueva partida y «Nueva obra»
Cómo repetirlo: 412×860; abrir Nueva obra: 10.766 px de alto, 202 botones, 29 listas, 19 campos.
Qué pasa y qué debería pasar: la primera obra debería pedir tres decisiones y dejar el resto en «más opciones».
A quién afecta y cuánto: a casi todo jugador nuevo.
Cómo lo arreglarías y cuánto trabajo pide: modo sencillo por defecto. Una semana.

### H-008 · La privacidad promete más de lo que el cifrado LAN da
Gravedad: media
Tipo: seguridad
Certeza: probable (leído en el código, no atacado)
Dónde: legible.html ~71390; texto «Seguridad» de privacidad
Qué pasa y qué debería pasar: la clave sale de 6 dígitos (un millón de opciones) con sal fija; alguien en la misma red que grabe el tráfico podría probarlas todas sin conectarse. El texto dice que sin el código nadie puede leer nada.
A quién afecta y cuánto: poco (juego en red local, sin datos sensibles).
Cómo lo arreglarías y cuánto trabajo pide: rebajar la promesa (minutos) o código más largo.

### H-009 · La app de Android ignora el tamaño de letra del teléfono, y la cabecera no aguanta textos largos
Gravedad: media
Tipo: arte
Certeza: comprobado (código y captura)
Dónde: `MainActivity.java:119` `setTextZoom(100)`; cabecera
Qué pasa y qué debería pasar: quien agranda la letra del sistema no ve cambio (hay opción propia en Ajustes). En alemán «Ereignis» se monta sobre «Überspringen»; el subtítulo de la cabecera se corta incluso en español.
A quién afecta y cuánto: baja visión y pantallas pequeñas.
Cómo lo arreglarías y cuánto trabajo pide: respetar la escala con un tope y dejar que la barra haga dos filas. 1–2 días.

### H-010 · Gasta procesador aunque no toques nada
Gravedad: media
Tipo: rendimiento
Certeza: comprobado en simulación
Dónde: oficina animada en Inicio
Qué pasa y qué debería pasar: en reposo ocupa 43–53 % de un núcleo frenado ×4. Debería bajar fotogramas tras unos segundos quieto.
A quién afecta y cuánto: batería y calor. No medido en teléfono real.
Cómo lo arreglarías y cuánto trabajo pide: 1 día.

### H-011 · Una partida alterada entra sin validar
Gravedad: leve
Tipo: error
Certeza: comprobado
Dónde: `importar()`, `abrir()`
Qué pasa y qué debería pasar: un archivo con suma correcta pero datos imposibles se importa y muestra «$NaN»; otro da el error en inglés «Cannot read properties of undefined». No logré ejecutar código con nombres maliciosos (89 tipos de campo, pantallas principales).
A quién afecta y cuánto: solo a quien importe archivos ajenos.
Cómo lo arreglarías y cuánto trabajo pide: validar forma y números antes de cargar. 1 día.

### H-012 · Los lectores de pantalla no se enteran de los avisos
Gravedad: leve
Tipo: arte
Certeza: comprobado (no probado con TalkBack)
Qué pasa y qué debería pasar: no hay ninguna región `aria-live`; los avisos pasan en silencio.
Cómo lo arreglarías y cuánto trabajo pide: horas.

### H-013 · Pruebas del autor frágiles
Gravedad: leve
Tipo: error
Certeza: comprobado
Cómo repetirlo: `build/comprobar.sh`: fallaron «cinematicas» (tiempo agotado) y «compras»; solas, cine pasa y compras falla 1 de 3. Una página vacía `file://` en ese navegador también pierde datos al reabrir (3 de 20): culpa del entorno, no probada del juego.
Cómo lo arreglarías y cuánto trabajo pide: servir por `http://localhost` en las pruebas. Horas.

### H-014 · Repetición del nombre y rótulos confusos
Gravedad: leve
Tipo: texto
Certeza: comprobado
Dónde: ofertas de empleo («(tú)» repetido); cabecera «toca: dólares de hoy»; sinopsis generadas incoherentes («Hoy… reinado del Terror» en 1925)
Cómo lo arreglarías y cuánto trabajo pide: horas, salvo las sinopsis (días).

### H-015 · La sala LAN lee líneas sin límite antes de medirlas
Gravedad: leve
Tipo: seguridad
Certeza: sospecha
Dónde: `RedLocal.java`, `in.readLine()` antes del tope de 256K
Qué pasa y qué debería pasar: otro equipo de la misma red podría agotar la memoria.
Cómo lo arreglarías y cuánto trabajo pide: leer con tope. Horas.

### H-016 · La Catrina, imprecisa
Gravedad: leve
Tipo: error
Certeza: comprobado
Dónde: `build/ruta/corrientes.txt`, ficha 13
Qué pasa y qué debería pasar: Posada grabó la «Calavera Garbancera» (c. 1912); el nombre «Catrina» es posterior ([PBS](https://www.pbs.org/newshour/arts/how-la-catrina-became-the-iconic-symbol-for-the-day-of-the-dead)).
Cómo lo arreglarías y cuánto trabajo pide: minutos.
