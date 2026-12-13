# PPP release and EPC assurance workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.33 | 2026-12-13 | Codex | Linked the supplementary engineering checks and next verdict. |
| 1.32 | 2026-12-13 | Codex | Completed T6.14 and recorded the release hold with open findings and retests. |
| 1.31 | 2026-12-13 | Codex | Closed T6.13 after both README files and the corrected sequence passed from the release commit. |
| 1.30 | 2026-12-13 | Codex | Corrected the T6.13 harness working directory after the release-commit attempt. |
| 1.29 | 2026-12-13 | Codex | Reopened T6.13 after the release-commit and README directory-step gaps. |
| 1.28 | 2026-12-13 | Codex | Closed T6.13 after the recipient checkout passed and the PPP handover README was added. |
| 1.27 | 2026-12-13 | Codex | Closed T6.12 after the clean build, suite and harness runs passed with locked Playwright 1.64.1. |
| 1.26 | 2026-12-12 | Codex | Closed T6.11 after the offline workflow and persistent-profile checks passed. |
| 1.25 | 2026-12-12 | Codex | Recorded the benchmark result and I-188 category filter finding. |
| 1.24 | 2026-12-12 | Codex | Recorded the owner-approved T6.10 response-time limits and benchmark method. |
| 1.23 | 2026-12-12 | Codex | Added the verified synthetic T6.10 register. |
| 1.22 | 2026-12-12 | Codex | Verified and aligned the five T6.9 fixes in delivery 1.59.15. |
| 1.21 | 2026-12-12 | Codex | Recorded approval to fix I-183 through I-187 and run their regression checks. |
| 1.20 | 2026-12-12 | Codex | Completed the T6.9 source audit and recorded five open findings. |
| 1.19 | 2026-12-12 | Codex | Closed T6.8 after the corrupt, valid, mock project and valid recovery sequence passed. |
| 1.18 | 2026-12-12 | Codex | Closed T6.7 after the filtered CSV, XLSX, PNG, PDF and native clipboard checks passed. |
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

**Document ID** PPP-WP-EPC-001. **Status** In progress. T6.1 and T6.6–T6.9 are complete. T6.10 is partial. T6.11–T6.14 are complete. T6.2 through T6.5 require user confirmation. T6.14 placed delivery 1.59.15 on hold. On 12 December 2026 the owner requested the planning and issue records. **Decision owner** PPP project owner.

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
| T6.7 | Meeting exports | **Complete** | F, batches 1 and 3 | Applied `Construction Work Package` and `V-26`. Reopened five CSV files and the XLSX workbook. Menu CSVs match panel CSVs. XLSX has five sheets with no nested detail. CSV and XLSX rows, issue ID and totals match. Chart PNG and native clipboard are pixel-identical. Print labels and chart text are legible. TL150. | No defect. [T6.7 report](reports/PPP-T6.7-Meeting-Exports.md) |
| T6.8 | Workbook recovery | **Complete** | C, F, batches 2 and 4 | Reused the corrupt fixture and built a mock second project from the baseline. The corrupt file was rejected with a visible reason. The renamed baseline recovered with 129 packages, ID `MR-PM-0007`, category count 5 and one V-20 warning. Load Workbook returned the picker. The mock project showed `T6.8 Mock Project`, `MOCK-T68`, ID `MOCK-MR-PM-0007`, category count 5 and the same warning. A final baseline reload restored the baseline values. No page errors. TL151. | No defect. [T6.8 report](reports/PPP-T6.8-Workbook-Recovery.md) |
| T6.9 | Code quality | **Complete** | C, F | Traced dates, issuance, filters, exports and diagnostics across source and delivery. Reproduced five defects and recorded a regression case for each. TL152–TL154. | I-183–I-187 aligned. I-174 remains under T6.3. [T6.9 audit](reports/PPP-T6.9-Code-Quality-Audit.md) · [Fix retest](reports/PPP-T6.9-Code-Quality-Fix-Retest.md) |
| T6.10 | Performance | **Partial** | C, F | Recorded the response limits and ran 20 samples on the [2,000-package register](../test_output/t6.10-evidence/PPP-Mock-Performance-Register-2000.xlsx). Five operations passed. Category filtering measured 688 ms at p95 and 585 ms in a browser-event probe against the 250 ms limit. TL159–TL160. | I-188 open. [T6.10 report](reports/PPP-T6.10-Performance-Test.md) |
| T6.11 | Offline use and privacy | **Complete** | B, F | Loaded, filtered and exported the synthetic register offline. No remote requests or saved workbook data appeared in the inspected browser storage. The same profile reopened at the picker and retained preferences. TL161. | No defect. [T6.11 report](reports/PPP-T6.11-Offline-Privacy-Test.md) |
| T6.12 | Clean build and harness runs | **Complete** | A–D, Batch 4 | Cloned commit `02d610f` into a clean checkout with Node 20.20.2, Playwright 1.64.1 and Chromium 156.0.8078.4. Both builds matched `bd9c89e`. The five suites passed 37, 71, 31, 129 and 116 checks. The pipeline harness passed 18. Three full layout runs each passed 461 with zero failures and 71 skips. All eight tiers passed. The 72-entry register differs by the resolved Tier 6 hover skip. TL162. | I-175 aligned. [T6.12 report](reports/PPP-T6.12-Clean-Build-and-Harness.md) |
| T6.13 | README, folders and handover | **Complete** | G, Batch 5 | The release commit contains both README files. Commit `02d610f` has all ten folders, five markers, the retention record and the Batch 5 report. The HTML opened offline, loaded 129 packages and rebuilt to `bd9c89e`. README 1.2 starts in `PPP/`, returns from dependency setup, runs the harnesses from the repository root and returns to `PPP/`. The five suites passed 37, 71, 31, 129 and 116. The pipeline harness passed 18. Full layout passed 461 with 0 failures and 71 skips; Tier 1 passed 25 with 1 skip. 55 relative links resolve. TL163–TL164. | I-176 and I-189 aligned. [T6.13 report](reports/PPP-T6.13-README-Folders-Handover.md) |
| T6.14 | Release decision | **Complete** | H | On 13 December 2026, reviewed delivery 1.59.15, HTML SHA-256 `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819`. Verdict **FAIL**. Release **HOLD**. The report records the evidence, owners, retests and pending user confirmations. TL165. | I-188 blocks release. I-171 and I-174 require review. [T6.14 report](reports/PPP-T6.14-Release-Decision.md) |

## Execution and reporting

The [Batch 7 workplan](PPP-Software-Engineering-Audit-Workplan.md#task-table) extends T6.9 and links T6.10 to T7.21. T7.9 covers the new I-190 evidence. T7.32 will use the T6.2–T6.5 decisions and verified retests to reassess the hold recorded in T6.14.

T6.10 uses the 2,000-package synthetic register. The owner accepted the response limits on 12 December 2026. Use the 95th percentile of 20 offline Chromium samples on the audit workstation. The limits are 4 s for workbook load, 250 ms for search or category filtering, 350 ms for PO Schedule navigation, 1 s for CSV and 2 s for Excel export. Measure load from file selection to the visible dashboard. Record the workstation and delivery hash with the results.

On 12 December 2026 the owner approved the five T6.9 fixes. Update the reader, pipeline, renderer, standalone and focused regression checks. Use the [audit reproduction cases](reports/PPP-T6.9-Code-Quality-Audit.md#results) for acceptance. The supplied workbook and both PPP harnesses passed on delivery 1.59.15. The previous delivery was copied for comparison. See TL155–TL157.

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
