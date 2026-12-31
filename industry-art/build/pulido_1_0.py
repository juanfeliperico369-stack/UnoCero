#!/usr/bin/env python3
"""Industry Art 1.0 · pulido sobre el build publicado 1.6.6.

Uso:
    python3 pulido_1_0.py <index-1.6.6.html> <salida/index.html>

Aplica, con reemplazos exactos (cada uno comprueba cuántas veces aparece):
  1. Versión 1.0.
  2. Franquicias: frList pasa de O(franquicias x obras) a O(obras) y, mientras se
     pinta una pantalla, frPs / frSold / frEst / frOrig6 usan un índice por
     franquicia en vez de recorrer todas las obras en cada llamada.
  3. Streaming > Catálogo: las listas (visible, bodega, retirados) se muestran por
     páginas y hay un buscador. Antes se pintaban todas las filas a la vez
     (5000+ títulos = 50 000+ nodos), lo que colgaba o cerraba la app en móviles.
  4. Canal de TV > Licencias: «Tus licencias» también va por páginas.
  5. Guardado: la suma de verificación y la compresión gzip se hacen en un Web
     Worker (el hilo principal solo serializa). Si el Worker no está disponible,
     se usa el camino de siempre. El formato del archivo no cambia.
  6. Diccionarios FR/PT diferidos: los 1,5 MB de literales se sacan del script y
     viajan como JSON inerte (en <head>) que solo se lee si el idioma es francés
     o portugués. El contenido final de DIC_FR / DIC_PT se captura del propio
     build con Chromium, así que es idéntico al original.
  7. Autoguardado: opción «Cada 3 meses»; el autoguardado espera a que se pinte la
     semana nueva y, si guardar ya tarda (partidas muy largas), lo sugiere.
  8. Bóveda: el catálogo avisa cuántos lugares libres quedan y pide confirmar si
     se compra una bóveda teniendo 40 o más libres.
  9. Informe de errores: los errores no capturados se anotan (solo en el
     dispositivo) y en Ajustes se pueden copiar o borrar.
 10. Búsquedas por nombre sin distinguir tildes (Talento, Obras, Archivo, Buscar,
     Taxonomía, dominio público).
 12. Unos 200 temas nuevos en 15 grupos (guerra y vida militar, western, noir y
     justicia, ciencia ficción, fantasía, terror, catástrofes, arcos del héroe, mundo
     antiguo, Edad Media a Barroco, siglos XIX y XX, mitologías y culturas de cada
     continente), en 4 idiomas, con su etiqueta, su época y si son solo de ficción.
 13. Oficina: tu personaje camina por tu oficina (vista desde arriba, ambiente «Aventura» con penumbra,
     braseros o lámparas según la época, ambones que se encienden) y por sus cuatro puertas llega a los
     cuartos de los departamentos en vista isométrica, al pasillo y al edificio (build/oficina/).
 11. Web: favicon, íconos, Open Graph, manifiesto, service worker (sin conexión) y
     almacenamiento persistente; nada de eso se activa dentro de la app Android.
     Si se pasa una carpeta como tercer argumento, deja ahí la versión web lista
     para subir (index.html, sw.js, manifest.webmanifest e imágenes).

Requiere node + playwright (Chromium) para la captura de los diccionarios y los íconos.
"""
import base64
import json
import os
import re
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
BASE, OUT = sys.argv[1], sys.argv[2]
WEB = sys.argv[3] if len(sys.argv) > 3 else None
h = open(BASE, encoding='utf-8').read()


def rep(s, old, new, count=1, label=''):
    n = s.count(old)
    if n != count:
        sys.exit(f'[{label}] se esperaban {count} apariciones, hay {n}: {old[:140]!r}')
    return s.replace(old, new)


# ------------------------------------------------------------------ 1. versión
h = rep(h, 'const VERN = "1.6.6";', 'const VERN = "4.1.0";', 1, 'version')

# ------------------------------------------------------------------ 2. franquicias
h = rep(h, '''const frPs = (f) => S.pj.filter((p) => p.fid == f || (p.xf && p.xf.includes(+f)));
const frList = () => {
  const g = {};
  S.pj.forEach((p) => {
    g[p.fid] = (g[p.fid] || 0) + (p.gross || 0);
  });
  return Object.keys(g)
    .map(Number)
    .filter((f) => S.pj.some((p) => p.fid == f && !p.sold))
    .sort((a, b) => g[b] - g[a]);
};''', '''var FRX9 = null,
  FRXON9 = 0;
function frIx9() {
  if (!FRXON9 || !S || !S.pj) return null;
  const P = S.pj;
  if (FRX9 && FRX9.p === P && FRX9.n === P.length) return FRX9;
  const a = new Map(),
    o = new Map(),
    put = (m, k, x) => {
      const L = m.get(k);
      if (L) L.push(x);
      else m.set(k, [x]);
    };
  P.forEach((p) => {
    let k = null;
    if (p.fid != null) {
      k = +p.fid;
      if (k === k) {
        put(o, k, p);
        put(a, k, p);
      } else k = null;
    }
    const xf = p.xf;
    if (xf && xf.length)
      for (let i = 0; i < xf.length; i++) {
        const x = xf[i];
        if (typeof x == "number" && x !== k && xf.indexOf(x) === i) put(a, x, p);
      }
  });
  return (FRX9 = { p: P, n: P.length, a, o });
}
const frIxOk9 = (f) => typeof f == "number" && f === f && frIx9();
const frPs = (f) => {
  const X = frIxOk9(f);
  return X ? (X.a.get(f) || []).slice() : S.pj.filter((p) => p.fid == f || (p.xf && p.xf.includes(+f)));
};
const frOwn9 = (f) => {
  const X = frIxOk9(f);
  return X ? (X.o.get(f) || []).slice() : S.pj.filter((p) => p.fid == f);
};
const frList = () => {
  const g = {},
    vivo = new Set();
  S.pj.forEach((p) => {
    g[p.fid] = (g[p.fid] || 0) + (p.gross || 0);
    if (!p.sold && p.fid != null) {
      const k = +p.fid;
      if (k === k) vivo.add(k);
    }
  });
  return Object.keys(g)
    .map(Number)
    .filter((f) => vivo.has(f))
    .sort((a, b) => g[b] - g[a]);
};''', 1, 'frPs/frList')
h = rep(h, '''const frSold = (f) => {
  const L = S.pj.filter((p) => p.fid == f);
  return L.length > 0 && L.every((p) => p.sold);
};''', '''const frSold = (f) => {
  const L = frOwn9(f);
  return L.length > 0 && L.every((p) => p.sold);
};''', 1, 'frSold')
h = rep(h, '''  const L = S.pj.filter((p) => p.fid == f).sort((a, b) => a.id - b.id);
  return L.length ? filOrigen5(L[0]) : "p";''', '''  const L = frOwn9(f).sort((a, b) => a.id - b.id);
  return L.length ? filOrigen5(L[0]) : "p";''', 1, 'frOrig6')

