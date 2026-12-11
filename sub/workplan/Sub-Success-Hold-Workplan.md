# SUB Success Hold Alignment Workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-10 | CodeBuddy (AI) | Completed I164. Config, harness, regression test, standalone rebuild, and records are done. |
| 0.1 | 2026-12-10 | CodeBuddy (AI) | Initial approved plan for I164. |

## 1. Title and description

Align the SUB welcome success hold with PPP and the UI spec default values.

**Document ID:** WP-SUB-SUCCESS-HOLD-001  
**Status:** DONE — delivered 2026-12-10  
**Issue:** I164  
**Owner phase:** Welcome follow-up  
**Approval:** Owner instruction "update should follow ppp dashboard which is per ui spec".

## 2. Object

- `sub/config/ui_help.json`
- `harness-layout/checks/sub.mjs`
- `sub/test/welcome_theme_font.test.mjs`
- `sub/TWRP C3B2 - Document Submittal Dashboard.html`

## 3. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| I164 | SUB opens at once after checks. PPP uses the UI spec default hold and Open now control. | UI behavior | DONE | Welcome follow-up |

### In scope

- Set `successHoldMs` to `1500`.
- Keep `doneDwellMs` at `0`.
- Align the harness welcome config.
- Add regression assertions for both values in source and delivered HTML.
- Rebuild the standalone HTML.
- Update the issue log, logs, workplan, test report, and knowledge record.

### Out of scope

- Shared `CommonWelcome` changes.
- MDL or PPP changes.
- UI spec changes.
- Workbook or pipeline changes.

## 4. Dependencies with other tasks

| Dependency | State | Use |
|---|---|---|
| UI spec rev 1.112 / 1.113 | Current | Defines the hold range and defaults |
| PPP `config/ui_help.json` | Current | Reference values `1500 / 0` |
| `CommonWelcome` 1.5.0 | Current | Renders countdown and `Open now` when hold is greater than zero |
| SUB standalone build | Current | Inlines the config |

## 5. Evaluation and alignment with existing architecture

The spec default is `successHoldMs: 1500` and `doneDwellMs: 0`. PPP uses these values. The shared module renders the `Open now` button when the hold is greater than zero. No shared code change is needed.

## 6. Implementation phases

### Phase 1 — Record and configure

Deliverables:

- Issue I164.
- This workplan.
- Updated SUB config and harness config.

Success criteria:

- SUB and harness values match PPP.

### Phase 2 — Verify and rebuild

Deliverables:

- One regression test for hold values in config and delivered HTML.
- Rebuilt standalone HTML.
- Targeted and full test runs.

Risks and mitigation:

- Harness still expects an immediate open. Mitigation: update `harness-layout/checks/sub.mjs`.
- Delivered HTML keeps the old config. Mitigation: rebuild and verify the inlined value.

Success criteria:

- Targeted suite passes.
- No new full-suite failure appears.

### Phase 3 — Close records

Deliverables:

- Phase test report.
- Updated logs and knowledge record.

Success criteria:

- All records name I164 and TEST-062.

## 7. Index of content

- Issue log: `sub/log/issue_log.md`
- Update log: `sub/log/update_log.md`
- Test log: `sub/log/test_log.md`
- Test report: `sub/workplan/reports/I164-Success-Hold.md`
- Knowledge: `sub/knowledge.json`

## 8. References

- `sub/config/ui_help.json`
- `harness-layout/checks/sub.mjs`
- `PPP/config/ui_help.json`
- `Dashboard-UI-Design-Spec.md` §3.7.2 and §3.7.7
