import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const pwEntry = path.resolve(root, 'harness-layout/node_modules/playwright/index.mjs');
const { chromium } = await import(pathToFileURL(pwEntry).href);

const htmlPath = path.resolve(root, 'PPP/Procurement-Dashboard.html');
const baselinePath = path.resolve(root, 'PPP/TWRP C3B2 - Procurement Package Plan.xlsx');
const mockPath = path.join(here, 'mock-second-project.xlsx');
const corruptPath = path.resolve(root, 'MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/variant-corrupt.xlsx');
const outPath = path.join(here, 'results.json');

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await context.setOffline(true);
const page = await context.newPage();
await page.clock.setFixedTime(new Date('2026-12-12T22:00:00+08:00'));
const pageErrors = [];
page.on('pageerror', error => pageErrors.push(error.message));

const workbook = (name, file) => ({
  name,
  mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  buffer: fs.readFileSync(file),
});
const corrupt = { name: 't68-corrupt.xlsx', mimeType: 'application/octet-stream', buffer: fs.readFileSync(corruptPath) };
const text = async selector => {
  const locator = page.locator(selector);
  if (await locator.count() === 0) return '';
  return ((await locator.first().textContent()) || '').replace(/\s+/g, ' ').trim();
};
const waitDash = () => page.waitForSelector('#dash:not(.hidden)', { timeout: 20000 });
const goto = async name => {
  await page.click(`.sb-item[data-page="${name}"]`);
  await page.waitForTimeout(120);
};

const snapshot = async () => ({
  dashVisible: await page.locator('#dash').isVisible(),
  pickerVisible: await page.locator('.cw-choose').isVisible().catch(() => false),
  welcomeError: await page.evaluate(() => [...document.querySelectorAll('.cw-slot')]
    .map(node => node.title || (node.textContent || '').replace(/\s+/g, ' ').trim())
    .filter(value => /could not be read|✗/.test(value))
    .join(' | ')),
  projectTitle: await text('#projTitle'),
  dashboardTitle: await text('#dashTitle'),
  meta: await text('#metaLine'),
  status: await text('#statusBar'),
  kpiTotal: await text('#kpis .kpi:first-child .v'),
  warnCount: await text('#warnCount'),
  banner: await text('#errBanner'),
  filterSummary: await text('#filterArea'),
});

const checkPackageId = async expectedId => {
  await goto('quality');
  await page.selectOption('#vCodeFilter', 'V-26');
  await page.waitForTimeout(120);
  const rows = await page.locator('#vtable tbody tr').evaluateAll(nodes => nodes
    .map(node => (node.textContent || '').replace(/\s+/g, ' ').trim())
    .filter(Boolean));
  await page.selectOption('#vCodeFilter', '');
  await goto('overview');
  return { expectedId, found: rows.some(row => row.includes(expectedId)), rows };
};

const checkCategory = async () => {
  await page.click('#tfBtn');
  const value = 'Building Service Work Package';
  await page.locator('.tf-cat').evaluateAll((nodes, wanted) => nodes.forEach(node => {
    node.checked = node.dataset.cat === wanted;
  }), value);
  await page.locator(`.tf-cat[data-cat="${value}"]`).evaluate(node => {
    node.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(120);
  const count = Number(await text('#kpis .kpi:first-child .v'));
  const summary = await text('#filterArea');
  await page.click('#tfReset');
  await page.waitForTimeout(100);
  await page.keyboard.press('Escape');
  return { value, count, summary };
};

const inspectLoaded = async expectedId => {
  const state = await snapshot();
  return { ...state, packageId: await checkPackageId(expectedId), category: await checkCategory() };
};

const reopenAndLoad = async (name, file, expectedId) => {
  await page.click('#loadBtn');
  await page.locator('.cw-choose').waitFor({ state: 'visible', timeout: 10000 });
  const reopened = await snapshot();
  await page.locator('.cw-input').setInputFiles(workbook(name, file));
  await waitDash();
  await page.waitForTimeout(250);
  return { reopened, loaded: await inspectLoaded(expectedId) };
};

const result = { started: new Date().toISOString(), pageErrors, steps: {} };

await page.goto(pathToFileURL(htmlPath).href);

await page.locator('.cw-input').setInputFiles(corrupt);
await page.waitForFunction(() => [...document.querySelectorAll('.cw-slot')]
  .some(node => /could not be read|✗/.test((node.title || '') + ' ' + (node.textContent || ''))),
null, { timeout: 10000 });
result.steps.corrupt = await snapshot();

await page.locator('.cw-input').setInputFiles(workbook('t68-baseline-renamed.xlsx', baselinePath));
await waitDash();
await page.waitForTimeout(250);
result.steps.baselineFirst = await inspectLoaded('MR-PM-0007');

result.steps.mockProject = await reopenAndLoad('t68-mock-project.xlsx', mockPath, 'MOCK-MR-PM-0007');
result.steps.baselineAgain = await reopenAndLoad('t68-baseline-again.xlsx', baselinePath, 'MR-PM-0007');

result.finished = new Date().toISOString();
fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + '\n');
await browser.close();
console.log(JSON.stringify(result, null, 2));
