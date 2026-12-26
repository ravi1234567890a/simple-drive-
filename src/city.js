// Cities: towers clad in photographs of real buildings (with their real night-time window photos),
// paved streets, lamps, neon signs, squares, rooftop machinery and lanes of flying traffic.
import * as THREE from 'three';
import { DS, ROAD_HALF } from './road.js';
import { mulberry32 } from './noise.js';
import { LOOK, patch, WET } from './look.js';
import { A } from './assets.js';

// how many metres of building one photo covers, and how bright its walls should end up
export const FACADES = { glass: [36, 0.16], tower: [48, 0.3], brick: [42, 0.27], open: [29, 0.2], dark: [42, 0.24], block: [42, 0.26], warm: [18, 0.36], stone: [18, 0.34] };
export const CITY_TEX = [...Object.keys(FACADES), ...Object.keys(FACADES).map((k) => k + '_lit'), 'pavers', 'street', 'concrete'];
export const CITY_PROPS = ['ac', 'ac2', 'antenna', 'dish', 'lamp', 'lantern', 'screens', 'tanks', 'kiosk', 'crate', 'cratelong', 'goods', 'capsule', 'pod', 'statue', 'parasol', 'awning', 'mast', 'blades'].map((k) => 'prop_' + k);
const NEON = ['#ff5a3c', '#ffb02e', '#38e0d0', '#5aa9ff', '#ff5fa2', '#b8ff5a', '#c58bff', '#fff0c8'].map((c) => new THREE.Color(c));
const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();

// Shared by every city on a planet.
export class CityKit {
  constructor(T) {
    this.T = T; this.mats = {};
    const avg = A.manifest.city, lum = (a) => 0.3 * a[0] + 0.59 * a[1] + 0.11 * a[2];
    for (const k in FACADES) {
      const m = new THREE.MeshLambertMaterial({ map: T['c_' + k], emissiveMap: T['c_' + k + '_lit'], emissive: 0xffffff, vertexColors: true });
      const l = lum(avg[k]);
      this.mats[k] = patch(m, (s) => {
        s.uniforms.uNight = LOOK.uNight; s.uniforms.uGain = { value: new THREE.Vector2(FACADES[k][1] / l, l) };
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSeed; varying float vSeed;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeed = aSeed;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; uniform vec2 uGain; varying float vSeed; float gls;')
          .replace('#include <map_fragment>', `#include <map_fragment>
gls = 1.0 - smoothstep( uGain.y * 0.25, uGain.y * 1.1, dot( diffuseColor.rgb, vec3( 0.3, 0.59, 0.11 ) ) ); // dark panes are glass
diffuseColor.rgb = min( diffuseColor.rgb * uGain.x, vec3( 0.95 ) );`)
          .replace('#include <color_fragment>', 'diffuseColor.rgb *= mix( vColor.rgb, vec3( 0.75 ), gls * 0.8 );')
          .replace('#include <emissivemap_fragment>', `vec4 em = texture2D( emissiveMap, vEmissiveMapUv );
totalEmissiveRadiance = em.rgb * smoothstep( vSeed * 0.55, vSeed * 0.55 + 0.4, uNight ) * 1.9; // each building wakes up at its own time`)
          .replace('#include <opaque_fragment>', `{ // the sky mirrored in the windows
  vec3 wn = inverseTransformDirection( normal, viewMatrix ), vd = normalize( vFogDir ), rr = reflect( vd, wn );
  vec3 sk = mix( hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, rr ), uZen, clamp( rr.y * 1.4, 0.0, 1.0 ) );
  outgoingLight += sk * gls * ( 0.16 + 0.84 * pow( 1.0 - max( dot( -vd, wn ), 0.0 ), 4.0 ) ) * 0.75;
}
#include <opaque_fragment>`);
      }, 'facade-' + k);
    }
    const flat = (tex, k, gain, wet, off) => {
      const a = avg[k], g = gain / lum(a);
      const m = new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, color: k === 'roof' || k === 'concrete' ? new THREE.Color(g, g, g) : new THREE.Color(gain / a[0], gain / a[1], gain / a[2]).lerp(_c.setRGB(g, g, g), 0.25) });
      if (off) { m.polygonOffset = true; m.polygonOffsetFactor = -off; m.polygonOffsetUnits = -off * 2; }
      return patch(m, wet ? (s) => { s.fragmentShader = s.fragmentShader.replace(...WET(wet)); } : null, 'cflat-' + (wet || ''));
    };
    this.mats.roof = flat(T.c_concrete, 'concrete', 0.24);
    this.mats.pavers = flat(T.c_pavers, 'pavers', 0.3, '0.7', 1);
    this.mats.street = flat(T.c_street, 'street', 0.13, '1.0', 2);
    const glow = (o, key, frag) => patch(new THREE.MeshBasicMaterial({ vertexColors: true, ...o }), (s) => {
      s.uniforms.uNight = LOOK.uNight;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSeed; varying float vSeed;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeed = aSeed;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; uniform float uTime; varying float vSeed;').replace('#include <color_fragment>', '#include <color_fragment>\n' + frag);
    }, key);
    const flick = 'float fl = step( 0.93, vSeed ) * step( 0.6, fract( sin( floor( uTime * 9.0 ) * 12.9 + vSeed * 90.0 ) * 437.5 ) ) * 0.6;';
    this.mats.glow = glow({ toneMapped: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -10 }, 'cglow', 'diffuseColor.rgb *= 0.45 + 0.75 * uNight;');
    this.mats.sign = glow({ toneMapped: false, transparent: true, depthWrite: false, alphaMap: T.c_icons, side: THREE.DoubleSide }, 'csign', flick + 'diffuseColor.rgb *= ( 0.7 + 0.7 * uNight ) * ( 1.0 - fl );');
    this.mats.pool = glow({ toneMapped: false, transparent: true, depthWrite: false, map: T.c_circle, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }, 'cpool', 'diffuseColor.rgb *= diffuseColor.a * diffuseColor.a * uNight * 0.2; diffuseColor.a = 1.0;');
    // additive layers must fade to nothing in the haze, not to the haze colour
    const pb = this.mats.pool.onBeforeCompile; this.mats.pool.onBeforeCompile = (s) => { pb(s); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', 'gl_FragColor.rgb *= exp( -length( vFogDir ) / 260.0 );'); };
  }
  dispose() { for (const k in this.mats) this.mats[k].dispose(); }
}

