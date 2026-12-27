// The riding display: arc speedometer with the boost charge, a compass strip, the next town ahead,
// a title card when you arrive on a planet, and the journey log kept in this browser.
import { DS } from './road.js';

const $ = (id) => document.getElementById(id);
const ARC = 2 * Math.PI * 54 * 0.75; // three quarters of a circle, r = 54

export class Hud {
  constructor(S, save) {
    this.S = S; this.save = save; this._t = 0; this.lastTown = null;
    this.log = Object.assign({ km: 0, time: 0, top: 0, towns: 0, planets: {}, seen: [] }, S.journey || {});
    S.journey = this.log;
    const el = $('speedo');
    el.innerHTML = `<svg viewBox="0 0 128 128" aria-hidden="true">
      <circle class="tr" cx="64" cy="64" r="54" stroke-dasharray="${ARC} 999" transform="rotate(135 64 64)"/>
      <circle id="spArc" class="sp" cx="64" cy="64" r="54" stroke-dasharray="0 999" transform="rotate(135 64 64)"/>
      <circle class="tr2" cx="64" cy="64" r="45" stroke-dasharray="${ARC * 0.833} 999" transform="rotate(135 64 64)"/>
      <circle id="bArc" class="bo" cx="64" cy="64" r="45" stroke-dasharray="0 999" transform="rotate(135 64 64)"/>
    </svg><div class="num"><b id="spd">0</b><span id="unit">KM/H</span></div><div id="dist">0.0 km</div>`;
    this.compass = $('compass');
    const marks = []; for (let d = 0; d < 360; d += 15) marks.push(`<i style="left:${(d / 360) * 1440}px" class="${d % 90 ? (d % 45 ? 't' : 'm') : 'c'}">${['N', 'E', 'S', 'W'][d / 90] || (d % 45 ? '' : ['NE', 'SE', 'SW', 'NW'][(d - 45) / 90])}</i>`);
    this.compass.innerHTML = `<div class="tape">${marks.join('')}${marks.join('').replace(/left:(\d+(\.\d+)?)px/g, (m, v) => `left:${+v + 1440}px`)}</div>`;
    this.tape = this.compass.firstChild;
  }
  get mph() { return this.S.units === 'mph'; }

  // planet: the planet object; road / idx for the next town; v: vehicle; dt: seconds
  update(dt, v, world, autopilot, planet) {
    const k = this.mph ? 2.23694 : 3.6, sp = v.speed * k;
    $('spd').textContent = Math.round(sp);
    $('unit').textContent = this.mph ? 'MPH' : 'KM/H';
    $('dist').textContent = this.mph ? (v.odometer / 1609.34).toFixed(1) + ' mi' : (v.odometer / 1000).toFixed(1) + ' km';
    $('spArc').setAttribute('stroke-dasharray', `${(Math.min(1, v.speed / v.spec.boost) * ARC).toFixed(1)} 999`);
    $('bArc').setAttribute('stroke-dasharray', `${((v.energy ?? 1) * ARC * 0.833).toFixed(1)} 999`);
    $('speedo').classList.toggle('boost', v.boosting); $('speedo').classList.toggle('low', (v.energy ?? 1) < 0.25);
    $('status').textContent = [autopilot.on ? 'CRUISE' : '', v.boosting ? 'BOOST' : '', v.drift > 0.5 ? 'SLIDE' : ''].filter(Boolean).join('   ');
    // compass: the tape slides so the heading sits in the middle
    const deg = ((v.yaw * 180) / Math.PI % 360 + 360) % 360;
    this.tape.style.transform = `translateX(${(-deg / 360) * 1440 - 0}px)`;
    // next town ahead, every half second
    this._t -= dt;
    if (this._t <= 0) {
      this._t = 0.5;
      const r = world.road, i = v.roadIdx; let txt = '';
      const inT = r.townAt(i);
      if (inT) txt = `<b>${world.townName(inT)}</b>${inT.port ? ' · spaceport' : ''}`;
      else { const nx = r.towns.find((t) => t.i0 > i); if (nx) { const d = (nx.i0 - i) * DS; txt = `${world.townName(nx)} <em>${this.mph ? (d / 1609.34).toFixed(1) + ' mi' : d < 1000 ? Math.round(d / 50) * 50 + ' m' : (d / 1000).toFixed(1) + ' km'}</em>`; } }
      if (txt !== this._nt) { $('nextTown').innerHTML = txt; this._nt = txt; }
      if (inT && inT !== this.lastTown) { this.lastTown = inT; this.log.towns++; }
      if (!inT) this.lastTown = null;
    }
  }
  // journey log: called every frame while riding
  record(dt, v, planet) {
    const L = this.log, d = v.speed * dt;
    L.km += d / 1000; L.time += dt; L.top = Math.max(L.top, v.speed * 3.6);
    L.planets[planet.id] = (L.planets[planet.id] || 0) + d / 1000;
    this._saveT = (this._saveT || 0) + dt; if (this._saveT > 10) { this._saveT = 0; this.save(); }
  }
  // big title when you land on a planet
  arrive(planet) {
    const c = $('arrive'); if (!c) return;
    c.innerHTML = `<small>${planet.kind}</small><b>${planet.name}</b><em>${planet.blurb}</em>`;
    c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
    clearTimeout(this._at); this._at = setTimeout(() => c.classList.remove('show'), 6500);
    if (!this.log.seen.includes(planet.id)) { this.log.seen.push(planet.id); this.save(); }
  }
  journeyHTML(PLANETS) {
    const L = this.log, h = Math.floor(L.time / 3600), m = Math.floor((L.time % 3600) / 60), mi = this.mph;
    const dist = (km) => mi ? (km / 1.60934).toFixed(1) + ' mi' : km.toFixed(1) + ' km';
    const rows = PLANETS.map((p) => `<div class="jr${L.planets[p.id] ? '' : ' none'}"><span>${p.name}</span><i style="--w:${Math.min(1, (L.planets[p.id] || 0) / Math.max(1, ...Object.values(L.planets))).toFixed(3)}"></i><em>${L.planets[p.id] ? dist(L.planets[p.id]) : 'not yet'}</em></div>`).join('');
    return `<div class="jstats"><div><b>${dist(L.km)}</b><span>ridden</span></div><div><b>${h ? h + 'h ' : ''}${m}m</b><span>in the saddle</span></div><div><b>${L.towns}</b><span>towns passed</span></div><div><b>${Math.round(mi ? L.top / 1.60934 : L.top)}</b><span>top ${mi ? 'mph' : 'km/h'}</span></div><div><b>${L.seen.length}/${PLANETS.length}</b><span>planets visited</span></div><div><b>${L.landmarks || 0}</b><span>landmarks</span></div></div>${rows}`;
  }
}
