// ===== Cinemáticas 3.0: planos con cámara, viento, lluvia y tinta sobre las viñetas vectoriales =====
// Un plano: { k escena, e tinta, z0 y z1 encuadres [x, y, ancho], t texto, g título grande, c rótulo, fx clima }
const CNF = [360, 400];
let CNX = null;
// En los idiomas en beta se traduce la frase entera antes de partirla en palabras
const cnTr = (x) => (x && CFG.idx && typeof ixTxt == "function" ? ixTxt(x) : x);
const cnQuieto = () => !CFG.anim || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const CNFX = { tormenta: "lluvia", mar: "brisa", archivo: "polvo", imprenta: "chispa", espacio: "estrella", ciudad: "lluvia", hojas: "papel", blanco: "papel", concierto: "chispa", teatro: "polvo", radio: "polvo", maquina: "chispa", azotea: "brisa", tren: "brisa", mano: "tinta", firma: "tinta" };
function cineRun(P, fin) {
  if (document.getElementById("cine") || !P.length || CFG.cine === 0) return fin && fin();
  const d = document.createElement("div"),
    antes = document.activeElement;
  d.id = "cine";
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.setAttribute("aria-label", rl("Cinemática", "Cutscene", "Cinématique", "Cinemática"));
  d.translate = false;
  d.innerHTML = `<div class="cn-m"></div><canvas class="cn-fx"></canvas><div class="cn-t" aria-live="polite"></div><div class="cn-p">${P.map(() => "<i></i>").join("")}</div><button class="cn-s" type="button">${esc(cnTr(rl("Saltar", "Skip", "Passer", "Pular")))} »</button>`;
  document.body.appendChild(d);
  const m = d.querySelector(".cn-m"),
    t = d.querySelector(".cn-t"),
    cv = d.querySelector(".cn-fx"),
    q = cnQuieto();
  let i = -1,
    tm = 0,
    raf = 0,
    Q = [];
  const cierra = () => {
    if (!CNX) return;
    CNX = null;
    clearTimeout(tm);
    cancelAnimationFrame(raf);
    document.removeEventListener("keydown", tecla, true);
    d.classList.add("sale");
    setTimeout(() => d.remove(), q ? 0 : 260);
    if (antes && antes.focus && document.contains(antes)) antes.focus();
    if (fin) fin();
  };
  const plano = () => {
    if (++i >= P.length) return cierra();
    const p = P[i],
      E = VTIN[p.e % 10],
      W = d.clientWidth,
      H = d.clientHeight,
      // El encuadre se convierte en posición y escala: la cámara solo mueve una capa ya dibujada
      cam = (z) => {
        const s = Math.max(W / z[2], H / 200),
          x = Math.min(0, Math.max(W - 320 * s, W / 2 - (z[0] + z[2] / 2) * s)),
          y = Math.min(0, Math.max(H - 200 * s, H / 2 - (z[1] + z[2] * 0.3125) * s));
        return [x, y, s];
      },
      a = cam(p.z0 || [0, 0, 320]),
      b = cam(p.z1 || p.z0 || [0, 0, 320]),
      g = Math.max(a[2], b[2]),
      tf = (c) => `translate3d(${c[0].toFixed(1)}px,${c[1].toFixed(1)}px,0) scale(${(c[2] / g).toFixed(4)})`,
      L = document.createElement("div");
    L.className = "cn-v";
    L.style.background = E.pa;
    L.innerHTML = `<div class="cn-c" style="width:${(320 * g).toFixed(0)}px;height:${(200 * g).toFixed(0)}px">${vineta(p.k, p.e, p.s || 1)}</div>`;
    const c = L.firstChild;
    c.style.transform = tf(b);
    m.appendChild(L);
    const txt = cnTr(p.t) || "",
      dur = Math.max(p.g ? 3400 : 3000, 1500 + txt.length * (/[\u3000-\u9fff\uac00-\ud7af]/.test(txt) ? 150 : 58));
    if (!q) {
      if (c.animate) c.animate([{ transform: tf(a) }, { transform: tf(b) }], { duration: dur + 700, easing: "cubic-bezier(.35,.05,.5,1)", fill: "both" });
      L.classList.add(i ? ["cn-tinta", "cn-pag", "cn-fun"][i % 3] : "cn-fun");
    }
    setTimeout(() => {
      while (m.children.length > 1 && m.firstChild !== L) m.firstChild.remove();
    }, 700);
    // Texto: las palabras entran una por una
    const pal = /\s/.test(txt) ? txt.split(/(?<=\s)/) : [...txt];
    t.className = "cn-t" + (p.g ? " gran" : "") + " e" + (p.e % 10);
    t.innerHTML = (p.c ? `<small>${esc(cnTr(p.c))}</small>` : "") + (p.g ? `<b>${esc(cnTr(p.g))}</b>` : "") + (txt ? `<p aria-label="${esc(txt)}">${pal.map((w, j) => `<span aria-hidden="true" style="--n:${j}">${esc(w).replace(/ $/, "&nbsp;").replace(/&nbsp;$/, " ")}</span>`).join("")}</p>` : "");
    t.style.setProperty("--pasoms", Math.max(22, Math.min(90, (dur * 0.5) / Math.max(1, pal.length))) + "ms");
    [...d.querySelectorAll(".cn-p i")].forEach((x, j) => {
      x.className = j < i ? "ya" : j == i ? "va" : "";
      x.style.setProperty("--d", dur + "ms");
    });
    clima(p.fx || CNFX[p.k] || "polvo", E);
    clearTimeout(tm);
    tm = setTimeout(plano, dur);
  };
  function clima(k, E) {
    cancelAnimationFrame(raf);
    const c = cv.getContext("2d"),
      W = (cv.width = Math.min(540, d.clientWidth)),
      H = (cv.height = Math.round((W * d.clientHeight) / d.clientWidth));
    c.clearRect(0, 0, W, H);
    if (q) return;
    const n = { lluvia: 60, estrella: 34, chispa: 26, papel: 12, tinta: 14, brisa: 16, polvo: 26 }[k] || 20;
    Q = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 0.4 + Math.random(), g: Math.random() * 6.28, r: Math.random() }));
    let u = 0;
    const paso = (T) => {
      raf = requestAnimationFrame(paso);
      if (T - u < 32) return; // 30 por segundo bastan
      u = T;
      c.clearRect(0, 0, W, H);
      c.strokeStyle = c.fillStyle = k == "estrella" || k == "chispa" ? E.c3 : k == "papel" ? E.pa : E.ti;
      c.lineWidth = 1.4;
      for (const o of Q) {
        o.g += 0.05 * o.v;
        if (k == "lluvia") {
          o.y += 15 * o.v + 7;
          o.x -= 3;
          c.globalAlpha = 0.4;
          c.beginPath();
          c.moveTo(o.x, o.y);
          c.lineTo(o.x + 3, o.y - 15 * o.v);
          c.stroke();
        } else if (k == "papel") {
          o.y += 1.2 * o.v;
          o.x += Math.sin(o.g) * 1.4;
          c.globalAlpha = 0.85;
          c.save();
          c.translate(o.x, o.y);
          c.rotate(o.g);
          c.scale(1, Math.cos(o.g * 1.7));
          c.fillRect(-7, -9, 14, 18);
          c.strokeStyle = E.ti;
          c.strokeRect(-7, -9, 14, 18);
          c.restore();
        } else if (k == "tinta") {
          o.y += 2.2 * o.v;
          c.globalAlpha = 0.7;
          c.beginPath();
          c.arc(o.x, o.y, 1.5 + o.r * 4, 0, 6.3);
          c.fill();
        } else if (k == "brisa") {
          o.x += 3 * o.v + 1;
          c.globalAlpha = 0.35;
          c.beginPath();
          c.moveTo(o.x, o.y);
          c.quadraticCurveTo(o.x + 18, o.y - 6 * Math.sin(o.g), o.x + 38, o.y);
          c.stroke();
        } else {
          o.y -= (k == "chispa" ? 1.6 : 0.25) * o.v;
          o.x += Math.sin(o.g) * 0.5;
          c.globalAlpha = k == "estrella" ? 0.4 + 0.6 * Math.abs(Math.sin(o.g)) : k == "chispa" ? 0.9 : 0.3;
          c.beginPath();
          c.arc(o.x, o.y, 0.8 + o.r * 1.8, 0, 6.3);
          c.fill();
        }
        if (o.y > H + 20) (o.y = -20), (o.x = Math.random() * W);
        if (o.y < -20) (o.y = H + 10), (o.x = Math.random() * W);
        if (o.x > W + 40) o.x = -40;
        if (o.x < -40) o.x = W + 20;
      }
    };
    raf = requestAnimationFrame(paso);
  }
  const tecla = (e) => {
    if (e.key == "Escape") cierra();
    else if (e.key == " " || e.key == "Enter" || e.key == "ArrowRight") {
      if (document.activeElement && document.activeElement.className == "cn-s" && e.key != "ArrowRight") return;
      plano();
    } else if (e.key != "Tab") return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key == "Tab") d.querySelector(".cn-s").focus();
  };
  document.addEventListener("keydown", tecla, true);
  d.addEventListener("click", (e) => {
    e.stopPropagation();
    e.target.closest(".cn-s") ? cierra() : plano();
  });
  CNX = { cierra };
  d.querySelector(".cn-s").focus({ preventScroll: true });
  plano();
}
// Encuadres: de lejos a cerca, de cerca a lejos y de lado
const cnFo = (k, w) => {
  const f = RTFO[k] || [160, 100];
  return [f[0] - w / 2, f[1] - w * 0.3125, w];
};
const cnZ = (k, n) => [
  { z0: [0, 0, 320], z1: cnFo(k, 150) },
  { z0: cnFo(k, 110), z1: cnFo(k, 220) },
  { z0: [0, 10, 200], z1: [120, 0, 200] },
  { z0: [130, 0, 180], z1: [10, 10, 230] },
][n % 4];
const cnFra = (x) => (x.match(/[^.!?…。！？]+[.!?…。！？»”"'」]*\s*/g) || [x]).map((y) => y.trim()).filter(Boolean);
const cnTemp = (s) => `${rl("Temporada", "Season", "Saison", "Temporada")} ${s + 1}`;
// El comienzo: la premisa del juego
const CNI = [
  ["blanco", 8, "Antes de todo hubo una página en blanco.", "Before everything there was a blank page.", "Avant tout, il y eut une page blanche.", "Antes de tudo houve uma página em branco."],
  ["mano", 0, "Y una gota de tinta.", "And a drop of ink.", "Et une goutte d'encre.", "E uma gota de tinta."],
  ["teatro", 2, "Tú empiezas siendo quien quieras, en la época que quieras.", "You start out as whoever you want, in whatever era you want.", "Tu commences en étant qui tu veux, à l'époque que tu veux.", "Você começa sendo quem quiser, na época que quiser."],
  ["tormenta", 3, "El mundo pasará por encima de ti: guerras, pestes, inventos, modas.", "The world will roll right over you: wars, plagues, inventions, fashions.", "Le monde te passera dessus : guerres, pestes, inventions, modes.", "O mundo vai passar por cima de você: guerras, pestes, invenções, modas."],
  ["multitud", 5, "Lo que hagas con eso será tu historia.", "What you make of it will be your story.", "Ce que tu en feras sera ton histoire.", "O que você fizer com isso será a sua história."],
];
const cineIntro = (fin) => cineRun([...CNI.map((p, i) => ({ k: p[0], e: p[1], s: 900 + i, t: L4(...p.slice(2)), ...cnZ(p[0], i) })), { k: "firma", e: 9, s: 990, g: "INDUSTRY ART", t: L4("Seis siglos. Seis artes. Una firma: la tuya.", "Six centuries. Six arts. One signature: yours.", "Six siècles. Six arts. Une signature : la tienne.", "Seis séculos. Seis artes. Uma assinatura: a sua."), ...cnZ("firma", 1) }], fin);
// Apertura de temporada: dos recuerdos de la anterior y el título de la que empieza
function cineTemp(s, fin) {
  const T = RTH[s],
    P = [];
  if (s) for (const j of [7, 9]) P.push({ k: RTH[s - 1].p[j][0], e: s - 1, s: s * 10 - 9 + j, c: j == 7 ? rl("Antes", "Previously", "Précédemment", "Antes") : "", t: cnFra(rtLlena(rtx(RTH[s - 1].p[j][2]))).pop(), ...cnZ(RTH[s - 1].p[j][0], j) });
  const k = [1, 0, 1, 1, 3, 0, 0, 0, 2, 1][s];
  P.push({ k: T.p[k][0], e: s, s: 700 + s, c: cnTemp(s) + " · " + rtx(VTIN[s].n), g: rtx(T.n), t: rtx(T.l), ...cnZ(T.p[k][0], s) });
  cineRun(P, fin);
}
// Cierre de temporada: la página diez, plano por plano. La última trae los créditos de tu estudio
function cineFin(s, fin) {
  const p = RTH[s].p[9],
    F = cnFra(rtLlena(rtx(p[2]))),
    K = [RTH[s].p[8][0], p[0], "ojo", p[0], "firma"],
    P = F.slice(0, 5).map((t, i) => ({ k: K[i], e: s, s: s * 10 + 10 + (i == 2 ? 3 : 0), t, c: i ? "" : rtx(p[1]), ...cnZ(K[i], i + s) }));
  if (s == 9) {
    P.push(...[["imprenta", 0], ["concierto", 3], ["radio", 4], ["maquina", 6], ["espacio", 7], ["multitud", 9]].map(([k, e], i) => ({ k, e, s: 800 + i, c: String([1700, 1877, 1920, 1985, 2069, 2300][i]), ...cnZ(k, i) })));
    P.push({ k: "firma", e: 9, s: 899, c: rl("Una historia de", "A story by", "Une histoire de", "Uma história de"), g: S ? S.sn : "Industry Art", t: rtx(RTH[9].l), ...cnZ("firma", 1) });
  }
  cineRun(P, fin);
}
function cineCanon(i, fin) {
  const C = RTC[i],
    e = rtTinta(C.y),
    F = cnFra(rtLlena(rtx(C.x)));
  cineRun(F.slice(0, 3).map((t, j) => ({ k: C.k, e, s: 200 + i, c: j ? "" : C.y + " · " + rl("Página canónica", "Canon page", "Page canonique", "Página canônica"), g: j ? "" : rtx(C.n), t, ...cnZ(C.k, j + i) })), fin);
}
ACT["cine"] = (v) => {
  const [q, n] = String(v).split("|");
  const si = CFG.cine;
  CFG.cine = 1;
  const x = () => (CFG.cine = si);
  q == "i" ? cineIntro(x) : q == "t" ? cineTemp(+n, x) : q == "f" ? cineFin(+n, x) : cineCanon(+n, x);
};
ACT["cineon"] = (v) => {
  CFG.cine = +v;
  cfgSv();
  ajM();
};
// Enganches: la página entra después de su cinemática
const rtpag0cn = ACT["rtpag"];
ACT["rtpag"] = (v) => {
  const [n0, m] = String(v).split("|"),
    n = +n0,
    s = rtS(n),
    va = () => rtpag0cn(v);
  if (m != "n" || (S && S.bot)) return va();
  if (n % 10 == 1) {
    muxTemporada(s);
    return cineTemp(s, va);
  }
  return n % 10 == 0 ? cineFin(s, va) : va();
};
// La primera partida de todas abre con la premisa; después se vuelve a ver en Ajustes
const start0cn = ACT["start"];
ACT["start"] = function () {
  const r = start0cn.apply(this, arguments);
  if (S && !S.bot && !S.taller && !LS.g("ia30.intro")) {
    LS.s("ia30.intro", "1");
    muxTemporada(0);
    cineIntro();
  }
  return r;
};
const rtCanon0cn = rtCanon;
rtCanon = function (i) {
  if (!RTC[i]) return;
  S && S.bot ? rtCanon0cn(i) : cineCanon(i, () => rtCanon0cn(i));
};
if (CFG.mar) aplicarCfg();
// El botón Atrás del teléfono cierra primero la cinemática
const atras0cn = window.atrasAndroid;
window.atrasAndroid = () => (CNX ? (CNX.cierra(), true) : atras0cn ? atras0cn() : false);
