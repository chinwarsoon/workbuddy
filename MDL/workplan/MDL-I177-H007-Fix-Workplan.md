# MDL — I-177 and harness I007 fix workplan

| Field | Value |
|---|---|
| Document ID | WP-MDL-I177-H007-001 |
| Revision | 0.1 |
| Date | 2026-12-06 |
| Author | CodeBuddy (AI) |
| Status | COMPLETE — verified by re-audit on 2026-12-06 |
| Object | D-01 static shell-zone mismatch |
| Audit finding | D-01 |
| MDL issue | I-177 in `MDL/log/issue_log.md` |
| Harness issue | I007 in `harness-layout/log/issue_log.md` |
| Related main phase | §11.44 |
| Task ID scheme | `T11.44.<sequence>` |
| Spec authority | `Dashboard-UI-Design-Spec.md` revision 1.124 |

## 1. Scope

Fix the static shell-zone mismatch in two places.

- Put three static shell declarations in the built HTML.
- Change Tier 1 so it accepts static attributes or runtime shell assignments.

The dashboard behavior must not change.

## 2. Tasks

| Task | Status | Evidence | Description |
|---|---|---|---|
| T11.44.1 | DONE | Issue logs | Create MDL issue I-177 and harness issue I007. |
| T11.44.2 | DONE | `build.mjs` | Add hidden shell declarations for `statusbar`, `filter-area` and `body`. |
| T11.44.3 | DONE | `harness.mjs` | Change Tier 1 shell checks. Raise harness revision to 1.73. |
| T11.44.4 | DONE | Harness logs | Rebuild, run Tier 1, then run three full harness runs. |
| T11.44.5 | DONE | Logs | Add update entries and test entry `TL053`. |
| T11.44.6 | DONE | Re-audit report | Record re-audit results and align issue states. |

## 3. Evidenced change

### 3.1 Product change

File: `MDL/build.mjs`.

Inside `#app`, add three hidden elements with these attributes:

- `data-shell="statusbar"`
- `data-shell="filter-area"`
- `data-shell="body"`

The boot step clears `#app` before it builds the live shell. The hidden declarations therefore stay out of the rendered page. Only one live node exists for each zone.

### 3.2 Harness change

File: `harness-layout/harness.mjs`.

Change both Tier 1 shell checks. A zone passes when the file has either a static `data-shell` attribute or a runtime `dataset.shell` assignment. Raise the harness revision to 1.73.

## 4. Acceptance

- Tier 1 shell checks pass.
- Three full harness runs are stable.
- Expected counts are 435 passed, 0 failed, 2 advisory and 41 skipped.
- Browser shell checks still pass.
- No new harness failure appears.
- The new delivered HTML hash is recorded.

## 5. Evidence plan

- Tier 1 log.
- Three full-run logs.
- MDL update entry U065.
- Harness update entry.
- MDL test entry TL053.
- Re-audit report under `MDL/workplan/reports/MDL-I177-H007-2026-12-06/`.

## 6. Rollback

Restore `MDL/build.mjs` and `harness-layout/harness.mjs`. Rebuild the HTML. Remove the new issue rows, update entries, test entry and workplan. Restore both workplans to revision `1.28` and `0.14`.
