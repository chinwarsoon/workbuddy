# PPP I-181 pager height retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Verified the shared 32 px issue pager button height. |

**Document ID** PPP-I181-RT-001. **Status** Aligned. [Issue log](../../log/issue_log.md) · [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table)

[Scope](#scope) · [Results](#results) · [Records](#records)

## Scope

The I-170 evidence probe measured `‹ Prev` and `Next ›` at 26 px. Spec §7.1 requires every text-bearing button, including pagination, to use one `min-height:32px` token. Icon-only A4 buttons keep 26 px and are not part of this defect.

The owner approved I-181 as a separate issue. The CSS rule for `.pager button` changed from 26 px to 32 px. A named standalone assertion now checks both issue pager buttons. Prior files are in [pre-fix evidence](../../test_output/i-170-evidence/i181-pre-fix/).

## Results

Delivery 1.59.13 produced SHA-256 `78a17b8c6f8956055ce601c127fe368eade6cf2ad13f7e172e70c6032d3a64cf` on two builds. The standalone suite recorded **127 passed and 0 failed**. The I-181 assertion reported `32, 32` for `#vPrev` and `#vNext`. See the [standalone log](../../test_output/i-170-evidence/i181-fix-evidence/standalone-final.log).

The four PPP suites passed 37, 71, 25 and 116 checks. The common suites passed 179 and 81 checks. The PPP pipeline harness passed 18 checks. The final full layout harness recorded **459 passed, 0 failed and 71 skipped**. See the [suite logs](../../test_output/i-170-evidence/i181-fix-evidence/suites/) and [harness logs](../../test_output/i-170-evidence/i181-fix-evidence/harnesses/).

## Records

The change uses U277–U284 and TL143–TL145. The issue log moved to revision 2.60. The follow-up workplan moved to revision 1.14. The parent audit workplan moved to revision 1.37. The developer workplan moved to version 1.99. The knowledge file moved to version 1.77.0.

I-170 remains open. The I-170 evidence review will continue from the retained probe results.
