# Workbuddy repository guidelines

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.36 | 2026-12-10 | Codex | Review draft. Keep the latest revision entry here and number sections in reading order. |

**Revision table rule.** Keep one row in this table for the latest revision. Before replacing that row, save the outgoing file, including its revision details, as `archive/AGENTS-rev-<revision>.md`. Preserve each snapshot. The [previous draft, revision 1.35](archive/AGENTS-rev-1.35.md), contains its original summary.

Start with §1. Use this map when reading older references to [revision 1.34](archive/AGENTS-rev-1.34.md). Revision 1.35 also used the earlier section numbers.

| Topic | Current section | Archived section (1.34) |
|---|---|---|
| Workflow rules | §1 | §5 |
| Project ownership | §2 | §1 |
| Files and context | §3 | §7 |
| Project knowledge | §4 | §2 |
| Shared configuration and design | §5 | §3 |
| Project commands | §6 | §4 |
| Folder and test conventions | §7, §7.1 | §6, §6.1 |
| Remaining topics | §§8–30 | §§8–30, respectively |

## 1. Critical Workflow Rules

§1 is the **index of mandatory rules**. Each rule is one sentence. The detail — the definitions,
the exceptions, the procedure and the acceptance criteria — lives in the section named beside
each rule. Read that section before you act on the rule.

1. **Plan before code**: Create a workplan and get approval before you implement anything. See §15.
2. **No edits without approval**: Present every change and wait for explicit approval before you edit. See Rule 18.
3. **Archive before delete**: Move files to `archive/` instead of deleting them. See §7.
4. **Log everything**: Write issues, updates and tests to the project's three logs. See §27.
5. **Workplan required**: Give every task a workplan in `<project>/workplan/` and update it as work proceeds. See §15.
6. **Test reports after phases**: Produce a test report in `<project>/workplan/reports/` after each phase. See §16.
7. **Revision control**: Give every file revision metadata. See §13.
8. **Review related workplans**: Read the related workplans before you start an implementation. See §15.
9. **Messaging and errors**: Make every module, engine and function report status, errors and warnings. See §11.
10. **Knowledge base required**: Keep a `knowledge.json` at every project root, from inception onward. See §4.
11. **Relocation validation**: Update every import path that a relocation breaks, in the same edit cycle. See §28.
12. **Fix breadth**: Fix every occurrence of a pattern defect in one edit, not only the one you found. See §29.
13. **Cross-source alignment audit**: Audit every source that shares a concept before you close the feature. See §24.
14. **Pre-bootstrap safety**: Guard every non-stdlib import individually before any bootstrap phase. See §23.
15. **Path resolution SSOT**: Use the owning project's documented source for paths. See §30.
16. **Hardcoded fallback removal**: Never duplicate a schema or config value in code. See §30.
17. **Issue log integrity**: Preserve each active issue log's format and follow the canonical record. See §26.
18. **Ask-first approval gate**: Ask for explicit approval before any mutating action not already discussed. See `.codebuddy/rules/approval-gate.md`.
19. **Reply style — ASD-STE100 Issue 9**: Write every English reply in Simplified Technical English. See `.codebuddy/rules/asd-ste100-reply-style.md`.

## 2. Project ownership

Use the [repository directory](README.md) for project entry points. Use the owning project's knowledge file for its canonical name and abbreviation. Check naming across code, documentation, and UI at phase completion.

## 3. Files and context

Read the applicable approved specification, project knowledge file, active workplan, relevant logs, and tests. Search active sources first. Consult archived material for history and hidden rule files when referenced.

## 4. Project knowledge

Create `<project>/knowledge.json` at inception, before further development. Record metadata, architecture, data flows, schemas, domain concepts, dependencies, functions, workflows, and known issues. Update it with the workplan and logs at each phase completion. Validate against the [shared schema](config/schemas/knowledge_base_schema.json).

## 5. Shared configuration and design

