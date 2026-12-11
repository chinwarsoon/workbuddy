# SUB Welcome Reload Fix Workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-10 | CodeBuddy (AI) | Completed I163. Reopen path, regression test, standalone rebuild, and records are done. |
| 0.1 | 2026-12-10 | CodeBuddy (AI) | Initial approved plan for I163. |

## 1. Title and description

Fix the SUB menu-bar `Load Workbook` action so it reopens a fresh welcome page after a completed load.

**Document ID:** WP-SUB-WELCOME-RELOAD-001  
**Status:** DONE — delivered 2026-12-10  
**Issue:** I163  
**Owner phase:** Welcome follow-up  
**Approval:** Owner instruction "log the issue and fix it" after the source-level proposal.

## 2. Object

- `sub/engine/dashboard.js`
- `sub/TWRP C3B2 - Document Submittal Dashboard.html`
- `sub/test/welcome_theme_font.test.mjs`

## 3. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| I163 | `Load Workbook` after a successful load does not reopen the welcome page | UI behavior | DONE | Welcome follow-up |

### In scope

- Destroy the terminal `CommonWelcome` controller.
- Render a fresh controller with the same handlers.
- Rebind the `_loadFiles` and `_loadFile` hooks.
- Clear file state and hide the dashboard shell by removing `body.loaded`.
- Add one static regression check.
- Rebuild the standalone HTML.
- Update issue, update, test, workplan, report, and knowledge records.

### Out of scope

- UI specification changes.
- Shared `CommonWelcome` changes.
- MDL and PPP behavior changes.
- Workbook or pipeline changes.

## 4. Dependencies with other tasks

| Dependency | State | Use |
|---|---|---|
| `common/welcome/welcome.mjs` 1.5.0 | Current | `render()`, `accept()`, and `destroy()` lifecycle |
| PPP I-119 / I-120 | Resolved | Reference reopen pattern |
| MDL `boot(root)` | Current | Reference re-render pattern |
| SUB standalone build | Current | Produces the delivered HTML |

## 5. Evaluation and alignment with existing architecture

The shared module keeps a controller in `done` state after a successful load. `accept()` returns immediately unless the state is `slots`. A reload path must therefore destroy the controller and render a new one. SUB already hides the shell with `body.loaded`, so the project path only needs to remove that class. This matches the shell contract and avoids new CSS.

## 6. Implementation phases

### Phase 1 — Diagnose and record

Timeline: 2026-12-10.

Deliverables:

- Root cause evidence from source and delivered HTML.
- Issue log record I163.
- This workplan.

Success criteria:

- The terminal welcome state and hidden overlay are recorded with line evidence.

### Phase 2 — Implement reopen path

Deliverables:

- Shared `welcomeHandlers` object.
- `wireWelcomeHooks()` helper.
- `reopenWelcome()` function.
- `load-button-menu` handler calls `reopenWelcome()`.
- Delivered standalone HTML rebuilt.

Risks and mitigation:

- Stale controller listeners remain active. Mitigation: call `destroy()` before `render()`.
- Test hooks keep the old controller. Mitigation: rebind hooks after each render.
- Dashboard shell stays visible. Mitigation: remove `body.loaded`.

Success criteria:

- The menu action shows a fresh welcome card with all slots needed.
- New workbooks can load after the reload.

### Phase 3 — Verify and close

Deliverables:

- One regression test in `sub/test/welcome_theme_font.test.mjs`.
- Targeted test run.
- Relevant full test run.
- Phase test report.
- Log and knowledge alignment.

Success criteria:

- New test passes.
- No new test failure appears.
- All records name I163 and TEST-061.

## 7. Index of content

- Issue log: `sub/log/issue_log.md`
- Update log: `sub/log/update_log.md`
- Test log: `sub/log/test_log.md`
- Test report: `sub/workplan/reports/I163-Welcome-Reload-Fix.md`
- Knowledge: `sub/knowledge.json`

## 8. References

- `sub/engine/dashboard.js`
- `sub/TWRP C3B2 - Document Submittal Dashboard.html`
- `common/welcome/welcome.mjs`
- `PPP/src/render.mjs`
- `MDL/src/render.mjs`
