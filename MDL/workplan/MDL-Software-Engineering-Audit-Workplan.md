# MDL software engineering audit workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.7 | 2026-12-18 | CodeBuddy (AI) | I-189 and I-190 resolved. MDL-SE-07 and MDL-SE-08 now carry TL069. See U090 and TL069. |
| 1.6 | 2026-12-18 | CodeBuddy (AI) | I-188 resolved. MDL-SE-01 now carries TL068. Window helper stays for MDL-SE-29. See U089 and TL068. |
| 1.5 | 2026-12-18 | CodeBuddy (AI) | I-187 resolved. MDL-SE-02 now carries I-187 and TL067. See U088 and TL067. |
| 1.4 | 2026-12-18 | CodeBuddy (AI) | Linked all SE-A findings to issue records. MDL-SE-01 → I-188, MDL-SE-02 → I-187, MDL-SE-07 → I-189 and MDL-SE-08 → I-190. See U087. |
| 1.3 | 2026-12-18 | CodeBuddy (AI) | Phase SE-A trace complete. MDL-SE-01 to MDL-SE-08 checked. Four findings recorded in `reports/MDL-SE-A-2026-12-18.md`. See U086 and TL066. |
| 1.2 | 2026-12-18 | CodeBuddy (AI) | Aligned MDL-SE-11 with I-184. Status is Complete. Tests are TL061 and TL063. |
| 1.1 | 2026-12-17 | CodeBuddy (AI) | MDL-SE-31 complete. I-185 aligned with 0 schema errors. |
| 1.0 | 2026-12-13 | Codex | Defined 32 tasks, decision owners and evidence for the Master Document List dashboard. |

**Document ID** MDL-WP-SE-001 · **Status** Planned, awaiting execution approval · **Decision owner** MDL project owner

The owner requested this plan on 13 December 2026. The planning review began at 20:23 SGT. Approval to implement a correction belongs in its issue record. Record actual start and finish times in SGT for each phase and task when work begins.

