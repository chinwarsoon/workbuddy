import path from 'node:path';
import { openDashboard, openWelcome, loadWorkbook, switchPage } from './browser-helper.mjs';

const workbook = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const corrupt = path.resolve('workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/variant-corrupt.xlsx');
const rows = [];

const { browser, page, errors } = await openDashboard(workbook, { width: 1440, height: 900 });

const filterBefore = await page.evaluate(() => [...document.querySelectorAll('.tf-btn')].map(b => ({
  id: b.id,
  text: b.textContent.replace(/\s+/g, ' ').trim()
})));
await page.locator('.tf-btn').first().click();
const filterPanel = await page.evaluate(() => {
  const p = [...document.querySelectorAll('.tf-panel')].find(x => !x.hasAttribute('hidden'));
  if (!p) return { open: false, options: [] };
  return {
    open: true,
    id: p.id,
    options: [...p.querySelectorAll('input[type="checkbox"]')].map(i => ({
      id: i.id,
      label: (i.closest('label')?.textContent || i.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim(),
      checked: i.checked,
      disabled: i.disabled
    })).slice(0, 12)
  };
});
const option = page.locator('.tf-panel:not([hidden]) input[type="checkbox"]:not([disabled])').nth(1);
if (await option.count()) await option.click({ force: true });
await page.waitForTimeout(150);
const filterAfter = await page.evaluate(() => [...document.querySelectorAll('.tf-btn')].map(b => ({
  id: b.id,
  text: b.textContent.replace(/\s+/g, ' ').trim(),
  filtered: b.classList.contains('is-filtered')
})));
rows.push({ section: 'filter', filterBefore, filterPanel, filterAfter });

await switchPage(page, 'Overdue');
const overdue = await page.evaluate(() => {
  const body = document.querySelector('#ovBody');
  const head = document.querySelector('#ovHead');
  const cols = head ? [...head.querySelectorAll('th[data-col]')].map(th => th.dataset.col) : [];
  const idx = cols.indexOf('Delay (days)');
  const delays = body ? [...body.querySelectorAll('tr')].slice(0, 8).map(tr => {
    const cell = idx >= 0 ? tr.children[idx] : tr.children[12];
    return cell ? Number(cell.textContent.replace(/[^0-9.-]/g, '')) : NaN;
  }).filter(Number.isFinite) : [];
  return {
    rows: body ? body.querySelectorAll('tr').length : 0,
    delayIndex: idx,
    delays,
    descending: delays.length > 0 && delays.every((v, i) => i === 0 || delays[i - 1] >= v),
    pagerButtons: document.querySelectorAll('#overduePanel [data-ov-page]').length,
    chooser: !!document.querySelector('#overduePanel .cc-btn')
  };
});
rows.push({ section: 'real-workbook-overdue', ...overdue });

const hover = await page.evaluate(() => ({
  hoverHosts: document.querySelectorAll('[aria-describedby]').length,
  tooltipWindows: document.querySelectorAll('[role="tooltip"]').length,
  chartSvg: document.querySelectorAll('.curve-card svg, .chart svg').length
}));
rows.push({ section: 'hover-probe', ...hover });

await switchPage(page, 'Documents');
const table = await page.evaluate(() => ({
  bodyRows: document.querySelectorAll('#detailBody > tr').length,
  pagerButtons: document.querySelectorAll('#detailPanel [data-page]').length,
  csvButton: !!document.querySelector('#detailCsv'),
  chooser: !!document.querySelector('#detailPanel .cc-btn'),
  splitHeader: !!document.querySelector('#detailHead') && !!document.querySelector('#detailBody')
}));
rows.push({ section: 'documents-table', ...table });

await page.keyboard.press('Escape');
await page.evaluate(() => document.body.focus());
const tabSequence = [];
for (let i = 0; i < 8; i++) {
  await page.keyboard.press('Tab');
  tabSequence.push(await page.evaluate(() => {
    const a = document.activeElement;
    if (!a) return null;
    return `${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''}${a.className && typeof a.className === 'string' ? '.' + a.className.trim().split(/\s+/).slice(0, 2).join('.') : ''}`;
  }));
}
rows.push({ section: 'keyboard', tabSequence });

await browser.close();

{
  const session = await openWelcome({ width: 1440, height: 900 });
  const before = await session.page.evaluate(() => {
    const c = document.querySelector('.cw-card');
    const r = c && c.getBoundingClientRect();
    return r ? Math.round(r.height) : null;
  });
  await loadWorkbook(session.page, corrupt);
  await session.page.waitForTimeout(1200);
  const after = await session.page.evaluate(() => {
    const c = document.querySelector('.cw-card');
    const r = c && c.getBoundingClientRect();
    return {
      height: r ? Math.round(r.height) : null,
      alert: document.querySelector('[role="alert"]')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 300) || null
    };
  });
  rows.push({ section: 'welcome-error', beforeHeight: before, ...after });
  await session.browser.close();
}

console.log(JSON.stringify({ workbook: path.basename(workbook), rows, errors }, null, 2));
