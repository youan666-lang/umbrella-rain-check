// The excuse an umbrella gives for vanishing mid-rain: one line, checked
// against the 280-character gate before it is handed in. The umbrella has
// been called a rain check for years. Today it finally cashed itself in.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Sorry I left mid-storm — you kept calling me a 'rain check,' so I finally cashed myself in and retired to a puddle that appreciates me.";

if (line.includes('\n')) throw new Error('the umbrella sent more than one line');
if (line.length > 280) throw new Error(`the umbrella rambled: ${line.length} characters, gate is 280`);
if (line.length < 40) throw new Error('the umbrella was suspiciously brief');
if (!/umbrella|rain|puddle|storm/i.test(line)) throw new Error('the excuse forgot the rain');
if (line !== line.trim()) throw new Error('the umbrella left stray spaces at the edges');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`umbrella excuse handed in (${line.length}/280 characters):`);
console.log(line);
