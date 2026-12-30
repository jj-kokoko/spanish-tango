import { test as base, expect } from "@playwright/test";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// 同じURLで配信内容を切り替え、サービスワーカーから届いた通信だけを数える。
const read = name => readFileSync(new URL("../" + name, import.meta.url));
const source = read("sw.js").toString();
const hashes = JSON.parse(source.match(/const AUDIO_HASHES = (\[.*?\]);/s)[1]);
const files = hashes.map((_, i) => `audio${i}.json`);

const test = base.extend({
  site: async ({ page }, use) => {
    const site = { sw: source, requests: [], failures: new Set(), changed: {}, hold: new Map() };
    const server = createServer(async (req, res) => {
      const name = new URL(req.url, "http://localhost").pathname.split("/").pop() || "index.html";
      res.setHeader("Cache-Control", "no-store");
      if (name.endsWith(".js")) res.setHeader("Content-Type", "application/javascript");
      if (name.endsWith(".html")) res.setHeader("Content-Type", "text/html; charset=utf-8");
      if (name === "start.html") return res.end("<title>start</title>");
      if (name === "sw.js") return res.end(site.sw);
      if (files.includes(name)) site.requests.push(name);
      if (site.failures.has(name)) return res.writeHead(503).end();
      if (site.hold.has(name)) await site.hold.get(name);
      try { res.end(site.changed[name] ?? read(name)); }
      catch { res.writeHead(404).end(); }
    });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    site.stop = () => {
      server.close();
      server.closeAllConnections();
    };
    try {
      await page.goto(`http://127.0.0.1:${server.address().port}/book/start.html`);
      await use(site);
    } finally {
      if (server.listening) site.stop();
    }
  }
});

async function update(page, waitForActivation = true) {
  await page.evaluate(async wait => {
    const sw = navigator.serviceWorker;
    const changed = new Promise(resolve => sw.addEventListener("controllerchange", () => resolve(), { once: true }));
    const reg = await sw.getRegistration();
    if (reg) await reg.update();
    else await sw.register("sw.js");
    await changed;
    if (!wait) return;
    const worker = sw.controller;
    if (worker.state !== "activated") await new Promise(resolve =>
      worker.addEventListener("statechange", () => { if (worker.state === "activated") resolve(); }));
  }, waitForActivation);
}

async function seedOldCache(page, site) {
  await page.evaluate(async names => {
    await (await caches.open("tango-2026-12-23")).addAll(names);
  }, files);
  site.requests.length = 0;
}

async function waitForAudio(page, count = files.length) {
  await expect.poll(() => page.evaluate(async () =>
    (await (await caches.open("tango-audio")).keys()).length), { timeout: 15000 }).toBe(count);
}

function changeOneFile(site) {
  const body = site.changed[files[1]] = '[{"new":true}]';
  site.sw = source.replace(hashes[1], createHash("sha256").update(body).digest("hex"))
    .replace(/const VERSION = ".*?"/, 'const VERSION = "tango-2099-01-02"');
  return body;
}

// Chromium のテスト用プロファイルだけで、このサイトの空き容量を制限する。
async function limitFreeSpace(page, bytes) {
  const cdp = await page.context().newCDPSession(page);
  const origin = new URL(page.url()).origin;
  const { usage } = await cdp.send("Storage.getUsageAndQuota", { origin });
  await cdp.send("Storage.overrideQuotaForOrigin", { origin, quotaSize: usage + bytes });
}

test("旧版から引き継ぎ、画面だけの更新は音声通信0回、更新直後もオフラインで開ける", async ({ page, context, browserName, site }) => {
  await seedOldCache(page, site);
  await update(page);
  expect(await page.evaluate(() => caches.has("tango-2026-12-23"))).toBe(false);
  await waitForAudio(page);
  expect(site.requests).toEqual([]);
  site.sw = source.replace(/const VERSION = ".*?"/, 'const VERSION = "tango-2099-01-01"');
  site.changed["index.html"] = read("index.html") + '<div id="updated"></div>';
  await update(page);
  // WebKit の setOffline はキャッシュからの画面遷移も止めるため、配信元を停止して確認する。
  site.stop();
  if (browserName !== "webkit") await context.setOffline(true);
  const res = await page.goto(new URL("index.html", page.url()).href);
  expect(res.fromServiceWorker()).toBe(true);
  await expect(page.locator("#updated")).toHaveCount(1);
  await expect(page.locator(".w")).toHaveCount(await page.evaluate(() => WORDS.length));
  expect(await page.evaluate(async names => {
    for (const name of names) await (await fetch(name)).json();
    return names.length;
  }, files)).toBe(files.length);
  expect(site.requests).toEqual([]);
});

