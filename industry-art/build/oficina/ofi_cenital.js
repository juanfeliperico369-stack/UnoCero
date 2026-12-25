// Origen: módulo de oficina de la rama claude/industry-art-v40-final (src/mod/z_ofi2.js), con enganches para el ambiente «Aventura».
// Tu oficina en vista cenital de tres cuartos: cámara que sigue al personaje, joystick, botón de acción, minimapa y cuatro puertas
const OXT = 16,
  OXWH = 26;
OXST.esc = [["Escalera: ver el edificio", "Stairs: building view", "Escalier : vue de l'immeuble", "Escada: ver o prédio"], () => oxModo("edi")];
const OXMC = ["#ffd34d", "#7fd1ff", "#7cf29a", "#ff9fb3", "#c6a0ff", "#ffb36b"];
const OXLIB = ["#c0392b", "#2f5fa8", "#2d8a62", "#c98a2b", "#6c4fd8", "#8a2f3d", "#3a8a8a", "#d9b47c", "#4a4d55", "#b8402f"];

function oxSalaTD() {
  const y = yr(),
    I = [],
    seats = [],
    F = (o) => I.push(o),
    W = (o) => I.push(Object.assign({ mur: 1 }, o));
  W({ m: "R", k: "pizarra", a: 0.4, b: 2.6, st: "proy" });
  W({ m: "R", k: "ven", a: 3, b: 4.6 });
  if (oxDeco("pos")) W({ m: "R", k: "poster", a: 4.85, b: 5.75 });
  W({ m: "R", k: "puerta", a: 6, b: 9, st: "dcre", sala: "cre" });
  if (oxDeco("cua")) W({ m: "R", k: "cua", a: 9.3, b: 10.3 });
  W({ m: "R", k: "cal", a: 10.6, b: 11.4, st: "cal" });
  W({ m: "R", k: "asc", a: 11.9, b: 14.3, st: y < 1880 ? "esc" : "asc" });
  W({ m: "L", k: "puerta", a: 4, b: 7, st: "dtal", sala: "tal" });
  W({ m: "E", k: "puerta", a: 4, b: 7, st: "dneg", sala: "neg" });
  W({ m: "S", k: "puerta", a: 6, b: 9, st: "dmun", sala: "mun" });
  F({ k: "estante", x: 0.6, y: 2.3, w: 2.8, d: 0.7, h: 24, st: "arc" });
  F({ k: "vitrina", x: 11.6, y: 2.3, w: 2.8, d: 0.7, h: 24, st: "tro" });
  F({ k: "silla", x: 7.1, y: 3.35, w: 0.8, d: 0.6, h: 6 });
  F({ k: "mesa", x: 6, y: 4.2, w: 3, d: 1, h: 9, st: "crea", maq: 7.5, lampara: oxDeco("lam") });
  [
    [4.2, 3.25],
    [10.2, 3.25],
    [4.2, 7.25],
    [10.2, 7.25],
  ].forEach((p) => F({ k: "lamp", x: p[0], y: p[1], w: 0.6, d: 0.5, h: 8 }));
  F({ k: "mapa", x: 1.6, y: 5.1, w: 1.8, d: 0.9, h: 8, st: "mapa", glo: oxDeco("glo") });
  F({ k: "mesa", x: 0.6, y: 7.9, w: 3, d: 0.8, h: 9, st: "pers", maqs: [1.5, 2.5, 3.5] });
  seats.push([1, 7, 0], [2, 7, 1], [3, 7, 0]);
  F({ k: "mesa", x: 11.4, y: 7.9, w: 3, d: 0.8, h: 9, st: "neg", tel: 1, libro: 1, maqs: [12.5, 13.5] });
  seats.push([12, 7, 1], [13, 7, 0]);
  if (oxDeco("pla"))
    [
      [0.1, 9.35],
      [4.45, 9.35],
      [9.55, 9.35],
      [14.4, 9.35],
    ].forEach((p) => F({ k: "planta", x: p[0], y: p[1], w: 0.5, d: 0.5, h: 4 }));
  if (oxDeco("est")) F({ k: "estatua", x: 10.25, y: 8.4, w: 0.5, d: 0.5, h: 6 });
  if (oxDeco("exp")) F({ k: "expende", x: 14.15, y: 3.15, w: 0.75, d: 0.7, h: 22 });
  if (oxDeco("acu")) F({ k: "acuario", x: 14.1, y: 1.05, w: 0.8, d: 0.75, h: 14 });
  const R = oxRejilla("ofi", 15, 10, I, seats, [7, 6]);
  R.td = 1;
  R.puertas = I.filter((o) => o.mur && (o.sala || o.k == "asc")).map((o) => ({ st: o.st, m: o.m, cel: R.ST[o.st] || [] }));
  return R;
}

