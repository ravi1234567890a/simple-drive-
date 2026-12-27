// Everything that lives here: townsfolk, wild herds, giant beasts, birds, helper robots, drones and chimney smoke.
import * as THREE from 'three';
import { ActorSet, actorInfo } from './actors.js';
import { DS } from './road.js';
import { mulberry32 } from './noise.js';

const PEOPLE = ['p_casual', 'p_worker', 'p_scout', 'p_pilot', 'p_farmer', 'p_tech', 'p_trader', 'p_local', 'p_punk'];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const C = (h) => new THREE.Color(h);

// species, how many, height (m), distance from the lane, colour, shy, weight
const WILD = {
  tashari: [['alpaca', [4, 9], [1.9, 2.4], [26, 110], '#f0d9b8', 1, 3], ['parasaurolophus', [3, 6], [4.5, 6], [60, 190], '#e8c49a', 1, 2], ['triceratops', [2, 5], [4, 5.5], [60, 170], '#dcae84', 0, 2], ['apatosaurus', [2, 3], [13, 17], [150, 380], '#d8b28c', 0, 1.6]],
  verdaan: [['deer', [4, 8], [1.7, 2.1], [20, 70], '#ffffff', 1, 3], ['stag', [1, 3], [2.3, 2.7], [22, 80], '#ffffff', 1, 2], ['fox', [1, 2], [0.85, 1], [14, 40], '#ffffff', 1, 1.4], ['parasaurolophus', [2, 5], [4, 5.5], [50, 150], '#b9e0b0', 1, 1.6], ['apatosaurus', [2, 4], [16, 22], [130, 380], '#b7cfa8', 0, 1.8]],
  kryos: [['stag', [2, 6], [2.3, 2.7], [22, 90], '#dfeaf4', 1, 3], ['wolf', [3, 6], [1, 1.2], [26, 90], '#f2f6fa', 1, 2], ['bull', [4, 8], [2.4, 3], [40, 130], '#ffffff', 0, 2], ['stegosaurus', [2, 4], [5, 7], [70, 220], '#bcd0e4', 0, 1.4]],
  ashfall: [['stegosaurus', [2, 5], [4.5, 6.5], [50, 180], '#c89a84', 0, 2.4], ['triceratops', [3, 6], [4, 5.5], [50, 170], '#c58a78', 0, 2.4], ['crab', [3, 6], [1.6, 2.2], [22, 70], '#ffe0c8', 1, 2]],
  thalassa: [['horse_white', [3, 7], [2.2, 2.6], [24, 90], '#ffffff', 1, 3], ['crab', [3, 7], [1.2, 1.8], [16, 60], '#ffd8c4', 1, 2.5], ['parasaurolophus', [2, 4], [4, 5.5], [50, 150], '#d0e0c0', 1, 1.2]],
  mirefen: [['deer', [3, 6], [1.6, 2], [20, 70], '#d8d0b8', 1, 2.5], ['stegosaurus', [2, 4], [4.5, 6.5], [50, 160], '#a8b890', 0, 2], ['apatosaurus', [2, 3], [15, 20], [120, 340], '#9fb08c', 0, 2], ['crab', [2, 5], [1.4, 2], [16, 50], '#c8d0a0', 1, 1]],
  saltreach: [['horse_white', [4, 9], [2.2, 2.6], [26, 110], '#ffdfe2', 1, 3], ['alpaca', [3, 7], [1.9, 2.3], [24, 90], '#ffe3e0', 1, 2], ['apatosaurus', [2, 3], [14, 19], [140, 380], '#e6b8c4', 0, 2]],
};

// shared pools of animated models, so towns and herds never each create their own
class Pool {
  constructor(scene, shadows) { this.g = new THREE.Group(); scene.add(this.g); this.scene = scene; this.sets = new Map(); this.shadows = shadows; }
  get(name, max) { let s = this.sets.get(name); if (!s) this.sets.set(name, (s = new ActorSet(name, max, this.g, this.shadows))); return s; }
  begin() { for (const s of this.sets.values()) s.begin(); }
  end() { for (const s of this.sets.values()) s.end(); }
  dispose() { for (const s of this.sets.values()) s.dispose(); this.scene.remove(this.g); }
}

