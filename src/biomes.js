// Worlds of Speeder Roads. Colours are target colours: photo textures are scaled to match them.
import { Simplex2, smoothstep } from './noise.js';

const S = (...n) => n.map((x) => 'ship_' + x);
const LOCALS = S('striker', 'dispatcher', 'executioner', 'challenger');
const TRUCKS = S('insurgent', 'imperial');
const SHIPS = S('zenith', 'omen', 'bob', 'challenger', 'imperial');
const R = (...n) => n.map((x) => 'ph_' + x), V = (...n) => n.map((x) => 'v_' + x);
const HOUSES = ['qs_house_cylinder', 'qs_house_single', 'qs_base_large', 'qs_building_l', 'qs_geodesicdome', 'qs_house_long'];
const HANGARS = ['kenney_hangar-rounda', 'kenney_hangar-roundb', 'kenney_hangar-largea', 'kenney_hangar-smalla'];
const CLUTTER = ['kenney_barrels', 'kenney_machine-barrellarge', 'qs_roof_antenna', 'kenney_machine-generator', 'qs_roof_radar', 'qs_solarpanel_structure', 'kenney_satellitedish'];

export const PLANETS = [
  {
    id: 'tashari', name: 'Tashari', kind: 'Canyon desert',
    blurb: 'Honey-coloured dunes, boulder fields and quiver trees under two pale moons.',
    skies: { dawn: 'qwantani_sunrise', day: 'kloofendal_48d_partly_cloudy', sunset: 'qwantani_sunset', night: 'qwantani_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.5, el: 0.27, deg: 12, tint: '#f3e3cf' }, { az: -0.14, el: 0.5, deg: 4, tint: '#d8c4e0' }],
    terrain: { shape: 'desert', water: null },
    tex: { g1: 'sand_01', g2: 'rocks_ground_05', rock: 'cliff_side', road: 'rocky_trail_02' },
    tint: { g1: '#dcb58a', g2: '#cda27c', rock: '#c48d66', road: '#b7906f' },
    scale: { g1: 9, g2: 11, rock: 34, road: 8 }, rockSlope: [0.24, 0.42], g2Mix: [0.5, 0.66],
    palette: { __id: 'sand', metal: '#ecdfc8', metalDark: '#b9a888', metalRed: '#c06a3a', dark: '#5d5043' },
    props: [
      { m: R('namaqualand_cliff_01', 'namaqualand_cliff_02', 'mountainside'), layer: 'far', density: 5, h: [14, 44], clear: 34, collide: 0.36, col: '#cf8f60', sink: 0.18, accept: (m) => 0.35 + m },
      { m: R('namaqualand_boulder_02', 'namaqualand_boulder_03', 'namaqualand_boulder_04', 'namaqualand_boulder_06'), layer: 'mid', density: 110, h: [1, 7.5], clear: 12, collide: 0.4, col: '#d39a6a', sink: 0.12, groups: 3 },
      { m: V('quiver_a', 'quiver_b'), layer: 'mid', density: 150, h: [4, 9.5], clear: 11, collide: 0.1, bright: 1.7, groups: 3 },
      { m: V('dryg_a', 'dryg_b'), layer: 'near', density: 4500, verge: 13, reach: 42, h: [0.35, 0.95], clear: 7.8, bright: 2.1, accept: (m, r) => r },
      { m: V('shrub_a', 'lucida', 'succulent'), layer: 'near', density: 1500, verge: 3, reach: 44, h: [0.4, 1.3], clear: 8.8, bright: 1.7, accept: (m, r) => r },
      { m: R('namaqualand_stones_01_1'), layer: 'near', density: 600, verge: 1.4, h: [0.12, 0.5], clear: 8.2, col: '#d8a273' },
      { m: ['qs_roof_antenna'], layer: 'mid', density: 1, h: [6, 9], clear: 18, collide: 0.15, tint: '#efe4d0', groups: 2 },
    ],
    town: { names: ['Dunerest', 'Kessa Wells', 'Old Varn', 'Sandreach', 'Tibra Flats', 'Mirro Station', 'Hallowspring'], houses: [...HOUSES, 'kenney_hangar-rounda', 'kenney_hangar-roundb'], tint: '#fff0d8', plants: V('quiver_b', 'lucida') },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'dust', kick: '#edc794', marker: '#ffc069', roadGlow: null,
  },
  {
    id: 'verdaan', name: 'Verdaan', kind: 'Forest moon',
    blurb: 'Tall firs, ferny verges and quiet lakes, with a huge neighbour world overhead.',
    skies: { dawn: 'belfast_sunset', day: 'sunflowers', sunset: 'qwantani_sunset', night: 'qwantani_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.42, el: 0.25, deg: 21, tint: '#bcd6e6' }],
    terrain: { shape: 'forest', water: 'water', level: 0 },
    tex: { g1: 'sparse_grass', g2: 'leafy_grass', rock: 'aerial_rocks_02', road: 'stony_dirt_path' },
    tint: { g1: '#76914c', g2: '#8d9f5c', rock: '#8c8d80', road: '#a08b6e' },
    scale: { g1: 8, g2: 9, rock: 26, road: 7 }, rockSlope: [0.36, 0.55], g2Mix: [0.44, 0.64], forestFar: '#4b673f',
    palette: { __id: 'forest', metal: '#ded6bb', metalDark: '#8f8a72', metalRed: '#a8683c', dark: '#45453a' },
    props: [
      { m: V('fir_a', 'fir_b', 'firsap_a'), layer: 'far', density: 2300, h: [13, 34], clear: 13, collide: 0.05, bright: 1.7, accept: (m) => m * m, sink: 0.015 },
      { m: V('island_a', 'treesmall', 'jacaranda'), layer: 'mid', density: 330, h: [8, 16], clear: 13, collide: 0.06, bright: 1.75, accept: (m) => 1.05 - m * 0.8 },
      { m: V('firsap_b', 'firsap_a'), layer: 'mid', density: 600, verge: 0.5, reach: 40, h: [2, 6], clear: 11, bright: 1.4, accept: (m) => 0.15 + 0.7 * m },
      { m: V('grass_b', 'dryg_b'), layer: 'near', density: 5000, verge: 26, h: [0.4, 0.9], clear: 8.0, bright: 3.4 },
      { m: V('fern_a', 'fern_b'), layer: 'near', density: 2500, verge: 3, h: [0.5, 1.2], clear: 8.8, bright: 1.9, accept: (m, r) => m * 0.6 + r * 0.6 },
      { m: V('shrub_b', 'lucida'), layer: 'near', density: 900, verge: 2.5, h: [0.5, 1.2], clear: 8.8, bright: 1.4, accept: (m, r) => r },
      { m: R('rock_moss_set_01_1', 'rock_moss_set_01_3', 'rock_face_02'), layer: 'mid', density: 60, h: [0.8, 4], clear: 11, collide: 0.4, col: '#8b8d74', sink: 0.15 },
      { m: R('dead_tree_trunk_02'), layer: 'mid', density: 22, h: [0.6, 1.2], clear: 11, col: '#8a745a' },
    ],
    town: { names: ['Fernhollow', 'Canopy Rest', 'Mosswatch', 'Lowroot', 'Greenmere'], houses: [...HOUSES, 'kenney_hangar-roundglass'], tint: '#f4ecd6', plants: V('treesmall', 'firsap_a') },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'spores', kick: '#c9bd94', marker: '#ffe09a', roadGlow: null,
  },
  {
    id: 'kryos', name: 'Kryos', kind: 'Snow world',
    blurb: 'Fresh snow, frozen lakes and dark firs beneath long blue peaks.',
    skies: { dawn: 'rosendal_park_sunset', day: 'kloofendal_43d_clear', sunset: 'qwantani_dusk_2', night: 'qwantani_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.5, el: 0.38, deg: 11, tint: '#dbe8ff' }, { az: 0.2, el: 0.56, deg: 4.5, tint: '#ffd9cf' }],
    terrain: { shape: 'ice', water: 'ice', level: 0 },
    tex: { g1: 'snow_02', g2: 'snow_01', rock: 'rock_boulder_dry', road: 'rocky_terrain_02' },
    tint: { g1: '#e9eff8', g2: '#dde7f4', rock: '#8a95a6', road: '#a9b3c2' },
    scale: { g1: 11, g2: 10, rock: 32, road: 9 }, rockSlope: [0.4, 0.58], g2Mix: [0.45, 0.65],
    palette: { __id: 'ice', metal: '#eef2f6', metalDark: '#b8c2cc', metalRed: '#e0623a', dark: '#4a5058' },
    props: [
      { m: V('fir_a', 'firsap_a', 'firsap_b'), layer: 'far', density: 900, h: [7, 24], clear: 12, collide: 0.05, bright: 2.1, frost: 0.6, accept: (m) => 1 - m * 0.75, sink: 0.02 },
      { m: R('moon_rock_02', 'moon_rock_03', 'moon_rock_05', 'rock_face_01'), layer: 'mid', density: 60, h: [1, 7], clear: 12, collide: 0.4, col: '#b4bfcd', sink: 0.2 },
      { m: R('mountainside', 'namaqualand_cliff_01'), layer: 'far', density: 2.2, h: [16, 46], clear: 40, collide: 0.36, col: '#93a0b2', sink: 0.2 },
      { m: V('dryg_a', 'dryg_b'), layer: 'near', density: 1500, verge: 5, h: [0.3, 0.75], clear: 8, bright: 2.3, accept: (m, r) => r },
      { m: V('firsap_b'), layer: 'near', density: 420, verge: 0.5, h: [0.8, 2.2], clear: 10, bright: 2.1, frost: 0.55 },
    ],
    town: { names: ['Frostgate', 'Icehold', 'Whiteshelf', 'Polar Seven', 'Glimmerbase'], houses: [...HANGARS, 'kenney_hangar-roundglass', 'qs_geodesicdome', 'qs_base_large'], tint: '#ffffff', plants: V('firsap_a', 'firsap_b') },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'snow', kick: '#f6faff', marker: '#8fdcff', roadGlow: '#4fc8ff',
  },
  {
    id: 'ashfall', name: 'Ashfall', kind: 'Ember world',
    blurb: 'Dark basalt and slow orange rivers under a warm, smoky sky.',
    skies: { dawn: 'belfast_sunset', day: 'rosendal_park_sunset', sunset: 'wasteland_clouds', night: 'qwantani_night' }, skyTint: '#ffd0b4', skyTints: { sunset: '#ffd9cc' }, haze: 0.85,
    moons: [{ az: -0.45, el: 0.36, deg: 15, tint: '#e8a07c' }],
    terrain: { shape: 'volcanic', water: 'lava', level: -7 },
    tex: { g1: 'burned_ground_01', g2: 'seaside_rock', rock: 'dark_rock_02', road: 'dark_rock', lava: 'cracked_red_ground' },
    tint: { g1: '#75645b', g2: '#665a55', rock: '#6d5c55', road: '#57504e' },
    scale: { g1: 10, g2: 14, rock: 24, road: 9 }, rockSlope: [0.3, 0.5], g2Mix: [0.4, 0.6], lavaGlow: true,
    palette: { __id: 'ash', metal: '#b5aea6', metalDark: '#7a746e', metalRed: '#e0702e', dark: '#3a3432' },
    props: [
      { m: R('rock_07', 'rock_09', 'stone_01', 'namaqualand_boulder_05'), layer: 'mid', density: 95, h: [0.9, 6], clear: 12, collide: 0.4, col: '#6d5b53', sink: 0.12, groups: 2 },
      { m: R('mountainside', 'namaqualand_cliff_01', 'namaqualand_cliff_02'), layer: 'far', density: 7, h: [14, 48], clear: 34, collide: 0.36, col: '#5f4f49', sink: 0.18 },
      { m: V('dryg_a', 'shrub_a'), layer: 'near', density: 2500, verge: 7, h: [0.35, 0.95], clear: 8, bright: 1.7, accept: (m, r) => r },
      { m: V('quiver_a'), layer: 'mid', density: 26, h: [4, 8], clear: 12, collide: 0.1, bright: 1.1 },
    ],
    town: { names: ['Cinderworks', 'Forge Nine', 'Slagport', 'Emberline', 'Basalt Yard'], houses: [...HANGARS, 'kenney_structure-closed', 'qs_base_large'], tint: '#efe2d8', plants: V('quiver_a') },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'ash', kick: '#8d7a70', marker: '#ff9a4a', roadGlow: '#ff6a1a',
  },
  {
    id: 'saltreach', name: 'Coralline', kind: 'Pink flats',
    blurb: 'Endless rose-coloured flats, wind-carved stones and candy skies.',
    skies: { dawn: 'qwantani_dawn', day: 'wasteland_clouds', sunset: 'qwantani_dusk_2', night: 'qwantani_night' }, skyTint: '#fff4f6',
    moons: [{ az: -0.4, el: 0.3, deg: 18, tint: '#ffd3dc' }, { az: -0.02, el: 0.5, deg: 5, tint: '#c9e6e6' }],
    terrain: { shape: 'salt', water: null },
    tex: { g1: 'mud_cracked_dry_03', g2: 'dry_ground_01', rock: 'rock_boulder_dry', road: 'sand_03' },
    tint: { g1: '#e8b9b4', g2: '#d99f9b', rock: '#b98a90', road: '#c99a8c' },
    scale: { g1: 8, g2: 12, rock: 34, road: 7 }, rockSlope: [0.3, 0.5], g2Mix: [0.5, 0.7],
    palette: { __id: 'salt', metal: '#f0ece6', metalDark: '#b4aeaa', metalRed: '#3a9a94', dark: '#4a4648' },
    props: [
      { m: R('moon_rock_02', 'moon_rock_03', 'moon_rock_05'), layer: 'mid', density: 45, h: [1, 8], clear: 12, collide: 0.4, col: '#d9a8a4', sink: 0.18, groups: 3 },
      { m: R('namaqualand_cliff_01', 'mountainside', 'moon_rock_05'), layer: 'far', density: 5, h: [12, 42], clear: 34, collide: 0.36, col: '#c08e92', sink: 0.2 },
      { m: V('dryg_a', 'dryg_b'), layer: 'near', density: 3000, verge: 11, reach: 40, h: [0.35, 0.95], clear: 7.8, bright: 2.4, accept: (m, r) => r },
      { m: V('succulent'), layer: 'near', density: 900, verge: 4, h: [0.25, 0.8], clear: 8.2, bright: 1.5, accept: (m, r) => r },
      { m: V('jacaranda'), layer: 'mid', density: 12, h: [7, 12], clear: 14, collide: 0.06, bright: 1.8, groups: 2 },
    ],
    town: { names: ['Rosewater', 'Pale Harbour', 'Blushing Point', 'Shellgate', 'Last Lantern'], houses: [...HOUSES, 'kenney_hangar-roundb'], tint: '#fff2ee', plants: V('jacaranda', 'lucida') },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'salt', kick: '#f0c4bc', marker: '#7fe6dc', roadGlow: null,
  },
];
for (const p of PLANETS) Object.assign(p.town, { clutter: CLUTTER, parked: LOCALS, port: ['kenney_hangar-largea', 'ship_zenith', 'ship_imperial', 'ship_omen'], gate: 'kenney_gate-complex' });

export function planetById(id) { return PLANETS.find((p) => p.id === id) || PLANETS[0]; }

export function planetModelKeys(p) {
  const s = new Set();
  for (const pr of p.props) for (const m of pr.m) { s.add(m); }
  for (const k of [...p.town.houses, ...p.town.clutter, ...p.town.parked, ...p.town.port, p.town.gate, ...p.town.plants, ...p.traffic, ...p.trucks, ...p.ships]) s.add(k);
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
