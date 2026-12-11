# Codex CLI Development Workplan

**Revision:** 0.6  
**Status:** Phase 4 executed, awaiting owner review  
**Scope:** Repository-level AI-assisted software development, verification and documentation control.

## 1. Objectives

- Establish persistent project instructions and controlled implementation workflows.
- Reduce repeated prompting, inconsistent implementations and regressions.
- Integrate design specifications, workplans, issue logs and verification evidence.
- Introduce reusable skills, specialist agents, browser testing and controlled automation.
- Manage Codex usage and execution permissions efficiently.

## 2. Feature adoption matrix

| Feature | Purpose | Priority |
|---|---|---|
| AGENTS.md | Persistent repository instructions | Very high |
| Skills | Repeatable specialist workflows | Very high |
| Plan mode | Scope and acceptance criteria before implementation | Very high |
| Code review and Git | Independent review and change control | Very high |
| Sandbox and approvals | Restrict execution and file access | Very high |
| Session resume and context management | Continue work efficiently | High |
| MCP | Browser, documentation and database tools | High |
| Subagents | Parallel independent investigations | High |
| Goals | Extended tasks with explicit completion criteria | High |
| Non-interactive execution | Repeatable validation and reporting | High |
| Model selection | Balance complexity, speed and usage | High |

## 3. Repository and project ownership

Use the [repository directory](../../../README.md) for project entry points and [AGENTS.md](../../../AGENTS.md) for the governing rules. Each project keeps its active workplan, issue records, deliverables, and commands. The shared modules and harnesses have their own consumers and coverage. Use the Phase 1 inventory when selecting checks or reporting release readiness in later phases.

## 4. Phase 1 — Foundation

| ID | Task | Acceptance evidence | Current position |
|---|---|---|---|
| P1.1 | Inventory all six projects listed in the repository README. | One row per project identifies its active workplan, issue records, deliverable, commands, and shared dependencies. Check configured workplan paths against the actual files. Record coverage and discrepancies. | Verified all six. Two harness paths are incorrect. |
| P1.2 | Verify local CLI capabilities. | Record the installed version, supported commands, and availability of the features needed for each pilot. Distinguish a command listed in help from a tested integration. | Capability inventory complete. CLI has no configured MCP servers. |
| P1.3 | Verify instruction discovery. | Start separate fresh read-only sessions at the root and in Sub. Give each the same shared-welcome review task. Record whether it identifies the approval rule, specification, affected consumers, and required evidence. | Passed in both fresh sessions. |
| P1.4 | Verify Git, sandbox, and approval behavior. | Record the effective permissions and working-tree state. Demonstrate read-only diff inspection and verify preservation of existing edits. Record any proposed configuration change for approval. | Read-only diff inspection passed from both directories. |
| P1.5 | Establish project-specific baselines. | Record the Git revision, local changes, commands, and outcomes by project and deliverable. Identify failures, skipped or manual checks, unavailable dependencies, and inapplicable checks. Label historical results with their source and date. | Baseline recorded, including two layout failures. |

### 4.1 Gaps found in the Phase 1 baseline

- ActionTracker's pipeline check names `action-log/ActionTracker-Workplan.md`. The active document is [project_action_log_workplan.md](../../../action-log/project_action_log_workplan.md).
- English Learning's pipeline check names `english-learning/English-Workplan.md`. The active document is [WORKPLAN.md](../../../english-learning/WORKPLAN.md).
- The pipeline runner could report success with missing or stale results. I002 corrected this and both workplan paths in Phase 2.

The [Phase 1 verification report](../reports/codex-cli/Codex-CLI-Phase-1-2026-12-10.md) records the inventory, discovery sessions, permissions, and per-project baseline. Phase 1 is ready for owner review.

## 5. Phase 2 — Standardization

The owner authorized Phase 2 on 2026-12-10. Use repo issue I002 for the pipeline verdict pilot. Its acceptance cases cover child failure, missing, stale or incomplete evidence, manual checks and a normal all-project run. Correct the two workplan paths found in Phase 1. Exercise the five priority skills with local project evidence and obtain a separate read-only review of the pilot.

For every implementation, identify the owning project and its active records from the Phase 1 inventory. Link the issue, approved scope, acceptance checks, implementation, results and reviewer disposition in those records. Use the project's existing status codes and ID format. ActionTracker keeps its issue register in its master workplan. The three dashboards use their project logs. Repository-wide issues use `docs/repository/issues/issue_log.md` and link to this workplan and its reports.

| ID | Task | Deliverable / acceptance criterion | Status |
|---|---|---|---|
| P2.1 | Standardize workplan and issue lifecycle | Scope, dependencies, acceptance criteria and approval gates defined | Recorded in §5 and applied to I002 |
| P2.2 | Create priority skills | Each skill tested on a representative task | Five skill files validated and exercised in the read-only CLI trial |
| P2.3 | Establish validation commands | Repeatable test, lint and documentation checks | Eleven regression cases passed. Documented the commands and live baseline |
| P2.4 | Pilot controlled implementation | One approved issue completed with evidence and synchronized logs | I002 implemented and verified. Review finding resolved |

