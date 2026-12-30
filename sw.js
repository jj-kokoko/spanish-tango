// 中身を更新したら VERSION を変える（音声を変えたら node tools/update-audio-hashes.mjs も実行）
const VERSION = "tango-2026-12-30";
const CORE = ["./", "index.html", "words.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
const AUDIO_CACHE = "tango-audio";
const AUDIO_HASHES = [
  "d60bc0c37d1ed3405d938591a66fdbede157d1b98274a9e3499c89f4b160455c",
  "2ddba02767d752ccb69a7c2c19d3a878275af49df41223a7225c4b2ad65c8189",
  "5135f615258b88c4ad6fe123422c71d207a9ca54f2cfe6b87997f4b09ac14de5",
  "947ddc304d98181cbf3a8a7db9daaececc39dd5d30faea091c32707349d7c8a3",
  "ca5b81eb8fd2056ec61d535b0348c7b88495d93af71e3d419894970a629f1934",
  "92ad37fe4e4b5f7bded27cad543db6ecfb3dd4d33dc308fd79c313fae848b344",
  "6455e79040ce51ac7038c198de8c93be5f590c484b65885310de0f82884f4c3b",
  "ea8e916843d07bcbf60a38d4519524d90a1a420d7fd93427fdad78b2a11760da",
  "746cf0ad6be203a19076ea820b2caf84030c574c065f153a719d2edefc648622",
  "89948646024b2d44d88bd8deabab74e868fc259a2bd63985c309b92e0dea1555",
  "3c88cc7b7e6c2d8e38c18f798f6197d997b15c5d6c87fd1d96cf9ed67d096123",
  "8d20358b88876da977e38c324661dfededddae9f235d33e0df5a44e88dc65eaa",
  "97f03d2ad8176b5a1392cd011e848264144c72f6f0923b19427e9a99ef34d5fa",
  "9a7274574297fda64d8f86315665a54905e9a824326f5965c8985965c54a144c",
  "555144779332aae4860e45172e565a36b8b1f1651272e63636f83d6210c998c4",
  "c9e96d92b0a46e3f388bae0fd21ea50d6be7d8485acc2adfebccb5100ce62856",
  "57d7c6cc0c2514faebf9a7f78a35e86fbbafed616fcd43c778018d4b4e6dea6c",
  "9484a1c08a235c5d7cefda70a2dfcf939d3b9415eddcf0a03889616e0577fc73",
  "c2e62dd2f587557832c909b6bba9e0688cafcbf12602e9955a238d329c7de067",
  "0b096b6ea124a12104c6f01a8d119bef7699ebc270e5fa6fe6ce4ec8bd9d89fd",
  "bdd5ad0e3dc50f267f1fe2b0979a033fb285125776ea8899d96c72d0fc2cd3aa",
  "526768462afdb1065ebac564479a0bb4f7ea288d3226415db1b9e643a8d9dd5b",
  "bdc672382242bb2a0df38884327d60cf668ee655e44061dfb8fd3765d4e45f27",
  "6b6804e3b2981f9cacc351019ee21e2fdce9a0f40deca840a378e42fbf91fc22"
];
const audioFiles = new Map(AUDIO_HASHES.map((hash, i) => [
  new URL(`audio${i}.json`, self.registration.scope).href, hash
]));

async function digest(response) {
  const bytes = await crypto.subtle.digest("SHA-256", await response.arrayBuffer());
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}

// 旧版の画面キャッシュを消す前に、内容が一致する音声だけを引き継ぐ。
async function install() {
  const core = await caches.open(VERSION);
  await core.addAll(CORE.map(u => new Request(u, { cache: "reload" })));
  const audio = await caches.open(AUDIO_CACHE);
  for (const name of await caches.keys()) {
    if (!/^tango-\d{4}-/.test(name) || name === VERSION) continue;
    const old = await caches.open(name);
    for (const [url, hash] of audioFiles) {
      const key = url + "?v=" + hash;
      if (await audio.match(key)) continue;
      const res = await old.match(url, { ignoreSearch: true });
      if (res && await digest(res.clone()) === hash) await audio.put(key, res);
    }
  }
  await self.skipWaiting();
}
self.addEventListener("install", e => e.waitUntil(install()));

// 先読みと再生が重なっても、同じファイルの通信は1回にする。
const pending = new Map();
async function loadAudio(url, hash) {
  const cache = await caches.open(AUDIO_CACHE);
  const key = url + "?v=" + hash;
  const hit = await cache.match(key);
  if (hit) return hit;
  const res = await fetch(url, { cache: "reload" });
  if (!res.ok || await digest(res.clone()) !== hash) throw new Error(url);
  await cache.put(key, res.clone());
  return res;
}
function audioResponse(url, hash) {
  if (!pending.has(url)) {
    pending.set(url, loadAudio(url, hash).finally(() => pending.delete(url)));
  }
  return pending.get(url).then(res => res.clone());
}

async function fill() {
  for (const [url, hash] of audioFiles) {
    try { await audioResponse(url, hash); }
    catch { /* 通信が切れたら、次に開いたときに再試行する */ }
  }
}
async function activate() {
  await self.clients.claim();
  for (const name of await caches.keys()) {
    if (/^tango-\d{4}-/.test(name) && name !== VERSION) await caches.delete(name);
  }
  const audio = await caches.open(AUDIO_CACHE);
  for (const req of await audio.keys()) {
    const url = new URL(req.url);
    const hash = url.searchParams.get("v");
    url.search = "";
    if (audioFiles.get(url.href) !== hash) await audio.delete(req);
  }
  await fill();
}
self.addEventListener("activate", e => e.waitUntil(activate()));

self.addEventListener("message", e => { if (e.data === "fill") e.waitUntil(fill()); });

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  u.search = "";
  const hash = audioFiles.get(u.href);
  if (hash) {
    e.respondWith(audioResponse(u.href, hash));
    return;
  }
  const font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(r);
      if (res.ok || res.type === "opaque") c.put(r, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      if (r.mode === "navigate") return (await c.match("index.html")) || Response.error();
      throw err;
    }
  }));
});
