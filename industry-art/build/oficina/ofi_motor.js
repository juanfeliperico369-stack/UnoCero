// Origen: módulo de oficina de la rama claude/industry-art-v40-final (src/mod/z_ofi.js).
// Oficina en píxeles: tu oficina en vista cenital y los departamentos en perspectiva, con pasillo y edificio
const OXS = { modo: "sala", sala: "ofi", px: 5.5, py: 5.5, ruta: [], obj: null, dir: 0, paso: 0, dist: 0, raf: 0, ult: 0, t0: 0, hits: [], prompt: null, bur: [], ev: [], full: 0, vuelta: 0, ver: 0, room: null, rk: "", gato: null, npc: [], anc: {}, k: 3, lw: 0, lh: 0, c0: null, f0: null, a0: null };
const OX_WH = 34;
let OXX = 0,
  OXY = 0;
const oxT = (e, n, f, p) => tx4(e, n, f, p);
const oxN = (a) => tx4(a[0], a[1], a[2], a[3]);

// Paletas para personalizar
const OXPI = [
  [["Madera clara", "Light wood", "Bois clair", "Madeira clara"], "#c99a63", "#b98a55", "tabla"],
  [["Madera oscura", "Dark wood", "Bois foncé", "Madeira escura"], "#7d4d2c", "#6b4024", "tabla"],
  [["Baldosa ajedrez", "Checkered tile", "Damier", "Piso xadrez"], "#ebe5d8", "#3d4049", "ajedrez"],
  [["Mármol", "Marble", "Marbre", "Mármore"], "#dedcd5", "#bdbab2", "marmol"],
  [["Alfombra azul", "Blue carpet", "Moquette bleue", "Carpete azul"], "#3f5f9e", "#37558f", "liso"],
  [["Concreto", "Concrete", "Béton", "Concreto"], "#9b9b97", "#8b8b87", "liso"],
  [["Parqué", "Parquet", "Parquet", "Parquê"], "#b27c42", "#946433", "parque"],
  [["Neón", "Neon", "Néon", "Neon"], "#1c1d3b", "#3df2ff", "neon"],
  [["Terracota", "Terracotta", "Terre cuite", "Terracota"], "#c0663f", "#a95633", "ajedrez"],
  [["Moqueta verde", "Green carpet", "Moquette verte", "Carpete verde"], "#3e7a55", "#36704c", "liso"],
];
const OXPA = [
  [["Crema", "Cream", "Crème", "Creme"], "#efe6d2", ""],
  [["Menta", "Mint", "Menthe", "Menta"], "#cfe8d8", ""],
  [["Pizarra", "Slate", "Ardoise", "Ardósia"], "#5e6c83", ""],
  [["Ladrillo", "Brick", "Brique", "Tijolo"], "#b4573c", "ladrillo"],
  [["Papel floral", "Floral paper", "Papier fleuri", "Papel floral"], "#ead6de", "puntos"],
  [["Madera", "Wood", "Bois", "Madeira"], "#a8774a", "tablas"],
  [["Blanco", "White", "Blanc", "Branco"], "#f4f3ef", ""],
  [["Grafito", "Graphite", "Graphite", "Grafite"], "#3b3e46", ""],
  [["Durazno", "Peach", "Pêche", "Pêssego"], "#f3c7a6", ""],
  [["Azul cielo", "Sky blue", "Bleu ciel", "Azul-céu"], "#bcd9f0", "puntos"],
];
const OXMU = [
  [["Roble", "Oak", "Chêne", "Carvalho"], "#b5834f"],
  [["Nogal", "Walnut", "Noyer", "Nogueira"], "#7a4f2e"],
  [["Blanco", "White", "Blanc", "Branco"], "#e6e5e0"],
  [["Negro", "Black", "Noir", "Preto"], "#34363c"],
  [["Cromo", "Chrome", "Chrome", "Cromo"], "#aab4bf"],
  [["Cerezo", "Cherry", "Merisier", "Cerejeira"], "#9b3f30"],
  [["Pino", "Pine", "Pin", "Pinho"], "#d9b47c"],
];
const OXAL = [
  [["Sin alfombra", "No rug", "Sans tapis", "Sem tapete"], ""],
  [["Roja", "Red", "Rouge", "Vermelho"], "#a63b3b"],
  [["Azul", "Blue", "Bleu", "Azul"], "#3b5aa6"],
  [["Verde", "Green", "Vert", "Verde"], "#3b8a5c"],
  [["Dorada", "Gold", "Dorée", "Dourado"], "#c69a30"],
  [["Persa", "Persian", "Persan", "Persa"], "#8a2f3d"],
  [["Morada", "Purple", "Violet", "Roxo"], "#6a3fa0"],
];
const OXSO = ["#6c4fd8", "#c0392b", "#2d8a62", "#2f5fa8", "#c98a2b", "#4a4d55", "#d77aa5"];
const OXRO = ["#3a6fd8", "#d84a3a", "#2fa36b", "#f2b632", "#8a4fd8", "#ef7fb0", "#3ac2d8", "#ecebe6", "#333944", "#a5652a", "#1f7a7a", "#7a1f3d"];
const OXPE = ["#2b1d14", "#5b3a22", "#a0602a", "#dcb76c", "#e9e4d6", "#151515", "#b8402f", "#6b6b7a", "#3f62c8", "#d0507a"];
const OXPL = ["#f6d4b6", "#eab68e", "#c98f63", "#a2683f", "#7b4b2b", "#58341f"];
const OXES = [
  ["Corto", "Short", "Court", "Curto"],
  ["Largo", "Long", "Long", "Longo"],
  ["Moño", "Bun", "Chignon", "Coque"],
  ["Rapado", "Shaved", "Rasé", "Raspado"],
  ["Gorra", "Cap", "Casquette", "Boné"],
  ["Sombrero", "Hat", "Chapeau", "Chapéu"],
];
// Decoración: clave, nombre, año desde el que existe
const OXDE = [
  ["pla", ["Plantas", "Plants", "Plantes", "Plantas"], 1700],
  ["pos", ["Pósters de tus obras", "Posters of your works", "Affiches de tes œuvres", "Pôsteres das suas obras"], 1700],
  ["rel", ["Reloj de pared", "Wall clock", "Horloge murale", "Relógio de parede"], 1700],
  ["lam", ["Lámpara de pie", "Floor lamp", "Lampadaire", "Luminária de chão"], 1700],
  ["glo", ["Globo terráqueo", "Globe", "Globe terrestre", "Globo terrestre"], 1700],
  ["cua", ["Cuadro", "Painting", "Tableau", "Quadro"], 1700],
  ["est", ["Estatua", "Statue", "Statue", "Estátua"], 1700],
  ["gat", ["Gato de la oficina", "Office cat", "Chat du bureau", "Gato do escritório"], 1700],
  ["acu", ["Acuario", "Aquarium", "Aquarium", "Aquário"], 1850],
  ["exp", ["Máquina expendedora", "Vending machine", "Distributeur", "Máquina de lanches"], 1950],
];
// Salas: nombre, color y suelo/pared por defecto
const OXSA = {
  ofi: [["Mi oficina", "My office", "Mon bureau", "Meu escritório"], "#35d0ba", 0, 0],
  pas: [["Pasillo", "Hallway", "Couloir", "Corredor"], "#9aa4b8", 5, 6],
  cre: [["Creación", "Creation", "Création", "Criação"], "#ff9f43", 6, 0],
  neg: [["Negocios", "Business", "Affaires", "Negócios"], "#ffc857", 4, 2],
  tal: [["Talentos", "Talent", "Talents", "Talentos"], "#a78bfa", 1, 4],
  mun: [["Mundo", "World", "Monde", "Mundo"], "#4da3ff", 2, 9],
};
// Estaciones: nombre en cuatro idiomas y qué abre (las mismas pantallas del juego)
const OXST = {
  crea: [["Escritorio de creación: nueva obra", "Creation desk: new work", "Bureau de création : nouvelle œuvre", "Mesa de criação: nova obra"], () => act("npm")],
  proy: [["Tablero de proyectos", "Project board", "Tableau des projets", "Quadro de projetos"], () => oxIr(1, 0)],
  neg: [["Mesa de negocios", "Business desk", "Bureau des affaires", "Mesa de negócios"], () => oxIr(4, 0)],
  tro: [["Vitrina de trofeos", "Trophy cabinet", "Vitrine des trophées", "Vitrine de troféus"], () => oxIr(5, 7)],
  arc: [["Archivo de obras", "Works archive", "Archives des œuvres", "Arquivo de obras"], () => oxIr(1, 1)],
  tal: [["Sala de talentos", "Talent lounge", "Salon des talents", "Sala de talentos"], () => oxIr(2, 0)],
  mapa: [["Mapa del mundo", "World map", "Carte du monde", "Mapa do mundo"], () => oxIr(3, 14)],
  cal: [["Calendario", "Calendar", "Calendrier", "Calendário"], () => oxIr(3, 3)],
  pers: [["Personal de planta", "Office staff", "Personnel", "Equipe da casa"], () => oxIr(2, 1)],
  puerta: [["Puerta al pasillo", "Door to the hallway", "Porte du couloir", "Porta do corredor"], () => oxSala("pas", 1)],
  dpas: [["Volver al pasillo", "Back to the hallway", "Retour au couloir", "Voltar ao corredor"], () => oxSala("pas", 1)],
  dofi: [["Mi oficina", "My office", "Mon bureau", "Meu escritório"], () => oxSala("ofi", 1)],
  dcre: [["Departamento de Creación", "Creation department", "Département Création", "Departamento de Criação"], () => oxSala("cre", 1)],
  dneg: [["Departamento de Negocios", "Business department", "Département Affaires", "Departamento de Negócios"], () => oxSala("neg", 1)],
  dtal: [["Departamento de Talentos", "Talent department", "Département Talents", "Departamento de Talentos"], () => oxSala("tal", 1)],
  dmun: [["Departamento del Mundo", "World department", "Département Monde", "Departamento do Mundo"], () => oxSala("mun", 1)],
  asc: [["Ascensor: ver el edificio", "Elevator: building view", "Ascenseur : vue de l'immeuble", "Elevador: ver o prédio"], () => oxModo("edi")],
  guion: [["Mesa de guionistas", "Writers' table", "Table des scénaristes", "Mesa de roteiristas"], () => oxIr(1, 4)],
  mat: [["Material y derechos", "Material and rights", "Matériel et droits", "Material e direitos"], () => oxIr(1, 3)],
  fran: [["Franquicias", "Franchises", "Franchises", "Franquias"], () => oxIr(1, 2)],
  tax: [["Taxonomía", "Taxonomy", "Taxonomie", "Taxonomia"], () => oxIr(1, 5)],
  fin: [["Finanzas", "Finances", "Finances", "Finanças"], () => oxIr(4, 0)],
  banco: [["Caja fuerte y banco", "Safe and bank", "Coffre et banque", "Cofre e banco"], () => oxIr(4, 1)],
  dist: [["Distribución", "Distribution", "Distribution", "Distribuição"], () => oxIr(4, 2)],
  tv: [["Canal de TV", "TV channel", "Chaîne de télé", "Canal de TV"], () => oxIr(4, 3)],
  strm: [["Streaming", "Streaming", "Streaming", "Streaming"], () => oxIr(4, 7)],
  inv: [["Inversiones", "Investments", "Investissements", "Investimentos"], () => oxIr(4, 9)],
  cons: [["Construcciones", "Buildings", "Constructions", "Construções"], () => oxIr(4, 5)],
  junta: [["Sala de juntas: negocios", "Boardroom: deals", "Salle du conseil : affaires", "Sala de reuniões: negócios"], () => oxIr(4, 8)],
  pir: [["Piratería", "Piracy", "Piratage", "Pirataria"], () => oxIr(4, 12)],
  aca: [["Academia", "Academy", "Académie", "Academia"], () => oxIr(2, 2)],
  avat: [["Espejo: tu avatar", "Mirror: your avatar", "Miroir : ton avatar", "Espelho: seu avatar"], () => oxIr(2, 3)],
  cast: [["Escenario de casting", "Casting stage", "Scène de casting", "Palco de elenco"], () => oxIr(2, 0)],
  cart: [["Cartelera", "Box office", "À l'affiche", "Em cartaz"], () => oxIr(3, 0)],
  riv: [["Rivales", "Rivals", "Rivaux", "Rivais"], () => oxIr(3, 1)],
  prem: [["Premios", "Awards", "Prix", "Prêmios"], () => oxIr(3, 2)],
  pren: [["Prensa y revista", "Press and magazine", "Presse et magazine", "Imprensa e revista"], () => oxIr(3, 4)],
  nws: [["Noticias", "News", "Actualités", "Notícias"], () => oxIr(3, 6)],
  rank: [["Rankings", "Rankings", "Classements", "Rankings"], () => oxIr(3, 10)],
  tend: [["Tendencias", "Trends", "Tendances", "Tendências"], () => oxIr(3, 7)],
};

