# Sub Typography Phase Report

- **Date:** 2026-12-05
- **Issue:** I158
- **Workplan:** Sub workplan rev 3.41, tasks FONT-S01–FONT-S04
- **UI spec:** Dashboard UI Design Spec §6 and §8.2 assertion 55
- **Status:** Complete

## Scope and changes

Sub CSS and inline SVG use the shared `--font-ui` stack. Thirteen spec roles govern display,
titles, headings, body text, controls, captions, chips, ticks, and metadata. Scaled roles use the
shared role sizes; chart tick size stays fixed. SVG chart labels use the shared text token so their
contrast remains readable in dark themes. The welcome module follows the same type system. A
font-scale Settings control is not required for Sub.

## Verification

- Sub UI regression tests: 3 passed, 0 failed.
- Common token tests: 179 passed, 0 failed.
- Chromium Tier 1: shared font, thirteen roles, fixed tick size, and SVG font checks pass.
- Chromium Tier 8: computed text contrast passes in all six themes.
- `node --check` passes for Sub JavaScript and build modules.

## Limits

The full harness has unrelated failures in existing table, chart-layout, and crosshair checks. See
TEST-058. Four existing data-dependent render tests also fail; they are outside this phase.

## Records

See `sub/workplan/Sub-Dashboard-Workplan.md`, `sub/log/issue_log.md` I158,
`sub/log/update_log.md` U070, and `sub/log/test_log.md` TEST-058.
