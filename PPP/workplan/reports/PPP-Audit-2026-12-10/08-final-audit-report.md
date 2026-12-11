# PPP Project Audit — Final report

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-11 | Codex | Issued the readiness verdict, linked findings to evidence, and proposed fix and retest scopes. |

| Document control | Value |
|---|---|
| Document ID | PPP-AUDIT-H-001 |
| Scope | TWRP C3B2 Procurement Package Plan Interactive Dashboard |
| Audit status | Phases A–H complete |
| Readiness verdict | **FAIL** |
| Approval | The owner authorized Phase H on 2026-12-11. |
| Records | TL078 and U104–U107 |

## Contents

[Readiness verdict](#readiness-verdict) · [Phase evidence](#phase-evidence) · [Product findings](#product-findings) · [Harness and record findings](#harness-and-record-findings) · [Proposed fix batches](#proposed-fix-batches) · [Remaining evidence and closure](#remaining-evidence-and-closure)

## Readiness verdict

**FAIL.** Four High findings affect standard user workflows. Two top-menu CSV actions fail. The full-workbook XLSX contains nested detail tables and extra rows. Clearing the category selection still displays all packages. Native Excel error cells can lose the warning that identifies a missing forecast value. Each defect has a saved reproduction.

The tested standalone opens offline, and the frozen common `1.5.5` build reproduces the delivered HTML. The six KPIs, all 22 chart months, and the tested look-ahead and overdue rows match independent workbook calculations. These passes establish a stable baseline for fixing the open findings. [Acceptance criteria](../../PPP-Project-Audit-Workplan.md#9-success-criteria) · [Phase B](02-build-and-offline.md) · [Phase F](06-procurement-and-browser.md)

## Phase evidence

| Phase | Result and evidence |
|---|---|
| A · Baseline | Recorded 45 file hashes, tool versions and the working tree at Git HEAD `8d1a376cd03b8910602042cd3bac169c59cccb98`. [Baseline](01-baseline.md) |
| B · Delivery | Repeatable and idempotent working build on `1.6.0`. Byte-for-byte reproduction on `1.5.5`. Offline workbook load passed. [Delivery report](02-build-and-offline.md) |
| C · Automated suites | Passed 310 PPP checks, 258 shared checks, and 18 PPP pipeline harness checks. Chromium passed after the execution sandbox launch failure was cleared. [Suite results](03-suite-results.md) |
| D · Layout | All three full runs returned 366 passed, eight failed, zero advisories and 72 skipped. The eight individual tiers reproduced the same totals. [Layout report](04-harness-results.md) · [Skip register](04-skip-register.md) |
| E · Specification | At the end of Phase E, 14 assertions passed, six failed, 28 had partial evidence and eight did not apply. Phase F provides added evidence for several rows. [Assertion matrix](05-spec-matrix.md) |
| F · Procurement and browser | Independent calculations matched the baseline. Browser and export checks reproduced additional defects. [Procurement and browser report](06-procurement-and-browser.md) · [Reconciliation](phase-f-evidence/reconciliation.json) |
| G · Documents and folders | Inventoried 236 files and verified 77 active-format issue statuses. Found stale current records, seven malformed issue rows, and five absent standard folders. [Records and folders](07-records-and-folders.md) |
| H · Final review | Rechecked the evidence chain, consolidated findings, and verified selected product and harness hashes against Phase A. H1 began at approximately 15:03 SGT. H2 verification finished at 15:05 SGT on 2026-12-11. See TL078 for the verification record. |

## Product findings

The IDs below identify audit findings and proposed issue records. Existing issue IDs are named where applicable. High marks a broken standard workflow or a material risk to result interpretation. Medium marks a confirmed problem with a narrower effect. Low marks a record or naming defect with limited direct impact.

| ID and severity | Finding, reproduction and impact | Proposed action and verification |
|---|---|---|
| H-01 · High | **Top-menu CSV actions fail.** With a valid workbook loaded, click Export → PO look-ahead CSV or Validation CSV. Chromium reports an undefined function for each click. Users can still use the table-level controls. I-119 concerns earlier menu/export work. Propose a new issue for the two current commands. [Browser errors](phase-f-evidence/browser-results.json) · [Report](06-procurement-and-browser.md#exports-and-print) | Put menu and panel actions on the same callable export path. Verify both menu downloads on the correct pages with full and filtered data. Compare filenames, BOMs, headers and rows with the panel exports. |
| H-02 · High | **XLSX scope includes hidden detail data.** Export All tables after loading the baseline. The file opens with 102 worksheets and the Overdue sheet has 194 rows for 97 visible packages. The filtered export still includes nested worksheets. This makes the workbook an unreliable record of the intended table views. Propose a new issue linked to assertions 31 and 32 and earlier I-119. [Reopened workbooks](phase-f-evidence/reconciliation.json) | Export the intended tables across the active page views from their full filtered data. Verify worksheet identities and row counts with empty, filtered and paginated states. Check the dated workbook name under assertion 32 at the same time. |
| H-03 · High | **Empty category selection shows all packages.** Clear the master category checkbox. The panel has zero checked items and the KPI remains 129. An empty selection can expose more data in views and exports than the user selected. I-57 records the deliberate older behavior. Propose a new conformance issue for assertion 17 and link I-57 as history. [Browser probe](phase-e-evidence/conformance-probe.json) | Implement the current empty-selection rule and Escape dismissal. Test checkbox state, filter summary, KPIs, tables and exports for zero, one and all categories. Include a blank category fixture. |
| H-04 · High | **Native Excel formula errors lose the warning.** Load the boundary fixture containing a cached `#N/A` in PO Forecast. The workbook loads and the expected W-FORMULA banner is absent. The reader turns typed errors into null before the pipeline counts error tokens. Forecast fallback can mask an error. Propose a new issue under the applicable pipeline clause. [Fixture and welcome result](phase-f-evidence/welcome-results.json) · [Reader](../../../src/xlsx-reader.mjs) | Preserve error provenance through the reader while retaining absent-value handling. Verify that the cached-error fixture produces a column-specific W-FORMULA warning, blank cells produce no warning, and the workbook still opens. |
| H-05 · Medium | **KPI widths and breakpoints fail assertions 16 and 28.** At 1101 px there are six columns and cards measure 136.83 px. At 1440 px the cards remain below 210 px. At 1559 px the grid still shows six columns. Propose a new issue and cite I-102 as earlier KPI layout history. [Viewport probe](phase-e-evidence/conformance-probe.json) | Apply the frozen 6/3/2 breakpoints. Verify the column count on both sides of each threshold, minimum card width, and page overflow with the sidebar open and closed. |
| H-06 · Medium | **Schedule labels and controls overlap or clip.** Open the default full PO period at 430 or 1024 px. Each adjacent X-label pair overlaps in the recorded samples. Mobile also clips controls and part of the legend. The light PNG shows crowded month labels. Propose a new chart readability issue. [Label geometry](phase-f-evidence/detail-results.json) · [Mobile Schedule](phase-f-evidence/screenshots/mobile-schedule.png) · [Light PNG](phase-f-evidence/downloads/po-light.png) | Verify clear month labels, accessible period controls, and a readable legend on screen and in PNG and Copy for full and short windows. Use the Phase F viewport and theme samples. |
| H-07 · Medium | **Welcome Help stays enabled during load.** Start loading a valid workbook and observe Help while other controls are disabled. Use existing PPP I-156, common C-17, and layout I011. [Live state](phase-d-evidence/browser-probe-settled.json) · [PPP issue log](../../../log/issue_log.md) · [Common issue log](../../../../common/log/issue_log.md) · [Layout issue log](../../../../harness-layout/log/issue_log.md) | Disable Help during the running phases according to §3.7.7. Verify all welcome buttons in the real load state and rerun the shared module and affected consumer tests. Preserve the ready-state focus behavior. |
| H-08 · Low | **The workbook filename omits the required format.** Export All tables. The name is `TWRP C3B2 - all tables.xlsx`, without the project slug or local date. Include this proposed issue in the H-02 fix batch. [Download names](phase-e-evidence/conformance-probe.json) | Verify the project title and code fallback and the local date in the workbook filename on two dates. |

## Harness and record findings

| ID and severity | Finding and proposed verification |
|---|---|
| H-09 · Medium | **Layout pin and zebra selectors give misleading failures.** Assertion 51 compares the documented `1.5.5` delivery with the working `1.6.0` manifest because the adapter lacks a pin. The I-161 zebra probe visits zero pages because it uses the wrong navigation selector. Cover the actual Overdue visible-row parity, where hidden detail rows affect the sampled fill. Verify the pin in Tier 1 and five measured tables in Tier 4. Link I-148 as token migration history. [Layout report](04-harness-results.md) |
| H-10 · Medium | **Contrast, loading, and hover coverage is incomplete.** Tier 8 measures a hidden toast and omits text targets. Live success-toast contrast passed once the theme settled, and Phase F's visible style probe passed all 24 settled pairs. Exercise real notification variants and transition states. Tier 7 excludes Help and Tier 6 runs zero PPP assertions. Expand only the applicable checks and link I011 for Help. [Assertion matrix](05-spec-matrix.md) · [Phase F](06-procurement-and-browser.md) |
| H-11 · Medium | **Active records contradict the delivered behavior.** The developer workplan and knowledge have stale routing and interaction claims. P10 and the priority sequence retain old open statuses. Update the active statements and preserve historical decisions. Verify against the five live routes, six themes, and I-156. [G-01, G-02 and G-04](07-records-and-folders.md#record-findings) |
| H-12 · Medium | **Issue record fields and traceability need repair.** Seven canonical rows omit a date field. Of 75 closed canonical rows, 37 lack an explicit U ID and 37 lack an explicit TL ID. Validate any reconstructed date or reference against history. Recount the active queue and verify the issue rows, cross-references and unchanged historical text. [G-03 and inventory](07-records-and-folders.md#record-findings) |
| H-13 · Low | **Folder and archival paths need an approved plan.** The retired note points to relocated headings. Five standard folders are absent. Legacy directories, tracked backups, and runtime output need a retention decision. Use the proposed Phase G targets and rollback checks. [Cleanup decisions](07-records-and-folders.md#cleanup-decisions) |

## Proposed fix batches

| Order | Proposed batch and owner | Required retest |
|---:|---|---|
| 1 | PPP exports and data selection. H-01, H-02, H-03 and H-08. The PPP owner approves the empty-filter decision and intended worksheet contents. | Phase B reproduction on the selected shared pin, Phase C build and panel tests, Phase E assertions 17 and 29–32, and Phase F downloaded rows and names. |
| 2 | PPP workbook error handling. H-04. The PPP owner and Procurement confirm error reporting for native Excel cells. | Workbook reader, pipeline and edge suites, pipeline harness, Phase F cached-error fixture and a blank-cell control. |
| 3 | PPP chart and KPI layout. H-05 and H-06. The PPP owner confirms the desktop and narrow viewport targets from the frozen specification. | Phase D chart and layout checks and Phase F live, PNG, Copy and print evidence at the affected widths and periods. |
| 4 | Shared welcome and layout harness. H-07, H-09 and H-10. Coordinate with the common module and layout harness owners. | Shared welcome tests, targeted Tiers 1, 4, 5, 6, 7 and 8 as applicable, plus consumer rebuilds and tests or documented retained pins. |
| 5 | Records and folders. H-11 through H-13. Approve individual Phase G cleanup targets and reference changes. | Re-run the record and link audit. For active relocations, run the full PPP suite, both harnesses, isolated build reproduction and offline load. |

## Remaining evidence and closure

The Phase E partial rows remain open where Phase F did not establish the whole clause. The remaining work includes full live trigger coverage for validation rules, complete accessibility and theme-state coverage, native clipboard integration, full print text legibility, and knowledge schema validation. The missing schema validator is recorded in Phase G. The six proven Phase E failures and the confirmed Phase F defects remain visible in the audit record. [Specification matrix](05-spec-matrix.md) · [Phase F limits](06-procurement-and-browser.md#acceptance-and-follow-up) · [Phase G record review](07-records-and-folders.md#record-findings)

- [x] Link each named finding to reproducible evidence and an action or an existing issue.
- [x] Link each fix batch to the checks needed for a new readiness verdict.
- [x] Record the verdict and update the audit workplan and project records.

The audit is complete. Fix and cleanup batches await owner approval. [Audit workplan](../../PPP-Project-Audit-Workplan.md)
