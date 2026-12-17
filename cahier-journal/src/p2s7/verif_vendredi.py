# Vérification du vendredi 18 décembre (P2 S7). python3 src/p2s7/verif_vendredi.py
import json, subprocess, re, os
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', '..', 'gen', 'p2s7')
node = lambda e: json.loads(subprocess.check_output(['node', '-e', f'console.log(JSON.stringify({e}))'], cwd=H))
d = node("require('./vendredi')._verif"); V = node("require('./vendredi')"); o6 = node("require('../p2s6/ortho')")
S = V['seances']
corr = lambda dom: ' '.join(next(s for s in S if s['dom'] == dom).get('corrige', []))
err, n = [], 0
def chk(c, m):
    global n; n += 1
    if not c: err.append(m)
q = lambda s: F(s.replace(' ', '').replace(',', '.'))
dec = lambda x: (str(x.numerator // x.denominator) + (',' + str(F(x - x.numerator // x.denominator).numerator * (10 ** 3 // F(x - x.numerator // x.denominator).denominator)).zfill(3).rstrip('0') if x.denominator != 1 else '')) if (10 ** 3) % x.denominator == 0 else None
mc = corr('Mathématiques')
# ---- bandes et droites (figures) ----
fig = d['FIG']
for b, (nom, k, nn) in zip(fig['bandes'], d['BANDES']):
    chk(b['colorie'] == k and b['parts'] == nn and k <= b['parts'] * b['unites'], 'bande ' + nom)
    chk(f'{nom} = {k}/{nn}' in mc, 'corrigé bande ' + nom)
chk([b['colorie'] / b['parts'] for b in fig['bandes']] == [0.75, 5 / 6, 0.7, 1.25], 'bandes valeurs')
f1, f2 = fig['frac_cm1'], fig['frac_cm2']
chk(F(f1['A'], 4) == F(3, 4) and F(f1['B'], 4) == F(7, 4) and 'A = 3/4 ; B = 7/4' in mc, 'droite frac CM1')
chk(F(f2['A'], 3) == F(2, 3) and F(f2['B'], 3) == F(7, 3) and 'A = 2/3 ; B = 7/3' in mc, 'droite frac CM2')
chk(F(6, 4) * 4 == 6 and F(5, 3) * 3 == 5, 'placer C')
c1, c2 = fig['dec_cm1'], fig['dec_cm2']
K, L = 8 + F(c1['K'], 10), 8 + F(c1['L'], 10); M, N = q('5,2') + F(c2['M'], 100), q('5,2') + F(c2['N'], 100)
chk(f'K = {dec(K)} ; L = {dec(L)}' in mc and dec(K) == '8,3' and dec(L) == '8,7', 'droite dec CM1')
chk(f'M = {dec(M)} ; N = {dec(N)}' in mc and dec(M) == '5,24' and dec(N) == '5,29', 'droite dec CM2')
chk((q('8,5') - 8) * 10 == 5 and (q('8,1') - 8) * 10 == 1, 'placer CM1')
chk((q('5,27') - q('5,2')) * 100 == 7 and q('5,21') < q('5,215') < q('5,22') and q('5,21') < q('5,213') < q('5,22'), 'placer CM2')
# ---- CM1 ----
B1, B2 = d['B1'], d['B2']
for a, b in B1['ex3']:
    s = '<' if F(a, b) < 1 else '>' if F(a, b) > 1 else '='; chk(f'{a}/{b} {s} 1' in mc, f'comparer à 1 {a}/{b}')
for B in (B1, B2):
    for a, b in B['ex4']: chk(f'{a}/{b} = {dec(F(a, b))}' in mc, f'fraction décimale {a}/{b}')
chk('6,4 = 6 + 4/10' in mc and '12,35 = 12 + 3/10 + 5/100' in mc and '0,08 = 8/100' in mc, 'décomposer CM1')
chk(q('6,4') == 6 + F(4, 10) and q('12,35') == 12 + F(3, 10) + F(5, 100) and q('0,08') == F(8, 100), 'décomposer CM1 exact')
for B in (B1, B2):
    for a, b in B['ex6']:
        s = '<' if q(a) < q(b) else '>' if q(a) > q(b) else '='; chk(f'{a} {s} {b}' in mc, f'comparer {a} {b}')
chk(' < '.join(sorted(B1['ex7'], key=q)) in mc, 'ranger CM1'); chk(' > '.join(sorted(B2['ex7'], key=q, reverse=True)) in mc, 'ranger CM2')
for s in B1['ex8']: e = int(q(s)); chk(f'{e} < {s} < {e + 1}' in mc and q(s) != e, 'encadrer ' + s)
for s in B2['ex8']: t = F(int(q(s) * 10), 10); chk(f'{dec(t)} < {s} < {dec(t + F(1, 10))}' in mc, 'dixième ' + s)
chk('0 < 0,947 < 1' not in mc and '0,9 < 0,947 < 1' in mc, 'encadrement 0,947 → 1')
# ---- CM2 ----
for a, b in B2['ex3']: chk(f'{a}/{b} = {a // b} + {a % b}/{b}' in mc and F(a, b) == a // b + F(a % b, b), f'entier + fraction {a}/{b}')
for e, x in B2['ex5']['ecrire']:
    v = sum(F(t.split('/')[0]) / (int(t.split('/')[1]) if '/' in t else 1) for t in e.split(' + ')); chk(v == F(x, 1000) and f'{e} = {dec(v)}' in mc, 'écrire ' + e)
chk('7,253 = 7 + 2/10 + 5/100 + 3/1000' in mc and q('7,253') == 7 + F(2, 10) + F(5, 100) + F(3, 1000), 'décomposer CM2')
for a, b, c in B2['ex9']: chk(q(a) < q(c) < q(b), 'intercaler')
chk(q('3 × 0,5'.split(' × ')[0]) * q('0,5') == q(d['RAPPEL']['cm1'][1]) and q('0,25') + q('0,75') == q(d['RAPPEL']['cm2'][1]), 'rappels')
chk(d['TOT1'] == sum(x[1] for x in d['ITEMS1']) == 3 + 3 + 3 + 4 + 3 + 4 + 1 + 3 + 4 == 28, 'barème CM1')
chk(d['TOT2'] == sum(x[1] for x in d['ITEMS2']) == 4 + 3 + 3 + 4 + 3 + 4 + 1 + 3 + 2 + 4 == 31, 'barème CM2')
chk(len(B1['ex3']) == 3 and len(B1['ex4']) == 4 and len(B1['ex5']) == 3 and len(B1['ex6']) == 4 and len(B1['ex8']) == 3, 'nb items CM1')
chk(len(B2['ex3']) == 3 and len(B2['ex4']) == 4 and len(B2['ex6']) == 4 and len(B2['ex8']) == 3 and len(B2['ex9']) == 2, 'nb items CM2')
allm = json.dumps([B1, B2], ensure_ascii=False)
chk(not re.search(r'\b(m|cm|kg|g|km|€)\b', allm), 'aucun item « décimal et unité de mesure »')
# nombres nouveaux par rapport au bilan du 11 décembre
p6 = open(os.path.join(H, '..', 'p2s6', 'vendredi.js')).read()
for B in (B1, B2):
    for a, b in B['ex6']: chk(f"['{a}', '{b}']" not in p6, 'déjà le 11 décembre ' + a)
# ---- calcul mental ----
def val(s):
    s = s.replace(' ', '').replace('\u202f', '').replace('\xa0', '').replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'moitiéde(.+)', r'(\1)/2', s); s = re.sub(r'doublede(.+)', r'2*(\1)', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
its = [i for nv in ('CM1', 'CM2') for i in json.load(open(f'{G}/cm2/proc_Vendredi_{nv}.json'))] + [i for l in json.load(open(f'{G}/cm2/Vendredi.json')).values() for i in l]
for it in its:
    x = it['q'].replace('…', it['r'].replace(' ', ''))
    chk(val(x.split('=')[0]) == val(x.split('=')[1]) if '=' in x else val(x) == val(it['r']), 'calcul ' + it['q'])
# ---- problème du jour (évaluation) : chaque étape recalculée ----
res = json.load(open(f'{G}/resume.json'))['Vendredi']
for k, l in res.items():
    for p in l:
        for e in p['etapes']:
            m = re.search(r':\s*([\d,]+)\s*([+−×:])\s*([\d,]+)\s*=\s*([\d,]+)', e)
            a, op, b, c = q(m.group(1)), m.group(2), q(m.group(3)), q(m.group(4))
            chk({'+': a + b, '−': a - b, '×': a * b, ':': a / b if b else None}[op] == c, f'problème {k} : {e}')
        last = re.search(r'=\s*([\d,]+)\s*€', p['etapes'][-1]).group(1); chk(last in p['reponse'], f'réponse {k}')
        for par in p['parasites']: chk(par in p['enonce'], 'parasite dans l\'énoncé')
# ---- dictées et orthographe ----
P = node("require('./commun').PHRASES")
chk(d['DICTEE_CM1'] == [P['Lundi'], P['Mardi'], d['AJOUT_CM1']] and d['DICTEE_CM2'] == d['DICTEE_CM1'] + [d['AJOUT_CM2']], 'phrases de la dictée bilan')
chk(P['Jeudi'] not in ' '.join(d['DICTEE_CM2']) and P['Vendredi'] not in ' '.join(d['DICTEE_CM2']), 'phrases non dictées exclues')
texte = ' '.join(d['DICTEE_CM2'])
for w in d['OBS_CM1'] + d['OBS_CM2']: chk(w.split(' (')[0] in texte, 'observé absent : ' + w)
for w in d['OBS_CM1'] + d['OBS_CM2']:
    if re.search(r'[oO][nm](?![e])', w.split(' (')[0]) and 'accord' not in w: chk(w in ('sont partis',), 'item [ɔ̃] évalué : ' + w)
for r in d['REPERE']:
    for g in r['co'] + r['cc']: chk(g in r['phrase'], 'repérage ' + g)
dct = corr('Dictée bilan')
chk('COD' not in dct and 'COI' not in dct and 'de temps' not in dct and 'de lieu' not in dct and 'de manière' not in dct, 'pas de sous-catégories')
en = ['Pendant', 'vent', 'emporte', 'lentement', 'entraîne', 'rentrent']  # courant : [ɑ̃] écrit an (mot des dix mots)
for w in en: chk(w in texte and re.search(r'e[nm]', w), 'mot en/em ' + w)
for w in ['Pendant', 'vent', 'dehors', 'courant', 'lentement']: chk(w.lower() in [x.split(' ')[-1].lower() for x in o6['dixMots'] + o6['cm2Plus']], 'mot des dix mots ' + w)
oc = corr('Orthographe')
for w in o6['dixMots'] + o6['cm2Plus']: chk(w in oc, 'dix mots ' + w)
chk('[ɔ̃]' not in ' '.join(next(s for s in S if s['dom'] == 'Orthographe')['corrige']), 'pas de [ɔ̃] dans la dictée des mots')
fa = next(f for f in V['fiches'] if f['dom'] == 'Orthographe')
chk([x.replace('……', 'e?') for x in fa['b'][1]['x']] and len(fa['b'][1]['x']) == 6, 'fiche aménagée six mots')
for t, w in zip(fa['b'][1]['x'], o6['dixMots'][:6]):
    nu = w.split(' ')[-1]; a, b = t.split(' ')[-1].split('……'); chk(nu.startswith(a) and nu.endswith(b) and nu[len(a):len(nu) - len(b)] in ('en', 'em'), 'trou ' + t)
fd = next(f for f in V['fiches'] if f['dom'] == 'Dictée bilan')['b'][1]['x']
for t, ph in zip(fd, d['DICTEE_CM1']):
    pat = '^' + ''.join('.*?' if c == '…' else re.escape(c) for c in t.split('. ', 1)[1].replace(' .', '.')).replace('(?:.*?)+', '.*?') + '$'
    chk(re.match(pat, ph) is not None, 'étayage ' + t)
# ---- horaires et durées ----
mn = lambda h: int(h.split('h')[0]) * 60 + int(h.split('h')[1] or 0)
prev = None
for s in S:
    a, b = s['h'].split('-'); chk(mn(a) < mn(b), 'horaire ' + s['h'])
    if prev and not (prev == '10h15' and a == '10h30') and not (prev == '12h00' and a == '13h30'): chk(prev == a, f'trou ou chevauchement {prev} → {a}')
    prev = b
    if 'phases' in s: chk(sum(int(p[1].split()[0]) for p in s['phases']) == mn(b) - mn(a), f"durées {s['dom']} {s['h']}")
chk(S[0]['h'].startswith('8h30') and S[-1]['h'].endswith('16h00'), 'journée 8h30-16h00')
# ---- règles de Pierre ----
for dom in ('Dictée réflexive', 'Réécriture (transposition)'):
    chk('en attente de Pierre' in json.dumps(next(s for s in S if s['dom'] == dom), ensure_ascii=False), 'en attente : ' + dom)
lec = json.dumps(next(s for s in S if s['dom'] == 'Lecture'), ensure_ascii=False)
chk('temps 3' in lec and 'Qui est le vilain petit canard' in lec and '26 à la fin' in lec and '4 janvier' in lec, 'lecture conforme au bilan')
chk('Géographie' in [s['dom'] for s in S] and 'Histoire' not in [s['dom'] for s in S], 'géographie oui, Napoléon non')
chk('undefined' not in json.dumps(V, ensure_ascii=False) and 'NaN' not in json.dumps(V, ensure_ascii=False), 'pas de undefined')
print(f'{n} contrôles, {len(err)} erreur(s)'); [print(' -', e) for e in err]
