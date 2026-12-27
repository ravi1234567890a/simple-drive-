// Loads the downloaded CC0 assets (photo textures, sky panoramas, glTF models).
// Nothing here draws or generates images: every pixel comes from the files in /assets.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { LOOK, patch } from './look.js';
import { CITY_TEX } from './city.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// When index.html is opened from disk (file://) the browser blocks fetch(), so build.mjs
// also writes assets-pack.js which defines window.__ASSET_PACK = { 'tex/x.webp': 'data:...' }.
const PACK = (typeof window !== 'undefined' && window.__ASSET_PACK) || null;
export function assetUrl(path) { return PACK && PACK[path] ? PACK[path] : 'assets/' + path; }

const texLoader = new THREE.TextureLoader();
const gltfLoader = new GLTFLoader();
gltfLoader.setMeshoptDecoder(MeshoptDecoder);

export const A = { manifest: null, tex: {}, sky: {}, fx: {}, models: {}, renderer: null };

export async function loadManifest() {
  const r = await fetch(assetUrl('manifest.json'));
  A.manifest = await r.json();
  return A.manifest;
}

function loadTex(path, { srgb = true, repeat = true } = {}) {
  return new Promise((resolve, reject) => {
    texLoader.load(assetUrl(path), (t) => {
      if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = A.renderer ? Math.min(8, A.renderer.capabilities.getMaxAnisotropy()) : 1;
      resolve(t);
    }, undefined, () => reject(new Error('Could not load ' + path)));
  });
}

export async function texture(name) {
  if (!A.tex[name]) A.tex[name] = loadTex(`tex/${name}.webp`, { srgb: name !== 'water_normal' });
  return A.tex[name];
}
export async function skyTexture(name) {
  if (!A.sky[name]) A.sky[name] = loadTex(name === 'moon' ? 'sky/moon.jpg' : A.manifest.sky[name].file, { repeat: false }).then((t) => { t.wrapS = THREE.RepeatWrapping; if (name !== 'moon') { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } return t; });
  return A.sky[name];
}
export async function fxTexture(name) {
  if (!A.fx[name]) A.fx[name] = loadTex(`fx/${name}.png`, { srgb: name !== 'perlin' });
  return A.fx[name];
}
export async function cityTextures() {
  const T = {}; await Promise.all(CITY_TEX.map(async (k) => { T['c_' + k] = await (A.tex['c_' + k] || (A.tex['c_' + k] = loadTex(`city/${k}.webp`))); }));
  T.c_icons = await (A.tex.c_icons || (A.tex.c_icons = loadTex('city/icons.png', { srgb: false, repeat: false }))); T.c_circle = await fxTexture('circle'); T.puff = await fxTexture('puff'); return T;
}
export function texAvg(name) { return (A.manifest.tex[name] || [0.3, 0.3, 0.3]).slice(); }

// ---- models ----
function toFloatAttr(attr, itemSize) {
  const n = attr.count, out = new Float32Array(n * itemSize);
  for (let i = 0; i < n; i++) {
    out[i * itemSize] = attr.getX(i);
    if (itemSize > 1) out[i * itemSize + 1] = attr.getY(i);
    if (itemSize > 2) out[i * itemSize + 2] = attr.getZ(i);
  }
  return new THREE.BufferAttribute(out, itemSize);
}

