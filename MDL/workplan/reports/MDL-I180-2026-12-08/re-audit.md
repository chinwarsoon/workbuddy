# Batch 3 re-audit — I-180

| Item | Value |
|---|---|
| Date | 2026-12-08 |
| Findings | C-01, C-02, E-04 |
| Issue | MDL I-180 |
| Status | PASS — re-audit complete |

## 1. Scope

Batch 3 approval covers C-01, C-02 and E-04. D-02 and D-03 were later closed by harness I008 and I009. This re-audit changed test files only. No product source, generated HTML, or `harness-layout` code changed in this re-audit.

## 2. Repairs

- `test_pipeline.mjs` now expects the frozen workbook values: 35 error codes, 9 Error / 25 Warning / 1 Info, 27 discipline codes, 11 tabs, 9 disciplines with no list and 5058 active rows.
- `test_render.mjs` adds one excluded-stage row and one dated active row. Badge, export-name, help-modal, chart-note, month-title, gridline, cluster-order and overdue-row assertions now match the current design.
- `test_grid.mjs` compares the seven A3 geometry values after resolving `--btn-h` and the shared font-size token.
- The two pipeline-harness checks stay manual. `ctx.manual` calls are unchanged.

## 3. Manual evidence for C-02

| Check | Evidence |
|---|---|
| C2 scurveAxisMode | `harness-layout/run-mdl.txt:50` — `PASS scurveAxisMode present (§4.2 guardrail)` |
| C3 errBanner id | `harness-layout/run-mdl.txt:85` — `PASS errBanner hidden on load (§3.5)`; line 48 records `PASS #errBanner present` |

## 4. Test results

| Check | Result |
|---|---|
| Syntax checks for the three edited test files | PASS |
| `test_pipeline.mjs` | 111 passed, 0 failed |
| `test_render.mjs` | 237 passed, 0 failed |
| `test_grid.mjs` | 45 passed, 0 failed |
| `test_shell.mjs` | 136 passed, 1 failed — pre-existing I-150 assertion |
| Full MDL harness, run 1 | 444 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 2 | 444 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 3 | 444 passed, 0 failed, 2 advisory, 41 skipped |

The delivered HTML hash stays `0AFD605CDC160228D212A167A3348F91E5265CD26FB3814BC853450B7BA424E7`.

## 5. Finding status

C-01, C-02 and E-04 change from `OPEN` to `RESOLVED`, then `ALIGNED` after the records are updated. MDL I-180 is ALIGNED. The final verdict stays `PASS WITH ADVISORY`.
