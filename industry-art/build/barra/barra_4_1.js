// ===================================================================== 4.1 «Barra»
// El estudio en una tira para jugar mientras haces otra cosa: en el computador se acopla sobre la barra de tareas
// (y la miniatura del ícono trae botones), en el navegador puede salir a una ventana flotante siempre encima, y en el
// teléfono sigue en la barra de notificaciones con botones. Suma tres mecánicas: chispazos (ideas que aparecen sobre
// el equipo y hay que atrapar a tiempo), turnos de enfoque (25 minutos reales en los que el estudio avanza solo y
// rinde más) y una rueda de mando con hoja de controles para teclado, toque y mando.
// Nada de esto cambia el formato de la partida: lo propio se guarda aparte en «ia41.barra».
const BR4 = { on: 0, el: null, cv: null, pip: null, ch: null, prox: 0, racha: 0, foco: null, ult: "", tic: 0, dib: 0, gente: [], mem: null, chN: 0 };
const br4T = (e, n, f, p) => (typeof oxT == "function" ? oxT(e, n, f, p) : e);
const br4Mem = () => {
  if (!BR4.mem)
    try {
      BR4.mem = JSON.parse(localStorage.getItem("ia41.barra") || "{}") || {};
    } catch (e) {
      BR4.mem = {};
    }
  return BR4.mem;
};
const br4Sv = () => {
  try {
    localStorage.setItem("ia41.barra", JSON.stringify(BR4.mem || {}));
  } catch (e) {}
};
const BR4CSS = `
#br4{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:flex;align-items:center;gap:10px;height:96px;padding:6px 10px;box-sizing:border-box;
background:linear-gradient(180deg,#221c2e,#15121d);border-top:2px solid #f2b84b;color:#f3ecdf;font:13px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
box-shadow:0 -6px 18px #0008;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#br4.br4-pip{position:static;height:100vh;border-top:0}
#br4 .br4-cv{width:240px;height:72px;flex:none;border-radius:8px;background:#0d0b12;image-rendering:pixelated;cursor:pointer}
#br4 .br4-in{display:flex;flex-direction:column;min-width:0;flex:none;max-width:170px}
#br4 .br4-in b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#br4 .br4-in span{opacity:.85;white-space:nowrap}
#br4 .br4-ob{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}
#br4 .br4-o{display:flex;align-items:center;gap:6px;min-width:0}
#br4 .br4-o i{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
#br4 .br4-o u{flex:none;width:90px;height:7px;border-radius:4px;background:#ffffff22;overflow:hidden;text-decoration:none}
#br4 .br4-o u s{display:block;height:100%;background:#7fd1a8;text-decoration:none}
#br4 .br4-tk{font-size:12px;color:#f2b84b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#br4 .br4-bt{display:flex;gap:6px;flex:none}
#br4 button{min-width:44px;height:44px;border-radius:10px;border:1px solid #ffffff2a;background:#ffffff12;color:inherit;font:inherit;font-size:17px;cursor:pointer;padding:0 8px}
#br4 button:hover,#br4 button:focus-visible{background:#f2b84b33;outline:2px solid #f2b84b;outline-offset:1px}
#br4 button.on{background:#f2b84b;color:#15121d}
#br4 button.br4-chi{background:#ffd65a;color:#15121d;animation:br4p .6s ease-in-out infinite alternate}
@keyframes br4p{to{transform:scale(1.08)}}
@media (max-width:760px){#br4 .br4-in{display:none}#br4 .br4-cv{width:120px}}
@media (max-width:520px){#br4 .br4-ob{display:none}}
@media (prefers-reduced-motion:reduce){#br4 button.br4-chi{animation:none}}
body.br4-solo>*:not(#br4){display:none!important}
body.br4-solo #br4{top:0;height:auto;border-top:0}
body.br4-solo{background:#15121d}
#rd4{position:fixed;inset:0;z-index:9500;background:#0009;display:flex;align-items:center;justify-content:center;font:14px system-ui,sans-serif}
#rd4 .rd4-c{position:relative;width:min(84vw,360px);height:min(84vw,360px);border-radius:50%;background:radial-gradient(circle,#2b2338 0 34%,#1b1624 35% 100%);border:2px solid #f2b84b;box-shadow:0 10px 40px #000a}
#rd4 button{position:absolute;width:78px;height:64px;margin:-32px 0 0 -39px;border-radius:14px;border:1px solid #ffffff2a;background:#ffffff10;color:#f3ecdf;font:inherit;font-size:12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
#rd4 button b{font-size:20px;line-height:1}
#rd4 button small{opacity:.6;font-size:10px}
#rd4 button.sel,#rd4 button:focus-visible{background:#f2b84b;color:#15121d;outline:none}
#rd4 .rd4-m{left:50%;top:50%;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%}
#ay4{position:fixed;inset:0;z-index:9600;background:#000b;display:flex;align-items:center;justify-content:center;padding:12px;font:14px/1.4 system-ui,sans-serif}
#ay4 .ay4-c{background:#1b1624;color:#f3ecdf;border:2px solid #f2b84b;border-radius:16px;max-width:880px;width:100%;max-height:92vh;overflow:auto;padding:16px 18px}
#ay4 h2{margin:0 0 4px;font-size:20px}
#ay4 h3{margin:14px 0 6px;color:#f2b84b;font-size:15px}
#ay4 .ay4-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
#ay4 table{width:100%;border-collapse:collapse}
#ay4 td{padding:4px 6px;border-bottom:1px solid #ffffff14;vertical-align:top}
#ay4 kbd{display:inline-block;min-width:20px;padding:1px 6px;border:1px solid #ffffff44;border-bottom-width:3px;border-radius:6px;background:#ffffff10;font:12px ui-monospace,monospace;text-align:center}
#ay4 button{min-height:44px;border-radius:10px;border:1px solid #ffffff2a;background:#ffffff12;color:inherit;font:inherit;padding:0 14px;cursor:pointer;margin:4px 6px 0 0}
#ay4 button.on{background:#f2b84b;color:#15121d}
`;
(() => {
  const s = document.createElement("style");
  s.id = "br4css";
  s.textContent = BR4CSS;
  document.head.appendChild(s);
  if (typeof ICO == "object") ICO.barra = "M3 15h18v5H3zM5 4h14a1 1 0 0 1 1 1v7H4V5a1 1 0 0 1 1-1z";
})();

