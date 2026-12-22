// The quiet interface: a dock that hides itself, sound mixer, scene settings, focus timer and a short to-do list.
import { MIX, STATIONS } from './sound.js';

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
export const PLANS = { '25/5': [25, 5], '50/10': [50, 10], '90/15': [90, 15], flow: [0, 0] };
const two = (n) => String(n).padStart(2, '0');
export const clockText = (s) => (s >= 3600 ? Math.floor(s / 3600) + ':' + two(Math.floor(s / 60) % 60) : two(Math.floor(s / 60))) + ':' + two(Math.floor(s) % 60);

// Counts from the real clock, never by adding up ticks, so it stays right in a sleeping tab.
export class FocusTimer {
  constructor(S, save, onPhase) { this.S = S; this.save = save; this.onPhase = onPhase; this.plan = PLANS[S.plan] ? S.plan : '25/5'; this.reset(); }
  reset() { this.phase = 'focus'; this.running = false; this.spent = 0; this.t0 = 0; this.credited = 0; this.nudged = 0; this.used = false; }
  setPlan(p) { this.plan = p; this.S.plan = p; this.save(); this.reset(); }
  get length() { return this.plan === 'flow' ? 0 : PLANS[this.plan][this.phase === 'focus' ? 0 : 1] * 60; }
  get elapsed() { return this.spent + (this.running ? (Date.now() - this.t0) / 1000 : 0); }
  toggle() { if (this.running) { this.spent = this.elapsed; this.running = false; this._credit(); } else { this.t0 = Date.now(); this.running = true; this.used = true; } }
  skip() { this._credit(); this._next(0); }
  _next(over) { this.phase = this.phase === 'focus' && this.plan !== 'flow' ? 'break' : 'focus'; this.spent = 0; this.credited = 0; this.nudged = 0; this.t0 = Date.now() - over * 1000; }
  _credit(cap = Infinity) { // minutes focused today
    if (this.phase !== 'focus') return; const day = new Date().toDateString(), F = this.S.focus && this.S.focus.day === day ? this.S.focus : { day, sec: 0 };
    const e = Math.min(this.elapsed, cap); F.sec += Math.max(0, e - this.credited); this.credited = Math.max(this.credited, e); this.S.focus = F; this.save();
  }
  tick() {
    if (!this.running) return;
    const L = this.length, e = this.elapsed;
    if (L && e >= L) { this._credit(L); const over = e - L; this._next(over < 5 ? over : 0); this.onPhase(this.phase); } // if the laptop slept through it, start the next part fresh
    else if (!L && e - this.nudged > 75 * 60) { this.nudged = e; this.onPhase('stretch'); }
    if (this.elapsed - this.credited > 30) this._credit();
  }
  get text() { const L = this.length; return clockText(L ? Math.max(0, Math.ceil(L - this.elapsed)) : this.elapsed); }
  get label() { return this.phase === 'break' ? 'Break' : this.plan === 'flow' ? 'Flow' : 'Focus'; }
  get today() { const F = this.S.focus; return F && F.day === new Date().toDateString() ? Math.floor(F.sec / 60) : 0; }
}

function segment(box, opts, cur, fn) {
  box.innerHTML = ''; box.className = 'seg';
  for (const [v, label] of opts) { const b = el('button', v === cur ? 'on' : '', label); b.setAttribute('aria-pressed', v === cur); b.onclick = () => { for (const o of box.children) { o.className = o === b ? 'on' : ''; o.setAttribute('aria-pressed', o === b); } fn(v); }; box.appendChild(b); }
}
const row = (label, node) => { const l = el('label', 'line'); l.append(el('span', '', label), node); return l; };
const slider = (v, min, max, step, fn) => { const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = v; i.oninput = () => fn(parseFloat(i.value)); return i; };
const check = (v, fn) => { const i = el('input'); i.type = 'checkbox'; i.checked = v; i.onchange = () => fn(i.checked); return i; };

