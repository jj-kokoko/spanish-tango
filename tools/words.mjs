// words.js（ブラウザ用の普通のスクリプト）を Node から読む。
// `node tools/words.mjs` で全単語を JSON で出力する（Python の道具が使う）。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = readFileSync(new URL("../words.js", import.meta.url), "utf8");
export const { STAGES, PHRASES, VERBS, WORDS } = new Function(src + "\nreturn { STAGES, PHRASES, VERBS, WORDS };")();

// この単語帳に必要な音声と、読み上げる文。p=フレーズ、w=見出し語、x=例文。動詞は例文が主役なので p は使わない。
export function audioTexts() {
  const out = {};
  for (const w of WORDS) {
    const n = w.id.slice(1);
    if (!w.who) out["p" + n] = w.ph.replaceAll("*", "");
    out["w" + n] = w.es;
    out["x" + n] = w.ex;
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify({ stages: STAGES, words: WORDS, audio: audioTexts() }));
