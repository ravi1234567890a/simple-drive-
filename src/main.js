// SPEEDER ROADS — endless, cozy hover-speeder rides across a galaxy of planets.
// All textures, skies, models and music are CC0 assets downloaded from the web (see CREDITS.md).
import * as THREE from 'three';
import { PLANETS, planetById, planetModelKeys } from './biomes.js';
import { A, assetUrl, loadManifest, texture, fxTexture, preload } from './assets.js';
import { World } from './world.js';
import { Env, PRESETS, PRESET_LABEL } from './env.js';
import { Vehicle, Autopilot, PAINTS, VEHICLES } from './vehicle.js';
import { CameraRig, CAM_NAMES } from './camera.js';
import { Weather, Kick, SpeedLines, hyperspace } from './fx.js';
import { Traffic } from './traffic.js';
import { Audio, TRACKS } from './audio.js';
import { Input } from './input.js';
import { hashStr } from './noise.js';
import { LOOK } from './look.js';
import { Post } from './post.js';

const QUALITY = {
  low: { pr: 1.0, view: 950, lod0: 190, lod1: 430, lod2: 760, props: 420, detail: 140, density: 0.6, segs: [64, 32, 16, 8], post: false, shadows: false, weather: 900, shadowMap: 0, shadowSize: 0, budget: 4, cars: 5, ships: 2 },
  medium: { pr: 1.25, view: 1350, lod0: 240, lod1: 600, lod2: 1050, props: 580, detail: 220, density: 1.2, segs: [96, 48, 24, 12], post: true, shadows: true, weather: 1800, shadowMap: 1536, shadowSize: 70, budget: 5, cars: 9, ships: 4 },
  high: { pr: 2.0, view: 1900, lod0: 300, lod1: 760, lod2: 1400, props: 820, detail: 300, density: 1.7, segs: [128, 64, 32, 16], post: true, shadows: true, weather: 3000, shadowMap: 2048, shadowSize: 100, budget: 6, cars: 14, ships: 6 },
  ultra: { pr: 2.0, view: 2600, lod0: 430, lod1: 1000, lod2: 1900, props: 1150, detail: 400, density: 2.5, segs: [128, 64, 32, 16], post: true, shadows: true, weather: 4000, shadowMap: 3072, shadowSize: 130, budget: 7, cars: 16, ships: 8 },
};
const CURVES = { straight: 0.25, flowing: 0.6, twisty: 1.0 };

const $ = (id) => document.getElementById(id);
const store = {
  load() { try { return JSON.parse(localStorage.getItem('speederroads3') || '{}'); } catch (e) { return {}; } },
  save(s) { try { localStorage.setItem('speederroads3', JSON.stringify(s)); } catch (e) { /* storage may be blocked */ } },
};
const weakDevice = (navigator.deviceMemory || 8) <= 4 && (navigator.hardwareConcurrency || 8) <= 4;
const S = Object.assign({ planet: 'tashari', vehicle: 'ship_executioner', paint: 'ember', curve: 'flowing', quality: 'auto', seed: String(Math.floor(Math.random() * 99999)),
  music: 0.5, sfx: 0.8, sky: 'day', cycle: false, weather: 0.25, cruise: 0.75, traffic: 1, tour: false }, store.load());
delete S._autoQ;
S._autoQ = weakDevice ? 'low' : 'medium';
if (!VEHICLES[S.vehicle]) S.vehicle = 'ship_executioner';
for (const part of location.hash.slice(1).split('&')) {
  const [k, v] = part.split('=');
  if (k === 'planet' && v) S.planet = v;
  if (k === 'seed' && v) S.seed = decodeURIComponent(v);
  if (k === 'lane' && CURVES[v]) S.curve = v;
}
if (S.planet !== 'tour' && !PLANETS.find((p) => p.id === S.planet)) S.planet = 'tashari';
if (!PRESETS.includes(S.sky)) S.sky = 'day';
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
let resScale = 1;
function applySize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, qualityPreset().pr) * resScale);
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', applySize);
applySize();

const env = new Env(scene, renderer);
const post = new Post(renderer);
renderer.info.autoReset = false;
function drawFrame() {
  renderer.info.reset();
  renderer.render(scene, camera);
  if (post.on && qualityPreset().post) post.render(camera, env.skyMat.uniforms.uSun.value, LOOK.uHazeSun.value, env.day, env.weather);
}
const input = new Input(canvas);
const audio = new Audio();
const rig = new CameraRig(camera);
const autopilot = new Autopilot();
const speedLines = new SpeedLines(camera);
const vehicle = new Vehicle(scene);
let sprites, shared, world, weather, kick, traffic, models;
let state = 'loading';
let currentPlanet = null, arrivalOdo = 0, hudHidden = false, simTime = 0, cycleT = 0;

