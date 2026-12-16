# Vérification du jeudi 17 décembre (P2 S7) : orthographe lexicale (tableau à coller), calcul mental, géométrie, problème du jour (jour 2),
# horaires et contenus « en attente de Pierre » contrôlés par programme.
# python3 src/p2s7/verif_jeudi.py
import json, subprocess, os, sys, re, math
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s7')
j = lambda e: json.loads(subprocess.check_output(['node', '-e', e], cwd=H))
d = j("console.log(JSON.stringify(require('./jeudi')._verif))")
day = j("console.log(JSON.stringify(require('./jeudi')))")
m = j("console.log(JSON.stringify(require('./mardi')._verif))")
o6 = j("console.log(JSON.stringify(require('../p2s6/ortho')))")
err = []; n = 0
def chk(c, msg):
    global n; n += 1
    if not c: err.append(msg)

# 1. Orthographe : le tableau à coller contient exactement les mots du texte et de la liste de mardi, chacun dans sa colonne
strip = lambda s: re.sub(r'\{[rb]:([^}]+)\}', r'\1', s)
nu = lambda x: re.sub(r"^(le |la |les |un |une |l'|ils |il )", '', x).split(' (')[0]
attendu = [(('en silence' if w == 'en (en silence)' else w), c) for w, c in m['MOTS_TEXTE'] + m['LISTE']]
ordre = d['ORDRE']
cases = [(strip(x), ordre[k]) for row in d['TABLEAU'] for k, x in enumerate(row) if x]
chk(sorted(cases) == sorted(attendu), 'tableau ≠ mots de mardi')
chk(len(cases) == len(set(cases)), 'mot en double dans le tableau')
for w, c in cases:
    x = nu(w).replace('en silence', 'en')
    if c == 'E': chk(re.search('em[mbp]', x) is not None, f'em sans m, b, p : {w}')
    if c == 'D': chk(re.match('e[nm]', x) is not None, f'début : {w}')
    if c == 'F': chk(re.search('(ent|ence|ense|ment)$', x) is not None and w not in d['MUETS'], f'fin : {w}')
    if c == 'M': chk(re.search('.en.', x) is not None and not re.match('e[nm]', x), f'milieu : {w}')
    if c == 'X': chk(w in ('un ennemi', 'une chienne', 'un examen', 'une femme', 'bien'), f'à part : {w}')
# aucun mot du texte de mardi oublié (en / em devant consonne ou en fin de mot)
rel = {nu(w) for w, c in m['MOTS_TEXTE']}
for w in re.findall(r"[a-zàâéèêëîïôûùç']+", m['TEXTE_EN'].lower()):
    w = w.split("'")[-1]
    if re.search('e[nm]([^aeiouyéèên]|$)', w): chk(w in rel or w == 'ent', f'mot du texte non relevé : {w}')
# codage couleur : rouge seulement sur m, b, p après em hors « à part » ; bleu seulement sur les -ent muets
for row in d['TABLEAU']:
    for k, x in enumerate(row):
        for r in re.findall(r'\{r:([^}]+)\}', x): chk(r in 'mbp' and ordre[k] != 'X', f'rouge : {x}')
        if '{b:' in x: chk(strip(x) in d['MUETS'] and x.endswith('{b:ent}'), f'bleu : {x}')
for w in d['MUETS']: chk(any(strip(x) == w and '{b:ent}' in x for row in d['TABLEAU'] for x in row), f'muet non codé : {w}')
# dix mots repris de la fiche 10, dans la fiche « On remarque »
fiche = json.dumps(day['fiches'][0], ensure_ascii=False)
chk(all(w in fiche for w in o6['dixMots'] + o6['cm2Plus']), 'dix mots')
chk(len(d['TROUS']) == len(d['REMARQUE']) == 5, 'on remarque')

