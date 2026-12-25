"""Une los textos de La Ruta (historia y páginas canónicas en 4 idiomas) con su código y arma los estilos de las diez tintas."""
import json
import os
import re

AQ = os.path.dirname(os.path.abspath(__file__))
lee = lambda n: open(os.path.join(AQ, n), encoding='utf-8').read().strip('\n').split('\n')
part = lambda l: [x.strip() for x in l.split(' | ')]
# Efecto de las dos respuestas de cada página canónica: f fans, c caja, x experiencia
EFE = 'fx fc xf xf fc fx xf fx fx fc xf xf xf xf xc fx fc fx fx fx fx xf cx cf fx fx'.split()


def historia():
    T = []
    for l in lee('historia.txt'):
        if l.startswith('# '):
            a, b = part(l[2:])
            T.append({'n': [a, b], 'l': None, 'p': []})
        elif l.startswith('> '):
            T[-1]['l'] = part(l[2:])
        else:
            k, a, b, c, d = part(l)
            T[-1]['p'].append([k, [a, b], [c, d]])
    for f in ('historia_fr.txt', 'historia_pt.txt'):
        t = -1
        for l in lee(f):
            if l.startswith('# '):
                t += 1
                i = 0
                a, b = part(l[2:])
                T[t]['n'].append(a)
                T[t]['l'].append(b)
            else:
                a, b = part(l)
                T[t]['p'][i][1].append(a)
                T[t]['p'][i][2].append(b)
                i += 1
    assert len(T) == 10 and all(len(t['p']) == 10 and len(t['n']) == 4 and len(t['l']) == 4 for t in T)
    assert all(len(p[1]) == 4 and len(p[2]) == 4 for t in T for p in t['p'])
    return T


def canon():
    fr, pt = lee('canon_fr.txt'), lee('canon_pt.txt')
    C = []
    for i, l in enumerate(lee('canon.txt')):
        y, k, n1, n2, x1, x2, a1, a2, b1, b2 = part(l)
        F, P = part(fr[i]), part(pt[i])
        C.append({'y': int(y), 'k': k, 'n': [n1, n2, F[0], P[0]], 'x': [x1, x2, F[1], P[1]], 'o': [[a1, a2, F[2], P[2]], [b1, b2, F[3], P[3]]], 'e': list(EFE[i])})
    assert len(C) == 26 == len(EFE)
    return C


def corrientes():
    C = []
    for l in lee('corrientes.txt'):
        y, k, a, f, fd, *t = part(l)
        assert len(t) == 8, l
        C.append({'y': int(y), 'k': k, 'a': a, 'f': f.split(','), 'fd': fd, 'n': t[:4], 'd': t[4:]})
    assert [c['y'] for c in C] == sorted(c['y'] for c in C)
    return C


def js(ca=40, cb=4):
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    r = open(os.path.join(AQ, 'ruta_3_0.js'), encoding='utf-8').read()
    r = r.replace('__HISTORIA__', j(historia())).replace('__CANON__', j(canon())).replace('__CA__', str(ca)).replace('__CB__', str(cb))
    v = open(os.path.join(AQ, 'vivo_3_0.js'), encoding='utf-8').read().replace('__CORRIENTES__', j([{q: c[q] for q in ('y', 'k', 'a', 'n', 'd', 'fd')} for c in corrientes()]))
    return '\n'.join([open(os.path.join(AQ, 'vinetas_3_0.js'), encoding='utf-8').read(), open(os.path.join(AQ, '..', 'oficio', 'oficio.js'), encoding='utf-8').read(), r, v, open(os.path.join(AQ, 'cine_3_0.js'), encoding='utf-8').read(), open(os.path.join(AQ, 'diario_3_2.js'), encoding='utf-8').read()])


# ---------- Estilos ----------
def rgb(h):
    h = h.lstrip('#')
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


hx = lambda c: '#%02x%02x%02x' % tuple(max(0, min(255, round(v))) for v in c)
mez = lambda a, b, t: hx([x + (y - x) * t for x, y in zip(rgb(a), rgb(b))])


def lum(h):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = [f(v / 255) for v in rgb(h)]
    return .2126 * r + .7152 * g + .0722 * b


def con(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)


def legible(c, fondos, meta=4.6):
    """Oscurece o aclara un color hasta que se lea sobre todos los fondos (WCAG AA)."""
    hacia = '#000000' if lum(fondos[0]) > .3 else '#ffffff'
    t = 0
    while t <= 1 and min(con(mez(c, hacia, t), f) for f in fondos) < meta:
        t += .03
    return mez(c, hacia, min(1, t))


