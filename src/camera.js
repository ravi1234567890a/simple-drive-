// Chase / close / helmet / cinematic trackside cameras.
import * as THREE from 'three';
import { clamp } from './noise.js';

export const CAM_NAMES = ['Chase', 'Low chase', 'Cockpit', 'Cinematic', 'Drift', 'Window'];
export const CAM = { chase: 0, low: 1, cockpit: 2, cine: 3, drift: 4, window: 5 };

const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _q = new THREE.Quaternion();

export class CameraRig {
  constructor(camera) {
    this.cam = camera; this.mode = 0;
    this.yawS = 0; this.orbYaw = 0; this.orbPitch = 0; this.idle = 0;
    this.pos = new THREE.Vector3(); this.look = new THREE.Vector3();
    this.cine = { t: 99, x: 0, y: 0, z: 0, kind: 0 };
    this.first = true; this.calm = false; this.ySm = 0; this.t = 0; this.pit = 0;
  }
  // inside the ship: rain runs down the glass and outside sounds are muffled
  get cabin() { return this.mode === 2 || this.mode === 5; }
  next() { this.mode = (this.mode + 1) % CAM_NAMES.length; this.first = true; this.cine.t = 99; }
  drag(dx, dy) { this.orbYaw -= dx * 0.006; this.orbPitch = clamp(this.orbPitch + dy * 0.004, -0.35, 0.9); this.idle = 0; }

