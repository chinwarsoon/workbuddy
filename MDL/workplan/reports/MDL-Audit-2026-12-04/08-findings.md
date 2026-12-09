# MDL Project Audit — Phase H — Findings

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.14 |
| Phase | H — Findings and audit report |
| Tasks covered | T11.42.27, T11.42.28, T11.42.29, T11.42.30 |
| Status | COMPLETE — findings classified. No fix applied. |
| Date | 2026-12-05 |
| Source | Phase A–G reports and the audit workplan |
| Issue records | None created. Proposals only. |

## 1. Severity model

| Severity | Meaning |
|---|---|
| Critical | Blocks delivery or causes wrong data |
| High | Breaks a MUST clause or a main workflow |
| Medium | Limits conformance or causes workarounds |
| Low | Cosmetic or documentation-only |
| Advisory | Reported, not release-blocking, with an approved reason |

## 2. Severity summary

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 1 |
| Medium | 10 |
| Low | 7 |
| Advisory | 1 |
| **Total** | **19** |

A-02 is a `PASS`. Observation B-OBS-01 is not a finding. Neither is in this count.

## 3. Classified findings

| ID | Phase | Severity | Finding | Proposed action | Proposed issue | Batch |
|---|---|---|---|---|---|---|
| A-01 | A | Advisory | The working tree has changes at baseline. The SHA-256 manifest is the freeze point. | Keep the hash freeze. Record the dirty tree in the final report. | ALIGNED | — |
| C-01 | C | Medium | Test expectations and fixtures do not match the frozen workbook and current design. | Update the stale expectations and fixtures under an approved test task. | I-180 | 3 |
| C-02 | C | Medium | Two pipeline-harness checks need manual evidence. | Add the manual evidence to the pipeline harness record. | I-180 | 3 |
| D-01 | D | High | The delivered HTML lacks three `data-shell` markers. Two Tier 1 assertions fail in every run. | Add the markers, rebuild and rerun Phase D. | I-177 | 1 |
| D-02 | D | Medium | `hover.boards` is empty. Tier 6 has no chart-hover coverage. | Add a chart-board configuration to the shared harness. | I008, ALIGNED | 3 |
| D-03 | D | Medium | Tier 8 fails 79 checks when run alone because the workbook is not loaded. | Make the isolated tier load its own fixture. | I009, ALIGNED | 3 |
| E-01 | E | Low | Assertion 1 says five themes. The current spec supports six. | Correct the shared spec wording. | Shared spec proposal | 4 |
| E-02 | E | Medium | Assertions 9, 16, 19, 28 and 30 lacked direct evidence. Some gaps were closed in Phase F. | Close the remaining gaps with direct probes. | I-182, ALIGNED | 4 |
| E-03 | E | Medium | Ten assertions have partial coverage only. | Add direct evidence for each listed assertion. | I-182, ALIGNED | 4 |
| E-04 | E | Medium | Assertions 17, 32 and 37 fail because of stale tests or fixture gaps. | Fix the stale tests and fixtures. | I-180 | 3 |
| F-01 | F | Medium | Browser console reports a negative SVG `rect` width on four panels. | Clamp negative widths to zero and rerun Phase F. | I-178 | 2 |
| F-02 | F | Medium | Desktop KPI card width is 193 px. Assertion 16 records 210 px. | Align the KPI grid with the 210 px contract. | I-179 | 2 |
| G-01 | G | Low | The issue-log row-count note says 134 rows and 42 sections. The current counts are 133 and 52. | Correct the note. | I-183, ALIGNED | 5 |
| G-02 | G | Low | The audit workplan says Phase 11.42 is reserved for the audit. | Replace the stale wording. | I-183, ALIGNED | 5 |
| G-03 | G | Low | The main workplan heading says Project audit proposal. | Replace the stale wording. | I-183, ALIGNED | 5 |
| G-04 | G | Low | `AGENTS.md` §27 says no `*_log.md` files exist. `MDL/log/` has three logs. | Correct the governance statement. | I-183, ALIGNED | 5 |
| G-05 | G | Medium | `knowledge.json` copies full issue records outside the issue log. | Keep IDs and links in knowledge. Move full details to the issue logs. | I-183, ALIGNED | 5 |
| G-06 | G | Low | Three fix workplans keep `OPEN` states for closed issues. | Update the stale state references. | I-183, ALIGNED | 5 |
| G-07 | G | Low | Knowledge totals show one deferred issue. The issue log shows zero deferred and one aligned issue. | Use one scope for the totals. | I-183, ALIGNED | 5 |

D-01 was closed by re-audit on 2026-12-06. F-01 was closed by re-audit on 2026-12-07. F-02 was closed by re-audit on 2026-12-08. C-01, C-02 and E-04 were closed by the Batch 3 re-audit on 2026-12-08. MDL I-177, harness I007, MDL I-178, MDL I-179, MDL I-180, harness I008, harness I009, MDL I-181, MDL I-182 and MDL I-183 are ALIGNED. E-02 and E-03 were closed by the I-182 re-audit. G-01 to G-07 were closed by the I-183 re-audit. E-01 keeps its current status. A-01 is ALIGNED.

Proposed issue IDs for the other findings are not created records. The next free MDL ID is I-184.

## 4. Open exceptions

The 18-step record-placement check has two exceptions. They are not findings.

| Step | Exception |
|---|---|
| 11 | Legacy issue-register rows have no `Updates:` or `Tests:` segments. No retrofit is required before migration. |
| 13 | Six update-log detail entries have an empty issue field. Work items are present. |

These exceptions stay in the audit workplan status table. Phase H does not change their status.

## 5. Proposed fix batches

| Batch | Scope | Findings | New issue records proposed |
|---|---|---|---|
| 1 | Shell markers and harness assertions | D-01 | I-177 |
| 2 | Render geometry | F-01, F-02 | I-178, I-179 |
| 3 | Tests and harness coverage | C-01, C-02, D-02, D-03, E-04 | I-180, harness I008 and I009 |
| 4 | Evidence and spec wording | E-01, E-02, E-03 | I-181 and one shared spec proposal |
| 5 | Documentation and record placement | G-01 to G-07 | I-183 |

Each batch needs its own approval. A fix batch must repeat the affected audit phases.

## 6. Approval boundary

This report classifies findings. It does not create issue records. It does not change product source, tests, harness, spec or logs. The next action is approval of one or more fix batches.
