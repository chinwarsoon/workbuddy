# PPP Batch 4 retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.1 | 2026-12-11 | Codex | Added the open PPP issue links and verification of project records. |
| 1.0 | 2026-12-11 | Codex | Recorded the Welcome, striping, hover and contrast checks. |

Document ID **PPP-AUDIT-B4**. Recorded on 2026-12-11 (SGT). See the [audit workplan](../../PPP-Project-Audit-Workplan.md#fix-batch-4).

[Objective](#objective) · [Method and results](#method-and-results) · [Closure and follow-up](#closure-and-follow-up)

## Objective

Verify H-07, H-09, and H-10 on delivery 1.59.5. Verify the common 1.6.1 version and the retained MDL and Sub versions. Check the earlier PPP delivery for any failure that recurs during this retest.

## Method and results

Build twice with Node 20.20.2 and the current shared inputs. Use Playwright 1.65.1 and Linux Chromium to open the standalone through `file://`. The browser suite runs with network access disabled. Use the actual PPP workbook and the welcome picker. The local browser sandbox blocked the initial launch. Repeat with the approved local browser run. For Sub, serve the pinned standalone on localhost with the harness test server.

| Record | Check | Result |
|---|---|---|
| TL095 | Two PPP builds | Both HTML hashes match. A rebuild in a separate directory also matches the delivery. The workbook hash matches Phase A. [Hashes](batch-4-evidence/build-hashes.txt) · [Isolated rebuild](batch-4-evidence/build-isolated.log) |
| TL096–TL097 | Welcome and token tests | Welcome 81 passed. Tokens 179 passed. [Welcome](batch-4-evidence/common-welcome.log) · [Tokens](batch-4-evidence/common-tokens.log) |
| TL098–TL102 | Five PPP suites | 342 passed, one failed. The built-artifact suite reported one month-label overlap at 430 px with the full period. The same failure occurred on delivery 1.59.4 in this browser. All seven Batch 4 browser checks passed. [Current delivery](batch-4-evidence/ppp-build-final.log) · [Baseline](batch-4-evidence/ppp-build-baseline.log) |
| TL103 | PPP pipeline harness | 18 passed. [Pipeline harness](batch-4-evidence/ppp-pipeline-harness.log) |
| TL104 | Layout Tier 1 | 25 passed, one skipped. The delivered version matches common 1.6.1. [Tier 1](batch-4-evidence/layout-ppp-tier1.log) |
| TL105 | Layout Tier 4 | 82 passed, 54 skipped. The striping probe covers five tables and verifies visible row parity. The built-artifact test separately opens an Overdue detail row. [Tier 4](batch-4-evidence/layout-ppp-tier4.log) |
| TL106 | Layout Tier 6 | 12 passed. KPI, Overview and PO Schedule tooltips show on pointer hover and keyboard focus. Each clears on pointer leave and Escape. [Tier 6](batch-4-evidence/layout-ppp-tier6.log) |
| TL107 | Layout Tier 7 | 47 passed, one skipped. All buttons are disabled during the load. The built-artifact test measured all three phases and verified Help after return to Welcome. [Tier 7](batch-4-evidence/layout-ppp-tier7.log) |
| TL108 | Layout Tier 8 | 133 passed. All 24 settled notification pairs and all 24 sampled theme-transition cases meet 4.5:1. Active segmented controls also pass in Ocean and Presentation after the approved white text correction. [Tier 8](batch-4-evidence/layout-ppp-tier8.log) |
| TL109–TL111 | MDL and Sub pinned deliveries | MDL Tier 1 verifies common 1.5.5. Sub Tier 1 verifies common 1.6.0. MDL Tier 7 passes its applicable checks. [MDL Tier 1](batch-4-evidence/layout-mdl-tier1.log) · [MDL Tier 7](batch-4-evidence/layout-mdl-tier7.log) · [Sub Tier 1](batch-4-evidence/layout-sub-tier1.log) |
| TL112 | Full PPP layout harness | 435 passed, zero failed, 71 skipped. [Full layout](batch-4-evidence/layout-ppp-final.log) |
| TL113–TL114 | Sub full layout baseline comparison | The updated harness gave 2,416 passes, 19 failures, and 45 skips. The prior harness gave 2,413 passes, 22 failures, and 44 skips. All 19 remaining failure names also occur with the prior harness. [Updated](batch-4-evidence/layout-sub-final.log) · [Prior](batch-4-evidence/layout-sub-baseline.log) |
| TL115–TL116 | Actual XLSX export notification during theme change | The pre-fix probe reached 1.18:1 at full opacity. After the approved change, the same light-to-dark probe stayed at or above 8.12:1 in the sampled transition frames. Its settled light contrast was 5.85:1. [Before](batch-4-evidence/notification-transition.json) · [After](batch-4-evidence/notification-transition-after.json) |
| TL117 | Knowledge schema | Both the prior and revised PPP knowledge files passed validation with Python `jsonschema` 4.26.0. |
| TL118 | Full MDL layout on the retained version | 466 passed, zero failed, two advisories, and 42 skips. [Full MDL layout](batch-4-evidence/layout-mdl-final.log) |

## Closure and follow-up

- **H-07 resolved for PPP.** The original Help callback pointed to a missing entry. The owner approved the workbook instructions, and the browser verified the dialog after return to Welcome. Help stays disabled during all three load phases. The success hold places focus on Open now.
- **H-09 resolved.** The adapters use the three documented version pins. The table probe uses PPP navigation, measures five tables and verifies row parity. An expanded Overdue detail leaves package row striping unchanged.
- **H-10 resolved for the Batch 4 scope.** Tests cover hover and notification contrast at rest and during theme changes. The browser exercised an XLSX success, a missing-chart warning, and a forced serialization error through the production handlers. The info style uses a rendered test sample. Notification colors now change together while opacity and position still animate.
- **H-06 follow-up (I-166).** The Linux Chromium retest reproduced one overlap on deliveries 1.59.4 and 1.59.5 at 430 px with the full period. I-166 records the recurrence and links to the earlier Batch 3 evidence. [PPP issue log](../../../log/issue_log.md#priority-resolution-sequence)

The open PPP issue review also records I-167–I-169 for Batch 5, I-170 for partial specification evidence, and I-171 for Procurement warnings. TL119 verifies these links and the project records. [Open issue review](../../PPP-Project-Audit-Workplan.md#open-issue-review)

The rollback copies are in `PPP/test_output/batch-4/pre-fix/`. They include the prior delivery, changed source, adapters, and workplans. Restore those files and record any later approved reversal. The test uses an isolated Playwright dependency and uses the pinned MDL and Sub delivery files. The five folder gaps from Phase G remain in Batch 5.
