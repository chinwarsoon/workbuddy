import path from 'node:path';
import { openWelcome, loadWorkbook } from './browser-helper.mjs';

const fixtures = [
  path.resolve('TWRP C3B2 - Master Document List.xlsx'),
  path.resolve('TWRP C3B2 - Document Submittal Log.xlsx'),
  path.resolve('workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/variant-wrong-title.xlsx'),
  path.resolve('workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/variant-corrupt.xlsx')
];
const rows = [];

for (const fixture of fixtures) {
  const { browser, page, errors } = await openWelcome({ width: 1440, height: 900 });
  const before = await page.evaluate(() => {
    const r = document.querySelector('.cw-card')?.getBoundingClientRect();
    return r ? Math.round(r.height) : null;
  });
  await loadWorkbook(page, fixture);
  await page.waitForTimeout(1500);
  const after = await page.evaluate(() => {
    const card = document.querySelector('.cw-card');
    const r = card?.getBoundingClientRect();
    const open = document.querySelector('.cw-open');
    const alert = document.querySelector('[role="alert"]');
    const slots = [...document.querySelectorAll('.cw-slot')].map(s => s.textContent.replace(/\s+/g, ' ').trim().slice(0, 120));
    return {
      cardHeight: r ? Math.round(r.height) : null,
      openEnabled: !!open && !open.hasAttribute('disabled'),
      alert: alert ? { text: alert.textContent.replace(/\s+/g, ' ').trim().slice(0, 300), hidden: alert.hasAttribute('hidden') } : null,
      slots
    };
  });
  rows.push({ fixture: path.basename(fixture), beforeHeight: before, ...after, errors: [...errors] });
  await browser.close();
}

console.log(JSON.stringify({ rows }, null, 2));
