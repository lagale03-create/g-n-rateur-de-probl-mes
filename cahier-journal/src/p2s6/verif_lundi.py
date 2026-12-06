# Vérification du lundi 7 décembre (P2 S6) : calculs refaits en arithmétique exacte, mots et conjugaisons contrôlés par programme.
# python3 src/p2s6/verif_lundi.py
import json, subprocess, re, os, sys
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s6')
sys.path.insert(0, os.path.join(H, '..', '..', 'annee'))
from conj import conj
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./lundi');console.log(JSON.stringify(m._verif))"], cwd=H))
txt = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./lundi')))"], cwd=H))
o = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./ortho')))"], cwd=H))
o5 = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('../p2s5/ortho')))"], cwd=H))
err = []; n = 0
def chk(c, msg):
    global n; n += 1
    if not c: err.append(msg)
dec = lambda s: F(s.replace(',', '.'))
def val(s):
    s = s.replace(' ', '').replace(' ', '').replace(' ', '').replace(',', '.').replace('×', '*').replace(':', '/')
    s = re.sub(r'moitiéde(.+)', r'(\1)/2', s); s = re.sub(r'doublede(.+)', r'2*(\1)', s)
    return eval(re.sub(r'(\d+(?:\.\d+)?)', r'F("\1")', s))
# --- concours de saut : classement indépendant, ex aequo, preuves en cm
S = txt['seances']; maths = next(s for s in S if s['dom'] == 'Mathématiques')
for niv in ('CM1', 'CM2'):
    l = sorted(d['SAUTS'][niv], key=lambda x: -dec(x[1]))
    attendu = []
    for i, (nom, v) in enumerate(l):
        if i and dec(v) == dec(l[i - 1][1]): attendu[-1] += f' = {nom} {v} m'
        else: attendu.append(f'{nom} {v} m')
    ligne = next(c for c in maths['corrige'] if c.startswith(niv))
    chk(' ; '.join(f'{i + 1}. {x}' for i, x in enumerate(attendu)) in ligne, f'classement {niv}')
    chk(len({x[0] for x in d['SAUTS'][niv]}) == len(d['SAUTS'][niv]), f'noms distincts {niv}')
    # pièges présents : un nombre plus long mais plus petit
    chk(any(len(a[1]) > len(b[1]) and dec(a[1]) < dec(b[1]) for a in d['SAUTS'][niv] for b in d['SAUTS'][niv]), f'piège longueur {niv}')
chk(sum(1 for a in d['SAUTS']['CM2'] for b in d['SAUTS']['CM2'] if a < b and dec(a[1]) == dec(b[1])) == 1, 'un seul ex aequo CM2')
chk(sum(1 for a in d['SAUTS']['CM1'] for b in d['SAUTS']['CM1'] if a < b and dec(a[1]) == dec(b[1])) == 0, 'pas d\'ex aequo CM1')
cm = next(c for c in maths['corrige'] if c.startswith('Preuves'))
for v, c in re.findall(r'([\d,]+) m = ([\d,]+) cm', cm): chk(dec(v) * 100 == dec(c), f'cm {v}')
chk(F('3.5') > F('3.45') and F('3.4') < F('3.42') < F('3.45') and F('3.4') < F('3.401') < F('3.405'), 'question du jour et pour aller plus loin')
J = dict(d['SAUTS']['CM2']); chk(dec(J['Noé']) < dec(J['Sami']) < dec(J['Léo']), 'question 3 CM2')
J1 = dict(d['SAUTS']['CM1']); chk(dec(J1['Tom']) > dec(J1['Lina']), 'question 3 CM1')
# rappel : évaluation du 4 décembre (au zoo), recalculée
chk(50 - (3 + 10) == 37, 'zoo ★'); chk(20 - (2 * F('2.30') + F('12.50')) == F('2.90'), 'zoo ★★')
chk(20 - (4 * F('1.30') + F('7.15') - F('3.50')) == F('11.15'), 'zoo ★★★')
r5 = json.load(open(os.path.join(G, '..', 'p2s5', 'resume.json')))['Vendredi']
chk([p['reponse'].replace('\u00a0', ' ') for k in '123' for p in r5[k]] == ["On doit rendre 37 € à Léa.", "On doit rendre 2,90 € à Léa.", "On doit rendre 11,15 € à Léa."], 'réponses zoo du générateur')
# --- calcul réfléchi
chk(F(1, 2) == F('0.5') == F(5, 10) and F(1, 4) == F('0.25') == F(25, 100), '1/2 et 1/4')
chk(F(1, 4) < F('0.405') < F('0.45') < F('0.5'), 'rangement CM2')
chk(F(3, 4) == F('0.75') and F(1, 5) == F('0.2') and F(1, 8) == F('0.125'), 'pour aller plus loin')
for niv in ('CM1', 'CM2'):
    for it in json.load(open(os.path.join(G, 'cm2', f'proc_Lundi_{niv}.json'))):
        q = it['q'].replace('…', it['r'].replace(' ', ''))
        if q.startswith('moitié'): chk(val(q) == val(it['r']), f'proc {niv} {it["q"]}'); continue
        L, R = q.split('='); chk(val(L) == val(R), f'proc {niv} {it["q"]} {it["r"]}')
