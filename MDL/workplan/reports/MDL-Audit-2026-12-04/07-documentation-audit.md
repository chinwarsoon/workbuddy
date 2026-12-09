# MDL Project Audit — Phase G — Project records and cross-source alignment

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.12 |
| Phase | G — Project records and cross-source alignment |
| Tasks covered | T11.42.23, T11.42.24, T11.42.25, T11.42.26, T11.42.31, T11.42.32, T11.42.33 |
| Status | COMPLETE — seven documentation findings aligned by I-183 on 2026-12-09 |
| Date | 2026-12-05 |

## 1. Scope of this report

This report compares versions, recounts issue statuses, validates references, and checks knowledge-base claims. No product file changed in Phase G.

Evidence scripts: `version-audit.mjs`, `record-audit.mjs`. Raw output: `version-audit.log`, `record-audit.log`. The record-placement check used read-only searches. No new script was added.

## 2. Version comparison

| Concept | Source values | Result |
|---|---|---|
| Dashboard version | `APP_VERSION = 1.9`; browser status bar `MDL Dashboard v1.9`; knowledge metadata `1.9` | PASS |
| Common manifest | `common/manifest.json` `1.5.5`; delivered meta `1.5.5`; knowledge revision summary `1.5.5` | PASS |
| Tokens | Manifest `1.4.1`; knowledge revision summary `1.4.1` | PASS |
| Welcome | Manifest `1.4.6`; knowledge revision summary `1.4.6` | PASS |
| Spec revision | Root `1.124`; bundled harness copy `1.124`; Phase A byte-identical proof | PASS |
| Harness | `harness.mjs` `1.72`; `checks/mdl.mjs` `1.9`; Phase D config audit | PASS |
| MDL records | Main workplan `1.25`; audit workplan `0.10`; issue log `1.45`; test log `1.50`; update log `1.64` | PASS — each source has a current revision row |
| Knowledge base | Version `1.0.13`; project date `2026-12-04` | PASS |

The audit workplan document control still calls Phase 11.42 "reserved". G-02 records this stale wording.

## 3. Issue status recount

Source: `MDL/log/issue_log.md` §3 status summary. The recount script reads the numeric count cell directly.

| Status | Count |
|---|---:|
| `OPEN` | 0 |
| `IN_PROGRESS` | 0 |
| `DEFERRED` | 0 |
| `DEFERRED_STUDY` | 0 |
| `DEFERRED_REVIEW` | 0 |
| `WONT_IMPLEMENT` | 0 |
| `OPEN_PARTIAL` | 0 |
| `APPROVED` | 0 |
| `RESOLVED` | 170 |
| `ALIGNED` | 1 |
| **Sum** | **171** |
| **Declared total** | **171** |

| Cross-check | Result |
|---|---|
| Summary sum equals declared total | PASS |
| Knowledge `total_issues_resolved` equals `RESOLVED` count | PASS — 170 |
| I-119, I-120 and I-172 are `RESOLVED` in knowledge | PASS |
| Detail sections found | 52 |
| Full-register rows found | 133 |
| Unique `I-nn` strings found | 178 — includes cross-project and historical references, not the issue total |

G-01 records the stale row-count note in the issue log.

## 4. Reference validation

| Check | Result |
|---|---|
| `U` references in the main workplan | 23 unique IDs; all present in `update_log.md` |
| `TL` references in the main workplan | 25 unique IDs; all present in `test_log.md` |
| Finding IDs A-01 to F-02 | All present in the main workplan |
| Phase A–F evidence paths | All six report files exist |
| I-119, I-120 and I-172 task/test evidence | `U064`, `TL052`, T11.43 tasks present |

No broken reference was found.

## 5. Knowledge-base alignment

| Claim | Result |
|---|---|
| Version `1.0.13` | PASS |
| Dashboard metadata `1.9` | PASS |
| Common `1.5.5`, tokens `1.4.1`, welcome `1.4.6` | PASS |
| Delivered size `457,517 bytes` | PASS |
| Resolved count `170` | PASS |
| I-119, I-120 and I-172 statuses | PASS — all `RESOLVED` |

The knowledge base does not claim a build hash, spec revision or harness revision. G-05 and G-07 record the record-placement and total-count defects.

## 6. Findings

### 6.1 Record placement check

This section checks where each record type is stored. The authority is `AGENTS.md` §2, §26 and §27.

