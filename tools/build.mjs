// Bundles src/ into game.js and writes assets-pack.js (data-URI copy of the assets used when
// index.html is opened straight from disk, where browsers block fetch()).  Music is left as files;
// nature recordings go into sound-pack.js, which is only loaded once sound starts.
import { build } from 'esbuild';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
await build({ entryPoints: [join(root, 'src/main.js')], bundle: true, minify: !process.argv.includes('--debug'), format: 'iife', target: 'es2020', outfile: join(root, 'game.js'), logLevel: 'warning' });

if (process.argv.includes('--code-only')) { console.log('game.js', (statSync(join(root, 'game.js')).size / 1024).toFixed(0), 'KB (asset packs not rebuilt)'); process.exit(0); }
const MIME = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.ogg': 'audio/ogg', '.bin': 'application/octet-stream' };
const pack = {}, sounds = {};
(function walk(dir, rel) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f), r = rel ? `${rel}/${f}` : f;
    if (statSync(p).isDirectory()) { if (f !== 'music') walk(p, r); continue; }
    const mime = MIME[extname(f)];
    if (mime) (r.startsWith('amb/') ? sounds : pack)[r] = `data:${mime};base64,${readFileSync(p).toString('base64')}`;
  }
})(join(root, 'assets'), '');
writeFileSync(join(root, 'assets-pack.js'), 'window.__ASSET_PACK=' + JSON.stringify(pack) + ';\n');
writeFileSync(join(root, 'sound-pack.js'), 'window.__SOUND_PACK=' + JSON.stringify(sounds) + ';\n');
console.log(Object.keys(sounds).length, 'sounds; game.js', (statSync(join(root, 'game.js')).size / 1024).toFixed(0), 'KB; assets-pack.js', (statSync(join(root, 'assets-pack.js')).size / 1048576).toFixed(1), 'MB,', Object.keys(pack).length, 'files');
