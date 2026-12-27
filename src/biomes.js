// Worlds of Speeder Roads. Colours are target colours: photo textures are scaled to match them.
import { CITY_PROPS } from './city.js';
import { landmarkModelKeys } from './landmarks.js';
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
    skies: { dawn: 'qwantani_sunrise', day: 'kloofendal_48d_partly_cloudy', sunset: 'qwantani_sunset', night: 'rogland_clear_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.5, el: 0.27, deg: 12, tint: '#f3e3cf' }, { az: -0.14, el: 0.5, deg: 4, tint: '#d8c4e0' }],
    suns: [{ daz: 0.085, del: -0.03, size: 0.07, k: 1.1, tint: '#ffcf96' }], // twin suns
    mist: [0.0050, 18], terrain: { shape: 'desert', water: null },
    tex: { g1: 'sand_01', g2: 'rocks_ground_05', rock: 'cliff_side', road: 'rocky_trail_02' },
    tint: { g1: '#dcb58a', g2: '#cda27c', rock: '#c48d66', road: '#b7906f' },
    scale: { g1: 9, g2: 11, rock: 34, road: 8 }, rockSlope: [0.24, 0.42], g2Mix: [0.5, 0.66],
    palette: { __id: 'sand', metal: '#ecdfc8', metalDark: '#b9a888', metalRed: '#c06a3a', dark: '#5d5043' },
    props: [
      { m: R('namaqualand_cliff_01', 'namaqualand_cliff_02', 'mountainside'), layer: 'far', density: 5, h: [14, 44], clear: 34, collide: 0.36, col: '#cf8f60', sink: 0.18, accept: (m) => 0.35 + m },
      { m: R('namaqualand_boulder_02', 'namaqualand_boulder_03', 'namaqualand_boulder_04', 'namaqualand_boulder_06'), layer: 'mid', density: 80, h: [1.6, 7.5], clear: 12, collide: 0.4, col: '#d39a6a', sink: 0.12, groups: 3 },
      { m: R('pebble_a', 'pebble_b'), layer: 'mid', density: 170, h: [0.7, 2.6], clear: 11, collide: 0.36, col: '#d39a6a', sink: 0.2, groups: 4 },
      { m: V('quiver_a', 'quiver_b'), layer: 'mid', density: 150, h: [4, 9.5], clear: 11, collide: 0.1, bright: 1.7, groups: 3 },
      { m: V('dryg_a', 'dryg_b'), layer: 'near', density: 4500, verge: 13, reach: 42, h: [0.35, 0.95], clear: 7.8, bright: 2.1, accept: (m, r) => r },
      { m: V('shrub_a', 'lucida', 'succulent'), layer: 'near', density: 1500, verge: 3, reach: 44, h: [0.4, 1.3], clear: 8.8, bright: 1.7, accept: (m, r) => r },
      { m: R('namaqualand_stones_01_1'), layer: 'near', density: 600, verge: 1.4, h: [0.12, 0.5], clear: 8.2, col: '#d8a273' },
      { m: R('pebble_a', 'pebble_b', 'pebble_c'), layer: 'near', density: 2600, verge: 6, reach: 46, h: [0.1, 0.9], clear: 8, col: '#cf9a6c', sink: 0.2, accept: (m, r) => 0.25 + r },
      { m: V('lucida', 'shrub_a'), layer: 'mid', density: 420, h: [0.9, 2.4], clear: 11, bright: 1.6, groups: 5 },
      { m: ['qs_roof_antenna'], layer: 'mid', density: 2.2, h: [6, 9.5], clear: 18, collide: 0.15, tint: '#efe4d0', groups: 4 }, // moisture-farm masts
      { m: ['qs_house_cylinder', 'qs_geodesicdome', 'qs_house_single'], layer: 'mid', density: 1.4, h: [3.6, 5.6], clear: 20, collide: 0.45, tint: '#efe2cc', flat: true, groups: 2 }, // lonely homesteads out on the sand
      { m: ['qs_solarpanel_structure', 'kenney_machine-generator'], layer: 'mid', density: 0.7, h: [1.6, 2.6], clear: 18, collide: 0.4, tint: '#e6dac4', groups: 2 },
    ],
    town: { names: ['Dunerest', 'Kessa Wells', 'Old Varn', 'Sandreach', 'Tibra Flats', 'Mirro Station', 'Hallowspring'], houses: [...HOUSES, 'kenney_hangar-rounda', 'kenney_hangar-roundb'], tint: '#fff0d8', plants: V('quiver_b', 'lucida') },
    grass: { key: 'v_dryg_b', col: '#cda66c', h: [0.35, 0.95], n: 0.42, min: 0.02, bare: 0.5 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'dust', kick: '#edc794', marker: '#ffc069', roadGlow: null,
  },
  {
    id: 'verdaan', name: 'Verdaan', kind: 'Forest moon',
    blurb: 'Tall firs, ferny verges and quiet lakes, with a huge neighbour world overhead.',
    skies: { dawn: 'belfast_sunset', day: 'sunflowers', sunset: 'qwantani_sunset', night: 'dikhololo_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.42, el: 0.25, deg: 21, tint: '#bcd6e6' }],
    mist: [0.0110, 15], terrain: { shape: 'forest', water: 'water', level: 0 },
    tex: { g1: 'sparse_grass', g2: 'leafy_grass', rock: 'aerial_rocks_02', road: 'stony_dirt_path' },
    tint: { g1: '#76914c', g2: '#8d9f5c', rock: '#8c8d80', road: '#a08b6e' },
    scale: { g1: 8, g2: 9, rock: 26, road: 7 }, rockSlope: [0.36, 0.55], g2Mix: [0.44, 0.64], forestFar: '#4b673f',
    palette: { __id: 'forest', metal: '#ded6bb', metalDark: '#8f8a72', metalRed: '#a8683c', dark: '#45453a' },
    props: [
      { m: V('fir_a', 'fir_b', 'firsap_a'), layer: 'far', density: 3000, h: [11, 34], clear: 13, collide: 0.05, bright: 1.7, accept: (m) => m * m, sink: 0.015 },
      { m: V('island_a', 'treesmall', 'jacaranda'), layer: 'mid', density: 420, h: [7, 16], clear: 13, collide: 0.06, bright: 1.75, accept: (m) => 1.05 - m * 0.8 },
      { m: V('firsap_b', 'firsap_a'), layer: 'mid', density: 600, verge: 0.5, reach: 40, h: [2, 6], clear: 11, bright: 1.4, accept: (m) => 0.15 + 0.7 * m },
      { m: V('grass_b', 'dryg_b'), layer: 'near', density: 5000, verge: 26, h: [0.4, 0.9], clear: 8.0, bright: 3.4 },
      { m: V('fern_a', 'fern_b'), layer: 'near', density: 2500, verge: 3, h: [0.5, 1.2], clear: 8.8, bright: 1.9, accept: (m, r) => m * 0.6 + r * 0.6 },
      { m: V('shrub_b', 'lucida'), layer: 'near', density: 900, verge: 2.5, h: [0.5, 1.2], clear: 8.8, bright: 1.4, accept: (m, r) => r },
      { m: R('pebble_b', 'pebble_c'), layer: 'near', density: 1500, verge: 2.5, reach: 46, h: [0.12, 0.8], clear: 8, col: '#8d8c78', sink: 0.2, accept: (m, r) => 0.25 + r },
      { m: V('shrub_b', 'treesmall'), layer: 'mid', density: 420, h: [1.4, 4], clear: 11, bright: 1.5, groups: 3 },
      { m: V('branch'), layer: 'near', density: 900, verge: 0.8, h: [0.3, 0.7], clear: 9, bright: 1.6, accept: (m) => m },
      { m: R('rock_moss_set_01_1', 'rock_moss_set_01_3', 'rock_face_02'), layer: 'mid', density: 60, h: [0.8, 4], clear: 11, collide: 0.4, col: '#8b8d74', sink: 0.15 },
      { m: R('dead_tree_trunk_02'), layer: 'mid', density: 22, h: [0.6, 1.2], clear: 11, col: '#8a745a' },
    ],
    town: { names: ['Fernhollow', 'Canopy Rest', 'Mosswatch', 'Lowroot', 'Greenmere'], houses: [...HOUSES, 'kenney_hangar-roundglass'], tint: '#f4ecd6', plants: V('treesmall', 'firsap_a') },
    grass: { key: 'v_grass_b', col: '#6f8a48', h: [0.35, 0.95], n: 1, min: 0.45, bare: 0.12 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'spores', kick: '#c9bd94', marker: '#ffe09a', roadGlow: null,
  },
  {
    id: 'kryos', name: 'Kryos', kind: 'Snow world',
    blurb: 'Fresh snow, frozen lakes and dark firs beneath long blue peaks.',
    skies: { dawn: 'rosendal_park_sunset', day: 'kloofendal_43d_clear', sunset: 'qwantani_dusk_2', night: 'qwantani_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.5, el: 0.38, deg: 11, tint: '#dbe8ff' }, { az: 0.2, el: 0.56, deg: 4.5, tint: '#ffd9cf' }],
    mist: [0.0070, 13], terrain: { shape: 'ice', water: 'ice', level: 0 },
    tex: { g1: 'snow_02', g2: 'snow_01', rock: 'rock_boulder_dry', road: 'rocky_terrain_02' },
    tint: { g1: '#e9eff8', g2: '#dde7f4', rock: '#8a95a6', road: '#a9b3c2' },
    scale: { g1: 11, g2: 10, rock: 32, road: 9 }, rockSlope: [0.4, 0.58], g2Mix: [0.45, 0.65],
    palette: { __id: 'ice', metal: '#eef2f6', metalDark: '#b8c2cc', metalRed: '#e0623a', dark: '#4a5058' },
    props: [
      { m: V('fir_a', 'firsap_a', 'firsap_b'), layer: 'far', density: 1450, h: [6, 24], clear: 12, collide: 0.05, bright: 2.1, frost: 0.6, accept: (m) => 1 - m * 0.75, sink: 0.02 },
      { m: R('moon_rock_02', 'moon_rock_03', 'moon_rock_05', 'rock_face_01'), layer: 'mid', density: 60, h: [1, 7], clear: 12, collide: 0.4, col: '#b4bfcd', sink: 0.2 },
      { m: R('pebble_b', 'pebble_c'), layer: 'near', density: 2200, verge: 4, reach: 46, h: [0.12, 0.9], clear: 8, col: '#b9c3d0', sink: 0.2, accept: (m, r) => 0.25 + r },
      { m: R('mountainside', 'namaqualand_cliff_01'), layer: 'far', density: 2.2, h: [16, 46], clear: 40, collide: 0.36, col: '#93a0b2', sink: 0.2 },
      { m: V('firsap_b'), layer: 'near', density: 900, verge: 0.8, h: [0.7, 2.2], clear: 10, bright: 2.1, frost: 0.55 },
    ],
    town: { names: ['Frostgate', 'Icehold', 'Whiteshelf', 'Polar Seven', 'Glimmerbase'], houses: [...HANGARS, 'kenney_hangar-roundglass', 'qs_geodesicdome', 'qs_base_large'], tint: '#ffffff', plants: V('firsap_a', 'firsap_b') },
    grass: { key: 'v_dryg_a', col: '#c3ccd6', sat: 0.12, h: [0.25, 0.6], n: 0.3, min: 0, bare: 0.55 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'snow', kick: '#f6faff', marker: '#8fdcff', roadGlow: '#4fc8ff',
  },
  {
    id: 'ashfall', name: 'Ashfall', kind: 'Ember world',
    blurb: 'Dark basalt and slow orange rivers under a warm, smoky sky.',
    skies: { dawn: 'belfast_sunset', day: 'rosendal_park_sunset', sunset: 'wasteland_clouds', night: 'rogland_clear_night' }, skyTint: '#ffd0b4', skyTints: { sunset: '#ffd9cc' }, haze: 0.85,
    moons: [{ az: -0.45, el: 0.36, deg: 15, tint: '#e8a07c' }],
    mist: [0.0060, 15], terrain: { shape: 'volcanic', water: 'lava', level: -7 },
    tex: { g1: 'burned_ground_01', g2: 'seaside_rock', rock: 'dark_rock_02', road: 'dark_rock', lava: 'cracked_red_ground' },
    tint: { g1: '#75645b', g2: '#665a55', rock: '#6d5c55', road: '#57504e' },
    scale: { g1: 10, g2: 14, rock: 24, road: 9 }, rockSlope: [0.3, 0.5], g2Mix: [0.4, 0.6], lavaGlow: true,
    palette: { __id: 'ash', metal: '#b5aea6', metalDark: '#7a746e', metalRed: '#e0702e', dark: '#3a3432' },
    props: [
      { m: R('rock_07', 'rock_09', 'stone_01', 'namaqualand_boulder_05'), layer: 'mid', density: 150, h: [0.8, 6], clear: 12, collide: 0.4, col: '#6d5b53', sink: 0.12, groups: 2 },
      { m: R('mountainside', 'namaqualand_cliff_01', 'namaqualand_cliff_02'), layer: 'far', density: 7, h: [14, 48], clear: 34, collide: 0.36, col: '#5f4f49', sink: 0.18 },
      { m: R('pebble_a', 'pebble_c'), layer: 'near', density: 3400, verge: 7, reach: 46, h: [0.12, 1.1], clear: 8, col: '#675750', sink: 0.2, accept: (m, r) => 0.25 + r },
      { m: V('dryg_a', 'shrub_a'), layer: 'near', density: 2500, verge: 7, h: [0.35, 0.95], clear: 8, bright: 1.7, accept: (m, r) => r },
      { m: V('quiver_a'), layer: 'mid', density: 26, h: [4, 8], clear: 12, collide: 0.1, bright: 1.1 },
    ],
    town: { names: ['Cinderworks', 'Forge Nine', 'Slagport', 'Emberline', 'Basalt Yard'], houses: [...HANGARS, 'kenney_structure-closed', 'qs_base_large'], tint: '#efe2d8', plants: V('quiver_a') },
    grass: { key: 'v_dryg_a', col: '#8a6a50', h: [0.3, 0.75], n: 0.35, min: 0, bare: 0.52 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'ash', kick: '#8d7a70', marker: '#ff9a4a', roadGlow: '#ff6a1a',
  },
  {
    id: 'saltreach', name: 'Coralline', kind: 'Pink flats',
    blurb: 'Endless rose-coloured flats, wind-carved stones and candy skies.',
    skies: { dawn: 'qwantani_dawn', day: 'wasteland_clouds', sunset: 'qwantani_dusk_2', night: 'rogland_clear_night' }, skyTint: '#fff4f6',
    moons: [{ az: -0.4, el: 0.3, deg: 18, tint: '#ffd3dc' }, { az: -0.02, el: 0.5, deg: 5, tint: '#c9e6e6' }],
    mist: [0.0070, 11], terrain: { shape: 'salt', water: null },
    tex: { g1: 'mud_cracked_dry_03', g2: 'dry_ground_01', rock: 'rock_boulder_dry', road: 'sand_03' },
    tint: { g1: '#e8b9b4', g2: '#d99f9b', rock: '#b98a90', road: '#c99a8c' },
    scale: { g1: 8, g2: 12, rock: 34, road: 7 }, rockSlope: [0.3, 0.5], g2Mix: [0.5, 0.7],
    palette: { __id: 'salt', metal: '#f0ece6', metalDark: '#b4aeaa', metalRed: '#3a9a94', dark: '#4a4648' },
    props: [
      { m: R('moon_rock_02', 'moon_rock_03', 'moon_rock_05'), layer: 'mid', density: 80, h: [0.9, 8], clear: 12, collide: 0.4, col: '#d9a8a4', sink: 0.18, groups: 3 },
      { m: R('namaqualand_cliff_01', 'mountainside', 'moon_rock_05'), layer: 'far', density: 5, h: [12, 42], clear: 34, collide: 0.36, col: '#c08e92', sink: 0.2 },
      { m: R('pebble_a', 'pebble_b', 'pebble_c'), layer: 'near', density: 2400, verge: 5, reach: 46, h: [0.1, 0.8], clear: 8, col: '#d2a09c', sink: 0.2, accept: (m, r) => 0.25 + r },
      { m: V('dryg_a', 'dryg_b'), layer: 'near', density: 3000, verge: 11, reach: 40, h: [0.35, 0.95], clear: 7.8, bright: 2.4, accept: (m, r) => r },
      { m: V('succulent'), layer: 'near', density: 900, verge: 4, h: [0.25, 0.8], clear: 8.2, bright: 1.5, accept: (m, r) => r },
      { m: V('jacaranda'), layer: 'mid', density: 12, h: [7, 12], clear: 14, collide: 0.06, bright: 1.8, groups: 2 },
    ],
    town: { names: ['Rosewater', 'Pale Harbour', 'Blushing Point', 'Shellgate', 'Last Lantern'], houses: [...HOUSES, 'kenney_hangar-roundb'], tint: '#fff2ee', plants: V('jacaranda', 'lucida') },
    grass: { key: 'v_dryg_b', col: '#dba08e', h: [0.35, 1.0], n: 0.7, min: 0.08, bare: 0.36 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'salt', kick: '#f0c4bc', marker: '#7fe6dc', roadGlow: null,
  },
  {
    id: 'thalassa', name: 'Thalassa', kind: 'Ocean world',
    blurb: 'Island hops over turquoise sea on long bridges, with sails out on the water.',
    skies: { dawn: 'qwantani_dawn', day: 'kloofendal_43d_clear', sunset: 'qwantani_sunset', night: 'rogland_clear_night' }, skyTint: '#ffffff',
    moons: [{ az: -0.36, el: 0.22, deg: 26, tint: '#d6ecf4' }],
    mist: [0.0045, 12], terrain: { shape: 'coast', water: 'water', level: 0 }, waterCol: '#167a86',
    tex: { g1: 'grass_ground', g2: 'gravelly_sand', rock: 'cliff_side', road: 'sandy_gravel', beach: 'coast_sand_01' },
    tint: { g1: '#7e9550', g2: '#b9a37c', rock: '#a89a86', road: '#c4b49a', beach: '#e6d3ad' },
    scale: { g1: 8, g2: 10, rock: 30, road: 7, beach: 9 }, rockSlope: [0.32, 0.5], g2Mix: [0.52, 0.7], beachH: 3.2,
    palette: { __id: 'sea', metal: '#f3f1ea', metalDark: '#9aa6ad', metalRed: '#2f8fa8', dark: '#3d4a52' },
    props: [
      { m: V('island_a', 'island_b'), layer: 'mid', density: 260, h: [7, 15], clear: 12, collide: 0.06, bright: 1.7, accept: (m, r) => 0.2 + r * 0.8 },
      { m: V('jacaranda', 'treesmall'), layer: 'mid', density: 70, h: [5, 11], clear: 13, collide: 0.06, bright: 1.7, groups: 2 },
      { m: V('grass_b', 'dryg_b'), layer: 'near', density: 3800, verge: 18, h: [0.4, 0.9], clear: 8, bright: 3, accept: (m, r) => 0.3 + r },
      { m: V('shrub_a', 'shrub_b', 'succulent'), layer: 'near', density: 1200, verge: 3, h: [0.4, 1.2], clear: 8.6, bright: 1.6, accept: (m, r) => r },
      { m: R('rock_07', 'rock_09', 'namaqualand_boulder_03'), layer: 'mid', density: 60, h: [0.8, 4.5], clear: 12, collide: 0.4, col: '#a3968a', sink: 0.15, groups: 2 },
      { m: R('pebble_a', 'pebble_b'), layer: 'near', density: 1200, verge: 3, reach: 44, h: [0.1, 0.7], clear: 8, col: '#b2a38f', sink: 0.2, accept: (m, r) => 0.25 + r },
      { m: R('namaqualand_cliff_01', 'namaqualand_cliff_02', 'mountainside'), layer: 'far', density: 6, h: [16, 44], clear: 30, collide: 0.36, col: '#9c8f80', sink: 0.1, sea: 'rock', deep: 1.5 }, // sea stacks
      { m: ['kenney_boat-sail-a', 'kenney_boat-sail-b'], layer: 'far', density: 9, h: [7, 11], clear: 40, sea: 'float', deep: 3, lift: -0.4 },
      { m: ['kenney_boat-fishing-small', 'kenney_boat-speed-a'], layer: 'mid', density: 6, h: [2.5, 4], clear: 30, sea: 'float', deep: 2.5, lift: -0.3 },
      { m: ['qs_house_single', 'qs_house_cylinder'], layer: 'mid', density: 1.2, h: [3.6, 5], clear: 20, collide: 0.45, tint: '#f6f2ea', flat: true, groups: 3 },
    ],
    town: { names: ['Saltmere', 'Gullhaven', 'Tidewatch', 'Coral Steps', 'Bluemouth', 'Low Lantern'], houses: [...HOUSES, 'kenney_hangar-roundglass'], tint: '#fffaf0', plants: V('island_b', 'treesmall') },
    grass: { key: 'v_grass_b', col: '#7f9a55', h: [0.35, 0.9], n: 0.8, min: 0.3, bare: 0.2 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'salt', kick: '#d9eef2', marker: '#7fe6ff', roadGlow: null,
  },
  {
    id: 'mirefen', name: 'Mirefen', kind: 'Swamp moon',
    blurb: 'Misty mangrove marsh, still water and boardwalk bridges, with fireflies after dark.',
    skies: { dawn: 'belfast_sunset', day: 'table_mountain_1', sunset: 'qwantani_dusk_2', night: 'dikhololo_night' }, skyTint: '#f2f6e4', haze: 0.8,
    moons: [{ az: -0.48, el: 0.3, deg: 17, tint: '#e4f0c8' }, { az: 0.1, el: 0.46, deg: 6, tint: '#f0d8c0' }],
    mist: [0.016, 9], terrain: { shape: 'swamp', water: 'water', level: 0 }, waterCol: '#2c4a34',
    tex: { g1: 'brown_mud_leaves_01', g2: 'forest_leaves_04', rock: 'rock_ground', road: 'wood_chip_path', beach: 'brown_mud' },
    tint: { g1: '#5e6a3c', g2: '#6f6a40', rock: '#6f7062', road: '#8a7458', beach: '#5d5444' },
    scale: { g1: 7, g2: 8, rock: 24, road: 6, beach: 7 }, rockSlope: [0.4, 0.6], g2Mix: [0.45, 0.62], beachH: 1.4, forestFar: '#3f5233',
    palette: { __id: 'swamp', metal: '#d4cfb8', metalDark: '#7d7a66', metalRed: '#9a6a3a', dark: '#3c3c32' },
    props: [
      { m: V('island_a', 'island_b', 'treesmall'), layer: 'far', density: 1500, h: [8, 22], clear: 12, collide: 0.05, bright: 1.45, accept: (m) => 0.3 + m * 0.7, sink: 0.02 },
      { m: V('fir_b', 'firsap_a'), layer: 'mid', density: 160, h: [6, 15], clear: 12, collide: 0.05, bright: 1.3, groups: 3 },
      { m: R('dead_tree_trunk_02'), layer: 'mid', density: 70, h: [0.8, 1.6], clear: 10, col: '#6e5d48', groups: 2 },
      { m: V('fern_a', 'fern_b'), layer: 'near', density: 3500, verge: 5, h: [0.5, 1.3], clear: 8.4, bright: 1.7, accept: (m, r) => 0.2 + r },
      { m: V('grass_b', 'dryg_b'), layer: 'near', density: 4500, verge: 20, h: [0.5, 1.1], clear: 8, bright: 2.6 },
      { m: V('shrub_b', 'lucida'), layer: 'near', density: 900, verge: 2.5, h: [0.6, 1.4], clear: 8.8, bright: 1.3, accept: (m, r) => r },
      { m: R('rock_moss_set_01_1', 'rock_moss_set_01_3'), layer: 'mid', density: 50, h: [0.8, 3], clear: 11, collide: 0.4, col: '#6f7458', sink: 0.2 },
      { m: V('branch'), layer: 'near', density: 700, verge: 0.8, h: [0.3, 0.7], clear: 9, bright: 1.4 },
    ],
    town: { names: ['Stillwater', 'Reedhold', 'Lanternmoss', 'Old Pilings', 'Fogmere'], houses: [...HOUSES, 'kenney_hangar-roundglass'], tint: '#e9e4d0', plants: V('treesmall', 'fern_a') },
    grass: { key: 'v_grass_b', col: '#5f7040', h: [0.45, 1.1], n: 1, min: 0.35, bare: 0.15 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'spores', kick: '#a9b08a', marker: '#c8ff8a', roadGlow: null,
  },
  {
    id: 'aurelia', name: 'Aurelia Prime', kind: 'City world',
    blurb: 'A planet-wide city: one tower district after another, with sky lanes overhead.',
    skies: { dawn: 'qwantani_dawn', day: 'kloofendal_48d_partly_cloudy', sunset: 'belfast_sunset', night: 'qwantani_night' }, skyTint: '#fff4e6', skyTints: { night: '#ffcf9a' }, haze: 0.9,
    moons: [{ az: -0.4, el: 0.34, deg: 9, tint: '#f2e2d0' }],
    mist: [0.006, 14], terrain: { shape: 'metro', water: null },
    tex: { g1: 'concrete_floor_02', g2: 'worn_asphalt', rock: 'concrete_layers', road: 'clean_asphalt' },
    tint: { g1: '#9b958c', g2: '#6d6a66', rock: '#8c8780', road: '#55575a' },
    scale: { g1: 12, g2: 14, rock: 20, road: 10 }, rockSlope: [0.3, 0.45], g2Mix: [0.48, 0.62],
    palette: { __id: 'metro', metal: '#d9d6d0', metalDark: '#7c7f86', metalRed: '#d07a2a', dark: '#2f3238' },
    props: [
      { m: ['kenney_supports-high', 'kenney_structure-closed', 'qs_building_l'], layer: 'far', density: 10, h: [26, 70], clear: 30, collide: 0.45, tint: '#cfcac2', flat: true, groups: 3 },
      { m: ['kenney_hangar-largea', 'kenney_hangar-smalla', 'qs_base_large'], layer: 'mid', density: 5, h: [8, 16], clear: 18, collide: 0.45, tint: '#e2ddd4', flat: true, groups: 2 },
      { m: ['prop_tanks', 'kenney_machine-generator', 'kenney_machine-barrellarge'], layer: 'mid', density: 14, h: [3, 7], clear: 13, collide: 0.4, tint: '#d8d3ca', groups: 3 },
      { m: ['kenney_satellitedish-large', 'kenney_machine-wireless', 'prop_mast'], layer: 'mid', density: 6, h: [6, 14], clear: 14, collide: 0.3, tint: '#e6e1d8' },
      { m: ['prop_crate', 'prop_cratelong', 'kenney_barrels'], layer: 'near', density: 120, verge: 0.5, h: [1, 2.4], clear: 9, collide: 0.4, tint: '#d4cfc6' },
      { m: V('dryg_a', 'dryg_b'), layer: 'near', density: 1400, verge: 6, h: [0.25, 0.6], clear: 8, bright: 1.8, accept: (m, r) => r * 0.8 },
    ],
    town: { names: ['Meridian', 'Crown Spire', 'Low Ninth', 'Halcyon Ward', 'The Galleria', 'Vantage', 'Old Senate Row', 'Skyreach', 'Ninefold'], houses: [...HOUSES], tint: '#fff4e4', plants: V('treesmall', 'lucida'), cities: true, gap: [50, 60], first: 140, tall: 1.75 },
    grass: { key: 'v_dryg_a', col: '#8a8a70', h: [0.2, 0.5], n: 0.2, min: 0, bare: 0.6 },
    traffic: LOCALS, trucks: TRUCKS, ships: SHIPS, weather: 'dust', kick: '#cfc8bd', marker: '#ffb45a', roadGlow: '#ff9a3a',
  },
];
const LANDMARKS = { tashari: ['wreck', 'rocket', 'crater'], verdaan: ['statue', 'wreck'], kryos: ['crystals', 'rocket', 'wreck'], ashfall: ['crater', 'crystals', 'wreck'], saltreach: ['crystals', 'wreck', 'crater'], thalassa: ['rocket', 'statue'], mirefen: ['wreck', 'statue'], aurelia: ['statue', 'rocket'] };
for (const p of PLANETS) p.landmarks = p.landmarks || LANDMARKS[p.id] || [];
for (const p of PLANETS) p.capital = p.capital || ['ship_imperial', 'ship_zenith', 'ship_omen']; // capital ships high in the sky
for (const p of PLANETS) Object.assign(p.town, { clutter: CLUTTER, parked: LOCALS, port: ['kenney_hangar-largea', 'ship_zenith', 'ship_imperial', 'ship_omen'], gate: 'kenney_gate-complex' });

export function planetById(id) { return PLANETS.find((p) => p.id === id) || PLANETS[0]; }

export function planetModelKeys(p) {
  const s = new Set(['kenney_gate-simple']);
  for (const pr of p.props) for (const m of pr.m) { s.add(m); }
  for (const k of landmarkModelKeys(p)) s.add(k);
  for (const k of [...p.town.houses, ...p.town.clutter, ...p.town.parked, ...p.town.port, p.town.gate, p.grass.key, ...CITY_PROPS, ...p.town.plants, ...p.traffic, ...p.trucks, ...p.ships]) s.add(k);
  return [...s];
}

// Height function factory. Returns { H(x,z), mask(x,z) } in metres.
export function makeHeightFn(planet, seed) {
  const n = new Simplex2(seed);
  const m = new Simplex2(seed + 1013);
  // mounds, hollows and gullies a few metres across, so the ground isn't smooth between the big hills
  const bumps = (x, z, a) => {
    const patch = 0.35 + 0.65 * smoothstep(-0.3, 0.5, m.noise(x * 0.004 + 9, z * 0.004));
    return a * patch * (n.noise(x * 0.018 + 31, z * 0.018) * 1.0 + n.noise(x * 0.041, z * 0.041 + 17) * 0.45 + n.noise(x * 0.11, z * 0.11) * 0.16);
  };
  switch (planet.terrain.shape) {
    case 'desert': return {
      H(x, z) {
        const w = n.fbm(x * 0.0009, z * 0.0009, 2) * 140;
        const dn = n.noise((x + w) * 0.0032, (z - w) * 0.0015);
        let h = Math.pow(1 - Math.abs(dn), 2.4) * 14;
        h += n.fbm(x * 0.0006 + 50, z * 0.0006, 3) * 28 + 18;
        const mm = m.fbm(x * 0.0011 + 300, z * 0.0011 - 120, 4) + m.noise(x * 0.013, z * 0.013) * 0.022 + m.noise(x * 0.034, z * 0.034) * 0.009; // ragged cliff line
        const t = smoothstep(0.24, 0.33, mm);
        if (t > 0) h = h * (1 - t * 0.5) + t * (62 + 26 * m.noise(x * 0.002, z * 0.002));
        return h + bumps(x, z, 1.5 + t * 3);
      },
      mask(x, z) { return smoothstep(0.12, 0.3, m.fbm(x * 0.0011 + 300, z * 0.0011 - 120, 4)); },
    };
    case 'forest': return {
      H(x, z) {
        let h = n.fbm(x * 0.0011, z * 0.0011, 5) * 52 + 9;
        h += n.ridged(x * 0.0035, z * 0.0035, 3) * 9;
        return h + bumps(x, z, 1.9);
      },
      mask(x, z) { return smoothstep(-0.3, 0.12, m.fbm(x * 0.0021 + 77, z * 0.0021, 3)); },
    };
    case 'ice': return {
      H(x, z) {
        let h = n.fbm(x * 0.0014, z * 0.0014, 4) * 11 + 3;
        const mk = smoothstep(0.08, 0.45, m.fbm(x * 0.00045 + 11, z * 0.00045, 3));
        if (mk > 0) h += n.ridged(x * 0.002, z * 0.002, 5) * 240 * mk;
        return h + bumps(x, z, 1.1 + mk * 5);
      },
      mask(x, z) { return smoothstep(0.08, 0.45, m.fbm(x * 0.00045 + 11, z * 0.00045, 3)); },
    };
    case 'volcanic': return {
      H(x, z) {
        let h = n.fbm(x * 0.0012, z * 0.0012, 5) * 42;
        const mk = smoothstep(-0.25, 0.35, m.fbm(x * 0.0006, z * 0.0006, 2));
        h += n.ridged(x * 0.0028 + 40, z * 0.0028, 5) * 75 * mk;
        return h - 3 + bumps(x, z, 1.7 + mk * 2.5);
      },
      mask(x, z) { return smoothstep(-0.25, 0.35, m.fbm(x * 0.0006, z * 0.0006, 2)); },
    };
    case 'coast': return { // islands and channels: low green land, sandy shores, and open sea between
      H(x, z) {
        const c = m.fbm(x * 0.00055 + 40, z * 0.00055 - 70, 4) + n.noise(x * 0.0021, z * 0.0021) * 0.12;
        let h = c * 34 + 1.5;
        if (h > 0) h = h * 0.55 + n.fbm(x * 0.0024, z * 0.0024, 3) * 10 * smoothstep(0, 18, h) + bumps(x, z, 1.2);
        const cl = smoothstep(0.25, 0.45, m.noise(x * 0.0013 + 7, z * 0.0013)); // stretches of tall cliffs
        if (cl > 0 && h > 0) h += n.ridged(x * 0.004, z * 0.004, 3) * 26 * cl * smoothstep(0, 6, h);
        return h;
      },
      mask(x, z) { return smoothstep(-0.05, 0.25, m.fbm(x * 0.00055 + 40, z * 0.00055 - 70, 4)); },
    };
    case 'swamp': return { // flat marsh, threaded with pools and channels, a few low hummocks
      H(x, z) {
        let h = n.fbm(x * 0.0016, z * 0.0016, 4) * 4 + 0.7;
        const pool = smoothstep(-0.12, 0.22, m.fbm(x * 0.0042 + 9, z * 0.0042, 3) + n.noise(x * 0.013, z * 0.013) * 0.08);
        h -= pool * 3.6;
        h += smoothstep(0.35, 0.7, n.noise(x * 0.0009 + 3, z * 0.0009)) * 16;
        return h + bumps(x, z, 0.5);
      },
      mask(x, z) { return smoothstep(-0.2, 0.3, m.fbm(x * 0.002 + 77, z * 0.002, 3)); },
    };
    case 'metro': return { // the ground is mostly paved and level, raised in broad terraces
      H(x, z) {
        const t = n.fbm(x * 0.0007, z * 0.0007, 3) * 40;
        return Math.round(t / 6) * 6 * 0.7 + t * 0.3 + bumps(x, z, 0.25);
      },
      mask(x, z) { return smoothstep(0, 0.4, m.fbm(x * 0.002, z * 0.002, 2)); },
    };
    case 'salt': default: return {
      H(x, z) {
        let h = n.fbm(x * 0.0018, z * 0.0018, 4) * 2.4 + bumps(x, z, 0.55);
        const mk = smoothstep(0.32, 0.6, m.fbm(x * 0.00038, z * 0.00038, 3));
        if (mk > 0) h += n.ridged(x * 0.0017, z * 0.0017, 5) * 230 * mk + bumps(x, z, 4 * mk);
        return h;
      },
      mask(x, z) { return smoothstep(0.32, 0.6, m.fbm(x * 0.00038, z * 0.00038, 3)); },
    };
  }
}
