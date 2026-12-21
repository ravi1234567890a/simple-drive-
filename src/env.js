// Real photographic skies (Poly Haven HDRIs, tone-mapped), lighting matched to each photo's sun,
// cross-fading sky presets (dawn / day / sunset / night), twin suns and planets hanging in the sky.
import * as THREE from 'three';
import { makeSkyMaterial } from './materials.js';
import { A, skyTexture, fxTexture, model, texAvg } from './assets.js';
import { clamp } from './noise.js';

export const PRESETS = ['dawn', 'day', 'sunset', 'night'];
export const PRESET_LABEL = { dawn: 'Dawn', day: 'Day', sunset: 'Sunset', night: 'Night' };
const SUN_AZ = { dawn: -0.95, day: 0.85, sunset: 1.05, night: 0.4 }; // where the sun sits relative to the lane
const LIGHT = {
  dawn: { sun: 2.0, hemi: 1.0, col: '#ffcfa4', bright: 1.0 },
  day: { sun: 2.9, hemi: 1.05, col: '#fff2df', bright: 1.0 },
  sunset: { sun: 2.2, hemi: 0.95, col: '#ffb47e', bright: 1.0 },
  night: { sun: 0.5, hemi: 0.5, col: '#a8bcff', bright: 1.0 },
};

const _c = new THREE.Color(), _c2 = new THREE.Color();

function imgDir(u, v, out) {
  const phi = (u - 0.5) * Math.PI * 2, lat = (v - 0.5) * Math.PI;
  return out.set(Math.cos(lat) * Math.cos(phi), Math.sin(lat), Math.cos(lat) * Math.sin(phi));
}
function toWorld(d, yaw, out) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return out.set(c * d.x + s * d.z, d.y, -s * d.x + c * d.z);
}

