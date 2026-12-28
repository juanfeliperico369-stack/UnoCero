# INDUSTRY ART — Cómo reclamar los derechos si alguien copia el juego

> **Aviso:** guía práctica, no asesoría legal. Los formularios de cada plataforma cambian; usa siempre el canal oficial vigente que indique su página legal. Si la copia genera dinero o el infractor responde con abogados, consulta a un especialista.

Ver también `docs/DERECHOS_DE_AUTOR.md` (titularidad, registros y huellas de cada entrega).

---

## 1. Primero, qué tipo de copia es

| Caso | Qué protege | Ruta |
|---|---|---|
| Copia del archivo (el mismo HTML, APK o AAB, con o sin otro nombre o ícono) | Derecho de autor sobre el programa | Aviso de retiro (DMCA o equivalente) en la plataforma y carta de cese. |
| El juego modificado o «reskin» (mismo código con otros textos, colores o arte) | Derecho de autor (obra derivada no autorizada) | Igual que arriba; señala las partes idénticas. |
| Textos, logo, capturas o descripción de la ficha copiados | Derecho de autor; si está registrada, marca | Aviso de retiro y, en Google Play, queja de propiedad intelectual. |
| Usan el nombre «INDUSTRY ART» o un logo parecido para otra app | Marca (mejor si está registrada) | Queja de marca o suplantación en la tienda; carta de cese. |
| Otro juego con la misma idea o mecánicas, pero con su propio código y textos | Nada: las ideas y las reglas no se protegen | No hay reclamo de derechos de autor. Un aviso sin fundamento puede volverse contra ti. |

**Repositorio público en GitHub.** Mientras el repositorio sea público, las condiciones de GitHub permiten a sus usuarios verlo y hacer *forks* dentro de GitHub. Un fork que solo existe en GitHub no es por sí solo una infracción reclamable allí. Sí lo es sacar el código de GitHub para publicarlo, venderlo o subirlo a una tienda. Si no quieres forks, haz privado el repositorio.

---

## 2. Lista de evidencia (antes de avisar al infractor)

No contactes al infractor hasta tener esto guardado; la copia puede desaparecer o cambiar.

**De la copia**
- [ ] URL exacta de cada copia (ficha de la tienda, página, repositorio) e identificador de la app (`id=` en Google Play).
- [ ] Nombre del desarrollador o cuenta, correo de contacto, sitio web y país que muestre la ficha.
- [ ] Capturas de pantalla completas, con la URL y la fecha y hora visibles.
- [ ] Copia en un archivo web público (por ejemplo, Wayback Machine) de cada URL, con el enlace de la copia archivada.
- [ ] Video corto del juego copiado funcionando.
- [ ] El archivo copiado (APK, HTML o ZIP) descargado y guardado sin modificar, con su SHA-256.
- [ ] Comparación técnica:
  - Extrae el juego del APK copiado: `unzip -p copia.apk assets/index.html > copia.html` y calcula `sha256sum copia.html`. Si coincide con la huella de una entrega oficial, es una copia idéntica.
  - Si no coincide, busca rastros propios del juego: `grep -c "OneZero · Infinite Tree" copia.html`, `grep -c "industryart.v1." copia.html`, `grep -c "propia industria" copia.html` (la noticia secreta de la Semana de la Moda), nombres de funciones del motor (`semilla(`, `atrasAndroid`, desde la 3.0 `vineta(`, `rtTinta(` y `VVC`, y desde la 4.0 `hyFigura`, `HYCAP` y el guardado `ia40.taller`), el logo y los textos de las ayudas.
  - Guarda el resultado de un comparador de texto (`diff`) entre la copia y tu versión.
- [ ] Cómo gana dinero: precio, anuncios, compras dentro de la app, número de descargas, reseñas que muestren confusión con el juego original.

**Tuya**
- [ ] Certificados de registro (DNDA y otros) y, si la tienes, la marca registrada con su número.
- [ ] Commit, etiqueta y fecha de la versión copiada; huellas SHA-256 de esa entrega con su sello de tiempo.
- [ ] Enlace a la ficha oficial y fecha de publicación.
- [ ] Declaración de titularidad firmada (modelo en `DERECHOS_DE_AUTOR.md`).

**Registro de gestiones:** una tabla con fecha, a quién se escribió, por qué canal, número de caso y respuesta.

