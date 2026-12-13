# PPP I-182 Welcome box height retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.1 | 2026-12-12 | Codex | Added the final PPP and Sub Tier 7 evidence and T6.6 closure. |
| 1.0 | 2026-12-12 | Codex | Verified the fixed Welcome box height and corrected the I-170 review. |

**Document ID** PPP-I182-RT-001. **Status** Aligned. [Issue log](../../log/issue_log.md) · [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [I-170 review](PPP-I-170-Evidence-Review.md)

[Scope](#scope) · [Results](#results) · [Records](#records)

## Scope

The I-170 review marked clause 45 as passing. A later measurement at 1280 × 900 showed the defect. The inner `.cw-box` changed from 208.4 px before load to 138 px during load and 206.2 px in the ready state. Spec §3.7 assertion 45 requires one fixed 228 px row and hidden overflow in every Welcome state.

The owner approved I-182. Shared C-18 added `height:100%` to `.cw-box`. Welcome 1.5.2 and common 1.6.2 were released. Harness 1.81 added height checks for the empty, loading and ready states. Harness I185 later added a configured theme control and a 350 ms settle for MDL contrast checks.

## Results

Delivery 1.59.14 produced SHA-256 `de980324ef653860a3b7662536567d70d98c9f2d0ea47703cce7ead8e7a1eb72` on two final builds. A browser probe measured 228 px for the inner box in all sampled Welcome states. See the [retained evidence](../../test_output/i-170-evidence/i182-fix-evidence/).

The final PPP layout harness recorded **461 passed, 0 failed and 71 skipped**. The standalone suite passed 127 checks. MDL rebuilt with hash `891107fdc7cd95a1afba6b55d004bf6a67a68539398115fb55678a43969625d8` and its final harness recorded **480 passed, 0 failed and 42 skipped** after I185. Sub rebuilt with hash `f5978f1d1325c46777f0236a56fb117cc92870b7efcf273e02b2b6e43a90b03e`, but its Tier 7 check remained blocked by the absent local server at `127.0.0.1:8765`.

## Final consumer retest

At 21:48 SGT on 12 December 2026, ran Tier 7 with Node 20.20.2 and locked Playwright 1.64.1. PPP passed 49 checks with zero failures and one skip. Sub passed 52 checks with zero failures and two skips using its loopback server. Both passed assertion 45 in the empty, loading and hold states. The Sub two-workbook body-drop checks also passed. [PPP log](../../test_output/i-170-evidence/i182-fix-evidence/layout-ppp-tier7-final-check.log) · [Sub log](../../test_output/i-170-evidence/i182-fix-evidence/layout-sub-tier7-final-check.log)

## Records

The change uses U293–U300 and TL147. The PPP issue log moved to revision 2.62. The follow-up workplan moved to revision 1.16 and remains Partial. The audit workplan moved to revision 1.39. The developer workplan moved to version 1.101. The knowledge file moved to version 1.79.0.

TL148–TL149 close the final assertion 45 retest. I-170 is aligned and T6.6 is complete.
