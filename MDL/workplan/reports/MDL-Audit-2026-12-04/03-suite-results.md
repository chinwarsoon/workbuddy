# MDL Project Audit — Phase C — Automated project and shared suites

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.4 |
| Phase | C — Automated project and shared suites |
| Tasks covered | T11.42.7, T11.42.8, T11.42.9, T11.42.10 |
| Status | COMPLETE — every failure has one class |
| Date | 2026-12-05 |

## 1. Scope of this report

This report records the current results of every required Phase C command. It also classifies every failure. No failure is accepted only because an older log calls it pre-existing.

The raw stdout and stderr are in the log files listed in §8. PowerShell captured the logs as UTF-16LE. They were converted to UTF-8 for stable audit evidence.

## 2. Environment and frozen inputs

| Item | Value |
|---|---|
| Node.js | v20.18.0 |
| npm | 10.8.2 |
| Playwright package | 1.64.1 |
| Master Document List workbook | 1,788,033 bytes; SHA-256 `25A142D49DD23877AB18D3635ABEB07F713B8B5A61EF2A9DBC7B9EE6106D1FFB` |
| Document Submittal Log workbook | 204,995 bytes; SHA-256 `934C08530BD1C58374BB8DA59087ED2B395A2FA0786C49E258DC18083B62EF76` |
| Delivered HTML | 457,517 bytes; SHA-256 `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |

The workbook hashes equal the Phase A hashes. The workbook did not change during Phase C.

## 3. Suite results

| Command | Log | Exit | Result |
|---|---|---:|---|
| `node harness-pipeline/harness.mjs --subproject mdl` | `harness_pipeline.log` | 0 | 18 pass, 0 fail, 2 manual |
| `node MDL/test/test_pipeline.mjs` | `test_pipeline.log` | 1 | 104 pass, 7 fail |
| `node MDL/test/test_grid.mjs` | `test_grid.log` | 1 | 44 pass, 1 fail |
| `node MDL/test/test_shell.mjs` | `test_shell.log` | 0 | 137 pass, 0 fail |
| `node MDL/test/test_render.mjs` | `test_render.log` | 1 | 225 pass, 12 fail of 237 checks |
| `node common/test/tokens.test.mjs` | `test_tokens.log` | 0 | 179 pass, 0 fail |
| `node common/test/welcome.test.mjs` | `test_welcome.log` | 0 | 79 pass, 0 fail |

Exit codes are also in `phase-c-exit-codes.txt`.

## 4. Linked earlier run

The current failure sets were compared with the fix-batch evidence at:

`MDL/workplan/reports/MDL-I119-I120-I172-2026-12-04/`

| Suite | Current failures | Earlier failures | Added | Removed |
|---|---:|---:|---:|---:|
| Pipeline | 7 | 7 | 0 | 0 |
| Grid | 1 | 1 | 0 | 0 |
| Render | 12 | 12 | 0 | 0 |

Every current failure name matches the earlier run exactly. `MDL/log/test_log.md` record `TL052` also records the same counts.

## 5. Failure classification

Class names:

| Class | Meaning |
|---|---|
| `EXPECTED_VALUE_DRIFT` | Test expects an older workbook count. The current frozen workbook differs. |
| `TEST_FIXTURE_GAP` | Test data does not contain the condition that the assertion needs. |
| `CROSS_DASHBOARD_DRIFT` | MDL and PPP declared geometry differ. |
| `STALE_UI_EXPECTATION` | Test expects superseded text, order, badge or file-name wording. |
| `TEST_SELECTOR_DEFECT` | Test clicks a nested decorative element and does not open the modal under test. |
| `CHART_FIXTURE_GAP` | Synthetic chart fixture has no month data, so chart marks are absent. |
| `TEST_FIXTURE_ORDER` | Synthetic overdue rows are not in the order that the assertion assumes. |

| ID | Suite | Failure | Class | Cause and evidence |
|---|---|---|---|---|
| P-01 | Pipeline | 28 error codes present got 35 | `EXPECTED_VALUE_DRIFT` | Current frozen workbook has 35 Code error rules. The test expects 28. Current log and earlier run match. |
| P-02 | Pipeline | severity distribution 7 Error / 20 Warning / 1 Info got 9 Error / 25 Warning / 1 Info | `EXPECTED_VALUE_DRIFT` | Same Code-block count drift as P-01. |
| P-03 | Pipeline | discipline-code lookup = 20 got 27 | `EXPECTED_VALUE_DRIFT` | Current Code lookup has 27 discipline codes. The test expects 20. |
| P-04 | Pipeline | 10 discipline tabs available | `EXPECTED_VALUE_DRIFT` | Current workbook has 11 discipline tabs. The test expects 10. |
| P-05 | Pipeline | 10 disciplines with no list yet got 9 | `EXPECTED_VALUE_DRIFT` | Tab and lookup counts changed. The test expects 10. |
| P-06 | Pipeline | default filter active count 5058 vs 5127 | `EXPECTED_VALUE_DRIFT` | Current frozen workbook active count is 5,058. The test expects 5,127. |
| P-07 | Pipeline | ticking excluded stages has no effect, dataset has no excluded-stage records | `TEST_FIXTURE_GAP` | The fixture has no Deleted, Void or Superseded records. The count part repeats P-06. |
| G-01 | Grid | I-71 both dashboards declare the same A3 geometry | `CROSS_DASHBOARD_DRIFT` | MDL and PPP A3 geometry still differ. The failure is unchanged from the earlier run. |
| R-01 | Render | download name uses PROJECT_purpose_date | `STALE_UI_EXPECTATION` | Test asserts an older filename pattern. Current export naming differs. |
| R-02 | Render | trigger badge shows All by default | `STALE_UI_EXPECTATION` | Test expects literal `All Discipline` and `All Stage`. Current badges use a different selection summary. |
| R-03 | Render | badge shows None selected after Clear | `STALE_UI_EXPECTATION` | Test still drives a Clear button. The current filter design uses a master All checkbox and asserts that no Clear button exists. |
| R-04 | Render | ticking an excluded stage adds its documents, base=5127 ticked=5127 | `TEST_FIXTURE_GAP` | The synthetic fixture has no excluded-stage documents. |
| R-05 | Render | Stage badge switches to N of M selected once an excluded stage is ticked | `TEST_FIXTURE_GAP` | Same excluded-stage fixture gap as R-04. |
| R-06 | Render | help modal labelled by title | `TEST_SELECTOR_DEFECT` | Test clicks `.help` span. Current product markup has `role="dialog"` and `aria-labelledby="helpTitle"`. The trigger is the button that contains the span. |
| R-07 | Render | help close has aria-label | `TEST_SELECTOR_DEFECT` | Same selector defect as R-06. Current product close button has `aria-label="Close help"`. |
| R-08 | Render | curve note follows PPP wording | `STALE_UI_EXPECTATION` | Test expects superseded explanatory caption wording. Current S-curve uses tokenized in-chart markers. |
| R-09 | Render | every month is labelled on the x axis, months=0 labels=0 | `CHART_FIXTURE_GAP` | Synthetic chart fixture has no month range. No x-axis labels can be drawn. |
| R-10 | Render | 5 y gridlines, n=0 | `CHART_FIXTURE_GAP` | Same chart fixture gap as R-09. |
| R-11 | Render | cluster order period window → Bars → PNG → Copy | `STALE_UI_EXPECTATION` | Current cluster is Bars → CSV → PNG → Copy. The test expects the older order. |
| R-12 | Render | Overdue rows are genuinely in descending delay order | `TEST_FIXTURE_ORDER` | Synthetic overdue rows are not ordered as the assertion assumes. Real workbook order must be checked in Phase F. |

## 6. Manual pipeline-harness items

The pipeline harness reported 2 manual checks. They are not failures. They remain evidence gaps for Phase D or Phase F.

## 7. Phase C findings

| ID | Finding | Status |
|---|---|---|
| C-01 | Test expectations and fixtures do not match the current frozen workbook and current product design. This reduces regression confidence. | `OPEN` — audit-process finding |
| C-02 | Two pipeline-harness checks need manual evidence. | `OPEN` — evidence gap, not a product defect |

No new product defect is established by Phase C. R-12 needs a real-workbook check in Phase F before it can be closed.

Current status: C-01 is `ALIGNED` by MDL I-180. See `MDL/workplan/reports/MDL-I180-2026-12-08/re-audit.md` and `traceability.csv`.

## 8. Success criteria

| Criterion | Result |
|---|---|
| Every failure has one classification | PASS — 20 of 20 |
| No failure is called pre-existing without a linked older run and current evidence | PASS — §4 and §5 |
| A failure without a class blocks Phase H | PASS — no unclassified failure |

Phase C is complete. Phase D may start after approval.

## 9. Evidence files

- `MDL/workplan/reports/MDL-Audit-2026-12-04/harness_pipeline.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/test_pipeline.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/test_grid.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/test_shell.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/test_render.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/test_tokens.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/test_welcome.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/phase-c-exit-codes.txt`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/03-suite-results.md`

## 10. Commands used

```text
node harness-pipeline/harness.mjs --subproject mdl
node MDL/test/test_pipeline.mjs
node MDL/test/test_grid.mjs
node MDL/test/test_shell.mjs
node MDL/test/test_render.mjs
node common/test/tokens.test.mjs
node common/test/welcome.test.mjs
```

## Appendix A — rollback

No product file changed in Phase C. No rollback is needed for the product. To remove the evidence, delete the Phase C logs and this report.
