# Figures du vendredi 18 décembre (P2 S7) : bilan de période de mathématiques (fractions et décimaux).
# python3 src/p2s7/figures_vendredi.py -> img/frac_bilan_p2s7.png, img/droite_frac_p2s7_cm1.png, img/droite_frac_p2s7_cm2.png,
#                                          img/droite_dec_p2s7_cm1.png, img/droite_dec_p2s7_cm2.png
# Les valeurs (parts coloriées, points) sont écrites dans gen/p2s7/figures_vendredi.json et revérifiées par verif_vendredi.py.
import os, json
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
H0 = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(H0, '..', '..', 'img')
W, x0, L = 16.4, 0.6, 15.0

# ---------- bandes coloriées : (nom, parts par unité, parts coloriées, nombre d'unités) ----------
BANDES = [('A', 4, 3, 1), ('B', 6, 5, 1), ('C', 10, 7, 1), ('D (CM2)', 4, 5, 2)]
fig, ax = plt.subplots(figsize=(W / 2.54, 5.6 / 2.54))
y = 0
for nom, n, k, u in BANDES:
    lu = 5.6  # longueur d'une unité (cm)
    ax.text(0.2, y + 0.3, nom, ha='left', va='center', fontsize=12, fontweight='bold')
    for b in range(u):
        xb = 2.4 + b * (lu + 0.5)
        for i in range(n):
            col = '#9DC3E6' if b * n + i < k else 'white'
            ax.add_patch(Rectangle((xb + lu * i / n, y), lu / n, 0.6, facecolor=col, edgecolor='k', lw=1))
        ax.add_patch(Rectangle((xb, y), lu, 0.6, fill=False, edgecolor='k', lw=2))
    y -= 1.25
ax.set_xlim(0, W); ax.set_ylim(y + 0.6, 0.9); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(IMG, 'frac_bilan_p2s7.png'), dpi=200); plt.close(fig)

def droite(name, n, labels, points, longs):
    H = 1.85
    fig, ax = plt.subplots(figsize=(W / 2.54, H / 2.54))
    ax.plot([x0, x0 + L + 0.5], [0, 0], color='k', lw=1.6)
    ax.annotate('', xy=(x0 + L + 0.75, 0), xytext=(x0 + L + 0.3, 0), arrowprops=dict(arrowstyle='-|>', color='k', lw=1.6))
    for i in range(n + 1):
        x = x0 + L * i / n
        h = 0.32 if i in (0, n) or i in labels else 0.22 if i in longs else 0.14
        ax.plot([x, x], [-h, h], color='k', lw=1.6 if i in labels else 1)
        if i in labels: ax.text(x, -0.62, labels[i], ha='center', va='center', fontsize=12, fontweight='bold')
    for lab, i in points.items():
        x = x0 + L * i / n
        ax.plot([x], [0], marker='o', ms=5, color='k')
        ax.text(x, 0.62, lab, ha='center', va='center', fontsize=12, fontweight='bold')
    ax.set_xlim(0, W); ax.set_ylim(-0.95, 0.9); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
    fig.savefig(os.path.join(IMG, name), dpi=200); plt.close(fig)

# CM1 : de 0 à 2, graduée en quarts ; A = 3/4, B = 7/4
droite('droite_frac_p2s7_cm1.png', 8, {0: '0', 4: '1', 8: '2'}, {'A': 3, 'B': 7}, set())
# CM2 : de 0 à 3, graduée en tiers ; A = 2/3, B = 7/3
droite('droite_frac_p2s7_cm2.png', 9, {0: '0', 3: '1', 6: '2', 9: '3'}, {'A': 2, 'B': 7}, set())
# CM1 : de 8 à 9, en dixièmes ; K = 8,3 ; L = 8,7
droite('droite_dec_p2s7_cm1.png', 10, {0: '8', 10: '9'}, {'K': 3, 'L': 7}, {5})
# CM2 : de 5,2 à 5,3, en centièmes ; M = 5,24 ; N = 5,29
droite('droite_dec_p2s7_cm2.png', 10, {0: '5,2', 10: '5,3'}, {'M': 4, 'N': 9}, {5})

json.dump({
  'bandes': [{'nom': b[0], 'parts': b[1], 'colorie': b[2], 'unites': b[3]} for b in BANDES],
  'frac_cm1': {'debut': 0, 'pas': [1, 4], 'A': 3, 'B': 7}, 'frac_cm2': {'debut': 0, 'pas': [1, 3], 'A': 2, 'B': 7},
  'dec_cm1': {'debut': [8, 1], 'pas': [1, 10], 'K': 3, 'L': 7}, 'dec_cm2': {'debut': [52, 10], 'pas': [1, 100], 'M': 4, 'N': 9},
}, open(os.path.join(H0, '..', '..', 'gen', 'p2s7', 'figures_vendredi.json'), 'w'), ensure_ascii=False, indent=1)
print('figures ok')
