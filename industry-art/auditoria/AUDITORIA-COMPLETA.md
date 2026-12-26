# Auditoría completa de Industry Art 3.2.2

Un solo documento con todo lo escrito. **No cubre el 100 %:** 25 elementos revisados, 256 por encima y 137 pendientes (al final, qué falta). El juego no se modificó.


---

## Industry Art 3.2.2 · Resumen de la auditoría (26-12-2026)

**Veredicto:** obra ambiciosa y con identidad, estable en las pruebas, pero **no está lista para lanzarse**. Primero dos cosas urgentes (seguridad y llave de firma); después, 2–3 semanas de arreglos para salir en español.

**No es una auditoría al 100 %** (ver «Lo que falta» en `BITACORA.md` y `COBERTURA.csv`).

### Lo más grave
1. Un paquete importado o un participante de la sala LAN puede ejecutar código en tu juego (H-022).
2. Todo se firma con una llave que tus documentos dan por perdida (H-023).
3. Idiomas beta con botones absurdos, líneas vacías y nombres perdidos (H-001, H-025).
4. 1925 se comporta como hoy (H-002, H-003).
5. Partidas largas lentas (H-004) y sin tensión (H-005).
6. El repositorio es público aunque el relevo pide lo contrario (H-017).

### Lo más valioso
La Ruta y sus cinemáticas · la identidad visual · seis siglos y seis medios en un solo archivo sin red · guardado que aguanta basura y disco lleno · sin llaves en el historial · las partidas de la 1.0 y la 1.6.6 abren bien · las pruebas del proyecto pasan.

### Qué hacer mañana
1. Comprobar qué llave de firma tienes y hacerle dos copias.
2. Cerrar el hueco de código (H-022).
3. Pasar el repositorio a privado.
4. Ocultar los siete idiomas beta.

### Notas (0–10; 5 = juego normal de tienda)
| Criterio | Nota | Por qué · para subir 2 |
|---|---|---|
| Jugabilidad | 5 | mucho formulario · modo de tres decisiones |
| Profundidad | 7 | muchos sistemas · que se afecten entre sí |
| Claridad | 4 | pantallas de 14 alturas · ocultar lo avanzado |
| Equilibrio | 3 | sin riesgo · H-005 |
| Historia | 7 | La Ruta · que reaccione a tus obras |
| Verosimilitud | 4 | anacronismos · H-002, H-003 |
| Código | 4 | 319 reasignaciones · consolidar capas |
| Rendimiento | 5 | bien al inicio, mal tarde · H-004 |
| Estabilidad | 8 | sin errores en las partidas simuladas · probar en teléfonos |
| Seguridad | 4 | antes puse 7; bajó por H-022 · cerrarlo y validar lo que entra |
| Idiomas | 3 | H-001, H-006, H-025 · ocultar y revisar |
| Arte | 7 | voz propia · unificar oficina y cómic |
| Música | sin nota | la medí, no la escuché |
| Interfaz | 4 | recargada · jerarquía y aire |
| Accesibilidad | 4 | hay opciones; faltan avisos y letra del sistema |
| Originalidad | 7 | la combinación no la encontré en otro |
| Posibilidad comercial | 3 | nicho sin audiencia propia · público probado y foco |

**¿Lanzarlo ya?** No. La web, para 20 personas de confianza, sí, avisándoles que no importen paquetes ajenos.

**Aviso:** este repositorio es público; quien lo visite puede leer estos hallazgos.

---

## 01 · Primera impresión

**Cómo se hizo (léelo antes):** jugó una IA, no una persona. Partida nueva en Chromium, pantalla de 412×860 con toque, con capturas y lectura de pantalla: *Cine mudo, Nueva York, 1925*, todo por defecto. Antes de jugar ya había leído el README, así que no llegué del todo «en frío». El «minuto a minuto» es por pasos, no por reloj: un automatismo no tarda lo que tarda una persona. Lo que sientes al tocar (vibración, sonido, fluidez en un teléfono real) **no lo pude comprobar**.

### Paso a paso

1. **Portada.** Estilo cómic/risografía rojo y negro, con carácter. «Nueva partida» y «Partida rápida» se entienden. Hay más de 15 entradas de menú antes de haber jugado.
2. **Asistente de partida: 5 pasos.** Unos 40 géneros, un avatar con nacionalidad y unos 25 atributos de apariencia. Demasiado antes de la primera obra.
3. **Capital inicial.** «$1,00 B (≈$54,3 M de 1925) · presupuesto típico de una película: $10,2 M». Para 1925 eso es disparatado (ver H-002).
4. **Entrada y tutorial.** La cinemática («Antes de todo hubo una página en blanco.») es el mejor momento. Luego una hoja «Cómo jugar» y un tutorial de 5 pasos. El rótulo «toca: dólares de hoy» no se entiende. El título de arriba se corta: «1925 · sem 1 · Miniat…».
5. **Primera obra.** La pantalla de idea mide 10.766 px de alto sobre 785 visibles: casi 14 pantallas, con 202 botones, 29 listas y 19 campos de texto. «Recomendado» la rellena, pero la sinopsis que salió no tenía sentido: «Hoy, en Estados Unidos… una historia sobre el reinado del Terror», en 1925.
6. **Producción.** Otras 6,5 pantallas (5.103 px) y una lista de 40 guionistas.
7. **Interrupciones.** Las ofertas de empleo saltan una y otra vez, con el nombre repetido («… Abigail Carter (tú) …»).
8. **Estreno.** En 1925 el plan de salida ofrece «Digital / streaming» y «Disco / físico». El calendario muestra «Pop days» en 1926.
9. **Crítica.** La película muda *Crónicas de los fantasmas* recibe «Cada diálogo tiene filo», «La música la eleva» y «Una banda sonora para escuchar aparte», y todos los críticos salen marcados «(radio)». **Aquí se rompe la ilusión.**
10. **Resultado.** Crítica 81, público 81, ×2,4. En abril de 1926 la caja marca $1,10 B de hoy. Las pestañas se abren poco a poco (bien).

### Veredicto de la primera media hora

- **Me quedaría por:** la identidad visual, la amplitud (hacer obras de muchos medios a través de los siglos) y la sensación de progreso.
- **Me iría por:** el muro de formularios antes de ver nada pasar, y porque el juego habla de 1925 como si fuera hoy.

---

## 02 · Hallazgos, de más a menos grave

Certeza: *comprobado* = reproducido o leído en el código; *probable*; *sospecha*.

