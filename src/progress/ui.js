// The career screen, the money and level readout, and the notes that slide in when something is earned.
// Builds its own elements and styles, so nothing in index.html has to change.
import { progress, driving } from './index.js';
import { CHAPTERS, PERKS, PERK_RANKS, PERK_EVERY, ACHIEVEMENTS, MAX_LEVEL, xpForLevel, STREAK_BONUS, STREAK_MAX } from './content.js';
import { SLOTS } from './save.js';

const CSS = `
#wallet { position: absolute; top: 40px; left: 22px; font-size: 12px; text-shadow: 0 1px 6px rgba(0,0,0,.8); display: grid; gap: 5px; width: 170px; }
#wallet b { font-size: 19px; font-weight: 600; font-variant-numeric: tabular-nums; } #wallet .mult { color: var(--amber); font-weight: 700; margin-left: 8px; }
.pbar { display: block; height: 4px; border-radius: 4px; background: rgba(255,255,255,.2); overflow: hidden; } .pbar i { display: block; height: 100%; background: var(--amber); }
#earned { position: fixed; top: 74px; right: 22px; z-index: 31; display: grid; gap: 6px; justify-items: end; pointer-events: none; }
#earned div { background: rgba(10,14,24,.78); border: 1px solid var(--line); border-radius: 10px; padding: 7px 12px; font-size: 13px; animation: earnIn .25s; max-width: min(320px, 70vw); }
#earned b { color: var(--amber); } #earned .big { border-color: var(--amber); padding: 11px 16px; font-size: 14px; } #earned .loss b { color: #ff8d7a; }
@keyframes earnIn { from { opacity: 0; transform: translateX(16px); } }
#career { position: fixed; inset: 0; z-index: 45; background: #070b14; overflow-y: auto; font-size: 14px; line-height: 1.45; user-select: text; -webkit-user-select: text; }
#career .in { max-width: 980px; margin: 0 auto; padding: clamp(16px, 3vw, 34px); display: grid; gap: 18px; }
#career .top { display: flex; flex-wrap: wrap; gap: 10px 28px; align-items: center; } #career .who { flex: 1 1 240px; display: grid; gap: 5px; } #career .who strong { font-size: 24px; }
#career .cash { font-size: 24px; font-weight: 700; color: var(--amber); font-variant-numeric: tabular-nums; }
#career button { background: rgba(255,255,255,.08); border: 1px solid var(--line); border-radius: 9px; padding: 9px 14px; font-size: 13px; } #career button:hover:not(:disabled) { background: rgba(255,255,255,.15); } #career button:disabled { opacity: .4; cursor: default; }
#career .main { background: var(--amber); color: #1a0e02; font-weight: 700; } #career .main:hover:not(:disabled) { background: #ffc673; }
#career .tabs { display: flex; flex-wrap: wrap; gap: 6px; } #career .tabs [aria-selected=true] { background: rgba(255,179,71,.2); color: var(--amber); border-color: var(--amber); }
#career .page { display: grid; gap: 14px; } #career p { margin: 0; opacity: .85; max-width: 68ch; } #career h4 { margin: 0; font-size: 18px; }
#career .box { grid-template-columns: minmax(0, 1fr); background: rgba(255,255,255,.045); border: 1px solid var(--line); border-radius: 12px; padding: 16px; display: grid; gap: 12px; } #career .box.now { border-color: var(--amber); } #career .box.shut { opacity: .5; }
#career .goal { display: grid; grid-template-columns: 20px 1fr auto; gap: 4px 10px; align-items: baseline; } #career .goal .pbar { grid-column: 2 / 4; } #career .goal.done { opacity: .65; } #career .goal small, #career .fine { opacity: .75; font-size: 12.5px; font-variant-numeric: tabular-nums; }
#career .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; } #career .grid .box { padding: 13px; gap: 6px; align-content: start; }
#career .grid .got { border-color: rgba(255,179,71,.6); } #career .got b { color: var(--amber); } #career .btns { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
#career dl { display: grid; grid-template-columns: 1fr auto; gap: 8px 16px; margin: 0; } #career dt { opacity: .8; } #career dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
#career .warn { border-color: #ff8d7a; }
@media (prefers-reduced-motion: reduce) { #earned div { animation: none; } }
`;

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const n0 = (v) => Math.floor(v).toLocaleString('en-US');
const n1 = (v) => (v < 100 && v % 1 ? (Math.floor(v * 10) / 10).toLocaleString('en-US') : n0(v));
const cr = (v) => n0(v) + ' cr';
const bar = (f) => { const b = el('span', 'pbar'), i = el('i'); i.style.width = Math.min(100, Math.max(0, f * 100)).toFixed(1) + '%'; b.append(i); return b; };
const time = (s) => (s >= 3600 ? `${Math.floor(s / 3600)} h ${Math.floor(s / 60) % 60} min` : `${Math.floor(s / 60)} min`);
const BLOCKED = {
  'other-tab': 'The game is open in another tab, which is now keeping the save. Reload this page to carry on here.',
  newer: 'This save was made by a newer version of the game. Reload to get the latest version. Nothing you do now is saved.',
  storage: 'This browser is not letting the game save. Allow site data or free up some space, or download your save below.',
};
const TABS = [['career', 'Career'], ['daily', 'Daily'], ['perks', 'Perks'], ['achievements', 'Achievements'], ['stats', 'Statistics'], ['saves', 'Saves']];

