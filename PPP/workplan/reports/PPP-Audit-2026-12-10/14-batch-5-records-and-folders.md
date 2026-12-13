# PPP Batch 5 records and folders

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Verified the Batch 5 record corrections, directory markers, and retention decisions. |

Document ID **PPP-AUDIT-B5**. Status **Complete** for I-167–I-169. The owner approved the scope on 2026-12-11. See the [Batch 5 workplan](../../PPP-Project-Audit-Workplan.md#fix-batch-5).

[Objective](#objective) · [Method and results](#method-and-results) · [Historical evidence](#historical-evidence) · [Closure](#closure)

## Objective

Align the active PPP records with delivery 1.59.5. Repair the issue table using dated evidence. Verify the five folder markers and the decision to retain existing archive, evidence, and entry-point paths.

## Method and results

On 2026-12-11, the directory markers and retention record were in place at 22:20 SGT. The workplan and issue edits followed at 22:21–22:22 SGT. Final verification finished at 22:25 SGT. The checks used the Batch 4 retest, dated project logs, Python 3.13, Python `jsonschema` 4.26.0, Git, and SHA-256. TL120 records the verification.

| Task | Check | Result |
|---|---|---|
| B5.1 | Compare the developer workplan and knowledge with the standalone, renderer, manifest, and prior test results. | Five sidebar routes, six themes, common 1.6.1, and Welcome 1.5.1 agree. P10 has nine completed tasks. The knowledge file passes schema validation. [Developer workplan](../../../PPP-Dashboard-Workplan.md) · [Batch 4 retest](13-batch-4-retest.md) |
| B5.2 | Recount statuses and IDs. Validate the nine fields, the open priority list, recovered references, and the historical text. | 92 unique active issue rows have nine fields. The counts are 69 resolved, 19 aligned, three open, and one not implemented. The 43 migrated legacy rows retain their original contents. Seven missing dates and 63 verified update or test references were added, including five that establish verification dates. [Issue log](../../../log/issue_log.md) |
| B5.3 | Check the ten standard directories, both historical Git links, current entry points, and retained files. | All ten directories exist. Both historical references resolve in commit `ba314a376c3ddbd0dc1cb2c74ca4622c65c5b79d`. All 116 tracked historical and test-output files checked retain their paths and bytes. The dashboard and workbook match the Batch 4 hashes. [Retention decision](../../../docs/folder-and-evidence-retention.md) · [Batch 4 hashes](batch-4-evidence/build-hashes.txt) |

The 116 retained tracked files comprise 99 under `test_output/`, 10 under `.backup/`, five under `arch/`, and two under `archive/`. The Phase G report lists its earlier inventory. The only new files used to keep the directories present are the five markers. The retention document is in `docs/`.

## Historical evidence

| Records | Verified source or remaining limit |
|---|---|
| I-140 and I-141 | Issue log revision 2.33 records discovery on 2026-12-03. U066 and TL037 record the changes and verification. |
| I-142 | The earliest dated verification is TL038 on 2026-12-03. U067 records the change. The original discovery date is unrecorded. |
| I-143–I-146 | The earliest dated verification is TL039–TL041 on 2026-12-04. U068–U070 record the changes. The original discovery dates are unrecorded. |
| I-147–I-155 | P10 task records, workplan revisions 1.83 and 1.84, and TL042–TL043 support closure. The original individual update log IDs are unrecorded. |
| I-101 | The issue row and developer workplan rev 1.59 contain the Chromium measurements. The original closure records that no update or test log entry was created. |

Use a dated source to establish the date and type of evidence. The report retains the source limits so that later reviews can distinguish the first dated verification from discovery. The [canonical log](../../../log/issue_log.md) preserves the original descriptions and closure text.

## Closure

- I-167, I-168, and I-169 are resolved for the approved Batch 5 scope.
- I-166 remains open for the 430 px label overlap. I-170 remains open for the UI evidence review. I-171 remains open for Procurement review.
- The prior records are in `PPP/test_output/batch-5/pre-fix/`. Restore those copies if the owner approves a reversal. Preserve superseded records and archive the new Batch 5 artifacts before removal.

This batch verifies project records and paths. It uses the existing Batch 4 browser results as delivery evidence.
