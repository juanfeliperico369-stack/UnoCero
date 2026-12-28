// ===== Modo fácil 4.0 (auditoría H-007): la primera obra pide tres decisiones; lo demás lo arma el estudio =====
const FCT = {
  n: ["Modo fácil", "Easy mode", "Mode facile", "Modo fácil"],
  a: ["1 · ¿Qué vas a hacer?", "1 · What will you make?", "1 · Que vas-tu créer ?", "1 · O que você vai fazer?"],
  b: ["2 · ¿Qué se siente?", "2 · How should it feel?", "2 · Quelle ambiance ?", "2 · Que sensação ela passa?"],
  b2: ["Hasta tres géneros. Primero van los que el público pide hoy.", "Up to three genres. What audiences want today comes first.", "Jusqu'à trois genres. D'abord ceux que le public demande aujourd'hui.", "Até três gêneros. Primeiro os que o público pede hoje."],
  mas: ["Ver todos los géneros", "See every genre", "Voir tous les genres", "Ver todos os gêneros"],
  c: ["3 · ¿Cómo se llama?", "3 · What is it called?", "3 · Quel est son titre ?", "3 · Como se chama?"],
  d: ["¿Cuánto le metes?", "How much do you put in?", "Combien y mets-tu ?", "Quanto você investe?"],
  e: ["El equipo y el reparto ya vienen recomendados para este presupuesto.", "Crew and cast already come recommended for this budget.", "L'équipe et la distribution sont déjà recommandées pour ce budget.", "A equipe e o elenco já vêm recomendados para este orçamento."],
  t: ["El estudio completa el resto: tema, personajes, tono y estilo. Si quieres decidirlo tú, pasa al modo rápido o al detallado.", "The studio fills in the rest: theme, characters, tone and style. To decide it yourself, switch to quick or detailed mode.", "Le studio complète le reste : thème, personnages, ton et style. Pour en décider toi-même, passe en mode rapide ou détaillé.", "O estúdio completa o resto: tema, personagens, tom e estilo. Se quiser decidir, passe ao modo rápido ou ao detalhado."],
  v: ["Cuentas y pronóstico", "Budget and forecast", "Comptes et prévisions", "Contas e previsão"],
};
const fcT = (k) => rtx(FCT[k]),
  fcSi = () => !!W && W.md == "s";
