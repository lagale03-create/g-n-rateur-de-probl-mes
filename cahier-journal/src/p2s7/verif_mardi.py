# Vérification du mardi 15 décembre (P2 S7) : accords, corpus, conjugaisons et problème du jour contrôlés par programme.
# python3 src/p2s7/verif_mardi.py
import json, subprocess, os, sys, re
from fractions import Fraction as F
H = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(H, '..', '..', 'gen', 'p2s7')
sys.path.insert(0, os.path.join(H, '..', '..', 'annee'))
from conj import conj
d = json.loads(subprocess.check_output(['node', '-e', "const m=require('./mardi');console.log(JSON.stringify(m._verif))"], cwd=H))
day = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./mardi')))"], cwd=H))
o = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('./ortho')))"], cwd=H))
plan = open(os.path.join(H, '..', '..', 'lucy-lost', 'plan_P2.md'), encoding='utf8').read()
err = []; n = 0
def chk(c, m):
    global n; n += 1
    if not c: err.append(m)
# 1. Corpus : chaque GN figure dans plan_P2.md avec son chapitre, chapitre <= 20 (la classe est au ch. 20), pas de complément du nom
for g, ch, nat, noyau, adjs, place in d['GN']:
    chk(f'{g} ({ch})' in plan, f'GN absent du plan : {g} ({ch})')
    chk(ch <= 20, f'GN d\'un chapitre non lu : {g}')
    mots = g.split(' ')
    chk(not any(m in ('de', 'du', 'des', 'à', "d'") for m in mots[1:]), f'complément du nom : {g}')
    chk(noyau in mots and all(a in mots for a in adjs), f'noyau/adjectifs : {g}')
    i, ia = mots.index(noyau), mots.index(adjs[0])
    chk((ia < i) == (place == 'avant'), f'place : {g}')
    det = mots[0]
    attendu = {'le': 'AD', 'la': 'AD', 'les': 'AD', 'un': 'AI', 'une': 'AI', 'des': 'AI', 'sa': 'DP', 'son': 'DP', 'leur': 'DP', 'cette': 'DD', 'ce': 'DD', 'ces': 'DD'}[det]
    chk(attendu == nat, f'nature du déterminant : {g}')
# 2. Accords : règles + exceptions explicites
IRR_F = {'vieux': 'vieille', 'long': 'longue', 'blanc': 'blanche', 'nouveau': 'nouvelle'}
def fem(a): return IRR_F.get(a, a if a.endswith('e') else a + 'e')
def plu(a): return a if a[-1] in 'sx' else a + 's'
for av, adj, ap, ge, nb, rep in d['ACC']:
    f = fem(adj) if ge == 'f' else adj
    f = plu(f) if nb == 'p' else f
    chk(f == rep, f'accord {adj} : {rep} ≠ {f}')
PLUR = {'cette étrange petite fille': 'ces étranges petites filles', 'la vieille dame': 'les vieilles dames', 'sa triste histoire': 'ses tristes histoires', 'un terrible gémissement': 'de terribles gémissements'}
for a, b in d['PLUR']:
    chk(PLUR.get(a) == b, f'pluriel {a}')
    ma, mb = a.split(' '), b.split(' ')
    chk(all(y in (plu(x), x + 's') or x in ('cette', 'la', 'sa', 'un') for x, y in zip(ma[1:], mb[1:])), f'chaîne {a}')
# 3. Orthographe : groupes recalculés, mots en corpus
chk(sorted(d['OM']) == sorted(m for m in o['corpus'] if 'om' in m), 'om')
for m in d['OM']:
    k = m.index('om'); chk(m.endswith('om') or m[k + 2] in 'bp', f'om devant b/p : {m}')
for p, r in d['SONT']:
    chk(r in ('sont', 'ont', 'son'), p)
attendu = ['sont', 'ont', 'son', 'sont', 'ont', 'son']
chk([s[1] for s in d['SONT']] == attendu, 'sont/ont/son')
# 3 bis. Orthographe [ɑ̃] en, em (modèle de Pierre) : chaque mot est dans le texte ou la liste, et sa colonne respecte la règle
import unicodedata
txt = d['TEXTE_EN'].lower()
nu = lambda m: re.sub(r"^(le |la |les |un |une |l'|ils |il )", '', m).split(' (')[0]
for m, c in d['MOTS_TEXTE']:
    chk(re.search(r'\b' + re.escape(nu(m)) + r'\b', txt) is not None, f'mot absent du texte : {m}')
