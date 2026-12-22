// Cozy traffic: hover speeders sharing the lane (both directions) and starships flying overhead.
// Vehicles follow the lane spline, keep their distance, slow down in towns and never crash.
import * as THREE from 'three';
import { DS, LANE } from './road.js';
import { shipMaterial } from './assets.js';
import { glowMaterial } from './vehicle.js';
import { mulberry32 } from './noise.js';

const fwdOffset = (key) => (key.startsWith('kenney') ? 0 : Math.PI); // Quaternius ships face +Z

const PAINT = [['#d2643a', '#efe7da'], ['#3f8f9c', '#e8ebec'], ['#d8a63c', '#cfd3d6'], ['#7c9a56', '#e9e4d2'], ['#b8506a', '#efe6e4'], ['#e8e2d4', '#8b93a0']].map(([trim, hull]) => ({ trim, hull }));
const GEO = new THREE.PlaneGeometry(1, 1);

export class Traffic {
  constructor(scene, models, bank, planet, spark, opts) {
    this.scene = scene; this.models = models; this.bank = bank; this.planet = planet; this.spark = spark;
    this.group = new THREE.Group(); scene.add(this.group);
    this.cars = []; this.ships = [];
    this.density = opts.density; this.shipCount = opts.ships;
    this.rng = mulberry32(1234);
    this.cool = 0; this.shipCool = 2;
    this.glowMat = glowMaterial('#6cc0ff'); this.mats = new Map();
    this._p = {}; this._p2 = {};
    this.onFlyby = null;
  }

  dispose() { this.scene.remove(this.group); this.glowMat.dispose(); for (const m of this.mats.values()) m.dispose(); }

  _mat(part) {
    const i = Math.floor(this.rng() * PAINT.length), id = part.map.uuid + i;
    if (!this.mats.has(id)) this.mats.set(id, shipMaterial(part.map, PAINT[i]));
    return this.mats.get(id);
  }

  _mesh(key, length) {
    const md = this.models[key];
    const g = new THREE.Group(), body = new THREE.Group();
    const s = length / Math.max(md.size.x, md.size.z);
    for (const part of md.parts) {
      const m = new THREE.Mesh(part.geometry, this._mat(part));
      m.castShadow = length < 14;
      body.add(m);
    }
    body.scale.setScalar(s);
    body.rotation.y = fwdOffset(key);
    g.add(body);
    const L = md.size.z * s;
    const glow = new THREE.Mesh(GEO, this.glowMat);
    glow.position.set(0, md.size.y * s * 0.35, L / 2);
    glow.scale.setScalar(Math.max(1.6, length * 0.28));
    g.add(glow);
    this.group.add(g);
    return g;
  }

  _spawnCar(idx, road, player) {
    const keys = this.planet.traffic.filter((k) => this.models[k]);
    if (!keys.length) return;
    const r = this.rng;
    const dir = r() < 0.55 ? -1 : 1;
    const behind = dir > 0 && player.speed < 25 && r() < 0.3;
    const s = behind ? idx - 60 - r() * 30 : idx + 115 + r() * 140;
    if (s < 2 || s > road.count - 4) return;
    for (const c of this.cars) if (c.dir === dir && Math.abs(c.s - s) < 12) return;
    const big = r() < 0.22, key = big ? this.planet.trucks[Math.floor(r() * this.planet.trucks.length)] : keys[Math.floor(r() * keys.length)];
    const len = big ? 11 + r() * 3 : 5.8 + r() * 0.8;
    this.cars.push({
      key, g: this._mesh(key, len), dir, s, len,
      v0: big ? 24 + r() * 8 : (dir > 0 ? 34 : 30) + r() * 20, v: 30, roll: 0, phase: r() * 10, hover: big ? 1.8 : 1.2,
    });
  }

  leaderAhead(idx, laneSign, maxGap) {
    let best = null;
    for (const c of this.cars) {
      if (c.dir !== laneSign) continue;
      const gap = (c.s - idx) * DS * laneSign;
      if (gap > 0 && gap < maxGap && (!best || gap < best.gap)) best = { gap, speed: c.v };
    }
    return best;
  }

