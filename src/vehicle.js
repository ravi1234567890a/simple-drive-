// Player speeder (Quaternius CC0 ship models, repainted) + hover physics + cruise control.
import * as THREE from 'three';
import { model, fxTexture, shipMaterial } from './assets.js';
import { patch } from './look.js';
import { clamp, lerp } from './noise.js';
import { LANE } from './road.js';

export const PAINTS = [
  { id: 'ember', name: 'Ember', trim: '#e2582a', hull: '#f4efe6' },
  { id: 'teal', name: 'Lagoon', trim: '#1f9c98', hull: '#f2f0ea' },
  { id: 'gold', name: 'Marigold', trim: '#eda62b', hull: '#d9dde2' },
  { id: 'rose', name: 'Rose', trim: '#d9587c', hull: '#f5ebea' },
  { id: 'night', name: 'Midnight', trim: '#5fc8ff', hull: '#5d6675' },
];

const BASE = { vmax: 74, boost: 118, accel: 21, boostAccel: 36, brake: 36, steerLo: 1.6, steerHi: 0.78, grip: 4.6, hover: 1.25, k: 40, c: 7.5, bank: 0.85, len: 6 };
// jets: engine positions as fractions of the model's half width, height and half length
export const VEHICLES = {
  ship_executioner: { name: 'Kestrel', ...BASE, len: 6.4, jets: [[-0.82, 0.32], [-0.2, 0.36], [0.2, 0.36], [0.82, 0.32]], jet: 0.62 },
  ship_striker: { name: 'Heron', ...BASE, vmax: 80, boost: 125, steerHi: 0.72, len: 6.6, jets: [[-0.3, 0.36], [0.3, 0.36]], jet: 0.7 },
  ship_dispatcher: { name: 'Swift', ...BASE, vmax: 78, grip: 5.2, len: 7, jets: [[-0.22, 0.3], [0.22, 0.3]], jet: 0.7 },
  ship_challenger: { name: 'Badger', ...BASE, vmax: 66, accel: 17, grip: 6, bank: 0.6, len: 6.6, jets: [[-0.26, 0.3], [0.26, 0.3]], jet: 0.9 },
  ship_omen: { name: 'Manta', ...BASE, vmax: 86, boost: 135, accel: 25, steerHi: 0.68, len: 7, jets: [[-0.12, 0.4], [0.12, 0.4]], jet: 0.8 },
  // open speeder bikes (Kenney Space Kit): lighter, twitchier, closer to the ground
  'kenney_craft-speedera': { name: 'Sparrow', kind: 'bike', ...BASE, vmax: 82, boost: 128, accel: 26, steerLo: 1.9, steerHi: 0.9, grip: 5.4, hover: 1.0, bank: 1.15, len: 4.2, jets: [[-0.35, 0.38], [0.35, 0.38]], jet: 0.55 },
  'kenney_craft-speederb': { name: 'Dart', kind: 'bike', ...BASE, vmax: 88, boost: 134, accel: 27, steerLo: 1.8, steerHi: 0.84, grip: 5, hover: 0.95, bank: 1.25, len: 4.0, jets: [[-0.4, 0.5], [0.4, 0.5]], jet: 0.5 },
  'kenney_craft-speederc': { name: 'Vesper', kind: 'bike', ...BASE, vmax: 78, boost: 124, accel: 23, steerLo: 1.7, steerHi: 0.86, grip: 6, hover: 1.05, bank: 0.95, len: 4.6, jets: [[-0.29, 0.67], [0.29, 0.67]], jet: 0.6 },
  'kenney_craft-speederd': { name: 'Comet', kind: 'bike', ...BASE, vmax: 92, boost: 142, accel: 28, steerLo: 1.7, steerHi: 0.74, grip: 4.8, hover: 1.05, bank: 1.1, len: 4.8, jets: [[-0.29, 0.44], [0.29, 0.44]], jet: 0.62 },
  'kenney_craft-racer': { name: 'Zephyr', kind: 'bike', ...BASE, vmax: 96, boost: 150, accel: 30, boostAccel: 40, steerLo: 1.9, steerHi: 0.7, grip: 4.4, hover: 0.9, bank: 1.3, len: 3.9, jets: [[-0.42, 0.47], [0.42, 0.47]], jet: 0.55 },
  'kenney_craft-cargoa': { name: 'Mule', kind: 'bike', ...BASE, vmax: 62, boost: 98, accel: 15, steerLo: 1.4, steerHi: 0.8, grip: 6.5, hover: 1.3, bank: 0.5, len: 5.4, jets: [[-0.75, 0.37], [0.75, 0.37]], jet: 0.75 },
};
// 0..1 ratings shown in the garage
export function rating(v) { return { speed: clamp((v.vmax - 55) / 45, 0.05, 1), boost: clamp((v.boost - 90) / 65, 0.05, 1), handling: clamp((v.steerHi - 0.6) / 0.35 * 0.5 + (v.grip - 4) / 3 * 0.5, 0.05, 1) }; }
// Kenney's named materials are repainted with the chosen colours
const bikePalette = (p) => ({ __id: 'paint_' + p.id, metal: p.hull, metalRed: p.trim, metalDark: '#3f444c', dark: '#1d2026' });

