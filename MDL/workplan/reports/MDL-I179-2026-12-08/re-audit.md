# F-02 re-audit — I-179

| Item | Value |
|---|---|
| Date | 2026-12-08 |
| Finding | F-02 |
| Issue | MDL I-179 |
| Status | PASS — re-audit complete |

## 1. Root cause

At 1440 px the KPI grid used six columns. Each card measured 193 px. Assertion 16 requires at least 210 px. Assertion 28 also required six columns at that width, so the two rules conflicted. Spec rev 1.125 resolves the conflict with new breakpoints.

## 2. Fix

- `src/render.mjs` uses `repeat(6,minmax(0,1fr))` for the KPI grid.
- The three-column breakpoint moves from 1100 px to 1559 px. The two-column breakpoint stays at 880 px.
- Harness 1.74 adds config-gated Tier 4h checks under MDL config 1.10.
- Records: U067, harness U050, TL055, workplan §11.46 v1.32.

## 3. Delivered file

| Item | Value |
|---|---|
| File | `MDL/MDL-Dashboard.html` |
| Size | 456,958 bytes |
| SHA-256 | `0AFD605CDC160228D212A167A3348F91E5265CD26FB3814BC853450B7BA424E7` |

## 4. Verified contract

| Viewport | Columns | Minimum card width | Horizontal grid overflow |
|---:|---:|---:|---|
| 1560 px | 6 | At least 210 px | No |
| 881 px | 3 | At least 210 px | No |
| 880 px | 2 | At least 210 px | No |

## 5. Test results

| Check | Result |
|---|---|
| `node --check src/render.mjs` | PASS |
| Nine new Tier 4h checks | PASS |
| Full run 1 | 444 passed, 0 failed, 2 advisory, 41 skipped |
| Full run 2 | 444 passed, 0 failed, 2 advisory, 41 skipped |
| Full run 3 | 444 passed, 0 failed, 2 advisory, 41 skipped |
| Shell suite | 136 passed, 1 failed — pre-existing I-150 assertion |
| Grid suite | 44 passed, 45 checks — pre-existing I-71 geometry |

## 6. Finding status

F-02 changes from `OPEN` to `RESOLVED`, then `ALIGNED` after the records are updated. MDL I-179 is ALIGNED. The final verdict stays `PASS WITH ADVISORY`.