export class StudyUI {
  // api: { S, save, sound, setRain, setSky, setCam, setCalm, setDim, setSaver, setSpeed, setCycle, toggleStudy, pop, isStudy }
  constructor(api) {
    this.api = api; const { S, save, sound } = api;
    this.timer = new FocusTimer(S, save, (p) => { sound.chime(); this.flash(p === 'break' ? 'Time for a break' : p === 'stretch' ? 'You\u2019ve been at it a while. Stretch?' : 'Back to focus'); });
    S.tasks = Array.isArray(S.tasks) ? S.tasks : [];
    this.panels = { sounds: $('pSounds'), scene: $('pScene'), timer: $('pTimer'), tasks: $('pTasks') };
    for (const b of $('dock').querySelectorAll('[data-p]')) b.onclick = () => this.open(b.dataset.p);
    $('dStudy').onclick = () => api.toggleStudy(); $('dPop').onclick = () => api.pop();
    let last = 0; const wake = () => { last = performance.now(); document.body.classList.remove('idle'); };
    for (const e of ['pointermove', 'pointerdown', 'focusin']) addEventListener(e, wake, { passive: true });
    addEventListener('keydown', (e) => { if (e.key === 'Tab') wake(); });
    setInterval(() => { if (performance.now() - last > 3000 && !this.current && !(document.activeElement && document.activeElement.tagName === 'INPUT')) document.body.classList.add('idle'); }, 500);
    $('c').addEventListener('pointerdown', () => { this.open(null); if (document.activeElement) document.activeElement.blur(); });
    this.buildAll();
  }
  open(p) {
    this.current = this.current === p ? null : p;
    for (const k in this.panels) this.panels[k].classList.toggle('hidden', k !== this.current);
    for (const b of $('dock').querySelectorAll('[data-p]')) { b.classList.toggle('on', b.dataset.p === this.current); b.setAttribute('aria-expanded', b.dataset.p === this.current); }
    if (this.current) this['_' + this.current]();
  }
  buildAll() { this._sounds(); this._scene(); this._timer(); this._tasks(); this.tick(); }
  flash(msg) { const n = $('note'); n.textContent = msg; n.classList.add('show'); clearTimeout(this._f); this._f = setTimeout(() => n.classList.remove('show'), 7000); }

  _sounds() {
    const { S, save, sound } = this.api, p = this.panels.sounds; p.innerHTML = ''; p.append(el('h3', '', 'Sounds'));
    const st = el('div'); segment(st, Object.entries(STATIONS).map(([k, v]) => [k, v.name]), S.station, (v) => { S.station = v; sound.setStation(v); save(); this._now(); }); p.append(row('Station', st));
    const now = el('div', 'now'); this.nowEl = el('span'); const nx = el('button', 'small', 'Next song'); nx.onclick = () => sound.nextTrack(); now.append(this.nowEl, nx); p.append(now); this._now();
    for (const [k, name] of MIX) p.append(row(name, slider(sound.mix[k], 0, 1, 0.02, (v) => { sound.setMix(k, v); S.mix = { ...sound.mix }; save(); })));
    const nt = el('div'); segment(nt, [['brown', 'Brown'], ['pink', 'Pink']], S.noiseType, (v) => { S.noiseType = v; sound.setNoise(v); save(); }); p.append(row('Noise type', nt));
    p.append(row('Quiet breaks between songs', check(S.gaps, (v) => { S.gaps = sound.gaps = v; save(); })));
  }
  _now() { if (!this.nowEl) return; const t = this.api.sound.playing; this.nowEl.textContent = this.api.S.station === 'off' ? 'Just the outdoors' : t ? `${t[1]} \u2014 ${t[2]}` : 'Starts when you ride'; }

