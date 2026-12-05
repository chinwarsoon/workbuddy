import path from 'node:path';
import { openDashboard, switchPage } from './browser-helper.mjs';

const workbook = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const { browser, page, errors } = await openDashboard(workbook, { width: 1440, height: 900 });
await switchPage(page, 'Documents');
const probe = await page.evaluate(() => ({
  tableIds: [...document.querySelectorAll('#detailPanel table')].map(t => t.id).filter(Boolean),
  splitboxes: document.querySelectorAll('#detailPanel .splitbox').length,
  bodyRows: [...document.querySelectorAll('#detailPanel tbody tr')].length,
  pagerButtons: document.querySelectorAll('#detailPanel button').length,
  csvButton: !!document.querySelector('#detailPanel .tool-actions button[id$="Csv"]'),
  chooser: !!document.querySelector('#detailPanel .cc-btn')
}));
console.log(JSON.stringify({ probe, errors }, null, 2));
await browser.close();
