// Touch driving: a throttle bar under one thumb and a steering slider under the other.
// The throttle stays where you leave it, so a relaxed ride only needs the steering thumb. Pull it to
// the bottom to brake, push it past the top to boost. Touching a control directly moves it to your
// thumb; touching the empty space around it drags it from where it is.
import { clamp } from './noise.js';
import { LANE } from './road.js';

const $ = (id) => document.getElementById(id);
const LOW = 0.24, TOP = 0.86; // bar: brake below LOW, held speed between, boost above TOP

export class TouchPad {
  constructor(S, input, save) {
    this.S = S; this.input = input; this.save = save;
    this.on = false; this.hold = 0; this.f = LOW; this.x = 0; this.wasAuto = false; this.off = null; this._p = {};
    this.thumbs = { thr: null, str: null };
    this._zone('thr', $('tThr'), $('tBar'), (e, r, d) => {
      const f = d.abs ? 1 - (e.clientY - r.top) / r.height : d.f0 - (e.clientY - d.y0) / r.height;
      if (!d.abs && (f < 0 || f > 1)) { d.f0 = clamp(f, 0, 1); d.y0 = e.clientY; } // turning back answers at once
      this.f = clamp(f, 0, 1);
    });
    this._zone('str', $('tStr'), $('tRail'), (e, r, d) => {
      const half = r.width / 2 - 26, x = d.abs ? (e.clientX - r.left - r.width / 2) / half : (e.clientX - d.x0) / half;
      if (!d.abs && Math.abs(x) > 1) d.x0 = e.clientX - Math.sign(x) * half;
      this.x = clamp(x, -1, 1);
    });
    if (matchMedia('(pointer: coarse)').matches) this.use(true);
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.use(true); }, true);
    addEventListener('keydown', (e) => { if (!(e.target && e.target.tagName === 'INPUT') && /^(Key[WASD]|Arrow)/.test(e.code)) this.use(false); }, true);
    addEventListener('blur', () => this.release());
    document.addEventListener('visibilitychange', () => this.release());
    this.layout();
  }
  use(on) { if (on === this.on) return; this.on = on; this.fresh = true; this.release(); document.body.classList.toggle('touch', on); }
  layout() { document.body.classList.toggle('swap', !!this.S.swap); }

  _zone(name, zone, track, move) {
    const end = (e) => { const d = this.thumbs[name]; if (d && d.id === e.pointerId) this._drop(name); };
    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault(); if (this.thumbs[name]) return;
      const r = track.getBoundingClientRect(), m = 14;
      const abs = e.clientX > r.left - m && e.clientX < r.right + m && e.clientY > r.top - m && e.clientY < r.bottom + m;
      const d = this.thumbs[name] = { id: e.pointerId, abs, x0: e.clientX, y0: e.clientY, f0: this.f };
      try { zone.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
      zone.classList.add('held'); move(e, r, d);
    });
    zone.addEventListener('pointermove', (e) => { const d = this.thumbs[name]; if (d && d.id === e.pointerId) move(e, track.getBoundingClientRect(), d); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(t, end);
  }
  _drop(name) {
    this.thumbs[name] = null; $(name === 'thr' ? 'tThr' : 'tStr').classList.remove('held');
    if (name === 'str') this.x = 0; else { this.f = clamp(this.f, LOW, TOP); this.save(); }
  }
  release() { for (const n of ['thr', 'str']) if (this.thumbs[n]) this._drop(n); }

  // before the input is read: turn the two controls into throttle, brake, steering and boost
  update(v, autopilot, riding) {
    const T = this.input.touch, auto = autopilot.on, S = this.S, fwd = v.vel.x * Math.sin(v.yaw) - v.vel.z * Math.cos(v.yaw);
    T.gas = T.brake = T.steer = 0; T.boost = false;
    if (!this.on) { this.wasAuto = auto; return; }
    const at = (h) => LOW + clamp(h, 0, 1) * (TOP - LOW), held = !!this.thumbs.thr;
    if (!held && (this.fresh || (this.wasAuto && !auto))) this.f = at(v.speed / v.spec.vmax); // carry on at the speed you have
    if (auto && !held) this.f = at(S.cruise);
    this.fresh = false; this.wasAuto = auto;
    this.hold = clamp((this.f - LOW) / (TOP - LOW), 0, 1);
    if (!riding) return;
    T.steer = clamp(Math.sign(this.x) * Math.pow(Math.abs(this.x), 1.5) * S.touchSteer, -1, 1);
    const thumb = this.thumbs.thr;
    if (held && this.f < LOW) { // braking comes to a stop; press again from standstill to back up
      if (thumb.moving === undefined) thumb.moving = fwd > 1;
      if (!thumb.moving || fwd > 0.6) T.brake = clamp(0.35 + ((LOW - this.f) / LOW) * 0.8, 0, 1);
    }
    else if (auto) { if (held) S.cruise = clamp(this.hold, 0.3, 1); }
    else if (held && this.f > TOP + 0.02) { T.gas = 1; T.boost = true; }
    else if (this.hold > 0.97) T.gas = 1;
    else { // hold the chosen speed, easing off gently when it is lowered
      const want = this.hold * v.spec.vmax, d = want - fwd;
      if (want > 1 && d > 0) T.gas = clamp(0.25 + d * 0.22, 0, 1); else if (d < -3) T.brake = clamp(-d * 0.03, 0, 0.25);
    }
  }

  // lane help: while the steering thumb rests, bend with the lane and keep your place across it
  assist(v, road) {
    const inp = this.input, s = Math.abs(inp.steer);
    if (!this.on || this.S.laneHelp === false || v.speed < 4 || inp.brake > 0.3) { this.off = null; return; }
    const q = road.pointAt(v.roadIdx, this._p), now = (v.pos.x - q.x) * Math.cos(q.h) + (v.pos.z - q.z) * Math.sin(q.h);
    if (Math.abs(now) > LANE * 3) { this.off = null; return; } // off exploring: leave it alone
    if (s > 0.04 || this.off === null) this.off = clamp(now, -LANE * 1.3, LANE * 1.3);
    const p = road.pointAt(v.roadIdx + (12 + v.speed * 0.7) / 4, this._p);
    const want = Math.atan2(p.x + Math.cos(p.h) * this.off - v.pos.x, -(p.z + Math.sin(p.h) * this.off - v.pos.z));
    const d = Math.atan2(Math.sin(want - v.yaw), Math.cos(want - v.yaw));
    if (Math.abs(d) > 1) return;
    inp.steer = clamp(inp.steer + clamp(d * 2 - v.yawRate * 0.3, -0.6, 0.6) * Math.max(0, 1 - s * 2.5), -1, 1);
  }

  draw(autopilot, v, road) {
    if (!this.on) return;
    const t = performance.now();
    if (t - (this._bt || 0) > 400) { // well off the lane: offer a way back
      this._bt = t; const q = road.pointAt(v.roadIdx, this._p), off = Math.hypot(v.pos.x - q.x, v.pos.z - q.z);
      $('tBack').classList.toggle('hidden', autopilot.on || off < (v.speed < 3 ? 9 : 26));
    }
    const b = $('tBar'), r = $('tRail'), f = this.f.toFixed(3), x = this.x.toFixed(3), en = (v.energy ?? 1).toFixed(2);
    if (en !== this._e) { this._e = en; b.style.setProperty('--e', en); }
    if (f !== this._f) { this._f = f; b.style.setProperty('--f', f); b.classList.toggle('brk', this.f < LOW - 0.005); b.classList.toggle('bst', this.f > TOP + 0.02); }
    if (x !== this._x) { this._x = x; r.style.setProperty('--x', x); }
    if (autopilot.on !== this._a) { this._a = autopilot.on; $('tAuto').classList.toggle('on', this._a); $('tAuto').setAttribute('aria-pressed', this._a); }
  }
}
