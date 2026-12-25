// Íconos de Android y iPhone con el logo del propio juego. Uso: node iconos_app.js <index.html>
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto("file://" + path.resolve(process.argv[2])); await p.waitForTimeout(500);
  const r = await p.evaluate(() => {
    const o = {}, L = (s, f) => { const c = document.createElement("canvas"); c.width = c.height = s; f(c.getContext("2d")); return c.toDataURL("image/png"); };
    const mono = (x, s) => { // silueta con los ojos calados, para los íconos temáticos de Android 13
      const k = s / 108; x.translate(54 * k, 68 * k); x.scale(k * 1.02, k * 1.02); x.fill(new Path2D(OFCUE)); x.globalCompositeOperation = "destination-out";
      for (const e of [[-5.2, -9.5, 3.5, 4.3], [5.2, -10, 3.5, 4.3]]) { x.beginPath(); x.ellipse(...e, 0, 0, 7); x.fill(); }
      x.globalCompositeOperation = "source-over"; for (const e of [[-4.2, -9, 1.7, 1.7], [6.2, -9.5, 1.7, 1.7]]) { x.beginPath(); x.ellipse(...e, 0, 0, 7); x.fill(); }
    };
    for (const [d, m] of [["mdpi", 1], ["hdpi", 1.5], ["xhdpi", 2], ["xxhdpi", 3], ["xxxhdpi", 4]]) {
      const t = "android/proyecto/app/src/main/res/mipmap-" + d + "/";
      o[t + "ic_launcher.png"] = L(48 * m, (x) => logoIA(x, 48 * m));
      o[t + "ic_launcher_round.png"] = L(48 * m, (x) => { const s = 48 * m; x.beginPath(); x.arc(s / 2, s / 2, s / 2, 0, 7); x.clip(); x.fillStyle = "#13607a"; x.fillRect(0, 0, s, s); const g = s * 1.5; x.translate((s - g) / 2, (s - g) / 2); logoIA(x, g, { capa: "frente" }); });
      o[t + "ic_launcher_foreground.png"] = L(108 * m, (x) => logoIA(x, 108 * m, { capa: "frente" }));
      o[t + "ic_launcher_monochrome.png"] = L(108 * m, (x) => mono(x, 108 * m));
    }
    const cuadro = (s) => L(s, (x) => { x.fillStyle = "#13607a"; x.fillRect(0, 0, s, s); logoIA(x, s); });
    o["ios/IndustryArt/Assets.xcassets/AppIcon.appiconset/icono-1024.png"] = cuadro(1024);
    o["ios/AppIcon60x60@2x.png"] = cuadro(120); o["ios/AppIcon76x76@2x~ipad.png"] = cuadro(152);
    return o;
  });
  for (const k in r) fs.writeFileSync(path.join(__dirname, "..", k), Buffer.from(r[k].split(",")[1], "base64"));
  await b.close(); console.log("íconos de las apps:", Object.keys(r).length);
})();
