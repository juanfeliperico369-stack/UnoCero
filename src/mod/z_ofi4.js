// ===== Ambiente «Arcade» (predeterminado): tu oficina como una cámara de un juego de acción en píxeles =====
// Muros de bloque en los cuatro lados, contorno oscuro en muebles y personas, marcador enmarcado y, tras cada
// puerta, un pasillo corto que llega a la antesala del departamento con su gente trabajando. Alejar la cámara
// (botón de lupa) muestra la oficina entera con las cuatro antesalas. Los cuartos isométricos siguen detrás.
OXAMB.push([["Arcade", "Arcade", "Arcade", "Arcade"], 0.34, null]);
const OXAR = OXAMB.length - 1;
const ofx0ar = ofx;
ofx = function () {
  const o = ofx0ar();
  if (o.amb == null) o.amb = OXAR;
  return o;
};
const oxAR = () => typeof S != "undefined" && S && oxAmb() == OXAR;
const OXARC = "#15121d";

// Geometría de las antesalas (en píxeles del mundo, T = 16): [departamento, x0, y0, ancho, alto, lado abierto]
function oxARGeo(R) {
  const T = OXT,
    N = R.N * T,
    M = R.M * T,
    WH = OXWH;
  return {
    cre: { k: "cre", x: 3 * T, y: -WH - 6 - 2 * T - 5 * T, w: 9 * T, h: 5 * T, ab: "S", pas: [6 * T, -WH - 6 - 2 * T, 3 * T, 2 * T] },
    tal: { k: "tal", x: -8 - 2 * T - 6 * T, y: T, w: 6 * T, h: 8 * T, ab: "E", pas: [-8 - 2 * T, 4 * T, 2 * T, 3 * T] },
    neg: { k: "neg", x: N + 8 + 2 * T, y: T, w: 6 * T, h: 8 * T, ab: "W", pas: [N + 8, 4 * T, 2 * T, 3 * T] },
    mun: { k: "mun", x: 3 * T, y: M + 16 + 2 * T, w: 9 * T, h: 5 * T, ab: "N", pas: [6 * T, M + 16, 3 * T, 2 * T] },
  };
}
function oxBordesTD(R) {
  const T = OXT;
  if (!oxAR()) return [-34, R.N * T + 34, -OXWH - 40, R.M * T + 34];
  const G = oxARGeo(R);
  return [G.tal.x - 12, G.neg.x + G.neg.w + 12, G.cre.y - 24, G.mun.y + G.mun.h + 14];
}

