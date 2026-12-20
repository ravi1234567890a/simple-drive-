// Sky dome, sun(s), lighting, fog and the day/night cycle.
import * as THREE from 'three';
import { makeSkyMaterial } from './materials.js';
import { smoothstep, clamp } from './noise.js';

const NIGHT_ZEN = new THREE.Color('#020611'), NIGHT_HOR = new THREE.Color('#0d1628');
const tmpA = new THREE.Color(), tmpB = new THREE.Color();

function dirFrom(az, el, out) { return out.set(Math.cos(el) * Math.sin(az), Math.sin(el), -Math.cos(el) * Math.cos(az)); }

export class Env {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.skyMat = makeSkyMaterial();
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), this.skyMat);
    this.sky.frustumCulled = false; this.sky.renderOrder = -1000;
    scene.add(this.sky);
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.target = new THREE.Object3D();
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    scene.add(this.hemi);
    this.fog = new THREE.Fog(0xffffff, 300, 1400);
    scene.fog = this.fog;
    this.sunDir = new THREE.Vector3();
    this.horizon = new THREE.Color(); this.zenith = new THREE.Color();
    this.day = 1; this.time = 0.36; this.weather = 0;
    this.planet = null;
  }

  setPlanet(p) {
    this.planet = p;
    const u = this.skyMat.uniforms, s = p.sky;
    u.s0Col.value.set(s.suns[0].color); u.s0Size.value = s.suns[0].size;
    u.s1Size.value = s.suns[1] ? s.suns[1].size : 0;
    if (s.suns[1]) u.s1Col.value.set(s.suns[1].color);
    const b = s.bodies || [];
    u.b0Size.value = 0; u.b1Size.value = 0;
    if (b[0]) { dirFrom(b[0].az, b[0].el, u.b0Dir.value); u.b0A.value.set(b[0].a); u.b0B.value.set(b[0].b); u.b0Size.value = b[0].size; u.b0Type.value = b[0].type === 'gas' ? 1 : 0; u.b0Ring.value = b[0].ring ? 1 : 0; }
    if (b[1]) { dirFrom(b[1].az, b[1].el, u.b1Dir.value); u.b1A.value.set(b[1].a); u.b1B.value.set(b[1].b); u.b1Size.value = b[1].size; u.b1Type.value = b[1].type === 'gas' ? 1 : 0; }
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
    const p = this.planet, s = p.sky;
    const t = this.time;
    const el = Math.sin((t - 0.25) * Math.PI * 2) * 1.12;
    const az = 0.55 + (t - 0.5) * Math.PI * 0.9;
    dirFrom(az, el, this.sunDir);
    const se = this.sunDir.y;
    const day = smoothstep(-0.1, 0.2, se);
    const sunset = (1 - smoothstep(0.0, 0.32, se)) * smoothstep(-0.16, 0.0, se);
    this.day = day;
    const u = this.skyMat.uniforms;
    // colours
    this.zenith.copy(NIGHT_ZEN).lerp(tmpA.set(s.zenith), day);
    if (sunset > 0) this.zenith.lerp(tmpA.set('#3a3a70'), sunset * 0.35);
    tmpB.set(s.horizon).lerp(tmpA.set(s.sunset), sunset * 0.8);
    this.horizon.copy(NIGHT_HOR).lerp(tmpB, day);
    if (p.id === 'ashfall') this.horizon.lerp(tmpA.set('#4a1a0c'), 1 - day); // lava glow at night
    u.cZen.value.copy(this.zenith); u.cHor.value.copy(this.horizon);
    u.cGnd.value.copy(this.horizon).lerp(tmpA.set(s.ground), 0.45).multiplyScalar(0.4 + 0.6 * day);
    u.s0Dir.value.copy(this.sunDir);
    if (s.suns[1]) dirFrom(az + s.suns[1].azOff, el + s.suns[1].elOff, u.s1Dir.value);
    u.uNight.value = 1 - smoothstep(-0.05, 0.12, se);
    u.uAurora.value = s.aurora ? u.uNight.value : 0;
    u.uTime.value = timeSec;
    u.uHaze.value = this.weather * (p.weather === 'dust' || p.weather === 'ash' ? 0.8 : 0.4);
    u.cHaze.value.copy(this.horizon);
    this.sky.position.copy(camera.position);
    // lights
    const sunUp = smoothstep(-0.03, 0.12, se);
    const moon = 1 - sunUp;
    tmpA.set(s.sunset).lerp(tmpB.set(s.sunColor), smoothstep(0.03, 0.35, se));
    this.sun.color.copy(tmpA).lerp(tmpB.set('#9fb4ff'), moon);
    this.sun.intensity = s.sunI * sunUp * (1 - this.weather * 0.35) + moon * 0.45;
    const ld = this._ld || (this._ld = new THREE.Vector3());
    if (moon > 0.5) ld.set(-this.sunDir.x, Math.max(0.35, -this.sunDir.y), -this.sunDir.z).normalize();
    else ld.copy(this.sunDir).setY(Math.max(0.06, this.sunDir.y)).normalize();
    this.sun.position.set(focus.x + ld.x * 400, focus.y + ld.y * 400, focus.z + ld.z * 400);
    this.sun.target.position.set(focus.x, focus.y, focus.z);
    this.sun.target.updateMatrixWorld();
    this.hemi.color.set(s.hemiSky).lerp(tmpA.set('#5a6a9a'), 1 - day);
    this.hemi.groundColor.set(s.hemiGround).lerp(tmpA.set('#202430'), 1 - day);
    this.hemi.intensity = s.hemiI * (0.22 + 0.78 * day) + (p.id === 'kryos' ? 0.1 : 0);
    // fog: tinted to the horizon, closes in with weather
    this.fog.color.copy(this.horizon).lerp(tmpA.set(s.ground), 0.08);
    const haze = clamp(s.fog / 0.0012, 0, 1);
    this.fog.near = view * (0.42 - 0.34 * haze) * (1 - this.weather * 0.6);
    this.fog.far = view * (0.97 - this.weather * 0.45);
    this.renderer.toneMappingExposure = 1.0 + (1 - day) * 0.45;
    if (liquidMat) {
      const lu = liquidMat.uniforms;
      lu.cSky.value.copy(this.horizon).lerp(this.zenith, 0.35);
      lu.uSunDir.value.copy(this.sunDir);
      lu.cSun.value.copy(this.sun.color).multiplyScalar(sunUp);
      lu.uLight.value = 0.25 + 0.75 * day;
      lu.uTime.value = timeSec;
    }
  }
}
