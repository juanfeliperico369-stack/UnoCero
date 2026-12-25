// Pasa por todas las cinemáticas (comienzo, 10 aperturas, 10 cierres, páginas canónicas) y por las 46 corrientes en claro y oscuro.
// Comprueba: abre, avanza, cierra, no deja nada en pantalla y ningún texto se sale. Uso: node cine.js <index.html>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), E = [], K = ['i', ...[...Array(10).keys()].flatMap((i) => ['t|' + i, 'f|' + i]), ...[...Array(26).keys()].map((i) => 'c|' + i)];
  const una = async (cfg, vp, L) => {
    const p = await b.newPage({ viewport: vp });
    p.on('pageerror', (e) => E.push(e.message + (e.stack || '').split('\n')[1]));
    await p.addInitScript((c) => localStorage.setItem('ia16.cfg', JSON.stringify(c)), cfg);
    await p.goto('file://' + process.argv[2]); await p.waitForTimeout(700);
    for (const k of L) {
      await p.evaluate((k) => ACT.cine(k), k);
      let n = 0;
      while (await p.$('#cine:not(.sale)')) {
        await p.waitForTimeout(110);
        const x = await p.evaluate(() => { const t = document.querySelector('.cn-t'), s = document.querySelector('.cn-s'); if (!t) return 0; const r = t.getBoundingClientRect(), q = s.getBoundingClientRect(); return r.top < q.bottom && r.top < innerHeight * .3 || r.bottom > innerHeight || [...t.children].some((c) => c.scrollWidth > c.clientWidth + 2 && c.tagName != 'SMALL' || c.offsetWidth > t.clientWidth + 1) || q.height < 44 ? t.textContent.slice(0, 60) + '|' + [r.top, r.bottom, t.scrollWidth, t.clientWidth].map(Math.round) : 0; });
        if (x) E.push('texto ' + k + ' ' + vp.width + ' ' + x);
        await p.mouse.click(vp.width / 2, vp.height * .4);
        if (++n > 20) { E.push('no termina ' + k); break; }
      }
      if (n < 1) E.push('vacía ' + k);
      await p.waitForTimeout(700);
      if (await p.$('#cine')) E.push('queda ' + k);
    }
    await p.close();
  };
  await Promise.all([una({ idi: 'es', modo: 'claro' }, { width: 360, height: 640 }, K.slice(0, 21)), una({ idi: 'pt', modo: 'claro' }, { width: 740, height: 360 }, K.slice(0, 21)), una({ idi: 'fr', modo: 'oscuro' }, { width: 360, height: 640 }, K.slice(21)), una({ idi: 'en', modo: 'claro' }, { width: 1280, height: 720 }, K.slice(21))]);
  console.log('CINE', [...new Set(E)]);
  await b.close();
})();
