// The hover lane: an endless, seeded, non-branching path generated ahead of the rider.
import { Simplex2, clamp, smoothstep, mulberry32 } from './noise.js';

export const ROAD_HALF = 6.6;        // half width: two hover lanes
export const LANE = 3.2;             // lane centre offset from the middle
export const SHOULDER = 2.6;         // dithered fade on each side
export const MAXWIDE = 64;           // extra flat ground around towns
export const CITY_LEN = 235;         // points (940 m)
export const TOWN_LEN = 110;         // points (440 m)
export const CORE = ROAD_HALF + SHOULDER + 1.8; // terrain is perfectly flat inside this
export const BLEND = 40;             // then blends back to natural terrain
export const DS = 4;
export const DECK = ROAD_HALF + SHOULDER + 0.6; // half width of a bridge deck                 // metres between path points
const CELL = 64;
const MAX_GRADE = 0.11;

export class Road {
  constructor(hf, planet, seed, curviness) {
    const cap = 600000; // 2400 km of road before we'd run out
    this.cap = cap;
    this.x = new Float64Array(cap);
    this.z = new Float64Array(cap);
    this.y = new Float32Array(cap);
    this.hd = new Float32Array(cap);
    this.mark = new Int32Array(cap);
    this.wide = new Float32Array(cap);
    this.raw = new Uint8Array(cap);      // the lane is high above the ground (or over water) here
    this.br = new Float32Array(cap);     // bridge: 0 = on the ground, 1 = a deck on pillars
    this.towns = [];
    this.trng = mulberry32(seed * 7 + 3);
    this.nextTown = 620;
    this.stamp = 1;
    this.count = 0;
    this.hf = hf;
    this.n = new Simplex2(seed + 77);
    this.curv = curviness;
    this.grid = new Map();
    this.floor = -1e9;
    const t = planet.terrain;
    if (t.water === 'water') this.floor = t.level + 0.9;
    if (t.water === 'ice') this.floor = t.level + 0.35;
    if (t.water === 'lava') this.floor = t.level + 6;
    this.liquid = t.water ? t.level : null;
    const tw = planet.town || {}; this.gap = tw.gap || [430, 320]; this.allCities = !!tw.cities; this.cityLen = tw.cityLen || CITY_LEN; if (tw.first) this.nextTown = tw.first;
    this.onExtend = null;
    this._near = { d: 1e9, y: 0, i: 0, t: 0, side: 0 };
  }

  headingAt(s) {
    const n = this.n, c = this.curv;
    let h = 0.95 * n.noise(s / 1100, 0.5) + 0.5 * (0.4 + c) * n.noise(s / 330, 3.1) + 0.24 * c * n.noise(s / 105, 7.3);
    if (c > 0.9) h += 0.14 * n.noise(s / 46, 9.9);
    return 1.1 * Math.tanh(h * (0.35 + c * 0.9));
  }

  townAt(i) {
    for (const t of this.towns) if (i >= t.i0 && i <= t.i1) return t;
    return null;
  }