# ------------------------------------------------------------------ 3. catálogo de streaming
h = rep(h, '''C = { vis: C0.vis.filter((t) => SVFM < 0 || svMed(t) == SVFM), fuera: C0.fuera.filter((t) => SVFM < 0 || svMed(t) == SVFM), cap: C0.cap, tot: C0.tot },''',
        '''C = { vis: C0.vis.filter((t) => (SVFM < 0 || svMed(t) == SVFM) && svBusca9(t)), fuera: C0.fuera.filter((t) => (SVFM < 0 || svMed(t) == SVFM) && svBusca9(t)), cap: C0.cap, tot: C0.tot },''', 1, 'svCat filtro')
h = rep(h, '''${C.vis.map((t) => fila(t, 0)).join("") || '<div class="m">Sin títulos: tus obras entran cuando terminan su cartelera.</div>'}''',
        '''${svBuscaH9(C0.tot)}${pagH9("svv", C.vis, (t) => fila(t, 0)) || (SVQ9 ? `<div class="m">${L4("Ningún título coincide con la búsqueda.", "No title matches the search.", "Aucun titre ne correspond à la recherche.", "Nenhum título corresponde à busca.")}</div>` : '<div class="m">Sin títulos: tus obras entran cuando terminan su cartelera.</div>')}''', 1, 'svCat visibles')
h = rep(h, '''${C.fuera.map((t) => fila(t, 1)).join("")}</details>''', '''${pagH9("svb", C.fuera, (t) => fila(t, 1))}</details>''', 1, 'svCat bodega')
h = rep(h, '''${ret.map((id) => `<div class="fila"><span>${esc((obTV(/^\\d+$/.test(id) ? +id : id) || { n: id }).n)}</span>${bt("svvuelve", id, "Volver a subir")}</div>`).join("")}''',
        '''${pagH9("svr", ret, (id) => `<div class="fila"><span>${esc((obTV(/^\\d+$/.test(id) ? +id : id) || { n: id }).n)}</span>${bt("svvuelve", id, "Volver a subir")}</div>`)}''', 1, 'svCat retirados')

# ------------------------------------------------------------------ 4. licencias del canal de TV
h = rep(h, '''${mias.map((x) => `<div class="fila"><span>${esc(x.n)}</span><span class="m">${x.exp ? "vence en " + Math.max(0, x.exp - S.t) + " sem" : "para siempre"}</span></div>`).join("") || '<div class="m">Ninguna todavía.</div>'}''',
        '''${pagH9("tvl", mias, (x) => `<div class="fila"><span>${esc(x.n)}</span><span class="m">${x.exp ? "vence en " + Math.max(0, x.exp - S.t) + " sem" : "para siempre"}</span></div>`) || '<div class="m">Ninguna todavía.</div>'}''', 1, 'tvLic')

# ------------------------------------------------------------------ 5. guardado sin bloquear la pantalla
h = rep(h, '''  const txt = JSON.stringify(x),
    z = await comprimir(txt);''', '''  const t9 = performance.now(),
    txt = JSON.stringify(x),
    w = await zipW9(txt, performance.now() - t9),
    z = w ? w.z : await comprimir(txt);''', 1, 'empaquetar')
h = rep(h, '''      c: cyrb53(txt),''', '''      c: w ? w.c : cyrb53(txt),''', 1, 'empaquetar c')
h = rep(h, '''    toast("No se pudo guardar: " + (e && e.message ? e.message : e));''',
        '''    errGuarda9("guardado", e && e.message ? e.message : e, e && e.stack);
    toast("No se pudo guardar: " + (e && e.message ? e.message : e));''', 1, 'guardar error')

# ------------------------------------------------------------------ 7. autoguardado cada 3 meses
h = rep(h, '''    ["mes", "Cada mes"],
    ["anio", "Cada a\\u00F1o"],''', '''    ["mes", "Cada mes"],
    ["trim", L4("Cada 3 meses", "Every 3 months", "Tous les 3 mois", "A cada 3 meses")],
    ["anio", "Cada a\\u00F1o"],''', 1, 'cfga trim')
h = rep(h, '''    (CFG.auto == "mes" && mi(S.t) != mi(Math.max(0, u))) ||''', '''    (CFG.auto == "mes" && mi(S.t) != mi(Math.max(0, u))) ||
    (CFG.auto == "trim" && Math.floor(mi(S.t) / 3) != Math.floor(mi(Math.max(0, u)) / 3)) ||''', 1, 'auto trim')

# ------------------------------------------------------------------ 8. bóveda
h = rep(h, '''Lo más flojo queda en bodega si no cabe.</div>''', '''Lo más flojo queda en bodega si no cabe.</div>${svLibreH9(C0)}''', 1, 'svLibre')

