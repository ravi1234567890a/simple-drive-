#!/usr/bin/env python3
"""Adds more Poly Haven ground textures (1k diffuse, CC0) to assets/tex and their average colour to the manifest.
  python3 tools/asset-prep/tex2.py <folder holding the cloned zuujis-cc0/polyhaven-textures-* repos> name [name ...]
Only resized and re-encoded, the same way images.py does it."""
import sys, os, glob, json
import numpy as np
from PIL import Image
SRC, names = sys.argv[1], sys.argv[2:]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets')
man = json.load(open(f'{OUT}/manifest.json'))
for n in names:
    f = glob.glob(os.path.join(SRC, '**', f'{n}_diff_1k.jpg'), recursive=True)[0]
    im = Image.open(f).convert('RGB').resize((1024, 1024), Image.LANCZOS); im.save(f'{OUT}/tex/{n}.webp', 'WEBP', quality=82, method=6)
    a = ((np.asarray(im.resize((64, 64)), dtype=np.float32) / 255.0) ** 2.2).reshape(-1, 3).mean(0)
    man['tex'][n] = [round(float(x), 4) for x in a]; print(n, man['tex'][n], os.path.getsize(f'{OUT}/tex/{n}.webp') // 1024, 'KB')
json.dump(man, open(f'{OUT}/manifest.json', 'w'), separators=(',', ':'))
