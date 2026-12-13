import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const pwEntry = path.resolve(root, 'harness-layout/node_modules/playwright/index.mjs');
const xlsxEntry = path.resolve(root, 'PPP/src/xlsx-reader.mjs');
const { chromium } = await import(pathToFileURL(pwEntry).href);
const { parseXlsx } = await import(pathToFileURL(xlsxEntry).href);

const htmlPath = path.resolve(root, 'PPP/Procurement-Dashboard.html');
const workbookPath = path.resolve(root, 'PPP/TWRP C3B2 - Procurement Package Plan.xlsx');
const outPath = path.resolve(here, 'results.json');
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1560, height: 900 }, acceptDownloads: true });
await context.grantPermissions(['clipboard-read', 'clipboard-write']);
const page = await context.newPage();
await context.setOffline(true);
const pageErrors = [];
page.on('pageerror', error => pageErrors.push(error.message));

const download = async (trigger, name) => {
  const [file] = await Promise.all([
    page.waitForEvent('download', { timeout: 15000 }),
    typeof trigger === 'function' ? trigger() : page.click(trigger),
  ]);
  const target = path.join(here, name);
  await file.saveAs(target);
  return { name: file.suggestedFilename(), bytes: fs.readFileSync(target) };
};
const menuDownload = (kind, name) => download(async () => {
  await page.click('#exportBtn');
  await page.click(`#exportMenu [data-export="${kind}"]`);
}, name);
const parseCsv = text => {
  const rows = []; let row = []; let field = ''; let quoted = false;
  const input = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quoted) {
      if (ch === '"' && input[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n') { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = ''; }
    else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(cell => cell !== ''));
};
const asText = buffer => buffer.toString('utf8');
const sheetsOf = async buffer => parseXlsx(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
const goto = async name => {
  await page.click(`.sb-item[data-page="${name}"]`);
  await page.waitForTimeout(120);
};
const visibleIds = async selector => page.locator(selector).evaluateAll(nodes => nodes
  .map(node => (node.textContent || '').replace(/\s+/g, ' ').trim())
  .filter(Boolean));

await page.goto(pathToFileURL(htmlPath).href);
await page.setInputFiles('.cw-input', workbookPath);
await page.waitForSelector('#dash:not(.hidden)', { timeout: 20000 });
await page.waitForTimeout(300);

const result = { pageErrors, filters: {}, outputs: {}, checks: {} };

const categories = await page.locator('.tf-cat').evaluateAll(nodes => nodes.map(node => ({
  value: node.dataset.cat,
  label: node.parentElement.querySelector('.tf-name')?.textContent.trim() || '',
})));
await page.click('#tfBtn');
let selectedCategory = null;
for (const cat of categories) {
  await page.locator('.tf-cat').evaluateAll((nodes, wanted) => nodes.forEach(n => {
    n.checked = n.dataset.cat === wanted;
  }), cat.value);
  await page.locator(`.tf-cat[data-cat="${cat.value}"]`).evaluate(node => {
    node.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(80);
  const count = Number(await page.locator('#kpis .kpi .v').first().innerText());
  const hasV26 = await page.locator('#vCodeFilter option[value="V-26"]').count() > 0;
  if (count > 0 && hasV26) { selectedCategory = { ...cat, packages: count, hasV26 }; break; }
}
if (!selectedCategory) throw new Error('No category has both packages and the V-26 rule option.');
result.filters.category = selectedCategory;
result.filters.summary = await page.locator('#filterArea').innerText();
await page.keyboard.press('Escape');

await goto('quality');
await page.evaluate(() => {
  const select = document.querySelector('#vCodeFilter');
  select.value = 'V-26';
  select.dispatchEvent(new Event('change', { bubbles: true }));
});
await page.waitForTimeout(150);
result.filters.rule = 'V-26';
result.filters.validationVisible = await page.locator('#vtable tbody tr').count();
result.filters.validationIds = await visibleIds('#vtable tbody tr');

const panelCsvs = {};
for (const [pageName, selector, name] of [
  ['schedule', '#lookExport', 'look-panel.csv'],
  ['overdue', '#ovlExport', 'overdue-panel.csv'],
  ['reference', '#benchExport', 'benchmark-panel.csv'],
  ['quality', '#vrefExport', 'rules-panel.csv'],
  ['quality', '#vExport', 'validation-panel.csv'],
]) {
  await goto(pageName);
  const file = await download(selector, name);
  panelCsvs[name] = parseCsv(asText(file.bytes));
  result.outputs[name] = { downloadName: file.name, rows: panelCsvs[name].length - 1, bytes: file.bytes.length,
    bom: file.bytes.subarray(0, 3).toString('hex') === 'efbbbf' };
}

await goto('schedule');
const lookMenu = await menuDownload('look', 'look-menu.csv');
const validationMenu = await menuDownload('val', 'validation-menu.csv');
const xlsxFile = await menuDownload('xlsx', 'all-tables.xlsx');
result.outputs['look-menu.csv'] = { rows: parseCsv(asText(lookMenu.bytes)).length - 1,
  matchesPanel: lookMenu.bytes.equals(fs.readFileSync(path.join(here, 'look-panel.csv'))) };
result.outputs['validation-menu.csv'] = { rows: parseCsv(asText(validationMenu.bytes)).length - 1,
  matchesPanel: validationMenu.bytes.equals(fs.readFileSync(path.join(here, 'validation-panel.csv'))) };

const sheets = await sheetsOf(xlsxFile.bytes);
result.outputs['all-tables.xlsx'] = {
  bytes: xlsxFile.bytes.length,
  sheets: Object.fromEntries(Object.entries(sheets).map(([name, rows]) => [name, rows.length])),
};

const lookRows = panelCsvs['look-panel.csv'].slice(1);
const validationRows = panelCsvs['validation-panel.csv'].slice(1);
const xlsxIssues = sheets['Validation Issues'] || [];
result.checks.csvScope = {
  lookRows: lookRows.length,
  overdueRows: panelCsvs['overdue-panel.csv'].length - 1,
  validationRows: validationRows.length,
  validationAllV26: validationRows.every(row => row[1] === 'V-26'),
  menuParity: result.outputs['look-menu.csv'].matchesPanel && result.outputs['validation-menu.csv'].matchesPanel,
  boms: Object.values(result.outputs).filter(v => v.bom !== undefined).every(v => v.bom),
};
result.checks.xlsxScope = {
  sheetCount: Object.keys(sheets).length,
  issueRows: Math.max(0, xlsxIssues.length - 1),
  issueAllV26: xlsxIssues.slice(1).every(row => row[1] === 'V-26'),
  hasNestedDetail: Object.keys(sheets).some(name => /detail|tooltip/i.test(name)),
  hasExpectedViews: ['PO Look-Ahead', 'Overdue by Stage', 'Validation Issues'].every(name => name in sheets),
};
const normalRows = rows => rows.slice(1).map(row => row.map(value => value == null ? '' : String(value)));
const sumCol = (rows, index) => rows.reduce((sum, row) => sum + (Number(String(row[index]).replace(/,/g, '')) || 0), 0);
const lookXlsx = normalRows(sheets['PO Look-Ahead'] || []);
const overdueXlsx = normalRows(sheets['Overdue by Stage'] || []);
const validationXlsx = normalRows(sheets['Validation Issues'] || []);
result.checks.csvXlsxParity = {
  look: JSON.stringify(lookRows) === JSON.stringify(lookXlsx),
  overdue: JSON.stringify(panelCsvs['overdue-panel.csv'].slice(1)) === JSON.stringify(overdueXlsx),
  validation: JSON.stringify(validationRows) === JSON.stringify(validationXlsx),
  validationIds: validationRows.map(row => row[2]),
};
result.checks.totals = {
  lookInDays: { csv: sumCol(lookRows, 3), xlsx: sumCol(lookXlsx, 3) },
  overdueDays: { csv: sumCol(panelCsvs['overdue-panel.csv'].slice(1), 5), xlsx: sumCol(overdueXlsx, 5) },
};
result.checks.labelScope = {
  filterSummary: result.filters.summary,
  lookVisibleIds: await goto('schedule').then(() => visibleIds('#lookahead .ds-table tbody tr')).then(ids => ids.slice(0, 8)),
};

await goto('schedule');
const png = await download('#scPanel [data-act="dl"]', 'chart.png');
result.outputs['chart.png'] = { bytes: png.bytes.length,
  signature: png.bytes.subarray(0, 8).toString('hex'),
  width: png.bytes.readUInt32BE(16), height: png.bytes.readUInt32BE(20) };

let clipboard = null;
let copyToast = '';
try {
  await page.evaluate(() => {
    const toast = document.querySelector('#toast');
    if (toast) { toast.textContent = ''; toast.className = ''; }
  });
  await page.click('#scPanel [data-act="copy"]');
  await page.waitForFunction(() => {
    const toast = document.querySelector('#toast');
    return toast && toast.classList.contains('show')
      && /copied|download/i.test(toast.textContent || '');
  }, { timeout: 5000 });
  copyToast = (await page.locator('#toast').textContent() || '').trim();
  clipboard = await page.evaluate(async () => {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      if (!item.types.includes('image/png')) continue;
      const blob = await item.getType('image/png');
      return [...new Uint8Array(await blob.arrayBuffer())];
    }
    return null;
  });
} catch (error) { clipboard = { error: error.message }; }
if (Array.isArray(clipboard)) {
  const clipBuffer = Buffer.from(clipboard);
  const clipB64 = clipBuffer.toString('base64');
  fs.writeFileSync(path.join(here, 'clipboard.png'), clipBuffer);
  const pixelParity = await page.evaluate(async ({ a, b }) => {
    const load = data => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = 'data:image/png;base64,' + data;
    });
    const [imageA, imageB] = await Promise.all([load(a), load(b)]);
    if (imageA.width !== imageB.width || imageA.height !== imageB.height) {
      return { sameSize: false, png: [imageA.width, imageA.height], clipboard: [imageB.width, imageB.height] };
    }
    const canvas = document.createElement('canvas');
    canvas.width = imageA.width; canvas.height = imageA.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(imageA, 0, 0);
    const dataA = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imageB, 0, 0);
    const dataB = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let diffPixels = 0;
    for (let i = 0; i < dataA.length; i += 4) {
      if (dataA[i] !== dataB[i] || dataA[i + 1] !== dataB[i + 1]
        || dataA[i + 2] !== dataB[i + 2] || dataA[i + 3] !== dataB[i + 3]) diffPixels++;
    }
    return { sameSize: true, width: imageA.width, height: imageA.height, diffPixels };
  }, { a: png.bytes.toString('base64'), b: clipB64 });
  result.checks.clipboard = { toast: copyToast, bytes: clipboard.length,
    signature: clipBuffer.subarray(0, 8).toString('hex'),
    matchesPngBytes: clipBuffer.equals(png.bytes), pixelParity };
} else {
  result.checks.clipboard = { toast: copyToast, result: clipboard };
}

