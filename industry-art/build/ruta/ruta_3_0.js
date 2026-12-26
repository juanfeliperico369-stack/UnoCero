// ===== La Ruta 3.0: 100 niveles en 10 temporadas, experiencia, historia en cómic, colección, tienda y apoyo =====
// Reglas del autor:
//  - Todo lo que se vende también se gana jugando: nada es solo de pago.
//  - Un anuncio por nivel avanzado en la versión gratis. Desbloquear todo (o la versión de pago) los quita.
//  - Cada jugador es dueño de su partida: el progreso vive en su dispositivo.
const RTPLAN = window.IA_PLAN == "completo" ? "completo" : "normal";
const RTENL = Object.assign({ play: "", ios: "", steam: "", epic: "", microsoft: "", amazon: "", donar: "", comunidad: "", opinion: "", win: "", mac: "", linux: "", apk: "" }, window.IA_ENLACES || {});
const RTH = __HISTORIA__;
const RTC = __CANON__;
// Textos: en español, inglés, francés y portugués a mano; los demás idiomas parten del inglés
const rl = (e, n, f, p) => L4(e, n, f, p);
const rtx = (T4) => (CFG.idx && typeof trX == "function" ? trX(T4[1]) : T4[rtL()] || T4[1]);
const rtL = () => (CFG.idi == "en" ? 1 : CFG.idi == "fr" ? 2 : CFG.idi == "pt" ? 3 : 0);
const rtLlena = (s) => String(s).replace(/\{est\}/g, S ? S.sn : rl("Tu estudio", "Your studio", "Ton studio", "Seu estúdio"));
// En los idiomas beta estos bloques salen en inglés y el diccionario los traduce después
function rtNo() {
  return CFG.idx ? "yes" : "no";
}
const rtS = (n) => Math.min(9, Math.floor((Math.max(1, n) - 1) / 10));
const rtPag = (n) => {
  const t = RTH[rtS(n)],
    p = t.p[(n - 1) % 10];
  return { t, k: p[0], n: p[1], x: p[2] };
};
// Curva: el nivel n pide 40·n + 4·n² puntos en total
const rtPide = (n) => (n <= 0 ? 0 : __CA__ * n + __CB__ * n * n);
const rtNivDe = (xp) => {
  let n = 0;
  while (n < 100 && xp >= rtPide(n + 1)) n++;
  return n;
};
const RT = (() => {
  let p = null;
  try {
    p = JSON.parse(LS.g("ia30.ruta") || "null");
  } catch (e) {}
  return Object.assign({ v: 1, xp: 0, vis: 0, own: {}, comp: {}, all: 0, anu: 0, ini: 0 }, p && typeof p == "object" ? p : {});
})();
const rtSv = () => LS.s("ia30.ruta", JSON.stringify(RT));
const rtTodo = () => RTPLAN == "completo" || !!window.IA_TODO || !!RT.all;
const rtNiv = () => (rtTodo() && RT.xp >= rtPide(100) ? 100 : rtNivDe(RT.xp));

// ---------- Catálogo ----------
const RTT = {
  tema: ["Temas de la interfaz", "Interface themes", "Thèmes d'interface", "Temas da interface", 49, "pincel"],
  ac: ["Colores de acento", "Accent colours", "Couleurs d'accent", "Cores de destaque", 29, "pincel"],
  marco: ["Marcos", "Frames", "Cadres", "Molduras", 29, "estudio"],
  tit: ["Títulos", "Titles", "Titres", "Títulos", 29, "trofeo"],
  mas: ["Mascotas", "Pets", "Animaux", "Mascotes", 49, "fans"],
  est: ["Estelas", "Trails", "Traînées", "Rastros", 49, "fans"],
  amb: ["Ambientes de la oficina", "Office moods", "Ambiances du bureau", "Ambientes do escritório", 49, "estudio"],
  pi: ["Suelos", "Floors", "Sols", "Pisos", 29, "estudio"],
  pa: ["Paredes", "Walls", "Murs", "Paredes", 29, "estudio"],
  mu: ["Muebles", "Furniture", "Meubles", "Móveis", 29, "estudio"],
  al: ["Alfombras", "Rugs", "Tapis", "Tapetes", 29, "estudio"],
  so: ["Sofás", "Sofas", "Canapés", "Sofás", 29, "estudio"],
  ro: ["Ropa", "Clothes", "Vêtements", "Roupas", 29, "talento"],
  pe: ["Color de pelo", "Hair colour", "Couleur de cheveux", "Cor do cabelo", 29, "talento"],
  es: ["Peinados y sombreros", "Hair and hats", "Coiffures et chapeaux", "Penteados e chapéus", 29, "talento"],
  de: ["Decoración", "Decoration", "Décoration", "Decoração", 29, "estudio"],
};
const RTMAR = {
  boceto: ["Boceto", "Sketch", "Croquis", "Esboço"],
  doble: ["Doble línea", "Double line", "Double trait", "Linha dupla"],
  puntada: ["Puntada", "Stitching", "Couture", "Costura"],
  cinta: ["Cinta de cine", "Film strip", "Pellicule", "Fita de cinema"],
  tinta: ["Chorro de tinta", "Ink spill", "Coulée d'encre", "Jorro de tinta"],
  oro: ["Pan de oro", "Gold leaf", "Feuille d'or", "Folha de ouro"],
  neon: ["Neón", "Neon", "Néon", "Neon"],
  arco: ["Página viva", "Living page", "Page vivante", "Página viva"],
};
const RTTIT = [
  ["Mano manchada", "Stained Hand", "Main tachée", "Mão manchada"],
  ["Aprendiz sin silla", "Chairless Apprentice", "Apprenti sans chaise", "Aprendiz sem cadeira"],
  ["Domador de Terca", "Tamer of Stubborn", "Dompteur de Têtue", "Domador da Teimosa"],
  ["Voz del barrio", "Voice of the Neighbourhood", "Voix du quartier", "Voz do bairro"],
  ["Nombre en los muros", "Name on the Walls", "Nom sur les murs", "Nome nos muros"],
  ["Rey de papel", "Paper Monarch", "Roi de papier", "Rei de papel"],
  ["Ladrón de sábanas", "Sheet Thief", "Voleur de draps", "Ladrão de lençóis"],
  ["Copista nocturno", "Night Copyist", "Copiste nocturne", "Copista noturno"],
  ["Dial de medianoche", "Midnight Dial", "Cadran de minuit", "Dial da meia-noite"],
  ["Maestro del silencio", "Keeper of Silence", "Maître du silence", "Mestre do silêncio"],
  ["Quien cayó de pie", "Landed Standing", "Retombé debout", "Quem caiu de pé"],
  ["Cicatriz con marco", "Framed Scar", "Cicatrice encadrée", "Cicatriz emoldurada"],
  ["Guardián de la lámpara", "Lamp Bearer", "Gardien de la lampe", "Guardião da lâmpada"],
  ["Eslabón de la cadena", "Link in the Chain", "Maillon de la chaîne", "Elo da corrente"],
  ["Error a propósito", "Mistake on Purpose", "Erreur exprès", "Erro de propósito"],
  ["Cuatro manos", "Four Hands", "Quatre mains", "Quatro mãos"],
  ["Contradictor del Blanco", "Contradictor of the Blank", "Contradicteur du Blanc", "Contraditor do Branco"],
  ["Dos ojos en la nada", "Two Eyes in the Void", "Deux yeux dans le vide", "Dois olhos no nada"],
  ["Última página", "Last Page", "Dernière page", "Última página"],
  ["Leyenda de Industry Art", "Legend of Industry Art", "Légende d'Industry Art", "Lenda de Industry Art"],
];
const RTCOL = [];
const RTX = {};
(() => {
  const add = (t, k, n, c, fijo) => {
    const o = { id: t + ":" + k, t, k, n, c, fijo };
    RTCOL.push(o);
    RTX[o.id] = o;
  };
  const cuatro = (s) => [s, s, s, s];
  // Lo que siempre es gratis: temas básicos y de accesibilidad, tonos de piel, todos los pelos naturales
  // y lo necesario para armar una oficina bonita desde el primer día.
  VTIN.forEach((E, i) => add("tema", "nov" + i, E.n, `linear-gradient(135deg,${E.pa} 0 45%,${E.c1} 45% 72%,${E.c2} 72%)`, i * 10 + 1));
  const BA = { historia: ["Historia", "History", "Histoire", "História"], medianoche: ["Medianoche", "Midnight", "Minuit", "Meia-noite"], cine: ["Cine clásico", "Classic cinema", "Cinéma classique", "Cinema clássico"], bosque: ["Bosque", "Forest", "Forêt", "Floresta"], papel: ["Papel", "Paper", "Papier", "Papel"] };
  const BC = { historia: "#b08a4a", medianoche: "#1b2550", cine: "#3a2a2a", bosque: "#2f5d43", papel: "#efe6d0" };
  Object.keys(BA).forEach((k) => add("tema", k, BA[k], BC[k]));
  TEMAS_ESP.concat(ESTETICAS).forEach((x) => add("tema", x[0], x[1], x[2]));
  ACCN.forEach((x, i) => i && add("ac", i, x[0], x[1]));
  Object.keys(RTMAR).forEach((k) => add("marco", k, RTMAR[k], ""));
  RTTIT.forEach((n, i) => add("tit", i, n, "", (i + 1) * 5));
  if (typeof OXPI == "undefined") return;
  Object.keys(OXMASC).forEach((k) => add("mas", k, OXMASC[k][0], OXMASC[k][1], k == "tinta" ? 2 : 0));
  Object.keys(OXEST).forEach((k) => add("est", k, OXEST[k][0], OXEST[k][1][0]));
  const desde = (t, A, n, nom, col) => A.forEach((x, i) => i >= n && add(t, i, nom(x, i), col(x, i)));
  OXAMB.forEach((x, i) => (x[0][1] == "Night" || x[0][1] == "Neon" || i == 2 || i == 3) && x[0][0] != "Arcade" && add("amb", i, x[0], i == 3 ? "#ff3ea5" : "#26305a"));
  desde("pi", OXPI, 4, (x) => x[0], (x) => `linear-gradient(135deg,${x[1]} 50%,${x[2]} 50%)`);
  desde("pa", OXPA, 4, (x) => x[0], (x) => x[1]);
  desde("mu", OXMU, 3, (x) => x[0], (x) => x[1]);
  desde("al", OXAL, 3, (x) => x[0], (x) => x[1] || "#888");
  const num = (t) => (x, i) => [RTT[t][0] + " " + (i + 1), RTT[t][1] + " " + (i + 1), RTT[t][2] + " " + (i + 1), RTT[t][3] + " " + (i + 1)];
  desde("so", OXSO, 3, num("so"), (x) => x);
  desde("ro", OXRO, 7, num("ro"), (x) => x);
  desde("pe", OXPE, 8, num("pe"), (x) => x);
  desde("es", OXES, 4, (x) => x, () => "");
  OXDE.forEach((d) => !["pla", "pos", "rel", "lam", "cua"].includes(d[0]) && add("de", d[0], d[1], ""));
  // Reparto en los 100 niveles: cada familia se extiende por toda la Ruta y ningún nivel queda vacío
  const cu = Array(101).fill(0);
  RTCOL.forEach((o) => {
    if (o.fijo) {
      o.niv = o.fijo;
      cu[o.niv]++;
    }
  });
  Object.keys(RTT).forEach((t, q) => {
    const L = RTCOL.filter((o) => o.t == t && !o.fijo);
    L.forEach((o, i) => {
      const obj = 3 + ((i + 0.35 + (q % 5) * 0.12) / L.length) * 97;
      let mejor = 3,
        mv = 1e9;
      for (let n = 3; n <= 100; n++) {
        const v = Math.abs(n - obj) + cu[n] * 6;
        if (v < mv) {
          mv = v;
          mejor = n;
        }
      }
      o.niv = mejor;
      cu[mejor]++;
    });
  });
})();
const rtNom = (o) => (Array.isArray(o.n) ? (CFG.idx ? rtx(o.n) : o.n[rtL()] || o.n[1]) : dualT9(o.n));
// Los nombres que ya estaban en el juego pasan por su propio diccionario
const dualT9 = (s) => (CFG.idi == "en" ? (CFG.idx ? trX(trTxt(s)) : trTxt(s)) : typeof trX == "function" ? trX(s) : s);
const rtTiene = (o) => rtTodo() || !!RT.own[o.id] || !!RT.comp[o.id] || !!RT.comp["pack:" + rtS(o.niv)] || rtNivDe(RT.xp) >= o.niv;
const rtLibre = (t, k) => {
  const o = RTX[t + ":" + k];
  return !o || rtTiene(o);
};
const RTPR = {};
const rtUsd = (c) => "US$ " + (c / 100).toFixed(2);
const rtPrecio = (id) => RTPR[id] || rtUsd(id == "todo" ? 300 : /^pack:/.test(id) ? 99 : /^apoyo:/.test(id) ? { 1: 100, 3: 300, 5: 500, 10: 1000 }[id.slice(6)] : RTT[(RTX[id] || {}).t || "ac"][4]);

