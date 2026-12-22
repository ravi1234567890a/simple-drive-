// Everything the career is made of: levels, ranks, perks, chapters, daily challenges and achievements.
// Numbers here are the game's balance. `stat` names are the counters kept in core.js.

export const MAX_LEVEL = 50;
// Total XP needed to reach a level: about an hour of play for level 5, ten hours for level 20.
export const xpForLevel = (n) => 110 * (n - 1) ** 2 + 250 * (n - 1);

const RANKS = [[1, 'Drifter'], [4, 'Courier'], [8, 'Lane Runner'], [13, 'Outrider'], [19, 'Pathfinder'], [26, 'Canyon Ace'], [34, 'Lane Captain'], [42, 'Star Rider'], [50, 'Legend of the Roads']];
export const rankFor = (level) => RANKS.filter(([n]) => level >= n).pop()[1];

// What ordinary driving pays, before the clean-driving multiplier
export const PAY = { km: 15, nearMiss: 15, airSecond: 25, drift: 12, town: 150, planet: 400, escape: 200, takedown: 150 };
export const CLEAN_KM_PER_STEP = 1.5, CLEAN_MAX = 3; // +0.5x for every 1.5 km without a crash, up to 3x

export const PERK_EVERY = 3; // levels per perk point
export const PERKS = [
  { id: 'haul', name: 'Long hauler', per: 10, text: (n) => `Distance pays ${n}% more` },
  { id: 'nerve', name: 'Steady nerve', per: 15, text: (n) => `Near misses pay ${n}% more` },
  { id: 'smooth', name: 'Smooth hands', per: 15, text: (n) => `The clean-driving multiplier builds ${n}% faster` },
  { id: 'sky', name: 'Sky legs', per: 25, text: (n) => `Air time pays ${n}% more` },
  { id: 'contract', name: 'Contractor', per: 5, text: (n) => `Events pay ${n}% more` },
  { id: 'scout', name: 'Scout', per: 30, text: (n) => `New towns and planets pay ${n}% more` },
  { id: 'lawyer', name: 'Good lawyer', per: 12, text: (n) => `Fines are ${n}% smaller` },
  { id: 'student', name: 'Quick study', per: 5, text: (n) => `Earn ${n}% more XP` },
];
export const PERK_RANKS = 3;

