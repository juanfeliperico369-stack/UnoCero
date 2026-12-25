"""Filtra la traducción automática, le pone encima el glosario hecho a mano y guarda un archivo por idioma (una línea por clave)."""
import json, os, re, sys
from collections import Counter
AQ = os.path.dirname(os.path.abspath(__file__))
L = 'de it ru zh ja ko tr'.split()
ESC = {'ru': '[а-яё]', 'zh': '[\u4e00-\u9fff]', 'ja': '[\u3040-\u30ff\u4e00-\u9fff]', 'ko': '[\uac00-\ud7a3]'}


def bien(l, k, v, rep):
    if not v or '\n' in v or '♪' in v or '⁇' in v or '<' in v: return None
    if not re.search(r'[.!?…]$', k): v = re.sub(r'(?<!\.)[.。!！]$', '', v)
    if len(k) < 4 or v.count('#') != k.count('#') or v.lower() == k.lower(): return None
    if sorted(re.findall(r'\d+', k)) != sorted(re.findall(r'\d+', v)): return None
    if l in ESC and not re.search(ESC[l], v, re.I): return None
    r = len(v) / len(k)
    if l in ('zh', 'ja', 'ko'):
        if r > (2.2 if len(k) < 12 else 1.3) or r < .12: return None
    elif r > (3 if len(k) < 12 else 2.1) or r < .33: return None
    if ' ' not in k and len(v.split()) > 3: return None
    if v.count('(') != k.count('(') or re.search(r'(\b\w+\b)(?:\W+\1\b){2,}', v): return None
    if re.search(r'(.{2,6})\1{3,}', v): return None
    if len(k) < 30 and rep[v.lower()] > 5: return None
    return v


if __name__ == '__main__':
    mt = sys.argv[1]
    K = json.load(open(sys.argv[2], encoding='utf-8'))
    G = [l.split('|') for l in open(os.path.join(AQ, 'glosario.txt'), encoding='utf-8').read().strip().split('\n')][1:]
    g = {r[0].lower(): r[1:] for r in G}
    ks = list(dict.fromkeys(list(g) + [k.lower() for k in K]))
    # La historia no pasa por la traducción automática: o está escrita a mano (historia_<idioma>.txt) o se lee en inglés
    H, RT = [], os.path.join(AQ, '..', 'ruta')
    for x in open(os.path.join(RT, 'historia.txt'), encoding='utf-8').read().strip().split('\n'):
        p = [y.strip() for y in x.lstrip('#>').split(' | ')]
        H += [p[1]] if len(p) == 2 else [p[2], p[4]]
    solo = {h.lower() for h in H}
    for x in open(os.path.join(RT, 'canon.txt'), encoding='utf-8').read().strip().split('\n'):
        solo |= {y.strip().lower() for y in x.split(' | ')[3::2]}
    solo |= {'industry art', 'onezero', 'infinite tree', 'motor city'}
    solo |= {f.strip().lower() for h in list(solo) for f in re.split(r'(?<=[.!?]) ', h)}
    # Las páginas canónicas también están escritas a mano (canon_<idioma>.txt)
    HC = [y.strip() for x in open(os.path.join(RT, 'canon.txt'), encoding='utf-8').read().strip().split('\n') for y in x.split(' | ')[3::2]]
    ks = [k for k in ks if k not in solo or k in g] + [h.lower() for h in H + HC]
    T = {}
    for i, l in enumerate(L):
        p = os.path.join(mt, f'out_{l}.json')
        R = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
        rep = Counter(v.lower() for v in R.values())
        T[l] = {k.lower(): bien(l, k, v, rep) for k, v in R.items()}
        T[l] = {k: v for k, v in T[l].items() if k not in solo}
        T[l].update({k: v[i] for k, v in g.items()})
        ph = os.path.join(AQ, f'historia_{l}.txt')
        if os.path.exists(ph):
            M = [y.strip() for x in open(ph, encoding='utf-8').read().strip().split('\n') for y in x.lstrip('#').split(' | ')]
            assert len(M) == len(H), (l, len(M), len(H))
            T[l].update({h.lower(): m for h, m in zip(H, M)})
        M = [y.strip() for x in open(os.path.join(AQ, f'canon_{l}.txt'), encoding='utf-8').read().strip().split('\n') for y in x.split(' | ')]
        assert len(M) == len(HC) == 104, (l, len(M), len(HC))
        T[l].update({h.lower(): m for h, m in zip(HC, M) if h.lower() not in g})
        print(l, len(R), 'quedan', sum(1 for v in T[l].values() if v))
    ks = [k for k in dict.fromkeys(ks) if '\n' not in k and any(T[l].get(k) for l in L)]
    open(os.path.join(AQ, 'claves.txt'), 'w', encoding='utf-8').write('\n'.join(ks))
    for l in L: open(os.path.join(AQ, l + '.txt'), 'w', encoding='utf-8').write('\n'.join(T[l].get(k) or '' for k in ks))
