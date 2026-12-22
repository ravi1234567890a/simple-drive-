// Hundreds of walking, grazing and flying creatures from a handful of draw calls.
// The downloaded animated models were baked to one small file of key poses (tools/asset-prep/actors*);
// the graphics card blends between poses for every copy at once.
import * as THREE from 'three';
import { assetUrl } from './assets.js';
import { patch } from './look.js';

let file = null; const cache = new Map();
export async function loadActors() {
  if (file) return; const b = await (await fetch(assetUrl('models/actors.bin'))).arrayBuffer(), n = new DataView(b).getUint32(0, true);
  const list = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); file = { b, at: 4 + n, by: Object.fromEntries(list.map((a) => [a.name, a])) };
}
function actor(name) {
  if (cache.has(name)) return cache.get(name);
  const a = file.by[name], P = a.verts * a.frames, o = file.at + a.off, half = THREE.DataUtils.toHalfFloat;
  const src = new DataView(file.b, o, P * 6), data = new Uint16Array(P * 4), one = half(1);
  for (let i = 0; i < P; i++) { for (let k = 0; k < 3; k++) data[i * 4 + k] = half((src.getInt16((i * 3 + k) * 2, true) / 32767) * a.m); data[i * 4 + 3] = one; }
  const tex = new THREE.DataTexture(data, a.verts, a.frames, THREE.RGBAFormat, THREE.HalfFloatType); tex.needsUpdate = true;
  const rgb = new Uint8Array(file.b, o + P * 6, a.verts * 3), cb = P * 6 + a.verts * 3, col = new Float32Array(a.verts * 3), c = new THREE.Color();
  for (let i = 0; i < a.verts; i++) { c.setRGB(rgb[i * 3] / 255, rgb[i * 3 + 1] / 255, rgb[i * 3 + 2] / 255, THREE.SRGBColorSpace); col.set([c.r, c.g, c.b], i * 3); }
  const idx = new Uint16Array(file.b.slice(o + cb + ((4 - (cb % 4)) % 4), o + cb + ((4 - (cb % 4)) % 4) + a.tris * 6));
  const pos = new Float32Array(a.verts * 3), vid = new Float32Array(a.verts); for (let i = 0; i < a.verts; i++) { vid[i] = i; for (let k = 0; k < 3; k++) pos[i * 3 + k] = (src.getInt16((i * 3 + k) * 2, true) / 32767) * a.m; }
  const r = { ...a, tex, col, idx, pos, vid }; cache.set(name, r); return r;
}
export const actorInfo = (name) => file.by[name];

const VERT = (s, tex) => {
  s.uniforms.tPose = { value: tex };
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform sampler2D tPose; attribute float aVid; attribute vec3 aAnim; // first frame, frames, phase
vec3 pose( float f ){ return texelFetch( tPose, ivec2( int( aVid ), int( f + 0.5 ) ), 0 ).xyz; }`)
    .replace('#include <begin_vertex>', `float fr = fract( aAnim.z ) * aAnim.y, f0 = floor( fr );
vec3 transformed = mix( pose( aAnim.x + f0 ), pose( aAnim.x + mod( f0 + 1.0, aAnim.y ) ), fr - f0 );`);
};

export class ActorSet {
  constructor(name, max, group, shadows) {
    const a = this.info = actor(name); this.max = max; this.n = 0;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(a.verts * 3).fill(0.577), 3));
    g.setAttribute('color', new THREE.BufferAttribute(a.col, 3)); g.setAttribute('aVid', new THREE.BufferAttribute(a.vid, 1)); g.setIndex(new THREE.BufferAttribute(a.idx, 1));
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); this.anim.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aAnim', this.anim);
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }); patch(m, (s) => VERT(s, a.tex), 'actor');
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.frustumCulled = false; this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.setColorAt(0, _c.set('#fff')); this.mesh.receiveShadow = false;
    if (shadows) { this.mesh.castShadow = true; const d = new THREE.MeshDepthMaterial(); d.onBeforeCompile = (s) => VERT(s, a.tex); d.customProgramCacheKey = () => 'actor-depth'; this.mesh.customDepthMaterial = d; }
    this.group = group; group.add(this.mesh); this.begin();
  }
  begin() { this.n = 0; }
  put(x, y, z, yaw, size, clip, phase, tint, roll = 0, pitch = 0) { // size: height in metres
    if (this.n >= this.max) return; const i = this.n++, c = this.info.clips[clip] || Object.values(this.info.clips)[0];
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(pitch, yaw, roll, 'YXZ')), _s.set(size, size, size)); this.mesh.setMatrixAt(i, _m); this.mesh.setColorAt(i, tint || _white); this.anim.setXYZ(i, c[0], c[1], phase);
  }
  end() { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true; this.anim.needsUpdate = true; }
  dispose() { this.group.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.mesh.dispose(); }
}
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _c = new THREE.Color(), _white = new THREE.Color(1, 1, 1);
