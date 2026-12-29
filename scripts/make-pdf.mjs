// node scripts/make-pdf.mjs: prints cookie-consent-study-2026.pdf from the CSV and the text below.
import fs from "node:fs";
import { chromium } from "playwright";
const rows = fs.readFileSync("data/cookie-study-december-2026-by-country.csv", "utf8").trim().split(/\r?\n/).slice(1).map((z) => z.split(",")).filter((z) => !/total|all/i.test(z[0]));
const kopf = fs.readFileSync("data/cookie-study-december-2026-by-country.csv", "utf8").split(/\r?\n/)[0].split(",");
const i = (n) => { const k = kopf.findIndex((x) => n.test(x)); if (k < 0) throw new Error(`column ${n}`); return k; };
const [land, gesamt, treffer] = [i(/^country$/i), i(/measured/i), i(/before_consent(_count)?$/i)];
const T = rows.map((r) => ({ l: r[land], n: +r[gesamt], t: +r[treffer] })).sort((a, b) => b.t / b.n - a.t / a.n);
const n = T.reduce((s, r) => s + r.n, 0), t = T.reduce((s, r) => s + r.t, 0);
if (n !== 1669 || t !== 624) throw new Error(`sum ${t}/${n}`);
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Cookie consent study 2026: services loaded before consent</title><meta name="author" content="konformia.at"><style>
@page{size:A4;margin:15mm 17mm}body{font:10pt/1.45 "Segoe UI",Arial,sans-serif;color:#111112;margin:0}h1{font-size:20pt;line-height:1.15;margin:0 0 8pt}h2{font-size:12pt;margin:12pt 0 3pt}p{margin:0 0 5pt}a{color:#8A5600}
.z{display:flex;gap:10pt;margin:10pt 0}.z div{flex:1;border-top:2pt solid #E3A23F;padding-top:5pt}.z b{display:block;font-size:20pt;line-height:1.1}table{border-collapse:collapse;width:100%;font-size:9pt}td,th{text-align:left;padding:1.6pt 4pt;border-bottom:.5pt solid #ddd}td:nth-child(n+2):not(:last-child),th:nth-child(n+2):not(:last-child){text-align:right}td:last-child{width:45%}i{display:block;height:6pt;background:#E3A23F}.f{font-size:8.5pt;color:#5E5E62;margin-top:10pt}</style></head><body>
<h1>Cookie consent study 2026: services loaded before consent</h1>
<p>On 9 December 2026, 624 of 1,669 websites in 14 EU countries loaded analytics or advertising services before anyone answered the cookie banner, ranging from 12 % in Germany (16 of 130) to 59 % in Poland (74 of 125).</p>
<div class="z"><div><b>37 %</b>analytics or ads before consent (624 of 1,669 websites)</div><div><b>41 %</b>Google Fonts before consent (683 of 1,669 websites)</div><div><b>40 %</b>banners with accept but no reject on the first layer (273 of 685)</div></div>
<h2>Analytics or ads before consent, by country</h2>
<table><thead><tr><th>Country</th><th>Measured</th><th>Before consent</th><th></th></tr></thead><tbody>${T.map((r) => `<tr><td>${r.l}</td><td>${r.n}</td><td>${Math.round((100 * r.t) / r.n)} % (${r.t})</td><td><i style="width:${(100 * r.t) / r.n}%"></i></td></tr>`).join("")}</tbody></table>
<h2>What we measured</h2><p>We used headless Chrome to check up to 10 pages per website, leaving the banner untouched. We checked the home page again with a normal browser. For each country, 165 domains were drawn at random from public Tranco lists. We excluded addresses that did not load, error pages, sites behind bot protection and sites whose robots.txt forbids all bots.</p>
<h2>What the numbers do not show</h2><p>We measured 65 to 137 websites per country. Differences of a few points are not meaningful. The lists do not represent all websites in a country. We did not measure whether personal data was collected. A loaded service does not mean a cookie was set. The study makes no legal judgement and names no website.</p>
<h2>Check a website yourself</h2><p>Open the page in a private window. Leave the banner untouched and inspect requests in the browser's network panel. Click Reject, reload and look again. See the <a href="https://konformia.at/en/guides/cookie-check">free cookie checker</a>. If services still load with Cookiebot, the usual cause is a script without a category. See <a href="https://konformia.at/en/guides/cookiebot-not-blocking">Cookiebot not blocking: data-cookieblock-src and data-cookieconsent</a>.</p>
<p class="f">How to cite: konformia.at, Cookie study December 2026: 1,669 websites across 14 EU countries. <a href="https://konformia.at/en/cookie-study-december">https://konformia.at/en/cookie-study-december</a> (CC BY 4.0)</p></body></html>`;
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(html);
await p.pdf({ path: "cookie-consent-study-2026.pdf", preferCSSPageSize: true, printBackground: true, tagged: true });
await p.setViewportSize({ width: 794, height: 1123 });
if (process.argv[2]) await p.screenshot({ path: process.argv[2], fullPage: true });
await b.close();
