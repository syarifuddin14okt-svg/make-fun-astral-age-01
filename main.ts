// ASTRAL AGE — the hand-in program (Node 22, standard library only).
//
// The entry is the film itself: video.mp4 in this repository, made by
// make_video.py. The judge reads a sheet of eight stills sampled evenly
// across the runtime, so this program copies that sheet, keyframes.jpg,
// to /output/entry.png and prints the path. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// In the grader the repository sits read-only at /bot and the working
// directory may differ, so keyframes.jpg is resolved relative to this
// file first, with the current directory as a fallback.

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const candidates = [join(here, 'keyframes.jpg'), join(process.cwd(), 'keyframes.jpg')];
const source = candidates.find((path) => existsSync(path));

if (!source) {
  console.error(`keyframes.jpg not found; looked in: ${candidates.join(', ')}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, 'entry.png');
copyFileSync(source, destination);

// The sheet is the whole entry as far as the judge is concerned, so fail
// loudly rather than hand in a truncated or empty copy.
const written = statSync(destination).size;
const expected = statSync(source).size;
if (written === 0 || written !== expected) {
  console.error(`entry.png copy mismatch: wrote ${written} of ${expected} bytes`);
  process.exit(1);
}
console.log(destination);