# ------------------------------------------------------------------ 10. búsquedas sin tildes
for old, new, n in [
    ('(!fil.pq || p.n.toLowerCase().includes(fil.pq))', '(!fil.pq || bq9(p.n, fil.pq))', 2),
    ('(!f.q || t.n.toLowerCase().includes(f.q))', '(!f.q || bq9(t.n, f.q))', 1),
    ('(!FIL2.q || p.n.toLowerCase().includes(FIL2.q))', '(!FIL2.q || bq9(p.n, FIL2.q))', 1),
    ('S.tl.filter((t) => !t.dead && t.n.toLowerCase().includes(q))', 'S.tl.filter((t) => !t.dead && bq9(t.n, q))', 1),
    ('(x.n + " " + rvNom(x.o) + " " + x.g + " " + (MD[x.m] ? MD[x.m][0] : "") + " " + x.y).toLowerCase().includes(t)',
     'bq9(x.n + " " + rvNom(x.o) + " " + x.g + " " + (MD[x.m] ? MD[x.m][0] : "") + " " + x.y, t)', 1),
    ('(m.n + " " + m.a).toLowerCase().includes(q)', 'bq9(m.n + " " + m.a, q)', 1),
    ('(o.n + " " + o.a + " " + o.pj.map((p) => p[0]).join(" ")).toLowerCase().includes(q)', 'bq9(o.n + " " + o.a + " " + o.pj.map((p) => p[0]).join(" "), q)', 1),
    ('!x.toLowerCase().includes(q)', '!bq9(x, q)', 1),
]:
    h = rep(h, old, new, n, 'busca ' + old[:30])

# ------------------------------------------------------------------ seguridad: nombres escapados donde faltaba
h = rep(h, 'dual(`Tú (${S.pn}) eres el productor ejecutivo mayoritario', 'dual(`Tú (${esc(S.pn)}) eres el productor ejecutivo mayoritario', 1, 'xss pn')
_i = h.index('<p class="peri-op">')
_j = h.index('</p>', _i)
h = h[:_i] + h[_i:_j].replace('${mio.n}', '${esc(mio.n)}').replace('${S.sn}', '${esc(S.sn)}') + h[_j:]

# ------------------------------------------------------------------ edificio animado: datos calculados una vez por repintado, no en cada fotograma
h = rep(h, '''  if (z) edif(z.c, z.w, z.h, t, edifDatos());''', '''  if (z) edif(z.c, z.w, z.h, t, edifD9());''', 1, 'edC')

# ------------------------------------------------------------------ 12. temas nuevos (guerra, western, noir, ciencia ficción, fantasía, épocas, culturas…)
temas = open(os.path.join(AQUI, 'temas_1_0.js'), encoding='utf-8').read().strip('\n')
h = rep(h, '''

aplicarCfg();
idiomaIni();
if (!/[?&]bot=/.test(location.search)) mn();''', '\n' + temas + '''

aplicarCfg();
idiomaIni();
if (!/[?&]bot=/.test(location.search)) mn();''', 1, 'temas')

