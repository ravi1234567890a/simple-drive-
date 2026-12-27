// SPEEDER ROADS — endless, cozy hover-speeder rides across a galaxy of planets.
// All textures, skies, models and music are CC0 assets downloaded from the web (see CREDITS.md).
import * as THREE from 'three';
import { PLANETS, planetById, planetModelKeys } from './biomes.js';
import { TouchPad } from './touch.js';
import { A, assetUrl, loadManifest, texture, fxTexture, cityTextures, preload } from './assets.js';
import { World } from './world.js';
import { Env, PRESETS, PRESET_LABEL } from './env.js';
import { Vehicle, Autopilot, PAINTS, VEHICLES } from './vehicle.js';
import { CameraRig, CAM_NAMES, CAM } from './camera.js';
import { Weather, Kick, Rain, SpeedLines, hyperspace } from './fx.js';
import { Traffic } from './traffic.js';
import { Fleet } from './fleet.js';
import { Sound, STATIONS, MIX_DEFAULT, steadyClock } from './sound.js';
import { StudyUI } from './study.js';
import { Input } from './input.js';
import { hashStr } from './noise.js';
import { LOOK } from './look.js';
import { Post } from './post.js';
import { loadActors } from './actors.js';
import { Life } from './life.js';
import { Grass } from './grass.js';
import { Flare } from './flare.js';
import { Hud } from './hud.js';
import { rating } from './vehicle.js';

const QUALITY = {
  low: { rain: 2400, pr: 1.0, view: 950, lod0: 190, lod1: 430, lod2: 760, props: 420, detail: 140, density: 0.6, segs: [64, 32, 16, 8], post: false, shadows: false, weather: 900, life: 0.4, grass: 0, shadowMap: 0, shadowSize: 0, budget: 4, cars: 5, ships: 2 },
  medium: { rain: 5500, pr: 1.25, view: 1350, lod0: 240, lod1: 600, lod2: 1050, props: 580, detail: 220, density: 1.2, segs: [96, 48, 24, 12], post: true, shadows: true, weather: 1800, life: 0.75, grass: 14000, grassR: 50, shadowMap: 2048, shadowSize: 100, budget: 5, cars: 9, ships: 4 },
  high: { rain: 8500, pr: 2.0, view: 1900, lod0: 300, lod1: 760, lod2: 1400, props: 820, detail: 300, density: 1.7, segs: [128, 64, 32, 16], post: true, shadows: true, weather: 3000, life: 1, grass: 38000, grassR: 74, shadowMap: 3072, shadowSize: 165, budget: 6, cars: 14, ships: 6 },
  ultra: { rain: 11000, pr: 2.0, view: 2600, lod0: 430, lod1: 1000, lod2: 1900, props: 1150, detail: 400, density: 2.5, segs: [128, 64, 32, 16], post: true, shadows: true, weather: 4000, life: 1.25, grass: 80000, grassR: 100, shadowMap: 4096, shadowSize: 230, budget: 7, cars: 16, ships: 8 },
};
const CURVES = { straight: 0.25, flowing: 0.6, twisty: 1.0 };

const $ = (id) => document.getElementById(id);
const store = {
  load() { try { return JSON.parse(localStorage.getItem('speederroads3') || '{}'); } catch (e) { return {}; } },
  save(s) { try { localStorage.setItem('speederroads3', JSON.stringify(s)); } catch (e) { /* storage may be blocked */ } },
};
// a seed is letters and digits only (it comes from links and the seed box)
const cleanSeed = (v) => String(v == null ? '' : v).replace(/[^A-Za-z0-9]/g, '').slice(0, 24) || '1';
const weakDevice = (navigator.deviceMemory || 8) <= 4 && (navigator.hardwareConcurrency || 8) <= 4;
const S = Object.assign({ planet: 'tashari', vehicle: 'ship_executioner', paint: 'ember', curve: 'flowing', quality: 'auto', seed: String(Math.floor(Math.random() * 99999)),
  sky: 'day', cycle: true, weather: 0.25, cruise: 0.6, traffic: 1, tour: false, station: 'galactic', noiseType: 'brown', gaps: true, rain: 'auto', plan: '25/5', studySpeed: 0.25, studyCam: 4,
  calm: matchMedia('(prefers-reduced-motion: reduce)').matches, dim: 0, saver: false, units: 'kmh', fovAdd: 0, flare: true, touchSteer: 1, laneHelp: true, swap: false }, store.load());
S.seed = cleanSeed(S.seed); // also tidies a seed saved by an older version
S.mix = Object.assign({}, MIX_DEFAULT, S.mix); if (!STATIONS[S.station]) S.station = 'lofi';
delete S._autoQ;
S._autoQ = weakDevice ? 'low' : 'medium';
if (!VEHICLES[S.vehicle]) S.vehicle = 'ship_executioner';
for (const part of location.hash.slice(1).split('&')) {
  const [k, v] = part.split('=');
  if (k === 'planet' && v) S.planet = v;
  if (k === 'seed' && v) { try { S.seed = cleanSeed(decodeURIComponent(v)); } catch (e) { S.seed = cleanSeed(v); } }
  if (k === 'lane' && CURVES[v]) S.curve = v;
}
if (S.planet !== 'tour' && !PLANETS.find((p) => p.id === S.planet)) S.planet = 'tashari';
if (!PRESETS.includes(S.sky)) S.sky = 'day';
const hud = new Hud(S, () => store.save(S));
const qualityPreset = () => QUALITY[S.quality === 'auto' ? S._autoQ : S.quality];