function ofx() {
  if (!S.ofx) {
    const yo = (S.tl || []).find((t) => t.you);
    S.ofx = { mu: 0, al: 1, so: 0, ro: 0, pe: 0, pl: 1, es: yo && /^f/i.test(yo.ge || "") ? 1 : 0, rm: {}, d: { pla: 1, pos: 1, rel: 1, lam: 1, glo: 1, cua: 1 } };
  }
  const o = S.ofx;
  if (!o.rm) o.rm = {};
  if (!o.d) o.d = {};
  return o;
}
const oxRm = (k) => {
  const o = ofx(),
    r = o.rm[k] || {},
    d = OXSA[k];
  return {
    pi: r.pi != null ? r.pi : typeof oxSKDef == "function" ? oxSKDef(k, "pi", d[2]) : d[2],
    pa: r.pa != null ? r.pa : typeof oxSKDef == "function" ? oxSKDef(k, "pa", d[3]) : d[3],
  };
};
const oxDeco = (k) => {
  const d = OXDE.find((x) => x[0] == k);
  return !!ofx().d[k] && (!d || yr() >= d[2]);
};
function oxIr(t, s) {
  if (typeof tutTabs == "function" && !tutTabs().includes(t)) {
    toast(oxT("Esa sección se abre más adelante en la guía", "That section unlocks later in the guide", "Cette section s'ouvre plus tard dans le guide", "Essa seção abre mais adiante no guia"));
    return;
  }
  OXS.vuelta = 1;
  if (OXS.full) oxFull(0);
  irA(t, s);
}
function oxH32(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
// Era de las máquinas: pluma, máquina de escribir, monitor de tubo, pantalla plana, holograma
const oxMaq = (y) => (y < 1870 ? 0 : y < 1980 ? 1 : y < 2000 ? 2 : y < 2080 ? 3 : 4);

// ---------- Dibujo en píxeles ----------
const OXSH = new Map();
function oxSh(h, f) {
  const k = h + f;
  let v = OXSH.get(k);
  if (v) return v;
  const n = parseInt(h.slice(1), 16),
    t = f < 0 ? 0 : 255,
    p = Math.abs(f),
    m = (x) => Math.round(x + (t - x) * p);
  v = "#" + ((1 << 24) | (m(n >> 16) << 16) | (m((n >> 8) & 255) << 8) | m(n & 255)).toString(16).slice(1);
  OXSH.set(k, v);
  return v;
}
const oxTri = (h) => [oxSh(h, 0.18), oxSh(h, -0.05), oxSh(h, -0.27)];
const oxP = (gx, gy, h) => [OXX + (gx - gy) * 8, OXY + (gx + gy) * 4 - (h || 0)];
const oxPR = (a, h) => oxP(a, 0, h);
const oxPL = (a, h) => oxP(0, a, h);
function oxPoly(c, p, col) {
  let x0 = 1e9,
    x1 = -1e9;
  for (const q of p) {
    if (q[0] < x0) x0 = q[0];
    if (q[0] > x1) x1 = q[0];
  }
  c.fillStyle = col;
  x0 = Math.floor(x0);
  x1 = Math.ceil(x1);
  const n = p.length;
  for (let x = x0; x < x1; x++) {
    const xc = x + 0.5;
    let lo = 1e9,
      hi = -1e9;
    for (let i = 0; i < n; i++) {
      const a = p[i],
        b = p[(i + 1) % n];
      if ((a[0] <= xc && b[0] >= xc) || (b[0] <= xc && a[0] >= xc)) {
        if (a[0] == b[0]) {
          lo = Math.min(lo, a[1], b[1]);
          hi = Math.max(hi, a[1], b[1]);
        } else {
          const y = a[1] + ((b[1] - a[1]) * (xc - a[0])) / (b[0] - a[0]);
          if (y < lo) lo = y;
          if (y > hi) hi = y;
        }
      }
    }
    const l = Math.round(lo),
      h = Math.round(hi);
    if (h > l) c.fillRect(x, l, 1, h - l);
  }
}
function oxLin(c, a, b, col) {
  c.fillStyle = col;
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    n = Math.max(1, Math.round(Math.max(Math.abs(dx), Math.abs(dy))));
  for (let i = 0; i <= n; i++) c.fillRect(Math.round(a[0] + (dx * i) / n), Math.round(a[1] + (dy * i) / n), 1, 1);
}
const oxR = (c, x, y, w, h, col) => {
  c.fillStyle = col;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};
// Caja isométrica: tapa, cara izquierda (hacia y) y cara derecha (hacia x)
function oxCaja(c, x, y, w, d, h, z, col) {
  const t = z + h,
    a = oxP(x, y, t),
    b = oxP(x + w, y, t),
    e = oxP(x + w, y + d, t),
    f = oxP(x, y + d, t);
  oxPoly(c, [f, e, oxP(x + w, y + d, z), oxP(x, y + d, z)], col[1]);
  oxPoly(c, [e, b, oxP(x + w, y, z), oxP(x + w, y + d, z)], col[2]);
  oxPoly(c, [a, b, e, f], col[0]);
}
// Rectángulo sobre una pared (R: la de fondo a la derecha; L: la de fondo a la izquierda)
function oxMur(c, m, a, b, h0, h1, col) {
  const P = m == "R" ? oxPR : oxPL;
  oxPoly(c, [P(a, h1), P(b, h1), P(b, h0), P(a, h0)], col);
}
const oxMurP = (m, a, h) => (m == "R" ? oxPR(a, h) : oxPL(a, h));

// Personaje: pies en (sx, sy). dir 0 frente-derecha, 1 frente-izquierda, 2 espalda-derecha, 3 espalda-izquierda
function oxPer(c, sx, sy, p, t) {
  const f = p.dir & 1 ? -1 : 1,
    bk = p.dir >= 2,
    X = Math.round(sx),
    Y = Math.round(sy),
    R = (dx, dy, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(f > 0 ? X + dx : X - dx - w, Y + dy, w, h);
    },
    ropa = p.ropa,
    osc = oxSh(ropa, -0.28),
    pie = p.piel,
    pelo = p.pelo,
    a = p.anda ? p.paso & 1 : 0,
    tec = p.tec ? Math.floor(t / 140 + (p.sem || 0)) & 1 : 0,
    up = p.sent ? 2 : 0;
  if (!p.sent) {
    c.fillStyle = "rgba(0,0,0,.22)";
    c.fillRect(X - 3, Y - 1, 7, 2);
    R(-2, -5 + (p.anda && a ? -1 : 0), 2, 5 - (p.anda && a ? 1 : 0), p.pant);
    R(1, -5 + (p.anda && !a ? -1 : 0), 2, 5 - (p.anda && !a ? 1 : 0), oxSh(p.pant, -0.2));
    R(-2, -1 + (p.anda && a ? -1 : 0), 2, 1, "#222");
    R(1, -1 + (p.anda && !a ? -1 : 0), 2, 1, "#222");
  }
  const tY = -10 - up;
  R(-3, tY, 6, 5, ropa);
  R(2, tY, 1, 5, osc);
  if (!bk) R(-1, tY, 2, 1, oxSh(ropa, 0.35));
  const sw = p.anda ? (a ? 1 : -1) : 0;
  if (p.sent && p.tec) {
    R(-4, tY + 1 - tec, 1, 3, ropa);
    R(3, tY + tec, 1, 3, osc);
    if (!bk) {
      R(-4, tY + 4 - tec, 1, 1, pie);
      R(3, tY + 3 + tec, 1, 1, pie);
    }
  } else {
    R(-4, tY + sw, 1, 4, ropa);
    R(3, tY - sw, 1, 4, osc);
    R(-4, tY + 4 + sw, 1, 1, pie);
    R(3, tY + 4 - sw, 1, 1, pie);
  }
  const hY = tY - 5;
  R(-2, hY, 5, 5, pie);
  R(-2, hY + 4, 5, 1, oxSh(pie, -0.12));
  if (!bk) {
    R(-1, hY + 2, 1, 1, "#262a33");
    R(1, hY + 2, 1, 1, "#262a33");
  }
  const es = p.es | 0;
  if (es == 5) {
    R(-3, hY, 7, 1, p.som || "#2b2b2b");
    R(-2, hY - 3, 5, 3, p.som || "#2b2b2b");
    R(-2, hY - 1, 5, 1, "#8a2b2b");
    if (bk) R(-2, hY + 1, 5, 2, pelo);
    return;
  }
  if (es == 3) {
    R(-3, hY + 1, 1, 2, pelo);
    if (bk) R(-2, hY + 2, 5, 2, pelo);
    return;
  }
  R(-2, hY - 1, 5, 2, pelo);
  R(-3, hY, 1, 3, pelo);
  if (!bk) R(-2, hY + 1, 2, 1, pelo);
  if (bk) R(-2, hY, 5, 4, pelo);
  if (es == 1) {
    R(-3, hY + 2, 1, 5, pelo);
    R(3, hY + 1, 1, 5, pelo);
    if (bk) R(-2, hY + 4, 5, 3, pelo);
  } else if (es == 2) R(0, hY - 3, 2, 2, pelo);
  else if (es == 4) {
    R(-2, hY - 2, 5, 2, p.gor || "#d84a3a");
    R(f > 0 ? 3 : 3, hY - 1, 2, 1, p.gor || "#d84a3a");
  }
}
// La gente del juego usa solo la ropa original: así nadie cambia de aspecto cuando se añaden colores nuevos
const OXRON = OXRO.length;
// Aspecto estable de una persona del juego según su nombre
function oxLook(n, ge, y) {
  const h = oxH32(String(n || "x")),
    mu = /^f/i.test(ge || "");
  return {
    piel: OXPL[h % OXPL.length],
    pelo: OXPE[(h >>> 4) % 8],
    ropa: OXRO[(h >>> 8) % OXRON],
    pant: ["#2b3346", "#3b3b3b", "#4a3a2a", "#23304f"][(h >>> 12) & 3],
    es: mu ? [1, 2, 1, 4][(h >>> 14) & 3] : y < 1935 && (h >>> 16) % 3 == 0 ? 5 : [0, 0, 3, 4][(h >>> 14) & 3],
    gor: OXRO[(h >>> 18) % OXRON],
  };
}
function oxYo() {
  const o = ofx();
  return { piel: OXPL[o.pl % OXPL.length], pelo: OXPE[o.pe % OXPE.length], ropa: OXRO[o.ro % OXRO.length], pant: "#2b3346", es: o.es, gor: OXRO[(o.ro + 3) % OXRO.length], som: "#2b2b2b" };
}

// ---------- Salas ----------
function oxTrab() {
  // Personal de planta y equipo de las obras en producción
  const L = [];
  (S.stf || []).forEach((x) => L.push({ n: x.n, r: "stf", sr: x.r, ge: x.ge }));
  S.pj
    .filter((p) => p.st == 0)
    .forEach((p) => {
      Object.keys(p.crew || {}).forEach((r) => {
        const t = S.tl[p.crew[r]];
        if (t && !t.dead && !L.some((z) => z.id === t.id)) L.push({ n: t.n, id: t.id, ge: t.ge, r: +r, pj: p.id });
      });
    });
  return L;
}
function oxSalaDef(k) {
  if (k == "ofi") return oxSalaTD();
  const y = yr(),
    I = [],
    seats = [],
    F = (o) => I.push(o),
    W = (o) => I.push(Object.assign({ mur: 1 }, o));
  let N = 10,
    M = 10,
    ent = [1, 1];
  if (k == "ofi") {
    W({ m: "R", k: "ven", a: 0.5, b: 2.2, h0: 10, h1: 27 });
    W({ m: "R", k: "pizarra", a: 2.6, b: 4.8, h0: 9, h1: 26, st: "proy" });
    W({ m: "R", k: "cal", a: 5.15, b: 5.85, h0: 12, h1: 22, st: "cal" });
    if (oxDeco("rel")) W({ m: "R", k: "reloj", a: 5.2, b: 5.8, h0: 25, h1: 31 });
    if (!oxDeco("exp")) W({ m: "R", k: "ven", a: 8.3, b: 9.8, h0: 10, h1: 27 });
    else W({ m: "R", k: "ven", a: 8.2, b: 8.95, h0: 12, h1: 27 });
    W({ m: "L", k: "puerta", a: 0.9, b: 2.1, h0: 0, h1: 23, st: "puerta" });
    if (oxDeco("cua")) W({ m: "L", k: "cua", a: 2.3, b: 2.85, h0: 11, h1: 21 });
    W({ m: "L", k: "mapa", a: 5.4, b: 8.1, h0: 10, h1: 26, st: "mapa" });
    if (oxDeco("pos")) W({ m: "L", k: "poster", a: 8.5, b: 9.6, h0: 9, h1: 24, i: 0 });
    F({ k: "estante", x: 0, y: 3, w: 0.8, d: 2, h: 21, st: "arc" });
    F({ k: "mueble", x: 0, y: 5.6, w: 0.7, d: 2.4, h: 7, st: "mapa", glo: oxDeco("glo") });
    F({ k: "vitrina", x: 6, y: 0, w: 2, d: 0.8, h: 22, st: "tro" });
    F({ k: "mesa", x: 2, y: 3, w: 2, d: 1, h: 7, st: "crea", maq: 1 });
    F({ k: "mesa", x: 6, y: 3, w: 2, d: 1, h: 7, st: "neg", tel: 1, libro: 1 });
    F({ k: "mesa", x: 1, y: 7, w: 3, d: 1, h: 7, st: "pers", maqs: [1.5, 2.5, 3.5] });
    seats.push([1, 8, 2], [2, 8, 2], [3, 8, 2]);
    F({ k: "sofa", x: 6, y: 7.1, w: 3, d: 0.9, h: 4, st: "tal" });
    if (oxDeco("pla")) {
      F({ k: "planta", x: 0.2, y: 0.2, w: 0.5, d: 0.5, h: 3 });
      F({ k: "planta", x: 9.25, y: 9.25, w: 0.5, d: 0.5, h: 3 });
      F({ k: "planta", x: 0.2, y: 9.25, w: 0.5, d: 0.5, h: 3 });
    }
    if (oxDeco("exp")) F({ k: "expende", x: 9.1, y: 0.1, w: 0.8, d: 0.8, h: 20 });
    if (oxDeco("acu")) F({ k: "acuario", x: 9.15, y: 3, w: 0.75, d: 1.7, h: 5 });
    if (oxDeco("lam")) F({ k: "lampara", x: 5.3, y: 3.3, w: 0.4, d: 0.4, h: 15 });
    if (oxDeco("est")) F({ k: "estatua", x: 9.2, y: 6.1, w: 0.6, d: 0.6, h: 5 });
    ent = [1, 2];
  } else if (k == "pas") {
    N = 14;
    M = 4;
    [
      ["dofi", 0.8, "ofi"],
      ["dcre", 3.3, "cre"],
      ["dneg", 5.8, "neg"],
      ["dtal", 8.3, "tal"],
      ["dmun", 10.8, "mun"],
    ].forEach((d) => W({ m: "R", k: "puerta", a: d[1], b: d[1] + 1.4, h0: 0, h1: 23, st: d[0], col: OXSA[d[2]][1], sala: d[2] }));
    W({ m: "L", k: "ascensor", a: 1, b: 2.7, h0: 0, h1: 25, st: "asc" });
    if (oxDeco("pla")) {
      F({ k: "planta", x: 2.45, y: 0.15, w: 0.5, d: 0.5, h: 3 });
      F({ k: "planta", x: 7.45, y: 0.15, w: 0.5, d: 0.5, h: 3 });
      F({ k: "planta", x: 12.6, y: 0.15, w: 0.5, d: 0.5, h: 3 });
    }
    F({ k: "banca", x: 4.9, y: 0.1, w: 0.7, d: 0.6, h: 4 });
    F({ k: "banca", x: 9.9, y: 0.1, w: 0.7, d: 0.6, h: 4 });
    if (oxDeco("exp")) F({ k: "expende", x: 13.1, y: 0.1, w: 0.8, d: 0.8, h: 20 });
    ent = [1, 1];
  } else if (k == "cre") {
    W({ m: "R", k: "pizarra", a: 0.6, b: 3.4, h0: 8, h1: 26, st: "proy" });
    W({ m: "R", k: "ven", a: 4, b: 5.4, h0: 10, h1: 27 });
    W({ m: "R", k: "poster", a: 6, b: 7.1, h0: 9, h1: 24, i: 0, st: "fran" });
    W({ m: "R", k: "poster", a: 7.5, b: 8.6, h0: 9, h1: 24, i: 1, st: "fran" });
    W({ m: "L", k: "puerta", a: 0.9, b: 2.1, h0: 0, h1: 23, st: "dofi" });
    W({ m: "L", k: "tax", a: 5.6, b: 7.6, h0: 10, h1: 25, st: "tax" });
    F({ k: "estante", x: 0, y: 3, w: 0.8, d: 2, h: 18, st: "mat" });
    F({ k: "mesa", x: 3, y: 4, w: 3, d: 1.4, h: 7, st: "guion", maqs: [3.5, 4.5, 5.5], maqs2: [3.5, 4.5, 5.5] });
    seats.push([3, 6, 2], [4, 6, 2], [5, 6, 3], [3, 3, 0], [4, 3, 0], [5, 3, 1]);
    F({ k: "mesa", x: 7, y: 7, w: 2, d: 1, h: 7, st: "crea", maq: 1 });
    if (y >= 1895) F({ k: "camara", x: 8.2, y: 3.2, w: 0.6, d: 0.6, h: 14 });
    else F({ k: "atril", x: 8.2, y: 3.2, w: 0.6, d: 0.6, h: 10 });
    if (oxDeco("pla")) F({ k: "planta", x: 0.2, y: 9.25, w: 0.5, d: 0.5, h: 3 });
  } else if (k == "neg") {
    W({ m: "R", k: "grafica", a: 0.6, b: 3.2, h0: 9, h1: 25, st: "fin" });
    W({ m: "R", k: "ven", a: 3.8, b: 5.2, h0: 10, h1: 27 });
    W({ m: "R", k: "pantalla", a: 5.8, b: 8, h0: 10, h1: 24, st: y >= 2005 ? "strm" : y >= 1950 ? "tv" : "dist" });
    W({ m: "R", k: "aviso", a: 8.5, b: 9.5, h0: 12, h1: 22, st: "pir" });
    W({ m: "L", k: "puerta", a: 0.9, b: 2.1, h0: 0, h1: 23, st: "dofi" });
    W({ m: "L", k: "plano", a: 5.2, b: 7.8, h0: 9, h1: 24, st: "cons" });
    F({ k: "caja", x: 0.05, y: 3, w: 0.9, d: 0.9, h: 11, st: "banco" });
    F({ k: "mesa", x: 2, y: 5, w: 2, d: 1, h: 7, st: "dist", maqs: [2.5, 3.5] });
    F({ k: "mesa", x: 6, y: 5, w: 2, d: 1, h: 7, st: "inv", maqs: [6.5, 7.5] });
    seats.push([2, 4, 0], [3, 4, 1], [6, 4, 0], [7, 4, 1]);
    F({ k: "mesa", x: 3.5, y: 8, w: 3, d: 1, h: 6, st: "junta", libro: 1 });
    if (oxDeco("pla")) F({ k: "planta", x: 9.25, y: 9.25, w: 0.5, d: 0.5, h: 3 });
  } else if (k == "tal") {
    W({ m: "R", k: "pizarra", a: 0.6, b: 3.4, h0: 9, h1: 25, st: "aca", verde: 1 });
    W({ m: "R", k: "telon", a: 5.6, b: 9.9, h0: 0, h1: 31 });
    W({ m: "L", k: "puerta", a: 0.9, b: 2.1, h0: 0, h1: 23, st: "dofi" });
    W({ m: "L", k: "espejo", a: 3.4, b: 4.6, h0: 4, h1: 27, st: "avat" });
    if (oxDeco("cua")) W({ m: "L", k: "poster", a: 6, b: 7.2, h0: 9, h1: 24, i: 2 });
    F({ k: "tarima", x: 6, y: 0.4, w: 3.8, d: 2.4, h: 3, st: "cast" });
    seats.push([7, 1, 0, 3], [8, 2, 1, 3]);
    F({ k: "mesa", x: 1, y: 6, w: 2, d: 1, h: 7, st: "pers", maqs: [1.5, 2.5] });
    seats.push([1, 5, 0], [2, 5, 1]);
    F({ k: "sofa", x: 5, y: 8, w: 3, d: 0.9, h: 4, st: "tal" });
    if (oxDeco("pla")) F({ k: "planta", x: 0.2, y: 9.25, w: 0.5, d: 0.5, h: 3 });
  } else if (k == "mun") {
    W({ m: "R", k: "mapa", a: 0.6, b: 4.6, h0: 8, h1: 27, st: "mapa" });
    W({ m: "R", k: "pantalla", a: 5.2, b: 6.8, h0: 11, h1: 23, st: "nws", noti: 1 });
    W({ m: "R", k: "barras", a: 7.2, b: 9.6, h0: 9, h1: 25, st: "rank" });
    W({ m: "L", k: "puerta", a: 0.9, b: 2.1, h0: 0, h1: 23, st: "dofi" });
    W({ m: "L", k: "poster", a: 3.2, b: 4.4, h0: 9, h1: 24, i: 3, st: "prem" });
    W({ m: "L", k: "rivales", a: 5, b: 7.4, h0: 10, h1: 24, st: "riv" });
    W({ m: "L", k: "cal", a: 8.1, b: 8.8, h0: 12, h1: 22, st: "cal" });
    F({ k: "kiosco", x: 2, y: 5, w: 2, d: 0.8, h: 9, st: "pren" });
    F({ k: "marquesina", x: 6, y: 6, w: 2.2, d: 1, h: 13, st: "cart" });
    F({ k: "mueble", x: 8.3, y: 3, w: 0.8, d: 0.8, h: 7, st: "tend", glo: 1 });
    if (oxDeco("pla")) F({ k: "planta", x: 9.25, y: 9.25, w: 0.5, d: 0.5, h: 3 });
  }
  return oxRejilla(k, N, M, I, seats, ent);
}
// Celdas ocupadas y celdas desde donde se usa cada estación
function oxRejilla(k, N, M, I, seats, ent) {
  const G = [];
  for (let i = 0; i < N; i++) G.push(new Array(M).fill(0));
  const ok = (i, j) => i >= 0 && j >= 0 && i < N && j < M;
  I.forEach((o) => {
    if (o.mur) return;
    for (let i = Math.floor(o.x); i < Math.ceil(o.x + o.w - 0.01); i++) for (let j = Math.floor(o.y); j < Math.ceil(o.y + o.d - 0.01); j++) if (ok(i, j)) G[i][j] = 1;
  });
  seats.forEach((s) => ok(s[0], s[1]) && (G[s[0]][s[1]] = 2));
  const ST = {};
  const pon = (st, i, j) => {
    if (!ok(i, j) || G[i][j]) return;
    (ST[st] = ST[st] || []).some((c) => c[0] == i && c[1] == j) || ST[st].push([i, j]);
  };
  I.forEach((o) => {
    if (!o.st) return;
    if (o.mur) {
      let n0 = 0;
      for (let q = Math.floor(o.a); q < Math.ceil(o.b); q++)
        if (q + 0.5 >= o.a && q + 0.5 <= o.b) {
          n0++;
          if (o.m == "R") pon(o.st, q, 0), G[q] && G[q][0] && pon(o.st, q, 1);
          else if (o.m == "E") pon(o.st, N - 1, q), G[N - 1][q] && pon(o.st, N - 2, q);
          else if (o.m == "S") pon(o.st, q, M - 1), G[q] && G[q][M - 1] && pon(o.st, q, M - 2);
          else pon(o.st, 0, q), G[0][q] && pon(o.st, 1, q);
        }
      if (!n0) {
        const q = Math.floor((o.a + o.b) / 2);
        o.m == "R" ? (pon(o.st, q, 0), pon(o.st, q, 1)) : (pon(o.st, 0, q), pon(o.st, 1, q));
      }
    } else {
      const fy = Math.ceil(o.y + o.d - 0.01),
        fx = Math.ceil(o.x + o.w - 0.01);
      for (let i = Math.floor(o.x); i < fx; i++) pon(o.st, i, fy);
      for (let j = Math.floor(o.y); j < fy; j++) pon(o.st, fx, j);
      if (!ST[o.st]) {
        for (let j = Math.floor(o.y); j < fy; j++) pon(o.st, Math.floor(o.x) - 1, j);
        for (let i = Math.floor(o.x); i < fx; i++) pon(o.st, i, Math.floor(o.y) - 1);
      }
    }
  });
  return { k, N, M, I, G, ST, seats, ent };
}
function oxRoom() {
  const rk = OXS.sala + "|" + S.t + "|" + OXS.ver + "|" + (S.stf || []).length + "|" + S.pj.length;
  if (OXS.rk != rk || !OXS.room) {
    OXS.room = oxSalaDef(OXS.sala);
    OXS.rk = rk;
    OXS.cache = null;
    oxGente();
  }
  return OXS.room;
}
// Quién trabaja en cada sala
function oxGente() {
  const R = OXS.room,
    L = oxTrab(),
    y = yr();
  let pool = L;
  if (R.k == "neg") pool = L.filter((z) => z.r == "stf" && z.sr >= 3);
  else if (R.k == "cre") pool = L.filter((z) => z.r != "stf" || z.sr <= 2);
  else if (R.k == "tal") pool = L.filter((z) => z.r == "stf" || z.r == 0 || z.r == 6 || z.r == 7);
  // En tu oficina se sienta primero el personal y, en los puestos libres, tus creativos
  else if (R.k == "ofi") pool = L.filter((z) => z.r == "stf").concat(L.filter((z) => z.r != "stf"));
  else if (R.k == "mun") pool = [];
  R.gente = R.seats.map((s, i) => {
    const z = pool[i];
    if (!z) return null;
    return Object.assign({ x: s[0] + 0.5, y: s[1] + 0.5, dir: s[2], sent: s[3] ? 0 : 1, tec: s[3] ? 0 : 1, baila: s[3] ? 1 : 0, sem: i * 3, z }, oxLook(z.n, z.ge, y));
  });
  const viejos = OXS.npcSala == R.k ? OXS.npc : [];
  OXS.npc = [];
  OXS.npcSala = R.k;
  if (R.k == "pas") {
    L.slice(0, 5).forEach((z, i) => {
      const v = viejos.find((q) => q.z.n == z.n);
      if (v) return OXS.npc.push(v);
      const lk = oxLook(z.n, z.ge, y);
      OXS.npc.push(Object.assign({ x: 3 + i * 2 + 0.5, y: 2.5, ruta: [], dir: 0, paso: 0, dist: 0, z, esp: i * 0.7 }, lk));
    });
  }
  if (oxDeco("gat") && (R.k == "ofi" || R.k == "pas")) {
    if (!OXS.gato || OXS.gato.sala != R.k) OXS.gato = { sala: R.k, x: R.N - 1.5, y: R.M - 1.5, ruta: [], dir: 0, paso: 0, dist: 0, esp: 1 };
  } else OXS.gato = null;
}
function oxLibre(R, i, j) {
  return i >= 0 && j >= 0 && i < R.N && j < R.M && !R.G[i][j];
}
// Camino más corto por la cuadrícula (BFS) hasta cualquiera de las celdas destino
function oxCamino(R, a, b, metas) {
  const N = R.N,
    M = R.M,
    key = (i, j) => i * M + j,
    prev = new Map(),
    meta = new Set(metas.map((m) => key(m[0], m[1]))),
    Q = [[a, b]];
  prev.set(key(a, b), -1);
  if (meta.has(key(a, b))) return [];
  while (Q.length) {
    const [i, j] = Q.shift();
    for (const [di, dj] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const ni = i + di,
        nj = j + dj,
        k2 = key(ni, nj);
      if (!oxLibre(R, ni, nj) || prev.has(k2)) continue;
      prev.set(k2, key(i, j));
      if (meta.has(k2)) {
        const r = [];
        let c = k2;
        while (c != key(a, b)) {
          r.unshift([Math.floor(c / M), c % M]);
          c = prev.get(c);
        }
        return r;
      }
      Q.push([ni, nj]);
    }
  }
  return null;
}
function oxSala(k, pg2) {
  const de = OXS.modo == "edi" ? (yr() < 1880 && k == "ofi" ? "esc" : "asc") : "d" + OXS.sala;
  OXS.modo = "sala";
  OXS.sala = k;
  OXS.ruta = [];
  OXS.obj = null;
  OXS.rk = "";
  const R = oxRoom();
  let e = R.ent;
  const pu = de != "d" + k && R.ST[de];
  if (pu && pu.length) e = pu[Math.floor((pu.length - 1) / 2)];
  OXS.bur = [];
  OXS.cam = null;
  OXS.joy = null;
  OXS.px = e[0] + 0.5;
  OXS.py = e[1] + 0.5;
  OXS.dir = 0;
  if (pg2) oxRefresca();
}
function oxModo(m) {
  OXS.modo = m;
  oxRefresca();
}
function oxRefresca() {
  const el = $("#pxo");
  if (!el) return pg();
  el.outerHTML = oxH();
  if (OXS.modo == "edi") {
    edC(performance.now());
    const cv = $("#ed");
    if (cv) cv.onclick = (e) => edifToca(e, cv);
  }
  oxIni();
}
// Ir a una estación: camina hasta ella y la abre al llegar
function oxVe(st) {
  const R = oxRoom(),
    m = R.ST[st];
  if (!m || !m.length) {
    const f = OXST[st];
    if (f) f[1]();
    return;
  }
  const c = oxCamino(R, Math.floor(OXS.px), Math.floor(OXS.py), m);
  if (c == null) {
    OXST[st][1]();
    return;
  }
  OXS.ruta = c;
  OXS.obj = st;
  if (!c.length) oxLlega();
}
function oxLlega() {
  const st = OXS.obj;
  OXS.obj = null;
  if (st && OXST[st]) {
    if (typeof bp == "function") bp(520, 0.03);
    OXST[st][1]();
  }
}
function oxCerca() {
  const R = OXS.room;
  if (!R) return null;
  const i = Math.floor(OXS.px),
    j = Math.floor(OXS.py);
  for (const st in R.ST) if (R.ST[st].some((c) => c[0] == i && c[1] == j)) return st;
  return null;
}
function oxMueve(dt) {
  const R = OXS.room;
  if (!R) return;
  const camina = (o, vel, alLlegar) => {
    if (!o.ruta.length) {
      o.anda = 0;
      return;
    }
    const n = o.ruta[0],
      tx = n[0] + 0.5,
      ty = n[1] + 0.5,
      dx = tx - o.x,
      dy = ty - o.y,
      d = Math.hypot(dx, dy),
      s = vel * dt;
    o.anda = 1;
    if (Math.abs(dx) > Math.abs(dy)) o.dir = dx > 0 ? 0 : 3;
    else o.dir = dy > 0 ? 1 : 2;
    if (d <= s) {
      o.x = tx;
      o.y = ty;
      o.ruta.shift();
      if (!o.ruta.length && alLlegar) alLlegar();
    } else {
      o.x += (dx / d) * s;
      o.y += (dy / d) * s;
    }
    o.dist += s;
    o.paso = Math.floor(o.dist * 4);
  };
  const yo = { x: OXS.px, y: OXS.py, ruta: OXS.ruta, dir: OXS.dir, dist: OXS.dist, paso: OXS.paso };
  camina(yo, 4.4, null);
  OXS.px = yo.x;
  OXS.py = yo.y;
  OXS.dir = yo.dir;
  OXS.dist = yo.dist;
  OXS.paso = yo.paso;
  OXS.anda = yo.anda;
  if (!OXS.ruta.length && OXS.obj) oxLlega();
  const vaga = (o, vel) => {
    if (!o.ruta.length) {
      o.esp -= dt;
      if (o.esp <= 0) {
        o.esp = 1.5 + Math.random() * 3;
        const libres = [];
        for (let i = 0; i < R.N; i++) for (let j = 0; j < R.M; j++) if (oxLibre(R, i, j)) libres.push([i, j]);
        const m = libres[Math.floor(Math.random() * libres.length)];
        if (m) o.ruta = oxCamino(R, Math.floor(o.x), Math.floor(o.y), [m]) || [];
      }
    }
    camina(o, vel);
  };
  OXS.npc.forEach((o) => vaga(o, 1.6));
  if (OXS.gato) vaga(OXS.gato, 1.2);
}

// ---------- Escena ----------
function oxFondo(c, R) {
  const rm = oxRm(R.k),
    pi = OXPI[rm.pi % OXPI.length],
    pa = OXPA[rm.pa % OXPA.length],
    o = ofx();
  // Suelo
  for (let i = 0; i < R.N; i++)
    for (let j = 0; j < R.M; j++) {
      const h = oxH32(i + "," + j);
      let col = pi[1];
      if (pi[3] == "tabla") col = (j + (i >> 1)) % 2 ? pi[1] : pi[2];
      else if (pi[3] == "ajedrez") col = (i + j) % 2 ? pi[1] : pi[2];
      else if (pi[3] == "parque") col = (i % 2) ^ (j % 2) ? pi[1] : pi[2];
      else if (pi[3] == "marmol") col = h % 5 ? pi[1] : oxSh(pi[1], -0.04);
      oxPoly(c, [oxP(i, j), oxP(i + 1, j), oxP(i + 1, j + 1), oxP(i, j + 1)], col);
      if (pi[3] == "tabla") oxLin(c, oxP(i, j + 1), oxP(i + 1, j + 1), oxSh(pi[2], -0.15));
      else if (pi[3] == "marmol" && h % 3 == 0) oxLin(c, oxP(i + 0.2, j + 0.3), oxP(i + 0.7, j + 0.6), pi[2]);
      else if (pi[3] == "neon") {
        oxLin(c, oxP(i, j), oxP(i + 1, j), oxSh(pi[2], -0.45));
        oxLin(c, oxP(i, j), oxP(i, j + 1), oxSh(pi[2], -0.45));
      } else if (pi[3] == "liso" && h % 7 == 0) oxR(c, oxP(i + 0.5, j + 0.5)[0], oxP(i + 0.5, j + 0.5)[1], 1, 1, pi[2]);
    }
  // Alfombra central (mi oficina) o pasillo con alfombra
  const al = OXAL[o.al % OXAL.length][1];
  if (R.k == "pas") {
    oxPoly(c, [oxP(0.3, 1.4), oxP(R.N - 0.3, 1.4), oxP(R.N - 0.3, 2.6), oxP(0.3, 2.6)], "#7a2f3a");
    oxPoly(c, [oxP(0.45, 1.55), oxP(R.N - 0.45, 1.55), oxP(R.N - 0.45, 2.45), oxP(0.45, 2.45)], "#93404b");
  } else if (al && (R.k == "ofi" || R.k == "tal")) {
    const [x0, y0, x1, y1] = R.k == "ofi" ? [3.4, 4.6, 8.4, 6.6] : [2.6, 3.4, 5.6, 5.4];
    oxPoly(c, [oxP(x0, y0), oxP(x1, y0), oxP(x1, y1), oxP(x0, y1)], oxSh(al, -0.2));
    oxPoly(c, [oxP(x0 + 0.2, y0 + 0.2), oxP(x1 - 0.2, y0 + 0.2), oxP(x1 - 0.2, y1 - 0.2), oxP(x0 + 0.2, y1 - 0.2)], al);
    if ((o.al | 0) == 5) for (let q = 0; q < 6; q++) oxPoly(c, [oxP(x0 + 0.6 + q * 0.75, y0 + 0.8), oxP(x0 + 0.9 + q * 0.75, y0 + 0.8), oxP(x0 + 0.9 + q * 0.75, y1 - 0.8), oxP(x0 + 0.6 + q * 0.75, y1 - 0.8)], "#d8b060");
    else oxPoly(c, [oxP(x0 + 0.5, y0 + 0.5), oxP(x1 - 0.5, y0 + 0.5), oxP(x1 - 0.5, y1 - 0.5), oxP(x0 + 0.5, y1 - 0.5)], oxSh(al, 0.12));
  }
  // Paredes
  const wc = pa[1],
    wl = oxSh(wc, -0.1),
    acc = OXSA[R.k][1];
  oxPoly(c, [oxP(0, 0, OX_WH), oxP(0, R.M, OX_WH), oxP(0, R.M, 0), oxP(0, 0, 0)], wl);
  oxPoly(c, [oxP(0, 0, OX_WH), oxP(R.N, 0, OX_WH), oxP(R.N, 0, 0), oxP(0, 0, 0)], wc);
  const pat = pa[2];
  const lineaH = (m, len, h, col) => oxLin(c, oxMurP(m, 0, h), oxMurP(m, len, h), col);
  [
    ["L", R.M, wl],
    ["R", R.N, wc],
  ].forEach(([m, len, base]) => {
    if (pat == "ladrillo") {
      for (let h = 4; h < OX_WH; h += 4) lineaH(m, len, h, oxSh(base, -0.18));
      for (let h = 0; h < OX_WH - 2; h += 4) for (let a = ((h / 4) % 2) * 0.25; a < len; a += 0.5) oxLin(c, oxMurP(m, a, h + 1), oxMurP(m, a, h + 3), oxSh(base, -0.18));
    } else if (pat == "tablas") for (let a = 0.5; a < len; a += 0.5) oxLin(c, oxMurP(m, a, 1), oxMurP(m, a, OX_WH - 1), oxSh(base, -0.15));
    else if (pat == "puntos") for (let a = 0.25; a < len; a += 0.5) for (let h = 6; h < OX_WH - 2; h += 6) oxR(c, oxMurP(m, a + ((h / 6) % 2) * 0.25, h)[0], oxMurP(m, a, h)[1], 1, 1, oxSh(base, -0.2));
    // Franja con el color del departamento, zócalo y remate
    oxMur(c, m, 0, len, 9, 10, R.k == "ofi" || R.k == "pas" ? oxSh(base, -0.15) : acc);
    oxMur(c, m, 0, len, 0, 2, oxSh(base, -0.35));
    oxMur(c, m, 0, len, OX_WH - 2, OX_WH, oxSh(base, 0.3));
  });
  oxLin(c, oxP(0, 0, 0), oxP(0, 0, OX_WH), oxSh(wc, -0.3));
}
function oxCielo(y) {
  const m = mesT(S.t) % 12,
    v = Math.abs(6 - m) / 6;
  return [oxSh("#8fd0f5", -0.06 * v), oxSh("#cdeefc", -0.04 * v)];
}
function oxMuro(c, o, t, R) {
  const y = yr(),
    m = o.m,
    a = o.a,
    b = o.b,
    h0 = o.h0,
    h1 = o.h1,
    mu = OXMU[ofx().mu % OXMU.length][1],
    MR = (a2, b2, g0, g1, col) => oxMur(c, m, a2, b2, g0, g1, col),
    P = (a2, h) => oxMurP(m, a2, h),
    fr = oxSh("#ffffff", -0.12);
  const k = o.k;
  if (k == "ven") {
    MR(a, b, h0, h1, fr);
    const [s1, s2] = oxCielo(y);
    MR(a + 0.1, b - 0.1, h0 + 2, h1 - 2, s1);
    MR(a + 0.1, b - 0.1, h1 - 7, h1 - 2, s2);
    // Horizonte según la época
    const n = Math.floor((b - a) / 0.22);
    for (let i = 0; i < n; i++) {
      const hh = oxH32(R.k + a + i),
        e = y < 1850 ? 3 + (hh % 4) : y < 1930 ? 5 + (hh % 7) : y < 2050 ? 6 + (hh % 13) : 8 + (hh % 14),
        x0 = a + 0.12 + i * 0.22,
        col = y < 2050 ? oxSh("#6d7f99", -(hh % 3) * 0.08) : oxSh("#56608a", -(hh % 3) * 0.08);
      MR(x0, Math.min(b - 0.1, x0 + 0.2), h0 + 2, Math.min(h1 - 3, h0 + 2 + e), col);
      if (y >= 1900 && e > 6) for (let q = h0 + 5; q < h0 + e; q += 3) oxR(c, P(x0 + 0.08, q)[0], P(x0 + 0.08, q)[1], 1, 1, y >= 2050 ? "#7ff3ff" : "#ffe28a");
      if (y < 1850 && hh % 5 == 0) MR(x0 + 0.08, x0 + 0.12, h0 + 2 + e, h0 + 5 + e, col);
    }
    if (y >= 2080) {
      const q = ((t / 4000) % 1) * (b - a - 0.2);
      oxR(c, P(a + 0.1 + q, h1 - 5)[0], P(a + 0.1 + q, h1 - 5)[1], 2, 1, "#ffffff");
    }
    oxLin(c, P((a + b) / 2, h0 + 2), P((a + b) / 2, h1 - 2), fr);
    oxLin(c, P(a + 0.1, (h0 + h1) / 2), P(b - 0.1, (h0 + h1) / 2), fr);
    MR(a - 0.05, b + 0.05, h0 - 1, h0, oxSh(fr, 0.2));
  } else if (k == "puerta") {
    const col = o.col || mu;
    MR(a, b, h0, h1, oxSh(col, -0.2));
    MR(a + 0.1, b - 0.1, h0, h1 - 2, o.col ? "#3a3326" : oxSh(mu, -0.05));
    if (o.col) MR(a + 0.15, b - 0.15, h0 + 2, h1 - 4, oxSh(col, -0.45));
    MR(a + 0.15, b - 0.15, h1 - 9, h1 - 5, o.col ? oxSh(col, 0.2) : oxSh(mu, 0.15));
    const kn = P(b - 0.28, 11);
    oxR(c, kn[0], kn[1], 1, 1, "#f2c037");
    if (o.col) {
      MR(a + 0.05, b - 0.05, h1 + 2, h1 + 7, col);
      MR(a + 0.1, b - 0.1, h1 + 3, h1 + 6, oxSh(col, 0.25));
    }
  } else if (k == "ascensor") {
    MR(a, b, h0, h1, "#8a93a3");
    MR(a + 0.1, (a + b) / 2, h0, h1 - 3, "#b9c2cf");
    MR((a + b) / 2, b - 0.1, h0, h1 - 3, "#aab3c0");
    const q = P(b + 0.15, 12);
    oxR(c, q[0], q[1], 1, 2, Math.floor(t / 600) % 2 ? "#ff5a5a" : "#5aff8a");
    MR(a + 0.3, b - 0.3, h1 + 1, h1 + 5, "#20242c");
    const f = P((a + b) / 2, h1 + 3);
    oxR(c, f[0] - 1, f[1] - 1, 3, 1, "#ffb14a");
  } else if (k == "pizarra") {
    MR(a, b, h0, h1, o.verde ? "#6b4a2a" : "#9aa1ad");
    MR(a + 0.1, b - 0.1, h0 + 2, h1 - 2, o.verde ? "#2f5d45" : "#f6f7f9");
    if (o.verde) {
      for (let i = 0; i < 4; i++) oxLin(c, P(a + 0.3, h1 - 5 - i * 3), P(a + 0.3 + ((oxH32("a" + i) % 10) / 10) * (b - a - 0.7), h1 - 5 - i * 3), "#e8f0e0");
    } else {
      const L = S.pj.filter((p) => p.st == 0 || p.st == 1).slice(0, 4);
      L.forEach((p, i) => {
        const g = p.st == 1 ? 1 : p.pw ? cl(1 - p.pl / p.pw, 0, 1) : 0,
          hh = h1 - 5 - i * 4;
        oxLin(c, P(a + 0.25, hh), P(b - 0.25, hh), "#d9dde3");
        oxLin(c, P(a + 0.25, hh), P(a + 0.25 + (b - a - 0.5) * g, hh), ["#ff9f43", "#35d0ba", "#a78bfa", "#4da3ff"][i]);
        oxLin(c, P(a + 0.25, hh - 1), P(a + 0.25 + (b - a - 0.5) * g, hh - 1), ["#ff9f43", "#35d0ba", "#a78bfa", "#4da3ff"][i]);
      });
      if (!L.length) for (let i = 0; i < 3; i++) oxLin(c, P(a + 0.3, h1 - 6 - i * 4), P(a + 0.3 + (0.4 + i * 0.25) * (b - a - 0.6), h1 - 6 - i * 4), "#b9c0cc");
    }
  } else if (k == "cal") {
    MR(a, b, h0, h1, "#f6f6f2");
    MR(a, b, h1 - 3, h1, "#d84a3a");
    for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) oxR(c, P(a + 0.12 + q * 0.2, h0 + 2 + r * 2)[0], P(a + 0.12 + q * 0.2, h0 + 2 + r * 2)[1], 1, 1, r * 3 + q == wk() % 9 ? "#d84a3a" : "#7a7f8a");
  } else if (k == "reloj") {
    const ct = P((a + b) / 2, (h0 + h1) / 2);
    for (let dy = -3; dy <= 3; dy++) {
      const w = Math.round(Math.sqrt(9.5 - dy * dy));
      oxR(c, ct[0] - w, ct[1] + dy, w * 2 + 1, 1, Math.abs(dy) == 3 ? "#5b3a22" : "#f8f4e8");
    }
    oxR(c, ct[0] - 3, ct[1] - 1, 1, 3, "#5b3a22");
    oxR(c, ct[0] + 3, ct[1] - 1, 1, 3, "#5b3a22");
    const g = ((t / 1000) % 60) / 60,
      ang = g * Math.PI * 2;
    oxLin(c, ct, [ct[0] + Math.round(Math.sin(ang) * 2), ct[1] - Math.round(Math.cos(ang) * 2)], "#222");
    oxR(c, ct[0], ct[1] - 2, 1, 2, "#222");
  } else if (k == "mapa") {
    MR(a, b, h0, h1, "#6b4a2a");
    MR(a + 0.08, b - 0.08, h0 + 1, h1 - 1, "#3d7fc2");
    const W2 = b - a - 0.16,
      H = h1 - h0 - 2,
      con = [
        [0.08, 0.3, 0.45, 0.85],
        [0.18, 0.3, 0.1, 0.45],
        [0.45, 0.58, 0.55, 0.88],
        [0.46, 0.6, 0.15, 0.52],
        [0.6, 0.9, 0.5, 0.88],
        [0.78, 0.92, 0.15, 0.32],
      ];
    con.forEach((q) => MR(a + 0.08 + q[0] * W2, a + 0.08 + q[1] * W2, h0 + 1 + q[2] * H, h0 + 1 + q[3] * H, "#5fae5a"));
    (S.ow || []).forEach((v, i) => {
      if (!v || i > 7) return;
      const q = con[i % con.length],
        p = P(a + 0.08 + ((q[0] + q[1]) / 2) * W2, h0 + 1 + ((q[2] + q[3]) / 2) * H);
      oxR(c, p[0], p[1], 1, 1, Math.floor(t / 500 + i) % 2 ? "#ffd34d" : "#ff7a3d");
    });
  } else if (k == "poster") {
    const L = S.pj.filter((p) => p.st >= 2).sort((x, z) => (z.gross || 0) - (x.gross || 0)),
      p = L[o.i | 0],
      hh = oxH32(p ? p.n : "INDUSTRY ART" + o.i),
      c1 = OXRO[hh % OXRO.length],
      c2 = OXRO[(hh >>> 5) % OXRO.length];
    MR(a, b, h0, h1, "#1d1d22");
    MR(a + 0.08, b - 0.08, h0 + 1, h1 - 1, c1);
    MR(a + 0.08, b - 0.08, h0 + 1, h0 + 1 + (h1 - h0) * 0.45, c2);
    const ct = P((a + b) / 2, (h0 + h1) / 2 + 2);
    oxR(c, ct[0] - 1, ct[1] - 2, 3, 3, oxSh(c2, 0.4));
    oxLin(c, P(a + 0.2, h0 + 3), P(b - 0.2, h0 + 3), "#f4f4f4");
  } else if (k == "cua") {
    MR(a, b, h0, h1, "#c9a23a");
    MR(a + 0.06, b - 0.06, h0 + 1, h1 - 1, "#8fd0f5");
    MR(a + 0.06, b - 0.06, h0 + 1, h0 + 4, "#4f9a52");
    const s = P((a + b) / 2, h1 - 3);
    oxR(c, s[0], s[1], 1, 1, "#ffe066");
  } else if (k == "grafica") {
    MR(a, b, h0, h1, "#2a2f3a");
    MR(a + 0.08, b - 0.08, h0 + 1, h1 - 1, "#151922");
    const hs = (S.hist || []).slice(-16);
    if (hs.length > 1) {
      const mn = Math.min(...hs),
        mx = Math.max(...hs),
        rg = mx - mn || 1;
      for (let i = 1; i < hs.length; i++) {
        const p1 = P(a + 0.15 + ((i - 1) / (hs.length - 1)) * (b - a - 0.3), h0 + 2 + ((hs[i - 1] - mn) / rg) * (h1 - h0 - 5)),
          p2 = P(a + 0.15 + (i / (hs.length - 1)) * (b - a - 0.3), h0 + 2 + ((hs[i] - mn) / rg) * (h1 - h0 - 5));
        oxLin(c, p1, p2, hs[i] >= hs[i - 1] ? "#3ecf8e" : "#ff6b6b");
      }
    }
  } else if (k == "pantalla") {
    const viejo = y < 1950;
    MR(a, b, h0, h1, viejo ? "#5b3a22" : "#14161b");
    if (viejo) {
      MR(a + 0.1, b - 0.1, h0 + 2, h1 - 2, "#efe7d0");
      for (let i = 0; i < 4; i++) oxLin(c, P(a + 0.2, h1 - 4 - i * 3), P(b - 0.2 - (i % 2) * 0.3, h1 - 4 - i * 3), "#8a7f6a");
    } else {
      const fl = Math.floor(t / 300) % 4,
        cols = o.noti ? ["#2f6fd0", "#d84a3a", "#2f6fd0", "#f2b632"] : ["#6a3fd0", "#d84a7a", "#3ac2d8", "#f2b632"];
      MR(a + 0.1, b - 0.1, h0 + 1, h1 - 1, cols[fl]);
      MR(a + 0.1, b - 0.1, h0 + 1, h0 + 3, "#ffffff");
      const p = P(a + 0.3 + ((t / 2000) % 1) * (b - a - 0.6), h0 + 2);
      oxR(c, p[0], p[1], 2, 1, "#d84a3a");
    }
  } else if (k == "aviso") {
    MR(a, b, h0, h1, "#1d1d22");
    MR(a + 0.06, b - 0.06, h0 + 1, h1 - 1, "#f2c037");
    oxLin(c, P(a + 0.25, h0 + 3), P(b - 0.25, h1 - 3), "#1d1d22");
    oxLin(c, P(a + 0.25, h1 - 3), P(b - 0.25, h0 + 3), "#1d1d22");
  } else if (k == "plano") {
    MR(a, b, h0, h1, "#1f4f8f");
    for (let i = 0; i < 4; i++) oxLin(c, P(a + 0.2, h0 + 3 + i * 3), P(b - 0.2, h0 + 3 + i * 3), "#9ec5f2");
    oxLin(c, P(a + 0.6, h0 + 2), P(a + 0.6, h1 - 2), "#ffffff");
    oxLin(c, P(b - 0.7, h0 + 2), P(b - 0.7, h1 - 2), "#ffffff");
  } else if (k == "tax") {
    MR(a, b, h0, h1, "#f6f7f9");
    const pts = [
      [0.5, 0.8],
      [0.25, 0.5],
      [0.75, 0.5],
      [0.12, 0.2],
      [0.38, 0.2],
      [0.62, 0.2],
      [0.88, 0.2],
    ];
    [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
    ].forEach((e) => oxLin(c, P(a + pts[e[0]][0] * (b - a), h0 + pts[e[0]][1] * (h1 - h0)), P(a + pts[e[1]][0] * (b - a), h0 + pts[e[1]][1] * (h1 - h0)), "#9aa1ad"));
    pts.forEach((q, i) => {
      const p = P(a + q[0] * (b - a), h0 + q[1] * (h1 - h0));
      oxR(c, p[0] - 1, p[1] - 1, 3, 2, ["#ff9f43", "#35d0ba", "#a78bfa", "#4da3ff", "#ffc857", "#ef7fb0", "#3ecf8e"][i]);
    });
  } else if (k == "telon") {
    MR(a, b, h0, h1, "#8a1f2b");
    for (let q = a + 0.2; q < b; q += 0.35) oxLin(c, P(q, h0), P(q, h1 - 3), "#6a1520");
    MR(a, b, h1 - 3, h1, "#c9a23a");
  } else if (k == "espejo") {
    MR(a, b, h0, h1, "#c9a23a");
    MR(a + 0.08, b - 0.08, h0 + 1, h1 - 1, "#cfe3ee");
    oxLin(c, P(a + 0.3, h1 - 4), P(a + 0.7, h0 + 8), "#ffffff");
  } else if (k == "barras") {
    MR(a, b, h0, h1, "#f6f7f9");
    for (let i = 0; i < 5; i++) {
      const l = 0.35 + ((oxH32("r" + i + S.t / 52) % 60) / 100) * (i ? 1 : 1.1),
        hh = h1 - 3 - i * 3;
      oxLin(c, P(a + 0.15, hh), P(a + 0.15 + Math.min(1, l) * (b - a - 0.3), hh), i == 0 ? "#f2c037" : "#9aa1ad");
      oxLin(c, P(a + 0.15, hh - 1), P(a + 0.15 + Math.min(1, l) * (b - a - 0.3), hh - 1), i == 0 ? "#f2c037" : "#9aa1ad");
    }
  } else if (k == "rivales") {
    MR(a, b, h0, h1, "#2a2f3a");
    (S.rv || []).slice(0, 8).forEach((r, i) => {
      const p = P(a + 0.25 + (i % 4) * ((b - a - 0.4) / 4), h1 - 4 - Math.floor(i / 4) * 6);
      oxR(c, p[0] - 1, p[1] - 1, 3, 3, OXRO[oxH32(r.n || "r" + i) % OXRO.length]);
    });
  }
}
// Máquina de trabajo sobre una mesa
function oxMaquina(c, x, y, z, t, viva) {
  const B = oxP(x, y, z),
    R = (dx, dy, w, h, col) => oxR(c, B[0] + dx, B[1] + dy, w, h, col),
    e = oxMaq(yr()),
    br = viva && Math.floor(t / 400) % 2;
  if (e == 0) {
    R(-3, -2, 5, 2, "#f4f1e6");
    R(-2, -2, 3, 1, "#cfc8b4");
    R(3, -3, 2, 2, "#1d1d2a");
    R(4, -6, 1, 3, "#f4f4f4");
    if (yr() < 1880) {
      R(-5, -5, 1, 3, "#f4ecd0");
      R(-5, -6, 1, 1, br ? "#ffd34d" : "#ff9a3d");
    }
  } else if (e == 1) {
    R(-3, -3, 7, 3, "#2a2d33");
    R(-2, -4, 5, 1, "#565a63");
    R(-3, -5, 7, 1, "#111");
    R(-1, -9, 3, 4, "#f4f1e6");
    R(0, -8, 1, 1, br ? "#555" : "#999");
  } else if (e == 2) {
    R(-3, -8, 7, 7, "#d9d3c1");
    R(3, -8, 1, 7, "#b6b09e");
    R(-2, -7, 5, 4, br ? "#62d6ff" : "#3a9bd0");
    R(-3, 0, 6, 1, "#cfc9b6");
  } else if (e == 3) {
    R(0, -2, 1, 2, "#222");
    R(-4, -9, 9, 6, "#15171c");
    R(-3, -8, 7, 4, br ? "#86dcff" : "#4aa8e0");
    R(-3, 0, 6, 1, "#dddddd");
  } else {
    R(-1, -1, 3, 1, "#334");
    c.fillStyle = br ? "rgba(90,240,255,.55)" : "rgba(90,240,255,.38)";
    c.fillRect(Math.round(B[0] - 4), Math.round(B[1] - 11), 9, 7);
    R(-3, -9 + (Math.floor(t / 200) % 5), 7, 1, "#c8ffff");
  }
}
function oxPiso(c, o, t, R) {
  const mu = OXMU[ofx().mu % OXMU.length][1],
    T3 = oxTri(mu),
    k = o.k,
    y = yr(),
    vivo = AUTO.on || R.gente.some(Boolean);
  if (k == "mesa") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T3);
    // Cajones
    for (let q = o.x + 0.25; q < o.x + o.w - 0.2; q += 1) oxLin(c, oxP(q, o.y + o.d, 4), oxP(q + 0.5, o.y + o.d, 4), oxSh(mu, -0.25));
    if (o.maq) oxMaquina(c, o.x + o.w / 2, o.y + o.d / 2, o.h, t, OXS.obj == o.st || vivo);
    (o.maqs || []).forEach((q, i) => oxMaquina(c, q, o.y + 0.45, o.h, t + i * 170, !!(R.gente[i] || 0)));
    if (o.tel) {
      const B = oxP(o.x + 0.45, o.y + 0.5, o.h);
      if (y >= 1880) {
        oxR(c, B[0] - 2, B[1] - 2, 4, 2, y < 1960 ? "#1d1d22" : "#e6e1d6");
        oxR(c, B[0] - 2, B[1] - 3, 4, 1, y < 1960 ? "#33363c" : "#c9c3b6");
      } else oxR(c, B[0] - 1, B[1] - 3, 2, 3, "#c9a23a");
    }
    if (o.libro) {
      const B = oxP(o.x + o.w - 0.6, o.y + 0.5, o.h);
      oxR(c, B[0] - 2, B[1] - 2, 5, 2, "#3a5aa6");
      oxR(c, B[0] - 2, B[1] - 3, 5, 1, "#f4f1e6");
    }
  } else if (k == "estante") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T3);
    for (let r = 0; r < 3; r++) {
      const hh = 3 + r * 6;
      oxLin(c, oxP(o.x + o.w, o.y, hh - 1), oxP(o.x + o.w, o.y + o.d, hh - 1), oxSh(mu, -0.4));
      for (let q = o.y + 0.1; q < o.y + o.d - 0.1; q += 0.13) {
        const p = oxP(o.x + o.w, q, hh),
          hc = oxH32(R.k + r + q);
        oxR(c, p[0], p[1] - 4 - (hc % 2), 1, 4 + (hc % 2), OXRO[hc % OXRO.length]);
      }
    }
  } else if (k == "vitrina") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T3);
    oxPoly(c, [oxP(o.x + 0.08, o.y + o.d, o.h - 2), oxP(o.x + o.w - 0.08, o.y + o.d, o.h - 2), oxP(o.x + o.w - 0.08, o.y + o.d, 2), oxP(o.x + 0.08, o.y + o.d, 2)], "#bfe2ee");
    const n = oxPremios();
    for (let s = 0; s < 3; s++) {
      oxLin(c, oxP(o.x + 0.08, o.y + o.d, 2 + s * 7), oxP(o.x + o.w - 0.08, o.y + o.d, 2 + s * 7), oxSh(mu, -0.2));
      for (let i = 0; i < 5; i++) {
        const q = s * 5 + i;
        if (q >= Math.min(15, n.g + n.p)) continue;
        const p = oxP(o.x + 0.2 + i * ((o.w - 0.4) / 5), o.y + o.d, 2 + s * 7),
          col = q < n.g ? "#f2c037" : "#c7cfd9";
        oxR(c, p[0] - 1, p[1] - 5, 3, 2, col);
        oxR(c, p[0], p[1] - 3, 1, 2, oxSh(col, -0.25));
        oxR(c, p[0] - 1, p[1] - 1, 3, 1, oxSh(col, -0.35));
        if (q < n.g && Math.floor(t / 700 + q) % 7 == 0) oxR(c, p[0] + 1, p[1] - 6, 1, 1, "#ffffff");
      }
    }
  } else if (k == "sofa") {
    const col = OXSO[(ofx().so | 0) % OXSO.length],
      T = oxTri(col);
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T);
    oxCaja(c, o.x, o.y, o.w, 0.25, 9, 0, oxTri(oxSh(col, -0.1)));
    oxCaja(c, o.x, o.y, 0.2, o.d, 6, 0, T);
    oxCaja(c, o.x + o.w - 0.2, o.y, 0.2, o.d, 6, 0, T);
  } else if (k == "planta") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, oxTri("#a0522d"));
    const B = oxP(o.x + o.w / 2, o.y + o.d / 2, o.h),
      sw = Math.floor(t / 900) % 2 ? 1 : 0,
      L = [
        [0, -1, 0],
        [-1, -2, 1],
        [1, -2, 0],
        [0, -3, 2],
        [-2, -3, 0],
        [2, -3, 1],
        [-1, -4, 2],
        [1, -4, 0],
        [0, -5, 1],
        [-2, -5, 2],
        [2, -5, 0],
        [-1, -6, 1],
        [1, -6, 2],
        [0, -7, 0],
        [-3, -4, 1],
        [3, -4, 1],
      ];
    L.forEach((q) => oxR(c, B[0] + q[0] + (q[1] < -4 ? sw : 0), B[1] + q[1], 1, 1, ["#3f8f4a", "#2e7a3c", "#5fb35a"][q[2]]));
  } else if (k == "expende") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, oxTri("#c8323a"));
    for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) {
      const p = oxP(o.x + 0.15 + q * 0.2, o.y + o.d, 7 + r * 3);
      oxR(c, p[0], p[1], 2, 2, ["#f2c037", "#3ac2d8", "#ffffff", "#3ecf8e"][(r + q) % 4]);
    }
    const p = oxP(o.x + o.w, o.y + 0.4, o.h - 3);
    oxR(c, p[0] - 1, p[1], 1, 2, Math.floor(t / 500) % 2 ? "#fff6c8" : "#ffd34d");
  } else if (k == "acuario") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T3);
    oxCaja(c, o.x, o.y, o.w, o.d, 8, o.h, ["#bfe9f7", "#64b6dc", "#4f9cc5"]);
    for (let i = 0; i < 3; i++) {
      const s = (t / 6000 + i * 0.37) % 1,
        p = oxP(o.x + o.w, o.y + 0.1 + s * (o.d - 0.2), o.h + 2 + i * 2);
      oxR(c, p[0] - 1, p[1], 2, 1, ["#ff8a3d", "#ffd34d", "#ef7fb0"][i]);
    }
    const bq = oxP(o.x + o.w, o.y + o.d / 2, o.h + 3 + ((t / 300) % 4));
    oxR(c, bq[0], bq[1], 1, 1, "#ffffff");
  } else if (k == "lampara") {
    const B = oxP(o.x + 0.2, o.y + 0.2, 0);
    oxR(c, B[0] - 1, B[1] - 1, 3, 1, "#33363c");
    oxR(c, B[0], B[1] - 14, 1, 13, "#33363c");
    oxR(c, B[0] - 2, B[1] - 17, 5, 3, y < 1880 ? "#f4ecd0" : "#f6e3b0");
    c.fillStyle = "rgba(255,230,150,.16)";
    c.fillRect(B[0] - 6, B[1] - 14, 13, 6);
  } else if (k == "estatua") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, oxTri("#e6e2d8"));
    const B = oxP(o.x + 0.3, o.y + 0.3, o.h);
    oxR(c, B[0] - 1, B[1] - 3, 3, 3, "#d9a92a");
    oxR(c, B[0] - 2, B[1] - 7, 5, 4, "#f2c037");
    oxR(c, B[0] - 1, B[1] - 9, 3, 2, "#f2c037");
    oxR(c, B[0] + 2, B[1] - 10, 1, 4, "#f2c037");
  } else if (k == "mueble") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T3);
    if (o.glo) {
      const B = oxP(o.x + o.w / 2, o.y + o.d / 2, o.h),
        g = Math.floor(t / 400) % 6;
      oxR(c, B[0], B[1] - 2, 1, 2, "#33363c");
      for (let dy = -3; dy <= 3; dy++) {
        const w = Math.round(Math.sqrt(10 - dy * dy));
        oxR(c, B[0] - w, B[1] - 6 + dy, w * 2 + 1, 1, "#3d7fc2");
        if ((dy + g) % 3 == 0) oxR(c, B[0] - w + ((g + dy + 6) % (w * 2 + 1)), B[1] - 6 + dy, 2, 1, "#5fae5a");
      }
    }
  } else if (k == "banca") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, T3);
    oxCaja(c, o.x, o.y, o.w, 0.15, 8, 0, T3);
  } else if (k == "caja") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, oxTri("#5a606b"));
    const p = oxP(o.x + o.w, o.y + o.d / 2, o.h / 2 + 1);
    oxR(c, p[0] - 1, p[1] - 1, 3, 3, "#c9a23a");
    oxR(c, p[0], p[1], 1, 1, "#2a2d33");
  } else if (k == "camara") {
    const B = oxP(o.x + 0.3, o.y + 0.3, 0);
    oxLin(c, [B[0], B[1] - 9], [B[0] - 3, B[1]], "#33363c");
    oxLin(c, [B[0], B[1] - 9], [B[0] + 3, B[1]], "#33363c");
    oxLin(c, [B[0], B[1] - 9], [B[0], B[1] + 1], "#33363c");
    oxR(c, B[0] - 3, B[1] - 14, 6, 5, y < 1960 ? "#2a2a2a" : "#3a3d44");
    if (y < 1960) {
      oxR(c, B[0] - 3, B[1] - 17, 3, 3, "#2a2a2a");
      oxR(c, B[0], B[1] - 17, 3, 3, "#2a2a2a");
    }
    oxR(c, B[0] + 3, B[1] - 13, 2, 3, "#6b6f78");
    oxR(c, B[0] - 2, B[1] - 13, 1, 1, Math.floor(t / 500) % 2 ? "#ff3b3b" : "#5a1f1f");
  } else if (k == "atril") {
    const B = oxP(o.x + 0.3, o.y + 0.3, 0);
    oxLin(c, [B[0], B[1] - 9], [B[0] - 2, B[1]], "#7a4f2e");
    oxLin(c, [B[0], B[1] - 9], [B[0] + 2, B[1]], "#7a4f2e");
    oxR(c, B[0] - 3, B[1] - 13, 7, 5, "#f4f1e6");
    oxR(c, B[0] - 3, B[1] - 8, 7, 1, "#7a4f2e");
  } else if (k == "tarima") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, oxTri("#6b4a2a"));
    c.fillStyle = "rgba(255,240,170,.18)";
    const p = oxP(o.x + o.w / 2, o.y + o.d / 2, o.h);
    oxPoly(c, [
      [p[0] - 2, p[1] - 30],
      [p[0] + 2, p[1] - 30],
      [p[0] + 12, p[1]],
      [p[0] - 12, p[1]],
    ], "rgba(255,240,170,.16)");
  } else if (k == "kiosco") {
    oxCaja(c, o.x, o.y, o.w, o.d, o.h, 0, oxTri("#2f6f4f"));
    for (let i = 0; i < 6; i++) {
      const p = oxP(o.x + 0.15 + i * 0.3, o.y + o.d, 3 + (i % 2) * 3);
      oxR(c, p[0], p[1] - 3, 2, 3, ["#f4f1e6", "#d84a3a", "#f2c037", "#3a6fd8"][i % 4]);
    }
  } else if (k == "marquesina") {
    oxCaja(c, o.x, o.y, o.w, o.d, 6, 0, T3);
    oxCaja(c, o.x - 0.1, o.y - 0.1, o.w + 0.2, o.d + 0.2, 5, 8, oxTri("#2a2d33"));
    for (let q = 0; q < 8; q++) {
      const p = oxP(o.x + (q / 7) * o.w, o.y + o.d + 0.1, 12);
      oxR(c, p[0], p[1], 1, 1, (Math.floor(t / 250) + q) % 2 ? "#ffd34d" : "#ff7a3d");
    }
    const L = S.pj.filter((p) => p.st == 3);
    const p = oxP(o.x + o.w / 2, o.y + o.d + 0.1, 10);
    oxR(c, p[0] - 4, p[1] - 1, 9, 2, L.length ? "#ffffff" : "#8a8f99");
  }
}
function oxPremios() {
  let g = 0,
    p = 0;
  S.pj.forEach((x) => (x.aw || []).forEach((z) => (/GANADOR/.test(z) ? g++ : p++)));
  return { g, p: Math.min(p, 6) };
}
function oxGato(c, o, t, B0) {
  const B = B0 || oxP(o.x, o.y, 0),
    f = o.dir & 1 ? -1 : 1,
    a = o.anda ? Math.floor(o.dist * 6) & 1 : 0,
    R = (dx, dy, w, h, col) => oxR(c, f > 0 ? B[0] + dx : B[0] - dx - w, B[1] + dy, w, h, col);
  c.fillStyle = "rgba(0,0,0,.2)";
  c.fillRect(B[0] - 3, B[1] - 1, 6, 1);
  R(-3, -4, 5, 3, "#e08a3a");
  R(2, -6, 3, 3, "#e08a3a");
  R(2, -7, 1, 1, "#e08a3a");
  R(4, -7, 1, 1, "#e08a3a");
  R(3, -5, 1, 1, "#222");
  R(-4, -6 + a, 1, 3, "#c8742c");
  R(-2, -1, 1, 1 + a, "#c8742c");
  R(1, -1, 1, 2 - a, "#c8742c");
}
// Dibuja la sala en el lienzo pequeño (OXS.buf) y lo amplía con píxeles nítidos
function oxPinta(cv, t, prev) {
  if (oxRoom().td) return oxPintaTD(cv, t, prev);
  const R = oxRoom(),
    dpr = Math.min(3, window.devicePixelRatio || 1),
    par = cv.parentElement,
    cw = Math.max(240, Math.floor(par.clientWidth)),
    ch = prev ? Math.round(cw * 0.62) : OXS.full ? Math.max(260, Math.floor(window.innerHeight - (par.querySelector(".pxbar") || { offsetHeight: 40 }).offsetHeight - (par.querySelector(".pxst") || { offsetHeight: 0 }).offsetHeight - 40)) : Math.min(Math.round(cw * 0.72), Math.round(window.innerHeight * 0.6)),
    rw = (R.N + R.M) * 8 + 16,
    rh = (R.N + R.M) * 4 + OX_WH + 30,
    k = Math.max(2, Math.floor(Math.min(cw / rw, ch / rh))),
    LW = Math.floor(cw / k),
    LH = Math.floor(ch / k);
  if (cv.width != Math.round(LW * k * dpr) || cv.height != Math.round(LH * k * dpr)) {
    cv.width = Math.round(LW * k * dpr);
    cv.height = Math.round(LH * k * dpr);
    cv.style.width = LW * k + "px";
    cv.style.height = LH * k + "px";
  }
  if (!prev) {
    OXS.k = k;
    OXS.lw = LW;
    OXS.lh = LH;
  }
  OXX = Math.floor(LW / 2 - ((R.N - R.M) * 8) / 2);
  OXY = Math.floor((LH - ((R.N + R.M) * 4 + OX_WH)) / 2 + OX_WH + 4);
  if (!OXS.buf) OXS.buf = document.createElement("canvas");
  const B = OXS.buf;
  if (B.width != LW || B.height != LH) {
    B.width = LW;
    B.height = LH;
  }
  const c = B.getContext("2d"),
    ck = R.k + "|" + LW + "|" + LH + "|" + OXS.ver + "|" + OXS.rk;
  if (!OXS.cache || OXS.ck != ck) {
    if (!OXS.cacheC) OXS.cacheC = document.createElement("canvas");
    const C = OXS.cacheC;
    C.width = LW;
    C.height = LH;
    const cc = C.getContext("2d");
    const pa = OXPA[oxRm(R.k).pa % OXPA.length][1],
      bg = cc.createLinearGradient(0, 0, 0, LH);
    bg.addColorStop(0, oxSh(pa, -0.62));
    bg.addColorStop(1, oxSh(pa, -0.75));
    cc.fillStyle = bg;
    cc.fillRect(0, 0, LW, LH);
    oxFondo(cc, R);
    OXS.cache = C;
    OXS.ck = ck;
  }
  c.drawImage(OXS.cache, 0, 0);
  const hits = [];
  OXS.anc = {};
  const bb = (pts, st, extra) => {
    let x0 = 1e9,
      y0 = 1e9,
      x1 = -1e9,
      y1 = -1e9;
    pts.forEach((p) => {
      x0 = Math.min(x0, p[0]);
      y0 = Math.min(y0, p[1]);
      x1 = Math.max(x1, p[0]);
      y1 = Math.max(y1, p[1]);
    });
    hits.push(Object.assign({ x0, y0, x1, y1, st }, extra || {}));
    if (st && !OXS.anc[st]) OXS.anc[st] = [(x0 + x1) / 2, y0];
  };
  const cerca = OXS.ruta.length ? null : oxCerca();
  // Cosas en las paredes
  R.I.filter((o) => o.mur).forEach((o) => {
    oxMuro(c, o, t, R);
    if (o.st) {
      const P = (a, h) => oxMurP(o.m, a, h);
      const pw = [P(o.a, o.h1 + (o.col ? 8 : 0)), P(o.b, o.h1 + (o.col ? 8 : 0)), P(o.b, o.h0), P(o.a, o.h0)];
      bb(pw, o.st, { sala: o.sala, poly: pw });
      if (o.st == cerca || o.st == OXS.obj) oxResalta(c, [P(o.a, o.h1), P(o.b, o.h1), P(o.b, o.h0), P(o.a, o.h0)], t);
    }
  });
  // Muebles y personas ordenados por profundidad
  const D = [],
    per = (x, y2, tp, o, top) => D.push({ x0: x - 0.3, x1: x + 0.3, y0: y2 - 0.3, y1: y2 + 0.3, tp, o, top });
  R.I.filter((o) => !o.mur).forEach((o) => D.push({ x0: o.x, x1: o.x + o.w, y0: o.y, y1: o.y + o.d, tp: 0, o }));
  (R.gente || []).forEach((g) => g && per(g.x, g.y, 1, g, g.baila));
  OXS.npc.forEach((g) => per(g.x, g.y, 2, g));
  if (OXS.gato) per(OXS.gato.x, OXS.gato.y, 3, OXS.gato);
  per(OXS.px, OXS.py, 4, null);
  const L = oxOrden(D).map((d) => [0, d.tp, d.o]);
  const yo = oxYo(),
    y = yr();
  L.forEach(([, tp, o]) => {
    if (tp == 0) {
      oxPiso(c, o, t, R);
      if (o.st) {
        const hh = o.h + (o.maq || o.maqs || o.glo ? 9 : 2),
          pts = [oxP(o.x, o.y, hh), oxP(o.x + o.w, o.y, hh), oxP(o.x + o.w, o.y, 0), oxP(o.x + o.w, o.y + o.d, 0), oxP(o.x, o.y + o.d, 0), oxP(o.x, o.y + o.d, hh)];
        bb(pts, o.st, { poly: pts });
        if (o.st == cerca || o.st == OXS.obj) oxResalta(c, [oxP(o.x, o.y), oxP(o.x + o.w, o.y), oxP(o.x + o.w, o.y + o.d), oxP(o.x, o.y + o.d)], t, 1);
      }
    } else if (tp == 1) {
      const z = o.baila ? 3 : 0,
        p = oxP(o.x, o.y, z),
        sy = p[1] + (o.sent ? 1 : 0),
        fr = o.baila ? Math.floor(t / 300 + o.sem) % 4 : 0;
      if (o.sent) {
        oxR(c, p[0] - 3, sy - 4, 7, 3, "#2a2d33");
        oxR(c, p[0] - 3, sy - 1, 1, 2, "#2a2d33");
      }
      oxPer(c, p[0], sy - (fr == 1 ? 1 : 0), Object.assign({}, o, { dir: o.baila ? fr : o.dir, anda: o.baila && fr % 2, paso: fr, tec: o.tec && (AUTO.on || OXS.trab > 0 || Math.floor(t / 2400 + o.sem) % 3 != 0) }), t);
      bb([
        [p[0] - 4, sy - 17],
        [p[0] + 4, sy],
      ], o.z.id != null ? "tl:" + o.z.id : "pers", { gente: 1 });
    } else if (tp == 2) {
      const p = oxP(o.x, o.y, 0);
      oxPer(c, p[0], p[1], o, t);
      bb([
        [p[0] - 4, p[1] - 17],
        [p[0] + 4, p[1]],
      ], o.z.id != null ? "tl:" + o.z.id : "pers", { gente: 1 });
    } else if (tp == 3) oxGato(c, o, t);
    else {
      const p = oxP(OXS.px, OXS.py, 0);
      oxPer(c, p[0], p[1], Object.assign({}, yo, { dir: OXS.dir, anda: OXS.anda, paso: OXS.paso }), t);
      // Marca sobre tu personaje
      const bob = Math.floor(t / 400) % 2;
      oxR(c, p[0] - 1, p[1] - 21 - bob, 3, 1, OXSA[R.k][1]);
      oxR(c, p[0], p[1] - 20 - bob, 1, 1, OXSA[R.k][1]);
      OXS.anc.yo = [p[0], p[1] - 18];
    }
  });
  // Destino al tocar el suelo
  if (OXS.ruta.length && !OXS.obj) {
    const d = OXS.ruta[OXS.ruta.length - 1],
      p = oxP(d[0] + 0.5, d[1] + 0.5);
    oxR(c, p[0] - 2, p[1], 5, 1, "#ffffff");
    oxR(c, p[0], p[1] - 1, 1, 3, "#ffffff");
  }
  if (prev) {
    const v = cv.getContext("2d");
    v.imageSmoothingEnabled = false;
    v.clearRect(0, 0, cv.width, cv.height);
    v.drawImage(B, 0, 0, LW, LH, 0, 0, LW * k * dpr, LH * k * dpr);
    return;
  }
  OXS.hits = hits;
  // Capa nítida: textos y avisos
  const v = cv.getContext("2d"),
    S2 = k * dpr;
  v.imageSmoothingEnabled = false;
  v.clearRect(0, 0, cv.width, cv.height);
  v.drawImage(B, 0, 0, LW, LH, 0, 0, LW * S2, LH * S2);
  const fs = Math.round(11 * dpr),
    pill = (x, y2, txt, bg, fg, al, tam) => {
      const f2 = tam ? Math.round(tam * dpr) : fs;
      v.font = "700 " + f2 + "px system-ui, sans-serif";
      const w = v.measureText(txt).width + 10 * dpr,
        h = f2 + 8 * dpr,
        x0 = al == "c" ? x - w / 2 : x;
      v.fillStyle = bg;
      v.beginPath();
      v.roundRect ? v.roundRect(x0, y2 - h, w, h, 6 * dpr) : v.rect(x0, y2 - h, w, h);
      v.fill();
      v.fillStyle = fg;
      v.textBaseline = "middle";
      v.textAlign = "left";
      v.fillText(txt, x0 + 5 * dpr, y2 - h / 2 + dpr);
      return [x0, y2 - h, w, h];
    };
  pill(8 * dpr, 30 * dpr, oxN(OXSA[R.k][0]) + " · " + y, "rgba(10,14,24,.72)", OXSA[R.k][1]);
  OXS.ui = [];
  oxMini(v, cv, dpr);
  // Letreros de las puertas del pasillo
  R.I.filter((o) => o.mur && o.sala).forEach((o) => {
    const p = oxPR((o.a + o.b) / 2, o.h1 + 5),
      n = oxN(OXSA[o.sala][0]),
      cnt = o.sala == "ofi" ? "" : "";
    pill(p[0] * S2, p[1] * S2, n + cnt, "rgba(10,14,24,.82)", OXSA[o.sala][1], "c", 9.5);
  });
  // Burbujas de lo que pasa en la simulación
  const now = t;
  if (OXS.ev.length && now - (OXS.evT || 0) > 450) {
    OXS.evT = now;
    const e = OXS.ev.shift(),
      g = (R.gente || []).filter(Boolean),
      an = e[0] == "prod" && g.length ? (() => {
        const q = g[Math.floor(Math.random() * g.length)],
          p = oxP(q.x, q.y, 0);
        return [p[0], p[1] - 18];
      })() : OXS.anc[e[0]] || OXS.anc.yo;
    if (an) OXS.bur.push({ x: an[0], y: an[1], txt: e[1], col: e[2], t0: now });
    OXS.trab = 6;
  }
  OXS.bur = OXS.bur.filter((b) => now - b.t0 < 1800);
  OXS.bur.forEach((b) => {
    const u = (now - b.t0) / 1800;
    v.globalAlpha = u < 0.75 ? 1 : 1 - (u - 0.75) * 4;
    pill(b.x * S2, (b.y - u * 14) * S2, b.txt, "rgba(10,14,24,.82)", b.col, "c");
    v.globalAlpha = 1;
  });
  // Aviso para usar la estación cercana
  OXS.prompt = null;
  if (cerca && OXST[cerca]) {
    const r = pill(cv.width / 2, cv.height - 8 * dpr, "▶ " + oxN(OXST[cerca][0]), "rgba(10,14,24,.85)", "#ffffff", "c");
    OXS.prompt = { r, st: cerca };
  }
}
// Orden de dibujo: lo que está detrás (menor x o menor y sin traslaparse) va primero
function oxOrden(D) {
  const n = D.length,
    atras = (a, b) => {
      if (a.x1 <= b.x0 + 1e-6 && !(b.x1 <= a.x0 + 1e-6)) return a.y0 < b.y1;
      if (a.y1 <= b.y0 + 1e-6 && !(b.y1 <= a.y0 + 1e-6)) return a.x0 < b.x1;
      if (b.x1 <= a.x0 + 1e-6 || b.y1 <= a.y0 + 1e-6) return false;
      if (a.top != b.top) return !a.top;
      return a.x0 + a.x1 + a.y0 + a.y1 < b.x0 + b.x1 + b.y0 + b.y1;
    },
    vis = new Uint8Array(n),
    out = [];
  const ve = (i) => {
    if (vis[i]) return;
    vis[i] = 1;
    for (let j = 0; j < n; j++) if (j != i && !vis[j] && atras(D[j], D[i])) ve(j);
    out.push(D[i]);
  };
  const idx = D.map((_, i) => i).sort((i, j) => D[i].x0 + D[i].y0 - D[j].x0 - D[j].y0);
  idx.forEach(ve);
  return out;
}
function oxResalta(c, pts, t, piso) {
  if (Math.floor(t / 350) % 2) return;
  const n = pts.length;
  for (let i = 0; i < n; i++) oxLin(c, pts[i], pts[(i + 1) % n], piso ? "rgba(255,255,255,.75)" : "#ffffff");
}

