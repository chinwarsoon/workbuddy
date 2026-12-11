# PPP Audit Phase C — Automated suite results

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded the eight Phase C suites and the comparison with the audit baseline. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-C-001 |
| Status | Complete. All eight planned suites passed. |
| Approval | The owner authorized Phase C on 2026-12-11. |
| Records | TL047–TL055 and U084–U087 |

## Contents

[Objective and inputs](#objective-and-inputs) · [Method](#method) · [Results](#results) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Objective and inputs

Run the five PPP suites, the two shared suites, and the PPP pipeline harness. Compare the current working files with the Phase A inventory and Phase B delivery.

The delivered HTML and workbook matched their Phase A SHA-256 values, beginning `d768e4d7` and `67c43e84`. The frozen build inputs, PPP test files, shared files, and harness inputs listed in Phase A also matched. The recorded working-copy differences were in the audit workplan, knowledge file, and the three PPP logs. The PPP dashboard workplan retains the common `1.5.5` delivery pin. The current shared suites run against working common `1.6.0`. [Phase A inventory](01-baseline.md) · [Phase B report](02-build-and-offline.md) · [PPP developer workplan](../../../PPP-Dashboard-Workplan.md)

## Method

Use Windows PowerShell, Node.js 20.18.0, and the installed Playwright Chromium. The initial run lasted from 12:30:43 to 12:30:47 SGT on 2026-12-11. The run manifest records each command, working directory, execution times, and exit code. The Chromium retry used the same build test with permission to launch the local browser. It took approximately 10 seconds. The retry did not record separate start and finish timestamps. [Initial run manifest](phase-c-evidence/runs.json)

## Results

| Suite | Result | Exit | Evidence |
|---|---|---:|---|
| PPP units | 37 passed | 0 | [Log](phase-c-evidence/ppp-units.log) |
| PPP workbook pipeline | 71 passed | 0 | [Log](phase-c-evidence/ppp-pipeline.log) |
| PPP edges | 22 passed | 0 | [Log](phase-c-evidence/ppp-edges.log) |
| PPP build and Chromium | 64 passed on retry | 0 | [Initial log](phase-c-evidence/ppp-build.log) · [Retry log](phase-c-evidence/ppp-build-retry.log) |
| PPP panels | 116 passed | 0 | [Log](phase-c-evidence/ppp-panels.log) |
| Shared tokens | 179 passed | 0 | [Log](phase-c-evidence/common-tokens.log) |
| Shared welcome | 79 passed | 0 | [Log](phase-c-evidence/common-welcome.log) |
| PPP pipeline harness | 18 passed, zero manual | 0 | [Log](phase-c-evidence/ppp-pipeline-harness.log) · [JSON](phase-c-evidence/pipeline-results.json) |

The PPP suites passed 310 checks, and the shared suites passed 258. These totals match TL043. The PPP pipeline harness matches the December 10 inventory at 18 passes. All eight final results show zero failed checks. [Test log](../../../log/test_log.md) · [December 10 inventory](../../../../docs/repository/reports/codex-cli/Codex-CLI-Phase-1-2026-12-10.md)

The initial PPP build suite passed 15 checks and exited with code 1 when the execution sandbox prevented Chromium from starting (`spawn EPERM`). The retry ran all 64 checks, including browser checks. The final total counts that suite once.

## Acceptance and follow-up

- [x] Record each suite, command, exit code, and evidence path.
- [x] Compare the results with the historical PPP and shared suite counts.
- [x] Classify the initial browser launch failure and verify coverage on retry.

**Phase C result is PASS.** PPP issue I-156 remains open. The suites did not exercise the welcome Help button while a workbook loads. Carry the issue into the later harness or browser checks. Phase D awaits approval. [PPP issue log](../../../log/issue_log.md) · [Audit workplan](../../PPP-Project-Audit-Workplan.md)
