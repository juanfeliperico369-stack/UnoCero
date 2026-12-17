const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const file = process.argv[2] || '/tmp/ia/orig.html';
  const outF = process.argv[3] || '/tmp/ia/fuzz.txt';
  const y0 = +(process.argv[4] || 1980), y1 = +(process.argv[5] || 1992);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  let errs = [];
  p.on('pageerror', e => errs.push(e.message + ' @' + (e.stack || '').split('\n').slice(1, 3).map(s => s.trim()).join(' | ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  p.on('dialog', d => d.dismiss());
  await p.goto('file://' + file); await p.addScriptTag({ path: process.env.QA });
  await p.waitForTimeout(600);
  const r = await p.evaluate(async ([y0, y1]) => { const x = await BOT.correr({ y0, y1, est: 'normal', sd: 'FZ' + y0 }); S.bot = 0; return x.errores; }, [y0, y1]);
  const found = new Map();
  const note = (k) => { for (const e of errs) { const key = e.split(' @')[0]; if (!found.has(key)) found.set(key, k + ' :: ' + e); } errs = []; };
  note('bot');
  const SKIP = new Set(['salir', 'del', 'delc', 'exp', 'imp', 'load', 'new', 'start', 'here', 'cfgi', 'pz', 'sv', 'save', 'auto', 'adv', 'salta', 'quit', 'cerrar', 'reset', 'borrar', 'rst', 'x', 'back', 'mn', 'menu']);
  const subs = await p.evaluate(() => T('subs').map(x => x.length));
  let nAct = 0;
  for (let t = 0; t < 6; t++) {
    for (let s = 0; s < Math.max(1, subs[t]); s++) {
      await p.evaluate(([t, s]) => { cx(); irA(t, s); }, [t, s]);
      await p.waitForTimeout(120);
      note(`view ${t}/${s}`);
      const btns = await p.evaluate(() => [...document.querySelectorAll('#main [data-a]')].map(e => [e.dataset.a, e.dataset.v == null ? '' : e.dataset.v]));
      const seen = new Set();
      for (const [a, v] of btns) {
        const key = a + '|' + (a.length <= 3 ? '' : v);
        if (SKIP.has(a) || seen.has(a)) continue;
        seen.add(a);
        nAct++;
        await p.evaluate(([t, s, a, v]) => { try { cx(); irA(t, s); const el = [...document.querySelectorAll('#main [data-a]')].find(e => e.dataset.a == a && (e.dataset.v || '') == v); act(a, v, el); } catch (e) { console.error('act ' + a + ' ' + v + ': ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }, [t, s, a, v]);
        await p.waitForTimeout(60);
        // inside opened sheet, try its buttons one level deep (non-destructive)
        const inner = await p.evaluate(() => [...document.querySelectorAll('#md [data-a]')].map(e => [e.dataset.a, e.dataset.v == null ? '' : e.dataset.v]).slice(0, 12));
        for (const [a2, v2] of inner) {
          if (SKIP.has(a2)) continue;
          await p.evaluate(([a2, v2]) => { try { const el = [...document.querySelectorAll('#md [data-a]')].find(e => e.dataset.a == a2 && (e.dataset.v || '') == v2); if (el) act(a2, v2, el); } catch (e) { console.error('act2 ' + a2 + ' ' + v2 + ': ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }, [a2, v2]);
        }
        await p.waitForTimeout(30);
        note(`view ${t}/${s} act ${a}=${v}`);
      }
    }
  }
  fs.writeFileSync(outF, [...found.values()].join('\n'));
  console.log('bot errs', JSON.stringify(r), 'actions', nAct, 'unique errors', found.size);
  console.log([...found.values()].join('\n').slice(0, 6000));
  await b.close();
})();
