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
  render(camera, sunDir, color, day, haze) {
    const r = this.r; r.getDrawingBufferSize(this.size);
    if (this.size.x !== this.w || this.size.y !== this.h) this._resize(this.size.x, this.size.y);
    const v = this.v.copy(sunDir).transformDirection(camera.matrixWorldInverse), front = -v.z;
    v.copy(sunDir).multiplyScalar(100).add(camera.position).project(camera);
    this.sun.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5);
    const off = Math.max(Math.abs(v.x), Math.abs(v.y));
    const k = front > 0.05 ? Math.max(0, 1 - Math.max(0, off - 0.9) / 0.8) * day : 0;
    if (k === 0) this.sun.set(-9, -9);
    this.mOut.uniforms.cRay.value.copy(color).multiplyScalar(k * (0.42 + haze * 0.3));
    this.mOut.uniforms.glow.value = 0.34 + (1 - day) * 0.35;
    const ac = r.autoClear; r.autoClear = false;
    r.copyFramebufferToTexture(this.copy);
    this._pass(this.mBright, this.copy, this.a);
    this.mBlur.uniforms.dir.value.set(1, 0); this.mBlur.uniforms.reach.value = 0.85; this._pass(this.mBlur, this.a.texture, this.b);
    this.mBlur.uniforms.dir.value.set(0, 1); this.mBlur.uniforms.reach.value = 0.14; this._pass(this.mBlur, this.b.texture, this.a);
    this._pass(this.mOut, this.a.texture, null);
    r.autoClear = ac;
  }
}
