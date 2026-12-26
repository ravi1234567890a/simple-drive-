// Real photographic skies (Poly Haven HDRIs, tone-mapped), lighting matched to each photo's sun,
// cross-fading sky presets (dawn / day / sunset / night), sun glow and moons hanging in the sky.
import * as THREE from 'three';
import { makeSkyMaterial, makeMoonMaterial } from './materials.js';
import { A, skyTexture } from './assets.js';
import { LOOK } from './look.js';
import { clamp } from './noise.js';
import { glowMaterial } from './vehicle.js';

export const PRESETS = ['dawn', 'day', 'sunset', 'night'];
export const PRESET_LABEL = { dawn: 'Dawn', day: 'Day', sunset: 'Sunset', night: 'Night' };
const SUN_AZ = { dawn: -0.62, day: 0.9, sunset: 0.5, night: 0.7 }; // where the sun sits relative to the lane
const LIGHT = { // sun strength, sky fill, colour, lowest light angle
  dawn: { sun: 3.3, hemi: 1.75, col: '#ffcf9f', el: 0.36, sky: '#fff0e2' },
  day: { sun: 3.5, hemi: 1.5, col: '#fff1d8', el: 0.72, sky: '#ffffff' },
  sunset: { sun: 3.7, hemi: 1.6, col: '#ffad69', el: 0.30, sky: '#ffe3cd' },
  night: { sun: 0.75, hemi: 0.85, col: '#9db8ff', el: 0.7, sky: '#8fa8ff' },
};

const LIGHTS = { dawn: 0.45, day: 0, sunset: 0.62, night: 1 };
const MIST = { dawn: 1.7, day: 0.55, sunset: 1.15, night: 1.2 };

