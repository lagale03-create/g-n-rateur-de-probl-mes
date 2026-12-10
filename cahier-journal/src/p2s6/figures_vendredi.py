# Figures du vendredi 11 décembre (P2 S6) : droites graduées du bilan et frise 1785-1820.
# python3 src/p2s6/figures_vendredi.py -> img/droite_6_7_CD.png (CM1), img/droite_71_72_GH.png (CM2), img/frise_1785_1820.png
import os
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img')
W, x0, L = 16.4, 0.6, 15.0

def droite(name, n, labels, points, longs):
    H = 1.85
    fig, ax = plt.subplots(figsize=(W / 2.54, H / 2.54))
    ax.plot([x0, x0 + L + 0.5], [0, 0], color='k', lw=1.6)
    ax.annotate('', xy=(x0 + L + 0.75, 0), xytext=(x0 + L + 0.3, 0), arrowprops=dict(arrowstyle='-|>', color='k', lw=1.6))
    for i in range(n + 1):
        x = x0 + L * i / n
        h = 0.32 if i in (0, n) else 0.22 if i in longs else 0.14
        ax.plot([x, x], [-h, h], color='k', lw=1.6 if i in (0, n) else 1)
        if i in labels: ax.text(x, -0.62, labels[i], ha='center', va='center', fontsize=12, fontweight='bold')
    for lab, i in points.items():
        x = x0 + L * i / n
        ax.plot([x], [0], marker='o', ms=5, color='k')
        ax.text(x, 0.62, lab, ha='center', va='center', fontsize=12, fontweight='bold')
    ax.set_xlim(0, W); ax.set_ylim(-0.95, 0.9); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
    fig.savefig(os.path.join(IMG, name), dpi=200); plt.close(fig)

droite('droite_6_7_CD.png', 10, {0: '6', 10: '7'}, {'C': 2, 'D': 9}, {5})      # C = 6,2 ; D = 6,9
droite('droite_71_72_GH.png', 10, {0: '7,1', 10: '7,2'}, {'G': 3, 'H': 8}, {5})  # G = 7,13 ; H = 7,18
# frise : une graduation par an, de 1785 à 1820
H = 2.6
fig, ax = plt.subplots(figsize=(W / 2.54, H / 2.54))
ax.plot([x0, x0 + L + 0.4], [0, 0], color='k', lw=1.6)
ax.annotate('', xy=(x0 + L + 0.75, 0), xytext=(x0 + L + 0.3, 0), arrowprops=dict(arrowstyle='-|>', color='k', lw=1.6))
for a in range(1785, 1821):
    x = x0 + L * (a - 1785) / 35; g = a % 5 == 0
    ax.plot([x, x], [-0.3 if g else -0.14, 0.3 if g else 0.14], color='k', lw=1.5 if g else 0.8)
    if g: ax.text(x, -0.65, str(a), ha='center', va='center', fontsize=10, fontweight='bold')
ax.set_xlim(0, W); ax.set_ylim(-0.95, 1.65); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(IMG, 'frise_1785_1820.png'), dpi=200)
