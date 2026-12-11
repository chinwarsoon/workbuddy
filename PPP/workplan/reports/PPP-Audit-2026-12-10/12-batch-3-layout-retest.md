# PPP Batch 3 KPI and PO Schedule Retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded KPI and PO Schedule layout verification. |

**Document ID** PPP-AUDIT-B3. **Status** Complete for H-05 and H-06. **Recorded** 2026-12-11T16:46:14+08:00 (SGT).

[Objective](#objective) · [Method and results](#method-and-results) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Objective

Verify tasks B3.1 and B3.2 against §§3.4.1, 4.2, 5 and 8.2 of the current UI design. The owner approved Batch 3 and directed PPP to use the shared KPI rules and place the time bar below the tool row on 2026-12-11. [Audit workplan](../../PPP-Project-Audit-Workplan.md) · [UI design](../../../../Dashboard-UI-Design-Spec.md)

## Method and results

Open delivery revision 1.59.4 from disk in offline Playwright Chromium. Load the frozen PPP workbook with the welcome picker. Use the actual sidebar controls, period presets, tool buttons and Settings theme picker. Run the existing PPP suites and layout tiers. The browser test uses a clipboard stub to capture the PNG bytes and uses Chromium print media and PDF output. [Measurements](batch-3-evidence/layout-results.json) · [Browser run](batch-3-evidence/test_build-final.log)

| Record | Check | Result |
|---|---|---|
| TL091 | Two builds with the frozen common 1.5.5 inputs | Both builds and delivery matched SHA-256 `f0252dfbe588ca950285faeea552550b4e90c720867bff0d4273336b1b1f59b9`. Workbook hash matched the Phase A value. [Hashes](batch-3-evidence/build-hashes.json) |
| TL092 | Five PPP suites and PPP pipeline harness | 336 PPP checks passed, with zero failures. The pipeline harness passed 18 checks. [Pipeline results](batch-3-evidence/pipeline-final.log) |
| TL093 | KPI and Schedule browser and export checks | Pass. Tests cover six KPI viewport widths and five Schedule widths. |
| TL094 | Layout harness Tiers 3 and 4 | Tier 3 had 39 passes and five skips. Tier 4 had 81 passes, 54 skips and the existing harness I-161 zebra failure. [Tier 3](batch-3-evidence/layout-tier3-final.log) · [Tier 4](batch-3-evidence/layout-tier4-final.log) |

At 430, 880, 881, 1024, 1559 and 1560 px, the KPI grid had 2, 2, 3, 3, 3 and 6 columns with the sidebar open and closed. Every card had a width of at least 210 px. At 430 px, horizontal scrolling was limited to the KPI grid. The page and the content column had zero horizontal overflow at all sampled widths.

The Schedule time bar stayed below the separate tool row and switched from wrap to no wrap at 1280 px. All measured controls and legend entries fit. Axis labels used fewer months when required for readability. The chart retained a hit band for each month.

| Viewport (px) | Period | Plotted months | Axis labels | Label overlaps | Legend rows |
|---|---|---|---|---|---|
| 430 | All | 22 | 3 | 0 | 6 |
| 430 | 6M | 6 | 2 | 0 | 6 |
| 1024 | All | 22 | 11 | 0 | 2 |
| 1024 | 6M | 6 | 6 | 0 | 2 |
| 1279 | All | 22 | 11 | 0 | 1 |
| 1279 | 6M | 6 | 6 | 0 | 1 |
| 1280 | All | 22 | 11 | 0 | 1 |
| 1280 | 6M | 6 | 6 | 0 | 1 |
| 1560 | All | 22 | 22 | 0 | 1 |
| 1560 | 6M | 6 | 6 | 0 | 1 |

PNG and Copy produced equal image bytes for All and 6M at 430, 1024 and 1560 px in the light, dark and contrast themes respectively. Serialized images carried resolved text fonts and all six legend entries. Print kept the selected period text and hid the interactive tools, track and chips. [430 px screen](batch-3-evidence/screen-430-All.png) · [1024 px PNG](batch-3-evidence/schedule-1024-All.png) · [1560 px print](batch-3-evidence/print-1560-All.pdf)

## Acceptance and follow-up

Close H-05 and H-06. The renderer keeps the plot height steady and adds SVG height for extra legend rows. The test used Chromium PDF output and a clipboard stub. Other print implementations and the native clipboard were outside this test. Leave the layout harness zebra finding under H-09. [Phase D baseline](04-harness-results.md)

Delivery, renderer, built-artifact tests and PPP records received new revisions. Pre-fix delivery, source and audit workplan copies are in `PPP/test_output/batch-3/`. No files were archived. Restore those copies and record a reversal if the owner requests rollback.
