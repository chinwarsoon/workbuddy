# MDL I-119, I-120 and I-172 Fix Workplan

## 1. Title and description

Resolve three MDL issues in one approved fix batch:

- I-119 — formula cells with an empty cached value are read as blank.
- I-120 — Submission Status and Approval Status are collapsed into one classifier.
- I-172 — PNG and matrix exports bypass the active theme.

The batch keeps the standalone build, zero runtime dependencies and existing architecture. It does not change the UI specification or the shared modules.

## 2. Document control

| Field | Value |
|---|---|
| Document ID | WP-MDL-I119-I120-I172-001 |
| Revision | 0.3 |
| Date | 2026-12-09 |
| Author | CodeBuddy (AI) |
| Status | DONE — delivered 2026-12-04 |
| Issues | I-119, I-120, I-172 |
| Related phase | MDL workplan §11.43 |
| Task ID scheme | `T11.43.<sequence>` |
| Report folder | `MDL/workplan/reports/MDL-I119-I120-I172-2026-12-04/` |

### Version history

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-04 | CodeBuddy (AI) | Delivered all three fixes. Recorded suite results, deterministic build, 93 empty W caches, and the 5,123 `#VALUE!` W-cell data caveat. |
| 0.1 | 2026-12-04 | CodeBuddy (AI) | Initial approved fix plan for I-119, I-120 and I-172. |

## 3. Object

- `MDL/src/xlsx-reader.mjs`
- `MDL/src/pipeline.mjs`
- `MDL/src/render.mjs`
- `MDL/test/test_pipeline.mjs`
- `MDL/test/test_render.mjs`
- `MDL/MDL-Dashboard.html`
- MDL workplan, issue log, update log, test log and knowledge base

## 4. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| I-119 | Detect formula cells with an empty cache and warn; keep the value unknown | Data quality | DONE | 11.43.1 |
| I-120 | Separate submission and approval classifiers; drive Pending Review from `SUR` | Business rule | DONE | 11.43.2 |
| I-172 | Resolve export colors from the active theme tokens | Export conformance | DONE | 11.43.3 |

In scope:

- Formula-cache metadata in the reader and pipeline.
- One aggregated `W-FORMULACACHE` warning.
- A distinct `submissionCategory()` classifier.
- Approval-only `approvalCategory()` semantics.
- Pending Review from `Submission Status = SUR`.
- Approval KPI and matrix behavior that may overlap with Under Review.
- Theme-aware S-curve PNG, matrix PNG and Copy export colors.
- Tests for each behavior.
- Build and log close-out.

Out of scope:

- A general Excel formula evaluator.
- Changing the workbook.
- Redesigning the KPI or chart layout.
- Adding new runtime dependencies.
- Changing the shared spec or common modules.

## 5. Index of content with links

