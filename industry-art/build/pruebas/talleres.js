// Prueba de los Talleres 4.0: juega los 24 encargos y los libres con toques reales, y revisa todas las combinaciones.
// Uso: node talleres.js <juego.html> [carpeta de capturas]
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
(async () => {
  const f = "file://" + path.resolve(process.argv[2]), cap = process.argv[3];
  if (cap) fs.mkdirSync(cap, { recursive: true });
  const b = await chromium.launch(), E = [];
  const falla = (t) => E.push(t);
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, acceptDownloads: true });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => falla("error: " + e.message.slice(0, 200)));
  await p.goto(f);
  await p.waitForSelector('[data-a="taller4"]', { timeout: 60000 });
  // Lo que no depende de la pantalla: moldes, circuitos, piezas por época y textos
  (await p.evaluate(() => {
    const R = [];
    const U = [...new Set(["camisa", "corse", "chaleco", "chaqueta", "tunica", "capa"])];
    let peor = 9;
    U.forEach((cu) => HYM.ma[1].forEach((ma) => HYM.ba[1].forEach((ba) => ["nada", "bolsillos", "cinta"].forEach((ad) => {
      const m = hyAcomoda(hyMolde({ cu, ma: ma[0], ba: ba[0], ad }));
      if (!m) R.push("no cabe " + [cu, ma[0], ba[0], ad]);
      else peor = Math.min(peor, hyCorte({ p: hyMolde({ cu, ma: ma[0], ba: ba[0], ad }), q: m.Q }).us);
    }))));
    if (peor < 0.6) R.push("corte del taller pobre " + peor);
    for (let i = 0; i < 300; i++) {
      const X = hyCircuito({ cap: i % 2 ? 2 : -1, d: { ex: i % 3 ? "nada" : "manual" } });
      X.g = X.g.map(() => 0);
      const on = hyLuz(X);
      if (!X.fin.every((t) => on.has(t))) R.push("circuito sin solución");
      if (X.min < 3) R.push("circuito ya resuelto " + X.min);
    }
    for (let y = 1700; y <= 2300; y += 5) ["moda", "tec"].forEach((k) => Object.keys(hyTab(k)).forEach((q) => hyHay(k, q, y).length < 2 && R.push("pocas piezas " + [k, q, y])));
    const cuatro = (L) => Array.isArray(L) && L.length == 4 && L.every((x) => typeof x == "string" && x);
    [HYPOR.map((x) => x[0]), HYSU.flatMap((x) => [x[0], x[1], x[3], x[4], x[6]]), Object.values(HYSAB), Object.values(HYW), HYCR.flat(), HYFI.flat()].flat().forEach((x) => cuatro(x) || R.push("texto incompleto " + JSON.stringify(x).slice(0, 60)));
    // Cada encargo de la historia se puede cumplir bien con las piezas de su época
    HYCAP.forEach((c, i) => {
      let m = 0;
      for (let q = 0; q < 1500; q++) {
        const d = { vu: Math.random() * 100, la: Math.random() * 100, ta: Math.random() * 100, pa: (Math.random() * 5) | 0 };
        Object.keys(hyTab(c.k)).forEach((s) => (d[s] = hyEl(hyHay(c.k, s, c.y))[0]));
        const s = hySuma({ k: c.k, d });
        m = Math.max(m, c.w.concat(c.s).reduce((t, w) => t + hyCumple(s[w] || 0), 0) / 4);
      }
      if (m < 0.75) R.push("encargo casi imposible " + i + " " + m.toFixed(2));
    });
    return R;
  })).forEach(falla);
  const toca = async (a, v) => {
    const s = v == null ? `#md [data-a="${a}"]` : `#md [data-a="${a}"][data-v="${v}"]`;
    await p.locator(s).first().click({ timeout: 8000 });
  };
  const mira = async (n) => {
    (await p.evaluate(() => {
      const h = document.querySelector("#md .hoja"), R = [];
      if (!h) return ["sin hoja"];
      if (h.scrollWidth > h.clientWidth + 1) R.push("se sale a lo ancho " + h.scrollWidth + ">" + h.clientWidth);
      h.querySelectorAll("button,.hy-file,input").forEach((x) => {
        const r = x.getBoundingClientRect();
        const mi = x.closest(".hy-rej") ? 40 : 43.5;
        if (r.width && (r.width < mi || r.height < mi) && x.type != "file" && !x.closest(".k")) R.push("pequeño " + (x.dataset.a || x.className) + " " + r.width.toFixed(0) + "x" + r.height.toFixed(0));
        if (x.scrollWidth > x.clientWidth + 2) R.push("texto cortado " + x.textContent.slice(0, 30));
      });
      if (/undefined|NaN|\[object/.test(h.innerText)) R.push("texto roto: " + h.innerText.match(/.{0,20}(undefined|NaN|\[object).{0,20}/)[0]);
      return [...new Set(R)];
    })).forEach((x) => falla(n + ": " + x));
  };
  const foto = async (n) => cap && (await p.screenshot({ path: path.join(cap, n + ".png") }));
  await p.locator('[data-a="taller4"]').first().click();
  await mira("prólogo"); await foto("00-prologo");
  await toca("taller4");
  await mira("menú"); await foto("01-menu");
  const N = [];
  const juega = async (n, i) => {
    await mira(n + " escuchar"); if (i < 2) await foto(n + "-0");
    await toca("hyq", i % 3);
    if (await p.locator('#md [data-a="hyq"]').count()) await toca("hyq");
    await toca("hyva", 1);
    await mira(n + " diseñar"); if (i < 2) await foto(n + "-1");
    // Un jugador atento: elige lo que cumple lo pedido entre 60 mezclas
    await p.evaluate((q) => {
      const C = HYS.cur; let m = -9, M = null;
      for (let t = 0; t < (q % 4 == 3 ? 1 : 60); t++) { ACT["hydado"](); const s = hySuma(C), v = C.w.reduce((a, w) => a + hyCumple(s[w] || 0), 0) - (hyCosto(C) > C.b ? 0.8 : 0); if (v > m) (m = v), (M = JSON.stringify(C.d)); }
      C.d = JSON.parse(M); C.cut = C.cir = null; hyPinta();
    }, i);
    await toca("hytab", "col"); await mira(n + " color"); if (i < 2) await foto(n + "-2");
    await toca("hyva", 2); await mira(n + " taller"); if (i < 2) await foto(n + "-3");
    const moda = await p.evaluate(() => HYS.cur.k == "moda");
    if (moda) {
      await toca("hyrot"); await toca("hycel", 0); await toca("hyaut"); if (i < 2) await foto(n + "-4");
      await toca("hycor");
    } else {
      const X = await p.evaluate(() => { const X = HYS.cur.cir; return X.M.map((m, i) => { let k = 0; while (m && hyGira(m, X.g[i] + k) != m) k++; return k; }); });
      for (let j = 0; j < X.length; j++) for (let k = 0; k < X[j]; k++) await toca("hygir", j);
      await foto(n + "-4");
      await toca("hycon");
    }
    await mira(n + " quién"); if (i < 2) await foto(n + "-5");
    const H = await p.locator('#md [data-a="hyqui"]').count();
    await p.locator('#md [data-a="hyqui"]').nth(i % H).click();
    if (await p.locator('#md [data-a="hyvis"]').count() && i % 2) await toca("hyvis");
    await toca("hyetq", i % 3);
    await toca("hyhace");
    if (await p.locator('#md [data-a="hydil"]').count()) { await mira(n + " dilema"); if (i < 2) await foto(n + "-6"); await toca("hydil", i % 2); }
    for (let g = 0; g < 12 && !(await p.locator('#md [data-a="hylisto"]').count()); g++) {
      if (g == 0) { await mira(n + " mostrar"); if (i < 2) await foto(n + "-7"); }
      for (const a of ["hyfla", "hypose", "hyarr", "hyprb", "hyres"]) if (await p.locator(`#md [data-a="${a}"]`).count()) { await toca(a); break; }
    }
    await mira(n + " resultado"); await foto(n + "-8");
    N.push(await p.evaluate(() => HYS.cur.res.p + "/" + HYS.f));
    await toca("hylisto");
    if (i == 12) await p.evaluate(() => { const g = HYS.f; HYS.f = 2000; ACT["hyjus"](); Object.keys(HYME).forEach((k) => ACT["hymej"](k)); if (Object.keys(HYS.me).length != 5) throw Error("mejoras"); HYS.f = g; ACT["taller4"](); });
    for (let g = 0; g < 4; g++) {
      if (await p.locator('#md [data-a="hyemp"]').count()) { await mira("empeño"); await foto("empeno"); await toca("hyemp"); }
      else if (await p.locator('#md [data-a="hysuc"]').count()) { await mira("suceso"); await foto("suceso"); await toca("hysuc", i % 2); }
      else if (await p.locator('#md [data-a="hysuok"]').count()) await toca("hysuok");
      else break;
    }
  };
  for (let i = 0; i < 24; i++) { await toca("hycap", i); await juega("c" + String(i + 1).padStart(2, "0"), i); }
  await mira("final"); await foto("90-final");
  console.log("notas de la historia: " + N.join(" ") + " · " + (await p.evaluate(() => JSON.stringify({ f: HYS.f, r: HYS.r, c: HYS.c, o: HYS.o, no: HYS.no }))));
  for (let i = 0; i < 6; i++) { await p.evaluate(() => ACT["hylib"]()); if (!i) { await mira("sin fin"); await foto("91-sinfin"); } await toca("hynue", ["moda|1720", "tec|2250", "moda|0", "tec|1860", "moda|2160", "tec|0"][i]); await juega("e" + i, 5 + i); }
  // Dibujar por gusto, archivo, libro y mesa
  await p.evaluate(() => ACT["hydib"]()); await toca("hydi2", "moda"); await toca("hydado"); await toca("hytab", "col"); await toca("hypat", 4); await mira("patrón"); await foto("92-patron");
  const antes = await p.evaluate(() => HYS.mi);
  await p.locator("#hypix i").nth(30).click();
  if (antes == (await p.evaluate(() => HYS.mi))) falla("el patrón no se pinta");
  await toca("hyguar"); await mira("pieza"); await foto("93-pieza");
  await toca("hyarc"); await mira("archivo"); await foto("94-archivo");
  const [d] = await Promise.all([p.waitForEvent("download", { timeout: 15000 }), toca("hylibro")]);
  const z = await d.path(), zt = fs.readFileSync(z);
  if (zt.slice(0, 2).toString() != "PK" || zt.slice(30, 38).toString() != "mimetype") falla("el EPUB no está bien armado");
  if (cap) fs.copyFileSync(z, path.join(cap, "libro.epub"));
  const mal = await p.evaluate(() => { const R = []; HYS.arch.forEach((a) => { const x = new DOMParser().parseFromString(hySvgX(a), "image/svg+xml"); if (x.querySelector("parsererror")) R.push("dibujo mal formado " + a.t); }); return R; });
  mal.forEach(falla);
  await p.evaluate(() => ACT["hyjus"]()); await mira("mesa"); await foto("95-mesa");
  // Un paquete con marcas de página no ejecuta nada
  await p.evaluate(() => ACT["hylib"]());
  await p.locator('#md .hy-file input').setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ tipo: "paquete-industry-art", v: 1, materiales: [{ tit: "<img src=x onerror=window.MAL=1>", pers: ["<img src=x onerror=window.MAL=1>", "Ana"] }] })) });
  await p.waitForFunction(() => HYS.lb.length == 2, null, { timeout: 8000 }).catch(() => falla("no llegaron los personajes de Like Book"));
  for (let i = 0; i < 8; i++) await p.evaluate(() => { HYS.cur = null; HYS.su = null; ACT["hynue"]("moda|1990"); });
  if (await p.evaluate(() => window.MAL || document.querySelector("#md img"))) falla("un paquete metió código");
  // Se guarda: al volver, todo sigue ahí
  const a1 = await p.evaluate(() => [HYS.n, HYS.cap, HYS.arch.length].join());
  await p.reload(); await p.waitForSelector('[data-a="taller4"]');
  if (a1 != (await p.evaluate(() => [HYS.n, HYS.cap, HYS.arch.length].join()))) falla("no se guardó");
  // Otros idiomas y pantallas: menú, diseño y cortes
  for (const [l, w, h] of [["en", 1280, 800], ["fr", 800, 360], ["pt", 320, 568]]) {
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate((l) => { CFG.idi = l; cfgSv(); ACT["taller4"](); }, l); await mira(l + " menú"); await foto("i-" + l + "-menu");
    await p.evaluate(() => { HYS.cur = null; HYS.su = null; ACT["hynue"]("moda|1930"); }); await toca("hyq", 0); await toca("hyq"); await toca("hyva", 1); await mira(l + " diseño"); await foto("i-" + l + "-diseno"); await toca("hyva", 2); await mira(l + " corte"); await foto("i-" + l + "-corte");
  }
  await b.close();
  const U = [...new Set(E)];
  console.log(U.length ? U.join("\n") + "\n" + U.length + " errores" : "talleres: 0 errores");
  process.exit(U.length ? 1 : 0);
})().catch((e) => { console.log("fallo: " + e.message); process.exit(1); });
