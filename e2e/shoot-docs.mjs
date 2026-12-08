// Screenshots docs pages from a running server (npm run preview, port 5199).
//   node e2e/shoot-docs.mjs [route ...]     e.g. "" button dialog
import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';

const routes = process.argv.slice(2);
const out = path.resolve('e2e/shots');
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--use-gl=angle', '--enable-unsafe-swiftshader'] });
try {
  for (const route of routes.length ? routes : ['']) {
    for (const [label, w, h] of [['desktop', 1300, 900], ['phone', 390, 844]]) {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      await page.setViewport({ width: w, height: h });
      await page.goto(`http://localhost:5199/#/${route}`, { waitUntil: 'networkidle0' });
      await new Promise((r) => setTimeout(r, 1500));
      const name = `${route || 'home'}-${label}.png`;
      await page.screenshot({ path: path.join(out, name), fullPage: true });
      console.log(name, errors.length ? 'ERRORS: ' + errors.join(' | ') : 'ok');
      await page.close();
    }
  }
} finally {
  await browser.close();
}