class Mesher {
  constructor() { this.b = {}; }
  part(k) { return this.b[k] || (this.b[k] = { p: [], n: [], u: [], c: [], s: [], i: [] }); }
  quad(k, P, N, U, col, seed) {
    const b = this.part(k), v = b.p.length / 3;
    for (let j = 0; j < 4; j++) { b.p.push(P[j * 3], P[j * 3 + 1], P[j * 3 + 2]); b.n.push(N[0], N[1], N[2]); b.u.push(U[j * 2], U[j * 2 + 1]); b.c.push(col.r, col.g, col.b); b.s.push(seed); }
    b.i.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  // wall from a to b (seen from outside, left to right)
  wall(k, ax, az, bx, bz, y0, y1, tile, u0, col, seed, tx = 0, tz = 0) {
    const L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L;
    this.quad(k, [ax, y0, az, bx, y0, bz, bx + tx, y1, bz + tz, ax + tx, y1, az + tz], [nx, 0, nz], [u0 / tile, y0 / tile, (u0 + L) / tile, y0 / tile, (u0 + L) / tile, y1 / tile, u0 / tile, y1 / tile], col, seed);
  }
  box(k, cx, y, cz, w, h, d, yaw, tile, col, seed) {
    const c = Math.cos(yaw), s = Math.sin(yaw), pt = (x, z) => [cx + x * c + z * s, cz - x * s + z * c];
    const q = [pt(-w / 2, d / 2), pt(w / 2, d / 2), pt(w / 2, -d / 2), pt(-w / 2, -d / 2)];
    for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; this.wall(k, a[0], a[1], b[0], b[1], y, y + h, tile, 0, col, seed); }
    this.cap(k, q, y + h, col, seed, tile);
  }
  cap(k, q, y, col, seed, tile = 8) {
    const b = this.part(k), v = b.p.length / 3;
    for (const [x, z] of q) { b.p.push(x, y, z); b.n.push(0, 1, 0); b.u.push(x / tile, z / tile); b.c.push(col.r, col.g, col.b); b.s.push(seed); }
    for (let i = 1; i < q.length - 1; i++) b.i.push(v, v + i, v + i + 1);
  }
  build(kit, group, shadows) {
    for (const k in this.b) {
      const b = this.b[k], g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setAttribute('aSeed', new THREE.Float32BufferAttribute(b.s, 1)); g.setIndex(b.i); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, kit.mats[k]), flat = /glow|sign|pool|pavers|street/.test(k);
      m.castShadow = shadows && !flat; m.receiveShadow = shadows && !/glow|sign|pool/.test(k); if (/sign|pool/.test(k)) m.renderOrder = 3;
      m.matrixAutoUpdate = false; group.add(m);
    }
  }
}

