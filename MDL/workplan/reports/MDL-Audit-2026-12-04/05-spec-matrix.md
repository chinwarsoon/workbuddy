# MDL Project Audit — Phase E — UI-spec conformance matrix

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.25 |
| Phase | E — UI-spec conformance matrix |
| Tasks covered | T11.42.15, T11.42.16, T11.42.17 |
| Status | COMPLETE — with evidence gaps |
| Date | 2026-12-05 |
| Spec source | `Dashboard-UI-Design-Spec.md` revision 1.124, §8.2 assertions 1–56 |

## 1. Evidence tags

| Tag | Source |
|---|---|
| `F1 T1`–`F1 T8` | `04-harness-results/full-1.log`, tier sections. Full runs 2 and 3 have the same result, failure and skip signatures. |
| `SKIP-REG` | `04-harness-results/skip-advisory-register.md` |
| `CFG` | `04-harness-results/config-audit.md` |
| `SUITE` | `03-suite-results.md`, including classified R-nn failures |
| `BUILD` | `02-build-evidence.md` |
| `BASE` | `01-baseline.md` |
| `TR` | `MDL/test/test_render.mjs` |
| `HD` | `04-harness-results.md`, findings D-01 to D-03 |

Verdicts: `PASS`, `FAIL`, `PARTIAL`, `GAP` and `N/A`.

## 2. Conformance matrix

