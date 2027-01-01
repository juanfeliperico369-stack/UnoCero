# Industry Art · Relevo

Para quien siga, persona o IA. Al 31 de diciembre de 2026, versión 4.1.0 «Barra». La historia de los relevos anteriores está en el historial de este archivo.

## 1. Prompt maestro de relevo

> Asume **Industry Art 4.1.0** en `juanfeliperico369-stack/UnoCero`, rama `ccr-01f9f92a-e2haoe` (la 4.0.1 sigue en `claude/eager-cerf-k4d4w0`, ya contenida) (o el repositorio privado, si ya existe). Lee completos, en este orden: `CLAUDE.md`, `industry-art/docs/PLAN.md`, `PLAN-DE-10-FASES.md`, `RELEVO.md`, `PREGUNTAS.md`, `BIBLIA.md` (la sección 15 es lo último), `ARTE.md`, `CONTROLES.md` y `REPORTE-COMPLETO.md`.
>
> El objetivo es un juego terminado y con voz propia: creativo, profundo y, sobre todo, divertido, sin copiar a nadie. Trabaja el código a fondo, rápido y con precisión. Verifica con sintaxis y con la conexión entre archivos; las pruebas largas se corren una sola vez, al final. Habla poco y claro, en español de Colombia; al autor le gusta saber lo que se conoce comúnmente y lo poco conocido.
>
> No edites `index.html`: se arma con `industry-art/build/armar.sh`. No rompas el guardado. No cambies el logo «IA» ni el diseño por defecto. Nada se vende que no se pueda ganar jugando. Nada de aspecto genérico hecho por IA. Ninguna llave ni dato personal en un repositorio. No borres ramas, no fuerces un push y no subas a `main` sin que el autor lo pida. Di siempre la verdad sobre lo que no probaste.
>
> Continúa por la primera fase sin cerrar de `PLAN-DE-10-FASES.md`. Si algo no está decidido, elige lo mejor, sigue y anótalo en `PREGUNTAS.md`. Al cerrar: actualiza plan, relevo, preguntas, biblia y huellas; arma los paquetes; publica la web; y entrégale al autor un resumen corto con lo hecho, lo que falta y lo que solo puede hacer él.

## 2. Cómo se arma

```bash
cd industry-art
build/armar.sh                 # index.html, web/ y dist/industry-art-completo.html (unos 25 s)
build/armar.sh /tmp/ia         # normal, completo y legible, sin tocar el repositorio
build/comprobar.sh /tmp/pru    # todas las pruebas, en paralelo (unos 3 min)
```

- La cabecera de `build/armar.sh` dice qué instalar (Python 3, Node, Playwright y esbuild).
- El juego sale de `base/industry-art-1.6.6.html` más los reemplazos exactos de `build/pulido_1_0.py`. Si un texto no aparece las veces que debe, el armado falla en vez de dañar el juego.
- **Orden que importa:** los diccionarios se capturan a mitad del armado. Un reemplazo que un módulo nuevo necesita al cargar va **antes** de esa captura.
- **Nombres ya ocupados por el motor:** todo lo que empiece por `lg`, `VC` y `S.eco`. Los módulos nuevos usan `hy`/`HY` (talleres), `lz` (ligereza) y `ec4` (economía).

## 3. Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `build/barra/` | 4.1: modo barra, chispazos, turnos de enfoque, rueda de mando, hoja de controles y avisos en segundo plano. El puente nativo: `escritorio/preload.js` y `android/…/Aviso.java` |
| `build/talleres/` | Moda y aparatos: datos, dibujos, motor, historia y siete idiomas |
| `build/seguro/` | Economía por época, modo fácil, partidas largas y limpieza de lo que entra |
| `build/ruta/` | La Ruta, viñetas, diseño vivo, cinemáticas y El diario de hoy |
| `build/oficina/`, `build/oficio/`, `build/pantalla/`, `build/musica/`, `build/fuentes/` | Oficina, estilo, adaptación a pantallas, música y letras |
| `build/idiomas/` | Diccionarios. `arreglos.txt` corrige las betas a mano; `ingles_4_0.txt`, el inglés |
| `build/pruebas/` | Pruebas. `idiomas.js` y `talleres.js` son las nuevas |
| `android/proyecto/`, `ios/`, `escritorio/` | Apps |
| `herramientas/` | Libro, página, kit, privacidad, simulación, Word y recopilación en un solo HTML |

**Guardados aparte de la partida:** `ia30.ruta`, `ia30.museo`, `ia30.intro`, `ia40.taller` e `ia41.barra`. Las partidas de la 1.0 en adelante abren.

## 4. Paquetes

| Paquete | Cómo |
|---|---|
| Android | `android/paquetes.sh <html> <html completo> <carpeta de llaves> <salida>`. Copia el código del repositorio antes de compilar y comprueba que quedó adentro; no armes desde una copia vieja (así falló la 4.0.0). Necesita `keystore.properties`, que **solo tiene el autor**. `versionCode` actual: 48 (4.1.0, sin compilar aún); el siguiente, 49 o más |
| Computador | `escritorio/armar.py`. La Completa busca `dlc/moda-tech.json`; sin él abre con los talleres cerrados. El mismo guion saca el ZIP del DLC |
| iPhone | GitHub Actions compila y prueba en un simulador (`.github/workflows/ios.yml`) y deja la `.ipa` sin firmar |
| Web | Copiar `web/` a la rama `gh-pages` y comprobar que el archivo publicado es idéntico |

**Firma de Android:** certificado `FC:F2:B8:2F…`, el original del 3 de noviembre. Compruébalo siempre con `apksigner verify --print-certs`. **Excepción del 1‑ene‑2027:** por decisión del autor, los APK y AAB 4.1.0 (`versionCode 48`) se firmaron con la llave del 17‑dic (`4B:BB:E3:83…`), que el autor tiene. No actualizan una app firmada con `FC:F2…`: hay que exportar la partida, desinstalar e instalar. Para Google Play se vuelve a firmar con la original.

## 5. Lo que no está probado

- Teléfonos reales, compras reales y anuncios reales.
- Las notificaciones con botones (Android) y los botones de la miniatura de Windows (4.1).
- Los siete idiomas en beta, por alguien que los hable.
- Una partida seguida de 1700 a 2300.
- La música, oída completa por una persona.

## 6. Lo que solo puede hacer el autor

Crear el repositorio privado; abrir las cuentas de tiendas y AdMob; crear los productos a USD 4,99 y el DLC; conseguir probadores; registrar en la DNDA; elegir por dónde recibir donaciones.
