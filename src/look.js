// One place for the "look": sun-tinted aerial haze, gentle filmic grade, wind sway.
import * as THREE from 'three';

export const LOOK = {
  uHazeSun: { value: new THREE.Color(1, 0.9, 0.8) }, uSunFlat: { value: new THREE.Vector2(0, -1) },
  uTime: { value: 0 }, uDetail: { value: 200 },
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
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFogDepth; varying vec3 vFogDir;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogDepth = length( mvPosition.xyz ); vFogDir = mvPosition.xyz * mat3( viewMatrix );\n#endif';
THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogDir; uniform float fogNear; uniform float fogFar;
${HAZE_FN}
#endif`;
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float fogT = clamp( ( vFogDepth - fogNear ) / ( fogFar - fogNear ), 0.0, 1.0 );
  float fogFactor = 1.0 - exp( -3.2 * fogT * fogT - 0.9 * fogT );
  fogFactor = max( fogFactor, smoothstep( 0.86, 1.0, fogT ) );
  vec3 hz = hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, vFogDir );
  hz = clamp( hz, 0.0, 1.0 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, sRGBTransferOETF( vec4( hz, 1.0 ) ).rgb, fogFactor );
#endif`;

export function patch(mat, extra, key) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uHazeSun = LOOK.uHazeSun; s.uniforms.uSunFlat = LOOK.uSunFlat; s.uniforms.uTime = LOOK.uTime; s.uniforms.uDetail = LOOK.uDetail;
    if (extra) extra(s);
  };
  mat.customProgramCacheKey = () => 'look-' + (key || 'plain');
  return mat;
}