export class Life {
  constructor(scene, world, planet, q, tex) {
    this.scene = scene; this.world = world; this.planet = planet; this.q = q; this.rng = mulberry32(world.seed + 77); this.pool = new Pool(scene, q.shadows);
    this.herds = []; this.flocks = []; this.crowds = new Map(); this.nextHerd = 0; this.t = 0; this.frame = 0; this._p = {}; this.k = q.life;
    this.smoke = new Smoke(scene, tex.puff);
  }
  dispose() { this.pool.dispose(); this.smoke.dispose(); }
  R(a, b) { return a + this.rng() * (b - a); }

  // ---------- people ----------
  _crowd(t, out) {
    const r = this.rng, list = [], n = Math.round((t.city ? 210 : 40) * this.k), len = t.i1 - t.i0;
    const who = () => ({ m: PEOPLE[Math.floor(r() * PEOPLE.length)], h: this.R(1.62, 1.9), tint: C('#fff').setHSL(r(), this.R(0, 0.3), 0.8).multiplyScalar(this.R(1.7, 2.6)), ph: r(), push: 0 });
    for (let i = 0; i < n; i++) list.push({ ...who(), s: t.i0 + 8 + r() * (len - 16), off: (r() < 0.5 ? -1 : 1) * this.R(9.9, 12.2), dir: r() < 0.5 ? -1 : 1, v: this.R(0.75, 1.1), wait: r() < 0.12 ? this.R(2, 9) : 0 });
    for (const sp of out.spots) if (r() < this.k * 1.1) for (let i = 0; i < sp.n; i++) { const a = (i / sp.n) * 6.28 + r(), p = this._at(sp.i, sp.off), rr = sp.n > 1 ? 0.75 : 0; list.push({ ...who(), x: p.x + Math.cos(a) * rr, z: p.z + Math.sin(a) * rr, y: p.y + 0.36, yaw: sp.n > 1 ? Math.atan2(-Math.cos(a), -Math.sin(a)) : -p.h + (sp.face > 0 ? Math.PI / 2 : -Math.PI / 2), still: true }); }
    for (let i = 0; i < (t.city ? 5 : 2); i++) list.push({ m: i & 1 ? 'bot_mike' : 'bot_leela', h: this.R(2.9, 3.6), tint: C('#fff'), ph: r(), push: 0, s: t.i0 + 12 + r() * (len - 24), off: (r() < 0.5 ? -1 : 1) * 13.2, dir: r() < 0.5 ? -1 : 1, v: 0.7, wait: 0 });
    for (let i = 0; i < (t.city ? 6 : 2); i++) list.push({ m: 'husky', h: 0.8, tint: C('#fff'), ph: r(), push: 0, s: t.i0 + 12 + r() * (len - 24), off: (r() < 0.5 ? -1 : 1) * this.R(10, 13), dir: r() < 0.5 ? -1 : 1, v: 1, wait: 0 });
    for (let i = 0; i < (t.city ? 12 : 4) * this.k; i++) list.push({ m: 'drone', h: this.R(0.8, 1.3), tint: C('#fff'), ph: r(), push: 0, s: t.i0 + 10 + r() * (len - 20), off: (r() < 0.5 ? -1 : 1) * this.R(9, 24), dir: r() < 0.5 ? -1 : 1, v: this.R(1.5, 4), fly: this.R(4.5, 11), wait: 0 });
    return { t, list };
  }
  _at(i, off) { const p = this.world.road.pointAt(i, this._p); return { x: p.x + Math.cos(p.h) * off, z: p.z + Math.sin(p.h) * off, y: p.y - 0.15, h: p.h }; }
  _people(dt, player) {
    for (const [id, T] of this.world.towns) if (T.ready && !this.crowds.has(id)) this.crowds.set(id, this._crowd(T.t, T));
    for (const [id, c] of this.crowds) {
      const T = this.world.towns.get(id); if (!T) { this.crowds.delete(id); continue; }
      const reach = this.q.detail * 1.5, r = this.rng;
      for (const p of c.list) {
        if (!p.still) {
          if (Math.abs(p.s - player.roadIdx) * DS > reach + 60) continue;
          if (p.wait > 0) { p.wait -= dt; } else { p.s += (p.dir * p.v * dt * (p.m[0] === 'p' ? 1.5 : 1)) / DS; if (p.s > c.t.i1 - 8 || p.s < c.t.i0 + 8) p.dir *= -1; if (!p.fly && r() < dt * 0.02) p.wait = this.R(2, 8); }
          const q = this._at(p.s, p.off); p.x = q.x; p.z = q.z; p.y = q.y + 0.36; const yw = -q.h + (p.dir > 0 ? Math.PI : 0); p.yaw = p.yaw === undefined ? yw : p.yaw + wrap(yw - p.yaw) * Math.min(1, dt * 4);
        }
        let x = p.x, z = p.z; const dx = x - player.pos.x, dz = z - player.pos.z, d = Math.hypot(dx, dz); if (d > reach) continue;
        p.push += ((d < 6 ? 6 - d : 0) - p.push) * Math.min(1, dt * 6); if (p.push > 0.01 && !p.fly) { x += (dx / (d + 0.1)) * p.push; z += (dz / (d + 0.1)) * p.push; } // step out of your way
        const info = actorInfo(p.m), moving = !p.still && !(p.wait > 0) && !p.fly, clip = moving ? 'walk' : 'idle', k = info.clips[clip] || info.clips.eat, ck = info.clips[clip] ? clip : 'eat';
        p.ph += dt * (moving ? (p.v * (p.m[0] === 'p' ? 1.5 : 1)) / (info.speed.walk * p.h * k[2]) : 1 / k[2]);
        const y = p.fly ? p.y + p.fly + Math.sin(this.t * 1.3 + p.off) * 0.5 : p.y; this.pool.get(p.m, p.m[0] === 'p' ? 60 : 24).put(x, y, z, p.yaw, p.h, ck, p.ph, p.tint);
      }
    }
  }

