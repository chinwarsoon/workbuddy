# MDL E-01 re-audit — six-theme spec wording

| Item | Value |
|---|---|
| Finding | E-01 |
| Phase | E — UI-spec conformance matrix |
| Date | 2026-12-09 |
| Result | **ALIGNED** |
| Shared record | common `C-16`, `RESOLVED` |
| Shared work item | `WP-THEME-001` W7, `DONE` |
| Shared update | `U029` |
| Root spec revision | 1.126 |
| Extract provenance | 1.126 |

## 1. Finding before the fix

Assertion 1 said "supports all five themes". Six active clauses also used a stale theme count. The delivered MDL dashboard and the current shared design used six themes. The audit recorded the conflict as E-01, `OPEN`, Low, spec wording drift.

## 2. Change made

1. Root `Dashboard-UI-Design-Spec.md` moved to revision 1.126.
2. Section 6 now lists the six theme names once: `light`, `dark`, `sky`, `ocean`, `presentation` and `contrast`.
3. Six active clauses in the root spec now say six themes.
4. Assertion 1 now says "supports all six themes listed in §6".
5. The layout-only extract at `harness-layout/spec/Dashboard-UI-Design-Spec.md` uses provenance 1.126. The same active clauses now say six themes there.
6. Revision-history rows are unchanged. They are historical records.
7. `common/log/issue_log.md` records `C-16` as `RESOLVED`. `common/log/update_log.md` records `U029`. `common/workplan/Theme-Rework-Workplan.md` records W7 as `DONE`.

## 3. Evidence checked

- Root spec revision table contains 1.126.
- Root spec §6 contains the six theme names.
- Root spec assertion 1 contains "all six themes listed in §6".
- The extract contains "Derived from revision 1.126".
- The extract assertion 1 contains "all six themes listed in §6".
- A text search for `five themes` finds only revision-history rows in the root spec and the new revision row that describes the fix. The extract has no `five themes` text.
- `harness-layout/checks/mdl.mjs` keeps `themes: {}`. The harness default list contains six themes.
- `MDL/src/render.mjs` keeps the six theme keys and the six theme options in Settings.
- No product code changed. No HTML rebuild ran.

## 4. Finding status

E-01 is **ALIGNED**. The shared spec now states six themes in §6 and in all active clauses. The MDL product already followed six themes. No product defect was found.

## 5. Effect on the audit

The final audit verdict moves from `PASS WITH ADVISORY` to `PASS`. A-01 and E-01 are both `ALIGNED`. No audit finding remains open.
