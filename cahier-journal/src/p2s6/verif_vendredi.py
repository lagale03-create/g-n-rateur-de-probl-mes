# Vérification du vendredi 11 décembre (P2 S6). python3 src/p2s6/verif_vendredi.py
import json, subprocess, re, os
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', '..', 'gen', 'p2s6')
node = lambda e: json.loads(subprocess.check_output(['node', '-e', f'console.log(JSON.stringify({e}))'], cwd=H))
d, o, j = node("require('./vendredi')._verif"), node("require('./ortho')"), node("require('./jeudi')._verif.EPREUVE")
corr = {s['dom'] + s.get('titre', ''): ' '.join(s.get('corrige', [])) for s in node("require('./vendredi').seances")}
mc = next(v for k, v in corr.items() if k.startswith('Mathématiques'))
err, n = [], 0
def chk(c, m):
    global n; n += 1
    if not c: err.append(m)
q = lambda s: F(s.replace(' ', '').replace(',', '.'))
B1, B2 = d['B1'], d['B2']
for B in (B1, B2):
    for a, b in B['ex1']:
        s = '<' if q(a) < q(b) else '>' if q(a) > q(b) else '='
        chk(f'{a} {s} {b}' in mc, f'comparer {a} {b}')
chk(' < '.join(sorted(B1['ex2'], key=q)) in mc, 'ranger CM1'); chk(' > '.join(sorted(B2['ex2'], key=q, reverse=True)) in mc, 'ranger CM2')
for s in B1['ex3']: e = int(q(s)); chk(f'{e} < {s} < {e+1}' in mc and q(s) != e, 'encadrer ' + s)
f = lambda x: ('%g' % float(x)).replace('.', ',')
for s in B2['ex3']: t = F(int(q(s) * 10), 10); chk(f'{f(t)} < {s} < {f(t + F(1,10))}' in mc, 'dixième ' + s)
for a, b, c in B2['ex4']: chk(q(a) < q(c) < q(b), 'intercaler')
chk(q(B1['ex4']['C']) == 6 + F(2, 10) and q(B1['ex4']['D']) == 6 + F(9, 10), 'droite CM1'); chk(q(B2['ex5']['G']) == q('7,1') + F(3, 100) and q(B2['ex5']['H']) == q('7,1') + F(8, 100), 'droite CM2')
chk([x[0] for x in d['poissons']] == [x[0] for x in sorted(B1['ex5'], key=lambda p: -q(p[1]))], 'poissons'); chk([x[0] for x in d['nageurs']] == ['Rose', 'Adam', 'Zoé', 'Yanis'] == [x[0] for x in sorted(B2['ex6'], key=lambda p: q(p[1]))], 'nageurs')
chk(4052 - 1687 == 2365 and 21 * 218 == 4578, 'rappels'); chk(6+5+4+4+4+2 == 25 and 6+6+4+4+4+4 == 28, 'barème')
# nombres de la comparaison nouveaux (pas les mêmes paires que mardi)
m = open(os.path.join(H, 'mardi.js')).read()
for B in (B1, B2):
    for a, b in B['ex1']: chk(f"['{a}', '{b}']" not in m, 'déjà mardi')
# calcul mental
def val(s):
    s = s.replace(' ', '').replace(' ', '').replace('\xa0', '').replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'moitiéde(.+)', r'(\1)/2', s); s = re.sub(r'doublede(.+)', r'2*(\1)', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
its = [i for nv in ('CM1', 'CM2') for i in json.load(open(f'{G}/cm2/proc_Vendredi_{nv}.json'))] + [i for l in json.load(open(f'{G}/cm2/Vendredi.json')).values() for i in l]
for it in its:
    x = it['q'].replace('…', it['r'].replace(' ', ''))
    chk(val(x.split('=')[0]) == val(x.split('=')[1]) if '=' in x else val(x) == val(it['r']), it['q'])
# problème du jour : recalcul depuis l'énoncé du fichier Word envoyé
txt = re.sub(r'\s+', ' ', re.sub(r'[│|+=-]{2,}|\|', ' ', subprocess.check_output(['pandoc', f'{G}/Vendredi.docx', '-t', 'plain', '--wrap=none'], text=True)))
mn = lambda h: int(re.match(r'(\d+) h ?(\d*)', h).group(1)) * 60 + int(re.match(r'(\d+) h ?(\d*)', h).group(2) or 0) if 'h' in h else int(h.split()[0])
hh = lambda t: f'{t//60} h' + (f' {t%60:02d}' if t % 60 else '')
en = re.findall(r'le groupe de cavaliers commence à .*?\?', txt); chk(len(en) == 3, '3 énoncés')
res = json.load(open(f'{G}/resume.json'))['Vendredi']
for i, e in enumerate(en):
    e = e.replace('\xa0', ' ')
    t = mn(re.search(r'commence à (\d+ h(?: \d+)?)', e).group(1)) + sum(mn(x) for x in re.findall(r'dure (\d+ h(?: \d+)?|\d+ min)', e))
    if i == 2: t = mn(re.search(r'arrivent à (\d+ h \d+)', e).group(1)) - t
    chk(hh(t) in re.sub('[\xa0\u202f]', ' ', res[str(i + 1)][0]['reponse']), f'problème {i+1} : {hh(t)} / {res[str(i+1)][0]["reponse"]}')
# orthographe
nu = lambda w: re.sub(r"^(le |la |les |un |une |ils |elles |l')", '', w)
vus = {nu(w) for w in o['corpus'] + o['dixMots'] + o['cm2Plus'] + o['intrus'] + [x[0] for x in j]}
for t, w in d['NM']:
    chk(w not in vus, 'déjà vu ' + w); a, b = nu(t).split('…'); g = w[len(a):len(w) - len(b)]
    chk(w.startswith(a) and w.endswith(b) and g in ('en', 'em') and (g == 'em') == (b[0] in 'mbp'), 'trou ' + w)
for w, s in d['ENT']: chk(nu(w) not in vus and w.endswith('ent') and s == (not w.startswith(('ils', 'elles'))), 'ent ' + w)
for a, b, c in d['ADV']: chk(c == b + 'ment', 'adverbe ' + c); chk(c not in vus, 'déjà vu ' + c)
for a, b in d['PREF']: chk(b[:2] == ('em' if nu(a)[0] in 'mbp' else 'en'), 'préfixe ' + b); chk(b not in vus, 'vu ' + b)
# dictée, vocabulaire, trace
D1, D2 = ' '.join(d['DICTEE_CM1']), ' '.join(d['DICTEE_CM2'])
for w in d['OBS_CM1']:
    for x in w.split(): chk(x in D1 and x in D2, 'observé ' + x)
for w in d['OBS_CM2']: chk(w in D2, 'CM2 ' + w)
chk(sorted(d['ORDRE']) == list(range(6)) and all(d['ORDRE'][i] != i for i in range(6)), 'ordre des sens')
chk(re.findall(r'\[([^\]]+)\]', d['TRACE']) == d['TROUS'], 'trous histoire')
# conjugaison
try:
    import sys; sys.path.insert(0, os.path.join(H, '..', '..', 'annee'))
    from conj import conj
    c = node("require('./commun').DECOUVRIR")
    for t, l in conj('découvrir').items(): chk([x.replace("\u2019", "'") for x in l] == c[t], f'découvrir {t} {l}')
    chk(conj('finir')['Présent'][5] == 'ils finissent' and conj('sortir')['Présent'][5] == 'ils sortent', 'finir, sortir')
except ImportError as e: print('verbecc absent', e)
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
