// Bastión: tu oficina como la sala de un juego de mazmorras en píxeles, mezclada con la oficina de un simulador de estudio.
// - Cámara cercana que sigue a tu personaje (Personalizar › Cámara: toda la sala, cerca o muy cerca).
// - Muros gruesos de bloques alrededor de toda la sala, con el vacío oscuro afuera y estandartes de tu estudio.
// - Contorno oscuro y sombra en los muebles y las personas, como en los juegos de acción en píxeles.
// - Tu gente trabaja en sus mesas: cuando están en racha arden en llamas y sueltan burbujas de +puntos.
// Los cuartos de los departamentos (vista isométrica) siguen detrás de las cuatro puertas, fuera de la oficina.
// Va después de ofi_aventura.js. Solo se activa con los ambientes de mazmorra (todos menos «Clásico»), salvo la cámara.
const OXZM = [
  [["Toda la sala", "Whole room", "Toute la salle", "Sala inteira"], 0],
  [["Cerca", "Close", "Proche", "Perto"], 12],
  [["Muy cerca", "Very close", "Très proche", "Muito perto"], 9],
];
// La sala Bastión y la Arcade no se dibujan a la vez
const oxBT = () => oxSK() && !(typeof oxAR == "function" && oxAR());
const oxZm = () => {
  const z = ofx().zm;
  return z == null ? 1 : (z | 0) % OXZM.length;
};
// Escala de la cámara: con «cerca» se ven unas 12 baldosas en el lado corto de la pantalla
function oxZoomK(cw, ch, wW, wH, prev) {
  const fit = Math.max(prev ? 1 : 2, Math.floor(Math.min(cw / wW, ch / wH)));
  const n = OXZM[oxZm()][1];
  if (prev || !n) return fit;
  const k = Math.min(cw / (n * OXT), ch / (n * 0.62 * OXT));
  return Math.max(fit, Math.round(k * 4) / 4);
}

// ---------- Muros gruesos de bloques ----------
function oxBTFondo(c, R, ox, oy) {
  const T = OXT,
    WH = OXWH,
    N = R.N,
    M = R.M,
    rm = oxRm("ofi"),
    pa = OXPA[rm.pa % OXPA.length][1],
    base = oxSh(pa, -0.6),
    hi = oxSh(pa, -0.38),
    lo = oxSh(pa, -0.78),
    r = (x, y, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x + ox), Math.round(y + oy), Math.round(w), Math.round(h));
    },
    // Remate de muro visto desde arriba: bloques de 8 px con luz arriba y sombra abajo
    blq = (x0, y0, x1, y1) => {
      if (x1 <= x0 || y1 <= y0) return;
      r(x0, y0, x1 - x0, y1 - y0, base);
      for (let y = Math.floor(y0 / 8) * 8, f = 0; y < y1; y += 8, f++)
        for (let x = Math.floor(x0 / 8) * 8 + (f & 1 ? 4 : 0) - 8; x < x1; x += 8) {
          const a = Math.max(x, x0),
            b = Math.min(x + 8, x1),
            ya = Math.max(y, y0),
            yb = Math.min(y + 8, y1);
          if (b <= a || yb <= ya) continue;
          if (y >= y0) r(a, ya, b - a, 1, hi);
          if (y + 7 < y1) r(a, y + 7, b - a, 1, lo);
          if (x >= x0) r(x, ya, 1, yb - ya, lo);
          if ((oxH32("bt" + x + ":" + y) & 15) == 0) r(a + 3, ya + 3, 2, 1, hi);
        }
    };
  // Arriba (sobre la pared del fondo), dejando el hueco de la puerta norte
  blq(-24, -WH - 24, 6 * T - 2, -WH - 8);
  blq(9 * T + 2, -WH - 24, N * T + 24, -WH - 8);
  // Costados, dejando las puertas de Talentos y Negocios
  blq(-24, -WH - 8, -8, 4 * T - 6);
  blq(-24, 7 * T + 6, -8, M * T + 16);
  blq(N * T + 8, -WH - 8, N * T + 24, 4 * T - 6);
  blq(N * T + 8, 7 * T + 6, N * T + 24, M * T + 16);
  // Abajo: remate grueso y la cara del muro que mira hacia ti
  blq(-24, M * T, 6 * T - 6, M * T + 16);
  blq(9 * T + 6, M * T, N * T + 24, M * T + 16);
  [
    [-24, 6 * T - 6],
    [9 * T + 6, N * T + 24],
  ].forEach(([a, b]) => {
    r(a, M * T + 16, b - a, 10, oxSh(pa, -0.42));
    for (let y = M * T + 16, f = 0; y < M * T + 26; y += 5, f++) {
      r(a, y + 4, b - a, 1, oxSh(pa, -0.58));
      for (let x = a + (f & 1 ? 5 : 0); x < b; x += 10) r(x, y, 1, 4, oxSh(pa, -0.58));
    }
    r(a, M * T + 25, b - a, 1, "#05060a");
  });
  // Borde exterior para que el muro se despegue del vacío
  r(-25, -WH - 25, N * T + 50, 1, "#05060a");
  r(-25, -WH - 25, 1, M * T + WH + 51, "#05060a");
  r(N * T + 24, -WH - 25, 1, M * T + WH + 51, "#05060a");
  // Estandartes de tu estudio en los pilares dorados de la puerta norte
  const col = OXSA.ofi[1];
  [6 * T - 10, 9 * T + 3].forEach((x) => {
    r(x, -WH - 8, 7, 1, "#2b2d33");
    r(x, -WH - 7, 7, 15, oxSh(col, -0.25));
    r(x + 1, -WH - 7, 5, 13, col);
    r(x, -WH + 8, 2, 2, oxSh(col, -0.25));
    r(x + 5, -WH + 8, 2, 2, oxSh(col, -0.25));
    r(x + 2, -WH - 3, 3, 3, "#ffd34d");
    r(x + 3, -WH - 4, 1, 5, "#ffd34d");
  });
}
const oxFondoTD1 = oxFondoTD;
oxFondoTD = function (c, R, ox, oy) {
  oxFondoTD1(c, R, ox, oy);
  if (oxBT()) oxBTFondo(c, R, ox, oy);
};

