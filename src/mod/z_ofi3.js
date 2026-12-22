// Ambiente «Aventura» de la oficina: tu sala vista desde arriba como en un juego de mazmorras en píxeles,
// con penumbra y focos de luz, muro de piedra con pilares y apliques, puertas con pilares dorados,
// ambones que se encienden al acercarte y tu personaje con su anillo. Los cuartos de los departamentos
// (vista isométrica) quedan detrás de las cuatro puertas.
// ofx().amb: 0 Aventura (predeterminado) · 1 Clásico · 2 Noche · 3 Neón
const OXAMB = [
  [["Aventura", "Adventure", "Aventure", "Aventura"], 0.52, null],
  [["Clásico", "Classic", "Classique", "Clássico"], 0, null],
  [["Noche", "Night", "Nuit", "Noite"], 0.68, null],
  [["Neón", "Neon", "Néon", "Neon"], 0.66, ["#3df2ff", "#ff4fd8"]],
];
// Suelos y paredes de piedra para el ambiente Aventura (también se pueden elegir a mano)
OXPI.push(
  [["Piedra de castillo", "Castle stone", "Pierre de château", "Pedra de castelo"], "#6e7686", "#5c6373", "liso"],
  [["Piedra arenisca", "Sandstone", "Grès", "Arenito"], "#a48c69", "#8e7858", "liso"],
);
OXPA.push([["Sillería", "Ashlar stone", "Pierre de taille", "Cantaria"], "#7a8191", "ladrillo"]);
var OXSKPI = OXPI.length - 2,
  OXSKPA = OXPA.length - 1;
// Suelo y paredes por defecto de tu oficina según el ambiente, mientras no los cambies tú
function oxSKDef(k, campo, v) {
  if (k != "ofi" || typeof ofx != "function") return v;
  const a = (ofx().amb | 0) % OXAMB.length;
  if (a == 1) return v;
  if (a == 3) return campo == "pi" ? OXPI.findIndex((x) => x[3] == "neon") : OXPA.findIndex((x) => x[1] == "#3b3e46");
  return campo == "pi" ? OXSKPI : OXSKPA;
}
const oxAmb = () => (ofx().amb | 0) % OXAMB.length;
const oxSK = () => oxAmb() != 1;
const oxSKCol = (st) =>
  ({ proy: OXSA.cre[1], crea: OXSA.cre[1], neg: OXSA.neg[1], pers: OXSA.tal[1], mapa: OXSA.mun[1], tro: "#ffd34d", arc: "#c6a0ff", cal: "#7fd1ff" })[st] || "#ffffff";
const OXSKOR = ["#c9a227", "#f3d36b", "#8a6a12"];

// Pilares del muro del fondo: donde no tapen nada colgado; los dos junto a la puerta son dorados
function oxSKPilares(R) {
  const T = OXT,
    ocupado = R.I.filter((o) => o.mur && o.m == "R" && o.k != "puerta").map((o) => [o.a * T - 3, o.b * T + 3]);
  return [0.15, 2.78, 5.78, 9.22, 11.6, R.N - 0.15]
    .map((a) => a * T)
    .filter((x) => !ocupado.some(([p, q]) => x + 3 > p && x - 3 < q))
    .map((x) => ({ x, oro: Math.abs(x - 6 * T) < 8 || Math.abs(x - 9 * T) < 8, borde: x < 4 || x > R.N * T - 4 }));
}