// ---------- Usar una pieza ----------
const rtEnUso = (o) => {
  const k = String(o.k);
  if (o.t == "tema") return CFG.tema == k;
  if (o.t == "ac") return (CFG.acc | 0) == +k;
  if (o.t == "marco") return CFG.mar == k;
  if (o.t == "tit") return String(CFG.tit) == k;
  if (o.t == "mas") return CFG.mas == k;
  if (o.t == "est") return CFG.est == k;
  if (!S || S.taller) return false;
  const f = ofx();
  if (o.t == "de") return !!f.d[k];
  if (o.t == "amb") return oxAmb() == +k;
  if (o.t == "pi" || o.t == "pa") return oxRm("ofi")[o.t] == +k;
  return (f[o.t] | 0) == +k;
};
function rtUsa(o) {
  if (!rtTiene(o)) return rtFicha(o.id);
  const on9 = rtEnUso(o);
  if (o.t == "tema") CFG.tema = on9 ? "revista" : o.k;
  else if (o.t == "ac") CFG.acc = on9 ? 0 : o.k;
  else if (["marco", "tit", "mas", "est"].includes(o.t)) CFG[{ marco: "mar", tit: "tit", mas: "mas", est: "est" }[o.t]] = on9 ? "" : o.k;
  else {
    if (!S || S.taller) return toast(rl("Abre una partida para ponerlo en tu oficina", "Open a game to place it in your office", "Ouvre une partie pour l'installer", "Abra uma partida para colocar no escritório"));
    const f = ofx();
    if (o.t == "de") f.d[o.k] = on9 ? 0 : 1;
    else if (o.t == "pi" || o.t == "pa") f.rm.ofi = Object.assign(f.rm.ofi || {}, { [o.t]: +o.k });
    else f[o.t] = +o.k;
    OXS.ver++;
    OXS.rk = "";
  }
  cfgSv();
  aplicarCfg();
  toast((rtEnUso(o) ? rl("En uso: ", "In use: ", "Utilisé : ", "Em uso: ") : rl("Quitado: ", "Removed: ", "Retiré : ", "Removido: ")) + rtNom(o));
  if (S) pg();
}

// ---------- Experiencia ----------
const rtPuntos = () => {
  let p = S.t;
  S.pj.forEach((P) => {
    if (P.st >= 3 && !P.rvo && P.id >= 0) p += 8 + Math.max(0, ((P.c || 0) + (P.a || 0)) / 2 - 30) * 0.45;
  });
  return Math.round(p + (S.win | 0) * 22 + (S.lgr || []).length * 45);
};
const rtS9 = () => (S.rut = S.rut && typeof S.rut == "object" ? S.rut : { hs: 0, ev: [], en: [] });
function rtGana(n, que) {
  if (!(n > 0)) return;
  const a = rtNivDe(RT.xp);
  RT.xp += Math.round(n);
  const b = rtNivDe(RT.xp);
  if (b > a) {
    toast(rl("¡Nivel ", "Level ", "Niveau ", "Nível ") + b + rl("! Tienes una página nueva", "! You have a new page", " ! Tu as une nouvelle page", "! Você tem uma página nova"));
    try {
      if (typeof muxPremio == "function") muxPremio(1);
    } catch (e) {}
  } else if (que) toast(que + " · +" + Math.round(n) + " XP");
}
// Una partida que llega aquí por primera vez conserva lo que ya llevaba puesto
function rtAdopta() {
  if (!S || S.taller || S.rut) return;
  rtS9();
  if (S.t < 60 && !S.ofx) return;
  if (S.ofx) RTCOL.forEach((o) => rtEnUso(o) && !["tema", "ac", "marco", "tit", "mas", "est"].includes(o.t) && (RT.own[o.id] = 1));
  rtSv();
}
if (!RT.ini) {
  RT.ini = 1;
  ["tema:" + CFG.tema, "ac:" + (CFG.acc | 0)].forEach((k) => RTX[k] && (RT.own[k] = 1));
  rtSv();
}