[Object and scope](#object-and-scope) · [Baseline](#baseline) · [Phases](#phases) · [Task table](#task-table) · [Dependencies](#dependencies) · [Cross-project register](#cross-project-applicability-register) · [Verification](#verification) · [Decision](#decision)

## Object and scope

Verify the [reader](../src/xlsx-reader.mjs), [pipeline](../src/pipeline.mjs), [grid and renderer](../src/render.mjs) and [build](../build.mjs). Trace the Code sheet through the document model to issue progress, overdue actions and meeting exports. Use the [earlier audit](MDL-Project-Audit-Workplan.md) for regression history. Check every new candidate independently.

## Baseline

The planning review used the working files at Git base `0609c11`. Freeze the actual release commit, SHA-256 values, browser, dependencies, workbook revisions, reporting date and filters at execution. Record any local differences. Treat observations in [TL061](../log/test_log.md) as leads for verification.

| Input | Planning SHA-256 |
|---|---|
| [MDL-Dashboard.html](../MDL-Dashboard.html) | `891107fdc7cd95a1afba6b55d004bf6a67a68539398115fb55678a43969625d8` |
| Master Document List workbook | `25a142d49dd23877ab18d3635abeb07f713b8b5a61ef2a9dbc7b9ee6106d1ffb` |
| Document Submittal Log workbook | `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76` |

Both project folders contain identical copies of each workbook. The MDL application reads the Master Document List. Use the log as independent evidence. At the 13 December 2026 cutoff, the two source models shared 5,127 active sheet and row keys. MDL counted 242 issued rows. Sub counted 215 plan rows with linked submission evidence. All 215 matched the MDL issued set. Of the 27 MDL-only rows, 26 had ambiguous document numbers and one had no corresponding log number. Document Control must verify these links against transmittals. Sub loaded 351 submission records, with 289 unique-plan matches, 46 orphan records and 16 ambiguous records. These counts describe this input pair. Recalculate them for each candidate.

## Phases

All phases are planned. The phase order sets the timeline. Each report must identify the changes that could cause the tested defect to recur.

| Phase | Tasks | Scope | Lead | Start condition | Deliverable | Risk and control |
|---|---|---|---|---|---|---|
| SE-A | MDL-SE-01–MDL-SE-08 | Architecture | Development | After candidate capture | Call graph, interfaces and inventory | Check runtime, build, test and external callers before classifying code as dead. |
| SE-B | MDL-SE-09–MDL-SE-16 | Data integrity | Document Control and Engineering | After tracing inputs | Rule matrix and source-row comparisons | Use independent calculations to expose shared mistakes. |
| SE-C | MDL-SE-17–MDL-SE-24 | Runtime | QA and Development | After representative data is ready | Failure, recovery, timing and memory traces | Use a fixed workstation and separate warm from cold runs. |
| SE-D | MDL-SE-25–MDL-SE-31 | Delivery | QA and maintainers | After runtime checks | Coverage matrix, reproducible build and records review | Reject stale reports and explain missing checks. |
| SE-E | MDL-SE-32 | Acceptance | Project owner and QA | After evidence review | Dated verdict with owners and retests | Recheck any changed candidate or dependency. |

Use one report per phase, named `MDL-SE-<letter>-<topic>.md`. Check dynamic calls, markup, generated scripts and public consumers before removing any candidate. Capture a file and function reference, input, expected result, observation and disposition for every candidate finding.

## Task table

Priority sets the audit order within a phase. The issue owner assesses defect severity separately. “Finding identified” records preliminary evidence. A task becomes complete after its acceptance checks and linked report are verified. Record the reason and reviewer for each exclusion. Track approved fixes separately.

| ID | Audit | Priority | Status | Check and acceptance evidence | Local issue or history | Tests to date |
|---|---|---|---|---|---|---|
| MDL-SE-01 | Dead code | High | Finding identified | Trace cfBindDoc, combinedProgressSVG and makeWindow through boot, grid tests and generated HTML. | I-188 | TL066, TL068 |
| MDL-SE-02 | Hardcoding | Critical | Finding identified | Change both review durations, list end row and discipline mappings. Identify every silent default and downstream KPI. | I-184, I-187 | TL063, TL066, TL067 |
| MDL-SE-03 | Duplicate logic | High | Complete | Compare working-day and issue-date handling across KPI, delay, matrix and CSV builders. | — | TL066 |
| MDL-SE-04 | Module interfaces | Critical | Complete | Trace readXlsx → buildModel → deriveView → grid and export. Check fieldErrors, lookup sets, cache coordinates and missing values. | — | TL066 |
| MDL-SE-05 | Dependencies | High | Complete | Map CommonWelcome, help, logo and grid dependencies. Compare source imports against names injected by build.mjs. | — | TL066 |
| MDL-SE-06 | Complexity | High | Complete | Map buildModel, makeGrid and renderMatrix responsibilities. Identify independently testable boundaries and shared mutable state. | — | TL066 |
| MDL-SE-07 | Coding practice | Medium | Finding identified | Check sourceTab, rownum, stage and fieldErrors naming, units, documentation and failure paths against the register contract. | I-189 | TL066, TL069 |
| MDL-SE-08 | Legacy paths | Medium | Finding identified | Review old grid and chart paths, archived selectors and compatibility tokens against current tests. | I-190 | TL066, TL069 |
| MDL-SE-09 | Workbook reader | Critical | Planned | Test relationship order, styled blanks, XML entities, shared text and inline runs. Verify neighboring coordinates and empty-cache references per tab. | I-119 | — |
| MDL-SE-10 | Dates and calendars | Critical | Planned | Test forecast precedence, leap days, invalid project start, weekends and the review boundary. Compare elapsed days with independently counted calendar examples. | — | — |
| MDL-SE-11 | Configuration | Critical | Complete | Repeat I-184 with blanks, zero, negative, invalid and alternate values. Require a visible decision on unusable configuration before computing overdue results. | I-184 | TL061, TL063 |
| MDL-SE-12 | Identity and joins | Critical | Planned | Repeat numbers across tabs and revisions. Compare sourceTab and rownum through drill-down, filter, issue counts and CSV. | — | — |
| MDL-SE-13 | Calculation parity | Critical | Planned | Independently total active rows, issue curve, approval categories and completeness. Compare matrix, KPI, paged detail and full export under identical filters. | I-120 | — |
| MDL-SE-14 | Rule ownership | Critical | User confirmation required | Trace active scope, revision purpose, first issue, resubmission and client deadlines to signed decisions and the project calendar. | — | — |
| MDL-SE-15 | Reporting cutoff | High | Planned | Compare options.today with viewer-local dates and project start. Reproduce progress at a month boundary with dated transmittals. | — | — |
| MDL-SE-16 | Validation coverage | High | Planned | Trace V-COL, V-18, W-ENDROW, W-FORMULA and W-FORMULACACHE from source cells to visible diagnostics and filtered issues. | — | — |
| MDL-SE-17 | Exception handling | High | Planned | Classify three empty catch bodies. Inject workbook, grid and image-export failures and verify recovery. | — | — |
| MDL-SE-18 | State management | High | Planned | Switch registers after sorting, paging and expanding rows. Check stale selection, lookup domains and detail windows. | — | — |
| MDL-SE-19 | Event lifecycle | High | Planned | Repeat grid open, scroll, header resize and reload. Verify listener removal and one action per click. | — | — |
| MDL-SE-20 | Concurrency | High | Planned | Overlap workbook parsing, sorting and export. Verify the current register owns the final view and exported IDs. | — | — |
| MDL-SE-21 | Profiling | Critical | Planned | Measure discipline filtering, matrix expansion, grid paint and workbook export separately against the agreed budget. | — | — |
| MDL-SE-22 | Memory | High | Planned | Compare retained grid nodes, observers, workbook buffers and image URLs after ten register replacements. | — | — |
| MDL-SE-23 | Capacity | High | Planned | Test 199, 200 and 201 detail rows, a large discipline and peak volume. Compare paged, windowed and exported totals. | — | — |
| MDL-SE-24 | Offline data handling | High | Planned | Use literal punctuation in titles and numbers. Check offline output, clipboard and retained browser data. | — | — |
| MDL-SE-25 | Test coverage | High | Planned | Map pipeline, grid, render and shell cases to public functions. Investigate the historical shell failure independently. | I-180, I-182 | — |
| MDL-SE-26 | Test independence | Critical | Planned | Vary Code durations away from 20 and 14. Show that a constant-return model fails the test. Derive scope from raw sheets. | I-184 | — |
| MDL-SE-27 | Regression transfer | Critical | Planned | Replay PPP I-190, I-183 and I-184 plus Sub invalid dates against the MDL reader and model. | — | — |
| MDL-SE-28 | Build parity | Critical | Planned | Verify import and export stripping preserves user-facing text and code. Compare shell, data and grid outputs after two builds. | — | — |
| MDL-SE-29 | Harness validity | Critical | Planned | Check manual evidence, grid/windowing applicability, chart hover and tier isolation. Reconcile 42 historical skips. | — | — |
| MDL-SE-30 | Versions | High | Planned | Compare common pins, test shell expectations, emitted banner and actual module versions against the manifest. | — | — |
| MDL-SE-31 | Records | High | Complete | Compared detail sections, legacy rows, summary and knowledge references. Aligned I-185 with the shared schema. Recipient folders and handover instructions remain for MDL-SE-32 acceptance. | I-183, I-185 | TL062, TL064 |
| MDL-SE-32 | Engineering acceptance | Critical | Planned | Issue the engineering result for MDL-EPC-14. List residual defects, evidence gaps and the retest for I-184. | I-184 | — |

## Dependencies

Use the [developer workplan](../MDL-Dashboard-Workplan.md) and [release and EPC assurance tasks](MDL-Release-and-EPC-Assurance-Workplan.md#task-table) as the business contract. Use MDL-EPC-01 through 05 for the business sample, 06 through 11 for operational evidence and 12 through 13 for delivery checks. Obtain the owner’s volume and response-time limits before scoring. Record p95 and the corresponding user-visible result.

### Cross-project applicability register

For every task, update this register when a pattern crosses projects. Add date, evidence link, local ID, owner, applicability, next action and retest result. A source observation starts a review. Confirm behavior before proposing a correction. Coordinate with [PPP](../../PPP/log/issue_log.md), [MDL](../../MDL/log/issue_log.md), [Sub](../../sub/log/issue_log.md), [common](../../common/log/issue_log.md) and the [layout harness](../../harness-layout/log/issue_log.md).

| Task | PPP | MDL | Sub | Owner and next evidence |
|---|---|---|---|---|
| MDL-SE-09 | I-190 reproduced | Check full register | Check both inputs | Reader owners compare equivalent XML inputs with the same sheet identities. |
| MDL-SE-10 | I-183 retested | Check calendar | I171 reproduced | Pipeline owners share leap-day and invalid-date fixtures. |
| MDL-SE-11 | Check mappings | I-184 reproduced | Check contract | Owner approved W-REVIEWDAYS and the 20 / 14 fallbacks on 2026-12-17. No further decision required. |
| MDL-SE-17 | 19 empty catches | 3 empty catches | 6 empty catches | Development classifies recovery, optional storage and suppressed errors by operation. |
| MDL-SE-21 | I-188 open | Profile matrix | Profile paired registers | QA measures each workflow against its own budget. |
| MDL-SE-30 | Common 1.6.2 | Common 1.6.2 | Common 1.6.2 | Shared maintainer to reconcile Welcome 1.5.2 in the [manifest](../../common/manifest.json), 1.4.3 in the [API](../../common/welcome/welcome.mjs) and 1.4.1 in the [guide](../../common/README.md). |
| MDL-SE-31 | Check the I-180 ID gap | I-185 aligned; I-183 aligned | I172 | MDL record owners completed I-185 under U081 and TL064. PPP and Sub counts remain with their owners. |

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

Task MDL-SE-32 provides the technical assessment to MDL-EPC-14. The latter owns release authorization.

The project owner records the decision against the exact HTML hash. **FAIL** and hold for a confirmed blocker, an open High or Critical defect, or a failed mandatory criterion. **INCOMPLETE** and hold when required evidence is missing and no confirmed blocker determines failure. **PASS WITH ADVISORY** requires recorded owner acceptance of each residual advisory. **PASS** requires verified business figures, passing applicable checks and aligned records. Record the owner, rationale and review date for every exception.

Use a separate approved change for each correction. Preserve original inputs and evidence. If a run fails, stop dependent checks and restore the saved candidate in the isolated checkout. Archive superseded reports and retain prior decisions. Repeat affected checks after any change. A finding in another project affects this verdict only when it changes this delivery, its inputs or the validity of its evidence.
