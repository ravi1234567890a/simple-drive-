// Career, money, unlocks and saves. Other parts of the game import `progress` from here.
import { Progress } from './core.js';
import { DrivingRewards } from './driving.js';

let storage = null;
try { storage = window.localStorage; } catch (e) { /* blocked, or not in a browser: progress lasts until the page closes */ }

export const progress = new Progress(storage);
export const driving = new DrivingRewards(progress);

if (typeof window !== 'undefined') {
  addEventListener('pagehide', () => progress.flush());
  document.addEventListener('visibilitychange', () => { if (document.hidden) progress.flush(); });
  // The tab that saves first keeps the save; the other one stops, so they can't undo each other's progress.
  addEventListener('storage', (e) => { if (e.key === progress.file.key() && progress.file.blocked !== 'other-tab') { progress.file.blocked = 'other-tab'; progress.emit('saving', 'other-tab'); } });
}

// Links the traffic and police events (src/road-events.js) to the career
export function followRoadEvents(roadEvents) {
  roadEvents.on('nearMiss', (e) => progress.event('nearMiss', e));
  roadEvents.on('crash', (e) => progress.event('crash', e));
  roadEvents.on('takedown', (e) => progress.event('takedown', e));
  roadEvents.on('escaped', (e) => progress.event('escape', { ...e, stars: e.level }));
  roadEvents.on('busted', (e) => { const fine = progress.fine(e.fine, 'Fine paid'); progress.event('busted', { ...e, fine }); });
}
