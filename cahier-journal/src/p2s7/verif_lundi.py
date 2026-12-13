# Vérification du lundi 14 décembre (P2 S7) : calculs refaits en arithmétique exacte, mots et conjugaisons contrôlés par programme.
# python3 src/p2s7/verif_lundi.py
import json, subprocess, re, os, sys
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s7')
sys.path.insert(0, os.path.join(H, '..', '..', 'annee'))
from conj import conj
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./lundi');console.log(JSON.stringify(m._verif))"], cwd=H))
txt = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./lundi')))"], cwd=H))
o = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./ortho')))"], cwd=H))
o6 = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('../p2s6/ortho')))"], cwd=H))
c = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./commun')))"], cwd=H))
err = []; n = 0
def chk(cond, msg):
    global n; n += 1
    if not cond: err.append(msg)
def val(s):
    s = s.replace(' ', '').replace(' ', '').replace(' ', '').replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'moitiéde(.+)', r'(\1)/2', s); s = re.sub(r'doublede(.+)', r'2*(\1)', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
# --- mesures, lecture indépendante (en fractions de m et de kg)
def mesure(s, grand, pet, k):
    s = s.replace(' ', ' ')
    m = re.fullmatch(rf'(\d+) {grand} (\d+) {pet}', s)
    if m: return F(int(m[1])) + F(int(m[2]), k)
    m = re.fullmatch(rf'([\d,]+) {grand}', s)
    if m: return F(m[1].replace(',', '.'))
    m = re.fullmatch(rf'([\d ]+) {pet}', s)
    return F(int(m[1].replace(' ', '')), k)
L = [mesure(x[1], 'm', 'cm', 100) for x in d['GUIRL']]; M = [mesure(x[1], 'kg', 'g', 1000) for x in d['COLIS']]
chk([x * 100 for x in L] == d['cmVals'], 'longueurs en cm'); chk([x * 1000 for x in M] == d['gVals'], 'masses en g')
chk([x[0] for x, l in zip(d['GUIRL'], L) if l >= F(140, 100)] == d['PORTE_OK'], 'porte')
chk([x[0] for x, m in zip(d['COLIS'], M) if m > F(12, 10)] == d['CHER'], 'colis plus chers (strict)')
S = txt['seances']; maths = next(s for s in S if s['dom'] == 'Mathématiques'); mc = ' '.join(maths['corrige'])
def rang(l, vals):
    z = sorted(zip(l, vals), key=lambda t: t[1]); out = []
    for i, (x, v) in enumerate(z):
        t = f'{x[0]} ({x[1]})'
        if i and v == z[i - 1][1]: out[-1] += f' = {t}'
        else: out.append(t)
    return ' < '.join(out)
chk(rang(d['GUIRL'], L) in mc, 'rangement guirlandes'); chk(rang(d['COLIS'], M) in mc, 'rangement colis')
for nom, a, b, cc in re.findall(r'(\w+) ([\d,]+) m = (\d+ m(?: \d+ cm)?) = (\d+) cm', mc):
    mm = re.fullmatch(r'(\d+) m(?: (\d+) cm)?', b); chk(F(a.replace(',', '.')) * 100 == int(mm[1]) * 100 + int(mm[2] or 0) == int(cc), f'trois écritures {nom}')
chk(len(re.findall(r'\w+ [\d,]+ m = \d+ m', mc)) == 8, 'huit lignes d\'écritures')
chk(F('1.05') != F('1.5') and F('1.25') > F('1.025') and F('2.50') > F('2.05'), 'questions du jour')
chk(sum(1 for i in range(8) for j in range(i) if L[i] == L[j]) == 1 and sum(1 for i in range(8) for j in range(i) if M[i] == M[j]) == 2, 'égalités attendues')
chk(not any(m > F(12, 10) for m in M if m <= F(12, 10)) and M[6] > F(12, 10), 'pour aller plus loin CM2')
# rappel : évaluation du vendredi 11 décembre (centre équestre), recalculée en minutes
def mins(s): h, m = (s.split(' h ') + ['0'])[:2] if ' h ' in s else (s.replace(' h', ''), '0'); return int(h) * 60 + int(m or 0)
chk(mins('11 h 15') + 15 + 30 == mins('12 h'), 'équestre ★'); chk(mins('11 h') + 75 + 55 + 30 == mins('13 h 40'), 'équestre ★★')
chk(mins('16 h 35') - (mins('12 h 55') + 45 + 65 + 45) == 65, 'équestre ★★★')
r6 = json.load(open(os.path.join(G, '..', 'p2s6', 'resume.json')))['Vendredi']
chk([p['reponse'].replace(' ', ' ') for k in '123' for p in r6[k]] == ['Tout se termine à 12 h.', 'Tout se termine à 13 h 40.', 'Il reste 1 h 05 entre la fin et 16 h 35.'], 'réponses du générateur (vendredi 11)')
# --- calcul réfléchi
chk(F('1.25') * 10 == F('12.50') and F(45, 100) == F('0.45') and F('8.50') / 10 == F('0.85') and F(240, 1000) == F('0.24'), 'problème et pour aller plus loin')
for niv in ('CM1', 'CM2'):
    for it in json.load(open(os.path.join(G, 'cm2', f'proc_Lundi_{niv}.json'))):
        q = it['q'].replace('…', it['r'].replace(' ', ''))
        if q.startswith(('moitié', 'double')): chk(val(q) == val(it['r']), f'proc {niv} {it["q"]}'); continue
        if '0,0' in it['q'] and it['q'].endswith('…'): q = it['q'].replace('…', it['r'])
        Lh, R = q.split('='); chk(val(Lh) == val(R), f'proc {niv} {it["q"]} {it["r"]}')
# --- problème du jour (lundi) : monnaie rendue recalculée
r = json.load(open(os.path.join(G, 'resume.json')))['Lundi']
for k, l in r.items():
    for p in l:
        for e in p['etapes']:
            mm = re.search(r':\s*([\d,]+)\s*([+−×])\s*([\d,]+)\s*=\s*([\d,]+)', e)
            a, op, b, cc = (F(x.replace(',', '.')) if i != 1 else x for i, x in enumerate(mm.groups()))
            chk({'+': a + b, '−': a - b, '×': a * b}[op] == cc, f'pdj {k} {e}')
        chk(mm.group(4) in p['reponse'], f'pdj réponse {k}')
# --- orthographe
corpus, intrus = o['corpus'], o['intrus']
chk(len(corpus) == 51 and len(intrus) == 6 and len(set(d['ETIQ'])) == 57 and len(d['ETIQ']) == 57 and set(d['ETIQ']) == set(corpus) | set(intrus), '57 étiquettes distinctes')
chk(set(d['OM']) | set(d['ON']) == set(corpus) and not set(d['OM']) & set(d['ON']), 'chaque mot classé on / om')
for w in d['OM']: chk(re.search(r'om[bp]', w) or w.endswith('om'), 'om devant b, p ou final : ' + w)
for w in d['ON']: chk('on' in w and 'om' not in w, 'on : ' + w)
for w in corpus: chk(not re.search(r'o[nm][nm]|on[aeiouyé]', w.replace('onn', '#')), 'pas de [ɔn] dans le corpus : ' + w)
for w in intrus: chk(re.search(r'o[nm][nmeé]|onsieur', w), 'intrus : ' + w)
chk(set(d['FIN']) | set(d['MUET']) | set(d['DANS']) == set(corpus) and not (set(d['FIN']) & set(d['MUET'])) and not (set(d['FIN']) & set(d['DANS'])) and not (set(d['MUET']) & set(d['DANS'])), 'positions')
for w in o['dixMots'] + o['cm2Plus']: chk(w.split(' ')[-1].split("'")[-1] not in intrus, 'dix mots : ' + w)
for w in d['REMEMO']: chk(w in o6['dixMots'], 'remémoration : ' + w)
ortho = next(s for s in S if s['dom'] == 'Orthographe')
chk(f"om ({len(d['OM'])} mots)" in ortho['corrige'][0] and f"on ({len(d['ON'])} mots)" in ortho['corrige'][1], 'effectifs')
# --- conjugaison (verbecc)
for inf, je, il, col in d['VERBES']:
    pr = conj(inf)['Présent']; chk(pr[0] == je and pr[2] == il, f'présent {inf} : {pr[0]}, {pr[2]}')
    fin = {'e': ('e', 'es', 'e'), 'd': ('ds', 'ds', 'd'), 't': ('s', 's', 't')}[col]
    chk(all(pr[i].endswith(fin[i]) for i in range(3)), f'colonne {inf}')
pers = {'Nous': 3}
for a, inf, fin, rp in d['CONJ_EX2']:
    i = 3 if a == 'Nous' else (5 if re.match(r'^(Les|Des)\b', a) else 2)
    chk(conj(inf)['Présent'][i].split(' ', 1)[1] == rp, f'ex2 {a} {inf}')
for inf, nous, ils in d['CONJ_EX3']: pr = conj(inf)['Présent']; chk(pr[3] == nous and pr[5] == ils, f'ex3 {inf}')
for t in ('Présent', 'Imparfait', 'Futur', 'Passé simple'): chk(c['PARAITRE'][t] == conj('paraître')[t], f'paraître {t}')
chk([f.replace("j'", 'je ') for f in c['PARAITRE']['Passé composé']] == [f.replace("j'", 'je ') for f in conj('paraître')['Passé composé']], 'paraître passé composé')
chk(conj('paraître')['Présent'][5] == 'ils paraissent', 'dictée : paraissent')
# --- sciences : trois catégories présentes
chk({x[1] for x in d['OBJETS']} == {'transparent', 'translucide', 'opaque'} and len(d['OBJETS']) == 9, 'objets')
# --- pas de « undefined » ni de NaN dans le contenu
js = json.dumps(txt, ensure_ascii=False); chk('undefined' not in js and 'NaN' not in js, 'undefined / NaN')
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