  // ---------- herds ----------
  _spawnHerd(player, near) {
    const W = WILD[this.planet.id]; if (!W) return; const r = this.rng, tot = W.reduce((a, w) => a + w[6], 0); let k = r() * tot, w = W[0]; for (const q of W) { k -= q[6]; if (k <= 0) { w = q; break; } }
    const road = this.world.road, i = Math.min(road.count - 5, player.roadIdx + (near ? this.R(12, 90) : this.R(70, 190))); if (road.townAt(i) || road.townAt(i + 14) || road.townAt(i - 14)) return;
    const side = r() < 0.5 ? -1 : 1, p = this._at(i, this.R(w[3][0], w[3][1]) * side), T = this.planet.terrain, ok = (x, z) => { const y = this.world.road.groundAt(x, z); if (T.water && y < T.level + 0.8) return null; return Math.abs(this.world.road.groundAt(x + 4, z) - y) < 1.7 && Math.abs(this.world.road.groundAt(x, z + 4) - y) < 1.7 ? y : null; };
    if (ok(p.x, p.z) === null) return; const n = Math.max(1, Math.round(this.R(w[1][0], w[1][1] + 0.99) * Math.max(0.6, this.k))), h = this.R(w[2][0], w[2][1]), info = actorInfo(w[0]), sp = h * Math.max(0.8, info.len) * 1.1 + 1.5, list = [], dir = this.R(0, 6.28);
    for (let j = 0; j < n; j++) { const a = r() * 6.28, d = Math.sqrt(r()) * sp * Math.sqrt(n), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, y = ok(x, z); if (y === null) continue; if (list.some((q) => Math.hypot(q.x - x, q.z - z) < sp * 0.55)) continue; const young = j > 1 && r() < 0.25; list.push({ x, z, y, h: h * (young ? 0.55 : this.R(0.88, 1.1)), yaw: dir + this.R(-0.8, 0.8), ph: r(), st: r() < 0.5 ? 'eat' : 'walk', left: this.R(2, 9), tint: C(w[4]).multiplyScalar(this.R(0.88, 1.12) * (/deer|stag|fox/.test(w[0]) ? 1.6 : 2.5)), run: 0, pit: 0, gp: 0 }); }
    if (list.length) this.herds.push({ m: w[0], list, dir, i, shy: w[5], ok, far: w[2][0] > 10 });
  }
  _herds(dt, player) {
    const want = Math.round(5 * this.k) + 1; this.nextHerd -= dt;
    if (this.herds.length < want && this.nextHerd <= 0) { this._spawnHerd(player, this.t < 1.5); this.nextHerd = this.t < 1.5 ? 0 : 1.2; }
    for (let q = this.herds.length - 1; q >= 0; q--) {
      const H = this.herds[q]; if (H.i < player.roadIdx - 60 || H.i > player.roadIdx + 420) { this.herds.splice(q, 1); continue; }
      const info = actorInfo(H.m), rest = info.clips.eat ? 'eat' : 'idle'; if (this.rng() < dt * 0.03) H.dir += this.R(-0.8, 0.8);
      H.list.forEach((a, j) => {
        const dx = a.x - player.pos.x, dz = a.z - player.pos.z, d = Math.hypot(dx, dz);
        if (H.shy && d < 30 + player.speed * 0.35 && a.run <= 0) { a.run = this.R(2.5, 4.5); a.bolt = Math.atan2(dx, dz) + this.R(-0.4, 0.4); }
        a.left -= dt; if (a.left <= 0) { a.st = a.st === 'walk' ? rest : 'walk'; a.left = a.st === 'walk' ? this.R(4, 12) : this.R(4, 14); }
        let clip = a.st === 'walk' ? 'walk' : rest, v = 0;
        if (a.run > 0) { a.run -= dt; clip = info.clips.run ? 'run' : 'walk'; } if (!info.clips[clip]) clip = Object.keys(info.clips)[0]; // some animals have no run (or walk) clip
        if (clip !== rest) v = (info.speed[clip] || 0) * a.h * (clip === 'run' ? 0.9 : 1);
        if (v) {
          const goal = clip === 'run' ? a.bolt : H.dir; a.yaw += wrap(goal - a.yaw) * Math.min(1, dt * (clip === 'run' ? 3 : 0.35)); const nx = a.x + Math.sin(a.yaw) * v * dt, nz = a.z + Math.cos(a.yaw) * v * dt;
          if (((this.frame + j) & 3) === 0) { const lx = a.x + Math.sin(a.yaw) * (3 + a.h), lz = a.z + Math.cos(a.yaw) * (3 + a.h), bad = H.ok(lx, lz) === null || this.world.road.nearest(lx, lz).d < 13 + a.h * 0.6; if (bad) { a.yaw += 2.2; a.bolt = a.yaw; if (j === 0) H.dir = a.yaw; } this._foot(a, nx, nz, info); }
          a.x = nx; a.z = nz; if (a.gy !== undefined) a.y += (a.gy - a.y) * Math.min(1, dt * 6);
        }
        if (a.gy === undefined) this._foot(a, a.x, a.z, info); a.pit += (a.gp - a.pit) * Math.min(1, dt * 3);
        a.ph += dt * (v ? 1 / info.clips[clip][2] : 1 / info.clips[clip][2]); if (d < (H.far ? 1400 : 700)) this.pool.get(H.m, 40).put(a.x, a.y - 0.03 * a.h, a.z, a.yaw, a.h, clip, a.ph, a.tint, 0, a.pit);
      });
    }
  }

