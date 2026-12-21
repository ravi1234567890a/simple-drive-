#!/usr/bin/env python3
"""Converts the downloaded CC0 source images into game-ready files.

  python3 tools/process_images.py <src_root>

- Poly Haven ground/rock textures  -> assets/tex/<name>.webp (1024 px)
- Poly Haven HDR skies             -> assets/sky/<name>.jpg (tone-mapped) + sun position/colours
- three.js example sprites/noise   -> assets/fx/
Everything is only resized / re-encoded / tone-mapped; nothing is drawn or generated.
"""
import sys, os, glob, json
import numpy as np, cv2
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else '_src'
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets')

def find(name):
    hits = [p for p in glob.glob(os.path.join(SRC, '**', name), recursive=True)]
    if not hits: raise SystemExit('missing source: ' + name)
    return hits[0]

TEXTURES = ['aerial_sand', 'dense_sand', 'cliff_side', 'rocky_trail_02', 'leafy_grass', 'rocky_terrain_02', 'mud_forest',
            'aerial_rocks_02', 'stony_dirt_path', 'snow_01', 'snow_02', 'rock_boulder_dry', 'burned_ground_01', 'seaside_rock',
            'dark_rock_02', 'dark_rock', 'cracked_red_ground', 'mud_cracked_dry_03', 'dry_ground_01', 'red_sand', 'terrain_red_01', 'sparse_grass']
EXTRA = {'ice': 'Ice002_1K-JPG_Color.jpg', 'water_normal': 'waternormals.jpg'}
SKIES = {  # name: (file, exposure target, is_night)
    'quarry': ('quarry_01_1k.hdr', 0.55, False), 'kiara_dawn': ('kiara_1_dawn_1k.hdr', 0.5, False),
    'blouberg_sunrise': ('blouberg_sunrise_2_1k.hdr', 0.5, False),
    'spruit_sunrise': ('spruit_sunrise_1k.hdr', 0.45, False),
    'rooitou': ('rooitou_park_1k.hdr', 0.55, False), 'dikhololo_night': ('dikhololo_night_1k.hdr', 0.16, True),
    'moonless_night': ('moonless_golf_1k.hdr', 0.14, True),
}
FX = ['spark1.png', 'circle.png', 'snowflake1.png', 'rgb-256x256.png']

manifest = {'tex': {}, 'sky': {}}
os.makedirs(f'{OUT}/tex', exist_ok=True); os.makedirs(f'{OUT}/sky', exist_ok=True); os.makedirs(f'{OUT}/fx', exist_ok=True)

def lin(c): return (c / 255.0) ** 2.2

for name in TEXTURES + list(EXTRA):
    src = find(EXTRA.get(name, f'{name}_diff_1k.jpg'))
    im = Image.open(src).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    q = 82 if name != 'water_normal' else 90
    im.save(f'{OUT}/tex/{name}.webp', 'WEBP', quality=q, method=6)
    a = lin(np.asarray(im.resize((64, 64)), dtype=np.float32)).reshape(-1, 3).mean(0)
    manifest['tex'][name] = [round(float(x), 4) for x in a]

def aces(x):
    a, b, c, d, e = 2.51, 0.03, 2.43, 0.59, 0.14
    return np.clip((x * (a * x + b)) / (x * (c * x + d) + e), 0, 1)

for name, (f, target, night) in SKIES.items():
    hdr = cv2.imread(find(f), cv2.IMREAD_ANYDEPTH | cv2.IMREAD_COLOR).astype(np.float32)[:, :, ::-1]  # RGB
    H, W = hdr.shape[:2]
    lum = hdr @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    upper = lum[: H // 2]
    k = target / max(1e-4, float(np.median(upper)))
    ldr = aces(hdr * k) ** (1 / 2.2)
    out = (ldr * 255).astype(np.uint8)
    Image.fromarray(out).save(f'{OUT}/sky/{name}.jpg', quality=88)
    blur = cv2.GaussianBlur(upper, (15, 15), 0)
    r, c = np.unravel_index(int(np.argmax(blur)), blur.shape)
    u, v = (c + 0.5) / W, 1 - (r + 0.5) / H
    def band(e0, e1):  # mean linear colour between two elevations (degrees)
        r0, r1 = int(H / 2 - e1 / 180 * H), int(H / 2 - e0 / 180 * H)
        return [round(float(x), 4) for x in (ldr[r0:r1] ** 2.2).reshape(-1, 3).mean(0)]
    # how high do trees / buildings in the photo reach?  (they get hidden in haze)
    llum = ldr @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    ref = float(np.median(llum[int(H / 2 - 50 / 180 * H):int(H / 2 - 40 / 180 * H)]))
    mask_e = 3
    for e in range(2, 36):
        row = llum[int(H / 2 - e / 180 * H)]
        if (row < (0.35 if night else 0.62) * ref).mean() > 0.015: mask_e = e
    mask_e = min(30, mask_e + 3)
    mask_e = {'spruit_sunrise': 19}.get(name, mask_e)  # pylons/trees the detector misses (lit, not dark)
    manifest['sky'][name] = {'file': f'sky/{name}.jpg', 'sun': [round(u, 4), round(v, 4)], 'sunPeak': round(float(blur.max() / np.median(upper)), 1),
                             'mask': round(float(np.sin(np.radians(mask_e))), 3),
                             'horizon': band(mask_e, mask_e + 6), 'low': band(mask_e + 6, mask_e + 18), 'zenith': band(55, 89), 'night': night}

for f in FX:
    Image.open(find(f)).save(f'{OUT}/fx/{f.replace("rgb-256x256", "perlin")}')

with open(f'{OUT}/manifest.json', 'w') as fh: json.dump(manifest, fh, indent=1)
print('textures', len(manifest['tex']), 'skies', len(manifest['sky']))