See the [Phase 2 verification report](../reports/codex-cli/Codex-CLI-Phase-2-2026-12-10.md) for results and review disposition.

### 5.1 Skill registry

| Skill | Responsibility | Priority |
|---|---|---|
| workplan-author | Prepare implementation workplans | P1 |
| spec-validator | Compare implementation with approved specifications | P1 |
| documentation-controller | Maintain specifications, manuals and revision histories | P1 |
| regression-tester | Execute tests and record evidence | P1 |
| ui-reviewer | Review dashboard UI and visual consistency | P1 |
| project-review | Review architecture and code quality | P2 |
| issue-manager | Classify and maintain issues | P2 |
| database-reviewer | Review schema, relationships and queries | P2 |
| release-manager | Validate release readiness | P2 |
| harness-author | Maintain agent instructions and workflows | P3 |

Each skill should define its purpose, triggers, required inputs, authoritative references, procedure, outputs, verification criteria and restrictions. Use a SKILL.md with appropriate name and description metadata. Keep shared rules in AGENTS.md rather than duplicating them across skills.

Example request:

```text
Use the spec-validator skill to compare the current dashboard implementation
against the approved UI design specification. Review only. Do not modify files.
Report findings with specification sections, file locations and severity.
```

## 6. Phase 3 — Advanced development

The owner authorized Phase 3 after a readiness check. The pilot uses Sub I162 and its existing workbook fixtures. Verify the browser connection with a session-scoped Playwright MCP server. Add a Tier 7 check that drops each workbook onto the page body and verifies the first-file gate, automatic opening and heading focus. Preserve the existing picker scenario. Review the result alongside representative existing dashboard coverage and record any gaps by project.

The parallel reviews are read-only. The extended goal ends when the MCP check and browser regression have evidence, the findings are consolidated, and the phase report is linked here. Pause for a required permission or an unexpected product failure that needs a scope decision.

| ID | Task | Deliverable / acceptance criterion | Status |
|---|---|---|---|
| P3.1 | Configure trusted Playwright MCP | Browser connection and sample UI test verified | Passed in a session-scoped Codex CLI run |
| P3.2 | Establish dashboard regression tests | Representative filters, charts, exports and responsive layouts covered | Added and verified Sub drag-and-drop coverage. Recorded other tier results and gaps |
| P3.3 | Pilot parallel subagent reviews | Consolidated, deduplicated findings with evidence | Two read-only reviews consolidated |
| P3.4 | Pilot extended goal-based execution | Explicit stop conditions and completion criteria demonstrated | Native thread goal used with recorded acceptance evidence |

See the [Phase 3 verification report](../reports/codex-cli/Codex-CLI-Phase-3-2026-12-10.md) for the MCP setup, commands, results, and open findings.

### 6.1 MCP integrations

| Integration | Purpose | Priority |
|---|---|---|
| Playwright | Browser testing and screenshots | Very high |
| GitHub | Repository and pull request workflows | High |
| Context7 or official documentation tools | Library documentation | High |
| Database MCP | Authorized schema inspection and queries | High |
| SharePoint / Microsoft 365 | Authorized project documentation | Optional |
| Custom MCP | EKS and engineering application integration | Future |

The Phase 3 pilot used the installed Playwright 1.64.1 MCP server. The report records its session-scoped configuration.

Use least-privilege credentials, prefer read-only access where appropriate, and obtain IT approval where required.

### 6.2 Dashboard verification scope

- Chart rendering, axis scaling and visible-series calculations.
- Filter selection, period selection and data consistency.
- Layout, card boundaries, legend placement and responsive behavior.
- Browser console errors, buttons, PNG/copy and export functionality.
- Screenshot comparisons using stable fixtures and viewport sizes.

### 6.3 Subagent workflow

The main agent coordinates independent architecture, UI/specification, testing and documentation reviews. Subagents return findings with file references, severity and evidence. The main agent consolidates and deduplicates findings. Avoid concurrent edits to the same files; use read-only reviews by default and isolated worktrees for approved parallel implementation.

### 6.4 Extended goals

Example objective: resolve all approved issues in the active workplan. Completion requires approved changes implemented, regression tests passed, specifications synchronized and logs updated. Stop when scope changes, design approval is needed, permissions are insufficient or verification is blocked. Use native goal functionality only if supported by the installed version; otherwise use a persistent workplan and ordinary sessions.

## 7. Phase 4 — Automation

Phase 4 is authorized. The Phase 3 findings do not block the automation pilot. They must appear in its readiness evidence. Build a local command that runs the existing pipeline, runner regression, dashboard structure, prose, and active-document checks. Report the selected checks, Git state, project issue records, and manual or historical evidence. Verify that the measured failures prevent a ready verdict. Pilot a read-only CLI review of the adoption changes and compare coverage and manual work with the Phase 1 baseline.

