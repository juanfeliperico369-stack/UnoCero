"""Arma los Talleres 4.0 (moda y tecnología): junta el motor, los dibujos, los textos y la historia de historia_a.txt e historia_b.txt."""
import json, os
AQ = os.path.dirname(os.path.abspath(__file__))
lee = lambda n: open(os.path.join(AQ, n), encoding='utf-8').read().strip('\n')


def capitulos():
    C = []
    for l in (lee('historia_a.txt') + '\n' + lee('historia_b.txt')).split('\n'):
        if l.startswith('@'):
            k, y, w, s, co, e0, e1 = l[1:].strip().split('|')
            C.append({'k': k, 'y': int(y), 'w': w.split(','), 's': s, 'co': co, 'e': [[int(z) for z in e.split(',')] for e in (e0, e1)]})
        elif l.strip():
            p = l.split('|')
            assert len(p) == 5, l[:80]
            C[-1][p[0]] = p[1:]
    assert len(C) == 24 and all(len(c) == 16 for c in C), [len(c) for c in C]
    assert [c['y'] for c in C] == sorted(c['y'] for c in C)
    return C


def js():
    return '\n'.join([lee('datos_4_0.js'), lee('dibujos_4_0.js'), lee('talleres_4_0.js').replace('__CAPS__', json.dumps(capitulos(), ensure_ascii=False, separators=(',', ':')))])


def css():
    return lee('talleres.css')


if __name__ == '__main__':
    print(len(js()), len(css()), len(capitulos()))
