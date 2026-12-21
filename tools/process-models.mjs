// Optimises the downloaded CC0 glTF models (Kenney Space Kit, Quaternius packs) for the web:
// weld/dedup, shrink textures to 512px WebP, meshopt-compress.  node tools/process-models.mjs <src_root>
// Needs: npm i -D @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer draco3dgltf sharp
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, weld, prune, quantize, meshopt, textureCompress, simplify, resample } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const SRC = process.argv[2] || '_src';
const OUT = new URL('../assets/models/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const K = (n) => [`kenney_${n}`, `${n}.glb`];
const QS = (n) => [`q_${n.toLowerCase()}`, `${n}-transformed.glb`];
const QN = (n) => [`q_${n.toLowerCase()}`, `${n}.glb`];
const LIST = [
  ...['craft-speedera', 'craft-speederb', 'craft-speederc', 'craft-speederd', 'craft-racer', 'craft-cargoa', 'craft-cargob', 'craft-miner',
    'hangar-rounda', 'hangar-roundb', 'hangar-roundglass', 'hangar-largea', 'hangar-smalla', 'machine-wireless', 'machine-wirelesscable',
    'machine-generator', 'satellitedish', 'satellitedish-large', 'rock-crystals', 'rock-crystalslargea', 'rock-largea', 'rock-largeb',
    'rocks-smalla', 'structure-closed', 'gate-complex', 'rover', 'barrels', 'machine-barrellarge', 'bones', 'supports-high'].map(K),
  ...['GeodesicDome', 'House_Cylinder', 'House_Long', 'House_Open', 'House_Single', 'Base_Large', 'Building_L', 'Roof_Radar', 'Roof_Antenna',
    'SolarPanel_Ground', 'SolarPanel_Structure', 'Planet_1', 'Planet_2', 'Planet_3', 'Planet_4', 'Planet_5', 'Planet_6', 'Planet_7', 'Planet_8',
    'Planet_9', 'Planet_10', 'Planet_11', 'Rock_Large_1', 'Rock_Large_2', 'Rock_Large_3', 'Rover_1', 'Rover_Round', 'Spaceship_BarbaraTheBee',
    'Spaceship_FernandoTheFlamingo', 'Spaceship_FinnTheFrog', 'Spaceship_RaeTheRedPanda', 'Tree_Lava_1', 'Tree_Lava_2', 'Tree_Lava_3',
    'Tree_Spikes_1', 'Tree_Spikes_2', 'Tree_Blob_1', 'Tree_Light_1', 'MetalSupport'].map(QS).map(([k, f]) => [k.replace('q_', 'qs_'), f]),
  ...['CommonTree_1', 'CommonTree_2', 'CommonTree_3', 'PineTree_1', 'PineTree_3', 'PineTree_Snow_1', 'PineTree_Snow_3', 'PineTree_Snow_4',
    'Willow_2', 'BirchTree_1', 'Plant_1', 'Plant_2', 'Plant_3', 'Plant_5', 'Grass', 'Grass_2', 'Bush_1', 'BushBerries_1', 'Rock_1', 'Rock_3',
    'Rock_Moss_1', 'Rock_Moss_4', 'Rock_Snow_1', 'Rock_Snow_4', 'Rock_Snow_6', 'WoodLog_Moss', 'TreeStump_Moss', 'CommonTree_Dead_1',
    'BirchTree_Dead_Snow_2', 'Bush_Snow_1'].map(QN),
  ...['Imperial', 'Insurgent', 'Striker', 'Dispatcher', 'Bob'].map((n) => [`ship_${n.toLowerCase()}`, `${n}.glb`]),
];

function findFile(root, name, prefer) {
  const hits = [];
  (function walk(d) {
    for (const e of readdirSync(d)) {
      if (e === '.git' || e === 'node_modules') continue;
      const p = join(d, e);
      let st; try { st = statSync(p); } catch { continue; }
      if (st.isDirectory()) walk(p); else if (e === name) hits.push(p);
    }
  })(root);
  return hits.find((h) => !prefer || h.includes(prefer)) || hits[0];
}

await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'draco3d.decoder': await draco3d.createDecoderModule(), 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder,
});
let total = 0;
for (const [key, file] of LIST) {
  const prefer = key.startsWith('kenney_') ? 'space-kit' : key.startsWith('qs_') ? 'ultimate_space_pack' : key.startsWith('ship_') ? 'spaceships_pack' : 'nature_pack';
  const src = findFile(SRC, file, prefer);
  if (!src) { console.warn('missing', file); continue; }
  const doc = await io.read(src);
  for (const ext of doc.getRoot().listExtensionsUsed()) if (ext.extensionName === 'KHR_draco_mesh_compression') ext.dispose();
  const heavy = key.startsWith('ship_');
  await doc.transform(
    dedup(), weld(), resample(), prune(),
    ...(heavy ? [simplify({ simplifier: MeshoptSimplifier, ratio: 0.5, error: 0.002 })] : []),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [heavy ? 512 : 256, heavy ? 512 : 256] }),
    quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );
  const out = join(OUT, key + '.glb');
  await io.write(out, doc);
  total += statSync(out).size;
  // low-detail twin for distant vegetation (keeps forests cheap on Chromebooks)
  if (/tree|willow|bush|plant|blob|spikes/.test(key)) {
    const lo = await io.read(src);
    for (const ext of lo.getRoot().listExtensionsUsed()) if (ext.extensionName === 'KHR_draco_mesh_compression') ext.dispose();
    let tris = 0;
    for (const m of lo.getRoot().listMeshes()) for (const pr of m.listPrimitives()) tris += (pr.getIndices() ? pr.getIndices().getCount() : pr.getAttribute('POSITION').getCount()) / 3;
    for (const m of lo.getRoot().listMeshes()) for (const pr of m.listPrimitives()) pr.setAttribute('NORMAL', null); // let flat-shaded verts merge
    await lo.transform(dedup(), weld({ tolerance: 0.001 }), prune(), simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, 380 / tris), error: 0.08 }),
      textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [128, 128] }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
    await io.write(join(OUT, key + '_lo.glb'), lo);
  }
}
console.log('models:', LIST.length, 'total KB', (total / 1024).toFixed(0));