await page.emulateMedia({ media: 'print' });
result.checks.printVisibility = await page.evaluate(() => {
  const visible = node => {
    if (!node) return false;
    const style = getComputedStyle(node);
    return style.display !== 'none' && style.visibility !== 'hidden';
  };
  const font = node => node ? parseFloat(getComputedStyle(node).fontSize) : 0;
  const chartText = [...document.querySelectorAll('#svg-po text')].filter(visible);
  return {
    filterSummaryVisible: visible(document.querySelector('#filterArea')),
    filterSummary: document.querySelector('#filterArea')?.textContent.trim() || '',
    periodVisible: visible(document.querySelector('#poWinMsg')),
    period: document.querySelector('#poWinMsg')?.textContent.trim() || '',
    forecastNoteVisible: visible(document.querySelector('#po-forecast-note')),
    forecastNote: document.querySelector('#po-forecast-note')?.getAttribute('aria-label') || '',
    chartTextCount: chartText.length,
    minChartFontSize: chartText.length ? Math.min(...chartText.map(font)) : 0,
    periodControlsHidden: !visible(document.querySelector('#poWin .c1-ts-body'))
      && !visible(document.querySelector('#poWin .seg')),
  };
});
await page.screenshot({ path: path.join(here, 'print-filtered.png'), fullPage: true });
await page.pdf({ path: path.join(here, 'print-filtered.pdf'), format: 'A4', landscape: true });
await page.emulateMedia({ media: 'screen' });
result.outputs['print-filtered.png'] = { bytes: fs.statSync(path.join(here, 'print-filtered.png')).size };
result.outputs['print-filtered.pdf'] = { bytes: fs.statSync(path.join(here, 'print-filtered.pdf')).size };

fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + '\n');
await browser.close();
console.log(JSON.stringify({ filters: result.filters, checks: result.checks }, null, 2));