// Builds a settlement in small steps (a generator), so nothing stutters while one appears on the horizon.
// w: World, t: town record. Fills out.group / out.colliders / out.spots.
export function* buildCity(w, t, out, instances) {
  const road = w.road, T = w.planet.town, rng = mulberry32(t.seed), kit = w.kit, M = new Mesher(), byKey = new Map(), taken = [];
  const ox = road.x[t.i0], oz = road.z[t.i0], city = t.city, R = (a, b) => a + rng() * (b - a), pick = (a) => a[Math.floor(rng() * a.length)];
  const base = new THREE.Color(T.tint), mid = (t.i0 + t.i1) / 2, shadows = w.opts.shadows;
  const at = (i, off) => { const k = Math.max(t.i0, Math.min(t.i1 - 1, i)), a = Math.floor(k), f = k - a, h = road.hd[a] + (road.hd[a + 1] - road.hd[a]) * f; return { x: road.x[a] + (road.x[a + 1] - road.x[a]) * f + Math.cos(h) * off, z: road.z[a] + (road.z[a + 1] - road.z[a]) * f + Math.sin(h) * off, y: road.y[a] + (road.y[a + 1] - road.y[a]) * f - 0.15, h }; };
  const add = (key, x, y, z, yaw, hgt, o = {}) => {
    const md = w.models[key]; if (!md) return; const s = hgt / Math.max(0.01, md.size.y);
    if (!byKey.has(key)) byKey.set(key, []); byKey.get(key).push({ x, y, z, s, yaw, b: 0.88 + rng() * 0.2 });
    if (o.r) out.colliders.push({ x, z, r: o.r });
  };
  const clear = (x, z, r) => { for (const q of taken) if (Math.hypot(q.x - x, q.z - z) < q.r + r) return false; const n = road.nearest(x, z); return n.i < 0 || n.d > r + ROAD_HALF + 6; };
  const tintOf = (k) => { const c = base.clone().multiplyScalar(R(0.8, 1.1)); c.offsetHSL(R(-0.02, 0.02), R(-0.05, 0.06), 0); return k === 'glass' ? c.lerp(_c.set('#bcd4e6'), 0.4) : c; };

  // one tower: a stack of tiers, each a polygon footprint
  const tower = (cx, cz, y, W, D, H, yaw, o = {}) => {
    const k = o.k || pick(H > 60 ? ['tower', 'glass', 'brick', 'block', 'dark', 'glass', 'open'] : ['brick', 'warm', 'stone', 'block', 'open', 'tower']);
    const tile = FACADES[k][0], col = tintOf(k), seed = rng(), roof = base.clone().multiplyScalar(R(0.7, 1)), neon = pick(NEON);
    const kind = o.kind || pick(H > 50 ? ['box', 'box', 'oct', 'round', 'step', 'blade'] : ['box', 'box', 'oct', 'step', 'round']);
    const n = kind === 'round' ? 20 : kind === 'oct' || kind === 'blade' ? 8 : 4, tiers = kind === 'step' ? 3 + Math.floor(rng() * 2) : H > 70 ? 2 : 1;
    const c = Math.cos(yaw), s = Math.sin(yaw), poly = (sc) => { const q = [], hw = (W / 2) * sc, hd = (D / 2) * sc;
      if (n === 4) q.push([-hw, hd], [hw, hd], [hw, -hd], [-hw, -hd]);
      else if (n === 8) { const e = Math.min(hw, hd) * 0.45; q.push([-hw + e, hd], [hw - e, hd], [hw, hd - e], [hw, -hd + e], [hw - e, -hd], [-hw + e, -hd], [-hw, -hd + e], [-hw, hd - e]); }
      else for (let i = 0; i < n; i++) { const a = -(i / n) * Math.PI * 2 + Math.PI / 2 + Math.PI / n; q.push([Math.cos(a) * hw, Math.sin(a) * hd]); }
      return q.map(([x, z]) => [cx + x * c + z * s - ox, cz - x * s + z * c - oz]); };
    // street level: a taller, brightly lit storey
    const lob = city ? 5.4 : 4; let q = poly(1.05), u = R(0, 40);
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; M.wall('roof', a[0], a[1], b[0], b[1], y - 16, y + 0.6, 6, u, roof, seed); M.wall('open', a[0], a[1], b[0], b[1], y + 0.6, y + lob, FACADES.open[0] * 1.25, u, col, seed * 0.3); u += Math.hypot(b[0] - a[0], b[1] - a[1]); }
    M.cap('roof', q, y + lob, roof, seed);
    let y0 = y + lob, sc = 1; const top = y + H;
    for (let j = 0; j < tiers; j++) {
      const y1 = j === tiers - 1 ? top : y0 + (top - y0) * R(0.4, 0.66), taper = kind === 'blade' ? 0.72 : 1; q = poly(sc); const q2 = poly(sc * taper); u = R(0, 40);
      for (let i = 0; i < q.length; i++) {
        const a = q[i], b = q[(i + 1) % q.length], a2 = q2[i], b2 = q2[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
        M.quad(k, [a[0], y0, a[1], b[0], y0, b[1], b2[0], y1, b2[1], a2[0], y1, a2[1]], [nx, 0, nz], [u / tile, y0 / tile, (u + L) / tile, y0 / tile, (u + L) / tile, y1 / tile, u / tile, y1 / tile], col, seed);
        const px = nx * 0.25, pz = nz * 0.25; // parapet, and sometimes a line of light around the roof edge
        M.wall('roof', a2[0] + px, a2[1] + pz, b2[0] + px, b2[1] + pz, y1 - 0.3, y1 + 1, 6, u, roof, seed);
        if (H > 26 && seed > 0.45) M.wall('glow', a2[0] + px * 1.6, a2[1] + pz * 1.6, b2[0] + px * 1.6, b2[1] + pz * 1.6, y1 + 0.55, y1 + 0.85, 6, 0, neon, seed);
        u += L;
      }
      M.cap('roof', q2, y1 + 0.1, roof, seed); y0 = y1; sc *= R(0.62, 0.84);
    }
    // rooftop life
    const rx = (a, b) => cx + (a * c + b * s), rz = (a, b) => cz + (-a * s + b * c), rw = W * 0.28 * (tiers > 1 ? 0.6 : 1), rd = D * 0.28 * (tiers > 1 ? 0.6 : 1);
    if (H > 45) add('prop_antenna', rx(0, 0), top, rz(0, 0), yaw, R(9, 24)); else if (rng() < 0.4) add('prop_dish', rx(rw, 0), top, rz(rw, 0), R(0, 6), R(2, 4));
    for (let j = 0; j < 3; j++) if (rng() < 0.6) add(pick(['prop_ac', 'prop_ac2', 'prop_tanks', 'prop_ac']), rx(R(-rw, rw), R(-rd, rd)), top + 0.1, rz(R(-rw, rw), R(-rd, rd)), yaw + Math.floor(rng() * 4) * 1.57, R(1.5, 2.8));
    if (H > 60) out.beacons.push([cx, top + (H > 45 ? 14 : 2), cz]);
    if (o.front && rng() < 0.4) out.vents.push([rx(rw, rd), top + 1, rz(rw, rd), 1]);
    return { neon, W, D, c, s };
  };

  // neon blade signs and shopfront panels on the street side
  const sign = (cx, cz, y, W, D, side, h, neon) => {
    const fx = -Math.cos(h) * side, fz = -Math.sin(h) * side, ax = Math.sin(h), az = -Math.cos(h); // f: towards the street
    const icon = (px, py, pz, hx, hz, w, i, col, seed) => { const u = (i % 4) / 4, v = 1 - (Math.floor(i / 4) + 1) / 4; M.quad('sign', [px - hx * w, py - w, pz - hz * w, px + hx * w, py - w, pz + hz * w, px + hx * w, py + w, pz + hz * w, px - hx * w, py + w, pz - hz * w], [0, 1, 0], [u, v, u + 0.25, v, u + 0.25, v + 0.25, u, v + 0.25], col, seed); };
    const dark = _c.setRGB(0.09, 0.09, 0.11).clone();
    if (rng() < 0.62) { // vertical sign sticking out over the pavement
      const n = 2 + Math.floor(rng() * 3), sz = R(0.9, 1.3), e = R(-0.35, 0.35) * W, px = cx + fx * (D / 2 + 1.9) + ax * e - ox, pz = cz + fz * (D / 2 + 1.9) + az * e - oz, y1 = y + R(6.4, 8.5), H = n * sz * 2 + 0.5, seed = rng();
      M.box('roof', px, y1, pz, 0.3, H, sz * 2 + 0.5, Math.atan2(fx, fz), 6, dark, 0); M.box('roof', px - fx * 1.2, y1 + H * 0.7, pz - fz * 1.2, 0.12, 0.12, 2, Math.atan2(fx, fz), 6, dark, 0);
      for (let j = 0; j < n; j++) for (const s of [-1, 1]) icon(px + ax * 0.2 * s, y1 + H - 0.25 - sz - j * sz * 2, pz + az * 0.2 * s, fx * s, fz * s, sz * 0.86, Math.floor(rng() * 16), j ? neon : pick(NEON), seed);
    }
    for (let j = 0; j < 2; j++) if (rng() < 0.75) { // panel above a shop
      const e = (j - 0.5) * W * 0.5, sz = R(0.7, 1), px = cx + fx * (D / 2 * 1.05 + 0.35) + ax * e - ox, pz = cz + fz * (D / 2 * 1.05 + 0.35) + az * e - oz, col = pick(NEON), seed = rng(), n = 2 + Math.floor(rng() * 2);
      M.box('roof', px, y + 4.2, pz, n * sz * 2 + 0.6, sz * 2 + 0.2, 0.25, Math.atan2(fx, fz), 6, dark, 0);
      for (let q = 0; q < n; q++) icon(px + fx * 0.2 + ax * (q - (n - 1) / 2) * sz * 2, y + 4.3 + sz, pz + fz * 0.2 + az * (q - (n - 1) / 2) * sz * 2, ax * -side, az * -side, sz * 0.8, Math.floor(rng() * 16), col, seed);
      const g = [px + fx * 1.6, pz + fz * 1.6]; pool(g[0], y + 0.24, g[1], 5, _c.copy(col).multiplyScalar(0.7)); // its light on the pavement
    }
  };
  const pool = (x, y, z, r, col) => M.quad('pool', [x - r, y, z + r, x + r, y, z + r, x + r, y, z - r, x - r, y, z - r], [0, 1, 0], [0, 0, 1, 0, 1, 1, 0, 1], col, 0);

  // ---- streets ----
  const strip = (k, o0, o1, dy0, dy1, tile, col, a = t.i0 + 6, b = t.i1 - 6, wide = false) => {
    for (let i = a; i < b; i++) {
      const f0 = wide ? 15 + (o1 - 15) * Math.min(1, road.wide[i] / 60) : o1, f1 = wide ? 15 + (o1 - 15) * Math.min(1, road.wide[i + 1] / 60) : o1;
      for (const s of [-1, 1]) {
        const p = at(i, o0 * s), q = at(i, f0 * s), r = at(i + 1, o0 * s), v = at(i + 1, f1 * s), L0 = (i - a) * DS / tile, L1 = (i + 1 - a) * DS / tile;
        const A0 = [p.x - ox, p.y + dy0, p.z - oz], B0 = [q.x - ox, q.y + dy1, q.z - oz], C0 = [v.x - ox, v.y + dy1, v.z - oz], D0 = [r.x - ox, r.y + dy0, r.z - oz], u0 = (o0 * s) / tile, u1 = (f0 * s) / tile;
        if (s > 0) M.quad(k, [...A0, ...B0, ...C0, ...D0], [0, 1, 0], [u0, L0, u1, L0, u1, L1, u0, L1], col, 0); else M.quad(k, [...B0, ...A0, ...D0, ...C0], [0, 1, 0], [u1, L0, u0, L0, u0, L1, u1, L1], col, 0);
      }
    }
  };
  const white = base.clone().multiplyScalar(0.95), mark = new THREE.Color(w.planet.marker);
  const plaza = city ? 62 : 38;
  strip('street', 0, 8.2, 0.2, 0.2, 9, white); strip('pavers', 8.2, 8.22, 0.2, 0.36, 5, white); strip('pavers', 8.22, 14.5, 0.36, 0.36, 5, white); yield;
  strip('pavers', 14.5, plaza, 0.36, 0.3, 7, white.clone().multiplyScalar(0.86), t.i0 + 6, t.i1 - 6, true);
  strip('glow', 6.45, 6.68, 0.27, 0.27, 9, mark); yield;
  for (let i = t.i0 + 8; i < t.i1 - 8; i += 3) { const p = at(i, 0); M.box('glow', p.x - ox, p.y + 0.2, p.z - oz, 0.2, 0.07, 4, -p.h, 6, _c.setRGB(0.75, 0.72, 0.62), 0); }
  // lamps with their pools of light, and street trees between them
  const lampC = new THREE.Color('#ffc98a');
  for (let i = t.i0 + 10, j = 0; i < t.i1 - 9; i += city ? 6 : 9, j++) for (const s of [-1, 1]) {
    const p = at(i + (s > 0 ? 3 : 0), 9.1 * s); add('prop_lamp', p.x, p.y + 0.3, p.z, -p.h, 7.4, { r: 0.35 });
    for (const e of [-1.4, 1.4]) { const q = at(i + (s > 0 ? 3 : 0), (9.1 + e) * s); pool(q.x - ox, q.y + (e < 0 ? 0.24 : 0.4), q.z - oz, 8, _c.copy(lampC).multiplyScalar(0.62)); }
    if (T.plants && rng() < 0.7) { const q = at(i + (s > 0 ? 3 : 0) + (city ? 3 : 4), 12.9 * s), pk = pick(T.plants); add(pk, q.x, q.y + 0.35, q.z, R(0, 6), /lucida/.test(pk) ? 1.9 : R(4.2, 6.5)); }
    if ((j & 31) === 31) yield;
  }
  yield;

  // ---- squares: stalls, goods, a statue ----
  const square = (i, side, W) => {
    const c = at(i, 24 * side), n = Math.max(3, Math.round(W / 6)); taken.push({ x: c.x, z: c.z, r: 9 });
    add(rng() < 0.6 ? 'prop_statue' : 'prop_pod', c.x, c.y + 0.35, c.z, R(0, 6), R(5, 7), { r: 2 }); pool(c.x - ox, c.y + 0.42, c.z - oz, 11, _c.copy(lampC).multiplyScalar(0.8));
    for (let j = 0; j < n; j++) {
      const e = (j / (n - 1) - 0.5) * W * 0.85 / DS, p = at(i + e, 16.4 * side); add('prop_awning', p.x, p.y + 0.35, p.z, -p.h + Math.PI / 2, 2.9);
      add(pick(['prop_goods', 'prop_crate', 'prop_cratelong', 'prop_capsule']), p.x + R(-1, 1), p.y + 0.35, p.z + R(-1, 1), R(0, 6), R(0.9, 1.3)); const l = at(i + e + 0.6, 15.6 * side); add('prop_lantern', l.x, l.y + 0.35, l.z, 0, 0.8);
      out.spots.push({ i: i + e, off: 14.4 * side, face: side, n: 1 + Math.floor(rng() * 2) });
    }
    for (let j = 0; j < 3; j++) { const p = at(i + R(-0.4, 0.4) * W / DS, R(19, 30) * side); add('prop_parasol', p.x, p.y + 0.35, p.z, 0, 2.6); out.spots.push({ i: i + (rng() - 0.5) * W / DS, off: R(20, 29) * side, face: 0, n: 2 + Math.floor(rng() * 2) }); }
  };

  if (city) {
    // ---- the skyline: rows of buildings, taller towards the middle and further back ----
    const env = (i) => Math.pow(Math.max(0, Math.sin(Math.PI * (i - t.i0) / (t.i1 - t.i0))), 0.9), rows = [[26, 14, 20, 12, 34, 1], [58, 22, 32, 34, 110, 1], [100, 26, 40, 60, 215, 1], [152, 28, 44, 40, 150, 0.6], [212, 26, 40, 24, 90, 0.4]];
    for (const side of [-1, 1]) for (let r = 0; r < rows.length; r++) {
      const tall = w.planet.town.tall || 1, [off, w0, w1, h0, h1, dens] = rows[r].map((v, q) => (q === 3 || q === 4) && r ? v * tall : v); let i = t.i0 + (r ? 26 : 13), run = 0;
      while (i < t.i1 - (r ? 28 : 14)) {
        const W = R(w0, w1), D = r ? R(w0, w1) : R(15, 19), e = env(i);
        const step = (W + (r ? R(5, 12) : R(1.5, 5))) / DS;
        if (r === 0 && run > 95) { run = 0; const Q = R(26, 36); square(i + Q / 2 / DS, side, Q); i += Q / DS + 1; yield; continue; } // a square every block or so
        i += step / 2; run += W;
        const p = at(i, (off + R(-3, 3) * (r ? 1 : 0.3)) * side), rad = Math.hypot(W, D) * 0.42;
        if (rng() < dens && clear(p.x, p.z, rad)) {
          taken.push({ x: p.x, z: p.z, r: rad });
          const H = (h0 + (h1 - h0) * Math.pow(rng(), r > 1 ? 1.5 : 1.1) * (0.25 + 0.75 * e)) * (0.55 + 0.45 * e) + (r ? 0 : 3), gy = r > 1 ? Math.min(p.y, w.groundAt(p.x, p.z)) : p.y + 0.3;
          const b = tower(p.x, p.z, gy, W, D, H, -p.h + Math.PI / 2 * 0, { front: r === 0 });
          if (r === 0) sign(p.x, p.z, p.y + 0.3, D, W, side, p.h, b.neon);
          for (const q of [-0.3, 0, 0.3]) out.colliders.push({ x: p.x + Math.sin(p.h) * W * q, z: p.z - Math.cos(p.h) * W * q, r: Math.min(W, D) * 0.5 });
        }
        i += step / 2; yield;
      }
    }
    for (let j = 0; j < 14; j++) { const s = rng() < 0.5 ? -1 : 1, p = at(R(t.i0 + 12, t.i1 - 12), 11.6 * s); add(pick(['prop_kiosk', 'prop_screens', 'prop_crate', 'prop_capsule']), p.x, p.y + 0.35, p.z, R(0, 6), R(1.6, 3)); }
  } else {
    // ---- a small town: domes, houses and a few low blocks around one square ----
    const Q = 30, sq = mid + R(-14, 14), ss = rng() < 0.5 ? -1 : 1; square(sq, ss, Q);
    for (let i = t.i0 + 16; i < t.i1 - 14; i += R(5, 7)) for (const side of [-1, 1]) {
      if ((side === ss && Math.abs(i - sq) < 8) || rng() < 0.1) continue;
      const far = rng() < 0.45, off = (far ? R(44, 58) : R(24, 27)) * side, p = at(i, off);
      if (rng() < 0.3) { const W = R(12, 17); if (clear(p.x, p.z, W * 0.6)) { taken.push({ x: p.x, z: p.z, r: W * 0.6 }); const b = tower(p.x, p.z, p.y + 0.3, W, W * R(0.8, 1), R(8, 17), -p.h, { front: true }); if (!far) sign(p.x, p.z, p.y + 0.3, W, W, side, p.h, b.neon); out.colliders.push({ x: p.x, z: p.z, r: W * 0.55 }); } } else {
        const key = pick(T.houses), md = w.models[key], H = (key.startsWith('kenney') ? 8 : key === 'qs_base_large' || key === 'qs_building_l' ? 8.5 : 6.8) * R(0.9, 1.25); if (!md) continue;
        const r = 0.42 * Math.max(md.size.x, md.size.z) * H / md.size.y; if (!clear(p.x, p.z, r)) continue; taken.push({ x: p.x, z: p.z, r });
        add(key, p.x, p.y + 0.2, p.z, -p.h + (side > 0 ? -Math.PI / 2 : Math.PI / 2), H, { r }); if (rng() < 0.5) out.vents.push([p.x, p.y + H, p.z, 0.8]);
        const l = at(i + 1.4, off - side * (r + 1)); add('prop_lantern', l.x, l.y + 0.35, l.z, 0, 1.1); pool(l.x - ox, l.y + 0.42, l.z - oz, 4.5, _c.copy(lampC).multiplyScalar(0.7));
      }
      if (rng() < 0.35 && T.parked) { const q = at(i + 2.5, 11.4 * side), pk = pick(T.parked), md = w.models[pk]; if (md) add(pk, q.x, q.y + 0.6, q.z, -q.h + (rng() < 0.5 ? Math.PI : 0), md.size.y * (6 / Math.max(md.size.x, md.size.z))); }
      yield;
    }
  }
  if (t.port) { // a landed freighter on its pad at the edge of town
    const s = rng() < 0.5 ? -1 : 1, p = at(t.i0 + 8, 46 * s), k = pick(T.port.slice(1)), md = w.models[k];
    if (md && clear(p.x, p.z, 14)) { add(T.port[0], p.x + Math.cos(p.h) * 26 * s, p.y, p.z + Math.sin(p.h) * 26 * s, -p.h, 13, { r: 13 }); add(k, p.x, p.y + 1.6, p.z, -p.h + 0.6, md.size.y * (24 / Math.max(md.size.x, md.size.z)), { r: 9 }); out.vents.push([p.x + 6, p.y + 1, p.z, 0.7], [p.x - 6, p.y + 1, p.z + 4, 0.7]); }
  }
  // wind turbines on the outskirts
  for (let j = 0; j < (city ? 5 : 7); j++) { const s = j & 1 ? 1 : -1, i = j < 3 ? t.i0 - 4 - j * 9 : t.i1 + 4 + (j - 3) * 9, k = Math.max(2, Math.min(road.count - 3, Math.round(i))), off = R(70, 150) * s, x = road.x[k] + Math.cos(road.hd[k]) * off, z = road.z[k] + Math.sin(road.hd[k]) * off, y = w.groundAt(x, z);
    if (w.planet.terrain.water && y < w.planet.terrain.level + 1.5) continue; if (road.nearest(x, z).d < 40) continue; const H = R(24, 34); add('prop_mast', x, y - 0.5, z, 0, H); out.colliders.push({ x, z, r: 1.5 }); out.turbines.push({ x, y: y - 0.5 + H * 0.965, z, H, sp: R(0.7, 1.3) * (rng() < 0.5 ? 1 : -1), ph: R(0, 6) }); }
  yield;
  // gates
  for (const gi of [t.i0 + 4, t.i1 - 4]) { const p = at(gi, 0); add(T.gate, p.x, p.y - 10.6, p.z, Math.PI - p.h, 32); for (const s of [-1, 1]) { const q = at(gi, s * 10.4); out.colliders.push({ x: q.x, z: q.z, r: 2 }); } }
  M.build(kit, out.far, shadows); yield;
  for (const [key, list] of byKey) {
    const small = /prop_(?!antenna|mast)|^v_/.test(key);
    instances(small ? out.near : out.far, w.models[key], list, key.startsWith('v_') ? { bright: 1.7 } : { tint: /^(prop|ship)/.test(key) ? '#ffffff' : T.tint }, ox, oz, 'mid'); yield;
  }
}