En algunos países (por ejemplo, España) es habitual un acta notarial que constate el contenido de la página. En Colombia, pregunta al abogado qué prueba anticipada conviene si piensas ir a juicio.

---

## 3. Carta de cese y desista

Se envía al infractor por el correo de la ficha, el formulario de contacto o su dirección, guardando constancia. Primero suele bastar con esta carta y el aviso a la plataforma.

### Español

```
Asunto: Cese inmediato del uso no autorizado de «INDUSTRY ART»

[CIUDAD], [FECHA]

Señor(a) [NOMBRE DEL INFRACTOR O CUENTA]
[CORREO O DIRECCIÓN DEL INFRACTOR]

Me dirijo a usted como titular de los derechos de autor del videojuego
«INDUSTRY ART», creado bajo el seudónimo OneZero · Infinite Tree [y titular de la
marca «INDUSTRY ART», registro n.º [NÚMERO] ante [OFICINA]].

He comprobado que usted publica, distribuye o comercializa una copia o una obra
derivada no autorizada de mi juego en:
- [URL 1]
- [URL 2]

La copia reproduce [el archivo completo del juego / el código / los textos / el
logo / las imágenes de la ficha], como consta en la evidencia que conservo
[por ejemplo: el archivo del juego dentro de su aplicación tiene la misma huella
SHA-256 que mi versión oficial: [HUELLA]].

No le he concedido ninguna licencia ni autorización. Este uso infringe mis
derechos patrimoniales y morales de autor [y mi derecho de marca].

Le solicito que, en un plazo de [7] días calendario desde la recepción de esta
carta:
1. Retire la copia de todas las tiendas, sitios y repositorios donde la publicó.
2. Deje de distribuirla y de usar el nombre «INDUSTRY ART» y su logo.
3. Me confirme por escrito que lo hizo [e informe los ingresos obtenidos con la copia].

Si no lo hace, presentaré avisos de retiro ante las plataformas y ejerceré las
acciones civiles, administrativas y penales que correspondan, sin nuevo aviso.

Esta carta no renuncia a ningún derecho ni acción.

Atentamente,
[NOMBRE LEGAL DEL TITULAR]
(OneZero · Infinite Tree)
[DOCUMENTO]
[CORREO DE CONTACTO] · [TELÉFONO]
```

### English

```
Subject: Cease and desist — unauthorized use of "INDUSTRY ART"

[CITY], [DATE]

To: [INFRINGER'S NAME OR ACCOUNT]
[INFRINGER'S EMAIL OR ADDRESS]

I am the copyright owner of the video game "INDUSTRY ART", created under the
pseudonym OneZero · Infinite Tree [and the owner of the trademark "INDUSTRY ART",
registration no. [NUMBER] at [OFFICE]].

You are publishing, distributing or selling an unauthorized copy or derivative of
my game at:
- [URL 1]
- [URL 2]

It reproduces [the complete game file / the code / the texts / the logo / the
store images], as shown by the evidence I keep [for example: the game file inside
your app has the same SHA-256 hash as my official release: [HASH]].

I have not granted you any license or permission. This use infringes my copyright
[and my trademark rights].

Within [7] calendar days of receiving this letter, please:
1. Remove the copy from every store, website and repository where you published it.
2. Stop distributing it and stop using the name "INDUSTRY ART" and its logo.
3. Confirm in writing that you have done so [and report any revenue obtained].

Otherwise I will file takedown notices with the platforms and pursue every civil,
administrative and criminal remedy available, without further notice.

This letter does not waive any right or remedy.

Sincerely,
[LEGAL NAME OF THE OWNER]
(OneZero · Infinite Tree)
[ID DOCUMENT]
[CONTACT EMAIL] · [PHONE]
```

---

## 4. Aviso de retiro DMCA (GitHub, Google Play, itch.io, Steam)

La ley de Estados Unidos (17 U.S.C. § 512(c)(3)) exige que el aviso tenga seis elementos. Las cuatro plataformas los piden, con su propio formulario:

1. Firma física o electrónica del titular o de su representante (basta el nombre completo escrito).
2. Identificación de la obra protegida.
3. Identificación del material que infringe y su ubicación exacta (URL), con datos suficientes para encontrarlo.
4. Datos de contacto: nombre, dirección, teléfono y correo.
5. Declaración de buena fe de que el uso no está autorizado por el titular, su agente ni la ley.
6. Declaración de que la información es exacta y, **bajo pena de perjurio**, de que quien firma es el titular o está autorizado a actuar en su nombre.

Mentir en un aviso trae responsabilidad (17 U.S.C. § 512(f)). Envía avisos solo por copias reales, no por juegos parecidos.

### Plantilla general — Español

```
AVISO DE INFRACCIÓN DE DERECHOS DE AUTOR (DMCA, 17 U.S.C. § 512)

1. Obra protegida: el videojuego «INDUSTRY ART», versión [4.0.0], creado por
   OneZero · Infinite Tree. Versión oficial: [URL OFICIAL / FICHA DE LA TIENDA /
   REPOSITORIO]. [Registro: [NÚMERO Y OFICINA], si existe.]

2. Material que infringe y ubicación:
   - [URL 1]: [qué contiene; por ejemplo, «aplicación que contiene una copia
     idéntica del archivo del juego (SHA-256 [HUELLA])»]
   - [URL 2]: [...]

3. Explicación: el material reproduce [el programa completo / el código / los
   textos / el arte / el logo] sin autorización. [Detalle de la comparación.]

4. Pido el retiro o la desactivación del acceso a todo el material indicado.

5. Contacto: [NOMBRE LEGAL DEL TITULAR], [DIRECCIÓN], [TELÉFONO], [CORREO].

6. Declaro de buena fe que el uso del material descrito no está autorizado por el
   titular de los derechos, su agente ni la ley. He considerado si podría tratarse
   de un uso legítimo (fair use) y concluyo que no lo es.

7. Declaro que la información de este aviso es exacta y, bajo pena de perjurio,
   que soy el titular de los derechos exclusivos que se dicen infringidos o que
   estoy autorizado para actuar en su nombre.

Firma: [NOMBRE LEGAL COMPLETO]
Fecha: [FECHA]
```

### General template — English

```
DMCA COPYRIGHT INFRINGEMENT NOTICE (17 U.S.C. § 512)

1. Copyrighted work: the video game "INDUSTRY ART", version [4.0.0], created by
   OneZero · Infinite Tree. Official version: [OFFICIAL URL / STORE LISTING /
   REPOSITORY]. [Registration: [NUMBER AND OFFICE], if any.]

2. Infringing material and location:
   - [URL 1]: [what it contains, e.g. "app containing an identical copy of the game
     file (SHA-256 [HASH])"]
   - [URL 2]: [...]

3. Explanation: the material reproduces [the complete program / the code / the
   texts / the art / the logo] without authorization. [Details of the comparison.]

4. I request removal of, or disabling access to, all the material listed above.

5. Contact: [LEGAL NAME OF THE OWNER], [ADDRESS], [PHONE], [EMAIL].

6. I have a good faith belief that use of the material described above is not
   authorized by the copyright owner, its agent, or the law. I have taken fair use
   into consideration.

7. I swear, under penalty of perjury, that the information in this notice is
   accurate and that I am the owner, or am authorized to act on behalf of the owner,
   of an exclusive right that is allegedly infringed.

Signature: [FULL LEGAL NAME]
Date: [DATE]
```

### Notas por plataforma

**GitHub**
- Canal: el formulario de avisos DMCA de GitHub (enlazado desde su política «DMCA Takedown Policy»).
- GitHub **publica cada aviso** en un repositorio público, quitando los datos personales. No pongas en el aviso nada que no quieras ver publicado.
- Campos que pide además de los seis elementos:
  - Si el material está bajo una licencia abierta (no lo está: `LICENSE` reserva todos los derechos).
  - Qué archivos infringen; si es todo el repositorio, dilo y explica por qué.
  - **Forks:** GitHub no retira los forks automáticamente. Lista cada fork que quieras retirar, o declara expresamente que todos los forks infringen de la misma forma y por qué.
  - Qué cambio solucionaría el problema (por ejemplo, borrar el repositorio).
- Recuerda la nota de la sección 1: un fork dentro de GitHub de un repositorio público está permitido por sus condiciones.

