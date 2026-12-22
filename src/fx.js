// Weather, kicked-up dust/spray, speed streaks and the hyperspace jump overlay.
import * as THREE from 'three';
import { clamp } from './noise.js';

const WEATHER = {
  dust: { n: 1, box: 90, wind: [16, -0.6, 5], size: 0.1, color: '#ffe9c8', opacity: 0.22, additive: false },
  snow: { n: 1, box: 70, wind: [1.5, -5, 0.8], size: 0.16, color: '#ffffff', opacity: 0.9, additive: false },
  ash: { n: 1, box: 80, wind: [1.2, -2.2, 0.6], size: 0.16, color: '#8a817c', opacity: 0.75, additive: false, embers: true },
  spores: { n: 0.5, box: 80, wind: [0.4, 0.25, 0.3], size: 0.12, color: '#e9ffb0', opacity: 0.7, additive: true },
  salt: { n: 0.5, box: 80, wind: [7, -0.3, 2], size: 0.1, color: '#ffffff', opacity: 0.35, additive: false },
};

export class Weather {
  constructor(scene, count, sprites) {
    this.scene = scene; this.count = count; this.points = null; this.intensity = 1; this.sprites = sprites;
  }
  setPlanet(p) {
    if (this.points) { this.scene.remove(this.points); this.points.geometry.dispose(); this.points.material.dispose(); }
    const w = WEATHER[p.weather];
    if (!w) { this.points = null; return; }
    this.cfg = w;
    const n = Math.floor(this.count * w.n);
    const pos = new Float32Array(n * 3), rnd = new Float32Array(n);
    for (let i = 0; i < n; i++) { pos[i * 3] = Math.random() * w.box; pos[i * 3 + 1] = Math.random() * w.box; pos[i * 3 + 2] = Math.random() * w.box; rnd[i] = Math.random(); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: w.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uMap: { value: p.weather === 'snow' ? this.sprites.snowflake1 : this.sprites.circle }, uOff: { value: new THREE.Vector3() }, uBox: { value: w.box }, uSize: { value: w.size }, uColor: { value: new THREE.Color(w.color) }, uOpacity: { value: w.opacity }, uTime: { value: 0 }, uEmber: { value: w.embers ? 1 : 0 }, uGlow: { value: 1 }, uPx: { value: 1 } },
      vertexShader: `
uniform vec3 uOff; uniform float uBox; uniform float uSize; uniform float uTime; uniform float uPx;
attribute float aRnd; varying float vR; varying float vFade;
void main(){
  vec3 p = mod( position - uOff + vec3( sin( uTime * 0.7 + aRnd * 40.0 ), cos( uTime * 0.9 + aRnd * 17.0 ), 0.0 ) * 0.6 * aRnd, uBox ) - uBox * 0.5;
  vR = aRnd;
  vec4 mv = modelViewMatrix * vec4( p, 1.0 );
  vFade = smoothstep( uBox * 0.5, uBox * 0.3, length( p ) ) * smoothstep( 3.0, 9.0, -mv.z );
  gl_PointSize = min( uSize * ( 0.6 + aRnd ) * uPx * 420.0 / max( 0.5, -mv.z ), 14.0 * uPx );
  gl_Position = projectionMatrix * mv;
}`,
      fragmentShader: `
uniform vec3 uColor; uniform float uOpacity; uniform float uEmber; uniform float uGlow; uniform sampler2D uMap;
varying float vR; varying float vFade;
void main(){
  vec4 tx = texture2D( uMap, gl_PointCoord );
  float a = tx.a * max( tx.r, 0.0 ) * uOpacity * vFade;
  vec3 c = uColor;
  if ( uEmber > 0.5 && vR > 0.93 ) { c = vec3( 2.2, 0.8, 0.2 ); a *= 1.4; }
  gl_FragColor = vec4( c * uGlow, a );
}`,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);
    this.drift = new THREE.Vector3();
  }
  update(dt, cam, time, day, pxRatio) {
    if (!this.points) return;
    const w = this.cfg, u = this.points.material.uniforms;
    this.drift.x += w.wind[0] * dt; this.drift.y += w.wind[1] * dt; this.drift.z += w.wind[2] * dt;
    const B = w.box;
    const m = (v) => ((v % B) + B) % B;
    u.uOff.value.set(m(cam.position.x - this.drift.x), m(cam.position.y - this.drift.y), m(cam.position.z - this.drift.z));
    this.points.position.copy(cam.position);
    u.uTime.value = time;
    u.uPx.value = pxRatio;
    u.uOpacity.value = w.opacity * this.intensity;
    u.uGlow.value = w.additive ? 0.4 + (1 - day) * 1.6 : 0.35 + 0.65 * day;
    this.points.visible = this.intensity > 0.01;
  }
}