# --- problème du jour (lundi) : durées recalculées en minutes
def mins(s):
    s = re.sub(r'[  ]', ' ', s).strip()
    m = re.fullmatch(r'(?:(\d+) h)?\s*(?:(\d+)(?: ?min)?)?', s); h, mi = m.groups(); return int(h or 0) * 60 + int(mi or 0)
r = json.load(open(os.path.join(G, 'resume.json')))['Lundi']
for k, l in r.items():
    for p in l:
        for e in p['etapes']:
            mm = re.search(r':\s*(.+?)\s*([+−])\s*(.+?)\s*=\s*(.+?)\s*\(', e)
            a, op, b, c = mm.groups(); A, B, C = mins(a), mins(b), mins(c)
            chk((A + B if op == '+' else A - B) == C, f'pdj {k} {e}')
        chk(c in p['reponse'], f'pdj réponse {k}')
# --- orthographe
corpus, intrus = o['corpus'], o['intrus']
chk(len(corpus) == 40 and len(intrus) == 6 and len(set(d['ETIQ'])) == 46 and len(d['ETIQ']) == 46, '46 étiquettes distinctes')
chk(set(d['EM']) | set(d['EN']) == set(corpus), 'chaque mot classé en / em')
for w in d['EM']: chk(re.search(r'em[mbp]', w), 'em devant m, b, p : ' + w)
for w in corpus:
    if w not in d['EM']: chk('em' not in w or not re.search(r'em[mbp]', w), 'em oublié : ' + w)
chk(set(d['DEBUT']) | set(d['FIN']) | set(d['MILIEU']) == set(corpus) and not (set(d['DEBUT']) & set(d['FIN'])), 'positions')
for w in o['dixMots'] + o['cm2Plus']: chk(w.split(' ')[-1].split("'")[-1] not in intrus, 'dix mots : ' + w)
for w in ['encore', 'chambre', 'quand']: chk(w in o5['dixMots'], 'remémoration : ' + w)
ortho = next(s for s in S if s['dom'] == 'Orthographe')
chk(f"em ({len(d['EM'])} mots" in ortho['corrige'][0] and f"en ({len(d['EN'])} mots)" in ortho['corrige'][1], 'effectifs')
# --- conjugaison (verbecc)
chk(d['FINIR'] == conj('finir')['Présent'] and d['PARTIR'] == conj('partir')['Présent'], 'finir, partir')
P = ['je', 'tu', 'il', 'nous', 'vous', 'ils']
for ph, inf, fam in d['CONJ_EX1']:
    nous = conj(inf)['Présent'][3]; chk((fam == 'finir') == nous.endswith('issons'), 'famille ' + inf)
    formes = [re.split(r"[ ']", f, maxsplit=1)[1] for f in conj(inf)['Présent']]; chk(any(re.search(r'\b' + f + r'\b', ph) for f in formes), 'forme dans la phrase : ' + ph)
pers = {'Nous': 3, 'Tu': 1, 'Ils': 5, 'Elle': 2, 'Vous': 4, 'Je': 0}
for a, inf, fin, rep in d['CONJ_EX3']: chk(conj(inf)['Présent'][pers[a]].split(' ', 1)[1] == rep, f'ex3 {a} {inf}')
chk(conj('partir')['Passé simple'][2] == 'il partit' and conj('sembler')['Imparfait'][5] == 'ils semblaient', 'pièges')
# --- histoire : textes cités (vérifiés en ligne le 6 décembre), dates de la frise
H8 = '« Tout Français jouira des droits civils. »'; H213 = '« Le mari doit protection à sa femme, la femme obéissance à son mari. »'
fi = next(f for f in txt['fiches'] if f['dom'] == 'Histoire'); js = json.dumps(fi, ensure_ascii=False)
chk(H8 in js and H213 in js, 'articles cités mot pour mot')
chk([b for b in fi['b'] if b['t'] == 'table'][0]['head'] == ['1789', '1792', '1799', '1804', '1815'], 'frise')
# --- pas de « undefined » dans le contenu
chk('undefined' not in json.dumps(txt, ensure_ascii=False), 'undefined')
print(f'{n} vérifications, {len(err)} erreur(s)'); [print(' -', e) for e in err]
