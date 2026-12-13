# Sub Project Audit Workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-13 | Codex | Established the Sub project audit and linked the separate engineering and release decisions. |

## 1. Title and description

Can a reviewer load the correct workbook pair, trace a late response to its source revision and export the same evidence for a meeting? Audit the TWRP C3B2 Document Submittal Log Interactive Dashboard from a recipient's first launch through handover. Check whether another reviewer can reproduce the results.

## 2. Document control

| Item | Record |
|---|---|
| Document ID | SUB-WP-AUDIT-001 |
| Revision and history | 1.0. See the revision table above. |
| Status | Planned. The owner requested the workplan. Audit execution awaits approval. |
| Planning review | 13 December 2026, 20:37 SGT |
| Accountability | The Sub project owner approves the work. QA maintains the evidence and makes the project recommendation. Document Control verifies the source records. |
| Execution record | Start and finish pending for all phases and tasks. Enter actual times in SGT, operator and report link in each phase record when work starts. |

## 3. Object

Examine the delivered [HTML](../TWRP%20C3B2%20-%20Document%20Submittal%20Dashboard.html), [Master Document List](../TWRP%20C3B2%20-%20Master%20Document%20List.xlsx) (MDL) and [Document Submittal Log](../TWRP%20C3B2%20-%20Document%20Submittal%20Log.xlsx). Include source, build inputs, tests, shared dependencies, guidance, logs and delivery records. Use MDL to check the same source rows. Keep each dashboard's findings and decisions in its own project.

