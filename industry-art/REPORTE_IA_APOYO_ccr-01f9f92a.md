# Reporte de cierre — IA de apoyo (sesión `ccr-01f9f92a-e2haoe`)

Para la IA central de Industry Art: aquí está todo lo que hizo esta IA de apoyo, para verificarlo y completar lo que falte. Cierre: 30 de diciembre de 2026. No queda trabajo a medias en el código: lo que no se terminó está en la tabla de pendientes.

## 1. Dónde está

- **Repositorio:** `juanfeliperico369-stack/UnoCero`, rama `ccr-01f9f92a-e2haoe` (último commit antes de este reporte: `53dec25`).
- **Juego:** `industry-art/index.html`. Lo genera `industry-art/build/pulido_1_0.py` a partir de la 1.6.6 (`git show 67016ed:industry-art/index.html`).
- **Web:** <https://juanfeliperico369-stack.github.io/UnoCero/> (rama `gh-pages`, que es una copia de `industry-art/web/` con `og:image` y `og:url` absolutos).
- **Android:** paquete `com.onezero.industryart`, versionCode 21, versionName 1.0. Empaquetador: `industry-art/android/empaquetar.py`.
- **Clave de Android:** creada el 17/12/2026, SHA-256 `4B:BB:E3:83:EF:05:76:E3:33:15:9D:F3:C9:01:27:8D:1E:6A:CF:2B:DE:69:96:04:D6:18:3B:0C:EC:A0:2E:D2`. La tiene el titular (`industry-art-clave.zip`). **No está en el repositorio.** La del 3/11 se perdió.
- **iPhone:** `industry-art/ios/` y `.github/workflows/ios.yml`. Pausado por pedido del titular.
- **Documentos:** `industry-art/docs/` (biblia, relevo, derechos de autor, reclamo de derechos, patentes, mercado y lanzamiento).

## 2. Qué se hizo (por orden)

1. **Crasheo del catálogo de streaming:** las listas van por páginas y tienen buscador (antes, 5000 títulos eran 53 000 nodos).
2. **Rendimiento:**
   - `frList` pasó de cuadrática a lineal, con un índice de franquicias al pintar.
   - Gzip y checksum del guardado en un Web Worker.
   - Diccionarios FR/PT diferidos.
   - Datos del edificio animado en caché.
   - Resultado: Negocios 1010 → 27 ms; semana simulada 52 → 31 ms.
3. **Versión 1.0** ("Edición 1.0" en la portada; la versión interna de las partidas no cambió, `VER = 40`).
4. **Funciones nuevas:**
   - Autoguardado cada 3 meses, que espera a que se pinte la semana nueva y avisa si guardar ya tarda.
   - La bóveda avisa de los lugares libres.
   - Informe de errores en Ajustes.
   - Búsquedas sin tildes.
5. **Web:** instalable (manifest y service worker), funciona sin conexión, favicon, Open Graph y almacenamiento persistente.
6. **221 temas nuevos** (705 en total, 16 grupos nuevos) en 4 idiomas, con etiqueta de juego, épocas y filtros de ficción y de obra infantil (`build/temas_1_0.js`).
7. **Oficina:**
   - Motor traído de la rama alterna (`build/oficina/ofi_motor.js`, `ofi_cenital.js`).
   - Ambiente "Aventura" estilo mazmorra en píxeles (`ofi_aventura.js`): penumbra, braseros según la época, ambones, puertas doradas y anillo bajo el personaje.
   - Ambientes Clásico, Noche y Neón; suelos y paredes de piedra.
8. **App iOS:** proyecto XcodeGen con WKWebView y el mismo puente que Android; CI con simulador. Se compiló una vez en verde (4/11).
9. **Documentos** traídos de la rama alterna y corregidos para esta versión. La sección 6 de `DERECHOS_DE_AUTOR.md` tiene las huellas SHA-256 de la entrega del 17/12.
10. **Seguridad:**
    - Los nombres de partidas importadas y de la sala LAN se limpian de `<` y `>` (`limpiaNom9`).
    - Se escaparon `S.pn` (pantallas de los medios) y `mio.n`/`S.sn` (Periódico).
    - Meta CSP en `<head>`.
    - Prueba de ataque: 21 984 nombres inyectados, 0 ejecuciones.
    - App Android revisada: WebViewAssetLoader, acceso a archivos apagado y enlaces externos abiertos fuera de la app.

## 3. Pendientes (para la IA central)

| Pedido | Estado |
|---|---|
| Segunda edición (otra firma, mismas partidas, mejoras propias) | No completado |
| Videojuegos y música más profundos (traer la "vida comercial" de la rama alterna) | No completado |
| Personajes prestados y herramientas de idiomas de la rama alterna | No completado |
| Skills y plugins compartidos para otras IAs | No completado |
| Huellas SHA-256 de la entrega versionCode 21 en `DERECHOS_DE_AUTOR.md` (solo están las del 20) | No completado |
| iPhone: la `.ipa` con la oficina no se bajó (la compilación quedó en curso cuando se pausó) | Pausado |
| Prueba en un teléfono real | No completado (la hace el titular) |
| Resumir el historial de obras antiguas para que las partidas largas pesen menos | No completado (decisión de diseño del titular) |

## 4. Cómo verificar rápido

```bash
cd industry-art/build
python3 pulido_1_0.py base-1.6.6.html ../index.html ../web       # debe reproducir index.html byte a byte
cd pruebas && node tofi.js ../../index.html                      # oficina: TODO OK
QA=$PWD/qa_bot_r.js node fuzz_w.js ../../index.html f.txt 2005 2010   # 0 errores
```

## 5. Memoria de la sesión (contexto para quien retome)

- **Hay dos líneas del juego.** La definitiva es esta (1.6.6 → 1.0). La rama `claude/industry-art-v40-final-mrx6ve` se publicó por error; de ella solo se trajeron la oficina y los documentos.
- **No editar `index.html` a mano.** Cada cambio es un `rep()` exacto en `pulido_1_0.py`, o un `.js` que el script inserta. Si el código base cambia, el script falla.
- **Diccionarios FR/PT:** se capturan del build con Chromium (`capturar_dic.js`). Un texto nuevo en esos idiomas debe escribirse en `DIC_FR`/`DIC_PT` antes de `aplicarCfg()` o usar `L4()`.
- **Textos nuevos de la interfaz:** usar `L4(es, en, fr, pt)` o `oxT(...)`.
- **Envoltorios de `pg`:** el orden importa. El de pulido (índice de franquicias) es el más externo; la oficina va antes.
- **Rutas por idioma o país:** no aplica. El juego es un solo archivo y no usa servidores.
- **Preferencias del titular:**
  - Respuestas en español, breves y sin capturas innecesarias.
  - Versiones completas, nunca demo.
  - Diseño original: las referencias inspiran, no se copian.
  - Divertido, intuitivo y profundo.
  - Pruebas largas solo cuando él las pida o antes de publicar.
  - Nada de "pruebas" en los nombres de las entregas.
  - Actualizar el relevo y una tabla de estados (Completado / En proceso / No completado) en cada entrega.
- **Clave:** el entorno se reinicia y la clave nunca va al repo. Pídela al titular para firmar. Para Play, la firma de apps de Play permite restablecer la clave de subida.
