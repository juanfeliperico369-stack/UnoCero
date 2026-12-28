# Industry Art 4.0.1 · Negocio, lanzamiento y comunidad

Al 28 de diciembre de 2026. Reemplaza la monetización y la simulación de `MERCADO_Y_FUTURO.md` (esa partía de USD 14,99; la decisión del autor ahora es gratis con compras y USD 4,99 por todo). La investigación de competencia y público de ese documento sigue sirviendo.

## 1. En corto

- **Dos versiones.** La **Normal** es gratis, con un anuncio por nivel y compras opcionales. La **de Pago** cuesta USD 4,99, no trae anuncios y viene con todo desbloqueado para siempre.
- **Nada es solo de pago.** Las 198 piezas y las 100 páginas se ganan jugando. Comprar ahorra tiempo.
- **Lo que se puede esperar el primer año, después de costos** (detalle en `Simulacion-de-negocio.xlsx`):

| Escenario | Instalaciones | Copias en Steam | Ingreso neto | Costos | Queda |
|---|---|---|---|---|---|
| Pesimista | 1.000 | 40 | USD 98 | USD 339 | **−USD 241** |
| Base | 30.000 | 800 | USD 2.964 | USD 1.039 | **USD 1.925** |
| Optimista | 150.000 | 5.000 | USD 27.878 | USD 3.664 | **USD 24.214** |

- **En pesos** (a unos $3.480 por dólar): −$0,8, $6,7 y $84 millones. El pesimista se endureció por la auditoría: con cero seguidores, mil instalaciones es un número más honesto que cinco mil.
- **Y si nadie se entera:** se pierden los USD 339 de cuentas y dominio. Es el riesgo que hay que evitar, y no se evita con más juego sino con comunidad.
- **Lectura honesta.** A este precio el juego no paga un sueldo el primer año, salvo en el escenario optimista. Sirve para ganar público, reseñas y nombre. La cantidad de instalaciones manda sobre todo lo demás.
- **Lo que más mueve el ingreso**, si se duplica en el escenario base: las copias de Steam (+50 %), las instalaciones móviles (+39 %) y la compra del juego completo (+17 %). El DLC mueve menos del 2 %.

> Las instalaciones, la conversión y la retención son estimaciones propias. Nadie las sabe antes de publicar. Al mes de lanzar se cambian las celdas azules por los datos reales.

## 2. El modelo

### Qué se vende

| Qué | Precio | Qué da |
|------|------|---------------|
| Juego completo | USD 4,99 | Todo, para siempre, sin anuncios. Se puede seguir la historia en orden o saltar a cualquier parte |
| Una temporada | USD 0,99 | Las piezas de esa temporada. Los anuncios siguen |
| Una pieza suelta | Menos que la temporada | Solo esa pieza |
| DLC «Moda & Tech» (Steam, Epic, GOG, Microsoft) | USD 1,99 (propuesta) | Los dos talleres. **En móvil y web llega gratis**, como actualización |
| Aporte al autor | USD 1, 3, 5 o 10 | Nada: es un gracias, y el juego lo dice |

### Los anuncios

