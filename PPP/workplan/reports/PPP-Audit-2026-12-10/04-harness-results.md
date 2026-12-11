# PPP Audit Phase D — Layout harness results

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded three full runs, eight tier runs, and checks of the reported coverage gaps. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-D-001 |
| Status | Audit complete. Layout harness result includes eight failures per full run. |
| Approval | The owner authorized Phase D on 2026-12-11. |
| Records | TL056–TL067 and U088–U091 |

## Contents

[Objective and inputs](#objective-and-inputs) · [Method](#method) · [Run results](#run-results) · [Findings and coverage](#findings-and-coverage) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Objective and inputs

Run the complete PPP layout harness three times, run each tier separately, and verify the reasons for failures, skips, and advisories. The HTML, workbook, harness, PPP adapter, and both specifications matched their Phase A hashes before and after the runs. [Baseline](01-baseline.md) · [Input hashes and run manifest](phase-d-evidence/runs.json)

## Method

Use Node.js 20.18.0 and the repository's local Playwright Chromium on Windows. Run `node harness-layout/harness.mjs --dashboard ppp` from the repository root. Add `--tier N` for each individual tier. The manifest records exact commands, timestamps in SGT, and exit codes. The supplemental browser probe loaded the delivered HTML and workbook in Chromium at 1440 by 900. It recorded the welcome state, actual PPP navigation, table row styles, and the XLSX export success toast. [Run manifest](phase-d-evidence/runs.json) · [Probe source](phase-d-evidence/browser-probe.mjs)

## Run results

| Run | SGT (2026-12-11) | Passed | Failed | Advisory | Skipped | Exit |
|---|---|---:|---:|---:|---:|---:|
| [full-1](phase-d-evidence/full-1.log) | 13:03:31–13:04:53 | 366 | 8 | 0 | 72 | 1 |
| [full-2](phase-d-evidence/full-2.log) | 13:04:53–13:06:14 | 366 | 8 | 0 | 72 | 1 |
| [full-3](phase-d-evidence/full-3.log) | 13:06:14–13:07:44 | 366 | 8 | 0 | 72 | 1 |
| [tier-1](phase-d-evidence/tier-1.log) | 13:07:44–13:07:44 | 24 | 1 | 0 | 1 | 1 |
| [tier-2](phase-d-evidence/tier-2.log) | 13:07:44–13:07:49 | 31 | 0 | 0 | 1 | 0 |
| [tier-3](phase-d-evidence/tier-3.log) | 13:07:49–13:08:09 | 39 | 0 | 0 | 5 | 0 |
| [tier-4](phase-d-evidence/tier-4.log) | 13:08:09–13:08:31 | 81 | 1 | 0 | 54 | 1 |
| [tier-5](phase-d-evidence/tier-5.log) | 13:08:31–13:09:11 | 66 | 0 | 0 | 9 | 0 |
| [tier-6](phase-d-evidence/tier-6.log) | 13:09:11–13:09:12 | 0 | 0 | 0 | 1 | 0 |
| [tier-7](phase-d-evidence/tier-7.log) | 13:09:12–13:09:17 | 46 | 0 | 0 | 1 | 0 |
| [tier-8](phase-d-evidence/tier-8.log) | 13:09:17–13:09:21 | 79 | 6 | 0 | 0 | 1 |

The three full runs produced identical failure sets and counts. The eight individual tiers account for the same totals. Compared with TL043, each full run has one fewer pass, one additional failure, and one additional skip. Assertion 51 is the additional failure and generic assertion 55 typography is the additional skip. The December 10 narrower check already reported both. Tier 6 ran zero assertions for PPP. [Test log](../../../log/test_log.md) · [December 10 inventory](../../../../docs/repository/reports/codex-cli/Codex-CLI-Phase-1-2026-12-10.md) · [Skip register](04-skip-register.md)

## Findings and coverage

| Check | Evidence and disposition |
|---|---|
| Assertion 51 | The HTML embeds common `1.5.5`, which agrees with the PPP developer workplan. The PPP layout adapter supplies no `welcome.pin`, so the harness expects the working manifest's `1.6.0`. Treat the failure as a harness expectation gap. Phase B independently reproduced the delivery and verified offline use. |
| I-161 zebra check | The harness queries `.nav-item[data-page]` and finds zero pages. PPP uses `.sb-item[data-page]`. The browser probe visited all five pages and measured five tables. Four sampled tables used `--ds-zebra`. The Overdue table inserts hidden detail rows, so its second eligible row is the third DOM child. Its background was white. Carry the visible row striping question into the specification and browser checks. |
| Assertion 56 | Each reported toast failure sampled an empty, hidden `#toast` at 1.00:1. A real XLSX export gave a visible success toast at 5.85, 8.04, 4.80, 8.03, 9.84, and 9.52:1 after transitions settled, in light, dark, sky, ocean, presentation, and contrast. The exploratory run measured lower ratios while theme colors were changing. Phase F should check transition behavior and the info, warning, and error states before conformance is decided. |
| Assertion 49 and PPP I-156 | Tier 7 reports that buttons are disabled while loading. Its selector excludes Help. The probe observed Help enabled while other welcome controls were disabled, confirming the existing PPP issue and layout issue I011. |
| Typography and chart coverage | Tier 1 skips the generic assertion 55 typography branch. The PPP-specific static and computed checks pass in Tier 2. The PPP adapter enables its chart-only C1 checks and crosshair tests. The generic C1/C3 boards and Tier 6 hover configuration remain absent. Keep untested hover requirements in the Phase E matrix. |

The raw harness counts include all eight failed assertions. The probe results provide supporting evidence for the specification review. [PPP adapter](../../../../harness-layout/checks/ppp.mjs) · [Layout runner](../../../../harness-layout/harness.mjs) · [Phase B report](02-build-and-offline.md) · [PPP issue log](../../../log/issue_log.md) · [Initial browser sample](phase-d-evidence/browser-probe.json) · [Settled browser sample](phase-d-evidence/browser-probe-settled.json) · [Probe source](phase-d-evidence/browser-probe.mjs)

## Acceptance and follow-up

- [x] Run the full PPP layout harness three times and record eight separate tier runs.
- [x] Reconcile run outcomes and classify failures, skips, and advisories.
- [x] Check the documented common pin, live table pages, and visible toast state.
- [x] Preserve the known I-156 issue and identify the Tier 7 coverage gap.

Phase D evidence is complete. The layout harness has failures and Phase E must trace the open requirements. The approved Phase D scope covers the audit report and records. Phase E awaits approval.
