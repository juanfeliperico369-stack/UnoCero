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


def js(ca=40, cb=4):
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    r = open(os.path.join(AQ, 'ruta_3_0.js'), encoding='utf-8').read()
    r = r.replace('__HISTORIA__', j(historia())).replace('__CANON__', j(canon())).replace('__CA__', str(ca)).replace('__CB__', str(cb))
    return open(os.path.join(AQ, 'vinetas_3_0.js'), encoding='utf-8').read() + '\n' + r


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


SERIF = 'Didot,"Bodoni MT","Playfair Display",Georgia,"Times New Roman",serif'
GEO = 'Georgia,"Times New Roman",serif'
IMP = 'Impact,"Haettenschweiler","Arial Narrow Bold","Titulos","Arial Narrow",sans-serif'
MAQ = '"Courier New",Courier,ui-monospace,monospace'
SAN = '"Helvetica Neue",Helvetica,Arial,sans-serif'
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
    # Rasgos propios de cada tinta
    o.append(open(os.path.join(AQ, 'ruta.css'), encoding='utf-8').read().strip('\n'))
    return '\n'.join(o)


if __name__ == '__main__':
    print(len(js()), len(css()))
