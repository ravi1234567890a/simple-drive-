// Keyboard, gamepad, touchscreen and mouse-drag camera input.
export class Input {
  constructor(canvas) {
    this.keys = new Set();
    this.throttle = 0; this.brake = 0; this.steer = 0; this.boost = false; this.hop = false;
    this.dragging = false; this.dragDX = 0; this.dragDY = 0;
    this.touch = { left: 0, right: 0, gas: 0, brake: 0, boost: 0 };
    this.handlers = {};
    this.anyDrive = false;
    addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      const k = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(k)) e.preventDefault();
      if (!this.keys.has(k)) this._press(k);
      this.keys.add(k);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    let lx = 0, ly = 0;
    canvas.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { this.dragging = true; lx = e.clientX; ly = e.clientY; } });
    addEventListener('pointermove', (e) => { if (this.dragging) { this.dragDX += e.clientX - lx; this.dragDY += e.clientY - ly; lx = e.clientX; ly = e.clientY; } });
    addEventListener('pointerup', () => { this.dragging = false; });
    this.gpPrev = {};
  }
  on(name, fn) { this.handlers[name] = fn; }
  _press(k) {
    const map = { KeyC: 'camera', KeyT: 'autopilot', KeyH: 'hud', KeyP: 'photo', Escape: 'pause', KeyF: 'fullscreen', KeyM: 'music', BracketLeft: 'timeBack', BracketRight: 'timeFwd', KeyQ: 'timeBack', KeyE: 'timeFwd', KeyJ: 'jump', KeyN: 'night', KeyR: 'respawn', KeyL: 'lane', KeyB: 'study', KeyO: 'rain', Enter: 'shoot' };
    if (k === 'Space') this.hop = true;
    if (map[k] && this.handlers[map[k]]) this.handlers[map[k]]();
  }
  bindTouch(el) {
    const set = (name, v) => (e) => { e.preventDefault(); this.touch[name] = v; };
    for (const b of el.querySelectorAll('[data-t]')) {
      const n = b.dataset.t;
      b.addEventListener('pointerdown', set(n, 1)); b.addEventListener('pointerup', set(n, 0));
      b.addEventListener('pointercancel', set(n, 0)); b.addEventListener('pointerleave', set(n, 0));
    }
  }
  poll() {
    const K = this.keys;
    let thr = (K.has('KeyW') || K.has('ArrowUp')) ? 1 : 0;
    let brk = (K.has('KeyS') || K.has('ArrowDown')) ? 1 : 0;
    let st = ((K.has('KeyD') || K.has('ArrowRight')) ? 1 : 0) - ((K.has('KeyA') || K.has('ArrowLeft')) ? 1 : 0);
    let boost = K.has('ShiftLeft') || K.has('ShiftRight');
    const T = this.touch;
    thr = Math.max(thr, T.gas); brk = Math.max(brk, T.brake); st += T.right - T.left; boost = boost || !!T.boost;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      const ax = gp.axes[0] || 0;
      if (Math.abs(ax) > 0.12) st += ax;
      const rt = gp.buttons[7] ? gp.buttons[7].value : 0, lt = gp.buttons[6] ? gp.buttons[6].value : 0;
      thr = Math.max(thr, rt); brk = Math.max(brk, lt);
      if (gp.buttons[0] && gp.buttons[0].pressed) boost = true;
      const btn = (i, name) => { const p = gp.buttons[i] && gp.buttons[i].pressed; if (p && !this.gpPrev[i] && this.handlers[name]) this.handlers[name](); this.gpPrev[i] = p; };
      btn(3, 'camera'); btn(2, 'autopilot'); btn(9, 'pause');
      if (gp.buttons[1] && gp.buttons[1].pressed) this.hop = true;
      const rx = gp.axes[2] || 0, ry = gp.axes[3] || 0;
      if (Math.abs(rx) > 0.15 || Math.abs(ry) > 0.15) { this.dragDX += rx * 12; this.dragDY += ry * 8; }
    }
    this.throttle = Math.min(1, thr); this.brake = Math.min(1, brk);
    this.steer = Math.max(-1, Math.min(1, st)); this.boost = boost;
    this.anyDrive = this.throttle > 0 || this.brake > 0 || Math.abs(this.steer) > 0.05;
  }
}
