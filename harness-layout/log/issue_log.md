# harness-layout — Issue Log

- Project: `harness-layout` (shared layout / visual evaluation harness; AGENTS.md §1.2)
- Canonical location: `harness-layout/log/issue_log.md` (AGENTS.md §26.12, §27)
- ID scheme: `Ixxx` — project-wide sequence, unique across the active log set (§26.12)
- Log format: canonical — 9-field record (§26.2), five ordered sections (§26.11)
- Created: 2026-10-31
- Owner: pending
- Revision 1.14 (2026-12-12, Codex). Recorded I185 theme-control fix for MDL Welcome CTA contrast.
- Revision 1.13 (2026-12-12, Codex). Recorded I012 assertion 56 contrast coverage fix.
- Revision 1.12 (2026-12-11, Codex). Recorded I011 closure for the patched shared Welcome version.

## Legend

### Status codes (§26.3)

| Code | Marker | Meaning |
| `OPEN` | 🔴 | Not yet addressed; active in queue |
| `IN_PROGRESS` | ⏳ | Approved work is currently being implemented |
| `DEFERRED` | ⏸️ | Moved to a future phase with rationale |
| `DEFERRED_STUDY` | 🔷 | More investigation required before a decision |
| `DEFERRED_REVIEW` | 🔶 | Requires discussion or review before action |
| `WONT_IMPLEMENT` | ⛔ | Explicitly rejected or out of scope, with rationale |
| `OPEN_PARTIAL` | 🟠 | Partial progress exists; closure criteria remain |
| `APPROVED` | 🟢 | Tasks defined and approved; implementation not started |
| `RESOLVED` | ✅ | Fix implemented and verified; documentation alignment may remain |
| `ALIGNED` | 📐 | Resolved and required workplan / docs synchronized |

### Severity markers (§26.4)

| Marker | Severity | Meaning |
| 🔴 | Critical | Blocks phase completion |
| 🟠 | High | Significant impact; workaround needed |
| 🟡 | Medium | Moderate impact; can proceed |
| 🟢 | Low | Minor, cosmetic, or non-blocking |
| 🔷 | Deferred | Moved to future phase; not currently blocking |

## Status summary

| Code | Count |
| `OPEN` | 0 |
| `IN_PROGRESS` | 0 |
| `DEFERRED` | 0 |
| `DEFERRED_STUDY` | 0 |
| `DEFERRED_REVIEW` | 0 |
| `WONT_IMPLEMENT` | 0 |
| `OPEN_PARTIAL` | 0 |
| `APPROVED` | 0 |
| `RESOLVED` | 7 |
| `ALIGNED` | 4 |
| **Grand total** | **11** |

**Recount 2026-11-06:** I005 added (`RESOLVED`, I-96 windowing check) → 5 rows, 4 `RESOLVED`, 1 `OPEN`.
**Recount 2026-12-06:** I007 added and aligned (Tier 1 shell-zone check) → 6 rows, 4 `RESOLVED`, 1 `OPEN`, 1 `ALIGNED`.
**Recount 2026-12-08:** I008 and I009 approved (D-02 chart hover, D-03 Tier 8 isolation) and I006 restored to the totals → 9 rows, 1 `OPEN`, 5 `RESOLVED`, 2 `APPROVED`, 1 `ALIGNED`.
**Recount 2026-12-08:** I008 and I009 aligned after validation → 9 rows, 1 `OPEN`, 5 `RESOLVED`, 3 `ALIGNED`.
**Recount 2026-12-08:** I001 aligned after the layout-extract trim → 9 rows, 5 `RESOLVED`, 4 `ALIGNED`, 0 `OPEN`.
**Recount 2026-12-12:** I185 added (MDL Welcome CTA contrast) → 13 rows, 0 `OPEN`, 7 `RESOLVED`, 6 `ALIGNED`. The prior 2026-12-11 recount listed one stale `OPEN` row.

## Priority resolution sequence

| Priority | ID | Title | Severity | Status |
| 1 | I001 | Harness-layout bundled spec is not trimmed to layout-only scope | 🟡 Medium | `ALIGNED` |
| 2 | I002 | Harness does not validate the §4.6 hover floating window | 🟡 Medium | `RESOLVED` |
| 3 | I003 | Filter round-trip does not restore the discipline filter, causing a false status-bar failure | 🟡 Medium | `RESOLVED` |
| 4 | I004 | C1 S-curve reference-line selectors are not scoped to the C1 panel | 🟡 Medium | `RESOLVED` |
| 5 | I005 | I-96 windowing check asserts against a paginated table | 🟡 Medium | `RESOLVED` |
| 6 | I007 | Tier 1 shell check rejects runtime shell assignments | 🟡 Medium | `ALIGNED` |
| 7 | I008 | MDL Tier 6 has no chart-board hover configuration | 🟡 Medium | `ALIGNED` |
| 8 | I009 | Tier 8 fails when run alone because the workbook is not loaded | 🟡 Medium | `ALIGNED` |

