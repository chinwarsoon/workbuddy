import path from 'node:path';
import { openWelcome, loadWorkbook } from '../MDL-Audit-2026-12-04/06-functional-visual/browser-helper.mjs';

const workbook = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 880, height: 900 },
  { name: 'mobile', width: 390, height: 844 }
];
for (const vp of viewports) {
  const session = await openWelcome({ width: vp.width, height: vp.height });
  session.page.on('console', m => {
    if (m.type() === 'error') console.log(vp.name + ' CONSOLE ' + JSON.stringify({ text: m.text(), location: m.location() }));
  });
  session.page.on('pageerror', e => console.log(vp.name + ' PAGEERROR ' + String(e)));
  await loadWorkbook(session.page, workbook);
  await session.page.waitForSelector('.cw-open:not([disabled])', { timeout: 20000 });
  await session.page.click('.cw-open');
  await session.page.waitForSelector('.status-bar:not([hidden])', { timeout: 20000 });
  for (const pageName of ['Overview', 'Progress', 'Overdue', 'Validation', 'Documents']) {
    await session.page.evaluate(name => {
      const el = document.querySelector(`.nav-item[data-page="${name}"]`);
      if (el) el.click();
    }, pageName);
    await session.page.waitForTimeout(200);
    console.log(vp.name + ' PAGE ' + pageName);
  }
  await session.browser.close();
}