const fcNuevo = () => CFG.wmd || ((S.pj || []).filter((p) => p.st >= 3).length < 8 ? "s" : "r");
const fcNp = ACT["np"];
ACT["np"] = function () {
  const r0 = wz;
  let r;
  // El modo se elige antes de pintar, para no pintar dos veces
  wz = function () {
    wz = r0;
    if (W && W.md == "r") W.md = fcNuevo();
    return wz();
  };
  try {
    r = fcNp.apply(this, arguments);
  } finally {
    wz = r0;
  }
  return r;
};
const fcMd = ACT["wmd"];
ACT["wmd"] = function (v) {
  if (v != CFG.wmd && v != "d") {
    CFG.wmd = v;
    cfgSv();
  }
  return fcMd.apply(this, arguments);
};
const fcHead = wHead;
wHead = function () {
  let h = fcHead.apply(this, arguments).replace(/<div class="chips">(<button[^>]*data-a="wmd")/, (_, b) => `<div class="chips">${wCh("wmd", "s", `<span translate="${rtNo()}">${esc(fcT("n"))}</span>`, fcSi())}${b}`);
  return h;
};
function fcGen() {
  const gl = sp(MD[W.m][5]),
    ero = (g) => g == "Erótico",
    L = gl
      .map((g, i) => [g, i, (S.gd && S.gd[g]) || 50])
      .filter((x) => !ero(x[0]) && dscItem("g", x[0]).ok)
      .sort((a, b) => b[2] - a[2])
      .slice(0, 8)
      .map((x) => x[1]);
  W.g.forEach((i) => L.includes(i) || L.unshift(i));
  return `<div class="chips">${L.map((i) => wCh("tg", i, (W.g[0] == i ? "★ " : "") + esc(gl[i]), W.g.includes(i), W.aiL)).join("")}${wCh("fcg", 1, `<span translate="${rtNo()}">${esc(fcT("mas"))}</span>`, 0)}</div>`;
}
ACT["fcg"] = () => {
  W.fcg = 1;
  return wz();
};
const fcRap = wRap;
wRap = function () {
  if (!fcSi()) return fcRap.apply(this, arguments);
  const y = yr(),
    e = typeof wEt == "function" ? wEt() : 0,
    no = rtNo(),
    c = (t, h) => `<div class="c"><h3 style="margin:0 0 6px" translate="${no}">${esc(t)}</h3>${h}</div>`,
    bm = BMOD[bmDe(BRk(W.bv))],
    din = c(fcT("d"), `<div class="chips">${BMOD.map((x, i) => wCh("wbm", i, x[0], bm == x)).join("")}</div><div class="m"><b>${bm[0]}</b>: ${esc(bm[2])}.</div><div class="m" translate="${no}">${esc(fcT("e"))}</div>`),
    A = [];
  if (e != 2) {
    A.push(c(fcT("a"), `<div class="chips">${MD.map((x, i) => (y >= x[2] ? wCh("fcm", i, x[0], W.m == i) : "")).join("")}</div>`));
    A.push(c(fcT("b"), `<div class="m" translate="${no}">${esc(fcT("b2"))}</div>${W.fcg ? gChips() : fcGen()}<div id="w-enc" style="margin-top:4px"></div>`));
    A.push(c(fcT("c"), `<div class="k" style="flex-wrap:nowrap"><input type="text" data-k="nm" value="${esc(W.nm)}" oninput="wv(this)" style="flex:1" aria-label="Título">${bt("wtit", "", ic("dado"))}</div>`));
  }
  if (e != 1) A.push(din);
  A.push(`<p class="m" style="margin:4px 14px" translate="${no}">${esc(fcT("t"))}</p>`);
  return (e ? wEtapaH() : "") + A.join("");
};
ACT["fcm"] = (v) => {
  if (+v == W.m) return;
  const nm = W.nmA ? null : W.nm,
    md = W.md;
  W.m = +v;
  W.g = [];
  W.ty = [0];
  W.sb = [];
  W.crew = {};
  wDef(W);
  wRelleno(0);
  W.md = md;
  W.nm = nm || tituloObra(W);
  return wz();
};
// Al cambiar de género, lo que el estudio puso por su cuenta se acomoda solo
const fcTg = ACT["tg"];
ACT["tg"] = function () {
  const r = fcTg.apply(this, arguments);
  if (fcSi() && W.g.length && !(typeof wEsc == "function" && wEsc())) {
    const nm = W.nm,
      a = W.nmA,
      bv = W.bv;
    wRelleno(0);
    W.bv = bv;
    W.nm = a ? tituloObra(W) : nm;
    W.nmA = a;
    return wz();
  }
  return r;
};
const fcSm = sm;
sm = function () {
  const r = fcSm.apply(this, arguments);
  const el = document.getElementById("w-s");
  if (!el || !fcSi() || el.querySelector(".fc-mas")) return r;
  const H = Array.from(el.children),
    corte = H.findIndex((x) => x.matches("[data-a=go],[data-a=idesc],[data-a=ide2]")),
    ini = H.findIndex((x) => x.matches(".fila"));
  if (ini < 0 || corte <= ini) return r;
  const d = document.createElement("details");
  d.className = "fc-mas c sub";
  d.innerHTML = `<summary translate="${rtNo()}"><b>${esc(fcT("v"))}</b></summary>`;
  const err = corte > 0 && H[corte - 1].matches("p.m") ? corte - 1 : corte;
  H.slice(ini, err).forEach((x) => d.appendChild(x));
  el.insertBefore(d, H[err]);
  return r;
};
const vCasinoF = vCasino;
vCasino = function () {
  if (CASOK) return vCasinoF.apply(this, arguments);
  SUB[4] = 0;
  return vFin() + estH() + libroH();
};
