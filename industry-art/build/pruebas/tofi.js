const { chromium } = require('playwright');
(async () => {
  const [file] = process.argv.slice(2);
  const b = await chromium.launch();
  let fallos = 0;
  for (const [idi, y0] of [['es', 1750], ['en', 1925], ['fr', 1990], ['pt', 2150]].filter((x) => !process.argv[3] || x[0] == process.argv[3])) {
    const p = await b.newPage({ viewport: { width: 412, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message + ' @' + (e.stack||'').split('\n')[1])); p.on('dialog', d => d.dismiss());
    await p.addInitScript((l) => { const c = JSON.parse(localStorage.getItem('ia16.cfg') || '{}'); c.idi = l; localStorage.setItem('ia16.cfg', JSON.stringify(c)); }, idi);
    await p.goto('file://' + file);
    await p.addScriptTag({ path: __dirname + '/qa_bot_r.js' });
    await p.waitForTimeout(600);
    const r = await p.evaluate(async (y0) => {
      const o = {}; const espera = (ms) => new Promise(r => setTimeout(r, ms));
      BOT.nueva({ y0, est: 'normal', sd: 'OF' + y0 }); S.bot = 0; S.tp = 1; S.cash = 1e10;
      for (let i = 0; i < 4; i++) step();
      irA(0, 0); await espera(400);
      o.oficina = !!document.querySelector('#pxc');
      o.amb = ofx().amb | 0;
      // estaciones: caminar y abrir
      const R = oxRoom(); const st = Object.keys(R.ST).filter(k => OXST[k]);
      o.estaciones = st.length; o.abre = [];
      for (const k of st) {
        if (/^d|asc|esc|puerta/.test(k)) continue;
        irA(0, 0); await espera(150); oxSala('ofi', 1); await espera(100);
        const t0 = tab + '/' + (SUB[tab] | 0); const md0 = hojaAbierta();
        oxVe(k);
        for (let i = 0; i < 60 && (OXS.ruta.length || OXS.obj); i++) await espera(50);
        o.abre.push(k + '→' + (tab + '/' + (SUB[tab] | 0)) + (hojaAbierta() ? '+hoja' : ''));
        try { cx(); } catch (e) {}
      }
      // puertas a los cuartos
      irA(0, 0); await espera(200);
      o.cuartos = [];
      for (const s of ['cre', 'tal', 'neg', 'mun', 'pas']) { oxSala(s, 1); await espera(250); o.cuartos.push(s + ':' + (OXS.sala == s && !!document.querySelector('#pxc'))); }
      oxSala('ofi', 1); await espera(200);
      // edificio
      oxModo('edi'); await espera(300); o.edificio = OXS.modo == 'edi'; oxSala('ofi', 1); await espera(200);
      // pantalla completa + joystick
      act('oxfull'); await espera(300);
      const cv = document.querySelector('#pxc'), rc = cv.getBoundingClientRect();
      const x0 = OXS.px, y0b = OXS.py;
      const ev = (tp, x, y) => cv.dispatchEvent(new PointerEvent(tp, { clientX: x, clientY: y, bubbles: true, pointerId: 1 }));
      ev('pointerdown', rc.left + 50, rc.bottom - 60); await espera(50);
      for (let i = 0; i < 12; i++) { ev('pointermove', rc.left + 90, rc.bottom - 60); await espera(60); }
      ev('pointerup', rc.left + 90, rc.bottom - 60);
      o.joystick = Math.hypot(OXS.px - x0, OXS.py - y0b) > 0.3;
      act('oxfull'); await espera(200);
      // personalizar: ambientes
      act('oxcfg'); await espera(200);
      o.cfgAmb = [...document.querySelectorAll('#md [data-a="oxset"][data-v^="amb|"]')].map(e => e.textContent).join(',');
      for (const a of [3, 2, 1, 0]) { act('oxset', 'amb|' + a); await espera(120); }
      o.ambFinal = ofx().amb; try { cx(); } catch (e) {}
      // costo por fotograma
      irA(0, 0); await espera(300);
      const cv2 = document.querySelector('#pxc'); const t1 = performance.now(); for (let i = 0; i < 30; i++) oxPinta(cv2, t1 + i * 70); o.msFrame = +((performance.now() - t1) / 30).toFixed(2);
      o.guardaOfx = JSON.stringify(S).includes('"ofx"');
      return o;
    }, y0);
    const ok = r.oficina && r.cuartos.every(x => x.endsWith('true')) && r.edificio && r.joystick && r.ambFinal == 0 && !errs.length;
    if (!ok) fallos++;
    console.log((ok ? 'OK   ' : 'FALLA') + ' ' + idi + ' ' + y0 + ' ' + JSON.stringify(r));
    if (errs.length) console.log('  errores:', errs.slice(0, 5).join(' | '));
    await p.close();
  }
  await b.close();
  console.log(fallos ? 'FALLOS ' + fallos : 'TODO OK');
})();
