// Watches the ride and pays for good driving. Called once per frame with the current state of the game.
import { PAY, CLEAN_KM_PER_STEP, CLEAN_MAX } from './content.js';

const PAY_EVERY = 0.25; // km between distance payouts

export class DrivingRewards {
  constructor(progress) {
    this.p = progress; this.clean = 0; this.manual = false; this.followed = false; this.owed = 0; this.owedKm = 0; this.air = 0; this.crashCool = 0; this.lastSave = 0;
    this.cars = new WeakMap(); this.seen = new Set(); this.sending = false;
    // Traffic code may report these itself; then the simple detectors below step aside.
    progress.on('nearMiss', () => { if (!this.sending) this.seen.add('nearMiss'); this._nearMiss(); });
    progress.on('crash', () => { if (!this.sending) this.seen.add('crash'); this.clean = 0; });
    progress.on('drift', (e) => { const t = Math.min(10, Number(e && e.time) || 0); if (t > 0.5) { progress.add('driftTime', t); this._bonus(PAY.drift * t, 'Drift'); } });
  }

  // The physics code can report slides, landings and hits itself; until it does, update() works them out.
  follow(vehicle) {
    if (typeof vehicle.on !== 'function') return;
    vehicle.on('drift', (e) => { if (this.manual) this.p.event('drift', e); });
    vehicle.on('land', (e) => { if (this.manual) this._landed(e.air); });
    vehicle.on('impact', (e) => { if (this.manual && !this.seen.has('crash') && e.force > 6 && this.crashCool <= 0) { this.crashCool = 1.5; this._send('crash', { force: e.force }); } });
    this.followed = true;
  }
  _landed(t) { if (t > 0.6) { this.p.add('airTime', t); this.p.best('bestAir', t); this._bonus(PAY.airSecond * t * this.p.boost('sky'), `Air time ${t.toFixed(1)} s`); } }

  get multiplier() { return Math.min(CLEAN_MAX, 1 + 0.5 * Math.floor((this.clean * this.p.boost('smooth')) / CLEAN_KM_PER_STEP)); }

  _send(name, data) { this.sending = true; this.p.event(name, data); this.sending = false; }
  _bonus(credits, reason) { return this.p.earn({ credits: credits * this.multiplier, reason }); }
  _nearMiss() { this._bonus(PAY.nearMiss * this.p.boost('nerve'), 'Near miss'); }

  // g: { vehicle, traffic, planet, manual, night, wet }. `manual` is false in cruise and study mode, which pay nothing.
  update(dt, g) {
    this.manual = g.manual;
    const p = this.p, v = g.vehicle, km = (v.speed * dt) / 1000, S = p.data.stats;
    S.km += km; S.playTime += dt;
    if (!g.manual) { this.air = 0; this._tick(dt); return; }
    if (v.speed > 5 && !(g.planet.id in p.data.planetKm)) p.event('planet', g.planet);
    S.manualKm += km; if (g.planet.id in p.data.planetKm) p.data.planetKm[g.planet.id] += km;
    if (g.night) S.nightKm += km;
    if (g.wet) S.wetKm += km;
    if (v.boosting) S.boostKm += km;
    p.best('topSpeed', v.speed * 3.6);

    this.crashCool -= dt;
    if (!this.followed && !this.seen.has('crash') && v.hit > 0.3 && this.crashCool <= 0) { this.crashCool = 1.5; this._send('crash', { force: v.hit }); }
    this.clean += km; p.best('bestClean', this.clean);

    this.owed += km * PAY.km * this.multiplier * p.boost('haul'); this.owedKm += km;
    if (this.owedKm >= PAY_EVERY) { const whole = Math.floor(this.owed); this.owed -= whole; this.owedKm = 0; p.earn({ credits: whole, reason: 'Distance', quiet: true }); }

    if (!this.followed) {
      if (v.airborne > 0.5 && v.speed > 15) this.air += dt;
      else if (this.air) { this._landed(this.air); this.air = 0; }
    }
    if (!this.seen.has('nearMiss') && g.traffic) this._watchCars(g.traffic.cars || [], v);
    this._tick(dt);
  }

  // A near miss: a speeder went by at speed, closer than its lane, without touching
  _watchCars(cars, v) {
    for (const c of cars) {
      const at = c.g && c.g.position; if (!at) continue;
      const d = Math.hypot(v.pos.x - at.x, v.pos.z - at.z), touch = (c.len || 6) * 0.45 + 1.2, w = this.cars.get(c);
      if (d < 18) { if (!w) this.cars.set(c, { d, touch, fast: v.speed > 20 }); else { w.d = Math.min(w.d, d); w.fast = w.fast && v.speed > 20; } }
      else if (w) { this.cars.delete(c); if (w.fast && w.d > w.touch && w.d < w.touch + 1.5) this._send('nearMiss', {}); }
    }
  }

  _tick(dt) { // long quiet rides still get saved and checked
    this.lastSave += dt;
    if (this.lastSave > 10) { this.lastSave = 0; this.p.save(); this.p._check(); }
  }
}
