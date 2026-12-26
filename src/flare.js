// Sun lens flare: the glow and ghost rings are the three.js example flare photos (MIT), laid over the
// finished frame along the line from the sun through the middle of the screen. Hills hide the sun.
import * as THREE from 'three';
import { fxTexture } from './assets.js';

const GHOSTS = [ // where along the sun→centre line (0 = sun, 1 = mirrored), size (fraction of screen height), colour, strength
  [0, 0.62, '#fff2dc', 0.55, 'glow'], [0, 0.16, '#ffffff', 0.9, 'glow'],
  [0.38, 0.05, '#ffcf8a', 0.22, 'ring'], [0.55, 0.11, '#9fd2ff', 0.16, 'ring'], [0.72, 0.035, '#ffe1a6', 0.3, 'ring'],
  [0.9, 0.08, '#c9a6ff', 0.14, 'ring'], [1.15, 0.16, '#8fe8d0', 0.1, 'ring'], [1.4, 0.05, '#ffd3a1', 0.2, 'glow'],
];
const _v = new THREE.Vector3(), _p = new THREE.Vector3();

export class Flare {
  constructor() {
    this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.items = []; this.vis = 0; this.on = true;
  }
  async init() {
    const T = { glow: await fxTexture('flare_glow'), ring: await fxTexture('flare_ring') };
    const geo = new THREE.PlaneGeometry(1, 1);
    for (const [d, size, col, k, tex] of GHOSTS) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: T[tex], color: col, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
      m.frustumCulled = false; m.userData = { d, size, k }; this.scene.add(m); this.items.push(m);
    }
  }
  // sunDir: unit vector to the sun; strength: 0..1 (daylight, clear sky)
  update(dt, camera, sunDir, strength, world) {
    if (!this.items.length) return;
    let want = 0, sx = 0, sy = 0;
    _v.copy(camera.position).addScaledVector(sunDir, 1000).project(camera);
    if (_v.z < 1 && strength > 0.02 && this.on) {
      sx = _v.x; sy = _v.y;
      const edge = Math.max(Math.abs(sx), Math.abs(sy));
      want = strength * (1 - THREE.MathUtils.smoothstep(edge, 0.85, 1.25));
      if (want > 0 && world) { // hills, cliffs and towers in the way hide the sun
        for (const d of [25, 70, 160, 320, 600]) {
          _p.copy(camera.position).addScaledVector(sunDir, d);
          if (world.groundAt(_p.x, _p.z) > _p.y) { want = 0; break; }
        }
      }
    }
    this.vis += (want - this.vis) * Math.min(1, dt * 6);
    const asp = camera.aspect || 1;
    for (const m of this.items) {
      const { d, size, k } = m.userData, f = 1 - 2 * d;
      m.position.set(sx * f, sy * f, 0); m.scale.set(size * 2 / asp, size * 2, 1);
      m.material.opacity = k * this.vis * (d === 0 ? 1 : 0.75 + 0.25 * Math.hypot(sx, sy));
      m.visible = this.vis > 0.01;
    }
    this.sx = sx; this.sy = sy;
  }
  render(renderer) {
    if (this.vis <= 0.01) return;
    const ac = renderer.autoClear; renderer.autoClear = false; renderer.render(this.scene, this.cam); renderer.autoClear = ac;
  }
}
