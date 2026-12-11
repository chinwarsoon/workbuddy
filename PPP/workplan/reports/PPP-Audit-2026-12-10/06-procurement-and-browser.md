# PPP Audit Phase F — Procurement and browser verification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded independent workbook reconciliation, five-page browser checks, and export findings. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-F-001 |
| Status | Phase complete with findings. |
| Approval | The owner authorized Phase F on 2026-12-11. |
| Records | TL072–TL076 and U096–U099 |

## Contents

[Method and scope](#method-and-scope) · [Procurement reconciliation](#procurement-reconciliation) · [Browser workflows](#browser-workflows) · [Exports and print](#exports-and-print) · [Acceptance and follow-up](#acceptance-and-follow-up)

## Method and scope

The as-of date was 11 December 2026 in Asia/Singapore. The browser used a fixed local clock. Python 3.14 and openpyxl 3.1.5 read the workbook independently of the PPP JavaScript. The calculations use row boundaries and field mappings from Code columns A–C. The browser used the original HTML with local Playwright Chromium and tested synthetic variations of the same workbook. The original HTML and workbook match their Phase A hashes. [Workbook code and results](phase-f-evidence/workbook-check.py) · [Independent data](phase-f-evidence/workbook-results.json) · [Baseline](01-baseline.md)

| Task | SGT interval on 2026-12-11 | Method |
|---|---|---|
| F1 | 13:44–13:55 | Read the workbook, compute totals, and reconcile the browser and export data. The initial workbook and reconciliation commands record minute-level timing. |
| F2 | 13:47:54–13:53:34 | Exercise all pages, filters, look-ahead, overdue detail, welcome recovery, and the formula fixture. |
| F3 | 13:47:54–13:56:03 | Inspect downloads, responsive layouts, keyboard and touch controls, themes, and print. |

The browser evidence records exact start and finish times for its individual probes. The first fixture method rewrote the workbook container and produced a parser rejection before the intended test. The successful retry retained the original Excel ZIP structure and changed only the necessary XML. [Main browser run](phase-f-evidence/browser-results.json) · [Welcome retry](phase-f-evidence/welcome-results.json) · [Supplemental controls](phase-f-evidence/detail-results.json)

## Procurement reconciliation

| Check | Result |
|---|---|
| Six KPIs | All six matched. 129 packages, 88 of 128 started (69%), 19 POs issued, 0 delivered/RI, 129 lead-time estimates, and 129 assigned engineers. Keyboard focus opened the total-package detail with 129 of 129. |
| PO plan, forecast, and actual | All 22 monthly values matched through December 2027. All 49 observed cumulative chart points matched. Final plan, forecast and actual totals were 129, 129 and 19. Forecast blanks fell back to Plan. The final chart month was one month after the last source date month. |
| PO look-ahead | All row titles, dates, and days matched at 1, 2, 3, 4, and 6 months. Counts were 18, 37, 51, 63 and 65. The fixture included both 11 December and 11 March, with 0 and 90 days shown. |
| Overdue by stage | Row titles, plan dates, and days matched for MR 97, PO 42, VD 27, FAT 5, and ROS 7. The calculation uses Plan before the as-of date and an absent Actual. Keyboard and touch opened a package detail row. |
| Data Quality | Validation CSV contained 101 warnings. These were V-05 ×1, V-08 ×81 and V-26 ×19. The V-08 count and V-26 package IDs matched the independent calculation. The dashboard banner separately showed V-20. With row 1 as the header and row 300 as the list end, the workbook had 129 populated data rows out of 299 expected. |
| Rule trace | The reconciliation maps all 26 rule IDs to the Code Q–V metadata, workplan trigger and severity, and pipeline source lines. A zero count means the baseline did not fire that rule in the data CSV. The trace does not constitute a live trigger test for every rule. |
| Reference benchmark | All 12 renderer-owned ranges convert weeks to days correctly. The workbook Benchmark sheet has 112 item rows. The delivered Reference table uses the separate renderer list described in the developer workplan. |

Row comparisons normalize line endings and trim package title edges. [Reconciliation and rule trace](phase-f-evidence/reconciliation.json) · [PPP developer workplan](../../../PPP-Dashboard-Workplan.md) · [Browser data](phase-f-evidence/browser-results.json)

## Browser workflows

| Workflow | Result |
|---|---|
| Picker, drop, and reload | The picker rejected a corrupt workbook, a workbook missing Code, and a workbook with no package titles. A valid renamed workbook recovered each session. A synthetic full-page drop opened the dashboard automatically. Load Workbook hid the shell and restored the picker before the next load. |
| Formula-error fixture | A genuine cached `#N/A` in a PO Forecast formula was treated as missing. The expected W-FORMULA warning was absent. The XLSX reader returns null for Excel error-typed cells before pipeline error counting. Forecast fallback can conceal a workbook error. |
| Filter and search | One category returned the workbook's seven packages. Package-number search returned one result, a no-match search returned zero, and reset restored 129. Clearing every category left 129 displayed, confirming Phase E assertion 17. |
| Viewports and navigation | Exercised all five pages at 1560, 1024 and 430 px and captured 15 page screenshots. The document had no horizontal scroll, but the mobile Schedule screenshot shows overlapping month text, an incomplete chart legend and clipped controls. Adjacent month labels overlapped for 21 of 21 pairs at 430 and 1024 px. The 1440 px on-screen sample had no adjacent overlaps. |
| Input and preferences | The Overdue drill-down worked by Enter and by touch. The schedule crosshair displayed a nonzero band on hover. Small, normal, and large font values applied. Sky and large font persisted after reload. PPP offers no panel-column layout switch. |
| Visible notifications | Measured four visible toast styles across all six themes after transitions settled. The lowest computed ratio was 5.08:1. The probe set the classes directly. The real export success notification was also observed. Transient contrast and the full control inventory remain outside this sample. |

[Welcome and fixture results](phase-f-evidence/welcome-results.json) · [Responsive evidence](phase-f-evidence/screenshots) · [Mobile Schedule](phase-f-evidence/screenshots/mobile-schedule.png) · [Keyboard, labels and contrast](phase-f-evidence/detail-results.json) · [XLSX reader](../../../src/xlsx-reader.mjs)

## Exports and print

| Output | Result |
|---|---|
| Five panel CSV downloads | Reopened all files and verified UTF-8 BOM, headings, and dated names. The files contain 51 look-ahead, 97 overdue, 4 rule, 101 issue, and 12 benchmark rows. Look-ahead and Overdue dates and day counts matched workbook calculations. |
| Top-menu Look-ahead and Validation CSV | Both failed independently of the working panel downloads. Browser errors were `exportLookCsv is not defined` and `exportValidationCsv is not defined`. The menu handlers call functions outside their scope. This explains the Phase E timeouts. |
| All-tables XLSX | The unfiltered workbook reopened with 102 worksheets. The Overdue sheet held 194 body rows for 97 visible rows. The filtered workbook reopened with 10 worksheets. The export includes nested detail records, and filtered Validation Issues still contained 101 rows. The filename still omits the date and slug. |
| PNG and Copy | Captured one PNG and one Copy payload per theme. They matched byte for byte in each theme. Both exported SVG serializations removed hover bands and snap marks. Clipboard capture used an instrumented API and verifies the image bytes. OS clipboard integration was not exercised. The light PNG shows crowding between month labels in the exported image. |
| Print | Captured one four-page PDF per theme while the chart crosshair was active. Print media hid image actions and transient crosshair marks and retained the period label. Evidence covers Chromium print output and DOM visibility. Printer output and a complete PDF text-legibility review remain unverified. |

[Downloads](phase-f-evidence/downloads) · [Export reconciliation](phase-f-evidence/reconciliation.json) · [Light chart PNG](phase-f-evidence/downloads/po-light.png) · [Light print PDF](phase-f-evidence/downloads/print-light.pdf)

## Acceptance and follow-up

F1–F3 have evidence. Carry the top-menu CSV, cached formula-warning, and schedule label and control findings into Phase H with the earlier category, KPI sizing, workbook export, and welcome Help findings. Phase H also needs to account for the untested rule-trigger and full accessibility coverage recorded above. Phase G awaits approval.

[Phase E matrix](05-spec-matrix.md) · [Audit workplan](../../PPP-Project-Audit-Workplan.md)
