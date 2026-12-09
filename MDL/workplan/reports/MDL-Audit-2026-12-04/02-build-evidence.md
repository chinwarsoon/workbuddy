# MDL Project Audit — Phase B — Build and standalone integrity

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.3 |
| Phase | B — Build and standalone integrity |
| Tasks covered | T11.42.4, T11.42.5, T11.42.6 |
| Status | COMPLETE — all Phase B success criteria pass |
| Date | 2026-12-05 |
| Phase A reference | `MDL/workplan/reports/MDL-Audit-2026-12-04/01-baseline.md` |

## 1. Scope of this report

This report proves that the delivered HTML is reproducible from the frozen source. It also proves that the delivered file runs from `file://` without a local server and loads the current Master Document List workbook.

Phase B did no product fix. No source, test, specification, log, or knowledge file changed in this phase.

## 2. Back up the delivered HTML

T11.42.4 is COMPLETE.

| Check | Result |
|---|---|
| Backup file | `MDL/workplan/reports/MDL-Audit-2026-12-04/baseline-MDL-Dashboard.html` |
| Backup bytes | 457,517 |
| Backup SHA-256 | `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |
| Match with Phase A baseline | PASS |

The backup was made before the first build.

## 3. Deterministic build

T11.42.5 is COMPLETE.

| Run | Command | Log | Exit | Bytes | SHA-256 |
|---|---|---|---:|---:|---|
| 1 | `node build.mjs` | `build1.log` | 0 | 457,517 | `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |
| 2 | `node build.mjs` | `build2.log` | 0 | 457,517 | `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |
| Phase A baseline | — | `01-baseline.md` | — | 457,517 | `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |

| Compare | Result |
|---|---|
| Build 1 equals build 2 | PASS |
| Build 2 equals Phase A baseline | PASS |
| Backup equals delivered file after two builds | PASS |

The build log reports `456459 bytes`. That value is the JavaScript string length printed by `build.mjs`. The file size on disk is 457,517 bytes. This is a unit label difference, not a build mismatch.

No restore was needed. The delivered file already equals the frozen baseline after both builds.

## 4. Static standalone checks

These checks use `standalone-probe.mjs` and `standalone-probe.log`.

| Check | Result |
|---|---|
| Literal `common/` path in delivered HTML | None |
| `import ... from` statements in delivered HTML | 0 |
| Top-level `export` keyword leftovers | 0 |
| `<link href>` elements | 0 |
| Dynamic `src` template strings in JavaScript source | 2 |
| Rendered local files requested by the browser | 1 — the HTML file only |
| Rendered external files requested by the browser | 0 |

The two `src` template strings are source text inside JavaScript template literals. They are not DOM attributes in the rendered page. The browser request log confirms one request only, for the loaded HTML file.

## 5. Browser proof from `file://`

T11.42.6 is COMPLETE.

Evidence: `file-probe.mjs` and `file-probe.log`.

| Check | Result |
|---|---|
| URL | `file:///C:/Users/qinghua.song/DSAI/workbuddy/MDL/MDL-Dashboard.html` |
| Browser | Chromium through the local `harness-layout` Playwright package |
| Welcome title | `Master Document List Dashboard` |
| Hidden file input present | Yes |
| Workbook loaded | `TWRP C3B2 - Master Document List.xlsx` |
| Open now clicked | Yes |
| Welcome hidden after load | Yes |
| Status bar visible | Yes |
| Status bar text | `File: TWRP C3B2 - Master Document List.xlsxMDL Dashboard v1.9 · Updated 5 Dec 2026 · © UESH 2026` |
| Pages present | Overview, Progress, Overdue, Validation, Documents |
| HTTP or HTTPS requests | 0 |
| Failed requests | 0 |
| Console errors | 0 |
| Page errors | 0 |

The page loaded the workbook and opened the dashboard from `file://`. No server was used.

## 6. Workbook-data observation

The browser showed this banner after load:

`⛔ W-FORMULAS No. (column A) contains 385 spreadsheet formula-error cells ...`

This is source-data behavior from the current workbook. It is not a build defect and not a standalone-delivery defect. Phase C and Phase F must classify it with the other data findings.

## 7. Findings

| ID | Finding | Status |
|---|---|---|
| — | No new Phase B finding. | — |

The Phase A finding A-01 is ALIGNED after cleanup. Phase B did not change it.

## 8. Success criteria

| Criterion | Result |
|---|---|
| Two builds are identical | PASS |
| The delivered file matches the build | PASS |
| No literal `common/` path, cross-file import, local `href` or local `src` remains | PASS |
| The page opens from `file://` and loads the workbook | PASS |

Phase B is complete. Phase C may start after approval.

## 9. Evidence files

- `MDL/workplan/reports/MDL-Audit-2026-12-04/01-baseline.md`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/baseline-MDL-Dashboard.html`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/build1.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/build2.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/standalone-probe.mjs`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/standalone-probe.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/file-probe.mjs`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/file-probe.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/02-build-evidence.md`

## 10. Commands used

```text
Copy-Item MDL/MDL-Dashboard.html baseline-MDL-Dashboard.html
node build.mjs
node build.mjs
node workplan/reports/MDL-Audit-2026-12-04/standalone-probe.mjs
node workplan/reports/MDL-Audit-2026-12-04/file-probe.mjs
Get-FileHash <file> -Algorithm SHA256
```

## Appendix A — rollback

If a later phase changes the delivered HTML, restore `baseline-MDL-Dashboard.html` over `MDL/MDL-Dashboard.html`. Then confirm the restored hash equals the Phase A and Phase B hash.
