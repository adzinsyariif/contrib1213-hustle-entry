// Entry program for the make.fun contributed campaign of 13 Dec 2026.
// The bounties named in BOUNTY.json are the entry itself; this program
// only hands that list to the grader by copying it byte for byte.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'BOUNTY.json'), join(outputDir, 'BOUNTY.json'));
} catch (err) {
  console.error(`could not copy BOUNTY.json out of ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