// ---------- renderer ----------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: qualityPreset() !== QUALITY.low, powerPreference: 'high-performance', stencil: false });
renderer.toneMapping = THREE.CustomToneMapping; // see look.js
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
A.renderer = renderer;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.3, 3000);
scene.add(camera);
let resScale = 1, popWin = null;
const viewW = () => (popWin ? popWin.innerWidth : innerWidth), viewH = () => (popWin ? popWin.innerHeight : innerHeight);
function applySize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, qualityPreset().pr) * resScale);
  renderer.setSize(viewW(), viewH(), false);
  camera.aspect = viewW() / Math.max(1, viewH()); camera.updateProjectionMatrix();
}
addEventListener('resize', applySize);
applySize();

const env = new Env(scene, renderer);
const post = new Post(renderer);
const flare = new Flare();
renderer.info.autoReset = false;
function drawFrame() {
  renderer.info.reset();
  renderer.render(scene, camera);
  if (post.on && qualityPreset().post) post.render(camera, env.skyMat.uniforms.uSun.value, LOOK.uHazeSun.value, env.day, env.weather, env.rain, rig.cabin && !snowy() ? rainNow : 0, simTime);
  flare.render(renderer);
}
const input = new Input(canvas);
const audio = new Sound(S.mix); audio.station = S.station; audio.gaps = S.gaps; audio.noiseType = S.noiseType;
const rig = new CameraRig(camera);
const autopilot = new Autopilot();
const speedLines = new SpeedLines(camera);
const vehicle = new Vehicle(scene);
let last = performance.now();
let life, grass, sprites, shared, world, rain, ui, weather, kick, traffic, fleet, models;
let state = 'loading';
let currentPlanet = null, arrivalOdo = 0, hudHidden = false, simTime = 0, cycleT = 0;

const seedNum = () => hashStr(String(S.seed)) % 1000000;
let study = false, rainNow = 0, rainGoal = 0, rainRate = 1 / 15, rainLeft = 150, wetNow = 0;
const snowy = () => !!currentPlanet && currentPlanet.weather === 'snow';
// Toasts are plain text (never HTML), so nothing from a shared link can end up as markup.
// strong: an optional bold part after msg, then after: plain text again.
function toast(msg, ms = 2400, strong = '', after = '') {
  if (study) return; // nothing pops up while studying
  const t = $('toast'); t.textContent = String(msg);
  if (strong) { const b = document.createElement('b'); b.textContent = String(strong); t.append(b, String(after)); }
  t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), ms);
}
function setMsg(m) { $('msg').textContent = m; }
function setBar(f) { $('bar').style.width = (5 + 95 * f).toFixed(0) + '%'; }

async function buildWorld(planet, keepIdx, keepSpeed) {
  const q = qualityPreset();
  setMsg(`Loading ${planet.name}…`);
  const texNames = { g1: planet.tex.g1, g2: planet.tex.g2, rock: planet.tex.rock, road: planet.tex.road };
  if (planet.tex.lava) texNames.lava = planet.tex.lava;
  if (planet.tex.beach) texNames.beach = planet.tex.beach;
  const T = { ...shared };
  await Promise.all(Object.entries(texNames).map(async ([k, n]) => { T[k] = await texture(n); }));
  models = await preload(planetModelKeys(planet), planet.palette, (f) => setBar(f * 0.5));
  if (life) life.dispose(); if (grass) grass.dispose(); grass = null;
  if (world) world.dispose();
  if (traffic) traffic.dispose();
  if (fleet) fleet.dispose();
  currentPlanet = planet;
  LOOK.uDetail.value = q.detail + 60; LOOK.lite = !q.post;
  camera.far = q.view * 1.15 + 300; camera.updateProjectionMatrix();
  await env.setPlanet(planet, S.sky);
  vehicle.mapShadow = q.shadows;
  env.setShadows(q.shadows, q.shadowSize, q.shadowMap);
  world = new World(scene, T, models, planet, seedNum() + PLANETS.indexOf(planet) * 7,
    { view: q.view, lod0: q.lod0, lod1: q.lod1, lod2: q.lod2, props: q.props, detail: q.detail, density: q.density, segs: q.segs, shadows: q.shadows, curviness: CURVES[S.curve] });
  world.landmarks.onPass = (name) => { if (state === 'ride') { toast('Landmark: ', 3200, name); hud.log.landmarks = (hud.log.landmarks || 0) + 1; } };
  world.onTown = (name, port) => { if (state === 'ride') toast('Entering ', 3000, name, port ? ' · spaceport' : ''); };
  traffic = new Traffic(scene, models, world.bank, planet, sprites.spark1, { density: q.cars * S.traffic, ships: Math.round(q.ships * Math.max(0.4, S.traffic)) });
  traffic.onFlyby = (big) => audio.flyby(big); traffic.world = world; traffic.calm = study || S.calm;
  fleet = new Fleet(scene, models, planet, { view: q.view, on: S.traffic > 0 }); fleet.onArrive = () => audio.capital();
  life = new Life(scene, world, planet, q, T);
  if (q.grass && models[planet.grass.key]) grass = new Grass(scene, world, planet, Math.round(q.grass * planet.grass.n), q.grassR, models[planet.grass.key], 256 / q.segs[0]);
  const startIdx = keepIdx || 500;
  world.ensureRoad(startIdx);
  vehicle.place(world.road, startIdx);
  if (keepSpeed) { vehicle.vel.set(Math.sin(vehicle.yaw) * keepSpeed, 0, -Math.cos(vehicle.yaw) * keepSpeed); vehicle.speed = keepSpeed; }
  if (rain) rain.dispose(); rain = new Rain(scene, q.rain);
  weather.count = q.weather * (planet.weather === 'snow' ? 1.6 : 1); weather.setPlanet(planet); weather.intensity = S.weather;
  audio.scene.planet = planet.id;
  kick.setColor(planet.kick);
  rig.first = true;
  setMsg(`Generating ${planet.name}…`);
  let total = 0;
  for (let f = 0; f < 600; f++) {
    world.update(vehicle.pos.x, vehicle.pos.z, vehicle.roadIdx, 45, vehicle.pos.x, vehicle.pos.z);
    const left = [...world.chunks.values()].filter((c) => c.d < q.props && world._needs(c)).length;
    total = Math.max(total, left);
    setBar(0.5 + 0.5 * (1 - left / Math.max(1, total)));
    if (left === 0 && f > 2 && [...world.towns.values()].every((t) => t.ready)) break;
    await new Promise((r) => { const w = popWin || window, t = setTimeout(r, 120); w.requestAnimationFrame(() => { clearTimeout(t); r(); }); });
  }
  world.townBudget = 3; if (grass) grass.update({ position: vehicle.pos }, 400);
  arrivalOdo = vehicle.odometer;
  $('planetName').textContent = planet.name.toUpperCase();
  updateHash();
}