for m, c in d['MOTS_TEXTE'] + d['LISTE']:
    w = nu(m)
    if c == 'E': chk(re.search('em[mbp]', w) is not None, f'em sans m, b, p : {m}')
    if c == 'D': chk(re.match('e[nm]', w) is not None, f'début : {m}')
    if c == 'F': chk(re.search('(ent|ence|ense|ment)$', w) is not None and m not in d['MUETS'], f'fin : {m}')
    if c == 'M': chk(re.search('.en.', w) is not None and not re.match('e[nm]', w), f'milieu : {m}')
for m in d['MUETS']:
    chk(nu(m).endswith('ent'), f'muet : {m}')
# tous les mots du texte contenant en / em suivi d'une consonne (hors fin -ent muet seul) sont relevés
rel = {nu(m) for m, c in d['MOTS_TEXTE']}
for w in re.findall(r"[a-zàâéèêëîïôûùç']+", txt):
    w = w.split("'")[-1]
    if re.search('e[nm]([^aeiouyéèên]|$)', w) and w not in rel and w not in ('ent',):
        err.append(f'mot du texte en en/em non relevé : {w}')
# 4. Conjugaison (verbecc)
PERS = {'je': 0, 'tu': 1, 'il': 2, 'elle': 2, 'nous': 3, 'vous': 4, 'ils': 5}
for p, v, f in d['ARDOISE']:
    forme = conj(v)['Présent'][PERS[p]]
    chk(forme.split(' ')[-1] == f, f'{p} {v} : {f} ≠ {forme}')
chk(conj('partir')['Présent'][5].endswith('partent') and conj('attendre')['Présent'][2].endswith('attend'), 'phrase conj')
pc = conj('partir')['Passé composé'][5]
chk('sont parti' in pc, f'passé composé partir : {pc}')
# 5. Problème du jour : les deux séries recalculées (durées en minutes, euros en fractions)
r = json.load(open(os.path.join(G, 'resume.json'), encoding='utf8'))
def hm(s):
    m = re.fullmatch(r'(\d+) h(?: (\d+))?', s.strip()); return int(m[1]) * 60 + int(m[2] or 0)
def dur(s):
    s = s.strip(); m = re.fullmatch(r'(?:(\d+) h)? ?(?:(\d+) min)?', s)
    if m and (m[1] or m[2]): return int(m[1] or 0) * 60 + int(m[2] or 0)
    m = re.fullmatch(r'(\d+) h (\d+)', s); return int(m[1]) * 60 + int(m[2])
for jour in ('Lundi', 'Mardi'):
    for niv, ps in r[jour].items():
        for p in ps:
            for e in p['etapes']:
                calc, res = e.replace("\xa0", " ").replace("\u202f", " ").split(" : ", 1)[1].split(" = ")
                res = res.split(" (")[0].replace("\xa0", " ").replace("\u202f", " ")
                if '€' in res:
                    v = eval(re.sub(r'(\d+(?:,\d+)?)', lambda m: f'F("{m[1].replace(",", ".")}")', calc.replace('×', '*').replace('−', '-')))
                    chk(v == F(res.replace(' €', '').replace(',', '.')), f'{jour} {niv} {e}')
                else:
                    a, op, b = re.fullmatch(r'(.+?) ([+−]) (.+)', calc).groups()
                    if op == '+': chk(hm(a) + dur(b) == hm(res), f'{jour} {niv} {e}')
                    else: chk(hm(a) - hm(b) == dur(res), f'{jour} {niv} {e}')
# 6. Horaires : séances qui se suivent sans chevauchement, journée 8h30-12h / 13h30-16h, récréation 10h15-10h30
def t(x): h, m = x.split('h'); return int(h) * 60 + int(m or 0)
hs = [tuple(map(t, s['h'].split('-'))) for s in day['seances']]
for (a, b), (c, e) in zip(hs, hs[1:]):
    chk(c == b or (b, c) in ((t('10h15'), t('10h30')), (t('12h00'), t('13h30'))), f'horaires {b}-{c}')
chk(hs[0][0] == t('8h30') and hs[-1][1] == t('16h00'), 'début/fin')
# durées des phases = durée de la séance
for s in day['seances']:
    if 'phases' in s and s['phases']:
        tot = sum(int(p[1].split()[0]) for p in s['phases'])
        a, b = map(t, s['h'].split('-'))
        chk(tot == b - a, f"durée {s['dom']} {s['h']} : phases {tot} min ≠ {b - a} min")
txt = json.dumps(day, ensure_ascii=False)
chk('undefined' not in txt and 'NaN' not in txt, 'undefined/NaN')
chk('Oncle Billy est parti' not in txt.replace('(« Oncle Billy est parti en mer sur son bateau. »)', ''), 'phrase spoiler')
print(f'{n} contrôles, {len(err)} erreur(s)')
for e in err: print(' -', e)
sys.exit(1 if err else 0)
