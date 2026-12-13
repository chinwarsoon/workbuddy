# PPP T6.13 README, folders and handover report

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.3 | 2026-12-13 | Codex | Closed T6.13 after both README files passed from the release commit. |
| 1.2 | 2026-12-13 | Codex | Corrected the harness working directory after the release-commit run failed. |
| 1.1 | 2026-12-13 | Codex | Reopened the handover after the release-commit and directory-step gaps. |
| 1.0 | 2026-12-13 | Codex | Verified the recipient checkout and added the PPP handover README. |

**Document ID** PPP-T613-HO-001. **Status** Complete. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Issue log](../../log/issue_log.md#priority-resolution-sequence) · [Test log](../../log/test_log.md)

[Method](#method) · [Recipient checkout](#recipient-checkout) · [Launch and workbook](#launch-and-workbook) · [Build and tests](#build-and-tests) · [README fix](#readme-fix) · [Conclusion](#conclusion)

## Method

The check started at 14:43 SGT and finished at 14:48 SGT on 2026-12-13. I cloned commit `02d610f` into `/tmp/ppp-t613-02d610f` and detached the clone at the exact commit. The checkout had no `node_modules` and no local test output.

I first followed the delivered root `README.md`. The build command worked. The README did not give the PPP workbook name, the locked dependency install, the five PPP suite commands or the two harness commands. The commands existed in the [project audit workplan](../PPP-Project-Audit-Workplan.md#verification-commands) and [`harness-layout/README.md`](../../../harness-layout/README.md), but the README did not link to them.

I added the approved PPP handover README and linked it from the root README. I then overlaid the two README files on the recipient checkout and repeated the link, folder and marker checks.

## Recipient checkout

| Check | Result | Evidence |
|---|---|---|
| Checkout commit | `02d610f7ae836588e56e4a75725ae7144095231e` | `git rev-parse HEAD` |
| Ten standard directories | 10 present, 0 missing | [readme-check.txt](../../test_output/t6.13-evidence/readme-check.txt) |
| Five directory markers | 5 present, 0 missing | [readme-check.txt](../../test_output/t6.13-evidence/readme-check.txt) |
| Retention record | `PPP/docs/folder-and-evidence-retention.md` present | [readme-check.txt](../../test_output/t6.13-evidence/readme-check.txt) |
| Batch 5 report | `PPP/workplan/reports/PPP-Audit-2026-12-10/14-batch-5-records-and-folders.md` present | [readme-check.txt](../../test_output/t6.13-evidence/readme-check.txt) |
| Relative links in the checked records | 26 checked, 0 missing | [readme-check.txt](../../test_output/t6.13-evidence/readme-check.txt) |

The ten directories are `archive`, `config`, `data`, `engine`, `log`, `docs`, `output`, `test`, `ui` and `workplan`. The five markers are `PPP/data/.gitkeep`, `PPP/docs/.gitkeep`, `PPP/engine/.gitkeep`, `PPP/output/.gitkeep` and `PPP/ui/.gitkeep`.

## Launch and workbook

I opened `PPP/Procurement-Dashboard.html` from a `file://` URL in an isolated Chromium context with network access disabled. The Welcome screen appeared and the workbook input was present.

I selected `PPP/TWRP C3B2 - Procurement Package Plan.xlsx`. The dashboard appeared with 129 packages. The page made no HTTP or HTTPS request and raised no page error or console error.

| Value | Result |
|---|---|
| HTML SHA-256 | `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819` |
| Workbook SHA-256 | `67c43e84164d477849443ec16ff7db0e9d3ac10ea6584b5b830e5de23b41b9b1` |
| Network requests | 0 |
| Page errors | 0 |
| Console errors | 0 |
| Loaded packages | 129 |

Evidence: [launch-and-workbook.txt](../../test_output/t6.13-evidence/launch-and-workbook.txt) · [probe.mjs](../../test_output/t6.13-evidence/probe.mjs)

## Build and tests

The build command from the README wrote the same HTML bytes. The hash before and after the build was `bd9c89e`.

I installed the locked layout dependency with `npm ci` and installed Chromium. The install added two packages, audited three packages and found zero vulnerabilities. I ran representative commands from the README, including one browser suite and one layout tier.

| Run | Result | Evidence |
|---|---|---|
| `node build.mjs` | Same SHA-256 | [build.log](../../test_output/t6.13-evidence/build.log) |
| `npm ci` | 2 packages, 0 vulnerabilities | [npm-ci.log](../../test_output/t6.13-evidence/npm-ci.log) |
| `test_units.mjs` | 37 passed, 0 failed | [test-units.log](../../test_output/t6.13-evidence/test-units.log) |
| `test_build.mjs` | 129 passed, 0 failed | [test-build.log](../../test_output/t6.13-evidence/test-build.log) |
| PPP pipeline harness | 18 passed, 0 failed | [pipeline-harness.log](../../test_output/t6.13-evidence/pipeline-harness.log) |
| PPP layout Tier 1 | 25 passed, 0 failed, 1 skipped | [layout-tier-1.log](../../test_output/t6.13-evidence/layout-tier-1.log) |

The full regression result remains the T6.12 result for the same candidate: 37 unit, 71 pipeline, 31 edge, 129 standalone and 116 panel checks. The pipeline harness passed 18 checks. Three full layout runs passed 461 checks with zero failures and 71 skips, and all eight tiers passed.

## README fix

The approved fix adds `PPP/README.md` with these instructions:

- Open the delivered HTML from disk. No server is needed.
- Select `TWRP C3B2 - Procurement Package Plan.xlsx`. The workbook loads 129 packages.
- Rebuild with `node build.mjs`.
- Install the locked dependency with `npm ci` and Chromium with `npx playwright install chromium`.
- Run the five PPP suites and the two PPP harnesses.
- Repeat the full layout run three times and run tiers 1 through 8.
- Use the ten standard folders, the retention record and the project logs.

The root `README.md` now links to `PPP/README.md` from the PPP project row.

The README files are in the working tree at the time of this report. They are not yet in commit `02d610f`. The release commit must include both README files. The Batch 5 files and the clean-checkout checks use `02d610f`.

## Hold and correction

The owner found two gaps after the first completion mark:

1. `PPP/README.md` and the root README link were only in the working tree. A recipient checking out `02d610f` still received the old instructions.
2. The test setup left the reader in `harness-layout`. The next command, `cd PPP`, failed because no `harness-layout/PPP` directory exists.

The first gap is a release-commit dependency. The second gap is a README defect.

`PPP/README.md` revision 1.2 starts the suite commands in `PPP/`. It runs `cd ../harness-layout`, installs the dependency, returns with `cd ../PPP`, then runs the harnesses from the repository root with `cd ..`. The final `cd PPP` returns to the suite folder.

Release commit `fa56f7f` contained README 1.1. The five suites passed 37, 71, 31, 129 and 116 checks, and the build hash remained `bd9c89e`. Both layout harness commands failed with `ENOENT` for `PPP/common/tokens/tokens.css` because the harness resolves its common paths from the working directory. The pipeline harness passed 18. README 1.2 corrects the working directory. The failed logs are retained in [attempt-fa56f7f](../../test_output/t6.13-release-evidence/attempt-fa56f7f/layout-full.log).

## Release commit verification

The release commit contains `PPP/README.md` revision 1.2 and the root README link. The test sequence started in `PPP/`, changed to `harness-layout`, returned to `PPP/`, changed to the repository root for the harnesses and returned to `PPP/`.

| Check | Result | Evidence |
|---|---|---|
| Both README files tracked | `README.md` and `PPP/README.md` | [readme-1.2-check.txt](../../test_output/t6.13-release-evidence/readme-1.2/readme-1.2-check.txt) |
| Directory sequence | `PPP` → `harness-layout` → `PPP` → repository root → `PPP` | [directory-sequence-1.2.txt](../../test_output/t6.13-release-evidence/readme-1.2/directory-sequence-1.2.txt) |
| Relative links | 55 checked, 0 missing | [readme-1.2-check.txt](../../test_output/t6.13-release-evidence/readme-1.2/readme-1.2-check.txt) |
| Five suites | 37, 71, 31, 129 and 116 passed | [suite-units-1.2.log](../../test_output/t6.13-release-evidence/readme-1.2/suite-units-1.2.log) |
| Pipeline harness | 18 passed | [pipeline-harness-1.2.log](../../test_output/t6.13-release-evidence/readme-1.2/pipeline-harness-1.2.log) |
| Full layout harness | 461 passed, 0 failed, 71 skipped | [layout-full-1.2.log](../../test_output/t6.13-release-evidence/readme-1.2/layout-full-1.2.log) |
| Layout Tier 1 | 25 passed, 0 failed, 1 skipped | [layout-tier-1-1.2.log](../../test_output/t6.13-release-evidence/readme-1.2/layout-tier-1-1.2.log) |
| Build hash | `bd9c89e` before and after | [build-after-1.2.txt](../../test_output/t6.13-release-evidence/readme-1.2/build-after-1.2.txt) |
| Offline launch | 129 packages, 0 network or page errors | [probe-1.2.txt](../../test_output/t6.13-release-evidence/readme-1.2/probe-1.2.txt) |
| Exit codes | Every command returned 0 | [exit-codes-1.2.txt](../../test_output/t6.13-release-evidence/readme-1.2/exit-codes-1.2.txt) |

## Conclusion

The release commit contains the ten directories, five markers, retention record, Batch 5 report and both README files. The delivered HTML builds to the intended hash, opens offline, accepts the delivered workbook and loads 129 packages. The corrected sequence passes every suite and both harnesses.

No product defect was found. I-176 and I-189 are aligned. T6.13 is complete.