h = rep(h, 'const frList = () =>', 'let frList = () =>', 1, 'franquicias: lista')
h = rep(h, 'const frH = (', 'let frH = (', 1, 'franquicias: popularidad')
# ------------------------------------------------------------------ bloque nuevo al final del script del juego
a = h.index('<script id="juego">')
b = h.index('</script>', a)
bloque = open(os.path.join(AQUI, 'pulido_1_0.js'), encoding='utf-8').read().strip('\n')
# 13. Oficina: motor de la oficina (vista cenital, cuartos isométricos de los departamentos, edificio, personalizar)
#     y el ambiente «Aventura» encima. Va antes del bloque de pulido para que este quede como envoltorio exterior de pg.
#     Desde la 3.0 hay un solo juego: la oficina «Arcade» con antesalas (antes edición aparte) es un ambiente opcional.
#     PLAN=completo arma la edición de pago (Steam, Epic, Microsoft, Amazon): todo desbloqueado y sin anuncios.
PLAN = 'completo' if os.environ.get('PLAN', '') == 'completo' else 'normal'
OFI = os.path.join(AQUI, 'oficina')
lee = lambda *r: open(os.path.join(*r), encoding='utf-8').read().strip('\n')
partes = ['ofi_motor.js', 'ofi_cenital.js', 'ofi_aventura.js', 'ofi_bastion.js', 'ofi_arcade.js', 'ofi_mando.js', 'ofi_vestuario.js']
oficina = '\n'.join([lee(OFI, f) for f in partes] + [lee(AQUI, 'vida_1_0.js'), lee(AQUI, 'vida_2_0.js')])
# 15. La Ruta 3.0: niveles, temporadas, historia en cómic, colección, tienda y apoyo (build/ruta/)
sys.path.insert(0, os.path.join(AQUI, 'ruta'))
import armar_ruta
# 18. Seguro 4.0 (lo de afuera entra limpio, cada cosa en su época) y Talleres 4.0 (moda y tecnología, build/talleres/)
sys.path.insert(0, os.path.join(AQUI, 'talleres'))
import armar_talleres
sys.path.insert(0, os.path.join(AQUI, 'idiomas'))
ENP = [l.split('\t') for l in lee(AQUI, 'idiomas', 'ingles_4_0.txt').strip().split('\n')]
assert all(len(x) == 2 for x in ENP)
INGLES = lee(AQUI, 'idiomas', 'ingles_4_0.js').replace('/*ENP*/', json.dumps(ENP, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c'), 1)
h = h[:b] + '\n' + oficina + '\n' + bloque + '\n' + armar_ruta.js() + '\n' + lee(AQUI, 'seguro', 'seguro_4_0.js') + '\n' + lee(AQUI, 'seguro', 'economia_4_0.js') + '\n' + lee(AQUI, 'seguro', 'facil_4_0.js') + '\n' + lee(AQUI, 'seguro', 'ligereza_4_0.js') + '\n' + armar_talleres.js() + '\n' + lee(AQUI, 'barra', 'barra_4_1.js') + '\n' + INGLES + '\n' + lee(AQUI, 'idiomas', 'idiomas_3_0.js') + '\n' + h[b:]
# 14. Seguridad: política de contenido (CSP). Solo código y recursos propios, data: y blob: (Worker del guardado,
#     service worker y manifiesto de la web). Sin conexiones, marcos, formularios ni scripts externos.
CSP = ("default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; "
       "media-src data: blob:; font-src data:; connect-src data: blob:; worker-src 'self' blob:; manifest-src 'self'; "
       "frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'")
INI = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'
if not h.startswith(INI):
    sys.exit('[csp] el documento no empieza como se esperaba')
h = INI + '<meta http-equiv="Content-Security-Policy" content="' + CSP + '"><meta name="referrer" content="no-referrer">' + h[len(INI):]
css_ofi = open(os.path.join(OFI, 'ofi.css'), encoding='utf-8').read().strip('\n') + '\n' + armar_ruta.css() + '\n' + armar_talleres.css()
h = rep(h, '</style></head><body><div id="app">', '\n' + css_ofi + '\n</style></head><body><div id="app">', 1, 'css oficina')

ENL = json.dumps(json.load(open(os.path.join(AQUI, 'enlaces.json'), encoding='utf-8')), ensure_ascii=False).replace('<', '\\u003c')
h = rep(h, '<script id="juego">', f'<script id="juego">\nwindow.IA_PLAN = "{PLAN}";\nwindow.IA_ENLACES = {ENL};', 1, 'plan')
# Política de privacidad: la versión de tienda lleva anuncios y compras; la web, escritorio y la completa no
for viejo, nuevo in [
    ('"Esta versión no tiene publicidad, compras dentro del juego, analíticas ni servicios de terceros, y no se conecta a ningún servidor. Si en el futuro se agregan, esta política se actualizará antes y te pediremos permiso cuando la ley lo exija."', 'polTer()'),
    ('"This version has no ads, in-app purchases, analytics or third-party services, and it does not connect to any server. If any are added in the future, this policy will be updated first and we will ask for your consent where the law requires it."', 'polTer()'),
    ('"Ninguno. El juego funciona sin conexión a internet, no pide cuenta ni registro y no recoge datos personales: ni tu nombre real, ni tu ubicación, ni tus contactos, ni identificadores de publicidad, ni datos de uso.', 'polDat() + "'),
    ('"None. The game works offline, needs no account or sign-up and collects no personal data: not your real name, location, contacts, advertising identifiers or usage data.', 'polDat() + "'),
    ('"Como el juego no envía datos por internet, no hay', '"Como el juego no envía tus partidas por internet, no hay'),
    ('"Since the game sends no data over the internet, there', '"Since the game never sends your saved games over the internet, there'),
    ('No recoge datos de nadie, tampoco de menores de edad."', 'El juego no recoge datos de menores de edad."'),
    ('It collects no data from anyone, including minors."', 'The game collects no data from minors."'),
    ('"Como no tratamos datos personales, no tenemos datos tuyos que consultar, corregir o borrar.', '"Nosotros no guardamos datos personales tuyos, así que no tenemos nada que consultar, corregir o borrar.'),
    ('"Since we process no personal data, we hold no data of yours to access, correct or delete.', '"We store no personal data of yours, so there is nothing for us to access, correct or delete.'),
]:
    a = h.index('const S2 = es\n    ? [')
    b = h.index('return `<div class="c pol">', a)
    h = h[:a] + rep(h[a:b], viejo, nuevo, 1, 'privacidad 3.0') + h[b:]
h = rep(h, 'const POL_FECHA = ["1 de noviembre de 2026", "November 1, 2026"];', 'const POL_FECHA = ["25 de diciembre de 2026", "December 25, 2026"];', 1, 'privacidad fecha')
h = rep(h, 'dual("Versión 1.1 · vigente desde el ", "Version 1.1 · effective since ")', 'dual("Versión 2.0 · vigente desde el ", "Version 2.0 · effective since ")', 1, 'privacidad versión')


import arreglos
BETA = arreglos.juntar()


def gz(n):
    import gzip
    d = BETA[n].encode('utf-8')
    return base64.b64encode(gzip.compress(d, 9, mtime=0)).decode()


IXT = ''.join(f'<script type="text/plain" id="ix-{i}">{gz(n)}</script>' for i, n in [('k', 'claves')] + [(l, l) for l in 'de it ru zh ja ko tr'.split()])
h = rep(h, 'const MUX_FIJAS = MUXP.length;', lee(AQUI, 'musica', 'musica_3_0.js') + '\nconst MUX_FIJAS = MUXP.length;', 1, 'música 3.0')
h = rep(h, '<script id="juego">', IXT + '<script id="juego">', 1, 'idiomas beta')
h = rep(h, 'const temaActual = (y) => (CFG.tema == "epoca"', 'const temaActual = (y) => (CFG.tema == "cambiante" ? rtTema(y) : CFG.tema == "epoca"', 1, 'tema cambiante')
# ------------------------------------------------------------------ 16. Oficio 3.1: tipografías propias, Tinta en las secciones y en el ícono
def fuente(fam, arch, peso, rango=''):
    d = base64.b64encode(open(os.path.join(AQUI, 'fuentes', arch + '.woff2'), 'rb').read()).decode()
    return f'@font-face{{font-family:"{fam}";font-weight:{peso};font-style:normal;font-display:swap;src:url(data:font/woff2;base64,{d}) format("woff2"){";unicode-range:" + rango if rango else ""}}}'


LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
EXT = 'U+0100-0130,U+0132-0151,U+0154-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113'
FUENTES = '\n'.join([
    '/* Tipografías con licencia SIL Open Font License 1.1 (scripts.sil.org/OFL): Londrina Solid (The Londrina Solid Authors), Asap, Chivo Mono y Grenze Gotisch (Omnibus-Type), Alegreya (Huerta Tipográfica), Mansalva (Carolina Short). */',
    fuente('Titulos', 'londrina-solid-latin-900-normal', '100 900', LAT),
    fuente('Cuerpo', 'asap-latin-wght-normal', '400 700', LAT), fuente('Cuerpo', 'asap-latin-ext-wght-normal', '400 700', EXT),
    fuente('Romana', 'alegreya-latin-700-normal', '100 900', LAT), fuente('Romana', 'alegreya-latin-ext-700-normal', '100 900', EXT),
    fuente('Gotica', 'grenze-gotisch-latin-700-normal', '100 900', LAT), fuente('Maquina', 'chivo-mono-latin-wght-normal', '100 900', LAT),
    fuente('Mano', 'mansalva-corta-400-normal', '100 900', LAT)])
a = h.index('<style id="fuente">') + len('<style id="fuente">')
b = h.index('</style>', a)
assert h[a:b].count('@font-face') == h[a:b].count('}') == 3 or h[a:b].count('@font-face') >= 3
h = h[:a] + FUENTES + h[b:]
a = h.index('<style', b)
b = h.index('</style></head>', a)
E = h[a:b]
E, n = re.subn(r'@font-face\{font-family:"Titulos"[^}]*\}', '', E)
for viejo, nuevo in [('"Titulos","Arial Narrow",Impact', '"Titulos","Cuerpo",Impact'), ('Georgia,"Times New Roman",serif', '"Romana",Georgia,serif'), ("Georgia,'Times New Roman',serif", '"Romana",Georgia,serif'),
                     ('"Courier New",ui-monospace', '"Maquina",ui-monospace'), ('ui-monospace,"SFMono-Regular"', '"Maquina",ui-monospace'), ('ui-monospace,Menlo', '"Maquina",ui-monospace,Menlo')]:
    print('letra:', viejo[:34], E.count(viejo))
    E = E.replace(viejo, nuevo)
h = h[:a] + E + h[b:]
h = rep(h, '<span class="pd-n" aria-hidden="true">0${tab + 1}</span>', '<span class="pd-n" aria-hidden="true">${ofSec(tab)}</span>', 1, 'portadilla')
# El logo del juego es el original, «IA» sobre la claqueta (decisión del autor, 25‑dic‑2026): no se toca.

etapa_a = OUT + '.etapaA.html'
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
open(etapa_a, 'w', encoding='utf-8').write(h)

# ------------------------------------------------------------------ 5. diccionarios FR/PT diferidos
def capturar(html, prefijo):
    r = subprocess.run(['node', os.path.join(AQUI, 'capturar_dic.js'), html, prefijo], capture_output=True, text=True)
    print(r.stdout.strip(), r.stderr.strip())
    if r.returncode:
        sys.exit('no se pudieron capturar los diccionarios')
    out = {}
    for l in ('fr', 'pt'):
        out[l] = json.loads(open(f'{prefijo}.{l}.json', encoding='utf-8').read())
        os.remove(f'{prefijo}.{l}.json')
    return out

FINAL = capturar(etapa_a, OUT + '.dicA')

L = h.split('\n')
quitado = 0
for i, l in enumerate(L):
    if re.match(r'^const DIC_(FR|PT) = \{', l):
        assert l.endswith('};')
        quitado += len(l)
        L[i] = l[:len('const DIC_FR = ')] + '{};'
    elif re.match(r'^\s*Object\.assign\(DIC_(FR|PT), \{', l) and len(l) > 1000:
        assert l.endswith('});')
        quitado += len(l)
        L[i] = ''
h = '\n'.join(L)
print('literales FR/PT fuera del script:', quitado, 'caracteres')

h = rep(h, '''const XDIC = () => (CFG.idi == "fr" && typeof DIC_FR != "undefined" ? DIC_FR : CFG.idi == "pt" && typeof DIC_PT != "undefined" ? DIC_PT : null);''',
        '''function dicCarga9(l) {
  const D = l == "fr" ? DIC_FR : DIC_PT,
    ok = (dicCarga9.ok = dicCarga9.ok || {});
  if (ok[l] || !dicCarga9.listo) return D;
  ok[l] = 1;
  const el = document.getElementById("dic-" + l);
  if (!el) return D;
  try {
    Object.assign(D, JSON.parse(el.textContent));
  } catch (e) {}
  el.remove();
  X2C.clear();
  TRCX.clear();
  return D;
}
var IXM;
const XDIC = () => (CFG.idx ? (IXM && IXM[CFG.idx]) || null : CFG.idi == "fr" ? dicCarga9("fr") : CFG.idi == "pt" ? dicCarga9("pt") : null);''', 1, 'XDIC')
h = rep(h, '''

aplicarCfg();
idiomaIni();
if (!/[?&]bot=/.test(location.search)) mn();''', '''

dicCarga9.listo = 1;
aplicarCfg();
idiomaIni();
if (!/[?&]bot=/.test(location.search)) mn();''', 1, 'listo')

def inerte(txt):
    # JSON dentro de <script type="application/json">: sin "<" literal para que nunca cierre la etiqueta.
    return txt.replace('<', '\\u003c')

def con_datos(h, D):
    datos = ''.join(f'<script type="application/json" id="dic-{l}">{inerte(json.dumps(D[l], ensure_ascii=False, separators=(",", ":")))}</script>' for l in ('fr', 'pt'))
    # En <head>: los traductores de la interfaz recorren los textos de <body> y no deben tocar estos datos.
    return rep(h, '</style></head><body><div id="app">', '</style>' + datos + '</head><body><div id="app">', 1, 'json')

# Lo que el propio arranque ya construye sin los literales (etapa B0) no hace falta repetirlo en el JSON.
etapa_b0 = OUT + '.etapaB0.html'
open(etapa_b0, 'w', encoding='utf-8').write(con_datos(h, {'fr': {}, 'pt': {}}))
RESID = capturar(etapa_b0, OUT + '.dicB0')
DELTA = {}
for l in ('fr', 'pt'):
    extra = [k for k in RESID[l] if k not in FINAL[l]]
    assert not extra, f'{l}: claves que el original no tiene: {extra[:5]}'
    DELTA[l] = {k: v for k, v in FINAL[l].items() if RESID[l].get(k) != v}
    print(f'{l}: final {len(FINAL[l])} claves, arranque {len(RESID[l])}, en el JSON {len(DELTA[l])}')
h = con_datos(h, DELTA)

# ------------------------------------------------------------------ 9 y 11. cabecera: registro de errores, íconos y datos para compartir
import base64
import hashlib
import shutil
import tempfile

ICON = tempfile.mkdtemp(prefix='iconos-')
r = subprocess.run(['node', os.path.join(AQUI, 'generar_iconos.js'), etapa_a, ICON], capture_output=True, text=True)
print(r.stdout.strip(), r.stderr.strip())
if r.returncode:
    sys.exit('no se pudieron generar los íconos')
dataurl = lambda n: 'data:image/png;base64,' + base64.b64encode(open(os.path.join(ICON, n), 'rb').read()).decode()

# Se instala antes que el juego para anotar también los errores del arranque.
REGISTRO = '''<script>(function(){var K="ia16.errores";function g(t,m,s){try{var c={};try{c=window.__ctx9?window.__ctx9():{}}catch(e){}m=String(m==null?"":m).slice(0,300);s=String(s==null?"":s).slice(0,600);var L=[];try{L=JSON.parse(localStorage.getItem(K)||"[]");if(!Array.isArray(L))L=[]}catch(e){}var u=L[L.length-1];if(u&&u.m===m&&u.s===s){u.n=(u.n||1)+1;u.f=Date.now()}else L.push({f:Date.now(),t:t,m:m,s:s,v:c.v,idi:c.idi,y:c.y,w:c.w,p:c.p});localStorage.setItem(K,JSON.stringify(L.slice(-30)))}catch(e){}}window.__err9=g;addEventListener("error",function(e){if(!e||!e.message)return;g("error",e.message,(e.filename?String(e.filename).split("/").pop():"")+":"+e.lineno+":"+e.colno+(e.error&&e.error.stack?"\\n"+String(e.error.stack).split("\\n").slice(1,5).join("\\n"):""))});addEventListener("unhandledrejection",function(e){var r=e&&e.reason;g("promesa",r&&r.message?r.message:r,r&&r.stack?String(r.stack).split("\\n").slice(1,5).join("\\n"):"")})})();</script>'''
SITIO = os.environ.get('SITIO', '').strip()
if SITIO and not SITIO.endswith('/'):
    SITIO += '/'
desc = re.search(r'<meta name="description" content="([^"]*)">', h).group(1)
cab = (f'<link rel="icon" type="image/png" sizes="32x32" href="{dataurl("icono-32.png")}">'
       f'<link rel="apple-touch-icon" href="{dataurl("apple-touch-icon.png")}">'
       '<meta property="og:type" content="website"><meta property="og:title" content="INDUSTRY ART">'
       f'<meta property="og:description" content="{desc}">'
       f'<meta property="og:image" content="{SITIO}compartir.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
       + (f'<meta property="og:url" content="{SITIO}">' if SITIO else '')
       + '<meta name="twitter:card" content="summary_large_image">' + REGISTRO)
h = rep(h, '<style id="fuente">', cab + '<style id="fuente">', 1, 'cabecera')

# ------------------------------------------------------------------ 18. Pantalla 3.2: aplicación y no página (build/pantalla/)
PTA = os.path.join(AQUI, 'pantalla')
h, n = re.subn(r'window\.scrollTo\(', 'ptaA(', h)
h, n2 = re.subn(r'window\.scrollBy\(', 'ptaPor(', h)
h, n3 = re.subn(r'window\.scrollY\b', 'ptaY()', h)
assert (n, n2, n3) == (10, 3, 5), ('desplazamiento', n, n2, n3)
h, n = re.subn(r'\(window\.matchMedia && matchMedia\("\(prefers-reduced-motion: reduce\)"\)\.matches\)', 'ptaRM()', h)
assert n == 3, ('movimiento', n)
# La oficina se pinta a 15 cuadros por segundo y baja sola el ritmo si el teléfono no alcanza
h = rep(h, 'if (t - OXS.ult < (lento && !OXS.ruta.length && !OXS.joy ? 500 : 66)) return;', 'if (t - OXS.ult < (lento && !OXS.ruta.length && !OXS.joy ? 500 : Math.min(160, Math.max(66, (OXS.cst || 0) * 5)))) return;', 1, 'ritmo oficina')
h = rep(h, """  try {
    oxPinta(cv, t);
  } catch (e) {""", """  try {
    const t9 = performance.now();
    oxPinta(cv, t);
    OXS.cst = (OXS.cst || 0) * 0.8 + (performance.now() - t9) * 0.2;
  } catch (e) {""", 1, 'costo oficina')
h = rep(h, 'cw = Math.max(240, Math.floor(par.clientWidth)),', 'cw = OXS.full && !prev ? ptaOx(par) : Math.max(240, Math.floor(par.clientWidth)),', 2, 'ancho oficina')
h = rep(h, 'OXS.full ? Math.max(260, Math.floor(window.innerHeight - (par.querySelector(".pxbar") || { offsetHeight: 40 }).offsetHeight - (par.querySelector(".pxst") || { offsetHeight: 0 }).offsetHeight - 40))', 'OXS.full ? ptaOx(par, 1)', 2, 'alto oficina')
# Sin lienzos animados a la vista no se pide un cuadro por refresco: ahorra batería
h = rep(h, '    LPC = LPC * 0.9 + (performance.now() - t0) * 0.1;\n  }\n  requestAnimationFrame(lp);', '    LPC = LPC * 0.9 + (performance.now() - t0) * 0.1;\n  }\n  if (CFG.anim && !hojaAbierta() && (document.getElementById("hc") || document.getElementById("ed"))) requestAnimationFrame(lp);\n  else setTimeout(() => requestAnimationFrame(lp), 250);', 1, 'bucle en reposo')
h = rep(h, '<label class="m">Accesibilidad y sonido</label>', '${ptaCompletaH()}<label class="m">Accesibilidad y sonido</label>', 1, 'ajuste pantalla')
h = re.sub(r'env\(safe-area-inset-(top|right|bottom|left)\)', lambda m: 'var(--s' + m[1][0] + ')', h)
ini = h.index('</style><script type="application/json"')
h = h[:ini] + '\n' + lee(PTA, 'pantalla.css') + '\n' + h[ini:]
z = h.rindex('</script></body>')
h = h[:z] + '\n' + lee(PTA, 'pantalla.js') + '\n' + h[z:]
# La portada de carga va primero en <body>, antes de los diccionarios, para que se vea de inmediato
dic = re.search(r'(?:<script type="application/json" id="dic-[a-z]+">.*?</script>)+(?=</head><body>)', h, re.S)
carga = lee(PTA, 'carga.html').replace('@LOGO@', dataurl('icono-192.png'))
h = h[:dic.start()] + '</head><body>' + carga + dic[0].replace('<script type="application/json"', '<script translate="no" type="application/json"') + h[dic.end() + len('</head><body>'):]

# ------------------------------------------------------------------ 18. arreglos de la auditoría (26‑dic‑2026)
h = rep(h, '(Math.floor(z * L.length) % L.length)];', 'frElige(L, z, P, y)];', 1, 'frases por época')
h = rep(h, '${RF.map((x, i) => `<option value="${i}"${i == PL.rf', '${RF.map((x, i) => !rfOk(i, P.m) ? "" : `<option value="${i}"${i == PL.rf', 1, 'formatos por época')
h = rep(h, 'RG.norte, "", 10, 1850]', 'RG.norte, "", 10, 1950]', 1, 'pop days')
h = rep(h, 'cargarS(x);\n      autoSv();\n      toast("Partida importada");', 'cargarS(sgPartida(x));\n      autoSv();\n      toast("Partida importada");', 1, 'partida ajena')
h = rep(h, 'const o = JSON.parse(String(r.result));\n      if (!o || o.tipo', 'const o = sgLimpia(JSON.parse(String(r.result)));\n      if (!o || o.tipo', 1, 'taller ajeno')
h = rep(h, 'const toast = (t) => {', 'const toast = (t) => {\n  if (typeof sgDi == "function") sgDi(t);\n  if (typeof br4Toast == "function") br4Toast(t);', 1, 'aviso con voz')
h = rep(h, '${q("pz", "", "menu", "Men\\u00FA")}</div>', '${q("br4", "", "barra", tx4("Modo barra (B)", "Bar mode (B)", "Mode barre (B)", "Modo barra (B)"))}${q("pz", "", "menu", "Men\\u00FA")}</div>', 1, 'botón modo barra')
h = rep(h, 'lim.connect(MUX.master);', 'const tope = c.createWaveShaper(), cv = new Float32Array(2049);\n  // Tope suave: transparente hasta 0,8 y nunca pasa de 0,97 (siete piezas recortaban)\n  for (let i = 0; i < 2049; i++) { const x = (i - 1024) / 512, a = Math.abs(x); cv[i] = Math.sign(x) * (a < 0.8 ? a : 0.8 + 0.17 * Math.tanh((a - 0.8) / 0.17)); }\n  tope.curve = cv;\n  const mitad = c.createGain();\n  mitad.gain.value = 0.5;\n  lim.connect(mitad);\n  mitad.connect(tope);\n  tope.connect(MUX.master);', 1, 'tope de la música')
h = rep(h, 'OXS.raf = requestAnimationFrame(oxLoop);\n  const dt', 'OXS.raf = requestAnimationFrame(oxLoop);\n  // Si nadie toca nada, la oficina baja a 15 cuadros por segundo: menos batería y menos calor\n  if (performance.now() - OXQ > 6000 && (OXQN = (OXQN + 1) % 4)) return;\n  const dt', 1, 'oficina en reposo')
h = rep(h, 'function oxLoop(t) {', 'let OXQ = 0, OXQN = 0;\n["pointerdown", "pointermove", "keydown", "wheel"].forEach((e) => addEventListener(e, () => (OXQ = performance.now()), { passive: true, capture: true }));\nfunction oxLoop(t) {', 1, 'oficina toque')
for viejo, nuevo in [('y quien no lo tenga no puede entrar ni leer nada', 'que protege de curiosos en una red de confianza; no uses el modo LAN en redes públicas'), ("and anyone without it can't join or read anything", "which keeps nosy people out on a network you trust; don't use LAN mode on public networks"),
                     ('et sans lui personne ne peut entrer ni rien lire', "ce qui protège des curieux sur un réseau de confiance ; n'utilise pas le mode LAN sur un réseau public"), ('e quem não o tiver não pode entrar nem ler nada', 'o que protege de curiosos numa rede de confiança; não use o modo LAN em redes públicas')]:
    print('LAN:', h.count(viejo))
    h = h.replace(viejo, nuevo)
for viejo, nuevo in [('toca: d\\u00F3lares de hoy', 'ver en d\\u00F3lares de hoy'), ('toca: dólares de hoy', 'ver en dólares de hoy'), ("tap: today's dollars", "see today's dollars"), ("touche : dollars d'aujourd'hui", "voir en dollars d'aujourd'hui"), ('toque: dólares de hoje', 'ver em dólares de hoje')]:
    print('rótulo:', viejo, h.count(viejo))
    h = h.replace(viejo, nuevo)

# Casino simulado: solo en la edición Completa; en las tiendas de teléfonos sube la edad del juego (H-018)
h = rep(h, 'const SUBORD = { 4: [0, 1, 2, 3, 7, 4, 8, 9, 10, 11, 12, 5, 6] };', 'const CASOK = window.IA_PLAN == "completo";\nconst SUBORD = { 4: [0, 1, 2, 3, 7, 4, 8, 9, 10, 11, 12, 5, 6].filter((i) => i != 11 || CASOK) };', 1, 'casino: menú')
h = rep(h, '  ["¡Premio mayor!", "Saca tres iguales en el tragamonedas", () => !!(S.casino && S.casino.jack)],', '  ...(CASOK ? [["¡Premio mayor!", "Saca tres iguales en el tragamonedas", () => !!(S.casino && S.casino.jack)]] : []),', 1, 'casino: logro')
for viejo, nuevo in [('porque incluye un casino simulado, sin dinero real.', 'por sus temas: deudas, guerras y crisis.'), ('because it includes a simulated casino, with no real money.', 'because of its themes: debt, war and crises.'),
                     ("car il comprend un casino simulé, sans argent réel.", "à cause de ses thèmes : dettes, guerres et crises."), ('porque inclui um cassino simulado, sem dinheiro real.', 'pelos seus temas: dívidas, guerras e crises.')]:
    print('edad:', h.count(viejo))
    h = h.replace(viejo, '" + (CASOK ? ' + json.dumps(viejo, ensure_ascii=False) + ' : ' + json.dumps(nuevo, ensure_ascii=False) + ') + "')

h = rep(h, 'W.tab != null && W.md != "r" && nx', 'W.tab != null && W.md == "d" && nx', 1, 'avanzar solo en detallado')
h = rep(h, 'const elg = (P) =>', '// Las obras del año pasado, una sola vez por semana (los premios las recorren decenas de veces)\nlet ELGM = { t: -1, n: -1, S: null, L: [] };\nconst elgL = () => {\n  if (ELGM.S !== S || ELGM.t !== S.t || ELGM.n !== S.pj.length) ELGM = { S, t: S.t, n: S.pj.length, L: S.pj.filter((p) => p.st == 1 || p.st == 2 || elg(p)) };\n  return ELGM.L;\n};\nconst elg = (P) =>', 1, 'premios: lista')
h = rep(h, 'const ps = S.pj.filter(\n        (p) =>\n          (elg(p) ||', 'const ps = elgL().filter(\n        (p) =>\n          (elg(p) ||', 1, 'premios: usa la lista')
h = rep(h, '''  let p = S.t;
  S.pj.forEach((P) => {
    if (P.st >= 3 && !P.rvo && P.id >= 0) p += 8 + Math.max(0, ((P.c || 0) + (P.a || 0)) / 2 - 30) * 0.45;
  });''', '  const p = S.t + lzPts();', 1, 'puntos una vez')
h = rep(h, 'typeof frList == "function" ? frList().length : 0', 'typeof lzFr == "function" ? lzFr().length : 0', 1, 'franquicias: cuenta')
h = rep(h, 'g *= 1 + Math.min(1, frList().length * 0.08);', 'g *= 1 + Math.min(1, lzFr().length * 0.08);', 1, 'franquicias: cuenta 2')
h = rep(h, 'if (P.st < 3 || P.sold || (P.m != 4 && P.m != 5 && P.st < 4)) return;\n    const L = platDe(P.m, y).slice();', 'if (P.st < 3 || P.sold || (P.m != 4 && P.m != 5 && P.st < 4) || (y - (P.y || y) > 60 && !P.cult)) return;\n    const L = platDe(P.m, y).slice();', 1, 'plataformas: lo muy viejo')
h = rep(h, 'P.F * P.k * balF(m, y);', 'P.F * P.k * balF(m, y) * (m == 0 && ecoOn() ? ecoCine(y) : 1);', 1, 'cine por época')
h = rep(h, 'const mcxK = () => (S ? S.esc : 1) + "|"', 'const mcxK = () => (ecoOn() ? "e" : "") + (S ? S.esc : 1) + "|"', 1, 'cine por época: memoria')

open(OUT, 'w', encoding='utf-8').write(h)

# ------------------------------------------------------------------ 11. carpeta web
if WEB:
    os.makedirs(WEB, exist_ok=True)
    # En la web, el ícono de Apple es un archivo (Safari lo usa al «Añadir a pantalla de inicio») y el juego no lo reemplaza.
    hw = rep(h, f'<link rel="apple-touch-icon" href="{dataurl("apple-touch-icon.png")}">', '<link rel="apple-touch-icon" href="apple-touch-icon.png">', 1, 'web apple')
    hw = rep(hw, '''document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach((l) => (l.href = u));''',
             '''document.querySelectorAll('link[rel="icon"]').forEach((l) => (l.href = u));''', 1, 'web apple js')
    open(os.path.join(WEB, 'index.html'), 'w', encoding='utf-8').write(hw)
    imgs = ['icono-192.png', 'icono-512.png', 'icono-maskable-512.png', 'apple-touch-icon.png', 'compartir.png']
    for n in imgs:
        shutil.copyfile(os.path.join(ICON, n), os.path.join(WEB, n))
    man = {
        'name': 'INDUSTRY ART', 'short_name': 'Industry Art', 'description': desc, 'lang': 'es',
        'start_url': './', 'scope': './', 'id': './', 'display': 'standalone', 'orientation': 'any',
        'background_color': '#efe9d6', 'theme_color': '#efe9d6', 'categories': ['games', 'simulation'],
        'icons': [
            {'src': 'icono-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
            {'src': 'icono-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
            {'src': 'icono-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'},
        ],
    }
    open(os.path.join(WEB, 'manifest.webmanifest'), 'w', encoding='utf-8').write(json.dumps(man, ensure_ascii=False, indent=2) + '\n')
    huella = hashlib.sha256(h.encode('utf-8')).hexdigest()[:10]
    sw = open(os.path.join(AQUI, 'sw.js'), encoding='utf-8').read().replace('__CACHE__', f'4.1.0-{huella}')
    open(os.path.join(WEB, 'sw.js'), 'w', encoding='utf-8').write(sw)
    print('carpeta web:', WEB, sorted(os.listdir(WEB)))
shutil.rmtree(ICON, ignore_errors=True)

if os.environ.get('PULIDO_KEEP') is None:
    os.remove(etapa_a)
    os.remove(etapa_b0)
# ------------------------------------------------------------------ 17. aligerar (sin comentarios ni espacios; ver ligero.js)
import subprocess
for f in [] if os.environ.get('IA_LEGIBLE') else [OUT] + ([os.path.join(WEB, 'index.html')] if WEB else []):
    r = subprocess.run(['node', os.path.join(AQUI, 'ligero.js'), f], capture_output=True, text=True)
    print(r.stdout.strip() if r.returncode == 0 else 'SIN ALIGERAR (instala esbuild y pon NODE_PATH): ' + r.stderr.strip().split('\n')[-1])
print('escrito', OUT, os.path.getsize(OUT), 'bytes')
