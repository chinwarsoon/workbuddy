# PPP audit fix batch 2 — Cached Excel formula errors

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded the H-04 fix and the cached error and blank control retests. |

| Record | Value |
|---|---|
| ID | PPP-AUDIT-BATCH-2 |
| Status | Complete. H-04 and I-160 verified. |
| Approval | The owner approved H-04 on 2026-12-11. |
| Delivery | File revision 1.59.2, application version 1.59, common set 1.5.5 |
| Trace | B2.1, TL083–TL086 and U119–U129 |

## Contents

[Correction](#correction) · [Verification](#verification) · [Closure](#closure)

## Correction

Current-source inspection at 15:37 SGT confirmed that the XLSX reader returned null for cells with Excel type `e`. The pipeline therefore received no token to count and the dashboard skipped the fatal W-FORMULA notice. The reader now returns cached XML values that match the existing §3.8.4 error-token predicate. The pipeline retains responsibility for reporting and normalizes both a recognized token and a blank cell to absent. The fixture includes a native `NA()` formula with cached `#N/A` and a blank cell. [Reader](../../../src/xlsx-reader.mjs) · [Regression fixture](../../../test/fixtures/cached-excel-error.xlsx) · [Phase F finding](06-procurement-and-browser.md)

## Verification

| Check | Result |
|---|---|
| Pinned build | Two isolated builds produced SHA-256 `fce4a544251e7eb5d01093970840471b7f9e8718723b16a00336d92681659958`. The retained common files match the verified Phase B hashes. [Build manifest](batch-2-evidence/build-hashes.json) |
| Unit and integration suites | All five PPP suites passed, 322 checks total. The edges suite passed 25. The reader regression checks token preservation, identical absent states and one fatal column notice for the token. [Edges](batch-2-evidence/edges.log) · [Built artifact suite](batch-2-evidence/build-suite.log) |
| PPP pipeline harness | 18 passed, zero failed and zero manual checks. [Harness output](batch-2-evidence/pipeline-harness.log) |
| Offline browser pair | From 15:41:06 to 15:41:12 SGT, loaded the Phase F workbook with cached `#N/A` in `PPP!V2` and an otherwise identical copy with that cell blank. The error variant produced one fatal `W-FORMULA` for PO Forecast Date (col V), 1 of 129 cells. The blank produced zero. Both loaded offline with identical six KPIs and 92 chart points, zero page errors and zero HTTP(S) requests. [Browser evidence](batch-2-evidence/browser-results.json) · [Probe](batch-2-evidence/formula-check.mjs) |

## Closure

H-04 is resolved on the rebuilt delivery. All four High findings from the original audit now have verified fixes. The original audit verdict applies to the frozen delivery. The audit register retains the other findings and verification gaps for a new readiness decision. To roll back an approved reversal, restore the batch 1 standalone and revert the reader and regression changes. [Finding register](../../PPP-Project-Audit-Workplan.md#finding-to-issue-register)
