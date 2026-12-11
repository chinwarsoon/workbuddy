# Codex CLI Phase 2 verification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-10 | Codex | Recorded the standard workflow, skill trials, and I002 verification. |

## Scope and workflow

Phase 2 uses the [adoption workplan](../../plans/Codex-CLI-Development-Workplan.md) and the [Phase 1 inventory](Codex-CLI-Phase-1-2026-12-10.md). Trace approval, scope, checks, and findings through the owning project's existing records. The repository-wide pilot is [I002](../../issues/issue_log.md).

## Validation commands and results

| Check | Result |
|---|---|
| `node --test harness-pipeline/test/run.test.mjs` | 11 passed. The tests cover valid and manual outcomes, assertion failure, child exit disagreement, missing and stale reports, missing and wrong projects, invalid JSON, mismatched counts, and a missing assertion. Node needed managed approval to start the test workers. |
| `node harness-pipeline/run.mjs` | Exit 0 and a MANUAL verdict. 63 passed, 0 failed, 19 manual across the same five projects as Phase 1. |
| Bundled skill validator | All five skills passed with PyYAML installed in a temporary directory. |
| Documentation | Both corrected workplan paths exist. The harness guide documents exit semantics, current-run evidence, and the regression command. |

Use `node --check <file>` for JavaScript syntax and `git diff --check` for changed tracked files. For prose, use `node harness-writing/ste-lint.mjs <file>`. Check its findings against the writing rules.

## Representative skill trials

| Skill | Task and evidence |
|---|---|
| workplan-author | ActionTracker ISS-63. Use its combined workplan and issue register. Verify the Word minutes export with its six columns, current filter and sort, and the editor entry point. The existing record identifies follow-up checks. |
| spec-validator | Sub I162. Trace approved automatic loading to spec §3.7.6, the delivered dashboard and TEST-060. Sub uses common 1.6.0. MDL and PPP record their pins to 1.5.5. |
| ui-reviewer | Sub I162. Separate the existing Tier 7 result, 46 passes and one optional skip, from Tier 1 structural evidence. Workbook input and heading focus require the browser evidence. |
| regression-tester | Compare the current I002 verdict and published project results with the Phase 1 baseline. The manual counts remain visible. ActionTracker and English Learning fixture checks retain their coverage limits. |
| documentation-controller | Trace I002 approval, source changes, test evidence, and disposition across the repository issue log, workplan, harness guide, and this report. |

The Phase 1 baseline records two layout failures for the MDL and PPP version pins.

## Independent review and disposition

The first CLI review stopped at the account usage limit. A fresh read-only CLI session completed the five named skill trials and reported one blocker. A report could list every project and omit a configured assertion. The harness now records its assertion ID on every result, including manual results. The wrapper checks the set of reported IDs against each project's configuration. The new regression case omits A2, checks the error and exit 1, and verifies that the previous report remains intact. The live run still records 63 passes and 19 manual checks.
