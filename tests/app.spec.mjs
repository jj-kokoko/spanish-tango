import { test, expect } from "@playwright/test";

// 保存キーは localStorage の tango-rec。画面を開く前に記録を入れておく。
const seed = (page, rec = {}, extra = {}) => page.addInitScript(([r, x]) => {
  if (sessionStorage.seeded) return;
  sessionStorage.seeded = 1;
  localStorage.setItem("tango-rec", JSON.stringify(r));
  localStorage.setItem("tango-tip", "1");
  for (const k in x) localStorage.setItem("tango-" + k, JSON.stringify(x[k]));
}, [rec, extra]);
const rec = (page, id) => page.evaluate(i => JSON.parse(localStorage.getItem("tango-rec"))[i], id);
const edge = (page, id, side) => page.locator(`[data-e="${id}:${side}"]`);

test.beforeEach(async ({ page }) => {
  page.errors = [];
  page.on("pageerror", e => page.errors.push(String(e)));
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
});
test.afterEach(async ({ page }) => expect(page.errors).toEqual([]));

test("端を1回タップで＋1、続けて2回で−1、0より下にはならない", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  const left = edge(page, "w0002", "l");
  await left.tap(); await page.waitForTimeout(600);
  await left.tap(); await page.waitForTimeout(600);
  expect((await rec(page, "w0002")).t).toBe(2);
  // 素早い2回は、間隔がぶれないようにページの中で起こす
  const dbl = () => left.evaluate(b => { b.click(); b.click(); });
  await dbl(); await page.waitForTimeout(600);
  expect((await rec(page, "w0002")).t).toBe(1);
  await dbl(); await page.waitForTimeout(600);
  await dbl(); await page.waitForTimeout(600);
  expect((await rec(page, "w0002")).t).toBe(0);
  expect((await rec(page, "w0002")).r).toBe(0);
});

test("右端は意味の側だけに付き、開き直しても残る", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  await edge(page, "w0001", "r").tap(); await page.waitForTimeout(600);
  await page.reload();
  expect(await rec(page, "w0001")).toMatchObject({ t: 0, r: 1 });
  await expect(edge(page, "w0001", "r").locator("svg.t")).toBeVisible();
});

test("右の正の字がなかった頃の古い記録も読める", async ({ page }) => {
  await seed(page, { w0001: { t: 3, m: 2, n: "メモ", log: ["2026-12-20:0:spell"] } });
  await page.goto("./");
  await edge(page, "w0001", "l").tap(); await page.waitForTimeout(600);
  expect(await rec(page, "w0001")).toMatchObject({ t: 4, r: 0, m: 2, n: "メモ" });
});

test("🔈は音を鳴らすだけで、正の字は増えず単語も開かない", async ({ page }) => {
  await seed(page);
  await page.addInitScript(() => {
    window.played = [];
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { const p = play.call(this); p.then(() => played.push(this.playbackRate), e => played.push(e.name)); return p; };
  });
  await page.goto("./");
  const s = page.locator('[data-id="w0051"] .top > .sp');
  await s.scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
  await s.tap(); await expect.poll(() => page.evaluate(() => played)).toEqual([1]);
  await s.tap(); await expect.poll(() => page.evaluate(() => played)).toEqual([1, 0.65]);
  await expect(page.locator(".det:visible")).toHaveCount(0);
  expect((await rec(page, "w0051"))?.t ?? 0).toBe(0);
});

test("動詞は活用した文が主役で、シンプル表示でも原形が出る", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  await expect(page.locator('[data-id="w0001"] .x')).toContainText("Soy estudiante.");
  await expect(page.locator('[data-id="w0001"] .inf')).toBeVisible();
  await expect(page.locator('[data-id="w0001"] .inf')).toContainText("yo の形");
});

test("追加した動詞も活用文で学び、テストでは原形で答える", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  const row = page.locator('[data-id="w0614"]');
  await expect(row.locator(".a .k").first()).toHaveText("Meriendo");
  await expect(row.locator(".inf")).toContainText("merendar");
  await expect(row.locator(".inf")).toContainText("yo の形");
  await page.locator('nav [data-v="plan"]').tap();
  await page.selectOption("#stg", "613-615");
  await page.locator("#start").tap();
  for (const verb of ["firmar", "merendar", "esquiar"]) {
    await page.fill("#ans", verb);
    await page.locator("#fm .go").tap();
    await expect(page.locator(".ver")).toHaveText("正解");
    await page.locator("#g1").tap();
  }
  await expect(page.locator("#drill .big")).toHaveText("3 / 3");
});

test("追加語のテストで中南米の言い方とフレーズ中の長い形も正解になる", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  await page.locator('nav [data-v="plan"]').tap();
  for (const [no, answer] of [
    [620, "la goma de borrar"], [628, "la torta"], [635, "el campin"],
    [638, "el sello de correos"], [638, "la estampilla"], [647, "el estacionamiento"]
  ]) {
    await page.fill("#from", String(no));
    await page.fill("#to", String(no));
    await page.locator("#start").tap();
    await page.fill("#ans", answer);
    await page.locator("#fm .go").tap();
    await expect(page.locator(".ver")).toContainText("類義語なので意味は正解");
    await page.locator("#g1").tap();
    await page.locator("#fin").tap();
  }
});

