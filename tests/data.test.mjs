import { createHash } from "node:crypto";
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { STAGES, PHRASES, VERBS, WORDS, audioTexts } from "../tools/words.mjs";

const root = new URL("../", import.meta.url), read = f => readFileSync(new URL(f, root), "utf8");
const frozen = JSON.parse(read("tests/frozen-ids.json"));

test("公開済みの番号と見出し語が動いていない（動くと利用者の正の字が別の単語に付く）", () => {
  frozen.forEach((es, i) => assert.equal(WORDS[i]?.es, es, `No.${i + 1}`));
});

test("番号・ID・ステージに抜けや重なりがない", () => {
  WORDS.forEach((w, i) => { assert.equal(w.no, i + 1); assert.equal(w.id, "w" + String(i + 1).padStart(4, "0")); });
  let next = 1;
  for (const s of STAGES) { assert.equal(s.from, next, s.name); assert.ok(s.to >= s.from); next = s.to + 1; }
  assert.equal(next - 1, WORDS.length);
  assert.equal(PHRASES.length, WORDS.length);
  assert.equal(new Set(WORDS.map(w => w.es)).size, WORDS.length, "見出し語の重複");
});

test("必須項目がそろい、強調の * が1組ずつある", () => {
  for (const w of WORDS) {
    for (const k of ["es", "en", "ja", "ex", "exja", "ph", "pj", "pos"]) assert.ok(w[k]?.trim(), `No.${w.no} ${k}`);
    for (const k of ["ph", "pj"]) assert.match(w[k], /^[^*]*\*[^*]+\*[^*]*$/, `No.${w.no} ${k}`);
    for (const k of ["syn", "ant", "fam"]) assert.equal(typeof w[k], "string", `No.${w.no} ${k}`);
    assert.doesNotMatch(w.ex, /\*/);
  }
});

test("例文の記号が正しい", () => {
  for (const { no, ex } of WORDS) {
    assert.match(ex, /^[A-ZÁÉÍÓÚÑ¿¡].*[.?!]$/, `No.${no} ${ex}`);
    assert.equal(ex.includes("?"), ex.includes("¿"), `No.${no} ${ex}`);
    assert.equal(ex.includes("!"), ex.includes("¡"), `No.${no} ${ex}`);
  }
});

test("動詞のステージは全部、活用した文と主語を持つ", () => {
  const who = new Set(["yo", "tú", "usted", "él / ella", "nosotros", "ellos"]);
  for (const w of WORDS) {
    const verb = w.pos.startsWith("動詞");
    assert.equal(!!w.who, verb, `No.${w.no} ${w.es}`);
    if (!verb) continue;
    assert.ok(who.has(w.who), `No.${w.no} ${w.who}`);
    assert.equal(w.ex, w.ph.replaceAll("*", ""));
    assert.notEqual(w.ph.match(/\*(.+)\*/)[1].toLowerCase(), w.es, `No.${w.no} が原形のまま`);
  }
  assert.equal(Object.keys(VERBS).length, WORDS.filter(w => w.who).length);
});

test("必要な音声が全部あり、今の文と同じ内容を読んでいる", () => {
  const texts = JSON.parse(read("tools/audio/texts.json")), need = audioTexts(), packs = {};
  for (const [k, t] of Object.entries(need)) {
    assert.equal(texts[k], t, `${k}: 文を変えたら音声も作り直す（docs/data-and-audio.md）`);
    const c = Math.floor((Number(k.slice(1)) - 1) / 25);
    packs[c] ??= JSON.parse(read(`audio${c}.json`))[0];
    assert.ok(packs[c][k]?.length > 1000, `${k} の音声がない`);
  }
});

test("オフライン用の一覧に、配信するファイルが全部入っている", () => {
  const sw = read("sw.js"), core = JSON.parse(sw.match(/const CORE = (\[.*?\]);/s)[1]), hashes = JSON.parse(sw.match(/const AUDIO_HASHES = (\[.*?\]);/s)[1]);
  for (const f of core) if (f !== "./") assert.ok(existsSync(new URL(f, root)), f);
  assert.equal(hashes.length, Math.ceil(WORDS.length / 25), "音声ファイルの数");
  hashes.forEach((hash, i) => {
    const file = `audio${i}.json`;
    assert.equal(hash, createHash("sha256").update(readFileSync(new URL(file, root))).digest("hex"),
      `${file}: node tools/update-audio-hashes.mjs を実行してください`);
  });
  for (const [, f] of read("index.html").matchAll(/<(?:script|link)[^>]+(?:src|href)="([^":]+)"/g)) assert.ok(core.includes(f), `${f} が CORE にない`);
});
