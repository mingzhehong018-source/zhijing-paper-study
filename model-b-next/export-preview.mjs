import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { readJson } from './store.mjs';
import { renderPreview } from './preview.mjs';

const [out,...dirs]=process.argv.slice(2);
if (!out || !dirs.length) throw Error('Usage: node model-b-next/export-preview.mjs OUT.html RUN_DIRECTORY...');
const runs=await Promise.all(dirs.map(dir=>readJson(join(dir,'preview.json'))));
await writeFile(out,renderPreview(runs));
console.log('Exported '+runs.length+' run(s)');
