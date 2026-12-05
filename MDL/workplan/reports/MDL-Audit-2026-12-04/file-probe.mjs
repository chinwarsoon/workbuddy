import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '../../../../harness-layout/node_modules/playwright/index.mjs';

const htmlPath = path.resolve('MDL-Dashboard.html');
const workbookPath = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const url = 'file:///' + htmlPath.replace(/\\/g, '/');

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

const requests = [];
const requestFailures = [];
const consoleErrors = [];
const pageErrors = [];

page.on('request', r => requests.push(r.url()));
page.on('requestfailed', r => requestFailures.push({ url: r.url(), error: r.failure()?.errorText || null }));
page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', e => pageErrors.push(String(e)));

try {
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForSelector('.cw-input', { state: 'attached', timeout: 20000 });

  const welcome = await page.evaluate(() => ({
    title: document.title,
    welcomeTitle: document.querySelector('.cw-title')?.textContent?.replace(/\s+/g, ' ').trim() || null,
    hasFileInput: !!document.querySelector('.cw-input')
  }));

  const bytes = [...fs.readFileSync(workbookPath)];
  await page.evaluate(async ([b, name]) => {
    const file = new File([new Uint8Array(b).buffer], name, {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    if (typeof window._loadFile === 'function') {
      await window._loadFile(file);
    } else {
      const dt = new DataTransfer();
      dt.items.add(file);
      const drop = document.querySelector('.drop');
      if (drop) drop.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true }));
    }
  }, [bytes, path.basename(workbookPath)]);

  await page.waitForSelector('.cw-open:not([disabled])', { timeout: 20000 });
  await page.click('.cw-open');
  await page.waitForSelector('.status-bar:not([hidden])', { timeout: 20000 });
  await page.waitForTimeout(500);

  const dashboard = await page.evaluate(() => ({
    title: document.title,
    pages: [...document.querySelectorAll('.nav-item[data-page]')].map(x => x.dataset.page),
    status: document.querySelector('.status-bar')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 300) || null,
    kpis: [...document.querySelectorAll('.kpi-val')].slice(0, 6).map(x => x.textContent.replace(/\s+/g, ' ').trim()),
    errBanner: document.querySelector('#errBanner')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 200) || null,
    welcomeHidden: document.querySelector('.cw-card')?.hidden === true || !document.querySelector('.cw-card')
  }));

  const externalRequests = requests.filter(u => !u.startsWith('file:') && !u.startsWith('data:'));
  const fileRequests = requests.filter(u => u.startsWith('file:'));

  console.log(JSON.stringify({
    url,
    workbook: path.basename(workbookPath),
    welcome,
    dashboard,
    requestCount: requests.length,
    fileRequests,
    externalRequests,
    requestFailures,
    consoleErrors,
    pageErrors
  }, null, 2));
} finally {
  await browser.close();
}
