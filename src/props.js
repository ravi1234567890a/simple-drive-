// Procedural scenery: every model here is built from primitives in code (original designs).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Simplex2, mulberry32 } from './noise.js';

const C = (h) => new THREE.Color(h);

function prep(geo, color, colorTop) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  const a = C(color), b = colorTop ? C(colorTop) : a;
  g.computeBoundingBox();
  const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
  const p = g.attributes.position;
  for (let i = 0; i < n; i++) {
    const t = y1 > y0 ? (p.getY(i) - y0) / (y1 - y0) : 0;
    col[i * 3] = a.r + (b.r - a.r) * t; col[i * 3 + 1] = a.g + (b.g - a.g) * t; col[i * 3 + 2] = a.b + (b.b - a.b) * t;
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
function merge(list) { const g = mergeGeometries(list, false); g.computeBoundingSphere(); return g; }
function T(geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  geo.applyMatrix4(m); return geo;
}

// ---------- geometry builders (unit-ish size, base at y=0) ----------
function rockGeo(seed, detail = 1, squash = 0.62) {
  const n = new Simplex2(seed);
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const r = 1 + 0.32 * n.noise(v.x * 1.3 + v.z * 0.7, v.y * 1.3) + 0.12 * n.noise(v.x * 3.1, v.z * 3.1 + v.y);
    v.multiplyScalar(r); v.y = v.y * squash + 0.35;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
function spireGeo(seed, colA, colB) {
  const n = new Simplex2(seed);
  const g = new THREE.CylinderGeometry(0.8, 1, 1, 10, 9, false);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i) + 0.5, z = p.getZ(i);
    const a = Math.atan2(z, x);
    const k = 1 + 0.18 * n.noise(Math.cos(a) * 1.5, y * 3) + 0.1 * Math.floor(n.noise(y * 6, 1) * 2.5) * 0.5;
    p.setXYZ(i, x * k, y, z * k);
  }
  g.computeVertexNormals();
  const out = prep(g, colA, colB);
  // banded strata in vertex colour
  const c = out.attributes.color, pp = out.attributes.position;
  for (let i = 0; i < c.count; i++) { const b = 0.85 + 0.2 * Math.sin(pp.getY(i) * 22); c.setXYZ(i, c.getX(i) * b, c.getY(i) * b, c.getZ(i) * b); }
  return out;
}
function archGeo() {
  const g = new THREE.TorusGeometry(1, 0.26, 8, 20, Math.PI);
  const n = new Simplex2(5); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.15 * n.noise(x * 3, y * 3 + z);
    p.setXYZ(i, x, y * 1.15, z * k * 1.4);
  }
  g.computeVertexNormals();
  const base = rockGeo(9, 1, 0.8);
  return merge([prep(g, '#c98a58', '#e6b07c'), prep(T(base, { x: -1, y: -0.1, sx: 0.45, sy: 0.4, sz: 0.55 }), '#b97a4c'), prep(T(rockGeo(10, 1, 0.8), { x: 1, y: -0.1, sx: 0.45, sy: 0.4, sz: 0.55 }), '#b97a4c')]);
}
function towerGeo() {
  const m = '#b8b4aa', d = '#6e6a62';
  return merge([
    prep(new THREE.CylinderGeometry(0.05, 0.07, 1, 8).translate(0, 0.5, 0), m),
    prep(new THREE.CylinderGeometry(0.2, 0.24, 0.08, 10).translate(0, 0.08, 0), d),
    prep(new THREE.CylinderGeometry(0.26, 0.26, 0.035, 12).translate(0, 0.52, 0), m),
    prep(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 12).translate(0, 0.66, 0), m),
    prep(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 12).translate(0, 0.79, 0), m),
    prep(T(new THREE.BoxGeometry(0.02, 0.22, 0.12), { y: 0.3, x: 0.08 }), d),
    prep(T(new THREE.BoxGeometry(0.02, 0.22, 0.12), { y: 0.3, x: -0.08 }), d),
    prep(new THREE.ConeGeometry(0.06, 0.08, 8).translate(0, 1.04, 0), d),
  ]);
}
function domeGeo() {
  return merge([
    prep(new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#e2d3b8', '#f3e9d6'),
    prep(new THREE.CylinderGeometry(1.03, 1.06, 0.12, 18).translate(0, 0.06, 0), '#bfae92'),
    prep(T(new THREE.CylinderGeometry(0.32, 0.32, 0.5, 12, 1, false, 0, Math.PI), { y: 0.25, z: 0.88, rx: 0 }), '#cdbd9f'),
    prep(T(new THREE.BoxGeometry(0.34, 0.42, 0.05), { y: 0.21, z: 1.13 }), '#4a3a2a'),
  ]);
}
function wreckGeo() {
  const hull = '#8d857a', dark = '#5b534a', rust = '#9a6a48';
  return merge([
    prep(T(new THREE.CylinderGeometry(0.42, 0.55, 2.6, 12, 1), { rx: Math.PI / 2, y: 0.35 }), hull, rust),
    prep(T(new THREE.ConeGeometry(0.42, 1.1, 12), { rx: -Math.PI / 2, z: -1.85, y: 0.35 }), hull),
    prep(T(new THREE.TorusGeometry(0.5, 0.12, 8, 16), { z: 1.3, y: 0.35 }), dark),
    prep(T(new THREE.BoxGeometry(2.6, 0.08, 0.8), { z: 0.6, y: 0.3, rz: 0.12 }), hull),
    prep(T(new THREE.BoxGeometry(0.08, 0.9, 0.7), { z: 0.9, y: 0.85, rx: -0.2 }), dark),
    prep(T(new THREE.BoxGeometry(0.5, 0.3, 0.9), { x: 0.5, z: -0.3, y: 0.62, rz: 0.4 }), rust),
    prep(T(new THREE.BoxGeometry(0.25, 0.5, 0.25), { x: -0.7, z: 1.6, y: 0.1, rz: 0.8 }), dark),
  ]);
}
function bonesGeo() {
  const b = '#e7dfca', b2 = '#cfc4a8', list = [];
  for (let i = 0; i < 9; i++) {
    const z = -2 + i * 0.5, s = 1 - Math.abs(i - 3.5) / 6;
    list.push(prep(new THREE.SphereGeometry(0.13, 6, 4).translate(0, 0.9 * s + 0.2, z), b2));
    if (i > 0 && i < 8) list.push(prep(T(new THREE.TorusGeometry(0.95 * s, 0.05, 4, 12, Math.PI * 0.92), { y: 0.05, z, rz: Math.PI * 0.04 }), b, '#f4eee0'));
  }
  list.push(prep(T(new THREE.SphereGeometry(0.35, 8, 6), { z: -2.6, y: 0.3, sz: 1.8, sy: 0.7 }), b));
  return merge(list);
}
function shrubGeo() { return prep(T(rockGeo(3, 0, 0.6), { sy: 0.6 }), '#7d7a4a', '#9a9258'); }
function trunkGeo() {
  const g = new THREE.CylinderGeometry(0.5, 1, 1, 9, 2, true).translate(0, 0.5, 0);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 14);
  const flare = new THREE.CylinderGeometry(1, 1.7, 0.05, 9, 1, true).translate(0, 0.02, 0);
  const fu = flare.attributes.uv; for (let i = 0; i < fu.count; i++) fu.setXY(i, fu.getX(i) * 3, fu.getY(i));
  const br1 = T(new THREE.CylinderGeometry(0.12, 0.25, 0.25, 6, 1, true), { y: 0.72, x: 0.55, rz: -1.0 });
  const br2 = T(new THREE.CylinderGeometry(0.1, 0.22, 0.22, 6, 1, true), { y: 0.82, x: -0.5, rz: 1.1, ry: 0.6 });
  return merge([prep(g, '#ffffff'), prep(flare, '#ffffff'), prep(br1, '#ffffff'), prep(br2, '#ffffff')]);
}
function canopyGeo() {
  const rnd = mulberry32(4), list = [];
  for (let i = 0; i < 4; i++) {
    const a = rnd() * Math.PI * 2, r = i === 0 ? 0 : 0.45 + rnd() * 0.2;
    const g = rockGeo(20 + i, 0, 0.55);
    T(g, { x: Math.cos(a) * r, z: Math.sin(a) * r, y: (rnd() - 0.5) * 0.3 - 0.2, sx: 0.55 + rnd() * 0.2, sy: 0.6, sz: 0.55 + rnd() * 0.2 });
    list.push(prep(g, i % 2 ? '#3f6a2e' : '#335a26', '#6f9a48'));
  }
  return merge(list);
}
function pineGeo() {
  return merge([
    prep(new THREE.CylinderGeometry(0.04, 0.07, 0.4, 6).translate(0, 0.2, 0), '#5a4330'),
    prep(new THREE.ConeGeometry(0.42, 0.55, 8).translate(0, 0.5, 0), '#2c4a24', '#3f6630'),
    prep(new THREE.ConeGeometry(0.33, 0.45, 8).translate(0, 0.78, 0), '#2f5126', '#467236'),
    prep(new THREE.ConeGeometry(0.22, 0.35, 8).translate(0, 1.02, 0), '#36592b', '#52803d'),
  ]);
}
function fernGeo() {
  const a = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const b = a.clone().rotateY(Math.PI / 2);
  const c = a.clone().rotateY(Math.PI / 4);
  return merge([prep(a, '#ffffff'), prep(b, '#ffffff'), prep(c, '#ffffff')]);
}
function logGeo() {
  return merge([
    prep(T(new THREE.CylinderGeometry(0.06, 0.07, 1, 8), { rz: Math.PI / 2, y: 0.05 }), '#5b4532', '#6a7a3a'),
    prep(T(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 8), { rz: Math.PI / 2, y: 0.05, x: 0.5 }), '#b08a5a'),
  ]);
}
function crystalGeo(colA, colB, seed = 1) {
  const rnd = mulberry32(seed), list = [];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.OctahedronGeometry(0.3, 0);
    const a = rnd() * Math.PI * 2, r = i === 0 ? 0 : 0.25 + rnd() * 0.3;
    const h = i === 0 ? 1 : 0.4 + rnd() * 0.55;
    T(g, { sy: 3.2 * h, x: Math.cos(a) * r, z: Math.sin(a) * r, y: h * 0.75, rx: (rnd() - 0.5) * 0.7, rz: (rnd() - 0.5) * 0.7 });
    list.push(prep(g, colA, colB));
  }
  return merge(list);
}
function antennaGeo() {
  const m = '#9aa3ad', d = '#5d656e', list = [];
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    list.push(prep(T(new THREE.BoxGeometry(0.025, 1.02, 0.025), { x: Math.cos(a) * 0.13, z: Math.sin(a) * 0.13, y: 0.5, rz: Math.cos(a) * 0.12, rx: -Math.sin(a) * 0.12 }), m));
  }
  for (let k = 1; k < 5; k++) list.push(prep(T(new THREE.BoxGeometry(0.26 - k * 0.04, 0.015, 0.26 - k * 0.04), { y: k * 0.2 }), d));
  list.push(prep(T(new THREE.SphereGeometry(0.16, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.35), { y: 0.95, rx: -1.1 }), '#d9dde2'));
  list.push(prep(new THREE.BoxGeometry(0.3, 0.12, 0.3).translate(0, 0.06, 0), d));
  return merge(list);
}
function basaltGeo() {
  const rnd = mulberry32(8), list = [];
  for (let i = 0; i < 9; i++) {
    const a = rnd() * Math.PI * 2, r = rnd() * 0.6, h = 0.4 + rnd() * 0.8;
    list.push(prep(new THREE.CylinderGeometry(0.2, 0.22, h, 6).translate(Math.cos(a) * r, h / 2, Math.sin(a) * r), '#2a2523', '#3a3431'));
  }
  return merge(list);
}
function shardGeo() {
  const g = new THREE.OctahedronGeometry(0.5, 0); T(g, { sy: 3, sx: 0.6, y: 1.1, rz: 0.25 });
  const g2 = new THREE.OctahedronGeometry(0.3, 0); T(g2, { sy: 2.4, x: 0.5, y: 0.6, rz: -0.5 });
  return merge([prep(g, '#121012', '#2a2630'), prep(g2, '#151316', '#28242c')]);
}
function rigGeo() {
  const m = '#4a4540', d = '#2a2624', list = [];
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    list.push(prep(T(new THREE.CylinderGeometry(0.03, 0.04, 0.8, 6), { x: Math.cos(a) * 0.4, z: Math.sin(a) * 0.4, y: 0.4 }), d));
  }
  list.push(prep(new THREE.BoxGeometry(1.0, 0.14, 1.0).translate(0, 0.85, 0), m));
  list.push(prep(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 10).translate(0.2, 1.17, 0.1), '#6a5e52'));
  list.push(prep(new THREE.BoxGeometry(0.35, 0.3, 0.4).translate(-0.25, 1.07, -0.2), '#5a524a'));
  list.push(prep(T(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), { y: 0.35, x: 0.2, z: 0.1 }), d));
  return merge(list);
}
function rigLightsGeo() {
  const list = [];
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; list.push(prep(new THREE.SphereGeometry(0.05, 6, 4).translate(Math.cos(a) * 0.48, 0.95, Math.sin(a) * 0.48), '#ffffff')); }
  return merge(list);
}
function bunkerGeo() {
  return merge([
    prep(new THREE.CylinderGeometry(1, 1, 2.4, 14, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), '#9c9a98', '#c2c0be'),
    prep(T(new THREE.BoxGeometry(1.1, 0.7, 0.06), { y: 0.35, z: 1.2 }), '#2d2a29'),
  ]);
}
function towerLightGeo() { return prep(new THREE.SphereGeometry(0.035, 6, 4).translate(0, 1.1, 0), '#ffffff'); }
function antennaLightGeo() { return prep(new THREE.SphereGeometry(0.03, 6, 4).translate(0, 1.05, 0), '#ffffff'); }