const _c = new THREE.Color();
const LAMPS = { Light: '#ffdca6', Texture_Signs: '#57cfe0', Screen: '#7fe3ff', crystal: '#9ee9ff' }; // parts of the street furniture that shine
// Bake every mesh of a glTF into at most a few merged geometries:
// flat-coloured materials become vertex colours (one shared material), textured ones keep their atlas.
function bake(gltf, palette) {
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  const groups = new Map();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mat = Array.isArray(o.material) ? o.material[0] : o.material;
    const map = mat.map || null;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', toFloatAttr(g.attributes.position, 3));
    if (g.attributes.normal) out.setAttribute('normal', toFloatAttr(g.attributes.normal, 3));
    out.applyMatrix4(o.matrixWorld);
    if (!g.attributes.normal) out.computeVertexNormals();
    if (map) {
      out.setAttribute('uv', g.attributes.uv ? toFloatAttr(g.attributes.uv, 2) : new THREE.BufferAttribute(new Float32Array(out.attributes.position.count * 2), 2));
    }
    _c.copy(mat.color || _c.set(1, 1, 1));
    if (palette && mat.name && palette[mat.name]) _c.set(palette[mat.name]);
    const n = out.attributes.position.count, col = new Float32Array(n * 3);
    const vc = g.attributes.color;
    for (let i = 0; i < n; i++) {
      let r = _c.r, gg = _c.g, b = _c.b;
      if (vc) { r *= vc.getX(i); gg *= vc.getY(i); b *= vc.getZ(i); }
      col[i * 3] = r; col[i * 3 + 1] = gg; col[i * 3 + 2] = b;
    }
    out.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const lamp = LAMPS[mat.name]; if (lamp) for (let i = 0; i < n; i++) { _c.set(lamp); col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; }
    const key = lamp ? 'glow' : map ? map.uuid : 'vc';
    if (!groups.has(key)) groups.set(key, { map: lamp ? null : map, glow: !!lamp, geos: [] });
    groups.get(key).geos.push(out);
  });
  const parts = [];
  const box = new THREE.Box3();
  for (const { map, glow, geos } of groups.values()) {
    if (glow) geos.forEach((g) => g.deleteAttribute('uv'));
    const geo = geos.length > 1 ? mergeGeometries(geos, false) : geos[0];
    geo.computeBoundingBox();
    box.union(geo.boundingBox);
    if (map) { map.colorSpace = THREE.SRGBColorSpace; }
    parts.push({ geometry: geo, map, glow });
  }
  // put the model's base on y=0 and centre it in x/z
  const own = root.userData.ownPivot, cx = own ? 0 : (box.min.x + box.max.x) / 2, cz = own ? 0 : (box.min.z + box.max.z) / 2, y0 = own ? 0 : box.min.y;
  for (const p of parts) { p.geometry.translate(-cx, -y0, -cz); p.geometry.computeBoundingSphere(); }
  const size = box.getSize(new THREE.Vector3());
  return { parts, size };
}

