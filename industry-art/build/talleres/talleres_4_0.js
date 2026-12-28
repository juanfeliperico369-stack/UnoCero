// ===== Talleres 4.0 · «El hilo y la chispa»: moda y tecnología =====
// Un encargo: escuchar → diseñar → cortar o conectar → decidir quién lo hace → decidir algo difícil → mostrarlo → vivir con lo que pasó.
const HYCAP = __CAPS__;
const HYOK = window.IA_DLC !== 0 && !/[?&]dlc=0/.test(location.search);
const HYC0 = 7,
  HYR0 = 11;
const HYS = (() => {
  let p = null;
  try {
    p = JSON.parse(LS.g("ia40.taller") || "null");
  } catch (e) {}
  const s = Object.assign({ v: 1, cap: 0, f: 120, c: 0, o: 0, r: 0, n: 0, no: 0, est: {}, arch: [], cli: [], lb: [], cur: null, mi: "", us: {}, cal: 0, pro: 0, sem: Date.now() % 1e9, su: null, us0: -99 }, p && typeof p == "object" && !Array.isArray(p) ? p : {});
  ["arch", "cli", "lb"].forEach((k) => Array.isArray(s[k]) || (s[k] = []));
  if (!s.est || typeof s.est != "object") s.est = {};
  if (!s.us || typeof s.us != "object") s.us = {};
  if (!/^[01]{144}$/.test(s.mi)) s.mi = Array.from({ length: 144 }, (_, i) => (((i % 12) + ((i / 12) | 0)) % 6 == 0 || (i % 12 == 6 && ((i / 12) | 0) % 6 == 3) ? "1" : "0")).join("");
  return s;
})();
const hySv = () => LS.s("ia40.taller", JSON.stringify(HYS));
const hyR = () => {
  // Azar propio: nunca toca el de la partida del estudio
  HYS.sem = (HYS.sem * 1103515245 + 12345) & 0x7fffffff;
  return ((HYS.sem >>> 8) & 0xfffff) / 0x100000;
};
const hyEl = (L) => L[Math.floor(hyR() * L.length)];
const hyCl = (x, a, b) => Math.max(a, Math.min(b, x));
const hyD = (n) => `<span class="hy-d">${ic("dinero")}${Math.round(n)}</span>`;
const hyTab = (k) => (k == "moda" ? HYM : HYT);
const hyHay = (k, p, y) => hyTab(k)[p][1].filter((x) => x[2] <= y && y <= x[3]);
const hyOpc = (k, p, v) => hyTab(k)[p][1].find((x) => x[0] == v);
// ---------- Pantallas: conserva el foco del teclado al repintar ----------
function hyOp(h, modal) {
  const a = document.activeElement,
    q = a && a.dataset && a.dataset.a && a.closest("#md") ? [a.dataset.a, a.dataset.v] : null;
  op(`<div class="c rt hy" translate="${rtNo()}">${h}</div>`, modal);
  if (!q) return;
  const L = [...document.querySelectorAll("#md [data-a]")],
    b = L.find((x) => x.dataset.a == q[0] && x.dataset.v == q[1]);
  if (b) b.focus({ preventScroll: true });
}
const hyCab = (t, x) => `<div class="k"><h2 style="margin:0">${t}</h2><span class="bts">${x || ""}${btx()}</span></div>`;
const hyPasos = (C) => {
  const L = [
    rl("Escuchar", "Listen", "Écouter", "Ouvir"),
    rl("Diseñar", "Design", "Dessiner", "Desenhar"),
    C.k == "moda" ? rl("Cortar", "Cut", "Couper", "Cortar") : rl("Conectar", "Wire", "Câbler", "Conectar"),
    rl("Hacer", "Make", "Fabriquer", "Fazer"),
    rl("Mostrar", "Show", "Montrer", "Mostrar"),
  ];
  return `<ol class="hy-pas">${L.map((t, i) => `<li class="${i < C.fa ? "ya" : i == C.fa ? "hoy" : ""}"${i == C.fa ? ' aria-current="step"' : ""}>${t}</li>`).join("")}</ol>`;
};
const hyTin = (y) => (HYS.us.tin ? +HYS.us.tin : rtTinta(y));
const hyVer = (o, x) => {
  const t = hyTin(o.y);
  return o.k == "moda" ? hyFigura(o.d, Object.assign({ tinta: t, piel: o.pi | 0, pelo: o.pl | 0, cu: o.cu | 0 }, HYS.us.man ? { piel: 9, man: HYS.us.man } : {}, x)) : hyAparato(Object.assign({}, o.d, { co: o.co }), Object.assign({ tinta: t }, x));
};
// Mejoras del taller: el fondo sirve para algo y cada una cambia cómo se trabaja
const HYME = {
  silla: [220, ["Segunda silla", "A second chair", "Une seconde chaise", "Segunda cadeira"], ["El cliente se queda un rato: puedes preguntarle dos cosas.", "Clients stay a while: you can ask them two things.", "On reste un peu : tu peux poser deux questions.", "O cliente fica mais: dá para perguntar duas coisas."]],
  aprendiz: [320, ["Aprendiz", "Apprentice", "Apprenti", "Aprendiz"], ["Lo que hace el taller por ti queda igual de bien que a mano.", "What the workshop does for you turns out as good as your own hand.", "Ce que l'atelier fait à ta place vaut ton propre travail.", "O que a oficina faz por você fica tão bom quanto à mão."]],
  espejo: [280, ["Espejo grande", "Tall mirror", "Grand miroir", "Espelho grande"], ["Hebra y Chispa opinan gratis.", "Thread and Spark give free opinions.", "Fil et Étincelle donnent leur avis gratuitement.", "Fio e Faísca opinam de graça."]],
  banco: [450, ["Banco de pruebas", "Test bench", "Banc d'essai", "Bancada de testes"], ["Los aparatos aguantan mejor y las prendas lucen más.", "Devices hold up better and clothes show better.", "Les appareils tiennent mieux et les vêtements se montrent mieux.", "Os aparelhos aguentam mais e as roupas aparecem melhor."]],
  ventana: [600, ["Ventana a la calle", "Window on the street", "Fenêtre sur la rue", "Janela para a rua"], ["Pagan un poco más: todos ven cómo se hace.", "People pay a little more: they can see how it's made.", "On paie un peu plus : tout le monde voit le travail.", "Pagam um pouco mais: todos veem como se faz."]],
};
const hyMe = (k) => !!(HYS.me && HYS.me[k]);
const hyArr = () => Math.min(34, 8 + Math.floor(HYS.n * 0.7) + 2 * Object.keys(HYS.me || {}).length);
const hyDes = (w) => rtx(HYW[w]);
const hyTags = (T) => Object.keys(T).map((w) => `<i class="${T[w] < 0 ? "no" : ""}">${T[w] < 0 ? "−" : "+".repeat(Math.min(3, T[w]))} ${hyDes(w)}</i>`).join("");

// ---------- Portada del modo ----------
ACT["taller4"] = () => {
  if (!HYOK) return;
  if (!HYS.pro) return ACT["hypro"]();
  const c = HYCAP[HYS.cap],
    b = (a, v, i, t, s, g) => `<button class="b hy-m${g ? " a" : ""}" data-a="${a}" data-v="${v}">${ic(i)}<span><b>${t}</b><small>${s}</small></span></button>`;
  hyOp(
    `${hyCab(rl("El hilo y la chispa", "Thread and Spark", "Le fil et l'étincelle", "O fio e a faísca"))}
<div class="hy-tapa">${vineta(["mano", "escritorio", "maquina", "hojas", "azotea"][HYS.n % 5], hyTin(c ? c.y : 2300), 400 + HYS.cap)}</div>
<div class="hy-est"><span>${hyD(HYS.f)}<small>${rl("fondo", "funds", "caisse", "fundo")}</small></span><span><b>${Math.round(HYS.r)}</b><small>${rl("fama", "fame", "renommée", "fama")}</small></span><span><b>${HYS.no}</b><small>${rl("nombres en el cuaderno", "names in the notebook", "noms dans le carnet", "nomes no caderno")}</small></span></div>
<div class="hy-ms">${HYS.cur ? b("hysigue", "", "adelante", rl("Seguir con el encargo", "Continue the commission", "Reprendre la commande", "Continuar a encomenda"), esc(hyCli(HYS.cur)) + " · " + HYS.cur.y, 1) : ""}
${c ? b("hycap", HYS.cap, "libro", rl("La historia", "The story", "L'histoire", "A história") + " · " + (HYS.cap + 1) + "/" + HYCAP.length, c.y + " · " + esc(rtx(c.n)), !HYS.cur) : b("hyfin", "", "libro", rl("El final de tu historia", "Your story's ending", "La fin de ton histoire", "O final da sua história"), rl("Los 24 encargos están hechos", "All 24 commissions are done", "Les 24 commandes sont faites", "As 24 encomendas estão feitas"))}
${b("hylib", "", "dado", rl("Encargos sin fin", "Endless commissions", "Commandes sans fin", "Encomendas sem fim"), rl("Elige la época: siempre llega alguien nuevo", "Pick an era: someone new always turns up", "Choisis l'époque : il vient toujours quelqu'un", "Escolha a época: sempre chega alguém novo"))}
${b("hydib", "", "editor", rl("Dibujar por gusto", "Just draw", "Dessiner pour le plaisir", "Desenhar por gosto"), rl("Sin cliente ni reloj, con todas las piezas", "No client, no clock, every part available", "Sans client ni horloge, avec toutes les pièces", "Sem cliente nem relógio, com todas as peças"))}
${b("hyarc", "", "trofeo", rl("El archivo", "The archive", "Les archives", "O arquivo"), HYS.arch.length + " " + rl("piezas guardadas", "pieces saved", "pièces gardées", "peças guardadas"))}
${b("hylis", "", "calendario", rl("Los 24 encargos", "The 24 commissions", "Les 24 commandes", "As 24 encomendas"), rl("Vuelve a cualquiera que ya hiciste", "Replay any you have finished", "Rejoue celles que tu as faites", "Volte a qualquer uma já feita"))}
${b("hyjus", "", "estudio", rl("Tu mesa de trabajo", "Your workbench", "Ton établi", "Sua bancada"), rl("Mejoras, tintas, maniquíes y pasarelas", "Upgrades, inks, mannequins and runways", "Améliorations, encres, mannequins et podiums", "Melhorias, tintas, manequins e passarelas"))}</div>`,
  );
};
ACT["hypro"] = () => {
  HYS.pro = 1;
  hySv();
  hyOp(
    `${hyCab(rl("El hilo y la chispa", "Thread and Spark", "Le fil et l'étincelle", "O fio e a faísca"))}<div class="hy-tapa">${vineta("puerta", 0, 401)}</div>
<p class="hy-cu">${rl("Al fondo del cuarto prestado hay otra puerta. Detrás viven dos que nadie presentó nunca: Hebra, un hilo que recuerda todas las manos que lo tocaron, y Chispa, una luz que solo sabe preguntar «¿y si…?».", "At the back of the borrowed room there is another door. Behind it live two who were never introduced: Thread, who remembers every hand that ever touched it, and Spark, a light that only knows how to ask \"what if…?\".", "Au fond de la chambre prêtée, il y a une autre porte. Derrière vivent deux êtres que personne n'a jamais présentés : Fil, qui se souvient de toutes les mains qui l'ont touché, et Étincelle, une lumière qui ne sait demander que « et si… ? ».", "No fundo do quarto emprestado há outra porta. Atrás dela vivem dois que ninguém nunca apresentou: Fio, que lembra de todas as mãos que o tocaram, e Faísca, uma luz que só sabe perguntar «e se…?».")}</p>
<p class="hy-cu">${rl("Hace siglos que el Blanco borra lo mismo: no las cosas, sino los nombres de quienes las hicieron. Un vestido queda en el museo; la costurera, no. Hebra guarda un cuaderno. Está casi vacío.", "For centuries the Blank has been erasing the same thing: not objects, but the names of those who made them. The dress stays in the museum; the seamstress doesn't. Thread keeps a notebook. It is almost empty.", "Depuis des siècles, le Blanc efface la même chose : pas les objets, mais les noms de ceux qui les ont faits. La robe reste au musée ; la couturière, non. Fil tient un carnet. Il est presque vide.", "Há séculos o Branco apaga a mesma coisa: não os objetos, mas os nomes de quem os fez. O vestido fica no museu; a costureira, não. Fio guarda um caderno. Está quase vazio.")}</p>
<p class="hy-cu">${rl("Alguien toca a la puerta. Necesita algo hecho a su medida. ¿Abres?", "Someone knocks. They need something made just for them. Do you open?", "On frappe. Il faut quelque chose fait sur mesure. Tu ouvres ?", "Alguém bate à porta. Precisa de algo feito sob medida. Você abre?")}</p>
<div class="bts">${bt("taller4", "", rl("Abrir la puerta", "Open the door", "Ouvrir la porte", "Abrir a porta"), "a")}</div>`,
  );
};
ACT["hylis"] = () =>
  hyOp(
    `${hyCab(rl("Los 24 encargos", "The 24 commissions", "Les 24 commandes", "As 24 encomendas"), bt("taller4", "", rl("Volver", "Back", "Retour", "Voltar")))}<div class="hy-lis">${HYCAP.map((c, i) => {
      const ok = i <= HYS.cap;
      return `<button class="b hy-l" data-a="hycap" data-v="${i}"${ok ? "" : " disabled"}><b>${c.y}</b><span>${ok ? esc(rtx(c.n)) : rl("Todavía no llega", "Not here yet", "Pas encore là", "Ainda não chega")}<small>${c.k == "moda" ? rl("Moda", "Fashion", "Mode", "Moda") : rl("Tecnología", "Technology", "Technologie", "Tecnologia")}</small></span><i>${HYS.est[i] ? HYS.est[i] + "/100" : ""}</i></button>`;
    }).join("")}</div>`,
  );