const _c = new THREE.Color();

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
  }

  async setPlanet(planet, preset) {
    this.planet = planet;
    const names = PRESETS.map((p) => planet.skies[p]);
    this.tex = {};
    await Promise.all(names.map(async (n) => { this.tex[n] = await skyTexture(n); }));
    // moons (NASA moon photo map, tinted per world)
    if (!this.moonTex) this.moonTex = await skyTexture('moon');
    for (const c of [...this.bodies.children]) { this.bodies.remove(c); c.material.dispose(); }
    for (const b of planet.moons) {
      const g = new THREE.Mesh(this.moonGeo || (this.moonGeo = new THREE.SphereGeometry(1, 48, 32)), makeMoonMaterial(this.moonTex, b.tint));
      g.renderOrder = -900; g.frustumCulled = false; g.userData.b = b; g.rotation.set(0.3, b.az * 2 + 1, 0.2);
      this.bodies.add(g);
    }
    // worlds with more than one sun: extra suns hang beside the one in the sky photo
    if (this.suns) for (const g of this.suns) { this.scene.remove(g); g.material.dispose(); }
    this.suns = (planet.suns || []).map((sd) => {
      const g = new THREE.Mesh(this.sunGeo || (this.sunGeo = new THREE.PlaneGeometry(1, 1)), glowMaterial(sd.tint));
      g.renderOrder = -890; g.frustumCulled = false; g.userData.s = sd; this.scene.add(g); return g;
    });
    this.cur = this._params(preset || this.preset); this.preset = preset || this.preset;
    this.next = null; this.fade = 1;
    this._applySky();
  }

  _params(preset) {
    const p = this.planet, name = p.skies[preset], m = A.manifest.sky[name], L = LIGHT[preset];
    const tint = new THREE.Color(p.skyTint).multiply(new THREE.Color(L.sky));
    if (p.skyTints && p.skyTints[preset]) tint.multiply(new THREE.Color(p.skyTints[preset]));
    const az = SUN_AZ[preset], el = m.night ? 0.8 : Math.max(0.035, (m.el * Math.PI) / 180);
    const at = (e) => new THREE.Vector3(Math.cos(e) * Math.sin(az), Math.sin(e), -Math.cos(e) * Math.cos(az));
    const zen = new THREE.Color(...m.zenith), zm = Math.max(zen.r, zen.g, zen.b, 0.01);
    zen.multiplyScalar(1 / zm).lerp(new THREE.Color(1, 0.98, 0.95), 0.72);
    return {
      tex: this.tex[name], yaw: (m.az * Math.PI * 2) - az, tint, sunDir: at(el), light: at(Math.max(L.el, el)),
      sunI: L.sun, hemiI: L.hemi, sunCol: new THREE.Color(L.col), night: m.night,
      fog: new THREE.Color(...m.haze).multiply(tint), fogSun: (m.night ? new THREE.Color(...m.haze) : new THREE.Color(...m.hazeSun)).multiply(tint).multiply(new THREE.Color(preset === 'sunset' ? '#ffe0b8' : preset === 'dawn' ? '#ffe9d6' : '#ffffff')),
      zen, gnd: new THREE.Color(p.tint.g1).lerp(new THREE.Color(1, 1, 1), 0.25), day: m.night ? 0 : preset === 'day' ? 1 : 0.8,
    };
  }

  _applySky() {
    const u = this.skyMat.uniforms, n = this.next || this.cur;
    u.tA.value = this.cur.tex; u.yawA.value = this.cur.yaw; u.cTintA.value.copy(this.cur.tint);
    u.tB.value = n.tex; u.yawB.value = n.yaw; u.cTintB.value.copy(n.tint);
  }

  setPreset(preset, instant, seconds = 6) {
    if (!this.planet || preset === this.preset && !this.next) return;
    this.preset = preset; this.fadeTime = seconds;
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
      this.fade = Math.min(1, this.fade + dt / (this.fadeTime || 6));
      if (this.fade >= 1) { this.cur = this.next; this.next = null; this._applySky(); }
    }
    const a = this.cur, b = this.next || this.cur, f = this.next ? this.fade : 0;
    const k = f * f * (3 - 2 * f);
    const u = this.skyMat.uniforms;
    u.uMix.value = this.next ? k : 0;
    this.sunDir.copy(a.light).lerp(b.light, k).normalize();
    this.day = a.day + (b.day - a.day) * k;
    this.horizon.copy(a.fog).lerp(b.fog, k);
    const R = this.rain || 0, grey = this.horizon.r * 0.3 + this.horizon.g * 0.55 + this.horizon.b * 0.15;
    this.horizon.lerp(_g.setRGB(grey * 0.72, grey * 0.76, grey * 0.8), R * 0.8);
    // lights
    this.sun.color.copy(a.sunCol).lerp(b.sunCol, k);
    this.sun.intensity = (a.sunI + (b.sunI - a.sunI) * k) * (1 - this.weather * 0.35) * (1 - R * 0.8);
    this.hemi.color.copy(a.zen).lerp(b.zen, k);
    this.hemi.groundColor.copy(a.gnd).lerp(b.gnd, k).multiplyScalar(0.75);
    this.hemi.intensity = (a.hemiI + (b.hemiI - a.hemiI) * k) * (1 - R * 0.12);
    this.hemi.color.lerp(_g.setRGB(0.86, 0.92, 1), R * 0.7);
    this.sun.position.set(focus.x + this.sunDir.x * 400, focus.y + this.sunDir.y * 400, focus.z + this.sunDir.z * 400);
    this.sun.target.position.set(focus.x, focus.y, focus.z);
    this.sun.target.updateMatrixWorld();
    // haze matches the sky photo: one colour toward the sun, one away from it
    this.fog.color.copy(this.horizon); u.cFog.value.copy(this.horizon); u.uHaze.value = this.weather;
    LOOK.uHazeSun.value.copy(a.fogSun).lerp(b.fogSun, k).lerp(this.horizon, R * 0.92);
    u.uRain.value = R; u.uT.value = timeSec; u.tCloud.value = LOOK.lkNoise.value;
    this.flash = Math.max(0, (this.flash || 0) - dt / 1.6); u.uFlash.value = Math.sin(Math.PI * this.flash) ** 2; // a slow glow behind the clouds, never a strobe
    LOOK.uZen.value.copy(a.zen).lerp(b.zen, k).multiplyScalar(0.5 * (0.12 + 0.88 * this.day)).lerp(this.horizon, 0.25 + R * 0.6);
    const sd = _sd.copy(a.sunDir).lerp(b.sunDir, k).normalize();
    LOOK.uSunFlat.value.set(sd.x, sd.z).normalize(); LOOK.uTime.value = timeSec;
    // ground mist: clings to water, or follows the lane's height on dry worlds; thickest at dawn
    const M = this.planet.mist, T = this.planet.terrain, am = MIST[this.preset];
    this.mistK = this.mistK === undefined ? am : this.mistK + (am - this.mistK) * Math.min(1, dt * 0.4);
    const my = T.water ? T.level + 1 : focus.y - 4;
    const mu = LOOK.uMist.value; mu.x = Math.abs(mu.x - my) > 60 ? my : mu.x + (my - mu.x) * Math.min(1, dt * 0.25);
    mu.y = M[0] * this.mistK * (0.8 + this.weather + R * 0.9); mu.z = 1 / M[1];
    const nk = LIGHTS[this.preset]; this.nightK = this.nightK === undefined ? nk : this.nightK + (nk - this.nightK) * Math.min(1, dt * 0.35);
    LOOK.uNight.value = Math.min(1, this.nightK + R * 0.3 * this.day);
    LOOK.uCloud.value = (0.12 + 0.4 * this.day) * (1 - R);
    LOOK.uHeadI.value = Math.max(0, 1 - this.day * 1.6 * (1 - R * 0.25)) * 2.6;
    u.uSun.value.copy(sd); u.cSun.value.copy(this.sun.color).multiplyScalar(1.6 * this.day * (1 - this.weather * 0.7) * (1 - R));
    this.fog.near = view * 0.03; this.fog.far = view * (1.0 - this.weather * 0.4) * (1 - R * 0.3) * (this.planet.haze || 1);
    this.sky.position.copy(camera.position);
    const dist = camera.far * 0.8;
    for (const g of this.bodies.children) {
      const bd = g.userData.b;
      g.position.set(Math.cos(bd.el) * Math.sin(bd.az), Math.sin(bd.el), -Math.cos(bd.el) * Math.cos(bd.az)).multiplyScalar(dist).add(camera.position);
      g.scale.setScalar(dist * Math.tan((bd.deg * Math.PI) / 360));
      g.material.uniforms.uSun.value.copy(sd).y += 0.35; g.material.uniforms.uDay.value = this.day; g.visible = R < 0.6; g.material.blendDst = this.day > 0.4 ? THREE.OneMinusSrcColorFactor : THREE.OneMinusSrcAlphaFactor; // daylight moons can only brighten the sky
    }
    if (this.suns.length) { // the second sun follows the first across the sky, a little to one side
      const az = Math.atan2(sd.x, -sd.z), el = Math.asin(clamp(sd.y, -1, 1));
      for (const g of this.suns) {
        const o = g.userData.s, e2 = el + o.del, a2 = az + o.daz, vis = this.day * (1 - this.weather * 0.8) * (1 - R) * clamp((e2 + 0.01) / 0.05, 0, 1);
        g.visible = vis > 0.02;
        g.position.set(Math.cos(e2) * Math.sin(a2), Math.sin(e2), -Math.cos(e2) * Math.cos(a2)).multiplyScalar(dist).add(camera.position);
        g.scale.setScalar(dist * o.size); g.material.uniforms.uK.value = vis * o.k;
      }
    }
    this.renderer.toneMappingExposure = 1;
    if (liquidMat) {
      const lu = liquidMat.uniforms;
      lu.cSky.value.copy(this.horizon).lerp(_c.copy(a.zen).lerp(b.zen, k).multiplyScalar(0.55 * (0.15 + 0.85 * this.day)), 0.35);
      lu.uSunDir.value.copy(this.sunDir);
      lu.cSun.value.copy(this.sun.color).multiplyScalar(this.day);
      lu.uLight.value = 0.3 + 0.7 * this.day;
      lu.uTime.value = timeSec;
    }
  }
}
const _sd = new THREE.Vector3(), _g = new THREE.Color();