export class CareerUI {
  // opts: { isQuiet(): true while nothing should pop up, onOpen(), onClose() }
  constructor(opts = {}) {
    this.opts = opts; this.tab = 'career'; this.shown = '';
    const st = el('style'); st.textContent = CSS; document.head.append(st);
    this.notes = el('div'); this.notes.id = 'earned'; this.notes.setAttribute('role', 'status');
    this.root = el('div', 'hidden'); this.root.id = 'career'; this.root.setAttribute('role', 'dialog'); this.root.setAttribute('aria-modal', 'true'); this.root.setAttribute('aria-label', 'Career');
    document.body.append(this.notes, this.root);
    const hud = document.getElementById('hud');
    if (hud) { this.wallet = el('div'); this.wallet.id = 'wallet'; hud.append(this.wallet); }
    const ride = document.getElementById('go');
    if (ride) { const b = el('button', 'go alt', 'CAREER'); b.id = 'careerBtn'; b.onclick = () => this.open(); ride.after(b); }
    const resume = document.getElementById('resume');
    if (resume) { const b = el('button', '', 'Career'); b.onclick = () => this.open(); resume.after(b); }
    // While the screen is open it gets the keys first, so the game underneath doesn't react
    addEventListener('keydown', (e) => { if (!this.isOpen) return; e.stopImmediatePropagation(); if (e.key === 'Escape') this.close(); else if (e.key === 'Tab') this._keepFocus(e); }, true);

    progress.on('credits', (e) => { if (!e.quiet && e.change) this.note(e.reason, e.change); });
    progress.on('level', (e) => this.note(`Level ${e.level} · ${e.rank}${e.perk ? ' · new perk point' : ''}`, 0, true));
    progress.on('achievement', (a) => this.note(`Achievement: ${a.name}`, a.pay, true));
    progress.on('goal', (g) => this.note(`Career goal: ${g.text}`, g.pay, true));
    progress.on('chapter', (e) => this.note(e.next ? `Chapter complete. Next: ${e.next.name}` : 'Career complete. The roads are yours.', e.done.pay, true));
    progress.on('daily', (t) => this.note(`Daily challenge: ${t.text}`, t.pay, true));
    progress.on('streak', (e) => this.note(`All daily challenges done, ${e.days} ${e.days === 1 ? 'day' : 'days'} in a row`, e.bonus, true));
    progress.on('saving', (why) => { if (why) this.note(BLOCKED[why], 0, true); if (this.isOpen) this.draw(); });
    if (progress.file.blocked) this.note(BLOCKED[progress.file.blocked], 0, true);
    else if (progress.file.recovered) this.note('Your save was damaged, so the backup from your last session was loaded.', 0, true);
  }

