# PPP T6.14 release decision

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-13 | Codex | Recorded the release hold for delivery 1.59.15 and the checks required to lift it. |

**Document ID** PPP-T614-REL-001. **Task status** Complete. **Audit verdict** FAIL. **Release decision** HOLD. **Decision owner** PPP project owner.

[Candidate](#candidate) · [Method and results](#method-and-results) · [Open findings and retests](#open-findings-and-retests) · [User confirmations](#user-confirmations) · [Release review](#release-review)

Hold delivery 1.59.15. On the 2,000-package test, the category filter took 585 ms at the 95th percentile from the checkbox change to the browser update. The approved limit is 250 ms. The end-to-end test also failed at 688 ms. The package totals were correct in both tests. The hold follows the [parent audit verdict criteria](../PPP-Project-Audit-Workplan.md#9-success-criteria).

## Candidate

| Item | Value |
|---|---|
| Source and handover commit | `0609c111b0551be7de0d8c6a2079f32b7071927b` |
| Original clean-build commit | `02d610f7ae836588e56e4a75725ae7144095231e` |
| Tested standalone | [Procurement-Dashboard.html](../../Procurement-Dashboard.html), delivery 1.59.15 |
| HTML SHA-256 | `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` |
| Supplied workbook SHA-256 | `67c43e84164d477849443ec16ff7db0e9d3ac10ea6584b5b830e5de23b41b9b1` |
| Shared versions | Common 1.6.2 and Welcome 1.5.2 |

## Method and results

On 13 December 2026, from 18:32 to 18:35 SGT, compared SHA-256 hashes for the current files, the two Git revisions and the retained build records. Checked the benchmark inputs, recalculated the browser-event result from the 20 samples and checked the open issue records. TL165 records this evidence review. The browser suites, harnesses and benchmarks below were run in their source tasks.

| Check | Result | Evidence |
|---|---|---|
| Candidate identity and reproducible build | Pass. The current HTML, both committed files, both T6.12 builds and the T6.13 handover build share one SHA-256. The workbook matches the handover checkout. | [T6.12, TL162](PPP-T6.12-Clean-Build-and-Harness.md) · [T6.13, TL164](PPP-T6.13-README-Folders-Handover.md) |
| Product suites and harnesses | Pass on the executed checks. The five suites passed 384 checks. The pipeline harness passed 18. Full layout passed 461 with zero failures and 71 skips per run. The T6.12 report records the skipped coverage. | [T6.12, TL162](PPP-T6.12-Clean-Build-and-Harness.md) · [T6.13, TL164](PPP-T6.13-README-Folders-Handover.md) |
| Handover and offline use | Pass. Both README files passed from the release checkout. Offline launch loaded 129 packages. The separate 2,000-package offline test verified filtering, exports and storage of preferences only. | [T6.13, TL164](PPP-T6.13-README-Folders-Handover.md) · [T6.11, TL161](PPP-T6.11-Offline-Privacy-Test.md) |
| Response time | Fail. Category filtering exceeded 250 ms at p95 in both probes. Load, search, PO Schedule navigation, CSV and Excel exports met their limits. | [T6.10, TL159–TL160](PPP-T6.10-Performance-Test.md) |
| Procurement decisions and user acceptance | Pending. The workbook and test results support the dashboard checks. The responsible users still need to confirm the business evidence and their workflows. | [T6.2–T6.5](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) |

## Open findings and retests

The [issue log](../../log/issue_log.md#priority-resolution-sequence) has three open findings. Role names identify the teams needed for review and retest.

| Issue | Finding and evidence | Owner | Action and retest |
|---|---|---|---|
| I-188 | The category filter exceeds the approved response limit. This blocks release. [T6.10, TL159–TL160](PPP-T6.10-Performance-Test.md) | PPP Development and QA | After an approved correction, repeat 20 category changes with the same 2,000-package register and benchmark method. Check p95 against 250 ms, verify the counts when the filter is applied and cleared, and repeat the five other measurements. |
| I-171 | The workbook has 19 missing PO numbers on rows with PO Actual, one pending confirmation on a row with PO Actual, 81 sequence warnings and one blank criticality. [Issue log](../../log/issue_log.md#priority-resolution-sequence) · [TL121](../../log/test_log.md) | Procurement, Engineering and Project Controls | Compare package IDs and PO evidence with the official PO register. Review the sequence warnings and criticality. Record accepted exceptions with owners and compare forecast receipt with approved construction need dates. Repeat the screen and export checks for corrected rows. |
| I-174 | The developer guidance gives different PO issuance rules in §§5.9 and 6. The delivered filter uses PO Actual. [Developer workplan](../../PPP-Dashboard-Workplan.md) · [TL123](../../log/test_log.md) | Procurement and PPP Development | Confirm the issuance rule with Procurement. Align the guidance and check the PO Issued KPI, Look-Ahead and CSV using packages with and without a valid PO Actual date. |

## User confirmations

| Task | Reviewer | Confirmation required |
|---|---|---|
| T6.2 | Project Controls | Identify the recorded forecasts and PO Plan substitutions in the dashboard and meeting exports. Verify that both counts cover all matching packages. |
| T6.3 | Procurement | Reconcile reported issuance with the official PO register, including the missing numbers and pending confirmation. |
| T6.4 | Procurement, Engineering and Project Controls | Confirm milestone sequence exceptions and compare forecast site receipt with approved construction need dates. |
| T6.5 | Buyer, expeditor and Project Controls | Walk through the next PO, late milestone and forecast change tasks. Record results and any help needed. |

## Release review

The project owner can review the hold after I-188 meets the approved limit and the responsible teams record the outstanding decisions. If the candidate changes, record the new hash and repeat the affected checks. Include any advisory the owner accepts in the next verdict. The completed T6.14 task records the decision. The follow-up workplan remains in progress.

This review updated the audit workplans, test log, update log and project knowledge. It preserved the earlier frozen audit verdict. The report links, task statuses, log references, knowledge schema and ten project folders passed validation. See TL165 and U416–U421. The results show that functional checks and the response-time check each need a separate acceptance result.
