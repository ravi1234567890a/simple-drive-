// Player speeder (Kenney Space Kit CC0 models, repainted) + hover physics + cruise control.
import * as THREE from 'three';
import { model, fxTexture } from './assets.js';
import { clamp, lerp } from './noise.js';
import { LANE } from './road.js';

export const PAINTS = [
  { id: 'sand', name: 'Dune Tan', p: { __id: 'p-sand', metal: '#dccbb0', metalDark: '#a8957a', metalRed: '#9a4a2a', dark: '#3e3630' } },
  { id: 'red', name: 'Racer Red', p: { __id: 'p-red', metal: '#e8e8e8', metalDark: '#b0b0b0', metalRed: '#c0281e', dark: '#26262a' } },
  { id: 'black', name: 'Midnight', p: { __id: 'p-black', metal: '#2a2c32', metalDark: '#1c1d22', metalRed: '#c9a347', dark: '#111214' } },
  { id: 'green', name: 'Scout Olive', p: { __id: 'p-green', metal: '#7a8458', metalDark: '#5c6444', metalRed: '#d9d4c0', dark: '#2e3226' } },
  { id: 'white', name: 'Arctic', p: { __id: 'p-white', metal: '#f2f4f6', metalDark: '#c8ccd2', metalRed: '#2f6fb3', dark: '#30343a' } },
];

const BASE = { vmax: 74, boost: 118, accel: 21, boostAccel: 36, brake: 36, steerLo: 1.6, steerHi: 0.78, grip: 4.6, hover: 1.2, k: 40, c: 7.5, bank: 0.85, len: 4.6 };
export const VEHICLES = {
  'kenney_craft-speedera': { name: 'Sand Skimmer', ...BASE },
  'kenney_craft-speederb': { name: 'Dune Dart', ...BASE, vmax: 70, grip: 5.2, len: 4.8 },
  'kenney_craft-speederc': { name: 'Ridge Runner', ...BASE, vmax: 80, boost: 125, steerHi: 0.7, len: 4.4 },
  'kenney_craft-speederd': { name: 'Canyon Hauler', ...BASE, vmax: 64, accel: 17, grip: 6, bank: 0.5, len: 5.2 },
  'kenney_craft-racer': { name: 'Comet Racer', ...BASE, vmax: 86, boost: 135, accel: 25, steerHi: 0.66, len: 4.2 },
};

