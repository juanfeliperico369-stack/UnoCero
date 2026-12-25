// ---------- Idiomas 3.0 (beta) ----------
// Siete idiomas más, sobre el inglés: CFG.idi = "en" y CFG.idx = el idioma. Lo que un diccionario no trae se ve en inglés.
// Los diccionarios van comprimidos dentro del mismo archivo y solo se abre el que se usa.
const IXL = { de: "Deutsch", it: "Italiano", ru: "Русский", zh: "简体中文", ja: "日本語", ko: "한국어", tr: "Türkçe" };
const IXS = { zh: "zh-Hans" };
IXM = {};
const IXOUT = new Set();
const IXC = new Map();
const ixOn = () => !!(CFG.idx && IXM[CFG.idx]);
async function ixAbre(id) {
  const e = document.getElementById(id);
  if (!e || typeof DecompressionStream == "undefined") return null;
  const b = Uint8Array.from(atob(e.textContent.trim()), (c) => c.charCodeAt(0));
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}
let IXK = null;
async function ixCarga(l) {
  if (IXM[l]) return true;
  try {
    IXK = IXK || (await ixAbre("ix-k"));
    const t = await ixAbre("ix-" + l);
    if (!IXK || !t) return false;
    const K = IXK.split("\n"),
      V = t.split("\n"),
      M = new Map();
    K.forEach((k, i) => V[i] && M.set(k, V[i]));
    IXM[l] = M;
    return true;
  } catch (e) {
    return false;
  }
}
const ixMay = (r, k) => (/^[A-Z]/.test(k) ? r[0].toUpperCase() + r.slice(1) : /^[a-z]/.test(k) && CFG.idx != "de" ? r[0].toLowerCase() + r.slice(1) : r);
function ixUna(k) {
  const D = IXM[CFG.idx];
  let r = D.get(k.toLowerCase());
  if (r != null) return ixMay(r, k);
  const m = k.match(/^([\s,.;()·▲▼★✓●🔥✂]*)([\s\S]*?)([\s,.;()★✓●🔥✂:!?]*)$/);
  if (!m || !m[2]) return null;
  r = D.get(m[2].toLowerCase());
  if (r != null) return m[1] + ixMay(r, m[2]) + m[3];
  const N = [],
    q = m[2].replace(XRE, (x) => (N.push(x), "#"));
  r = N.length ? D.get(q.toLowerCase()) : null;
  if (r == null) return null;
  let i = 0;
  return m[1] + ixMay(r, m[2]).replace(/#/g, () => (N[i] != null ? N[i++] : "")) + m[3];
}
const IXMES = "Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec".split(",");
function ixMes(m, l) {
  try {
    return new Intl.DateTimeFormat(l, { month: "short" }).format(new Date(2001, IXMES.indexOf(m), 15));
  } catch (e) {
    return m;
  }
}
function ixTxt(t) {
  if (!t || !/[A-Za-z]/.test(t) || IXOUT.has(t)) return t;
  const c = IXC.get(t);
  if (c != null) return c;
  const a = t.match(/^\s*/)[0],
    z = t.match(/\s*$/)[0],
    k = t.trim();
  let r = ixUna(k);
  if (r == null) {
    const P = k.split(/( · |: | \/ | — | → |(?<=[.!?]) )/);
    let n = 0;
    const q = P.map((x, i) => {
      if (i % 2) return x;
      const y = x.trim();
      if (!y) return x;
      const f = y.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)( \d[\d\s–-]*)(?:(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)( \d+))?(, \d+)?$/);
      if (f) {
        n++;
        return ixMes(f[1], CFG.idx) + f[2] + (f[3] ? ixMes(f[3], CFG.idx) + f[4] : "") + (f[5] || "");
      }
      const f2 = y.match(/^(\d+(?: ?[–-] ?\d+)?) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)( [–-] )?(?:(\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec))?$/);
      if (f2) {
        n++;
        return f2[1] + " " + ixMes(f2[2], CFG.idx) + (f2[5] ? (f2[3] || " – ") + f2[4] + " " + ixMes(f2[5], CFG.idx) : "");
      }
      const v = ixUna(y);
      if (v != null) {
        n++;
        return x.replace(y, () => v);
      }
      const m = y.match(/^([+\-−]?[$€£]?\d[\d.,]*\s?[KMB%]?) (.+)$/),
        w = m ? ixUna(m[2]) : null;
      if (w != null) {
        n++;
        return m[1] + " " + w;
      }
      return x;
    });
    if (n) r = q.join("");
  }
  r = r == null ? t : a + r + z;
  if (IXC.size > 30000) IXC.clear();
  if (IXOUT.size > 60000) IXOUT.clear();
  IXC.set(t, r);
  if (r != t) IXOUT.add(r);
  return r;
}
const trTxt0ix = trTxt;
trTxt = function (t) {
  return CFG.idx && IXOUT.has(t) ? t : trTxt0ix(t);
};
const trX0ix = trX;
trX = function (t) {
  if (!ixOn()) return trX0ix(t);
  if (!t || IXOUT.has(t)) return t;
  const d = IXM[CFG.idx].get(t.toLowerCase());
  return d != null ? ixMay(d, t) : ixTxt(trTxt0ix(t));
};
const idiomaX0ix = idiomaX;
idiomaX = function () {
  IXC.clear();
  IXOUT.clear();
  idiomaX0ix();
  document.documentElement.lang = ixOn() ? IXS[CFG.idx] || CFG.idx : CFG.idi || "es";
};
const cfgi0ix = ACT["cfgi"];
ACT["cfgi"] = (v) => {
  if (!IXL[v]) {
    CFG.idx = null;
    cfgi0ix(v);
    return;
  }
  ixCarga(v).then((ok) => {
    if (!ok) {
      toast("This language needs a newer browser");
      return;
    }
    CFG.idx = v;
    cfgi0ix("en");
  });
};
ACT["idimas"] = () =>
  op(
    `<div class="c"><h2>Idioma · Language</h2><div class="chips" translate="no">${[
      ["es", "Español"],
      ["en", "English"],
      ["fr", "Français"],
      ["pt", "Português"],
    ]
      .concat(Object.entries(IXL).map(([k, n]) => [k, n + " (beta)"]))
      .map(([k, n]) => `<button class="ch${(CFG.idx || CFG.idi || "es") == k ? " on" : ""}" data-a="cfgi" data-v="${k}">${n}</button>`)
      .join("")}</div><p class="m" translate="no">Beta: machine translation, not yet reviewed by native speakers. Anything missing appears in English.</p><p class="m" translate="no">Models: OPUS-MT / Tatoeba, Helsinki-NLP (de, tr: CC BY 4.0 · it, ru, zh: Apache 2.0) · FuguMT, Satoshi Takahashi (ja: CC BY-SA 4.0) · MADLAD-400, Google (ko: Apache 2.0). Texts filtered and edited.</p></div>`,
  );
