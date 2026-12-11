# PPP Audit Phase B — Build and Standalone Integrity

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.2 | 2026-12-11 | Codex | Corrected the B3 input baseline and recorded the B1b input comparison in revision history. |
| 1.1 | 2026-12-11 | CodeBuddy (AI) | Added B1b build-on-H1 evidence, captured lint evidence, the rollback reversal rule, and the closure records. |
| 1.0 | 2026-12-11 | CodeBuddy (AI) | Recorded build repeatability, `1.5.5` reproduction, and the offline browser check. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-B-001 |
| Status | Complete |
| Workplan | [PPP-WP-AUDIT-001](../../PPP-Project-Audit-Workplan.md) |
| Audit records | TL045 and U078 for the phase. TL046 and U079 for the closure run. U080?U083 for the record corrections. |
| Execution date | 2026-12-11. Report written at 09:24 SGT (UTC+08:00). Closure recorded on 2026-12-11 SGT. |
| Approval | The owner approved the revised Phase B proposal and the closure on 2026-12-11. Phase C needs a separate decision. |

## Contents

[Objective and scope](#objective-and-scope) · [Methods and environment](#methods-and-environment) · [Input verification](#input-verification) · [B1 results](#b1-results) · [B1b results](#b1b-results) · [B3 results](#b3-results) · [B2 results](#b2-results) · [Acceptance](#acceptance) · [Limitations](#limitations) · [Evidence](#evidence) · [Follow-up](#follow-up)

## Objective and scope

Test build repeatability with the working common set `1.6.0`. Test byte-for-byte reproduction of the delivered HTML with the frozen `1.5.5` inputs. Check that the original delivery loads the workbook from `file://` in Playwright offline mode. Use the isolated workspace under `PPP/test_output/phase-b/`. Keep the original HTML and workbook unchanged.

## Methods and environment

| Check | Method or version |
|---|---|
| Time | Singapore Standard Time (SGT, UTC+08:00) |
| Git | 2.55.0.windows.5. Branch `main`. HEAD `8d1a376cd03b8910602042cd3bac169c59cccb98`. |
| Runtime | Node.js `v20.18.0`. PowerShell on Windows. |
| Browser | Playwright from `harness-layout/node_modules/playwright`. Chromium launch succeeded. |
| Offline mode | `context.setOffline(true)` before `page.goto(file://…)`. |
| Hash | SHA-256 with `Get-FileHash`. Lowercase hex. |
| Build | `node build.mjs` in `phase-b/project/` and `phase-b/repro/project/`. |
| Browser probe | [offline-check.mjs](../../../test_output/phase-b/offline-check.mjs) |

## Input verification

I copied the working inputs into `phase-b/project/` before the first build. I copied a fresh baseline HTML before the second build. I copied the same frozen PPP inputs into `phase-b/repro/project/` before the third build. The copied PPP inputs for all three builds and the working shared inputs for B1 matched Phase A. The five shared inputs for B3 matched the Git blobs at commit `8d1a376cd03b8910602042cd3bac169c59cccb98`. All checks passed.

| Copied input | Phase A hash | Result |
|---|---|---|
| `project/build.mjs` | `f19f246f309de358fbb34ef21779231d26222f97963010284588e6c7200914ca` | MATCH |
| `project/Procurement-Dashboard.html` | `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831` | MATCH |
| `project/config/ui_help.json` | `b5679a49be0284b947f2c0dae7795c6ee59f3024335e29a0e74ada773a6c8eef` | MATCH |
| `project/asset/logo.jpg` | `f7af5ddfb6e393692ee7801657ebf44f3955af68e2cab6d0a6289cbd2efafa27` | MATCH |
| `project/src/pipeline.mjs` | `1d7d976ec7ebc3ca4ca6418c72a7d83a4a6971fa71d4658cccc3906b318ab2d6` | MATCH |
| `project/src/render.mjs` | `47be44d7c81f3db847f2f61640279d2f92b4fc9f085ffe0cda9eb9eb691957dc` | MATCH |
| `project/src/xlsx-reader.mjs` | `9e7bd0dc22532c0e12beadcd41b0a85d7e909133567a265481566b2b49c80cda` | MATCH |

The working shared inputs also matched Phase A. The working manifest declares common `1.6.0`. The HEAD manifest declares common `1.5.5`, tokens `1.4.1`, and welcome `1.4.6`.

## B1 results

The two builds used the working common set `1.6.0`. Each build started from a fresh baseline HTML copy. Both builds exited with code 0.

| Step | HTML SHA-256 | Build log |
|---|---|---|
| Baseline | `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831` | — |
| Build 1 → H1 | `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea` | `build-1-1.6.0.log` |
| Build 2 → H2 | `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea` | `build-2-1.6.0.log` |

**Result: PASS.** H1 equals H2. The build is repeatable for the working `1.6.0` inputs only. This result does not show that the delivered HTML is reproducible.

## B1b results

B1b closed the remaining workplan check. Before the run, the retained HTML matched H1 and H2. Eleven files matched their Phase A hashes: six copied PPP files and five copied shared `1.6.0` files. The twelfth file was the already-built HTML. It matched H1 and H2, as B1b required. Zero mismatches were found against the two stated baselines. I then ran `node build.mjs` directly on those retained bytes. No fresh HTML copy was made for this check.

| Item | Value |
|---|---|
| Start | 2026-12-11 10:40:47 +08:00 |
| Finish | 2026-12-11 10:40:47 +08:00 |
| Hash before | `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea` |
| H1 | `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea` |
| H4 | `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea` |
| Exit code | 0 |
| Evidence | `build-4-idempotence.log`, `build-4-hashes.txt` |

**Result: PASS.** The build exited with code 0. H4 equals H1. A second build on an already-built file did not change the file.

## B3 results

I read the `1.5.5` candidate inputs from HEAD `8d1a376...` into `phase-b/repro/common/`. I used raw byte streams so no text was re-encoded. I verified the copied PPP inputs against Phase A before the build.

| HEAD input | Bytes | SHA-256 |
|---|---:|---|
| `common/build/inline-common.mjs` | 3220 | `4457cdabca214dbda0ad7b7264df05f4a3b91b8b54e8d2dd834fa4827d210ee3` |
| `common/manifest.json` | 6274 | `4d77a9a18870713f13af35af74a8e8c8cf45ab2e884633c5ccd411c09f27f526` |
| `common/tokens/tokens.css` | 14663 | `880352fc5639e0104f1977fc886761786d6130cce6d93771b22f2b3e47f72e1f` |
| `common/welcome/welcome.css` | 17452 | `f1caf604c008760433c2f61d98a5e06f22fc5938ed04c9e50b63678995aab9ae` |
| `common/welcome/welcome.mjs` | 32986 | `3a733c1c7b8779622d1a924053ef711c6731220c1016a27cb898498a796a9ca6` |

The reproduction build exited with code 0. It reported common `1.5.5`.

| Comparison | SHA-256 |
|---|---|
| Reproduction build → H3 | `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831` |
| Delivered HTML | `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831` |

**Result: PASS.** H3 equals the delivered hash. The frozen `1.5.5` inputs reproduce the delivery byte for byte.

The build log reports 336,242 characters for H3 and 336,498 characters for H1 and H2. The build writes CRLF line endings. The file hash comparison uses the written bytes.

## B2 results

The probe set Playwright offline mode before it opened the original `PPP/Procurement-Dashboard.html` through `file://`. It then loaded the workbook through the welcome picker.

| Check | Result |
|---|---|
| Welcome picker present | PASS. `.cw-input` found. |
| Workbook loads | PASS. `#dash` visible after the file pick. |
| KPI cards | PASS. Six cards: `129`, `69%`, `19`, `0%`, `129/129`, `129/129`. |
| Status bar | PASS. Visible. Text: `File: TWRP C3B2 - Procurement Package Plan.xlsxPPP Dashboard v1.59 · Updated 11 Dec 2026 · © UESH 2026`. |
| External network requests | PASS. Count 0. |
| Console or page errors | PASS. Count 0. |

The status bar text runs the file name into the version text without a separator in `textContent`. This is the DOM text result. It is not recorded as a defect in this phase.

The original HTML hash after all checks was `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831`. This equals the Phase A hash.

## Acceptance

| Criterion | Decision |
|---|---|
| Two builds give the same hash from the selected `1.6.0` inputs | PASS |
| A build on the already-built H1 file exits 0 and gives H4 equal to H1 | PASS |
| Difference from delivery documented | PASS |
| Frozen `1.5.5` inputs reproduce the delivered hash | PASS |
| Original loads the workbook offline with no required network request | PASS |
| Original HTML hash unchanged after the checks | PASS |
| Lint diagnostic evidence recorded for the closure run | PASS |

Phase B status: **PASS**. All planned checks have evidence. No blocker was found in this phase.

## Limitations

- Per-task SGT start and finish times were not captured for B1, B2, and B3. The report date and the report write time are recorded.
- B1b has actual start and finish times. Earlier tasks keep the original limitation.
- The first lint result was an operator observation. Its output was not saved. The closure run was captured in `lint-evidence.txt`.
- The offline check covers the welcome picker, KPI rendering, and the status bar. It does not cover all five pages, themes, exports, or print. Those checks are in Phase F.
- I did not check the network requests made before `page.goto`. The check covers requests after the page opens.

## Evidence

| Path | Content |
|---|---|
| `phase-b-evidence/build-1-1.6.0.log` | Build 1 output |
| `phase-b-evidence/build-1-hashes.txt` | Baseline hash and H1 |
| `phase-b-evidence/build-2-1.6.0.log` | Build 2 output |
| `phase-b-evidence/build-2-hashes.txt` | Baseline hash and H2 |
| `phase-b-evidence/build-4-idempotence.log` | B1b build output |
| `phase-b-evidence/build-4-hashes.txt` | B1b times, H1, H4, exit code, and result |
| `phase-b-evidence/lint-evidence.txt` | Captured closure lint check and operator-observation label |
| `phase-b-evidence/build-3-1.5.5.log` | Reproduction build output |
| `phase-b-evidence/build-3-hashes.txt` | Baseline hash, H3, delivered hash, match result |
| `phase-b-evidence/offline-check.json` | Full browser probe result |
| `phase-b-evidence/offline-check.log` | Browser probe console output |
| `phase-b-evidence/offline-loaded.png` | Screenshot after the offline workbook load |

Evidence folder: [phase-b-evidence](phase-b-evidence). Workspace: `PPP/test_output/phase-b/`.

## Follow-up

- Phase C covers the automated project, shared, and pipeline suites. It needs a separate owner decision.
- Phase F covers the full browser workflows. Add the offline status-bar text check there if the owner treats the missing separator as a UI finding.
- On rollback, move the report, evidence folder, and isolated workspace into `PPP/archive/`. Preserve U078?U083, TL045?TL046, and knowledge revisions `1.52.0` through `1.54.0`. Append a reversal to the update log that names the entries and revisions it supersedes. Keep the knowledge instance version at `1.0.0`.

## References

- [Audit workplan](../../PPP-Project-Audit-Workplan.md) · [Phase A baseline](01-baseline.md) · [Build script](../../../build.mjs) · [Shared manifest](../../../../common/manifest.json)
- [PPP test log](../../../log/test_log.md) · [PPP update log](../../../log/update_log.md) · [Repository rules](../../../../AGENTS.md)
