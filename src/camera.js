// Chase / close / helmet / cinematic trackside cameras.
import * as THREE from 'three';
import { clamp } from './noise.js';

export const CAM_NAMES = ['Chase', 'Low chase', 'Helmet', 'Cinematic'];

const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _q = new THREE.Quaternion();

export class CameraRig {
  constructor(camera) {
    this.cam = camera; this.mode = 0;
    this.yawS = 0; this.orbYaw = 0; this.orbPitch = 0; this.idle = 0;
    this.pos = new THREE.Vector3(); this.look = new THREE.Vector3();
    this.cine = { t: 99, x: 0, y: 0, z: 0, kind: 0 };
    this.first = true;
  }
  next() { this.mode = (this.mode + 1) % CAM_NAMES.length; this.first = true; this.cine.t = 99; }
  drag(dx, dy) { this.orbYaw -= dx * 0.006; this.orbPitch = clamp(this.orbPitch + dy * 0.004, -0.35, 0.9); this.idle = 0; }

  update(dt, v, world, input, time) {
    const cam = this.cam;
    const sf = clamp(v.speed / v.spec.vmax, 0, 1.7);
    this.idle += dt;
    if (this.idle > 2.0 && !input.dragging) { this.orbYaw *= Math.exp(-dt * 1.5); this.orbPitch *= Math.exp(-dt * 1.5); }
    let dy = v.yaw - this.yawS;
    while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    this.yawS += dy * Math.min(1, dt * (this.first ? 100 : 4.5));
    const car = v.type === 'car';
    let fov = 60 + sf * 13 + (v.boosting ? 7 : 0);
    if (this.mode === 0 || this.mode === 1) {
      const low = this.mode === 1;
      const yaw = this.yawS + this.orbYaw;
      const fx = Math.sin(yaw), fz = -Math.cos(yaw);
      const dist = (car ? 8.6 : 6.4) * (low ? 0.72 : 1) + sf * 1.4;
      const hgt = (car ? 2.6 : 2.1) * (low ? 0.55 : 1) + this.orbPitch * dist;
      _v.set(v.pos.x - fx * dist, v.pos.y + hgt, v.pos.z - fz * dist);
      const k = this.first ? 1 : 1 - Math.exp(-dt * (low ? 12 : 9));
      this.pos.lerp(_v, k);
      // keep the camera above ground
      const g = world.groundAt(this.pos.x, this.pos.z) + 0.9;
      if (this.pos.y < g) this.pos.y = g;
      const ahead = 6 * clamp(1 - Math.abs(this.orbYaw) / 1.1, 0, 1);
      this.look.set(v.pos.x + Math.sin(this.yawS) * ahead, v.pos.y + (low ? 0.6 : 1.0), v.pos.z - Math.cos(this.yawS) * ahead);
      cam.position.copy(this.pos);
      cam.up.set(0, 1, 0);
      cam.lookAt(this.look);
      cam.rotateZ(-v.roll * 0.18);
    } else if (this.mode === 2) {
      _v.set(car ? -0.34 : 0, car ? 1.22 : 1.04, car ? 0.12 : -0.12);
      v.root.updateMatrixWorld();
      _v.applyMatrix4(v.root.matrixWorld);
      cam.position.copy(_v);
      v.root.getWorldQuaternion(_q);
      cam.quaternion.copy(_q);
      cam.rotateY(this.orbYaw); cam.rotateX(-0.06 - this.orbPitch * 0.5);
      fov += 8;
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
    if (v.shake > 0) {
      const s = v.shake * 0.25;
      cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s;
    }
    if (sf > 0.8 && this.mode !== 3) cam.position.y += Math.sin(time * 37) * 0.012 * sf;
    cam.fov += (fov - cam.fov) * Math.min(1, dt * 3);
    cam.updateProjectionMatrix();
    this.first = false;
  }
}
