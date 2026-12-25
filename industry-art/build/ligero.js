// Aligera el HTML final: quita comentarios y espacios del código y de los estilos sin cambiar ningún nombre.
// Uso: node ligero.js <html>. Necesita esbuild solo al armar (NODE_PATH); el juego no depende de nada.
// Las notas de licencia (/*! … */ o con «License») se conservan.
const fs = require('fs'), es = require('esbuild'), f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const n0 = Buffer.byteLength(h);
const pide = (c, loader) => es.transformSync(c, { loader, minifyWhitespace: true, charset: 'utf8', legalComments: 'none', target: loader == 'js' ? 'es2022' : undefined }).code.trim();
h = h.replace(/(<script(?: id="[^"]*")?>)([\s\S]*?)(<\/script>)/g, (_, a, c, z) => (c.length > 2000 ? a + '\n' + pide(c, 'js').replace(/<\/script/g, '<\\/script') + '\n' + z : _));
h = h.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, a, c, z) => { const L = c.match(/\/\*[^*]*SIL Open Font License[\s\S]*?\*\//); return a + (L ? L[0] + '\n' : '') + pide(c, 'css') + z; });
fs.writeFileSync(f, h);
console.log('ligero', n0, '→', Buffer.byteLength(h));
