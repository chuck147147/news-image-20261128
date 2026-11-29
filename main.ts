import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
if (!existsSync(source)) {
  throw new Error('Missing entry.png: run node render.mjs before exporting.');
}
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(outputDirectory, { recursive: true });
// Copy the original PNG bytes unchanged for deterministic output on every run.
copyFileSync(source, resolve(outputDirectory, 'entry.png'));
console.log('Wrote entry.png');
