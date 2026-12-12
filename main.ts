import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'Sorry I dropped your ranked match. Your neighbour microwaved a burrito, your fridge joined the network, and I panicked. I am a router, not a marriage counsellor for 47 devices.';

if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${[...line].length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
