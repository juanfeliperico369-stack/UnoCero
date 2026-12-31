# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · Industry Art

- **Empieza por:** `industry-art/docs/PLAN.md` (pedidos y estado), `industry-art/docs/PLAN-DE-10-FASES.md` (lo que sigue), `industry-art/docs/RELEVO.md` (con el prompt de relevo) y `industry-art/docs/BIBLIA.md`.
- **Skill del proyecto:** `.agents/skills/industry-art/SKILL.md` (Codex, Antigravity, Gemini CLI y Cursor la cargan de `.agents/skills/`; Claude Code de `.claude/skills/`). Para otra IA: pega el contenido del SKILL.md en sus instrucciones.
- **Skills y plugins del ecosistema** (Hallmark, Modern Web Guidance, find-skills, HyperFrames y las skills de Motor City): con el repositorio `motorcity` al lado, `node ../motorcity/motor.mjs skills --integrar --agente <claude-code|codex|antigravity|gemini-cli|cursor>`.
- **Base única:** la 1.0 definitiva del autor (`industry-art/definitiva-1.0/`). No uses la línea modular `src/` de otras ramas (1.1 a 1.5) ni publiques desde ellas.
- **Rama de trabajo:** `ccr-01f9f92a-e2haoe` (4.1.0; contiene la 4.0.1 de `claude/eager-cerf-k4d4w0`). Nadie sube a `main` sin PR.
- **Reglas:** un solo HTML sin red; no editar `index.html` a mano (se arma con `industry-art/build/pulido_1_0.py`; planes Normal y Completo); no romper el guardado; nunca subir llaves; español de Colombia para todo público.
