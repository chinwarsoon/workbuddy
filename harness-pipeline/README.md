# harness-pipeline — Tier 1: pipeline + design conformance harness

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.3 | 2026-12-10 | Codex | Document the local Phase 4 readiness pilot and exit codes. |
| 0.2 | 2026-12-10 | Codex | Document the validated aggregate verdict and I002 regression tests. |

`harness-pipeline` is **Layer 1** of the `Dashboard-UI-Design-Spec.md §8` two-layer
check model:

| Tier | Layer | Harness | What it proves | Priority |
|------|-------|---------|----------------|----------|
| **Tier 1** | Pipeline + design | **`harness-pipeline`** | the pipeline runs per the sub-project **workplan** (consolidation, lookups, validation, isExcelError, status canon) and the pipeline sections of the UI spec | **highest** |
| **Tier 2** | UI / layout | `harness-layout` | CSS tokens, layout grid, DOM guardrails (scurveAxisMode, errBanner id, chart guardrails) | middle |
| **Tier 3** | Data quality | `PPP/test/regression-data.mjs` (V-01..V-26) | individual data-error rules fire correctly | **lowest** |

The ordering follows the refocus: *"the test should aim the pipeline and html page to
ensure it works per work plan first, test compliance with ui design spec, then test
data."* `harness-layout` already owns layout, so design-behavior assertions here that
need the DOM are marked **MANUAL** and left to that harness — we never re-invent layout.

---

## How Tier 1 is built for **all** sub-projects

One generic runner + one config file per sub-project. **Adding a sub-project = drop a
config file; the core never changes.**

```
harness-pipeline/
├─ harness.mjs            # generic runner (auto-discovers checks/*.mjs)
├─ run.mjs                # cross-subproject orchestrator (runs all + aggregates)
├─ lib/
│  ├─ pipeline-probe.mjs  # loads the REAL pipeline (+ optional render) via dynamic import
│  ├─ fixtures.mjs        # synthetic builders: pppMakeWorkbook / mdlMakeWorkbook /
│  │                      #   subMakeWorkbooks / alMakeState / elMakeStorage
│  └─ workplan-extract.mjs # parses workplan "## N.N" sections for cross-checks
├─ checks/
│  ├─ ppp.mjs             # config + assertions for PPP
│  ├─ mdl.mjs             # config + assertions for MDL
│  ├─ sub.mjs             # config + assertions for TWRP C3B2 Submittal Dashboard
│  ├─ actionlog.mjs       # config + assertions for action-log (SPA state)
│  └─ english.mjs         # config + assertions for english-learning (PWA storage)
├─ docs/                  # design standard, UI-spec review, pipeline workflow/coverage chart
│  ├─ PIPELINE-DESIGN-STANDARD.md
│  ├─ UI-SPEC-COMPLIANCE-REVIEW.md
│  └─ pipeline-workflow-coverage.html  # S0–S6 stages × real functions × Tier-1 coverage
├─ archive/               # retained history (not executable; never auto-discovered)
│  ├─ harness-pipeline-add.patch        # original apply-ready patch, superseded by direct push
│  ├─ root-duplicate-harness.mjs       # byte-identical stray root copies, moved here
│  ├─ root-duplicate-run.mjs
│  └─ root-duplicate-README.md
├─ test_output/           # machine-readable results (gitignored)
│  └─ tier1.json
└─ package.json
```

### Folder conventions

- **`docs/`** — review-only design material. `pipeline-workflow-coverage.html` is a standalone
  chart mapping spec §3.8.1 (S0–S6) to the real pipeline/render exports and to the harness
  assertions that cover each stage. Open it directly from disk; no server needed.
- **`archive/`** — retained history, not part of the runner. `harness-pipeline-add.patch` was the
  original apply-ready patch, superseded when the folder was pushed directly as commit `94709f8`.
  The three `root-duplicate-*` files are byte-identical copies that used to sit at the sandbox
  workspace root; they were archived here so **every harness-pipeline file lives under this
  folder**. Nothing in `archive/` is loaded at runtime — the runner auto-discovers only
  `checks/*.mjs` and imports only from `lib/`.

### The config object (`checks/<name>.mjs`)

Each sub-project default-exports **one config object**. The runner reads it, loads the
real pipeline source, and runs the assertions. A config has four parts:

```js
export default {
  name: 'ppp',                                  // matches the file name
  title: 'PPP Procurement Dashboard — pipeline + design (Tier 1)',
  pipelineSrc: 'PPP/src/pipeline.mjs',          // RELATIVE to repo root
  renderSrc:   'PPP/src/render.mjs',            // optional; absence → design asserts go MANUAL
  workplan:    'PPP/PPP-Dashboard-Workplan.md',
  specSections: ['§3.8','§3.8.4','§4.2','§3.5','§8'],
  fixtures: { makeWorkbook: pppMakeWorkbook },  // maps raw model input → pipeline

  assertions: [
    { id:'A1', group:'A', source:'workplan §3.8', desc:'…', run(ctx){ … } },
    // ctx.ok(name, condition, detail?)     → PASS / FAIL
    // ctx.manual(name, why)               → MANUAL (needs render / covered by harness-layout)
  ]
};
```

The `ctx` handed to every `run()` carries: `pipeline` (real exports), `render`
(`deriveView` when present, else `null`), `root`, `workplanPath`, `specSections`,
`wpSections`, `makeWorkbook` (fixture adapter), and `ok()` / `manual()`.

### The three-state result protocol