// ------------------------------------------------------------------ la tira
const br4Obras = () => (S ? S.pj.filter((P) => P.st == 0 && P.pw > 0) : []);
function br4Arma() {
  const d = document.createElement("div");
  d.id = "br4";
  d.setAttribute("role", "region");
  d.setAttribute("aria-label", br4T("Modo barra", "Bar mode", "Mode barre", "Modo barra"));
  d.innerHTML = `<canvas class="br4-cv" width="240" height="72" aria-label="${br4T("Tu estudio. Toca los chispazos", "Your studio. Tap the sparks", "Ton studio. Touche les étincelles", "Seu estúdio. Toque as faíscas")}"></canvas>
<div class="br4-in"><b class="br4-sn"></b><span class="br4-fe"></span><span class="br4-ca"></span></div>
<div class="br4-ob"><div class="br4-os"></div><div class="br4-tk" aria-live="polite"></div></div>
<div class="br4-bt"></div>`;
  d.addEventListener("click", (e) => {
    const b = e.target.closest("[data-b]");
    if (b) return br4Boton(b.dataset.b);
    if (e.target.classList.contains("br4-cv")) br4TocaCv(e);
  });
  return d;
}
function br4Botones() {
  const f = BR4.foco,
    bt = (k, t, txt, on, cl) => `<button data-b="${k}" title="${t}" aria-label="${t}" class="${on ? "on " : ""}${cl || ""}">${txt}</button>`;
  return (
    (BR4.ch ? bt("chispa", br4T("¡Atrapa el chispazo!", "Catch the spark!", "Attrape l'étincelle !", "Pegue a faísca!"), "✦", 0, "br4-chi") : "") +
    bt("sem", br4T("+1 semana", "+1 week", "+1 semaine", "+1 semana"), "▶") +
    bt("auto", br4T("Automático", "Automatic", "Automatique", "Automático"), "⏩", AUTO.on) +
    bt("foco", f ? br4T("Detener el turno de enfoque", "Stop focus shift", "Arrêter le tour de concentration", "Parar o turno de foco") : br4T("Turno de enfoque: 25 minutos, el estudio avanza solo y rinde más", "Focus shift: 25 minutes, the studio runs itself and does better", "Tour de concentration : 25 minutes, le studio avance seul et rend plus", "Turno de foco: 25 minutos, o estúdio avança sozinho e rende mais"), f ? br4Reloj() : "◎", !!f) +
    ("documentPictureInPicture" in window && !window.iaPC && !BR4.pip ? bt("flota", br4T("Ventana flotante, siempre encima", "Floating window, always on top", "Fenêtre flottante, toujours au-dessus", "Janela flutuante, sempre por cima"), "⧉") : "") +
    bt("sale", br4T("Volver al juego completo", "Back to the full game", "Retour au jeu complet", "Voltar ao jogo completo"), "✕")
  );
}
const br4Reloj = () => {
  const r = Math.max(0, BR4.foco.fin - Date.now()),
    m = Math.floor(r / 60000),
    s = Math.floor((r % 60000) / 1000);
  return m + ":" + String(s).padStart(2, "0");
};
function br4Pinta() {
  const d = BR4.el;
  if (!d) return;
  if (!S) return br4Sale();
  const q = (c) => d.querySelector(c);
  q(".br4-sn").textContent = S.sn || "Industry Art";
  q(".br4-fe").textContent = fechaR(S.t) + " " + Math.floor(mesT(S.t) / 12);
  q(".br4-ca").textContent = fm(S.cash) + " · ★ " + nfc(S.fans || 0);
  const L = br4Obras().slice(0, 3);
  q(".br4-os").innerHTML = L.length
    ? L.map((P) => `<div class="br4-o"><i>${esc(P.n)}</i><u><s style="width:${Math.round(100 - (P.pl / P.pw) * 100)}%"></s></u></div>`).join("")
    : `<div class="br4-o"><i>${br4T("Sin obras en producción. Toca ✕ para crear una.", "Nothing in production. Tap ✕ to make something.", "Rien en production. Touche ✕ pour en créer une.", "Nada em produção. Toque ✕ para criar uma.")}</i></div>`;
  const hoja = typeof hojaAbierta == "function" && hojaAbierta();
  q(".br4-tk").textContent = hoja ? "⚠ " + br4T("Hay una decisión esperándote: toca ✕", "A decision is waiting: tap ✕", "Une décision t'attend : touche ✕", "Há uma decisão esperando: toque ✕") : BR4.ult || "";
  const h = br4Botones();
  if (h != BR4.hb) q(".br4-bt").innerHTML = BR4.hb = h;
  const P = L[0],
    t = (S.sn || "Industry Art") + " · " + fechaR(S.t) + (P ? " · " + P.n + " " + Math.round(100 - (P.pl / P.pw) * 100) + " %" : "");
  if (window.iaPC) iaPC.estado({ p: P ? 1 - P.pl / P.pw : 0, chispa: !!BR4.ch, auto: !!(AUTO.on || BR4.foco), t });
  if (BR4.pip) BR4.pip.document.title = t;
}
function br4Entra() {
  if (!S || S.over || S.taller || BR4.on) return;
  BR4.on = 1;
  BR4.el = br4Arma();
  BR4.cv = BR4.el.querySelector("canvas");
  document.body.appendChild(BR4.el);
  if (window.iaPC) {
    document.body.classList.add("br4-solo");
    iaPC.barra(true);
  }
  BR4.prox = Date.now() + 12000;
  BR4.gente = [];
  BR4.tic = setInterval(br4Tic, 1000);
  BR4.dib = setInterval(br4Dibuja, 100);
  br4Pinta();
  toast(br4T("Modo barra: el estudio sigue mientras haces otra cosa. Atrapa los chispazos ✦", "Bar mode: the studio keeps going while you do other things. Catch the sparks ✦", "Mode barre : le studio continue pendant que tu fais autre chose. Attrape les étincelles ✦", "Modo barra: o estúdio continua enquanto você faz outra coisa. Pegue as faíscas ✦"));
}
function br4Sale() {
  if (!BR4.on) return;
  BR4.on = 0;
  clearInterval(BR4.tic);
  clearInterval(BR4.dib);
  if (BR4.foco) {
    BR4.foco = null;
    toast(br4T("Turno de enfoque detenido", "Focus shift stopped", "Tour de concentration arrêté", "Turno de foco parado"));
  }
  BR4.ch = null;
  if (BR4.pip) {
    const w = BR4.pip;
    BR4.pip = null;
    try {
      w.close();
    } catch (e) {}
  }
  if (BR4.el) BR4.el.remove();
  BR4.el = BR4.cv = null;
  BR4.hb = "";
  document.body.classList.remove("br4-solo");
  if (window.iaPC) {
    iaPC.barra(false);
    iaPC.estado({ p: 0, chispa: false, auto: false, t: "" });
  }
  if (S) pg();
}
const br4Alterna = () => (BR4.on ? br4Sale() : br4Entra());
async function br4Flota() {
  if (!BR4.on || BR4.pip || !("documentPictureInPicture" in window)) return;
  try {
    const w = await documentPictureInPicture.requestWindow({ width: 640, height: 110 });
    const s = w.document.createElement("style");
    s.textContent = BR4CSS + "html,body{margin:0;background:#15121d;overflow:hidden}";
    w.document.head.appendChild(s);
    BR4.pip = w;
    BR4.el.classList.add("br4-pip");
    w.document.body.appendChild(BR4.el);
    w.addEventListener("pagehide", () => {
      if (BR4.pip !== w) return;
      BR4.pip = null;
      if (BR4.el) {
        BR4.el.classList.remove("br4-pip");
        document.body.appendChild(BR4.el);
      }
      br4Pinta();
    });
    br4Pinta();
  } catch (e) {
    toast(br4T("Este navegador no abre ventanas flotantes", "This browser can't open floating windows", "Ce navigateur n'ouvre pas de fenêtres flottantes", "Este navegador não abre janelas flutuantes"));
  }
}
function br4Boton(k) {
  if (k == "sem") ACT.adv(1);
  else if (k == "auto") act("auto");
  else if (k == "foco") br4Foco();
  else if (k == "chispa") br4Atrapa();
  else if (k == "flota") br4Flota();
  else if (k == "sale") return br4Sale();
  br4Pinta();
}