**Google Play**
- Canal: el formulario de solicitudes legales de Google («Denunciar contenido por motivos legales» → Google Play → derechos de autor).
- Campos: nombre legal, empresa (si aplica), a quién representas, correo, país; descripción de la obra protegida; enlace a la obra original autorizada; URL de la app que infringe (`https://play.google.com/store/apps/details?id=[ID]`); qué parte infringe (la app entera, el ícono, las capturas, la descripción); explicación; declaraciones juradas; firma (nombre escrito) y fecha.
- Google reenvía el aviso al desarrollador y puede retirar la app. Para nombre o logo, usa además la queja de la sección 5.

**itch.io**
- Canal: el enlace «Report» de la página del juego (motivo: infracción de derechos de autor) o el canal de avisos DMCA indicado en las páginas legales de itch.io.
- Incluye los seis elementos, la URL de la página copiada y la de tu versión oficial.

**Steam (Valve)**
- Canal: el formulario de aviso DMCA de Valve, enlazado desde la página legal de Steam.
- Identifica la app por su URL de la tienda (`https://store.steampowered.com/app/[NÚMERO]/`) y su nombre de desarrollador y distribuidor.
- Valve reenvía el aviso al desarrollador, que puede responder con una contranotificación (sección 6).

---

## 5. Queja de propiedad intelectual en Google Play (marca, suplantación, ficha)

Para cuando la copia usa el nombre, el logo o la presentación del juego, aunque el código sea distinto. Las políticas de Google Play prohíben las infracciones de propiedad intelectual y la suplantación.

**Canal:** formulario de solicitudes legales de Google → Google Play → **marca** (o el formulario de política de suplantación si no hay marca registrada).

**Campos que piden**
- Titular de la marca y relación de quien firma con él.
- Marca: palabra («INDUSTRY ART») o logo.
- Número de registro, oficina (SIC, USPTO, EUIPO…), país y clases. Sin registro, la queja de marca es débil: usa la de suplantación y, si copiaron el ícono o las capturas, la de derechos de autor.
- URL de la app que infringe e identificador del paquete.
- Dónde está el uso: nombre de la app, ícono, nombre del desarrollador, descripción, capturas.
- Explicación de la confusión que causa.
- Si contactaste al desarrollador y qué respondió.
- Declaraciones de exactitud y buena fe, firma y fecha.

### Plantilla — Español

```
QUEJA DE PROPIEDAD INTELECTUAL — GOOGLE PLAY

Titular: [NOMBRE LEGAL DEL TITULAR] (OneZero · Infinite Tree)
Contacto: [CORREO], [DIRECCIÓN], [PAÍS]
Marca: «INDUSTRY ART» [palabra / logo]
Registro: n.º [NÚMERO], [OFICINA], [PAÍS], clases [9, 28, 41], vigente desde [FECHA].
App oficial: https://play.google.com/store/apps/details?id=com.onezero.industryart
App denunciada: https://play.google.com/store/apps/details?id=[ID]
Desarrollador denunciado: [NOMBRE]

Uso que infringe:
- Nombre de la app: [«...»]
- Ícono: [igual o casi igual al logo oficial («IA» sobre una claqueta)]
- Descripción y capturas: [copiadas de la ficha oficial / imitan el juego]

Por qué causa confusión: [los usuarios creen que es el juego oficial; reseñas que lo
muestran; mismo nombre en la misma categoría].

Contacto previo con el desarrollador: [fecha y respuesta, o «sin respuesta»].

Declaro de buena fe que este uso no está autorizado por el titular, su agente ni la
ley, y que la información es exacta.

Firma: [NOMBRE LEGAL COMPLETO]   Fecha: [FECHA]
```

### Template — English

```
INTELLECTUAL PROPERTY COMPLAINT — GOOGLE PLAY

Owner: [LEGAL NAME OF THE OWNER] (OneZero · Infinite Tree)
Contact: [EMAIL], [ADDRESS], [COUNTRY]
Mark: "INDUSTRY ART" [word / logo]
Registration: no. [NUMBER], [OFFICE], [COUNTRY], classes [9, 28, 41], since [DATE].
Official app: https://play.google.com/store/apps/details?id=com.onezero.industryart
Reported app: https://play.google.com/store/apps/details?id=[ID]
Reported developer: [NAME]

Infringing use:
- App name: ["..."]
- Icon: [identical or nearly identical to the official logo ("IA" on a clapperboard)]
- Description and screenshots: [copied from the official listing / imitate the game]

Likelihood of confusion: [users believe it is the official game; reviews showing it;
same name in the same category].

Prior contact with the developer: [date and answer, or "no answer"].

I have a good faith belief that this use is not authorized by the owner, its agent
or the law, and the information above is accurate.

Signature: [FULL LEGAL NAME]   Date: [DATE]
```

