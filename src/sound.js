// The soundscape. Real CC0 recordings (rain, birds, crickets, wind, water...) are layered as slow, drifting
// loops, with instrumental music on top. Runs on its own clock, so it keeps playing in a background tab.
import { assetUrl } from './assets.js';

const H = 'HoliznaCC0';
export const STATIONS = {
  lofi: { name: 'Lo-fi', tracks: [
    ['lofi_first_snow', 'First Snow', H], ['lofi_morning_coffee', 'Morning Coffee', H], ['lofi_snow_drift', 'Snow Drift', H], ['lofi_stuck_inside', 'Glad To Be Stuck Inside', H],
    ['lofi_two_hour_delay', '2 Hour Delay', H], ['lofi_everything', 'Everything You Ever Dreamed', H], ['lofi_something_air', 'Something In the Air', H], ['lofi_a_little_shade', 'A Little Shade', H],
    ['lofi_fire_place', 'Fire Place', H], ['lofi_winter_blues', 'Winter Blues', H], ['lofi_yesterday', 'Yesterday', H], ['lofi_letting_go', 'Letting Go Of The Past', H], ['lofi_clouds', 'Clouds', H],
    ['lofi_chill_inspired', 'Chill lofi inspired', 'omfgdude, loop edit by qubodup']] },
  galactic: { name: 'Galactic', tracks: [ // sweeping orchestral space music (CC0, OpenGameArt)
    ['orch_legend', 'A Legend Will Rise', 'CodeManu'], ['orch_bright_stars', 'Bright Stars', 'Gena Sealov'], ['orch_negev_desert', 'Desert Calmness', 'Dizzy Crow'],
    ['orch_heroic_stance', 'Heroic Stance', 'Louswan'], ['orch_long_strings', 'Longstringorchestra 1', 'Tozan'], ['orch_alone_stars', 'Alone with the Stars', 'Tsorthan Grove']] },
  space: { name: 'Space', tracks: [['out_there', 'Space Music: Out There', 'yd'], ['calm_track', 'Calm Track', 'pmiller'], ['desert_plains', 'Caught in the Desert Plains', 'Tozan']] },
  off: { name: 'Nature only', tracks: [] },
};
export const MIX = [['music', 'Music'], ['rain', 'Rain'], ['wind', 'Wind'], ['nature', 'Nature'], ['town', 'Towns'], ['speeder', 'Speeder'], ['noise', 'Soft noise']];
export const MIX_DEFAULT = { music: 0.45, rain: 0.7, wind: 0.5, nature: 0.65, town: 0.4, speeder: 0.4, noise: 0 };

// which mixer slider each recording belongs to, and its tone (lowpass, Hz)
const BEDS = {
  rain_soft: ['rain', 9000], rain_hard: ['rain', 8000], rain_roof: ['rain', 1500], wind_low: ['wind', 700], wind_high: ['wind', 2600],
  birds_a: ['nature', 8000], birds_b: ['nature', 6000], crickets_a: ['nature', 7000], crickets_b: ['nature', 6500], water: ['nature', 3500],
  rumble: ['nature', 320], embers: ['nature', 4500], town: ['town', 1100],
};
// loudness of each layer by world: [by day, by night]
const WORLDS = {
  tashari: { wind_low: [0.75, 0.55], wind_high: [0.16, 0.08], crickets_b: [0, 0.5] },
  verdaan: { birds_a: [0.6, 0], birds_b: [0.45, 0.05], crickets_a: [0, 0.45], crickets_b: [0, 0.35], wind_low: [0.22, 0.2] },
  kryos: { wind_high: [0.4, 0.34], wind_low: [0.55, 0.6] },
  ashfall: { rumble: [0.9, 0.9], embers: [0.3, 0.38], wind_low: [0.35, 0.35] },
  thalassa: { water: [0.55, 0.5], wind_low: [0.35, 0.3], birds_b: [0.3, 0], crickets_a: [0, 0.3] },
  mirefen: { water: [0.25, 0.25], birds_a: [0.45, 0], crickets_a: [0, 0.6], crickets_b: [0.1, 0.5], wind_low: [0.12, 0.12] },
  aurelia: { town: [0.35, 0.3], wind_low: [0.3, 0.3], rumble: [0.18, 0.15] },
  saltreach: { wind_low: [0.45, 0.35], wind_high: [0.12, 0.1], birds_b: [0.28, 0], crickets_b: [0, 0.35] },
};
const CALLS = { verdaan: [7, 26, 1], mirefen: [9, 30, 0.8], thalassa: [30, 80, 0.4], saltreach: [25, 70, 0.5], tashari: [40, 110, 0.35] }; // bird calls: every a..b seconds, loudness
const rand = (a, b) => a + Math.random() * (b - a);

