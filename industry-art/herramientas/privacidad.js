// Política de privacidad para las tiendas y lista de productos, sacadas del propio juego.
// Uso: node herramientas/privacidad.js <index.html> <privacidad.html> [productos.csv]
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const [ix, sal, csv] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), R = {};
  for (const l of ["es", "en"]) {
    const p = await (await b.newContext()).newPage();
    await p.addInitScript((i) => { localStorage.setItem("ia30.intro", "1"); localStorage.setItem("ia16.cfg", JSON.stringify({ idi: i })); }, l);
    await p.goto("file://" + path.resolve(ix)); await p.waitForSelector(".inicio");
    R[l] = await p.evaluate(() => {
      const web = [polDat(), polTer()], ya = window.AndroidBridge;
      window.AndroidBridge = { anuncio() {} }; // el texto de la versión de tienda, que es la que lleva anuncios
      const app = [polDat(), polTer()]; op(""); ACT.pol("");
      const x = document.querySelector(".pol").cloneNode(true); window.AndroidBridge = ya;
      x.querySelectorAll("button,svg,.bts").forEach((e) => e.remove());
      const limpio = [...x.querySelectorAll("*")].reverse(); limpio.forEach((e) => [...e.attributes].forEach((a) => e.removeAttribute(a.name)));
      return { h: x.innerHTML, web, app };
    });
    if (l == "es" && csv) fs.writeFileSync(csv, "\ufeffID del producto,Nombre,Precio USD,Prioridad\n" + (await p.evaluate(() => [["todo", "Juego completo", "2.99", "1 obligatorio"], ...[1, 3, 5, 10].map((n) => ["apoyo_" + n, "Aporte de " + n, n + ".00", "1 obligatorio"]), ...RTH.map((_, i) => ["pack_" + i, "Temporada " + (i + 1), "0.99", "1 obligatorio"]), ...RTCOL.map((o) => [rtSku(o.id), rtNom(o), (RTT[o.t][4] / 100).toFixed(2), "2 después"])].map((f) => f.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n"), null)));
  }
  await b.close();
  const n = { es: "En iPhone y iPad no hay anuncios y las compras las cobra Apple. La versión para navegador y la completa no llevan anuncios ni compras.", en: "On iPhone and iPad there are no ads, and purchases are charged by Apple. The browser version and the full edition have no ads or purchases." };
  fs.writeFileSync(sal, `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Industry Art · Privacidad / Privacy</title><style>body{margin:0;background:#efe9d6;color:#151515;font:1.05rem/1.55 system-ui,sans-serif}main{max-width:44rem;margin:0 auto;padding:24px 18px 60px}h2{font-size:1.7rem}h3{margin:1.6em 0 .3em}nav a{color:#13607a;font-weight:700;margin-right:14px}section+section{border-top:3px double #151515;margin-top:48px}</style><main><nav><a href="#es">Español</a><a href="#en">English</a></nav>${["es", "en"].map((l) => `<section id="${l}" lang="${l}">${R[l].h}<p>${n[l]}</p></section>`).join("")}</main></html>`);
  console.log("privacidad", fs.statSync(sal).size);
})();
