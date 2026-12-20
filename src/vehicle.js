// Original hover vehicles (built from primitives) + hover physics.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, lerp } from './noise.js';

export const PAINTS = [
  { id: 'sand', name: 'Dune Tan', color: '#c9b08a', accent: '#7a3b22', suit: '#d8cdb8' },
  { id: 'red', name: 'Racer Red', color: '#b8261f', accent: '#f2f2f2', suit: '#2a2a2e' },
  { id: 'black', name: 'Midnight', color: '#1d1f24', accent: '#c9a347', suit: '#1a1a1d' },
  { id: 'green', name: 'Scout Olive', color: '#5f6b45', accent: '#d9d4c0', suit: '#6c705a' },
  { id: 'white', name: 'Arctic', color: '#e8ecef', accent: '#2f6fb3', suit: '#e6e6e6' },
];

export const VEHICLES = {
  bike: { name: 'Strider hover bike', vmax: 74, boost: 118, accel: 21, boostAccel: 36, brake: 36, steerLo: 1.65, steerHi: 0.78, grip: 4.2, hover: 1.15, k: 42, c: 7.5, bank: 1.0 },
  car: { name: 'Drifter landspeeder', vmax: 60, boost: 92, accel: 15, boostAccel: 26, brake: 30, steerLo: 1.3, steerHi: 0.62, grip: 6.0, hover: 0.95, k: 32, c: 7.0, bank: 0.35 },
};

function M(geo, o = {}) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(o.x || 0, o.y || 0, o.z || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new THREE.Vector3(o.sx || 1, o.sy || 1, o.sz || 1));
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.applyMatrix4(m);
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
function lathe(profile, segs = 16) {
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segs);
}
function cyl(r1, r2, len, seg = 12) { return new THREE.CylinderGeometry(r1, r2, len, seg); }
function capsule(r, len) { return new THREE.CapsuleGeometry(r, len, 4, 8); }

