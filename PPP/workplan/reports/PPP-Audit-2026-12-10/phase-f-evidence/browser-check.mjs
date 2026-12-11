// Revision 1.0 | 2026-12-11 | Codex | Verify the audited PPP delivery in Chromium.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

const directory = path.dirname(fileURLToPath(import.meta.url));
const ppp = path.resolve('PPP');
const url = pathToFileURL(path.join(ppp, 'Procurement-Dashboard.html')).href;
const workbook = path.join(ppp, 'TWRP C3B2 - Procurement Package Plan.xlsx');
const expected = JSON.parse(await readFile(path.join(directory, 'workbook-results.json'), 'utf8'));
const date = new Date(`${expected.asOf}T12:00:00+08:00`);
const browser = await chromium.launch();
const result = { started: new Date().toISOString(), asOf: expected.asOf, zone: 'Asia/Singapore', checks: {}, errors: [] };
const screenDir = path.join(directory, 'screenshots');
const downloadDir = path.join(directory, 'downloads');
await Promise.all([mkdir(screenDir, { recursive: true }), mkdir(downloadDir, { recursive: true })]);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const themes = ['light', 'dark', 'sky', 'ocean', 'presentation', 'contrast'];
const pages = ['overview', 'schedule', 'overdue', 'quality', 'reference'];

