// Revision 1.21 | 2026-12-12 | Codex | I182 common version pin for Welcome 1.5.2.
// Revision 1.20 | 2026-12-12 | Codex | I012 assertion 56 computed contrast coverage.
// Revision 1.19 | 2026-12-11 | Codex | PPP audit Batch 4 checks.
// checks/ppp.mjs — harness config for the PPP dashboard.
// Project data, not harness core. Tiers 1–2 check the shared shell; Tier 3 imports the PPP
// modules for ground truth. The PPP model/state shape differs from MDL, so this config supplies a
// `groundTruth` adapter (harness.mjs supports it) and its own filter round-trip steps.
// Revision 1.1 - 2026-10-30 - opencode (AI): I-76 P4. src paths set, Tier 3 adapter added.
// Revision 1.2 - 2026-11-01 - opencode (AI): P7. Split-header gates, inline classic declaration
// and minGridTables: 0 (no resizable grid table) are set.
// Revision 1.16 - 2026-12-03 - CodeBuddy (AI): I-142 — tableCrosshair.rowHeaderCellSelector enables the body-row-header border-free check on PPP's row-header columns.
// Revision 1.15 - 2026-12-03 - CodeBuddy (AI): I-140 — tableCrosshair opts into the touch, print-neutralisation and Escape checks so the shared tier covers every PPP input path.
// Revision 1.14 - 2026-12-03 - CodeBuddy (AI): I-140/I-141 — tier5ReadySelector keeps the shared table-crosshair tier independent of the MDL-only .panel readiness selector used by dashboards without cfg.c1/cfg.c3.
// Revision 1.13 - 2026-12-03 - CodeBuddy (AI): I-140/I-141 — tableCrosshair enables the shared §7.2.16 assertion-22 tier on PPP's schedule, overdue and quality pages; c1ChartBody gains keyboard-focus, scroll-cleanup, Escape and hit-band/reference-line ordering checks.
// Revision 1.12 - 2026-12-03 - CodeBuddy (AI): I-139 — c1ChartBody now enforces one chart board border (.c-card) plus one SVG plot-zone border, rejecting the duplicate .chartwrap / .chart-board borders added in I-138.
// Revision 1.11 - 2026-12-03 - CodeBuddy (AI): I-138 — c1ChartBody enables the §4.2 rev 1.124 chart-only C1 checks: tokenised gradients and area fills, chart board and plot-zone borders, vertical bar-value labels, the crosshair band/snap activation and export stripping, plus an independent one-extra-month domain check against the workbook dates.
// Revision 1.10 - 2026-12-03 - CodeBuddy (AI): I-132/I-133 — segB21 enables the §7.5 B2.1 segmented-state checks (computed active/hover/focus states, no active hover change, :root token group) and c1Print enables the print check (tool row, track and chips hidden, period text kept). c1Timebar gains the 2px row gap, the input/change repaint split and the track-handles help copy.
// Revision 1.9 - 2026-12-02 - CodeBuddy (AI): I-121 — c1Timebar enables the §4.2 S-curve checks: dual-handle track with data-c1period, one tick per reporting month with January year labels and active/near states, Month – Month period text, preset chips with stored selection and aria-pressed, responsive SVG width, and the ≤ 8-label nice-number Y axis.
// Revision 1.8 - 2026-12-02 - CodeBuddy (AI): I-120 — fullExport Tier 3 also checks the reload state: Load Workbook shows only the welcome and the shell returns after a fresh load.
// Revision 1.7 - 2026-12-02 - CodeBuddy (AI): I-119 — fullExport enables the menu-bar checks: the Export menu carries the full-workbook XLSX item (spec §4 assertion 31), and Tier 3 downloads the workbook and verifies the file name and ZIP signature.
// Revision 1.6 - 2026-12-02 - CodeBuddy (AI): I-117 — statusBarChrome enables the static status-bar chrome-token and left/right group checks.
// Revision 1.5 - 2026-12-02 - CodeBuddy (AI): assertion 55 — typographyPPP enables static and computed PPP font-role checks. Monospace code is the one documented domain exception.
// Revision 1.4 - 2026-12-02 - CodeBuddy (AI): I-102 / spec rev 1.123 — settingsLayout block enables assertion 27 and records that PPP offers no panel-layout control.
// Revision 1.3 - 2026-12-01 - AWS Quick (AI): I-103 - welcome/themes/contrastUsage blocks added
// to un-SKIP Tier 7/8 for PPP (spec rev 1.122, I-104 token migration fix set).
import { resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pppRoot = resolve(here, '../../PPP');
const src = name => resolve(pppRoot, 'src', name);

export default {
  // Paths
  htmlPath:        resolve(pppRoot, 'Procurement-Dashboard.html'),
  srcDir:          resolve(pppRoot, 'src'),
  xlsxReaderPath:  src('xlsx-reader.mjs'),
  pipelinePath:    src('pipeline.mjs'),
  renderPath:      src('render.mjs'),
  defaultWorkbook: resolve(pppRoot, 'TWRP C3B2 - Procurement Package Plan.xlsx'),
  // P8: the dashboard routes panels by page; measure each page that carries a table.
  layoutPages: ['schedule', 'overdue', 'quality', 'reference'],
  zebra: { nav: '.sb-item[data-page]', active: '.sb-item.active[data-page]', minTables: 5 },
  delegatedHover: [
    { page: 'overview', name: 'KPI card', target: '#kpis .kpi[data-tip]' },
    { page: 'overview', name: 'Overview chart', target: '#svg-inter-pkg rect[data-label][data-tip]', focus: '#charts [data-tip-first]' },
    { page: 'schedule', name: 'PO Schedule', target: '#svg-po .po-band', focus: '#poChart' },
  ],
  settingsLayout: { offered: false, settingsButton: '#settingsBtn' },
  typographyPPP: { chartText: true },
  statusBarChrome: true,
  fullExport: true,
  c1Timebar: true,
  segB21: true,
  c1Print: true,
  c1ChartBody: true,
  /* I-140 — PPP has no cfg.c1/cfg.c3 board, so Tier 5 waits on the revealed shell. */
  tier5ReadySelector: '#dash:not(.hidden)',
  /* I-140 — the shared §7.2.16 crosshair tier. PPP pages are lowercase sidebar ids. */
  tableCrosshair: {
    tableSelector: 'table[data-table-crosshair]',
    cellSelector:  'table[data-table-crosshair] tbody td[data-col-id]:visible',
    hoverWaitMs:   80,
    outside:       { x: 5, y: 5 },
    pages:         ['schedule', 'overdue', 'quality', 'reference'],
    touch:         true,
    print:         true,
    escape:        true,
    /* I-142 — body row headers are not column headers and must stay border-free. */
    rowHeaderCellSelector: 'table[data-table-crosshair] tbody th[data-col-id]:visible',
  },

  // Tier 3 — DOM selectors
  kpiSelectors: {
    totalPlanned: '.kpi:nth-child(1) .v',
    submitted:    null,
    overdueFirst: null,
  },

  // PPP computes its own ground truth (model, state and view shapes differ from MDL).
  groundTruth: async ({ workbookPath, readFileSync, pathToFileURL }) => {
    const { parseXlsx } = await import(pathToFileURL(src('xlsx-reader.mjs')).href);
    const { buildModel, validate } = await import(pathToFileURL(src('pipeline.mjs')).href);
    const { deriveView } = await import(pathToFileURL(src('render.mjs')).href);
    const buf = readFileSync(workbookPath);
    const wb = await parseXlsx(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
    const { model, vctx } = buildModel(wb, basename(workbookPath));
    const report = validate(model.packages, vctx);
    const mkState = cats => ({ report, filter: { cats }, chartView: { packages: 'status', data: 'dqByRule' },
      prefs: { chartType: {}, poBars: true }, poWin: { from: 0, to: 0, _n: 0 }, ui: { typeFilterBound: false } });
    const view = deriveView(model, mkState(null));

    // Pick a category that narrows the set, and compute its expected total for the UI round-trip.
    let demoFilter = null;
    for (const cat of view.catList) {
      const v = deriveView(model, mkState(new Set([cat])));
      if (v.active.length > 0 && v.active.length < view.active.length) {
        demoFilter = { cat, expected: v.active.length };
        break;
      }
    }
    return { model, state: mkState(null), view,
      kpis: { totalPlanned: view.active.length },
      issueCount: view.issues.data.length,
      demoFilter };
  },

  filterTriggerSelector: '.tf-btn',
  filterRoundTrip: {
    apply: async (page, cfg) => {
      const demo = cfg._adapter && cfg._adapter.demoFilter;
      if (!demo) return null;
      await page.locator('.tf-btn').first().click();
      await page.waitForTimeout(150);
      const all = page.locator('#tfPanel input#tfAll');
      if (await all.isChecked().catch(() => false)) await all.click();   // clear
      const box = page.locator(`#tfPanel .tf-cat[data-cat="${demo.cat}"]`);
      await box.check();
      await page.locator('.tf-btn').first().click();                     // close
      await page.waitForTimeout(300);
      return demo.expected;
    },
  },
  validationCountSelector: null,

  // Tier 4c — table chrome (compulsory)
  chrome: {
    titleSelector: '.panel-head h2, h2',
    scrollProbe:   240,
    tolerance:     2,
    controlContrast: true,
    // P7: the split-header contract is implemented in render.mjs (one helper, gutter, lock-step).
    headerFragmentSelector: 'table.vheadtab',
    splitHeader: 'table.vheadtab',
    // P7 / D16: PPP has no resizable grid tables; column sizing and grips are not offered.
    minGridTables: 0,
  },

  // P7: the delivered page is one standalone classic IIFE (§3.9 / D8); declare it so Tier 1 checks
  // for project-local shipped code instead of module syntax.
  inlineClassicScript: true,

  // I-103 — spec §3.7 rev 1.122: PPP adopts the shared welcome module.
  // I-111 — expect[] turns on the new content, footer and computed-font checks.
  welcome: {
    pin: '1.6.2',
    allButtonsDisabled: true,
    mode: 'auto',
    files: 1,
    doneDwellMs: 0,
    forbiddenText: ['TWRP C3B2'],
    loadCheck: true,
    expect: {
      logo: true,
      description: true,
      checks: 3,
      footerVersion: 'Rev 1.59',
      themePickerFont: true,
    },
  },

  // Tier 8 — spec §18.4 / §8.2 assertion 54 (I-104): six-theme AA contrast sweep. PPP has no
  // theme-specific overrides to declare here, so the block only needs to exist to un-SKIP Tier 8.
  themes: {},

  // Tier 8 — spec §6 / §8.2 assertion 56: computed text contrast on real selectors.
  contrastUsage: {
    minRatio: 4.5,
    contrastPage: 'schedule',
    toast: { selector: '#toast', kinds: ['info', 'success', 'warning', 'error'] },
    selectors: [
      '.ttl-stack .sub', '.ttl-stack .meta',
      '.status-bar .sb-right', '.status-bar .sb-err',
      '.sys-banner-item.warn', '.sys-banner-item.fatal',
      '.seg button.on', '.cc-btn[aria-pressed="true"]', '.btn',
      'h2', 'h3', '.chart h3', '.kpi .v', '#svg-po text', '.chart-tick',
    ],
    welcomeReopenHook: '__pppReopenWelcome',
    welcomeSelectors: [
      '.cw-brand', '.cw-theme-label', '.cw-help', '.cw-title', '.cw-desc',
      '.cw-checks-h', '.cw-steps .cw-step', '.cw-h', '.cw-instr',
      '.cw-drop-t', '.cw-or', '.cw-types', '.cw-choose', '.cw-foot',
    ],
  },
};