// ---------- Capa de muebles y personas con contorno ----------
function oxCapaE(c0, LW, LH) {
  if (!oxBT()) return c0;
  const E = OXS.capE || (OXS.capE = document.createElement("canvas"));
  if (E.width != LW || E.height != LH) {
    E.width = LW;
    E.height = LH;
  }
  const e = E.getContext("2d");
  e.clearRect(0, 0, LW, LH);
  OXS.capB = c0;
  return e;
}
function oxCapaFin(c0, e) {
  const E = e.canvas,
    W = E.width,
    H = E.height,
    O = OXS.capO || (OXS.capO = document.createElement("canvas"));
  if (O.width != W || O.height != H) {
    O.width = W;
    O.height = H;
  }
  const o = O.getContext("2d");
  o.globalCompositeOperation = "source-over";
  o.clearRect(0, 0, W, H);
  [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ].forEach((d) => o.drawImage(E, d[0], d[1]));
  o.globalCompositeOperation = "source-in";
  o.fillStyle = "#0b0d16";
  o.fillRect(0, 0, W, H);
  o.globalCompositeOperation = "source-over";
  c0.globalAlpha = 0.88;
  c0.drawImage(O, 0, 0);
  c0.globalAlpha = 1;
  c0.drawImage(E, 0, 0);
  OXS.capB = null;
}

// ---------- Tu gente: sombra, rachas de fuego y burbujas de puntos ----------
function oxEnProd() {
  return S.pj.some((p) => p.st == 0 && p.pw);
}
function oxRacha(g, t) {
  if (!oxEnProd()) return false;
  return (oxH32("racha" + (g.sem || 0) + "|" + Math.floor(t / 6500 + (g.sem || 0) * 0.37)) & 3) == 0;
}
function oxBTGente(c, sx, sy, g, t) {
  if (!oxBT()) return;
  const b = OXS.capB;
  if (b) {
    b.globalAlpha = 0.35;
    b.fillStyle = "#000";
    b.beginPath();
    b.ellipse(sx + 0.5, sy + 1, 5, 2, 0, 0, Math.PI * 2);
    b.fill();
    b.globalAlpha = 1;
  }
  if (!oxRacha(g, t)) return;
  // Llamas detrás de la persona en racha
  const s = (g.sem || 0) * 1.7,
    R = (x, y, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };
  for (let i = -7; i <= 7; i++) {
    const h = Math.max(0, Math.round(18 + 6 * Math.sin(t / 85 + i * 1.3 + s) + 3 * Math.sin(t / 41 + i * 2.1) - Math.abs(i) * 1.9));
    if (!h) continue;
    R(sx + i, sy - 3 - h, 1, h, "#d8361b");
    if (h > 4) R(sx + i, sy - 3 - h + 3, 1, h - 3, "#ff8a1a");
    if (h > 10 && Math.abs(i) < 5) R(sx + i, sy - 3 - h + 8, 1, h - 8, "#ffd34d");
  }
  const p = (t / 700 + s) % 1;
  R(sx - 3 + Math.round(Math.sin(p * 9 + s) * 4), sy - 24 - p * 10, 1, 1, "#fff2a8");
}