- Uno por nivel que se sube. Hay 100 niveles, así que un jugador ve 100 en toda su vida, y solo si llega al final.
- Salen al cerrar la página de la historia, nunca en medio de una decisión.
- **Poco conocido:** Google castiga los anuncios de pantalla completa que sorprenden, por ejemplo al abrir la app o a mitad de una acción ([política de Google Play](https://support.google.com/googleplay/android-developer/answer/12271244)). El corte entre niveles es justo el lugar que recomiendan las [guías de AdMob](https://support.google.com/admob/answer/6201350).

### Reglas de cada tienda que cambian el plan

| Tienda | Versión | Lo que hay que saber |
|------|--------|--------------------------|
| Google Play | Normal, con el juego completo adentro | Los aportes van por el cobro de Google ([ayuda de Play](https://support.google.com/googleplay/android-developer/answer/9858738)). Comisión en EE. UU., EEE y Reino Unido: 10 % más 5 % de cobro ([Google, jun. 2026](https://android-developers.googleblog.com/2026/06/play-expanded-billing.html)) |
| App Store | Normal, con el juego completo adentro | USD 99 al año. La comisión del 15 % no es automática: hay que inscribirse en el programa de negocios pequeños |
| Steam | De Pago | **Steam no permite que un juego viva de anuncios** ([regla de Steam](https://partner.steamgames.com/doc/marketing/advertising)). Por eso allá solo va la de Pago |
| GOG | De Pago | La tienda elige qué publica: hay que enviar el juego y esperar respuesta. Exige que no tenga protección contra copia, y este no la tiene |
| Epic | De Pago | No cobra comisión sobre el primer millón de dólares por juego y por año ([Epic](https://store.epicgames.com/distribution/revenue-programs/revenue-share)) |
| Microsoft Store | De Pago | El registro ya es gratis para personas y empresas ([Microsoft, 2026](https://blogs.windows.com/windowsdeveloper/2026/05/07/publish-to-microsoft-store-as-a-company-now-with-free-registration-and-faster-onboarding/)). La comisión para juegos hay que confirmarla al firmar |
| Amazon | De Pago | **Amazon cerró su tienda para Android el 20 de agosto de 2025**; solo sigue en sus tabletas y televisores Fire ([Amazon](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program)). No encontré una vía pública para publicar en Amazon Games de computador. Queda de última |
| Página oficial | Normal | Juego en el navegador, descargas, tiendas y donaciones |

- **Impuestos:** Steam retiene por defecto el 30 % de lo vendido **en Estados Unidos** a quien no tiene un tratado que lo baje ([Steamworks](https://partner.steamgames.com/doc/finance/taxfaq)). Hasta donde sé, Colombia no tiene ese tratado. La simulación ya lo descuenta. Un contador debe confirmarlo.

### La página: gradual o con todo abierto

Pediste las dos cosas: que la web sea la Normal y que «ya contenga todo desbloqueado». Quedó **gradual**. Si la web regala todo, casi nadie pagaría los USD 4,99, y se pierde el gusto de ir abriendo la historia. Cambiarlo es una sola línea (`window.IA_TODO`).

## 3. Plan de lanzamiento por fases

| Fase | Fechas | Qué se hace | Se pasa a la siguiente cuando… | Estado |
|-------|------|-----------------|-----------|-------|
| 0 · Preparar | 26 dic – 31 ene | Cuentas de Google y Apple, AdMob, productos de compra, registro en la DNDA, prueba en 3 teléfonos | El juego corre en los 3 y una compra de prueba funciona | No completado |
| 1 · Prueba cerrada | 1 feb – 28 feb | 25 personas inscritas para que 12 completen 14 días seguidos. Día a día en `COMUNIDAD-DESDE-CERO.md` | Google habilita la producción | No completado |
| 2 · Página de Steam | 1 feb – 25 abr | Ficha, tráiler con las cinemáticas, lista de deseados. Inscribirse en el Next Fest de junio | 1.000 deseados o llega la fecha | No completado |
| 3 · Android en Colombia y Latinoamérica | 1 mar – 30 abr | Salida suave: medir retención, niveles y anuncios | 20 % vuelve al día siguiente y menos de 1 % de cierres | No completado |
| 4 · iPhone y mundo | may – jun | App Store, los demás países, demo en Steam Next Fest (14 al 21 de junio) | Fin del festival | No completado |
| 5 · Computador | jul | Steam primero; Epic y Microsoft dos semanas después | Lanzado | No completado |
| 6 · Vivir | ago en adelante | Una novedad cada 6 semanas: corrientes de diseño, páginas, música | — | No completado |

**Poco conocido:**

- Una cuenta personal nueva de Google Play no puede publicar de una vez. Primero necesita 12 probadores inscritos 14 días **seguidos**. Conviene conseguir 25, porque quien se sale empieza de cero.
- En Steam solo se participa **una vez** por juego en el Next Fest. No se gasta con una ficha sin tráiler.
- Si iPhone y Android salen el mismo día, los errores llegan el doble de rápido. Por eso van separados.

### Publicar en Google Play, paso a paso

1. Abre la cuenta en [play.google.com/console](https://play.google.com/console) (USD 25, una sola vez) y verifica tu identidad y un teléfono Android.
2. Crea la app: nombre «Industry Art», tipo juego, gratis. **Gratis no se puede cambiar a paga después**; el juego completo se vende adentro.
3. Activa la firma de Google Play y sube `industry-art-4.0.1.aab` a **Prueba interna**. Instálala en tu teléfono.
4. Llena la ficha con el kit: ícono, gráfico de 1024 × 500, ocho capturas y los textos.
5. Llena «Contenido de la app»:
   - privacidad: <https://juanfeliperico369-stack.github.io/UnoCero/privacidad.html>;
   - anuncios: sí;
   - edad: 13 años o más;
   - clasificación: la versión Normal **no trae casino** desde la 4.0; la Completa sí, y ahí se declara como simulado y sin dinero real;
   - seguridad de los datos: identificador de publicidad y datos del equipo, por AdMob.
6. En AdMob crea la app y un anuncio intersticial. **Bloquea la categoría de apuestas:** la app es para 13 años o más y esos avisos no corresponden ([regla](https://support.google.com/googleplay/android-developer/answer/9877032)).
7. Haz la prueba cerrada con el archivo entregado, que trae anuncios de prueba. Pasa los dos identificadores de AdMob para la versión que irá a producción. **Nadie debe tocar anuncios reales «para ayudarte»:** Google lo toma como fraude y puede cerrar la cuenta.
8. Crea los productos de `productos-para-las-tiendas.csv`. Alcanza con los 15 marcados «obligatorio».
9. Completa los 14 días y pide el acceso a producción. La revisión suele tardar hasta 7 días.
10. Publica primero solo en Colombia. Desde la segunda versión sube cada actualización al 20 % de la gente y, si va bien dos días, al 100 %.

AdMob busca además un archivo `app-ads.txt` en la raíz de la página del desarrollador ([ayuda](https://support.google.com/admob/answer/9363762)). La dirección actual de GitHub no deja ponerlo ahí sin un repositorio aparte; un dominio propio lo resuelve y también evita que cambien los enlaces.

## 4. Plan de comunidad

**Primero, la prueba de Google con gente nueva:** `COMUNIDAD-DESDE-CERO.md`. Lo de aquí es lo que sigue después.


**A quién le hablamos primero.** A quienes juegan simuladores de gestión en el celular, y a estudiantes de cine, música, diseño y teatro de Latinoamérica. Los segundos casi nadie los busca, y este juego habla de su oficio.

**Qué contamos.** Un dato real de la historia del arte y cómo se ve dentro del juego. Hay 70 publicaciones ya hechas: 46 corrientes de diseño y 24 encargos del taller, cada una con su dato.

| Día | Publicación | Dónde |
|---|---|---|
| Lunes | «¿Sabías que…?» con una corriente del Museo del diseño | Instagram, TikTok |
| Miércoles | Un estudio de un jugador: qué hizo y cómo le fue | Discord, Reddit |
| Viernes | 20 segundos de una cinemática o de una decisión difícil | TikTok, YouTube Shorts |

**Discord, simple:** anuncios, «muestra tu estudio», ideas y errores. Cuatro canales alcanzan hasta los 500 miembros.

**Reto del mes.** Todos juegan la misma semilla, el mismo año y el mismo país. Gana la mejor historia, no el más rico. No necesita servidor, porque la semilla ya existe en el juego.

**Traductores.** Alemán, italiano, ruso, chino, japonés, coreano y turco salen marcados como beta. A quien corrija un idioma se le pone su nombre en los créditos.

**Reglas de trato:** se responde en 48 horas, se agradece el error reportado, no se discute una reseña mala y no se compran reseñas (las tiendas quitan el juego por eso).

**Qué medir cada lunes:** instalaciones, cuántos vuelven al día siguiente y a la semana, nivel promedio, cierres inesperados y deseados en Steam.

### El DLC, sin enredos

| Dónde | Cómo llega | Por qué |
|---|---|---|
| Android, iPhone y web | Gratis, dentro de la actualización 4.0 | Hay anuncios y compras; una novedad grande trae gente de vuelta |
| Steam, Epic, GOG, Microsoft | DLC aparte (`IndustryArt-4.0.1-DLC-Moda-y-aparatos.zip`) | Es lo que esperan esas tiendas |
| Quien compró antes del DLC | Conviene un cupón o una semana gratis | Cobrarle a los primeros compradores cuesta más en reseñas de lo que deja |

**Poco conocido:** el juego de computador revisa si está el archivo `dlc/moda-tech.json`. Sin él, los talleres no aparecen; con él, se abren sin instalar nada más.

## 5. Riesgos

| Riesgo | Qué hacer |
|---|---|
| La cuenta de Google rechaza la producción por poca participación | Misiones diarias, dos opiniones por persona y registro de cambios (`COMUNIDAD-DESDE-CERO.md`) |
| Nadie lo encuentra | Empezar la comunidad en la fase 1, no en el lanzamiento |
| La gente se va el primer día | Medir en qué nivel se van y acortar ese tramo |
| La traducción automática molesta | Dice «beta» en el menú; se corrige por orden de uso |
| Copias del juego | Registro en la DNDA antes de publicar y `RECLAMO_DE_DERECHOS.md` a la mano |
| El precio de USD 4,99 no alcanza | En Steam se puede subir en una versión futura con más contenido; bajar es fácil, subir incomoda |

## 6. Lo que solo puedes hacer tú

1. Abrir las cuentas (Google USD 25, Apple USD 99, Steam USD 100) y los datos de pago.
2. Crear en AdMob el bloque de anuncio y pasar los dos identificadores. Mientras tanto salen anuncios de prueba de Google, que no pagan.
3. Crear los productos de compra con los nombres que trae `android/proyecto/`.
4. Elegir por dónde recibir donaciones en la página y pasar el enlace.
5. Conseguir 25 probadores con Android, para que terminen 12.
6. Probar en 3 teléfonos reales y abrir una vez el juego en Windows o Mac desde el ZIP.
7. Más adelante, firmar la de iPhone con tu cuenta de Apple (`ios/`).
