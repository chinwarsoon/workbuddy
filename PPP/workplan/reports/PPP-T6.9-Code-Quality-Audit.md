# PPP T6.9 code quality audit

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Traced the reader, model, validation, filters, renderer and exports. Recorded five reproduced defects. |

**Document ID** PPP-T69-CQ-001. **Status** Audit complete. Fixes open. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Issue log](../../log/issue_log.md) · [Test log](../../log/test_log.md)

[Scope and method](#scope-and-method) · [Results](#results) · [Follow-up](#follow-up)

## Scope and method

Audited the source and delivered HTML on 12 December 2026 from 22:29 to 22:33 SGT. The standalone SHA-256 was `de980324ef653860a3b7662536567d70d98c9f2d0ea47703cce7ead8e7a1eb72`. Used Node 20.20.2 and locked Playwright Chromium 1.64.1. Loaded the supplied workbook for baseline comparison and used synthetic inputs for the fault cases. The source probe called exported modules. The standalone probe called the same functions from the embedded script in an isolated VM with startup disabled. The browser probe exercised a resize after a normal offline load.

## Results

| Issue | Affected path and observed result | Regression case |
|---|---|---|
| I-183 | [Date parser and model](../../src/pipeline.mjs#L152) → V-03 → PO Issued, monthly Actual series, Look-Ahead and downstream exports. A PO Actual value of `2026-02-30` became 2 March 2026. V-03 did not report it. The issued count went from 19 to 20 and the package with a PO plan inside the horizon disappeared from Look-Ahead. | Compare a blank, an impossible date, a valid leap day and a real PO Actual date on otherwise identical packages. An impossible date must raise V-03, leave the package unissued and leave it eligible for Look-Ahead. |
| I-184 | [XLSX reader](../../src/xlsx-reader.mjs#L37) → mapped text → package title, search, table and export row builders. A valid inline cell that Excel reads as `Supply & installation <Phase 2>` became the literal XML-escaped text in the model. | Give the reader the same text as shared text and as inline text. Verify literal ampersands and angle brackets in the model, on-screen title and exports. Include a text value containing a literal entity name to catch double decoding. |
| I-185 | [Validation](../../src/pipeline.mjs#L369) → [category filter](../../src/render.mjs#L229) → Data Quality and CSV/XLSX. Two rows shared one package number. Selecting the clean row's category still included the other row's V-26 warning in the Validation Issues CSV. The duplicate warning V-11 also appeared. | Use two categories and the same package number on two different rows. V-26 appears only when its source row is included. Keep the duplicate warning available according to its project scope. Repeat with title-based search and validate table and export parity. |
| I-186 | [Overdue selection](../../src/render.mjs#L327) → table and export. With no saved stage and counts MR=1, PO=2, the renderer selected MR. [Developer workplan §5.5](../../PPP-Dashboard-Workplan.md#55-overdue-by-stage-bounded-table-with-drill-down) requires the stage with the most overdue packages. | Start with no saved stage and verify PO is selected for this fixture. Also test a tie, all-zero counts and a valid saved stage. |
| I-187 | [Chart and table resize paths](../../src/render.mjs#L549) → rendering diagnostics. An offline Chromium probe injected one exception during PO chart redraw. The chart reported no banner, console diagnostic or page error. Source inspection found empty catches in split-header callbacks too. | Inject one chart redraw exception and one split-table synchronization exception after normal load. Check that each identifies the failing operation and that later successful resizes recover. |

The workbook baseline was **129 packages and 19 issued POs** in the source and standalone. For valid dates, the KPI, look-ahead and V-26 use the normalized PO Actual date. The conflicting status-text statement in developer workplan §5.9 remains under I-174. No PO-register reconciliation was part of this task.

The I-172 calendar-month boundary already has standalone coverage. Calendar day counts are currently calculated in both the renderer and Look-Ahead CSV builder. The same Look-Ahead, Overdue, and Validation row builders feed XLSX and CSV. The T6.7 evidence verifies export parity on working inputs. This audit shows that the shared builders can also carry an upstream filtering error into both exports.

The existing unit, pipeline, edge and panel suites passed **37, 71, 25 and 116** checks. The five findings were reproduced with focused audit inputs. See [Node probe](../../test_output/t6.9-evidence/probe.mjs), [source and standalone results](../../test_output/t6.9-evidence/probe-results.json) and [browser diagnostics](../../test_output/t6.9-evidence/resize-fault.json).

To rerun the Node reproduction from the repository root, generate the inline-text fixture and run the probe.

```sh
python3 -B PPP/test_output/t6.9-evidence/make-inline-fixture.py "PPP/TWRP C3B2 - Procurement Package Plan.xlsx"
TZ=Asia/Singapore node PPP/test_output/t6.9-evidence/probe.mjs "$PWD"
```

## Follow-up

Apply the regression cases when implementing the logged issues. Fix date validation before reassessing PO issuance totals. Keep the PO register and documentation checks under T6.3. The audit used the existing dashboard delivery and its workbook. It added the report and probe evidence.
