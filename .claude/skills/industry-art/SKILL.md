---
name: industry-art
description: Trabajar en INDUSTRY ART (simulador de estudio creativo 1700-2300, repositorio UnoCero) - armar las dos ediciones, módulos de src/mod, oficina en píxeles, APK firmadas y reglas del autor. Úsala antes de tocar el juego.
---
# INDUSTRY ART

1. Lee `docs/PLAN-POR-FASES.md` (qué sigue y su estado) y `docs/RELEVO.md` (cómo está hecho).
2. El juego: `src/base.html` + `src/mod/*.js|*.css` (orden alfabético, mismo ámbito: nombres con sufijo propio, nunca repetir `const` ni `ACT[...]`).
3. Armar todo: `tools/armar.sh` → `dist/INDUSTRY_ART.html`, `dist/INDUSTRY_ART_Estudio.html`, `dist/web/`, `dist/web-estudio/`.
4. Prueba rápida (siempre): `node tools/run.js 'await BOT.correr({y0:1985,y1:1990}); irA(0,0); return yr()'` sin errores. Pruebas largas (`tools/monkey.js`, partidas de siglos) solo si el autor lo pide o antes del cierre.
5. Android: `tools/android.sh` con `APPID`, `KSALIAS`, `VC` (sube siempre), `KSPASS`. Las llaves nunca van al repositorio.
6. Reglas del autor: versiones completas y profesionales; diseño original (inspiración, nunca copia de arte, nombres o niveles ajenos); divertido, intuitivo y profundo; trabajo quirúrgico; al terminar marca estados en el plan y actualiza el relevo.
