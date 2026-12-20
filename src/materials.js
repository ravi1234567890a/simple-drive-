// Custom shading: terrain splatting, lane, liquids and the sky dome.
import * as THREE from 'three';

const hex = (h) => new THREE.Color(h);

export function makeTerrainMaterial(planet, tex) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const t = planet.tex;
  const defs = [];
  if (t.g1Luma) defs.push('G1_LUMA');
  if (t.g2Luma) defs.push('G2_LUMA');
  if (t.rockLuma) defs.push('ROCK_LUMA');
  if (planet.strata) defs.push('STRATA');
  if (planet.snowLine !== undefined) defs.push('SNOW');
  if (planet.forestFar) defs.push('FOREST_FAR');
  if (planet.lavaGlow) defs.push('LAVA_GLOW');
  const uniforms = {
    tG1: { value: tex[t.g1] }, tG2: { value: tex[t.g2] }, tRock: { value: tex[t.rock] }, tNoise: { value: tex.noise },
    cG1: { value: hex(planet.col.g1) }, cG2: { value: hex(planet.col.g2) }, cRock: { value: hex(planet.col.rock) }, cRock2: { value: hex(planet.col.rock2) },
    cSnow: { value: hex(planet.col.snow || '#ffffff') }, cFar: { value: hex(planet.col.far) },
    kG1: { value: tex[t.g1].userData.gain || 1 }, kG2: { value: tex[t.g2].userData.gain || 1 }, kRock: { value: tex[t.rock].userData.gain || 1 },
    sG1: { value: planet.scale.g1 }, sG2: { value: planet.scale.g2 }, sRock: { value: planet.scale.rock },
    uSnowLine: { value: planet.snowLine || 0 }, uLava: { value: planet.terrain.level || 0 },
    uRockSlope: { value: new THREE.Vector2(planet.rockSlope[0], planet.rockSlope[1]) },
    uG2Mix: { value: new THREE.Vector2(...(planet.g2Mix || [0.45, 0.62])) },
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
uniform vec3 cG1; uniform vec3 cG2; uniform vec3 cRock; uniform vec3 cRock2; uniform vec3 cSnow; uniform vec3 cFar;
uniform float sG1; uniform float sG2; uniform float sRock; uniform float kG1; uniform float kG2; uniform float kRock; uniform float uSnowLine; uniform float uLava; uniform vec2 uRockSlope; uniform vec2 uG2Mix;
varying vec2 vWuv; varying vec2 vAux; varying vec3 vWN; varying float vH; varying float vDist;
vec3 lumaT(vec3 c){ return vec3( dot( c, vec3(0.299, 0.587, 0.114) ) ); }`)
      .replace('#include <map_fragment>', `
vec2 wp = vWuv;
vec4 nz = texture2D( tNoise, wp / 512.0 );
vec4 nz2 = texture2D( tNoise, wp / 61.0 );
vec3 a1 = texture2D( tG1, wp / sG1 ).rgb;
vec3 a2 = texture2D( tG1, wp / ( sG1 * 4.3 ) + vec2( 0.31, 0.17 ) ).rgb;
vec3 g1 = mix( a1, a2, 0.3 + 0.35 * nz.g );
#ifdef G1_LUMA
g1 = lumaT( g1 );
#endif
g1 *= kG1 * 2.0;
#ifdef G1_LUMA
g1 = mix( vec3( 1.0 ), g1, 0.7 );
#endif
g1 *= cG1 * ( 0.84 + 0.32 * nz.b );
vec3 g2 = texture2D( tG2, wp / sG2 ).rgb;
#ifdef G2_LUMA
g2 = lumaT( g2 );
#endif
g2 *= kG2 * 2.0;
#ifdef G2_LUMA
g2 = mix( vec3( 1.0 ), g2, 0.7 );
#endif
g2 *= cG2 * ( 0.9 + 0.2 * nz2.b );
float gm = smoothstep( uG2Mix.x, uG2Mix.y, nz.r + ( nz2.g - 0.5 ) * 0.3 );
vec3 col = mix( g1, g2, gm );
vec3 nn = normalize( vWN );
vec3 an = abs( nn ); an = an * an; an = an * an; an /= ( an.x + an.y + an.z );
vec3 rx = texture2D( tRock, vec2( wp.y, vH ) / sRock ).rgb;
vec3 rz = texture2D( tRock, vec2( wp.x, vH ) / sRock ).rgb;
vec3 ry = texture2D( tRock, wp / sRock ).rgb;
vec3 rk = rx * an.x + ry * an.y + rz * an.z;
#ifdef ROCK_LUMA
rk = lumaT( rk );
#endif
rk *= kRock * 2.0;
#ifdef ROCK_LUMA
rk = mix( vec3( 1.0 ), rk, 0.8 );
#endif
#ifdef STRATA
float band = sin( vH * 0.42 + nz.r * 5.0 ) * 0.5 + 0.5;
float band2 = sin( vH * 1.9 + nz2.r * 2.0 ) * 0.5 + 0.5;
rk *= mix( cRock, cRock2, band ) * ( 0.82 + 0.28 * band2 );
#else
rk *= mix( cRock, cRock2, nz2.b );
#endif
float slope = 1.0 - nn.y;
float rw = smoothstep( uRockSlope.x, uRockSlope.y, slope + ( nz2.r - 0.5 ) * 0.2 );
col = mix( col, rk, rw );
#ifdef SNOW
float sn = smoothstep( uSnowLine, uSnowLine + 30.0, vH + ( nz.g - 0.5 ) * 50.0 ) * smoothstep( 0.75, 0.4, slope );
col = mix( col, cSnow * ( 0.92 + 0.12 * nz2.g ), sn );
#endif
col *= mix( 1.0, 0.8, vAux.x );
#ifdef FOREST_FAR
float farF = smoothstep( 300.0, 700.0, vDist ) * smoothstep( 0.2, 0.6, vAux.y ) * ( 1.0 - rw );
col = mix( col, cFar * ( 0.65 + 0.6 * nz2.r ), farF );
#endif
diffuseColor.rgb *= col;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef LAVA_GLOW
totalEmissiveRadiance += vec3( 1.0, 0.32, 0.06 ) * pow( smoothstep( uLava + 9.0, uLava + 0.5, vH ), 2.0 ) * 1.6;
#endif`);
  };
  m.customProgramCacheKey = () => 'terrain-' + planet.id;
  return m;
}