function updateHash() {
  try { history.replaceState(null, '', `#planet=${S.planet}&seed=${encodeURIComponent(S.seed)}&lane=${S.curve}`); } catch (e) { /* file:// */ }
}

async function jumpTo(planet) {
  if (state === 'jump' || state === 'loading') return;
  const prev = state;
  if (study) { // no white flash: the picture goes softly dark and comes back somewhere else
    $('fade').classList.add('on'); await new Promise((r) => setTimeout(r, 2700)); state = 'jump';
    const spd = vehicle.speed; await buildWorld(planet, 0, spd); state = prev; if (ui) ui.buildAll();
    setTimeout(() => $('fade').classList.remove('on'), 400); return;
  }
  state = 'jump';
  audio.whoosh();
  const spd = Math.min(vehicle.speed, vehicle.spec.vmax);
  await hyperspace($('hyper'), async () => { await buildWorld(planet, 0, prev === 'ride' ? Math.max(spd, 25) : 0); });
  state = prev === 'jump' ? 'ride' : prev; if (ui) ui.buildAll();
  hud.arrive(planet);
}

// ---------- menu ----------
function buildMenu() {
  const pc = $('planets'); pc.innerHTML = '';
  const all = [...PLANETS, { id: 'tour', name: 'Galaxy Tour', kind: 'All planets', blurb: 'Hyperspace to a new planet every 15 km.' }];
  for (const p of all) {
    const b = document.createElement('button');
    b.className = 'card' + (S.planet === p.id ? ' on' : '');
    const thumb = `<i style="background-image:url(${assetUrl('thumbs/' + p.id + '.webp')})"></i>`;
    b.innerHTML = `<div class="thumb">${thumb}</div><b>${p.name}</b><small>${p.kind}</small><em>${p.blurb}</em>`;
    b.onclick = () => {
      S.planet = p.id; S.tour = p.id === 'tour'; store.save(S); buildMenu();
      const target = p.id === 'tour' ? PLANETS[0] : p;
      if (target !== currentPlanet) jumpTo(target);
    };
    pc.appendChild(b);
  }
  const gv = $('vehicles'); gv.innerHTML = '';
  for (const k of Object.keys(VEHICLES)) {
    const V = VEHICLES[k], r = rating(V), b = document.createElement('button');
    b.className = k === S.vehicle ? 'on' : '';
    b.innerHTML = `<b>${V.name}</b><small>${V.kind === 'bike' ? 'Speeder bike' : 'Skiff'}</small>` + [['Speed', r.speed], ['Boost', r.boost], ['Grip', r.handling]].map(([n, w]) => `<span class="st">${n}<i style="--w:${w.toFixed(2)}"></i></span>`).join('');
    b.onclick = () => { S.vehicle = k; store.save(S); vehicle.setType(k, S.paint); buildMenu(); };
    gv.appendChild(b);
  }
  const sw = $('paints'); sw.innerHTML = '';
  for (const p of PAINTS) {
    const b = document.createElement('button');
    b.className = 'sw' + (S.paint === p.id ? ' on' : ''); b.title = p.name;
    b.style.background = `linear-gradient(135deg, ${p.hull} 50%, ${p.trim} 50%)`;
    b.onclick = () => { S.paint = p.id; store.save(S); vehicle.setType(S.vehicle, p.id); buildMenu(); };
    sw.appendChild(b);
  }
  seg('curves', [['straight', 'Straight'], ['flowing', 'Flowing'], ['twisty', 'Twisty']], S.curve, (v) => { S.curve = v; rebuildSame(); });
  seg('quality', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Med'], ['high', 'High'], ['ultra', 'Ultra']], S.quality, (v) => { S.quality = v; applySize(); rebuildSame(true); });
  $('seed').value = S.seed;
}
function seg(id, opts, cur, fn) {
  const el = $(id); el.innerHTML = '';
  for (const [v, label] of opts) {
    const b = document.createElement('button');
    b.textContent = label; b.className = v === cur ? 'on' : '';
    b.onclick = () => { fn(v); store.save(S); buildMenu(); buildPause(); };
    el.appendChild(b);
  }
}
async function rebuildSame(keepPlace) {
  if (state === 'loading' || state === 'jump') return;
  const prev = state; state = 'jump';
  $('loading').classList.remove('hidden');
  await buildWorld(currentPlanet, keepPlace ? vehicle.roadIdx : 0);
  $('loading').classList.add('hidden');
  state = prev;
}
$('seed').addEventListener('change', () => { S.seed = cleanSeed($('seed').value.trim()); $('seed').value = S.seed; store.save(S); rebuildSame(); });
$('dice').onclick = () => { S.seed = String(Math.floor(Math.random() * 99999)); $('seed').value = S.seed; store.save(S); rebuildSame(); };
$('go').onclick = () => startRide();
$('goStudy').onclick = () => { startRide(); if (!study) toggleStudy(); };

let hinted = false;
function startRide() {
  audio.start(); document.body.classList.remove('menuing');
  $('menu').classList.add('hidden'); $('pause').classList.add('hidden');
  $('hud').classList.toggle('hidden', hudHidden);
  if (state === 'menu') { rig.mode = study ? S.studyCam : 0; rig.first = true; autopilot.on = study; }
  if (state === 'menu' && !study) hud.arrive(currentPlanet);
  state = 'ride'; applyCalm();
  const touch = document.body.classList.contains('touch'), wait = touch && !hinted ? 6500 : 0; // on a phone, after the planet's title
  if (!study && !(touch && hinted)) setTimeout(() => { if (state === 'ride' && !study) $('hint').classList.add('show'); }, wait);
  hinted = true; setTimeout(() => $('hint').classList.remove('show'), 9000 + wait);
}
audio.onTrack = (t) => { if (state === 'ride' && audio.mix.music > 0) toast(`♪ ${t.title} — ${t.by}`, 3500); if (ui) ui._now(); };
audio.onFlash = () => { env.flash = 1; };

// ---------- study mode, weather and the pop-out window ----------
function applyCalm() { const c = study || S.calm; rig.calm = c; vehicle.calm = c; audio.scene.calm = c; if (traffic) traffic.calm = c; }
function toggleStudy() {
  if (state === 'pause') startRide();
  if (state !== 'ride') return;
  study = !study; document.body.classList.toggle('study', study);
  $('dStudy').textContent = study ? 'Leave study mode' : 'Study mode'; $('toast').classList.remove('show'); $('hint').classList.remove('show');
  rig.mode = study ? S.studyCam : 0; rig.first = true; autopilot.on = study; applyCalm(); wakeLock(); ui.open(null); ui._scene();
}
let lock = null;
async function wakeLock() { // keeps the screen from dimming while you study
  try {
    if (study && !document.hidden && !lock && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); if (!study) lock.release(); }
    else if (!study && lock) await lock.release();
  } catch (e) { lock = null; /* not allowed on low battery, for example */ }
}
const RAIN = { off: 0, light: 0.3, steady: 0.6, heavy: 1 };
function setRain(m) { S.rain = m; store.save(S); rainRate = 1 / 14; if (m === 'auto') { rainGoal = Math.max(0.45, rainNow); rainLeft = 240; } else rainGoal = RAIN[m]; }
if (S.rain !== 'auto') rainGoal = RAIN[S.rain] || 0;
function updateWeather(dt) {
  if (S.rain === 'auto') { // showers drift in and out by themselves, taking a couple of minutes to change
    rainLeft -= dt;
    if (rainLeft <= 0) { rainRate = 1 / 150; if (rainGoal > 0) { rainGoal = 0; rainLeft = 300 + Math.random() * 360; } else { rainGoal = 0.3 + Math.random() * 0.6; rainLeft = 300 + Math.random() * 300; } }
  }
  rainNow += Math.max(-dt * rainRate, Math.min(dt * rainRate, rainGoal - rainNow));
  wetNow += (Math.min(1, rainNow * 1.7) - wetNow) * (1 - Math.exp(-dt / (rainNow * 1.7 > wetNow ? 14 : 55)));
  const snow = snowy(); env.rain = Math.min(1, rainNow * 1.25) * (snow ? 0.7 : 1); LOOK.uWet.value = snow ? 0 : wetNow;
  if (weather) weather.intensity = snow ? Math.min(1, S.weather + rainNow) : S.weather * (1 - rainNow);
}
async function popOut() {
  if (popWin) { popWin.close(); return; }
  try {
    if (window.documentPictureInPicture) {
      const w = await documentPictureInPicture.requestWindow({ width: 480, height: 270 });
      w.document.title = 'Speeder Roads'; const st = w.document.createElement('style');
      st.textContent = 'body{margin:0;background:#05070d;overflow:hidden}canvas{width:100vw;height:100vh;display:block}#m{position:fixed;left:12px;bottom:8px;color:#fff;font:300 22px system-ui;text-shadow:0 1px 8px #000;font-variant-numeric:tabular-nums}';
      const mini = w.document.createElement('div'); mini.id = 'm'; w.document.head.append(st); w.document.body.append(canvas, mini); ui.mini = mini;
      popWin = w; $('popped').classList.remove('hidden'); w.addEventListener('resize', applySize);
      w.addEventListener('pagehide', () => { popWin = null; ui.mini = null; document.body.prepend(canvas); $('popped').classList.add('hidden'); applySize(); restartLoop(); });
      applySize(); restartLoop(); ui.tick();
    } else if (document.pictureInPictureEnabled && canvas.captureStream) {
      const v = document.createElement('video'); v.muted = true; v.srcObject = canvas.captureStream(30); await v.play(); await v.requestPictureInPicture();
      videoPop = v; v.addEventListener('leavepictureinpicture', () => { v.srcObject.getTracks().forEach((t) => t.stop()); videoPop = null; });
    } else ui.flash('This browser can\u2019t open a floating window');
  } catch (e) { console.warn('Pop-out: ' + e.message); ui.flash('The floating window couldn\u2019t open'); }
}
let videoPop = null;
document.addEventListener('visibilitychange', () => { last = performance.now(); wakeLock(); });
let nearWater = 0, nearTown = 0, clockAt = performance.now();
steadyClock(250, () => { // sound, timer and showers keep going even when the tab is hidden
  const now = performance.now(), dt = Math.min(5, (now - clockAt) / 1000); if (dt < 0.4) return; clockAt = now;
  if (!world || !ui) return;
  const frozen = document.hidden && !popWin && !videoPop, live = state === 'ride';
  if (frozen && live) updateWeather(dt);
  if (!frozen) {
    let wa = 0; if (currentPlanet.terrain.water === 'water') for (let i = 0; i < 12; i++) { const a = i * 1.05, r = i < 6 ? 22 : 65; if (world.liquidAt(vehicle.pos.x + Math.cos(a) * r, vehicle.pos.z + Math.sin(a) * r)) wa += i < 6 ? 0.13 : 0.05; }
    nearWater += (Math.min(1, wa) - nearWater) * 0.2; const tn = world.road.townAt(vehicle.roadIdx) ? 1 : world.road.townAt(vehicle.roadIdx + 25) ? 0.4 : 0; nearTown += (tn - nearTown) * 0.12;
  }
  Object.assign(audio.scene, { day: env.day, rain: rainNow, snow: snowy(), water: nearWater, town: nearTown, cabin: rig.cabin && live, hidden: frozen });
  audio.tick(dt); ui.tick();
});
steadyClock(33, () => { if (videoPop && document.hidden) { const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now; if (world && state !== 'loading') step(dt, true); } });
input.on('study', () => toggleStudy());
input.on('rain', () => { const o = ['off', 'auto', 'light', 'steady', 'heavy']; const n = o[(o.indexOf(S.rain) + 1) % o.length]; setRain(n); ui._scene(); toast((snowy() ? 'Snowfall: ' : 'Rain: ') + (n === 'auto' ? 'comes and goes' : n)); });

