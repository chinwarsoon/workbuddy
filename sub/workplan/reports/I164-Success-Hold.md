# I164 Success Hold Alignment — Test Report

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-11 | CodeBuddy (AI) | Closeout note: agent-browser was absent during TEST-062 and installed later as global CLI 0.27.0. Playwright Chromium was already available through harness-layout. See TEST-063. |
| 0.1 | 2026-12-10 | CodeBuddy (AI) | Initial report for I164. |

**Document ID:** TR-SUB-I164-001  
**Status:** PASS  
**Related workplan:** `sub/workplan/Sub-Success-Hold-Workplan.md`  
**Related issue:** `I164`  
**Related update:** `U074`  
**Related test:** `TEST-062`

## 1. Objective

Verify that the SUB welcome page follows the PPP and UI spec default success hold values.

## 2. Scope

- `sub/config/ui_help.json`
- `harness-layout/checks/sub.mjs`
- `sub/test/welcome_theme_font.test.mjs`
- `sub/TWRP C3B2 - Document Submittal Dashboard.html`

The shared CommonWelcome module is unchanged. The UI spec is unchanged.

## 3. Method

- Node syntax checks on changed JavaScript test and harness files.
- JSON parse validation for `sub/config/ui_help.json` and `sub/knowledge.json`.
- Static regression test in `sub/test/welcome_theme_font.test.mjs`.
- Full SUB test suite with `npm --prefix sub test`.
- Deterministic standalone rebuild.

## 4. Results

| Check | Result |
|---|---|
| UI help config | `successHoldMs: 1500`, `doneDwellMs: 0` |
| Harness config | `successHoldMs: 1500`, `doneDwellMs: 0` |
| Delivered HTML | Inlines the same values |
| Targeted welcome suite | 5 pass, 0 fail |
| Pipeline suite | 24 pass, 0 fail |
| Render suite | 70 pass, 4 pre-existing data-dependent failures |
| Standalone size | 533,565 bytes |
| Standalone SHA256 | `58881840ABB64775C4C9D4F60BFFFD248BF6162CDC868E9085DF021BAF0C5293` |
| Deterministic rebuild | Two builds gave the same hash |

At TEST-062 time, no real-browser replay ran because `agent-browser` was not installed in the shell. The CLI was installed later on 2026-12-11. See TEST-063.

## 5. Success criteria

- SUB uses the spec default hold of 1500 ms.
- SUB uses the spec default done dwell of 0 ms.
- Harness expectation matches the delivered config.
- New regression check passes.
- No new full-suite failure appears.
- All records name I164 and TEST-062.

All criteria pass.

## 6. Files revised

- `sub/config/ui_help.json` — version 0.8.
- `harness-layout/checks/sub.mjs` — revision 1.24.
- `sub/test/welcome_theme_font.test.mjs` — revision 0.3.
- `sub/TWRP C3B2 - Document Submittal Dashboard.html` — rebuilt, Dashboard v2.55.0.
- `sub/log/issue_log.md` — revision 1.75, I164.
- `sub/log/update_log.md` — revision 1.77, U074.
- `sub/log/test_log.md` — revision 1.65, TEST-062.
- `sub/workplan/Sub-Dashboard-Workplan.md` — revision 3.45.
- `sub/workplan/Sub-Success-Hold-Workplan.md` — revision 0.2.
- `sub/knowledge.json` — version 2.55.0 at test time; closeout revision 2.56.0 on 2026-12-11.
- This report.

## 7. Recommendation

Source and Node test evidence remains the recorded evidence for I164. Playwright Chromium was already available through harness-layout. The agent-browser CLI is now also available. A new physical browser replay is not part of this closeout record.
