// Capital ships: every few minutes a huge starship (one of Quaternius' CC0 ships, scaled to hundreds of metres)
// drifts high across the sky beside the lane, hazy with distance, with a few fighters circling it and its
// engines and running lights glowing. It keeps pace a little slower than you, so it slides slowly past.
import * as THREE from 'three';
import { shipMaterial } from './assets.js';
import { glowMaterial } from './vehicle.js';
import { mulberry32 } from './noise.js';

const HULLS = [{ trim: '#8b93a0', hull: '#dfe2e6' }, { trim: '#a24a3a', hull: '#d8d2c8' }, { trim: '#5d7486', hull: '#c9ced4' }];
const GEO = new THREE.PlaneGeometry(1, 1);
const _v = new THREE.Vector3();

// the ship material, with the haze thinned out: it sits high up, where the air between you and it is clearer
function farShip(map, paint) {
  const m = shipMaterial(map, paint), pb = m.onBeforeCompile, ck = m.customProgramCacheKey;
  m.onBeforeCompile = (s) => { pb(s); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', THREE.ShaderChunk.fog_fragment.replace('( fogD - fogNear )', '( fogD * 0.45 - fogNear )')); };
  m.customProgramCacheKey = () => ck() + '-far';
  return m;
}

export class Fleet {
  constructor(scene, models, planet, opts) {
    this.scene = scene; this.models = models; this.planet = planet;
    this.keys = (planet.capital || []).filter((k) => models[k]);
    this.escortKeys = (planet.traffic || []).filter((k) => models[k]);
    this.view = opts.view; this.on = opts.on !== false;
    this.rng = mulberry32(4711);
    this.cool = 35 + this.rng() * 30; // the first one shows up within a minute or so
    this.cap = null; this.mats = []; this.onArrive = null;
    this.engineMat = glowMaterial('#9fd4ff'); this.lightMat = glowMaterial('#ff6a52'); this.whiteMat = glowMaterial('#fff2d8');
  }

  dispose() { this._dropAll(); for (const m of [this.engineMat, this.lightMat, this.whiteMat, ...this.mats]) m.dispose(); }

  _drop() { if (this.cap) { this.scene.remove(this.cap.g); this.cap = null; } }

  _ship(key, length, paint, far = true) {
    const md = this.models[key], g = new THREE.Group(), body = new THREE.Group(), s = length / Math.max(md.size.x, md.size.z);
    for (const part of md.parts) {
      const m = far ? farShip(part.map, paint) : shipMaterial(part.map, paint); this.mats.push(m);
      const mesh = new THREE.Mesh(part.geometry, m); mesh.frustumCulled = false; body.add(mesh);
    }
    body.scale.setScalar(s); body.rotation.y = key.startsWith('kenney') ? 0 : Math.PI; // Quaternius ships face +Z
    g.add(body);
    return { g, L: md.size.z * s, W: md.size.x * s, H: md.size.y * s };
  }

  _glow(parent, mat, x, y, z, size) { const m = new THREE.Mesh(GEO, mat); m.position.set(x, y, z); m.scale.setScalar(size); m.frustumCulled = false; parent.add(m); return m; }

  _spawn(player, road) {
    const r = this.rng, key = this.keys[Math.floor(r() * this.keys.length)];
    for (const m of this.mats) m.dispose(); this.mats = [];
    const d = Math.min(1000, Math.max(480, this.view * 0.5)); // far enough to look huge, near enough to stay inside the view
    const len = d * (0.5 + r() * 0.25);
    const ship = this._ship(key, len, HULLS[Math.floor(r() * HULLS.length)]);
    const p = road.pointAt(player.roadIdx + 30, {});
    const fx = Math.sin(p.h), fz = -Math.cos(p.h), rx = Math.cos(p.h), rz = Math.sin(p.h);
    const side = r() < 0.5 ? -1 : 1, ahead = d * (0.9 + r() * 0.4), lat = d * (0.45 + r() * 0.3) * side, up = d * (0.3 + r() * 0.16);
    const pos = new THREE.Vector3(player.pos.x + fx * ahead + rx * lat, player.pos.y + up, player.pos.z + fz * ahead + rz * lat);
    const yaw0 = -Math.atan2(fx, -fz) + (r() - 0.5) * 0.25; // roughly along the lane
    const dir = new THREE.Vector3(-Math.sin(yaw0), 0, -Math.cos(yaw0));
    // engines at the back, a few running lights along the hull
    const lights = [], eng = [];
    for (let i = 0; i < 3; i++) eng.push(this._glow(ship.g, this.engineMat, (i - 1) * ship.W * 0.18, ship.H * 0.4, ship.L * 0.5, ship.H * 0.55));
    for (let i = 0; i < 6; i++) lights.push(this._glow(ship.g, i % 3 ? this.whiteMat : this.lightMat, (i % 2 ? 1 : -1) * ship.W * (0.2 + 0.25 * (i % 3) / 2), ship.H * (0.25 + 0.5 * r()), ship.L * (0.35 - i * 0.12), ship.L * 0.02));
    // escorts circling it
    const esc = [];
    if (this.escortKeys.length) for (let i = 0; i < 3 + Math.floor(r() * 3); i++) {
      const e = this._ship(this.escortKeys[Math.floor(r() * this.escortKeys.length)], Math.max(14, len * 0.035), HULLS[0]);
      this._glow(e.g, this.engineMat, 0, e.H * 0.35, e.L * 0.5, Math.max(4, e.L * 0.4));
      this.scene.add(e.g);
      esc.push({ g: e.g, a: r() * Math.PI * 2, w: (0.12 + r() * 0.08) * (r() < 0.5 ? -1 : 1), R: len * (0.35 + r() * 0.3), y: (r() - 0.3) * len * 0.15 });
    }
    this.scene.add(ship.g);
    ship.g.rotation.set(0, yaw0, 0); ship.g.position.copy(pos);
    for (const e of esc) e.g.position.copy(pos);
    this.cap = { ...ship, pos, dir, yaw: yaw0, d0: d, t: 0, lights, eng, esc, speed: 0, seen: false };
  }

  update(dt, player, road, env, time) {
    if (!this.on || !this.keys.length) { if (this.cap) this._dropAll(); return; }
    const c = this.cap;
    if (!c) {
      this.cool -= dt;
      if (this.cool <= 0 && road.count > player.roadIdx + 60) this._spawn(player, road);
      return;
    }
    c.t += dt;
    // keep a little slower than the rider (along its own heading), so it slides past over a couple of minutes
    const pf = player.vel.x * c.dir.x + player.vel.z * c.dir.z, want = Math.max(4, pf * 0.72);
    c.speed += (want - c.speed) * Math.min(1, dt * 0.25);
    c.pos.addScaledVector(c.dir, c.speed * dt);
    c.g.position.set(c.pos.x, c.pos.y + Math.sin(time * 0.05) * c.H * 0.2, c.pos.z);
    c.g.rotation.set(0, c.yaw, Math.sin(time * 0.07) * 0.015);
    const night = 1 - env.day, fade = Math.min(1, c.t / 6);
    this.engineMat.uniforms.uK.value = (0.35 + 0.8 * night) * fade;
    const blink = (Math.sin(time * 2.4) > 0.6 ? 1 : 0.25);
    this.lightMat.uniforms.uK.value = night * blink * fade; this.whiteMat.uniforms.uK.value = night * 0.8 * fade;
    for (const e of c.esc) {
      e.a += e.w * dt;
      const ex = Math.cos(e.a) * e.R, ez = Math.sin(e.a) * e.R * 0.6;
      e.g.position.set(c.g.position.x + ex, c.g.position.y + e.y + Math.sin(e.a * 2) * 6, c.g.position.z + ez);
      e.g.rotation.order = 'YXZ'; e.g.rotation.set(0, -Math.atan2(-Math.sin(e.a) * e.w, -Math.cos(e.a) * e.w * 0.6), -Math.sign(e.w) * 0.5);
    }
    const dist = _v.copy(c.pos).sub(player.pos).setY(0).length();
    if (!c.seen && c.t > 4) { c.seen = true; if (this.onArrive) this.onArrive(); }
    if (dist > c.d0 * 2.2 || c.t > 600) { this._dropAll(); this.cool = 110 + this.rng() * 150; }
  }

  _dropAll() { if (!this.cap) return; for (const e of this.cap.esc) this.scene.remove(e.g); this._drop(); }
}
