// NusaData entrypoint (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files (HTML, CSS, ES
// modules, no build step, nothing loaded over the network). This program hands
// it in: it copies app/ and screenshots/ to the output directory and writes
// dossier.json there with the vendored make.fun library — the summary the
// judge reads (screenshots, the first load's files and bytes, and the source).
// vendor/makefun-frontend.ts is left exactly as shipped in the kit: the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve locally with: node serve.ts   (then http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

// Guard rails matching the scorer's caps (reference/gate.json): at most 4
// screenshots, each at most 256 KiB; at most 993 files / 16 MiB under app/.
const MAX_SHOTS = 4;
const MAX_SHOT_BYTES = 262144;
const MAX_APP_FILES = 993;
const MAX_APP_BYTES = 16777216;

function countTree(dir: string): { files: number; bytes: number } {
  let files = 0, bytes = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      const sub = countTree(p);
      files += sub.files; bytes += sub.bytes;
    } else {
      files += 1; bytes += st.size;
    }
  }
  return { files, bytes };
}

const appStats = countTree(appDir);
if (appStats.files > MAX_APP_FILES) throw new Error(`app/ has ${appStats.files} files, cap is ${MAX_APP_FILES}`);
if (appStats.bytes > MAX_APP_BYTES) throw new Error(`app/ is ${appStats.bytes} bytes, cap is ${MAX_APP_BYTES}`);

const shotNames = existsSync(shotsDir) ? readdirSync(shotsDir).filter((n) => /\.(png|jpe?g|webp)$/i.test(n)).sort() : [];
if (shotNames.length === 0) throw new Error('screenshots/ is empty — add real renders of the site first');
if (shotNames.length > MAX_SHOTS) throw new Error(`found ${shotNames.length} screenshots, cap is ${MAX_SHOTS}`);
for (const name of shotNames) {
  const size = statSync(join(shotsDir, name)).size;
  if (size > MAX_SHOT_BYTES) throw new Error(`screenshots/${name} is ${size} bytes, cap is ${MAX_SHOT_BYTES}`);
}

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: MAX_SHOTS, max_bytes: MAX_SHOT_BYTES }, app_max_files: MAX_APP_FILES, app_max_bytes: MAX_APP_BYTES }),
);

console.log(`dossier written to ${join(out, 'dossier.json')}`);
console.log(`app/: ${appStats.files} files, ${appStats.bytes} bytes`);
console.log(`screenshots: ${shotNames.join(', ')} (cover: ${shotNames[0]})`);
