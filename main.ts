// One Word for the Boss — make.fun entry.
// Writes exactly one word to /output/entry.txt (gate: 1-30 characters).
// The word: "Reply-all" — every decision, every doubt, every 6 a.m.
// thought, broadcast to the entire company.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const WORD = 'Reply-all';

const out = process.env.MAKEFUN_OUTPUT ? `${process.env.MAKEFUN_OUTPUT}/entry.txt` : '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, WORD, 'utf8');
console.log(WORD);
