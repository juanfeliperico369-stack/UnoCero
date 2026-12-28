// Kit de lanzamiento: gráfico y capturas para las tiendas, 70 publicaciones y videos verticales, todo sacado del juego.
// Uso: node herramientas/kit.js <index.html> <carpeta> [tienda|posts|videos]   (necesita playwright y ffmpeg)
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [F, D, QUE] = process.argv.slice(2), U = "file://" + path.resolve(F);
const d = (...x) => { const p = path.join(D, ...x); fs.mkdirSync(path.dirname(p), { recursive: true }); return p; };
const abre = async (b, o, idi) => {
  const c = await b.newContext(o), p = await c.newPage();
  await p.addInitScript((i) => { localStorage.setItem("ia30.intro", "1"); if (!localStorage.getItem("ia16.cfg")) localStorage.setItem("ia16.cfg", JSON.stringify({ idi: i })); }, idi || "es");
  await p.goto(U); await p.waitForSelector(".inicio"); await p.waitForTimeout(900);
  return p;
};
const partida = (p, y, sem) => p.evaluate(([y, sem]) => { nw(); document.querySelector("#ny").value = y; pv(); ACT.start(""); cx(); window.tutTabs = () => [0, 1, 2, 3, 4, 5]; S.tut = null; CFG.pag = 0; RT.dia = 1e6; for (let i = 0; i < sem; i++) step(); PZ = []; S.cer = []; cx(); pg(); }, [y, sem || 0]);
const marco = (img, t, s, fuentes, col) => `<style>${fuentes}*{box-sizing:border-box}body{margin:0;width:1080px;height:1920px;background:${col[0]};display:flex;flex-direction:column;align-items:center;overflow:hidden;font-family:Cuerpo}h1{font:400 104px/.94 Titulos;margin:54px 60px 0;color:${col[1]};text-transform:uppercase;text-align:center}p{font-size:42px;line-height:1.25;margin:22px 90px 40px;color:${col[1]};text-align:center}img{width:860px;border:10px solid #15121d;border-radius:34px;box-shadow:16px 16px 0 #15121d}</style><h1>${t}</h1><p>${s}</p><img src="${img}">`;
(async () => {
  const b = await chromium.launch();
  const lee = await abre(b, { viewport: { width: 412, height: 860 } });
  const fuentes = await lee.evaluate(() => document.getElementById("fuente").textContent);
  if (!QUE || QUE == "tienda") {
    const T = {
      es: [["portada", "Dirige tu propio estudio", "Cine, series, videojuegos, teatro, música y libros"], ["oficina", "Camina por tu oficina", "Cada mesa es una decisión"], ["ruta", "Una historia en cien páginas", "Se abre jugando, sin pagar"], ["obra", "Crea la obra que quieras", "Género, tono, equipo y presupuesto"], ["museo", "Seis siglos de diseño", "El juego cambia de estilo con la época"], ["diario", "Un dato real cada día", "Para aprender mientras juegas"]],
      en: [["portada", "Run your own studio", "Film, series, video games, theatre, music and books"], ["oficina", "Walk around your office", "Every desk is a decision"], ["ruta", "A story in a hundred pages", "Unlocked by playing, not paying"], ["obra", "Create any work you like", "Genre, tone, crew and budget"], ["museo", "Six centuries of design", "The game changes style with the era"], ["diario", "One real fact every day", "Learn while you play"]],
    };
    const TA = { es: [["moda", "Diseña moda", "Escucha, corta, cose y desfila"], ["tec", "Inventa aparatos", "Conecta la energía y ponlos a prueba"]], en: [["moda", "Design fashion", "Listen, cut, sew and walk the runway"], ["tec", "Invent gadgets", "Wire the power and put them to the test"]] };
    for (const i of ["es", "en"]) T[i].push(...TA[i]);
    const C = [["#f4c430", "#15121d"], ["#13607a", "#fff8e6"], ["#c4202c", "#fff8e6"], ["#efe9d6", "#15121d"], ["#2f8f83", "#fff8e6"], ["#15121d", "#f4c430"], ["#c4202c", "#fff8e6"], ["#13607a", "#fff8e6"]];
    for (const idi of ["es", "en"]) {
      const p = await abre(b, { viewport: { width: 400, height: 690 }, deviceScaleFactor: 2.25, isMobile: true, hasTouch: true }, idi), m = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
      for (const [i, [k, t, s]] of T[idi].entries()) {
        if (k == "oficina") { await partida(p, 1957); await p.evaluate(() => { irA(0, 0); ACT.oxfull(""); }); }
        if (k == "ruta") await p.evaluate(() => { ACT.oxfull(""); RT.xp = 900; ACT.rtpag("7"); });
        if (k == "obra") await p.evaluate(() => { cx(); irA(1, 0); const x = document.querySelector('#main [data-a="np"],#main .b.a'); x && x.click(); });
        if (k == "museo") await p.evaluate(() => { cx(); VVC.forEach((_, i) => VVM.includes(i) || VVM.push(i)); ACT.vvmus("9"); });
        if (k == "diario") await p.evaluate(() => { cx(); RT.sel = 5; RT.dia = 1; ACT.diario(""); });
        if (k == "moda" || k == "tec") await p.evaluate((k) => {
          cx(); HYS.pro = 1; HYS.cap = 24; HYS.cur = null;
          HYS.sem = 7;
          hyAbre({ k, y: k == "moda" ? 1926 : 1966, w: k == "moda" ? ["lu", "mo", "me"] : ["as", "fa", "po"], s: k == "moda" ? "ec" : "re", co: k == "moda" ? "" : "voz", po: 2, no: "Alma", of: ["bailarina", "dancer", "danseuse", "bailarina"] });
          if (k == "moda") Object.assign(HYS.cur.d, { cu: "capa", ba: "falda", te: "seda", c1: 5, pa: 2 });
          HYS.cur.fa = 1; hyPinta();
        }, k);
        await p.waitForTimeout(1300);
        await p.evaluate(() => { const e = document.getElementById("ts"); if (e) e.style.visibility = "hidden"; });
        const img = "data:image/png;base64," + (await p.screenshot()).toString("base64");
        await m.setContent(marco(img, t, s, fuentes, C[i])); await m.evaluate(() => document.fonts.ready); await m.waitForTimeout(150);
        await m.screenshot({ path: d("tienda", idi, `captura-${i + 1}-${k}.png`) });
      }
    }
    // Gráfico de funciones de Google Play: 1024 × 500, sin transparencia
    const v = await lee.evaluate(() => ({ v: vineta("multitud", 3, 303), css: document.getElementById("estilo").textContent }));
    const g = await (await b.newContext({ viewport: { width: 1024, height: 500 } })).newPage();
    await g.setContent(`<html class="t-revista zine"><style>${fuentes}${v.css}html,body{position:static;overflow:hidden}body{margin:0;width:1024px;height:500px;background:#f4c430}.vnt{position:absolute;inset:0;width:1024px;height:500px;border:0}h1{position:absolute;left:36px;top:18px;margin:0;font:400 190px/.86 Titulos;color:#13607a;-webkit-text-stroke:16px #fff8e6;paint-order:stroke fill;text-transform:uppercase}</style>${v.v}<h1>Industry<br>Art</h1></html>`);
    await g.evaluate(() => document.fonts.ready); await g.waitForTimeout(200);
    await g.screenshot({ path: d("tienda", "grafico-de-funciones-1024x500.png") });
  }
  if (!QUE || QUE == "posts") {
    const L = await lee.evaluate(() => VVC.map((c, i) => ({ y: c.y, n: c.n, d: c.d, a: c.a, v: vineta(["imprenta", "teatro", "escritorio", "ciudad", "radio", "archivo", "maquina", "concierto", "azotea", "tren"][i % 10], rtTinta(c.y), 900 + i) }))), css = await lee.evaluate(() => document.getElementById("estilo").textContent);
    // Una publicación más por cada encargo del taller, con su hecho real
    L.push(...(await lee.evaluate(() => HYCAP.map((c, i) => ({ y: c.y, n: c.n, d: c.v, t: 1, v: (() => {
      // La prenda o el aparato de ese encargo, con piezas de su año
      HYS.sem = 100 + i;
      const d = hyBase(c.k, c.y);
      Object.keys(hyTab(c.k)).forEach((q) => (d[q] = hyEl(hyHay(c.k, q, c.y))[0]));
      d.pa = i % 4;
      const uno = (e) => (c.k == "moda" ? hyFigura(d, { tinta: rtTinta(c.y), piel: (i + e) % 5, pelo: (i + e) % 5, cu: e % 3, pose: e }) : hyAparato(Object.assign({ co: c.co }, d), { tinta: rtTinta(c.y) }));
      return `<div class="tal">${c.k == "moda" ? uno(0) + uno(1) + uno(2) : uno(0)}</div>`;
    })() })))));
    const F9 = ["#f4c430", "#13607a", "#c4202c", "#efe9d6", "#2f8f83"];
    await Promise.all([0, 1, 2].map(async (h) => {
      const p = await (await b.newContext({ viewport: { width: 1080, height: 1350 } })).newPage();
      for (let i = h; i < L.length; i += 3) {
        const x = L[i], f = F9[i % 5], t = i % 5 == 0 || i % 5 == 3 ? "#15121d" : "#fff8e6";
        await p.setContent(`<html class="t-revista zine"><style>${fuentes}${css}html,body{position:static;overflow:hidden}body{margin:0;width:1080px;height:1350px;background:${f}!important;color:${t};font-family:Cuerpo;padding:56px 60px;box-sizing:border-box}h1{font:400 92px/.95 Titulos;margin:0;color:${t};text-transform:uppercase}.vnt{width:960px;height:560px;border:8px solid #15121d;margin:34px 0 30px;box-shadow:14px 14px 0 #15121d}.tal{height:560px;border:8px solid #15121d;margin:34px 0 30px;box-shadow:14px 14px 0 #15121d;background:#fffdf6;display:flex;justify-content:space-evenly;align-items:center;overflow:hidden}.tal svg{height:530px;width:auto}b{font:700 40px Cuerpo}.t{font:700 ${x.d[0].length > 235 ? 46 : x.d[0].length > 150 ? 56 : 68}px/1.24 Romana;margin:18px 0 0;max-width:none}b,.t,.f,.f span{color:${t}!important}.f{position:absolute;left:60px;right:60px;bottom:44px;display:flex;justify-content:space-between;font:700 32px Cuerpo}</style><h1>¿Sabías que…?</h1>${x.v}<b>${x.y} · ${x.n[0]}${x.y > 2026 ? x.t ? " (historia imaginada, dato real)" : " (estilo imaginado, dato real)" : ""}</b><p class="t">${x.d[0]}</p><div class="f"><span>Industry Art</span><span>Dirige un estudio de 1700 a 2300</span></div></html>`);
        await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(80);
        await p.screenshot({ path: d("publicaciones", `${String(i + 1).padStart(2, "0")}-${x.y}.jpg`), type: "jpeg", quality: 86 });
      }
    }));
    fs.writeFileSync(d("publicaciones", "textos.txt"), L.map((x, i) => `${String(i + 1).padStart(2, "0")} · ${x.y} · ${x.n[0]}\n${x.d[0]}\n¿Lo sabías? En Industry Art diriges un estudio en esa época. #historiadelarte #diseño #videojuegos #indiegame\n`).join("\n"));
  }
  if (!QUE || QUE == "videos")
    await Promise.all([["1-el-comienzo", "i", 1700], ["2-apertura-cine", "t|3", 1925], ["3-un-hecho-real", "c|3", 1900], ["4-la-oficina", "of", 1957]].map(async ([n, k, y], q) => {
      const tmp = path.join(D, "tmp" + q), c = await b.newContext({ viewport: { width: 1080, height: 1920 }, recordVideo: { dir: tmp, size: { width: 1080, height: 1920 } } }), p = await c.newPage(), t0 = Date.now();
      await p.addInitScript(() => { localStorage.setItem("ia30.intro", "1"); });
      await p.goto(U); await p.waitForSelector(".inicio"); await p.waitForTimeout(900);
      await partida(p, y); await p.addStyleTag({ content: "#cine{zoom:2.6}.cn-t b{font-size:41px!important;hyphens:none;overflow-wrap:normal!important;word-break:normal!important}.cn-s,.cn-p{display:none!important}" });
      if (k == "of") { await p.evaluate(() => { document.documentElement.style.fontSize = "40px"; irA(0, 0); ACT.oxfull(""); }); await p.waitForTimeout(500); }
      else { await p.evaluate((k) => ACT.cine(k), k); await p.waitForTimeout(150); }
      const ini = (Date.now() - t0) / 1000;
      if (k == "of") for (const [t, ms] of [["ArrowUp", 900], ["ArrowLeft", 1500], ["ArrowDown", 1300], ["ArrowRight", 2300], ["ArrowUp", 1100], ["ArrowLeft", 900]]) { await p.keyboard.down(t); await p.waitForTimeout(ms); await p.keyboard.up(t); await p.waitForTimeout(500); }
      else await p.waitForFunction(() => !document.getElementById("cine"), null, { timeout: 45000 }).catch(() => {});
      const dur = Math.min(40, (Date.now() - t0) / 1000 - ini); await c.close();
      const w = fs.readdirSync(tmp).find((f) => f.endsWith(".webm"));
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", ini.toFixed(2), "-i", path.join(tmp, w), "-t", dur.toFixed(2), "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", d("videos", n + ".mp4")]);
      fs.rmSync(tmp, { recursive: true }); console.log(n, dur.toFixed(1) + " s");
    }));
  await b.close();
})();