Keep shared schemas in `config/`. Follow the [common module contract](common/README.md) and [module manifest](common/manifest.json). Inline shared modules at build time and record the version in the delivered HTML and project knowledge file. Plan shared design in `common/workplan/` and track adoption in each consumer's workplan.

After a shared module changes, rebuild, test, and run the harness for every consuming dashboard in the same edit cycle, or record its version pin in its workplan.

## 6. Project commands

Use the owning project's documented build, launch, and test commands. Shared verification procedures live in the [pipeline](harness-pipeline/README.md), [layout](harness-layout/README.md), and [writing](harness-writing/README.md) harness guides.

## 7. Folder Convention (all projects)

Each project must use this subfolder layout:

```
archive/    config/     data/       output/     test/
ui/         engine/     log/        docs/       workplan/
knowledge.json          # Required at project root
```

Do not add unexpected top-level directories.

**Archive before delete**: move a file to `archive/` instead of deleting it. Do not remove a file
until it has been archived, and preserve its revision history when you move it (§13, §1 Rule 3).

**Directory validation:** At project creation and at each phase completion, verify all required directories exist at the project root: `archive/`, `config/`, `data/`, `output/`, `test/`, `ui/`, `engine/`, `log/`, `docs/`, `workplan/`. Missing directories must be created (empty scaffolding) before the phase can be marked complete. Directory names are case-sensitive (lowercase) and must match exactly — `Log/` is not a substitute for `log/`.

### 7.1 Test Folder — Single Source of Truth

**`<project>/test/` is the one and only location for all test functions** belonging to that project. This rule applies regardless of project structure:

- Every test file (`test_*.py`) must reside in `<project>/test/` — no exceptions.
- Test files found in `engine/`, `workflow/`, `tools/`, sub-module `tests/` directories, or any location other than `<project>/test/` violate this convention.
- Embedded test directories (e.g., `<project>/workflow/*/test/`, `<project>/engine/*/tests/`) must be migrated to `<project>/test/`. During migration, create a subfolder within `<project>/test/` (e.g., `test/processor_engine/`) to preserve logical grouping while obeying the single-root rule.
- Test runtime artifacts (generated files, output directories, temp databases) must be placed in `<project>/test_output/` or use `tempfile.TemporaryDirectory` for automatic cleanup. They must never leak to the repository root.
- At each phase completion, verify zero test files exist outside `<project>/test/`.
- **Shared harness folders are exempt.** `harness-layout/` and `harness-pipeline/` are shared harnesses, not product projects; their auto-discovered `checks/*.mjs` (not `<project>/test/`) are the sanctioned location for cross-project harness checks, because a single check may assert across multiple projects and cannot live in one project's `test/`. Their runtime artifacts go to `<harness>/test_output/` and must be git-ignored.
- **`common/` is exempt too.** `common/test/` is the sanctioned location for tests of the common modules, because a common module serves several projects and cannot live in one project's `test/`. Runtime artifacts go to `common/test_output/` and must be git-ignored.

## 8. Tabular data

Validate source structure, duplicate columns, and join keys. Preserve supplied values when filling missing data. Follow the project's contract for row order, fill boundaries, and derived fields.

## 9. Schemas

Validate data against its owning schema. Declare required fields, reuse existing definitions and references, and verify schema changes through a consuming project.

## 10. Module design

Keep one authoritative source for each shared definition, key, version, and configuration value. Search for an existing equivalent before adding a new one. Follow the project's module conventions.

## 11. Function Coding

- Every function gets a standardized docstring explaining purpose, parameters, and return values.
- Breadcrumb comments tracing parameter flow.
- **Messaging and error logging**: every module, engine and function must report status, errors,
  warnings, and data-quality and data-integrity issues through the project's messaging and error
  logging, so that the health of code execution is observable. Use the message catalog and error
  codes of §19, and the tiered severity levels of §12.

## 12. Diagnostics

Use the project's diagnostic levels for errors, progress, warnings, and traces. Identify the failing operation and its context. Stop dependent work when a required step fails.

## 13. Revision Control

Apply revision control to every file created or modified:

