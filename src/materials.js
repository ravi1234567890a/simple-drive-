// Shaders that blend the downloaded photo textures (no procedural textures anywhere).
import * as THREE from 'three';
import { texAvg } from './assets.js';
import { LOOK, HAZE_FN, patch, lookUniforms, WET } from './look.js';

const hex = (h) => new THREE.Color(h);
// planet colours are given as the final average colour; the photo is scaled to match it
const CHROMA = 0.45; // photos keep some of their own colour variation, the planet sets the rest
const gainTo = (name, target) => {
  const a = texAvg(name), t = hex(target), l = 0.3 * a[0] + 0.59 * a[1] + 0.11 * a[2], g = (v) => Math.max(0.01, l + (v - l) * CHROMA);
  return new THREE.Color(t.r / g(a[0]), t.g / g(a[1]), t.b / g(a[2]));
};
const SOFT = `vec3 soft( vec3 c ){ float l = dot( c, vec3( 0.3, 0.59, 0.11 ) ); return mix( vec3( l ), c, ${CHROMA} ); }`;

// T: map of loaded textures for the planet (g1, g2, rock, road, perlin, ...)
export function makeTerrainMaterial(planet, T) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const defs = [];
  if (planet.forestFar) defs.push('FOREST_FAR');
  if (planet.lavaGlow) defs.push('LAVA_GLOW');
  if (planet.tex.beach) defs.push('BEACH');
  const t = planet.tex, ti = planet.tint;
  const uniforms = {
    tG1: { value: T.g1 }, tG2: { value: T.g2 }, tRock: { value: T.rock }, tNoise: { value: T.perlin },
    cG1: { value: gainTo(t.g1, ti.g1) }, cG2: { value: gainTo(t.g2, ti.g2) }, cRock: { value: gainTo(t.rock, ti.rock) },
    aG1: { value: hex(ti.g1) }, aG2: { value: hex(ti.g2) },
    cFar: { value: hex(planet.forestFar || '#000000') },
    sG1: { value: planet.scale.g1 }, sG2: { value: planet.scale.g2 }, sRock: { value: planet.scale.rock },
    uLava: { value: planet.terrain.level || 0 },
    tBeach: { value: T.beach || T.g1 }, cBeach: { value: planet.tex.beach ? gainTo(planet.tex.beach, planet.tint.beach) : hex('#ffffff') }, uBeach: { value: planet.beachH || 3 }, sBeach: { value: planet.scale.beach || 8 },
    uRockSlope: { value: new THREE.Vector2(...planet.rockSlope) }, uG2Mix: { value: new THREE.Vector2(...planet.g2Mix) },
  };
  m.userData.uniforms = uniforms;
  patch(m, (s) => {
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
uniform sampler2D tG1; uniform sampler2D tG2; uniform sampler2D tRock; uniform sampler2D tNoise; uniform sampler2D tBeach; uniform vec3 cBeach; uniform float uBeach; uniform float sBeach;
uniform vec3 cG1; uniform vec3 cG2; uniform vec3 cRock; uniform vec3 aG1; uniform vec3 aG2; uniform vec3 cFar;
uniform float sG1; uniform float sG2; uniform float sRock; uniform float uLava; uniform vec2 uRockSlope; uniform vec2 uG2Mix;
varying vec2 vWuv; varying vec2 vAux; varying vec3 vWN; varying float vH; varying float vDist;
${SOFT}`)
      .replace('#include <map_fragment>', `
vec2 wp = vWuv;
vec4 nz = texture2D( tNoise, wp / 640.0 );
vec4 nz2 = texture2D( tNoise, wp / 97.0 );
// two scales + rotated offset hide tiling of the photo texture
vec3 a1 = texture2D( tG1, wp / sG1 ).rgb;
vec3 a2 = texture2D( tG1, mat2( 0.8, -0.6, 0.6, 0.8 ) * wp / ( sG1 * 3.3 ) + 0.37 ).rgb;
vec3 g1 = mix( a1, a2, smoothstep( 0.3, 0.7, nz2.g ) ); g1 = soft( g1 ) * cG1;
vec3 g2 = soft( texture2D( tG2, wp / sG2 ).rgb ) * cG2;
float far = smoothstep( 120.0, 700.0, vDist );
g1 = mix( g1, aG1, 0.3 + far * 0.5 );
g2 = mix( g2, aG2, 0.3 + far * 0.5 );
float gm = smoothstep( uG2Mix.x, uG2Mix.y, nz.r + ( nz2.b - 0.5 ) * 0.35 );
vec3 col = mix( g1, g2, gm );
col *= 0.88 + 0.24 * nz.g;
vec2 gx = dFdx( wp ), gy = dFdy( wp );
#ifndef LOOK_LITE
// extra fine layer of the same photos close to the camera
float closeUp = 1.0 - smoothstep( 14.0, 60.0, vDist );
if ( closeUp > 0.0 ) {
  float k = 1.0 / ( sG1 * 0.23 );
  col *= mix( 1.0, clamp( dot( textureGrad( tG1, wp * k, gx * k, gy * k ).rgb * cG1 / aG1, vec3( 0.333 ) ), 0.45, 1.6 ), closeUp * 0.55 );
}
#endif
vec3 nn = normalize( vWN );
float slope = 1.0 - nn.y;
float rw = smoothstep( uRockSlope.x, uRockSlope.y, slope + ( nz2.r - 0.5 ) * 0.2 );
float hx = dFdx( vH ), hy = dFdy( vH );
if ( rw > 0.004 ) { // the rock photo is only looked up where there is rock
  vec3 an = abs( nn ); an = an * an; an = an * an; an /= ( an.x + an.y + an.z );
  float k = 1.0 / sRock;
  vec3 rx = textureGrad( tRock, vec2( wp.y, vH ) * k, vec2( gx.y, hx ) * k, vec2( gy.y, hy ) * k ).rgb;
  vec3 rz = textureGrad( tRock, vec2( wp.x, vH ) * k, vec2( gx.x, hx ) * k, vec2( gy.x, hy ) * k ).rgb;
  vec3 ry = textureGrad( tRock, wp * k, gx * k, gy * k ).rgb;
  col = mix( col, soft( rx * an.x + ry * an.y + rz * an.z ) * cRock, rw );
}
#ifdef BEACH
{ // sand along the water's edge, a little higher where the ground is flat
  float bh = uLava + uBeach * ( 0.6 + 0.6 * nz2.g ) * ( 0.4 + 0.6 * smoothstep( 0.25, 0.0, slope ) );
  float bw = smoothstep( bh, bh - 1.2, vH ) * ( 1.0 - rw * 0.7 );
  if ( bw > 0.004 ) col = mix( col, soft( texture2D( tBeach, wp / sBeach ).rgb ) * cBeach, bw );
}
#endif
col *= mix( 1.0, 0.9, vAux.x );
#ifndef LOOK_LITE
float relief = dot( col, vec3( 0.333 ) ) * mix( 0.55, 1.5, rw ) * ( 1.0 - smoothstep( 60.0, 420.0, vDist ) );
#endif
#ifdef FOREST_FAR
float farF = smoothstep( 260.0, 640.0, vDist ) * smoothstep( 0.25, 0.65, vAux.y ) * ( 1.0 - rw );
col = mix( col, cFar * ( 0.7 + 0.6 * nz2.r ), farF );
#endif
diffuseColor.rgb *= col;`)
      .replace(...WET('0.3 * smoothstep( 0.8, 1.0, vWN.y )'))
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
#ifndef LOOK_LITE
{ // bumps from the photo's own light and dark
  vec3 sx = dFdx( -vViewPosition ), sy = dFdy( -vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx );
  float det = dot( sx, r1 ), dhx = clamp( dFdx( relief ), -0.2, 0.2 ), dhy = clamp( dFdy( relief ), -0.2, 0.2 );
  vec3 g = sign( det ) * ( dhx * r1 + dhy * r2 );
  normal = normalize( abs( det ) * normal - g * 0.5 );
}
#endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef LAVA_GLOW
totalEmissiveRadiance += vec3( 1.0, 0.32, 0.06 ) * pow( smoothstep( uLava + 9.0, uLava + 0.5, vH ), 2.0 ) * 1.4;
#endif`);
  }, 'terrain-' + defs.join());
  return m;
}

