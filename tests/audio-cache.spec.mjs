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
    const site = { sw: source, requests: [], failures: new Set(), changed: {} };
    const server = createServer((req, res) => {
      const name = new URL(req.url, "http://localhost").pathname.split("/").pop() || "index.html";
      res.setHeader("Cache-Control", "no-store");
      if (name.endsWith(".js")) res.setHeader("Content-Type", "application/javascript");
      if (name.endsWith(".html")) res.setHeader("Content-Type", "text/html");
      if (name === "start.html") return res.end("<title>start</title>");
      if (name === "sw.js") return res.end(site.sw);
      if (files.includes(name)) site.requests.push(name);
      if (site.failures.has(name)) return res.writeHead(503).end();
      try { res.end(site.changed[name] ?? read(name)); }
      catch { res.writeHead(404).end(); }
    });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    try {
      await page.goto(`http://127.0.0.1:${server.address().port}/book/start.html`);
      await use(site);
    } finally {
      server.close();
    }
  }
});

async function update(page) {
  await page.evaluate(async () => {
    const sw = navigator.serviceWorker;
    const changed = new Promise(resolve => sw.addEventListener("controllerchange", () => resolve(), { once: true }));
    const reg = await sw.getRegistration();
    if (reg) await reg.update();
    else await sw.register("sw.js");
    await changed;
    const worker = sw.controller;
    if (worker.state !== "activated") await new Promise(resolve =>
      worker.addEventListener("statechange", () => { if (worker.state === "activated") resolve(); }));
  });
}

test("旧版から引き継ぎ、画面だけの更新は音声通信0回、更新直後もオフラインで開ける", async ({ page, context, site }) => {
  await page.evaluate(async names => {
    await (await caches.open("tango-2026-12-23")).addAll(names);
  }, files);
  site.requests.length = 0;
  await update(page);
  expect(await page.evaluate(() => caches.has("tango-2026-12-23"))).toBe(false);
  expect(site.requests).toEqual([]);
  site.sw = source.replace(/const VERSION = ".*?"/, 'const VERSION = "tango-2099-01-01"');
  site.changed["index.html"] = read("index.html") + '<div id="updated"></div>';
  await update(page);
  await context.setOffline(true);
  await page.goto(new URL("index.html", page.url()).href);
  await expect(page.locator("#updated")).toHaveCount(1);
  await expect(page.locator(".w")).toHaveCount(await page.evaluate(() => WORDS.length));
  expect(await page.evaluate(async names => {
    for (const name of names) await (await fetch(name)).json();
    return names.length;
  }, files)).toBe(files.length);
  expect(site.requests).toEqual([]);
});

test("1ファイルだけ変えたら1回だけ取り直し、新しい内容を返す", async ({ page, site }) => {
  await update(page);
  site.requests.length = 0;
  const body = site.changed[files[1]] = '[{"new":true}]';
  site.sw = source.replace(hashes[1], createHash("sha256").update(body).digest("hex"))
    .replace(/const VERSION = ".*?"/, 'const VERSION = "tango-2099-01-02"');
  await update(page);
  expect(await page.evaluate(name => fetch(name).then(r => r.text()), files[1])).toBe(body);
  expect(site.requests).toEqual([files[1]]);
});

test("通信が途中で切れたら、次の先読みで残りだけ保存する", async ({ page, site }) => {
  const missing = files.slice(-3);
  site.failures = new Set(missing);
  await update(page);
  expect(site.requests).toEqual(files);
  site.requests.length = 0;
  site.failures.clear();
  await page.evaluate(() => navigator.serviceWorker.controller.postMessage("fill"));
  await expect.poll(() => page.evaluate(async () =>
    (await (await caches.open("tango-audio")).keys()).length)).toBe(files.length);
  expect(site.requests).toEqual(missing);
});
