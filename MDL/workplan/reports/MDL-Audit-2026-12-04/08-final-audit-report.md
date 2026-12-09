# MDL Project Audit — Final Report

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.14 |
| Report | Phase H final audit report |
| Date | 2026-12-05 |
| Audit object | Delivered MDL dashboard and its evidence chain |
| Spec authority | `Dashboard-UI-Design-Spec.md` revision 1.124 |
| Delivered HTML SHA-256 | `0AFD605CDC160228D212A167A3348F91E5265CD26FB3814BC853450B7BA424E7` |
| Final work commit | `522d57d19820dbe298760ece28cd34b169f02c8b` |
| Final verdict | **PASS WITH ADVISORY** — D-01 re-audit passed on 2026-12-06 |

## 1. Verdict

The audit result is **PASS WITH ADVISORY**. D-01 passed re-audit on 2026-12-06. F-01 passed re-audit on 2026-12-07. F-02 and Batch 3 passed re-audit on 2026-12-08. D-02 and D-03 were closed by harness I008 and I009. E-02 and E-03 were closed by MDL I-182. MDL I-177, harness I007, MDL I-178, MDL I-179, MDL I-180, harness I008, harness I009, MDL I-181, MDL I-182 and MDL I-183 are ALIGNED. No Critical or High finding remains open.

No Medium finding and one Low finding remain open. A-01 is ALIGNED. The Low finding is an advisory item for a later batch.

## 2. Findings

Full classification is in `08-findings.md`. Traceability is in `traceability.csv`.

| Severity | Count | Finding IDs |
|---|---:|---|
| Critical | 0 | — |
| High | 0 | D-01 closed by re-audit on 2026-12-06 |
| Closed | 2 | D-01, F-01 |
| Medium | 0 | — |
| Low | 1 | E-01 |
| Advisory | 0 | — |
| Aligned | 1 | A-01 |
| **Total** | **4** | — |

A-02 is a `PASS`. Observation B-OBS-01 is not a finding. The two record-placement exceptions are not findings.

## 3. Success criteria

| Criterion | Result | Note |
|---|---|---|
| 1. Reproducible build | PASS | Two builds matched the frozen hash in Phase B and TL052. |
| 2. Standalone `file://` operation | PASS | The page loaded the workbook with no external request. |
| 3. Suites pass or have an approved reason | PASS WITH ADVISORY | All 20 Phase C failures were classified. No new product defect came from Phase C. |
| 4. All applicable harness checks pass | PASS | Three full runs pass 466 / 0 / 2 advisory / 41. Tier 6 and Tier 8 also pass standalone after harness I008 and I009. |
| 5. Every skip has a clause-based reason | PASS | Phase D skip register records every skip. |
| 6. All 56 spec assertions are classified | PASS | Phase E matrix has 56 rows. |
| 7. Every applicable assertion has evidence | PASS | E-02 and E-03 closed by the I-182 re-audit. |
| 8. No Critical or High finding remains open | PASS | D-01 is closed. No Critical finding was found. |
| 9. XLSX, CSV, PNG, Copy and print outputs are correct in all six themes | PASS WITH ADVISORY | F-02 is closed by re-audit. Exports used the active theme. |
| 10. Issue, update, test and knowledge records agree | PASS | G-05 and G-07 closed by the I-183 re-audit. |
| 11. The final report is reproducible from recorded commands and artifacts | PASS | Phase reports, scripts and logs are retained. |
| 12. Every record type has one approved home | PASS | G-04, G-05 and G-07 closed by the I-183 re-audit. |

## 4. Evidence chain

| Phase | Report | Main result |
|---|---|---|
| A | `01-baseline.md` | Baseline frozen. A-01 ALIGNED. |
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
| 3 | Tests and harness coverage | C-01, C-02, D-02, D-03, E-04 | I-180, harness I008 and I009 |
| 4 | Evidence and spec wording | E-01, E-02, E-03 | I-182 and one shared spec proposal |
| 5 | Documentation and record placement | G-01 to G-07 | I-183, ALIGNED |

Batch 1 closed the only High finding. Batch 2 and Batch 3 are complete. I-178, I-179 and I-180 are closed. Each remaining batch needs separate approval and a repeat of the affected audit phases.

## 7. Product integrity statement

No product source, test, harness, specification, issue log, update log or test log changed during the audit phases. After approval, Batch 1 changed `MDL/build.mjs` and `harness-layout/harness.mjs`. Batch 2 changed `MDL/src/render.mjs`, `harness-layout/harness.mjs` and `harness-layout/checks/mdl.mjs`. Batches 1 and 2 rebuilt the HTML and added issue, update and test records. Batch 3 changed three files under `MDL/test/` and added a re-audit report. It did not change the HTML. The final hash is in the document control table. Other findings were not changed.

## 8. Approval request

Batch 1 is complete. Batch 2 is complete. Batch 3 is complete. Batch 4 and Batch 5 still need approval. Each remaining item needs its own issue record, work item, tests and re-audit. No further fix was applied in this report.
