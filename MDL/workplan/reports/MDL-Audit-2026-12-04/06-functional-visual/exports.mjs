import fs from 'node:fs';
import path from 'node:path';
import { openDashboard, switchPage } from './browser-helper.mjs';

const outDir = path.resolve('workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/exports');
fs.mkdirSync(outDir, { recursive: true });
const workbook = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const { browser, page, errors } = await openDashboard(workbook, { width: 1440, height: 900 });
const rows = [];

async function capture(name, locator) {
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 15000 }),
    locator.click()
  ]);
  const suggested = download.suggestedFilename();
  const target = path.join(outDir, `${name}__${suggested}`);
  await download.saveAs(target);
  const stat = fs.statSync(target);
  const head = fs.readFileSync(target).subarray(0, 8).toString('hex');
  rows.push({ name, suggested, file: path.basename(target), bytes: stat.size, head });
}

await capture('xlsx', page.locator('#exportWorkbook'));

await switchPage(page, 'Overdue');
await capture('overdue-csv', page.locator('#ovCsv'));

await switchPage(page, 'Validation');
await capture('validation-csv', page.locator('#vCsv'));

await switchPage(page, 'Progress');
const curveDl = page.locator('.curve-card button.dl').first();
if (await curveDl.count()) {
  await capture('curve-png', curveDl);
} else {
  rows.push({ name: 'curve-png', error: 'no .curve-card button.dl found' });
}

console.log(JSON.stringify({ exports: rows, errors }, null, 2));
await browser.close();
