# PPP retest for I-173

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.3 | 2026-12-12 | Codex | Verified the single-line forecast note in delivery 1.59.10. |
| 1.2 | 2026-12-12 | Codex | Verified package source counts independent of the chart period in delivery 1.59.9. |
| 1.1 | 2026-12-12 | Codex | Retested the explicit forecast totals date range in delivery 1.59.8. |
| 1.0 | 2026-12-12 | Codex | Verified the PO Schedule forecast note on screen and in chart and print exports. |

**Document ID** PPP-I-173-RT-001. **Status** Product fix verified. A project controls walkthrough remains in T6.2. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table)

[Objective and method](#objective-and-method) · [Results](#results) · [Files and follow-up](#files-and-follow-up)

## Objective and method

On 12 December 2026, from 17:39 SGT, compare the forecast source counts against the earlier independent workbook check TL121. Run the standalone suite with Node 20.20.2 and offline Chromium through Playwright 1.65.1. Compare the visible note with the SVG serialized for image export. Check visibility in print mode and generate PDFs at the sampled viewports.

The note counts forecasts through the selected end month so the two numbers add up to the final visible cumulative Forecast value. It uses the active package filters.

## Results

| Test | Result |
|---|---|
| TL128 · Workbook and filters | Full view showed 14 recorded and 115 use PO Plan. A package with a recorded forecast showed 1 and 0. MR-D-0002 showed 0 and 1. Its 1 November date was excluded through October and included through November. |
| TL128 · Layout and exports | The note fit below the legend at all five sampled widths from 430 to 1560 px. PNG and Copy retained the note in the serialized SVG at 430, 1024 and 1560 px for All and 6M. The PNG and Copy image bytes matched. The note stayed visible in print mode and Chromium generated the six PDFs. |
| TL128 · Standalone regression | 119 passed. The sole failure was the previously recorded I-166 chart tick-label overlap. All 18 I-173 checks passed. |
| TL129 · Project suites and pipeline harness | Units 37, pipeline 71, edges 25 and panels 116 passed. The PPP pipeline harness passed 18, with zero failures and zero manual checks. |

### Delivery 1.59.8 date range

TL130 verified delivery 1.59.8. The full view shows “Forecast date totals”, “Mar 2026 – Dec 2027” and “14 recorded · 115 use PO Plan”. The start month remains the first chart month. The end month follows the selected end of the cumulative forecast series.

The standalone suite passed 119 checks, including all 18 I-173 checks. I-166 remained the sole failure. PNG and Copy included the full date range. The note remained visible in print mode, and Chromium generated six PDFs. Delivery SHA-256 is `e90d5cbfb6b4ed5f93d088d094b2914a6851fb7f3269bb6d9b562c0643c3e0c9`.

### Delivery 1.59.9 package counts

The owner clarified that the note describes how many packages have a PO Forecast date and how many use PO Plan as forecast. The note counts packages that match the filters across all months. It displays 14 with PO Forecast entered and 115 using PO Plan for the full workbook.

TL131 verified 18 I-173 checks. The tests covered filtering, chart end month changes, narrow layout, PNG, Copy and print mode. The standalone suite passed 119 checks and recorded the existing I-166 failure. Delivery SHA-256 is `6cdc1f5e3f56ec269ba6e5143c41b20db840cfaf106af8aea6cab20e012dee48`.

### Delivery 1.59.10 single-line note

TL132 verified one line below the legend at all five sampled widths from 430 to 1560 px. The supplied workbook shows “Forecasts: 14 entered · 115 use plan”. The line stays inside the chart. PNG and Copy export the same note, and the note remains visible in print mode. All 18 I-173 checks passed. The standalone suite passed 119 checks, with the existing I-166 failure. Delivery SHA-256 is `8dac7a0e81b2cf9abdd7df5911a43002adb143bf784a8a83a200f06801c5b8c0`.

## Files and follow-up

The [renderer](../../src/render.mjs) builds the note inside the SVG used by screen, PNG, Copy and print. The [standalone suite](../../test/test_build.mjs) checks the totals, placement and export. Two builds of delivery 1.59.7 produced SHA-256 `04a163a38ddc006be715a7ec3045ba9807399b9ac4e55046b498b9e8ff2da861`. The previous standalone was copied into the isolated test workspace. See U195–U205 for file revisions.

The project controls reviewer walkthrough remains pending. The note identifies the sources of the count. Its two values come from the same calculation used for the cumulative Forecast line.