  _scene() {
    const a = this.api, { S } = a, p = this.panels.scene; p.innerHTML = ''; p.append(el('h3', '', 'Scene'));
    const seg = (label, opts, cur, fn) => { const d = el('div'); segment(d, opts, cur, fn); p.append(row(label, d)); };
    seg('View', [[4, 'Drift'], [0, 'Chase'], [5, 'Window'], [2, 'Cockpit']], a.cam(), (v) => a.setCam(v));
    seg(a.snowy() ? 'Snowfall' : 'Rain', [['off', 'Off'], ['auto', 'Comes & goes'], ['light', 'Light'], ['steady', 'Steady'], ['heavy', 'Heavy']], S.rain, (v) => a.setRain(v));
    seg('Sky', [['dawn', 'Dawn'], ['day', 'Day'], ['sunset', 'Sunset'], ['night', 'Night']], S.sky, (v) => a.setSky(v));
    p.append(row('Slow day and night', check(S.cycle, (v) => a.setCycle(v))));
    p.append(row('Study speed', slider(S.studySpeed, 0.14, 0.6, 0.02, (v) => a.setSpeed(v))));
    p.append(row('Calm camera when riding', check(S.calm, (v) => a.setCalm(v))));
    p.append(row('Dim the picture', slider(S.dim, 0, 0.8, 0.05, (v) => a.setDim(v))));
    p.append(row('Battery saver', check(S.saver, (v) => a.setSaver(v))));
  }

  _timer() {
    const T = this.timer, p = this.panels.timer; p.innerHTML = ''; p.append(el('h3', '', 'Focus timer'));
    const s = el('div'); segment(s, [['25/5', '25 / 5'], ['50/10', '50 / 10'], ['90/15', '90 / 15'], ['flow', 'Flow']], T.plan, (v) => { T.setPlan(v); this._timer(); }); p.append(s);
    p.append(el('p', 'dim', T.plan === 'flow' ? 'Counts up. Stop whenever you like; there\u2019s a gentle nudge after 75 minutes.' : 'Minutes of focus, then minutes of break. A soft chime marks each change.'));
    const b = el('div', 'btns'), go = el('button', 'primary', T.running ? 'Pause' : T.spent ? 'Continue' : 'Start'); go.onclick = () => { T.toggle(); this.tick(); this._timer(); }; b.append(go);
    if (T.used && T.plan !== 'flow') { const k = el('button', '', T.phase === 'focus' ? 'Skip to break' : 'Skip break'); k.onclick = () => { T.skip(); this.tick(); this._timer(); }; b.append(k); }
    const r = el('button', '', 'Reset'); r.onclick = () => { T._credit(); T.reset(); this.tick(); this._timer(); }; b.append(r); p.append(b);
    p.append(el('p', 'dim', `Focused today: ${T.today} min`));
  }

  _tasks() {
    const { S, save } = this.api, p = this.panels.tasks; p.innerHTML = ''; p.append(el('h3', '', 'To do'));
    S.tasks.forEach((t, i) => {
      const l = el('div', 'task' + (t.done ? ' done' : '')), c = check(t.done, (v) => { t.done = v; save(); l.classList.toggle('done', v); }), x = el('button', 'x', '\u00d7'); c.setAttribute('aria-label', t.text); x.setAttribute('aria-label', 'Remove ' + t.text);
      x.onclick = () => { S.tasks.splice(i, 1); save(); this._tasks(); }; l.append(c, el('span', '', t.text), x); p.append(l);
    });
    if (S.tasks.length < 6) { const i = el('input', 'add'); i.placeholder = S.tasks.length ? 'Add another' : 'What are you working on?'; i.maxLength = 80; i.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter' && i.value.trim()) { S.tasks.push({ text: i.value.trim(), done: false }); save(); this._tasks(); this.panels.tasks.querySelector('.add')?.focus(); } if (e.key === 'Escape') { i.blur(); this.open(null); } }; p.append(i); }
  }

  tick() {
    const T = this.timer, was = T.phase; T.tick();
    if (was !== T.phase && this.current === 'timer') this._timer();
    const show = T.used, c = $('clock'); c.classList.toggle('hidden', !show || document.body.classList.contains('menuing'));
    if (show) { $('clockT').textContent = T.text; $('clockL').textContent = T.running ? T.label : 'Paused'; c.style.setProperty('--p', T.length ? Math.min(1, T.elapsed / T.length) : 0); }
    const title = T.used && T.running ? `${T.text} ${T.label} \u00b7 Speeder Roads` : 'Speeder Roads \u2014 endless hover-speeder rides'; if (document.title !== title) document.title = title;
    if (this.mini) this.mini.textContent = show ? T.text : '';
  }
}