---

## 6. Contranotificación

### Si el infractor contesta
1. La plataforma te reenvía su contranotificación.
2. Desde ahí tienes **10 a 14 días hábiles** para demostrarle a la plataforma que presentaste una demanda para impedir la infracción. Si no lo haces, la plataforma puede volver a publicar el material.
3. Revisa con un abogado si la copia es clara (archivo idéntico) antes de dejar pasar el plazo.

### Si retiran tu juego por error
Una contranotificación válida (17 U.S.C. § 512(g)(3)) debe tener:
1. Tu firma física o electrónica.
2. Identificación del material retirado y de dónde estaba antes del retiro.
3. Declaración, bajo pena de perjurio, de que crees de buena fe que se retiró por error o por una identificación equivocada.
4. Tu nombre, dirección y teléfono.
5. Aceptación de la jurisdicción del tribunal federal de distrito de tu domicilio o, si vives fuera de Estados Unidos, de cualquier distrito donde se encuentre la plataforma, y aceptación de recibir notificaciones de quien hizo el reclamo.

**Plantilla — Español**

```
CONTRANOTIFICACIÓN (17 U.S.C. § 512(g))

Material retirado: [nombre de la app / repositorio], que estaba en [URL] hasta
el [FECHA DEL RETIRO]. Número de caso: [NÚMERO].

Declaro, bajo pena de perjurio, que creo de buena fe que el material fue retirado
o desactivado por error o por una identificación equivocada: soy el autor y titular
de «INDUSTRY ART» (OneZero · Infinite Tree), como prueban [registro, historial con
fechas, huellas de cada entrega].

Nombre: [NOMBRE LEGAL DEL TITULAR]
Dirección: [DIRECCIÓN COMPLETA]
Teléfono: [TELÉFONO]   Correo: [CORREO]

Acepto la jurisdicción del tribunal federal de distrito de [mi domicilio / cualquier
distrito judicial donde se encuentre el proveedor del servicio, por residir fuera
de Estados Unidos] y acepto recibir notificaciones de la persona que presentó el
aviso original o de su agente.

Firma: [NOMBRE LEGAL COMPLETO]   Fecha: [FECHA]
```

**Template — English**

```
DMCA COUNTER-NOTICE (17 U.S.C. § 512(g))

Removed material: [app / repository name], previously located at [URL] until
[REMOVAL DATE]. Case number: [NUMBER].

I swear, under penalty of perjury, that I have a good faith belief that the material
was removed or disabled as a result of mistake or misidentification: I am the author
and owner of "INDUSTRY ART" (OneZero · Infinite Tree), as shown by [registration,
dated history, release hashes].

Name: [LEGAL NAME OF THE OWNER]
Address: [FULL ADDRESS]
Phone: [PHONE]   Email: [EMAIL]

I consent to the jurisdiction of the Federal District Court for [the judicial district
of my address / any judicial district in which the service provider may be found,
as I reside outside the United States], and I will accept service of process from the
person who provided the original notification or an agent of such person.

Signature: [FULL LEGAL NAME]   Date: [DATE]
```

---

## 7. Si no basta: vías formales

- **Colombia:** la DNDA tiene funciones jurisdiccionales para procesos civiles de derecho de autor; la SIC, para marcas y competencia desleal. El Código Penal sanciona la violación de derechos morales y patrimoniales de autor. Un abogado elige la vía según el caso.
- **México:** INDAUTOR ofrece un procedimiento de avenencia (conciliación); el IMPI conoce de las infracciones en materia de comercio.
- **España:** la Sección Segunda de la Comisión de Propiedad Intelectual tramita la retirada de contenidos que infringen en internet; además están los tribunales civiles y penales.
- **Estados Unidos:** demanda ante un tribunal federal. Los daños legales y los honorarios dependen de haber registrado la obra a tiempo (ver `DERECHOS_DE_AUTOR.md`).
