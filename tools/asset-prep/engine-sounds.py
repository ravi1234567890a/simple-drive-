#!/usr/bin/env python3
"""Speeder engine, boost and fly-by sounds from CC0 OpenGameArt recordings (zuujis-cc0 mirrors).
  python3 tools/asset-prep/engine-sounds.py <folder holding the cloned zuujis-cc0/opengameart-sound-effect-* repos>
Only trimmed, cross-faded into loops, filtered and levelled with ffmpeg; nothing is synthesised."""
import sys, os, glob, subprocess, numpy as np
R = sys.argv[1]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'amb'); SR = 44100
def find(p): return sorted(glob.glob(os.path.join(R, '*', p)))[0]
def load(f, a, d):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def loop(x, xf):  # the tail is cross-faded into the head, so the end runs straight on into the start
    n = int(SR * xf); w = np.linspace(0, 1, n); y = x[:-n].copy(); y[:n] = y[:n] * w + x[-n:] * (1 - w); return y
def fade(x, a=0.01, b=0.3):
    na, nb = int(SR * a), int(SR * b); x = x.copy(); x[:na] *= np.linspace(0, 1, na); x[-nb:] *= np.linspace(1, 0, nb); return x
def save(x, name, lufs, hp=30, lp=None):
    af = f'highpass=f={hp}' + (f',lowpass=f={lp}' if lp else '') + f',loudnorm=I={lufs}:TP=-2:LRA=7'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, '-ar', str(SR), '-map_metadata', '-1', '-c:a', 'libvorbis', '-q:a', '3', f'{OUT}/{name}.ogg'],
                   input=x.astype(np.float32).tobytes(), check=True); print(name, os.path.getsize(f'{OUT}/{name}.ogg') // 1024, 'KB')
save(loop(load(find('hovermobile-sfx/hovermobile_sfx_.wav'), 1.6, 4.6), 0.7), 'engine_hum', -22)       # Hovermobile SFX, Umplix
save(loop(load(find('rocket-engine/rocket_engine.001.wav'), 0.4, 5.2), 0.8), 'engine_boost', -22)      # Rocket Engine, theMinesAreShakin
save(fade(load(find('warp-engine-engage-sound/warp engine engage_0-16bit.wav'), 0, 4.2), 0.02, 1.2), 'boost_start', -20)  # Warp Engine Engage Sound, bart
save(fade(load(find('spaceshipsounds/SpaceShipsSounds/SpaceShip2.mp3'), 0, 2.6), 0.05, 0.6), 'flyby_small', -23, 60)   # SpaceShipSounds, Nia Mi
save(fade(load(find('spaceshipsounds/SpaceShipsSounds/SpaceShip1.mp3'), 0, 3.2), 0.1, 0.8), 'flyby_big', -23, 40)      # SpaceShipSounds, Nia Mi
save(fade(load(find('air-whoosh/whoosh2_0.wav'), 0, 1.25), 0.01, 0.4), 'whoosh', -22, 80)                              # Air whoosh, pyranostudios
