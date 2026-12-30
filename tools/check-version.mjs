// 配信するファイルを変えたのに sw.js の VERSION を変え忘れていないかを調べる。
// 使い方: node tools/check-version.mjs [比べる相手]（省略時は origin/main）
import { execFileSync } from "node:child_process";

let base = process.argv[2] || "origin/main";
const git = (...a) => execFileSync("git", a, { encoding: "utf8" });
try { git("rev-parse", "--verify", base); } catch { console.log(`${base} が見つからないので、比較を飛ばします。`); process.exit(0); }
base = git("merge-base", base, "HEAD").trim();
const changed = git("diff", "--name-only", base).split("\n").filter(f => /^(index\.html|words\.js|sw\.js|manifest\.webmanifest|icon-\d+\.png|audio\d+\.json|[^/]+\.(css|js))$/.test(f));
if (!changed.length) { console.log("配信するファイルに変更はありません。"); process.exit(0); }
const ver = s => s.match(/const VERSION = "(.+?)"/)?.[1];
const { readFileSync } = await import("node:fs");
const now = ver(readFileSync(new URL("../sw.js", import.meta.url), "utf8")), old = ver(git("show", `${base}:sw.js`));
if (now === old) {
  console.error(`配信するファイルが変わっていますが、sw.js の VERSION が ${old} のままです。変えないと、インストール済みの端末に届きません。\n変わったファイル: ${changed.join(", ")}`);
  process.exit(1);
}
console.log(`OK: VERSION ${old} → ${now}`);