// flat-coloured speeder bikes: glossy paint with the same soft sky rim as the ships
function bikeMaterial() {
  return patch(new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60, specular: 0x555555 }), (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight += uHazeSun * pow( 1.0 - max( dot( normalize( vViewPosition ), normal ), 0.0 ), 3.0 ) * 0.28;
#include <opaque_fragment>`);
  }, 'bike');
}

// soft round glow drawn by the GPU (no texture)
export function glowMaterial(color) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
    uniforms: { c: { value: new THREE.Color(color) }, uK: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; vec4 mv = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ); vec2 s = vec2( length( modelMatrix[0].xyz ), length( modelMatrix[1].xyz ) ); mv.xy += position.xy * s; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying vec2 vUv; uniform vec3 c; uniform float uK; void main(){ float r = length( vUv ); float a = exp( -r * r * 5.0 ) - 0.007; float core = smoothstep( 0.32, 0.05, r ); if ( a < 0.0 ) discard; gl_FragColor = vec4( ( c * a + vec3( core ) * 0.8 ) * uK, 1.0 ); }',
  });
}
const GLOW_GEO = new THREE.PlaneGeometry(1, 1);

// light ribbons that stream from the engines
class Trail {
  constructor(scene, n = 13) {
    this.n = n; this.pts = [];
    const g = this.geo = new THREE.BufferGeometry();
    this.p = new Float32Array(n * 6); this.a = new Float32Array(n * 2);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aA', new THREE.BufferAttribute(this.a, 1).setUsage(THREE.DynamicDrawUsage));
    const idx = []; for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    g.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, uniforms: { c: { value: new THREE.Color() } },
      vertexShader: 'attribute float aA; varying float v; void main(){ v = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: 'varying float v; uniform vec3 c; void main(){ gl_FragColor = vec4( c * v * v, 1.0 ); }' });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.origin = new THREE.Vector3();
    scene.add(this.mesh);
  }
  reset() { this.pts.length = 0; }
  update(pos, rx, rz, strength, color) {
    const P = this.pts, h = P[0];
    if (h && h.p.distanceTo(pos) > 40) P.length = 0;
    if (!P[1] || P[1].p.distanceTo(pos) > 0.9) { P.unshift({ p: pos.clone(), s: strength, rx, rz }); if (P.length > this.n) P.pop(); }
    else { P[0].p.copy(pos); P[0].s = strength; }
    this.mesh.position.copy(pos); this.mat.uniforms.c.value.copy(color);
    for (let i = 0; i < this.n; i++) {
      const q = P[Math.min(i, P.length - 1)], f = 1 - i / (this.n - 1), w = 0.05 * (0.3 + f);
      const x = q.p.x - pos.x, y = q.p.y - pos.y, z = q.p.z - pos.z;
      this.p.set([x - q.rx * w, y, z - q.rz * w, x + q.rx * w, y, z + q.rz * w], i * 6);
      this.a[i * 2] = this.a[i * 2 + 1] = i < P.length ? f * q.s : 0;
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.aA.needsUpdate = true;
  }
}

// lowest points of the ship's real shape (7 x 5 grid), in body space: used to keep wings out of the ground
function underside(md, s) {
  const NX = 7, NZ = 5, W = md.size.x, L = md.size.z, cell = new Map();
  for (const part of md.parts) {
    const a = part.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), y = a.getY(i), z = a.getZ(i);
      const k = Math.min(NX - 1, Math.floor((x / W + 0.5) * NX)) * NZ + Math.min(NZ - 1, Math.floor((z / L + 0.5) * NZ));
      const c = cell.get(k); if (!c || y < c.y) cell.set(k, { x, y, z });
    }
  }
  return [...cell.values()].map((c) => new THREE.Vector3(-c.x * s, c.y * s - 0.55, -c.z * s)); // the mesh is turned round to face -Z
}
const CLEAR = 0.3; // metres always kept between hull and ground
const _h = new THREE.Vector3();