// ------------------------------------------------------------------ chispazos
const BR4ID = [
  ["Idea de guion", "Script idea", "Idée de scénario", "Ideia de roteiro"],
  ["Un estribillo pegajoso", "A catchy chorus", "Un refrain entêtant", "Um refrão grudento"],
  ["El encuadre perfecto", "The perfect shot", "Le cadrage parfait", "O enquadramento perfeito"],
  ["Una mecánica nueva", "A new mechanic", "Une nouvelle mécanique", "Uma mecânica nova"],
  ["Un titular que corre", "A headline that spreads", "Un titre qui circule", "Uma manchete que se espalha"],
  ["Un personaje inolvidable", "An unforgettable character", "Un personnage inoubliable", "Um personagem inesquecível"],
  ["Un atajo en producción", "A production shortcut", "Un raccourci de production", "Um atalho na produção"],
  ["Un cartel que se queda", "A poster that sticks", "Une affiche qui marque", "Um cartaz que fica"],
];
function br4Tic() {
  if (!BR4.on || !S) return;
  const t = Date.now(),
    hoja = typeof hojaAbierta == "function" && hojaAbierta();
  if (BR4.ch && t > BR4.ch.fin) {
    BR4.ch = null;
    BR4.racha = 0;
    BR4.ult = br4T("Se escapó un chispazo…", "A spark got away…", "Une étincelle s'est échappée…", "Uma faísca escapou…");
  }
  if (!BR4.ch && t > BR4.prox && !hoja) {
    const n = Math.max(1, BR4.gente.length);
    BR4.ch = { g: Math.floor(Math.random() * n), ini: t, fin: t + 14000 };
    BR4.prox = t + 45000 + Math.random() * 55000;
    if (window.iaPC) iaPC.estado({ p: 0, chispa: true, auto: !!AUTO.on, t: "✦ " + (S.sn || "") });
  }
  const f = BR4.foco;
  if (f) {
    if (t >= f.fin) br4FocoFin();
    else if (!hoja && t >= f.sig && !S.over) {
      f.sig = t + 15000;
      f.sem++;
      ACT.adv(1);
    }
  }
  br4Pinta();
}
function br4Atrapa(desdeAviso) {
  if (!S || (!BR4.ch && !desdeAviso)) return;
  BR4.ch = null;
  const m = br4Mem(),
    r = ++BR4.racha,
    k = Math.min(5, r),
    i = BR4ID[Math.floor(Math.random() * BR4ID.length)],
    f = Math.max(3, Math.round((S.fans || 0) * 0.0015 * k));
  m.ch = (m.ch || 0) + 1;
  m.r = Math.max(m.r || 0, r);
  br4Sv();
  S.fans = (S.fans || 0) + f;
  S.pop = Math.min(100, (S.pop || 0) + 0.15 * k);
  let extra = "";
  const L = br4Obras().filter((P) => P.pl > 1);
  if (L.length && Math.random() < 0.3) {
    L[Math.floor(Math.random() * L.length)].pl--;
    extra = " · " + br4T("el equipo adelanta una semana", "the team gains a week", "l'équipe gagne une semaine", "a equipe adianta uma semana");
  }
  BR4.ult = "✦ " + br4T(...i) + ": +" + nfc(f) + " fans" + (r > 1 ? " · " + br4T("racha", "streak", "série", "sequência") + " ×" + r : "") + extra;
  toast(BR4.ult);
  if (typeof sfx == "function") try { sfx("ok"); } catch (e) {}
  if (typeof topR == "function") topR();
}
function br4TocaCv(e) {
  if (!BR4.ch || !BR4.cv) return;
  const r = BR4.cv.getBoundingClientRect(),
    x = ((e.clientX - r.left) / r.width) * 240,
    y = ((e.clientY - r.top) / r.height) * 72,
    g = BR4.gente[BR4.ch.g];
  // Zona generosa: un dedo no es un puntero
  if (!g || (Math.abs(x - g.x) < 26 && y < 60)) br4Atrapa();
}