// ---------- Fondo fijo: suelo, alfombra, paredes, puertas y pasillos ----------
function oxBaldosa(c, X, Y, i, j, P) {
  const T = OXT,
    h = oxH32(i + ":" + j),
    a = P[1],
    b = P[2],
    pat = P[3],
    v = ((h & 7) - 3.5) * 0.012,
    r = (x, y, w, hh, col) => {
      c.fillStyle = col;
      c.fillRect(X + x, Y + y, w, hh);
    };
  if (pat == "tabla") {
    for (let f = 0; f < 4; f++) {
      r(0, f * 4, T, 4, (h >>> f) & 1 ? oxSh(a, v) : oxSh(b, -v));
      r(0, f * 4 + 3, T, 1, oxSh(a, -0.2));
      r((h >>> (f * 4)) % T, f * 4, 1, 3, oxSh(a, -0.16));
    }
  } else if (pat == "parque") {
    for (let u = 0; u < 2; u++)
      for (let w = 0; w < 2; w++) {
        const hz = (u + w + i + j) & 1;
        r(u * 8, w * 8, 8, 8, hz ? a : b);
        for (let q = 1; q < 8; q += 2) hz ? r(u * 8, w * 8 + q, 8, 1, oxSh(a, -0.12)) : r(u * 8 + q, w * 8, 1, 8, oxSh(b, -0.12));
      }
  } else if (pat == "ajedrez") {
    const col = (i + j) & 1 ? b : a;
    r(0, 0, T, T, oxSh(col, v));
    r(0, 0, T, 1, oxSh(col, 0.12));
    r(0, T - 1, T, 1, oxSh(col, -0.16));
  } else if (pat == "marmol") {
    r(0, 0, T, T, oxSh(a, v));
    let x = h % T;
    for (let q = 0; q < T; q++) {
      x += ((h >>> (q & 15)) & 1) * 2 - 1;
      if (x >= 0 && x < T && q % 3) r(x, q, 1, 1, b);
    }
    r(0, 0, T, 1, oxSh(a, 0.1));
    r(0, 0, 1, T, oxSh(a, -0.1));
  } else if (pat == "neon") {
    r(0, 0, T, T, oxSh(a, v));
    c.globalAlpha = 0.55;
    r(0, 0, T, 1, b);
    r(0, 0, 1, T, b);
    c.globalAlpha = 1;
  } else if (pat == "trama") {
    r(0, 0, T, T, a);
    for (let q = 0; q < 16; q++) if (((q & 3) + (q >> 2)) % 2 == 0) r((q & 3) * 4 + 1, (q >> 2) * 4 + 1, 2, 2, b);
  } else if (pat == "mancha") {
    r(0, 0, T, T, oxSh(a, v));
    if (h % 5 < 2) {
      const x = 2 + ((h >>> 5) % 7),
        y = 2 + ((h >>> 9) % 7);
      r(x, y, 5, 4, b);
      r(x + 1, y - 1, 3, 6, b);
      r(x + 7, y + 3, 1, 1, b);
      r(x - 1, y + 5, 1, 1, b);
    }
  } else if (pat == "pauta") {
    r(0, 0, T, T, oxSh(a, v * 0.5));
    for (let q = 2; q < 15; q += 3) r(0, q, T, 1, oxSh(a, -0.28));
    if (h % 3 == 0) {
      const y = 3 + ((h >>> 6) % 4) * 3;
      r(6, y, 3, 2, b);
      r(8, y - 5, 1, 6, b);
    }
  } else if (pat == "cinta") {
    r(0, 0, T, T, a);
    for (let q = 1; q < T; q += 4) {
      r(q, 1, 2, 2, b);
      r(q, 13, 2, 2, b);
    }
    r(1, 5, 14, 6, oxSh(a, 0.14 + v));
  } else if (pat == "agua") {
    r(0, 0, T, T, oxSh(a, v));
    r((h >>> 3) % 9, 4, 6, 1, b);
    r((h >>> 7) % 10, 11, 5, 1, oxSh(a, 0.18));
  } else if (pat == "cielo") {
    r(0, 0, T, T, oxSh(a, v));
    for (let q = 0; q < 3; q++) r((h >>> (q * 5)) % T, (h >>> (q * 5 + 3)) % T, 1, 1, q ? b : "#ffffff");
    if (h % 11 == 0) {
      r(7, 5, 1, 5, b);
      r(5, 7, 5, 1, b);
    }
  } else {
    r(0, 0, T, T, oxSh(a, v * 0.6));
    for (let q = 0; q < 6; q++) r((h >>> (q * 5)) % T, (h >>> (q * 5 + 2)) % T, 1, 1, q & 1 ? b : oxSh(a, 0.07));
  }
}
function oxFondoTD(c, R, ox, oy) {
  const T = OXT,
    WH = OXWH,
    N = R.N,
    M = R.M,
    y = yr(),
    rm = oxRm("ofi"),
    PI = OXPI[rm.pi % OXPI.length],
    PA = OXPA[rm.pa % OXPA.length],
    pa = PA[1],
    cap = oxSh(pa, -0.62),
    capL = oxSh(pa, -0.42),
    r = (x, yy, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x + ox), Math.round(yy + oy), Math.round(w), Math.round(h));
    },
    cw = c.canvas.width,
    chh = c.canvas.height;
  c.fillStyle = "#0a0d14";
  c.fillRect(0, 0, cw, chh);
  // Pasillos con el suelo de cada departamento
  const PDE = (k) => OXPI[oxRm(k).pi % OXPI.length];
  const tiles = (x0, y0, x1, y1, P) => {
    for (let x = x0; x < x1; x += T) for (let yy = y0; yy < y1; yy += T) oxBaldosa(c, x + ox, yy + oy, Math.floor(x / T) + 40, Math.floor(yy / T) + 40, P);
  };
  const fade = (x0, y0, x1, y1, gx0, gy0, gx1, gy1) => {
    const g = c.createLinearGradient(gx0 + ox, gy0 + oy, gx1 + ox, gy1 + oy);
    g.addColorStop(0, "rgba(10,13,20,1)");
    g.addColorStop(1, "rgba(10,13,20,0)");
    c.fillStyle = g;
    c.fillRect(x0 + ox, y0 + oy, x1 - x0, y1 - y0);
  };
  const top = -oy,
    bot = chh - oy,
    izq = -ox,
    der = cw - ox;
  tiles(6 * T, Math.floor(top / T) * T, 9 * T, 0, PDE("cre"));
  r(6 * T - 5, top, 5, -WH - 6 - top, cap);
  r(9 * T, top, 5, -WH - 6 - top, cap);
  fade(6 * T, top, 9 * T, -WH, 0, top, 0, -WH - 4);
  tiles(Math.floor(izq / T) * T, 4 * T, 0, 7 * T, PDE("tal"));
  r(izq, 4 * T - 6, -8 - izq, 6, cap);
  r(izq, 4 * T, -8 - izq, 7, oxSh(pa, -0.28));
  r(izq, 7 * T, -8 - izq, 6, cap);
  fade(izq, 4 * T, -8, 7 * T, izq, 0, -10, 0);
  tiles(N * T, 4 * T, Math.ceil(der / T) * T, 7 * T, PDE("neg"));
  r(N * T + 8, 4 * T - 6, der - N * T - 8, 6, cap);
  r(N * T + 8, 4 * T, der - N * T - 8, 7, oxSh(pa, -0.28));
  r(N * T + 8, 7 * T, der - N * T - 8, 6, cap);
  fade(N * T + 8, 4 * T, der, 7 * T, der, 0, N * T + 10, 0);
  tiles(6 * T, M * T, 9 * T, Math.ceil(bot / T) * T, PDE("mun"));
  r(6 * T - 5, M * T, 5, bot - M * T, cap);
  r(9 * T, M * T, 5, bot - M * T, cap);
  fade(6 * T, M * T + 10, 9 * T, bot, 0, bot, 0, M * T + 12);
  // Suelo de la oficina
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) oxBaldosa(c, i * T + ox, j * T + oy, i, j, PI);
  // Alfombra central
  const al = OXAL[ofx().al % OXAL.length][1];
  if (al) {
    const x0 = 4.8 * T,
      y0 = 3 * T,
      w = 5.4 * T,
      h = 4.6 * T,
      d = oxSh(al, -0.3),
      l = oxSh(al, 0.25);
    r(x0 + 1, y0 + 2, w, h, "rgba(0,0,0,.18)");
    r(x0, y0, w, h, d);
    r(x0 + 3, y0 + 3, w - 6, h - 6, al);
    r(x0 + 5, y0 + 5, w - 10, 1, l);
    r(x0 + 5, y0 + h - 6, w - 10, 1, l);
    r(x0 + 5, y0 + 5, 1, h - 10, l);
    r(x0 + w - 6, y0 + 5, 1, h - 10, l);
    const cx = x0 + w / 2,
      cy = y0 + h / 2;
    for (let q = 0; q < 9; q++) {
      r(cx - q, cy - 9 + q, q * 2 + 1, 1, q % 3 ? l : d);
      r(cx - q, cy + 9 - q, q * 2 + 1, 1, q % 3 ? l : d);
    }
    for (let q = y0 + 2; q < y0 + h - 2; q += 2) {
      r(x0 - 2, q, 2, 1, l);
      r(x0 + w, q, 2, 1, l);
    }
  }
  // Sombras al pie de las paredes
  r(0, 0, N * T, 3, "rgba(0,0,0,.2)");
  r(0, 3, N * T, 2, "rgba(0,0,0,.08)");
  r(0, 0, 3, M * T, "rgba(0,0,0,.12)");
  r(N * T - 3, 0, 3, M * T, "rgba(0,0,0,.12)");
  // Pared del fondo: cara visible
  const pat = PA[2],
    W0 = -8,
    WW = N * T + 16;
  r(W0, -WH, WW, WH, pa);
  if (pat == "ladrillo") {
    for (let yy = -WH, f = 0; yy < -10; yy += 4, f++) {
      r(W0, yy + 3, WW, 1, oxSh(pa, 0.22));
      for (let x = W0 + (f & 1 ? 4 : 0); x < W0 + WW; x += 8) {
        r(x, yy, 1, 3, oxSh(pa, 0.22));
        r(x + 1, yy, 7, 3, oxSh(pa, ((oxH32(x + "|" + yy) & 7) - 3.5) * 0.02));
      }
    }
  } else if (pat == "tablas") for (let x = W0; x < W0 + WW; x += 5) r(x, -WH, 1, WH, oxSh(pa, -0.18));
  else if (pat == "puntos") for (let yy = -WH + 3, f = 0; yy < -11; yy += 4, f++) for (let x = W0 + (f & 1 ? 2 : 0); x < W0 + WW; x += 4) r(x, yy, 1, 1, oxSh(pa, -0.2));
  else for (let x = W0 + 24; x < W0 + WW; x += 48) r(x, -WH + 2, 1, WH - 12, oxSh(pa, -0.08));
  r(W0, -WH, WW, 1, oxSh(pa, 0.3));
  r(W0, -10, WW, 10, oxSh(pa, -0.2));
  for (let x = W0 + 4; x < W0 + WW; x += 10) r(x, -8, 1, 6, oxSh(pa, -0.3));
  r(W0, -11, WW, 1, OXSA.ofi[1]);
  r(W0, -2, WW, 2, oxSh(pa, -0.45));
  // Remate superior de la pared del fondo
  r(W0, -WH - 6, WW, 6, cap);
  r(W0, -WH - 6, WW, 1, oxSh(cap, 0.18));
  r(W0, -WH - 1, WW, 1, capL);
  // Cosas colgadas en la pared del fondo
  R.I.filter((o) => o.mur && o.m == "R" && o.k != "puerta").forEach((o) => oxMuroTD(c, o, ox, oy, y));
  // Hueco de la puerta norte
  const dep = (k) => OXSA[k][1];
  tiles(6 * T, -WH - 6, 9 * T, 0, PDE("cre"));
  r(6 * T, -WH - 6, 3 * T, 8, "rgba(0,0,0,.35)");
  r(6 * T - 2, -WH - 6, 2, WH + 6, oxSh(dep("cre"), -0.25));
  r(9 * T, -WH - 6, 2, WH + 6, oxSh(dep("cre"), -0.25));
  r(6 * T - 2, -WH - 6, 2, 1, oxSh(dep("cre"), 0.3));
  r(9 * T, -WH - 6, 2, 1, oxSh(dep("cre"), 0.3));
  c.globalAlpha = 0.75;
  r(6 * T, -2, 3 * T, 2, dep("cre"));
  c.globalAlpha = 1;
  // Paredes laterales y del frente (remates vistos desde arriba)
  r(-8, -WH - 6, 8, 4 * T + WH + 6, cap);
  r(-8, 7 * T, 8, M * T - 7 * T + 8, cap);
  r(-1, -WH, 1, 4 * T + WH, capL);
  r(-1, 7 * T, 1, M * T - 7 * T, capL);
  r(N * T, -WH - 6, 8, 4 * T + WH + 6, cap);
  r(N * T, 7 * T, 8, M * T - 7 * T + 8, cap);
  r(N * T, -WH, 1, 4 * T + WH, capL);
  r(N * T, 7 * T, 1, M * T - 7 * T, capL);
  r(-8, M * T, 6 * T + 8, 7, cap);
  r(9 * T, M * T, 6 * T + 8, 7, cap);
  r(-8, M * T, 6 * T + 8, 1, capL);
  r(9 * T, M * T, 6 * T + 8, 1, capL);
  r(-8, M * T + 7, 6 * T + 8, 9, oxSh(pa, -0.35));
  r(9 * T, M * T + 7, 6 * T + 8, 9, oxSh(pa, -0.35));
  r(-8, M * T + 15, 6 * T + 8, 1, oxSh(pa, -0.55));
  r(9 * T, M * T + 15, 6 * T + 8, 1, oxSh(pa, -0.55));
  c.globalAlpha = 0.75;
  r(-2, 4 * T, 2, 3 * T, dep("tal"));
  r(N * T, 4 * T, 2, 3 * T, dep("neg"));
  r(6 * T, M * T - 2, 3 * T, 2, dep("mun"));
  c.globalAlpha = 1;
  [
    [-8, 4 * T - 2, "tal"],
    [-8, 7 * T, "tal"],
    [N * T, 4 * T - 2, "neg"],
    [N * T, 7 * T, "neg"],
  ].forEach((p) => r(p[0], p[1], 8, 2, oxSh(dep(p[2]), -0.2)));
  r(6 * T - 2, M * T, 2, 16, oxSh(dep("mun"), -0.25));
  r(9 * T, M * T, 2, 16, oxSh(dep("mun"), -0.25));
}
// Cielo y ciudad de la época detrás de la ventana
function oxCiudad(c, x, yb, w, h, y) {
  const [s1, s2] = oxCielo(y),
    r = (a, b, ww, hh, col) => {
      c.fillStyle = col;
      c.fillRect(Math.round(a), Math.round(b), ww, hh);
    };
  r(x, yb - h, w, h, s1);
  r(x, yb - h, w, Math.ceil(h / 3), s2);
  const alto = y < 1900 ? 4 : y < 1950 ? 7 : y < 2050 ? 10 : 12;
  for (let q = 0, xx = x; xx < x + w; q++) {
    const hh = oxH32("c" + q + "|" + Math.floor(y / 25)),
      bw = 2 + (hh % 3),
      bh = Math.min(h - 2, 2 + (hh >>> 3) % alto),
      col = y < 1900 ? "#8a7a6a" : y < 2050 ? "#5e6c83" : "#3d4a66";
    r(xx, yb - bh, Math.min(bw, x + w - xx), bh, col);
    if (y < 1900 && bh > 3 && hh & 1) r(xx, yb - bh - 2, 1, 2, "#6b5d50");
    if (y >= 1950 && bh > 5) for (let k = yb - bh + 2; k < yb - 1; k += 2) (hh >>> (k & 15)) & 1 && r(xx + 1, k, 1, 1, "#ffe9a8");
    if (y >= 2050 && bh >= alto - 1) r(xx + (bw >> 1), yb - bh - 3, 1, 3, "#5de7ff");
    xx += bw;
  }
}
function oxMuroTD(c, o, ox, oy, y) {
  const T = OXT,
    WH = OXWH,
    x0 = Math.round(o.a * T + ox),
    x1 = Math.round(o.b * T + ox),
    w = x1 - x0,
    B = oy,
    r = (x, yy, ww, hh, col) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x), Math.round(yy), Math.round(ww), Math.round(hh));
    },
    k = o.k;
  if (k == "pizarra") {
    const tiza = y < 1900,
      corcho = !tiza && y < 1960;
    r(x0, B - 23, w, 16, tiza ? "#7a4f2e" : corcho ? "#8a6a4a" : "#aab4bf");
    r(x0 + 1, B - 22, w - 2, 14, tiza ? "#2f4f3e" : corcho ? "#c79a5b" : "#f4f6f8");
    r(x0 + 1, B - 8, w - 2, 1, "rgba(0,0,0,.25)");
    const L = S.pj.filter((p) => p.st < 3 && p.o !== 0 && !(p.id < 0)).slice(0, 8);
    L.forEach((p, i) => {
      const cx = x0 + 3 + (i % 4) * Math.floor((w - 6) / 4),
        cy = B - 20 + Math.floor(i / 4) * 6;
      r(cx, cy, 5, 4, tiza ? "#e9e4d6" : OXMC[p.m % 6]);
      if (corcho) r(cx + 2, cy, 1, 1, "#c0392b");
      if (p.st == 0 && p.pw) {
        r(cx, cy + 4, 5, 1, "rgba(0,0,0,.35)");
        r(cx, cy + 4, Math.max(1, Math.round(5 * (1 - (p.pl || 0) / p.pw))), 1, "#3ecf8e");
      }
    });
    if (!L.length) for (let q = 0; q < 3; q++) r(x0 + 4, B - 19 + q * 4, w - 10 - q * 6, 1, tiza ? "#cfd8d2" : "#9aa4b8");
  } else if (k == "ven") {
    const fr = y < 1900 ? "#8a6a4a" : "#e9e4d6";
    r(x0, B - 22, w, 16, fr);
    oxCiudad(c, x0 + 1, B - 7, w - 2, 14, y);
    r(x0 + (w >> 1), B - 22, 1, 16, fr);
    r(x0, B - 17, w, 1, fr);
    r(x0 - 1, B - 7, w + 2, 2, oxSh(fr, -0.1));
  } else if (k == "poster") {
    const P = S.pj.filter((p) => p.st >= 3 && !(p.id < 0)).slice(-1)[0],
      col = P ? OXMC[P.m % 6] : "#ff9f43";
    r(x0, B - 21, w, 14, oxSh(col, -0.35));
    r(x0 + 1, B - 20, w - 2, 9, col);
    r(x0 + 2, B - 10, w - 4, 1, "#ffffff");
    r(x0 + 3, B - 8, w - 6, 1, "#ffffff");
    r(x0 + (w >> 1) - 1, B - 17, 3, 3, "#ffffff");
  } else if (k == "cua") {
    r(x0, B - 21, w, 13, "#c69a30");
    r(x0 + 1, B - 20, w - 2, 11, "#8fd0f5");
    r(x0 + 1, B - 14, w - 2, 5, "#3e7a55");
    r(x0 + 3, B - 16, 5, 3, "#4f9a6a");
    r(x0 + w - 5, B - 19, 2, 2, "#ffd34d");
  } else if (k == "cal") {
    r(x0, B - 17, w, 11, "#f4f3ef");
    r(x0, B - 17, w, 3, "#d84a3a");
    for (let f = 0; f < 3; f++) for (let q = 0; q < 4; q++) r(x0 + 1 + q * 3, B - 13 + f * 2, 1, 1, "#9aa4b8");
    const s = wk() % 12;
    r(x0 + 1 + (s % 4) * 3, B - 13 + Math.floor(s / 4) * 2, 1, 1, "#d84a3a");
    if (oxDeco("rel")) {
      const cx = x0 + (w >> 1);
      r(cx - 3, B - 25, 7, 6, "#3b3e46");
      r(cx - 2, B - 24, 5, 4, "#f4f3ef");
    }
  } else if (k == "asc") {
    if (y < 1880) {
      r(x0, B - WH + 1, w, WH - 1, "#2a2018");
      for (let s = 0; s < 6; s++) r(x0 + 2, B - WH + 3 + s * 4, w - 4, 3, oxSh("#a0703f", -0.08 * (5 - s)));
      r(x0 + 1, B - WH + 2, 1, WH - 2, "#5b3a22");
      r(x1 - 2, B - WH + 2, 1, WH - 2, "#5b3a22");
    } else {
      const cx = x0 + (w >> 1);
      r(x0, B - WH + 1, w, WH - 1, "#7d8796");
      r(x0 + 2, B - WH + 6, w - 4, WH - 6, "#c3ccd6");
      r(x0 + 2, B - WH + 6, (w >> 1) - 2, WH - 6, "#cfd7e0");
      r(cx, B - WH + 6, 1, WH - 6, "#6d7784");
      r(cx - 5, B - WH + 2, 10, 3, "#2a2d33");
      r(x1 + 1, B - 15, 2, 4, "#5e646e");
      r(x1 + 1, B - 14, 2, 1, "#ffb14a");
    }
  }
}

