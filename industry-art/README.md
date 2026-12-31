# Industry Art · 4.1

Simulador de estudio creativo, de 1700 a 2300. Un solo archivo HTML, sin red y sin librerías. La base es la 1.0 definitiva del autor (`definitiva-1.0/`).

| | Normal | De Pago (Completo) |
|---|---|---|
| Precio | Gratis: un anuncio por nivel y compras opcionales | USD 4,99, sin anuncios y con todo abierto |
| Dónde | Google Play, App Store y página oficial | Steam, Epic, GOG y Microsoft; dentro de la Normal, como compra |
| App | `com.onezero.industryart` | `com.onezero.industryart.completo` |
| Armar | `build/armar.sh` (arma las dos) | `build/armar.sh` |

- **Android:** `android/proyecto/` (Gradle, variantes `normal` y `completo`). Copia los dos `.ejemplo` a su nombre real con tus datos; nunca los subas.
- **iPhone:** `ios/` (XcodeGen y StoreKit 2; se compila en un Mac).
- **Windows, Mac y Linux:** `escritorio/armar.py`.
- **Página oficial:** `herramientas/pagina.js`. **Libro de la historia:** `herramientas/libro.js`. **Simulación:** `herramientas/simulacion.py`.
- **Documentos:** `docs/README.md`. Las versiones anteriores están en el archivo privado del autor y en la historia de esta rama.

- **Todo en un solo HTML:** `node herramientas/recopilar.js index.html <salida.html>`.

## Historial

**4.1.0 (31‑dic‑2026) «Barra»:** juega mientras trabajas. Modo barra sobre la barra de tareas, con botones en la miniatura del ícono en Windows; ventana flotante en el navegador; estudio en la barra de notificaciones en Android y en la web. Chispazos, turnos de enfoque de 25 minutos, rueda de mando y hoja de controles (`docs/CONTROLES.md`). APK `versionCode 48`.

**4.0.1 (28‑dic‑2026):** guardar ya no interrumpe cada mes en equipos lentos, ser muy grande cuesta más y las obras viejas pesan menos. Corrige los APK de la 4.0.0, que salieron sin los últimos arreglos nativos (enlaces, red local y tamaño de letra): ahora se arman con `android/paquetes.sh`, que lo comprueba. APK `versionCode 47`.

**4.0.0 (28‑dic‑2026) «El hilo y la chispa»:** talleres de moda y de aparatos (24 encargos con un hecho real, cuatro finales, encargos sin fin y Like Book), modo fácil de tres decisiones, cine con costos de su década, partidas largas más livianas, idiomas corregidos y los hallazgos de la auditoría. Precio USD 4,99. APK `versionCode 46`.

**3.2.2 (26‑dic‑2026):** arreglado un error que impedía guardar las compras restauradas y retirar un reembolso (`build/pruebas/compras.js`). La política de privacidad dice lo correcto en iPhone, «Tu opinión» abre el menú de compartir y la app gira. El armado y las pruebas corren con un comando (`build/armar.sh`, `build/comprobar.sh`). El juego se abrió y se jugó en Windows, Mac, Linux y el simulador de iPhone (`.github/workflows/`). APK `versionCode 45`.

**3.2 (25‑dic‑2026) «Pantalla»:** se comporta como aplicación en cualquier pantalla y con botones o gestos, primera imagen en 0,2 s, un 25 % menos de trabajo en la oficina, El diario de hoy, Tu opinión y página de privacidad. APK `versionCode 43`.

**3.1.1 (25‑dic‑2026):** vuelve el logo original «IA» en todas partes; cada sección lleva su objeto dibujado. APK `versionCode 42`.

**3.1 (25‑dic‑2026) «Oficio»:** seis tipografías nuevas, elenco dibujado, hechura que cambia con la época, los 26 acontecimientos a mano en siete idiomas y 750 KB menos. APK `versionCode 41`.

**3.0 (25‑dic‑2026):** La Ruta (100 niveles, 100 páginas, 198 piezas), diseño vivo con 46 corrientes, cinemáticas, música nueva, 11 idiomas, la oficina Archipiélago como opción, dos planes y apps para Android, iPhone y computador.

**2.0 (25‑dic‑2026):** base unida a la 1.0 definitiva; oficina en píxeles, vida comercial, mando y seguridad.

**1.0.4 (22‑dic‑2026):** mando en la oficina: palanca o cruceta para caminar, A para usar el ambón o la puerta cercana, B para cerrar, Start para pasar la semana. APK `versionCode 24`. Web: <https://juanfeliperico369-stack.github.io/UnoCero/>.

**1.0.3 (22‑dic‑2026):** servicio en vivo para videojuegos (desde 2009): ingresos semanales que decaen con los años, costo fijo de servidores, balance en la ficha, cierre manual o automático tras 12 semanas en pérdida. APK `versionCode 23`.

