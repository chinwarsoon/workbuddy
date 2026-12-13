# PPP T6.7 meeting exports check

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 22:04 SGT | Codex | Recorded the filtered CSV, XLSX, PNG, PDF and native clipboard check. |

**Document ID** PPP-T67-EX-001. **Status** Complete. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Audit workplan](../PPP-Project-Audit-Workplan.md) · [Evidence](../../test_output/t6.7-evidence/results.json)

[Scope and method](#scope-and-method) · [Results](#results) · [Classification](#classification) · [Records](#records)

## Scope and method

The owner approved a filtered check on 12 December 2026. The filter used one category, `Construction Work Package`, with 9 packages, and the validation rule `V-26`. The filter strip showed `1 of 16 categories`. One issue matched: `MR-PM-0007`.

The check used the offline delivery `PPP/Procurement-Dashboard.html` and the locked Playwright Chromium in `harness-layout/node_modules`. The probe reopened each CSV file, parsed the XLSX workbook, captured the chart PNG and the native clipboard image, and generated a print-media screenshot and PDF. The probe ran at 22:04 SGT.

The evidence is retained in [PPP/test_output/t6.7-evidence](../../test_output/t6.7-evidence/).

## Results

| Output | Result |
|---|---|
| Applied filter | `Construction Work Package`, 9 packages, rule `V-26`, one visible issue. |
| Panel CSVs | Reopened all five files. Row counts: Look-Ahead 5, Overdue 7, Rules 2, Issues 1, Benchmark 12. Every file has a UTF-8 BOM. |
| Menu CSV parity | The top-menu Look-Ahead and Validation downloads are byte-identical to the matching panel CSV files. |
| XLSX | Reopened with five top-level sheets and no nested detail sheets. The Validation Issues sheet has one row, and its rule is `V-26`. |
| CSV and XLSX parity | Rows match byte for byte after string normalisation in Look-Ahead, Overdue and Validation. The issue ID is `MR-PM-0007` in both files. |
| Totals | Look-Ahead `In (days)` totals 190 in CSV and XLSX. Overdue days total 875 in CSV and XLSX. |
| Cutoff and scope | The chart period reads `Mar 2026 – Dec 2027`. The forecast note reads `Forecasts: 0 entered · 9 use plan`. The print view keeps both labels. |
| Chart PNG | Valid PNG signature, 2608 × 684 px, 145551 bytes. The month labels, legend and forecast note are legible in the retained image. |
| Native clipboard | The native read succeeded after the toast `Chart copied to clipboard`. The clipboard image is a valid PNG with 122806 bytes and the same 2608 × 684 size as the download. Pixel comparison found 0 different pixels. |
| Print and PDF | The print-media screenshot and a landscape A4 PDF were generated. Period controls are hidden. Forty chart text labels remain visible, with a minimum computed size of 11 px. |

[Probe result](../../test_output/t6.7-evidence/results.json) · [Chart PNG](../../test_output/t6.7-evidence/chart.png) · [Clipboard PNG](../../test_output/t6.7-evidence/clipboard.png) · [Print screenshot](../../test_output/t6.7-evidence/print-filtered.png) · [PDF](../../test_output/t6.7-evidence/print-filtered.pdf)

## Classification

T6.7 passes. No export defect was confirmed.

Two observations do not change the result:

1. The clipboard PNG and the downloaded chart PNG have different byte counts because each path encodes its own PNG. Their pixels are identical.
2. The print stylesheet hides the global filter strip. The exported data rows, the chart period and the forecast note still carry the active scope. No accepted requirement in the applicable outputs asks for the filter strip in print.

Full PDF text extraction was unavailable in this environment. The label and legibility evidence comes from the print-media DOM and the retained screenshot.

## Records

The result uses TL150 and U311–U315. The follow-up workplan moves to revision 1.18. The parent audit workplan moves to revision 1.41. A separate approved correction moves the knowledge file to 1.81.0. No issue or delivery hash changes.
