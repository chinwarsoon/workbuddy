/* Layer 3 - built-artifact test (spec §3.9/§3.8.5, T8.8.14).
 * 1. Static checks on Procurement-Dashboard.html: one inline script, no local or external
 *    reference, no import, no fetch, and the script parses.
 * 2. Render the BUILT script in a Node vm with a DOM stub and compare its KPI cards with the
 *    ground truth from deriveView (src import).
 * 3. Open the file from file:// in Chromium when playwright is available, load the workbook and
 *    compare the rendered KPI values with the same ground truth.
 * Run: node test/test_build.mjs
 * Revision 1.15 - 2026-12-12 - Codex: Verify that chart and split-table resize failures report and recover.
 * Revision 1.14 - 2026-12-12 - Codex: Verify the shared 32 px issue pager button height.
 * Revision 1.13 - 2026-12-12 - Codex: Verify measured PO Schedule month-label spacing.
 * Revision 1.12 - 2026-12-12 - Codex: Verify empty CSV visibility, split column IDs and chart focus.
 * Revision 1.11 - 2026-12-12 - Codex: Verify the forecast note fits on one line.
 * Revision 1.10 - 2026-12-12 - Codex: Verify package counts stay the same when the chart period changes.
 * Revision 1.9 - 2026-12-12 - Codex: Verify the full date range beside I-173 forecast totals.
 * Revision 1.8 - 2026-12-12 - Codex: Verify I-173 forecast counts in the chart and its exports.
 * Revision 1.7 - 2026-12-12 - Codex: Check I-172 calendar cutoffs, visible rows and CSV rows in the standalone.
 * Revision 1.6 - 2026-12-11 - Codex: Verify Welcome load, visible row stripes and the export notification.
 * Revision 1.5 - 2026-12-11 - Codex: Verify Batch 3 KPI and Schedule reflow and exports.
 * Revision 1.0 - 2026-10-30 - opencode (AI): first build layer (P4).
 * Revision 1.1 - 2026-11-01 - opencode (AI): P6.3. Asserts the 72 px two-line KPI card and the canonical .btn-secondary CSV actions.
 * Revision 1.2 - 2026-12-04 - CodeBuddy (AI): I-143 — five-page routing, a Reference-page check,
 *   and two separate validation panels replace the old four-page and stacked-card assertions.
 * Revision 1.4 - 2026-12-11 - Codex: I-157 to I-159. Check menu CSV parity, XLSX scope and empty selection.
 * Revision 1.3 - 2026-12-04 - CodeBuddy (AI): P10-04…P10-09 — static reference checks inspect
 *   markup only; the VM stub runs CommonWelcome; the browser loads .cw-input; six themes and the
 *   ppp-theme key are asserted; the submit colour follows the active accent token.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseXlsx } from '../src/xlsx-reader.mjs';
import { buildModel, validate } from '../src/pipeline.mjs';
import { deriveView } from '../src/render.mjs';

let pass = 0, fail = 0, skip = 0;
const ok = (n, c, d = '') => { if (c) { pass++; console.log('  PASS  ' + n + (d ? '  (' + d + ')' : '')); } else { fail++; console.log('  FAIL  ' + n + (d ? '  (' + d + ')' : '')); } };
const info = m => console.log('  INFO  ' + m);

const HTML = path.resolve('Procurement-Dashboard.html');
const XLSX = path.resolve('TWRP C3B2 - Procurement Package Plan.xlsx');
const html = fs.readFileSync(HTML, 'utf8');
const scriptBlocks = [...html.matchAll(/<script\b[^>]*>/gi)];
const scriptCode = (html.match(/<script>([\s\S]*)<\/script>/) || [])[1] || '';
const markup = html.replace(/<script>[\s\S]*<\/script>/, '');

console.log('='.repeat(72));
console.log('A. artifact shape (spec §3.9)');
console.log('='.repeat(72));
ok('the file exists and is not empty', html.length > 100000, html.length + ' bytes');
ok('exactly one script block', scriptBlocks.length === 1 && (html.match(/<\/script>/g) || []).length === 1, String(scriptBlocks.length));
ok('the script is inline (no src)', !/<script[^>]*\ssrc\s*=/i.test(html));
ok('no ES import statement in the script', !/^\s*import\s/m.test(scriptCode) && !/\bfrom\s+['"]\.{1,2}\//.test(scriptCode));
ok('no dynamic import or fetch', !/\bimport\s*\(/.test(scriptCode) && !/\bfetch\s*\(/.test(scriptCode) && !/XMLHttpRequest/.test(scriptCode));
const localHref = [...markup.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map(m => m[1])
  .filter(v => !/^(#|data:|https?:|mailto:)/i.test(v));
ok('no local href/src reference', localHref.length === 0, localHref.join(', ') || 'none');
const https = [...markup.matchAll(/https?:\/\/[^\s"'<>]+/gi)].map(m => m[0]);
const nonSvg = https.filter(u => !/^http:\/\/www\.w3\.org\/2000\/svg$/.test(u));
ok('no external http(s) reference except the SVG namespace', nonSvg.length === 0, nonSvg.join(', ') || 'none');
ok('no CDN font or stylesheet', !/fonts\.(googleapis|gstatic)|cdnjs|unpkg|jsdelivr/i.test(html));
ok('no module script tag', !/<script[^>]*type\s*=\s*["']module/i.test(html));
try { new vm.Script(scriptCode, { filename: 'built.js' }); ok('the built script parses', true); }
catch (e) { ok('the built script parses', false, e.message); }

console.log('='.repeat(72));
console.log('B. built artifact renders the same KPI values as the source pipeline');
console.log('='.repeat(72));
const raw = fs.readFileSync(XLSX);
const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
const wb = await parseXlsx(buf);
const bm = buildModel(wb, path.basename(XLSX));
const report = validate(bm.model.packages, bm.vctx);
const state = { report, filter: { cats: null }, chartView: { packages: 'status', data: 'dqByRule' },
  prefs: { chartType: {}, poBars: true }, poWin: { from: 0, to: 0, _n: 0 }, ui: { typeFilterBound: false } };
const gt = deriveView(bm.model, state);

const els = new Map();
function makeEl(id) {
  const cl = new Set();
  return { id, style: {}, dataset: {}, value: '', _html: '', _text: '', hidden: false,
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {}, removeEventListener() {}, appendChild(n) { return n; }, removeChild() {},
    insertBefore() {}, setAttribute() {}, getAttribute() { return null; }, removeAttribute() {},
    querySelector(s) { return makeEl('q:' + s); }, querySelectorAll() { return []; }, closest() { return null; },
    click() {}, focus() {}, remove() {}, getBoundingClientRect() { return { width: 1, height: 1, top: 0, left: 0 }; },
    get ownerDocument() { return documentStub; },
    get innerHTML() { return this._html; }, set innerHTML(v) { this._html = String(v); },
    get textContent() { return this._text; }, set textContent(v) { this._text = String(v); } };
}
const getEl = id => { if (!els.has(id)) els.set(id, makeEl(id)); return els.get(id); };
const documentStub = { getElementById: getEl, createElement: t => makeEl(t), querySelector: s => getEl('sel:' + s),
  querySelectorAll: () => [], addEventListener() {}, body: makeEl('body'), documentElement: makeEl('html'),
  head: makeEl('head'), readyState: 'complete', title: 'test' };
const ls = {};
const sandbox = { document: documentStub,
  window: { addEventListener() {}, scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), devicePixelRatio: 1 },
  localStorage: { getItem: k => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; } },
  navigator: { clipboard: {}, userAgent: 'node' }, setTimeout, clearTimeout, setInterval, clearInterval,
  console, TextDecoder, TextEncoder, Blob, URL: Object.assign(Object.create(URL), { createObjectURL: () => 'blob:x', revokeObjectURL() {} }),
  DecompressionStream, atob, btoa, crypto, location: { href: 'file:///built.html' } };
sandbox.self = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const closeIdx = scriptCode.lastIndexOf('})();');
const hooked = scriptCode.slice(0, closeIdx) + 'globalThis.__H={buildDashboard,render,lookCsvRows,STATE};' + scriptCode.slice(closeIdx);
try {
  vm.runInContext(hooked, sandbox, { filename: 'built.js' });
  sandbox.__H.buildDashboard(wb, path.basename(XLSX));
  const kpiHtml = getEl('kpis')._html;
  const values = [...kpiHtml.matchAll(/<div class="v">([^<]*)<\/div>/g)].map(m => m[1]);
  ok('the built page renders six KPI cards', values.length === 6, values.join(' | '));
  ok('built KPI values equal deriveView', JSON.stringify(values) === JSON.stringify(gt.kpis.map(k => String(k.v))),
    values.join(' | ') + '  vs  ' + gt.kpis.map(k => k.v).join(' | '));
  ok('the built status bar is written', getEl('statusBar')._html.includes('Workbook loaded') && getEl('statusBar')._html.includes('PPP Dashboard v'));
  ok('the built validation panel reports the same warning count', getEl('vchips')._html.includes(String(gt.issues.counts.warning)));
  ok('the built page keeps #dash visible after load', !getEl('dash').classList.contains('hidden'));

  const poState = sandbox.__H.STATE;
  const hasForecastNote = (recorded, plan) => getEl('poChart')._html.includes(
    'id="po-forecast-note" aria-label="Forecast dates by package. PO Forecast entered: '+recorded+'. Using PO Plan: '+plan+'"');
  ok('I-173: workbook has 14 recorded forecasts and 115 plan-date substitutions',
    hasForecastNote(14, 115));
  const recordedPackage = poState.model.packages.find(pkg => pkg.poForecast && pkg.packageNo);
  poState.searchField = 'packageNo';
  poState.search = recordedPackage.packageNo;
  sandbox.__H.render();
  ok('I-173: a filtered package with a forecast contributes only to recorded forecasts', hasForecastNote(1, 0));
  poState.search = 'MR-D-0002';
  sandbox.__H.render();
  ok('I-173: MR-D-0002 contributes only a plan-date substitution', hasForecastNote(0, 1));
  const fullEnd = poState.poWin.to;
  poState.poWin.to = poState.view.panels.po.months.indexOf('2026-10');
  sandbox.__H.render();
  ok('I-173: a filtered fallback after the selected end month still contributes to the package count', hasForecastNote(0, 1));
  poState.poWin.to++;
  sandbox.__H.render();
  ok('I-173: extending the end month leaves the package count the same', hasForecastNote(0, 1));
  poState.search = '';
  poState.searchField = 'all';
  poState.poWin.to = fullEnd;

  // Use the VM's own Date constructor for workbook dates and the fixed local clock.
  vm.runInContext(`const SystemDate = Date;
    globalThis.Date = new Proxy(SystemDate, {
      construct(target, args) { return new target(...(args.length ? args : globalThis.auditToday)); }
    });`, sandbox);
  sandbox.auditToday = [2027, 0, 31];
  sandbox.__H.STATE.prefs.chartType.look = '1';
  sandbox.__H.render();
  const marchIds = ['MR-C-0013', 'MR-PI-0052', 'MR-PI-0053'];
  const actualLook = sandbox.__H.STATE.view.panels.look;
  ok('I-172: supplied workbook excludes all three March packages', marchIds.every(id =>
    sandbox.__H.STATE.model.packages.some(pkg => pkg.packageNo === id) &&
    !actualLook.list.some(pkg => pkg.packageNo === id)));

  const cutoffs = [
    [[2027, 0, 31], 1, [2027, 1, 28], '2027-02-28'],
    [[2028, 0, 31], 1, [2028, 1, 29], '2028-02-29'],
    [[2028, 1, 29], 1, [2028, 2, 29], '2028-03-29'],
    [[2027, 11, 31], 2, [2028, 1, 29], '2028-02-29'],
    [[2027, 0, 31], 3, [2027, 3, 30], '2027-04-30'],
    [[2027, 9, 31], 4, [2028, 1, 29], '2028-02-29'],
    [[2027, 4, 31], 6, [2027, 10, 30], '2027-11-30'],
  ];
  for (const [today, horizon, cutoff, expectedDate] of cutoffs) {
    sandbox.auditToday = today;
    sandbox.auditCutoff = cutoff;
    sandbox.__H.STATE.prefs.chartType.look = String(horizon);
    vm.runInContext(`{
      const template = __H.STATE.model.packages[0];
      const due = new Date(...auditCutoff);
      const after = new Date(...auditCutoff);
      after.setDate(after.getDate() + 1);
      __H.STATE.model.packages = [
        { ...template, id: 'cutoff', title: 'Due on cutoff', poPlan: due, poActual: null },
        { ...template, id: 'after', title: 'Due after cutoff', poPlan: after, poActual: null },
        { ...template, id: 'issued', title: 'Already issued', poPlan: due, poActual: new Date() },
      ];
    }`, sandbox);
    sandbox.__H.render();
    const visible = [...getEl('lookahead')._html.matchAll(/<th scope="row">([^<]+)<\/th>/g)].map(match => match[1]);
    const rows = sandbox.__H.lookCsvRows(sandbox.__H.STATE.view.panels.look).slice(1);
    ok('I-172: exact visible and CSV rows at ' + expectedDate + ' (' + horizon + 'm)',
      visible.length === 1 && visible[0] === 'Due on cutoff' &&
      rows.length === 1 && rows[0][0] === visible[0] && rows[0][2] === expectedDate);
  }
} catch (e) {
  ok('the built script runs', false, (e.stack || e.message).split('\n').slice(0, 3).join(' | '));
}

console.log('='.repeat(72));
console.log('C. file:// browser check (Chromium)');
console.log('='.repeat(72));
const pwEntry = path.resolve('..', 'harness-layout', 'node_modules', 'playwright', 'index.mjs');
let chromium = null;
try { if (fs.existsSync(pwEntry)) chromium = (await import(pathToFileURL(pwEntry).href)).chromium; }
catch (e) { info('playwright import failed: ' + e.message); }
if (!chromium) {
  skip++;
  info('SKIP: playwright not available - run the harness in harness-layout for the browser tier');
} else {
  const errors = [];
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.context().setOffline(true);
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    await page.goto(pathToFileURL(HTML).href);
    await page.evaluate(() => {
      window.welcomeLoad = { phases: [], disabled: true, helpBlocked: true, openFocused: false };
      const root = document.querySelector('#welcome');
      new MutationObserver(() => {
        const state = window.welcomeLoad;
        const active = root.querySelector('[aria-busy="true"] .is-running');
        if (active) {
          const phase = active.textContent.trim();
          if (!state.phases.includes(phase)) {
            state.phases.push(phase);
            const buttons = [...root.querySelectorAll('button')];
            state.disabled &&= buttons.length > 0 && buttons.every(button => button.disabled);
            root.querySelector('.cw-help').dispatchEvent(new MouseEvent('click', { bubbles: true }));
            state.helpBlocked &&= !document.querySelector('.help-modal:not([hidden]) #helpTitle');
          }
        }
        const open = root.querySelector('.cw-open:not(:disabled)');
        state.openFocused ||= !!open && open === document.activeElement;
      }).observe(root, { childList: true, subtree: true, attributes: true });
    });
    await page.setInputFiles('.cw-input', XLSX);
    await page.waitForSelector('#dash:not([hidden])', { timeout: 60000 });
    await page.waitForTimeout(500);
    const welcomeLoad = await page.evaluate(() => window.welcomeLoad);
    ok('Batch 4: every Welcome button is disabled in all three load phases',
      welcomeLoad.phases.length === 3 && welcomeLoad.disabled && welcomeLoad.helpBlocked, JSON.stringify(welcomeLoad));
    ok('Batch 4: Open now receives focus during the success hold', welcomeLoad.openFocused);
    await page.click('.sb-item[data-page="overdue"]');
    const readStripe = () => page.locator('#ovlList tr.expandable').evaluateAll(rows =>
      rows.slice(0, 6).map(row => getComputedStyle(row).backgroundColor));
    const stripes = await readStripe();
    await page.locator('#ovlList .drill-btn').first().click();
    const detailOpen = await page.locator('#ovlList tr.sub:not([hidden])').first().isVisible();
    await page.mouse.move(4, 4);
    const expandedStripes = await readStripe();
    ok('Batch 4: visible Overdue rows alternate with the detail closed or expanded',
      detailOpen && stripes.length === 6 && stripes[0] !== stripes[1]
      && stripes.every((color, i) => color === stripes[i % 2] && color === expandedStripes[i]),
      JSON.stringify({ stripes, expandedStripes }));
    await page.click('.sb-item[data-page="overview"]');
    const dom = await page.$$eval('#kpis .kpi .v', els => els.map(e => e.textContent.trim()));
    ok('file:// load renders the KPI cards', dom.length === 6, dom.join(' | '));
    ok('file:// KPI values equal deriveView', JSON.stringify(dom) === JSON.stringify(gt.kpis.map(k => String(k.v))), dom.join(' | '));
    ok('file:// load has no console error', errors.length === 0, errors.slice(0, 2).join(' | '));
    ok('file:// status bar is visible', await page.isVisible('#statusBar'));
    /* §5 KPI card: 72 px, exactly two lines, no sub-status line, status strip from a class. */
    const kpi = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('#kpis .kpi')];
      return {
        n: cards.length,
        heights: cards.map(c => c.getBoundingClientRect().height),
        lines: cards.map(c => c.children.length),
        subs: document.querySelectorAll('#kpis .s').length,
        classes: cards.map(c => c.className),
        strip: getComputedStyle(cards[1]).borderTopColor,
        value: getComputedStyle(cards[1].querySelector('.v')).fontSize,
      };
    });
    ok('§5: every KPI card is 72 px high', kpi.heights.every(h => Math.abs(h - 72) < 0.5), kpi.heights.join(','));
    ok('§5: every KPI card has exactly two lines', kpi.lines.every(n => n === 2), kpi.lines.join(','));
    ok('§5: no KPI sub-status line', kpi.subs === 0, String(kpi.subs));
    ok('§5: KPI status class drives the top strip', kpi.classes.some(c => /kpi (ok|amb|warn|muted|err)/.test(c)) && kpi.strip !== 'rgb(30, 136, 229)', kpi.classes.join(' | '));
    /* §7.1 A3: one canonical text-action class; no parallel .csv-btn. */
    const a3 = await page.evaluate(() => ({
      csv: document.querySelectorAll('[data-act="csv"]').length,
      legacy: document.querySelectorAll('.csv-btn').length,
      allSecondary: [...document.querySelectorAll('[data-act="csv"]')].every(b => b.classList.contains('btn-secondary')),
    }));
    ok('§7.1: CSV actions are .btn-secondary with a data-act hook', a3.csv === 5 && a3.allSecondary && a3.legacy === 0, JSON.stringify(a3));
    /* §6 / §8.2 #1: the six shared themes exist, each remaps the tokens, and text stays readable. */
    const measure = () => page.evaluate(() => {
      const lum = rgb => { const [r, g, b] = rgb.match(/\d+/g).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const card = document.querySelector('#kpis .kpi');
      const v = card.querySelector('.v');
      return { attr: document.documentElement.getAttribute('data-theme'),
        bg: getComputedStyle(document.body).backgroundColor,
        surface: getComputedStyle(card).backgroundColor,
        contrast: Math.round(ratio(getComputedStyle(v).color, getComputedStyle(card).backgroundColor) * 100) / 100 };
    });
    const out = [];
    await page.click('#settingsBtn');
    const opts = await page.locator('[data-theme-opt]').count();
    for (const t of ['light', 'dark', 'sky', 'ocean', 'presentation', 'contrast']) {
      await page.click(`[data-theme-opt="${t}"]`);
      await page.waitForTimeout(60);
      const m = await measure();
      m.theme = t;
      out.push(m);
    }
    await page.evaluate(() => document.querySelectorAll('.help-modal').forEach(m => { m.hidden = true; }));
    const distinctBg = new Set(out.map(t => t.bg)).size;
    ok('§6: six themes are offered in Settings', opts === 6, String(opts));
    ok('§6: each theme sets its own background token', distinctBg === 6, out.map(t => t.theme + '=' + t.bg).join(' | '));
    ok('§6: KPI value text stays readable in every theme (>= 3:1)', out.every(t => t.contrast >= 3), out.map(t => t.theme + '=' + t.contrast).join(' '));
    ok('§6: the chosen theme is persisted', await page.evaluate(() => localStorage.getItem('ppp-theme') === 'contrast'));

    /* §P8: page routing, detail payloads and severity icons. */
    const pages = await page.evaluate(() => {
      const vis = () => [...document.querySelectorAll('#dashBody > [data-page]')]
        .filter(e => getComputedStyle(e).display !== 'none').map(e => e.id);
      const nav = [...document.querySelectorAll('.sb-item[data-page]')].map(b => b.getAttribute('data-page'));
      const out = { nav, initial: vis() };
      out.tabindex = [...document.querySelectorAll('#kpis .kpi')].every(c => c.getAttribute('tabindex') === '0' && c.hasAttribute('data-tip'));
      out.chartHosts = [...document.querySelectorAll('.chartwrap')].map(w => w.getAttribute('tabindex') === '0' && w.hasAttribute('data-tip-first'));
      out.nativeTitles = (document.querySelectorAll('#charts title, #poChart title').length);
      out.sev = { rows: document.querySelectorAll('#vtable tbody tr').length,
                  icons: document.querySelectorAll('#vtable svg.sev-svg').length,
                  flat: getComputedStyle(document.querySelector('#vtable .sev')).backgroundColor };
      document.querySelector('.sb-item[data-page="schedule"]').click();
      out.schedule = vis();
      document.querySelector('.sb-item[data-page="overdue"]').click();
      out.overdue = vis();
      document.querySelector('.sb-item[data-page="quality"]').click();
      out.quality = vis();
      out.title = document.getElementById('pageName').textContent;
      out.stored = localStorage.getItem('ppp-page');
      document.querySelector('.sb-item[data-page="reference"]').click();
      out.reference = vis();
      out.referenceTitle = document.getElementById('pageName').textContent;
      out.referenceStored = localStorage.getItem('ppp-page');
      document.querySelector('.sb-item[data-page="overview"]').click();
      return out;
    });
    ok('P8: five menu items', JSON.stringify(pages.nav) === JSON.stringify(['overview', 'schedule', 'overdue', 'quality', 'reference']), pages.nav.join(','));
    ok('P8: the overview page shows only KPI and charts', JSON.stringify(pages.initial) === JSON.stringify(['kpiPanel', 'charts']), pages.initial.join(','));
    ok('P8: the schedule page shows only PO plan and look-ahead', JSON.stringify(pages.schedule) === JSON.stringify(['scPanel', 'lookPanel']), pages.schedule.join(','));
    ok('P8: the overdue page shows only the overdue panel', JSON.stringify(pages.overdue) === JSON.stringify(['ovlPanel']), pages.overdue.join(','));
    ok('P8: the quality page shows validation rules and issues', JSON.stringify(pages.quality) === JSON.stringify(['vrefPanel', 'vissPanel']), pages.quality.join(','));
    ok('P8: the reference page shows only the benchmark', JSON.stringify(pages.reference) === JSON.stringify(['benchPanel']), pages.reference.join(','));
    ok('P8: the page title follows the page', pages.title === 'Data Quality' && pages.referenceTitle === 'Reference', pages.title + ' / ' + pages.referenceTitle);
    ok('P8: the page is persisted', pages.stored === 'quality' && pages.referenceStored === 'reference', String(pages.stored) + ' / ' + String(pages.referenceStored));

    /* §4 / assertion 19: stacked panels and stacked cards keep a real gap. */
    const gaps = await page.evaluate(() => {
      const vis = () => [...document.querySelectorAll('#dashBody > [data-page]')].filter(e => getComputedStyle(e).display !== 'none');
      const out = {};
      const measure = name => { const els = vis(); out[name] = els.slice(1).map((e, i) => Math.round(e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom)); };
      document.querySelector('.sb-item[data-page="overview"]').click(); measure('overview');
      document.querySelector('.sb-item[data-page="schedule"]').click(); measure('schedule');
      document.querySelector('.sb-item[data-page="quality"]').click(); measure('quality');
      out.cards = document.querySelectorAll('#vrefPanel .c-card, #vissPanel .c-card').length;
      document.querySelector('.sb-item[data-page="overview"]').click();
      const chartCards = [...document.querySelectorAll('#charts .c-card')];
      out.chartCards = chartCards.slice(1).map((e, i) => Math.round(e.getBoundingClientRect().left - chartCards[i].getBoundingClientRect().right));
      return out;
    });
    const gapOk = g => g >= 12 && g <= 16;
    ok('§4: stacked panels are separated (never touching)', gaps.overview.every(gapOk) && gaps.schedule.every(gapOk) && gaps.quality.every(gapOk), JSON.stringify(gaps));
    ok('§4: each validation panel owns one card', gaps.cards === 2, JSON.stringify(gaps.cards));
    ok('§4.1: the two chart cards are separated', gaps.chartCards.length > 0 && gaps.chartCards.every(g => g >= 12), JSON.stringify(gaps.chartCards));
    ok('P8: KPI cards are focusable and carry detail', pages.tabindex === true);
    ok('P8: every chart host is focusable and carries detail', pages.chartHosts.length >= 2 && pages.chartHosts.every(Boolean), JSON.stringify(pages.chartHosts));
    ok('P8: native SVG titles are retired', pages.nativeTitles === 0, String(pages.nativeTitles));
    ok('P8: severity icons are fixed-size and flat', pages.sev.rows > 0 && pages.sev.icons === pages.sev.rows && pages.sev.flat === 'rgba(0, 0, 0, 0)', JSON.stringify(pages.sev));

    const navContrast = await page.evaluate(() => {
      const el = document.querySelector('.sb-item.active');
      const lum = rgb => { const [r, g, b] = rgb.match(/\d+/g).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      return { ratio: Math.round(ratio(getComputedStyle(el).color, getComputedStyle(el).backgroundColor) * 100) / 100,
               bg: getComputedStyle(el).backgroundColor };
    });
    ok('§7.1: the active menu item meets the 3:1 control-contrast floor', navContrast.ratio >= 3, JSON.stringify(navContrast));

    /* P8.1: the PO hover window follows the month, and the snap line tracks it. */
    await page.click('.sb-item[data-page="schedule"]');
    await page.waitForTimeout(250);
    const poHover = await page.evaluate(() => {
      const bands = [...document.querySelectorAll('#poChart rect.po-band')];
      if (bands.length < 3) return { bands: bands.length };
      const tipEl = () => document.querySelector('.chart-tip');
      const snap = () => document.querySelector('#poChart .chart-snap');
      const fire = b => b.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 20, clientY: 20, pointerType: 'mouse' }));
      fire(bands[0]);
      const a = { tip: tipEl().textContent, x: snap().getAttribute('x1'), display: snap().style.display };
      fire(bands[2]);
      const b = { tip: tipEl().textContent, x: snap().getAttribute('x1'), display: snap().style.display };
      return { bands: bands.length, a, b, changed: a.tip !== b.tip, moved: a.x !== b.x, shown: b.display !== 'none' };
    });
    ok('P8.1: every PO month has a hover band', poHover.bands >= 3, String(poHover.bands));
    ok('P8.1: the hover window updates when the pointer moves to another month', poHover.changed === true, poHover.changed ? 'changed' : 'stale');
    ok('P8.1: the snap line is visible and tracks the hovered month', poHover.shown === true && poHover.moved === true, `shown=${poHover.shown} moved=${poHover.moved}`);
    await page.evaluate(() => { document.getElementById('dashBody').scrollTop = 0; });
    await page.setViewportSize({ width: 1024, height: 480 });
    await page.waitForTimeout(250);
    await page.locator('#poChart').focus();
    await page.waitForTimeout(250);
    const focusMarks = () => page.locator('#svg-po').evaluate(svg =>
      ['.sc-hover-band', '.chart-snap'].map(selector => getComputedStyle(svg.querySelector(selector)).display !== 'none'));
    ok('I-179: focusing the PO chart reveals both marks after scroll', (await focusMarks()).every(Boolean));
    await page.evaluate(() => window.dispatchEvent(new Event('scroll')));
    ok('I-179: a later scroll clears both chart focus marks', (await focusMarks()).every(visible => !visible));

    /* §3.5 / assertion 18: the notice area is pinned below the menu bar, not in the scroller. */
    const banner = await page.evaluate(async () => {
      const b = document.getElementById('errBanner');
      b.innerHTML = '<div class="sys-banner-item info">Notice</div>';
      b.style.display = 'block';
      await new Promise(r => requestAnimationFrame(r));
      const outside = !b.closest('#dashBody');
      const mb = document.querySelector('.menubar').getBoundingClientRect().bottom;
      const top0 = b.getBoundingClientRect().top;
      const sc = document.getElementById('dashBody');
      const before = sc.scrollTop;
      sc.scrollTop = 240;
      await new Promise(r => requestAnimationFrame(r));
      const top1 = b.getBoundingClientRect().top;
      const scrolled = sc.scrollTop;
      sc.scrollTop = before;
      b.style.display = 'none'; b.innerHTML = '';
      return { outside, mb: Math.round(mb), top0: Math.round(top0), top1: Math.round(top1), stable: Math.abs(top0 - top1) < 1, scrolled, visible: true };
    });
    ok('§3.5: the notice area is outside the scrolling body', banner.outside === true);
    ok('§3.5: the notice area sits directly below the menu bar', banner.top0 >= banner.mb - 1 && banner.top0 <= banner.mb + 12, `banner=${banner.top0} menu=${banner.mb}`);
    ok('§3.5: scrolling the panels does not move the notice area', banner.stable === true && banner.scrolled > 10, `top ${banner.top0}->${banner.top1} scrolled=${banner.scrolled}`);

    /* §3.4.1: the layout reflows on any viewport width change (another screen, resize, zoom). */
    const readLayout = () => page.evaluate(() => {
      const cb = document.getElementById('dashBody');
      const po = document.getElementById('poChart');
      const svg = po && po.querySelector('svg');
      const split = [...document.querySelectorAll('.splitcard')].find(s => s.offsetHeight);
      const h = split && split.querySelector('table.vheadtab');
      const b = split && split.querySelector('.tableScroll table');
      const keyedWidths = [...document.querySelectorAll('.splitcard')].filter(table => table.offsetHeight).map(table => {
        const cols = selector => [...table.querySelectorAll(selector)];
        const header = cols('.vheadtab > colgroup > col[data-split-col]');
        const body = new Map(cols('.tableScroll > table > colgroup > col[data-split-col]')
          .map(col => [col.dataset.splitCol, col.getBoundingClientRect().width]));
        return header.length > 0 && header.length === body.size &&
          header.every(col => Math.abs(col.getBoundingClientRect().width - body.get(col.dataset.splitCol)) <= 2);
      });
      return {
        doc: document.documentElement.scrollWidth, win: window.innerWidth,
        overflow: cb.scrollWidth - cb.clientWidth,
        poHost: po ? po.clientWidth : null,
        poSvg: svg ? Math.round(svg.getBoundingClientRect().width) : null,
        keyedWidths,
        splitDelta: h && b ? Math.round(h.getBoundingClientRect().width - b.getBoundingClientRect().width) : null,
      };
    });
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.waitForTimeout(350);
    await page.evaluate(() => document.querySelector('.sb-item[data-page="schedule"]').click());
    await page.waitForTimeout(350);
    const at1024 = await readLayout();
    await page.setViewportSize({ width: 800, height: 800 });
    await page.waitForTimeout(350);
    await page.evaluate(() => document.querySelector('.sb-item[data-page="quality"]').click());
    await page.waitForTimeout(350);
    const at800 = await readLayout();
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.waitForTimeout(350);
    await page.evaluate(() => document.querySelector('.sb-item[data-page="overview"]').click());
    ok('§3.4.1: no horizontal page or content scroll at 1024', at1024.doc === at1024.win && at1024.overflow === 0, JSON.stringify(at1024));
    ok('§3.4.1: the PO chart follows its host width at 1024', at1024.poSvg !== null && at1024.poSvg <= at1024.poHost, `${at1024.poSvg} <= ${at1024.poHost}`);
    ok('§3.4.1: the split header matches its body at 1024', Math.abs(at1024.splitDelta) <= 2, String(at1024.splitDelta));
    ok('§3.4.1: no horizontal scroll at 800', at800.doc === at800.win && at800.overflow === 0, JSON.stringify(at800));
    ok('§3.4.1: the validation split header re-syncs at 800', at800.splitDelta !== null && Math.abs(at800.splitDelta) <= 2, String(at800.splitDelta));
    ok('I-178: matching column IDs have matching widths after resize',
      at1024.keyedWidths.length === 1 && at800.keyedWidths.length === 2 &&
      [...at1024.keyedWidths, ...at800.keyedWidths].every(Boolean), JSON.stringify([at1024.keyedWidths, at800.keyedWidths]));

    /* §7.1 B1 / A5: the category filter and the search control match the spec. */
    const controls = await page.evaluate(() => {
      const b = document.getElementById('tfBtn'), cs = getComputedStyle(b);
      const badge = document.getElementById('tfCount');
      const panel = document.getElementById('tfPanel');
      const head = panel.querySelector('.tf-head');
      const go = document.getElementById('searchGo'), gs = getComputedStyle(go);
      const accentProbe = document.createElement('span'); accentProbe.style.color = 'var(--accent)'; document.body.appendChild(accentProbe);
      const accent = getComputedStyle(accentProbe).color; accentProbe.remove();
      const pop = document.getElementById('searchPop');
      pop.classList.add('open');
      const goW = Math.round(go.getBoundingClientRect().width);
      const col = document.getElementById('searchCol'), ccs = getComputedStyle(col);
      const rowTops = [...document.querySelector('.search-row').children].map(e => Math.round(e.getBoundingClientRect().top));
      pop.classList.remove('open');
      const cat = panel.querySelector('.tf-cat');
      cat.checked = false; cat.dispatchEvent(new Event('change', { bubbles: true }));
      const picked = {
        badge: badge.textContent, hidden: badge.hidden,
        filtered: b.classList.contains('is-filtered'),
        foot: (document.getElementById('tfFoot') || {}).textContent || '',
      };
      document.getElementById('tfReset').click();
      return {
        size: cs.fontSize, weight: cs.fontWeight, border: cs.borderTopColor, bg: cs.backgroundColor,
        triggerSvgs: b.querySelectorAll('svg').length,
        badgeHidden: badge.hidden,
        panelOrder: [...panel.children].map(e => e.className),
        headOrder: head ? [...head.children].map(e => e.className) : [],
        hasNote: !!(panel.querySelector('.tf-note')), hasDivider: !!(panel.querySelector('.tf-divider')), hasFooter: !!(panel.querySelector('.tf-foot')),
        goW: goW, goBg: gs.backgroundColor, accent, goRadius: gs.borderTopRightRadius,
        rowItems: document.querySelector('.search-row').children.length,
        colOptions: [...col.options].map(o => o.value), colClass: col.className,
        colBorderRight: ccs.borderRightWidth, colRadius: ccs.borderTopLeftRadius, rowTops,
        picked,
      };
    });
    ok('§7.1 B1: the filter trigger is 12 px / 600', controls.size === '12px' && controls.weight === '600', `${controls.size}/${controls.weight}`);
    ok('§7.1 B1: the filter trigger is borderless and transparent in the menu bar', controls.border === 'rgba(0, 0, 0, 0)' && controls.bg === 'rgba(0, 0, 0, 0)', `${controls.border} / ${controls.bg}`);
    ok('§7.1 B1: the filter trigger carries no icon or caret', controls.triggerSvgs === 0, String(controls.triggerSvgs));
    ok('§7.1 B1: the panel order is master + note + divider, then the list, then the footer',
      JSON.stringify(controls.panelOrder) === JSON.stringify(['tf-head', 'tf-list', 'tf-foot']) && controls.hasNote && controls.hasDivider && controls.hasFooter, JSON.stringify(controls.panelOrder));
    ok('§7.1 B1: a selection shows the count badge and the filtered state', controls.picked.hidden === false && controls.picked.badge !== '0' && controls.picked.filtered === true && /selected/.test(controls.picked.foot), JSON.stringify(controls.picked));
    ok('§7.1 A5: the search submit is affixed, accent-filled and right-rounded', controls.goW === 36 && controls.goBg === controls.accent && controls.goRadius === '6px' && controls.rowItems === 3, JSON.stringify(controls));
    ok('§7.1 B5: the search row carries an attached column picker with All columns first',
      JSON.stringify(controls.colOptions) === JSON.stringify(['all', 'title', 'packageNo', 'discipline', 'itemCategory', 'status']) &&
      controls.colClass.includes('inter-sel') && controls.colClass.includes('is-attached'), JSON.stringify(controls.colOptions));
    ok('§7.1 B5: the attached picker is left-rounded with no right border, on the same row',
      controls.colRadius === '6px' && controls.colBorderRight === '0px' && new Set(controls.rowTops).size === 1, JSON.stringify({ r: controls.colRadius, b: controls.colBorderRight, t: controls.rowTops }));
    const byField = await page.evaluate(async () => {
      const set = (field, q) => {
        const s = document.getElementById('searchCol'); s.value = field; s.dispatchEvent(new Event('change', { bubbles: true }));
        document.getElementById('searchInput').value = q; document.getElementById('searchGo').click();
      };
      const total = () => document.querySelector('#kpis .kpi .v').textContent;
      const wait = () => new Promise(r => setTimeout(r, 250));
      const pop = document.getElementById('searchPop'); pop.classList.add('open');
      set('all', 'mechanical'); await wait(); const all = total();
      set('discipline', 'mechanical'); await wait(); const disc = total();
      set('status', 'mechanical'); await wait(); const status = total();
      set('all', ''); await wait(); pop.classList.remove('open');
      return { all, disc, status };
    });
    ok('§7.1 B5: the picker narrows the query to the chosen column',
      Number(byField.all) > 0 && Number(byField.disc) > 0 && Number(byField.status) === 0 && Number(byField.disc) <= Number(byField.all),
      JSON.stringify(byField));
    await page.click('.sb-item[data-page="overview"]');

    /* Test both entry points and reopen the actual workbook produced by the browser. */
    const downloaded = async selector => {
      const [file] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), page.click(selector)]);
      return fs.readFileSync(await file.path());
    };
    const menuDownload = async kind => {
      await page.click('#exportBtn');
      return downloaded(`#exportMenu [data-export="${kind}"]`);
    };
    await page.click('.sb-item[data-page="schedule"]');
    const lookCsv = await downloaded('#lookExport');
    ok('I-157: menu Look-ahead matches the panel CSV', (await menuDownload('look')).equals(lookCsv));
    await page.click('.sb-item[data-page="quality"]');
    const pagerHeights = await page.locator('#vPrev, #vNext')
      .evaluateAll(nodes => nodes.map(node => +node.getBoundingClientRect().height.toFixed(1)));
    ok('I-181: issue pager text buttons use the 32 px A3 height',
      pagerHeights.length === 2 && pagerHeights.every(height => height >= 32), pagerHeights.join(', '));
    await page.selectOption('#vCodeFilter', 'V-26');
    const issuesCsv = await downloaded('#vExport');
    ok('I-157: menu Validation matches the rule-filtered panel CSV', (await menuDownload('val')).equals(issuesCsv));
    await page.click('#vCols');
    const xlsx = await menuDownload('xlsx');
    const sheets = await parseXlsx(xlsx.buffer.slice(xlsx.byteOffset, xlsx.byteOffset + xlsx.byteLength));
    const issueRows = sheets['Validation Issues'] || [];
    ok('Batch 4: XLSX export shows a real success notification',
      await page.locator('#toast.show.toast-success').count() === 1
      && (await page.locator('#toast').textContent()).includes('Workbook exported'));
    await page.click('.sb-item[data-page="schedule"]');
    const copyControl = page.locator('#scPanel [data-act="copy"]');
    await copyControl.evaluate(button => {
      const svg = button.getAttribute('data-svg');
      button.setAttribute('data-svg', 'missing-chart');
      try { button.click(); }
      finally { button.setAttribute('data-svg', svg); }
    });
    ok('Batch 4: missing chart export shows a warning notification',
      await page.locator('#toast.show.toast-warning').textContent() === 'Nothing to export');
    await page.evaluate(() => {
      const original = XMLSerializer.prototype.serializeToString;
      XMLSerializer.prototype.serializeToString = function () {
        XMLSerializer.prototype.serializeToString = original;
        throw new Error('Batch 4 serialization check');
      };
    });
    await copyControl.click();
    const exportError = page.locator('#toast.show.toast-error');
    await exportError.waitFor({ timeout: 5000 });
    ok('Batch 4: a chart export failure shows an error notification',
      (await exportError.textContent()).includes('Batch 4 serialization check'));
    await page.click('.sb-item[data-page="quality"]');
    const overdueRows = sheets['Overdue by Stage'] || [];
    ok('I-158: XLSX has five top-level table sheets', Object.keys(sheets).length === 5, Object.keys(sheets).join(', '));
    ok('I-158: XLSX retains all issue columns and the current rule filter',
      issueRows.length > 1 && issueRows[0].slice(0, 6).join(',') === 'Severity,Rule,Package,Field,Value,Message'
      && issueRows.slice(1).every(row => row[1] === 'V-26'));
    ok('I-158: XLSX contains complete overdue data without detail rows',
      overdueRows.length === gt.panels.overdue.rows.length + 1 && overdueRows.slice(1).every(row => row[1]));
    await page.click('.sb-item[data-page="overview"]');
    const evidence = process.env.PPP_BATCH_3_EVIDENCE;
    if (evidence) fs.mkdirSync(evidence, { recursive: true });
    const initialViewport = page.viewportSize();
    const sidebar = page.locator('#navSidebar');
    const kpiLayouts = [];
    for (const width of [430, 880, 881, 1024, 1559, 1560]) {
      await page.setViewportSize({ width, height: 900 });
      for (const open of [false, true]) {
        if (await sidebar.evaluate(node => !node.classList.contains('collapsed')) !== open) {
          await page.click('#sbToggle');
        }
        const layout = await page.locator('#kpis').evaluate(async grid => {
          await Promise.all(document.getElementById('navSidebar').getAnimations().map(animation => animation.finished));
          const widths = Array.from(grid.children, card => card.getBoundingClientRect().width);
          const content = document.querySelector('.content-body');
          return {
            columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
            min: Math.min(...widths),
            gridOverflow: grid.scrollWidth - grid.clientWidth,
            pageOverflow: document.documentElement.scrollWidth - innerWidth,
            contentOverflow: content.scrollWidth - content.clientWidth,
          };
        });
        kpiLayouts.push({ width, open, ...layout });
      }
    }
    ok('H-05: KPI thresholds and card width with both sidebar states',
      kpiLayouts.every(item => item.columns === (item.width >= 1560 ? 6 : item.width >= 881 ? 3 : 2)
        && item.min >= 210 && item.pageOverflow <= 0 && item.contentOverflow <= 1), JSON.stringify(kpiLayouts));
    await page.click('.sb-item[data-page="schedule"]');
    await page.evaluate(() => {
      const original = XMLSerializer.prototype.serializeToString;
      XMLSerializer.prototype.serializeToString = function (node) {
        if (node.id === 'svg-po') {
          window.pppScheduleExport = {
            fonts: [...node.querySelectorAll('text')].every(label => label.style.fontFamily && /^\d+(\.\d+)?px$/.test(label.style.fontSize)),
            legends: node.querySelectorAll('.po-legend-label').length,
            forecastNote: node.querySelector('#po-forecast-note')?.getAttribute('aria-label'),
            transient: node.querySelectorAll('.sc-hover-band,.chart-snap,.po-band').length,
          };
        }
        return original.call(this, node);
      };
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
        async write([item]) {
          window.pppCopiedPng = [...new Uint8Array(await (await item.getType('image/png')).arrayBuffer())];
        },
      } });
    });
    const scheduleLayouts = [];
    const sampleThemes = { 430: 'light', 1024: 'dark', 1560: 'contrast' };
    for (const width of [430, 1024, 1279, 1280, 1560]) {
      await page.setViewportSize({ width, height: 900 });
      const theme = sampleThemes[width];
      if (theme) {
        await page.click('#settingsBtn');
        await page.click('[data-theme-opt="' + theme + '"]');
        await page.getByRole('button', { name: 'Close settings' }).click();
      }
      for (const preset of ['All', '6M']) {
        await page.click('#poWin [data-c1preset="' + preset + '"]');
        const layout = await page.locator('#svg-po').evaluate(svg => {
          const bounds = node => node.getBoundingClientRect();
          const board = bounds(document.querySelector('#scPanel .c-card'));
          const tools = bounds(document.querySelector('#scPanel .chart-actions'));
          const timebar = document.querySelector('#poWin');
          const ticks = [...svg.querySelectorAll('.chart-tick[data-tip]')].map(bounds);
          const legend = [...svg.querySelectorAll('.po-legend-label')].map(bounds);
          const note = svg.querySelector('#po-forecast-note');
          const noteLines = [...(note?.querySelectorAll('text') ?? [])].map(bounds);
          const chart = bounds(svg);
          const within = (items, area) => items.every(item => item.left >= area.left - 1 && item.right <= area.right + 1
            && item.top >= area.top - 1 && item.bottom <= area.bottom + 1);
          return {
            months: svg.querySelectorAll('.po-band').length,
            ticks: ticks.length,
            overlap: ticks.slice(1).filter((tick, i) => tick.left < ticks[i].right).length,
            legendRows: new Set(legend.map(rect => rect.top)).size,
            legendFits: legend.length === 6 && within(legend, chart),
            forecastNoteFits: noteLines.length === 1 && within(noteLines, chart)
              && noteLines[0].top > Math.max(...legend.map(rect => rect.bottom))
              && note.textContent === 'Forecasts: 14 entered · 115 use plan',
            forecastNoteBounds: { chart: chart.toJSON(), lines: noteLines.map(line => line.toJSON()),
              legendBottom: Math.max(...legend.map(rect => rect.bottom)) },
            toolsFit: within([...document.querySelectorAll('#scPanel .chart-actions button')].map(bounds), board),
            controlsFit: within([...timebar.querySelectorAll('button,input,.c1-period-text')].map(bounds), board),
            below: bounds(timebar).top >= tools.bottom + 9,
            wrap: getComputedStyle(timebar).flexWrap,
          };
        });
        scheduleLayouts.push({ width, preset, ...layout });
        if (theme) {
          const picture = await downloaded('#scPanel [data-act="dl"]');
          await page.evaluate(() => { window.pppCopiedPng = null; });
          await page.click('#scPanel [data-act="copy"]');
          await page.waitForFunction(() => window.pppCopiedPng);
          const { fonts, legends, transient, forecastNote, copy } = await page.evaluate(() =>
            ({ ...window.pppScheduleExport, copy: window.pppCopiedPng }));
          ok('H-06: PNG and Copy ' + width + ' px ' + preset,
            picture.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' && Buffer.from(copy).equals(picture)
              && fonts && legends === 6 && transient === 0);
          ok('I-173: PNG and Copy retain the visible forecast note at '+width+' px '+preset,
            forecastNote === 'Forecast dates by package. PO Forecast entered: 14. Using PO Plan: 115'
              && forecastNote === await page.locator('#po-forecast-note').getAttribute('aria-label'));
          if (evidence) {
            fs.writeFileSync(path.join(evidence, 'schedule-' + width + '-' + preset + '.png'), picture);
            await page.locator('#scPanel .c-card').screenshot({
              path: path.join(evidence, 'screen-' + width + '-' + preset + '.png'),
              style: '#toast{visibility:hidden}',
            });
          }
          await page.emulateMedia({ media: 'print' });
          ok('H-06: print keeps period text with no controls ' + width + ' px ' + preset,
            await page.locator('#poWinMsg').isVisible() && !await page.locator('#poWin .seg').isVisible()
              && !await page.locator('#poWin .c1-ts-body').isVisible() && !await page.locator('#poBarsBtn').isVisible());
          ok('I-173: print retains the forecast note at '+width+' px '+preset,
            await page.locator('#po-forecast-note').isVisible());
          if (evidence) await page.pdf({ path: path.join(evidence, 'print-' + width + '-' + preset + '.pdf'), format: 'A4', landscape: true });
          await page.emulateMedia({ media: 'screen' });
        }
      }
    }
    ok('I-173: forecast note fits below the chart legend at all sampled widths',
      scheduleLayouts.every(item => item.forecastNoteFits), JSON.stringify(scheduleLayouts.filter(item => !item.forecastNoteFits)));
    ok('I-166: PO Schedule month labels do not overlap at the viewport samples',
      scheduleLayouts.every(item => item.ticks > 0 && item.overlap === 0),
      JSON.stringify(scheduleLayouts.filter(item => item.ticks === 0 || item.overlap > 0)));
    ok('H-06: PO Schedule chart and controls fit across the viewport samples',
      scheduleLayouts.every(item => item.ticks > 0 && item.overlap === 0 && item.legendFits && item.toolsFit
        && item.controlsFit && item.below && item.wrap === (item.width < 1280 ? 'wrap' : 'nowrap')
        && item.months === (item.preset === 'All' ? gt.panels.po.months.length : 6)), JSON.stringify(scheduleLayouts));
    if (evidence) fs.writeFileSync(path.join(evidence, 'layout-results.json'), JSON.stringify({ kpiLayouts, scheduleLayouts }, null, 2) + '\n');
    await page.setViewportSize(initialViewport);
    await page.click('.sb-item[data-page="overview"]');
    await page.click('#tfBtn');
    await page.locator('#tfAll').uncheck();
    ok('I-159: no checked categories gives zero packages and an active summary',
      await page.locator('#kpis .kpi .v').first().innerText() === '0'
      && (await page.locator('#filterArea').innerText()).includes('0 of'));
    await page.keyboard.press('Escape');
    ok('I-159: Escape closes the category panel and returns focus',
      await page.locator('#tfBtn').getAttribute('aria-expanded') === 'false'
      && await page.locator('#tfBtn').evaluate(node => node === document.activeElement));
    const emptyXlsx = await menuDownload('xlsx');
    const emptySheets = await parseXlsx(emptyXlsx.buffer.slice(emptyXlsx.byteOffset, emptyXlsx.byteOffset + emptyXlsx.byteLength));
    ok('I-158/I-159: empty selection omits package tables but keeps reference sheets',
      Object.keys(emptySheets).some(name => name.startsWith('Lead Time Benchmark'))
      && !['PO Look-Ahead','Overdue by Stage','Validation Issues'].some(name => name in emptySheets));
    const csvViews = [
      ['schedule', ['lookExport']], ['overdue', ['ovlExport']],
      ['quality', ['vrefExport', 'vExport']], ['reference', ['benchExport']],
    ];
    const csvVisibility = async () => {
      const result = {};
      for (const [route, ids] of csvViews) {
        await page.locator('.sb-item[data-page="'+route+'"]').click();
        for (const id of ids) result[id] = await page.locator('#'+id).isVisible();
      }
      return result;
    };
    const emptyCsv = await csvVisibility();
    ok('I-177: empty tables hide CSV and Reference and fired Rules retain CSV',
      !emptyCsv.lookExport && !emptyCsv.ovlExport && !emptyCsv.vExport &&
      emptyCsv.vrefExport && emptyCsv.benchExport && await page.locator('#vref tbody tr').count() > 0,
      JSON.stringify(emptyCsv));
    await page.click('#tfBtn');
    await page.locator('#tfAll').check();
    await page.keyboard.press('Escape');
    const fullCsv = await csvVisibility();
    ok('I-177: CSV returns when the data returns', Object.values(fullCsv).every(Boolean), JSON.stringify(fullCsv));
    ok('I-157: no browser errors during exports and filtering', errors.length === 0, errors.join(' | '));
    await page.locator('.sb-item[data-page="schedule"]').click();
    await page.evaluate(() => {
      const measureText = SVGTextContentElement.prototype.getComputedTextLength;
      const measureColumn = HTMLTableColElement.prototype.getBoundingClientRect;
      window.auditResizeFaults = { chart: true, table: true };
      SVGTextContentElement.prototype.getComputedTextLength = function () {
        if (window.auditResizeFaults.chart && this.closest('#po-forecast-note')) {
          window.auditResizeFaults.chart = false;
          throw new Error('test-only chart measurement failure');
        }
        return measureText.call(this);
      };
      HTMLTableColElement.prototype.getBoundingClientRect = function () {
        if (window.auditResizeFaults.table && this.matches('.tableScroll col[data-split-col]')) {
          window.auditResizeFaults.table = false;
          throw new Error('test-only column measurement failure');
        }
        return measureColumn.call(this);
      };
    });
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.waitForFunction(() => Object.values(window.auditResizeFaults).every(flag => !flag));
    ok('I-187: chart and split-table resize failures identify the operation',
      errors.some(e => e.includes('[PO Schedule resize]') && e.includes('test-only chart')) &&
      errors.some(e => e.includes('[Split-table resize]') && e.includes('test-only column')) &&
      await page.locator('#toast.show.toast-error').isVisible(), errors.join(' | '));
    await page.setViewportSize({ width: 1120, height: 800 });
    await page.waitForTimeout(250);
    const recovered = await readLayout();
    ok('I-187: chart and split header recover on a later resize',
      recovered.poSvg !== null && recovered.poSvg <= recovered.poHost &&
      recovered.keyedWidths.length === 1 && recovered.keyedWidths.every(Boolean));
    await page.evaluate(() => window.__pppReopenWelcome());
    const help = page.locator('.cw-help');
    const helpEnabled = await help.isEnabled();
    await help.click();
    ok('Batch 4: Help opens after return to the Welcome page',
      helpEnabled && await page.locator('.help-modal:not([hidden]) #helpTitle').isVisible());
  } finally { await browser.close(); }
}

console.log('');
console.log('SUMMARY: ' + pass + ' passed, ' + fail + ' failed' + (skip ? ', ' + skip + ' skipped' : ''));
process.exit(fail ? 1 : 0);