  extendTo(nTo) {
    nTo = Math.min(nTo, this.cap - 2);
    if (nTo <= this.count) return;
    const start = this.count;
    const H = this.hf.H;
    for (let i = start; i < nTo; i++) {
      if (i === this.nextTown) {
        const city = this.allCities || this.towns.length % 2 === 0, len = city ? this.cityLen : TOWN_LEN; // cities and small towns take turns
        this.towns.push({ id: this.towns.length, i0: i, i1: i + len, city, port: this.trng() < 0.6, seed: Math.floor(this.trng() * 1e9) });
        this.nextTown = i + len + this.gap[0] + Math.floor(this.trng() * this.gap[1]);
      }
      const tw = this.towns.length ? this.towns[this.towns.length - 1] : null;
      let wd = 0;
      if (tw && i >= tw.i0 && i <= tw.i1) wd = MAXWIDE * smoothstep(tw.i0, tw.i0 + 22, i) * smoothstep(tw.i1, tw.i1 - 22, i);
      this.wide[i] = wd;
      const h = this.headingAt(i * DS);
      let x = 0, z = 0;
      if (i > 0) { x = this.x[i - 1] + Math.sin(h) * DS; z = this.z[i - 1] - Math.cos(h) * DS; }
      const ax = x + Math.sin(h) * 36, az = z - Math.cos(h) * 36;
      const T = H(x, z) * 0.45 + H(ax, az) * 0.4 + H(x + Math.cos(h) * 12, z + Math.sin(h) * 12) * 0.075 + H(x - Math.cos(h) * 12, z - Math.sin(h) * 12) * 0.075 + 0.4;
      let y;
      if (i === 0) y = T;
      else {
        const yp = this.y[i - 1];
        y = yp + clamp((T - yp) * (wd > 1 ? 0.02 : 0.11), -MAX_GRADE * DS, MAX_GRADE * DS);
      }
      if (y < this.floor) y = this.floor;
      const hc = H(x, z); // a gully or lake under the lane gets a bridge instead of a raised bank
      this.raw[i] = (wd < 1 && (y - hc > 7.5 || (this.liquid !== null && hc < this.liquid + 0.4 && y - hc > 1.5))) ? 1 : 0;
      this.x[i] = x; this.z[i] = z; this.y[i] = y; this.hd[i] = h;
      if (i > 0) this._insert(i - 1);
    }
    this.count = nTo;
    // smooth the bridge flag: short dips stay bridged, and decks reach a little past the drop on each end
    for (let i = Math.max(0, start - 16); i < nTo - 8; i++) {
      let m = 0;
      for (let j = Math.max(0, i - 8); j <= Math.min(nTo - 1, i + 8); j++) if (this.raw[j]) { m = Math.max(m, 1 - Math.abs(j - i) / 9); }
      this.br[i] = m;
    }
    for (let i = Math.max(0, start - 16); i < nTo - 8; i++) if (this.br[i] > 0 && this.br[i] < 1) { // spans shorter than ~40 m between bridges are joined
      let a = i, b = i; while (a > 0 && this.br[a] < 1 && i - a < 12) a--; while (b < nTo - 9 && this.br[b] < 1 && b - i < 12) b++;
      if (this.br[a] >= 1 && this.br[b] >= 1) this.br[i] = 1;
    }
    if (this.onExtend && start > 1) {
      let minx = 1e18, minz = 1e18, maxx = -1e18, maxz = -1e18;
      for (let i = start - 1; i < nTo; i++) {
        if (this.x[i] < minx) minx = this.x[i]; if (this.x[i] > maxx) maxx = this.x[i];
        if (this.z[i] < minz) minz = this.z[i]; if (this.z[i] > maxz) maxz = this.z[i];
      }
      const m = CORE + BLEND + MAXWIDE + 4;
      this.onExtend(minx - m, minz - m, maxx + m, maxz + m);
    }
  }

  _key(cx, cz) { return (cx + 1000000) * 2000003 + (cz + 1000000); }

  _insert(k) {
    const ax = this.x[k], az = this.z[k], bx = this.x[k + 1], bz = this.z[k + 1];
    const c0x = Math.floor(Math.min(ax, bx) / CELL), c1x = Math.floor(Math.max(ax, bx) / CELL);
    const c0z = Math.floor(Math.min(az, bz) / CELL), c1z = Math.floor(Math.max(az, bz) / CELL);
    for (let cx = c0x; cx <= c1x; cx++) for (let cz = c0z; cz <= c1z; cz++) {
      const key = this._key(cx, cz);
      let arr = this.grid.get(key);
      if (!arr) { arr = []; this.grid.set(key, arr); }
      arr.push(k);
    }
  }