function buildModel(type, paint) {
  const parts = { paint: [], accent: [], dark: [], metal: [], suit: [], glass: [], glow: [], visor: [] };
  const nozzles = [];
  if (type === 'bike') {
    const body = lathe([[0.0, -1.62], [0.17, -1.58], [0.3, -1.3], [0.36, -0.6], [0.33, 0.2], [0.24, 0.9], [0.1, 1.45], [0.0, 1.62]], 18);
    parts.paint.push(M(body, { rx: -Math.PI / 2, sx: 0.85, sz: 0.62, y: 0.05 }));
    parts.accent.push(M(lathe([[0.0, 0.9], [0.245, 0.9], [0.18, 1.2], [0.0, 1.21]], 18), { rx: -Math.PI / 2, sx: 0.86, sz: 0.63, y: 0.06 }));
    for (const s of [-1, 1]) {
      parts.metal.push(M(cyl(0.15, 0.17, 1.55, 14), { rx: Math.PI / 2, x: 0.46 * s, y: -0.1, z: 0.35 }));
      parts.dark.push(M(new THREE.TorusGeometry(0.15, 0.035, 8, 16), { x: 0.46 * s, y: -0.1, z: -0.42 }));
      parts.paint.push(M(new THREE.BoxGeometry(0.34, 0.05, 0.7), { x: 0.28 * s, y: -0.02, z: 0.25, rz: 0.25 * s }));
      parts.accent.push(M(new THREE.BoxGeometry(0.04, 0.28, 0.42), { x: 0.16 * s, y: 0.32, z: 1.15, rz: -0.35 * s, rx: 0.4 }));
      parts.paint.push(M(new THREE.BoxGeometry(0.42, 0.03, 0.32), { x: 0.42 * s, y: 0.04, z: -0.65, rz: -0.12 * s }));
      nozzles.push(new THREE.Vector3(0.46 * s, -0.1, 1.16));
    }
    parts.dark.push(M(new THREE.BoxGeometry(0.36, 0.12, 0.62), { y: 0.3, z: 0.38 }));
    parts.dark.push(M(cyl(0.025, 0.025, 0.72, 8), { rz: Math.PI / 2, y: 0.44, z: -0.36 }));
    parts.metal.push(M(cyl(0.03, 0.04, 0.22, 8), { y: 0.33, z: -0.34, rx: 0.3 }));
    parts.glass.push(M(new THREE.PlaneGeometry(0.42, 0.26), { y: 0.48, z: -0.58, rx: -0.95 }));
    parts.dark.push(M(new THREE.BoxGeometry(0.5, 0.05, 1.2), { y: -0.26, z: -0.25 }));
    parts.glow.push(M(new THREE.PlaneGeometry(0.4, 1.0), { y: -0.29, z: -0.25, rx: Math.PI / 2 }));
    // rider
    parts.suit.push(M(capsule(0.16, 0.3), { y: 0.62, z: 0.12, rx: -0.95 }));
    parts.paint.push(M(new THREE.SphereGeometry(0.15, 14, 10), { y: 0.86, z: -0.18 }));
    parts.visor.push(M(new THREE.SphereGeometry(0.152, 14, 8, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.35, Math.PI * 0.3), { y: 0.86, z: -0.18, ry: -Math.PI / 2 }));
    for (const s of [-1, 1]) {
      parts.suit.push(M(capsule(0.055, 0.42), { x: 0.2 * s, y: 0.58, z: -0.2, rx: -1.15, rz: 0.15 * s }));
      parts.suit.push(M(capsule(0.07, 0.36), { x: 0.2 * s, y: 0.3, z: 0.35, rx: 1.2 }));
      parts.dark.push(M(new THREE.BoxGeometry(0.1, 0.1, 0.22), { x: 0.24 * s, y: 0.1, z: 0.12 }));
    }
  } else {
    const shape = new THREE.Shape();
    shape.moveTo(-0.95, -1.9); shape.lineTo(0.95, -1.9); shape.quadraticCurveTo(1.08, -0.4, 0.85, 0.9);
    shape.quadraticCurveTo(0.55, 1.95, 0, 2.35); shape.quadraticCurveTo(-0.55, 1.95, -0.85, 0.9); shape.quadraticCurveTo(-1.08, -0.4, -0.95, -1.9);
    const ex = new THREE.ExtrudeGeometry(shape, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 3, curveSegments: 10 });
    parts.paint.push(M(ex, { rx: -Math.PI / 2, y: -0.3 }));
    parts.dark.push(M(new THREE.BoxGeometry(1.35, 0.06, 1.5), { y: 0.25, z: 0.05 }));
    for (const s of [-1, 1]) {
      parts.dark.push(M(new THREE.BoxGeometry(0.5, 0.42, 0.55), { x: 0.34 * s, y: 0.42, z: 0.3 }));
      parts.dark.push(M(new THREE.BoxGeometry(0.5, 0.55, 0.12), { x: 0.34 * s, y: 0.62, z: 0.56, rx: -0.15 }));
      parts.metal.push(M(cyl(0.24, 0.26, 1.5, 16), { rx: Math.PI / 2, x: 1.12 * s, y: 0.08, z: 1.25 }));
      parts.accent.push(M(new THREE.TorusGeometry(0.25, 0.05, 8, 18), { x: 1.12 * s, y: 0.08, z: 0.5 }));
      parts.dark.push(M(new THREE.BoxGeometry(0.4, 0.08, 0.5), { x: 0.92 * s, y: 0.05, z: 1.2 }));
      parts.accent.push(M(new THREE.BoxGeometry(0.06, 0.06, 3.2), { x: 0.9 * s, y: 0.02, z: -0.2 }));
      nozzles.push(new THREE.Vector3(1.12 * s, 0.08, 2.02));
    }
    parts.glass.push(M(new THREE.PlaneGeometry(1.5, 0.45), { y: 0.38, z: -0.78, rx: -1.0 }));
    parts.glow.push(M(new THREE.PlaneGeometry(1.4, 3.2), { y: -0.44, z: 0.1, rx: Math.PI / 2 }));
    parts.suit.push(M(capsule(0.17, 0.32), { x: -0.34, y: 0.66, z: 0.25, rx: -0.2 }));
    parts.paint.push(M(new THREE.SphereGeometry(0.15, 14, 10), { x: -0.34, y: 1.02, z: 0.18 }));
    parts.visor.push(M(new THREE.SphereGeometry(0.152, 14, 8, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.35, Math.PI * 0.3), { x: -0.34, y: 1.02, z: 0.18, ry: -Math.PI / 2 }));
    parts.suit.push(M(capsule(0.05, 0.36), { x: -0.2, y: 0.62, z: -0.15, rx: -1.2 }));
    parts.suit.push(M(capsule(0.05, 0.36), { x: -0.48, y: 0.62, z: -0.15, rx: -1.2 }));
    parts.dark.push(M(new THREE.TorusGeometry(0.16, 0.025, 6, 16), { x: -0.34, y: 0.62, z: -0.45, rx: -0.6 }));
  }
  const mats = {
    paint: new THREE.MeshPhongMaterial({ color: paint.color, shininess: 70, specular: 0x666666 }),
    accent: new THREE.MeshPhongMaterial({ color: paint.accent, shininess: 50, specular: 0x444444 }),
    dark: new THREE.MeshPhongMaterial({ color: 0x232427, shininess: 30, specular: 0x222222 }),
    metal: new THREE.MeshPhongMaterial({ color: 0x8b8f96, shininess: 90, specular: 0x999999 }),
    suit: new THREE.MeshLambertMaterial({ color: paint.suit }),
    glass: new THREE.MeshPhongMaterial({ color: 0x223344, shininess: 120, specular: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }),
    glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.75, 1.0).multiplyScalar(1.6), toneMapped: false, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }),
    visor: new THREE.MeshPhongMaterial({ color: 0x0b0d12, shininess: 140, specular: 0xffffff }),
  };
  const g = new THREE.Group();
  for (const k in parts) {
    if (!parts[k].length) continue;
    const geo = mergeGeometries(parts[k]);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mats[k]);
    mesh.castShadow = k !== 'glow' && k !== 'glass';
    if (k === 'glow') mesh.userData.glow = true;
    g.add(mesh);
  }
  return { group: g, mats, nozzles };
}