// ---------- Encargos ----------
const hyCli = (C) => (C.cap >= 0 ? rtx(HYCAP[C.cap].c) : C.li ? rl("Para ti", "For yourself", "Pour toi", "Para você") : C.no + ", " + rtx(C.of));
const hyBase = (k, y) => {
  const d = { c1: Math.floor(hyR() * 12), c2: 1, vu: 40, la: 55, ta: 50, pa: 0 };
  if (d.c1 == 1) d.c2 = 7;
  Object.keys(hyTab(k)).forEach((p) => (d[p] = hyHay(k, p, y)[0][0]));
  return d;
};
function hyAbre(o) {
  if (HYS.su) return hySuceso();
  const C = Object.assign({ cap: -1, fa: 0, q: -1, b: 60, pi: Math.floor(hyR() * 5), pl: Math.floor(hyR() * 5), cu: Math.floor(hyR() * 3), des: 0.35, pt: 0, h: "", eq: 1, t0: "" }, o);
  C.d = hyBase(C.k, C.y);
  C.ps = Math.floor(hyR() * C.w.length);
  C.b = Math.round(54 + hyR() * 26 + HYS.r * 0.25);
  HYS.cur = C;
  hySv();
  hyPinta();
}
ACT["hycap"] = (v) => {
  const i = +v,
    c = HYCAP[i];
  if (!c || i > HYS.cap) return;
  if (HYS.cur && HYS.cur.cap == i) return hyPinta();
  hyAbre({ cap: i, k: c.k, y: c.y, w: c.w, s: c.s, co: c.co });
};
ACT["hylib"] = () =>
  hyOp(
    `${hyCab(rl("Encargos sin fin", "Endless commissions", "Commandes sans fin", "Encomendas sem fim"), bt("taller4", "", rl("Volver", "Back", "Retour", "Voltar")))}<p>${rl("¿A qué época abres la puerta?", "Which era do you open the door to?", "Sur quelle époque ouvres-tu la porte ?", "Para que época você abre a porta?")}</p>${["moda", "tec"].map((k) => `<h3>${k == "moda" ? rl("Taller de moda", "Fashion workshop", "Atelier de mode", "Oficina de moda") : rl("Taller de aparatos", "Device workshop", "Atelier d'appareils", "Oficina de aparelhos")}</h3><div class="chips">${[1720, 1800, 1860, 1900, 1930, 1960, 1990, 2025, 2080, 2160, 2250].map((y) => `<button class="ch" data-a="hynue" data-v="${k}|${y}">${y}</button>`).join("")}<button class="ch" data-a="hynue" data-v="${k}|0">${ic("dado")} ${rl("Sorpresa", "Surprise", "Surprise", "Surpresa")}</button></div>`).join("")}
<h3>Like Book</h3><p class="m">${rl("Los personajes de tus libros pueden entrar a pedir algo. En Like Book, exporta para Industry Art y tráelo aquí.", "Characters from your books can walk in and ask for something. In Like Book, export for Industry Art and bring the file here.", "Les personnages de tes livres peuvent entrer passer commande. Dans Like Book, exporte pour Industry Art et apporte le fichier ici.", "Os personagens dos seus livros podem entrar e pedir algo. No Like Book, exporte para Industry Art e traga o arquivo aqui.")}</p><label class="b hy-file">${ic("importar")} ${HYS.lb.length ? HYS.lb.length + " " + rl("personajes esperando", "characters waiting", "personnages en attente", "personagens esperando") : rl("Traer personajes", "Bring characters", "Apporter des personnages", "Trazer personagens")}<input type="file" accept=".json,application/json" onchange="hyTrae(this)"></label>`,
  );
function hyTrae(e) {
  const f = e.files && e.files[0];
  if (!f || f.size > 4e6) return;
  const r = new FileReader();
  r.onload = () => {
    let o = null;
    try {
      o = sgLimpia(JSON.parse(String(r.result)));
    } catch (x) {}
    const L = [];
    if (o && o.tipo == "paquete-industry-art" && Array.isArray(o.materiales))
      o.materiales.slice(0, 200).forEach((m) => m && Array.isArray(m.pers) && m.pers.slice(0, 10).forEach((p) => typeof p == "string" && p.trim() && L.push([p.trim().slice(0, 40), String(m.tit || "").slice(0, 60)])));
    if (!L.length) return toast(rl("Ese archivo no trae personajes", "That file has no characters", "Ce fichier n'a pas de personnages", "Esse arquivo não tem personagens"));
    HYS.lb = L.concat(HYS.lb).slice(0, 60);
    hySv();
    ACT["hylib"]();
  };
  r.readAsText(f);
}
const HYOF2 = [["mensajera en patineta", "scooter courier", "coursière en trottinette", "mensageira de patinete"], ["conductor de metro", "metro driver", "conducteur de métro", "condutor de metrô"], ["enfermera de turno cero", "graveyard-shift nurse", "infirmière de nuit", "enfermeira da madrugada"], ["ciclista que no frena", "cyclist who never brakes", "cycliste qui ne freine jamais", "ciclista que não freia"]];
ACT["hynue"] = (v) => {
  const [k, y0] = v.split("|"),
    y = +y0 ? +y0 + Math.floor(hyR() * 24) : 1700 + Math.floor(hyR() * 601),
    P = hyEl(HYPOR),
    W = k == "moda" ? HYWM : HYWT,
    w = P[k == "moda" ? 1 : 2].slice(),
    va = (x) => !w.includes(x) && !HYX.some((p) => (p[0] == x && w.includes(p[1])) || (p[1] == x && w.includes(p[0])));
  const s = hyEl(W.filter(va));
  w.push(s);
  const s2 = hyEl(W.filter(va)) || s;
  w.pop();
  w.push(s2);
  const C = { k, y, w, s, co: k == "tec" ? hyEl(Object.keys(HYF)) : "", po: HYPOR.indexOf(P), of: hyEl(y >= 1990 && hyR() < 0.4 ? HYOF2 : HYOF), no: hyEl(HYNO) };
  const Z = HYS.cli.filter((c) => c.y <= y);
  if (HYS.lb.length && hyR() < 0.5) {
    const L = hyEl(HYS.lb);
    C.no = L[0];
    C.lb = L[1];
  } else if (Z.length && hyR() < 0.4) {
    const c = hyEl(Z);
    C.vu = [c.no, c.y, c.t, c.p];
    if (y - c.y < 25) (C.no = c.no), (C.of = c.of);
  }
  hyAbre(C);
};
ACT["hydib"] = () => {
  if (HYS.cur && !HYS.cur.li) return toast(rl("Primero termina o deja el encargo que tienes", "Finish or drop your current commission first", "Termine ou abandonne d'abord ta commande", "Primeiro termine ou deixe a encomenda atual"));
  hyOp(`${hyCab(rl("Dibujar por gusto", "Just draw", "Dessiner pour le plaisir", "Desenhar por gosto"), bt("taller4", "", rl("Volver", "Back", "Retour", "Voltar")))}<div class="bts">${bt("hydi2", "moda", rl("Una prenda", "A garment", "Un vêtement", "Uma roupa"), "a")}</div><h3>${rl("Un aparato", "A device", "Un appareil", "Um aparelho")}</h3><div class="chips">${Object.keys(HYF).map((f) => `<button class="ch" data-a="hydi2" data-v="tec|${f}">${rtx(HYF[f])}</button>`).join("")}</div>`);
};
ACT["hydi2"] = (v) => {
  const [k, co] = v.split("|");
  hyAbre({ k, co: co || "", y: 2300, w: [], s: "", li: 1, fa: 1 });
};
ACT["hysigue"] = () => (HYS.cur ? hyPinta() : ACT["taller4"]());
ACT["hydeja"] = () => {
  const C = HYS.cur;
  if (!C) return ACT["taller4"]();
  if (C.li) {
    HYS.cur = null;
    hySv();
    return ACT["taller4"]();
  }
  hyOp(`${hyCab(rl("¿Dejar este encargo?", "Drop this commission?", "Abandonner cette commande ?", "Deixar esta encomenda?"))}<p>${rl("Pierdes 2 de fama y el diseño que llevas.", "You lose 2 fame and the design so far.", "Tu perds 2 de renommée et le dessin en cours.", "Você perde 2 de fama e o desenho atual.")}</p><div class="bts">${bt("hydej2", "", rl("Dejarlo", "Drop it", "Abandonner", "Deixar"))}${bt("hysigue", "", rl("Seguir", "Keep going", "Continuer", "Continuar"), "a")}</div>`);
};
ACT["hydej2"] = () => {
  if (HYS.cur && !HYS.cur.li) HYS.r = Math.max(0, HYS.r - 2);
  HYS.cur = null;
  hySv();
  ACT["taller4"]();
};
const hyPinta = () => {
  const C = HYS.cur;
  if (!C) return ACT["taller4"]();
  if (C.res) return hyResul();
  return [hyF0, hyF1, C.k == "moda" ? hyF2m : hyF2t, hyF3, C.dl == null && C.cap >= 0 ? hyDil : C.k == "moda" ? hyF4m : hyF4t][C.fa](C);
};
const hyDejar = () => bt("hydeja", "", rl("Dejar", "Drop", "Abandonner", "Deixar"));
const hyTit = (C) => (C.cap >= 0 ? esc(rtx(HYCAP[C.cap].n)) : C.li ? rl("Dibujar por gusto", "Just draw", "Dessiner pour le plaisir", "Desenhar por gosto") : esc(hyCli(C)));
ACT["hyva"] = (v) => {
  if (!HYS.cur) return;
  HYS.cur.fa = +v;
  hySv();
  hyPinta();
  const h = document.querySelector("#md .hoja");
  if (h) h.scrollTop = 0;
};

// ---------- 0 · Escuchar ----------
const hyPr = (C, n) => C.q === n || C.q2 === n;
function hyF0(C) {
  const c = HYCAP[C.cap],
    lin = (w, i) => `<li${hyPr(C, 1) && i == C.ps ? ' class="mas"' : ""}>${hyDes(w)}${hyPr(C, 1) && i == C.ps ? ` <b>· ${rl("lo que más importa", "matters most", "le plus important", "o que mais importa")}</b>` : ""}</li>`;
  let x = c ? rtx(c.x) : rtx(HYPOR[C.po][0]);
  let vu = "";
  if (C.lb) vu = rl("Salió de un libro tuyo: ", "Straight out of one of your books: ", "Tout droit sorti d'un de tes livres : ", "Saiu de um livro seu: ") + "«" + esc(C.lb) + "».";
  else if (C.vu)
    vu =
      C.y - C.vu[1] < 25
        ? rl("Ya estuvo aquí en ", "Was here before, in ", "Déjà passé ici en ", "Já esteve aqui em ") + C.vu[1] + ", " + rl("por ", "for ", "pour ", "por ") + "«" + esc(C.vu[2]) + "». " + (C.vu[3] >= 60 ? rl("Todavía lo usa.", "Still uses it.", "S'en sert toujours.", "Ainda usa.") : rl("No quedó contento, y aun así vuelve.", "Wasn't happy, and came back anyway.", "Déçu, mais de retour quand même.", "Não ficou satisfeito, e mesmo assim volta."))
        : rl("En su casa todavía hablan de ", "At home they still talk about ", "Chez eux, on parle encore de ", "Em casa ainda falam de ") + "«" + esc(C.vu[2]) + "», " + rl("que le hiciste a ", "which you made for ", "que tu as fait pour ", "que você fez para ") + esc(C.vu[0]) + rl(" en ", " in ", " en ", " em ") + C.vu[1] + ".";
  hyOp(`${hyCab(hyTit(C), hyDejar())}${hyPasos(C)}
<div class="hy-esc"><div class="hy-tapa">${vineta(c ? ["mano", "escritorio", "hojas", "puerta", "multitud", "imprenta", "ojo", "firma"][C.cap % 8] : "puerta", hyTin(C.y), 420 + C.cap * 7 + (C.po | 0))}<span class="rt-cab">${C.y}${c ? " · " + esc(rtx(c.l)) : ""}</span></div>
<div><p class="hy-quien"><b>${esc(hyCli(C))}</b></p><p class="hy-cu">${esc(x)}${vu ? " " + vu : ""}</p>
<h3>${C.k == "moda" ? rl("Quiere una prenda", "They want a garment", "Il faut un vêtement", "Quer uma roupa") : rl("Quiere un aparato ", "They want a device ", "Il faut un appareil ", "Quer um aparelho ") + rtx(HYF[C.co])}</h3><ul class="hy-w">${C.w.map(lin).join("")}${hyPr(C, 0) ? `<li class="mas">${hyDes(C.s)} <b>· ${rl("no lo iba a decir", "wasn't going to say so", "n'allait pas le dire", "não ia dizer")}</b></li>` : ""}</ul>
<p>${rl("Presupuesto", "Budget", "Budget", "Orçamento")}: ${hyD(C.b)}</p></div></div>
${C.q < 0 || (hyMe("silla") && C.q2 == null) ? `<h3>${C.q >= 0 ? rl("Se quedó un rato más: otra pregunta", "They stayed a while: one more question", "On reste encore un peu : une autre question", "Ficou mais um pouco: outra pergunta") : rl("Solo alcanzas a preguntar una cosa", "You only have time for one question", "Tu n'as le temps que d'une question", "Só dá tempo de uma pergunta")}</h3><div class="hy-ms">${HYQ.map((q, i) => i == C.q ? "" : `<button class="b hy-m" data-a="hyq" data-v="${i}"><span><b>${rtx(q[0])}</b><small>${rtx(q[1])}</small></span></button>`).join("")}</div>` : `<div class="bts">${bt("hyva", 1, rl("A la mesa de dibujo", "To the drawing table", "À la table à dessin", "Para a mesa de desenho"), "a")}</div>`}`);
}
ACT["hyq"] = (v) => {
  const C = HYS.cur;
  if (!C || C.fa || +v == C.q || (C.q >= 0 && (!hyMe("silla") || C.q2 != null))) return;
  if (C.q >= 0) C.q2 = +v;
  else C.q = +v;
  if (+v == 2) C.b = Math.round(C.b * 1.25);
  hySv();
  hyPinta();
};

