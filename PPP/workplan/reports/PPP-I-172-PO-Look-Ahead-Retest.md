# PPP retest for I-172

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Recorded the baseline, calendar cutoff regression and verification of delivery 1.59.6. |

**Document ID** PPP-I-172-RT-001. **Status** Complete for I-172. [Task T6.1](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Issue log](../../log/issue_log.md) · [Test log](../../log/test_log.md)

[Objective and method](#objective-and-method) · [Results](#results) · [Files and follow-up](#files-and-follow-up)

## Objective and method

On 12 December 2026, between 17:23 and 17:27 SGT, compare the previous and corrected standalone dashboards with Node 20.20.2 and the supplied workbook. Pin the local date in the built-artifact tests. Compare the exact rendered row and CSV row against independently specified dates. Also run the offline browser suite with Playwright 1.65.1 and Chromium. The browser run uses the same version as the Batch 4 evidence.

The audit searched the PPP source and common modules for month addition with `setMonth(` and for constructors that add months before setting the day. The chart uses day one when iterating months. The PO look-ahead was the cutoff that required a shorter-month correction.

## Results

| Test | Expected or measured outcome | Result |
|---|---|---|
| TL125 · Previous delivery 1.59.5 | Seven of eight I-172 checks reproduce invalid cutoff behavior. The leap-day case that ends on 29 March passes. | Baseline reproduced. Full build suite 94 passed, 8 failed, including I-166. |
| TL126 · Corrected delivery 1.59.6 | All eight checks pass. The supplied workbook excludes MR-C-0013, MR-PI-0052 and MR-PI-0053 from the one-month look-ahead starting 31 January 2027. Synthetic rows verify the inclusive cutoff and exclude the next day and an issued package. Cases cover all five supported horizons, leap and non-leap February, and year rollover. | I-172 passed. Full build suite 101 passed, 1 failed. The offline browser export checks passed. |
| TL125–TL126 · Existing Schedule overlap | With All selected, both deliveries showed one overlap at 430 px and 16 at 1560 px in the same test environment. | Open under I-166. |
| TL127 · Remaining PPP suites and pipeline harness | Units 37, pipeline 71, edges 25 and panels 116 passed. PPP pipeline harness 18 passed, zero failed, zero manual. Two builds gave the same SHA-256. | Passed. |

## Files and follow-up

The [renderer](../../src/render.mjs) clamps the cutoff to the last day of the target month if needed. The [build regression suite](../../test/test_build.mjs) checks the packaged implementation. See update entries U184–U194 for revised files. The previous standalone was copied to the isolated comparison workspace for the baseline run.

| Artifact | SHA-256 |
|---|---|
| Previous delivery 1.59.5 | `f194f4048b94f39482d69723b20e7f349186b03ffc72a55d2e1622db9ab76b7e` |
| Corrected delivery 1.59.6 | `c12cc6d4dcefc019dd6e570d211ec25af6499e0df21f432b8cc947e0bb139be3` |

Run this fixed-date regression during future standalone builds. Dates near the end of a longer month expose an error that mid-month tests miss. The full layout harness and locked-dependency release review remain planned under T6.12.