test("600語を保存済みなら、601番からの音声だけを追加で取得する", async ({ page, site }) => {
  const oldCount = 600 / 25;
  site.sw = source.replace(/const AUDIO_HASHES = \[.*?\];/s,
    `const AUDIO_HASHES = ${JSON.stringify(hashes.slice(0, oldCount))};`)
    .replace(/const VERSION = ".*?"/, 'const VERSION = "tango-2026-12-30"');
  await update(page);
  await waitForAudio(page, oldCount);
  site.requests.length = 0;
  site.sw = source;
  await update(page);
  await waitForAudio(page);
  expect(site.requests).toEqual(files.slice(oldCount));
});

test("1ファイルだけ変えたら1回だけ取り直し、新しい内容を返す", async ({ page, site }) => {
  await update(page);
  await waitForAudio(page);
  site.requests.length = 0;
  const body = changeOneFile(site);
  await update(page);
  await waitForAudio(page);
  expect(await page.evaluate(name => fetch(name).then(r => r.text()), files[1])).toBe(body);
  expect(site.requests).toEqual([files[1]]);
});

test("通信が途中で切れたら、次の先読みで残りだけ保存する", async ({ page, site }) => {
  const missing = files.slice(3, 6);
  site.failures = new Set(missing);
  await update(page);
  // 失敗した3件の後も最後のファイルまで保存されたことを確かめてから再開する。
  await waitForAudio(page, files.length - missing.length);
  expect(site.requests).toEqual(files);
  site.requests.length = 0;
  site.failures.clear();
  await page.evaluate(() => navigator.serviceWorker.controller.postMessage("fill"));
  await waitForAudio(page);
  expect(site.requests).toEqual(missing);
});

test("変更した音声の応答を待たずに、新しい画面を開ける", async ({ page, context, site }) => {
  await update(page);
  await waitForAudio(page);
  site.requests.length = 0;
  changeOneFile(site);
  site.changed["index.html"] = "<title>更新済み</title>";
  let release;
  site.hold.set(files[1], new Promise(resolve => { release = resolve; }));
  try {
    await update(page, false);
    await expect.poll(() => site.requests).toEqual([files[1]]);
    const tab = await context.newPage();
    const res = await tab.goto(new URL("index.html", page.url()).href, { timeout: 5000 });
    expect(res.fromServiceWorker()).toBe(true);
    await expect(tab).toHaveTitle("更新済み");
  } finally {
    release();
  }
  await waitForAudio(page);
  expect(site.requests).toEqual([files[1]]);
});

test("空き容量が4MiBでも、旧版の音声を取り直さずに移せる", async ({ page, site }) => {
  await seedOldCache(page, site);
  await limitFreeSpace(page, 4 * 1024 ** 2);
  await update(page);
  await waitForAudio(page);
  expect(await page.evaluate(() => caches.has("tango-2026-12-23"))).toBe(false);
  expect(site.requests).toEqual([]);
});

test("1件も移せないときも、オフラインで旧版の音声を読める", async ({ page, context, site }) => {
  await seedOldCache(page, site);
  await limitFreeSpace(page, 512 * 1024);
  await update(page);
  await context.setOffline(true);
  expect(await page.evaluate(() => caches.has("tango-2026-12-23"))).toBe(true);
  const body = await page.evaluate(name => fetch(name).then(r => r.text()), files[0]);
  expect(createHash("sha256").update(body).digest("hex")).toBe(hashes[0]);
  expect(site.requests).toEqual([]);
});

test("空き容量が足りず保存できなくても、取得できた音声は返す", async ({ page, site }) => {
  await update(page);
  await waitForAudio(page);
  site.requests.length = 0;
  await page.evaluate(async name => (await caches.open("tango-audio")).delete(name, { ignoreSearch: true }), files[1]);
  await limitFreeSpace(page, 64 * 1024);
  const body = await page.evaluate(name => fetch(name).then(r => r.text()), files[1]);
  expect(createHash("sha256").update(body).digest("hex")).toBe(hashes[1]);
  expect(site.requests).toEqual([files[1]]);
  expect(await page.evaluate(async () => (await (await caches.open("tango-audio")).keys()).length)).toBe(files.length - 1);
});
