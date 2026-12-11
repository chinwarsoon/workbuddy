// Revision 1.0 | 2026-12-11 | Codex | Compare a native Excel error cell with a blank in Chromium.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const url = pathToFileURL(path.resolve('PPP/Procurement-Dashboard.html')).href;
const variants = [
  ['error', 'PPP/workplan/reports/PPP-Audit-2026-12-10/phase-f-evidence/date-boundaries.xlsx'],
  ['blank', 'PPP/test_output/batch-2/blank-control.xlsx'],
];
const result = { started: new Date().toISOString() };
try {
  for (const [name, file] of variants) {
    const context = await browser.newContext({ offline: true, timezoneId: 'Asia/Singapore' });
    try {
      const page = await context.newPage();
      const errors = [];
      const external = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (/^https?:/.test(request.url())) external.push(request.url()); });
      await page.clock.setFixedTime(new Date('2026-12-11T12:00:00+08:00'));
      await page.goto(url);
      await page.locator('.cw-input').setInputFiles(path.resolve(file));
      await page.locator('#dash').waitFor({ state: 'visible' });
      const banner = page.locator('#errBanner .sys-banner-item').filter({ hasText: 'W-FORMULA' });
      result[name] = { warnings: await banner.allTextContents(),
        fatal: await banner.locator('xpath=self::*[contains(@class, "fatal")]').count(),
        kpis: await page.locator('#kpis .kpi .v').allTextContents(),
        chartValues: await page.locator('#svg-po [data-series][data-value]').evaluateAll(nodes =>
          nodes.map(node => [node.dataset.month, node.dataset.series, node.dataset.value])),
        errors, external };
    } finally {
      await context.close();
    }
  }
  result.sameKpis = JSON.stringify(result.error.kpis) === JSON.stringify(result.blank.kpis);
  result.sameChart = result.error.chartValues.length > 0
    && JSON.stringify(result.error.chartValues) === JSON.stringify(result.blank.chartValues);
  result.passed = result.error.warnings.length === 1 && result.error.fatal === 1
    && /PO Forecast Date.*col V.*1 of 129/.test(result.error.warnings[0])
    && result.blank.warnings.length === 0 && result.sameKpis && result.sameChart
    && variants.every(([name]) => !result[name].errors.length && !result[name].external.length);
  for (const [name] of variants) result[name].chartPointCount = result[name].chartValues.length;
  for (const [name] of variants) delete result[name].chartValues;
  if (!result.passed) process.exitCode = 1;
} finally {
  result.finished = new Date().toISOString();
  await browser.close();
  console.log(JSON.stringify(result, null, 2));
}
