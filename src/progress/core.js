// The player's progress: money, levels, perks, career chapters, daily challenges, achievements and statistics.
// No DOM in here, so it can be tested in Node. The screen is in ui.js and driving bonuses are in driving.js.
import { SaveFile, encode, decode } from './save.js';
import { MAX_LEVEL, xpForLevel, rankFor, PAY, PERKS, PERK_RANKS, PERK_EVERY, CHAPTERS, DAILIES, dailyPay, STREAK_BONUS, STREAK_MAX, ACHIEVEMENTS } from './content.js';

const newStats = () => ({
  km: 0, manualKm: 0, playTime: 0, topSpeed: 0, nightKm: 0, wetKm: 0, boostKm: 0, bestClean: 0, crashes: 0,
  nearMisses: 0, airTime: 0, bestAir: 0, driftTime: 0, townVisits: 0, eventsWon: 0, eventsPlayed: 0, golds: 0, silvers: 0, bronzes: 0,
  escapes: 0, takedowns: 0, busted: 0, photos: 0, shipsBought: 0, partsBought: 0, paintsBought: 0, earned: 0, spent: 0, fines: 0, dailies: 0, bestStreak: 0,
});
export const newSave = () => ({
  credits: 0, xp: 0, stats: newStats(), towns: [], planetKm: {}, owned: [], perks: {}, achievements: {},
  career: { chapter: 0, from: {}, done: [] }, daily: null, streak: { days: 0, last: '' }, slices: {},
});
const num = (v) => (Number.isFinite(v) ? v : 0);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const strings = (v) => (Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === 'string'))] : []);

// Fills gaps and drops nonsense, so a hand-edited or older save can't break the game
function clean(raw) {
  const d = newSave(), r = obj(raw);
  d.credits = Math.max(0, Math.floor(num(r.credits))); d.xp = Math.max(0, Math.floor(num(r.xp)));
  for (const k in d.stats) d.stats[k] = Math.max(0, num(obj(r.stats)[k]));
  d.towns = strings(r.towns); d.owned = strings(r.owned);
  for (const [k, v] of Object.entries(obj(r.planetKm))) d.planetKm[k] = Math.max(0, num(v));
  for (const p of PERKS) { const n = Math.floor(num(obj(r.perks)[p.id])); if (n > 0) d.perks[p.id] = Math.min(PERK_RANKS, n); }
  for (const a of ACHIEVEMENTS) if (obj(r.achievements)[a.id]) d.achievements[a.id] = num(r.achievements[a.id]) || 1;
  const c = obj(r.career);
  d.career = { chapter: Math.min(CHAPTERS.length, Math.max(0, Math.floor(num(c.chapter)))), from: obj(c.from), done: strings(c.done) };
  const day = obj(r.daily);
  if (typeof day.day === 'string' && Array.isArray(day.list)) d.daily = { day: day.day, list: day.list.filter((x) => DAILIES.some((t) => t.id === obj(x).id)).map((x) => ({ id: x.id, target: num(x.target), pay: num(x.pay), from: num(x.from), done: !!x.done })) };
  if (d.daily && d.daily.list.length !== 3) d.daily = null; // picked again
  d.streak = { days: Math.floor(num(obj(r.streak).days)), last: String(obj(r.streak).last || '') };
  d.slices = obj(r.slices);
  return d;
}

