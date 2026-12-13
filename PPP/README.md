# PPP — Procurement Package Plan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.2 | 2026-12-13 | Codex | Run the layout and pipeline harnesses from the repository root, then return to `PPP/`. |
| 1.1 | 2026-12-13 | Codex | Corrected the test directory sequence so every command starts from `PPP/`. |
| 1.0 | 2026-12-13 | Codex | Added the recipient handover instructions for launch, workbook selection, build, tests, folders and records. |

**Document ID** PPP-README-001. **Status** Active. [Developer workplan](PPP-Dashboard-Workplan.md) · [Release workplan](workplan/PPP-Release-and-EPC-Assurance-Workplan.md) · [Issue log](log/issue_log.md)

## Open the dashboard

No server is required. Open `Procurement-Dashboard.html` directly from this folder in a current browser. The delivered page runs from `file://` and makes no network request.

On the Welcome page, select `TWRP C3B2 - Procurement Package Plan.xlsx` from this folder, or drag it onto the file area. The supplied workbook loads 129 packages.

## Build

The delivered HTML is already built. Build only after changing `src/`, `config/` or the shared modules.

Requirements: Node.js 20 or later and npm. The build itself has no npm dependency.

From this folder:

```bash
node build.mjs
```

The command reads the source modules, common set and current HTML shell and overwrites `Procurement-Dashboard.html`. It prints the byte count, bundle lines and common-set version. Compare the result with the delivery hash in the current release record before publishing.

## Tests

All test commands start in this folder (`PPP/`). If you are at the repository root, run `cd PPP` first.

Install the locked layout dependency once:

```bash
cd ../harness-layout
npm ci
npx playwright install chromium
cd ../PPP
```

Run the five PPP suites from this folder:

```bash
node test/test_units.mjs
node test/test_pipeline.mjs
node test/test_edges.mjs
node test/test_build.mjs
node test/test_panels.mjs
```

Run the pipeline and layout harnesses from the repository root:

```bash
cd ..
node harness-pipeline/harness.mjs --subproject ppp
node harness-layout/harness.mjs --dashboard ppp
node harness-layout/harness.mjs --dashboard ppp --tier 1
cd PPP
```

Repeat the full layout command three times. Run each tier from 1 through 8. The current candidate passes 37 unit, 71 pipeline, 31 edge, 129 standalone and 116 panel checks. The pipeline harness passes 18 checks. Each full layout run passes 461 checks with zero failures and 71 skips.

## Folders

The ten standard directories are `archive/`, `config/`, `data/`, `engine/`, `log/`, `docs/`, `output/`, `test/`, `ui/` and `workplan/`. The five empty directories use tracked `.gitkeep` markers. See [folders and evidence retention](docs/folder-and-evidence-retention.md) for the purpose and retention decision of each path.

## Records

- [Issue log](log/issue_log.md)
- [Test log](log/test_log.md)
- [Update log](log/update_log.md)
- [Release and EPC assurance workplan](workplan/PPP-Release-and-EPC-Assurance-Workplan.md)
- [Project audit workplan](workplan/PPP-Project-Audit-Workplan.md)
- [Developer workplan](PPP-Dashboard-Workplan.md)
- [PPP knowledge](knowledge.json)

## Handover check

A recipient needs the checkout and this README. No `node_modules`, browser profile, local server or generated test output is required to open the delivered dashboard. The recipient can rebuild with Node and run the checks after the one-time `npm ci` and Chromium install.

The delivered HTML SHA-256 is `bd9c89ee723164c5a54bbed41cc41e268f66104cc555392534d5ae00273bb819`. The T6.13 recipient check used commit `02d610f`. The release commit must include this README and the T6.13 records.