// ---------- Muebles ----------
function oxCajaTD(c, X, Y, W, D, h, top, fr) {
  oxR(c, X + 1, Y + D, W, 2, "rgba(0,0,0,.22)");
  oxR(c, X, Y - h, W, D, top);
  oxR(c, X, Y + D - h, W, h, fr);
  oxR(c, X, Y - h, W, 1, oxSh(top, 0.2));
  oxR(c, X, Y + D - 1, W, 1, oxSh(fr, -0.3));
}
function oxMaqTD(c, x, yb, t, frente) {
  const e = oxMaq(yr()),
    r = (a, b, w, h, col) => oxR(c, x + a, yb + b, w, h, col);
  if (e == 0) {
    r(-4, -4, 7, 4, "#f3eee0");
    r(-3, -3, 5, 1, "#b9b3a3");
    r(4, -3, 2, 2, "#1d1d24");
    r(5, -7, 1, 4, "#f4f4f4");
    if (frente) {
      const f = Math.floor(t / 120) % 3;
      r(-7, -6, 2, 5, "#f2ecd9");
      r(-7, -8 - (f == 1 ? 1 : 0), 2, 2, "#ffb14a");
      r(-7 + (f == 2 ? 1 : 0), -9 - (f == 1 ? 1 : 0), 1, 1, "#fff2a8");
    }
  } else if (e == 1) {
    r(-3, -8, 6, 4, "#f3eee0");
    r(-4, -4, 9, 4, "#2b2d33");
    r(-3, -2, 7, 1, "#6b6f78");
  } else if (e == 2) {
    if (frente) {
      r(-5, -9, 10, 8, "#d8d2c0");
      r(-4, -8, 8, 6, "#1f3d2e");
      r(-3, -7 + (Math.floor(t / 300) % 4), 5, 1, "#7cf29a");
      r(-4, -1, 9, 2, "#cfc9b6");
    } else {
      r(-4, -8, 9, 8, "#cfc8b4");
      r(-3, -6, 7, 1, "#a8a08a");
      r(-3, -4, 7, 1, "#a8a08a");
    }
  } else if (e == 3) {
    if (frente) {
      r(-6, -10, 12, 8, "#1d1f25");
      r(-5, -9, 10, 6, "#3a6fd8");
      r(-5, -9, 10, 2, "#7fb3ff");
      r(-1, -2, 2, 2, "#2b2d33");
      r(-4, 0, 9, 1, "#d9dde3");
    } else {
      r(-5, -10, 10, 8, "#2b2d33");
      r(-1, -7, 2, 2, "#5d626d");
      r(-1, -2, 2, 2, "#2b2d33");
    }
  } else {
    r(-3, -1, 6, 1, "#5de7ff");
    c.globalAlpha = 0.5 + 0.15 * Math.sin(t / 200 + x);
    r(-6, -12, 12, 9, "#5de7ff");
    r(-6, -12 + (Math.floor(t / 90) % 9), 12, 1, "#e6fcff");
    c.globalAlpha = 1;
  }
}
function oxLuz(y) {
  return y < 1880 ? 0 : y < 1950 ? 1 : y < 2000 ? 2 : y < 2080 ? 3 : 4;
}
const OXLC = ["#ff9a3c", "#ffd98a", "#ffe6b0", "#bff3ff", "#d49bff"];
function oxMuebleTD(c, o, t, X, Y) {
  const T = OXT,
    W = Math.round(o.w * T),
    D = Math.round(o.d * T),
    h = o.h,
    mu = OXMU[ofx().mu % OXMU.length][1],
    y = yr(),
    r = (a, b, w, hh, col) => oxR(c, a, b, w, hh, col),
    k = o.k;
  if (k == "mesa") {
    const top = oxSh(mu, 0.12),
      fr = oxSh(mu, -0.2);
    r(X + 1, Y + D, W, 2, "rgba(0,0,0,.22)");
    r(X, Y - h, W, D, top);
    r(X, Y - h, W, 1, oxSh(top, 0.2));
    r(X, Y + D - h, W, 4, fr);
    r(X, Y + D - h + 4, 2, h - 4, oxSh(fr, -0.15));
    r(X + W - 2, Y + D - h + 4, 2, h - 4, oxSh(fr, -0.15));
    r(X + (W >> 1) - 3, Y + D - h + 1, 6, 1, oxSh(fr, -0.3));
    const yb = Y - h + 5;
    if (o.maq) oxMaqTD(c, Math.round(o.maq * T - (o.x * T - X)), yb, t, 1);
    (o.maqs || []).forEach((mx) => oxMaqTD(c, Math.round(mx * T - (o.x * T - X)), yb, t, 0));
    if (o.lampara) {
      const lx = X + W - 6;
      r(lx - 2, yb, 5, 1, "#2b2d33");
      r(lx, yb - 7, 1, 7, "#2b2d33");
      r(lx - 2, yb - 9, 5, 2, "#3b8a5c");
      c.globalAlpha = 0.22;
      r(lx - 3, yb - 7, 7, 6, "#fff2a8");
      c.globalAlpha = 1;
    }
    if (o.tel) {
      const px = X + 4,
        pb = yb + 3;
      if (y < 1930) {
        r(px, pb - 7, 1, 6, "#1d1d24");
        r(px - 1, pb - 1, 3, 1, "#1d1d24");
        r(px - 1, pb - 8, 3, 2, "#1d1d24");
      } else if (y < 1995) {
        r(px - 2, pb - 3, 5, 3, "#c0392b");
        r(px - 3, pb - 4, 7, 1, "#8e2a1f");
      } else if (y < 2080) {
        r(px - 1, pb - 3, 3, 4, "#1d1f25");
        r(px, pb - 2, 1, 2, "#7fb3ff");
      } else r(px - 1, pb - 2, 3, 2, "#5de7ff");
    }
    if (o.libro) {
      const bx = X + W - 8,
        bb = yb + 4;
      r(bx, bb - 2, 6, 2, "#3b5aa6");
      r(bx + 1, bb - 4, 6, 2, "#c0392b");
      r(bx, bb - 6, 5, 2, "#2d8a62");
    }
  } else if (k == "estante") {
    oxCajaTD(c, X, Y, W, D, h, oxSh(mu, 0.1), oxSh(mu, -0.25));
    const hechas = S.pj.filter((p) => p.st >= 3 && !(p.id < 0)).length;
    let n = 0;
    const tope = Math.min(60, 4 + hechas);
    for (let s = 0; s < 3; s++) {
      const y0 = Y + D - h + 2 + s * 7;
      r(X + 2, y0, W - 4, 6, "#2a2018");
      let x = X + 2,
        q = 0;
      while (x < X + W - 4 && n < tope) {
        const hh = oxH32(s + ":" + q++),
          bw = 2 + (hh & 1),
          bh = 4 + ((hh >>> 1) % 3);
        r(x, y0 + 6 - bh, bw, bh, OXLIB[(hh >>> 3) % OXLIB.length]);
        x += bw + ((hh >>> 6) % 7 == 0 ? 1 : 0);
        n++;
      }
      r(X + 1, y0 + 6, W - 2, 1, oxSh(mu, -0.05));
    }
  } else if (k == "vitrina") {
    oxCajaTD(c, X, Y, W, D, h, oxSh(mu, 0.1), oxSh(mu, -0.2));
    r(X + 2, Y + D - h + 2, W - 4, h - 4, "#1d2230");
    const pr = oxPremios(),
      g = Math.min(pr.g, 12),
      p = pr.p;
    for (let s = 0; s < 3; s++) r(X + 2, Y + D - h + 8 + s * 7, W - 4, 1, "#c9d3dd");
    for (let i = 0; i < g; i++) {
      const s = Math.floor(i / 6),
        x = X + 4 + (i % 6) * Math.floor((W - 8) / 6),
        yb = Y + D - h + 8 + s * 7;
      r(x, yb - 5, 3, 2, "#ffd34d");
      r(x + 1, yb - 3, 1, 2, "#e0a922");
      r(x, yb - 1, 3, 1, "#a8781a");
    }
    for (let i = 0; i < p; i++) r(X + 4 + i * 5, Y + D - h + 20, 2, 2, "#cfd6de");
    c.globalAlpha = 0.16;
    r(X + 2, Y + D - h + 2, W - 4, h - 4, "#bfe7ff");
    c.globalAlpha = 0.45;
    r(X + 5, Y + D - h + 3, 1, 6, "#ffffff");
    r(X + 7, Y + D - h + 3, 1, 3, "#ffffff");
    c.globalAlpha = 1;
  } else if (k == "silla") {
    const col = y < 1900 ? "#7a4f2e" : y < 1990 ? "#5b3a22" : "#3a3f4b";
    r(X, Y - h - 3, W, 9, col);
    r(X + 1, Y - h - 2, W - 2, 1, oxSh(col, 0.25));
    r(X, Y + D - 4, W, 3, oxSh(col, -0.2));
  } else if (k == "lamp") {
    oxCajaTD(c, X, Y, W, D, h, "#8d939c", "#5e646e");
    r(X, Y + D - h + 3, W, 1, "#4b5059");
    r(X + (W >> 1), Y + D - h, 1, 3, "#4b5059");
    const cx = X + (W >> 1),
      ty = Y - h + (D >> 1),
      e = oxLuz(y);
    if (e == 0) {
      const f = (Math.floor(t / 110) + Math.round(o.x * 3)) % 4,
        fh = [6, 7, 5, 7][f];
      r(cx - 3, ty - 2, 6, 2, "#3b3b40");
      r(cx - 2, ty - 2 - fh, 4, fh, "#ff7a1a");
      r(cx - 1, ty - fh, 2, fh - 2, "#ffd34d");
      r(cx - 1 + (f & 1), ty - 3 - fh, 1, 1, "#fff2a8");
    } else if (e == 1) {
      r(cx, ty - 8, 1, 7, "#3b3b40");
      r(cx - 2, ty - 12, 5, 5, "#ffe9a8");
      r(cx - 1, ty - 11, 1, 1, "#ffffff");
    } else if (e == 2) {
      r(cx, ty - 9, 1, 8, "#2b2d33");
      r(cx - 2, ty - 13, 5, 1, "#efe2c4");
      r(cx - 3, ty - 12, 7, 3, "#efe2c4");
    } else if (e == 3) {
      r(cx - 1, ty - 12, 3, 11, "#e6fbff");
      r(cx - 2, ty - 12, 1, 11, "#7fd8ff");
    } else {
      const b = Math.round(Math.sin(t / 400 + o.x) * 1.5);
      r(cx - 3, ty - 2, 7, 1, "#5de7ff");
      r(cx - 2, ty - 12 + b, 5, 5, "#c06bff");
      r(cx - 1, ty - 11 + b, 3, 3, "#f3d9ff");
    }
  } else if (k == "mapa") {
    oxCajaTD(c, X, Y, W, D, h, "#3f78b5", oxSh(mu, -0.2));
    [
      [3, 2, 6, 4],
      [11, 3, 5, 6],
      [20, 1, 4, 3],
      [19, 6, 6, 4],
    ].forEach((q) => q[0] + q[2] < W && r(X + q[0], Y - h + q[1], q[2], Math.min(q[3], D - q[1] - 1), "#7cbf6b"));
    r(X, Y - h, W, 1, oxSh(mu, 0.15));
    if (o.glo) {
      const gx = X + W - 5,
        gb = Y - h + 3,
        s = Math.floor(t / 600) % 3;
      r(gx, gb - 1, 3, 1, "#c69a30");
      r(gx + 1, gb - 3, 1, 2, "#c69a30");
      r(gx - 1, gb - 9, 5, 6, "#3f78b5");
      r(gx - 1 + s, gb - 8, 2, 2, "#7cbf6b");
      r(gx + ((s + 1) % 3), gb - 5, 2, 1, "#7cbf6b");
    }
  } else if (k == "planta") {
    const cx = X + (W >> 1);
    r(X + 1, Y + D - 5, W - 2, 5, "#c0663f");
    r(X, Y + D - 6, W, 1, "#d97a4f");
    r(cx - 4, Y + D - 11, 3, 5, "#2fa36b");
    r(cx - 1, Y + D - 13, 3, 7, "#3fbf7f");
    r(cx + 2, Y + D - 10, 3, 4, "#2a8a5a");
    r(cx, Y + D - 12, 1, 2, "#7fe0a8");
  } else if (k == "expende") {
    oxCajaTD(c, X, Y, W, D, h, "#d24a3c", "#c0392b");
    r(X + 1, Y + D - h + 2, W - 5, h - 8, "#1d2230");
    for (let f = 0; f < 3; f++) for (let q = 0; q < 2; q++) r(X + 2 + q * 3, Y + D - h + 4 + f * 4, 2, 2, OXMC[(f * 2 + q) % 6]);
    r(X + W - 3, Y + D - h + 4, 2, 6, "#e6e5e0");
    r(X + 1, Y + D - 5, W - 5, 2, "#111111");
  } else if (k == "acuario") {
    r(X + 1, Y + D, W, 2, "rgba(0,0,0,.22)");
    r(X, Y + D - 5, W, 5, oxSh(mu, -0.25));
    r(X, Y + D - h, W, h - 5, "#2f78b5");
    r(X, Y + D - h, W, 1, "#8fd0f5");
    r(X, Y - h, W, D, "#5aa7d8");
    const fx = X + 1 + (Math.floor(t / 180) % (W - 3));
    r(fx, Y + D - h + 4, 2, 1, "#ffb14a");
    r(X + W - 3 - (Math.floor(t / 230) % (W - 4)), Y + D - h + 6, 2, 1, "#ff7aa8");
    r(X + W - 3, Y + D - h + 2 + (Math.floor(t / 150) % 5), 1, 1, "#cfefff");
  } else if (k == "estatua") {
    const cx = X + (W >> 1);
    oxCajaTD(c, X, Y, W, D, h, "#e6e5e0", "#bdbab2");
    r(cx - 1, Y - h - 8, 3, 8, "#e0a922");
    r(cx - 1, Y - h - 10, 3, 2, "#ffd34d");
    r(cx - 2, Y - h - 6, 1, 3, "#e0a922");
    r(cx + 2, Y - h - 9, 1, 3, "#e0a922");
  }
}