const seedNum = () => hashStr(String(S.seed)) % 1000000;
function toast(msg, ms = 2400) {
  const t = $('toast'); t.innerHTML = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), ms);
}
function setMsg(m) { $('msg').textContent = m; }
function setBar(f) { $('bar').style.width = (5 + 95 * f).toFixed(0) + '%'; }

async function buildWorld(planet, keepIdx, keepSpeed) {
  const q = qualityPreset();
  setMsg(`Loading ${planet.name}…`);
  const texNames = { g1: planet.tex.g1, g2: planet.tex.g2, rock: planet.tex.rock, road: planet.tex.road };
  if (planet.tex.lava) texNames.lava = planet.tex.lava;
  const T = { ...shared };
  await Promise.all(Object.entries(texNames).map(async ([k, n]) => { T[k] = await texture(n); }));
  models = await preload(planetModelKeys(planet), planet.palette, (f) => setBar(f * 0.5));
  if (world) world.dispose();
  if (traffic) traffic.dispose();
  currentPlanet = planet;
  LOOK.uDetail.value = q.detail + 60; LOOK.lite = !q.post;
  camera.far = q.view * 1.15 + 300; camera.updateProjectionMatrix();
  await env.setPlanet(planet, S.sky);
  vehicle.mapShadow = q.shadows;
  env.setShadows(q.shadows, q.shadowSize, q.shadowMap);
  world = new World(scene, T, models, planet, seedNum() + PLANETS.indexOf(planet) * 7,
    { view: q.view, lod0: q.lod0, lod1: q.lod1, lod2: q.lod2, props: q.props, detail: q.detail, density: q.density, segs: q.segs, shadows: q.shadows, curviness: CURVES[S.curve] });
  world.onTown = (name, port) => { if (state === 'ride') toast(`Entering <b>${name}</b>${port ? ' · spaceport' : ''}`, 3000); };
  traffic = new Traffic(scene, models, world.bank, planet, sprites.spark1, { density: q.cars * S.traffic, ships: Math.round(q.ships * Math.max(0.4, S.traffic)) });
  traffic.onFlyby = (big) => audio.flyby(big);
  const startIdx = keepIdx || 500;
  world.ensureRoad(startIdx);
  vehicle.place(world.road, startIdx);
  if (keepSpeed) { vehicle.vel.set(Math.sin(vehicle.yaw) * keepSpeed, 0, -Math.cos(vehicle.yaw) * keepSpeed); vehicle.speed = keepSpeed; }
  weather.count = q.weather; weather.setPlanet(planet); weather.intensity = S.weather;
  kick.setColor(planet.kick);
  rig.first = true;
  setMsg(`Generating ${planet.name}…`);
  let total = 0;
  for (let f = 0; f < 600; f++) {
    world.update(vehicle.pos.x, vehicle.pos.z, vehicle.roadIdx, 45, vehicle.pos.x, vehicle.pos.z);
    const left = [...world.chunks.values()].filter((c) => c.d < q.props && world._needs(c)).length;
    total = Math.max(total, left);
    setBar(0.5 + 0.5 * (1 - left / Math.max(1, total)));
    if (left === 0 && f > 2) break;
    await new Promise((r) => requestAnimationFrame(r));
  }
  arrivalOdo = vehicle.odometer;
  $('planetName').textContent = planet.name.toUpperCase();
  updateHash();
}

function updateHash() {
  try { history.replaceState(null, '', `#planet=${S.planet}&seed=${encodeURIComponent(S.seed)}&lane=${S.curve}`); } catch (e) { /* file:// */ }
}

