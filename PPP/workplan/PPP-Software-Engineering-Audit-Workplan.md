# PPP software engineering audit workplan — Batch 7

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.3 | 2026-12-14 | CodeBuddy (AI) | Corrected the working directory for `test_build.mjs` and synchronized the report and record revisions. |
| 1.2 | 2026-12-14 | CodeBuddy (AI) | Renamed findings to R-01–R-14, linked issue records I-191–I-204, and added record and test links to T7.1–T7.8. |
| 1.1 | 2026-12-14 | CodeBuddy (AI) | Recorded Phase 7A results, SGT times, candidate findings, and the linked architecture report. Updated T7.1–T7.8 statuses. |
| 1.0 | 2026-12-13 | Codex | Defined 32 tasks, decision owners and evidence for the Procurement Package Plan dashboard. |

**Document ID** PPP-WP-SE-001 · **Status** Phase 7A complete with candidate findings. Phases 7B–7E planned · **Decision owner** PPP project owner

The owner requested this plan on 13 December 2026. The planning review began at 20:23 SGT. Approval to implement a correction belongs in its issue record. Record actual start and finish times in SGT for each phase and task when work begins.

[Object and scope](#object-and-scope) · [Baseline](#baseline) · [Phases](#phases) · [Task table](#task-table) · [Dependencies](#dependencies) · [Cross-project register](#cross-project-applicability-register) · [Verification](#verification) · [Decision](#decision)

## Object and scope

Check whether the [reader](../src/xlsx-reader.mjs), [pipeline](../src/pipeline.mjs), [renderer](../src/render.mjs) and [build](../build.mjs) preserve procurement decisions as workbook formats, package volumes and filters change. Extend the [parent audit](PPP-Project-Audit-Workplan.md#software-engineering-follow-up) and [T6.9 retest](reports/PPP-T6.9-Code-Quality-Fix-Retest.md). Test both the imported modules and the generated offline application.

## Baseline

The planning review used the working files at Git base `0609c11`. Freeze the actual release commit, SHA-256 values, browser, dependencies, workbook revisions, reporting date and filters at execution. Record any local differences. Treat observations in [TL166](../log/test_log.md) as leads for verification.

| Input | Planning SHA-256 |
|---|---|
| [Procurement-Dashboard.html](../Procurement-Dashboard.html) | `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` |
| Procurement Package Plan workbook | `67c43e84164d477849443ec16ff7db0e9d3ac10ea6584b5b830e5de23b41b9b1` |

The [T6.14 decision](reports/PPP-T6.14-Release-Decision.md) put delivery 1.59.15 on hold for I-188. Keep T6.2–T6.5 with their reviewers and T6.10 partial. I-190 adds an import risk for the next decision.

## Phases

Phase 7A is complete with candidate findings. Phases 7B–7E are planned. The phase order sets the timeline. Each report must identify the changes that could cause the tested defect to recur.

| Phase | Tasks | Scope | Lead | Start condition | Deliverable | Risk and control |
|---|---|---|---|---|---|---|
| 7A | T7.1–T7.8 | Architecture | Development | Candidate captured on 2026-12-14. Complete | [Call graph, interfaces and inventory](reports/PPP-T7A-Architecture.md) | Checked runtime, build, tests and external callers before classifying code as dead. See TL168. |
| 7B | T7.9–T7.16 | Data integrity | Procurement and Project Controls | After tracing inputs | Rule matrix and source-row comparisons | Use independent calculations to expose shared mistakes. |
| 7C | T7.17–T7.24 | Runtime | QA and Development | After representative data is ready | Failure, recovery, timing and memory traces | Use a fixed workstation and separate warm from cold runs. |
| 7D | T7.25–T7.31 | Delivery | QA and maintainers | After runtime checks | Coverage matrix, reproducible build and records review | Reject stale reports and explain missing checks. |
| 7E | T7.32 | Acceptance | Project owner and QA | After evidence review | Dated verdict with owners and retests | Recheck any changed candidate or dependency. |

Use one report per phase, named `PPP-T7<letter>-<topic>.md`. Check dynamic calls, markup, generated scripts and public consumers before removing any candidate. Capture a file and function reference, input, expected result, observation and disposition for every candidate finding.

## Task table

Priority sets the audit order within a phase. The issue owner assesses defect severity separately. “Finding identified” records preliminary evidence. A task becomes complete after its acceptance checks and linked report are verified. Record the reason and reviewer for each exclusion. Track approved fixes separately.

| ID | Audit | Priority | Status | Check and acceptance evidence | Local issue or history | Tests to date |
|---|---|---|---|---|---|---|
| T7.1 | Dead code | High | Complete | Trace svgGrouped, svgLine, leadItems, toggleTheme and showError through boot, inline handlers, tests and HTML. Definitions found. No active callers found. | [R-01](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-191](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.2 | Hardcoding | Critical | Finding identified | Inventory Started and PO thresholds, stage keys and the 12 static benchmark categories. Compare with 112 workbook items and document the owner of each source. Owners remain open. | [R-02–R-04](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-192–I-194](../log/issue_log.md#recent-issue-records) · [I-15, I-16 (legacy)](../log/issue_log.md) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.3 | Duplicate logic | High | Finding identified | Compare status normalization, Look-Ahead day arithmetic and overdue selection across KPIs, rows and exports. Repeated rules recorded. | [R-05, R-06](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-195, I-196](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.4 | Module interfaces | Critical | Complete | Trace parseXlsx → buildModel → validate → deriveView → CSV and XLSX. Check model and vctx shape, raw fields and source rows. Shapes recorded. | [R-07](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-197](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.5 | Dependencies | High | Complete | Map reader imports from pipeline, renderer imports and boot globals. Import each module without a DOM and inspect build order. All three imports passed. | [R-08](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-198](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.6 | Complexity | High | Finding identified | Map branches in validate, deriveView and boot. Isolate calculations from DOM updates and rank untested branches. Source map recorded. Execution ranking deferred to T7.16–T7.17. | [R-09](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-199](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.7 | Coding practice | Medium | Finding identified | Check package fields, null semantics, severity handling, date units and function documentation against the developer workplan. Risks recorded. | [R-10, R-11](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-200, I-201](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.8 | Legacy paths | Medium | Finding identified | Review CSV import remnants, old theme handlers, hidden controls and fallback project labels against supported inputs. Legacy paths recorded. | [R-12–R-14](reports/PPP-T7A-Architecture.md#candidate-findings) · [I-202–I-204](../log/issue_log.md#recent-issue-records) · [U430](../log/update_log.md) · [U431](../log/update_log.md) | [TL168](../log/test_log.md) |
| T7.9 | Workbook reader | Critical | Finding identified | Reorder relationship attributes, sheet attributes and XML prefixes. Check styled blanks, inline text, formula strings and missing sheets. Both I-190 inputs must yield the same four sheets and 129 packages. | I-190 | TL166 |
| T7.10 | Dates and calendars | Critical | Planned | Test invalid ISO and text dates, leap years, month ends, serial bounds and time zones. Verify PO Issued and all five horizons against known package IDs. | I-172, I-183 | — |
| T7.11 | Configuration | Critical | Planned | Remove, duplicate and rename Code mappings, types and lookup blocks. Check error codes, affected fields and fallback boundaries. | — | — |
| T7.12 | Identity and joins | Critical | Planned | Duplicate a package number across categories. Keep row-specific warnings and drill-downs tied to the original row and retain the agreed duplicate warning. | I-185 | — |
| T7.13 | Calculation parity | Critical | Planned | Independently count issued POs, recorded forecasts, substitutions and overdue packages. Match screen, detail, CSV and XLSX under combined filters. | — | — |
| T7.14 | Rule ownership | Critical | User confirmation required | Trace PO Actual, missing numbers, stage sequence, benchmark provenance and site receipt need dates to the T6.2–T6.4 owners. | I-171, I-174 | — |
| T7.15 | Reporting cutoff | High | Planned | Freeze the local day, workbook revision and active filters. Reconcile Today, Look-Ahead, forecast coverage and exported dates at midnight. | — | — |
| T7.16 | Validation coverage | High | Planned | Map each V-code to Code text, trigger, severity and recovery. Exercise V-03, V-08, V-11 and V-26 including duplicate numbers and missing PO evidence. | — | — |
| T7.17 | Exception handling | High | Planned | Classify 19 empty catch bodies. Inject resize, download and storage failures. Verify I-187 diagnostics and later recovery. | I-187 | — |
| T7.18 | State management | High | Planned | Switch projects after changing filters, horizon and chart period. Verify no prior package or warning survives. | — | — |
| T7.19 | Event lifecycle | High | Planned | Repeat Welcome, filter and resize cycles. Count one callback per action and verify focus after rebuilding the filter panel. | — | — |
| T7.20 | Concurrency | High | Planned | Overlap file selection, rapid filtering and exports. Confirm each completed action uses its intended package set. | — | — |
| T7.21 | Profiling | Critical | Finding identified | Time checkbox event, deriveView, panel redraw and paint separately. Repeat the I-188 benchmark and all five other response checks. | I-188 | TL159–TL160 |
| T7.22 | Memory | High | Planned | Compare retained models, SVG nodes and download URLs across ten load, export and reset cycles. | — | — |
| T7.23 | Capacity | High | Planned | Use 2,000 packages plus boundary sizes for paging and windowing. Verify first, last and full exported rows without duplication. | — | — |
| T7.24 | Offline data handling | High | Planned | Use harmless markup-like package titles. Check literal text, generated files, network activity and storage after reload. | — | — |
| T7.25 | Test coverage | High | Planned | Map the five suites to each reader, rule and UI branch. Include unsupported input and error recovery. | — | — |
| T7.26 | Test independence | Critical | Planned | Calculate expected dates, rows and KPI totals from the workbook outside production helpers. Demonstrate a deliberately wrong value fails. | — | — |
| T7.27 | Regression transfer | Critical | Planned | Replay MDL cache and Sub date cases plus PPP I-183–I-187. Record the affected consumer for each pattern. | — | — |
| T7.28 | Build parity | Critical | Planned | Compare source exports and inline functions. Inspect module stripping, script boundaries and consecutive build hashes. | — | — |
| T7.29 | Harness validity | Critical | Planned | Confirm all expected assertions execute. Review 71 historical skips, pager thresholds and the coverage of each theme. | — | — |
| T7.30 | Versions | High | Planned | Trace common pins and locked browser versions through both harnesses, generated markup and build records. | I-175 | — |
| T7.31 | Records | High | Planned | Check the canonical queue separately from migrated history. Verify README commands, log IDs, release hash and owner approvals. | I-189 | — |
| T7.32 | Engineering acceptance | Critical | Planned | Reassess T6.14 for the candidate hash after T7.1–31. Include I-190, I-188 and all open procurement decisions. | I-188, I-190 | — |

## Dependencies

Use the [developer workplan](../PPP-Dashboard-Workplan.md) and [release and EPC assurance tasks](PPP-Release-and-EPC-Assurance-Workplan.md#task-table) as the business contract. Tasks T7.9–T7.16 supplement T6.1–T6.4 and T6.7–T6.8. T7.17–T7.24 cover T6.5–T6.6 and T6.10–T6.11. T7.25–T7.31 extend T6.12–T6.13. For T7.21 use the [approved limits](reports/PPP-T6.10-Performance-Test.md#results) and both 20-sample probes. Category p95 must be at most 250 ms with 2,000 packages and correct totals.

### Cross-project applicability register

For every task, update this register when a pattern crosses projects. Add date, evidence link, local ID, owner, applicability, next action and retest result. A source observation starts a review. Confirm behavior before proposing a correction. Coordinate with [PPP](../../PPP/log/issue_log.md), [MDL](../../MDL/log/issue_log.md), [Sub](../../sub/log/issue_log.md), [common](../../common/log/issue_log.md) and the [layout harness](../../harness-layout/log/issue_log.md).

| Task | PPP | MDL | Sub | Owner and next evidence |
|---|---|---|---|---|
| T7.9 | I-190 reproduced | Check full register | Check both inputs | Reader owners compare equivalent XML inputs with the same sheet identities. |
| T7.10 | I-183 retested | Check calendar | I171 reproduced | Pipeline owners share leap-day and invalid-date fixtures. |
| T7.11 | Check mappings | I-184 reproduced | Check contract | Business owners approve default handling and visible warnings. |
| T7.17 | 19 empty catches | 3 empty catches | 6 empty catches | Development classifies recovery, optional storage and suppressed errors by operation. |
| T7.21 | I-188 open | Profile matrix | Profile paired registers | QA measures each workflow against its own budget. |
| T7.30 | Common 1.6.2 | Common 1.6.2 | Common 1.6.2 | Shared maintainer to reconcile Welcome 1.5.2 in the [manifest](../../common/manifest.json), 1.4.3 in the [API](../../common/welcome/welcome.mjs) and 1.4.1 in the [guide](../../common/README.md). |
| T7.31 | Check the I-180 ID gap | I-185 | I172 | Record owners reconcile counts. Refer the layout harness summary of 11 versus 13 rows to its owner. |

## Verification

Work from the repository root in an isolated recipient checkout. Record Node and npm versions. Install the locked browser dependencies in `harness-layout/` with `npm ci` and `npx playwright install chromium`. Return to the root. Save the delivered hash and repeat the build twice, comparing both outputs with the original. Verify direct file launch with the network disabled.

```sh
node PPP/build.mjs
node PPP/test/test_units.mjs
node PPP/test/test_pipeline.mjs
node PPP/test/test_edges.mjs
(cd PPP && node test/test_build.mjs)
node PPP/test/test_panels.mjs
node common/test/tokens.test.mjs
node common/test/welcome.test.mjs
node harness-pipeline/harness.mjs --subproject ppp
node harness-layout/harness.mjs --dashboard ppp
node harness-layout/harness.mjs --dashboard ppp --tier 1
```

Run `test_build.mjs` with `PPP` as the working directory. The test resolves `Procurement-Dashboard.html` and the workbook from that directory with `path.resolve`. The other listed commands run from the repository root.

Repeat full layout three times in total and run tiers 2–8 individually using the last command. Record commands, exit codes, browser errors, failures, advisories, skips and manual checks separately. Match skipped checks to [UI requirements](../../Dashboard-UI-Design-Spec.md) and capture direct evidence where applicable. Reuse a run across plans only if candidate, inputs, environment and scope match.

Keep fixtures in `test_output/` or temporary storage, permanent tests in `test/` and phase reports in `workplan/reports/` under `PPP/`. For any approved shared change, rebuild and verify every affected dashboard or document its retained version. Record each result in the [test log](../log/test_log.md), revisions in the [update log](../log/update_log.md) and defects in the [issue log](../log/issue_log.md). Update [knowledge](../knowledge.json) and validate it against the [schema](../../config/schemas/knowledge_base_schema.json). Include candidate hashes, expected and actual values, reproducible steps, owner, task and retest IDs in each report. Check folders, test placement and output retention at phase close.

### Phase 7A result

**Complete with candidate findings.** The phase ran on 2026-12-14 from 12:12:12 to 12:17:50 SGT. See the [Phase 7A architecture report](reports/PPP-T7A-Architecture.md) and TL168.

| Task | Result | Acceptance evidence |
|---|---|---|
| T7.1 | Complete | Ten definition lines in source and generated HTML. Zero active call sites. External active consumers checked. |
| T7.2 | Finding identified | Literal thresholds and stage keys inventoried. Workbook has 112 benchmark rows and 16 item categories. Owners remain open. |
| T7.3 | Finding identified | Repeated status, date, and overdue rules recorded with file references. |
| T7.4 | Complete | Reader, model, validation, view, and export interfaces recorded. |
| T7.5 | Complete | All three modules imported into Node with exit code 0. Build order and globals recorded. |
| T7.6 | Finding identified | Branch groups mapped. Execution ranking deferred to Phase 7C. |
| T7.7 | Finding identified | Package, null, severity, date, and documentation risks recorded. |
| T7.8 | Finding identified | CSV, theme, hidden-control, and fallback paths recorded. |

The candidate HTML and workbook match the planning hashes. No product code, HTML, test, harness, shared module, or configuration changed. Fourteen findings R-01–R-14 are recorded in [report rev 1.2](reports/PPP-T7A-Architecture.md) with file, function, input, expected result, observation, disposition, and a canonical issue link. Issues I-191–I-204 are in the [issue log](../log/issue_log.md#recent-issue-records). Records are U430 and U431. The test record is TL168.

## Decision

T7.32 records the next release decision. Carry each outstanding business decision into the report.

The project owner records the decision against the exact HTML hash. **FAIL** and hold for a confirmed blocker, an open High or Critical defect, or a failed mandatory criterion. **INCOMPLETE** and hold when required evidence is missing and no confirmed blocker determines failure. **PASS WITH ADVISORY** requires recorded owner acceptance of each residual advisory. **PASS** requires verified business figures, passing applicable checks and aligned records. Record the owner, rationale and review date for every exception.

Use a separate approved change for each correction. Preserve original inputs and evidence. If a run fails, stop dependent checks and restore the saved candidate in the isolated checkout. Archive superseded reports and retain prior decisions. Repeat affected checks after any change. A finding in another project affects this verdict only when it changes this delivery, its inputs or the validity of its evidence.
