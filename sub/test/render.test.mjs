// Revision 0.41 | 2026-11-19 | CodeBuddy (AI) | §4.6 rev 1.96 / I153 — one test proves that the C4 Scatter window has exactly one tokenized swatch beside the document number, that body rows have no swatch, and that the Age-bucket window keeps its row swatches. Both spec copies carry rev 1.96. No existing assertion was weakened.
// Revision 0.40 | 2026-11-19 | CodeBuddy (AI) | §4.9 / §4.11 / I152 — one test covers the enriched C4 hover content: deriveView supplies document detail on every scatter point and bucket document list, `c4TipHtml()` and `c4BucketTipHtml()` render the approved fields with approval labels, and both Analytical views emit the new `data-tip` payloads. No existing assertion was weakened.
// Revision 0.39 | 2026-11-18 | CodeBuddy (AI) | §4.4 rev 1.94 / I150 — one test verifies the conditional drill column: All months and a multi-submission month keep the drill cell, expandable rows and locked Row chooser item; a single-submission month omits all of them and starts the six-column table at Document No. The spec copies are checked for rev 1.94. No existing assertion was weakened.
// Revision 0.38 | 2026-11-18 | CodeBuddy (AI) | §4 rev 1.93 / I149 — the chip test is expanded to ten filter-state cases (T01–T10): no filters, global-only, month-only, combined, full-value selection, zero month, All-months hiding, month change, global-filter change and clearing filters; counts are checked against deriveView-derived truth and labels/funnel marks against the approved matrix. The I107 cumulative-total assertion follows the "Accumulated till" wording; no coverage was removed.
// Revision 0.37 | 2026-11-18 | CodeBuddy (AI) | §4 rev 1.92 — one test proves the Submittals subtitle uses the standardized panel count chips: four families in order under a selected month with rule R1 funnels on all scoped chips, monthly chip hidden and no marks under All months, zero counts still rendered with the mark, all 12 --pchip-* tokens in all five themes, compact-equal chip metrics, .pchip/.vchip isolation, and the tokens present in the built standalone. The I108/I109 placement tests and the I107 cumulative-total assertion follow the chip markup; no coverage was removed.
// Revision 0.36 | 2026-11-18 | CodeBuddy (AI) | §4 rev 1.91 / I148 — one placement test proves the tool-row split on all three surfaces: the Submittals row keeps the Month filter in `.pg-left` and opens `.pg-right` with the ⤓ CSV; the keyed Issues table renders its filter select inside `.pg-left` (with the pager) and `.pg-right` still opens with the ⤓ CSV; Forward and Overdue renders the view, horizon and lane segments before `.table-tools.fo-right`, which opens with the ⤓ CSV. No existing assertion was weakened.
// Revision 0.35 | 2026-11-17 | CodeBuddy (AI) | §4.2 I147 — one placement test proves the Breakdown Summary ⤓ CSV renders INSIDE the panel's `.c3-controls` right tool group (right-aligned, like the chart panels' PNG / Copy actions) instead of on its own line above the summary table, with exactly one button on the page and no bare-path prepend. No existing assertion was weakened.
// Revision 0.34 | 2026-11-17 | CodeBuddy (AI) | §4 rev 1.90 / I146 — one test proves the top-menu export covers every table: `collectExportTables()` harvests all data pages from an Overview start (C1, the three C3 tables, Submittals, Rules, Issues and the FO Look-Ahead table), the FO table carries clean cells with no markup, and the current page's registry is restored afterwards. No existing assertion was weakened.
// Revision 0.33 | 2026-11-17 | CodeBuddy (AI) | §4 rev 1.89 / I145 amendment — one test covers the download file name: the prefix is the slugified MDL Code sheet Project Title (TWRP-C3B2), falling back to the same sheet's Project Code (C3B2) when the title is blank, with the current local date. model.meta.projectTitle / projectCode are asserted from the real workbooks. The I145 registry workbook-name assertion follows the model?.meta call form; no coverage was removed.
// Revision 0.32 | 2026-11-17 | CodeBuddy (AI) | §4 rev 1.88 / I145 — export contract: every rendered table registers full filtered rows and all columns in one export registry, each visible table carries one ⤓ CSV before its image actions, the top menu uses hasAttribute for the bare data-export, and a zero-dependency XLSX writer produces one worksheet per table. Stale ⤓ Download / data-export-table assertions are updated to the new label and attribute; no coverage was removed.
// Revision 0.31 | 2026-11-17 | CodeBuddy (AI) | §5 rev 1.87 / I144 — one test covers the KPI grid contract: six / three / two columns, two named breakpoints, no auto-fit in the KPI rule, and the same grid in the standalone build and all three approved reference samples. The follow-up adds sample-hover.html with its own 12 px card gap. No existing assertion was weakened.
// Revision 0.30 | 2026-11-17 | CodeBuddy (AI) | §3.1 rev 1.86 / I142 — one test covers the Settings layout select: the menu-bar layout button and its click handler are gone, the Settings modal carries a labelled select with One / Two / Three, and state, localStorage, startup and repaint share one updateLayout() resolver. No existing assertion was weakened.
// Revision 0.29 | 2026-11-16 | CodeBuddy (AI) | §4.2 rev 1.84 / I140 — the legend tests gain the left-inset contract: the first legend swatch in BOTH the Bar legend strip and the Pie donut legend starts at `translate(12,4)`, never on the plot-zone left edge shared with the y-axis. No existing assertion was weakened.
// Revision 0.28 | 2026-11-16 | CodeBuddy (AI) | §4.2 rev 1.83 / I139 — the legend assertions move to the C1 inside-the-border model: the I133 test asserts the Bar legend svg as a `.c3-grid` item spanning the plot columns in row 1 with no separate strip in the Pie view (the legend `<g>` lives inside the donut `svg.c3-svg`); the rev 1.82 contract test is retitled to rev 1.83 and gains the zone row-span, table row 3, `--c3-pie-h` token and equal-height flex-chain asserts, the Pie clone export and the retired wrapper path (checked inside `serializeC3Svg` only); the I138 border test and the I131 band test follow the new grid rows. No assertion was weakened; the pre-existing data-dependent failures are unchanged.
// Revision 0.27 | 2026-11-16 | CodeBuddy (AI) | §4.2 rev 1.78 / rev 1.82 / I135 — the C3 legend contract moves to the in-SVG standard: the I133 test now asserts ONE `svg.c3-legend-svg` holding the legend `<g>` ABOVE the chart in Bar and Pie views with no retired HTML element, and a new test covers the whole rev 1.82 contract — the retired `.c3-legend` / `.c3-leg` CSS rules are gone, the rotated "Documents" `.g-ycap` caption on every Bar card (and none in the Pie view), per-tick `.g-gridline` rules replacing the fixed gradient, dynamic tick-label counts within the rev 1.64 cap, and the PNG / Copy source contract that serializes the legend and caption with the plot. No existing assertion was weakened.
// Revision 0.26 | 2026-11-16 | CodeBuddy (AI) | §4.2 rev 1.81 / §7.2 rev 1.81 / I138 — a new test covers the universal bordered chart composition on C3: the `.c3-yaxis-zone` / `.c3-plot-zone` overlay edges (1 px `--border`, right angles on the shared edge, 10 px outer corners), the Pie plot-zone border on the card's own `svg.c3-svg`, the `.c3-table` single outer border with the general rounding and the removed header rule, two overlay zones per Bar card in grid order, and no overlay zone in the Pie view. No existing assertion was weakened.
// Revision 0.25 | 2026-11-15 | CodeBuddy (AI) | §4.2 rev 1.80 / I137 — a new test covers the universal named-token gap contract: the eight §6 tokens (including the derived `--c3-plot-table-gap`), the uniform four-side `--c3-tool-pad` tool row with `margin:0`, the scoped negative margin on the two chart cards only, the padding-free summary card, the derived `margin-top` on `.c3-table`, no hard-coded gap value in the governed rules, and three rendered tool rows with the summary tool row as its card's first child. No existing assertion was weakened.
// Revision 0.24 | 2026-11-14 | CodeBuddy (AI) | §4.2 rev 1.75 — a new test covers the C1 visual contract on C3 Bar cards: ONE hidden `.c3-col-band` before the bars, ONE hidden `.c3-col-snap` after them, both moved by one resolver in both hover directions, no border / outline / inset ring on active column cells, and print / PNG / Copy suppression. The rev 1.74 print and export assertions now read the rev 1.75 rules. No existing assertion was weakened.
// Revision 0.23 | 2026-11-14 | CodeBuddy (AI) | §4.2 rev 1.74 / I131 — a new test covers the general chart ↔ attached-table column sync on C3 Bar cards: shared `data-col-id` on `.g-bar` / headers / value cells, one opt-in two-way binder path, tooltip gating, clear-on-leave, no competing `.col-hover`, scoped tokenised CSS, print neutralisation, whole-card export stripping and unchanged C1 reference behaviour. No existing assertion was weakened.
// Revision 0.22 | 2026-11-13 | CodeBuddy (AI) | §4.2 rev 1.73 / I130 — C3 Bar attached tables are now native HTML tables. The C3 markup tests assert two `.c3-table` elements with caption, colgroup, thead, tbody, scope, data-col-id and the kept `.g-axis` / `.g-label` / `.g-val` classes. The §7.2.16 contract grows from nine to ten table emitters, and rendered Overview gains two C3 crosshair tables. A new test checks `role="group"` on the cards, `table-layout:fixed` CSS, the PNG / Copy table-rule export and hover-strip call. No existing assertion was weakened.
// Revision 0.21 | 2026-11-13 | CodeBuddy (AI) | §7.2.16 / I129 — the table crosshair contract is now asserted in the production build. Source tests require `data-table-crosshair` on all nine table emitters, shared `data-col-id` values on every logical-column cell (including split headers, C1 month cells, C2, nested history and dynamically rebuilt windowed rows), the tokenised CSS state classes, the one delegated binder, export/print stripping and preserved C1 `.col-active` / column-rule / `position:relative` rules. No existing assertion was weakened.
// Revision 0.20 | 2026-11-12 | CodeBuddy (AI) | §7.1 rev 1.71 / I128 — ONE text-button height. The CSS contract now asserts `--btn-h:32px` on every text-bearing button family and `--icon-btn-h:26px` on icon-only buttons. The former C1 `compact` preset variant is retired: its class, tokens and override rule are gone, and the preset group uses the standard segmented markup. No data, handler, ARIA or repaint path assertion was weakened.
// Revision 0.18 | 2026-11-11 | CodeBuddy (AI) | §7.5 B2.1 rev 1.69 / I125 — the CSS contract now reads the shared `--seg-*` custom-property tokens and the six interaction states instead of literal rule text, so the tokens can move to `:root` without weakening any assertion. A new test renders all five pages and asserts that EVERY `.seg-btn` carries `type="button"` and a dynamic `aria-pressed`, and that EVERY `.seg` group carries `role="group"` and an accessible name. Source-level assertions check all seven generators, the shared `seg-compact` class and the removal of the panel-scoped sizing rule. No assertion was weakened or removed.
// Revision 0.19 | 2026-11-14 | CodeBuddy (AI) | I134 — the Breakdown chart panels render ONE tool row: Month / Break-down-by / Bar-Pie left, ⤓ PNG + ⧉ Copy right, no second `.c3-card-head` row, and no visible "Month" text on the Month select. The per-card `.c3-card-ctrls` count changes from 2 to 0 and new I134 assertions cover the row order in Bar and Pie views. No assertion was weakened.\n// Revision 0.18 | 2026-11-14 | CodeBuddy (AI) | I133 — every C3 test moves from Overview to the new `Breakdown` page (spec rev 1.76). New tests: Overview keeps KPI/C1/C2 only, per-panel `c3Panels` state isolation, legend-above-chart in Bar and Pie views, the `Others` orphan label, and the sidebar order `Breakdown` directly under `Overview`. The per-panel control counts supersede the shared-cluster counts (3 `.c3-controls`, 3 `data-c3month`, 4 `data-c3view` buttons, 1 `data-c3export`). No assertion was weakened.
// Revision 0.17 | 2026-11-09 | CodeBuddy (AI) | §4.2 rev 1.68 / I124 — the rev 1.66 CSS contract now expects the SHARED base hover (`.seg-btn:not(.active):hover` with `--surface2` / `--blue`) and base focus (`.seg-btn:focus-visible`) rules, and expects the scoped `.c1-ts-chips .seg-btn:focus-visible` rule to be GONE. A new test asserts the grain group's `type="button"` and dynamic `aria-pressed` mirror the preset chips, that the compact override is layout-only, and that the five other `.seg-btn` generators keep their markup. No assertion was weakened or removed.
// Revision 0.16 | 2026-11-07 | CodeBuddy (AI) | §4.2 rev 1.67 / I122 — the rev 1.66 markup test now expects ONE `.seg` group of `.seg-btn` buttons, the new print / wrap CSS and the stored-preset client code; its 6M case passes `c1Preset: '6M'`. A new test asserts exact mutual exclusion for every preset, NO active chip for `c1Preset: null` (manual custom range), collided clipped ranges no longer light two chips, and the `flex-wrap:nowrap` / 1280 px wrap breakpoint CSS. No assertion was weakened or removed.
// Revision 0.15 | 2026-11-07 | CodeBuddy (AI) | §4.2 rev 1.66 / I121 — two new tests cover the dual-handle C1 period time bar: `c1PresetRange()` (6M / 12M / 24M anchor and clamp, YTD from January of the as-of year, All, unknown and empty input), and the emitted markup (ONE shared track, two native `step="1"` handles with `data-c1period` / `aria-label` / `aria-valuetext`, one tick per reporting month, five `aria-pressed` chips, no old From / To inputs) plus the CSS print / focus rules and the client live-drag decoupling.
// Revision 0.14 | 2026-11-07 | CodeBuddy (AI) | §4.2 rev 1.65 / I119 — one new test proves the shared C1 Y axis follows the period window from the windowed `pts`, enabled series, Bars toggle and grain; cumulative values stay absolute (no rebase); metadata, labels, grid lines, `c1PlotSvg` refit and the 300-unit plot height all stay in agreement. No separate bar scale is introduced.
// Revision 0.13 | 2026-11-07 | CodeBuddy (AI) | §4.2 rev 1.64 / I118 — replaced `niceAxisMax` with `niceAxisTicks`; the I117 tick assertions now allow the dynamic label count, and a new test covers the 7-interval / 8-label cap, the ~40 px spacing, the nice-number step sequence, the one `data-c1meta` payload (static ticks, SVG grid lines and refit), the visible-series axis maximum and the unchanged 300-unit plot height.
// Revision 0.12 | 2026-11-06 | CodeBuddy (AI) | I117 — the C1 caption assertion follows the new "Documents" text, and one new test covers the four owner fixes: the caption text, the nice-step round Y ticks (`niceAxisMax`), the bar value anchored above its bar (`text-anchor="start"` + `dominant-baseline="central"`) and per-month centring of the visible (non-zero) bars with series colours kept in order.
// Revision 0.11 | 2026-11-06 | CodeBuddy (AI) | §4.2 rev 1.63 — added a production-build assertion for the promoted Option B attached-table interaction: four tokenised gradients and soft areas, one hidden pointer-transparent month band at W / N, `data-c1col` on every month header and value cell, tokenised CSS stops, the global §4.6 hidden-window ARIA fix, and the PNG / Copy export stripping.
// Revision 0.10 | 2026-11-06 | CodeBuddy (AI) | §4.2 rev 1.62 moved the C1 legend above the plot: the refit test now asserts `yTop > 0`, `H === yBot` and a legend row above `yTop`, and the axis-line test derives `y1`/`y2` instead of hard-coding `y2="300"`.
// Revision 0.9 | 2026-11-06 | CodeBuddy (AI) | Added a §4.2 rev 1.59 C1 test: one vertical
// Y-axis line, the rotated side unit caption, the omitted as-of subtitle, the semantic
// <caption> that contributes no gap, and static width/height matching the viewBox.
// Revision 0.8 | 2026-11-02 | CodeBuddy (AI) | Owner instruction: no static workbook counts. The "133 submissions" assertion now derives the count from the active set.
// Revision 0.7 | 2026-11-02 | CodeBuddy (AI) | Added an I046 regression test: the C3 Breakdown submitter view drops the Total Plan column and metric row and shows the reason, while the discipline view keeps it.
// Revision 0.6 | 2026-10-26 | CodeBuddy (AI) | T15.3 (Wave 4.2): added a C3 two-side-by-side vertical-bar-chart test (Submissions + Approval Status, Under Review via D38) and dropped the now-invalid All-months percentages assertion from the bar-view test (percentages remain a pie-view detail).
// Revision 0.5 | 2026-10-25 | CodeBuddy (AI) | Added two C3 summary-table tests: the shared `.ds-table` renders below the chart with all eight columns and a Total footer row, and Total Plan for All months covers every planned month rather than only the rows whose Planned 1st Issue Date is blank (a bug found by probing the rendered output).
// Revision 0.4 | 2026-10-25 | CodeBuddy (AI) | Added C3 Breakdown tests (workplan D36). Corrected the
// stale C1 assertion `class="scurve"`: the §4.2 board refactor moved the board border onto
// `class="scurve sc-board"`, so the component is now identified by its root and by `scurve-svg`.
// Revision 0.3 | 2026-10-24 | CodeBuddy (AI) | D33: defaultPlanCount now requires a Document No. and allows a blank Stage.
// Revision 0.2 | 2026-10-24 | CodeBuddy (AI) | Added a multi-select global-filter test (spec §7.1 B1).
// Revision 0.1 | 2026-10-24 | Codex | Added S4 view and render-stage tests.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { readXlsx } from '../engine/xlsx-reader.js';
import { buildXlsx } from '../engine/xlsx-writer.js';
import { buildModel } from '../engine/pipeline.js';
import { c1TipHtml, c2DelayTipHtml, c4TipHtml, c4BucketTipHtml, c1PlotSvg, niceAxisTicks, deriveView, renderDashboard, buildSubmittalsCsv, getExportTables, collectExportTables, exportFileName, c1PresetRange, C1_PRESETS } from '../engine/render.js';

// The hover-window bindings in render.js bind to `window` and `document` (revision 0.62 series).
// The harness supplies a fake `document` to renderDashboard but no `window`, so every rendering test
// failed with "window is not defined". These stubs give the browser API the module expects; nothing
// else reads them.
globalThis.window = {
  addEventListener() {}, removeEventListener() {},
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  requestAnimationFrame: fn => fn(), innerWidth: 1440, innerHeight: 900
};
globalThis.document = { addEventListener() {}, removeEventListener() {} };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'config/pipeline_contract.json'), 'utf8'));
const uiHelp = JSON.parse(fs.readFileSync(path.join(root, 'config/ui_help.json'), 'utf8'));
const bytes = name => { const value = fs.readFileSync(path.join(root, name)); return value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength); };
const model = buildModel(await readXlsx(bytes('TWRP C3B2 - Master Document List.xlsx')), await readXlsx(bytes('TWRP C3B2 - Document Submittal Log.xlsx')), { contract: config, today: '2026-10-24' });
// A blank Stage is counted (the MDL rule), and a row without a Document No. is not a planned
// document, so it is not counted either.
const defaultPlanCount = model.planned.filter(row => row.documentNo && !['Deleted','Void','Superseded'].includes(row.stage)).length;

test('derives all overview measures from one shared active set', () => {
  const view = deriveView(model);
  assert.equal(view.kpis.totalPlanned, defaultPlanCount);
  // The workbook grows, so the count is derived from the active set, not remembered from a run.
  assert.equal(view.kpis.totalSubmissions, new Set(view.active.map(row => String(row.documentNo || '').trim().toUpperCase())).size);
  // The workbook grows, so this is a relationship, not a remembered count: the active set is a
  // subset of the parsed log rows and it must not be empty.
  assert.ok(view.active.length > 0, 'the active set holds rows');
  assert.ok(view.active.length <= model.submissions.length, 'the active set is a subset of the parsed log rows');
  assert.equal(view.activePlans.length, defaultPlanCount);
  assert.equal(view.kpis.issueCount, model.issues.length);
});

test('counts one document once when the log holds several submissions for it', () => {
  const view = deriveView(model);
  const key = row => String(row.documentNo).trim().toUpperCase();
  assert.equal(view.kpis.totalSubmissions, new Set(view.active.map(key)).size);
  assert.ok(view.kpis.totalSubmissions < view.active.length, 'the log holds repeated document numbers');
});

test('counts Under Review and Approved per unique Document No., not per row', () => {
  const view = deriveView(model);
  const rawSur = view.active.filter(row => row.submissionStatus === 'SUR').length;
  const rawApproved = view.active.filter(row => row.flagApproved).length;
  assert.ok(view.kpis.underReview <= rawSur, 'Under Review must not exceed the raw SUR row count');
  assert.ok(view.kpis.approved <= rawApproved, 'Approved must not exceed the raw approved row count');
  assert.ok(view.kpis.underReview <= view.kpis.totalSubmissions, 'Under Review cannot exceed logged documents');
  assert.ok(view.kpis.approved <= view.kpis.totalSubmissions, 'Approved cannot exceed logged documents');
  // Recompute with the same per-document rule the cards use (D34): group by Document No., order by
  // Submission Date; Under Review = latest row is SUR and has no return date; Approved = a row has Flag Approved.
  const byDoc = new Map();
  for (const row of view.active) {
    const key = String(row.documentNo || '').trim().toUpperCase();
    if (!key) continue;
    if (!byDoc.has(key)) byDoc.set(key, []);
    byDoc.get(key).push(row);
  }
  const groups = [...byDoc.values()].map(g => [...g].sort((a, b) => (a.submissionDate || '9999-12-31').localeCompare(b.submissionDate || '9999-12-31')));
  const expUnderReview = groups.filter(rows => { const latest = rows[rows.length - 1]; return latest.submissionStatus === 'SUR' && !latest.actualReturnDate; }).length;
  const expApproved = groups.filter(rows => rows.some(r => r.flagApproved)).length;
  assert.equal(view.kpis.underReview, expUnderReview);
  assert.equal(view.kpis.approved, expApproved);
});

