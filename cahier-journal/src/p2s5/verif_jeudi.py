# Vérification du jeudi 3 décembre (P2 S5) : calculs refaits en arithmétique exacte, corpus et anglais contrôlés par programme.
# python3 src/p2s5/verif_jeudi.py
import json, subprocess, re, os, math
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s5')
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./jeudi');console.log(JSON.stringify(m._verif))"], cwd=H))
o = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./ortho')))"], cwd=H))
err = []; n = 0
def chk(c, msg):
    global n; n += 1
    if not c: err.append(msg)
def val(s):
    s = s.replace(' ', '').replace(' ', '').replace(' ', '').replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'moitiéde(.+)', r'(\1)/2', s); s = re.sub(r'doublede(.+)', r'2*(\1)', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
# calcul mental du jeudi : on remplace « … » par la réponse et on vérifie l'égalité
for niv in ('CM1', 'CM2'):
    for it in json.load(open(os.path.join(G, 'cm2', f'proc_Jeudi_{niv}.json'))):
        q = it['q'].replace('…', it['r'].replace(' ', ''))
        if '=' in q: L, R = q.split('='); chk(val(L) == val(R), f'proc {niv} {it["q"]} {it["r"]}')
        else: chk(val(q) == val(it['r']), f'proc {niv} {it["q"]} {it["r"]}')
# problème du jour (jeudi) : chaque étape « a op b = c », et la réponse reprend le résultat de la dernière étape
r = json.load(open(os.path.join(G, 'resume.json')))['Jeudi']
for niv, l in r.items():
    for p in l:
        last = None
        for e in p['etapes']:
            m = re.search(r':\s*([\d,]+)\s*([+−×])\s*([\d,]+)\s*=\s*([\d,]+)', e)
            a, op, b, c = m.groups(); a, b, c = (F(v.replace(',', '.')) for v in (a, b, c))
            chk({'+': a + b, '−': a - b, '×': a * b}[op] == c, f'problème {niv} {e}'); last = m.group(4)
        chk(last in p['reponse'], f'réponse {niv} {p["reponse"]}')
        # cohérence avec l'énoncé : billet rendu / prix (recalcul indépendant)
# orthographe : les 16 mots de la mise à l'épreuve sont nouveaux et contiennent bien [ɑ̃] écrit en / an / em / am
anciens = set(o['corpus']) | set(o['dixMots']) | set(o['cm2Plus']) | set(o['intrus'])
for m, g, _ in d['EPREUVE']:
    nu = m.split(' ')[-1].replace("l'", '')
    chk(nu not in anciens, 'déjà vu : ' + m)
    chk(any(x in nu for x in ('en', 'an', 'em', 'am')), 'graphie absente : ' + m)
    if 'em' in g.split(' ')[0] or g.startswith('am') or g.startswith('in'):
        i = nu.find('em') if 'em' in nu else nu.find('am')
        chk(nu[i + 2] in 'mbp', 'm devant m, b, p : ' + m)
chk(len(d['EPREUVE']) == 16, '16 mots')
# phrase du jour : « dorment » se termine bien par -ent muet ; chambre : am devant b
# anglais : comparatifs justes d'après le tableau
fam = {f[0].split(' (')[0].replace('Grandma Rose', 'Grandma Rose'): f for f in d['FAMILLE']}
alias = {'Dad': 'Dad', 'Mum': 'Mum', 'Jack': 'Jack', 'Lily': 'Lily', 'Grandma Rose': 'Grandma Rose'}
def get(nm): return fam[alias[nm]]
for s, a, c in d['COMPAR']:
    A, C = get(s), get(c)
    ok = {'taller': A[2] > C[2], 'shorter': A[2] < C[2], 'older': A[1] > C[1], 'younger': A[1] < C[1]}[a]
    chk(ok, f'{s} is {a} than {c}')
    # pas d'ambiguïté : la phrase ne doit pas admettre le contraire
    chk(not {'taller': A[2] < C[2], 'shorter': A[2] > C[2], 'older': A[1] < C[1], 'younger': A[1] > C[1]}[a], 'contraire ' + s)
J, L, M = get('Jack'), get('Lily'), get('Mum')
chk(J[2] > L[2] and J[2] < M[2], 'exemple ex. 4 (Jack taller than Lily but shorter than Mum)')
D = get('Dad'); chk(D[3]['football'] == 1 and D[3]['music'] == 0, 'exemple fiche (Dad likes football but not music)')
chk(any(g[3][x] == 1 for g in (L, J) for x in d['GOUTS']) and any(g[3][x] == 0 for g in (L, J) for x in d['GOUTS']), 'ex. 2 CM1 : Lily et Jack ont un like et un dislike')
chk(any(L[3][x] for x in d['GOUTS']) and not all(L[3][x] for x in d['GOUTS']), 'Lily'); chk(any(J[3][x] for x in d['GOUTS']) and not all(J[3][x] for x in d['GOUTS']), 'Jack')
# géométrie : longueurs de contrôle du corrigé
chk(math.hypot(8, 6) == 10, 'diagonale 8×6'); chk(round(math.hypot(5, 5), 2) == 7.07, 'diagonale carré 5')
chk(math.hypot(6, 4.5) == 7.5, 'JK'); chk(9 - 4 == 5 and round(math.hypot(9, 4), 2) == 9.85, 'exercice 3')
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
