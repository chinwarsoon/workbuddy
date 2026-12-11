# I163 Welcome Reload Fix — Test Report

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-11 | CodeBuddy (AI) | Closeout note: agent-browser was absent during TEST-061 and installed later as global CLI 0.27.0. See TEST-063. |
| 0.1 | 2026-12-10 | CodeBuddy (AI) | Initial report for I163. |

**Document ID:** TR-SUB-I163-001  
**Status:** PASS  
**Related workplan:** `sub/workplan/Sub-Welcome-Reload-Fix-Workplan.md`  
**Related issue:** `sub/log/issue_log.md` I163  
**Related update:** `sub/log/update_log.md` U073  
**Related test record:** `sub/log/test_log.md` TEST-061

## 1. Objective

Verify that the SUB menu-bar `Load Workbook` action reopens a fresh welcome page after a completed load.

## 2. Scope

- `sub/engine/dashboard.js`
- `sub/test/welcome_theme_font.test.mjs`
- `sub/TWRP C3B2 - Document Submittal Dashboard.html`
- Workplan and project records

Out of scope: shared `CommonWelcome`, MDL, PPP, pipeline logic, workbooks, and UI specification.

## 3. Method

- Syntax check with `node --check`.
- Static regression assertions in the existing welcome test file.
- Standalone rebuild with `sub/build/standalone.mjs`.
- Targeted test run with `node --test`.
- Full suite with `npm --prefix sub test`.

Environment: Node.js available in the workspace shell. At TEST-061 time, no real browser replay ran because `agent-browser` was not installed. The CLI was installed later on 2026-12-11. See TEST-063.

## 4. Cases

| Case | Result | Evidence |
|---|---|---|
| Syntax check passes for source and test | PASS | `node --check` exited 0 |
| Reopen helper exists and destroys old controller | PASS | New I163 test |
| Fresh controller uses shared handlers | PASS | New I163 test |
| Test hooks rebind after reopen | PASS | New I163 test |
| Menu action calls `reopenWelcome()` | PASS | New I163 test |
| Old `readAndBuild()` branch is gone | PASS | New I163 test |
| Delivered HTML carries the reopen path | PASS | New I163 test |
| Standalone build is deterministic | PASS | Two builds produced the same hash |
| Pipeline suite | PASS | 24 tests, 24 pass, 0 fail |
| Render suite | PARTIAL baseline | 74 tests, 70 pass, 4 pre-existing data-dependent failures |
| Welcome suite | PASS | 4 tests, 4 pass, 0 fail |

## 5. Build evidence

- File: `sub/TWRP C3B2 - Document Submittal Dashboard.html`
- Size: 533,399 bytes
- SHA256: `49CB1096202B653E3FC546DA4286C5B9959A10B0228FCD824A54C19F03E114D1`
- Two consecutive builds produced the same size and hash.

## 6. Success criteria

- [x] Fresh welcome controller is rendered.
- [x] Old controller is destroyed.
- [x] Test hooks follow the new controller.
- [x] File state is cleared.
- [x] Dashboard shell hides through `body.loaded` removal.
- [x] Regression test passes.
- [x] No new full-suite failure appears.

## 7. Files changed

- `sub/engine/dashboard.js`
- `sub/test/welcome_theme_font.test.mjs`
- `sub/TWRP C3B2 - Document Submittal Dashboard.html`
- `sub/log/issue_log.md`
- `sub/log/update_log.md`
- `sub/log/test_log.md`
- `sub/workplan/Sub-Dashboard-Workplan.md`
- `sub/workplan/Sub-Welcome-Reload-Fix-Workplan.md`
- `sub/workplan/reports/I163-Welcome-Reload-Fix.md`
- `sub/knowledge.json`

## 8. Recommendation

Source, build, and Node test evidence remains the recorded evidence for I163. Playwright Chromium and the `agent-browser` CLI are now available. A new physical browser replay is not part of this closeout record.