export class Vehicle {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.bodyPivot = new THREE.Group();
    this.root.add(this.bodyPivot);
    scene.add(this.root);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.roll = 0; this.pitch = 0; this.speed = 0; this.yawRate = 0;
    this.steerS = 0; this.odometer = 0; this.airborne = 0; this.boosting = false;
    this.throttleVis = 0; this.shake = 0; this.groundY = 0; this.hit = 0; this.overLiquid = null;
    this.spec = VEHICLES['kenney_craft-speedera'];
    this.flames = [];
  }

  async init(quality) {
    const spark = await fxTexture('spark1'), circle = await fxTexture('circle');
    this.flameMat = new THREE.SpriteMaterial({ map: spark, color: 0x6fc8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false });
    if (quality !== 'low') {
      this.head = new THREE.SpotLight(0xfff1dc, 0, 140, 0.5, 0.6, 1.2);
      this.head.position.set(0, 0.8, -2);
      this.head.target.position.set(0, -2, -30);
      this.root.add(this.head, this.head.target);
    }
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: circle, color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    this.blob.renderOrder = 2;
    this.scene.add(this.blob);
  }

  async setType(key, paintId) {
    if (!VEHICLES[key]) key = 'kenney_craft-speedera';
    this.type = key; this.spec = VEHICLES[key];
    const paint = PAINTS.find((p) => p.id === paintId) || PAINTS[0];
    const md = await model(key, paint.p);
    if (this.mesh) { this.bodyPivot.remove(this.mesh); this.mesh.traverse((o) => { if (o.material) o.material.dispose(); }); }
    for (const f of this.flames) this.bodyPivot.remove(f);
    const g = new THREE.Group();
    const s = this.spec.len / Math.max(md.size.x, md.size.z);
    for (const part of md.parts) {
      const m = new THREE.Mesh(part.geometry, new THREE.MeshPhongMaterial({ map: part.map, vertexColors: true, shininess: 60, specular: 0x555555 }));
      m.castShadow = true;
      g.add(m);
    }
    g.scale.setScalar(s);
    g.position.y = -0.45;
    this.mesh = g;
    this.bodyPivot.add(g);
    const L = md.size.z * s, Wd = md.size.x * s;
    this.flames = [-0.22, 0.22].map((x) => {
      const sp = new THREE.Sprite(this.flameMat);
      sp.position.set(x * Wd, -0.1, L / 2 + 0.15);
      this.bodyPivot.add(sp);
      return sp;
    });
    this.blob.scale.set(Wd * 1.3, 1, L * 1.3);
  }

  place(road, idx) {
    const p = road.pointAt(idx, {});
    this.pos.set(p.x + Math.cos(p.h) * LANE, p.y + this.spec.hover, p.z + Math.sin(p.h) * LANE);
    this.yaw = p.h; this.vel.set(0, 0, 0); this.speed = 0; this.roadIdx = Math.floor(idx);
  }

  update(dt, input, world, autopilot, traffic) {
    const s = this.spec;
    const road = world.road;
    this.roadIdx = road.track(this.pos.x, this.pos.z, this.roadIdx || 0);
    let throttle = input.throttle, brake = input.brake, steer = input.steer, boost = input.boost;
    if (autopilot && autopilot.on) {
      const ap = autopilot.control(this, road, traffic);
      throttle = ap.throttle; brake = ap.brake; steer = ap.steer; boost = false;
    }
    this.boosting = boost && throttle > 0.1;
    const fx = Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);
    let vF = this.vel.x * fx + this.vel.z * fz;
    let vR = this.vel.x * rx + this.vel.z * rz;
    const vmax = this.boosting ? s.boost : s.vmax;
    let a = 0;
    if (throttle > 0) {
      const acc = this.boosting ? s.boostAccel : s.accel;
      a += throttle * acc * Math.max(0, 1 - Math.max(0, vF) / vmax);
      if (vF > vmax) a -= (vF - vmax) * 0.8;
    }
    if (brake > 0) a -= (vF > 0.5 ? s.brake : 8) * brake;
    a -= 0.9 + 0.00035 * vF * Math.abs(vF);
    if (throttle === 0 && brake === 0 && Math.abs(vF) < 0.6) vF *= 0.9;
    vF += a * dt;
    if (vF < -12) vF = -12;
    this.steerS += (steer - this.steerS) * Math.min(1, dt * 7);
    const sp = clamp(Math.abs(vF) / s.vmax, 0, 1.6);
    const steerRate = lerp(s.steerLo, s.steerHi, Math.min(1, sp)) * (sp < 0.08 ? 0.5 + sp * 6 : 1);
    this.yawRate = this.steerS * steerRate * (vF < -0.5 ? -1 : 1);
    this.yaw += this.yawRate * dt;
    const grip = this.boosting ? s.grip * 0.65 : s.grip;
    vR *= Math.exp(-grip * dt);
    const nfx = Math.sin(this.yaw), nfz = -Math.cos(this.yaw), nrx = Math.cos(this.yaw), nrz = Math.sin(this.yaw);
    this.vel.x = nfx * vF + nrx * vR;
    this.vel.z = nfz * vF + nrz * vR;
    const g = world.groundAt(this.pos.x, this.pos.z);
    this.groundY = g;
    const h = this.pos.y - g;
    const range = s.hover * 3.2;
    let ay = -14;
    if (h < range) { ay += 14 + s.k * (s.hover - h) - s.c * this.vel.y; this.airborne = Math.max(0, this.airborne - dt * 4); }
    else this.airborne = Math.min(1, this.airborne + dt * 2);
    if (input.hop && h < range) { this.vel.y = 7.5; input.hop = false; }
    this.vel.y += ay * dt;
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt; this.pos.y += this.vel.y * dt;
    const g2 = world.groundAt(this.pos.x, this.pos.z);
    if (this.pos.y < g2 + 0.35) {
      this.pos.y = g2 + 0.35;
      if (this.vel.y < 0) { if (this.vel.y < -9) this.shake = Math.min(1, this.shake + 0.4); this.vel.y = 0; }
    }
    const col = this._col || (this._col = {});
    if (world.collide(this.pos.x, this.pos.z, 1.0, col)) {
      this.pos.x += col.nx * col.pen; this.pos.z += col.nz * col.pen;
      const vn = this.vel.x * col.nx + this.vel.z * col.nz;
      if (vn < 0) {
        this.vel.x -= vn * col.nx * 1.5; this.vel.z -= vn * col.nz * 1.5;
        this.vel.x *= 0.55; this.vel.z *= 0.55;
        this.hit = Math.min(1, -vn / 30 + 0.2); this.shake = Math.min(1, this.shake + this.hit);
      }
    }
    this.overLiquid = world.liquidAt(this.pos.x, this.pos.z);
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this.odometer += this.speed * dt;
    const ahead0 = world.groundAt(this.pos.x + nfx * 4, this.pos.z + nfz * 4);
    const slope = (ahead0 - this.groundY) / 4;
    if (slope > 0.75 && vF > 5) {
      const k = Math.min(0.95, (slope - 0.75) * 1.4) * dt * 4;
      this.vel.x -= nfx * vF * k; this.vel.z -= nfz * vF * k;
    }
    const behind = world.groundAt(this.pos.x - nfx * 3, this.pos.z - nfz * 3);
    let pt = Math.atan2(ahead0 - behind, 7) * (1 - this.airborne * 0.7) + clamp(this.vel.y * 0.02, -0.25, 0.25) * this.airborne;
    pt += clamp(-a * 0.004, -0.06, 0.06);
    this.pitch += (pt - this.pitch) * Math.min(1, dt * 6);
    const rollT = clamp(-this.yawRate * Math.max(0, vF) * 0.022 * s.bank, -0.7, 0.7) - this.steerS * 0.08 * s.bank;
    this.roll += (rollT - this.roll) * Math.min(1, dt * 5);
    this.throttleVis += ((this.boosting ? 1.6 : throttle) - this.throttleVis) * Math.min(1, dt * 6);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    this.hit = Math.max(0, this.hit - dt * 2);
  }

  syncVisual(time, day) {
    this.root.position.copy(this.pos);
    this.bodyPivot.position.set(0, Math.sin(time * 2.3) * 0.05 + Math.sin(time * 5.1) * 0.015, 0);
    this.root.rotation.order = 'YXZ';
    this.root.rotation.set(this.pitch, -this.yaw, this.roll);
    const f = 0.5 + this.throttleVis * 0.6 + Math.sin(time * 40) * 0.05;
    for (const fl of this.flames) fl.scale.setScalar(0.9 * f);
    if (this.flameMat) this.flameMat.color.setRGB(0.4 + (this.boosting ? 0.6 : 0), 0.75, 1.0);
    if (this.head) this.head.intensity = (1 - day) * 70;
    if (this.blob) {
      this.blob.position.set(this.pos.x, this.groundY + 0.08, this.pos.z);
      this.blob.rotation.y = -this.yaw;
      this.blob.material.opacity = clamp(0.6 - (this.pos.y - this.groundY) * 0.08, 0.05, 0.6) * (0.4 + 0.6 * day);
    }
  }
}