  _foot(a, x, z, info) { // stand on all four feet: height and tilt from the ground under front and back
    const L = info.len * a.h * 0.28, s = Math.sin(a.yaw) * L, c = Math.cos(a.yaw) * L, f = this.world.road.groundAt(x + s, z + c), b = this.world.road.groundAt(x - s, z - c); a.gy = (f + b) / 2; a.gp = -Math.atan2(f - b, 2 * L);
  }

  // ---------- birds ----------
  _birds(dt, player) {
    const want = Math.max(1, Math.round(3 * this.k));
    while (this.flocks.length < want) { const r = this.rng, p = this._at(player.roadIdx + this.R(20, 130), this.R(-120, 120)), n = Math.round(this.R(9, 24)); this.flocks.push({ x: p.x, z: p.z, y: p.y + this.R(22, 60), rad: this.R(25, 80), a: r() * 6.28, w: (r() < 0.5 ? -1 : 1) * this.R(7, 11), vx: this.R(-3, 3), vz: this.R(-3, 3), size: this.R(0.34, 0.5), list: Array.from({ length: n }, () => ({ da: this.R(-0.5, 0.5), dr: this.R(-9, 9), dy: this.R(-5, 5), ph: r(), f: this.R(0.8, 1.2), g: r() * 6 })) }); }
    const S = this.pool.get('eagle', 90), tint = this._bt || (this._bt = C('#5a5552'));
    for (let q = this.flocks.length - 1; q >= 0; q--) {
      const F = this.flocks[q]; F.x += F.vx * dt; F.z += F.vz * dt; F.a += (F.w / F.rad) * dt; if (Math.hypot(F.x - player.pos.x, F.z - player.pos.z) > 700) { this.flocks.splice(q, 1); continue; }
      for (const b of F.list) { const a = F.a + b.da, rr = F.rad + b.dr + Math.sin(this.t * 0.4 + b.g) * 3, glide = Math.sin(this.t * 0.35 + b.g) > 0.35; if (!glide || (b.ph % 1) > 0.08) b.ph += (dt * b.f) / 0.8; S.put(F.x + Math.cos(a) * rr, F.y + b.dy + Math.sin(this.t * 0.6 + b.g) * 2, F.z + Math.sin(a) * rr, F.w > 0 ? -a : Math.PI - a, F.size, 'fly', b.ph, tint, (F.w > 0 ? 1 : -1) * 0.3); }
    }
  }