## 4. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| A | Identify the exact candidate and inputs | Baseline | Planned | A |
| B | Reproduce the standalone and verify offline use | Build | Planned | B |
| C | Verify project and shared suites | Regression | Planned | C |
| D | Test the served dashboard and account for omitted checks | Harness | Planned | D |
| E | Measure design compliance and usability | UI and access | Planned | E |
| F | Reconcile source rows, screens and meeting files | Data and workflow | Planned | F |
| G | Verify handover, structure and record integrity | Documentation | Planned | G |
| H | Classify findings and recommend a disposition | Project decision | Planned | H |
| SUB-SE-01–32 | [Software engineering audit](Sub-Software-Engineering-Audit-Workplan.md#task-table) | Technical assessment | See individual statuses | A–H |
| SUB-EPC-01–14 | [Release and EPC assurance](Sub-Release-and-EPC-Assurance-Workplan.md#task-table) | Business acceptance and release | See individual statuses | A–H |

## 5. Index of content with links

[Description](#1-title-and-description) · [Control](#2-document-control) · [Object](#3-object) · [Scope](#4-scope-summary) · [Dependencies](#6-dependencies-and-related-tasks) · [Architecture](#7-evaluation-and-alignment-with-existing-architecture) · [Tasks](#8-implementation-phases) · [Risks](#9-risks-and-mitigation) · [Future issues](#10-potential-future-issues) · [Criteria](#11-success-criteria) · [Approval](#12-approval-and-write-boundary) · [References](#13-references)

## 6. Dependencies and related tasks

Start A after approval. Use the same frozen inputs for all three Sub plans. The table assigns evidence to its first relevant phase. The specialist plans retain their own dependencies, task status, approval requirements and reports. Link a result across plans only when the candidate, inputs, environment, procedure and acceptance criteria match.

| Project phase | Engineering tasks (SUB-SE) | Release tasks (SUB-EPC) | Evidence to exchange |
|---|---|---|---|
| A | 05, 30 | 01 | Version inventory, workbook roles and cutoff |
| B | 24, 28 | 11 | Source, delivered, served and offline comparisons |
| C | 01–04, 06–08, 25–27 | — | Function and interface inventory, dead code, hardcoded values, duplication, complexity, legacy paths and independent regression coverage |
| D | 29 | 12 | Adapter inputs, build and harness results, omissions |
| E | — | 06 | Clause matrix and measured interactions |
| F | 09–23 | 02–05, 07–10 | Join exceptions, rule decisions, recovery, exports and capacity measurements |
| G | 31 | 13 | Record reconciliation and recipient walkthrough |
| H | 32 | 14 | Project recommendation, technical verdict and signed release decision |

Collect specialist evidence alongside A–G. H records the project recommendation and missing evidence. SUB-SE-32 provides the engineering verdict. SUB-EPC-14 uses both results for the owner's release decision. H can report a hold before either decision. Keep SUB-SE-14 and SUB-EPC-02–05 and 10 subject to their recorded user confirmations.

### Planning evidence to reproduce

- Use the [planning hashes](Sub-Release-and-EPC-Assurance-Workplan.md#baseline) at Git base `0609c11` only for comparison. Record the actual checkout and local changes at A.
- [TEST-068](../log/test_log.md) compared 5,127 active rows at the 13 December cutoff. MDL showed 242 issued rows. Sub linked submissions to 215. Investigate the 27 MDL-only rows individually. The earlier review found 26 ambiguous links and one missing log number. It classified 351 submission records as 289 unique-plan matches, 46 orphans and 16 ambiguous records. Recalculate each population from the frozen pair.
- [TEST-065](../log/test_log.md) recorded a server prerequisite. The later [served Tier 7 retest](../../PPP/workplan/reports/PPP-I-182-Welcome-Box-Height-Retest.md) covered one tier. Recheck the [historical Tier 5 results](../../docs/repository/reports/codex-cli/Codex-CLI-Phase-3-2026-12-10.md) separately. These runs provide investigation leads only.

## 7. Evaluation and alignment with existing architecture

| Stage | Authoritative inputs and code | Check at the boundary |
|---|---|---|
| Welcome | [Controller](../engine/dashboard.js), [reader](../engine/xlsx-reader.js), [contract](../config/pipeline_contract.json) | Classify both Code-sheet Dashboard Titles. Retain the correct role through replacement and retry. |
| Calculation | [Pipeline](../engine/pipeline.js) and [project definitions](Sub-Dashboard-Workplan.md) | Trace a source sheet and row to its normalized key, matches, revision history, derived fields and diagnostics. |
| Presentation | [Renderer](../engine/render.js), [styles](../engine/dashboard.css), [help](../config/ui_help.json) | Compare KPI cards, C1–C4, filters and Validation with the same model and cutoff. |
| Output | [Workbook writer](../engine/xlsx-writer.js) and renderer | Read files back independently. Check row identities, types, ordering and filter scope. |
| Delivery | [Builder](../build/standalone.mjs), [logo](../asset/logo.jpg), [shared manifest](../../common/manifest.json) | Trace embedded versions and assets to sources. Distinguish the common set version from the Welcome component version. |

## 8. Implementation phases

QA runs the checks with the reviewers below. Each milestone produces one report under `sub/workplan/reports/Sub-Audit-<YYYY-MM-DD>/` using the audit start date. Use a distinct run suffix for another audit on the same day. Fill the Tests column with actual TEST IDs and record each phase and task start and finish. The order below defines the timeline. Continue independent checks when a prerequisite fails.

### Phase A — Freeze and baseline

After approval, QA and Document Control produce `01-baseline.md` before testing.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-A1 | Planned | Record Git revision, tracked changes, untracked and ignored dependencies, OS, Node, npm, Python, browser, viewport, zoom, time zone and specification revisions. Inventory the recipient checkout separately. Explain every local dependency. | — |
| SUB-AUD-A2 | Planned | Hash the HTML, both workbooks, source, contract, assets, shared inputs and adapters with SHA-256. Confirm the pair, register revisions and reporting cutoff with Document Control. Record all mismatches before comparison. | — |

### Phase B — Build and standalone integrity

After A, the build maintainer and QA produce `02-standalone.md`. Work in isolated copies. The builder reads and writes the project HTML.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-B1 | Planned | Preserve the delivered seed. Build twice from independent identical seeds. Rebuild one output in place. Compare every hash to the delivery and inspect any difference in embedded code, configuration, styles, logo or version. | — |
| SUB-AUD-B2 | Planned | Open the preserved HTML directly from disk with networking disabled. Load both workbooks, navigate and export. Compare with the served copy. Record console errors, external requests and missing assets. Require equivalent results with no external dependency. | — |

### Phase C — Automated project and shared suites

After A, QA and the developer produce `03-regression.md` for the selected sources.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-C1 | Planned | Run the [package scripts](../package.json) and knowledge tests. Report pipeline, render and welcome results separately. If a serial command stops, run remaining independent suites directly and retain the original failure. | — |
| SUB-AUD-C2 | Planned | Run token, Welcome and [pipeline adapter](../../harness-pipeline/checks/sub.mjs) checks. Map tested public functions, failures and uncovered paths to engineering tasks. Confirm expected values come from independent examples. | — |

### Phase D — Full harness audit

After B identifies the served candidate, QA produces `04-harness.md`.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-D1 | Planned | Check the [layout adapter](../../harness-layout/checks/sub.mjs), port and both workbook paths. Hash the HTTP response and match it to A. Verify the harness reaches the loaded dashboard. Run three full passes in fresh sessions. | — |
| SUB-AUD-D2 | Planned | Run tiers 1–8 separately. Compare each assertion across all runs. Record failures, inconsistent results, skips, advisories and checks without adapter support. Assign direct measurements in E or F to every applicable gap. | — |

#### Reproduction commands for B–D

Use the repository root of the isolated checkout. Install locked dependencies with `npm ci` and `npx playwright install chromium` inside `harness-layout/`. Return to the root. Run the build once per B1 step. Preserve each result before the next run.

```sh
node sub/build/standalone.mjs
npm --prefix sub test
python3 -B sub/test/test_knowledge_schema.py
node common/test/tokens.test.mjs
node common/test/welcome.test.mjs
node harness-pipeline/harness.mjs --subproject sub
```

In a separate terminal run `python3 sub/serve.py --port 8765` from the same checkout. The [server](../serve.py) defaults to 8000. The adapter requires 8765. After verifying the response, run the first command below three times and the second once for each tier, replacing 1 with 2 through 8.

```sh
node harness-layout/harness.mjs --dashboard sub
node harness-layout/harness.mjs --dashboard sub --tier 1
```

### Phase E — UI-spec conformance matrix

After D identifies coverage gaps, QA and the UI reviewer produce `05-ui-matrix.md`.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-E1 | Planned | Map each applicable [UI requirement](../../Dashboard-UI-Design-Spec.md) and §8.2 assertion to a screen, method, expected value, observation, result and issue. Explain exclusions. Check §3.7 auto-load, progress, success hold, Help and reload against the two-file flow. | — |
| SUB-AUD-E2 | Planned | Measure KPI columns and minimum width at 880, 881, 1200, 1559 and 1560 CSS px. Check page label, panel gaps and KPI tokens. Recheck I165–I169 directly, including contrast in Settings even if the adapter skips a check. | — |
| SUB-AUD-E3 | Planned | Exercise light, dark, sky, ocean, presentation and contrast in Welcome, Settings and C1–C4. Test keyboard order, visible focus, Escape, resize, zoom, scrolling, tooltip clearance and contrast during transitions. Check C3 label clearance (I136) and document scale implications (I120). | — |

### Phase F — States, data, themes and exports

After A and B, QA, Document Control, Engineering and Project Controls produce `06-workflows.md`. Use copies for synthetic input. Keep the original registers intact.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-F1 | Planned | Pick and drop files singly and together in both orders. Try duplicates, damaged files, wrong projects, replacement, cancel, retry and reload. Verify the active pair, explanatory messages, disabled actions and absence of stale values after each transition. | — |
| SUB-AUD-F2 | Planned | Independently rebuild In Plan. Include blank stages and exclude Deleted, Void, Superseded and blank numbers. Trace the earlier 60 blank-number exclusions. Match by trimmed uppercase document number. Retain source sheet and row. Reconcile unique, ambiguous and orphan groups with MDL and signed transmittals. | — |
| SUB-AUD-F3 | Planned | Separate submission rows, distinct Documents Logged and Submitted in Plan. Check revisions, same-day ties, NFS, latest open SUR and any APP or AWC. Explain overlaps. Trace V-26, V-29, V-32, V-34, V-35 and W-MDL-LOG-MISMATCH to source evidence. | — |
| SUB-AUD-F4 | Planned | Calculate early, equal, late, overdue open, leap-day, missing and invalid dates independently. Replay I171 with 30 February 2026 at row 9 and a 3 March cutoff. Require a visible diagnostic and no false delay. Check cached values, averages and on-time denominators. | — |
| SUB-AUD-F5 | Planned | Compare C1 periods, C2 delay, C3 new versus resubmitted records and independent month filters, and C4 age buckets and scatter details. Test empty results, reset, pagination and cross-page filters. Trace one overdue response to its revision, reviewer and due date. | — |
| SUB-AUD-F6 | Planned | Read back filtered CSVs and all XLSX sheets across pages. Compare names, dates, counts, order, types and totals. Inspect images and native clipboard output where supported. Link the specialist walkthrough and response-time evidence, including agreed limits, sample size, median and p95. | — |

### Phase G — Project records and cross-source alignment

Start the inventory after A. Finish after B–F report their evidence or blockers. The records owner and QA produce `07-records.md`.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-G1 | Planned | Compare the [repository directory](../../README.md), Sub entry instructions, developer plan, Help, package, build and actual files. Record the availability of a project README. Have a fresh recipient locate the pair, launch offline and reproduce the checks using only supplied instructions. Review I170. | — |
| SUB-AUD-G2 | Planned | Check §7 folders and test placement against the checkout and [Wave 2 decision](reports/Wave-2-Scaffold-and-Knowledge.md). Resolve the requirements for docs, data, output and ui under I173. Inventory assets, local tools, stale outputs and archive candidates. Record owner, source, use and retention for each. | — |
| SUB-AUD-G3 | Planned | Recount both issue blocks and check priority, IDs, field counts, test links, revisions and reports. Trace I156 and I172, including TEST-017, TEST-018, I007 and I114. Compare versions across source, manifest, runtime, adapter, guidance and knowledge. Validate the schema and document each difference. | — |

### Phase H — Findings and audit report

After A–G, or earlier for a documented hold, QA supplies `08-project-verdict.md` to the project owner.

| Task | Status | Action and acceptance evidence | Tests |
|---|---|---|---|
| SUB-AUD-H1 | Planned | List every applicable requirement, test, manual gap and finding. Link the original issue or log a distinct finding with severity, reproduction, evidence, owner, correction and retest criteria. Separate source data errors from dashboard defects. | — |
| SUB-AUD-H2 | Planned | Apply §11 to the exact candidate. Report unresolved evidence and the next decision owner. Link the engineering verdict and release record as they become available. Retain the original verdict if a later build needs a new assessment. | — |

### Evidence and phase closure

For each report follow [repository §§15–16](../../AGENTS.md). Include ID, revision, index, status, objective, scope, times, environment, steps, commands, exit codes, expected and actual results, counts, checklist, evidence paths, files changed or archived, recommendations and lessons. Record automatic and manual results separately. Verify required directories, test placement and output retention before closing any phase.

Keep product tests in `sub/test/`, temporary evidence in `sub/test_output/` or temporary storage and harness output in its own ignored test output folder. Update this plan, [issues](../log/issue_log.md), [updates](../log/update_log.md), [tests](../log/test_log.md) and [knowledge](../knowledge.json) as work proceeds. Preserve original findings. Require linked verification before closure. Freeze completed scope and place new work in a follow-up plan.

## 9. Risks and mitigation

| Risk | Control |
|---|---|
| An in-place build overwrites the only candidate. | Preserve and hash the seed outside the build directory. Compare independent builds. |
| The wrong server or a skipped assertion produces misleading results. | Match the response hash and input identities. Measure applicable gaps directly. |
| A repeated document number inflates coverage. | Retain separate plan, document and revision counts. Require a source trace for each exception. |
| Workbook data enters shared reports. | Use redacted examples and restrict raw evidence to approved storage. |

## 10. Potential future issues

Repeat affected checks when the workbook layout, cutoff, contract, common modules, browser, harness or UI specification changes. Reassess performance when submission history grows. Refer shared findings to the owning project and record Sub's exposure and retained version. Verify affected consumers after an approved shared change.

## 11. Success criteria

Apply the first matching result. A project recommendation does not authorize release.

| Result | Condition and action |
|---|---|
| FAIL | A mandatory check fails, a blocker is confirmed or a High or Critical issue remains open. Hold. Recheck I165 and I171 before any favorable recommendation. |
| INCOMPLETE | Required evidence, specialist input or confirmation is missing and no failure already determines the result. Hold and identify the missing item. |
| PASS WITH ADVISORY | All mandatory checks pass. The owner records acceptance, rationale and review date for each residual advisory. |
| PASS | All applicable checks pass, source counts and exports reconcile, records agree and no outstanding finding affects the assessment. |

## 12. Approval and write boundary

This revision authorizes no execution, product fix, cleanup, release or shared change. Obtain approval for execution and record separate approval for corrections in their issues. Preserve original inputs and reports. On failure stop dependent steps, restore the saved candidate in the isolated copy and verify its hash. Archive superseded materials before removal. Repeat affected checks after changes.

## 13. References

- [MDL project audit](../../MDL/workplan/MDL-Project-Audit-Workplan.md) and [PPP project audit](../../PPP/workplan/PPP-Project-Audit-Workplan.md) provide the phase structure.
- [Sub closeout](Sub-Closeout-Documentation-Workplan.md), [Welcome reload](Sub-Welcome-Reload-Fix-Workplan.md) and [success hold](Sub-Success-Hold-Workplan.md) provide prior scope and regression cases.
- [Pipeline guide](../../harness-pipeline/README.md), [layout guide](../../harness-layout/README.md), [common contract](../../common/README.md) and [knowledge schema](../../config/schemas/knowledge_base_schema.json) define the verification inputs.
