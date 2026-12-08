// The Hum Cartographer — The Hundred-Play Pitch Jam
// Writes the four-line game pitch to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `The Hum Cartographer
You map a dungeon that only exists while you hum — stop humming and the walls vanish.
Hum a tune and the dungeon builds itself to your melody; walk the corridors you sang into being.
Every hum is a new map, every melody a different dungeon — your next tune builds a world no one has played.
`;

const lines = pitch.trim().split("\n");
if (lines.length !== 4) throw new Error(`Expected 4 lines, got ${lines.length}`);
if (pitch.length > 800) throw new Error(`Pitch too long: ${pitch.length} chars`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`Wrote /output/entry.txt (${pitch.length} chars)`);
