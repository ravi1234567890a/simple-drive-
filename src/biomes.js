// Planets: photo textures, real sky panoramas, CC0 models, towns, traffic.
import { Simplex2, smoothstep } from './noise.js';

const SPEEDERS = ['kenney_craft-speedera', 'kenney_craft-speederb', 'kenney_craft-speederc', 'kenney_craft-speederd', 'kenney_craft-racer'];
const FIGHTERS = ['ship_imperial', 'ship_insurgent', 'ship_striker', 'ship_dispatcher', 'ship_bob', 'qs_spaceship_raetheredpanda', 'qs_spaceship_fernandotheflamingo', 'qs_spaceship_finnthefrog'];
const FREIGHT = ['kenney_craft-cargoa', 'kenney_craft-cargob', 'kenney_craft-miner'];

export const PLANETS = [
  {
    id: 'tashari', name: 'Tashari', kind: 'Desert world · twin suns',
    blurb: 'Moisture farms, dome villages and spaceports on a sun-baked desert world.',
    skies: { dawn: 'kiara_dawn', day: 'rooitou', sunset: 'spruit_sunrise', night: 'dikhololo_night' }, skyTint: '#fff4e6', twinSun: true,
    bodies: [{ m: 'qs_planet_2', az: -1.9, el: 0.32, deg: 7 }, { m: 'qs_planet_9', az: -1.6, el: 0.5, deg: 2.6 }],
    terrain: { shape: 'desert', water: null },
    tex: { g1: 'dense_sand', g2: 'aerial_sand', rock: 'cliff_side', road: 'rocky_trail_02' },
    tint: { g1: '#ffdcb0', g2: '#ffd8a8', rock: '#ffe0c0', road: '#e8c4a0' },
    scale: { g1: 16, g2: 9, rock: 28, road: 8 }, rockSlope: [0.3, 0.5], g2Mix: [0.4, 0.62],
    palette: { __id: 'sand', metal: '#e6d7bd', metalDark: '#b9a888', metalRed: '#b5683c', dark: '#4d4339' },
    props: [
      { m: ['qs_rock_large_1', 'qs_rock_large_2', 'qs_rock_large_3'], layer: 'far', density: 9, h: [8, 34], clear: 26, collide: 0.42, tint: '#f0b27e', sink: 0.12, accept: (m) => 0.3 + m },
      { m: ['kenney_rock-largea', 'kenney_rock-largeb'], layer: 'mid', density: 50, h: [1.2, 5], clear: 10, collide: 0.45, tint: '#e9b88a', sink: 0.1 },
      { m: ['kenney_rocks-smalla'], layer: 'near', density: 220, h: [0.25, 0.6], clear: 8, tint: '#e7c095' },
      { m: ['qs_roof_antenna'], layer: 'mid', density: 1.6, h: [6, 9], clear: 16, collide: 0.15, tint: '#ddd2bf', groups: 3 },
      { m: ['qs_house_single', 'qs_house_cylinder'], layer: 'mid', density: 0.35, h: [4.5, 6], clear: 24, collide: 0.45, tint: '#f4e2c6', groups: 2, flat: true },
      { m: ['qs_spaceship_barbarathebee', 'qs_spaceship_finnthefrog', 'ship_dispatcher'], layer: 'far', density: 0.25, h: [4, 7], clear: 30, collide: 0.4, tint: '#c9b8a0', sink: 0.35, tilt: 0.6 },
      { m: ['kenney_bones'], layer: 'mid', density: 0.5, h: [5, 8], clear: 14, tint: '#fff6e8', sink: 0.1 },
    ],
    town: {
      names: ['Dunerest', 'Kessa Wells', 'Old Varn', 'Sandreach', 'Tibra Flats', 'Mirro Station', 'Hallowspring'],
      houses: ['qs_house_cylinder', 'qs_house_single', 'qs_base_large', 'qs_building_l', 'qs_geodesicdome', 'qs_house_long', 'kenney_hangar-rounda', 'kenney_hangar-roundb'],
      clutter: ['kenney_barrels', 'kenney_machine-barrellarge', 'qs_roof_antenna', 'kenney_machine-wireless', 'qs_roof_radar', 'qs_solarpanel_structure'],
      parked: ['kenney_craft-speedera', 'kenney_craft-speederb', 'kenney_craft-speederc', 'kenney_craft-speederd', 'qs_rover_1'], port: ['kenney_hangar-largea', 'ship_imperial', 'ship_insurgent', 'ship_bob'],
      gate: 'kenney_gate-complex', tint: '#f6e6cc',
    },
    traffic: [...SPEEDERS, 'kenney_craft-cargoa'], ships: [...FIGHTERS, ...FREIGHT],
    weather: 'dust', kick: '#e7c38f', marker: '#ffad4a', roadGlow: null,
  },
  {
    id: 'verdaan', name: 'Verdaan', kind: 'Forest moon',
    blurb: 'Weave through towering forests on a moon orbiting a ringed gas giant.',
    skies: { dawn: 'blouberg_sunrise', day: 'rooitou', sunset: 'spruit_sunrise', night: 'dikhololo_night' }, skyTint: '#f2fbef',
    bodies: [{ m: 'qs_planet_7', az: -0.85, el: 0.36, deg: 19 }],
    terrain: { shape: 'forest', water: 'water', level: 0 },
    tex: { g1: 'leafy_grass', g2: 'mud_forest', rock: 'aerial_rocks_02', road: 'stony_dirt_path' },
    tint: { g1: '#e8f2dc', g2: '#ffffff', rock: '#e8efe0', road: '#fff2e0' },
    scale: { g1: 9, g2: 8, rock: 26, road: 7 }, rockSlope: [0.42, 0.62], g2Mix: [0.48, 0.66], forestFar: '#2c4626',
    palette: { __id: 'forest', metal: '#c9c2a6', metalDark: '#8f8a72', metalRed: '#7a5a3a', dark: '#3a3a30' },
    props: [
      { m: ['q_commontree_1', 'q_commontree_2', 'q_pinetree_3', 'q_willow_2', 'q_commontree_3', 'q_pinetree_1'], lo: true, layer: 'mid', density: 650, h: [16, 36], clear: 11, collide: 0.08, tint: '#ffffff', accept: (m) => m * m, sink: 0.02 },
      { m: ['q_birchtree_1'], lo: true, layer: 'mid', density: 90, h: [10, 18], clear: 10, collide: 0.08, tint: '#ffffff' },
      { m: ['q_bush_1', 'q_bushberries_1'], lo: true, layer: 'mid', density: 160, h: [1.4, 3], clear: 8.5, tint: '#ffffff', accept: (m) => 0.3 + 0.7 * m },
      { m: ['q_plant_1', 'q_plant_2', 'q_plant_3', 'q_plant_5'], lo: true, layer: 'near', density: 1600, h: [0.7, 1.8], clear: 7.6, tint: '#ffffff' },
      { m: ['q_grass', 'q_grass_2'], layer: 'near', density: 2600, h: [0.5, 1.1], clear: 7.2, tint: '#ffffff' },
      { m: ['q_rock_moss_1', 'q_rock_moss_4'], layer: 'mid', density: 45, h: [1, 4], clear: 9, collide: 0.4, tint: '#ffffff' },
      { m: ['q_woodlog_moss', 'q_treestump_moss'], layer: 'mid', density: 30, h: [0.8, 1.4], clear: 9, tint: '#ffffff' },
    ],
    town: {
      names: ['Fernhollow', 'Canopy Rest', 'Mosswatch', 'Lowroot', 'Greenmere'],
      houses: ['qs_house_single', 'qs_house_cylinder', 'qs_house_open', 'qs_geodesicdome', 'kenney_hangar-roundglass', 'qs_house_long'],
      clutter: ['qs_roof_radar', 'qs_solarpanel_ground', 'kenney_barrels', 'q_bush_1', 'q_woodlog_moss'],
      parked: ['kenney_craft-speedera', 'kenney_craft-speederb', 'kenney_craft-speederc', 'kenney_craft-speederd'], port: ['kenney_hangar-largea', 'ship_striker', 'ship_insurgent'],
      gate: 'kenney_gate-complex', tint: '#d9cfb3',
    },
    traffic: SPEEDERS, ships: FIGHTERS,
    weather: 'spores', kick: '#9bb07a', marker: '#ffd27a', roadGlow: null,
  },
  {
    id: 'kryos', name: 'Kryos', kind: 'Ice world',
    blurb: 'Frozen lakes, snowy pines, crystal spires and hidden hangars in the snow.',
    skies: { dawn: 'blouberg_sunrise', day: 'quarry', sunset: 'kiara_dawn', night: 'moonless_night' }, skyTint: '#e8f1ff',
    bodies: [{ m: 'qs_planet_1', az: 1.3, el: 0.3, deg: 8 }, { m: 'qs_planet_3', az: 1.65, el: 0.45, deg: 3.5 }],
    terrain: { shape: 'ice', water: 'ice', level: 0 },
    tex: { g1: 'snow_01', g2: 'snow_02', rock: 'rock_boulder_dry', road: 'rock_boulder_dry' },
    tint: { g1: '#ffffff', g2: '#f2f7ff', rock: '#dbe4f0', road: '#9fb2c8' },
    scale: { g1: 12, g2: 10, rock: 30, road: 9 }, rockSlope: [0.45, 0.65], g2Mix: [0.45, 0.65],
    palette: { __id: 'ice', metal: '#eef2f6', metalDark: '#b8c2cc', metalRed: '#d0573a', dark: '#3a4048' },
    props: [
      { m: ['q_pinetree_snow_1', 'q_pinetree_snow_3', 'q_pinetree_snow_4'], lo: true, layer: 'mid', density: 140, h: [8, 18], clear: 10, collide: 0.08, tint: '#ffffff', accept: (m) => 1 - m * 0.7 },
      { m: ['q_birchtree_dead_snow_2'], lo: true, layer: 'mid', density: 25, h: [6, 10], clear: 10, tint: '#ffffff' },
      { m: ['q_rock_snow_1', 'q_rock_snow_4', 'q_rock_snow_6'], layer: 'mid', density: 70, h: [1.5, 7], clear: 9, collide: 0.4, tint: '#ffffff' },
      { m: ['kenney_rock-crystals', 'kenney_rock-crystalslargea'], layer: 'mid', density: 18, h: [1.5, 5], clear: 9, collide: 0.4, tint: '#cfeaff' },
      { m: ['kenney_rock-crystalslargea'], layer: 'far', density: 1.5, h: [20, 45], clear: 30, collide: 0.35, tint: '#bfe2ff' },
      { m: ['q_bush_snow_1'], lo: true, layer: 'near', density: 120, h: [0.8, 1.6], clear: 8, tint: '#ffffff' },
      { m: ['kenney_satellitedish-large'], layer: 'far', density: 0.4, h: [10, 14], clear: 24, collide: 0.3, tint: '#ffffff', flat: true },
    ],
    town: {
      names: ['Frostgate', 'Icehold', 'Whiteshelf', 'Polar Seven', 'Glimmerbase'],
      houses: ['kenney_hangar-rounda', 'kenney_hangar-roundglass', 'kenney_hangar-largea', 'kenney_hangar-smalla', 'qs_geodesicdome', 'qs_base_large', 'kenney_structure-closed'],
      clutter: ['kenney_satellitedish', 'kenney_machine-generator', 'kenney_barrels', 'qs_roof_antenna', 'kenney_supports-high'],
      parked: ['kenney_craft-speedera', 'kenney_craft-speederb', 'kenney_craft-speederc', 'kenney_craft-speederd', 'qs_rover_round'], port: ['kenney_hangar-largea', 'ship_imperial', 'ship_dispatcher'],
      gate: 'kenney_gate-complex', tint: '#ffffff',
    },
    traffic: [...SPEEDERS, 'kenney_craft-miner'], ships: [...FIGHTERS, ...FREIGHT],
    weather: 'snow', kick: '#f2f7ff', marker: '#62d0ff', roadGlow: '#4fc8ff',
  },
  {
    id: 'ashfall', name: 'Ashfall', kind: 'Volcanic world',
    blurb: 'Ride causeways over glowing lava past mining colonies under a red sky.',
    skies: { dawn: 'kiara_dawn', day: 'spruit_sunrise', sunset: 'blouberg_sunrise', night: 'dikhololo_night' }, skyTint: '#ffb490',
    bodies: [{ m: 'qs_planet_11', az: -1.5, el: 0.28, deg: 12 }],
    terrain: { shape: 'volcanic', water: 'lava', level: -7 },
    tex: { g1: 'burned_ground_01', g2: 'seaside_rock', rock: 'dark_rock_02', road: 'dark_rock', lava: 'cracked_red_ground' },
    tint: { g1: '#e6d6ce', g2: '#d8ccc6', rock: '#e8dcd6', road: '#c8bcb6' },
    scale: { g1: 10, g2: 14, rock: 24, road: 9 }, rockSlope: [0.3, 0.5], g2Mix: [0.4, 0.6], lavaGlow: true,
    palette: { __id: 'ash', metal: '#8a8580', metalDark: '#5e5a56', metalRed: '#d8642a', dark: '#2a2624' },
    props: [
      { m: ['qs_tree_lava_1', 'qs_tree_lava_2', 'qs_tree_lava_3'], lo: true, layer: 'mid', density: 45, h: [4, 10], clear: 10, collide: 0.15, tint: '#ffffff' },
      { m: ['qs_tree_spikes_1', 'qs_tree_spikes_2'], lo: true, layer: 'mid', density: 18, h: [6, 12], clear: 10, collide: 0.2, tint: '#d0c0b0' },
      { m: ['qs_rock_large_1', 'qs_rock_large_2', 'qs_rock_large_3'], layer: 'far', density: 14, h: [8, 40], clear: 26, collide: 0.42, tint: '#5a4c46', sink: 0.12 },
      { m: ['q_rock_1', 'q_rock_3'], layer: 'mid', density: 60, h: [1.5, 6], clear: 9, collide: 0.4, tint: '#7a6a64' },
      { m: ['kenney_rock-crystals'], layer: 'mid', density: 14, h: [1.5, 4], clear: 9, tint: '#ff8a50' },
    ],
    town: {
      names: ['Cinderworks', 'Forge Nine', 'Slagport', 'Emberline', 'Basalt Yard'],
      houses: ['kenney_hangar-largea', 'kenney_structure-closed', 'kenney_hangar-smalla', 'qs_base_large', 'kenney_hangar-rounda'],
      clutter: ['kenney_machine-generator', 'kenney_supports-high', 'kenney_machine-barrellarge', 'kenney_satellitedish', 'kenney_barrels'],
      parked: ['kenney_craft-miner', 'kenney_craft-cargoa', 'kenney_craft-speederd'], port: ['kenney_hangar-largea', 'ship_insurgent', 'ship_bob'],
      gate: 'kenney_gate-complex', tint: '#c8beb8',
    },
    traffic: [...SPEEDERS, 'kenney_craft-miner', 'kenney_craft-cargob'], ships: [...FIGHTERS, ...FREIGHT],
    weather: 'ash', kick: '#5a4c46', marker: '#ff7a2a', roadGlow: '#ff6a1a',
  },
  {
    id: 'saltreach', name: 'Saltreach', kind: 'Salt-flat world',
    blurb: 'White salt over red soil, a lonely outpost, and a red trail behind you.',
    skies: { dawn: 'blouberg_sunrise', day: 'quarry', sunset: 'spruit_sunrise', night: 'moonless_night' }, skyTint: '#fff6f2',
    bodies: [{ m: 'qs_planet_6', az: 0.95, el: 0.24, deg: 13 }],
    terrain: { shape: 'salt', water: null },
    tex: { g1: 'mud_cracked_dry_03', g2: 'dry_ground_01', rock: 'rock_boulder_dry', road: 'red_sand' },
    tint: { g1: '#fffaf6', g2: '#fff4ee', rock: '#e8e0dc', road: '#ffd2c4' },
    scale: { g1: 9, g2: 12, rock: 34, road: 7 }, rockSlope: [0.35, 0.55], g2Mix: [0.6, 0.78], whiten: true,
    palette: { __id: 'salt', metal: '#d8d8d4', metalDark: '#9c9c98', metalRed: '#b8402a', dark: '#38383a' },
    props: [
      { m: ['kenney_rock-crystals', 'kenney_rock-crystalslargea'], layer: 'mid', density: 30, h: [1.5, 6], clear: 9, collide: 0.4, tint: '#ffe8e4' },
      { m: ['kenney_rock-largea', 'kenney_rock-largeb'], layer: 'mid', density: 30, h: [1.5, 6], clear: 9, collide: 0.45, tint: '#d8cfcc' },
      { m: ['qs_rock_large_1', 'qs_rock_large_3'], layer: 'far', density: 6, h: [10, 36], clear: 26, collide: 0.42, tint: '#bdb3b0', sink: 0.12 },
      { m: ['qs_spaceship_raetheredpanda', 'ship_striker'], layer: 'far', density: 0.3, h: [3, 5], clear: 30, collide: 0.4, tint: '#c0b8b4', sink: 0.3, tilt: 0.5 },
    ],
    town: {
      names: ['Outpost Rho', 'Saltgate', 'Redline Base', 'Crystal Point', 'Last Hold'],
      houses: ['kenney_hangar-largea', 'kenney_hangar-smalla', 'kenney_structure-closed', 'kenney_hangar-roundb', 'qs_building_l'],
      clutter: ['kenney_satellitedish-large', 'kenney_supports-high', 'kenney_barrels', 'kenney_machine-wirelesscable'],
      parked: ['kenney_craft-speedera', 'kenney_craft-speederb', 'kenney_craft-speederc', 'kenney_craft-speederd'], port: ['kenney_hangar-largea', 'ship_striker', 'ship_insurgent', 'ship_imperial'],
      gate: 'kenney_gate-complex', tint: '#ece8e6',
    },
    traffic: SPEEDERS, ships: FIGHTERS,
    weather: 'salt', kick: '#c8402a', marker: '#ff4a32', roadGlow: null,
  },
];

