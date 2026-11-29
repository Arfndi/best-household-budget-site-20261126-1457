import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(rootDir, 'app');
const screenshotsDir = join(rootDir, 'screenshots');

const screenshotNames = readdirSync(screenshotsDir)
  .filter((name) => ['.png', '.jpg', '.jpeg'].includes(extname(name).toLowerCase()))
  .sort();
if (screenshotNames.length < 3 || screenshotNames.length > 4) {
  throw new Error(`Expected 3 or 4 screenshots, found ${screenshotNames.length}`);
}

mkdirSync(outputDir, { recursive: true });
for (const stale of ['app', 'screenshots', 'dossier.json']) {
  rmSync(join(outputDir, stale), { recursive: true, force: true });
}
cpSync(appDir, join(outputDir, 'app'), { recursive: true });
cpSync(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(rootDir, { text_max_bytes: 163840 });
writeFileSync(join(outputDir, 'dossier.json'), dossier);
