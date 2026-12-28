// ---------- Inglés 4.0: frases que salían en español o a medias (auditoría del 26 de diciembre) ----------
// La lista es idiomas/ingles_4_0.txt: español, tabulador, inglés; # es cualquier número. Aquí llega como ENP.
{
  const M = new Map(/*ENP*/),
    X = /\d[\d.,]*\d|\d/g,
    E = /^([\s,.;:()·▲▼★✓●🔥✂"]*)([\s\S]*?)([\s,.;:()★✓●🔥✂]*)$/u,
    num = (n) => (/^\d{1,3}(\.\d{3})+$/.test(n) ? n.replace(/\./g, ",") : /^\d+,\d{1,2}$/.test(n) ? n.replace(",", ".") : n);
  const una = (t) => {
    if (M.has(t)) return M.get(t);
    const m = t.match(E);
    if (!m || !m[2]) return null;
    const N = [],
      q = m[2].replace(X, (x) => (N.push(num(x)), "#")),
      r = M.get(m[2]) || M.get(q) || M.get(m[2] + m[3].trim()) || M.get(q + m[3].trim());
    if (r == null) return null;
    const fin = M.has(m[2]) || M.has(q) ? m[3] : "";
    let i = 0;
    return m[1] + r.replace(/#/g, () => (N[i] != null ? N[i++] : "")) + fin;
  };
  const ido = new Set(),
    t0 = trTxt;
  trTxt = function (t) {
    if (IDI != "en" || !t || t.length < 4) return t0(t);
    if (ido.has(t)) return t;
    let r = una(t);
    if (r == null && t.length > 12) {
      const P = t.split(/( · |: |; |(?<=[.!?]) )/);
      if (P.length > 1) {
        const R = P.map((x, i) => (i % 2 ? x : una(x)));
        if (R.some((x, i) => i % 2 == 0 && x != null)) r = P.map((x, i) => (R[i] != null ? R[i] : t0(x))).join("");
      }
    }
    if (r == null) return t0(t);
    if (ido.size > 20000) ido.clear();
    ido.add(r);
    return r;
  };
}
