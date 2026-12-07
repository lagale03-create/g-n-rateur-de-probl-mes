# Figures du mardi 8 décembre (P2 S6) : droites graduées (comparer, encadrer, intercaler des décimaux)
# et schéma « de la centrale à la prise » (lecture documentaire).
# python3 src/p2s6/figures_mardi.py  -> img/droite_3_4_AB.png (CM1), img/droite_34_35_EF.png (CM2), img/secteur_schema.png, img/picto_danger.png
import os
from fractions import Fraction as F
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Polygon, Circle, FancyBboxPatch
IMG = os.path.join(os.path.dirname(__file__), '..', '..', 'img')
PX = 96 / 2.54

def droite(name, n, major, labels, points, long_every=None):
    L = 15.0
    fig, ax = plt.subplots()
    W, H = 16.4, 1.85
    fig.set_size_inches(W / 2.54, H / 2.54)
    x0 = 0.6
    ax.plot([x0, x0 + L + 0.5], [0, 0], color='k', lw=1.6)
    ax.annotate('', xy=(x0 + L + 0.75, 0), xytext=(x0 + L + 0.3, 0), arrowprops=dict(arrowstyle='-|>', color='k', lw=1.6))
    for i in range(n + 1):
        x = x0 + L * i / n
        hgt = 0.32 if i in major else (0.22 if long_every and i % long_every == 0 else 0.14)
        ax.plot([x, x], [-hgt, hgt], color='k', lw=1.6 if i in major else 1)
        if i in labels:
            ax.text(x, -0.62, labels[i], ha='center', va='center', fontsize=12, fontweight='bold')
    for lab, i in points.items():
        x = x0 + L * i / n
        ax.plot([x], [0], marker='o', ms=5, color='k')
        ax.text(x, 0.62, lab, ha='center', va='center', fontsize=12, fontweight='bold')
    ax.set_xlim(0, W); ax.set_ylim(-0.95, 0.9); ax.axis('off')
    fig.subplots_adjust(0, 0, 1, 1)
    fig.savefig(os.path.join(IMG, name), dpi=200)
    plt.close(fig)
    print(name, round(W * PX), round(H * PX))

# CM1 : de 3 à 4 en dixièmes ; A = 3,3 ; B = 3,8 (à placer : 3,6 et 3,45)
droite('droite_3_4_AB.png', 10, {0, 10}, {0: '3', 5: '3,5', 10: '4'}, {'A': 3, 'B': 8}, long_every=5)
# CM2 : de 3,4 à 3,5 en centièmes ; E = 3,43 ; F = 3,48 (à placer : 3,45 et 3,405)
droite('droite_34_35_EF.png', 10, {0, 10}, {0: '3,4', 10: '3,5'}, {'E': 3, 'F': 8}, long_every=5)
print('A', 3 + F(3, 10), 'B', 3 + F(8, 10), 'E', F(34, 10) + F(3, 100), 'F', F(34, 10) + F(8, 100))

# --- Schéma : de la centrale à la prise (lettres A à E à légender par les élèves)
fig, ax = plt.subplots(figsize=(17 / 2.54, 6.2 / 2.54), dpi=200)
ax.set_xlim(0, 17); ax.set_ylim(0, 6.2); ax.axis('off')
k = dict(ec='k', lw=1.3)
# A centrale : bâtiment + cheminée de refroidissement
ax.add_patch(Rectangle((0.3, 1.0), 1.8, 1.4, fc='#D9D9D9', **k))
ax.add_patch(Polygon([(1.5, 2.4), (2.6, 2.4), (2.4, 4.2), (1.7, 4.2)], fc='#BFBFBF', **k))
for i, (x, y) in enumerate([(1.95, 4.5), (2.25, 4.9), (2.0, 5.3)]): ax.add_patch(Circle((x, y), 0.28 + 0.05 * i, fc='white', ec='#888', lw=1))
# B pylônes et ligne à haute tension
def pylone(x):
    ax.add_patch(Polygon([(x - 0.45, 1.0), (x, 4.3), (x + 0.45, 1.0)], fill=False, **k))
    ax.plot([x - 0.7, x + 0.7], [3.8, 3.8], color='k', lw=1.3); ax.plot([x - 0.5, x + 0.5], [3.3, 3.3], color='k', lw=1.3)
