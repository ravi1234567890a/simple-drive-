// Save files: three slots in the browser, each with a backup copy, a checksum and a version number.
export const SAVE_VERSION = 1;
export const SLOTS = [1, 2, 3];
const PREFIX = 'speederroads.save.', ACTIVE = 'speederroads.slot';

// Upgrades old saves one version at a time: MIGRATIONS[1] turns a version 1 save into version 2, and so on.
const MIGRATIONS = {};

function checksum(text) { // spots damaged or half-written saves
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16);
}

export function encode(data, now) {
  const body = JSON.stringify(data);
  return JSON.stringify({ game: 'speeder-roads', v: SAVE_VERSION, at: now, sum: checksum(body), body });
}

// Returns { data, at } or throws an Error whose message can be shown to the player.
export function decode(text) {
  let file;
  try { file = JSON.parse(text); } catch (e) { throw new Error('That is not a Speeder Roads save.'); }
  if (!file || file.game !== 'speeder-roads' || typeof file.body !== 'string') throw new Error('That is not a Speeder Roads save.');
  if (file.v > SAVE_VERSION) { const e = new Error('That save comes from a newer version of the game.'); e.newer = true; throw e; }
  if (checksum(file.body) !== file.sum) throw new Error('That save is damaged.');
  let data = JSON.parse(file.body);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('That save is damaged.');
  for (let v = file.v; v < SAVE_VERSION; v++) data = MIGRATIONS[v](data);
  return { data, at: file.at };
}

export class SaveFile {
  constructor(storage, now = () => Date.now()) {
    this.storage = storage; this.now = now;
    this.blocked = null; // why saving is off: 'newer', 'other-tab' or 'storage'
    this.recovered = false;
    const slot = Number(this._get(ACTIVE));
    this.slot = SLOTS.includes(slot) ? slot : 1;
  }

  _get(key) { try { return this.storage ? this.storage.getItem(key) : null; } catch (e) { return null; } }
  key(slot = this.slot) { return PREFIX + slot; }

  // The active slot's data, or null when the slot is empty. Falls back to the backup if the main copy is damaged.
  load() {
    const main = this._get(this.key()), backup = this._get(this.key() + '.bak');
    let damaged = '';
    for (const [text, isBackup] of [[main, false], [backup, true]]) {
      if (!text) continue;
      try {
        const { data } = decode(text);
        this.recovered = isBackup;
        if (!isBackup) this._put(this.key() + '.bak', text);
        return data;
      } catch (e) {
        if (e.newer) { this.blocked = 'newer'; return null; } // never overwrite progress we can't read
        damaged = damaged || text;
      }
    }
    if (damaged) this._put(this.key() + '.damaged', damaged); // set aside, because the new game will use the main copy
    return null;
  }

  _put(key, text) {
    try { this.storage.setItem(key, text); return true; } catch (e) { return false; }
  }

  write(data) {
    if (this.blocked === 'newer' || this.blocked === 'other-tab') return false;
    const ok = this._put(this.key(), encode(data, this.now()));
    this.blocked = ok ? null : 'storage'; // full or switched off; tried again at the next save
    return ok;
  }

  peek(slot) { // summary for the slot list
    for (const key of [this.key(slot), this.key(slot) + '.bak']) {
      const text = this._get(key);
      if (!text) continue;
      try { return decode(text); } catch (e) { if (e.newer) return { newer: true }; }
    }
    return null;
  }

  use(slot) { this._put(ACTIVE, String(slot)); }

  erase() {
    try { this.storage.removeItem(this.key()); this.storage.removeItem(this.key() + '.bak'); } catch (e) { /* storage may be blocked */ }
  }
}
