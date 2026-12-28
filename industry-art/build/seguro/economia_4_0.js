// ===== Economía 4.0 (auditoría H-003 y H-005): solo en partidas nuevas; las guardadas siguen con sus números =====
// El cine de antes de 2020 movía mucho menos dinero. Presupuesto típico buscado, en dólares de cada época:
// 1925 ≈ 0,3 M (MGM promediaba unos 0,16 M), 1945 ≈ 0,9 M, 1965 ≈ 2,2 M, 1985 ≈ 17 M, 1995 ≈ 36 M, 2005 ≈ 60 M (promedios de la MPA).
const ECC = [
  [1895, 0.3],
  [1900, 0.2],
  [1910, 0.046],
  [1920, 0.019],
  [1925, 0.028],
  [1935, 0.026],
  [1945, 0.035],
  [1955, 0.055],
  [1965, 0.13],
  [1975, 0.17],
  [1985, 0.38],
  [1995, 0.64],
  [2005, 0.8],
  [2015, 0.88],
  [2022, 1],
];
let ECNEW = false;
const ecoOn = () => !S || ECNEW || S.ec4 >= 4;
const ecoCine = (y) => {
  if (y <= ECC[0][0]) return ECC[0][1];
  for (let i = 1; i < ECC.length; i++)
    if (y <= ECC[i][0]) {
      const [a, p] = ECC[i - 1],
        [b, q] = ECC[i];
      return Math.exp(Math.log(p) + ((Math.log(q) - Math.log(p)) * (y - a)) / (b - a));
    }
  return 1;
};
const mkGameE0 = mkGame;
mkGame = function (o) {
  ECNEW = true;
  try {
    const r = mkGameE0(o);
    if (S) S.ec4 = 4;
    if (r && r !== S) r.ec4 = 4;
    return r;
  } finally {
    ECNEW = false;
  }
};
// Ser grande cuesta: la caja que pasa de 30 obras típicas paga cada mes gente, edificios y seguros; desde 60, el doble; desde 100, el cuádruple.
const ecoPeso = () => [0.006, 0.015, 0.02, 0.025, 0.03][S.df == null ? 1 : S.df] || 0.015;
const ecoRef = () => Math.max(...[0, 1, 2, 3, 4, 5].map((m) => (yr() >= MD[m][2] ? TB(m) : 0)));
const ecoMes = () => {
  if (!(S.ec4 >= 4) || !(S.cash > 0)) return 0;
  const t = ecoRef();
  return (Math.max(0, S.cash - 30 * t) + Math.max(0, S.cash - 60 * t) + 2 * Math.max(0, S.cash - 100 * t)) * ecoPeso();
};
on("mes", () => {
  if (!S || S.pre) return;
  const n = Math.round(ecoMes());
  if (n > 0) gasta("fijos", n);
  if (n > 0 && !S.ec4av) {
    S.ec4av = 1;
    nws(dualReg("Tu estudio ya es grande: cada mes paga más gente, edificios y seguros. Dinero quieto, dinero que se gasta.", "Your studio is big now: every month it pays for more people, buildings and insurance. Idle money gets spent."));
  }
});
