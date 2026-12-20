// Texture loading: real CC0 photo textures (embedded) + procedural textures
// generated on the client (the same trick Slow Roads uses to stay small).
import * as THREE from 'three';
import { TEX } from './assets.js';
import { mulberry32 } from './noise.js';

function periodicNoise(size, period, seed) {
  // tileable value noise, returns Float32Array size*size in [0,1]
  const rnd = mulberry32(seed);
  const lat = new Float32Array(period * period);
  for (let i = 0; i < lat.length; i++) lat[i] = rnd();
  const out = new Float32Array(size * size);
  const s = period / size;
  for (let y = 0; y < size; y++) {
    const fy = y * s, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
    const ya = (y0 % period) * period, yb = ((y0 + 1) % period) * period;
    for (let x = 0; x < size; x++) {
      const fx = x * s, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
      const xa = x0 % period, xb = (x0 + 1) % period;
      const a = lat[ya + xa], b = lat[ya + xb], c = lat[yb + xa], d = lat[yb + xb];
      out[y * size + x] = (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
    }
  }
  return out;
}

function fbmTile(size, basePeriod, oct, seed) {
  const out = new Float32Array(size * size);
  let amp = 1, norm = 0, p = basePeriod;
  for (let o = 0; o < oct; o++) {
    const n = periodicNoise(size, p, seed + o * 31);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    norm += amp; amp *= 0.5; p *= 2;
  }
  for (let i = 0; i < out.length; i++) out[i] /= norm;
  return out;
}

function canvasTex(size, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = size; c.height = opts.h || size;
  const g = c.getContext('2d');
  draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function fromField(g, w, h, fn) {
  const img = g.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    const c = fn(x, y);
    d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = c[3] === undefined ? 255 : c[3];
  }
  g.putImageData(img, 0, 0);
}

export function makeNoiseTexture() {
  const S = 256;
  const r = fbmTile(S, 4, 5, 11), gch = fbmTile(S, 8, 4, 22), b = fbmTile(S, 16, 3, 33), a = fbmTile(S, 2, 5, 44);
  return canvasTex(S, (g, w, h) => fromField(g, w, h, (x, y) => {
    const i = y * S + x;
    return [r[i] * 255, gch[i] * 255, b[i] * 255, 255];
  }), { srgb: false });
}

export function makeSandTexture() {
  const S = 512;
  const n = fbmTile(S, 8, 4, 5), grain = periodicNoise(S, 256, 6);
  return canvasTex(S, (g, w, h) => fromField(g, w, h, (x, y) => {
    const i = y * S + x;
    const ripple = Math.sin(((x + n[i] * 60) / S) * Math.PI * 2 * 14 + (y / S) * Math.PI * 2 * 2) * 0.5 + 0.5;
    const v = 0.62 + ripple * 0.16 + (grain[i] - 0.5) * 0.18 + (n[i] - 0.5) * 0.2;
    const c = Math.max(0, Math.min(1, v)) * 255;
    return [c, c * 0.96, c * 0.9];
  }));
}

export function makeSnowTexture() {
  const S = 512;
  const n = fbmTile(S, 4, 5, 71), spark = periodicNoise(S, 256, 72);
  return canvasTex(S, (g, w, h) => fromField(g, w, h, (x, y) => {
    const i = y * S + x;
    let v = 0.86 + (n[i] - 0.5) * 0.18;
    if (spark[i] > 0.93) v = 1.0;
    const c = Math.min(1, v) * 255;
    return [c * 0.97, c * 0.985, c];
  }));
}

export function makeSaltTexture() {
  // tileable voronoi crust: white plates, red cracks
  const S = 512, G = 10, rnd = mulberry32(99);
  const pts = [];
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) pts.push([(i + 0.15 + rnd() * 0.7) / G, (j + 0.15 + rnd() * 0.7) / G, rnd()]);
  const n = fbmTile(S, 8, 3, 98);
  return canvasTex(S, (g, w, h) => fromField(g, w, h, (x, y) => {
    const u = x / S, v = y / S;
    const ci = Math.floor(u * G), cj = Math.floor(v * G);
    let d1 = 9, d2 = 9, sh = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = (ci + di + G) % G, jj = (cj + dj + G) % G;
      const p = pts[jj * G + ii];
      let dx = p[0] - u, dy = p[1] - v;
      dx -= Math.round(dx); dy -= Math.round(dy); // wrap => tileable
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < d1) { d2 = d1; d1 = d; sh = p[2]; } else if (d < d2) d2 = d;
    }
    const edge = (d2 - d1) * G;
    const crack = Math.max(0, 1 - edge / 0.09);
    const i = y * S + x;
    const base = 0.9 + sh * 0.08 + (n[i] - 0.5) * 0.12;
    const r = base * (1 - crack) + 0.7 * crack;
    const gg = base * (1 - crack) + 0.25 * crack;
    const b = base * (1 - crack) + 0.17 * crack;
    return [Math.min(1, r) * 255, Math.min(1, gg) * 250, Math.min(1, b) * 248];
  }));
}