// Fondo: muros de bloque en los lados, pasillos y antesalas (va en la caché del fondo)
const oxFondoTD0ar = oxFondoTD;
oxFondoTD = function (c, R, ox, oy) {
  oxFondoTD0ar(c, R, ox, oy);
  if (!oxAR()) return;
  const T = OXT,
    WH = OXWH,
    N = R.N * T,
    M = R.M * T,
    pa = OXPA[oxRm("ofi").pa % OXPA.length][1],
    cap = oxSh(pa, -0.55),
    capL = oxSh(pa, -0.25),
    capO = oxSh(pa, -0.75),
    r = (x, y, w, h, col, al) => {
      if (al != null) c.globalAlpha = al;
      c.fillStyle = col;
      c.fillRect(Math.round(x + ox), Math.round(y + oy), Math.round(w), Math.round(h));
      if (al != null) c.globalAlpha = 1;
    },
    W = c.canvas.width,
    H = c.canvas.height;
  // Todo lo que queda fuera de la oficina vuelve a la oscuridad
  r(-ox, -oy, W, -WH - 6 + oy, "#0a0d14");
  r(-ox, -WH - 6, -8 + ox, H, "#0a0d14");
  r(N + 8, -WH - 6, W, H, "#0a0d14");
  r(-8, M + 16, N + 16, H, "#0a0d14");
  // Bloques del remate (vistos desde arriba): sillares con borde claro y junta oscura
  const bloques = (x, y, w, h) => {
    r(x, y, w, h, cap);
    const hor = w >= h,
      L = hor ? w : h;
    for (let q = 0; q < L; q += 8) {
      const bx = hor ? x + q : x,
        by = hor ? y : y + q,
        bw = hor ? Math.min(8, w - q) : w,
        bh = hor ? h : Math.min(8, h - q);
      r(bx, by, bw, 1, capL);
      r(bx, by, 1, bh, capL);
      r(bx + bw - 1, by, 1, bh, capO);
      r(bx, by + bh - 1, bw, 1, capO);
    }
  };
  bloques(-8, -WH - 6, 8, 4 * T + WH + 6);
  bloques(-8, 7 * T, 8, M - 7 * T + 8);
  bloques(N, -WH - 6, 8, 4 * T + WH + 6);
  bloques(N, 7 * T, 8, M - 7 * T + 8);
  bloques(-8, M, 6 * T + 8, 7);
  bloques(9 * T, M, 6 * T + 8, 7);
  bloques(-8, -WH - 6, N + 16, 6);
  r(6 * T, -WH - 6, 3 * T, 6, oxSh(OXPI[oxRm("cre").pi % OXPI.length][1], -0.2));
  // Pasillos y antesalas
  const G = oxARGeo(R);
  Object.values(G).forEach((g) => {
    const PI = OXPI[oxRm(g.k).pi % OXPI.length],
      col = OXSA[g.k][1],
      [px, py, pw, ph] = g.pas,
      pa2 = OXPA[oxRm(g.k).pa % OXPA.length][1],
      c2 = oxSh(pa2, -0.55),
      c2L = oxSh(pa2, -0.25);
    for (let x = px; x < px + pw; x += T) for (let y = py; y < py + ph; y += T) oxBaldosa(c, x + ox, y + oy, Math.floor(x / T) + 60, Math.floor(y / T) + 60, PI);
    for (let x = g.x; x < g.x + g.w; x += T) for (let y = g.y; y < g.y + g.h; y += T) oxBaldosa(c, x + ox, y + oy, Math.floor(x / T) + 80, Math.floor(y / T) + 80, PI);
    // Juntas del suelo, como losas
    for (let x = g.x; x < g.x + g.w; x += T) r(x, g.y, 1, g.h, "#000", 0.12);
    for (let y = g.y; y < g.y + g.h; y += T) r(g.x, y, g.w, 1, "#000", 0.14);
    // Muros del pasillo
    if (pw > ph) {
      r(px - 6, py, 6, ph, c2);
      r(px + pw, py, 6, ph, c2);
      r(px - 1, py, 1, ph, c2L);
      r(px + pw, py, 1, ph, c2L);
    } else {
      r(px, py - 6, pw, 6, c2);
      r(px, py + ph, pw, 6, c2);
      r(px, py - 1, pw, 1, c2L);
      r(px, py + ph, pw, 1, c2L);
    }
    // Pared del fondo de la antesala (cara visible) y remates
    const fh = 14;
    r(g.x - 6, g.y - fh, g.w + 12, fh, pa2);
    for (let yy = g.y - fh + 3; yy < g.y - 2; yy += 4) r(g.x - 6, yy, g.w + 12, 1, oxSh(pa2, -0.15));
    r(g.x - 6, g.y - 3, g.w + 12, 3, oxSh(pa2, -0.4));
    r(g.x - 6, g.y - fh - 6, g.w + 12, 6, c2);
    r(g.x - 6, g.y - fh - 6, g.w + 12, 1, c2L);
    r(g.x - 6, g.y - fh, 6, g.h + fh + 6, c2);
    r(g.x + g.w, g.y - fh, 6, g.h + fh + 6, c2);
    r(g.x - 6, g.y + g.h, g.w + 12, 6, c2);
    r(g.x - 6, g.y + g.h, g.w + 12, 1, c2L);
    // Franja del color del departamento en la pared y letrero
    r(g.x - 6, g.y - fh + 1, g.w + 12, 2, col, 0.85);
    // Abertura hacia el pasillo
    if (g.ab == "S") r(px, g.y + g.h, pw, 6, PI[1]);
    if (g.ab == "N") {
      r(px, g.y - fh - 6, pw, fh + 6, PI[1]);
      r(px, g.y - 2, pw, 2, "#000", 0.2);
    }
    if (g.ab == "E") r(g.x + g.w, py, 6, ph, PI[1]);
    if (g.ab == "W") r(g.x - 6, py, 6, ph, PI[1]);
    // Penumbra suave hacia el fondo de la antesala
    const gr = c.createRadialGradient(g.x + g.w / 2 + ox, g.y + g.h / 2 + oy, 4, g.x + g.w / 2 + ox, g.y + g.h / 2 + oy, Math.max(g.w, g.h) * 0.75);
    gr.addColorStop(0, "rgba(0,0,0,0)");
    gr.addColorStop(1, "rgba(6,8,18,.45)");
    c.fillStyle = gr;
    c.fillRect(g.x - 6 + ox, g.y - 20 + oy, g.w + 12, g.h + 26);
  });
};