export function planetById(id) { return PLANETS.find((p) => p.id === id) || PLANETS[0]; }

export function planetModelKeys(p) {
  const s = new Set();
  for (const pr of p.props) for (const m of pr.m) { s.add(m); if (pr.lo) s.add(m + '_lo'); }
  for (const k of [...p.town.houses, ...p.town.clutter, ...p.town.parked, ...p.town.port, p.town.gate, ...p.traffic, ...p.ships]) s.add(k);
  for (const b of p.bodies) s.add(b.m);
  return [...s];
}

// Height function factory. Returns { H(x,z), mask(x,z) } in metres.
export function makeHeightFn(planet, seed) {
  const n = new Simplex2(seed);
  const m = new Simplex2(seed + 1013);
  switch (planet.terrain.shape) {
    case 'desert': return {
      H(x, z) {
        const w = n.fbm(x * 0.0009, z * 0.0009, 2) * 140;
        const dn = n.noise((x + w) * 0.0032, (z - w) * 0.0015);
        let h = Math.pow(1 - Math.abs(dn), 2.4) * 14;
        h += n.fbm(x * 0.0006 + 50, z * 0.0006, 3) * 28 + 18;
        const mm = m.fbm(x * 0.0011 + 300, z * 0.0011 - 120, 4);
        const t = smoothstep(0.24, 0.33, mm);
        if (t > 0) h = h * (1 - t * 0.5) + t * (62 + 26 * m.noise(x * 0.002, z * 0.002));
        return h + n.noise(x * 0.05, z * 0.05) * 0.25;
      },
      mask(x, z) { return smoothstep(0.12, 0.3, m.fbm(x * 0.0011 + 300, z * 0.0011 - 120, 4)); },
    };
    case 'forest': return {
      H(x, z) {
        let h = n.fbm(x * 0.0011, z * 0.0011, 5) * 52 + 9;
        h += n.ridged(x * 0.0035, z * 0.0035, 3) * 9;
        return h + n.noise(x * 0.04, z * 0.04) * 0.4;
      },
      mask(x, z) { return smoothstep(-0.3, 0.12, m.fbm(x * 0.0021 + 77, z * 0.0021, 3)); },
    };
    case 'ice': return {
      H(x, z) {
        let h = n.fbm(x * 0.0014, z * 0.0014, 4) * 11 + 3;
        const mk = smoothstep(0.08, 0.45, m.fbm(x * 0.00045 + 11, z * 0.00045, 3));
        if (mk > 0) h += n.ridged(x * 0.002, z * 0.002, 5) * 240 * mk;
        return h + n.noise(x * 0.05, z * 0.05) * 0.2;
      },
      mask(x, z) { return smoothstep(0.08, 0.45, m.fbm(x * 0.00045 + 11, z * 0.00045, 3)); },
    };
    case 'volcanic': return {
      H(x, z) {
        let h = n.fbm(x * 0.0012, z * 0.0012, 5) * 42;
        const mk = smoothstep(-0.25, 0.35, m.fbm(x * 0.0006, z * 0.0006, 2));
        h += n.ridged(x * 0.0028 + 40, z * 0.0028, 5) * 75 * mk;
        return h - 3 + n.noise(x * 0.06, z * 0.06) * 0.35;
      },
      mask(x, z) { return smoothstep(-0.25, 0.35, m.fbm(x * 0.0006, z * 0.0006, 2)); },
    };
    case 'salt': default: return {
      H(x, z) {
        let h = n.fbm(x * 0.0018, z * 0.0018, 4) * 2.4 + n.noise(x * 0.02, z * 0.02) * 0.12;
        const mk = smoothstep(0.32, 0.6, m.fbm(x * 0.00038, z * 0.00038, 3));
        if (mk > 0) h += n.ridged(x * 0.0017, z * 0.0017, 5) * 230 * mk;
        return h;
      },
      mask(x, z) { return smoothstep(0.32, 0.6, m.fbm(x * 0.00038, z * 0.00038, 3)); },
    };
  }
}
