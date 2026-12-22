import test from 'node:test';
import assert from 'node:assert/strict';
import { Progress } from '../src/progress/core.js';
import { DrivingRewards } from '../src/progress/driving.js';
import { ACHIEVEMENTS, CHAPTERS, DAILIES, xpForLevel, MAX_LEVEL } from '../src/progress/content.js';
import { decode } from '../src/progress/save.js';

class Store {
  constructor() { this.m = new Map(); this.full = false; }
  getItem(k) { return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) { if (this.full) throw new Error('full'); this.m.set(k, String(v)); }
  removeItem(k) { this.m.delete(k); }
}
const MAIN = 'speederroads.save.1';
const at = (y, m, d) => { const c = { t: new Date(y, m - 1, d, 12).getTime() }; return Object.assign(() => c.t, { set: (a, b, e) => { c.t = new Date(a, b - 1, e, 12).getTime(); } }); };
const fresh = () => { const store = new Store(), now = at(2027, 1, 10); return { store, now, p: new Progress(store, now) }; };
const planet = { id: 'tashari', name: 'Tashari' };
const vehicle = (o = {}) => ({ speed: 50, hit: 0, airborne: 0, boosting: false, pos: { x: 0, z: 0 }, ...o });

test('money: earning, spending and fines', () => {
  const { p } = fresh();
  assert.equal(p.earn({ credits: 100, xp: 0 }), 100);
  assert.equal(p.spend(101), false); assert.equal(p.credits, 100);
  assert.equal(p.spend(NaN), false); assert.equal(p.spend(-5), false);
  assert.equal(p.spend(40), true); assert.equal(p.credits, 60);
  assert.equal(p.fine(500), 60); assert.equal(p.credits, 0);
  assert.equal(p.earn({ credits: NaN }), 0); assert.equal(p.credits, 0);
});

test('levels rise with XP and stop at the top', () => {
  const { p } = fresh(), levels = [];
  p.on('level', (e) => levels.push(e.level));
  p.earn({ xp: xpForLevel(4) });
  assert.deepEqual(levels, [2, 3, 4]); assert.equal(p.perkPoints, 1);
  p.earn({ xp: 1e9 }); assert.equal(p.level, MAX_LEVEL); assert.equal(p.levelProgress, 1);
});

test('perks cost points, change pay and can be taken back', () => {
  const { p } = fresh();
  assert.equal(p.buyPerk('contract'), false);
  p.earn({ xp: xpForLevel(12) });
  for (let i = 0; i < 3; i++) assert.equal(p.buyPerk('contract'), true);
  assert.equal(p.buyPerk('contract'), false); assert.equal(p.perkPoints, 1);
  assert.equal(p.earn({ credits: 1000, source: 'event' }), 1150); assert.equal(p.earn({ credits: 1000 }), 1000);
  p.resetPerks(); assert.equal(p.perkPoints, 4 + (Math.floor(p.level / 3) - 4));
});

test('progress survives a reload', () => {
  const { p, store, now } = fresh();
  p.earn({ credits: 777, xp: 0 }); p.own('ship:x'); p.slice('garage', { a: 1 }).a = 5; p.event('town', { name: 'Dunerest', planet: 'tashari' });
  p.flush();
  const q = new Progress(store, now);
  assert.equal(q.credits, p.credits); assert.ok(q.owns('ship:x')); assert.equal(q.slice('garage', { a: 1, b: 2 }).a, 5); assert.equal(q.slice('garage', { b: 2 }).b, 2);
  assert.equal(q.stat('towns'), 1);
});

test('a damaged save falls back to the backup', () => {
  const { p, store, now } = fresh();
  p.earn({ credits: 500, xp: 0 }); p.flush();
  new Progress(store, now); // opening the game makes the backup
  store.setItem(MAIN, store.getItem(MAIN).slice(0, -20));
  const q = new Progress(store, now);
  assert.equal(q.credits, 500); assert.equal(q.file.recovered, true);
});

test('when both copies are damaged the text is set aside', () => {
  const { store, now } = fresh();
  store.setItem(MAIN, 'garbage');
  assert.equal(new Progress(store, now).credits, 0); assert.equal(store.getItem(MAIN + '.damaged'), 'garbage');
});

test('a save from a newer version is never overwritten', () => {
  const { store, now } = fresh();
  const text = JSON.stringify({ game: 'speeder-roads', v: 999, at: 0, sum: '', body: '{}' });
  store.setItem(MAIN, text);
  const p = new Progress(store, now); p.earn({ credits: 5 }); p.flush();
  assert.equal(store.getItem(MAIN), text); assert.equal(p.file.blocked, 'newer');
});

test('full storage is reported and the next save tries again', () => {
  const { p, store } = fresh(); const seen = []; p.on('saving', (w) => seen.push(w));
  store.full = true; p.earn({ credits: 5 }); p.flush();
  store.full = false; p.earn({ credits: 5 }); p.flush();
  assert.deepEqual(seen, ['storage', null]); assert.ok(store.getItem(MAIN));
});

test('nonsense inside a save is cleaned up', () => {
  const { p, store, now } = fresh();
  p.data.credits = -50; p.data.stats.km = 'x'; p.data.career = null; p.data.perks = { haul: 99, nope: 3 }; p.data.daily = { day: '2027-01-10', list: [{ id: 'nope' }] };
  p.dirty = true; p.flush();
  const q = new Progress(store, now);
  assert.equal(q.credits, 0); assert.equal(q.stat('km'), 0); assert.deepEqual(q.data.perks, { haul: 3 }); assert.equal(q.chapter.id, CHAPTERS[0].id);
  assert.equal(q.today().length, 3);
});