// ---------- Encargos de Tinta: tres retos cortos a la vez ----------
const rtMed = (d) => dualT9((MD[d] || [""])[0]);
const RTEN = {
  obra: { n: (x) => rl(`Estrena ${x} obras`, `Release ${x} works`, `Sors ${x} œuvres`, `Lance ${x} obras`), v: () => S.pj.filter((P) => P.st >= 3 && !P.rvo && P.id >= 0).length, m: () => 2 + ((S.t / 260) | 0) % 4, inc: 1 },
  medio: {
    n: (x, d) => rl(`Estrena una obra de ${rtMed(d)}`, `Release a new work: ${rtMed(d)}`, `Sors une œuvre : ${rtMed(d)}`, `Lance uma obra: ${rtMed(d)}`),
    v: (d) => S.pj.filter((P) => P.st >= 3 && !P.rvo && P.id >= 0 && P.m == d).length,
    m: () => 1,
    inc: 1,
  },
  premio: { n: (x) => rl(`Gana ${x} premios más`, `Win ${x} more awards`, `Gagne ${x} prix de plus`, `Ganhe mais ${x} prêmios`), v: () => S.win | 0, m: () => 2, inc: 1 },
  fans: { n: (x) => rl(`Llega a ${nfc(x)} fans`, `Reach ${nfc(x)} fans`, `Atteins ${nfc(x)} fans`, `Chegue a ${nfc(x)} fãs`), v: () => S.fans || 0, m: () => Math.max(500, Math.ceil(((S.fans || 0) * 1.25) / 100) * 100) },
  critica: { n: (x) => rl(`Estrena una obra con ${x} de crítica o más`, `Release a work with ${x}+ from critics`, `Sors une œuvre notée ${x} ou plus par la critique`, `Lance uma obra com crítica ${x} ou mais`), v: () => S.pj.reduce((a, P) => (P.st >= 3 && !P.rvo && P.id >= 0 && P.rt >= (rtS9().t0 || 0) ? Math.max(a, P.c || 0) : a), 0), m: () => 60 + (((S.t / 104) | 0) % 6) * 5, t0: 1 },
  equipo: { n: (x) => rl(`Ten un equipo de ${x} personas`, `Have a team of ${x} people`, `Réunis une équipe de ${x} personnes`, `Tenha uma equipe de ${x} pessoas`), v: () => (S.stf || []).length, m: () => Math.min(8, (S.stf || []).length + 1), sobra: () => (S.stf || []).length >= 8 },
  logro: { n: (x) => rl(`Consigue ${x} logro más`, `Earn ${x} more achievement`, `Obtiens ${x} succès de plus`, `Consiga mais ${x} conquista`), v: () => (S.lgr || []).length, m: () => 1, inc: 1 },
  anio: { n: (x) => rl(`Mantén el estudio abierto ${x} años más`, `Keep the studio open for ${x} more years`, `Garde le studio ouvert ${x} ans de plus`, `Mantenha o estúdio aberto por mais ${x} anos`), v: () => Math.floor(S.t / 52), m: () => 3, inc: 1 },
};
function rtEncargos() {
  const R = rtS9();
  R.en = Array.isArray(R.en) ? R.en.filter((e) => e && RTEN[e.k]) : [];
  const K = Object.keys(RTEN);
  let g = 0;
  while (R.en.length < 3 && g++ < 30) {
    R.n = (R.n | 0) + 1;
    const k = K[(R.n * 5 + (S.y0 % 7) + g) % K.length],
      E = RTEN[k];
    if (R.en.some((e) => e.k == k) || (E.sobra && E.sobra())) continue;
    const d = k == "medio" ? (R.n * 7 + S.y0) % 6 : 0;
    if (k == "medio" && !rtMedioOk(d)) continue;
    if (E.t0) R.t0 = S.t;
    const b = E.inc ? E.v(d) : 0;
    R.en.push({ k, d, b, x: E.m() });
  }
}
const rtMedioOk = (d) => {
  try {
    return !!MD[d] && [1895, 1936, 1962, 0, 0, 0][d] <= yr();
  } catch (e) {
    return false;
  }
};
const rtEnV = (e) => Math.max(0, RTEN[e.k].v(e.d) - (e.b || 0));
on("semana", () => {
  if (!S || S.taller) return;
  const R = rtS9(),
    p = rtPuntos();
  if (p > (R.hs || 0)) {
    // Lo que pasa de 400 puntos en un mismo año cuenta un cuarto: importa más crear bien que sacar por sacar
    const y = yr(),
      d = p - (R.hs || 0);
    if (R.ay != y) {
      R.ay = y;
      R.ag = 0;
    }
    const lib = R.hs ? Math.max(0, 400 - (R.ag || 0)) : 4e5;
    R.ag = (R.ag || 0) + (R.hs ? d : 0);
    R.rs = (R.rs || 0) + Math.min(d, lib) + Math.max(0, d - lib) * 0.25;
    rtGana(Math.floor(R.rs));
    R.rs -= Math.floor(R.rs);
    R.hs = p;
  }
  if (S.t % 4 == 0) {
    rtEncargos();
    R.en = R.en.filter((e) => {
      if (rtEnV(e) < e.x) return true;
      rtGana(50 + rtNivDe(RT.xp) * 3, rl("Encargo cumplido", "Task complete", "Mission accomplie", "Tarefa concluída"));
      return false;
    });
    rtEncargos();
    rtSv();
  }
  // Páginas canónicas: la gran historia pasa por tu estudio
  if (S.t % 52 == 20) {
    const y = yr(),
      i = RTC.findIndex((c) => c.y == y);
    if (i >= 0 && !(R.ev || (R.ev = [])).includes(i)) {
      R.ev.push(i);
      R.pe = i;
      if (y == 2300) rtFinal();
      if (CFG.pag !== 0) autoOff();
    }
  }
});
// Llegar a 2300 cierra la Ruta: quien recorrió tres siglos o más lo tiene todo
function rtFinal() {
  const n = Math.round(100 * Math.min(1, (2300 - S.y0) / 300));
  if (RT.xp < rtPide(n)) RT.xp = rtPide(n);
  rtSv();
}

// ---------- Anuncios: uno por nivel, solo en la versión gratis ----------
const RTA = { ult: 0, fin: null, h: null };
function rtAnuncio(fin) {
  const ya = Date.now();
  if (rtTodo() || ya - RTA.ult < 45000) return fin();
  RTA.ult = ya;
  const B = window.AndroidBridge,
    I = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iaAnuncio;
  RTA.fin = () => {
    clearTimeout(RTA.h);
    RTA.fin = null;
    RT.anu++;
    rtSv();
    fin();
  };
  if (B && typeof B.anuncio == "function") {
    // La app avisa con iaAnuncio() al cerrarse el anuncio, o enseguida si no hay ninguno (sin conexión)
    RTA.h = setTimeout(() => RTA.fin && RTA.fin(), 120000);
    try {
      B.anuncio();
    } catch (e) {
      RTA.fin();
    }
    return;
  }
  if (I) {
    RTA.h = setTimeout(() => RTA.fin && RTA.fin(), 120000);
    I.postMessage("nivel");
    return;
  }
  if (typeof window.IA_ANUNCIO_WEB == "function") return window.IA_ANUNCIO_WEB(() => RTA.fin && RTA.fin());
  rtCasa();
}
window.iaAnuncio = () => RTA.fin && RTA.fin();
// Sin red de anuncios conectada se muestra un aviso propio del juego, que se cierra cuando quieras
function rtCasa() {
  const d = document.createElement("div");
  d.className = "rt-casa";
  d.setAttribute("role", "dialog");
  d.setAttribute("translate", rtNo());
  d.innerHTML = `<div class="rt-casa9"><small>${rl("Un mensaje de Industry Art", "A message from Industry Art", "Un message d'Industry Art", "Uma mensagem de Industry Art")}</small>${vineta(["puerta", "multitud", "teatro", "imprenta"][RT.anu % 4], rtS(rtNivDe(RT.xp)), 900 + RT.anu)}<b>${rl("Este juego lo hace una sola persona", "This game is made by one person", "Ce jeu est fait par une seule personne", "Este jogo é feito por uma só pessoa")}</b><p>${rl("Si te gusta, puedes apoyarlo o desbloquearlo entero, sin anuncios y para siempre. Y si no, sigue jugando: todo se gana igual.", "If you like it, you can support it or unlock everything, ad-free, forever. And if not, keep playing: everything can be earned anyway.", "S'il te plaît, tu peux le soutenir ou tout débloquer, sans publicité et pour toujours. Sinon, continue à jouer : tout se gagne quand même.", "Se você gosta, pode apoiar ou desbloquear tudo, sem anúncios e para sempre. Se não, continue jogando: tudo se ganha do mesmo jeito.")}</p><div class="bts"><button class="b a" data-rt="sigue">${rl("Seguir jugando", "Keep playing", "Continuer", "Continuar jogando")}</button><button class="b" data-rt="ver">${rl("Ver cómo apoyar", "See how to support", "Voir comment soutenir", "Ver como apoiar")}</button></div></div>`;
  d.addEventListener("click", (e) => {
    const b = e.target.closest("[data-rt]");
    if (!b) return;
    d.remove();
    if (RTA.fin) RTA.fin();
    if (b.dataset.rt == "ver") ACT["rttienda"]("");
  });
  document.body.appendChild(d);
  const b = d.querySelector(".b.a");
  if (b) b.focus();
}