pylone(4.2); pylone(6.6)
for y in (3.8, 3.3):
    ax.plot([2.1, 4.2 - 0.7 if y == 3.8 else 4.2 - 0.5], [2.0, y], color='#C00000', lw=1.1)
    ax.plot([4.2, 6.6], [y, y], color='#C00000', lw=1.1)
    ax.plot([6.6, 8.3], [y, 2.6], color='#C00000', lw=1.1)
# C transformateur (poste)
ax.add_patch(Rectangle((8.3, 1.0), 1.5, 1.8, fc='#E2EFDA', **k))
ax.add_patch(Polygon([(8.75, 2.05), (9.05, 2.6), (9.35, 2.05)], fc='#FFD966', ec='k', lw=1))
ax.plot([9.8, 11.4], [2.3, 2.3], color='#C00000', lw=1.1)
# D maison avec compteur / disjoncteur
ax.add_patch(Rectangle((11.4, 1.0), 4.8, 2.6, fc='#FFF2CC', **k))
ax.add_patch(Polygon([(11.1, 3.6), (13.8, 5.4), (16.5, 3.6)], fc='#C65911', **k))
ax.add_patch(Rectangle((11.8, 1.7), 0.8, 1.1, fc='white', **k)); ax.plot([11.95, 12.45], [2.4, 2.4], color='k', lw=1)
ax.add_patch(Rectangle((12.0, 1.85), 0.4, 0.3, fc='#595959', ec='k', lw=0.8))
ax.plot([12.6, 15.0], [2.3, 2.3], color='#C00000', lw=1.1); ax.plot([15.0, 15.0], [2.3, 1.75], color='#C00000', lw=1.1)
# E prise
ax.add_patch(FancyBboxPatch((14.6, 1.2), 0.8, 0.55, boxstyle='round,pad=0.02', fc='white', **k))
ax.add_patch(Circle((14.85, 1.47), 0.07, fc='k')); ax.add_patch(Circle((15.15, 1.47), 0.07, fc='k'))
for lab, x, y in [('A', 1.2, 0.5), ('B', 5.4, 0.5), ('C', 9.05, 0.5), ('D', 12.2, 0.5), ('E', 15.0, 0.5)]:
    ax.add_patch(Circle((x, y), 0.3, fc='#1F3F75')); ax.text(x, y, lab, color='white', ha='center', va='center', fontsize=11, fontweight='bold')
ax.annotate('', xy=(12.2, 1.65), xytext=(12.2, 0.8), arrowprops=dict(arrowstyle='->', lw=1))
ax.annotate('', xy=(15.0, 1.15), xytext=(15.0, 0.8), arrowprops=dict(arrowstyle='->', lw=1))
fig.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(IMG, 'secteur_schema.png'), dpi=200, facecolor='white'); plt.close(fig)
print('secteur_schema.png', round(17 * PX), round(6.2 * PX))

# --- Pictogramme « danger électrique » (triangle jaune, éclair noir)
fig, ax = plt.subplots(figsize=(3.2 / 2.54, 2.9 / 2.54), dpi=200)
ax.set_xlim(0, 10); ax.set_ylim(0, 9); ax.axis('off')
ax.add_patch(Polygon([(0.3, 0.4), (9.7, 0.4), (5, 8.6)], fc='#FFD000', ec='k', lw=3, joinstyle='round'))
ax.add_patch(Polygon([(5.5, 6.9), (3.9, 3.9), (5.0, 3.9), (4.2, 1.4), (6.3, 4.6), (5.1, 4.6), (6.2, 6.9)], fc='k'))
fig.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(IMG, 'picto_danger.png'), dpi=200, facecolor='white'); plt.close(fig)
print('picto_danger.png', round(3.2 * PX), round(2.9 * PX))