- [1. Title and description](#1-title-and-description)
- [2. Document control](#2-document-control)
- [3. Object](#3-object)
- [4. Scope summary](#4-scope-summary)
- [5. Index of content with links](#5-index-of-content-with-links)
- [6. Dependencies and related tasks](#6-dependencies-and-related-tasks)
- [7. Evaluation and alignment with existing architecture](#7-evaluation-and-alignment-with-existing-architecture)
- [8. Implementation phases](#8-implementation-phases)
- [9. Risks and mitigation](#9-risks-and-mitigation)
- [10. Potential future issues](#10-potential-future-issues)
- [11. Success criteria](#11-success-criteria)
- [12. References](#12-references)

## 6. Dependencies and related tasks

| Dependency | State | Use |
|---|---|---|
| I-119 | RESOLVED ✅ (2026-12-04) | Formula-cache source decision |
| I-120 | RESOLVED ✅ (2026-12-04) | Business-rule split |
| I-172 | RESOLVED ✅ (2026-12-04) | Export token fix |
| `xlsx-reader.mjs` | Current | Add formula-cache metadata |
| `pipeline.mjs` | Current | Add classifiers and warning |
| `render.mjs` | Current | Consume classifiers and theme tokens |
| `jsdom` | Installed | Run render tests |
| `harness-layout` | Available | Verify no UI regression |

I-120 depends on the I-119 decision: a cached-empty `Submission Status` is **unknown**, not blank.

## 7. Evaluation and alignment with existing architecture

The reader already parses each `<c>` block and ignores `<f>`. The fix records only whether a formula exists and its cache is empty. It does not evaluate formulas.

The pipeline already has one approval classifier. The fix replaces it with two classifiers and updates existing consumers. The data model remains one record shape.

The renderer already has `tvar()` and `CHART()` helpers. The fix adds one export-theme resolver and uses it in the two export builders.

## 8. Implementation phases

### Phase 1 — I-119 formula-cache warning

Timeline: after approval.

Milestones and deliverables:

- Reader returns `formulaCacheEmpty` entries.
- Pipeline records per-record `fieldCacheEmpty`.
- One `W-FORMULACACHE` warning is added per affected field.
- The dashboard leaves the value unknown and warns.

Tasks:

| Task | Issue | Status | Tests | Work |
|---|---|---|---|---|
| T11.43.1 | I-119 | DONE | TL052 | Detect `<f>` with an empty `<v>` in `xlsx-reader.mjs`. |
| T11.43.2 | I-119 | DONE | TL052 | Aggregate cache-empty cells into `W-FORMULACACHE` in `pipeline.mjs`. |
| T11.43.3 | I-119 | DONE | TL052 | Add synthetic pipeline test and real-workbook count check. |

Success criteria:

- The 136 affected `Submission Status` cells are detected.
- The warning is visible once per field, not 136 times.
- The cells remain `undefined` in the model.

### Phase 2 — I-120 independent dimensions

Timeline: after Phase 1.

Milestones and deliverables:

- `submissionCategory()` exists.
- `approvalCategory()` is approval-only.
- Pending Review is driven by `SUR`.
- Approval counts remain independent and may overlap.

Tasks:

| Task | Issue | Status | Tests | Work |
|---|---|---|---|---|
| T11.43.4 | I-120 | DONE | TL052 | Add `submissionCategory()` and revise `approvalCategory()`. |
| T11.43.5 | I-120 | DONE | TL052 | Update KPIs, chart, matrix and detail labels. |
| T11.43.6 | I-120 | DONE | TL052 | Add synthetic `SUR + APP` and `SUR + AWC` tests. |
| T11.43.7 | I-120 | DONE (data caveat) | TL052 | Synthetic overlap tests pass; real 38 → 53 is blocked by 5,123 active `#VALUE!` W cells. |

Success criteria:

- `SUR` always counts as Under Review.
- A `SUR + APP` document counts in both dimensions.
- Approval KPIs do not depend on `Submission Status`.

### Phase 3 — I-172 theme-aware exports

Timeline: in parallel with Phase 2.

Milestones and deliverables:

- One `exportTheme()` resolver.
- No legacy header or text literals in export markup.
- PNG and matrix export tests for header colors.

Tasks:

| Task | Issue | Status | Tests | Work |
|---|---|---|---|---|
| T11.43.8 | I-172 | DONE | TL052 | Add shared export token resolver. |
| T11.43.9 | I-172 | DONE | TL052 | Replace S-curve export literals. |
| T11.43.10 | I-172 | DONE | TL052 | Replace matrix and generic canvas export literals. |
| T11.43.11 | I-172 | DONE | TL052 | Add export markup assertions; six-theme rendered-image review remains in audit §11.42. |

Success criteria:

- Export header fill equals `--thead-bg`.
- Export header text equals `--thead-fg`.
- No `#0F2D52` or hard-coded white header text remains.

### Phase 4 — Verification and close-out

Tasks:

| Task | Issue | Status | Tests | Work |
|---|---|---|---|---|
| T11.43.12 | I-119, I-120, I-172 | DONE | TL052 | Run suites, rebuild twice, run harness and token-level export checks. |
| T11.43.13 | I-119, I-120, I-172 | DONE | TL052 | Close issues and update all project records. |

### Delivery evidence

- Build: 457,517 bytes, SHA-256 `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F`, identical across two builds.
- Shell: 137 / 0.
- Pipeline: 104 / 7 pre-existing.
- Render: 225 / 237 with 12 pre-existing failures; all 10 new I-172 assertions pass.
- Grid: 44 / 45 with 1 pre-existing failure.
- Tokens: 179 / 0. Welcome: 79 / 0.
- Pipeline harness: 18 / 0 / 2 manual.
- MDL layout harness: 433 / 2 / 2 advisory / 41 skipped; the two failures are the pre-existing shell-zone baseline.
- Current workbook: 93 empty `Submission Status` caches, none in an active record; 5,123 active W cells return `#VALUE!`, so Pending Review shows 0 until the workbook is recalculated.

## 9. Risks and mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Cache warning is noisy | Banner overload | Aggregate per field |
| I-120 changes KPI totals | User confusion | Label dimensions clearly and record the 38 → 53 data-blocked outcome |
| Approval and submission overlap | Double-counting misunderstanding | State that the dimensions are independent |
| Export tests depend on jsdom CSS support | False pass or fail | Set inline custom properties and assert exact generated colors |
| Build overwrites delivered file | Loss of baseline | Back up and compare hashes |

## 10. Potential future issues

- A future formula evaluator can use `fieldCacheEmpty` as its trigger.
- A future submission-status chart may reuse `submissionCategory()`.
- A future export format can reuse `exportTheme()`.
- The workbook owner may prefer a recalculated workbook instead of warnings.

## 11. Success criteria

1. I-119: formula-cache gaps are detected and warned.
2. I-120: Pending Review is `SUR`-driven and approval is independent.
3. I-172: exported header colors follow the active theme.
4. Focused tests pass.
5. Existing failures remain at their recorded baseline.
6. Build is deterministic.
7. Logs and workplan agree with the delivered code.

## 12. References

- `MDL/log/issue_log.md` — I-119, I-120, I-172
- `MDL/src/xlsx-reader.mjs`
- `MDL/src/pipeline.mjs`
- `MDL/src/render.mjs`
- `MDL/test/test_pipeline.mjs`
- `MDL/test/test_render.mjs`
- `MDL/MDL-Dashboard-Workplan.md`
- `MDL/MDL-Dashboard.html`
- `harness-layout/checks/mdl.mjs`