const ROAD_HALF_W = 9.2; // ROAD_HALF + SHOULDER (road.js)
export function makeRoadMaterial(planet, T, inner) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  const glow = planet.roadGlow;
  const uniforms = {
    tRoad: { value: T.road }, tNoise: { value: T.perlin },
    aRoad: { value: hex(planet.tint.road) }, cRoad: { value: gainTo(planet.tex.road, planet.tint.road) }, sRoad: { value: planet.scale.road },
    cGlow: { value: hex(glow || '#000000').multiplyScalar(1.6) }, uGlow: { value: glow ? 1 : 0 },
    uInner: { value: inner }, cStud: { value: hex(planet.marker).multiplyScalar(1.4) }, uNight: LOOK.uNight,
  };
  m.userData.uniforms = uniforms;
  patch(m, (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 ruv; varying vec3 vRuv;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvRuv = ruv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D tRoad; uniform sampler2D tNoise; uniform vec3 cRoad; uniform float sRoad; uniform vec3 cGlow; uniform float uGlow; uniform float uInner;
uniform vec3 cStud; uniform float uNight; uniform float uTime;
varying vec3 vRuv; uniform vec3 aRoad;
${SOFT}`)
      .replace('#include <map_fragment>', `
float edge = abs( vRuv.x - 0.5 ) * 2.0;
vec2 rp = vRuv.zy;
vec3 tc = mix( soft( texture2D( tRoad, rp / sRoad ).rgb ) * cRoad, aRoad, 0.45 );
// hover-wash: two worn lanes
float lane = smoothstep( 0.2, 0.0, abs( edge - 0.34 ) );
tc *= 1.0 - lane * 0.12;
float nzv = texture2D( tNoise, rp / 23.0 ).r * 0.6 + texture2D( tNoise, rp / 5.0 ).g * 0.4;
float a = smoothstep( 1.0, uInner - 0.06, edge + ( nzv - 0.5 ) * 0.5 );
tc *= 0.92 + 0.16 * texture2D( tNoise, rp / 61.0 ).b;
diffuseColor.a = a * a * ( 3.0 - 2.0 * a );
diffuseColor.rgb *= tc;`)
      .replace(...WET('0.95'))
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float gl = smoothstep( 0.04, 0.0, abs( edge - uInner * 0.94 ) );
float dash = step( 0.45, fract( vRuv.y / 9.0 ) );
totalEmissiveRadiance += cGlow * gl * uGlow * ( 0.55 + 0.45 * dash );
// repulsor guide studs set into both lane edges, every 6 m; after dusk a slow wave of light runs ahead along them
{
  float w = ${(ROAD_HALF_W).toFixed(2)}; // half width of the ribbon in metres
  vec2 q = vec2( ( fract( vRuv.y / 6.0 ) - 0.5 ) * 6.0, ( edge - uInner * 0.985 ) * w );
  float px = max( fwidth( vRuv.y ), 0.02 );
  float stud = 1.0 - smoothstep( 0.1, 0.1 + px * 1.5, length( q ) );
  float wave = pow( 0.5 + 0.5 * sin( ( vRuv.y - uTime * 26.0 ) / 60.0 * 6.2832 ), 6.0 );
  float far = 1.0 - smoothstep( 6.0, 26.0, px * 60.0 );
  totalEmissiveRadiance += cStud * stud * far * ( 0.25 + 1.4 * uNight * ( 0.35 + 0.65 * wave ) );
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.12 ), stud * 0.6 );
}`);
  }, 'road');
  return m;
}

