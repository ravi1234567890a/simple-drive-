import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { MeshoptSimplifier } from 'meshoptimizer';
const V = THREE.Vector3, Q = THREE.Quaternion;
const FR = { walk: 20, idle: 24, run: 14, eat: 24, fly: 16 };
function posePeople(root, clip, t, h) { // these come in a T-pose with no animation: swing the real bones around world axes
  const b = {}; root.traverse((o) => { if (o.isBone) b[o.name.replace(/[._]/g, '')] = o; });
  const rot = (n, ax, a) => { const o = b[n]; if (!o) return; o.updateWorldMatrix(true, false); const pq = o.parent.getWorldQuaternion(new Q()), d = new Q().setFromAxisAngle(ax, a); o.quaternion.premultiply(pq.clone().invert().multiply(d).multiply(pq)); o.updateMatrixWorld(true); };
  const X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1), w = t * Math.PI * 2;
  const s = Math.sin(w), c = Math.cos(w);
  for (const [S, k] of [['L', 1], ['R', -1]]) {
    rot('UpperArm' + S, Z, -k * 1.22);                                    // arms down from the T-pose (left arm is +X)
    if (clip === 'walk') {
      const ph = k * s; rot('UpperArm' + S, X, ph * 0.42); rot('LowerArm' + S, X, -0.25 - 0.22 * Math.max(0, -ph));
      rot('UpperLeg' + S, X, ph * 0.46 - 0.05); const lift = Math.max(0, -k * c); rot('LowerLeg' + S, X, 0.1 + lift * 0.85); rot('Foot' + S, X, -0.18 * lift - 0.1 * ph);
    } else { rot('UpperArm' + S, X, 0.03 * s); rot('LowerArm' + S, X, k > 0 ? -1.05 - 0.32 * Math.sin(w * 2) : -0.3); }
  }
  if (clip === 'walk') { rot('Torso', Y, s * 0.07); rot('Hips', Y, -s * 0.05); return -0.018 * h * Math.abs(s); }
  rot('Torso', Z, 0.03 * s); rot('Head', Y, 0.3 * Math.sin(w + 1)); return 0;
}
window.bake = async (cfg) => {
  let root, anims;
  if (cfg.url.endsWith('.fbx')) { root = await new FBXLoader().loadAsync(cfg.url); anims = root.animations; } else { const g = await new GLTFLoader().loadAsync(cfg.url); root = g.scene; anims = g.animations; }
  const wrap = new THREE.Group(); wrap.add(root); if (cfg.yaw) wrap.rotation.y = cfg.yaw;
  if (cfg.people) { const b = {}; root.traverse((o) => { if (o.isBone) b[o.name.replace(/[._]/g, '')] = o; }); wrap.updateMatrixWorld(true); for (const s of 'LR') if (b['Foot' + s] && b['LowerLeg' + s] && b['Foot' + s].parent !== b['LowerLeg' + s]) b['LowerLeg' + s].attach(b['Foot' + s]); }
  const base = []; root.traverse((o) => base.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]));
  const reset = () => { for (const [o, p, q, s] of base) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); } wrap.updateMatrixWorld(true); };
  const meshes = []; wrap.updateMatrixWorld(true); root.traverse((o) => { if (o.isMesh && !(cfg.drop && cfg.drop.test(o.name))) meshes.push(o); });
  // weld
  const src = [], key = new Map(), idx = [], cols = [], nor = []; const v = new V();
  for (const m of meshes) {
    const g = m.geometry, mats = Array.isArray(m.material) ? m.material : [m.material], n = g.index ? g.index.count : g.attributes.position.count;
    const texs = mats.map((mt) => { if (!mt.map || !mt.map.image) return null; const im = mt.map.image, c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 256, 256); return x.getImageData(0, 0, 256, 256).data; });
    const grp = g.groups.length && mats.length > 1 ? g.groups : [{ start: 0, count: n, materialIndex: 0 }];
    for (const G of grp) for (let k = G.start; k < Math.min(n, G.start + G.count); k++) {
      const i = g.index ? g.index.getX(k) : k, mt = mats[G.materialIndex || 0], c = (mt.color || new THREE.Color(1, 1, 1)).clone(); let r;
      if (texs[G.materialIndex || 0]) { const i0 = k - ((k - G.start) % 3); let U = 0, W = 0; for (let q = 0; q < 3; q++) { const z = g.index ? g.index.getX(i0 + q) : i0 + q; U += g.attributes.uv.getX(z) / 3; W += g.attributes.uv.getY(z) / 3; } const T = texs[G.materialIndex || 0], px = ((Math.floor(((W % 1) + 1) % 1 * 255) * 256 + Math.floor(((U % 1) + 1) % 1 * 255)) * 4); r = [T[px], T[px + 1], T[px + 2]].map((z) => Math.min(255, Math.round(z / 85) * 85)); }
      else { c.convertLinearToSRGB(); r = [c.r, c.g, c.b].map((z) => Math.round(Math.min(1, z) * 255)); }
      m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld);
      const id = [v.x, v.y, v.z].map((z) => z.toFixed(3)).join() + '|' + r.join() ; let e = key.get(id); if (e === undefined) { e = src.length; key.set(id, e); src.push([m, i]); cols.push(r); } idx.push(e);
    }
  }
  const N = src.length, frames = [], clips = {};
  const grab = (dy = 0) => { const P = new Float32Array(N * 3); src.forEach(([m, i], j) => { m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); P[j * 3] = v.x; P[j * 3 + 1] = v.y + dy; P[j * 3 + 2] = v.z; }); return P; };
  reset(); const bind = grab(); let hh = 0; for (let i = 0; i < N; i++) hh = Math.max(hh, bind[i * 3 + 1]);
  for (const [name, want] of Object.entries(cfg.clips)) {
    const n = FR[name], st = frames.length; let dur = cfg.people ? (name === 'walk' ? 1.05 : 5) : 1;
    if (cfg.people) for (let f = 0; f < n; f++) { reset(); const dy = posePeople(root, name, f / n, hh); wrap.updateMatrixWorld(true); frames.push(grab(dy)); }
    else { const a = anims.find((x) => new RegExp('(^|[|_])' + want + '$', 'i').test(x.name)) || anims.find((x) => new RegExp(want, 'i').test(x.name)); if (!a) throw new Error(cfg.name + ' no ' + want + ' in ' + anims.map((x) => x.name)); dur = a.duration; reset(); const mx = new THREE.AnimationMixer(root); mx.clipAction(a).play(); for (let f = 0; f < n; f++) { mx.setTime((f / n) * dur); wrap.updateMatrixWorld(true); frames.push(grab()); } mx.stopAllAction(); }
    clips[name] = [st, n, dur];
  }
  // simplify on the first animated frame
  await MeshoptSimplifier.ready; let I = new Uint32Array(idx); I = I.filter((_, k) => { const t = k - (k % 3); return I[t] !== I[t + 1] && I[t + 1] !== I[t + 2] && I[t] !== I[t + 2]; });
  const before = I.length / 3, attr = new Float32Array(N * 3); cols.forEach((c, i) => c.forEach((z, k) => (attr[i * 3 + k] = z / 255)));
  let ext = 0; for (const z of frames[0]) ext = Math.max(ext, Math.abs(z)); const unit = frames[0].map((z) => z / ext);
  if (before > cfg.tris) for (const err of (cfg.errs || [0.01, 0.02, 0.04, 0.08, 0.2])) { const [r] = MeshoptSimplifier.simplifyWithAttributes(I, unit, 3, attr, 3, [0.4, 0.4, 0.4], null, cfg.tris * 3, err); if (r.length <= cfg.tris * 3 * 1.15 || err >= 0.2) { I = r; break; } }
  const map = new Map(), used = []; const out = new Uint16Array(I.length); I.forEach((e, k) => { if (!map.has(e)) { map.set(e, used.length); used.push(e); } out[k] = map.get(e); });
  // base on the ground, height 1, centred
  let lo = 1e9, hi = -1e9, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const F = frames[0]; for (const e of used) { lo = Math.min(lo, F[e * 3 + 1]); hi = Math.max(hi, F[e * 3 + 1]); x0 = Math.min(x0, F[e * 3]); x1 = Math.max(x1, F[e * 3]); z0 = Math.min(z0, F[e * 3 + 2]); z1 = Math.max(z1, F[e * 3 + 2]); }
  const S = 1 / (hi - lo), cx = cfg.people ? 0 : (x0 + x1) / 2, cz = cfg.people ? 0 : (z0 + z1) / 2, U = used.length, P = new Float32Array(U * 3 * frames.length); let m = 0;
  frames.forEach((f, q) => used.forEach((e, j) => { const o = (q * U + j) * 3; P[o] = (f[e * 3] - cx) * S; P[o + 1] = (f[e * 3 + 1] - lo) * S; P[o + 2] = (f[e * 3 + 2] - cz) * S; m = Math.max(m, Math.abs(P[o]), Math.abs(P[o + 1]), Math.abs(P[o + 2])); }));
  // walking speed from how fast planted feet slide back, so feet don't skate
  const speed = {}; for (const c of ['walk', 'run']) if (clips[c]) { const [st, n, dur] = clips[c], d = []; for (let f = 0; f < n; f++) { const g = (f + 1) % n; for (let j = 0; j < U; j++) { const a = ((st + f) * U + j) * 3, b = ((st + g) * U + j) * 3; if (P[a + 1] < 0.035 && P[b + 1] < 0.035) { const dz = P[a + 2] - P[b + 2]; if (dz > 0) d.push(dz / (dur / n)); } } } d.sort((a, b) => a - b); speed[c] = d.length ? d[d.length >> 1] : 0; }
  const q16 = new Int16Array(P.length); P.forEach((z, k) => (q16[k] = Math.round((z / m) * 32767)));
  const col = new Uint8Array(U * 3); used.forEach((e, j) => cols[e].forEach((z, k) => (col[j * 3 + k] = z)));
  const b64 = (a) => { const u = new Uint8Array(a.buffer); let r = ''; for (let i = 0; i < u.length; i += 32768) r += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(r); };
  return { name: cfg.name, before, tris: out.length / 3, verts: U, frames: frames.length, clips, speed, m, len: (z1 - z0) * S, wid: (x1 - x0) * S, pos: b64(q16), col: b64(col), idx: b64(out) };
};
