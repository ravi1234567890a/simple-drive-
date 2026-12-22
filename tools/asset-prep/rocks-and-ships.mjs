import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, weld, prune, quantize, meshopt, textureCompress, simplify, flatten, join } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier, MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp'; import { statSync } from 'node:fs';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const N = '/home/claude/dl2/zuujis-cc0_polyhaven-models-nature', OUT = '/home/claude/simple-drive-/assets/models/';
const tri = (d) => { let t = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3; return t; };
const L = [['-3','namaqualand_boulder_02',1500],['-3','namaqualand_boulder_03',900],['-3','namaqualand_boulder_04',900],['-3','namaqualand_boulder_05',800],['-3','namaqualand_boulder_06',900],['-3','namaqualand_cliff_01',1800],['-3','namaqualand_cliff_02',2000],['-3','mountainside',2000],['-5','rock_07',700],['-5','rock_09',700],['-5','rock_face_01',1400],['-5','rock_face_02',1400],['-5','stone_01',700],['-3','moon_rock_02',600],['-3','moon_rock_03',600],['-3','moon_rock_05',700],['','boulder_01',1400],['','dead_tree_trunk_02',700],['-3','namaqualand_stones_01',900,1],['-5','rock_moss_set_01',900,1],['-5','rock_moss_set_01',900,3]];
for (const [pk, n, T, child] of L) {
  const d = await io.read(`${N}${pk}/${n}/1k/${n}_1k.gltf`), root = d.getRoot();
  if (child !== undefined) root.listScenes()[0].listChildren().forEach((c, i) => { if (i !== child) c.dispose(); });
  for (const m of root.listMaterials()) { m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); }
  for (const m of root.listMeshes()) for (const p of m.listPrimitives()) { p.setAttribute('TANGENT', null); }
  await d.transform(prune(), dedup(), weld());
  for (let k = 0; k < 4 && tri(d) > T * 1.2; k++) await d.transform(simplify({ simplifier: MeshoptSimplifier, ratio: T / tri(d), error: 0.02 * 3 ** k, lockBorder: false }));
  await d.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 82 }), prune(), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  const o = `${OUT}ph_${n}${child !== undefined ? '_' + child : ''}.glb`; await io.write(o, d); console.log(n, Math.round(tri(d)), (statSync(o).size / 1024 | 0) + 'KB');
}
// all 11 textured ships
for (const n of 'Bob Challenger Dispatcher Executioner Imperial Insurgent Omen Pancake Spitfire Striker Zenith'.split(' ')) {
  const d = await io.read(`/home/claude/dl2/trebeljahr_quaternius-showcase/public/glb/spaceships_pack/${n}.glb`);
  for (const m of d.getRoot().listMaterials()) { m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); }
  await d.transform(prune(), dedup(), weld(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 86 }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  const o = `${OUT}ship_${n.toLowerCase()}.glb`; await io.write(o, d); console.log(n, Math.round(tri(d)), (statSync(o).size / 1024 | 0) + 'KB', d.getRoot().listTextures().length);
}