| 9 | I010 | Tier 7 gap for Sub workbook drops | 🟡 Medium | `RESOLVED` |
| 10 | I011 | Tier 7 excludes the Help button from the disabled check | 🟡 Medium | `RESOLVED` |
| 11 | I012 | Assertion 56 contrast coverage omits required regions | 🟡 Medium | `ALIGNED` |
| 12 | I185 | MDL Welcome CTA contrast fails in ocean and presentation | 🟡 Medium | `ALIGNED` |

## Issues

| ID | Date | Phase | Severity | Title | Description | Status | Tasks | Resolution |
|----|------|-------|----------|-------|-------------|--------|-------|------------|
| I001 | 2026-10-31 | — | 🟡 Medium | Harness-layout bundled spec is not trimmed to layout-only scope | `harness-layout/spec/Dashboard-UI-Design-Spec.md` is a full ~144 KB copy of the design spec, not trimmed to layout-relevant material. The harness is defined as a layout / visual evaluation harness (`harness-layout/README.md:7`) whose tiers (1–4c) validate only shell geometry, zones, table render geometry and visual tokens — yet the bundled spec carries the source spec's data-definition, calculation and business-rule chapters that the harness never checks. This conflicts with the principle that harness-layout should validate layout-related details only; the non-layout content is benign today (ignored by layout tiers) but can mislead or accidentally drive a non-layout check if one is added. Decision context: in the recent review, the data-source / calculation table for the Analytical Bottleneck KPI strip (workplan §4.9) was deliberately kept OUT of this harness spec (verified: 0 hits for `daysPastTarget` / `firstApprovalDate` / `resubmitted ÷ total submissions`), and only layout / geometry notes (table-border model `:has(.ds-split)`, rounding, card contract — spec revisions 1.48 / 1.49) were synced in. Recommended fix: trim the bundled spec to layout-only — keep §4 layout rules (card contract, table geometry, column widths, rounding) and the harness tier / catalogue, and drop or relocate the data / content chapters. Should be done as a separate cleanup, not bundled with content edits. | `ALIGNED` | U052 | The bundled spec is now a layout-only extract derived from root rev 1.125. The root spec is the authority. The byte-identical governance clause is removed. `harness.mjs`, README, SKILL, pipeline compliance notes, `version-audit.mjs` and `sub/test/render.test.mjs` no longer require a full mirror. Verified: full MDL harness 466 / 0 / 2 advisory / 41 with the root spec and with `--spec spec/Dashboard-UI-Design-Spec.md`. |
| I002 | 2026-11-01 | — | 🟡 Medium | Harness does not validate the §4.6 hover floating window | The layout harness (tiers 1–4c plus the Tier 5 chart-structure checks) never exercised the §4.6 hover floating window. It asserts nothing about `.chart-tip`, `data-tip`, `role="tooltip"`, `cursor:crosshair`, the `.chart-snap` line, the 4-edge clamp, or the below-card KPI window, and C2 / C4 are absent from the harness config entirely. Consequently the C2 hover-window style defect (sub issue I092 — the series row detached the swatch from its label and the window lacked `role="tooltip"`) shipped undetected: the harness would not have caught it and it does not validate any of the T-D1–T-D5 hover-window work. Decision: add a dedicated **Tier 6 (§4.6 hover window)** check to `harness.mjs` (`lintHoverWindow` + dispatch) with a `hover` config block in `checks/sub.mjs`. Per chart board (C1–C4) and KPI card it asserts the host is focusable with `aria-describedby` pointing at a `role="tooltip"` window, carries the expected cursor affordance (`crosshair` for charts, `help` for KPI), nearest charts expose a `.chart-snap` line, and a hover/tap reveals the window which hides on pointer-leave; the C2 `.ct-l` swatch+label grouping is guarded where configured. Run with `node harness.mjs --dashboard sub --tier 6`. | `RESOLVED` | harness U002 | Added `lintHoverWindow` + Tier 6 dispatch in `harness.mjs`; added `hover` config to `checks/sub.mjs`; documented in README/SKILL. Tier 6 is a **general side-bar exploration**: it visits every `[data-page]` menu item and discovers every hover-window host via `[aria-describedby]` → `role="tooltip"` (C1 `.scurve`, C2 `.c2-stack`, C3 `.c3-card`, C4 `.c4-chart`, KPI `.kpi-card` on any page), then clicks in-page button switches (`.seg`, tabs, toggles) and re-scans. This replaced the earlier hard-coded Analytical/Overview navigation that skipped KPI. Closes the coverage gap that let sub issue I092 ship. |
| I003 | 2026-11-02 | — | 🟡 Medium | Filter round-trip does not restore the discipline filter, causing a false status-bar failure | The harness filter round-trip (the `filterTriggerSelector` branch in `harness.mjs`) deselects every discipline, selects one, asserts the narrowed count, and then never restores "all". Every later check therefore measured the FILTERED view, so the status-bar total check compared the filtered DOM total against the unfiltered ground truth (`gt.totalPlanned` = 7631) and reported `FAIL status bar shows total count`, although the dashboard rendered the total correctly. The companion `select` branch already restored the filter with `selectOption('')`; only this branch was missing it. Surfaced as sub issue **I094**. Decision: a check MUST restore the state it changes — the same rule the I-95 resize check already documents. | `RESOLVED` | — | Restored "all disciplines" after the round-trip: re-open the filter, check the `.tf-all` checkbox when it is unchecked, press Escape, and wait 250 ms. This matches the `select` branch. Verified: the sub run went from 216 passed / 6 failed to 222 passed / 0 failed. |
| I004 | 2026-11-02 | — | 🟡 Medium | C1 S-curve reference-line selectors are not scoped to the C1 panel | The C1 checks counted `.sc-ref-start` / `.sc-ref-today` across the whole page and asserted `count === 1`. The C2 charts (Submission Flow and Delay) also emit reference lines with the same classes, so the count was 2 and both checks failed (`FAIL C1 Start reference line present`, `FAIL C1 Today reference line present`) although C1 rendered both lines correctly. The reference-line labels passed, which made the failure look like a regression of sub issue I036. Not a product defect. Surfaced as sub issues **I097** and **I098**. | `RESOLVED` | — | Scoped the selectors to the C1 panel in `checks/sub.mjs`: `refStartSelector: '.scurve .sc-ref-start'` and `refTodaySelector: '.scurve .sc-ref-today'`. Verified: both C1 reference-line checks now pass (222 passed / 0 failed). |
| I005 | 2026-11-06 | — | 🟡 Medium | I-96 windowing check asserts against a paginated table | The Tier 4b I-96 probe used `#vCnt` (a paginated table's 16,393-row count) as its trigger and fell back to `document.querySelector('table.ds-table')` when no `tr.win-pad` existed. On the Sub Validation view that fallback is a header fragment with no `<tbody>`, so three checks reported `0 rows drawn`, `spacer rows present` and `scroll height ≈ full list × row height 0px`. Root cause: Sub I-112 (2026-11-04) made pagination take precedence over windowing for large tables, so no windowed table exists on that view. Not a product defect. Surfaced as sub issue-log entries 1.11 and 1.12. | `RESOLVED` | — | `harness.mjs` rev 1.19: Tier 4b now finds a real windowed table with `tr.win-pad` rows, returns `{ windowed: false }` when none exists, and skips with an explicit reason. The 4 assertions are unchanged. Verified: Sub full harness 2082 passed / 0 failed / 0 advisory / 29 skipped; MDL Tier 4 still passes all 4 I-96 checks; PPP Tier 4 78 passed / 0 failed. |
| I006 | 2026-11-23 | — | 🟡 Medium | Tier 5 crosshair check does not recognise MDL's chart-linked C1 table class | `lintTableCrosshair()` recognised chart-linked tables only by the exact classes `c1-table` / `c3-table`. MDL's Issue Progress C1 attached table — migrated to the shared binder per MDL I-142 and spec §7.2.16 — carries `ds-table curve-c1-table`, keeps `.col-active` on the chart-linked column and adds NO competing `.col-hover`. That behaviour is spec-correct, but the check took the generic path and expected `.col-hover` on the column and header, so two Progress checks failed against a spec-correct build (MDL run 210 passed / 12 failed versus the 201 passed / 10 failed HEAD-build baseline). Surfaced during MDL verification (MDL test log TL022 / TL023). | `RESOLVED` | U008 | Config-gated fix: `checks/mdl.mjs` `tableCrosshair.chartLinkedClass: 'curve-c1-table'`; `harness.mjs` treats the configured class as the C1 family in the hover probe. The inventory C1 cell-count check stays scoped to `.c1-table` because MDL's table keeps gutter / row-label / spacer cells without `data-c1col`. Verified: MDL harness 211 passed / 10 failed / 2 advisory / 22 skipped — the failure set is identical to the HEAD-build baseline. No existing assertion was weakened. |
| I007 | 2026-12-06 | — | 🟡 Medium | Tier 1 shell check rejects runtime shell assignments | Tier 1 checked only literal `data-shell` attributes in the written HTML. The MDL page creates `statusbar`, `filter-area` and `body` at runtime with `dataset.shell`. Two stable Tier 1 failures resulted although browser tiers passed. Not a visible product defect. | `ALIGNED` | T11.44.3 | U049: harness 1.73 accepts a static attribute or a runtime assignment. Verified in MDL TL053: Tier 1 20 / 0 and three full runs at 435 / 0 / 2 advisory / 41. See MDL I-177. |
| I008 | 2026-12-08 | — | 🟡 Medium | MDL Tier 6 has no chart-board hover configuration | MDL audit finding D-02. `checks/mdl.mjs` set `hover.boards: []`, so Tier 6 only found generic hover hosts. It never asserted the §4.6 floating window on the Issue Progress chart, although the product binds `.curve-c1-plot` to `#curveChartTip` with `role="tooltip"` and `aria-describedby`. Not a product defect. Owner approved the fix on 2026-12-08. | `ALIGNED` | U051 | `checks/mdl.mjs` rev 1.11 adds one board: `.curve-card .curve-c1-plot` with `snap: true` and `cursor: 'crosshair'`. Tier 6 alone now passes 65 / 0 / 0 / 0, up from 43 / 0. Three full runs pass 466 / 0 / 2 advisory / 41. |
| I009 | 2026-12-08 | — | 🟡 Medium | Tier 8 fails when run alone because the workbook is not loaded | MDL audit finding D-03. Tier 8 relied on earlier tiers to load the workbook. A standalone `node harness.mjs --dashboard mdl --tier 8` run measured no rendered elements and failed 79 checks, while the same checks passed in the full sequence. Owner approved the fix on 2026-12-08. | `ALIGNED` | U051 | `harness.mjs` rev 1.75 adds `ensureLoadedForTier8` and passes `workbookPath` in dispatch. Tier 8 alone now passes 90 / 0 / 0 / 0, up from 6 / 79. Three full runs pass 466 / 0 / 2 advisory / 41. |
| I010 | 2026-12-10 | Codex CLI Phase 3 | 🟡 Medium | Tier 7 gap for Sub workbook drops | The picker test used both valid workbooks. The drag overlay test used an empty payload. Neither measured automatic loading through the page-body drop handler. | `RESOLVED` | P3.2 | Updates: U053 — Close: Added two real-workbook drop assertions. Sub Tier 7 passed 48 checks and skipped one optional fixture. See the [Phase 3 report](../../docs/repository/reports/codex-cli/Codex-CLI-Phase-3-2026-12-10.md). Approved: 2026-12-10 by owner for Phase 3. |
| I011 | 2026-12-11 | — | 🟡 Medium | Tier 7 excludes the Help button from the disabled check | Assertion 49 in `harness.mjs` checks `.cw-screen button:not(.cw-help)`, so the green result does not prove spec §3.7.7, which requires all welcome buttons disabled during load. Related to common C-17 and PPP I-156. | `RESOLVED` | B4.1 | Updates: U055 — Tests: PPP TL107 — Close: Tier 7 checks Help on the patched PPP delivery and identifies retained versions without the patch. — Approved: 2026-12-11 by owner |
| I012 | 2026-12-12 | I-170 review | 🟡 Medium | Assertion 56 contrast coverage omits required regions | `checks/ppp.mjs` replaced the specification's computed-contrast selectors with a shorter list. The PPP adapter omitted title subtitle, status text, SVG and chart text, and welcome text. The harness could report a green Tier 8 while those required regions had no coverage. Owner approved the fix on 2026-12-12. | `ALIGNED` | U060–U062 | Close: Harness 1.80 measures configured dashboard and Welcome selectors in all six themes, opens the Welcome screen through a configured hook, restores the DOM after each theme, and asserts coverage counts. PPP adapter 1.20 supplies the required selectors and the schedule route. Tier 8 alone passed 157 checks. Three full PPP runs passed 459 with 71 skips. MDL full run passed 478 with 42 skips. The Sub full run could not start because the local server at 127.0.0.1:8765 was absent, before Tier 2. — Approved: 2026-12-12 by owner |
| I185 | 2026-12-12 | I-170 review / I182 | 🟡 Medium | MDL Welcome CTA contrast fails in ocean and presentation | After the common 1.6.2 pin, MDL Tier 8 measured the Welcome primary button at 3.51:1 in ocean, 2.85:1 in presentation and 4.19:1 in contrast. Dataset-only theme changes did not invoke MDL's Welcome theme control. | `ALIGNED` | U063–U065 | Close: Harness 1.83 calls a configured theme control and waits 350 ms for colour transitions. MDL adapter 1.14 supplies `[data-theme-key="{theme}"]`. MDL full harness passed 480 with zero failures and 42 skips. PPP full harness passed 461 with zero failures and 71 skips. Sub Tier 7 remains blocked by the absent local server. — Approved: 2026-12-12 by owner |
