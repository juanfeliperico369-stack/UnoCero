const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [file, y0, y1, est, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('dialog', d => d.dismiss());
  await p.goto('file://' + file);
  await p.addScriptTag({ path: __dirname + '/qa_bot_r.js' });
  await p.waitForTimeout(400);
  const r = await p.evaluate(async ([y0, y1, est]) => { const x = await BOT.correr({ y0: +y0, y1: +y1, est, sd: 'PERF' + y0 }); S.bot = 0; return { err: x.errores, y: yr() }; }, [y0, y1, est]);
  console.log('bot', JSON.stringify(r));
  if (out) fs.writeFileSync(out, await p.evaluate(() => JSON.stringify(S)));
  console.log(errs.slice(0, 10).join('\n') || 'sin errores de página');
  await b.close();
})();