// ---------- flying traffic between the towers ----------
export class AirLanes {
  constructor(w, t, group, ox, oz, spark) {
    this.w = w; this.t = t; this.ox = ox; this.oz = oz; const rng = mulberry32(t.seed + 5), R = (a, b) => a + rng() * (b - a);
    const keys = w.planet.traffic.filter((k) => w.models[k]).slice(0, 3); this.sets = []; this.all = [];
    const N = Math.round((t.city ? 54 : 8) * Math.min(1.2, w.opts.density * 0.75));
    const lanes = t.city ? [[-42, 24], [42, 28], [-42, 44], [42, 50], [-79, 62], [79, 70], [0, 86], [-126, 96], [126, 104]] : [[-34, 30], [34, 36]];
    for (let i = 0; i < N; i++) { const l = lanes[i % lanes.length], dir = (i % lanes.length) & 1 ? 1 : -1; this.all.push({ k: Math.floor(rng() * keys.length), s: R(t.i0 - 20, t.i1 + 20), off: l[0] + R(-3, 3), y: l[1] + R(-2.5, 2.5), dir, v: R(13, 26), ph: R(0, 6), len: R(5, 8.5) }); }
    keys.forEach((k, ki) => { const list = this.all.filter((a) => a.k === ki), md = w.models[k]; if (!list.length) return; const sc = 1 / Math.max(md.size.x, md.size.z);
      this.sets.push({ list, sc, ims: md.parts.map((p) => { const im = new THREE.InstancedMesh(p.geometry, w.bank.get(p), list.length); im.userData.shared = true; im.frustumCulled = false; list.forEach((a, j) => im.setColorAt(j, _c.setHSL(rng(), 0.18, 0.72))); group.add(im); return im; }) }); });
    const g = new THREE.BufferGeometry(), col = []; for (const a of this.all) col.push(1, 0.92, 0.75, 1, 0.16, 0.1);
    this.pos = new Float32Array(this.all.length * 6); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.dots = new THREE.Points(g, new THREE.PointsMaterial({ size: 3.4, map: spark, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); this.dots.frustumCulled = false; group.add(this.dots); this._p = {};
  }
  update(dt, time) {
    const r = this.w.road, t = this.t, a0 = Math.max(2, t.i0 - 24), a1 = Math.min(r.count - 4, t.i1 + 24); let n = 0; this.dots.material.opacity = 0.35 + 0.65 * LOOK.uNight.value;
    for (const S of this.sets) S.list.forEach((a, j) => {
      a.s += (a.dir * a.v * dt) / DS; if (a.s > a1) a.s = a0; if (a.s < a0) a.s = a1;
      const p = r.pointAt(a.s, this._p), ends = Math.min(1, Math.min(a.s - a0, a1 - a.s) / 8), x = p.x + Math.cos(p.h) * a.off - this.ox, z = p.z + Math.sin(p.h) * a.off - this.oz, y = p.y + a.y + Math.sin(time * 0.8 + a.ph) * 0.6, yaw = -p.h + (a.dir > 0 ? Math.PI : 0), s = Math.max(0.001, a.len * S.sc * ends);
      _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(0, yaw, 0)), _s.set(s, s, s)); for (const im of S.ims) im.setMatrixAt(j, _m);
      const fx = Math.sin(p.h) * a.dir * a.len * 0.5, fz = -Math.cos(p.h) * a.dir * a.len * 0.5, P = this.pos; if (ends < 0.3) { P.fill(-9999, n, n + 6); } else { P[n] = x + fx; P[n + 1] = y + 0.4; P[n + 2] = z + fz; P[n + 3] = x - fx; P[n + 4] = y + 0.4; P[n + 5] = z - fz; } n += 6;
    });
    for (const S of this.sets) for (const im of S.ims) im.instanceMatrix.needsUpdate = true; this.dots.geometry.attributes.position.needsUpdate = true;
  }
  dispose() { this.dots.geometry.dispose(); this.dots.material.dispose(); }
}
