import { chromium } from 'playwright';
import fs from 'fs';

const BASE = 'http://localhost:4321/CV/';
const OUT = 'public/Image';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const contexts = [
    { name: 'shot-desktop', viewport: { width: 1280, height: 800 } },
    { name: 'shot-mobile', viewport: { width: 390, height: 844 } },
  ];
  for (const ctx of contexts) {
    const page = await browser.newPage({ viewport: ctx.viewport });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.screenshot({
      path: `${OUT}/${ctx.name}.jpg`,
      type: 'jpeg',
      quality: 70,
      fullPage: true,
    });
    await page.close();
    console.log(`wrote ${OUT}/${ctx.name}.jpg (${ctx.viewport.width}x${ctx.viewport.height})`);
  }
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
