// Loads the downloaded CC0 assets (photo textures, sky panoramas, glTF models).
// Nothing here draws or generates images: every pixel comes from the files in /assets.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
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
  if (!A.sky[name]) A.sky[name] = loadTex(A.manifest.sky[name].file, { repeat: false }).then((t) => { t.wrapS = THREE.RepeatWrapping; return t; });
  return A.sky[name];
}
export async function fxTexture(name) {
  if (!A.fx[name]) A.fx[name] = loadTex(`fx/${name}.png`, { srgb: name !== 'perlin' });
  return A.fx[name];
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
    const key = map ? map.uuid : 'vc';
    if (!groups.has(key)) groups.set(key, { map, geos: [] });
    groups.get(key).geos.push(out);
  });
  const parts = [];
  const box = new THREE.Box3();
  for (const { map, geos } of groups.values()) {
    const geo = geos.length > 1 ? mergeGeometries(geos, false) : geos[0];
    geo.computeBoundingBox();
    box.union(geo.boundingBox);
    if (map) { map.colorSpace = THREE.SRGBColorSpace; }
    parts.push({ geometry: geo, map });
  }
  // put the model's base on y=0 and centre it in x/z
  const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2, y0 = box.min.y;
  for (const p of parts) { p.geometry.translate(-cx, -y0, -cz); p.geometry.computeBoundingSphere(); }
  const size = box.getSize(new THREE.Vector3());
  return { parts, size };
}

// key -> Promise<{parts, size}>; palette lets a planet recolour Kenney's named materials
export function model(key, palette) {
  const id = key + (palette ? '|' + palette.__id : '');
  if (!A.models[id]) {
    A.models[id] = new Promise((resolve, reject) => {
      gltfLoader.load(assetUrl(`models/${key}.glb`), (g) => resolve(bake(g, palette)), undefined, () => reject(new Error('Could not load model ' + key)));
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

// Materials shared per world: one vertex-colour material, plus one per texture atlas.
export class MaterialBank {
  constructor() { this.vc = new THREE.MeshLambertMaterial({ vertexColors: true }); this.byMap = new Map(); this.extra = []; }
  get(part) {
    if (!part.map) return this.vc;
    let m = this.byMap.get(part.map);
    if (!m) { m = new THREE.MeshLambertMaterial({ map: part.map, vertexColors: true }); this.byMap.set(part.map, m); }
    return m;
  }
  dispose() { this.vc.dispose(); for (const m of this.byMap.values()) m.dispose(); }
}
