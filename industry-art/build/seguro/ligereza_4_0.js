// ===== Ligereza 4.0 (auditoría H-004): las partidas de siglos no arrastran su historia =====
// 1) Lo que se contaba de nuevo cada semana o cada cuadro se cuenta una vez. 2) Lo viejo se guarda resumido.
const lzMemo = (f, clave) => {
  let k = null,
    v;
  return function () {
    const c = clave();
    if (c !== k) {
      k = c;
      v = f.apply(this, arguments);
    }
    return v;
  };
};
oxPremios = lzMemo(oxPremios, () => S.sd + "|" + Math.floor(S.t / 13) + "|" + S.pj.length + "|" + (S.win | 0));
const lzPts = lzMemo(
  () => S.pj.reduce((p, P) => (P.st >= 3 && !P.rvo && P.id >= 0 ? p + 8 + Math.max(0, ((P.c || 0) + (P.a || 0)) / 2 - 30) * 0.45 : p), 0),
  () => S.sd + "|" + (S.pj.length > 200 ? Math.floor(S.t / 4) : S.t) + "|" + S.pj.length,
);
const lzFr0 = frList,
  lzFr = lzMemo(lzFr0, () => S.sd + "|" + S.t + "|" + S.pj.length + "|" + Math.round(S.cash));
// Los títulos usados se suman a la lista; solo se rehace una vez al año o al cambiar de partida
const lzTit = { S: null, s: null, a: -1, n: 0, b: null };
const lzMin = (n) => String(n).toLowerCase();
titUsados5 = function () {
  const T = lzTit,
    P = S.pj || [],
    a = Math.floor(S.t / 52);
  if (T.S !== S || T.a !== a || P.length < T.n) {
    T.S = S;
    T.a = a;
    T.n = 0;
    T.t = -1;
    T.s = new Set();
    (S.mt || []).forEach((m) => m && m.n && T.s.add(lzMin(m.n)));
    (S.titR5 || []).forEach((n) => T.s.add(n));
  }
  for (; T.n < P.length; T.n++) P[T.n] && P[T.n].n && T.s.add(lzMin(P[T.n].n));
  if (T.t !== S.t) {
    T.t = S.t;
    [S.rw, S.pro40, S.dev40, S.mq].forEach((L) => (L || []).slice(-400).forEach((q) => q && q.n && T.s.add(lzMin(q.n))));
  }
  return T.s;
};
// Con muchas obras, cada mes se revisa la tercera parte de los logros: ninguno se pierde, alguno llega dos meses después
const lzLogros = logros;
logros = function () {
  if (!S || S.pre || (S.pj || []).length < 400) return lzLogros.apply(this, arguments);
  S.lgr = S.lgr || [];
  const v = mesT(S.t) % 3,
    antes = S.lgr.length,
    fuera = [];
  LOGR.forEach((_, i) => {
    if (i % 3 != v && !S.lgr.includes(i)) {
      fuera.push(i);
      S.lgr.push(i);
    }
  });
  const base = S.lgr.length;
  try {
    lzLogros.apply(this, arguments);
  } finally {
    const nuevos = S.lgr.slice(base);
    S.lgr.length = antes;
    nuevos.forEach((i) => S.lgr.push(i));
  }
};
BUS.mes = (BUS.mes || []).map((f) => (f === lzLogros ? logros : f));
function lzResume() {
  // Una obra de hace 25 años guarda su historia, su equipo, sus premios y sus cifras; suelta el desglose de salarios y lo que se puede volver a deducir
  const y0 = yr();
  (S.pj || []).forEach((P) => {
    if (P.st < 4 || P.lg5 || !(y0 - (P.y || y0) >= 25)) return;
    P.lg5 = 1;
    delete P.feeR;
    const C = P.cr40;
    if (C && C.dc == null && C.da == null && !(C.sp || []).length) delete P.cr40;
    if (P.cont && P.cont6 && JSON.stringify(c6({ cont: Object.assign({}, P.cont) })) == JSON.stringify(P.cont6)) delete P.cont6;
  });
  const y = yr(),
    red = (o, prof) => {
      Object.keys(o).forEach((k) => {
        const v = o[k];
        if (typeof v == "number") {
          if (!Number.isInteger(v)) o[k] = Math.abs(v) > 1000 ? Math.round(v) : Math.round(v * 1000) / 1000;
        } else if (v && typeof v == "object" && prof < 3) red(v, prof + 1);
      });
    };
  (S.pj || []).forEach((P) => {
    if (P.st < 4 || P.lg4 || !(y - (P.y || y) >= 12)) return;
    P.lg4 = 1;
    if (P.lin && P.lin.length > 4) {
      const n = P.lin.length;
      P.lin = [0, 1, 2, 3].map((i) => P.lin[Math.round((i * (n - 1)) / 3)]);
    }
    red(P, 0);
  });
  // La química entre dos personas retiradas ya no cambia nada: se olvida y, si se consulta, sale la de base
  if (S.ch && Object.keys(S.ch).length > 1500) {
    const N = {};
    Object.keys(S.ch).forEach((k) => {
      const [a, b] = k.split(/\D+/).filter(Boolean),
        A = S.tl[a],
        B = S.tl[b];
      if (A && B && (A.ret || A.dead) && (B.ret || B.dead)) return;
      N[k] = Math.round(S.ch[k] * 1000) / 1000;
    });
    S.ch = N;
  }
}
on("anual", () => S && !S.pre && lzResume());
frList = () => lzFr().slice();
// 3) (4.0.1) Lo que cada semana recorría todas las obras de la historia mira solo las que siguen vivas
const lzHype0 = frH,
  lzHyp = { k: "", m: new Map() };
