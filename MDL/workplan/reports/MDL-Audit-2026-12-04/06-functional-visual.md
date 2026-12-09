# MDL Project Audit — Phase F — States, data, themes and exports

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.7 |
| Phase | F — States, data, themes and exports |
| Tasks covered | T11.42.18, T11.42.19, T11.42.20 |
| Status | COMPLETE — with two new findings |
| Date | 2026-12-05 |
| Evidence folder | `MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/` |

## 1. Scope of this report

This report records browser probes for pages, themes, viewports, filters, tables, keyboard order, welcome error paths, workbook variants and exports. No product file changed in Phase F.

PowerShell captured logs as UTF-16LE. All Phase F logs were converted to UTF-8.

## 2. Environment

| Item | Value |
|---|---|
| Browser | Chromium through local Playwright 1.64.1 |
| Node.js | v20.18.0 |
| Workbook | `TWRP C3B2 - Master Document List.xlsx`, SHA-256 `25A142D49DD23877AB18D3635ABEB07F713B8B5A61EF2A9DBC7B9EE6106D1FFB` |
| Delivered HTML | 457,517 bytes, SHA-256 `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |

## 3. Pages, themes and viewports

Evidence: `pages-themes-viewports.log` and 21 screenshots in `screenshots/`.

| Check | Result |
|---|---|
| Page-viewport rows | 15 — 5 pages × 3 viewports |
| Theme rows | 6 |
| Page console errors | 4 |
| Horizontal overflow | 0 rows |
| Visible panel count | 1 or 2 per page, as designed |
| Screenshots | 21 PNG files |

Theme token pairs resolved in all six themes. Examples:

| Theme | `--thead-bg` | `--thead-fg` |
|---|---|---|
| light | `#EEF2F7` | `#33414F` |
| dark | `#0B2036` | `#E8EDF3` |
| sky | `#BFE1F8` | `#0E2338` |
| ocean | `#052320` | `#D7F3EC` |
| presentation | `#000000` | `#FBF3E9` |
| contrast | `#001526` | `#FFFFFF` |

F-01 records the four console errors.

## 4. Residual evidence gaps from Phase E

Evidence: `residual-gaps.log`.

| Assertion gap | Result |
|---|---|
| 9 — no duplicate filter dimension | PASS — labels are `Discipline` and `Stage`; `unique = true` |
| 16 — KPI card metrics | PARTIAL — height 72px, border 3px, no shadow; width 193px at 1440 px |
| 19 — 14px content gap | PASS — content `padding-top = 14px` |
| 28 — KPI grid 6 / 3 / 2 | PASS — 6 columns at 1440, 3 at 1000, 2 at 880 and 390 |
| 30 — CSV BOM | PASS — both CSV exports start with `efbbbf` |

F-02 records the KPI width mismatch.

## 5. Filters, tables and keyboard

Evidence: `filters-tables-keyboard.log` and `documents-table.log`.

| Check | Result |
|---|---|
| Filter panel | Opens with 11 checkbox options |
| Filter action | One discipline option applied; Discipline chip becomes `is-filtered` |
| Real-workbook Overdue order | 200 rows; sample delays `232,232,232,232,232,232,232,221`; descending `true` |
| Overdue controls | 2 pager buttons; column chooser present |
| Hover hosts | 17 `aria-describedby` hosts; 2 tooltip windows; 3 chart SVGs |
| Documents table, fresh session | 200 body rows, pager buttons present, CSV present, chooser present, one splitbox |
| Tab sequence | Discipline chip → Search → Warnings → five navigation items |

R-12 is now closed by real-workbook evidence. D-02 is closed by harness I008. The hover probe now confirms the configured Issue Progress chart board and its tooltip.

## 6. Welcome and workbook variants

Evidence: `workbook-variants.log`.

| Fixture | Result |
|---|---|
| Master Document List | Open enabled; card height 663 px before and after; no error slot |
| Document Submittal Log | Open disabled; slot says Dashboard Title is `Document Submittal Log`, expected `Master Document List` |
| `variant-wrong-title.xlsx` | Open disabled; slot says Dashboard Title is `blank`, expected `Master Document List` |
| `variant-corrupt.xlsx` | Open disabled; slot says the file is not a valid ZIP/XLSX |