| ID | Task | Deliverable / acceptance criterion | Status |
|---|---|---|---|
| P4.1 | Introduce codex exec workflows | Repeatable non-interactive review command | Read-only review completed. Two findings addressed |
| P4.2 | Automate deterministic checks | Test/lint/specification checks produce actionable results | Local command verified against current and unavailable evidence |
| P4.3 | Automate release-readiness reporting | Report includes tests, open issues, documentation and Git state | Current result BLOCKED. Two dashboard layout checks failed |
| P4.4 | Review usage and workflow effectiveness | Baseline and pilot metrics compared; improvements approved | Results compared. Ongoing adoption awaits owner review |

Run `node harness-pipeline/release-readiness.mjs` from the repository root. See the [Phase 4 verification report](../reports/codex-cli/Codex-CLI-Phase-4-2026-12-10.md) for the CLI review command, verification results, and baseline comparison.

Prefer deterministic scripts for checks that do not require AI reasoning. Use Codex for interpretation, investigation and reporting. Automated workflows must not silently approve changes, commit, push or modify external systems.

## 8. Standard development lifecycle

| Step | Activity | Required output / gate |
|---|---|---|
| 1 | Identify requirement or issue | Issue reference and problem statement |
| 2 | Technical investigation | Findings, dependencies and risks |
| 3 | Prepare workplan | Scope, implementation steps and acceptance criteria |
| 4 | Obtain user approval | Approved scope and design decisions |
| 5 | Implement | Controlled code changes |
| 6 | Verify | Test results and acceptance evidence |
| 7 | Independent review | Findings and disposition |
| 8 | Synchronize documentation | Updated specifications and logs where authorized |
| 9 | Release approval | Reviewed diff, unresolved risks and explicit commit/release approval |

Use the owning project's status codes and the transitions in AGENTS.md §26. Record investigation, verification and review as evidence in the active record.

## 9. CLI command reference

Commands vary by installed version; confirm using `codex --help` and the interactive `/` menu.

| Interactive command | Purpose |
|---|---|
| /init | Generate initial repository instructions; review before adoption |
| /plan | Plan implementation |
| /review | Review code changes |
| /diff | Inspect changes |
| /status | Session and available usage information |
| /compact | Compress conversation context |
| /model | Select model and reasoning effort |
| /permissions | Manage permissions |
| /skills | Inspect skills |
| /mcp | Inspect MCP tools |
| /resume | Resume a session |
| /fork | Branch a session |
| /new | Start a new session |

```bash
codex --version
codex --help
codex resume --last
codex resume
codex exec --help
codex mcp list
codex features list
```

## 10. Usage management

| Activity | Suggested reasoning effort |
|---|---|
| Routine documentation and minor CSS | Low–Medium |
| Routine bug fixes | Medium |
| Feature implementation | Medium–High |
| Workplans and architecture | High |
| Complex calculation engines and major refactoring | High–Extra High |
| Critical review | High |

Use only reasoning levels supported by the selected model. Start fresh sessions for unrelated tasks; preserve decisions in repository files. Use `/compact` for long sessions and `/status` or the usage dashboard to monitor limits. Context compaction does not restore account usage. Parallel agents may increase consumption.

## 11. Completion criteria and metrics

- All four phases reviewed and accepted, or explicitly deferred.
- Repository instructions and priority skills demonstrated on real tasks.
- At least one controlled implementation completed with test evidence and independent review.
- No unauthorized changes, duplicate authoritative documents or unreported verification failures.
- Track regression failures, review findings, rework, manual interventions, task duration and usage where available. Establish baselines before setting numerical targets.

## 12. Assumptions and limitations

This proposed adoption plan incorporates the repository review. The Phase 1 report records the verification evidence. Feature availability, existing directory conventions, test tooling, permissions and corporate IT restrictions are scoped to the evidence in the Phase 1 report. Phase sequencing, skill priorities and acceptance criteria are proposed defaults for user approval; no schedule or staffing commitments are assumed.

## 13. References

- [Codex CLI documentation](https://developers.openai.com/codex/cli/)
- [Codex documentation](https://developers.openai.com/codex/)
- [Codex usage dashboard](https://chatgpt.com/codex/settings/usage)

## 14. Revision history

| Revision | Description | Status |
|---|---|---|
| 0.1 | Initial Codex CLI development adoption workplan | Proposed |
| 0.2 | 2026-12-10, Codex. Replaced the sample layout and rules with Workbuddy project ownership, Phase 1 checks, and known baseline gaps. | Proposed |
| 0.3 | 2026-12-10, Codex. Recorded Phase 1 execution, test baselines and outstanding findings. | Awaiting phase review |
| 0.4 | 2026-12-10, Codex. Completed the Phase 2 skill trials and pipeline verdict pilot I002. | Awaiting phase review |
| 0.5 | 2026-12-10, Codex. Verified the Phase 3 MCP, regression, parallel review, and extended goal pilots. | Awaiting phase review |
| 0.6 | 2026-12-10, Codex. Verified the Phase 4 read-only review and local readiness report. | Awaiting phase review |
