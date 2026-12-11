# PPP audit fix batch 1 — Exports and category selection

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded the fixes and retests for H-01, H-02, and H-03. |

| Record | Value |
|---|---|
| ID | PPP-AUDIT-BATCH-1 |
| Status | Complete. I-157 through I-159 verified. |
| Approval | The owner approved the three findings on 2026-12-11. |
| Delivery | File revision 1.59.1, application version 1.59, common set 1.5.5 |
| Trace | B1.1–B1.3, TL079–TL082, U109–U118 |

## Contents

[Baseline and changes](#baseline-and-changes) · [Retest results](#retest-results) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Baseline and changes

The code review began at 15:25 SGT. The current source and delivery still contained the audited defects. Menu CSV actions called handlers scoped inside `boot()`. The XLSX exporter collected nested DOM tables and serialized only rendered rows. The category filter mapped an empty set to the complete package list.

| Task | Finding and issue | Implemented behavior |
|---|---|---|
| B1.1 | H-01, I-157 | The Export menu and panel controls share the Look-ahead and Validation CSV handlers. Validation applies the current rule selection to the full data. |
| B1.2 | H-02, I-158 | XLSX uses the existing row builders for the five known table views. It includes full current rows and all logical columns. It omits empty and collapsed tables and excludes nested drill-down and tooltip markup. |
| B1.3 | H-03, I-159 | A cleared category filter selects zero packages. Global category and search selection scope package-level validation data. Workbook-level notices and the independent Benchmark remain available. Escape closes the category panel and restores focus. |

Two isolated builds with the verified common `1.5.5` inputs produced SHA-256 `fca81ebd7ed1cc6de5e2bffc4edb170be5e5937c11c4fdf225c969f194491294`. The final delivery differs from the browser-tested build only by the revision comment. To roll back an approved reversal, revert the scoped source edits and restore the original HTML from the Phase B reproduction copy. [Build hashes](batch-1-evidence/build-hashes.json) · [Build output](batch-1-evidence/build-2.log) · [Phase B](02-build-and-offline.md)

## Retest results

| Check | Result | Evidence |
|---|---|---|
| PPP Node suites | Units 37, pipeline 71, edges 22, panels 116. Zero failures. | [Units](batch-1-evidence/ppp-units.log) · [Pipeline](batch-1-evidence/ppp-pipeline.log) · [Edges](batch-1-evidence/ppp-edges.log) · [Panels](batch-1-evidence/ppp-panels.log) |
| PPP build and Chromium | 73 passed. Both menu CSVs matched panel bytes. XLSX had five table sheets, complete Overdue data and six Validation columns after hiding columns. Empty selection and Escape passed. | [Browser suite](batch-1-evidence/ppp-build.log) |
| PPP pipeline harness and layout Tier 3 | Pipeline 18 passed. Layout 39 passed, zero failed and five configured skips, matching the prior Tier 3 run. | [Pipeline harness](batch-1-evidence/ppp-pipeline-harness.log) · [Layout Tier 3](batch-1-evidence/layout-tier-3.log) |
| Paginated XLSX | Page 2 displayed 200 of 469 validation issues. The workbook contained all 469 rows and six columns. Collapsing the Issues panel removed its sheet. | [Fixture source](batch-1-evidence/pagination-fixture.py) · [Browser check](batch-1-evidence/pagination-check.mjs) · [Results](batch-1-evidence/pagination-results.json) |

## Acceptance and follow-up

TL079–TL082 verify the three approved findings. H-08 remains proposed for the workbook filename. H-04 remains a High readiness blocker. The Phase H verdict records the original delivery and remains the audit baseline. [Finding register](../../PPP-Project-Audit-Workplan.md#finding-to-issue-register)
