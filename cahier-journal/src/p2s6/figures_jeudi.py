# Figures du jeudi 10 décembre (P2 S6) : carte de l'île quadrillée (CM1 ; CM2 avec le robot) et montage du jeu électrique.
# python3 src/p2s6/figures_jeudi.py -> img/ile_cm1.png, img/ile_cm2.png, img/jeu_electrique.png
import os, json
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle, Polygon
H = os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(H, '..', '..', 'img')
ILE = json.load(open(os.path.join(H, 'ile.json')))
def ile(nom, robot):
    fig, ax = plt.subplots(figsize=(6.2, 4.7))
    for c in range(8):
        for r in range(6):
            n = 'ABCDEFGH'[c] + str(r + 1); roc = n in ILE['rochers']
            ax.add_patch(Rectangle((c, r), 1, 1, fc='#8c8c8c' if roc else 'white', ec='black', lw=1.2, hatch='xx' if roc else None))
            lab = {v: k for k, v in ILE['lieux'].items()}.get(n)
            if lab: ax.add_patch(Rectangle((c, r), 1, 1, fc='#DEEAF6', ec='black', lw=1.2)); ax.text(c + .5, r + .5 if not (robot and n == 'A1') else r + .2, lab, ha='center', va='center', fontsize=10, fontweight='bold')
    if robot: ax.add_patch(Polygon([(.3, .38), (.7, .38), (.5, .9)], fc='#1F4E79'))
    for c in range(8): ax.text(c + .5, -.3, 'ABCDEFGH'[c], ha='center', va='center', fontsize=13)
    for r in range(6): ax.text(-.3, r + .5, str(r + 1), ha='center', va='center', fontsize=13)
    ax.set_xlim(-.6, 8.1); ax.set_ylim(-.6, 6.1); ax.set_aspect('equal'); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
    fig.savefig(os.path.join(IMG, nom), dpi=200); plt.close(fig)
ile('ile_cm1.png', False); ile('ile_cm2.png', True)
# montage : pile et lampe en série, deux fils libres ; la carte vue de dos
fig, ax = plt.subplots(figsize=(7.6, 2.9)); k = dict(color='black', lw=1.8)
ax.plot([0.3, 0.3], [1.15, 0.5], **k); ax.plot([0.3, 0.3], [1.35, 2.4], **k)
ax.plot([-0.05, 0.65], [1.35, 1.35], **k); ax.plot([0.12, 0.48], [1.15, 1.15], color='black', lw=4); ax.text(-0.35, 1.25, 'pile', ha='center', va='center', fontsize=12)
ax.plot([0.3, 1.3], [2.4, 2.4], **k); ax.add_patch(Circle((1.55, 2.4), .25, fc='white', ec='black', lw=1.8))
d = .25 * .707
ax.plot([1.55 - d, 1.55 + d], [2.4 - d, 2.4 + d], **k); ax.plot([1.55 - d, 1.55 + d], [2.4 + d, 2.4 - d], **k); ax.text(1.55, 2.85, 'lampe', ha='center', fontsize=12)
ax.plot([1.8, 3], [2.4, 2.4], **k); ax.plot([0.3, 3], [0.5, 0.5], **k)
for y, t in ((2.4, 'fil libre 1'), (0.5, 'fil libre 2')): ax.plot([3], [y], 'o', color='black', ms=7); ax.text(3, y - .32, t, ha='center', fontsize=12)
ax.add_patch(Rectangle((4.6, 0.1), 3.6, 2.7, fc='#FFF8E7', ec='black', lw=1.5)); ax.text(6.4, 2.95, 'la carte, vue de dos (inversée)', ha='center', fontsize=12)
for i, y in enumerate((2.45, 1.8, 1.15, .5)):
    ax.plot([5.3, 7.5], [y, y], ls='', marker='o', color='#B8860B', ms=10); ax.text(4.95, y, f'R{"ABCD"[i]}', ha='center', va='center', fontsize=12); ax.text(7.87, y, f'Q{i+1}', ha='center', va='center', fontsize=12)
ax.set_xlim(-.7, 8.4); ax.set_ylim(0, 3.25); ax.set_aspect('equal'); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(IMG, 'jeu_electrique.png'), dpi=200); plt.close(fig)
from PIL import Image
for f in ('ile_cm1.png', 'jeu_electrique.png'): print(f, Image.open(os.path.join(IMG, f)).size)