// Detalles fijos sobre el fondo (se guardan en caché con el resto de la sala)
function oxSKFondo(c, R, ox, oy) {
  const T = OXT,
    WH = OXWH,
    N = R.N,
    M = R.M,
    r = (x, y, w, h, col, al) => {
      if (al != null) c.globalAlpha = al;
      c.fillStyle = col;
      c.fillRect(Math.round(x + ox), Math.round(y + oy), Math.round(w), Math.round(h));
      if (al != null) c.globalAlpha = 1;
    },
    al = OXAL[ofx().al % OXAL.length][1],
    enAlf = (i, j) => al && i >= 4.8 && i < 10.2 && j >= 3 && j < 7.6;
  // Juntas y desgaste de las losas
  for (let i = 0; i < N; i++)
    for (let j = 0; j < M; j++) {
      if (enAlf(i + 0.5, j + 0.5)) continue;
      const x = i * T,
        y = j * T,
        h = oxH32("sk" + i + ":" + j);
      r(x, y, T, 1, "#000", 0.2);
      r(x, y, 1, T, "#000", 0.15);
      r(x + 1, y + 1, T - 1, 1, "#fff", 0.06);
      if (h % 13 == 0) for (let q = 0; q < 5; q++) r(x + 3 + q + ((h >>> q) & 1), y + 4 + q * 2, 1, 2, "#000", 0.28);
      else if (h % 17 == 0) for (let q = 0; q < 6; q++) r(x + 2 + ((h >>> (q * 3)) % 11), y + 3 + ((h >>> (q * 2 + 1)) % 10), 1, 1, q & 1 ? "#6d8a4f" : "#4f6b3a", 0.55);
      else if (h % 7 == 0) r(x + 2 + (h % 9), y + 2 + ((h >>> 4) % 9), 2, 1, "#fff", 0.08);
    }
  // Sombra de los muros sobre el suelo
  for (let q = 0; q < 6; q++) {
    r(0, q, N * T, 1, "#000", 0.16 - q * 0.025);
    r(q, 0, 1, M * T, "#000", 0.13 - q * 0.02);
    r(N * T - 1 - q, 0, 1, M * T, "#000", 0.13 - q * 0.02);
  }
  // Sillares de piedra en el muro del fondo, solo donde no hay nada colgado
  const libre = (x) => !R.I.some((o) => o.mur && o.m == "R" && x >= o.a * T - 1 && x <= o.b * T + 1) && !(x >= 6 * T - 2 && x <= 9 * T + 2);
  for (let y = -WH + 2, f = 0; y < -12; y += 5, f++)
    for (let x = -8 + (f & 1 ? 5 : 0); x < N * T + 8; x += 10) {
      if (!libre(x) || !libre(x + 9)) continue;
      r(x, y + 4, 10, 1, "#000", 0.2);
      r(x, y, 1, 4, "#000", 0.16);
      r(x + 1, y, 9, 1, "#fff", 0.07);
    }
  // Pilares del muro del fondo
  oxSKPilares(R).forEach((p) => {
    const col = p.oro ? OXSKOR[0] : "#8c93a3",
      cl = p.oro ? OXSKOR[1] : "#b3b9c6",
      os = p.oro ? OXSKOR[2] : "#565c6a",
      x = p.x - 3;
    r(x, -WH - 7, 7, WH + 7, col);
    r(x, -WH - 7, 1, WH + 7, cl);
    r(x + 6, -WH - 7, 1, WH + 7, os);
    r(x - 1, -WH - 8, 9, 3, cl);
    r(x - 1, -3, 9, 3, os);
    for (let y = -WH + 3; y < -4; y += 6) r(x + 1, y, 5, 1, os, 0.6);
    if (!p.oro && !p.borde) {
      r(x + 1, -WH + 6, 5, 2, "#3b3b40");
      r(x + 2, -WH + 4, 3, 2, "#5b5f6a");
    }
  });
  // Remates dorados de las puertas laterales y la del frente
  [
    [-8, 4 * T - 4],
    [-8, 7 * T],
    [N * T, 4 * T - 4],
    [N * T, 7 * T],
  ].forEach(([x, y]) => {
    r(x, y, 8, 4, OXSKOR[0]);
    r(x, y, 8, 1, OXSKOR[1]);
    r(x, y + 3, 8, 1, OXSKOR[2]);
  });
  [6 * T - 6, 9 * T].forEach((x) => {
    r(x, M * T - 2, 6, 18, OXSKOR[0]);
    r(x, M * T - 2, 6, 2, OXSKOR[1]);
    r(x + 5, M * T, 1, 16, OXSKOR[2]);
  });
}
const oxFondoTD0 = oxFondoTD;
oxFondoTD = function (c, R, ox, oy) {
  oxFondoTD0(c, R, ox, oy);
  if (oxSK()) oxSKFondo(c, R, ox, oy);
};

