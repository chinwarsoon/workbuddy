// Revision 1.0 | 2026-12-11 | Codex | Reopen XLSX exports from a paginated live PPP view.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';
import { parseXlsx } from '../../../../src/xlsx-reader.mjs';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ timezoneId: 'Asia/Singapore' });
  await page.clock.setFixedTime(new Date('2026-12-11T12:00:00+08:00'));
  await page.goto(pathToFileURL(path.resolve('PPP/Procurement-Dashboard.html')).href);
  await page.locator('.cw-input').setInputFiles(path.resolve('PPP/test_output/batch-1/pagination.xlsx'));
  await page.locator('#dash').waitFor({ state: 'visible' });
  await page.locator('.sb-item[data-page="quality"]').click();
  const total = Number(await page.locator('#vchips [data-validation-count]').innerText());
  const pages = await page.locator('#vPage option').count();
  await page.click('#vNext');
  const currentPage = Number(await page.locator('#vPage').inputValue());
  const rendered = await page.locator('#vtable tbody tr').count();
  await page.click('#vCols');

  async function workbook() {
    await page.click('#exportBtn');
    const [download] = await Promise.all([
      page.waitForEvent('download'), page.click('#exportMenu [data-export="xlsx"]'),
    ]);
    const bytes = await fs.readFile(await download.path());
    return parseXlsx(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  }

  const expanded = await workbook();
  const issueRows = expanded['Validation Issues'];
  await page.click('#vissPanel [data-collapse-panel]');
  const collapsed = await workbook();
  const result = { total, pages, currentPage, rendered, exported: issueRows.length - 1,
    exportedHeaders: issueRows[0], collapsedHasIssueSheet: 'Validation Issues' in collapsed };
  console.log(JSON.stringify(result, null, 2));
  if (total <= 200 || pages < 2 || currentPage !== 2 || rendered >= total || issueRows.length !== total + 1
    || issueRows[0].join(',') !== 'Severity,Rule,Package,Field,Value,Message' || result.collapsedHasIssueSheet) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