  get isOpen() { return !this.root.classList.contains('hidden'); }
  open(tab) {
    if (tab) this.tab = tab;
    if (!this.isOpen) { this._back = document.activeElement; if (this.opts.onOpen) this.opts.onOpen(); }
    this.root.classList.remove('hidden'); this.draw(); this.root.querySelector('.tabs [aria-selected=true]').focus();
  }
  close() { this.root.classList.add('hidden'); if (this._back && this._back.focus) this._back.focus(); if (this.opts.onClose) this.opts.onClose(); }
  _keepFocus(e) {
    const all = [...this.root.querySelectorAll('button:not(:disabled)')], first = all[0], last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  note(text, credits = 0, big = false) {
    if (this.opts.isQuiet && this.opts.isQuiet()) return;
    const old = [...this.notes.children].find((x) => x.dataset.text === text && !big); // three near misses in a row become one growing note
    const total = credits + (old ? Number(old.dataset.credits) : 0), d = old || el('div', big ? 'big' : credits < 0 ? 'loss' : '');
    d.dataset.text = text; d.dataset.credits = total; d.textContent = text + ' ';
    if (total) d.append(el('b', '', (total > 0 ? '+' : '\u2212') + cr(Math.abs(total))));
    if (!old) this.notes.append(d);
    while (this.notes.children.length > 5) this.notes.firstChild.remove();
    clearTimeout(d._t); d._t = setTimeout(() => d.remove(), big ? 6000 : 2600);
  }

  tick() { // once per frame: redraws the readout only when it has changed
    if (!this.wallet) return;
    const m = driving.multiplier, key = `${progress.credits}|${progress.xp}|${m}`;
    if (key === this.shown) return;
    this.shown = key; this.wallet.innerHTML = '';
    const money = el('div'); money.append(el('b', '', cr(progress.credits))); if (m > 1) { const x = el('span', 'mult', `\u00d7${m}`); x.title = 'Clean driving'; money.append(x); }
    this.wallet.append(money, bar(progress.levelProgress), el('div', '', `Level ${progress.level} · ${progress.rank}`));
  }

  // ---------- the screen ----------
  draw() {
    const focus = document.activeElement && this.root.contains(document.activeElement) ? document.activeElement.dataset.k : null, scroll = this.root.scrollTop;
    this.root.innerHTML = '';
    const box = el('div', 'in'), top = el('div', 'top'), who = el('div', 'who'), lv = progress.level;
    who.append(el('strong', '', progress.rank), bar(progress.levelProgress), el('span', 'fine', lv >= MAX_LEVEL ? `Level ${lv}, the highest there is` : `Level ${lv} · ${n0(xpForLevel(lv + 1) - progress.xp)} XP to level ${lv + 1}`));
    top.append(who, el('div', 'cash', cr(progress.credits)), this._button('Close', 'close', () => this.close()));
    const tabs = el('div', 'tabs'); tabs.setAttribute('role', 'tablist');
    for (const [id, name] of TABS) {
      const label = id === 'perks' && progress.perkPoints > 0 ? `${name} (${progress.perkPoints})` : name;
      const b = this._button(label, 'tab-' + id, () => { this.tab = id; this.root.scrollTop = 0; this.draw(); }); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', this.tab === id); tabs.append(b);
    }
    const page = el('div', 'page'); page.setAttribute('role', 'tabpanel');
    box.append(top, tabs);
    if (progress.file.blocked) { const w = el('div', 'box warn'); w.append(el('p', '', BLOCKED[progress.file.blocked])); box.append(w); }
    box.append(page); this.root.append(box);
    this['_' + this.tab](page);
    this.root.scrollTop = scroll;
    if (focus) { const f = this.root.querySelector(`[data-k="${focus}"]`); if (f) f.focus(); }
  }
  _button(text, key, fn, cls) { const b = el('button', cls, text); b.type = 'button'; b.dataset.k = key; b.onclick = fn; return b; }
  _goal(text, s, pay) {
    const g = el('div', 'goal' + (s.done ? ' done' : ''));
    g.append(el('span', '', s.done ? '\u2713' : '\u25cb'), el('span', '', text), el('small', '', s.done ? `${cr(pay)} paid` : `${n1(s.have)} / ${n1(s.target)} · ${cr(pay)}`));
    if (!s.done) g.append(bar(s.have / s.target));
    return g;
  }

  _career(page) {
    const at = progress.data.career.chapter;
    if (at >= CHAPTERS.length) page.append(el('p', '', 'You have finished the career. Daily challenges and achievements still pay.'));
    CHAPTERS.forEach((ch, i) => {
      const b = el('div', 'box' + (i === at ? ' now' : i > at ? ' shut' : '')), title = el('div', 'top'); title.append(el('h4', '', `${i + 1}. ${ch.name}`), el('span', 'fine', i < at ? 'Complete' : i > at ? 'Opens after the chapter before it' : `Finish any ${ch.need} of ${ch.goals.length} goals for ${cr(ch.pay)}`));
      b.append(title);
      if (i <= at) b.append(el('p', '', ch.story));
      if (i === at) for (const g of ch.goals) b.append(this._goal(g.text, progress.goalState(g), g.pay));
      page.append(b);
    });
  }
  _daily(page) {
    const days = progress.streakDays, b = el('div', 'box now'); b.append(el('h4', '', 'Today'));
    for (const t of progress.today()) b.append(this._goal(t.text, t, t.pay));
    b.append(el('p', '', `Finish all three for a bonus of ${cr(STREAK_BONUS)} times the days in a row, up to ${STREAK_MAX} days.`), el('p', 'fine', days ? `${days} ${days === 1 ? 'day' : 'days'} in a row so far. New challenges at midnight.` : 'New challenges at midnight.'));
    page.append(b);
  }
  _perks(page) {
    const points = progress.perkPoints, spent = Object.keys(progress.data.perks).length > 0;
    page.append(el('p', '', `You get a perk point every ${PERK_EVERY} levels. ${points ? `You have ${points} to spend.` : `The next one comes at level ${(Math.floor(progress.level / PERK_EVERY) + 1) * PERK_EVERY}.`}`));
    const grid = el('div', 'grid');
    for (const p of PERKS) {
      const have = progress.perk(p.id), b = el('div', 'box' + (have ? ' got' : ''));
      b.append(el('b', '', p.name), el('span', '', p.text(p.per * Math.max(1, have))), el('span', 'fine', `Rank ${have} of ${PERK_RANKS}`));
      const buy = this._button(have >= PERK_RANKS ? 'Complete' : have ? `Raise to ${p.per * (have + 1)}%` : 'Learn', 'perk-' + p.id, () => { progress.buyPerk(p.id); this.draw(); }); buy.disabled = points < 1 || have >= PERK_RANKS; b.append(buy);
      grid.append(b);
    }
    page.append(grid);
    if (spent) { const r = el('div', 'btns'); r.append(this._button('Take back all points', 'perk-reset', () => { progress.resetPerks(); this.draw(); }), el('span', 'fine', 'Free, as often as you like')); page.append(r); }
  }
  _achievements(page) {
    const got = progress.data.achievements, grid = el('div', 'grid');
    page.append(el('p', '', `${Object.keys(got).length} of ${ACHIEVEMENTS.length} earned`));
    for (const a of [...ACHIEVEMENTS].sort((x, y) => !!got[y.id] - !!got[x.id])) {
      const b = el('div', 'box' + (got[a.id] ? ' got' : '')), have = progress.stat(a.stat);
      b.append(el('b', '', a.name), el('span', '', a.text));
      if (got[a.id]) b.append(el('span', 'fine', `Earned ${new Date(got[a.id]).toLocaleDateString()}`)); else b.append(bar(have / a.target), el('span', 'fine', `${n1(Math.min(have, a.target))} / ${n1(a.target)} · ${cr(a.pay)}`));
      grid.append(b);
    }
    page.append(grid);
  }
  _stats(page) {
    const s = progress.data.stats, grid = el('div', 'grid');
    const table = (title, rows) => { const b = el('div', 'box'), dl = el('dl'); for (const [k, v] of rows) dl.append(el('dt', '', k), el('dd', '', v)); b.append(el('b', '', title), dl); grid.append(b); };
    table('Riding', [['Time on the road', time(s.playTime)], ['Distance', n1(s.km) + ' km'], ['Ridden yourself', n1(s.manualKm) + ' km'], ['At night', n1(s.nightKm) + ' km'], ['In rain or snowfall', n1(s.wetKm) + ' km'], ['Boosting', n1(s.boostKm) + ' km'], ['Towns visited', n0(progress.stat('towns'))]]);
    table('Records', [['Top speed', n0(s.topSpeed) + ' km/h'], ['Longest ride without a crash', n1(s.bestClean) + ' km'], ['Longest time in the air', n1(s.bestAir) + ' s'], ['Most days of challenges in a row', n0(s.bestStreak)]]);
    table('Skill', [['Near misses', n0(s.nearMisses)], ['Time in the air', n1(s.airTime) + ' s'], ['Time drifting', n1(s.driftTime) + ' s'], ['Crashes', n0(s.crashes)]]);
    table('Events and police', [['Events won', `${n0(s.eventsWon)} of ${n0(s.eventsPlayed)}`], ['Gold medals', n0(s.golds)], ['Silver medals', n0(s.silvers)], ['Bronze medals', n0(s.bronzes)], ['Escapes', n0(s.escapes)], ['Patrols wrecked', n0(s.takedowns)], ['Caught', n0(s.busted)]]);
    table('Money', [['Earned', cr(s.earned)], ['Spent', cr(s.spent)], ['Fines', cr(s.fines)], ['Speeders bought', n0(s.shipsBought)], ['Upgrades fitted', n0(s.partsBought)]]);
    page.append(grid);
  }
  _saves(page) {
    page.append(el('p', '', 'Your career saves by itself in this browser. Clearing the browser\u2019s site data deletes it, so download a copy if you want to keep it or move it to another computer.'));
    const file = progress.file, grid = el('div', 'grid');
    for (const slot of SLOTS) {
      const here = slot === file.slot, saved = here ? null : file.peek(slot), b = el('div', 'box' + (here ? ' got' : ''));
      b.append(el('b', '', `Save ${slot}${here ? ' (playing)' : ''}`));
      if (here) b.append(el('span', '', `${progress.rank} · ${cr(progress.credits)}`));
      else if (saved && saved.newer) b.append(el('span', '', 'From a newer version of the game'));
      else if (saved) b.append(el('span', '', `${cr(Number(saved.data.credits) || 0)}`), el('span', 'fine', `Last played ${new Date(saved.at).toLocaleDateString()}`));
      else b.append(el('span', '', 'Empty'));
      if (!here) b.append(this._button(saved ? 'Play this save' : 'Start a new career', 'slot-' + slot, () => { progress.useSlot(slot); location.reload(); }));
      grid.append(b);
    }
    page.append(grid);
    const row = el('div', 'btns'), msg = el('p'); msg.setAttribute('role', 'status');
    const pick = el('input'); pick.type = 'file'; pick.accept = '.json,application/json'; pick.hidden = true;
    let text = null;
    const load = this._button('Load a copy', 'import', () => {
      if (!text) { pick.click(); return; }
      try { progress.importText(text); location.reload(); } catch (e) { msg.textContent = e.message; text = null; load.textContent = 'Load a copy'; }
    });
    pick.onchange = async () => { if (!pick.files[0]) return; text = await pick.files[0].text(); pick.value = ''; load.textContent = `Replace save ${file.slot}`; msg.textContent = `This replaces everything in save ${file.slot} with the copy.`; };
    const erase = this._button(`Delete save ${file.slot}`, 'erase', () => {
      if (erase.dataset.sure) { progress.eraseSlot(); location.reload(); return; }
      erase.dataset.sure = 1; erase.textContent = `Yes, delete save ${file.slot}`; msg.textContent = 'This deletes the money, levels, speeders and medals in this save. It can\u2019t be undone.';
    });
    row.append(this._button('Download a copy', 'export', () => this._download(), 'main'), load, erase, pick); page.append(row, msg);
  }
  _download() {
    const a = el('a'), url = URL.createObjectURL(new Blob([progress.exportText()], { type: 'application/json' }));
    a.href = url; a.download = `speeder-roads-save-${progress.file.slot}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
}