  update(dt, v, world, input, time) {
    const cam = this.cam, calm = this.calm;
    this.t += dt;
    // calm mode: height changes are smoothed out, turning is eased, and nothing shakes or zooms
    this.ySm = this.first ? v.pos.y : this.ySm + (v.pos.y - this.ySm) * (1 - Math.exp(-dt / (calm || this.mode > 3 ? 0.8 : 0.05)));
    const sf = clamp(v.speed / v.spec.vmax, 0, 1.7);
    this.idle += dt;
    if (this.idle > 2.0 && !input.dragging) { this.orbYaw *= Math.exp(-dt * 1.5); this.orbPitch *= Math.exp(-dt * 1.5); }
    let dy = v.yaw - this.yawS;
    while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    this.yawS += dy * Math.min(1, dt * (this.first ? 100 : calm || this.mode > 3 ? 1.1 : 4.5));
    let fov = calm ? 58 : 54 + sf * 9 + (v.boosting ? 8 : 0);
    if (this.mode === 4 || (this.mode === 3 && calm)) { // Drift: circles very slowly behind the speeder, no cuts
      const yaw = this.yawS + this.orbYaw + Math.sin(this.t * 0.045) * 0.42, dist = 12.5 + Math.sin(this.t * 0.031 + 1) * 2.5, hgt = 3.6 + Math.sin(this.t * 0.037 + 2) * 1.3 + this.orbPitch * dist;
      this.pos.set(v.pos.x - Math.sin(yaw) * dist, this.ySm + hgt, v.pos.z + Math.cos(yaw) * dist);
      const g = world.groundAt(this.pos.x, this.pos.z) + 1.4; this.lift = Math.max(g - this.pos.y, (this.lift || 0) * Math.exp(-dt * 0.8), 0); this.pos.y += this.lift;
      cam.position.copy(this.pos); cam.up.set(0, 1, 0);
      cam.lookAt(v.pos.x + Math.sin(this.yawS) * 14, this.ySm + 2.1, v.pos.z - Math.cos(this.yawS) * 14); fov = 56;
    } else if (this.mode === 5) { // Window: like watching from a train seat, looking out to the side
      const yaw = this.yawS + 1.12 + this.orbYaw, rx = Math.cos(v.yaw), rz = Math.sin(v.yaw);
      this.pos.set(v.pos.x + rx * 3.4, this.ySm + 2.8, v.pos.z + rz * 3.4);
      const g = world.groundAt(this.pos.x, this.pos.z) + 1.2; if (this.pos.y < g) this.pos.y = g;
      cam.position.copy(this.pos); cam.up.set(0, 1, 0);
      cam.lookAt(this.pos.x + Math.sin(yaw) * 20, this.pos.y + 1.2 - this.orbPitch * 14, this.pos.z - Math.cos(yaw) * 20); fov = 52;
    } else if (this.mode === 0 || this.mode === 1) {
      const low = this.mode === 1;
      const yaw = this.yawS + this.orbYaw;
      const fx = Math.sin(yaw), fz = -Math.cos(yaw);
      const tall = clamp(1 / cam.aspect - 0.8, 0, 1.2); // stand further back on an upright phone
      const dist = (low ? 7.6 : 10.8) * (1 + tall * 0.5) + sf * 1.6;
      const hgt = (low ? 1.7 : 3.5) * (1 + tall * 0.35) + this.orbPitch * dist;
      _v.set(v.pos.x - fx * dist, v.pos.y + hgt, v.pos.z - fz * dist);
      if (calm) _v.y = this.ySm + hgt;
      const k = this.first || calm ? 1 : 1 - Math.exp(-dt * (low ? 12 : 9));
      this.pos.lerp(_v, k);
      // keep the camera above ground
      const g = world.groundAt(this.pos.x, this.pos.z) + 0.9;
      if (this.pos.y < g) this.pos.y = g;
      const ahead = 16 * clamp(1 - Math.abs(this.orbYaw) / 1.1, 0, 1);
      this.look.set(v.pos.x + Math.sin(this.yawS) * ahead, (calm ? this.ySm : v.pos.y) + (low ? 1.1 : 1.7), v.pos.z - Math.cos(this.yawS) * ahead);
      cam.position.copy(this.pos);
      cam.up.set(0, 1, 0);
      cam.lookAt(this.look);
      if (!calm) cam.rotateZ(-v.roll * 0.18);
    } else if (this.mode === 2) {
      _v.set(0, 1.5, -0.6);
      v.root.updateMatrixWorld();
      _v.applyMatrix4(v.root.matrixWorld);
      cam.position.copy(_v);
      v.root.getWorldQuaternion(_q);
      if (calm) { this.pit += (v.pitch - this.pit) * (1 - Math.exp(-dt / 1.2)); cam.rotation.set(this.pit * 0.5, -v.yaw, v.roll * 0.12, 'YXZ'); } else cam.quaternion.copy(_q);
      cam.rotateY(this.orbYaw); cam.rotateX(-0.06 - this.orbPitch * 0.5);
      if (!calm) fov += 8;
      this.pos.copy(cam.position);
    } else {
      const c = this.cine;
      c.t += dt;
      const dx = v.pos.x - c.x, dz = v.pos.z - c.z;
      const fx = Math.sin(v.yaw), fz = -Math.cos(v.yaw);
      const behind = -(dx * fx + dz * fz) < -40;
      if (c.t > 10 || behind || Math.hypot(dx, dz) > 400) {
        c.t = 0; c.kind = (c.kind + 1) % 3;
        const road = world.road;
        const p = road.pointAt(v.roadIdx + 30 + Math.random() * 40, {});
        const side = Math.random() < 0.5 ? -1 : 1;
        const off = 14 + Math.random() * 30;
        c.x = p.x + Math.cos(p.h) * off * side; c.z = p.z + Math.sin(p.h) * off * side;
        c.y = world.groundAt(c.x, c.z) + 1.5 + Math.random() * (c.kind === 2 ? 30 : 9);
      }
      if (c.kind === 1) { // helicopter side follow
        const yaw = this.yawS + 1.2;
        _v.set(v.pos.x + Math.sin(yaw) * 16, v.pos.y + 5, v.pos.z - Math.cos(yaw) * 16);
        this.pos.lerp(_v, this.first ? 1 : 1 - Math.exp(-dt * 3));
      } else this.pos.set(c.x, c.y, c.z);
      const g = world.groundAt(this.pos.x, this.pos.z) + 1;
      if (this.pos.y < g) this.pos.y = g;
      cam.position.copy(this.pos);
      cam.up.set(0, 1, 0);
      cam.lookAt(v.pos.x, v.pos.y + 0.8, v.pos.z);
      const d = cam.position.distanceTo(v.pos);
      fov = clamp(2 * Math.atan(9 / d) * 180 / Math.PI, 14, 70);
    }
    if (v.shake > 0 && !calm) {
      const s = v.shake * 0.25;
      cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s;
    }
    if (sf > 0.8 && this.mode !== 3 && !calm) cam.position.y += Math.sin(time * 37) * 0.012 * sf;
    fov += this.fovAdd || 0; cam.fov += (fov - cam.fov) * Math.min(1, dt * 3);
    cam.updateProjectionMatrix();
    this.first = false;
  }
}
