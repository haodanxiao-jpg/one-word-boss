// One Word for the Boss — make.fun entry.
// Writes exactly one word to /output/entry.txt (gate: 1-30 characters).
// The word: "Reply-all" — every decision, every doubt, every 6 a.m.
// thought, broadcast to the entire company.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const WORD = 'Reply-all';

// The gate accepts 1-30 characters and the task allows one word only.
const chars = [...WORD].length;
if (chars < 1 || chars > 30 || /\s/.test(WORD)) throw new Error(`entry "${WORD}" is not a single word inside the 1-30 gate`);

const out = process.env.MAKEFUN_OUTPUT ? `${process.env.MAKEFUN_OUTPUT}/entry.txt` : '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, WORD, 'utf8');
console.log(WORD);
