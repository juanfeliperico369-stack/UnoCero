// Cuánto espera el jugador en una partida vieja, con el procesador frenado 6 veces. Uso: node tacto.js <html> <partida.json> [freno]
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('dialog', (d) => d.accept());
  await p.goto('file://' + require('path').resolve(process.argv[2])); await p.waitForTimeout(400);
  await p.evaluate((t) => { cargarS(JSON.parse(t)); S.bot = 0; pg(); }, fs.readFileSync(process.argv[3], 'utf8'));
  const c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: +process.argv[4] || 6 });
  console.log(await p.evaluate(async () => {
    const o = [], m = async (n, f, k = 3) => { const L = []; for (let i = 0; i < k; i++) { const t = performance.now(); try { await f(); } catch (e) { return o.push(n + ' FALLA ' + e.message); } document.body.offsetHeight; L.push(performance.now() - t); } o.push(n.padEnd(22) + L.map((x) => x.toFixed(0)).join(' ')); };
    await m('semana', () => step(), 8); await m('avanzar 1 semana', () => { AUTO.on = 0; adv(1); }, 5);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) { let ok = 1; try { irA(i, j); } catch (e) { ok = 0; } if (!ok) break; if (j && SUB[i] != j) break; await m('pantalla ' + i + '.' + j, () => pg(), 2); }
    await m('guardar', () => guardar('s3'), 3); await m('json', () => JSON.stringify(S)); await m('empaquetar', () => empaquetar(S), 2); o.push('KB gz ' + ((await empaquetar(S)).d.length >> 10));
    return o.join('\n');
  })); await b.close();
})();
