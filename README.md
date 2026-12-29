# Cookie consent study 2026: trackers before consent on 1,669 EU websites

Cookie consent study 2026 by [konformia.at](https://konformia.at/en): on 9 December 2026, 624 of 1,669 websites in 14 EU countries (37 %) loaded analytics or advertising services before anyone answered the cookie banner, from 12 % in Germany to 59 % in Poland. This repository holds the aggregated numbers as CSV and a small script to check your own website.

[One-page fact sheet, December (PDF)](cookie-consent-study-2026.pdf) · [One-page fact sheet, November (PDF)](cookie-study-november-2026.pdf) · [Check your own website for free](https://konformia.at/en)

## Headline numbers

| Measure | Result | Date |
| --- | --- | --- |
| Analytics or ads before consent | 37 % (624 of 1,669 websites) | 9 Dec 2026 |
| Google Fonts before consent | 41 % (683 of 1,669 websites) | 9 Dec 2026 |
| Banner with accept but no reject on the first layer | 40 % (273 of 685 banners) | 9 Dec 2026 |
| Mail-receiving domains enforcing DMARC | 37.2 % (343 of 921 domains) | 4 Dec 2026 |
| Mail-receiving domains with MTA-STS in enforce mode | 0.4 % (4 of 921 domains) | 29 Dec 2026 |
| Domains still accepting TLS 1.0 or 1.1 | 21.5 % (203 of 943 domains) | 4 Dec 2026 |
| Domains sending no HSTS header | 46.2 % (436 of 943 domains) | 4 Dec 2026 |

All numbers: [`data/headline-numbers.csv`](data/headline-numbers.csv). Per country: [`data/cookie-study-december-2026-by-country.csv`](data/cookie-study-december-2026-by-country.csv).

## By country (analytics or ads before consent, 9 December 2026)

| Country | Measured | Before consent |
| --- | --- | --- |
| Poland | 125 | 59 % (74) |
| Portugal | 94 | 53 % (50) |
| Czechia | 125 | 47 % (59) |
| Spain | 128 | 46 % (59) |
| Ireland | 131 | 46 % (60) |
| Belgium | 131 | 43 % (56) |
| Netherlands | 65 | 42 % (27) |
| Italy | 82 | 39 % (32) |
| Denmark | 137 | 37 % (51) |
| Finland | 137 | 34 % (47) |
| Sweden | 128 | 31 % (40) |
| France | 121 | 26 % (31) |
| Austria | 135 | 16 % (22) |
| Germany | 130 | 12 % (16) |

## Method

- A headless Chrome loaded up to 10 pages per website without touching the banner and logged every request. The home page was checked again with a normal browser before a hit counted.
- Sample: 165 domains per country drawn at random from public Tranco lists of each country's most visited domains. Addresses that did not load, error pages, sites behind bot protection and sites whose robots.txt forbids all bots were excluded.
- Hits were rechecked by hand in a normal Chrome. Full method, limits and hand checks: [Cookie study December 2026](https://konformia.at/en/cookie-study-december), [Cookie study November 2026](https://konformia.at/en/cookie-study), [Email and website security study](https://konformia.at/en/email-security-study).
- No website is named, and there is no legal judgement: the study measures what loads and when.

## Check your own website

[`scripts/check-consent.mjs`](scripts/check-consent.mjs) loads a page in a fresh browser, lists third-party hosts, cookies and the Google Consent Mode state (`gcs`) before any click, then clicks "Reject" and lists them again.

```sh
npm i playwright
npx playwright install chromium
node scripts/check-consent.mjs https://your-site.example
```

Two empty lists are what you want. The regex is a starting point, not a tracker database; banners in an iframe or with "Reject" behind "Settings" need a look by hand. The free [cookie checker](https://konformia.at/en/guides/cookie-check) runs the full check, including the reject click, for any website.

Other studies: [Email security study 2026](https://konformia.github.io/email-security-study-2026/), [Global Privacy Control study 2026](https://konformia.github.io/gpc-study-2026/).

## How to cite

konformia.at, Cookie study December 2026: 1,669 websites across 14 EU countries. https://konformia.at/en/cookie-study-december

Data: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Script: MIT (see [LICENSE](LICENSE)).