#### H-001 · Los 7 idiomas beta tienen botones principales mal traducidos
Gravedad: bloquea el lanzamiento (en esos idiomas)
Tipo: texto
Certeza: comprobado
Dónde: diccionario beta (`build/idiomas/*.txt`); Talento › Oficina
Cómo repetirlo: Ajustes › Deutsch › Talente › Büro. El botón de despedir dice «Feuer» (`05-textos/aleman-despedir-feuer.png`).
Qué pasa y qué debería pasar: Despedir = «fuego / incendio / abrir fuego»; Contratar = «alquiler»; Jugar = «obra de teatro»; fans = «ventiladores». Deberían ser Entlassen, Einstellen, etc.
A quién afecta y cuánto: a todo el que juegue en de, it, ru, zh, ja, ko, tr. La etiqueta «beta» no salva esto.
Cómo lo arreglarías y cuánto trabajo pide: ocultar los 7 (minutos) y publicar es/fr/pt/en; después, traducción con contexto y revisor nativo por idioma.

#### H-002 · El cine mudo de 1925 se comporta como el de hoy
Gravedad: grave
Tipo: error
Certeza: comprobado
Dónde: `RF` (legible.html ~10641, sin filtro de año); frases `guion@3` (~47747) y `mus` (~63396), sin filtro de época
Cómo repetirlo: partida Cine mudo, Nueva York, 1925; producir y estrenar.
Qué pasa y qué debería pasar: el plan de salida ofrece «Digital / streaming» y «Disco / físico»; la crítica de una película muda elogia los diálogos y «una banda sonora para escuchar aparte»; el calendario muestra «Pop days» (lista `FESTV`, desde 1850). Todo debería depender del año.
A quién afecta y cuánto: a cualquiera que empiece antes de 1930 (es la partida por defecto que probé). Rompe la promesa central: la historia.
Cómo lo arreglarías y cuánto trabajo pide: año mínimo por formato, frase y festival; una prueba que recorra cada época. Unos días.

