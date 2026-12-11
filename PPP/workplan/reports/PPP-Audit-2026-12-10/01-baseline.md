# PPP Audit Phase A — Baseline

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-10 | Codex | Recorded the delivered dashboard, workbook, working inputs, and audit tools. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-A-001 |
| Status | Complete |
| Workplan | [PPP-WP-AUDIT-001](../../PPP-Project-Audit-Workplan.md) |
| Audit records | [TL044](../../../log/test_log.md) and [U072–U075](../../../log/update_log.md) |

## Contents

[Objective and scope](#objective-and-scope) · [Methods and environment](#methods-and-environment) · [Task results](#task-results) · [File inventory](#file-inventory) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Objective and scope

Identify the exact working files for the PPP audit. Record delivery and workbook hashes before any build or browser run. Preserve the existing repository changes. The owner authorized Phase A on 2026-12-10.

## Methods and environment

| Check | Method or version |
|---|---|
| Time | Singapore Standard Time (SGT, UTC+08:00) |
| Git | 2.55.0.windows.5. Branch `main`. HEAD `8d1a376cd03b8910602042cd3bac169c59cccb98`. |
| Shell and runtime | Windows PowerShell 5.1.26100.9818, Node.js 20.18.0, Python 3.14.7 |
| Browser tools | Playwright 1.64.1. The Chromium executable reports 156.0.8078.4, revision 1248. Browser launch is a Phase B check. |
| Workbook reader | PPP's `src/xlsx-reader.mjs`. The file inventory identifies the exact source bytes. |
| Repository state | `git status --porcelain=v1 --branch`, `git rev-parse HEAD`, and `git diff --cached --name-only` |
| File integrity | Python `Path.read_bytes()` and `hashlib.sha256()` on working files. The byte counts include the actual working-file line endings. |

## Task results

| Task | Time (SGT) | Result |
|---|---|---|
| A1. Record revision, tools, time, and working changes | 17:27:30–17:28:11 | PASS. The index had no staged changes. Existing working changes appear below. |
| A2. Hash delivery and audit inputs | 17:28:11–17:28:11 | PASS. Recorded 45 inputs, with byte counts and SHA-256 hashes. |

The delivered HTML identifies PPP version `1.59` and common set `1.5.5`. The PPP workplan records the same common pin. The working manifest declares `1.6.0`, with tokens `1.4.1` and welcome `1.5.0`. The manifest at HEAD declares `1.5.5`. The root UI specification is revision `1.127`.

The repository status below predates the Phase A report and log updates.

```text
## main...origin/main
 M AGENTS.md
 M Dashboard-UI-Design-Spec.md
 M MDL/MDL-Dashboard-Workplan.md
 M PPP/PPP-Dashboard-Workplan.md
 M PPP/log/update_log.md
 M README.md
 M common/log/update_log.md
 M common/manifest.json
 M common/test/welcome.test.mjs
 M common/welcome/welcome.mjs
 M common/welcome/welcome.schema.json
 M common/workplan/Welcome-Page-Workplan.md
 M harness-layout/checks/sub.mjs
 M harness-layout/harness.mjs
 M harness-layout/log/issue_log.md
 M harness-layout/log/update_log.md
 M harness-layout/spec/Dashboard-UI-Design-Spec.md
 M harness-pipeline/README.md
 M harness-pipeline/checks/actionlog.mjs
 M harness-pipeline/checks/english.mjs
 M harness-pipeline/harness.mjs
 M harness-pipeline/run.mjs
 D repo_issue_log.md
 M "sub/TWRP C3B2 - Document Submittal Dashboard.html"
 M sub/config/ui_help.json
 M sub/engine/dashboard.css
 M sub/engine/dashboard.js
 M sub/knowledge.json
 M sub/log/issue_log.md
 M sub/log/test_log.md
 M sub/log/update_log.md
 M sub/test/welcome_theme_font.test.mjs
 M sub/workplan/Sub-Dashboard-Workplan.md
?? .agents/skills/
?? PPP/workplan/PPP-Project-Audit-Workplan.md
?? archive/AGENTS-rev-1.34.md
?? archive/AGENTS-rev-1.35.md
?? docs/repository/
?? harness-pipeline/release-readiness.mjs
?? harness-pipeline/test/
?? sub/workplan/Sub-Success-Hold-Workplan.md
?? sub/workplan/Sub-Welcome-Reload-Fix-Workplan.md
?? sub/workplan/reports/I163-Welcome-Reload-Fix.md
?? sub/workplan/reports/I164-Success-Hold.md
?? sub/workplan/reports/Welcome-Automatic-Loading-2026-12-09.md
?? sub/workplan/reports/Welcome-Follow-up-2026-12-09.md
```

## File inventory

All paths are relative to the repository root. The workplan and logs have their reference hashes from before the Phase A record edits.

### Delivery and build

| Path | Bytes | SHA-256 |
|---|---:|---|
| `PPP/Procurement-Dashboard.html` | 337089 | `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831` |
| `PPP/TWRP C3B2 - Procurement Package Plan.xlsx` | 63002 | `67c43e84164d477849443ec16ff7db0e9d3ac10ea6584b5b830e5de23b41b9b1` |
| `PPP/build.mjs` | 8409 | `f19f246f309de358fbb34ef21779231d26222f97963010284588e6c7200914ca` |
| `PPP/config/ui_help.json` | 1794 | `b5679a49be0284b947f2c0dae7795c6ee59f3024335e29a0e74ada773a6c8eef` |
| `PPP/asset/logo.jpg` | 5205 | `f7af5ddfb6e393692ee7801657ebf44f3955af68e2cab6d0a6289cbd2efafa27` |
| `PPP/src/pipeline.mjs` | 35379 | `1d7d976ec7ebc3ca4ca6418c72a7d83a4a6971fa71d4658cccc3906b318ab2d6` |
| `PPP/src/render.mjs` | 152307 | `47be44d7c81f3db847f2f61640279d2f92b4fc9f085ffe0cda9eb9eb691957dc` |
| `PPP/src/xlsx-reader.mjs` | 7097 | `9e7bd0dc22532c0e12beadcd41b0a85d7e909133567a265481566b2b49c80cda` |

### Shared modules

| Path | Bytes | SHA-256 |
|---|---:|---|
| `common/build/inline-common.mjs` | 3220 | `4457cdabca214dbda0ad7b7264df05f4a3b91b8b54e8d2dd834fa4827d210ee3` |
| `common/manifest.json` | 6571 | `571825fde352cfc35a91fb6b2a30c12f8558ad986019ceffe77fe7196d4cedec` |
| `common/tokens/tokens.css` | 14774 | `3aa924a70bde60e8948a6a24c66cfb97d29083bc81e33dee1c8533566599a361` |
| `common/tokens/tokens.schema.json` | 7835 | `eac41047beafa32ce051cf91eba9274a97584fb4b3f9332e667c2a4be14405b7` |
| `common/welcome/welcome.css` | 17610 | `d7db1a64e16b39fe42d2a1e5bb219d78e2149e8bab8ffcfd4213dc29fd1dbedc` |
| `common/welcome/welcome.mjs` | 33680 | `373cb7247e8d86be0d6eb93d964a15a77ebd1d75715285c9fad70956f7df1861` |
| `common/welcome/welcome.schema.json` | 5686 | `cf091b6198038f93663ce1332bc4482b899aee2e9e2705d5c7320446b6debe74` |
| `common/test/tokens.test.mjs` | 5604 | `d9eda764b74406add54b4ab2c7f3da43e1597a7d97e810be93c9edd7ee99f693` |
| `common/test/welcome.test.mjs` | 18484 | `764bb903e28478f27cca4dd98b9f9d84222c676282ba8c6700e0d1e9c39c8bab` |
| `common/workplan/Welcome-Page-Workplan.md` | 24051 | `9b38d576626f367394e4a76adb1d89bc777ebee315e7156a8b526f7c2b080287` |
| `common/workplan/Theme-Rework-Workplan.md` | 7701 | `0717a5014282c31c1b315d24e48977571c2da07b425b56127c3f62b36eb93376` |

### Specifications and checks

| Path | Bytes | SHA-256 |
|---|---:|---|
| `AGENTS.md` | 30966 | `6fdd813a2c6bb3c528d1a02055e65c3d6504057a9ba32efcbe7e857d0a91f5da` |
| `.gitattributes` | 39 | `e30b1201fa9f4716f126b0bf3b91f63fc7c00c53fab5cadf7a8f33d0d1796689` |
| `Dashboard-UI-Design-Spec.md` | 364480 | `a0e61081a9fb45a4c9d24a98e93763c69541694a349de25b449fd0b657403731` |
| `harness-layout/spec/Dashboard-UI-Design-Spec.md` | 245870 | `ebc94f150e7c9ba2e5ddb51f84d15c55c931a03f9a92bac2d35c975cb962dd86` |
| `harness-layout/harness.mjs` | 325526 | `167025bbf74eaeaa841b2292d181eb349908c31d75ad3875d97666a891fc5f06` |
| `harness-layout/checks/ppp.mjs` | 9738 | `3579ae824d6a9b349e181e52940634de50bb867ba5a4ac36e9dba39deca17208` |
| `harness-layout/package-lock.json` | 1145 | `b66e4eb207c922981e4b922bad3e44184d602f22668f481aaa04b0a0a399603e` |
| `harness-pipeline/harness.mjs` | 5164 | `d4626dcab0d81d96b54d9eb954534118972cd5a4ea13a6b47b8d46fd09e7e5bc` |
| `harness-pipeline/checks/ppp.mjs` | 6948 | `82bc527857cc2a5ce0bbcf74b35bfb6f1d7a6acade3b57b688be480df241c1c4` |
| `harness-pipeline/lib/fixtures.mjs` | 22043 | `c1649bd674225fece931d7db9615975962cf0ca408c04563bb14b229bf31df7b` |
| `harness-pipeline/lib/pipeline-probe.mjs` | 1362 | `e4ae300a90e5cb6e6dc1cfbccc5a0f1f8a042a6c44a2326b40a2f90a264d8a6f` |
| `harness-pipeline/lib/workplan-extract.mjs` | 751 | `71bcfb2265ac584fc4985e67c78442d321732c8a217a5c71efc160e9d172e0ba` |
| `PPP/test/test_build.mjs` | 29509 | `16be08f805afd55c999bb367b2680e9bb57cac27cc7b45caac830af70fea8ee1` |
| `PPP/test/test_edges.mjs` | 7023 | `533a1c6ba0423c3f3565104991b569f9387a79aedeeafee9bd9701b01b5b2455` |
| `PPP/test/test_panels.mjs` | 26025 | `803227ae32b3bbde0031bc27cdde36614469bd6b3c55788342f6e87af7a8b747` |
| `PPP/test/test_pipeline.mjs` | 34491 | `f2c0f9d2765d850413d856f82ca5654c1faa3ec5c154eb0388e735f7b3789845` |
| `PPP/test/test_units.mjs` | 4584 | `f7fe71344cbc4c6d1a70421224edf4affddcbf5e917c1b274fe54624de7045e0` |

### Project records

| Path | Bytes | SHA-256 |
|---|---:|---|
| `PPP/PPP-Dashboard-Workplan.md` | 177409 | `0efac5eae25b76c1109c76768d0c24c90161212ae6b247b68f944e2aba7888e7` |
| `PPP/workplan/PPP-Project-Audit-Workplan.md` | 15355 | `44f30fa3d1aa5c288a3bf6b4e14c22bcac9cc2b73de469f9d0a7528d03b0561b` |
| `PPP/knowledge.json` | 65801 | `16d5daeedfaf02c4b2b65a11670b3c6caab17c796ccbb0b7a5d1005b3e2477fe` |
| `PPP/log/issue_log.md` | 96833 | `cdde34c65832256de5acfe126a30fb22408e4d8ede3476d4eb191940d2f222d6` |
| `PPP/log/update_log.md` | 38012 | `a4a30e1311c2065d8cdc8799c08008257dd0630645d865c47053dbb733d1bd0f` |
| `PPP/log/test_log.md` | 31221 | `55a07d364c9f2579fbd7791258cfc3bca42e5340ae16d88450b2a1ada357d86f` |
| `config/schemas/knowledge_base_schema.json` | 21488 | `2193d4ebd25e62b648cef84de2a41f7b5b5c1d2c0437fdb68fd4f62416eef44e` |
| `MDL/workplan/MDL-Project-Audit-Workplan.md` | 41983 | `690009324ce4c08974e9554659f27afaf7b6002796f3f3254cce8db6a2e5c68e` |
| `docs/repository/reports/codex-cli/Codex-CLI-Phase-1-2026-12-10.md` | 6763 | `9de4a180a6c35fa7d3fb67201f8bc174c3a0480bafedf726517dbf4146b9004d` |

## Acceptance and follow-up

- [x] Record the revision, working changes, tools, and SGT time.
- [x] Record hashes for the delivered HTML, workbook, build inputs, specification, and both PPP adapters.
- [x] Record the version difference that affects build verification.

Phase B should check the shared files at HEAD as candidate inputs for the documented `1.5.5` pin. Record pins and file hashes before comparing the isolated build results with delivery. Keep the current-source `1.6.0` build result with its own input hashes if Phase B uses those inputs.

This phase adds the baseline report and updates the audit workplan, update log, and test log. Archive actions, builds, browser runs, and issue classification belong to later work.
