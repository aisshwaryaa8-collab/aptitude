"""Renders the site's gradient, wide and tall. Run: python scripts/make-gradient.py

White headings sit on the deep green area (left on wide screens, the middle on
phones). The script fails if white text would drop below 4.5:1 there.
"""
import os
import numpy as np
from PIL import Image

DEEP, TEAL, LEAF, LIME = (np.array(c, float) for c in
    [(0, 84, 62), (0, 96, 84), (52, 168, 83), (190, 212, 138)])


def smooth(a, b, t):
    t = np.clip((t - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return a * (1 - t[..., None]) + b * t[..., None]


def plane(w, h):
    y, x = np.mgrid[0:h, 0:w].astype(float)
    return x / w, y / h


def wide():
    u, v = plane(1600, 900)
    # Bend the plane so the colour bands fold like cloth instead of forming blobs.
    uw = u + 0.10 * np.sin(4.2 * v + 0.6) + 0.05 * np.sin(7.0 * v + 3.0 * u)
    vw = v + 0.16 * np.sin(3.6 * u + 1.1) + 0.05 * np.sin(8.0 * u - 2.0 * v)
    leaf = smooth(0.50, 0.86, uw)
    fold = np.exp(-(((uw - 0.86) + 0.55 * (vw - 0.5)) / 0.085) ** 2)
    lime = np.exp(-(((uw - 1.02) * 1.1) ** 2 + ((vw - 0.92) * 1.5) ** 2) / 0.045)
    lime += 0.55 * np.exp(-(((uw - 0.74) * 1.6) ** 2 + ((vw - 0.10) * 1.7) ** 2) / 0.05)
    return leaf, fold, lime, vw, (slice(None), slice(0, 720))


def tall():
    u, v = plane(800, 960)
    d = 0.55 * u + v + 0.05 * np.sin(5 * u + 1)      # lower right corner
    c = 0.85 * u - v + 0.04 * np.sin(6 * v)          # upper right corner
    low, high = smooth(1.08, 1.38, d), smooth(0.52, 0.80, c)
    fold = np.exp(-((d - 1.33) / 0.055) ** 2)
    lime = np.exp(-(((u - 1.0) * 1.3) ** 2 + ((v - 0.93) * 2.2) ** 2) / 0.05) + 0.8 * smooth(0.72, 0.9, c)
    return np.maximum(low, high), fold, lime, v, (slice(210, 700), slice(0, 700))


def render(name, leaf, fold, lime, vw, zone):
    h, w = leaf.shape
    img = mix(np.broadcast_to(DEEP, (h, w, 3)), TEAL, smooth(0.15, 0.95, vw) * (1 - leaf))
    img = mix(img, LEAF, leaf)
    img = mix(img, LIME, np.clip(lime, 0, 1) * leaf * 0.85)
    img = mix(img, TEAL, fold * 0.8)
    img = np.clip(img + np.random.default_rng(7).normal(0, 1.6, (h, w, 1)), 0, 255)

    s = img / 255
    lin = np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4)
    worst = (1.05 / (lin @ np.array([0.2126, 0.7152, 0.0722]) + 0.05))[zone].min()
    assert worst >= 4.5, f"{name}: white text contrast is only {worst:.2f} in the text zone"

    out = os.path.join(os.path.dirname(__file__), "..", "public", name)
    Image.fromarray(img.astype("uint8")).save(out, quality=88, method=6)
    print(f"{name}: text zone contrast >= {worst:.2f}, {os.path.getsize(out) // 1024} KB")


render("mesh.webp", *wide())
render("mesh-tall.webp", *tall())