// Goals count from the moment their chapter opens, unless `total` is set (records and collections).
const goal = (id, text, stat, target, pay, total) => ({ id, text, stat, target, pay, total: !!total });
export const CHAPTERS = [
  { id: 'first', name: 'First light', story: 'A borrowed speeder, an empty lane and a full charge. Learn how she handles.', need: 3, pay: 1000, goals: [
    goal('first-km', 'Ride 10 km yourself', 'manualKm', 10, 250),
    goal('first-speed', 'Reach 250 km/h', 'topSpeed', 250, 250, true),
    goal('first-town', 'Visit 2 towns', 'towns', 2, 250, true),
    goal('first-clean', 'Ride 3 km without a crash', 'bestClean', 3, 300, true),
  ] },
  { id: 'courier', name: 'Courier papers', story: 'Dunerest needs parcels moved, and nobody asks how fast you went.', need: 4, pay: 2500, goals: [
    goal('courier-km', 'Ride 40 km yourself', 'manualKm', 40, 500),
    goal('courier-miss', 'Slip past 20 speeders closely', 'nearMisses', 20, 500),
    goal('courier-win', 'Win 2 events', 'eventsWon', 2, 600),
    goal('courier-planets', 'Ride on 3 planets', 'planets', 3, 600, true),
    goal('courier-money', 'Earn 5,000 cr', 'earned', 5000, 500),
  ] },
  { id: 'night', name: 'Lamps and rain', story: 'The good jobs run after dark, when the lanes are wet and the windows are lit.', need: 4, pay: 5000, goals: [
    goal('night-km', 'Ride 25 km at night', 'nightKm', 25, 900),
    goal('night-rain', 'Ride 15 km in rain or snowfall', 'wetKm', 15, 900),
    goal('night-win', 'Win 5 events', 'eventsWon', 5, 1200),
    goal('night-clean', 'Ride 12 km without a crash', 'bestClean', 12, 1000, true),
    goal('night-level', 'Reach level 8', 'level', 8, 1000, true),
  ] },
  { id: 'outrider', name: 'Outrider', story: 'People know your engine note now. Some of them are paid to listen for it.', need: 4, pay: 9000, goals: [
    goal('out-speed', 'Reach 420 km/h', 'topSpeed', 420, 1500, true),
    goal('out-miss', 'Slip past 100 speeders closely', 'nearMisses', 100, 1500),
    goal('out-gold', 'Win 3 gold medals', 'golds', 3, 2000),
    goal('out-towns', 'Visit 15 towns', 'towns', 15, 1500, true),
    goal('out-air', 'Spend 30 seconds in the air', 'airTime', 30, 1200),
  ] },
  { id: 'five', name: 'Five suns', story: 'One lane on every world. The guild wants a rider who has seen them all.', need: 4, pay: 15000, goals: [
    goal('five-planets', 'Ride 20 km on each of 5 planets', 'planets20', 5, 3000, true),
    goal('five-win', 'Win 15 events', 'eventsWon', 15, 3000),
    goal('five-clean', 'Ride 30 km without a crash', 'bestClean', 30, 2500, true),
    goal('five-km', 'Ride 250 km yourself', 'manualKm', 250, 2500),
    goal('five-daily', 'Finish 10 daily challenges', 'dailies', 10, 2500),
  ] },
  { id: 'legend', name: 'Legend of the roads', story: 'There is nobody left to chase. Ride so that somebody chases you.', need: 5, pay: 40000, goals: [
    goal('legend-gold', 'Win 15 gold medals', 'golds', 15, 6000),
    goal('legend-km', 'Ride 1,000 km yourself', 'manualKm', 1000, 6000),
    goal('legend-miss', 'Slip past 500 speeders closely', 'nearMisses', 500, 5000),
    goal('legend-towns', 'Visit 30 towns', 'towns', 30, 5000, true),
    goal('legend-level', 'Reach level 30', 'level', 30, 6000, true),
  ] },
];

// Three are picked each day; the target and the pay grow with the player's level.
export const DAILIES = [
  { id: 'km', stat: 'manualKm', base: 12, step: 0.6, text: (n) => `Ride ${n} km yourself` },
  { id: 'miss', stat: 'nearMisses', base: 12, step: 0.8, text: (n) => `Slip past ${n} speeders closely` },
  { id: 'night', stat: 'nightKm', base: 6, step: 0.3, text: (n) => `Ride ${n} km at night` },
  { id: 'wet', stat: 'wetKm', base: 5, step: 0.2, text: (n) => `Ride ${n} km in rain or snowfall` },
  { id: 'event', stat: 'eventsWon', base: 1, step: 0.08, text: (n) => (n === 1 ? 'Win an event' : `Win ${n} events`) },
  { id: 'earn', stat: 'earned', base: 1500, step: 150, text: (n) => `Earn ${n.toLocaleString('en-US')} cr` },
  { id: 'air', stat: 'airTime', base: 5, step: 0.3, text: (n) => `Spend ${n} seconds in the air` },
  { id: 'boost', stat: 'boostKm', base: 4, step: 0.3, text: (n) => `Boost for ${n} km` },
  { id: 'visit', stat: 'townVisits', base: 4, step: 0.1, text: (n) => `Ride into ${n} towns` },
];
export const dailyPay = (level) => 300 + 40 * level;
export const STREAK_BONUS = 250, STREAK_MAX = 7; // paid for finishing all three, times the days in a row

