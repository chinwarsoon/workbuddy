// Revision 1.0 | 2026-12-11 | Codex | Verify XLSX naming and local date in Chromium.
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';
import { parseXlsx } from '../../../../src/xlsx-reader.mjs';

const browser = await chromium.launch();
const url = pathToFileURL(path.resolve('PPP/Procurement-Dashboard.html')).href;
const cases = [
  ['Project Title', 'PPP/TWRP C3B2 - Procurement Package Plan.xlsx', 'TWRP-C3B2'],
  ['Project Code fallback', 'PPP/test_output/batch-1-naming/unrelated-filename.xlsx', 'C3B2'],
];
const result = { zone: 'Asia/Singapore', started: new Date().toISOString(), downloads: [] };
try {
  for (const [label, fixture, slug] of cases) {
    const context = await browser.newContext({ timezoneId: result.zone, offline: true });
    try {
      const page = await context.newPage();
      await page.clock.setFixedTime(new Date('2026-12-11T00:05:00+08:00'));
      await page.goto(url);
      await page.locator('.cw-input').setInputFiles(path.resolve(fixture));
      await page.locator('#dash').waitFor({ state: 'visible' });
      for (const day of ['2026-12-11', '2026-12-12']) {
        await page.clock.setFixedTime(new Date(`${day}T00:05:00+08:00`));
        await page.click('#exportBtn');
        const [download] = await Promise.all([
          page.waitForEvent('download'), page.click('#exportMenu [data-export="xlsx"]'),
        ]);
        const data = await readFile(await download.path());
        const tables = await parseXlsx(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
        const actual = download.suggestedFilename();
        const expected = `${slug}_All-Tables_${day}.xlsx`;
        result.downloads.push({ label, day, actual, expected, sheetCount: Object.keys(tables).length,
          passed: actual === expected && Object.keys(tables).length === 5 });
      }
    } finally {
      await context.close();
    }
  }
  if (!result.downloads.every(check => check.passed)) process.exitCode = 1;
} finally {
  result.finished = new Date().toISOString();
  await browser.close();
  console.log(JSON.stringify(result, null, 2));
}
