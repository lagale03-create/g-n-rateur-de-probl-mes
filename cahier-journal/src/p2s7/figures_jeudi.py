# Figures du jeudi 17 décembre (P2 S7) : flash « perpendiculaires ou non ? » (six paires de droites, orientations non prototypiques)
# et la corde à 12 nœuds tendue en triangle 3-4-5 (angle droit dans la cour).
# python3 src/p2s7/figures_jeudi.py -> img/flash_perp_p2s7.png, img/corde_noeuds.png ; écrit aussi gen/p2s7/flash_perp.json (angles calculés)
import os, json, math
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
H = os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(H, '..', '..', 'img'); GEN = os.path.join(H, '..', '..', 'gen', 'p2s7')
# [lettre, orientation de la 1re droite (degrés), angle entre les deux droites (degrés), décalage du point de croisement (le long de la 1re droite)]
PAIRES = [('A', 30, 90, 0.0), ('B', 0, 80, 0.3), ('C', 65, 90, -0.4), ('D', 15, 100, 0.0), ('E', -40, 90, 0.5), ('F', 50, 70, -0.2)]
fig, axs = plt.subplots(2, 3, figsize=(7.2, 4.6))
res = []
for ax, (k, o, a, dec) in zip(axs.flat, PAIRES):
    u = (math.cos(math.radians(o)), math.sin(math.radians(o))); v = (math.cos(math.radians(o + a)), math.sin(math.radians(o + a)))
    cx, cy = u[0] * dec, u[1] * dec
    ax.plot([-1.1 * u[0], 1.1 * u[0]], [-1.1 * u[1], 1.1 * u[1]], color='#1F4E79', lw=2.2)
    ax.plot([cx - 0.8 * v[0], cx + 0.9 * v[0]], [cy - 0.8 * v[1], cy + 0.9 * v[1]], color='#C55A11', lw=2.2)
    ax.text(-1.15, 1.05, k, fontsize=15, fontweight='bold', va='top')
    ax.set_xlim(-1.2, 1.2); ax.set_ylim(-1.2, 1.2); ax.set_aspect('equal'); ax.axis('off')
    for s in ax.spines.values(): s.set_visible(False)
    ang = math.degrees(math.acos(abs(u[0] * v[0] + u[1] * v[1])))  # angle aigu ou droit entre les deux droites
    res.append({'k': k, 'angle': round(ang, 6), 'perp': abs(ang - 90) < 1e-9})
fig.subplots_adjust(0.01, 0.01, 0.99, 0.99, 0.08, 0.08)
for ax in axs.flat: ax.add_patch(plt.Rectangle((-1.2, -1.2), 2.4, 2.4, fill=False, ec='#999999', lw=0.8))
fig.savefig(os.path.join(IMG, 'flash_perp_p2s7.png'), dpi=200); plt.close(fig)

# Corde à 12 nœuds : 12 intervalles égaux, tendue en triangle de côtés 3, 4, 5 intervalles
fig, ax = plt.subplots(figsize=(6.4, 3.6))
P = [(0, 0), (4, 0), (0, 3)]
ax.plot([0, 4, 0, 0], [0, 0, 3, 0], color='#7F6000', lw=2.5)
noeuds = [(i, 0) for i in range(5)] + [(4 - 4 * t / 5, 3 * t / 5) for t in range(1, 5)] + [(0, 3 - j) for j in range(3)]
for x, y in noeuds: ax.plot(x, y, 'o', color='#C00000', ms=9)
ax.add_patch(plt.Rectangle((0, 0), 0.35, 0.35, fill=False, ec='black', lw=1.5))
ax.text(2, -0.45, '4 intervalles', ha='center', fontsize=12); ax.text(-0.25, 1.5, '3 intervalles', ha='right', va='center', fontsize=12, rotation=90)
ax.text(2.25, 1.75, '5 intervalles', ha='left', va='bottom', fontsize=12, rotation=-36.87)
ax.text(0.45, 0.45, 'angle droit', fontsize=11)
ax.set_xlim(-1, 4.6); ax.set_ylim(-0.8, 3.4); ax.set_aspect('equal'); ax.axis('off'); fig.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(IMG, 'corde_noeuds.png'), dpi=200); plt.close(fig)
d = lambda p, q: math.dist(p, q)
cotes = sorted([d(P[0], P[1]), d(P[1], P[2]), d(P[2], P[0])])
json.dump({'flash': res, 'cotes': cotes, 'noeuds': len(noeuds),
           'angle_droit': abs((P[1][0] - P[0][0]) * (P[2][0] - P[0][0]) + (P[1][1] - P[0][1]) * (P[2][1] - P[0][1])) < 1e-12},
          open(os.path.join(GEN, 'figures_jeudi.json'), 'w'), ensure_ascii=False, indent=1)
print(res, cotes, len(noeuds))
