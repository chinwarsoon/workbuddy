# MDL I-185 re-audit — knowledge schema alignment

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-17 | CodeBuddy (AI) | Verified the six schema corrections and aligned the records. Verdict PASS. |

**Document ID** MDL-I185-REAUDIT-001 · **Status** COMPLETE · **Decision owner** MDL project owner

## 1. Objective

Verify that `MDL/knowledge.json` conforms to `config/schemas/knowledge_base_schema.json`. Preserve issue links and counts. Align the issue, update, test, knowledge and workplan records.

## 2. Baseline

TL062 recorded six schema errors at Git base `0609c11`:

- Four `known_issues` entries used the unsupported `record` field.
- Revision `1.0.5` had no author.
- `total_issues_aligned` was an unsupported top-level field.

## 3. Correction

| Error | Correction |
|---|---|
| I-119 `record` | Replaced with `details` and the source-log pointer. |
| I-120 `record` | Replaced with `details` and the source-log pointer. |
| I-172 `record` | Replaced with `details` and the source-log pointer. |
| C-03 `record` | Replaced with `details` and the source-log pointer. |
| Revision 1.0.5 author | Set to `CodeBuddy (AI)`. The 2026-11-28 theme work is recorded under this author in the MDL update history. |
| `total_issues_aligned` | Removed from `knowledge.json`. The aligned count stays in `MDL/log/issue_log.md` §3. |

## 4. Verification

| Check | Result |
|---|---|
| Focused Draft-07 validator, before fix | 6 errors, exit 1. |
| Focused Draft-07 validator, after fix | 0 errors, exit 0. |
| JSON parse | PASS. |
| Known-issue pointers | I-185, I-184, I-119, I-120, I-172 and C-03 resolve to source logs. |
| Product files | No product source, test, build or delivered HTML file changed. |

The validator is `schema-audit.mjs` in this folder. It supports the keywords used by the shared schema: `$ref`, `allOf`, `oneOf`, `anyOf`, `type`, `required`, `properties`, `additionalProperties`, `items`, `enum`, `minLength`, `minimum`, `minItems`, `pattern` and `format`. Python `jsonschema` is not installed in this environment.

## 5. Record alignment

- `MDL/knowledge.json` is rev 1.0.18. I-185 is `ALIGNED`.
- `MDL/log/issue_log.md` is rev 1.64. Status summary is OPEN 0, RESOLVED 171, ALIGNED 9, total 180.
- `MDL/log/update_log.md` carries U081.
- `MDL/log/test_log.md` is rev 1.62 and carries TL064.
- `MDL/MDL-Dashboard-Workplan.md` is rev 1.43 and carries §11.52.
- `MDL/workplan/MDL-Software-Engineering-Audit-Workplan.md` is rev 1.1. MDL-SE-31 is COMPLETE.

## 6. Files changed

| File | Change |
|---|---|
| `MDL/knowledge.json` | Six schema corrections and revision 1.0.18. |
| `MDL/log/issue_log.md` | Revision 1.64, I-185 status and totals. |
| `MDL/log/update_log.md` | U081. |
| `MDL/log/test_log.md` | Revision 1.62 and TL064. |
| `MDL/MDL-Dashboard-Workplan.md` | Revision 1.43 and §11.52. |
| `MDL/workplan/MDL-Software-Engineering-Audit-Workplan.md` | Revision 1.1 and MDL-SE-31 status. |
| This folder | Validator and re-audit report. |

## 7. Rollback

Restore `knowledge.json` rev 1.0.17. Remove U081, TL064, §11.52, revision 1.1 in the software plan, this report and the validator. Restore the issue-log status and totals. No rebuild is needed.

## 8. Verdict

**PASS.** I-185 is aligned. All six schema errors are corrected. No new error was introduced. No product file changed.
