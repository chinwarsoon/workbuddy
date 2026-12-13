# PPP T6.9 code quality fixes retest

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Recorded the verification of I-183 through I-187 on delivery 1.59.15. |

**Document ID** PPP-T69-RT-001. **Status** Complete. [T6.9 audit](PPP-T6.9-Code-Quality-Audit.md) · [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Test log](../../log/test_log.md)

[Scope](#scope) · [Results](#results) · [Delivery and records](#delivery-and-records)

## Scope

On 12 December 2026 from 22:38 to 22:46 SGT, rebuilt PPP and ran the Node suites and offline Chromium checks with Node 20.20.2 and locked Playwright 1.64.1. Replayed the audit reproductions against the source and embedded script. Used the supplied workbook, synthetic edge inputs and a generated worksheet text fixture. Ran the targeted browser failure checks after a normal workbook load.

## Results

| Issue | Verified result |
|---|---|
| I-183 | Impossible ISO, slash and English month-name dates are rejected. Valid leap-day text retains its day. The audit input raises V-03, keeps PO Issued at 19 and leaves the package eligible for Look-Ahead. |
| I-184 | Shared text, inline rich text and cached formula strings return the same literal text. Ampersands, angle brackets and literal entity names are preserved by one decode pass. |
| I-185 | Source row references keep the excluded row's V-26 out of the selected category and search results. The V-11 duplicate warning is still available. The clean CSV omits V-26. CSV and XLSX both use the filtered issue rows. |
| I-186 | A fresh view with MR=1 and PO=2 selects PO. A tie or all-zero counts select the first stage. A saved stage remains selected. |
| I-187 | An injected chart or split-table resize failure logs the operation and shows an error toast. A later resize restores the chart and matching table headers. |

The unit, pipeline, edge, panel and standalone suites passed **37, 71, 31, 116 and 129** checks. The PPP pipeline harness passed **18**. The [full PPP layout harness](../../test_output/t6.9-evidence/fix-layout.log) passed **461**, failed **0** and skipped **71**. See the [replayed audit cases](../../test_output/t6.9-evidence/fix-audit-cases.json) and [targeted browser results](../../test_output/t6.9-evidence/fix-browser.log).

## Delivery and records

Two final builds produced the same SHA-256, `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819`. The prior standalone was copied to the test workspace. The workbook and shared modules were the same inputs used by the audit.

Use the edge suite and the standalone resize checks during future reader, model or renderer changes. The PO register review and the conflicting developer guidance under I-174 remain part of T6.3.