// Las cuatro lámparas del centro se vuelven pedestales con brasero (o farol, lámpara o tótem según la época)
const oxMuebleTD0 = oxMuebleTD;
oxMuebleTD = function (c, o, t, X, Y) {
  if (o.k != "lamp" || !oxSK()) return oxMuebleTD0(c, o, t, X, Y);
  const W = Math.round(o.w * OXT),
    D = Math.round(o.d * OXT),
    e = oxLuz(yr()),
    neon = oxAmb() == 3,
    r = (a, b, w, h, col) => oxR(c, a, b, w, h, col),
    cx = X + (W >> 1),
    base = Y + D;
  r(X - 2, base - 1, W + 4, 3, "rgba(0,0,0,.35)");
  r(X - 1, base - 9, W + 2, 9, "#6f7686");
  r(X - 1, base - 9, W + 2, 1, "#a7adbb");
  r(X - 1, base - 1, W + 2, 1, "#454b58");
  r(X, base - 15, W, 6, "#8c93a3");
  r(X, base - 15, W, 1, "#c3c8d3");
  r(X + W - 1, base - 15, 1, 6, "#5c6270");
  const ty = base - 16;
  if (neon || e >= 4) {
    const col = OXAMB[3][2][Math.round(o.x) % 2];
    r(cx - 1, ty - 9, 3, 9, col);
    r(cx, ty - 9, 1, 9, "#ffffff");
    r(cx - 3, ty - 10, 7, 1, col);
  } else if (e == 0) {
    const f = (Math.floor(t / 100) + Math.round(o.x * 3)) % 4,
      fh = [7, 8, 6, 8][f];
    r(cx - 4, ty - 2, 9, 3, "#3b3b40");
    r(cx - 4, ty - 2, 9, 1, "#5b5f6a");
    r(cx - 3, ty - 2 - fh, 7, fh, "#e0461b");
    r(cx - 2, ty - 1 - fh, 5, fh - 1, "#ff9a1a");
    r(cx - 1, ty - fh + 1, 3, fh - 3, "#ffd34d");
    r(cx - 1 + (f & 1), ty - 3 - fh, 1, 1, "#fff2a8");
  } else if (e == 1) {
    r(cx - 2, ty - 9, 5, 9, "#2f3238");
    r(cx - 1, ty - 8, 3, 6, "#ffd98a");
    r(cx, ty - 7, 1, 3, "#ffffff");
    r(cx - 2, ty - 10, 5, 1, "#2f3238");
  } else {
    r(cx, ty - 7, 1, 7, "#2b2d33");
    r(cx - 3, ty - 11, 7, 4, e == 2 ? "#f1e3c4" : "#d7eef7");
    r(cx - 2, ty - 7, 5, 1, e == 2 ? "#ffe6b0" : "#bff3ff");
  }
};