// Cruise control: keeps to the right lane, follows traffic, slows for bends (like Slow Roads' autodrive)
export class Autopilot {
  constructor() { this.on = false; this.speed = 0.75; this.lane = LANE; this._p = {}; this._f = {}; }
  control(v, road, traffic) {
    const vf = Math.max(8, v.speed);
    const look = 14 + vf * 0.75;
    const tp = road.pointAt(v.roadIdx + look / 4, this._p);
    const tx = tp.x + Math.cos(tp.h) * this.lane, tz = tp.z + Math.sin(tp.h) * this.lane;
    const want = Math.atan2(tx - v.pos.x, -(tz - v.pos.z));
    let d = want - v.yaw;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    const far = road.pointAt(v.roadIdx + (look * 2.5) / 4, this._f);
    const cd = far.h - tp.h;
    let target = v.spec.vmax * this.speed * clamp(1 - Math.abs(cd) * 1.6, 0.45, 1);
    if (road.townAt(v.roadIdx + 20)) target = Math.min(target, 22); // cruise gently through towns
    if (traffic) { const lead = traffic.leaderAhead(v.roadIdx, this.lane > 0 ? 1 : -1, 45); if (lead) target = Math.min(target, Math.max(0, lead.speed - 1 + (lead.gap - 20) * 0.3)); }
    const steer = clamp(d * 2.6 - v.yawRate * 0.25, -1, 1);
    const throttle = v.speed < target ? clamp((target - v.speed) * 0.2 + 0.3, 0, 1) : 0;
    const brake = v.speed > target + 6 ? 0.5 : 0;
    return { steer, throttle, brake };
  }
}