- **All files:** Include revision number, date, summary of change, and author.
- **Markdown/docs:** Top-of-file revision table with `Revision`, `Date`, `Author`, `Summary`.
- **Code files:** Header comment block or module docstring with revision metadata.
- **Config/schema files:** Standard metadata fields (`version`, `title`, `description`, `revisionHistory`) plus comments if necessary.
- **Log updates:** Update `update_log.md` in the project `log/` folder on every file revision.
- **Archiving:** Preserve revision entries when archiving or renaming; archived files retain history.
- **Numbering:** Use consistent semantics (e.g. `0.1`, `1.0`, `1.1`, `2.0`); increment for each substantive update.
- **Cross-reference validation:** When any file's version or revision metadata changes, all files that reference or document that file must be updated in the same edit cycle. Use `grep` across the project to identify all reference sites before committing the change. If a referenced file has 3+ stale references, create an issue and defer the version bump until all references are corrected.

## 14. Documentation

Documentation must include all that apply:
1. Overall summary
2. Content index
3. Key features
4. Documentation map
5. Quick start and Mermaid workflow/chart
6. Module/function structure
7. List of functions
8. I/O table
9. Global Parameter Trace Matrix
10. Details of each function/module
11. Debugging and troubleshooting
12. Usage examples
13. Best practice and pending issues
14. Development test result
15. Dependencies and environment
16. Coding/programming engineering standard achieved

## 15. Workplan

Every task gets a workplan in `<project>/workplan/`:

**Required sections:**
- Title and description
- Document ID, revision control, version history, status
- Object
- Scope summary (ID, details, category, status, related phase)
- Index of content with links
- Dependencies with other tasks
- Evaluation and alignment with existing architecture
- Implementation phases with task breakdown, each containing:
  - Timeline, milestones, deliverables
  - What will be updated/created
  - Risks and mitigation
  - Potential future issues
  - Success criteria
  - References (files, reports, code)

**Rules:**
- Always update the workplan when there are changes.
- **Plan before code**: create the workplan and wait for approval before you implement. Approval is governed by §1 Rule 18.
- Always review related workplans before starting implementation.
- Always log issues to `issue_log.md` under the workplan's parent folder.
- Always generate a report per phase in `<project>/workplan/reports/`.
- Always update logs in `<project>/log/`.
- Timestamp all phases and steps.
- **Feature completion definition**: A feature is only "complete" (✅) when its core business logic is implemented and tested. Structural scaffolding (stubs, placeholder returns, `# TODO` blocks, "foundation in place" with no runtime effect) must be marked as 🔶 PARTIAL or 🔷 PLANNED, never ✅. A feature that always returns a null/fixed value is not complete. A parser that returns "Implementation Pending" is not complete. Document which sub-capabilities are stubs in the task description and link to the deferred issue.
- **Phase scope freeze**: Once a phase workplan is marked COMPLETE, no new tasks may be added to it. Newly discovered work must be captured in a follow-up phase workplan (e.g., Phase 1.2, Phase 1.3) or in the next major phase. The only exception is urgent bug fixes, which must be logged as issues and tracked separately from the phase task list. A phase should only be marked COMPLETE when its scope is fully delivered and no additional tasks are anticipated.

## 16. Test Reports

Test reports go in `<project>/workplan/reports/` after each workplan phase:

**Required sections:**
- Title and description
- Document ID, revision control, version history, status
- Index of content with links
- Test objective, scope, execution summary
- Test methodology, environment, tools
- Test phases, steps, cases, status, detailed results
- Test success criteria and checklist
- Files archived, modified, version controlled
- Recommendations for future actions
- Lessons learned

**Rules:**
- Log issues to `issue_log.md` under the workplan's parent folder.
- Update `update_log.md` in `<project>/log/`.
- Cross-reference reports to workplan files.
- Timestamp all phases and steps.

## 17. Function Table and Call Graph

When documenting modules, provide:
- All functions in a module/engine/class
- Function calling sequence
- Function description and purpose
- Function parameters (in) and return values (out)
- Function dependencies and relationships
- Function error/exception handling
- Function tracing and status reporting
- Function UI and interaction