| Record type | Approved home | Result |
|---|---|---|
| Issue record | `MDL/log/issue_log.md` | PASS — G-05 closed by I-183 |
| Development step | Main workplan and approved fix workplans | PASS — G-06 closed by I-183 |
| Update entry | `MDL/log/update_log.md` | PASS |
| Test entry | `MDL/log/test_log.md` | PASS |
| Machine-readable plan | `MDL/knowledge.json` | PASS — G-05 and G-07 closed by I-183 |
| Governance statement | `AGENTS.md` | PASS — G-04 closed by I-183 |

No issue record was created before findings approval. No product file changed. The audit workplan records the status of all 18 procedure steps.

### 6.2 Finding register

| ID | Finding | Evidence | Status |
|---|---|---|---|
| G-01 | Issue log `Row count` says `134 register rows plus 42 per-issue sections above`. The current file has 133 register rows and 52 detail sections. | `MDL/log/issue_log.md` line 944; `record-audit.log` | `ALIGNED` — I-183, 2026-12-09 |
| G-02 | Audit workplan document control says `Phase 11.42, reserved for this audit`. Phase 11.42 is active and in progress. | `MDL/workplan/MDL-Project-Audit-Workplan.md` line 21 | `ALIGNED` — I-183, 2026-12-09 |
| G-03 | Main workplan §11.42 heading says `Project audit proposal`. The audit has completed phases A–G. | `MDL/MDL-Dashboard-Workplan.md` line 1772 | `ALIGNED` — I-183, 2026-12-09 |
| G-04 | `AGENTS.md` §27 says that no `*_log.md` files exist. The folder `MDL/log/` has three logs. | `AGENTS.md` line 1087; `MDL/log/` | `ALIGNED` — I-183, 2026-12-09 |
| G-05 | `MDL/knowledge.json` `known_issues` copies full issue records for I-119, I-120, I-172 and C-03 outside the issue log. C-03 belongs in `common/log/issue_log.md`. | `MDL/knowledge.json` lines 202–230; `AGENTS.md` §2 and §26.12 | `ALIGNED` — I-183, 2026-12-09 |
| G-06 | Three fix workplans keep `OPEN` states for issues that are closed in the issue log. I-119, I-120 and I-172 stay `OPEN` in the fix workplan dependencies. I-136 stays `OPEN` in its scope row. I-95 and I-96 stay `OPEN` or `OPEN_PARTIAL` in the L3 grid workplan. | `MDL/workplan/MDL-I119-I120-I172-Fix-Workplan.md` lines 21 and 91–93; `MDL/workplan/MDL-I136-Issue-Progress-Workplan.md` lines 15 and 35; `MDL/workplan/MDL-I95-I96-L3-Grid-Workplan.md` lines 7, 30 and 48–49 | `ALIGNED` — I-183, 2026-12-09 |
| G-07 | Knowledge totals show one deferred issue. The issue log shows zero deferred issues and one aligned issue. The deferred value comes from common C-03 in `known_issues`, so the count mixes two scopes. | `MDL/knowledge.json` lines 232–233; `MDL/log/issue_log.md` lines 1009, 1011 and 1016–1017 | `ALIGNED` — I-183, 2026-12-09 |

## 7. Success criteria

| Criterion | Result |
|---|---|
| Every shared value agrees across its sources | PASS |
| Issue status totals match the rows | PASS |
| Every resolved issue has task and test evidence | PASS |
| No stale shell, version or status text remains | PASS — G-01, G-02, G-03 and G-06 closed by I-183 |
| Every record type has one approved home | PASS — G-04, G-05 and G-07 closed by I-183 |

Phase G is open again with seven documentation findings. Phase H may start after approval.

## 8. Evidence files

- `MDL/workplan/reports/MDL-Audit-2026-12-04/version-audit.mjs`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/version-audit.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/record-audit.mjs`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/record-audit.log`
- `MDL/workplan/reports/MDL-Audit-2026-12-04/07-documentation-audit.md`

## 9. Commands used

```text
node MDL/workplan/reports/MDL-Audit-2026-12-04/version-audit.mjs
node MDL/workplan/reports/MDL-Audit-2026-12-04/record-audit.mjs
```

## Appendix A — rollback

No product file changed in Phase G. No rollback is needed for the product. To remove the evidence, delete the two probes, their logs and this report.
