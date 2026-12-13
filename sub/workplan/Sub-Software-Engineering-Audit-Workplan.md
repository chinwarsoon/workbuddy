# Sub software engineering audit workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.1 | 2026-12-13 | Codex | Linked the Sub project audit and clarified the decision sequence. |
| 1.0 | 2026-12-13 | Codex | Defined 32 tasks, decision owners and evidence for the Document Submittal Log dashboard. |

**Document ID** SUB-WP-SE-001 · **Status** Planned, awaiting execution approval · **Decision owner** Sub project owner

The [Sub project audit](Sub-Project-Audit-Workplan.md#6-dependencies-and-related-tasks) coordinates the shared evidence. SUB-SE-32 supplies the technical verdict to SUB-EPC-14 alongside the project recommendation.

The owner requested this plan on 13 December 2026. The planning review began at 20:23 SGT. Approval to implement a correction belongs in its issue record. Record actual start and finish times in SGT for each phase and task when work begins.

[Object and scope](#object-and-scope) · [Baseline](#baseline) · [Phases](#phases) · [Task table](#task-table) · [Dependencies](#dependencies) · [Cross-project register](#cross-project-applicability-register) · [Verification](#verification) · [Decision](#decision)

## Object and scope

Verify the [controller](../engine/dashboard.js), [reader](../engine/xlsx-reader.js), [pipeline](../engine/pipeline.js), [renderer](../engine/render.js), [writer](../engine/xlsx-writer.js) and [build](../build/standalone.mjs). Assess how the [contract](../config/pipeline_contract.json) controls both file roles and how the join affects each document, submission and revision.

## Baseline

The planning review used the working files at Git base `0609c11`. Freeze the actual release commit, SHA-256 values, browser, dependencies, workbook revisions, reporting date and filters at execution. Record any local differences. Treat observations in [TEST-068](../log/test_log.md) as leads for verification.

| Input | Planning SHA-256 |
|---|---|
| [TWRP C3B2 - Document Submittal Dashboard.html](../TWRP%20C3B2%20-%20Document%20Submittal%20Dashboard.html) | `f5978f1d1325c46777f0236a56fb117cc92870b7efcf273e02b2b6e43a90b03e` |
| Master Document List workbook | `25a142d49dd23877ab18d3635abeb07f713b8b5a61ef2a9dbc7b9ee6106d1ffb` |
| Document Submittal Log workbook | `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76` |

Both project folders contain identical copies of each workbook. The Sub application reads both files. Classify each by Dashboard Title before joining. At the 13 December 2026 cutoff, the two source models shared 5,127 active sheet and row keys. MDL counted 242 issued rows. Sub counted 215 plan rows with linked submission evidence. All 215 matched the MDL issued set. Of the 27 MDL-only rows, 26 had ambiguous document numbers and one had no corresponding log number. Document Control must verify these links against transmittals. Sub loaded 351 submission records, with 289 unique-plan matches, 46 orphan records and 16 ambiguous records. These counts describe this input pair. Recalculate them for each candidate.

## Phases

All phases are planned. The phase order sets the timeline. Each report must identify the changes that could cause the tested defect to recur.

| Phase | Tasks | Scope | Lead | Start condition | Deliverable | Risk and control |
|---|---|---|---|---|---|---|
| SE-A | SUB-SE-01–SUB-SE-08 | Architecture | Development | After candidate capture | Call graph, interfaces and inventory | Check runtime, build, test and external callers before classifying code as dead. |
| SE-B | SUB-SE-09–SUB-SE-16 | Data integrity | Document Control and Engineering | After tracing inputs | Rule matrix and source-row comparisons | Use independent calculations to expose shared mistakes. |
| SE-C | SUB-SE-17–SUB-SE-24 | Runtime | QA and Development | After representative data is ready | Failure, recovery, timing and memory traces | Use a fixed workstation and separate warm from cold runs. |
| SE-D | SUB-SE-25–SUB-SE-31 | Delivery | QA and maintainers | After runtime checks | Coverage matrix, reproducible build and records review | Reject stale reports and explain missing checks. |
| SE-E | SUB-SE-32 | Acceptance | Project owner and QA | After evidence review | Dated verdict with owners and retests | Recheck any changed candidate or dependency. |

Use one report per phase, named `Sub-SE-<letter>-<topic>.md`. Check dynamic calls, markup, generated scripts and public consumers before removing any candidate. Capture a file and function reference, input, expected result, observation and disposition for every candidate finding.

## Task table

Priority sets the audit order within a phase. The issue owner assesses defect severity separately. “Finding identified” records preliminary evidence. A task becomes complete after its acceptance checks and linked report are verified. Record the reason and reviewer for each exclusion. Track approved fixes separately.

| ID | Audit | Priority | Status | Check and acceptance evidence | Local issue or history | Tests to date |
|---|---|---|---|---|---|---|
| SUB-SE-01 | Dead code | High | Planned | Trace exportC3TableCsv and exportKeyedTableCsv through delegated events, tests and embedded scripts. | — | — |
| SUB-SE-02 | Hardcoding | Critical | Planned | Compare configured field labels, placeholder tokens and workbook lookup codes with stage exclusions and approval lists in the renderer. | — | — |
| SUB-SE-03 | Duplicate logic | High | Planned | Compare pipeline and view grouping, normalized keys, date sorting and the selection of the latest revision. | — | — |
| SUB-SE-04 | Module interfaces | Critical | Planned | Trace inspectWorkbook → buildModel → deriveView → collectExportTables → buildXlsx. Check both file slots, contracts and record identifiers. | — | — |
| SUB-SE-05 | Dependencies | High | Planned | Map engine imports, contract loading, embedded JSON and standalone order. Verify missing dependencies produce a clear failure. | — | — |
| SUB-SE-06 | Complexity | High | Planned | Map the large renderDashboard function by C1–C4, table, filter and export responsibilities. Identify hidden side effects and untested branches. | — | — |
| SUB-SE-07 | Coding practice | Medium | Planned | Check plan versus submission terminology, units, return types, error context and documented assumptions for each public API. | — | — |
| SUB-SE-08 | Legacy paths | Medium | Planned | Trace old C3 handlers, test hooks, sample builders and legacy load paths. Identify which ship to users. | — | — |
| SUB-SE-09 | Workbook reader | Critical | Planned | Run both workbook roles through reordered XML, styled blanks and optional sheet reads. Verify formulaRefs stay on the correct cell. | I029 | — |
| SUB-SE-10 | Dates and calendars | Critical | Finding identified | Reject impossible target, submission and return dates before duration calculations. Compare 28 February, 30 February and 2 March at 3 March 2026. Verify leap day and missing targets. | I171 | TEST-066 |
| SUB-SE-11 | Configuration | Critical | Planned | Remove mandatory headers, swap role titles and damage pipeline_contract.json in isolation. Identify the failed stage and recovery action. | — | — |
| SUB-SE-12 | Identity and joins | Critical | Planned | Test casing, whitespace, truncation, missing numbers and duplicates across disciplines. Reverse input order and inspect ambiguous discipline assignment. Verify V-26, V-29 and V-34. | I027, I028 | — |
| SUB-SE-13 | Calculation parity | Critical | Planned | Independently compute coverage, latest open SUR, any approval, mean delay and on-time rate. Compare C1–C4, drill-downs and workbook exports. | — | — |
| SUB-SE-14 | Rule ownership | Critical | User confirmation required | Reconcile D32–D34, discipline attribution, outcome codes and delay denominators with Document Control and Engineering. | — | — |
| SUB-SE-15 | Reporting cutoff | High | Planned | Compare the paired register revisions and cutoff with open aging, actual returns, month filters and cumulative curves. Flag future information. | — | — |
| SUB-SE-16 | Validation coverage | High | Planned | Trace V-26, V-29, V-32, V-34, V-35 and cached-value warnings to cells, row IDs, visible messages and exports. | I099 | — |
| SUB-SE-17 | Exception handling | High | Planned | Classify six empty catch bodies. Inject contract, clipboard and writer failures. Check operation context and retry. | — | — |
| SUB-SE-18 | State management | High | Planned | Replace one workbook and then the pair after filtering. Check cached joins, filters and export data after a rejected load. | — | — |
| SUB-SE-19 | Event lifecycle | High | Planned | Repeat auto-open, Load Workbook and drop cycles. Check stale timers, duplicate handlers and controller destruction. | I162–I164 | — |
| SUB-SE-20 | Concurrency | High | Planned | Race picker and drop, delayed file reads and retries. Verify correct slot ownership and one successful load per pair. | — | — |
| SUB-SE-21 | Profiling | Critical | Planned | Measure workbook classification, joining, repeated plan searches, C3 regrouping and C4 rendering separately against the agreed budget. | — | — |
| SUB-SE-22 | Memory | High | Planned | Compare both workbook buffers, document groups, chart nodes and timers after ten reload and export cycles. | — | — |
| SUB-SE-23 | Capacity | High | Planned | Scale both plans and revisions, including many submissions per key. Verify pagination, series totals and complete exports. | — | — |
| SUB-SE-24 | Offline data handling | High | Planned | Check workbook text, exported cell types and browser storage in standalone and served modes. Identify each network request. | — | — |
| SUB-SE-25 | Test coverage | High | Planned | Map pipeline, render, theme and knowledge tests to both inputs and C1–C4 interactions. Identify uncovered branches. | — | — |
| SUB-SE-26 | Test independence | Critical | Planned | Compute date cases without importing normalizeDate into the expected calculation. Test a bad delay and a false join. | I171 | — |
| SUB-SE-27 | Regression transfer | Critical | Planned | Replay PPP I-190 and date cases, MDL empty caches and shared Welcome checks with both file roles. | — | — |
| SUB-SE-28 | Build parity | Critical | Planned | Compare served and disk behavior, embedded contract, help, logo, styles and workbook exporter after two builds. | — | — |
| SUB-SE-29 | Harness validity | Critical | Planned | Verify adapter URL, both file paths, KPI breakpoints, chart selectors and real drops. Recheck historical Tier 5 failures and Tier 7 separately. | I165 | — |
| SUB-SE-30 | Versions | High | Planned | Compare package scripts, adapter pin, standalone header, embedded modules and served assets with the manifest. | — | — |
| SUB-SE-31 | Records | High | Finding identified | Recount the entire log including early issue rows. Check I172, the malformed I007 and I114 rows, duplicate TEST-017/018 rows, TEST-065, I156, I170 and folder gaps. | I156, I170, I172 | TEST-067 |
| SUB-SE-32 | Engineering acceptance | Critical | Planned | Issue the engineering result for SUB-EPC-14. Include I171, I165 and any unresolved evidence gaps. | I165, I171 | — |

## Dependencies

Use the [developer workplan](Sub-Dashboard-Workplan.md) and [release and EPC assurance tasks](Sub-Release-and-EPC-Assurance-Workplan.md#task-table) as the business contract. Use SUB-EPC-01 through 05 for the business sample, 06 through 11 for operational evidence and 12 through 13 for delivery checks. Obtain the owner’s volume and response-time limits before scoring. Record p95 and the corresponding user-visible result.

### Cross-project applicability register

For every task, update this register when a pattern crosses projects. Add date, evidence link, local ID, owner, applicability, next action and retest result. A source observation starts a review. Confirm behavior before proposing a correction. Coordinate with [PPP](../../PPP/log/issue_log.md), [MDL](../../MDL/log/issue_log.md), [Sub](../../sub/log/issue_log.md), [common](../../common/log/issue_log.md) and the [layout harness](../../harness-layout/log/issue_log.md).

| Task | PPP | MDL | Sub | Owner and next evidence |
|---|---|---|---|---|
| SUB-SE-09 | I-190 reproduced | Check full register | Check both inputs | Reader owners compare equivalent XML inputs with the same sheet identities. |
| SUB-SE-10 | I-183 retested | Check calendar | I171 reproduced | Pipeline owners share leap-day and invalid-date fixtures. |
| SUB-SE-11 | Check mappings | I-184 reproduced | Check contract | Business owners approve default handling and visible warnings. |
| SUB-SE-17 | 19 empty catches | 3 empty catches | 6 empty catches | Development classifies recovery, optional storage and suppressed errors by operation. |
| SUB-SE-21 | I-188 open | Profile matrix | Profile paired registers | QA measures each workflow against its own budget. |
| SUB-SE-30 | Common 1.6.2 | Common 1.6.2 | Common 1.6.2 | Shared maintainer to reconcile Welcome 1.5.2 in the [manifest](../../common/manifest.json), 1.4.3 in the [API](../../common/welcome/welcome.mjs) and 1.4.1 in the [guide](../../common/README.md). |
| SUB-SE-31 | Check the I-180 ID gap | I-185 | I172 | Record owners reconcile counts. Refer the layout harness summary of 11 versus 13 rows to its owner. |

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

Task SUB-SE-32 provides the technical assessment to SUB-EPC-14. The latter owns release authorization.

The project owner records the decision against the exact HTML hash. **FAIL** and hold for a confirmed blocker, an open High or Critical defect, or a failed mandatory criterion. **INCOMPLETE** and hold when required evidence is missing and no confirmed blocker determines failure. **PASS WITH ADVISORY** requires recorded owner acceptance of each residual advisory. **PASS** requires verified business figures, passing applicable checks and aligned records. Record the owner, rationale and review date for every exception.

Use a separate approved change for each correction. Preserve original inputs and evidence. If a run fails, stop dependent checks and restore the saved candidate in the isolated checkout. Archive superseded reports and retain prior decisions. Repeat affected checks after any change. A finding in another project affects this verdict only when it changes this delivery, its inputs or the validity of its evidence.