// ---------- pause panel ----------
function setSky(p, slow) { S.sky = p; store.save(S); cycleT = 0; env.setPreset(p, false, slow ? 100 : 6); if (ui) ui._scene(); buildPause(); toast(PRESET_LABEL[p]); }
function buildPause() {
  seg('unitBtns', [['kmh', 'km/h'], ['mph', 'mph']], S.units, (v) => { S.units = v; });
  seg('flareBtns', [['on', 'On'], ['off', 'Off']], S.flare === false ? 'off' : 'on', (v) => { S.flare = v === 'on'; });
  seg('swapBtns', [['l', 'Throttle left'], ['r', 'Throttle right']], S.swap ? 'r' : 'l', (v) => { S.swap = v === 'r'; pad.layout(); });
  seg('helpBtns', [['on', 'On'], ['off', 'Off']], S.laneHelp === false ? 'off' : 'on', (v) => { S.laneHelp = v === 'on'; });
  seg('skyBtns', PRESETS.map((p) => [p, PRESET_LABEL[p]]), S.sky, (v) => setSky(v));
  seg('stationBtns', Object.entries(STATIONS).map(([k, v]) => [k, v.name]), S.station, (v) => { S.station = v; store.save(S); audio.setStation(v); if (ui) ui._sounds && ui._sounds(); buildPause(); });
}
function bindRange(id, key, fn) {
  const el = $(id); el.value = S[key];
  el.oninput = () => { S[key] = parseFloat(el.value); fn && fn(S[key]); store.save(S); };
}
bindRange('wx', 'weather', (v) => { env.weather = v * 0.5; if (weather) weather.intensity = v; });
bindRange('traf', 'traffic', (v) => { if (traffic) { const q = qualityPreset(); traffic.density = q.cars * v; traffic.shipCount = Math.round(q.ships * Math.max(0.4, v)); } if (fleet) fleet.on = v > 0; });
bindRange('cruise', 'cruise', (v) => { autopilot.speed = v; });
bindRange('tsens', 'touchSteer');
bindRange('fovr', 'fovAdd', (v) => { rig.fovAdd = v; });
rig.fovAdd = S.fovAdd || 0;
$('resume').onclick = () => startRide();
$('tomenu').onclick = () => { if (study) { state = 'ride'; toggleStudy(); } state = 'menu'; document.body.classList.add('menuing'); $('pause').classList.add('hidden'); $('hud').classList.add('hidden'); $('menu').classList.remove('hidden'); rig.mode = CAM.drift; rig.first = true; autopilot.on = true; buildMenu(); };
$('copylink').onclick = () => {
  updateHash();
  (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => toast('Link copied — share this exact road'), () => toast('Seed: ' + S.seed));
};
$('camBtn').onclick = () => { rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); };
$('photoBtn').onclick = () => photoMode(true);
$('nextTrack').onclick = () => audio.nextTrack();

