# Sub release and EPC assurance workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.1 | 2026-12-13 | Codex | Linked the Sub project audit and clarified the decision sequence. |
| 1.0 | 2026-12-13 | Codex | Defined 14 tasks, decision owners and evidence for the Document Submittal Log dashboard. |

**Document ID** SUB-WP-EPC-001 · **Status** Planned, awaiting execution approval · **Decision owner** Sub project owner

The [Sub project audit](Sub-Project-Audit-Workplan.md#6-dependencies-and-related-tasks) coordinates the shared evidence. SUB-EPC-14 uses the Phase H project recommendation and the SUB-SE-32 engineering verdict for the release decision.

The owner requested this plan on 13 December 2026. The planning review began at 20:23 SGT. Approval to implement a correction belongs in its issue record. Record actual start and finish times in SGT for each phase and task when work begins.

[Object and scope](#object-and-scope) · [Baseline](#baseline) · [Phases](#phases) · [Task table](#task-table) · [Dependencies](#dependencies) · [Verification](#verification) · [Decision](#decision)

## Object and scope

Determine whether Document Control and Engineering can use the two registers for a weekly review of coverage, overdue responses and resubmissions. Verify the relationship between planned documents, distinct document numbers and individual revision records.

The [closeout](Sub-Closeout-Documentation-Workplan.md) covered records. TEST-065 recorded a server prerequisite. The later [Tier 7 retest](../../PPP/workplan/reports/PPP-I-182-Welcome-Box-Height-Retest.md) exercised the served page. Recheck the full candidate. The [controller](../engine/dashboard.js) accepts a workbook pair. The [pipeline](../engine/pipeline.js) applies the [contract](../config/pipeline_contract.json) and links rows. The [renderer](../engine/render.js) derives the cards and C1–C4 views. The [writer](../engine/xlsx-writer.js) supplies the meeting workbook.

## Baseline

The planning review used the working files at Git base `0609c11`. Freeze the actual release commit, SHA-256 values, browser, dependencies, workbook revisions, reporting date and filters at execution. Record any local differences. Treat observations in [TEST-068](../log/test_log.md) as leads for verification.

| Input | Planning SHA-256 |
|---|---|
| [TWRP C3B2 - Document Submittal Dashboard.html](../TWRP%20C3B2%20-%20Document%20Submittal%20Dashboard.html) | `f5978f1d1325c46777f0236a56fb117cc92870b7efcf273e02b2b6e43a90b03e` |
| Master Document List workbook | `25a142d49dd23877ab18d3635abeb07f713b8b5a61ef2a9dbc7b9ee6106d1ffb` |
| Document Submittal Log workbook | `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76` |

Both project folders contain identical copies of each workbook. The Sub application reads both files. Classify each by Dashboard Title before joining. At the 13 December 2026 cutoff, the two source models shared 5,127 active sheet and row keys. MDL counted 242 issued rows. Sub counted 215 plan rows with linked submission evidence. All 215 matched the MDL issued set. Of the 27 MDL-only rows, 26 had ambiguous document numbers and one had no corresponding log number. Document Control must verify these links against transmittals. Sub loaded 351 submission records, with 289 unique-plan matches, 46 orphan records and 16 ambiguous records. These counts describe this input pair. Recalculate them for each candidate.

## Phases

All phases are planned. Complete the evidence listed for each milestone and log open dependencies before the next decision.

| Phase | Tasks | Scope | Lead | Start condition | Deliverable | Risk and control |
|---|---|---|---|---|---|---|
| 1 | 01–05 | EPC evidence | Document Control and discipline leads | After baseline capture | Signed register sample, date calculations and user decisions | Stale revisions can distort progress. Match issue purpose, revision, transmittal and cutoff first. |
| 2 | 06–11 | Operational assurance | QA and Project Controls | After sample selection | Browser cases, reconciliation, timed runs and export comparisons | Filters can conceal omissions. Compare source keys before and after every filter. |
| 3 | 12–14 | Release | QA and project owner | After phase 2. Run 12–13 with engineering checks and use the engineering result for 14. | Clean builds, handover and dated verdict | A rebuilt file can differ. Repeat affected checks against the exact handover hash. |

Write one report per phase as `Sub-EPC-Phase-<number>.md`. Use [developer guidance](Sub-Dashboard-Workplan.md) for business definitions. Record the actual results, signed exceptions and links to test evidence in the task table.

## Task table

| ID | Audit | Status | Acceptance evidence | Issue or prior evidence | Tests |
|---|---|---|---|---|---|
| SUB-EPC-01 | Pair and scope | Planned | Read both Dashboard Titles and register revisions. Load in both orders and with renamed files. Recount the plan from the MDL, retaining blank stages and excluding missing numbers and excluded stages. Reconcile the 60 blank-number rows in the planning input. | — | — |
| SUB-EPC-02 | Document linkage | User confirmation required | Trim and uppercase the key. Test a unique match, duplicate across disciplines, orphan and issued document absent from the log. Trace V-26, V-29, V-34 and W-MDL-LOG-MISMATCH. Keep ambiguous rows out of unique coverage. Compare the current first-match discipline with §3.3 for conflicting duplicates. Confirm the I133 orphan label. | I027–I029 | — |
| SUB-EPC-03 | History and outcome | User confirmation required | Rebuild distinct Documents Logged and Submitted in Plan from history. Test NFS, a revised document, same-day ties and a missing date. Compare latest open SUR with any approved APP or AWC. Test V-32 and V-35. Explain any overlap. | I099 | — |
| SUB-EPC-04 | Review performance | User confirmation required | Recalculate turnaround, signed delay, average and on-time rate by eligible row. Include early, late, open, missing and impossible targets. Reconcile cached formulas and test I171 before accepting any delay or aging figure. | I171 | — |
| SUB-EPC-05 | Decision walkthrough | User confirmation required | Have a controller trace a transmittal and revision, an engineer find the oldest outstanding review, and Project Controls explain coverage and return rates. Confirm the responsible reviewer and due date against the transmittal record. | — | — |
| SUB-EPC-06 | UI and access | Planned | Check six themes in Welcome and Settings, the KPI grid at 880/881 and 1559/1560 px, page label, gaps, focus and contrast. Recheck I165–I169 in the browser. The Settings source now lists contrast. Verify it before disposition of I166. Verify I136 label clearance and review the I120 scale decision. | I120, I136, I165–I169 | — |
| SUB-EPC-07 | Meeting exports | Planned | Filter discipline and month. Compare table CSVs and every sheet of the menu XLSX with the intended scope across pages. Verify revision order, name prefix, date, C1 and C3 images, and C4 drill details. | — | — |
| SUB-EPC-08 | Recovery | Planned | Drop one, two, duplicate and wrong-project files. Replace a single slot after error. Reopen with Load Workbook. Check pairing, auto-open, progress and reset against I162–I164. Verify old data cannot enter the next export. | I162–I164 | — |
| SUB-EPC-09 | Cross-register evidence | Planned | Trace each planned row to a discipline sheet, revision and transmittal. Deliver both directions of the difference list with causes, correction owner and signed exceptions. Recount unmatched and ambiguous groups separately. | TEST-068 | — |
| SUB-EPC-10 | Capacity and response | User confirmation required | Measure pair load, status and submitter filters, repeated revisions, C1 zoom, C3 month change, C4 selection and multi-sheet export. Include many revisions on one key. | — | — |
| SUB-EPC-11 | Offline handling | Planned | Launch the HTML from disk with networking disabled. Load, filter, export and reopen the same profile. Check requests, browser storage and recovery. Retain approved preferences only. | — | — |
| SUB-EPC-12 | Build and harness | Planned | Run the verification sequence on the recipient revision. Compare both rebuilds, embedded versions, suite results and independent tier runs. Resolve unexplained differences and supply evidence for manual items. | TEST-065 | — |
| SUB-EPC-13 | Recipient handover | Planned | Verify the two workbooks, HTML, configuration, logo and instructions from a fresh checkout. Distinguish server port 8000 from adapter port 8765. Review I156, I170 and I172 against the delivered files. | I156, I170, I172 | — |
| SUB-EPC-14 | Release decision | Planned | Compile a dated decision with exact input hashes, outstanding issues, accepted exceptions and signatures. Refer to the engineering verdict and give each blocking condition an owner and retest. | — | — |

## Dependencies

- Document Control supplies the approved register and transmission history at a common cutoff. Engineering confirms the revision, purpose, response owner and action due. Project Controls supplies the approved schedule, calendar and required dates. Identify which inputs require external records.
- Coordinate task 09 with [MDL assurance](../../MDL/workplan/MDL-Release-and-EPC-Assurance-Workplan.md#task-table). Compare sheet and row within a frozen workbook. Across revisions use the document number and revision with a controlled cross-reference. Classify truncation, duplicates, missing records and timing differences. Investigate source differences before changing counts.
- For task 05, record each role, scenario, answer, assistance, wrong decision and review date. Attach sign-off or identify the missing evidence. For task 10, agree peak volume, workstation and per-operation time limits with the owner before scoring. Use a real baseline and synthetic growth case. Record median and p95 over 20 runs, including sample counts and calculation accuracy.
- Coordinate the [engineering audit](Sub-Software-Engineering-Audit-Workplan.md#task-table) in parallel with evidence collection. Task 14 uses SUB-SE-32. A failed mandatory check permits an early hold while other evidence stays open.

## Verification

Work from the repository root in an isolated recipient checkout. Record Node and npm versions. Install the locked browser dependencies in `harness-layout/` with `npm ci` and `npx playwright install chromium`. Return to the root. Save the delivered hash and repeat the build twice, comparing both outputs with the original. Run `python3 sub/serve.py --port 8765` in a second terminal during layout checks. Verify the URL against the adapter and stop the server afterward. Test direct file launch separately.

```sh
node sub/build/standalone.mjs
npm --prefix sub test
python3 -B sub/test/test_knowledge_schema.py
node common/test/tokens.test.mjs
node common/test/welcome.test.mjs
node harness-pipeline/harness.mjs --subproject sub
node harness-layout/harness.mjs --dashboard sub
node harness-layout/harness.mjs --dashboard sub --tier 1
```

Repeat full layout three times in total and run tiers 2–8 individually using the last command. Record commands, exit codes, browser errors, failures, advisories, skips and manual checks separately. Match skipped checks to [UI requirements](../../Dashboard-UI-Design-Spec.md) and capture direct evidence where applicable. Reuse a run across plans only if candidate, inputs, environment and scope match.

Keep fixtures in `test_output/` or temporary storage, permanent tests in `test/` and phase reports in `workplan/reports/` under `sub/`. For any approved shared change, rebuild and verify every affected dashboard or document its retained version. Record each result in the [test log](../log/test_log.md), revisions in the [update log](../log/update_log.md) and defects in the [issue log](../log/issue_log.md). Update [knowledge](../knowledge.json) and validate it against the [schema](../../config/schemas/knowledge_base_schema.json). Include candidate hashes, expected and actual values, reproducible steps, owner, task and retest IDs in each report. Check folders, test placement and output retention at phase close.

## Decision

The project owner records the decision against the exact HTML hash. **FAIL** and hold for a confirmed blocker, an open High or Critical defect, or a failed mandatory criterion. **INCOMPLETE** and hold when required evidence is missing and no confirmed blocker determines failure. **PASS WITH ADVISORY** requires recorded owner acceptance of each residual advisory. **PASS** requires verified business figures, passing applicable checks and aligned records. Record the owner, rationale and review date for every exception.

Use a separate approved change for each correction. Preserve original inputs and evidence. If a run fails, stop dependent checks and restore the saved candidate in the isolated checkout. Archive superseded reports and retain prior decisions. Repeat affected checks after any change. A finding in another project affects this verdict only when it changes this delivery, its inputs or the validity of its evidence.