// ------------------------------------------------------------------ turnos de enfoque
function br4Foco() {
  if (!S) return;
  if (BR4.foco) {
    BR4.foco = null;
    BR4.ult = br4T("Turno de enfoque detenido", "Focus shift stopped", "Tour de concentration arrêté", "Turno de foco parado");
    return br4Pinta();
  }
  if (!BR4.on) br4Entra();
  if (AUTO.on) autoOff();
  const t = Date.now();
  BR4.foco = { ini: t, fin: t + 25 * 60000, sig: t + 15000, sem: 0 };
  BR4.ult = br4T("Turno de enfoque: 25 minutos. Concéntrate en lo tuyo; el estudio trabaja contigo", "Focus shift: 25 minutes. Do your thing; the studio works alongside you", "Tour de concentration : 25 minutes. Fais ton travail ; le studio travaille avec toi", "Turno de foco: 25 minutos. Faça o seu; o estúdio trabalha com você");
  br4Pinta();
}
function br4FocoFin() {
  const f = BR4.foco,
    m = br4Mem();
  BR4.foco = null;
  if (!S || !f) return;
  const hoy = new Date().toDateString(),
    ayer = new Date(Date.now() - 864e5).toDateString();
  m.dr = m.d == hoy ? m.dr || 1 : m.d == ayer ? (m.dr || 0) + 1 : 1;
  m.d = hoy;
  m.f = (m.f || 0) + 1;
  br4Sv();
  const k = Math.min(5, m.dr),
    fans = Math.max(10, Math.round((S.fans || 0) * 0.01 * k));
  S.fans = (S.fans || 0) + fans;
  S.pop = Math.min(100, (S.pop || 0) + 1);
  br4Obras().forEach((P) => {
    if (P.pl > 1) P.pl--;
  });
  BR4.ult = "◎ " + br4T("Turno cumplido", "Shift done", "Tour terminé", "Turno cumprido") + ": +" + nfc(fans) + " fans · " + br4T("días seguidos", "days in a row", "jours d'affilée", "dias seguidos") + " " + m.dr + " · " + br4T("las obras adelantan una semana. Descansa 5 minutos", "every work gains a week. Rest 5 minutes", "les œuvres gagnent une semaine. Repose-toi 5 minutes", "as obras adiantam uma semana. Descanse 5 minutos");
  toast(BR4.ult);
  if (window.iaPC) iaPC.estado({ p: 0, chispa: true, auto: false, t: "◎ " + (S.sn || "") });
}