| # | Clause | Applicability | Evidence | Verdict |
|---:|---|---|---|---|
| 1 | Standalone assets, shell tokens, themes | Yes | `F1 T1` shell checks; `F1 T8` six themes; `BUILD` §4–5 | FAIL — D-01 |
| 2 | Text-action dimensions §7.1 A3 | Yes | `TR` focus-visible and `.icon-btn` checks; `F1 T4` control rendering | GAP — no direct A3 metric |
| 3 | Real buttons, no `role=button` on td/div | Yes | `F1 T1` action check; `TR` drill-cell button check | PASS |
| 4 | Control contrast including pressed states | Yes | `F1 T4` control checks; `F1 T8` six-theme contrast; `TR` token checks | PASS |
| 5 | Accessible name on every control | Yes | `F1 T4` labelled-control checks; `SUITE` R-06/R-07 | PARTIAL — test selector defect |
| 6 | `.tf-btn` only for row narrowing | Yes | `TR` I-114b structure; `CFG` filter trigger; `SUITE` R-02/R-03 | PARTIAL — stale test expectations |
| 7 | Floating multi-select and tri-state | Yes | `TR` master All, divider, excluded-stage state; `F1 T7` | PASS |
| 8 | Panel-local filter affects only own panel | Yes | `TR` severity chip and Detail table independence | PASS |
| 9 | No filter dimension offered twice | Yes | No direct check found | GAP |
| 10 | Bounded tables split header | Yes | `TR` `.tableScroll` checks; `F1 T4c` split-header checks | PASS |
| 11 | Split-header invariants | Yes | `F1 T4c` one container, width, gutter and column rule; `F1 T4b` I-163 | PASS |
| 12 | Header and body paired by position | Yes | `F1 T4c` position pairing; `F1 T5` shared data-col-id | PASS |
| 13 | Parse → derive → render | Yes | `SUITE` pipeline 104 pass; `BASE` §8; `TR` test hooks | PASS |
| 14 | Source-contract parsing not hard-coded | Yes | `TR` Overdue Type from Code sheet; title from worksheet | PASS |
| 15 | Standalone `file://` with no local imports | Yes | `BUILD` §4–5; `F1 T1`; `TR` loaded-file check | PASS |
| 16 | KPI card 72px / 210px / 3px strip | Yes | No dimension check found | GAP |
| 17 | Filter semantics including outside and Escape | Yes | `TR` empty, All and badge checks; `SUITE` R-02–R-05 | FAIL — test defects and partial coverage |
| 18 | Warning area outside scrolling body | Yes | `F1 T2` all five pages; `TR` warning-area checks | PASS |
| 19 | 14px panel gap and Breakdown grid | Partial | No direct gap check; Breakdown not present | GAP — Breakdown N/A |
| 20 | Search panel one row, picker re-applies query | Yes | `F1 T4f` one-row search; no re-apply test | PARTIAL |
| 21 | Full C1 S-curve attached-table contract | No | `SKIP-REG` no c1 config; `F1 T3/T4` C1 skips | N/A |
| 22 | Shared table hover crosshair | Yes | `F1 T5` five-page crosshair checks; `CFG` `tableCrosshair` | PASS |
| 23 | Chart-to-table two-way sync | No | Spec note excludes sync state; `CFG` hover gap D-02 | N/A — D-02 remains |
| 24 | Breakdown sidebar and three panels | No | `TR` five-page list; `BUILD` §5 page list | N/A |
| 25 | Breakdown panel gaps and tokens | No | No Breakdown panels exist | N/A |
| 26 | Universal bordered chart board | Partial | `TR` I-83 and Pie checks; no c1/c3 attached-table boards | PARTIAL |
| 27 | Settings layout one/two/three | Yes | `F1` assertion 27 checks; `CFG` settingsLayout; `TR` | PASS |
| 28 | KPI grid 6/3/2 and density control | Yes | No column-breakpoint check found | GAP |
| 29 | CSV control before image actions | Yes | `F1 T5` CSV-before-image; `TR` CSV checks | PARTIAL — not all tables verified |
| 30 | CSV all columns, UTF-8 BOM, ignores pagination | Yes | No CSV content test found | GAP |
| 31 | Top-menu Export XLSX | Yes | `TR` Export and workbook-table checks; `hasAttribute` not checked | PARTIAL |
| 32 | Filename `PROJECT_purpose_YYYY-MM-DD.ext` | Yes | `SUITE` R-01 | FAIL — stale test expectation |
| 33 | Tool-row filters left, actions right | Yes | `F1 T4` tool-row checks; `TR` tool-row checks | PASS |
| 34 | Subtitle `.pchip` count chips | Yes | `TR` Loaded/Fired and severity chips | PARTIAL |
| 35 | `.drill-cell` only when expandable | Yes | `TR` drill-cell and aria-expanded checks | PARTIAL — single-record view not tested |
| 36 | Validation two panels and chip rows | Yes | `TR` assertion 36 block | PASS |
| 37 | S-curve label and legend geometry | Yes | `TR` I-86/I-88 checks; `SUITE` R-08/R-09/R-10 | FAIL — stale test and fixture gap |
| 38 | S-curve gradient, path and tap hover | Partial | `TR` I-172 gradient and theme checks; `CFG` hover gap D-02 | PARTIAL — D-02 |
| 39 | Plot-table gap, borders and header rotation | Yes | `F1 T5` boardTable checks | PASS |
| 40 | Themed table headers | Yes | `TR` token checks; `F1 T5`; `TR` I-172 export checks | PASS |
| 41 | S-curve Y caption bold and CSV order | Partial | `F1 T5` CSV order; `TR` tick role; no bold caption check | PARTIAL |
| 42 | Chart column center equals table header center | Yes | `F1 T5` center check ≤2px | PASS |
| 43 | One welcome slot per file | Yes | `F1 T7`; `TR` welcome checks | PASS |
| 44 | Logo, Help, guide steps, task panel, year | Yes | `F1 T7`; `TR` welcome checks | PASS |
| 45 | Native Choose button, group and 1:1.618 | Yes | `F1 T7`; `TR` welcome checks | PASS |
| 46 | Fixed welcome screen and drag overlay | Yes | `F1 T7` | PASS |
| 47 | Open button rules and one primary control | Yes | `F1 T7`; `TR` Open button check | PASS |
| 48 | Failed file slot, alert and live region | Yes | `F1 T7`; `TR` welcome checks | PASS |
| 49 | Load phases, aria-busy, disabled buttons, reduced motion | Yes | `F1 T7`; `TR` phase checks | PASS |
| 50 | Classify by Dashboard Title, tokens only | Yes | `F1 T7`; `TR` classification check | PASS |
| 51 | `common-version` meta and no `common/` refs | Yes | `F1 T1/T7`; `TR`; `BUILD` §4 | PASS |
| 52 | Constant welcome card height | Yes | `F1 T7` height checks | PASS |
| 53 | 1–6 files, 4–6 two columns, dwell range | Yes | `F1 T7`; `TR` file-count check | PASS |
| 54 | Theme contrast and welcome theme picker | Yes | `F1 T8`; `TR` contrast checks | PASS — use full run, not isolated T8 |
| 55 | 13 typography roles and font scale | Yes | `F1 T1`; `CFG` typography; `TR` font checks | PASS |
| 56 | Computed element contrast ≥4.5 in six themes | Yes | `F1 T8`; `CFG` contrastUsage; `TR` | PASS — use full run, not isolated T8 |