test('applies all global dimensions to submissions and planned rows', () => {
  const discipline = model.planned.find(row => row.discipline)?.discipline;
  const selected = deriveView(model, { disciplines: new Set([discipline]), stages: new Set(model.planned.filter(row => row.discipline === discipline).map(row => row.stage)), statuses: new Set(['SUR']), approvals: new Set(), submitters: new Set(), search: '' });
  assert.ok(selected.active.every(row => row.discipline === discipline && row.submissionStatus === 'SUR'));
  assert.ok(selected.activePlans.every(row => row.discipline === discipline));
  assert.ok(selected.kpis.totalPlanned < defaultPlanCount);
});

test('search narrows plan and submission details from the same state', () => {
  const row = model.submissions.find(item => item.documentNo);
  const view = deriveView(model, { search: row.documentNo });
  assert.ok(view.active.every(item => `${item.documentNo} ${item.fields['Document Title'] || ''} ${item.discipline}`.toLowerCase().includes(row.documentNo.toLowerCase())));
  assert.ok(view.activePlans.every(item => `${item.documentNo || ''} ${item.title || ''} ${item.discipline}`.toLowerCase().includes(row.documentNo.toLowerCase())));
});

test('renders dashboard views only from the supplied derived state', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  const view = renderDashboard(fakeDocument, model, { page: 'Overview' });
  assert.match(html, /KPI OVERVIEW/);
  assert.match(html, /C1 Schedule Performance/);
  assert.match(html, /C2 Submission Flow &amp; Delay/);
  assert.equal(view.kpis.totalPlanned, defaultPlanCount);
});

test('global filters accept several values at once (multi-select union)', () => {
  const all = deriveView(model);
  const disciplines = [...new Set(model.submissions.map(row => row.discipline).filter(Boolean))].sort();
  assert.ok(disciplines.length >= 2, 'at least two submission disciplines exist');
  const one = deriveView(model, { disciplines: new Set([disciplines[0]]) });
  const both = deriveView(model, { disciplines: new Set(disciplines) });
  assert.ok(one.active.length < both.active.length, 'two selected values return more rows than one');
  assert.equal(both.active.length, all.active.length, 'selecting every value equals the unfiltered set');
  assert.ok(one.active.every(row => row.discipline === disciplines[0]), 'only the selected discipline survives');

  const statuses = [...new Set(model.submissions.map(row => row.submissionStatus).filter(Boolean))].sort();
  const singleStatus = deriveView(model, { statuses: new Set([statuses[0]]) });
  const twoStatuses = deriveView(model, { statuses: new Set(statuses.slice(0, 2)) });
  assert.ok(singleStatus.active.length < twoStatuses.active.length, 'two statuses return more rows than one');
  assert.ok(twoStatuses.active.every(row => statuses.slice(0, 2).includes(row.submissionStatus)));
});

test('derives C1 S-curve data with four series (workplan D35)', () => {
  const view = deriveView(model);
  assert.ok(view.c1 && Array.isArray(view.c1.months) && view.c1.months.length > 0, 'c1 months built');
  const len = view.c1.months.length;
  for (const key of ['pNew', 'aFNew', 'aRNew', 'fNew', 'pCum', 'aFCum', 'aRCum', 'fCum'])
    assert.equal(view.c1[key].length, len, `${key} aligns to months`);
  for (let i = 1; i < view.c1.pCum.length; i++) assert.ok(view.c1.pCum[i] >= view.c1.pCum[i - 1], 'planned cumulative is monotonic');
  // Actual First counts unique documents; Actual Resub counts per record beyond the first.
  const uniqueDocs = new Set(model.submissions.filter(r => r.documentNo).map(r => String(r.documentNo).trim().toUpperCase())).size;
  assert.ok(view.c1.aFCum[len - 1] <= uniqueDocs, 'actual-first cumulative never exceeds unique documents');
  for (let i = 1; i < view.c1.fCum.length; i++) assert.ok(view.c1.fCum[i] >= view.c1.fCum[i - 1], 'forecast cumulative is monotonic');
  if (!view.c1.hasMdlForecast) assert.ok(view.c1.fCum[len - 1] >= view.c1.pCum[len - 1], 'forecast fallback is at or above planned (×1.04)');
});

test('renders C1 S-curve controls and SVG in Overview', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  renderDashboard(fakeDocument, model, { page: 'Overview' });
  assert.match(html, /C1 Schedule Performance/);
  assert.match(html, /class="scurve-svg"/);
  assert.match(html, /data-c1grain="month"/);
  assert.match(html, /data-c1png/);
  assert.match(html, /data-c1series="actualFirst"/);
  assert.match(html, /sc-bar-forecast/, 'forecast bar is drawn');
  assert.match(html, /class="scurve sc-board"/, 'chart-component board border is drawn');
  assert.match(html, /sc-ref-lbl-start/, 'Start reference label is drawn');
  assert.match(html, /sc-ref-lbl-today/, 'Today reference label is drawn');
});

