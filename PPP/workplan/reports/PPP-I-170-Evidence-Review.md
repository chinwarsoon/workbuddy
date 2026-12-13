# PPP I-170 evidence review

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.2 | 2026-12-12 | Codex | Aligned I-170 after PPP and Sub passed the final assertion 45 retest. |
| 1.1 | 2026-12-12 | Codex | Corrected clause 45 after the Welcome box height retest. I-170 is OPEN_PARTIAL again. |
| 1.0 | 2026-12-12 | Codex | Completed the clause-by-clause review and aligned I-170. |

**Document ID** PPP-I170-ER-001. **Status** Open partial. [Issue log](../../log/issue_log.md) · [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Audit workplan](../PPP-Project-Audit-Workplan.md#finding-to-issue-register)

[Scope](#scope) · [Clause outcomes](#clause-outcomes) · [Evidence](#evidence) · [Conclusion](#conclusion)

## Scope

I-170 covered 18 partial assertions left after the T6.6 reconciliation. The owner approved a clause-by-clause review on 12 December 2026. The review used the Phase E matrix, the T6.6 retests, the I-166 and I-181 retests, the full harness, and two targeted browser probes.

The review found two separate defects. Harness issue `I012` fixed assertion 56 coverage. PPP issue `I-181` fixed the 26 px pager buttons. Both defects have their own records and retests. This report does not add a new open issue.

## Clause outcomes

| ID | Clause | Outcome | Main evidence |
|---|---|---|---|
| 2 | §7.1 A3 | Aligned | I-181 retest. Both pager text buttons measure 32 px. |
| 4 | §7.1 | Aligned | Harness I012 Tier 8 covers control contrast in six themes. |
| 5 | §7.1 | Aligned | `probe-results.json`: zero nameless controls in dashboard, settings and category states. |
| 8 | §7.2.7, §7.1 B6 | Aligned | `probe-results.json`: V-05 changed 101 issue rows to one, left KPIs and rule table unchanged, and CSV returned one row. |
| 11 | §7.2.15 | Aligned | Harness split-header checks pass across the configured layout families. |
| 22 | §7.2.16 | Aligned | Harness crosshair, row-header and pinned-cell checks pass. |
| 26 | §4.1, §4.2, §7.2 | Aligned | `probe-results.json` inventories chart boards, plot zones and table borders on all routes. Harness border checks pass. |
| 33 | §4 | Aligned | `probe-results.json` shows the tool clusters right aligned in every table tool row. |
| 34 | §4 | Aligned | `probe-results.json` shows four semantic count chips with titles and zero-count support. |
| 37 | §4.2 | Aligned | I-166 retest covers label overlap and insets. `probe-results.json` records zero overlap and retained period text. |
| 40 | §4.2 | Aligned | `probe-results.json` shows one header style set on all tables. |
| 41 | §4.2, §4 | Aligned | `probe-results.json` shows CSV before image actions in every table tool row. |
| 45 | §3.7.1, §3.7.4 | Aligned | I-182 verified 228 px in all sampled PPP states. PPP and Sub passed the empty-box and load-through-hold checks in TL148–TL149. |
| 48 | §3.7.4, §3.7.5 | Aligned | Common `welcome.test.mjs` proves slot rules and ignored-file handling. Harness proves alert and live-region behaviour. The drop probe kept the accepted slot unchanged after an extra file. |
| 50 | §3.7.5, §3.7.9 | Aligned | PPP source checks `Dashboard Title`. Harness assertion 50 proves the test hook does not classify by file name. |
| 54 | §18.4, §6 | Aligned | `probe-welcome-results.json`: Ocean persisted through pick, load and reload. |
| 55 | §6, §10a, §10b, §3.1 | Aligned | `probe-results.json`: 55 numeric cells are right aligned with `tabular-nums`; tick size stays 11 px across All and 6M. Harness typography checks pass. |
| 56 | §6, §18.4 | Aligned | Harness I012 covers subtitle, status, chart text and welcome text in six themes and asserts coverage counts. |

## Evidence

The main evidence files are:

- [Probe results](../../test_output/i-170-evidence/probe-results.json) and [probe log](../../test_output/i-170-evidence/probe.log).
- [Welcome probe results](../../test_output/i-170-evidence/probe-welcome-results.json) and [log](../../test_output/i-170-evidence/probe-welcome.log).
- [I012 harness evidence](../../test_output/i-170-evidence/i012/) and [harness issue log](../../../harness-layout/log/issue_log.md).
- [I-181 retest](PPP-I-181-Pager-Height-Retest.md) and [I-166 retest](PPP-I-166-Month-Label-Retest.md).
- The final standalone suite passed 127 checks with zero failures. The final layout harness passed 459 checks with zero failures and 71 skips.

## Conclusion

I-170 is aligned. The final PPP and Sub retests passed assertion 45. T6.6 is complete. [I-182 retest](PPP-I-182-Welcome-Box-Height-Retest.md)
