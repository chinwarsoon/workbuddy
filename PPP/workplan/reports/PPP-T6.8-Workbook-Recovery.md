# PPP T6.8 workbook recovery check

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 22:26 SGT | Codex | Recorded the corrupt, valid, mock project and valid recovery sequence. |

**Document ID** PPP-T68-WR-001. **Status** Complete. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Audit workplan](../PPP-Project-Audit-Workplan.md) · [Evidence](../../test_output/t6.8-evidence/results.json)

[Scope and method](#scope-and-method) · [Results](#results) · [Classification](#classification) · [Records](#records)

## Scope and method

The owner approved a mock second project for T6.8. The probe used the offline delivery `PPP/Procurement-Dashboard.html`, locked Playwright Chromium, and a fixed clock at 22:00 SGT on 12 December 2026.

The mock workbook was cloned from the baseline workbook at ZIP/XML level. Only these cells changed:

- `Code!B2` → `T6.8 Mock Project`
- `Code!B3` → `MOCK-T68`
- `Code!B4` → `T6.8 Mock Client`
- `PPP!D2:D130` cached values → values prefixed with `MOCK-`

`Code!B6` stayed as `Procurement Package Plan`. The Welcome check requires that exact Dashboard Title.

The corrupt input reused the retained fixture `MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual/variant-corrupt.xlsx`. Its SHA-256 is `2216e159de3452bb1b62c74b52df8d6154ebce69270c2720511fd4c4cc48c515`. The mock workbook SHA-256 is `70549d984ceae033b84789ea3bcb7e60543d6fee719aacbc297090b47774ffed`.

## Results

| Step | Result |
|---|---|
| Corrupt file | The picker showed `could not be read as an Excel workbook` and `File is not a valid .xlsx (ZIP)`. The dashboard stayed hidden and the picker stayed visible. |
| Valid renamed baseline | The dashboard opened with title `TWRP C3B2` and metadata `PUB · C3B2 · Project start 19 Mar 2026`. KPI total was 129. ID `MR-PM-0007` appeared in the validation table. The category filter returned 5 packages. Warning count was 1, with the expected V-20 banner. |
| Load Workbook | The shell hid and the picker returned before the next load. |
| Mock project | The dashboard opened with title `T6.8 Mock Project` and metadata `T6.8 Mock Client · MOCK-T68 · Project start 19 Mar 2026`. KPI total was 129. ID `MOCK-MR-PM-0007` appeared in the validation table. The category filter returned 5 packages. Warning count and banner matched the baseline. |
| Baseline again | The dashboard returned to title `TWRP C3B2`, metadata `PUB · C3B2`, 129 packages, ID `MR-PM-0007`, category count 5, and the same V-20 warning. |
| Browser errors | Playwright recorded 0 page errors across all steps. |

[Probe result](../../test_output/t6.8-evidence/results.json) · [Probe](../../test_output/t6.8-evidence/probe.mjs) · [Mock workbook](../../test_output/t6.8-evidence/mock-second-project.xlsx)

## Classification

T6.8 passes. I confirmed no workbook recovery defect. The rejected file did not open the dashboard. Each valid file replaced the previous session and kept its own title, metadata, IDs, filters and warning state.

No source file, config file, shared module or delivery hash changed.

## Records

The result uses TL151 and U317–U321. The follow-up workplan moves to revision 1.19. The parent audit workplan moves to revision 1.42. No issue or knowledge version changes.
