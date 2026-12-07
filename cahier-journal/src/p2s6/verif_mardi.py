# Vérification du mardi 8 décembre (P2 S6) : calculs refaits en arithmétique exacte, conjugaisons contrôlées avec verbecc.
# python3 src/p2s6/verif_mardi.py
import json, subprocess, re, os, sys
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s6')
sys.path.insert(0, os.path.join(H, '..', '..', 'annee'))
from conj import conj
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./mardi');console.log(JSON.stringify(m._verif))"], cwd=H))
txt = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./mardi')))"], cwd=H))
err = []; n = 0
def chk(c, msg):
    global n; n += 1
    if not c: err.append(msg)
dec = lambda s: F(s.replace(',', '.').replace(' ', ''))
S = txt['seances']
maths = next(s for s in S if s['dom'] == 'Mathématiques'); cor = ' '.join(maths['corrige'])
def sgn(a, b): return '<' if dec(a) < dec(b) else '>' if dec(a) > dec(b) else '='
# comparaisons
for M in ('M1', 'M2'):
    for a, b in d[M]['ex1']: chk(f'{a} {sgn(a, b)} {b}' in cor, f'{M} comparaison {a} {b}')
    # au moins un piège « le plus long est le plus grand »
    chk(any(len(a) > len(b) and dec(a) < dec(b) for a, b in d[M]['ex1']) and any(len(a) < len(b) and dec(a) > dec(b) for a, b in d[M]['ex1']), f'{M} pièges')
r1 = ' < '.join(sorted(d['M1']['ex2'], key=dec)); chk(r1 in cor, 'CM1 rangement')
r2 = ' > '.join(sorted(d['M2']['ex2'], key=dec, reverse=True)); chk(r2 in cor, 'CM2 rangement')
chk(len({dec(x) for x in d['M1']['ex2']}) == 5 and len({dec(x) for x in d['M2']['ex2']}) == 6, 'pas de doublon dans les rangements')
for s in d['M1']['ex3']:
    e = int(dec(s)); chk(f'{e} < {s} < {e + 1}' in cor and e < dec(s) < e + 1, f'encadrement entier {s}')
def fr(x):
    x = F(x); e = int(x); dd = x - e
    t = f'{e}' if dd == 0 else f'{e},{str(dd.numerator * 10 // dd.denominator)}'; return t
for s in d['M2']['ex3']:
    lo = F(int(dec(s) * 10), 10); hi = lo + F(1, 10)
    chk(lo < dec(s) < hi and f'{fr(lo)} < {s} < {fr(hi)}' in cor, f'encadrement dixième {s}')
for a, b, c in d['M2']['ex4']: chk(dec(a) < dec(c) < dec(b), f'intercaler {a} {c} {b}')
# droites graduées : A, B (3 à 4, dixièmes), E, F (3,4 à 3,5, centièmes) — positions de figures_mardi.py
chk(dec(d['M1']['droite']['A']) == 3 + F(3, 10) and dec(d['M1']['droite']['B']) == 3 + F(8, 10), 'droite CM1')
chk(dec(d['M2']['droite']['E']) == F(34, 10) + F(3, 100) and dec(d['M2']['droite']['F']) == F(34, 10) + F(8, 100), 'droite CM2')
chk(3 + F(4, 10) < dec('3,45') < 3 + F(5, 10) and F('3.4') < dec('3,405') < F('3.41') and dec('3,405') == (F('3.4') + F('3.41')) / 2, 'points à placer')
chk(3708 - 2459 == 1249 and 278 * 36 == 10008 and F(345, 100) == dec('3,45'), 'rappels')
chk('3 708 − 2 459 = 1 249' in cor and '278 × 36 = 10 008' in cor, 'rappels écrits')
chk(F(230) / F('4.5') > 50 and F(230) / F('4.5') < 52, '230 V plus de cinquante fois 4,5 V')
# calcul mental (série du mardi et procédures)
def ev(q, r):
    q = q.replace('…', 'X').replace(',', '.').replace('×', '*').replace(':', '/')
    q = re.sub(r'moitié de (.+)', r'(\1)/2', q); q = re.sub(r'double de (.+)', r'2*(\1)', q)
    q = q.replace(' ', '')
    if '=' not in q: q = q + '=X'
    L, R = q.split('=')
    x = F(r.replace(',', '.').replace(' ', '').replace('\u202f', ''))
    f = lambda s: eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s.replace('X', f'({x})')))
    return f(L) == f(R)