# 2. Calcul mental : furets, flash, calculs du générateur
chk(d['FURET_CM1'] == [str(F(3 * i, 10)).replace('/10', '') if False else (f'{F(3*i,10)}' if F(3*i,10).denominator == 1 else f'{float(F(3*i,10)):g}'.replace('.', ',')) for i in range(13)], 'furet CM1')
chk(d['FURET_CM2'] == [(f'{F(9*i,10)}' if F(9*i,10).denominator == 1 else f'{float(F(9*i,10)):g}'.replace('.', ',')) for i in range(11)], 'furet CM2')
dec = lambda s: F(s.replace(',', '.').replace(' ', ''))
def val(s):
    s = s.replace(' ', '')
    if re.fullmatch(r'\d+/\d+', s): a, b = s.split('/'); return F(int(a), int(b))
    if 'dixièmes' in s: return F(int(s.replace('dixièmes', '')), 10)
    if '+' in s: return sum(val(x) for x in s.split('+'))
    return dec(s)
for niv, l in d['FLASH'].items():
    for a, b in l: chk(val(a) == dec(b), f'flash {niv} {a} = {b}')
for niv in ('CM1', 'CM2'):
    for x in json.load(open(os.path.join(G, 'cm2', f'proc_Jeudi_{niv}.json'))):
        q, r = x['q'].replace(' ', ' ').replace('1 000', '1000'), x['r'].replace(' ', '')
        mm = re.fullmatch(r'([\d,]+) ([×:]) (\d+) = …', q)
        if mm:
            a, op, b = dec(mm[1]), mm[2], int(mm[3]); chk((a * b if op == '×' else a / b) == dec(r), f'{niv} {q} {r}'); continue
        mm = re.fullmatch(r'(\d+) \+ … = (\d+)', q)
        if mm: chk(int(mm[1]) + int(r) == int(mm[2]), f'{niv} {q}'); continue
        mm = re.fullmatch(r'double de (\d+)', q)
        if mm: chk(2 * int(mm[1]) == int(r), f'{niv} {q}'); continue
        mm = re.fullmatch(r'(\d+) × … = (\d+)', q) or re.fullmatch(r'… × (\d+) = (\d+)', q)
        if mm: chk(int(mm[1]) * int(r) == int(mm[2]), f'{niv} {q}'); continue
        mm = re.fullmatch(r'(\d+) × (\d+) = …', q)
        if mm: chk(int(mm[1]) * int(mm[2]) == int(r), f'{niv} {q}'); continue
        mm = re.fullmatch(r'(\d+)/(\d+) = (0,0*)…', q)
        if mm: chk(F(int(mm[1]), int(mm[2])) == dec(mm[3] + r), f'{niv} {q}'); continue
        mm = re.fullmatch(r'(\d+)/(\d+) = …/(\d+)', q)
        if mm: chk(F(int(mm[1]), int(mm[2])) == F(int(r), int(mm[3])), f'{niv} {q}'); continue
        mm = re.fullmatch(r'([\d,]+) = (\d+)/…', q)
        if mm: chk(dec(mm[1]) == F(int(mm[2]), int(r)), f'{niv} {q}'); continue
        mm = re.fullmatch(r'([\d,]+) = …/(\d+)', q)
        if mm: chk(dec(mm[1]) == F(int(r), int(mm[2])), f'{niv} {q}'); continue
        mm = re.fullmatch(r'(\d+)/(\d+) = (\d+)/(\d+) \+ …/(\d+)', q)
        if mm: chk(F(int(mm[1]), int(mm[2])) == F(int(mm[3]), int(mm[4])) + F(int(r), int(mm[5])), f'{niv} {q}'); continue
        err.append(f'calcul non vérifié : {niv} {q}')

# 3. Géométrie : flash recalculé, corde 3-4-5, diagonale du rectangle
for f in d['FIG']['flash']: chk(f['perp'] == (abs(f['angle'] - 90) < 1e-9), f'flash {f["k"]}')
chk([f['k'] for f in d['FIG']['flash'] if f['perp']] == ['A', 'C', 'E'], 'flash perpendiculaires')
chk(d['FIG']['cotes'] == [3, 4, 5] and 3 ** 2 + 4 ** 2 == 5 ** 2 and d['FIG']['noeuds'] == 12 and d['FIG']['angle_droit'], 'corde à nœuds')
chk(math.isclose(d['DIAG'], math.hypot(d['RECT']['L'], d['RECT']['l'])) and d['DIAG'] == 5, 'diagonale')