function pause() {
  if (state === 'ride') { pad.release(); $('toast').classList.remove('show'); $('cruise').value = S.cruise; state = 'pause'; $('pause').classList.remove('hidden'); buildPause(); }
  else if (state === 'pause') startRide();
}
const FILTERS = { none: ['None', 'none'], warm: ['Warm', 'sepia(0.25) saturate(1.25) contrast(1.05)'], cool: ['Cool', 'hue-rotate(-12deg) saturate(1.1) brightness(1.03)'], film: ['Film', 'contrast(1.15) saturate(0.85) sepia(0.12)'], mono: ['Mono', 'grayscale(1) contrast(1.12)'] };
let phFilter = 'none';
function photo() {
  drawFrame();
  let src = canvas;
  if (phFilter !== 'none') { const c2 = document.createElement('canvas'); c2.width = canvas.width; c2.height = canvas.height; const g = c2.getContext('2d'); g.filter = FILTERS[phFilter][1]; g.drawImage(canvas, 0, 0); src = c2; }
  const a = document.createElement('a');
  a.download = `speeder-roads-${currentPlanet.id}-${Date.now()}.png`;
  a.href = src.toDataURL('image/png');
  a.click();
  toast('Photo saved');
}
// photo mode: the ride holds still and the camera orbits the speeder freely
const ph = { yaw: 0, pitch: 0.25, dist: 12, prev: 'ride' };
function photoMode(on) {
  if (on === (state === 'photo')) return;
  if (on) { if (state !== 'ride' && state !== 'pause') return; ph.prev = 'ride'; state = 'photo'; ph.yaw = vehicle.yaw + Math.PI + 0.6; ph.pitch = 0.22; ph.dist = 11; $('pause').classList.add('hidden'); }
  else { state = ph.prev; rig.first = true; canvas.style.filter = ''; }
  document.body.classList.toggle('photo', on); $('photoBar').classList.toggle('hidden', !on);
}
function photoCam() {
  const c = camera, p = vehicle.pos, cp = Math.cos(ph.pitch);
  c.position.set(p.x + Math.sin(ph.yaw) * cp * ph.dist, p.y + 1 + Math.sin(ph.pitch) * ph.dist, p.z - Math.cos(ph.yaw) * cp * ph.dist);
  const g = world.groundAt(c.position.x, c.position.z) + 0.6; if (c.position.y < g) c.position.y = g;
  c.lookAt(p.x, p.y + 0.8, p.z); c.fov = 50; c.updateProjectionMatrix();
}
addEventListener('wheel', (e) => { if (state === 'photo') ph.dist = Math.max(4, Math.min(60, ph.dist * (e.deltaY > 0 ? 1.1 : 0.9))); }, { passive: true });
$('phSave').onclick = () => photo();
$('phExit').onclick = () => photoMode(false);
function buildPhotoBar() { seg('phFilter', Object.entries(FILTERS).map(([k, v]) => [k, v[0]]), phFilter, (v) => { phFilter = v; canvas.style.filter = v === 'none' ? '' : FILTERS[v][1]; buildPhotoBar(); }); }
buildPhotoBar();
// journey log
function openJourney() { $('journeyBody').innerHTML = hud.journeyHTML(PLANETS); $('journeyWrap').classList.remove('hidden'); }
$('journeyClose').onclick = () => $('journeyWrap').classList.add('hidden');
$('goJourney').onclick = () => openJourney();
$('journeyBtn').onclick = () => openJourney();
const cycleSky = (d) => setSky(PRESETS[(PRESETS.indexOf(S.sky) + d + PRESETS.length) % PRESETS.length]);
input.on('pause', () => { if (state === 'photo') photoMode(false); else pause(); });
input.on('camera', () => { if (state !== 'ride') return; rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); });
input.on('autopilot', () => { if (state !== 'ride') return; if (study) return; autopilot.on = !autopilot.on; toast(autopilot.on ? 'Cruise on — sit back (steer or brake to take over)' : 'Cruise off'); });
input.on('hud', () => { hudHidden = !hudHidden; $('hud').classList.toggle('hidden', hudHidden || state !== 'ride'); });
input.on('photo', () => photoMode(state !== 'photo'));
input.on('shoot', () => { if (state === 'photo') photo(); });
input.on('fullscreen', () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen(); });
input.on('music', () => audio.nextTrack());
input.on('timeBack', () => cycleSky(-1));
input.on('timeFwd', () => cycleSky(1));
input.on('night', () => setSky(S.sky === 'night' ? 'day' : 'night'));
input.on('respawn', () => { if (state === 'ride') { vehicle.place(world.road, vehicle.roadIdx); toast('Back on the lane'); } });
input.on('lane', () => { autopilot.lane = -autopilot.lane; toast(autopilot.lane > 0 ? 'Cruise: right lane' : 'Cruise: left lane'); });
input.on('jump', () => { if (state === 'ride') jumpTo(PLANETS[(PLANETS.indexOf(currentPlanet) + 1) % PLANETS.length]); });
const pad = new TouchPad(S, input, () => store.save(S));
$('tPause').onclick = () => pause();
$('tCam').onclick = () => input.handlers.camera();
$('tAuto').onclick = () => { if (state !== 'ride') return; autopilot.on = !autopilot.on; toast(autopilot.on ? 'Cruise on \u2014 the bar sets its speed' : 'Cruise off'); };
const quick = (id, name) => { $(id).onclick = () => { if (state === 'pause') startRide(); input.handlers[name](); }; };
quick('qLane', 'respawn'); quick('tBack', 'respawn'); quick('qJump', 'jump'); quick('qStudy', 'study');
$('qRain').onclick = () => input.handlers.rain();
$('qFull').onclick = () => input.handlers.fullscreen();
$('qFull').classList.toggle('hidden', !document.fullscreenEnabled);
input.on('pinch', (k) => { if (state === 'photo') ph.dist = Math.max(4, Math.min(60, ph.dist * k)); });