async function setup(options = {}) {
  const context = await browser.newContext({ timezoneId: 'Asia/Singapore', viewport: { width: 1440, height: 900 },
    acceptDownloads: true, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(4500);
  await page.clock.setFixedTime(date);
  page.on('pageerror', error => result.errors.push(error.message));
  await page.goto(url);
  await page.locator('.cw-input').waitFor({ state: 'attached' });
  return page;
}

async function pick(page, payload = workbook) {
  await page.locator('.cw-input').setInputFiles(payload);
  await page.locator('#dash').waitFor({ state: 'visible' });
}

async function select(page, id) {
  const nav = page.locator(`.sb-item[data-page="${id}"]`);
  if (await nav.isVisible()) await nav.click();
  else {
    const toggle = page.locator('[data-shell-toggle="left-sidebar"]').first();
    if (await toggle.isVisible()) await toggle.click();
    if (await nav.isVisible()) await nav.click();
    else return false;
  }
  return (await nav.getAttribute('class')).includes('active');
}

async function check(name, run) {
  try {
    result.checks[name] = await run();
    console.log(name, 'recorded');
  } catch (error) {
    result.checks[name] = { blocked: error.message.split('\n')[0] };
    console.log(name, result.checks[name].blocked);
  }
}

async function download(page, locator, tag, save = true) {
  const pending = page.waitForEvent('download', { timeout: 2400 }).catch(() => null);
  await locator.click();
  const file = await pending;
  const toast = await page.locator('#toast').innerText();
  if (!file) return { downloaded: false, toast };
  const data = await readFile(await file.path());
  const rawName = file.suggestedFilename();
  const fileName = `${tag}${path.extname(rawName)}`;
  if (save) await writeFile(path.join(downloadDir, fileName), data);
  return { downloaded: true, name: rawName, file: save ? fileName : null, sha256: sha(data), size: data.length, toast,
    signature: data.subarray(0, 8).toString('hex') };
}

async function clickMenuExport(page, flavor, save = true) {
  await page.locator('#exportBtn').click();
  return download(page, page.locator(`#exportMenu [data-export="${flavor}"]`), `menu-${flavor}`, save);
}

async function theme(page, key) {
  await page.locator('#settingsBtn').click();
  await page.locator(`[data-theme-opt="${key}"]`).click();
  await page.getByRole('button', { name: 'Close settings' }).click();
  await page.waitForTimeout(350);
}

async function liveTable(locator) {
  return locator.evaluate(root => {
    const table = [...root.querySelectorAll('table')].find(t => t.tBodies.length);
    return [...(table?.tBodies[0]?.rows || [])].filter(row => !row.hidden).map(row =>
      [...row.cells].filter(c => !c.classList.contains('ds-gut')).map(cell => cell.textContent.trim()));
  });
}

let page;
try {
  page = await setup();
  await pick(page);
  await check('overview', async () => {
    const values = await page.locator('#kpis .kpi .v').allTextContents();
    const card = page.locator('#kpis .kpi').first();
    await card.focus();
    const kpiDetail = await page.locator('.chart-tip[aria-hidden="false"]').allTextContents();
    const category = Object.keys(expected.categoryCounts)[0];
    await page.locator('#tfBtn').click();
    const master = page.locator('#tfAll');
    await master.uncheck();
    const deselectedKpi = await page.locator('#kpis .kpi .v').first().innerText();
    const matching = page.locator('#tfPanel label').filter({ hasText: category }).locator('input').first();
    await matching.check();
    const narrowed = await page.locator('#kpis .kpi .v').first().innerText();
    await master.check();
    await page.locator('#tfBtn').click();
    await page.locator('#searchBtn').click();
    await page.locator('#searchCol').selectOption('packageNo');
    await page.locator('#searchInput').fill(expected.sample['Package No.']);
    await page.locator('#searchGo').click();
    const searchCount = await page.locator('#kpis .kpi .v').first().innerText();
    if (!(await page.locator('#searchInput').isVisible())) await page.locator('#searchBtn').click();
    await page.locator('#searchInput').fill('no-ppp-record-expected');
    await page.locator('#searchGo').click();
    const empty = await page.locator('#kpis .kpi .v').first().innerText();
    if (!(await page.locator('#searchInput').isVisible())) await page.locator('#searchBtn').click();
    await page.locator('#searchInput').fill('');
    await page.locator('#searchGo').click();
    await page.keyboard.press('Escape');
    return { values, expected: expected.kpi, kpiDetail, category, narrowed, expectedCategory: expected.categoryCounts[category],
      deselectedKpi, searchCount, empty, reset: await page.locator('#kpis .kpi .v').first().innerText() };
  });
  await check('schedule', async () => {
    await select(page, 'schedule');
    await page.locator('[data-c1preset="All"]').click();
    const chart = await page.locator('#svg-po').evaluate(svg => ({
      monthly: [...svg.querySelectorAll('.po-band')].map(band => {
        const partial = document.createElement('template');
        partial.innerHTML = band.dataset.tip;
        return [partial.content.querySelector('.tt-h').textContent,
          ...[...partial.content.querySelectorAll('.tt-r b')].map(node => Number(node.textContent))];
      }),
      cumulative: [...svg.querySelectorAll('circle[data-series][data-value]')].map(n => [n.dataset.month, n.dataset.series, Number(n.dataset.value)]),
    }));
    const band = page.locator('#svg-po .po-band').nth(5);
    await band.hover();
    const hover = await page.locator('#svg-po .sc-hover-band').evaluate(node => Number(node.getAttribute('width')) > 0);
    const look = {};
    for (const n of [1, 2, 3, 4, 6]) {
      await page.locator(`#lookWin [data-t="${n}"]`).click();
      look[n] = { summary: await page.locator('#lookSub').innerText(), rows: await liveTable(page.locator('#lookahead')) };
    }
    await page.locator('#lookWin [data-t="3"]').click();
    return { chart, hover, look };
  });
  await check('overdue', async () => {
    await select(page, 'overdue');
    const checks = {};
    for (const stage of ['mr', 'po', 'vd', 'fat', 'ros']) {
      await page.locator(`#ovlFilter [data-t="${stage}"]`).click();
      checks[stage] = { summary: await page.locator('#ovlSub').innerText(), rows: await liveTable(page.locator('#ovlList')) };
    }
    await page.locator('#ovlFilter [data-t="mr"]').click();
    const drill = page.locator('#ovlList .drill-btn').first();
    await drill.focus();
    await page.keyboard.press('Enter');
    return { stages: checks, keyboardDrill: await drill.getAttribute('aria-expanded'),
      detail: (await page.locator('#ovlList tr.sub:not([hidden])').first().innerText()).slice(0, 700) };
  });
  await check('validationAndReference', async () => {
    await select(page, 'quality');
    const rules = await liveTable(page.locator('#vrefPanel'));
    const issues = await liveTable(page.locator('#vissPanel'));
    await select(page, 'reference');
    return { rules, issues, benchmark: await liveTable(page.locator('#benchTable')) };
  });
  await check('downloads', async () => {
    const downloads = {};
    for (const [id, controls] of [
      ['schedule', ['lookExport']], ['overdue', ['ovlExport']], ['quality', ['vrefExport', 'vExport']], ['reference', ['benchExport']],
    ]) {
      await select(page, id);
      for (const control of controls) downloads[control] = await download(page, page.locator(`#${control}`), control);
    }
    await select(page, 'schedule');
    downloads.menuLook = await clickMenuExport(page, 'look');
    await select(page, 'quality');
    downloads.menuValidation = await clickMenuExport(page, 'val');
    downloads.menuWorkbook = await clickMenuExport(page, 'xlsx');
    await page.locator('#tfBtn').click();
    await page.locator('#tfAll').uncheck();
    const category = Object.keys(expected.categoryCounts)[0];
    await page.locator('#tfPanel label').filter({ hasText: category }).locator('input').first().check();
    await page.locator('#tfBtn').click();
    downloads.filtered = await download(page, (await page.locator('#exportBtn').click(), page.locator('#exportMenu [data-export="xlsx"]')), 'filtered-workbook');
    await page.locator('#tfBtn').click();
    await page.locator('#tfAll').check();
    await page.locator('#tfBtn').click();
    return downloads;
  });
  await check('visuals', async () => {
    const sizes = {};
    for (const [key, width, height] of [['desktop', 1560, 960], ['tablet', 1024, 900], ['mobile', 430, 880]]) {
      await page.setViewportSize({ width, height });
      sizes[key] = {};
      for (const id of pages) {
        const selected = await select(page, id);
        const visible = await page.locator('section[data-page]:visible').count();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        await page.screenshot({ path: path.join(screenDir, `${key}-${id}.png`) });
        sizes[key][id] = { selected, visibleSections: visible, overflow };
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    return sizes;
  });
  await check('settings', async () => {
    await theme(page, 'sky');
    await page.locator('#settingsBtn').click();
    const font = page.locator('#fontScaleSel');
    const layoutControl = await page.locator('[data-setting="layout"]').count();
    const sizes = {};
    for (const value of ['small', 'normal', 'large']) {
      await font.selectOption(value);
      sizes[value] = await page.locator('body').getAttribute('data-font-scale');
    }
    await page.getByRole('button', { name: 'Close settings' }).click();
    await page.reload();
    const persisted = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, font: document.body.dataset.fontScale }));
    await pick(page);
    await page.locator('#settingsBtn').click();
    await page.locator('#fontScaleSel').selectOption('normal');
    await page.getByRole('button', { name: 'Close settings' }).click();
    return { sizes, persisted, layoutControl };
  });
  await check('themeExports', async () => {
    await select(page, 'schedule');
    const evidence = {};
    // Capture the clipboard payload through the same browser API that the button invokes.
    await page.evaluate(() => {
      window.auditClipboard = [];
      Object.defineProperty(navigator, 'clipboard', { configurable: true,
        value: { write: async items => {
          const blob = await items[0].getType('image/png');
          window.auditClipboard.push([...new Uint8Array(await blob.arrayBuffer())]);
        } } });
    });
    for (const key of themes) {
      await theme(page, key);
      const chart = page.locator('#svg-po');
      await chart.evaluate(svg => {
        window.auditExportSvg = [];
        const original = XMLSerializer.prototype.serializeToString;
        if (!window.auditSerializerInstalled) {
          XMLSerializer.prototype.serializeToString = function (node) {
            const markup = original.call(this, node);
            if (node.nodeName.toLowerCase() === 'svg') window.auditExportSvg.push(markup);
            return markup;
          };
          window.auditSerializerInstalled = true;
        }
      });
      await chart.locator('.po-band').nth(5).hover();
      const hoverWidth = Number(await chart.locator('.sc-hover-band').getAttribute('width'));
      const png = await download(page, page.locator('[data-act="dl"][data-svg="svg-po"]'), `po-${key}`);
      await page.locator('[data-act="copy"][data-svg="svg-po"]').click();
      await page.waitForFunction(() => window.auditClipboard.length > 0);
      const capture = await page.evaluate(() => ({
        image: window.auditClipboard.shift(),
        serializations: window.auditExportSvg.map(svg => ({ hasBand: /class="[^"]*(chart-snap|sc-hover-band|po-band)/.test(svg), labels: svg.includes('Cum. Plan') })),
      }));
      const clipboard = Buffer.from(capture.image);
      await writeFile(path.join(downloadDir, `clipboard-${key}.png`), clipboard);
      await chart.locator('.po-band').nth(5).hover();
      await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
      const print = await page.evaluate(() => {
        const shown = selector => {
          const node = document.querySelector(selector);
          return !!node && node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden';
        };
        return { period: shown('#poWinMsg'), pngAction: shown('[data-act="dl"][data-svg="svg-po"]'),
          band: shown('#svg-po .sc-hover-band'), snap: shown('#svg-po .chart-snap'),
          reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches };
      });
      await page.pdf({ path: path.join(downloadDir, `print-${key}.pdf`), printBackground: true, format: 'A4', landscape: true });
      await page.emulateMedia({ media: 'screen', reducedMotion: 'no-preference' });
      await page.screenshot({ path: path.join(screenDir, `theme-${key}.png`) });
      evidence[key] = { hoverWidth, png, clipboardSha: sha(clipboard), clipboardSize: clipboard.length,
        clipboardMatchesPng: png.sha256 === sha(clipboard), serializations: capture.serializations, print };
    }
    return evidence;
  });
  await check('reopenDropRecovery', async () => {
    const out = {};
    await page.locator('#loadBtn').click();
    out.reopened = await page.locator('.cw-dropbox, .cw-input').count() > 0 && !await page.locator('#dash').isVisible();
    for (const [label, payload] of [
      ['invalid', { name: 'invalid.xlsx', mimeType: 'application/octet-stream', buffer: Buffer.from('not a workbook') }],
      ['missingCode', path.join(directory, 'missing-code.xlsx')],
      ['emptyPackages', path.join(directory, 'empty-packages.xlsx')],
    ]) {
      await page.locator('.cw-input').setInputFiles(payload);
      await page.waitForTimeout(450);
      out[label] = { shellVisible: await page.locator('#dash').isVisible(), message: (await page.locator('#welcome').innerText()).slice(-650) };
    }
    const bytes = [...await readFile(workbook)];
    await page.evaluate(bytes => {
      const transfer = new DataTransfer();
      transfer.items.add(new File([new Uint8Array(bytes)], 'renamed-ppp.xlsx'));
      document.body.dispatchEvent(new DragEvent('drop', { dataTransfer: transfer, bubbles: true, cancelable: true }));
    }, bytes);
    await page.locator('#dash').waitFor({ state: 'visible' });
    out.recoveredByDrop = (await page.locator('#kpis .kpi .v').first().innerText()) === expected.kpi[0];
    await page.locator('#loadBtn').click();
    await pick(page, path.join(directory, 'date-boundaries.xlsx'));
    await select(page, 'schedule');
    await page.locator('#lookWin [data-t="3"]').click();
    out.boundaries = { banner: await page.locator('#errBanner').innerText(), rows: (await liveTable(page.locator('#lookahead'))).map(r => [r[0], r[2]]),
      summary: await page.locator('#lookSub').innerText() };
    return out;
  });
  await check('touch', async () => {
    const mobile = await setup({ viewport: { width: 430, height: 880 }, hasTouch: true, isMobile: true });
    try {
      await pick(mobile);
      const toggle = mobile.locator('[data-shell-toggle="left-sidebar"]').first();
      if (await toggle.isVisible()) await toggle.tap();
      const nav = mobile.locator('.sb-item[data-page="overdue"]');
      const navigationVisible = await nav.isVisible();
      if (navigationVisible) await nav.tap();
      const drill = mobile.locator('#ovlList .drill-btn').first();
      if (await drill.isVisible()) await drill.tap();
      return { navigationVisible, selected: (await nav.getAttribute('class')).includes('active'),
        tappedDrill: await drill.isVisible() ? await drill.getAttribute('aria-expanded') : null };
    } finally {
      await mobile.context().close();
    }
  });
} finally {
  await browser.close();
  result.finished = new Date().toISOString();
  await writeFile(path.join(directory, 'browser-results.json'), JSON.stringify(result, null, 2) + '\n');
}
