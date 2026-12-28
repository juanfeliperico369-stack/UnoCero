// ===== Talleres 4.0 · dibujos: el maniquí vestido y el aparato, trazados por código con la tinta de su época =====
let HYID = 0;
const hyF = (n) => (Math.round(n * 10) / 10).toString();
const hyMez = (a, b, q) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - q) + parseInt(b.slice(i, i + 2), 16) * q).toString(16).padStart(2, "0")).join("");
const HYPIEL = ["#f1cfae", "#d9a273", "#a86f45", "#6f4529", "#e6b98f"];
const HYPELO = ["#1b1512", "#4a2c1a", "#8a5a2b", "#c9c2b6", "#2b2230"];
// La tela: color, dibujo y el patrón de 12 × 12 que pinta el jugador
function hyTela(id, d, esc) {
  const a = HYCOL[d.c1] || HYCOL[0],
    b = HYCOL[d.c2] || HYCOL[1],
    z = esc || 1;
  let p = "";
  if (d.pa == 1) p = `<path d="M0 0V12" stroke="${b}" stroke-width="4"/>`;
  else if (d.pa == 2) p = `<path d="M0 3H12M3 0V12" stroke="${b}" stroke-width="2.4" opacity=".85"/><path d="M0 9H12M9 0V12" stroke="${b}" stroke-width=".9"/>`;
  else if (d.pa == 3) p = `<circle cx="3" cy="3" r="1.9" fill="${b}"/><circle cx="9" cy="9" r="1.9" fill="${b}"/>`;
  else if (d.pa == 4) p = String(d.mi || "").split("").map((x, i) => (x == "1" ? `<rect x="${i % 12}" y="${(i / 12) | 0}" width="1.04" height="1.04" fill="${b}"/>` : "")).join("");
  const luz = d.te == "luz" ? `<circle cx="6" cy="6" r="1" fill="#fff" opacity=".9"/><circle cx="1" cy="2" r=".6" fill="#fff" opacity=".7"/>` : "",
    tr = { mezclilla: `<path d="M0 12L12 0M0 6L6 0M6 12L12 6" stroke="#fff" stroke-width=".5" opacity=".28"/>`, lana: `<path d="M1 2q1.500 1.500 3 0M7 6q1.500 1.500 3 0M2 10q1.500 1.500 3 0" stroke="#000" stroke-width=".6" fill="none" opacity=".3"/>`, lino: `<path d="M0 3H12M0 8H12M4 0V12M10 0V12" stroke="#000" stroke-width=".3" opacity=".28"/>`, cuero: `<circle cx="4" cy="5" r=".5" opacity=".3"/><circle cx="9" cy="10" r=".5" opacity=".3"/>` }[d.te] || "";
  return `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(${z})"><rect width="12" height="12" fill="${a}"/>${p}${tr}${luz}</pattern>`;
}
// Figura vestida. o: {pose 0..3, cu (cuerpo 0..2), piel, pelo, tinta}
function hyFigura(d, o) {
  o = Object.assign({ pose: 0, cu: 1, piel: 1, pelo: 0, tinta: 0, alto: 0 }, o || {});
  const E = VTIN[o.tinta] || VTIN[0],
    id = "hy" + ++HYID,
    t = E.ti,
    w = Math.max(1.6, Math.min(3, E.w)),
    k = [-5, 0, 9][o.cu],
    sw = 27 + k * 0.6,
    ww = 18 + k * (d.cu == "corse" ? 0.7 : 1.1),
    hw = 25 + k * 1.2,
    piel = { madera: "#c79a63", marmol: "#eceae4", noche: "#2b2950" }[o.man] || HYPIEL[o.piel % 5],
    pelo = { madera: "#8a5f34", marmol: "#cfccc4", noche: "#ffd84a" }[o.man] || HYPELO[o.pelo % 5],
    V = (d.vu | 0) / 100,
    L = (d.la | 0) / 100,
    T = `url(#${id}t)`,
    c2 = HYCOL[d.c2] || "#fff",
    // Codo y mano de cada brazo según la pose
    B = [[[16, 46], [15, 88]], [[30, 40], [2, 74]], [[34, 20], [58, -8]], [[24, 42], [40, 78]]][o.pose],
    B2 = [[[16, 46], [15, 88]], [[16, 46], [18, 88]], [[34, 26], [60, 8]], [[12, 40], [-14, 66]]][o.pose],
    braz = (s, P) => [100 + s * (sw - 4), 92, 100 + s * (sw - 4 + P[0][0] * 0.62), 92 + P[0][1], 100 + s * (sw - 10 + P[1][0]), 92 + P[1][1]];
  const br = [braz(-1, B), braz(1, B2)];
  let s = `<defs>${hyTela(id + "t", d)}${E.ru ? `<filter id="${id}r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="${hyF(Math.min(3.4, E.ru))}" xChannelSelector="R" yChannelSelector="G"/></filter>` : ""}</defs>`;
  const p = (D, f, g, x) => `<path d="${D}" fill="${f}" stroke="${t}" stroke-width="${g == null ? w : g}" stroke-linejoin="round" stroke-linecap="round"${x || ""}/>`,
    lin = (D, g, c) => `<path d="${D}" fill="none" stroke="${c || t}" stroke-width="${g || 1.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let g = `<ellipse cx="100" cy="306" rx="${46 + V * 20}" ry="6" fill="${t}" opacity=".18"/>`;
  // Capa por detrás
  const capa = d.cu == "capa",
    capaY = 175 + L * 90;
  if (capa) g += p(`M${100 - sw} 88Q${74 - V * 26} 170 ${66 - V * 30} ${capaY}Q100 ${capaY + 14} ${134 + V * 30} ${capaY}Q${126 + V * 26} 170 ${100 + sw} 88Z`, T);
  // Piernas y zapatos
  const pi = (s) => p(`M${100 + s * 3} 166L${100 + s * (hw - 4)} 166Q${100 + s * 22} 235 ${100 + s * 17} 296H${100 + s * 7}Q${100 + s * 6} 235 ${100 + s * 3} 166Z`, piel) + p(`M${100 + s * 6} 293H${100 + s * 18}Q${100 + s * 30} 298 ${100 + s * 27} 304H${100 + s * 5}Z`, t, 1);
  g += pi(-1) + pi(1);
  // Torso, cuello y cabeza
  g += p(`M${100 - sw} 90Q100 80 ${100 + sw} 90L${100 + ww} 138L${100 + hw} 170H${100 - hw}L${100 - ww} 138Z`, piel);
  // Brazos
  br.forEach((a) => (g += `<path d="M${a[0]} ${a[1]}Q${hyF(a[2])} ${hyF(a[3])} ${hyF(a[4])} ${hyF(a[5])}" fill="none" stroke="${t}" stroke-width="${12 + k * 0.3 + w}" stroke-linecap="round"/><path d="M${a[0]} ${a[1]}Q${hyF(a[2])} ${hyF(a[3])} ${hyF(a[4])} ${hyF(a[5])}" fill="none" stroke="${piel}" stroke-width="${12 + k * 0.3 - w * 0.4}" stroke-linecap="round"/><circle cx="${hyF(a[4])}" cy="${hyF(a[5])}" r="6.500" fill="${piel}" stroke="${t}" stroke-width="${w * 0.8}"/>`));
  // Lo de abajo
  const y1 = 178 + L * 116,
    fl = hw + 4 + V * 44,
    b = d.ba;
  let ab = "";
  if (b == "falda") {
    ab = p(`M${100 - ww - 1} 140Q${100 - hw - 4} 160 ${100 - fl} ${y1}Q100 ${y1 + 9 + V * 6} ${100 + fl} ${y1}Q${100 + hw + 4} 160 ${100 + ww + 1} 140Z`, T);
    const n = 2 + Math.round(V * 4);
    for (let i = 1; i <= n; i++) {
      const q = -1 + (2 * i) / (n + 1);
      ab += lin(`M${hyF(100 + q * (ww + 3))} 156L${hyF(100 + q * fl * 0.92)} ${hyF(y1 + 3)}`, 0.9);
    }
  } else {
    const y2 = b == "calzon" ? 226 : b == "falpan" ? 200 + L * 70 : b == "malla" ? 290 : 196 + L * 96,
      an = b == "malla" ? 1 : b == "calzon" ? 6 + V * 8 : b == "falpan" ? 10 + V * 26 : 3 + V * 18,
      pn = (s) => p(`M${100 - s} 140H${100 + s * ww}Q${100 + s * (hw + 2)} 160 ${100 + s * (hw + 1)} 172L${100 + s * (18 + an)} ${y2}H${100 + s * Math.max(2, 7 - an * 0.4)}L${100 + s * 2} 178Z`, T);
    ab = pn(-1) + pn(1);
    if (b == "calzon") ab += lin(`M${76 - V * 6} 224H${92}M108 224H${124 + V * 6}`, 2.4, c2);
    if (b == "overol") ab += p(`M${100 - ww} 142L${100 - 15} 106H115L${100 + ww} 142Z`, T) + lin(`M86 107L80 88M114 107L120 88`, 4, t) + lin(`M86 107L80 88M114 107L120 88`, 2, c2);
  }
  // Lo de arriba
  const largo = { camisa: 160, corse: 150, chaleco: 158, chaqueta: 176, tunica: 176 + L * 60, sueter: 160, capa: 150, piel: 166 }[d.cu] || 158,
    hol = { tunica: 10 + V * 12, sueter: 5, chaqueta: 4, corse: -3, piel: -1 }[d.cu] || 2,
    cu = p(`M${100 - sw - 1} 89Q100 ${d.cu == "corse" ? 98 : 81} ${100 + sw + 1} 89L${100 + ww + hol} 138Q${100 + hw + hol} 150 ${100 + hw + hol + (d.cu == "tunica" ? V * 14 : 0)} ${largo}Q100 ${largo + 7} ${100 - hw - hol - (d.cu == "tunica" ? V * 14 : 0)} ${largo}Q${100 - hw - hol} 150 ${100 - ww - hol} 138Z`, T);
  // Mangas sobre los brazos
  let mg = "";
  if (d.ma != "sin" && d.cu != "chaleco" && d.cu != "corse")
    br.forEach((a) => {
      const corta = d.ma == "corta" || d.ma == "globo",
        q = corta ? 0.42 : 0.94,
        mx = a[0] + (a[2] - a[0]) * q,
        my = a[1] + (a[3] - a[1]) * q,
        fx = (1 - q) * (1 - q) * a[0] + 2 * q * (1 - q) * a[2] + q * q * a[4],
        fy = (1 - q) * (1 - q) * a[1] + 2 * q * (1 - q) * a[3] + q * q * a[5],
        gr = (d.ma == "globo" ? 25 : d.ma == "campana" ? 16 : 17) + k * 0.4;
      mg += `<path d="M${a[0]} ${a[1] + 2}Q${hyF(mx)} ${hyF(my)} ${hyF(fx)} ${hyF(fy)}" fill="none" stroke="${t}" stroke-width="${gr + w * 1.6}" stroke-linecap="${d.ma == "globo" ? "round" : "butt"}"/><path d="M${a[0]} ${a[1] + 2}Q${hyF(mx)} ${hyF(my)} ${hyF(fx)} ${hyF(fy)}" fill="none" stroke="${T}" stroke-width="${gr}" stroke-linecap="${d.ma == "globo" ? "round" : "butt"}"/>`;
      if (d.ma == "campana") mg += p(`M${hyF(fx - 8)} ${hyF(fy - 12)}L${hyF(fx - 17)} ${hyF(fy + 8)}Q${hyF(fx)} ${hyF(fy + 15)} ${hyF(fx + 17)} ${hyF(fy + 8)}L${hyF(fx + 8)} ${hyF(fy - 12)}Z`, T);
    });
  g += d.cu == "tunica" || d.cu == "chaqueta" || d.cu == "sueter" ? ab + mg + cu : b == "overol" ? mg + cu + ab : mg + cu + ab;
  // Remates
  if (d.cu == "corse") g += lin("M94 104L106 112M106 104L94 112M94 116L106 124M106 116L94 124M94 128L106 136M106 128L94 136", 1.5, c2);
  if (d.cu == "chaleco" || d.cu == "chaqueta") g += lin(`M100 100V${largo + 3}`, 1.6) + p(`M88 86L100 112L112 86L106 84L100 92L94 84Z`, c2, 1.2);
  if (d.cu == "camisa") g += p("M90 84L100 96L110 84L104 82H96Z", c2, 1.2);
  if (d.cu == "sueter") g += lin(`M${100 - hw - 4} ${largo - 6}Q100 ${largo + 1} ${100 + hw + 4} ${largo - 6}`, 1.4) + p("M88 86Q100 95 112 86V80Q100 87 88 80Z", T, 1.4);
  if (capa) g += p(`M${100 - sw - 5} 94Q100 74 ${100 + sw + 5} 94Q${100 + sw} 116 100 104Q${100 - sw} 116 ${100 - sw - 5} 94Z`, T) + `<circle cx="100" cy="100" r="3.500" fill="${c2}" stroke="${t}"/>`;
  const A = d.ad;
  if (A == "botones") for (let i = 0; i < 4; i++) g += `<circle cx="100" cy="${106 + i * 12}" r="2.300" fill="${c2}" stroke="${t}" stroke-width=".9"/>`;
  if (A == "bordado") g += [[-13, 108], [13, 108], [-10, 126], [10, 126]].map((q, i) => `<g transform="translate(${100 + q[0]} ${q[1]}) rotate(${i * 40})"><path d="M0 0q3 -7 0 -8q-3 1 0 8q7 3 8 0q-1 -3 -8 0q3 7 0 8q-3 -1 0 -8q-7 -3 -8 0q1 3 8 0" fill="${c2}" stroke="${t}" stroke-width=".5"/></g>`).join("");
  if (A == "cinta") g += p("M100 141Q86 130 84 140Q84 150 100 142Q116 150 116 140Q114 130 100 141Z", c2, 1.3) + lin("M98 143L92 162M102 143L108 162", 2.6, c2);
  if (A == "bolsillos") g += p("M80 156H94V170Q87 174 80 170Z", T, 1.4) + p("M106 156H120V170Q113 174 106 170Z", T, 1.4) + lin("M80 160H94M106 160H120", 1.2, c2);
  if (A == "parche") g += p("M106 190L122 186L125 203L109 206Z", c2, 1) + lin("M104 192l5 -1M106 199l5 -1M110 184l1 5M118 183l1 5M121 192l6 -1M112 204l1 5M120 202l1 5", 1.2);
  if (A == "remaches") g += [[80, 154], [94, 154], [106, 154], [120, 154], [84, 104], [116, 104]].map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="2.100" fill="#c7793a" stroke="${t}" stroke-width=".8"/>`).join("");
  if (A == "cierre") g += lin(`M100 94V${largo}`, 3.4) + `<path d="M100 94V${largo}" stroke="#d6d6d6" stroke-width="1.800" stroke-dasharray="1.600 1.600"/>`;
  // Cuello, cabeza y pelo
  g += p("M94 72V86Q100 91 106 86V72Z", piel, w * 0.8) + `<ellipse cx="100" cy="55" rx="15.500" ry="19" fill="${piel}" stroke="${t}" stroke-width="${w}"/>`;
  g += [p("M83 56Q80 30 102 32Q121 34 117 58Q112 44 100 43Q88 44 83 56Z", pelo, 1.4) + `<circle cx="101" cy="30" r="8" fill="${pelo}" stroke="${t}" stroke-width="1.400"/>`, p("M82 74Q76 32 101 32Q125 32 118 74Q114 60 113 48Q100 44 88 48Q87 62 82 74Z", pelo, 1.4), p("M84 52Q82 34 100 34Q118 34 116 52Q108 42 84 52Z", pelo, 1.4), p("M82 58Q74 40 86 34Q92 24 104 29Q120 27 119 42Q125 50 117 58Q113 46 100 45Q88 46 82 58Z", pelo, 1.4), p("M85 48Q88 34 101 34Q114 35 115 48Q100 41 85 48Z", pelo, 1.4)][o.pelo % 5];
  g += lin("M92 57q2 -1.800 4 0M104 57q2 -1.800 4 0", 1.7) + lin("M100 58l-1.500 6h2.500M96 68.500q4 2.500 8 0", 1.2);
  const giro = o.pose == 3 ? ' transform="translate(24 0) scale(.76 1)"' : "";
  return `<svg class="hy-fig" viewBox="22 18 156 298" role="img" aria-label="${esc(o.alt || rl("Tu diseño", "Your design", "Ta création", "Seu design"))}">${s}<g${E.ru ? ` filter="url(#${id}r)"` : ""}><g${giro}>${g}</g></g></svg>`;
}
// ---------- El aparato ----------
function hyAparato(d, o) {
  o = Object.assign({ tinta: 0, on: 0 }, o || {});
  const E = VTIN[o.tinta] || VTIN[0],
    id = "hy" + ++HYID,
    t = E.ti,
    w = Math.max(1.8, Math.min(3.2, E.w)),
    base = { madera: "#a9713f", laton: "#c9a045", hierro: "#5d6066", vidrio: "#cfe6ea", baquelita: "#4a231a", aluminio: "#c3c8ce", plastico: HYCOL[d.c1], recim: "#8d8a6a", ceramica: "#eeeae0", bio: "#b9cf8e", memo: "#8f9bb8" }[d.mt] || "#999",
    c = d.mt == "plastico" ? HYCOL[d.c1] : hyMez(base, HYCOL[d.c1] || base, 0.42),
    c2 = HYCOL[d.c2] || "#eee",
    osc = hyMez(c.length == 7 ? c : "#999999", "#000000", 0.28),
    z = 0.72 + (d.ta | 0) / 100 * 0.42,
    p = (D, f, g, x) => `<path d="${D}" fill="${f}" stroke="${t}" stroke-width="${g == null ? w : g}" stroke-linejoin="round" stroke-linecap="round"${x || ""}/>`,
    lin = (D, g, k) => `<path d="${D}" fill="none" stroke="${k || t}" stroke-width="${g || 1.4}" stroke-linecap="round" stroke-linejoin="round"/>`,
    F = d.fo;
  // Cuerpo: devuelve el dibujo y el centro del tablero donde van los controles
  let g = "",
    X = 100,
    Y = 110,
    W = 70,
    H = 56;
  if (F == "caja") (g = p("M48 74H138V150H48Z", c) + p("M48 74L62 58H152L138 74Z", hyMez(c, "#ffffff", 0.25)) + p("M138 74L152 58V134L138 150Z", osc)), (X = 93), (Y = 112);
  else if (F == "mano") (g = p("M70 46Q70 36 80 36H120Q130 36 130 46V160Q130 170 120 170H80Q70 170 70 160Z", c)), (Y = 100), (W = 46), (H = 90);
  else if (F == "mesa") (g = p("M36 150L52 84Q54 76 62 76H138Q146 76 148 84L164 150Q165 158 156 158H44Q35 158 36 150Z", c) + p("M36 150H164", "none") + p("M50 158V166H62V158M138 158V166H150V158", osc)), (Y = 112), (W = 84), (H = 50);
  else if (F == "torre") (g = p("M72 170L78 44Q100 30 122 44L128 170Z", c) + p("M62 170H138V180H62Z", osc) + p("M100 34V18", "none") + `<circle cx="100" cy="16" r="5" fill="${c2}" stroke="${t}" stroke-width="${w}"/>`), (Y = 92), (W = 38), (H = 72);
  else if (F == "maleta") (g = p("M80 66V54Q80 48 86 48H114Q120 48 120 54V66", "none", w + 2) + p("M42 66H158Q164 66 164 72V146Q164 152 158 152H42Q36 152 36 146V72Q36 66 42 66Z", c) + lin("M36 90H164", 1.6) + p("M66 84h12v12h-12zM122 84h12v12h-12z", c2, 1.4)), (Y = 120), (W = 88), (H = 42);
  else if (F == "esfera") (g = `<circle cx="100" cy="106" r="54" fill="${c}" stroke="${t}" stroke-width="${w}"/>` + p("M70 160H130L138 174H62Z", osc) + lin("M58 80Q70 58 92 56", 3, "#fff")), (Y = 108), (W = 58), (H = 50);
  else (g = p("M84 40H116L120 72H80Z", osc) + p("M80 138H120L116 172H84Z", osc) + p("M66 78Q66 68 76 68H124Q134 68 134 78V132Q134 142 124 142H76Q66 142 66 132Z", c)), (Y = 105), (W = 52), (H = 52);
  if (d.mt == "madera") g += lin(`M${X - W / 2} ${Y + H / 2 - 3}q${W / 4} -5 ${W / 2} 0t${W / 2} 0M${X - W / 2} ${Y - H / 2 + 2}q${W / 4} 4 ${W / 2} 0t${W / 2} 0`, 0.8);
  if (d.mt == "vidrio") g += `<circle cx="${X - 9}" cy="${Y + 9}" r="7" fill="none" stroke="${t}" stroke-width="1.100" stroke-dasharray="3 2"/><circle cx="${X + 7}" cy="${Y + 11}" r="5" fill="none" stroke="${t}" stroke-width="1.100"/>`;
  if (d.mt == "recim") g += p(`M${X - W / 2 + 3} ${Y + H / 2 - 13}l13 -2 2 11 -13 2z`, c2, 1);
  // El corazón: lo que el aparato hace
  const yc = Y - H * 0.2,
    on = o.on ? "#ffd84a" : c2;
  g += {
    luz: () => (o.on ? `<circle cx="${X}" cy="${yc}" r="34" fill="#ffd84a" opacity=".3"/>` : "") + `<circle cx="${X}" cy="${yc}" r="13" fill="${on}" stroke="${t}" stroke-width="${w}"/>` + lin(`M${X - 5} ${yc + 2}l3 -6 4 6 3 -6`, 1.4),
    voz: () => `<circle cx="${X}" cy="${yc}" r="14" fill="${osc}" stroke="${t}" stroke-width="${w}"/>` + [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6], [4, 4], [-4, 4], [4, -4], [-4, -4]].map((q) => `<circle cx="${X + q[0]}" cy="${yc + q[1]}" r="1.300" fill="${on}"/>`).join("") + (o.on ? lin(`M${X + 19} ${yc - 8}q5 8 0 16M${X + 25} ${yc - 12}q8 12 0 24`, 2) : ""),
    num: () => p(`M${X - 20} ${yc - 9}h40v18h-40z`, "#1d211d", 1.6) + `<text x="${X}" y="${yc + 6}" text-anchor="middle" font-family="Maquina,monospace" font-size="15" font-weight="700" fill="${o.on ? "#b8f27a" : "#6f8a5a"}">${o.on ? "1843" : "0000"}</text>`,
    mem: () => p(`M${X} ${yc + 12}q-17 -11 -11 -20q6 -6 11 2q5 -8 11 -2q6 9 -11 20z`, on, 1.8),
    med: () => `<circle cx="${X}" cy="${yc}" r="14" fill="#fbf7ea" stroke="${t}" stroke-width="${w}"/>` + lin(`M${X} ${yc}V${yc - 9}M${X} ${yc}l6 4`, 2) + lin(`M${X} ${yc - 12.500}v2M${X} ${yc + 12.500}v-2M${X - 12.500} ${yc}h2M${X + 12.500} ${yc}h-2`, 1),
    cui: () => lin(`M${X - 20} ${yc}h9l4 -10 6 19 4 -12 3 3h14`, 2.4, o.on ? "#e2352e" : t),
    ver: () => `<circle cx="${X}" cy="${yc}" r="14" fill="${osc}" stroke="${t}" stroke-width="${w}"/><circle cx="${X}" cy="${yc}" r="8.500" fill="${on}" stroke="${t}" stroke-width="1.400"/><circle cx="${X - 3}" cy="${yc - 3}" r="2.200" fill="#fff"/>`,
    mus: () => p(`M${X - 5} ${yc + 9}a5 4 0 1 1 -1 -5V${yc - 11}l15 -3v18a5 4 0 1 1 -2 -4v-9l-11 2z`, on, 1.3),
  }[d.co || "luz"]();
  // Los controles
  const y2 = Y + H * 0.3;
  g += {
    palanca: () => p(`M${X + W / 2 - 6} ${Y + 12}h12v14h-12z`, osc, 1.4) + lin(`M${X + W / 2} ${Y + 16}L${X + W / 2 + (o.on ? 16 : 13)} ${Y + (o.on ? 6 : -14)}`, 4) + `<circle cx="${X + W / 2 + (o.on ? 17 : 14)}" cy="${Y + (o.on ? 5 : -16)}" r="5" fill="${c2}" stroke="${t}" stroke-width="1.600"/>`,
    perilla: () => `<circle cx="${X}" cy="${y2}" r="9" fill="${c2}" stroke="${t}" stroke-width="1.800"/>` + lin(`M${X} ${y2}l${o.on ? 5 : -5} -5`, 2.2),
    teclas: () => [-15, -5, 5, 15].map((q, i) => `<rect x="${X + q - 4}" y="${y2 - 6 + (i == 1 && o.on ? 2 : 0)}" width="8" height="10" rx="2" fill="${c2}" stroke="${t}" stroke-width="1.300"/>`).join(""),
    boton: () => `<circle cx="${X}" cy="${y2}" r="8" fill="${hyMez(c2, "#d3202a", 0.6)}" stroke="${t}" stroke-width="1.800"/><circle cx="${X - 2.500}" cy="${y2 - 2.500}" r="1.800" fill="#fff" opacity=".8"/>`,
    pantalla: () => p(`M${X - 17} ${y2 - 8}h34v16h-34z`, o.on ? "#9fe0d0" : "#26302e", 1.6) + lin(`M${X - 12} ${y2 + 3}l6 -5 6 3 9 -6`, 1.5, o.on ? "#0f3b34" : "#5f8a80"),
    tacto: () => p(`M${X - 15} ${y2 - 9}h30v18h-30z`, hyMez(c2, "#ffffff", 0.4), 1.4) + `<circle cx="${X}" cy="${y2}" r="4" fill="none" stroke="${t}" stroke-width="1.300"/><circle cx="${X}" cy="${y2}" r="7" fill="none" stroke="${t}" stroke-width=".8"/>`,
    voz: () => lin(`M${X - 12} ${y2 - 2}v4M${X - 6} ${y2 - 6}v12M${X} ${y2 - 9}v18M${X + 6} ${y2 - 5}v10M${X + 12} ${y2 - 2}v4`, 2.6, o.on ? c2 : t),
    gesto: () => p(`M${X - 6} ${y2 + 8}v-9q0 -3 2 -3t2 3v-6q0 -3 2 -3t2 3v6q0 -3 2 -3t2 3v9z`, c2, 1.3),
  }[d.int || "boton"]();
  // La energía
  g += {
    cuerda: () => p(`M${X - W / 2 - 13} ${Y - 5}q-9 -7 -9 2t9 4q-9 3 -7 9t9 -4z`, c2, 1.5) + lin(`M${X - W / 2 - 12} ${Y + 2}H${X - W / 2 - 1}`, 3),
    manivela: () => lin(`M${X - W / 2} ${Y + 4}h-13v${o.on ? -16 : 16}h-9`, 4),
    vapor: () => p(`M${X + W / 2 - 15} ${Y - H / 2 - 4}v-24h10v24z`, osc, 1.6) + lin(`M${X + W / 2 - 10} ${Y - H / 2 - 33}q-9 -6 0 -12t0 -12`, 3, "#b9b4aa"),
    pila: () => p(`M${X - W / 2 - 4} ${Y + H / 2 - 6}h-14v-9h14z`, c2, 1.4) + lin(`M${X - W / 2 - 20} ${Y + H / 2 - 13}v5`, 3),
    red: () => lin(`M${X + W / 2 + 2} ${Y + H / 2 - 4}q22 2 16 18t10 12`, 3) + p(`M${X + W / 2 + 26} ${Y + H / 2 + 24}h12v9h-12z`, osc, 1.3),
    sol: () => p(`M${X - 27} ${Y - H / 2 - 14}h40l9 -13h-40z`, "#23406e", 1.6) + lin(`M${X - 14} ${Y - H / 2 - 14}l9 -13M${X - 1} ${Y - H / 2 - 14}l9 -13M${X - 23} ${Y - H / 2 - 20}h40`, 1, "#a9c4ea"),
    litio: () => p(`M${X + W / 2 - 4} ${Y - H / 2 + 6}h15v9h-15z`, "#7ac26a", 1.4) + lin(`M${X + W / 2 + 13} ${Y - H / 2 + 9}v3`, 3),
    cuerpo: () => lin(`M${X - W / 2 - 8} ${Y - 9}q-6 5 0 10t0 10M${X - W / 2 - 16} ${Y - 9}q-6 5 0 10t0 10`, 2.4, "#d9583a"),
  }[d.en || "cuerda"]();
  if (d.ex == "tornillos") g += [[-1, -1], [1, -1], [-1, 1], [1, 1]].map((q) => { const x = X + q[0] * (W / 2 - 4), y = Y + q[1] * (H / 2 - 1); return `<circle cx="${x}" cy="${y}" r="3" fill="#ddd" stroke="${t}" stroke-width="1"/>` + lin(`M${x - 1.500} ${y - 1.500}l3 3`, 1); }).join("");
  if (d.ex == "manual") g += `<g transform="translate(${X + W / 2 + 6} ${Y + H / 2 + 6}) rotate(9)">` + p("M0 0h22v26h-22z", "#fffbe8", 1.4) + lin("M4 6h14M4 11h9M5 21l4 -6 4 4 4 -5", 1.1) + "</g>";
  if (d.ex == "funda") g += lin(`M${X - W / 2 - 5} ${Y - H / 2 - 5}h${W + 10}v${H + 12}h${-(W + 10)}z`, 1.5, c2);
  if (d.ex == "grabado") g += `<text x="${X}" y="${Y + H / 2 + 2}" text-anchor="middle" font-family="Mano,cursive" font-size="8" fill="${t}">Hebra · Chispa</text>`;
  return `<svg class="hy-fig hy-ap" viewBox="0 0 200 200" role="img" aria-label="${esc(o.alt || rl("Tu aparato", "Your device", "Ton appareil", "Seu aparelho"))}"><defs>${E.ru ? `<filter id="${id}r" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="${hyF(Math.min(3, E.ru))}" xChannelSelector="R" yChannelSelector="G"/></filter>` : ""}</defs><ellipse cx="100" cy="178" rx="58" ry="7" fill="${t}" opacity=".18"/><g transform="translate(100 176) scale(${hyF(z)}) translate(-100 -176)"${E.ru ? ` filter="url(#${id}r)"` : ""}>${g}</g></svg>`;
}
