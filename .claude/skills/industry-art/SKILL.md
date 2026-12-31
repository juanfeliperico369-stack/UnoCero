---
name: industry-art
description: Trabajar en Industry Art (simulador de estudio creativo 1700–2300, repositorio UnoCero) - armado con pulido_1_0.py, oficina en píxeles, La Ruta, diseño vivo, cinemáticas, idiomas, planes Normal y Completo, APK y reglas del autor.
---

> **4.1.0 (31‑dic‑2026) «Barra»:** modo barra (barra de tareas, ventana flotante, notificaciones), chispazos, turnos de enfoque, rueda de mando y hoja de controles en `build/barra/barra_4_1.js` (prefijo `br4`/`BR4` y `rd4`/`RD4`, guardado aparte `ia41.barra`). Puentes nativos: `escritorio/preload.js` (`window.iaPC`) y `Aviso.java` (`AndroidBridge.aviso`). Acciones externas entran por `window.iaBarraAccion`. Controles en `docs/CONTROLES.md`.
>
> **4.0.0 (28‑dic‑2026) «El hilo y la chispa»:** talleres de moda y aparatos en `build/talleres/` (prefijo `hy`/`HY`, guardado `ia40.taller`), economía por época y modo fácil en `build/seguro/`. Juego completo a USD 4,99; DLC en computador (`dlc/moda-tech.json`), gratis en móvil y web. Se sigue por `docs/PLAN-DE-10-FASES.md`. Documentos nuevos: `ARTE.md`, `INVESTIGACION.md`, `PROPUESTAS.md`. No uses nombres que empiecen por `lg` ni toques `S.eco`.
> **3.2.2 (26‑dic‑2026):** se arma con `build/armar.sh` y se prueba con `build/comprobar.sh` (incluye `compras.js`). La auditoría externa deja sus notas en `auditoria/`.
> **3.2 (25‑dic‑2026):** solo se desplaza `#app` (`build/pantalla/`, BIBLIA 13.7); la base es la 1.0 definitiva del autor (`industry-art/definitiva-1.0/`). Dos planes: Normal y `PLAN=completo`. Android con `android/proyecto/` (Gradle). El diseño por defecto es la Revista con el diseño vivo encima: no lo cambies. Nada de aspecto genérico de IA (BIBLIA 13.6). No uses la línea `src/` de otras ramas. Nada privado va a un repositorio público. Detalle: `industry-art/docs/RELEVO.md`.

# Industry Art

1. Lee `industry-art/docs/PLAN.md` (pedidos con estado), `industry-art/docs/RELEVO.md` y `industry-art/docs/BIBLIA.md`.
2. El juego es un solo HTML (`industry-art/index.html`) que se **arma**; no se edita a mano:
   `industry-art/build/armar.sh` (la base está en `industry-art/base/`)
3. Código nuevo: un archivo en `industry-art/build/` (o `build/oficina/`) que `pulido_1_0.py` inserta. Ojo con nombres globales que ya existen en el motor (pasó con `VC`): si el armado falla al capturar diccionarios, abre `index.html.etapaA.html` y mira el error de la página.
4. Verifica con `node --check` y la conexión de nombres entre archivos. Pruebas largas solo si el autor las pide; rápidas: `node industry-art/build/pruebas/tofi.js $PWD/industry-art/index.html`.
5. Planes: Normal (`com.onezero.industryart`) y Completo (`….completo`), con llaves fuera del repositorio. Textos de la historia, los acontecimientos y las corrientes de diseño: `industry-art/build/ruta/*.txt`.
6. Reglas: un solo HTML sin red, CSP, español de Colombia para todo público, no romper el guardado (`S` como JSON, `VER = 40`), nunca subir llaves.
7. Tres propósitos: versión profesional y completa; diseño propio (inspiración, nunca copia); divertido, intuitivo y profundo.
8. Al cerrar: `PLAN.md` con estados, el relevo al día y huellas en `DERECHOS_DE_AUTOR.md`.