## 18. Dashboard UI

Follow the [Dashboard UI Design Specification](Dashboard-UI-Design-Spec.md). Each project's workplan records its adoption decisions and exceptions. Use the following map for existing section references.

| Reference | Requirement and specification section |
|---|---|
| §18.1 Dependencies | Use local build-time assets and system fonts. See §§3.9 and 6 of the specification. |
| §18.2 Shell | Use the shared title bar, menu bar, left navigation, content area, and status bar. See §§3.1–3.7. |
| §18.3 Design tokens | Use the shared token source. See §6 and the repository module contract. |
| §18.4 Themes | Support light, dark, sky, ocean, presentation, and contrast. Use theme tokens for chrome and content. See §§3.7, 6, and 8.2. |
| §18.5 Navigation and §18.6 resizing | Follow the active shell and navigation controls in §§3.1–3.2. |
| §18.7 Loading | Support the local picker, file drop, file list, and validation specified in §3.7. |
| §18.8 Layout switching | Put the panel-column setting in Settings. See §3.1 and §8.2 assertion 27. |
| §18.9 Help | Follow the shell and welcome help requirements in §§3.1 and 3.7. |
| §18.10 KPI cards | Use the KPI layout in §5. |
| §18.11 Tables | Apply §§4.3, 4.4, and 7.2. |
| §18.12 Development server | Provide the project-local development server for dashboard source pages that need HTTP. The delivered standalone HTML must run directly from disk under §3.9. |
| §18.13 Backend services | Document required services and launch commands in the owning project. |
| §18.14 Icons | Follow the applicable component definition and approved design. |
| §18.15 and §18.16 Retired UI library | Use the build-time module contract in repository §5. Historical library examples are in the revision archive. |

## 19. Data health and errors

Use the project's error and message definitions. Identify distinct failures and their source, report recovery actions where available, and test the failure path. Keep definitions, messages, documentation, and consumers aligned under §24.

## 20. Project records

Document each project-specific generated artifact, its producer, and its use in the project knowledge file.

## 21. Testing

Cover engine entry points, public functions, and applicable endpoints. Exercise changed behavior and relevant failures. Record coverage gaps. Follow §7.1 for test and output locations. Distinguish passing, failing, skipped, and manual checks.

## 22. Formatting

Use project formatting conventions and the repository's [line-ending rules](.gitattributes).

## 23. Startup and dependencies

Check required configuration and dependencies before the work that uses them. Identify missing items and explain how to recover. In Python pre-bootstrap code, guard non-standard-library imports individually and initialize diagnostics before dependent phases.

## 24. Cross-source alignment audit

When a concept spans three or more independent sources, identify and check every source before closing the feature. Compare names, formats, values, versions, and consumers as applicable. Search for stale references and resolve discrepancies. Record the result with the verification evidence.

## 25. File Output Lifecycle Management

### 25.1 Write-Only vs Read-Back Files

- **Read-back files** (registry databases, checkpoint state used by resume logic) must be persisted with unique names per job/run and have a documented retention policy.
- **Write-only files** (pipeline status JSON, debug logs, progress snapshots that are only served via in-memory API) must use a **single overwrite file** (e.g., `pipeline_output.json`) — never accumulate per-job copies.
- Before implementing any file output, document whether the file is ever read back by any code path. If the answer is "no", use the single-overwrite pattern.

### 25.2 Output Directory Hygiene

- `output/` directories accumulate files over repeated pipeline runs. Per-job JSON files grow unbounded (N runs × M JSON files). Implement one of:
  - Single overwrite file (preferred for write-only data)
  - Capped retention (keep last K files, delete oldest)
  - Explicit cleanup phase in the pipeline lifecycle
- At each phase completion, check `output/` for accumulated stale files and clean them up.
- Checkpoint files that are never used by resume/restart logic are dead code and should be removed — not just commented out.

## 26. Issue Lifecycle Management

