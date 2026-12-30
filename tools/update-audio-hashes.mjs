import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { WORDS } from "./words.mjs";

const sw = new URL("../sw.js", import.meta.url);
const hashes = Array.from({ length: Math.ceil(WORDS.length / 25) }, (_, i) =>
  createHash("sha256").update(readFileSync(new URL(`audio${i}.json`, sw))).digest("hex")
);
const source = readFileSync(sw, "utf8");
writeFileSync(sw, source.replace(/const AUDIO_HASHES = \[.*?\];/s,
  `const AUDIO_HASHES = ${JSON.stringify(hashes, null, 2)};`));