  _spawnShip(player, road) {
    const keys = this.planet.ships.filter((k) => this.models[k]);
    if (!keys.length) return;
    const r = this.rng;
    const key = keys[Math.floor(r() * keys.length)];
    const big = /imperial|zenith/.test(key);
    const len = big ? 26 + r() * 20 : 12 + r() * 6;
    const g = this._mesh(key, len);
    const p = road.pointAt(player.roadIdx + 40, this._p);
    const fwdX = Math.sin(p.h), fwdZ = -Math.cos(p.h);
    const over = r() < 0.6; // most fly toward and over you; some overtake from behind
    const start = over ? 900 + r() * 500 : -500;
    const side = (r() - 0.5) * (over ? 260 : 120);
    const pos = new THREE.Vector3(player.pos.x + fwdX * start + Math.cos(p.h) * side, player.pos.y + 45 + r() * (big ? 220 : 140), player.pos.z + fwdZ * start + Math.sin(p.h) * side);
    const sp = (big ? 45 : 90) + r() * (big ? 40 : 90);
    const dirSign = over ? -1 : 1;
    const vel = new THREE.Vector3(fwdX * dirSign, 0, fwdZ * dirSign).multiplyScalar(sp);
    vel.x += (r() - 0.5) * 30; vel.z += (r() - 0.5) * 30;
    this.ships.push({ g, pos, vel, t: 0, life: 40, len, near: false, wob: r() * 10 });
  }

  update(dt, player, road, time) {
    // ---- speeders on the lane ----
    const idx = player.roadIdx;
    const want = Math.round(this.density);
    this.cool -= dt;
    if (this.cars.length < want && this.cool <= 0) { this._spawnCar(idx, road, player); this.cool = 1.2 + this.rng() * 2; }
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const c = this.cars[i];
      let target = c.v0;
      if (road.townAt(Math.floor(c.s))) target = Math.min(target, 14);
      for (const o of this.cars) { // keep a safe gap to whoever is ahead in the same lane
        if (o === c || o.dir !== c.dir) continue;
        const gap = (o.s - c.s) * DS * c.dir;
        if (gap > 0 && gap < 30) target = Math.min(target, o.v * (gap / 30));
      }
      if (c.dir > 0) { // never rear-end the player
        const gap = (idx - c.s) * DS;
        const pl = road.pointAt(idx, this._p2);
        const lat = (player.pos.x - pl.x) * Math.cos(pl.h) + (player.pos.z - pl.z) * Math.sin(pl.h);
        if (gap > 0 && gap < 28 && lat > 0) target = Math.min(target, Math.max(0, player.speed - 2));
      }
      c.v += (target - c.v) * Math.min(1, dt * 1.5);
      c.s += (c.dir * c.v * dt) / DS;
      if (c.s < idx - 75 || c.s > idx + 330 || c.s < 1 || c.s > road.count - 3) {
        this.group.remove(c.g); this.cars.splice(i, 1); continue;
      }
      const p = road.pointAt(c.s, this._p);
      const ahead = road.pointAt(c.s + c.dir * 6, this._p2);
      let dh = ahead.h - p.h;
      const rx = Math.cos(p.h), rz = Math.sin(p.h);
      c.g.position.set(p.x + rx * LANE * c.dir, p.y + c.hover + Math.sin(time * 2 + c.phase) * 0.08, p.z + rz * LANE * c.dir);
      const yaw = p.h + (c.dir < 0 ? Math.PI : 0);
      c.roll += (-dh * c.v * 0.06 - c.roll) * Math.min(1, dt * 3);
      c.g.rotation.order = 'YXZ';
      c.g.rotation.set(Math.atan2(ahead.y - p.y, 24), -yaw, Math.max(-0.4, Math.min(0.4, c.roll)));
      // gentle push if the player drifts into a speeder (no crashes)
      const dx = player.pos.x - c.g.position.x, dz = player.pos.z - c.g.position.z, d = Math.hypot(dx, dz);
      const rr = c.len * 0.45 + 1.2;
      if (d < rr && d > 0.01) {
        player.pos.x += (dx / d) * (rr - d) * 0.6; player.pos.z += (dz / d) * (rr - d) * 0.6;
        player.vel.multiplyScalar(0.985); player.shake = Math.min(0.6, player.shake + 0.05);
      }
    }
    // ---- ships overhead ----
    this.shipCool -= dt;
    if (this.ships.length < this.shipCount && this.shipCool <= 0) { this._spawnShip(player, road); this.shipCool = 4 + this.rng() * 8; }
    for (let i = this.ships.length - 1; i >= 0; i--) {
      const sh = this.ships[i];
      sh.t += dt;
      sh.pos.addScaledVector(sh.vel, dt);
      sh.g.position.copy(sh.pos);
      sh.g.position.y += Math.sin(time * 0.7 + sh.wob) * 3;
      sh.g.rotation.order = 'YXZ';
      sh.g.rotation.set(0, -Math.atan2(sh.vel.x, -sh.vel.z), Math.sin(time * 0.5 + sh.wob) * 0.12);
      const d = sh.pos.distanceTo(player.pos);
      if (d < 220 && !sh.near) { sh.near = true; if (this.onFlyby) this.onFlyby(sh.len > 20); }
      if (sh.t > sh.life || (sh.t > 5 && d > 2200)) { this.group.remove(sh.g); this.ships.splice(i, 1); }
    }
  }
}