// ---------- 1 · Diseñar ----------
function hySuma(C) {
  const r = {},
    mas = (w, n) => (r[w] = (r[w] || 0) + n),
    d = C.d;
  Object.keys(hyTab(C.k)).forEach((p) => {
    const o = hyOpc(C.k, p, d[p]);
    if (o) Object.keys(o[5]).forEach((w) => mas(w, o[5][w]));
  });
  if (C.k == "moda") {
    if (d.vu > 65) mas("lu", 1), mas("so", -1);
    if (d.vu < 30) mas("so", 1), mas("ec", 1);
    if (d.la > 70) mas("ab", 1);
    if (d.la < 35) mas("mo", 1);
    if (d.pa) mas("lu", 1), mas("so", -1);
    if (d.pa == 4) mas("me", 2);
  } else {
    if (d.ta < 35) mas("po", 1);
    if (d.ta > 68) mas("as", 1), mas("po", -1);
  }
  return r;
}
const hyCumple = (n) => hyCl(n / 3.5, -0.4, 1.15);
const hyCosto = (C) => {
  const b = Object.keys(hyTab(C.k)).reduce((t, p) => t + (hyOpc(C.k, p, C.d[p]) || [0, 0, 0, 0, 0])[4], 0),
    H = HYH.find((x) => x[0] == C.h);
  return b * (C.k == "moda" ? 1 + C.des * 0.5 : 1) * (H ? H[3] + (C.vi ? 0.2 : 0) : 1);
};
const hyCalor = (C) => hyCl((hyOpc("tec", "en", C.d.en)[6] | 0) + (/^(pantalla|tacto|voz)$/.test(C.d.int) ? 1 : 0) - (C.d.ta > 60 ? 1 : 0) - (/^(laton|aluminio|hierro|ceramica)$/.test(C.d.mt) ? 1 : 0), 0, 5);
let HYPE = "";
function hyF1(C) {
  const T = hyTab(C.k),
    L = Object.keys(T),
    ex = C.k == "moda" ? ["col"] : ["col"];
  if (!L.includes(HYPE) && HYPE != "col") HYPE = L[0];
  const o = HYPE != "col" ? hyOpc(C.k, HYPE, C.d[HYPE]) : null,
    co = hyCosto(C),
    des = (k, t, a, b) => `<label class="hy-ran"><span>${t}</span><small>${a}</small><input type="range" min="0" max="100" step="5" value="${C.d[k]}" oninput="hyRan('${k}',this.value)" aria-label="${t}"><small>${b}</small></label>`,
    pal = (k, t) => `<h3>${t}</h3><div class="hy-pal">${HYCOL.map((c, i) => `<button class="hy-co${C.d[k] == i ? " on" : ""}" data-a="hycol" data-v="${k}|${i}" style="background:${c}" aria-label="${rtx(HYCOLN[i])}" aria-pressed="${C.d[k] == i}" title="${rtx(HYCOLN[i])}"></button>`).join("")}</div>`;
  hyOp(`${hyCab(hyTit(C), hyDejar())}${C.li ? "" : hyPasos(C)}
<div class="hy-mesa"><div class="hy-lam" style="background:${VTIN[hyTin(C.y)].pa}" id="hylam">${hyVer(C)}</div><div class="hy-con">
${C.li ? "" : `<p class="hy-pide">${C.w.map((w, i) => (hyPr(C, 1) && i == C.ps ? "<b>" + hyDes(w) + "</b>" : hyDes(w))).join(" · ")}${hyPr(C, 0) ? " · <b>" + hyDes(C.s) + "</b>" : ""}</p>`}
<div class="hy-tb" role="tablist">${L.concat(ex).map((p) => `<button class="ch${HYPE == p ? " on" : ""}" role="tab" aria-selected="${HYPE == p}" data-a="hytab" data-v="${p}">${p == "col" ? (C.k == "moda" ? rl("Color y corte", "Colour and cut", "Couleur et coupe", "Cor e corte") : rl("Color y tamaño", "Colour and size", "Couleur et taille", "Cor e tamanho")) : rtx(T[p][0])}</button>`).join("")}</div>
${
  o
    ? `<div class="hy-op">${hyHay(C.k, HYPE, C.y).map((x) => `<button class="b hy-o${C.d[HYPE] == x[0] ? " on" : ""}" aria-pressed="${C.d[HYPE] == x[0]}" data-a="hypon" data-v="${HYPE}|${x[0]}"><b>${rtx(x[1])}</b>${C.li ? "" : `<small>${x[4]}</small>`}</button>`).join("")}</div><p class="hy-tg" aria-live="polite">${hyTags(o[5])}</p>`
    : `${pal("c1", rl("Color principal", "Main colour", "Couleur principale", "Cor principal"))}${pal("c2", rl("Color de detalle", "Accent colour", "Couleur de détail", "Cor de detalhe"))}${
        C.k == "moda"
          ? `<h3>${rl("Dibujo de la tela", "Fabric pattern", "Motif du tissu", "Estampa do tecido")}</h3><div class="chips">${HYPAT.map((p, i) => `<button class="ch${C.d.pa == i ? " on" : ""}" data-a="hypat" data-v="${i}">${rtx(p)}</button>`).join("")}</div>${C.d.pa == 4 ? hyPix(C) : ""}${des("la", rl("Largo", "Length", "Longueur", "Comprimento"), rl("corto", "short", "court", "curto"), rl("largo", "long", "long", "longo"))}${des("vu", rl("Vuelo", "Fullness", "Ampleur", "Volume"), rl("ceñido", "fitted", "ajusté", "justo"), rl("amplio", "full", "ample", "amplo"))}<div class="chips">${[rl("Cuerpo delgado", "Slim body", "Corps mince", "Corpo magro"), rl("Cuerpo medio", "Medium body", "Corps moyen", "Corpo médio"), rl("Cuerpo grande", "Large body", "Corps large", "Corpo grande")].map((t, i) => `<button class="ch${C.cu == i ? " on" : ""}" data-a="hycu" data-v="${i}">${t}</button>`).join("")}</div>`
          : des("ta", rl("Tamaño", "Size", "Taille", "Tamanho"), rl("pequeño", "small", "petit", "pequeno"), rl("grande", "large", "grand", "grande"))
      }`
}
<div class="hy-pie">${C.li ? "" : `<span id="hycos">${hyCuesta(C, co)}</span>`}${C.k == "tec" && !C.li ? `<span id="hycal">${hyTermo(C)}</span>` : ""}</div>
<div class="bts"><button class="b" data-a="hydado" data-v="">${ic("dado")} ${rl("Al azar", "Random", "Au hasard", "Ao acaso")}</button>${
    C.li
      ? bt("hyguar", "", rl("Guardar en el archivo", "Save to the archive", "Garder aux archives", "Guardar no arquivo"), "a")
      : `${C.op ? "" : bt("hyopi", "", rl("Pedir opinión", "Ask for an opinion", "Demander un avis", "Pedir opinião") + (hyMe("espejo") ? "" : " (−4)"))}${bt("hyva", 2, C.k == "moda" ? rl("Cortar la tela", "Cut the fabric", "Couper le tissu", "Cortar o tecido") : rl("Armar el circuito", "Build the circuit", "Monter le circuit", "Montar o circuito"), "a")}`
  }</div>${C.op ? hyOpinion(C) : ""}</div></div>`);
}
const hyCuesta = (C, co) => `${rl("Cuesta", "Cost", "Coût", "Custo")} ${hyD(co)} / ${hyD(C.b)}${co > C.b ? ` <b class="no">${rl("se pasa", "over budget", "trop cher", "passou")}</b>` : ""}`;
const hyTermo = (C) => {
  const h = hyCalor(C);
  return `${rl("Calor", "Heat", "Chaleur", "Calor")} <b class="hy-te" aria-label="${h}/5">${"●".repeat(h)}${"○".repeat(5 - h)}</b>${h > 3 ? ` <b class="no">${rl("se recalienta", "overheats", "surchauffe", "superaquece")}</b>` : ""}`;
};
const hyRepinta = () => {
  const C = HYS.cur,
    a = document.getElementById("hylam"),
    b = document.getElementById("hycal"),
    c = document.getElementById("hycos");
  if (a) a.innerHTML = hyVer(C);
  if (b) b.innerHTML = hyTermo(C);
  if (c) c.innerHTML = hyCuesta(C, hyCosto(C));
};
function hyRan(k, v) {
  if (!HYS.cur) return;
  HYS.cur.d[k] = +v;
  HYS.cur.op = 0;
  hySv();
  hyRepinta();
}
const hyCambia = (f) => (v) => {
  const C = HYS.cur;
  if (!C || C.fa != 1) return;
  f(C, v);
  C.cut = C.cir = null;
  C.op = 0;
  hySv();
  hyPinta();
};
ACT["hytab"] = (v) => {
  HYPE = v;
  hyPinta();
};
ACT["hypon"] = hyCambia((C, v) => {
  const [p, x] = v.split("|");
  if (hyHay(C.k, p, C.y).some((o) => o[0] == x)) C.d[p] = x;
});
ACT["hycol"] = hyCambia((C, v) => (C.d[v.split("|")[0]] = +v.split("|")[1]));
ACT["hypat"] = hyCambia((C, v) => {
  C.d.pa = +v;
  if (C.d.pa == 4) C.d.mi = HYS.mi;
});
ACT["hycu"] = hyCambia((C, v) => (C.cu = +v));
ACT["hydado"] = hyCambia((C) => {
  Object.keys(hyTab(C.k)).forEach((p) => (C.d[p] = hyEl(hyHay(C.k, p, C.y))[0]));
  C.d.c1 = Math.floor(hyR() * 12);
  C.d.c2 = (C.d.c1 + 1 + Math.floor(hyR() * 11)) % 12;
  C.d.pa = Math.floor(hyR() * 4);
  ["vu", "la", "ta"].forEach((k) => (C.d[k] = Math.round(hyR() * 20) * 5));
});
ACT["hyopi"] = () => {
  const C = HYS.cur;
  if (!C || C.op) return;
  if (!hyMe("espejo")) HYS.f -= 4;
  C.op = 1;
  hySv();
  hyPinta();
};
const hyVoz = (n) => (n > 0.85 ? rl("de sobra", "easily", "largement", "de sobra") : n > 0.5 ? rl("bien", "well", "bien", "bem") : n > 0.15 ? rl("a medias", "halfway", "à moitié", "pela metade") : rl("no", "no", "non", "não"));
const hyOpinion = (C) => {
  const s = hySuma(C);
  return `<div class="hy-opi" role="status"><b>${C.k == "moda" ? "Hebra" : "Chispa"}</b><ul class="hy-w">${C.w.map((w) => `<li>${hyDes(w)}: <b>${hyVoz(hyCumple(s[w] || 0))}</b></li>`).join("")}</ul></div>`;
};
// El patrón propio: 12 × 12, con dedo, ratón o teclado
const hyPix = () => `<div class="hy-pix" id="hypix" tabindex="0" role="application" aria-label="${rl("Tu patrón de 12 por 12: flechas para moverte, espacio para pintar", "Your 12 by 12 pattern: arrows to move, space to paint", "Ton motif 12 sur 12 : flèches pour bouger, espace pour peindre", "Sua estampa de 12 por 12: setas para mover, espaço para pintar")}">${HYS.mi.split("").map((x, i) => `<i data-p="${i}" class="${x == "1" ? "on" : ""}"></i>`).join("")}</div><div class="chips"><button class="ch" data-a="hypix" data-v="b">${rl("Borrar", "Clear", "Effacer", "Apagar")}</button><button class="ch" data-a="hypix" data-v="e">${rl("Espejo", "Mirror", "Miroir", "Espelho")}</button><button class="ch" data-a="hypix" data-v="i">${rl("Invertir", "Invert", "Inverser", "Inverter")}</button></div>`;
let HYPX = null,
  HYPC = 0;
function hyPunto(i, v) {
  if (HYS.mi[i] == v) return;
  HYS.mi = HYS.mi.slice(0, i) + v + HYS.mi.slice(i + 1);
  const e = document.querySelector(`#hypix [data-p="${i}"]`);
  if (e) e.classList.toggle("on", v == "1");
  if (HYS.cur) HYS.cur.d.mi = HYS.mi;
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target.closest && e.target.closest("#hypix i");
  if (!t) return;
  HYPX = HYS.mi[+t.dataset.p] == "1" ? "0" : "1";
  hyPunto(+t.dataset.p, HYPX);
});
document.addEventListener("pointermove", (e) => {
  if (HYPX == null) return;
  const t = document.elementFromPoint(e.clientX, e.clientY);
  if (t && t.dataset && t.dataset.p != null && t.closest("#hypix")) hyPunto(+t.dataset.p, HYPX);
});
["pointerup", "pointercancel"].forEach((n) =>
  document.addEventListener(n, () => {
    if (HYPX == null) return;
    HYPX = null;
    hySv();
    hyRepinta();
  }),
);
ACT["hypix"] = (v) => {
  const f = Array.from({ length: 12 }, (_, i) => HYS.mi.slice(i * 12, i * 12 + 12));
  HYS.mi = v == "b" ? "0".repeat(144) : v == "i" ? HYS.mi.replace(/./g, (x) => (x == "1" ? "0" : "1")) : f.map((r) => r.slice(0, 6) + r.slice(0, 6).split("").reverse().join("")).join("");
  if (HYS.cur) HYS.cur.d.mi = HYS.mi;
  hySv();
  hyPinta();
};
// Flechas dentro de las rejillas (tela, circuito y patrón)
document.addEventListener(
  "keydown",
  (e) => {
    const g = e.target.closest && e.target.closest(".hy-rej,#hypix"),
      m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!g) return;
    if (g.id == "hypix") {
      if (m) HYPC = ((HYPC % 12) + m[0] + 12) % 12 + 12 * ((((HYPC / 12) | 0) + m[1] + 12) % 12);
      else if (e.key == " " || e.key == "Enter") {
        hyPunto(HYPC, HYS.mi[HYPC] == "1" ? "0" : "1");
        hySv();
        hyRepinta();
      } else return;
      e.preventDefault();
      e.stopPropagation();
      g.querySelectorAll("i").forEach((x, i) => x.classList.toggle("cu", i == HYPC));
      return;
    }
    if (!m) {
      if (/^[rR]$/.test(e.key) && HYS.cur && HYS.cur.cut) ACT["hyrot"]();
      return;
    }
    const L = [...g.querySelectorAll("button")],
      w = +g.dataset.w,
      i = L.indexOf(e.target),
      x = (i % w) + m[0],
      y = ((i / w) | 0) + m[1],
      b = x >= 0 && x < w ? L[y * w + x] : null;
    if (b) b.focus();
    e.preventDefault();
    e.stopPropagation();
  },
  true,
);

