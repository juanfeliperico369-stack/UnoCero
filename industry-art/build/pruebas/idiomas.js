// Idiomas: el inglés no deja frases de idiomas/ingles_4_0.txt en español, y los 7 beta traducen los textos de los talleres.
// Uso: node pruebas/idiomas.js <html>
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const D = path.join(__dirname, "..");
  const EN = fs.readFileSync(D + "/idiomas/ingles_4_0.txt", "utf8").trim().split("\n").map((l) => l.split("\t"));
  const TA = ["ui", "his"].flatMap((g) => fs.readFileSync(D + `/talleres/idiomas/claves_${g}.txt`, "utf8").trim().split("\n"));
  const b = await chromium.launch(), p = await b.newPage();
  const E = [];
  p.on("pageerror", (e) => E.push(e.message));
  await p.goto("file://" + path.resolve(process.argv[2] || D + "/../index.html"));
  await p.waitForSelector(".inicio");
  let mal = 0;
  const en = await p.evaluate((EN) => {
    IDI = CFG.idi = "en";
    const n = (s) => s.replace(/#/g, "7");
    return EN.map(([e, i]) => [n(e), trTxt(n(e)), n(i)]).filter((x) => x[1] != x[2] && x[1].replace(/[\s.]+$/, "") != x[2].replace(/[\s.]+$/, ""));
  }, EN);
  mal += en.length;
  console.log("en: " + (EN.length - en.length) + "/" + EN.length);
  en.slice(0, 12).forEach((x) => console.log("   " + x.map((y) => y.slice(0, 90)).join(" => ")));
  for (const l of "de it ru zh ja ko tr".split(" ")) {
    const r = await p.evaluate(async ([l, TA]) => {
      const ok = await ixCarga(l);
      CFG.idx = l; IXC.clear(); IXOUT.clear();
      return [ok, TA.filter((t) => t.length > 14 && trX(t) == t), trX("Hire"), trX("Fire"), trX("Thread and Spark")];
    }, [l, TA]);
    mal += r[1].length + !r[0];
    console.log(l + ": sin traducir " + r[1].length + " · " + r.slice(2).join(" / ") + (r[1].length ? " · " + r[1].slice(0, 4).join(" | ") : ""));
  }
  await b.close();
  console.log(`idiomas: ${mal + E.length} errores ${E[0] || ""}`);
  process.exit(mal + E.length ? 1 : 0);
})();