**1.0.2 (21‑dic‑2026):** vida comercial de las obras (`build/vida_1_0.js`): al final de la ficha de cada obra propia, las jugadas reales de su industria antes y después del estreno, cada una desde su año, con costo, espera, tope de usos e historial. Versión de las APK: `versionCode 22`, `1.0.2`.

`index.html` es el juego completo en un solo archivo (web y `assets/index.html` de la app de Android).

## Qué cambia respecto a la 1.6.6

| | 1.6.6 | 1.0 |
|---|---|---|
| Streaming › Catálogo con 5300 títulos | 1521 ms y 53 231 nodos por toque (cuelga o cierra la app en móviles) | 11 ms y 638 nodos |
| Negocio › Negocios (partida de 75 años) | 1010 ms | 27 ms |
| Obras › Editorial | 640 ms | 30 ms |
| Obras › Franquicias | 483 ms | 28 ms |
| Una semana simulada (partida de 75 años) | 52 ms (picos de 226) | 31 ms (picos de 131) |
| Arranque con CPU de móvil (Chromium, CPU ×4) | ~3,5 s · 18 MB de memoria | ~3,0 s · 15 MB |
| Autoguardado de una partida de 75 años (CPU ×4) | 3,4 s con la pantalla congelada | 1,4 s |

- **Crasheo del catálogo de streaming**: las listas del catálogo (visible, bodega, retirados) y «Tus licencias» del canal de TV
  se muestran por páginas («Ver 50 más») y el catálogo tiene un buscador (sin distinguir tildes).
- **Franquicias**: `frList` era cuadrática (franquicias × obras) y se llamaba cada semana y en varias pantallas.
  Ahora es lineal, y mientras se pinta una pantalla `frPs`, `frSold`, `frEst` y `frOrig6` usan un índice.
- **Guardado**: la suma de verificación y el gzip van en un Web Worker. Si el Worker no está disponible se usa el
  camino de antes. El formato de las partidas no cambia: las de la 1.6.6 cargan igual y al revés.
- **Diccionarios FR/PT**: 1,5 MB de literales salen del script y quedan como JSON inerte en `<head>`. Solo se leen
  si el idioma es francés o portugués.
- **Edificio animado de Inicio**: sus datos se calculan una vez por repintado en vez de en cada fotograma.
- **Temas nuevos**: de 484 a 705 temas, con 16 grupos nuevos: guerra y vida militar (soldados, batallas, veteranos…),
  western y frontera, noir y justicia, ciencia ficción y espacio, fantasía y criaturas, terror y monstruos,
  catástrofes, arcos y viajes del héroe, mundo antiguo, de la Edad Media al Barroco, siglos XIX y XX, mitologías
  del mundo y culturas de Asia, África y Oceanía, América y Europa. Están en los 4 idiomas, cada grupo tiene su
  etiqueta de juego y los históricos tienen año y épocas (no se puede hacer una obra sobre Vietnam en 1900). Los
  fantásticos solo valen para ficción, y los violentos no se pueden usar en obras infantiles (`build/temas_1_0.js`).
- **Versión**: «Edición 1.0» en la portada (`VERN = "1.0"`). La versión interna de las partidas (`VER = 40`) no cambia.
- **Autoguardado**: nueva opción «Cada 3 meses». El autoguardado espera a que se pinte la semana nueva, y si guardar
  ya tarda más de 400 ms en ese dispositivo (partidas muy largas), lo avisa una vez y lo explica en Ajustes.
- **Bóveda**: el catálogo dice cuántos lugares libres quedan (o cuántos títulos esperan en bodega) y, con 40 o más
  libres, pide un segundo toque para comprarla.
- **Informe de errores** (Ajustes, al final): los errores no capturados, también los del arranque, se anotan solo en
  el dispositivo (los últimos 30, con versión, idioma, fecha del juego y pantalla). Se pueden copiar o borrar. En la
  app, si no hay portapapeles, se guarda como `industry-art-errores.txt`.
- **Búsquedas sin tildes**: «jose» encuentra «José» en Talento, Obras, Archivo, Buscar, Taxonomía y dominio público.
- **Web**: favicon, ícono de Apple, Open Graph con imagen para compartir, manifiesto, service worker (abre sin
  conexión y al instante) y almacenamiento persistente para las partidas. Nada de esto se activa dentro de la app.

## Tu oficina

En Inicio, tu personaje camina por tu oficina, vista desde arriba como una sala de un juego de mazmorras en píxeles
mezclada con la oficina de un simulador de estudio. Se mueve tocando el suelo o con el joystick a pantalla completa
(«Ampliar»), y el botón de acción abre lo que tengas cerca:

- **Ambones**: el tablero de proyectos, la mesa de creación (pluma, máquina de escribir, computador u holograma según
  la época), el archivo, la vitrina de trofeos (Salón), el mapa del mundo, la mesa de talentos, la de negocios y el
  calendario. Cada uno tiene un marcador encima y un círculo en el suelo que se enciende al acercarte. Al abrirlo
  aparece la misma pantalla de siempre.
- **Cuatro puertas** con pilares dorados llevan a los cuartos de Creación, Talentos, Negocios y Mundo, en vista
  isométrica con tu gente trabajando. También están el pasillo y el ascensor (o la escalera) hacia el edificio.
- **Ambiente** (Personalizar): Aventura (predeterminado: penumbra, braseros, faroles, lámparas o tótems de neón según
  la época, chispas y suelo de piedra), Clásico (la oficina iluminada), Noche y Neón. También se eligen el suelo
  (ahora con piedra de castillo y arenisca), las paredes (con sillería), los muebles, la alfombra, el sofá, la
  decoración y tu personaje.
- El motor de la oficina viene de otra sesión de trabajo (`build/oficina/ofi_motor.js` y `ofi_cenital.js`).
  El ambiente Aventura está en `ofi_aventura.js`.

### Bastión (1.0.1, 19‑dic‑2026)

La oficina pasa a verse como una sala de juego de mazmorras en píxeles mezclada con un simulador de estudio
(`build/oficina/ofi_bastion.js`): cámara cercana que sigue a tu personaje (Personalizar › Cámara: toda la sala,
cerca o muy cerca, y un botón de lupa en el lienzo), muros gruesos de bloques alrededor de toda la sala con el vacío
oscuro afuera, estandartes de tu estudio, contorno oscuro y sombra en muebles y personas, y tu gente trabajando en
sus mesas: en racha arden en llamas y sueltan burbujas de +puntos. En la oficina se sienta primero el personal y en
los puestos libres tus creativos. Los cuartos isométricos siguen detrás de las cuatro puertas, fuera de la oficina.

## Seguridad (1.0.1)

El HTML trae política de contenido (CSP): solo su propio código y recursos `data:`/`blob:` (y `'self'` para el
service worker y el manifiesto de la web). Sin conexiones, marcos, formularios ni scripts externos; `referrer` apagado.

## Versión web

`web/` es la carpeta lista para subir tal cual a cualquier hosting estático con HTTPS (GitHub Pages, Netlify,
Cloudflare Pages…): `index.html`, `sw.js`, `manifest.webmanifest` y las imágenes. Chrome la reconoce como instalable.
Para que la imagen al compartir el enlace salga en todas las redes, genera el build con la dirección final:
`SITIO=https://tu-dominio/industry-art/ python3 build/pulido_1_0.py …` (pone `og:image` y `og:url` absolutos).
Activa la compresión gzip o brotli del hosting: el HTML pasa de 6,7 MB a unos 2,4 MB en la descarga.

## iPhone y iPad

`ios/` es la app nativa: una WKWebView a pantalla completa que carga el mismo `index.html` desde el paquete de
la app, con el esquema propio `industryart://` para que las partidas queden en IndexedDB. Usa el mismo puente que
Android (`window.AndroidBridge`), así que exportar partidas, imágenes o PDF abre el menú de compartir de iOS
(Guardar en Archivos, AirDrop…). También muestra los avisos y confirmaciones del juego, abre los enlaces externos en
Safari, ajusta el color de la barra de estado a la pantalla y, si iOS cierra el proceso web por falta de memoria,
vuelve a cargar el juego.

- `.github/workflows/ios.yml` genera el proyecto con XcodeGen, compila la `.ipa` sin firmar, prueba la app en un
  simulador de iPhone (inicia una partida rápida, avanza 12 semanas, guarda y carga) y sube todo como artefacto.
- Instalarla en un iPhone sin App Store: Sideloadly o AltStore la firman con tu Apple ID. Con una cuenta gratuita,
  la firma dura 7 días y hay que renovarla; con una cuenta de desarrollador de Apple (99 USD al año) dura un año.
- App Store o TestFlight: en un Mac, `brew install xcodegen && cd industry-art/ios && xcodegen`, abre
  `IndustryArt.xcodeproj`, elige tu equipo en Signing y haz Product → Archive.
- Sin app: la carpeta `web/` publicada con HTTPS se instala desde Safari con Compartir → «Añadir a pantalla de inicio».
  Se abre a pantalla completa, funciona sin conexión y usa el ícono `apple-touch-icon.png`.

## Cómo se genera

```
python3 build/pulido_1_0.py <index-1.6.6.html> index.html web
```

