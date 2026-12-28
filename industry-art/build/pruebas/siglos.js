// Mide partidas largas: velocidad, dinero y tamaño por década. Uso: node siglos.js <html> <y0> <y1> <estilo> [segundos] [semilla]
const { chromium } = require('playwright');
(async () => {
  const [f, y0, y1, est, seg, sd] = process.argv.slice(2);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }), errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.dismiss()); p.on('console', (m) => m.text().startsWith('D ') && console.log(est, m.text()));
  await p.goto('file://' + require('path').resolve(f)); await p.addScriptTag({ path: __dirname + '/qa_bot_r.js' }); await p.waitForTimeout(400);
  const r = await p.evaluate(async ([y0, y1, est, seg, sd]) => {
    const E = BOT.EST[est], T = performance.now(); BOT.nueva({ y0, y1, est, sd }); BOT.niv = [0, 0, 0, 0, 0]; BOT.ar = [0, 0, 0, 0, 0, 0]; BOT.esp = 0; BOT.qb = 0;
    let n = 0, tj = 0, tb = 0, mx = 0, d = yr(), er = [];
    const pinta = () => { const ref = ecoRef(); console.log('D ' + [yr(), 'obras', S.pj.length, 'gente', Object.keys(S.tl).length, 'ms/sem', (tj / n).toFixed(1), 'bot', (tb / n).toFixed(1), 'max', mx.toFixed(0), 'caja', (S.cash / ref).toFixed(0) + 'x', 'costoMes', (ecoMes() / ref).toFixed(2) + 'x', 'KB', (JSON.stringify(S).length / 1024) | 0].join(' ')); n = tj = tb = mx = 0; };
    while (yr() < y1 && !S.over && performance.now() - T < seg * 1e3) {
      const a = performance.now(); try { BOT.decidir(E); } catch (e) { er.push(yr() + ' bot ' + e.message); } const c = performance.now();
      try { step(); } catch (e) { er.push(yr() + ' ' + e.message); } const z = performance.now(); tb += c - a; tj += z - c; mx = Math.max(mx, z - c); n++;
      if (yr() >= d + 10) { d = yr(); pinta(); await new Promise((r) => setTimeout(r, 0)); }
    }
    if (n) pinta(); return { fin: yr(), over: S.over || 0, errores: er.length, ej: er.slice(0, 3) };
  }, [+y0, +y1, est, +(seg || 90), sd || 'SIGLO']);
  console.log(est, JSON.stringify(r), errs.slice(0, 3)); await b.close();
})();