export function makeBarkTexture() {
  const S = 256;
  const n = fbmTile(S, 4, 4, 51), f = periodicNoise(S, 64, 52);
  return canvasTex(S, (g, w, h) => fromField(g, w, h, (x, y) => {
    const i = y * S + x;
    const xs = (x + n[i] * 30) / S;
    const groove = Math.pow(Math.abs(Math.sin(xs * Math.PI * 2 * 9)), 0.6);
    const v = 0.35 + groove * 0.45 + (f[i] - 0.5) * 0.2;
    return [v * 200, v * 140, v * 95];
  }));
}

export function makeFernTexture() {
  return canvasTex(256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rnd = mulberry32(7);
    for (let k = 0; k < 7; k++) {
      const ang = -Math.PI / 2 + (k - 3) * 0.32;
      const len = 105 + rnd() * 20;
      g.save(); g.translate(w / 2, h - 4); g.rotate(ang + Math.PI / 2);
      const col = `hsl(${95 + rnd() * 30},${45 + rnd() * 20}%,${26 + rnd() * 14}%)`;
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-8, -len * 0.5, 0, -len * 2.1); g.stroke();
      for (let t = 0.1; t < 1; t += 0.06) {
        const y = -len * 2.1 * t, s = (1 - t) * 26 + 4;
        g.beginPath(); g.ellipse(-s * 0.55, y, s * 0.6, 3.2, -0.5, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(s * 0.55, y, s * 0.6, 3.2, 0.5, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    }
  });
}

export function makeGlowTexture() {
  return canvasTex(64, (g, w) => {
    const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.6)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, w);
  });
}

export function loadImageTex(loader, url, { srgb = true, repeat = true } = {}) {
  return new Promise((resolve) => {
    loader.load(url, (t) => {
      if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      resolve(t);
    }, undefined, () => resolve(null));
  });
}

// mean linear luminance -> gain that brings the texture to an average of 0.5
function measureGain(img) {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0, 32, 32);
    const d = g.getImageData(0, 0, 32, 32).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) {
      const lin = (v) => Math.pow(v / 255, 2.2);
      sum += 0.299 * lin(d[i]) + 0.587 * lin(d[i + 1]) + 0.114 * lin(d[i + 2]);
    }
    const mean = sum / (d.length / 4);
    return Math.min(14, Math.max(0.5, 0.5 / Math.max(mean, 0.005)));
  } catch (e) { return 1; }
}

export async function loadAllTextures(renderer) {
  const loader = new THREE.TextureLoader();
  const names = Object.keys(TEX);
  const loaded = await Promise.all(names.map((k) => loadImageTex(loader, TEX[k], { srgb: !k.includes('normal') })));
  const T = {};
  names.forEach((k, i) => { T[k] = loaded[i]; });
  T.noise = makeNoiseTexture();
  T.sand = makeSandTexture();
  T.snow = makeSnowTexture();
  T.salt = makeSaltTexture();
  T.bark = makeBarkTexture();
  T.fern = makeFernTexture();
  T.glow = makeGlowTexture();
  // fallbacks if any image failed to decode
  for (const k of names) if (!T[k]) T[k] = T.sand;
  for (const k in T) if (T[k] && T[k].image) T[k].userData.gain = measureGain(T[k].image);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  for (const k in T) if (T[k]) { T[k].anisotropy = aniso; T[k].needsUpdate = true; }
  return T;
}