async function jumpTo(planet) {
  if (state === 'jump' || state === 'loading') return;
  const prev = state; state = 'jump';
  audio.whoosh();
  const spd = Math.min(vehicle.speed, vehicle.spec.vmax);
  await hyperspace($('hyper'), async () => { await buildWorld(planet, 0, prev === 'ride' ? Math.max(spd, 25) : 0); });
  state = prev === 'jump' ? 'ride' : prev;
  toast(`<b>${planet.name}</b> — ${planet.kind}`, 3500);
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
  seg('vehicles', Object.keys(VEHICLES).map((k) => [k, VEHICLES[k].name]), S.vehicle, (v) => { S.vehicle = v; vehicle.setType(v, S.paint); });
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
$('seed').addEventListener('change', () => { S.seed = $('seed').value.trim() || '1'; store.save(S); rebuildSame(); });
$('dice').onclick = () => { S.seed = String(Math.floor(Math.random() * 99999)); $('seed').value = S.seed; store.save(S); rebuildSame(); };
$('go').onclick = () => startRide();

function startRide() {
  audio.start(); audio.setVolumes(S.sfx, S.music);
  $('menu').classList.add('hidden'); $('pause').classList.add('hidden');
  $('hud').classList.toggle('hidden', hudHidden);
  if (state === 'menu') { rig.mode = 0; rig.first = true; autopilot.on = false; }
  state = 'ride';
  $('hint').classList.add('show');
  setTimeout(() => $('hint').classList.remove('show'), 9000);
}
audio.onTrack = (t) => { if (state === 'ride' && S.music > 0) toast(`♪ ${t.title} — ${t.by}`, 3500); };

// ---------- pause panel ----------
function setSky(p) { S.sky = p; store.save(S); env.setPreset(p); buildPause(); toast(PRESET_LABEL[p]); }
function buildPause() {
  seg('skyBtns', PRESETS.map((p) => [p, PRESET_LABEL[p]]), S.sky, (v) => setSky(v));
}
function bindRange(id, key, fn) {
  const el = $(id); el.value = S[key];
  el.oninput = () => { S[key] = parseFloat(el.value); fn && fn(S[key]); store.save(S); };
}
bindRange('wx', 'weather', (v) => { env.weather = v * 0.5; if (weather) weather.intensity = v; });
bindRange('traf', 'traffic', (v) => { if (traffic) { const q = qualityPreset(); traffic.density = q.cars * v; traffic.shipCount = Math.round(q.ships * Math.max(0.4, v)); } });
bindRange('cruise', 'cruise', (v) => { autopilot.speed = v; });
bindRange('mus', 'music', () => audio.setVolumes(S.sfx, S.music));
bindRange('sfxv', 'sfx', () => audio.setVolumes(S.sfx, S.music));
$('cycle').checked = S.cycle; $('cycle').onchange = () => { S.cycle = $('cycle').checked; store.save(S); };
$('resume').onclick = () => startRide();
$('tomenu').onclick = () => { state = 'menu'; $('pause').classList.add('hidden'); $('hud').classList.add('hidden'); $('menu').classList.remove('hidden'); rig.mode = 3; autopilot.on = true; buildMenu(); };
$('copylink').onclick = () => {
  updateHash();
  (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => toast('Link copied — share this exact road'), () => toast('Seed: ' + S.seed));
};
$('camBtn').onclick = () => { rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); };
$('photoBtn').onclick = () => photo();
$('nextTrack').onclick = () => audio.nextTrack();