const ajM0ix = ajM;
ajM = function () {
  const r = ajM0ix.apply(this, arguments);
  document.querySelectorAll('#md .ch[data-a="cfgi"]').forEach((b) => b.classList.toggle("on", b.dataset.v == (CFG.idx || CFG.idi || "es")));
  const u = document.querySelector('#md .ch[data-a="cfgi"][data-v="pt"]');
  if (u && !document.querySelector('#md .ch[data-a="cfgi"][data-v="de"]')) {
    u.parentElement.setAttribute("translate", "no");
    u.insertAdjacentHTML(
      "afterend",
      Object.entries(IXL)
        .map(([k, n]) => `<button class="ch${CFG.idx == k ? " on" : ""}" data-a="cfgi" data-v="${k}">${n} <small>beta</small></button>`)
        .join(""),
    );
  }
  return r;
};
const heroIdiX0ix = heroIdiX;
heroIdiX = function () {
  heroIdiX0ix();
  const h = document.querySelector(".hero-idi");
  if (!h || h.querySelector('[data-a="idimas"]')) return;
  h.setAttribute("translate", "no");
  if (CFG.idx) h.querySelectorAll(".on").forEach((b) => b.classList.remove("on"));
  h.insertAdjacentHTML("beforeend", `<button class="ch idi${CFG.idx ? " on" : ""}" data-a="idimas" data-l="${CFG.idx ? CFG.idx.toUpperCase() : "+"}" aria-label="More languages"></button>`);
};
if (CFG.idx) {
  // Mientras se abre el diccionario se ve en inglés; después se repinta solo
  ixCarga(CFG.idx).then((ok) => {
    if (!ok) return;
    CFG.idi = IDI = "en";
    TRCX.clear();
    idiomaX();
    heroIdiX();
  });
}
