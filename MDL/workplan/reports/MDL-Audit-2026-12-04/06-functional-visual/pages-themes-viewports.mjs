import fs from 'node:fs';
import path from 'node:path';
import { openDashboard, setTheme, switchPage } from './browser-helper.mjs';

const outDir = path.resolve('workplan/reports/MDL-Audit-2026-12-04/06-functional-visual');
const shotDir = path.join(outDir, 'screenshots');
fs.mkdirSync(shotDir, { recursive: true });
const workbook = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const pages = ['Overview', 'Progress', 'Overdue', 'Validation', 'Documents'];
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 880, height: 900 },
  { name: 'mobile', width: 390, height: 844 }
];
const themes = ['light', 'dark', 'sky', 'ocean', 'presentation', 'contrast'];
const rows = [];

for (const vp of viewports) {
  const { browser, page, errors } = await openDashboard(workbook, { width: vp.width, height: vp.height });
  for (const pageName of pages) {
    await switchPage(page, pageName);
    const probe = await page.evaluate(() => ({
      activeLabel: document.getElementById('activePageLabel')?.textContent?.trim() || null,
      visiblePanels: [...document.querySelectorAll('.panel[data-page]')].filter(p => {
        const r = p.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }).length,
      kpiColumns: (() => {
        const grid = document.querySelector('.kpi-grid');
        if (!grid) return null;
        return getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
      })(),
      docScrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      bodyScrollWidth: document.body.scrollWidth
    }));
    const shot = path.join(shotDir, `page-${pageName.toLowerCase()}-${vp.name}.png`);
    await page.screenshot({ path: shot });
    rows.push({ section: 'page-viewport', viewport: vp.name, page: pageName, ...probe, screenshot: path.basename(shot), errors: [...errors] });
  }
  await browser.close();
}

{
  const { browser, page, errors } = await openDashboard(workbook, { width: 1440, height: 900 });
  for (const theme of themes) {
    await setTheme(page, theme);
    const probe = await page.evaluate(() => ({
      theme: document.body.getAttribute('data-theme'),
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bodyFg: getComputedStyle(document.body).color,
      chromeBg: getComputedStyle(document.querySelector('.titlebar') || document.body).backgroundColor,
      theadBg: getComputedStyle(document.documentElement).getPropertyValue('--thead-bg').trim(),
      theadFg: getComputedStyle(document.documentElement).getPropertyValue('--thead-fg').trim()
    }));
    const shot = path.join(shotDir, `theme-${theme}.png`);
    await page.screenshot({ path: shot });
    rows.push({ section: 'theme', viewport: 'desktop', theme, ...probe, screenshot: path.basename(shot), errors: [...errors] });
  }
  await browser.close();
}

console.log(JSON.stringify({
  workbook: path.basename(workbook),
  viewports,
  themes,
  rows
}, null, 2));
