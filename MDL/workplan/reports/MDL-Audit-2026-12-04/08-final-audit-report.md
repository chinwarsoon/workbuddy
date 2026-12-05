# MDL Project Audit — Final Report

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.14 |
| Report | Phase H final audit report |
| Date | 2026-12-05 |
| Audit object | Delivered MDL dashboard and its evidence chain |
| Spec authority | `Dashboard-UI-Design-Spec.md` revision 1.124 |
| Delivered HTML SHA-256 | `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` |
| Final verdict | **FAIL** — one High finding remains open |

## 1. Verdict

The audit result is **FAIL**. Finding D-01 is High and open. It breaks two stable Tier 1 shell-zone assertions. Workplan success criterion 8 says that no Critical or High finding may remain open. That condition is not met.

Ten Medium findings, seven Low findings and one Advisory are also open. No Critical finding was found.

## 2. Findings

Full classification is in `08-findings.md`. Traceability is in `traceability.csv`.

| Severity | Count | Finding IDs |
|---|---:|---|
| Critical | 0 | — |
| High | 1 | D-01 |
| Medium | 10 | C-01, C-02, D-02, D-03, E-02, E-03, E-04, F-01, F-02, G-05 |
| Low | 7 | E-01, G-01, G-02, G-03, G-04, G-06, G-07 |
| Advisory | 1 | A-01 |
| **Total** | **19** | — |

A-02 is a `PASS`. Observation B-OBS-01 is not a finding. The two record-placement exceptions are not findings.

## 3. Success criteria

| Criterion | Result | Note |
|---|---|---|
| 1. Reproducible build | PASS | Two builds matched the frozen hash in Phase B and TL052. |
| 2. Standalone `file://` operation | PASS | The page loaded the workbook with no external request. |
| 3. Suites pass or have an approved reason | PASS WITH ADVISORY | All 20 Phase C failures were classified. No new product defect came from Phase C. |
| 4. All applicable harness checks pass | FAIL | D-01 fails two stable Tier 1 checks. D-03 fails when Tier 8 runs alone. |
| 5. Every skip has a clause-based reason | PASS | Phase D skip register records every skip. |
| 6. All 56 spec assertions are classified | PASS | Phase E matrix has 56 rows. |
| 7. Every applicable assertion has evidence | PASS WITH ADVISORY | E-02 and E-03 remain as evidence and coverage gaps. |
| 8. No Critical or High finding remains open | FAIL | D-01 is High and open. |
| 9. XLSX, CSV, PNG, Copy and print outputs are correct in all six themes | PASS WITH ADVISORY | F-02 records a KPI width mismatch. Exports used the active theme. |
| 10. Issue, update, test and knowledge records agree | OPEN | G-05 and G-07 record record-placement and count-scope defects. |
| 11. The final report is reproducible from recorded commands and artifacts | PASS | Phase reports, scripts and logs are retained. |
| 12. Every record type has one approved home | OPEN | G-04, G-05 and G-07 remain open. |

## 4. Evidence chain

| Phase | Report | Main result |
|---|---|---|
| A | `01-baseline.md` | Baseline frozen. A-01 advisory. |
| B | `02-build-evidence.md` | Two builds matched. Standalone load passed. |
| C | `03-suite-results.md` | All 20 failures classified. |
| D | `04-harness-results.md` | 433 passed, 2 failed, 2 advisory, 41 skipped in three stable runs. |
| E | `05-spec-matrix.md` | All 56 assertions mapped. |
| F | `06-functional-visual.md` | States, themes, viewports, data and exports probed. |
| G | `07-documentation-audit.md` | Seven documentation findings. Record-placement procedure and status recorded. |
| H | `08-findings.md` and `traceability.csv` | Findings classified. No issue record created. |

## 5. Record-placement audit

Phase G was reopened. The 18-step procedure and its status are in `MDL/workplan/MDL-Project-Audit-Workplan.md`. Steps 1 to 10 and 12 and 14 to 18 are `DONE`. Steps 11 and 13 are `EXCEPTION`. They stay outside the finding register until approval.

## 6. Proposed fix batches

| Batch | Scope | Findings | Proposed issue records |
|---|---|---|---|
| 1 | Shell markers and harness assertions | D-01 | I-177 |
| 2 | Render geometry | F-01, F-02 | I-178, I-179 |
| 3 | Tests and harness coverage | C-01, C-02, D-02, D-03, E-04 | I-180 and one shared harness proposal |
| 4 | Evidence and spec wording | E-01, E-02, E-03 | I-181 and one shared spec proposal |
| 5 | Documentation and record placement | G-01 to G-07 | I-182 |

Batch 1 is the release-blocking batch. It closes the only High finding. Each batch needs separate approval and a repeat of the affected audit phases.

## 7. Product integrity statement

No product source, test, harness, specification, issue log, update log or test log changed during the audit. The delivered HTML hash stayed at the value in the document control table. The audit created only temporary reports and probes under the audit report folder.

## 8. Approval request

Approve one or more fix batches. The audit work makes no issue record and applies no fix. After approval, create the issue records for the chosen batch and start a separate fix workplan.