# Tipografías propias del juego (build/fuentes, licencia OFL): de Brasil, Argentina y la romana Alegreya
SERIF = '"Romana",Georgia,serif'
GEO = SERIF
IMP = '"Titulos","Cuerpo",Impact,sans-serif'
MAQ = '"Maquina","Cuerpo",monospace'
SAN = '"Cuerpo",Arial,sans-serif'
GOT = '"Gotica","Romana",serif'
# papel, tarjeta, tinta, acento, segundo, tercero, línea, borde, sombra, radio, fuente de títulos, textura (con # para el color)
TX = {
    'raya': 'repeating-linear-gradient(52deg,# 0 1px,transparent 1px 6px)',
    'grano': 'radial-gradient(# .9px,transparent 1.3px) 0 0/7px 5px,radial-gradient(# .7px,transparent 1.1px) 3px 2px/11px 9px',
    'plano': 'radial-gradient(circle at 50% -10%,# 0 22%,transparent 22.5% 30%,# 30.5% 38%,transparent 38.5%)',
    'veta': 'repeating-linear-gradient(-22deg,# 0 2px,transparent 2px 9px),repeating-linear-gradient(-17deg,# 0 1px,transparent 1px 13px)',
    'persiana': 'repeating-linear-gradient(0deg,# 0 9px,transparent 9px 24px)',
    'punto': 'radial-gradient(# 1.6px,transparent 2.1px) 0 0/9px 9px,radial-gradient(# 1.6px,transparent 2.1px) 4.5px 4.5px/9px 9px',
    'fotocopia': 'radial-gradient(# 1.1px,transparent 1.6px) 0 0/13px 17px,radial-gradient(# 2px,transparent 2.4px) 5px 9px/29px 23px,linear-gradient(94deg,transparent 0 62%,# 62.2% 62.5%,transparent 63%)',
    'trama': 'radial-gradient(# .8px,transparent 1.1px) 0 0/4px 4px',
    'nada': 'linear-gradient(transparent,transparent)',
}
EST = [
    ('#e6d8b6', '#f6edd6', '#2a1c10', '#8c3b22', '#b9935a', '#5c6b3a', 1.5, 3, '2px', SERIF, 'raya'),
    ('#d9dccf', '#f1eee2', '#17243a', '#2f5a86', '#c98a2b', '#8c3b3b', 2, 4, '6px', GEO, 'grano'),
    ('#e9d49a', '#fbf3da', '#1f2a1c', '#b5401f', '#4f7a4a', '#c98f1e', 3, 5, '14px', GEO, 'plano'),
    ('#d8ccb6', '#efe6d6', '#0f0d0c', '#a81f1c', '#3a3430', '#8a5a1c', 4, 6, '0px', IMP, 'veta'),
    ('#d7d6d2', '#ffffff', '#050507', '#c8102e', '#3a3d46', '#7a6420', 3, 6, '0px', IMP, 'persiana'),
    ('#ffd52e', '#fffbe9', '#111111', '#d8231f', '#1f6fc4', '#1d8a4a', 3, 6, '4px', IMP, 'punto'),
    ('#c8ff2e', '#fbfaf6', '#101010', '#d6156b', '#101010', '#3a6b00', 3, 6, '0px', MAQ, 'fotocopia'),
    ('#e9ebf1', '#ffffff', '#0c0c12', '#d63a1c', '#4a5270', '#2a7f9c', 2, 4, '0px', SAN, 'trama'),
    ('#ffffff', '#ffffff', '#14141a', '#14141a', '#8b8d99', '#5a5c68', 1, 0, '0px', SAN, 'nada'),
    ('#ffe9c9', '#fffaf2', '#1a1238', '#d42a4e', '#137f74', '#b06a00', 3, 5, '12px', IMP, 'punto'),
]


