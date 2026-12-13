// Ember Banner Tactics — entry program.
// Playable build: game/index.html, one self-contained page, no network needed.
// Running this copies the game and screenshots to the output directory, then
// generates dossier.json there through the vendored make.fun library.
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const base = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(base, 'game'), join(outDir, 'game'), { recursive: true });

const pictureDir = join(base, 'screenshots');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(pictureDir)) {
  cpSync(pictureDir, join(outDir, 'screenshots'), { recursive: true });
}

const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, limits);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('Ember Banner Tactics staged: dossier.json ' + dossier.length + ' bytes -> ' + outDir);
} catch (failure) {
  console.error('dossier build failed: ' + (failure instanceof Error ? failure.message : String(failure)));
  process.exitCode = 1;
}
