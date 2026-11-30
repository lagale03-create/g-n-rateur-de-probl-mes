# Vérification du mardi 1er décembre (P2 S5) : calculs refaits en arithmétique exacte.
# python3 src/p2s5/verif_mardi.py
import json, subprocess, re, os
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s5')
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./mardi');console.log(JSON.stringify(m._verif))"], cwd=H))
err = []; n = 0
def num(s):  # « 2 345/1 000 », « 3,47 », « 3 + 4/10 + 7/100 »
    s = s.replace(' ', '').replace(' ', '')
    tot = F(0)
    for t in s.split('+'):
        t = t.strip().replace(' ', '')
        if '/' in t: a, b = t.split('/'); tot += F(int(a), int(b))
        else: tot += F(t.replace(',', '.'))
    return tot
def chk(c, msg):
    global n; n += 1
    if not c: err.append(msg)
for M in ('M1', 'M2'):
    for a, b in d[M]['ex1'] + [(y, x) for x, y in d[M]['ex3']]:
        chk(num(a) == num(b), f'{M} {a} = {b}')
    for e, v in d[M]['ex5']:
        l, r = e.split('=')
        chk((num(l) == num(r)) == (v == 'vrai'), f'{M} {e} {v}')
# rappels et questions ponctuelles
chk(4506 - 1879 == 2627, 'soustraction'); chk(307 * 48 == 14736, 'produit'); chk(4375 // 10 == 437, 'dizaines')
chk(F('4.56') * 100 == 456, 'centièmes 4,56'); chk(F('0.25') * 1000 == 250, 'millièmes 0,25')
chk(F('18.90') == 18 + F(90, 100) and F('2.05') == 2 + F(5, 100) and 7 + F(50, 100) == F('7.50'), 'monnaie')
for x, r in [('34.56', {'dix': 5, 'cent': 6, 'u': 4}), ('47.382', {'dix': 3, 'cent': 8, 'mil': 2})]:
    e, dd = x.split('.'); chk(int(dd[0]) == r['dix'] and int(dd[1]) == r['cent'], 'rang ' + x)
chk('82.17'.split('.')[1][0] == '1', 'rang 82,17')
# calcul mental (série du mardi et procédures)
def ev(q, r):
    q = q.replace('…', 'X').replace(',', '.').replace('×', '*').replace(':', '/').replace('moitié de ', '0.5*')
    q = q.replace(' ', '')
    if '=' not in q: q = q + '=X'
    L, R = q.split('=')
    x = F(r.replace(',', '.'))
    f = lambda s: eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s.replace('X', f'({x})')))
    return f(L) == f(R)
s = json.load(open(os.path.join(G, 'cm2', 'Mardi.json')))
for niv in ('CM1', 'CM2'):
    for it in s[niv]: chk(ev(it['q'], it['r']), f"série {niv} {it['q']} {it['r']}")
for niv in ('CM1', 'CM2'):
    for it in json.load(open(os.path.join(G, 'cm2', f'proc_Mardi_{niv}.json'))):
        q = it['q'].replace('0,0…', '0,0X').replace('1/…', '1/X')
        if '0,0X' in q: chk(F(1, 100) == F('0.0' + it['r']), q)
        else: chk(ev(q, it['r']), f"proc {niv} {q} {it['r']}")
# problème du jour (mardi) : chaque étape « a op b = c »
r = json.load(open(os.path.join(G, 'resume.json')))['Mardi']
for niv, l in r.items():
    for p in l:
        for e in p['etapes']:
            m = re.search(r':\s*([\d,]+)\s*([+−×])\s*([\d,]+)\s*=\s*([\d,]+)', e)
            a, op, b, c = m.groups(); a, b, c = (F(v.replace(',', '.')) for v in (a, b, c))
            chk({'+': a + b, '−': a - b, '×': a * b}[op] == c, f'problème {niv} {e}')
# grammaire : le GN transformé garde le nom noyau et le complément du nom
for g in d['GN']:
    if g[3]: chk(g[0].endswith(g[3]) and g[2].endswith(g[3]), 'CdN ' + g[0])
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
