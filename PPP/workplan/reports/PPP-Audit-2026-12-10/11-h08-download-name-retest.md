# PPP audit batch 1 follow-up — XLSX filename

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded the H-08 naming correction and download verification. |

| Record | Value |
|---|---|
| ID | PPP-AUDIT-H08 |
| Status | Complete. H-08 and PPP I-161 verified. |
| Approval | The owner approved H-08 on 2026-12-11. |
| Delivery | File revision 1.59.3, application version 1.59, common set 1.5.5 |
| Trace | B1.4, TL087–TL090, PPP U130–U140 and layout U054 |

## Contents

[Correction](#correction) · [Verification](#verification) · [Closure](#closure)

## Correction

The original name came from the display title and omitted the date. All tables now uses the CSV filename formatter with the purpose `All-Tables` and the `.xlsx` extension. Both formats use the slug of the PPP Code sheet Project Title, then Project Code when no title supplies a slug, and the local download date. The model keeps the title read from the Code sheet separately from the display title, which can fall back to the uploaded filename. [Filename formatter](../../../src/render.mjs) · [Specification §4](../../../../Dashboard-UI-Design-Spec.md)

## Verification

The source review began at approximately 15:48 SGT on 2026-12-11. Two isolated pinned builds produced SHA-256 `62e817291eaabafbbd07802e8fa90c7a5f66596fdc8ef55c8cfa566b2750fe0b`. The control workbook copies the original Excel package and clears only Code!B2. Its supplied filename differs from the Project Code, so a filename fallback would fail the check. [Build and fixture hashes](batch-1-naming-evidence/build-hashes.json)

| Check | Result |
|---|---|
| Project Title | Chromium downloaded `TWRP-C3B2_All-Tables_2026-12-11.xlsx` and `TWRP-C3B2_All-Tables_2026-12-12.xlsx` at 00:05 Singapore time on the two simulated dates. |
| Project Code fallback | With Code!B2 blank, Chromium downloaded `C3B2_All-Tables_2026-12-11.xlsx` and `C3B2_All-Tables_2026-12-12.xlsx`. |
| Workbook contents | All four downloaded files reopened with five sheets. The verification ran from 15:51:01 to 15:51:11 SGT on December 11. [Download evidence](batch-1-naming-evidence/browser-results.json) · [Probe](batch-1-naming-evidence/download-name-check.mjs) |
| Regression | All five PPP suites passed 322 checks. Pipeline harness passed 18. Layout Tier 3 passed 39 with five skips, including the revised filename and ZIP check. [Build suite](batch-1-naming-evidence/build-suite.log) · [Pipeline harness](batch-1-naming-evidence/pipeline-harness.log) · [Layout Tier 3](batch-1-naming-evidence/layout-tier-3.log) |

## Closure

H-08 is resolved, and all four Batch 1 findings have verified fixes. The original audit verdict stays with the frozen delivery. To reverse an approved rollback, revert the naming changes and restore the batch 2 standalone from its isolated build. [Finding register](../../PPP-Project-Audit-Workplan.md#finding-to-issue-register)