export class Vehicle {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.bodyPivot = new THREE.Group();
    this.root.add(this.bodyPivot);
    scene.add(this.root);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.roll = 0; this.pitch = 0; this.speed = 0; this.yawRate = 0; this.drift = 0; this.energy = 1;
    this.steerS = 0; this.odometer = 0; this.airborne = 0; this.boosting = false;
    this.throttleVis = 0; this.shake = 0; this.groundY = 0; this.hit = 0; this.overLiquid = null;
    this.spec = VEHICLES.ship_executioner;
    this.flames = [];
  }

  async init(quality) {
    const circle = await fxTexture('circle');
    this.flameMat = glowMaterial('#59b8ff');
    this.trails = [new Trail(this.scene), new Trail(this.scene)]; this._tp = new THREE.Vector3(); this._tc = new THREE.Color();
    if (quality !== 'low') {
      this.head = new THREE.SpotLight(0xfff1dc, 0, 140, 0.5, 0.6, 1.2);
      this.head.position.set(0, 2.2, -3);
      this.head.target.position.set(0, -1.5, -46);
      this.root.add(this.head, this.head.target);
    }
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: circle, color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    this.blob.renderOrder = 2;
    this.scene.add(this.blob);
  }

  async setType(key, paintId) {
    if (!VEHICLES[key]) key = 'ship_executioner';
    this.type = key; this.spec = VEHICLES[key];
    const paint = PAINTS.find((p) => p.id === paintId) || PAINTS[0];
    const job = (this.job = (this.job || 0) + 1);
    const bike = this.spec.kind === 'bike';
    const md = await model(key, bike ? bikePalette(paint) : undefined);
    if (job !== this.job) return; // a newer choice was made while this one loaded
    if (this.mesh) { this.bodyPivot.remove(this.mesh); this.mesh.traverse((o) => { if (o.material) o.material.dispose(); }); }
    for (const f of this.flames) this.bodyPivot.remove(f);
    const g = new THREE.Group();
    const s = this.spec.len / Math.max(md.size.x, md.size.z);
    for (const part of md.parts) {
      const m = new THREE.Mesh(part.geometry, bike ? bikeMaterial() : shipMaterial(part.map, paint));
      m.castShadow = true;
      g.add(m);
    }
    g.scale.setScalar(s); g.rotation.y = Math.PI; // models face +Z
    g.position.y = -0.55;
    this.mesh = g;
    this.bodyPivot.add(g);
    this.hull = underside(md, s); this.hullLow = this.hull.map((p) => p.y).sort((a, b) => a - b)[Math.min(10, this.hull.length - 1)];
    const L = md.size.z * s, Wd = md.size.x * s;
    this.flames = this.spec.jets.map(([x, y]) => {
      const sp = new THREE.Mesh(GLOW_GEO, this.flameMat);
      sp.position.set((x * Wd) / 2, -0.55 + y * md.size.y * s, L / 2 - 0.1); sp.renderOrder = 5;
      this.bodyPivot.add(sp);
      return sp;
    });
    for (const t of this.trails) t.reset();
    this.blob.scale.set(Wd * 1.15, 1, L * 1.15);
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
    // boost runs on a charge that refills while you cruise
    if (this.energy === undefined) this.energy = 1;
    if (this.energy < 0.02) this._empty = true; else if (this.energy > 0.25) this._empty = false;
    this.boosting = boost && throttle > 0.1 && !this._empty;
    this.energy = clamp(this.energy + dt * (this.boosting ? -1 / 7 : 1 / 11), 0, 1);
    // braking while turning hard at speed lets the tail slide out
    const slide = !this.calm && brake > 0.3 && Math.abs(steer) > 0.4 && this.speed > 22;
    this.drift += ((slide ? 1 : 0) - (this.drift || 0)) * Math.min(1, dt * (slide ? 5 : 2.5));
    if (slide) brake *= 0.35;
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
    a -= Math.sign(vF) * 0.9 + 0.00035 * vF * Math.abs(vF); // drag always works against the motion
    if (throttle === 0 && brake === 0 && Math.abs(vF) < 0.6) vF *= 0.9;
    vF += a * dt;
    if (vF < -12) vF = -12;
    this.steerS += (steer - this.steerS) * Math.min(1, dt * 7);
    const sp = clamp(Math.abs(vF) / s.vmax, 0, 1.6);
    const steerRate = lerp(s.steerLo, s.steerHi, Math.min(1, sp)) * (sp < 0.08 ? 0.5 + sp * 6 : 1);
    this.yawRate = this.steerS * steerRate * (vF < -0.5 ? -1 : 1) * (1 + 0.45 * (this.drift || 0));
    this.yaw += this.yawRate * dt;
    const grip = (this.boosting ? s.grip * 0.65 : s.grip) * (1 - 0.72 * (this.drift || 0));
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
    // lie along sideways slopes, then lean into the turn on top of that
    const gR = world.groundAt(this.pos.x + nrx * 2.5, this.pos.z + nrz * 2.5), gL = world.groundAt(this.pos.x - nrx * 2.5, this.pos.z - nrz * 2.5);
    const side = clamp(Math.atan2(gR - gL, 5), -0.6, 0.6) * (1 - this.airborne * 0.8);
    const rollT = side + clamp(-this.yawRate * Math.max(0, vF) * 0.017 * s.bank, -0.5, 0.5) - this.steerS * 0.06 * s.bank;
    this.roll += ((this.calm ? side + (rollT - side) * 0.45 : rollT) - this.roll) * Math.min(1, dt * (this.calm ? 2 : 5));
    this.throttleVis += ((this.boosting ? 1.6 : throttle) - this.throttleVis) * Math.min(1, dt * 6);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    this.hit = Math.max(0, this.hit - dt * 2);
  }

  syncVisual(time, day, world, dt) {
    this.root.position.copy(this.pos);
    this.bodyPivot.position.set(0, Math.sin(time * 2.3) * 0.05 + Math.sin(time * 5.1) * 0.015, 0);
    this.root.rotation.order = 'YXZ';
    this.root.rotation.set(this.pitch, -this.yaw, this.roll);
    // raise the ship just enough that no part of the hull touches the ground
    if (this.hull && world) {
      let need = 0, soon = 0; const by = this.bodyPivot.position.y;
      for (const p of this.hull) {
        _h.set(p.x, p.y + by, p.z).applyEuler(this.root.rotation).add(this.pos);
        need = Math.max(need, world.groundAt(_h.x, _h.z) + CLEAR - _h.y);
        if (p.y < this.hullLow) { // where the lowest parts will be in a moment, so it starts rising early
          const ax = _h.x + this.vel.x * 0.16, az = _h.z + this.vel.z * 0.16;
          soon = Math.max(soon, world.groundAt(ax, az) + CLEAR - _h.y - this.vel.y * 0.16);
        }
      }
      const L0 = this.lift || 0, goal = Math.min(3, Math.max(need, soon));
      this.lift = Math.max(need, L0 + (goal - L0) * (1 - Math.exp(-dt * (goal > L0 ? 14 : 4))));
      this.root.position.y += this.lift;
    }
    const f = 0.5 + this.throttleVis * 0.6 + Math.sin(time * 40) * 0.05;
    for (const fl of this.flames) fl.scale.setScalar(2.1 * this.spec.jet * f);
    if (this.flameMat) {
      const c = this.flameMat.uniforms.c.value; c.setRGB(this.boosting ? 1.0 : 0.25, this.boosting ? 0.6 : 0.62, this.boosting ? 0.25 : 1.0);
      this.root.updateMatrixWorld(true);
      const k = clamp(this.speed / this.spec.vmax, 0, 1.4) * (0.03 + 0.5 * (1 - day)) * (this.boosting ? 2 : 1) + (this.boosting ? 0.25 : 0), rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);
      this._tc.copy(c); if (!this.boosting) this._tc.setRGB(0.08, 0.4, 1.0);
      [this.flames[0], this.flames[this.flames.length - 1]].forEach((f2, i) => { f2.getWorldPosition(this._tp); this.trails[i].update(this._tp, rx, rz, Math.sqrt(k), this._tc); });
    }
    if (this.head) this.head.intensity = (1 - day) * 70;
    if (this.blob) {
      this.blob.position.set(this.pos.x, this.groundY + 0.08, this.pos.z);
      this.blob.rotation.y = -this.yaw;
      this.blob.material.opacity = clamp(0.6 - (this.pos.y - this.groundY) * 0.08, 0.05, 0.6) * (0.4 + 0.6 * day) * (this.mapShadow ? 0.45 : 1);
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
    const steer = v.calm ? clamp(d * 1.7 - v.yawRate * 0.45, -0.6, 0.6) : clamp(d * 2.6 - v.yawRate * 0.25, -1, 1);
    const throttle = v.speed < target ? clamp((target - v.speed) * 0.2 + 0.3, 0, 1) : 0;
    const brake = v.speed > target + 6 ? 0.5 : 0;
    return { steer, throttle, brake };
  }
}
