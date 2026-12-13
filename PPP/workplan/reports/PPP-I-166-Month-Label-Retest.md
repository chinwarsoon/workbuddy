# PPP I-166 month-label retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Verified the measured PO Schedule month-label fix. |

**Document ID** PPP-I166-RT-001. **Status** Aligned. [Issue log](../../log/issue_log.md) · [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Parent audit](../PPP-Project-Audit-Workplan.md#finding-to-issue-register)

[Scope and method](#scope-and-method) · [Results](#results) · [Records](#records) · [Follow-up](#follow-up)

## Scope and method

On 12 December 2026 the owner approved a fix for I-166. The prior delivery was 1.59.11 with SHA-256 `d060de6e4e8bb85b487e74e0660de48844b6f2e1b599b28720d7a2cbd57d9bc3`. The prior files are in [pre-fix evidence](../../test_output/i-166-fix-evidence/pre-fix/).

The renderer now measures each painted month label with `getBBox()` after the chart is written to the DOM. It keeps the first label. It removes a later label when its left edge is less than 4 px after the last kept right edge. The mark bands, data tips and month count stay unchanged.

The standalone suite gained an I-166 assertion. It checks a visible tick count and zero overlap for All and 6M at every sampled width. The locked Playwright 1.64.1 package was installed for the browser checks. Browser download was skipped. Cached Chromium was used.

## Results

Two builds of delivery 1.59.12 gave SHA-256 `1c20314b908117437a01ab27ddf1acfaebe73ecee68e3efc63dfb0795a4b14fb`. The standalone suite recorded **126 passed and 0 failed**. The named I-166 assertion passed. See [standalone log](../../test_output/i-166-fix-evidence/standalone-browser.log) and [layout results](../../test_output/i-166-fix-evidence/standalone-browser/layout-results.json).

| Width | Preset | Visible ticks | Overlaps |
|---:|---|---:|---:|
| 430 | All | 2 | 0 |
| 430 | 6M | 2 | 0 |
| 1024 | All | 11 | 0 |
| 1024 | 6M | 6 | 0 |
| 1279 | All | 11 | 0 |
| 1279 | 6M | 6 | 0 |
| 1280 | All | 11 | 0 |
| 1280 | 6M | 6 | 0 |
| 1560 | All | 11 | 0 |
| 1560 | 6M | 6 | 0 |

The four PPP suites passed 37, 71, 25 and 116 checks. The PPP pipeline harness passed 18 checks. The common tokens and welcome suites passed 179 and 81 checks. The full PPP layout harness gave **435 passed, 0 failed and 71 skipped** on three runs. Tiers 1 through 8 also passed. See the [suite logs](../../test_output/i-166-fix-evidence/suites/) and [harness logs](../../test_output/i-166-fix-evidence/harnesses/).

## Records

The change uses U267–U276 and TL139–TL142. The issue log moved to revision 2.59. The follow-up workplan moved to revision 1.13. The parent audit workplan moved to revision 1.36. The developer workplan moved to version 1.98. The knowledge file moved to version 1.76.0.

## Follow-up

I-166 is aligned. I-170 remains open for the other partial UI assertions. T6.12 still owns the clean-checkout release run. Rollback uses the pre-fix copies and the prior delivery hash recorded in Scope and method.
