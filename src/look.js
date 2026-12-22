// One place for the "look": sun-tinted aerial haze, gentle filmic grade, wind sway.
import * as THREE from 'three';

export const LOOK = {
  lite: false, // Low graphics: no drifting mist, cloud shadows or surface relief
  uHazeSun: { value: new THREE.Color(1, 0.9, 0.8) }, uSunFlat: { value: new THREE.Vector2(0, -1) },
  uTime: { value: 0 }, uDetail: { value: 200 },
  lkNoise: { value: null }, uMist: { value: new THREE.Vector3(0, 0, 0.07) }, // x: base height, y: thickness, z: 1 / layer height
  uWet: { value: 0 }, uZen: { value: new THREE.Color(0.4, 0.5, 0.7) }, // rain: how wet the ground is, and the sky it mirrors
  uNight: { value: 0 }, // 0 by day, 1 when every lamp and window is lit
  uCloud: { value: 0.4 }, uHeadPos: { value: new THREE.Vector3() }, uHeadDir: { value: new THREE.Vector3(0, 0, -1) }, uHeadI: { value: 0 },
};

// highlights roll off softly, shadows stay open, colours get a little richer
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  /vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,
  `vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    color = mix( color, 1.0 - 0.32 * exp( -( color - 0.68 ) / 0.32 ), step( 0.68, color ) );
    float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
    color = mix( vec3( l ), color, 1.14 );
    return clamp( color, 0.0, 1.0 );
  }`);

// haze colour depends on where you look: bright and warm toward the sun, cooler away from it
export const HAZE_FN = `
uniform vec3 uHazeSun; uniform vec2 uSunFlat;
vec3 hazeColor( vec3 base, vec3 d ){
  float s = dot( normalize( d.xz + 1e-5 ), uSunFlat ) * 0.5 + 0.5;
  return mix( base, uHazeSun, pow( s, 5.0 ) * 0.9 );
}`;
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogDir;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogDir = mvPosition.xyz * mat3( viewMatrix );\n#endif';
THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogDir; uniform float fogNear; uniform float fogFar;
${HAZE_FN}
uniform sampler2D lkNoise; uniform vec3 uMist; uniform float uLkTime; uniform float uCloud; uniform vec3 uHeadPos; uniform vec3 uHeadDir; uniform float uHeadI; uniform float uWet; uniform vec3 uZen;
// how much ground mist lies between the camera and this point (exponential layer, thinner higher up)
float mistDepth( float vFogDepth ){
  float a = exp( -clamp( ( cameraPosition.y - uMist.x ) * uMist.z, -1.0, 12.0 ) ), t = clamp( vFogDir.y * uMist.z, -4.0, 12.0 );
  float layer = abs( t ) < 0.02 ? 1.0 : ( 1.0 - exp( -t ) ) / t;
  vec2 w = cameraPosition.xz + vFogDir.xz;
#ifdef LOOK_LITE
  float n = 0.5;
#else
  float n = texture2D( lkNoise, ( w + uLkTime * vec2( 5.0, 2.0 ) ) / 400.0 ).r;
#endif
  return uMist.y * a * layer * vFogDepth * smoothstep( 15.0, 140.0, vFogDepth ) * ( 0.25 + 1.5 * smoothstep( 0.3, 0.7, n ) );
}
// wet ground: darker, with a rippling mirror of the sky that shows at low angles (k: how smooth the surface is)
vec3 wetSheen( float k, out float dark ){
  vec2 w = cameraPosition.xz + vFogDir.xz; float d = length( vFogDir ); vec3 v = -vFogDir / max( d, 0.01 );
#ifdef LOOK_LITE
  float pud = 0.5; vec3 n = vec3( 0.0, 1.0, 0.0 );
#else
  float pud = smoothstep( 0.44, 0.58, texture2D( lkNoise, w / 34.0 ).r );
  vec2 r = texture2D( lkNoise, w / 3.1 + uLkTime * vec2( 0.11, 0.07 ) ).rg - texture2D( lkNoise, w / 2.3 - uLkTime * vec2( 0.08, 0.12 ) ).gb;
  vec3 n = normalize( vec3( r.x * 0.22, 1.0, r.y * 0.22 ) );
#endif
  float a = uWet * k * mix( 0.4, 1.0, pud ); dark = 1.0 - 0.42 * uWet * mix( 0.7, 1.0, pud );
  vec3 m = reflect( -v, n ); float f = 0.05 + 0.95 * pow( 1.0 - max( dot( v, n ), 0.0 ), 3.2 );
  vec3 sky = mix( hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, m ), uZen, sqrt( clamp( m.y, 0.0, 1.0 ) ) );
  return sky * f * a;
}
// slow cloud shadows on the sunlight
float cloudLight(){ return 1.0 - uCloud * smoothstep( 0.46, 0.66, texture2D( lkNoise, ( cameraPosition.xz + vFogDir.xz + uLkTime * vec2( 11.0, 5.0 ) ) / 1700.0 ).b ); }
vec3 headLight(){
  if ( uHeadI < 0.01 ) return vec3( 0.0 );
  vec3 h = cameraPosition + vFogDir - uHeadPos; float d = length( h );
  return vec3( 1.0, 0.86, 0.66 ) * uHeadI * pow( smoothstep( 0.62, 1.0, dot( h / d, uHeadDir ) ), 2.0 ) * exp( -d / 34.0 ) * smoothstep( 0.5, 5.0, d );
}
#endif`;
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float fogD = length( vFogDir ); // per pixel: lakes are one huge quad, so this can't be interpolated
  float fogT = clamp( ( fogD - fogNear ) / ( fogFar - fogNear ), 0.0, 1.0 );
  float fogFactor = 1.0 - exp( -3.2 * fogT * fogT - 0.9 * fogT );
  fogFactor = max( fogFactor, smoothstep( 0.86, 1.0, fogT ) );
  fogFactor = 1.0 - ( 1.0 - fogFactor ) * exp( -mistDepth( fogD ) );
  vec3 hz = hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, vFogDir );
  hz = clamp( hz, 0.0, 1.0 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, sRGBTransferOETF( vec4( hz, 1.0 ) ).rgb, fogFactor );
#endif`;

export function lookUniforms(u) {
  for (const k of ['uHazeSun', 'uSunFlat', 'lkNoise', 'uMist', 'uCloud', 'uHeadPos', 'uHeadDir', 'uHeadI', 'uWet', 'uZen']) u[k] = LOOK[k];
  u.uLkTime = LOOK.uTime;
}

// added to ground materials
export const WET = (k) => ['#include <aomap_fragment>', `#include <aomap_fragment>
if ( uWet > 0.01 ) { float wd; vec3 ws = wetSheen( ${k}, wd ); reflectedLight.directDiffuse *= wd; reflectedLight.indirectDiffuse *= wd; totalEmissiveRadiance += ws; }`];

export function patch(mat, extra, key) {
  mat.onBeforeCompile = (s) => {
    lookUniforms(s.uniforms); s.uniforms.uTime = LOOK.uTime; s.uniforms.uDetail = LOOK.uDetail;
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#ifdef USE_FOG
#ifndef LOOK_LITE
reflectedLight.directDiffuse *= cloudLight();
#endif
reflectedLight.directDiffuse += diffuseColor.rgb * headLight();
#endif`);
    if (extra) extra(s);
    if (LOOK.lite) s.fragmentShader = '#define LOOK_LITE\n' + s.fragmentShader;
  };
  mat.customProgramCacheKey = () => (LOOK.lite ? 'lite-' : 'look-') + (key || 'plain');
  return mat;
}
