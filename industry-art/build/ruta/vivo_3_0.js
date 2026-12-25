// ===== Diseño vivo 3.0: el diseño principal (Revista) se mueve con el tiempo =====
// Cinco cosas lo cambian solas: la corriente artística del año, la estación (según el hemisferio de tu sede),
// el ánimo del estudio, tu medio más fuerte y los grandes acontecimientos. Ninguna toca el guardado de la partida.
const VVC = __CORRIENTES__;
const VVN = ["cine", "series", "juegos", "teatro", "musica", "libros"];
const vvOn = () => CFG.vivo !== 0;
const vvFijo = () => (typeof CFG.vivo == "string" && CFG.vivo[0] == "c" ? +CFG.vivo.slice(1) : -1);
const VVM = (() => {
  let p = null;
  try {
    p = JSON.parse(LS.g("ia30.museo") || "null");
  } catch (e) {}
  return Array.isArray(p) ? p.filter((x) => x >= 0 && x < VVC.length) : [];
})();
const vvDe = (y) => {
  let i = 0;
  while (i + 1 < VVC.length && VVC[i + 1].y <= y) i++;
  return i;
};
// Estación: el sur la tiene al revés y en el trópico solo hay lluvia o sol
const VVSUR = [6, 8, 17, 25, 26],
  VVTRO = [3, 4, 5, 7, 9, 15, 19, 20, 24, 27, 28, 29, 31];
function vvEst(w, sede) {
  if (VVTRO.includes(sede)) return (w >= 14 && w <= 22) || (w >= 37 && w <= 47) ? "lluvia" : "sol";
  const i = w < 9 || w > 48 ? 0 : w < 22 ? 1 : w < 35 ? 2 : 3;
  return ["invierno", "primavera", "verano", "otono"][VVSUR.includes(sede) ? (i + 2) % 4 : i];
}
const VVG = { win: -1, hasta: -1, id: "" };
function vvAnimo() {
  if (!S || S.taller) return "calma";
  const id = (S.sd || "") + (S.y0 || ""),
    y = yr() + (wk() - 1) / 52,
    f = (d) => d[0] + ((d[1] || 1) - 1) / 12 + (d[2] || 1) / 365;
  if (VVG.id != id) Object.assign(VVG, { id, win: S.win || 0, hasta: -1 });
  if ((S.win || 0) > VVG.win) VVG.hasta = S.t + 10;
  VVG.win = S.win || 0;
  if (HPERIODOS.some((h) => h.f != null && h.f <= 0.7 && h.fin && y >= f(h.ini) && y <= f(h.fin))) return "luto";
  if (S.cash < 0) return "crisis";
  return VVG.hasta >= S.t ? "gloria" : "calma";
}
function vvMedio() {
  if (!S || !Array.isArray(S.pj) || !S.pj.length) return S && S.med >= 0 ? S.med | 0 : 0;
  const n = [0, 0, 0, 0, 0, 0];
  S.pj.slice(-14).forEach((p) => p && n[p.m] != null && n[p.m]++);
  return n.indexOf(Math.max(...n));
}
let VVP = Math.floor(Date.now() / 6e4) % VVC.length, // en la portada, el diseño viaja por el tiempo
  VVW = "",
  VVT = 0;