#### H-003 · El presupuesto «típico» de 1925 es absurdo
Gravedad: grave
Tipo: equilibrio
Certeza: comprobado
Dónde: `TB()` (~14924), `MKP` cine `tb=105` (~12442); pantalla de nueva partida
Cómo repetirlo: nueva partida en 1925: «$10,2 M» de la época por película.
Qué pasa y qué debería pasar: el promedio de un largometraje de MGM rondaba los 158.000 dólares y «Ben-Hur», la muda más cara, 3,9 millones ([Ben-Hur](https://en.wikipedia.org/wiki/Ben-Hur_(1925_film)), [Guinness](https://www.guinnessworldrecords.com/world-records/69905-most-expensive-film-produced-silent-genre)). El juego pone como *normal* unas 65 veces ese promedio y 2,6 veces Ben-Hur.
A quién afecta y cuánto: a toda la economía de las épocas antiguas.
Cómo lo arreglarías y cuánto trabajo pide: curva de presupuesto por década con anclas documentadas, y reequilibrar. Una o dos semanas.

#### H-004 · Las partidas largas se arrastran
Gravedad: grave
Tipo: rendimiento
Certeza: comprobado (medido dos veces, en computador; el teléfono es simulado)
Dónde: simulación semanal y tamaño del estado
Cómo repetirlo: jugar (bot) desde 1900; medir cada 10 años.
Qué pasa y qué debería pasar: una semana pasa de 2,8 ms (1910) a 70 ms (2130) sin frenar el procesador; el estado pasa de 4,9 MB (1950) a 21,8 MB (2100). Con procesador ×4, año 150: semana 159 ms (peor 683), guardar 1,5 s, 36 fotogramas/s. El juego promete de 1700 a 2300.
A quién afecta y cuánto: justo a tus jugadores más fieles, y más en teléfonos baratos.
Cómo lo arreglarías y cuánto trabajo pide: podar o resumir historia vieja (obras, noticias, personas retiradas), índices en lo que recorre todo cada semana. Una a tres semanas.

#### H-005 · No hay riesgo real, salvo en el extremo, donde jugar es peor que no hacer nada
Gravedad: grave
Tipo: equilibrio
Certeza: comprobado con el bot del autor (no es una persona)
Dónde: economía general; dificultad 4
Cómo repetirlo: `build/pruebas/qa_bot_r.js`, partidas desde 1925.
Qué pasa y qué debería pasar: en dificultades 0–2, casi ninguna partida llega a caja negativa y la caja suele crecer cientos o miles de veces. En dificultad 4: jugando con capital normal, quiebran 4 de 5 partidas (1808 y 1930–1932); sin hacer nada durante 25–100 años, se sobrevive con millones. El cine da fortunas; con solo música la caja baja de 1.126 M a 6 M (dólares de hoy) en 50 años aunque ninguna obra figure como pérdida.
A quién afecta y cuánto: a la rejugabilidad: sin amenaza no hay decisión.
Cómo lo arreglarías y cuánto trabajo pide: costos fijos ligados al tamaño, ingresos decrecientes, rentabilidad comparable entre medios, y una prueba automática de equilibrio. Varias semanas.

#### H-006 · El modo inglés todavía habla español
Gravedad: grave
Tipo: texto
Certeza: comprobado que el traductor no las traduce; probable su aparición exacta en cada pantalla
Dónde: `05-textos/ingles-sin-traducir.tsv`
Cómo repetirlo: pasar esas cadenas por el juego en inglés.
Qué pasa y qué debería pasar: 680 candidatas quedan en español o mezcladas («ingresa about everything of october a marzo»). Algunas son nombres propios correctos; muchas no.
A quién afecta y cuánto: al mercado más grande.
Cómo lo arreglarías y cuánto trabajo pide: traducir por frase completa, no por palabras; prueba que falle si queda español. Dos o tres días.

#### H-007 · Demasiado formulario antes de jugar
Gravedad: media
Tipo: arte
Certeza: comprobado (medidas); la molestia es opinión
Dónde: Nueva partida y «Nueva obra»
Cómo repetirlo: 412×860; abrir Nueva obra: 10.766 px de alto, 202 botones, 29 listas, 19 campos.
Qué pasa y qué debería pasar: la primera obra debería pedir tres decisiones y dejar el resto en «más opciones».
A quién afecta y cuánto: a casi todo jugador nuevo.
Cómo lo arreglarías y cuánto trabajo pide: modo sencillo por defecto. Una semana.

#### H-008 · La privacidad promete más de lo que el cifrado LAN da
Gravedad: media
Tipo: seguridad
Certeza: probable (leído en el código, no atacado)
Dónde: legible.html ~71390; texto «Seguridad» de privacidad
Qué pasa y qué debería pasar: la clave sale de 6 dígitos (un millón de opciones) con sal fija; alguien en la misma red que grabe el tráfico podría probarlas todas sin conectarse. El texto dice que sin el código nadie puede leer nada.
A quién afecta y cuánto: poco (juego en red local, sin datos sensibles).
Cómo lo arreglarías y cuánto trabajo pide: rebajar la promesa (minutos) o código más largo.

#### H-009 · La app de Android ignora el tamaño de letra del teléfono, y la cabecera no aguanta textos largos
Gravedad: media
Tipo: arte
Certeza: comprobado (código y captura)
Dónde: `MainActivity.java:119` `setTextZoom(100)`; cabecera
Qué pasa y qué debería pasar: quien agranda la letra del sistema no ve cambio (hay opción propia en Ajustes). En alemán «Ereignis» se monta sobre «Überspringen»; el subtítulo de la cabecera se corta incluso en español.
A quién afecta y cuánto: baja visión y pantallas pequeñas.
Cómo lo arreglarías y cuánto trabajo pide: respetar la escala con un tope y dejar que la barra haga dos filas. 1–2 días.

#### H-010 · Gasta procesador aunque no toques nada
Gravedad: media
Tipo: rendimiento
Certeza: comprobado en simulación
Dónde: oficina animada en Inicio
Qué pasa y qué debería pasar: en reposo ocupa 43–53 % de un núcleo frenado ×4. Debería bajar fotogramas tras unos segundos quieto.
A quién afecta y cuánto: batería y calor. No medido en teléfono real.
Cómo lo arreglarías y cuánto trabajo pide: 1 día.

#### H-011 · Una partida alterada entra sin validar
Gravedad: leve
Tipo: error
Certeza: comprobado
Dónde: `importar()`, `abrir()`
Qué pasa y qué debería pasar: un archivo con suma correcta pero datos imposibles se importa y muestra «$NaN»; otro da el error en inglés «Cannot read properties of undefined». No logré ejecutar código con nombres maliciosos (89 tipos de campo, pantallas principales).
A quién afecta y cuánto: solo a quien importe archivos ajenos.
Cómo lo arreglarías y cuánto trabajo pide: validar forma y números antes de cargar. 1 día.

#### H-012 · Los lectores de pantalla no se enteran de los avisos
Gravedad: leve
Tipo: arte
Certeza: comprobado (no probado con TalkBack)
Qué pasa y qué debería pasar: no hay ninguna región `aria-live`; los avisos pasan en silencio.
Cómo lo arreglarías y cuánto trabajo pide: horas.

#### H-013 · Pruebas del autor frágiles
Gravedad: leve
Tipo: error
Certeza: comprobado
Cómo repetirlo: `build/comprobar.sh`: fallaron «cinematicas» (tiempo agotado) y «compras»; sola, cine pasa y compras falla a veces. Una página vacía `file://` en ese navegador también pierde datos al reabrir: culpa del entorno, no probada del juego.
Cómo lo arreglarías y cuánto trabajo pide: servir por `http://localhost` en las pruebas. Horas.

#### H-014 · Repetición del nombre y rótulos confusos
Gravedad: leve
Tipo: texto
Certeza: comprobado
Dónde: ofertas de empleo («(tú)» repetido); cabecera «toca: dólares de hoy»; sinopsis generadas incoherentes («Hoy… reinado del Terror» en 1925)
Cómo lo arreglarías y cuánto trabajo pide: horas, salvo las sinopsis (días).

#### H-015 · La sala LAN lee líneas sin límite antes de medirlas
Gravedad: leve
Tipo: seguridad
Certeza: sospecha
Dónde: `RedLocal.java`, `in.readLine()` antes del tope de 256K
Qué pasa y qué debería pasar: otro equipo de la misma red podría agotar la memoria.
Cómo lo arreglarías y cuánto trabajo pide: leer con tope. Horas.

#### H-016 · La Catrina, imprecisa
Gravedad: leve
Tipo: error
Certeza: comprobado
Dónde: `build/ruta/corrientes.txt`, ficha 13
Qué pasa y qué debería pasar: Posada grabó la «Calavera Garbancera» (c. 1912); el nombre «Catrina» es posterior ([PBS](https://www.pbs.org/newshour/arts/how-la-catrina-became-the-iconic-symbol-for-the-day-of-the-dead)).
Cómo lo arreglarías y cuánto trabajo pide: minutos.

---

### Añadidos en la sesión 2 (26-12-2026)

Por gravedad van así: H-017 (grave) junto a H-002; H-018 (media) junto a H-007; H-019 a H-021 (leves) al final.

#### H-017 · El repositorio sigue público, contra lo que pide el propio relevo
Gravedad: grave
Tipo: derechos
Certeza: comprobado (API de GitHub, 26-12)
Dónde: repositorio UnoCero; `docs/RELEVO.md` y `docs/PLAN.md` («Mudar todo a un repositorio privado», en proceso)
Cómo repetirlo: abrir el repositorio sin iniciar sesión.
Qué pasa y qué debería pasar: código, plan de negocio, documentos de derechos y la sesión 1 de esta auditoría se pueden leer. El relevo dice que lo único público debe ser el juego.
A quién afecta y cuánto: al autor: copia del trabajo y exposición de H-008 y H-015.
Cómo lo arreglarías y cuánto trabajo pide: poner UnoCero en privado y publicar el juego desde otro repositorio público (ojo: GitHub Pages desde un repositorio privado exige plan de pago). Una hora. Las copias que alguien haya hecho no se pueden recuperar.

#### H-018 · El casino puede subir la edad hasta 18+
Gravedad: media
Tipo: tienda
Certeza: probable (reglas leídas; la nota final la da el cuestionario)
Dónde: Negocio › Casino; la privacidad declara 13+
Qué pasa y qué debería pasar: en Apple, el juego de azar simulado infrecuente cabe en 13+ y el frecuente va a 18+ ([Apple](https://developer.apple.com/help/app-store-connect/reference/age-ratings)); en Australia cualquier azar simulado se muestra como R 18+ ([App Store AU](https://apps.apple.com/au/ipad/story/id1825160725)). No leí la regla equivalente de Google para azar simulado.
A quién afecta y cuánto: alcance en tiendas.
Cómo lo arreglarías y cuánto trabajo pide: quitar el casino del móvil. 1 día.

#### H-019 · El aviso de «Página» tapa botones en todas las pantallas
Gravedad: leve
Tipo: arte
Certeza: comprobado (59 capturas)
Dónde: `rtPildora()`, botón flotante `#rtpil`
Qué pasa y qué debería pasar: mientras haya una página sin abrir, flota sobre el contenido y tapa botones. Debería ir en la cabecera o apartarse al desplazar.
Cómo lo arreglarías y cuánto trabajo pide: horas.

#### H-020 · Dos datos de «corrientes» quedaron cortos
Gravedad: leve
Tipo: texto
Certeza: comprobado con fuentes
Dónde: `build/ruta/corrientes.txt`, 1700 y 2275
Qué pasa y qué debería pasar: 1700 da por cierto que «Barroco» viene de la perla portuguesa; hay otra teoría, la del silogismo *baroco* ([Wikipedia](https://en.wikipedia.org/wiki/Baroque)). 2275 dice manos de «más de 39.000 años»; en enero de 2026 se publicó una de al menos 67.800 ([National Geographic](https://www.nationalgeographic.com/history/article/worlds-oldest-rock-art-indonesia-hand-stencil)). No es falso, pero está viejo.
Cómo lo arreglarías y cuánto trabajo pide: minutos.

#### H-021 · La biblia y el relevo describen otro juego
Gravedad: leve
Tipo: texto
Certeza: comprobado
Dónde: `docs/BIBLIA.md` §2 y §8, `docs/RELEVO.md` §1
Qué pasa y qué debería pasar: la biblia dice «sin anuncios, sin compras», cuatro idiomas, ocho estudios rivales y que respeta la letra del sistema (hoy: anuncios y compras, 11 idiomas, 20 rivales y `setTextZoom(100)`). El relevo manda a una rama vieja más abajo del aviso nuevo.
A quién afecta y cuánto: a quien continúe el trabajo, persona o IA.
Cómo lo arreglarías y cuánto trabajo pide: 1 día.

---

### Añadidos en la sesión 3 (26-12-2026)

Por gravedad, **H-022 y H-023 van de primeros en toda la auditoría**.

#### H-022 · Un archivo o un jugador de la sala puede meter código en el juego
Gravedad: grave
Tipo: seguridad
Certeza: comprobado (con código de prueba inofensivo, en una copia; LAN con dos equipos simulados)
Dónde: importación de paquetes `.iapack` y tarjetas de la sala LAN
Qué pasa y qué debería pasar: un dato ajeno se pinta en pantalla sin limpiar. Con un paquete preparado, o con un participante que tenga el PIN de la sala, se ejecuta código en el equipo de la víctima, que puede leer y cambiar las partidas y, en Android, llamar las funciones nativas del juego. Nunca debería ejecutarse.
A quién afecta y cuánto: a quien importe paquetes de desconocidos o abra una sala y comparta el PIN.
Cómo lo arreglarías y cuánto trabajo pide: pasar esos datos por la misma función de limpieza que ya usan los demás y validar los tipos al importar. Horas. Como el repositorio es público, **el campo exacto y la receta no se publican aquí**; se entregan al autor en privado.

#### H-023 · Los documentos dicen que la llave con la que se firma todo se perdió
Gravedad: grave
Tipo: otro
Certeza: comprobado (firma de los APK/AAB) · cuál dato es el correcto: no comprobable
Dónde: `docs/DERECHOS_DE_AUTOR.md` y `docs/RELEVO.md`
Cómo repetirlo: `apksigner verify --print-certs dist/industry-art-3.2.2.apk` y comparar con los dos documentos.
Qué pasa y qué debería pasar: la 1.0 y la 3.2.2 están firmadas con el certificado que empieza por `FC:F2:B8:2F`. Los documentos dicen en un sitio que esa llave se perdió y que la vigente empieza por `4B:BB:E3:83`, y en otro que se firme con `FC:F2`. Debe haber un solo dato, el verdadero.
A quién afecta y cuánto: al autor: sin la llave correcta no se puede actualizar la app instalada ni probar que es suya.
Cómo lo arreglarías y cuánto trabajo pide: hoy mismo: firmar un archivo de prueba con la llave que tengas, comparar la huella, guardar dos copias fuera del repositorio y corregir los documentos. 1 hora.

#### H-024 · El APK con anuncios lleva los identificadores de prueba de AdMob
Gravedad: media
Tipo: tienda
Certeza: comprobado (dentro del APK)
Dónde: `android/proyecto/app/build.gradle`; APK normal 3.2.2
Qué pasa y qué debería pasar: sin `publicidad.properties` se usan los de prueba de Google. Así se publica y no entra un peso.
A quién afecta y cuánto: al ingreso por anuncios.
Cómo lo arreglarías y cuánto trabajo pide: crear los identificadores propios, reconstruir y comprobar. 1 hora. No usar los reales para probar tocando anuncios.

#### H-025 · En los idiomas beta se pierde el nombre del estudio y faltan miles de líneas
Gravedad: media
Tipo: texto
Certeza: comprobado (recuento automático) · efecto de las líneas vacías en pantalla: sospecha
Dónde: `build/idiomas/*.txt`
Qué pasa y qué debería pasar: de 20.094 líneas están vacías: de 2.552, it 2.624, ru 1.156, zh 2.507, ja 2.473, ko 3.826, tr 1.833. El juego dice que lo que falta sale en inglés; no comprobé si todas las vacías son a propósito. Además se pierde el marcador del nombre del estudio `{est}` (de 2, it 5, ru 5, zh 5, ja 2, ko 2, tr 5 líneas; en italiano sale literal «{st}») y hay frases sin sentido (el chino convierte «está en cada esquina» en «cada minuto y segundo»).
A quién afecta y cuánto: a quien juegue en esos idiomas.
Cómo lo arreglarías y cuánto trabajo pide: ocultarlos hasta revisarlos. Minutos. Corregirlos de verdad: semanas y hablantes.

#### H-026 · Los documentos de derechos describen la versión 1.0 y otro logo
Gravedad: media
Tipo: derechos
Certeza: comprobado
Dónde: `docs/DERECHOS_DE_AUTOR.md`, `docs/RECLAMO_DE_DERECHOS.md`
Qué pasa y qué debería pasar: la declaración habla de la 1.0, cuatro idiomas, otra tipografía y cuatro piezas musicales. Describe como logo un ensō; lo que se entrega (Android, web, iOS) es una claqueta «IA». La orden de extracción apunta a `assets/public/index.html` y el APK actual usa `assets/index.html`. Las huellas SHA-256 de los archivos **sí coinciden**.
A quién afecta y cuánto: a un registro o reclamo: un documento desactualizado debilita la prueba.
Cómo lo arreglarías y cuánto trabajo pide: decidir el logo y actualizar. 1 día. Aparte (opinión): «IA» se lee en español como «inteligencia artificial».

#### H-027 · El texto de tienda promete cosas con matices que no dice
Gravedad: media
Tipo: tienda
Certeza: probable
Dónde: `docs/TEXTOS-LISTOS.md`
Qué pasa y qué debería pasar: anuncia «sin internet» en una versión con anuncios, y jugar con amigos por Wi‑Fi, que en iPhone no existe como sala nativa. Menciona el casino simulado, que pesa en la clasificación (H-018).
A quién afecta y cuánto: reseñas malas o rechazo.
Cómo lo arreglarías y cuánto trabajo pide: un texto por tienda. Horas.

#### H-028 · Un dato mal formado de la sala rompe la pantalla del anfitrión
Gravedad: leve
Tipo: error
Certeza: comprobado (simulación)
Dónde: tarjetas de la sala LAN
Qué pasa y qué debería pasar: el juego supone la forma del dato y da error al pintar. Debería descartarlo.
A quién afecta y cuánto: a quien abra sala.
Cómo lo arreglarías y cuánto trabajo pide: validar antes de usar. Horas.

#### H-029 · Android abre cualquier tipo de enlace fuera del juego sin exigir un toque
Gravedad: leve
Tipo: seguridad
Certeza: sospecha (leído, no explotado por separado)
Dónde: `MainActivity.java`
Qué pasa y qué debería pasar: combinado con H-022 amplía el daño. Debería permitir solo `https` y `mailto` tras un toque.
A quién afecta y cuánto: usuarios de Android.
Cómo lo arreglarías y cuánto trabajo pide: horas.

#### H-030 · El paquete de iPhone no trae manifiesto de privacidad
Gravedad: leve
Tipo: tienda
Certeza: sospecha
Dónde: IPA 3.2.2
Qué pasa y qué debería pasar: no hay `PrivacyInfo.xcprivacy` ni texto de permiso de red local. Apple pide declarar ciertas API ([Apple](https://developer.apple.com/news/upcoming-requirements/?id=02032026a)); no comprobé que el juego use alguna.
A quién afecta y cuánto: al envío a App Store.
Cómo lo arreglarías y cuánto trabajo pide: revisar en el Mac antes de enviar. Horas.

#### H-031 · Siete piezas de música pasan del tope de volumen
Gravedad: leve
Tipo: error
Certeza: sospecha (medido sin oírlo)
Dónde: música generada: Salon, Nocturne, Minuet in G, Gymnopédie, The Stain, The Blank, Ink
Qué pasa y qué debería pasar: el pico supera 1 (el peor, 1,51 en Minuet). Si no hay limitador después, distorsiona.
A quién afecta y cuánto: a quien juegue con música.
Cómo lo arreglarías y cuánto trabajo pide: oírlas con audífonos y bajar la ganancia. Horas.

Se suma a **H-015** (líneas LAN sin tope): releído el código, el texto se lee completo antes de medirlo.

---

## 03 · El juego

### Ritmo
- **Primer minuto:** portada atractiva y luego formularios (ver 01).
- **10 minutos:** primera obra, crítica, dinero. Las pestañas se abren de a poco: bien.
- **1 hora (inferido de simulaciones, no jugado a mano):** el dinero deja de importar; queda coleccionar (La Ruta).

### Mecánicas (las principales; **no es el inventario completo**)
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

### Partidas simuladas (33 y 6 de comprobación, con el bot del propio autor)
Sirven para detectar roturas, no para saber si divierte. Sin errores de página ni `NaN` en ninguna.

| Partidas | Resultado |
|---|---|
| 20 de 75 años, desde 1700 a 2226, dificultad 0–2 | sin quiebras; caja en ascenso, hasta 43.815 M (hoy) partiendo de 9 M |
| Un solo medio | cine 13.920 M; videojuegos (1990) 6.850 M; teatro 1.231 M; editorial 44 M; música 6 M; series (1990) fin de partida en 2023 (partiendo de 750–1.132 M) |
| Barato / caro | barato: 78 % de películas pierden, caja 8 M; caro: 23.050 M. **Gastar más siempre gana** |
| Sin hacer nada, 100 años | nunca quiebra, ni en dificultad 4 |
| Dificultad 4 jugando | con capital normal quiebran 4 de 5 (1808 y 1930–1932); una con solo 2 M de capital sobrevive sin ganar |

**La Ruta** (años de juego): nivel 1 en 0,1–0,8; nivel 10 en 0,6–3 jugando (~12 sin hacer nada); nivel 50 en 10–29 (56 en una partida pobre en dificultad máxima); nivel 100 en 33–74. Hay progreso incluso sin hacer nada.

### Verosimilitud y hechos
Los 26 acontecimientos (19 reales, 7 de ficción futura) y las 46 corrientes se leyeron. Con conocimiento general casi todo parece correcto; **solo comprobé con fuentes** la Catrina (H-016), además de las cifras del cine mudo. El resto queda «por encima» en COBERTURA.csv. Matiz: el origen portugués de «barroco» se discute y el juego lo da por seguro (opinión). Lo que más falla no son las fichas sino la simulación: H-002 y H-003.

### No comprobado
Estados imposibles de personas (trabajar antes de nacer o después de morir), fechas de cada medio, diversión a largo plazo.

### Sesión 2
- **Protección de menores (promesa de la biblia):** probé el validador de obra nueva con un personaje de 12 años: lo bloquea tanto con género erótico como con contenido sexual alto, y no molesta en una obra normal. No recorrí secuelas, encargos ni modo rápido.
- **59 pantallas** de las seis pestañas, partida de 2012: sin errores de consola, sin «NaN» ni «undefined», sin desbordes a lo ancho (412 px). Solo miré la parte visible de cada una.
- **Partidas viejas:** una guardada en la 1.0 y otra en la 1.6.6 abren iguales en la 3.2.2, siguen 52 semanas y vuelven a guardar. **Aprobado.**
- **Datos:** el submarino Turtle y los hongos luminosos está bien ([Marina de EE. UU.](https://history.navy.mil/research/histories/ship-histories/danfs/t/turtle-i.html)); la Alhambra, bien planteado porque la discusión sigue abierta ([Grünbaum](https://digital.lib.washington.edu/researchworks/items/555c0e30-9061-472c-8a52-085d16a24aff)); ver H-020.

### Sesión 3
- Leídas las 100 páginas de La Ruta: buena calidad literaria (opinión). No verifiqué dato por dato. Las páginas 75–76 tratan la IA mientras el juego usa traducción automática: conviene declararlo (opinión).
- Sala LAN probada entre dos equipos simulados: PIN malo se rechaza y avisa; PIN bueno conecta; mensajes cifrados; al salir desaparece. El aviso del invitado se queda en «Conectando…» ya conectado. Problemas: H-022 y H-028.

---

## 04 · Código y rendimiento

### En cristiano
El juego funciona y casi no se rompe, pero está construido **por capas**: en vez de cambiar una pieza, se le pone otra encima. Funciona hoy; cada cambio futuro cuesta más. ¿Podría continuarlo otra persona? Sí, con semanas de estudio.

### Detalle técnico
- Un HTML de 9,2 MB (86.673 líneas al volverlo legible), armado desde la 1.6.6 con un script de Python que parchea, más módulos.
- 1.480 funciones declaradas; **204 funciones globales se reasignan después (319 veces)**; `pg()` (repintar) 14 veces; 45 de 775 acciones `ACT` redefinidas.
- **Armado reproducible:** sí. `armar.sh` da el mismo contenido que `index.html` (solo cambian bytes de compresión).
- **Pruebas:** botones (492 acciones, 0 errores), partidas en es/en/fr/pt, pantallas: pasan. Ver H-013. Las escribió quien hizo el juego: prueban que no revienta, no que sea correcto.

### Errores provocados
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

### Seguridad
- CSP estricta (`default-src 'none'`), sin red.
- **Llaves en el historial (151 commits): no encontré ninguna** (búsqueda por patrones; solo el archivo de ejemplo).
- Nombres maliciosos en partidas: no se ejecutaron.
- Android: `allowBackup="true"`; los enlaces externos se abren con cualquier esquema (sospecha de abuso, no demostrado). LAN: H-008 y H-015.

### Compras y anuncios (solo lectura, no probadas con tiendas reales)
`Tienda.java` maneja pendiente, restauración y retiro por reembolso; no verifica en servidor (un teléfono modificado puede desbloquearse; aceptable a USD 3). `Tienda.swift` usa StoreKit 2 con transacciones verificadas y revocaciones. **Antes de publicar hay que probar compra, cancelación, pendiente, reembolso y restauración en los dos sistemas.**

### Rendimiento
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

### Sesión 2
Partidas de la 1.0 y la 1.6.6 abren iguales en la 3.2.2 (`build/pruebas/migra.js`; para la 1.6.6 quité la espera del service worker, que esa versión no tiene).

### Sesión 3
- `build/comprobar.sh` sobre una copia: todo pasa (492 acciones sin errores, compras, partidas es/en/fr/pt, 13 tamaños de pantalla). La prueba de cine avisa de una capa que sigue 700 ms después en tres escenas; repetidas a mano, las tres se cierran.
- El juego dentro del APK y del IPA es idéntico al HTML publicado. No hay archivos de llaves dentro de los paquetes.
- APK normal: pide ID de publicidad, facturación e internet; el completo, solo internet y difusión local. Firmados, no depurables, con copia de seguridad activada. Identificadores de anuncios: de prueba (H-024).
- **Corrige la sesión 1:** «nombres maliciosos en partidas: no se ejecutaron» sigue siendo cierto, pero en paquetes y sala LAN sí hay ejecución (H-022).
- Música: 41 mediciones, sin errores ni piezas mudas; volumen medio entre −22,6 y −19,9 dB; picos (H-031).

---

## 05 · Textos en 11 idiomas

### Veredicto por idioma

| Idioma | Veredicto | Motivo |
|---|---|---|
| es | **Publicar** (con los arreglos de fondo) | Es el original; los problemas son de verosimilitud, no de lengua |
| fr, pt | **Publicar tras revisión** | La muestra leída es buena; quedan cadenas sin traducir |
| en | **Arreglar antes de publicar** | Aún sale español, y frases mezcladas |
| de, it, ru, zh, ja, ko, tr | **Ocultar** | Traducción automática sin revisar, con errores en botones principales |

**Cuánto se revisó (no es todo):** comprobación automática de las 13.766 cadenas es/en/fr/pt y las 20.093 beta (variables, vacíos, repetidos), más búsquedas dirigidas y muestras pequeñas al azar. **No leí una por una todas las cadenas, así que no doy porcentaje de error global: sería inventado.** Domino bien es, en, fr, pt; razonablemente de, it; en ru, zh, ja, ko, tr solo señalo errores claros (conviene un hablante nativo).

### Medido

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

### Correcciones prioritarias (comprobadas en el juego en marcha)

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

---

## 06 · Arte y técnica

Basado en capturas; **no escuché la música ni los sonidos** (se generan por código en `build/musica/musica_3_0.js`: instrumentos modelados).

- **Lo mejor:** identidad de imprenta/cómic, portada, páginas de La Ruta con su protagonista y la mancha de tinta. Tiene voz propia (opinión).
- **Lo que desentona:** la oficina en píxeles contra el cómic vectorial: parecen dos juegos (opinión).
- **Interfaz:** cabecera sobrecargada y recortada; pantallas larguísimas; avisos que tapan; interrupciones (cinemática, aviso de apoyo).
- **¿Parece hecho por IA?** Las cinemáticas, no. El exceso de opciones, las sinopsis de plantilla y las traducciones, sí (opinión).
- **Accesibilidad:** tiene modo daltónico, tema de alto contraste, tamaños de letra y la oficina con etiqueta para lectores. Faltan avisos anunciados (H-012) y respetar la letra del sistema (H-009). Contraste en tema Revista: correcto en la pantalla de Inicio (mi medición automática en los otros temas dio falsos positivos y no la uso).
- **Lo que recordaría en una semana:** el rojo y negro, la prensa de imprimir y la mancha con ojos.

### Sesión 3
- Hay dos juegos de iconos: el proyecto Android viejo usa ensō y triángulo; lo que se entrega usa la claqueta «IA» (H-026).
- La música se midió pero no se escuchó.

---

## 07 · Tiendas, derechos y mercado (consultado el 26-12-2026)

No es asesoría legal.

### Reglas que te afectan
| Tema | Qué dice | Fuente |
|---|---|---|
| Google: cuenta personal nueva | prueba cerrada con 12 personas inscritas 14 días seguidos antes de producción | [Google](https://support.google.com/googleplay/android-developer/answer/14151465) |
| Google: API | apps nuevas deben apuntar a Android 16 (36). El proyecto ya lo hace | [Google](https://support.google.com/googleplay/android-developer/answer/11926878) |
| Google: comisión | nueva estructura por regiones (EE. UU./EEE/Reino Unido desde junio; resto hasta sept. 2027); para quien gana poco, 10 % + 5 % de cobro donde rige y 15 % donde no | [Google](https://support.google.com/googleplay/android-developer/answer/112622) |
| Apple: comisión | 15 % si te inscribes en el programa de pequeños negocios; USD 99 al año | [Paddle](https://www.paddle.com/blog/app-store-fees), [RevenueCat](https://www.revenuecat.com/blog/engineering/app-store-fees) |
| Apple: spam y baja calidad | en junio de 2026 endureció la 4.3 | [MacRumors](https://macrumors.com/2026/06/09/app-store-guidelines-low-quality-apps/) |

**No releí completas** las normas de privacidad, anuncios, edad y casino de Google, Apple y Steam: queda pendiente.

### Riesgos de rechazo (opinión informada)
1. Idiomas rotos o mezcla visible: mala reseña más que rechazo.
2. Casino simulado: sube la edad; hay que declararlo en los cuestionarios. Recomiendo quitarlo.
3. Declaración de datos: AdMob recoge identificador e IP; el formulario de seguridad de datos debe decirlo (la política propia ya lo dice).
4. iOS necesita un Mac para compilar y probar; no verifiqué que la app de iPhone compile.

### Derechos
- **Fuentes:** 6 familias con licencia SIL OFL incluida. Bien.
- **Música e imágenes:** generadas por código. No comprobé el origen de cada imagen incrustada.
- **Marcas y nombres** (Oscar, Netflix, Disney, Marvel, HBO): aparecen sobre todo como datos históricos. Riesgo bajo mientras no se usen en el icono, el nombre o la publicidad (sospecha; consultar).
- **Sinopsis de obras protegidas** (p. ej. «El laberinto del fauno», «¡Que viva la música!»): revisar que sean redacción propia. No comprobado.
- **Nombre «Industry Art»:** no hice búsqueda de marca.

### Competencia
| Juego | Precio | Señal | Fuente |
|---|---|---|---|
| Game Dev Story (móvil) | USD 4,49 (Play) | 1M+ instalaciones, 81 mil reseñas | [AppPricingLab](https://www.apppricinglab.com/app/google_play/net.kairosoft.android.gamedev3en) |
| Game Dev Tycoon (móvil) | no verificado | ~2M descargas, 4,8★ | [AppBrain](https://www.appbrain.com/dev/Greenheart+Games/) |
| Game Dev Tycoon (Steam) | USD 9,99 | — | [Steam](https://store.steampowered.com/app/239820/Game_Dev_Tycoon) |
| Mad Games Tycoon (Steam) | — | 3.697 reseñas, muy positivas | [Steam](https://store.steampowered.com/app/341000) |
| Mad Games Tycoon 2 | USD 24,99 | ~7.000 reseñas | [Steam](https://store.steampowered.com/app/1342330) |
| The Executive (cine) | USD 14,99 | ~1.000 reseñas | [Steam](https://store.steampowered.com/app/2315430) |
| Hollywood Animal (cine) | USD 19,99 | ~3.800 reseñas | [Steam](https://store.steampowered.com/app/2680550) |
| Movie Tycoon: Film Studio Sim (móvil, sep. 2026) | 3,99–4,99 | sin anuncios, sin conexión | [PocketGamer](https://www.pocketgamer.com/movie-tycoon-film-studio-sim/official-launch/) |
| Music Tycoon (móvil) | gratis | ~3 mil instalaciones, 3,1★ | [AppGoblin](https://appgoblin.info/apps/com.musictycoon.app) |
| Quiet On Set (móvil) | — | 1.700+ instalaciones al mes de salir, 86 valoraciones, 3,8★ | [AppGoblin](https://appgoblin.info/apps/com.quietonsetbuild.game) |

**Lectura:** hay público para «monta tu estudio», pero los éxitos son sencillos de entender. Nadie encontrado abarca seis medios y seis siglos: es tu diferencia y también tu problema de explicación.

### Sesión 2
- Edad y casino: ver H-018.
- Google exige a toda app la sección de seguridad de datos y un enlace a la política de privacidad, en la consola y dentro de la app ([Google](https://support.google.com/googleplay/android-developer/answer/10144311?hl=he)).

### Sesión 3: investigación ampliada
Corrige lo que las sesiones 1 y 2 dejaron sin leer sobre casino.

| Tema | Regla | Fuente |
|---|---|---|
| Europa (PEGI) | un juego nuevo que simula juegos de casino queda en 18 | [PEGI](https://www.pegi.info/what-do-the-labels-mean) |
| Australia | azar simulado interactivo: mínimo R18+; la ambientación sin interacción no cuenta | [Gobierno](https://minister.infrastructure.gov.au/rowland/media-release/new-mandatory-minimum-classifications-gambling-games-content) |
| Corea | azar simulado: mayores de 19 y certificado GRAC | [Google](https://support.google.com/googleplay/android-developer/answer/6223646?hl=en) |
| Verificación de desarrollador Android | rige desde el 30-9-2026 en Brasil, Indonesia, Singapur y Tailandia; global en 2027 | [Android](https://developer.android.com/developer-verification) |
| Apple | compilar con SDK de iOS 26 (tu IPA cumple) | [Apple](https://developer.apple.com/news/upcoming-requirements/?id=02032026a) |
| Apple en la UE | declararse comerciante; se publican tus datos de contacto | [Apple](https://developer.apple.com/news/upcoming-requirements/?id=02172025a) |
| Steam | precio base mínimo USD 0,99 | [Steam](https://partner.steamgames.com/doc/store/pricing) |
| Steam | no admite publicidad | [Steam](https://partner.steamgames.com/doc/marketing/advertising) |
| Steam, Alemania | sin encuesta de contenido no se muestra | [Steam](https://partner.steamgames.com/doc/gettingstarted/contentsurvey/germany) |
| Steam, IA | la traducción automática probablemente se debe declarar (fuentes de terceros) | — |

**Decisión:** dejar el casino como ambientación sin apuestas, o aceptar 18+ en varios países. Recomiendo lo primero. Con la prueba cerrada de Google (12 personas, 14 días), planea al menos 3 semanas.

**Sin verificar:** texto vigente de Google sobre seguridad de datos, publicidad y pagos para aportes; guías 3.1.1 y 4.2 de Apple; reglas de China; precios y conversión de 2026. Lo de licencias CC BY-SA sobre textos traducidos es análisis sin fuente: riesgo bajo, consultar.

**Datos históricos** (además de H-016 y H-020): la [mano de Sulawesi](https://www.nature.com/articles/s41586-025-09968-y) es de al menos 67.800 años; la audiencia lunar de 600 millones es una estimación (EE. UU. calculó [650](https://history.state.gov/historicaldocuments/frus1917-72PubDipv08/d29)); el dato del Turtle está bien.

---

## 08 · Destino (todo esto es juicio, apoyado en 02–07)

**1. Qué es de verdad.** No es un juego de gestión de estudio. Es un **álbum jugable de la historia de las industrias culturales**, con un simulador económico debajo que todavía no está a la altura.

**2. Para quién.** Jugaría 100 horas: quien ama la historia del arte, lee fichas, colecciona y no le molesta una pantalla llena. Lo borra en 2 minutos: quien espera tocar y ver pasar algo.

**3. El alma.** La Ruta: la mancha de tinta, las 100 páginas, «antes de todo hubo una página en blanco».

**4. Qué sobra.** Casino, sala LAN, siete de los once idiomas, la segunda oficina, buena parte de las pantallas de negocio. **Versión mejor y más pequeña:** tres medios (libro, teatro, cine), de 1700 a 2030, tres decisiones por obra, en español e inglés bien hechos.

**5. Tres futuros** (probabilidades a ojo, mías)
| Futuro | Prob. | Señal temprana |
|---|---|---|
| Se publica y casi nadie se entera | 70 % | <500 instalaciones en 3 meses |
| Comunidad pequeña y fiel, ingresos de bolsillo | 25 % | gente que manda capturas y pide cosas sin que preguntes |
| Despega o lo adopta una institución | 5 % | un docente lo usa; un creador lo muestra |

**6. Destino.** Como negocio solo, débil. Como **portafolio** y **herramienta de aula**, fuerte: la evidencia es el volumen de trabajo y contenido, frente a un mercado con éxitos más simples (07). Base para un juego más pequeño: buena opción. Museo: posible con La Ruta suelta.

**7. Qué hacer.**
- 30 días: congelar funciones; H-001 a H-006; ver a 10 personas jugar sin ayudarles.
- 6 meses: lanzar Android + web; escribir a 10 docentes.
- 3 años: un segundo juego pequeño con el mismo mundo.
- **No:** más idiomas, más sistemas, pagar publicidad antes de medir retención, constituir empresa solo por una convocatoria.

**8. Seguir, pivotar o soltar.** **Seguir, pero achicando** (pivote suave). En contra, el mejor argumento: cada hora en este código por capas rinde menos que en un juego nuevo y pequeño. Lo acepto si tras el paso 2 del plan menos de 4 de 20 vuelven.

**9. Visión:** que cualquiera sienta de dónde vienen las historias que consume. **Propósito:** convertir la historia de las industrias creativas en algo que se juega.

**10. Carta.** OneZero: construiste una cantidad enorme de cosas, y ese es el problema. El juego no necesita más; necesita que lo que promete sea cierto: que 1925 se sienta como 1925, que perder sea posible, que en el año 150 siga andando. Antes de publicarlo en once idiomas, hazlo excelente en uno. Siéntate junto a alguien que no te conozca, ponle el teléfono en la mano y no digas nada. Ahí está tu hoja de ruta.

### Sesión 3
El juicio no cambia: seguir, achicando. Cambia el orden: antes de cualquier función, H-022 y H-023.

---

## 09 · Negocio

No es asesoría legal ni tributaria. Cifras en USD; TRM ≈ 3.480 ([dolar-colombia, 17-12-2026](https://www.dolar-colombia.com/2026-12-17)).

### La simulación que ya tenías
- Está bien armada (supuestos visibles y marcados como propios).
- Su «pesimista» (5.000 instalaciones y 150 copias) **no es pesimista**: sin publicidad ni audiencia, cientos es lo normal (suposición mía).
- Usa TRM 3.900; no cuenta tus horas, ni el Mac necesario para iPhone.
- Su base (30.000 instalaciones → USD 2.343) supone que alguien trae esas instalaciones, y no hay plan medible para lograrlo.

### Nueva simulación (`09-simulacion.csv`, se regenera con `09-simulacion.py`)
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

### Modelos
| Modelo | Juicio (opinión) |
|---|---|
| Gratis con anuncios + desbloqueo | máximo alcance, ingreso mínimo; con 1 anuncio por nivel rinde muy poco |
| Pago único | más honesto y simple; a USD 3 en PC es barato para 6 siglos, pero exige lista de deseados |
| Escuelas, universidades | la mejor conversación que no has probado: historia de las industrias culturales. Exige arreglar verosimilitud |
| Convocatorias | Crea Digital 2026 dio hasta $100 millones COP por proyecto, **solo a personas jurídicas** y con 258 participantes para 18 cupos ([MinTIC](https://mintic.gov.co/creadigital/871/w3-article-400567.html), [resultados](https://www.mintic.gov.co/portal/715/w3-article-437872.html)). Prepárate para 2027; no está confirmada |
| Licenciar el motor o la historia | improbable hoy: el código por capas no se vende |

### Plan
| Orden | Qué | Costo | Sigue si… | **Para si…** |
|---|---|---|---|---|
| 1 | Ocultar idiomas beta, arreglar H-002, H-003, H-006 | 0 USD, 2–3 semanas | pruebas verdes | — |
| 2 | Web gratis (ya existe) y 20 personas reales jugando | 0 | 8 de 20 vuelven al día siguiente | menos de 4: rediseña el inicio antes de gastar |
| 3 | Google Play: prueba cerrada de 12 personas, 14 días | 25 | cierres < 1 % | no consigues 12 personas |
| 4 | Lanzar en Android e itch.io, en español | 0 | 1.000 instalaciones y 20 % de retorno al día 1 en 2 meses | <300 instalaciones tras 3 meses de difundir |
| 5 | Steam | 100 | 2.000 en lista de deseados antes de salir | <500: no salgas aún |
| 6 | iPhone | 99/año + Mac | Android cubre el costo | si no, no lo hagas |

### Sesión 3
`docs/MERCADO_Y_FUTURO.md` (USD 14,99; 4.839 / 37.502 / 249.614 a 36 meses) quedó superado por `docs/NEGOCIO-LANZAMIENTO-COMUNIDAD.md`. Conviene borrar o marcar el viejo. `docs/PATENTES.md` no recomienda patentar. La prueba de `herramientas/simulacion.py` corre si se le da un archivo de salida.

---

## Bitácora · auditoría de Claude

### Sesión 1 (26-12-2026)
Hecho: armado y pruebas; primera partida; 33 partidas simuladas y 6 de comprobación; guardado, errores y llaves; rendimiento; comprobación automática de textos; capturas; reglas clave de tienda, competencia, negocio.

Límites: jugó una IA, no una persona; teléfono simulado; no escuché audio; antes de jugar había leído el README.

### Lo que falta (por orden)
1. Leer PLAN, BIBLIA, RELEVO, PREGUNTAS, HISTORIA, COMUNIDAD, MERCADO y contrastar sus promesas.
2. Textos: revisión cadena por cadena (fr, pt, en primero); privacidad, tienda y tutorial en los 11.
3. Verificar con fuentes los 26 acontecimientos y 46 corrientes; las 100 páginas una a una.
4. Todas las pantallas, botones y cinemáticas una por una; música.
5. Inventario completo de mecánicas; estados imposibles de personas y fechas.
6. Código por módulos; guardados de versiones viejas, `.iapack`, sala LAN entre dos equipos.
7. Normas completas de privacidad, anuncios, edad y casino (Google, Apple, Steam).
8. Teléfono real: compras, anuncios, batería, TalkBack.

### Sesión 2 (26-12-2026)
Hecho: PLAN, PREGUNTAS, README, RELEVO, ESTADO y BIBLIA leídos; 59 pantallas capturadas; guardados de 1.0 y 1.6.6; validador de edades; algunos datos con fuentes; reglas de edad de Apple.
No se subió a GitHub: el repositorio es público y el relevo pide no subir documentos allí (H-017). Falta la decisión del autor.
Corrección a la sesión 1: son seis medios, no siete.
Falta: los puntos 2, 4 (cinemáticas, música, ventanas internas), 5, 6 (.iapack, LAN), 7 (Google y Steam: azar y anuncios) y 8 de la lista anterior; los documentos restantes; las 100 páginas; la mayoría de los datos con fuente.

### Sesión 3 (26-12-2026)
Hecho: documentos de derechos, patentes, mercado, comunidad (en parte), textos de tienda y las 100 páginas; pruebas del proyecto; APK e iconos; huellas y firmas; sala LAN entre dos equipos simulados; paquetes `.iapack`; recuento de traducciones; medición de música; investigación de tiendas. H-022 a H-031.

### Lo que falta de verdad
- Leer a fondo el código fuente del armado (`build/`: pulido, vida, temas, oficina, ruta, música) y los archivos de Android, iOS y escritorio que siguen «pendiente».
- Idiomas cadena por cadena con hablantes.
- Cinemáticas una por una; oír la música.
- Estados imposibles de personas y fechas; verificar cada acontecimiento, corriente y página con fuente.
- Teléfono real Android e iPhone: compras, anuncios, batería, TalkBack.
- Reglas sin verificar (ver 07) y búsqueda de la marca «Industry Art».
