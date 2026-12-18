# MDL — I-184 review duration warning fix workplan

## Revision control

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.1 | 2026-12-16 | CodeBuddy (AI) | Initial approved plan for the I-184 coded warning. No product file changed in this revision. |
| 0.3 | 2026-12-17 | CodeBuddy (AI) | Phases 1 to 4 complete. HTML rebuilt and all suites and harnesses verified. I-184 is RESOLVED. No new failure. See TL063 and the re-audit. |
| 0.2 | 2026-12-16 | CodeBuddy (AI) | Phases 1 and 2 complete. Phase 3 blocked by shell connection errors. No build, test or HTML rebuild result is claimed. |

**Document ID** WP-MDL-I184-001 · **Status** COMPLETE — Phases 1 to 4 complete. I-184 is RESOLVED. · **Decision owner** MDL project owner

**Object:** Add a coded warning when a Code-sheet review duration is blank or invalid. Keep the current fallbacks at 20 working days for client review and 14 working days for resubmission. Do not change overdue calculations for valid values.

**Scope summary**

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| S1 | Read duration label rows directly from the Code sheet | Product | ✅ COMPLETE | Phase 1 |
| S2 | Emit one `W-REVIEWDAYS` warning per invalid clock | Product | ✅ COMPLETE | Phase 1 |
| S3 | Add invalid-value tests | Test | ✅ COMPLETE | Phase 2 |
| S4 | Rebuild and verify all suites and harness tiers | Verification | ✅ COMPLETE | Phase 3 |
| S5 | Align issue, update, test, knowledge and main workplan records | Documentation | ✅ COMPLETE | Phase 4 |