test('export and import, slots and delete', () => {
  const { p, store, now } = fresh();
  p.earn({ credits: 900, xp: 0 }); const text = p.exportText(); assert.equal(decode(text).data.credits, 900);
  p.useSlot(2);
  const two = new Progress(store, now); assert.equal(two.credits, 0); assert.equal(two.file.slot, 2); assert.equal(two.file.peek(1).data.credits, 900);
  assert.throws(() => two.importText('hello'), /not a Speeder Roads save/); assert.throws(() => two.importText(text.replace('900', '901')), /damaged/);
  two.importText(text); two.earn({ credits: 50 }); two.flush(); // the page reloads after an import, so late saves are ignored
  const again = new Progress(store, now); assert.equal(again.credits, 900);
  again.eraseSlot(); again.earn({ credits: 5 }); again.flush(); assert.equal(new Progress(store, now).credits, 0);
});

test('chapters: goals count from the start of their chapter, pay once and open the next chapter', () => {
  const { p } = fresh(), chapters = []; p.on('chapter', (e) => chapters.push(e.done.id));
  p.add('manualKm', 12); p.best('topSpeed', 260); p.best('bestClean', 4); p._check();
  assert.deepEqual(chapters, ['first']); assert.equal(p.chapter.id, 'courier');
  assert.equal(p.goalState(p.chapter.goals[0]).have, 0);
  const money = p.credits; p._check(); assert.equal(p.credits, money);
  p.add('manualKm', 5); assert.equal(p.goalState(p.chapter.goals[0]).have, 5);
});

test('daily challenges: same all day, new the next day, and a streak that breaks', () => {
  const { p, now } = fresh();
  const finish = () => { for (const t of p.today()) p.add(DAILIES.find((d) => d.id === t.id).stat, t.target); p._check(); };
  const first = p.today().map((t) => t.id); assert.deepEqual(p.today().map((t) => t.id), first); assert.equal(new Set(first).size, 3);
  finish(); assert.equal(p.streakDays, 1); assert.ok(p.today().every((t) => t.done)); assert.equal(p.stat('dailies'), 3);
  now.set(2027, 1, 11); assert.ok(p.today().every((t) => !t.done)); finish(); assert.equal(p.streakDays, 2);
  now.set(2027, 1, 13); assert.equal(p.streakDays, 0); finish(); assert.equal(p.streakDays, 1); assert.equal(p.stat('bestStreak'), 2);
});

test('every goal, challenge and achievement uses a real statistic and a unique id', () => {
  const { p } = fresh(), known = new Set([...Object.keys(p.data.stats), 'level', 'towns', 'planets', 'planets20']);
  const all = [...ACHIEVEMENTS, ...DAILIES, ...CHAPTERS.flatMap((c) => c.goals)];
  for (const x of all) assert.ok(known.has(x.stat), x.id);
  for (const list of [ACHIEVEMENTS, DAILIES, CHAPTERS.flatMap((c) => c.goals)]) assert.equal(new Set(list.map((x) => x.id)).size, list.length);
  for (const c of CHAPTERS) assert.ok(c.need <= c.goals.length);
});

test('driving pays only when the player is driving', () => {
  const { p } = fresh(), d = new DrivingRewards(p);
  for (let i = 0; i < 1000; i++) d.update(0.1, { vehicle: vehicle(), planet, manual: false });
  assert.equal(p.stat('earned'), 0); assert.ok(p.stat('km') > 4.9);
  for (let i = 0; i < 1000; i++) d.update(0.1, { vehicle: vehicle(), planet, manual: true, night: true });
  assert.ok(p.credits > 400); assert.ok(p.stat('nightKm') > 4.9); assert.equal(d.multiplier, 2.5);
  d.update(0.1, { vehicle: vehicle({ hit: 0.8 }), planet, manual: true }); assert.equal(d.multiplier, 1); assert.equal(p.stat('crashes'), 1);
});

test('near misses: close passes count, wide passes and contact do not, and outside reports take over', () => {
  const pass = (d, side) => { const v = vehicle(), car = { len: 6, g: { position: { x: side, z: -40 } } }; for (let z = -40; z < 40; z += 2) { car.g.position.z = z; d.update(0.02, { vehicle: v, traffic: { cars: [car] }, planet, manual: true }); } };
  const { p } = fresh(), d = new DrivingRewards(p);
  pass(d, 6.4); assert.equal(p.stat('nearMisses'), 0);
  pass(d, 2); assert.equal(p.stat('nearMisses'), 0);
  pass(d, 4.6); assert.equal(p.stat('nearMisses'), 1);
  p.event('nearMiss'); assert.equal(p.stat('nearMisses'), 2);
  pass(d, 4.6); assert.equal(p.stat('nearMisses'), 2);
});

test('ten minutes of good free driving pays about 1,500 cr before goals and achievements', () => {
  const { p } = fresh(), d = new DrivingRewards(p); let got = 0;
  p.on('credits', (e) => { if (['Distance', 'Near miss'].includes(e.reason)) got += e.change; });
  for (let i = 0; i < 6000; i++) { d.update(0.1, { vehicle: vehicle({ speed: 60, hit: i % 1500 === 1499 ? 0.6 : 0 }), planet, manual: true }); if (i % 300 === 299) p.event('nearMiss'); }
  console.log('free driving, 10 min:', got); assert.ok(got > 1100 && got < 2200, String(got));
});