The card height stays 663 px in all four cases. The error reason appears in the visible slot. The `role=alert` element itself stays empty. This is not a product finding in Phase F.

## 7. Exports

Evidence: `exports.log` and files in `exports/`.

| Export | File | Bytes | Head | Result |
|---|---|---:|---|---|
| XLSX | `xlsx__TWRP-C3B2_all-tables_2026-12-05.xlsx` | 508,710 | `504b030414000008` | PASS — ZIP signature |
| Overdue CSV | `overdue-csv__TWRP-C3B2_Overdue_2026-12-05.csv` | 47,150 | `efbbbf50726f6c6f` | PASS — UTF-8 BOM |
| Validation CSV | `validation-csv__TWRP-C3B2_issue-list_2026-12-05.csv` | 2,346,621 | `efbbbf4572726f72` | PASS — UTF-8 BOM |
| Curve PNG | `curve-png__TWRP-C3B2_Issue-Progress_2026-12-05.png` | 290,632 | `89504e470d0a1a0a` | PASS — PNG signature |

No export download failed. No browser page error occurred during export.

## 8. Findings

| ID | Finding | Repro command | Current evidence | Status |
|---|---|---|---|---|
| F-01 | Browser console reports `Error: <rect> attribute width: A negative value is not valid. ("-0.4")` on Progress, Overdue, Validation and Documents. | `node workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/pages-themes-viewports.mjs` | `pages-themes-viewports.log`, 4 page-viewport rows with errors | `ALIGNED` — fixed by I-178 on 2026-12-07 |
| F-02 | Desktop KPI card width is 193 px. Assertion 16 records a 210 px contract. Height, 3px strip and no-shadow clauses pass. | `node workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/residual-gaps.mjs` | `residual-gaps.log`, desktop KPI row; `MDL-I179-2026-12-08/re-audit.md` | `ALIGNED` — fixed by I-179 on 2026-12-08 |

Older findings:

- C-01 was `OPEN` in Phase F. MDL I-180 later made it `ALIGNED`. See `MDL/workplan/reports/MDL-I180-2026-12-08/re-audit.md`.
- C-02 is ALIGNED. The two manual pipeline-harness checks keep `ctx.manual`; evidence is attached in `harness-layout/run-mdl.txt` lines 50 and 85. See the I-180 re-audit.
- D-02 is ALIGNED. Harness I008 configures the Issue Progress chart board; Tier 6 alone passes 65 / 0 / 0 / 0.
- D-03 is ALIGNED. Harness I009 loads the workbook for standalone Tier 8; Tier 8 alone passes 90 / 0 / 0 / 0.
- E-02 is ALIGNED. Assertions 9, 16, 19, 28 and 30 have direct evidence after the I-179 and I-182 re-audits.
- R-12 is closed by the real-workbook Overdue order result.

## 9. Success criteria

| Criterion | Result |
|---|---|
| Page and theme matrices have evidence | PASS |
| Filter and table evidence is captured | PASS |
| Export files or screenshots are captured | PASS |
| Workbook variants and error paths are tested | PASS |
| Every finding has a repro command and current evidence | PASS — F-01 and F-02, with re-audits |

Phase F is complete. Phase G may start after approval.

## 10. Evidence files

- `06-functional-visual/browser-helper.mjs`
- `06-functional-visual/make-fixtures.py`
- `06-functional-visual/variant-wrong-title.xlsx`
- `06-functional-visual/variant-corrupt.xlsx`
- `06-functional-visual/pages-themes-viewports.mjs` and `.log`
- `06-functional-visual/screenshots/` — 21 PNG files
- `06-functional-visual/filters-tables-keyboard.mjs` and `.log`
- `06-functional-visual/workbook-variants.mjs` and `.log`
- `06-functional-visual/exports.mjs` and `.log`
- `06-functional-visual/exports/` — 4 export files
- `06-functional-visual/residual-gaps.mjs` and `.log`
- `06-functional-visual/documents-table.mjs` and `.log`
- `06-functional-visual.md`

## 11. Commands used

```text
node MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/pages-themes-viewports.mjs
node MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/filters-tables-keyboard.mjs
node MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/workbook-variants.mjs
node MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/exports.mjs
node MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/residual-gaps.mjs
node MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/documents-table.mjs
```

## Appendix A — rollback

No product file changed in Phase F. To remove the evidence, delete `06-functional-visual/` and this report.