const a = (id, name, text, stat, target, pay) => ({ id, name, text, stat, target, pay });
export const ACHIEVEMENTS = [
  a('km1', 'Out of the hangar', 'Ride 5 km yourself', 'manualKm', 5, 100),
  a('km2', 'Lane regular', 'Ride 100 km yourself', 'manualKm', 100, 500),
  a('km3', 'Long way from home', 'Ride 500 km yourself', 'manualKm', 500, 2000),
  a('km4', 'Around the moon', 'Ride 2,500 km yourself', 'manualKm', 2500, 8000),
  a('speed1', 'Wind in the wires', 'Reach 300 km/h', 'topSpeed', 300, 200),
  a('speed2', 'Blue shift', 'Reach 400 km/h', 'topSpeed', 400, 600),
  a('speed3', 'Faster than the radio', 'Reach 480 km/h', 'topSpeed', 480, 2500),
  a('clean1', 'Not a scratch', 'Ride 5 km without a crash', 'bestClean', 5, 200),
  a('clean2', 'Showroom finish', 'Ride 20 km without a crash', 'bestClean', 20, 1000),
  a('clean3', 'Untouchable', 'Ride 60 km without a crash', 'bestClean', 60, 5000),
  a('miss1', 'Excuse me', '10 near misses', 'nearMisses', 10, 150),
  a('miss2', 'Paint thief', '150 near misses', 'nearMisses', 150, 1200),
  a('miss3', 'Threading the needle', '1,000 near misses', 'nearMisses', 1000, 6000),
  a('air1', 'Little hop', 'Stay up for 1.5 seconds', 'bestAir', 1.5, 200),
  a('air2', 'Who needs a lane', 'Stay up for 3 seconds', 'bestAir', 3, 1000),
  a('air3', 'Part-time pilot', 'Spend 3 minutes in the air', 'airTime', 180, 3000),
  a('drift1', 'Sideways', 'Drift for 30 seconds in all', 'driftTime', 30, 400),
  a('drift2', 'Sand painter', 'Drift for 10 minutes in all', 'driftTime', 600, 5000),
  a('planet1', 'Second sunrise', 'Ride on 2 planets', 'planets', 2, 200),
  a('planet2', 'Five suns', 'Ride on 5 planets', 'planets', 5, 1200),
  a('town1', 'Passing through', 'Visit 5 towns', 'towns', 5, 300),
  a('town2', 'Known in every bar', 'Visit 20 towns', 'towns', 20, 1500),
  a('town3', 'Mapmaker', 'Visit 35 towns', 'towns', 35, 5000),
  a('night1', 'Night shift', 'Ride 50 km at night', 'nightKm', 50, 1000),
  a('night2', 'Owl', 'Ride 250 km at night', 'nightKm', 250, 4000),
  a('wet1', 'Rain never bothered me', 'Ride 50 km in rain or snowfall', 'wetKm', 50, 1000),
  a('win1', 'First of many', 'Win an event', 'eventsWon', 1, 300),
  a('win2', 'Reliable', 'Win 15 events', 'eventsWon', 15, 2000),
  a('win3', 'The name on the board', 'Win 60 events', 'eventsWon', 60, 8000),
  a('gold1', 'Shiny', 'Win a gold medal', 'golds', 1, 500),
  a('gold2', 'Heavy shelf', 'Win 20 gold medals', 'golds', 20, 6000),
  a('escape1', 'Wrong speeder, officer', 'Escape the police', 'escapes', 1, 400),
  a('escape2', 'Ghost on the lane', 'Escape the police 20 times', 'escapes', 20, 4000),
  a('takedown1', 'Resisting politely', 'Wreck 10 patrols', 'takedowns', 10, 2500),
  a('busted1', 'It was the wind', 'Get caught by the police', 'busted', 1, 50),
  a('money1', 'Pocket money', 'Earn 10,000 cr in all', 'earned', 10000, 500),
  a('money2', 'Well off', 'Earn 100,000 cr in all', 'earned', 100000, 3000),
  a('money3', 'Moon for sale?', 'Earn 1,000,000 cr in all', 'earned', 1000000, 20000),
  a('ship1', 'Room for one more', 'Buy a speeder', 'shipsBought', 1, 500),
  a('ship2', 'Collector', 'Buy 5 speeders', 'shipsBought', 5, 5000),
  a('part1', 'Under the hood', 'Fit an upgrade', 'partsBought', 1, 200),
  a('part2', 'Never stock', 'Fit 20 upgrades', 'partsBought', 20, 4000),
  a('daily1', 'Every single day', 'Finish 7 days of challenges in a row', 'bestStreak', 7, 4000),
  a('photo1', 'Postcard', 'Take 5 photos', 'photos', 5, 200),
  a('level1', 'Getting known', 'Reach level 10', 'level', 10, 1000),
  a('level2', 'Halfway to legend', 'Reach level 25', 'level', 25, 5000),
  a('level3', 'Legend', 'Reach level 50', 'level', 50, 25000),
];
