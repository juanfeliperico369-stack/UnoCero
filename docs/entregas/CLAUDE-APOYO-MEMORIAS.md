# Memorias de la IA de apoyo (Claude) · INDUSTRY ART

Esta sesión no guardó memorias automáticas: no hay archivos de memoria. Esto es lo que aprendí y decidí, escrito para quien siga. Sin datos personales ni secretos.

## Lo que pide el autor (cómo trabajar)
- Versiones profesionales y completas, nunca demos a medias.
- Diseño original: inspirarse en referencias (aquí: mazmorra en píxeles vista desde arriba y simulador de estudio isométrico), nunca copiar arte, nombres ni niveles.
- Que el juego sea divertido, atractivo, intuitivo y profundo; nicho, pero más accesible para quien empieza.
- Trabajo quirúrgico: poco texto en el chat, casi sin capturas, pruebas rápidas; pruebas largas solo cuando el autor lo pida o al cierre.
- Plan por fases flexible con estados (Completado, En proceso, Pendiente, No completado); actualizar el relevo y la bitácora siempre.
- Compartir skills con los otros repositorios, con instrucciones por IA.
- Al final de cada ronda: APK y link web.

## Decisiones tomadas
- La línea modular (`src/base.html` + `src/mod/`) es la fuente; las mejoras de la línea optimizada se aplican con reemplazos exactos en `tools/pulido.py` (falla si el texto esperado no aparece).
- Paquete `com.onezero.industryart` (continuidad con la línea publicada) y Estudio `.estudio`. Las llaves viven fuera del repositorio y se le entregan solo al autor.
- La oficina Arcade es el ambiente predeterminado solo si el jugador no eligió otro (`ofx().amb == null`).
- Listas de personalización: solo se agrega al final, porque las partidas guardan índices.
- Acciones nuevas de vida comercial: en módulos aparte (`z_vida2.js`, `z_vida3.js`) con `VC.push`, en 4 idiomas con `tx4`.
- Las métricas de jugadores son solo informativas: no llaman a `R()` para no cambiar la partida.

## Trampas encontradas
- Todos los módulos comparten ámbito: un `const` repetido rompe el juego entero. Usar sufijos propios (`ar`, `vc`, `ox`).
- `build.py` borra las líneas que empiezan por `// `: no empezar así una línea dentro de una cadena.
- La CSP bloqueaba el Worker del guardado y la PWA: ya corregida.
- La línea modular no tenía `regENL`; se usa `E40L`.
- GitHub Pages tarda 1–3 minutos en servir la versión nueva; verificar con `VERN` en el HTML en vivo.
- En la oficina, `oxPill` acepta "c", "r" o cualquier otro valor como izquierda.

## Ideas que quedaron para después
- Tutorial jugable dentro de la oficina; metas de largo plazo (rivales que reaccionan, crisis por era, legado).
- Versión Steam con Electron, logros y nube; demo con partida transferible.
- Séptimo medio «Moda» como expansión.
