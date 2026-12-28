// Compras con una tienda de mentira que habla igual que Tienda.java y Tienda.swift: comprar, reabrir, restaurar, reembolso, pago pendiente y datos raros.
// Uso: node compras.js <index.html>
const { chromium } = require("playwright"), path = require("path"), http = require("http"), fs = require("fs");
(async () => {
  // Por http://localhost: con file:// el navegador a veces pierde lo guardado al reabrir (auditoría H-013)
  const srv = http.createServer((q, r) => (r.setHeader("content-type", "text/html; charset=utf-8"), r.end(fs.readFileSync(path.resolve(process.argv[2]))))).listen(0, "127.0.0.1");
  await new Promise((r) => srv.once("listening", r));
  const URL0 = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 412, height: 860 } }), E = [], mal = [];
  const abre = async () => {
    const p = await c.newPage(); p.on("pageerror", (e) => E.push(e.message));
    await p.addInitScript(() => { localStorage.setItem("ia30.intro", "1"); window.__tda = []; window.AndroidBridge = { comprar: (s) => __tda.push("comprar " + s), restaurar: () => __tda.push("restaurar"), precios: (j) => __tda.push("precios " + JSON.parse(j).length), anuncio() {} }; });
    await p.goto(URL0); await p.waitForSelector(".inicio"); await p.waitForTimeout(1900); return p;
  };
  const di = (p, o) => p.evaluate((o) => iaCompra(JSON.stringify(o)), o), est = (p) => p.evaluate(() => { const g = JSON.parse(localStorage.getItem("ia30.ruta") || "{}"); return { todo: rtTodo(), all: RT.all | 0, comp: Object.keys(RT.comp).sort().join(), gAll: g.all | 0, gComp: Object.keys(g.comp || {}).sort().join(), don: RT.don | 0 }; });
  const ok = (n, v) => { console.log(v ? "ok " : "MAL", n); if (!v) mal.push(n); };
  let p = await abre(), e;
  ok("al abrir pregunta qué está pagado y los precios", (await p.evaluate(() => __tda.join())).match(/restaurar.*precios \d{3}/));
  await di(p, { skus: [], nueva: 0, quita: 1 }); e = await est(p); ok("sin compras no abre nada", !e.todo && !e.comp);
  await p.evaluate(() => iaTiendaMsg("espera")); e = await est(p); ok("pago pendiente no entrega nada", !e.todo);
  await di(p, { skus: ["pack_2"], nueva: 1, quita: 0 }); e = await est(p); ok("temporada comprada y guardada", e.comp == "pack:2" && e.gComp == "pack:2");
  await di(p, { skus: ["apoyo_3"], nueva: 1, quita: 0 }); e = await est(p); ok("aporte cuenta y no desbloquea", e.don == 1 && !e.todo);
  await di(p, { skus: ["todo"], nueva: 1, quita: 0 }); e = await est(p); ok("juego completo comprado y guardado", e.todo && e.gAll == 1);
  await p.close(); p = await abre(); e = await est(p); ok("sigue pagado al reabrir", e.todo && e.comp == "pack:2");
  await p.evaluate(() => { localStorage.removeItem("ia30.ruta"); }); await p.evaluate(() => { RT.all = 0; RT.comp = {}; });
  await di(p, { skus: ["todo", "pack_2"], nueva: 0, quita: 1 }); e = await est(p); ok("restaura en un teléfono nuevo y lo guarda", e.todo && e.gAll == 1 && e.gComp == "pack:2");
  await di(p, { skus: ["pack_2"], nueva: 0, quita: 1 }); e = await est(p); ok("un reembolso retira solo lo devuelto", !e.todo && e.gAll == 0 && e.comp == "pack:2");
  for (const x of ["{", "null", '{"skus":"todo"}', '{"skus":["nada_que_ver",5,null]}']) await p.evaluate((x) => iaCompra(x), x);
  e = await est(p); ok("datos raros no rompen ni regalan", !e.todo && e.comp == "pack:2");
  console.log("compras", mal.length || E.length ? "FALLA " + mal.concat(E).join(" | ") : "TODO OK"); await b.close(); process.exit(mal.length || E.length ? 1 : 0);
})();
