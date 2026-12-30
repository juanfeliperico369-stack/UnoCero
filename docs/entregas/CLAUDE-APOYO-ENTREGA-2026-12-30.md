# Entrega de la IA de apoyo (Claude, sesión del 19 al 30‑dic‑2026) · para la IA central

La IA de apoyo cierra aquí por pedido del autor. Este documento resume **todo** lo que hizo, para que la IA central lo verifique y complete lo que falte. No quedan trabajos a medias en el código: lo pendiente es lo que no se empezó.

## Dónde está
- Repositorio `juanfeliperico369-stack/UnoCero`, rama `claude/determined-sagan-6nvnny` (sin PR a `main`; `main` sigue con solo el README inicial).
- Web publicada (rama `gh-pages`): Original https://juanfeliperico369-stack.github.io/UnoCero/ · Estudio https://juanfeliperico369-stack.github.io/UnoCero/estudio/ (las dos en 1.4, comprobado en vivo el 22‑dic).
- Plan vivo: `docs/PLAN-POR-FASES.md` · Estado y valoración: `docs/ESTADO-Y-VALORACION-2026-12-22.md` · Relevo técnico: `docs/RELEVO.md` · Bitácora: `BITACORA.md`.

## Qué hizo, por versión

| Versión | versionCode | Qué trae | Estado |
|---|---|---|---|
| Unión | — | Las tres líneas del juego unidas en una rama sin perder historia: modular (`claude/industry-art-v40-final-mrx6ve`, base), optimizada (`ccr-01f9f92a-e2haoe`, queda en `industry-art/`), 1.6.x (`ccr-7913d667-v3va8u`, solo historia) y las ramas de documentos de Eón y portafolio | Completado |
| 1.1 | 21 | `tools/pulido.py` + `tools/pulido/`: rendimiento de la optimizada sobre el código modular (franquicias, catálogo por páginas, guardado en Worker, diccionarios FR/PT diferidos), 221 temas, autoguardado cada 3 meses, informe de errores, búsquedas sin tildes, web PWA. Ambiente Aventura (`src/mod/z_ofi3.js`). `tools/armar.sh` arma las dos ediciones. CSP corregida (`worker-src 'self' blob:`, `manifest-src 'self'`). Llaves nuevas | Completado |
| 1.2 | 22 | Oficina «Arcade» predeterminada (`src/mod/z_ofi4.js`): muros de bloque, contorno oscuro, marcador enmarcado, antesalas de los 4 departamentos con el personal real tras pasillos cortos, lupa. Ganchos en `z_ofi2.js`: `oxBordesTD`, `oxSKExtra`, `oxSKCapa`, `oxSKHud`, `OXS.lejos` | Completado |
| 1.3 | 23 | `src/mod/z_vida2.js` (15 acciones de vida comercial: videojuegos, música, cine, teatro, libros), guía «siguiente paso» (`oxARPaso`, se oculta en Personalizar), 18 diseños nuevos de personalización al final de cada lista | Completado |
| 1.4 | 24 | `src/mod/z_vida3.js`: certificación de plataforma, 5 acciones de series, métricas de jugadores en la ficha de videojuegos; la vista alejada cabe en el teléfono | Completado |

## Documentos
- `docs/PLAN-POR-FASES.md` (nuevo, con estados), `docs/ESTADO-Y-VALORACION-2026-12-22.md` (nuevo: estado, valoración, simulación de 4 escenarios, plan de lanzamiento y fases 4–9).
- Actualizados: `docs/RELEVO.md` (encabezado vigente), `BITACORA.md` (rondas 1.1–1.4 con huellas), `docs/BIBLIA.md` (§ 9b), `docs/DERECHOS_DE_AUTOR.md` (huellas de depósito de la 1.3), `docs/PATENTES.md` (oficina Arcade).
- Sin tocar desde la 1.0: `docs/RECLAMO_DE_DERECHOS.md`, `docs/MERCADO_Y_FUTURO.md` (la simulación nueva está en el documento de estado).
- Skill `industry-art` en `.claude/skills/` y `.agents/skills/` de este repositorio, más `AGENTS.md` y `CLAUDE.md`. Copia resumida de la skill en los otros 10 repositorios (rama `claude/determined-sagan-6nvnny` de cada uno).

## Android
- Paquetes: Original `com.onezero.industryart`, Estudio `com.onezero.industryart.estudio`. Última entrega: 1.4 (versionCode 24). El próximo debe ser 25 o más.
- Llaves `industryart` e `industryart-estudio` (RSA 4096, CN=OneZero, O=Infinite Tree). **No están en el repositorio**; se entregaron al autor con su contraseña. Certificados SHA-256: Original `eb166b5f49f9b16885c6426e47c52bca50674d2808f8fdc2670bb352a100947a`, Estudio `6852324d31316d7b6e10061dbbb06a49af1732d45feead57b25d9621bfdf42ee`.
- Armado: `tools/android.sh` con build-tools 34, plataforma android-36 y bundletool 1.17.2 (se descargan de dl.google.com y GitHub; no están en el repositorio).

## Cómo se probó (y qué no)
- Solo pruebas rápidas en Chromium (partidas cortas de bots, oficina, ambientes, acciones nuevas, personalizar), sin errores. Firmas y HTML dentro de cada APK verificados.
- **No se hizo:** prueba en teléfono real, batería completa (`tools/monkey.js` en 4 idiomas, partidas de siglos), carga de partidas de la 1.0 en la 1.4. No se ejecutaron en las pruebas: acción `acceso`, `festcine`, `completa`, `cert`, `reunion`.

## Para que la IA central verifique o complete
1. Batería completa de pruebas y prueba en teléfono real (fase 4).
2. `.github/workflows/ios.yml` aún apunta a `industry-art/index.html` (línea vieja): apuntarlo a `dist/INDUSTRY_ART.html`.
3. `dist/` guarda HTML, APK y AAB de la 1.4; `industry-art/` es la línea optimizada vieja, solo como historia (se puede archivar).
4. Decidir con el autor si el repositorio pasa a privado.
5. Fases 5–9 del plan (tutorial jugable, Steam/Electron y demo, tiendas y legal, marketing con BIG Festival el 15‑ene‑2027, prueba final).
6. Abrir PR de `claude/determined-sagan-6nvnny` a `main` cuando la IA central lo apruebe.
