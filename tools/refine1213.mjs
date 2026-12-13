
import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:8765/";
const OUT = "/workspace/koc-refine-1213";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const errors = [];
const mk = async (iso, seed, dark) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: dark ? "dark" : "light", timezoneId: "America/Chicago", serviceWorkers: "block" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(iso + ": " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(iso + ": " + m.text()); });
  await page.clock.install({ time: new Date(iso + "T09:00:00-06:00") });
  if (seed) await page.addInitScript((s) => { if (!localStorage.getItem("koc-prep-app-v1")) localStorage.setItem("koc-prep-app-v1", s); }, JSON.stringify(seed));
  await page.goto(BASE + "#today"); await page.waitForTimeout(700);
  return { ctx, page };
};
const info = (page) => page.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, primary: [...document.querySelectorAll("#view .btn.primary")].map((b) => b.textContent + " -> " + (b.getAttribute("href") || "button")), cards: [...document.querySelectorAll("#view .card")].map((c) => c.textContent.trim().replace(/\s+/g, " ").slice(0, 110)), cycle: JSON.parse(localStorage.getItem("koc-prep-app-v1") || "{}").cycle }));
const out = {};
// Seed: existing progress as of the old app (cycle 2, some checks, notes, scores, old misses)
const seed = { v: 1, cycle: 2, checks: { "2:1:0": true, "2:1:1": true, "2:1:2": true }, answers: {}, retakes: {}, scores: { "2:1": { r: 4, t: 5 } }, notes: { why: "Existing note", n_time: "Arrive 6:15 PM", n_prop: "Proposer name" }, asked: {}, qpos: {}, lessonStep: { "2:2": 2 }, mockStep: 0, theme: "system", startedAt: 1 };
for (const [dt, iso] of [[3, "2026-12-12"], [2, "2026-12-13"], [1, "2026-12-14"], [0, "2026-12-15"], [-1, "2026-12-16"]]) {
  const { ctx, page } = await mk(iso, seed);
  out["dt" + dt] = await info(page);
  await page.screenshot({ path: OUT + "/today-dt" + dt + ".png", fullPage: true });
  await ctx.close();
}
// dt 2 with all night fields filled -> missing card hidden
const full = { ...seed, notes: { ...seed.notes, n_place: "Hall", n_other: "Dues" } };
{ const { ctx, page } = await mk("2026-12-13", full); out.dt2_allFilled = await info(page); await page.screenshot({ path: OUT + "/today-dt2-all-filled.png", fullPage: true }); await ctx.close(); }
// dt 2 cycle complete -> secondary shows Start cycle
const doneAll = { ...seed }; for (let n = 1; n <= 7; n++) for (let i = 0; i < 6; i++) doneAll.checks["2:" + n + ":" + i] = true;
{ const { ctx, page } = await mk("2026-12-13", doneAll); out.dt2_cycleComplete = await info(page); await page.screenshot({ path: OUT + "/today-dt2-cycle-complete.png", fullPage: true }); await ctx.close(); }
// fresh install, no seed, dt 2
{ const { ctx, page } = await mk("2026-12-13", null); out.dt2_fresh = await info(page); await page.screenshot({ path: OUT + "/today-dt2-fresh.png", fullPage: true }); await ctx.close(); }
// dark dt 1 and dt -1
{ const { ctx, page } = await mk("2026-12-14", seed, true); await page.screenshot({ path: OUT + "/today-dt1-dark.png", fullPage: true }); await ctx.close(); }
// debrief persistence + export/import + progress still loads
{ const { ctx, page } = await mk("2026-12-16", seed);
  await page.fill("textarea[data-note=debrief]", "Matched: rosary and pin. Surprised by family applause. About 30 minutes.");
  await page.waitForTimeout(500);
  await page.reload(); await page.waitForTimeout(600);
  const s = await page.evaluate(() => JSON.parse(localStorage.getItem("koc-prep-app-v1")));
  out.after = { debrief: s.notes.debrief, why: s.notes.why, n_time: s.notes.n_time, n_prop: s.notes.n_prop, cycle: s.cycle, score: s.scores["2:1"], checks: s.checks, lessonStep: s.lessonStep, debriefShown: await page.inputValue("textarea[data-note=debrief]") };
  await page.screenshot({ path: OUT + "/today-dt-1-debrief-filled.png", fullPage: true });
  // export via clipboard
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.evaluate(() => (location.hash = "#more/progress")); await page.waitForTimeout(300);
  await page.click("[data-act=export]"); await page.waitForTimeout(400);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  out.exportHasDebrief = JSON.parse(clip).notes.debrief;
  // import into fresh context
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, timezoneId: "America/Chicago", serviceWorkers: "block" });
  const p2 = await c2.newPage(); await p2.clock.install({ time: new Date("2026-12-16T09:00:00-06:00") });
  await p2.goto(BASE + "#more/progress"); await p2.waitForTimeout(500);
  await p2.click("[data-act=import]"); await p2.fill("#imp", clip); await p2.click("[data-act=import-yes]"); await p2.waitForTimeout(300);
  await p2.evaluate(() => (location.hash = "#today")); await p2.waitForTimeout(400);
  out.importRestoredDebrief = await p2.inputValue("textarea[data-note=debrief]");
  await c2.close();
  // lessons reachable: Plan tab after ceremony
  await page.evaluate(() => (location.hash = "#plan")); await page.waitForTimeout(300);
  out.planLinks = await page.$$eval("#view a[href^='#lesson/']", (a) => a.length);
  await page.screenshot({ path: OUT + "/plan-dt-1.png" });
  await page.evaluate(() => (location.hash = "#today")); await page.waitForTimeout(300);
  await page.click("text=Review the lessons"); await page.waitForTimeout(300); out.reviewLessonsHash = await page.evaluate(() => location.hash);
  await ctx.close();
}
// service worker cache name with SW enabled
{ const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); const page = await ctx.newPage(); await page.goto(BASE); await page.waitForTimeout(1500); out.swCaches = await page.evaluate(() => caches.keys()); await ctx.close(); }
out.errors = errors;
console.log(JSON.stringify(out, null, 1));
await browser.close();
