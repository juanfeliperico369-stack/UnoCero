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
// ---------- Elenco: cada personaje se reconoce por su silueta, su cara y sus manos ----------
// yo: bufanda al viento, mechón y la mano manchada de tinta · nina: melena cortada a cizalla, gafas de ácido, delantal y vendas
// ocre: sombrero hongo, nariz larga, bigote y guantes grises · laz: cresta, audífonos y chaqueta con parches
const VELE = { yo: { pelo: "yo", nar: 1 }, nina: { pelo: "nina", nar: 0 }, ocre: { pelo: "ocre", nar: 2 }, laz: { pelo: "laz", nar: 0 } };
// Quién está al frente en las páginas donde la historia lo nombra (nivel de La Ruta)
const VPAG = { 6: "nina", 15: "ocre", 24: "nina", 34: "ocre", 47: "laz", 65: "ocre", 73: "nina" };
const VNAR = [
  "Q12.6 -93.6 12 -91.6Q11 -90.4 9.3 -90.6",
  "L13.6 -92.4Q14.6 -90 9.2 -89.4",
  "Q14 -95 16.4 -90.6Q16 -88 9 -88.8",
  "Q11.6 -95.4 14 -94.6Q13.4 -91.2 9.2 -90.6",
];
function vPersona(id, E, x, y, h, o, f1) {
  const k = h / 100,
    d = o.d || 1,
    q = VELE[o.q] || {},
    R = vRnd(((x * 7 + y * 3 + h * 5) | 0) + 13),
    ab = o.ab || E.c1,
    pose = o.pose || "pie",
    piel = o.piel || E.pa,
    pe = q.pelo || o.pelo || "corto",
    fino = h > 58,
    v = [R(), R(), R(), R(), R()],
    nar = q.nar != null ? q.nar : (v[0] * 4) | 0,
    sw = Math.max(1.1, E.w * Math.min(1, 0.55 + k * 0.6)) / k,
    g = Math.min(sw, 2.6) * 0.5,
    cl = ab == E.ti ? E.pa : E.ti; // color de los detalles sobre el abrigo
  // Trazo de pincel: del lado de la sombra (abajo y atrás) la línea engorda
  const t = (z, fill = "none", w = sw, st = E.ti) => (fino && fill != "none" && w >= sw * 0.7 ? `<path d="${z}" transform="translate(${f1(-sw * 0.3)} ${f1(sw * 0.32)})" fill="${st}" stroke="${st}" stroke-width="${f1(w * 0.8)}" stroke-linejoin="round"/>` : "") + `<path d="${z}" fill="${fill}" stroke="${st}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round"/>`,
    l = (z, st = E.ti, w = g) => `<path d="${z}" fill="none" stroke="${st}" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`,
    s = (z) => `<path d="${z}" fill="url(#t${id})"/>`,
    n = (z, fill = E.ti) => `<path d="${z}" fill="${fill}"/>`;
  // Mano con pulgar y dedos; la tuya está manchada, la de Ocre lleva guante y la de Nina, vendas
  const mano = (mx, my, a, atras) => {
    const c = pe == "ocre" ? E.c3 : pe == "yo" && !atras ? E.ti : piel,
      z = "M-3 -3.4L1.4 -4Q6 -4.2 6.6 -1.6Q7 1.6 4.4 3L0 3.6Q-3.4 3.4 -3.4 0Z";
    return `<g transform="translate(${mx} ${my}) rotate(${a})">${t(z, c, sw * 0.7)}${t("M0 -3.4Q1.6 -7.2 3.8 -6.2Q4.4 -4.4 3 -2.8", c, sw * 0.6)}${fino ? l("M3.4 -1.2L6 -1M3.2 .8L5.8 .9", c == E.ti ? E.pa : E.ti, g * 0.8) : ""}${pe == "nina" ? l("M-3 -2.6L-1.6 3.4M-.6 -3.6L.8 3.4", E.ti, g * 0.9) : ""}</g>`;
  };
  let b = "";
  // Piernas y zapatos, con el peso en una sola pierna
  if (pose != "sent") b += t("M-9 -42L-9 -20L-11 -5L-17 -1.600Q-17.600 .4 -15 .4H-4.600L-3.400 -20L0 -34L4 -19L5.600 .4H17Q17.400 -2.400 13 -4L10.600 -5L10 -22L10 -42Z", E.ti, sw * 0.4) + (fino ? l("M-16 -1.200H-5M6.400 -1.200H16.400", E.pa, g * 0.8) : "");
  else b += t("M-8 -40L14 -41Q18 -40 17.600 -34L16.800 -5L23 -1.600Q23.400 .4 21 .4H10.400L8 -27L-9 -26Z", E.ti, sw * 0.4) + (fino ? l("M11 -1.200H22", E.pa, g * 0.8) : "");
  // Brazo de atrás
  if (pose == "brazo") b += t("M7 -75Q17 -84 20 -99L26.400 -97.400Q26 -79 12.600 -65Z", ab) + mano(23.6, -101.5, -78, 0);
  if (pose == "abre") b += t("M8 -76Q19 -79 29 -88L33 -82.600Q23 -70 10.600 -64Z", ab) + mano(33.5, -87, -38, 0) + t("M-8 -76Q-19 -79 -29 -88L-33 -82.600Q-23 -70 -10.600 -64Z", ab) + `<g transform="scale(-1 1)">${mano(33.5, -87, -38, 1)}</g>`;
  // Cola de la bufanda, detrás del abrigo
  if (pe == "yo" && fino) b += t("M-5 -81Q-14 -84 -20 -78Q-25 -74 -31 -77L-29.600 -70Q-22 -67 -16 -72Q-10 -76 -4 -75Z", E.c3, sw * 0.8) + l("M-29.600 -76L-28.400 -71M-26.600 -75.600L-25.600 -70.600");
  // Abrigo: hombro caído, espalda curva y ruedo asimétrico
  const falda = pe == "largo" && v[3] > 0.45;
  b += t(falda ? "M-9 -81Q-15 -79 -14.600 -62L-22 -27Q-8 -21 3 -26L20 -24L14.600 -58Q14.600 -78 7 -81Q-1 -84.600 -9 -81Z" : pe == "laz" ? "M-9 -81Q-16.400 -79 -17 -62L-16.400 -44Q-2 -40 15.400 -43L16.600 -60Q15 -78.600 7 -81Q-1 -84.600 -9 -81Z" : "M-9 -81Q-15.600 -78.600 -16.200 -58L-18.600 -32Q-9 -27.600 1 -32.600L15.600 -30Q18 -46 16.600 -60Q14.600 -78.600 7 -81Q-1 -84.600 -9 -81Z", ab);
  b += s(falda ? "M-9 -81Q-15 -79 -14.600 -62L-22 -27Q-14 -24 -9 -24.600L-6 -56Z" : pe == "laz" ? "M-9 -81Q-16.400 -79 -17 -62L-16.400 -44L-8 -42Q-4 -62 -9 -81Z" : "M-9 -81Q-15.600 -78.600 -16.200 -58L-18.600 -32L-8 -30Q-2 -56 -9 -81Z");
  if (fino) {
    if (pe == "nina" || o.del) b += t("M-5.400 -73L6.600 -73.600L8 -61Q13 -52 11.600 -35Q3 -31.600 -6.600 -35.600Q-9.400 -52 -5.600 -61Z", E.pa, sw * 0.7) + l("M-5.400 -73L-7.400 -81M6.600 -73.600L5 -81.600M-3 -52H8L7 -44H-2Z") + n("M1 -58q3 -2 4 1q-1 3 -4 2ZM6 -39q2 -1 2 1t-2 0Z");
    else if (pe == "laz") b += l("M3 -82L4.600 -43M-13 -60L-6 -61M9 -63L13 -62", cl) + n("M-12 -56h7v6h-7Z", E.c2 == ab ? E.c3 : E.c2) + l("M-12 -56h7v6h-7Z");
    else if (falda) b += l("M-10 -58Q0 -54.600 13 -58M-8 -50L-12 -28M2 -52L2 -29M10 -52L13 -28", cl);
    else b += l(`M-1 -81L5.400 -66L8 -80M5.400 -66Q6.600 -48 4 -32M${-10 + v[1] * 2} -49L-3 -50M10 -51L15 -50`, cl) + n("M7.600 -61h2v2h-2ZM7.800 -53h2v2h-2Z", cl);
    if (pe == "ocre") b += n("M-8 -72l4 -1.600l.4 4.600Z", E.c2) + l("M2 -58Q-6 -54 -9 -58", cl);
    // Telas distintas para la gente de la calle: rayas, lunares o liso
    if (!q.pelo && !falda && !o.del && v[2] > 0.6) b += v[2] > 0.8 ? l("M9 -74L15 -73M8.600 -69L16 -67.600M-14 -44L-2 -43M9 -44L16 -43.400M-15 -38L-3 -37", cl, g * 0.9) : n("M11 -70h2v2h-2ZM12 -46h2v2h-2ZM9 -38h2v2h-2ZM-3 -44h2v2h-2ZM-1 -68h2v2h-2Z", cl);
  }
  if (pose == "pie") b += t("M8 -77Q18 -72 16.600 -55L15.400 -43.600L9.600 -44L9.800 -57Q9.400 -64 5 -68Z", ab) + mano(12.8, -40.6, 82, 0);
  if (pose == "da" || pose == "sent") b += t("M6 -76Q13 -72 18 -64L30.600 -59.400L28.600 -53.400L14 -56.600Q6 -60 3 -67Z", ab) + mano(32.5, -55.4, 14, 0);
  // Cuello y cabeza de tres cuartos, con nariz propia
  b += t("M-4.400 -79L-3.600 -87L4.600 -86.600L5 -80Q0 -77 -4.400 -79Z", piel, sw * 0.6);
  b += t(`M-9.400 -96Q-9.600 -105 .4 -106Q8.600 -105.600 9.800 -98.600L10 -96.600${VNAR[nar]}L9.400 -87Q8 -82.600 3 -82.800Q-5 -83.400 -7.600 -89.600Q-9.200 -92.600 -9.400 -96Z`, piel);
  b += s("M-9.400 -96Q-9.200 -92.600 -7.600 -89.600Q-5 -83.400 3 -82.800Q-1 -87 -2 -92Q-3 -98 -1.600 -105.800Q-9.600 -104.600 -9.400 -96Z");
  if (!o.esp) {
    b += n(`M4 -97.400q1.700 -.6 1.900 1.400q0 2 -1.300 2q-1.500 -.2 -.6 -3.400ZM8.200 -97.200q1.200 -.2 1.200 1.400q-.2 1.700 -1 1.600q-1 -.4 -.2 -3Z`);
    if (fino) {
      const ce = o.enf ? 1.6 : pe == "ocre" ? -1.4 : v[1] * 2.4 - 1.2;
      b += l(`M2.600 ${f1(-99.6 - ce * 0.5)}Q4.600 -101 6.200 ${f1(-99.8 + ce * 0.5)}`, E.ti, g * 1.3) + (pe == "ocre" ? "" : l(o.enf ? "M4.600 -86Q6.600 -87.400 8.600 -86.400" : v[4] > 0.5 ? "M4 -87.200Q6 -85 8.600 -86.600" : "M4.800 -86.400L8.400 -86.800"));
      if (!q.pelo && v[3] < 0.2) b += l("M2 -98.200h5v4.600h-5ZM7 -96.400h1.200v2.600h2.200v-4.400h-3.400", E.ti, g);
      if (pe == "corto" && v[4] < 0.3) b += n("M-4 -91Q-3 -82 4 -82Q9 -82.400 9.400 -88Q7 -89.400 4 -88.600Q0 -88 -1 -92Z") + l("M4.600 -85.800h3.400", E.pa);
    }
  }
  if (fino && !/largo|nina|laz/.test(pe)) b += t("M-3.600 -96.400Q-7 -96.800 -6.600 -93.400Q-6 -90.600 -3.200 -91.600Z", piel, sw * 0.5);
  // Pelo y sombrero
  const p9 = (z, c = E.ti, w = 0.5, st) => t(z, c, sw * w, st || (c == E.ti ? E.pa : E.ti));
  if (pe == "yo") b += p9("M-8.600 -90Q-15 -100 -9.600 -108Q-7 -112.600 -2 -112L-4 -116.600L3 -112.400L8.600 -117L8.400 -111Q14.600 -108.600 11.600 -101Q9.400 -104 6 -103.600L6.600 -100.800Q1 -104.600 -2.600 -100.600L-3 -97L-6 -97Q-7.600 -94 -8.600 -90Z") + t("M-7.600 -84Q0 -78.600 8.400 -83.600L9.600 -77.600Q0 -71.600 -8.600 -77.400Z", E.c3, sw * 0.8) + (fino ? l("M-3 -80.600L-3.400 -75.600M2 -80L2.400 -75.400") : "");
  if (pe == "nina") b += p9("M-3 -83L-15.400 -81.400Q-13.600 -88 -14 -97Q-13 -110.600 0 -111.400Q11.600 -111 11.800 -100L8.600 -98.600L6.400 -102.600L-1.400 -98.600Q-3.600 -92 -3 -83Z") + (fino ? l("M-8 -103Q-10.600 -94 -10 -85M-4.600 -104.600Q-7 -95 -6.400 -85", E.pa, g) : "") + `<circle cx="1.500" cy="-107.500" r="4.200" fill="${E.c3}" stroke="${E.ti}" stroke-width="${f1(sw * 0.6)}"/><circle cx="9" cy="-106.500" r="3.400" fill="${E.c3}" stroke="${E.ti}" stroke-width="${f1(sw * 0.6)}"/>` + l("M-2.600 -107.600L-12.400 -103.600");
  if (pe == "ocre") b += n("M-9.600 -101Q-11 -94 -7 -90.600L-4 -96L-3 -101Z", E.c3) + l("M-9 -99L-6.400 -93M-6.600 -100L-5 -95") + p9("M-17 -101.600Q-12 -105 -9 -104.600Q-11.600 -119.600 1 -120Q12.600 -119.600 10.600 -104Q15 -103.600 18.600 -100.400Q0 -97.600 -17 -101.600Z") + l("M-9.200 -106Q0 -103.400 10.600 -105.400", E.c2, g * 3) + n("M2 -88.600Q6 -91 9.400 -88.800Q13 -87.400 15 -90Q14.600 -85.600 9 -85.800Q5 -83.600 .6 -85.400Q3 -86 2 -88.600Z");
  if (pe == "laz") b += p9("M-9.600 -93Q-12.600 -100 -9 -105L-15 -109L-8.600 -109.600L-10 -117L-3.600 -111.800L-1 -121L3 -112.600L9.600 -118L8.600 -109.400L14 -109.600L10 -102.600Q2 -105.600 -3 -102Q-6 -99 -9.600 -93Z", E.c2, 0.7) + l("M-9.600 -98Q-10 -110 1 -110.600Q7 -110.600 9 -106", E.ti, g * 2.6) + t("M-9.400 -98.600Q-3.600 -101 -2.600 -95Q-3 -89 -8.400 -90Q-11.600 -94 -9.400 -98.600Z", E.c3, sw * 0.7) + (fino ? l("M11 -89.600q1.600 .6 1 2") : "");
  if (pe == "corto") b += v[2] < 0.5 ? p9("M-8.600 -91Q-14.600 -103 -7 -109Q1 -114 9 -109.600Q13 -106 11 -100.600Q4 -99.600 -1.600 -103.600Q-4 -99 -5.600 -96.600Q-7 -95.600 -8.600 -91Z") : p9("M-8.800 -92Q-12.600 -101 -9 -106L-12 -109.600L-6 -109.400Q0 -114 6 -111.400L11.600 -112.600L11 -103Q8 -101 5.600 -103.600Q1 -101 -3 -101.600Q-6 -98 -8.800 -92Z");
  if (pe == "largo") b += p9(v[1] < 0.5 ? "M-4 -80Q-17 -76 -17.600 -87Q-12 -92 -13.600 -99Q-12 -112 1 -111.600Q12.600 -111 11.800 -101Q6 -99.600 2 -104.600Q-3 -101 -3.600 -94Q-6 -87 -4 -80Z" : "M-8 -92Q-14 -103 -6 -109Q2 -114 9.600 -109Q13 -105 11 -100Q3 -100 -2 -104.600Q-5 -98 -8 -92Z") + (v[1] < 0.5 ? "" : p9("M-9 -99Q-17 -98 -16 -88Q-20 -80 -13.600 -70Q-14 -78 -10 -84Q-7 -92 -9 -99Z") + l("M-15.600 -88.600L-10.600 -87.400", E.c2, g * 2));
  if (pe == "mono") b += p9("M-8.600 -91Q-13 -103 -6 -109Q2 -113 9 -109Q12.600 -106 11 -100.600Q3 -100 -2.600 -104Q-5 -97 -8.600 -91Z") + p9("M-9 -106Q-17 -107 -15.600 -114Q-10 -120 -4.600 -114Q-3.600 -109 -9 -106Z") + l("M-15 -117L-4 -108.600", E.c2, g * 1.8);
  if (pe == "somb") b += v[3] < 0.35 ? p9("M-11 -100Q-13 -112 1 -112.600Q10 -112.600 10.600 -104L19 -101.600Q17 -98.600 9 -100.600Q0 -103 -5 -99Z", E.c2, 0.7) + l("M-10 -103Q0 -107 10 -103.600") : v[3] < 0.7 ? p9("M-20 -100Q-6 -105 -7 -114Q0 -120 7.600 -114Q8 -106 20 -101.600Q0 -96.600 -20 -100Z") + l("M-7 -107Q0 -104.600 8 -107", E.c2, g * 2.6) : p9("M-10.600 -98Q-15 -109 -4 -113.600Q-1 -118.600 2 -114Q12.600 -112 11 -100Q0 -104.600 -10.600 -98Z", E.c2, 0.7) + l("M-10 -101Q0 -107 11 -103M-1 -113V-105");
  if (pe == "punk") b += p9("M-9.600 -94L-15 -103L-8.600 -102.600L-11.600 -113L-4 -107L-2 -119L3.600 -108.600L11 -115L10 -100.600Q2 -100 -4 -103Z", E.c2, 0.6);
  if (pe == "cano") b += p9("M-8.600 -90Q-16 -94 -13 -103Q-9 -107 -4.600 -105Q-8 -98 -6 -91Z", E.pa, 0.6) + (fino ? l("M-1 -103.600Q3 -102.600 6 -103.600", E.ti, g * 0.8) : "");
  if (o.gu) b += mano(pose == "pie" ? 12.8 : 32.5, pose == "pie" ? -40.6 : -55.4, pose == "pie" ? 82 : 14, 0).split(piel).join(E.c3);
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100 * d) / 100} ${f1(k * 100) / 100})">${b}</g>`;
}
// El perro de la fila doce: oreja caída, parche en el ojo y paciencia
function vPerro(E, x, y, z, d) {
  const w = (E.w / z) * 0.9;
  return `<g transform="translate(${x} ${y}) scale(${z * (d || 1)} ${z})" stroke="${E.ti}" stroke-width="${w.toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"><path d="M-12 -4Q-22 -6 -21 -16Q-19 -18 -18 -14Q-17 -9 -11 -9Z" fill="${E.c2}"/><path d="M-12 0Q-15 -16 -4 -24Q-3 -33 6 -35Q12 -36 14 -31L22 -28Q24 -24 20 -22.500L12 -21Q11 -12 12 0H6L4 -10L1 0Z" fill="${E.c2}"/><path d="M2 -34Q-6 -34 -6 -23Q-4 -18 0 -22Q4 -27 2 -34Z" fill="${E.ti}"/><path d="M7 -33Q13 -34 13.500 -29Q11 -26 7 -28Z" fill="${E.pa}" stroke="none"/><circle cx="10.500" cy="-29.500" r="1.500" fill="${E.ti}" stroke="none"/><path d="M20 -28.500q4 .5 2.500 3q-3 .5 -2.500 -3Z" fill="${E.ti}"/><path d="M3 -20Q8 -17 12 -20" fill="none"/></g>`;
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
      d = o.d || 1;
    if (o.neg) return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100 * d} ${f1(k * 100) / 100})"><path d="M-9 0L-8 -36L-15 -40L-13 -70Q-12 -80 -5 -81L-6 -86Q-9 -100 1 -101Q11 -100 8 -86L6 -81Q14 -79 15 -68L17 -40L9 -36L10 0L2 0L1 -30L-2 0Z" fill="${E.ti}"/></g>`;
    return vPersona(id, E, x, y, h, o, f1);
  };
  L.can = (x, y, z, d) => vPerro(E, x, y, z, d);
  // Tinta: la gota con dos ojos que narra la historia
  L.tin = (x, y, r, ex = "") => {
    const e = ex == "duerme" ? `<path d="M-6 -7h5M3 -7h5" stroke="${E.pa}" stroke-width="1.8" stroke-linecap="round"/>` : `<ellipse cx="-4" cy="-8" rx="3.4" ry="${ex == "susto" ? 5 : 4}" fill="${E.pa}"/><ellipse cx="5.4" cy="-8.6" rx="3.4" ry="${ex == "susto" ? 5 : 4}" fill="${E.pa}"/><circle cx="${ex == "arriba" ? -4 : -3}" cy="${ex == "arriba" ? -10 : -7.4}" r="1.6" fill="${E.ti}"/><circle cx="${ex == "arriba" ? 5.4 : 6.4}" cy="${ex == "arriba" ? -10.6 : -8}" r="1.6" fill="${E.ti}"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1((r / 14) * 100) / 100})"${ex == "borra" ? ' opacity=".3"' : ""}><path d="M-14 1.500Q-18 0 -16 -4Q-14.500 -7 -14 -12Q-12 -21 -3 -24Q3 -27 2 -35Q9 -30 10 -23Q16 -18 15.500 -9Q15.500 -5 17.500 -2Q18 1.500 13 2Q10 1 8 3Q5 5.500 1 2.500Q-3 1 -6 3Q-10 4.500 -14 1.500ZM-20 -1Q-18.500 1.500 -21 2.300Q-24.500 2 -23.500 -.5Q-22 -2.500 -20 -1Z" fill="${E.ti}" stroke="${E.pa}" stroke-width="1.700" paint-order="stroke"/><path d="M7 -17Q10 -15 10 -11" stroke="${E.pa}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>${e}</g>`;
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
      const te = (R() * 6) | 0,
        yt = y - z,
        c9 = fill || E.ti,
        lin = fill ? E.ti : E.c3;
      if (te == 0) h += L.p(`M${f1(x - 2)} ${f1(yt)}L${f1(x + w * 0.42)} ${f1(yt - 11)}L${f1(x + w + 2)} ${f1(yt)}Z`, c9, E.w * 0.7);
      else if (te == 1) h += L.p(`M${f1(x + 4)} ${f1(yt)}V${f1(yt - 9)}h6v9M${f1(x + 3)} ${f1(yt - 9)}h8`, c9, E.w * 0.7);
      else if (te == 2) h += L.p(`M${f1(x + w / 2 - 5)} ${f1(yt)}l1.500 -6h7l1.500 6M${f1(x + w / 2 - 5)} ${f1(yt - 6)}v-8q5 -5 10 0v8Z`, c9, E.w * 0.6);
      else if (te == 3) h += L.p(`M${f1(x)} ${f1(yt)}v-4h4v4h4v-4h4v4h4v-4h4v4`, c9, E.w * 0.6);
      else if (te == 4 && b < 90) h += L.p(`M${f1(x + w * 0.6)} ${f1(yt)}v-13m-5 2.500h10m-8 3.500h6`, "none", E.w * 0.6);
      h += `<path d="M${f1(x + 1)} ${f1(yt + 3)}h${f1(w - 2)}" stroke="${lin}" stroke-width="${f1(E.w * 0.5)}" opacity=".7"/>`;
      const arco = R() > 0.55,
        vt = (xx, yy, c) => (arco ? `<path d="M${f1(xx)} ${f1(yy + 5.5)}v-3.500q1.900 -3 3.800 0v3.500Z" fill="${c}"/>` : `<path d="M${f1(xx)} ${f1(yy)}h3.700v5.200h-3.700Z" fill="${c}"/>`);
      if (luz) for (let yy = yt + 7; yy < y - 9; yy += 11) for (let xx = x + 4; xx < x + w - 6; xx += 8) R() > 0.45 && (h += vt(xx, yy, R() > 0.4 ? luz : E.pa));
      else if (fill && z > 26 && w > 20) for (let i = 0; i < 4; i++) h += vt(x + 4 + ((R() * (w - 10)) | 0), yt + 8 + ((R() * (z - 20)) | 0), E.ti);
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
      L.p("M322 72L268 64Q250 60 240 72Q230 92 246 110Q258 124 284 130L322 152Z", E.pa) + L.s("M322 118L262 112Q250 116 284 130L322 152Z") +
      L.p("M264 122Q236 126 217 115Q209 108 214 102Q222 98 238 106Z", E.pa) + L.p("M258 110Q230 112 211 101Q203 94 209 88Q218 85 234 94Z", E.pa) + L.p("M270 84Q244 64 216 64Q200 66 197 75Q199 84 211 83Q230 85 246 100Q258 104 270 84Z", E.pa) +
      L.q("M197 75Q199 84 211 83L214 73Q206 66 200 69Z") + L.p("M212 89q-6 3 -1 8M218 103q-6 4 0 9", "none", E.w * 0.6) + L.p("M226 67l3 8M234 69l3 8M252 78q6 5 5 12M266 98q10 6 24 8", "none", E.w * 0.6) + L.p("M298 60L326 56V160L292 140Q300 100 298 60Z", E.c2) + L.p("M306 62Q308 100 302 144", "none", E.w * 0.7) + L.c(311, 84, 2.6, E.pa, E.w * 0.6) + L.c(309, 118, 2.6, E.pa, E.w * 0.6) +
      L.q("M96 150q9 -14 18 0q3 12 -9 12q-12 0 -9 -12Z") + L.tin(130 + m * 30, 160, 13, m > 0.5 ? "arriba" : "")
    );
  },
  escritorio: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.lam(172, 52, 118, 200) + L.r(20, 26, 62, 74, E.c1) + L.p("M51 26V100M20 63H82") + L.s("M20 26H82V100H20Z", 0.7) +
      L.per(104, 196, 118, { pose: "sent", d: 1, ab: E.c2, q: "yo" }) + L.mesa(128, 132, 134, 70) +
      L.p("M150 131L186 126L196 131Z", E.pa) + L.p("M206 131L240 127L246 131Z", E.pa) + L.tin(214, 129, 11, m > 0.5 ? "arriba" : "") + L.r(250, 114, 11, 18, E.c1) + L.p("M253 114L250 98M256 114L259 96M258 114L264 102") +
      L.p("M36 190l14 -6l10 8l-12 6ZM282 186l12 -7l12 6l-9 9Z", E.pa)
    );
  },
  puerta: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.r(116, 20, 92, 168, E.c3) + L.q("M116 188H208L286 204H20Z", E.c3) + L.p("M116 20L76 34V204L116 188Z", E.c1) + L.s("M116 20L76 34V204L116 188Z") + L.c(83, 118, 3.4, E.c2, 1) +
      L.edi(124, 200, 188, 30, 74, E.c1) + L.per(164, 190, 104, { d: m > 0.5 ? -1 : 1, ab: E.c2, q: m > 0.5 ? "nina" : "yo" }) + L.q("M154 190L176 190L196 206H120Z", E.ti, 0.8) +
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
    return h + L.per(196 - m * 70, 204, 150, { ab: E.c2, pose: "da", d: m > 0.5 ? 1 : -1, q: "yo" }) + L.tin(66 + m * 190, 188, 15);
  },
  multitud: (L, m) => {
    const E = L.E;
    let h = L.r(-4, -4, 328, 208, E.c3, 0) + L.edi(-4, 324, 118, 26, 78, E.c1) + L.s("M0 0H320V60H0Z", 0.5);
    const pe = ["corto", "largo", "mono", "somb", "cano", "punk"],
      co = [E.c1, E.c2, E.pa, E.ti, E.c3];
    for (let f = 0; f < 3; f++) for (let i = 0; i < 9 - f; i++) h += L.per(10 + i * (36 + f * 5) + f * 8 + L.R() * 8, 158 + f * 26, 74 + f * 24, { pelo: pe[(L.R() * 6) | 0], ab: co[(L.R() * 4) | 0], d: L.R() > 0.5 ? 1 : -1, pose: L.R() > 0.72 ? "brazo" : "pie" });
    return h + (m > 0.4 ? L.can(256, 199, 1.15, 1) : L.tin(258, 196, 12, "arriba"));
  },
  duelo: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c1, 0) + L.q("M160 -4H324V204H120Z", E.ti) + L.s("M0 0H158L122 200H0Z", 0.6) +
      L.per(74, 236, 196, { ab: E.c2, q: "yo", d: 1 }) + L.per(250, 236, 194, { ab: { nina: E.pa, ocre: E.ti, laz: E.c3 }[L.q9 || ["nina", "ocre", "laz"][(m * 3) | 0]], d: -1, q: L.q9 || ["nina", "ocre", "laz"][(m * 3) | 0], enf: m > 0.6 }) +
      L.p("M158 -4L121 204", "none", E.w * 2, E.pa) + L.tin(150, 196, 10, "susto")
    );
  },
  ciudad: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, m > 0.5 ? E.c1 : E.c3, 0) + L.c(m > 0.5 ? 246 : 74, 58, 30, E.pa) + L.s("M0 0H320V120H0Z", 0.4) + L.edi(-4, 324, 150, 40, 96, E.c1) + L.edi(-6, 324, 178, 34, 84, null, E.c3) +
      L.q("M-4 170H324V204H-4Z") + L.p("M160 172L100 204M164 172L226 204", "none", E.w, E.pa) + L.r(24, 108, 44, 58, E.pa) + L.p("M30 118h32M30 126h32", "none", E.w) + L.c(46, 146, 12, E.c2) + L.per(166, 198, 66, { esp: 1, ab: E.c2, q: "yo" }) + L.tin(192, 198, 8, "arriba")
    );
  },
  blanco: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.edi(-4, 324, 204, 60, 150, E.c1) + L.s("M0 40H320V204H0Z") +
      `<path d="M${120 - m * 60} -6Q${92 - m * 60} 46 ${130 - m * 50} 84Q${100 - m * 60} 130 ${150 - m * 40} 206H326V-6Z" fill="${E.tr == "nada" ? "#ffffff" : E.pa}"/>` +
      L.man(16, (i) => L.r(108 - m * 60 + L.R() * 60, L.R() * 196, 3 + L.R() * 10, 3 + L.R() * 10, i % 2 ? E.pa : E.ti, 0)) +
      L.p("M206 74q12 -10 24 0M250 74q12 -10 24 0", "none", E.w, E.c1) + L.p("M222 120q18 6 34 0", "none", E.w, E.c1) + L.per(66 - m * 14, 202, 84, { ab: E.c2, q: "yo", d: 1, pose: m > 0.5 ? "abre" : "pie" }) + L.tin(100 - m * 20, 200, 11, "susto")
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
      L.c(122, 31, 6.5, E.pa) + L.c(198, 31, 6.5, E.pa) + L.p("M116 30H128M192 30H204", "none", E.w * 1.2) + L.r(152, 42, 16, 46, E.ti) + L.p("M152 52l16 5M152 62l16 5M152 72l16 5", "none", E.w * 0.7, E.pa) + L.p("M122 88H198L204 104L196 110L188 104L180 110L172 104L164 110L156 104L148 110L140 104L132 110L124 104L116 104Z", E.c2) + L.p("M160 60L262 44", "none", E.w * 2.6) + L.c(264, 44, 8, E.c2) + L.r(74, 128, 172, 14, E.c1) + L.p("M96 126L224 122L230 128H92Z", E.pa) + L.q("M126 126l70 -2v3h-70Z") +
      L.per(286, 190, 118, { d: -1, pose: "da", ab: E.pa, q: "nina" }) + L.man(6, (i) => L.g(L.r(-15, -10, 30, 20, E.pa) + L.p("M-10 -4h18M-10 2h12", "none", E.w * 0.6), `translate(${26 + L.R() * 40} ${150 - i * 24 - m * 8}) rotate(${(L.R() * 60 - 30).toFixed(0)})`)) + L.tin(160, 124, 10)
    );
  },
  teatro: (L, m) => {
    const E = L.E;
    let s = "";
    for (let f = 0; f < 2; f++) for (let i = 0; i < 9 - f; i++) s += m > 0.5 ? (f == 0 && i == 5 ? L.can(198, 200, 0.95, -1) : "") + L.p(`M${6 + i * 36 + f * 18} ${204 + f * 4}v-${16 - f * 2}q11 -9 24 0v20Z`, E.c1) : L.q(`M${4 + i * 36 + f * 18} 206q0 -16 9 -18q-5 -14 5 -15q10 1 5 15q9 2 9 18Z`);
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.q("M150 -4L78 150H246L186 -4Z", E.c3) + L.p("M56 146H268L292 170H30Z", E.c1) + L.s("M56 146H268L292 170H30Z", 0.7) + L.q("M160 158m-58 0a58 8 0 1 0 116 0a58 8 0 1 0 -116 0", E.pa) +
      L.p("M-4 -4H76Q72 70 34 122L40 176H-4Z", E.c2) + L.p("M324 -4H246Q250 70 288 122L282 176H324Z", E.c2) + L.s("M-4 -4H40Q40 70 14 122L16 176H-4ZM324 -4H284Q284 70 306 122L304 176H324Z") + L.p("M-4 -4H324V16Q300 34 276 16Q252 34 228 16Q204 34 180 16Q156 34 132 16Q108 34 84 16Q60 34 36 16Q16 32 -4 16Z", E.c2) +
      L.per(158, 160, 96, { pose: m > 0.5 ? "pie" : "abre", ab: E.pa, q: "yo" }) + s
    );
  },
  azotea: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c1, 0) + L.s("M0 0H320V110H0Z", 0.6) + L.c(236, 60, 38, E.pa) + L.edi(-4, 324, 150, 14, 52, null, E.c3) + L.edi(-4, 324, 176, 10, 36, E.c1) + L.p("M-6 154H190L206 204H-6Z", E.ti) + L.p("M-6 150H192V158H-6Z", E.c1) +
      L.r(20, 104, 42, 46, E.c1) + L.p("M16 104L41 86L66 104Z", E.c2) + L.s("M20 104H36V150H20Z") + L.per(124, 152, 82, { d: 1, ab: E.c2, q: "yo" }) + (m > 0.4 ? L.per(160, 152, 80, { d: 1, ab: E.pa, q: "nina", pose: "da" }) : L.tin(156, 150, 10, "arriba")) + L.p("M262 122q5 -6 9 0q5 -6 9 0M280 98q4 -5 8 0q4 -5 8 0", "none", E.w)
    );
  },
  tormenta: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.q("M-4 -4H324V46Q290 72 260 52Q226 82 190 54Q150 84 112 54Q70 80 40 52Q14 66 -4 48Z", E.c1) + L.s("M-4 -4H324V46Q290 72 260 52Q226 82 190 54Q150 84 112 54Q70 80 40 52Q14 66 -4 48Z") +
      L.p("M226 40L196 98H216L190 152L250 84H226L252 44Z", E.c3) + L.edi(-4, 180, 180, 24, 74, E.c1) + L.man(44, () => { const x = L.R() * 330, y = 50 + L.R() * 150; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-7 19" stroke="${E.pa}" stroke-width="${E.w * 0.6}"/>`; }) +
      L.q("M-4 182Q40 172 80 182T160 182T240 182T326 180V206H-4Z", E.pa) + L.p("M-4 182Q40 172 80 182T160 182T240 182T326 180") + L.per(116 + m * 40, 190, 92, { pose: m > 0.5 ? "abre" : "pie", ab: E.c2, q: "yo" }) + L.r(262, 156, 30, 38, E.pa) + L.p("M268 166h18M268 174h12")
    );
  },
  tren: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c3, 0) + L.c(262, 50, 25, E.pa) + L.p("M-6 116L60 70L104 104L168 56L240 112L324 84V150H-6Z", E.c1) + L.s("M60 70L104 104L82 150H20ZM168 56L240 112L206 150H140Z") + L.q("M-4 162H324V204H-4Z") + L.p("M-4 170H324M-4 184H324", "none", E.w, E.pa) +
      L.r(112, 106, 150, 50, E.c2) + L.r(66, 84, 48, 72, E.ti) + L.r(76, 94, 26, 24, E.c3) + L.man(4, (i) => L.r(124 + i * 34, 116, 22, 20, E.pa)) + L.per(170, 146, 34, { ab: E.c1, q: VTIN.indexOf(E) > 5 ? "laz" : "yo" }) + L.r(262, 118, 34, 38, E.ti) + L.r(276, 96, 11, 24, E.ti) + L.p("M296 156L318 166H292Z", E.ti) +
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
    return L.r(-4, -4, 328, 208, E.ti, 0) + est(2, 112, 6, 192, 6) + est(208, 318, 6, 192, 6) + L.q("M160 84L112 204H214Z", E.c3) + L.r(124, 22, 72, 170, E.ti, 0) + L.q("M160 96L126 200H200Z", E.c3) + L.per(154, 198, 100, { d: 1, pose: "da", ab: m > 0.5 ? E.c1 : E.c2, q: m > 0.5 ? "ocre" : "yo" }) + L.p("M182 148v10M175 158h14v18h-14Z", E.c3) + L.tin(128, 196, 9, "arriba") + L.s("M0 0H60V200H0ZM262 0H320V200H262Z");
  },
  radio: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.c3, 0) + L.man(9, (i) => { const a = -1.5 + i * 0.36; return L.q(`M160 104L${(160 + Math.cos(a - 1.57 + 1.57) * 300).toFixed(0)} ${(104 + Math.sin(a) * 300).toFixed(0)}L${(160 + Math.cos(a + 0.16) * 300).toFixed(0)} ${(104 + Math.sin(a + 0.16) * 300).toFixed(0)}Z`, E.c1, 0.7); }) + L.man(7, (i) => L.p(`M${112 - i * 16} ${66 - i * 5}q-${12 + i * 2} ${38 + i * 5} 0 ${76 + i * 10}`, "none", E.w)) +
      L.p("M92 62Q92 44 110 44H212Q230 44 230 62V166H92Z", E.c2) + L.s("M92 62Q92 44 110 44H124V166H92Z") + L.c(136, 100, 27, E.pa) + L.man(5, (i) => L.p(`M${114} ${88 + i * 6}h44`, "none", E.w * 0.8)) + L.r(176, 66, 44, 26, E.pa) + L.p(`M180 86h36M${188 + m * 20} 70v18`, "none", E.w) + L.c(186, 116, 9, E.ti) + L.c(210, 116, 9, E.ti) + L.r(104, 142, 114, 10, E.ti) + L.p("M212 44L246 6", "none", E.w * 1.4) + L.c(247, 5, 4, E.c2) +
      L.q("M-4 166H324V204H-4Z") + L.tin(268, 176, 16, "") + L.per(44, 196, 88, { ab: E.c1, q: "laz", d: 1 })
    );
  },
  concierto: (L, m) => {
    const E = L.E;
    let g = "";
    for (let i = 0; i < 12; i++) g += L.q(`M${-6 + i * 28} 206q2 -20 11 -22q-6 -15 4 -17q11 2 5 17q9 2 11 22Z`) + (L.R() > 0.4 ? L.p(`M${10 + i * 28} 188l${(L.R() * 14 - 7).toFixed(0)} -${(22 + L.R() * 16).toFixed(0)}`, "none", 6) : "");
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.q("M40 -4L4 150H96ZM280 -4L224 150H318Z", E.c1, 0.8) + L.q("M160 -4L104 152H216Z", E.c3, 0.95) + L.r(-4, 146, 328, 60, E.c1, 0) + L.s("M-4 146H324V206H-4Z") + L.r(14, 78, 44, 70, E.c1) + L.c(36, 98, 12, E.ti) + L.c(36, 126, 16, E.ti) + L.r(262, 78, 44, 70, E.c1) + L.c(284, 98, 12, E.ti) + L.c(284, 126, 16, E.ti) +
      L.per(154, 152, 104, { pose: "brazo", ab: m > 0.5 ? E.c1 : E.c2, q: m > 0.5 ? "laz" : "yo" }) + L.p("M136 98Q124 90 122 104Q126 116 138 110L186 84L184 79Z", E.c3) + L.per(98, 150, 78, { ab: E.pa, d: 1, q: "nina" }) + L.per(216, 150, 78, { ab: E.pa, d: -1, pelo: "mono" }) + L.man(5, (i) => L.p(`M${84 + i * 38} ${40 + ((i * 17) % 30)}v-16l10 -3v15`, "none", E.w, E.pa) + L.q(`M${84 + i * 38} ${40 + ((i * 17) % 30)}q-8 0 -7 5q6 3 7 -5ZM${94 + i * 38} ${36 + ((i * 17) % 30)}q-8 0 -7 5q6 3 7 -5Z`, E.pa)) + g
    );
  },
  mar: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.pa, 0) + L.c(160, 96, 44, E.c2) + L.s("M0 0H320V44H0Z", 0.6) + L.q("M-4 98H324V150H-4Z", E.c1) + L.man(16, (i) => L.p(`M${(L.R() * 300).toFixed(0)} ${(104 + L.R() * 38).toFixed(0)}q8 -5 16 0t16 0`, "none", E.w * 0.8, i % 3 ? E.ti : E.pa)) + L.p("M-6 150Q60 134 130 150T324 146V206H-6Z", E.c3) + L.s("M-6 172Q90 160 324 178V206H-6Z", 0.6) +
      (m > 0.5 ? L.p("M218 188V146M218 168H244M244 168V190M218 168L212 194M244 168L250 186", "none", E.w * 1.8) + L.per(96, 192, 92, { ab: E.c2, d: 1, q: "yo" }) : L.p("M218 188V146M218 168H244M244 168V190M218 168L212 194M244 168L250 186", "none", E.w * 1, E.ti) + L.per(120, 190, 78, { ab: E.ti, esp: 1, q: "yo" })) + L.tin(188, 194, 10, "arriba") + L.p("M34 58q8 -8 14 0q7 -8 14 0M76 40q6 -6 10 0q5 -6 10 0", "none", E.w)
    );
  },
  maquina: (L, m) => {
    const E = L.E;
    return (
      L.r(-4, -4, 328, 208, E.ti, 0) + L.man(18, () => { const x = (L.R() * 40) | 0, y = (L.R() * 25) | 0; return L.p(`M${x * 8} ${y * 8}h${16 + ((L.R() * 4) | 0) * 8}v${8 + ((L.R() * 3) | 0) * 8}`, "none", E.w * 0.7, E.c1) + `<circle cx="${x * 8}" cy="${y * 8}" r="2.4" fill="${E.c1}"/>`; }) +
      L.p("M176 26H286Q298 26 298 38V130Q298 142 286 142H176Q164 142 164 130V38Q164 26 176 26Z", E.c1) + L.r(176, 38, 110, 84, E.pa) + L.s("M176 38H286V54H176Z") + L.q("M206 72h12v20h-12ZM244 72h12v20h-12Z") + L.p(m > 0.5 ? "M210 106q20 12 42 0" : "M214 108h34", "none", E.w * 1.6) + L.r(212, 142, 38, 16, E.c1) + L.p("M176 158H286L302 180H160Z", E.c1) + L.p("M174 166h114M170 173h122", "none", E.w * 0.7) +
      L.q("M176 40L60 204H190L286 122Z", E.c3, 0.35) + L.per(92, 202, 136, { d: 1, pose: "da", ab: m > 0.5 ? E.pa : E.c2, q: m > 0.5 ? "nina" : "yo" }) + L.tin(150, 198, 11, m > 0.5 ? "" : "susto")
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
  L.q9 = VPAG[sem];
  return `<svg class="vnt" viewBox="${z[0]} ${z[1]} ${z[2]} ${(z[2] * 0.625).toFixed(1)}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${vDefs(id, E, sem + 1)}<rect x="-10" y="-10" width="340" height="220" fill="${E.pa}"/><g${E.ru ? ` filter="url(#r${id})"` : ""}>${f(L, m)}</g>${corr}</svg>`;
}
