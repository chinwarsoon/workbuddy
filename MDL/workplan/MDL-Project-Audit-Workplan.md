# MDL Project Audit Workplan

## 1. Title and description

This workplan defines a complete audit of the MDL dashboard. The audit must prove that the delivered dashboard is built from the current source, works with the real workbook, and conforms to `Dashboard-UI-Design-Spec.md` revision 1.124.

The audit covers the delivered HTML, build source, shared modules, workbook data, browser behavior, exports, accessibility, responsiveness and project records. It does not fix defects. Each finding is recorded for separate review and approval.

The audit is complete only when every applicable specification clause has evidence, every test failure has a verified cause, and every skipped check has a reason.

## 2. Document control

| Field | Value |
|---|---|
| Document ID | WP-MDL-AUDIT-001 |
| Revision | 0.27 |
| Date | 2026-12-17 |
| Author | CodeBuddy (AI) |
| Status | COMPLETE — Phase H complete. All findings are CLOSED or ALIGNED. All five fix batches are complete. No finding is open. |
| Object | MDL dashboard delivery and project records |
| Related main phase | Phase 11.42 — audit complete (PASS); see main workplan §11.42 |
| Task ID scheme | `T11.42.<sequence>` |
| Spec authority | `Dashboard-UI-Design-Spec.md` revision 1.126 (audit baseline 1.124) |
| Report folder | `MDL/workplan/reports/MDL-Audit-2026-12-04/` |
| Issue records | I-177, I-178, I-179, I-180, I-182 and I-183 are ALIGNED. No fix batch remains open. |

### Version history

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.27 | 2026-12-17 | CodeBuddy (AI) | Corrected the final spec authority from rev 1.125 to rev 1.126. This matches the E-01 re-audit and the final audit report. No audit result changed. |
| 0.26 | 2026-12-17 | CodeBuddy (AI) | Stale record alignment. Set document control to rev 0.26 and PASS. Mark Phase G COMPLETE and H-02 CLOSED. Align issue records with the final traceability table. No audit result changed. |
| 0.25 | 2026-12-09 | CodeBuddy (AI) | E-01 aligned. Root spec rev 1.126 and the layout-only extract at 1.126 list six themes and use six themes in all active clauses. Common `C-16`, `U029` and WP-THEME-001 W7 record the shared change. Final audit verdict is now `PASS`. No product file changed. See `workplan/reports/MDL-E01-2026-12-09/re-audit.md`. |
| 0.24 | 2026-12-09 | CodeBuddy (AI) | I-183 aligned. G-01 to G-07 corrected across issue log, workplans, `AGENTS.md`, knowledge and audit records. `record-audit.mjs`: 178 total, summary sum 178, 133 register rows, 59 detail sections. Knowledge 1.0.14 uses record pointers and MDL-scoped totals. See `workplan/reports/MDL-I183-2026-12-09/re-audit.md`. |
| 0.23 | 2026-12-08 | CodeBuddy (AI) | Mapping correction only. G-01 to G-07 move from I-182 to I-183 in the fix-batch table, traceability, findings report and final report. No finding status changed. |
| 0.22 | 2026-12-08 | CodeBuddy (AI) | E-02 and E-03 aligned by MDL I-182. Sixteen direct probes added to `test_render.mjs`; render 253 / 0; three full harness runs pass 466 / 0 / 2 advisory / 41. The four product defects found by the probe map were closed by I-181. See `workplan/reports/MDL-I182-2026-12-08/re-audit.md`. |
| 0.21 | 2026-12-08 | CodeBuddy (AI) | D-02 and D-03 aligned by harness I008 and I009. Tier 6 alone: 65 / 0 / 0 / 0. Tier 8 alone: 90 / 0 / 0 / 0. Three full runs pass 466 / 0 / 2 advisory / 41. See harness U051 and `workplan/reports/MDL-D02-D03-2026-12-08/re-audit.md`. |
| 0.20 | 2026-12-08 | CodeBuddy (AI) | Batch 3 re-audit passed. C-01, C-02 and E-04 are ALIGNED under MDL I-180. Pipeline 111 / 0, render 237 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150). Three full harness runs pass 444 / 0 / 2 advisory / 41. Manual evidence for C2 and C3 is recorded in `harness-layout/run-mdl.txt`. See `workplan/reports/MDL-I180-2026-12-08/re-audit.md`. |
| 0.19 | 2026-12-08 | CodeBuddy (AI) | F-02 re-audit passed. MDL I-179 is ALIGNED. KPI grid uses 1560 / 1559 / 880 px and every card stays at least 210 px wide. Harness 1.74 adds nine Tier 4h checks; three full runs pass 444 / 0 / 2 advisory / 41. See `workplan/reports/MDL-I179-2026-12-08/re-audit.md`. |
| 0.18 | 2026-12-07 | CodeBuddy (AI) | Finding-to-issue links now include status, issue brief, log updates and priority order. No product file changed. |
| 0.17 | 2026-12-07 | CodeBuddy (AI) | F-01 re-audit passed. I-178 is ALIGNED. Verdict stays PASS WITH ADVISORY. See `workplan/reports/MDL-I178-2026-12-07/re-audit.md`. |
| 0.16 | 2026-12-06 | CodeBuddy (AI) | Corrected D-01 status in the Phase D result. No product file changed. |
| 0.15 | 2026-12-06 | CodeBuddy (AI) | D-01 re-audit passed. MDL I-177 and harness I007 are ALIGNED. Verdict changed to PASS WITH ADVISORY. See `workplan/reports/MDL-I177-H007-2026-12-06/re-audit.md`. |
| 0.14 | 2026-12-05 | CodeBuddy (AI) | Linked every audit finding to its proposed issue record and fix batch. No issue record was created. No product file changed. |
| 0.13 | 2026-12-05 | CodeBuddy (AI) | Phase H complete. Classified 19 findings, wrote the final report and traceability, and proposed five fix batches. Verdict FAIL. No product file changed. |
| 0.12 | 2026-12-05 | CodeBuddy (AI) | Ran all 18 record-placement steps and recorded the status of each step. No product file changed. |
| 0.11 | 2026-12-05 | CodeBuddy (AI) | Added the full record-placement audit procedure to Phase G. No product file changed. |
| 0.10 | 2026-12-05 | CodeBuddy (AI) | Phase G reopened for the record-placement check. Recorded findings G-04 to G-07. No product file changed. |
| 0.9 | 2026-12-05 | CodeBuddy (AI) | Phase G complete. Compared versions, recounted issue statuses, validated references and checked knowledge-base claims. Recorded findings G-01, G-02 and G-03. No product file changed. |
| 0.8 | 2026-12-05 | CodeBuddy (AI) | Phase F complete. Ran page, theme, viewport, filter, table, keyboard, workbook-variant and export probes. Recorded findings F-01 and F-02. Closed R-12 with real-workbook evidence. No product file changed. |
| 0.7 | 2026-12-05 | CodeBuddy (AI) | Phase E complete. Mapped all 56 assertions to evidence and recorded findings E-01, E-02, E-03 and E-04. Listed unresolved evidence required before Phase H. No product file changed. |
| 0.6 | 2026-12-05 | CodeBuddy (AI) | Phase D complete. Ran three full harness passes and eight tier passes, audited all skips and advisories, and recorded findings D-01, D-02 and D-03. No product file changed. |
| 0.5 | 2026-12-05 | CodeBuddy (AI) | Phase C complete. Ran all required suites, classified all 20 failures with linked earlier evidence, and recorded findings C-01 and C-02. No product file changed. |
| 0.4 | 2026-12-05 | CodeBuddy (AI) | Phase B complete. Backed up the delivered HTML, built twice with identical hashes, proved file:// operation with workbook load, and recorded one workbook-data observation. No new Phase B finding. |
| 0.3 | 2026-12-05 | CodeBuddy (AI) | Phase A complete. Froze the baseline manifest, repository state, versions, issue counts and test baselines. Recorded audit-process finding A-01 and pass A-02. No build or test ran in Phase A. |
| 0.2 | 2026-12-04 | CodeBuddy (AI) | Refresh the baseline after I-119, I-120 and I-172 closed. Record build 457,517 bytes, harness 433 / 2 / 2 / 41, render 225 / 237, pipeline 104 / 7 and zero open issues. No audit run. |
| 0.1 | 2026-12-04 | CodeBuddy (AI) | Initial audit plan. Defines scope, phases, evidence, pass criteria and approval gates. No product file changed. |

