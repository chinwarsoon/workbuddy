# Codex CLI Phase 4 verification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-10 | Codex | Recorded the read-only CLI review and the local release-readiness pilot. |

Phase 3 supplied enough evidence to pilot reporting. The two dashboard version-pin failures and the Sub Tier 5 results remained open. This phase uses them to check that the report exposes failed and manual evidence.

## P4.1 — Repeatable read-only CLI review

From the repository root, run the following command for a review of the readiness changes.

```powershell
codex -a never exec --ephemeral --sandbox read-only 'Review section 7 of docs/repository/plans/Codex-CLI-Development-Workplan.md against harness-pipeline/release-readiness.mjs and harness-pipeline/README.md. Inspect the scoped diff and new files. Check exit status, fresh evidence, historical evidence, and side effects. Report findings with file references. Do not edit or run checks.'
```

The working tree includes other changes. This prompt gives the reviewer an explicit scope, including new files that a normal Git diff omits.

The review found two gaps. A section heading alone could count as evidence, and a status query could refresh Git index metadata. The report now requires final counts that agree with the exit status. Git runs with optional locking disabled for status inspection.

## P4.2 and P4.3 — Deterministic checks and readiness report

Run `node harness-pipeline/release-readiness.mjs` from the repository root. The command prints a Markdown report. It checks Git, runs the Phase 2 aggregate pipeline and runner tests, runs dashboard Tier 1 against the root specification, checks prose in advisory mode, validates the selected documents and their local links, and lists active issue rows in the selected logs. It gives the paths of project records that need manual disposition.

| Evidence | Observed result |
|---|---|
| Successful process launch | Managed approval was required to start child processes from this session. |
| Pipeline | 63 passed, 0 failed, 19 manual. |
| Pipeline runner regression | 11 passed. |
| Dashboard Tier 1 | 61 passed, 2 failed, 3 skipped. MDL and PPP each failed assertion 51 on the documented 1.5.5 pin. |
| Prose and documents | Prose checker returned an advisory. Selected local paths and document links resolved. |
| Issue records and Git | The report lists active rows and links to manual project records. The Git working tree contains changes from several phases and product tasks. |
| Historical browser evidence | The report cites Phase 3 separately, including 16 Sub Tier 5 failures. |
| Final verdict | BLOCKED, exit 1. The initial sandbox run also returned BLOCKED and identified checks it could not start. |

An isolated fixture run verified both exit paths. A layout heading with a successful process exit and missing final counts returned BLOCKED with exit 1. The same fixture with full passing counts returned REVIEW REQUIRED with exit 2. The pilot makes no release decision.

## P4.4 — Baseline comparison

Phase 1 used separate commands for pipeline and layout verification. Phase 4 reports both in one invocation, adds 11 runner regression checks and includes Git and document evidence. The pipeline counts and the two Tier 1 failures match Phase 1. Manual pipeline checks still number 19. Phase 3 browser evidence still requires review. The final local report took 4.6 seconds. Phase 1 has no comparable time or token measurement for this task.

The pilot outputs are ready for owner review. Adoption as a release or continuous integration gate remains an owner decision.
