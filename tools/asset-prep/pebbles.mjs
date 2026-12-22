import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, weld, prune, quantize, meshopt, textureCompress, simplify } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier, MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp'; import { statSync } from 'node:fs';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const D = '/home/claude/simple-drive-/assets/models/';
const tri = (d) => { let t = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3; return t; };
// tiny stones for the ground: very light versions of three of the scanned rocks
for (const [n, o] of [['namaqualand_boulder_05', 'pebble_a'], ['stone_01', 'pebble_b'], ['moon_rock_02', 'pebble_c']]) {
  const d = await io.read(`${D}ph_${n}.glb`);
  await d.transform(prune(), dedup(), weld());
  for (let k = 0; k < 8 && tri(d) > 70; k++) await d.transform(simplify({ simplifier: MeshoptSimplifier, ratio: 56 / tri(d), error: Math.min(1, 0.05 * 2 ** k), lockBorder: false }));
  await d.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [256, 256], quality: 82 }), prune(), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(`${D}ph_${o}.glb`, d); console.log(o, Math.round(tri(d)), 'tris', (statSync(`${D}ph_${o}.glb`).size / 1024) | 0, 'KB');
}
