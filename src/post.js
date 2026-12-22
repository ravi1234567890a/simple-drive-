// Sun shafts and soft glow. The finished frame is copied (keeps anti-aliasing), shrunk to a quarter,
// blurred, and added back on top, so the cost stays small.
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
const mat = (fs, uniforms, extra) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv;\n' + fs, uniforms, depthTest: false, depthWrite: false, fog: false, toneMapped: false, ...extra });

export class Post {
  constructor(renderer) {
    this.r = renderer; this.on = true; this.w = this.h = 0;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.quad);
    this.sun = new THREE.Vector2(); this.v = new THREE.Vector3(); this.size = new THREE.Vector2();
    const px = { value: new THREE.Vector2() }, sun = { value: this.sun }, asp = { value: 1 };
    this.px = px; this.asp = asp;
    // rgb: bright parts, a: bright sky around the sun
    this.mBright = mat(`uniform sampler2D t; uniform vec2 px, sun; uniform float asp;
void main(){
  vec3 c = ( texture2D( t, vUv + px * vec2( -0.25, -0.25 ) ).rgb + texture2D( t, vUv + px * vec2( 0.25, -0.25 ) ).rgb + texture2D( t, vUv + px * vec2( -0.25, 0.25 ) ).rgb + texture2D( t, vUv + px * 0.25 ).rgb ) * 0.25;
  float l = dot( c, vec3( 0.3, 0.59, 0.11 ) ), m = max( c.r, max( c.g, c.b ) );
  float near = 1.0 - smoothstep( 0.0, 0.62, length( ( vUv - sun ) * vec2( asp, 1.0 ) ) );
  gl_FragColor = vec4( c * smoothstep( 0.84, 1.0, l * 0.55 + m * 0.45 ), smoothstep( 0.6, 0.95, l ) * near );
}`, { t: { value: null }, px, sun, asp });
    this.mBlur = mat(`uniform sampler2D t; uniform vec2 px, sun, dir; uniform float reach;
void main(){
  vec3 c = texture2D( t, vUv ).rgb * 0.2;
  for ( int i = 1; i <= 4; i++ ) { vec2 o = dir * px * float( i ) * 1.7; float w = i == 1 ? 0.16 : i == 2 ? 0.12 : i == 3 ? 0.08 : 0.04; c += ( texture2D( t, vUv + o ).rgb + texture2D( t, vUv - o ).rgb ) * w; }
  vec2 s = ( sun - vUv ) * reach / 12.0; float a = 0.0, k = 1.0, n = 0.0;
  for ( int i = 0; i < 12; i++ ) { a += texture2D( t, vUv + s * float( i ) ).a * k; n += k; k *= 0.93; }
  gl_FragColor = vec4( c, a / n );
}`, { t: { value: null }, px, sun, dir: { value: new THREE.Vector2(1, 0) }, reach: { value: 0.8 } });
    this.mOut = mat(`uniform sampler2D t; uniform vec3 cRay; uniform float glow;
void main(){ vec4 c = texture2D( t, vUv ); gl_FragColor = vec4( min( c.rgb * glow + cRay * c.a, 0.9 ), 1.0 ); }`,
    { t: { value: null }, cRay: { value: new THREE.Color() }, glow: { value: 0.4 } },
    { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcColorFactor });
    // rain on the window: drops bend the finished picture behind them
    this.mDrops = mat(`uniform sampler2D t; uniform float asp, time, amt;
vec4 h4( vec2 p ){ vec4 q = fract( vec4( p.xyxy ) * vec4( 0.1031, 0.1030, 0.0973, 0.1099 ) ); q += dot( q, q.wzxy + 33.33 ); return fract( ( q.xxyz + q.yzzw ) * q.zywx ); }
void main(){
  vec2 uv = vUv * vec2( asp, 1.0 ), o = vec2( 0.0 );
  for ( int i = 0; i < 2; i++ ) { // beads that form, sit, and fade
    float s = i == 0 ? 17.0 : 34.0; vec2 g = uv * s + float( i ) * 7.3, id = floor( g ); vec4 r = h4( id ); vec2 q = fract( g ) - 0.5 - ( r.xy - 0.5 ) * 0.5;
    float life = fract( time * ( 0.012 + 0.02 * r.z ) + r.w ), rad = 0.12 + 0.2 * r.z;
    float m = step( r.y, amt * 0.6 ) * ( 1.0 - smoothstep( rad * 0.55, rad, length( q * vec2( 1.0, 0.85 ) ) ) ) * smoothstep( 0.0, 0.05, life ) * ( 1.0 - smoothstep( 0.7, 1.0, life ) ); o += q * m * ( i == 0 ? 1.0 : 0.6 );
  }
  { // a few that slowly run down
    float cx = floor( uv.x * 8.0 ); vec4 r = h4( vec2( cx, 3.0 ) ); float t = time * ( 0.02 + 0.03 * r.x ) + r.y * 9.0, k = floor( t ); vec4 r2 = h4( vec2( cx, k ) );
    float y = 1.1 - fract( t ) * 1.25, x = ( cx + 0.3 + 0.4 * r2.x ) / 8.0 + sin( vUv.y * 24.0 + r2.y * 6.0 ) * 0.004; vec2 q = ( uv - vec2( x, y ) );
    float on = step( r2.z, amt * 0.7 ), m = ( 1.0 - smoothstep( 0.008, 0.017, length( q * vec2( 1.0, 0.7 ) ) ) ) * on; o += q * 26.0 * m;
    float tr = ( 1.0 - smoothstep( 0.002, 0.006, abs( q.x ) ) ) * smoothstep( 0.0, 0.02, q.y ) * ( 1.0 - smoothstep( 0.0, 0.3, q.y ) ) * on; o += vec2( q.x * 30.0, 0.0 ) * tr * 0.5;
  }
  if ( dot( o, o ) < 1e-5 ) discard;
  vec3 c = texture2D( t, clamp( vUv - o * vec2( 0.55 / asp, 0.55 ), 0.0, 1.0 ) ).rgb;
  gl_FragColor = vec4( c * 1.04 + 0.05 * clamp( o.y * 3.0, -0.6, 1.0 ), 1.0 );
}`, { t: { value: null }, asp, time: { value: 0 }, amt: { value: 0 } });
  }
  _resize(w, h) {
    this.w = w; this.h = h;
    if (this.copy) { this.copy.dispose(); this.a.dispose(); this.b.dispose(); }
    this.copy = new THREE.FramebufferTexture(w, h);
    this.copy.minFilter = this.copy.magFilter = THREE.LinearFilter;
    const o = { depthBuffer: false, generateMipmaps: false }, qw = Math.max(1, w >> 2), qh = Math.max(1, h >> 2);
    this.a = new THREE.WebGLRenderTarget(qw, qh, o); this.b = new THREE.WebGLRenderTarget(qw, qh, o);
    this.px.value.set(1 / qw, 1 / qh); this.asp.value = w / h;
  }
  _pass(m, tex, target) { m.uniforms.t.value = tex; this.quad.material = m; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  // sunDir: where the sun is drawn, day: 0 at night
  render(camera, sunDir, color, day, haze, rain = 0, drops = 0, time = 0) {
    const r = this.r; r.getDrawingBufferSize(this.size);
    if (this.size.x !== this.w || this.size.y !== this.h) this._resize(this.size.x, this.size.y);
    const v = this.v.copy(sunDir).transformDirection(camera.matrixWorldInverse), front = -v.z;
    v.copy(sunDir).multiplyScalar(100).add(camera.position).project(camera);
    this.sun.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5);
    const off = Math.max(Math.abs(v.x), Math.abs(v.y));
    const k = front > 0.05 ? Math.max(0, 1 - Math.max(0, off - 0.9) / 0.8) * day : 0;
    if (k === 0) this.sun.set(-9, -9);
    this.mOut.uniforms.cRay.value.copy(color).multiplyScalar(k * (0.42 + haze * 0.3) * (1 - rain));
    this.mOut.uniforms.glow.value = 0.34 + (1 - day) * 0.35;
    const ac = r.autoClear; r.autoClear = false;
    r.copyFramebufferToTexture(this.copy);
    this._pass(this.mBright, this.copy, this.a);
    this.mBlur.uniforms.dir.value.set(1, 0); this.mBlur.uniforms.reach.value = 0.85; this._pass(this.mBlur, this.a.texture, this.b);
    this.mBlur.uniforms.dir.value.set(0, 1); this.mBlur.uniforms.reach.value = 0.14; this._pass(this.mBlur, this.b.texture, this.a);
    this._pass(this.mOut, this.a.texture, null);
    if (drops > 0.02) { this.mDrops.uniforms.time.value = time; this.mDrops.uniforms.amt.value = drops; this._pass(this.mDrops, this.copy, null); }
    r.autoClear = ac;
  }
}