## 3. Object

The object is the delivered MDL dashboard and its evidence chain:

- `MDL/MDL-Dashboard.html`
- `MDL/build.mjs`
- `MDL/src/xlsx-reader.mjs`
- `MDL/src/pipeline.mjs`
- `MDL/src/render.mjs`
- `MDL/config/ui_help.json`
- `MDL/TWRP C3B2 - Master Document List.xlsx`
- Shared `tokens` and `welcome` modules
- MDL test suites
- `harness-layout` MDL configuration
- `harness-pipeline` MDL configuration
- Workplan, issue log, update log, test log and knowledge base

The object does not include the PPP dashboard, unrelated shared modules or a redesign of MDL.

## 4. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| A | Freeze repository, versions, hashes and current evidence | Baseline | COMPLETE | Phase A |
| B | Verify deterministic build and standalone delivery | Build | COMPLETE | Phase B |
| C | Run project, common and pipeline suites | Test | COMPLETE | Phase C |
| D | Run all `harness-layout` MDL tiers and audit skips | UI harness | COMPLETE | Phase D |
| E | Map all 56 spec assertions to evidence | Spec conformance | COMPLETE | Phase E |
| F | Test states, themes, viewports, data and exports | Functional and visual | COMPLETE | Phase F |
| G | Audit workplan, logs, knowledge and cross-source values | Documentation | COMPLETE | Phase G |
| H | Classify findings and issue the audit report | Reporting | COMPLETE | Phase H |

In scope:

- Build reproducibility and standalone `file://` operation.
- All five MDL pages: Overview, Progress, Overdue, Validation and Documents.
- All six themes: light, dark, sky, ocean, presentation and contrast.
- Layout values `one`, `two` and `three`.
- Font-scale values `small`, `normal` and `large`.
- Welcome states before and during workbook load.
- Filters, search, pagination, sorting, pinned columns, column chooser and resizing.
- Validation panels and counts.
- XLSX, CSV, PNG and Copy outputs.
- Print layout and transient-state suppression.
- Keyboard, focus, ARIA, contrast, reduced motion and responsive behavior.
- Error, empty, malformed and large-workbook cases.
- Version, status and issue cross-references.

Out of scope:

- Product fixes found by the audit.
- Specification changes.
- PPP or other dashboards.
- New feature design.
- Rewriting tests to make them pass.
- Acceptance of a failure only because an older log calls it pre-existing.
- Issue-log edits before the findings report is approved.