# Motivos del diseño vivo: baldosas vectoriales propias. ancho, alto, trazo (o relleno) y grosor
MOT = {
    'marmol': (60, 40, 'M0 10Q18 2 30 14T60 10M0 30Q14 40 34 28T60 32M20 0Q26 20 18 40', 1.3), 'concha': (28, 16, 'M0 16A14 14 0 0 1 28 16M5 16A9 9 0 0 1 23 16M10 16A4 4 0 0 1 18 16M14 2V16', 1.4),
    'onda': (32, 16, 'M0 16A16 16 0 0 1 32 16M5 16A11 11 0 0 1 27 16M10 16A6 6 0 0 1 22 16M-16 8A16 16 0 0 1 16 8M16 8A16 16 0 0 1 48 8', 1.4), 'columna': (22, 40, 'M2 4H20M4 8H18M6 8V34M11 8V34M16 8V34M3 34H19M2 38H20', 1.4),
    'grano': (24, 24, 'M3 4h.1M12 2h.1M20 7h.1M7 12h.1M16 14h.1M2 20h.1M11 21h.1M21 20h.1', 2.4), 'raya': (12, 12, 'M0 12L12 0M-3 3L3 -3M9 15L15 9', 1.2), 'veta': (48, 14, 'M0 4Q12 1 24 5T48 4M0 10Q16 14 30 9T48 10', 1.4),
    'hoja': (30, 30, 'M15 30V10M15 18Q4 18 4 6Q15 6 15 18Q26 16 26 4Q15 6 15 14', 1.6), 'pincelada': (30, 20, 'M2 5h9M15 4l9 2M6 12l10 -1M20 13h8M1 17h7M13 18l9 -1', 3), 'rayo': (40, 24, 'M20 24L0 6V16ZM20 24L8 0H16ZM20 24L24 0H32ZM20 24L40 6V16Z', 0),
    'latigo': (44, 30, 'M0 22C10 22 12 4 24 6S34 24 24 22S20 10 34 10T44 22', 2), 'papelpicado': (32, 26, 'M0 0H32V18L28 22L24 18L20 22L16 18L12 22L8 18L4 22L0 18ZM16 4L20 9L16 14L12 9ZM5 6A2 2 0 1 0 5.1 6ZM27 6A2 2 0 1 0 27.100 6Z', 0),
    'bloque': (54, 36, 'M0 0H54M18 0V36M0 22H18M18 12H54M40 12V36M18 28H40', 3), 'geometria': (48, 24, 'M2 22L12 4L22 22ZM36 4A9 9 0 1 0 36.100 4Z', 0), 'cuna': (44, 24, 'M0 24L30 0L20 24ZM34 4H44V8H34ZM34 14H44V18H34Z', 0),
    'abanico': (32, 16, 'M0 16A16 16 0 0 1 32 16M16 16V0M16 16L5 5M16 16L27 5M16 16L1 11M16 16L31 11', 1.5), 'ojo': (40, 24, 'M4 12Q20 -2 36 12Q20 26 4 12ZM20 7A5 5 0 1 0 20.100 7', 1.8), 'veloz': (60, 18, 'M0 4H40M12 9H60M0 14H30', 2.6), 'persiana': (20, 12, 'M0 3H20M0 9H20', 3),
    'atomo': (44, 30, 'M22 15m-14 0a14 5 0 1 0 28 0a14 5 0 1 0 -28 0M22 3Q32 15 22 27Q12 15 22 3M22 15h.1', 1.6), 'cuadricula': (22, 22, 'M0 0H22M0 0V22', 1.2), 'punto': (12, 12, 'M3 3h.1M9 9h.1', 4.2), 'optico': (32, 32, 'M16 2A14 14 0 1 0 16.100 2M16 7A9 9 0 1 0 16.100 7M16 12A4 4 0 1 0 16.100 12', 2.4),
    'aerosol': (50, 26, 'M4 20Q8 2 16 14T28 8Q34 2 34 14T46 10M6 23H40M34 14V22', 2.6), 'fotocopia': (40, 26, 'M4 6L36 3M8 14l5 5M13 14l-5 5M24 11h10v9h-10ZM3 24h.1M19 22h.1M38 24h.1', 1.8), 'confeti': (48, 30, 'M4 6l5 -4l5 4l5 -4M30 6v8M26 10h8M42 18l4 8h-8ZM10 20a4 4 0 1 0 .1 0M22 26l7 -4', 2.4),
    'pixel': (24, 24, 'M4 0H12V4H16V8H20V16H16V12H12V16H8V12H4V16H0V8H4ZM4 20H8V24H4ZM12 20H16V24H12Z', 0), 'rombo': (28, 28, 'M14 2L26 14L14 26L2 14ZM14 9L19 14L14 19L9 14Z', 2.4), 'burbuja': (46, 30, 'M10 6A7 7 0 1 0 10.100 6M32 12A8 8 0 1 0 32.100 12M22 3A3 3 0 1 0 22.100 3M30 16A4 4 0 0 1 33 14', 1.8),
    'trama': (30, 30, 'M0 0Q15 10 30 0M0 8Q15 20 30 8M0 16Q15 28 30 16M0 24Q15 36 30 24', 1.3), 'acordeon': (36, 24, 'M0 4L9 0L18 4L27 0L36 4V20L27 24L18 20L9 24L0 20ZM9 0V24M18 4V20M27 0V24', 1.6), 'nudo': (26, 34, 'M6 0V12A3 3 0 1 0 6.100 12M6 18V34M19 0V20A3 3 0 1 0 19.100 20M19 26V34M0 2H26', 1.8),
    'grieta': (70, 40, 'M0 12L14 16L22 8L34 20L48 14L70 24M34 20L30 40M48 14L54 0', 1.6), 'nasca': (64, 40, 'M4 34L20 14L18 6L24 12L40 10L60 4L44 16L60 20L42 20L48 34L36 22L24 20Z', 1.4), 'celosia': (28, 28, 'M14 0L18 10L28 14L18 18L14 28L10 18L0 14L10 10ZM0 0L10 10M28 0L18 10M28 28L18 18M0 28L10 18', 1.5),
    'orbita': (46, 30, 'M4 15A19 8 0 1 0 42 15A19 8 0 1 0 4 15M23 11A4 4 0 1 0 23.100 11M40 10h.1', 1.8), 'mano': (34, 38, 'M10 34Q6 24 5 14Q7 11 9 14L11 20V6Q13 3 15 6V18V3Q17 0 19 3V18L20 6Q22 3 24 6V22L28 17Q31 16 31 19L24 34Z', 0),
}
LET = {'d': SERIF, 't': IMP, 's': SAN, 'm': MAQ, 'g': GOT}