// ---------- Botón de cámara y burbujas de la semana ----------
const OXBTP = [
  ["💡", "#ffd34d"],
  ["⚙", "#7fd1ff"],
  ["🎨", "#ff9fb3"],
  ["♪", "#c6a0ff"],
  ["✦", "#7cf29a"],
];
function oxBTUI(v, dpr, W2, H2, t, anc) {
  const u = dpr;
  // Burbujas de +puntos sobre tu gente cuando avanza la semana con producciones en marcha
  if (OXS.btT != S.t) {
    const nueva = OXS.btT != null;
    OXS.btT = S.t;
    const g = anc.gente || [];
    if (nueva && g.length && oxEnProd() && oxBT()) {
      const n = Math.min(3, g.length);
      for (let i = 0; i < n; i++) {
        const a = g[Math.floor(Math.random() * g.length)],
          q = OXBTP[Math.floor(Math.random() * OXBTP.length)];
        OXS.bur.push({ x: a[0] + (i - 1) * 6, y: a[1] - 2, txt: q[0] + " +" + (1 + Math.floor(Math.random() * 6)), col: q[1], t0: t + i * 260 });
      }
    }
  }
  // Botón de cámara: abajo a la izquierda (encima del joystick en pantalla completa)
  const r = (OXS.full ? 17 : 13) * u,
    x = 14 * u + r,
    y = OXS.full ? H2 - 16 * u - 72 * u - 16 * u - r : H2 - 14 * u - r;
  v.beginPath();
  v.arc(x, y, r, 0, Math.PI * 2);
  v.fillStyle = "rgba(10,14,24,.72)";
  v.fill();
  v.lineWidth = 2 * u;
  v.strokeStyle = "rgba(255,255,255,.55)";
  v.stroke();
  v.beginPath();
  v.arc(x - r * 0.12, y - r * 0.12, r * 0.38, 0, Math.PI * 2);
  v.strokeStyle = "#ffffff";
  v.lineWidth = 2 * u;
  v.stroke();
  v.beginPath();
  v.moveTo(x + r * 0.16, y + r * 0.16);
  v.lineTo(x + r * 0.5, y + r * 0.5);
  v.stroke();
  const z = oxZm();
  v.fillStyle = "#ffffff";
  v.font = "800 " + Math.round(7.5 * u) + "px system-ui, sans-serif";
  v.textAlign = "center";
  v.textBaseline = "middle";
  v.fillText(z == 0 ? "−" : z == 1 ? "+" : "++", x - r * 0.12, y - r * 0.1);
  v.textAlign = "left";
  OXS.ui.push({
    x,
    y,
    r: r * 1.2,
    f: () => {
      const o = ofx();
      o.zm = (z + 1) % OXZM.length;
      OXS.cam = null;
      toast(oxT("Cámara", "Camera", "Caméra", "Câmera") + ": " + oxN(OXZM[o.zm][0]));
    },
  });
}

// ---------- Personalizar: cámara ----------
const oxCfgH1 = oxCfgH;
oxCfgH = function () {
  const h = oxCfgH1(),
    t = (e, n, f, p) => `<span translate="no">${oxT(e, n, f, p)}</span>`,
    z = oxZm(),
    chips = OXZM.map((x, i) => `<button class="ch${z == i ? " on" : ""}" data-a="oxset" data-v="zm|${i}" aria-pressed="${z == i ? "true" : "false"}">${t(...x[0])}</button>`).join(""),
    bloque = `<label class="m">${t("Cámara de tu oficina", "Office camera", "Caméra du bureau", "Câmera do escritório")}</label><div class="chips">${chips}</div>`;
  return h.replace('<canvas id="oxprev" class="oxprev"></canvas>', '<canvas id="oxprev" class="oxprev"></canvas>' + bloque);
};
