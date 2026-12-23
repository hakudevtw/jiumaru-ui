// Finds buttons whose hover strokes would land on a neighbouring control. The strokes are outside
// the button's box, so nothing else notices. Needs the docs site running:
//   pnpm docs:dev, then pnpm check:spacing [http://localhost:3457]
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:3457';
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
// long English labels and Chinese cover the wrapping cases
const paths = [...sitemap.matchAll(/<loc>[^<]*?(\/(?:zh-Hant|en)(?:\/[^<]*)?)<\/loc>/g)].map(
  (m) => m[1],
);
if (!paths.length) throw new Error(`no pages in ${base}/sitemap.xml`);

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
let hits = 0;
for (const width of [375, 1200]) {
  await page.setViewportSize({ width, height: 900 });
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: 'load', timeout: 120_000 });
    await page.waitForTimeout(500);
    const found = await page.evaluate(() => {
      // a pinned bar passes over whatever scrolls under it; that is not a spacing mistake
      const pinned = (el) => {
        for (; el; el = el.parentElement)
          if (['sticky', 'fixed'].includes(getComputedStyle(el).position)) return el;
        return null;
      };
      const out = new Set();
      for (const spark of document.querySelectorAll('.sk-spark')) {
        const button = spark.parentElement;
        const a = spark.getBoundingClientRect();
        if (!a.width || button.disabled || button.classList.contains('sk-close')) continue;
        for (const other of document.querySelectorAll('button, a, input, textarea')) {
          if (other.contains(button) || button.contains(other)) continue;
          if (pinned(button) !== pinned(other)) continue;
          const b = other.getBoundingClientRect();
          if (!b.width || getComputedStyle(other).visibility === 'hidden') continue;
          const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          // a couple of px at the tip of a stroke does not show
          if (x > 2 && y > 2)
            out.add(`"${button.textContent.trim()}" → "${other.textContent.trim().slice(0, 30)}"`);
        }
      }
      return [...out];
    });
    for (const line of found) console.log(`${width}px ${path}: ${line}`);
    hits += found.length;
  }
}
await browser.close();
console.log(hits ? `${hits} collisions` : `no collisions on ${paths.length} pages`);
process.exitCode = hits ? 1 : 0;
