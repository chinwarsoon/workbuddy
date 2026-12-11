# Codex CLI foundation verification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-10 | Codex | Recorded the six-project inventory, CLI and permission checks, and measured baseline. |

**Scope.** Repository-level Phase 1 only. The five deliverables are ready for owner review. Product fixes and later pilots require separate approval.

## P1.1 and P1.5 — Project inventory and baseline

Paths are relative to the repository root. For the three dashboards, the issue, update, and test records reside in each project's `log/` directory. Pipeline counts below are pass / fail / manual. Each row names the normal deliverable or launch command. The baseline used the existing artifacts.

| Project | Active workplan and issue records | Deliverable or local entry point | Dependencies and measured baseline |
|---|---|---|---|
| ActionTracker | `action-log/project_action_log_workplan.md` includes the issue register | Open `action-log/index.html` with its local setup and action data | Pipeline fixture adapter 4 / 0 / 8. Real application behavior remains manual. |
| English Learning | `english-learning/WORKPLAN.md` includes issue and change tables | Open `english-learning/english-learning-tool.html` or `english-learning/pwa/index.html` | Content packs, browser storage, and service worker. Pipeline fixture adapter 4 / 0 / 7. Device and offline behavior remain unverified in this run. |
| MDL | `MDL/MDL-Dashboard-Workplan.md` and MDL logs | From MDL run `node build.mjs` for `MDL-Dashboard.html` | Workbook, shared tokens and welcome. Pipeline 18 / 0 / 2. Layout assertion 51 failed against the documented pin. |
| PPP | `PPP/PPP-Dashboard-Workplan.md` and PPP logs | From PPP run `node build.mjs` for `Procurement-Dashboard.html` | Workbook, shared tokens and welcome. Pipeline 18 / 0 / 0. Layout assertion 51 failed. One typography check skipped. |
| Sub | `sub/workplan/Sub-Dashboard-Workplan.md` and Sub logs | From root run `node sub/build/standalone.mjs` for the Submittal Dashboard HTML. From Sub run `python serve.py` for source pages. | Two workbooks, shared tokens and welcome. Pipeline 19 / 0 / 2. Two optional font-scale checks skipped. |
| EPC Design Management | `EPC-Design-Management/WORKPLAN.md` records progress and outstanding work. No separate issue log found at the project root or in a project log folder. | Open `EPC-Design-Management/index.html` and follow its links to research and design deliverables. | Static check of all 12 double-quoted local hrefs on the hub found 12 existing targets. Browser interaction and research content were outside this check. No pipeline harness configuration. |

All three dashboard harness workplan paths resolve. The ActionTracker and English pipeline configurations point to missing workplans. Use the active paths above for manual review. The repository knowledge-file convention also has gaps: no root `knowledge.json` was found in ActionTracker, English Learning, or EPC. These findings are recorded for disposition.

## P1.2 — Installed capabilities

Windows PowerShell, Node 20.18.0, Codex CLI 0.173.0-alpha.4.1. Checked `codex --version`, `exec --help`, `resume --help`, `features list`, and `mcp list`. Fresh non-interactive execution worked. Resume, fork, review, structured output, and sandbox options are advertised. Resume and fork were not exercised. Feature output reported goals and skill search enabled, legacy multi-agent deprecated and enabled, and multi-agent v2 disabled. No MCP servers were configured in the CLI. Browser MCP, skill invocation, parallel development, and goal execution remain pilot activities.

## P1.3 and P1.4 — Instruction discovery and permissions

Ran independent fresh sessions with `codex -a never exec --ephemeral --sandbox read-only -C .` and the same command with `-C sub`. Both received the same read-only request to review Sub I162, cite the approval rule, specification, consumers and verification evidence, and inspect `git diff --stat`.

| Acceptance check | Root session | Sub session |
|---|---|---|
| Approval boundary | Identified §1 rules 1, 2, and 18 | Same |
| Governing source | Root UI spec 1.127, §3.7.6 and assertion 47 | Same |
| Consumers | Sub common 1.6.0, MDL and PPP pinned to 1.5.5 | Same |
| Evidence | Identified U072, TEST-060, 46 Chromium checks and one optional skip | Same |
| Read-only diff | Found 23 unstaged tracked changes and five untracked files | Same |

Both sessions exited 0. Both reported that an earlier Sub workplan passage specifies confirm mode while WEL-H04 describes automatic loading. This is a review finding for the project owner.

The parent session had workspace-write access, restricted network access, and managed escalation. Both initial launches failed to initialize the app server with Windows error 5. The reviewed escalations allowed the CLI to start. Both child session headers confirmed read-only sandbox and approval set to never. No persistent permission change was required. Both children successfully inspected the existing diff.

Baseline on local `main`: `8d1a376cd03b8910602042cd3bac169c59cccb98`. No staged changes. The 23 tracked changes covered root rules/specification, MDL and PPP workplans, shared welcome, layout harness, and Sub source, standalone and records. Five untracked files comprised the CLI workplan, two AGENTS archives and two Sub welcome reports. SHA-256 checks covered all 28 pre-existing changed or untracked files.

## Commands and verification limits

- `node harness-pipeline/harness.mjs --all` exited 0. Its direct output and freshly written `harness-pipeline/test_output/tier1.json` agreed for all five configured projects: 63 passed, 0 failed, 19 manual. The aggregate wrapper was bypassed because it can accept missing or stale results.
- `node harness-layout/harness.mjs --tier 1` exited 1 on two runs: 61 passed, 2 failed, 3 skipped. Both failures compared 1.5.5 with 1.6.0. Direct inspection of all three delivered HTML version tags matched the workplan pins and Sub's adopted version. The failing harness checks remain open.
- `node common/test/welcome.test.mjs` passed 79 checks. `node common/test/tokens.test.mjs` passed 179. Both exited 0.
- The EPC check parsed local href values in the hub and checked each target on disk. It did not load a browser. No browser tiers, rebuilds, full project-specific suites, or deployment runs formed part of this baseline. The Chromium figures in the discovery table come from Sub TEST-060, dated 2026-12-09.

**Disposition.** Review the project path mismatches, the aggregate runner, and the two version-pin failures before using automated results for release readiness. Phase 1 establishes a measured starting point. Acceptance and Phase 2 authorization remain with the owner.