// ---------- 2 · Cortar: acomodar las piezas del molde gastando poca tela ----------
const HYPZ = { t: "11/11/11", tc: "101/111/111", ml: "11/11/10", mc: "11", mg: "11/11", ma: "10/11/11", fa: "0110/1111/1111", pa: "11/11/10/10", cz: "11/11", fp: "110/111/111", le: "1/1/1/1", bo: "1", ci: "111", cp: "111/111", pe: "11/11" };
const hyFor = (k, r) => {
  let M = HYPZ[k].split("/").map((x) => x.split("").map(Number));
  for (let i = 0; i < (r & 3); i++) M = M[0].map((_, x) => M.map((f) => f[x]).reverse());
  const L = [];
  M.forEach((f, y) => f.forEach((v, x) => v && L.push([x, y])));
  return L;
};
function hyMolde(d) {
  const L = d.cu == "capa" ? ["fa", "cp", "t"] : d.cu == "tunica" ? ["tc", "tc", "cp"] : ["t", "tc"],
    m = { larga: "ml", corta: "mc", globo: "mg", campana: "ma" }[d.ma];
  if (m && d.cu != "chaleco" && d.cu != "corse") L.push(m, m);
  const b = { falda: "fa", pantalon: "pa", calzon: "cz", overol: "pa", falpan: "fp", malla: "le" }[d.ba];
  L.push(b, b);
  if (d.ba == "overol") L.push("pe");
  if (d.ad == "bolsillos") L.push("bo", "bo");
  if (d.ad == "cinta") L.push("ci");
  if (d.cu == "chaqueta") L.push("ci");
  return L;
}
const hyCabe = (G, F, x, y) => F.every(([a, b]) => x + a >= 0 && x + a < HYC0 && y + b >= 0 && y + b < HYR0 && !G[(y + b) * HYC0 + x + a]);
function hyAcomoda(P) {
  // El corte del taller: prueba varios órdenes y se queda con el más corto
  const ar = (k) => hyFor(k, 0).length,
    R = vRnd(P.length * 91 + ar(P[0]));
  let mejor = null;
  for (let t = 0; t < 40; t++) {
    const O = P.map((k, i) => [i, ar(k) + (t ? R() * 5 : 0)]).sort((a, b) => b[1] - a[1]),
      G = [],
      Q = [];
    let al = 0,
      ok = true;
    for (const [i] of O) {
      let m = null;
      for (let r = 0; r < 4; r++) {
        const F = hyFor(P[i], r),
          h = Math.max(...F.map((c) => c[1])) + 1;
        for (let y = 0; y < HYR0 && (!m || y + h <= m[0]); y++) for (let x = 0; x < HYC0; x++) if (hyCabe(G, F, x, y) && (!m || y + h < m[0] || (y + h == m[0] && x < m[1]))) m = [y + h, x, y, r];
      }
      if (!m) {
        ok = false;
        break;
      }
      hyFor(P[i], m[3]).forEach(([a, b]) => (G[(m[2] + b) * HYC0 + m[1] + a] = i + 1));
      Q[i] = [m[1], m[2], m[3]];
      al = Math.max(al, m[0]);
    }
    if (ok && (!mejor || al < mejor.al)) mejor = { al, Q };
  }
  return mejor;
}
const hyCorte = (X) => {
  const G = [];
  let al = 0,
    n = 0,
    ar = 0;
  X.p.forEach((k, i) => {
    const q = X.q[i];
    if (!q) return;
    n++;
    hyFor(k, q[2]).forEach(([a, b]) => {
      G[(q[1] + b) * HYC0 + q[0] + a] = i + 1;
      al = Math.max(al, q[1] + b + 1);
      ar++;
    });
  });
  return { G, al, n, us: al ? ar / (al * HYC0) : 0 };
};
const hyPieza = (k, r) => {
  const F = hyFor(k, r),
    w = Math.max(...F.map((c) => c[0])) + 1,
    h = Math.max(...F.map((c) => c[1])) + 1;
  return `<svg viewBox="0 0 ${w} ${h}" style="width:${w * 11}px;height:${h * 11}px" aria-hidden="true">${F.map((c) => `<rect x="${c[0]}" y="${c[1]}" width="1.03" height="1.03"/>`).join("")}</svg>`;
};
function hyF2m(C) {
  if (!C.cut) {
    const p = hyMolde(C.d);
    C.cut = { p, q: p.map(() => null), s: 0, r: 0 };
    hySv();
  }
  const X = C.cut,
    T = hyCorte(X),
    fin = T.n == X.p.length;
  hyOp(`${hyCab(hyTit(C), hyDejar())}${hyPasos(C)}<p>${rl("Acomoda las piezas del molde en la tela. Mientras menos filas uses, menos botas y menos pagas.", "Fit the pattern pieces on the cloth. The fewer rows you use, the less you waste and pay.", "Place les pièces du patron sur le tissu. Moins tu utilises de rangs, moins tu gaspilles et moins tu paies.", "Encaixe as peças do molde no tecido. Quanto menos fileiras usar, menos joga fora e menos paga.")}</p>
<div class="hy-tll"><div class="hy-rej hy-tela" data-w="${HYC0}" style="--w:${HYC0};--tc:${HYCOL[C.d.c1]}" role="group" aria-label="${rl("Tela", "Cloth", "Tissu", "Tecido")}">${Array.from({ length: HYC0 * HYR0 }, (_, i) => {
    const g = T.G[i],
      x = i % HYC0,
      v = [(!g && 0) || (g && T.G[i - HYC0] != g ? "u" : ""), g && (x == 0 || T.G[i - 1] != g) ? "l" : "", g && (x == HYC0 - 1 || T.G[i + 1] != g) ? "r" : "", g && T.G[i + HYC0] != g ? "d" : ""].filter(Boolean).join(" ");
    return `<button data-a="hycel" data-v="${i}" class="${g ? "pz " + v : i >= T.al * HYC0 ? "lib" : "sob"}" aria-label="${((i / HYC0) | 0) + 1}, ${x + 1}${g ? ", " + rl("pieza ", "piece ", "pièce ", "peça ") + g : ""}"${i ? ' tabindex="-1"' : ""}></button>`;
  }).join("")}</div>
<div class="hy-lado"><div class="hy-ban">${X.p.map((k, i) => (X.q[i] ? "" : `<button class="b hy-pz${X.s == i ? " on" : ""}" aria-pressed="${X.s == i}" aria-label="${rl("Pieza", "Piece", "Pièce", "Peça")} ${i + 1}" data-a="hypie" data-v="${i}">${hyPieza(k, X.s == i ? X.r : 0)}</button>`)).join("")}</div>
<p>${rl("Aprovechas", "You use", "Tu utilises", "Você aproveita")} <b>${Math.round(T.us * 100)} %</b> ${rl("de la tela cortada", "of the cut cloth", "du tissu coupé", "do tecido cortado")}</p>
<div class="bts">${fin ? "" : bt("hyrot", "", rl("Girar pieza", "Rotate piece", "Tourner la pièce", "Girar peça"))}${T.n ? bt("hylim", "", rl("Empezar de nuevo", "Start over", "Recommencer", "Começar de novo")) : ""}${fin ? "" : bt("hyaut", "", rl("Que corte el taller", "Let the workshop cut", "Laisser l'atelier couper", "Deixar a oficina cortar"))}${fin ? bt("hycor", "", rl("¡Tijera!", "Cut!", "Ciseaux !", "Tesoura!"), "a") : ""}</div></div></div>`);
}
const hyCut = (f) => (v) => {
  const C = HYS.cur;
  if (!C || !C.cut || C.fa != 2) return;
  f(C.cut, v, C);
  hySv();
  hyPinta();
};
const hyProx = (X) => {
  X.s = X.q.findIndex((q) => !q);
  X.r = 0;
};
ACT["hypie"] = hyCut((X, v) => {
  if (X.s == +v) X.r = (X.r + 1) & 3;
  else (X.s = +v), (X.r = 0);
});
ACT["hyrot"] = hyCut((X) => (X.r = (X.r + 1) & 3));
ACT["hylim"] = hyCut((X) => {
  X.q = X.p.map(() => null);
  X.au = 0;
  hyProx(X);
});
ACT["hycel"] = hyCut((X, v) => {
  const T = hyCorte(X),
    i = +v,
    g = T.G[i];
  if (g) {
    X.s = g - 1;
    X.r = X.q[g - 1][2];
    X.q[g - 1] = null;
    X.au = 0;
    return;
  }
  if (X.s < 0) return;
  const F = hyFor(X.p[X.s], X.r),
    x = i % HYC0,
    y = (i / HYC0) | 0;
  // Donde toques queda alguna parte de la pieza: primero la esquina, luego cualquier otra que quepa
  const c = [[0, 0]].concat(F).find(([a, b]) => hyCabe(T.G, F, x - a, y - b));
  if (!c) return toast(rl("Ahí no cabe: gírala o prueba otro lugar", "It doesn't fit there: rotate it or try elsewhere", "Ça ne rentre pas : tourne-la ou essaie ailleurs", "Aí não cabe: gire ou tente outro lugar"));
  X.q[X.s] = [x - c[0], y - c[1], X.r];
  hyProx(X);
  sonar("ok");
});
ACT["hyaut"] = hyCut((X) => {
  const m = hyAcomoda(X.p);
  if (m) (X.q = m.Q), (X.au = 1), (X.s = -1);
});
ACT["hycor"] = hyCut((X, v, C) => {
  const T = hyCorte(X);
  if (T.n < X.p.length) return;
  C.des = 1 - T.us;
  // Hacerlo a mano vale más que dejarlo al taller con el mismo resultado
  C.pt = Math.round(hyCl(((T.us - 0.45) / 0.4) * 14, 2, 14) - (X.au && !hyMe("aprendiz") ? 3 : 0));
  C.fa = 3;
  sonar("hito");
});

// ---------- 2 · Conectar: girar los caminos hasta que la energía llegue a todo ----------
const HYDI = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
const hyGira = (m, r) => {
  for (let i = 0; i < (r & 3); i++) m = ((m << 1) & 15) | (m >> 3);
  return m;
};
function hyCircuito(C) {
  const n = C.cap >= 0 && C.cap < 9 ? 5 : 6,
    R = vRnd(Math.floor(hyR() * 1e6) + 3),
    M = Array(n * n).fill(0),
    pa = Array(n * n).fill(-1),
    ori = Math.floor(n / 2) * n,
    vis = new Set([ori]),
    pila = [ori];
  while (pila.length) {
    const i = pila[pila.length - 1],
      L = HYDI.map((d) => [(i % n) + d[0], ((i / n) | 0) + d[1], d]).filter(([x, y]) => x >= 0 && y >= 0 && x < n && y < n && !vis.has(y * n + x));
    if (!L.length) {
      pila.pop();
      continue;
    }
    const [x, y, d] = L[Math.floor(R() * L.length)],
      j = y * n + x;
    M[i] |= d[2];
    M[j] |= d[3];
    pa[j] = i;
    vis.add(j);
    pila.push(j);
  }
  // Los destinos quedan lejos de la fuente; lo que no lleva a ninguno se quita
  const fin = [n - 1, n * n - 1, Math.floor(n / 2) * n + n - 1].concat(C.d.ex != "nada" ? [n - 3] : []),
    uso = new Set();
  fin.forEach((t) => {
    for (let i = t; i >= 0 && !uso.has(i); i = pa[i]) uso.add(i);
  });
  for (let i = 0; i < n * n; i++) {
    if (!uso.has(i)) {
      M[i] = 0;
      continue;
    }
    HYDI.forEach((d) => {
      const j = i + d[0] + d[1] * n;
      if (M[i] & d[2] && !uso.has(j)) M[i] &= ~d[2];
    });
  }
  const g = M.map((m) => (m ? Math.floor(R() * 4) : 0));
  let min = 0;
  M.forEach((m, i) => {
    if (!m) return;
    let k = 0;
    while (hyGira(m, g[i] + k) != m) k++;
    min += k;
  });
  return { n, M, g, fin, ori, mv: 0, min };
}
const hyLuz = (X) => {
  const on = new Set([X.ori]),
    P = [X.ori],
    m = (i) => hyGira(X.M[i], X.g[i]);
  while (P.length) {
    const i = P.pop();
    HYDI.forEach((d) => {
      const x = (i % X.n) + d[0],
        y = ((i / X.n) | 0) + d[1],
        j = y * X.n + x;
      if (x < 0 || y < 0 || x >= X.n || y >= X.n || on.has(j)) return;
      if (m(i) & d[2] && m(j) & d[3]) on.add(j), P.push(j);
    });
  }
  return on;
};
function hyF2t(C) {
  if (!C.cir) {
    C.cir = hyCircuito(C);
    hySv();
  }
  const X = C.cir,
    on = hyLuz(X),
    ll = X.fin.filter((i) => on.has(i)).length,
    ok = ll == X.fin.length,
    ico = ["♥", "◉", "✦", "⬡"],
    nom = [rtx(HYF[C.co]), rtx(hyOpc("tec", "int", C.d.int)[1]), rl("aviso", "signal", "témoin", "aviso"), rtx(hyOpc("tec", "ex", C.d.ex)[1])];
  hyOp(`${hyCab(hyTit(C), hyDejar())}${hyPasos(C)}<p>${rl("Toca los cables para girarlos. La energía sale de la izquierda y tiene que llegar a todo.", "Tap the wires to turn them. Power starts on the left and must reach everything.", "Touche les fils pour les tourner. L'énergie part de la gauche et doit tout atteindre.", "Toque nos fios para girá-los. A energia sai da esquerda e tem que chegar a tudo.")}</p>
<div class="hy-tll"><div class="hy-rej hy-cir" data-w="${X.n}" style="--w:${X.n}" role="group" aria-label="${rl("Circuito", "Circuit", "Circuit", "Circuito")}">${X.M.map((m0, i) => {
    const m = hyGira(m0, X.g[i]),
      t = X.fin.indexOf(i),
      L = HYDI.filter((d) => m & d[2]).map((d) => `M20 20L${20 + d[0] * 20} ${20 + d[1] * 20}`).join("");
    return `<button data-a="hygir" data-v="${i}" class="${on.has(i) ? "on" : ""}${t >= 0 ? " fin" : i == X.ori ? " ori" : ""}"${m0 ? "" : " disabled"} aria-label="${((i / X.n) | 0) + 1}, ${(i % X.n) + 1}${t >= 0 ? ", " + esc(nom[t]) : i == X.ori ? ", " + rl("energía", "power", "énergie", "energia") : ""}${on.has(i) ? ", " + rl("con energía", "powered", "alimenté", "com energia") : ""}"${i ? ' tabindex="-1"' : ""}><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${L}"/>${t >= 0 ? `<circle cx="20" cy="20" r="11"/><text x="20" y="25" text-anchor="middle">${ico[t]}</text>` : i == X.ori ? '<circle cx="20" cy="20" r="11"/><path class="ry" d="M22 11l-7 10h5l-2 8 8-11h-5z"/>' : m0 ? '<circle cx="20" cy="20" r="3.500"/>' : ""}</svg></button>`;
  }).join("")}</div><div class="hy-lado"><ul class="hy-w">${X.fin.map((f, i) => `<li class="${on.has(f) ? "mas" : ""}">${ico[i]} ${esc(nom[i])}</li>`).join("")}</ul><p aria-live="polite"><b>${ll}/${X.fin.length}</b> · ${X.mv} ${rl("giros", "turns", "tours", "giros")}</p><div class="bts">${ok ? bt("hycon", "", rl("Cerrar la tapa", "Close the lid", "Fermer le capot", "Fechar a tampa"), "a") : bt("hyauc", "", rl("Que lo arme el taller", "Let the workshop wire it", "Laisser l'atelier câbler", "Deixar a oficina montar"))}</div></div></div>`);
}
const hyCir = (f) => (v) => {
  const C = HYS.cur;
  if (!C || !C.cir || C.fa != 2) return;
  f(C.cir, v, C);
  hySv();
  hyPinta();
};
ACT["hygir"] = hyCir((X, v) => {
  if (!X.M[+v]) return;
  X.g[+v] = (X.g[+v] + 1) & 3;
  X.mv++;
  if (X.fin.every((i) => hyLuz(X).has(i))) sonar("hito");
});
ACT["hyauc"] = hyCir((X) => {
  X.g = X.g.map(() => 0);
  X.au = 1;
});
ACT["hycon"] = hyCir((X, v, C) => {
  const on = hyLuz(X);
  if (!X.fin.every((i) => on.has(i))) return;
  C.pt = X.au ? (hyMe("aprendiz") ? 12 : 6) : Math.round(hyCl(14 - Math.max(0, X.mv - X.min) * 0.25, 8, 14));
  C.fa = 3;
  sonar("ok");
});

// ---------- 3 · ¿Quién lo hace? ----------
function hyF3(C) {
  const H = HYH.filter((h) => h[8] <= C.y);
  if (!C.h) C.h = "manos";
  if (!C.t0) C.t0 = hyNombre(C);
  hyOp(`${hyCab(hyTit(C), hyDejar())}${hyPasos(C)}<div class="hy-mesa"><div class="hy-lam" style="background:${VTIN[hyTin(C.y)].pa}">${hyVer(C)}</div><div class="hy-con"><h3>${rl("¿Quién lo hace?", "Who makes it?", "Qui le fabrique ?", "Quem faz?")}</h3><div class="hy-ms">${H.map((h) => {
    const c = hyCosto(Object.assign({}, C, { h: h[0], vi: 0 }));
    return `<button class="b hy-m${C.h == h[0] ? " on" : ""}" aria-pressed="${C.h == h[0]}" data-a="hyqui" data-v="${h[0]}"><span><b>${rtx(h[1])} · ${hyD(c)}</b><small>${rtx(h[2])}</small></span></button>`;
  }).join("")}</div>${C.h == "lejos" ? `<div class="chips"><button class="ch${C.vi ? " on" : ""}" aria-pressed="${!!C.vi}" data-a="hyvis" data-v="">${rl("Ir a conocerla y pagar mejor", "Visit it and pay better", "Aller la voir et mieux payer", "Ir conhecer e pagar melhor")}</button></div>` : ""}