// ---------- main loop ----------
let fpsAcc = 0, fpsN = 0, fpsT = 0, slowFor = 0;
let loopId = 0;
function restartLoop() { const id = ++loopId; const f = () => { if (id !== loopId) return; (popWin || window).requestAnimationFrame(f); frame(performance.now()); }; (popWin || window).requestAnimationFrame(f); }
function frame(now) {
  const rawDt = (now - last) / 1000;
  if (S.saver && rawDt < 0.03) return;
  const dt = Math.min(0.1, rawDt);
  last = now;
  if (!world || state === 'loading') return;
  if (rawDt < 1 && !S.saver) tuneQuality(rawDt); // before drawing: resizing the canvas clears it
  step(dt, true);
}

let idleDrive = 0;
function step(dt, draw) {
  simTime += dt;
  pad.update(vehicle, autopilot, state === 'ride' && !study); input.poll();
  if (input.dragDX || input.dragDY) { if (state === 'photo') { ph.yaw -= input.dragDX * 0.006; ph.pitch = Math.max(-0.2, Math.min(1.3, ph.pitch + input.dragDY * 0.004)); } else rig.drag(input.dragDX, input.dragDY); input.dragDX = input.dragDY = 0; }
  const live = state === 'ride' || state === 'menu' || state === 'jump';
  if (state === 'ride' && autopilot.on && (Math.abs(input.steer) > 0.3 || input.brake > 0)) { autopilot.on = false; toast('Cruise off'); }
  if (state === 'ride' && !autopilot.on) pad.assist(vehicle, world.road);
  pad.draw(autopilot, vehicle, world.road);
  if (study && state === 'ride') { idleDrive = input.anyDrive ? 0 : idleDrive + dt; if (!autopilot.on && idleDrive > 4) autopilot.on = true; } // you can steer; it takes over again when you let go
  if (state === 'menu') { autopilot.on = true; autopilot.speed = 0.35; } else autopilot.speed = study ? S.studySpeed : S.cruise;
  if (state !== 'pause') updateWeather(dt);
  if (live) {
    const steps = Math.ceil(dt / (1 / 90));
    const h = dt / steps;
    const inp = state === 'ride' ? input : { throttle: 0, brake: 0, steer: 0, boost: false, hop: false };
    for (let i = 0; i < steps; i++) vehicle.update(h, inp, world, autopilot, traffic);
    if (vehicle.hit > 0.3 && !vehicle._hitSnd) { audio.hit(vehicle.hit); vehicle._hitSnd = true; }
    if (vehicle.hit < 0.1) vehicle._hitSnd = false;
    traffic.update(dt, vehicle, world.road, simTime);
    fleet.update(dt, vehicle, world.road, env, simTime);
  }
  if (S.cycle && state === 'ride') { cycleT += dt; if (cycleT > 720) { setSky(PRESETS[(PRESETS.indexOf(S.sky) + 1) % PRESETS.length], true); } }
  vehicle.syncVisual(simTime, env.day, world, dt);
  if (state === 'photo') photoCam(dt); else rig.update(dt, vehicle, world, input, simTime);
  const q = qualityPreset();
  world.update(vehicle.pos.x, vehicle.pos.z, vehicle.roadIdx, state === 'jump' ? 12 : q.budget, camera.position.x, camera.position.z);
  if (live) { world.animate(dt, simTime); life.update(dt, vehicle, camera, env.day, env.horizon); }
  if (grass) grass.update(camera, 2.5);
  env.update(dt, camera, vehicle.pos, q.view, world.liquidMat, simTime);
  flare.update(dt, camera, env.skyMat.uniforms.uSun.value, (S.flare !== false ? 1 : 0) * Math.max(0, env.day - 0.05) * (1 - env.weather * 0.9) * (1 - Math.min(1, rainNow * 1.6)) * (rig.cabin ? 0.6 : 1), world);
  const pr = renderer.getPixelRatio();
  rain.update(live ? dt : 0, camera, snowy() ? 0 : rainNow, env.horizon, env.day);
  weather.update(dt, camera, simTime, env.day, pr);
  kick.update(dt, vehicle, world, env.day, pr, currentPlanet);
  speedLines.update(dt, rig.calm ? 0 : vehicle.speed / vehicle.spec.vmax, vehicle.boosting && !rig.calm);
  Object.assign(audio.scene, { speed: vehicle.speed / vehicle.spec.vmax, throttle: vehicle.throttleVis, boost: vehicle.boosting, active: state === 'ride' || state === 'jump' }); audio.engine();
  if (S.tour && state === 'ride' && vehicle.odometer - arrivalOdo > 15000) jumpTo(PLANETS[(PLANETS.indexOf(currentPlanet) + 1) % PLANETS.length]);
  if (state === 'ride') { hud.record(dt, vehicle, currentPlanet); if (!hudHidden) hud.update(dt, vehicle, world, autopilot, currentPlanet); }
  LOOK.uHeadDir.value.set(Math.sin(vehicle.yaw), -0.1, -Math.cos(vehicle.yaw)).normalize();
  LOOK.uHeadPos.value.copy(vehicle.pos).addScaledVector(LOOK.uHeadDir.value, 2); LOOK.uHeadPos.value.y += 0.6;
  if (draw) drawFrame();
}