export class Kick {
  constructor(scene, sprites, n = 260) {
    this.n = n; this.i = 0;
    this.origin = new THREE.Vector3();
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3); this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n); this.max = new Float32Array(n).fill(1); this.size = new Float32Array(n);
    this.col = new Float32Array(n * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aLife', new THREE.BufferAttribute(this.life, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aCol', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uPx: { value: 1 }, uLight: { value: 1 }, uMap: { value: sprites.circle } },
      vertexShader: `
attribute float aLife; attribute float aSize; attribute vec3 aCol; uniform float uPx;
varying float vL; varying vec3 vC;
void main(){
  vL = aLife; vC = aCol;
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  gl_PointSize = aLife > 0.0 ? min( aSize * uPx * 620.0 / max( 0.5, -mv.z ), 150.0 * uPx ) : 0.0; vL *= smoothstep( 2.0, 6.0, -mv.z );
  gl_Position = projectionMatrix * mv;
}`,
      fragmentShader: `
uniform float uLight; uniform sampler2D uMap; varying float vL; varying vec3 vC;
void main(){
  float rr = length( gl_PointCoord - 0.5 ) * 2.0;
  float a = ( 1.0 - smoothstep( 0.0, 1.0, rr ) ) * clamp( vL * vL, 0.0, 1.0 ) * 0.16;
  gl_FragColor = vec4( vC * uLight, a );
}`,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.c = new THREE.Color(); this.acc = 0;
  }
  setColor(hex) { this.base = new THREE.Color(hex); }
  update(dt, v, world, day, pxRatio, planet) {
    if (!this.base) return;
    // re-centre to keep float precision
    if (v.pos.distanceTo(this.origin) > 800) {
      const dx = this.origin.x - v.pos.x, dy = this.origin.y - v.pos.y, dz = this.origin.z - v.pos.z;
      for (let i = 0; i < this.n; i++) { this.pos[i * 3] += dx; this.pos[i * 3 + 1] += dy; this.pos[i * 3 + 2] += dz; }
      this.origin.copy(v.pos);
    }
    this.points.position.copy(this.origin);
    const h = v.pos.y - v.groundY;
    const liquid = v.overLiquid;
    const strong = 1.3;
    const rate = h < 3.2 ? clamp(v.speed / 8, 0, 14) * 4.5 * strong * (1 - h / 3.2) : 0;
    this.acc += rate * dt;
    const fx = Math.sin(v.yaw), fz = -Math.cos(v.yaw);
    while (this.acc >= 1) {
      this.acc -= 1;
      const i = this.i; this.i = (this.i + 1) % this.n;
      const side = (Math.random() - 0.5) * 2.2;
      this.pos[i * 3] = v.pos.x - this.origin.x - fx * 1.6 + Math.cos(v.yaw) * side;
      this.pos[i * 3 + 1] = v.groundY - this.origin.y + 0.25;
      this.pos[i * 3 + 2] = v.pos.z - this.origin.z - fz * 1.6 + Math.sin(v.yaw) * side;
      const back = v.speed * (0.08 + Math.random() * 0.12);
      this.vel[i * 3] = -fx * back + Math.cos(v.yaw) * side * 2.5 + v.vel.x * 0.55;
      this.vel[i * 3 + 1] = 1.2 + Math.random() * (liquid === 'water' ? 6 : 3.2);
      this.vel[i * 3 + 2] = -fz * back + Math.sin(v.yaw) * side * 2.5 + v.vel.z * 0.55;
      this.max[i] = 0.9 + Math.random() * 1.4;
      this.life[i] = 1;
      this.size[i] = 0.3 + Math.random() * 0.45;
      if (liquid === 'water') this.c.set('#e8f2f6');
      else if (liquid === 'lava') this.c.set('#ffb070').multiplyScalar(2);
      else if (liquid === 'ice') this.c.set('#eef6ff');
      else this.c.copy(this.base);
      const j = 0.9 + Math.random() * 0.2;
      this.col[i * 3] = this.c.r * j; this.col[i * 3 + 1] = this.c.g * j; this.col[i * 3 + 2] = this.c.b * j;
    }
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt / this.max[i];
      this.vel[i * 3 + 1] -= 3.5 * dt;
      const drag = Math.exp(-dt * 1.6);
      this.vel[i * 3] *= drag; this.vel[i * 3 + 2] *= drag;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] += dt * 1.4;
    }
    const g = this.points.geometry.attributes;
    g.position.needsUpdate = true; g.aLife.needsUpdate = true; g.aSize.needsUpdate = true; g.aCol.needsUpdate = true;
    this.mat.uniforms.uPx.value = pxRatio;
    this.mat.uniforms.uLight.value = 0.3 + 0.7 * day;
  }
}

