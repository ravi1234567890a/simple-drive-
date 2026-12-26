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
    this.calm = false; this.world = null; // set by main: calm skips squadrons; world lets ships land at spaceports
    this.squadCool = 50 + this.rng() * 40; this.landers = []; this.landCool = 6;
  }

  dispose() { this.landers = []; this.scene.remove(this.group); this.glowMat.dispose(); for (const m of this.mats.values()) m.dispose(); }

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

  // a tight V of fighters sweeping low over the lane toward you
  _spawnSquadron(player, road) {
    const keys = ['ship_striker', 'ship_challenger', 'ship_dispatcher'].filter((k) => this.models[k]);
    if (!keys.length) return;
    const r = this.rng, key = keys[Math.floor(r() * keys.length)], n = 3 + Math.floor(r() * 3);
    const p = road.pointAt(player.roadIdx + 40, this._p), fx = Math.sin(p.h), fz = -Math.cos(p.h), rx = Math.cos(p.h), rz = Math.sin(p.h);
    const side = (r() - 0.5) * 60, alt = 26 + r() * 22, start = 1100 + r() * 300, sp = 130 + r() * 40;
    for (let i = 0; i < n; i++) {
      const row = Math.ceil(i / 2), lr = i === 0 ? 0 : (i % 2 ? -1 : 1);
      const len = 9 + r() * 1.5, g = this._mesh(key, len);
      const back = row * 16, out = lr * row * 13;
      const pos = new THREE.Vector3(player.pos.x + fx * (start + back) + rx * (side + out), player.pos.y + alt + row * 2, player.pos.z + fz * (start + back) + rz * (side + out));
      const vel = new THREE.Vector3(-fx * sp, 0, -fz * sp);
      this.ships.push({ g, pos, vel, t: 0, life: 22, len, near: i > 0, quiet: i > 0, big: true, wob: i * 0.7 });
    }
  }

  // a freighter coming down beside a spaceport, resting a while with its engines idling, then lifting off again
  _spawnLander(player, road) {
    const w = this.world; if (!w) return;
    const keys = ['ship_omen', 'ship_zenith', 'ship_dispatcher', 'ship_insurgent'].filter((k) => this.models[k]);
    if (!keys.length) return;
    const idx = player.roadIdx, r = this.rng;
    for (const T of w.towns.values()) {
      const t = T.t;
      if (!t.port || !T.ready || t.i1 < idx + 20 || t.i0 > idx + 600 / DS) continue;
      for (let tries = 0; tries < 8; tries++) {
        const at = r() < 0.5 ? t.i1 + 4 + r() * 16 : t.i0 - 4 - r() * 16, s = r() < 0.5 ? -1 : 1, off = (46 + r() * 34) * s;
        if (at < idx + 10) continue;
        const p = road.pointAt(at, this._p), x = p.x + Math.cos(p.h) * off, z = p.z + Math.sin(p.h) * off;
        if (w.collide(x, z, 16, {})) continue;
        const n = road.nearest(x, z); if (n.i >= 0 && n.d < 30) continue;
        const y = w.groundAt(x, z); if (Math.abs(w.groundAt(x + 10, z) - y) > 2.5 || Math.abs(w.groundAt(x, z + 10) - y) > 2.5) continue;
        const key = keys[Math.floor(r() * keys.length)], len = 20 + r() * 8, g = this._mesh(key, len);
        const pad = new THREE.Mesh(GEO, this.glowMat); pad.scale.setScalar(len * 0.8); pad.position.set(0, -1.5, 0); g.add(pad);
        const yaw = -p.h + (r() - 0.5) * 1.2, sky = 260 + r() * 120;
        g.rotation.order = 'YXZ'; g.rotation.set(0, yaw, 0);
        this.landers.push({ g, pad, x, z, y: y + len * 0.12 + 0.6, sky, yaw, t: 0, rest: 18 + r() * 16, down: 14, up: 11, len, near: false });
        return;
      }
    }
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
      if (d < 220 && !sh.near) { sh.near = true; if (this.onFlyby && !sh.quiet) this.onFlyby(sh.len > 20 || !!sh.big); }
      if (sh.t > sh.life || (sh.t > 5 && d > 2200)) { this.group.remove(sh.g); this.ships.splice(i, 1); }
    }
    // ---- squadrons ----
    this.squadCool -= dt;
    if (this.squadCool <= 0) { if (!this.calm && this.shipCount > 0) this._spawnSquadron(player, road); this.squadCool = 75 + this.rng() * 90; }
    // ---- ships landing at spaceports ----
    this.landCool -= dt;
    if (this.landCool <= 0 && this.landers.length < 1 && this.shipCount > 0) { this._spawnLander(player, road); this.landCool = 20 + this.rng() * 25; }
    for (let i = this.landers.length - 1; i >= 0; i--) {
      const L = this.landers[i]; L.t += dt;
      const t1 = L.down, t2 = t1 + L.rest, t3 = t2 + L.up;
      let h, thrust;
      if (L.t < t1) { const k = L.t / t1; h = L.sky * Math.pow(1 - k, 2.2); thrust = 0.5 + 0.8 * k; } // slows as it comes down
      else if (L.t < t2) { h = 0; thrust = 0.35; }
      else { const k = (L.t - t2) / L.up; h = L.sky * k * k * 2.4; thrust = 1.3 - 0.4 * k; const f = 500 * k * k * k; L.x -= Math.sin(L.yaw) * (f - (L.f || 0)); L.z -= Math.cos(L.yaw) * (f - (L.f || 0)); L.f = f; } // climbs away and heads off
      L.g.position.set(L.x, L.y + h + Math.sin(time * 1.3) * 0.12 * Math.min(1, h + 0.5), L.z);
      L.g.rotation.set(L.t > t2 ? Math.min(0.25, (L.t - t2) * 0.03) : 0, L.yaw, 0);
      L.pad.visible = h < 60; L.pad.scale.setScalar(L.len * (0.5 + thrust * 0.5) * Math.max(0.2, 1 - h / 60));
      const d = Math.hypot(player.pos.x - L.x, player.pos.z - L.z);
      if (!L.near && d < 260 && L.t < t1) { L.near = true; if (this.onFlyby) this.onFlyby(true); }
      if (L.t > t3 || d > 1600) { this.group.remove(L.g); this.landers.splice(i, 1); }
    }
  }
}