// ---------- materials ----------
function lumaMat(params, k0) {
  const k = k0 * ((params.map && params.map.userData.gain) || 1);
  const m = new THREE.MeshLambertMaterial(params);
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `
#ifdef USE_MAP
  vec4 tcol = texture2D( map, vMapUv );
  diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( dot( tcol.rgb, vec3(0.299, 0.587, 0.114) ) * ${k.toFixed(2)} ), 0.6 );
#endif`);
  };
  m.customProgramCacheKey = () => 'luma' + k;
  return m;
}

export function makePropMaterials(tex, planet) {
  return {
    rock: lumaMat({ map: tex.rock, vertexColors: true }, 2.0),
    vc: new THREE.MeshLambertMaterial({ vertexColors: true }),
    metal: lumaMat({ map: tex.metal_plates, vertexColors: true }, 1.6),
    bark: new THREE.MeshLambertMaterial({ map: tex.bark, vertexColors: true }),
    leaf: new THREE.MeshLambertMaterial({ vertexColors: true }),
    fern: new THREE.MeshLambertMaterial({ map: tex.fern, vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide }),
    crystal: new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0x88aacc, emissive: new THREE.Color(planet.id === 'kryos' ? 0x0a2638 : 0x2a1416) }),
    glossy: new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 120, specular: 0x666677 }),
    glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(planet.marker).multiplyScalar(2.2), toneMapped: false }),
  };
}

