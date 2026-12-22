#!/usr/bin/env python3
"""Turns the downloaded CC0 recordings into seamless loops, one-shots and evenly loud music.
  python3 sounds.py <folder with the cloned zuujis-cc0/opengameart-* repos>
Only trims, filters, cross-fades and levels the recordings; nothing is synthesised."""
import subprocess, sys, os, glob, json, numpy as np, pyloudnorm as pn
from scipy import signal
R = sys.argv[1]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets'); SR = 44100
SE = 'zuujis-cc0_opengameart-sound-effect'
def find(p):
    h = sorted(glob.glob(os.path.join(R, p))); assert h, p; return h[0]
def load(f, a=0, d=None, ch=1):
    c = ['ffmpeg', '-v', 'error', '-ss', str(a)] + (['-t', str(d)] if d else []) + ['-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, np.float32).astype(np.float64).reshape(-1, ch).squeeze()
def filt(x, lo=40, hi=None):
    x = signal.sosfiltfilt(signal.butter(2, lo, 'highpass', fs=SR, output='sos'), x)
    return signal.sosfiltfilt(signal.butter(2, hi, 'lowpass', fs=SR, output='sos'), x) if hi else x
def level(x, L=-26, peak=0.7):
    x = x * 10 ** ((L - pn.Meter(SR).integrated_loudness(x)) / 20)
    return np.tanh(x / peak) * peak   # rounds off the odd click or drip that sticks out
def save(x, path, q=2):
    os.makedirs(os.path.dirname(f'{OUT}/{path}'), exist_ok=True); ch = 1 if x.ndim == 1 else x.shape[1]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-map_metadata', '-1', '-c:a', 'libvorbis', '-q:a', str(q), f'{OUT}/{path}'], input=x.astype(np.float32).tobytes(), check=True)
def even(x, w=1.5, k=0.7):  # calms gusts and passing swells so a loop never jumps out
    e = np.sqrt(signal.fftconvolve(x ** 2, np.ones(int(SR * w)) / (SR * w), 'same').clip(1e-12)); return x * (np.median(e) / e) ** k
# name: (file, start, length, crossfade, low cut, high cut, evening)
BEDS = {
 'rain_soft': (f'{SE}-8/amb-rain-loop-1/*.wav', 2, 59, 4, 120, 9000, .5), 'rain_hard': (f'{SE}/amb-rain-loop-2/amb_rain2.ogg', 30, 67, 4, 90, 9000, .5),
 'rain_roof': (f'{SE}-11/rain-gutter-loop/*.mp3', 1, 53, 4, 90, 3500, .5),
 'birds_a': (f'{SE}-11/forest-bird-sounds/forest_birds/Forest Birds/Raw/Forest 2.wav', 2, 61, 5, 500, 9000, .4), 'birds_b': (f'{SE}-9/amb-morning-sounds-perfect-loop/amb_morning.wav', 1, 55, 5, 250, 9000, .4),
 'crickets_a': (f'{SE}-11/cricket-sounds/*.wav', 2, 31, 3, 1800, 9000, .4), 'crickets_b': (f'{SE}-10/sound-effects-pack/*/Ambience/night-crickets*.wav', 6, 67, 5, 1500, 9000, .5),
 'wind_low': (f'{SE}-8/storm-arwen-2022/*.flac', 12, 71, 6, 55, 900, .6), 'wind_high': (f'{SE}-12/wind1/wind1.wav', 0, 53, 5, 200, 5000, .5),
 'water': (f'{SE}-10/sea-and-river-wave-sounds/*.mp3', 40, 61, 5, 120, 6000, .5),
 'rumble': (f'{SE}-6/underwater-or-space-engine-rumble/deep_rumble.ogg', 2, 71, 6, 32, 400, .3), 'embers': (f'{SE}-9/fireplace-sound-loop/fire.wav', 0, 25, 3, 500, 9000, .3),
 'town': (f'{SE}-10/misc-sfx-pack/SFX/SFX/StreetAmbience (2).ogg', .5, 21, 3, 120, 1600, .7)}
info = {}
for n, (p, a, L, xf, lo, hi, ev) in BEDS.items():
    x = even(filt(load(find(p), a, L + xf), lo, hi), k=ev); k = int(SR * xf); N = len(x) - k; t = np.linspace(0, np.pi / 2, k)
    y = x[:N].copy(); y[:k] = x[:k] * np.sin(t) + x[N:N + k] * np.cos(t); y = level(y)
    save(y, f'amb/{n}.ogg'); info[n] = round(N / SR, 1)
def shot(x, n, a, b, L=-24):
    a, b = int(a * SR), int(b * SR); x = x.copy(); x[:a] *= np.sin(np.linspace(0, np.pi / 2, a)) ** 2; x[-b:] *= np.cos(np.linspace(0, np.pi / 2, b)) ** 2
    x = x * 10 ** ((L - 20 * np.log10(np.sqrt(np.mean(x ** 2)))) / 20); save(np.tanh(x / .7) * .7, f'amb/{n}.ogg'); info[n] = round(len(x) / SR, 1)
shot(filt(load(find(f'{SE}-9/rain-long-thunder/*.ogg'), 20.5), 28, 420), 'thunder', 2.2, 9)
fb = f'{SE}-11/forest-bird-sounds/forest_birds/Forest Birds/Forest Birds '
for i, k in enumerate((2, 4, 5, 7)): shot(filt(load(find(f'{fb}{k}.wav')), 1100, 8000), f'bird_{i + 1}', .15, .5)
b = find(f'{SE}-10/ambient-bird-sounds/*.ogg')
for i, (a, d) in enumerate(((.4, 4.2), (14.6, 3), (23.6, 4))): shot(filt(load(b, a, d), 1500, 8000), f'bird_{i + 5}', .2, .6)
shot(filt(load(find(f'{SE}-10/pleasing-bell-sound-effect/*.wav')), 100, 5000), 'chime', .02, .5)
M = 'zuujis-cc0_opengameart-music'; lo = f'{M}-19/lo-fi-and-chill-collection/**/*'; sad = f'{M}-23/sad-lo-fi-lofi-collectioni/**/*'; hap = f'{M}-17/happy-lo-fi-lofi-collection/**/*'
MUSIC = {'first_snow': lo + 'First Snow*', 'morning_coffee': lo + 'Morning Coffee*', 'snow_drift': lo + 'Snow Drift*', 'stuck_inside': lo + 'Glad To Be*', 'two_hour_delay': lo + '2 Hour*', 'everything': lo + 'Everything You*', 'something_air': lo + 'Something In*',
 'a_little_shade': lo + 'A Little Shade*', 'fire_place': sad + 'Fire Place*', 'winter_blues': sad + 'Winter Blues*', 'yesterday': sad + 'Yesterday*', 'letting_go': hap + 'Letting Go*', 'clouds': hap + 'Clouds*', 'chill_inspired': f'{M}-47/chill-lofi-inspired-loop-edit/*'}
def g2(p): return sorted(f for f in glob.glob(os.path.join(R, p), recursive=True) if f.endswith('.ogg'))[0]
for n, p in MUSIC.items():
    x = load(g2(p), ch=2); e = np.abs(x).max(1) > 10 ** (-55 / 20); i = np.flatnonzero(e); x = x[i[0]:i[-1]].copy()
    f = int(SR * 4); x[-f:] *= np.cos(np.linspace(0, np.pi / 2, f))[:, None]; f = int(SR * 1.5); x[:f] *= np.sin(np.linspace(0, np.pi / 2, f))[:, None]
    x *= 10 ** ((-21 - pn.Meter(SR).integrated_loudness(x)) / 20); save(np.tanh(x / .9) * .9, f'music/lofi_{n}.ogg', 1.5); info['lofi_' + n] = round(len(x) / SR, 1)
# bring the older space tracks to the same loudness
for n in ('out_there', 'calm_track', 'desert_plains', 'krank_space', 'krank_summer'):
    f = f'{OUT}/music/{n}.ogg'; x = load(f, ch=2); L = pn.Meter(SR).integrated_loudness(x)
    if abs(L + 21) > .5: x = x * 10 ** ((-21 - L) / 20); save(np.tanh(x / .9) * .9, f'music/{n}.ogg', 1.5)
    info[n] = round(len(x) / SR, 1)
print(json.dumps(info))