export class Vehicle {
  constructor(scene, tex, type, paintId, quality) {
    this.scene = scene; this.tex = tex;
    this.root = new THREE.Group();
    this.bodyPivot = new THREE.Group();
    this.root.add(this.bodyPivot);
    scene.add(this.root);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.roll = 0; this.pitch = 0; this.speed = 0; this.yawRate = 0;
    this.steerS = 0; this.odometer = 0; this.airborne = 0; this.boosting = false;
    this.throttleVis = 0; this.shake = 0; this.groundY = 0; this.hit = 0; this.overLiquid = null;
    // flames (additive sprites)
    this.flameMat = new THREE.SpriteMaterial({ map: tex.glow, color: 0x6fc8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false });
    this.flames = [];
    // headlight (only on medium/high)
    if (quality !== 'low') {
      this.head = new THREE.SpotLight(0xfff1dc, 0, 140, 0.5, 0.6, 1.2);
      this.head.position.set(0, 0.6, -1.5);
      this.head.target.position.set(0, -2, -30);
      this.root.add(this.head, this.head.target);
    }
    // soft blob shadow for when shadow maps are off
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex.glow, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    this.blob.renderOrder = 2;
    scene.add(this.blob);
    this.setType(type, paintId);
  }

  setType(type, paintId) {
    this.type = type; this.spec = VEHICLES[type];
    const paint = PAINTS.find((p) => p.id === paintId) || PAINTS[0];
    if (this.model) { this.bodyPivot.remove(this.model.group); this.model.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }
    for (const f of this.flames) this.bodyPivot.remove(f);
    this.model = buildModel(type, paint);
    this.bodyPivot.add(this.model.group);
    this.flames = this.model.nozzles.map((n) => {
      const s = new THREE.Sprite(this.flameMat); s.position.copy(n); s.scale.setScalar(0.6); this.bodyPivot.add(s); return s;
    });
    this.blob.scale.set(type === 'car' ? 1.0 : 0.62, 1, type === 'car' ? 1.0 : 0.82);
  }

