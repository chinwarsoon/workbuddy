# PPP T6.12 clean build and harness report

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.1 | 2026-12-13 | Codex | Corrected the sidebar-toggle skip wording and named the retained evidence gaps. |
| 1.0 | 2026-12-13 | Codex | Verified the committed candidate in a clean checkout with the locked Playwright version. |

**Document ID** PPP-T612-CB-001. **Status** Complete. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Issue log](../../log/issue_log.md#priority-resolution-sequence) · [Test log](../../log/test_log.md)

[Method](#method) · [Build](#build) · [Suites](#suites) · [Harnesses](#harnesses) · [Layout skips](#layout-skips) · [Other evidence](#other-evidence) · [Conclusion](#conclusion)

## Method

On 13 December 2026 from 14:19 to 14:28 SGT, cloned commit `02d610f7ae836588e56e4a75725ae7144095231e` into `/tmp/ppp-t612-02d610f`. The clone was detached at the candidate commit. Git status was clean apart from the evidence folder created by this run.

Installed the locked dependency with `npm ci` in `harness-layout`. The install added two packages, audited three packages and reported zero vulnerabilities. Playwright `1.64.1` and Chrome for Testing `156.0.8078.4` ran on Node `20.20.2`, npm `10.8.2` and WSL2 Linux `6.6.87.2`.

The candidate was delivery 1.59.15 with HTML SHA-256 `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` and common set `1.6.2`.

## Build

Saved the original HTML, restored that copy before each build and ran `node build.mjs` twice from `PPP/`.

| Input | SHA-256 | Result |
|---|---|---|
| Original candidate | `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` | Baseline |
| Build 1 | `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` | Match |
| Build 2 | `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` | Match |

Both builds wrote 348,455 bytes and 3,688 bundle lines. The rebuilt file was byte-identical to the original candidate. [Original hash](../../test_output/t6.12-evidence/original-hash.txt) · [Build 1 hash](../../test_output/t6.12-evidence/build-1-hash.txt) · [Build 2 hash](../../test_output/t6.12-evidence/build-2-hash.txt) · [Build 1 log](../../test_output/t6.12-evidence/build-1.log) · [Build 2 log](../../test_output/t6.12-evidence/build-2.log)

## Suites

All five PPP suites ran from the clean checkout and returned exit code 0.

| Suite | Passed | Failed | Evidence |
|---|---:|---:|---|
| Unit | 37 | 0 | [Log](../../test_output/t6.12-evidence/suite-units.log) |
| Pipeline | 71 | 0 | [Log](../../test_output/t6.12-evidence/suite-pipeline.log) |
| Edge | 31 | 0 | [Log](../../test_output/t6.12-evidence/suite-edges.log) |
| Standalone | 129 | 0 | [Log](../../test_output/t6.12-evidence/suite-build.log) |
| Panel | 116 | 0 | [Log](../../test_output/t6.12-evidence/suite-panels.log) |

The five suites passed 384 checks with zero failures. The standalone suite found Playwright through the locked `harness-layout` install and ran its browser tier. [Exit codes](../../test_output/t6.12-evidence/suite-exit-codes.txt)

## Harnesses

The PPP pipeline harness passed 18 checks with zero failures and zero manual checks.

| Layout run | Passed | Failed | Skipped | Evidence |
|---|---:|---:|---:|---|
| Full run 1 | 461 | 0 | 71 | [Log](../../test_output/t6.12-evidence/layout-full-1.log) |
| Full run 2 | 461 | 0 | 71 | [Log](../../test_output/t6.12-evidence/layout-full-2.log) |
| Full run 3 | 461 | 0 | 71 | [Log](../../test_output/t6.12-evidence/layout-full-3.log) |
| Tier 1 | 25 | 0 | 1 | [Log](../../test_output/t6.12-evidence/layout-tier-1.log) |
| Tier 2 | 31 | 0 | 1 | [Log](../../test_output/t6.12-evidence/layout-tier-2.log) |
| Tier 3 | 39 | 0 | 5 | [Log](../../test_output/t6.12-evidence/layout-tier-3.log) |
| Tier 4 | 82 | 0 | 54 | [Log](../../test_output/t6.12-evidence/layout-tier-4.log) |
| Tier 5 | 66 | 0 | 9 | [Log](../../test_output/t6.12-evidence/layout-tier-5.log) |
| Tier 6 | 12 | 0 | 0 | [Log](../../test_output/t6.12-evidence/layout-tier-6.log) |
| Tier 7 | 49 | 0 | 1 | [Log](../../test_output/t6.12-evidence/layout-tier-7.log) |
| Tier 8 | 157 | 0 | 0 | [Log](../../test_output/t6.12-evidence/layout-tier-8.log) |

All three full runs recorded the same result. All eleven layout commands returned exit code 0. [Pipeline harness](../../test_output/t6.12-evidence/pipeline-harness.log) · [Harness exit codes](../../test_output/t6.12-evidence/harness-exit-codes.txt)

## Layout skips

The clean run recorded 71 skips. The Phase D register has 72 entries. The difference is the Tier 6 hover-window skip. PPP now has a hover configuration, and Tier 6 passed 12 checks with zero skips. The other 71 entries reproduce the prior reasons. [Skip reconciliation](../../test_output/t6.12-evidence/skip-reconciliation.txt)

| Skip group | Count | Disposition |
|---|---:|---|
| I-90 split fragment or windowing | 25 | Companion body-fragment checks pass. Windowing remains a retained gap because the 129-package tables stay below the 500-row threshold. |
| I-95 chooser or column resize | 12 | No enabled PPP chooser or resize configuration. Treated as not applicable to the delivered controls. |
| Table state not sampled | 7 | The active row has no matching pinned cell or row header. Retained state-coverage gap. |
| Legacy search popover selector | 4 | `#searchPanel` is absent. Phase C and T6.9 cover the current search and column controls. |
| Legacy matrix header selector | 4 | PPP has no matrix header. Not applicable. |
| I-96 windowing | 4 | No sampled view has a windowed table. Retained gap below 500 rows. |
| KPI selector not configured | 2 | Generic selectors are absent. Phase F and procurement ground-truth checks cover the KPI values. |
| W-FORMULA fixture absent | 2 | The baseline workbook has no formula error. Retained fixture gap. |
| Typography not configured | 1 | Tier 2 PPP typography checks pass. |
| Sidebar toggle generic branch | 1 | The generic adapter branch is skipped. The PPP-specific check "sidebar toggle collapses and restores a parked width" passed in all three full runs. |
| Validation issue count selector absent | 1 | Phase F validation checks cover the count. |
| I-89 sample geometry absent | 1 | Live PPP table checks cover the delivered tables. |
| Sticky-header scroll proof | 1 | No scrollable table scroller in the sampled views. Retained scroll-state gap. |
| Split-header horizontal scroll | 1 | No horizontal scroll range. Retained scroll-state gap. |
| Generic table layout rules | 1 | No enabled PPP grid configuration. Treated as not applicable to the delivered controls. |
| KPI grid breakpoints | 1 | The adapter has no breakpoint check. The T6.6 viewport probe covers PPP responsive widths. |
| Tier 5 C1 chart | 1 | The generic C1 board is absent. PPP-specific C1 checks pass. |
| Tier 5 C3 chart | 1 | PPP has no C3 chart. Not applicable. |
| Extra-file pick | 1 | No `welcome.extraFile` fixture. Common welcome tests and T6.8 cover rejection and recovery. |

No skip produced a failure or a new defect. The retained evidence gaps are large-table windowing above 500 rows, sticky and split-header scroll states, pinned-cell or row-header table states, and formula-error presentation.

## Other evidence

The applicable checks that need evidence outside this harness are:

- Procurement KPI values: Phase F, T6.1 and T6.3.
- Validation issue count: Phase F and T6.9.
- Search and column controls: Phase C and T6.9.
- Responsive widths and KPI breakpoints: T6.6.
- Welcome rejection and extra-file behavior: common welcome tests and T6.8.
- PPP-specific chart checks: Phase C, Phase D and T6.6.
- Windowing and scroll states: retained gaps. No current PPP acceptance case requires a table above 500 rows or a scroll state that the sampled views do not expose.

## Conclusion

T6.12 passed. The candidate rebuilt byte-for-byte from a clean checkout with locked dependencies. The five suites passed 384 checks. The pipeline harness passed 18 checks. The layout harness passed 461 checks with zero failures and 71 skips in each of three full runs, and all eight tiers passed.

I-175 is aligned. The release evidence now uses Playwright `1.64.1`, matching the lockfile. TL162 records the run. The follow-up workplan moves to revision 1.27. The parent audit workplan moves to revision 1.47. No source file, config file, delivery hash or shared module changed. [Evidence folder](../../test_output/t6.12-evidence/)