`pulido_1_0.py` aplica reemplazos exactos sobre el build publicado de la 1.6.6 y comprueba cuántas veces aparece
cada uno, así que falla si el código de partida no es el esperado. Necesita `node` con `playwright` (Chromium) para
capturar el contenido final de los diccionarios FR/PT.

## Cómo se verificó

```
node build/verificar_1_0.js <index-1.6.6.html> index.html <partida.json> [es,en,fr,pt]
```

- Las 56 pantallas, en los 4 idiomas, pintan exactamente el mismo HTML que en la 1.6.6 (salvo Streaming y Canal de TV,
  que cambian a propósito). Se probó con partidas de 2000, de 2065 y de 2065 con las 25 rivales como filiales.
- `DIC_FR` y `DIC_PT` quedan idénticos clave por clave.
- La simulación da el mismo estado después de 26 y 52 semanas. Solo cambia `S.mig6`, el sello de versión.
- El fuzz de QA (todas las pestañas y todos los botones) termina sin errores: 494 acciones.
- Guardar y cargar devuelve la misma partida, con Worker, sin Worker, con un Worker roto y sin `CompressionStream`.
- Cada función nueva tiene su prueba en el navegador (bóveda, autoguardado trimestral y diferido, aviso de guardado
  lento, registro y copia de errores, búsqueda sin tildes). La web se probó servida por HTTP: service worker activo,
  abre sin conexión y Chrome no reporta errores de instalabilidad.

## Android (1.0.1)

Desde la 1.0.1 las dos ediciones se arman con la app propia endurecida (`android/app/`: WebView servido desde los
assets, corta pedidos a otros sitios, sin archivos por URL ni depuración) y `android/armar.sh` (aapt2, d8,
apksigner y bundletool):

```
BT=<build-tools> VC=21 VN=1.0.1 KSPASSFILE=<pass> KSALIAS=industryart APPID=com.onezero.industryart \
  android/armar.sh index.html dist/INDUSTRY_ART_1.0.1 <original.jks> <android.jar> <bundletool.jar>
```

| Edición | Paquete | Firma (SHA‑256 del certificado) |
|---|---|---|
| Original | `com.onezero.industryart` | `C9:92:E2:5F:…:C0:FC:F3` (alias `industryart`) |
| Estudio (abre en la oficina a pantalla completa, `window.IA_ED="estudio"`) | `com.industryart.estudio` | `76:2D:71:70:…:21:70:96` (alias `industryartestudio`) |

Las dos llaves son nuevas (19‑dic‑2026): la del 17‑dic no estaba en el entorno. Las tiene el titular; nunca van al
repositorio. Quien tenga instalada una APK anterior debe exportar su partida, desinstalar e instalar la nueva.

### Antes (1.0, plantilla)

La 1.0 se firma con una clave nueva (`industry-art-subida.jks`, alias `industryart`, certificado
`CN=OneZero, OU=Industry Art`, SHA-256 `4B:BB:E3:83:…:2E:D2`, creada el 17 de diciembre de 2026). La del 3 de
noviembre (`FC:F2:B8:2F:…:25:6E`) se perdió al reiniciarse el entorno. Es la clave de subida para todas las
actualizaciones. **No está en el repositorio** (`.gitignore` bloquea `*.jks`): guárdala tú, con su contraseña,
en al menos dos sitios.

- `versionCode 20`, `versionName "1.0"` (la 1.0 con la oficina). Cada actualización necesita un `versionCode` mayor.
- Para publicar en Play Store se sube el AAB. Con la firma de apps de Play, Google firma lo que reciben los usuarios.
  Si algún día pierdes la clave de subida, se puede pedir que la restablezcan desde Play Console.

### Empaquetar una actualización

```
CLAVE_PW='…' python3 android/empaquetar.py --html index.html --codigo 19 --nombre 1.0.1 \
    --clave /ruta/industry-art-subida.jks --salida /ruta/salida
```

Parte de `android/plantilla/industry-art-base.aab`, que es el bundle de la app sin firma y sin el juego. Le mete el
`index.html`, cambia la versión del manifiesto (`android/ParcheManifiesto.java`), firma el AAB y saca del mismo AAB
el APK universal con bundletool, firmado con la misma clave. Si faltan bundletool o las build-tools, las descarga.
Necesita Java (con `javac` y `jarsigner`) y Python 3.

Si cambias el código nativo de la app (la Activity, los permisos o el ícono), genera la plantilla de nuevo desde
Android Studio. Es el AAB de release sin firmar, con `base/assets/index.html` quitado.

## Documentación

`docs/` trae la biblia del proyecto, el informe de relevo, los derechos de autor con las huellas de cada entrega,
la guía para reclamar derechos, el análisis de patentes y el estudio de mercado con el plan de lanzamiento.
