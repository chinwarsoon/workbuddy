import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const root = '/tmp/ppp-t613-02d610f';
const htmlPath = `${root}/PPP/Procurement-Dashboard.html`;
const workbookPath = `${root}/PPP/TWRP C3B2 - Procurement Package Plan.xlsx`;
const pwPath = '/mnt/c/Users/frank/WorkBuddy/workbuddy/harness-layout/node_modules/playwright/index.mjs';
const { chromium } = await import(pathToFileURL(pwPath).href);
const html = await readFile(htmlPath);
const workbook = await readFile(workbookPath);
const result = {
  revision: '1.0',
  date: '2026-12-13',
  author: 'Codex',
  method: 'Clean recipient checkout, file:// URL, local workbook selection, isolated Chromium profile.',
  checkoutCommit: '02d610f7ae836588e56e4a75725ae7144095231e',
  htmlSha256: createHash('sha256').update(html).digest('hex'),
  workbookSha256: createHash('sha256').update(workbook).digest('hex'),
  network: [],
  pageErrors: [],
  consoleErrors: [],
};

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, offline: true });
  const page = await context.newPage();
  page.on('request', request => {
    if (/^https?:/i.test(request.url())) result.network.push(request.url());
  });
  page.on('pageerror', error => result.pageErrors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') result.consoleErrors.push(message.text());
  });

  await page.goto(pathToFileURL(htmlPath).href);
  result.welcome = {
    visible: await page.locator('.cw-screen').isVisible(),
    inputPresent: await page.locator('.cw-input').count() === 1,
    title: await page.title(),
  };
  assert.equal(result.welcome.visible, true, 'welcome screen should be visible');
  assert.equal(result.welcome.inputPresent, true, 'workbook input should be present');

  await page.locator('.cw-input').setInputFiles(workbookPath);
  await page.waitForSelector('#dash:not([hidden])', { timeout: 30000 });
  result.dashboard = {
    visible: await page.locator('#dash').isVisible(),
    kpi: await page.locator('#kpis .kpi .v').first().innerText(),
    title: await page.title(),
  };
  assert.equal(result.dashboard.visible, true, 'dashboard should be visible');
  assert.equal(result.dashboard.kpi, '129', 'baseline workbook should load 129 packages');
  assert.deepEqual(result.network, [], 'file:// launch should make no HTTP or HTTPS requests');
  assert.deepEqual(result.pageErrors, [], 'file:// launch should raise no page errors');
  assert.deepEqual(result.consoleErrors, [], 'file:// launch should raise no console errors');
  await context.close();
} finally {
  await browser.close();
}

console.log(JSON.stringify(result, null, 2));
