// Reef Twins — spot the difference. Entrypoint for the make.fun grader
// (Node 22, standard library only, no build step).
//
// It copies the playable game (game/) and any screenshots beside this
// file into the output directory ($MAKEFUN_OUTPUT_DIR, /output when
// graded), then writes dossier.json with the vendored make.fun library
// so the dossier matches the gate's rebuild byte for byte.
//
// Run it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally:
//   open game/index.html        (single self-contained file, no server)

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

const shots = join(here, 'screenshots');
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shots)) {
  cpSync(shots, join(out, 'screenshots'), { recursive: true });
}

// Caps the bounty scorer passes to buildDossier; only text_max_bytes
// shapes the dossier bytes, the rest just refuse an oversized entry.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
  process.exitCode = 1;
}

// Normalise output files to 0644. The output directory may not be owned
// by this process when graded, so a failed chmod must never fail the run.
function chmodTree(dir: string): void {
  let names: string[];
  try {
    names = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of names) {
    const path = join(dir, name);
    try {
      if (statSync(path).isDirectory()) chmodTree(path);
      else chmodSync(path, 0o644);
    } catch {
      // best effort only — permissions are the grader's business
    }
  }
}
chmodTree(out);

console.log(`Reef Twins written to ${out} (game/index.html + dossier.json)`);