Every pipeline project must follow a standardized 5-stage issue lifecycle from discovery through closure. Detailed design reference: `<project>/workplan/appendix_k_issue_management.md`. Log structure, ID scope, safe editing and the validation workflow are in §26.11–§26.14.

### 26.1 Five-Stage Lifecycle

Every issue progresses through these stages:

```
① RECORD & EVALUATE → ② PLAN & APPROVE → ③ IMPLEMENT & UPDATE → ④ TEST & VERIFY → ⑤ CLOSE & ALIGN
```

| Stage | Exit Criteria | Artifacts |
|-------|--------------|-----------|
| ① | Severity, priority, phase assigned | issue log status `OPEN` |
| ② | Tasks defined and approved | Task rows `🔷 PLANNED`; issue status `APPROVED` |
| ③ | All tasks `✅ COMPLETE`; update_log entry written | update_log entry `Uxxx` |
| ④ | Test results documented; closure criteria met | test_log entry `TLxxx` |
| ⑤ | Issue closed; workplan updated | issue status `RESOLVED` or `ALIGNED` |

### 26.2 Canonical Issue Log Record — 9 Fields

Canonical issue tables use this column layout:

```
| ID | Date | Phase | Severity | Title | Description | Status | Tasks | Resolution |
```

- This is the canonical format for new issue logs and logs migrated under an approved workplan. Existing project or phase logs retain their established format until explicitly migrated.
- At discovery, `ID`, `Date`, `Severity`, `Title`, `Description`, and `Status` are required. `Phase` may be `—` until assigned. The `ID` must be unique within the project's active log set (§26.12). Write a **concise** `Title` and an **evidence-based** `Description`. `Tasks` and `Resolution` may be `—` until planning or closure.
- **Tasks** holds task ID(s) implementing the issue (e.g. `T1.99.31` or `T1.21/T1.22`) and links to the workplan task table.
- **Resolution** uses the structured format with ` — `-separated segments (see §26.5); populate segments as evidence becomes available.
- **As the issue progresses**: during planning add task IDs and required approval evidence; during implementation update status and task progress **without replacing the discovery context**; at closure record task IDs, a concise resolution, and the required update / test / workplan references. Keep detailed implementation and test results in their respective logs and reports, and link to them.

### 26.3 Status Codes and Display Markers

| Code | Display marker | Status | Meaning |
|:-----|:--------------:|:-------|:--------|
| `OPEN` | 🔴 | Open | Not yet addressed; active in queue |
| `IN_PROGRESS` | ⏳ | In Progress | Approved work is currently being implemented |
| `DEFERRED` | ⏸️ | Deferred | Moved to a future phase with rationale |
| `DEFERRED_STUDY` | 🔷 | Deferred for further study | More investigation is required before a decision |
| `DEFERRED_REVIEW` | 🔶 | Deferred for further review | Requires discussion or review before action |
| `WONT_IMPLEMENT` | ⛔ | Won't Implement | Explicitly rejected or out of scope, with rationale |
| `OPEN_PARTIAL` | 🟠 | Open (partial) | Partial progress exists; closure criteria remain |
| `APPROVED` | 🟢 | Approved | Tasks are defined and approved; implementation has not started |
| `RESOLVED` | ✅ | Resolved | Fix is implemented and verified; documentation alignment may remain |
| `ALIGNED` | 📐 | Aligned | Issue is resolved and required workplan/docs are synchronized |

The code is authoritative for status transitions and counts. A marker is presentation only; parsers and summaries must use the code. Canonical summaries list all ten codes, including zero counts, and a grand total.

Record the code in the Status field; an optional display marker may follow it. The log legend defines each code and its permitted transitions. Never count by display marker alone.

### 26.4 Severity Markers

| Marker | Severity | Meaning |
|:------:|:---------|:--------|
| 🔴 | Critical | Blocks phase completion |
| 🟠 | High | Significant impact; workaround needed |
| 🟡 | Medium | Moderate impact; can proceed |
| 🟢 | Low | Minor, cosmetic, or non-blocking |
| 🔷 | Deferred | Moved to future phase; not currently blocking |