## 5. Index of content with links

- [1. Title and description](#1-title-and-description)
- [2. Document control](#2-document-control)
- [3. Object](#3-object)
- [4. Scope summary](#4-scope-summary)
- [5. Index of content with links](#5-index-of-content-with-links)
- [6. Dependencies and related tasks](#6-dependencies-and-related-tasks)
- [7. Evaluation and alignment with existing architecture](#7-evaluation-and-alignment-with-existing-architecture)
- [8. Implementation phases](#8-implementation-phases)
- [9. Risks and mitigation](#9-risks-and-mitigation)
- [10. Potential future issues](#10-potential-future-issues)
- [11. Success criteria](#11-success-criteria)
- [12. Approval and write boundary](#12-approval-and-write-boundary)
- [13. References](#13-references)

## 6. Dependencies and related tasks

| Dependency | State | Use in this audit |
|---|---|---|
| `Dashboard-UI-Design-Spec.md` 1.124 | Current authority | Defines all applicable MUST clauses and assertions |
| `harness-layout` 1.72 / MDL config 1.9 | Available | Runs Tiers 1–8 |
| `harness-pipeline` MDL config | Available | Verifies pipeline stage contract |
| `MDL/test/test_pipeline.mjs` | Available | Checks parser and model |
| `MDL/test/test_grid.mjs` | Available | Checks grid behavior |
| `MDL/test/test_shell.mjs` | Available | Checks shell behavior |
| `MDL/test/test_render.mjs` | Available | Checks rendering and interaction |
| `common/test/tokens.test.mjs` | Available | Checks shared token module |
| `common/test/welcome.test.mjs` | Available | Checks shared welcome module |
| I-119 | RESOLVED | Regression-check formula-cache warning |
| I-120 | RESOLVED | Regression-check independent dimensions and the W-data caveat |
| I-172 | RESOLVED | Regression-check export theme tokens |
| Delivered build | 457,517 bytes, common 1.5.5, welcome 1.4.6 | Baseline for build comparison |

### Recorded baseline that the audit must re-establish

| Item | Last recorded state | Audit position |
|---|---|---|
| MDL harness | 433 passed, 2 failed, 2 advisory, 41 skipped | Re-run. Do not accept the two failures or the 41 skips without evidence. |
| Tier 1 shell markers | 2 failures | Root-cause as product or harness defect |
| Render suite | 225 / 237 with 12 known failures | Re-run. Classify every failure. |
| Pipeline suite | 104 / 7 with 7 known failures | Re-run with the current workbook. Classify every failure. |
| Grid suite | 44 / 45 with 1 known geometry failure | Re-run. Confirm it is environmental or a product issue. |
| Project suites | TL052 current | Re-run. Do not treat TL052 as audit proof. |

No audit result is valid without a current command, current output and a retained log.

## 7. Evaluation and alignment with existing architecture

The audit uses the existing architecture and does not add a runtime component.

- The project already builds one standalone HTML file.
- The pipeline is already split into reader, model and render modules.
- The shared layout harness already supports MDL Tiers 1–8.
- The shared pipeline harness already supports MDL.
- The project already keeps three logs and a knowledge base.
- The test folder is the only project test location.

The audit adds only temporary read-only browser probes under the report folder. These probes must not alter product source, test source or the delivered HTML.

The audit must distinguish these cases:

1. Product defect.
2. Test defect.
3. Harness defect.
4. Stale test data.
5. Environment limitation.
6. Approved advisory condition.

A mismatch between any two sources is a finding. The audit does not resolve the mismatch.

## 8. Implementation phases

The audit has eight phases. Each phase ends with retained evidence and a short report. No product fix is included.

### Phase A — Freeze and baseline

Timeline: first audit step after approval.

Milestones and deliverables:

- T11.42.1 Freeze the baseline manifest.
- T11.42.2 Capture repository and version state.
- T11.42.3 Capture issue and test baselines.

What will be updated or created:

- `MDL/workplan/reports/MDL-Audit-2026-12-04/01-baseline.md`
- SHA-256 manifest for the delivered HTML, source files and both spec copies
- Git status and commit record

Risks and mitigation:

- The working tree can change during the audit. Record hashes before and after each phase.
- The spec copies can differ. Compare them byte for byte before any conformance verdict.
- A log can be stale. Use current commands and mark historical values as history.

Potential future issues:

- A dirty working tree can make the audit non-reproducible.
- A version mismatch can invalidate a later conformance claim.

Success criteria:

- One frozen baseline exists.
- All hashes and versions are recorded.
- The two spec copies are byte-identical or the difference is a finding.

References:

- `AGENTS.md` §13, §15 and §24
- `MDL/MDL-Dashboard-Workplan.md`
- `MDL/knowledge.json`

### Phase A result

Phase A is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/01-baseline.md`.

| ID | Finding | Status |
|---|---|---|
| A-01 | The working tree has changes at baseline. The audit uses the SHA-256 manifest, not the commit, as the freeze point. This can affect reproducibility. | `ALIGNED` — audit-process finding, not a product defect |
| A-02 | The two specification copies are byte-identical at revision 1.124. | `PASS` — no finding |

No product, test, build, log, or specification file changed in Phase A.

### Phase B — Build and standalone integrity

Timeline: after Phase A.

Milestones and deliverables:

- T11.42.4 Back up the delivered HTML.
- T11.42.5 Build twice and compare hashes.
- T11.42.6 Prove standalone `file://` operation.

What will be updated or created:

- `02-build-evidence.md`
- Baseline copy of the delivered HTML
- Both build logs
- Hash comparison

Risks and mitigation:

- `node MDL/build.mjs` writes `MDL-Dashboard.html`. Back up the file first.
- A build difference can be an intended source change or a reproducibility defect. Record it, do not hide it.
- The restore step can overwrite a new build. Restore only from the frozen baseline after evidence capture.

Potential future issues:

- A deterministic build can still contain stale shared-module content.
- A standalone page can still reference an external URL.

Success criteria:

- Two builds are identical.
- The delivered file matches the build, or the difference is a finding.
- No literal `common/` path, cross-file import, local `href` or local `src` remains.
- The page opens from `file://` and loads the workbook.

References:

- `MDL/build.mjs`
- `MDL/MDL-Dashboard.html`
- Shared spec assertions 15 and 51

### Phase B result

Phase B is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/02-build-evidence.md`.

| ID | Finding | Status |
|---|---|---|
| — | No new Phase B finding. | — |

Observation B-OBS-01: the workbook shows the known `W-FORMULAS` banner after load. This is source-data behavior, not a build or standalone defect. Phase C and Phase F must classify it.

No source, test, specification, log, or knowledge file changed in Phase B. The two builds matched the Phase A hash.

### Phase C — Automated project and shared suites

Timeline: after Phase B.

Milestones and deliverables:

- T11.42.7 Run the pipeline harness.
- T11.42.8 Run all MDL test suites.
- T11.42.9 Run the common token and welcome suites.
- T11.42.10 Classify every failure.

Commands:

```text
node harness-pipeline/harness.mjs --subproject mdl
node MDL/test/test_pipeline.mjs
node MDL/test/test_grid.mjs
node MDL/test/test_shell.mjs
node MDL/test/test_render.mjs
node common/test/tokens.test.mjs
node common/test/welcome.test.mjs
```

What will be updated or created:

- `03-suite-results.md`
- Raw stdout and stderr for each command
- Failure classification table

Risks and mitigation:

- The render suite can exhaust memory. Record the failure and use the approved synthetic-model workaround only as separate evidence.
- A stale workbook can cause false failures. Compare the workbook hash with the recorded fixture.
- A canvas warning can be environmental. Record the browser and Node versions.

Potential future issues:

- A test can pass for the wrong reason. Inspect assertions that changed with the product.
- A test can fail because the expected value is stale. Record the source of truth.

Success criteria:

- Every failure has one classification.
- No failure is called “pre-existing” without a linked older run and current evidence.
- A failure without a class blocks Phase H.

References:

- `MDL/log/test_log.md`
- `harness-pipeline/README.md`

### Phase C result

Phase C is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/03-suite-results.md`.

| ID | Finding | Status |
|---|---|---|
| C-01 | Test expectations and fixtures do not match the current frozen workbook and current product design. This reduces regression confidence. | `ALIGNED` — I-180 re-audit passed 2026-12-08 |
| C-02 | Two pipeline-harness checks need manual evidence. | `ALIGNED` — I-180 re-audit passed 2026-12-08 |

All 20 failures have one class and a linked earlier run. No new product defect is established by Phase C. R-12 needs a real-workbook check in Phase F.

### Phase D — Full harness audit

Timeline: after Phase C.

Milestones and deliverables:

- T11.42.11 Run the full MDL harness three times.
- T11.42.12 Run Tiers 1–8 separately.
- T11.42.13 Audit every skip and advisory.
- T11.42.14 Audit the MDL harness configuration.

Commands:

```text
node harness-layout/harness.mjs --dashboard mdl
node harness-layout/harness.mjs --dashboard mdl --tier 1
node harness-layout/harness.mjs --dashboard mdl --tier 2
node harness-layout/harness.mjs --dashboard mdl --tier 3
node harness-layout/harness.mjs --dashboard mdl --tier 4
node harness-layout/harness.mjs --dashboard mdl --tier 5
node harness-layout/harness.mjs --dashboard mdl --tier 6
node harness-layout/harness.mjs --dashboard mdl --tier 7
node harness-layout/harness.mjs --dashboard mdl --tier 8
```

What will be updated or created:

- `04-harness-results/`
- One log for each full run
- One log for each tier
- Skip and advisory register

Risks and mitigation:

- The full run can be flaky. Three runs separate a stable failure from a transient one.
- Tier 6 currently has an empty chart-board list. Record the gap and use independent probes for chart hover coverage.
- A skipped check can hide a defect. No skip is accepted without a clause-based reason.
- The MDL config can omit a check. Compare the config with the applicable assertion list.

Potential future issues:

- A harness pass can be too narrow. Add an independent probe when the check covers only one selector or one state.
- A harness fail can be a harness defect. Record evidence before any product change.

Success criteria:

- Three full runs have consistent results, or each difference is explained.
- Every pass, fail, warning and skip has a reason.
- Every applicable assertion is enabled or has a manual evidence step.

References:

- `harness-layout/checks/mdl.mjs`
- `harness-layout/README.md`
- `MDL/log/test_log.md`

### Phase D result

Phase D is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/04-harness-results.md`.

| ID | Finding | Status |
|---|---|---|
| D-01 | The delivered HTML lacks `data-shell="statusbar"`, `data-shell="filter-area"` and `data-shell="body"`. Tier 1 fails two stable shell-zone assertions. | `CLOSED` — re-audit passed 2026-12-06. I-177 is ALIGNED. |
| D-02 | `harness-layout/checks/mdl.mjs` has `hover.boards: []`. Tier 6 does not cover chart hover. | `ALIGNED` — harness I008 re-audit passed 2026-12-08 |
| D-03 | Tier 8 fails 79 checks when run alone because the workbook is not loaded. The same checks pass in the full harness sequence. | `ALIGNED` — harness I009 re-audit passed 2026-12-08 |

Three full runs are consistent. Every skip and advisory has a reason in the Phase D registers. D-02 was closed by harness I008 on 2026-12-08.

### Phase E — UI-spec conformance matrix

Timeline: after Phase D.

Milestones and deliverables:

- T11.42.15 Classify all 56 assertions.
- T11.42.16 Map each applicable assertion to evidence.
- T11.42.17 Record each non-applicable assertion with a clause-based reason.

What will be updated or created:

- `05-spec-matrix.md`
- One row per assertion: number, clause, applicability, evidence and verdict
- A list of unresolved evidence gaps

Evidence types:

- Harness check name and tier
- Project test name
- Computed-style browser probe
- DOM and ARIA probe
- Screenshot
- Manual interaction record

Risks and mitigation:

- A clause can apply even when a harness tier skips it. Read the clause, not only the Tier list.
- A screenshot can prove appearance but not behavior. Pair it with a DOM or interaction probe.
- A “not applicable” label can hide a defect. Cite the clause and the dashboard structure.

Potential future issues:

- A spec assertion can be ambiguous. Record the interpretation and request review.
- A conformance row can cite a test that no longer exists. Verify the test path and assertion name.

Success criteria:

- All 56 assertions are classified.
- No assertion is left unknown.
- Every applicable assertion passes or has a finding.
- Every not-applicable assertion has a reason.

References:

- `Dashboard-UI-Design-Spec.md` §8.2
- `MDL/MDL-Dashboard-Workplan.md` §11.4

### Phase E result

Phase E is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/05-spec-matrix.md`.

| ID | Finding | Status |
|---|---|---|
| E-01 | Assertion 1 says five themes. MDL and the current spec support six. The clause wording is stale. | `ALIGNED` — spec rev 1.126 re-audit passed 2026-12-09 |
| E-02 | Assertions 9, 16, 19, 28 and 30 have no direct evidence. | `ALIGNED` — I-182 re-audit passed 2026-12-08 |
| E-03 | Assertions 2, 5, 6, 20, 29, 31, 34, 35, 38 and 41 have partial coverage only. | `ALIGNED` — I-182 re-audit passed 2026-12-08 |
| E-04 | Assertions 17, 32 and 37 fail because of stale tests or fixture gaps. This links to C-01. | `ALIGNED` — I-180 re-audit passed 2026-12-08 |

All 56 assertions have one row. Every non-applicable assertion has a clause-based reason. Unresolved evidence is listed in the Phase E report.

### Phase F — States, data, themes and exports

Timeline: after Phase E.

Milestones and deliverables:

- T11.42.18 Test pages, themes and viewports.
- T11.42.19 Test filters, tables, welcome and keyboard behavior.
- T11.42.20 Test workbook variants and error paths.
- T11.42.21 Test XLSX, CSV, PNG, Copy and print.
- T11.42.22 Regression-check I-119, I-120 and I-172.

Test matrix:

| Dimension | Values |
|---|---|
| Pages | Overview, Progress, Overdue, Validation, Documents |
| Themes | light, dark, sky, ocean, presentation, contrast |
| Viewports | 1920×1080, 1440×900, 1280×720, 1024×768, 880×720 |
| Layouts | one, two, three |
| Font scale | small, normal, large |
| Sidebar | expanded, collapsed, resized |
| Welcome | empty, pick, loading, success, error |
| Tables | first page, middle page, last page, empty |
| Exports | XLSX, CSV, PNG, Copy, print |

Data variants:

- Real workbook.
- Empty workbook.
- Missing `Code` sheet.
- Malformed rows.
- Formula-error cells.
- More than 200 rows.
- Deleted, void and superseded stages.
- Extra and unrequired files.

What will be updated or created:

- `06-state-and-theme-matrix.md`
- `screenshots/`
- `probes/`
- Export files and checksum records

Risks and mitigation:

- Visual review can be subjective. Record the measured value and the screenshot.
- A large workbook can slow the run. Record timings and memory.
- A theme defect can appear only in export. Capture the exported image and inspect it.
- A manual test can be unrepeatable. Record exact steps, data and viewport.

Potential future issues:

- A fix can change several themes. Re-run the full theme matrix after any fix.
- A workbook defect can look like a dashboard defect. Separate source-data findings.

Success criteria:

- Every state in the matrix has a result.
- No Critical or High behavior remains unrecorded.
- Every export uses the correct data and the active theme.
- I-119, I-120 and I-172 remain fixed with current evidence, including the I-120 workbook-data caveat.

References:

- `MDL/config/ui_help.json`
- `MDL/TWRP C3B2 - Master Document List.xlsx`
- `harness-layout/checks/mdl.mjs`

### Phase F result

Phase F is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual.md`.

| ID | Finding | Status |
|---|---|---|
| F-01 | Browser console reports a negative SVG `rect` width on Progress, Overdue, Validation and Documents. | `CLOSED` — re-audit passed 2026-12-07. I-178 is ALIGNED. |
| F-02 | Desktop KPI card width is 193 px. Assertion 16 records a 210 px contract. | `CLOSED` — re-audit passed 2026-12-08. I-179 is ALIGNED. |

R-12 is closed by the real-workbook Overdue order result. E-02 is reduced. D-02 and D-03 are closed by harness I008 and I009. E-01 is ALIGNED after spec rev 1.126.

### Phase G — Project records and cross-source alignment

Timeline: after Phase F.

Milestones and deliverables:

- T11.42.23 Compare versions across all sources.
- T11.42.24 Recount issue statuses.
- T11.42.25 Verify update, task and test references.
- T11.42.26 Verify workplan and knowledge-base claims.
- T11.42.31 Build the record index.
- T11.42.32 Check each record against its approved home.
- T11.42.33 Record the record-placement results.

Cross-source concepts:

| Concept | Sources |
|---|---|
| Dashboard version | Workplan, `APP_VERSION`, welcome footer, status bar |
| Common manifest | `common/manifest.json`, delivered meta tag, workplan |
| Welcome version | `common/welcome`, delivered HTML, workplan, knowledge |
| Tokens version | `common/tokens`, manifest, workplan, knowledge |
| Spec revision | Root spec, bundled spec, workplan, harness |
| Harness revision | `harness.mjs`, `checks/mdl.mjs`, test log |
| Issue status | Issue log summary, issue rows, workplan, knowledge |
| Test evidence | Test log, issue resolution, workplan task table |

What will be updated or created:

- `07-documentation-audit.md`
- Version and status comparison table
- Cross-reference defect list
- Record-placement results in the same report

Risks and mitigation:

- A version can appear in many forms. Compare exact strings and the delivered meta tag.
- A status count can be stale. Recount rows, do not copy the prior total.
- A workplan can describe a planned state. Separate delivered facts from plans.

Potential future issues:

- A documentation defect can block issue closure. Record it as a finding.
- A knowledge-base claim can be stale. Compare it with the delivered file.

Success criteria:

- Every shared value agrees across its sources.
- Issue status totals match the rows.
- Every resolved issue has task and test evidence.
- No stale shell, version or status text remains.

References:

- `MDL/log/issue_log.md`
- `MDL/log/update_log.md`
- `MDL/log/test_log.md`
- `MDL/knowledge.json`
- `AGENTS.md` §2, §24, §26 and §27

### Record-placement audit procedure

1. Read `AGENTS.md` §2, §3, §26, §27 and §28.
2. List all record files in `MDL/`.
3. Build an index of every record ID and its file.
4. Put each occurrence in one of two groups.
5. Name the groups `record` and `reference`.
6. Mark a record outside its approved home.
7. Mark a reference that copies record content.
8. Check every `Ixxx` in workplan and knowledge against `issue_log.md`.
9. Check every `Uxxx` against `update_log.md`.
10. Check every `TLxxx` against `test_log.md`.
11. Check each `RESOLVED` or `ALIGNED` issue for `Updates:` and `Tests:` fields.
12. Check each completed code task for a `TLxxx`.
13. Check each `Uxxx` marked done for an `Ixxx` and a task ID.
14. Compare version values across `knowledge.json`, the delivered meta tag and the harness config.
15. Check statements in `AGENTS.md` against the files that exist.
16. Record each result with file path, line number and evidence.
17. Do not edit any file in this step.
18. Present the result for approval before any fix.

### Record-placement audit status

| Step | Status | Evidence |
|---|---|---|
| 1 | DONE | `AGENTS.md` §2, §3, §26, §27 and §28 read. |
| 2 | DONE | `MDL/`, `MDL/log/` and `MDL/workplan/` listed. |
| 3 | DONE | `record-audit.mjs`: 178 unique IDs, 52 detail sections, 133 register rows. |
| 4 | DONE | Occurrences grouped as `record` or `reference` in report §6.1. |
| 5 | DONE | Groups named `record` and `reference` in report §6.1. |
| 6 | DONE | G-04 and G-05 mark records outside the approved home. |
| 7 | DONE | G-05 and G-06 mark references that copy record content. |
| 8 | DONE | Issue IDs in workplans and knowledge exist in `issue_log.md`. |
| 9 | DONE | `record-audit.mjs`: 23 `U` IDs, `missingUpdates: []`. |
| 10 | DONE | `record-audit.mjs`: 25 `TL` IDs, `missingTests: []`. |
| 11 | EXCEPTION | Legacy register rows have no `Updates:` or `Tests:` segments. No retrofit is required before migration. |
| 12 | DONE | No `[Code]` task rows exist. Fix workplan tasks carry `TL052`. |
| 13 | EXCEPTION | Six update-log detail entries have an empty issue field. Work items are present. |
| 14 | DONE | `version-audit.mjs` rerun. Script nulls for status bar and spec revision are covered by earlier Phase G manual checks. |
| 15 | DONE | The `AGENTS.md` §27 statement was checked. See G-04. |
| 16 | DONE | This table and report §6.1 record file paths and line numbers. |
| 17 | DONE | The check used read-only actions. Status recording happened after approval. |
| 18 | DONE | Results are presented for approval. No fix was applied. |

Steps 11 and 13 show legacy-format exceptions. They stay in this status table. They are not new findings until you approve them.

### Phase G result

Phase G is COMPLETE. The record-placement check closed. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/07-documentation-audit.md` and I-183 re-audit.

| ID | Finding | Status |
|---|---|---|
| G-01 | Issue log row-count note is stale. It says 134 register rows and 42 detail sections. Current counts are 133 and 52. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |
| G-02 | Audit workplan document control says Phase 11.42 is reserved for the audit. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |
| G-03 | Main workplan §11.42 heading still says Project audit proposal. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |
| G-04 | `AGENTS.md` §27 says that no `*_log.md` files exist. The folder `MDL/log/` has three logs. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |
| G-05 | `MDL/knowledge.json` `known_issues` copies full issue records for I-119, I-120, I-172 and C-03 outside the issue log. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |
| G-06 | Three fix workplans keep `OPEN` states for issues that are closed in the issue log. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |
| G-07 | Knowledge totals show one deferred issue. The issue log shows zero deferred issues and one aligned issue. | `ALIGNED` — I-183 re-audit passed 2026-12-09 |

Version, reference and status checks pass. Record-placement checks found G-04 to G-07. I-183 aligned all seven findings on 2026-12-09. Phase H classified them.

### Phase H — Findings and audit report

Timeline: after Phases A–G.

Milestones and deliverables:

- T11.42.27 Classify findings by severity.
- T11.42.28 Write the final audit report.
- T11.42.29 Propose issue records and fix batches.
- T11.42.30 Request approval for the fix phase.

What will be updated or created:

- `08-findings.md`
- `08-final-audit-report.md`
- `traceability.csv`
- Proposed issue list, without creating issue records

Severity model:

| Severity | Meaning |
|---|---|
| Critical | Blocks delivery or causes wrong data |
| High | Breaks a MUST clause or a main workflow |
| Medium | Limits conformance or causes workarounds |
| Low | Cosmetic or documentation-only |
| Advisory | Reported, not release-blocking, with an approved reason |

Risks and mitigation:

- A report can mix evidence with opinion. Keep the command and artifact reference with each finding.
- A fix batch can hide a regression. One fix batch needs one re-audit scope.
- A finding can duplicate an existing issue. Link it to a new proposed ID or to a resolved issue for regression.

Potential future issues:

- A product fix can invalidate screenshots and counts. Re-run the affected phases after approval.
- A spec change can alter the matrix. Freeze the spec revision for the audit.

Success criteria:

- Every finding has evidence, impact, severity and a proposed action.
- Every unresolved test or skip maps to a finding or an approved advisory.
- The report states the final verdict: PASS, PASS WITH ADVISORY, or FAIL.
- No product file changed during the audit.

References:

- All prior audit artifacts
- `AGENTS.md` §16 and §26

### Phase H result

Phase H is COMPLETE. Evidence: `MDL/workplan/reports/MDL-Audit-2026-12-04/08-findings.md`, `MDL/workplan/reports/MDL-Audit-2026-12-04/08-final-audit-report.md` and `MDL/workplan/reports/MDL-Audit-2026-12-04/traceability.csv`.

| ID | Finding | Status |
|---|---|---|
| H-01 | D-01 re-audit passed. Final verdict is PASS. | `CLOSED` — MDL I-177 and harness I007 are ALIGNED |
| H-02 | Five fix batches were approved and completed. Each batch has an issue record, evidence and a re-audit. | `CLOSED` — no batch remains open |

### Finding-to-issue links

D-01 and F-01 have created issue records. Other links are proposed. Shared harness and shared spec IDs are allocated by their owners. The sequence follows priority. Resolve the rows one by one.

| Seq | Priority | Finding | Issue | Issue brief | Status | Log updates | Batch |
|---:|---|---|---|---|---|---|---|
| 1 | P1 | D-01 | I-177 / harness I007 | Static shell declarations missing | ALIGNED | U065, harness U049 / TL053 | 1 |
| 2 | P2 | F-01 | I-178 | Negative SVG rectangle width | ALIGNED | U066 / TL054 | 2 |
| 3 | P2 | F-02 | I-179 | KPI card width mismatch | ALIGNED | U067, harness U050 / TL055 | 2 |
| 4 | P3 | C-01 | I-180 | Stale test expectations and fixtures | ALIGNED | U068, TL056 | 3 |
| 5 | P3 | C-02 | I-180 | Missing manual pipeline-harness evidence | ALIGNED | U068, TL056 | 3 |
| 6 | P3 | D-02 | I008 | No chart hover coverage | ALIGNED | harness U051 | 3 |
| 7 | P3 | D-03 | I009 | Tier 8 fails in isolation | ALIGNED | harness U051 | 3 |
| 8 | P3 | E-02 | I-182 | Evidence gaps for five assertions | ALIGNED | U070, TL058 | 4 |
| 9 | P3 | E-03 | I-182 | Partial coverage for ten assertions | ALIGNED | U070, TL058 | 4 |
| 10 | P3 | E-04 | I-180 | Stale tests for three assertions | ALIGNED | U068, TL056 | 3 |
| 11 | P3 | G-05 | I-183 | Issue details copied into knowledge | ALIGNED | U071, TL059 | 5 |
| 12 | P4 | A-01 | — | Dirty tree at baseline | ALIGNED | — | — |
| 13 | P4 | E-01 | C-16 | Spec says five themes | ALIGNED | U029 | 4 |
| 14 | P4 | G-01 | I-183 | Issue log counts stale | ALIGNED | U071, TL059 | 5 |
| 15 | P4 | G-02 | I-183 | Audit workplan stale wording | ALIGNED | U071, TL059 | 5 |
| 16 | P4 | G-03 | I-183 | Main workplan stale heading | ALIGNED | U071, TL059 | 5 |
| 17 | P4 | G-04 | I-183 | Governance says no logs exist | ALIGNED | U071, TL059 | 5 |
| 18 | P4 | G-06 | I-183 | Closed issues shown open | ALIGNED | U071, TL059 | 5 |
| 19 | P4 | G-07 | I-183 | Knowledge totals mix scopes | ALIGNED | U071, TL059 | 5 |

No product, test, harness, spec, log or knowledge file changed in Phase H. The delivered HTML hash is unchanged.

### D-01 re-audit

The approved fix changed `MDL/build.mjs` and `harness-layout/harness.mjs`. The rebuilt HTML hash is `3BCE454293F47AEF9E9CDAFDC1C6889D6B8963FF12CD0B7EA3BB7EE40E5B66E2`. Tier 1 passed 20 / 0. Three full runs passed 435 / 0 / 2 advisory / 41. MDL I-177 and harness I007 are ALIGNED. See `workplan/reports/MDL-I177-H007-2026-12-06/re-audit.md`.

### F-01 re-audit

The approved fix changed `MDL/src/render.mjs`. The rebuilt HTML hash is `6BC72E091B5EEA76122BA877A39C1C2DF21F9CC71AA8CB21A57A6597C603FBFD`. The console probe found no error. Three full runs passed 435 / 0 / 2 advisory / 41. MDL I-178 is ALIGNED. See `workplan/reports/MDL-I178-2026-12-07/re-audit.md`.

## 9. Risks and mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| The audit accepts old failures as baseline | A real defect ships | Re-run and classify every failure |
| A harness skip hides a gap | False PASS | Record a reason for every skip and add an independent probe where coverage is thin |
| The build overwrites the delivered file | Loss of baseline | Back up first and compare hashes |
| The workbook changes during the audit | Results are not reproducible | Record the workbook hash and use one frozen copy |
| A test passes against stale expected values | False confidence | Compare expected values with the current source of truth |
| Visual review is subjective | Disputed finding | Record measured values and screenshots |
| Logs are edited before findings approval | Premature issue state | Write audit evidence first, create issue records only after approval |
| The audit expands into fixes | Scope and evidence loss | Stop at findings and request a separate fix approval |

## 10. Potential future issues

- A fix phase may need separate workplans for product, harness and documentation changes.
- I-120 needs a recalculated workbook to validate 38 → 53; the current W column is `#VALUE!` in 5,123 active records.
- I-119 has synthetic cache coverage and a real-workbook count; a production fixture may still be useful.
- I-172 has token-level export coverage; a six-theme rendered-image review remains.
- Harness coverage may need a new chart-hover configuration for MDL.
- The main workplan now carries §11.42 for this audit.
- New findings may need new issue IDs after the report is reviewed.

## 11. Success criteria

The audit passes only when all these conditions are true:

1. The delivered HTML is reproducible from current source.
2. The page runs from `file://` without an external dependency.
3. All project, common and pipeline suites pass, or each failure has an approved advisory reason.
4. All applicable harness checks pass.
5. Every skip has a clause-based reason.
6. All 56 spec assertions are classified.
7. Every applicable assertion has evidence.
8. No Critical or High finding remains open.
9. XLSX, CSV, PNG, Copy and print outputs are correct in all six themes.
10. Issue, update, test and knowledge records agree with the delivered product.
11. The final report can be reproduced from the recorded commands and artifacts.
12. Every record type has one approved home.

A green harness alone does not satisfy this workplan.

## 12. Approval and write boundary

Approval of this workplan permits these audit actions:

1. Create the report folder and temporary probe scripts under `MDL/workplan/reports/MDL-Audit-2026-12-04/`.
2. Back up and rebuild `MDL-Dashboard.html` for build verification.
3. Run all listed project, common, pipeline-harness and layout-harness commands.
4. Capture logs, screenshots and export artifacts.
5. Write audit entries to `MDL/log/test_log.md` and `MDL/log/update_log.md`.
6. Restore the delivered HTML from the frozen backup after the build check.

Approval does not permit:

- Product source changes.
- Test changes that make a failure pass.
- Harness changes that weaken a check.
- Spec changes.
- Issue-record creation before the findings report is approved.
- Fixes found during the audit.

Each fix batch needs a separate approval. The fix batch must reference the audit finding and repeat the affected audit phases.

## 13. References

- `AGENTS.md` §2, §13, §15, §16, §18, §24, §26 and §27
- `Dashboard-UI-Design-Spec.md` revision 1.124, especially §3, §4, §6, §7, §8.2 and §18
- `harness-layout/spec/Dashboard-UI-Design-Spec.md`
- `MDL/MDL-Dashboard-Workplan.md`
- `MDL/log/issue_log.md`
- `MDL/log/update_log.md`
- `MDL/log/test_log.md`
- `MDL/knowledge.json`
- `MDL/build.mjs`
- `MDL/src/xlsx-reader.mjs`
- `MDL/src/pipeline.mjs`
- `MDL/src/render.mjs`
- `MDL/config/ui_help.json`
- `MDL/test/test_pipeline.mjs`
- `MDL/test/test_grid.mjs`
- `MDL/test/test_shell.mjs`
- `MDL/test/test_render.mjs`
- `common/test/tokens.test.mjs`
- `common/test/welcome.test.mjs`
- `harness-layout/harness.mjs`
- `harness-layout/checks/mdl.mjs`
- `harness-pipeline/harness.mjs`
- `MDL/workplan/reports/`