<h3>${rl("¿Qué dice la etiqueta?", "What does the label say?", "Que dit l'étiquette ?", "O que diz a etiqueta?")}</h3><div class="chips">${[rl("Tu firma", "Your signature", "Ta signature", "Sua assinatura"), rl("Los nombres de todos", "Everyone's names", "Les noms de tous", "Os nomes de todos"), rl("Nada", "Nothing", "Rien", "Nada")].map((t, i) => `<button class="ch${C.eq == i ? " on" : ""}" aria-pressed="${C.eq == i}" data-a="hyetq" data-v="${i}">${t}</button>`).join("")}</div>
<label class="hy-nom"><span>${rl("Ponle nombre", "Name it", "Donne-lui un nom", "Dê um nome")}</span><input type="text" maxlength="40" value="${esc(C.t0 || hyNombre(C))}" oninput="hyNom(this.value)"></label>
<div class="bts">${bt("hyhace", "", rl("Hacerlo", "Make it", "Fabriquer", "Fazer"), "a")}</div></div></div>`);
}
const HYNP = { moda: [["El abrigo de nadie", "Nobody's Coat", "Le manteau de personne", "O casaco de ninguém"], ["Domingo", "Sunday", "Dimanche", "Domingo"], ["Costura abierta", "Open Seam", "Couture ouverte", "Costura aberta"], ["Marea", "Tide", "Marée", "Maré"], ["Segunda piel", "Second Skin", "Seconde peau", "Segunda pele"], ["Carta sin enviar", "Unsent Letter", "Lettre jamais envoyée", "Carta não enviada"], ["Pájaro en la manga", "Bird up the Sleeve", "Oiseau dans la manche", "Pássaro na manga"], ["Lo que queda", "What Remains", "Ce qui reste", "O que resta"]], tec: [["Luciérnaga", "Firefly", "Luciole", "Vaga-lume"], ["Oído amigo", "Friendly Ear", "Oreille amie", "Ouvido amigo"], ["Insomnio", "Insomnia", "Insomnie", "Insônia"], ["Segunda memoria", "Second Memory", "Seconde mémoire", "Segunda memória"], ["Grillo", "Cricket", "Grillon", "Grilo"], ["Ventana chica", "Small Window", "Petite fenêtre", "Janelinha"], ["Pulso", "Pulse", "Pouls", "Pulso"], ["Mil tornillos", "A Thousand Screws", "Mille vis", "Mil parafusos"]] };
HYNP.moda.push(["Agujero de polilla", "Moth Hole", "Trou de mite", "Furo de traça"], ["Tercer botón", "Third Button", "Troisième bouton", "Terceiro botão"], ["La espera", "The Wait", "L'attente", "A espera"], ["Viento del norte", "North Wind", "Vent du nord", "Vento do norte"], ["Mi tía en verano", "My Aunt in Summer", "Ma tante en été", "Minha tia no verão"], ["Dobladillo", "Hem", "Ourlet", "Bainha"], ["Casi azul", "Almost Blue", "Presque bleu", "Quase azul"], ["Traje para volver", "Outfit for Coming Back", "Tenue pour revenir", "Roupa para voltar"], ["Once alfileres", "Eleven Pins", "Onze épingles", "Onze alfinetes"], ["Sombra propia", "A Shadow of One's Own", "Une ombre à soi", "Sombra própria"], ["Nudo flojo", "Loose Knot", "Nœud lâche", "Nó frouxo"], ["Madrugada", "Small Hours", "Petit matin", "Madrugada"]);
HYNP.tec.push(["Tortuga", "Tortoise", "Tortue", "Tartaruga"], ["Vecino", "Neighbour", "Voisin", "Vizinho"], ["La que avisa", "The One That Warns You", "Celle qui prévient", "A que avisa"], ["Cuchara eléctrica", "Electric Spoon", "Cuillère électrique", "Colher elétrica"], ["Paciencia", "Patience", "Patience", "Paciência"], ["Bigote de gato", "Cat's Whisker", "Moustache de chat", "Bigode de gato"], ["Hormiguero", "Anthill", "Fourmilière", "Formigueiro"], ["Tía Lámpara", "Auntie Lamp", "Tante Lampe", "Tia Lâmpada"], ["Silbido", "Whistle", "Sifflement", "Assobio"], ["Bolsillo con luz", "Pocket with a Light", "Poche lumineuse", "Bolso com luz"], ["No me sueltes", "Don't Let Go", "Ne me lâche pas", "Não me solte"], ["Domador de ruidos", "Noise Tamer", "Dompteur de bruits", "Domador de ruídos"]);
const hyNombre = (C) => {
  const L = HYNP[C.k],
    U = HYS.arch.slice(0, 19).map((a) => a.t),
    k = C.y + C.ps * 3 + HYS.n * 7;
  for (let i = 0; i < L.length; i++) if (!U.includes(rtx(L[(k + i) % L.length]))) return rtx(L[(k + i) % L.length]);
  return rtx(L[k % L.length]);
};
function hyNom(v) {
  if (HYS.cur) HYS.cur.t0 = sgTxt(v, 40);
}
const hyF3a = (f) => (v) => {
  const C = HYS.cur;
  if (!C || C.fa != 3) return;
  f(C, v);
  hySv();
  hyPinta();
};
ACT["hyqui"] = hyF3a((C, v) => {
  C.h = v;
  if (v != "lejos") C.vi = 0;
});
ACT["hyvis"] = hyF3a((C) => (C.vi = C.vi ? 0 : 1));
ACT["hyetq"] = hyF3a((C, v) => (C.eq = +v));
ACT["hyhace"] = hyF3a((C) => {
  C.t0 = (C.t0 || "").trim() || hyNombre(C);
  C.fa = 4;
  C.mu = { i: 0, p: [] };
});
// El momento difícil de la historia, justo antes de mostrarlo
function hyDil(C) {
  const c = HYCAP[C.cap];
  hyOp(`${hyCab(hyTit(C))}<div class="hy-tapa">${vineta(["ojo", "duelo", "tormenta", "archivo"][C.cap % 4], hyTin(C.y), 900 + C.cap)}</div><p class="hy-cu hy-gr">${esc(rtx(c.d))}</p><div class="hy-ms">${["a", "b"].map((k, i) => `<button class="b hy-m" data-a="hydil" data-v="${i}"><span><b>${esc(rtx(c[k]))}</b></span></button>`).join("")}</div>`);
}
ACT["hydil"] = (v) => {
  const C = HYS.cur;
  if (!C || C.fa != 4 || C.dl != null || C.cap < 0) return;
  C.dl = +v ? 1 : 0;
  hySv();
  hyPinta();
};

// ---------- 4 · Mostrarlo: la pasarela ----------
const hyCalma = () => HYS.cal || ptaRM() || document.documentElement.classList.contains("quieto");
const HYPOS = [["Quieta", "Still", "Immobile", "Parada"], ["Mano en la cintura", "Hand on hip", "Main sur la hanche", "Mão na cintura"], ["Brazos al aire", "Arms up", "Bras en l'air", "Braços para o alto"], ["De perfil", "In profile", "De profil", "De perfil"]];
// Qué deseo cuenta mejor cada pose
const HYPQ = { so: 0, du: 0, me: 1, ab: 3, mo: 2, lu: 1, ec: 0, li: 2 };
const hyFon = () => ({ calle: "tormenta", teatro: "teatro", azotea: "azotea", mar: "mar", cosmos: "espacio" })[HYS.us.fon] || "multitud";
function hyF4m(C) {
  const M = C.mu,
    cal = hyCalma(),
    n = cal ? C.w.length : 4;
  if (M.i >= n) return hyCierra(C);
  const w = C.w[M.i];
  hyOp(`${hyCab(hyTit(C))}${hyPasos(C)}<div class="hy-pas2">${vineta(hyFon(), hyTin(C.y), 700 + (C.y % 50))}<div class="hy-mod">${hyVer(C, { pose: M.ps != null ? M.ps : cal ? 0 : M.i })}</div></div>
