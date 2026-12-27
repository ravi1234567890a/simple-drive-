// Keyboard, gamepad, touchscreen and mouse-drag camera input.
export class Input {
  constructor(canvas) {
    this.keys = new Set();
    this.throttle = 0; this.brake = 0; this.steer = 0; this.boost = false; this.hop = false;
    this.dragging = false; this.dragDX = 0; this.dragDY = 0;
    this.touch = { gas: 0, brake: 0, steer: 0, boost: false }; // filled in by touch.js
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
    // drag the view with the mouse or a finger; two fingers pinch (zoom in photo mode)
    const pts = new Map(), gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    canvas.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.dragging = true; });
    addEventListener('pointermove', (e) => {
      const p = pts.get(e.pointerId); if (!p) return;
      const two = pts.size === 2, g = two ? gap() : 0;
      if (!two) { this.dragDX += e.clientX - p.x; this.dragDY += e.clientY - p.y; }
      p.x = e.clientX; p.y = e.clientY;
      if (two && g > 0 && this.handlers.pinch) this.handlers.pinch(g / Math.max(1, gap()));
    });
    const up = (e) => { pts.delete(e.pointerId); this.dragging = pts.size > 0; };
    addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('blur', () => { pts.clear(); this.dragging = false; });
    this.gpPrev = {};
  }
  on(name, fn) { this.handlers[name] = fn; }
  _press(k) {
    const map = { KeyC: 'camera', KeyT: 'autopilot', KeyH: 'hud', KeyP: 'photo', Escape: 'pause', KeyF: 'fullscreen', KeyM: 'music', BracketLeft: 'timeBack', BracketRight: 'timeFwd', KeyQ: 'timeBack', KeyE: 'timeFwd', KeyJ: 'jump', KeyN: 'night', KeyR: 'respawn', KeyL: 'lane', KeyB: 'study', KeyO: 'rain', Enter: 'shoot' };
    if (k === 'Space') this.hop = true;
    if (map[k] && this.handlers[map[k]]) this.handlers[map[k]]();
  }
  poll() {
    const K = this.keys;
    let thr = (K.has('KeyW') || K.has('ArrowUp')) ? 1 : 0;
    let brk = (K.has('KeyS') || K.has('ArrowDown')) ? 1 : 0;
    let st = ((K.has('KeyD') || K.has('ArrowRight')) ? 1 : 0) - ((K.has('KeyA') || K.has('ArrowLeft')) ? 1 : 0);
    let boost = K.has('ShiftLeft') || K.has('ShiftRight');
    const T = this.touch;
    thr = Math.max(thr, T.gas); brk = Math.max(brk, T.brake); st += T.steer; boost = boost || !!T.boost;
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