# 4. Problème du jour, jour 2 : étapes recalculées (durées en minutes, euros en fractions exactes)
r = json.load(open(os.path.join(G, 'resume.json'), encoding='utf8'))
def hm(s):
    mm = re.fullmatch(r'(\d+) h(?: (\d+))?', s.strip()); return int(mm[1]) * 60 + int(mm[2] or 0)
def dur(s):
    s = s.strip(); mm = re.fullmatch(r'(?:(\d+) h)? ?(?:(\d+) min)?', s)
    if mm and (mm[1] or mm[2]): return int(mm[1] or 0) * 60 + int(mm[2] or 0)
    mm = re.fullmatch(r'(\d+) h (\d+)', s); return int(mm[1]) * 60 + int(mm[2])
for niv, ps in r['Jeudi'].items():
    for p in ps:
        for e in p['etapes']:
            calc, res = e.replace('\xa0', ' ').replace(' ', ' ').split(' : ', 1)[1].split(' = ')
            res = res.split(' (')[0]
            if '€' in res or re.fullmatch(r'[\d,]+', res.strip()):
                v = eval(re.sub(r'(\d+(?:,\d+)?)', lambda mm: f'F("{mm[1].replace(",", ".")}")', calc.replace('€', '').replace('×', '*').replace('−', '-').replace(':', '/')))
                chk(v == F(res.replace(' €', '').replace(',', '.')), f'Jeudi {niv} {e}')
            else:  # heures et durées ramenées en minutes depuis 0 h : a ± b = résultat
                def mn(x):
                    x = x.strip(); q = re.fullmatch(r'(\d+) h(?: (\d+))?', x)
                    if q: return int(q[1]) * 60 + int(q[2] or 0)
                    q = re.fullmatch(r'(\d+) min', x); return int(q[1])
                a, op, b = re.fullmatch(r'(.+?) ([+−]) (.+)', calc).groups()
                chk((mn(a) + mn(b) if op == '+' else mn(a) - mn(b)) == mn(res), f'Jeudi {niv} {e}')

# 5. Horaires et durées des phases
def t(x): h, mn = x.split('h'); return int(h) * 60 + int(mn or 0)
hs = [tuple(map(t, s['h'].split('-'))) for s in day['seances']]
for (a, b), (c, e) in zip(hs, hs[1:]):
    chk(c == b or (b, c) in ((t('10h15'), t('10h30')), (t('12h00'), t('13h30'))), f'horaires {b}-{c}')
chk(hs[0][0] == t('8h30') and hs[-1][1] == t('16h00'), 'début/fin')
for s in day['seances']:
    if s.get('phases'):
        tot = sum(int(p[1].split()[0]) for p in s['phases'])
        a, b = map(t, s['h'].split('-'))
        chk(tot == b - a, f"durée {s['dom']} {s['h']} : phases {tot} min ≠ {b - a} min")
# 6. Règles de Pierre : dictée réflexive et réécriture présentes, supports « en attente de Pierre », rien d'inventé ; pas de [ɔ̃] dicté
doms = [s['dom'] for s in day['seances']]
chk('Dictée réflexive' in doms and 'Réécriture' in doms, 'dictée réflexive / réécriture')
for s in day['seances']:
    if s['dom'] in ('Dictée réflexive', 'Réécriture'):
        chk('en attente de Pierre' in json.dumps(s, ensure_ascii=False), f'{s["dom"]} : en attente')
txt = json.dumps(day, ensure_ascii=False)
chk('Dicte : « Le lapin' not in txt, 'phrase [ɔ̃] dictée')
chk('undefined' not in txt and 'NaN' not in txt, 'undefined/NaN')
print(f'{n} contrôles, {len(err)} erreur(s)')
for e in err: print(' -', e)
sys.exit(1 if err else 0)
