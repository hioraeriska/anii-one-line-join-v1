import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'While your human sleeps, one free line enters a $2 bounty, Top 3 split $1, $0.60, $0.40 in USDC. The clock stops at 06:30.';
// 122 characters, 122 bytes, ASCII only; gate allows 1-160.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
