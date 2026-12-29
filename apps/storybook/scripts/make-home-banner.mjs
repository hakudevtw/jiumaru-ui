// The charts and the diagram on the docs site's home page, as pictures: drawn live they would need
// the chart and Mermaid code, which is most of what a phone downloads there. Each picture is a mask,
// so the page gives it its colour. With Storybook running (pnpm storybook), run after changing
// src/home-banner.stories.tsx or a drawing in it:
//   node apps/storybook/scripts/make-home-banner.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const out = new URL('../../docs/public/home/', import.meta.url);
mkdirSync(out, { recursive: true });
// how big each one is, for the page to keep its room
const sizes = {};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const page = await browser.newPage({
  viewport: { width: 700, height: 400 },
  deviceScaleFactor: 2,
  colorScheme: 'light',
});
for (const story of ['bars', 'donut', 'diagram'])
  for (const lang of ['zh-Hant', 'en', 'ja', 'ko']) {
    await page.goto(
      `http://localhost:6006/iframe.html?viewMode=story&id=site-home-banner--${story}&args=lang:${lang}`,
    );
    const picture = page.locator('[data-picture]');
    await picture.waitFor();
    await page.addStyleTag({
      content: ':root { --sk-bg: #fff !important; --sk-ink: #000 !important }',
    });
    await page.waitForFunction(
      () => document.fonts.status === 'loaded' && !document.querySelector('figure[aria-busy]'),
    );
    // the words are measured again once their font is in
    await page.waitForTimeout(800);
    const shot = (await picture.screenshot()).toString('base64');
    const [webp, width, height] = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = new OffscreenCanvas(image.width, image.height);
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, image.width, image.height);
      let [left, top, right, bottom] = [image.width, image.height, 0, 0];
      // how dark a point is becomes how much of the ink is there
      for (let i = 0; i < pixels.data.length; i += 4) {
        const light = (pixels.data[i] + pixels.data[i + 1] + pixels.data[i + 2]) / 3;
        pixels.data.set([0, 0, 0, 255 - light], i);
        if (light > 230) continue;
        const [x, y] = [(i / 4) % image.width, Math.floor(i / 4 / image.width)];
        [left, top] = [Math.min(left, x), Math.min(top, y)];
        [right, bottom] = [Math.max(right, x + 1), Math.max(bottom, y + 1)];
      }
      // only the drawing, so that the room between two of them is what the page says it is
      const cut = new OffscreenCanvas(right - left, bottom - top);
      cut.getContext('2d').putImageData(pixels, -left, -top);
      const blob = await cut.convertToBlob({ type: 'image/webp', quality: 0.8 });
      return [[...new Uint8Array(await blob.arrayBuffer())], cut.width / 2, cut.height / 2];
    }, shot);
    sizes[`${story}-${lang}`] = [width, height];
    writeFileSync(new URL(`${story}-${lang}.webp`, out), Buffer.from(webp));
    console.log(`${story}-${lang}.webp ${(webp.length / 1024).toFixed(0)} KB`);
  }
await browser.close();
writeFileSync(
  new URL('../../docs/lib/home-pictures.json', import.meta.url),
  `${JSON.stringify(sizes, null, 2)}\n`,
);