// Anillo en el suelo (pixelado)
function oxSKAnillo(c, cx, cy, rx, ry, col, al, t) {
  c.globalAlpha = al;
  c.fillStyle = col;
  const n = Math.max(18, Math.round((rx + ry) * 2.4)),
    gira = t ? Math.floor(t / 110) : -1;
  for (let i = 0; i < n; i++) {
    if (gira >= 0 && (i + gira) % 5 == 4) continue;
    const a = (i / n) * Math.PI * 2;
    c.fillRect(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), 1, 1);
  }
  c.globalAlpha = 1;
}
// En el suelo, debajo de todo: anillo de tu personaje, círculos de los ambones y flechas de las puertas
function oxSKSuelo(c, R, CX, CY, t) {
  if (!oxSK()) return;
  const T = OXT,
    cerca = OXS.ruta.length ? null : oxCerca();
  R.I.filter((o) => !o.mur && o.st).forEach((o) => {
    const on = o.st == cerca || o.st == OXS.obj,
      cx = (o.x + o.w / 2) * T - CX,
      cy = (o.y + o.d) * T + 3 - CY,
      rx = (o.w * T) / 2 + 4,
      col = oxSKCol(o.st);
    if (on) {
      c.globalAlpha = 0.18 + 0.08 * Math.sin(t / 180);
      c.fillStyle = col;
      c.beginPath();
      c.ellipse(cx, cy, rx, 4.5, 0, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    }
    oxSKAnillo(c, cx, cy, rx, 4.5, col, on ? 0.95 : 0.32, on ? t : 0);
  });
  const fl = (x, y, dx, dy, col) => {
    const q = (t / 900) % 1,
      s = 2 + Math.round(q * 3);
    for (let k = 0; k < 2; k++) {
      c.globalAlpha = (0.85 - k * 0.35) * (1 - q * 0.6);
      c.fillStyle = col;
      for (let d = -3; d <= 3; d++) {
        const a = 3 - Math.abs(d),
          px = x + dx * (s + k * 4 + a) + (dy ? d : 0),
          py = y + dy * (s + k * 4 + a) + (dx ? d : 0);
        c.fillRect(Math.round(px - CX), Math.round(py - CY), 1, 1);
      }
    }
    c.globalAlpha = 1;
  };
  fl(7.5 * T, 1.1 * T, 0, -1, OXSA.cre[1]);
  fl(0.9 * T, 5.5 * T, -1, 0, OXSA.tal[1]);
  fl((R.N - 0.9) * T, 5.5 * T, 1, 0, OXSA.neg[1]);
  fl(7.5 * T, (R.M - 1.1) * T, 0, 1, OXSA.mun[1]);
  const px = OXS.px * T - CX,
    py = OXS.py * T + 4 - CY;
  c.globalAlpha = 0.22;
  c.fillStyle = "#3df28a";
  c.beginPath();
  c.ellipse(px, py, 6, 2.6, 0, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;
  oxSKAnillo(c, px, py, 7, 3, "#3df28a", 0.95, 0);
}

// Luz: penumbra con focos que titilan, brillo de color, chispas y marcadores sobre los ambones
function oxSKLuz(c, R, CX, CY, t, LW, LH) {
  if (!oxSK()) return;
  const T = OXT,
    WH = OXWH,
    amb = OXAMB[oxAmb()],
    e = oxLuz(yr()),
    fuego = e <= 1 && !amb[2],
    base = amb[2] ? amb[2] : [OXLC[e]],
    cerca = OXS.ruta.length ? null : oxCerca(),
    L = [];
  R.I.filter((o) => o.k == "lamp").forEach((o, i) => L.push([(o.x + o.w / 2) * T, (o.y + o.d) * T - 22, 74, base[i % base.length], fuego, 1]));
  oxSKPilares(R)
    .filter((p) => !p.oro && !p.borde)
    .forEach((p, i) => L.push([p.x, -WH + 4, 44, base[(i + 1) % base.length], fuego, 1]));
  R.I.filter((o) => o.mur && o.m == "R" && o.k == "ven").forEach((o) => L.push([((o.a + o.b) / 2) * T, 4, 38, "#bcd9f0", 0, 0.7]));
  [
    [7.5 * T, 0.4 * T, OXSA.cre[1]],
    [0.3 * T, 5.5 * T, OXSA.tal[1]],
    [(R.N - 0.3) * T, 5.5 * T, OXSA.neg[1]],
    [7.5 * T, (R.M - 0.3) * T, OXSA.mun[1]],
  ].forEach((d) => L.push([d[0], d[1], 30, d[2], 0, 0.8]));
  L.push([OXS.px * T, OXS.py * T - 6, 34, "#fff3d6", 0, 0.85]);
  if (cerca) {
    const o = R.I.find((z) => !z.mur && z.st == cerca);
    if (o) L.push([(o.x + o.w / 2) * T, (o.y + o.d / 2) * T - o.h / 2, 30, oxSKCol(cerca), 0, 1]);
  }
  // Penumbra con huecos de luz
  const D = OXS.skD || (OXS.skD = document.createElement("canvas"));
  if (D.width != LW || D.height != LH) {
    D.width = LW;
    D.height = LH;
  }
  const d = D.getContext("2d");
  d.globalCompositeOperation = "source-over";
  d.clearRect(0, 0, LW, LH);
  d.fillStyle = amb[2] ? "rgba(12,4,32," + amb[1] + ")" : "rgba(6,8,22," + amb[1] + ")";
  d.fillRect(0, 0, LW, LH);
  d.globalCompositeOperation = "destination-out";
  L.forEach(([x, y, rad, , fu, f], i) => {
    const rr = rad * (fu ? 1 + 0.07 * Math.sin(t / 85 + i * 1.7) + 0.04 * Math.sin(t / 37 + i) : 1),
      X = x - CX,
      Y = y - CY,
      g = d.createRadialGradient(X, Y, 0, X, Y, rr);
    g.addColorStop(0, "rgba(0,0,0," + f + ")");
    g.addColorStop(0.5, "rgba(0,0,0," + 0.6 * f + ")");
    g.addColorStop(1, "rgba(0,0,0,0)");
    d.fillStyle = g;
    d.fillRect(X - rr, Y - rr, rr * 2, rr * 2);
  });
  d.globalCompositeOperation = "source-over";
  c.drawImage(D, 0, 0);
  // Brillo de color sobre la escena
  c.globalCompositeOperation = "lighter";
  L.forEach(([x, y, rad, col, fu], i) => {
    if (!col) return;
    const rr = rad * 0.62,
      X = x - CX,
      Y = y - CY,
      g = c.createRadialGradient(X, Y, 0, X, Y, rr);
    g.addColorStop(0, col);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.globalAlpha = (fu ? 0.2 + 0.05 * Math.sin(t / 70 + i) : 0.14) * (amb[2] ? 1.3 : 1);
    c.fillStyle = g;
    c.fillRect(X - rr, Y - rr, rr * 2, rr * 2);
  });
  c.globalAlpha = 1;
  c.globalCompositeOperation = "source-over";
  // Llamas de los apliques
  oxSKPilares(R)
    .filter((p) => !p.oro && !p.borde)
    .forEach((p, i) => {
      const x = Math.round(p.x) - CX,
        y = -WH + 4 - CY,
        f = (Math.floor(t / 110) + i) % 3;
      if (amb[2] || e >= 4) {
        c.fillStyle = base[(i + 1) % base.length];
        c.fillRect(x - 1, y - 4, 3, 4);
      } else if (fuego) {
        c.fillStyle = "#e0461b";
        c.fillRect(x - 1, y - 4 - f, 3, 4 + f);
        c.fillStyle = "#ffd34d";
        c.fillRect(x, y - 3 - f, 1, 3 + f);
      } else {
        c.fillStyle = e == 1 ? "#ffd98a" : "#fff3d6";
        c.fillRect(x - 1, y - 4, 3, 3);
      }
    });
  // Chispas que suben de los braseros (o destellos del neón)
  if (fuego || amb[2] || e >= 4)
    R.I.filter((o) => o.k == "lamp").forEach((o, i) => {
      const cx = (o.x + o.w / 2) * T - CX,
        top = (o.y + o.d) * T - 26 - CY;
      for (let j = 0; j < 4; j++) {
        const p = (t / 1500 + j * 0.25 + i * 0.137) % 1;
        c.globalAlpha = 1 - p;
        c.fillStyle = amb[2] || e >= 4 ? base[(i + j) % base.length] : p < 0.4 ? "#ffd34d" : "#ff7a1a";
        c.fillRect(Math.round(cx + Math.sin(p * 7 + j * 2 + i) * 3), Math.round(top - p * 20), 1, 1);
      }
      c.globalAlpha = 1;
    });
  // Marcadores flotantes sobre cada ambón
  R.I.filter((o) => !o.mur && o.st).forEach((o, i) => {
    const on = o.st == cerca,
      col = oxSKCol(o.st),
      x = Math.round((o.x + o.w / 2) * T - CX),
      y = Math.round(o.y * T - o.h - 13 - CY + (Math.floor(t / 260 + i) % 2) - (on ? 2 : 0)),
      s = on ? 3 : 2;
    c.fillStyle = "rgba(0,0,0,.45)";
    for (let k = -s; k <= s; k++) c.fillRect(x - (s - Math.abs(k)), y + k + 1, (s - Math.abs(k)) * 2 + 1, 1);
    c.fillStyle = col;
    for (let k = -s; k <= s; k++) c.fillRect(x - (s - Math.abs(k)), y + k, (s - Math.abs(k)) * 2 + 1, 1);
    c.fillStyle = "#ffffff";
    c.fillRect(x - 1, y - s + 1, 1, 1);
  });
}

// Elegir el ambiente en «Personalizar»
const oxCfgH0 = oxCfgH;
oxCfgH = function () {
  const h = oxCfgH0(),
    t = (e, n, f, p) => `<span translate="no">${oxT(e, n, f, p)}</span>`,
    a = oxAmb(),
    chips = OXAMB.map((x, i) => `<button class="ch${a == i ? " on" : ""}" data-a="oxset" data-v="amb|${i}" aria-pressed="${a == i ? "true" : "false"}">${t(...x[0])}</button>`).join(""),
    bloque = `<label class="m">${t("Ambiente", "Mood", "Ambiance", "Ambiente")}</label><div class="chips">${chips}</div><div class="m">${t(
      "Aventura: tu oficina en penumbra con focos de luz, como una sala de mazmorra en píxeles. Clásico: la oficina iluminada de siempre.",
      "Adventure: your office in half-light with pools of light, like a pixel dungeon room. Classic: the usual well-lit office.",
      "Aventure : ton bureau dans la pénombre avec des halos de lumière, comme une salle de donjon en pixels. Classique : le bureau éclairé de toujours.",
      "Aventura: seu escritório na penumbra com focos de luz, como uma sala de masmorra em pixels. Clássico: o escritório iluminado de sempre.",
    )}</div>`;
  const g = ofx().guia !== 0,
    guia = `<label class="m">${t("Guía", "Guide", "Guide", "Guia")}</label><div class="chips"><button class="ch${g ? " on" : ""}" data-a="oxset" data-v="guia|1">${t("Mostrar el siguiente paso", "Show the next step", "Afficher l'étape suivante", "Mostrar o próximo passo")}</button><button class="ch${g ? "" : " on"}" data-a="oxset" data-v="guia|0">${t("Ocultar", "Hide", "Masquer", "Ocultar")}</button></div>`;
  return h.replace('<canvas id="oxprev" class="oxprev"></canvas>', '<canvas id="oxprev" class="oxprev"></canvas>' + bloque + guia);
};