// ---------- Compras ----------
const rtTiendaOk = () => {
  const B = window.AndroidBridge;
  return !!((B && typeof B.comprar == "function") || (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iaTienda));
};
const rtSku = (id) => id.replace(":", "_").toLowerCase().replace(/[^a-z0-9_.]/g, "_");
const rtDeSku = (s) => (s == "todo" ? "todo" : /^(pack|apoyo)_/.test(s) ? s.replace("_", ":") : (RTCOL.find((o) => rtSku(o.id) == s) || {}).id);
ACT["rtcompra"] = (id) => {
  if (!rtTiendaOk()) return rtDonde();
  const s = rtSku(id);
  if (window.AndroidBridge && AndroidBridge.comprar) AndroidBridge.comprar(s);
  else window.webkit.messageHandlers.iaTienda.postMessage({ comprar: s });
};
ACT["rtrest"] = () => {
  if (!rtTiendaOk()) return rtDonde();
  if (window.AndroidBridge && AndroidBridge.restaurar) AndroidBridge.restaurar();
  else window.webkit.messageHandlers.iaTienda.postMessage({ restaurar: 1 });
  toast(rl("Buscando tus compras…", "Looking for your purchases…", "Recherche de tes achats…", "Procurando suas compras…"));
};
// La app nativa confirma con la lista de productos ya pagados: {"skus":["todo"],"nueva":1}
window.iaCompra = (j) => {
  let o = j;
  try {
    if (typeof j == "string") o = JSON.parse(j);
  } catch (e) {
    return;
  }
  if (!o || !Array.isArray(o.skus)) return;
  let don = 0,
    n = 0;
  o.skus.forEach((s) => {
    const id = rtDeSku(String(s));
    if (!id) return;
    n++;
    if (id == "todo") RT.all = 1;
    else if (/^apoyo:/.test(id)) don = 1;
    else RT.comp[id] = 1;
  });
  // quita: 1 = la lista de la tienda está completa; lo que ya no aparece (un reembolso) se retira
  if (o.quita) {
    const q = new Set(o.skus.map((s) => rtDeSku(String(s))));
    if (!q.has("todo")) RT.all = 0;
    Object.keys(RT.comp).forEach((id) => q.has(id) || delete RT.comp[id]);
  }
  if (don) RT.don = (RT.don | 0) + 1;
  rtSv();
  if (o.nueva && n) toast(don ? rl("¡Gracias por apoyar el juego!", "Thank you for supporting the game!", "Merci de soutenir le jeu !", "Obrigado por apoiar o jogo!") : rl("Listo: ya es tuyo para siempre", "Done: it's yours forever", "C'est fait : c'est à toi pour toujours", "Pronto: é seu para sempre"));
  if (o.nueva && hojaAbierta()) ACT["rttienda"]("");
};
// Lo que cuenta la tienda: "sin" (no disponible), "espera" (pago pendiente) o "error"
window.iaTiendaMsg = (k) =>
  toast(
    k == "espera"
      ? rl("Tu pago está pendiente: llegará solo cuando se confirme", "Your payment is pending: it will arrive once confirmed", "Ton paiement est en attente : il arrivera une fois confirmé", "Seu pagamento está pendente: chegará quando for confirmado")
      : rl("La tienda no está disponible ahora. No se cobró nada", "The store isn't available right now. You weren't charged", "La boutique n'est pas disponible. Rien n'a été débité", "A loja não está disponível agora. Nada foi cobrado"),
  );
