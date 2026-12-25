// ---------- Música 3.0 ----------
// Los instrumentos ya no son osciladores sueltos: se modelan una vez (cuerda pulsada, martillo, arco, soplo, parches)
// y quedan en memoria como muestras propias. Suena mejor y gasta menos, porque cada nota es una sola fuente.
const MU = { sr: 32000, b: new Map(), rz: 1 };
const muR = () => {
  MU.rz = (MU.rz * 48271) % 2147483647;
  return MU.rz / 2147483647;
};
const muN = () => muR() * 2 - 1;
const muHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
function muNorma(d, v, lazo) {
  let p = 0;
  for (let i = 0; i < d.length; i++) p = Math.max(p, Math.abs(d[i]));
  if (p) for (let i = 0, k = v / p; i < d.length; i++) d[i] *= k;
  if (!lazo) for (let i = 0, n = Math.min(400, d.length); i < n; i++) d[d.length - 1 - i] *= i / n;
  return d;
}
// Suma de parciales que se apagan (piano, campanas, láminas, teclados eléctricos)
function muParciales(L, seg) {
  const n = Math.floor(MU.sr * seg),
    d = new Float32Array(n);
  L.forEach(([f, a, t60, fase]) => {
    if (f > MU.sr * 0.45) return;
    const w = (2 * Math.PI * f) / MU.sr,
      r = Math.pow(0.001, 1 / (t60 * MU.sr)),
      c = 2 * r * Math.cos(w),
      r2 = r * r,
      m = Math.min(n, Math.floor(t60 * MU.sr * 1.3));
    let y1 = a * Math.sin((fase || 0) - w),
      y2 = a * Math.sin((fase || 0) - 2 * w);
    for (let i = 0; i < m; i++) {
      const y = c * y1 - r2 * y2;
      y2 = y1;
      y1 = y;
      d[i] += y;
    }
  });
  return d;
}
function muPiano(m) {
  const f = muHz(m),
    B = 0.00018 * Math.pow(2, (m - 48) / 14),
    L = [],
    t0 = 7.5 * Math.pow(2, -(m - 40) / 17);
  for (let k = 1; k <= 18; k++) {
    const fk = f * k * Math.sqrt(1 + B * k * k),
      a = (Math.abs(Math.sin((k * Math.PI) / 7.6)) * Math.exp(-k * (0.13 + (m - 40) * 0.006))) / Math.pow(k, 0.55),
      t = t0 / (1 + 0.32 * (k - 1));
    // Cada nota de un piano son dos o tres cuerdas que no afinan idéntico: de ahí su brillo vivo
    L.push([fk * 0.9997, a * 0.6, t, 0.2 * k], [fk * 1.0004, a * 0.5, t * 0.55, 0.3 * k]);
  }
  const d = muParciales(L, Math.min(4, Math.max(1.4, t0 * 0.8)));
  let lp = 0;
  for (let i = 0; i < 1400; i++) {
    lp += (muN() - lp) * 0.22;
    d[i] += lp * 0.5 * Math.exp(-i / 260);
    if (i < 60) d[i] *= i / 60;
  }
  return muNorma(d, 0.9);
}
// Cuerda pulsada (Karplus-Strong): un ruido que da vueltas en una línea de retardo y se va redondeando
function muCuerda(m, o) {
  const f = muHz(m),
    N = Math.max(8, Math.round(MU.sr / f - 0.5)),
    n = Math.floor(MU.sr * o.seg),
    d = new Float32Array(n),
    z = new Float32Array(N);
  let lp = 0,
    s = 0;
  for (let i = 0; i < N; i++) {
    lp += (muN() - lp) * o.br;
    z[i] = lp;
  }
  const pk = Math.max(1, Math.floor(N * o.pu)),
    z0 = z.slice();
  for (let i = 0; i < N; i++) z[i] = z0[i] - z0[(i + pk) % N] * 0.85;
  for (let i = 0; i < N; i++) s += z[i];
  for (let i = 0; i < N; i++) z[i] -= s / N;
  const g = Math.pow(0.001, 1 / (o.t60 * f));
  let c = 0,
    c1 = 0,
    c2 = 0;
  for (let i = 0; i < n; i++) {
    const p = i % N,
      a = z[p],
      b = z[(p + 1) % N];
    z[p] = g * (a * (1 - o.am) + b * o.am);
    let y = a;
    if (o.caja) {
      // Resonancia de la caja de madera
      const r = 0.985,
        w = (2 * Math.PI * o.caja) / MU.sr;
      c = 2 * r * Math.cos(w) * c1 - r * r * c2 + a * 0.05;
      c2 = c1;
      c1 = c;
      y = a + c;
    }
    d[i] = o.zumba ? Math.tanh(y * 2.4) + 0.25 * Math.tanh(8 * (y - 0.12)) : y;
  }
  d.f = MU.sr / (N + o.am);
  return muNorma(d, 0.85);
}
// Sonidos sostenidos: varios músicos leyendo la misma onda, cada uno con su afinación y su vibrato
function muOnda(A) {
  const t = new Float32Array(2049);
  for (let i = 0; i <= 2048; i++) A.forEach((a, k) => (t[i] += a * Math.sin((2 * Math.PI * (k + 1) * i) / 2048 + k * k * 0.7)));
  return t;
}
function muSosten(m, o) {
  const f = muHz(m),
    max = Math.max(1, Math.floor((MU.sr * 0.42) / f)),
    T = muOnda(o.arm(f).slice(0, max)),
    seg = 3.6,
    cr = 0.7,
    n = Math.floor(MU.sr * seg),
    x = Math.floor(MU.sr * cr),
    d = new Float32Array(n);
  for (let v = 0; v < o.n; v++) {
    let ph = muR() * 2048,
      der = 0;
    const de = Math.pow(2, ((o.n > 1 ? (v / (o.n - 1)) * 2 - 1 : 0) * o.des) / 1200),
      vf = o.vf * (0.9 + muR() * 0.25),
      va = o.va / 1200,
      vp = muR() * 6.28;
    let inc = 0;
    for (let i = 0; i < n; i++) {
      if (i % 32 == 0) {
        der += (muN() * 0.0009 - der) * 0.02;
        inc = ((2048 * f * de) / MU.sr) * (1 + der + 0.6931 * va * Math.sin((6.2832 * vf * i) / MU.sr + vp) * Math.min(1, i / (MU.sr * 0.35)));
      }
      ph += inc;
      if (ph >= 2048) ph -= 2048 * Math.floor(ph / 2048);
      const q = ph | 0;
      d[i] += T[q] + (T[q + 1] - T[q]) * (ph - q);
    }
  }
  if (o.aire) {
    let l1 = 0,
      l2 = 0;
    const k = Math.min(0.6, (6.28 * f * 2) / MU.sr);
    for (let i = 0; i < n; i++) {
      const r = muN();
      l1 += (r - l1) * k;
      l2 += (l1 - l2) * k;
      d[i] += (l1 - l2) * o.aire * o.n * (1 + 2.5 * Math.exp(-i / 1500));
    }
  }
  // El final se funde con el comienzo para poder sostener la nota lo que haga falta
  for (let i = 0; i < x; i++) {
    const k = i / x,
      a = n - x + i;
    d[a] = d[a] * Math.cos((k * Math.PI) / 2) + d[i + Math.floor(MU.sr * 0.6)] * Math.sin((k * Math.PI) / 2);
  }
  muNorma(d, 0.7, 1);
  d.lazo = [0.6 + cr, seg];
  return d;
}
const muSerie = (n, g) => Array.from({ length: n }, (_, k) => g(k + 1));
const muForm = (f, F) => muSerie(26, (k) => (1 / Math.pow(k, 0.9)) * (0.08 + F.reduce((s, [c, w, a]) => s + a * Math.exp(-Math.pow((k * f - c) / w, 2)), 0)));
const MU_I = {
  piano: (m) => muPiano(m),
  clave: (m) => muCuerda(m, { seg: 2.2, t60: 2.6, br: 0.95, am: 0.24, pu: 0.08 }),
  laud: (m) => muCuerda(m, { seg: 2.4, t60: 2.6, br: 0.42, am: 0.42, pu: 0.22, caja: 190 }),
  guitarra: (m) => muCuerda(m, { seg: 2.8, t60: 3.4, br: 0.5, am: 0.36, pu: 0.18, caja: 105 }),
  arpa: (m) => muCuerda(m, { seg: 3, t60: 4, br: 0.32, am: 0.3, pu: 0.4 }),
  pizz: (m) => muCuerda(m, { seg: 0.9, t60: 0.5, br: 0.3, am: 0.5, pu: 0.3, caja: 260 }),
  sitar: (m) => muCuerda(m, { seg: 2.6, t60: 3, br: 0.9, am: 0.2, pu: 0.06, zumba: 1 }),
  bajo: (m) => muCuerda(m, { seg: 2, t60: 1.9, br: 0.2, am: 0.5, pu: 0.25, caja: 90 }),
  campana: (m) => muNorma(muParciales([[1, 1, 3.4], [2, 0.35, 2.4], [2.76, 0.32, 1.7], [5.4, 0.16, 0.8], [8.9, 0.07, 0.4]].map(([k, a, t]) => [muHz(m) * k, a, t]), 3.4), 0.8),
  cajita: (m) => muNorma(muParciales([[1, 1, 1.9], [3.01, 0.22, 0.7], [6.27, 0.12, 0.35], [12.1, 0.05, 0.12]].map(([k, a, t]) => [muHz(m) * k, a, t]), 2), 0.8),
  marimba: (m) => muNorma(muParciales([[1, 1, 0.9], [3.93, 0.3, 0.22], [9.6, 0.12, 0.07]].map(([k, a, t]) => [muHz(m) * k, a, t]), 1.1), 0.85),
  rhodes: (m) => muNorma(muParciales([[1, 1, 3], [2, 0.16, 1.6], [3, 0.05, 1], [7.03, 0.1, 0.16], [14.1, 0.05, 0.05]].map(([k, a, t]) => [muHz(m) * k, a, t]), 2.8), 0.8),
  cuerdas: (m) => muSosten(m, { n: 5, des: 11, vf: 5.3, va: 14, arm: (f) => muSerie(24, (k) => (1 / k) * Math.exp((-k * f) / 5200) * (1 + 0.6 * Math.exp(-Math.pow((k * f - 1100) / 500, 2)))) }),
  chelo: (m) => muSosten(m, { n: 2, des: 4, vf: 5, va: 18, aire: 0.05, arm: (f) => muSerie(26, (k) => (1 / Math.pow(k, 0.85)) * Math.exp((-k * f) / 2600) * (1 + Math.exp(-Math.pow((k * f - 420) / 260, 2)))) }),
  flauta: (m) => muSosten(m, { n: 1, des: 0, vf: 5, va: 12, aire: 0.35, arm: () => [1, 0.34, 0.16, 0.05, 0.03] }),
  gaita: (m) => muSosten(m, { n: 1, des: 0, vf: 5.6, va: 9, aire: 0.6, arm: () => [1, 0.5, 0.42, 0.24, 0.16, 0.08] }),
  metal: (m) => muSosten(m, { n: 1, des: 0, vf: 5.2, va: 13, aire: 0.06, arm: (f) => muForm(f, [[1250, 700, 1.6], [500, 400, 0.8]]) }),
  acordeon: (m) => muSosten(m, { n: 3, des: 13, vf: 0.1, va: 0, arm: () => muSerie(18, (k) => (k % 2 ? 1 : 0.55) / Math.pow(k, 0.95)) }),
  coro: (m) => muSosten(m, { n: 5, des: 16, vf: 5.1, va: 16, aire: 0.12, arm: (f) => muForm(f, [[650, 160, 2.4], [1080, 180, 1.3], [2600, 300, 0.4]]) }),
  organo: (m) => muSosten(m, { n: 2, des: 3, vf: 0.1, va: 0, arm: () => [1, 0.65, 0.4, 0.34, 0.05, 0.16, 0, 0.12] }),
};
// Color, lugar en el escenario (−1 izquierda, 1 derecha), sala y ataque de cada instrumento
const MU_V = {
  piano: { pan: -0.12, g: 1.15 },
  clave: { pan: 0.18, g: 0.62 },
  laud: { pan: 0.25, g: 0.85 },
  guitarra: { pan: 0.28, g: 0.85 },
  arpa: { pan: -0.38, g: 0.85, sala: 1.3 },
  pizz: { pan: 0.3, g: 0.95 },
  sitar: { pan: 0.1, g: 0.75 },
  bajo: { pan: 0, g: 1.35, sala: 0.12 },
  campana: { pan: 0.35, g: 0.6, sala: 1.5 },
  cajita: { pan: 0.15, g: 0.7, sala: 1.2 },
  marimba: { pan: -0.3, g: 0.95 },
  rhodes: { pan: -0.15, g: 0.85 },
  cuerdas: { pan: -0.2, g: 0.62, at: 0.07, re: 0.35, sala: 1.3 },
  chelo: { pan: 0.12, g: 0.72, at: 0.05, re: 0.22, sala: 1.1 },
  flauta: { pan: 0.15, g: 0.72, at: 0.035, re: 0.12, sala: 1.1 },
  gaita: { pan: 0.1, g: 0.6, at: 0.02, re: 0.08 },
  metal: { pan: 0.2, g: 0.6, at: 0.03, re: 0.12 },
  acordeon: { pan: 0.05, g: 0.5, at: 0.035, re: 0.1 },
  coro: { pan: 0, g: 0.7, at: 0.25, re: 0.7, sala: 1.6 },
  organo: { pan: 0, g: 0.6, at: 0.02, re: 0.1, sala: 1.2 },
};
function muBuf(k, m) {
  // Una muestra cada tres semitonos: entre una y otra solo cambia un poco la velocidad
  const z = Math.round(m / 3) * 3,
    id = k + z;
  let b = MU.b.get(id);
  if (!b) {
    const d = MU_I[k](z),
      a = MUX.ctx.createBuffer(1, d.length, MU.sr);
    a.copyToChannel(d, 0);
    b = { a, f: d.f || muHz(z), lazo: d.lazo };
    MU.b.set(id, b);
    if (MU.b.size > 140) MU.b.delete(MU.b.keys().next().value);
  }
  return b;
}
function muSalida(pan, sala) {
  // Pocas mesas de mezcla fijas en vez de una por nota
  const c = MUX.ctx,
    id = Math.round(pan * 5) + "|" + Math.round(sala * 5);
  MU.sal = MU.salc == c ? MU.sal : new Map();
  MU.salc = c;
  let g = MU.sal.get(id);
  if (!g) {
    g = c.createGain();
    let x = g;
    if (c.createStereoPanner) {
      x = c.createStereoPanner();
      x.pan.value = Math.max(-1, Math.min(1, pan * 1.7));
      g.connect(x);
    }
    x.connect(MUX.seco);
    if (sala > 0) {
      const w = c.createGain();
      w.gain.value = sala;
      x.connect(w);
      w.connect(MUX.sala || MUX.out);
    }
    MU.sal.set(id, g);
  }
  return g;
}
function muNota(k, m, t, d, v) {
  const c = MUX.ctx,
    V = MU_V[k] || {},
    b = muBuf(k, m),
    s = c.createBufferSource(),
    e = c.createGain(),
    f = c.createBiquadFilter(),
    w = Math.max(0.0002, v * (V.g || 1));
  s.buffer = b.a;
  s.playbackRate.value = muHz(m) / b.f;
  // Tocar suave no es solo bajar el volumen: también apaga el brillo
  f.type = "lowpass";
  f.frequency.value = Math.min(12000, (V.at ? 3400 : 3000) + v * 62000);
  s.connect(f);
  f.connect(e);
  e.connect(muSalida(V.pan || 0, V.sala == null ? 1 : V.sala));
  let fin;
  if (V.at) {
    const a = Math.min(V.at, d * 0.4);
    s.loop = true;
    [s.loopStart, s.loopEnd] = b.lazo;
    e.gain.setValueAtTime(0.0001, t);
    e.gain.linearRampToValueAtTime(w, t + a);
    e.gain.linearRampToValueAtTime(w * 0.82, t + Math.max(a + 0.01, d * 0.92));
    fin = t + d + V.re;
    e.gain.exponentialRampToValueAtTime(0.0001, fin);
  } else {
    const l = b.a.duration / s.playbackRate.value;
    fin = t + Math.min(l, Math.max(0.35, d * 1.6) + 0.5);
    e.gain.setValueAtTime(w, t);
    if (fin < t + l) {
      e.gain.setValueAtTime(w, Math.max(t, fin - 0.5));
      e.gain.exponentialRampToValueAtTime(0.0001, fin);
    }
  }
  s.start(t);
  s.stop(fin + 0.02);
}
muxPiano = function (m, t, dur, v) {
  muNota("piano", m, t, dur, v * 1.15);
};
muxBell = function (m, t, v) {
  muNota("campana", m, t, 3, v);
};
muxPad = function (L, t, dur, v) {
  const k = MU.pad || "cuerdas";
  L.forEach((m, i) => muNota(k, m, t + i * 0.012, dur, v * 0.95));
};
const muxVoz0mu = muxVoz;
muxVoz = function (k, m, t, d, v) {
  if (m == null) return;
  if (!k) k = "piano";
  if (k == "pulso") k = "pizz";
  if (MU_I[k]) return muNota(k, m, t, d, v);
  // Lo electrónico y lo de 8 bits sigue siendo sintetizado: ese es su sonido
  return muxVoz0mu(k, m, t, d, v * 0.8);
};
// ---------- Percusión ----------
const MU_P = {
  bombo: () => muBarrido(0.42, 120, 46, 0.045, 0.17, 0.25),
  timbal: () => muBarrido(1.5, 96, 82, 0.05, 0.55, 0.18),
  tablaG: () => muBarrido(0.55, 130, 82, 0.16, 0.24, 0.1),
  tambora: () => muBarrido(0.4, 150, 92, 0.03, 0.16, 0.2),
  tabla: () => muNorma(muParciales([[590, 1, 0.28], [1180, 0.4, 0.18], [1770, 0.2, 0.1]], 0.32), 0.7),
  llamador: () => muNorma(muParciales([[330, 1, 0.16], [505, 0.5, 0.1], [760, 0.3, 0.06]], 0.22), 0.8),
  madera: () => muNorma(muParciales([[980, 1, 0.07], [2430, 0.5, 0.04]], 0.12), 0.7),
  caja: () => muSoplo(0.24, 0.055, 0.5, [[186, 0.9, 0.16], [331, 0.5, 0.1]]),
  escobilla: () => muSoplo(0.3, 0.09, 0.35, []),
  palmas: () => muSoplo(0.2, 0.045, 0.42, [], [0, 0.011, 0.024]),
  hihat: () => muPlatillo(0.07, 0.018),
  abierto: () => muPlatillo(0.34, 0.1),
  plato: () => muPlatillo(1.9, 0.55),
  cascabel: () => muNorma(muParciales([[5200, 1, 0.16], [6870, 0.8, 0.13], [8150, 0.7, 0.1], [9400, 0.4, 0.08]], 0.2), 0.6),
  maraca: () => muSoplo(0.07, 0.016, 0.95, []),
  vinilo: () => muSoplo(0.012, 0.003, 0.9, []),
};
const MU_PV = { bombo: [0, 1.25, 0], timbal: [-0.2, 1.1, 1], caja: [0.05, 1, 0.5], escobilla: [0.05, 0.9, 0.5], palmas: [-0.15, 1, 0.8], hihat: [0.35, 0.75, 0.1], abierto: [0.35, 0.75, 0.15], plato: [-0.4, 0.7, 0.6], tambora: [-0.15, 1.1, 0.4], llamador: [0.25, 0.9, 0.3], madera: [0.4, 0.8, 0.5], maraca: [-0.35, 0.8, 0.2], tabla: [0.2, 0.9, 0.3], tablaG: [-0.2, 1, 0.3], cascabel: [0.3, 0.7, 0.5], vinilo: [0, 1, 0] };
function muBarrido(seg, f0, f1, tf, tv, cl) {
  const n = Math.floor(MU.sr * seg),
    d = new Float32Array(n);
  let p = 0;
  for (let i = 0; i < n; i++) {
    const t = i / MU.sr;
    p += (6.28318 * (f1 + (f0 - f1) * Math.exp(-t / tf))) / MU.sr;
    d[i] = Math.sin(p) * Math.exp(-t / tv) + (i < 220 ? muN() * cl * (1 - i / 220) : 0);
  }
  return muNorma(d, 0.95);
}
function muSoplo(seg, tv, agudo, L, golpes) {
  const n = Math.floor(MU.sr * seg),
    d = L.length ? muParciales(L, seg) : new Float32Array(n);
  let lp = 0,
    hp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / MU.sr,
      r = muN();
    lp += (r - lp) * agudo;
    hp += (lp - hp) * 0.09;
    const e = golpes ? golpes.reduce((s, g, j) => s + (t >= g ? Math.exp(-(t - g) / (j == golpes.length - 1 ? tv : 0.004)) : 0), 0) : Math.exp(-t / tv);
    d[i] = (d[i] || 0) * 0.8 + (lp - hp) * e;
  }
  return muNorma(d, 0.85);
}
function muPlatillo(seg, tv) {
  const n = Math.floor(MU.sr * seg),
    d = new Float32Array(n),
    F = [2050, 3079, 3691, 5227, 5409, 8011];
  let h = 0,
    x = 0;
  for (let i = 0; i < n; i++) {
    let y = muN() * 1.6;
    for (let k = 0; k < 6; k++) y += ((F[k] * i) / MU.sr) % 1 < 0.5 ? 0.5 : -0.5;
    h = 0.72 * (h + y - x);
    x = y;
    d[i] = h * Math.exp(-i / MU.sr / tv);
  }
  return muNorma(d, 0.7);
}
const muxGolpe0 = muxGolpe;
muxGolpe = function (k, t, v) {
  if (!MU_P[k]) return muxGolpe0(k, t, v);
  let b = MU.b.get("P" + k);
  if (!b) {
    const d = MU_P[k](),
      a = MUX.ctx.createBuffer(1, d.length, MU.sr);
    a.copyToChannel(d, 0);
    MU.b.set("P" + k, (b = { a }));
  }
  const c = MUX.ctx,
    s = c.createBufferSource(),
    g = c.createGain(),
    [pan, vol, sala] = MU_PV[k];
  s.buffer = b.a;
  s.playbackRate.value = 0.97 + muR() * 0.06;
  g.gain.value = v * vol * (0.88 + muR() * 0.24);
  s.connect(g);
  g.connect(muSalida(pan, sala));
  s.start(t);
};
// ---------- Sala y mezcla ----------
muxSala = function (c) {
  const sr = c.sampleRate,
    n = Math.floor(sr * 2.6),
    b = c.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let lp = 0;
    for (let i = Math.floor(sr * 0.018); i < n; i++) {
      const t = i / sr;
      // Los agudos mueren antes que los graves, como en un teatro de verdad
      lp += (Math.random() * 2 - 1 - lp) * (0.12 + 0.6 * Math.exp(-t * 2.2));
      d[i] = lp * Math.exp(-t * 2.5) * Math.min(1, (t - 0.018) * 60);
    }
    [0.019, 0.027, 0.034, 0.047, 0.061].forEach((x, j) => (d[Math.floor(sr * (x + ch * 0.0031 * (j + 1)))] += (j % 2 ? -0.5 : 0.6) / (1 + j * 0.5)));
  }
  const v = c.createConvolver();
  v.buffer = b;
  return v;
};
const muxArma0mu = muxArma;
muxArma = function () {
  const nuevo = !MUX.out || MUX.ctx !== AU;
  muxArma0mu();
  if (!nuevo) return;
  const c = MUX.ctx,
    sala = muxSala(c),
    hum = c.createGain(),
    sec = c.createGain(),
    grave = c.createBiquadFilter(),
    aire = c.createBiquadFilter(),
    comp = c.createDynamicsCompressor(),
    lim = c.createDynamicsCompressor(),
    bus = c.createGain();
  hum.gain.value = 0.34;
  sec.gain.value = 0.95;
  grave.type = "highpass";
  grave.frequency.value = 34;
  aire.type = "highshelf";
  aire.frequency.value = 6500;
  aire.gain.value = 4.5;
  comp.threshold.value = -20;
  comp.ratio.value = 2.2;
  comp.attack.value = 0.02;
  comp.release.value = 0.28;
  lim.threshold.value = -5;
  lim.ratio.value = 16;
  lim.attack.value = 0.002;
  lim.release.value = 0.12;
  sala.connect(hum);
  hum.connect(grave);
  sec.connect(grave);
  grave.connect(aire);
  const niv = c.createGain();
  aire.connect(niv);
  niv.connect(comp);
  MUX.niv = niv;
  comp.connect(lim);
  lim.connect(MUX.master);
  bus.connect(sec);
  bus.connect(sala);
  MUX.seco = sec;
  MUX.sala = sala;
  MUX.out = bus;
};
// ---------- Acompañamientos nuevos ----------
const muxAcomp0 = muxAcomp;
muxAcomp = function (P, ch, t, b, bs, seg, st, j) {
  const E = P.est,
    q = P.sub,
    R = ch ? ch.r : 0,
    I = ch ? ch.i : [],
    A = P.acv || "arpa",
    g = (k, v) => muxGolpe(k, t, v),
    paso = b / (q / 2),
    corch = b % (q / 2) == 0,
    suave = MU.capa == 3;
  if (!["arpegio", "taller", "tango", "bossa", "cumbia", "orquesta", "duende"].includes(E)) return muxAcomp0(P, ch, t, b, bs, seg, st, j);
  if (!ch) return;
  if (E == "arpegio") {
    const n = [0, 1, 2, 3, 2, 1, 0, 1][b % 8],
      m = R + (n < I.length ? I[n] : I[0] + 12);
    if (!bs) muxVoz("bajo", R - 12, t, st * seg, 0.075);
    if (corch) muxVoz(A, m + 12, t, st * 3, 0.055);
    if (!bs && MU.capa >= 1) muxPad(I.map((x) => R + x), t, st * seg, 0.022);
    return;
  }
  if (E == "taller") {
    if (b % (2 * q) == 0) muxVoz("bajo", R - 12 + (b ? 7 : 0), t, st * q, 0.1);
    if (b % q == q / 2) I.slice(0, 3).forEach((x) => muxVoz("pizz", R + 12 + x, t, st, 0.05));
    if (!suave) {
      if (b % q == 0) g("madera", b ? 0.03 : 0.05);
      if (paso == 3 || paso == 6) g("madera", 0.022);
      if (corch) g("maraca", 0.018);
    }
    return;
  }
  if (E == "tango") {
    if (paso == 0 || paso == 3 || paso == 4 || paso == 6) muxVoz("bajo", R - 12 + (paso == 4 ? 7 : 0), t, st * q * 0.8, paso ? 0.08 : 0.12);
    if (b % q == 0) I.slice(0, 3).forEach((x) => muxVoz("cuerdas", R + 12 + x, t, st * q * 0.28, b % (2 * q) ? 0.03 : 0.045));
    if (paso == 7) I.slice(0, 3).forEach((x) => muxPiano(R + 12 + x, t, st * 0.6, 0.035));
    if (!suave && paso == 6) g("escobilla", 0.05);
    return;
  }
  if (E == "bossa") {
    if (paso == 0 || paso == 3 || paso == 4 || paso == 7) muxVoz("bajo", R - 12 + (paso == 3 || paso == 4 ? 7 : 0), t, st * q * 0.9, 0.095);
    const cl = Math.floor(j / (P.compas * q)) % 2 ? [1, 4, 6] : [0, 3, 6];
    if (cl.includes(paso)) I.forEach((x, i) => muxVoz("guitarra", R + 12 + x, t + i * 0.008, st * q * 0.8, 0.042));
    if (!suave) {
      if (corch) g("maraca", paso % 2 ? 0.02 : 0.03);
      if (cl.includes(paso)) g("madera", 0.03);
      if (paso == 0 || paso == 4) g("bombo", 0.09);
    }
    return;
  }
  if (E == "cumbia") {
    // La cumbia colombiana: el llamador marca a contratiempo y la tambora cierra el compás
    const p = b % 8;
    if (p == 0) muxVoz("bajo", R - 12, t, st * 3, 0.13);
    if (p == 4 || p == 6) muxVoz("bajo", R - 12 + I[p == 4 ? 1 : 2], t, st * 2, 0.1);
    if (p == 4) I.forEach((x) => muxVoz("acordeon", R + 12 + x, t, st * 1.6, 0.026));
    if (!suave) {
      if (p == 4) g("llamador", 0.12);
      if (p % 4 == 0) g("maraca", 0.05);
      else g("maraca", 0.022);
      if (p == 0 || b == 14 || b == 11) g("tambora", b ? 0.1 : 0.15);
    }
    return;
  }
  if (E == "orquesta") {
    if (!bs) {
      muxPad(I.map((x) => R + 12 + x), t, st * seg, 0.034);
      muxVoz("chelo", R - 12, t, st * seg, 0.08);
    }
    if (corch && !suave) muxVoz("pizz", R + 12 + I[[0, 1, 2, 1][paso % 4] % I.length], t, st, 0.045);
    if (!bs && MU.capa >= 1) I.slice(0, 3).forEach((x) => muxVoz("coro", R + 12 + x, t, st * seg, 0.02));
    if (b == 0 && !suave) g("timbal", 0.1);
    if (MU.capa == 2 && j == 0) g("plato", 0.09);
    return;
  }
  if (E == "duende") {
    if (b % q == 0) muxVoz("pizz", R - (b % (2 * q) ? 5 : 12), t, st, 0.11);
    if (b % q == q / 2) muxVoz("marimba", R + 12 + I[(b >> 1) % I.length], t, st, 0.05);
    if (!suave && (paso == 3 || paso == 7)) g("madera", 0.035);
  }
};
// ---------- Arreglo ----------
// Cada vuelta cambia: presenta, crece, pasa la melodía a otro instrumento y respira antes de volver a empezar
const MU_2 = { piano: "cuerdas", flauta: "chelo", cuerdas: "flauta", clave: "flauta", laud: "flauta", cajita: "flauta", campana: "coro", metal: "piano", guitarra: "flauta", organo: "coro", rhodes: "campana", acordeon: "chelo", gaita: "acordeon", chelo: "piano", marimba: "flauta", sitar: "flauta", sierra: "rhodes", cuadrada: "cajita" };
muxPasoM = function (P, t, i) {
  const C = muxCompila(P),
    j = i % C.len,
    v = Math.floor(i / C.len),
    b = j % C.barra,
    A = C.ac[Math.floor(j / C.barra) % C.ac.length],
    seg = C.barra / A.length,
    k = Math.min(A.length - 1, Math.floor(b / seg)),
    ch = A[k],
    st = muxDurP(P),
    chip = P.est == "chip";
  MU.capa = v % 4;
  MU.pad = P.pad || "cuerdas";
  const voz = MU.capa == 2 && !chip ? P.voz2 || MU_2[P.voz || "piano"] || P.voz : P.voz,
    // Las frases respiran: crecen hacia la mitad y se recogen al final
    fr = 0.86 + 0.2 * Math.sin((Math.PI * (j % (C.barra * 4))) / (C.barra * 4)),
    ac = b == 0 ? 1.08 : b % P.sub == 0 ? 1 : 0.9;
  (C.ini[j] || []).forEach(([m, d]) => {
    const h = chip ? 0 : muR() * 0.012;
    muxVoz(voz, m, t + h, d * st * 0.97, 0.105 * (P.vol || 1) * fr * ac);
    // Segunda voz: la nota del acorde que queda debajo de la melodía
    if (MU.capa >= 1 && MU.capa != 3 && ch && d >= P.sub && !chip) {
      const L = ch.i.map((x) => {
        let q = ch.r + x;
        while (q < m - 12) q += 12;
        return q;
      }).filter((q) => q < m - 2 && q > m - 13);
      if (L.length) muxVoz(MU.capa == 2 ? "cuerdas" : voz, Math.max(...L), t + 0.01 + h, d * st * 0.95, 0.042 * (P.vol || 1) * fr);
    }
  });
  muxAcomp(P, ch, t, b, b - k * seg, seg, st, j);
};
// ---------- La Ruta: doce temas propios ----------
// Todos nacen del mismo motivo de cuatro notas (sube, duda, salta): la gota de tinta que abre los ojos
const muRuta = (n, en, y, v, o, d, e) => MUXP.push(Object.assign({ n, en, comp: "OneZero", y, v, tg: [], tipo: "ruta", d, dato: e }, o));
const MU_R0 = MUXP.length;
const MU_DATO = ["Los doce temas de La Ruta nacen del mismo motivo de cuatro notas. Wagner popularizó esa idea en la ópera y el cine la heredó.", "All twelve themes of The Route grow from the same four-note motif. Wagner popularised the idea in opera, and cinema inherited it."];
muRuta("La mancha", "The Stain", 1700, [[1700, 1789]], { bpm: 88, compas: 3, sub: 2, voz: "piano", est: "arpegio", acv: "arpa", mel: "A4-2 C5-2 B4-2 E5-6 D5-2 C5-2 A4-2 B4-6 A4-2 C5-2 B4-2 G5-4 E5-2 F5-2 E5-2 C5-2 D5-6 E5-3 F5-1 G5-2 A5-4 G5-2 E5-2 C5-2 D5-2 E5-6 F5-2 E5-2 D5-2 C5-2 B4-2 A4-2 G#4-2 B4-2 E5-2 A4-6", ac: "Am Em Dm E Am C Dm G C F Am C Dm Am E Am" }, ["Piano y arpa: una gota cae y te mira.", "Piano and harp: a drop falls and looks at you."], MU_DATO);
muRuta("El oficio", "The Craft", 1790, [[1790, 1869]], { bpm: 104, compas: 4, sub: 2, voz: "flauta", voz2: "cuerdas", est: "taller", mel: "D5-2 F#5-1 E5-1 A5-4 G5-1 F#5-1 E5-2 C#5-4 B4-2 D5-1 C#5-1 F#5-4 E5-1 D5-1 B4-2 G4-4 D5-2 F#5-1 E5-1 A5-4 B5-2 A5-1 F#5-1 G5-4 F#5-1 E5-1 D5-2 E5-2 C#5-2 D5-8 A5-1 A5-1 B5-1 A5-1 F#5-2 D5-2 G5-1 G5-1 A5-1 G5-1 E5-4 F#5-1 F#5-1 G5-1 F#5-1 D5-2 B4-2 C#5-2 E5-2 A4-4 D5-2 F#5-1 E5-1 A5-4 B5-2 D6-2 B5-4 G5-1 F#5-1 E5-2 C#5-2 E5-2 D5-8", ac: "D A Bm G D G A D D Em Bm A D G A D" }, ["Flauta, pizzicato y golpes de madera: un taller a buen ritmo.", "Flute, pizzicato and woodblocks: a workshop in full swing."], MU_DATO);
muRuta("La ciudad de papel", "Paper City", 1870, [[1870, 1914]], { bpm: 138, compas: 3, sub: 2, voz: "acordeon", voz2: "cuerdas", est: "vals", acv: "piano", vol: 0.95, mel: "E5-2 G5-2 F#5-2 C6-4 B5-2 A5-2 G5-2 E5-2 D5-6 D5-2 F5-2 E5-2 B5-4 A5-2 G5-2 F5-2 D5-2 E5-6 E5-2 G5-2 F#5-2 C6-4 D6-2 E6-2 D6-2 C6-2 A5-6 F5-2 A5-2 C6-2 B5-2 A5-2 G5-2 D5-2 E5-2 B4-2 C5-6", ac: "C C Am G G7 G7 G7 C C C7 F F Dm G G7 C" }, ["Vals de acordeón para una fama que no dura.", "An accordion waltz for a fame that won't last."], MU_DATO);
muRuta("El coleccionista", "The Collector", 1915, [[1915, 1934]], { bpm: 112, compas: 4, sub: 2, voz: "chelo", voz2: "acordeon", est: "tango", mel: "D5-3 F5-1 E5-2 A5-2 A5-4 G5-2 F5-2 E5-3 G5-1 F5-2 D5-2 C#5-6 A4-2 D5-3 F5-1 E5-2 Bb5-2 A5-2 Bb5-2 G5-2 D5-2 F5-2 E5-2 C#5-2 E5-2 D5-8 F5-3 G5-1 A5-4 C6-2 Bb5-2 A5-4 Bb5-3 A5-1 G5-4 A5-6 R-2 D6-3 C6-1 Bb5-2 F5-2 G5-2 F5-2 D5-2 G5-2 F5-1 E5-1 D5-2 C#5-2 E5-2 D5-8", ac: "Dm Dm A7 A Dm Gm A7 Dm F F Gm A Bb Gm A7 Dm" }, ["Tango de guantes grises.", "A tango in grey gloves."], MU_DATO);
muRuta("Ruido", "Noise", 1935, [[1935, 1951]], { bpm: 104, compas: 4, sub: 2, voz: "metal", voz2: "piano", est: "swing", mel: "R-2 G4-1 Bb4-1 A4-2 D5-2 D5-6 C5-1 Bb4-1 C5-2 A4-2 F4-4 G4-8 R-2 G4-1 Bb4-1 A4-2 F5-2 Eb5-6 D5-1 C5-1 D5-2 C5-1 A4-1 F#4-4 G4-8 Bb4-2 D5-2 F5-4 Eb5-1 D5-1 C5-2 G4-4 A4-2 C5-2 Eb5-4 D5-6 R-2 G5-4 F5-2 D5-2 Eb5-2 C5-2 G4-4 Bb4-1 A4-1 G4-2 F#4-2 A4-2 G4-8", ac: "Gm7 Gm7 F7 Gm7 Gm7 Cm7 D7 Gm7 Bb6 Cm7 F7 Bbmaj7 Gm7 Cm7 D7 Gm7" }, ["Trompeta de madrugada y contrabajo que camina.", "A small-hours trumpet over a walking bass."], MU_DATO);
muRuta("La caída", "The Fall", 1952, [[1952, 1974]], { bpm: 116, compas: 4, sub: 2, voz: "guitarra", voz2: "flauta", est: "bossa", vol: 1.15, mel: "B4-3 D5-1 C#5-2 F#5-2 E5-6 D5-2 C5-3 E5-1 D5-2 C5-2 A4-8 B4-3 D5-1 C#5-2 G5-2 F#5-6 E5-2 D#5-2 C5-2 A4-2 B4-2 E4-8 G5-3 F#5-1 E5-4 A5-2 G5-1 F#5-1 D5-4 F#5-3 E5-1 D5-4 G5-2 F#5-1 E5-1 B4-4 C5-2 E5-2 G5-2 E5-2 F#5-2 D#5-2 B4-4 B4-2 C5-2 A4-2 F#4-2 E4-8", ac: "Em7 Em7 Am7 Am7 Em7 Bm7 B7 Em7 Cmaj7 D7 Bm7 Em7 Am7 B7 B7 Em7" }, ["Guitarra lenta para volver a empezar.", "A slow guitar for starting over."], MU_DATO);
muRuta("El archivo", "The Archive", 1975, [[1975, 1991]], { bpm: 92, compas: 4, sub: 4, voz: "gaita", voz2: "acordeon", est: "cumbia", mel: "A4-2 C5-2 B4-2 E5-6 D5-2 C5-2 B4-2 C5-2 D5-2 B4-2 G4-8 A4-2 C5-2 B4-2 E5-6 F5-2 E5-2 D5-2 E5-2 C5-2 B4-2 A4-8 E5-2 E5-2 G5-4 F5-2 E5-2 C5-4 D5-2 D5-2 F5-4 E5-2 D5-2 A4-4 C5-2 B4-2 A4-4 G#4-2 B4-2 E5-4 A4-12 R-4", ac: "Am G Am Am C Dm E Am" }, ["Cumbia de vecinos en cadena, con gaita, llamador y tambora.", "A cumbia for a human chain, with gaita, llamador and tambora drums."], ["En la cumbia colombiana, el tambor llamador solo toca a contratiempo: es el más pequeño y el que sostiene a todos.", "In Colombian cumbia the llamador drum plays only the off-beat: it is the smallest one, and it holds everyone together."]);
muRuta("Las máquinas", "The Machines", 1992, [[1992, 2059]], { bpm: 118, compas: 4, sub: 4, voz: "rhodes", voz2: "sierra", est: "house", vol: 1.1, mel: "A4-2 C5-2 B4-2 E5-2 A4-2 C5-2 B4-2 G5-2 E5-6 D5-2 C5-8 F4-2 A4-2 G4-2 C5-2 F4-2 A4-2 G4-2 E5-2 D5-6 C5-2 B4-8 A4-2 C5-2 B4-2 E5-2 A4-2 C5-2 B4-2 A5-2 G5-6 E5-2 C5-8 D5-4 F5-4 E5-4 D5-4 B4-4 D5-4 A4-8", ac: "Am C F G Am C Dm G,Am" }, ["Pulso electrónico que aprende a equivocarse.", "An electronic pulse learning to make mistakes."], MU_DATO);
muRuta("El Blanco", "The Blank", 2060, [[2060, 2149]], { bpm: 54, compas: 4, sub: 2, voz: "piano", voz2: "coro", est: "ambient", pad: "coro", mel: "E5-4 R-4 C5-2 A4-2 R-4 A4-2 C5-2 B4-4 E5-8 R-4 D5-4 A4-4 C5-4 B4-2 D5-2 C5-4 G4-8", ac: "Cmaj7 Fmaj7 Am7 Em7 G6 Fmaj7 Am7 Cmaj7" }, ["Casi nada: piano, coro y mucho espacio.", "Almost nothing: piano, choir and plenty of room."], ["El silencio también se escribe: en una partitura tiene sus propios signos, uno por cada duración.", "Silence is written too: in a score it has its own signs, one for every length."]);
muRuta("La última página", "The Last Page", 2150, [[2150, 2300]], { bpm: 84, compas: 4, sub: 2, voz: "cuerdas", voz2: "metal", est: "orquesta", mel: "A4-2 C5-2 B4-2 E5-2 G5-6 E5-2 F5-2 E5-2 D5-2 C5-2 D5-8 A4-2 C5-2 B4-2 G5-2 A5-6 F5-2 F5-2 A5-2 G5-2 B4-2 C5-8 C6-4 B5-2 G5-2 A5-6 E5-2 F5-2 G5-2 A5-2 C6-2 B5-8 C6-2 D6-2 E6-4 D6-2 C6-2 A5-4 G5-2 F5-2 D5-2 B4-2 C5-8", ac: "Am C F G Am F F,G C C Am F G C Dm G7 C" }, ["Toda la orquesta, para cerrar y volver a abrir el cuaderno.", "The full orchestra, to close the notebook and open it again."], MU_DATO);
muRuta("Tinta", "Ink", 1700, [[1700, 2300]], { bpm: 122, compas: 4, sub: 2, voz: "marimba", voz2: "pizz", est: "duende", vol: 1.1, mel: "G4-1 B4-1 A4-1 D5-1 R-1 D5-1 B4-2 C5-1 E5-1 D5-1 G5-1 R-2 E5-2 D5-1 B4-1 C5-1 A4-1 B4-1 G4-1 A4-2 D4-4 R-4 G4-1 B4-1 A4-1 D5-1 R-1 D5-1 B4-2 C5-1 E5-1 D5-1 A5-1 R-2 G5-2 F#5-1 D5-1 E5-1 C5-1 A4-1 F#4-1 D4-2 G4-4 R-4", ac: "G C G D G C D G" }, ["El paso de puntillas de una mancha traviesa.", "The tiptoe of a mischievous stain."], MU_DATO);
muRuta("Nina", "Nina", 1700, [[1700, 1900], [1990, 2300]], { bpm: 76, compas: 3, sub: 2, voz: "guitarra", voz2: "chelo", est: "arpegio", acv: "piano", vol: 1.15, mel: "F4-2 A4-2 G4-2 C5-6 D5-2 C5-2 A4-2 G4-6 Bb4-2 D5-2 C5-2 F5-4 C5-2 D5-2 C5-2 G4-2 A4-6 A4-2 D5-2 C5-2 D5-4 F5-2 E5-2 D5-2 C5-2 A4-6 Bb4-2 D5-2 G5-2 F5-4 C5-2 E5-2 D5-2 G4-2 F4-6", ac: "F F Dm C Bb F C F Dm Bb C Dm Gm F C7 F" }, ["Para quien discute contigo porque le importas.", "For the one who argues with you because they care."], MU_DATO);
MUX_GRUPOS.unshift(["La Ruta · temas propios", "The Route · original themes", "ruta"]);
regENL(MUXP.slice(MU_R0).flatMap((x) => [[x.n, x.en], x.d, x.dato]).concat([["La Ruta · temas propios", "The Route · original themes"]]));
if (typeof DIC_FR != "undefined") {
  const F = "La tache|Le métier|La ville de papier|Le collectionneur|Bruit|La chute|Les archives|Les machines|Le Blanc|La dernière page|Encre|Nina".split("|"),
    Q = "A mancha|O ofício|A cidade de papel|O colecionador|Ruído|A queda|O arquivo|As máquinas|O Branco|A última página|Tinta|Nina".split("|");
  MUXP.slice(MU_R0).forEach((x, i) => {
    DIC_FR[x.n] = DIC_FR[x.n] || F[i];
    DIC_PT[x.n] = DIC_PT[x.n] || Q[i];
  });
  DIC_FR["La Ruta · temas propios"] = "La Route · thèmes originaux";
  DIC_PT["La Ruta · temas propios"] = "A Rota · temas originais";
}
// En la portada suena «La mancha»; al abrir una temporada suena su tema
const muxElige0mu = muxElige;
muxElige = function () {
  if (CFG.musp != null && CFG.musp >= 0 && MUXP[CFG.musp | 0]) return CFG.musp | 0;
  if (!S) {
    // En la portada: el tema principal, Tinta y Nina, por turnos
    if (MUX.sig) MUX.m = (MUX.m | 0) + 1;
    MUX.sig = 0;
    MUX.esc = null;
    return MU_R0 + [0, 10, 11][(MUX.m | 0) % 3];
  }
  if (MUX.sig) MUX.esc = null;
  if (MUX.esc != null) return MUX.esc;
  return muxElige0mu();
};
muxPiezaEra = muxElige;
function muxTemporada(s) {
  if (CFG.musp != null && CFG.musp >= 0) return;
  MUX.esc = MU_R0 + s;
}
// Todas las piezas al mismo volumen: cuánto sube cada una, en decibelios (medido con build/pruebas/musica.js)
const MU_DB = {"Salon": 14.4, "Gala waltz": 12.4, "Nocturne": 14.4, "Horizon": 21.1, "Greensleeves": 14.2, "Canon in D": 11.8, "Toccata in D minor": 20.6, "Minuet in G": 24.6, "Eine kleine Nachtmusik": 14.8, "Für Elise": 12.8, "Ode to Joy": 14.8, "Silent Night": 13.7, "Jingle Bells": 10.8, "The Blue Danube": 14.9, "Brahms' Lullaby": 13.9, "In the Hall of the Mountain King": 13.2, "Funeral March": 20.5, "Gymnopédie No. 1": 19.2, "The Entertainer": 12.0, "When the Saints": 9.1, "8 bits": 1.5, "Midnight neon": 3.1, "Jukebox": 4.1, "Dance floor": 2.2, "Royal road": 1.7, "Studio lo-fi": 9.6, "Neon rain": 2.7, "Digital raga": 8.0, "Orbit": 19.4, "The Stain": 15.7, "The Craft": 12.5, "Paper City": 15.5, "The Collector": 11.2, "Noise": 9.8, "The Fall": 10.0, "The Archive": 7.3, "The Machines": 2.1, "The Blank": 21.1, "The Last Page": 12.6, "Ink": 15.2, "Nina": 16.2};
const muNivel = (P) => Math.pow(10, (P && MU_DB[P.en] != null ? MU_DB[P.en] : { electro: 2, radio: 4 }[(P || {}).tipo] || 10) / 20);
// Entre una pieza y otra, un respiro
const muxProg0mu = muxProg;
muxProg = function () {
  if (MUX.on && MUX.ctx && MUX.p >= 0 && MUX.p != (MUX.sig ? -2 : muxElige())) MUX.t = Math.max(MUX.t, MUX.ctx.currentTime + 1.1);
  muxProg0mu();
  if (MUX.niv && MUX.nivp !== MUX.p) {
    MUX.nivp = MUX.p;
    MUX.niv.gain.setTargetAtTime(muNivel(MUXP[MUX.p]), MUX.ctx.currentTime + (MUX.i ? 0 : 0.8), 0.12);
  }
};
// Los premios de La Ruta: el motivo completo, en arpa y campana, sobre lo que esté sonando
function muxPremio(gr) {
  if (!CFG.snd || (S && S.bot)) return;
  try {
    muxArma();
    const c = MUX.ctx,
      t = c.currentTime + 0.04;
    if (!MUX.on) MUX.master.gain.setTargetAtTime(0.0001 + 0.3, c.currentTime, 0.02);
    [69, 72, 71, 76].forEach((m, i) => {
      muNota("arpa", m, t + i * 0.11, 1.2, 0.2);
      if (i == 3 || gr) muNota("campana", m + 12, t + i * 0.11, 2, 0.1);
    });
    if (gr) [57, 64, 69, 73, 76].forEach((m) => muNota("cuerdas", m, t + 0.44, 1.8, 0.09));
  } catch (e) {}
}
