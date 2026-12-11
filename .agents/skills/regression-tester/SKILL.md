---
name: regression-tester
description: Select and run Workbuddy project checks and report their coverage and baseline differences.
---

# regression tester

Use the Phase 1 inventory to select the project and deliverable. Run node harness-pipeline/run.mjs at the root for the cross-project pipeline baseline. Check the process exit and per-project results before citing test_output/tier1.json under harness-pipeline. ActionTracker and English fixture checks leave application behavior manual. Select project suites for behavior the generic harness does not cover. Record commands, exit codes, failures, manual items, skips, and comparison with the previous baseline.

Revision 1.0 | 2026-12-10 | Codex | Phase 2 pilot.
