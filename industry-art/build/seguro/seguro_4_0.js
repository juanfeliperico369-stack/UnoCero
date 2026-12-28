// ===== Seguro 4.0: lo que llega de afuera (paquetes, salas, partidas ajenas) entra limpio; y arreglos de la auditoría =====
// Nada de lo que escribe otra persona puede traer marcas de página ni llaves raras: se limpia una sola vez, al entrar.
const sgTxt = (s, n) =>
  String(s)
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f\u2028-\u202e\u2066-\u2069]/g, "")
    .replace(/</g, "‹")
    .replace(/>/g, "›")
    .replace(/"/g, "”")
    .replace(/'/g, "’")
    .replace(/`/g, "´")
    .replace(/\\/g, "/")
    .slice(0, n || 4000);
function sgLimpia(x, prof, cta) {
  prof = prof || 0;
  cta = cta || { n: 0 };
  if (++cta.n > 200000 || prof > 12) return null;
  if (typeof x == "string") return sgTxt(x);
  if (typeof x == "number") return Number.isFinite(x) ? x : 0;
  if (typeof x == "boolean" || x == null) return x == null ? null : x;
  if (Array.isArray(x)) return x.slice(0, 20000).map((y) => sgLimpia(y, prof + 1, cta));
  if (typeof x != "object") return null;
  const o = {};
  Object.keys(x).forEach((k) => {
    if (/^(__proto__|constructor|prototype)$/.test(k)) return;
    o[sgTxt(k, 80)] = sgLimpia(x[k], prof + 1, cta);
  });
  return o;
}
const sgNum = (v, a, b, d) => (Number.isFinite(+v) && v !== null && v !== "" ? Math.max(a, Math.min(b, +v)) : d);
// La ficha de otro estudio: solo los campos que el juego usa, con su tipo y su tope
function sgFicha(c) {
  if (!c || typeof c != "object" || Array.isArray(c)) return null;
  const L = sgLimpia(c),
    pt = (d) => (d && typeof d == "object" ? { id: sgTxt(d.id || "", 40), p: sgNum(d.p, -1e15, 1e15, 0) } : null),
    r = {
      id: sgTxt(L.id == null ? "" : L.id, 40),
      n: sgTxt(L.n == null ? "?" : L.n, 40),
      lg: L.lg && typeof L.lg == "object" ? L.lg : null,
      pais: sgNum(L.pais, 0, CY.length - 1, 0) | 0,
      cls: sgTxt(L.cls || "", 20),
      v: sgNum(L.v, 0, 1e18, 0),
      fans: sgNum(L.fans, 0, 1e12, 0),
      win: sgNum(L.win, 0, 1e6, 0) | 0,
      obras: sgNum(L.obras, 0, 1e6, 0) | 0,
      pop: sgNum(L.pop, 0, 100, 0),
      sp: (Array.isArray(L.sp) ? L.sp : []).slice(0, 6).map((x) => sgNum(x, 0, 5, 0)),
      est: sgTxt(L.est || "tq", 4),
      ult: (Array.isArray(L.ult) ? L.ult : []).filter((x) => x && typeof x == "object").slice(0, 3).map((x) => ({ n: sgTxt(x.n == null ? "" : x.n, 60), m: sgNum(x.m, 0, 5, 0) | 0, gR: sgNum(x.gR, 0, 1e18, 0), c: sgNum(x.c, 0, 100, 0) })),
      duelo: pt(L.duelo),
      reto: pt(L.reto),
    };
  if (L.y != null) r.y = sgNum(L.y, 1600, 2400, 1900) | 0;
  return r;
}
function sgDuelo(c) {
  if (!c || typeof c != "object") return null;
  const id = sgTxt(c.id || "", 12).replace(/[^a-z0-9]/gi, ""),
    reg = sgNum(c.reg, 0, REGC.length - 1, 0) | 0,
    anos = DUELO_ANOS.includes(+c.anos) ? +c.anos : 10;
  return id ? { id, y: sgNum(c.y, 1700, 2300 - anos, 1900) | 0, sede: REGC[reg][1], reg, anos, sd: "DUELO-" + id } : null;
}
const lanRecibe39 = lanRecibe;
lanRecibe = function (o, desde) {
  if (!o || typeof o != "object" || Array.isArray(o)) return;
  const m = { t: sgTxt(o.t || "", 12), de: sgTxt(o.de == null ? "" : o.de, 40) };
  if (!m.de || /^(__proto__|constructor|prototype)$/.test(m.de) || (!LAN.pares[m.de] && Object.keys(LAN.pares).length >= 24)) return;
  if (o.c != null) m.c = sgFicha(o.c);
  if (o.k != null) m.k = sgNum(o.k, 0, 99, 0) | 0;
  if (o.p != null) m.p = sgNum(o.p, -1e15, 1e15, 0);
  if (o.id != null) m.id = sgTxt(o.id, 40);
  if (o.cfg != null && !(m.cfg = sgDuelo(o.cfg))) return;
  try {
    return lanRecibe39(m, desde);
  } catch (e) {
    delete LAN.pares[m.de];
  }
};
const lanEvento39 = window.lanEvento;
window.lanEvento = (tipo, a, b) => (tipo == "encontrada" || tipo == "perdida" ? lanEvento39(tipo, sgTxt(a, 40), b) : tipo == "error" ? lanEvento39(tipo, sgTxt(a, 80), b) : lanEvento39(tipo, a, b));
const amigoRival39 = amigoRival;
amigoRival = (c) => amigoRival39(sgFicha(c));
const edImporta39 = edImporta;
edImporta = (p) => edImporta39(sgLimpia(p));
const mundoImporta39 = mundoImporta;
mundoImporta = (p, r) => mundoImporta39(sgLimpia(p), r);
// Partida de otra persona: se revisa la forma, los números y los textos antes de abrirla. Las tuyas, guardadas aquí, no pasan por esto.
function sgPartida(x) {
  const mal = () => {
    throw new Error(rl("la partida tiene datos imposibles", "the saved game holds impossible data", "la partie contient des données impossibles", "a partida tem dados impossíveis"));
  };
  if (!x || typeof x != "object" || Array.isArray(x)) mal();
  ["pj", "tl", "rv", "mt"].forEach((k) => (Array.isArray(x[k]) && x[k].every((o) => o && typeof o == "object")) || mal());
  if (typeof x.sn != "string" || !Number.isFinite(x.cash) || !Number.isFinite(x.t) || x.t < 0 || !(x.y0 >= 1600 && x.y0 <= 2400)) mal();
  let n = 0;
  const ve = (o, p) => {
    if (++n > 6e6 || p > 40) mal();
    if (typeof o == "string") return /[<>"]/.test(o) ? sgPrt(o) : o;
    if (o && typeof o == "object") {
      Object.keys(o).forEach((k) => {
        if (/^(__proto__|constructor|prototype)$/.test(k)) delete o[k];
        else if (o[k] && (typeof o[k] == "string" || typeof o[k] == "object")) o[k] = ve(o[k], p + 1);
      });
    }
    return o;
  };
  return ve(x, 0);
}
// En las partidas hay textos con formato propio del juego: se dejan las marcas simples y se apagan las demás
const sgPrt = (s) => (/^\s*[[{]/.test(s) ? s.replace(/</g, "\\u003c") : s.replace(/<(?!\/?(?:b|i|em|strong|br|small|u)\s*\/?>)/gi, "‹").replace(/"/g, "”"));
// ---------- Avisos que también se oyen (lectores de pantalla) ----------
const sgVoz = document.createElement("div");
sgVoz.id = "voz";
sgVoz.setAttribute("role", "status");
sgVoz.setAttribute("aria-live", "polite");
sgVoz.style.cssText = "position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
document.body.appendChild(sgVoz);
function sgDi(t) {
  sgVoz.textContent = "";
  setTimeout(() => (sgVoz.textContent = String(t).replace(/<[^>]+>/g, "")), 60);
}
// ---------- Cada cosa en su época ----------
// Formatos de estreno: no hay disco de cine antes del video casero ni descargas antes de internet
const RFY = [[1600, 1978, 1999], [1928, 1978, 2007], [1950, 1972, 1999], [1600, 1978, 2006], [1600, 1890, 1999], [1600, 1600, 2000]];
const rfOk = (i, m, y) => (y == null ? yr() : y) >= (RFY[m] || RFY[0])[i];
const FRNO = [
  [/di[áa]logo|banda sonora|música|melod|cada tema|silencio|callar/i, (P, y) => P.m == 0 && y < 1928],
  [/pantalla verde/i, (P, y) => y < 1960],
  [/de un tirón/i, (P, y) => P.m == 1 && y < 1982],
  [/otra generación|fluido de principio/i, (P, y) => P.m == 2 && y < 1985],
  [/tiempos de carga/i, (P, y) => P.m == 2 && y < 1978],
  [/doblaje|voces que dan/i, (P, y) => P.m == 2 && y < 1990],
];
// Elige una frase de la crítica que tenga sentido en ese año
function frElige(L, z, P, y) {
  const I = L.map((x, i) => i).filter((i) => !FRNO.some((f) => f[0].test(L[i]) && f[1](P, y)));
  return I.length ? I[Math.floor(z * I.length) % I.length] : Math.floor(z * L.length) % L.length;
}
