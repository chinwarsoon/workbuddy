# Phase D — MDL harness configuration audit

| Item | Value |
|---|---|
| Config file | `harness-layout/checks/mdl.mjs` |
| Config revision | 1.9 |
| Harness revision | 1.72 |
| Audit date | 2026-12-05 |

## Coverage

| Config block | Result | Note |
|---|---|---|
| Paths | PASS | Point to the frozen MDL deliverable and workbook. |
| `sidebarToggle` | PASS | Tier 3 toggle is enabled. |
| `settingsLayout` | PASS | Assertion 27 is enabled with `#settingsBtn`. |
| `kpiSelectors` | PASS | Tier 3 KPI selectors are present. |
| `filterTriggerSelector` | PASS | `.tf-btn` is configured. |
| `validationCountSelector` | PASS | Validation count check is enabled. |
| `samplePath` | PASS with note | Archived sample gives advisory lines only. |
| `geometry` | PASS | Row height, head height and tolerance are declared. |
| `chrome` | PASS | Titles, split header, pinned grids and contrast checks are enabled. |
| `pagination` | PASS | Documents, Validation and Overdue use 200 rows. |
| `toolRow` | PASS | Tool-row checks are enabled for the same three pages. |
| `contentScroll` | PASS | Content and body zone selectors are declared. |
| `boardTable` | PASS | S-curve board table checks are enabled. |
| `tableCrosshair` | PASS | Crosshair checks are enabled for all five pages. |
| `hover` | GAP | `boards` is empty. Tier 6 chart hover coverage is not configured. |
| `welcome` | PASS | Auto mode, load check and extra file are configured. |
| `themes` | PASS | Six-theme Tier 8 is enabled. |
| `typography` | PASS | Assertion 55 is enabled. |
| `contrastUsage` | PASS | Assertion 56 selectors and 4.5 ratio are configured. |

## Gaps

| ID | Gap | Evidence | Effect |
|---|---|---|---|
| D-02 | `hover.boards` is empty. | `harness-layout/checks/mdl.mjs` lines 138–143. Tier 6 has no chart-board list. | Chart hover behavior is not covered by the configured harness. Phase F must use an independent probe. |
| D-03 | Tier 8 fails when run alone. | `04-harness-results/tier-8.log` has 79 failures. `full-1.log` shows the same Tier 8 checks pass after the workbook loads. | The separate tier command does not load the workbook before theme checks. This is a harness isolation defect. |

## Conclusion

The config enables all applicable shell, table, pagination, welcome, typography and theme assertions. One coverage gap remains for chart hover. Tier 8 must be read from the full harness run, not from the isolated tier run.