### 26.5 Resolution Column — Structured Format

The Resolution column uses segments separated by ` — ` (space-emdash-space):

```
Updates: Uxxx — Tests: TLxxx — Close: {summary} — Workplan: {filename} vX→vY — Approved: date by author
```

| Segment | Purpose | Required? |
|---------|---------|:---------:|
| `Updates:` | Update log entry IDs (Uxxx) | Recommended for `RESOLVED`/`ALIGNED` |
| `Tests:` | Test log entry IDs (TLxxx) | Optional |
| `Close:` | 1-line human-readable summary | Optional |
| `Workplan:` | Workplan file name + version change (e.g. `phase_1_foundation_workplan.md v3.71→v3.72`) | Recommended for `ALIGNED` |
| `Approved:` | Who approved and when | Required for `APPROVED` |

### 26.6 Approval Gate

Between task planning and implementation, every issue must pass an approval gate:

- `OPEN` → `APPROVED`: tasks are defined and explicitly approved; `Resolution` records `Approved: YYYY-MM-DD by {author}`.
- `APPROVED` → `IN_PROGRESS`: implementation begins.
- `IN_PROGRESS` → `RESOLVED`: tasks and closure criteria are implemented and verified.
- `RESOLVED` → `ALIGNED`: required workplan and documentation synchronization is complete.
- A transition to a deferred, study, review, won't-implement, or partial state requires a rationale in the issue record. Deferred issues may return to `OPEN` or `APPROVED` when work resumes.
- A `RESOLVED`, `ALIGNED`, or `WONT_IMPLEMENT` issue may return to `OPEN` only with new evidence, recurrence, or a changed decision recorded in the issue; create a separate issue when the new work is distinct.
- Do not mark an issue `RESOLVED` based only on planned work.

### 26.7 Per-Issue Closure Criteria (Checklist)

Complex issues should embed a checklist of closure criteria in the Description column, using standard `[ ]` / `[x]` markdown format:

```
[x] Fix search path — Done T1.99.31
[x] Add 2 regression tests — Done TL003
[x] Verify 277/277 green — Result: all pass
```

Each item is a specific, verifiable claim. Simple issues (single-task, trivial) may omit the checklist.

### 26.8 Workplan Alignment

Issues that change pipeline architecture, task tables, config schemas, or shared libraries must transition from `RESOLVED` to `ALIGNED` after the workplan is updated. The Resolution `Workplan:` segment records the file name and version change.

The status `ALIGNED` is a superset of `RESOLVED` — every aligned issue was first resolved, then had its documentation sync completed.

### 26.9 Cross-Reference Integrity Rules

**Rule 1 — Resolved Issue Completeness**: Every `RESOLVED` or `ALIGNED` issue must have its Tasks column populated and its Resolution reference at least one `U{xxx}`.

**Rule 2 — Task Test Coverage**: Every `[Code]`, `[Schema]`, `[Fix]` task with status `✅ COMPLETE` must have its Tests column populated (at least one `TLxxx`).

**Rule 3 — Update Log Consistency**: Every `Uxxx` marked `✅ Done` must reference at least one `Ixxx` and one `T{phase}.{seq}`.

**Rule 4 — Approval Gate**: Issues transitioning from `OPEN` to `APPROVED` must record `Approved: {date} by {author}` in Resolution.

**Rule 5 — Workplan Alignment**: Architecture-impacting issues should transition to `ALIGNED` and reference the workplan file+version in Resolution.

### 26.10 Task Table — Tests Column Policy

In the workplan task table (`appendix_p1.4` or equivalent), the Tests column follows these rules:

| Task category | Tests column policy |
|:--------------|:--------------------|
| `[Code]` | Required — at least one `TLxxx` |
| `[Schema]` | Required — at least one `TLxxx` |
| `[Fix]` | Required — at least one `TLxxx` |
| `[Config]` | Recommended |
| `[Testing]` | Required — self-referencing (`TLxxx` for the test file itself) |
| `[Docs]` | Optional — `—` is acceptable |
| `[Cleanup]` | Optional — `—` is acceptable |
| `[Init]` | Optional — `—` is acceptable |