${
  cal
    ? `<p><b>${M.i + 1}/${n}</b> · ${rl("¿Con qué pose se nota que cumple esto?", "Which pose shows it does this?", "Quelle pose montre que c'est réussi ?", "Que pose mostra que cumpre isto?")} <b>${hyDes(w)}</b></p><div class="chips">${HYPOS.map((p, i) => `<button class="ch" data-a="hypose" data-v="${i}">${rtx(p)}</button>`).join("")}</div>`
    : `<p><b>${M.i + 1}/4</b> · ${rl("Dispara el flash cuando la marca pase por el centro.", "Fire the flash as the marker crosses the centre.", "Déclenche le flash quand le repère passe au centre.", "Dispare o flash quando a marca passar pelo centro.")}</p><div class="hy-bar" id="hybar"><b></b><i style="animation-duration:${(1.5 - M.i * 0.17).toFixed(2)}s"></i></div><div class="bts"><button class="b a hy-fl" data-a="hyfla" data-v="">${ic("cine")} Flash</button>${bt("hycalm", "", rl("Sin prisa", "No rush", "Sans se presser", "Sem pressa"))}</div>`
}<p class="hy-res" aria-live="polite">${M.p.map((x) => (x > 0.8 ? "★" : x > 0.45 ? "✓" : "·")).join(" ")}</p>`);
}
ACT["hycalm"] = () => {
  HYS.cal = 1;
  if (HYS.cur && HYS.cur.mu) HYS.cur.mu = { i: 0, p: [] };
  hySv();
  hyPinta();
};
const hyFoto = (x) => {
  const C = HYS.cur;
  C.mu.p.push(x);
  C.mu.i++;
  sonar(x > 0.8 ? "hito" : "ok");
  hySv();
  hyPinta();
};
ACT["hyfla"] = () => {
  const b = document.getElementById("hybar"),
    C = HYS.cur;
  if (!b || !C || C.fa != 4) return;
  const R = b.getBoundingClientRect(),
    r = b.querySelector("i").getBoundingClientRect(),
    d = Math.abs((r.left + r.width / 2 - R.left) / R.width - 0.5);
  hyFoto(d < (hyMe("banco") ? 0.1 : 0.07) ? 1 : d < 0.17 ? 0.7 : d < 0.3 ? 0.4 : 0.15);
};
ACT["hypose"] = (v) => {
  const C = HYS.cur;
  if (!C || C.fa != 4 || C.k != "moda" || !C.mu || C.mu.i >= C.w.length) return;
  C.mu.ps = +v;
  hyFoto(HYPQ[C.w[C.mu.i]] == +v ? 1 : hyMe("banco") ? 0.6 : 0.45);
};

// ---------- 4 · Mostrarlo: las pruebas y la presentación ----------
const HYPR = [
  [["Que se caiga de la mesa", "Knock it off the table", "Le faire tomber de la table", "Deixar cair da mesa"], (s) => 0.5 + (s.du || 0) * 0.08, ["Se le aflojó algo por dentro.", "Something came loose inside.", "Quelque chose s'est desserré.", "Algo se soltou por dentro."]],
  [["Dejarlo prendido toda la noche", "Leave it on all night", "Le laisser allumé toute la nuit", "Deixar ligado a noite toda"], (s, C) => 0.98 - Math.max(0, hyCalor(C) - 1) * 0.17, ["Amaneció caliente y oliendo raro.", "By morning it was hot and smelled odd.", "Au matin, il était brûlant et sentait bizarre.", "Amanheceu quente e com cheiro estranho."]],
  [["Dárselo a alguien sin explicarle nada", "Hand it over without explaining", "Le donner sans rien expliquer", "Entregar sem explicar nada"], (s) => 0.45 + (s.fa || 0) * 0.09, ["Lo miró al revés y lo devolvió.", "They held it upside down and gave it back.", "On l'a tenu à l'envers, puis rendu.", "Olhou de cabeça para baixo e devolveu."]],
];
const HYPG = [
  [["¿Y esto cuánto dura?", "How long will it last?", "Et ça dure combien de temps ?", "E isso dura quanto?"], "du"],
  [["¿Y lo puede usar mi abuela?", "Could my grandmother use it?", "Ma grand-mère peut s'en servir ?", "Minha avó consegue usar?"], "fa"],
  [["¿Y qué pasa cuando se dañe?", "What happens when it breaks?", "Et quand il tombera en panne ?", "E quando quebrar?"], "re"],
  [["¿De verdad hacía falta?", "Did we really need this?", "En avait-on vraiment besoin ?", "Precisava mesmo?"], "as"],
];
function hyF4t(C) {
  const M = C.mu,
    s = hySuma(C);
  if (M.i < 3) {
    const P = HYPR[M.i],
      q = hyCl(P[1](s, C) + C.pt * 0.008 + (hyMe("banco") ? 0.12 : 0), 0.1, 0.97);
    return hyOp(`${hyCab(hyTit(C))}${hyPasos(C)}<div class="hy-mesa"><div class="hy-lam" style="background:${VTIN[hyTin(C.y)].pa}">${hyVer(C, { on: M.fl == null })}</div><div class="hy-con"><h3>${rl("Prueba", "Test", "Essai", "Teste")} ${M.i + 1}/3</h3>${M.fl != null ? `<p class="hy-cu">${rtx(P[2])}</p><div class="hy-ms"><button class="b hy-m a" data-a="hyarr" data-v="1"><span><b>${rl("Arreglarlo", "Fix it", "Le réparer", "Consertar")} · ${hyD(8)}</b></span></button><button class="b hy-m" data-a="hyarr" data-v="0"><span><b>${rl("Callarlo y seguir", "Say nothing and move on", "Se taire et continuer", "Calar e seguir")}</b><small>${rl("Quizás nadie lo note", "Maybe nobody will notice", "Peut-être que personne ne le verra", "Talvez ninguém perceba")}</small></span></button></div>` : `<p class="hy-cu hy-gr">${rtx(P[0])}</p><p>${rl("Aguanta", "Holds up", "Tient", "Aguenta")}: <b>${Math.round(q * 100)} %</b></p><div class="bts">${bt("hyprb", "", rl("Probar", "Test it", "Essayer", "Testar"), "a")}</div>`}<p class="hy-res" aria-live="polite">${M.p.map((x) => (x == 1 ? "✓" : x > 0.4 ? "✎" : "×")).join(" ")}</p></div></div>`);
  }
  const Q = HYPG[(C.y + HYS.n) % 4];
  hyOp(`${hyCab(hyTit(C))}${hyPasos(C)}<div class="hy-tapa">${vineta("multitud", hyTin(C.y), 720 + (C.y % 40))}</div><p>${rl("Presentas", "You present", "Tu présentes", "Você apresenta")} «${esc(C.t0)}». ${rl("Desde el fondo preguntan:", "From the back, someone asks:", "Du fond de la salle, on demande :", "Do fundo perguntam:")}</p><p class="hy-cu hy-gr">«${rtx(Q[0])}»</p><div class="hy-ms">${[rl("La verdad, con sus defectos", "The truth, flaws included", "La vérité, défauts compris", "A verdade, com seus defeitos"), rl("«Es perfecto. Les va a cambiar la vida.»", "\"It's perfect. It will change your life.\"", "« Il est parfait. Il va changer votre vie. »", "«É perfeito. Vai mudar a vida de vocês.»"), rl("Cambiar de tema y pedir aplausos", "Change the subject and ask for applause", "Changer de sujet et demander des applaudissements", "Mudar de assunto e pedir aplausos")].map((t, i) => `<button class="b hy-m" data-a="hyres" data-v="${i}"><span><b>${t}</b></span></button>`).join("")}</div>`);
}
ACT["hyprb"] = () => {
  const C = HYS.cur;
  if (!C || C.fa != 4 || C.k != "tec" || C.mu.i > 2 || C.mu.fl != null) return;
  const q = hyCl(HYPR[C.mu.i][1](hySuma(C), C) + C.pt * 0.008 + (hyMe("banco") ? 0.12 : 0), 0.1, 0.97);
  if (hyR() < q) {
    C.mu.p.push(1);
    C.mu.i++;
    sonar("ok");
  } else {
    C.mu.fl = 1;
    sonar("error");
  }
  hySv();
  hyPinta();
};
ACT["hyarr"] = (v) => {
  const C = HYS.cur;
  if (!C || !C.mu || C.mu.fl == null) return;
  C.mu.fl = null;
  if (+v) (HYS.f -= 8), C.mu.p.push(0.7);
  else C.mu.p.push(0.2), (C.ca = (C.ca | 0) + 1);
  C.mu.i++;
  hySv();
  hyPinta();
};
ACT["hyres"] = (v) => {
  const C = HYS.cur;
  if (!C || C.fa != 4 || C.k != "tec" || !C.mu || C.mu.i < 3) return;
  const n = hyCumple(hySuma(C)[HYPG[(C.y + HYS.n) % 4][1]] || 0);
  C.rs = +v;
  // La verdad vale siempre; exagerar solo sale bien si el aparato lo sostiene y no se calló nada
  C.mu.p.push(+v == 0 ? 0.8 : +v == 1 ? (n > 0.6 && !C.ca ? 1 : 0.1) : 0.4);
  hyCierra(C);
};

// ---------- 5 · Lo que pasó ----------
const HYCR = [
  [["Lo guardaría en un museo, pero sería una lástima no usarlo.", "It belongs in a museum, but it would be a shame not to use it.", "Sa place est au musée, mais quel dommage de ne pas s'en servir.", "Eu guardaria num museu, mas seria uma pena não usar."], ["Hay cosas que se hacen y cosas que se escuchan primero. Esta escuchó.", "Some things get made; some things listen first. This one listened.", "Il y a ce qu'on fabrique et ce qu'on écoute d'abord. Ici, on a écouté.", "Há coisas que se fazem e coisas que primeiro se escutam. Esta escutou."], ["Me dio rabia no haberlo pensado yo.", "I was furious I hadn't thought of it.", "J'ai enragé de ne pas y avoir pensé.", "Fiquei com raiva de não ter pensado nisso."]],
  [["Está bien. No es poco: casi nada está bien.", "It's good. That's no small thing: hardly anything is.", "C'est bien. Ce n'est pas rien : presque rien ne l'est.", "Está bom. Não é pouco: quase nada está bom."], ["Le sobra una idea y le falta un domingo de trabajo.", "One idea too many, one Sunday of work too few.", "Une idée de trop, un dimanche de travail en moins.", "Sobra uma ideia e falta um domingo de trabalho."], ["Lo usé tres días sin acordarme de criticarlo. Es un elogio.", "I used it for three days and forgot to criticise it. That's praise.", "Je l'ai utilisé trois jours en oubliant de le critiquer. C'est un éloge.", "Usei três dias sem lembrar de criticar. É um elogio."]],
  [["Se nota el esfuerzo. También se nota la prisa.", "You can see the effort. You can also see the hurry.", "On voit l'effort. On voit aussi la hâte.", "Dá para ver o esforço. Dá para ver a pressa também."], ["Responde muy bien a una pregunta que nadie hizo.", "A very good answer to a question nobody asked.", "Une très bonne réponse à une question que personne n'a posée.", "Responde muito bem a uma pergunta que ninguém fez."], ["Le di otra oportunidad. Me pidió otra más.", "I gave it a second chance. It asked for a third.", "Je lui ai donné une seconde chance. Il en a demandé une troisième.", "Dei outra chance. Ele pediu mais uma."]],
];
const hyIgual = (C) => {
  const L = HYS.arch.filter((a) => a.k == C.k && !a.li).slice(0, 4),
    P = Object.keys(hyTab(C.k));
  return L.some((a) => P.filter((p) => a.d[p] == C.d[p]).length >= P.length - 1);
};
function hyCierra(C) {
  if (C.res) return hyResul();
  const s = hySuma(C),
    H = HYH.find((h) => h[0] == C.h) || HYH[0],
    P = C.w.map((w, i) => [w, hyCumple(s[w] || 0), i == C.ps ? 1.6 : 1]).concat([[C.s, hyCumple(s[C.s] || 0), 1]]),
    ig = P.reduce((t, x) => t + x[1] * x[2], 0) / P.reduce((t, x) => t + x[2], 0),
    mu = C.mu.p.length ? C.mu.p.reduce((a, b) => a + b, 0) / C.mu.p.length : 0.5,
    co = hyCosto(C),
    rep = hyIgual(C),
    N = [];
  let p = 20 + ig * 40 + C.pt + mu * 14 + H[4];
  if (rep) (p -= 8), N.push(rl("Se parece demasiado a lo último que hiciste.", "Too similar to what you just made.", "Trop proche de ta dernière création.", "Parecido demais com o último que você fez."));
  if (co > C.b) (p -= 6), N.push(rl("Costó más de lo hablado, y se notó en la cara del cliente.", "It cost more than agreed, and the client's face showed it.", "Ça a coûté plus que prévu, et ça s'est vu.", "Custou mais que o combinado, e deu para ver na cara do cliente."));
  if (C.d.c1 == C.d.c2) p -= 2;
  let dc = H[6],
    dO = H[7],
    df = 0,
    dr = 0;
  if (C.vi) (dc += 3), (dO += 1), (p += 5), N.push(rl("Fuiste a la fábrica. Ahora sabes cómo se llama quien cose, quien suelda y quien barre.", "You visited the factory. Now you know the names of those who sew, solder and sweep.", "Tu es allé à l'usine. Tu connais maintenant les noms de ceux qui cousent, soudent et balaient.", "Você foi à fábrica. Agora sabe o nome de quem costura, solda e varre."));
  else if (C.h == "lejos" && hyR() < 0.34) (df -= 25), (dr -= 8), (dc -= 1), N.push(rl("Un periódico publicó fotos de la fábrica. Tu etiqueta sale en una.", "A newspaper printed photos of the factory. Your label is in one of them.", "Un journal a publié des photos de l'usine. On voit ton étiquette.", "Um jornal publicou fotos da fábrica. Sua etiqueta aparece em uma."));
  if (C.ca) {
    dc -= C.ca;
    if (hyR() < 0.3 + C.ca * 0.2) (df -= 18), (dr -= 6), (p -= 8), N.push(rl("La falla que callaste apareció en casa de un cliente.", "The fault you kept quiet turned up at a customer's home.", "Le défaut que tu as tu est apparu chez un client.", "O defeito que você calou apareceu na casa de um cliente."));
  }
  if (C.rs === 0) dc += 1;
  const nn = C.eq == 1 ? { manos: 1, vecinas: 6, maquina: 3, lejos: C.vi ? 12 : 0 }[C.h] : 0;
  if (C.eq == 0) dr += 2;
  if (C.eq == 1) (dc += nn ? 1 : 0), N.push(nn ? nn + " " + rl("nombres nuevos en el cuaderno de Hebra.", "new names in Thread's notebook.", "nouveaux noms dans le carnet de Fil.", "nomes novos no caderno de Fio.") : rl("Quisiste poner los nombres. En la fábrica nadie te los supo decir.", "You wanted to print the names. At the factory no one could tell you them.", "Tu voulais écrire les noms. À l'usine, personne n'a su te les dire.", "Você quis pôr os nomes. Na fábrica ninguém soube dizer."));
  if (C.eq == 2) (df += 4), (dr -= 1);
  p = Math.round(hyCl(p, 3, 100));
  if (C.cap >= 0) {
    const e = HYCAP[C.cap].e[C.dl | 0];
    if (HYS.est[C.cap] == null) (dc += e[0]), (dO += e[1]);
  }
  const pa = (C.b * (0.4 + (p / 100) * 0.7) + H[5] * p * 0.08) * (hyMe("ventana") ? 1.12 : 1),
    ar = hyArr();
  C.res = { p, ar, P: P.map((x) => [x[0], x[1]]), N, co: Math.round(co), pa: Math.round(pa), df, dr: dr + Math.round((p - 52) / 9 - HYS.r / 30), dc, dO, cr: [p >= 78 ? 0 : p >= 55 ? 1 : 2, Math.floor(hyR() * 3)], nn };
  // Efectos: se aplican una sola vez, aquí
  HYS.f = Math.round(HYS.f - co + pa + df - ar);
  HYS.r = hyCl(HYS.r + C.res.dr, 0, 100);
  HYS.c = hyCl(HYS.c + dc, -40, 40);
  HYS.o = hyCl(HYS.o + dO, -40, 40);
  HYS.no += nn;
  HYS.n++;
  C.nu = C.cap < 0 || HYS.est[C.cap] == null ? 1 : 0;
  if (C.cap >= 0) {
    HYS.est[C.cap] = Math.max(HYS.est[C.cap] | 0, p);
    if (C.cap == HYS.cap) HYS.cap++;
  } else {
    HYS.cli.unshift({ no: C.no, of: C.of, y: C.y, t: C.t0, p });
    HYS.cli.length = Math.min(HYS.cli.length, 40);
    if (hyR() < 0.45) HYS.su = { i: Math.floor(hyR() * HYSU.length) };
  }
  hyArchiva(C, p);
  // El estudio también gana: como mucho una vez cada cuatro semanas de la partida
  if (S && !S.taller && !(S.t - (S.hy4 == null ? -99 : S.hy4) < 4)) {
    S.hy4 = S.t;
    C.res.es = gana("otros", ((p * p * 1.4 + 800) * (1 + H[5] * 0.3)) / hoyF(yr()));
    S.fans = (S.fans || 0) + Math.round(p * (1 + (S.fans || 0) * 0.00002));
  }
  sonar(p >= 78 ? "estreno" : "ok");
  hySv();
  rtGana(C.nu ? 14 + p / 5 : 5);
  hyResul();
}
function hyArchiva(C, p) {
  HYS.arch.unshift({ k: C.k, y: C.y, t: C.t0, d: Object.assign({}, C.d), co: C.co, pi: C.pi, pl: C.pl, cu: C.cu, p, cl: C.li ? "" : hyCli(C), h: C.h, li: C.li ? 1 : 0, cap: C.cap });
  if (HYS.arch.length > 60) {
    // Se va la de menor nota que no sea de la historia
    let q = -1;
    HYS.arch.forEach((a, i) => i > 9 && !a.fv && a.cap < 0 && (q < 0 || a.p < HYS.arch[q].p) && (q = i));
    HYS.arch.splice(q < 0 ? HYS.arch.length - 1 : q, 1);
  }
}
function hyResul() {
  const C = HYS.cur,
    R = C.res,
    c = HYCAP[C.cap],
    sb = Object.keys(hyTab(C.k)).map((k) => HYSAB[C.d[k]]).filter(Boolean);
  hyOp(`${hyCab("«" + esc(C.t0) + "»")}<div class="hy-mesa"><div class="hy-lam" style="background:${VTIN[hyTin(C.y)].pa}">${hyVer(C, { on: 1, pose: 1 })}<b class="hy-nota">${R.p}</b></div><div class="hy-con">
