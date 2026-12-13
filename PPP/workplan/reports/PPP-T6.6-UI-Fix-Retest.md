# PPP T6.6 UI fixes retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Verified the corrections for I-177, I-178 and I-179. |

**Document ID** PPP-T66-RT-002. **Status** Three fixes verified. [Original T6.6 audit](PPP-T6.6-UI-Accessibility-Audit.md) · [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table)

[Method](#method) · [Results](#results) · [Delivery and records](#delivery-and-records)

## Method

On 12 December 2026 from 18:38 to 18:44 SGT, rebuilt the offline standalone and tested the supplied workbook in Linux Chromium with Node 20.20.2 and cached Playwright 1.65.1. Compared the results with TL133–TL135 on delivery 1.59.10. The previous HTML was copied to the isolated workspace for comparison.

## Results

| Issue | Acceptance check | Result |
|---|---|---|
| I-177 | Remove all category selections. Verify empty PO Look-Ahead, Overdue and Validation Issues hide CSV. Verify the benchmark and fired system rules still offer CSV. Select all categories again. | Passed. All five populated tables offer CSV again. |
| I-178 | Check width alignment using shared column IDs after resizing the Schedule to 1024 px and Data Quality to 800 px. Run the split-header layout checks. | Passed. The PO Look-Ahead and both Data Quality tables matched within 2 px. The shared renderer copies measured body column widths by ID. |
| I-179 | Focus the chart when the browser must scroll it into view. Check that the band and centre line remain visible. Scroll again and check that both clear. | Passed in the standalone suite and layout Tier 3. Tier 6 also verifies immediate detail on focus and Escape cleanup. |

The full PPP layout harness recorded **435 passed, 0 failed and 71 skipped**. The chart passed both the focus-after-scroll check in Tier 3 and the immediate focus tooltip check in Tier 6. [Layout log](t6.6-fix-evidence/layout.log)

The standalone suite recorded **124 passed and 1 failed**. The sole failure was the existing PO Schedule month-label overlap in I-166. Units, pipeline, edges and panels passed 37, 71, 25 and 116 checks respectively. The PPP pipeline harness passed 18 checks. [Standalone results](t6.6-fix-evidence/standalone-findings.log) · [Test log](../../log/test_log.md)

## Delivery and records

Two builds produced the same delivery 1.59.11 hash, `d060de6e4e8bb85b487e74e0660de48844b6f2e1b599b28720d7a2cbd57d9bc3`. The changes are in the [renderer](../../src/render.mjs), [standalone](../../Procurement-Dashboard.html) and [regression suite](../../test/test_build.mjs). Revisions and closure references are in the update and issue logs.

Assertion 12 now passes the shared-column check. Assertion 29 now passes the empty-table check. T6.6 retains I-166 and the 18 checks that need more evidence under I-170. The locked-dependency release run remains under T6.12.
