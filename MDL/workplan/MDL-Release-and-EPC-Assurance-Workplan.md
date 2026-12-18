# MDL release and EPC assurance workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.3 | 2026-12-18 | CodeBuddy (AI) | Held by owner decision. I-186 is DEFERRED. PDF conflicts and the 2026 calendar basis are recorded in Phase 1 report §12. |
| 1.2 | 2026-12-17 | CodeBuddy (AI) | Phase 1 evidence capture complete. Phase 1 is blocked by missing owner evidence under I-186. |
| 1.1 | 2026-12-17 | CodeBuddy (AI) | Corrected the earlier audit verdict to PASS after stale record alignment. |
| 1.0 | 2026-12-13 | Codex | Defined 14 tasks, decision owners and evidence for the Master Document List dashboard. |

**Document ID** MDL-WP-EPC-001 · **Status** HELD — I-186 DEFERRED BY OWNER. Phase 1 is PARTIAL. Phases 2 and 3 are Planned. · **Decision owner** MDL project owner

The owner requested this plan on 13 December 2026. The planning review began at 20:23 SGT. Approval to implement a correction belongs in its issue record. Record actual start and finish times in SGT for each phase and task when work begins.

[Object and scope](#object-and-scope) · [Baseline](#baseline) · [Phases](#phases) · [Task table](#task-table) · [Dependencies](#dependencies) · [Verification](#verification) · [Decision](#decision)

## Object and scope

Determine whether Document Control can use the Master Document List to issue a weekly progress report and identify the next overdue action. Reconcile active scope, issue dates, submission status, approval and working days against the accepted register and transmittals.

The [completed audit](MDL-Project-Audit-Workplan.md) and its PASS verdict apply to the earlier candidate. TL060 records 480 layout passes and 42 skips after common 1.6.2 adoption. Retest the earlier shell failure from TL058 and the remaining manual coverage. The [reader](../src/xlsx-reader.mjs) retains formula-cache metadata. The [pipeline](../src/pipeline.mjs) maps Code entries to discipline rows. The [renderer](../src/render.mjs) computes the filtered KPIs, matrix and overdue lists.

## Baseline

The planning review used the working files at Git base `0609c11`. Freeze the actual release commit, SHA-256 values, browser, dependencies, workbook revisions, reporting date and filters at execution. Record any local differences. Treat observations in [TL061](../log/test_log.md) as leads for verification.

| Input | Planning SHA-256 |
|---|---|
| [MDL-Dashboard.html](../MDL-Dashboard.html) | `891107fdc7cd95a1afba6b55d004bf6a67a68539398115fb55678a43969625d8` |
| Master Document List workbook | `25a142d49dd23877ab18d3635abeb07f713b8b5a61ef2a9dbc7b9ee6106d1ffb` |
| Document Submittal Log workbook | `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76` |

Both project folders contain identical copies of each workbook. The MDL application reads the Master Document List. Use the log as independent evidence. At the 13 December 2026 cutoff, the two source models shared 5,127 active sheet and row keys. MDL counted 242 issued rows. Sub counted 215 plan rows with linked submission evidence. All 215 matched the MDL issued set. Of the 27 MDL-only rows, 26 had ambiguous document numbers and one had no corresponding log number. Document Control must verify these links against transmittals. Sub loaded 351 submission records, with 289 unique-plan matches, 46 orphan records and 16 ambiguous records. These counts describe this input pair. Recalculate them for each candidate.

## Phases

Phase 1 is PARTIAL. The owner deferred I-186 and held this workplan on 2026-12-18. Phases 2 and 3 are planned. Complete the evidence listed for each milestone and log open dependencies before the next decision.

| Phase | Tasks | Scope | Lead | Start condition | Deliverable | Risk and control |
|---|---|---|---|---|---|---|
| 1 | 01–05 | EPC evidence | Document Control and discipline leads | After baseline capture | Signed register sample, date calculations and user decisions | Stale revisions can distort progress. Match issue purpose, revision, transmittal and cutoff first. |
| 2 | 06–11 | Operational assurance | QA and Project Controls | After sample selection | Browser cases, reconciliation, timed runs and export comparisons | Filters can conceal omissions. Compare source keys before and after every filter. |
| 3 | 12–14 | Release | QA and project owner | After phase 2. Run 12–13 with engineering checks and use the engineering result for 14. | Clean builds, handover and dated verdict | A rebuilt file can differ. Repeat affected checks against the exact handover hash. |

Write one report per phase as `MDL-EPC-Phase-<number>.md`. Use [developer guidance](../MDL-Dashboard-Workplan.md) for business definitions. Record the actual results, signed exceptions and links to test evidence in the task table. Phase 1 evidence is in `reports/MDL-EPC-Phase-1.md`. It is PARTIAL under I-186.

## Task table

| ID | Audit | Status | Acceptance evidence | Issue or prior evidence | Tests |
|---|---|---|---|---|---|
| MDL-EPC-01 | Active register | PARTIAL — blocked | Recount by discipline, sheet and row. Include a blank Stage with a document number. Check Deleted, Void and Superseded under default and explicit filters. Explain every difference from the signed register. | I-186 | TL065 |
| MDL-EPC-02 | First issue and revision | PARTIAL — blocked | Compare first actual issue, forecast, plan and current revision with dated transmittals. For a reissue retain the original first issue. Record mismatched, withdrawn, missing and duplicate numbers by source row. | I-186 | TL065 |
| MDL-EPC-03 | Status and approval | PARTIAL — blocked | Test SUR independently of APP, AWC, REJ and NAP. Verify an approval without valid issuance evidence, a formula error and a missing cache against I-119 and I-120. Record the reason for each overlap or Record Error. | I-119, I-120, I-186 | TL065 |
| MDL-EPC-04 | Overdue clocks | PARTIAL — blocked | Independently count first issue, REJ or RTR resubmission and client review. Compare forecast precedence, allowed days and one day beyond. Check weekends and the approved calendar. Obtain a ruling on missing durations under I-184. | I-184, I-186 | TL065 |
| MDL-EPC-05 | Decision walkthrough | BLOCKED | Have the controller identify the latest issued revision, a discipline lead identify the next overdue action, and Project Controls explain the issue curve and a vendor-data dependency. Check issue purpose and required date against project records. | I-186 | — |
| MDL-EPC-06 | UI and access | Planned | Exercise the discipline matrix, grid, pinned headers and issue curve by keyboard and pointer in all six themes. At 880/881 and 1559/1560 px check KPI widths, labels and focus. Revisit I-176 through I-182. | TL060 | — |
| MDL-EPC-07 | Meeting exports | Planned | Filter a discipline, sort, hide columns and page past row 200. Reopen CSV and XLSX. Verify full filtered IDs, column order, totals and matrix values. Compare chart image and print with the selected period. | I-181 | — |
| MDL-EPC-08 | Recovery | Planned | Try a wrong title, missing Code mapping, empty formula cache and corrupt file. Load a second project then restore the first. Verify visible diagnostics, updated title and clean filters. | — | — |
| MDL-EPC-09 | Cross-register evidence | Planned | Trace each planned row to a discipline sheet, revision and transmittal. Deliver both directions of the difference list with causes, correction owner and signed exceptions. Recount unmatched and ambiguous groups separately. | TL061 | — |
| MDL-EPC-10 | Capacity and response | User confirmation required | Measure load, discipline filter, all-column search, expanded matrix, page change and export. Include a large discipline and a full-register selection. | — | — |
| MDL-EPC-11 | Offline handling | Planned | Launch the HTML from disk with networking disabled. Load, filter, export and reopen the same profile. Check requests, browser storage and recovery. Retain approved preferences only. | — | — |
| MDL-EPC-12 | Build and harness | Planned | Run the verification sequence on the recipient revision. Compare both rebuilds, embedded versions, suite results and independent tier runs. Resolve unexplained differences and supply evidence for manual items. | TL058, TL060 | — |
| MDL-EPC-13 | Recipient handover | Planned | Use a clean checkout. Verify the workbook, HTML, instructions, folder layout, help, test dependencies and reproducible commands without local-only files. | — | — |
| MDL-EPC-14 | Release decision | Planned | Compile a dated decision with exact input hashes, outstanding issues, accepted exceptions and signatures. Refer to the engineering verdict and give each blocking condition an owner and retest. | — | — |

## Dependencies

- Document Control supplies the approved register and transmission history at a common cutoff. Engineering confirms the revision, purpose, response owner and action due. Project Controls supplies the approved schedule, calendar and required dates. Identify which inputs require external records.
- Coordinate task 09 with [Sub assurance](../../sub/workplan/Sub-Release-and-EPC-Assurance-Workplan.md#task-table). Compare sheet and row within a frozen workbook. Across revisions use the document number and revision with a controlled cross-reference. Classify truncation, duplicates, missing records and timing differences. Investigate source differences before changing counts.
- For task 05, record each role, scenario, answer, assistance, wrong decision and review date. Attach sign-off or identify the missing evidence. For task 10, agree peak volume, workstation and per-operation time limits with the owner before scoring. Use a real baseline and synthetic growth case. Record median and p95 over 20 runs, including sample counts and calculation accuracy.
- Coordinate the [engineering audit](MDL-Software-Engineering-Audit-Workplan.md#task-table) in parallel with evidence collection. Task 14 uses MDL-SE-32. A failed mandatory check permits an early hold while other evidence stays open.

## Verification

Work from the repository root in an isolated recipient checkout. Record Node and npm versions. Install the locked browser dependencies in `harness-layout/` with `npm ci` and `npx playwright install chromium`. Return to the root. Save the delivered hash and repeat the build twice, comparing both outputs with the original. Verify direct file launch with the network disabled.

```sh
node MDL/build.mjs
node MDL/test/test_pipeline.mjs
node MDL/test/test_grid.mjs
node MDL/test/test_shell.mjs
node MDL/test/test_render.mjs
node common/test/tokens.test.mjs
node common/test/welcome.test.mjs
node harness-pipeline/harness.mjs --subproject mdl
node harness-layout/harness.mjs --dashboard mdl
node harness-layout/harness.mjs --dashboard mdl --tier 1
```

Repeat full layout three times in total and run tiers 2–8 individually using the last command. Record commands, exit codes, browser errors, failures, advisories, skips and manual checks separately. Match skipped checks to [UI requirements](../../Dashboard-UI-Design-Spec.md) and capture direct evidence where applicable. Reuse a run across plans only if candidate, inputs, environment and scope match.

Keep fixtures in `test_output/` or temporary storage, permanent tests in `test/` and phase reports in `workplan/reports/` under `MDL/`. For any approved shared change, rebuild and verify every affected dashboard or document its retained version. Record each result in the [test log](../log/test_log.md), revisions in the [update log](../log/update_log.md) and defects in the [issue log](../log/issue_log.md). Update [knowledge](../knowledge.json) and validate it against the [schema](../../config/schemas/knowledge_base_schema.json). Include candidate hashes, expected and actual values, reproducible steps, owner, task and retest IDs in each report. Check folders, test placement and output retention at phase close.

## Decision

The project owner records the decision against the exact HTML hash. **FAIL** and hold for a confirmed blocker, an open High or Critical defect, or a failed mandatory criterion. **INCOMPLETE** and hold when required evidence is missing and no confirmed blocker determines failure. **PASS WITH ADVISORY** requires recorded owner acceptance of each residual advisory. **PASS** requires verified business figures, passing applicable checks and aligned records. Record the owner, rationale and review date for every exception.

Use a separate approved change for each correction. Preserve original inputs and evidence. If a run fails, stop dependent checks and restore the saved candidate in the isolated checkout. Archive superseded reports and retain prior decisions. Repeat affected checks after any change. A finding in another project affects this verdict only when it changes this delivery, its inputs or the validity of its evidence.