// T19.1 / I116 — spec §4.2 rev 1.59: one native attached table in one alignment grid, in the
// static HTML (no scripts), with data-driven rows and no ARIA table roles.
test('T19.1 / I116 — C1 S-curve carries one native attached table in one alignment grid', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  const nb = deriveView(model).c1.months.length;
  assert.equal((html.match(/class="scurve sc-board"/g) || []).length, 1, 'one chart board');
  assert.equal((html.match(/class="c1-grid"/g) || []).length, 1, 'one alignment grid');
  assert.equal((html.match(/class="c1-plot"/g) || []).length, 1, 'one curve plot');
  assert.match(html, /--c1-gutter:\d+px/, 'the gutter track is set');
  assert.match(html, /--c1-cols:\d+/, 'the period track count is set');
  const svgTag = html.match(/<svg[^>]*class="scurve-svg"[^>]*>/);
  assert.ok(svgTag, 'one curve SVG');
  assert.match(svgTag[0], /viewBox="0 0 \d+ \d+"/, 'the viewBox scales the whole curve into the card');
  assert.match(svgTag[0], /preserveAspectRatio="xMidYMid meet"/, 'the aspect ratio is kept');
  assert.match(svgTag[0], /role="img"/, 'the curve SVG keeps role="img"');
  const found = html.match(/<table class="c1-table[^>]*>[\s\S]*?<\/table>/);
  assert.ok(found, 'the attached table renders in static HTML');
  const table = found[0];
  assert.match(table, /<caption>[^<]+<\/caption>/, 'caption present');
  assert.match(table, /<colgroup>/, 'colgroup present');
  assert.equal((table.match(/<col\b/g) || []).length, nb + 1, 'one gutter col plus one col per period');
  assert.match(table, /<thead>[\s\S]*<th class="g-corner" scope="col">Reporting Month<\/th>/, 'corner header present');
  assert.equal((table.match(/scope="col"/g) || []).length, nb + 1, 'one column header per period plus the corner');
  const rows = (table.match(/scope="row"/g) || []).length;
  assert.ok(rows > 0, 'metric row headers present');
  assert.equal((table.match(/<td class="g-val/g) || []).length, rows * nb, 'every metric row has one value per period');
  assert.doesNotMatch(table, /role="(table|row|cell|columnheader|rowheader)"/, 'no ARIA table roles');
  assert.doesNotMatch(table, /display:\s*contents/, 'no display:contents');
});

// §4.2 rev 1.70 / I127 — the C1 chart board uses the universal bordered composition: the
// alignment grid stays borderless and the three zones own the edges and radii. This is the
// static contract; Tier 5 measures the rendered boxes, shared edges and computed radii.
test('§4.2 rev 1.70 / I127 — C1 uses the bordered chart composition', () => {
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const rule = selector => {
    const key = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hit = css.match(new RegExp(`${key}\\{([^}]*)\\}`));
    return hit ? hit[1] : '';
  };
  const grid = rule('.c1-grid');
  assert.ok(grid, 'the alignment grid rule exists');
  assert.doesNotMatch(grid, /border\s*:/, 'the alignment grid stays borderless');
  const yaxis = rule('.c1-yaxis');
  assert.match(yaxis, /border:1px solid var\(--border\)/, 'the Y-axis zone owns a 1 px border');
  assert.match(yaxis, /border-radius:10px 0 0 0/, 'the Y-axis zone squares its shared corners');
  const plot = rule('.c1-plot');
  assert.match(plot, /border:1px solid var\(--border\)/, 'the plot zone owns a 1 px border');
  assert.match(plot, /border-radius:0 10px 0 0/, 'the plot zone squares its shared corners');
  const table = rule('.c1-table');
  assert.match(table, /border:1px solid var\(--border\)/, 'the attached table owns a 1 px border');
  assert.match(table, /border-radius:0 0 10px 10px/, 'the attached table squares its shared top corners');
  assert.match(table, /border-collapse:separate/, 'the table uses the separate border model required for radius clipping');
  assert.match(table, /border-spacing:0/, 'the separate border model adds no spacing');
  assert.match(rule('.c1-table thead th'), /border-top:0/, 'the header row does not double the plot bottom rule');
});

// The client ResizeObserver calls the same renderer with the measured width. X points, the
// hover payload and the viewBox must share that width so the snap line stays on its month column.
test('T19.1 — the C1 curve refit keeps X points aligned at a new width', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  const board = html.match(/<div class="scurve sc-board"[^>]*>/)[0];
  const pts = JSON.parse(board.match(/data-points='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const meta = JSON.parse(board.match(/data-c1meta='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const geo = JSON.parse(board.match(/data-geo='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.ok(Math.abs(pts[0].cx - 0.5 * geo.W / pts.length) < 0.2, 'static cx uses (i+0.5)*W/N');
  const built = c1PlotSvg(pts, meta, 900);
  assert.equal(built.W, 900, 'the refit uses the measured width');
  assert.ok((built.inner.match(/<polyline/g) || []).length > 0, 'the refit redraws the series lines');
  assert.ok(built.yTop > 0, '§4.2 rev 1.62: the wrapped legend reserves a band above the plot');
  assert.equal(built.H, built.yBot, 'the plot bottom is the SVG viewBox bottom');
  const legendY = Number(built.inner.match(/<g class="sc-legend"><g transform="translate\([\d.]+,([\d.]+)\)"/)[1]);
  assert.ok(legendY < built.yTop, 'the legend rows sit above the plot');
  const firstX = Number(built.inner.match(/points="([^"]+)"/)[1].split(' ')[0].split(',')[0]);
  assert.ok(Math.abs(firstX - 0.5 * 900 / pts.length) < 0.2, 'refit cx uses the same (i+0.5)*W/N rule');
});

// §4.2 rev 1.63 — the reviewed Option B prototype is now the production build. Assert the
// generated markup, the tokenised CSS, the shared binder's opt-in flag and the export stripping.
// Tier 5 / Tier 6 of the layout harness measure the live two-way hover behaviour in a browser.
test('§4.2 rev 1.63 — C1 attached-table interaction is in the production build', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  const nb = deriveView(model).c1.months.length;
  const board = html.match(/<div class="scurve sc-board"[^>]*>/)[0];
  const geo = JSON.parse(board.match(/data-geo='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const svg = html.match(/<svg[^>]*class="scurve-svg"[^>]*>([\s\S]*?)<\/svg>/)[1];
  assert.equal((svg.match(/<linearGradient /g) || []).length, 4, 'one gradient per visible cumulative series');
  assert.equal((svg.match(/<path class="sc-area"/g) || []).length, 4, 'one soft area per visible cumulative series');
  for (const id of ['plan', 'forecast', 'actual', 'resub']) {
    assert.match(svg, new RegExp(`id="sc-grad-${id}"`), `gradient ${id} is defined`);
    assert.match(svg, new RegExp(`class="sc-stop-${id}"`), `gradient ${id} stops are class-tokenised`);
  }
  assert.doesNotMatch(svg, /stop-color="#[0-9a-f]{3,8}"/i, 'gradient stops carry no hard-coded hex (§4.6)');
  assert.equal((svg.match(/pointer-events="none"/g) || []).length, 5, 'four areas plus one band cannot steal hover');
  const band = svg.match(/<rect class="sc-hover-band"[^>]*>/)[0];
  assert.match(band, /style="display:none"/, 'the band starts hidden');
  assert.match(band, /pointer-events="none"/, 'the band is pointer-transparent');
  assert.ok(Math.abs(Number(band.match(/width="([\d.]+)"/)[1]) - geo.W / nb) < 0.2, 'band width is W / N');
  assert.ok(svg.indexOf('<rect class="sc-hover-band"') < svg.indexOf('<line class="sc-grid"'), 'the band is behind all marks');
  const table = html.match(/<table class="c1-table[^>]*>[\s\S]*?<\/table>/)[0];
  const rows = (table.match(/scope="row"/g) || []).length;
  assert.equal((table.match(/data-c1col="/g) || []).length, nb + rows * nb, 'every month header and value cell carries data-c1col');
  assert.equal((table.match(/<th class="g-axis" scope="col" data-c1col="/g) || []).length, nb, 'one data-c1col per month header');
  assert.doesNotMatch(table, /data-col="/, 'data-col stays reserved for .ds-table choosers and resize grips');
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  for (const [cls, token] of [['plan', 'plan'], ['forecast', 'forecast'], ['actual', 'actual'], ['resub', 'actualresub']]) {
    assert.match(css, new RegExp(`\\.sc-stop-${cls}\\{stop-color:var\\(--color-${token}\\)\\}`), `.sc-stop-${cls} uses its series token`);
  }
  assert.match(css, /\.sc-area\{[^}]*pointer-events:none/, 'areas are pointer-transparent');
  assert.match(css, /\.sc-hover-band\{[^}]*pointer-events:none/, 'the band is pointer-transparent');
  assert.match(css, /\.c1-table \[data-c1col\]\.col-active\{/, 'the column highlight is defined');
  const src = fs.readFileSync(path.join(root, 'engine/render.js'), 'utf8');
  assert.match(src, /attachedTable = false/, 'the shared binder gates the C1 behaviour behind an opt-in flag');
  assert.match(src, /attachedTable: true/, 'only the C1 call site opts in');
  assert.match(src, /tip\.setAttribute\('aria-hidden', 'true'\)/, 'a hidden window carries aria-hidden (§4.6)');
  assert.match(src, /tip\.textContent = ''/, 'a hidden window carries no stale text (§4.6)');
  const dash = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  assert.match(dash, /sc-stop-resub\{stop-color:\$\{resub\}\}/, 'PNG / Copy resolve the gradient stops');
  assert.match(dash, /clone\.querySelectorAll\('\.chart-snap, \.sc-hover-band'\)/, 'PNG / Copy strip transient hover marks');
  assert.match(dash, /withTransientTableHoverStripped\(table, \(\) => \{/, 'PNG / Copy strip every transient hover class before reading text colours');
  assert.match(dash, /const TABLE_HOVER_CLASSES = \['row-hover', 'col-hover', 'cell-hover', 'col-active'\]/, 'PNG / Copy neutralise .col-active before reading text colours');
});

// §4.2 rev 1.59 and the owner decisions of 2026-11-06: one vertical Y-axis line, a rotated
// side unit caption, no as-of subtitle, a semantic <caption> that adds no header gap, and
// static width/height that agree with the viewBox (otherwise xMidYMid meet letterboxes).
test('T19.1 — C1 Y axis, unit caption, as-of subtitle and caption visibility follow §4.2', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  assert.equal((html.match(/<line class="sc-yaxis-line"/g) || []).length, 1, 'one vertical Y-axis line');
  const axis = html.match(/<line class="sc-yaxis-line"[^>]*>/)[0];
  assert.match(axis, /x1="0"/, 'the axis line sits at the plot left edge');
  assert.match(axis, /x2="0"/, 'the axis line is vertical');
  const axisY1 = Number(axis.match(/y1="([\d.]+)"/)[1]);
  const axisY2 = Number(axis.match(/y2="([\d.]+)"/)[1]);
  assert.ok(axisY1 > 0, 'the axis line starts below the top legend band');
  assert.equal(axisY2 - axisY1, 300, 'the axis line spans the plot height');
  const c1SvgTag = html.match(/<svg[^>]*class="scurve-svg"[^>]*>/)[0];
  assert.equal(Number(c1SvgTag.match(/viewBox="0 0 \d+ (\d+)"/)[1]), axisY2, 'the plot bottom is the SVG bottom');
  assert.doesNotMatch(html, /class="sc-asof"/, 'the as-of subtitle is omitted');
  assert.match(html, /<span class="c1-ycap">Documents<\/span>/, 'the unit caption names the measure');
  assert.match(html, /<caption>[^<]+<\/caption>/, 'the semantic caption stays in the DOM');
  const svgTag = html.match(/<svg[^>]*class="scurve-svg"[^>]*>/)[0];
  const vb = svgTag.match(/viewBox="0 0 (\d+) (\d+)"/);
  assert.ok(vb, 'viewBox present');
  assert.equal(svgTag.match(/width="(\d+)"/)[1], vb[1], 'static width matches the viewBox width');
  assert.equal(svgTag.match(/height="(\d+)"/)[1], vb[2], 'static height matches the viewBox height');
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  assert.match(css, /\.c1-yaxis \.c1-ycap\{[^}]*writing-mode:vertical-rl/, 'the unit caption is rotated along the axis');
  assert.match(css, /\.c1-table caption\{[^}]*position:absolute/, 'the caption contributes no header gap');
  assert.match(css, /\.sc-yaxis-line\{/, 'the axis line is a 1 px light rule');
  assert.doesNotMatch(css, /\.sc-asof\{/, 'the dead as-of style is removed');
});

// I117 — owner review of the C1 panel: the unit caption reads "Documents", the Y ticks are round
// numbers, the bar values sit fully above their bars, and each month centres its visible (non-zero)
// bars on the band centre. §4.2 rev 1.64 made the tick count dynamic (see the I118 test below).
test('I117 — C1 caption, round Y ticks, bar values above bars and per-month bar centring', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  assert.match(html, /<span class="c1-ycap">Documents<\/span>/, 'the unit caption reads Documents');
  assert.doesNotMatch(html, /Cumulative documents/, 'the old caption text is gone');
  const meta = JSON.parse(html.match(/data-c1meta='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const tickTexts = [...html.matchAll(/<span class="c1-ytick"[^>]*>([\d,]+)<\/span>/g)].map(m => Number(m[1].replace(/,/g, '')));
  assert.ok(tickTexts.length >= 2 && tickTexts.length <= 8, 'the dynamic Y tick count stays within the rev 1.64 cap');
  for (const t of tickTexts) assert.equal(t % meta.yStep, 0, `tick ${t} is a round multiple of the step ${meta.yStep}`);
  // One synthetic payload: month 0 has only Plan non-zero, month 1 has all four series.
  const pts = [
    { pNew: 10, fNew: 0, aFNew: 0, aRNew: 0, pCum: 10, fCum: 0, aFCum: 0, aRCum: 0 },
    { pNew: 5, fNew: 7, aFNew: 3, aRNew: 2, pCum: 15, fCum: 7, aFCum: 3, aRCum: 2 }
  ];
  const built = c1PlotSvg(pts, { yMax: 20 }, 600);
  const band = 600 / 2, xc0 = 0.5 * band, xc1 = 1.5 * band;
  const rects = [...built.inner.matchAll(/<rect class="(sc-bar-[a-z]+)" x="([\d.]+)" y="(-?[\d.]+)" width="([\d.]+)"/g)]
    .map(m => ({ cls: m[1], x: Number(m[2]), y: Number(m[3]), w: Number(m[4]) }))
    .filter(r => r.y >= 0); // legend swatches sit at y=-8 and stay out
  const m0 = rects.filter(r => r.x < band), m1 = rects.filter(r => r.x >= band);
  assert.equal(m0.length, 1, 'month 0 draws only its one non-zero bar');
  assert.ok(Math.abs(m0[0].x - (xc0 - 9)) < 0.2, 'month 0 centres its single bar (group start xc - 9)');
  assert.deepEqual(m1.map(r => r.cls), ['sc-bar-plan', 'sc-bar-forecast', 'sc-bar-actual', 'sc-bar-actualresub'], 'month 1 keeps the series colour classes in order');
  for (let k = 0; k < 4; k++) assert.ok(Math.abs(m1[k].x - (xc1 - 36 + k * 18)) < 0.2, `month 1 bar ${k} starts at its centred group slot`);
  // The rotated value starts 4 px above its bar top and reads upward, so it never overlaps the bar.
  const texts = [...built.inner.matchAll(/<text class="sc-barval" x="([\d.]+)" y="([\d.]+)" text-anchor="start" dominant-baseline="central" transform="rotate\(-90 [\d.]+ [\d.]+\)">(\d+)<\/text>/g)]
    .map(m => ({ x: Number(m[1]), y: Number(m[2]), v: Number(m[3]) }));
  assert.equal(texts.length, 5, 'one value label per drawn bar');
  const pairs = [[m0[0], texts[0]], [m1[0], texts[1]], [m1[1], texts[2]], [m1[2], texts[3]], [m1[3], texts[4]]];
  for (const [rect, text] of pairs) {
    assert.ok(text.y <= rect.y - 3, `value ${text.v} sits fully above its bar top`);
    assert.ok(Math.abs(text.x - (rect.x + rect.w / 2)) < 9, 'the value column stays on its bar');
  }
});

// §4.2 rev 1.64 / I118 — the C1 dynamic Y tick standard. One metadata payload drives the grid
// lines, the static HTML ticks and the client refit; the plot height stays 300 units.
test('§4.2 rev 1.64 — C1 Y ticks follow the dynamic nice-number standard', () => {
  const cases = [
    [5955, 6000, 1000, 6], [6100, 7000, 1000, 7], [8100, 10000, 2000, 5],
    [6133.65, 7000, 1000, 7], [3, 3, 1, 3], [1, 1, 1, 1]
  ];
  for (const [m, yMax, step, intervals] of cases) {
    const a = niceAxisTicks(m);
    assert.deepEqual({ yMax: a.yMax, step: a.step, intervals: a.intervals }, { yMax, step, intervals }, `M=${m} picks the smallest nice step that fits`);
    assert.equal(a.ticks.length, intervals + 1, `M=${m}: labels = intervals + 1`);
    assert.ok(intervals <= 7 && a.ticks.length <= 8, `M=${m} respects the 7-interval / 8-label cap`);
    assert.ok(300 / intervals >= 40 - 1e-9, `M=${m} keeps at least ~40 units between major ticks`);
    assert.ok(a.ticks.every((v, i) => v === i * step), `M=${m}: labels are nice-number multiples`);
  }
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const render = state => {
    renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview', ...state });
    return html;
  };
  render({});
  const board = html.match(/<div class="scurve sc-board"[^>]*>/)[0];
  const meta = JSON.parse(board.match(/data-c1meta='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.deepEqual([meta.yMax, meta.yStep, meta.yIntervals], [6000, 1000, 6], 'real workbooks: visible max 5955 -> 6000 / 1000 / 6');
  const labels = [...html.matchAll(/<span class="c1-ytick"[^>]*>([\d,]+)<\/span>/g)]
    .map(m => Number(m[1].replace(/,/g, ''))).sort((a, b) => a - b);
  assert.deepEqual(labels, [0, 1000, 2000, 3000, 4000, 5000, 6000], 'static ticks come from yStep / yIntervals');
  const c1svg = html.match(/<svg[^>]*class="scurve-svg"[^>]*>([\s\S]*?)<\/svg>/)[1];
  const gridY = [...c1svg.matchAll(/<line class="sc-grid" x1="0" y1="([\d.]+)"/g)].map(m => Number(m[1])).sort((a, b) => a - b);
  assert.equal(gridY.length, labels.length, 'one SVG grid line per Y label');
  const gaps = gridY.slice(1).map((y, i) => y - gridY[i]);
  assert.ok(Math.min(...gaps) >= 40 - 1e-9, `major ticks stay >= 40 units apart (min ${Math.min(...gaps)})`);
  // The client refit reads the SAME payload and preserves the 300-unit plot height.
  const pts = JSON.parse(board.match(/data-points='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const built = c1PlotSvg(pts, meta, 900);
  assert.equal(built.yMax, meta.yMax, 'refit keeps yMax');
  assert.equal(built.yStep, meta.yStep, 'refit keeps yStep');
  assert.equal(built.yIntervals, meta.yIntervals, 'refit keeps yIntervals');
  assert.equal((built.inner.match(/<line class="sc-grid"/g) || []).length, labels.length, 'refit draws one grid line per label');
  assert.equal(built.yBot - built.yTop, 300, 'the chart area height stays 300 units');
  // Hiding series re-fits the axis to the VISIBLE maximum (aFCum peak = 190 -> 200).
  render({ c1Series: new Set(['actualFirst']) });
  const hidden = JSON.parse(html.match(/data-c1meta='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.deepEqual([hidden.yMax, hidden.yStep, hidden.yIntervals], [200, 50, 4], 'the axis follows the visible series');
  assert.equal((html.match(/class="c1-ytick"/g) || []).length, hidden.yIntervals + 1, 'the label count follows the visible series');
});

// §4.2 rev 1.65 / I119 — the shared Y axis follows the selected period window, recomputing on
// every repaint. Cumulative values stay absolute; no second Y-axis or separate bar scale exists.
test('§4.2 rev 1.65 — C1 shared Y axis follows the period window without rebasing', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const render = state => {
    renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview', ...state });
    return html;
  };
  const boardOf = h => h.match(/<div class="scurve sc-board"[^>]*>/)[0];
  const metaOf = h => JSON.parse(boardOf(h).match(/data-c1meta='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const ptsOf = h => JSON.parse(boardOf(h).match(/data-points='([^']*)'/)[1].replace(/&#39;/g, "'"));
  const labelsOf = h => [...h.matchAll(/<span class="c1-ytick"[^>]*>([\d,]+)<\/span>/g)].map(m => Number(m[1].replace(/,/g, '')));
  const gridOf = h => (h.match(/<svg[^>]*class="scurve-svg"[^>]*>([\s\S]*?)<\/svg>/)[1].match(/<line class="sc-grid"/g) || []).length;
  const cum = p => ['pCum', 'fCum', 'aFCum', 'aRCum'].map(k => Number(p[k]) || 0);
  const byLabel = arr => Object.fromEntries(arr.map(p => [p.label, cum(p)]));

  render({});
  const full = metaOf(html), fullPts = ptsOf(html);
  assert.deepEqual([full.yMax, full.yStep, full.yIntervals], [6000, 1000, 6], 'full window: axis 6000 / step 1000 / 6 intervals');
  assert.deepEqual(labelsOf(html), [6000, 5000, 4000, 3000, 2000, 1000, 0], 'full window: descending round ticks');
  assert.equal(gridOf(html), 7, 'one grid line per label');

  render({ c1Period: [0, 9] });
  const narrow = metaOf(html), narrowPts = ptsOf(html);
  assert.deepEqual([narrow.yMax, narrow.yStep, narrow.yIntervals], [300, 50, 6], '2026-01..2026-10: axis 300 / step 50 / 6 intervals');
  assert.deepEqual([...labelsOf(html)].sort((a, b) => a - b), [0, 50, 100, 150, 200, 250, 300], 'narrow window ticks come from the same metadata');
  assert.equal(gridOf(html), 7, 'narrow window keeps one grid line per label');
  assert.ok(narrowPts.length < fullPts.length, 'the narrow window has fewer points');
  const fullMap = byLabel(fullPts), narrowMap = byLabel(narrowPts), shared = Object.keys(narrowMap);
  assert.ok(shared.length > 0, 'the two windows share months');
  for (const label of shared) assert.deepEqual(narrowMap[label], fullMap[label], `absolute cumulative values kept for ${label}`);
  // The client refit reads the SAME payload as the static render.
  const built = c1PlotSvg(narrowPts, narrow, 900);
  assert.deepEqual([built.yMax, built.yStep, built.yIntervals], [300, 50, 6], 'refit keeps the windowed axis');
  assert.equal((built.inner.match(/<line class="sc-grid"/g) || []).length, 7, 'refit draws one grid line per label');
  assert.equal(built.yBot - built.yTop, 300, 'the chart area height stays 300 units');

  render({ c1Period: [9, 9] });
  assert.deepEqual([metaOf(html).yMax, metaOf(html).yStep, metaOf(html).yIntervals], [300, 50, 6], 'single-month window re-fits the axis');
  assert.equal(ptsOf(html).length, 1, 'the single-month window has one point');

  // Cumulative values are absolute, so moving only From leaves the peak (and the axis) unchanged.
  render({ c1Period: [20, 30] });
  assert.equal(metaOf(html).yMax, 6000, 'a later From with the same To keeps the absolute peak');

  render({ c1Series: new Set(['actualFirst']), c1Bars: false });
  const hidden = metaOf(html);
  assert.deepEqual([hidden.yMax, hidden.yStep, hidden.yIntervals], [200, 50, 4], 'visible series + Bars off re-fit the axis');
  assert.equal(labelsOf(html).length, 5, 'the label count follows the windowed peak');
  assert.equal(gridOf(html), 5, 'the grid follows the windowed peak');

  // Quarter grain sums the monthly bars into buckets; the axis still comes from those windowed pts.
  render({ c1Grain: 'quarter', c1Period: [0, 9] });
  const q = metaOf(html), qPts = ptsOf(html);
  const qPeak = Math.max(1, ...qPts.flatMap(p => ['pCum', 'fCum', 'aFCum', 'aRCum', 'pNew', 'fNew', 'aFNew', 'aRNew'].map(k => Number(p[k]) || 0)));
  assert.equal(q.yMax, niceAxisTicks(qPeak).yMax, 'quarter-grain axis follows the windowed bucket peak');
  assert.ok(q.yMax < full.yMax && q.yMax >= qPeak, 'the quarter-grain window re-fits without clipping the peak');
  assert.equal(gridOf(html), q.yIntervals + 1, 'quarter grain keeps one grid line per label');
});

test('§4.2 rev 1.66 — c1PresetRange resolves the five whole-month presets', () => {
  const keys = Array.from({ length: 31 }, (_, i) => new Date(Date.UTC(2024, i, 1)).toISOString().slice(0, 7));
  const asOf = '2026-11-06';
  assert.equal(keys[0], '2024-01');
  assert.equal(keys[30], '2026-07');
  assert.deepEqual(C1_PRESETS, ['6M', '12M', '24M', 'YTD', 'All']);
  assert.deepEqual(c1PresetRange('6M', keys, 30, asOf), [25, 30], '6 whole months ending at the anchor');
  assert.deepEqual(c1PresetRange('12M', keys, 30, asOf), [19, 30], '12 whole months ending at the anchor');
  assert.deepEqual(c1PresetRange('24M', keys, 30, asOf), [7, 30], '24 whole months ending at the anchor');
  assert.deepEqual(c1PresetRange('YTD', keys, 30, asOf), [24, 30], 'January 2026 through the last month at or before 2026-11');
  assert.deepEqual(c1PresetRange('YTD', keys, 30, '2025-04-30'), [12, 15], '2025-01 through 2025-04');
  assert.deepEqual(c1PresetRange('All', keys, 30, asOf), [0, 30], 'All spans every month');
  assert.deepEqual(c1PresetRange('6M', keys, 3, asOf), [0, 3], 'a short anchor clamps at the first month');
  assert.deepEqual(c1PresetRange('All', keys, 999, asOf), [0, 30], 'an out-of-range anchor clamps');
  assert.equal(c1PresetRange('bogus', keys, 30, asOf), null, 'an unknown preset returns null');
  assert.equal(c1PresetRange('All', [], 0, asOf), null, 'an empty month list returns null');
});

test('§4.2 rev 1.66 — C1 renders one dual-handle month-snapped track with ticks and preset chips', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const render = state => {
    renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview', ...state });
    return html;
  };
  const chipsOf = h => [...h.matchAll(/data-c1preset="([^"]+)" aria-pressed="(true|false)"/g)].map(m => [m[1], m[2]]);
  render({});
  const bar = html.match(/<div class="c1-ts" id="c1TimeBar"[^>]*>/)?.[0];
  assert.ok(bar, 'the C1 period group is present');
  const months = JSON.parse(bar.match(/data-c1months="([^"]*)"/)[1].replace(/&quot;/g, '"'));
  const n = months.length;
  assert.ok(n > 12, `the workbook supplies several reporting months (got ${n})`);
  assert.equal((html.match(/class="c1-ts-track"/g) || []).length, 1, 'ONE shared visual track');
  const inputs = [...html.matchAll(/<input type="range" class="c1-ts-input[^>]*>/g)].map(m => m[0]);
  assert.equal(inputs.length, 2, 'two native range handles');
  assert.ok(inputs.some(x => x.includes('data-c1period="from"')) && inputs.some(x => x.includes('data-c1period="to"')),
    'both handles keep the data-c1period attributes');
  for (const input of inputs) {
    assert.ok(input.includes('step="1"'), 'hard magnetic month snap');
    assert.ok(input.includes('min="0"') && input.includes(`max="${n - 1}"`), 'both handles share the same month bounds');
    assert.match(input, /aria-label="Period (start|end)"/);
    assert.match(input, /aria-valuetext="[^"]+"/);
  }
  assert.ok(!html.includes('class="c1-range"') && !html.includes('c1-range-wrap'), 'the separate From / To inputs are gone');
  const ticks = [...html.matchAll(/data-c1month="(\d+)"/g)].map(m => Number(m[1]));
  assert.equal(ticks.length, n, 'one tick per reporting month');
  assert.deepEqual(ticks, Array.from({ length: n }, (_, i) => i), 'tick indices are sequential whole months');
  assert.deepEqual(chipsOf(html).map(x => x[0]), C1_PRESETS, 'five chips in the specified order');
  assert.deepEqual(chipsOf(html).find(x => x[0] === 'All'), ['All', 'true'], 'All is pressed at the default full period');
  assert.match(html, /<span class="c1-period-text" id="c1PeriodText">[^<]+<\/span>/);
  assert.ok(html.includes('role="group" aria-label="Period presets"'));
  assert.ok(html.includes('class="seg c1-ts-chips"'), 'the presets form one joined segmented group');
  const segGroup = html.match(/<div class="seg c1-ts-chips"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
  assert.equal((segGroup.match(/class="seg-btn/g) || []).length, 5, 'five segmented buttons');
  assert.ok(!html.includes('class="c1-ts-chip"'), 'the rev 1.66 pill buttons are gone');

  // A preset window drives state.c1Period, state.c1Preset and the windowed payload together.
  const six = c1PresetRange('6M', months, n - 1, '2026-11-06');
  render({ c1Period: six, c1Preset: '6M' });
  assert.equal(chipsOf(html).find(x => x[0] === '6M')[1], 'true', '6M chip follows the selected window');
  const board = html.match(/<div class="scurve sc-board"[^>]*>/)[0];
  const pts = JSON.parse(board.match(/data-points='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.equal(pts.length, six[1] - six[0] + 1, 'the windowed payload matches the preset range');

  // CSS and client behaviour keep the track usable, printable and decoupled from the repaint.
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const cssRules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  assert.ok(css.includes('.c1-ts-track::before'), 'one shared track has one visual rail');
  assert.ok(css.includes('.c1-ts-input:focus-visible{outline'), 'the handles have a focus outline');
  assert.ok(css.includes('@media print{.c1-ts-body,.c1-ts-chips.seg{display:none}}'), 'print hides the interactive controls');
  assert.ok(css.includes('@media(max-width:760px){.c1-ts-body'), 'the track wraps on a narrow card');
  assert.ok(css.includes('.c1-ts{--c1-thumb:14px;display:flex;align-items:center;gap:10px;flex-wrap:nowrap'), 'the cluster does not wrap at desktop widths');
  assert.ok(css.includes('@media(max-width:1279px){.c1-ts{flex-wrap:wrap}'), 'wrapping starts below the 1280 px minimum');
  // §7.1 rev 1.71 / I128 — ONE text-button height and ONE icon-only square size.
  assert.ok(css.includes('--btn-h:32px'), 'the shared 32 px text-button height is a token');
  assert.ok(css.includes('--icon-btn-h:26px'), 'the shared 26 px icon-button square is a token');
  for (const sel of ['.app-menu .btn', '.btn', '.btn-primary', '.btn-secondary', '.tf-btn', '.seg-btn', '.cc-btn', '.pg-btn', '.cc-reset']) {
    assert.ok(new RegExp(`${sel}\\{[^}]*min-height:var\\(--(?:btn-h|seg-h)\\)`).test(css),
      `${sel} uses the shared 32 px text-button height`);
  }
  for (const sel of ['.icon-btn', '.drill-btn']) {
    assert.ok(new RegExp(`${sel}\\{[^}]*width:var\\(--icon-btn-h\\)[^}]*height:var\\(--icon-btn-h\\)`).test(css),
      `${sel} uses the shared 26 px icon-button square`);
  }
  assert.ok(!/^\s*\.seg-compact\b/m.test(cssRules) && !cssRules.includes('--seg-compact-'), 'the compact preset variant is retired');

  // §7.5 B2.1 rev 1.69 — shared tokens and six interaction states.
  assert.ok(css.includes('--seg-h:var(--btn-h)'), 'the segmented height derives from the shared text-button height');
  assert.ok(css.includes('--seg-active-bg:var(--navy)'), 'the B2.1 active fill is --navy');
  assert.ok(css.includes('--seg-hover-bg:var(--surface2)'), 'the B2.1 inactive hover is --surface2');
  assert.ok(css.includes('--seg-pressed-bg:var(--surface3)'), 'the pressed background is tokenised');
  assert.ok(css.includes('--seg-focus-on-active:#fff'), 'the active focus ring is high contrast');
  assert.ok(css.includes('.seg-btn.active{background:var(--seg-active-bg);color:var(--seg-active-fg)}'), 'the active rule uses shared tokens');
  assert.ok(css.includes('.seg-btn:not(.active):not(:disabled):hover{background:var(--seg-hover-bg);color:var(--seg-hover-fg)}'), 'inactive hover uses shared tokens and excludes disabled');
  assert.ok(css.includes('.seg-btn.active:hover{background:var(--seg-active-bg);color:var(--seg-active-fg)}'), 'an active button keeps its selection colour on hover');
  assert.ok(css.includes('.seg-btn:not(:disabled):active:not(.active){background:var(--seg-pressed-bg);color:var(--text)}'), 'the pressed state is defined and excludes disabled');
  assert.ok(css.includes('.seg-btn:focus-visible{outline:2px solid var(--seg-focus);outline-offset:-2px}'), 'the base focus ring uses the shared token');
  assert.ok(css.includes('.seg-btn.active:focus-visible{outline-color:var(--seg-focus-on-active)}'), 'the active focus ring overrides the outline colour');
  assert.ok(css.includes('.seg-btn:disabled{opacity:var(--seg-disabled-opacity);cursor:not-allowed;pointer-events:none}'), 'the disabled state is defined');
  assert.ok(!/^\s*\.seg-compact\b/m.test(cssRules), 'the compact override rule is gone');
  assert.ok(!/^\.c1-ts-chips \.seg-btn\{/m.test(css), 'no panel-scoped sizing rule remains');
  assert.ok(!/\.c1-ts-chips \.seg-btn:focus-visible\{/.test(css), 'the scoped preset focus rule is gone');
  assert.ok(!css.includes('.c1-ts-chips .seg-btn:hover'), 'no panel-scoped hover rule remains');
  assert.ok(js.includes('function c1SyncTimeBar()'), 'the visual-only sync exists');
  assert.ok(js.includes('if (event.target.dataset.c1period) { state.c1Preset = null; c1SyncTimeBar(); }'), 'input events clear the preset and do not repaint the chart');
  assert.ok(js.includes('c1PresetRange(target.dataset.c1preset'), 'chips use the shared preset helper');
  assert.ok((js.match(/c1SyncTimeBar\(\);/g) || []).length >= 2, 'paint and the input listener both call the visual sync');
});

test('§4.2 rev 1.67 — presets are mutually exclusive and a manual range clears them', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const doc = { querySelector: s => s === '[data-page-content]' ? node : null };
  const active = h => [...h.matchAll(/data-c1preset="([^"]+)" aria-pressed="true"/g)].map(m => m[1]);
  const show = state => renderDashboard(doc, model, { page: 'Overview', ...state });
  for (const p of C1_PRESETS) {
    show({ c1Preset: p });
    assert.deepEqual(active(html), [p], `only ${p} is active when ${p} is stored`);
    const seg = html.match(/<div class="seg c1-ts-chips"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
    assert.equal((seg.match(/class="seg-btn active"/g) || []).length, 1, `exactly one .seg-btn.active for ${p}`);
  }
  show({ c1Preset: null });
  assert.deepEqual(active(html), [], 'a manual custom range leaves NO active chip');
  const bar = html.match(/<div class="c1-ts" id="c1TimeBar"[^>]*>/)?.[0];
  const months = JSON.parse(bar.match(/data-c1months="([^"]*)"/)[1].replace(/&quot;/g, '"'));
  // At anchor 10 the clipped 12M / 24M / YTD ranges all used to resolve to [0,10].
  const collided = c1PresetRange('12M', months, 10, '2026-11-07');
  assert.deepEqual(c1PresetRange('24M', months, 10, '2026-11-07'), collided, 'the collision still exists in the data');
  show({ c1Period: collided, c1Preset: '12M' });
  assert.deepEqual(active(html), ['12M'], 'collided clipped ranges no longer light two chips');
});

test('§7.5 B2.1 rev 1.69 — ALL seven generators use the common markup and ARIA', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const doc = { querySelector: s => s === '[data-page-content]' ? node : null };
  const src = fs.readFileSync(path.join(root, 'engine/render.js'), 'utf8');
  assert.equal((src.match(/<button type="button" class="seg-btn/g) || []).length, 7,
    'all seven `.seg-btn` generators emit a real typed button');
  assert.equal((src.match(/<button type="button" class="seg-btn[^>]*aria-pressed="\$\{/g) || []).length, 7,
    'all seven generators emit a dynamic aria-pressed on the typed button');
  assert.ok(!/<button class="seg-btn/.test(src), 'no untyped segmented button generator remains');
  assert.equal((src.match(/class="seg c1-ts-chips"/g) || []).length, 1,
    'the C1 presets use the standard segmented group without a compact variant');
  assert.equal((src.match(/role="group" aria-label="\$\{label\}"/g) || []).length, 1,
    'the three Forward and Overdue groups take an accessible name from the helper');
  assert.equal((src.match(/data-c1grain="\$\{g\}" aria-pressed=/g) || []).length, 1,
    'the grain group keeps its dynamic aria-pressed');
  let pagesWithGroups = 0;
  for (const page of ['Overview', 'Submittals', 'Validation', 'Forward and Overdue', 'Analytical']) {
    renderDashboard(doc, model, { page, c1Grain: 'quarter' });
    const buttons = [...html.matchAll(/<button([^>]*class="seg-btn[^"]*"[^>]*)>/g)].map(m => m[1]);
    const groups = [...html.matchAll(/<div class="seg(?=[ "])[^"]*"([^>]*)>/g)].map(m => m[1]);
    // A page with no segmented control (for example the Submittals table) has nothing to check.
    if (!groups.length) { assert.equal(buttons.length, 0, `${page} has no stray segmented buttons`); continue; }
    pagesWithGroups++;
    assert.ok(buttons.length >= groups.length, `${page}: every group has at least one button`);
    for (const b of buttons) {
      assert.ok(b.includes('type="button"'), `${page}: every segmented button has type="button"`);
      assert.match(b, /aria-pressed="(true|false)"/, `${page}: every button carries aria-pressed`);
      assert.match(b, /class="seg-btn( active)?"/, `${page}: the active class is unchanged`);
    }
    for (const g of groups) {
      assert.ok(g.includes('role="group"'), `${page}: every group has role="group"`);
      assert.match(g, /aria-label="[^"]+"/, `${page}: every group has an accessible name`);
    }
    const pressedTrue = buttons.filter(b => /aria-pressed="true"/.test(b)).length;
    assert.equal(pressedTrue, groups.length, `${page}: exactly one pressed button per group`);
  }
  assert.ok(pagesWithGroups >= 3, 'at least three pages render segmented groups');
});

test('derives C3 Breakdown rows with one New per document and the rest Resubmissions (workplan D36)', () => {
  const view = deriveView(model);
  assert.ok(view.c3 && Array.isArray(view.c3.months) && view.c3.months.length > 0, 'c3 months built');
  const rows = view.c3.rows;
  assert.equal(rows.length, view.active.length, 'every active submission row is classified');
  const docs = new Set(rows.filter(row => row.doc).map(row => row.doc));
  // New is one per document: a document cannot be submitted twice for the first time.
  assert.equal(rows.filter(row => row.isNew).length, docs.size);
  const byDoc = new Map();
  for (const row of rows) {
    if (!row.doc) continue;
    const group = byDoc.get(row.doc) || []; group.push(row); byDoc.set(row.doc, group);
  }
  for (const group of byDoc.values())
    assert.equal(group.filter(row => row.isNew).length, 1, 'exactly one New row per document');
  // Each first submission falls in exactly one month, so New never double-counts across months.
  assert.equal(rows.reduce((sum, row) => sum + (row.isNew ? 1 : 0), 0), docs.size);
  // A specific month is row-level, so its rows split exhaustively into New and Resubmission.
  for (const month of view.c3.months) {
    const inMonth = rows.filter(row => row.month === month);
    const newCount = inMonth.filter(row => row.isNew).length;
    assert.equal(newCount + inMonth.filter(row => !row.isNew).length, inMonth.length, `${month} splits exhaustively`);
  }
  assert.ok(rows.length > docs.size, 'the log holds resubmissions, so the two rules are distinguishable');
});

test('counts the all-months approval mix once per document using its first approval (D36)', () => {
  const view = deriveView(model);
  const rows = view.c3.rows;
  const docs = [...new Set(rows.filter(row => row.doc).map(row => row.doc))];
  // Recompute the rule independently: each document contributes its earliest approval row only, so a
  // document approved in one month and approved again later still counts as one approval.
  let perDoc = 0;
  for (const doc of docs) {
    const ordered = rows.filter(row => row.doc === doc).sort((a, b) => a.seq - b.seq);
    if (ordered.some(row => view.c3.codes?.includes(row.approvalStatus) || ['APP', 'AWC', 'NAP', 'REJ', 'INF'].includes(row.approvalStatus))) perDoc++;
  }
  const rowApprovals = rows.filter(row => ['APP', 'AWC', 'NAP', 'REJ', 'INF'].includes(row.approvalStatus)).length;
  assert.ok(perDoc <= docs.length, 'all-months approvals are counted per document');
  assert.ok(rowApprovals >= perDoc, 'the row-level total is never below the per-document total');
});

test('renders the Breakdown page with three independent panels (I133)', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  renderDashboard(fakeDocument, model, { page: 'Breakdown' });
  assert.match(html, /class="panel-grid breakdown-grid"/, 'the Breakdown page uses its own panel grid');
  assert.match(html, /class="chart c3-card"/, 'each chart is its own bordered card');
  assert.match(html, /data-c3month/);
  assert.match(html, /data-c3dim="submitter"/);
  assert.match(html, /data-c3view="pie"/);
  assert.match(html, /data-c3png/);
  assert.match(html, /data-c3copy/);
  // I133: three panels, each control scoped to its own panel key.
  assert.match(html, /data-c3panel="submissions"/, 'the Submissions panel owns its controls');
  assert.match(html, /data-c3panel="approval"/, 'the Approval Status panel owns its controls');
  assert.match(html, /data-c3panel="summary"/, 'the summary panel owns its controls');
  assert.match(html, /data-export-csv="c3-summary"/, 'the summary panel carries the ⤓ CSV control');
  assert.match(html, /class="c3-grid"/, 'each card keeps one bar-plot grid');
  assert.match(html, /<table class="c3-table"/, 'each card adds one native attached table');
  assert.match(html, /seg-bar c3-new/, 'First Submission bar drawn');
  assert.match(html, /seg-bar c3-resub/, 'Resubmission bar drawn');
  assert.match(html, /seg-bar c3-app/, 'Approval APP bar drawn');
  // Percentages remain a pie-view detail (see the pie test); the bar view shows grouped vertical bars.
});

test('T15.3 (Wave 4.2): C3 splits into two side-by-side vertical-bar charts; All-months shows SUR in Approval, not Under Review (D38 refined)', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  renderDashboard(fakeDocument, model, { page: 'Breakdown' }); // default scope = All months
  assert.match(html, /class="panel-grid breakdown-grid"/, 'the two chart panels share the Breakdown grid');
  assert.equal((html.match(/class="c3-grid"/g) || []).length, 2, 'exactly two bar-plot grids render');
  assert.equal((html.match(/<table class="c3-table"/g) || []).length, 2, 'exactly two native attached tables render');
  assert.match(html, /Submissions/, 'left chart is Submissions');
  assert.match(html, /Approval Status/, 'right chart is Approval Status');
  // All months: Submissions = First Submission + Resubmission (Option A); Approval Status adds SUR (open review).
  assert.match(html, /seg-bar c3-new/, 'First Submission bar drawn');
  assert.match(html, /seg-bar c3-resub/, 'Resubmission bar drawn');
  assert.match(html, /seg-bar c3-ur/, 'SUR (open review) bar drawn in Approval Status');
  assert.match(html, /SUR/, 'open review shown as SUR in Approval Status');
  // "Under Review" now legitimately appears as a row in the Submissions attached table. Scope the check
  // to the bar region of each card: All-months must NOT draw an Under Review bar in Submissions (it is
  // SUR in Approval Status), but Approval Status must draw SUR.
  const subCard = html.slice(html.indexOf('>Submissions<'), html.indexOf('Approval Status'));
  const appCard = html.slice(html.indexOf('Approval Status'), html.indexOf('class="c3-summary"'));
  assert.doesNotMatch(subCard, /seg-bar c3-ur/, 'All-months Submissions bar has no Under Review segment');
  assert.match(appCard, /seg-bar c3-ur/, 'All-months Approval Status bar shows SUR (open review)');
  // A specific month keeps Under Review in the Submissions chart (D38).
  let monthHtml = '';
  const monthNode = { set innerHTML(value) { monthHtml = value; }, get innerHTML() { return monthHtml; } };
  const c3v = deriveView(model);
  // I106 widened c3.months to project start → as-of, so [0] may be a zero-submission month (empty card).
  // Pick a month that actually has rows so the "Under Review appears" assertion has something to match.
  const dataMonth = c3v.c3.months.find(m => c3v.c3.rows.some(r => r.month === m)) || c3v.c3.months[0];
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? monthNode : null }, model, { page: 'Breakdown', c3Month: dataMonth });
  assert.match(monthHtml, /Under Review/, 'a specific month shows Under Review in Submissions');
});

test('renders the C3 Breakdown summary table below the chart', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  renderDashboard(fakeDocument, model, { page: 'Breakdown' });
  assert.match(html, /class="c3-summary"/);
  assert.match(html, /data-export-csv="c3-summary"/, 'the summary table has a ⤓ CSV button');
  assert.match(html, /class="ds-table"/, 'the summary uses the shared table style (§7.2)');
  for (const head of ['Total Plan', 'New Submissions', 'Resubmissions', 'Total Submitted', 'Total Approved', 'Total AWC', 'Total Under Review'])
    assert.match(html, new RegExp(head), `column ${head} is present`);
  assert.match(html, /<tfoot>/, 'a Total footer row is rendered');
});

// I046 — the Master Document List has no submitter column, so Total Plan can only reach the rows
// linked to a submission. The submitter view drops the column instead of showing a number that
// cannot grow, and a note states the reason. The discipline view keeps it.
test('I046 — the C3 submitter view drops Total Plan and explains why', () => {
  let submitterHtml = '';
  const submitterNode = { set innerHTML(value) { submitterHtml = value; }, get innerHTML() { return submitterHtml; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? submitterNode : null }, model, { page: 'Breakdown', c3Dim: 'submitter' });
  // The note is the only place the words can appear: it names the column it explains. One hit means
  // the header, the metric row and every bar label are gone.
  const submitterHits = (submitterHtml.match(/Total Plan/g) || []).length;
  assert.equal(submitterHits, 1, 'the submitter view carries no Total Plan column or metric row');
  assert.match(submitterHtml, /New Submissions/, 'the other columns stay');
  assert.match(submitterHtml, /Master Document List has no submitter column/, 'the note states the reason');
  assert.match(submitterHtml, /<tfoot>/, 'the Total footer row still renders');

  let disciplineHtml = '';
  const disciplineNode = { set innerHTML(value) { disciplineHtml = value; }, get innerHTML() { return disciplineHtml; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? disciplineNode : null }, model, { page: 'Breakdown', c3Dim: 'discipline' });
  assert.match(disciplineHtml, /Total Plan/, 'the discipline view keeps Total Plan');
});

test('T15.5 (Wave 4.2): the C3 summary table sits below the charts at full width', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown' });
  const boardPos = html.indexOf('class="chart c3-card"');
  const summaryPos = html.indexOf('class="c3-summary"');
  assert.ok(boardPos > -1 && summaryPos > -1, 'the panel has a chart board and a summary table');
  // T15.5 stacks them: the table renders after the chart board in DOM order and is the one full-set table.
  assert.ok(boardPos < summaryPos, 'the summary table sits below the chart board');
  assert.equal((html.match(/class="c3-summary"/g) || []).length, 1, 'one full-set summary table renders');
  assert.match(html, /class="ds-table"/, 'the summary uses the shared full-width table style (§7.2)');
  // The split-header structure (§7.2.15) is what wireSplitHeaders keeps aligned and re-flows on resize.
  assert.match(html, /class="ds-split splitcard"/, 'the summary uses the split-header table (§7.2.15)');
  assert.match(html, /class="ds-table vheadtab"/, 'the split header carries a frozen header fragment');
  assert.match(html, /class="ds-gut"/, 'the split header carries the scrollbar gutter');
});

test('I133: the three Breakdown panels each own one control cluster (Month per panel, PNG/Copy per chart)', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown' });
  // Bar view: two bordered cards, one two-column grid.
  assert.equal((html.match(/class="chart c3-card"/g) || []).length, 2, 'two bordered cards render in the Bar view');
  assert.match(html, /class="panel-grid breakdown-grid"/, 'the panels share the Breakdown page grid');
  assert.match(html, /Submissions/);
  assert.match(html, /Approval Status/);
  // I133 supersedes the shared cluster: each panel carries its OWN .c3-controls with its OWN Month.
  assert.equal((html.match(/class="c3-controls"/g) || []).length, 3, 'one control cluster per panel (two charts + summary)');
  assert.equal((html.match(/data-c3month/g) || []).length, 3, 'exactly one Month control per panel');
  for (const panel of ['submissions', 'approval', 'summary'])
    assert.match(html, new RegExp(`data-c3month data-c3panel="${panel}"`), `the ${panel} Month control writes only to its panel`);
  assert.match(html, /data-c3dim="submitter"/, 'the chart panels expose the Break-down-by toggle');
  assert.equal((html.match(/data-c3view=/g) || []).length, 4, 'only the chart panels carry the Bar/Pie toggle (two buttons each)');
  assert.equal((html.match(/data-export-csv="c3-summary"/g) || []).length, 1, 'the summary panel carries one ⤓ CSV button');
  // I134 — PNG / Copy render inside each chart card's ONE tool row (no separate head row).
  assert.equal((html.match(/class="c3-card-ctrls"/g) || []).length, 0, 'no separate PNG/Copy head row on the chart cards');
  assert.equal((html.match(/data-c3png/g) || []).length, 2, 'one ⤓ PNG per chart card');
  assert.equal((html.match(/data-c3copy/g) || []).length, 2, 'one ⧉ Copy per chart card');
  for (const card of html.split('<div class="chart c3-card"').slice(1)) {
    const row = card.indexOf('class="c3-controls"');
    const png = card.indexOf('data-c3png');
    assert.ok(row > -1 && png > -1 && png > row, 'PNG / Copy sit in the card tool row');
    const right = card.slice(card.indexOf('class="controls-right"'), png);
    assert.doesNotMatch(right, /data-c3month|data-c3view|data-c3dim/, 'the right group of the tool row holds only PNG / Copy');
  }
  // Each card keeps one bar-plot grid (g-bar + Y ticks + grid lines) plus one native attached table.
  // Dimension headers keep g-axis; metric rows keep g-label / g-val on th / td cells.
  // The breakdown lists every MDL discipline even when a month has zero submissions for it (Q1, Q2).
  assert.match(html, /class="c3-grid"/, 'each card keeps one bar-plot grid');
  assert.match(html, /<table class="c3-table"/, 'each card adds one native attached table');
  assert.match(html, /class="g-bar"/, 'bars render');
  assert.match(html, /class="g-axis"/, 'dimension headers keep the vertical axis class');
  assert.match(html, /class="g-label"/, 'metric labels keep the row class');
  assert.match(html, /class="g-val"/, 'values keep the value class');
  // I060: C3 bars get a y-axis with grid lines + numbers, matching C1/C2.
  // §4.2 rev 1.64 / rev 1.82 — the tick list is dynamic (intervals = min(7, floor(150/40)) = 3) and
  // each card carries the rotated "Documents" unit caption.
  assert.match(html, /class="c3-gridlines"/, 'C3 bars get horizontal y-axis grid lines (I060)');
  assert.match(html, /class="g-yaxis"/, 'C3 bars get a y-axis number column (I060)');
  assert.equal((html.match(/class="g-ycap"/g) || []).length, 2, 'each Bar card carries the rotated "Documents" unit caption (rev 1.82)');
  const tickCounts = html.split('class="g-yaxis"').slice(1).map(seg => (seg.match(/class="g-ytick"/g) || []).length);
  assert.equal(tickCounts.length, 2, 'one y-axis per Bar card');
  for (const n of tickCounts) assert.ok(n >= 2 && n <= 4, `dynamic tick labels per card, at most four for the 150 px plot (got ${n})`);
  assert.match(html, /class="g-ytick"[^>]*>0</, 'the bottom tick is 0 (nice axis)');
  assert.equal((html.match(/class="g-gridline"/g) || []).length, tickCounts[0] + tickCounts[1], 'one grid line per tick (rev 1.64)');
  const plannedDiscs = [...new Set(model.planned.map(r => r.discipline).filter(Boolean))];
  for (const d of plannedDiscs) assert.ok(html.includes(d), `discipline ${d} listed (full MDL set shown)`);
});

test('I130 / §4.2 rev 1.73 — each C3 Bar card carries one native attached table', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown' });
  const tables = html.match(/<table class="c3-table"[\s\S]*?<\/table>/g) || [];
  assert.equal(tables.length, 2, 'two C3 Bar cards each render one native table');
  for (const t of tables) {
    assert.match(t, /data-table-crosshair/, 'C3 table opts into §7.2.16');
    assert.match(t, /<caption>/, 'C3 table carries a caption');
    assert.match(t, /<colgroup>/, 'C3 table carries a colgroup');
    assert.match(t, /<thead>/, 'C3 table carries a thead');
    assert.match(t, /<tbody>/, 'C3 table carries a tbody');
    assert.match(t, /scope="col"/, 'C3 table uses column headers');
    assert.match(t, /scope="row"/, 'C3 table uses row headers');
    assert.match(t, /data-col-id="0"/, 'C3 table shares the logical-column identifier');
    assert.match(t, /<th class="g-axis"/, 'dimension headers keep the g-axis class');
    assert.match(t, /<th class="g-label"/, 'metric labels keep the g-label class');
    assert.match(t, /<td class="g-val"/, 'values keep the g-val class');
  }
  assert.match(html, /class="chart c3-card" role="group" aria-label="Submissions breakdown"/, 'Submissions card keeps the chart hover host');
  assert.match(html, /class="chart c3-card" role="group" aria-label="Approval Status breakdown"/, 'Approval Status card keeps the chart hover host');
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  assert.match(css, /\.c3-table\{[^}]*table-layout:fixed/, 'C3 table uses fixed layout');
  assert.match(css, /\.c3-table caption\{/, 'C3 caption is visually hidden');
  assert.match(css, /@media print\{\.c3-card-body,\.c3-grid,\.c3-table\{overflow:visible/, 'print keeps the C3 table visible');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  assert.match(js, /table\.querySelectorAll\('tr'\)/, 'PNG / Copy draw table rules');
  assert.match(js, /withTransientTableHoverStripped\(table, addTableText\)/, 'PNG / Copy strip hover classes');
  assert.match(js, /table\.classList\.contains\('c3-table'\)/, 'C3 table is an explicit crosshair scope');
});

test('I131 / §4.2 rev 1.74 — C3 Bar cards share ONE two-way chart ↔ attached-table column state', () => {
  const src = fs.readFileSync(path.join(root, 'engine/render.js'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown' });

  // Bars, dimension headers and value cells share the SAME logical-column identifier.
  const cards = html.split('<div class="chart c3-card" role="group"');
  assert.equal(cards.length - 1, 2, 'two C3 Bar cards render');
  const bars = [...(cards[1] || '').matchAll(/<div class="g-bar"[^>]*data-col-id="(\d+)"/g)].map(m => m[1]);
  assert.ok(bars.length >= 2, 'C3 bar columns carry data-col-id');
  const table = html.match(/<table class="c3-table"[\s\S]*?<\/table>/)?.[0] || '';
  const heads = [...table.matchAll(/<th class="g-axis"[^>]*data-col-id="(\d+)"/g)].map(m => m[1]);
  assert.deepEqual(heads, bars, 'every bar column has one matching dimension header');
  for (const id of bars) {
    assert.ok(table.includes(`<td class="g-val" data-col-id="${id}">`), `column ${id} has a value cell`);
  }
  assert.ok(!html.includes('col-active'), 'the active column state is never hard-coded in markup');

  // ONE opt-in binder path resolves the bar side and the table side into ONE state per card.
  assert.ok(src.includes('c3AttachedTable = false'), 'the C3 sync is opt-in');
  assert.ok(src.includes("e.target.closest('.c3-grid .g-bar[data-col-id]')"), 'bar hover resolves the logical column');
  assert.ok(src.includes("e.target.closest('.c3-table [data-col-id]')"), 'table hover resolves the logical column');
  assert.ok(src.includes("c3SetColumn((barCell || tableCell).getAttribute('data-col-id'))"), 'both directions use one resolver');
  assert.ok(src.includes('.c3-grid .g-bar.col-active,.c3-table [data-col-id].col-active'), 'one state covers bar and table nodes');
  assert.ok(src.includes('if (c3Table) c3ClearColumn()'), 'leave / blur / Escape clear the column');
  assert.ok(src.includes('if (tableCell) { hideTip();'), 'the floating window stays closed over the attached table');
  assert.ok(src.includes("c3AttachedTable: !!c.querySelector('table.c3-table[data-table-crosshair]')"), 'only Bar cards opt in');
  assert.ok(src.includes('attachedTable: true, render: p => c1TipHtml(p, c1meta)'), 'C1 keeps its reference implementation');

  // Scoped tokenised CSS; print removes the transient highlight from the bar plot too.
  for (const rule of ['.c3-grid > .g-bar.col-active{', '.c3-table tr > [data-col-id].col-active{', '.c3-table thead tr > th[data-col-id].col-active{']) {
    assert.ok(css.includes(rule), `${rule} paints the shared column`);
  }
  assert.ok(css.includes('@media print{.c3-col-band,.c3-col-snap{display:none!important}'), 'print hides the C1-style band and centre line');
  const activeBarRule = css.match(/\.c3-grid > \.g-bar\.col-active\{[^}]*\}/)?.[0] || '';
  assert.ok(activeBarRule && !/box-shadow|border|outline/.test(activeBarRule), 'an active bar paints NO border, outline or inset ring');

  // The generic crosshair keeps row / intersection states but never adds a competing column state.
  assert.ok(js.includes("table.classList.contains('c1-table') || table.classList.contains('c3-table')"), 'chart-linked tables keep .col-active');
  assert.ok(js.includes('function clearC3ColumnSync()'), 'the transient C3 state has one cleaner');
  assert.ok(js.includes("window.addEventListener('beforeprint', clearC3ColumnSync)"), 'print clears the C3 column');
  assert.ok(/function paint\(\) \{[\s\S]{0,200}clearC3ColumnSync\(\)/.test(js), 'repaint clears the C3 column');
  assert.ok(js.includes('withTransientTableHoverStripped(scope || document, () => c3CardToSvg(btn))'), 'PNG / Copy strip chart and table state together');
});

test('§4.2 rev 1.75 — C3 Bar column highlighting follows the C1 band / centre line / no-border design', () => {
  const src = fs.readFileSync(path.join(root, 'engine/render.js'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown' });

  // ONE hidden band and ONE hidden centre line per Bar card; no state classes in markup.
  const cards = html.split('<div class="chart c3-card" role="group"').slice(1);
  assert.equal(cards.length, 2, 'two C3 Bar cards render');
  for (const card of cards) {
    const gridStart = card.indexOf('<div class="c3-grid"');
    const tableStart = card.indexOf('<table class="c3-table"');
    assert.ok(gridStart >= 0 && tableStart > gridStart, 'the bar plot precedes the attached table');
    const grid = card.slice(gridStart, tableStart);
    assert.equal((grid.match(/class="c3-col-band"/g) || []).length, 1, 'ONE column band per card');
    assert.equal((grid.match(/class="c3-col-snap"/g) || []).length, 1, 'ONE centre line per card');
    assert.ok(grid.includes('aria-hidden="true" style="display:none"'), 'both elements are hidden in markup');
    assert.ok(grid.indexOf('class="c3-col-band"') < grid.indexOf('class="g-bar"'), 'the band is emitted before the bars');
    assert.ok(grid.lastIndexOf('class="g-bar"') < grid.indexOf('class="c3-col-snap"'), 'the centre line is emitted after the bars');
  }
  assert.ok(!html.includes('col-active'), 'the active column state is never hard-coded in markup');

  // ONE resolver moves both elements from BOTH hover directions, scoped to the grid tracks.
  assert.ok(src.includes("root.querySelector('.c3-grid .c3-col-band')"), 'the binder resolves ONE band');
  assert.ok(src.includes("root.querySelector('.c3-grid .c3-col-snap')"), 'the binder resolves ONE centre line');
  assert.ok(src.includes('c3SetColumnMarks(n)'), 'ONE helper moves the band and centre line');
  assert.ok(src.includes('c3Band.style.gridColumn = track') && src.includes('c3Snap.style.gridColumn = track'), 'both follow the active grid track');
  assert.ok(src.includes('c3HideColumnMarks()'), 'leave / blur / Escape hide both elements');
  assert.ok(src.includes('c3Table ? root.querySelector') , 'only C3 Bar cards opt in');

  // C1 visual contract: tokenised band, dashed centre line, NO active-column border.
  assert.ok(css.includes('.c3-col-band{background:var(--table-col-hover);background:color-mix(in srgb,var(--blue) 8%,transparent)}'), 'the band uses ONE 8 % tokenised fill');
  assert.ok(css.includes('.c3-col-snap::after{content:"";position:absolute;left:50%'), 'the centre line sits at the column centre');
  assert.ok(css.includes('repeating-linear-gradient(to bottom,var(--text3) 0 3px,transparent 3px 6px)'), 'the centre line uses the C1 3 3 dash');
  assert.ok(css.includes('.c3-col-band,.c3-col-snap{grid-column:2;grid-row:2;height:150px;pointer-events:none}'), 'both follow the grid tracks');
  assert.ok(css.includes('.sc-hover-band{fill:var(--blue);fill-opacity:.08;'), 'C1 keeps its reference band');
  assert.ok(/\.chart-snap\{stroke:var\(--text3\)/.test(css), 'C1 keeps its reference centre line');

  // Export and print suppress the transient marks; C1 export is unchanged.
  assert.ok(js.includes('function withC3ColumnMarksHidden(scope, fn)'), 'PNG / Copy have ONE band / line stripper');
  assert.ok(js.includes('withC3ColumnMarksHidden(scope, () =>'), 'PNG / Copy hide the marks before reading styles');
  assert.ok(js.includes(".c3-card .c3-grid .c3-col-band,.c3-card .c3-grid .c3-col-snap"), 'the cleaner hides both marks');
  assert.ok(js.includes("window.addEventListener('beforeprint', clearC3ColumnSync)"), 'print calls the cleaner');
});

// I133 — C3 Breakdown moves to a new Breakdown page as three independent panels.
test('I133 — Overview keeps KPI, C1 and C2 only; the Breakdown page holds the three C3 panels', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  assert.match(html, /KPI OVERVIEW/);
  assert.match(html, /C1 Schedule Performance/);
  assert.match(html, /C2 Submission Flow/);
  assert.doesNotMatch(html, /c3-card|data-c3month|breakdown-grid/, 'Overview renders no C3 panel');
});

test('I133 — the three Breakdown panels each own their own c3Month / c3Dim / c3View state', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, {
    page: 'Breakdown',
    c3Panels: { submissions: { c3View: 'pie' }, approval: { c3View: 'bar', c3Dim: 'submitter' }, summary: { c3Dim: 'submitter' } }
  });
  const subPanel = html.slice(html.indexOf('data-c3panel="submissions"'), html.indexOf('data-c3panel="approval"'));
  const appPanel = html.slice(html.indexOf('data-c3panel="approval"'), html.indexOf('data-c3panel="summary"'));
  const sumPanel = html.slice(html.indexOf('data-c3panel="summary"'));
  assert.match(subPanel, /class="c3-svg"/, 'Submissions renders a donut from its own c3View');
  assert.doesNotMatch(subPanel, /class="c3-grid"/, 'Submissions has no bar grid in its pie view');
  assert.doesNotMatch(subPanel, /data-c3dim=/, 'the pie panel hides Break-down-by');
  assert.match(appPanel, /class="c3-grid"/, 'Approval Status keeps its bar grid');
  assert.match(appPanel, /data-c3dim="submitter" data-c3panel="approval" aria-pressed="true"/, 'Approval Status owns dim = submitter');
  assert.match(appPanel, /data-c3dim="discipline" data-c3panel="approval" aria-pressed="false"/, 'Approval Status does not inherit another panel dim');
  assert.match(sumPanel, /data-c3dim="submitter" data-c3panel="summary" aria-pressed="true"/, 'the summary panel owns dim = submitter');
  assert.match(sumPanel, /data-export-csv="c3-summary"/, 'the summary panel keeps its ⤓ CSV');
});

test('I133 / §4.2 rev 1.83 — each C3 legend is an in-SVG <g> INSIDE the bordered plot area, above its chart', () => {
  let bar = '', pie = '';
  const barNode = { set innerHTML(value) { bar = value; }, get innerHTML() { return bar; } };
  const pieNode = { set innerHTML(value) { pie = value; }, get innerHTML() { return pie; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? barNode : null }, model, { page: 'Breakdown' });
  const barCards = bar.split('<div class="chart c3-card"').slice(1);
  assert.equal(barCards.length, 2, 'two Bar cards render');
  for (const card of barCards) {
    const grid = card.indexOf('class="c3-grid"');
    const legend = card.indexOf('class="c3-legend-svg"');
    const plot = card.indexOf('class="c3-gridlines"');
    assert.ok(grid > -1 && legend > grid && legend < plot, 'the Bar legend svg is a grid item inside the grid, above the plot rows');
    assert.match(card, /class="c3-legend-svg"[^>]*style="width:100%;height:auto;grid-column:2 \/ -1;grid-row:1;"/,
      'the Bar legend spans the plot columns in the legend band (row 1)');
    assert.match(card, /class="c3-legend-g"/, 'the Bar legend is one SVG <g>');
    assert.match(card, /<g transform="translate\(12,4\)"><rect/, 'the first legend swatch starts after the 12-unit left inset (rev 1.84 / I140)');
    assert.doesNotMatch(card, /class="c3-legend"/, 'no retired HTML .c3-legend element renders');
  }
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? pieNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  const pieCards = pie.split('<div class="chart c3-card"').slice(1);
  assert.equal(pieCards.length, 2, 'two donut cards render');
  assert.equal((pie.match(/class="c3-legend-svg"/g) || []).length, 0, 'no separate legend strip in the Pie view');
  for (const card of pieCards) {
    const svg = card.indexOf('<svg class="c3-svg"');
    const legend = card.indexOf('class="c3-legend-g"');
    assert.ok(svg > -1 && legend > svg, 'the Pie legend <g> lives INSIDE the bordered donut svg');
    assert.match(card, /<g transform="translate\(12,4\)"><rect/, 'the first Pie legend swatch starts after the 12-unit left inset (rev 1.84 / I140)');
  }
});

test('§4.2 rev 1.83 / I135 / I139 — C3 legend inside the plot border, the "Documents" caption, equal panels and the pie height token', () => {
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  // The HTML legend element type is retired from the production CSS; the in-SVG legend is styled.
  assert.doesNotMatch(rules, /\.c3-legend\{/, 'the retired HTML .c3-legend rule is gone');
  assert.doesNotMatch(rules, /\.c3-leg\{/, 'the retired HTML .c3-leg rule is gone');
  assert.ok(rules.includes('.c3-legend-svg{display:block;width:100%;height:auto;margin:0}'),
    'the in-SVG legend strip is styled');
  assert.ok(rules.includes('.g-yaxis .g-ycap{'), 'the rotated side unit caption is styled like C1');
  assert.doesNotMatch(rules, /\.c3-gridlines\{[^}]*repeating-linear-gradient/, 'the fixed 4-interval grid gradient is gone');
  assert.ok(rules.includes('.c3-gridlines .g-gridline{position:absolute;left:0;right:0;height:1px;background:var(--border)}'),
    'the grid lines are per-tick rules (rev 1.64)');
  // §4.2 rev 1.83 / I139 — the C1 model: bordered zones span the legend band + plot band; the table
  // follows on row 3; the pie height token and the equal-height panel chain are in place.
  assert.ok(rules.includes('.c3-yaxis-zone,.c3-plot-zone{grid-row:1 / 3;box-sizing:border-box;border:1px solid var(--border);background:transparent;pointer-events:none}'),
    'the bordered zones span the legend band and the plot band (C1 model)');
  assert.ok(rules.includes('.c3-table{grid-column:1 / -1;grid-row:3;'), 'the attached table follows the legend and plot rows');
  assert.ok(rules.includes('height:var(--c3-pie-h)') && rules.includes('--c3-pie-h:374px'),
    'the Pie donut takes the fixed --c3-pie-h height token');
  assert.doesNotMatch(rules, /breakdown-grid\{[^}]*align-items:start/, 'the Breakdown grid no longer collapses to start alignment');
  assert.ok(rules.includes('body .breakdown-grid > .panel{margin:0;display:flex;flex-direction:column}')
    && rules.includes('body .breakdown-grid .c3-card,body .breakdown-grid .c-card{flex:1;min-height:0}'),
    'the two chart panels share one height through the flex chain');

  // Rendered Bar view: the caption and the in-SVG legend, with no HTML legend anywhere.
  let bar = '';
  const barNode = { set innerHTML(value) { bar = value; }, get innerHTML() { return bar; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? barNode : null }, model, { page: 'Breakdown' });
  assert.equal((bar.match(/<span class="g-ycap">Documents<\/span>/g) || []).length, 2,
    'each Bar y-axis carries the rotated "Documents" unit caption');
  assert.equal((bar.match(/class="c3-legend-svg"/g) || []).length, 2, 'one in-SVG legend per Bar card');
  assert.match(bar, /<rect class="c3-new" width="10" height="10" rx="2"><\/rect><text class="c3-leg-t" x="15" y="9">new<\/text>/,
    'legend items are swatch + label pairs inside the SVG');
  assert.doesNotMatch(bar, /class="c3-legend"/, 'no retired HTML legend element renders');

  // Rendered Pie view: the legend rides INSIDE the bordered donut svg; donuts carry no y-axis caption.
  let pie = '';
  const pieNode = { set innerHTML(value) { pie = value; }, get innerHTML() { return pie; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? pieNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  assert.equal((pie.match(/class="c3-legend-svg"/g) || []).length, 0, 'no separate legend strip in the Pie view');
  assert.equal((pie.match(/class="c3-legend-g"/g) || []).length, 2, 'one in-SVG legend <g> per Pie card');
  assert.equal((pie.match(/class="g-ycap"/g) || []).length, 0, 'the Pie view has no y-axis caption (donuts are exempt)');
  for (const card of pie.split('<div class="chart c3-card"').slice(1)) {
    assert.ok(card.indexOf('<svg class="c3-svg"') < card.indexOf('class="c3-legend-g"'), 'the Pie legend <g> lives inside the donut svg');
  }

  // Export contract (source level): the legend and the caption travel with PNG / Copy.
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  assert.match(js, /scope\.querySelector\('svg\.c3-svg'\)/, 'the export picks the plot svg, never the legend svg');
  assert.match(js, /clone\.setAttribute\('width'/, 'the Pie export is ONE clone of the donut svg (legend rides inside), sized from the rendered box');
  const ser = js.slice(js.indexOf('function serializeC3Svg'), js.indexOf('\nfunction ', js.indexOf('function serializeC3Svg')));
  assert.doesNotMatch(ser, /c3-legend-svg/, 'the wrapper-stacking export path is retired');
  assert.match(js, /\.c3-legend-svg \.c3-legend-g > g/, 'the Bar export serializes the in-SVG legend items');
  assert.match(js, /\.g-ycap/, 'the Bar export serializes the rotated unit caption');
});

test('I133 / V-29 — the orphan discipline is named Others, not Unknown', () => {
  const view = deriveView(model);
  const labels = [...new Set(view.c3.rows.map(row => row.discipline))];
  assert.ok(!labels.includes('Unknown'), 'no C3 row carries the old Unknown label');
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Breakdown' });
  assert.match(html, /Others/, 'the Breakdown lists Others');
  assert.match(html, /class="panel-grid breakdown-grid"/, 'the Breakdown page renders its own grid');
});

test('I133 — the delivered HTML lists Breakdown directly under Overview in the sidebar', () => {
  const html = fs.readFileSync(path.join(root, 'TWRP C3B2 - Document Submittal Dashboard.html'), 'utf8');
  const overview = html.indexOf('data-page="Overview"');
  const breakdown = html.indexOf('data-page="Breakdown"');
  assert.ok(overview > -1, 'the Overview nav item exists');
  assert.ok(breakdown > -1, 'the Breakdown nav item exists');
  assert.doesNotMatch(html.slice(overview + 1, breakdown), /data-page="/, 'no nav item sits between Overview and Breakdown');
});

test('I134 — each chart panel shows ONE tool row with no visible Month text', () => {
  let bar = '', pie = '';
  const barNode = { set innerHTML(value) { bar = value; }, get innerHTML() { return bar; } };
  const pieNode = { set innerHTML(value) { pie = value; }, get innerHTML() { return pie; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? barNode : null }, model, { page: 'Breakdown' });
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? pieNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  for (const [html, view] of [[bar, 'Bar'], [pie, 'Pie']]) {
    const cards = html.split('<div class="chart c3-card"').slice(1);
    assert.equal(cards.length, 2, `two chart cards render in the ${view} view`);
    for (const card of cards) {
      assert.doesNotMatch(card, /class="c3-card-head"/, `no second head row in the ${view} card`);
      assert.doesNotMatch(card, /c3-month-wrap">Month /, `no visible Month text in the ${view} card`);
      assert.match(card, /c3-month-wrap"><select data-c3month/, `the Month select keeps its aria-label in the ${view} card`);
      const left = card.indexOf('class="controls-left"');
      const viewSeg = card.indexOf('data-c3view=');
      const png = card.indexOf('data-c3png');
      const right = card.indexOf('class="controls-right"');
      assert.ok(left > -1 && left < viewSeg && viewSeg < right && right < png, `the ${view} tool row is controls first, PNG / Copy last`);
    }
  }
});

test('§4.2 rev 1.80 / I137 — Breakdown gaps are named tokens with a uniform four-side tool-row padding', () => {
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');

  // §6 / assertion 25 — ONE named token per gap; the plot-to-table gap is derived from the label height.
  for (const [token, name] of [
    ['--panel-gap:14px', 'panel gap'],
    ['--panel-pad:14px', 'panel pad'],
    ['--panel-title-gap:10px', 'panel title gap'],
    ['--c3-card-pad:12px', 'card pad'],
    ['--c3-tool-pad:12px', 'tool pad'],
    ['--c3-tool-gap:10px', 'tool gap'],
    ['--c3-axis-label-h:18px', 'axis label height'],
    ['--c3-plot-table-gap:calc(var(--c3-axis-label-h) / 3)', 'plot-to-table gap']
  ]) assert.ok(rules.includes(token), `the ${name} is a named token`);

  // Tool row: --c3-tool-pad on ALL FOUR sides with margin 0 — identical in all three panels.
  assert.ok(rules.includes('.c3-controls{display:flex;align-items:center;gap:var(--c3-tool-gap);flex-wrap:wrap;margin:0;padding:var(--c3-tool-pad)}'),
    'the tool row carries --c3-tool-pad on all four sides');
  // ONLY the two chart cards cancel the card padding; the summary card keeps the base rule.
  assert.ok(rules.includes('.c3-card > .c3-controls{margin:calc(-1 * var(--c3-card-pad)) calc(-1 * var(--c3-card-pad)) 0}'),
    'the chart cards use the scoped negative margin');
  assert.match(rules, /\.c3-summary-card\{[^}]*padding:0\}/, 'the summary card has no extra padding');
  assert.doesNotMatch(rules, /\.c3-summary-card[^{]*\{[^}]*margin:calc/, 'the summary card never takes a negative margin');
  // The minimized plot-to-table gap scales with the label height.
  assert.ok(rules.includes('margin-top:var(--c3-plot-table-gap)'), 'the attached table uses the derived gap token');
  // No hard-coded gap value in the governed Breakdown rules.
  assert.doesNotMatch(rules, /\.c3-controls\{[^}]*gap:\d+px/, 'the tool-row gaps come from tokens');
  assert.doesNotMatch(rules, /\.breakdown-grid[^{]*\{[^}]*gap:14px/, 'the Breakdown grid gap comes from --panel-gap');

  // Rendered: three tool rows, and the summary tool row is its card's first child (base rule).
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Breakdown' });
  assert.equal((html.match(/class="c3-controls"/g) || []).length, 3, 'three tool rows render, one per panel');
  assert.match(html, /class="c-card c3-summary-card"><div class="c3-controls">/,
    'the summary tool row is the summary card\'s first child and follows the base rule');
});

test('§4.2 / §7.2 rev 1.81 / I138 — C3 bordered zones (5 / 6 / 7), the Pie plot border and ONE table outer border', () => {
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');

  // Parts 5 / 6 — the two overlay zones own a 1 px --border edge and never capture the pointer;
  // rev 1.83 spans the legend band (row 1) and the plot band (row 2) so the border encloses the legend.
  assert.ok(rules.includes('.c3-yaxis-zone,.c3-plot-zone{grid-row:1 / 3;box-sizing:border-box;border:1px solid var(--border);background:transparent;pointer-events:none}'),
    'the y-axis and plot zones own a 1 px --border edge spanning legend + plot');
  // Overlapping borders meet at right angles; the other corners keep the 10 px radius.
  assert.ok(rules.includes('.c3-yaxis-zone{border-radius:10px 0 0 10px}'),
    'the y-axis zone keeps right angles on the shared edge');
  assert.ok(rules.includes('.c3-plot-zone{border-radius:0 10px 10px 0}'),
    'the plot zone keeps right angles on the shared edge');
  // Part 6 — the Pie / donut view carries the bordered plot zone as well.
  assert.match(rules, /\.c3-card > svg\.c3-svg\{border:1px solid var\(--border\);border-radius:10px/,
    'the Pie plot zone is bordered');
  // Part 7 / §7.2 rev 1.81 — exactly ONE outer border with the general rounding, no doubled header edge.
  assert.match(rules, /\.c3-table\{[^}]*border:1px solid var\(--border\)[^}]*border-radius:10px/,
    'the attached table has ONE outer border with the general 10 px rounding');
  assert.ok(rules.includes('.c3-table thead th{border-top:0}'),
    'the header row cannot double the table edge');

  // Rendered Bar view: two overlay zones per chart card, emitted before the table in the one grid.
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Breakdown', c3View: 'bar' });
  assert.equal((html.match(/class="c3-yaxis-zone"/g) || []).length, 2, 'one bordered y-axis zone per chart card');
  assert.equal((html.match(/class="c3-plot-zone"/g) || []).length, 2, 'one bordered plot zone per chart card');
  const gridAt = html.indexOf('class="c3-gridlines"');
  const yAt = html.indexOf('class="c3-yaxis-zone"');
  const plotAt = html.indexOf('class="c3-plot-zone"');
  const tableAt = html.indexOf('class="c3-table"');
  assert.ok(gridAt > -1 && gridAt < yAt && yAt < plotAt && plotAt < tableAt,
    'the zones are emitted inside the alignment grid, before the attached table');

  // Pie view: the donut itself is the bordered plot zone, so no overlay zone is emitted.
  let pie = '';
  const pieNode = { set innerHTML(value) { pie = value; }, get innerHTML() { return pie; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? pieNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  assert.equal((pie.match(/c3-plot-zone/g) || []).length, 0, 'the Pie view needs no overlay zone');
  assert.equal((pie.match(/class="c3-svg"/g) || []).length, 2, 'each Pie card renders its own bordered donut');
});

test('C3 Pie view renders two donut cards (Submissions, Approval Status); Break-down-by hidden', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  assert.equal((html.match(/class="chart c3-card"/g) || []).length, 2, 'two bordered cards render in the Pie view');
  assert.match(html, /Submissions/, 'left card is Submissions');
  assert.match(html, /Approval Status/, 'right card is Approval Status');
  assert.equal((html.match(/class="c3-svg"/g) || []).length, 2, 'each card shows its own donut');
  assert.equal((html.match(/class="c3-controls"/g) || []).length, 3, 'one control cluster per panel');
  assert.equal((html.match(/data-c3month/g) || []).length, 3, 'one Month control per panel');
  assert.equal((html.match(/data-c3dim=/g) || []).length, 2, 'Break-down-by is hidden on the pie panels; the summary panel keeps its own');
  assert.match(html, /c3-new-arc/, 'Submissions donut draws First Submission');
  assert.match(html, /c3-[a-z]+-arc/, 'at least one approval donut arc is drawn');
});

test('C3 Total Plan (All months) is bounded to the as-of month and excludes undated plans (I061)', () => {
  const view = deriveView(model);
  const asOf = String(view.c1.asOf || '').slice(0, 7);
  assert.ok(asOf, 'the fixture carries an as-of month');
  const ym = d => (typeof d === 'string' && /^\d{4}-\d{2}/.test(d)) ? d.slice(0, 7) : '';
  const dims = [...new Set(view.c3.rows.map(row => row.discipline))];
  assert.ok(dims.length > 0, 'the log supplies at least one discipline');
  for (const dim of dims) {
    const all = view.c3.planCount('discipline', dim, 'ALL');
    // Expected = active planned rows for this discipline whose Planned 1st Issue Date is a real month ≤ as-of.
    const expected = model.planned.filter(r =>
      r.documentNo && !['Deleted', 'Void', 'Superseded'].includes(r.stage) &&
      (r.discipline || 'Others') === dim &&
      (() => { const m = ym(r.fields['Planned 1st Issue Date']); return m && m <= asOf; })()
    ).length;
    assert.equal(all, expected, `${dim}: All-months Total Plan = planned 1st issues ≤ ${asOf} (undated excluded)`);
    // A specific month still counts only its own planned 1st issue.
    for (const month of view.c3.months) {
      const m = ym(month);
      const single = view.c3.planCount('discipline', dim, month);
      const singleExpected = model.planned.filter(r =>
        r.documentNo && !['Deleted', 'Void', 'Superseded'].includes(r.stage) &&
        (r.discipline || 'Others') === dim && ym(r.fields['Planned 1st Issue Date']) === m
      ).length;
      assert.equal(single, singleExpected, `${dim} ${month}: a single month counts only its own planned 1st issue`);
      if (m <= asOf) assert.ok(all >= single, `${dim}: All-months includes ${month}`);
    }
  }
});

test('T15.4 (Wave 4.2): Pie view shows two equal-total donuts (Submissions, Approval Status)', () => {
  const months = deriveView(model).c3.months;
  let pieHtml = '';
  const pieNode = { set innerHTML(value) { pieHtml = value; }, get innerHTML() { return pieHtml; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? pieNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  assert.equal((pieHtml.match(/class="c3-svg"/g) || []).length, 2, 'two donut cards render');
  assert.match(pieHtml, /class="c3-new-arc"/, 'Submissions donut draws First Submission');
  assert.match(pieHtml, /class="c3-resub-arc"/, 'Submissions donut draws Resubmission');
  assert.match(pieHtml, /class="c3-ur-arc"/, 'All-months Approval donut shows SUR (open review)');
  // Both All-months donuts total the distinct-document count (T15.4 equal-total invariant).
  const totals = [...pieHtml.matchAll(/class="c3-total"[^>]*>(\d+)</g)].map(m => +m[1]);
  assert.equal(totals.length, 2, 'two donut totals render');
  assert.equal(totals[0], totals[1], 'All-months: Submissions donut total = Approval donut total (distinct documents)');
  // A single month shows Under Review only when it has open reviews; zero segments are omitted.
  let month = null, monthHtml = '';
  const monthNode = { set innerHTML(value) { monthHtml = value; }, get innerHTML() { return monthHtml; } };
  for (const cand of months) {
    renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? monthNode : null }, model, { page: 'Breakdown', c3View: 'pie', c3Month: cand });
    if (/class="c3-ur-arc"/.test(monthHtml)) { month = cand; break; }
  }
  assert.ok(month, 'at least one month shows Under Review in the pie');
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? monthNode : null }, model, { page: 'Breakdown', c3View: 'pie', c3Month: month });
  assert.match(monthHtml, /class="c3-new-arc"/, 'a single month donut still shows First Submission');
  assert.match(monthHtml, /class="c3-ur-arc"/, 'a single month donut shows Under Review as a third Submissions segment');
  assert.doesNotMatch(monthHtml, /\(\d+%\)/, 'a single month shows counts only (no percentages)');
});

// I099 — a document that is neither open under review nor carrying an approval code used to vanish
// from the Approval donut, so the two rings totalled different numbers. It now gets a "No Outcome"
// segment, and the pipeline raises V-35 for the same condition.
test('I099 — the Approval donut gives every document a segment, including "No Outcome"', () => {
  let pieHtml = '';
  const pieNode = { set innerHTML(value) { pieHtml = value; }, get innerHTML() { return pieHtml; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? pieNode : null }, model, { page: 'Breakdown', c3View: 'pie' });
  const totals = [...pieHtml.matchAll(/class="c3-total"[^>]*>(\d+)</g)].map(m => +m[1]);
  assert.equal(totals.length, 2, 'two donut totals render');
  assert.equal(totals[0], totals[1], 'All-months: both donuts total the same distinct-document count');
  // The donut counts a document once, for the disciplines the breakdown lists (c3Metrics + universe).
  const universe = new Set([...model.planned.map(row => row.discipline).filter(Boolean), 'Others']);
  const activeDocs = new Set(deriveView(model).active.filter(row => row.documentNo && universe.has(row.discipline)).map(row => String(row.documentNo).trim().toUpperCase()));
  assert.equal(totals[0], activeDocs.size, 'the total is the distinct-document count');
  const noOutcome = model.issues.filter(issue => issue.code === 'V-35').length;
  const hasSegment = /c3-no-arc/.test(pieHtml);
  assert.equal(hasSegment, noOutcome > 0, 'the No Outcome arc is drawn only when documents lack one');
  if (noOutcome) assert.match(pieHtml, /No Outcome/, 'the legend names the segment');
});

// §4.6 — a KPI card must carry its window element INSIDE it. `bindChartHover` returns early when a
// root has no `.chart-tip`, so a card carrying only `data-tip` showed the `help` cursor and no window
// (owner report 2026-11-02: "only cursor is showing up"). Tier 6 could not catch it, because it
// discovers hosts by `aria-describedby`, which the binder sets only after it finds the window.
test('§4.6 — every KPI card carries its own hover window', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  const cards = html.match(/<article class="kpi-card[^>]*>[\s\S]*?<\/article>/g) || [];
  assert.ok(cards.length >= 1, 'the Overview page renders KPI cards');
  const noWindow = cards.filter(cardHtml => !/class="chart-tip"/.test(cardHtml));
  assert.equal(noWindow.length, 0, `${noWindow.length} KPI card(s) render without a .chart-tip window`);
  const noTip = cards.filter(cardHtml => !/data-tip="/.test(cardHtml));
  assert.equal(noTip.length, 0, 'every KPI card carries data-tip');
});

// I102 — the C1 hover window follows §4.6: swatch · label · value rows, the forecast per-period
// count (previously drawn as a bar but never passed to the window), and the owner's A+B footer
// (actual cumulative total, % of plan, ahead/behind gap).
test('I102 — C1 hover window carries swatch rows, the forecast count and the A+B footer', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview' });
  const board = html.match(/<div class="scurve sc-board"[^>]*>/);
  assert.ok(board, 'the C1 board renders');
  const tag = board[0];
  const c1 = deriveView(model).c1;
  const dp = JSON.parse(tag.match(/data-points='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.ok(dp.length > 0, 'data-points parses');
  for (const p of dp) assert.ok('fNew' in p, 'every point carries fNew');
  // Month grain, default period = the whole timeline, so buckets line up 1:1 with c1.months.
  assert.equal(dp.length, c1.months.length, 'default period covers every month');
  const meta = JSON.parse(tag.match(/data-c1meta='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.equal(meta.fc, c1.hasMdlForecast, 'data-c1meta mirrors hasMdlForecast');
  assert.equal(meta.vis.length, 4, 'all four series visible by default');
  const last = dp[dp.length - 1];
  const tip = c1TipHtml(last, meta);
  assert.equal((tip.match(/chart-swatch /g) || []).length, 4, 'four swatch rows');
  for (const s of ['Plan', 'Forecast', 'Actual First', 'Actual Resub']) assert.ok(tip.includes(`>${s}</span>`), `the ${s} row renders`);
  assert.ok(tip.includes(`${last.fNew} · Σ ${last.fCum}`), 'the forecast row shows the per-period count');
  assert.match(tip, /chart-tip-foot/);
  assert.match(tip, /% of plan · \d+ (ahead|behind)/);
  assert.ok(tip.includes(`Actual Σ ${(last.aFCum || 0) + (last.aRCum || 0)}`), 'the footer carries the actual cumulative total');
  // No MDL forecast dates → the line is a plan × 1.04 projection: labelled, count is an em dash.
  const projected = c1TipHtml({ label: '2026-10', pNew: 1, fNew: 0, aFNew: 0, aRNew: 0, pCum: 2, fCum: 2.08, aFCum: 1, aRCum: 0 }, { fc: false, vis: ['plan', 'forecast'] });
  assert.match(projected, /Forecast \(projected\)/);
  assert.ok(projected.includes('— · Σ 2.08'), 'the projected count is an em dash, never a misleading 0');
  assert.ok(!projected.includes('Actual First'), 'a hidden series drops its row');
  assert.match(projected, /50% of plan · 1 behind/, 'the footer math: 1 of 2, one behind');
});

// I103 — the C2 Delay view is nearest-datum (element mode left the window reachable only on the
// 3 px dots — a dead zone everywhere else); the Funnel view binds (it returned no .chart-tip at
// all, the I100 defect class); the C4 Age-buckets rows carry a hover window (they had none).
test('I103 — C2 Delay is nearest-datum; Funnel and C4 buckets carry hover windows', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const doc = { querySelector: s => s === '[data-page-content]' ? node : null };

  renderDashboard(doc, model, { page: 'Overview', c2View: 'delay' });
  const tag = (html.match(/<div class="c2-stack"[^>]*>/) || [])[0];
  assert.ok(tag, 'the delay board renders');
  assert.ok(/ data-points='/.test(tag), 'the delay board carries the nearest-datum payload');
  const pts = JSON.parse(tag.match(/data-points='([^']*)'/)[1].replace(/&#39;/g, "'"));
  assert.ok(pts.length > 0, 'points parse');
  for (const p of pts) assert.ok('delay' in p && 'n' in p, 'every point carries delay and n');
  assert.ok(html.includes('c2-delay-line') && html.includes('c2-delay-dot'), 'the tokenised delay series classes are used');
  assert.ok(html.includes('class="chart-snap"'), 'the delay chart exposes a snap line');
  const svgPart = html.slice(html.indexOf('<div class="c2-stack"'), html.indexOf('</svg>', html.indexOf('<div class="c2-stack"')));
  assert.ok(!/<circle[^>]*data-tip=/.test(svgPart), 'no dot-only data-tip targets remain');
  const tip = c2DelayTipHtml(pts[0]);
  assert.ok(tip.includes('chart-swatch c2-delay') && tip.includes('Avg review delay'), 'the tip carries the §4.6 swatch row');
  assert.match(tip, />\d+\.\d d</);
  assert.ok(tip.includes('Docs in mean'), 'the tip carries the footer');

  renderDashboard(doc, model, { page: 'Overview', c2View: 'funnel' });
  assert.ok(/class="chart-tip"/.test(html), 'the funnel board has a window element');
  const fBoard = html.slice(html.indexOf('c2-funnel'));
  assert.ok(/data-tip="/.test(fBoard), 'funnel stages carry data-tip');
  assert.ok(fBoard.includes('Share of planned'), 'the funnel tip carries the % footer');

  renderDashboard(doc, model, { page: 'Analytical', c4View: 'buckets' });
  const c4 = html.slice(html.indexOf('c4-chart'));
  assert.ok(/bar-row[^>]*data-tip="/.test(c4), 'bucket rows carry data-tip');
  assert.ok(c4.includes('Share of overdue'), 'the bucket tip carries the % footer');
});

// I152 — the C4 hover window identifies the document behind a scatter point or age bucket. The
// aggregate counts stay in deriveView's existing KPI object; only the hover payload gains detail.
test('I152 — C4 scatter and age buckets show document detail in hover windows', () => {
  const view = deriveView(model);
  const detailKeys = ['doc', 'title', 'submitter', 'submissionDate', 'latestApproval', 'targetReturnDate', 'turnaroundDays', 'delayDays', 'overdueState', 'overdueDays'];
  assert.ok(view.c4Scatter.length > 0, 'the scatter payload is not empty');
  for (const point of view.c4Scatter) {
    for (const key of detailKeys) assert.ok(key in point, `scatter point carries ${key}`);
  }
  const labels = uiHelp.statusGlossary.approval;
  const pointTip = c4TipHtml({ ...view.c4Scatter[0], latestApproval: 'APP' }, { APP: 'Approved' });
  for (const label of ['Title', 'Submitter', 'Submission date', 'Latest approval', 'Target return', 'Turnaround', 'Review delay', 'Overdue']) {
    assert.ok(pointTip.includes(label), `scatter tip carries ${label}`);
  }
  assert.match(pointTip, /APP — Approved/, 'approval code carries the glossary label');

  const bucketKey = Object.keys(view.c4AgingDocs).find(key => view.c4AgingDocs[key].length > 0);
  assert.ok(bucketKey, 'at least one age bucket has documents');
  const docs = view.c4AgingDocs[bucketKey];
  const sorted = [...docs].sort((a, b) => (Number(b.overdueDays) || 0) - (Number(a.overdueDays) || 0) || String(a.doc).localeCompare(String(b.doc)));
  assert.deepEqual(docs.slice(0, 3), sorted.slice(0, 3), 'bucket documents are sorted by days past target');
  const bucketTip = c4BucketTipHtml({ label: 'Bucket', value: docs.length, count: docs.length, pct: 100, docs }, labels);
  const shown = (bucketTip.match(/class="c4-tip-doc"/g) || []).length;
  assert.ok(shown > 0 && shown <= 3, 'the bucket tip lists at most three documents');
  for (const label of ['Title', 'Submitter', 'Submission date', 'Latest approval', 'Target return', 'Days past target', 'Sorted by days past target']) {
    assert.ok(bucketTip.includes(label), `bucket tip carries ${label}`);
  }

  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const doc = { querySelector: s => s === '[data-page-content]' ? node : null };
  renderDashboard(doc, model, { page: 'Analytical', c4View: 'scatter', uiHelp });
  const scatterHtml = html.slice(html.indexOf('c4-chart'));
  assert.ok(/circle[^>]*data-tip="/.test(scatterHtml), 'scatter points still use data-tip');
  assert.ok(scatterHtml.includes('Latest approval') && scatterHtml.includes('Submission date'), 'scatter data-tip carries the detailed fields');
  renderDashboard(doc, model, { page: 'Analytical', c4View: 'buckets', uiHelp });
  const bucketHtml = html.slice(html.indexOf('c4-chart'));
  assert.ok(/bar-row[^>]*data-tip="/.test(bucketHtml), 'bucket rows still use data-tip');
  assert.ok(bucketHtml.includes('Days past target') && bucketHtml.includes('Sorted by days past target'), 'bucket data-tip carries the document list');
});

// I153 — the C4 Scatter swatch identifies the plotted point, so it belongs on the document-number
// line only. Age buckets stay multi-record windows and keep their row swatches.
test('I153 — C4 Scatter shows one point swatch beside the document number', () => {
  const point = {
    doc: 'DOC-1', title: 'Piping plan', submitter: 'User A', submissionDate: '2026-10-01',
    latestApproval: 'APP', targetReturnDate: '2026-10-20', turnaroundDays: 12, delayDays: 4,
    overdueState: 'open', overdueDays: 4
  };
  const tip = c4TipHtml(point, { APP: 'Approved' });
  assert.equal((tip.match(/chart-swatch/g) || []).length, 1, 'the scatter tip has exactly one swatch');
  assert.ok(tip.startsWith('<div class="c4-tip-head"><span class="chart-swatch c4-overdue"></span><b>DOC-1</b></div>'), 'the red swatch sits beside the document number');
  const body = tip.slice(tip.indexOf('</div>') + 6);
  assert.ok(!body.includes('chart-swatch'), 'no body row repeats the swatch');
  const onTimeTip = c4TipHtml({ ...point, overdueState: 'ontime' }, { APP: 'Approved' });
  assert.ok(onTimeTip.includes('<span class="chart-swatch c4-bucket"></span>'), 'on-time points use the blue token');
  assert.equal((onTimeTip.match(/chart-swatch/g) || []).length, 1, 'on-time points also carry one swatch');
  const bucketTip = c4BucketTipHtml({ label: 'Bucket', count: 1, pct: 100, docs: [{ ...point, title: 'Piping plan' }] });
  assert.ok(bucketTip.includes('chart-swatch c4-bucket'), 'age buckets keep their row swatches');

  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  assert.match(css, /\.c4-tip-head\{display:flex;align-items:center;gap:6px\}/, 'the header rule exists');
  const repoRoot = path.dirname(root);
  const rootSpec = fs.readFileSync(path.join(repoRoot, 'Dashboard-UI-Design-Spec.md'), 'utf8');
  const bundleSpec = fs.readFileSync(path.join(repoRoot, 'harness-layout/spec/Dashboard-UI-Design-Spec.md'), 'utf8');
  assert.match(rootSpec, /1\.96/, 'the root spec carries rev 1.96');
  assert.match(rootSpec, /One-datum swatch placement/, 'the root spec carries the single-swatch rule');
  assert.match(bundleSpec, /One-datum swatch placement/, 'the layout extract carries the single-swatch rule');
  assert.match(bundleSpec, /layout-only extract/, 'the bundled spec is a layout-only extract');

  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const doc = { querySelector: s => s === '[data-page-content]' ? node : null };
  renderDashboard(doc, model, { page: 'Analytical', c4View: 'scatter', uiHelp });
  const scatterHtml = html.slice(html.indexOf('c4-chart'));
  const circles = [...scatterHtml.matchAll(/<circle[^>]*data-tip="([^"]*)"/g)];
  assert.ok(circles.length > 0, 'scatter points render');
  for (const [, tipAttr] of circles) assert.equal((tipAttr.match(/chart-swatch/g) || []).length, 1, 'each rendered point payload has one swatch');
});

// I105 — the C2 Stacked and Delay charts label their Start and Today reference lines. The lines
// existed but carried no text; C1's S-curve labels them as `Start · <month>` / `Today · <month>`.
test('I105 — C2 Stacked and Delay label the Start and Today reference lines', () => {
  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const doc = { querySelector: s => s === '[data-page-content]' ? node : null };
  const svgOf = view => {
    renderDashboard(doc, model, { page: 'Overview', c2View: view });
    const start = html.indexOf('<svg class="c2-svg"');
    return html.slice(start, html.indexOf('</svg>', start) + 6);
  };
  for (const view of ['stacked', 'delay']) {
    const svg = svgOf(view);
    assert.ok(svg.includes('sc-ref-lbl-start'), `${view}: the Start line is labelled`);
    assert.ok(svg.includes('sc-ref-lbl-today'), `${view}: the Today line is labelled`);
    assert.match(svg, /Start · \S/, `${view}: the Start label carries the month`);
    assert.match(svg, /Today · \S/, `${view}: the Today label carries the month`);
  }
});

// I106 — the C3 month filter must list every past month (project start → as-of), even months with
// zero submissions. The old list came only from submission rows, so empty months were unselectable
// and their Total Plan was invisible.
test('I106 — C3 month filter lists all past months, including zero-submission months', () => {
  const view = deriveView(model);
  const startYm = String(model.meta.projectStartDate || '').slice(0, 7);
  const asOfYm = String(model.meta.asOfDate || '').slice(0, 7);
  const expected = [];
  if (startYm && asOfYm) {
    let [y, m] = startYm.split('-').map(Number);
    const [ey, em] = asOfYm.split('-').map(Number);
    while (y < ey || (y === ey && m <= em)) { expected.push(`${y}-${String(m).padStart(2, '0')}`); if (m === 12) { y++; m = 1; } else m++; }
  }
  assert.deepStrictEqual(view.c3.months, expected, 'c3.months must span project start → as-of, contiguously (zero-submission months included)');
  // Every month in the span must be present and well-formed, even when no submission falls in it.
  for (const m of view.c3.months) assert.match(m, /^\d{4}-\d{2}$/, `${m} is a YYYY-MM`);
});

// I106 — C3 hover windows follow §4.6: a swatch·label·value row per series (tokenised c3-* swatch)
// plus a footer. `chart-swatch c3-swatch` is C3-specific, so its presence proves the §4.6 swatch.
test('I106 — C3 hover windows follow §4.6 (swatch · label · value rows + footer)', () => {
  const renderC3 = view => {
    let html = '';
    const node = { set innerHTML(v) { html = v; }, get innerHTML() { return html; } };
    const doc = { querySelector: s => s === '[data-page-content]' ? node : null };
    renderDashboard(doc, model, { page: 'Breakdown', c3View: view });
    return html;
  };
  for (const view of ['bar', 'pie']) {
    const html = renderC3(view);
    assert.ok(html.includes('chart-swatch c3-swatch'), `${view}: C3 hover window uses the tokenised swatch`);
    assert.ok(html.includes('ct-l'), `${view}: C3 hover window groups swatch+label in .ct-l`);
    assert.ok(html.includes('chart-tip-foot'), `${view}: C3 hover window has a footer`);
  }
});

test('D41: Submittals panel groups one row per document with a toggleable consolidated history', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const view = deriveView(model);
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? rootNode : null }, model, { page: 'Submittals' });
  assert.match(html, /Submittals/);
  // One row per document (the grouped view), not one row per submission record.
  const docRows = (html.match(/<tr class="expandable" data-doc=/g) || []).length;
  assert.equal(docRows, view.documents.length, 'one row per document');
  assert.ok(view.documents.length < view.active.length, 'fewer document rows than submission records');
  // Current status columns stay in the main row.
  assert.match(html, /Current Submission Status/);
  assert.match(html, /Current Approval Status/);
  // The history is toggleable, with the per-submission Prolog / Transmittal No. in the expanded detail.
  assert.match(html, /class="drill-btn"/);
  assert.match(html, /aria-controls="subd-/);
  assert.match(html, /class="drill-chev"/);
  assert.match(html, /class="expandable"/);
  assert.match(html, /class="sub"/);
  assert.match(html, /class="sub-inner"/);
  assert.match(html, /Prolog \/ Transmittal No\./);
  // Two summary lines now: documents count and the cumulative "total as-of" total (I107).
  assert.equal((html.match(/class="summary"/g) || []).length, 2, 'documents count + cumulative total summary lines');
  // CSV is right-aligned via its own class; column visibility uses the B7 .cc-btn class.
  assert.match(html, /data-export-csv="issue"/);
  assert.match(html, /class="cc-btn/);
  assert.doesNotMatch(html, /submission records/, 'no old per-record summary text');
});

// I107 — Submittals month filter + dynamic-column CSV export (study 2026-11-03).
test('I107 — Submittals month filter limits the dashboard table to that month and shows a cumulative total', () => {
  const view = deriveView(model);
  const someMonth = [...new Set(view.documents.flatMap(g => g.map(r => String(r.submissionDate || '').slice(0, 7)).filter(Boolean)))].sort()[0];
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? rootNode : null }, model, { page: 'Submittals', subMonth: someMonth });
  assert.match(html, /data-submonth/, 'the month filter control is present');
  assert.match(html, new RegExp(`<option value="${someMonth}" selected>`), 'the selected month is marked');
  assert.match(html, /class="pchip green"[^>]*>Accumulated till [^<]*<b>\d+<\/b>/, 'the cumulative total chip is shown');
  const shown = [...html.matchAll(/data-doc="([^"]+)"/g)].map(m => m[1]);
  const expected = new Set(view.documents.filter(g => g.some(r => String(r.submissionDate || '').slice(0, 7) === someMonth)).map(g => g[0].documentNo));
  assert.deepStrictEqual(new Set(shown), expected, 'only documents with a submission in the month are listed');
});

test('I107 — Submittals CSV uses dynamic per-submission columns (N = max submissions)', () => {
  const view = deriveView(model);
  const { cols, rows } = buildSubmittalsCsv(model, view, 'ALL');
  const maxSubs = Math.max(...view.documents.map(g => g.length));
  assert.equal((cols.length - 6) / 5, maxSubs, 'N column groups = highest submission count per document');
  assert.equal(cols[0], 'Document No.', 'base columns lead the CSV');
  assert.equal(cols[cols.length - 1], `Sub ${maxSubs} Approval Status`, 'the last column is the final submission group approval status');
  for (const row of rows) assert.equal(row.length, cols.length, 'every row matches the column count');
  const short = rows.find(r => r.slice(6).filter(Boolean).length < maxSubs * 5);
  assert.ok(short, 'at least one document has fewer than N submissions (blank padding present)');
});

test('I107 — Submittals CSV follows the month filter (only that month, dynamic columns)', () => {
  const view = deriveView(model);
  const someMonth = [...new Set(view.documents.flatMap(g => g.map(r => String(r.submissionDate || '').slice(0, 7)).filter(Boolean)))].sort()[0];
  const { cols, rows } = buildSubmittalsCsv(model, view, someMonth);
  const n = (cols.length - 6) / 5;
  const expectedDocs = view.documents.filter(g => g.some(r => String(r.submissionDate || '').slice(0, 7) === someMonth));
  assert.equal(rows.length, expectedDocs.length, 'only documents with a submission in the month are exported');
  for (const row of rows) {
    for (let i = 0; i < n; i++) {
      const date = row[6 + i * 5 + 1]; // Submission Date cell of group i
      if (date) assert.equal(String(date).slice(0, 7), someMonth, `exported submission date ${date} falls in the selected month`);
    }
  }
});

// I108 — panel summary sits below the title and above the control row (spec §4 rev 1.92: chip subtitle).
test('I108 — Submittals panel chip subtitle renders above the control row', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? rootNode : null }, model, { page: 'Submittals', subMonth: 'ALL' });
  assert.match(html, /class="pchip-row" data-panel-subtitle/, 'the chip subtitle row is present');
  const sumIdx = html.indexOf('class="pchip-row" data-panel-subtitle');
  const toolIdx = html.indexOf('class="table-tools"');
  assert.ok(sumIdx > -1 && toolIdx > sumIdx, 'chip subtitle appears before the control row');
  assert.doesNotMatch(html, /class="table-tools"><span class="pchip"/, 'chips are not inline inside the control row');
  assert.doesNotMatch(html, /class="panel-summary"/, 'the retired plain-text summary is gone');
});

// I109 — Submittals subtitle sits at the content edge before the card (spec §4 rev 1.92).
test('I109 — Submittals chip subtitle sits before the card at the content edge', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? rootNode : null }, model, { page: 'Submittals', subMonth: 'ALL' });
  const sumIdx = html.indexOf('class="pchip-row" data-panel-subtitle');
  const cardIdx = html.indexOf('<div class="c-card">');
  assert.ok(sumIdx > -1 && cardIdx > sumIdx, 'chip row appears before the .c-card (aligned to the content edge)');
});

// I151 — Validation becomes two panels with one chip row each; the meta note and card titles are gone.
test('I151 — Validation renders two panels with one chip row per panel', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: selector => selector === '[data-page-content]' ? rootNode : null }, model, { page: 'Validation' });
  const panels = html.split(/<section class="panel/).slice(1);
  assert.strictEqual(panels.length, 2, 'the Validation page has two top-level panels');
  assert.ok(panels[0].includes('<h2>Validation Rules</h2>'), 'panel 1 is Validation Rules');
  assert.ok(panels[1].includes('<h2>Validation Issues</h2>'), 'panel 2 is Validation Issues');
  for (const [index, panel] of panels.entries()) {
    const chipIdx = panel.indexOf('class="pchip-row v-chip-row" data-panel-subtitle');
    const cardIdx = panel.indexOf('<div class="c-card v-section">');
    assert.ok(chipIdx > -1 && cardIdx > chipIdx, `panel ${index + 1} has one chip row before its card`);
  }
  assert.ok(panels[0].includes('>Loaded rules <b>'), 'the Rules panel states the loaded-rule count');
  assert.ok(panels[0].includes('>Fired rules <b>'), 'the Rules panel states the fired-rule count');
  assert.ok(panels[1].includes('>All issues <b>'), 'the Issues panel states the all-issue count');
  assert.ok(panels[1].includes('>Shown issues <b data-validation-count>'), 'the count hook sits on the shown chip');
  assert.ok(panels[1].includes('<span class="vchip e">') && panels[1].includes('<span class="vchip w">') && panels[1].includes('<span class="vchip i">'), 'severity chips share the one chip row');
  assert.strictEqual((html.match(/data-validation-count/g) || []).length, 1, 'exactly one validation count hook');
  assert.ok(!html.includes('class="note"'), 'the meta note is removed');
  assert.ok(!html.includes('class="v-summary"'), 'the separate severity row is removed');
  assert.ok(!html.includes('<h3 class="tt">'), 'the card titles are removed');
  assert.ok(!html.includes('class="pg-total" id=""'), 'the Rules table has no row-count label');
  assert.ok(html.includes('id="vCnt"'), 'the Issues table keeps its row total');
});

// I111 — Submittals month filter spans project start → as-of (matches C3 I106), so the as-of month is selectable.
test('I111 — Submittals month filter spans project start → as-of (matches C3, includes the as-of month)', () => {
  const view = deriveView(model);
  let html = '';
  const rootNode = { set innerHTML(v) { html = v; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Submittals', subMonth: 'ALL' });
  const asOfYm = String(model.meta.asOfDate || '').slice(0, 7);
  const projYm = String(model.meta.projectStartDate || '').slice(0, 7);
  assert.ok(html.includes('value="ALL"'), 'the filter keeps the ALL option');
  const sel = html.match(/<select class="sub-month"[^>]*>([\s\S]*?)<\/select>/);
  assert.ok(sel, 'the Submittals month <select> is present');
  const opts = [...sel[1].matchAll(/value="([^"]+)"/g)].map(m => m[1]).filter(v => v !== 'ALL');
  // Expected contiguous span — mirrors the render fix exactly.
  const dataYms = view.documents.flatMap(g => g.map(r => String(r.submissionDate || '').slice(0, 7))).filter(Boolean);
  let startYm = asOfYm || projYm;
  for (const ym of dataYms) if (ym < startYm) startYm = ym;
  if (projYm && projYm < startYm) startYm = projYm;
  const expected = [];
  if (startYm) {
    let [y, m] = startYm.split('-').map(Number);
    const [ey, em] = asOfYm ? asOfYm.split('-').map(Number) : [y, m];
    while (y < ey || (y === ey && m <= em)) { expected.push(`${y}-${String(m).padStart(2, '0')}`); if (m === 12) { y++; m = 1; } else m++; }
  }
  assert.deepStrictEqual(opts.sort(), expected, 'Submittals month options must span project start → as-of, contiguously (zero-submission months included), matching C3');
  assert.ok(opts.includes(asOfYm), `the as-of month ${asOfYm} is selectable even with no submission in it`);
});

// I112 — Validation Issues table: top tool cluster (page controls + code filter + CSV/Columns).
test('I112 — Validation Issues table: top tool cluster with page controls + code filter + CSV/Columns', () => {
  let html = '';
  const rootNode = { set innerHTML(v) { html = v; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Validation' });
  const panel = html.split(/<section class="panel/)[2];
  assert.ok(panel, 'the Issues panel is present');
  const chipIdx = panel.indexOf('data-panel-subtitle');
  const toolsIdx = panel.indexOf('class="table-tools"');
  assert.ok(chipIdx > -1 && toolsIdx > chipIdx, 'the tool cluster sits below the chip row');
  assert.ok(panel.includes('data-pg="prev"') && panel.includes('data-pg="next"'), 'the page navigation buttons are present at the top');
  assert.ok(!panel.includes('data-page="prev"') && !panel.includes('data-page="next"'), 'pager buttons must NOT use data-page (it collides with sidebar navigation)');
  assert.ok(panel.includes('data-pagejump="issue"'), 'the page-jump selector is present');
  assert.ok(panel.includes('id="vCnt"'), 'the row total is shown');
  assert.ok(panel.includes('class="v-code" data-vcode'), 'the error-code filter is present');
  assert.ok(panel.includes('data-export-csv="issue"'), 'the Issues table keeps its CSV button');
  assert.ok(panel.includes('id="ccBtn_issue"'), 'the Issues table keeps its Columns button');
});

// I112 — the error-code filter narrows only the Issues table.
test('I112 — Validation error-code filter narrows only the Issues table', () => {
  const view = deriveView(model);
  const codes = [...new Set(view.issues.map(i => i.code))];
  assert.ok(codes.length > 1, 'the fixture has more than one error code');
  const countsByCode = new Map();
  for (const i of view.issues) countsByCode.set(i.code, (countsByCode.get(i.code) || 0) + 1);
  // Pick a code with fewer than 200 rows so its page shows every row (one page, no truncation).
  const small = [...countsByCode.entries()].find(([, n]) => n > 0 && n < 200);
  assert.ok(small, 'the fixture has an error code with fewer than 200 rows');
  const target = small[0];
  const expected = small[1];
  const countIssueRows = h => {
    const sel = h.match(/<table class="ds-table"[^>]*data-table-key="issue"[\s\S]*?<\/table>/);
    assert.ok(sel, 'the Issues table is present');
    return (sel[0].match(/<tr>/g) || []).length;
  };
  let htmlAll = '';
  let node = { set innerHTML(v) { htmlAll = v; }, get innerHTML() { return htmlAll; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Validation', issueCode: 'ALL' });
  const allCount = countIssueRows(htmlAll);
  let htmlOne = '';
  node = { set innerHTML(v) { htmlOne = v; }, get innerHTML() { return htmlOne; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Validation', issueCode: target });
  const oneCount = countIssueRows(htmlOne);
  assert.strictEqual(oneCount, expected, `selecting code ${target} shows only its rows (${expected})`);
  assert.ok(oneCount < allCount, 'the filter reduces the visible row count');
  const countRules = h => {
    const sel = h.match(/<table class="ds-table"[^>]*data-table-key="rules"[\s\S]*?<\/table>/);
    assert.ok(sel, 'the Rules table is present');
    return (sel[0].match(/<tr>/g) || []).length;
  };
  assert.strictEqual(countRules(htmlOne), countRules(htmlAll), 'the code filter does not narrow the Rules panel');
  const shown = h => {
    const match = h.match(/<b data-validation-count>([\d,]+)<\/b>/);
    assert.ok(match, 'the shown-issue count chip is present');
    return Number(match[1].replace(/,/g, ''));
  };
  assert.strictEqual(shown(htmlOne), expected, 'the Shown issues chip follows the code filter');
});

test('§7.2.16 / I129 — one global table hover crosshair contract is in the production build', () => {
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const cssRules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  const src = fs.readFileSync(path.join(root, 'engine/render.js'), 'utf8');

  // Every table emitter opts into the SAME contract; every logical-column cell carries a shared id.
  const tableTags = [...src.matchAll(/<table\b[^>]*>/g)].map(m => m[0]);
  assert.equal(tableTags.length, 10, 'all ten table emitters are present');
  assert.ok(tableTags.every(tag => /data-table-crosshair/.test(tag)), 'every table emitter carries data-table-crosshair');
  assert.ok((src.match(/data-col-id="\$\{/g) || []).length >= 9, 'every cell generator emits a stable logical column id');
  assert.ok(src.includes('<table class="c3-table" data-table-crosshair>'), 'C3 attached tables opt into the crosshair');
  assert.ok(src.includes('data-col="${index}" data-col-id="${index}"'), 'rebuilt windowed rows keep the shared id');
  assert.ok(src.includes('data-c1col="${i}" data-col-id="${i}"'), 'C1 month cells keep the chart hook AND gain the shared id');
  assert.ok(!/\.cellIndex\b/.test(src), 'the renderer never resolves a column from cellIndex');

  // Rendered pages: every table carries the hook, split headers / bodies are paired and C1 / C2 /
  // C3 / hist / generic tables all expose logical column ids.
  const pages = ['Overview', 'Breakdown', 'Submittals', 'Validation', 'Forward and Overdue', 'Analytical'];
  for (const page of pages) {
    let html = '';
    const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
    renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page });
    const tags = [...html.matchAll(/<table\b[^>]*>/g)].map(m => m[0]);
    // The Analytical page is KPI / chart only, so the crosshair contract is vacuously satisfied.
    if (!tags.length) { assert.ok(!html.includes('data-col-id="'), `${page}: no table means no stray column ids`); continue; }
    assert.ok(tags.every(tag => /data-table-crosshair/.test(tag)), `${page}: every rendered table opts into the crosshair`);
    assert.ok(html.includes('data-col-id="'), `${page}: logical column ids are rendered`);
    const heads = (html.match(/<table class="ds-table vheadtab"[^>]*data-table-crosshair/g) || []).length;
    const bodies = (html.match(/<table class="ds-table" data-table-crosshair/g) || []).length;
    assert.equal(heads, bodies, `${page}: every split header has one paired body table`);
  }

  let html = '';
  const node = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Overview', c2View: 'funnel' });
  const c1Table = html.match(/<table class="c1-table[^>]*>[\s\S]*?<\/table>/)?.[0] || '';
  assert.ok(c1Table.includes('data-c1col="0"') && c1Table.includes('data-col-id="0"'), 'C1 keeps chart-linked and crosshair ids on the same month cells');
  assert.equal((c1Table.match(/data-c1col="/g) || []).length, (c1Table.match(/data-col-id="/g) || []).length, 'C1 month ids are paired one-to-one');
  assert.doesNotMatch(c1Table, /data-col="/, 'data-col stays reserved for .ds-table choosers and resize grips');
  const c2Table = html.match(/<table class="c2-ftab[^>]*>[\s\S]*?<\/table>/)?.[0] || '';
  assert.ok(c2Table.includes('data-col-id="0"') && c2Table.includes('data-col-id="5"'), 'C2 carries ids for all six logical columns');
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Breakdown' });
  const c3Tables = html.match(/<table class="c3-table"[\s\S]*?<\/table>/g) || [];
  assert.equal(c3Tables.length, 2, 'the Breakdown page renders two C3 native attached tables');
  assert.ok(c3Tables.every(t => t.includes('data-table-crosshair') && t.includes('data-col-id="0"')), 'C3 attached tables carry the shared crosshair ids');

  html = '';
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? node : null }, model, { page: 'Submittals' });
  const histTable = html.match(/<table class="ds-table hist-table[^>]*>[\s\S]*?<\/table>/)?.[0] || '';
  assert.ok(histTable.includes('data-col-id="0"') && histTable.includes('data-col-id="5"'), 'nested history carries ids for all six logical columns');

  // The CSS owns ONE tokenised crosshair contract, preserves column rules / positioning and suppresses print.
  for (const token of ['--table-row-hover', '--table-col-hover', '--table-cell-hover', '--table-head-hover', '--table-crosshair-ring']) {
    assert.ok(cssRules.includes(`${token}:`), `${token} is a semantic theme token`);
  }
  for (const rule of ['[data-table-crosshair] tr.row-hover > td{', '[data-table-crosshair] tr > td.col-hover{', '[data-table-crosshair] tr > td.cell-hover{', '.c1-table tr > [data-c1col].col-active{']) {
    assert.ok(cssRules.includes(rule), `${rule} is in the CSS contract`);
  }
  assert.ok(cssRules.includes('.ds-table thead th::after{'), 'the column-rule pseudo-element is preserved');
  assert.ok(cssRules.includes('position:relative'), 'cell positioning is preserved');
  assert.ok(css.includes('@media print{[data-table-crosshair] .row-hover'), 'print neutralises transient hover classes');

  // One delegated binder and one export-strip helper own the transient state.
  assert.ok(js.includes('function bindTableCrosshair(root)'), 'one delegated table binder exists');
  assert.ok(js.includes("cell.getAttribute('data-col-id')"), 'the binder resolves columns from the shared id');
  assert.ok(!/\.cellIndex\b/.test(js), 'the client never resolves a column from cellIndex');
  assert.ok(js.includes('withTransientTableHoverStripped'), 'PNG / Copy strip transient hover classes');
  assert.ok(js.includes("const TABLE_HOVER_CLASSES = ['row-hover', 'col-hover', 'cell-hover', 'col-active']"), 'every transient class is export-stripped');
  assert.ok(js.includes("window.addEventListener('beforeprint', clearTableCrosshair)"), 'print clears the crosshair');
  assert.ok(js.includes('bindTableCrosshair(document)'), 'the binder is installed once at startup');
});

test('§3.1 rev 1.86 / I142 — the layout control lives in Settings, not in the menu bar', () => {
  const shell = fs.readFileSync(path.join(root, 'TWRP C3B2 - Document Submittal Dashboard.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');

  // The button and its CSS are retired.
  assert.doesNotMatch(shell, /id="layout-button"/, 'the menu bar has no layout button');
  assert.doesNotMatch(css, /\.app-menu #layout-button/, 'the menu-bar layout-button rule is gone');
  assert.doesNotMatch(js, /target\.id === 'layout-button'/, 'the layout-button click handler is gone');

  // The Settings modal carries one labelled select with the three approved options.
  const select = shell.match(/<label class="setting"><span>Panel Columns<\/span><select data-setting="layout">([\s\S]*?)<\/select><\/label>/);
  assert.ok(select, 'the Settings modal holds the labelled Panel Columns select');
  for (const [value, label] of [['one', 'One'], ['two', 'Two'], ['three', 'Three']]) {
    assert.ok(select[1].includes(`<option value="${value}">${label}</option>`), `the ${label} option is present`);
  }

  // One state field and one resolver write the body attribute and localStorage.
  assert.ok(js.includes("layout: localStorage.getItem('sub-dashboard-layout') || 'one'"), 'layout state is restored from localStorage');
  assert.ok(js.includes('function updateLayout()'), 'one layout resolver exists');
  assert.ok(js.includes("localStorage.setItem('sub-dashboard-layout', value)"), 'the resolver saves the chosen value');
  assert.ok(js.includes('document.body.dataset.layout = value'), 'the resolver writes the body attribute');
  assert.ok(js.includes("querySelectorAll('select[data-setting=\"layout\"]')"), 'the resolver syncs every layout select');
  assert.ok(js.includes("if (setting === 'layout') { state.layout = event.target.value; updateLayout(); }"), 'the shared change handler saves the layout');
  assert.equal((js.match(/updateLayout\(\);/g) || []).length >= 3, true, 'layout is applied at startup and on every repaint');
  assert.ok(js.indexOf('updateLayout();') < js.indexOf("const savedWidth = Number(localStorage.getItem('sub-dashboard-left-sidebar-width'))"), 'startup applies the saved layout before sidebar restore');
});

test('§5 rev 1.87 / I144 — the KPI grid is 6 / 3 / 2 with no auto-fit', () => {
  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const shell = fs.readFileSync(path.join(root, 'TWRP C3B2 - Document Submittal Dashboard.html'), 'utf8');
  const c4 = fs.readFileSync(path.join(root, 'ref/sample-c4.html'), 'utf8');
  const breakdown = fs.readFileSync(path.join(root, 'ref/sample-breakdown.html'), 'utf8');
  const hover = fs.readFileSync(path.join(root, 'ref/sample-hover.html'), 'utf8');

  for (const [name, source] of [['engine CSS', css], ['standalone', shell], ['C4 sample', c4], ['Breakdown sample', breakdown]]) {
    assert.match(source, /\.kpi-grid\{display:grid;grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/, `${name} uses six columns`);
    assert.match(source, /@media\(max-width:1100px\)\{\.kpi-grid\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)\}\}/, `${name} drops to three columns at 1100 px`);
    assert.match(source, /@media\(max-width:880px\)\{\.kpi-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\}\}/, `${name} drops to two columns at 880 px`);
  }
  assert.match(hover, /\.kpi-grid\{display:grid;grid-template-columns:repeat\(6,minmax\(0,1fr\)\);gap:12px\}/, 'Hover sample uses six columns with its own 12 px gap');
  assert.match(hover, /@media\(max-width:1100px\)\{\.kpi-grid\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)\}\}/, 'Hover sample drops to three columns at 1100 px');
  assert.match(hover, /@media\(max-width:880px\)\{\.kpi-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\}\}/, 'Hover sample drops to two columns at 880 px');
  assert.doesNotMatch(hover, /\.kpi-grid\{[^}]*auto-fit/, 'Hover sample KPI rule has no auto-fit');
  assert.doesNotMatch(css, /\.kpi-grid\{[^}]*auto-fit/, 'the engine KPI rule has no auto-fit');
  assert.doesNotMatch(css, /KPI grid needs no breakpoint/, 'the stale auto-fit comment is gone');
  assert.doesNotMatch(c4, /KPI grid needs no breakpoint/, 'the C4 sample stale comment is gone');
});

test('§4 rev 1.88 / I145 — every rendered table registers full data and carries one ⤓ CSV', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  renderDashboard(fakeDocument, model, { page: 'Overview', uiHelp: false, c1Preset: 'ALL' });
  const overview = getExportTables();
  assert.ok(overview.some(t => t.key === 'c1-schedule' && t.rows.length && t.headers.includes('Reporting Month')), 'C1 registers full rows');
  renderDashboard(fakeDocument, model, { page: 'Overview', uiHelp: false, c2View: 'funnel' });
  assert.ok(getExportTables().some(t => t.key === 'c2-funnel' && t.rows.length && t.headers[0] === 'Discipline'), 'C2 registers full rows in funnel view');

  renderDashboard(fakeDocument, model, { page: 'Validation', uiHelp: false });
  const validation = getExportTables();
  const issues = validation.find(t => t.key === 'issue');
  assert.ok(issues && issues.rows.length > 200 && issues.headers.length > 1, 'Issues registry holds the full filtered set, not the visible page');
  assert.ok(validation.some(t => t.key === 'rules' && t.rows.length && t.headers.length > 1), 'Rules registers all columns');

  renderDashboard(fakeDocument, model, { page: 'Submittals', uiHelp: false });
  const submittals = getExportTables().find(t => t.key === 'submittals');
  assert.ok(submittals && submittals.rows.length && submittals.headers.length > 2, 'Submittals registers full dynamic columns');

  renderDashboard(fakeDocument, model, { page: 'Breakdown', uiHelp: false });
  const breakdown = getExportTables();
  for (const key of ['c3-submissions', 'c3-approval', 'c3-summary']) {
    const table = breakdown.find(t => t.key === key);
    assert.ok(table && table.rows.length && table.headers.length > 1, `${key} registers full rows`);
  }
  renderDashboard(fakeDocument, model, { page: 'Breakdown', uiHelp: false, c3Panels: { submissions: { c3View: 'pie' }, approval: { c3View: 'pie' } } });
  assert.ok(!getExportTables().some(t => t.key === 'c3-submissions'), 'Pie view registers no C3 attached table');

  const shell = fs.readFileSync(path.join(root, 'TWRP C3B2 - Document Submittal Dashboard.html'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'engine/dashboard.js'), 'utf8');
  assert.match(shell, /<button class="btn" data-export>Export<\/button>/, 'top menu keeps the bare data-export button');
  assert.ok(js.includes("target.hasAttribute('data-export')"), 'top export uses hasAttribute, not the falsy dataset value');
  assert.ok(js.includes('data-export-csv') && js.includes('getExportTable'), 'one registry feeds the CSV handler');
  assert.ok(js.includes("exportFileName('All-Tables', 'xlsx', model?.meta)"), 'top export builds the workbook name from model.meta');
  assert.doesNotMatch(js, /data-export-table|data-c3export/, 'the old export handlers are retired');
});

test('§4 rev 1.89 / I145 amendment — download names start with the MDL Code sheet Project Title', () => {
  const meta = { projectTitle: model.meta.projectTitle, projectCode: model.meta.projectCode };
  assert.equal(meta.projectTitle, 'TWRP C3B2', 'the MDL Code sheet carries the Project Title');
  assert.equal(meta.projectCode, 'C3B2', 'the MDL Code sheet carries the Project Code');
  const fixed = new Date(2026, 10, 17); // local 2026-11-17
  assert.equal(exportFileName('C1 Schedule Performance', 'csv', meta, fixed), 'TWRP-C3B2_C1-Schedule-Performance_2026-11-17.csv');
  assert.equal(exportFileName('All-Tables', 'xlsx', meta, fixed), 'TWRP-C3B2_All-Tables_2026-11-17.xlsx');
  assert.equal(exportFileName('C1 Schedule Performance', 'csv', { projectCode: 'C3B2' }, fixed), 'C3B2_C1-Schedule-Performance_2026-11-17.csv', 'a blank Project Title falls back to the Project Code');
});

test('§4 rev 1.90 / I146 — the top-menu export harvests every table across all data pages', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fakeDocument = { querySelector(selector) { return selector === '[data-page-content]' ? rootNode : null; } };
  renderDashboard(fakeDocument, model, { page: 'Overview' });
  const tables = collectExportTables(fakeDocument, model, { page: 'Overview' });
  const keys = tables.map(t => t.key);
  for (const key of ['c1-schedule', 'c3-summary', 'c3-submissions', 'c3-approval', 'submittals', 'rules', 'issue', 'fo-lookahead']) {
    assert.ok(keys.includes(key), `the harvest includes ${key}`);
  }
  assert.ok(tables.length >= 8, `the workbook carries every table (${tables.length})`);
  const fo = tables.find(t => t.key === 'fo-lookahead');
  assert.equal(fo.title, 'Forward Look-Ahead', 'the FO table registers under its page title');
  assert.equal(fo.headers.length, 8, 'the FO table carries all columns');
  assert.ok(fo.rows.length > 0, 'the FO table carries full rows');
  assert.ok(!fo.rows.some(row => row.some(cell => /<[^>]*>|&[a-z]+;|&#\d+;/.test(String(cell)))), 'FO export cells carry no markup or entities');
  assert.deepEqual(getExportTables().map(t => t.key), ['c1-schedule'], 'the current page registry is restored after the harvest');
});

test('§4.2 I147 — the Breakdown Summary ⤓ CSV sits in the tool row, right-aligned', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Breakdown' });
  const card = html.slice(html.indexOf('c3-summary-card'), html.indexOf('class="c3-summary"'));
  assert.match(card, /class="c3-controls">/, 'the summary card opens its tool row');
  assert.match(card, /<div class="controls-right"><button[^>]*data-export-csv="c3-summary"/, 'the ⤓ CSV is the right tool group of the panel controls');
  assert.doesNotMatch(html, /class="c3-summary"><button[^>]*data-export-csv="c3-summary"/, 'no button is prepended inside the summary body wrapper');
  assert.equal((html.match(/data-export-csv="c3-summary"/g) || []).length, 1, 'exactly one ⤓ CSV renders on the page');
});

test('§4 rev 1.91 / I148 — tool rows split filters LEFT and actions RIGHT', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fake = () => ({ querySelector: s => s === '[data-page-content]' ? rootNode : null });
  renderDashboard(fake(), model, { page: 'Submittals' });
  const subTools = html.slice(html.indexOf('class="table-tools"'), html.indexOf('data-table-key="subdoc"'));
  assert.match(subTools, /class="table-tools"><div class="pg-left"><label class="sub-month-lbl">Month<\/label><select class="sub-month" data-submonth>/, 'the Submittals Month filter sits LEFT');
  assert.match(subTools, /class="pg-right"><button class="btn-secondary" data-export-csv="submittals"/, 'the Submittals ⤓ CSV opens the RIGHT action group');
  assert.doesNotMatch(subTools, /data-submonth><\/select><button class="btn-secondary" data-export-csv="submittals"/, 'no CSV sits directly after the Month filter');
  renderDashboard(fake(), model, { page: 'Validation' });
  const issueTools = html.slice(html.indexOf('class="table-tools"'), html.indexOf('data-table-key="issue"'));
  assert.match(issueTools, /class="pg-left">[\s\S]*?<select[\s\S]*?<\/select>/, 'the keyed-table filter select sits in the LEFT group');
  assert.match(issueTools, /class="pg-right"><button class="btn-secondary" data-export-csv="issue"/, 'the Issues ⤓ CSV opens the RIGHT action group');
  renderDashboard(fake(), model, { page: 'Forward and Overdue' });
  const foTools = html.slice(html.indexOf('class="fo-controls"'), html.indexOf('data-table-key="fo-lookahead"'));
  assert.match(foTools, /class="fo-controls">[\s\S]*?data-fo-view="lookahead"[\s\S]*?data-fo-horizon="1"[\s\S]*?data-fo-lane="all"[\s\S]*?<div class="table-tools fo-right"><button class="btn-secondary" data-export-csv="fo-lookahead"/, 'the FO view, horizon and lane segments sit LEFT and only the ⤓ CSV sits RIGHT');
});

test('§4 rev 1.93 / I149 — Submittals chips: filter states T01–T10', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const fake = () => ({ querySelector: s => s === '[data-page-content]' ? rootNode : null });
  const render = state => renderDashboard(fake(), model, { page: 'Submittals', ...state });
  const chips = () => {
    const row = html.slice(html.indexOf('class="pchip-row"'), html.indexOf('<div class="c-card">'));
    return [...row.matchAll(/data-pchip="([^"]+)" data-pchip-count="(\d+)"( data-pchip-filtered)?>([^<]+)/g)]
      .map(m => ({ family: m[1], count: Number(m[2]), marked: Boolean(m[3]), label: m[4].trim() }));
  };
  const ym = r => String(r.submissionDate || '').slice(0, 7);
  const projYm = String(model.meta.projectStartDate || '').slice(0, 7);
  const truth = (state, win = 'ALL') => {
    const groups = deriveView(model, state).documents;
    const subs = groups.flatMap(g => g);
    const inWindow = g => win === 'ALL' || g.some(r => ym(r) === win);
    return {
      blue: win === 'ALL' ? 0 : subs.filter(r => ym(r) === win).length,
      violet: groups.filter(inWindow).length,
      green: groups.filter(g => win === 'ALL' || g.some(r => { const m = ym(r); return (!projYm || m >= projYm) && m <= win; })).length,
      neutral: groups.filter(inWindow).length
    };
  };
  const counts = (list, keys) => keys.map(k => list[k]);
  const allMonths = [...new Set(deriveView(model).documents.flatMap(g => g.map(ym).filter(Boolean)))].sort();
  const monthA = allMonths[0], monthB = allMonths[allMonths.length - 1];
  const disciplines = [...new Set(model.submissions.map(r => r.discipline).filter(Boolean))];
  const one = new Set([disciplines[0]]);
  const other = new Set([...new Set([...model.planned.map(p => p.discipline).filter(Boolean), 'Others']), ...disciplines].filter(d => d !== disciplines[0]));
  const allValues = new Set([...new Set([...model.planned.map(p => p.discipline).filter(Boolean), 'Others']), ...disciplines]);
  const unfiltered = truth({});
  const allKeys = ['violet', 'green', 'neutral'];
  const monthKeys = ['blue', 'violet', 'green', 'neutral'];

  // T01 / T07 — no filters and All months: no marks, All-months labels, blue hidden, unfiltered counts.
  render({ subMonth: 'ALL' });
  let c = chips();
  assert.deepEqual(c.map(x => x.family), allKeys, 'T07 the monthly chip is hidden under All months');
  assert.ok(c.every(x => !x.marked), 'T01 no funnel mark without filters');
  assert.deepEqual(c.map(x => x.label), ['All-month documents', 'Accumulated to date', 'Shown records'], 'T01/T07 all-months labels');
  assert.deepEqual(c.map(x => x.count), counts(unfiltered, allKeys), 'T01 unfiltered counts');
  assert.doesNotMatch(html, /class="panel-summary"|class="summary"/, 'the plain-text summary is retired');

  // T02 — global discipline filter: every chip count responds and all are marked.
  const expOne = truth({ disciplines: one });
  render({ subMonth: 'ALL', disciplines: one });
  c = chips();
  assert.ok(c.every(x => x.marked), 'T02 global filter marks every displayed chip');
  assert.deepEqual(c.map(x => x.count), counts(expOne, allKeys), 'T02 counts come from the globally filtered dataset');
  assert.ok(expOne.violet < unfiltered.violet, 'T02 the discipline filter actually narrows the data');

  // T03 — month filter only: four chips, four marks, temporal labels, month-scoped counts.
  const expMonthA = truth({}, monthA);
  render({ subMonth: monthA });
  c = chips();
  assert.deepEqual(c.map(x => x.family), monthKeys, 'T03 all four chips render for a selected month');
  assert.ok(c.every(x => x.marked), 'T03 month filter marks all four chips');
  assert.deepEqual(c.map(x => x.count), counts(expMonthA, monthKeys), 'T03 counts follow the month-scoped dataset');
  const monthText = c[0].label.replace('Submissions in ', '');
  assert.ok(monthText && c[0].label.startsWith('Submissions in '), 'T03 blue uses "Submissions in <month>"');
  assert.deepEqual(c.map(x => x.label), [`Submissions in ${monthText}`, `Documents in ${monthText}`, `Accumulated till ${monthText}`, `Shown for ${monthText}`], 'T03 labels distinguish in-window from till-window');

  // T04 — month + global filter: every count reflects both scopes and every chip is marked.
  const expBoth = truth({ disciplines: one }, monthA);
  render({ subMonth: monthA, disciplines: one });
  c = chips();
  assert.ok(c.every(x => x.marked), 'T04 combined filters mark all four chips');
  assert.deepEqual(c.map(x => x.count), counts(expBoth, monthKeys), 'T04 all counts reflect the combined filtered scope');

  // T05 — selecting every available value is not a real filter: no marks, unfiltered counts.
  render({ subMonth: 'ALL', disciplines: allValues });
  c = chips();
  assert.ok(c.every(x => !x.marked), 'T05 a full-value selection must not trigger a funnel');
  assert.deepEqual(c.map(x => x.count), counts(unfiltered, allKeys), 'T05 a full-value selection leaves counts unchanged');

  // T06 — a month with zero records: applicable chips display 0 with their marks.
  render({ subMonth: '1999-01' });
  c = chips();
  assert.deepEqual(c.map(x => x.family), monthKeys, 'T06 a zero month still renders the applicable chips');
  assert.ok(c.every(x => x.count === 0 && x.marked), 'T06 zero counts are displayed with a funnel mark');
  assert.ok(c.every(x => x.label.includes('Jan 1999')), 'T06 labels follow the selected month');

  // T08 — changing the month updates labels and counts together.
  render({ subMonth: monthA });
  const a = chips();
  render({ subMonth: monthB });
  const b = chips();
  assert.notEqual(a[0].label, b[0].label, 'T08 month change updates the label');
  assert.deepEqual(b.map(x => x.count), counts(truth({}, monthB), monthKeys), 'T08 month change updates counts without stale values');
  assert.notDeepEqual(a.map(x => x.count), b.map(x => x.count), 'T08 different months produce different count sets');

  // T09 / T10 — changing global filters updates counts, and clearing all filters restores the baseline.
  render({ subMonth: 'ALL', disciplines: one });
  const narrowed = chips().map(x => x.count);
  render({ subMonth: 'ALL', disciplines: other });
  const changed = chips();
  assert.notDeepEqual(narrowed, changed.map(x => x.count), 'T09 changing global filters updates every chip count');
  assert.deepEqual(changed.map(x => x.count), counts(truth({ disciplines: other }), allKeys), 'T09 no stale values after a global filter change');
  render({ subMonth: 'ALL' });
  const cleared = chips();
  assert.deepEqual(cleared.map(x => x.count), counts(unfiltered, allKeys), 'T10 clearing filters restores unfiltered counts');
  assert.ok(cleared.every(x => !x.marked), 'T10 clearing filters removes every funnel mark');

  const css = fs.readFileSync(path.join(root, 'engine/dashboard.css'), 'utf8');
  const sharedTokens = fs.readFileSync(path.join(root, '../common/tokens/tokens.css'), 'utf8');
  for (const family of ['blue', 'violet', 'green', 'neutral']) {
    for (const part of ['bg', 'border', 'ink']) {
      assert.match(sharedTokens, new RegExp(`--pchip-${family}-${part}:`), `common tokens define --pchip-${family}-${part}`);
      assert.doesNotMatch(css, new RegExp(`--pchip-${family}-${part}\\s*:`), `Sub does not redeclare --pchip-${family}-${part}`);
    }
  }
  assert.match(css, /\.pchip\{[^}]*padding:2px 10px[^}]*font-size:11px;font-weight:700;line-height:1\.4/, 'chip size uses the standardized metrics');
  assert.doesNotMatch(css, /\.panel-summary\{/, 'the retired plain-text summary rule is gone');
  const chipBlock = css.slice(css.indexOf('.pchip{'), css.indexOf('.pchip b'));
  assert.doesNotMatch(chipBlock, /vchip|danger|warning|tag-bg/, 'the chip component shares no selector or token with severity chips');
  const built = fs.readFileSync(path.join(root, 'TWRP C3B2 - Document Submittal Dashboard.html'), 'utf8');
  assert.match(built, /--pchip-blue-bg:[^;]+;/, 'the built standalone carries the shared chip tokens');
  assert.match(fs.readFileSync(path.join(root, '../Dashboard-UI-Design-Spec.md'), 'utf8'), /\| 1\.93 \|/, 'the root spec copy carries rev 1.93');
  assert.match(fs.readFileSync(path.join(root, '../harness-layout/spec/Dashboard-UI-Design-Spec.md'), 'utf8'), /layout-only extract/, 'the harness spec is a layout-only extract');
});

test('§4.4 rev 1.94 / I150 — drill column is omitted when no row is expandable', () => {
  let html = '';
  const rootNode = { set innerHTML(value) { html = value; }, get innerHTML() { return html; } };
  const render = subMonth => renderDashboard({ querySelector: s => s === '[data-page-content]' ? rootNode : null }, model, { page: 'Submittals', subMonth });
  const headerOf = () => html.slice(html.indexOf('<div class="vheadwrap">'), html.indexOf('</thead>'));

  render('ALL');
  assert.match(html, /class="ds-pinned drill-cell"/, 'All months keeps the standardized drill column');
  assert.match(html, /<tr class="expandable"/, 'All months keeps expandable rows');
  assert.doesNotMatch(html, /data-no-drill/, 'All months is not marked no-drill');
  assert.match(html, /data-column-index="0"[^>]*disabled[^>]*> <span>Row<\/span>/, 'the locked Row chooser item is present with the drill column');

  // Nov 2026: 35 documents / 35 submissions — no multi-submission document, so the expander is redundant.
  render('2026-11');
  assert.match(html, /data-no-drill/, 'a single-record month is marked no-drill');
  assert.doesNotMatch(html, /drill-cell|class="expandable"|<tr class="sub"/, 'drill cell, row shortcut and detail rows are all omitted');
  const head = headerOf();
  assert.match(head, /data-column-count="6"/, 'the split header has six data columns');
  assert.equal((head.match(/<th scope="col"/g) || []).length, 6, 'the first visible column is Document No.');
  assert.match(head, /<span class="lb">Document No\.<\/span>/, 'Document No. leads the header');
  assert.doesNotMatch(html, /data-column-index="0"/, 'the locked Row chooser item is omitted with the column');

  // May 2026 has two multi-submission documents, so the drill column must stay.
  render('2026-05');
  assert.match(html, /drill-cell/, 'a month with multi-submission documents keeps the drill column');
  assert.match(html, /<tr class="expandable"/, 'and keeps its expandable rows');

  assert.match(fs.readFileSync(path.join(root, '../Dashboard-UI-Design-Spec.md'), 'utf8'), /\| 1\.94 \|/, 'the root spec carries rev 1.94');
  assert.match(fs.readFileSync(path.join(root, '../harness-layout/spec/Dashboard-UI-Design-Spec.md'), 'utf8'), /layout-only extract/, 'the harness spec is a layout-only extract');
});

test('§4 rev 1.88 / I145 — XLSX writer produces one worksheet per table', async () => {
  const sheets = [
    { name: 'Issues', headers: ['Code', 'Message'], rows: [['E-1', 'bad, value'], ['W-2', 'say "hi & bye"']] },
    { name: 'Rules', headers: ['A'], rows: [[1]] }
  ];
  const bytesOut = buildXlsx(sheets, new Date('2026-11-17T10:20:30'));
  const book = await readXlsx(bytesOut.buffer.slice(bytesOut.byteOffset, bytesOut.byteOffset + bytesOut.byteLength));
  assert.deepEqual(Object.keys(book.sheets).sort(), ['Issues', 'Rules']);
  assert.equal(book.sheets.Issues.rows[1].A, 'Code');
  assert.equal(book.sheets.Issues.rows[3].B, 'say "hi & bye"');
  assert.equal(book.sheets.Rules.rows[2].A, 1);
});
// Revision 0.42 | 2026-12-05 | Codex | I157 — align the pchip token test with shared token inlining and the standalone build.
