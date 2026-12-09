# I-183 re-audit — G-01 / G-07

| Item | Value |
|---|---|
| Date | 2026-12-09 |
| Findings | G-01, G-02, G-03, G-04, G-05, G-06, G-07 |
| Issue | MDL I-183 |
| Status | PASS — re-audit complete |

## 1. Fixes

- G-01: issue-log `Row count` now matches `record-audit.mjs` output.
- G-02: audit workplan phase wording says the audit is complete.
- G-03: main workplan §11.42 heading says Project audit — complete.
- G-04: `AGENTS.md` §27 states that log files exist. AGENTS revision 1.32.
- G-05: `knowledge.json` `known_issues` keeps only `id`, `title`, `status` and a `record` pointer. C-03 points to `common/log/issue_log.md`.
- G-06: three fix workplans show the closed states recorded in the issue log.
- G-07: knowledge totals use the MDL issue-log scope. Version 1.0.14 records 170 RESOLVED, 8 ALIGNED and 0 DEFERRED.

No product source or generated HTML changed. The delivered HTML hash stays
`E2F447D35CA3888F626C7277D4ACA8FC0022AEDFBD320F8443127444A0DA392F`.

## 2. Record audit

| Check | Result |
|---|---|
| `knowledge.json` parses | PASS |
| `record-audit.mjs` total | 178 |
| `record-audit.mjs` summary sum | 178 |
| Register rows | 133 |
| Detail sections | 59 |
| `matchesResolvedCount` | true |
| `missingEvidence` | [] |
| `missingUpdates` after U071 | [] |
| `missingTests` after TL059 | [] |
| `version-audit.mjs` | knowledge 1.0.14, harness 1.76, MDL config 1.11, main workplan 1.37, audit workplan 0.24 |

## 3. Suite results

| Check | Result |
|---|---|
| Pipeline | 111 passed, 0 failed |
| Render | 253 passed, 0 failed |
| Grid | 45 passed, 0 failed |
| Shell | 136 passed, 1 failed — pre-existing I-150 assertion |
| Full MDL harness, run 1 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 2 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 3 | 466 passed, 0 failed, 2 advisory, 41 skipped |

## 4. Finding status

G-01 to G-07 change from `OPEN` to `RESOLVED`, then `ALIGNED` after the records are updated. MDL I-183 is ALIGNED. E-01 is ALIGNED after spec rev 1.126. A-01 is ALIGNED.