// ------------------------------------------------------------------ el estudio en miniatura (dibujo propio)
function br4Dibuja() {
  const cv = BR4.cv;
  if (!cv || !S) return;
  const x = cv.getContext("2d"),
    t = performance.now() / 1000,
    n = Math.min(8, 3 + br4Obras().length * 2),
    G = BR4.gente;
  while (G.length < n) G.push({ x: 20 + Math.random() * 200, d: 20 + G.length * 28, v: 8 + Math.random() * 10, c: ["#e86f5a", "#7fd1a8", "#f2b84b", "#8fb4ff", "#d08cff", "#ff9fc4", "#c9e265", "#f3ecdf"][G.length % 8], s: Math.random() * 6 });
  G.length = n;
  x.fillStyle = "#0d0b12";
  x.fillRect(0, 0, 240, 72);
  // pared y suelo
  x.fillStyle = "#231d30";
  x.fillRect(0, 0, 240, 34);
  x.fillStyle = "#2f2640";
  for (let i = 0; i < 240; i += 16) x.fillRect(i, 34, 15, 38);
  x.fillStyle = BR4.foco ? "#f2b84b" : "#4a3d60";
  x.fillRect(0, 33, 240, 2);
  // ventanas que cambian con la hora real
  const h = new Date().getHours(),
    cielo = h < 6 || h > 19 ? "#1b2a4a" : h < 9 || h > 17 ? "#e8956b" : "#8fc6ff";
  for (let i = 0; i < 3; i++) {
    x.fillStyle = "#15121d";
    x.fillRect(22 + i * 80, 6, 36, 20);
    x.fillStyle = cielo;
    x.fillRect(24 + i * 80, 8, 32, 16);
  }
  // escritorios
  for (let i = 0; i < n; i++) {
    const d = 12 + (i * 216) / Math.max(1, n - 1);
    x.fillStyle = "#6b4a2f";
    x.fillRect(d - 9, 50, 18, 4);
    x.fillStyle = "#3a2a1c";
    x.fillRect(d - 8, 54, 2, 8);
    x.fillRect(d + 6, 54, 2, 8);
    x.fillStyle = (Math.floor(t * 2 + i) % 3) ? "#7fd1a8" : "#4fa07a";
    x.fillRect(d - 4, 44, 8, 6);
  }
  // el equipo: caminan, se sientan y, en turno de enfoque, teclean con su llamita
  G.forEach((g, i) => {
    const d = 12 + (i * 216) / Math.max(1, n - 1),
      sent = BR4.foco || Math.sin(t * 0.3 + g.s) > 0.2;
    if (sent) g.x += (d - g.x) * 0.15;
    else {
      g.x += Math.sin(t * 0.5 + g.s) * g.v * 0.1;
      g.x = Math.max(6, Math.min(234, g.x));
    }
    const px = Math.round(g.x),
      bob = sent ? (BR4.foco ? Math.round(Math.sin(t * 12 + i) * 0.6) : 0) : Math.round(Math.abs(Math.sin(t * 6 + g.s)) * 2),
      py = (sent ? 50 : 56) - bob;
    x.fillStyle = "#00000055";
    x.fillRect(px - 4, 64, 8, 2);
    x.fillStyle = g.c;
    x.fillRect(px - 3, py - 8, 6, 8);
    x.fillStyle = "#f1c9a0";
    x.fillRect(px - 2, py - 13, 4, 5);
    x.fillStyle = "#2a2233";
    x.fillRect(px - 2, py - 14, 4, 2);
    if (!sent) {
      x.fillStyle = "#2a2233";
      const p = Math.floor(t * 6 + g.s) % 2;
      x.fillRect(px - 2, py, 2, 4 - p * 2);
      x.fillRect(px, py, 2, 2 + p * 2);
    }
    if (BR4.foco) {
      x.fillStyle = Math.floor(t * 8 + i) % 2 ? "#ff9b3d" : "#ffd65a";
      x.fillRect(px - 1, py - 18 - (Math.floor(t * 8 + i) % 2), 2, 3);
    }
  });
  // el chispazo: una estrella dorada que late sobre alguien del equipo y se apaga si no la atrapas
  const c = BR4.ch;
  if (c && G[c.g]) {
    const g = G[c.g],
      k = (Date.now() - c.ini) / (c.fin - c.ini),
      r = 5 + Math.sin(t * 9) * 1.5,
      cx = Math.round(g.x),
      cy = 22 - Math.sin(t * 3) * 2;
    x.save();
    x.globalAlpha = k > 0.75 ? 0.4 + 0.6 * (Math.floor(t * 8) % 2) : 1;
    x.fillStyle = "#ffd65a";
    x.beginPath();
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4,
        rr = j % 2 ? r * 0.4 : r;
      x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    x.closePath();
    x.fill();
    x.fillStyle = "#ffffff";
    x.fillRect(cx - 1, cy - 1, 2, 2);
    x.globalAlpha = 0.5;
    x.fillStyle = "#ffd65a";
    x.fillRect(4, 68, Math.round(232 * (1 - k)), 2);
    x.restore();
  }
}

// ------------------------------------------------------------------ segundo plano: notificaciones (teléfono y web)
function br4Aviso() {
  const m = br4Mem();
  if (!m.n || !S || S.over) return;
  const P = br4Obras()[0],
    tit = (S.sn || "Industry Art") + " · " + fechaR(S.t) + " " + Math.floor(mesT(S.t) / 12),
    tx = fm(S.cash) + " · ★ " + nfc(S.fans || 0) + " · " + (P ? P.n + " " + Math.round(100 - (P.pl / P.pw) * 100) + " %" : br4T("sin obras en producción", "nothing in production", "rien en production", "nada em produção"));
  BR4.chN = Math.random() < 0.4 ? 1 : 0;
  const A = [["sem", br4T("+1 semana", "+1 week", "+1 semaine", "+1 semana")], BR4.chN ? ["chispa", "✦ " + br4T("Chispazo", "Spark", "Étincelle", "Faísca")] : ["mes", br4T("+1 mes", "+1 month", "+1 mois", "+1 mês")], ["abrir", br4T("Abrir", "Open", "Ouvrir", "Abrir")]];
  try {
    if (window.AndroidBridge && AndroidBridge.aviso) return AndroidBridge.aviso(tit, tx, A.map((a) => a[0]).join("|"), A.map((a) => a[1]).join("|"));
    if (navigator.serviceWorker && window.Notification && Notification.permission == "granted")
      navigator.serviceWorker.ready.then((r) => r.showNotification(tit, { body: tx, tag: "ia-estudio", renotify: false, silent: true, icon: "icono-192.png", actions: A.slice(0, 2).map(([action, title]) => ({ action, title })) })).catch(() => {});
  } catch (e) {}
}
function br4AvisoQuita() {
  try {
    if (window.AndroidBridge && AndroidBridge.avisoQuitar) AndroidBridge.avisoQuitar();
    else if (navigator.serviceWorker && navigator.serviceWorker.getRegistration)
      navigator.serviceWorker.getRegistration().then((r) => r && r.getNotifications({ tag: "ia-estudio" }).then((L) => L.forEach((n) => n.close()))).catch(() => {});
  } catch (e) {}
}
async function br4AvisosAlterna() {
  const m = br4Mem();
  if (m.n) m.n = 0;
  else {
    let ok = true;
    if (window.AndroidBridge && AndroidBridge.avisoPermiso) ok = AndroidBridge.avisoPermiso() || true;
    else if (window.Notification) ok = (Notification.permission == "granted" || (await Notification.requestPermission()) == "granted");
    else ok = false;
    if (!ok) return toast(br4T("Sin permiso para avisos en este equipo", "No permission for notifications on this device", "Pas d'autorisation pour les notifications", "Sem permissão para notificações"));
    m.n = 1;
    toast(br4T("Listo: al salir de la app, tu estudio queda en la barra de notificaciones con botones", "Done: when you leave the app, your studio stays in the notification bar with buttons", "C'est fait : en quittant l'appli, ton studio reste dans les notifications avec des boutons", "Pronto: ao sair do app, seu estúdio fica na barra de notificações com botões"));
  }
  br4Sv();
  br4Ayuda(true);
}
// Las acciones de la notificación, de la miniatura de la barra de tareas o del service worker llegan aquí
window.iaBarraAccion = (a) => {
  if (!S || S.over) return;
  if (a == "sem") ACT.adv(1);
  else if (a == "mes") ACT.adv("m");
  else if (a == "chispa") br4Atrapa(!!BR4.chN || document.hidden);
  else if (a == "barra") br4Alterna();
  BR4.chN = 0;
  if (document.hidden) br4Aviso();
  else br4Pinta();
};
if (window.iaPC) iaPC.alAccion(window.iaBarraAccion);
if (navigator.serviceWorker) navigator.serviceWorker.addEventListener("message", (e) => e.data && typeof e.data.iaBarra == "string" && /^[a-z]{2,8}$/.test(e.data.iaBarra) && window.iaBarraAccion(e.data.iaBarra));
document.addEventListener("visibilitychange", () => (document.hidden ? br4Aviso() : br4AvisoQuita()));
// Con la tira en una ventana flotante o en la barra de tareas, ocultar la ventana grande no pausa el estudio
{
  const al0 = alPausar;
  alPausar = function () {
    if (BR4.on && (BR4.pip || window.iaPC)) {
      try {
        salidaSv();
      } catch (e) {}
      return;
    }
    return al0.apply(this, arguments);
  };
}
// Recoge el último aviso del juego para mostrarlo en la tira
{
  window.br4Toast = (t) => {
    if (BR4.on && typeof t == "string") BR4.ult = t.replace(/<[^>]*>/g, "").slice(0, 140);
  };
}

