// Shaders that blend the downloaded photo textures (no procedural textures anywhere).
import * as THREE from 'three';
import { texAvg } from './assets.js';

const hex = (h) => new THREE.Color(h);
const avgColor = (name, tint) => new THREE.Color(...texAvg(name)).multiply(hex(tint));

// T: map of loaded textures for the planet (g1, g2, rock, road, perlin, ...)
export function makeTerrainMaterial(planet, T) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const defs = [];
  if (planet.forestFar) defs.push('FOREST_FAR');
  if (planet.lavaGlow) defs.push('LAVA_GLOW');
  if (planet.whiten) defs.push('WHITEN');
  const t = planet.tex, ti = planet.tint;
  const uniforms = {
    tG1: { value: T.g1 }, tG2: { value: T.g2 }, tRock: { value: T.rock }, tNoise: { value: T.perlin },
    cG1: { value: hex(ti.g1) }, cG2: { value: hex(ti.g2) }, cRock: { value: hex(ti.rock) },
    aG1: { value: avgColor(t.g1, ti.g1) }, aG2: { value: avgColor(t.g2, ti.g2) },
    cFar: { value: hex(planet.forestFar || '#000000') },
    sG1: { value: planet.scale.g1 }, sG2: { value: planet.scale.g2 }, sRock: { value: planet.scale.rock },
    uLava: { value: planet.terrain.level || 0 },
    uRockSlope: { value: new THREE.Vector2(...planet.rockSlope) }, uG2Mix: { value: new THREE.Vector2(...planet.g2Mix) },
  };
  m.userData.uniforms = uniforms;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
attribute vec2 wuv; attribute vec2 aux;
varying vec2 vWuv; varying vec2 vAux; varying vec3 vWN; varying float vH; varying float vDist;`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>
vWuv = wuv; vAux = aux;
vWN = normalize( mat3( modelMatrix ) * objectNormal );
vH = ( modelMatrix * vec4( transformed, 1.0 ) ).y;
vDist = -mvPosition.z;`);
    s.fragmentShader = defs.map((d) => `#define ${d}\n`).join('') + s.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D tG1; uniform sampler2D tG2; uniform sampler2D tRock; uniform sampler2D tNoise;
uniform vec3 cG1; uniform vec3 cG2; uniform vec3 cRock; uniform vec3 aG1; uniform vec3 aG2; uniform vec3 cFar;
uniform float sG1; uniform float sG2; uniform float sRock; uniform float uLava; uniform vec2 uRockSlope; uniform vec2 uG2Mix;
varying vec2 vWuv; varying vec2 vAux; varying vec3 vWN; varying float vH; varying float vDist;`)
      .replace('#include <map_fragment>', `
vec2 wp = vWuv;
vec4 nz = texture2D( tNoise, wp / 640.0 );
vec4 nz2 = texture2D( tNoise, wp / 97.0 );
// two scales + rotated offset hide tiling of the photo texture
vec3 a1 = texture2D( tG1, wp / sG1 ).rgb;
vec3 a2 = texture2D( tG1, mat2( 0.8, -0.6, 0.6, 0.8 ) * wp / ( sG1 * 3.3 ) + 0.37 ).rgb;
vec3 g1 = mix( a1, a2, smoothstep( 0.3, 0.7, nz2.g ) ) * cG1;
vec3 g2 = texture2D( tG2, wp / sG2 ).rgb * cG2;
float far = smoothstep( 120.0, 700.0, vDist );
g1 = mix( g1, aG1, far * 0.55 );
g2 = mix( g2, aG2, far * 0.55 );
float gm = smoothstep( uG2Mix.x, uG2Mix.y, nz.r + ( nz2.b - 0.5 ) * 0.35 );
vec3 col = mix( g1, g2, gm );
col *= 0.86 + 0.28 * nz.g;
#ifdef WHITEN
col = mix( col, vec3( dot( col, vec3( 0.3, 0.59, 0.11 ) ) ) * 1.45, 0.85 ); // bleach the photo into a salt crust
#endif
vec3 nn = normalize( vWN );
vec3 an = abs( nn ); an = an * an; an = an * an; an /= ( an.x + an.y + an.z );
vec3 rx = texture2D( tRock, vec2( wp.y, vH ) / sRock ).rgb;
vec3 rz = texture2D( tRock, vec2( wp.x, vH ) / sRock ).rgb;
vec3 ry = texture2D( tRock, wp / sRock ).rgb;
vec3 rk = ( rx * an.x + ry * an.y + rz * an.z ) * cRock;
float slope = 1.0 - nn.y;
float rw = smoothstep( uRockSlope.x, uRockSlope.y, slope + ( nz2.r - 0.5 ) * 0.2 );
col = mix( col, rk, rw );
col *= mix( 1.0, 0.78, vAux.x );
#ifdef FOREST_FAR
float farF = smoothstep( 260.0, 640.0, vDist ) * smoothstep( 0.25, 0.65, vAux.y ) * ( 1.0 - rw );
col = mix( col, cFar * ( 0.7 + 0.6 * nz2.r ), farF );
#endif
diffuseColor.rgb *= col;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef LAVA_GLOW
totalEmissiveRadiance += vec3( 1.0, 0.32, 0.06 ) * pow( smoothstep( uLava + 9.0, uLava + 0.5, vH ), 2.0 ) * 1.4;
#endif`);
  };
  m.customProgramCacheKey = () => 'terrain2-' + planet.id;
  return m;
}

