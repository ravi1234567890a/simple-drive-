// Landmarks: every few kilometres something big beside the lane: a crashed capital ship half sunk in
// the ground, a crystal field, a meteor crater, an old rocket on its pad, or a giant statue.
// All of them are the downloaded CC0 models (Quaternius ships, Kenney Space Kit), placed and scaled.
import * as THREE from 'three';
import { DS } from './road.js';
import { mulberry32 } from './noise.js';

const KINDS = {
  wreck: { name: 'Crashed starship', models: ['ship_imperial', 'ship_zenith', 'ship_omen'] },
  crystals: { name: 'Crystal field', models: ['kenney_rock-crystalslargea', 'kenney_rock-crystalslargeb', 'kenney_rock-crystals'] },
  crater: { name: 'Meteor crater', models: ['kenney_craterlarge', 'kenney_meteor-detailed'] },
  rocket: { name: 'Old launch pad', models: ['kenney_rocket-basea', 'kenney_rocket-fuela', 'kenney_rocket-topa', 'kenney_rocket-finsa', 'prop_pad'] },
  statue: { name: 'Founders\u2019 statue', models: ['prop_statue', 'prop_pad'] },
};
export function landmarkModelKeys(planet) { const s = []; for (const k of planet.landmarks || []) s.push(...KINDS[k].models); return s; }