  update(dt, player, camera, day, haze) {
    dt = Math.min(dt, 0.1); this.t += dt; this.frame++; this.pool.begin(); this._people(dt, player); this._herds(dt, player); if (day > 0.15) this._birds(dt, player); this.pool.end();
    this.smoke.update(this.world, this.t, camera, haze, day);
  }
}

// Soft rising steam and chimney smoke (one downloaded puff photo, many copies).
class Smoke {
  constructor(scene, tex) {
    const N = (this.N = 14), M = (this.M = 40), g = new THREE.InstancedBufferGeometry(), b = new THREE.PlaneGeometry(1, 1); g.index = b.index; g.setAttribute('position', b.attributes.position); g.setAttribute('uv', b.attributes.uv);
    this.src = new THREE.InstancedBufferAttribute(new Float32Array(N * M * 4), 4); this.rnd = new THREE.InstancedBufferAttribute(new Float32Array(N * M * 2), 2); for (let i = 0; i < N * M; i++) this.rnd.setXY(i, (i % N) / N, Math.random()); g.setAttribute('aSrc', this.src); g.setAttribute('aR', this.rnd);
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, uniforms: { map: { value: tex }, uT: { value: 0 }, uCol: { value: new THREE.Color() } },
      vertexShader: `attribute vec4 aSrc; attribute vec2 aR; uniform float uT; varying vec2 vUv; varying float vA;
void main(){ float l = fract( uT * 0.075 + aR.x ), s = ( 0.8 + l * 5.5 ) * aSrc.w; vec3 p = aSrc.xyz + vec3( l * l * 9.0 + sin( uT * 0.5 + aR.y * 40.0 ) * l, l * 15.0 * aSrc.w, l * l * 4.0 );
 vec4 mv = viewMatrix * vec4( p, 1.0 ); float a = aR.y * 6.28 + l * 1.2; mv.xy += mat2( cos( a ), sin( a ), -sin( a ), cos( a ) ) * position.xy * s; vUv = uv; vA = smoothstep( 0.0, 0.12, l ) * ( 1.0 - l ) * ( 1.0 - l ) * smoothstep( 500.0, 250.0, -mv.z ) * smoothstep( 2.0, 9.0, -mv.z ); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: 'uniform sampler2D map; uniform vec3 uCol; varying vec2 vUv; varying float vA; void main(){ vec4 t = texture2D( map, vUv ); gl_FragColor = vec4( uCol * ( 0.8 + 0.3 * t.r ), t.a * vA * 0.34 ); }' });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh); this.scene = scene; this.g = g; this.key = '';
  }
  update(world, t, camera, haze, day) {
    const V = []; for (const T of world.towns.values()) if (T.ready) for (const v of T.vents) V.push(v); const key = V.length + '|' + (V[0] ? V[0][0] : 0);
    if (key !== this.key) { this.key = key; const n = Math.min(this.M, V.length); for (let i = 0; i < n; i++) for (let j = 0; j < this.N; j++) this.src.setXYZW(i * this.N + j, ...V[i]); this.src.needsUpdate = true; this.g.instanceCount = n * this.N; this.mesh.visible = n > 0; }
    this.mat.uniforms.uT.value = t; this.mat.uniforms.uCol.value.copy(haze).lerp(new THREE.Color(1, 1, 1), 0.35).multiplyScalar(0.25 + 0.75 * day);
  }
  dispose() { this.scene.remove(this.mesh); this.g.dispose(); this.mat.dispose(); }
}
