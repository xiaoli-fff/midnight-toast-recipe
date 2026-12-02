// The Midnight Toast Recipe Contest — Node 22, standard library only.
//
// The program writes one toast recipe to /output/entry.txt: The Hot Honey
// Melt — one thick slice of white bread, butter, sharp cheddar, honey and
// chilli flakes. No trailing newline: the gate counts characters 1-600 and
// the file holds exactly the recipe text.
//
// When run outside the grader's container, set MAKEFUN_OUTPUT_DIR to
// stand in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is fully deterministic: no network access, no randomness,
// and nothing read from the clock or the environment besides the
// optional output-directory override above.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The gate's limits for this competition.
const GATE = { minChars: 1, maxChars: 600 } as const;

// The entry, as lines. Keep these lines byte-for-byte identical.
const ENTRY_LINES = [
  'THE HOT HONEY MELT',
  'One thick slice of white bread. Butter, two slices of sharp cheddar, a teaspoon of honey, a pinch of chilli flakes — that is all.',
  'Toast the bread until golden and crisp at the edges. Butter it while it is hot, lay the cheddar on top, and grill it for one minute (or a hot pan, lid on), until the cheese bubbles and sags over the sides. Drizzle the honey in a zigzag, scatter the chilli flakes, and eat it while the cheese pulls in long strings and the sweet heat hits the back of your throat. Five minutes, one plate, nothing to wash up.',
] as const;

// Assemble the entry text from its lines, with no trailing newline.
function buildEntry(): string {
  return ENTRY_LINES.join('\n');
}

// The sealed scorer accepts 1-600 characters and rejects a
// whitespace-only entry, so check the text before writing anything.
// Count Unicode code points, not UTF-16 units. Returns the count.
function validateEntry(text: string): number {
  const count = [...text].length;
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  if (count < GATE.minChars || count > GATE.maxChars) {
    throw new Error(
      `entry must be ${GATE.minChars}-${GATE.maxChars} characters, got ${count}`,
    );
  }
  return count;
}

// Resolve the output directory, defaulting to the grader's /output.
function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override !== undefined && override !== '' ? override : '/output';
}

function main(): void {
  const text = buildEntry();
  const charCount = validateEntry(text);
  const entryPath = join(resolveOutputDir(), 'entry.txt');
  mkdirSync(resolveOutputDir(), { recursive: true });
  writeFileSync(entryPath, text, 'utf8');
  console.log(`wrote ${entryPath} (${charCount} characters)`);
}

main();
