// La historia para leer: arma el libro (HTML y PDF) y docs/HISTORIA.md con los textos y las viñetas del propio juego.
// Uso: node libro.js <index.html> <salida.pdf>
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [ix, pdf] = process.argv.slice(2), A = path.join(__dirname, "../build/ruta/");
  const lee = (f) => fs.readFileSync(A + f, "utf8").trim().split("\n");
  const T = [];
  for (const l of lee("historia.txt")) {
    const p = l.replace(/^[#>]\s*/, "").split(" | ");
    if (l[0] == "#") T.push({ n: p[0], pg: [] });
    else if (l[0] == ">") T[T.length - 1].l = p[0];
    else T[T.length - 1].pg.push([p[0], p[1], p[3]]);
  }
  const C = lee("canon.txt").map((l) => l.split(" | ").map((x) => x.trim())).map((p) => [p[0], p[1], p[2], p[4], p[6], p[8]]);
  // «El hilo y la chispa»: los 24 encargos del taller y sus finales salen del propio juego
  const E = (x) => x.replace(/^\{est\}/, "El estudio").replaceAll("{est}", "el estudio");
  const intro = [
    ["Quién eres", "Tú empiezas siendo quien quieras en la industria del arte, en cualquier época y en cualquier rubro: cine, series, videojuegos, teatro, música o libros. Nadie te escribe el papel. Tú creas tu historia a través del tiempo, y los acontecimientos del mundo pasan contigo adentro."],
    ["Cómo se cuenta", "Cada nivel que subes abre una página. Son cien páginas en diez temporadas, dibujadas con la tinta de diez épocas. Las decisiones de tu estudio las pones tú; estas páginas cuentan lo que pasa por debajo: qué cuesta hacer algo propio y quién se sienta a tu lado mientras lo haces."],
    ["Quiénes son", "<b>Tinta</b>, la primera gota, que ha estado en todas las cuevas y todos los muros. <b>Nina Cobre</b>, grabadora, que no busca trabajo sino con quién pelear. <b>Terca</b>, una imprenta que no falla: negocia. <b>Baltasar Ocre</b>, que colecciona silencio. <b>Lázaro Neón</b>, que no sabe estar callado. <b>La máquina</b>, que pregunta si dolió. Y <b>el Blanco</b>, que no odia: borra lo que nadie recuerda."],
  ];
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto("file://" + path.resolve(ix));
  await p.waitForFunction(() => typeof vineta == "function");
  const V = await p.evaluate(({ T, C }) => {
    const n = {};
    T.forEach((t, s) => t.pg.forEach((x, i) => (n[s + "_" + i] = vineta(x[0], s, s * 10 + i + 1))));
    C.forEach((c, i) => (n["c" + i] = vineta(c[1], i % 10, 200 + i)));
    return n;
  }, { T, C });
  const H = await p.evaluate(() => ({
    f: HYFI.map((x, i) => [x[0][0], x[1][0], vineta(["archivo", "multitud", "ojo", "blanco"][i], 9, 990 + i)]),
    c: HYCAP.map((c, i) => [c.y, c.l[0], c.n[0], c.c[0], c.x[0], c.d[0], c.a[0], c.b[0], c.v[0], vineta(["mano", "escritorio", "maquina", "hojas", "azotea"][i % 5], rtTinta(c.y), 400 + i), c.k == "moda" ? "Moda" : "Tecnología"]),
  }));
  const FU = [...fs.readFileSync(ix, "utf8").matchAll(/@font-face\s*\{[^}]*\}/g)].map((x) => x[0]).join("\n");
  const css = await p.evaluate(() => [...document.querySelectorAll("style")].map((x) => x.textContent).join("\n").match(/[^{}]*\.(vi|vin|tr|vt)[\w-]*[^{}]*\{[^{}]*\}/g)?.join("\n") || "");
  const h = `<!doctype html><html lang="es"><meta charset="utf-8"><title>Industry Art · La historia</title><style>${css}
${FU}
@page{size:148mm 210mm;margin:10mm 12mm}*{box-sizing:border-box}body{margin:0;font:9.7pt/1.42 Cuerpo,sans-serif;color:#1c1715;background:#fff}
.por{height:180mm;display:flex;flex-direction:column;justify-content:center;break-after:page}.por h1{font:700 52pt/.86 Titulos;text-transform:uppercase;margin:0 0 6mm}h2,.tem b,.pg h3{font-family:Romana,serif}.por p{margin:0 0 3mm}.por svg{width:100%;height:auto;border:2px solid #1c1715;margin-bottom:8mm}
h2{font-size:14pt;margin:7mm 0 1mm}.tem{break-before:page;background:#1c1715;color:#fff;padding:4mm 5mm;margin:0 0 4mm}.tem small{letter-spacing:.14em;text-transform:uppercase;font-size:8pt}.tem b{display:block;font-size:24pt;line-height:1.05;margin:1mm 0}.tem i{font-size:11pt}
.pg{break-inside:avoid;display:grid;grid-template-columns:42mm 1fr;gap:4mm;margin:0 0 3.4mm;align-items:start}.pg svg{width:100%;height:auto;border:1.6px solid #1c1715;display:block}.pg h3{font-size:12pt;margin:0 0 1mm;line-height:1.15}.pg p{margin:0}.pg small{color:#6b5f57;font-size:8pt}
.op{font-size:9pt;color:#4b403a;margin-top:1mm!important}</style><body>
<section class="por">${V["0_0"]}<h1>Industry Art</h1><p><b>La historia</b>, en cien páginas, veintiséis acontecimientos y veinticuatro encargos</p><p>Un juego de OneZero · Versión 4.0.1</p></section>
<section>${intro.map((x) => `<h2>${x[0]}</h2><p>${x[1]}</p>`).join("")}</section>
${T.map((t, s) => `<section><div class="tem"><small>Temporada ${s + 1}</small><b>${t.n}</b><i>${t.l}</i></div>${t.pg.map((x, i) => `<article class="pg">${V[s + "_" + i]}<div><small>Página ${s * 10 + i + 1}</small><h3>${x[1]}</h3><p>${E(x[2])}</p></div></article>`).join("")}</section>`).join("")}
<section><div class="tem"><small>Pasa en cualquier partida</small><b>Los acontecimientos</b><i>El mundo no te espera. Tú decides cómo lo cruzas.</i></div>${C.map((c, i) => `<article class="pg">${V["c" + i]}<div><small>${c[0]}</small><h3>${c[2]}</h3><p>${c[3]}</p><p class="op">Puedes: ${c[4].toLowerCase()} · ${(c[5] || "").toLowerCase()}</p></div></article>`).join("")}</section>
<section><div class="tem"><small>El taller · Moda y tecnología</small><b>El hilo y la chispa</b><i>Hebra recuerda cada mano. Chispa solo sabe preguntar «¿y si…?».</i></div>${H.c.map((c) => `<article class="pg">${c[9]}<div><small>${c[0]} · ${c[1]} · ${c[10]}</small><h3>${c[2]}</h3><p><b>${c[3]}.</b> ${c[4]}</p><p class="op">${c[5]} Puedes: ${c[6].toLowerCase()} · ${c[7].toLowerCase()}</p><p class="op"><b>Lo real:</b> ${c[8]}</p></div></article>`).join("")}<h2>Cuatro finales</h2>${H.f.map((x) => `<article class="pg">${x[2]}<div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join("")}</section></body></html>`;
  fs.writeFileSync(pdf.replace(/pdf$/, "html"), h);
  const q = await b.newPage();
  await q.goto("file://" + path.resolve(pdf.replace(/pdf$/, "html")));
  await q.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  const li = (x) => x.replace(/<\/?b>/g, "**");
  fs.writeFileSync(path.join(__dirname, "../docs/HISTORIA.md"), `# Industry Art · La historia\n\n> Se genera con \`node herramientas/libro.js\` desde \`build/ruta/historia.txt\`, \`canon.txt\` y \`build/talleres/historia_*.txt\`. Edita esos archivos, no este.\n\n${intro.map((x) => `## ${x[0]}\n\n${li(x[1])}\n`).join("\n")}\n${T.map((t, s) => `## Temporada ${s + 1} · ${t.n}\n\n*${t.l}*\n\n${t.pg.map((x, i) => `**${s * 10 + i + 1}. ${x[1]}.** ${E(x[2])}\n`).join("\n")}`).join("\n")}\n## Los acontecimientos\n\nPasan en cualquier partida, si juegas esos años.\n\n${C.map((c) => `**${c[0]} · ${c[2]}.** ${c[3]} *Puedes: ${c[4].toLowerCase()} · ${(c[5] || "").toLowerCase()}.*\n`).join("\n")}\n## El hilo y la chispa\n\nEl taller de moda y tecnología. **Hebra** es un hilo que recuerda todas las manos que lo tocaron. **Chispa** es una luz que solo sabe preguntar «¿y si…?». El Blanco borra los nombres de quienes hacen las cosas, y ellas guardan un cuaderno.\n\n${H.c.map((c, i) => `**${i + 1}. ${c[0]}, ${c[1]} · ${c[2]}** (${c[10].toLowerCase()}). *${c[3]}.* ${c[4]} ${c[5]} *Puedes: ${c[6].toLowerCase()} · ${c[7].toLowerCase()}.* Lo real: ${c[8]}\n`).join("\n")}\n### Los cuatro finales\n\n${H.f.map((x) => `**${x[0]}.** ${x[1]}\n`).join("\n")}`);
  await b.close();
})();
