// Revision 1.0 | 2026-12-11 | Codex | Verify PPP filter, KPI sizing, and download names.
// Revision 1.2 | 2026-12-11 | Codex | Use the Reference table CSV and inspect downloaded bytes.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

const ppp = path.resolve('PPP');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  await page.goto(pathToFileURL(path.join(ppp, 'Procurement-Dashboard.html')).href);
  await page.locator('.cw-input').setInputFiles(path.join(ppp, 'TWRP C3B2 - Procurement Package Plan.xlsx'));
  await page.locator('#dash').waitFor({ state: 'visible' });
  const total = page.locator('#kpis .kpi .v').first();
  const filter = { before: await total.innerText() };
  await page.locator('#tfBtn').click();
  await page.locator('#tfAll').uncheck();
  filter.after = await total.innerText();
  filter.checked = await page.locator('#tfPanel input:checked').count();
  filter.panelOpen = await page.locator('#tfPanel').isVisible();
  await page.keyboard.press('Escape');
  filter.closedOnEscape = !await page.locator('#tfPanel').isVisible();
  if (!filter.closedOnEscape) await page.locator('#tfBtn').click();
  await page.locator('#tfBtn').click();
  await page.locator('#tfAll').check();
  await page.locator('#tfBtn').click();

  const kpi = [];
  for (const width of [880, 881, 1100, 1101, 1440, 1559, 1560, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    kpi.push(await page.locator('#kpis').evaluate(grid => ({
      width: innerWidth,
      columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
      minimumCardWidth: Math.min(...Array.from(grid.querySelectorAll('.kpi'), card => card.getBoundingClientRect().width)),
      maxCardHeight: Math.max(...Array.from(grid.querySelectorAll('.kpi'), card => card.getBoundingClientRect().height)),
      documentOverflow: document.documentElement.scrollWidth - innerWidth,
    })));
  }

  await page.locator('#exportBtn').click();
  const [xlsx] = await Promise.all([page.waitForEvent('download'), page.locator('#exportMenu [data-export="xlsx"]').click()]);
  const xlsxToast = await page.locator('#toast').innerText();
  const xlsxBytes = await readFile(await xlsx.path());
  const workbookXml = xlsxBytes.toString('utf8').match(/<workbook xmlns=.*?<\/workbook>/s)?.[0] || '';
  const sheets = [...workbookXml.matchAll(/<sheet name="([^"]*)"/g)].map(match => match[1]);
  await page.locator('.sb-item[data-page="reference"]').click();
  const [csv] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), page.locator('#benchExport').click()]);
  const csvBytes = await readFile(await csv.path());
  console.log(JSON.stringify({ filter, kpi, xlsx: xlsx.suggestedFilename(), xlsxToast, sheetCount: sheets.length,
    sheetSamples: [...sheets.slice(0, 5), ...sheets.slice(-5)], csv: csv.suggestedFilename(),
    csvBom: csvBytes.subarray(0, 3).toString('hex') }, null, 2));
} finally {
  await browser.close();
}