function tuneQuality(rawDt) {
  fpsAcc += Math.min(rawDt, 0.5); fpsN++; fpsT += rawDt;
  if (fpsT > 1.0) {
    const avg = fpsAcc / fpsN;
    fpsAcc = 0; fpsN = 0; fpsT = 0;
    const old = resScale;
    if (avg > 1 / 42 && resScale < 0.75) post.on = false; // drop the glow before the picture gets blurry
    if (avg > 1 / 42) resScale = Math.max(0.5, resScale - 0.08);
    else if (avg < 1 / 57) resScale = Math.min(1, resScale + 0.04);
    if (old !== resScale) applySize();
    if (S.quality === 'auto' && avg > 1 / 30 && resScale <= 0.5) slowFor++; else slowFor = 0;
    if (slowFor > 4 && S._autoQ !== 'low') { S._autoQ = 'low'; slowFor = 0; toast('Switching to Low graphics for smoothness'); rebuildSame(true); }
    $('fps').textContent = Math.round(1 / avg) + ' fps';
  }
}

// ---------- boot ----------
(async function boot() {
  try {
    setMsg('Loading assets…');
    await loadManifest();
    const [spark1, circle, snowflake1, perlin, water_normal, ice] = await Promise.all([fxTexture('spark1'), fxTexture('circle'), fxTexture('snowflake1'), fxTexture('perlin'), texture('water_normal'), texture('ice')]);
    const [plaster, metal] = await Promise.all([texture('white_plaster_rough_01'), texture('metal_plate_02')]);
    sprites = { spark1, circle, snowflake1 };
    perlin.wrapS = perlin.wrapT = THREE.RepeatWrapping;
    LOOK.lkNoise.value = perlin;
    const [city] = await Promise.all([cityTextures(), loadActors()]);
    shared = { perlin, water_normal, ice, plaster, metal, spark: spark1, ...city };
    await flare.init();
    await vehicle.init(S.quality === 'low' ? 'low' : 'med');
    await vehicle.setType(S.vehicle, S.paint);
    weather = new Weather(scene, qualityPreset().weather, sprites);
    kick = new Kick(scene, sprites);
    env.weather = S.weather * 0.5;
    autopilot.on = true; rig.mode = CAM.drift; document.body.classList.add('menuing');
    S.tour = S.planet === 'tour';
    await buildWorld(S.planet === 'tour' ? PLANETS[0] : planetById(S.planet));
    $('loading').classList.add('hidden');
    ui = new StudyUI({ S, save: () => store.save(S), sound: audio, setRain, setSky, toggleStudy, pop: popOut, snowy, cam: () => rig.mode,
      setCam: (v) => { rig.mode = v; rig.first = true; if (study) { S.studyCam = v; store.save(S); } }, setCalm: (v) => { S.calm = v; store.save(S); applyCalm(); },
      setDim: (v) => { S.dim = v; store.save(S); $('dimmer').style.opacity = v; }, setSaver: (v) => { S.saver = v; store.save(S); }, setSpeed: (v) => { S.studySpeed = v; store.save(S); }, setCycle: (v) => { S.cycle = v; cycleT = 0; store.save(S); } });
    $('dimmer').style.opacity = S.dim;
    buildMenu(); buildPause();
    $('menu').classList.remove('hidden');
    state = 'menu';
    window.__game = { step, world: () => world, vehicle: () => vehicle, traffic: () => traffic, fleet: () => fleet, env, rig, renderer, life: () => life, grass: () => grass, post, LOOK, S, jumpTo, PLANETS, startRide, autopilot, camera, scene, setSky, audio, ui, toggleStudy, setRain, popOut, rain: () => rain, get study() { return study; }, get rainNow() { return rainNow; }, set rainNow(v) { rainNow = rainGoal = v; wetNow = Math.min(1, v * 1.7); } };
  } catch (err) {
    console.error(err);
    setMsg('Could not start: ' + (err && err.message ? err.message : err));
  }
  restartLoop();
})();
