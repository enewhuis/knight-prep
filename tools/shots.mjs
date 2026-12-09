import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:8765/";
const OUT = process.argv[3] || "/workspace/koc-app-shots";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "light" });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
const go = async (h) => { await page.evaluate((h) => (location.hash = h), h); await page.waitForTimeout(350); };
await page.goto(BASE + "#today"); await page.waitForTimeout(800);
await page.screenshot({ path: OUT + "/01-today.png" });
await go("#lesson/1/0"); await page.screenshot({ path: OUT + "/02-lesson-intro.png" });
await page.click("text=Next"); await page.waitForTimeout(300); await page.screenshot({ path: OUT + "/03-lesson-reading.png" });
await go("#lesson/1/5"); await page.fill("textarea[data-note=why]", "To grow in faith and serve my parish with other Catholic men.");
await page.screenshot({ path: OUT + "/04-lesson-practice.png" });
await go("#quiz/1"); await page.screenshot({ path: OUT + "/05-quiz-question.png" });
await page.click(".opt >> nth=1"); await page.waitForTimeout(300); await page.screenshot({ path: OUT + "/06-quiz-feedback.png" });
for (let i = 0; i < 5; i++) { const nb = page.locator("[data-act=qnext]"); if (await nb.count()) { await nb.click(); await page.waitForTimeout(150); } const o = page.locator(".opt:not([disabled])"); if (await o.count()) { await o.first().click(); await page.waitForTimeout(150); } }
const nb = page.locator("[data-act=qnext]"); if (await nb.count()) await nb.click();
await page.waitForTimeout(300); await page.screenshot({ path: OUT + "/07-quiz-result.png", fullPage: false });
await go("#night"); await page.fill("input[data-note=n_time]", "Arrive 6:15 PM, start 7:00 PM"); await page.screenshot({ path: OUT + "/08-night-of.png" });
await go("#mock"); await page.click("text=Next stage"); await page.waitForTimeout(250); await page.screenshot({ path: OUT + "/09-mock.png" });
await go("#plan"); await page.screenshot({ path: OUT + "/10-plan.png" });
await go("#more"); await page.screenshot({ path: OUT + "/11-more.png" });
await go("#more/calendar"); await page.screenshot({ path: OUT + "/12-calendar.png" });
// persistence check
await page.reload(); await page.waitForTimeout(700);
const persisted = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("koc-prep-app-v1")); return { why: s.notes.why, time: s.notes.n_time, score: s.scores["1:1"], cycle: s.cycle }; });
await go("#today"); await page.screenshot({ path: OUT + "/13-today-after-progress.png" });
const sw = await page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return !!(r && (r.active || r.installing || r.waiting)); });
// dark
const dctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "dark" });
const dp = await dctx.newPage(); await dp.goto(BASE + "#today"); await dp.waitForTimeout(700); await dp.screenshot({ path: OUT + "/14-today-dark.png" });
await dp.evaluate(() => (location.hash = "#quiz/3")); await dp.waitForTimeout(300); await dp.click(".opt >> nth=0"); await dp.waitForTimeout(300); await dp.screenshot({ path: OUT + "/15-quiz-dark.png" });
// desktop
const wctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const wp = await wctx.newPage(); await wp.goto(BASE + "#today"); await wp.waitForTimeout(600); await wp.screenshot({ path: OUT + "/16-desktop.png" });
console.log(JSON.stringify({ persisted, serviceWorker: sw, errors }, null, 1));
await browser.close();