def hechura(y):
    """Cómo se corta y se monta el papel en cada época: sombra de tarjeta, de botón, canto y radios."""
    if y < 1889:  # grabado: filete doble, sin sombra
        return '--hc:inset 0 0 0 3px var(--p),inset 0 0 0 4px color-mix(in srgb,var(--ink) 45%,transparent);--hb:none;--bb:calc(var(--bw) + 1.5px)'
    if y < 1950:  # cartel: papel cortado a tijera, montado sobre otra hoja
        return '--hc:4px 4px 0 -1.5px var(--p2),4px 4px 0 0 var(--ink);--hb:none;--bb:4px;--rc:3px 11px 4px 14px/12px 4px 15px 3px;--rb:2px 7px 3px 8px/7px 3px 8px 2px'
    if y < 1991:  # imprenta: segunda tinta fuera de registro
        return '--hc:5px 3px 0 color-mix(in srgb,var(--a) 62%,var(--bg));--hb:none;--bb:4px'
    if y < 2100:  # pantalla: plano, apenas el canto
        return '--hc:none;--hb:none;--bb:calc(var(--bw) + 1px)'
    return '--hc:none;--hb:none;--bb:var(--bw);--rc:2px 20px 2px 20px;--rb:2px 12px 2px 12px'  # porvenir: esquinas en diagonal


def baldosa(k, color, op=1):
    w, h, d, g = MOT[k]
    est = f"fill='none' stroke='{color}' stroke-width='{g}' stroke-linecap='round' stroke-linejoin='round'" if g else f"fill='{color}' fill-rule='evenodd'"
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'><path opacity='{op}' d='{d}' {est}/></svg>"
    return 'url("data:image/svg+xml,' + svg.replace('%', '%25').replace('#', '%23').replace('<', '%3C').replace('>', '%3E') + '")'


def vivo():
    o = [f'.vv-mu.m{k},html[data-co] .vv-mu.m{k}{{--mo:{baldosa(k, "#ffffff")}}}' for k in MOT]
    for i, c in enumerate(corrientes()):
        bw, off, rad = c['f']
        bw, rad = min(float(bw), 2.5 if c['fd'] != 'm' else 2), min(int(rad), 14)  # más grueso o más redondo parte los botones de arriba en el teléfono
        base = f'html.vivo[data-co="{i}"]'
        o.append(base + '.t-revista{' + hechura(c['y']) + '}')
        # La forma y la textura visten cualquier diseño del juego; el color, solo el principal
        o.append(base + f'{{--mo:{baldosa(c["k"], "#ffffff")};--co:{c["a"]}}}')
        for osc in (0, 1):
            P, P2, B, T_ = ('#22201a', '#2b2820', '#16140f', '#f1ead6') if osc else ('#fffdf6', '#f4edda', '#efe9d6', '#151515')
            a = legible(c['a'], [P, P2, B], 4.8)
            mast = legible(mez(c['a'], '#000000', .55 if osc else .12), ['#fffdf6'], 6)
            tex = baldosa(c['k'], T_, .06 if osc else .085)
            o.append(base + '.t-revista' + ('.modo-oscuro' if osc else ':not(.modo-oscuro)') + f'{{--a:{a};--a2:{"#0f1210" if osc else "#fffdf6"};--mast:{mast};--mastt:#fffdf6;--s0:{a};--bw:{bw}px;--off:{off}px;--rad:{rad}px;--fd:{LET[c["fd"]]};--tex:{tex},var(--grano)}}')
            assert con(a, '#0f1210' if osc else '#fffdf6') >= 4.5 and con(mast, '#fffdf6') >= 4.5, c['n'][0]
    return '\n'.join(o)


