# Vérification du jeudi 10 décembre (P2 S6). python3 src/p2s6/verif_jeudi.py
import json, subprocess, re, os
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', '..', 'gen', 'p2s6')
js = lambda e: json.loads(subprocess.check_output(['node', '-e', e], cwd=H))
d = js("console.log(JSON.stringify(require('./jeudi')._verif))"); o = js("console.log(JSON.stringify(require('./ortho')))"); ile = json.load(open(os.path.join(H, 'ile.json')))
v = js("const m=require('../p2s3/commun').verbeEr('trembler','avoir');console.log(JSON.stringify(m))")
err = []; n = 0
def chk(c, m):
    global n; n += 1
    if not c: err.append(m)
def val(s):
    s = re.sub(r'[\s  ]', '', s).replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'doublede(.+)', r'2*(\1)', s); s = re.sub(r'moitiéde(.+)', r'(\1)/2', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
for niv in ('CM1', 'CM2'):
    l = json.load(open(os.path.join(G, 'cm2', f'proc_Jeudi_{niv}.json'))); chk(len(l) == 12, niv)
    for it in l:
        q = it['q'].replace('…', it['r'].replace(' ', ''))
        if '=' in q: a, b = q.split('='); chk(val(a) == val(b), str(it))
        else: chk(val(q) == val(it['r']), str(it))
for a, b in (('3,4', '3,09'), ('2,5', '2,45'), ('0,8', '0,75'), ('1,3', '1,28'), ('0,45', '0,405'), ('2,1', '2,09')): chk(val(a) > val(b), a)
# durées : recalcul depuis l'énoncé
def mn(s):
    m = re.fullmatch(r'(?:(\d+) h)? ?(\d+)?(?: min)?', s.strip()); return int(m[1] or 0) * 60 + int(m[2] or 0)
T = r'(\d+ h(?: \d+)?|\d+ min)'; J = json.load(open(os.path.join(G, 'resume.json')))['Jeudi']
import zipfile
docx = re.sub(r'<[^>]+>', '', zipfile.ZipFile(os.path.join(G, 'Jeudi.docx')).read('word/document.xml').decode()).replace('&apos;', "'").replace(' ', ' ').replace(' ', ' ')
for niv, l in J.items():
    for p in l:
        e = p['enonce'].replace(' ', ' ').replace(' ', ' '); r = p['reponse'].replace(' ', ' ').replace(' ', ' ')
        sp = lambda z: re.sub(r'\s+', '', z)
        chk(sp(e) in sp(docx), 'docx ' + niv + e[:30])
        dur = [mn(x) for x in re.findall(r'dure ' + T, e)]; fin = mn(re.search(r'termine à ' + T, e)[1]); deb = re.search(r'commence à ' + T, e)
        att = fin - sum(dur) - (mn(deb[1]) if deb else 0); chk(mn(re.search(T, r)[1]) == att, r)
        for s in p['etapes']:
            s = s.replace(' ', ' ').replace(' ', ' ')
            a, op, b, c = re.search(T + r' ([+−]) ' + T + r' = ' + T, s).groups(); chk(mn(a) + (mn(b) if op == '+' else -mn(b)) == mn(c), s)
# orthographe
anc = set(o['corpus']) | set(o['dixMots']) | set(o['cm2Plus']) | set(o['intrus']); chk(len(d['EPREUVE']) == 16, '16')
for m, g, _ in d['EPREUVE']:
    nu = re.sub(r"^(un|une|le|la|ils) |^l'", '', m); chk(nu not in anc, m)
    if g == 'em': chk(re.search('em[mbp]', nu), m)
    for x in re.findall('e[nm]', nu): pass
chk(v['Futur'][0] == 'je tremblerai' and v['Passé simple'][5] == 'ils tremblèrent', 'trembler')
# déplacements
L = ile['lieux']; R = set(ile['rochers']); xy = lambda c: ('ABCDEFGH'.index(c[0]), int(c[1]) - 1); nm = lambda p: 'ABCDEFGH'[p[0]] + str(p[1] + 1); pos = lambda s: xy(L.get(s, s))
def mv(p, dx, dy):
    q = (p[0] + dx, p[1] + dy); ok = 0 <= q[0] < 8 and 0 <= q[1] < 6 and nm(q) not in R; return q, ok
def fl(s, pr):
    p = pos(s); ok = True; tr = [nm(p)]
    for c in pr.split():
        p, k = mv(p, *{'↑': (0, 1), '↓': (0, -1), '→': (1, 0), '←': (-1, 0)}[c]); ok &= k; tr.append(nm(p))
    return nm(p), ok, tr
DIR = {'haut': 0, 'droite': 1, 'bas': 2, 'gauche': 3}; V = [(0, 1), (1, 0), (0, -1), (-1, 0)]
def rob(s, di, pr):
    p = pos(s); k = DIR[di]; ok = True
    for c in pr.split():
        if c == 'A': p, q = mv(p, *V[k]); ok &= q
        else: k = (k + (1 if c == 'D' else 3)) % 4
    return nm(p), k, ok
a = d['PROG']['cm1']; b = d['PROG']['cm2']
for s, pr, t in (a['lecture'], a['ecriture'], a['retour'], (a['erreur'][0], a['erreur'][3], a['erreur'][2]), ('Phare', '↓ ↓ → → →', 'Puits')): chk(fl(s, pr)[:2] == (L[t], True), pr)
e = fl(a['erreur'][0], a['erreur'][1]); chk(not e[1] and 'F2' in e[2], 'Tom CM1'); chk(sum(abs(x - y) for x, y in zip(pos('Phare'), pos('Puits'))) == 5, '5')
chk(fl('A1', a['lecture'][1])[2] == fl('Phare', a['retour'][1])[2][::-1], 'retour')
for k in ('lecture', 'ecriture'): s, di, pr, t, f = b[k]; chk(rob(s, di, pr) == (L[t], DIR[f], True), k)
x = b['erreur']; chk(rob(x[0], x[1], x[4])[::2] == (L[x[3]], True), 'corr CM2'); chk(rob(*x[:3])[0] != L[x[3]], 'Tom CM2'); print('Tom CM2 arrive', rob(*x[:3]))
chk(rob('A1', 'haut', ' '.join([b['carre'][2]] * 4)) == ('A1', 0, True), 'carré')
# anglais
C = {c[0]: c for c in d['CADEAUX']}
for s, adj, t in d['COMPAR']: A, B = C[s], C[t]; chk({'big': A[1] > B[1], 'small': A[1] < B[1], 'heavy': A[2] > B[2], 'light': A[2] < B[2]}[adj], s + adj)
print(n, 'vérifications,', len(err), 'erreur(s)'); [print(' -', e) for e in err]
