// SPEEDER ROADS — endless hover-bike drives across procedurally generated planets.
import * as THREE from 'three';
import { PLANETS, planetById } from './biomes.js';
import { loadAllTextures } from './textures.js';
import { World } from './world.js';
import { Env } from './env.js';
import { Vehicle, Autopilot, PAINTS, VEHICLES } from './vehicle.js';
import { CameraRig, CAM_NAMES } from './camera.js';
import { Weather, Kick, SpeedLines, hyperspace } from './fx.js';
import { Audio } from './audio.js';
import { Input } from './input.js';
import { hashStr } from './noise.js';

const QUALITY = {
  low: { pr: 1.0, view: 950, lod0: 190, lod1: 430, lod2: 760, props: 420, detail: 150, density: 0.55, shadows: false, weather: 900, shadowMap: 0, shadowSize: 0, budget: 4 },
  medium: { pr: 1.25, view: 1400, lod0: 240, lod1: 600, lod2: 1050, props: 600, detail: 220, density: 0.85, shadows: true, weather: 1800, shadowMap: 1024, shadowSize: 60, budget: 5 },
  high: { pr: 2.0, view: 2000, lod0: 300, lod1: 760, lod2: 1400, props: 850, detail: 300, density: 1, shadows: true, weather: 3000, shadowMap: 2048, shadowSize: 100, budget: 6 },
};
const CURVES = { straight: 0.25, flowing: 0.6, twisty: 1.0 };

const $ = (id) => document.getElementById(id);
const store = {
  load() { try { return JSON.parse(localStorage.getItem('speederroads') || '{}'); } catch (e) { return {}; } },
  save(s) { try { localStorage.setItem('speederroads', JSON.stringify(s)); } catch (e) { /* storage may be blocked */ } },
};

const saved = store.load();
// Auto graphics: modest Chromebooks (<=4 GB RAM and <=4 cores) start on Low
const weakDevice = (navigator.deviceMemory || 8) <= 4 && (navigator.hardwareConcurrency || 8) <= 4;
const S = Object.assign({ planet: 'tashari', vehicle: 'bike', paint: 'sand', curve: 'flowing', quality: 'auto', seed: String(Math.floor(Math.random() * 99999)), music: 0.45, sfx: 0.8, time: 0.36, cycle: false, weather: 0.5, cruise: 0.75, tour: false }, saved);
delete S._autoQ;
// share links: #planet=kryos&seed=1234&lane=twisty
for (const part of location.hash.slice(1).split('&')) {
  const [k, v] = part.split('=');
  if (k === 'planet' && v) S.planet = v;
  if (k === 'seed' && v) S.seed = decodeURIComponent(v);
  if (k === 'lane' && CURVES[v]) S.curve = v;
}
if (S.planet !== 'tour' && !PLANETS.find((p) => p.id === S.planet)) S.planet = 'tashari';

S._autoQ = weakDevice ? 'low' : 'medium';
function qualityPreset() { return QUALITY[S.quality === 'auto' ? S._autoQ : S.quality]; }

// ---------- renderer ----------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: qualityPreset() !== QUALITY.low, powerPreference: 'high-performance', stencil: false });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.3, 3000);
scene.add(camera);
let resScale = 1;
function applySize() {
  const q = qualityPreset();
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, q.pr) * resScale);
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', applySize);
applySize();

const env = new Env(scene, renderer);
const input = new Input(canvas);
const audio = new Audio();
const rig = new CameraRig(camera);
const autopilot = new Autopilot();
const speedLines = new SpeedLines(camera);
let tex, world, vehicle, weather, kick;
let state = 'loading'; // loading | menu | ride | pause | jump
let currentPlanet = null;
let arrivalOdo = 0;
let hudHidden = false;
let simTime = 0;

function seedNum() { return hashStr(String(S.seed)) % 1000000; }

function toast(msg, ms = 2200) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), ms);
}

