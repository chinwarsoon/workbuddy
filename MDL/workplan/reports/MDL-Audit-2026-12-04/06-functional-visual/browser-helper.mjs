import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

export const ROOT = path.resolve('..');
export const DASHBOARD = path.resolve('MDL-Dashboard.html');

export async function openWelcome(viewport = { width: 1440, height: 900 }) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file:///' + DASHBOARD.replace(/\\/g, '/'));
  await page.waitForSelector('.cw-input', { state: 'attached', timeout: 20000 });
  return { browser, page, errors };
}

export async function loadWorkbook(page, workbookPath) {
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
}

export async function openDashboard(workbookPath, viewport) {
  const session = await openWelcome(viewport);
  await loadWorkbook(session.page, workbookPath);
  await session.page.waitForSelector('.cw-open:not([disabled])', { timeout: 20000 });
  await session.page.click('.cw-open');
  await session.page.waitForSelector('.status-bar:not([hidden])', { timeout: 20000 });
  await session.page.waitForTimeout(250);
  return session;
}

export async function setTheme(page, theme) {
  await page.evaluate(t => {
    document.documentElement.setAttribute('data-theme', t);
    document.body.setAttribute('data-theme', t);
  }, theme);
  await page.waitForTimeout(80);
}

export async function switchPage(page, pageName) {
  await page.evaluate(name => {
    const el = document.querySelector(`.nav-item[data-page="${name}"]`);
    if (el) el.click();
  }, pageName);
  await page.waitForTimeout(120);
}
