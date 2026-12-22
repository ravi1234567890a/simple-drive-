// A field of grass that follows you, rippling in the wind. Tufts are photos of real (scanned) grass;
// the ground's height is kept in a small scrolling grid the graphics card can read.
import * as THREE from 'three';
import { patch } from './look.js';
import { BACKLIT } from './assets.js';

export class Grass {
  constructor(scene, world, planet, n, R, md, step, tint) {
    this.scene = scene; this.world = world; this.step = step; this.G = Math.ceil((R * 2) / step / 16) * 16 + 16; this.R = R; this.g = planet.grass; const G = this.G;
    this.data = new Float32Array(G * G * 4); this.key = new Int32Array(G * G * 2).fill(1 << 30); this.tex = new THREE.DataTexture(this.data, G, G, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true;
    const src = md.parts[0], base = src.geometry, geo = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'uv', 'color']) geo.setAttribute(k, base.attributes[k]); geo.index = base.index;
    const a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random(); geo.setAttribute('aTuft', new THREE.InstancedBufferAttribute(a, 4)); geo.instanceCount = n;
    const c = new THREE.Color(this.g.col), v = src.gain, col = new THREE.Color(Math.min(9, c.r / v[0]), Math.min(9, c.g / v[1]), Math.min(9, c.b / v[2]));
    const m = new THREE.MeshLambertMaterial({ map: src.map, vertexColors: true, color: col, side: THREE.DoubleSide, alphaTest: 0.4 });
    const sat = this.g.sat === undefined ? 1 : this.g.sat;
    this.u = { tGround: { value: this.tex }, uGrid: { value: new THREE.Vector3(G, step, R) }, uSize: { value: new THREE.Vector2(this.g.h[0] / src.h, this.g.h[1] / src.h) } };
    patch(m, (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform sampler2D tGround, lkNoise; uniform vec3 uGrid; uniform vec2 uSize; uniform float uTime; attribute vec4 aTuft; varying float vGust;
vec4 cell( ivec2 c ){ int g = int( uGrid.x ); return texelFetch( tGround, ivec2( ( ( c.x % g ) + g ) % g, ( ( c.y % g ) + g ) % g ), 0 ); }`)
        .replace('#include <begin_vertex>', `float B = uGrid.z * 2.0; vec2 q = mod( aTuft.xy * B - cameraPosition.xz, B ) - uGrid.z; vec2 w = q + cameraPosition.xz;
vec2 gp = w / uGrid.y, gf = fract( gp ); ivec2 gi = ivec2( floor( gp ) );
vec4 g0 = mix( cell( gi ), cell( gi + ivec2( 1, 0 ) ), gf.x ), g1 = mix( cell( gi + ivec2( 0, 1 ) ), cell( gi + ivec2( 1, 1 ) ), gf.x ), gr = mix( g0, g1, gf.y );
float far = length( q ) / uGrid.z, keep = step( aTuft.w, gr.g ) * ( 1.0 - smoothstep( 0.72, 0.98, far + aTuft.z * 0.12 ) );
float sz = mix( uSize.x, uSize.y, aTuft.z * aTuft.z ) * ( 0.7 + 0.6 * gr.b ) * keep, an = aTuft.w * 40.0;
vec3 transformed = position * sz; transformed.xz = mat2( cos( an ), sin( an ), -sin( an ), cos( an ) ) * transformed.xz;
float gust = texture2D( lkNoise, ( w - uTime * vec2( 13.0, 6.0 ) ) / 210.0 ).r, fl = sin( uTime * 3.1 + w.x * 0.6 + aTuft.z * 9.0 ) * 0.5 + 0.5;
vGust = smoothstep( 0.42, 0.68, gust ); float bend = ( 0.12 + vGust * 0.75 + fl * 0.1 ) * transformed.y; transformed.xz += vec2( 0.9, 0.42 ) * bend * 0.75; transformed.y -= bend * bend * 0.22;
transformed += vec3( w.x, gr.r - 0.04, w.y ); if ( keep < 0.01 ) transformed = vec3( 0.0, -9999.0, 0.0 );`);
      s.fragmentShader = s.fragmentShader.replace(...BACKLIT).replace('#include <common>', '#include <common>\nvarying float vGust;').replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb = mix( vec3( dot( diffuseColor.rgb, vec3( 0.3, 0.59, 0.11 ) ) ), diffuseColor.rgb, ${sat.toFixed(2)} ) * ( 0.86 + 0.42 * vGust );`)
        .replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;');
    }, 'grass' + sat);
    this.mesh = new THREE.Mesh(geo, m); this.mesh.frustumCulled = false; this.mesh.receiveShadow = false; scene.add(this.mesh); this.last = null;
  }
  // refreshes only the cells that scrolled into view, a slice per frame
  update(camera, budgetMs) {
    const G = this.G, st = this.step, cx = Math.floor(camera.position.x / st), cz = Math.floor(camera.position.z / st), h = G / 2 - 1, id = cx + ',' + cz + ',' + this.world.road.count; if (id === this.last) return;
    const t0 = performance.now(), W = this.world, road = W.road, T = W.planet.terrain, g = this.g; let ch = false, n = 0;
    for (let dz = -h; dz <= h; dz++) for (let dx = -h; dx <= h; dx++) {
      const x = cx + dx, z = cz + dz, k = (((z % G) + G) % G) * G + (((x % G) + G) % G); if (this.key[k * 2] === x && this.key[k * 2 + 1] === z) continue;
      const wx = x * st, wz = z * st, H = W.hf.H(wx, wz), nr = road.nearest(wx, wz), y = road.heightWith(wx, wz, H, nr), d = nr.i < 0 ? 999 : nr.d, wide = nr.i < 0 ? 0 : road.wide[nr.i];
      const patchN = 0.5 + 0.5 * W.hf.n.noise(wx * 0.017 + 40, wz * 0.017 - 9); let den = g.min + (1 - g.min) * Math.min(1, Math.max(0, (patchN - g.bare) / 0.35)); den *= Math.min(1, Math.max(0, (d - (8.4 + (wide > 1 ? wide * 1.02 : 0))) / 1.5)); if (T.water && y < T.level + 0.35) den = 0;
      if (den > 0) { const sl = Math.abs(H - W.hf.H(wx + 2, wz)) + Math.abs(H - W.hf.H(wx, wz + 2)); den *= Math.max(0, 1 - Math.max(0, sl - 1.3) / 1.2); }
      this.data[k * 4] = y; this.data[k * 4 + 1] = den; this.data[k * 4 + 2] = patchN; this.key[k * 2] = x; this.key[k * 2 + 1] = z; ch = true; if ((++n & 31) === 0 && performance.now() - t0 > budgetMs) { this.tex.needsUpdate = true; return; }
    }
    this.last = id; if (ch) this.tex.needsUpdate = true;
  }
  dispose() { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.tex.dispose(); }
}
