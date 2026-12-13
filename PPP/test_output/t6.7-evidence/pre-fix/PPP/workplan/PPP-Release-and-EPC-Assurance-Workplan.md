# PPP release and EPC assurance workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.17 | 2026-12-12 | Codex | Closed T6.6 after PPP and Sub passed the final assertion 45 retest. |
| 1.16 | 2026-12-12 | Codex | Restored T6.6 to Partial after the clause 45 correction and recorded I-182. |
| 1.15 | 2026-12-12 | Codex | Completed T6.6 after the I-170 clause-by-clause evidence review. |
| 1.14 | 2026-12-12 | Codex | Recorded the verified I-181 pager-button fix in delivery 1.59.13. |
| 1.13 | 2026-12-12 | Codex | Recorded the verified I-166 month-label fix in delivery 1.59.12. |
| 1.12 | 2026-12-12 | Codex | Recorded the verified I-177–I-179 fixes in delivery 1.59.11. |
| 1.11 | 2026-12-12 | Codex | Recorded approval to fix I-177, I-178 and I-179 under T6.6. |
| 1.10 | 2026-12-12 | Codex | Recorded the T6.6 audit, three open findings and remaining verification. |
| 1.9 | 2026-12-12 | Codex | Marked T6.2 through T6.5 as requiring user confirmation. |
| 1.8 | 2026-12-12 | Codex | Recorded the single-line I-173 note in delivery 1.59.10. |
| 1.7 | 2026-12-12 | Codex | Clarified that I-173 counts packages across all chart periods. |
| 1.6 | 2026-12-12 | Codex | Recorded the explicit forecast date range in delivery 1.59.8. |
| 1.5 | 2026-12-12 | Codex | Added a Status column for all 14 audit tasks. |
| 1.4 | 2026-12-12 | Codex | Recorded the I-173 retest and the remaining T6.2 reviewer walkthrough. Made the I-172 closure explicit. |
| 1.3 | 2026-12-12 | Codex | Recorded owner approval for the I-173 chart and export note. |
| 1.2 | 2026-12-12 | Codex | Closed T6.1 after the I-172 retest on delivery 1.59.6. |
| 1.1 | 2026-12-12 | Codex | Recorded owner approval for the I-172 correction and regression checks. |
| 1.0 | 2026-12-12 | Codex | Established 14 follow-up audit tasks and linked the discovery checks and open issues. |

**Document ID** PPP-WP-EPC-001. **Status** In progress. T6.1 complete. T6.6 complete. I-170 is aligned. T6.2 through T6.5 require user confirmation. On 12 December 2026 the owner requested the planning and issue records. **Decision owner** PPP project owner.