// Plants and trees: sprites rendered from photo-scanned models, shown on 2-3 crossed cards.
async function sprite(key) {
  const n = key.slice(2), v = A.manifest.veg[n];
  const map = await loadTex(`veg/${n}.webp`, { repeat: false });
  const geos = [];
  // grasses become a loose clump of five tufts, everything else is a single plant
  const clump = /grass|dryg/.test(n) ? [[0, 0, 1], [0.75, 0.3, 0.8], [-0.6, 0.65, 0.9], [-0.45, -0.8, 0.75], [0.5, -0.65, 0.95]] : [[0, 0, 1]];
  for (const [ox, oz, k] of clump) for (let i = 0; i < v.v; i++) {
    const a = (i * Math.PI) / v.v + ox * 2, w = (v.w[i] / 2) * k, c = Math.cos(a), s = Math.sin(a), h = v.h * k;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-w * c, 0, w * s, w * c, 0, -w * s, w * c, h, -w * s, -w * c, h, w * s], 3));
    g.translate(ox * v.h * 1.3, 0, oz * v.h * 1.3);
    g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    const u0 = (i + 0.004) / v.v, u1 = (i + 0.996) / v.v;
    g.setAttribute('uv', new THREE.Float32BufferAttribute([u0, 0, u1, 0, u1, 1, u0, 1], 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute([0.62, 0.62, 0.62, 0.62, 0.62, 0.62, 1.12, 1.12, 1.12, 1.12, 1.12, 1.12], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    geos.push(g);
  }
  const geometry = mergeGeometries(geos, false); geometry.computeBoundingSphere();
  return { parts: [{ geometry, map, veg: true, h: v.h, gain: v.avg }], size: new THREE.Vector3(Math.max(...v.w), v.h, Math.max(...v.w)) };
}

const PLASTER = /^qs_(house|base|building|geodesic)/, METAL = /^kenney_(hangar|structure|gate|machine|satellite|supports|barrels)/;

// key -> Promise<{parts, size}>; palette lets a planet recolour Kenney's named materials
export function model(key, palette) {
  if (key.startsWith('v_')) return A.models[key] || (A.models[key] = sprite(key));
  const id = key + (palette ? '|' + palette.__id : '');
  if (!A.models[id]) {
    A.models[id] = new Promise((resolve, reject) => {
      gltfLoader.load(assetUrl(`models/${key}.glb`), (g) => {
        g.scene.userData.ownPivot = key === 'prop_blades';
        const md = bake(g, palette);
        const detail = PLASTER.test(key) ? 'plaster' : METAL.test(key) ? 'metal' : null;
        for (const p of md.parts) { p.detail = detail; p.ship = key.startsWith('ship_'); }
        resolve(md);
      }, undefined, () => reject(new Error('Could not load model ' + key)));
    });
  }
  return A.models[id];
}

export async function preload(keys, palette, onProgress) {
  let done = 0;
  const out = {};
  await Promise.all(keys.map(async (k) => {
    try { out[k] = await model(k, palette); } catch (e) { console.warn(e.message); }
    done++; onProgress && onProgress(done / keys.length);
  }));
  return out;
}

// Materials shared per world, one per (texture, kind).
const NORMAL_UP = THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0');
// sunlight glowing through leaves when you look towards the sun
export const BACKLIT = ['#include <aomap_fragment>', `#include <aomap_fragment>
#if NUM_DIR_LIGHTS > 0 && ! defined( LOOK_LITE )
{ float bl = max( dot( -normalize( vViewPosition ), directionalLights[ 0 ].direction ), 0.0 ); reflectedLight.directDiffuse += directionalLights[ 0 ].color * diffuseColor.rgb * vec3( 1.05, 1.05, 0.75 ) * ( pow( bl, 5.0 ) * 0.34 + bl * 0.05 ) * ( 1.0 - uCloud * 0.4 ); }
#endif`];
export class MaterialBank {
  constructor(T) { this.T = T; this.all = new Map(); }
  get(part, near) {
    const kind = part.glow ? 'lamp' : part.veg ? (near ? 'vegN' : 'veg') : part.detail || 'std';
    const id = kind + (part.map ? part.map.uuid : '');
    let m = this.all.get(id);
    if (!m) { m = this._make(part, kind); this.all.set(id, m); }
    return m;
  }
  _make(part, kind) {
    if (part.glow) return patch(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), (s) => { s.uniforms.uNight = LOOK.uNight; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= 0.5 + 0.8 * uNight;'); }, 'lamp');
    const o = { vertexColors: true }; if (part.map) o.map = part.map;
    if (part.veg) {
      const m = new THREE.MeshLambertMaterial({ ...o, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide, alphaTest: 0.38 });
      return patch(m, (s) => {
        s.uniforms.uH = { value: part.h };
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uDetail; uniform float uH;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 ip = ( modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
float k = position.y / uH;
float sway = sin( uTime * 1.1 + ip.x * 0.05 + ip.z * 0.04 ) + 0.5 * sin( uTime * 2.7 + ip.x * 0.31 );
transformed.xz += vec2( sway, sway * 0.6 ) * k * k * uH * ${kind === 'vegN' ? '0.05' : '0.009'};
${kind === 'vegN' ? 'transformed *= 1.0 - smoothstep( uDetail * 0.72, uDetail, distance( ip.xz, cameraPosition.xz ) );' : ''}`);
        s.fragmentShader = s.fragmentShader.replace(...BACKLIT).replace('#include <normal_fragment_begin>', NORMAL_UP)
          .replace('#include <alphatest_fragment>', `
vec3 cn = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) );
vec2 tx = vMapUv * vec2( textureSize( map, 0 ) );
float lod = 0.5 * log2( max( dot( dFdx( tx ), dFdx( tx ) ), dot( dFdy( tx ), dFdy( tx ) ) ) );
diffuseColor.a *= 1.0 + max( 0.0, lod ) * ${kind === 'vegN' ? '0.75' : '0.3'}; // keep thin leaves solid far away
diffuseColor.a *= smoothstep( 0.08, 0.38, abs( dot( cn, normalize( vViewPosition ) ) ) ); // hide cards seen edge-on
#include <alphatest_fragment>`);
      }, kind);
    }
    const m = new THREE.MeshLambertMaterial(o);
    if (kind === 'std') return patch(m, null, 'std');
    // buildings: a photo of plaster / plate metal is projected over the simple model
    const plaster = kind === 'plaster', avg = texAvg(plaster ? 'white_plaster_rough_01' : 'metal_plate_02');
    return patch(m, (s) => {
      s.uniforms.tDet = { value: plaster ? this.T.plaster : this.T.metal };
      s.uniforms.uDet = { value: new THREE.Vector2(0.299 * avg[0] + 0.587 * avg[1] + 0.114 * avg[2], plaster ? 5 : 4) };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vTp; varying vec3 vTn;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTp = ( instanceMatrix * vec4( position, 1.0 ) ).xyz; vTn = normalize( mat3( instanceMatrix ) * normal );');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTp; varying vec3 vTn; uniform sampler2D tDet; uniform vec2 uDet;')
        .replace('#include <map_fragment>', `#include <map_fragment>
vec3 bw = pow( abs( normalize( vTn ) ), vec3( 4.0 ) ); bw /= bw.x + bw.y + bw.z;
vec3 dt = texture2D( tDet, vTp.zy / uDet.y ).rgb * bw.x + texture2D( tDet, vTp.xz / uDet.y ).rgb * bw.y + texture2D( tDet, vTp.xy / uDet.y ).rgb * bw.z;
diffuseColor.rgb *= clamp( mix( 1.0, dot( dt, vec3( 0.299, 0.587, 0.114 ) ) / uDet.x, 0.85 ), 0.35, 1.5 );`);
    }, 'det');
  }
  dispose() { for (const m of this.all.values()) m.dispose(); }
}

