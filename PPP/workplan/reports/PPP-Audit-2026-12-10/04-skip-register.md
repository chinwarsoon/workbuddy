# PPP Phase D skip register

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Matched each PPP layout harness skip to its reason and follow-up. |

Each full run had 72 skips and zero advisories. The individual tiers reproduced those skips. The count column gives occurrences in one full run. [Phase D report](04-harness-results.md) · [First full run](phase-d-evidence/full-1.log)

| Harness skip | Count | Reason and coverage |
|---|---:|---|
| 55 typography (not configured) | 1 | Generic typography branch is disabled. PPP typography runs in Tier 2. |
| sidebar toggle behavior — not enabled for this dashboard or shell is hidden | 1 | Behavior flag absent. Sidebar resizer presence is checked separately. Map toggle behavior in Phase E. |
| KPI submitted (no selector configured) | 1 | The generic selector has no PPP mapping. Use PPP procurement ground truth and Phase F checks for the corresponding data. |
| KPI overdueFirst (no selector configured) | 1 | The generic selector has no PPP mapping. Use PPP procurement ground truth and Phase F checks for the corresponding data. |
| validation issue count (no selector configured) | 1 | The generic selector has no PPP mapping. Use PPP procurement ground truth and Phase F checks for the corresponding data. |
| W-FORMULA banner check (no formula errors in workbook) | 1 | The baseline workbook supplies no formula errors. Use a fixture to verify this path in Phase F. |
| W-FORMULA banner strip count | 1 | The baseline workbook supplies no formula errors. Use a fixture to verify this path in Phase F. |
| I-89 sample geometry (no samplePath configured) | 1 | The PPP adapter supplies no sample path. Live table measurements cover the delivered tables. |
| search popover layout (no #searchPanel) | 4 | The legacy selector is absent. Phase C exercised PPP search and the column picker. |
| matrix header column rules (no #matrixHead) | 4 | The matrix header selector is absent in PPP. |
| I-90 live schedule table#0 [ds-table ds-head vheadtab]: row heights (no rendered <tbody> rows) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live schedule table#0 [ds-table ds-head vheadtab]: cell truncation (no body cell — header fragment) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live schedule table#0 [ds-table ds-head vheadtab]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live schedule table#1 [ds-table]: header height (body half of a split pair) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live schedule table#1 [ds-table]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-95: chooser for subdoc (button not found) | 4 | The generic chooser or sizing check has no enabled PPP grid configuration. Check applicable requirements and recorded project decisions in Phase E. |
| I-95: chooser for issue (button not found) | 4 | The generic chooser or sizing check has no enabled PPP grid configuration. Check applicable requirements and recorded project decisions in Phase E. |
| I-95: column resize (no grip found) | 4 | The generic chooser or sizing check has no enabled PPP grid configuration. Check applicable requirements and recorded project decisions in Phase E. |
| I-96: windowing (no windowed table on this view) | 4 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live overdue table#0 [ds-table ds-head vheadtab]: row heights (no rendered <tbody> rows) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live overdue table#0 [ds-table ds-head vheadtab]: cell truncation (no body cell — header fragment) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live overdue table#0 [ds-table ds-head vheadtab]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live overdue table#1 [ds-table]: header height (body half of a split pair) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live overdue table#1 [ds-table]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live quality table#0 [ds-table ds-head vheadtab]: row heights (no rendered <tbody> rows) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live quality table#0 [ds-table ds-head vheadtab]: cell truncation (no body cell — header fragment) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live quality table#0 [ds-table ds-head vheadtab]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live quality table#1 [ds-table]: header height (body half of a split pair) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live quality table#1 [ds-table]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live quality table#2 [ds-table ds-head vheadtab]: row heights (no rendered <tbody> rows) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live quality table#2 [ds-table ds-head vheadtab]: cell truncation (no body cell — header fragment) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live quality table#2 [ds-table ds-head vheadtab]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live quality table#3 [ds-table]: header height (body half of a split pair) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live quality table#3 [ds-table]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live reference table#0 [ds-table ds-head vheadtab]: row heights (no rendered <tbody> rows) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live reference table#0 [ds-table ds-head vheadtab]: cell truncation (no body cell — header fragment) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live reference table#0 [ds-table ds-head vheadtab]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| I-90 live reference table#1 [ds-table]: header height (body half of a split pair) | 1 | The metric applies to the other fragment of the split header and body. Review the companion checks. |
| I-90 live reference table#1 [ds-table]: windowing (below the 500-row threshold — whole body rendered) | 1 | The sampled table does not exercise windowing. Use a larger fixture if applicable. |
| sticky headers: scroll proof (no scrollable table scroller) | 1 | The sampled container has no scroll range in the tested direction. Retain a coverage gap if the specification requires a scroll state. |
| split-header #2: header follows horizontal scroll — body does not scroll sideways | 1 | The sampled container has no scroll range in the tested direction. Retain a coverage gap if the specification requires a scroll state. |
| table layout rules (alignment / sort glyph / sizing) — not enabled for this dashboard | 1 | The generic chooser or sizing check has no enabled PPP grid configuration. Check applicable requirements and recorded project decisions in Phase E. |
| §5 KPI grid breakpoints (not configured) | 1 | The PPP adapter has no breakpoint check. Measure actual responsive widths in Phase F. |
| Tier 5 C1 chart (no c1 config) | 1 | The generic chart board is not configured. PPP has separate chart-only C1 checks. |
| Tier 5 C3 chart (no c3 config) | 1 | The generic chart board is not configured. PPP has separate chart-only C1 checks. |
| schedule: pinned-cell tint check (no visible pinned data cell) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| overdue: row-head check (no th[scope="row"] in the active row) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| overdue: pinned-cell tint check (no visible pinned data cell) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| overdue: body-row-header border-free check (no visible tbody row-header cell) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| quality: row-head check (no th[scope="row"] in the active row) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| quality: body-row-header border-free check (no visible tbody row-header cell) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| reference: pinned-cell tint check (no visible pinned data cell) | 1 | The active row supplies no matching cell. These checks provide no evidence for that state. |
| Tier 6 hover window (§4.6) — no hover config for this dashboard | 1 | PPP has no Tier 6 hover configuration. Applicable interactions needs Phase E traceability and Phase F evidence. |
| 48 extra-file pick (no welcome.extraFile) | 1 | PPP accepts one defined workbook slot. The adapter does not supply an extra-file fixture. Retain rejection and recovery coverage in Phase F. |
