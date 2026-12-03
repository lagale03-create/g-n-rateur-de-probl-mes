# Vérification du vendredi 4 décembre (P2 S5) : calculs refaits en arithmétique exacte, mots contrôlés par programme.
# python3 src/p2s5/verif_vendredi.py
import json, subprocess, re, os
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s5')
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./vendredi');console.log(JSON.stringify(m._verif))"], cwd=H))
o = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./ortho')))"], cwd=H))
j = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./jeudi')._verif||null))"], cwd=H))
err = []; n = 0
def chk(c, msg):
    global n; n += 1
    if not c: err.append(msg)
def num(s):
    s = s.replace(' ', '').replace(' ', '').replace(' ', '').replace('€', '')
    tot = F(0)
    for t in s.split('+'):
        if '/' in t: a, b = t.split('/'); tot += F(int(a), int(b))
        else: tot += F(t.replace(',', '.'))
    return tot
def val(s):
    s = s.replace(' ', '').replace(' ', '').replace(' ', '').replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'moitiéde(.+)', r'(\1)/2', s); s = re.sub(r'doublede(.+)', r'2*(\1)', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
B1, B2 = d['B1'], d['B2']
for B, nm in ((B1, 'CM1'), (B2, 'CM2')):
    for a, b in B['ex1'] + B['ex2'] + B['ex3']: chk(num(a) == num(b), f'{nm} {a} = {b}')
# écriture à virgule : la réponse de l'ex. 1 doit être en écriture décimale minimale, ex. 2 une seule fraction
for B in (B1, B2):
    for a, b in B['ex1']: chk(',' in b and not b.endswith('0'), 'forme ' + b)
    for a, b in B['ex2']: chk(b.count('/') == 1 and '+' not in b, 'une fraction ' + b)
for e, v in B1['ex6'] + B2['ex5']:
    l, r = e.split('='); chk((num(l) == num(r)) == (v == 'vrai'), f'{e} {v}')
def chiffre(x, rang):  # rang : 1 dixièmes, 2 centièmes, 3 millièmes, -2 dizaines
    e, dd = x.split(',')
    return int(dd[rang - 1]) if rang > 0 else int(e[rang])
x = B1['ex4']; chk(chiffre(x['n'], 1) == x['dixiemes'] and chiffre(x['n'], 2) == x['centiemes'] and chiffre(x['n'], -2) == x['dizaines'] and chiffre(x['n2'], 1) == x['dixiemes2'], 'CM1 ex4')
x = B2['ex4']; chk(chiffre(x['n'], 1) == x['dixiemes'] and chiffre(x['n'], 2) == x['centiemes'] and chiffre(x['n'], 3) == x['millièmes'] and chiffre(x['n'], -2) == x['dizaines'], 'CM2 ex4')
chk(F('3.7') * 100 == x['c37'] and F('3.7') * 1000 == x['m37'] and F('0.08') * 1000 == x['m008'], 'CM2 ex4 conversions')
# monnaie CM1
eu = lambda s: (F(re.search(r'([\d,]+) €', s).group(1).replace(',', '.')) if '€' in s else F(0)) + (F(int(re.search(r'(\d+) centimes', s).group(1)), 100) if 'centimes' in s else 0)
for a, b in B1['ex5']: chk(eu(a) == eu(b), f'monnaie {a} = {b}')
# longueurs CM2
def m(s):
    t = F(0)
    for v, u in re.findall(r'([\d,]+) (mm|cm|m)\b', s): t += F(v.replace(',', '.')) / {'m': 1, 'cm': 100, 'mm': 1000}[u]
    return t
for a, b in B2['ex6']: chk(m(a) == m(b), f'longueur {a} = {b}')
# rappels, pour aller plus loin, barème
chk(3076 - 1489 == 1587, 'soustraction'); chk(24 * 217 == 5208, 'division')
chk(30 + F(5, 100) == F('30.05') and 40 + F(7, 1000) == F('40.007'), 'plus loin'); chk(F(1) / F(1, 1000) == 1000 and F(1, 10) / F(1, 1000) == 100, 'millièmes')
chk(len(B1['ex1']) + len(B1['ex2']) + len(B1['ex3']) + 4 + len(B1['ex5']) + len(B1['ex6']) == 26, 'barème CM1 26')
chk(len(B2['ex1']) + len(B2['ex2']) + len(B2['ex3']) + 7 + len(B2['ex5']) + len(B2['ex6']) == 28, 'barème CM2 28')
# nombres nouveaux (pas ceux de mardi)
md = json.loads(subprocess.check_output(['node', '-e', "const s=require('fs').readFileSync('mardi.js','utf8');console.log(JSON.stringify(s.match(/\\d+,\\d+/g)))"], cwd=H))
for B in (B1, B2):
    for a, b in B['ex1']: chk(b not in md, 'déjà vu mardi : ' + b)
# calcul mental du vendredi
for niv in ('CM1', 'CM2'):
    for it in json.load(open(os.path.join(G, 'cm2', f'proc_Vendredi_{niv}.json'))):
        q = it['q'].replace('…', it['r'].replace(' ', ''))
        if '=' in q: L, R = q.split('='); chk(val(L) == val(R), f'proc {niv} {it["q"]} {it["r"]}')
        else: chk(val(q) == val(it['r']), f'proc {niv} {it["q"]} {it["r"]}')
for niv, l in json.load(open(os.path.join(G, 'cm2', 'Vendredi.json'))).items():
    for it in l:
        q = it['q'].replace('…', it['r'].replace(' ', ''))
        L, R = q.split('='); chk(val(L) == val(R), f'tables {niv} {it["q"]} {it["r"]}')
# problème du jour : étapes et réponse
r = json.load(open(os.path.join(G, 'resume.json')))['Vendredi']
for niv, l in r.items():
    for p in l:
        last = None
        for e in p['etapes']:
            mm = re.search(r':\s*([\d,]+)\s*([+−×])\s*([\d,]+)\s*=\s*([\d,]+)', e)
            a, op, b, c = mm.groups(); a, b, c = (F(v.replace(',', '.')) for v in (a, b, c))
            chk({'+': a + b, '−': a - b, '×': a * b}[op] == c, f'problème {niv} {e}'); last = mm.group(4)
        chk(last in p['reponse'], f'réponse {niv}')
        # recalcul indépendant depuis l'énoncé : billet − (achats − réduction)
        en = re.sub(r'[\u00a0\u202f]', ' ', p['enonce'])
        billet = F(re.search(r'billet de (\d+) €', en).group(1))
        mots = {'un': 1, 'une': 1, 'deux': 2, 'trois': 3, 'quatre': 4, 'cinq': 5, 'six': 6}
        tot = F(0)
        for q, pr in re.findall(r'(\d+|un|une|deux|trois|quatre|cinq|six) [a-zé\-]+(?: [a-zé\-]+)? à ([\d,]+) €', en):
            tot += (int(q) if q.isdigit() else mots[q]) * F(pr.replace(',', '.'))
        red = re.search(r'réduction de ([\d,]+) €', en)
        if red: tot -= F(red.group(1).replace(',', '.'))
        chk(billet - tot == F(last.replace(',', '.')), f'énoncé {niv} : {billet} − {tot} ≠ {last}')
# orthographe
anciens = set(o['corpus']) | set(o['dixMots']) | set(o['cm2Plus']) | set(o['intrus'])
epreuve = {w.split(' ')[-1].replace("l'", '') for w, *_ in (j['EPREUVE'] if j and 'EPREUVE' in j else [])}
if not epreuve:
    s = open(os.path.join(H, 'jeudi.js')).read(); blk = s[s.index('const EPREUVE'):s.index('];', s.index('const EPREUVE'))]
    epreuve = {w.split(' ')[-1].replace("\\'", "'").split("'")[-1] for w in re.findall(r"\['((?:[^'\\]|\\.)+)'", blk)}
chk(len(epreuve) == 16, '16 mots de jeudi lus')
for g, w in d['NM']:
    chk(w not in anciens and w not in epreuve, 'déjà vu : ' + w)
    g = g.split(' ')[-1]; i = g.index('…'); lettre = w[i]; chk(w[:i] == g[:i] and lettre in 'mn', 'trou ' + w)
    chk((lettre == 'm') == (w[i + 1] in 'mbp'), 'règle m devant m, b, p : ' + w)
for w, son in d['ENT']:
    nu = w.split(' ')[-1]; chk(nu not in anciens and nu not in epreuve, 'déjà vu : ' + w)
    chk(nu.endswith('ent'), '-ent ' + w); chk(son == (not w.startswith(('ils', 'elles'))), 'classement ' + w)
for a, b, l in d['MUETTE']:
    nu = a.split(' ')[-1]; chk(nu not in anciens and nu not in epreuve, 'déjà vu : ' + a)
    bb = b.split(' ')[-1]; chk(nu.endswith(l) and bb.startswith(nu[:-1]) and nu[-1] in bb, 'muette ' + a)
for a, b in d['METIERS']: chk(b.split(' ')[1] == a.split(' ')[1] + 'e', 'féminin ' + a)
# dictée : les quatre phrases de la semaine et les mots observés
D2, D1 = ' '.join(d['DICTEE_CM2']), ' '.join(d['DICTEE_CM1'])
for w in ['grand paquebot', 'a quitté', 'port', 'passagers', 'sont montés', 'enfants', 'dorment', 'dans', 'chambre blanche', 'Maintenant', 'vont', 'vers', 'grands canots']:
    chk(w in D1 and w in D2, 'observé ' + w)
for w in ['torpille', 'a frappé', 'navire', 'ensemble']: chk(w in D2 and w not in D1, 'CM2 ' + w)
chk(len(d['DICTEE_CM1']) == 4 and len(d['DICTEE_CM2']) == 5, 'nombre de phrases')
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