export class Landmarks {
  constructor(world) {
    this.w = world; this.list = []; this.live = new Map(); this.next = 260; this.n = 0;
    this.rng = mulberry32(world.seed * 13 + 5);
    this.kinds = world.planet.landmarks || [];
    this.onPass = null; this.colliders = [];
  }
  // plan landmarks along the lane as it is generated, keeping clear of towns and bridges
  _plan() {
    const r = this.w.road;
    while (this.kinds.length && this.next < r.count - 80) {
      const i = this.next; this.next += 560 + Math.floor(this.rng() * 420);
      let ok = true; for (let j = i - 60; j <= i + 60 && ok; j++) if (r.wide[j] > 0.5) ok = false;
      if (!ok) continue;
      const kind = this.kinds[this.n++ % this.kinds.length], side = this.rng() < 0.5 ? -1 : 1, off = (kind === 'wreck' ? 120 : kind === 'crater' ? 95 : 62) + this.rng() * 40;
      const h = r.hd[i], x = r.x[i] + Math.cos(h) * off * side, z = r.z[i] + Math.sin(h) * off * side;
      this.list.push({ i, kind, x, z, side, seed: Math.floor(this.rng() * 1e9), passed: false });
    }
  }
  update(riderIdx, view) {
    this._plan();
    for (const L of this.list) {
      const want = L.i < riderIdx + view / DS && L.i > riderIdx - 160;
      if (want && !this.live.has(L)) this.live.set(L, this._build(L));
      if (!want && this.live.has(L)) this._drop(L);
      if (!L.passed && riderIdx > L.i - 40 && riderIdx < L.i + 40) { L.passed = true; if (this.onPass) this.onPass(KINDS[L.kind].name); }
    }
  }
  _drop(L) {
    const g = this.live.get(L); this.w.group.remove(g); g.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
    this.live.delete(L); this.colliders = this.colliders.filter((c) => c.L !== L);
  }
  _build(L) {
    const w = this.w, M = w.models, rnd = mulberry32(L.seed), g = new THREE.Group(), ox = L.x, oz = L.z;
    g.position.set(ox, 0, oz); const y0 = w.groundAt(L.x, L.z), tint = w.planet.landmarkTint || '#d8cfc4';
    const put = (key, list, t) => { const md = M[key]; if (md && list.length) w._instances(g, md, list.map((p) => ({ ...p, s: p.h / md.size.y })), t || { tint }, ox, oz, 'mid'); return md; };
    const col = (x, z, r) => this.colliders.push({ L, x, z, r });
    if (L.kind === 'wreck') { // a capital ship nose-down in the ground, rolled over, with debris around it
      const key = KIND(L, 'wreck', rnd), md = M[key]; if (md) {
        const len = 150 + rnd() * 90, s = len / Math.max(md.size.x, md.size.z), hgt = md.size.y * s;
        put(key, [{ x: L.x, y: y0 - hgt * 0.38, z: L.z, h: hgt, yaw: rnd() * 6.28, tx: 0.12 + rnd() * 0.12, tz: (rnd() < 0.5 ? -1 : 1) * (0.35 + rnd() * 0.3), b: 1 }], { tint: '#9b9389' });
        col(L.x, L.z, len * 0.32);
        const deb = []; for (let k = 0; k < 9; k++) { const a = rnd() * 6.28, d = len * (0.35 + rnd() * 0.5), x = L.x + Math.cos(a) * d, z = L.z + Math.sin(a) * d; deb.push({ x, y: w.groundAt(x, z) - 0.6, z, h: 3 + rnd() * 7, yaw: rnd() * 6.28, tx: rnd() - 0.5, tz: rnd() - 0.5, b: 1 }); }
        put('kenney_rocket-fuela', deb.slice(0, 5), { tint: '#8d857c' }); put('kenney_rocket-finsa', deb.slice(5), { tint: '#8d857c' });
      }
    } else if (L.kind === 'crystals') { // a cluster of tall glowing crystals
      const big = [], small = [];
      for (let k = 0; k < 14; k++) { const a = rnd() * 6.28, d = rnd() * 38, x = L.x + Math.cos(a) * d, z = L.z + Math.sin(a) * d, hh = k < 4 ? 18 + rnd() * 16 : 4 + rnd() * 9; (k < 6 ? big : small).push({ x, y: w.groundAt(x, z) - hh * 0.08, z, h: hh, yaw: rnd() * 6.28, tx: (rnd() - 0.5) * 0.3, tz: (rnd() - 0.5) * 0.3, b: 1 }); if (k < 4) col(x, z, hh * 0.55); }
      const rt = { tint: new THREE.Color(w.planet.tint.rock).lerp(new THREE.Color('#ffffff'), 0.35).getStyle() }; put('kenney_rock-crystalslargea', big, rt); put('kenney_rock-crystalslargeb', small, rt);
    } else if (L.kind === 'crater') { // a wide bowl with the meteor still sitting in it
      const md = M.kenney_craterlarge; if (md) { const W = 70 + rnd() * 30; put('kenney_craterlarge', [{ x: L.x, y: y0 - 0.6, z: L.z, h: md.size.y * (W / md.size.x), yaw: rnd() * 6.28, b: 1 }], { tint: w.planet.tint.g1 }); }
      const mh = 9 + rnd() * 6; put('kenney_meteor-detailed', [{ x: L.x + 4, y: y0 - mh * 0.35, z: L.z - 3, h: mh, yaw: rnd() * 6.28, tx: 0.3, tz: 0.2, b: 0.8 }], { tint: '#6d625a' }); col(L.x + 4, L.z - 3, mh * 0.6);
    } else if (L.kind === 'rocket') { // a tall old rocket standing on its pad: base, fuel sections, nose
      const S = 9 + rnd() * 3, base = M['kenney_rocket-basea'], fuel = M['kenney_rocket-fuela'], top = M['kenney_rocket-topa'];
      if (base && fuel && top) {
        let y = y0; const at = (md, n) => { const r = { x: L.x, y, z: L.z, h: md.size.y * S, yaw: 0.4, b: 1 }; y += md.size.y * S; return r; };
        put('prop_pad', [{ x: L.x, y: y0 - 0.2, z: L.z, h: 1.2, yaw: 0, b: 1 }].map((p) => ({ ...p, h: (M.prop_pad ? M.prop_pad.size.y : 1) * S * 2.2 })));
        y += (M.prop_pad ? M.prop_pad.size.y * S * 2.2 : 0) - 0.3;
        put('kenney_rocket-basea', [at(base)]); const f = []; for (let k = 0; k < 4; k++) f.push(at(fuel)); put('kenney_rocket-fuela', f); put('kenney_rocket-topa', [at(top)]);
        col(L.x, L.z, base.size.x * S * 0.6);
      }
    } else if (L.kind === 'statue') {
      const md = M.prop_statue; if (md) { const H = 34 + rnd() * 10; put('prop_pad', [{ x: L.x, y: y0 - 0.2, z: L.z, h: 3, yaw: 0, b: 1 }].map((p) => ({ ...p, h: M.prop_pad ? M.prop_pad.size.y * 9 : 3 }))); put('prop_statue', [{ x: L.x, y: y0 + (M.prop_pad ? M.prop_pad.size.y * 9 : 0), z: L.z, h: H, yaw: Math.atan2(-(L.side), 0), b: 1 }]); col(L.x, L.z, md.size.x / md.size.y * H * 0.5 + 2); }
    }
    g.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); });
    w.group.add(g);
    return g;
  }
}
function KIND(L, k, rnd) { const m = KINDS[k].models; return m[Math.floor(rnd() * m.length)]; }
