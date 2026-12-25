// Una partida creada con la web anterior se abre en la nueva, y la web nueva se ve a la primera.
// Uso: node migra.js <carpeta web anterior> <carpeta web nueva> <puerto>
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [vieja, nueva, pto] = process.argv.slice(2);
let raiz = vieja;
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', png: 'image/png', webmanifest: 'application/manifest+json' };
const srv = http.createServer((q, r) => { let f = new URL(q.url, 'http://x').pathname; if (f == '/') f = '/index.html'; const a = path.join(raiz, path.basename(f)); if (!fs.existsSync(a)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[a.split('.').pop()] || 'text/plain', 'cache-control': 'max-age=600' }); fs.createReadStream(a).pipe(r); }).listen(+pto);
const E = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 412, height: 860 } }), errs = [];
  let p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept());
  const u = 'http://localhost:' + pto + '/', ver = () => p.evaluate(() => VERN), o = {};
  await p.goto(u); await p.evaluate(() => navigator.serviceWorker.ready); await E(1500); await p.reload(); await E(800);
  o.antes = await ver();
  await p.addScriptTag({ path: __dirname + '/qa_bot_r.js' });
  const menores = () => p.evaluate(() => { const c = {}; let n = 0; (function f(o, k) { if (typeof o == 'string') { if (/[<>]/.test(o)) { n++; c[k + ': ' + o.slice(0, 50)] = 1; } } else if (o && typeof o == 'object') for (const i in o) f(o[i], Array.isArray(o) ? k + '[]' : i); })(S, 'S'); return [n, Object.keys(c).slice(0, 6)]; });
  const huella = () => p.evaluate(() => ({ t: S.t, cash: Math.round(S.cash), pj: S.pj.length, nombres: S.pj.slice(0, 30).map((x) => x.n + x.st + '/' + x.g).join('|'), sn: S.sn, stf: (S.stf || []).length }));
  await p.evaluate(async () => { await BOT.correr({ y0: 2008, y1: 2010, est: 'normal', sd: 'MIG' }); S.bot = 0; await guardar('s1'); });
  const h1 = await huella(); o.conHtmlAntes = await menores(); await p.close();
  raiz = nueva; p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => /Content Security/.test(m.text()) && errs.push(m.text())); p.on('dialog', (d) => d.accept());
  await p.goto(u); for (let i = 0; i < 60; i++) { await E(500); try { if ((await ver()) != o.antes) { o.seg = (i + 1) / 2; break; } } catch (e) {} }
  await E(1500); o.primeraVisita = await ver();
  await p.evaluate(() => cargarSlot('s1').then(() => pg())); await E(500);
  const h2 = await huella(); o.conHtmlDespues = await menores(); o.partidaIgual = JSON.stringify(h1) == JSON.stringify(h2); o.t = h2.t; o.obras = h2.pj; if (!o.partidaIgual) o.dif = [h1, h2];
  Object.assign(o, await p.evaluate(async () => {
    const r = {}, t0 = S.t; for (let i = 0; i < 52; i++) step(); r.sigue = S.t - t0;
    irA(0, 0); await new Promise((k) => setTimeout(k, 500)); r.oficina = !!document.querySelector('#pxc'); act('oxfull') ; 
    lanM(); r.redLocal = /Invitar/.test(document.body.innerHTML); cx();
    const z = JSON.parse(JSON.stringify(S)); z.sn = '<img src=x onerror=window.__x=1>'; cargarS(z); pg(); await new Promise((k) => setTimeout(k, 300)); r.nombreMalo = window.__x ? 'EJECUTA' : 'inofensivo';
    await guardar('s2'); r.guarda = !!(await leerMeta('s2')); return r; }));
  await c.setOffline(true); srv.closeAllConnections && srv.closeAllConnections(); srv.close(); await p.reload().catch((e) => errs.push('offline ' + e.message)); await E(800); o.sinConexion = await ver();
  console.log(JSON.stringify(o), 'errores:', JSON.stringify(errs.slice(0, 4))); await b.close(); process.exit(0);
})().catch((e) => { console.log('FALLA', e.message); process.exit(1); });
