// Mando (gamepad) en la oficina: palanca o cruceta para caminar, A para usar el ambón o la puerta cercana,
// B para cerrar la pantalla abierta y Start para pasar la semana. Sin red: usa la API de mandos del navegador.
const OXPAD = { b: [], ok: 0 };
function oxPad() {
  if (!navigator.getGamepads) return;
  let g = null;
  try {
    g = [...navigator.getGamepads()].find(Boolean);
  } catch (e) {
    return;
  }
  if (!g) return;
  if (!OXPAD.ok) {
    OXPAD.ok = 1;
    toast(oxT("Mando conectado: palanca para caminar, A usar, B cerrar, Start semana", "Controller connected: stick to walk, A use, B close, Start week", "Manette connectée : stick pour marcher, A utiliser, B fermer, Start semaine", "Controle conectado: alavanca para andar, A usar, B fechar, Start semana"));
  }
  const bt = (i) => !!(g.buttons[i] && g.buttons[i].pressed),
    nuevo = (i) => bt(i) && !OXPAD.b[i],
    hoja = typeof hojaAbierta == "function" && hojaAbierta(),
    R = OXS.room;
  let ux = g.axes[0] || 0,
    uy = g.axes[1] || 0;
  if (bt(14)) ux = -1;
  if (bt(15)) ux = 1;
  if (bt(12)) uy = -1;
  if (bt(13)) uy = 1;
  const m = Math.min(1, Math.hypot(ux, uy)),
    esPad = OXS.joy && OXS.joy.id == "pad";
  if (!hoja && R && OXS.modo == "sala" && document.getElementById("pxc")) {
    if (m > 0.25) {
      if (R.td) OXS.joy = Object.assign(esPad ? OXS.joy : { id: "pad", x0: NaN, y0: NaN, mov: 1 }, { ux: ux / m, uy: uy / m, m });
      else if (!OXS.ruta.length) {
        const dx = Math.abs(ux) > Math.abs(uy) ? Math.sign(ux) : 0,
          dy = dx ? 0 : Math.sign(uy),
          i = Math.floor(OXS.px) + dx,
          j = Math.floor(OXS.py) + dy;
        if (oxLibre(R, i, j)) OXS.ruta = [[i, j]];
      }
    } else if (esPad) OXS.joy = null;
    if (nuevo(0)) {
      const st = oxCerca();
      if (st) oxVe(st);
    }
    if (nuevo(9)) act("adv", 1);
  } else if (esPad) OXS.joy = null;
  if (hoja && nuevo(1)) cx();
  OXPAD.b = g.buttons.map((b) => b.pressed);
}
const oxMueve2 = oxMueve;
oxMueve = function (dt) {
  try {
    oxPad();
  } catch (e) {}
  oxMueve2(dt);
};
