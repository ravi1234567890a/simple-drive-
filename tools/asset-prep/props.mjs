// Street furniture, rooftop gear and wind turbines: node props.mjs <folder with cloned repos> <assets/models>
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, weld, prune, quantize, meshopt, simplify } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier, MeshoptDecoder } from 'meshoptimizer'; import { statSync } from 'node:fs';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const [R, D] = process.argv.slice(2), C = R + '/trebeljahr_quaternius-showcase/public/glb/cyberpunk_pack/', S = R + '/trebeljahr_quaternius-showcase/public/glb/modular_sci_fi/', K = R + '/Hidencod_tge-assets/packs/city-kit-commercial/';
const L = { ac: C + 'AC_Stacked', ac2: C + 'AC', antenna: C + 'Antenna_1', dish: C + 'Antenna_2', lamp: C + 'Light_Street_2', lantern: C + 'Light_Square', screens: C + 'TV_3', tanks: C + 'Tank', kiosk: C + 'Computer_Large', crate: S + 'Props_Crate', cratelong: S + 'Props_CrateLong', goods: S + 'Props_ContainerFull', capsule: S + 'Props_Capsule', pod: S + 'Props_Pod', statue: S + 'Props_Statue', pad: S + 'Props_Base', parasol: K + 'detail-parasol-a', awning: K + 'detail-overhang-wide' };
const tri = (d) => { let t = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3; return t; };
for (const [n, f] of Object.entries(L)) {
  const d = await io.read(f + '.glb'); const a = tri(d);
  if (!f.startsWith(K)) for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const s of ['NORMAL', 'TANGENT', 'TEXCOORD_0', 'TEXCOORD_1']) p.setAttribute(s, null); // flat-shaded in the game, so corners can be shared
  await d.transform(prune({ keepAttributes: false }), dedup(), weld());
  for (const e of [0.004, 0.01, 0.025, 0.05]) if (tri(d) > 300) await d.transform(simplify({ simplifier: MeshoptSimplifier, ratio: 260 / tri(d), error: e }));
  await d.transform(prune(), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' })); await io.write(`${D}/prop_${n}.glb`, d); console.log(n, a, '->', tri(d), (statSync(`${D}/prop_${n}.glb`).size / 1024) | 0, 'KB', d.getRoot().listMaterials().map((m) => m.getName() + (m.getBaseColorTexture() ? '*' : '')).join(','));
}
// wind turbine: mast and blades as two models, so the blades can turn
import { textureCompress } from '@gltf-transform/functions'; import sharp from 'sharp';
for (const [n, keep] of [['mast', 'windturbine_tall'], ['blades', 'windturbine_tall_fan']]) {
  const d = await io.read(process.argv[4]); for (const nd of d.getRoot().listNodes()) if (nd.getName() !== keep) nd.setMesh(null); else if (n === 'blades') nd.setTranslation([0, 0, 0]);
  await d.transform(prune(), dedup(), weld(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [256, 256] }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' })); await io.write(`${D}/prop_${n}.glb`, d); console.log(n, tri(d));
}