${c ? `<p class="hy-cu">${esc(rtx(c[C.dl ? "B" : "A"]))}</p>` : ""}<p class="hy-crit">«${rtx(HYCR[R.cr[0]][R.cr[1]])}»</p>
<h3>${rl("Lo que pidió", "What they asked for", "Ce qu'on t'a demandé", "O que pediu")}</h3><ul class="hy-w">${R.P.map((x, i) => `<li>${hyDes(x[0])}: <b>${hyVoz(x[1])}</b>${i == R.P.length - 1 && !hyPr(C, 0) ? ` <small>${rl("(no te lo dijo)", "(they never told you)", "(on ne te l'avait pas dit)", "(não te contou)")}</small>` : ""}</li>`).join("")}</ul>
${R.N.map((n) => `<p>${n}</p>`).join("")}
<p class="hy-cta">${rl("Te pagaron", "You were paid", "On t'a payé", "Pagaram")} ${hyD(R.pa)} · ${rl("costó", "it cost", "ça a coûté", "custou")} ${hyD(R.co)} · ${rl("arriendo", "rent", "loyer", "aluguel")} ${hyD(R.ar)}${R.df ? " · " + (R.df > 0 ? "+" : "−") + Math.abs(R.df) : ""} → <b>${hyD(HYS.f)}</b></p>${R.es ? `<p>${rl("Tu estudio recibió", "Your studio received", "Ton studio a reçu", "Seu estúdio recebeu")} <b>${fm(R.es)}</b></p>` : ""}
${c ? `<div class="hy-ver"><b>${rl("Lo que de verdad pasó", "What really happened", "Ce qui s'est vraiment passé", "O que aconteceu de verdade")}</b><p>${esc(rtx(c.v))}</p></div>` : ""}${sb.length ? `<div class="hy-ver"><b>${rl("Pocos lo saben", "Few people know", "Peu de gens le savent", "Pouca gente sabe")}</b><p>${esc(rtx(sb[C.y % sb.length]))}</p></div>` : ""}
<div class="bts">${bt("hylisto", "", c && C.cap == HYCAP.length - 1 ? rl("El final", "The ending", "La fin", "O final") : rl("Al taller", "To the workshop", "À l'atelier", "Para a oficina"), "a")}</div></div></div>`);
}
ACT["hylisto"] = () => {
  const C = HYS.cur;
  if (!C || !C.res) return ACT["taller4"]();
  HYS.cur = null;
  hySv();
  if (HYS.f < -60) return hyEmpeno();
  if (C.cap == HYCAP.length - 1) return ACT["hyfin"]();
  if (HYS.su) return hySuceso();
  ACT["taller4"]();
};
ACT["hyguar"] = () => {
  const C = HYS.cur;
  if (!C || !C.li) return;
  C.t0 = hyNombre(C);
  hyArchiva(C, 0);
  HYS.n++;
  HYS.cur = null;
  hySv();
  sonar("ok");
  hyPza(0);
};
// La deuda tiene fondo: se empeña una pieza o se cierra una temporada
function hyEmpeno() {
  const i = HYS.arch.reduce((m, a, k) => (a.li || (m >= 0 && HYS.arch[m].p >= a.p) ? m : k), -1),
    a = HYS.arch[i];
  hyOp(`${hyCab(rl("Tocan a la puerta: es el arriendo", "A knock: it's the rent", "On frappe : c'est le loyer", "Batem à porta: é o aluguel"))}<div class="hy-tapa">${vineta("tormenta", hyTin(1900), 77)}</div><p class="hy-cu">${rl("Debes ", "You owe ", "Tu dois ", "Você deve ")}${-HYS.f}. ${rl("Hebra se enreda sola de los nervios. Chispa pregunta: «¿y si…?», y por primera vez no termina la frase.", "Thread ties itself in nervous knots. Spark asks \"what if…?\" and for once doesn't finish.", "Fil s'emmêle de nervosité. Étincelle demande « et si… ? » et, pour une fois, ne finit pas.", "Fio se enrosca de nervoso. Faísca pergunta «e se…?», e pela primeira vez não termina a frase.")}</p><div class="hy-ms">${a ? `<button class="b hy-m" data-a="hyemp" data-v="${i}"><span><b>${rl("Vender tu mejor pieza", "Sell your best piece", "Vendre ta plus belle pièce", "Vender sua melhor peça")}: «${esc(a.t)}»</b><small>${rl("Sale del archivo para siempre. Quedas con 40.", "It leaves the archive for good. You end up with 40.", "Elle quitte les archives pour toujours. Il te reste 40.", "Sai do arquivo para sempre. Você fica com 40.")}</small></span></button>` : ""}<button class="b hy-m" data-a="hyemp" data-v="-1"><span><b>${rl("Cerrar una temporada", "Close for a season", "Fermer une saison", "Fechar por uma temporada")}</b><small>${rl("Pierdes la mitad de la fama. Quedas con 20.", "You lose half your fame. You end up with 20.", "Tu perds la moitié de ta renommée. Il te reste 20.", "Você perde metade da fama. Fica com 20.")}</small></span></button></div>`, 1);
}
ACT["hyemp"] = (v) => {
  if (HYS.f >= -60) return ACT["taller4"]();
  if (+v >= 0 && HYS.arch[+v]) {
    HYS.arch.splice(+v, 1);
    HYS.f = 40;
  } else {
    HYS.r = Math.round(HYS.r / 2);
    HYS.f = 20;
  }
  hySv();
  ACT["taller4"]();
};
function hySuceso() {
  const u = HYS.su,
    e = u && HYSU[u.i];
  if (!e) {
    HYS.su = null;
    return ACT["taller4"]();
  }
  hyOp(`${hyCab(rl("Entre encargos", "Between commissions", "Entre deux commandes", "Entre encomendas"))}<div class="hy-tapa">${vineta(["duelo", "puerta", "escritorio", "ojo", "hojas", "archivo", "mano", "imprenta"][u.i], hyTin(1800 + u.i * 60), 800 + u.i)}</div><p class="hy-cu hy-gr">${rtx(e[0])}</p>${u.v == null ? `<div class="hy-ms">${[1, 4].map((q, i) => `<button class="b hy-m" data-a="hysuc" data-v="${i}"><span><b>${rtx(e[q])}</b></span></button>`).join("")}</div>` : `<p class="hy-cu">${rtx(e[3 + u.v * 3])}</p><div class="bts">${bt("hysuok", "", rl("Seguir", "Continue", "Continuer", "Continuar"), "a")}</div>`}`);
}
ACT["hysuc"] = (v) => {
  const u = HYS.su;
  if (!u || u.v != null) return;
  u.v = +v ? 1 : 0;
  const x = HYSU[u.i][2 + u.v * 3];
  HYS.f += x.f | 0;
  HYS.r = hyCl(HYS.r + (x.r | 0), 0, 100);
  HYS.c = hyCl(HYS.c + (x.c | 0), -40, 40);
  HYS.o = hyCl(HYS.o + (x.o | 0), -40, 40);
  hySv();
  hySuceso();
};
ACT["hysuok"] = () => {
  HYS.su = null;
  hySv();
  if (HYS.f < -60) return hyEmpeno();
  ACT["taller4"]();
};

// ---------- Los cuatro finales ----------
const HYFI = [
  [["El cuaderno lleno", "The Full Notebook", "Le carnet plein", "O caderno cheio"], ["El Blanco llega a tu puerta con su maleta vacía. Hebra abre el cuaderno y empieza a leer nombres en voz alta. Lee toda la noche. Al amanecer el Blanco sigue ahí, sentado, escuchando. «No sabía que eran tantos», dice. Pide un lápiz. Quiere anotar el suyo.", "The Blank arrives at your door with its empty suitcase. Thread opens the notebook and starts reading names aloud. It reads all night. At dawn the Blank is still there, sitting, listening. \"I didn't know there were so many,\" it says. It asks for a pencil. It wants to write down its own.", "Le Blanc arrive à ta porte avec sa valise vide. Fil ouvre le carnet et lit les noms à voix haute. Toute la nuit. À l'aube, le Blanc est encore là, assis, à écouter. « Je ne savais pas qu'ils étaient si nombreux », dit-il. Il demande un crayon. Il veut écrire le sien.", "O Branco chega à sua porta com a mala vazia. Fio abre o caderno e começa a ler nomes em voz alta. Lê a noite toda. Ao amanhecer, o Branco continua ali, sentado, escutando. «Não sabia que eram tantos», diz. Pede um lápis. Quer anotar o dele."]],
  [["Para todo el mundo", "For Everyone", "Pour tout le monde", "Para todo mundo"], ["Nadie recuerda cuál fue tu mejor pieza. Pero en una parada de bus, un martes cualquiera, cuentas once personas que llevan algo tuyo sin saberlo. Chispa las cuenta contigo. El Blanco pasa de largo: no sabe por dónde empezar a borrar algo que está en todas partes.", "Nobody remembers your best piece. But at a bus stop, on an ordinary Tuesday, you count eleven people wearing or using something of yours without knowing it. Spark counts with you. The Blank walks on by: it doesn't know where to start erasing something that is everywhere.", "Personne ne se souvient de ta plus belle pièce. Mais à un arrêt de bus, un mardi quelconque, tu comptes onze personnes qui portent quelque chose de toi sans le savoir. Étincelle compte avec toi. Le Blanc passe son chemin : comment effacer ce qui est partout ?", "Ninguém lembra qual foi sua melhor peça. Mas num ponto de ônibus, numa terça qualquer, você conta onze pessoas usando algo seu sem saber. Faísca conta com você. O Branco passa direto: não sabe por onde começar a apagar algo que está em todo lugar."]],
  [["La vitrina", "The Glass Case", "La vitrine", "A vitrine"], ["Hiciste la pieza perfecta. Está en una sala con luz baja y un guardia. Nadie la toca. Una niña pega la nariz al vidrio y pregunta quién la cosió. El letrero solo dice tu nombre. Hebra, desde el bolsillo, tira de tu manga: todavía hay sitio en el cartel.", "You made the perfect piece. It sits in a dimly lit room with a guard. No one touches it. A girl presses her nose to the glass and asks who sewed it. The sign has only your name. From your pocket, Thread tugs at your sleeve: there is still room on that sign.", "Tu as fait la pièce parfaite. Elle est dans une salle tamisée, avec un gardien. Personne n'y touche. Une petite colle son nez à la vitre et demande qui l'a cousue. L'étiquette ne porte que ton nom. Depuis ta poche, Fil te tire la manche : il reste de la place sur l'étiquette.", "Você fez a peça perfeita. Está numa sala de luz baixa, com um guarda. Ninguém toca. Uma menina encosta o nariz no vidro e pergunta quem costurou. A placa só tem o seu nome. Do bolso, Fio puxa sua manga: ainda há lugar na placa."]],
  [["El Blanco saluda", "The Blank Says Hello", "Le Blanc te salue", "O Branco cumprimenta"], ["El Blanco no viene a borrarte. Viene a darte las gracias. «Me ahorraste trabajo», dice, y te ofrece una silla. Miras tus manos: están limpias. Demasiado. En el fondo del cajón queda una hebra corta y una chispa muy chiquita. No se han ido. Esperan a que alguien toque a la puerta otra vez.", "The Blank hasn't come to erase you. It has come to thank you. \"You saved me the work,\" it says, and offers you a chair. You look at your hands: they are clean. Too clean. At the bottom of the drawer there is a short thread and a very small spark. They haven't left. They are waiting for someone to knock again.", "Le Blanc ne vient pas t'effacer. Il vient te remercier. « Tu m'as épargné du travail », dit-il en t'offrant une chaise. Tu regardes tes mains : elles sont propres. Trop. Au fond du tiroir restent un fil court et une toute petite étincelle. Ils ne sont pas partis. Ils attendent qu'on frappe encore.", "O Branco não vem apagar você. Vem agradecer. «Você me poupou trabalho», diz, e oferece uma cadeira. Você olha suas mãos: estão limpas. Limpas demais. No fundo da gaveta restam um fio curto e uma faísca bem pequena. Não foram embora. Esperam que alguém bata à porta de novo."]],
];
ACT["hyfin"] = () => {
  if (HYS.cap < HYCAP.length) return ACT["taller4"]();
  const i = (HYS.c >= 0 ? 0 : 2) + (HYS.o >= 0 ? 0 : 1),
    f = HYFI[i];
  if (!HYS.fin) {
    HYS.fin = i + 1;
    hySv();
    rtGana(150, rtx(f[0]));
  }
  hyOp(`${hyCab(rtx(f[0]))}<div class="hy-tapa">${vineta(["archivo", "multitud", "ojo", "blanco"][i], 9, 990 + i)}</div><p class="hy-cu">${rtx(f[1])}</p><p>${rl("Nombres en el cuaderno", "Names in the notebook", "Noms dans le carnet", "Nomes no caderno")}: <b>${HYS.no}</b> · ${rl("Encargos", "Commissions", "Commandes", "Encomendas")}: <b>${HYS.n}</b></p><p class="m">${rl("La puerta sigue abierta: los encargos no se acaban, y tu forma de trabajar puede cambiar este final.", "The door stays open: commissions never run out, and the way you work can change this ending.", "La porte reste ouverte : les commandes ne finissent jamais, et ta façon de travailler peut changer cette fin.", "A porta continua aberta: as encomendas não acabam, e o seu jeito de trabalhar pode mudar este final.")}</p><div class="bts">${bt("hylib", "", rl("Encargos sin fin", "Endless commissions", "Commandes sans fin", "Encomendas sem fim"), "a")}${bt("taller4", "", rl("Al taller", "To the workshop", "À l'atelier", "Para a oficina"))}</div>`);
};

// ---------- El archivo ----------
ACT["hyarc"] = () =>
  hyOp(`${hyCab(rl("El archivo", "The archive", "Les archives", "O arquivo"), bt("taller4", "", rl("Volver", "Back", "Retour", "Voltar")))}${HYS.arch.length ? `<div class="hy-gal">${HYS.arch.map((a, i) => `<button class="hy-g" data-a="hypza" data-v="${i}" style="background:${VTIN[hyTin(a.y)].pa};color:${VTIN[hyTin(a.y)].ti}">${hyVer(a)}<b>${esc(a.t)}</b><small>${a.li ? "" : a.y + " · " + a.p}</small></button>`).join("")}</div><div class="bts">${bt("hylibro", "", ic("exportar") + " " + rl("Hacer un libro (EPUB)", "Make a book (EPUB)", "Faire un livre (EPUB)", "Fazer um livro (EPUB)"), "a")}</div><p class="m">${rl("Tu colección como un libro, para leerla en Like Book o en cualquier lector.", "Your collection as a book, to read in Like Book or any reader.", "Ta collection en livre, à lire dans Like Book ou ailleurs.", "Sua coleção como livro, para ler no Like Book ou em qualquer leitor.")}</p>` : `<p>${rl("Todavía no hay nada. Lo primero que hagas se queda aquí.", "Nothing here yet. The first thing you make will stay here.", "Rien pour l'instant. Ta première création restera ici.", "Ainda não há nada. A primeira coisa que você fizer fica aqui.")}</p>`}`);
function hyPza(i) {
  const a = HYS.arch[i];
  if (!a) return ACT["hyarc"]();
  hyOp(`${hyCab("«" + esc(a.t) + "»", bt("hyarc", "", rl("Volver", "Back", "Retour", "Voltar")))}<div class="hy-lam hy-gde" style="background:${VTIN[hyTin(a.y)].pa}">${hyVer(a, { on: 1, pose: 1 })}</div><p>${a.li ? rl("Dibujada por gusto", "Drawn just for fun", "Dessinée pour le plaisir", "Desenhada por gosto") : esc(a.cl) + " · " + a.y + " · <b>" + a.p + "/100</b>"}</p><p>${Object.keys(hyTab(a.k)).map((p) => hyOpc(a.k, p, a.d[p])).filter(Boolean).map((o) => rtx(o[1])).join(" · ")}</p><div class="bts">${bt("hyfav", i, ic("estrella") + " " + (a.fv ? rl("Favorita", "Favourite", "Favorite", "Favorita") : rl("Marcar favorita", "Mark as favourite", "Mettre en favori", "Marcar favorita")), a.fv ? "a" : "")}${bt("hysvg", i, ic("exportar") + " " + rl("Guardar dibujo (SVG)", "Save drawing (SVG)", "Enregistrer le dessin (SVG)", "Salvar desenho (SVG)"))}</div>`);
}
ACT["hypza"] = (v) => hyPza(+v);
ACT["hyfav"] = (v) => {
  const a = HYS.arch[+v];
  if (!a) return;
  a.fv = a.fv ? 0 : 1;
  hySv();
  hyPza(+v);
};
const hyArchN = (t) => String(t).normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 40) || "pieza";
const hySvgX = (a) => hyVer(a, { on: 1, pose: 1 }).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
ACT["hysvg"] = (v) => {
  const a = HYS.arch[+v];
  if (a) docBajarBin(hyArchN(a.t) + ".svg", new TextEncoder().encode(hySvgX(a)), "image/svg+xml");
};
ACT["hylibro"] = () => {
  const L = HYS.arch.slice().reverse(),
    es = ["es", "en", "fr", "pt"][rtL()],
    ti = rl("El hilo y la chispa", "Thread and Spark", "Le fil et l'étincelle", "O fio e a faísca"),
    pg = (t, b) => `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" lang="${es}" xml:lang="${es}"><head><title>${t}</title><style>body{font-family:serif;margin:6%}svg{display:block;max-width:100%;max-height:70vh;margin:0 auto}</style></head><body>${b}</body></html>`,
    H = L.map((a) => pg(esc(a.t), `<h1>${esc(a.t)}</h1>${hySvgX(a)}<p>${a.li ? "" : esc(a.cl) + " · " + a.y}</p><p>${Object.keys(hyTab(a.k)).map((p) => hyOpc(a.k, p, a.d[p])).filter(Boolean).map((o) => rtx(o[1])).join(" · ")}</p>${a.cap >= 0 ? `<p>${esc(rtx(HYCAP[a.cap].x))}</p><p><i>${esc(rtx(HYCAP[a.cap].v))}</i></p>` : ""}`)),
    id = "industry-art-" + Date.now().toString(36);
  H.unshift(pg(ti, `<h1>${ti}</h1><p>${L.length} ${rl("piezas", "pieces", "pièces", "peças")} · ${HYS.no} ${rl("nombres en el cuaderno", "names in the notebook", "noms dans le carnet", "nomes no caderno")}</p>`));
  const F = [
    { n: "mimetype", d: "application/epub+zip" },
    { n: "META-INF/container.xml", d: '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="O/l.opf" media-type="application/oebps-package+xml"/></rootfiles></container>' },
    { n: "O/l.opf", d: `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="i"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="i">${id}</dc:identifier><dc:title>${ti}</dc:title><dc:language>${es}</dc:language><dc:creator>Industry Art</dc:creator><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>${H.map((_, i) => `<item id="p${i}" href="p${i}.xhtml" media-type="application/xhtml+xml"${i ? ' properties="svg"' : ""}/>`).join("")}</manifest><spine>${H.map((_, i) => `<itemref idref="p${i}"/>`).join("")}</spine></package>` },
    { n: "O/nav.xhtml", d: `<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>${ti}</title></head><body><nav epub:type="toc"><ol><li><a href="p0.xhtml">${ti}</a></li>${L.map((a, i) => `<li><a href="p${i + 1}.xhtml">${esc(a.t)}</a></li>`).join("")}</ol></nav></body></html>` },
  ].concat(H.map((d, i) => ({ n: `O/p${i}.xhtml`, d })));
  docBajarBin("el-hilo-y-la-chispa.epub", docZip(F), "application/epub+zip");
};

