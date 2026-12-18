# MDL I-187 fix workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-18 | CodeBuddy (AI) | Fix complete. I-187 is RESOLVED after the full verification pass. |
| 0.1 | 2026-12-18 | CodeBuddy (AI) | Owner-approved fix for duration labels, the at-risk window and the List End Row warning. |

**Document ID** MDL-WP-I187-001 · **Status** COMPLETE — I-187 RESOLVED · **Decision owner** MDL project owner

## 1. Object and scope

Fix MDL I-187. The Code sheet must govern the review days shown to users. The at-risk window must use the client-review duration. A blank or invalid List End Row must produce a visible warning. Keep the approved 20 / 14 day fallbacks and the 4000 row fallback. Do not change valid overdue calculations. Do not fix I-188, I-189 or I-190 in this workplan.

## 2. Owner decisions

| Decision | Value |
|---|---|
| Review days | Follow the two Code-sheet values |
| At-risk window | Use the client-review value from the Code sheet |
| List End Row | Warn on blank or invalid input. Keep 4000 as the fallback |
| Fallbacks | Keep 20 days, 14 days and 4000 rows |
| Out of scope | Holiday calendar, pop-up dismissal, archive moves |

## 3. Tasks

| Task | ID | Action | Evidence | Status |
|---|---|---|---|---|
| T1 | I-187 | Create this workplan and record the owner decision | This file, issue log rev 1.69 | DONE |
| T2 | I-187 | Add a `W-ENDROW` warning for blank or invalid List End Row in the pipeline | `src/pipeline.mjs`, `test/test_pipeline.mjs` | DONE |
| T3 | I-187 | Build KPI tooltip text from the two Code-sheet durations | `src/render.mjs`, `test/test_render.mjs` | DONE |
| T4 | I-187 | Set the at-risk window to the client-review duration | `src/render.mjs`, `test/test_render.mjs` | DONE |
| T5 | I-187 | Rebuild the HTML and run the verification suites | `MDL-Dashboard.html`, test log | DONE |
| T6 | I-187 | Resolve the issue and align knowledge, logs and workplans | Issue log, knowledge, update log | DONE |

Record actual start and finish times in SGT when work begins and ends.

## 4. Risks and controls

| Risk | Control |
|---|---|
| Tooltip text changes without tests | Add direct tooltip assertions |
| At-risk count changes for valid workbooks | Use the real workbook baseline and a 16-working-day fixture |
| Warning count changes in existing tests | Filter the new warning by tab and code |
| Stale HTML hides the fix | Rebuild from source and record the new hash |

## 5. Success criteria

- Blank or invalid List End Row emits one `W-ENDROW` warning on the Code tab.
- A valid List End Row emits no new warning.
- KPI tooltips show the Code-sheet durations, including changed values.
- The at-risk window follows the client-review duration from the Code sheet.
- Valid workbook counts stay unchanged apart from the approved at-risk window.
- Pipeline, render, grid, shell and harness checks pass with no new failure.
- Issue, knowledge, workplan and logs align.

## 6. References

- Issue: `MDL/log/issue_log.md#I-187`
- Audit report: `workplan/reports/MDL-SE-A-2026-12-18.md` §5
- Software engineering workplan: `workplan/MDL-Software-Engineering-Audit-Workplan.md` rev 1.4
- Main workplan: `MDL-Dashboard-Workplan.md`

## 7. Rollback

Restore the prior `src/pipeline.mjs`, `src/render.mjs`, tests and HTML. Rebuild from the old source. Revert the issue status, knowledge entry, logs and main workplan section. Remove this workplan.
