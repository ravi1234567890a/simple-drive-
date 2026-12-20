// All sound is synthesized live with the Web Audio API (no audio files to download).
export class Audio {
  constructor() { this.ctx = null; this.sfxVol = 0.8; this.musicVol = 0.45; this.planet = null; }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = this.sfxVol; this.sfx.connect(this.master);
    this.mus = ctx.createGain(); this.mus.gain.value = this.musicVol; this.mus.connect(this.master);
    // simple echo "reverb" for music
    const dl = ctx.createDelay(1.5); dl.delayTime.value = 0.42;
    const fb = ctx.createGain(); fb.gain.value = 0.42;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    this.musIn = ctx.createGain(); this.musIn.connect(this.mus); this.musIn.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(this.mus);
    // engine: two detuned saws through a lowpass + turbine whine
    this.eng = ctx.createGain(); this.eng.gain.value = 0; this.eng.connect(this.sfx);
    this.engF = ctx.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 400; this.engF.Q.value = 3; this.engF.connect(this.eng);
    this.o1 = ctx.createOscillator(); this.o1.type = 'sawtooth'; this.o1.frequency.value = 50; this.o1.connect(this.engF); this.o1.start();
    this.o2 = ctx.createOscillator(); this.o2.type = 'square'; this.o2.frequency.value = 75; const g2 = ctx.createGain(); g2.gain.value = 0.35; this.o2.connect(g2); g2.connect(this.engF); this.o2.start();
    this.whine = ctx.createOscillator(); this.whine.type = 'sine'; this.whineG = ctx.createGain(); this.whineG.gain.value = 0; this.whine.connect(this.whineG); this.whineG.connect(this.sfx); this.whine.start();
    // wind
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = nb;
    this.wind = ctx.createBufferSource(); this.wind.buffer = nb; this.wind.loop = true;
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 500; this.windF.Q.value = 0.7;
    this.windG = ctx.createGain(); this.windG.gain.value = 0;
    this.wind.connect(this.windF); this.windF.connect(this.windG); this.windG.connect(this.sfx); this.wind.start();
    // ambience bed
    this.amb = ctx.createBufferSource(); this.amb.buffer = nb; this.amb.loop = true;
    this.ambF = ctx.createBiquadFilter(); this.ambF.type = 'lowpass'; this.ambF.frequency.value = 300;
    this.ambG = ctx.createGain(); this.ambG.gain.value = 0.05;
    this.amb.connect(this.ambF); this.ambF.connect(this.ambG); this.ambG.connect(this.sfx); this.amb.start();
    this.nextChord = 0; this.chordI = 0; this.nextNote = 0; this.nextChirp = 2;
  }

  setVolumes(sfx, music) {
    this.sfxVol = sfx; this.musicVol = music;
    if (!this.ctx) return;
    this.sfx.gain.setTargetAtTime(sfx, this.ctx.currentTime, 0.1);
    this.mus.gain.setTargetAtTime(music, this.ctx.currentTime, 0.3);
  }

  setPlanet(p) {
    this.planet = p;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const f = { tashari: 500, verdaan: 260, kryos: 900, ashfall: 140, saltreach: 700 }[p.id] || 400;
    this.ambF.frequency.setTargetAtTime(f, t, 0.5);
    this.ambG.gain.setTargetAtTime(p.id === 'ashfall' ? 0.12 : 0.045, t, 0.5);
  }

  hit(strength) {
    if (!this.ctx || strength < 0.15) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.6 * strength, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t); s.stop(t + 0.6);
  }

  whoosh() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3000, t + 1.6);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 1.2); g.gain.exponentialRampToValueAtTime(0.001, t + 2.4);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t); s.stop(t + 2.5);
  }

  _tone(freq, t, dur, vol, type = 'sine', dest = this.musIn) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(2.5, dur * 0.35));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.1);
  }

  update(dt, v, active) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const sf = v ? Math.min(1.6, v.speed / v.spec.vmax) : 0;
    const thr = v ? v.throttleVis : 0;
    const on = active ? 1 : 0.25;
    this.o1.frequency.setTargetAtTime(38 + sf * 70 + thr * 10, t, 0.08);
    this.o2.frequency.setTargetAtTime(57 + sf * 105 + thr * 15, t, 0.08);
    this.engF.frequency.setTargetAtTime(240 + sf * 900 + thr * 300, t, 0.1);
    this.eng.gain.setTargetAtTime((0.05 + thr * 0.06 + sf * 0.03) * on, t, 0.1);
    this.whine.frequency.setTargetAtTime(320 + sf * 760 + (v && v.boosting ? 260 : 0), t, 0.15);
    this.whineG.gain.setTargetAtTime((0.008 + sf * 0.018 + (v && v.boosting ? 0.02 : 0)) * on, t, 0.15);
    this.windF.frequency.setTargetAtTime(350 + sf * 900, t, 0.2);
    this.windG.gain.setTargetAtTime(Math.min(0.5, sf * sf * 0.28 + 0.01) * (active ? 1 : 0.4), t, 0.2);
    // generative ambient score
    if (t > this.nextChord && this.musicVol > 0.001) {
      const minor = this.planet && (this.planet.id === 'ashfall' || this.planet.id === 'kryos');
      const prog = minor ? [[57, 60, 64, 67], [53, 57, 60, 64], [55, 58, 62, 65], [52, 55, 59, 62]] : [[50, 57, 62, 66], [55, 59, 62, 67], [52, 57, 60, 64], [47, 54, 59, 62]];
      const ch = prog[this.chordI++ % prog.length];
      for (const n of ch) this._tone(440 * Math.pow(2, (n - 69) / 12), t + 0.05, 9.5, 0.028, 'triangle');
      this._tone(440 * Math.pow(2, (ch[0] - 12 - 69) / 12), t + 0.05, 9.5, 0.04, 'sine');
      this.nextChord = t + 8;
      this.scale = ch;
    }
    if (t > this.nextNote && this.scale && this.musicVol > 0.001) {
      const n = this.scale[(Math.random() * this.scale.length) | 0] + 12 * (1 + (Math.random() < 0.4 ? 1 : 0));
      this._tone(440 * Math.pow(2, (n - 69) / 12), t + 0.02, 2.6, 0.022, 'sine');
      this.nextNote = t + 1.2 + Math.random() * 3.5;
    }
    // forest birds
    if (this.planet && this.planet.id === 'verdaan' && t > this.nextChirp) {
      const base = 1800 + Math.random() * 1600;
      for (let k = 0; k < 2 + Math.random() * 3; k++) {
        const o = this.ctx.createOscillator(); const g = this.ctx.createGain(); const st = t + k * 0.13;
        o.frequency.setValueAtTime(base, st); o.frequency.exponentialRampToValueAtTime(base * 1.5, st + 0.08);
        g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.025, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + 0.1);
        o.connect(g); g.connect(this.sfx); o.start(st); o.stop(st + 0.12);
      }
      this.nextChirp = t + 2 + Math.random() * 6;
    }
  }
}