// Muebles y gente de las antesalas (se dibujan con el resto, ordenados por profundidad)
function oxARPool(k) {
  const L = oxTrab();
  if (k == "neg") return L.filter((z) => z.r == "stf" && z.sr >= 3);
  if (k == "cre") return L.filter((z) => z.r != "stf" || z.sr <= 2);
  if (k == "tal") return L.filter((z) => z.r == "stf" || z.r == 0 || z.r == 6 || z.r == 7);
  return [];
}
function oxARMuebles(R) {
  const T = OXT,
    G = oxARGeo(R),
    tx = (g, a) => g.x / T + a,
    ty = (g, b) => g.y / T + b,
    c = G.cre,
    a = G.tal,
    n = G.neg,
    m = G.mun,
    F = [],
    S2 = [];
  F.push({ k: "mesa", x: tx(c, 0.6), y: ty(c, 1.6), w: 3, d: 0.8, h: 9, maqs: [tx(c, 1.5), tx(c, 2.5), tx(c, 3.5)] });
  F.push({ k: "mesa", x: tx(c, 5.4), y: ty(c, 1.6), w: 3, d: 0.8, h: 9, maqs: [tx(c, 6.3), tx(c, 7.3), tx(c, 8.3)] });
  F.push({ k: "estante", x: tx(c, 3.8), y: ty(c, -0.3), w: 1.4, d: 0.6, h: 20 });
  F.push({ k: "planta", x: tx(c, 0.2), y: ty(c, 4.2), w: 0.5, d: 0.5, h: 4 });
  F.push({ k: "planta", x: tx(c, 8.3), y: ty(c, 4.2), w: 0.5, d: 0.5, h: 4 });
  [1.5, 2.5, 3.5, 6.3, 7.3, 8.3].forEach((x, i) => S2.push(["cre", tx(c, x), ty(c, 1.25), 0, 1, i]));
  F.push({ k: "mesa", x: tx(a, 1.4), y: ty(a, 1.4), w: 3.2, d: 0.8, h: 9, tel: 1, maqs: [tx(a, 2.4), tx(a, 3.6)] });
  F.push({ k: "estante", x: tx(a, 0.3), y: ty(a, -0.3), w: 1.6, d: 0.6, h: 20 });
  F.push({ k: "planta", x: tx(a, 0.2), y: ty(a, 7.3), w: 0.5, d: 0.5, h: 4 });
  [2.4, 3.6].forEach((x, i) => S2.push(["tal", tx(a, x), ty(a, 1.05), 0, 1, i]));
  [1.5, 2.5, 3.5, 4.5].forEach((x, i) => S2.push(["tal", tx(a, x), ty(a, 5.2 + (i & 1) * 0.6), 2, 0, i + 2]));
  F.push({ k: "mesa", x: tx(n, 1.4), y: ty(n, 3.4), w: 3.2, d: 1, h: 9, tel: 1, libro: 1 });
  F.push({ k: "estante", x: tx(n, 4.1), y: ty(n, -0.3), w: 1.6, d: 0.6, h: 20 });
  F.push({ k: "planta", x: tx(n, 5.3), y: ty(n, 7.3), w: 0.5, d: 0.5, h: 4 });
  [2, 3, 4].forEach((x, i) => S2.push(["neg", tx(n, x), ty(n, 3.05), 0, 1, i]));
  [2.5, 3.5].forEach((x, i) => S2.push(["neg", tx(n, x), ty(n, 5.1), 2, 1, i + 3]));
  F.push({ k: "mapa", x: tx(m, 3.6), y: ty(m, 1.6), w: 1.8, d: 0.9, h: 8, glo: 1 });
  F.push({ k: "planta", x: tx(m, 0.3), y: ty(m, 0.4), w: 0.5, d: 0.5, h: 4 });
  F.push({ k: "planta", x: tx(m, 8.2), y: ty(m, 0.4), w: 0.5, d: 0.5, h: 4 });
  return { F, S2 };
}
function oxSKExtra(R) {
  if (!oxAR() || !R || R.k != "ofi" || !R.td) return [];
  const ck = OXS.rk + "|" + OXS.ver;
  if (!OXS.arX || OXS.arK != ck) {
    const T = OXT,
      y = yr(),
      { F, S2 } = oxARMuebles(R),
      pools = { cre: oxARPool("cre"), tal: oxARPool("tal"), neg: oxARPool("neg") },
      usados = { cre: 0, tal: 0, neg: 0 },
      G = oxARGeo(R),
      L = [];
    F.forEach((o) => L.push({ x: o.x, y: o.y + o.d, pinta: (c, CX, CY, t) => oxMuebleTD(c, o, t, Math.round(o.x * T) - CX, Math.round(o.y * T) - CY) }));
    S2.forEach(([k, x, yy, dir, sent, i]) => {
      const z = pools[k][usados[k]++];
      if (!z) return;
      const g = Object.assign({ x, y: yy, dir, sent, tec: sent, baila: 0, sem: i * 3, z }, oxLook(z.n, z.ge, y));
      L.push({
        x,
        y: yy + 0.25,
        hit: z.id != null ? "tl:" + z.id : null,
        poly: (CX, CY) => {
          const sx = Math.round(x * T) - CX,
            sy = Math.round(yy * T) + 4 - CY;
          return [[sx - 5, sy - 20], [sx + 5, sy - 20], [sx + 5, sy - 4], [sx - 5, sy - 4]];
        },
        pinta: (c, CX, CY, t) => oxPer(c, Math.round(x * T) - CX, Math.round(yy * T) + 4 - CY, Object.assign({}, g, { tec: g.tec && (AUTO.on || OXS.trab > 0 || Math.floor(t / 2400 + g.sem) % 3 != 0) }), t),
      });
    });
    // Tocar una antesala te lleva a su puerta (y de ahí al cuarto del departamento)
    Object.values(G).forEach((g) =>
      L.push({
        x: g.x / T,
        y: -99,
        hit: "d" + g.k,
        poly: (CX, CY) => [[g.x - CX, g.y - 14 - CY], [g.x + g.w - CX, g.y - 14 - CY], [g.x + g.w - CX, g.y + g.h - CY], [g.x - CX, g.y + g.h - CY]],
        pinta: () => {},
      }),
    );
    OXS.arX = L;
    OXS.arK = ck;
  }
  return OXS.arX;
}

