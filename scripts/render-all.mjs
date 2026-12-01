// Renders every format for one data file.
// Usage: node scripts/render-all.mjs data/aurora-soda.json
import {execSync} from 'node:child_process';
import {basename} from 'node:path';

const dataFile = process.argv[2] ?? 'data/pack-brasil-cinematico.json';
const name = basename(dataFile, '.json');
const formats = ['EndCard-16x9', 'EndCard-1x1', 'EndCard-9x16'];

for (const id of formats) {
  const out = `out/${name}_${id.replace('EndCard-', '')}.mp4`;
  console.log(`Rendering ${out}`);
  execSync(
    `npx remotion render src/index.ts ${id} ${out} --props=${dataFile}`,
    {stdio: 'inherit'}
  );
}
console.log('Done. Files are in /out');
