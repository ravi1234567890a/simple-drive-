// Endless world: chunked terrain with distance LOD, the lane, CC0-model scenery, towns and colliders.
// Heavy work runs as small generator jobs inside a per-frame time budget (no hitches).
import * as THREE from 'three';
import { makeHeightFn } from './biomes.js';
import { Road, ROAD_HALF, SHOULDER, CORE, BLEND, DS, MAXWIDE } from './road.js';
import { makeTerrainMaterial, makeRoadMaterial, makeLiquidMaterial } from './materials.js';
import { MaterialBank } from './assets.js';
import { patch } from './look.js';
import { mulberry32, hash2, smoothstep } from './noise.js';

const CS = 256;
const BLOCK = 64;
const WRAP = 4096;

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();

export class World {
  constructor(scene, T, models, planet, seed, opts) {
    this.scene = scene; this.T = T; this.models = models; this.planet = planet; this.seed = seed; this.opts = opts;
    this.hf = makeHeightFn(planet, seed);
    this.road = new Road(this.hf, planet, seed, opts.curviness);
    this.road.onExtend = (a, b, c, d) => this._dirtyRect(a, b, c, d);
    this.group = new THREE.Group();
    scene.add(this.group);
    this.bank = new MaterialBank(T);
    this.terrainMat = makeTerrainMaterial(planet, T);
    this.roadMat = makeRoadMaterial(planet, T, ROAD_HALF / (ROAD_HALF + SHOULDER));
    this.glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(planet.marker).multiplyScalar(1.6), toneMapped: false, fog: false });
    this.postMat = patch(new THREE.MeshLambertMaterial({ color: 0xb9b0a4 }), null, 'std');
    this.postGeo = new THREE.CylinderGeometry(0.09, 0.13, 1.7, 6).translate(0, 0.85, 0);
    this.lightGeo = new THREE.SphereGeometry(0.17, 8, 6).translate(0, 1.8, 0);
    this.chunks = new Map();
    this.blocks = new Map();
    this.towns = new Map();
    this.onTown = null;
    if (planet.terrain.water) {
      this.liquidMat = makeLiquidMaterial(planet, T);
      const size = 2 * opts.view + 600;
      this.liquid = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 1, 1).rotateX(-Math.PI / 2), this.liquidMat);
      this.liquid.position.y = planet.terrain.level;
      this.liquid.frustumCulled = false;
      this.group.add(this.liquid);
    }
  }

  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      else if (o.isMesh && o.geometry && !o.userData.shared) o.geometry.dispose();
    });
    this.bank.dispose(); this.terrainMat.dispose(); this.roadMat.dispose(); this.postMat.dispose(); this.glowMat.dispose();
    this.postGeo.dispose(); this.lightGeo.dispose();
    if (this.liquidMat) this.liquidMat.dispose();
  }

  groundAt(x, z) {
    const g = this.road.groundAt(x, z);
    const t = this.planet.terrain;
    if (t.water) return Math.max(g, t.level + (t.water === 'lava' ? 0.6 : 0));
    return g;
  }
  liquidAt(x, z) {
    const t = this.planet.terrain;
    if (!t.water) return null;
    return this.road.groundAt(x, z) < t.level ? t.water : null;
  }

  _dirtyRect(minx, minz, maxx, maxz) {
    for (const ch of this.chunks.values()) {
      if (ch.ox > maxx || ch.ox + CS < minx || ch.oz > maxz || ch.oz + CS < minz) continue;
      ch.has.lod = -1; ch.has.far = ch.has.mid = ch.has.near = false; ch.stale = true;
    }
  }

  ensureRoad(riderIdx) {
    const need = riderIdx + Math.ceil((this.opts.view * 2.6) / DS) + 64;
    if (this.road.count < need) this.road.extendTo(need + 400);
  }

  update(px, pz, riderIdx, budgetMs, camX, camZ) {
    this.ensureRoad(riderIdx);
    const view = this.opts.view, o = this.opts;
    const c0x = Math.floor((px - view) / CS), c1x = Math.floor((px + view) / CS);
    const c0z = Math.floor((pz - view) / CS), c1z = Math.floor((pz + view) / CS);
    for (let cx = c0x; cx <= c1x; cx++) for (let cz = c0z; cz <= c1z; cz++) {
      const key = cx * 100003 + cz;
      if (this.chunks.has(key)) continue;
      const ox = cx * CS, oz = cz * CS;
      const dx = Math.max(ox - px, 0, px - (ox + CS)), dz = Math.max(oz - pz, 0, pz - (oz + CS));
      if (Math.hypot(dx, dz) > view) continue;
      this.chunks.set(key, { key, cx, cz, ox, oz, d: 0, mesh: null, task: null, has: { lod: -1, far: false, mid: false, near: false }, want: {}, layers: {} });
    }
    for (const ch of this.chunks.values()) {
      const dx = Math.max(ch.ox - px, 0, px - (ch.ox + CS)), dz = Math.max(ch.oz - pz, 0, pz - (ch.oz + CS));
      ch.d = Math.hypot(dx, dz);
      if (ch.d > view + 200) { this._dropChunk(ch); continue; }
      ch.want.lod = ch.d < o.lod0 ? 0 : ch.d < o.lod1 ? 1 : ch.d < o.lod2 ? 2 : 3;
      ch.want.far = ch.d < view * 0.95;
      ch.want.mid = ch.d < o.props;
      ch.want.near = ch.d < o.detail;
      if (ch.has.near && ch.d > o.detail + 80) this._dropLayer(ch, 'near');
      if (ch.has.mid && ch.d > o.props + 120) this._dropLayer(ch, 'mid');
    }
    this._updateBlocks(riderIdx);
    this._updateTowns(riderIdx);
    if (this.liquid) {
      const sx = Math.round(camX / 64) * 64, sz = Math.round(camZ / 64) * 64;
      this.liquid.position.x = sx; this.liquid.position.z = sz;
      this.liquidMat.uniforms.uOff.value.set(((sx % 2048) + 2048) % 2048, ((sz % 2048) + 2048) % 2048);
    }
    this._runJobs(budgetMs);
  }

  _needs(ch) {
    const w = ch.want, h = ch.has;
    if (h.lod !== w.lod) return 'terrain';
    if (w.far && !h.far) return 'far';
    if (w.mid && !h.mid) return 'mid';
    if (w.near && !h.near) return 'near';
    return null;
  }

  _runJobs(budgetMs) {
    const t0 = performance.now();
    let guard = 0;
    while (performance.now() - t0 < budgetMs && guard++ < 400) {
      if (this.active) {
        const r = this.active.task.next();
        if (r.done) { this.active.task = null; this.active = null; }
        continue;
      }
      let best = null, bd = 1e18;
      for (const ch of this.chunks.values()) {
        const need = this._needs(ch);
        if (!need) continue;
        let pr = ch.d;
        if (need === 'terrain' && ch.has.lod === -1) pr -= 400;
        if (need === 'near') pr += 60;
        if (need === 'far') pr += 150;
        if (pr < bd) { bd = pr; best = ch; best._need = need; }
      }
      if (!best) break;
      const ch = best;
      if (ch._need === 'terrain') {
        if (ch.stale) { this._dropLayer(ch, 'far'); this._dropLayer(ch, 'mid'); this._dropLayer(ch, 'near'); ch.stale = false; }
        ch.task = this._buildTerrain(ch, ch.want.lod);
      } else ch.task = this._buildLayer(ch, ch._need);
      this.active = ch;
    }
  }

  _dropLayer(ch, name) {
    const L = ch.layers[name];
    if (L) {
      this.group.remove(L.group);
      L.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
      delete ch.layers[name];
    }
    ch.has[name] = false;
  }
  _dropChunk(ch) {
    if (this.active === ch) this.active = null;
    if (ch.mesh) { this.group.remove(ch.mesh); ch.mesh.geometry.dispose(); }
    this._dropLayer(ch, 'far'); this._dropLayer(ch, 'mid'); this._dropLayer(ch, 'near');
    this.chunks.delete(ch.key);
  }

  *_buildTerrain(ch, lod) {
    const segs = this.opts.segs[lod], step = CS / segs, N = segs + 1, G = segs + 3;
    const road = this.road, H = this.hf.H, mask = this.hf.mask;
    const m = CORE + BLEND + MAXWIDE + step * 2;
    const list = road.segmentsInRect(ch.ox - m, ch.oz - m, ch.ox + CS + m, ch.oz + CS + m, []);
    const hs = new Float32Array(G * G);
    const auxA = new Float32Array(N * N * 2);
    const wantMask = !!this.planet.forestFar;
    for (let j = 0; j < G; j++) {
      const z = ch.oz + (j - 1) * step;
      for (let i = 0; i < G; i++) {
        const x = ch.ox + (i - 1) * step;
        const h0 = H(x, z);
        let h = h0, rd = 1e9;
        if (list.length) { const nr = road.nearestIn(x, z, list); h = road.heightWith(x, z, h0, nr); rd = nr.d; }
        hs[j * G + i] = h;
        if (i >= 1 && j >= 1 && i <= N && j <= N) {
          const k = ((j - 1) * N + (i - 1)) * 2;
          auxA[k] = 1 - smoothstep(CORE - 1, CORE + 7, rd);
          auxA[k + 1] = wantMask ? mask(x, z) : 0;
        }
      }
      if ((j & 3) === 3) yield;
    }
    const nv = N * N, ns = 4 * segs;
    const pos = new Float32Array((nv + ns + 4) * 3), nor = new Float32Array((nv + ns + 4) * 3);
    const wuv = new Float32Array((nv + ns + 4) * 2), aux = new Float32Array((nv + ns + 4) * 2);
    const bx = ((ch.ox % WRAP) + WRAP) % WRAP, bz = ((ch.oz % WRAP) + WRAP) % WRAP;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const v = j * N + i, g = (j + 1) * G + (i + 1);
      const lx = i * step, lz = j * step;
      pos[v * 3] = lx; pos[v * 3 + 1] = hs[g]; pos[v * 3 + 2] = lz;
      const dx = hs[g + 1] - hs[g - 1], dz = hs[g + G] - hs[g - G];
      const nx = -dx, ny = 2 * step, nz = -dz, il = 1 / Math.hypot(nx, ny, nz);
      nor[v * 3] = nx * il; nor[v * 3 + 1] = ny * il; nor[v * 3 + 2] = nz * il;
      wuv[v * 2] = bx + lx; wuv[v * 2 + 1] = bz + lz;
      aux[v * 2] = auxA[v * 2]; aux[v * 2 + 1] = auxA[v * 2 + 1];
    }
    yield;
    const idx = [];
    for (let j = 0; j < segs; j++) for (let i = 0; i < segs; i++) {
      const a = j * N + i, b = a + 1, c = a + N, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const ring = [];
    for (let i = 0; i < segs; i++) ring.push(i);
    for (let j = 0; j < segs; j++) ring.push(j * N + segs);
    for (let i = segs; i > 0; i--) ring.push(segs * N + i);
    for (let j = segs; j > 0; j--) ring.push(j * N);
    const depth = step * 1.5 + 3;
    let sv = nv;
    const first = sv;
    for (let r = 0; r < ring.length; r++) {
      const v = ring[r];
      pos[sv * 3] = pos[v * 3]; pos[sv * 3 + 1] = pos[v * 3 + 1] - depth; pos[sv * 3 + 2] = pos[v * 3 + 2];
      nor[sv * 3] = nor[v * 3]; nor[sv * 3 + 1] = nor[v * 3 + 1]; nor[sv * 3 + 2] = nor[v * 3 + 2];
      wuv[sv * 2] = wuv[v * 2]; wuv[sv * 2 + 1] = wuv[v * 2 + 1]; aux[sv * 2] = aux[v * 2]; aux[sv * 2 + 1] = aux[v * 2 + 1];
      sv++;
    }
    for (let r = 0; r < ring.length; r++) {
      const a = ring[r], b = ring[(r + 1) % ring.length];
      const as = first + r, bs = first + ((r + 1) % ring.length);
      idx.push(a, as, b, b, as, bs, a, b, as, b, bs, as);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, sv * 3), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor.subarray(0, sv * 3), 3));
    geo.setAttribute('wuv', new THREE.BufferAttribute(wuv.subarray(0, sv * 2), 2));
    geo.setAttribute('aux', new THREE.BufferAttribute(aux.subarray(0, sv * 2), 2));
    geo.setIndex(idx);
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, this.terrainMat);
    mesh.position.set(ch.ox, 0, ch.oz);
    mesh.receiveShadow = this.opts.shadows;
    mesh.matrixAutoUpdate = false; mesh.updateMatrix();
    if (ch.mesh) { this.group.remove(ch.mesh); ch.mesh.geometry.dispose(); }
    ch.mesh = mesh;
    this.group.add(mesh);
    ch.has.lod = lod;
  }

  // instanced CC0 models for one scenery layer of a chunk
  *_buildLayer(ch, layer) {
    const road = this.road, H = this.hf.H, mask = this.hf.mask, pl = this.planet;
    const types = pl.props.filter((t) => t.layer === layer);
    const margin = 60 + MAXWIDE;
    const list = road.segmentsInRect(ch.ox - margin, ch.oz - margin, ch.ox + CS + margin, ch.oz + CS + margin, []);
    const group = new THREE.Group();
    group.position.set(ch.ox, 0, ch.oz);
    const colliders = [];
    const area = (CS * CS) / 1e6;
    const water = pl.terrain.water ? pl.terrain.level : null;
    let work = 0;
    for (let ti = 0; ti < types.length; ti++) {
      const t = types[ti];
      const rng = mulberry32(hash2(ch.cx, ch.cz, this.seed * 31 + pl.props.indexOf(t) * 7919));
      const dens = t.layer === 'near' ? this.opts.density : Math.min(1.3, this.opts.density + 0.25);
      const expected = t.density * area * dens;
      let count = Math.floor(expected) + (rng() < expected % 1 ? 1 : 0);
      // verge plants hug the lane, where you actually see them
      const spots = [];
      if (t.verge) for (const k of list) {
        const px = road.x[k], pz = road.z[k];
        if (px < ch.ox - 45 || px > ch.ox + CS + 45 || pz < ch.oz - 45 || pz > ch.oz + CS + 45) continue;
        const vr = mulberry32(hash2(k, pl.props.indexOf(t), this.seed)), nn = t.verge * this.opts.density, h = road.hd[k];
        for (let i = 0; i < nn; i++) {
          const o = (t.clear + (t.reach || 34) * Math.pow(vr(), 1.8)) * (vr() < 0.5 ? -1 : 1), f = (vr() - 0.5) * DS;
          const x = px + Math.cos(h) * o + Math.sin(h) * f, z = pz + Math.sin(h) * o - Math.cos(h) * f;
          if (x >= ch.ox && x < ch.ox + CS && z >= ch.oz && z < ch.oz + CS) spots.push(x, z);
        }
      }
      const base = count; count += spots.length / 2;
      const P = t.m.map(() => []), fav = Math.floor(rng() * t.m.length);
      let gx = 0, gz = 0, gleft = 0;
      for (let k = 0; k < count; k++) {
        let x, z;
        if (k >= base && !gleft) { x = spots[(k - base) * 2]; z = spots[(k - base) * 2 + 1]; if (x === undefined) break; }
        else if (gleft > 0) { gleft--; x = gx + (rng() - 0.5) * 60; z = gz + (rng() - 0.5) * 60; }
        else { x = ch.ox + rng() * CS; z = ch.oz + rng() * CS; if (t.groups) { gx = x; gz = z; gleft = 1 + Math.floor(rng() * t.groups); count += gleft; } }
        const vi = (fav + (t.m.length > 1 && rng() < 0.35 ? 1 : 0)) % t.m.length; // at most two variants per chunk keeps draw calls down
        const yaw = rng() * Math.PI * 2, r1 = rng(), r2 = rng(), r3 = rng(), r4 = rng();
        if (x < ch.ox || x >= ch.ox + CS || z < ch.oz || z >= ch.oz + CS) continue;
        if (t.accept && r1 > t.accept(mask(x, z), 0.5 + 0.7 * this.road.n.noise(x * 0.021, z * 0.021))) continue; // patches, not an even sprinkle
        const nr = list.length ? road.nearestIn(x, z, list) : { d: 1e9, i: -1 };
        if (nr.d < t.clear) continue;
        if (nr.i >= 0 && road.wide[nr.i] > 1 && nr.d < CORE + road.wide[nr.i] + 12) continue; // keep towns clear
        const h0 = H(x, z);
        const y = nr.i >= 0 ? road.heightWith(x, z, h0, nr) : h0;
        if (water !== null && y < water + 0.4) continue;
        if (t.flat) {
          const sl = Math.hypot(H(x + 4, z) - H(x - 4, z), H(x, z + 4) - H(x, z - 4)) / 8;
          if (sl > 0.18) continue;
        }
        const md = this.models[t.m[vi]];
        if (!md) continue;
        const hgt = t.h[0] + (t.h[1] - t.h[0]) * Math.pow(r2, 1.5);
        const s = hgt / Math.max(0.01, md.size.y);
        const tilt = t.tilt || 0;
        let yb = y;
        if (t.col && hgt > 0.8) { // big rocks sit on the lowest ground under them, and never hang off cliffs
          const rr = 0.38 * Math.max(md.size.x, md.size.z) * s; let hi = y;
          for (let q = 0; q < 4; q++) { const qx = x + (q < 2 ? (q ? rr : -rr) : 0), qz = z + (q > 1 ? (q > 2 ? rr : -rr) : 0), qh = list.length ? road.heightWith(qx, qz, H(qx, qz), road.nearestIn(qx, qz, list)) : H(qx, qz); if (qh < yb) yb = qh; if (qh > hi) hi = qh; }
          if (hi - yb > hgt * 0.6 || (water !== null && yb < water + 0.3)) continue;
        }
        P[vi].push({ x, y: yb - (t.sink || 0) * hgt, z, s, yaw, tx: (r3 - 0.5) * tilt, tz: (r4 - 0.5) * tilt, b: 0.85 + r3 * 0.25 });
        if (t.collide) colliders.push({ x, z, r: t.collide * Math.max(md.size.x, md.size.z) * s + 0.3 });
        if ((++work & 63) === 0) yield;
      }
      for (let vi = 0; vi < t.m.length; vi++) {
        if (!P[vi].length) continue;
        this._instances(group, this.models[t.m[vi]], P[vi], t, ch.ox, ch.oz, layer);
      }
      yield;
    }
    group.matrixAutoUpdate = false; group.updateMatrix();
    this.group.add(group);
    if (ch.layers[layer]) this._dropLayer(ch, layer);
    ch.layers[layer] = { group, colliders };
    ch.has[layer] = true;
  }

  // t: { tint } plain multiply, { col } scale a scan's photo to this colour, { bright, frost } for plants
  _instances(group, md, list, t, ox, oz, layer) {
    const base = new THREE.Color(t.tint || '#ffffff'), ys = 1, shadow = layer !== 'near';
    if (t.col) {
      const g = md.avg || (md.avg = imgAvg(md.parts[0].map)), c = _c.set(t.col);
      base.setRGB(Math.min(6, c.r / g[0]), Math.min(6, c.g / g[1]), Math.min(6, c.b / g[2]));
      base.lerp(_c.setScalar((base.r + base.g + base.b) / 3), 0.25);
    }
    if (t.bright) base.setScalar(t.bright);
    if (t.frost) { base.b *= 1 + t.frost * 1.6; base.r *= 1 + t.frost * 0.5; base.g *= 1 + t.frost * 0.5; }
    for (const part of md.parts) {
      const im = new THREE.InstancedMesh(part.geometry, this.bank.get(part, layer === 'near'), list.length);
      im.userData.shared = true;
      for (let k = 0; k < list.length; k++) {
        const p = list[k];
        _p.set(p.x - ox, p.y, p.z - oz);
        _q.setFromEuler(_e.set(p.tx || 0, p.yaw, p.tz || 0));
        const s = p.s * ys;
        _s.set(s, s, s);
        _m.compose(_p, _q, _s);
        im.setMatrixAt(k, _m);
        im.setColorAt(k, _c.copy(base).multiplyScalar(p.b || 1));
      }
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      im.castShadow = this.opts.shadows && shadow;
      im.receiveShadow = this.opts.shadows && !part.veg;
      im.matrixAutoUpdate = false; im.updateMatrix();
      group.add(im);
    }
  }

  // ---------------- towns ----------------
  _updateTowns(riderIdx) {
    const ahead = (this.opts.view * 1.1) / DS, behind = 120;
    for (const t of this.road.towns) {
      const want = t.i0 < riderIdx + ahead && t.i1 > riderIdx - behind;
      const has = this.towns.get(t.id);
      if (want && !has && t.i1 + 4 < this.road.count) this.towns.set(t.id, this._buildTown(t));
      if (!want && has) {
        this.group.remove(has.group);
        has.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
        this.towns.delete(t.id);
      }
    }
    if (this.onTown) {
      const t = this.road.townAt(riderIdx + 10);
      if (t && t !== this._inTown) this.onTown(this.townName(t), t.port);
      this._inTown = t;
    }
  }

  townName(t) { const n = this.planet.town.names; return n[(t.id + this.seed) % n.length]; }

  _buildTown(t) {
    const road = this.road, pl = this.planet, T = pl.town;
    const rng = mulberry32(t.seed);
    const byKey = new Map();
    const colliders = [];
    const ox = road.x[t.i0], oz = road.z[t.i0];
    const add = (key, x, y, z, yaw, hgt, extra = {}) => {
      const md = this.models[key];
      if (!md) return;
      const s = hgt / Math.max(0.01, md.size.y);
      if (!byKey.has(key)) byKey.set(key, []);
      byKey.get(key).push({ x, y, z, s, yaw, b: 0.9 + rng() * 0.15 });
      if (extra.collide !== false) colliders.push({ x, z, r: 0.42 * Math.max(md.size.x, md.size.z) * s });
    };
    const at = (i, off) => {
      const k = Math.max(t.i0, Math.min(t.i1, Math.round(i)));
      const h = road.hd[k], rx = Math.cos(h), rz = Math.sin(h);
      return { x: road.x[k] + rx * off, z: road.z[k] + rz * off, y: road.y[k] - 0.15, h };
    };
    const houseH = (key) => key.startsWith('kenney_hangar-large') ? 11 : key.startsWith('kenney') ? 8 : key === 'qs_base_large' || key === 'qs_building_l' ? 8 : 6.5;
    const portAt = t.port ? t.i0 + Math.floor((t.i1 - t.i0) / 2) : -1;
    const portSide = rng() < 0.5 ? -1 : 1;
    for (let i = t.i0 + 24; i < t.i1 - 22; i += 5 + Math.floor(rng() * 4)) {
      for (const side of [-1, 1]) {
        if (t.port && side === portSide && Math.abs(i - portAt) < 16) continue;
        if (rng() > 0.78) continue;
        const key = T.houses[Math.floor(rng() * T.houses.length)];
        const off = (ROAD_HALF + 12 + rng() * 28) * side;
        const p = at(i, off);
        add(key, p.x, p.y, p.z, -p.h + (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (rng() - 0.5) * 0.6, houseH(key) * (0.85 + rng() * 0.3));
        if (rng() < 0.75) { // a bit of green next to the houses
          const pk = T.plants[Math.floor(rng() * T.plants.length)], q = at(i + (rng() - 0.5) * 5, off - side * (6 + rng() * 5));
          add(pk, q.x, q.y, q.z, rng() * 6.28, /lucida/.test(pk) ? 1.6 : 4 + rng() * 4, { collide: false });
        }
        for (let c = 0; c < 1 + Math.floor(rng() * 3); c++) {
          const ck = T.clutter[Math.floor(rng() * T.clutter.length)];
          const q = at(i + (rng() - 0.5) * 4, off + (rng() - 0.5) * 16 - side * 4);
          const tall = /antenna|radar|support|dish/.test(ck);
          add(ck, q.x, q.y, q.z, rng() * Math.PI * 2, tall ? 4 + rng() * 4 : 1.2 + rng() * 1.6, { collide: tall });
        }
        if (rng() < 0.35) {
          const pk = T.parked[Math.floor(rng() * T.parked.length)];
          const q = at(i + 2, (ROAD_HALF + 5 + rng() * 3) * side);
          const md = this.models[pk]; if (md) add(pk, q.x, q.y + 0.35, q.z, -q.h + (rng() - 0.5) * 0.8 + (rng() < 0.5 ? Math.PI : 0), md.size.y * (6 / Math.max(md.size.x, md.size.z)), { collide: false });
        }
      }
    }
    if (t.port) { // spaceport: a big hangar with a landed ship on its pad
      const p = at(portAt, (ROAD_HALF + 36) * portSide);
      add(T.port[0], p.x, p.y, p.z, -p.h, 13);
      const ship = T.port[1 + Math.floor(rng() * (T.port.length - 1))];
      const q = at(portAt + 9, (ROAD_HALF + 30) * portSide);
      const md = this.models[ship];
      if (md) add(ship, q.x, q.y + 1.2, q.z, -q.h + 0.6, md.size.y * (22 / Math.max(md.size.x, md.size.z)));
    }
    for (const gi of [t.i0 + 14, t.i1 - 14]) { // town gates the lane passes through
      const p = at(gi, 0);
      add(T.gate, p.x, p.y - 10.6, p.z, Math.PI - p.h, 32, { collide: false });
      for (const s of [-1, 1]) { const q = at(gi, s * 10.4); colliders.push({ x: q.x, z: q.z, r: 2 }); }
    }
    const group = new THREE.Group();
    group.position.set(ox, 0, oz);
    for (const [key, list] of byKey) {
      const isBuilding = !T.parked.includes(key) && !T.port.slice(1).includes(key);
      this._instances(group, this.models[key], list, key.startsWith('v_') ? { bright: 1.7 } : { tint: isBuilding ? T.tint : '#ffffff' }, ox, oz, 'mid');
    }
    group.updateMatrixWorld(true);
    this.group.add(group);
    return { group, colliders };
  }

  // ---------------- lane ribbon ----------------
  _updateBlocks(riderIdx) {
    const view = this.opts.view;
    const b0 = Math.max(0, Math.floor((riderIdx - view / DS * 0.6) / BLOCK));
    const b1 = Math.floor((riderIdx + (view * 1.25) / DS) / BLOCK);
    for (const [b, blk] of this.blocks) {
      if (b < b0 - 1 || b > b1 + 1) {
        this.group.remove(blk);
        blk.traverse((o) => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh && !o.userData.shared) o.geometry.dispose(); });
        this.blocks.delete(b);
      }
    }
    let built = 0;
    for (let b = b0; b <= b1 && built < 3; b++) {
      if (this.blocks.has(b)) continue;
      if ((b + 1) * BLOCK + 2 >= this.road.count) break;
      this.blocks.set(b, this._buildBlock(b));
      built++;
    }
  }

  _buildBlock(b) {
    const r = this.road, k0 = b * BLOCK, n = BLOCK + 1;
    const W = ROAD_HALF + SHOULDER;
    const cols = [-W, -ROAD_HALF, -ROAD_HALF * 0.5, 0, ROAD_HALF * 0.5, ROAD_HALF, W];
    const nc = cols.length;
    const ox = r.x[k0], oz = r.z[k0];
    const pos = new Float32Array(n * nc * 3), nor = new Float32Array(n * nc * 3), ruv = new Float32Array(n * nc * 3);
    for (let i = 0; i < n; i++) {
      const k = k0 + i, h = r.hd[k];
      const rx = Math.cos(h), rz = Math.sin(h);
      for (let c = 0; c < nc; c++) {
        const v = i * nc + c, off = cols[c];
        pos[v * 3] = r.x[k] + rx * off - ox; pos[v * 3 + 1] = r.y[k] + 0.06; pos[v * 3 + 2] = r.z[k] + rz * off - oz;
        nor[v * 3 + 1] = 1;
        ruv[v * 3] = (off + W) / (2 * W); ruv[v * 3 + 1] = (k * DS) % 4096; ruv[v * 3 + 2] = off + W;
      }
    }
    for (let i = 1; i < n; i++) for (let c = 0; c < nc; c++) {
      const v = i * nc + c, pv = (i - 1) * nc + c;
      if (ruv[v * 3 + 1] < ruv[pv * 3 + 1]) ruv[v * 3 + 1] += 4096;
    }
    const idx = [];
    for (let i = 0; i < n - 1; i++) for (let c = 0; c < nc - 1; c++) {
      const a = i * nc + c, bb = a + 1, cc = a + nc, d = cc + 1;
      idx.push(a, bb, cc, bb, d, cc);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('ruv', new THREE.BufferAttribute(ruv, 3));
    geo.setIndex(idx);
    geo.computeBoundingSphere();
    const g = new THREE.Group();
    g.position.set(ox, 0, oz);
    const mesh = new THREE.Mesh(geo, this.roadMat);
    mesh.receiveShadow = this.opts.shadows;
    g.add(mesh);
    const spots = [];
    for (let i = 0; i < BLOCK; i += 12) {
      const k = k0 + i, h = r.hd[k], side = (Math.floor(k / 12) & 1) ? 1 : -1;
      if (r.wide[k] > 1) continue; // towns have their own buildings
      spots.push([r.x[k] + Math.cos(h) * (W + 1.2) * side - ox, r.y[k], r.z[k] + Math.sin(h) * (W + 1.2) * side - oz]);
    }
    if (spots.length) {
      const posts = new THREE.InstancedMesh(this.postGeo, this.postMat, spots.length);
      const lights = new THREE.InstancedMesh(this.lightGeo, this.glowMat, spots.length);
      posts.userData.shared = lights.userData.shared = true;
      spots.forEach((s, i) => { _m.makeTranslation(s[0], s[1] - 0.2, s[2]); posts.setMatrixAt(i, _m); lights.setMatrixAt(i, _m); });
      posts.computeBoundingSphere(); lights.computeBoundingSphere();
      g.add(posts, lights);
    }
    g.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); });
    this.group.add(g);
    return g;
  }

  collide(x, z, radius, out) {
    const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
    let best = null, bestPen = 0;
    const test = (cs) => {
      for (let k = 0; k < cs.length; k++) {
        const c = cs[k];
        const dx = x - c.x, dz = z - c.z, rr = c.r + radius;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr) {
          const d = Math.sqrt(d2) || 0.001, pen = rr - d;
          if (pen > bestPen) { bestPen = pen; best = c; out.nx = dx / d; out.nz = dz / d; out.pen = pen; }
        }
      }
    };
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const ch = this.chunks.get((cx + i) * 100003 + (cz + j));
      if (!ch) continue;
      if (ch.layers.far) test(ch.layers.far.colliders);
      if (ch.layers.mid) test(ch.layers.mid.colliders);
    }
    for (const t of this.towns.values()) test(t.colliders);
    return best;
  }
}

// average linear colour of a scan's texture (used to match rocks to the ground they sit on)
function imgAvg(map) {
  const c = document.createElement('canvas'); c.width = c.height = 24;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(map.image, 0, 0, 24, 24);
  const d = g.getImageData(0, 0, 24, 24).data, s = [0, 0, 0]; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 24) { n++; for (let k = 0; k < 3; k++) s[k] += Math.pow(d[i + k] / 255, 2.2); }
  return s.map((v) => Math.max(0.02, v / Math.max(1, n)));
}
