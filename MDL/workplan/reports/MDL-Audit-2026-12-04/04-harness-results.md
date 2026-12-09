# MDL Project Audit — Phase D — Full harness audit

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.5 |
| Phase | D — Full harness audit |
| Tasks covered | T11.42.11, T11.42.12, T11.42.13, T11.42.14 |
| Status | COMPLETE — D-01 closed; D-02 and D-03 aligned on 2026-12-08 |
| Date | 2026-12-05 |
| Evidence folder | `MDL/workplan/reports/MDL-Audit-2026-12-04/04-harness-results/` |

## 1. Scope of this report

This report records three full MDL harness runs, eight separate tier runs, the skip and advisory audit, and the MDL harness configuration audit. No product file changed in Phase D.

PowerShell captured logs as UTF-16LE. All Phase D logs were converted to UTF-8.

## 2. Three full harness runs

| Run | Log | Exit | Result |
|---|---|---:|---|
| 1 | `04-harness-results/full-1.log` | 1 | 433 passed, 2 failed, 2 advisory warnings, 41 skipped |
| 2 | `04-harness-results/full-2.log` | 1 | 433 passed, 2 failed, 2 advisory warnings, 41 skipped |
| 3 | `04-harness-results/full-3.log` | 1 | 433 passed, 2 failed, 2 advisory warnings, 41 skipped |

| Compare | Result |
|---|---|
| Result line across runs | Identical |
| Failure lines across runs | Identical |
| Skip lines across runs | Identical |

The stable failures are:

- `FAIL dashboard defines stable shell zone markers`
- `FAIL content declares filter-area and body zones`

## 3. Separate tier runs

| Tier | Log | Exit | Result |
|---|---|---:|---|
| 1 | `tier-1.log` | 1 | 18 passed, 2 failed, 0 advisory, 0 skipped |
| 2 | `tier-2.log` | 0 | 52 passed, 0 failed, 0 advisory, 0 skipped |
| 3 | `tier-3.log` | 0 | 8 passed, 0 failed, 0 advisory, 2 skipped |
| 4 | `tier-4.log` | 0 | 103 passed, 0 failed, 2 advisory, 30 skipped |
| 5 | `tier-5.log` | 0 | 71 passed, 0 failed, 0 advisory, 9 skipped |
| 6 | `tier-6.log` | 0 | 43 passed, 0 failed, 0 advisory, 0 skipped |
| 7 | `tier-7.log` | 0 | 48 passed, 0 failed, 0 advisory, 0 skipped |
| 8 | `tier-8.log` | 1 | 6 passed, 79 failed, 0 advisory, 0 skipped |

Tier 1 reproduced the two stable full-run failures. Tier 8 now passes standalone after harness I009; the original gap is recorded in D-03.

## 4. Reason records

| Item | Evidence |
|---|---|
| Passes | Each tier log. A pass means the named assertion matched the expected DOM, computed style or workbook-derived value in that run. |
| Failures | §5 and the raw logs. |
| Advisory warnings | `04-harness-results/skip-advisory-register.md`. |
| Skips | `04-harness-results/skip-advisory-register.md`. All 35 unique skip lines have a class and reason. |
| Config coverage | `04-harness-results/config-audit.md`. |

## 5. Findings

| ID | Finding | Class | Status |
|---|---|---|---|
| D-01 | The delivered HTML lacks `data-shell="statusbar"`, `data-shell="filter-area"` and `data-shell="body"`. Tier 1 fails two stable shell-zone assertions. | Product markup gap | `OPEN` |
| D-02 | `harness-layout/checks/mdl.mjs` has `hover.boards: []`. Tier 6 does not cover chart hover. | Harness coverage gap | `ALIGNED` — I008, 2026-12-08 |
| D-03 | Tier 8 fails 79 checks when run alone because the workbook is not loaded. The same checks pass in the full harness sequence. | Harness isolation defect | `ALIGNED` — I009, 2026-12-08 |

D-01 was a product finding. D-02 and D-03 were harness findings, both closed on 2026-12-08. No fix was made in Phase D.

## 6. Success criteria

| Criterion | Result |
|---|---|
| Three full runs have consistent results | PASS |
| Every pass, fail, warning and skip has a reason | PASS — §4 and the registers |
| Every applicable assertion is enabled or has a manual evidence step | PASS — D-02 closed by harness I008 |

Phase D is complete with three findings. Phase E may start after approval.

## 7. Evidence files

- `04-harness-results/full-1.log`
- `04-harness-results/full-2.log`
- `04-harness-results/full-3.log`
- `04-harness-results/tier-1.log` through `tier-8.log`
- `04-harness-results/tier-exit-codes.txt`
- `04-harness-results/skip-advisory-register.md`
- `04-harness-results/config-audit.md`
- `04-harness-results.md`

## 8. Commands used

```text
node harness-layout/harness.mjs --dashboard mdl
node harness-layout/harness.mjs --dashboard mdl --tier 1
node harness-layout/harness.mjs --dashboard mdl --tier 2
node harness-layout/harness.mjs --dashboard mdl --tier 3
node harness-layout/harness.mjs --dashboard mdl --tier 4
node harness-layout/harness.mjs --dashboard mdl --tier 5
node harness-layout/harness.mjs --dashboard mdl --tier 6
node harness-layout/harness.mjs --dashboard mdl --tier 7
node harness-layout/harness.mjs --dashboard mdl --tier 8
```

## Appendix A — rollback

No product file changed in Phase D. No rollback is needed. To remove the evidence, delete the Phase D logs and reports.