// ---------- Bucle, toques y teclado ----------
function oxIni() {
  const cv = $("#pxc");
  if (!cv || cv._ox) return;
  cv._ox = 1;
  cv.addEventListener("pointerdown", oxToca);
  cv.addEventListener("pointermove", oxJoyMov);
  cv.addEventListener("pointerup", oxJoyFin);
  cv.addEventListener("pointercancel", oxJoyFin);
  oxRoom();
  if (!OXS.raf) OXS.raf = requestAnimationFrame(oxLoop);
}
function oxLoop(t) {
  OXS.raf = 0;
  const cv = $("#pxc");
  if (!cv || !S) return;
  OXS.raf = requestAnimationFrame(oxLoop);
  const dt = Math.min(0.1, Math.max(0, (t - (OXS.t0 || t)) / 1000));
  OXS.t0 = t;
  oxMueve(dt);
  if (OXS.trab > 0) OXS.trab -= dt;
  const lento = CFG.anim === false || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (t - OXS.ult < (lento && !OXS.ruta.length && !OXS.joy ? 500 : 66)) return;
  if (typeof hojaAbierta == "function" && hojaAbierta()) return;
  const r = cv.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) return;
  OXS.ult = t;
  try {
    oxPinta(cv, t);
  } catch (e) {
    OXS.raf && cancelAnimationFrame(OXS.raf);
    OXS.raf = 0;
    throw e;
  }
}
function oxDentro(P, x, y) {
  let d = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y != P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) d = !d;
  return d;
}
function oxToca(e) {
  if (OXS.room && OXS.room.td) return oxTocaTD(e);
  const cv = e.currentTarget,
    r = cv.getBoundingClientRect(),
    dpr = cv.width / r.width,
    X = (e.clientX - r.left) * dpr,
    Y = (e.clientY - r.top) * dpr;
  if (oxUI(X, Y)) return;
  if (OXS.prompt) {
    const q = OXS.prompt.r;
    if (X >= q[0] && X <= q[0] + q[2] && Y >= q[1] && Y <= q[1] + q[3]) return oxVe(OXS.prompt.st);
  }
  const bx = (e.clientX - r.left) / OXS.k,
    by = (e.clientY - r.top) / OXS.k;
  for (let i = OXS.hits.length - 1; i >= 0; i--) {
    const h = OXS.hits[i];
    if (h.poly ? oxDentro(h.poly, bx, by) : bx >= h.x0 - 1 && bx <= h.x1 + 1 && by >= h.y0 - 1 && by <= h.y1 + 1) {
      if (h.gente) {
        if (/^tl:/.test(h.st)) return act("tp", h.st.slice(3));
        return OXST.pers[1]();
      }
      return oxVe(h.st);
    }
  }
  const R = OXS.room,
    dx = (bx - OXX) / 8,
    dy = (by - OXY) / 4,
    gx = Math.floor((dx + dy) / 2),
    gy = Math.floor((dy - dx) / 2);
  if (!R || !oxLibre(R, gx, gy)) return;
  const c = oxCamino(R, Math.floor(OXS.px), Math.floor(OXS.py), [[gx, gy]]);
  if (c) {
    OXS.ruta = c;
    OXS.obj = null;
  }
}
document.addEventListener("keydown", (e) => {
  const cv = $("#pxc");
  if (!cv || !S || OXS.modo != "sala") return;
  const tg = (e.target.tagName || "").toLowerCase();
  if (tg == "input" || tg == "select" || tg == "textarea" || (typeof hojaAbierta == "function" && hojaAbierta())) return;
  const mv = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
  const R = OXS.room;
  if (!R) return;
  if (mv) {
    e.preventDefault();
    if (OXS.ruta.length) return;
    const i = Math.floor(OXS.px) + mv[0],
      j = Math.floor(OXS.py) + mv[1];
    if (oxLibre(R, i, j)) OXS.ruta = [[i, j]];
    else {
      const st = oxCerca();
      if (st) oxVe(st);
    }
  } else if (e.key == "Enter" && (e.target === cv || e.target === document.body)) {
    const st = oxCerca();
    if (st) {
      e.preventDefault();
      oxVe(st);
    }
  }
});
on("semana", () => {
  if (!S) return;
  const e = OXS.ev;
  if (!document.getElementById("pxc")) e.length = 0;
  const c0 = OXS.c0 == null ? S.cash : OXS.c0;
  OXS.c0 = S.cash;
  const f0 = OXS.f0 == null ? S.fans || 0 : OXS.f0;
  OXS.f0 = S.fans || 0;
  if (e.length > 10) return;
  const d = S.cash - c0;
  if (Math.abs(d) >= 1) e.push(["neg", (d >= 0 ? "+" : "−") + fm(Math.abs(d)), d >= 0 ? "#3ecf8e" : "#ff6b6b"]);
  S.pj.forEach((p) => {
    if (p.st == 0 && p.pw && e.length < 10) e.push(["prod", "+" + Math.max(1, Math.round(100 / p.pw)) + "%", "#ffb14a"]);
  });
  if ((S.fans || 0) > f0) e.push(["yo", "♥ +" + nfc((S.fans || 0) - f0), "#ff7aa8"]);
  const a = oxPremios().g;
  if (OXS.a0 != null && a > OXS.a0) e.push(["tro", "★ +" + (a - OXS.a0), "#ffd34d"]);
  OXS.a0 = a;
});