**Index:** [Dependencies](#dependencies) · [Evaluation](#evaluation-and-alignment) · [Phases](#implementation-phases) · [Risks](#risks-and-mitigation) · [Success criteria](#success-criteria) · [Rollback](#rollback) · [References](#references)

## Dependencies

- I-184 in `MDL/log/issue_log.md` is the source issue. It is OPEN before this fix.
- TL061 in `MDL/log/test_log.md` records the blank-value observation.
- `MDL/src/pipeline.mjs` lines 290-295 hold the current duration read.
- `MDL/src/render.mjs` lines 999-1006 consume `reviewRules` for overdue KPIs.
- `MDL/test/test_pipeline.mjs` section 4 asserts the current 20 and 14 values.
- `MDL/build.mjs` rebuilds the delivered HTML from the three source modules.
- No shared module, harness or spec change is in scope.

## Evaluation and alignment with existing architecture

- The project already reads all Code-sheet metadata by label. This fix keeps label discovery. It only adds validation of the value cell.
- `warnings` already carries `level`, `code`, `tab` and `message`. The new warning uses that shape.
- The banner already renders `model.warnings`. No new UI component is required.
- `deriveView` already consumes `reviewRules`. Valid values and the two defaults stay unchanged.
- Tests already build synthetic Code sheets. The new cases use that pattern.
- No new top-level directory is added. The test file stays in `MDL/test/`.

## Implementation phases

### Phase 1 — Product change

Timeline: 2026-12-16, after approval.

Milestones and deliverables:

- T1.1 Replace the metadata-only duration loop in `MDL/src/pipeline.mjs` with a raw Code-row scan.
- T1.2 Accept a positive whole number as valid. Reject blank, zero, negative and non-numeric cells.
- T1.3 Keep `firstClientReview = 20` and `resubmissionDuration = 14` when a cell is invalid.
- T1.4 Push one `warn` level `W-REVIEWDAYS` warning per invalid clock. Name the label and the cell in the message.
- T1.5 Add revision metadata to `pipeline.mjs`.

What will be updated: `MDL/src/pipeline.mjs`.

Risks and mitigation: a label may appear more than once. The scan reads every matching row and keeps the last valid value; it emits at most one warning per clock. A false match on an unrelated label is possible, so tests use the exact label words from the current regex.

Potential future issues: Document Control may later require a different invalid-value rule. That needs a new issue.

Success criteria: valid workbook values remain 20 and 14; no `W-REVIEWDAYS` warning appears for the current workbook; invalid synthetic cells produce the coded warning and keep the defaults.

References: `MDL/src/pipeline.mjs:171-183`, `:290-295`, `:549`; I-184; TL061.

### Phase 2 — Test change

Timeline: after Phase 1.

Milestones and deliverables:

- T2.1 Add a synthetic Code-sheet block in `MDL/test/test_pipeline.mjs`.
- T2.2 Test blank, zero, negative, non-numeric and valid values for both clocks.
- T2.3 Assert the warning code, level, count and message cell name.
- T2.4 Assert `reviewRules` stays at 20 and 14 for invalid cells and uses valid positive integers when present.

What will be updated: `MDL/test/test_pipeline.mjs`.

Risks and mitigation: a synthetic sheet must include the lookup headers that `buildModel` expects. The test reuses the established synthetic-sheet pattern at sections 13-15.

Potential future issues: the real workbook cannot supply invalid values without editing source data. Synthetic coverage is therefore the stable test path.

Success criteria: all new cases pass; the earlier 20 and 14 assertions still pass.

References: `MDL/test/test_pipeline.mjs:57-60`, `:186-305`.

### Phase 3 — Build and verification

Timeline: after Phase 2.

Milestones and deliverables:

- T3.1 Run `node MDL/build.mjs` and record the HTML size and SHA-256.
- T3.2 Run pipeline, grid, render and shell suites.
- T3.3 Run common tokens and welcome suites.
- T3.4 Run the pipeline harness and the layout harness, with three full runs and Tier 1.
- T3.5 Record all commands, exit codes and results in `MDL/log/test_log.md`.

What will be updated: `MDL/MDL-Dashboard.html`; `MDL/log/test_log.md`.

Risks and mitigation: the shell may be unavailable in the working environment. If a command cannot run, record the blocker and do not claim a pass. Known baseline failures remain I-150 and I-71.

Potential future issues: a shared module change would require a wider rebuild. None is planned.

Success criteria: build parses; all suites report zero new failures; three full harness runs are stable; no product file other than `pipeline.mjs` and the rebuilt HTML changed.

### Phase 3 result

Phase 3 is COMPLETE. Evidence: TL063. The build exited 0. The file on disk is 460,167 bytes with SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0`. The build message reports 459,103 string units because it prints `html.length`, not file bytes. Pipeline 129 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150), render 253 / 0, tokens 179 / 0, welcome 81 / 0. Pipeline harness 18 / 0 / 2 manual. Three full layout runs pass 480 / 0 / 2 advisory / 42. Tier 1 alone passes 20 / 0. No new failure came from I-184.

References: `MDL/build.mjs`; `MDL/Release-and-EPC-Assurance-Workplan.md` verification block.

### Phase 4 — Record alignment

Timeline: after Phase 3.

Milestones and deliverables:

- T4.1 Set I-184 to `RESOLVED` with task and update references.
- T4.2 Add one update-log entry and one test-log entry.
- T4.3 Update `MDL/knowledge.json` with the warning code and the new HTML version metadata.
- T4.4 Add a §11 task record in the main workplan and bump its revision.
- T4.5 Write a re-audit report under `MDL/workplan/reports/MDL-I184-2026-12-16/`.

What will be updated: `MDL/log/issue_log.md`, `MDL/log/update_log.md`, `MDL/log/test_log.md`, `MDL/knowledge.json`, `MDL/MDL-Dashboard-Workplan.md`, the new re-audit report.

Risks and mitigation: issue status totals must be recounted after the status change. Revision metadata must agree across referencing files.

Potential future issues: I-184 may return to OPEN only with new evidence of an invalid value that the warning misses.

Success criteria: every changed file has revision metadata; status counts match the rows; the issue resolution references the update and test entries; the workplan and knowledge records describe the delivered behavior.

### Phase 4 result

Phase 4 is COMPLETE. I-184 is RESOLVED. The issue log reports OPEN 1, RESOLVED 171 and ALIGNED 8 with total 180. U080 is aligned with TL063. `knowledge.json` is rev 1.0.17. The main workplan is rev 1.42 and carries §11.51. The re-audit is in `workplan/reports/MDL-I184-2026-12-16/`. `record-audit.mjs` passes with `summarySum: 180`, `matchesResolvedCount: true`, `missingUpdates: []` and `missingTests: []`. `version-audit.mjs` reports aligned record revisions and spec 1.127 in both copies. The shared schema check could not run in this environment because Python `jsonschema` is not installed. JSON parsing passes. I-185 stays OPEN and owns the schema-alignment work.

References: `AGENTS.md` §13, §15, §16, §26, §27.

## Risks and mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| A blank cell is skipped by the old parser | No warning is emitted | Scan raw Code rows, not only `codeMeta` |
| A negative value is treated as truthy by `parseInt` | Wrong overdue clock | Reject non-positive and non-numeric values |
| A valid workbook value is rejected | False warning on delivery | Accept any positive whole number from `parseInt` |
| Shell tools fail | No build or test evidence | Record the blocker; do not claim a pass |

## Success criteria

1. One `W-REVIEWDAYS` warning is emitted per invalid duration clock.
2. The dashboard uses 20 or 14 working days for an invalid clock.
3. Valid positive integers keep working.
4. Overdue calculations are unchanged for valid input.
5. Suites and harness report no new failure.
6. Issue, update, test, knowledge and workplan records agree.

## Rollback

Restore `MDL/src/pipeline.mjs` and `MDL/test/test_pipeline.mjs` to revision 0.0 equivalents. Rebuild the HTML. Set I-184 back to OPEN. Remove the new update entry, test entry, workplan record, report and knowledge change. Restore the main workplan to revision 1.41.

## References

- `MDL/log/issue_log.md` I-184
- `MDL/log/test_log.md` TL061
- `MDL/src/pipeline.mjs`
- `MDL/src/render.mjs`
- `MDL/test/test_pipeline.mjs`
- `MDL/build.mjs`
- `MDL/MDL-Dashboard-Workplan.md`
- `AGENTS.md` §13, §15, §16, §26, §27