def css():
    o = []
    for i, (bg, p, t, a, b, c, bw, off, rad, fd, tx) in enumerate(EST):
        for osc in (0, 1):
            if osc:
                # De noche: la tinta pasa a ser el papel
                B, P, T_ = mez(t, '#000000', .25), mez(t, '#ffffff', .07), mez(p, '#ffffff', .2)
                if i in (4, 7, 8):
                    B, P = '#08080c', '#15151b'
                aa = legible(a, [P, B], 4.8)
                bb, cc = legible(b, [P, B]), legible(c, [P, B])
                ink, shd, mast, mastt = mez(T_, P, .12), '#000000', aa, '#0c0a10' if con(aa, '#0c0a10') > con(aa, '#ffffff') else '#ffffff'
                nav, navt = '#000000', mez(T_, '#000000', .18)
            else:
                B, P, T_ = bg, p, t
                aa = legible(a, [P, B] if i not in (5, 6) else [P])
                bb, cc = legible(b, [P]), legible(c, [P])
                ink, shd, mast, mastt = t, t, t, legible(bg, [t])
                nav, navt = t, legible(mez(bg, '#ffffff', .2), [t])
            P2 = mez(P, B, .5) if i != 8 else mez(P, T_, .04)
            a2 = '#ffffff' if con(aa, '#ffffff') >= 4.5 else '#0c0a10'
            m = legible(mez(T_, P, .35), [P, P2, B])
            r = legible('#c4202c', [P, P2])
            g = legible('#9a6a00', [P, P2])
            tc = 'rgba(%d,%d,%d,%s)' % (*rgb(T_), '.07' if osc else '.13')
            sel = f'html.t-nov{i}' + ('.modo-oscuro' if osc else '')
            o.append(sel + '{' + ';'.join([
                f'--bg:{B}', f'--p:{P}', f'--p2:{P2}', f'--t:{T_}', f'--m:{m}', f'--a:{aa}', f'--a2:{a2}', f'--r:{r}', f'--g:{g}', f'--l:{mez(P, T_, .22)}',
                '--sh:0 10px 26px rgba(0,0,0,.28)', f'--ink:{ink}', f'--shd:{shd}', f'--bw:{bw}px', f'--off:{off}px', f'--rad:{rad}', f'--mast:{mast}', f'--mastt:{mastt}',
                f'--lab:{P}', f'--labt:{T_}', f'--navbg:{nav}', f'--navt:{navt}', f'--hoja:{B}', f'--fd:{fd}', f'--s0:{aa}', f'--s1:{bb}', f'--s2:{cc}', f'--s3:{aa}', f'--s4:{bb}', f'--s5:{cc}',
                f"--sect:{'#ffffff' if min(con(x, '#ffffff') for x in (aa, bb, cc)) >= 4.5 else '#0c0a10'}", f"--tex:{TX[tx].replace('#', tc)}", f"--grita:{a if not osc else aa}",
            ]) + '}')
    o += [f'html.t-nov{i}{{{hechura(y)}}}' for i, y in enumerate((1700, 1798, 1900, 1930, 1941, 1962, 1977, 2000, 2040, 2150))]
    # Rasgos propios de cada tinta
    o.append(open(os.path.join(AQ, 'ruta.css'), encoding='utf-8').read().strip('\n'))
    return '\n'.join(o + [vivo(), open(os.path.join(AQ, 'vivo.css'), encoding='utf-8').read().strip('\n'), open(os.path.join(AQ, '..', 'oficio', 'oficio.css'), encoding='utf-8').read().strip('\n')])


if __name__ == '__main__':
    print(len(js()), len(css()))
