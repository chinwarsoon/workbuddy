// Revision 1.0 | 2026-12-11 | Codex | Check workbook rejection, recovery, and date fixtures.
// Revision 1.1 | 2026-12-11 | Codex | Record welcome and shell visibility after reload starts.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

const folder = path.dirname(fileURLToPath(import.meta.url));
const workbook = path.resolve('PPP/TWRP C3B2 - Procurement Package Plan.xlsx');
const url = pathToFileURL(path.resolve('PPP/Procurement-Dashboard.html')).href;
const browser = await chromium.launch();
const result = { started: new Date().toISOString() };
const payload = { name: 'renamed-ppp.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  buffer: await readFile(workbook) };

async function scenario(name, callback) {
  const page = await browser.newPage({ timezoneId: 'Asia/Singapore', viewport: { width: 1440, height: 900 } });
  try {
    await page.clock.setFixedTime(new Date('2026-12-11T12:00:00+08:00'));
    await page.goto(url);
    result[name] = await callback(page);
  } catch (error) {
    result[name] = { error: error.message.split('\n')[0], welcome: await page.locator('#welcome').textContent() };
  } finally {
    await page.context().close();
  }
}

async function load(page, file) {
  await page.locator('.cw-input').setInputFiles(file);
  await page.locator('#dash').waitFor({ state: 'visible', timeout: 9000 });
}

try {
  for (const [name, file] of [
    ['invalid', { name: 'invalid.xlsx', mimeType: 'application/octet-stream', buffer: Buffer.from('not a workbook') }],
    ['missingCode', path.join(folder, 'missing-code.xlsx')],
    ['emptyPackages', path.join(folder, 'empty-packages.xlsx')],
  ]) {
    await scenario(name, async page => {
      await page.locator('.cw-input').setInputFiles(file);
      await page.waitForTimeout(500);
      const rejected = !await page.locator('#dash').isVisible();
      const rejection = (await page.locator('#welcome').innerText()).slice(-650);
      const reason = await page.locator('.cw-slot').first().getAttribute('title');
      await load(page, payload);
      return { rejected, rejection, reason, recovered: await page.locator('#statusBar').innerText() };
    });
  }
  await scenario('dropAndReload', async page => {
    await page.evaluate(({ bytes, name }) => {
      const transfer = new DataTransfer();
      transfer.items.add(new File([new Uint8Array(bytes)], name));
      for (const type of ['dragenter', 'dragover', 'drop']) {
        document.body.dispatchEvent(new DragEvent(type, { dataTransfer: transfer, bubbles: true, cancelable: true }));
      }
    }, { bytes: [...payload.buffer], name: payload.name });
    await page.locator('#dash').waitFor({ state: 'visible', timeout: 9000 });
    const autoDrop = await page.locator('#statusBar').innerText();
    await page.locator('#loadBtn').click();
    await page.locator('.cw-choose').waitFor({ state: 'visible' });
    const reopened = { shellVisible: await page.locator('#dash').isVisible(), pickerVisible: await page.locator('.cw-choose').isVisible() };
    await load(page, workbook);
    return { autoDrop, reopened, reloaded: await page.locator('#statusBar').innerText() };
  });
  await scenario('boundariesAndFormulaError', async page => {
    await load(page, path.join(folder, 'date-boundaries.xlsx'));
    const banner = await page.locator('#errBanner').textContent();
    await page.locator('.sb-item[data-page="schedule"]').click();
    await page.locator('#lookWin [data-t="3"]').click();
    const sample = await page.locator('#lookahead tbody tr').evaluateAll(rows =>
      rows.map(r => [r.cells[0].textContent.trim(), r.cells[2].textContent.trim(), r.cells[3].textContent.trim()])
        .filter(r => ['11 Dec 2026', '11 Mar 2027'].includes(r[1])));
    return { banner, sample, look: await page.locator('#lookSub').innerText() };
  });
} finally {
  result.finished = new Date().toISOString();
  await browser.close();
  console.log(JSON.stringify(result, null, 2));
}
