# Figure du mardi 1er décembre (P2 S5) : un fil électrique dénudé (âme en cuivre, gaine en plastique).
# python3 src/p2s5/figures_mardi.py  ->  img/fil_electrique.png
import os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Rectangle, Ellipse

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'img', 'fil_electrique.png')
fig, ax = plt.subplots(figsize=(7.5, 2.6), dpi=200)
ax.set_xlim(0, 15); ax.set_ylim(0, 5); ax.axis('off')
# gaine en plastique (bleue)
ax.add_patch(FancyBboxPatch((0.6, 1.6), 8.4, 1.6, boxstyle='round,pad=0,rounding_size=0.8', fc='#5B8FD6', ec='#1F3F75', lw=1.5))
ax.add_patch(Ellipse((9.0, 2.4), 0.7, 1.6, fc='#3E6FB5', ec='#1F3F75', lw=1.5))
# âme en cuivre : brins qui dépassent
for dy in (-0.32, -0.16, 0, 0.16, 0.32):
    ax.add_patch(Rectangle((9.0, 2.4 + dy - 0.06), 3.0 + abs(dy) * 1.2, 0.12, fc='#C8742C', ec='#7A4314', lw=0.6))
ax.add_patch(Ellipse((9.0, 2.4), 0.45, 0.9, fc='#C8742C', ec='#7A4314', lw=1))
# légendes
ax.annotate('la gaine en plastique : un isolant', xy=(4.5, 3.2), xytext=(2.2, 4.4), fontsize=12, family='DejaVu Sans',
            arrowprops=dict(arrowstyle='->', lw=1.2))
ax.annotate('les brins de cuivre : un conducteur', xy=(11.2, 2.2), xytext=(7.4, 0.5), fontsize=12, family='DejaVu Sans',
            arrowprops=dict(arrowstyle='->', lw=1.2))
plt.tight_layout(pad=0.2)
plt.savefig(OUT, facecolor='white')
print(OUT)