### 26.11 Canonical Log Sections

A canonical log has five ordered sections:

1. Metadata header
2. Legend
3. Status summary
4. Priority resolution sequence
5. Issue table

The status summary and the priority resolution sequence are required for canonical logs. Legacy
logs need not be retrofitted unless an approved migration requires it.

### 26.12 Issue ID Scope and Active Log Selection

Issue IDs are unique across the project's active issue-log set, including phase-specific active
logs. The project must identify its active log or log set in `knowledge.json` or in project
guidance. If no phase-specific scheme is declared, use `<project>/log/issue_log.md` as the
canonical location.

Archived or retired logs are read-only history and do not reset ID allocation. Preserve the
established ID syntax; use a project-wide sequence unless project guidance explicitly defines
another globally unique scheme.

### 26.13 Safe Editing and Validation

Never replace an entire issue log with reconstructed content. Use targeted edits, preserve all
unrelated entries, escape or rephrase literal pipes in table cells, and validate all
cross-references after each edit.

For canonical logs:

- Recount all ten status codes (§26.3).
- Confirm priority-sequence IDs exist in the issue table and that listed counts match.
- Check IDs for duplicates and gaps in the project's defined sequence (§26.12).
- Verify each table row has the expected nine fields (§26.2).

For legacy logs, run the equivalent checks supported by their format without imposing canonical
headings or columns.

### 26.14 Required Validation Workflow

Do these five steps before you finish an edit to an issue log:

1. Confirm the target is the active log, and note its format and ID scheme (§26.12). Review its local conventions before you edit.
2. Check required fields, status and approval evidence, and references for the changed issue.
3. Recalculate canonical summaries and priority counts where present (§26.3).
4. Check ID uniqueness and sequence across the active log set, and verify table formatting where
   applicable.
5. Confirm that no unrelated entries or historical content were removed or rewritten.

## 27. Project Logs

Every project keeps **three logs**. Write to them as work proceeds, not at the end of a phase.

| Log | Records | Entry ID |
|:----|:--------|:---------|
| `issue_log.md` | one record per issue, from discovery to closure | `Ixxx` |
| `update_log.md` | one entry per file revision | `Uxxx` |
| `test_log.md` | one entry per test run | `TLxxx` |

- Keep all three in `<project>/log/`. §26.12 names `<project>/log/issue_log.md` as the canonical
  issue log; §13 requires an `update_log.md` entry on every file revision.
- An issue's Resolution references its `Uxxx` (§26.9 Rule 1). A workplan task's Tests column
  references a `TLxxx` (§26.10).
- Do not create a log entry without the artifact it references: §26.9 Rule 3 requires every `Uxxx`
  marked done to reference at least one `Ixxx` and one `T{phase}.{seq}`.
- A project that names or locates its logs differently must record that in `knowledge.json`.
- `*_log.md` files exist in this repository. Treat §27 as the convention for new projects and for migration.

## 28. Relocation and Import-Path Integrity

When any file or package is relocated:

1. Run a project-wide `grep` for every import path that references the old location.
2. Update every match **in the same edit cycle**.
3. Run the full test suite after the change.
4. If no test exercises the relocated code, add one before you close the migration task.

A relocation is not complete until all four steps are done.

## 29. Pattern-Defect Fix Breadth

When you fix a pattern-based defect — not a single-instance bug:

1. Use `grep` to find **all** occurrences of the broken pattern across the entire project.
2. Update all matches **in the same edit**.
3. Record the search pattern in the task description, so the same fix can be re-applied if the
   pattern returns.

§13 applies the same breadth rule to revision metadata: when a file's version or revision changes,
every file that references it updates in the same edit cycle.

## 30. Paths and configuration

Use the owning project's documented source for paths and configuration. Reuse configured defaults and required values. Report missing required configuration. Avoid hardcoded copies of paths, dependencies, and lists.