## 3. Not applicable assertions

| # | Reason |
|---:|---|
| 21 | MDL has no `c1` configuration. Harness skips C1 checks. |
| 23 | Two-way chart-to-table sync state is out of scope for MDL. Geometry is covered by assertion 42. D-02 remains a hover coverage gap. |
| 24 | MDL has no Breakdown page. It has Overview, Progress, Overdue, Validation and Documents. |
| 25 | No Breakdown panels exist. |

Assertion 19 is partial. Its Breakdown clause is not applicable. The generic 14px gap clause still needs direct evidence.

## 4. Findings and evidence gaps

| ID | Finding | Status |
|---|---|---|
| E-01 | Assertion 1 says five themes. The delivered MDL and the current spec revision support six themes. The clause wording is stale. | `ALIGNED` — spec rev 1.126 re-audit passed 2026-12-09 |
| E-02 | Assertions 9, 16, 19, 28 and 30 have no direct evidence in the available sources. | `ALIGNED` — I-182 re-audit passed 2026-12-08 |
| E-03 | Assertions 2, 5, 6, 20, 29, 31, 34, 35, 38 and 41 have partial coverage only. | `ALIGNED` — I-182 re-audit passed 2026-12-08 |
| E-04 | Assertions 17, 32 and 37 fail because of stale tests or fixture gaps. This is linked to C-01. | `OPEN` — test remediation, linked to C-01 |

## 5. Unresolved evidence required before Phase H

- Direct A3 metric check for assertion 2.
- No-duplicate-filter-dimension check for assertion 9.
- KPI card dimension check for assertion 16.
- 14px stacked-panel gap check for assertion 19.
- KPI grid breakpoint and density check for assertion 28.
- CSV content, BOM and pagination-independence check for assertion 30.
- Query re-application check for assertion 20.
- Full table coverage for CSV-before-image order in assertion 29.
- `hasAttribute` export check for assertion 31.
- Single-record drill check for assertion 35.
- Tap-hover probe for assertion 38, required by D-02.
- Y-caption weight check for assertion 41.
- Two manual pipeline-harness checks from C-02.
- Real-workbook overdue order check for R-12.

## 6. Success criteria

| Criterion | Result |
|---|---|
| One row per assertion | PASS — 56 rows |
| Every applicable assertion has evidence or a named gap | PASS |
| Every non-applicable assertion has a clause-based reason | PASS |
| Every unresolved gap is listed | PASS |

Phase E is complete. Phase F may start after approval.

## 7. Evidence files

- `MDL/workplan/reports/MDL-Audit-2026-12-04/05-spec-matrix.md`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/04-harness-results.md`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/03-suite-results.md`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/02-build-evidence.md`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/01-baseline.md`

## Appendix A — rollback

No product file changed in Phase E. To remove the evidence, delete this report.