async function buildWorld(planet, keepIdx, keepSpeed) {
  const q = qualityPreset();
  if (world) world.dispose();
  currentPlanet = planet;
  camera.far = q.view * 1.15 + 200; camera.updateProjectionMatrix();
  env.setPlanet(planet);
  env.setShadows(q.shadows, q.shadowSize, q.shadowMap);
  // shadowMap stays enabled; toggling the light alone recompiles shaders safely
  world = new World(scene, tex, planet, seedNum() + PLANETS.indexOf(planet) * 7, { view: q.view, lod0: q.lod0, lod1: q.lod1, lod2: q.lod2, props: q.props, detail: q.detail, density: q.density, shadows: q.shadows, curviness: CURVES[S.curve], markers: true });
  const startIdx = keepIdx || 500;
  world.ensureRoad(startIdx);
  vehicle.place(world.road, startIdx);
  vehicle.roadIdx = startIdx;
  if (keepSpeed) { vehicle.vel.set(Math.sin(vehicle.yaw) * keepSpeed, 0, -Math.cos(vehicle.yaw) * keepSpeed); vehicle.speed = keepSpeed; }
  weather.count = q.weather; weather.setPlanet(planet);
  kick.setColor(planet.kick);
  audio.setPlanet(planet);
  rig.first = true;
  // generate the neighbourhood before revealing it
  const bar = $('bar');
  let total = 0;
  for (let f = 0; f < 600; f++) {
    world.update(vehicle.pos.x, vehicle.pos.z, vehicle.roadIdx, 45, vehicle.pos.x, vehicle.pos.z);
    const left = [...world.chunks.values()].filter((c) => c.d < q.props && world._needs(c)).length;
    total = Math.max(total, left);
    if (bar) bar.style.width = (100 * (1 - left / Math.max(1, total))).toFixed(0) + '%';
    if (left === 0 && f > 2) break;
    await new Promise((r) => requestAnimationFrame(r));
  }
  arrivalOdo = vehicle.odometer;
  $('planetName').textContent = planet.name.toUpperCase();
  updateHash();
}

function updateHash() {
  const h = `#planet=${S.planet}&seed=${encodeURIComponent(S.seed)}&lane=${S.curve}`;
  try { history.replaceState(null, '', h); } catch (e) { /* file:// may refuse */ }
}

async function jumpTo(planet) {
  if (state === 'jump') return;
  const prev = state;
  state = 'jump';
  audio.whoosh();
  const spd = Math.min(vehicle.speed, vehicle.spec.vmax);
  await hyperspace($('hyper'), async () => { await buildWorld(planet, 0, prev === 'ride' ? Math.max(spd, 25) : 0); });
  state = prev === 'jump' ? 'ride' : prev;
  toast(`${planet.name} — ${planet.kind}`, 3500);
}