// ---------- La mesa de trabajo: piezas para personalizar (se ganan en la Ruta) ----------
const HYCOS = [
  ["tin", 1, ["Tinta: Litografía", "Ink: Lithograph", "Encre : Lithographie", "Tinta: Litografia"], 4], ["man", "madera", ["Maniquí de madera", "Wooden mannequin", "Mannequin en bois", "Manequim de madeira"], 8], ["fon", "teatro", ["Pasarela: Teatro", "Runway: Theatre", "Podium : Théâtre", "Passarela: Teatro"], 12],
  ["tin", 3, ["Tinta: Xilografía", "Ink: Woodcut", "Encre : Gravure sur bois", "Tinta: Xilogravura"], 18], ["fon", "calle", ["Pasarela: Calle con tormenta", "Runway: Stormy street", "Podium : Rue sous l'orage", "Passarela: Rua com tempestade"], 24], ["tin", 5, ["Tinta: Trama de imprenta", "Ink: Halftone", "Encre : Trame d'imprimerie", "Tinta: Retícula"], 32],
  ["man", "marmol", ["Maniquí de mármol", "Marble mannequin", "Mannequin en marbre", "Manequim de mármore"], 40], ["fon", "azotea", ["Pasarela: Azotea", "Runway: Rooftop", "Podium : Toit-terrasse", "Passarela: Terraço"], 48], ["tin", 6, ["Tinta: Fanzine", "Ink: Zine", "Encre : Fanzine", "Tinta: Fanzine"], 56],
  ["fon", "mar", ["Pasarela: Junto al mar", "Runway: By the sea", "Podium : Bord de mer", "Passarela: À beira-mar"], 66], ["man", "noche", ["Maniquí de noche", "Night mannequin", "Mannequin de nuit", "Manequim da noite"], 78], ["fon", "cosmos", ["Pasarela: Entre estrellas", "Runway: Among the stars", "Podium : Parmi les étoiles", "Passarela: Entre estrelas"], 90],
];
if (HYOK) {
  RTT.hy = ["Taller de moda y aparatos", "Fashion and device workshop", "Atelier de mode et d'appareils", "Oficina de moda e aparelhos", 29, "estudio"];
  HYCOS.forEach((x) => {
    const o = { id: "hy:" + x[0] + x[1], t: "hy", k: x[0] + "|" + x[1], n: x[2], c: { tin: VTIN[+x[1]] && VTIN[+x[1]].c2, man: { madera: "#b98a55", marmol: "#e9e6df", noche: "#23213f" }[x[1]], fon: "#26305a" }[x[0]] || "#888", fijo: x[3], niv: x[3] };
    RTCOL.push(o);
    RTX[o.id] = o;
  });
}
const rtEnUso40 = rtEnUso,
  rtUsa40 = rtUsa;
rtEnUso = (o) => (o.t == "hy" ? String(HYS.us[o.k.split("|")[0]] || "") == o.k.split("|")[1] : rtEnUso40(o));
rtUsa = function (o) {
  if (o.t != "hy") return rtUsa40(o);
  if (!rtTiene(o)) return rtFicha(o.id);
  const [a, b] = o.k.split("|"),
    on = rtEnUso(o);
  HYS.us[a] = on ? "" : b;
  hySv();
  toast((on ? rl("Quitado: ", "Removed: ", "Retiré : ", "Removido: ") : rl("En uso: ", "In use: ", "Utilisé : ", "Em uso: ")) + rtNom(o));
};
ACT["hyjus"] = () =>
  hyOp(`${hyCab(rl("Tu mesa de trabajo", "Your workbench", "Ton établi", "Sua bancada"), bt("taller4", "", rl("Volver", "Back", "Retour", "Voltar")))}<p class="m">${rl("Todo esto se gana subiendo de nivel en La Ruta.", "You earn all of this by levelling up in The Route.", "Tout cela se gagne en montant de niveau dans La Route.", "Tudo isto se ganha subindo de nível na Rota.")}</p><div class="hy-op">${RTCOL.filter((o) => o.t == "hy").map((o) => `<button class="b hy-o${rtEnUso(o) ? " on" : ""}" aria-pressed="${rtEnUso(o)}" data-a="hyus" data-v="${o.id}"><i class="rt-p" style="background:${o.c}"></i><b>${rtNom(o)}</b>${rtTiene(o) ? "" : `<small>${rl("nivel", "level", "niveau", "nível")} ${o.niv}</small>`}</button>`).join("")}</div>
<h3>${rl("Mejoras", "Upgrades", "Améliorations", "Melhorias")} · ${hyD(HYS.f)}</h3><div class="hy-ms">${Object.keys(HYME).map((k) => `<button class="b hy-m${hyMe(k) ? " on" : ""}" data-a="hymej" data-v="${k}"${hyMe(k) || HYS.f < HYME[k][0] ? " disabled" : ""}><span><b>${rtx(HYME[k][1])}${hyMe(k) ? " ✓" : " · " + hyD(HYME[k][0])}</b><small>${rtx(HYME[k][2])}</small></span></button>`).join("")}</div>
<h3>${rl("Ritmo de la pasarela", "Runway pace", "Rythme du défilé", "Ritmo da passarela")}</h3><div class="chips"><button class="ch${HYS.cal ? "" : " on"}" aria-pressed="${!HYS.cal}" data-a="hyrit" data-v="0">${rl("Con reflejos", "Reflexes", "Avec réflexes", "Com reflexos")}</button><button class="ch${HYS.cal ? " on" : ""}" aria-pressed="${!!HYS.cal}" data-a="hyrit" data-v="1">${rl("Sin prisa", "No rush", "Sans se presser", "Sem pressa")}</button></div>`);
ACT["hyus"] = (v) => {
  const o = RTX[v];
  if (!o) return;
  const t = rtTiene(o);
  rtUsa(o);
  if (t) ACT["hyjus"]();
};
ACT["hymej"] = (k) => {
  if (!HYME[k] || hyMe(k) || HYS.f < HYME[k][0]) return;
  HYS.f -= HYME[k][0];
  (HYS.me = HYS.me || {})[k] = 1;
  hySv();
  sonar("hito");
  ACT["hyjus"]();
};
ACT["hyrit"] = (v) => {
  HYS.cal = +v;
  hySv();
  ACT["hyjus"]();
};

// ---------- Entradas: la portada y el estudio ----------
if (HYOK) {
  const rtPortada40 = rtPortada;
  rtPortada = function () {
    const r = rtPortada40.apply(this, arguments),
      g = !S && document.querySelector(".ini-g");
    if (g && !g.querySelector('[data-a="taller4"]')) {
      const a = g.querySelector('[data-a="ruta"]');
      const h = `<button class="b ini-b hy-ini" data-a="taller4" data-v="" translate="${rtNo()}">${ic("editor")}<span><b>${rl("Moda y aparatos", "Fashion and Devices", "Mode et appareils", "Moda e aparelhos")}</b><small>${HYS.cur ? rl("Tienes un encargo a medias", "You have an unfinished commission", "Une commande t'attend", "Você tem uma encomenda pela metade") : rl("El hilo y la chispa · nuevo", "Thread and Spark · new", "Le fil et l'étincelle · nouveau", "O fio e a faísca · novo")}</small></span></button>`;
      if (a) a.insertAdjacentHTML("afterend", h);
      else g.insertAdjacentHTML("afterbegin", h);
    }
    return r;
  };
  const pg40 = pg;
  pg = function () {
    const r = pg40.apply(this, arguments),
      t = S && !S.taller && document.querySelector("#main .rt-tira");
    if (t && !document.querySelector("#main .hy-tira")) t.insertAdjacentHTML("afterend", `<button class="dia-t hy-tira" data-a="taller4" data-v="" translate="${rtNo()}">${ic("editor")}<b>${rl("Taller de moda y aparatos", "Fashion and device workshop", "Atelier de mode et d'appareils", "Oficina de moda e aparelhos")}</b>${HYS.cur ? "●" : ""}</button>`);
    return r;
  };
  setTimeout(() => rtPortada(), 0);
}