export function makeRoadMaterial(planet, T, inner) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  const glow = planet.roadGlow;
  const uniforms = {
    tRoad: { value: T.road }, tNoise: { value: T.perlin },
    cRoad: { value: hex(planet.tint.road) }, sRoad: { value: planet.scale.road },
    cGlow: { value: hex(glow || '#000000').multiplyScalar(1.6) }, uGlow: { value: glow ? 1 : 0 },
    uInner: { value: inner },
  };
  m.userData.uniforms = uniforms;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 ruv; varying vec3 vRuv;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvRuv = ruv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D tRoad; uniform sampler2D tNoise; uniform vec3 cRoad; uniform float sRoad; uniform vec3 cGlow; uniform float uGlow; uniform float uInner;
varying vec3 vRuv;`)
      .replace('#include <map_fragment>', `
float edge = abs( vRuv.x - 0.5 ) * 2.0;
vec2 rp = vRuv.zy;
vec3 tc = texture2D( tRoad, rp / sRoad ).rgb * cRoad;
// hover-wash: two worn lanes
float lane = smoothstep( 0.2, 0.0, abs( edge - 0.34 ) );
tc *= 1.0 - lane * 0.12;
float a = smoothstep( 1.0, uInner, edge );
float nzv = texture2D( tNoise, rp / 9.0 ).r;
if ( a < nzv * 0.85 + 0.08 ) discard;
diffuseColor.rgb *= tc;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float gl = smoothstep( 0.04, 0.0, abs( edge - uInner * 0.94 ) );
float dash = step( 0.45, fract( vRuv.y / 9.0 ) );
totalEmissiveRadiance += cGlow * gl * uGlow * ( 0.55 + 0.45 * dash );`);
  };
  m.customProgramCacheKey = () => 'road2-' + planet.id;
  return m;
}

// lake water / frozen lake / lava sheet that follows the camera
export function makeLiquidMaterial(planet, T) {
  const type = planet.terrain.water;
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    tNormal: { value: null }, tTex: { value: null }, tNoise: { value: null },
    uTime: { value: 0 }, uOff: { value: new THREE.Vector2() },
    cDeep: { value: hex(type === 'water' ? '#17323a' : '#ffffff') },
    cSky: { value: hex('#ffffff') }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, cSun: { value: hex('#ffffff') },
    uLight: { value: 1 },
  }]);
  uniforms.tNormal.value = T.water_normal; uniforms.tNoise.value = T.perlin;
  uniforms.tTex.value = type === 'ice' ? T.ice : type === 'lava' ? T.lava : T.water_normal;
  return new THREE.ShaderMaterial({
    uniforms, fog: true,
    defines: { LIQ_LAVA: type === 'lava' ? 1 : 0, LIQ_ICE: type === 'ice' ? 1 : 0 },
    vertexShader: `
