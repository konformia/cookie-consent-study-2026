import { chromium } from "playwright";

const url = process.argv[2];
const host = new URL(url).hostname.replace(/^www\./, "");
const TRACKERS = /google-analytics|googletagmanager|doubleclick|facebook|clarity\.ms|hotjar|tiktok|linkedin|fonts\.(googleapis|gstatic)/;

const thirdParty = (reqs) =>
  [...new Set(reqs.map((r) => new URL(r).hostname))].filter((h) => !h.endsWith(host));
// Google Consent Mode state per request: G100 = denied, G111 = granted.
const gcs = (reqs) => [...new Set(reqs.map((r) => r.match(/[?&]gcs=(G1[01]{2})/)?.[1]).filter(Boolean))];
// Not "networkidle": timer and scroll triggers and lazy embeds fire after the
// network goes quiet. Load, scroll to the bottom once, then wait a few seconds.
const settle = async (page) => {
  await page.waitForLoadState("load");
  await page.mouse.wheel(0, 20000);
  await page.waitForTimeout(4000);
};
// First-party scripts and Set-Cookie headers never show up as a third-party host.
const cookieNames = async () => (await context.cookies()).map((c) => c.name);

const browser = await chromium.launch();
const context = await browser.newContext(); // fresh: no consent cookie
const page = await context.newPage();

let seen = [];
page.on("request", (r) => seen.push(r.url()));

await page.goto(url);
await settle(page);
const before = thirdParty(seen);
const gcsBefore = gcs(seen);
const cookiesBefore = await cookieNames();

// Common wording; extend for your banner and language.
const reject = page.getByRole("button", { name: /reject|decline|deny|only necessary|necessary only|ablehnen/i }).first();
let after = null, gcsAfter = null, cookiesAfter = null;
if (await reject.isVisible().catch(() => false)) {
  await reject.click();
  seen = [];
  await page.reload();
  await settle(page);
  // Many setups behave on the first view and leak on the second: open another page.
  const next = await page.locator(`a[href^="/"]:not([href="/"]), a[href*="${host}/"]`).first().getAttribute("href").catch(() => null);
  if (next) { await page.goto(new URL(next, page.url()).href); await settle(page); }
  after = thirdParty(seen);
  gcsAfter = gcs(seen);
  cookiesAfter = await cookieNames();
} else {
  console.log("No reject button found on the first layer.");
}

console.log("Before consent:", before.filter((h) => TRACKERS.test(h)), "gcs:", gcsBefore);
console.log("  cookies:", cookiesBefore);
if (after) {
  console.log("After reject:  ", after.filter((h) => TRACKERS.test(h)), "gcs:", gcsAfter);
  console.log("  cookies:", cookiesAfter);
}
await browser.close();
