// ===== Vestuario 3.0: más cosas para tu oficina y tu personaje (se ganan en La Ruta) =====
// Sombreros nuevos, mascotas que te siguen, estelas al caminar, guirnaldas en la pared y suelos con tramas propias.
OXPI.push(
  [["Trama de cómic", "Comic halftone", "Trame de BD", "Retícula de HQ"], "#ffe27a", "#f0a52e", "trama"],
  [["Manchas de tinta", "Ink stains", "Taches d'encre", "Manchas de tinta"], "#ece2cb", "#1c1626", "mancha"],
  [["Partitura", "Sheet music", "Partition", "Partitura"], "#f1ead8", "#241c16", "pauta"],
  [["Cinta de cine", "Film strip", "Pellicule", "Fita de cinema"], "#26242c", "#d9d4c6", "cinta"],
  [["Agua quieta", "Still water", "Eau calme", "Água parada"], "#2f7f9c", "#9fdbe6", "agua"],
  [["Cielo de noche", "Night sky", "Ciel de nuit", "Céu noturno"], "#171a3c", "#ffd98a", "cielo"],
);
OXPA.push(
  [["Papel de cómic", "Comic paper", "Papier BD", "Papel de HQ"], "#ffd52e", "puntos"],
  [["Carmesí", "Crimson", "Cramoisi", "Carmesim"], "#8f1f2b", ""],
  [["Verde botella", "Bottle green", "Vert bouteille", "Verde-garrafa"], "#1f4a3a", "tablas"],
  [["Lavanda", "Lavender", "Lavande", "Lavanda"], "#cbbdf0", "puntos"],
  [["Papel blanco", "Blank page", "Page blanche", "Página em branco"], "#fbfbf7", ""],
  [["Tinta", "Ink", "Encre", "Tinta"], "#15121d", ""],
);
OXMU.push(
  [["Laca roja", "Red lacquer", "Laque rouge", "Laca vermelha"], "#b3262e"],
  [["Menta", "Mint", "Menthe", "Menta"], "#7fc4a4"],
  [["Azul taller", "Workshop blue", "Bleu atelier", "Azul-oficina"], "#33589c"],
  [["Oro viejo", "Old gold", "Vieil or", "Ouro velho"], "#b98f36"],
);
OXAL.push(
  [["Mancha de tinta", "Ink stain", "Tache d'encre", "Mancha de tinta"], "#1c1626"],
  [["Rosa fanzine", "Zine pink", "Rose fanzine", "Rosa-fanzine"], "#ff3d8b"],
  [["Marfil", "Ivory", "Ivoire", "Marfim"], "#e8dfc6"],
  [["Turquesa", "Turquoise", "Turquoise", "Turquesa"], "#2aa79b"],
);
OXSO.push("#15121d", "#ffd52e", "#ff3d8b", "#e8dfc6", "#1f7a7a");
OXRO.push("#15121d", "#ffd52e", "#ff3d8b", "#7a1f2b", "#c8ff2e", "#b9a7ff");
OXPE.push("#3dbfb0", "#7a4fd8", "#c8ff2e", "#f4f4f8");
const OXES6 = OXES.length;
OXES.push(
  ["Boina", "Beret", "Béret", "Boina"],
  ["Auriculares", "Headphones", "Casque audio", "Fones"],
  ["Cresta", "Mohawk", "Crête", "Moicano"],
  ["Afro", "Afro", "Afro", "Afro"],
  ["Copa alta", "Top hat", "Haut-de-forme", "Cartola"],
  ["Pañuelo", "Bandana", "Bandana", "Bandana"],
  ["Capucha", "Hood", "Capuche", "Capuz"],
  ["Corona", "Crown", "Couronne", "Coroa"],
  ["Casco espacial", "Space helmet", "Casque spatial", "Capacete espacial"],
);
const oxPer0ves = oxPer;
oxPer = function (c, X, Y, p, t) {
  const es = p.es | 0;
  if (es < OXES6) return oxPer0ves(c, X, Y, p, t);
  // Se dibuja la persona con pelo corto y encima va el accesorio
  oxPer0ves(c, X, Y, Object.assign({}, p, { es: es == OXES6 + 6 ? 3 : 0 }), t);
  const bk = p.dir >= 2,
    hY = Math.round(Y) - 15 - (p.sent ? 2 : 0),
    R = (x, y, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(p.dir & 1 ? Math.round(X) - x - w : Math.round(X) + x, hY + y, w, h);
    },
    k = es - OXES6;
  if (k == 0) {
    R(-3, -2, 7, 2, "#8f1f2b");
    R(-2, -3, 6, 1, "#8f1f2b");
    R(1, -4, 1, 1, "#5e1119");
  } else if (k == 1) {
    R(-2, -2, 5, 1, "#262a33");
    R(-4, 0, 2, 4, "#e8312f");
    R(3, 0, 2, 4, "#e8312f");
  } else if (k == 2) {
    R(0, -5, 2, 6, p.gor || "#ff3d8b");
    R(-1, -3, 1, 3, p.gor || "#ff3d8b");
  } else if (k == 3) {
    R(-4, -3, 9, 4, p.pelo);
    R(-3, -4, 7, 1, p.pelo);
    R(-4, 1, 2, 2, p.pelo);
    R(3, 1, 2, 2, p.pelo);
  } else if (k == 4) {
    R(-4, -1, 9, 1, "#15121d");
    R(-2, -7, 5, 6, "#15121d");
    R(-2, -3, 5, 1, "#c69a30");
  } else if (k == 5) {
    R(-3, -1, 7, 2, p.gor || "#d84a3a");
    R(3, 1, 2, 2, p.gor || "#d84a3a");
  } else if (k == 6) {
    R(-3, -2, 7, 3, oxSh(p.ropa, -0.15));
    R(-4, 0, 2, 6, oxSh(p.ropa, -0.15));
    R(3, 0, 2, 6, oxSh(p.ropa, -0.25));
    if (bk) R(-2, 1, 5, 5, oxSh(p.ropa, -0.2));
  } else if (k == 7) {
    R(-3, -2, 7, 2, "#ffc53d");
    R(-3, -4, 1, 2, "#ffc53d");
    R(0, -4, 1, 2, "#ffc53d");
    R(3, -4, 1, 2, "#ffc53d");
    R(0, -2, 1, 1, "#e8312f");
  } else {
    R(-4, -2, 9, 1, "#dfe6f0");
    R(-5, -1, 1, 7, "#dfe6f0");
    R(5, -1, 1, 7, "#aab4c4");
    R(-4, 6, 9, 1, "#aab4c4");
    c.globalAlpha = 0.3;
    R(-4, -1, 9, 7, "#8fe0ff");
    c.globalAlpha = 1;
    R(-3, 0, 1, 2, "#ffffff");
  }
};
OXDE.push(
  ["luc", ["Luces de colores", "String lights", "Guirlande lumineuse", "Luzes coloridas"], 1880],
  ["ban", ["Banderines", "Bunting", "Fanions", "Bandeirinhas"], 1700],
  ["far", ["Faroles de papel", "Paper lanterns", "Lampions", "Lanternas de papel"], 1700],
  ["hie", ["Hiedra", "Ivy", "Lierre", "Hera"], 1700],
  ["neo", ["Letrero de neón", "Neon sign", "Enseigne au néon", "Letreiro de neon"], 1912],
);
// Mascotas: nombre, cuerpo, detalle y forma
const OXMASC = {
  tinta: [["Tinta", "Ink", "Encre", "Tinta"], "#15121d", "#ffffff", "gota"],
  perro: [["El perro de la fila doce", "The dog from row twelve", "Le chien du rang douze", "O cão da fila doze"], "#a5652a", "#f3e3c8", "can"],
  cuervo: [["Cuervo", "Crow", "Corbeau", "Corvo"], "#23232e", "#ffb02e", "ave"],
  zorro: [["Zorro", "Fox", "Renard", "Raposa"], "#e0702a", "#fff3e2", "can"],
  tortuga: [["Tortuga", "Turtle", "Tortue", "Tartaruga"], "#4f8a4a", "#c9b26a", "tor"],
  robot: [["Robot de papel", "Paper robot", "Robot en papier", "Robô de papel"], "#c9d2de", "#3df2ff", "rob"],
  pez: [["Pez volador", "Flying fish", "Poisson volant", "Peixe-voador"], "#3dbfb0", "#ffd98a", "pez"],
  dragon: [["Dragoncito", "Little dragon", "Petit dragon", "Dragãozinho"], "#c4202c", "#ffc53d", "dra"],
};
const OXEST = {
  tinta: [["Gotas de tinta", "Ink drops", "Gouttes d'encre", "Gotas de tinta"], ["#15121d", "#2a2140"]],
  hojas: [["Hojas", "Leaves", "Feuilles", "Folhas"], ["#d8883a", "#a5522a", "#e0b64f"]],
  notas: [["Notas musicales", "Music notes", "Notes de musique", "Notas musicais"], ["#ffffff", "#ffd98a"]],
  chispas: [["Chispas", "Sparks", "Étincelles", "Faíscas"], ["#ffd52e", "#ff7a2e"]],
  estrellas: [["Estrellas", "Stars", "Étoiles", "Estrelas"], ["#ffffff", "#8fe0ff"]],
  pixeles: [["Píxeles", "Pixels", "Pixels", "Pixels"], ["#ff3d8b", "#c8ff2e", "#3df2ff"]],
};
const OXV = { x: null, y: null, d: 1, tr: [], ult: 0, lx: 0, ly: 0 };
function oxMascPinta(c, x, y, d, t, k) {
  const M = OXMASC[k],
    a = M[1],
    b = M[2],
    f = M[3],
    w = OXV.mov ? Math.floor(t / 140) % 2 : 0,
    r = (dx, dy, w0, h, col) => {
      c.fillStyle = col;
      c.fillRect(Math.round(d > 0 ? x + dx : x - dx - w0), Math.round(y + dy), w0, h);
    };
  c.fillStyle = "rgba(0,0,0,.22)";
  c.fillRect(x - 4, y - 1, 8, 2);
  if (f == "gota") {
    const s = Math.floor(t / 420) % 2;
    r(-4, -3, 8, 3, a);
    r(-3, -6 + s, 6, 4, a);
    r(-1, -8 + s, 2, 2, a);
    r(0, -9 + s, 1, 1, a);
    r(-1, -5 + s, 1, 2, b);
    r(2, -5 + s, 1, 2, b);
  } else if (f == "can") {
    r(-4, -5, 7, 3, a);
    r(-4, -2, 1, 2 - w, a);
    r(-2, -2, 1, 1 + w, a);
    r(1, -2, 1, 2 - w, a);
    r(2, -8, 4, 4, a);
    r(5, -6, 2, 2, b);
    r(2, -9, 1, 2, oxSh(a, -0.3));
    r(5, -9, 1, 1, oxSh(a, -0.3));
    r(4, -7, 1, 1, "#15121d");
    r(-6, -7 + (Math.floor(t / 200) % 2), 2, 2, k == "zorro" ? b : a);
  } else if (f == "ave") {
    const v = OXV.mov ? 6 + Math.round(Math.sin(t / 120)) : 0,
      al = OXV.mov && Math.floor(t / 110) % 2;
    r(-3, -5 - v, 6, 4, a);
    r(1, -8 - v, 4, 4, a);
    r(5, -7 - v, 2, 1, b);
    r(3, -7 - v, 1, 1, "#ffffff");
    r(-5, -4 - v, 2, 2, a);
    if (al) r(-2, -9 - v, 3, 4, oxSh(a, 0.2));
    if (!v) r(0, -1, 1, 1, b);
  } else if (f == "tor") {
    r(-4, -5, 7, 3, a);
    r(-3, -6, 5, 1, a);
    r(-3, -5, 1, 1, b);
    r(0, -5, 1, 1, b);
    r(3, -4, 3, 2, b);
    r(5, -4, 1, 1, "#15121d");
    r(-4 + w, -2, 1, 2, b);
    r(1 - w, -2, 1, 2, b);
  } else if (f == "rob") {
    r(-3, -5, 6, 4, a);
    r(-3, -10, 7, 5, a);
    r(-1, -8, 1, 2, b);
    r(2, -8, 1, 2, b);
    r(0, -12, 1, 2, "#8a93a3");
    r(0, -13, 1, 1, Math.floor(t / 400) % 2 ? "#e8312f" : b);
    r(-2, -1, 1, 1 - w, "#8a93a3");
    r(1, -1, 1, 1, "#8a93a3");
  } else {
    // Vuelan a la altura del hombro
    const v = 9 + Math.round(Math.sin(t / 260) * 2);
    if (f == "pez") {
      r(-3, -4 - v, 7, 4, a);
      r(4, -3 - v, 1, 2, a);
      r(-5, -5 - v, 2, 2, b);
      r(-5, -2 - v, 2, 2, b);
      r(2, -3 - v, 1, 1, "#15121d");
      r(-1, -6 - v - (Math.floor(t / 160) % 2), 3, 2, b);
    } else {
      r(-3, -4 - v, 6, 3, a);
      r(2, -7 - v, 4, 4, a);
      r(5, -5 - v, 2, 1, b);
      r(4, -6 - v, 1, 1, "#ffffff");
      r(3, -8 - v, 1, 1, b);
      r(-6, -3 - v, 3, 1, a);
      r(-7, -4 - v, 1, 1, b);
      r(-2, -8 - v + (Math.floor(t / 150) % 2) * 3, 3, 4, b);
    }
  }
}
function oxVesExtra(R, t) {
  const L = [],
    T = OXT,
    mv = Math.abs(OXS.px - OXV.lx) + Math.abs(OXS.py - OXV.ly) > 0.001;
  OXV.lx = OXS.px;
  OXV.ly = OXS.py;
  // Estela
  const es = OXEST[CFG.est] && CFG.anim ? CFG.est : null;
  if (es) {
    if (mv && t - OXV.ult > 150) {
      OXV.ult = t;
      OXV.tr.push([OXS.px + Math.random() * 0.5 - 0.25, OXS.py + Math.random() * 0.2, t, (Math.random() * 9) | 0]);
      if (OXV.tr.length > 14) OXV.tr.shift();
    }
    OXV.tr = OXV.tr.filter((q) => t - q[2] < 1700 && t >= q[2]);
    OXV.tr.forEach((q) => {
      const v = (t - q[2]) / 1700,
        col = OXEST[es][1][q[3] % OXEST[es][1].length];
      L.push({
        x: q[0],
        y: q[1] - 0.05,
        pinta: (c, CX, CY) => {
          const x = Math.round(q[0] * T) - CX,
            y = Math.round(q[1] * T) + 3 - CY - (es == "tinta" ? 0 : Math.round(v * 9));
          c.globalAlpha = 1 - v;
          c.fillStyle = col;
          if (es == "notas") {
            c.fillRect(x, y, 2, 2);
            c.fillRect(x + 1, y - 4, 1, 4);
            c.fillRect(x + 2, y - 4, 1, 1);
          } else if (es == "estrellas") {
            c.fillRect(x, y - 1, 1, 3);
            c.fillRect(x - 1, y, 3, 1);
          } else if (es == "tinta") {
            c.fillRect(x - 1, y, 3, 1);
            c.fillRect(x, y - 1, 1, 1);
          } else c.fillRect(x, y, es == "chispas" ? 1 : 2, es == "hojas" ? 1 : 2);
          c.globalAlpha = 1;
        },
      });
    });
  }
  // Mascota: te sigue a paso y medio
  const m = OXMASC[CFG.mas] ? CFG.mas : null;
  if (m) {
    if (OXV.x == null || Math.abs(OXV.x - OXS.px) > 7) {
      OXV.x = OXS.px - 0.9;
      OXV.y = OXS.py + 0.15;
    }
    const dx = OXS.px - OXV.x,
      dy = OXS.py - OXV.y,
      di = Math.hypot(dx, dy);
    OXV.mov = di > 1.05;
    if (OXV.mov) {
      const p = Math.min(0.09, (di - 1) * 0.14);
      OXV.x += (dx / di) * p;
      OXV.y += (dy / di) * p;
      if (Math.abs(dx) > 0.1) OXV.d = dx > 0 ? 1 : -1;
    }
    L.push({ x: OXV.x, y: OXV.y + 0.2, pinta: (c, CX, CY, tt) => oxMascPinta(c, Math.round(OXV.x * T) - CX, Math.round(OXV.y * T) + 4 - CY, OXV.d, tt, m) });
  }
  // Guirnaldas en la pared del fondo
  const D = ["luc", "ban", "far", "hie", "neo"].filter((k) => oxDeco(k));
  if (D.length)
    L.push({
      x: 0,
      y: -9,
      pinta: (c, CX, CY, tt) => {
        const W = R.N * T,
          y0 = -OXWH + 2 - CY,
          PC = ["#e8312f", "#ffd52e", "#3dbfb0", "#2a7fd4", "#ff3d8b"];
        D.forEach((k) => {
          if (k == "neo") {
            const x = 7.5 * T - CX,
              on2 = Math.floor(tt / 90) % 37 != 0;
            c.fillStyle = "#15121d";
            c.fillRect(x - 23, y0 - 9, 46, 9);
            c.fillStyle = on2 ? "#ff3d8b" : "#5e1f3a";
            c.fillRect(x - 22, y0 - 8, 44, 1);
            c.fillRect(x - 22, y0 - 2, 44, 1);
            c.font = "bold 6px monospace";
            c.textAlign = "center";
            c.fillStyle = on2 ? "#8fe0ff" : "#2a4a5a";
            c.fillText(String(S.sn || "").slice(0, 10).toUpperCase(), x, y0 - 3);
            return;
          }
          for (let i = 0, x = 3; x < W - 3; i++, x += k == "far" ? 22 : k == "hie" ? 4 : 8) {
            const y = y0 + Math.round(Math.abs(Math.sin((x / 40) * Math.PI)) * 4);
            if (k == "luc") {
              c.fillStyle = "#1c1c22";
              c.fillRect(x - CX - 4, y, 8, 1);
              c.fillStyle = (i + Math.floor(tt / 500)) % 3 ? PC[i % 5] : "#ffffff";
              c.fillRect(x - CX, y + 1, 2, 2);
            } else if (k == "ban") {
              c.fillStyle = PC[(i + 1) % 5];
              c.fillRect(x - CX - 2, y, 5, 2);
              c.fillRect(x - CX - 1, y + 2, 3, 2);
              c.fillRect(x - CX, y + 4, 1, 1);
            } else if (k == "far") {
              c.fillStyle = PC[i % 2 ? 1 : 0];
              c.fillRect(x - CX - 2, y + 1, 6, 6);
              c.fillRect(x - CX - 3, y + 2, 8, 4);
              c.fillStyle = "rgba(255,255,255,.35)";
              c.fillRect(x - CX - 1, y + 2, 2, 4);
            } else {
              const h = 2 + (oxH32("hi" + i) % 8);
              c.fillStyle = i % 2 ? "#2f7a45" : "#3f9a58";
              c.fillRect(x - CX, y0 - 1, 3, h);
              c.fillRect(x - CX - 1, y0 + h - 2, 4, 1);
            }
          }
        });
      },
    });
  return L;
}