| Mark | Meaning |
|------|---------|
| **PASS** | assertion condition held |
| **FAIL** | condition failed → exit code 1 (blocks the change) |
| **MANUAL** | needs a browser/render layer, or is already owned by `harness-layout`. Never fake-green. |

`needs:'render'` assertions auto-become MANUAL when `renderSrc` is absent, and
`needs:'pipeline'` become MANUAL when the pipeline can't load.

---

## Adding a sub-project (heterogeneous adapters)

Tier 1 is adapter-driven. Each sub-project supplies **two things**:
1. `pipelineSrc` — its real pipeline module (expo `buildModel`/`validate`/`isExcelError`…).
2. `fixtures.makeWorkbook` — a builder that converts **raw intent** (packages, docs,
   state) into the **exact input shape that pipeline expects**.

The assertion logic in the runner is identical; only the adapter differs.

| Sub-project | Pipeline input shape | Fixture adapter | Design-aspects owner | Status |
|-------------|----------------------|-----------------|----------------------|--------|
| **PPP** | `{ PPP, Code }` 2-D grid | `pppMakeWorkbook(pkgs, opts)` | `harness-layout --dashboard ppp` | ✅ RUN |
| **MDL** | `{ sheets:{name:{rows,maxRow}} }` | `mdlMakeWorkbook(opts)` | `harness-layout --dashboard mdl` | ✅ RUN |
| **sub** (TWRP C3B2) | two workbooks `{ mdl, log }` + external `contract` (join) | `subMakeWorkbooks(opts)` | `harness-layout --dashboard sub` | ✅ RUN |
| **action-log** | in-memory JS state (`actions[]`) | `alMakeState(actions)` | `harness-layout --dashboard actionlog` | ✅ RUN (reference `src/pipeline.mjs` scaffold) |
| **english-learning** | `localStorage` snapshot (PWA) | `elMakeStorage(opts)` | `harness-layout --dashboard english` | ✅ RUN (reference `src/pipeline.mjs` scaffold) |

> **`sub` is the most structurally different of the five**: its `buildModel(mdlWorkbook,
> logWorkbook, { contract })` joins a *Master Document List* with a *Submittal Log* and is
> driven by an external contract (`sub/config/pipeline_contract.json`) rather than reading
> lookups from a Code sheet. The adapter hence returns `{ mdl, log, contract }` and the
> assertions exercise `buildModel` / `isExcelError` / `workbookKind` / `inspectWorkbook`.

For **action-log** and **english-learning** the pipeline is not an XLSX importer — it is
application state. The adapter simply builds that state (JS array, or a serialized
`localStorage` blob) and the assertions call the real `src/pipeline.mjs` / state module
the same way. No new runner code required.

---

## Running

```bash
node run.mjs                      # cross-subproject orchestrator (runs all + aggregates)
node harness.mjs                  # run every discovered sub-project
node harness.mjs --subproject ppp # run one
node harness.mjs --subproject mdl
node harness.mjs --subproject actionlog
node harness.mjs --subproject english
node harness.mjs --subproject sub
node harness.mjs --root /path/to/repo   # override repo root
WORKBUDDY_ROOT=/path node harness.mjs   # same override via env
# or via npm scripts:
npm run run            # orchestrator
npm run test:all      # harness --all
npm run test:ppp / test:mdl / test:actionlog / test:english / test:sub
```

### Aggregate report and exit status

From the repository root, run `node harness-pipeline/run.mjs`. The wrapper requests a new report for each invocation. It checks every discovered project, every configured assertion ID, the outcome counts and the child exit status before publishing `harness-pipeline/test_output/tier1.json`. A failed or incomplete invocation exits nonzero. A previous file can remain on disk after an error. Use the invocation's exit and output when citing evidence.

A verified report with assertion failures exits 1. Manual checks remain visible and produce a MANUAL verdict when the automated checks pass. The direct project runner also supports `--subproject` and writes a report for its selected scope.

Run `node --test harness-pipeline/test/run.test.mjs` for the I002 verdict regression tests. For measured project coverage, including the fixture-only checks for ActionTracker and English Learning, see the [Phase 1 baseline](../docs/repository/reports/codex-cli/Codex-CLI-Phase-1-2026-12-10.md).

### Release-readiness pilot

From the repository root run `node harness-pipeline/release-readiness.mjs`. It prints a Markdown report with Git state, fresh pipeline and layout results, the runner regression, prose lint, active document checks, and issue records. It cites browser evidence from the Phase 3 report. Exit 1 means selected evidence failed or could not be verified. Exit 2 means the selected commands ran without a failure and an owner still needs to review the issue disposition, browser evidence, and release scope.

---

## Integration with the AI test engineer

`harness-pipeline` provides the first layer of dashboard verification. Select the
remaining checks for the owning project and deliverable:

```bash
node ../harness-pipeline/run.mjs             # Tier 1 (pipeline + design) across configured projects
node test/run-regression.mjs                 # Tier 3 (data V-01..V-26) for PPP
node ../harness-layout/harness.mjs --all     # Tier 2 (layout) — owned upstream
```

Verdict contract (reported back after every change):

| Mark | Verdict | Action |
|------|---------|--------|
| ✅ PASS | all Tier-1 automated checks green | safe to proceed to Tier 2/3 |
| ❌ FAIL | ≥1 pipeline/design check failed | fix the code, do not bypass |
| 👀 MANUAL | automated green, some need a human/render | reported with reason; never silently passed |