export class SpeedLines {
  constructor(camera, n = 70) {
    this.n = n;
    const pos = new Float32Array(n * 6);
    this.data = [];
    for (let i = 0; i < n; i++) this.data.push(this._spawn({}, true));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.lines = new THREE.LineSegments(geo, this.mat);
    this.lines.frustumCulled = false;
    camera.add(this.lines);
  }
  _spawn(d, init) {
    const a = Math.random() * Math.PI * 2, r = 2.2 + Math.random() * 6;
    d.x = Math.cos(a) * r; d.y = Math.sin(a) * r * 0.65; d.z = init ? -Math.random() * 70 : -70 + Math.random() * 10; d.len = 3 + Math.random() * 6;
    return d;
  }
  update(dt, speedFrac, boost) {
    const k = clamp((speedFrac - 0.72) * 2.2, 0, 1) + (boost ? 0.35 : 0);
    this.mat.opacity = Math.min(0.55, k * 0.45);
    this.lines.visible = this.mat.opacity > 0.01;
    if (!this.lines.visible) return;
    const p = this.lines.geometry.attributes.position.array;
    const sp = 60 + speedFrac * 90;
    for (let i = 0; i < this.n; i++) {
      const d = this.data[i];
      d.z += sp * dt;
      if (d.z > 1) this._spawn(d, false);
      p[i * 6] = d.x; p[i * 6 + 1] = d.y; p[i * 6 + 2] = d.z;
      p[i * 6 + 3] = d.x; p[i * 6 + 4] = d.y; p[i * 6 + 5] = d.z - d.len * (0.5 + speedFrac);
    }
    this.lines.geometry.attributes.position.needsUpdate = true;
  }
}

// Full-screen 2D jump-to-lightspeed effect. midpoint() fires when the screen is white.
export function hyperspace(canvas, midpoint) {
  return new Promise((resolve) => {
    const g = canvas.getContext('2d');
    canvas.width = innerWidth; canvas.height = innerHeight; canvas.style.display = 'block';
    const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2;
    const stars = Array.from({ length: 420 }, () => ({ a: Math.random() * Math.PI * 2, r: 10 + Math.random() * Math.max(W, H) * 0.6, s: 0.4 + Math.random() }));
    const t0 = performance.now();
    let fired = false, waiting = false, held = 0, holdStart = 0;
    const total = 3.0;
    function frame() {
      if (waiting) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); requestAnimationFrame(frame); return; }
      const t = (performance.now() - t0 - held) / 1000;
      const ph = t / total;
      g.globalAlpha = 1;
      g.fillStyle = `rgba(2,4,12,${ph < 0.12 ? ph / 0.12 : 1})`;
      g.fillRect(0, 0, W, H);
      const stretch = Math.pow(Math.min(1, t / 1.2), 2.5);
      g.lineCap = 'round';
      for (const s of stars) {
        const r0 = s.r * (1 + stretch * 0.15);
        const r1 = r0 * (1 + stretch * 2.4 * s.s) + 2;
        s.r *= 1 + stretch * 0.05 * s.s;
        if (s.r > Math.max(W, H)) s.r = 20 + Math.random() * 120;
        const c = Math.cos(s.a), sn = Math.sin(s.a);
        g.strokeStyle = `rgba(${180 + 75 * stretch | 0},${210 + 45 * stretch | 0},255,${0.6 + 0.4 * stretch})`;
        g.lineWidth = 1 + s.s * 1.5 * stretch;
        g.beginPath(); g.moveTo(cx + c * r0, cy + sn * r0); g.lineTo(cx + c * r1, cy + sn * r1); g.stroke();
      }
      if (t > 1.2) {
        const tun = Math.min(1, (t - 1.2) / 0.6);
        const gr = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.7);
        gr.addColorStop(0, `rgba(255,255,255,${tun})`); gr.addColorStop(0.4, `rgba(120,170,255,${tun * 0.5})`); gr.addColorStop(1, 'rgba(0,0,30,0)');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
      }
      if (t > 1.85 && !fired) {
        fired = true; waiting = true; holdStart = performance.now();
        g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
        Promise.resolve(midpoint()).then(() => { held += performance.now() - holdStart; waiting = false; });
        requestAnimationFrame(frame); return;
      }
      if (t > 1.8) {
        const a = clamp(1 - (t - 2.1) / 0.9, 0, 1);
        g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(0, 0, W, H);
        canvas.style.opacity = String(a > 0.999 ? 1 : a);
      }
      if (t < total) requestAnimationFrame(frame);
      else { canvas.style.display = 'none'; canvas.style.opacity = '1'; resolve(); }
    }
    requestAnimationFrame(frame);
  });
}