export function makeRoadMaterial(planet, tex) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  const glow = planet.roadGlow;
  const uniforms = {
    tRoad: { value: tex[planet.tex.road] }, tNoise: { value: tex.noise },
    cRoad: { value: hex(planet.col.road) }, sRoad: { value: planet.scale.road }, kRoad: { value: tex[planet.tex.road].userData.gain || 1 },
    cGlow: { value: hex(glow || '#000000').multiplyScalar(2.0) }, uGlow: { value: glow ? 1 : 0 },
    uInner: { value: 0.66 },
  };
  m.userData.uniforms = uniforms;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 ruv; varying vec3 vRuv;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvRuv = ruv;');
    s.fragmentShader = (planet.tex.roadLuma ? '#define ROAD_LUMA\n' : '') + s.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D tRoad; uniform sampler2D tNoise; uniform vec3 cRoad; uniform float sRoad; uniform float kRoad; uniform vec3 cGlow; uniform float uGlow; uniform float uInner;
varying vec3 vRuv;`)
      .replace('#include <map_fragment>', `
float edge = abs( vRuv.x - 0.5 ) * 2.0;
vec2 rp = vRuv.zy;
vec3 tc = texture2D( tRoad, rp / sRoad ).rgb;
#ifdef ROAD_LUMA
tc = vec3( dot( tc, vec3( 0.299, 0.587, 0.114 ) ) );
#endif
tc *= kRoad * 2.0;
#ifdef ROAD_LUMA
tc = mix( vec3( 1.0 ), tc, 0.65 );
#endif
tc *= cRoad;
float groove = smoothstep( 0.1, 0.0, abs( edge - 0.36 ) ) * 0.16 + smoothstep( 0.05, 0.0, edge ) * 0.05;
tc *= 1.0 - groove;
float a = smoothstep( 1.0, uInner, edge );
float nzv = texture2D( tNoise, rp / 7.0 ).r;
if ( a < nzv * 0.85 + 0.08 ) discard;
diffuseColor.rgb *= tc;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float gl = smoothstep( 0.045, 0.0, abs( edge - uInner * 0.93 ) );
float dash = step( 0.45, fract( vRuv.y / 9.0 ) );
totalEmissiveRadiance += cGlow * gl * uGlow * ( 0.55 + 0.45 * dash );`);
  };
  m.customProgramCacheKey = () => 'road-' + planet.id;
  return m;
}

// liquid / ice plane that follows the camera
export function makeLiquidMaterial(planet, tex) {
  const type = planet.terrain.water;
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    tNormal: { value: null }, tIce: { value: null }, tNoise: { value: null },
    uTime: { value: 0 }, uOff: { value: new THREE.Vector2() },
    cDeep: { value: hex(type === 'lava' ? '#ff4a0a' : type === 'ice' ? '#9cc8e6' : '#1d3f4a') },
    cShallow: { value: hex(type === 'lava' ? '#ffd27a' : type === 'ice' ? '#e6f4ff' : '#3f7a78') },
    cSky: { value: hex('#ffffff') }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, cSun: { value: hex('#ffffff') },
    uLight: { value: 1 },
  }]);
  uniforms.tNormal.value = tex.water_normal; uniforms.tIce.value = tex.ice; uniforms.tNoise.value = tex.noise;
  const mat = new THREE.ShaderMaterial({
    uniforms, fog: true,
    defines: { LIQ_WATER: type === 'water' ? 1 : 0, LIQ_LAVA: type === 'lava' ? 1 : 0, LIQ_ICE: type === 'ice' ? 1 : 0 },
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
uniform sampler2D tNormal; uniform sampler2D tIce; uniform sampler2D tNoise;
uniform float uTime; uniform vec3 cDeep; uniform vec3 cShallow; uniform vec3 cSky; uniform vec3 uSunDir; uniform vec3 cSun; uniform float uLight;
varying vec3 vW; varying vec2 vP;
void main(){
  vec3 V = normalize( cameraPosition - vW );
  vec3 col;
#if LIQ_LAVA
  vec2 p = vP;
  float n1 = texture2D( tNoise, p / 180.0 + vec2( uTime * 0.004, uTime * 0.002 ) ).r;
  float n2 = texture2D( tNoise, p / 47.0 - vec2( uTime * 0.01, -uTime * 0.006 ) + n1 * 0.4 ).g;
  float n3 = texture2D( tNoise, p / 13.0 + vec2( n2 * 0.7, uTime * 0.02 ) ).b;
  float h = n1 * 0.45 + n2 * 0.4 + n3 * 0.25;
  float crust = smoothstep( 0.52, 0.62, h );
  col = mix( cShallow * 2.4, cDeep * 1.4, smoothstep( 0.3, 0.55, h ) );
  col = mix( col, vec3( 0.06, 0.03, 0.025 ), crust * 0.92 );
#else
  vec2 p = vP;
  vec3 n1 = texture2D( tNormal, p / 37.0 + vec2( uTime * 0.012, uTime * 0.008 ) ).rbg * 2.0 - 1.0;
  vec3 n2 = texture2D( tNormal, p / 11.0 - vec2( uTime * 0.017, -uTime * 0.01 ) ).rbg * 2.0 - 1.0;
  #if LIQ_ICE
  vec3 N = normalize( vec3( 0.0, 6.0, 0.0 ) + n1 * 0.4 );
  vec3 ice = texture2D( tIce, p / 26.0 ).rgb;
  float f = pow( 1.0 - max( dot( V, N ), 0.0 ), 4.0 );
  col = mix( ice * cShallow * uLight, cSky, f * 0.6 );
  float sp = pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 160.0 );
  col += cSun * sp * 1.4;
  #else
  vec3 N = normalize( vec3( 0.0, 3.2, 0.0 ) + n1 + n2 * 0.6 );
  float f = 0.04 + 0.96 * pow( 1.0 - max( dot( V, N ), 0.0 ), 5.0 );
  col = mix( mix( cDeep, cShallow, 0.35 ) * uLight, cSky, f );
  float sp = pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 220.0 );
  col += cSun * sp * 3.0;
  #endif
#endif
  gl_FragColor = vec4( col, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  });
  return mat;
}

export function makeSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: {
      cZen: { value: new THREE.Color() }, cHor: { value: new THREE.Color() }, cGnd: { value: new THREE.Color() },
      s0Dir: { value: new THREE.Vector3(0, 1, 0) }, s0Col: { value: new THREE.Color() }, s0Size: { value: 0.02 },
      s1Dir: { value: new THREE.Vector3(0, 1, 0) }, s1Col: { value: new THREE.Color() }, s1Size: { value: 0 },
      b0Dir: { value: new THREE.Vector3(0, 1, 0) }, b0A: { value: new THREE.Color() }, b0B: { value: new THREE.Color() }, b0Size: { value: 0 }, b0Type: { value: 0 }, b0Ring: { value: 0 },
      b1Dir: { value: new THREE.Vector3(0, 1, 0) }, b1A: { value: new THREE.Color() }, b1B: { value: new THREE.Color() }, b1Size: { value: 0 }, b1Type: { value: 0 },
      uNight: { value: 0 }, uAurora: { value: 0 }, uTime: { value: 0 }, uHaze: { value: 0 }, cHaze: { value: new THREE.Color() },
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
uniform vec3 cZen; uniform vec3 cHor; uniform vec3 cGnd;
uniform vec3 s0Dir; uniform vec3 s0Col; uniform float s0Size;
uniform vec3 s1Dir; uniform vec3 s1Col; uniform float s1Size;
uniform vec3 b0Dir; uniform vec3 b0A; uniform vec3 b0B; uniform float b0Size; uniform float b0Type; uniform float b0Ring;
uniform vec3 b1Dir; uniform vec3 b1A; uniform vec3 b1B; uniform float b1Size; uniform float b1Type;
uniform float uNight; uniform float uAurora; uniform float uTime; uniform float uHaze; uniform vec3 cHaze;
float h21( vec2 p ){ p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), f.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), f.x ), f.y ); }
vec3 body( vec3 d, vec3 bd, vec3 ca, vec3 cb, float size, float type, float ring, vec3 sun, inout float cover ){
  float c = dot( d, bd );
  float ang = acos( clamp( c, -1.0, 1.0 ) );
  vec3 res = vec3( 0.0 );
  vec3 up = abs( bd.y ) > 0.99 ? vec3( 1, 0, 0 ) : vec3( 0, 1, 0 );
  vec3 bx = normalize( cross( up, bd ) ), by = cross( bd, bx );
  vec2 q = vec2( dot( d, bx ), dot( d, by ) ) / sin( size );
  if ( ring > 0.5 ) {
    vec2 rq = vec2( q.x, q.y * 3.2 + q.x * 0.5 );
    float rr = length( rq );
    float band = smoothstep( 1.35, 1.4, rr ) * smoothstep( 2.25, 2.15, rr ) * ( 0.6 + 0.4 * sin( rr * 40.0 ) );
    float behind = step( 0.0, rq.y ) * step( length( q ), 1.0 );
    if ( ang < size * 2.5 ) { res += mix( ca, cb, 0.4 ) * band * 0.85 * ( 1.0 - behind ); cover = max( cover, band * 0.85 * ( 1.0 - behind ) ); }
  }
  if ( ang < size ) {
    float r2 = dot( q, q );
    float lit = 0.32 + 0.68 * clamp( dot( normalize( q.x * bx + q.y * by - sqrt( max( 0.0, 1.0 - r2 ) ) * bd ), normalize( sun + vec3( 0.0, 0.6, 0.0 ) - bd * 0.5 ) ), 0.0, 1.0 );
    vec3 sc;
    if ( type < 0.5 ) { float cr = vn( q * 5.0 ) * 0.6 + vn( q * 13.0 ) * 0.4; sc = mix( cb, ca, smoothstep( 0.35, 0.7, cr ) ); }
    else { float bands = sin( q.y * 14.0 + vn( q * 3.0 ) * 3.0 ) * 0.5 + 0.5; sc = mix( ca, cb, bands * 0.8 + vn( q * 8.0 ) * 0.2 ); }
    float edge = smoothstep( 1.0, 0.96, sqrt( r2 ) );
    res = mix( res, sc * lit, edge );
    cover = max( cover, edge );
  }
  return res;
}
void main(){
  vec3 d = normalize( vDir );
  float y = d.y;
  vec3 col = mix( cHor, cZen, 1.0 - exp( -max( y, 0.0 ) * 5.5 ) );
  col = mix( col, cGnd, smoothstep( 0.0, -0.25, y ) );
  // haze band
  col = mix( col, cHaze, uHaze * smoothstep( 0.35, 0.0, abs( y ) ) );
  // stars
  if ( uNight > 0.01 && y > -0.05 ) {
    vec3 ad = abs( d ); vec2 suv; float face;
    if ( ad.x > ad.y && ad.x > ad.z ) { suv = d.yz / ad.x; face = sign( d.x ); }
    else if ( ad.y > ad.z ) { suv = d.xz / ad.y; face = 2.0 * sign( d.y ); }
    else { suv = d.xy / ad.z; face = 3.0 * sign( d.z ); }
    vec2 g = suv * 230.0 + face * 17.0;
    vec2 cell = floor( g ); vec2 fc = fract( g ) - 0.5;
    float st = h21( cell );
    float tw = 0.6 + 0.4 * sin( uTime * 3.0 + st * 60.0 );
    float star = step( 0.993, st ) * smoothstep( 0.4, 0.0, length( fc ) ) * tw * ( 0.5 + 2.0 * fract( st * 91.0 ) );
    col += vec3( 0.9, 0.95, 1.0 ) * star * uNight * smoothstep( -0.05, 0.2, y );
    // milky band
    float mw = exp( -pow( dot( d, normalize( vec3( 0.3, 0.6, 0.74 ) ) ), 2.0 ) * 18.0 );
    col += vec3( 0.35, 0.33, 0.45 ) * mw * vn( d.xz * 30.0 + d.y * 9.0 ) * 0.25 * uNight;
  }
  // aurora
  if ( uAurora > 0.01 && y > 0.0 ) {
    vec2 ap = d.xz / ( y + 0.25 );
    float a1 = sin( ap.x * 2.2 + uTime * 0.15 + vn( ap * 1.5 + uTime * 0.05 ) * 4.0 );
    float curtain = smoothstep( 0.6, 1.0, a1 ) * smoothstep( 0.05, 0.3, y ) * smoothstep( 0.9, 0.4, y );
    col += mix( vec3( 0.1, 1.0, 0.55 ), vec3( 0.5, 0.2, 1.0 ), smoothstep( 0.2, 0.7, y ) ) * curtain * uAurora * 0.7;
  }
  float cover = 0.0;
  vec3 bodies = vec3( 0.0 );
  if ( b1Size > 0.0 ) { float cv = 0.0; vec3 b = body( d, b1Dir, b1A, b1B, b1Size, b1Type, 0.0, s0Dir, cv ); bodies = mix( bodies, b, cv ); cover = max( cover, cv ); }
  if ( b0Size > 0.0 ) { float cv = 0.0; vec3 b = body( d, b0Dir, b0A, b0B, b0Size, b0Type, b0Ring, s0Dir, cv ); bodies = mix( bodies, b, cv ); cover = max( cover, cv ); }
  float atm = mix( 0.55, 0.15, uNight );
  col = mix( col, bodies + col * atm, cover * smoothstep( -0.02, 0.06, y ) );
  // suns
  float c0 = dot( d, s0Dir );
  col += s0Col * ( smoothstep( cos( s0Size ), cos( s0Size * 0.85 ), c0 ) * 8.0 + pow( max( c0, 0.0 ), 900.0 ) * 1.2 + pow( max( c0, 0.0 ), 12.0 ) * 0.22 );
  if ( s1Size > 0.0 ) {
    float c1 = dot( d, s1Dir );
    col += s1Col * ( smoothstep( cos( s1Size ), cos( s1Size * 0.85 ), c1 ) * 6.0 + pow( max( c1, 0.0 ), 600.0 ) * 0.8 );
  }
  gl_FragColor = vec4( col, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
}
