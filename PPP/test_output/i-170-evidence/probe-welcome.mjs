import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const pwEntry = path.resolve(root, 'harness-layout/node_modules/playwright/index.mjs');
const { chromium } = await import(pathToFileURL(pwEntry).href);
const html = pathToFileURL(path.resolve(root, 'PPP/Procurement-Dashboard.html')).href;
const workbookPath = path.resolve(root, 'PPP/TWRP C3B2 - Procurement Package Plan.xlsx');
const workbook = fs.readFileSync(workbookPath);
const outPath = path.resolve(here, 'probe-welcome-results.json');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.context().setOffline(true);
const result = {};

const reset = async () => {
  await page.goto(html);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.cw-screen');
};

await reset();
await page.click('.cw-theme-btn');
await page.click('[data-theme-key="ocean"]');
result['54'] = {
  afterPick: await page.evaluate(() => ({
    stored: localStorage.getItem('ppp-theme'),
    htmlTheme: document.documentElement.getAttribute('data-theme'),
    label: document.querySelector('.cw-theme-label')?.textContent.trim(),
  })),
};
await page.evaluate(async bytes => {
  const file = new File([new Uint8Array(bytes).buffer], 'workbook.xlsx',
    { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  await window._loadFile(file);
}, Array.from(workbook));
await page.waitForSelector('#dash:not(.hidden)', { timeout: 20000 });
result['54'].afterLoad = await page.evaluate(() => ({
  stored: localStorage.getItem('ppp-theme'),
  htmlTheme: document.documentElement.getAttribute('data-theme'),
  bodyTheme: document.body.dataset.theme || null,
}));
await page.reload();
await page.waitForSelector('.cw-screen');
result['54'].afterReload = await page.evaluate(() => ({
  stored: localStorage.getItem('ppp-theme'),
  htmlTheme: document.documentElement.getAttribute('data-theme'),
  label: document.querySelector('.cw-theme-label')?.textContent.trim(),
}));

await reset();
await page.evaluate(async bytes => {
  const transfer = new DataTransfer();
  transfer.items.add(new File([new Uint8Array(bytes).buffer], 'workbook.xlsx',
    { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
  transfer.items.add(new File(['extra file'], 'notes.txt', { type: 'text/plain' }));
  document.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer }));
}, Array.from(workbook));
await page.waitForTimeout(500);
result['48'] = await page.evaluate(() => ({
  accepted: document.querySelectorAll('.cw-slot.is-accepted').length,
  slotText: [...document.querySelectorAll('.cw-slot')].map(x => x.textContent.replace(/\s+/g, ' ').trim()),
  ignoredSummary: document.querySelector('.cw-sum')?.textContent.trim() || '',
  readyCount: document.querySelector('.cw-lh-n')?.textContent.trim() || '',
  alert: document.querySelector('.cw-alert')?.textContent.trim() || '',
  dashboardVisible: !document.querySelector('#dash').classList.contains('hidden'),
}));

fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + '\n');
await browser.close();
console.log(JSON.stringify(result, null, 2));