#include <common>
#include <fog_pars_vertex>
varying vec3 vW; varying vec2 vP;
uniform vec2 uOff;
void main(){
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vW = wp.xyz; vP = position.xz + uOff;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,
    fragmentShader: `
#include <common>
#include <fog_pars_fragment>
uniform sampler2D tNormal; uniform sampler2D tTex; uniform sampler2D tNoise;
uniform float uTime; uniform vec3 cDeep; uniform vec3 cSky; uniform vec3 uSunDir; uniform vec3 cSun; uniform float uLight;
varying vec3 vW; varying vec2 vP;
void main(){
  vec3 V = normalize( cameraPosition - vW );
  vec2 p = vP;
  vec3 col;
#if LIQ_LAVA
  // photo of cracked red earth, pushed into a glowing flow
  vec2 flow = vec2( uTime * 0.6, uTime * 0.25 );
  float n1 = texture2D( tNoise, ( p + flow ) / 256.0 ).r;
  vec3 t1 = texture2D( tTex, ( p + flow * 2.0 ) / 32.0 + n1 * 0.15 ).rgb;
  vec3 t2 = texture2D( tTex, ( p - flow ) / 16.0 ).rgb;
  float heat = smoothstep( 0.15, 0.55, dot( t1 * t2, vec3( 1.6 ) ) + n1 * 0.3 );
  col = mix( vec3( 0.08, 0.03, 0.02 ), vec3( 3.2, 1.1, 0.25 ) * ( 0.6 + n1 ), heat );
#else
  vec3 n1 = texture2D( tNormal, p / 32.0 + vec2( uTime * 0.012, uTime * 0.008 ) ).rbg * 2.0 - 1.0;
  vec3 n2 = texture2D( tNormal, p / 8.0 - vec2( uTime * 0.017, -uTime * 0.01 ) ).rbg * 2.0 - 1.0;
  #if LIQ_ICE
  vec3 N = normalize( vec3( 0.0, 6.0, 0.0 ) + n1 * 0.4 );
  vec3 ice = texture2D( tTex, p / 32.0 ).rgb;
  float f = pow( 1.0 - max( dot( V, N ), 0.0 ), 4.0 );
  col = mix( ice * uLight, cSky, f * 0.55 );
  col += cSun * pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 160.0 ) * 1.2;
  #else
  vec3 N = normalize( vec3( 0.0, 3.2, 0.0 ) + n1 + n2 * 0.6 );
  float f = 0.04 + 0.96 * pow( 1.0 - max( dot( V, N ), 0.0 ), 5.0 );
  col = mix( cDeep * uLight, cSky, f );
  col += cSun * pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 220.0 ) * 2.5;
  #endif
#endif
  gl_FragColor = vec4( col, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  });
}

// Real sky panorama (two of them cross-fading), faded into the fog at the horizon.
export function makeSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
    uniforms: {
      tA: { value: null }, tB: { value: null }, uMix: { value: 0 },
      yawA: { value: 0 }, yawB: { value: 0 }, maskA: { value: 0.1 }, maskB: { value: 0.1 },
      cTint: { value: new THREE.Color(1, 1, 1) }, cFog: { value: new THREE.Color() }, uHaze: { value: 0.0 }, uBright: { value: 1 },
    },
    vertexShader: `
varying vec3 vDir;
void main(){
  vDir = normalize( position );
  vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  gl_Position = p.xyww;
}`,
    fragmentShader: `
#include <common>
varying vec3 vDir;
uniform sampler2D tA; uniform sampler2D tB; uniform float uMix; uniform float yawA; uniform float yawB; uniform float maskA; uniform float maskB;
uniform vec3 cTint; uniform vec3 cFog; uniform float uHaze; uniform float uBright;
vec2 eq( vec3 d, float yaw ){
  float c = cos( yaw ), s = sin( yaw );
  vec3 r = vec3( c * d.x - s * d.z, d.y, s * d.x + c * d.z );
  return vec2( atan( r.z, r.x ) * RECIPROCAL_PI2 + 0.5, asin( clamp( r.y, -1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5 );
}
void main(){
  vec3 d = normalize( vDir );
  vec3 a = texture2D( tA, eq( d, yawA ) ).rgb;
  vec3 col = a;
  if ( uMix > 0.001 ) col = mix( a, texture2D( tB, eq( d, yawB ) ).rgb, uMix );
  col *= cTint * uBright;
  // hide the ground of the photo: melt into fog just above the horizon
  float mk = mix( maskA, maskB, uMix ) + uHaze * 0.12;
  float h = smoothstep( mk * 0.55, mk + 0.06, d.y );
  col = mix( cFog, col, h );
  gl_FragColor = vec4( col, 1.0 );
  #include <colorspace_fragment>
}`,
  });
}