export const dayKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export class Progress {
  constructor(storage, now = () => Date.now()) {
    this.now = now; this.handlers = {}; this.file = new SaveFile(storage, now);
    this.data = clean(this.file.load());
    this.dirty = false; this._timer = null; this._checking = false; this._frozen = false;
    this._startChapter();
  }

  // ---------- events ----------
  on(name, fn) { (this.handlers[name] = this.handlers[name] || []).push(fn); return () => { this.handlers[name] = this.handlers[name].filter((f) => f !== fn); }; }
  emit(name, data) { for (const fn of this.handlers[name] || []) { try { fn(data); } catch (e) { console.error(e); } } }

  // ---------- saving ----------
  save() { // soon: several changes in a row are written once
    this.dirty = true;
    if (this._timer === null) { this._timer = setTimeout(() => this.flush(), 1500); if (this._timer.unref) this._timer.unref(); }
  }
  flush() {
    clearTimeout(this._timer); this._timer = null;
    if (!this.dirty || this._frozen) return;
    const before = this.file.blocked;
    if (this.file.write(this.data)) this.dirty = false;
    if (this.file.blocked !== before) this.emit('saving', this.file.blocked);
  }
  slice(name, defaults = {}) { // a plain object other parts of the game keep inside the save
    const s = this.data.slices;
    s[name] = { ...defaults, ...obj(s[name]) };
    return s[name];
  }
  putSlice(name, value) { this.data.slices[name] = value; this.save(); }
  exportText() { return encode(this.data, this.now()); }
  // These three change which save is in use, so the page has to be loaded again afterwards.
  importText(text) { // throws if the text is not a save
    const data = clean(decode(text).data);
    if (this.file.blocked === 'other-tab' || this.file.blocked === 'newer') throw new Error('Saving is off right now, so nothing was loaded.');
    this.flush();
    if (!this.file.write(data)) throw new Error('This browser is not letting the game save.');
    this._frozen = true;
  }
  useSlot(slot) { this.flush(); this.file.use(slot); this._frozen = true; }
  eraseSlot() { this._frozen = true; this.file.erase(); }

  // ---------- money and levels ----------
  get credits() { return this.data.credits; }
  get xp() { return this.data.xp; }
  get level() { let n = 1; while (n < MAX_LEVEL && this.data.xp >= xpForLevel(n + 1)) n++; return n; }
  get rank() { return rankFor(this.level); }
  get levelProgress() { const n = this.level; return n >= MAX_LEVEL ? 1 : (this.data.xp - xpForLevel(n)) / (xpForLevel(n + 1) - xpForLevel(n)); }

  // xp defaults to a quarter of the credits. `quiet` leaves out the on-screen note.
  // `source: 'event'` marks pay from races and missions, which the Contractor perk raises.
  earn({ credits = 0, xp, reason = '', quiet = false, source } = {}) {
    credits = Math.max(0, Math.round(num(credits) * (source === 'event' ? this.boost('contract') : 1)));
    const gained = Math.max(0, Math.round((xp === undefined ? credits / 4 : num(xp)) * this.boost('student'))), before = this.level;
    this.data.credits += credits; this.data.xp += gained; this.data.stats.earned += credits;
    this.save();
    this.emit('credits', { credits: this.data.credits, change: credits, xp: gained, reason, quiet });
    for (let n = before + 1; n <= this.level; n++) this.emit('level', { level: n, rank: rankFor(n), perk: n % PERK_EVERY === 0 });
    this._check();
    return credits;
  }
  canAfford(price) { return Number.isFinite(price) && price >= 0 && this.data.credits >= price; }
  spend(price, reason = '') {
    price = Math.ceil(price);
    if (!this.canAfford(price)) return false;
    this.data.credits -= price; this.data.stats.spent += price; this.save();
    this.emit('credits', { credits: this.data.credits, change: -price, xp: 0, reason, quiet: true });
    return true;
  }
  fine(amount, reason = 'Fine') {
    const taken = Math.min(this.data.credits, Math.max(0, Math.round(num(amount) * (2 - this.boost('lawyer')))));
    if (taken) { this.data.credits -= taken; this.data.stats.fines += taken; this.save(); this.emit('credits', { credits: this.data.credits, change: -taken, xp: 0, reason, quiet: false }); }
    return taken;
  }
  own(id) { if (!this.owns(id)) { this.data.owned.push(id); this.save(); } }
  owns(id) { return this.data.owned.includes(id); }
  // The same balance in the shape the garage asks for
  get wallet() {
    const p = this;
    return { get balance() { return p.credits; }, spend: (n, why) => p.spend(n, why), earn: (n, why) => p.earn({ credits: n, reason: why }), onChange: (fn) => p.on('credits', () => fn(p.credits)) };
  }

  // ---------- perks ----------
  perk(id) { return this.data.perks[id] || 0; }
  boost(id) { return 1 + (this.perk(id) * PERKS.find((p) => p.id === id).per) / 100; }
  get perkPoints() { return Math.floor(this.level / PERK_EVERY) - Object.values(this.data.perks).reduce((s, n) => s + n, 0); }
  buyPerk(id) {
    if (this.perkPoints < 1 || !PERKS.some((p) => p.id === id) || this.perk(id) >= PERK_RANKS) return false;
    this.data.perks[id] = this.perk(id) + 1; this.save(); return true;
  }
  resetPerks() { this.data.perks = {}; this.save(); }

  // ---------- statistics ----------
  stat(name) {
    if (name === 'level') return this.level;
    if (name === 'towns') return this.data.towns.length;
    if (name === 'planets') return Object.values(this.data.planetKm).length;
    if (name === 'planets20') return Object.values(this.data.planetKm).filter((km) => km >= 20).length;
    return this.data.stats[name] || 0;
  }
  add(name, n = 1) { this.data.stats[name] += n; }
  best(name, v) { if (v > this.data.stats[name]) this.data.stats[name] = v; }

  // Things that happened in the game. Unknown names are ignored, so other code can send more than we use.
  event(name, e = {}) {
    if (name === 'nearMiss') this.add('nearMisses');
    else if (name === 'crash') this.add('crashes');
    else if (name === 'photo') this.add('photos');
    else if (name === 'busted') this.add('busted');
    else if (name === 'escape') { this.add('escapes'); this.earn({ credits: e.bounty === undefined ? PAY.escape * Math.max(1, num(e.stars)) : e.bounty, reason: 'Escaped the police' }); }
    else if (name === 'takedown') { this.add('takedowns'); this.earn({ credits: PAY.takedown * Math.max(1, num(e.level)), reason: 'Patrol wrecked' }); }
    else if (name === 'buy') { const k = { ship: 'shipsBought', part: 'partsBought', paint: 'paintsBought' }[e.what]; if (k) this.add(k); }
    else if (name === 'mission') { this.add('eventsPlayed'); if (e.won) { this.add('eventsWon'); const k = { gold: 'golds', silver: 'silvers', bronze: 'bronzes' }[e.medal]; if (k) this.add(k); } }
    else if (name === 'planet') {
      if (e.id && !(e.id in this.data.planetKm)) { this.data.planetKm[e.id] = 0; this.earn({ credits: PAY.planet * this.boost('scout'), reason: `New planet: ${e.name || e.id}` }); }
    } else if (name === 'town') {
      this.add('townVisits'); const id = `${e.planet}/${e.name}`;
      if (!this.data.towns.includes(id)) { this.data.towns.push(id); this.earn({ credits: PAY.town * this.boost('scout'), reason: `New town: ${e.name}` }); }
    } else { this.emit(name, e); return; }
    this.emit(name, e);
    this.save(); this._check();
  }

  // ---------- career, daily challenges, achievements ----------
  get chapter() { return CHAPTERS[this.data.career.chapter] || null; }
  _startChapter() {
    const ch = this.chapter, from = this.data.career.from;
    if (ch) for (const g of ch.goals) if (!g.total && !Number.isFinite(from[g.id])) from[g.id] = this.stat(g.stat);
  }
  goalState(g) {
    const done = this.data.career.done.includes(g.id);
    const have = done ? g.target : Math.max(0, this.stat(g.stat) - (g.total ? 0 : num(this.data.career.from[g.id])));
    return { have: Math.min(g.target, have), target: g.target, done: done || have >= g.target };
  }
  chapterDone(ch) { return ch.goals.filter((g) => this.data.career.done.includes(g.id)).length; }

  today() {
    const day = dayKey(new Date(this.now()));
    if (!this.data.daily || this.data.daily.day !== day) {
      let seed = 0; for (const c of day) seed = Math.imul(seed ^ c.charCodeAt(0), 0x5bd1e995) >>> 0;
      const pool = [...DAILIES], list = [], level = this.level;
      while (list.length < 3) {
        seed = (Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) + 0x9e3779b9) >>> 0;
        const t = pool.splice(seed % pool.length, 1)[0];
        list.push({ id: t.id, target: Math.round(t.base + t.step * (level - 1)), pay: dailyPay(level), from: this.stat(t.stat), done: false });
      }
      this.data.daily = { day, list }; this.save();
    }
    return this.data.daily.list.map((x) => { const t = DAILIES.find((q) => q.id === x.id); return { ...x, text: t.text(x.target), have: x.done ? x.target : Math.min(x.target, Math.max(0, this.stat(t.stat) - x.from)) }; });
  }
  get streakDays() { // 0 once a day has been missed
    const s = this.data.streak, d = new Date(this.now()), today = dayKey(d); d.setDate(d.getDate() - 1);
    return s.last === today || s.last === dayKey(d) ? s.days : 0;
  }

  // Pays for everything that has just been reached. Payouts can reach further goals, so it repeats until nothing changes.
  _check() {
    if (this._checking) return;
    this._checking = true;
    try { while (this._checkOnce()); } finally { this._checking = false; }
  }
  _checkOnce() {
    const D = this.data; let changed = false;
    for (const a of ACHIEVEMENTS) if (!D.achievements[a.id] && this.stat(a.stat) >= a.target) {
      D.achievements[a.id] = this.now(); changed = true;
      this.earn({ credits: a.pay, reason: a.name, quiet: true }); this.emit('achievement', a);
    }
    const ch = this.chapter;
    if (ch) {
      for (const g of ch.goals) if (!D.career.done.includes(g.id) && this.goalState(g).done) {
        D.career.done.push(g.id); changed = true;
        this.earn({ credits: g.pay, reason: g.text, quiet: true }); this.emit('goal', g);
      }
      if (this.chapterDone(ch) >= ch.need) {
        D.career.chapter++; changed = true; this._startChapter();
        this.earn({ credits: ch.pay, reason: ch.name, quiet: true }); this.emit('chapter', { done: ch, next: this.chapter });
      }
    }
    for (const t of this.today()) if (!t.done && t.have >= t.target) {
      D.daily.list.find((x) => x.id === t.id).done = true; changed = true; this.add('dailies');
      this.earn({ credits: t.pay, reason: t.text, quiet: true }); this.emit('daily', t);
      if (D.daily.list.every((x) => x.done)) {
        const days = this.streakDays + 1; D.streak = { days, last: D.daily.day }; this.best('bestStreak', days);
        const bonus = STREAK_BONUS * Math.min(days, STREAK_MAX);
        this.earn({ credits: bonus, reason: 'All daily challenges', quiet: true }); this.emit('streak', { days, bonus });
      }
    }
    return changed;
  }
}