let soundPack = null;
function loadSoundPack() { // opened from disk: recordings come from a script, because browsers block fetch() there
  if (!soundPack) soundPack = new Promise((ok) => { const s = document.createElement('script'); s.src = 'sound-pack.js'; s.onload = s.onerror = ok; document.head.appendChild(s); });
  return soundPack;
}

export class Sound {
  constructor(mix) {
    this.mix = Object.assign({}, MIX_DEFAULT, mix); this.ctx = null; this.beds = {}; this.bufs = {}; this.station = 'lofi'; this.gaps = true; this.noiseType = 'brown';
    this.scene = { planet: 'tashari', day: 1, rain: 0, snow: false, water: 0, town: 0, speed: 0, throttle: 0, boost: false, cabin: false, calm: false, active: false, hidden: false, thunder: false };
    this.onTrack = null; this.onFlash = null; this.nextCall = 6; this.nextThunder = 60; this.t = 0; this.fade = 1; this.lastCall = -1; this.playing = null;
  }

  start() {
    if (!this.ctx) this._build();
    if (this.ctx) this.ctx.resume();
    if (!this.music) { this.music = new window.Audio(); this.music.preload = 'auto'; this.music.addEventListener('ended', () => this._gap()); this._shuffle(); this._play(); }
    else if (this.music.paused && !this.waiting) this._resumeMusic();
  }

