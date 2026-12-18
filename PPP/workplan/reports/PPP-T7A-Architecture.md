# PPP Phase 7A report — Architecture

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.2 | 2026-12-14 | CodeBuddy (AI) | Clarified initial scope versus approved closeout issue creation and synchronized record revisions. |
| 1.1 | 2026-12-14 | CodeBuddy (AI) | Renamed findings to R-01–R-14, linked canonical issue records I-191–I-204, and synchronized records. |
| 1.0 | 2026-12-14 | CodeBuddy (AI) | Recorded the Phase 7A call graph, interfaces, inventory, candidate findings, and task evidence. |

| Document control | Value |
|---|---|
| Document ID | PPP-T7A-ARCH-001 |
| Status | Complete with candidate findings. Canonical issues are open. No code correction was made. |
| Workplan | [PPP-WP-SE-001 rev 1.3](../PPP-Software-Engineering-Audit-Workplan.md) |
| Phase | 7A — Architecture |
| Tasks | T7.1–T7.8 |
| Phase start | 2026-12-14 12:12:12 +08:00 |
| Phase finish | 2026-12-14 12:17:50 +08:00 |
| Audit records | TL168, U430, U431, and U432 |
| Issue records | [I-191–I-204](../../log/issue_log.md#recent-issue-records) |
| Decision owner | PPP project owner |

## Contents

[Objective and scope](#objective-and-scope) · [Candidate and environment](#candidate-and-environment) · [Call graph](#call-graph) · [Module interfaces](#module-interfaces) · [Task results](#task-results) · [Candidate findings](#candidate-findings) · [Recurrence controls](#recurrence-controls) · [Evidence](#evidence) · [Limitations](#limitations) · [Acceptance](#acceptance) · [Follow-up](#follow-up)

## Objective and scope

Trace the reader, pipeline, renderer, and build architecture. Inventory dead-code candidates, hardcoded values, duplicate logic, interfaces, dependencies, branches, coding-practice risks, and legacy paths. Do not change product code, HTML, tests, harnesses, shared modules, or configuration. The initial architecture review did not create issue records. The owner-approved closeout then created and linked issues I-191–I-204 for findings R-01–R-14.

The workplan requires one report per phase. For every candidate finding, record the file and function, input, expected result, observation, and disposition. This report uses those five fields in each candidate row.

## Candidate and environment

| Item | Value |
|---|---|
| Git branch | `main` |
| Git HEAD | `bb8f5a2dd221cd5d1b1712c06d423dadbdcff7d9` |
| Git status at start | Clean. Zero porcelain entries. |
| Node.js | `v20.18.0` |
| npm | `10.8.2` |
| PowerShell | `5.1.26100.10248` |
| Time zone | SGT, UTC+08:00 |
| Workbook | `PPP/TWRP C3B2 - Procurement Package Plan.xlsx`, 63,002 bytes, SHA-256 `67c43e84164d477849443ec16ff7db0e9d3ac10ea6584b5b830e5de23b41b9b1` |
| Delivered HTML | 349,306 bytes, SHA-256 `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` |

The delivered HTML hash equals the Phase 7A planning hash. The workbook hash equals the planning hash. The working HTML at execution is the release candidate. No local difference was found for these two inputs.

| Source input | Bytes | SHA-256 |
|---|---:|---|
| `PPP/src/xlsx-reader.mjs` | 7,941 | `5f8a5e5652ad770c75755a99497bc0677b211b0858bd29bb4cfc9e55dbbcfa02` |
| `PPP/src/pipeline.mjs` | 36,558 | `330a6f8e24ea25cc82d36ad1ceffe6aebf46135e0e3c8e38e4aef4145d0a4f69` |
| `PPP/src/render.mjs` | 156,879 | `a241d679585f33561afc04ef3e44151d809e59181f803d79439f08829bd3cf7e` |
| `PPP/build.mjs` | 8,409 | `f19f246f309de358fbb34ef21779231d26222f97963010284588e6c7200914ca` |
| `common/manifest.json` | 6,762 | `9df67a4bdb4130b645c79d115a21f2f5bd94e659552d3bd356a52ba1d8b5eb2e` |
| `harness-layout/package.json` | 225 | `88a9ced6ce659da724542b4f817c3faaafe3b44406cf3b39ebe0d8b04755fefe` |

## Call graph

```text
build.mjs
  └─ inlineCommon(tokens, welcome)
  └─ read src/xlsx-reader.mjs, src/pipeline.mjs, src/render.mjs
  └─ strip imports and exports; wrap in one IIFE; call boot()

Runtime import path
  xlsx-reader.mjs  ──imports isExcelError──>  pipeline.mjs
  render.mjs       ──imports parseXlsx and seven pipeline symbols──> xlsx-reader.mjs + pipeline.mjs

Runtime data path
  file picker
    → welcome.accept()
    → window._loadFile()
    → parseXlsx(ArrayBuffer)
    → buildModel(parseWorkbook result, filename)
    → validate(model.packages, vctx)
    → deriveView(model, state with report)
    → render() / renderValidation() / panel draws
    → lookCsvRows / overdueCsvRows / validationCsvRows / ruleCsvRows / benchCsvRows
    → rowsToCsv + csvName → browser download

Export path
  exportWorkbook() in the generated HTML writes XLSX bytes with stored strings and CRC32.
```

`boot()` starts at `render.mjs:2276` and closes at `render.mjs:2487`. The document calls at lines 2358–2364 are inside `boot()`. All three source modules imported into Node with exit code 0 and no DOM global. No import error was observed.

## Module interfaces

| Boundary | Producer | Consumer | Shape or interface |
|---|---|---|---|
| Workbook bytes → sheets | `parseXlsx(buf)` in `xlsx-reader.mjs:87` | `buildModel()` | Asynchronous. Returns a sheet map. Needs an `ArrayBuffer`. |
| Sheets → domain model | `buildModel(result, filename)` in `pipeline.mjs:241` | `validate()`, `deriveView()` | Returns `{ model, vctx }`. |
| Domain model | `pipeline.mjs:354` | `deriveView()` | `{ project, packages, lookups, lookupMeta, statusCanon, errorTable, formulaErrors, warnings, codeInfo }`. |
| Validation context | `pipeline.mjs:361` | `validate()` | Includes lookup metadata, header and last-row values, date fields, error-table columns, formula errors, and defaults. |
| Package record | `pipeline.mjs:298–322` | All views and exports | Contract fields plus `_raw` and `_row`. `id` falls back to title or `row <n>`. |
| Validation issue | `pipeline.mjs:389` | Validation panel, CSV, counts | `{ sev, code, pkg, field, value, msg, desc, group, kind, trigger, sourceRows? }`. |
| Validation report | `validate()` | `state.report` | Carries issues, counts, warnings, and row-linked detail. |
| Derived view | `deriveView()` in `render.mjs:184`, shape at 360 | Renderers and exports | `{ active, catList, status, kpis, issues, panels:{interactive,po,look,overdue} }`. |
| CSV rows | `lookCsvRows`, `overdueCsvRows`, `validationCsvRows`, `ruleCsvRows`, `benchCsvRows` in `render.mjs:1661–1989` | Full CSV download | Row arrays passed to `rowsToCsv()`. |
| Browser harness globals | `boot()` and the generated HTML | `test_build.mjs` | `window._loadFile` and `window.__pppReopenWelcome`. |

## Task results

| Task | Start | Finish | Status | Result |
|---|---|---|---|---|
| T7.1 | 12:12:34 | 12:17:22 | Complete | Five named candidates have definitions in `render.mjs` and the generated HTML. No call site was found in active PPP source, tests, HTML, or build. External active callers were checked at 12:17:15–12:17:22. No external call was found. MDL has its own separate `showError`, not a call into PPP. |
| T7.2 | 12:13:36 | 12:13:36 | Finding identified | Thresholds, stage keys, and static benchmark categories were inventoried. The workbook has 112 benchmark data rows plus one header row and 16 item categories. The 12 static categories do not map one-to-one to the workbook item categories. Source owner is not recorded in code. |
| T7.3 | 12:16:16 | 12:16:16 | Finding identified | Status normalization, Look-Ahead day arithmetic, and overdue selection use repeated rules. The shared `stageIsOverdue()` is used for overdue rows and KPI counts, while the at-risk rule and Look-Ahead CSV use separate arithmetic. |
| T7.4 | 12:16:16 | 12:16:16 | Complete | The parse → build → validate → derive → export chain and the model, vctx, issue, and view shapes are recorded above. |
| T7.5 | 12:14:05 | 12:14:06 | Complete | All three modules imported without a DOM. Build order and globals were mapped. |
| T7.6 | 12:16:16 | 12:16:16 | Finding identified | Branch groups were mapped. Eleven validate rule definitions and the main derive and boot branches were recorded. Untested branch ranking needs execution evidence in Phase 7C. |
| T7.7 | 12:16:16 | 12:16:16 | Finding identified | Package fields, null rules, severity rules, date units, and sparse JSDoc were recorded. No `PPP/package.json` was found. Version strings differ across the project records. |
| T7.8 | 12:16:16 | 12:16:16 | Finding identified | `parseCSV()` and `.csv` handling remain in source, although supported input is XLSX. Old theme handlers, hidden controls, and fallback labels remain. |

All times are SGT. The earlier invalid T7.1 and T7.2 runs are recorded in the evidence files and are superseded by the corrected runs. No task was left untested. No finding was corrected in this phase.

## Candidate findings

| ID | Issue | Task | File or function | Input | Expected | Observation | Disposition |
|---|---|---|---|---|---|---|---|
| R-01 | [I-191](../../log/issue_log.md#recent-issue-records) | T7.1 | `render.mjs:66,762,967,1481,1767`; generated HTML lines 2330,3026,3231,3745,4031 | Active PPP source, tests, HTML, build, and external active consumers | Only definitions if the functions are unused | Ten definition lines. Zero call sites in active PPP files. Zero active external calls. | Record as dead-code candidates. Do not remove. Removal needs a separate approved change and a repeat build. |
| R-02 | [I-192](../../log/issue_log.md#recent-issue-records) | T7.2 | `render.mjs:233–236` | Started, PO Issued, delivered, and Look-Ahead KPI rules | Thresholds trace to an owner and the developer workplan | `60`, `40`, `0.5`, and `0.5` are literal values in KPI colour logic. | Record. Ask the business owner in T7.14 before any change. |
| R-03 | [I-193](../../log/issue_log.md#recent-issue-records) | T7.2 | `pipeline.mjs:540,542` | Coverage validation rules | Thresholds trace to an owner | `T*0.5` and `T*0.3` are literal values. | Record. Ask the business owner in T7.14 before any change. |
| R-04 | [I-194](../../log/issue_log.md#recent-issue-records) | T7.2 | `pipeline.mjs:219`; `render.mjs:1654` | Stage keys and benchmark categories | One documented source for each list | Five stage keys and 12 static benchmark categories are hard-coded. The workbook has 16 item categories and 112 benchmark rows. | Record. Trace provenance in T7.14. Confirm the benchmark list before any change. |
| R-05 | [I-195](../../log/issue_log.md#recent-issue-records) | T7.3 | `render.mjs:219–222,917–920`; `pipeline.mjs:348` | Status text from workbook rows | One canonical normalization path | `statusCanon`, local `canon`, and local lowercase checks coexist. | Record. Compare outputs in T7.13 before consolidation. |
| R-06 | [I-196](../../log/issue_log.md#recent-issue-records) | T7.3 | `render.mjs:335,1541,1544,1971` | Look-Ahead and overdue dates | One day-unit and arithmetic rule | `86400000` and a local `DAY` constant appear in several calculations. | Record. Verify parity in T7.13. |
| R-07 | [I-197](../../log/issue_log.md#recent-issue-records) | T7.4 | `pipeline.mjs:354–361` | Model and validation context | Both objects follow the documented contract | `vctx` is not passed into `deriveView()`. Validation reaches the view through `state.report`. | Record as an interface note. No defect confirmed. |
| R-08 | [I-198](../../log/issue_log.md#recent-issue-records) | T7.5 | `render.mjs:44` | Module import graph | Every import is used | `LOOKUP_HEADERS` is imported but not used in `render.mjs`. | Record. Do not remove without an external-consumer check. |
| R-09 | [I-199](../../log/issue_log.md#recent-issue-records) | T7.6 | `pipeline.mjs:431–485`; `render.mjs:184–360,2276–2487` | Branch inventory | Untested branches ranked with execution evidence | Eleven validate rule definitions and the derive and boot branch groups were mapped. Execution ranking is not available in Phase 7A. | Carry to T7.16 and T7.17. |
| R-10 | [I-200](../../log/issue_log.md#recent-issue-records) | T7.7 | Project records and source headers | Package fields, version strings, null and severity rules | One version and one documented rule per concept | No `PPP/package.json`. Version strings differ in common manifest, shared API, README, and `APP_VERSION`. | Record. Carry to T7.30. No version change in this report. |
| R-11 | [I-201](../../log/issue_log.md#recent-issue-records) | T7.7 | `pipeline.mjs:298–306,383–389` | Blank, absent, and Excel-error values | One null and severity rule across records | `isAbsent()` covers blank and error tokens, but many local `==null`, `!==null`, and `trim()` tests remain. Severity falls back from worksheet values. | Record. Verify with fixtures in T7.16. |
| R-12 | [I-202](../../log/issue_log.md#recent-issue-records) | T7.8 | `xlsx-reader.mjs:110`; `pipeline.mjs:346`; `render.mjs:1727` | Supported inputs | XLSX only in the supported flow | `parseCSV()` and `.csv` branches remain although CSV import is rejected. | Record as legacy paths. Do not remove without owner approval. |
| R-13 | [I-203](../../log/issue_log.md#recent-issue-records) | T7.8 | `render.mjs:1766–1767,175,604,616,1535,1580,2256–2257` | Theme and hidden controls | Only supported controls remain | Old theme handlers and multiple hidden-state paths remain. Some are active UI state. | Record. Classify each path in T7.19 before removal. |
| R-14 | [I-204](../../log/issue_log.md#recent-issue-records) | T7.8 | `pipeline.mjs:322,341,346`; `render.mjs:2003` | Titles and identifiers | Explicit values from supported inputs | Fallback labels `row <n>`, `AsOf Date`, filename-derived title, and `project` remain. | Record. Confirm legacy workbook need in T7.14. |

## Recurrence controls

| Finding group | Change that can reintroduce it | Control |
|---|---|---|
| Dead code | Copying historical HTML or merging source without checking callers | Repeat the caller search and a fresh build before any deletion. |
| Hardcoded thresholds | Local KPI or rule edits that bypass the owner decision | Record threshold owner and source before a code change. Confirm in T7.14. |
| Duplicate logic | Adding a local date, status, or overdue rule in one panel | Run parity checks across KPIs, rows, and exports in T7.13. |
| Interface drift | Adding a model field without updating validation or view shape | Update the interface table and rerun the module import checks. |
| Version drift | Editing one version string without all reference sites | Use T7.30 to align manifest, API, README, generated HTML, and knowledge. |
| Legacy paths | Restoring CSV, theme, or fallback code from an older copy | Check supported inputs and active controls before merging historical source. |

## Evidence

Evidence folder: [t7a](../../test_output/t7a).

| File | Content |
|---|---|
| `candidate-hashes.txt` | Candidate identity, tool versions, and SHA-256 values. |
| `t7.1-dead-code.txt` | Named-symbol trace. Supersedes the first invalid pattern run. |
| `t7.1-external-callers.txt` | External caller search. Contains one failed active-call subquery. |
| `t7.1-active-callers-corrected.txt` | Corrected active call sites. Ten definition lines and zero call sites. |
| `t7.2-hardcoding.txt` | Workbook benchmark and item categories. Supersedes the first relative-import run. |
| `t7.3-duplicate-logic.txt` | Status, day arithmetic, and overdue selection references. |
| `t7.4-interfaces.txt` | Exported functions and model, vctx, issue, and view shapes. |
| `t7.5-imports.txt` | Three Node import results and build order. |
| `t7.6-branches.txt` | Validate, derive, and boot branches. |
| `t7.7-coding-practice.txt` | Package fields, null rules, severity, date units, and JSDoc. |
| `t7.8-legacy-paths.txt` | CSV, theme, hidden controls, and fallback labels. |
| `phase-close-checks.txt` | Knowledge structural check, folder check, and test-placement check. |

## Limitations

- The approved Phase 7A scope did not include `npm ci`, Playwright installation, full test suites, harness runs, repeated builds, or browser checks. Those checks belong to later phases or to a separately approved run.
- T7.6 ranks branches by source location only. Execution-based ranking needs Phase 7C evidence.
- T7.2 records owners as open where code and workplan records do not name a business owner. No owner was assumed.
- The active external-caller search excluded `node_modules` and `test_output`. Archived HTML in other projects was not treated as a live consumer.
- `common/manifest.json` at execution declares common `1.6.2`, not the planning value `1.6.0`. This is a recorded candidate for T7.30.
- No JSON Schema validator is installed. Python `jsonschema`, Node `ajv`, `ajv-cli`, and `jsonschema` are absent. Full schema validation was not run. A read-only structural check passed: the JSON parses, all required root fields exist, and revision 1.93.0 has the required fields and version pattern.
- The 10 required PPP directories are present. Two historical `test_*.mjs` snapshots remain under `test_output/`. No new test file was placed outside `PPP/test/`.

## Acceptance

| Criterion | Decision |
|---|---|
| T7.1–T7.8 each have a linked check and evidence | PASS |
| Call graph and module interfaces are documented | PASS |
| Candidate findings include file, function, input, expected result, observation, and disposition | PASS |
| Actual SGT start and finish times are recorded for each task | PASS |
| No product code, HTML, test, harness, shared module, or configuration change | PASS |
| Canonical issue records I-191–I-204 linked to R-01–R-14 | PASS |
| Knowledge JSON parse and structural check | PASS |
| Full JSON Schema validation | NOT RUN — no validator installed |
| Required PPP folders present | PASS — 10/10 |
| No new test file placed outside `PPP/test/` | PASS — two pre-existing historical snapshots remain under `test_output/` |
| Full suites and browser runs executed | NOT IN SCOPE |

Phase 7A status: **Complete with candidate findings**. No blocker was confirmed. No release decision is made here.

## Follow-up

- Carry I-192, I-193, I-194, and I-204 to T7.14 for business-owner confirmation.
- Carry I-195 and I-196 to T7.13 for parity checks.
- Carry I-199 to T7.16 and T7.17 for execution evidence.
- Carry I-200 to T7.30 for version alignment.
- Carry I-201, I-202, and I-203 to T7.16 and T7.19 for fixture and lifecycle checks.
- Start Phase 7B only after a separate approval.

## References

- [Audit workplan](../PPP-Software-Engineering-Audit-Workplan.md) · [Developer workplan](../../PPP-Dashboard-Workplan.md) · [T6.9 retest](PPP-T6.9-Code-Quality-Fix-Retest.md)
- [Reader](../../src/xlsx-reader.mjs) · [Pipeline](../../src/pipeline.mjs) · [Renderer](../../src/render.mjs) · [Build](../../build.mjs)
- [Test log](../../log/test_log.md) · [Update log](../../log/update_log.md) · [Knowledge](../../knowledge.json)
