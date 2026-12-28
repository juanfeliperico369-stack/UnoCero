# Industry Art · Documento de arte

Para quien dibuje, anime, componga o diseñe una pantalla. Vigente en la 4.0.0.

## 1. La idea en una frase

Una novela gráfica impresa que se reimprime sola cada vez que cambia la época.

## 2. Lo que no se toca

- **El logo** es «IA» con el destello sobre la claqueta. No se cambia ni se reemplaza por un personaje.
- **La Revista** es el diseño con el que abre el juego. El diseño vivo va encima y se puede apagar.
- **Nada de imágenes generadas ni copiadas.** Todo sale de código escrito para este juego: vectores, píxeles y tramas.

## 3. Las cinco capas

| Capa | Qué se ve | Dónde vive |
|---|---|---|
| Interfaz «Revista» | Papel crema, tinta casi negra, un rojo, bordes un poco torcidos | `build/oficio/` |
| Diseño vivo | 46 corrientes, del Barroco a 2300: color, textura, letra y botones | `build/ruta/vivo_3_0.js`, `corrientes.txt` |
| Viñetas de cómic | Escenas con personajes, en diez tintas | `build/ruta/vinetas_3_0.js` |
| Oficina | Píxeles, vista desde arriba, luz cálida y sombras profundas | `build/oficina/` |
| Talleres | Figura vestida y aparato, trazados pieza por pieza | `build/talleres/dibujos_4_0.js` |

## 4. Las diez tintas

Aguafuerte, litografía, cartel, xilografía, noir, trama de imprenta, fanzine, manga, vacío y página viva: una por temporada de la historia. Cada una cambia la trama, el grosor del trazo y cuántos colores hay. En los talleres la tinta sigue al año del encargo; el jugador puede fijar otra que haya ganado.

## 5. Letra

| Letra | Uso | Origen |
|---|---|---|
| Londrina Solid | Títulos | Letreros pintados de São Paulo |
| Asap | Texto | Fundidora argentina Omnibus‑Type |
| Alegreya | Historia | Huerta Tipográfica, Argentina |
| Grenze Gotisch | Épocas antiguas | Omnibus‑Type |
| Chivo Mono | Cifras y máquinas | Omnibus‑Type |
| Mansalva | Globos de cómic | Carolina Short |

Las seis son libres (SIL OFL) y sus licencias están en `build/fuentes/licencias/`.

## 6. Personajes

| Quién | Cómo se reconoce | Qué representa |
|---|---|---|
| Tinta | Gota negra con ojos | Las ganas de hacer |
| Nina Cobre | Gafas de ácido y delantal | El oficio que pelea |
| Terca | Imprenta con dientes | Lo que se repite |
| Baltasar Ocre | Bombín y narizón | El dinero |
| Lázaro Neón | Cresta y audífonos | El ruido |
| La máquina | Pregunta si dolió | Lo que viene |
| El Blanco | Vacío con maleta | El olvido |
| **Hebra** (4.0) | Un hilo que se enreda, se afloja y se deshilacha según lo que siente | La memoria de quien cose |
| **Chispa** (4.0) | Una luz diminuta que se apaga un segundo cuando algo le duele | La curiosidad |

Hebra y Chispa casi nunca aparecen dibujadas: se cuentan por lo que hacen. Es a propósito, para que cada quien las imagine.

## 7. Los talleres

- **Figura:** tres cuerpos, cinco tonos de piel, cinco peinados y cuatro poses. Ningún cuerpo es «el normal»: se elige al azar.
- **Prenda:** 39 piezas (arriba, abajo, mangas, tela, detalle), vuelo, largo y ajuste, y un patrón propio de 12 × 12 que pinta el jugador.
- **Aparato:** 40 piezas (forma, material, cómo se usa, energía, detalle). La forma sigue al material: la madera tiene vetas, el metal remaches.
- **Regla:** cada decisión del jugador se ve en el dibujo. Si no se ve, no es una decisión.
- **Pasarela:** seis fondos y foto con marco. **Pruebas del aparato:** se cae de la mesa, pasa la noche prendido y llega a manos de alguien que no sabe usarlo.

## 8. Movimiento

Corto, con intención y apagable. Todo respeta «reducir movimiento». Las cinemáticas usan cámara sobre viñeta quieta, como quien recorre una página con el dedo.

## 9. Sonido

42 piezas por síntesis. La época manda el instrumento. El volumen es parejo entre piezas (corregido en la 4.0). Falta que una persona las oiga todas en un teléfono.

## 10. Lista antes de aceptar un dibujo

1. ¿Se reconoce en 120 píxeles?
2. ¿El contorno tiene pulso, sin parecer un error?
3. ¿Contrasta sobre fondo claro y oscuro?
4. ¿Cuenta algo o solo adorna?
5. ¿Podría estar en cualquier otra app? Si la respuesta es sí, se rehace.

## 11. Poco conocido

- Ben Day patentó su trama de puntos hacia 1879 para abaratar el color; el cómic la volvió estilo. Por eso la tinta de trama usa pocos colores: era economía antes que estética.
- Las muñecas de moda viajaban vestidas antes de las revistas. La figura del taller es esa misma idea: un cuerpo pequeño que lleva noticias.