// ------------------------------------------------------------------ rueda de mando
const RD4 = { el: null, sel: 0 };
const RD4OP = () => [
  ["▶", br4T("+1 semana", "+1 week", "+1 semaine", "+1 semana"), () => ACT.adv(1)],
  ["⏭", br4T("+1 mes", "+1 month", "+1 mois", "+1 mês"), () => ACT.adv("m")],
  ["⚑", br4T("Hasta evento", "To next event", "Jusqu'à l'événement", "Até o evento"), () => ACT.adv("e")],
  ["⏩", br4T("Automático", "Automatic", "Automatique", "Automático"), () => act("auto")],
  ["▭", br4T("Modo barra", "Bar mode", "Mode barre", "Modo barra"), br4Alterna],
  ["◎", br4T("Enfoque", "Focus", "Concentration", "Foco"), br4Foco],
  ["▦", br4T("Calendario", "Calendar", "Calendrier", "Calendário"), () => act("cal")],
  ["⌂", br4T("Oficina", "Office", "Bureau", "Escritório"), () => irA(2, 1)],
];
function rd4Abre() {
  if (RD4.el || !S || S.over || S.taller) return;
  const d = document.createElement("div"),
    L = RD4OP();
  d.id = "rd4";
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-label", br4T("Rueda de mando", "Command wheel", "Roue de commande", "Roda de comando"));
  d.innerHTML =
    `<div class="rd4-c">` +
    L.map((o, i) => {
      const a = (i / L.length) * 2 * Math.PI - Math.PI / 2;
      return `<button data-i="${i}" style="left:${50 + Math.cos(a) * 36}%;top:${50 + Math.sin(a) * 36}%"><b>${o[0]}</b>${o[1]}<small>${i + 1}</small></button>`;
    }).join("") +
    `<button class="rd4-m" data-i="h" aria-label="${br4T("Controles", "Controls", "Commandes", "Controles")}"><b>?</b></button></div>`;
  d.addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (!b) return rd4Cierra();
    rd4Elige(b.dataset.i == "h" ? "h" : +b.dataset.i);
  });
  document.body.appendChild(d);
  RD4.el = d;
  RD4.sel = 0;
  rd4Marca();
}
const rd4Cierra = () => {
  if (RD4.el) RD4.el.remove();
  RD4.el = null;
};
function rd4Marca() {
  if (!RD4.el) return;
  RD4.el.querySelectorAll("[data-i]").forEach((b) => b.classList.toggle("sel", b.dataset.i == String(RD4.sel)));
  const b = RD4.el.querySelector(`[data-i="${RD4.sel}"]`);
  if (b) b.focus({ preventScroll: true });
}
function rd4Elige(i) {
  rd4Cierra();
  if (i == "h") return br4Ayuda();
  const o = RD4OP()[i];
  if (o) o[2]();
}

