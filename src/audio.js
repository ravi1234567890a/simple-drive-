// Sound: a radio of CC0 music tracks (OpenGameArt) + a live engine/wind mix from the Web Audio API.
import { assetUrl } from './assets.js';

export const TRACKS = [
  { file: 'music/out_there.ogg', title: 'Space Music: Out There', by: 'yd' },
  { file: 'music/calm_track.ogg', title: 'Calm Track', by: 'pmiller' },
  { file: 'music/desert_plains.ogg', title: 'Caught in the Desert Plains', by: 'Tozan' },
  { file: 'music/krank_space.ogg', title: 'Atmospheric (space)', by: 'qubodup' },
  { file: 'music/krank_summer.ogg', title: 'Atmospheric (summer)', by: 'qubodup' },
];

export class Audio {
  constructor() { this.ctx = null; this.sfxVol = 0.8; this.musicVol = 0.5; this.track = Math.floor(Math.random() * TRACKS.length); this.onTrack = null; }

  start() {
    if (!this.music) {
      this.music = new window.Audio();
      this.music.preload = 'auto';
      this.music.addEventListener('ended', () => this.nextTrack());
      this.music.volume = this.musicVol;
      this._load();
    }
    if (this.musicVol > 0) this.music.play().catch(() => {});
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.sfx = ctx.createGain(); this.sfx.gain.value = this.sfxVol; this.sfx.connect(ctx.destination);
    this.eng = ctx.createGain(); this.eng.gain.value = 0; this.eng.connect(this.sfx);
    this.engF = ctx.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 400; this.engF.Q.value = 3; this.engF.connect(this.eng);
    this.o1 = ctx.createOscillator(); this.o1.type = 'sawtooth'; this.o1.frequency.value = 50; this.o1.connect(this.engF); this.o1.start();
    this.o2 = ctx.createOscillator(); this.o2.type = 'square'; this.o2.frequency.value = 75; const g2 = ctx.createGain(); g2.gain.value = 0.35; this.o2.connect(g2); g2.connect(this.engF); this.o2.start();
    this.whine = ctx.createOscillator(); this.whine.type = 'sine'; this.whineG = ctx.createGain(); this.whineG.gain.value = 0; this.whine.connect(this.whineG); this.whineG.connect(this.sfx); this.whine.start();
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = nb;
    this.wind = ctx.createBufferSource(); this.wind.buffer = nb; this.wind.loop = true;
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 500; this.windF.Q.value = 0.7;
    this.windG = ctx.createGain(); this.windG.gain.value = 0;
    this.wind.connect(this.windF); this.windF.connect(this.windG); this.windG.connect(this.sfx); this.wind.start();
  }

  _load() {
    const t = TRACKS[this.track];
    this.music.src = assetUrl(t.file);
    if (this.onTrack) this.onTrack(t);
  }
  nextTrack() {
    this.track = (this.track + 1) % TRACKS.length;
    if (!this.music) return;
    this._load();
    if (this.musicVol > 0) this.music.play().catch(() => {});
  }

  setVolumes(sfx, music) {
    this.sfxVol = sfx; this.musicVol = music;
    if (this.music) { this.music.volume = Math.min(1, music); if (music > 0 && this.music.paused && this.ctx) this.music.play().catch(() => {}); if (music === 0) this.music.pause(); }
    if (this.ctx) this.sfx.gain.setTargetAtTime(sfx, this.ctx.currentTime, 0.1);
  }

  hit(strength) {
    if (!this.ctx || strength < 0.15) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.6 * strength, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t); s.stop(t + 0.6);
  }

  whoosh(dur = 2.4, vol = 0.5, f0 = 300, f1 = 3000) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.6); f.frequency.exponentialRampToValueAtTime(f0, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.5); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t); s.stop(t + dur + 0.1);
  }
  flyby(big) { this.whoosh(big ? 3.5 : 1.8, big ? 0.35 : 0.28, big ? 120 : 400, big ? 600 : 2600); }

  update(dt, v, active) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const sf = v ? Math.min(1.6, v.speed / v.spec.vmax) : 0;
    const thr = v ? v.throttleVis : 0;
    const on = active ? 1 : 0.25;
    this.o1.frequency.setTargetAtTime(38 + sf * 70 + thr * 10, t, 0.08);
    this.o2.frequency.setTargetAtTime(57 + sf * 105 + thr * 15, t, 0.08);
    this.engF.frequency.setTargetAtTime(240 + sf * 900 + thr * 300, t, 0.1);
    this.eng.gain.setTargetAtTime((0.045 + thr * 0.05 + sf * 0.025) * on, t, 0.1);
    this.whine.frequency.setTargetAtTime(320 + sf * 760 + (v && v.boosting ? 260 : 0), t, 0.15);
    this.whineG.gain.setTargetAtTime((0.007 + sf * 0.016 + (v && v.boosting ? 0.02 : 0)) * on, t, 0.15);
    this.windF.frequency.setTargetAtTime(350 + sf * 900, t, 0.2);
    this.windG.gain.setTargetAtTime(Math.min(0.5, sf * sf * 0.26 + 0.01) * (active ? 1 : 0.4), t, 0.2);
  }
}
