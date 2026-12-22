import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: true });
document.body.appendChild(r.domElement); r.setClearColor(0, 0);
const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
window.loadG = (u) => new Promise((ok, no) => L.load(u, (g) => { window.G = g; const n = []; g.scene.updateMatrixWorld(true); g.scene.children.forEach((c) => n.push(c.name)); ok(n); }, undefined, (e) => no(String(e.message || e))));
// render child i (or whole) from angle, returns png + metres
window.shot = (i, ang, H, whole, elev = 0, mode = 'veg') => {
  const s = new THREE.Scene(); const src = whole ? window.G.scene : window.G.scene.children[i];
  const g = new THREE.Group(); const o = src.clone(true); if (!whole) o.position.set(0, 0, 0); g.add(o); s.add(g);
  g.updateMatrixWorld(true);
  o.traverse((m) => { if (!m.isMesh) return; const a = m.material; if (mode === 'veg') { const n = new THREE.MeshLambertMaterial({ map: a.map, color: a.color, side: 2, alphaTest: (a.alphaTest || a.transparent || a.alphaMap) ? 0.35 : 0 }); m.material = n; } });
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3());
  s.add(new THREE.HemisphereLight(0xffffff, mode === 'veg' ? 0x9a9a9a : 0x776655, mode === 'veg' ? 2.6 : 2)); const d = new THREE.DirectionalLight(0xffffff, mode === 'veg' ? 1.0 : 3); d.position.set(0.5, 2, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), ang); s.add(d);
  const R = Math.hypot(z.x, z.z) / 2, ca = Math.abs(Math.cos(ang)), sa = Math.abs(Math.sin(ang));
  let hw = Math.min(R, (z.x * ca + z.z * sa) / 2) * 1.01, hh = z.y / 2;
  if (elev) { hw = R; hh = R * 0.62; }
  const W = Math.max(8, Math.round(H * hw / hh)); r.setPixelRatio(1); r.setSize(W, H);
  const cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, 0.01, 1000);
  const D = R * 3 + 5; cam.position.set(c.x + Math.sin(ang) * D * Math.cos(elev), c.y + Math.sin(elev) * D, c.z + Math.cos(ang) * D * Math.cos(elev)); cam.lookAt(c);
  r.render(s, cam); return { png: r.domElement.toDataURL('image/png'), w: hw * 2, h: z.y, size: z.toArray() };
};
window.READY = 1;
