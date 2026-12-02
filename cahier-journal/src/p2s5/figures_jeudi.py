# Figures du jeudi 3 décembre (P2 S5) : croquis à main levée (cotés et codés) du rectangle, du carré et du triangle rectangle.
# Ce sont des croquis : ils ne sont PAS à l'échelle (les élèves construisent en vraie grandeur sur papier uni).
# python3 src/p2s5/figures_jeudi.py  -> img/croquis_rect_carre.png, img/croquis_triangle.png ; imprime les tailles (px docx)
# et les longueurs de contrôle du corrigé (diagonales, hypoténuse), calculées.
import math, json, os, random
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
IMG = os.path.join(os.path.dirname(__file__), '..', '..', 'img')
PX = 96 / 2.54
random.seed(3)
out = {}

def wobbly(ax, p, q, n=40, amp=0.035):
    xs, ys = [], []
    ph = random.random() * 6
    for i in range(n + 1):
        t = i / n
        d = amp * math.sin(t * math.pi * 3 + ph) * math.sin(t * math.pi)
        dx, dy = q[0] - p[0], q[1] - p[1]; L = math.hypot(dx, dy)
        nx, ny = -dy / L, dx / L
        xs.append(p[0] + t * dx + d * nx); ys.append(p[1] + t * dy + d * ny)
    ax.plot(xs, ys, color='k', lw=1.6)

def poly(ax, pts):
    for i in range(len(pts)):
        wobbly(ax, pts[i], pts[(i + 1) % len(pts)])

def angle(ax, o, a, b, s=0.28):
    ua = ((a[0] - o[0]), (a[1] - o[1])); la = math.hypot(*ua); ua = (ua[0] / la, ua[1] / la)
    ub = ((b[0] - o[0]), (b[1] - o[1])); lb = math.hypot(*ub); ub = (ub[0] / lb, ub[1] / lb)
    p1 = (o[0] + s * ua[0], o[1] + s * ua[1]); p3 = (o[0] + s * ub[0], o[1] + s * ub[1])
    p2 = (p1[0] + s * ub[0], p1[1] + s * ub[1])
    ax.plot([p1[0], p2[0], p3[0]], [p1[1], p2[1], p3[1]], color='k', lw=1)

def tick(ax, p, q, k=1):
    m = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); dx, dy = q[0] - p[0], q[1] - p[1]; L = math.hypot(dx, dy)
    ux, uy = dx / L, dy / L; nx, ny = -uy, ux
    for j in range(k):
        off = (j - (k - 1) / 2) * 0.12
        c = (m[0] + off * ux, m[1] + off * uy)
        ax.plot([c[0] - 0.14 * nx, c[0] + 0.14 * nx], [c[1] - 0.14 * ny, c[1] + 0.14 * ny], color='k', lw=1.3)

def lab(ax, p, s, d):
    ax.text(p[0] + d[0], p[1] + d[1], s, fontsize=12, fontweight='bold', ha='center', va='center')

def cote(ax, p, q, s, d):
    m = ((p[0] + q[0]) / 2 + d[0], (p[1] + q[1]) / 2 + d[1])
    ax.text(m[0], m[1], s, fontsize=11, ha='center', va='center', color='#1F4E79')

def save(fig, ax, name, w, h):
    fig.set_size_inches(w / 2.54, h / 2.54)
    ax.set_xlim(0, w); ax.set_ylim(0, h); ax.set_aspect('equal'); ax.axis('off')
    fig.subplots_adjust(0, 0, 1, 1)
    fig.savefig(os.path.join(IMG, name), dpi=200)
    plt.close(fig)
    out[name] = {'w': round(w * PX), 'h': round(h * PX)}

# 1. Rectangle ABCD (8 cm × 6 cm) et carré EFGH (5 cm), croquis réduits
fig, ax = plt.subplots()
A, B, C, D = (0.8, 0.8), (5.6, 0.8), (5.6, 4.4), (0.8, 4.4)
poly(ax, [A, B, C, D])
for o, a, b in [(A, B, D), (B, C, A), (C, D, B), (D, A, C)]: angle(ax, o, a, b)
tick(ax, A, B, 2); tick(ax, D, C, 2); tick(ax, B, C, 1); tick(ax, A, D, 1)
for p, s, d in [(A, 'A', (-0.3, -0.3)), (B, 'B', (0.3, -0.3)), (C, 'C', (0.3, 0.3)), (D, 'D', (-0.3, 0.3))]: lab(ax, p, s, d)
cote(ax, A, B, '8 cm', (0, -0.45)); cote(ax, B, C, '6 cm', (0.75, 0))
E, F, G, H = (8.0, 0.8), (11.2, 0.8), (11.2, 4.0), (8.0, 4.0)
poly(ax, [E, F, G, H])
for o, a, b in [(E, F, H), (F, G, E), (G, H, F), (H, E, G)]: angle(ax, o, a, b)
for p, q in [(E, F), (F, G), (G, H), (H, E)]: tick(ax, p, q, 1)
for p, s, d in [(E, 'E', (-0.3, -0.3)), (F, 'F', (0.3, -0.3)), (G, 'G', (0.3, 0.3)), (H, 'H', (-0.3, 0.3))]: lab(ax, p, s, d)
cote(ax, E, F, '5 cm', (0, -0.45))
save(fig, ax, 'croquis_rect_carre.png', 12.4, 5.2)

# 2. Triangle IJK rectangle en I : IJ = 6 cm, IK = 4,5 cm (CM2)
fig, ax = plt.subplots()
I, J, K = (1.8, 0.8), (7.2, 0.8), (1.8, 4.6)
poly(ax, [I, J, K])
angle(ax, I, J, K)
for p, s, d in [(I, 'I', (-0.3, -0.3)), (J, 'J', (0.3, -0.3)), (K, 'K', (-0.3, 0.3))]: lab(ax, p, s, d)
cote(ax, I, J, '6 cm', (0, -0.45)); cote(ax, I, K, '4,5 cm', (-0.75, 0))
save(fig, ax, 'croquis_triangle.png', 8.1, 5.2)

# Longueurs de contrôle (vraies grandeurs)
out['controle'] = {
    'diagonale_rectangle_8x6': math.hypot(8, 6),
    'diagonale_carre_5': round(math.hypot(5, 5), 2),
    'JK_triangle_6_4.5': math.hypot(6, 4.5),
    'diagonale_rectangle_9x4': round(math.hypot(9, 4), 2),
}
print(json.dumps(out, ensure_ascii=False, indent=1))
