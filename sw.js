// 中身を更新したら VERSION を変える（変えると、各端末が新しいファイルを取り直す）
const VERSION = "tango-2026-12-23";
const CORE = ["./", "index.html", "words.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
const AUDIO = Array.from({ length: 24 }, (_, i) => `audio${i}.json`);

self.addEventListener("install", e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())
));

// 古い版を消し、音声を1つずつ端末に保存していく（途中で切れても、次に開いたとき足りない分だけ取る）
async function fill() {
  const c = await caches.open(VERSION);
  for (const u of AUDIO) if (!(await c.match(u))) await c.add(new Request(u, { cache: "reload" })).catch(() => {});
}
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tango-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener("message", e => { if (e.data === "fill") e.waitUntil(fill()); });

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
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