// Textured ships: the orange trim in the photo atlas is swapped for the chosen paint, plus a soft sky rim.
export function shipMaterial(map, paint) {
  const m = new THREE.MeshPhongMaterial({ map, vertexColors: true, shininess: 45, specular: 0x4a4a4a });
  return patch(m, (s) => {
    s.uniforms.cPaint = { value: new THREE.Color(paint.trim) }; s.uniforms.cHull = { value: new THREE.Color(paint.hull) };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 cPaint; uniform vec3 cHull;')
      .replace('#include <map_fragment>', `#include <map_fragment>
float mx = max( diffuseColor.r, max( diffuseColor.g, diffuseColor.b ) ), mn = min( diffuseColor.r, min( diffuseColor.g, diffuseColor.b ) );
float trim = smoothstep( 0.35, 0.7, ( mx - mn ) / max( mx, 0.02 ) );
diffuseColor.rgb = mix( pow( vec3( dot( diffuseColor.rgb, vec3( 0.333 ) ) ), vec3( 0.8 ) ) * 2.1 * cHull, cPaint * mx * 2.0, trim );`)
      .replace('#include <opaque_fragment>', `outgoingLight += uHazeSun * pow( 1.0 - max( dot( normalize( vViewPosition ), normal ), 0.0 ), 3.0 ) * 0.28;
#include <opaque_fragment>`);
  }, 'ship');
}