// lake water / frozen lake / lava sheet that follows the camera
export function makeLiquidMaterial(planet, T) {
  const type = planet.terrain.water;
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    tNormal: { value: null }, tTex: { value: null }, tNoise: { value: null },
    uTime: { value: 0 }, uOff: { value: new THREE.Vector2() },
    cDeep: { value: hex(type === 'water' ? planet.waterCol || '#1f5a66' : '#ffffff') },
    cSky: { value: hex('#ffffff') }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, cSun: { value: hex('#ffffff') },
    uLight: { value: 1 },
  }]);
  lookUniforms(uniforms);
  uniforms.tNormal.value = T.water_normal; uniforms.tNoise.value = T.perlin;
  uniforms.tTex.value = type === 'ice' ? T.ice : type === 'lava' ? T.lava : T.water_normal;
  return new THREE.ShaderMaterial({
    uniforms, fog: true,
    defines: { LAVA_MID: '0.249', LIQ_LAVA: type === 'lava' ? 1 : 0, LIQ_ICE: type === 'ice' ? 1 : 0 },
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
  float n2 = texture2D( tNoise, ( p - flow * 0.7 ) / 61.0 + n1 * 0.2 ).g;
  float n3 = texture2D( tNoise, ( p + flow * 0.4 ) / 1024.0 ).b;
  float crack = dot( t1, vec3( 1.1 ) ) * 0.55 + dot( t2, vec3( 1.1 ) ) * 0.45;
  float cr = ( crack - LAVA_MID ) / LAVA_MID;
  // cooled crust drifts in big plates; the melt shows between them and along the photo's cracks
  float f0 = ( n3 - 0.5 ) * 2.2 + ( n1 - 0.5 ) * 2.6 + ( n2 - 0.5 ) * 1.1;
  float open = 1.0 - smoothstep( 0.0, 0.34, abs( f0 ) ), heat = clamp( open + smoothstep( 0.35, 0.9, f0 ) * 0.75 - cr * 0.22, 0.0, 1.0 );
  float pulse = 0.88 + 0.12 * sin( uTime * 0.5 + n1 * 20.0 );
  col = vec3( 0.085, 0.045, 0.04 ) * clamp( 1.0 + cr * 0.8, 0.35, 2.2 ) * ( 0.5 + uLight );
  col = mix( col, vec3( 0.62, 0.085, 0.012 ), smoothstep( 0.12, 0.5, heat ) );
  col = mix( col, vec3( 1.0, 0.42, 0.08 ) * pulse, smoothstep( 0.45, 0.85, heat ) );
  col = mix( col, vec3( 1.0, 0.78, 0.36 ), smoothstep( 0.86, 1.0, heat ) * 0.7 );
#else
  vec3 n1 = texture2D( tNormal, p / 32.0 + vec2( uTime * 0.012, uTime * 0.008 ) ).rbg * 2.0 - 1.0;
  vec3 n2 = texture2D( tNormal, p / 8.0 - vec2( uTime * 0.017, -uTime * 0.01 ) ).rbg * 2.0 - 1.0;
  #if LIQ_ICE
  vec3 N = normalize( vec3( 0.0, 6.0, 0.0 ) + n1 * 0.4 );
  vec3 ice = texture2D( tTex, p / 32.0 ).rgb;
  float f = pow( 1.0 - max( dot( V, N ), 0.0 ), 4.0 );
  col = mix( ice * vec3( 2.6, 2.2, 3.0 ) * uLight, cSky, 0.12 + f * 0.6 );
  col += cSun * pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 160.0 ) * 1.2;
  #else
  vec3 N = normalize( vec3( 0.0, 3.2, 0.0 ) + n1 + n2 * 0.6 );
  float f = 0.06 + 0.94 * pow( 1.0 - max( dot( V, N ), 0.0 ), 4.0 );
  col = mix( cDeep * uLight, hazeColor( cSky, -V ), f );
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

// Real sky photo (upper half of a Poly Haven "pure sky" panorama); two of them cross-fade.
export function makeSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
    uniforms: {
      tA: { value: null }, tB: { value: null }, uMix: { value: 0 }, yawA: { value: 0 }, yawB: { value: 0 },
      cTintA: { value: new THREE.Color(1, 1, 1) }, cTintB: { value: new THREE.Color(1, 1, 1) }, cFog: { value: new THREE.Color() }, uHaze: { value: 0 },
      uSun: { value: new THREE.Vector3(0, 1, 0) }, cSun: { value: new THREE.Color() }, uRain: { value: 0 }, uFlash: { value: 0 }, tCloud: { value: null }, uT: { value: 0 },
      uHazeSun: LOOK.uHazeSun, uSunFlat: LOOK.uSunFlat,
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
uniform sampler2D tA; uniform sampler2D tB; uniform float uMix; uniform float yawA; uniform float yawB;
uniform vec3 cTintA; uniform vec3 cTintB; uniform vec3 cFog; uniform float uHaze; uniform vec3 uSun; uniform vec3 cSun;
uniform float uRain, uFlash, uT; uniform sampler2D tCloud;
${HAZE_FN}
vec2 eq( vec3 d, float yaw ){
  return vec2( ( atan( d.x, -d.z ) + yaw ) * RECIPROCAL_PI2, clamp( asin( clamp( d.y, 0.0, 1.0 ) ) * RECIPROCAL_PI * 2.0, 0.003, 0.997 ) );
}
void main(){
  vec3 d = normalize( vDir );
  vec3 col = texture2D( tA, eq( d, yawA ) ).rgb * cTintA;
  if ( uMix > 0.001 ) col = mix( col, texture2D( tB, eq( d, yawB ) ).rgb * cTintB, uMix );
  float s = max( dot( d, uSun ), 0.0 );
  col += cSun * ( pow( s, 14.0 ) * 0.10 + pow( s, 160.0 ) * 0.25 + smoothstep( 0.99955, 0.9998, s ) );
  if ( uRain > 0.001 ) { // a soft blanket of cloud closes over the sky photo
    vec2 cp = d.xz / ( d.y + 0.22 );
    float cl = texture2D( tCloud, cp * 0.16 + uT * 0.0011 ).r * 0.6 + texture2D( tCloud, cp * 0.41 - uT * 0.0016 ).g * 0.4;
    col = mix( col, cFog * ( 0.62 + 0.8 * ( cl - 0.25 ) ), uRain * 0.93 );
  }
  col += vec3( 0.55, 0.62, 0.8 ) * uFlash * smoothstep( 0.55, 0.0, d.y ) * 0.35;
  float h = smoothstep( 0.0, 0.075 + uHaze * 0.3, d.y );
  col = mix( clamp( hazeColor( cFog, d ), 0.0, 1.0 ), min( col, 1.0 ), h );
  gl_FragColor = vec4( col, 1.0 );
  #include <colorspace_fragment>
}`,
  });
}

// Moons: NASA moon photo map, tinted per world, washed out by daylight like the real one.
export function makeMoonMaterial(tex, tint) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, toneMapped: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { map: { value: tex }, cTint: { value: hex(tint) }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uDay: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec2 vUv; void main(){ vUv = uv; vN = normalize( mat3( modelMatrix ) * normal ); vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); gl_Position = p; }',
    fragmentShader: `uniform sampler2D map; uniform vec3 cTint; uniform vec3 uSun; uniform float uDay; varying vec3 vN; varying vec2 vUv;
void main(){
  float l = smoothstep( -0.15, 0.7, dot( normalize( vN ), uSun ) );
  vec3 c = pow( texture2D( map, vUv ).rgb, vec3( 0.8 ) ) * cTint * 1.5;
  // by day the moon only adds light to the sky (its dark side is just sky); at night it's solid
  vec3 lit = pow( clamp( c * ( 0.12 + l ), 0.0, 1.0 ), vec3( 0.4545 ) ), day = pow( clamp( c * l * 0.8, 0.0, 1.0 ), vec3( 0.4545 ) ) * smoothstep( 0.0, 0.5, l ) * 0.62;
  gl_FragColor = vec4( mix( lit, day, uDay ), mix( 0.97, max( day.r, max( day.g, day.b ) ), uDay ) );
}`,
  });
}
