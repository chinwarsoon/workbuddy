# D-02 / D-03 harness re-audit

| Item | Value |
|---|---|
| Date | 2026-12-08 |
| Findings | D-02, D-03 |
| Harness issues | I008, I009 |
| Status | PASS — re-audit complete |

## 1. Scope

D-02 and D-03 are harness findings. No product source or generated HTML changed. The fixes are in `harness-layout/checks/mdl.mjs` rev 1.11 and `harness-layout/harness.mjs` rev 1.75. Both are recorded in harness `U051`.

## 2. Fixes

- D-02: `hover.boards` now holds one board, `Issue Progress chart`, with selector `.curve-card .curve-c1-plot`, `snap: true` and `cursor: 'crosshair'`. The `nearest` and `ctL` flags stay off because MDL does not expose the payloads for those probes.
- D-03: `ensureLoadedForTier8` loads the workbook for a standalone Tier 8 run. The dispatch passes `workbookPath` and skips with an explicit reason when no workbook is available.

## 3. Tier results

| Run | Before | After |
|---|---:|---:|
| Tier 6 standalone | 43 passed, 0 failed | 65 passed, 0 failed |
| Tier 8 standalone | 6 passed, 79 failed | 90 passed, 0 failed |

Each tier run used `node harness.mjs --dashboard mdl --tier <n>` from `harness-layout/`.

## 4. Full validation

| Check | Result |
|---|---|
| Syntax checks for `harness.mjs` and `checks/mdl.mjs` | PASS |
| Full MDL harness, run 1 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 2 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 3 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Pipeline suite | 111 passed, 0 failed |
| Render suite | 237 passed, 0 failed |
| Grid suite | 45 passed, 0 failed |
| Shell suite | 136 passed, 1 failed — pre-existing I-150 assertion |

The delivered HTML hash stays `0AFD605CDC160228D212A167A3348F91E5265CD26FB3814BC853450B7BA424E7`.

## 5. Finding status

D-02 and D-03 change from `OPEN` to `RESOLVED`, then `ALIGNED` after the records are updated. Harness I008 and I009 are ALIGNED. The final verdict stays `PASS WITH ADVISORY`.
