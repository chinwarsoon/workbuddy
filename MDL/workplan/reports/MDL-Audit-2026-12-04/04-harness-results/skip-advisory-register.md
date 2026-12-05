# Phase D — skip and advisory register

| Item | Value |
|---|---|
| Source | `full-1.log`; `full-2.log` and `full-3.log` have the same result, failure and skip signatures |
| Unique skip lines | 35 |
| Total skip events | 41 |
| Advisory lines | 5 |
| Harness advisory warnings | 2 |

## Skip classes

| Class | Meaning |
|---|---|
| `NOT_APPLICABLE` | Assertion does not apply to the MDL configuration. |
| `STATE_DEPENDENT` | Check runs only when the named page is active. The same check passes on the active page. |
| `THRESHOLD` | Windowing check needs more than 500 body rows. |
| `DOM_SHAPE` | Current DOM does not contain the target element for that check. |
| `MEASUREMENT_LIMIT` | `table-layout:fixed` redistributes column widths, so the style-width restore proof is not meaningful. |
| `FIXTURE_GAP` | Current test data or product does not contain the element that the check needs. |

## Skip register

| Count | Exact skip | Class | Reason |
|---:|---|---|---|
| 1 | SKIP C1 planned series (no S-curve series in this dashboard) | `NOT_APPLICABLE` | MDL has no `c1` config. Tier 5 `C1` checks are out of scope for MDL. |
| 1 | SKIP C3 All-months Total Plan (no as-of month or no C3 view) | `NOT_APPLICABLE` | MDL has no `c3` config and no C3 view. |
| 2 | SKIP Documents: pagination (page not active) | `STATE_DEPENDENT` | Pagination check requires the Documents page to be active. Tier 4 passes it when the page is active. |
| 1 | SKIP Documents: row-head check (no th[scope="row"] in the active row) | `DOM_SHAPE` | The active Documents row has no row header cell. |
| 2 | SKIP Documents: tool-row placement (page not active) | `STATE_DEPENDENT` | Tool-row check requires the Documents page to be active. |
| 6 | SKIP I-89 sample table#0–#5 [ds-table]: windowing (below the 500-row threshold — whole body rendered) | `THRESHOLD` | All six archived sample tables are below the windowing threshold. |
| 1 | SKIP I-90 live table#0 [matrix ds-table vheadtab]: cell truncation (no body cell — header fragment) | `DOM_SHAPE` | This table is the header half of a split pair. |
| 1 | SKIP I-90 live table#0 [matrix ds-table vheadtab]: row heights (no rendered tbody rows) | `DOM_SHAPE` | This table is the header half of a split pair. |
| 1 | SKIP I-90 live table#0 [matrix ds-table vheadtab]: windowing (below the 500-row threshold — whole body rendered) | `THRESHOLD` | Header fragment has no body rows. |
| 1 | SKIP I-90 live table#1 [matrix ds-table]: header height (body half of a split pair) | `DOM_SHAPE` | This table is the body half of a split pair. |
| 1 | SKIP I-90 live table#1 [matrix ds-table]: windowing (below the 500-row threshold — whole body rendered) | `THRESHOLD` | Table is below the windowing threshold. |
| 1 | SKIP I-95: chooser for subdoc (button not found) | `FIXTURE_GAP` | Current MDL has no subdocument chooser button. Assertion does not apply. |
| 4 | SKIP I-95: width restore measurement for detail, issue, overdue and validation_rules | `MEASUREMENT_LIMIT` | `table-layout:fixed` redistributes widths. Rendered widths stay equal before and after the probe. |
| 1 | SKIP I-96: windowing (no windowed table on this view) | `THRESHOLD` | Current view has no table above 500 rows. |
| 2 | SKIP Overdue: pagination (page not active) | `STATE_DEPENDENT` | Pagination check requires the Overdue page to be active. |
| 1 | SKIP Overdue: pinned-cell tint check (no visible pinned data cell) | `DOM_SHAPE` | Overdue design does not pin identity columns. Config `pinnedGridKeys` excludes it. |
| 1 | SKIP Overdue: row-head check (no th[scope="row"] in the active row) | `DOM_SHAPE` | The active Overdue row has no row header cell. |
| 2 | SKIP Overdue: tool-row placement (page not active) | `STATE_DEPENDENT` | Tool-row check requires the Overdue page to be active. |
| 1 | SKIP Overview: pinned-cell tint check (no visible pinned data cell) | `DOM_SHAPE` | Overview design does not pin identity columns. |
| 1 | SKIP Overview: row-head check (no th[scope="row"] in the active row) | `DOM_SHAPE` | The active Overview row has no row header cell. |
| 1 | SKIP Progress: pinned-cell tint check (no visible pinned data cell) | `DOM_SHAPE` | Progress design does not pin identity columns. |
| 1 | SKIP Tier 5 C1 chart (no c1 config) | `NOT_APPLICABLE` | MDL has no `c1` config. |
| 1 | SKIP Tier 5 C3 chart (no c3 config) | `NOT_APPLICABLE` | MDL has no `c3` config. |
| 2 | SKIP Validation: pagination (page not active) | `STATE_DEPENDENT` | Pagination check requires the Validation page to be active. |
| 1 | SKIP Validation: row-head check (no th[scope="row"] in the active row) | `DOM_SHAPE` | The active Validation row has no row header cell. |
| 2 | SKIP Validation: tool-row placement (page not active) | `STATE_DEPENDENT` | Tool-row check requires the Validation page to be active. |
| 1 | SKIP sticky headers: scroll proof (no scrollable table scroller) | `DOM_SHAPE` | The current view has no scrollable table scroller. |

## Advisory register

| Advisory line | Class | Reason |
|---|---|---|
| INFO: spec = `C:\Users\qinghua.song\DSAI\workbuddy\Dashboard-UI-Design-Spec.md` (source: repository root copy) | Context | The harness reports the selected spec source. Phase A proved that both copies are byte-identical. |
| INFO: shell visible = true (workbook loaded) | Context | Confirms the browser has loaded the workbook before browser checks. |
| INFO: I-89 sample — 6 visible table(s) — advisory only (archived review artefact) | `FIXTURE_GAP` | The sample is an archived review artefact. It is not live MDL evidence. |
| INFO: I-90 live (default) — 2 visible table(s) of 11 in DOM | Context | Reports live versus hidden table count. No failure is inferred. |
| INFO: 2 panel title(s) via `.panel-head h2`, 1 table(s) with a header | Context | Reports selector coverage for the active view. |

The harness reports 2 advisory warnings. The I-89 and I-90 lines are the advisory warnings. The other three lines are context INFO.