// ---------- Escena ----------
function oxPill(v, dpr, x, y2, txt, bg, fg, al, tam) {
  const f2 = Math.round((tam || 11) * dpr);
  v.font = "700 " + f2 + "px system-ui, sans-serif";
  const w = v.measureText(txt).width + 10 * dpr,
    h = f2 + 8 * dpr,
    x0 = al == "c" ? x - w / 2 : al == "r" ? x - w : x;
  v.fillStyle = bg;
  v.beginPath();
  v.roundRect ? v.roundRect(x0, y2 - h, w, h, 6 * dpr) : v.rect(x0, y2 - h, w, h);
  v.fill();
  v.fillStyle = fg;
  v.textBaseline = "middle";
  v.textAlign = "left";
  v.fillText(txt, x0 + 5 * dpr, y2 - h / 2 + dpr);
  return [x0, y2 - h, w, h];
}
// Minimapa: tu oficina al centro y los departamentos alrededor
function oxMini(v, cv, dpr) {
  const u = dpr,
    cs = 11 * u,
    gp = 4 * u,
    tot = 3 * cs + 2 * gp,
    x0 = cv.width - 10 * u - tot,
    y0 = 10 * u,
    act = OXS.modo == "edi" ? "edi" : OXS.sala,
    P = { ofi: [1, 1], cre: [1, 0], tal: [0, 1], neg: [2, 1], mun: [1, 2], pas: [0, 0], edi: [2, 0] };
  v.fillStyle = "rgba(10,14,24,.72)";
  v.beginPath();
  v.roundRect ? v.roundRect(x0 - 5 * u, y0 - 5 * u, tot + 10 * u, tot + 10 * u, 7 * u) : v.rect(x0 - 5 * u, y0 - 5 * u, tot + 10 * u, tot + 10 * u);
  v.fill();
  const cen = (k) => [x0 + P[k][0] * (cs + gp) + cs / 2, y0 + P[k][1] * (cs + gp) + cs / 2];
  v.strokeStyle = "rgba(255,255,255,.35)";
  v.lineWidth = 2 * u;
  ["cre", "tal", "neg", "mun"].forEach((k) => {
    const a = cen("ofi"),
      b = cen(k);
    v.beginPath();
    v.moveTo(a[0], a[1]);
    v.lineTo(b[0], b[1]);
    v.stroke();
  });
  Object.keys(P).forEach((k) => {
    const x = x0 + P[k][0] * (cs + gp),
      y = y0 + P[k][1] * (cs + gp),
      on = k == act,
      col = k == "edi" ? "#9aa4b8" : OXSA[k][1];
    v.globalAlpha = on ? 1 : 0.55;
    v.fillStyle = col;
    v.fillRect(x, y, cs, cs);
    v.globalAlpha = 1;
    if (k == "edi") {
      v.fillStyle = "#0a0e18";
      for (let q = 0; q < 3; q++) v.fillRect(x + 3 * u, y + 2 * u + q * 3 * u, cs - 6 * u, 1.5 * u);
    }
    if (on) {
      v.strokeStyle = "#ffffff";
      v.lineWidth = 1.5 * u;
      v.strokeRect(x - u, y - u, cs + 2 * u, cs + 2 * u);
    }
    OXS.ui.push({ x: x - gp / 2, y: y - gp / 2, w: cs + gp, h: cs + gp, f: () => (k == "edi" ? oxModo("edi") : oxSala(k, 1)) });
  });
  return y0 + tot + 5 * u;
}
function oxUI(X, Y) {
  for (const q of OXS.ui || []) if (q.r ? Math.hypot(X - q.x, Y - q.y) <= q.r : X >= q.x && X <= q.x + q.w && Y >= q.y && Y <= q.y + q.h) return q.f(), 1;
  return 0;
}
// Dirección del dibujo en vista cenital
function oxDirTD(d, o) {
  if (d == 0) o.hz = 1;
  else if (d == 3) o.hz = -1;
  const iz = o.hz < 0;
  return d == 0 ? 0 : d == 3 ? 1 : d == 1 ? (iz ? 1 : 0) : iz ? 3 : 2;
}
function oxPintaTD(cv, t, prev) {
  const R = OXS.room,
    T = OXT,
    WH = OXWH,
    dpr = Math.min(3, window.devicePixelRatio || 1),
    par = cv.parentElement,
    cw = Math.max(240, Math.floor(par.clientWidth)),
    ch = prev ? Math.round(cw * 0.62) : OXS.full ? Math.max(260, Math.floor(window.innerHeight - (par.querySelector(".pxbar") || { offsetHeight: 40 }).offsetHeight - (par.querySelector(".pxst") || { offsetHeight: 0 }).offsetHeight - 40)) : Math.min(Math.round(cw * 0.92), Math.round(window.innerHeight * 0.64)),
    BB = typeof oxBordesTD == "function" ? oxBordesTD(R) : [-34, R.N * T + 34, -WH - 40, R.M * T + 34],
    mx0 = BB[0],
    mx1 = BB[1],
    my0 = BB[2],
    my1 = BB[3],
    wW = mx1 - mx0,
    wH = my1 - my0,
    k0 = Math.max(prev ? 1 : 2, Math.floor(Math.min(cw / wW, ch / wH))),
    arc = typeof oxAR == "function" && oxAR(),
    k = !arc && typeof oxZoomK == "function" ? oxZoomK(cw, ch, wW, wH, prev) : !prev && OXS.lejos ? Math.max(0.5, Math.min(Math.ceil(k0 / 2), cw / wW, ch / wH)) : k0,
    LW = Math.floor(cw / k),
    LH = Math.floor(ch / k);
  if (cv.width != Math.round(LW * k * dpr) || cv.height != Math.round(LH * k * dpr)) {
    cv.width = Math.round(LW * k * dpr);
    cv.height = Math.round(LH * k * dpr);
    cv.style.width = LW * k + "px";
    cv.style.height = LH * k + "px";
  }
  // Cámara: sigue a tu personaje sin salirse de la sala
  const cam = (lo, hi, L, p) => (hi - lo <= L ? lo - (L - (hi - lo)) / 2 : Math.max(lo, Math.min(hi - L, p - L / 2))),
    tx = cam(mx0, mx1, LW, OXS.px * T),
    ty = cam(my0, my1, LH, OXS.py * T - 6);
  let CX = tx,
    CY = ty;
  if (!prev) {
    const s = LW + "x" + LH;
    if (!OXS.cam || OXS.cam.s != s) OXS.cam = { x: tx, y: ty, s };
    else {
      OXS.cam.x += (tx - OXS.cam.x) * 0.25;
      OXS.cam.y += (ty - OXS.cam.y) * 0.25;
    }
    CX = OXS.cam.x;
    CY = OXS.cam.y;
    OXS.k = k;
    OXS.lw = LW;
    OXS.lh = LH;
  }
  CX = Math.round(CX);
  CY = Math.round(CY);
  if (!OXS.buf) OXS.buf = document.createElement("canvas");
  const B = OXS.buf;
  if (B.width != LW || B.height != LH) {
    B.width = LW;
    B.height = LH;
  }
  const c = B.getContext("2d"),
    y = yr(),
    ck = ["td", OXS.ver, OXS.rk, mesT(S.t) % 12, S.pj.filter((p) => p.st < 3).length, wk() % 12].join("|");
  if (!OXS.tdC || OXS.tdK != ck) {
    const C = OXS.tdC || (OXS.tdC = document.createElement("canvas"));
    C.width = wW;
    C.height = wH;
    oxFondoTD(C.getContext("2d"), R, -mx0, -my0);
    OXS.tdK = ck;
  }
  c.fillStyle = "#0a0d14";
  c.fillRect(0, 0, LW, LH);
  c.drawImage(OXS.tdC, mx0 - CX, my0 - CY);
  // Reloj de pared con agujas
  const cal = R.I.find((o) => o.k == "cal");
  if (cal && oxDeco("rel")) {
    const cx = Math.round(((cal.a + cal.b) / 2) * T) - CX,
      cy = -22 - CY,
      a1 = t / 4000,
      a2 = t / 48000;
    oxLin(c, [cx, cy], [cx + Math.round(Math.sin(a1) * 2), cy - Math.round(Math.cos(a1) * 2)], "#2b2d33");
    oxLin(c, [cx, cy], [cx + Math.round(Math.sin(a2) * 1.4), cy - Math.round(Math.cos(a2) * 1.4)], "#c0392b");
  }
  // Luz de las lámparas sobre el suelo
  const lz = oxLuz(y);
  R.I.filter((o) => o.k == "lamp").forEach((o) => {
    const x = (o.x + o.w / 2) * T - CX,
      yy = (o.y + 0.2) * T - CY,
      fl = lz == 0 ? 0.04 * Math.sin(t / 90 + o.x * 7) : 0,
      g = c.createRadialGradient(x, yy, 2, x, yy, 30);
    g.addColorStop(0, OXLC[lz]);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.globalAlpha = 0.2 + fl;
    c.fillStyle = g;
    c.fillRect(x - 30, yy - 30, 60, 60);
    c.globalAlpha = 1;
  });
  if (typeof oxSKSuelo == "function") oxSKSuelo(c, R, CX, CY, t);
  const hits = [],
    anc = {},
    cerca = OXS.ruta.length ? null : oxCerca(),
    rect = (x0, y0, x1, y1) => [
      [x0, y0],
      [x1, y0],
      [x1, y1],
      [x0, y1],
    ],
    marca = (P) => {
      if (Math.floor(t / 350) % 2) return;
      const [a, , b2] = [P[0], 0, P[2]];
      oxR(c, a[0], a[1], b2[0] - a[0], 1, "#ffffff");
      oxR(c, a[0], b2[1] - 1, b2[0] - a[0], 1, "#ffffff");
      oxR(c, a[0], a[1], 1, b2[1] - a[1], "#ffffff");
      oxR(c, b2[0] - 1, a[1], 1, b2[1] - a[1], "#ffffff");
    };
  // Estaciones en las paredes y puertas
  R.I.filter((o) => o.mur && o.st).forEach((o) => {
    let P;
    if (o.m == "R") P = o.k == "puerta" ? rect(6 * T - CX, my0 - CY, 9 * T - CX, -CY) : rect(Math.round(o.a * T) - CX, -WH - CY, Math.round(o.b * T) - CX, -CY);
    else if (o.m == "L") P = rect(mx0 - CX, 4 * T - CY, -CX, 7 * T - CY);
    else if (o.m == "E") P = rect(R.N * T - CX, 4 * T - CY, mx1 - CX, 7 * T - CY);
    else P = rect(6 * T - CX, R.M * T - CY, 9 * T - CX, my1 - CY);
    hits.push({ st: o.st, poly: P });
    if (o.st == cerca || o.st == OXS.obj) marca(P);
  });
  // Muebles y personas de atrás hacia adelante
  const L = [];
  R.I.filter((o) => !o.mur).forEach((o) => L.push({ y: o.y + o.d, x: o.x, tp: 0, o }));
  (R.gente || []).forEach((g) => g && L.push({ y: g.y + 0.25, x: g.x, tp: 1, o: g }));
  if (OXS.gato) L.push({ y: OXS.gato.y + 0.2, x: OXS.gato.x, tp: 3, o: OXS.gato });
  L.push({ y: OXS.py + 0.25, x: OXS.px, tp: 4 });
  if (!prev && typeof oxVesExtra == "function") oxVesExtra(R, t).forEach((e) => L.push({ y: e.y, x: e.x, tp: 5, o: e }));
  if (typeof oxSKExtra == "function") oxSKExtra(R).forEach((e) => L.push({ y: e.y, x: e.x, tp: 5, o: e }));
  L.sort((a, b) => a.y - b.y || a.x - b.x);
  const yo = oxYo(),
    mu = OXMU[ofx().mu % OXMU.length][1];
  const pintaL = (c) => L.forEach((d) => {
    if (d.tp == 5) {
      const e = d.o;
      e.pinta(c, CX, CY, t);
      if (e.hit) hits.push({ st: e.hit, gente: /^tl:/.test(e.hit) ? 1 : 0, poly: e.poly(CX, CY) });
    } else if (d.tp == 0) {
      const o = d.o,
        X = Math.round(o.x * T) - CX,
        Y = Math.round(o.y * T) - CY,
        W = Math.round(o.w * T),
        D = Math.round(o.d * T);
      oxMuebleTD(c, o, t, X, Y);
      if (o.st) {
        const P = rect(X, Y - o.h - (o.k == "mesa" ? 10 : 0), X + W, Y + D);
        hits.push({ st: o.st, poly: P });
        if (!anc[o.st]) anc[o.st] = [(o.x + o.w / 2) * T, o.y * T - o.h - 10];
        if (o.st == cerca || o.st == OXS.obj) marca(P);
      }
    } else if (d.tp == 1) {
      const g = d.o,
        sx = Math.round(g.x * T) - CX,
        sy = Math.round(g.y * T) + 4 - CY;
      if (typeof oxBTGente == "function") oxBTGente(c, sx, sy, g, t);
      oxR(c, sx - 4, sy - 19, 9, 9, oxSh(mu, -0.35));
      oxR(c, sx - 4, sy - 19, 9, 1, oxSh(mu, -0.15));
      oxPer(c, sx, sy, Object.assign({}, g, { tec: g.tec && (AUTO.on || OXS.trab > 0 || Math.floor(t / 2400 + g.sem) % 3 != 0) }), t);
      hits.push({ st: g.z.id != null ? "tl:" + g.z.id : "pers", gente: 1, poly: rect(sx - 5, sy - 20, sx + 5, sy - 4) });
      (anc.gente = anc.gente || []).push([g.x * T, g.y * T - 16]);
    } else if (d.tp == 3) {
      const g = d.o;
      oxGato(c, Object.assign({}, g, { dir: g.dir == 3 || g.dir == 1 ? 1 : 0 }), t, [Math.round(g.x * T) - CX, Math.round(g.y * T) + 3 - CY]);
    } else {
      const sx = Math.round(OXS.px * T) - CX,
        sy = Math.round(OXS.py * T) + 4 - CY;
      oxPer(c, sx, sy, Object.assign({}, yo, { dir: oxDirTD(OXS.dir, OXS), anda: OXS.anda, paso: OXS.paso }), t);
      const bob = Math.floor(t / 400) % 2;
      oxR(c, sx - 1, sy - 23 - bob, 3, 1, OXSA.ofi[1]);
      oxR(c, sx, sy - 22 - bob, 1, 1, OXSA.ofi[1]);
      anc.yo = [OXS.px * T, OXS.py * T - 18];
    }
  });
  // Con los ambientes de mazmorra, muebles y personas se dibujan en una capa aparte para ponerles contorno
  if (!(typeof oxSKCapa == "function" && oxSKCapa(c, pintaL, LW, LH))) {
    const c1 = typeof oxCapaE == "function" ? oxCapaE(c, LW, LH) : c;
    pintaL(c1);
    if (c1 !== c) oxCapaFin(c, c1);
  }
  // Destino al tocar el suelo
  if (OXS.ruta.length && !OXS.obj) {
    const q = OXS.ruta[OXS.ruta.length - 1],
      x = Math.round((q[0] + 0.5) * T) - CX,
      yy = Math.round((q[1] + 0.5) * T) - CY;
    oxR(c, x - 3, yy, 7, 1, "#ffffff");
    oxR(c, x, yy - 2, 1, 5, "#ffffff");
  }
  if (typeof oxSKLuz == "function") oxSKLuz(c, R, CX, CY, t, LW, LH);
  const v = cv.getContext("2d"),
    S2 = k * dpr;
  v.imageSmoothingEnabled = false;
  v.clearRect(0, 0, cv.width, cv.height);
  v.drawImage(B, 0, 0, LW, LH, 0, 0, LW * S2, LH * S2);
  if (prev) return;
  OXS.hits = hits;
  OXS.cx = CX;
  OXS.cy = CY;
  OXS.ui = [];
  const u = dpr,
    pill = (x, y2, txt, bg, fg, al, tam) => oxPill(v, dpr, x, y2, txt, bg, fg, al, tam),
    W2 = cv.width,
    H2 = cv.height,
    lim = (x, a, b) => Math.max(a, Math.min(b, x));
  // Letreros de las puertas (siempre a la vista, aunque la puerta quede fuera de cámara)
  [
    ["cre", 7.5 * T, -WH - 12, "▲ ", ""],
    ["tal", -12, 5.5 * T, "◀ ", ""],
    ["neg", R.N * T + 12, 5.5 * T, "", " ▶"],
    ["mun", 7.5 * T, R.M * T + 26, "▼ ", ""],
  ].forEach((d) => {
    const n = d[3] + oxN(OXSA[d[0]][0]) + d[4];
    v.font = "700 " + Math.round(9.5 * dpr) + "px system-ui, sans-serif";
    const w = v.measureText(n).width + 10 * u,
      x = lim((d[1] - CX) * S2, w / 2 + 6 * u, W2 - w / 2 - 6 * u),
      yy = lim((d[2] - CY) * S2 + 8 * u, 64 * u, H2 - 8 * u);
    pill(x, yy, n, "rgba(10,14,24,.82)", OXSA[d[0]][1], "c", 9.5);
  });
  // Panel del estudio (en pantalla completa; en la tarjeta ya está arriba)
  if (typeof oxSKHud == "function" && oxSKHud(v, u, W2, H2)) {
  } else if (OXS.full) {
  const pr = S.pj.filter((p) => p.st == 0 && p.pw),
    av = pr.length ? pr.reduce((s, p) => s + (1 - (p.pl || 0) / p.pw), 0) / pr.length : 0,
    fans = S.fans || 0,
    filas = [
      ["$", "#3ecf8e", S.cash > 0 ? 1 : 0.12, fm(S.cash)],
      ["▶", "#ff9f43", av, pr.length ? pr.length + " " + oxT("en producción", "in production", "en production", "em produção") + " · " + Math.round(av * 100) + "%" : oxT("Sin producciones", "No productions", "Aucune production", "Sem produções")],
      ["♥", "#ff7aa8", Math.min(1, Math.log10(fans + 1) / 7), nfc(fans)],
    ],
    rh = 13 * u,
    pw = Math.min(150 * u, W2 * 0.42),
    px0 = 10 * u,
    py0 = 10 * u;
  v.fillStyle = "rgba(10,14,24,.72)";
  v.beginPath();
  v.roundRect ? v.roundRect(px0 - 5 * u, py0 - 5 * u, pw + 10 * u, filas.length * (rh + 3 * u) + 7 * u, 7 * u) : v.rect(px0 - 5 * u, py0 - 5 * u, pw + 10 * u, filas.length * (rh + 3 * u) + 7 * u);
  v.fill();
  filas.forEach((f, i) => {
    const yy = py0 + i * (rh + 3 * u),
      bx = px0 + rh + 3 * u,
      bw = pw - rh - 3 * u;
    v.fillStyle = f[1];
    v.fillRect(px0, yy, rh, rh);
    v.fillStyle = "#0a0e18";
    v.font = "800 " + Math.round(9 * u) + "px system-ui, sans-serif";
    v.textAlign = "center";
    v.textBaseline = "middle";
    v.fillText(f[0], px0 + rh / 2, yy + rh / 2 + u * 0.5);
    v.fillStyle = "#2a3142";
    v.fillRect(bx, yy, bw, rh);
    v.fillStyle = oxSh(f[1], -0.15);
    v.fillRect(bx, yy, Math.max(0, Math.min(1, f[2])) * bw, rh);
    v.fillStyle = "rgba(255,255,255,.18)";
    v.fillRect(bx, yy, Math.max(0, Math.min(1, f[2])) * bw, 2 * u);
    v.fillStyle = "#ffffff";
    v.font = "700 " + Math.round(8.5 * u) + "px system-ui, sans-serif";
    v.fillText(String(f[3]), bx + bw / 2, yy + rh / 2 + u * 0.5, bw - 4 * u);
  });
  v.textAlign = "left";
  }
  // Minimapa y fecha
  const ym = oxMini(v, cv, dpr);
  if (OXS.full) pill(W2 - 10 * u, ym + 22 * u, oxN(OXSA.ofi[0]) + " · " + y + " · " + oxT("S", "W", "S", "S") + wk(), "rgba(10,14,24,.72)", OXSA.ofi[1], "r", 9.5);
  // Burbujas de la semana
  if (OXS.ev.length && t - (OXS.evT || 0) > 450) {
    OXS.evT = t;
    const e = OXS.ev.shift(),
      g = anc.gente || [],
      a = e[0] == "prod" && g.length ? g[Math.floor(Math.random() * g.length)] : anc[e[0]] || anc.yo;
    if (a) OXS.bur.push({ x: a[0], y: a[1], txt: e[1], col: e[2], t0: t });
    OXS.trab = 6;
  }
  OXS.bur = OXS.bur.filter((b) => t - b.t0 < 1800);
  OXS.bur.forEach((b) => {
    const q = (t - b.t0) / 1800;
    v.globalAlpha = q < 0.75 ? 1 : 1 - (q - 0.75) * 4;
    pill((b.x - CX) * S2, (b.y - CY - q * 14) * S2, b.txt, "rgba(10,14,24,.82)", b.col, "c");
    v.globalAlpha = 1;
  });
  // Botón de acción y botón de avanzar la semana
  const big = (OXS.full ? 30 : 22) * u,
    sm = (OXS.full ? 20 : 15) * u,
    bx = W2 - big - 14 * u,
    by = H2 - big - 14 * u,
    sx = bx - big - sm - 10 * u,
    sy = by + big - sm,
    circ = (x, yy, rr, bg, br) => {
      v.beginPath();
      v.arc(x, yy, rr, 0, Math.PI * 2);
      v.fillStyle = bg;
      v.fill();
      v.lineWidth = 2 * u;
      v.strokeStyle = br;
      v.stroke();
    },
    pulso = cerca ? 1 + 0.06 * Math.sin(t / 160) : 1;
  circ(bx, by, big * pulso, cerca ? "rgba(53,208,186,.9)" : "rgba(255,255,255,.14)", "rgba(255,255,255,.55)");
  v.fillStyle = "#ffffff";
  v.beginPath();
  v.moveTo(bx - big * 0.22, by - big * 0.34);
  v.lineTo(bx + big * 0.38, by);
  v.lineTo(bx - big * 0.22, by + big * 0.34);
  v.closePath();
  v.fill();
  OXS.ui.push({ x: bx, y: by, r: big * 1.1, f: () => (cerca ? oxVe(cerca) : toast(oxT("Acércate a un mueble o a una puerta", "Walk up to a piece of furniture or a door", "Approche-toi d'un meuble ou d'une porte", "Chegue perto de um móvel ou de uma porta"))) });
  circ(sx, sy, sm, "rgba(77,163,255,.88)", "rgba(255,255,255,.55)");
  v.fillStyle = "#ffffff";
  v.beginPath();
  const z = sm / 10;
  [
    [1.5, -6.5],
    [-3.5, 1],
    [0, 1],
    [-1.5, 6.5],
    [3.5, -1],
    [0, -1],
  ].forEach((p, i) => (i ? v.lineTo(sx + p[0] * z, sy + p[1] * z) : v.moveTo(sx + p[0] * z, sy + p[1] * z)));
  v.closePath();
  v.fill();
  OXS.ui.push({ x: sx, y: sy, r: sm * 1.15, f: () => act("adv", 1) });
  // Joystick (pantalla completa)
  if (OXS.full) {
    const j = OXS.joy,
      R0 = 36 * u,
      jx = j ? j.x0 : 16 * u + R0,
      jy = j ? j.y0 : H2 - 16 * u - R0;
    circ(jx, jy, R0, j ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.07)", "rgba(255,255,255,.3)");
    circ(jx + (j ? j.ux * j.m * R0 : 0), jy + (j ? j.uy * j.m * R0 : 0), 15 * u, "rgba(255,255,255,.5)", "rgba(255,255,255,.7)");
  }
  // Qué abre la estación cercana
  OXS.prompt = null;
  if (cerca && OXST[cerca]) {
    const r = pill(W2 / 2, H2 - big * 2 - 22 * u, "▶ " + oxN(OXST[cerca][0]), "rgba(10,14,24,.85)", "#ffffff", "c");
    OXS.prompt = { r, st: cerca };
  }
  if (typeof oxBTUI == "function") oxBTUI(v, dpr, W2, H2, t, anc);
  OXS.anc = anc;
}

