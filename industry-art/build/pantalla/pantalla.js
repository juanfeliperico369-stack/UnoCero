// ===== Pantalla 3.2: el juego se comporta como una aplicación =====
// Solo #app se desplaza. Todo lo que antes movía la página pasa por estas tres funciones.
function ptaC() {
  return document.getElementById("app");
}
function ptaY() {
  const c = ptaC();
  return c ? c.scrollTop : 0;
}
function ptaA(x, y) {
  const c = ptaC();
  if (c) c.scrollTop = y;
}
function ptaPor(x, y) {
  const c = ptaC();
  if (c) c.scrollTop += y;
}
// Menos movimiento: una sola consulta viva en vez de una nueva en cada cuadro
var PTARM = null;
function ptaRM() {
  if (!PTARM) PTARM = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  return PTARM.matches;
}
const PTA = { nav: "", alto: 0, barra: "", q: 0 };
// La app nativa avisa cuánto miden las barras del sistema y si el teléfono usa gestos o botones
window.ptaBordes = (st, sr, sb, sl, nav) => {
  const r = document.documentElement;
  [["--st", st], ["--sr", sr], ["--sb", sb], ["--sl", sl]].forEach(([k, v]) => r.style.setProperty(k, (+v || 0) + "px"));
  PTA.nav = nav;
  r.classList.toggle("nav-gestos", nav == "gestos");
  r.classList.toggle("nav-botones", nav == "botones");
  try {
    if (typeof ordAjusta == "function") ordAjusta();
  } catch (e) {}
};
// Clases propias que aplicarCfg no debe borrar, y letra acorde con pantallas muy chicas o enormes
function ptaClases() {
  const r = document.documentElement;
  r.classList.toggle("nav-gestos", PTA.nav == "gestos");
  r.classList.toggle("nav-botones", PTA.nav == "botones");
  r.classList.toggle("con-teclado", !!PTA.tec);
  const w = innerWidth,
    h = innerHeight,
    f = w < 340 ? 0.92 : w >= 2400 && h >= 1200 ? 1.35 : w >= 1900 && h >= 1000 ? 1.12 : 1;
  r.style.fontSize = 16 * CFG.txt * f + "px";
}
const aplicarCfg32 = aplicarCfg;
aplicarCfg = function () {
  const r = aplicarCfg32.apply(this, arguments);
  ptaClases();
  ptaBarraP();
  return r;
};
// El color de arriba decide si la hora y la batería se ven en claro o en oscuro
function ptaBarra() {
  PTA.q = 0;
  if (document.hidden) return;
  let e = document.elementFromPoint(Math.max(1, innerWidth / 2), 2),
    c = "";
  for (; e; e = e.parentElement) {
    const x = getComputedStyle(e).backgroundColor;
    if (x && x != "transparent" && !/^rgba\(.*,\s*0(\.\d+)?\)$/.test(x)) {
      c = x;
      break;
    }
  }
  if (!c || c == PTA.barra) return;
  PTA.barra = c;
  const m = document.querySelector('meta[name="theme-color"]'),
    fondo = getComputedStyle(document.body).backgroundColor;
  if (m) m.content = c;
  try {
    if (/^rgb\(/.test(fondo)) localStorage.setItem("ia32.fondo", fondo);
  } catch (x) {}
  const B = window.AndroidBridge;
  if (B && B.barra) {
    const n = (c.match(/[\d.]+/g) || []).map(Number),
      g = (fondo.match(/[\d.]+/g) || []).map(Number);
    try {
      B.barra(n[0] * 0.299 + n[1] * 0.587 + n[2] * 0.114 > 140 ? 1 : 0, "#" + g.slice(0, 3).map((v) => (v | 0).toString(16).padStart(2, "0")).join(""), c);
    } catch (x) {}
  }
}
function ptaBarraP() {
  if (!PTA.q) PTA.q = setTimeout(ptaBarra, 90);
}
if (typeof MutationObserver != "undefined") {
  const o = new MutationObserver(ptaBarraP);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-co"] });
  o.observe(document.body, { childList: true, attributes: true, attributeFilter: ["class"] });
}
// Teclado en pantalla: se nota porque la ventana pierde alto mientras se escribe
const ptaEscribe = () => {
  const a = document.activeElement;
  return !!a && (a.tagName == "TEXTAREA" || (a.tagName == "INPUT" && !/^(range|checkbox|radio|file|color|button)$/.test(a.type)));
};
function ptaMide() {
  const vv = window.visualViewport,
    h = Math.min(innerHeight, vv ? vv.height : innerHeight),
    esc = ptaEscribe();
  if (!esc || innerWidth != PTA.ancho) PTA.alto = innerHeight;
  PTA.ancho = innerWidth;
  const t = (esc && h < PTA.alto - 120) || !!PTA.ime;
  if (t != !!PTA.tec) {
    PTA.tec = t;
    document.documentElement.classList.toggle("con-teclado", t);
    if (t) setTimeout(() => ptaEscribe() && document.activeElement.scrollIntoView({ block: "center" }), 60);
  }
}
window.ptaTeclado = (on) => {
  PTA.ime = !!on;
  ptaMide();
};
addEventListener("resize", () => {
  ptaMide();
  ptaClases();
});
if (window.visualViewport) visualViewport.addEventListener("resize", ptaMide);
document.addEventListener("focusout", () => setTimeout(ptaMide, 120));
// Gestos de página web que no van en un juego: menú de tecla larga, arrastrar imágenes, pellizcar para ampliar
document.addEventListener("contextmenu", (e) => {
  if (!e.target.closest || !e.target.closest("input,textarea,pre,code,[contenteditable=true]")) e.preventDefault();
});
document.addEventListener("dragstart", (e) => e.preventDefault());
document.addEventListener("gesturestart", (e) => e.preventDefault());
document.addEventListener("wheel", (e) => e.ctrlKey && e.preventDefault(), { passive: false });
// Oficina en pantalla completa: los bordes son para mover al personaje, no para el gesto de «atrás»
const oxFull32 = oxFull;
oxFull = function () {
  const r = oxFull32.apply(this, arguments),
    B = window.AndroidBridge;
  try {
    if (B && B.bordesLibres) B.bordesLibres(!!OXS.full);
  } catch (e) {}
  return r;
};
// «Atrás» en el navegador (botón o gesto): cierra lo que esté abierto en vez de salirse del juego
if (!window.AndroidBridge && /^https?:$/.test(location.protocol) && window.history && history.pushState) {
  let salir = 0;
  const pone = () => {
    if (!(history.state && history.state.ia)) history.pushState({ ia: 1 }, "");
  };
  addEventListener("pointerup", pone, { passive: true });
  addEventListener("popstate", () => {
    if (window.atrasAndroid && window.atrasAndroid()) return history.pushState({ ia: 1 }, "");
    if (!S || Date.now() - salir < 2500) return history.back();
    salir = Date.now();
    history.pushState({ ia: 1 }, "");
    toast(rl("Toca atrás otra vez para salir", "Go back again to leave", "Appuie encore sur retour pour quitter", "Toque em voltar outra vez para sair"));
  });
}
// Pantalla completa: sin la barra del navegador ni las del sistema
const ptaPuede = () => !!((window.AndroidBridge && AndroidBridge.completa) || (!window.AndroidBridge && document.documentElement.requestFullscreen && document.fullscreenEnabled));
const ptaLlena = () => (window.AndroidBridge && AndroidBridge.completa ? !!CFG.llena : !!document.fullscreenElement);
function ptaCompletaH() {
  if (!ptaPuede()) return "";
  return `<label class="m">${rl("Pantalla", "Screen", "Écran", "Tela")}</label><div class="chips"><button class="ch${ptaLlena() ? " on" : ""}" data-a="ptallena" aria-pressed="${ptaLlena()}">${rl("Pantalla completa", "Full screen", "Plein écran", "Tela cheia")}</button></div>`;
}
ACT["ptallena"] = () => {
  const B = window.AndroidBridge;
  if (B && B.completa) {
    CFG.llena = !CFG.llena;
    cfgSv();
    B.completa(!!CFG.llena);
    return ajM();
  }
  const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen({ navigationUI: "hide" });
  if (p && p.then) p.then(() => ajM(), () => {});
};
try {
  if (CFG.llena && window.AndroidBridge && AndroidBridge.completa) AndroidBridge.completa(true);
} catch (e) {}
// Portada de carga: se quita cuando el juego ya está pintado
function ptaLista() {
  const c = document.getElementById("carga");
  ptaMide();
  ptaClases();
  ptaBarraP();
  if (!c) return;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      c.classList.add("ya");
      setTimeout(() => c.remove(), 260);
    }),
  );
}
if (document.readyState == "complete") ptaLista();
else addEventListener("load", ptaLista);

// Medida de la oficina en grande: lo que queda libre después de los botones y las barras del sistema
function ptaOx(par, alto) {
  const e = getComputedStyle(par),
    n = (k) => parseFloat(e[k]) || 0,
    q = (s) => par.querySelector(s),
    de = innerWidth > innerHeight && innerHeight <= 520,
    m = (s, k) => (q(s) && q(s).getClientRects().length ? q(s)[k] + 8 : 0);
  if (alto) return Math.max(200, Math.floor(par.clientHeight - n("paddingTop") - n("paddingBottom") - (de ? 0 : m(".pxbar", "offsetHeight") + m(".oxhud", "offsetHeight") + m(".pxst", "offsetHeight"))));
  return Math.max(240, Math.floor(par.clientWidth - n("paddingLeft") - n("paddingRight") - (de ? m(".pxbar", "offsetWidth") + m(".oxhud", "offsetWidth") : 0)));
}