setTimeout(() => {
  // La tienda puede contestar antes de que el juego cargue: se vuelve a preguntar qué está pagado
  if (window.AndroidBridge && AndroidBridge.restaurar) AndroidBridge.restaurar();
  if (window.AndroidBridge && AndroidBridge.precios) AndroidBridge.precios(JSON.stringify(["todo", ...[1, 3, 5, 10].map((n) => "apoyo_" + n), ...RTH.map((_, i) => "pack_" + i), ...RTCOL.map((o) => rtSku(o.id))]));
}, 1500);
window.iaPrecios = (j) => {
  try {
    const o = typeof j == "string" ? JSON.parse(j) : j;
    Object.keys(o).forEach((s) => rtDeSku(s) && (RTPR[rtDeSku(s)] = String(o[s]).slice(0, 24)));
  } catch (e) {}
};
const RTTI = [
  ["play", "Google Play"],
  ["ios", "App Store"],
  ["steam", "Steam"],
  ["epic", "Epic Games Store"],
  ["microsoft", "Microsoft Store"],
  ["amazon", "Amazon"],
];
const rtUrl = (u) => (/^https:\/\/[^\s"'<>]+$/.test(u || "") ? u : "");
function rtDonde() {
  op(
    `<div class="c rt" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("Dónde conseguirlo", "Where to get it", "Où l'obtenir", "Onde conseguir")}</h2><span class="bts">${btx()}</span></div><p>${rl("Las compras se hacen en las tiendas de cada dispositivo. Aquí puedes ganarlo todo jugando, sin pagar.", "Purchases are made in each device's store. Here you can earn everything by playing, without paying.", "Les achats se font dans la boutique de chaque appareil. Ici, tu peux tout gagner en jouant, sans payer.", "As compras são feitas na loja de cada aparelho. Aqui você pode ganhar tudo jogando, sem pagar.")}</p><div class="rt-ti">${RTTI.map((x) => (rtUrl(RTENL[x[0]]) ? `<a class="b" href="${esc(RTENL[x[0]])}" target="_blank" rel="noopener noreferrer">${x[1]}</a>` : `<span class="b off">${x[1]} · ${rl("pronto", "soon", "bientôt", "em breve")}</span>`)).join("")}</div>${["win", "mac", "linux", "apk"].some((k) => rtUrl(RTENL[k])) ? `<h3>${rl("Descarga directa", "Direct download", "Téléchargement direct", "Download direto")}</h3><div class="rt-ti">${[["win", "Windows"], ["mac", "Mac"], ["linux", "Linux"], ["apk", "Android (APK)"]].filter((x) => rtUrl(RTENL[x[0]])).map((x) => `<a class="b" href="${esc(RTENL[x[0]])}" rel="noopener noreferrer">${x[1]}</a>`).join("")}</div>` : ""}${rtUrl(RTENL.donar) ? `<a class="b a" href="${esc(RTENL.donar)}" target="_blank" rel="noopener noreferrer">${rl("Donar al proyecto", "Donate to the project", "Faire un don", "Doar ao projeto")}</a>` : ""}</div>`,
  );
}

// ---------- Páginas de cómic ----------
const rtTit = (o) => `<span class="rt-sw t-${o.t}" style="--c:${o.c || "var(--a)"}">${ofPieza(o)}</span>`;
// Dónde mira el segundo cuadro de cada escena: el detalle que cuenta la historia
const RTFO = { mano: [132, 150], escritorio: [212, 112], puerta: [166, 104], hojas: [150, 92], multitud: [160, 110], duelo: [246, 60], ciudad: [170, 160], blanco: [226, 94], ojo: [160, 100], firma: [250, 84], imprenta: [160, 104], teatro: [160, 90], azotea: [138, 100], tormenta: [212, 90], tren: [170, 124], archivo: [172, 124], radio: [206, 96], concierto: [156, 80], mar: [220, 166], maquina: [232, 86], espacio: [128, 104] };
function rtPaginaH(k, est, sem, cab, tit, txt) {
  // Corta el texto en dos cartuchos, como en una novela gráfica
  const F = txt.match(/[^.!?…。！？]+[.!?…。！？»”"']*\s*/g) || [txt],
    c = Math.max(1, Math.ceil(F.length / 2)),
    a = F.slice(0, c).join("").trim(),
    b = F.slice(c).join("").trim(),
    f = RTFO[k] || [160, 100],
    an = 92 + (sem % 3) * 22,
    z = [f[0] - an / 2, f[1] - an * 0.3125, an];
  return `<div class="rt-pag l${sem % 3} e${est}"><div class="rt-v v1">${vineta(k, est, sem)}<span class="rt-cab">${cab}</span></div><div class="rt-tit"><h2>${tit}</h2></div><p class="rt-cap c1">${a}</p>${b ? `<div class="rt-v v2">${vineta(k, est, sem, z)}</div><p class="rt-cap c2">${b}</p>` : ""}</div>`;
}
const rtPagN = (n) => {
  const P = rtPag(n),
    s = rtS(n);
  return rtPaginaH(P.k, s, n, `${rl("Temporada", "Season", "Saison", "Temporada")} ${s + 1} · ${rl("Página", "Page", "Page", "Página")} ${n}`, esc(rtx(P.n)), esc(rtLlena(rtx(P.x))));
};
ACT["rtpag"] = (v) => {
  const [n0, m] = String(v).split("|"),
    n = +n0,
    nuevo = m == "n",
    L = RTCOL.filter((o) => o.niv == n),
    s = rtS(n),
    ult = n % 10 == 0;
  if (nuevo && n % 10 == 1) muxTemporada(s);
  op(
    `<div class="rt rt-hoja" translate="${rtNo()}">${n % 10 == 1 ? `<div class="rt-temp e${s}"><small>${rl("Temporada", "Season", "Saison", "Temporada")} ${s + 1}</small><b>${esc(rtx(RTH[s].n))}</b><i>${esc(rtx(RTH[s].l))}</i></div>` : ""}${rtPagN(n)}<div class="rt-prem"><b>${nuevo ? rl("Tu recompensa", "Your reward", "Ta récompense", "Sua recompensa") : rl("Recompensa de esta página", "This page's reward", "Récompense de cette page", "Recompensa desta página")}</b>${L.map((o) => `<div class="fila"><span>${rtTit(o)} <b>${esc(rtNom(o))}</b><small class="m">${rl(...RTT[o.t].slice(0, 4))}</small></span>${rtTiene(o) ? bt("rtusa", o.id, rtEnUso(o) ? rl("Quitar", "Remove", "Retirer", "Tirar") : rl("Usar", "Use", "Utiliser", "Usar")) : `<span class="m">${rl("Nivel", "Level", "Niveau", "Nível")} ${o.niv}</span>`}</div>`).join("")}</div>${ult ? `<p class="m">${rl("Fin de la temporada", "End of season", "Fin de la saison", "Fim da temporada")} ${s + 1}. ${n < 100 ? rl("La tinta cambia en la próxima página.", "The ink changes on the next page.", "L'encre change à la prochaine page.", "A tinta muda na próxima página.") : rl("La historia sigue mientras sigas creando.", "The story goes on for as long as you keep creating.", "L'histoire continue tant que tu crées.", "A história continua enquanto você criar.")}</p>` : ""}<div class="bts">${nuevo ? bt("rtsig", n, rl("Continuar", "Continue", "Continuer", "Continuar"), "a") : bt("ruta", "", rl("Volver a La Ruta", "Back to The Route", "Retour à La Route", "Voltar à Rota"), "a") + btx()}</div></div>`,
    nuevo,
  );
};
// Continuar: primero se lee la página, luego va el anuncio (si toca) y se sigue
ACT["rtsig"] = (v) => {
  RT.vis = Math.max(RT.vis, +v);
  rtSv();
  cx();
  rtAnuncio(() => {
    if (S) pg();
    else mn();
  });
};
ACT["rtnueva"] = () => {
  autoOff();
  const lv = rtNivDe(RT.xp);
  if (S && S.rut && S.rut.pe != null) return rtCanon(S.rut.pe);
  if (lv <= RT.vis) return ACT["ruta"]();
  // Al traer una partida larga de una versión anterior no se obliga a leer todo de corrido
  if (lv - RT.vis > 6) {
    RT.vis = lv - 1;
    rtSv();
    toast(rl("Las páginas anteriores te esperan en La Ruta", "Earlier pages are waiting for you in The Route", "Les pages précédentes t'attendent dans La Route", "As páginas anteriores esperam por você na Rota"));
  }
  ACT["rtpag"](RT.vis + 1 + "|n");
};
const RTEF = {
  f: () => rl("+ fans", "+ fans", "+ fans", "+ fãs"),
  c: () => rl("+ caja", "+ cash", "+ caisse", "+ caixa"),
  x: () => rl("+ experiencia", "+ experience", "+ expérience", "+ experiência"),
};
// La tinta de una página canónica es la de su siglo
function rtTinta(y) {
  return y < 1790 ? 0 : y < 1870 ? 1 : y < 1915 ? 2 : y < 1935 ? 3 : y < 1952 ? 4 : y < 1975 ? 5 : y < 1992 ? 6 : y < 2060 ? 7 : y < 2150 ? 8 : 9;
}
function rtCanon(i) {
  const C = RTC[i];
  if (!C) return;
  op(
    `<div class="rt rt-hoja" translate="${rtNo()}">${rtPaginaH(C.k, rtTinta(C.y), 200 + i, String(C.y) + " · " + rl("Página canónica", "Canon page", "Page canonique", "Página canônica"), esc(rtx(C.n)), esc(rtLlena(rtx(C.x))))}<div class="rt-el">${[0, 1].map((q) => `<button class="b${q ? "" : " a"}" data-a="rtel" data-v="${i}|${q}"><span><b>${esc(rtx(C.o[q]))}</b><small>${RTEF[C.e[q]]()}</small></span></button>`).join("")}</div></div>`,
    true,
  );
}
ACT["rtel"] = (v) => {
  const [i, q] = String(v).split("|").map(Number),
    C = RTC[i],
    R = rtS9();
  if (!C || R.pe !== i) return cx();
  R.pe = null;
  const e = C.e[q];
  let t = "";
  if (e == "f") t = "+" + nfc(vcFans(Math.max(40, (S.fans || 0) * 0.03))) + " fans";
  else if (e == "c") {
    const m = Math.round(Math.max(TB(medBase()) * 0.02, Math.min(Math.max(0, S.cash) * 0.02, TB(medBase()) * 0.5)));
    gana("otros", m);
    t = "+" + fm(m);
  } else {
    t = "+" + (60 + rtNivDe(RT.xp) * 4) + " XP";
    rtGana(60 + rtNivDe(RT.xp) * 4);
    rtSv();
  }
  (R.el = R.el || []).push([i, q]);
  cx();
  pg();
  toast(rtx(C.o[q]) + " · " + t);
};

// ---------- Pantallas ----------
const rtBarra = () => {
  const n = rtNivDe(RT.xp),
    a = rtPide(n),
    b = rtPide(Math.min(100, n + 1)),
    p = n >= 100 ? 100 : Math.round(((RT.xp - a) / Math.max(1, b - a)) * 100);
  return `<div class="rt-xp" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="XP"><i style="width:${p}%"></i><small>${n >= 100 ? rl("Ruta completa", "Route complete", "Route terminée", "Rota completa") : `${RT.xp - a} / ${b - a} XP`}</small></div>`;
};
let RTSE = -1;
ACT["ruta"] = (v) => {
  const n = rtNivDe(RT.xp);
  if (v !== "" && v != null) RTSE = +v;
  if (RTSE < 0 || RTSE > 9) RTSE = rtS(Math.max(1, Math.min(100, n)));
  const s = RTSE,
    lee = (i) => i <= n || rtTodo() || !!RT.comp["pack:" + rtS(i)];
  op(
    `<div class="c rt" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("La Ruta", "The Route", "La Route", "A Rota")}</h2><span class="bts">${btx()}</span></div><div class="rt-niv"><b class="rt-num">${n}</b><div><b>${esc(CFG.tit !== "" && CFG.tit != null && RTTIT[CFG.tit] ? rtx(RTTIT[CFG.tit]) : rl("Sin título todavía", "No title yet", "Pas encore de titre", "Ainda sem título"))}</b>${rtBarra()}</div></div>${S && !S.taller ? `<label class="m">${rl("Encargos de Tinta", "Ink's tasks", "Missions d'Encre", "Tarefas da Tinta")}</label>${rtEnH()}` : ""}
<label class="m">${rl("Temporadas", "Seasons", "Saisons", "Temporadas")}</label><div class="rt-ses">${RTH.map((t, i) => `<button class="e${i}${i == s ? " on" : ""}" data-a="ruta" data-v="${i}" aria-pressed="${i == s}"><i>${i + 1}</i></button>`).join("")}</div>
<div class="rt-temp e${s}">${vineta(RTH[s].p[9][0] == "firma" ? RTH[s].p[[7, 0, 0, 1, 0, 1, 6, 6, 6, 1][s]][0] : "mano", s, 500 + s)}<div><small>${rl("Temporada", "Season", "Saison", "Temporada")} ${s + 1} · ${esc(rtx(VTIN[s].n))}</small><b>${esc(rtx(RTH[s].n))}</b><i>${esc(rtx(RTH[s].l))}</i></div></div>
${lee(s * 10 + 1) ? `<div class="bts">${bt("cine", "t|" + s, "▶ " + rl("Apertura", "Opening", "Ouverture", "Abertura"))}${lee(s * 10 + 10) ? bt("cine", "f|" + s, "▶ " + rl("Cierre", "Finale", "Final", "Encerramento")) : ""}${bt("vvmus", "", rl("Museo del diseño", "Design museum", "Musée du design", "Museu do design"))}</div>` : ""}
<div class="rt-lis">${RTH[s].p.map((p, j) => {
      const i = s * 10 + j + 1,
        ok = lee(i),
        L = RTCOL.filter((o) => o.niv == i);
      return `<button class="rt-it${ok ? "" : " no"}${i == n + 1 ? " sig" : ""}" data-a="${ok ? "rtpag" : "rtfal"}" data-v="${i}"><i>${i}</i><span><b>${ok ? esc(rtx(p[1])) : "· · ·"}</b><small>${L.map((o) => esc(rtNom(o))).join(" · ")}</small></span>${L.slice(0, 3).map(rtTit).join("")}</button>`;
    }).join("")}</div>
<div class="bts">${bt("rtcol", "", rl("Mi colección", "My collection", "Ma collection", "Minha coleção"), "a")}${bt("rttienda", "", rl("Tienda", "Shop", "Boutique", "Loja"))}${bt("rtepoca", s, rl("Empezar una partida en esta época", "Start a game in this era", "Commencer une partie à cette époque", "Começar uma partida nesta época"))}</div><p class="m">${rl("Ganas experiencia con cada semana, estreno, premio, logro y encargo. Suma en todas tus partidas. Al llegar a 2300 tras tres siglos de estudio, lo tienes todo.", "You earn experience with every week, release, award, achievement and task. It adds up across all your games. Reach 2300 after three centuries of studio and you own everything.", "Tu gagnes de l'expérience à chaque semaine, sortie, prix, succès et mission. Elle s'additionne dans toutes tes parties. Atteins 2300 après trois siècles de studio et tout est à toi.", "Você ganha experiência a cada semana, estreia, prêmio, conquista e tarefa. Ela soma em todas as suas partidas. Chegue a 2300 depois de três séculos de estúdio e tudo será seu.")}</p></div>`,
  );
};
const rtEnH = () => {
  rtEncargos();
  return `<div class="rt-enc">${rtS9().en.map((e) => { const v = Math.min(e.x, rtEnV(e)); return `<div><span>${esc(RTEN[e.k].n(e.x, e.d))}</span><small>${nfc(v)} / ${nfc(e.x)}</small><i style="--v:${Math.round((v / e.x) * 100)}%"></i></div>`; }).join("")}</div>`;
};
ACT["rtfal"] = (v) => toast(rl("Se abre en el nivel ", "Unlocks at level ", "S'ouvre au niveau ", "Abre no nível ") + v);
// Cada temporada tiene su época de partida
const RTEP = [1700, 1760, 1880, 1925, 1950, 1929, 1965, 2024, 2110, 2200];
ACT["rtepoca"] = (s) => {
  if (S) return toast(rl("Guarda y sal de esta partida para empezar otra", "Save and leave this game to start another", "Sauvegarde et quitte cette partie pour en commencer une autre", "Salve e saia desta partida para começar outra"));
  ACT["new"]();
  PV.y = RTEP[+s] || 1925;
  const e = document.getElementById("ny");
  if (e) e.value = PV.y;
  if (typeof pv == "function") pv();
  toast(rl("Época sugerida: ", "Suggested era: ", "Époque suggérée : ", "Época sugerida: ") + PV.y);
};
let RTCF = "tema";
const rtCarta = (o) => {
  const ok = rtTiene(o);
  return `<button class="rt-ca${ok ? "" : " no"}${ok && rtEnUso(o) ? " on" : ""}" data-a="${ok ? "rtusa" : "rtver"}" data-v="${o.id}">${rtTit(o)}<b>${esc(rtNom(o))}</b><small>${ok ? (rtEnUso(o) ? rl("En uso", "In use", "Utilisé", "Em uso") : rl("Tuyo", "Yours", "À toi", "Seu")) : rl("Nivel", "Level", "Niveau", "Nível") + " " + o.niv}</small></button>`;
};
const rtFam = (a) => `<div class="chips rt-fam">${Object.keys(RTT).map((t) => `<button class="ch${RTCF == t ? " on" : ""}" data-a="${a}" data-v="${t}">${rl(...RTT[t].slice(0, 4))}</button>`).join("")}</div>`;
ACT["rtcol"] = (v) => {
  if (v) RTCF = v;
  const L = RTCOL.filter((o) => o.t == RTCF).sort((a, b) => a.niv - b.niv),
    n = RTCOL.filter(rtTiene).length;
  op(`<div class="c rt" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("Mi colección", "My collection", "Ma collection", "Minha coleção")}</h2><span class="bts">${btx()}</span></div><p class="m">${n} / ${RTCOL.length} · ${rl("Toca una pieza para usarla.", "Tap an item to use it.", "Touche un objet pour l'utiliser.", "Toque numa peça para usar.")}</p>${rtFam("rtcol")}<div class="rt-gr">${L.map(rtCarta).join("")}</div><div class="bts">${bt("ruta", "", rl("La Ruta", "The Route", "La Route", "A Rota"))}${bt("rttienda", "", rl("Tienda", "Shop", "Boutique", "Loja"))}</div></div>`);
};
ACT["rtusa"] = (id) => {
  const o = RTX[id],
    h = hojaAbierta();
  if (!o) return;
  const enCol = !!document.querySelector("#md .rt-gr"),
    pag = document.querySelector('#md [data-a="rtsig"]');
  rtUsa(o);
  if (!h || !rtTiene(o)) return;
  if (enCol) ACT["rtcol"](o.t);
  else if (pag) ACT["rtpag"](pag.dataset.v + "|n");
  else ACT["rtpag"](String(o.niv));
};
function rtFicha(id) {
  const o = RTX[id];
  if (!o) return;
  const s = rtS(o.niv);
  op(`<div class="c rt" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rtTit(o)} ${esc(rtNom(o))}</h2><span class="bts">${btx()}</span></div><p>${rl(...RTT[o.t].slice(0, 4))} · ${rl("Temporada", "Season", "Saison", "Temporada")} ${s + 1}, «${esc(rtx(RTH[s].n))}»</p><p><b>${rl("Se gana jugando al llegar al nivel ", "Earned by playing: reach level ", "Se gagne en jouant : atteins le niveau ", "Ganha-se jogando: chegue ao nível ")}${o.niv}.</b> ${rl("Vas en el ", "You're at ", "Tu es au ", "Você está no ")}${rtNivDe(RT.xp)}.</p>${rtBarra()}<label class="m">${rl("O tenlo ya", "Or get it now", "Ou obtiens-le maintenant", "Ou tenha agora")}</label>${rtFilaC(o.id, esc(rtNom(o)))}${rtFilaC("pack:" + s, rl("Temporada", "Season", "Saison", "Temporada") + " " + (s + 1) + " · " + RTCOL.filter((x) => rtS(x.niv) == s).length + " " + rl("piezas y sus páginas", "items and its pages", "objets et ses pages", "peças e suas páginas"))}${rtFilaC("todo", rl("Todo el juego, sin anuncios", "The whole game, ad-free", "Tout le jeu, sans publicité", "O jogo inteiro, sem anúncios"), 1)}<div class="bts">${bt("ruta", s, rl("Ver La Ruta", "See The Route", "Voir La Route", "Ver a Rota"))}</div></div>`);
}
ACT["rtver"] = (id) => rtFicha(id);
const rtFilaC = (id, t, a) => `<div class="fila rt-fc"><span>${t}</span><button class="b${a ? " a" : ""}" data-a="rtcompra" data-v="${id}">${esc(rtPrecio(id))}</button></div>`;
ACT["rttienda"] = (v) => {
  if (v) RTCF = v;
  const L = RTCOL.filter((o) => o.t == RTCF && !rtTiene(o)).sort((a, b) => a.niv - b.niv);
  op(
    `<div class="c rt" translate="${rtNo()}"><div class="k"><h2 style="margin:0">${rl("Tienda", "Shop", "Boutique", "Loja")}</h2><span class="bts">${btx()}</span></div>${
      rtTodo()
        ? `<p><b>${rl("Lo tienes todo.", "You own everything.", "Tout est à toi.", "Você tem tudo.")}</b> ${rl("Sin anuncios y para siempre. Gracias.", "Ad-free, forever. Thank you.", "Sans publicité et pour toujours. Merci.", "Sem anúncios e para sempre. Obrigado.")}</p>`
        : `<div class="rt-of">${vineta("multitud", 9, 77)}<div><b>${rl("Industry Art completo", "The complete Industry Art", "Industry Art complet", "Industry Art completo")}</b><small>${rl("Todas las piezas y temporadas, sin anuncios, para siempre. Un solo pago.", "Every item and season, ad-free, forever. One payment.", "Tous les objets et saisons, sans publicité, pour toujours. Un seul paiement.", "Todas as peças e temporadas, sem anúncios, para sempre. Um só pagamento.")}</small><button class="b a" data-a="rtcompra" data-v="todo">${esc(rtPrecio("todo"))}</button></div></div><p class="m">${rl("Nada es solo de pago: todo lo de esta tienda también se gana jugando.", "Nothing is pay-only: everything in this shop can also be earned by playing.", "Rien n'est réservé aux payants : tout se gagne aussi en jouant.", "Nada é só pago: tudo desta loja também se ganha jogando.")}</p><label class="m">${rl("Temporadas", "Seasons", "Saisons", "Temporadas")}</label>${RTH.map((t, i) => (RT.comp["pack:" + i] ? "" : rtFilaC("pack:" + i, `${i + 1}. ${esc(rtx(t.n))}`))).join("")}<label class="m">${rl("Pieza por pieza", "Item by item", "À l'unité", "Peça por peça")}</label>${rtFam("rttienda")}${L.map((o) => rtFilaC(o.id, `${rtTit(o)} ${esc(rtNom(o))} <small class="m">${rl("o nivel", "or level", "ou niveau", "ou nível")} ${o.niv}</small>`)).join("") || `<p class="m">${rl("Ya tienes todo lo de esta familia.", "You already own this whole set.", "Tu as déjà toute cette famille.", "Você já tem tudo desta família.")}</p>`}`
    }${RTPLAN == "completo" ? "" : `<h3>${rl("Apoyar al autor", "Support the author", "Soutenir l'auteur", "Apoiar o autor")}</h3><p class="m">${rl("Un aporte voluntario. No da ventajas: solo ayuda a que el juego siga.", "A voluntary contribution. It gives no advantage: it just helps the game go on.", "Une contribution volontaire. Elle ne donne aucun avantage : elle aide juste le jeu à continuer.", "Uma contribuição voluntária. Não dá vantagem: só ajuda o jogo a continuar.")}</p><div class="bts">${rtTiendaOk() ? [1, 3, 5, 10].map((x) => `<button class="b" data-a="rtcompra" data-v="apoyo:${x}">${esc(rtPrecio("apoyo:" + x))}</button>`).join("") : bt("rtdonde", "", rl("Ver opciones", "See options", "Voir les options", "Ver opções"))}</div>${rtTiendaOk() ? `<div class="bts">${bt("rtrest", "", rl("Restaurar compras", "Restore purchases", "Restaurer les achats", "Restaurar compras"))}</div>` : ""}`}</div>`,
  );
};
ACT["rtdonde"] = () => rtDonde();

// ---------- Candados en los selectores de siempre ----------
const rtClave = (a, v) => {
  if (a == "cfgt") return "tema:" + v;
  if (a == "cfgac") return "ac:" + v;
  if (a == "oxdeco") return "de:" + v;
  if (a == "oxset") return String(v).replace("|", ":");
  return "";
};
["cfgt", "cfgac", "oxdeco", "oxset"].forEach((a) => {
  const f = ACT[a];
  if (!f) return;
  ACT[a] = function (v) {
    const o = RTX[rtClave(a, v)];
    // Se puede quitar siempre; para poner algo hay que tenerlo
    if (o && !rtTiene(o) && !rtEnUso(o)) return rtFicha(o.id);
    return f.apply(this, arguments);
  };
});
function rtCandados() {
  const h = document.querySelector("#md .hoja");
  if (!h || rtTodo()) return;
  h.querySelectorAll('[data-a="cfgt"],[data-a="cfgac"],[data-a="oxdeco"],[data-a="oxset"]').forEach((b) => {
    const o = RTX[rtClave(b.dataset.a, b.dataset.v)];
    if (!o || rtTiene(o) || b.querySelector(".rt-l")) return;
    b.classList.add("rt-no");
    b.insertAdjacentHTML("beforeend", `<small class="rt-l" translate="${rtNo()}">${rl("nv", "lv", "nv", "nv")} ${o.niv}</small>`);
  });
}
const op0rt = op;
op = function () {
  const r = op0rt.apply(this, arguments);
  rtCandados();
  return r;
};
const ajM0rt = ajM;
ajM = function () {
  const r = ajM0rt.apply(this, arguments),
    h = document.querySelector("#md .hoja"),
    a = h && h.querySelector('[data-a="cfgt"]');
  if (a && !h.querySelector(".rt-aj")) {
    const c = (k, n, t) => `<button class="ch${CFG.tema == k ? " on" : ""}" data-a="cfgt" data-v="${k}">${t ? `<i class="rt-p" style="background:${t}"></i>` : ""}${n}</button>`;
    a.parentNode.insertAdjacentHTML(
      "beforebegin",
      `<div class="rt-aj" translate="${rtNo()}"><label class="m">${rl("Diseño vivo", "Living design", "Design vivant", "Design vivo")}</label><div class="chips"><button class="ch${vvOn() ? " on" : ""}" data-a="vvon" data-v="1">${rl("Cambia con el tiempo", "Changes over time", "Change avec le temps", "Muda com o tempo")}</button><button class="ch${vvOn() ? "" : " on"}" data-a="vvon" data-v="0">${rl("Siempre igual", "Always the same", "Toujours pareil", "Sempre igual")}</button><button class="ch" data-a="vvmus" data-v="">${rl("Museo del diseño", "Design museum", "Musée du design", "Museu do design")}</button></div><div class="m">${rl("El diseño principal se viste con la corriente artística del año, la estación, tu medio más fuerte y lo que le pasa a tu estudio.", "The main design takes on the art style of the year, the season, your strongest medium and whatever is happening to your studio.", "Le design principal prend le style de l'année, la saison, ton média le plus fort et ce qui arrive à ton studio.", "O design principal veste o estilo do ano, a estação, sua mídia mais forte e o que acontece com o seu estúdio.")}</div><label class="m">${rl("Cinemáticas", "Cutscenes", "Cinématiques", "Cinemáticas")}</label><div class="chips"><button class="ch${CFG.cine !== 0 ? " on" : ""}" data-a="cineon" data-v="1">${rl("Sí", "Yes", "Oui", "Sim")}</button><button class="ch${CFG.cine === 0 ? " on" : ""}" data-a="cineon" data-v="0">No</button><button class="ch" data-a="cine" data-v="i">${rl("Ver la del comienzo", "Watch the opening", "Voir l'ouverture", "Ver a de abertura")}</button></div><label class="m">${rl("Novela gráfica", "Graphic novel", "Roman graphique", "Graphic novel")}</label><div class="chips">${c("revista", rl("Principal", "Main", "Principal", "Principal")) + c("cambiante", rl("Cambiante", "Ever-changing", "Changeant", "Mutante"))}${VTIN.map((E, i) => c("nov" + i, rtx(E.n), RTX["tema:nov" + i].c)).join("")}</div><div class="m">${rl("Cambiante: el juego se redibuja con la tinta de cada época.", "Ever-changing: the game redraws itself in the ink of each era.", "Changeant : le jeu se redessine avec l'encre de chaque époque.", "Mutante: o jogo se redesenha com a tinta de cada época.")}</div><label class="m">${rl("Páginas de historia", "Story pages", "Pages d'histoire", "Páginas de história")}</label><div class="chips"><button class="ch${CFG.pag !== 0 ? " on" : ""}" data-a="rtpv" data-v="1">${rl("Abrir al momento", "Open right away", "Ouvrir aussitôt", "Abrir na hora")}</button><button class="ch${CFG.pag === 0 ? " on" : ""}" data-a="rtpv" data-v="0">${rl("Dejarlas pendientes", "Keep them for later", "Garder pour plus tard", "Deixar para depois")}</button></div><div class="bts">${bt("ruta", "", rl("La Ruta", "The Route", "La Route", "A Rota"))}${bt("rtcol", "", rl("Mi colección", "My collection", "Ma collection", "Minha coleção"))}${bt("rttienda", "", rl("Tienda", "Shop", "Boutique", "Loja"))}${polApp() ? bt("polads", "", rl("Privacidad de los anuncios", "Ad privacy", "Confidentialité des annonces", "Privacidade dos anúncios")) : ""}</div></div>`,
    );
    rtCandados();
  }
  return r;
};
ACT["rtpv"] = (v) => {
  CFG.pag = +v;
  cfgSv();
  ajM();
};

// ---------- En el estudio y en la portada ----------
const rtPend = () => (S && !S.taller && S.rut && S.rut.pe != null ? 1 : 0) || rtNivDe(RT.xp) > RT.vis;
function rtPildora() {
  let e = document.getElementById("rtpil");
  if (!S || S.taller || !rtPend() || hojaAbierta()) {
    if (e) e.remove();
    return;
  }
  const t = S.rut && S.rut.pe != null ? rl("Página canónica", "Canon page", "Page canonique", "Página canônica") + " · " + RTC[S.rut.pe].y : rl("Página nueva", "New page", "Nouvelle page", "Página nova") + " · " + rl("nivel", "level", "niveau", "nível") + " " + (RT.vis + 1);
  if (!e) {
    e = document.createElement("button");
    e.id = "rtpil";
    e.dataset.a = "rtnueva";
    e.dataset.v = "";
    e.setAttribute("translate", "no");
    document.body.appendChild(e);
  }
  if (e.textContent != t) e.textContent = t;
}
const cx0rt = cx;
cx = function () {
  const r = cx0rt.apply(this, arguments);
  rtPildora();
  return r;
};
const topR0rt = topR;
topR = function () {
  const r = topR0rt.apply(this, arguments);
  rtPildora();
  return r;
};
const pg0rt = pg;
pg = function () {
  if (S) rtAdopta();
  if (CFG.tema == "cambiante" && S && document.documentElement.dataset.tm != temaActual(yr())) aplicarCfg();
  const r = pg0rt.apply(this, arguments);
  if (S && !S.taller && tab == 0 && !(SUB[0] | 0) && !document.querySelector(".rt-tira")) {
    const m = document.getElementById("main");
    if (m)
      m.insertAdjacentHTML(
        "afterbegin",
        `<button class="rt-tira" data-a="ruta" data-v="" translate="${rtNo()}"><b class="rt-num">${rtNivDe(RT.xp)}</b><span><b>${CFG.tit !== "" && CFG.tit != null && RTTIT[CFG.tit] ? esc(rtx(RTTIT[CFG.tit])) : rl("La Ruta", "The Route", "La Route", "A Rota")}</b>${rtBarra()}</span></button>`,
      );
  }
  rtPildora();
  // Con el juego en pausa y ninguna hoja abierta, la página se abre sola
  if (S && !S.taller && !S.over && !AUTO.on && CFG.pag !== 0 && rtPend() && !hojaAbierta() && !RTA.fin && (!S.tut || S.tutN))
    setTimeout(() => {
      if (S && !S.taller && !S.over && !AUTO.on && rtPend() && !hojaAbierta() && !RTA.fin) ACT["rtnueva"]();
    }, 350);
  return r;
};
function rtPortada() {
  if (S) return;
  const g = document.querySelector(".ini-g");
  if (g && !g.querySelector('[data-a="ruta"]')) {
    const b = (a, i, t, s) => `<button class="b ini-b" data-a="${a}" data-v="" translate="${rtNo()}">${ic(i)}<span><b>${t}</b><small>${s}</small></span></button>`;
    g.insertAdjacentHTML(
      "afterbegin",
      b("ruta", "libro", rl("La Ruta", "The Route", "La Route", "A Rota"), rl("Nivel ", "Level ", "Niveau ", "Nível ") + rtNivDe(RT.xp) + rl(" de 100 · tu historia en cómic", " of 100 · your story as a comic", " sur 100 · ton histoire en BD", " de 100 · sua história em quadrinhos")) +
        b("rtcol", "trofeo", rl("Mi colección", "My collection", "Ma collection", "Minha coleção"), RTCOL.filter(rtTiene).length + " / " + RTCOL.length + rl(" piezas", " items", " objets", " peças")) +
        b("rttienda", "dinero", RTPLAN == "completo" ? rl("Edición completa", "Complete edition", "Édition complète", "Edição completa") : rl("Tienda y apoyo", "Shop and support", "Boutique et soutien", "Loja e apoio"), rl("Todo se gana jugando", "Everything can be earned", "Tout se gagne en jouant", "Tudo se ganha jogando")),
    );
  }
  const h = document.querySelector(".inicio .hero");
  if (h && !h.querySelector(".vnt")) {
    h.classList.add("rt-hero");
    rtHero(h);
  }
}
// La viñeta de la portada: una escena por época, en su tinta
function rtHero(h) {
  const tm = document.documentElement.dataset.tm || "",
    vivo = !/^nov/.test(tm),
    e = vivo ? rtTinta(VVC[VVP].y) : +tm.slice(3),
    K = ["escritorio", "imprenta", "teatro", "tormenta", "azotea", "radio", "concierto", "maquina", "espacio", "multitud"],
    v = h.querySelector(".vnt");
  if (v) v.remove();
  h.insertAdjacentHTML("afterbegin", vineta(vivo ? K[(VVP * 3) % 10] : K[e], e, 300 + (vivo ? VVP : e)));
}
const mn0rt = mn;
mn = function () {
  const r = mn0rt.apply(this, arguments);
  rtPildora();
  rtPortada();
  return r;
};
// La primera portada se pinta antes de que llegue este bloque
setTimeout(rtPortada, 0);
// En la portada, «Cambiante» muestra una tinta distinta cada día
function rtTema(y) {
  return "nov" + (S ? rtTinta(y) : Math.floor(Date.now() / 864e5) % 10);
}
const aplicar0rt = aplicarCfg;
aplicarCfg = function () {
  const r = aplicar0rt.apply(this, arguments),
    d = document.documentElement;
  d.dataset.mar = CFG.mar && RTMAR[CFG.mar] ? CFG.mar : "";
  return r;
};

// ---------- Privacidad ----------
const polApp = () => !!(window.AndroidBridge && AndroidBridge.anuncio);
const polIos = () => !!(window.AndroidBridge && AndroidBridge.ios && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iaTienda);
function polDat() {
  return polApp()
    ? L4(
        "Nosotros, ninguno: no pide cuenta ni registro y tus partidas nunca salen de tu dispositivo. En esta versión gratuita, Google sí puede recibir datos para mostrar anuncios y cobrar compras (mira el punto 6).",
        "We collect none: no account or sign-up, and your saved games never leave your device. In this free version Google may receive data to show ads and process purchases (see section 6).",
        "Nous, aucune : pas de compte ni d'inscription, et tes parties ne quittent jamais ton appareil. Dans cette version gratuite, Google peut recevoir des données pour afficher des annonces et traiter les achats (voir le point 6).",
        "Nós, nenhum: não pede conta nem cadastro e suas partidas nunca saem do aparelho. Nesta versão gratuita, o Google pode receber dados para mostrar anúncios e processar compras (veja o ponto 6).",
      )
    : L4(
        "Ninguno. El juego funciona sin conexión a internet, no pide cuenta ni registro y no recoge datos personales: ni tu nombre real, ni tu ubicación, ni tus contactos, ni identificadores de publicidad, ni datos de uso.",
        "None. The game works offline, needs no account or sign-up and collects no personal data: not your real name, location, contacts, advertising identifiers or usage data.",
        "Aucune. Le jeu fonctionne hors ligne, sans compte ni inscription, et ne recueille aucune donnée personnelle : ni ton vrai nom, ni ta position, ni tes contacts, ni identifiants publicitaires, ni données d'usage.",
        "Nenhum. O jogo funciona offline, não pede conta nem cadastro e não coleta dados pessoais: nem seu nome real, nem localização, nem contatos, nem identificadores de publicidade, nem dados de uso.",
      );
}
function polTer() {
  return polApp()
    ? L4(
        "La versión gratuita de tienda muestra como máximo un anuncio por nivel, con Google AdMob, y cobra con Google Play. AdMob puede usar el identificador de publicidad, la dirección IP y datos del equipo; donde la ley lo exige, primero te pide permiso y puedes cambiarlo en Ajustes. Google Play procesa el pago: nosotros no vemos tu tarjeta. Si desbloqueas el juego completo, los anuncios desaparecen. No usamos analíticas.",
        "The free store version shows at most one ad per level, through Google AdMob, and takes payments through Google Play. AdMob may use the advertising ID, IP address and device data; where the law requires it, it asks for your consent first and you can change it in Settings. Google Play processes the payment: we never see your card. If you unlock the full game, ads disappear. We use no analytics.",
        "La version gratuite montre au maximum une annonce par niveau, via Google AdMob, et encaisse via Google Play. AdMob peut utiliser l'identifiant publicitaire, l'adresse IP et des données de l'appareil ; là où la loi l'exige, il demande d'abord ton accord, modifiable dans les Réglages. Google Play traite le paiement : nous ne voyons pas ta carte. Si tu débloques le jeu complet, les annonces disparaissent. Aucune analyse d'usage.",
        "A versão gratuita mostra no máximo um anúncio por nível, com o Google AdMob, e cobra pelo Google Play. O AdMob pode usar o identificador de publicidade, o endereço IP e dados do aparelho; onde a lei exige, ele pede permissão antes e você pode mudar em Ajustes. O Google Play processa o pagamento: nós não vemos seu cartão. Se você desbloquear o jogo completo, os anúncios somem. Não usamos análises.",
      )
    : polIos()
    ? L4(
        "La versión para iPhone y iPad no tiene anuncios ni analíticas. Las compras son opcionales y las cobra Apple con la App Store: nosotros no vemos tu tarjeta. Los enlaces a tiendas y donaciones abren páginas externas, con sus propias políticas.",
        "The iPhone and iPad version has no ads or analytics. Purchases are optional and are charged by Apple through the App Store: we never see your card. Links to stores and donations open external pages, which have their own policies.",
        "La version iPhone et iPad n'a ni annonces ni analyses. Les achats sont facultatifs et encaissés par Apple via l'App Store : nous ne voyons pas ta carte. Les liens vers les boutiques et les dons ouvrent des pages externes, avec leurs propres règles.",
        "A versão para iPhone e iPad não tem anúncios nem análises. As compras são opcionais e cobradas pela Apple na App Store: nós não vemos seu cartão. Os links para lojas e doações abrem páginas externas, com suas próprias políticas.",
      )
    : L4(
        "Esta versión no tiene publicidad de terceros, analíticas ni compras dentro del juego, y no se conecta a ningún servidor. Los enlaces a tiendas y donaciones abren páginas externas, con sus propias políticas.",
        "This version has no third-party ads, analytics or in-game purchases, and connects to no server. Links to stores and donations open external pages, which have their own policies.",
        "Cette version n'a ni publicité de tiers, ni analyses, ni achats intégrés, et ne se connecte à aucun serveur. Les liens vers les boutiques et les dons ouvrent des pages externes, avec leurs propres règles.",
        "Esta versão não tem publicidade de terceiros, análises nem compras no jogo, e não se conecta a nenhum servidor. Os links para lojas e doações abrem páginas externas, com suas próprias políticas.",
      );
}
ACT["polads"] = () => polApp() && AndroidBridge.privacidadAnuncios && AndroidBridge.privacidadAnuncios();
