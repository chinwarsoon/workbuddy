# PPP Audit Phase G — Records and folders

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded the PPP inventory, cross-source findings, and proposed document and folder changes. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-G-001 |
| Status | Review complete with findings. Cleanup proposals await owner review. |
| Approval | The owner authorized Phase G on 2026-12-11. |
| Records | TL077 and U100–U103 |

## Contents

[Scope and method](#scope-and-method) · [Record findings](#record-findings) · [Folder and reference review](#folder-and-reference-review) · [Cleanup decisions](#cleanup-decisions) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Scope and method

Review PPP's active and historical records, project directories, repository consumers, and prior phase evidence. Use local file hashes, Git tracking state and tracked text references, active audit links, and the issue-log status codes. The evidence excludes file contents from the ignored tool memory. It records local file counts and sizes for that directory. The inventory predates the Phase G record updates. [Inventory and references](phase-g-evidence/inventory-and-records.json) · [Reproduction script](phase-g-evidence/record-check.py)

| Milestone | Time on 2026-12-11 SGT | Evidence |
|---|---|---|
| G1 · Record checks | Began at approximately 14:13 | Developer workplan, audit workplan, logs, knowledge and delivered metadata comparison. |
| G2 · Folder inventory | 14:15:34–14:15:51 for the scripted pass | 236 files before Phase G deliverables. The follow-up read verified the history references and active paths. |
| G3 · Cleanup proposals | After the G1 and G2 comparisons | Decision table with owners, reference impacts, success checks and rollback. |

## Record findings

| ID | Finding | Evidence and effect |
|---|---|---|
| G-01 | Current navigation and interaction text is stale. | Developer workplan §§5.10–5.11 describe seven anchor links on one page and native-only tooltips. The delivered dashboard has five routes and chart and KPI detail, including tested keyboard or touch paths. The workplan header already names the five pages. Correct the current sections and keep the P8 adoption history. [Developer workplan](../../../PPP-Dashboard-Workplan.md#510-pages-and-navigation-current) · [Phase F](06-procurement-and-browser.md) |
| G-02 | P10 heading and issue priorities do not match the records. | Developer workplan §8.18 says OPEN while P10-01 through P10-09 say DONE and their issue rows are resolved. The issue-log priority list still states I-121 through I-131 are open. Their canonical rows say RESOLVED. I-156 is the one open canonical issue. The chronology of the old priority text remains historical evidence. [Developer workplan](../../../PPP-Dashboard-Workplan.md) · [Issue log](../../../log/issue_log.md#priority-resolution-sequence) |
| G-03 | Canonical issue row shape and references are inconsistent. | Counts match the summary: 77 canonical rows, comprising 56 resolved, 19 aligned, one open, and one not implemented. I-80 through I-156 are continuous and unique. Seven rows, I-140 through I-146, have eight fields instead of nine and omit the date field. Of 75 closed canonical rows, 37 have no explicit U ID and 37 have no explicit TL ID. Existing explicit references resolve. The 42 legacy rows have 37 gaps before I-80. Historical aggregate and archived references cover some gaps, so check provenance before assigning any missing IDs. [Record inventory](phase-g-evidence/inventory-and-records.json) |
| G-04 | Current knowledge and harness records have gaps. | Product version `1.59` agrees across APP_VERSION, the delivered footer and knowledge metadata. Knowledge instance version `1.0.0` is separate from file revisions. Its architecture summary still describes four pages and five themes, and its known-issues list omits I-156. The PPP workplan and delivery agree on common `1.5.5`, tokens `1.4.1` and welcome `1.4.6`. The current manifest is `1.6.0`; the PPP layout adapter does not set `welcome.pin`, which explains assertion 51. [Knowledge](../../../knowledge.json) · [Phase B](02-build-and-offline.md) · [Phase E](05-spec-matrix.md) |
| G-05 | The retired note points to headings absent from the active file. | `codecheck.md` names §§14 and 15.17 in the root developer workplan. Archive rev 1.48 retains only index pointers to those headings. Git commit `ba314a3` contains both original sections at lines 894 and 1555 in `PPP/PPP-Dashboard-Workplan.md`. The migrated log carries I-55–I-59. Preserve the original note and link its correct historical source. [Retired note](../../../codecheck.md) · [Archive index](../../../archive/PPP-Dashboard-Workplan_v1.48_2026-11-01.md) |

The Phase A–F report links resolved. The U and TL logs had no duplicate entry IDs. The shared root and layout extract agree on all 56 specification assertion rows. The knowledge file parses as JSON. Full schema validation was unavailable because the local Python environment lacks `jsonschema` and Node could not resolve `ajv`. [Phase E matrix](05-spec-matrix.md) · [Knowledge schema](../../../../config/schemas/knowledge_base_schema.json)

## Folder and reference review

| Area | Current role and consumers |
|---|---|
| Root build, HTML, workbook, `src/`, `asset/`, and `config/` | Active inputs and delivery. The root README names the build and standalone. The build reads and writes the root HTML and reads modules, the logo, and help configuration. The PPP Node tests, browser audit probes, and both harnesses depend on existing paths. The workbook is at the root and several Python diagnostics use it directly. |
| `workplan/`, root developer workplan, `log/`, and `knowledge.json` | Active records. The pipeline adapter reads the root developer workplan via `workplan`. Common's welcome plan points to §8.16. The audit workplan and reports belong below `workplan/`. The canonical issue and evidence logs belong below `log/`. |
| `arch/`, `archive/`, and `.backup/` | Five tracked legacy files in `arch/`, two tracked archive snapshots, and ten tracked backup files. The hash scan found no byte duplicates within or across these three groups. The old documents and logs contain references to their own archived paths or backup names. Several backup files record distinct pre-change states. |
| `.workbuddy/` | Seven ignored local files under the tool directory. Keep local and preserve ownership. The audit only captured file metadata for this area. |
| `test/` and `test_output/` | Twelve tracked active test or diagnostic files sit under `test/`. `arch/test_parser.js` is a legacy snapshot. Six historical files remain tracked in `test_output/` and `phase-b/` is untracked and unignored. `ppp_run1.html` and `ppp_run2.html` are byte-identical. Several Phase B report and log references depend on `phase-b/`; the audit report folder holds the dated durable evidence. |
| Standard folder gaps | Section 7 expects `data/`, `output/`, `ui/`, `engine/` and `docs/`. Those folders are absent. The corresponding live files use root, `src/`, and `asset/` paths. Folder design needs an owner decision because a migration would change documented entry points and harness paths. |

The search index records candidate references by file family. It includes historical and cross-project mentions. Review exact paths and links again for the selected move before editing. [Tracked reference index](phase-g-evidence/inventory-and-records.json) · [Repository directory](../../../../README.md) · [Layout adapter](../../../../harness-layout/checks/ppp.mjs) · [Pipeline adapter](../../../../harness-pipeline/checks/ppp.mjs) · [Shared welcome workplan](../../../../common/workplan/Welcome-Page-Workplan.md)

## Cleanup decisions

| Order | Proposed action and target | Consumers and evidence to preserve | Acceptance and rollback |
|---:|---|---|---|
| 1 | **Correct in place.** Update `PPP-Dashboard-Workplan.md` §§5.10, 5.11 and 8.18, and align `knowledge.json` architecture and known-issues facts. | Keep the original P8/P10 decisions and the dashboard version. Link the Phase C/F route and detail evidence and the existing I-156 row. Keep the instance version and record the new file revisions. | Verify five routes, six themes, issue status, and evidence links against the audited delivery. Validate knowledge against the schema when a validator is available. Roll back via revision records and a superseding update. |
| 2 | **Correct in place.** Repair priority entries and seven canonical rows in `log/issue_log.md`. Attach verified update, test and task references where available. | Preserve the discovery text and the legacy appendix. Recover dates and references from original history or identify missing provenance. Keep resolved records and their current status. | Recount all statuses, verify nine fields, test references and ID uniqueness, and compare the untouched history sections byte for byte. Restore the recorded prior revision if needed. |
| 3 | **Correct the historical pointer.** Add a durable, commit-qualified reference for retired `codecheck.md` from the active developer workplan. Consider archiving the note only once references are updated. | Preserve both original sections at `ba314a3`, the retired note, and migrated I-55–I-59. Use a copy under `archive/` if a local snapshot is preferred. | Resolve both historical pointers before any move. Reverse the pointer edit and restore the note at its former path if moved. |
| 4 | **Consolidate archives.** Propose `arch/` to `archive/legacy/` and tracked `.backup/` snapshots to `archive/pre-welcome-2026-12-01/`. Retain `.workbuddy/` locally. | Preserve all existing snapshots, filenames, and hashes. Review each legacy relative path and references in the MDL workplans, logs, and historical narratives. | Compare pre-move and post-move hashes and verify references. Reverse the moves and their accompanying link edits if required. |
| 5 | **Set evidence retention.** Review the six tracked `test_output/` files as historical evidence and propose a named archive location such as `archive/test-output/`. Document which future runtime files are disposable. | Keep both named HTML snapshots until their provenance is recorded even though they match byte for byte. Preserve Phase B report links and byte-for-byte build input evidence. Keep the dated audit reports and required Phase F exports. | Check all evidence links and whether each retained artifact is reproducible. Reverse the archive moves and any ignore-policy revision if approved. |
| 6 | **Decide standard layout.** Establish purposes for `data/`, `output/`, `ui/`, `engine/`, and `docs/` before migration. Candidate locations are `data/` for the workbook, `engine/` for source, and `docs/` for active documentation. Preserve the root launch and shell paths until the owner approves a replacement contract. | Update all affected build, tests, harnesses, README, shared workplans and audit references in the same edit cycle. Evaluate whether `embed_logo.cjs` still has an active consumer before archiving it. | Run the full PPP suite, both harnesses and an isolated reproduction and offline load for any active relocation. Reverse the path changes and code and documentation edits together. |
| 7 | **Propose a shared harness change.** Record common `1.5.5` in the PPP layout adapter pin if the owner retains the current delivery pin. | The root specification allows a documented pin. Coordinate with the layout owner. Phase B evidence proves the pinned delivery. | Tier 1 assertion 51 should pass for PPP with the same delivered HTML. Revert the adapter change if the approved pin changes. |

## Acceptance and follow-up

- [x] Compare the active records and identify historical or missing evidence.
- [x] Inventory the project tree, verify the documented layout gaps, and map path consumers.
- [x] Record cleanup proposals with preservation and rollback steps.

Phase G is complete. The discrepancies are inputs to the Phase H verdict and fix proposals. Cleanup actions and Phase H execution await owner approval. [Audit workplan](../../PPP-Project-Audit-Workplan.md)