// Falling rain: thin streaks in a box that travels with the camera, slanted by wind and by how fast you're moving.
export class Rain {
  constructor(scene, n) {
    const pos = new Float32Array(n * 6), end = new Float32Array(n * 2), r = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(), k = Math.random(); pos.set([x, y, z, x, y, z], i * 6); end[i * 2 + 1] = 1; r[i * 2] = r[i * 2 + 1] = k; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1)); g.setAttribute('aRnd', new THREE.BufferAttribute(r, 1));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, toneMapped: false,
      uniforms: { uOff: { value: new THREE.Vector3() }, uDir: { value: new THREE.Vector3(0, -1, 0) }, uAmt: { value: 0 }, uCol: { value: new THREE.Color() } },
      vertexShader: `uniform vec3 uOff, uDir; uniform float uAmt; attribute float aEnd, aRnd; varying float vA;
const vec3 B = vec3( 44.0, 26.0, 44.0 );
void main(){
  vec3 p = mod( position * B - uOff, B ) - B * 0.5;
  float d = length( p.xz );
  vA = step( aRnd, uAmt ) * smoothstep( 1.5, 6.0, d ) * ( 1.0 - smoothstep( 12.0, 22.0, d ) ) * ( 0.35 + 0.65 * aEnd );
  p += uDir * aEnd * ( 0.7 + 0.6 * aRnd );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( p, 1.0 );
}`,
      fragmentShader: 'uniform vec3 uCol; varying float vA; void main(){ if ( vA < 0.01 ) discard; gl_FragColor = vec4( uCol, vA * 0.62 ); }',
    });
    this.lines = new THREE.LineSegments(g, this.mat); this.lines.frustumCulled = false; this.lines.visible = false; scene.add(this.lines); this.scene = scene;
    this.drift = new THREE.Vector3(); this.last = new THREE.Vector3(); this.v = new THREE.Vector3();
  }
  dispose() { this.scene.remove(this.lines); this.lines.geometry.dispose(); this.mat.dispose(); }
  update(dt, cam, amount, haze, day) {
    this.lines.visible = amount > 0.02;
    const c = cam.position, u = this.mat.uniforms, B = [44, 26, 44];
    if (dt > 0) { this.v.lerp(_rv.copy(c).sub(this.last).divideScalar(Math.max(dt, 0.001)).clampLength(0, 60), Math.min(1, dt * 4)); } this.last.copy(c);
    if (!this.lines.visible) return;
    this.drift.x += 2.5 * dt; this.drift.y -= 17 * dt; this.drift.z += 1.2 * dt;
    const m = (v, b) => ((v % (b * 10)) + b * 10) % (b * 10); // a multiple of the box, so nothing jumps
    u.uOff.value.set(m(c.x - this.drift.x, B[0]), m(c.y - this.drift.y, B[1]), m(c.z - this.drift.z, B[2]));
    u.uDir.value.set(2.5 - this.v.x * 0.6, -17, 1.2 - this.v.z * 0.6).multiplyScalar(0.05);
    u.uAmt.value = Math.min(1, amount * 1.05); u.uCol.value.copy(haze).lerp(_white, 0.6).multiplyScalar(0.5 + 0.5 * day);
    this.lines.position.copy(c);
  }
}
const _rv = new THREE.Vector3(), _white = new THREE.Color(1, 1, 1);
