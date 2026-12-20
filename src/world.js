// Endless world: chunked terrain with distance LOD, the lane, scenery layers and colliders.
// Heavy work runs as small generator jobs inside a per-frame time budget (no hitches).
import * as THREE from 'three';
import { makeHeightFn } from './biomes.js';
import { Road, ROAD_HALF, SHOULDER, CORE, BLEND, DS } from './road.js';
import { makeTerrainMaterial, makeRoadMaterial, makeLiquidMaterial } from './materials.js';
import { makePropMaterials, makePropTypes } from './props.js';
import { mulberry32, hash2, smoothstep } from './noise.js';

const CS = 256;
const SEGS = [64, 32, 16, 8];
const BLOCK = 64;
const WRAP = 4096;

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();

export class World {
  constructor(scene, tex, planet, seed, opts) {
    this.scene = scene; this.tex = tex; this.planet = planet; this.seed = seed; this.opts = opts;
    this.hf = makeHeightFn(planet, seed);
    this.road = new Road(this.hf, planet, seed, opts.curviness);
    this.road.onExtend = (a, b, c, d) => this._dirtyRect(a, b, c, d);
    this.group = new THREE.Group();
    scene.add(this.group);
    this.terrainMat = makeTerrainMaterial(planet, tex);
    this.roadMat = makeRoadMaterial(planet, tex);
    this.propMats = makePropMaterials(tex, planet);
    this.propTypes = makePropTypes(planet, seed);
    this.postMat = new THREE.MeshLambertMaterial({ color: planet.id === 'verdaan' ? 0x5a4a38 : 0x6a6866 });
    this.postGeo = new THREE.CylinderGeometry(0.09, 0.13, 1.7, 6).translate(0, 0.85, 0);
    this.lightGeo = new THREE.SphereGeometry(0.17, 8, 6).translate(0, 1.8, 0);
    this.chunks = new Map();
    this.blocks = new Map();
    this.busy = 0;
    this._segTmp = [];
    if (planet.terrain.water) {
      this.liquidMat = makeLiquidMaterial(planet, tex);
      const size = 2 * opts.view + 600;
      this.liquid = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 1, 1).rotateX(-Math.PI / 2), this.liquidMat);
      this.liquid.position.y = planet.terrain.level;
      this.liquid.frustumCulled = false;
      this.liquid.receiveShadow = false;
      this.group.add(this.liquid);
    }
  }

  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      if (o.geometry && o.geometry !== this.postGeo && o.geometry !== this.lightGeo && !o.userData.sharedGeo) o.geometry.dispose();
    });
    for (const k in this.propMats) this.propMats[k].dispose();
    this.terrainMat.dispose(); this.roadMat.dispose(); this.postMat.dispose();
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

  // ---------------- per-frame ----------------
  update(px, pz, riderIdx, budgetMs, camX, camZ) {
    this.ensureRoad(riderIdx);
    const view = this.opts.view;
    const c0x = Math.floor((px - view) / CS), c1x = Math.floor((px + view) / CS);
    const c0z = Math.floor((pz - view) / CS), c1z = Math.floor((pz + view) / CS);
    for (let cx = c0x; cx <= c1x; cx++) for (let cz = c0z; cz <= c1z; cz++) {
      const key = cx * 100003 + cz;
      const ox = cx * CS, oz = cz * CS;
      const dx = Math.max(ox - px, 0, px - (ox + CS)), dz = Math.max(oz - pz, 0, pz - (oz + CS));
      const d = Math.hypot(dx, dz);
      if (d > view) continue;
      let ch = this.chunks.get(key);
      if (!ch) {
        ch = { key, cx, cz, ox, oz, d, mesh: null, task: null, has: { lod: -1, far: false, mid: false, near: false }, want: {}, layers: {} };
        this.chunks.set(key, ch);
      }
    }
    const o = this.opts;
    for (const ch of this.chunks.values()) {
      const dx = Math.max(ch.ox - px, 0, px - (ch.ox + CS)), dz = Math.max(ch.oz - pz, 0, pz - (ch.oz + CS));
      ch.d = Math.hypot(dx, dz);
      if (ch.d > view + 200) { this._dropChunk(ch); continue; }
      const lod = ch.d < o.lod0 ? 0 : ch.d < o.lod1 ? 1 : ch.d < o.lod2 ? 2 : 3;
      ch.want.lod = lod;
      ch.want.far = ch.d < view * 0.95;
      ch.want.mid = ch.d < o.props;
      ch.want.near = ch.d < o.detail;
      // drop layers that are no longer wanted (hysteresis)
      if (ch.has.near && ch.d > o.detail + 80) this._dropLayer(ch, 'near');
      if (ch.has.mid && ch.d > o.props + 120) this._dropLayer(ch, 'mid');
    }
    this._updateBlocks(riderIdx);
    if (this.liquid) {
      const sx = Math.round(camX / 64) * 64, sz = Math.round(camZ / 64) * 64;
      this.liquid.position.x = sx; this.liquid.position.z = sz;
      this.liquidMat.uniforms.uOff.value.set(((sx % 2048) + 2048) % 2048, ((sz % 2048) + 2048) % 2048);
    }
    this._runJobs(budgetMs);
  }

  pendingCount() {
    let n = 0;
    for (const ch of this.chunks.values()) if (this._needs(ch)) n++;
    return n;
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
      // continue active task first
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
        if (need === 'terrain' && ch.has.lod === -1) pr -= 400; // holes first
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
    const segs = SEGS[lod], step = CS / segs, N = segs + 1, G = segs + 3;
    const road = this.road, H = this.hf.H, mask = this.hf.mask;
    const m = CORE + BLEND + step * 2;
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
      if ((j & 7) === 7) yield;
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
    // skirts around the border hide LOD cracks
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

  *_buildLayer(ch, layer) {
    const road = this.road, H = this.hf.H, mask = this.hf.mask, pl = this.planet;
    const types = this.propTypes.filter((t) => t.layer === layer);
    const margin = 60;
    const list = road.segmentsInRect(ch.ox - margin, ch.oz - margin, ch.ox + CS + margin, ch.oz + CS + margin, []);
    const group = new THREE.Group();
    group.position.set(ch.ox, 0, ch.oz);
    const colliders = [];
    const area = (CS * CS) / 1e6;
    const water = pl.terrain.water ? pl.terrain.level : null;
    const dens = this.opts.density;
    let work = 0;
    for (const t of types) {
      const rng = mulberry32(hash2(ch.cx, ch.cz, this.seed * 31 + t.idx * 7919 + layer.length));
      const expected = t.density * area * (t.layer === 'near' ? dens : Math.min(1, dens + 0.25));
      let count = Math.floor(expected) + (rng() < expected % 1 ? 1 : 0);
      const P = [];
      let gx = 0, gz = 0, gleft = 0;
      for (let k = 0; k < count; k++) {
        let x, z;
        if (gleft > 0) { gleft--; x = gx + (rng() - 0.5) * 50; z = gz + (rng() - 0.5) * 50; }
        else { x = ch.ox + rng() * CS; z = ch.oz + rng() * CS; if (t.groups) { gx = x; gz = z; gleft = 1 + Math.floor(rng() * t.groups); count += gleft; } }
        if (x < ch.ox || x >= ch.ox + CS || z < ch.oz || z >= ch.oz + CS) continue;
        if (t.accept && rng() > t.accept(mask(x, z))) continue;
        const nr = list.length ? road.nearestIn(x, z, list) : { d: 1e9, i: -1 };
        let yaw = rng() * Math.PI * 2;
        if (t.roadArch) {
          if (nr.d < 30 && nr.i >= 0) { // span the lane so you ride underneath
            x = road.x[nr.i]; z = road.z[nr.i]; yaw = Math.PI - road.hd[nr.i];
            if (x < ch.ox || x >= ch.ox + CS || z < ch.oz || z >= ch.oz + CS) continue;
          } else if (nr.d < 90) continue;
        } else if (nr.d < t.clear) continue;
        const h0 = H(x, z);
        const near2 = t.roadArch && list.length ? road.nearestIn(x, z, list) : nr;
        let y = near2.i >= 0 ? road.heightWith(x, z, h0, near2) : h0;
        if (water !== null && y < water + 0.4 && !t.allowLava) continue;
        if (t.maxSlope) {
          const sl = Math.hypot(H(x + 3, z) - H(x - 3, z), H(x, z + 3) - H(x, z - 3)) / 6;
          if (sl > t.maxSlope) continue;
        }
        const s = t.scale[0] + (t.scale[1] - t.scale[0]) * Math.pow(rng(), 1.6);
        let sy;
        if (t.tree) sy = t.yScale[0] + (t.yScale[1] - t.yScale[0]) * rng();
        else if (t.yScale) sy = s * (t.yScale[0] + (t.yScale[1] - t.yScale[0]) * rng());
        else sy = s * (t.uniform ? 1 : 0.85 + rng() * 0.3);
        if (t.allowLava && water !== null && y < water) y = water;
        y -= (t.sink || 0) * sy;
        const tilt = t.tilt || 0;
        const b = 0.82 + rng() * 0.3;
        P.push({ x, y, z, s, sy, yaw, tx: (rng() - 0.5) * tilt, tz: (rng() - 0.5) * tilt, b });
        if (t.collide) colliders.push({ x, z, r: t.collide * s + 0.4 });
        if (t.cols) {
          const cy = Math.cos(yaw), sy2 = Math.sin(yaw);
          for (const [lx, lz, r] of t.cols) colliders.push({ x: x + (lx * cy + lz * sy2) * s, z: z + (-lx * sy2 + lz * cy) * s, r: r * s });
        }
        if ((++work & 31) === 0) yield;
      }
      if (!P.length) continue;
      for (const part of t.parts) {
        const geo = part.geo();
        const im = new THREE.InstancedMesh(geo, this.propMats[part.mat], P.length);
        im.userData.sharedGeo = true;
        for (let k = 0; k < P.length; k++) {
          const p = P[k];
          if (part.canopy) {
            _p.set(p.x - ch.ox, p.y + p.sy * 0.93, p.z - ch.oz);
            _q.setFromEuler(_e.set(0, p.yaw, 0));
            const cs = p.sy * 0.3 + p.s * 2;
            _s.set(cs, cs * 0.8, cs);
          } else {
            _p.set(p.x - ch.ox, p.y, p.z - ch.oz);
            _q.setFromEuler(_e.set(p.tx, p.yaw, p.tz));
            if (t.tree) _s.set(p.s, p.sy, p.s); else _s.set(p.s, p.sy, p.s);
          }
          _m.compose(_p, _q, _s);
          im.setMatrixAt(k, _m);
          if (part.mat !== 'glow') im.setColorAt(k, _c.copy(t.tintC).multiplyScalar(p.b));
        }
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.computeBoundingSphere();
        im.castShadow = this.opts.shadows && layer !== 'near' && part.mat !== 'glow';
        im.receiveShadow = this.opts.shadows && part.mat !== 'glow';
        im.matrixAutoUpdate = false; im.updateMatrix();
        group.add(im);
      }
      yield;
    }
    group.matrixAutoUpdate = false; group.updateMatrix();
    this.group.add(group);
    if (ch.layers[layer]) this._dropLayer(ch, layer);
    ch.layers[layer] = { group, colliders };
    ch.has[layer] = true;
  }

  // ---------------- lane ribbon ----------------
  _updateBlocks(riderIdx) {
    const view = this.opts.view;
    const b0 = Math.max(0, Math.floor((riderIdx - view / DS * 0.6) / BLOCK));
    const b1 = Math.floor((riderIdx + (view * 1.25) / DS) / BLOCK);
    for (const [b, blk] of this.blocks) {
      if (b < b0 - 1 || b > b1 + 1) { this.group.remove(blk); blk.traverse((o) => { if (o.isInstancedMesh) o.dispose(); else if (o.geometry && !o.userData.sharedGeo) o.geometry.dispose(); }); this.blocks.delete(b); }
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
    const cols = [-W, -ROAD_HALF, 0, ROAD_HALF, W];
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
    // fix v wrap inside a block (keep continuous)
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
    if (this.opts.markers) {
      const spots = [];
      for (let i = 0; i < BLOCK; i += 12) {
        const k = k0 + i, h = r.hd[k], side = (Math.floor(k / 12) & 1) ? 1 : -1;
        spots.push([r.x[k] + Math.cos(h) * (W + 1.2) * side - ox, r.y[k], r.z[k] + Math.sin(h) * (W + 1.2) * side - oz]);
      }
      const posts = new THREE.InstancedMesh(this.postGeo, this.postMat, spots.length);
      const lights = new THREE.InstancedMesh(this.lightGeo, this.propMats.glow, spots.length);
      posts.userData.sharedGeo = lights.userData.sharedGeo = true;
      spots.forEach((s, i) => { _m.makeTranslation(s[0], s[1] - 0.2, s[2]); posts.setMatrixAt(i, _m); lights.setMatrixAt(i, _m); });
      posts.computeBoundingSphere(); lights.computeBoundingSphere();
      g.add(posts, lights);
    }
    g.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); });
    this.group.add(g);
    return g;
  }

  // circle colliders near a point
  collide(x, z, radius, out) {
    const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
    let best = null, bestPen = 0;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const ch = this.chunks.get((cx + i) * 100003 + (cz + j));
      if (!ch) continue;
      for (const ln of ['far', 'mid']) {
        const L = ch.layers[ln];
        if (!L) continue;
        const cs = L.colliders;
        for (let k = 0; k < cs.length; k++) {
          const c = cs[k];
          const dx = x - c.x, dz = z - c.z, rr = c.r + radius;
          const d2 = dx * dx + dz * dz;
          if (d2 < rr * rr) {
            const d = Math.sqrt(d2) || 0.001, pen = rr - d;
            if (pen > bestPen) { bestPen = pen; best = c; out.nx = dx / d; out.nz = dz / d; out.pen = pen; }
          }
        }
      }
    }
    return best;
  }
}