frH = function (f, Lx) {
  if (typeof f == "string" && f && +f === +f) f = +f; // con texto, el índice de franquicias no servía y se recorría todo
  if (Lx || !S || typeof f != "number") return lzHype0(f, Lx);
  const k = S.sd + "|" + S.t + "|" + S.pj.length;
  if (lzHyp.S !== S || lzHyp.k !== k) {
    lzHyp.S = S;
    lzHyp.k = k;
    lzHyp.m.clear();
  }
  const c = f + "|" + (frG(f).hyB || 0);
  let v = lzHyp.m.get(c);
  if (v === undefined) lzHyp.m.set(c, (v = lzHype0(f)));
  return v;
};
const lzCon = (filtro, fn) =>
    function (x) {
      if (!S || !S.pj || S.pj.length < 300) return fn(x);
      const L = S.pj,
        V = L.filter(filtro);
      S.pj = V;
      try {
        return fn(x);
      } finally {
        S.pj = L;
      }
    },
  lzCambia = (ev, marca, filtro) => {
    const i = (BUS[ev] || []).findIndex((f) => marca.test(String(f)));
    if (i >= 0) BUS[ev][i] = lzCon(filtro, BUS[ev][i]);
    return i >= 0;
  };
const lzHechos = [
  lzCambia("semana", /\.gira40\.h<=|\.gira40\.h <=/, (P) => P.gira40),
  lzCambia("semana", /delete P\.vcLS/, (P) => P.vcLS || P.vcR),
  lzCambia("mes", /\.digG\s*=/, (P) => P.st >= 3 && !P.sold && (!(S.ec4 >= 4) || P.cult || P.c >= 85 || yr() - (P.y || yr()) <= 35)),
];
// Las misiones miran estrenos recientes: basta con la cola de la lista
const lzMis0 = misCumple;
misCumple = function (q) {
  if (!S || S.pj.length < 300 || q.k == "fan" || q.k == "pre") return lzMis0(q);
  const L = S.pj;
  S.pj = lzMisL(q.t0);
  try {
    return lzMis0(q);
  } finally {
    S.pj = L;
  }
};
const lzMC = new Map();
function lzMisL(t0) {
  const k = S.sd + "|" + S.t + "|" + S.pj.length;
  if (lzMC.k !== k) {
    lzMC.clear();
    lzMC.k = k;
  }
  if (!lzMC.has(t0)) lzMC.set(t0, S.pj.filter((p) => p.st >= 3 && p.rt != null && p.rt >= t0));
  return lzMC.get(t0);
}
// 4) (4.0.1) Si guardar ya tarda en este equipo, «cada mes» se vuelve solo «cada 3 meses»; al salir se guarda siempre
const lzAuto = autoSv;
let lzUlt = { S: null, t: 0 };
ASL9 = 1; // ya no hace falta pedirle al jugador que lo cambie en Ajustes
autoSv = function () {
  if (S && CFG.auto == "mes" && lento9() && !document.hidden && lzUlt.S === S && S.t >= lzUlt.t && S.t - lzUlt.t < 12) return;
  if (S) lzUlt = { S, t: S.t };
  return lzAuto.apply(this, arguments);
};