// ---------- prop catalogue ----------
// density: per km^2. clear: min distance from lane centre. layer: far|mid|near
// collide: radius in local units (scaled by xz scale) ; cols: extra collider points
export function makePropTypes(planet, seedBase) {
  const rc = planet.col.rock;
  const geoCache = {};
  const G = (k, f) => geoCache[k] || (geoCache[k] = f());
  const def = {
    rock: { parts: [{ geo: () => G('rock', () => prep(rockGeo(1), '#ffffff')), mat: 'rock' }], density: 140, scale: [1.5, 7], yScale: [0.6, 1.3], clear: 9, layer: 'mid', collide: 0.85, tint: rc, accept: (m) => 0.35 + 0.65 * m, sink: 0.25, tilt: 0.3 },
    darkrock: { parts: [{ geo: () => G('rock', () => prep(rockGeo(1), '#ffffff')), mat: 'rock' }], density: 120, scale: [2, 9], yScale: [0.6, 1.6], clear: 9, layer: 'mid', collide: 0.85, tint: rc, sink: 0.3, tilt: 0.4 },
    mossrock: { parts: [{ geo: () => G('mrock', () => prep(rockGeo(2), '#8a9a78', '#7fae55')), mat: 'rock' }], density: 70, scale: [1.5, 5], yScale: [0.6, 1.2], clear: 9, layer: 'mid', collide: 0.85, tint: '#ffffff', sink: 0.3, tilt: 0.3 },
    snowrock: { parts: [{ geo: () => G('srock', () => prep(rockGeo(3), '#7d8796', '#f4f8ff')), mat: 'rock' }], density: 90, scale: [2, 8], yScale: [0.6, 1.4], clear: 9, layer: 'mid', collide: 0.85, tint: '#ffffff', sink: 0.3, tilt: 0.3 },
    spire: { parts: [{ geo: () => G('spire', () => spireGeo(5, planet.id === 'saltreach' ? '#8f8582' : '#c98a58', planet.id === 'saltreach' ? '#d4cac6' : '#f0c08a')), mat: 'rock' }], density: 7, scale: [10, 26], yScale: [2.2, 5.5], clear: 28, layer: 'far', collide: 0.85, tint: '#ffffff', accept: (m) => 0.25 + m, sink: 0.05 },
    arch: { parts: [{ geo: () => G('arch', archGeo), mat: 'rock' }], density: 0.9, scale: [26, 48], yScale: [0.9, 1.3], clear: 0, layer: 'far', cols: [[-1, 0, 0.35], [1, 0, 0.35]], tint: '#ffffff', sink: 0.05, roadArch: true },
    tower: { parts: [{ geo: () => G('tower', towerGeo), mat: 'metal' }, { geo: () => G('towerl', towerLightGeo), mat: 'glow' }], density: 1.4, scale: [7, 11], uniform: true, clear: 16, layer: 'mid', collide: 0.12, tint: '#ffffff', maxSlope: 0.25, groups: 3 },
    dome: { parts: [{ geo: () => G('dome', domeGeo), mat: 'vc' }], density: 0.7, scale: [3.5, 6.5], uniform: true, clear: 18, layer: 'mid', collide: 1.0, tint: '#ffffff', maxSlope: 0.2, groups: 4 },
    wreck: { parts: [{ geo: () => G('wreck', wreckGeo), mat: 'metal' }], density: 0.35, scale: [9, 18], uniform: true, clear: 26, layer: 'far', cols: [[0, -1.6, 0.6], [0, 0, 0.6], [0, 1.3, 0.6]], tint: '#ffffff', sink: 0.12, tilt: 0.25 },
    bones: { parts: [{ geo: () => G('bones', bonesGeo), mat: 'vc' }], density: 0.35, scale: [6, 10], uniform: true, clear: 14, layer: 'mid', tint: '#ffffff', sink: 0.15, tilt: 0.15 },
    scrub: { parts: [{ geo: () => G('scrub', shrubGeo), mat: 'vc' }], density: 420, scale: [0.4, 1.2], uniform: true, clear: 7.5, layer: 'near', tint: '#ffffff', sink: 0.15 },
    tree: { parts: [{ geo: () => G('trunk', trunkGeo), mat: 'bark' }, { geo: () => G('canopy', canopyGeo), mat: 'leaf', canopy: true }], density: 2100, scale: [2.2, 4.2], yScale: [55, 85], clear: 10, layer: 'mid', collide: 1.0, tint: '#c8b8a6', accept: (m) => m * m, sink: 0.02, tree: true },
    smalltree: { parts: [{ geo: () => G('pine', pineGeo), mat: 'vc' }], density: 900, scale: [5, 10], uniform: true, clear: 9, layer: 'mid', collide: 0.08, tint: '#ffffff', accept: (m) => 0.3 + 0.7 * m, sink: 0.05 },
    fern: { parts: [{ geo: () => G('fern', fernGeo), mat: 'fern' }], density: 9000, scale: [1.0, 2.4], uniform: true, clear: 7.2, layer: 'near', tint: '#ffffff', accept: (m) => 0.25 + 0.75 * m, sink: 0.1 },
    log: { parts: [{ geo: () => G('log', logGeo), mat: 'bark' }], density: 60, scale: [8, 15], uniform: true, clear: 9, layer: 'near', tint: '#ffffff', accept: (m) => m },
    crystal: { parts: [{ geo: () => G('crys', () => crystalGeo('#9fd6ff', '#f2fbff', 3)), mat: 'crystal' }], density: 110, scale: [1.2, 4.5], uniform: true, clear: 8, layer: 'mid', collide: 0.4, tint: '#ffffff', sink: 0.1 },
    bigcrystal: { parts: [{ geo: () => G('bcrys', () => crystalGeo('#7cc0ee', '#e6f6ff', 9)), mat: 'crystal' }], density: 3.5, scale: [14, 34], uniform: true, clear: 30, layer: 'far', collide: 0.35, tint: '#ffffff', sink: 0.1, accept: (m) => 0.4 + m },
    saltcrystal: { parts: [{ geo: () => G('scrys', () => crystalGeo('#f3e6e6', '#ffffff', 5)), mat: 'crystal' }], density: 60, scale: [1.5, 6], uniform: true, clear: 9, layer: 'mid', collide: 0.4, tint: '#ffffff', sink: 0.1 },
    antenna: { parts: [{ geo: () => G('ant', antennaGeo), mat: 'metal' }, { geo: () => G('antl', antennaLightGeo), mat: 'glow' }], density: 0.8, scale: [14, 22], uniform: true, clear: 22, layer: 'far', collide: 0.18, tint: '#ffffff', maxSlope: 0.3 },
    basalt: { parts: [{ geo: () => G('basalt', basaltGeo), mat: 'rock' }], density: 55, scale: [3, 8], yScale: [2, 6], clear: 9, layer: 'mid', collide: 0.7, tint: '#7a6e68', sink: 0.1 },
    shard: { parts: [{ geo: () => G('shard', shardGeo), mat: 'glossy' }], density: 18, scale: [5, 16], uniform: true, clear: 14, layer: 'far', collide: 0.4, tint: '#ffffff', sink: 0.1, tilt: 0.3 },
    rig: { parts: [{ geo: () => G('rig', rigGeo), mat: 'metal' }, { geo: () => G('rigl', rigLightsGeo), mat: 'glow' }], density: 0.9, scale: [10, 16], uniform: true, clear: 24, layer: 'far', collide: 0.5, tint: '#ffffff', allowLava: true },
    bunker: { parts: [{ geo: () => G('bunker', bunkerGeo), mat: 'vc' }], density: 0.5, scale: [7, 12], uniform: true, clear: 26, layer: 'mid', collide: 1.0, tint: '#ffffff', maxSlope: 0.15, groups: 2 },
  };
  return planet.props.map((k, i) => ({ id: k, idx: i, ...def[k], tintC: new THREE.Color(def[k].tint) }));
}