  _build() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC({ latencyHint: 'playback' });
    this.master = c.createGain(); this.master.gain.value = 0; this.master.gain.setTargetAtTime(1, c.currentTime + 0.1, 1.5);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.knee.value = 12; comp.attack.value = 0.02; comp.release.value = 0.6;
    this.master.connect(comp); comp.connect(c.destination);
    this.bus = {};
    for (const [k] of MIX) { if (k === 'music') continue; const g = this.bus[k] = c.createGain(); g.gain.value = this._curve(this.mix[k]); g.connect(this.master); }
    // engine: a recorded hover-car hum, sped up with the speeder, plus a rocket roar under boost (CC0 recordings)
    this.eng = c.createGain(); this.eng.gain.value = 0; this.engF = c.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 900; this.engF.Q.value = 0.4;
    this.engF.connect(this.eng); this.eng.connect(this.bus.speeder);
    this.bst = c.createGain(); this.bst.gain.value = 0; this.bst.connect(this.bus.speeder);
    this.airF = c.createBiquadFilter(); this.airF.type = 'lowpass'; this.airF.frequency.value = 400; this.airG = c.createGain(); this.airG.gain.value = 0;
    this.airF.connect(this.airG); this.airG.connect(this.bus.speeder);
    const loopOf = (name, to, rate = 1) => this._buffer(name).then((b) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(0, Math.random() * b.duration); return s; }).catch(() => null);
    this.engSrc = []; loopOf('engine_hum', this.engF).then((s) => s && this.engSrc.push(s)); loopOf('engine_hum', this.engF, 0.5).then((s) => s && this.engSrc.push(s)); // an octave below for weight
    loopOf('engine_boost', this.bst); loopOf('wind_high', this.airF).then((s) => { this.airSrc = s; }); // the air rushing past is a recording of wind
    // brown / pink noise, only heard if its slider is raised (a study aid)
    const mk = (pink) => { const b = c.createBuffer(1, c.sampleRate * 9, c.sampleRate), d = b.getChannelData(0); let l = 0, p = [0, 0, 0];
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (pink) { p[0] = 0.997 * p[0] + 0.03 * w; p[1] = 0.963 * p[1] + 0.0995 * w; p[2] = 0.57 * p[2] + 0.3 * w; d[i] = (p[0] + p[1] + p[2] + 0.1 * w) * 0.28; } else { l = (l + 0.02 * w) / 1.02; d[i] = l * 2.6; } }
      const n = 4000; for (let i = 0; i < n; i++) d[i] = d[i] * (i / n) + d[d.length - n + i] * (1 - i / n); // no click where it loops
      return b; };
    this.noiseB = { brown: mk(false), pink: mk(true) };
    this._noise();
  }
  _noise() {
    if (!this.ctx) return; if (this.ns) this.ns.stop();
    const s = this.ns = this.ctx.createBufferSource(); s.buffer = this.noiseB[this.noiseType]; s.loop = true; s.loopEnd = 9 - 4000 / this.ctx.sampleRate; s.connect(this.bus.noise); s.start();
  }
  setNoise(type) { this.noiseType = type; this._noise(); }
  _curve(v) { return v * v * 1.6; }

  setMix(k, v) {
    this.mix[k] = v;
    if (k === 'music') { this._vol(); if (v > 0 && this.music && this.music.paused && !this.waiting) this._resumeMusic(); if (v === 0 && this.music) this.music.pause(); }
    else if (this.ctx) this.bus[k].gain.setTargetAtTime(this._curve(v), this.ctx.currentTime, 0.15);
  }

  // ---------- music: gentle fades and a stretch of nature between songs ----------
  _vol() { if (this.music) this.music.volume = Math.min(1, this._curve(this.mix.music) * this.fade); }
  _shuffle() { const t = STATIONS[this.station].tracks.map((x, i) => i); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } this.list = t; this.at = 0; }
  _play() {
    clearTimeout(this.waiting); this.waiting = 0;
    const T = STATIONS[this.station].tracks; if (!T.length) { this.playing = null; return; }
    if (this.at >= this.list.length) this._shuffle();
    const t = this.playing = T[this.list[this.at++]];
    this.music.src = assetUrl(`music/${t[0]}.ogg`); this.fade = 1; this._vol();
    if (this.mix.music > 0) this._resumeMusic();
    if (this.onTrack) this.onTrack({ title: t[1], by: t[2] });
  }
  _resumeMusic() { if (STATIONS[this.station].tracks.length) this.music.play().catch(() => {}); }
  _gap() { this.waiting = setTimeout(() => this._play(), this.gaps ? rand(25000, 70000) : 1500); }
  nextTrack() {
    if (!this.music) return; clearInterval(this.fader); clearTimeout(this.waiting);
    if (this.music.paused) { this._play(); return; }
    const t0 = performance.now(); // fade the old song out over two seconds
    this.fader = setInterval(() => { this.fade = Math.max(0, 1 - (performance.now() - t0) / 2000); this._vol(); if (this.fade === 0) { clearInterval(this.fader); this.music.pause(); this._play(); } }, 50);
  }
  setStation(s) { if (!STATIONS[s]) s = 'lofi'; if (s === this.station) return; this.station = s; if (this.music) { this._shuffle(); this.nextTrack(); } }

  // ---------- recordings ----------
  async _buffer(name) {
    if (!this.bufs[name]) this.bufs[name] = (async () => {
      const path = `amb/${name}.ogg`; let url = assetUrl(path);
      if (location.protocol === 'file:') { await loadSoundPack(); url = (window.__SOUND_PACK || {})[path] || url; }
      return this.ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
    })();
    return this.bufs[name];
  }
  async _bed(name) {
    const b = this.beds[name] = { g: 0, on: false, walk: 0, idle: 0 };
    try {
      const buf = await this._buffer(name), c = this.ctx, [bus, cut] = BEDS[name];
      if (this.beds[name] !== b) return;
      b.gain = c.createGain(); b.gain.gain.value = 0; b.f = c.createBiquadFilter(); b.f.type = 'lowpass'; b.f.frequency.value = cut; b.f.Q.value = 0.3; b.f.connect(b.gain); b.gain.connect(this.bus[bus]);
      // the same recording left and right, at different places and slightly different speeds: wide, and it practically never repeats
      b.src = [[-0.75, 1], [0.75, 0.973]].map(([p, r], i) => { const s = c.createBufferSource(), pan = c.createStereoPanner(); s.buffer = buf; s.loop = true; s.playbackRate.value = r; pan.pan.value = p; s.connect(pan); pan.connect(b.f); s.start(0, (Math.random() * 0.4 + i * 0.5) * buf.duration); return s; });
      b.on = true;
    } catch (e) { console.warn('Sound not loaded: ' + name); b.failed = true; }
  }
  _drop(name) { const b = this.beds[name]; if (b.src) b.src.forEach((s) => s.stop()); if (b.gain) b.gain.disconnect(); delete this.beds[name]; delete this.bufs[name]; }

  async _shot(name, bus, vol, { pan = 0, rate = 1, cut = 8000 } = {}) {
    if (!this.ctx) return;
    try {
      const buf = await this._buffer(name), c = this.ctx, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), p = c.createStereoPanner();
      s.buffer = buf; s.playbackRate.value = rate; g.gain.value = vol; f.type = 'lowpass'; f.frequency.value = cut; p.pan.value = pan;
      s.connect(f); f.connect(g); g.connect(p); p.connect(bus ? this.bus[bus] : this.master); s.start();
    } catch (e) { /* a missing one-shot is harmless */ }
  }
  chime() { [[0, 0.62, 0.5], [900, 0.5, 0.42], [2100, 0.62, 0.3]].forEach(([ms, rate, v]) => setTimeout(() => this._shot('chime', null, v, { rate, cut: 2600 }), ms)); }
  thunder(vol = 1) { this._shot('thunder', 'rain', 0.75 * vol, { pan: rand(-0.6, 0.6), rate: rand(0.72, 0.95), cut: rand(180, 380) }); }

  // Called about twice a second, also while the tab is hidden.
  tick(dt) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const s = this.scene, c = this.ctx, t = c.currentTime, night = 1 - Math.min(1, s.day * 1.25); this.t += dt;
    const want = {}, W = WORLDS[s.planet] || {}, r = s.snow ? 0 : s.rain;
    for (const k in W) want[k] = W[k][0] * (1 - night) + W[k][1] * night;
    for (const k in want) if (/birds|crickets/.test(k)) want[k] *= 1 - 0.85 * Math.min(1, r * 1.6); // animals go quiet in the rain
    if (s.snow && s.rain > 0) { want.wind_high = (want.wind_high || 0) + s.rain * 0.3; want.wind_low = (want.wind_low || 0) + s.rain * 0.25; }
    if (r > 0.02) { want.rain_soft = Math.min(1, r * 2.2) * (1 - 0.5 * r) * 0.9; want.rain_hard = Math.max(0, (r - 0.35) / 0.65) * 0.85; if (s.cabin) { want.rain_roof = Math.min(1, r * 1.4) * 0.9; want.rain_soft *= 0.5; want.rain_hard *= 0.5; } }
    if (s.water > 0.02) want.water = s.water * 0.7;
    if (s.town > 0.02) want.town = s.town * 0.6;
    for (const k in want) if (want[k] > 0.015 && this.mix[BEDS[k][0]] > 0 && !this.beds[k]) this._bed(k);
    for (const k in this.beds) {
      const b = this.beds[k]; let v = this.mix[BEDS[k][0]] > 0 ? want[k] || 0 : 0;
      if (!b.on) { if (b.failed && !v) delete this.beds[k]; continue; }
      b.walk += (Math.random() - 0.5) * 0.35 * Math.sqrt(dt) - b.walk * 0.03 * dt; b.walk = Math.max(-1, Math.min(1, b.walk)); // slow drift, a few dB either way
      b.gain.gain.setTargetAtTime(v * (1 + b.walk * 0.3), t, 3.5);
      b.f.frequency.setTargetAtTime(BEDS[k][1] * (s.cabin && k !== 'rain_roof' ? 0.3 : 1) * (1 + b.walk * 0.25), t, s.cabin ? 0.4 : 1.5);
      b.idle = v < 0.01 ? b.idle + dt : 0; if (b.idle > 25) this._drop(k);
    }
    const C = CALLS[s.planet]; this.nextCall -= dt;
    if (this.nextCall <= 0) {
      this.nextCall = C ? rand(C[0], C[1]) : 20;
      if (C && night < 0.5 && r < 0.25 && this.mix.nature > 0) { let i; do i = 1 + Math.floor(Math.random() * 7); while (i === this.lastCall); this.lastCall = i; this._shot('bird_' + i, 'nature', rand(0.05, 0.14) * C[2], { pan: rand(-0.9, 0.9), rate: rand(0.9, 1.06), cut: rand(2500, 6000) }); }
    }
    if (r > 0.55 && this.mix.rain > 0) { this.nextThunder -= dt; if (this.nextThunder <= 0) { this.nextThunder = rand(130, 290); if (this.onFlash && !s.calm && !s.hidden) this.onFlash(); setTimeout(() => this.thunder(s.calm ? 0.6 : 1), rand(5000, 11000)); } }
    if (s.hidden) this.engine(0.25);
  }

  // Engine and air follow the speeder every frame; barely there in calm mode.
  engine(k = 1) {
    if (!this.ctx) return;
    const s = this.scene, t = this.ctx.currentTime, v = Math.min(1.6, s.speed), q = (s.calm ? 0.4 : 1) * (s.active ? 1 : 0.35) * k * (s.cabin ? 0.75 : 1);
    const r = 0.62 + v * 0.42 + s.throttle * 0.05 + (s.boost ? 0.12 : 0);
    this.engSrc.forEach((o, i) => o.playbackRate.setTargetAtTime(r * (i ? 0.5 : 1), t, 0.35));
    this.engF.frequency.setTargetAtTime((s.cabin ? 450 : 700) + v * 1400 + s.throttle * 300, t, 0.4);
    this.eng.gain.setTargetAtTime((0.2 + v * 0.12 + s.throttle * 0.08) * q, t, 0.4);
    this.bst.gain.setTargetAtTime(s.boost && s.active ? 0.32 * q : 0, t, s.boost ? 0.12 : 0.5);
    if (s.boost && !this._boosted && s.active && !s.calm) this._shot('boost_start', 'speeder', 0.45, { rate: 1.25, cut: 5000 });
    this._boosted = s.boost;
    this.airF.frequency.setTargetAtTime(500 + v * v * 2600, t, 0.5);
    if (this.airSrc) this.airSrc.playbackRate.setTargetAtTime(0.8 + v * 0.4, t, 0.5);
    this.airG.gain.setTargetAtTime(Math.min(0.7, v * v * 0.45) * (s.calm ? 0.6 : 1) * (s.active ? 1 : 0.4) * (s.cabin ? 0.5 : 1) * k, t, 0.5);
  }
  hit(strength) { if (this.ctx && strength > 0.15) this._shot('whoosh', 'speeder', 0.5 * strength, { rate: 0.45, cut: 500 }); }
  whoosh(dur = 2.6, vol = 0.35) { if (!this.ctx) return; this._shot('boost_start', 'speeder', vol * 1.4, { rate: 0.8, cut: 4000 }); setTimeout(() => this._shot('whoosh', 'speeder', vol * 1.3, { rate: 0.7, cut: 3000 }), 900); } // into hyperspace
  capital() { if (this.ctx && !this.scene.calm) this._shot('flyby_big', 'speeder', 0.22, { rate: 0.42, cut: 400 }); } // a deep, distant rumble as a capital ship comes into view
  flyby(big) { if (this.ctx && !this.scene.calm) this._shot(big ? 'flyby_big' : 'flyby_small', 'speeder', big ? 0.3 : 0.22, { pan: rand(-0.6, 0.6), rate: big ? rand(0.7, 0.85) : rand(0.9, 1.15), cut: big ? 1800 : 5000 }); }

}

// A steady one-second-or-faster clock. Page timers get slowed right down in hidden tabs; a worker's don't.
export function steadyClock(ms, fn) {
  try {
    const w = new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${ms})`], { type: 'text/javascript' })));
    w.onmessage = fn; w.onerror = () => { w.terminate(); setInterval(fn, ms); };
  } catch (e) { setInterval(fn, ms); }
}