function pause() {
  if (state === 'ride') { state = 'pause'; $('pause').classList.remove('hidden'); buildPause(); }
  else if (state === 'pause') startRide();
}
function photo() {
  drawFrame();
  const a = document.createElement('a');
  a.download = `speeder-roads-${currentPlanet.id}-${Date.now()}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  toast('Photo saved');
}
const cycleSky = (d) => setSky(PRESETS[(PRESETS.indexOf(S.sky) + d + PRESETS.length) % PRESETS.length]);
input.on('pause', pause);
input.on('camera', () => { if (state !== 'ride') return; rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); });
input.on('autopilot', () => { if (state !== 'ride') return; autopilot.on = !autopilot.on; toast(autopilot.on ? 'Cruise on — sit back (steer or brake to take over)' : 'Cruise off'); });
input.on('hud', () => { hudHidden = !hudHidden; $('hud').classList.toggle('hidden', hudHidden || state !== 'ride'); });
input.on('photo', () => photo());
input.on('fullscreen', () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen(); });
input.on('music', () => audio.nextTrack());
input.on('timeBack', () => cycleSky(-1));
input.on('timeFwd', () => cycleSky(1));
input.on('night', () => setSky(S.sky === 'night' ? 'day' : 'night'));
input.on('respawn', () => { if (state === 'ride') { vehicle.place(world.road, vehicle.roadIdx); toast('Back on the lane'); } });
input.on('lane', () => { autopilot.lane = -autopilot.lane; toast(autopilot.lane > 0 ? 'Cruise: right lane' : 'Cruise: left lane'); });
input.on('jump', () => { if (state === 'ride') jumpTo(PLANETS[(PLANETS.indexOf(currentPlanet) + 1) % PLANETS.length]); });
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && state === 'ride') $('touch').classList.remove('hidden'); });
input.bindTouch($('touch'));
$('tPause').onclick = () => pause();
$('tCam').onclick = () => { rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); };
$('tAuto').onclick = () => { autopilot.on = !autopilot.on; toast(autopilot.on ? 'Cruise on' : 'Cruise off'); };

// ---------- main loop ----------
let last = performance.now();
let fpsAcc = 0, fpsN = 0, fpsT = 0, slowFor = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000;
  const dt = Math.min(0.1, rawDt);
  last = now;
  if (!world || state === 'loading') return;
  tuneQuality(rawDt); // before drawing: resizing the canvas clears it
  step(dt, true);
}

function step(dt, draw) {
  simTime += dt;
  input.poll();
  if (input.dragDX || input.dragDY) { rig.drag(input.dragDX, input.dragDY); input.dragDX = input.dragDY = 0; }
  const live = state === 'ride' || state === 'menu' || state === 'jump';
  if (state === 'ride' && autopilot.on && (Math.abs(input.steer) > 0.3 || input.brake > 0)) { autopilot.on = false; toast('Cruise off'); }
  if (state === 'menu') { autopilot.on = true; autopilot.speed = 0.55; } else autopilot.speed = S.cruise;
  if (live) {
    const steps = Math.ceil(dt / (1 / 90));
    const h = dt / steps;
    const inp = state === 'ride' ? input : { throttle: 0, brake: 0, steer: 0, boost: false, hop: false };
    for (let i = 0; i < steps; i++) vehicle.update(h, inp, world, autopilot, traffic);
    if (vehicle.hit > 0.3 && !vehicle._hitSnd) { audio.hit(vehicle.hit); vehicle._hitSnd = true; }
    if (vehicle.hit < 0.1) vehicle._hitSnd = false;
    traffic.update(dt, vehicle, world.road, simTime);
  }
  if (S.cycle && state === 'ride') { cycleT += dt; if (cycleT > 150) { cycleT = 0; cycleSky(1); } }
  vehicle.syncVisual(simTime, env.day, world, dt);
  rig.update(dt, vehicle, world, input, simTime);
  const q = qualityPreset();
  world.update(vehicle.pos.x, vehicle.pos.z, vehicle.roadIdx, state === 'jump' ? 12 : q.budget, camera.position.x, camera.position.z);
  env.update(dt, camera, vehicle.pos, q.view, world.liquidMat, simTime);
  const pr = renderer.getPixelRatio();
  weather.update(dt, camera, simTime, env.day, pr);
  kick.update(dt, vehicle, world, env.day, pr, currentPlanet);
  speedLines.update(dt, vehicle.speed / vehicle.spec.vmax, vehicle.boosting);
  audio.update(dt, vehicle, state === 'ride');
  if (S.tour && state === 'ride' && vehicle.odometer - arrivalOdo > 15000) jumpTo(PLANETS[(PLANETS.indexOf(currentPlanet) + 1) % PLANETS.length]);
  if (state === 'ride' && !hudHidden) {
    $('spd').textContent = Math.round(vehicle.speed * 3.6);
    $('dist').textContent = (vehicle.odometer / 1000).toFixed(1) + ' km';
    $('status').textContent = (autopilot.on ? 'CRUISE  ' : '') + (vehicle.boosting ? 'BOOST' : '');
    $('speedo').style.setProperty('--p', Math.min(1, vehicle.speed / vehicle.spec.boost).toFixed(3));
  }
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
    shared = { perlin, water_normal, ice, plaster, metal };
    await vehicle.init(S.quality === 'low' ? 'low' : 'med');
    await vehicle.setType(S.vehicle, S.paint);
    weather = new Weather(scene, qualityPreset().weather, sprites);
    kick = new Kick(scene, sprites);
    env.weather = S.weather * 0.5;
    autopilot.on = true; rig.mode = 3;
    S.tour = S.planet === 'tour';
    await buildWorld(S.planet === 'tour' ? PLANETS[0] : planetById(S.planet));
    $('loading').classList.add('hidden');
    buildMenu(); buildPause();
    $('menu').classList.remove('hidden');
    state = 'menu';
    window.__game = { step, world: () => world, vehicle: () => vehicle, traffic: () => traffic, env, rig, renderer, post, LOOK, S, jumpTo, PLANETS, startRide, autopilot, camera, scene, setSky, TRACKS };
  } catch (err) {
    console.error(err);
    setMsg('Could not start: ' + (err && err.message ? err.message : err));
  }
  requestAnimationFrame(frame);
})();
