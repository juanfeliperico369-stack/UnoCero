// Saca los textos del juego en tablas para revisar ortografía y traducción. Uso: node herramientas/textos.js <index.html> <carpeta>
//   es-en-fr-pt.tsv: cada texto en español y como se ve en inglés, francés y portugués.   en-beta.tsv: el inglés y los siete idiomas en beta.
//   La historia, los acontecimientos y las corrientes están aparte, en build/ruta/*.txt y build/idiomas/{historia,canon}_*.txt.
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [ix, D] = process.argv.slice(2), I = path.join(__dirname, "../build/idiomas"), lim = (x) => String(x == null ? "" : x).replace(/[\t\n\r]+/g, " ");
  fs.mkdirSync(D, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage();
  await p.addInitScript(() => localStorage.setItem("ia30.intro", "1"));
  await p.goto("file://" + path.resolve(ix)); await p.waitForSelector(".inicio");
  const F = await p.evaluate(() => {
    const fr = dicCarga9("fr"), pt = dicCarga9("pt"), K = [...new Set([...Object.keys(fr), ...Object.keys(pt)])], a = CFG.idi;
    CFG.idi = "en"; if (typeof IDI == "string") IDI = "en"; const r = K.map((k) => [k, trTxt(k), fr[k], pt[k]]); CFG.idi = a; return r;
  });
  await b.close();
  fs.writeFileSync(path.join(D, "es-en-fr-pt.tsv"), "es\ten\tfr\tpt\n" + F.map((f) => f.map(lim).join("\t")).join("\n") + "\n");
  const L = ["claves", "de", "it", "ru", "zh", "ja", "ko", "tr"], C = L.map((l) => fs.readFileSync(path.join(I, l + ".txt"), "utf8").split("\n"));
  fs.writeFileSync(path.join(D, "en-beta.tsv"), "en\t" + L.slice(1).join("\t") + "\n" + C[0].map((_, i) => C.map((c) => lim(c[i])).join("\t")).join("\n"));
  console.log("textos", F.length, "· sin inglés propio:", F.filter((f) => f[0] == f[1] && /\s/.test(f[0])).length, "· claves en beta:", C[0].length - 1, L.slice(1).map((l, i) => l + " " + C[i + 1].filter(Boolean).length).join(", "));
})();
