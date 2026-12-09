# D-01 re-audit — I-177 and harness I007

| Item | Value |
|---|---|
| Date | 2026-12-06 |
| Finding | D-01 |
| Issues | MDL I-177, harness I007 |
| Workplan | `MDL/workplan/MDL-I177-H007-Fix-Workplan.md` revision 0.1 |
| Status | PASS — re-audit complete |

## 1. Change

The build template now emits three hidden static shell declarations. The harness Tier 1 shell checks now accept a static attribute or a runtime assignment. The browser shell creates one live node for each zone.

## 2. Delivered file

| Item | Value |
|---|---|
| File | `MDL/MDL-Dashboard.html` |
| Size | 456,597 bytes |
| SHA-256 | `3BCE454293F47AEF9E9CDAFDC1C6889D6B8963FF12CD0B7EA3BB7EE40E5B66E2` |

## 3. Test results

| Check | Result |
|---|---|
| Tier 1 | 20 passed, 0 failed, 0 advisory, 0 skipped |
| Full run 1 | 435 passed, 0 failed, 2 advisory, 41 skipped |
| Full run 2 | 435 passed, 0 failed, 2 advisory, 41 skipped |
| Full run 3 | 435 passed, 0 failed, 2 advisory, 41 skipped |
| Browser status bar | PASS — exists and visible |
| Browser filter area and body | PASS — exist |

Logs are retained in this folder as `tier-1.log`, `full-1.log`, `full-2.log` and `full-3.log`.

## 4. Finding status

D-01 changes from `OPEN` to `RESOLVED`, then `ALIGNED` after the workplans and audit reports are updated. The two former Tier 1 failures are closed. No new failure appeared.

## 5. Scope note

This re-audit covers D-01 only. The other 18 audit findings stay open. The final audit verdict changes from FAIL to PASS WITH ADVISORY only after all records are aligned.