// ---------- menu ----------
function cardBg(p) {
  const s = p.sky;
  return `radial-gradient(circle at 72% 30%, ${s.suns[0].color} 0 5%, transparent 6%), linear-gradient(180deg, ${s.zenith} 0%, ${s.horizon} 58%, ${p.col.g1 === '#ffffff' ? '#e8e2de' : p.col.g1} 60%, ${s.ground} 100%)`;
}
function buildMenu() {
  const pc = $('planets'); pc.innerHTML = '';
  const all = [...PLANETS, { id: 'tour', name: 'Galaxy Tour', kind: 'All planets', blurb: 'Hyperspace to a new planet every 15 km.' }];
  for (const p of all) {
    const b = document.createElement('button');
    b.className = 'card' + (S.planet === p.id ? ' on' : '');
    b.innerHTML = `<div class="thumb" style="background:${p.id === 'tour' ? 'radial-gradient(circle at 50% 50%, #fff 0 2%, #6fa8ff 3%, #102040 40%, #02040c 70%)' : cardBg(p)}"></div><b>${p.name}</b><small>${p.kind}</small><em>${p.blurb}</em>`;
    b.onclick = () => {
      S.planet = p.id; S.tour = p.id === 'tour'; store.save(S); buildMenu();
      const target = p.id === 'tour' ? PLANETS[0] : p;
      if (target !== currentPlanet) jumpTo(target);
    };
    pc.appendChild(b);
  }
  seg('vehicles', Object.keys(VEHICLES).map((k) => [k, k === 'bike' ? 'Hover bike' : 'Landspeeder']), S.vehicle, (v) => { S.vehicle = v; vehicle.setType(v, S.paint); });
  const sw = $('paints'); sw.innerHTML = '';
  for (const p of PAINTS) {
    const b = document.createElement('button');
    b.className = 'sw' + (S.paint === p.id ? ' on' : ''); b.title = p.name;
    b.style.background = `linear-gradient(135deg, ${p.color} 60%, ${p.accent} 60%)`;
    b.onclick = () => { S.paint = p.id; store.save(S); vehicle.setType(S.vehicle, p.id); buildMenu(); };
    sw.appendChild(b);
  }
  seg('curves', [['straight', 'Straight'], ['flowing', 'Flowing'], ['twisty', 'Twisty']], S.curve, (v) => { S.curve = v; rebuildSame(); });
  seg('quality', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Med'], ['high', 'High']], S.quality, (v) => { S.quality = v; applySize(); rebuildSame(true); });
  $('seed').value = S.seed;
}
function seg(id, opts, cur, fn) {
  const el = $(id); el.innerHTML = '';
  for (const [v, label] of opts) {
    const b = document.createElement('button');
    b.textContent = label; b.className = v === cur ? 'on' : '';
    b.onclick = () => { fn(v); store.save(S); buildMenu(); };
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
  audio.start(); audio.setVolumes(S.sfx, S.music); audio.setPlanet(currentPlanet);
  $('menu').classList.add('hidden'); $('pause').classList.add('hidden');
  $('hud').classList.toggle('hidden', hudHidden);
  if (state === 'menu') { rig.mode = 0; rig.first = true; autopilot.on = false; }
  state = 'ride';
  $('hint').classList.add('show');
  setTimeout(() => $('hint').classList.remove('show'), 9000);
}

// ---------- pause panel ----------
function bindRange(id, key, fn) {
  const el = $(id); el.value = S[key];
  el.oninput = () => { S[key] = parseFloat(el.value); fn && fn(S[key]); store.save(S); };
}
bindRange('tod', 'time', (v) => { env.time = v; });
bindRange('wx', 'weather', (v) => { env.weather = v * 0.5; if (weather) weather.intensity = v; });
bindRange('cruise', 'cruise', (v) => { autopilot.speed = v; });
bindRange('mus', 'music', () => audio.setVolumes(S.sfx, S.music));
bindRange('sfxv', 'sfx', () => audio.setVolumes(S.sfx, S.music));
$('cycle').checked = S.cycle; $('cycle').onchange = () => { S.cycle = $('cycle').checked; store.save(S); };
$('resume').onclick = () => startRide();
$('tomenu').onclick = () => { state = 'menu'; $('pause').classList.add('hidden'); $('hud').classList.add('hidden'); $('menu').classList.remove('hidden'); rig.mode = 3; autopilot.on = true; buildMenu(); };
$('copylink').onclick = () => {
  updateHash();
  const url = location.href;
  (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('Link copied — share this exact road'), () => toast('Seed: ' + S.seed));
};
$('camBtn').onclick = () => { rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); };
$('photoBtn').onclick = () => photo();

function pause() {
  if (state === 'ride') { state = 'pause'; $('pause').classList.remove('hidden'); $('tod').value = env.time; }
  else if (state === 'pause') startRide();
}
function photo() {
  renderer.render(scene, camera);
  const a = document.createElement('a');
  a.download = `speeder-roads-${currentPlanet.id}-${Date.now()}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  toast('Photo saved');
}

input.on('pause', pause);
input.on('camera', () => { if (state !== 'ride') return; rig.next(); toast(CAM_NAMES[rig.mode] + ' camera'); });
input.on('autopilot', () => { if (state !== 'ride') return; autopilot.on = !autopilot.on; toast(autopilot.on ? 'Cruise on — sit back (any steer takes over)' : 'Cruise off'); });
input.on('hud', () => { hudHidden = !hudHidden; $('hud').classList.toggle('hidden', hudHidden || state !== 'ride'); });
input.on('photo', () => photo());
input.on('fullscreen', () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen(); });
input.on('music', () => { S.music = S.music > 0 ? 0 : 0.45; audio.setVolumes(S.sfx, S.music); $('mus').value = S.music; store.save(S); toast(S.music > 0 ? 'Music on' : 'Music off'); });
input.on('timeBack', () => { env.time = (env.time - 0.02 + 1) % 1; S.time = env.time; });
input.on('timeFwd', () => { env.time = (env.time + 0.02) % 1; S.time = env.time; });
input.on('night', () => { env.time = env.day > 0.5 ? 0.9 : 0.36; S.time = env.time; });
input.on('respawn', () => { if (state === 'ride') { vehicle.place(world.road, vehicle.roadIdx); toast('Back on the lane'); } });
input.on('lane', () => { autopilot.lane = autopilot.lane === 0 ? 2.4 : autopilot.lane > 0 ? -2.4 : 0; });
input.on('jump', () => {
  if (state !== 'ride') return;
  const i = PLANETS.indexOf(currentPlanet);
  jumpTo(PLANETS[(i + 1) % PLANETS.length]);
});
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
  let dt = Math.min(0.1, rawDt);
  last = now;
  if (!world || state === 'loading') return;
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
    for (let i = 0; i < steps; i++) vehicle.update(h, inp, world, autopilot);
    if (vehicle.hit > 0.3 && !vehicle._hitSnd) { audio.hit(vehicle.hit); vehicle._hitSnd = true; }
    if (vehicle.hit < 0.1) vehicle._hitSnd = false;
  }
  if (S.cycle && state !== 'pause') { env.time = (env.time + dt / 720) % 1; S.time = env.time; }
  else if (Math.abs(env.time - S.time) > 1e-4 && state !== 'pause') env.time = S.time;
  vehicle.syncVisual(simTime, env.day);
  rig.update(dt, vehicle, world, input, simTime);
  const q = qualityPreset();
  world.update(vehicle.pos.x, vehicle.pos.z, vehicle.roadIdx, state === 'jump' ? 12 : q.budget, camera.position.x, camera.position.z);
  env.update(dt, camera, vehicle.pos, q.view, world.liquidMat, simTime);
  const pr = renderer.getPixelRatio();
  weather.update(dt, camera, simTime, env.day, pr);
  kick.update(dt, vehicle, world, env.day, pr, currentPlanet);
  speedLines.update(dt, vehicle.speed / vehicle.spec.vmax, vehicle.boosting);
  audio.update(dt, vehicle, state === 'ride');
  // galaxy tour
  if (S.tour && state === 'ride' && vehicle.odometer - arrivalOdo > 15000) {
    const i = PLANETS.indexOf(currentPlanet);
    jumpTo(PLANETS[(i + 1) % PLANETS.length]);
  }
  // HUD
  if (state === 'ride' && !hudHidden) {
    $('spd').textContent = Math.round(vehicle.speed * 3.6);
    $('dist').textContent = (vehicle.odometer / 1000).toFixed(1) + ' km';
    $('status').textContent = (autopilot.on ? 'CRUISE  ' : '') + (vehicle.boosting ? 'BOOST' : '');
    $('speedo').style.setProperty('--p', Math.min(1, vehicle.speed / vehicle.spec.boost).toFixed(3));
  }
  renderer.render(scene, camera);
  // dynamic resolution keeps Chromebooks smooth
  fpsAcc += Math.min(rawDt, 0.5); fpsN++; fpsT += rawDt;
  if (fpsT > 1.0) {
    const avg = fpsAcc / fpsN;
    fpsAcc = 0; fpsN = 0; fpsT = 0;
    const old = resScale;
    if (avg > 1 / 42) resScale = Math.max(0.5, resScale - 0.08);
    else if (avg < 1 / 57) resScale = Math.min(1, resScale + 0.04);
    if (old !== resScale) applySize();
    if (S.quality === 'auto' && avg > 1 / 30 && resScale <= 0.5) slowFor++; else slowFor = 0;
    if (slowFor > 4 && S._autoQ !== 'low') { S._autoQ = 'low'; slowFor = 0; toast('Switching to Low graphics for smoothness'); rebuildSame(true); }
    const fpsEl = $('fps'); if (fpsEl) fpsEl.textContent = Math.round(1 / avg) + ' fps';
  }
}

// ---------- boot ----------
(async function boot() {
  try {
    $('msg').textContent = 'Loading textures…';
    tex = await loadAllTextures(renderer);
    vehicle = new Vehicle(scene, tex, S.vehicle, S.paint, S.quality === 'low' ? 'low' : 'med');
    weather = new Weather(scene, qualityPreset().weather);
    kick = new Kick(scene, tex);
    env.time = S.time; env.weather = S.weather * 0.5; weather.intensity = S.weather;
    autopilot.on = true; rig.mode = 3;
    $('msg').textContent = 'Generating planet…';
    S.tour = S.planet === 'tour';
    await buildWorld(S.planet === 'tour' ? PLANETS[0] : planetById(S.planet));
    $('loading').classList.add('hidden');
    buildMenu();
    $('menu').classList.remove('hidden');
    state = 'menu';
    window.__game = { world: () => world, vehicle: () => vehicle, env, rig, renderer, S, jumpTo, PLANETS, startRide, autopilot, camera, scene };
  } catch (err) {
    console.error(err);
    $('msg').textContent = 'Could not start: ' + (err && err.message ? err.message : err) + ' — WebGL may be disabled.';
  }
  requestAnimationFrame(frame);
})();