// ------------------------------------------------------------------ hoja de controles
function br4Ayuda(re) {
  const v = document.getElementById("ay4");
  if (v) v.remove();
  if (v && !re) return;
  const m = br4Mem(),
    k = (...a) => a.map((x) => `<kbd>${x}</kbd>`).join(" "),
    T = (r) => `<table>${r.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`,
    d = document.createElement("div");
  d.id = "ay4";
  d.setAttribute("role", "dialog");
  d.innerHTML = `<div class="ay4-c"><h2>${br4T("Controles", "Controls", "Commandes", "Controles")}</h2><div>${br4T("Todo se puede hacer tocando; los atajos son para ir más rápido. Mismo gesto, misma idea en cada aparato.", "Everything works by tapping; shortcuts are just faster. Same gesture, same idea on every device.", "Tout se fait en touchant ; les raccourcis vont juste plus vite. Même geste, même idée partout.", "Tudo funciona tocando; os atalhos só são mais rápidos. Mesmo gesto, mesma ideia em todo aparelho.")}</div>
<div class="ay4-g"><div><h3>${br4T("Teclado y ratón", "Keyboard and mouse", "Clavier et souris", "Teclado e mouse")}</h3>${T([
    [k("Espacio"), br4T("+1 semana", "+1 week", "+1 semaine", "+1 semana")],
    [k("M") + " " + k("E"), br4T("+1 mes · hasta el próximo evento", "+1 month · to next event", "+1 mois · jusqu'au prochain événement", "+1 mês · até o próximo evento")],
    [k("A") + " " + k("P"), br4T("automático · pausa y menú", "automatic · pause and menu", "automatique · pause et menu", "automático · pausa e menu")],
    [k("1") + "…" + k("6"), br4T("secciones (Estudio, Obras, Talento, Mundo, Negocio, Salón)", "sections", "sections", "seções")],
    [k("C"), br4T("calendario", "calendar", "calendrier", "calendário")],
    [k("Q") + " · " + br4T("clic derecho en la barra", "right-click the top bar", "clic droit sur la barre", "clique direito na barra"), br4T("rueda de mando", "command wheel", "roue de commande", "roda de comando")],
    [k("B") + " " + k("F"), br4T("modo barra · turno de enfoque", "bar mode · focus shift", "mode barre · tour de concentration", "modo barra · turno de foco")],
    [k("←") + k("↑") + k("→") + k("↓") + " " + k("Enter"), br4T("caminar en la oficina · usar ambón o puerta", "walk in the office · use desk or door", "marcher au bureau · utiliser", "andar no escritório · usar")],
    [k("?") + " " + k("F1") + " · " + k("Esc"), br4T("esta hoja · cerrar", "this sheet · close", "cette feuille · fermer", "esta folha · fechar")],
    [k("F11"), br4T("pantalla completa (computador)", "fullscreen (desktop)", "plein écran (ordinateur)", "tela cheia (computador)")],
  ])}</div><div><h3>${br4T("Toque", "Touch", "Tactile", "Toque")}</h3>${T([
    [br4T("Tocar", "Tap", "Toucher", "Tocar"), br4T("elegir, abrir, atrapar chispazos", "choose, open, catch sparks", "choisir, ouvrir, attraper", "escolher, abrir, pegar faíscas")],
    [br4T("Mantener «+1 sem»", "Hold “+1 wk”", "Maintenir « +1 sem »", "Segurar «+1 sem»"), br4T("rueda de mando", "command wheel", "roue de commande", "roda de comando")],
    [br4T("Arrastrar en la oficina", "Drag in the office", "Glisser au bureau", "Arrastar no escritório"), br4T("palanca: caminar", "stick: walk", "stick : marcher", "alavanca: andar")],
    [br4T("Atrás del teléfono", "Phone back", "Retour", "Voltar"), br4T("cerrar lo abierto", "close what's open", "fermer", "fechar")],
  ])}</div><div><h3>${br4T("Mando", "Controller", "Manette", "Controle")}</h3>${T([
    ["L / " + br4T("cruceta", "d-pad", "croix", "direcional"), br4T("caminar en la oficina", "walk in the office", "marcher au bureau", "andar no escritório")],
    ["A · B", br4T("usar · cerrar", "use · close", "utiliser · fermer", "usar · fechar")],
    ["Start", br4T("+1 semana", "+1 week", "+1 semaine", "+1 semana")],
    ["LB", br4T("rueda de mando (palanca elige, A confirma)", "command wheel (stick picks, A confirms)", "roue (stick choisit, A valide)", "roda (alavanca escolhe, A confirma)")],
    ["Y · Select", br4T("modo barra · esta hoja", "bar mode · this sheet", "mode barre · cette feuille", "modo barra · esta folha")],
  ])}</div></div>
<h3>${br4T("Jugar sin mirar: barra y segundo plano", "Play without looking: bar and background", "Jouer sans regarder : barre et arrière-plan", "Jogar sem olhar: barra e segundo plano")}</h3>
<div>${br4T("En el computador el modo barra acopla el juego sobre la barra de tareas, siempre encima, y el ícono trae botones (+1 semana, +1 mes, chispazo). En el navegador puede salir a una ventana flotante. En el teléfono, al salir de la app, tu estudio queda en la barra de notificaciones.", "On desktop, bar mode docks the game above the taskbar, always on top, and the icon gets buttons (+1 week, +1 month, spark). In the browser it can pop out to a floating window. On phones, when you leave the app, your studio stays in the notification bar.", "Sur ordinateur, le mode barre place le jeu au-dessus de la barre des tâches, et l'icône a des boutons. Dans le navigateur il peut sortir en fenêtre flottante. Sur téléphone, ton studio reste dans les notifications.", "No computador, o modo barra acopla o jogo sobre a barra de tarefas, e o ícone ganha botões. No navegador pode sair para uma janela flutuante. No telefone, seu estúdio fica na barra de notificações.")}</div>
<div><button data-y="barra">${br4T("Modo barra", "Bar mode", "Mode barre", "Modo barra")} (B)</button><button data-y="foco">◎ ${br4T("Turno de enfoque", "Focus shift", "Tour de concentration", "Turno de foco")} (F)</button><button data-y="avisos" class="${m.n ? "on" : ""}">${br4T("Estudio en notificaciones", "Studio in notifications", "Studio dans les notifications", "Estúdio nas notificações")}: ${m.n ? br4T("sí", "on", "oui", "sim") : br4T("no", "off", "non", "não")}</button><button data-y="x">${br4T("Cerrar", "Close", "Fermer", "Fechar")} (Esc)</button></div>
<div style="opacity:.7;margin-top:8px">✦ ${nfc(m.ch || 0)} ${br4T("chispazos atrapados · mejor racha", "sparks caught · best streak", "étincelles · meilleure série", "faíscas · melhor sequência")} ${m.r || 0} · ◎ ${m.f || 0} ${br4T("turnos de enfoque", "focus shifts", "tours de concentration", "turnos de foco")}</div></div>`;
  d.addEventListener("click", (e) => {
    const b = e.target.closest("[data-y]");
    if (!b && e.target !== d) return;
    const y = b ? b.dataset.y : "x";
    if (y == "avisos") return br4AvisosAlterna();
    d.remove();
    if (y == "barra") br4Entra();
    else if (y == "foco") br4Foco();
  });
  document.body.appendChild(d);
  const c = d.querySelector("[data-y=x]");
  if (c) c.focus({ preventScroll: true });
}

