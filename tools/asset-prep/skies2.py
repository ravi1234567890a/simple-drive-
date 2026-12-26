#!/usr/bin/env python3
"""Adds extra Poly Haven HDR skies (full HDRIs, not "pure sky" ones) to assets/sky and the manifest.
  python3 tools/asset-prep/skies2.py <folder holding the cloned zuujis-cc0/polyhaven-hdris-* repos>
Same treatment as images.py: only the sky half is kept, exposure-matched and tone-mapped. Nothing is drawn."""
import sys, os, glob, json
import numpy as np, cv2
from PIL import Image
SRC = sys.argv[1]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets')
# name: (median exposure target, night, star boost: gamma on the bright points so the Milky Way reads at night)
SKIES = {'rogland_clear_night': (0.045, True, 1.0), 'dikhololo_night': (0.05, True, 1.0)}
SKIES.update(json.loads(os.environ.get('EXTRA_SKIES', '{}')))
def aces(x):
    a, b, c, d, e = 2.51, 0.03, 2.43, 0.59, 0.14
    return np.clip((x * (a * x + b)) / (x * (c * x + d) + e), 0, 1)
man = json.load(open(f'{OUT}/manifest.json'))
for name, (target, night, _) in SKIES.items():
    f = glob.glob(os.path.join(SRC, '**', f'{name}_2k.hdr'), recursive=True)[0]
    hdr = cv2.imread(f, cv2.IMREAD_ANYDEPTH | cv2.IMREAD_COLOR).astype(np.float32)[:, :, ::-1]
    H, W = hdr.shape[:2]; up = hdr[: H // 2]
    lum = up @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    k = target / max(1e-5, float(np.median(lum[: H // 4])))   # judged on the upper sky, away from horizon glow
    ldr = aces(up * k); g = ldr.mean(2, keepdims=True); ldr = np.clip(g + (ldr - g) * (1.0 if night else 1.25), 0, 1)
    Image.fromarray((ldr ** (1 / 2.2) * 255).astype(np.uint8)).save(f'{OUT}/sky/{name}.jpg', quality=90)
    blur = cv2.GaussianBlur(lum, (15, 15), 0); r, c = np.unravel_index(int(np.argmax(blur)), blur.shape)
    def band(e0, e1, da0=0, da1=180):
        r0, r1 = int(H / 2 * (1 - e1 / 90)), max(int(H / 2 * (1 - e0 / 90)), int(H / 2 * (1 - e1 / 90)) + 1)
        d = np.abs((np.arange(W) - c + W / 2) % W - W / 2) / W * 360
        return [round(float(x), 4) for x in ldr[r0:r1][:, (d >= da0) & (d <= da1)].reshape(-1, 3).mean(0)]
    man['sky'][name] = {'file': f'sky/{name}.jpg', 'az': round((c + 0.5) / W, 4), 'el': round(90 * (1 - (r + 0.5) / (H / 2)), 1),
                        'hazeSun': band(1, 5, 0, 35), 'haze': band(1, 5, 80, 180), 'zenith': band(40, 89), 'night': night}
    print(name, man['sky'][name])
json.dump(man, open(f'{OUT}/manifest.json', 'w'), separators=(',', ':'))