// Contorno oscuro de una sola pieza alrededor de muebles y personas
function oxSKCapa(c, pintaL, LW, LH) {
  if (!oxAR()) return 0;
  const mk = (k) => {
      const C = OXS[k] || (OXS[k] = document.createElement("canvas"));
      if (C.width != LW || C.height != LH) {
        C.width = LW;
        C.height = LH;
      }
      return C;
    },
    A = mk("arA"),
    B = mk("arB"),
    a = A.getContext("2d"),
    b = B.getContext("2d");
  a.clearRect(0, 0, LW, LH);
  pintaL(a);
  b.globalCompositeOperation = "source-over";
  b.clearRect(0, 0, LW, LH);
  b.drawImage(A, 0, 0);
  b.globalCompositeOperation = "source-in";
  b.fillStyle = OXARC;
  b.fillRect(0, 0, LW, LH);
  b.globalCompositeOperation = "source-over";
  c.drawImage(B, -1, 0);
  c.drawImage(B, 1, 0);
  c.drawImage(B, 0, -1);
  c.drawImage(B, 0, 1);
  c.drawImage(A, 0, 0);
  return 1;
}

// Marcador enmarcado (dinero, producción y fans) y lupa para alejar la cámara
function oxSKHud(v, u, W2, H2) {
  if (!oxAR()) return 0;
  const pr = S.pj.filter((p) => p.st == 0 && p.pw),
    av = pr.length ? pr.reduce((s, p) => s + (1 - (p.pl || 0) / p.pw), 0) / pr.length : 0,
    fans = S.fans || 0,
    filas = [
      ["$", "#e8493f", S.cash > 0 ? Math.min(1, 0.25 + Math.log10(Math.max(1, S.cash)) / 12) : 0.06, fm(S.cash)],
      ["▶", "#9aa3b5", av, pr.length ? pr.length + " · " + Math.round(av * 100) + "%" : oxT("Sin producciones", "No productions", "Aucune production", "Sem produções")],
      ["♥", "#3f8cff", Math.min(1, Math.log10(fans + 1) / 7), nfc(fans)],
    ],
    rh = 12 * u,
    gap = 3 * u,
    pw = Math.min(138 * u, W2 * 0.4),
    x0 = 9 * u,
    y0 = 9 * u,
    bw = pw + 12 * u,
    bh = filas.length * (rh + gap) - gap + 12 * u;
  // Marco de madera con borde claro
  v.fillStyle = "#3b2716";
  v.fillRect(x0 - 6 * u, y0 - 6 * u, bw, bh);
  v.fillStyle = "#d9b47c";
  v.fillRect(x0 - 6 * u, y0 - 6 * u, bw, 2 * u);
  v.fillRect(x0 - 6 * u, y0 - 6 * u, 2 * u, bh);
  v.fillStyle = "#6b4a2b";
  v.fillRect(x0 - 6 * u, y0 - 6 * u + bh - 2 * u, bw, 2 * u);
  v.fillRect(x0 - 6 * u + bw - 2 * u, y0 - 6 * u, 2 * u, bh);
  v.fillStyle = OXARC;
  v.fillRect(x0 - 2 * u, y0 - 2 * u, pw + 4 * u, bh - 8 * u);
  filas.forEach((f, i) => {
    const yy = y0 + i * (rh + gap),
      bx = x0 + rh + 3 * u,
      ww = pw - rh - 3 * u;
    v.fillStyle = f[1];
    v.fillRect(x0, yy, rh, rh);
    v.fillStyle = "#ffffff";
    v.font = "800 " + Math.round(8.5 * u) + "px system-ui, sans-serif";
    v.textAlign = "center";
    v.textBaseline = "middle";
    v.fillText(f[0], x0 + rh / 2, yy + rh / 2 + u * 0.5);
    v.fillStyle = "#4a4f5e";
    v.fillRect(bx, yy, ww, rh);
    const q = Math.max(0, Math.min(1, f[2])) * ww;
    v.fillStyle = f[1];
    v.fillRect(bx, yy, q, rh);
    v.fillStyle = "rgba(255,255,255,.25)";
    v.fillRect(bx, yy, q, 2 * u);
    v.fillStyle = "rgba(0,0,0,.25)";
    v.fillRect(bx, yy + rh - 2 * u, q, 2 * u);
    v.fillStyle = "#ffffff";
    v.font = "700 " + Math.round(8 * u) + "px system-ui, sans-serif";
    v.fillText(String(f[3]), bx + ww / 2, yy + rh / 2 + u * 0.5, ww - 4 * u);
  });
  v.textAlign = "left";
  // Siguiente paso: una sola sugerencia, sin bloquear nada (se oculta en Personalizar)
  const sg = oxARPaso();
  if (sg && ofx().guia !== 0) {
    const q = oxPill(v, u, x0 - 6 * u, y0 - 6 * u + bh + 22 * u, "➜ " + sg[1], "rgba(217,180,124,.95)", "#2b1d14", "l", 9.5);
    OXS.ui.push({ x: q[0], y: q[1], w: q[2], h: q[3], f: sg[0] });
  }
  // Lupa: acercar o alejar
  const r = 13 * u,
    cx = W2 - 10 * u - r,
    cy = 10 * u + 3 * 11 * u + 8 * u + 36 * u + r;
  v.beginPath();
  v.arc(cx, cy, r, 0, Math.PI * 2);
  v.fillStyle = "rgba(10,14,24,.78)";
  v.fill();
  v.lineWidth = 2 * u;
  v.strokeStyle = "#d9b47c";
  v.stroke();
  v.strokeStyle = "#ffffff";
  v.lineWidth = 1.8 * u;
  v.beginPath();
  v.arc(cx - 2 * u, cy - 2 * u, 5 * u, 0, Math.PI * 2);
  v.moveTo(cx + 1.6 * u, cy + 1.6 * u);
  v.lineTo(cx + 6 * u, cy + 6 * u);
  v.moveTo(cx - 5 * u, cy - 2 * u);
  v.lineTo(cx + 1 * u, cy - 2 * u);
  if (OXS.lejos) {
    v.moveTo(cx - 2 * u, cy - 5 * u);
    v.lineTo(cx - 2 * u, cy + 1 * u);
  }
  v.stroke();
  OXS.ui.push({ x: cx, y: cy, r: r * 1.25, f: () => ((OXS.lejos = OXS.lejos ? 0 : 1), (OXS.cam = null)) });
  return 1;
}

