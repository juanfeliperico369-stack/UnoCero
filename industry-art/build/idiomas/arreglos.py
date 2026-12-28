"""Junta el diccionario beta (claves.txt y un archivo por idioma) con lo escrito a mano: arreglos.txt y los textos de los talleres.
Lo escrito a mano manda. Lo automático que está roto se deja vacío, y el juego lo muestra en inglés."""
import os, re
AQ = os.path.dirname(os.path.abspath(__file__))
TA = os.path.join(AQ, '..', 'talleres', 'idiomas')
L = 'de it ru zh ja ko tr'.split()


def lin(p):
    return open(p, encoding='utf-8').read().rstrip('\n').split('\n')


def sirve(l, k, v):
    if not v: return False
    if sorted(re.findall(r'\{\w+\}', v)) != sorted(re.findall(r'\{\w+\}', k)) or 'st}' in v and '{est}' not in v: return False
    if re.search(r'(Name|组合键|\b杂志 Epic)$', v): return False
    if len(k.split()) <= 3:
        if l == 'ko' and (re.search(r'(다|요|까)\??$', v) or re.search(r'(\S{2,})\S* \1', v)): return False
        if l == 'zh' and re.search(r'^[阿奥乌]\S{3,}$', v) and len(k) < 14: return False
    return True


def juntar():
    K = [k for k in open(os.path.join(AQ, 'claves.txt'), encoding='utf-8').read().split('\n')]
    D = {}
    for l in L:
        V = open(os.path.join(AQ, l + '.txt'), encoding='utf-8').read().split('\n')
        assert len(V) == len(K), (l, len(V), len(K))
        D[l] = {k: v if sirve(l, k, v) else '' for k, v in zip(K, V)}
    a = []
    for x in lin(os.path.join(AQ, 'arreglos.txt')):
        p = x.split('|')
        assert len(p) == 8, x[:80]
        a.append((p[0].lower(), p[1:]))
    for g in ('ui', 'his'):
        C = [lin(os.path.join(TA, f'{l}_{g}.txt')) for l in ['claves'] + L]
        assert len({len(c) for c in C}) == 1, [len(c) for c in C]
        a += [(f[0].lower(), f[1:]) for f in zip(*C)]
    for k, v in a:
        for l, t in zip(L, v): D[l][k] = t
    ks = [k for k in dict.fromkeys(list(D['de'])) if any(D[l].get(k) for l in L)]
    return {'claves': '\n'.join(ks), **{l: '\n'.join(D[l].get(k, '') for k in ks) for l in L}}


if __name__ == '__main__':
    R = juntar()
    n = R['claves'].count('\n') + 1
    print(n, 'claves;', ', '.join(f"{l} {sum(1 for x in R[l].split(chr(10)) if x)}" for l in L))