s = json.load(open(os.path.join(G, 'cm2', 'Mardi.json')))
for niv in ('CM1', 'CM2'):
    chk(len(s[niv]) == 15, f'15 calculs {niv}')
    for it in s[niv]: chk(ev(it['q'], it['r']), f"série {niv} {it['q']} {it['r']}")
for niv in ('CM1', 'CM2'):
    for it in json.load(open(os.path.join(G, 'cm2', f'proc_Mardi_{niv}.json'))):
        q = it['q']
        if '0,…' in q: chk(F(q.split('=')[0].strip().replace(',', '.')) == F('0.' + it['r']), q)
        else: chk(ev(q, it['r']), f"proc {niv} {q} {it['r']}")
# problème du jour (mardi) : étapes « h min ± h min = h min » recalculées en minutes
def mn(t):
    t = re.sub(r'[\u00a0\u202f ]+', ' ', t).strip(); h = re.match(r'(\d+) h(?: (\d+))?$', t); m = re.match(r'(\d+) min$', t)
    if h: return int(h.group(1)) * 60 + int(h.group(2) or 0)
    if m: return int(m.group(1))
    raise ValueError(t)
r = json.load(open(os.path.join(G, 'resume.json')))['Mardi']
for niv, l in r.items():
    for p in l:
        for e in p['etapes']:
            m = re.search(r':\s*(.+?)\s*([+−])\s*(.+?)\s*=\s*(.+?)\s*\(', e)
            a, op, b, c = m.groups()
            chk((mn(a) + mn(b) if op == '+' else mn(a) - mn(b)) == mn(c), f'problème {niv} {e}')
        fin = re.search(r'= (.+?) \(', p['etapes'][-1]).group(1)
        chk(re.sub(r'[\u00a0\u202f ]+', ' ', fin) in re.sub(r'[\u00a0\u202f ]+', ' ', p['reponse']), f'réponse {niv}')
# grammaire
for g in d['GN']: chk(g[2] in g[0].split() and g[3].split()[-1] == g[2] and g[0].startswith(g[3].split()[0]), 'noyau ' + g[0])
for a, b, oral, cdn in d['NOMBRE']:
    if cdn: chk(a.endswith(cdn) and b.endswith(cdn), 'CdN ' + a)
    chk(len(a.split()) == len(b.split()), 'longueur ' + a)
for g in d['GENRE']: chk(g[1] in g[2], 'genre ' + g[0])
chk(sorted(x[0] for x in d['GN']) == sorted(['un immense piano à queue', 'sa table de chevet', 'une fumée sombre', 'les grands navires', 'ces nappes de brouillard', 'un coup de tonnerre', 'son gilet de sauvetage', 'un canot de sauvetage', 'un terrible gémissement', 'la vieille dame']), 'corpus = plan_P2 (S6)')
# conjugaison : formes de l'ardoise et phrase avec verbecc
P = {'je': 0, 'tu': 1, 'il': 2, 'elle': 2, 'nous': 3, 'vous': 4, 'ils': 5, 'elles': 5}
for p, v, f in d['ARDOISE']:
    forme = conj(v)['Présent'][P[p]].split(' ', 1)[1]
    chk(forme == f, f'{p} {v} {f} (verbecc : {forme})')
chk(conj('sortir')['Présent'][5].endswith('sortent') and conj('choisir')['Présent'][5].endswith('choisissent'), 'phrase de conjugaison')
v = conj('entrer'); chk(v['Présent'][0] == "j'entre" and v['Passé simple'][2].endswith('entra'), 'entrer verbecc')
ent = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./commun').ENTRER))"], cwd=H))
for t in ('Présent', 'Imparfait', 'Futur', 'Passé simple'):
    chk([x.split(' ', 1)[-1].replace("j'", '') for x in ent[t]] == [x.split(' ', 1)[-1].replace("j'", '') for x in v[t]], f'entrer {t}')
# aucune trace de undefined
chk('undefined' not in json.dumps(txt, ensure_ascii=False), 'undefined')
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
