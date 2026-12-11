# PPP Audit Phase E — UI specification matrix

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Classified all 56 frozen UI assertions and verified selected coverage gaps in Chromium. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-E-001 |
| Status | Complete. Conformance gaps and failures remain. |
| Approval | The owner authorized Phase E on 2026-12-11. |
| Records | TL068–TL071 and U092–U095 |

## Contents

[Scope and method](#scope-and-method) · [Assertion matrix](#assertion-matrix) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Scope and method

Trace the 56 numbered requirements in §8.2 of root specification rev 1.127 to the delivered PPP HTML, source and project decisions, and existing Phase B–D evidence. All 56 assertion rows match the layout extract. Both specifications, the HTML, and the workbook match their Phase A SHA-256 values. The extract supplies layout checks. Use the root clauses to determine applicability. [Root specification](../../../../Dashboard-UI-Design-Spec.md#82-required-conformance-assertions-normative) · [Layout extract](../../../../harness-layout/spec/Dashboard-UI-Design-Spec.md) · [Phase A inventory](01-baseline.md)

Review and supplemental testing ran on 2026-12-11 from 13:31:35 to 13:35:56 SGT. The local Playwright Chromium probe loaded the audited workbook using the welcome picker. It exercised the category controls, eight viewport widths, XLSX export, and a Reference-table CSV. Early probe attempts timed out on the top-menu Look-ahead and Validation CSV downloads. The final probe used the Reference table and recorded a valid filename and UTF-8 BOM. Retest the two top-menu commands in Phase F. [Probe source](phase-e-evidence/conformance-probe.mjs) · [Browser results](phase-e-evidence/conformance-probe.json)

## Assertion matrix

Pass means the evidence supports the applicable requirement. Fail means the delivered behavior contradicts at least one required clause. Partial means a check still needs evidence. N/A applies to an absent optional control or a feature specific to a different dashboard or chart form. No new exceptions were approved. Row 51 uses the documented PPP common-set pin. Row 47 uses the documented D27 automatic mode. [PPP developer workplan](../../../PPP-Dashboard-Workplan.md)

**Totals.** 14 pass, 6 fail, 28 partial, and 8 not applicable.

| ID | Governing clause | PPP result | Evidence | Observation or next check |
|---:|---|---|---|---|
| 1 | §1, §3.1, §6 | Pass | [H1](phase-d-evidence/tier-1.log) · [H2](phase-d-evidence/tier-2.log) · [H8](phase-d-evidence/tier-8.log) | Local assets, shell tokens and six themes pass the delivery and layout checks. |
| 2 | §7.1 A3 | Partial | [H4](phase-d-evidence/tier-4.log) · [C-build](phase-c-evidence/ppp-build-retry.log) | Visible text controls and CSV action classes pass. Verify A3 dimensions and behavior for all action states in Phase F. |
| 3 | §7.1 | Pass | [H1](phase-d-evidence/tier-1.log) · [HTML](../../../Procurement-Dashboard.html) | Static markup check finds no div or td action with role button. Tested action controls use native buttons. |
| 4 | §7.1 | Partial | [H4](phase-d-evidence/tier-4.log) · [H8](phase-d-evidence/tier-8.log) | Sampled controls pass the harness 3:1 floor. Verify 4.5:1 for normal text and effective backgrounds in pressed states. |
| 5 | §7.1 | Partial | [H4](phase-d-evidence/tier-4.log) · [H7](phase-d-evidence/tier-7.log) | Sampled visible controls have labels. Check accessible names for remaining dynamic controls, including icon actions and open menus. |
| 6 | §7.1 B1 / B7 | Partial | [C-build](phase-c-evidence/ppp-build-retry.log) · [H4](phase-d-evidence/tier-4.log) | PPP category filtering uses the row filter trigger. Inventory column visibility controls and check their trigger classes in Phase F. |
| 7 | §7.1 B | Partial | [C-build](phase-c-evidence/ppp-build-retry.log) · [E-probe](phase-e-evidence/conformance-probe.json) | Master, note, divider, list and footer order pass. Check master synchronization and locked-item states where supported. |
| 8 | §7.2.7 pt 6, §7.1 B6 | Partial | [C-panels](phase-c-evidence/ppp-panels.log) | Panel calculations and selected CSV scopes pass. Compare unaffected panels and a downloaded filtered CSV for each panel-local dimension. |
| 9 | §7.2.7 pt 5 | Partial | [Source](../../../src) | The global category filter and local controls are implemented separately. Compare all offered dimensions in the live menus to rule out overlap. |
| 10 | §7.2.15 | Pass | [C-panels](phase-c-evidence/ppp-panels.log) · [H4](phase-d-evidence/tier-4.log) | Five PPP data tables pass split-header checks. The body and header use separate fragments. |
| 11 | §7.2.15 | Partial | [H4](phase-d-evidence/tier-4.log) · [Source](../../../src) | Measured fit and lock-step passed for sampled tables. Trace all wrappers and test fit after resizing, including a body with a scroll range. |
| 12 | §7.2.15 | Partial | [H4](phase-d-evidence/tier-4.log) · [H5](phase-d-evidence/tier-5.log) | Tier 4 pairs the sampled header by position. Tier 5 verifies shared logical IDs for crosshair. Verify all split geometries after resize and horizontal scroll where available. |
| 13 | §3.8, §3.8.5 | Pass | [C-pipeline](phase-c-evidence/ppp-pipeline-harness.log) | PPP pipeline harness passed 18 checks. Reader, pipeline and derive/render stages have separate entry points and tests. |
| 14 | §3.8.3 | Pass | [C-pipeline](phase-c-evidence/ppp-pipeline-harness.log) · [Source](../../../src) | Workbook pipeline and edge suites exercise Code sheet contract parsing. The field map and allowed values flow from the workbook. |
| 15 | §3.9 | Pass | [B](02-build-and-offline.md) · [C-build](phase-c-evidence/ppp-build-retry.log) | Static asset checks and Chromium file load pass. Phase B records successful offline workbook load and zero HTTP requests. |
| 16 | §5 | Fail | [E-probe](phase-e-evidence/conformance-probe.json) · [C-build](phase-c-evidence/ppp-build-retry.log) | The suite verifies 72 px height and two lines. Live widths below 210 px fail the minimum width. |
| 17 | §7.1 | Fail | [E-probe](phase-e-evidence/conformance-probe.json) · [Source](../../../src) | Clearing all categories leaves 129 packages on screen with zero boxes checked. Escape did not close the panel. The renderer also labels blank categories Unassigned. I-57 records the historical empty-selection behavior. |
| 18 | §3.5 | Partial | [C-build](phase-c-evidence/ppp-build-retry.log) · [H2](phase-d-evidence/tier-2.log) | Warning position and vertical scroll behavior pass the sampled views. Verify full content width and no sidebar overlap in responsive states. |
| 19 | §4.7 | Pass | [C-build](phase-c-evidence/ppp-build-retry.log) | All views with stacked panels measured 14 px. Hidden sections use the page visibility rules. The Sub Breakdown grid clause does not apply. |
| 20 | §7.1 B5 / A5 | Pass | [C-build](phase-c-evidence/ppp-build-retry.log) | The one-row attached picker, input and submit pass. The selected column reapplies the current query. |
| 21 | §4.2, §4.6 | N/A | [H3](phase-d-evidence/tier-3.log) · [PPP plan](../../../PPP-Dashboard-Workplan.md) | PPP uses a chart-only PO curve. The attached-table structure does not apply. Applicable period, axis and chart-only requirements enter rows 26, 37 and 41. |
| 22 | §6, §7.2.16 | Partial | [H5](phase-d-evidence/tier-5.log) · [D-probe](phase-d-evidence/browser-probe-settled.json) | Shared logical column IDs, tint and transient-state cleanup passed. Row-header and pinned-cell samples were unavailable on some pages. Review visible stripe behavior and remaining states in Phase F. |
| 23 | §4.2, §4.6, §7.2.16 | N/A | [H3](phase-d-evidence/tier-3.log) · [PPP plan](../../../PPP-Dashboard-Workplan.md) | PPP has no native attached table that shares the chart X positions. The chart-only crosshair still applies under the chart clauses. |
| 24 | §3.2, §4.1, §4.2 | N/A | [PPP plan](../../../PPP-Dashboard-Workplan.md) · [C-build](phase-c-evidence/ppp-build-retry.log) | The Sub Breakdown workflow does not apply to PPP. The build suite verifies PPP's five-page navigation. |
| 25 | §0, §4.2, §6 | N/A | [PPP plan](../../../PPP-Dashboard-Workplan.md) · [C-build](phase-c-evidence/ppp-build-retry.log) | The three Sub Breakdown panel composition does not apply to PPP. |
| 26 | §4.1, §4.2, §7.2 | Partial | [H3](phase-d-evidence/tier-3.log) · [H4](phase-d-evidence/tier-4.log) | The chart-only PO board and plot each have one border. Check other chart views and every table perimeter for the required geometry. |
| 27 | §3.1, §3.3 | N/A | [H8](phase-d-evidence/tier-8.log) · [PPP adapter](../../../../harness-layout/checks/ppp.mjs) | The control is optional. The adapter records offered false and tests the absence of a panel-column switch. |
| 28 | §3.1, §5 | Fail | [E-probe](phase-e-evidence/conformance-probe.json) · [HTML](../../../Procurement-Dashboard.html) | At 1101 px PPP shows six columns with 136.83 px cards. At 1440 px cards are 193.33 px. PPP still uses six columns at 1559 px, where the specification requires three. |
| 29 | §4 | Partial | [C-build](phase-c-evidence/ppp-build-retry.log) · [C-panels](phase-c-evidence/ppp-panels.log) | The populated tables have panel CSV actions. Verify action order and suppressed controls in every empty table state. |
| 30 | §4 | Partial | [C-panels](phase-c-evidence/ppp-panels.log) · [E-probe](phase-e-evidence/conformance-probe.json) · [Source](../../../src) | The downloaded Benchmark CSV has a UTF-8 BOM. Test arrays cover several other tables. Verify every download, including all columns and pagination independence. |
| 31 | §4 | Fail | [E-probe](phase-e-evidence/conformance-probe.json) · [H3](phase-d-evidence/tier-3.log) · [Source](../../../src) | The download contains 102 worksheets, including repeated Overdue sheets from nested detail tables. The exporter reads rendered DOM rows. Full filtered row coverage across pagination remains unverified. |
| 32 | §4 | Fail | [E-probe](phase-e-evidence/conformance-probe.json) · [C-panels](phase-c-evidence/ppp-panels.log) | The Benchmark CSV name follows the convention. The workbook downloads as TWRP C3B2 - all tables.xlsx, which lacks the required purpose slug and local date. |
| 33 | §4 | Partial | [C-panels](phase-c-evidence/ppp-panels.log) · [H4](phase-d-evidence/tier-4.log) | The benchmark action group passes. Check left filters and right actions for all table tool rows, including filtered and empty states. |
| 34 | §4 | Partial | [C-panels](phase-c-evidence/ppp-panels.log) | Validation and benchmark chips have representative checks. Verify every rendered subtitle count and its source dataset. |
| 35 | §4.4 | Partial | [C-panels](phase-c-evidence/ppp-panels.log) · [Source](../../../src) | Expandable Overdue rows are present. Exercise views with no expandable row and single-record views for conditional detail columns. |
| 36 | §4.5 | Partial | [C-build](phase-c-evidence/ppp-build-retry.log) · [C-panels](phase-c-evidence/ppp-panels.log) | The Data Quality route has separate Rules and Issues panels. Validate the complete chip sets, tool rows and count semantics for both panels. |
| 37 | §4.2 | Partial | [H3](phase-d-evidence/tier-3.log) | Handle attributes, guide behavior and print period text have evidence. Measure legend insets, wrapped rows, and label collision at narrow widths. |
| 38 | §4.2, §4.6 | N/A | [H3](phase-d-evidence/tier-3.log) · [PPP plan](../../../PPP-Dashboard-Workplan.md) | The assertion targets attached S-curves. The chart-only area fill and export cleanup have separate PPP tests in Tier 3. |
| 39 | §4.2 | N/A | [H3](phase-d-evidence/tier-3.log) · [PPP plan](../../../PPP-Dashboard-Workplan.md) | No attached PO table provides the plot-to-table gap or month header band. |
| 40 | §4.2 | Partial | [H4](phase-d-evidence/tier-4.log) | Live header geometry has evidence. Check shared header tokens, font and color on each applicable table type and output. |
| 41 | §4.2, §4 | Partial | [H3](phase-d-evidence/tier-3.log) · [C-build](phase-c-evidence/ppp-build-retry.log) | Nice-number Y ticks and representative table CSV controls pass. Measure caption orientation, vertical position, tick weight and token colors. Check all controls as in row 29. |
| 42 | §4.2 | N/A | [H3](phase-d-evidence/tier-3.log) · [PPP plan](../../../PPP-Dashboard-Workplan.md) | PPP has no X-aligned attached chart table. |
| 43 | §3.7.2, §3.7.3 | Pass | [H7](phase-d-evidence/tier-7.log) · [HTML](../../../Procurement-Dashboard.html) | One configured welcome slot renders. Tier 7 verifies file-slot count and no hardcoded project text in the rendered welcome. |
| 44 | §3.7.3 | Pass | [H7](phase-d-evidence/tier-7.log) | Top-bar Help, logo, description, check list, current step, one instruction, and footer pass the delivered welcome checks. |
| 45 | §3.7.1, §3.7.4 | Partial | [H7](phase-d-evidence/tier-7.log) | Named drop group, picker border, column ratio and overflow pass. Confirm the drop zone and loading stage share the same fixed row in all states. |
| 46 | §3.7.1, §3.7.4 | Partial | [H7](phase-d-evidence/tier-7.log) | Fixed scroll container, no page scroll and full-page drag overlay pass. Confirm a workbook dropped outside the picker is accepted. |
| 47 | §3.7.6 | Pass | [H7](phase-d-evidence/tier-7.log) · [B](02-build-and-offline.md) | One-file automatic opening and primary picker behavior pass. Confirmation mode does not apply to the approved PPP D27 configuration. |
| 48 | §3.7.4, §3.7.5 | Partial | [H7](phase-d-evidence/tier-7.log) · [C-shared](phase-c-evidence/common-welcome.log) | The alert and slot live region pass. Extra-file pick is skipped. Current shared module unit tests cover some rejected-file states. Verify the pinned delivery with invalid and extra files. |
| 49 | §3.7.7 | Fail | [H7](phase-d-evidence/tier-7.log) · [D-probe](phase-d-evidence/browser-probe-settled.json) | Loading phases, reduced motion and ready focus pass. Help remains enabled during loading. This confirms I-156 and the Tier 7 selector exclusion in I011. |
| 50 | §3.7.5, §3.7.9 | Partial | [H7](phase-d-evidence/tier-7.log) · [Source](../../../src) | The harness checks tokenized welcome CSS and the test-hook path. Verify picker and drop accept a correct Dashboard Title under a changed filename and reject a wrong title. |
| 51 | §3.9 | Pass | [H1](phase-d-evidence/tier-1.log) · [B](02-build-and-offline.md) · [PPP plan](../../../PPP-Dashboard-Workplan.md) | The documented common 1.5.5 pin agrees with the embedded version. The path checks pass. The harness lacks that pin in its adapter and compares to 1.6.0. |
| 52 | §3.7.1, §3.7.4 | Pass | [H7](phase-d-evidence/tier-7.log) | The desktop welcome card height stays constant through load and hold. The slot row count is covered by the configured one-slot check. |
| 53 | §3.7.2 | Pass | [H7](phase-d-evidence/tier-7.log) · [HTML](../../../Procurement-Dashboard.html) | The delivered PPP configuration has one titled slot, a check list within range, and valid hold values. The two-column rule applies only to 4–6 files. |
| 54 | §18.4, §6 | Partial | [H8](phase-d-evidence/tier-8.log) · [H7](phase-d-evidence/tier-7.log) | The tested token pairs pass across six themes and the welcome theme picker is present. Verify picker-to-dashboard theme persistence and any unmeasured states on the pinned delivery. |
| 55 | §6, §10a, §10b, §3.1 | Partial | [H1](phase-d-evidence/tier-1.log) · [H2](phase-d-evidence/tier-2.log) · [H7](phase-d-evidence/tier-7.log) | PPP-specific static, chart and computed role checks pass. Verify numeric cell tabular figures, narrow-chart tick treatment and complete role/background pairings. The MDL-only font-scale action is outside PPP scope. |
| 56 | §6, §18.4 | Partial | [H8](phase-d-evidence/tier-8.log) · [D-probe](phase-d-evidence/browser-probe-settled.json) · [PPP adapter](../../../../harness-layout/checks/ppp.mjs) | The sampled visible export toast passes in all themes at rest. The harness samples an empty toast and omits title subtitle, status bar, welcome text, and explicit SVG text from its selector list. Verify visible states and missing target families. |

## Acceptance and follow-up

- [x] Map each assertion to the frozen clause and PPP evidence.
- [x] Record applicability, the documented pin, and the limits of harness checks.
- [x] Preserve the six failing assertions and refer unresolved coverage to Phase F.

Six assertions fail across four workflows. KPI sizing affects assertions 16 and 28. Category selection affects 17. Workbook scope and filename affect 31 and 32. I-156 remains open for assertion 49. Carry these findings and partial rows into the Phase F evidence plan and Phase H verdict. [PPP issue log](../../../log/issue_log.md) · [Audit workplan](../../PPP-Project-Audit-Workplan.md)

Phase E completes the assertion mapping. Phase F awaits approval.