export class Env {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.skyMat = makeSkyMaterial();
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), this.skyMat);
    this.sky.frustumCulled = false; this.sky.renderOrder = -1000;
    scene.add(this.sky);
    this.sun = new THREE.DirectionalLight(0xffffff, 2);
    this.sun.target = new THREE.Object3D();
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    scene.add(this.hemi);
    this.fog = new THREE.Fog(0xffffff, 300, 1400);
    scene.fog = this.fog;
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.horizon = new THREE.Color();
    this.day = 1; this.weather = 0; this.preset = 'day';
    this.cur = null; this.next = null; this.fade = 1;
    this.bodies = new THREE.Group(); scene.add(this.bodies);
    this.sun2 = null;
  }

  async setPlanet(planet, preset) {
    this.planet = planet;
    const names = PRESETS.map((p) => planet.skies[p]);
    this.tex = {};
    await Promise.all(names.map(async (n) => { this.tex[n] = await skyTexture(n); }));
    if (!this.sun2) {
      const spark = await fxTexture('spark1');
      this.sun2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: spark, color: 0xffd9a0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
      this.sun2.renderOrder = -950;
      this.scene.add(this.sun2);
    }
    // planets / moons in the sky (Quaternius CC0 planet models)
    for (const c of [...this.bodies.children]) this.bodies.remove(c);
    for (const b of planet.bodies) {
      const md = await model(b.m);
      const g = new THREE.Group();
      for (const part of md.parts) {
        const mat = new THREE.MeshLambertMaterial({ map: part.map, vertexColors: true, fog: false });
        const mesh = new THREE.Mesh(part.geometry, mat);
        mesh.position.y = -md.size.y / 2; mesh.renderOrder = -900; mesh.frustumCulled = false;
        g.add(mesh);
      }
      g.userData = { b, r: Math.max(md.size.x, md.size.y, md.size.z) };
      g.rotation.set(0.4, b.az, 0.25);
      this.bodies.add(g);
    }
    this.cur = this._params(preset || this.preset); this.preset = preset || this.preset;
    this.next = null; this.fade = 1;
    this._applySky();
  }

  _params(preset) {
    const p = this.planet, name = p.skies[preset], m = A.manifest.sky[name];
    const tint = new THREE.Color(p.skyTint);
    const d = imgDir(m.sun[0], m.sun[1], new THREE.Vector3());
    // yaw so the photo's sun sits at the chosen azimuth relative to the lane (lane heads -Z)
    const phi = Math.atan2(d.z, d.x), A0 = SUN_AZ[preset];
    const yaw = phi - (A0 - Math.PI / 2);
    const sunW = toWorld(d, yaw, new THREE.Vector3());
    const night = m.night;
    if (night) sunW.set(Math.sin(A0) * 0.7, 0.62, -Math.cos(A0) * 0.7).normalize();
    const L = LIGHT[preset];
    const fog = new THREE.Color(...m.horizon).multiply(tint);
    const zen = new THREE.Color(...m.zenith); const zm = Math.max(zen.r, zen.g, zen.b, 0.01); zen.multiplyScalar(1 / zm).multiply(tint);
    const gnd = new THREE.Color(...texAvg(p.tex.g1)).multiply(new THREE.Color(p.tint.g1));
    return {
      name, tex: this.tex[name], yaw, mask: m.mask, sunDir: sunW, light: new THREE.Vector3(sunW.x, Math.max(preset === 'day' ? 0.75 : 0.32, sunW.y), sunW.z).normalize(),
      sunI: L.sun, hemiI: L.hemi, sunCol: new THREE.Color(L.col).multiply(tint), fog, zen, gnd, night, tint,
      day: night ? 0 : preset === 'day' ? 1 : 0.75,
    };
  }

  _applySky() {
    const u = this.skyMat.uniforms;
    u.tA.value = this.cur.tex; u.yawA.value = this.cur.yaw; u.maskA.value = this.cur.mask;
    u.tB.value = this.next ? this.next.tex : this.cur.tex; u.yawB.value = this.next ? this.next.yaw : this.cur.yaw; u.maskB.value = this.next ? this.next.mask : this.cur.mask;
    u.cTint.value.copy(this.cur.tint);
  }

  setPreset(preset, instant) {
    if (!this.planet || preset === this.preset && !this.next) return;
    this.preset = preset;
    if (instant) { this.cur = this._params(preset); this.next = null; this.fade = 1; this._applySky(); return; }
    if (this.next) { this.cur = this.next; }
    this.next = this._params(preset); this.fade = 0;
    this._applySky();
  }

  setShadows(on, size, mapSize) {
    this.sun.castShadow = on;
    if (on) {
      const c = this.sun.shadow.camera;
      c.left = -size; c.right = size; c.top = size; c.bottom = -size; c.near = 1; c.far = 900;
      this.sun.shadow.mapSize.set(mapSize, mapSize);
      this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.6;
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
      c.updateProjectionMatrix();
    }
  }

  update(dt, camera, focus, view, liquidMat, timeSec) {
    if (!this.cur) return;
    if (this.next) {
      this.fade = Math.min(1, this.fade + dt / 3.5);
      if (this.fade >= 1) { this.cur = this.next; this.next = null; this._applySky(); }
    }
    const a = this.cur, b = this.next || this.cur, f = this.next ? this.fade : 0;
    const k = f * f * (3 - 2 * f);
    const u = this.skyMat.uniforms;
    u.uMix.value = this.next ? k : 0;
    this.sunDir.copy(a.light).lerp(b.light, k).normalize();
    this.day = a.day + (b.day - a.day) * k;
    this.horizon.copy(a.fog).lerp(b.fog, k);
    // lights
    this.sun.color.copy(a.sunCol).lerp(b.sunCol, k);
    this.sun.intensity = (a.sunI + (b.sunI - a.sunI) * k) * (1 - this.weather * 0.35);
    this.hemi.color.copy(a.zen).lerp(b.zen, k);
    this.hemi.groundColor.copy(a.gnd).lerp(b.gnd, k).multiplyScalar(0.6);
    this.hemi.intensity = a.hemiI + (b.hemiI - a.hemiI) * k;
    this.sun.position.set(focus.x + this.sunDir.x * 400, focus.y + this.sunDir.y * 400, focus.z + this.sunDir.z * 400);
    this.sun.target.position.set(focus.x, focus.y, focus.z);
    this.sun.target.updateMatrixWorld();
    // fog matches the sky photo's horizon colour
    this.fog.color.copy(this.horizon);
    u.cFog.value.copy(this.horizon);
    u.uHaze.value = this.weather;
    const haze = this.planet.weather === 'spores' ? 0.75 : this.planet.id === 'ashfall' ? 0.6 : 0.2;
    this.fog.near = view * (0.42 - 0.3 * haze) * (1 - this.weather * 0.6);
    this.fog.far = view * (0.98 - this.weather * 0.45);
    this.sky.position.copy(camera.position);
    // second sun (desert) and sky planets
    const far = camera.far * 0.8;
    if (this.sun2) {
      const show = this.planet.twinSun && !(a.night && b.night);
      this.sun2.visible = show;
      if (show) {
        const sd = _sd.copy(a.sunDir).lerp(b.sunDir, k).normalize();
        const az = Math.atan2(sd.x, -sd.z) + 0.16, el = Math.asin(clamp(sd.y, -1, 1)) - 0.035;
        this.sun2.position.set(camera.position.x + Math.cos(el) * Math.sin(az) * far, camera.position.y + Math.sin(el) * far, camera.position.z - Math.cos(el) * Math.cos(az) * far);
        this.sun2.scale.setScalar(far * 0.085);
        this.sun2.material.opacity = 1 - (a.night ? 1 - k : 0) * 1 - (b.night ? k : 0);
      }
    }
    for (const g of this.bodies.children) {
      const { b: bd, r } = g.userData;
      const dist = far * 0.92;
      g.position.set(camera.position.x + Math.cos(bd.el) * Math.sin(bd.az) * dist, camera.position.y + Math.sin(bd.el) * dist, camera.position.z - Math.cos(bd.el) * Math.cos(bd.az) * dist);
      g.scale.setScalar((2 * dist * Math.tan((bd.deg * Math.PI) / 360)) / r);
      g.rotation.y += dt * 0.01;
    }
    this.renderer.toneMappingExposure = 1;
    if (liquidMat) {
      const lu = liquidMat.uniforms;
      lu.cSky.value.copy(this.horizon).lerp(_c.copy(a.zen).lerp(b.zen, k).multiplyScalar(0.6), 0.4);
      lu.uSunDir.value.copy(this.sunDir);
      lu.cSun.value.copy(this.sun.color).multiplyScalar(this.day);
      lu.uLight.value = 0.3 + 0.7 * this.day;
      lu.uTime.value = timeSec;
    }
  }
}
const _sd = new THREE.Vector3();