[Scope and dependencies](#scope-and-dependencies) · [Task table](#task-table) · [Execution and reporting](#execution-and-reporting)

## Scope and dependencies

Determine whether a buyer, an expeditor and a project controls lead can use the delivered Procurement Package Plan for a weekly EPC review. Trace workbook values through the reader, validation rules, dashboard and exports. Use the [parent audit](PPP-Project-Audit-Workplan.md#release-and-epc-follow-up), [developer workplan](../PPP-Dashboard-Workplan.md), [project knowledge](../knowledge.json), [UI specification](../../Dashboard-UI-Design-Spec.md) and [active issue queue](../log/issue_log.md#priority-resolution-sequence).

Before execution, identify the candidate source revision, delivered HTML and workbook hashes, shared-module pins, browser and reporting date. Use Phase A's procedure. Record any working files absent from the candidate checkout. Procurement supplies the PO register and vendor records. Project Controls supplies the approved schedule and construction need dates. Identify the revision and reporting date of each source. Record unavailable evidence and the affected package or decision.

## Task table

TL121–TL124 document discovery and planning checks. Record execution test IDs and report links against each task when evidence is available.

| ID | Additional audit | Status | Builds on | Check and acceptance evidence | Issue |
|---|---|---|---|---|---|
| T6.1 | PO look-ahead dates | **Complete** | C, F | Compare workbook, screen and CSV package IDs at month-end, leap day and year-end for each supported horizon. Include the last eligible date and exclude the next day. Rechecked all five horizons and the three March packages from TL121. See TL125–TL127. | **I-172 closed (Aligned)** · [Retest report](reports/PPP-I-172-PO-Look-Ahead-Retest.md) |
| T6.2 | Forecast reliability | **User confirmation required** | F | Count recorded forecasts and plan-date substitutions independently. Ask a reviewer to identify both counts from the dashboard and the exported meeting pack. Record what each output communicates. Product fix verified in TL131–TL132. The single-line note counts packages across all months using the active filters. The project controls walkthrough remains pending. | I-173 product fix aligned · [Retest report](reports/PPP-I-173-Forecast-Note-Retest.md) |
| T6.3 | PO issuance evidence | **User confirmation required** | F, G | Reconcile PO Actual, number and status against the PO register. Review the 19 missing numbers and the package pending confirmation. Trace the agreed rule through developer guidance, KPI, look-ahead and exports. | I-171, I-174 |
| T6.4 | EPC milestone sequence and site need | **User confirmation required** | F | Procurement and Engineering review both sequence-warning groups. Record each accepted exception or correction and its owner. Trace a sample of long-lead packages from requisition through PO, vendor-data approval, factory acceptance test and site receipt. Compare forecast receipt with the construction need date. | I-171 |
| T6.5 | User tasks | **User confirmation required** | F | Observe a buyer finding the next PO, an expeditor finding a late milestone and its owner, and a project controls lead explaining a forecast change. Record success, help needed and incorrect decisions for each role. | — |
| T6.6 | UI readability and accessibility | **Complete** | D, E, Batch 4 | Reconciled the 28 originally partial clauses with later evidence. The two failed clauses passed their retests. Clause 45 failed the first review. I-182 fixed the Welcome box height. PPP, MDL and Sub passed the shared Welcome check. TL133–TL149. | I-170 aligned. I-166, I-181 and I-182 aligned. [I-182 retest](reports/PPP-I-182-Welcome-Box-Height-Retest.md) · [I-170 review](reports/PPP-I-170-Evidence-Review.md) · [I-181 retest](reports/PPP-I-181-Pager-Height-Retest.md) · [I-166 retest](reports/PPP-I-166-Month-Label-Retest.md) |
| T6.7 | Meeting exports | **Planned** | F, batches 1 and 3 | Apply a known filter. Reopen CSV and Excel, inspect chart image and PDF, and paste from the native clipboard. Compare IDs and totals where present. Verify cutoff, scope, labels and legibility in the applicable outputs. | — |
| T6.8 | Workbook recovery | **Planned** | C, F, batches 2 and 4 | Load a corrupt file, a valid file and a second project. Check error visibility, recovery, package IDs, filters and warnings after each step. | — |
| T6.9 | Code quality | **Planned** | C, F | Trace date arithmetic, issuance, filters and export rules across the reader, pipeline, renderer and delivery. Inspect duplicate logic and silent failures. Record affected callers, observed impact and a regression case for each confirmed defect. | I-172, I-174 |
| T6.10 | Performance | **Planned** | C, F | Agree a representative large register and response limits with the owner before testing. Record hardware, package count and load, filter, navigation and export timings across repeated loads. Compare with the agreed limits. | — |
| T6.11 | Offline use and privacy | **Planned** | B, F | Disable network access. Open, load, filter and export from disk. Inspect requests and browser storage before load and after close and reopen. Identify any retained workbook data and distinguish it from saved display preferences. | — |
| T6.12 | Clean build and harness runs | **Planned** | A–D, Batch 4 | Use locked dependencies in a clean checkout. Compare two build hashes with the intended delivery. Run all five PPP suites and both PPP harnesses. Reconcile the prior 71 layout skips. Identify every applicable check requiring other evidence. | I-175 |
| T6.13 | README, folders and handover | **Planned** | G, Batch 5 | Give a new user only the delivered checkout and README. Verify offline launch, workbook selection, build and test instructions, ten required directories, retained evidence and links. List missing files or instructions. | I-176 |
| T6.14 | Release decision | **Planned** | H | Name the tested HTML hash. Link each finding to its evidence, owner and retest. Apply the parent workplan's verdict criteria and publish the release or hold decision with outstanding dependencies. | All open findings |

## Execution and reporting

On 12 December 2026 the owner approved the T6.6 fixes for I-177, I-178 and I-179. Update the PPP renderer and standalone to hide CSV actions for empty tables, match split-table widths by shared column identifiers, and show PO chart focus details after the browser scrolls to the chart. Add regression checks in the standalone suite. Compare the retest with TL133–TL135 and retain the previous delivery for comparison.

On 12 December 2026 the owner approved I-166. Update `src/render.mjs` to remove month labels when their measured text boxes collide. Add an I-166 assertion to the standalone suite. Rebuild delivery 1.59.12 and compare two build hashes. Run the standalone suite, four PPP suites, common suites and both PPP harnesses. Retain the previous files in `test_output/i-166-fix-evidence/pre-fix/`. See TL139–TL142 and the [I-166 retest](reports/PPP-I-166-Month-Label-Retest.md).

On 12 December 2026 the owner approved I-181. Change `.pager button` to 32 px. Add a named assertion for `#vPrev` and `#vNext`. Rebuild delivery 1.59.13 and compare two build hashes. Retain the previous files in `test_output/i-170-evidence/i181-pre-fix/`. See TL143–TL145 and the [I-181 retest](reports/PPP-I-181-Pager-Height-Retest.md).

On 12 December 2026 the owner approved the I-170 evidence review. Review all 18 partial clauses against the Phase E matrix, later retests and targeted browser probes. Raise any new defect as a separate issue. Record one outcome for each clause. Close I-170 after the review. See TL146, the [I-170 review](reports/PPP-I-170-Evidence-Review.md), and the retained evidence in `test_output/i-170-evidence/`.

On 12 December 2026 the owner corrected the clause 45 outcome. T6.6 stayed Partial. The owner approved I-182. Shared C-18 added `height:100%` to `.cw-box`. Welcome 1.5.2 and common 1.6.2 were released. Harness I185 fixed MDL theme-control contrast. Rebuild PPP, MDL and Sub. PPP and Sub passed the final assertion 45 retest. See TL147–TL149 and the [I-182 retest](reports/PPP-I-182-Welcome-Box-Height-Retest.md).

On 12 December 2026 the owner approved the T6.2 note below the PO Schedule legend and in chart image and print exports. The owner clarified the scope. The note counts the packages that match the active filters across all months. Update the renderer, standalone, regression suite and audit records. Compare the counts with the workbook and verify layout and export behavior.

On 12 December 2026 the owner authorized I-172. T6.1 clamps the date to the last day of the target month when the original day is unavailable. The correction updates the renderer, standalone delivery and regression suite. Verify the view and CSV with the same package set and keep the earlier delivery in the audit evidence for comparison.

| Phase and sequence | Lead and dependencies | Milestone and deliverable |
|---|---|---|
| 1. Procurement, T6.1–T6.4, after candidate identification | Procurement, Engineering and Project Controls | Report package-level expected and observed values, source revisions, exceptions and owners. |
| 2. User and software checks, T6.5–T6.11, on the identified candidate | PPP development, QA and the three user roles. Use the Phase 1 cases. | Report user outcomes, browser and viewport details, error paths, export samples and measured timings. |
| 3. Release and handover, T6.12–T6.14, after any approved corrections | Release owner and QA. Obtain the recipient checkout and decision on outstanding findings. | Report build hashes, harness and manual results, handover gaps and the dated readiness verdict. Repeat affected checks if the candidate changes. |

Use the [existing verification commands](PPP-Project-Audit-Workplan.md#verification-commands) and [Batch 4 results](reports/PPP-Audit-2026-12-10/13-batch-4-retest.md) for comparison. The [Batch 5 report](reports/PPP-Audit-2026-12-10/14-batch-5-records-and-folders.md) identifies the retained paths.

For each phase, record start and end times in Singapore time. Write a report in `PPP/workplan/reports/`, enter each run in the test log, and link each verified finding to its canonical issue. Record passed, failed, skipped and blocked cases separately. Missing vendor or site evidence leaves the corresponding conclusion open. If the build differs from the tested delivery, identify the changed inputs before reusing results. Correct a planning error by revising the linked records and preserving their history.