// El paso que más ayuda ahora, según el estado del estudio
function oxARPaso() {
  const P = S.pj.filter((p) => !p.rvo && p.id >= 0),
    t = (e, n, f, p) => oxT(e, n, f, p);
  if (P.some((p) => p.st == 1 || p.st == 2)) return [() => oxVe("proy"), t("Tablero: lanza tu obra lista", "Board: release your finished work", "Tableau : sors ton œuvre prête", "Quadro: lance sua obra pronta")];
  if (!P.some((p) => p.st == 0)) return [() => oxVe("crea"), t("Mesa de creación: empieza una obra", "Creation desk: start a work", "Bureau de création : lance une œuvre", "Mesa de criação: comece uma obra")];
  if (!(S.stf || []).length && P.length > 1) return [() => oxVe("pers"), t("Talentos: contrata a tu equipo", "Talent: hire your team", "Talents : recrute ton équipe", "Talentos: contrate sua equipe")];
  if (!AUTO.on) return [() => act("adv", 1), t("Avanza una semana (⚡)", "Advance one week (⚡)", "Avance d'une semaine (⚡)", "Avance uma semana (⚡)")];
  return null;
}

// Más diseños para personalizar (al final de cada lista: las partidas guardadas conservan sus elecciones)
OXPI.push(
  [["Obsidiana", "Obsidian", "Obsidienne", "Obsidiana"], "#2c2a36", "#3a3746", "ajedrez"],
  [["Mosaico hidráulico", "Encaustic tile", "Carreau ciment", "Ladrilho hidráulico"], "#2f6f73", "#e2d3b5", "ajedrez"],
  [["Cubierta de barco", "Ship deck", "Pont de navire", "Convés de navio"], "#8b6a43", "#7a5a36", "tabla"],
  [["Arena", "Sand", "Sable", "Areia"], "#d8bb86", "#c9aa75", "liso"],
  [["Jade", "Jade", "Jade", "Jade"], "#4f9a7f", "#3f8a6f", "marmol"],
  [["Circuito", "Circuit", "Circuit", "Circuito"], "#10261f", "#3df28a", "neon"],
);
OXPA.push(
  [["Vino", "Wine", "Lie-de-vin", "Vinho"], "#6e2c3a", ""],
  [["Musgo", "Moss", "Mousse", "Musgo"], "#5d6e3f", "ladrillo"],
  [["Cobalto", "Cobalt", "Cobalt", "Cobalto"], "#2c3f7a", "puntos"],
  [["Adobe", "Adobe", "Adobe", "Adobe"], "#c9a77a", "ladrillo"],
  [["Noche estrellada", "Starry night", "Nuit étoilée", "Noite estrelada"], "#1d2142", "puntos"],
);
OXMU.push(
  [["Ébano", "Ebony", "Ébène", "Ébano"], "#2a1e1a"],
  [["Jade", "Jade", "Jade", "Jade"], "#4f9a7f"],
  [["Rosa", "Pink", "Rose", "Rosa"], "#d98aa0"],
  [["Oro", "Gold", "Or", "Ouro"], "#c9a227"],
);
OXAL.push(
  [["Turquesa", "Turquoise", "Turquoise", "Turquesa"], "#2a9d9a"],
  [["Naranja", "Orange", "Orange", "Laranja"], "#d0702a"],
  [["Gris piedra", "Stone grey", "Gris pierre", "Cinza-pedra"], "#5c6373"],
);
