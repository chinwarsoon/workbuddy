# PPP T6.6 UI readability and accessibility audit

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Reconciled the 28 partial UI assertions and recorded current browser findings. |

**Document ID** PPP-T66-RT-001. **Status** Audit performed. Follow-up verification and fixes are open. [Task T6.6](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Issue queue](../../log/issue_log.md#priority-resolution-sequence)

[Scope and method](#scope-and-method) · [Reconciliation](#reconciliation) · [Follow-up](#follow-up)

## Scope and method

On 12 December 2026 from 18:21 to 18:27 SGT, reviewed delivery 1.59.10 (SHA-256 `8dac7a0e81b2cf9abdd7df5911a43002adb143bf784a8a83a200f06801c5b8c0`) with its supplied workbook. Used Node 20.20.2, cached Playwright 1.65.1 and offline Linux Chromium. Verified against [UI specification revision 1.127](../../../Dashboard-UI-Design-Spec.md#82-required-conformance-assertions-normative) and reconciled each partial row of the [original Phase E matrix](PPP-Audit-2026-12-10/05-spec-matrix.md). The current harness result was **434 passed, 1 failed, 71 skipped**. The existing standalone result, TL132, was **119 passed, 1 failed**. [Layout log](t6.6-evidence/layout.log) · [Targeted browser measurements](t6.6-evidence/targeted.json) · [Standalone evidence](t6.6-evidence/standalone-findings.log)

The browser probe checked a 640 px layout, which approximates the available CSS width of a 1280 px window at 200% zoom. The browser zoom control and assistive technology walkthrough remain manual checks. This run uses the same Playwright version as Batch 4. The locked dependency run remains under T6.12.

## Reconciliation

Pass means the collected evidence covers the applicable clause. Fail records confirmed evidence against the clause. Partial retains an evidence gap. These results apply to the 28 originally partial assertions.

| ID | Clause | Result | Evidence and remaining work |
|---:|---|---|---|
| 2 | §7.1 A3 | Partial | TL132 verifies five panel CSV button classes. Check the dimensions and states of all text actions. |
| 4 | §7.1 | Partial | Tier 4 passes the 3:1 sample. Tier 8 adds selected pressed and toggle states at 4.5:1. Check the remaining effective backgrounds. |
| 5 | §7.1 | Partial | Tier 4 verifies sampled labels. The probe finds one named Welcome picker. Inspect accessible names for all dynamically opened controls. |
| 6 | §7.1 B1/B7 | Pass | PPP reserves `.tf-btn` for category rows. Both Columns actions use `.cc-btn`. The TL132 category trigger has no icon or caret. |
| 7 | §7.1 B | Pass | TL132 verifies the panel order and partial selection. The renderer synchronizes the master check on clear, partial and full selection. PPP offers no locked categories. |
| 8 | §7.2.7, §7.1 B6 | Partial | TL132 verifies the rule-filtered CSV. Batch 1 verifies pagination and rebuild scope. Prove isolation and CSV parity for each panel-local filter. |
| 9 | §7.2.7 | Pass | The global category control filters Item Category. Local panel selections use overdue stage, PO horizon and issue rule. The search column picker selects the field to search. |
| 11 | §7.2.15 | Partial | One renderer creates the split layouts. Tier 4 passes its sampled geometry and TL132 passes resize cases. Complete scroll and fit checks on every family. |
| 12 | §7.2.15 | Fail | The harness measures sampled positions and Tier 5 verifies shared crosshair IDs. The width-sync helper still pairs header columns with first-body-row cells by array index. See I-178. |
| 18 | §3.5 | Pass | Tier 2 and TL132 verify warning placement and scroll behavior. At 640 px the banner and content both span x=160 to x=640 on all five routes. |
| 22 | §6, §7.2.16 | Partial | Tier 5 passes keyboard, touch, Escape and print behavior on the sampled table routes. Batch 4 covers visible zebra rows. Some row-header and pinned-cell cases remain skipped. |
| 26 | §4.1, §4.2, §7.2 | Partial | Tier 3 passes the C1 chart board and plot border checks. Tier 4 measures the sampled table perimeter. Complete the inventory of other chart variants and table types. |
| 29 | §4 | Fail | A no-match search leaves CSV actions visible on the empty PO Look-Ahead, Overdue and Validation Issues views. The Validation Issues button has a hidden attribute and still renders. See I-177. |
| 30 | §4 | Pass | Phase F reopened all five panel CSV downloads and checked BOM, headings and row counts. Batch 1 verifies pagination independence on a 469-issue fixture. The row builders supply their full logical columns. |
| 33 | §4 | Partial | The Reference action group and Validation tool clusters have evidence. Check every tool row with filters active and empty results. |
| 34 | §4 | Partial | Validation uses chip counts. Complete the inventory of rendered counts and assess the plain-text counts in table tool rows against their scope. |
| 35 | §4.4 | Pass | The Overdue renderer builds the drill column only for the populated, expandable table. The probe verifies the empty state. The keyboard and touch drill-down paths pass. |
| 36 | §4.5 | Pass | The renderer supplies separate Rules and Issues panels, one chip row each, a distinct shown count, and a local code selector. TL132 and Batch 1 verify the filtered download and the complete filtered result across pages. |
| 37 | §4.2 | Partial | TL132 measures the legend fitting at five widths and verifies retained print period text. Complete the reference-guide clamping and inset measurements. Full-period X-axis collisions remain under I-166. |
| 40 | §4.2 | Partial | Tier 4 verifies sampled header geometry. Check shared rendered header styles across all applicable tables and their print output. |
| 41 | §4.2, §4 | Partial | Tier 3 and source review support the axis caption and tick style. Confirm CSV action order for every rendered table. The separate empty-state requirement is assessed in row 29. |
| 45 | §3.7.1, §3.7.4 | Partial | Tier 7 verifies the named drop box, native picker, border, column fit and stable card height. Measure the shared drop and loading row directly through state changes. |
| 46 | §3.7.1, §3.7.4 | Pass | Tier 7 verifies the fixed welcome scroller, document scroll suppression and full-page drag overlay. Phase F recorded a successful drop outside the picker. |
| 48 | §3.7.4, §3.7.5 | Partial | Tier 7 verifies the alert and slot live region. Phase F verifies rejection and recovery. Confirm the accepted slot remains intact after an extra file. |
| 50 | §3.7.5, §3.7.9 | Partial | Tier 7 passes the no-filename classification and welcome style checks. Phase F verifies a renamed picker load and drop. A wrong-title workbook still needs an explicit drop-path check. |
| 54 | §18.4, §6 | Partial | Tier 8 verifies sampled theme pairs and the Welcome picker. Complete secondary-text coverage and retest the shared preference from Welcome through dashboard reload. |
| 55 | §6, §10a, §10b, §3.1 | Partial | PPP font roles, type-scale control and fixed tick size pass. Complete numeric typography and all rendered role/background pairs. |
| 56 | §6, §18.4 | Partial | Tier 8 passes configured text pairs and visible notifications at rest and during theme changes. The PPP configured live selectors omit some required regions, including subtitle, status and SVG text. |

## Follow-up

- **I-166** covers the chart labels. The All preset produced one adjacent-label collision at 430 px and 16 at 1560 px. The 6M preset produced four collisions at 640 px and zero at 430 and 1560 px.
- **I-177** covers CSV controls on empty views. **I-178** covers the split-header pairing implementation. Record fixes and rerun the failed clauses after approval.
- **I-179** covers PO chart focus when reaching the chart requires a scroll. The full harness did not retain the band and centre line after focusing the chart. The targeted probe first scrolled the chart into view, then focused it without scrolling. The tooltip, band and line appeared in that path. Verify keyboard focus both with and without a scroll during the fix.
- **I-170** retains the partial assertions. The 640 px probe found zero document horizontal overflow on all five routes. At 430 px, touch navigation required opening the sidebar with its toggle. Touch then opened the Overdue detail and displayed the PO chart tooltip.

The current audit added the report and three evidence files. The source and delivery used for the checks are identified by the scope above. For the next run, identify any candidate change and capture exact focus and scroll sequences independently.