  place(road, idx) {
    const p = road.pointAt(idx, {});
    this.pos.set(p.x, p.y + this.spec.hover, p.z);
    this.yaw = p.h; this.vel.set(0, 0, 0); this.speed = 0; this.roadIdx = Math.floor(idx);
  }

  update(dt, input, world, autopilot) {
    const s = this.spec;
    const road = world.road;
    this.roadIdx = road.track(this.pos.x, this.pos.z, this.roadIdx || 0);
    let throttle = input.throttle, brake = input.brake, steer = input.steer, boost = input.boost;
    if (autopilot && autopilot.on) {
      const ap = autopilot.control(this, road);
      throttle = ap.throttle; brake = ap.brake; steer = ap.steer; boost = false;
    }
    this.boosting = boost && throttle > 0.1;
    const fx = Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);
    let vF = this.vel.x * fx + this.vel.z * fz;
    let vR = this.vel.x * rx + this.vel.z * rz;
    const vmax = this.boosting ? s.boost : s.vmax;
    // longitudinal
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
    // steering (speed sensitive, smoothed)
    this.steerS += (steer - this.steerS) * Math.min(1, dt * 7);
    const sp = clamp(Math.abs(vF) / s.vmax, 0, 1.6);
    const steerRate = lerp(s.steerLo, s.steerHi, Math.min(1, sp)) * (sp < 0.08 ? 0.5 + sp * 6 : 1);
    this.yawRate = this.steerS * steerRate * (vF < -0.5 ? -1 : 1);
    this.yaw += this.yawRate * dt;
    // lateral grip (hover vehicles slide a little; more while boosting)
    const grip = this.boosting ? s.grip * 0.65 : s.grip;
    vR *= Math.exp(-grip * dt);
    const nfx = Math.sin(this.yaw), nfz = -Math.cos(this.yaw), nrx = Math.cos(this.yaw), nrz = Math.sin(this.yaw);
    this.vel.x = nfx * vF + nrx * vR;
    this.vel.z = nfz * vF + nrz * vR;
    // vertical: repulsor spring within range, gravity beyond
    const g = world.groundAt(this.pos.x, this.pos.z);
    this.groundY = g;
    const h = this.pos.y - g;
    const range = s.hover * 3.2;
    let ay = -14;
    if (h < range) {
      ay += 14 + s.k * (s.hover - h) - s.c * this.vel.y;
      this.airborne = Math.max(0, this.airborne - dt * 4);
    } else this.airborne = Math.min(1, this.airborne + dt * 2);
    if (input.hop && h < range) { this.vel.y = 7.5; input.hop = false; }
    this.vel.y += ay * dt;
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt; this.pos.y += this.vel.y * dt;
    const g2 = world.groundAt(this.pos.x, this.pos.z);
    if (this.pos.y < g2 + 0.35) {
      this.pos.y = g2 + 0.35;
      if (this.vel.y < 0) { if (this.vel.y < -9) this.shake = Math.min(1, this.shake + 0.4); this.vel.y = 0; }
      vF *= 1 - 0.6 * dt; this.scrape = 1;
    } else this.scrape = 0;
    // obstacles
    const col = this._col || (this._col = {});
    if (world.collide(this.pos.x, this.pos.z, this.type === 'car' ? 1.3 : 0.7, col)) {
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
    // steep terrain pushes back (cliffs are not ramps)
    const ahead0 = world.groundAt(this.pos.x + nfx * 4, this.pos.z + nfz * 4);
    const slope = (ahead0 - this.groundY) / 4;
    if (slope > 0.75 && vF > 5) {
      const k = Math.min(0.95, (slope - 0.75) * 1.4) * dt * 4;
      this.vel.x -= nfx * vF * k; this.vel.z -= nfz * vF * k;
    }
    // attitude
    const ahead = world.groundAt(this.pos.x + nfx * 3, this.pos.z + nfz * 3);
    const behind = world.groundAt(this.pos.x - nfx * 3, this.pos.z - nfz * 3);
    let pt = Math.atan2(ahead - behind, 6) * (1 - this.airborne * 0.7) + clamp(this.vel.y * 0.02, -0.25, 0.25) * this.airborne;
    pt += clamp(-a * 0.004, -0.06, 0.06);
    this.pitch += (pt - this.pitch) * Math.min(1, dt * 6);
    const rollT = clamp(-this.yawRate * Math.max(0, vF) * 0.022 * s.bank, -0.75, 0.75) - this.steerS * 0.08 * s.bank;
    this.roll += (rollT - this.roll) * Math.min(1, dt * 5);
    this.throttleVis += ((this.boosting ? 1.6 : throttle) - this.throttleVis) * Math.min(1, dt * 6);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    this.hit = Math.max(0, this.hit - dt * 2);
    this._vF = vF;
  }