test("シンプルとくわしくを切り替えられ、次に開いても残る", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  const sub = page.locator('[data-id="w0288"] .c [lang=es]'), btn = page.locator("[data-mode]").first();
  await expect(sub).toBeHidden();
  await btn.tap(); await expect(sub).toBeVisible();
  await page.reload(); await expect(btn).toHaveText("くわしく"); await expect(sub).toBeVisible();
});

test("索引・検索・絞り込みが使える", async ({ page }) => {
  await seed(page, { w0290: { t: 2 }, w0291: { r: 1 } });
  await page.goto("./");
  const open = () => page.locator("[data-ix]").first().tap();
  await open(); await page.locator('[data-j="8"]').tap();
  await expect(page.locator('[data-id="w0286"]')).toBeInViewport();
  await open(); await page.locator('[data-bf="left"]').tap();
  await expect(page.locator(".w")).toHaveCount(1);
  await page.locator("#flx").tap();
  await open(); await page.fill("#find", "perro");
  await expect(page.locator('[data-id="w0493"]')).toHaveCount(1);
});

test("前の日の間違いが「今日やる」に出る。当日の解き直しでは消えない", async ({ page }) => {
  const d = new Date(); d.setDate(d.getDate() - 1);
  const y = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  await seed(page, { w0052: { t: 1, log: [y + ":0:spell", y + ":1:"] }, w0053: { r: 1, rl: [y + ":0:hand"] }, w0054: { log: [y + ":1:"] } });
  await page.goto("./");
  await page.locator('nav [data-v="plan"]').tap();
  await expect(page.locator("#rn")).toHaveText("2");
});

test("テスト：全単語で、正しい答えが正解になる", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  await page.locator('nav [data-v="plan"]').tap();
  const total = await page.evaluate(() => WORDS.length);
  await page.fill("#from", "1"); await page.fill("#to", String(total)); await page.locator("#start").tap();
  const bad = await page.evaluate(() => WORDS.filter(w => {
    document.getElementById("ans").value = w.es; document.getElementById("fm").requestSubmit();
    const ok = document.querySelector(".ver").textContent.startsWith("正解"); document.getElementById("g1").click(); return !ok;
  }).map(w => w.es));
  expect(bad).toEqual([]);
});

test("テスト：間違いは左に1日1画まで", async ({ page }) => {
  await seed(page);
  await page.goto("./");
  await page.locator('nav [data-v="plan"]').tap();
  await page.fill("#from", "290"); await page.fill("#to", "290"); await page.locator("#start").tap();
  await page.fill("#ans", "la cervesa"); await page.locator("#fm .go").tap();
  await expect(page.locator(".ver")).toHaveText("惜しい。綴りが違う");
  await page.locator("#g0").tap(); await page.locator("#again").tap();
  await page.locator("#fm .go").tap(); await page.locator("#g0").tap();
  expect(await rec(page, "w0290")).toMatchObject({ t: 1, r: 0 });
});

test("記録をコピーした文字を読み込むと、多いほうの正の字が残る", async ({ page }) => {
  await seed(page, { w0288: { t: 2, r: 3, m: 0, n: "", log: [], rl: [] } });
  await page.goto("./");
  await page.locator('nav [data-v="data"]').tap();
  await page.fill("#mvt", "こわれた文字"); await page.locator("#mvi").tap();
  await expect(page.locator("#mvm")).toContainText("読めません");
  await page.fill("#mvt", 'TANGO1{"w0288":{"t":5,"r":1,"m":1,"n":"<b>x</b>","log":[],"rl":[]},"zzz":{"t":9}}');
  await page.locator("#mvi").tap();
  await expect(page.locator("#mvm")).toHaveText("1語の記録を読み込みました。");
  expect(await rec(page, "w0288")).toMatchObject({ t: 5, r: 3, m: 1, n: "<b>x</b>" });
});

for (const colorScheme of ["light", "dark"]) for (const width of [360, 430]) test(`横にはみ出さない（${colorScheme} ${width}px）`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 }); await page.emulateMedia({ colorScheme });
  await seed(page, { w0001: { t: 17, r: 8 } }); await page.goto("./");
  for (const v of ["book", "plan", "data"]) {
    await page.locator(`nav [data-v="${v}"]`).tap();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("一度開けば、電波がなくても表示と音声が動く", async ({ page, context }) => {
  await seed(page);
  await page.goto("./");
  // caches.open は無ければ作ってしまうので、名前を確かめてから開く
  const saved = () => page.evaluate(async () => {
    const name = (await caches.keys()).find(k => k === "tango-audio");
    return name ? (await (await caches.open(name)).keys()).filter(r => /audio\d+\.json$/.test(new URL(r.url).pathname)).length : 0;
  });
  await expect.poll(saved, { timeout: 20000 }).toBe(await page.evaluate(() => Math.ceil(WORDS.length / 25)));
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".w")).toHaveCount(await page.evaluate(() => WORDS.length));
  expect(await page.evaluate(() => fetch("audio23.json").then(r => r.ok))).toBe(true);
  await page.locator("[data-ix]").first().tap();
  await page.fill("#ixno", "655");
  await page.locator("#ixf button").tap();
  await expect(page.locator('[data-id="w0655"] .det')).toContainText("la religión");
  const clips = await page.evaluate(async () => {
    const [pack] = await (await fetch("audio26.json")).json();
    return ["p0655", "w0655", "x0655"].map(key => atob(pack[key]).length);
  });
  for (const size of clips) expect(size).toBeGreaterThan(1000);
});
