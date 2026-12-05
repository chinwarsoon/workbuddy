# Sub Welcome Page Phase Report

- **Date:** 2026-12-05
- **Issue:** I154, I155
- **Workplan:** Sub workplan rev 3.41, tasks WEL-S01–WEL-S11
- **UI spec:** Dashboard UI Design Spec §3.7
- **Status:** Complete

## Scope and changes

Sub now uses the build-time `CommonWelcome` module. `ui_help.json` configures the two required
workbooks, Code-sheet identity, confirm flow, Help content, checks, three visible load phases, theme
picker, and success hold. The page uses the shared welcome tokens and font roles. The test hook uses
the same workbook inspection and acceptance path as file selection. The standalone build embeds the
module and logo data and has no runtime `common/` reference.

## Verification

- Sub UI regression tests: 3 passed, 0 failed.
- Common welcome tests: 79 passed, 0 failed.
- Chromium Tier 7: welcome assertions pass, including file slots, geometry, load phases, success
  hold, theme picker, theme font, and content-based test-hook classification.
- Standalone build and JavaScript syntax checks pass.

## Limits

The full harness has unrelated failures in existing table, chart-layout, and crosshair checks. See
TEST-058. Four existing data-dependent render tests also fail; they are outside this phase.

## Records

See `sub/workplan/Sub-Dashboard-Workplan.md`, `sub/log/issue_log.md` I154/I155,
`sub/log/update_log.md` U070, and `sub/log/test_log.md` TEST-058.