  syncVisual(time, day) {
    this.root.position.copy(this.pos);
    const bob = Math.sin(time * 2.3) * 0.05 + Math.sin(time * 5.1) * 0.015;
    this.bodyPivot.position.set(0, bob, 0);
    this.root.rotation.set(0, 0, 0);
    this.root.rotation.order = 'YXZ';
    this.root.rotation.y = -this.yaw;
    this.root.rotation.x = this.pitch;
    this.root.rotation.z = this.roll;
    const f = 0.45 + this.throttleVis * 0.55 + Math.sin(time * 40) * 0.05;
    for (const fl of this.flames) fl.scale.setScalar((this.type === 'car' ? 0.9 : 0.62) * f);
    this.flameMat.color.setRGB(0.35 + (this.boosting ? 0.6 : 0), 0.7, 1.0);
    const gm = this.model.mats.glow;
    gm.opacity = 0.35 + 0.3 * Math.sin(time * 6) * 0.5 + 0.25;
    if (this.head) this.head.intensity = (1 - day) * 60;
    // blob shadow
    this.blob.position.set(this.pos.x, this.groundY + 0.08, this.pos.z);
    this.blob.rotation.y = -this.yaw;
    const hh = this.pos.y - this.groundY;
    this.blob.material.opacity = clamp(0.6 - hh * 0.08, 0.05, 0.6) * (0.4 + 0.6 * day);
  }
}

// Cruise control that rides the lane for you (like Slow Roads' autodrive)
export class Autopilot {
  constructor() { this.on = false; this.speed = 0.75; this.lane = 0; this._p = {}; }
  control(v, road) {
    const vf = Math.max(8, v.speed);
    const look = 14 + vf * 0.75;
    const tp = road.pointAt(v.roadIdx + look / 4, this._p);
    const rx = Math.cos(tp.h), rz = Math.sin(tp.h);
    const tx = tp.x + rx * this.lane, tz = tp.z + rz * this.lane;
    const want = Math.atan2(tx - v.pos.x, -(tz - v.pos.z));
    let d = want - v.yaw;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    // read the curvature ahead and slow for it
    const far = road.pointAt(v.roadIdx + (look * 2.5) / 4, {});
    let cd = far.h - tp.h;
    const target = v.spec.vmax * this.speed * clamp(1 - Math.abs(cd) * 1.6, 0.45, 1);
    const steer = clamp(d * 2.6 - v.yawRate * 0.25, -1, 1);
    const throttle = v.speed < target ? clamp((target - v.speed) * 0.2 + 0.3, 0, 1) : 0;
    const brake = v.speed > target + 6 ? 0.5 : 0;
    return { steer, throttle, brake };
  }
}