// ---------- Interfaz ----------
function oxH(edif) {
  if (edif) OXS.edif = edif;
  const R = OXS.modo == "sala" ? oxRoom() : null,
    t = (e, n, f, p) => `<span translate="no">${oxT(e, n, f, p)}</span>`,
    ch = (v, on, txt, c) => `<button class="ch${on ? " on" : ""}" data-a="oxmodo" data-v="${v}"${c ? ` style="--oxc:${c}"` : ""}>${txt}</button>`,
    sala = OXS.sala,
    dep = OXS.modo == "sala" && !["ofi", "pas"].includes(sala);
  let cuerpo;
  if (OXS.modo == "edi") cuerpo = (OXS.edif || "").replace('<div class="c edificio">', '<div class="edificio oxedi">');
  else cuerpo = `<canvas id="pxc" tabindex="0" role="application" aria-label="${esc(oxN(OXSA[sala][0]))}: ${esc(oxT("toca el suelo para caminar y toca una estación para usarla", "tap the floor to walk and tap a station to use it", "touche le sol pour marcher et une station pour l'utiliser", "toque o chão para andar e uma estação para usá-la"))}"></canvas>`;
  const est = R
    ? Object.keys(R.ST)
        .filter((k) => OXST[k])
        .map((k) => `<button class="ch" data-a="oxir" data-v="${k}">${t(...OXST[k][0])}</button>`)
        .join("")
    : "";
  const hud = OXS.full
    ? `<div class="oxhud"><b>${esc(fechaR(S.t))}</b><span>${fm(S.cash)}</span><span class="bts">${bt("adv", 1, ic("sem") + " " + oxT("+1 sem", "+1 wk", "+1 sem", "+1 sem"))}${bt("auto", "", ic(AUTO.on ? "pausa" : "auto") + " " + (AUTO.on ? oxT("Pausa", "Pause", "Pause", "Pausa") : oxT("Auto", "Auto", "Auto", "Auto")), AUTO.on ? "a" : "")}</span></div>`
    : "";
  return `<div class="c pxo${OXS.full ? " pxfull" : ""}" id="pxo"><div class="pxbar"><div class="chips">${ch("ofi", OXS.modo == "sala" && sala == "ofi", t("Mi oficina", "My office", "Mon bureau", "Meu escritório"))}${ch("pas", OXS.modo == "sala" && sala == "pas", t("Puertas", "Doors", "Portes", "Portas"))}${ch("edi", OXS.modo == "edi", t("Edificio", "Building", "Immeuble", "Prédio"))}${dep ? ch(sala, 1, t(...OXSA[sala][0]), OXSA[sala][1]) : ""}</div><span class="bts">${bt("oxcfg", "", ic("ajustes") + " " + t("Personalizar", "Customize", "Personnaliser", "Personalizar"))}${bt("oxfull", "", OXS.full ? t("Cerrar", "Close", "Fermer", "Fechar") : t("Ampliar", "Expand", "Agrandir", "Ampliar"), OXS.full ? "a" : "")}</span></div>${hud}${cuerpo}<div class="pxst">${est ? `<div class="m">${t("Estaciones", "Stations", "Postes", "Estações")}</div><div class="chips">${est}</div>` : `<div class="m">${t("Toca un piso para entrar a ese departamento.", "Tap a floor to enter that department.", "Touche un étage pour entrer dans ce département.", "Toque um andar para entrar nesse departamento.")}</div>`}</div></div>`;
}
function oxFull(on) {
  OXS.full = on ? 1 : 0;
  document.body.classList.toggle("oxfull-on", !!OXS.full);
}
const OXPISO = (k) => (k == "lobby" ? "pas" : k == "of" ? "ofi" : k == "set" ? "cre" : k == "aca" ? "tal" : /^(ig|cls)/.test(k) ? "neg" : null);
const edifToca0 = edifToca;
edifToca = function (e, cv) {
  if (OXS.modo == "edi" && cv.closest && cv.closest("#pxo")) {
    const r = cv.getBoundingClientRect(),
      y = e.clientY - r.top,
      f = EDH.find((z) => y >= z[0] && y < z[1]);
    if (!f) return;
    const s = OXPISO(f[2][1]);
    if (s) {
      bp(520, 0.03);
      oxSala(s, 1);
      return;
    }
  }
  return edifToca0(e, cv);
};
const vE0ox = vE;
vE = function () {
  const h = vE0ox();
  if (CFG.ofi === 0 || !S) return h;
  ofx();
  const i = h.indexOf('<div class="c edificio">'),
    j = i < 0 ? -1 : h.indexOf("</div></div>", i);
  if (i < 0 || j < 0) return oxH("") + h;
  return h.slice(0, i) + oxH(h.slice(i, j + 12)) + h.slice(j + 12);
};
const pg0ox = pg;
pg = function () {
  // Opcional (Personalizar): la partida abre directamente en la oficina a pantalla completa
  if (CFG.ofiIni && !OXS.edIni && S && !S.taller && tab == 0 && CFG.ofi !== 0) {
    OXS.edIni = 1;
    oxFull(1);
  }
  const r = pg0ox.apply(this, arguments);
  if (S && !S.taller) {
    if (tab == 0) OXS.vuelta = 0;
    if (!$("#pxo") && OXS.full) oxFull(0);
    document.body.classList.toggle("oxfull-on", !!(OXS.full && $("#pxo")));
    if (OXS.vuelta && tab != 0) {
      const v = $("#main .vista");
      if (v && !v.querySelector(".oxvuelve")) v.insertAdjacentHTML("afterbegin", `<div class="oxvuelve">${bt("oxvuelve", "", ic("estudio") + ` <span translate="no">${oxT("Volver a la oficina", "Back to the office", "Retour au bureau", "Voltar ao escritório")}</span>`)}</div>`);
    }
    requestAnimationFrame(oxIni);
  }
  return r;
};
ACT["oxmodo"] = (v) => {
  if (v == "edi") return oxModo("edi");
  oxSala(v, 1);
};
ACT["oxir"] = (v) => oxVe(v);
ACT["oxvuelve"] = () => {
  OXS.vuelta = 0;
  irA(0, 0);
};
ACT["oxfull"] = () => {
  oxFull(!OXS.full);
  oxRefresca();
  window.scrollTo(0, 0);
};
// Personalizar la oficina y tu personaje
function oxCfgH() {
  const o = ofx(),
    sala = OXS.modo == "sala" ? OXS.sala : "ofi",
    rm = oxRm(sala),
    t = (e, n, f, p) => `<span translate="no">${oxT(e, n, f, p)}</span>`,
    sw = (k, i, on, bg, n) => `<button class="ch oxsw${on ? " on" : ""}" data-a="oxset" data-v="${k}|${i}" aria-pressed="${on ? "true" : "false"}"><i style="background:${bg}"></i>${t(...n)}</button>`,
    sec = (tit, h) => `<label class="m">${tit}</label><div class="chips">${h}</div>`;
  const y = yr();
  return `<div class="c"><div class="k"><h2 style="margin:0">${ic("ajustes")} ${t("Personalizar", "Customize", "Personnaliser", "Personalizar")}</h2><span class="bts">${btx()}</span></div><canvas id="oxprev" class="oxprev"></canvas><div class="m">${t("Sala", "Room", "Salle", "Sala")}: <b>${t(...OXSA[sala][0])}</b> · ${t("el suelo y las paredes cambian solo en esta sala.", "floor and walls change only in this room.", "le sol et les murs ne changent que dans cette salle.", "o piso e as paredes mudam só nesta sala.")}</div>
${sec(t("Suelo", "Floor", "Sol", "Piso"), OXPI.map((x, i) => sw("pi", i, rm.pi == i, `linear-gradient(135deg,${x[1]} 50%,${x[2]} 50%)`, x[0])).join(""))}
${sec(t("Paredes", "Walls", "Murs", "Paredes"), OXPA.map((x, i) => sw("pa", i, rm.pa == i, x[1], x[0])).join(""))}
${sec(t("Muebles", "Furniture", "Meubles", "Móveis"), OXMU.map((x, i) => sw("mu", i, (o.mu | 0) == i, x[1], x[0])).join(""))}
${sec(t("Alfombra", "Rug", "Tapis", "Tapete"), OXAL.map((x, i) => sw("al", i, (o.al | 0) == i, x[1] || "transparent", x[0])).join(""))}
${sec(t("Sofá", "Sofa", "Canapé", "Sofá"), OXSO.map((x, i) => sw("so", i, (o.so | 0) == i, x, ["", "", "", ""])).join(""))}
<h3 style="margin:12px 0 0">${t("Tu personaje", "Your character", "Ton personnage", "Seu personagem")}</h3>
${sec(t("Ropa", "Clothes", "Vêtements", "Roupa"), OXRO.map((x, i) => sw("ro", i, (o.ro | 0) == i, x, ["", "", "", ""])).join(""))}
${sec(t("Pelo", "Hair", "Cheveux", "Cabelo"), OXPE.map((x, i) => sw("pe", i, (o.pe | 0) == i, x, ["", "", "", ""])).join(""))}
${sec(t("Piel", "Skin", "Peau", "Pele"), OXPL.map((x, i) => sw("pl", i, (o.pl | 0) == i, x, ["", "", "", ""])).join(""))}
${sec(t("Peinado", "Hairstyle", "Coiffure", "Penteado"), OXES.map((x, i) => `<button class="ch${(o.es | 0) == i ? " on" : ""}" data-a="oxset" data-v="es|${i}">${t(...x)}</button>`).join(""))}
<h3 style="margin:12px 0 0">${t("Decoración", "Decoration", "Décoration", "Decoração")}</h3>
<div class="chips">${OXDE.map((d) => (y >= d[2] ? `<button class="ch${o.d[d[0]] ? " on" : ""}" data-a="oxdeco" data-v="${d[0]}" aria-pressed="${o.d[d[0]] ? "true" : "false"}">${t(...d[1])}</button>` : `<button class="ch off" disabled>${t(...d[1])} · ${d[2]}</button>`)).join("")}</div>
<label class="m">${t("Vista de oficina", "Office view", "Vue du bureau", "Vista do escritório")}</label><div class="chips"><button class="ch${CFG.ofi !== 0 ? " on" : ""}" data-a="oxonoff" data-v="1">${t("Mostrar en Estudio", "Show in Studio", "Afficher dans Studio", "Mostrar no Estúdio")}</button><button class="ch${CFG.ofi === 0 ? " on" : ""}" data-a="oxonoff" data-v="0">${t("Solo el edificio clásico", "Classic building only", "Immeuble classique seul", "Só o prédio clássico")}</button></div></div>`;
}
function oxCfg() {
  const hj = $("#md .hoja"),
    y0 = hj ? hj.scrollTop : 0;
  op(oxCfgH());
  const h2 = $("#md .hoja");
  if (h2 && y0) h2.scrollTop = y0;
  requestAnimationFrame(() => {
    const cv = $("#oxprev");
    if (cv)
      try {
        oxPinta(cv, performance.now(), 1);
      } catch (e) {}
  });
}
ACT["oxcfg"] = () => oxCfg();
ACT["oxset"] = (v) => {
  const [k, i] = String(v).split("|"),
    o = ofx();
  if (k == "pi" || k == "pa") {
    const s = OXS.modo == "sala" ? OXS.sala : "ofi";
    o.rm[s] = Object.assign(o.rm[s] || {}, { [k]: +i });
  } else o[k] = +i;
  OXS.ver++;
  OXS.rk = "";
  oxCfg();
};
ACT["oxdeco"] = (v) => {
  const o = ofx();
  o.d[v] = o.d[v] ? 0 : 1;
  OXS.ver++;
  OXS.rk = "";
  oxCfg();
};
ACT["oxonoff"] = (v) => {
  CFG.ofi = +v ? 1 : 0;
  cfgSv();
  cx();
  pg();
};