function vvAplica(fuerza) {
  const d = document.documentElement,
    on = vvOn() && !CFG.dalt && !/^(contraste|minimal)$/.test(CFG.tema) && !/^nov/.test(d.dataset.tm || ""),
    i = vvFijo() >= 0 ? vvFijo() : S && !S.taller ? vvDe(yr()) : VVP;
  d.classList.toggle("vivo", on);
  const k = !on ? "" : [i, S ? wk() : 0, S ? S.t : 0, S ? S.cash < 0 : 0, S ? S.win : 0].join();
  if (k === VVW && !fuerza) return;
  VVW = k;
  if (!on) {
    for (const a of ["co", "es", "an", "me", "letra"]) delete d.dataset[a];
    return;
  }
  const antes = d.dataset.co,
    es0 = d.dataset.es;
  d.dataset.co = i;
  d.dataset.letra = d.dataset.tm == "revista" ? VVC[i].fd : "";
  d.dataset.es = S && !S.taller ? vvEst(wk(), S.sede | 0) : "";
  d.dataset.an = vvAnimo();
  d.dataset.me = VVN[vvMedio()];
  if (S && !S.taller && !S.bot && vvFijo() < 0) {
    if (!VVM.includes(i)) {
      VVM.push(i);
      LS.s("ia30.museo", JSON.stringify(VVM));
    }
    if (antes != null && antes !== "" && +antes != i && VVT !== i && Math.abs(+antes - i) < 3) vvCambio(i);
    else if (es0 && es0 != d.dataset.es && !AUTO.on) vvNube(d.dataset.es);
  }
  VVT = i;
}
// Cambio de corriente: un telón corto con el nombre y un dato real. Se toca para saber más; se va solo
function vvCambio(i) {
  const C = VVC[i];
  document.querySelectorAll(".vv-cam").forEach((x) => x.remove());
  const e = document.createElement("button");
  e.className = "vv-cam";
  e.dataset.a = "vvmus";
  e.dataset.v = i;
  e.translate = rtNo() == "yes";
  e.innerHTML = `<i class="vv-mu m${C.k}"></i><span><small>${C.y} · <span>${rl("Cambia el diseño", "The design changes", "Le design change", "O design muda")}</span></small><b>${esc(rtx(C.n))}</b><em>${esc(rtx(C.d))}</em></span>`;
  document.body.appendChild(e);
  setTimeout(() => e.remove(), 9000);
}
// Cambio de estación: unas pocas hojas, copos, gotas o pétalos que cruzan la pantalla una vez
let VVU = 0;
function vvNube(es) {
  if (!CFG.anim || Date.now() - VVU < 25000 || document.hidden || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  VVU = Date.now();
  const c = document.createElement("div"),
    G = { invierno: "M5 0V10M0 5H10M1.500 1.500L8.500 8.500M8.500 1.500L1.500 8.500", primavera: "M5 10Q-1 5 5 0Q11 5 5 10Z", verano: "M5 1A4 4 0 1 0 5.100 1Z", otono: "M5 10V6Q0 6 0 1Q5 0 5 5Q5 0 10 1Q10 6 5 6", lluvia: "M5 0V10", sol: "M5 1A4 4 0 1 0 5.100 1Z" }[es];
  c.className = "vv-nube n" + es;
  c.setAttribute("aria-hidden", "true");
  c.innerHTML = Array.from({ length: 16 }, (_, i) => `<svg viewBox="-1 -1 12 12" style="left:${(i * 37) % 101}%;--t:${(3.2 + ((i * 7) % 5) * 0.5).toFixed(1)}s;--r:${((i * 11) % 9) / 10}s;--x:${((i * 53) % 90) - 45}px;--z:${10 + ((i * 5) % 12)}px"><path d="${G}"/></svg>`).join("");
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 7000);
}
// ---------- Museo del diseño ----------
ACT["vvmus"] = (v) => {
  document.querySelectorAll(".vv-cam").forEach((x) => x.remove());
  const a = v === "" || v == null ? (S && !S.taller ? vvDe(yr()) : -1) : +v,
    fijo = vvFijo(),
    todo = rtTodo(),
    ve = (i) => todo || VVM.includes(i) || i == a,
    C = VVC[a];
  op(
    `<div class="c rt" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("Museo del diseño", "Design museum", "Musée du design", "Museu do design")}</h2><span class="bts">${btx()}</span></div><p class="m">${VVC.filter((_, i) => ve(i)).length} / ${VVC.length}</p><p class="m">${rl("La interfaz se viste con la corriente de cada año. Las conoces viviéndolas.", "The interface wears the style of each year. You collect them by living through them.", "L'interface porte le style de chaque année. Tu les découvres en les vivant.", "A interface veste o estilo de cada ano. Você os conhece vivendo.")}</p>${
      C
        ? `<div class="vv-fi"><i class="vv-mu m${C.k}" style="--mc:${C.a}"></i><div><small>${C.y}${C.y > 2026 ? " · " + rl("Estilo imaginado, dato real", "Imagined style, real fact", "Style imaginé, fait réel", "Estilo imaginado, dado real") : ""}</small><b>${esc(rtx(C.n))}</b><p>${esc(rtx(C.d))}</p>${fijo == a ? bt("vvfij", "", rl("Volver al cambio automático", "Back to automatic", "Revenir à l'automatique", "Voltar ao automático"), "a") : bt("vvfij", a, rl("Dejar fijo este diseño", "Keep this design", "Garder ce design", "Fixar este design"))}</div></div>`
        : ""
    }<div class="rt-gr">${VVC.map((c, i) => `<button class="rt-ca${ve(i) ? "" : " no"}${i == a ? " on" : ""}" data-a="${ve(i) ? "vvmus" : "vvfal"}" data-v="${i}"><i class="vv-mu m${c.k}" style="--mc:${c.a}"></i><b>${ve(i) ? esc(rtx(c.n)) : "· · ·"}</b><small>${c.y}</small></button>`).join("")}</div></div>`,
  );
};
ACT["vvfal"] = (v) => toast(rl("Lo conoces al jugar el año ", "You discover it by playing the year ", "Tu le découvres en jouant l'année ", "Você o conhece jogando o ano ") + VVC[+v].y);
ACT["vvfij"] = (v) => {
  CFG.vivo = v === "" || v == null ? 1 : "c" + v;
  cfgSv();
  aplicarCfg();
  cx();
  toast(v === "" || v == null ? rl("El diseño vuelve a cambiar solo", "The design changes by itself again", "Le design change à nouveau tout seul", "O design volta a mudar sozinho") : rtx(VVC[+v].n));
};
ACT["vvon"] = (v) => {
  CFG.vivo = +v;
  cfgSv();
  aplicarCfg();
  ajM();
};
const topR0vv = topR;
topR = function () {
  const r = topR0vv.apply(this, arguments);
  vvAplica();
  return r;
};
const aplicar0vv = aplicarCfg;
aplicarCfg = function () {
  const r = aplicar0vv.apply(this, arguments);
  vvAplica(true);
  return r;
};
// En la portada, sin partida abierta, el diseño pasa de una corriente a otra cada pocos segundos
setInterval(() => {
  if (S || document.hidden || !CFG.anim || !vvOn() || vvFijo() >= 0 || !document.querySelector(".inicio") || document.getElementById("cine")) return;
  VVP = (VVP + 1) % VVC.length;
  vvAplica();
  const h = document.querySelector(".inicio .rt-hero");
  if (h) rtHero(h);
}, 7000);
