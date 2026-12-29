// The charts and the diagram on the docs site's home page, as pictures: drawn live they would need
// the chart and Mermaid code, which is most of what a phone downloads there. Each picture is a mask,
// so the page gives it its colour. With Storybook running (pnpm storybook), run after changing
// src/home-banner.stories.tsx or a drawing in it:
//   node apps/storybook/scripts/make-home-banner.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const out = new URL('../../docs/public/home/', import.meta.url);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const page = await browser.newPage({
  viewport: { width: 700, height: 400 },
  deviceScaleFactor: 2,
  colorScheme: 'light',
});
for (const story of ['charts', 'diagram'])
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
    const webp = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = new OffscreenCanvas(image.width, image.height);
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, image.width, image.height);
      // how dark a point is becomes how much of the ink is there
      for (let i = 0; i < pixels.data.length; i += 4) {
        const light = (pixels.data[i] + pixels.data[i + 1] + pixels.data[i + 2]) / 3;
        pixels.data.set([0, 0, 0, 255 - light], i);
      }
      context.putImageData(pixels, 0, 0);
      const blob = await canvas.convertToBlob({ type: 'image/webp', quality: 0.8 });
      return [...new Uint8Array(await blob.arrayBuffer())];
    }, shot);
    writeFileSync(new URL(`${story}-${lang}.webp`, out), Buffer.from(webp));
    console.log(`${story}-${lang}.webp ${(webp.length / 1024).toFixed(0)} KB`);
  }
await browser.close();
