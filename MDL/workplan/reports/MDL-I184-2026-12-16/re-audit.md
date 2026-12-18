# MDL I-184 re-audit report

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-17 | CodeBuddy (AI) | Verified the I-184 warning, defaults, rebuilt HTML, suites and records. Verdict PASS. |

**Document ID** WP-MDL-I184-REAUDIT-001 · **Status** COMPLETE · **Issue** I-184 · **Decision owner** MDL project owner

## Index

- [Objective](#objective)
- [Scope](#scope)
- [Environment and method](#environment-and-method)
- [Results](#results)
- [Success criteria](#success-criteria)
- [Record alignment](#record-alignment)
- [Files changed](#files-changed)
- [Recommendations](#recommendations)
- [Verdict](#verdict)

## Objective

Verify that the approved I-184 fix emits a coded warning for missing or invalid Code-sheet review durations. Confirm that valid durations still work. Confirm that the 20 / 14 working-day fallbacks are unchanged. Confirm that the rebuilt dashboard has no new test or harness failure.

## Scope

The scope is the change defined in `workplan/MDL-I184-Fix-Workplan.md`. It covers `MDL/src/pipeline.mjs`, `MDL/test/test_pipeline.mjs`, the rebuilt `MDL/MDL-Dashboard.html`, the MDL and common suites, the pipeline harness, the layout harness and the supporting records.

I-185 is out of scope. I-185 owns the shared-schema alignment of `MDL/knowledge.json`.

## Environment and method

All commands ran from the repository root on Windows. Node is v20.18.0 and npm is 10.8.2. The build ran once. Suites ran once each. The full layout harness ran three times. Tier 1 ran once alone. Commands and exit codes are recorded in TL063.

The test method uses synthetic Code sheets for blank, zero, negative, non-numeric, valid and mixed duration cells. The real workbook is a regression guard. The real workbook must not emit `W-REVIEWDAYS`.

## Results

| Check | Result |
|---|---|
| Build | Exit 0. File is 460,167 bytes. SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0`. |
| Build message | The build prints 459,103. This is the JavaScript string length, not file bytes. The file-byte value is authoritative. |
| Pipeline suite | 129 passed, 0 failed. Exit 0. |
| Grid suite | 45 passed, 0 failed. Exit 0. jsdom canvas notices remain environmental. |
| Shell suite | 136 passed, 1 failed. Exit 1. The only failure is the pre-existing I-150 chart viewBox check. |
| Render suite | 253 passed, 0 failed. Exit 0. |
| Common tokens | 179 passed, 0 failed. Exit 0. |
| Common welcome | 81 passed, 0 failed. Exit 0. |
| Pipeline harness | 18 pass, 0 fail, 2 manual. Exit 0. |
| Full layout harness | Three runs each pass 480, 0 fail, 2 advisory, 42 skipped. Exit 0 on each run. |
| Tier 1 alone | 20 passed, 0 failed. Exit 0. |
| HTML metadata | common-version meta is 1.6.2. |

I-184 behavior is verified:

- Valid positive integers are used and emit no warning.
- Blank, zero, negative and non-numeric cells keep 20 and 14 and emit one warning per clock.
- A mixed case keeps the valid clock and emits one warning.
- The warning is `warn` level, uses tab `Code`, names the label and source cell, and states the fallback.
- The real workbook emits no review-duration warning.

## Success criteria

| Criterion | Result |
|---|---|
| One `W-REVIEWDAYS` warning for each invalid clock | PASS |
| Invalid clocks use 20 or 14 working days | PASS |
| Valid positive integers still work | PASS |
| Overdue calculations are unchanged for valid input | PASS |
| Suites and harness report no new failure | PASS |
| Records agree with delivered behavior | PASS for I-184 |

## Record alignment

- I-184 is RESOLVED in `MDL/log/issue_log.md` rev 1.63. Status summary is OPEN 1, RESOLVED 171, ALIGNED 8, total 180.
- U080 in `MDL/log/update_log.md` records the change and the verification evidence.
- TL063 in `MDL/log/test_log.md` records commands, exit codes, results and the failure baseline.
- `MDL/knowledge.json` is rev 1.0.17. It records `W-REVIEWDAYS`, the new HTML hash and I-184 as RESOLVED. JSON parsing passes.
- `MDL/MDL-Dashboard-Workplan.md` is rev 1.42 and carries §11.51.
- `MDL/workplan/MDL-I184-Fix-Workplan.md` is rev 0.3 and COMPLETE.

The read-only `record-audit.mjs` reports unique IDs 187, detail sections 61, register rows 133, OPEN 1, RESOLVED 171, ALIGNED 8, total 180, `summarySum` 180, `matchesResolvedCount: true`, `missingUpdates: []` and `missingTests: []`. The read-only `version-audit.mjs` reports main workplan 1.42, issue log 1.63, test log 1.61, update log 1.80, knowledge 1.0.17, common meta 1.6.2 and matching spec revisions 1.127.

The shared-schema validator could not run because Python `jsonschema` is not installed in this environment. I-185 remains OPEN and owns that check. This is an evidence gap for I-185, not for I-184.

## Files changed

| File | Change |
|---|---|
| `MDL/src/pipeline.mjs` | Revision 1.1. Added the raw Code-row scan and `W-REVIEWDAYS`. |
| `MDL/test/test_pipeline.mjs` | Revision 1.5. Added section 17 and the real-workbook guard. |
| `MDL/MDL-Dashboard.html` | Rebuilt from current source. |
| `MDL/log/issue_log.md` | Revision 1.63. I-184 RESOLVED and status totals aligned. |
| `MDL/log/update_log.md` | U080 aligned with the verified result. |
| `MDL/log/test_log.md` | Revision 1.61 and TL063. |
| `MDL/knowledge.json` | Revision 1.0.17. |
| `MDL/MDL-Dashboard-Workplan.md` | Revision 1.42 and §11.51. |
| `MDL/workplan/MDL-I184-Fix-Workplan.md` | Revision 0.3 and phase results. |
| This report | New re-audit record. |

## Recommendations

1. Resolve I-185 so that `MDL/knowledge.json` passes the shared schema validator.
2. Obtain owner decisions for MDL-SE-14 and the EPC user-confirmation tasks before the release decision.
3. Keep the real-workbook warning guard in the pipeline suite.

## Verdict

**PASS.** The approved I-184 fix is verified. The warning and fallbacks work as approved. No new suite or harness failure was introduced. I-184 is RESOLVED.

**Rollback.** Restore `MDL/src/pipeline.mjs` rev 1.0 and `MDL/test/test_pipeline.mjs` rev 1.4, rebuild the HTML, set I-184 back to OPEN, and remove U080, TL063, §11.51, the knowledge entry and this report.
