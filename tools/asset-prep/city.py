#!/usr/bin/env python3
"""Resizes the downloaded city photos (ambientCG facades, Poly Haven paving) and packs CC0 icons and smoke.
  python3 city.py <folder with the cloned repos>"""
import sys, os, json, glob, numpy as np
from PIL import Image
R = sys.argv[1]; A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets'); os.makedirs(A + '/city', exist_ok=True)
man = json.load(open(A + '/manifest.json')); man['city'] = {}
lin = lambda im: (((np.asarray(im.convert('RGB')) / 255.0) ** 2.2).reshape(-1, 3).mean(0)).round(4).tolist()
# colour photo (lights off), light map
F = {'glass': ('001', '002'), 'tower': ('021B', '021B'), 'brick': ('022B', '022B'), 'open': ('023B', '023B'), 'dark': ('024B', '024B'), 'block': ('025B', '025B'), 'warm': ('018A', '018B'), 'stone': ('019A', '019B')}
op = lambda n, w: Image.open(glob.glob(f'{R}/zuujis-cc0_ambientcg-materials-facade*/Facade{n}/1K-JPG/*_{w}.jpg')[0]).convert('RGB')
for k, (n, m) in F.items():
    c, e = op(n, 'Color'), op(m, 'Emission')
    c.save(f'{A}/city/{k}.webp', quality=84); e.resize((768, 768), Image.LANCZOS).save(f'{A}/city/{k}_lit.webp', quality=80); man['city'][k] = lin(c)
for k, p in {'pavers': 'large_grey_tiles', 'street': 'concrete_floor_worn_02', 'concrete': 'concrete_wall_006'}.items():
    c = Image.open(glob.glob(f'{R}/*/{p}/1k/*_diff_1k.jpg')[0]).convert('RGB'); c.save(f'{A}/city/{k}.webp', quality=82); man['city'][k] = lin(c)
s = Image.open(glob.glob(f'{R}/kenney2d/**/iconsDouble.png', recursive=True)[0]).convert('RGBA'); at = Image.new('RGBA', (512, 512))
for i, (x, y) in enumerate([(5, 0), (4, 4), (5, 4), (14, 4), (7, 5), (4, 5), (0, 8), (0, 9), (17, 9), (18, 9), (19, 9), (20, 9), (9, 10), (6, 10), (14, 3), (17, 7)]):
    at.paste(s.crop((x * 128, y * 128, x * 128 + 128, y * 128 + 128)), (i % 4 * 128, i // 4 * 128))
at.getchannel('A').save(f'{A}/city/icons.png')
Image.open(sorted(glob.glob(f'{R}/kenney2d/smoke-particle-assets/**/whitePuff*.png', recursive=True))[4]).convert('RGBA').resize((256, 256), Image.LANCZOS).save(f'{A}/fx/puff.png')
json.dump(man, open(A + '/manifest.json', 'w'), separators=(',', ':')); print(man['city'])