  // unique segment indices whose cells overlap the rect
  segmentsInRect(minx, minz, maxx, maxz, out = []) {
    out.length = 0;
    const st = ++this.stamp;
    const c0x = Math.floor(minx / CELL), c1x = Math.floor(maxx / CELL);
    const c0z = Math.floor(minz / CELL), c1z = Math.floor(maxz / CELL);
    for (let cx = c0x; cx <= c1x; cx++) for (let cz = c0z; cz <= c1z; cz++) {
      const arr = this.grid.get(this._key(cx, cz));
      if (!arr) continue;
      for (let j = 0; j < arr.length; j++) { const k = arr[j]; if (this.mark[k] !== st) { this.mark[k] = st; out.push(k); } }
    }
    return out;
  }

  // nearest point on a given list of segments
  nearestIn(x, z, segs) {
    const r = this._near;
    r.d = 1e9; r.y = 0; r.i = -1; r.t = 0; r.side = 0;
    let best = 1e18;
    const X = this.x, Z = this.z;
    for (let j = 0; j < segs.length; j++) {
      const k = segs[j];
      const ax = X[k], az = Z[k];
      const dx = X[k + 1] - ax, dz = Z[k + 1] - az;
      const px = x - ax, pz = z - az;
      let t = (px * dx + pz * dz) / (dx * dx + dz * dz);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = px - dx * t, ez = pz - dz * t;
      const d2 = ex * ex + ez * ez;
      if (d2 < best) { best = d2; r.i = k; r.t = t; r.side = dx * pz - dz * px; }
    }
    if (r.i >= 0) {
      r.d = Math.sqrt(best);
      r.y = this.y[r.i] + (this.y[r.i + 1] - this.y[r.i]) * r.t;
    }
    return r;
  }

  _tmp = [];
  nearest(x, z) {
    const r = CELL * 2;
    const segs = this.segmentsInRect(x - r, z - r, x + r, z + r, this._tmp);
    return this.nearestIn(x, z, segs);
  }

  // final ground height (natural terrain blended into the flattened lane)
  heightWith(x, z, H, near) {
    if (near.i < 0) return H;
    const core = CORE + this.wide[near.i] + (this.wide[near.i + 1] - this.wide[near.i]) * near.t;
    if (near.d >= core + BLEND) return H;
    const ry = near.y - 0.15;
    let h;
    if (near.d <= core) h = ry;
    else h = ry + (H - ry) * smoothstep(core, core + BLEND, near.d);
    const b = this.bridgeAt(near); // under a bridge the ground keeps its own shape
    if (b > 0 && H < h) h += (H - h) * b * smoothstep(2.5, 7, ry - H);
    return h;
  }
  bridgeAt(near) { return near.i < 0 ? 0 : this.br[near.i] + (this.br[near.i + 1] - this.br[near.i]) * near.t; }

  groundAt(x, z) {
    const H = this.hf.H(x, z), near = this.nearest(x, z), g = this.heightWith(x, z, H, near);
    if (near.i >= 0 && near.d < DECK && this.bridgeAt(near) > 0.05) return Math.max(g, near.y - 0.15); // on the deck
    return g;
  }

  // local search around a hint index (cheap tracking for the rider)
  track(x, z, hint) {
    let best = 1e18, bi = hint;
    const lo = Math.max(0, hint - 60), hi = Math.min(this.count - 2, hint + 60);
    for (let k = lo; k <= hi; k++) {
      const dx = this.x[k] - x, dz = this.z[k] - z, d = dx * dx + dz * dz;
      if (d < best) { best = d; bi = k; }
    }
    if (best > 150 * 150) {
      // lost: coarse global scan with stride
      for (let k = 0; k < this.count - 1; k += 8) {
        const dx = this.x[k] - x, dz = this.z[k] - z, d = dx * dx + dz * dz;
        if (d < best) { best = d; bi = k; }
      }
    }
    return bi;
  }

  pointAt(i, out) {
    i = clamp(i, 0, this.count - 1);
    const k = Math.floor(i), f = i - k, k2 = Math.min(k + 1, this.count - 1);
    out.x = this.x[k] + (this.x[k2] - this.x[k]) * f;
    out.z = this.z[k] + (this.z[k2] - this.z[k]) * f;
    out.y = this.y[k] + (this.y[k2] - this.y[k]) * f;
    out.h = this.hd[k];
    return out;
  }
}