// ------------------------------------------------------------------ entradas: teclado, toque largo, clic derecho y mando
document.addEventListener(
  "keydown",
  (e) => {
    const tg = (e.target.tagName || "").toLowerCase();
    if (tg == "input" || tg == "select" || tg == "textarea" || e.ctrlKey || e.metaKey || e.altKey) return;
    const ay = document.getElementById("ay4");
    if (ay) {
      if (e.key == "Escape" || e.key == "?" || e.key == "F1") {
        e.preventDefault();
        e.stopImmediatePropagation();
        ay.remove();
      }
      return;
    }
    if (RD4.el) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const n = RD4OP().length;
      if (e.key == "Escape" || e.key == "q" || e.key == "Q") rd4Cierra();
      else if (e.key >= "1" && e.key <= String(n)) rd4Elige(+e.key - 1);
      else if (e.key == "ArrowRight" || e.key == "ArrowDown") (RD4.sel = ((RD4.sel == "h" ? -1 : RD4.sel) + 1) % n), rd4Marca();
      else if (e.key == "ArrowLeft" || e.key == "ArrowUp") (RD4.sel = ((RD4.sel == "h" ? 0 : RD4.sel) + n - 1) % n), rd4Marca();
      else if (e.key == "Enter" || e.key == " ") rd4Elige(RD4.sel);
      return;
    }
    if (e.key == "?" || e.key == "F1") {
      e.preventDefault();
      return br4Ayuda();
    }
    if (!S || S.over || S.taller || (typeof hojaAbierta == "function" && hojaAbierta())) return;
    if (e.key == "q" || e.key == "Q") (e.preventDefault(), rd4Abre());
    else if (e.key == "b" || e.key == "B") (e.preventDefault(), br4Alterna());
    else if (e.key == "f" || e.key == "F") (e.preventDefault(), br4Foco());
  },
  true,
);
{
  let lp = 0,
    traga = 0;
  document.addEventListener(
    "pointerdown",
    (e) => {
      const b = e.target.closest && e.target.closest('#app [data-a="adv"][data-v="1"]');
      if (!b) return;
      clearTimeout(lp);
      lp = setTimeout(() => {
        traga = 1;
        if (navigator.vibrate) try { navigator.vibrate(15); } catch (x) {}
        rd4Abre();
      }, 480);
    },
    true,
  );
  ["pointerup", "pointercancel", "pointerleave"].forEach((n) => document.addEventListener(n, () => clearTimeout(lp), true));
  document.addEventListener(
    "click",
    (e) => {
      if (traga) {
        traga = 0;
        if (e.target.closest && e.target.closest('[data-a="adv"]')) (e.preventDefault(), e.stopImmediatePropagation());
      }
    },
    true,
  );
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest && e.target.closest("#app .t1, #app .t2") && S && !S.over) {
      e.preventDefault();
      rd4Abre();
    }
  });
}
{
  const PAD = { b: [], raf: 0 };
  const sondea = () => {
    PAD.raf = 0;
    let g = null;
    try {
      g = [...navigator.getGamepads()].find(Boolean);
    } catch (e) {}
    if (!g) return;
    const bt = (i) => !!(g.buttons[i] && g.buttons[i].pressed),
      nuevo = (i) => bt(i) && !PAD.b[i];
    if (RD4.el) {
      const ux = g.axes[0] || 0,
        uy = g.axes[1] || 0;
      if (Math.hypot(ux, uy) > 0.5) {
        const n = RD4OP().length,
          a = Math.atan2(uy, ux) + Math.PI / 2;
        RD4.sel = Math.round(((a + 2 * Math.PI) % (2 * Math.PI)) / ((2 * Math.PI) / n)) % n;
        rd4Marca();
      }
      if (nuevo(0)) rd4Elige(RD4.sel);
      else if (nuevo(1) || nuevo(4)) rd4Cierra();
    } else if (document.getElementById("ay4")) {
      if (nuevo(1) || nuevo(8)) document.getElementById("ay4").remove();
    } else {
      if (nuevo(4)) rd4Abre();
      else if (nuevo(8)) br4Ayuda();
      else if (nuevo(3) && S && !S.over && !(typeof hojaAbierta == "function" && hojaAbierta())) br4Alterna();
    }
    PAD.b = g.buttons.map((b) => b.pressed);
    PAD.raf = requestAnimationFrame(sondea);
  };
  addEventListener("gamepadconnected", () => {
    if (!PAD.raf) PAD.raf = requestAnimationFrame(sondea);
  });
}
ACT.br4 = () => br4Alterna();
ACT.br4ay = () => br4Ayuda();
