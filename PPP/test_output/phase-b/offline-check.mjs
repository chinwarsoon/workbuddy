// Phase B browser probe. Opens the original delivery through file:// in offline mode.
// Revision 1.0 | 2026-12-11 | CodeBuddy (AI) | Record workbook load, KPIs, status bar, requests.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ppp = path.resolve(here, '..', '..');
const root = path.resolve(ppp, '..');
const html = path.join(ppp, 'Procurement-Dashboard.html');
const workbook = path.join(ppp, 'TWRP C3B2 - Procurement Package Plan.xlsx');
const pwEntry = path.join(root, 'harness-layout', 'node_modules', 'playwright', 'index.mjs');
const evidence = path.join(root, 'PPP', 'workplan', 'reports', 'PPP-Audit-2026-12-10', 'phase-b-evidence');
fs.mkdirSync(evidence, { recursive: true });

const result = {
  task: 'B2',
  checkedAt: new Date().toISOString(),
  html,
  workbook,
  offlineMode: true,
  requests: [],
  errors: [],
  checks: {},
  limitations: [],
};

function record(name, value, detail) {
  result.checks[name] = { value, detail: detail === undefined ? null : detail };
  console.log(`${name}: ${value}${detail === undefined ? '' : ' | ' + JSON.stringify(detail)}`);
}

let browser;
try {
  const { chromium } = await import(pathToFileURL(pwEntry).href);
  browser = await chromium.launch();
  const context = await browser.newContext();
  await context.setOffline(true);
  const page = await context.newPage();
  page.on('request', r => result.requests.push(r.url()));
  page.on('console', m => { if (m.type() === 'error') result.errors.push('console: ' + m.text()); });
  page.on('pageerror', e => result.errors.push('pageerror: ' + e.message));

  await page.goto(pathToFileURL(html).href);
  record('welcomePickerPresent', (await page.locator('.cw-input').count()) > 0);

  await page.setInputFiles('.cw-input', workbook);
  await page.waitForSelector('#dash:not([hidden])', { timeout: 60000 });
  await page.waitForTimeout(500);

  record('workbookLoaded', await page.isVisible('#dash'));
  const kpis = await page.$$eval('#kpis .kpi .v', els => els.map(e => e.textContent.trim()));
  record('kpiCount', kpis.length, kpis);
  record('statusBarVisible', await page.isVisible('#statusBar'));
  record('statusBarText', (await page.textContent('#statusBar')).trim());

  const network = result.requests.filter(u => /^https?:/i.test(u));
  record('externalNetworkRequests', network.length, network);
  record('consoleOrPageErrors', result.errors.length, result.errors.slice(0, 5));

  await page.screenshot({ path: path.join(evidence, 'offline-loaded.png'), fullPage: true });
} catch (e) {
  result.limitations.push((e.stack || e.message).split('\n').slice(0, 4).join(' | '));
  console.log('PROBE ERROR: ' + e.message);
} finally {
  if (browser) await browser.close();
  fs.writeFileSync(path.join(evidence, 'offline-check.json'), JSON.stringify(result, null, 2));
  console.log('Evidence: ' + path.join(evidence, 'offline-check.json'));
}
