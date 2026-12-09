# F-01 re-audit — I-178

| Item | Value |
|---|---|
| Date | 2026-12-07 |
| Finding | F-01 |
| Issue | MDL I-178 |
| Status | PASS — re-audit complete |

## 1. Root cause

On a narrow viewport, the S-curve plot measured less than the right-axis reserve. The calculated plot width became negative. The browser then reported a negative rectangle width.

## 2. Fix

- `curveChart()` uses the fallback width when the measured plot width is not greater than the right-axis reserve.
- `barSVG()` clamps each bar width to zero or more.

## 3. Delivered file

| Item | Value |
|---|---|
| File | `MDL/MDL-Dashboard.html` |
| Size | 456,862 bytes |
| SHA-256 | `6BC72E091B5EEA76122BA877A39C1C2DF21F9CC71AA8CB21A57A6597C603FBFD` |

## 4. Test results

| Check | Result |
|---|---|
| Console probe across three viewports | No console error and no page error |
| Full run 1 | 435 passed, 0 failed, 2 advisory, 41 skipped |
| Full run 2 | 435 passed, 0 failed, 2 advisory, 41 skipped |
| Full run 3 | 435 passed, 0 failed, 2 advisory, 41 skipped |

Logs are retained in this folder as `console-probe.log`, `full-1.log`, `full-2.log` and `full-3.log`.

## 5. Finding status

F-01 changes from `OPEN` to `RESOLVED`, then `ALIGNED` after the records are updated. F-02 remains open. The final verdict stays `PASS WITH ADVISORY`.
