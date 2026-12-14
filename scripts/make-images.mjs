// Renders public/og.png (link preview) and public/apple-touch-icon.png with a local
// Chromium-based browser. Needs playwright-core (npx playwright-core works too):
//   BROWSER="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" node scripts/make-images.mjs
import { chromium } from 'playwright-core';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const browser = await chromium.launch({ executablePath: process.env.BROWSER });
const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await og.goto(pathToFileURL(`${root}scripts/og.html`).href, { waitUntil: 'networkidle' });
await og.evaluate(() => document.fonts.ready);
await og.screenshot({ path: `${root}public/og.png` });
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.goto(pathToFileURL(`${root}public/favicon.svg`).href);
await icon.screenshot({ path: `${root}public/apple-touch-icon.png` });
await browser.close();
console.log('wrote public/og.png and public/apple-touch-icon.png');
