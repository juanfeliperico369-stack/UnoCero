// ===== Viñetas 3.0: dibujos vectoriales (SVG) hechos por código para las páginas de cómic =====
// Cada escena se dibuja una vez y diez «tintas» distintas la visten: aguafuerte, litografía, cartel, xilografía,
// noir, trama de imprenta, fanzine, manga, vacío y página viva. Sin imágenes, sin fuentes y sin red.
const VTIN = [
  { n: ["Aguafuerte", "Etching", "Eau-forte", "Água-forte"], pa: "#ece0c3", ti: "#2a1c10", c1: "#b9935a", c2: "#8c3b22", c3: "#d9c79c", w: 1.5, tr: "raya", ru: 2.2 },
  { n: ["Litografía", "Lithograph", "Lithographie", "Litografia"], pa: "#e6e2d3", ti: "#17243a", c1: "#6d86a3", c2: "#c98a2b", c3: "#c3cdd2", w: 1.9, tr: "grano", ru: 2.8 },
  { n: ["Cartel", "Poster", "Affiche", "Cartaz"], pa: "#f2e3bd", ti: "#1f2a1c", c1: "#5f8a5a", c2: "#c4532e", c3: "#e0b64f", w: 3.2, tr: "plano", ru: 0 },
  { n: ["Xilografía", "Woodcut", "Gravure sur bois", "Xilogravura"], pa: "#e9dfcf", ti: "#0f0d0c", c1: "#a81f1c", c2: "#a81f1c", c3: "#cfc0a6", w: 3.8, tr: "veta", ru: 6 },
  { n: ["Noir", "Noir", "Noir", "Noir"], pa: "#f4f2ec", ti: "#050507", c1: "#4a4d57", c2: "#d3122a", c3: "#a9abb3", w: 2.6, tr: "persiana", ru: 1.2 },
  { n: ["Trama de imprenta", "Halftone", "Trame d'imprimerie", "Retícula de impressão"], pa: "#fff6d8", ti: "#111111", c1: "#2a7fd4", c2: "#e8312f", c3: "#ffd52e", w: 2.8, tr: "punto", ru: 0.8 },
  { n: ["Fanzine", "Zine", "Fanzine", "Fanzine"], pa: "#f3f1ee", ti: "#101010", c1: "#ff3d8b", c2: "#ff3d8b", c3: "#c8ff2e", w: 3.4, tr: "fotocopia", ru: 4.5 },
  { n: ["Manga", "Manga", "Manga", "Mangá"], pa: "#ffffff", ti: "#0c0c12", c1: "#8d93a6", c2: "#ff5a3c", c3: "#d6dae4", w: 2, tr: "trama", ru: 0 },
  { n: ["Vacío", "Void", "Vide", "Vazio"], pa: "#fbfbfb", ti: "#14141a", c1: "#e4e5ea", c2: "#14141a", c3: "#f0f0f3", w: 1.6, tr: "nada", ru: 0.6 },
  { n: ["Página viva", "Living page", "Page vivante", "Página viva"], pa: "#fff3e2", ti: "#1a1238", c1: "#3dbfb0", c2: "#ff5470", c3: "#ffc53d", w: 2.8, tr: "punto", ru: 2 },
];
let VNID = 0;
// Azar fijo por semilla: la misma página se dibuja siempre igual
const vRnd = (s) => {
  let a = (s * 2654435761) >>> 0 || 7;
  return () => ((a = (Math.imul(a ^ (a >>> 15), 2246822519) + 0x9e3779b9) >>> 0), (a >>> 8) / 16777216);
};
function vDefs(id, E, seed) {
  const t = E.ti,
    P = (w, h, d, r) => `<pattern id="t${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${r ? ` patternTransform="rotate(${r})"` : ""}>${d}</pattern>`,
    R = vRnd(seed + 3);
  let p = "";
  if (E.tr == "raya") p = P(4, 4, `<path d="M0 1H4" stroke="${t}" stroke-width="1"/>`, 38);
  else if (E.tr == "veta") p = P(9, 7, `<path d="M0 1.5L6 2.4M3 5.2L9 4.6" stroke="${t}" stroke-width="1.9"/>`, -24);
  else if (E.tr == "persiana") p = P(8, 8, `<rect width="8" height="4.6" fill="${t}"/>`, 0);
  else if (E.tr == "punto") p = P(5, 5, `<circle cx="2.5" cy="2.5" r="1.45" fill="${t}"/>`, 45);
  else if (E.tr == "trama") p = P(3, 3, `<circle cx="1.5" cy="1.5" r=".72" fill="${t}"/>`, 45);
  else if (E.tr == "plano" || E.tr == "nada") p = P(8, 8, `<rect width="8" height="8" fill="${t}" opacity="${E.tr == "nada" ? 0.07 : 0.24}"/>`, 0);
  else {
    let d = "";
    const n = E.tr == "grano" ? 46 : 30;
    for (let i = 0; i < n; i++) d += `<circle cx="${(R() * 24).toFixed(1)}" cy="${(R() * 24).toFixed(1)}" r="${(0.35 + R() * (E.tr == "grano" ? 0.75 : 1.5)).toFixed(2)}" fill="${t}"/>`;
    p = P(24, 24, d, 0);
  }
  return `<defs>${p}${E.ru ? `<filter id="r${id}" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${seed % 97}"/><feDisplacementMap in="SourceGraphic" scale="${E.ru}" xChannelSelector="R" yChannelSelector="G"/></filter>` : ""}</defs>`;
}
// Lápiz: atajos para dibujar con la tinta elegida
function vLapiz(id, E, seed) {
  const R = vRnd(seed),
    f1 = (n) => Math.round(n * 10) / 10,
    L = {
      R,
      E,
      p: (d, fill = "none", sw = E.w, st = E.ti) => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`,
      q: (d, fill = E.ti, op = 1) => `<path d="${d}" fill="${fill}"${op < 1 ? ` opacity="${op}"` : ""}/>`,
      s: (d, op = 1) => `<path d="${d}" fill="url(#t${id})"${op < 1 ? ` opacity="${op}"` : ""}/>`,
      c: (x, y, r, fill = E.pa, sw = E.w) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" stroke="${E.ti}" stroke-width="${sw}"/>`,
      r: (x, y, w, h, fill = E.pa, sw = E.w) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}"${sw ? ` stroke="${E.ti}" stroke-width="${sw}" stroke-linejoin="round"` : ""}/>`,
      g: (h, tf) => `<g transform="${tf}">${h}</g>`,
    };
  // Persona de cuerpo entero: pies en (x, y), altura h, mira a d (1 derecha, -1 izquierda)
  L.per = (x, y, h, o = {}) => {
    const k = h / 100,
      d = o.d || 1,
      ab = o.ab || E.c1,
      pose = o.pose || "pie",
      piel = o.piel || E.pa,
      sw = Math.max(1.1, E.w * Math.min(1, 0.55 + k * 0.6)) / k;
    const t = (z, fill = "none", w = sw, st = E.ti) => `<path d="${z}" fill="${fill}" stroke="${st}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round"/>`;
    let b = "";
    if (o.neg) return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100 * d} ${f1(k * 100) / 100})"><path d="M-9 0L-8 -36L-15 -40L-13 -70Q-12 -80 -5 -81L-6 -86Q-9 -100 1 -101Q11 -100 8 -86L6 -81Q14 -79 15 -68L17 -40L9 -36L10 0L2 0L1 -30L-2 0Z" fill="${E.ti}"/></g>`;
    if (pose != "sent") b += t("M-7 -42L-8 -4L-14 0H-3L0 -34L4 0H14L8 -4L8 -42Z", E.ti, sw * 0.5);
    else b += t("M-8 -40L14 -40L16 -4L22 0H10L7 -28L-9 -26Z", E.ti, sw * 0.5);
    // brazo de atrás
    if (pose == "brazo") b += t("M8 -74Q18 -84 22 -101L27 -100Q26 -80 13 -66Z", ab);
    if (pose == "abre") b += t("M9 -75L31 -86L33 -81L11 -63Z", ab) + t("M-9 -75L-31 -86L-33 -81L-11 -63Z", ab);
    // abrigo
    b += t("M-10 -80Q-16 -76 -16 -56L-15 -34H15L16 -56Q16 -76 10 -80Q0 -84 -10 -80Z", ab);
    b += `<path d="M-10 -80Q-16 -76 -16 -56L-15 -34H-3Q-1 -58 -6 -81Z" fill="url(#t${id})"/>`;
    if (o.del) b += t("M-7 -72L-8 -36H9L8 -72Z", E.pa, sw * 0.8);
    if (pose == "pie") b += t("M10 -76Q17 -62 15 -42L10 -42Q11 -58 7 -66", ab) + `<circle cx="12.5" cy="-40" r="3.4" fill="${piel}" stroke="${E.ti}" stroke-width="${f1(sw * 0.8)}"/>`;
    if (pose == "da" || pose == "sent") b += t("M7 -72L30 -58L28 -52L5 -60Z", ab) + `<circle cx="31" cy="-54" r="3.4" fill="${piel}" stroke="${E.ti}" stroke-width="${f1(sw * 0.8)}"/>`;
    // cabeza
    b += t("M-3 -80L-3 -86H4L4 -80Z", piel, sw * 0.7) + t("M-9 -94Q-9 -84 1 -84Q10 -84 10 -95Q10 -105 0 -105Q-9 -105 -9 -94Z", piel);
    b += `<path d="M-9 -94Q-9 -84 1 -84Q-3 -90 -2 -104Q-9 -103 -9 -94Z" fill="url(#t${id})"/>`;
    if (!o.esp) b += `<path d="M3.4 -95v2.6M7.6 -95v2.6" stroke="${E.ti}" stroke-width="${f1(Math.max(1.5, sw * 0.7))}" stroke-linecap="round"/>`;
    const pe = o.pelo || "corto";
    if (pe == "corto") b += t("M-10 -93Q-13 -108 0 -109Q11 -109 11 -99Q3 -98 -2 -103Q-5 -97 -7 -92Z", E.ti, sw * 0.55, E.pa);
    if (pe == "largo") b += t("M-9 -80Q-17 -92 -11 -103Q-4 -113 7 -108Q12 -105 11 -99Q3 -98 -3 -102Q-5 -92 -4 -79Z", E.ti, sw * 0.55, E.pa);
    if (pe == "mono") b += t("M-10 -93Q-12 -108 0 -109Q11 -109 11 -99Q3 -99 -3 -103Q-6 -97 -7 -92Z", E.ti, sw * 0.55, E.pa) + `<circle cx="-8" cy="-109" r="5" fill="${E.ti}"/>`;
    if (pe == "somb") b += t("M-17 -101L18 -99L17 -103L9 -104L7 -118Q-1 -122 -8 -117L-10 -105Z", E.ti, sw * 0.55, E.pa) + `<path d="M-9 -106L9 -105" stroke="${E.c2}" stroke-width="3"/>`;
    if (pe == "punk") b += t("M-10 -94L-14 -104L-8 -102L-9 -114L-2 -106L1 -118L5 -107L12 -112L10 -99Q2 -98 -4 -102Z", E.c2, sw * 0.6);
    if (pe == "cano") b += t("M-10 -92Q-14 -106 -3 -108Q-8 -101 -7 -92Z", E.pa, sw * 0.6);
    if (o.gu) b += `<circle cx="${pose == "pie" ? 12.5 : 31}" cy="${pose == "pie" ? -40 : -54}" r="4" fill="${E.ti}"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100 * d) / 100} ${f1(k * 100) / 100})">${b}</g>`;
  };
  // Tinta: la gota con dos ojos que narra la historia
  L.tin = (x, y, r, ex = "") => {
    const e = ex == "duerme" ? `<path d="M-6 -7h5M3 -7h5" stroke="${E.pa}" stroke-width="1.8" stroke-linecap="round"/>` : `<ellipse cx="-4" cy="-8" rx="3.4" ry="${ex == "susto" ? 5 : 4}" fill="${E.pa}"/><ellipse cx="5.4" cy="-8.6" rx="3.4" ry="${ex == "susto" ? 5 : 4}" fill="${E.pa}"/><circle cx="${ex == "arriba" ? -4 : -3}" cy="${ex == "arriba" ? -10 : -7.4}" r="1.6" fill="${E.ti}"/><circle cx="${ex == "arriba" ? 5.4 : 6.4}" cy="${ex == "arriba" ? -10.6 : -8}" r="1.6" fill="${E.ti}"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1((r / 14) * 100) / 100})"${ex == "borra" ? ' opacity=".3"' : ""}><path d="M-17 1Q-24 -1 -19 -3Q-13 -4 -12 -11Q-10 -22 1 -23Q4 -29 3 -34Q9 -29 9 -22Q15 -17 14 -8Q14 -3 20 -3Q25 -1 18 1Q9 4 0 2Q-9 4 -17 1Z" fill="${E.ti}"/><path d="M7 -17Q10 -15 10 -11" stroke="${E.pa}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>${e}</g>`;
  };
  L.man = (n, f) => {
    let h = "";
    for (let i = 0; i < n; i++) h += f(i, R());
    return h;
  };
  // Edificios en fila sobre la línea y
  L.edi = (x0, x1, y, a, b, fill, luz) => {
    let h = "",
      x = x0;
    while (x < x1) {
      const w = 16 + R() * 26,
        z = a + R() * (b - a);
      h += L.r(x, y - z, w, z + 2, fill || E.ti, fill ? E.w * 0.7 : 0);
      if (R() > 0.5) h += L.q(`M${f1(x + 3)} ${f1(y - z)}L${f1(x + w / 2)} ${f1(y - z - 9)}L${f1(x + w - 3)} ${f1(y - z)}Z`, fill || E.ti);
      if (luz) for (let yy = y - z + 7; yy < y - 9; yy += 11) for (let xx = x + 4; xx < x + w - 6; xx += 8) if (R() > 0.45) h += `<rect x="${f1(xx)}" y="${f1(yy)}" width="3.6" height="5" fill="${R() > 0.4 ? luz : E.pa}"/>`;
      x += w + 1;
    }
    return h;
  };
  L.lam = (x, y, a, b) => L.q(`M${x - 6} ${y}L${x - a} ${b}H${x + a}L${x + 6} ${y}Z`, E.c3, 0.75) + L.p(`M${x} 0V${y - 12}`) + L.p(`M${x - 13} ${y}Q${x - 9} ${y - 13} ${x} ${y - 13}Q${x + 9} ${y - 13} ${x + 13} ${y}Z`, E.c2);
  L.mesa = (x, y, w, h) => L.p(`M${x} ${y}H${x + w}L${x + w + 4} ${y + 7}H${x - 4}Z`, E.c1) + L.q(`M${x + 4} ${y + 7}H${x + 11}V${y + h}H${x + 6}ZM${x + w - 11} ${y + 7}H${x + w - 4}L${x + w - 6} ${y + h}H${x + w - 11}Z`);
  return L;
}
// Escenas (lienzo de 320 × 200). m: momento, 0 a 1, para variar la composición
const VESC = {
  mano: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c3, 0) + L.s("M0 0H320V200H0Z", 0.35) + L.p("M22 38L252 18L276 178L40 196Z", E.pa) +
      L.p("M70 116Q92 70 126 92T178 84", "none", E.w * 1.5) + L.q("M176 82q4 -5 7 0q1 6 -4 6q-4 -1 -3 -6Z") +
      L.p("M184 86L214 40L224 47L194 92L181 96Z", E.c2) + L.q("M181 96L184 86L191 90Z") +
      L.p("M322 78L262 70Q246 58 226 58Q206 60 210 70Q196 72 202 82Q196 90 208 94Q206 104 220 104Q232 110 250 118L322 156Z", E.pa) + L.s("M322 120L258 96Q236 92 220 104Q232 110 250 118L322 156Z") + L.p("M210 70Q224 70 238 76M202 82Q218 82 232 88M208 94Q220 92 230 96") +
      L.q("M96 150q9 -14 18 0q3 12 -9 12q-12 0 -9 -12Z") + L.tin(130 + m * 30, 160, 13, m > 0.5 ? "arriba" : "")
    );
  },
  escritorio: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.lam(172, 52, 118, 200) + L.r(20, 26, 62, 74, E.c1) + L.p("M51 26V100M20 63H82") + L.s("M20 26H82V100H20Z", 0.7) +
      L.per(104, 196, 118, { pose: "sent", d: 1, ab: E.c2, pelo: "corto" }) + L.mesa(128, 132, 134, 70) +
      L.p("M150 131L186 126L196 131Z", E.pa) + L.p("M206 131L240 127L246 131Z", E.pa) + L.tin(214, 129, 11, m > 0.5 ? "arriba" : "") + L.r(250, 114, 11, 18, E.c1) + L.p("M253 114L250 98M256 114L259 96M258 114L264 102") +
      L.p("M36 190l14 -6l10 8l-12 6ZM282 186l12 -7l12 6l-9 9Z", E.pa)
    );
  },
  puerta: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.r(116, 20, 92, 168, E.c3) + L.q("M116 188H208L286 204H20Z", E.c3) + L.p("M116 20L76 34V204L116 188Z", E.c1) + L.s("M116 20L76 34V204L116 188Z") + L.c(83, 118, 3.4, E.c2, 1) +
      L.edi(124, 200, 188, 30, 74, E.c1) + L.per(164, 190, 104, { d: m > 0.5 ? -1 : 1, ab: E.c2, pelo: m > 0.5 ? "largo" : "corto" }) + L.q("M154 190L176 190L196 206H120Z", E.ti, 0.8) +
      L.tin(48, 190, 11, "arriba") + L.p("M232 60h44v34h-44Z", E.c1) + L.p("M238 88l12 -16l8 9l6 -6l8 13", "none", E.w * 0.7, E.pa)
    );
  },
  hojas: (L, m) => {
    const E = L.E;
    let h = L.r(-4, -4, 328, 208, E.c1, 0) + L.s("M0 0H320V200H0Z", 0.5);
    h += L.man(15, (i) => {
      const x = L.R() * 300,
        y = L.R() * 180,
        a = L.R() * 70 - 35,
        w = 34 + L.R() * 22;
      return L.g(L.r(-w / 2, -w * 0.65, w, w * 1.3, E.pa) + L.p(`M${-w / 2 + 5} ${-w * 0.4}h${w - 12}M${-w / 2 + 5} ${-w * 0.2}h${w - 18}`, "none", E.w * 0.6) + (i % 3 == 0 ? L.p(`M${-w / 4} ${w * 0.3}q${w / 4} ${-w * 0.5} ${w / 2} 0`, E.c3, E.w * 0.7) : i % 3 == 1 ? L.c(0, w * 0.18, w * 0.18, E.c2, E.w * 0.6) : ""), `translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})`);
    });
    return h + L.per(196 - m * 70, 204, 150, { ab: E.c2, pose: "da", d: m > 0.5 ? 1 : -1, pelo: "corto" }) + L.tin(66 + m * 190, 188, 15);
  },
  multitud: (L, m) => {
    const E = L.E;
    let h = L.r(-4, -4, 328, 208, E.c3, 0) + L.edi(-4, 324, 118, 26, 78, E.c1) + L.s("M0 0H320V60H0Z", 0.5);
    const pe = ["corto", "largo", "mono", "somb", "cano", "punk"],
      co = [E.c1, E.c2, E.pa, E.ti, E.c3];
    for (let f = 0; f < 3; f++) for (let i = 0; i < 9 - f; i++) h += L.per(10 + i * (36 + f * 5) + f * 8 + L.R() * 8, 158 + f * 26, 74 + f * 24, { pelo: pe[(L.R() * 6) | 0], ab: co[(L.R() * 4) | 0], d: L.R() > 0.5 ? 1 : -1, pose: L.R() > 0.72 ? "brazo" : "pie" });
    return h + (m > 0.4 ? L.p("M244 198q-3 -18 9 -19l3 -8l6 5q9 2 7 9l-7 1l1 12Z", E.c2) + L.c(262, 178, 1, E.ti, 1) : L.tin(258, 196, 12, "arriba"));
  },
  duelo: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c1, 0) + L.q("M160 -4H324V204H120Z", E.ti) + L.s("M0 0H158L122 200H0Z", 0.6) +
      L.g(L.per(74, 232, 210, { ab: E.c2, pelo: "corto", d: 1 }), "translate(0 0)") + L.per(250, 232, 210, { ab: E.pa, d: -1, pelo: ["largo", "somb", "punk"][(m * 3) | 0], gu: m > 0.33 && m < 0.66, del: m < 0.33 }) +
      L.p("M158 -4L121 204", "none", E.w * 2, E.pa) + L.tin(150, 196, 10, "susto")
    );
  },
  ciudad: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, m > 0.5 ? E.c1 : E.c3, 0) + L.c(m > 0.5 ? 246 : 74, 58, 30, E.pa) + L.s("M0 0H320V120H0Z", 0.4) + L.edi(-4, 324, 150, 40, 96, E.c1) + L.edi(-6, 324, 178, 34, 84, null, E.c3) +
      L.q("M-4 170H324V204H-4Z") + L.p("M160 172L100 204M164 172L226 204", "none", E.w, E.pa) + L.r(24, 108, 44, 58, E.pa) + L.p("M30 118h32M30 126h32", "none", E.w) + L.c(46, 146, 12, E.c2) + L.per(166, 198, 66, { esp: 1, ab: E.c2 }) + L.tin(192, 198, 8, "arriba")
    );
  },
  blanco: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.edi(-4, 324, 204, 60, 150, E.c1) + L.s("M0 40H320V204H0Z") +
      `<path d="M${120 - m * 60} -6Q${92 - m * 60} 46 ${130 - m * 50} 84Q${100 - m * 60} 130 ${150 - m * 40} 206H326V-6Z" fill="${E.tr == "nada" ? "#ffffff" : E.pa}"/>` +
      L.man(16, (i) => L.r(108 - m * 60 + L.R() * 60, L.R() * 196, 3 + L.R() * 10, 3 + L.R() * 10, i % 2 ? E.pa : E.ti, 0)) +
      L.p("M206 74q12 -10 24 0M250 74q12 -10 24 0", "none", E.w, E.c1) + L.p("M222 120q18 6 34 0", "none", E.w, E.c1) + L.per(66 - m * 14, 202, 84, { ab: E.c2, d: 1, pose: m > 0.5 ? "abre" : "pie" }) + L.tin(100 - m * 20, 200, 11, "susto")
    );
  },
  ojo: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.pa, 0) + L.s("M0 0H320V200H0Z", 0.7) + L.p("M10 104Q80 26 160 24Q246 26 312 104Q246 176 160 178Q74 176 10 104Z", E.pa, E.w * 2) +
      L.c(160, 101, 60, E.c1, E.w * 1.4) + L.man(26, (i) => { const a = (i / 26) * 6.283; return L.p(`M${(160 + Math.cos(a) * 34).toFixed(1)} ${(101 + Math.sin(a) * 34).toFixed(1)}L${(160 + Math.cos(a) * 56).toFixed(1)} ${(101 + Math.sin(a) * 56).toFixed(1)}`, "none", E.w * 0.7); }) +
      L.c(160, 101, 31, E.ti) + (m > 0.5 ? L.per(160, 126, 48, { neg: 0, ab: E.c2 }) : L.g(L.p("M-15 -11H15V12H-15Z", E.c3) + L.p("M-15 -11L0 2L15 -11"), "translate(160 101)")) + L.c(138, 80, 8, E.pa, 0) +
      L.p("M10 104Q76 10 160 8Q250 10 312 104", "none", E.w * 3) + L.man(9, (i) => L.p(`M${40 + i * 30} ${46 - Math.sin((i / 8) * 3.14) * 32}l${(i - 4) * 4} -17`, "none", E.w * 1.5))
    );
  },
  firma: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.p("M26 16L300 28L288 188L18 176Z", E.pa) + L.s("M26 16L300 28L298 48L25 36Z") +
      L.p("M56 116C70 50 92 50 84 104C80 130 72 128 82 106C100 74 112 78 108 108C120 78 134 82 130 108C142 94 150 90 154 102C160 116 176 92 184 100Q196 110 236 90", "none", E.w * 2.2) + L.p("M58 138Q150 124 246 134", "none", E.w * 1.4, E.c2) +
      L.p("M238 88L284 24L298 34L250 96L236 102Z", E.c2) + L.q("M236 102L238 88L246 93Z") + L.p("M286 22L304 34L324 8L300 -6Z", E.pa) + L.c(262, 156, 15, E.c2) + L.p("M255 156l5 6l10 -12", "none", E.w * 1.3, E.pa) + L.tin(96, 168, 12, m > 0.5 ? "" : "arriba")
    );
  },
  imprenta: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c3, 0) + L.s("M0 0H320V200H0Z", 0.45) + L.q("M-4 184H324V204H-4Z") + L.r(92, 28, 22, 158, E.c1) + L.r(206, 28, 22, 158, E.c1) + L.r(82, 20, 156, 22, E.c1) + L.s("M92 42H114V186H92Z") + L.s("M82 31H238V42H82Z") +
      L.r(152, 42, 16, 46, E.ti) + L.p("M122 88H198L204 104H116Z", E.c2) + L.p("M160 60L262 44", "none", E.w * 2.6) + L.c(264, 44, 8, E.c2) + L.r(74, 128, 172, 14, E.c1) + L.p("M96 126L224 122L230 128H92Z", E.pa) + L.q("M126 126l70 -2v3h-70Z") +
      L.per(286, 190, 118, { d: -1, pose: "da", ab: E.c2, pelo: "largo", del: 1 }) + L.man(6, (i) => L.g(L.r(-15, -10, 30, 20, E.pa) + L.p("M-10 -4h18M-10 2h12", "none", E.w * 0.6), `translate(${26 + L.R() * 40} ${150 - i * 24 - m * 8}) rotate(${(L.R() * 60 - 30).toFixed(0)})`)) + L.tin(160, 124, 10)
    );
  },
  teatro: (L, m) => {
    const E = L.E;
    let s = "";
    for (let f = 0; f < 2; f++) for (let i = 0; i < 9 - f; i++) s += m > 0.5 && !(f == 0 && i == 5) ? L.p(`M${6 + i * 36 + f * 18} ${204 + f * 4}v-${16 - f * 2}q11 -9 24 0v20Z`, E.c1) : L.q(`M${4 + i * 36 + f * 18} 206q0 -16 9 -18q-5 -14 5 -15q10 1 5 15q9 2 9 18Z`);
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.q("M150 -4L78 150H246L186 -4Z", E.c3) + L.p("M56 146H268L292 170H30Z", E.c1) + L.s("M56 146H268L292 170H30Z", 0.7) + L.q("M160 158m-58 0a58 8 0 1 0 116 0a58 8 0 1 0 -116 0", E.pa) +
      L.p("M-4 -4H76Q72 70 34 122L40 176H-4Z", E.c2) + L.p("M324 -4H246Q250 70 288 122L282 176H324Z", E.c2) + L.s("M-4 -4H40Q40 70 14 122L16 176H-4ZM324 -4H284Q284 70 306 122L304 176H324Z") + L.p("M-4 -4H324V16Q300 34 276 16Q252 34 228 16Q204 34 180 16Q156 34 132 16Q108 34 84 16Q60 34 36 16Q16 32 -4 16Z", E.c2) +
      L.per(158, 160, 96, { pose: m > 0.5 ? "pie" : "abre", ab: E.pa, pelo: "corto" }) + s
    );
  },
  azotea: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c1, 0) + L.s("M0 0H320V110H0Z", 0.6) + L.c(236, 60, 38, E.pa) + L.edi(-4, 324, 150, 14, 52, null, E.c3) + L.edi(-4, 324, 176, 10, 36, E.c1) + L.p("M-6 154H190L206 204H-6Z", E.ti) + L.p("M-6 150H192V158H-6Z", E.c1) +
      L.r(20, 104, 42, 46, E.c1) + L.p("M16 104L41 86L66 104Z", E.c2) + L.s("M20 104H36V150H20Z") + L.per(124, 152, 82, { d: 1, ab: E.c2, pelo: "corto" }) + (m > 0.4 ? L.per(160, 152, 80, { d: 1, ab: E.pa, pelo: "largo", pose: "da" }) : L.tin(156, 150, 10, "arriba")) + L.p("M262 122q5 -6 9 0q5 -6 9 0M280 98q4 -5 8 0q4 -5 8 0", "none", E.w)
    );
  },
  tormenta: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.q("M-4 -4H324V46Q290 72 260 52Q226 82 190 54Q150 84 112 54Q70 80 40 52Q14 66 -4 48Z", E.c1) + L.s("M-4 -4H324V46Q290 72 260 52Q226 82 190 54Q150 84 112 54Q70 80 40 52Q14 66 -4 48Z") +
      L.p("M226 40L196 98H216L190 152L250 84H226L252 44Z", E.c3) + L.edi(-4, 180, 180, 24, 74, E.c1) + L.man(44, () => { const x = L.R() * 330, y = 50 + L.R() * 150; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-7 19" stroke="${E.pa}" stroke-width="${E.w * 0.6}"/>`; }) +
      L.q("M-4 182Q40 172 80 182T160 182T240 182T326 180V206H-4Z", E.pa) + L.p("M-4 182Q40 172 80 182T160 182T240 182T326 180") + L.per(116 + m * 40, 190, 92, { pose: m > 0.5 ? "abre" : "pie", ab: E.c2 }) + L.r(262, 156, 30, 38, E.pa) + L.p("M268 166h18M268 174h12")
    );
  },
  tren: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c3, 0) + L.c(262, 50, 25, E.pa) + L.p("M-6 116L60 70L104 104L168 56L240 112L324 84V150H-6Z", E.c1) + L.s("M60 70L104 104L82 150H20ZM168 56L240 112L206 150H140Z") + L.q("M-4 162H324V204H-4Z") + L.p("M-4 170H324M-4 184H324", "none", E.w, E.pa) +
      L.r(112, 106, 150, 50, E.c2) + L.r(66, 84, 48, 72, E.ti) + L.r(76, 94, 26, 24, E.c3) + L.man(4, (i) => L.r(124 + i * 34, 116, 22, 20, E.pa)) + L.per(170, 146, 34, { ab: E.c1, pelo: "punk" }) + L.r(262, 118, 34, 38, E.ti) + L.r(276, 96, 11, 24, E.ti) + L.p("M296 156L318 166H292Z", E.ti) +
      L.man(6, (i) => L.c(278 - i * 26, 84 - i * 9 + m * 6, 8 + i * 2.6, E.pa)) + L.man(6, (i) => L.c(84 + i * 38, 160, 9, E.pa) + L.c(84 + i * 38, 160, 3, E.ti, 1))
    );
  },
  archivo: (L, m) => {
    const E = L.E;
    const est = (x0, x1, y0, y1, n) => L.man(n, (i) => {
      const f = i / n,
        y = y0 + (y1 - y0) * f;
      let s = L.p(`M${x0} ${y}H${x1}`, "none", E.w * 1.4, E.c1),
        x = x0 + 2;
      const h = (y1 - y0) / n;
      while (x < x1 - 7) {
        const w = 3 + L.R() * 6,
          z = h * (0.55 + L.R() * 0.3);
        if (L.R() > 0.12) s += L.r(x, y + h - z - 1, w, z, [E.c1, E.c2, E.pa, E.c3][(L.R() * 4) | 0], E.w * 0.5);
        x += w + 0.8;
      }
      return s;
    });
    return L.r(-4, -4, 328, 208, E.ti, 0) + est(2, 112, 6, 192, 6) + est(208, 318, 6, 192, 6) + L.q("M160 84L112 204H214Z", E.c3) + L.r(124, 22, 72, 170, E.ti, 0) + L.q("M160 96L126 200H200Z", E.c3) + L.per(154, 198, 100, { d: 1, pose: "da", ab: E.c2, pelo: m > 0.5 ? "somb" : "corto" }) + L.p("M182 148v10M175 158h14v18h-14Z", E.c3) + L.tin(128, 196, 9, "arriba") + L.s("M0 0H60V200H0ZM262 0H320V200H262Z");
  },
  radio: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c3, 0) + L.man(9, (i) => { const a = -1.5 + i * 0.36; return L.q(`M160 104L${(160 + Math.cos(a - 1.57 + 1.57) * 300).toFixed(0)} ${(104 + Math.sin(a) * 300).toFixed(0)}L${(160 + Math.cos(a + 0.16) * 300).toFixed(0)} ${(104 + Math.sin(a + 0.16) * 300).toFixed(0)}Z`, E.c1, 0.7); }) + L.man(7, (i) => L.p(`M${112 - i * 16} ${66 - i * 5}q-${12 + i * 2} ${38 + i * 5} 0 ${76 + i * 10}`, "none", E.w)) +
      L.p("M92 62Q92 44 110 44H212Q230 44 230 62V166H92Z", E.c2) + L.s("M92 62Q92 44 110 44H124V166H92Z") + L.c(136, 100, 27, E.pa) + L.man(5, (i) => L.p(`M${114} ${88 + i * 6}h44`, "none", E.w * 0.8)) + L.r(176, 66, 44, 26, E.pa) + L.p(`M180 86h36M${188 + m * 20} 70v18`, "none", E.w) + L.c(186, 116, 9, E.ti) + L.c(210, 116, 9, E.ti) + L.r(104, 142, 114, 10, E.ti) + L.p("M212 44L246 6", "none", E.w * 1.4) + L.c(247, 5, 4, E.c2) +
      L.q("M-4 166H324V204H-4Z") + L.tin(268, 176, 16, "") + L.per(44, 196, 88, { ab: E.c1, pelo: "punk", d: 1 })
    );
  },
  concierto: (L, m) => {
    const E = L.E;
    let g = "";
    for (let i = 0; i < 12; i++) g += L.q(`M${-6 + i * 28} 206q2 -20 11 -22q-6 -15 4 -17q11 2 5 17q9 2 11 22Z`) + (L.R() > 0.4 ? L.p(`M${10 + i * 28} 188l${(L.R() * 14 - 7).toFixed(0)} -${(22 + L.R() * 16).toFixed(0)}`, "none", 6) : "");
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.q("M40 -4L4 150H96ZM280 -4L224 150H318Z", E.c1, 0.8) + L.q("M160 -4L104 152H216Z", E.c3, 0.95) + L.r(-4, 146, 328, 60, E.c1, 0) + L.s("M-4 146H324V206H-4Z") + L.r(14, 78, 44, 70, E.c1) + L.c(36, 98, 12, E.ti) + L.c(36, 126, 16, E.ti) + L.r(262, 78, 44, 70, E.c1) + L.c(284, 98, 12, E.ti) + L.c(284, 126, 16, E.ti) +
      L.per(154, 152, 104, { pose: "brazo", ab: E.c2, pelo: m > 0.5 ? "punk" : "largo" }) + L.p("M136 98Q124 90 122 104Q126 116 138 110L186 84L184 79Z", E.c3) + L.per(98, 150, 78, { ab: E.pa, d: 1 }) + L.per(216, 150, 78, { ab: E.pa, d: -1, pelo: "mono" }) + L.man(5, (i) => L.p(`M${84 + i * 38} ${40 + ((i * 17) % 30)}v-16l10 -3v15`, "none", E.w, E.pa) + L.q(`M${84 + i * 38} ${40 + ((i * 17) % 30)}q-8 0 -7 5q6 3 7 -5ZM${94 + i * 38} ${36 + ((i * 17) % 30)}q-8 0 -7 5q6 3 7 -5Z`, E.pa)) + g
    );
  },
  mar: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.pa, 0) + L.c(160, 96, 44, E.c2) + L.s("M0 0H320V44H0Z", 0.6) + L.q("M-4 98H324V150H-4Z", E.c1) + L.man(16, (i) => L.p(`M${(L.R() * 300).toFixed(0)} ${(104 + L.R() * 38).toFixed(0)}q8 -5 16 0t16 0`, "none", E.w * 0.8, i % 3 ? E.ti : E.pa)) + L.p("M-6 150Q60 134 130 150T324 146V206H-6Z", E.c3) + L.s("M-6 172Q90 160 324 178V206H-6Z", 0.6) +
      (m > 0.5 ? L.p("M218 188V146M218 168H244M244 168V190M218 168L212 194M244 168L250 186", "none", E.w * 1.8) + L.per(96, 192, 92, { ab: E.c2, d: 1 }) : L.p("M218 188V146M218 168H244M244 168V190M218 168L212 194M244 168L250 186", "none", E.w * 1, E.ti) + L.per(120, 190, 78, { ab: E.ti, esp: 1 })) + L.tin(188, 194, 10, "arriba") + L.p("M34 58q8 -8 14 0q7 -8 14 0M76 40q6 -6 10 0q5 -6 10 0", "none", E.w)
    );
  },
  maquina: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.man(18, () => { const x = (L.R() * 40) | 0, y = (L.R() * 25) | 0; return L.p(`M${x * 8} ${y * 8}h${16 + ((L.R() * 4) | 0) * 8}v${8 + ((L.R() * 3) | 0) * 8}`, "none", E.w * 0.7, E.c1) + `<circle cx="${x * 8}" cy="${y * 8}" r="2.4" fill="${E.c1}"/>`; }) +
      L.p("M176 26H286Q298 26 298 38V130Q298 142 286 142H176Q164 142 164 130V38Q164 26 176 26Z", E.c1) + L.r(176, 38, 110, 84, E.pa) + L.s("M176 38H286V54H176Z") + L.q("M206 72h12v20h-12ZM244 72h12v20h-12Z") + L.p(m > 0.5 ? "M210 106q20 12 42 0" : "M214 108h34", "none", E.w * 1.6) + L.r(212, 142, 38, 16, E.c1) + L.p("M176 158H286L302 180H160Z", E.c1) + L.p("M174 166h114M170 173h122", "none", E.w * 0.7) +
      L.q("M176 40L60 204H190L286 122Z", E.c3, 0.35) + L.per(92, 202, 136, { d: 1, pose: "da", ab: E.c2, pelo: m > 0.5 ? "largo" : "corto" }) + L.tin(150, 198, 11, m > 0.5 ? "" : "susto")
    );
  },
  espacio: (L, m) => {
    const E = L.E,
      v = E.tr == "nada";
    return (
      L.r(-4, -4, 328, 208, v ? "#ffffff" : E.ti, 0) + L.man(46, () => `<circle cx="${(L.R() * 320).toFixed(0)}" cy="${(L.R() * 190).toFixed(0)}" r="${(0.5 + L.R() * 1.5).toFixed(1)}" fill="${v ? E.c1 : E.pa}"/>`) + L.c(238, 62, 40, v ? E.pa : E.c1) + L.s("M238 22A40 40 0 0 1 238 102Q264 62 238 22Z") + L.p("M180 78Q236 98 300 44", "none", E.w * 1.8, v ? E.ti : E.c3) +
      L.p("M-6 184Q80 146 170 172T326 166V206H-6Z", E.pa) + L.s("M-6 184Q80 146 170 172T326 166V206H-6Z", 0.5) + L.per(116, 176, 96, { ab: E.pa, d: 1, pose: m > 0.5 ? "brazo" : "pie" }) + `<circle cx="116.500" cy="85" r="15" fill="none" stroke="${v ? E.ti : E.c3}" stroke-width="${E.w}"/>` + L.tin(162, 178, 10, m > 0.5 ? "arriba" : "borra")
    );
  },
};
// Devuelve el SVG de una escena. est: tinta (0 a 9), sem: semilla, zoom: [x, y, ancho] para un primer plano
function vineta(k, est, sem, zoom) {
  const E = VTIN[((est % VTIN.length) + VTIN.length) % VTIN.length],
    id = "v" + ++VNID,
    f = VESC[k] || VESC.mano,
    L = vLapiz(id, E, sem + 11),
    m = vRnd(sem * 7 + 5)(),
    z = zoom || [0, 0, 320],
    // El fanzine lleva la tinta de color corrida, como una fotocopia a dos tintas
    corr = E.tr == "fotocopia" ? `<rect x="0" y="0" width="320" height="200" fill="url(#t${id})" opacity=".35"/>` : "";
  return `<svg class="vnt" viewBox="${z[0]} ${z[1]} ${z[2]} ${(z[2] * 0.625).toFixed(1)}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${vDefs(id, E, sem + 1)}<rect x="-10" y="-10" width="340" height="220" fill="${E.pa}"/><g${E.ru ? ` filter="url(#r${id})"` : ""}>${f(L, m)}</g>${corr}</svg>`;
}
