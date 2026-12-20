// Planet definitions: look, terrain shape, scenery and weather.
// Every planet here is an original world made for this game.
import { Simplex2, smoothstep } from './noise.js';

export const PLANETS = [
  {
    id: 'tashari', name: 'Tashari', kind: 'Desert world · twin suns',
    blurb: 'Endless dunes, mesas and sun-bleached wrecks under two suns.',
    sky: { zenith: '#4f86d1', horizon: '#ecd6ad', ground: '#c9a06a', sunColor: '#fff0d2', sunI: 3.2,
      hemiSky: '#c4d8ef', hemiGround: '#c89a62', hemiI: 1.25, fog: 0.00042,
      suns: [{ size: 0.022, color: '#fff6e0' }, { size: 0.014, color: '#ffc27a', azOff: 0.22, elOff: -0.05 }],
      bodies: [{ type: 'moon', az: 2.4, el: 0.42, size: 0.045, a: '#d8d4cc', b: '#9a958c' }],
      sunset: '#ff9c55' },
    terrain: { shape: 'desert', water: null },
    tex: { g1: 'sand', g1Luma: true, g2: 'ground_dirt', g2Luma: true, rock: 'rock', rockLuma: true, road: 'ground_dirt', roadLuma: true },
    col: { g1: '#f0c48c', g2: '#d9a874', rock: '#c98454', rock2: '#ecbd86', road: '#9c7150', far: '#000000' },
    scale: { g1: 9, g2: 22, rock: 38, road: 12 },
    strata: true, rockSlope: [0.32, 0.5],
    props: ['rock', 'spire', 'arch', 'tower', 'dome', 'wreck', 'bones', 'scrub'],
    weather: 'dust', kick: '#e7c38f', marker: '#ffad4a', roadGlow: null,
  },
  {
    id: 'verdaan', name: 'Verdaan', kind: 'Forest moon',
    blurb: 'Weave between giant trees on a misty moon beneath a ringed gas giant.',
    sky: { zenith: '#5f93c9', horizon: '#cfe2da', ground: '#55704a', sunColor: '#fff3d8', sunI: 2.7,
      hemiSky: '#d8ece0', hemiGround: '#40603a', hemiI: 1.15, fog: 0.00095,
      suns: [{ size: 0.02, color: '#fff7e6' }],
      bodies: [{ type: 'gas', az: -0.75, el: 0.33, size: 0.2, a: '#e9c79a', b: '#a8744e', ring: true }],
      sunset: '#ffb070' },
    terrain: { shape: 'forest', water: 'water', level: 0 },
    tex: { g1: 'moss', g2: 'ground_leaves', rock: 'rock', rockLuma: true, road: 'ground_dirt' },
    col: { g1: '#8d9c76', g2: '#9a8672', rock: '#8a9184', rock2: '#6f7a6a', road: '#b9a07e', far: '#2f4a26' },
    scale: { g1: 7, g2: 9, rock: 30, road: 8 },
    rockSlope: [0.42, 0.62], forestFar: true, g2Mix: [0.42, 0.6],
    props: ['tree', 'smalltree', 'fern', 'log', 'mossrock'],
    weather: 'spores', kick: '#9bb07a', marker: '#ffd27a', roadGlow: null,
  },
  {
    id: 'kryos', name: 'Kryos', kind: 'Ice world · auroras',
    blurb: 'Frozen lakes, crystal spires and towering glaciers. Auroras at night.',
    sky: { zenith: '#6d9bd6', horizon: '#e7eff8', ground: '#cfdbe8', sunColor: '#ffffff', sunI: 2.6,
      hemiSky: '#e2ecff', hemiGround: '#a9bdd2', hemiI: 1.25, fog: 0.00062,
      suns: [{ size: 0.016, color: '#ffffff' }],
      bodies: [{ type: 'moon', az: 1.2, el: 0.3, size: 0.05, a: '#e4ecf6', b: '#9aa9bb' }, { type: 'moon', az: 1.45, el: 0.44, size: 0.022, a: '#f1e2d6', b: '#b8a596' }],
      sunset: '#ffb6a0', aurora: true },
    terrain: { shape: 'ice', water: 'ice', level: 0 },
    tex: { g1: 'snow', g2: 'ice_cracked', g2Luma: true, rock: 'rock', rockLuma: true, road: 'ice', roadLuma: true },
    col: { g1: '#ffffff', g2: '#bcd6ec', rock: '#7f8da0', rock2: '#5e6b7d', road: '#a9c4dc', far: '#000000', snow: '#f4f8ff' },
    scale: { g1: 10, g2: 24, rock: 34, road: 14 },
    rockSlope: [0.45, 0.65], snowLine: 30,
    props: ['crystal', 'bigcrystal', 'snowrock', 'antenna', 'wreck'],
    weather: 'snow', kick: '#f2f7ff', marker: '#62d0ff', roadGlow: '#4fc8ff',
  },
  {
    id: 'ashfall', name: 'Ashfall', kind: 'Volcanic world',
    blurb: 'Ride causeways over rivers of lava through black basalt and falling ash.',
    sky: { zenith: '#3a1c16', horizon: '#b4582a', ground: '#4a2418', sunColor: '#ffc08a', sunI: 2.4,
      hemiSky: '#d9825a', hemiGround: '#4a2418', hemiI: 1.35, fog: 0.0011,
      suns: [{ size: 0.05, color: '#ff9a5a' }],
      bodies: [{ type: 'moon', az: -1.6, el: 0.25, size: 0.07, a: '#7a4a3a', b: '#3a2420' }],
      sunset: '#ff5a2a' },
    terrain: { shape: 'volcanic', water: 'lava', level: -7 },
    tex: { g1: 'ground_leaves', g1Luma: true, g2: 'rock', g2Luma: true, rock: 'rock', rockLuma: true, road: 'rock', roadLuma: true },
    col: { g1: '#6e625b', g2: '#57504c', rock: '#5a514d', rock2: '#3e3734', road: '#4a4340', far: '#000000' },
    scale: { g1: 8, g2: 18, rock: 26, road: 9 },
    rockSlope: [0.3, 0.5], lavaGlow: true,
    props: ['basalt', 'shard', 'rig', 'darkrock'],
    weather: 'ash', kick: '#5a4c46', marker: '#ff7a2a', roadGlow: '#ff6a1a',
  },
  {
    id: 'saltreach', name: 'Saltreach', kind: 'Salt-flat world',
    blurb: 'Blinding white salt over blood-red soil. Your trail glows red behind you.',
    sky: { zenith: '#7697c7', horizon: '#eadcd6', ground: '#e2d3cc', sunColor: '#fff6ee', sunI: 3.0,
      hemiSky: '#eaeef6', hemiGround: '#e0cfc8', hemiI: 1.3, fog: 0.00034,
      suns: [{ size: 0.018, color: '#ffffff' }],
      bodies: [{ type: 'gas', az: 0.9, el: 0.22, size: 0.13, a: '#c9cfe0', b: '#8a92ad', ring: false }],
      sunset: '#ff9a8a' },
    terrain: { shape: 'salt', water: null },
    tex: { g1: 'salt', g2: 'ground_dirt', g2Luma: true, rock: 'rock', rockLuma: true, road: 'ground_dirt', roadLuma: true },
    col: { g1: '#ffffff', g2: '#c25a40', rock: '#a59a97', rock2: '#857a78', road: '#b3402a', far: '#000000' },
    scale: { g1: 7, g2: 12, rock: 40, road: 10 },
    rockSlope: [0.35, 0.55], g2Mix: [0.66, 0.78],
    props: ['saltcrystal', 'spire', 'darkrock', 'wreck', 'bunker'],
    weather: 'salt', kick: '#c8402a', marker: '#ff4a32', roadGlow: null,
  },
];

export function planetById(id) { return PLANETS.find((p) => p.id === id) || PLANETS[0]; }

// Height function factory. Returns { H(x,z), mask(x,z) } in metres.
export function makeHeightFn(planet, seed) {
  const n = new Simplex2(seed);
  const m = new Simplex2(seed + 1013);
  switch (planet.terrain.shape) {
    case 'desert': return {
      H(x, z) {
        const w = n.fbm(x * 0.0009, z * 0.0009, 2) * 140;
        const dn = n.noise((x + w) * 0.0032, (z - w) * 0.0015);
        let h = Math.pow(1 - Math.abs(dn), 2.4) * 15;
        h += n.fbm(x * 0.0006 + 50, z * 0.0006, 3) * 28 + 18;
        const mm = m.fbm(x * 0.0011 + 300, z * 0.0011 - 120, 4);
        const t = smoothstep(0.26, 0.31, mm);
        if (t > 0) {
          const top = 62 + 26 * m.noise(x * 0.002, z * 0.002);
          h = h * (1 - t * 0.5) + t * top;
        }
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
      mask(x, z) { return smoothstep(-0.28, 0.15, m.fbm(x * 0.0021 + 77, z * 0.0021, 3)); },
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