// ---------- Toques, joystick y movimiento libre ----------
function oxTocaTD(e) {
  const cv = e.currentTarget,
    r = cv.getBoundingClientRect(),
    dpr = cv.width / r.width,
    X = (e.clientX - r.left) * dpr,
    Y = (e.clientY - r.top) * dpr;
  if (oxUI(X, Y)) return e.preventDefault();
  if (OXS.full && X < cv.width * 0.5 && Y > cv.height * 0.45) {
    OXS.joy = { id: e.pointerId, x0: X, y0: Y, ux: 0, uy: 0, m: 0, mov: 0 };
    try {
      cv.setPointerCapture(e.pointerId);
    } catch (er) {}
    return;
  }
  oxTapTD(cv, X, Y);
}
function oxTapTD(cv, X, Y) {
  if (OXS.prompt) {
    const q = OXS.prompt.r;
    if (X >= q[0] && X <= q[0] + q[2] && Y >= q[1] && Y <= q[1] + q[3]) return oxVe(OXS.prompt.st);
  }
  const S2 = cv.width / (OXS.lw || 1),
    bx = X / S2,
    by = Y / S2;
  for (let i = OXS.hits.length - 1; i >= 0; i--) {
    const h = OXS.hits[i];
    if (oxDentro(h.poly, bx, by)) {
      if (h.gente) return /^tl:/.test(h.st) ? act("tp", h.st.slice(3)) : OXST.pers[1]();
      return oxVe(h.st);
    }
  }
  const R = OXS.room,
    gx = Math.floor((bx + OXS.cx) / OXT),
    gy = Math.floor((by + OXS.cy) / OXT);
  if (!R || !oxLibre(R, gx, gy)) return;
  const c = oxCamino(R, Math.floor(OXS.px), Math.floor(OXS.py), [[gx, gy]]);
  if (c) {
    OXS.ruta = c;
    OXS.obj = null;
  }
}
function oxJoyMov(e) {
  const j = OXS.joy;
  if (!j || j.id != e.pointerId) return;
  const cv = e.currentTarget,
    r = cv.getBoundingClientRect(),
    dpr = cv.width / r.width,
    dx = (e.clientX - r.left) * dpr - j.x0,
    dy = (e.clientY - r.top) * dpr - j.y0,
    d = Math.hypot(dx, dy);
  if (d > 6 * dpr) j.mov = 1;
  j.m = Math.min(1, d / (36 * dpr));
  j.ux = d ? dx / d : 0;
  j.uy = d ? dy / d : 0;
}
function oxJoyFin(e) {
  const j = OXS.joy;
  if (!j || j.id != e.pointerId) return;
  OXS.joy = null;
  if (!j.mov) oxTapTD(e.currentTarget, j.x0, j.y0);
}
function oxPisa(R, x, y) {
  for (const q of [
    [-0.26, -0.12],
    [0.26, -0.12],
    [-0.26, 0.2],
    [0.26, 0.2],
  ])
    if (!oxLibre(R, Math.floor(x + q[0]), Math.floor(y + q[1]))) return false;
  return true;
}
function oxJoyMueve(dt) {
  const j = OXS.joy,
    R = OXS.room;
  if (!j || !R || !R.td || j.m < 0.2) return;
  OXS.ruta = [];
  OXS.obj = null;
  const s = 4.4 * j.m * dt,
    dx = j.ux * s,
    dy = j.uy * s;
  let x = OXS.px,
    y = OXS.py;
  if (oxPisa(R, x + dx, y)) x += dx;
  if (oxPisa(R, x, y + dy)) y += dy;
  OXS.px = x;
  OXS.py = y;
  OXS.anda = 1;
  OXS.dist += s;
  OXS.paso = Math.floor(OXS.dist * 4);
  OXS.dir = Math.abs(j.ux) > Math.abs(j.uy) ? (j.ux > 0 ? 0 : 3) : j.uy > 0 ? 1 : 2;
  // Salir por una puerta empujando hacia ella
  const i = Math.floor(x),
    q = Math.floor(y),
    m = q == 0 && j.uy < -0.6 && y < 0.45 ? "R" : q == R.M - 1 && j.uy > 0.6 && y > R.M - 0.45 ? "S" : i == 0 && j.ux < -0.6 && x < 0.45 ? "L" : i == R.N - 1 && j.ux > 0.6 && x > R.N - 0.45 ? "E" : "";
  if (!m) return;
  const p = R.puertas.find((d) => d.m == m && d.cel.some((c) => c[0] == i && c[1] == q));
  if (p) {
    OXS.joy = null;
    OXS.obj = p.st;
    oxLlega();
  }
}
const oxMueve0td = oxMueve;
oxMueve = function (dt) {
  oxMueve0td(dt);
  if (OXS.joy) oxJoyMueve(dt);
};
