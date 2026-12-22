#!/usr/bin/env python3
"""Converts the downloaded CC0 source images into game-ready files.

  python3 tools/asset-prep/images.py <src_root>

- Poly Haven ground/rock textures  -> assets/tex/<name>.webp (1024 px)
- Poly Haven HDR skies             -> assets/sky/<name>.jpg (tone-mapped) + sun position/colours
- three.js example sprites/noise   -> assets/fx/
Everything is only resized / re-encoded / tone-mapped; nothing is drawn or generated.
"""
import sys, os, glob, json
import numpy as np, cv2
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else '_src'
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets')

def find(name):
    hits = [p for p in glob.glob(os.path.join(SRC, '**', name), recursive=True)]
    if not hits: raise SystemExit('missing source: ' + name)
    return hits[0]

TEXTURES = ['aerial_sand', 'dense_sand', 'cliff_side', 'rocky_trail_02', 'leafy_grass', 'rocky_terrain_02', 'mud_forest',
            'aerial_rocks_02', 'stony_dirt_path', 'snow_01', 'snow_02', 'rock_boulder_dry', 'burned_ground_01', 'seaside_rock',
            'dark_rock_02', 'dark_rock', 'cracked_red_ground', 'mud_cracked_dry_03', 'dry_ground_01', 'red_sand', 'terrain_red_01', 'sparse_grass']
TEXTURES += ['sand_01', 'sand_03', 'white_plaster_rough_01', 'metal_plate_02', 'rocks_ground_05']
EXTRA = {'ice': 'Ice002_1K-JPG_Color.jpg', 'water_normal': 'waternormals.jpg'}
SKIES = {  # Poly Haven "pure sky" HDRIs: (exposure target for the median sky, is_night)
    'kloofendal_48d_partly_cloudy': (0.36, False), 'table_mountain_1': (0.36, False), 'kloofendal_43d_clear': (0.3, False),
    'sunflowers': (0.32, False), 'qwantani_late_afternoon': (0.3, False), 'qwantani_sunset': (0.19, False), 'qwantani_sunrise': (0.22, False),
    'qwantani_dusk_2': (0.22, False), 'qwantani_dawn': (0.28, False), 'belfast_sunset': (0.2, False), 'rosendal_park_sunset': (0.24, False),
    'wasteland_clouds': (0.26, False), 'qwantani_night': (0.05, True),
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

for name, (target, night) in SKIES.items():
    hdr = cv2.imread(find(f'{name}_puresky_2k.hdr'), cv2.IMREAD_ANYDEPTH | cv2.IMREAD_COLOR).astype(np.float32)[:, :, ::-1]
    H, W = hdr.shape[:2]
    up = hdr[: H // 2]                       # only the sky half is kept
    lum = up @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    k = target / max(1e-5, float(np.median(lum)))
    ldr = aces(up * k)
    g = ldr.mean(2, keepdims=True); ldr = np.clip(g + (ldr - g) * (1.0 if night else 1.25), 0, 1)
    Image.fromarray((ldr ** (1 / 2.2) * 255).astype(np.uint8)).save(f'{OUT}/sky/{name}.jpg', quality=90)
    blur = cv2.GaussianBlur(lum, (15, 15), 0)
    r, c = np.unravel_index(int(np.argmax(blur)), blur.shape)
    def band(e0, e1, da0=0, da1=180):        # mean colour between elevations, by angle from the sun's azimuth
        r0, r1 = int(H / 2 * (1 - e1 / 90)), max(int(H / 2 * (1 - e0 / 90)), int(H / 2 * (1 - e1 / 90)) + 1)
        d = np.abs((np.arange(W) - c + W / 2) % W - W / 2) / W * 360
        return [round(float(x), 4) for x in ldr[r0:r1][:, (d >= da0) & (d <= da1)].reshape(-1, 3).mean(0)]
    manifest['sky'][name] = {'file': f'sky/{name}.jpg', 'az': round((c + 0.5) / W, 4), 'el': round(90 * (1 - (r + 0.5) / (H / 2)), 1),
                             'hazeSun': band(1, 5, 0, 35), 'haze': band(1, 5, 80, 180), 'zenith': band(40, 89), 'night': night}

# plant and tree sprites rendered from Poly Haven scans (tools/bake-plants)
manifest['veg'] = {}
for f in sorted(glob.glob(os.path.join(SRC, '**', 'veg', '*.json'), recursive=True)):
    n = os.path.basename(f)[:-5]
    if os.path.exists(f'{OUT}/veg/{n}.webp'):
        v = json.load(open(f)); im = np.asarray(Image.open(f'{OUT}/veg/{n}.webp').convert('RGBA'), np.float32)
        a = im[..., 3:] / 255; v['avg'] = [round(float(x), 4) for x in ((im[..., :3] / 255) ** 2.2 * a).reshape(-1, 3).sum(0) / a.sum()]
        manifest['veg'][n] = v
Image.open(find('moon_1024.jpg')).convert('RGB').save(f'{OUT}/sky/moon.jpg', quality=90)

for f in FX:
    Image.open(find(f)).save(f'{OUT}/fx/{f.replace("rgb-256x256", "perlin")}')

with open(f'{OUT}/manifest.json', 'w') as fh: json.dump(manifest, fh, indent=1)
print('textures', len(manifest['tex']), 'skies', len(manifest['sky']))
