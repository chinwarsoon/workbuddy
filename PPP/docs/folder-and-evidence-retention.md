# PPP folders and evidence retention

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Recorded the owner-approved PPP folder and retention decisions. |

Document ID **PPP-DOC-RETENTION-001**. This record applies to I-169 and Batch 5. The owner approved the folder markers and retention of the existing paths on 2026-12-11. [Audit workplan](../workplan/PPP-Project-Audit-Workplan.md#fix-batch-5)

## Standard directories and active paths

| Folder | Purpose and current use |
|---|---|
| `archive/` | Preserved project history and workplan snapshots. |
| `config/` | Active PPP configuration. The build reads `config/ui_help.json`. |
| `data/` | Reserved for project input data. The current workbook is in the PPP root. |
| `output/` | Reserved for project outputs. The current standalone is in the PPP root. |
| `test/` | Active PPP tests and test fixtures. |
| `ui/` | Reserved for UI source under an approved migration. The active shell is in the standalone HTML. |
| `engine/` | Reserved for engine source under an approved migration. Active pipeline modules are in `src/`. |
| `log/` | Canonical issue, update, and test records. |
| `docs/` | PPP document records. This file is the first active record in this directory. |
| `workplan/` | Audit plan and reports. The developer workplan is in the PPP root. |

Build from the PPP root with `node build.mjs`. Open `Procurement-Dashboard.html` from disk and select the root workbook. The build, harness adapters, and tests use the existing entry points. [File reference](../PPP-Dashboard-Workplan.md#10-file-and-artefact-reference)

## Retained evidence

| Path | Decision and reason |
|---|---|
| `archive/`, `arch/`, and `.backup/` | Keep the existing paths and files as project history. `arch/test_parser.js` is a historical snapshot. Keep the retired audit note and use the commit-qualified links in the [developer workplan](../PPP-Dashboard-Workplan.md#historical-audit-notes). |
| `test_output/` | Keep all 99 files tracked at Batch 5, as well as named audit evidence and rollback copies. Phase B and later reports depend on these paths. Keep both named HTML snapshots with identical bytes until their record provenance supports a separate decision. |
| `workplan/reports/` | Keep dated reports, raw results, screenshots, and saved downloads used in the audit. |
| `.workbuddy/` | Keep this local tool directory and its existing ownership. |

Use a temporary directory for new short-lived test output when the test can reproduce it. Use `test_output/` when a test needs a project-local runtime path. Keep results that support an audit decision or rollback and link them from the relevant report.

A later relocation requires an approved path plan. Trace callers and links before the move. Update affected references in the same edit cycle and verify active relocations with the project tests and harnesses. [Phase G decisions](../workplan/reports/PPP-Audit-2026-12-10/07-records-and-folders.md#cleanup-decisions)
