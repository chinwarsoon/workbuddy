# Submittal Dashboard — Approved Developer Workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 3.50 | 2026-12-13 | Codex | Linked the Sub project audit and its review of folder requirements under I173. |
| 3.49 | 2026-12-13 | Codex | Linked separate release and engineering plans for the two-workbook dashboard. |
| 3.48 | 2026-12-12 | Codex | I-182. Sub adopts common 1.6.2 and Welcome 1.5.2. Tier 7 remains blocked by the absent local server. |
| 3.47 | 2026-12-11 | Codex | PPP audit Batch 4. Sub retains common 1.6.0 and Welcome 1.5.0. The layout adapter checks the retained version. |
| 3.46 | 2026-12-11 | CodeBuddy (AI) | Closeout documentation update. Logged six UI spec review findings as I165–I170. See U076 and TEST-064. |
| 3.45 | 2026-12-10 | CodeBuddy (AI) | Completed I164. SUB now uses the PPP and UI spec default success hold. See `Sub-Success-Hold-Workplan.md` and TEST-062. |
| 3.44 | 2026-12-10 | CodeBuddy (AI) | Completed I163. Menu-bar Load Workbook now reopens a fresh welcome controller. See `Sub-Welcome-Reload-Fix-Workplan.md` and TEST-061. |
| 3.43 | 2026-12-09 | Codex | Completed WEL-H04 for I162 under spec 1.127. See TEST-060. |
| 3.42 | 2026-12-09 | Codex | Resolved I159, I160, and I161. See U071 and TEST-059. |
| 3.41 | 2026-12-05 | Codex | **Welcome, theme, and font work complete.** Tasks WEL-S01–WEL-S11, THEME-S01–THEME-S05, and FONT-S01–FONT-S04 are done. Welcome and theme contrast checks pass. The full harness retains unrelated failures recorded in TEST-058. Issues I154, I155, I157, and I158 are resolved; I156 remains open. |
| 3.40 | 2026-12-04 | Codex | **Welcome, theme, and font compliance planned.** The Sub workplan now lists the current welcome requirements and splits theme adoption (`I157`) from typography (`I158`). The issue log records the welcome evidence and separate theme and font issues. No other project files changed. |
| 3.39 | 2026-12-04 | Codex | **Framework workplan refreshed.** The opening now defines dashboard scope, current state, phase control, and record ownership. The stale shell and welcome summary is corrected. The missing C4 phase report and the Sub theme and font adoption are tracked as open work (`I156`, `I157`). Related log records are updated. No product files changed. |
| 3.38 | 2026-11-26 | AWS Quick (AI) | **Welcome follow-up phase is now the full Sub plan; the shared plan moved to `common/workplan/Welcome-Page-Workplan.md`** (`I155`, `I154`, OPEN). Tasks WEL-S08–WEL-S10 added. The rev 0.5 shared plan is archived as `sub/archive/Welcome-Page-Workplan_v0.5_2026-11-26.md`. Docs only. No `git` commit and no push. |
| 3.37 | 2026-11-26 | AWS Quick (AI) | **Follow-up phase planned — welcome page to UI spec §3.7 rev 1.107 (`I155`, `I154`, both `OPEN`).** Owner instruction: UI spec first, then MDL → PPP → Sub. New section at the end with tasks WEL-S01–WEL-S07, all `PLANNED`. Main plan: new `workplan/Welcome-Page-Workplan.md` (WP-WELCOME-001). Docs only. No `git` commit and no push. |
| 3.36 | 2026-11-19 | CodeBuddy (AI) | **Documentation reconciliation for `I151`, `I152` and `I153`.** Owner instruction: "proceed document fixes" after the read-only audit. Added C4-01–C4-05 and C4S-01–C4S-05 task rows below, restored the missing `I151` issue detail row, added priority rows 88–90, added update records U065 / U066 and test records TEST-055 / TEST-056, and added the update / test / workplan references to the `I152` and `I153` resolutions. The issue detail table now has 153 rows and matches the status summary. No code, CSS, test, sample, generated HTML or UI spec copy changed. No `git` commit and no push. |
| 3.35 | 2026-11-19 | CodeBuddy (AI) | **`I153` implemented and `RESOLVED` — C4 Scatter hover shows one point swatch beside the document number.** Owner instruction: "it is not necesary to repeat warning color pattern dot before all rows in scatter hover window. on the first line beside document no only. study and summarize for review." The owner then approved the review proposal and instructed: "log the issue and fix it." UI spec rev 1.96 adds a general one-datum exception to §4.6 in both byte-identical copies, SHA256 `498184911BA7898DFC35B040BD9CA7053BDA6C63B9C04A29E70FC2BC98B85335`. `render.js` rev 0.38 adds `c4-tip-head` with one tokenized swatch and seven plain body rows. `dashboard.css` rev 2.28 aligns the header swatch. `render.test.mjs` rev 0.41 adds one contract test. `sample-c4.mjs` rev 0.4 records the inherited payload. Sample: 297 scatter points, all with one swatch, SHA256 `1E4E3F151C7D46CF5F99AA4A93DCCB9A9A2C755FED2055901D7EE248DD09F540`, 474,944 bytes. Standalone rebuilt twice identically, SHA256 `AE569A1F9CE2CE7E5A3C67F63F58B645C35C1E84AA3DB48C264345B858F4CB7`, 470,295 bytes. Measured: pipeline **24 / 0**, render **70 / 4** (74 tests, the same four pre-existing failures), targeted I153 **1 pass / 0 fail / 73 skipped**, linter 0. Age buckets and all non-C4 views are unchanged. See issue log 1.62. No `git` commit and no push. |
| 3.34 | 2026-11-19 | CodeBuddy (AI) | **`I152` implemented and `RESOLVED` — C4 Scatter and Age-bucket hover windows now show document detail.** Owner instruction: "log the issue and then proceed updates" after reviewing the proposal. §4.9 now defines the C4 content: document number, title, submitter, submission date, latest approval, target return, turnaround, review delay and overdue footer for each scatter point; bucket rows list up to three documents sorted by days past target with the same document fields. `render.js` rev 0.37 adds `c4Detail()`, `c4TipHtml()`, `c4BucketTipHtml()`, `c4Scatter` detail payloads and `c4AgingDocs`; KPI counts and all other panels are unchanged. `dashboard.css` rev 2.27 scopes the 360 px window, tokenised overdue swatch, document separators and two-line title clamp. `render.test.mjs` rev 0.40 adds one contract test. `build/sample-c4.mjs` rev 0.3 regenerates `ref/sample-c4.html` with real payloads; sample SHA256 `FD9456573389A23CAB32BBB320ED13FFF88ED61E1BD6FF5F5904FE607A485F03`, 624,346 bytes. Standalone rebuilt twice identically, SHA256 `4A854130483AB5192DC9CF068216540AFD37F2E6829E181A0BB69047E6864140`, 469,462 bytes. Measured: pipeline **24 / 0**, render **69 / 4** (73 tests, four pre-existing failures), targeted I152 **1 pass / 0 fail / 72 skipped**, linter 0. Browser interaction check skipped because Playwright is not installed. No UI spec copy changed: §4.6 places per-chart content in this workplan. See issue log 1.60. No `git` commit and no push. |
| 3.33 | 2026-11-18 | CodeBuddy (AI) | **`I151` implemented and `RESOLVED` — Validation becomes two panels with one chip row each.** Owner instruction: "separate validation rules table and issues table into two panels; both tables to have chips subtitle in its own panel; all code selection will still work." A review sample was built first and approved after three refinements: total removal of the meta note, all chips in one row, and no card titles. `render.js` `validation()` returns `Validation Rules` (Panel 1) and `Validation Issues` (Panel 2), each with one `.pchip-row v-chip-row` before its card. Panel 1: `Loaded rules` (violet) and `Fired rules` (neutral). Panel 2: `All issues` (green), `Shown issues` (neutral, unique `data-validation-count`) and the three severity chips in the same row. Meta note, `.v-summary`, card titles and the Rules row-count label are removed via `opts.hideCount`. Code selection still resets page 1 and narrows only Issues. `dashboard.css` rev 2.26 adds `.v-chip-row{margin-bottom:12px}`. Spec rev 1.95, both copies byte-identical SHA256 `80D36DA88CC3998E841FA47E95C46E9FD0E2F3B61FC5E861892E76637CD6105E`, 293,171 bytes, assertion 36. `ui_help.json` v0.4. `render.test.mjs`: I110 replaced by the I151 two-panel test, I112 follows the new markup, code-filter test extended. Measured: pipeline **24 / 0**, render **68 / 4** (72 tests, four pre-existing data-dependent failures), linter 0; standalone rebuilt twice identically, **462,860 bytes**, SHA256 `E03CA9041192341E7A480AB983C62530AB1D7909CAFFF16BA2FF593CB1B58707`. See issue log 1.58, update log 1.67 / U064, test log 1.57 / TEST-054. |
| 3.32 | 2026-11-18 | CodeBuddy (AI) | **`I150` — redundant white drill column removed from single-record Submittals month views.** Owner report: a white column appears before Document No. after switching to a month. Headless-Chrome diagnosis: unconditional 40px pinned `.drill-cell` with white background, not a width-sync fault (identical 40/196/196px geometry in both states); 7 of 9 month views have no multi-submission document. `render.js` rev 0.36 computes `hasDrillable` from the filtered history and omits the column, detail rows, row shortcut and locked chooser item when false, retaining `data-doc` identifiers; All months and multi-submission months unchanged. Spec rev 1.94 (both copies byte-identical, SHA256 `5A03F2A69704F2ADBC75583B2883C1877AEAEE238F48EDBDE7ED9BBAAADF3146`) adds §4.4 rule and assertion 35; `render.test.mjs` rev 0.39 adds one test for All months / Nov 2026 / May 2026. Post-fix browser screenshot confirms the table starts at Document No. Measured: render 68 / 4 (72 tests), pipeline 24 / 0 with the updated workbooks, targeted I150 1 pass, linter 0; build 462,287 bytes, SHA256 `C8C75992DC871B30BB40CC1158BF44A3FA966C322B483E59342A81EB7CC5D74D`. See issue log 1.57, update log 1.65 / U062, test log 1.56 / TEST-053. |
| 3.31 | 2026-11-18 | CodeBuddy (AI) | **`I149` — Submittals chip semantics corrected (owner-approved changes 1–5, T01–T10); spec rev 1.93.** All four chips now describe the globally filtered dataset: violet from month-filtered document groups (was unfiltered), green from distinct cumulative documents (was submission rows), neutral from displayed documents, blue from filtered submissions in month. Owner-approved labels: `Submissions in Aug 2026` / `Documents in Aug 2026` / `Accumulated till Aug 2026` / `Shown for Aug 2026`; all-months forms `All-month documents` / `Accumulated to date` / `Shown records`. One funnel glyph marks every displayed chip when the time filter or an actually-narrowing global filter is active; narrowing detection now uses allDocs / allSubs counts against the unfiltered set, so a full-value selection or blank search produces no mark (matching `leavesOut`). No change to deriveView or other panels. Both spec copies rev 1.93, byte-identical SHA256 `39CE72458B52410BF9A5F42C690FC3847ED47D1A63C6D9713FC3707E54C25F68`; both samples updated with the filter-state matrix; `render.test.mjs` rev 0.38 adds T01–T10. Measured: render 67 / 4 (71 tests), pipeline 23 / 1 (pre-existing only), targeted I149 1 pass, linter 0; standalone rebuilt twice identically, 460,978 bytes, SHA256 `6B5CBD8AD4AE3A240723F8EDA064B6B422B696F5526DD0B4819F6136F5B813A7`. See issue log 1.55 (149 rows: 145 RESOLVED), update log 1.64 / U061, test log 1.55 / TEST-052. |
| 3.30 | 2026-11-18 | CodeBuddy (AI) | **Panel count chips implemented in the Submittals panel (§4 rev 1.92, stages A06/A12/A16/A18).** `dashboard.css` rev 2.25 adds all twelve `--pchip-*` tokens across the five themes and the dedicated `.pchip` classes (compact-equal to `.vchip`, no shared selectors/tokens); the `.panel-summary` rule is retired. `render.js` rev 0.34 renders blue monthly (hidden under All months), violet total-month (unfiltered window aggregate), green accumulated and neutral filtered chips with Style A funnel marks for filter-scoped counts (rule R1) and `0` displayed for zero counts. `render.test.mjs` rev 0.37 migrates I108/I109/I107 and adds one contract test. Measured: render 67 / 4 (71 tests), pipeline 23 / 1 (pre-existing data-dependent only), targeted chip run 6 pass, linter 0; standalone rebuilt twice identically at 460,451 bytes, SHA256 `A46505381A9CA2750381E99D0E29513D91A22D49D4AAB509A49989D557208CE6`. Spec copies unchanged at rev 1.92. See update log 1.63 / U060 and test log 1.54 / TEST-051. Next: migrate other panels' count subtitles in follow-ups. |
| 3.29 | 2026-11-18 | CodeBuddy (AI) | **Spec rev 1.92 — panel subtitle chip design becomes the general §4 requirement.** Owner confirmed the review sample (Style A funnel glyph + rule R1, `--pchip-*` families, compact-equal height) and instructed: update the UI spec as general requirements for panel subtitle chip design, replacing the current plain-text panel subtitle design, chip design optional per panel. Both spec copies, byte-identical, SHA256 `DE34CFE86E2B65330ADEECE66F4EE02C3D7CEA56A07774296F20BD7BC80406FA`: §4 subtitle rule rewritten (seven normative bullets — row layout, chip anatomy, colour families, reserved colours, visibility + zero `0`, filter indication, data-only); §6 token inventory gains the four `--pchip-{family}-{bg,border,ink}` rows and the type scale two `.pchip` rows; §8.2 gains assertion 34. No code, CSS, test or build change in this step (render suite unchanged, 66 / 4). Next: implement `dashboard.css` tokens/classes and migrate the Submittals subtitle, then the other panels. See update log 1.62 / U059. |
| 3.28 | 2026-11-18 | CodeBuddy (AI) | **`I148` implemented and `RESOLVED` — tool rows split filters LEFT and actions RIGHT.** Owner instruction: "study submittals panel, csv button should be aligned to the right, filters will be aligned to the left. this is UI spec requirements." Study found three deviations (Submittals flat row with a dead `.csv-btn` auto-margin rule; keyed tables rendering filters inside `.pg-right`; FO filters in the right group). `render.js` rev 0.33 fixes all three; `dashboard.css` drops the dead rule; spec rev 1.91 adds the universal normative rule with assertion 33, both copies byte-identical, SHA256 `723681BD185871586B8EAE130E81079DFF960A158BA0F54E9CA71662C7C3E26B`. `render.test.mjs` rev 0.36 adds one placement test. Measured: render 66 / 4 (70 tests), pipeline 23 / 1 (pre-existing data-dependent cases only); targeted I148 1 pass; build 453,900 bytes, SHA256 `FDDB2A3786F2D35C91C8AE8B235BEDCC431586E6CE2D9489A4ACCF2DD23496E8`; linter 0 diagnostics. See issue log 1.54 and test log 1.53 / TEST-050. |
| 3.27 | 2026-11-17 | CodeBuddy (AI) | **`I147` implemented and `RESOLVED` — Breakdown Summary ⤓ CSV into the tool row.** Owner instruction: "csv button on breakdown summary panel should be in tool row, aligned to the right. but now it is on the second row. log the issue and fix it." `render.js` rev 0.32: `c3PanelControls` always renders `extraRight` in its right group (it previously dropped it when `withViewToggle` was false); the summary panel passes `csvButton('c3-summary')`; the bare `c3Table` path no longer prepends the button. No spec change — I134 already requires one tool row with actions on the right; this closes the deviation. `render.test.mjs` rev 0.35 adds one placement test. Measured: render 65 / 4 (69 tests), pipeline 23 / 1 (pre-existing data-dependent cases only); targeted I147 1 pass; build 453,116 bytes, SHA256 `30C0F88643B1FA5FE90F6C67F1CF5BB5587CB75FEF0EB2A18E621CC66599C6CE`; linter 0 diagnostics. See issue log 1.53 and test log 1.52 / TEST-049. |
| 3.26 | 2026-11-17 | CodeBuddy (AI) | **`I146` implemented and `RESOLVED` — the top-menu workbook covers every table.** Owner instruction: "export does not export all tables to different worksheet. log the issue and fix it." Reproduced: the registry held only the active page's tables (Overview → one sheet; Forward and Overdue → none), and `foTable` never registered its three tables. `render.js` rev 0.31 adds `EXPORT_PAGES` and `collectExportTables()` (scratch-context render per page, dedupe by key with the current page winning, current-page registry restored afterwards); `foTable` registers `Forward Look-Ahead` / `Forward Overdue` / `Forward Coverage` with clean cells. `dashboard.js` rev 2.17 renders each page into a detached element. Spec rev 1.90 with assertion 31 updated, both copies byte-identical, SHA256 `237AEB75407597C0D3AAABE32251DB68D5A86702F1E1D6E1B11625D835672CA5`. `render.test.mjs` rev 0.34 adds one harvest test. Measured: render 64 / 4 (68 tests), pipeline 23 / 1 (pre-existing data-dependent cases only); targeted I146 1 pass; workbook 8 worksheets; build 452,952 bytes, SHA256 `87D6521236C5222AFF64C04677E9DEBC5E1946CD5730148ED681059BF450E813`; linter 0 diagnostics. See issue log 1.52 and test log 1.51 / TEST-048. |
| 3.25 | 2026-11-17 | CodeBuddy (AI) | **`I145` amendment — download names read the MDL `Code` sheet.** Owner decisions: prefix from the Project Title, fallback to the Project Code, MDL Code sheet authoritative, one test, details confirmed before any update. `pipeline.js` rev 0.5 adds `model.meta.projectCode` (contract rev 0.4.0 adds `metadataLabels.projectCode`); `render.js` rev 0.30 exports `exportFileName(purpose, ext, meta, now)` with the title-first, code-fallback prefix; `dashboard.js` rev 2.16 drops the hardcoded `SUB` and passes `model?.meta`. Both spec copies rev 1.89 with the corrected §4 name rule and assertion 32. `render.test.mjs` rev 0.33 adds one name test. Standalone rebuilt twice identically, 448,385 bytes, SHA256 `AF8161EC03DB151C481082B8C0F159A8E72B7CE0EDC84928208D508F5977005C`. Measured: render 63 / 4 (67 tests), pipeline 23 / 1 (pre-existing data-dependent cases only); all three I145 tests pass; linter 0 diagnostics. See issue log 1.51 and test log 1.50 / TEST-047. |
| 3.24 | 2026-11-17 | CodeBuddy (AI) | **`I145` implemented and `RESOLVED` — universal table export contract.** Owner decisions: one CSV per table, top menu exports one Excel workbook with one worksheet per table, hide CSV when no table downloads, exports ignore the column chooser and include all filtered rows and columns, `⤓ CSV` label, file names `PROJECT_purpose_YYYY-MM-DD.ext`, universal spec rules. Found and fixed the no-op top Export (bare `data-export` gave falsy `dataset`) with `hasAttribute`. Added zero-dependency `engine/xlsx-writer.js`, inlined by the build and validated by `readXlsx`. `render.js`: one export registry and per-table CSV controls. `dashboard.js`: unified CSV/XLSX handlers, hide-empty logic and standardized names. Both spec copies rev 1.88 with assertions 29–32. Standalone rebuilt twice identically, 447,349 bytes, SHA256 `605E0C741D27CFB75CC31F8A3C8A4782964C5BE67CBFB8F9BBFF78B9C2F13C34`. Measured: render 62 / 4 (66 tests), pipeline 23 / 1 (pre-existing data-dependent cases only); both I145 tests pass; linter 0 diagnostics. See issue log 1.50 and test log 1.49 / TEST-046. |
| 3.23 | 2026-11-17 | CodeBuddy (AI) | **`I144` follow-up — Hover sample KPI grid changed to 6 / 3 / 2.** Owner said "yes" to the proposed update. `ref/sample-hover.html` moves from `auto-fit, minmax(150px,1fr)` to `repeat(6,minmax(0,1fr))` with 1100 px → 3 and 880 px → 2 breakpoints; the sample keeps its 12 px gap and hover behavior. `render.test.mjs` rev 0.31 gains four Hover sample assertions. Measured: targeted I144 1 pass / 0 fail, full render 61 / 3 unchanged, linter 0 diagnostics. No engine, standalone or pipeline file changed; pipeline not re-run. See issue log 1.49 and test log 1.48 / TEST-045. |
| 3.22 | 2026-11-17 | CodeBuddy (AI) | **`I144` implemented and `RESOLVED` — Sub KPI grid now 6 / 3 / 2 per spec rev 1.87.** Owner instruction: log the issue for PPP and Sub, update Sub only, update samples also. `dashboard.css`: `.kpi-grid` to `repeat(6,minmax(0,1fr))` + 1100 px → 3 and 880 px → 2; stale comment replaced. `ref/sample-c4.html` updated; `ref/sample-breakdown.html` regenerated (157,690 bytes). Standalone rebuilt twice identically, 434,352 JS chars / 435,581 bytes, SHA256 `E0BA63FE37A9CC705445823BB87F6F7CC6A18C0471BA02AAEB57CF7B0FB14101`. `render.test.mjs` rev 0.31 adds one contract test. Measured: render 61 / 3, pipeline 23 / 1 (pre-existing data-dependent only); targeted I144 1 pass / 0 fail; linter 0 diagnostics. PPP `I-102` logged `OPEN` in PPP issue log rev 2.10 with no PPP code change. See issue log 1.48 and test log 1.47 / TEST-044. No `git` commit and no push. |
| 3.21 | 2026-11-17 | CodeBuddy (AI) | **`I143` — spec rev 1.87 only; KPI panel position and 6 / 3 / 2 KPI grid become general requirements.** Owner instruction: the Settings layout control is panel layout only; the KPI panel stays on top; KPI cards inside it follow 6 / 3 / 2 in the UI spec. Owner approved. Both byte-identical spec copies, SHA256 `4277931991BF36B6232A0157E0ED27E2FEA05AEFF266E25A9ADC3C06B00E492C`: §3.1 separation clause, §5 6 / 3 / 2 grid + CSS example, §8.2 assertion 28. Sub dashboard code unchanged; its KPI cards still use `auto-fit` and need a separate implementation issue. MDL already matches; PPP numeric KPI density states need separate work. Linter 0 diagnostics; no tests run. See issue log 1.47 and update log 1.54 / U051. |
| 3.20 | 2026-11-17 | CodeBuddy (AI) | **`I142` implemented and `RESOLVED` — the panel-layout control moves from the Sub menu bar into the Settings modal; spec rev 1.86 makes the rule general for all dashboards.** Owner instruction 2026-11-17: "layout shall be changed in setting panel. remove layout button from top menu bar in sub dashboard. log the issue and propose details for review." Owner decisions: save the choice in `localStorage`; use One / Two / Three; update both UI spec copies as a general requirement. A read-only check in the approved task found that `settings()` in `render.js` is not reachable from the sidebar; the owner confirmed the correction to the reachable `#settings-modal`. **Spec:** both byte-identical copies rev 1.86, SHA256 `331AB63B726305138BE5300143C20E0007BD3227CE8BCFCA7A51AE6BED90BD54`; §3.1 drops the menu-bar icon rule and adds the normative labelled-select rule, §8.2 gains assertion 27. **Engine:** `dashboard.js` adds `state.layout` from `localStorage`, one `updateLayout()` resolver, the `setting === 'layout'` branch, startup and repaint calls, and removes the `#layout-button` click handler; `dashboard.css` drops the `#layout-button` rule; the shell drops the `▦` button and gains the `Panel Columns` select in `#settings-modal`. **Tests / build:** `render.test.mjs` rev 0.30 adds one I142 contract test with no weakened assertion; standalone rebuilt twice to identical **434,043 bytes**, SHA256 `92BA2804B2F8CC990DDC802AA576C90C21A7C0D7EF62944685181F3C55CDDDE9`. **Measured:** render **60 / 3** (63 tests), pipeline **23 / 1**; the four failures are pre-existing data-dependent cases from the modified workbooks. See issue log 1.44. No `git` commit and no push. |
| 3.19 | 2026-11-16 | CodeBuddy (AI) | **`I141` implemented and `RESOLVED` — the left-menu states become four semantic tokens shared by every dashboard; spec rev 1.85 + Sub + PPP + shell sample.** Owner decision 2026-11-16 from a read-only comparison of the three side menus (options: Spec + Sub + PPP + sample; translucent hover with a fixed active; bold 600 only). **Spec:** both byte-identical copies are rev 1.85, SHA256 `37987A5A7A00BA950A4ECAAE3023E0D90653B26D90A9CD3358C5456731B5D490`, **274,247 bytes** — §3.2 gains the left-menu state clause and §6 gains `--nav-bg`, `--nav-bg-hover`, `--nav-bg-active` and `--nav-fg`; the active fill MUST NOT be `--blue`. **Sub:** `dashboard.css` rev 2.24 — the four tokens live in `:root`, and `.page-link` / `:hover` / `.active` read them only; the active fill moves from `--blue` `#2b6cf6` to `#354F6E`, and the item text moves from the literal `#dfe8f3` to `#E8EDF3`. **PPP:** `Procurement-Dashboard.html` gains the same tokens and `.sb-item` reads them; its rendered hover (`#274263`) and active (`#354F6E`) stay identical to the former hexes. **Sample:** `harness-layout/samples/dashboard-shell-sample.html` uses the same four tokens. **Measured (Chromium, computed styles):** Sub default `rgb(21,49,79)`, hover `rgba(255,255,255,0.1)`, active `rgb(53,79,110)`, text `rgb(232,237,243)`, active weight 600; PPP default `rgb(15,45,82)`, hover `rgba(255,255,255,0.1)`, active `rgb(53,79,110)`. Active text contrast **7.1:1** (was 4.6:1); hover 7.9:1 (Sub) and 8.7:1 (PPP). **Tests:** render **59 / 3** (62), pipeline **23 / 1** — the same pre-existing data-dependent failures. Standalone rebuilt three times to identical **434,862 bytes**, SHA256 `CF24CCD5808B9B139E41980A700A834D67E3E77FE1742F75E0FEFAB743F3DAC6`; `sample-breakdown.html` regenerated at **157,797 bytes**. See issue log 1.43. **Close-out note:** the approved file set excluded `sub/ref/sample-c4.html`, so that static sample still holds `rgba(255,255,255,.1)` hover and `var(--blue)` active; it is carried forward. Rejected options: `color-mix(in srgb, var(--navy) 90%, white)` needs Chromium 111+ and a duplicate token declaration cannot give it a fallback; a fixed hex pair would stop following `--navy`; the 3 px inset bar and the 1 px ring were declined. The 82 % mix gives `#3A5371`, while `#354F6E` needs 84 %. Tier 5 and the PPP suite were not run for I141; verification used Sub render and pipeline tests plus Chromium computed styles. No `git` commit and no push. |
| 3.18 | 2026-11-16 | CodeBuddy (AI) | **`I140` implemented and `RESOLVED` — the C3 legend rows start after a 12-unit left inset so the first swatch clears the y-axis side; spec rev 1.84 + engine + test.** Owner instruction: "leave more space before legend, it is too close to y axis. log the issue and fix it. also enhance spec." **Spec:** both byte-identical copies are rev 1.84, SHA256 `108A49817E21F81C06606F5DCBC6F9C7ED80A1967549DD4B585298FD3C894E54`, **271,971 bytes** — the legend rows MUST start after a left inset of 12 SVG user units from the plot-zone left edge (the edge shared with the y-axis zone), matching the 12 px `--c3-card-pad` token, in the Bar legend strip and the Pie donut legend alike; the legend wrap width shrinks by the same inset. **Engine:** `render.js` rev 0.29 — `LEGEND_INSET = 12`, `c3LegendRows()` starts every row at the inset and packs against `ROWW - inset`; `c3LegendSvg()` and `c3SingleDonut()` both pass it. No CSS, data, state, hover, ARIA or export payload change. **Tests:** `render.test.mjs` rev 0.29 — both legend tests assert the first swatch at `translate(12,4)` in the Bar and the Pie view. **Sample:** both review charts draw the legend at `left + 12`, and the parts note records the rule. **Measured:** render **59 / 3** (62 tests), pipeline **23 / 1** — the same pre-existing data-dependent failures; Tier 5 dedicated **184 / 0 / 0 / 2**. Standalone rebuilt twice to identical **433,895 bytes**, SHA256 `0ED97A7CB75E6008E1718B36E5D04FCA056D6E10D7FBE81DA8F86B897A8DF61B`; `sample-breakdown.html` regenerated at **156,479 bytes**. **Browser measurement (Chromium, workbooks injected as Tier 5 does):** Bar — first swatch sits **11 px** right of the plot-zone left edge (was 0 px), panels **548 / 548**; Pie — both cards switch, legend item `translate(12,4)`, donut **374 px**, panels **524 / 524**. See issue log 1.42. No `git` commit and no push. |
| 3.17 | 2026-11-16 | CodeBuddy (AI) | **`I139` implemented and `RESOLVED` — the C3 legend moves INSIDE the plot border (C1 model), the two Breakdown chart panels share one height and the Pie keeps the panel height; spec rev 1.83 + engine.** Owner instruction: "legend is not above plot svg, refer to c1 panel for reference. keep submission and approval status panel same height. adjust pie size to avoid changing panel height." Measured before the change (Chromium): the rev 1.82 legend strip sat OUTSIDE the plot-zone border (legend y 485–509 vs border top 515) in both views; the Submissions / Approval panels were 499 / 552 px (`align-items:start` + 4 vs 6 table rows); the Pie donut rendered 641 × 601 (`viewBox 320×300` at `width:100%`), making the Pie panel 779 px. **Spec:** both byte-identical copies are rev 1.83, SHA256 `6A344B2DB67EE2A5138E395F39E6CAE883DFE38430B4A4779CBADC8F191DD0D4`, **270,943 bytes** — the legend MUST sit INSIDE the bordered plot area above the plot content (the zones span the legend + plot bands), the two chart panels MUST share one height, and the donut height MUST come from the `--c3-pie-h` token. **Engine:** `render.js` rev 0.28 — the Bar legend `svg.c3-legend-svg` becomes a `.c3-grid` item spanning the plot columns in row 1 with the y-axis / plot zones spanning rows 1–2, ticks / grid lines / bars / caption on row 2 and the attached table on row 3; the Pie legend `<g>` is drawn INSIDE the bordered donut `svg.c3-svg` (viewBox grows by the legend band, ring centre shifts down) and the separate strip is removed; `dashboard.css` rev 2.23 — zone row-span, band / snap on row 2, table on row 3, `--c3-pie-h:374px`, and the Breakdown equal-height flex chain (default stretch replaces `align-items:start`); `dashboard.js` rev 2.15 — the Pie export returns to ONE clone of the donut svg (the legend rides inside) sized from the rendered box, the rev 2.14 wrapper path is retired, and the Bar export adapts through the live zone rects. **Tests:** `render.test.mjs` rev 0.28 — the legend asserts follow the inside-the-border model, the rev 1.83 contract test adds the zone row-span, table row 3, `--c3-pie-h` and equal-height chain asserts plus the clone-only Pie export, and the I138 / I131 asserts follow the new grid rows. **Measured:** render **59 / 3** (62 tests), pipeline **23 / 1** — the same pre-existing data-dependent failures as rev 3.14; Tier 5 dedicated **184 / 0 / 0 / 2**. Standalone rebuilt twice to identical **431,774 bytes**, SHA256 `87CF97E98499278941DB4EA72B59A29E9F5594194770F4531C84FC7F075DBA04`; `sample-breakdown.html` regenerated at **156,477 bytes** (the review sample's plot border again encloses the legend, rev 1.83). **Browser measurement (Chromium, workbooks injected as Tier 5 does):** Bar — both panels **548 px** (were 499 / 552), legend box `[308,491,537,20]` inside the plot-zone box `[308,491,537,170]` (legend top == border top, border encloses legend + 150 px plot); Pie — donut **641 × 374** with the legend `<g>` inside (`pieLegInside: true`) and the panel at **548 px**, identical to the Bar view. See issue log 1.41. No `git` commit and no push. |
| 3.16 | 2026-11-16 | CodeBuddy (AI) | **`I135` implemented and `RESOLVED` — the C3 legend is an in-SVG `<g>` ABOVE the plot area and every C3 Bar y-axis carries the rotated "Documents" caption; spec rev 1.82 + engine.** Owner findings 2026-11-16: the production legend was still the retired HTML `.c3-legend` div above the chart, and the C3 y-axis had no "Documents" title. Approved plan A–D. **Spec:** both byte-identical copies are rev 1.82, SHA256 `B3747DA83CB322EBA995DE1641ED422EEB0D2BA9BED41771BB561E1868C0E3BB`, **269,262 bytes** — the legend MUST sit ABOVE the plot area with the plot-zone border starting below it (Bar and Pie), and the C3 y-axis clause gains the rotated side unit caption "Documents" (the C1 rev 1.60 / I117 contract). **Engine:** `render.js` rev 0.27 — ONE `<svg class="c3-legend-svg">` holding the legend `<g>` (Bar: first child of `.c3-card-body` before `.c3-grid`; Pie: directly above the bordered donut `<svg>`), the HTML `.c3-legend` retired, `.g-ycap` "Documents" on both Bar cards, and the y-axis switches to the dynamic nice-number standard (`niceAxisTicks(max, 150, 40)` → at most 3 intervals, grid lines emitted per tick, bars scale to the same `yMax`); `dashboard.css` rev 2.22 retires `.c3-legend` / `.c3-leg`, styles the legend strip, the caption and per-tick `.g-gridline` rules; `dashboard.js` rev 2.14 — `serializeC3Svg()` picks `svg.c3-svg` (never the legend strip), the Pie export stacks the legend and the bordered donut in ONE wrapper SVG and redraws the plot-zone edge, and the Bar export serializes the legend items and the rotated caption. One hover regression found and fixed during verification: the binder's pointer host resolved the first `<svg>` in the card, which the legend strip became — `bindChartHover()` now resolves `svg.c3-svg` first and stays card-root-delegated on Bar cards. **Sample:** `sample-breakdown-spec.html` plot-zone border moved below the legend rows (both charts, badges follow); `build/sample-breakdown.mjs` self-check counts the in-SVG legend. **Tests:** `render.test.mjs` rev 0.27 — the I133 legend test asserts the in-SVG standard, and a new test covers the retired CSS rules, the caption, the per-tick grid lines, the dynamic tick cap and the PNG / Copy source contract; the fixed tick-count assertion now follows rev 1.64. **Measured:** render **59 / 3** (62 tests), pipeline **23 / 1** — the same four pre-existing data-dependent failures as rev 3.14; Tier 5 dedicated **184 / 0 / 0 / 2** after the hover fix (an intermediate run caught 11 sync failures, fixed in the same revision). Standalone rebuilt three times to identical **428,840 bytes**, SHA256 `DCE680660210347FA6726462251E346714B641B691A80084160543768F15EBD9`; `sample-breakdown.html` regenerated at **154,238 bytes** (3 panels, 2 in-SVG legend blocks, Others intact). **Browser measurement (Chromium, workbooks injected as Tier 5 does):** Bar — legend bottom 509 px ≤ plot-zone top 515 px (ABOVE the border), caption `writing-mode:vertical-rl` reading "Documents", ticks 150 / 100 / 50 / 0 with 4 grid lines, bar height unchanged at 150 px, no HTML legend; Pie — legend above the donut, donut border `1px / 10px`; bar hover sets ONE `.col-active` on the bar and 5 table cells (sync intact). See issue log 1.40. No `git` commit and no push. |
| 3.15 | 2026-11-16 | CodeBuddy (AI) | **`I138` — C3 bordered chart zones and the universal table outer border; spec rev 1.81 + engine + sample.** Owner decisions 2026-11-16: (1) "c3 border design is a must … border for pie is also required", general for all dashboards; (2) "right angle will not be required if no border overlap … right angle is required for overlap border between 5 and 6"; (3) "outer border for all tables are required" as a general rule. The owner then replied "approved" to the read-only compliance review plus the three follow-up items it proposed (sample, engine, documentation). **Spec:** both byte-identical copies are rev 1.81, SHA256 `2C5E32940BF2695B2C8D56625EF525E3BCDD9ED51052F79C0238164CE665BDD8`, **267,819 bytes** — §4.2 turns the rev 1.70 bordered composition into a universal MUST (every chart board, every dashboard; the Pie / donut view carries the bordered plot zone), limits the right-angle rule to overlapping borders and gives gap-separated zones the general 10 px rounding; §4.1 gains the "C3 bordered chart zones" clause; §7.2 gains "Every data table has ONE outer border"; §8.2 gains assertion 26 and assertion 21 is re-cited 1.70 / 1.81. **Engine:** `render.js` rev 0.25 emits two overlay grid items (`.c3-yaxis-zone`, `.c3-plot-zone`) in the C3 Bar card; `dashboard.css` rev 2.21 adds the zone edges (`10px 0 0 10px` / `0 10px 10px 0`), the Pie plot border on the card's `svg.c3-svg`, the `.c3-table` outer border with 10 px radius and removes the doubled header rule; `dashboard.js` rev 2.13 emits the zone paths and the table border in the Bar-card PNG / Copy. **Sample:** `sub/ref/sample-breakdown-spec.html` — attached table 10 px corners, summary table wrapped in a bordered `.ds-split`, review notes updated. **Tests:** `render.test.mjs` rev 0.26 adds the rev 1.81 border contract test (zone edges and right angles, the Pie plot border, the single table outer border, two overlays per Bar card in grid order, no overlay in the Pie view). **Measured:** render **58 / 3** (61 tests) and pipeline **23 / 1** — the same four pre-existing, data-dependent failures recorded against rev 3.14 (C1 `yMax` 6000 vs the current 5000, C1 period window, one Pie with no Under Review month, one formula-error / fatal-warning pipeline case); the new test passes and no failure relates to the bordered zones. The directory run additionally reports the pre-existing stray `test/_dump-submittals.mjs` as a failing file. Tier 5 dedicated **184 / 0 / 0 / 2** — identical to rev 3.14, both skips pre-existing (stale `lintC3()` board selector; Analytical page with no visible table), and the C3 column-band, crosshair, native-table and segmented checks all PASS. Standalone HTML rebuilt three times to identical **421,551 bytes**, SHA256 `6E9CF3A59C200CE7D0B7A77BD871039A08CCBAAC0B65C5C4964101C7C1BBE419` (+4,456 bytes: zone rules, Pie plot border, table outer border, export paths); the generated `sub/ref/sample-breakdown.html` was rebuilt to **152,162 bytes**. **Browser measurement (Chromium 1280-class desktop, workbook injected as Tier 5 does):** y-axis zone 104 × 150 at `1px solid rgb(217,225,232)`, radius `10 / 0 / 0 / 10`; plot zone 537 × 150 immediately adjacent at x = 308 with radius `0 / 10 / 10 / 0` and the same top / height as the y-axis zone (shared edge, right angles); plot box equals the `.c3-gridlines` box within 1 px, so bar geometry is unchanged; attached table `1px` with `10 / 10 / 10 / 10` and a 6 px gap below the plot; Pie view — the donut `svg.c3-svg` is a direct child of the card with `1px` border and `10px` radius. `I138` is `RESOLVED`; §8.2 gate row 24 is signed off. See issue log 1.39. No `git` commit and no push. |
| 3.14 | 2026-11-15 | CodeBuddy (AI) | **`I137` implemented and `RESOLVED` — the Breakdown gaps are universal named tokens in the delivered engine.** `dashboard.css` rev 2.20 adds the eight §6 tokens and maps them: uniform four-side `--c3-tool-pad` tool row, scoped `--c3-card-pad` negative margin on the two chart cards only, padding-free summary card, derived `--c3-plot-table-gap` on `.c3-table`, `--panel-gap` on `.breakdown-grid`. `render.test.mjs` rev 0.25 adds the token contract test. Standalone rebuilt twice to identical **417,095 bytes**, SHA256 `49F8E55779F40684465CC67A4FDFFFD7C82148918CECD0A9948E563C437FE001`. Measured: full sub harness **2271 / 0 / 0 / 30** (no regression); pipeline 24 / 1 and render 60 / 3 pre-existing data-dependent failures, all four asserting model values from the modified workbooks with no `dashboard.css` dependency; the new I137 test passes. `I135` and `I136` remain `APPROVED` (sample / deliverable pending). §8.2 gate row 23 is signed off. See issue log 1.38, update log 1.50 / U047, test log 1.45 / TEST-042. No `git` commit and no push. |
| 3.13 | 2026-11-15 | CodeBuddy (AI) | **`I137` logged and `APPROVED` (deliverable pending) — Breakdown gaps become universal named-token requirements; tool-row placement and padding normalized; plot-to-table gap minimized.** Owner decisions in this chat on 2026-11-15: tool row 3 must sit inside its owning card (chart card 2 or summary table card 9), with equal `--c3-tool-pad` (12 px) on all four sides, identical in all three panels, and a scoped negative margin in the two chart cards so the token alone sets the border distance; the global negative margin that pulled the summary tool row outside card 9 was corrected in the sample. A read-only investigation of the different tool-row → chart distances in the Submissions and Approval panels found the cause in the SVG viewBox origin and made no change. The plot → table gap was minimized from 18 px to 6 px through the derived token `--c3-plot-table-gap` = `--c3-axis-label-h / 3`, still scaled with the x-axis label height and clear of the `0` tick. **Spec:** both byte-identical UI spec copies are rev 1.80, SHA256 `18F89998173650D32B77E88A30C21D9163B1D4EE7957DA91794EE5F6D5F914EB`, 263,548 bytes — §0 (gaps MUST be named tokens), §4.2 (tool-row placement / padding; rev 1.79 "at least the label height" superseded by the derived 6 px token), §6 (seven Breakdown gap tokens) and §8.2 assertion 25. **Scope:** only the sample `sub/ref/sample-breakdown-spec.html` and the two UI spec copies changed. No engine, harness, test, standalone build, deliverable, update log, test log or `knowledge.json` file changed; no tests were run. `I135` and `I136` were reconciled into the detail table, priority sequence and status counts. `I137` is `APPROVED` with deliverable implementation pending. §8.2 gate row 23 records the verification to do at build sign-off. See issue log 1.37. No report file, no `git` commit and no push. |
| 3.12 | 2026-11-14 | CodeBuddy (AI) | **`I134` implemented and `RESOLVED` — ONE tool row per Breakdown chart panel, and the visible `Month` text removed.** Owner instruction 2026-11-14: "line all tools buttons in one row for submissions and approval status panels. png and copy to the right, others to the left. remove text month for the moth selction. log the issue and update accordingly." The read-only study found two rows per chart card (`.c3-card-head` with `⤓ PNG` / `⧉ Copy`, then `.c3-controls` with Month / Break-down-by / Bar-Pie) and a visible `Month ` text on the select. The proposal stated the assumption that the text removal applies to all three panels (`aria-label` keeps the accessible name); the owner replied `approved` the same day. **Spec:** both byte-identical copies are rev 1.77, SHA256 `C80D87DA1BE390A1919991BEC2FD326929C0417A2BEBABAA76A2F5C4F046F987` — §4.2 gains the normative ONE-tool-row clause (left = Month / Break-down-by / Bar-Pie, right = `⤓ PNG` + `⧉ Copy`, no second head row) and §8.2 assertion 24 enforces the row order and the no-text rule. **Engine:** `render.js` rev 0.24 — `c3CardActions()` emits bare buttons, `c3PanelControls()` takes `extraRight` and moves the view toggle left, the chart panels pass `c3CardActions()` as the right group, and both card emitters drop `.c3-card-head` when the merged row is present (the legacy showTitle path keeps it with the `.c3-card-ctrls` wrapper). `dashboard.js`, `dashboard.css` and `pipeline.js` are unchanged — the existing `.c3-controls` left / right flex rules already give the one-row layout, and the `closest('.c3-card')` export scoping is untouched. **Tests:** `render.test.mjs` rev 0.19 rewrites the per-card assertions (`.c3-card-ctrls` 2 → 0, `data-c3png` / `data-c3copy` = 2, right group holds only PNG / Copy) and adds the I134 row-order / no-`Month`-text test in Bar and Pie views. Standalone HTML rebuilt twice to identical **413,071 bytes**, SHA256 `4F42821D8BAE1F47A7592AEFE18CFBAF3D3DF1BAA740EDCBBF3ED2F3FCBFE7DA`; `sub/ref/sample-breakdown.html` regenerated at **144,936 bytes**. **Measured:** pipeline **24 / 0**, render **59 / 0**, full sub harness **2271 / 0 / 0 / 30**, Tier 5 dedicated **184 / 0 / 0 / 2** (same pre-existing skips); `node --check` clean; linter 0 diagnostics. §8.2 gate row 22 is DONE and `I134` is `RESOLVED`. No report file, no `git` commit, no push. See issue log 1.34, update log 1.49 / U046, test log 1.44 / TEST-041 and `knowledge.json` 2.37. |
| 3.11 | 2026-11-14 | CodeBuddy (AI) | **`I133` implemented and `RESOLVED` — C3 Breakdown becomes a new `Breakdown` page with three independent panels.** Owner instruction 2026-11-14: "i want c3 breakdown panel to be under a new side menu Breakdown which is just under Overview side menu. the two charts for Submissions and Approval Status, and Breakdown Summary table to be separated into three independent panels." The owner approved the study, then the implementation with decisions D1–D7 and notes N1–N4: only C3 moves (D1 — Overview keeps KPI, C1, C2); fully independent panels (D2); each panel owns its own `c3Month` / `c3Dim` / `c3View` (D3); each chart switches Bar ↔ Pie independently (D4); layout option b — two chart panels side by side, full-width summary below (D5); headings `Submissions` / `Approval Status` / `Breakdown Summary` (D6); the summary panel owns Month, Break-down-by and `⤓ Download` CSV (D7). Notes: compact summary table with no inner vertical scroll (N1); the C3 legend sits ABOVE the chart per the UI spec (N2); the orphan discipline `Unknown` is renamed `Others` (N3, V-29); a review sample is generated and border design follows the UI spec (N4). Both byte-identical UI spec copies are rev 1.76, SHA256 `75F6122DBBCCC161C80EF56583960FC3C0B4B0C9A02AFFF46E464677EB115C73`: §0 gains the `Breakdown` page and `Others` definitions, §3.2 fixes the sidebar position, §4.1 defines the three independent panels and the compact table, §4.2 moves the C3 HTML legend above the chart and scopes the summary panel, §4 panel example updated, and §8.2 assertions 19 / 21 updated with a new assertion 24. **Engine:** `render.js` rev 0.23 registers `views.Breakdown`, adds `c3PanelState()` / `c3PanelControls()` / `c3SetPanel()` scoping, bare `c3Table()` mode, legend-above-chart in both views and the `Others` fallback; `dashboard.js` rev 2.12 adds `Breakdown` to `NAV_PAGES`, `state.c3Panels` per-panel state, `c3SetPanel()` and the scoped CSV export; `dashboard.css` rev 2.19 adds `.breakdown-grid` (two columns, 14 px gap, summary spans both, 879 px + print collapse) and the compact `.c3-summary-card`; `pipeline.js` sets `discipline='Others'` for V-29 orphans; `config/ui_help.json` v0.3 adds the Breakdown help entry and the `Others` definition. **Tests / harness:** `render.test.mjs` rev 0.18 (+5 tests: Overview scope, per-panel isolation, legend order, `Others`, sidebar order) and `pipeline.test.mjs` rev 0.5; `harness.mjs` rev 1.32 and `checks/sub.mjs` rev 1.21 visit the new page; `SKILL.md` rev 1.20 and the UI-spec compliance review record the mapping. `build/sample-breakdown.mjs` → `sub/ref/sample-breakdown.html` renders the real `renderDashboard(..., { page: 'Breakdown' })` output inside the app shell (3 panels, 2 legends, `Others` present). Standalone HTML rebuilt twice to identical **412,151 bytes**, SHA256 `1F9A63964AD2B9D6C2E0791837A9F410C4F21F8849125B429F8055C295678AF5`. **Measured:** pipeline **24 / 0**, render **58 / 0**, harness-pipeline Tier 1 sub **19 / 0 / 2 manual**, full sub harness **2271 / 0 / 0 / 30**, Tier 5 dedicated **184 / 0 / 0 / 2**, Tier 6 dedicated **1972 / 0 / 0 / 0** (the Tier 6 count scales with the rendered hosts in the run's browser state; I133 removed the two C3 cards from Overview). The two Tier 5 skips are the pre-existing stale `lintC3()` `.c3-board` selector and the Analytical page with no visible table. `node --check` clean on all edited JS. §8.2 gate row 21 is DONE and `I133` is `RESOLVED`. No report file, no `git` commit, no push. See issue log 1.33, update log 1.48 / U045, test log 1.43 / TEST-040 and `knowledge.json` 2.36. |
| 3.10 | 2026-11-14 | CodeBuddy (AI) | **`I132` implemented and `RESOLVED` — C3 chart column highlighting follows the C1 visual design.** Owner instruction 2026-11-14: "compare chart column highlighting design for C1 panel and C3 panel, border and center hidden line should follow c1 panel style. also need to enhance ui spec to follow c1 panel design." A read-only review found that C3 drew a 1 px inset ring on each active `.g-bar` and had no column band and no hidden centre line, while C1 uses one hidden `.sc-hover-band` and one hidden `.chart-snap`. **Assumption, stated twice and not corrected:** "border" means the active-column border, not the C1 structural board border of §4.2 rev 1.70. The owner approved two separate proposals on 2026-11-14: first the spec-only change, then the code implementation. Both byte-identical UI spec copies are rev 1.75 at **239,535 bytes**, SHA256 `8F7918A73D854817708E4BDDA293E61B47E64CFE2FDB33CF3841896688ED7E43`. §0 / §4.2 / §4.6 / §7.2.16 / §8.2 assertions 21–23 now require ONE hidden column band, ONE hidden dashed centre line, NO active-column border and export / print suppression. `render.js` rev 0.22 adds ONE `.c3-col-band` before the bars and ONE `.c3-col-snap` after them plus `c3SetColumnMarks()`; `dashboard.css` rev 2.18 adds tokenised band / 3 3 centre-line rules, removes the per-bar inset ring and hides both in print; `dashboard.js` rev 2.11 adds `withC3ColumnMarksHidden()` and hides both in `clearC3ColumnSync()`. `render.test.mjs` rev 0.24, `harness.mjs` rev 1.31, `checks/sub.mjs` rev 1.20, `SKILL.md` rev 1.19 and the UI-spec compliance review verify ONE of each mark per card, DOM paint order, hidden-until-hover, one shared active grid track, measured alignment within 2 px, no computed border / outline / inset ring, table-side movement, C1 regression and hide-on-leave. Two C3 review samples carry the interactive demo; the C1 sample cites the visual reference; the C4 CSS snapshot was regenerated. Standalone HTML rebuilt twice to identical **406,640 bytes**, SHA256 `3D9F01AC03E4B4DB36CEFDA0DA406CB85168E87951AA2231FD5F1ED6FBB5AA09`. Measured: pipeline **24 / 0**, render **53 / 0**, Tier 1 **9 / 0**, Tier 2 **23 / 0**, Tier 5 **175 / 0 / 0 / 2**, Tier 6 **2543 / 0 / 0 / 0**. §8.2 gate row 20 is DONE and `I132` is `RESOLVED`. No commit, no push, no new report file. |
| 3.09 | 2026-11-14 | CodeBuddy (AI) | **`I131` implemented and `RESOLVED` — simultaneous chart ↔ attached-table column highlighting is now a general rule and C3 Bar cards follow it.** Both byte-identical UI spec copies are rev 1.74 at **232,785 bytes**, SHA256 `FD257D78C9F977F7A6D3D79F1D458A6FFE7D7CEB7D52E3ABB63C7E5406677D0B`. `render.js` rev 0.21 adds `data-col-id` to `.g-bar` and an opt-in `c3AttachedTable` two-way column path in `bindChartHover()`; `dashboard.css` rev 2.17 adds scoped tokenised `.col-active` rules and print neutralisation; `dashboard.js` rev 2.10 keeps `.c3-table` free of `.col-hover`, clears the state on blur / Escape / repaint / print and strips it from the whole card before PNG / Copy. `render.test.mjs` rev 0.23, `harness.mjs` rev 1.30, `checks/sub.mjs` rev 1.19 and `SKILL.md` rev 1.18 verify bar → table, table → bar, one active column per card, card independence, tooltip gating, no competing `.col-hover`, clear-on-leave and export / print suppression. C3 / C1 review samples and the C4 CSS snapshot show the rule. Standalone HTML rebuilt twice to identical **401,954 bytes**. Measured: pipeline **24 / 0**, render **52 / 0**, Tier 1 **9 / 0**, Tier 2 **23 / 0**, Tier 5 **167 / 0 / 0 / 2**, Tier 6 **2543 / 0 / 0 / 0**. §8.2 gate row 19 is DONE, CS-01–CS-07 are DONE and `I131` is `RESOLVED`. Report: `sub/workplan/reports/I131-C3-Chart-Table-Column-Sync.md`. |
| 3.08 | 2026-11-14 | CodeBuddy (AI) | **`I131` planned and `APPROVED` — simultaneous chart ↔ attached-table column highlighting becomes a general UI-spec rule, and C3 Bar cards must follow it.** Owner instruction 2026-11-14: "i want to update ui spec for simutaneous chart and table column highlighting as general rule for same cases. and then update c3 panel design accordingly." A read-only review found that spec rev 1.73 scopes the two-way column sync to C1 only (§4.2 rev 1.63 / §7.2.16), while C3 now has a native attached table whose columns share the bar chart X positions. The owner approved one proposal on 2026-11-14: planned UI spec rev 1.74 will generalise the rule for every chart with a native attached table in the same chart board whose columns share the chart X positions; C1 stays the reference implementation; C3 Bar cards gain `.col-active` two-way sync using shared `data-col-id`; C3 Pie, `.c3-summary`, `breakdown-table.csv`, C2, C4, MDL, KPI and bounded `.ds-table`s stay out of scope. This revision adds a new follow-up phase, tasks CS-01–CS-07 and §8.2 gate row 19. **Implementation has not started.** In this planning step, only this workplan and `sub/log/issue_log.md` were edited. Other working-tree changes predate rev 3.08. No spec, engine, harness, test, sample, standalone build, update log, test log or `knowledge.json` file changed. A second explicit approval is required before implementation. |
| 3.07 | 2026-11-13 | CodeBuddy (AI) | **`I130` implemented and `RESOLVED` — C3 native attached tables are live.** `render.js` rev 0.20 keeps one `.c3-grid` for bars / Y ticks / grid lines and adds one native `<table class="c3-table" data-table-crosshair>` per Bar card with caption, colgroup, thead, tbody, scope, shared `data-col-id` and `role="group"` on `.c3-card`; `dashboard.css` rev 2.16 scopes the C3 rules, adds shared `--c3-gutter` / `--c3-cols`, fixed table layout, crosshair support and print visibility; `dashboard.js` rev 2.9 draws `<tr>` rules and `th,td` text in PNG / Copy and strips transient hover classes. `render.test.mjs` rev 0.22, `harness.mjs` rev 1.29 and `checks/sub.mjs` rev 1.18 verify the contract. Both spec copies are rev 1.73 and byte-identical at **227,198 bytes**; the standalone HTML rebuilds identically at **394,772 bytes**. Measured: pipeline **24 / 0**, render **51 / 0**, Tier 1 **9 / 0**, Tier 2 **23 / 0**, Tier 5 **157 / 0 / 0 / 2**, Tier 6 **2543 / 0 / 0 / 0**. §8.2 gate row 18 is DONE, CT-01–CT-07 are DONE and `I130` is `RESOLVED`. Report: `sub/workplan/reports/I130-C3-Native-Attached-Tables.md`. |
| 3.06 | 2026-11-13 | CodeBuddy (AI) | **`I130` planned and `APPROVED` — C3 Bar attached data rows become native HTML tables (Option A).** Owner instruction 2026-11-13: "use option a to follow current c1 panel design and ui spec". A read-only study found that each C3 Bar card draws its attached metric rows as `<div>` cells inside one `.c3-grid`, while UI spec §0 requires a native `<table>` for tabular data. The owner approved Option A: keep bars, Y ticks and grid lines in one CSS grid; add one native `<table class="c3-table" data-table-crosshair>` per card below the bars; follow the approved C1 attached-table design and §7.2.16. This revision adds the new follow-up phase, tasks CT-01–CT-07, §8.2 gate row 18 and the `I130` `APPROVED` record. **Implementation has not started.** In this planning step, only this workplan and `sub/log/issue_log.md` were edited. Other working-tree changes predate rev 3.06. No engine, spec, harness, test, sample, standalone build, update log, test log or `knowledge.json` file changed. A second explicit approval is required before implementation. |
| 3.05 | 2026-11-13 | CodeBuddy (AI) | **`I129` implemented — ONE global table hover crosshair, §7.2.16 rev 1.72.** `render.js` rev 0.19 adds `data-table-crosshair` to all nine table emitters and shared `data-col-id` values to every logical-column cell (split headers / bodies, C1 month cells, C2, nested history, footer and rebuilt windowed rows); `dashboard.css` rev 2.15 adds semantic `--table-*-hover` tokens, tokenised `.row-hover` / `.col-hover` / `.cell-hover` rules, preserved C1 `.col-active`, column-rule / `position:relative` compatibility and print suppression; `dashboard.js` rev 2.8 installs ONE delegated `pointermove` / `pointerout` binder, clears on leave / blur / Escape / repaint / print and strips every transient hover class before C1 PNG / Copy reads computed text styles. `render.test.mjs` rev 0.21 adds the production-build contract; `harness.mjs` rev 1.28 adds `lintTableCrosshair()` and `checks/sub.mjs` rev 1.17 adds `c1.tableCrosshair`. Standalone HTML rebuilt → **391,494 bytes**. **Measured:** pipeline **24 / 0**, render **50 / 0**, Tier 5 **143 / 0 / 0 / 2** (Analytical has no table; C3 has no data). §8.2 gate row 17 is now DONE. `I129` is `RESOLVED`; issue status is **129 rows, 126 resolved, 1 deferred study, 2 will not implement**. No data, ARIA, export payload, chart state or resize behaviour changed. See issue log 1.27, update log 1.44 / U041 and test log 1.39 / TEST-036. |
| 3.04 | 2026-11-13 | CodeBuddy (AI) | **`I129` — UI spec rev 1.72 defines §7.2.16 Table Hover Crosshair Standard.** The owner recommended one global `.ds-table` interaction contract across all dashboard tabs. Both byte-identical spec copies (223,908 bytes, SHA256 `1393FA6A4DE40067BA1732664451F43E8916276BF7FA740747BDE2F0903FF3C6`) gain §7.2.16 and §8.2 assertion 22: hovered row, logical column including split header, stronger intersection cell, rendered-position / explicit-identifier column pairing, preserved C1 `.col-active` chart sync, preserved column rules / `position:relative`, and transient state absent from PNG / Copy / print. §8.2 gate row 17 records the pending implementation. `I129` stays `APPROVED`; no engine, harness, test, sample or standalone build file changed. See issue log 1.26, update log 1.43 / U040 and test log 1.38 / TEST-035. |
| 3.03 | 2026-11-12 | CodeBuddy (AI) | **`I128` — ONE universal button-height standard; `I126` closed.** The owner asked to standardize button heights across all buttons, not only the C1 segmented groups. **Engine:** `dashboard.css` rev 2.14 adds `--btn-h:32px` and `--icon-btn-h:26px` as the shared tokens, applies `min-height:var(--btn-h)` to `.app-menu .btn`, `.btn`, `.btn-primary`, `.btn-secondary`, `.tf-btn`, `.seg-btn`, `.cc-btn`, `.pg-btn` and `.cc-reset`, applies the 26 px square to `.icon-btn` and `.drill-btn`, keeps the drill cell at 32 px with 3 px side padding, and retires the C1 `seg-compact` variant and its tokens. `render.js` rev 0.18 removes the compact class from the C1 preset group; `dashboard.js` is unchanged. `sub/ref/sample-c1-table.html` rev 0.9 removes the same compact class and tokens from the review sample. **Spec:** rev 1.71 is in both byte-identical copies (SHA256 `E764B63CC93B989F8314FA7506946202D99757BF489FC45E20DCC4052959A1C3`, **217,333 bytes**). §7.1 gains the universal height rule, §7.5 B2.1 has ONE segmented variant, and the C1 preset clause is updated. **Tests / harness:** `render.test.mjs` rev 0.20 asserts the tokens and height rules; `harness-layout/harness.mjs` rev 1.27 adds `lintButtonHeights()`; `checks/sub.mjs` rev 1.16 adds `c1.buttonHeights`. Standalone HTML rebuilt → **381,549 bytes**. **Measured:** pipeline **24 / 0**, render **49 / 0**, Tier 5 **111 / 0 / 0 / 1**. The new Tier 5 section passed on **Overview, Submittals, Validation, Forward and Overdue and Analytical**: every text-bearing button at the shared **32 px** height and every icon-only button at **26 px square**. The segmented-control section passed with every `.seg` group at the one standard height. The single skip is **Tier 5 C3 chart (no data loaded in this run)**. `I126` is resolved by the same owner decision; issue status is **128 rows, 125 resolved, 1 deferred study, 2 will not implement**. No data, handler, ARIA, export or repaint path changed. See issue log 1.24, update log 1.42 / U039 and test log 1.37 / TEST-034. |
| 3.02 | 2026-11-12 | CodeBuddy (AI) | **`I127` Tier 5 verification passed; the C1 bordered chart composition is closed.** The owner approved the retry. I started `harness-layout/_serve_sub.mjs` on `127.0.0.1:8765`, ran `node harness-layout/harness.mjs --dashboard sub --tier 5`, and stopped the server. **Result: 103 passed, 0 failed, 0 advisory, 1 skipped.** The skip is the C3 chart because no C3 data was loaded in this run. All four new gate-row-16 checks passed: borderless alignment grid with three 1 px solid zone borders; shared chart-zone edges touch; 10 px outer corners with square shared corners; separate zero-spacing table borders. The existing C1 geometry, ticks, period control, print and §7.5 B2.1 segmented-control checks also passed. `I127` is `RESOLVED`; status is **127 rows, 123 resolved, 1 deferred study, 1 deferred review, 2 will not implement**. No code, spec, harness, test or build file changed in this verification step. See issue log 1.23, update log 1.41 / U038 and test log 1.36 / TEST-033. |
| 3.01 | 2026-11-12 | CodeBuddy (AI) | **`I127` — the production C1 panel now uses the §4.2 rev 1.70 universal bordered chart composition.** The owner approved applying the reviewed sample to the Sub dashboard and asked to log the issue, update the implementation and run tests. **Engine:** `dashboard.css` rev 2.13 gives `.c1-yaxis`, `.c1-plot` and `.c1-table` a `1px solid var(--border)` edge; `.c1-grid` stays borderless; shared corners are square (`10px 0 0 0`, `0 10px 0 0`, `0 0 10px 10px`) while non-shared outer corners keep 10 px. The table uses `border-collapse:separate` + `border-spacing:0` + `overflow:hidden`, and `thead th` drops its top rule so the plot bottom is not doubled. No markup change was needed: `render.js` already emits the three zones. `render.test.mjs` rev 0.19 adds one static CSS test; `harness.mjs` rev 1.26 adds four Tier 5 computed-style / shared-edge / radius / table-border checks. Standalone HTML rebuilt → **380,287 bytes**. **Measured:** `npm test` passed; render TAP **49/49**, 0 failures; rebuilt HTML carries all three zone rules and the header reset with no old `collapse` / `overflow:visible` C1 rule; linter 0. **Tier 5 is pending:** the browser command was attempted twice and both confirmation prompts timed out with no response, so `I127` remains `IN_PROGRESS` and no browser result is claimed. No spec change was needed; both copies are already rev 1.70. No data, hover, ARIA, export or repaint path changed. See gate row 16, issue log 1.22, update log 1.40 / U037, test log 1.35 / TEST-032. |
| 3.00 | 2026-11-11 | CodeBuddy (AI) | **Documentation-only close-out of the 2026-11-09 / 2026-11-11 chat; `I126` opened as `DEFERRED_REVIEW`.** The owner asked to confirm that every detail in the chat was recorded, then approved recording the five gaps found by a read-only audit. **No code, spec, harness, test, sample, build artefact, `SKILL.md` or `knowledge.json` change.** Four documentation files changed: this workplan and the three logs. **`I126`** records the owner's finding that the C1 panel's two segmented groups still have different heights. A read-only browser probe measured Period presets at 25.94 px per button / 27.94 px group box / top 3.03 px, and Time grain at 32 px per button / 34 px group box / top 0 px, inside one 34 px `align-items:center` row with both group centres at 17.0 px. This is the approved Q04 `compact` exception plus the Q07 centre-alignment rule, not a defect. **Two options simulated at the 1280 px one-row gate with no file changes.** Option B removes `seg-compact`: both groups 34 px, chip width 175.31 → 203.78 px, time bar 242 → 213.53 px, `nowrap` holds, 0 px overflow, but the `compact` variant becomes unused. Option C keeps the compact typography and adds `min-height:var(--seg-h)`: both groups 34 px, all widths unchanged, `nowrap` holds, 0 px overflow. **Option C is the recommended fix.** Its proposal (target files, exact change, rationale, blast radius, rollback note) is recorded in test log 1.34 / TEST-031 and is pending an owner decision. **Other gaps recorded.** (2) The review-only chain — the first height audit at 29.39 px, the §7.5 / §4.2 comparison, the twelve undefined details, the 53-item evaluation, the seven questions and the UI / UX suggestions — was not written into records at the time, by owner instruction. Its decisions Q01–Q10 are recorded; the chain is now summarized in update log 1.39 / U036. (3) No `git` commit and no push were made for `I124`, `I125`, `I123`, `I126` or this step. All changes remain local. (4) `--blue` on `--surface2` measures 4.19:1; the spec holds 2.89:1 and 13.26:1. (5) Register row SC-47 evidence now cites the full-harness result, and gate rows 13 and 14 carry inline superseded markers. The `issue_log.md` Status Summary table remains unedited and stays a separate defect. See issue log 1.20, update log 1.39 / U036, test log 1.34 / TEST-031. |
| 2.99 | 2026-11-11 | CodeBuddy (AI) | **`I125` — §7.5 B2.1 rev 1.69: authoritative segmented-control standard, ALL Sub segment buttons updated.** The owner clarified that this work is a UI spec standardization: the shared spec MUST be updated, and the Sub workplan records the Sub implementation. Owner decisions Q01–Q10: `--navy` active fill (resolves `I123`), `--surface2` inactive hover independent of Q01, 32 px `standard` visual height, the C1 `compact` exception preserved at 25.94 px / 11 px / `5px 8px`, desktop-first with a deferred touch variant, `type="button"` + dynamic `aria-pressed` + accessible group names on ALL groups, equal height within a group with centre alignment between groups, approved panel-specific requirements override common B2 defaults, CSS custom properties as the token location, all five legacy generators migrated, and one common `standard` / `compact` configuration that generators inherit by class. **Spec:** rev 1.69 appended to BOTH byte-identical copies; new normative **§7.5 B2.1** defines shared `--seg-*` tokens, the two variants, six states (default, active, hover, focus-visible, pressed, disabled), markup / accessibility, dimensions / alignment, precedence and a deviations list; §7.5 B2 row, the §7.5 font note, §4.2 rev 1.68's clause (reduced to the two C1-specific rules) and §8.2 assertion 21 are re-synced; historical rows 1.60–1.68 preserved verbatim. **Engine:** `dashboard.css` rev 2.12 adds the `--seg-*` token set in `:root`, `min-height:var(--seg-h)` 32 px, `--seg-active-bg:var(--navy)`, `--seg-hover-bg:var(--surface2)`, `--seg-pressed-bg:var(--surface3)`, disabled and active-hover states, a white focus ring on active buttons (because `--blue` on `--navy` is 2.89:1), and the shared `.seg-compact` variant; the panel-scoped `.c1-ts-chips .seg-btn` sizing rule is removed. `render.js` rev 0.17 gives ALL SEVEN `.seg-btn` generators `type="button"`, a dynamic `aria-pressed`, `role="group"` and an accessible name, including the three Forward and Overdue groups. `dashboard.js` is unchanged: no handler, state key or repaint path changes. **Harness / tests / sample:** `checks/sub.mjs` rev 1.15 (`c1.segmented` config), `harness.mjs` rev 1.25 (shared-token CSSOM checks + `lintSegmentedControls()` over Overview / Forward and Overdue / Analytical), `SKILL.md` rev 1.12, `render.test.mjs` rev 0.18, `sub/ref/sample-c1-table.html` rev 0.8, standalone HTML rebuilt → **380,007 bytes** on disk. A measured browser regression found that the shared `line-height:1.2` shrank the compact chips to 23.19 px; a dedicated `--seg-compact-lh:1.45` token restores the approved 25.94 px. **Measured:** `npm test` pipeline 24/0 and render 48/0; Tier 5 **99 passed / 0 failed / 0 advisory / 1 skipped** (was 75/0/0/1, +24); full Sub harness **2757 / 0 / 0 / 29** (was 2733/0/0/29, +24); `node --check` clean; linter 0 diagnostics; both sample inline scripts parse; spec copies SHA256 `982F5EC40CD0067AA13058196DFBCCBDB6B4437FA7FA6B2E91B0A9DC917F40FB`, 215,010 bytes, byte-identical; browser probe over three pages shows **9 `.seg` groups / 28 buttons**, all typed and `aria-pressed`, 8 standard groups at 32 px, 1 compact at 25.94 px, active fill `rgb(21, 49, 79)`. No assertion was weakened or removed. MDL / PPP deviations are recorded in §7.5 B2.1 but NOT changed. See gate row 15, issue log 1.19, update log 1.38 / U035, test log 1.33 / TEST-030. |
| 2.98 | 2026-11-09 | CodeBuddy (AI) | **`I124` — §4.2 rev 1.68: ONE shared segmented base-token design for the C1 presets and the Month / Quarter / Year grain group.** Owner question: do the `6M` / `12M` / `24M` presets and the `month` / `quarter` / `year` buttons use the same token design? A read-only audit found that they shared the `.seg` / `.seg-btn.active` / `--blue` colour tokens but NOT the size, hover, focus or ARIA tokens: the presets had a scoped `.c1-ts-chips .seg-btn` override (`5px 8px` / `11px`) plus its own `:focus-visible` rule, the grain buttons had no `type="button"`, no `aria-pressed` and no focus rule, and no `.seg-btn:hover` rule existed anywhere. The owner supplied a checklist and chose: soft `--surface2` hover, grain-ONLY markup scope, full governance. **Fixes.** ALL `.seg-btn` buttons now share ONE base hover rule `.seg-btn:not(.active):hover{background:var(--surface2);color:var(--blue)}` and ONE base focus rule `.seg-btn:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}`. The `-2px` offset keeps the ring inside `.seg{overflow:hidden}`. The scoped focus rule is removed. `.c1-ts-chips .seg-btn{padding:5px 8px;font-size:11px}` stays as an EXPLICIT layout exception for the 1280 px one-row cluster and carries no hover or focus rule. The C1 grain group gains `type="button"` and a dynamic `aria-pressed` that mirrors `.active`; the five other `.seg-btn` generators (C2 / C3 / C4 / Validation) keep their markup and inherit the base rules. **This is NOT literal §7.5 B2 compliance**: B2's `--blue` inactive hover would equal the active state, because `I123` (`.on` / `--navy` alignment) stays `DEFERRED_STUDY`. **Files:** both spec copies to rev 1.68 (rows 1.60 / 1.28 / 1.64 / 1.65 / 1.66 / 1.67 preserved verbatim), the §4.2 shared segmented base-token clause and §8.2 assertion 21 extended; `harness-layout/SKILL.md` rev 1.11; `harness-layout/checks/sub.mjs` rev 1.14 (`grainSelector`); `harness-layout/harness.mjs` rev 1.24 (base hover / focus CSS, grain markup, computed colour and focus token parity); `sub/engine/render.js` rev 0.16; `sub/engine/dashboard.css` rev 2.11; `sub/test/render.test.mjs` rev 0.17; `sub/ref/sample-c1-table.html` rev 0.7; standalone HTML rebuilt → **376,229 bytes** on disk (build prints 375,377 UTF-16 code units; two rebuilds identical). `sub/engine/dashboard.js`, `state.c1Preset`, `c1PresetRange()`, `state.c1Period`, windowed `pts`, absolute cumulative values, `niceAxisTicks()`, the rev 1.65 shared Y axis, hover / refit, PNG/Copy and every event handler are unchanged. **Measured:** `npm test` → pipeline **24/0**, render **48/0** (+1 rev 1.68 test). Tier 5 → **75 passed / 0 failed / 0 advisory / 1 skipped** (was 73/0/0/1, **+2**: one rev 1.23 focus check replaced by the rev 1.68 base-token check, plus two new grain checks). Full Sub harness → **2733 / 0 / 0 / 29** (was 2731/0/0/29, +2, matching the Tier 5 delta). `node --check` clean on five JS files; linter 0 diagnostics on seven changed files; both sample inline scripts parse with `vm.Script`; two rebuilds identical; both spec copies SHA256 `5AB7D0CF7C766DB363A2EA805BAD247D58CBB7E4219344FE5E4255B83878D40F`, 207,907 bytes, byte-identical. First Tier 5 run gave **74/1/0/1**: the `scopedRules` matcher required `.seg-btn{` with no space, but CSSOM `cssText` inserts one, so a correct compact rule counted as 0 while every other field was true. The one-line matcher now allows `\s*\{`; NO assertion was weakened. No assertion was removed and there are zero pre-existing failures. Four earlier command confirmation prompts timed out with no response; each command was retried successfully. See issue log 1.18, update log 1.37 / U034, test log 1.32 / TEST-029. |
| 2.97 | 2026-11-07 | CodeBuddy (AI) | **`I122` — §4.2 rev 1.67: C1 presets became a single-select segmented control and the tools keep ONE row at desktop widths.** Owner report after a read-only study: `12M` and `24M` showed as selected together, the presets should be `seg-btn` style with no two chips active at once, and the tools below the panel title used two rows. Read-only probes measured `6M=false 12M=true 24M=true YTD=true All=false` after a `to = 10` / `12M` click, and 59 px of tools at 1280 px versus 32 px at 1440 px. Root causes: rev 1.66 derived each `aria-pressed` from `[from, to]` equality (clipped ranges collide), and `.c1-ts{flex-wrap:wrap}` dropped the chips to a second line at 1280 px. The owner approved Option 3 (Both) plus guardrails and four decisions: 1280 px minimum single-line width, `All` active at load, `c1Preset: null` on manual drag, and the B2 token gap as a separate deferred item (`I123`, `DEFERRED_STUDY`). **Files:** both spec copies to rev 1.67 (rows 1.60 / 1.28 / 1.64 / 1.65 / 1.66 preserved verbatim), SHA256 `3166A7498EF8D3BDEAA032150F7DBA2C40A2A38ECEC8740E049A533E506129F0`, 203,768 bytes, byte-identical; §4.2 single-select and one-row clauses; §8.2 assertion 21 extended; `harness-layout/SKILL.md` rev 1.10; `harness-layout/checks/sub.mjs` rev 1.13; `harness-layout/harness.mjs` rev 1.23 (+4 Tier 5 checks); `sub/engine/render.js` rev 0.15 (ONE `.seg.c1-ts-chips` group of five `.seg-btn` buttons, selection read from `st.c1Preset`); `sub/engine/dashboard.js` rev 2.7 (`state.c1Preset` stored, set on a chip click, cleared on a handle `input` / `change`, `c1SyncTimeBar()` reads it and toggles `.active`); `sub/engine/dashboard.css` rev 2.10 (Sub `.seg-btn.active` / `--blue` token, `flex-wrap:nowrap` on `.c1-ts`, `flex-shrink:0` on label / text / chips, 190 px basis + 120 px min-width on `.c1-ts-body`, `@media(max-width:1279px)` wrap per §3.4.1, print hides `.c1-ts-chips.seg`); `sub/test/render.test.mjs` rev 0.16 (+1 mutual-exclusion test); `sub/ref/sample-c1-table.html` rev 0.6 review sample; `sub/ref/sample-c1-table-option-a.html` unchanged; standalone HTML rebuilt → **374,509 bytes** on disk (build prints 373,669 UTF-16 code units). `c1PresetRange()` keeps computing the period; `state.c1Period`, windowed `pts`, absolute cumulative values, `niceAxisTicks()`, the rev 1.65 shared Y axis, hover / refit, PNG/Copy and all other controls are unchanged. **Measured:** pipeline 24/0, render 47/0 (+1 test), Tier 5 **73 passed / 0 failed / 0 advisory / 1 skipped** (+4 checks), full Sub harness **2731 / 0 / 0 / 29** (+4), `node --check` clean on five JS files, linter 0 diagnostics, both sample inline scripts parse, two rebuilds identical, spec copies SHA256-identical. Browser proof: a manual drag leaves all five chips `false`; clicking `12M` leaves only `12M` `true`; at 1440 / 1366 / 1280 px the controls are 32 px high with `flex-wrap:nowrap`. One Tier 5 run failed once because earlier C1 lint steps leave a custom range; the lint now selects `All` first for a known baseline, with NO assertion weakened. See issue log 1.17, update log 1.36 / U033, test log 1.31 / TEST-028. |
| 2.96 | 2026-11-07 | CodeBuddy (AI) | **`I121` — §4.2 rev 1.66: C1 period time bar redesigned as ONE dual-handle month-snapped track.** Owner decision 2026-11-07, 10 confirmed decisions. The two separate From / To inputs are replaced by two overlaid native `<input type="range" step="1">` handles on one shared visual track; `data-c1period="from" / "to"` stay, so `state.c1Period`, the windowed `pts`, the rev 1.65 shared Y axis and PNG/Copy are unchanged. Hard magnetic snap comes from `step="1"` (fractional month indices unreachable). One subtle tick per active reporting month (`data-c1month`, `pointer-events:none`), with January year labels and active / near states. Five preset chips `6M`, `12M`, `24M`, `YTD`, `All` with `aria-pressed`; the three month presets anchor to the current `to` index, `YTD` spans January of the as-of year through the as-of month, and `All` spans `[0, N-1]`. An `input` event updates only the track visuals; the existing `change` event performs the ONE full repaint with no animation or debounce. Both handles keep `aria-label` / `aria-valuetext`, a `:focus-visible` outline and a one-month keyboard step. Print hides the interactive track and chips but keeps the period text. **Files:** both spec copies to rev 1.66 (rows 1.60 / 1.28 / 1.64 / 1.65 preserved verbatim), SHA256 `3272B8B0E7E1B49A73AA1888FE44F8D78750760D61853938DD889716D41F518A`, 199,769 bytes, byte-identical; §8.2 assertion 21 extended; `harness-layout/SKILL.md` rev 1.9; `harness-layout/checks/sub.mjs` rev 1.12; `harness-layout/harness.mjs` rev 1.22 (`lintC1TimeBar()`, 14 new Tier 5 checks); `sub/engine/render.js` rev 0.14 (exports `C1_PRESETS` / `c1PresetRange`, rewrites `c1Controls`); `sub/engine/dashboard.css` rev 2.9; `sub/engine/dashboard.js` rev 2.6 (`c1SyncTimeBar`, light `input` listener, chip branch); `sub/test/render.test.mjs` rev 0.15 (+2 tests); `sub/ref/sample-c1-table.html` rev 0.5 review sample generated first; `sub/ref/sample-c1-table-option-a.html` historical note only; standalone HTML rebuilt → **371,888 bytes** on disk (build prints 371,076 UTF-16 code units). **Measured:** pipeline 24/0, render 46/0 (+2 tests), Tier 5 **69 passed / 0 failed / 0 advisory / 1 skipped** (was 55/0/0/1, +14), full Sub harness **2727 / 0 / 0 / 29**, `node --check` clean on six JS files, linter 0 diagnostics, both sample inline scripts parse, spec copies SHA256-identical. See issue log 1.16, update log 1.35 / U032, test log 1.30 / TEST-027. |
| 2.95 | 2026-11-07 | CodeBuddy (AI) | **`I119` — §4.2 rev 1.65: C1 shared Y axis follows the selected period window.** Owner decision: `M` is the maximum of the windowed `data-points` payload (`pts`), filtered by enabled series and the Bars toggle, recomputed immediately on every repaint (period / series / Bars / grain) with no animation or debounce. `niceAxisTicks()`, the 300-unit plot height and all rev 1.64 limits stay unchanged; cumulative values remain ABSOLUTE and are never rebased; NO second Y-axis or separate bar scale is introduced. Real workbooks: 2026-01..2026-10 now yields axis 300 / step 50 / 7 labels / 94.7% fill instead of 6,000 / 4.7% fill. After a period change, chart, `line.sc-grid`, HTML labels, hover / refit metadata and PNG/Copy MUST all represent the same Y-axis scale. Both spec copies updated to rev 1.65 with historical rows 1.60 / 1.28 / 1.64 preserved verbatim; SHA256 `8A7D486443B9A9104CA7CF9B6DD1F86569F87A1B80BA913A4D087F175F8DE6FE`, 194,799 bytes, byte-identical. §8.2 gate row 11 updated. `render.js` rev 0.13; `render.test.mjs` rev 0.14 (+1 test); no `dashboard.js` change. `harness.mjs` rev 1.21 (shared `assertC1Axis()`, data-driven `c1PickAxisProbe()` with SKIP-not-FAIL on unsuitable data, `windowPeak` / `cumByLabel` / `gridScaleMaxDelta`); `checks/sub.mjs` rev 1.11 (five harness-only quality criteria, `axisMinFill: 0.75` is NOT a UI requirement); `SKILL.md` rev 1.8. Option B sample rev 0.4 documentation only (already window-based); Option A sample header note only, preserved as a pre-rev-1.65 historical baseline. Standalone HTML rebuilt → **360,819 bytes**. **`I120`** opened as `DEFERRED_STUDY` for separate bar scaling: the §4.2 scale-mode guardrail is a documented requirement that remains OUTSTANDING and unimplemented; `DEFERRED_STUDY` means postponed pending technical investigation and a decision, distinct from `DEFERRED_REVIEW`. **Measured:** pipeline 24/0, render 44/0, Tier 5 55/0/0/1, full Sub harness 2093/0/0/29, `node --check` clean, linter 0, spec copies SHA256-identical. See issue log 1.15, update log 1.34 / U031, test log 1.29 / TEST-026. |
| 2.94 | 2026-11-07 | CodeBuddy (AI) | **`I118` — §4.2 rev 1.64 C1 dynamic Y tick standard.** Owner decision: the Y-axis maximum MUST be adjusted to the values shown, the 300-unit chart area height MUST stay fixed, and curve / bars / areas / dots MUST re-scale from that one maximum. Formal rule: at most **seven intervals** (min ~40 px spacing over 300 units) and at most **eight labels**, steps from the standard nice-number sequence `{1, 2, 2.5, 5} × 10^k` with step >= 1, and **dynamic ticks generated from the same `data-c1meta` payload** as the chart. Pick the smallest step with `ceil(M / s) <= 7`; `yMax = ceil(M / s) × s`; `M` = visible-series maximum. Real workbooks: 5,955 → 6,000 → 7 labels / 50 px / 99.25% fill (was 8,000 / 5 labels / 74.4%). Governance: rev 1.60's fixed-five-tick count is superseded by a NEW spec revision 1.64 appended to both copies; historical rev 1.60 and 1.28 rows are preserved verbatim; the 2026-10-25 body clause forbidding any rounded-up y-max is also superseded while its full-height intent stays normative. Both spec copies were re-synced byte-identical from the root copy (four drifted clauses restored), SHA256 `D984C5A51CAACC29100A20A9BAFC7A5C7B4A2D1B97C39481ED3733BE7C2C8F29`. **§8.2 gate row 11 updated** to the dynamic rule. Files: both spec copies; `harness-layout/harness.mjs` 1.20; `harness-layout/checks/sub.mjs` 1.10; `harness-layout/SKILL.md` 1.7; `engine/render.js` 0.12; `engine/dashboard.js` 2.5; `test/render.test.mjs` 0.13; `sub/ref/sample-c1-table.html` 0.3; three logs; standalone HTML rebuilt → **359,787 bytes**. **Verified:** pipeline 24/0, render 43/0, Tier 5 **47 passed / 0 failed / 0 advisory / 1 skipped**, full Sub harness **2085 / 0 / 0 / 29**. See issue log 1.14, update log 1.33 / U030, test log 1.28 / TEST-025. |
| 2.93 | 2026-11-06 | CodeBuddy (AI) | **I117 — four owner-reported C1 Schedule Performance fixes.** (1) The side unit caption reads `Documents` (spec §4.2 rev 1.60 allows the equivalent measure name — no spec revision needed). (2) New exported `niceAxisMax()` rounds the Y-axis maximum UP to a nice step (quarter step = smallest of 1 / 2 / 2.5 / 5 × 10^k covering `max / 4`); the real workbooks (raw maximum 5,955) now give axis 8,000 and ticks 0 / 2000 / 4000 / 6000 / 8000 instead of 1533 / 3067 / 4600 / 6134. (3) The rotated bar value uses `text-anchor="start"` + `dominant-baseline="central"` anchored 4 px above the bar top, so the whole value sits above the bar. (4) Each month centres its VISIBLE (non-zero) bars on the band centre — owner decision: centring over fixed slots, because future months lack actuals; series order and colour classes are unchanged so colours stay stable. `render.js` rev 0.11, `render.test.mjs` rev 0.12 (caption assertion updated + one I117 test), standalone HTML rebuilt → **356,153 bytes** on disk. **Verified:** pipeline 24/0, render 42/0. See issue log 1.13, update log 1.32 / U029, test log 1.27 / TEST-024. |
| 2.92 | 2026-11-06 | CodeBuddy (AI) | **I-96 windowing check fixed — supersedes the "3 failures, not fixed" note in 2.91.** Root cause is a shared-harness fault, not a dashboard defect. Since I-112 made pagination take precedence on large tables, the probe's `#vCnt` trigger (16,393 rows) had no windowed table to measure and fell back to a header fragment with no `<tbody>`. `harness-layout/harness.mjs` rev 1.19 now requires a real windowed table with spacer rows and skips with a clear reason. No engine file changed, so no rebuild was needed. **Verified:** full harness **2082 passed / 0 failed / 0 advisory / 29 skipped**; pipeline 24/0, render 41/0, Tier 5 44/0/0/1; MDL Tier 4 I-96 4/4 PASS; `node --check` clean. See test log 1.26 / TEST-023, update log U028. |
| 2.91 | 2026-11-06 | CodeBuddy (AI) | **§4.2 rev 1.63 — Option B attached-table interaction promoted into the production build.** Both byte-identical UI spec copies gained the normative §4.2 *Attached-table interaction (C1 only)* clause (four tokenised `<linearGradient>` defs and `<path class="sc-area">` fills, one hidden `.sc-hover-band` at `W / N`, `data-c1col` on every month `<th>` and `<td>`, two-way chart / table column sync, chart-only `.chart-tip`, token-resolved PNG / Copy with transient hover state stripped) and the §4.6 hidden-window ARIA and touch clauses. `render.js` rev 0.10, `dashboard.css` rev 2.8 and `dashboard.js` rev 2.4 implement it; `render.test.mjs` rev 0.11, `checks/sub.mjs` rev 1.9 and `harness.mjs` rev 1.18 assert it. `build/standalone.mjs` line 53 now strips trailing whitespace from the pre-block slice, so repeated rebuilds are identical (two runs both report 352,969 characters; the marker indent is 2 spaces instead of 254). Both review samples relabelled: `sub/ref/sample-c1-table.html` is Option B adopted, `sub/ref/sample-c1-table-option-a.html` is the Option A pre-rev-1.63 baseline. **Verified:** pipeline 24/0, render 41/0, Tier 5 44 passed / 0 failed / 0 advisory / 1 skipped, full harness 2083 passed / 3 failed / 0 advisory / 28 skipped (3 I-96 windowing failures, not fixed), `node --check` clean on 7 files, both spec copies SHA256-identical, standalone HTML 352,969 characters / 353,702 bytes. Wave 19 gains **T19.2** and §8.2 gate row 11 cites rev 1.63. |
| 2.66 | 2026-11-02 | CodeBuddy (AI) | Ran the shared layout harness (Tiers 3, 4b, 5, 6) against the Sub dashboard and resolved all 6 flagged gaps (**I093–I098**, issue log 0.81 / 0.82). **I093** (§3.5) — the warnings shell had no `id="errBanner"`, so the harness could not find the banner although it rendered correctly; the id was added to the standalone HTML, outside the STANDALONE block so rebuilds keep it. **I095 / I096** (real defect) — `syncWidth()` in `engine/dashboard.js` re-fitted every column to the container whenever the column sum differed from the available width, so a resize drag was scaled straight back down and did not stick (~10 px per drag); the fit pass is now gated on a CONTAINER width change (`lastAvail`), with the first pass still fitting on load. **I094** (harness fault, not a product defect) — the filter round-trip deselected every discipline, selected one, and never restored "all", so the status-bar check read the FILTERED total against the unfiltered 7631; it now restores "all disciplines", matching the select branch. **I097 / I098** (harness fault) — the C2 charts (Submission Flow, Delay) also emit `.sc-ref-start` / `.sc-ref-today`, so the unscoped selector counted 2 where 1 was expected; the selectors are now scoped to the C1 panel (`.scurve .sc-ref-start` / `.scurve .sc-ref-today`); not a regression of I036. `node build/standalone.mjs` re-run → 288,145 bytes. Harness result: **222 passed, 0 failed, 0 advisory warnings, 27 skipped** (was 216 passed / 6 failed). |
| 2.74 | 2026-11-03 | CodeBuddy (AI) | Fixed **I105** — owner request: add Start/Today labels to the C2 Stacked and Delay charts. Both `c2StackedSVG` and `c2DelaySVG` now push rotated `.sc-ref-lbl-start` / `.sc-ref-lbl-today` text (`Start · <month>` / `Today · <month>`), mirroring the C1 S-curve; the CSS classes already existed and reuse the line colours (`--danger` / `--slate`), so no CSS change was needed. Guarded by a new render test asserting both SVGs expose the two labels with the month. Render 26/0, pipeline 24/0, standalone HTML rebuilt → 312,826 bytes. |
| 2.75 | 2026-11-03 | CodeBuddy (AI) | Fixed **I106** — owner: list all past months in the C3 filter even when submissions are zero, and fix the C3 hover windows. `c3.months` now spans project start → as-of, so empty months are selectable (and their Total Plan visible). Both C3 cards' hover windows are now §4.6-compliant (tokenised `c3-*` swatch rows + `Total` footer), and the C3 harness board is `ctL`-guarded. The summary stacked bar got the same treatment. One render test hardened to pick a data-bearing month. Render 28/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 314,597 bytes. |
| 2.76 | 2026-11-03 | CodeBuddy (AI) | Fixed **I107** — owner: separate the Submittals submission-history fields into columns, dynamically, and add a month filter. The CSV export now uses six base columns plus N dynamic five-column groups per submission (N = max submissions per document), only in the export; the dashboard toggle design is unchanged. A month `<select>` filters the panel to documents with a submission in that month and limits the expanded history; a cumulative "Total as-of {month}" summary counts submissions from project start through the month. `buildSubmittalsCsv` added and unit-tested. Render 31/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 318,209 bytes. |
| 2.77 | 2026-11-03 | CodeBuddy (AI) | Fixed **I108** — owner: the Submittals panel summary must sit below the title with the controls below it, and the spec must allow an optional subtitle. The spec §4 "No explanatory subtitles" is now "Optional panel summary (subtitle)": a panel may show a compact data summary (counts / totals) directly under the title, on its own line above the control row; long explanation stays in the Help modal. The Submittals panel now emits the summary inside a `.panel-summary` block before `.table-tools`; `.panel-summary` + `.panel-summary .summary` styles added. One render test added. Render 32/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 318,547 bytes. |
| 2.78 | 2026-11-03 | CodeBuddy (AI) | Fixed **I109** — owner: the Submittals subtitle must match the Forward/Overdue panel's gap and edge alignment. The spec §4 "Optional panel summary (subtitle)" now defines the normative layout: the summary sits in `.panel-body` before the `.c-card`, aligned to the content edge (no extra indent), using the `.note` style (`margin:6px 0`, `font-size:13px`, `line-height:1.5`, `color:var(--text2)`), ≈16 px below the title. The Submittals panel now emits `.panel-summary` before the `.c-card`; `.panel-summary` CSS matches `.note`. One render test added. Render 33/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 318,697 bytes. |
| 2.79 | 2026-11-03 | CodeBuddy (AI) | Fixed **I110** — owner: the Validation summary text must sit below the title (above the vchips) and token names must be standardized. The panel now emits the summary as a `.note` subtitle under the title, before the v-summary row (matches I108/I109). The vchips use the project-local semantic tokens; three tokens the UI spec did not define (`--danger-bg`, `--warning-bg`, `--warning-ink`) were added to `:root` and all four themes, info background reuses `--tag-bg`, and `.status-bar` text reuses `--surface3`. One render test added. Render 34/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 319,239 bytes. |
| 2.80 | 2026-11-04 | CodeBuddy (AI) | Fixed **I111** — owner: the Submittals month filter stopped at the latest submission month and never offered the as-of month. The filter now spans project start → as-of (like C3 I106), so the as-of month and any zero-submission months are selectable; an empty month shows "No documents match". One render test added. Render 35/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 319,959 bytes. |
| 2.81 | 2026-11-04 | CodeBuddy (AI) | Fixed **I112** — owner: Validation Issues table. Moved the meta to a panel-level `.note` under the page title; gave the Issues card a top tool cluster (page controls left, error-code filter + CSV + Columns right); added a panel-local error-code filter (Issues only) and 200-row pagination at the top (only the current page is materialised); CSV exports the full filtered set via `buildIssueCsv`. `table()` gained `subtitle`/`filter`/`pageSize`/`page`; both UI spec copies updated (§4.3 200/page pagination at top; panel-level subtitle + top tool cluster). Two render tests added/updated. Render 37/0, pipeline 24/0, Tier 6 1452/0/0, HTML rebuilt → 325,674 bytes. |
| 2.82 | 2026-11-04 | CodeBuddy (AI) | **I112 follow-up (sample review)** — confirmed final layout: panel-level meta note, left-aligned "Issues" title, top page controls, right-aligned code filter + CSV + Columns. Updated `render.js` (top pager group), `dashboard.css` (`.pg-left`/`.pg-right` groups), both UI spec copies, and the render tests; removed the bottom pager. Rebuilt. |
| 2.83 | 2026-11-04 | CodeBuddy (AI) | **I112 alignment fix (browser review)** — real build centred the "Issues" title and tool cluster. Root cause: `.table-head` declared after `.table-head--stack` (equal specificity) won with `align-items:center`. Changed to the compound selector `.table-head.table-head--stack` (`align-items:stretch; justify-content:flex-start`), so the title is left aligned and `.pg-right` (`margin-left:auto`) pushes the code filter + CSV + Columns to the right edge. Rebuilt → 325,674 bytes. |
| 2.84 | 2026-11-05 | CodeBuddy (AI) | **I113 / I114 / I115 first fix (Validation page)** — I113: the Issues ⤓ CSV button never downloaded (module-scoped `buildIssueCsv` referenced out-of-scope `lastIssueExport`/`state` and threw); hoisted `lastIssueExport` to module scope and captured the column set at render time. I114/I115: **incorrectly** attributed to scroll reset and filter visibility; corrected in 2.85. Render 37/0, pipeline 24/0, Tier 6 1452/0/0, rebuilt → 325,993 bytes. |
| 2.85 | 2026-11-05 | CodeBuddy (AI) | **I114 / I115 corrected after the owner reported the same failures again** — real causes: pager buttons carried `data-page="prev"\|"next"` (the sidebar nav attribute), so the delegated click handler set `state.page='prev'` and `render.js` fell back to Overview; and the bare `data-vcode` attribute made `dataset.vcode === ""`, leaving the filter `change` branch dead. Fixes: pager attribute renamed to `data-pg`, nav handler whitelists real page names via `NAV_PAGES`, and the filter branch uses `hasAttribute('data-vcode')`. Also added an I112 regression assertion that pager buttons must not use `data-page`, and aligned the review sample's selectors. **Verified in a real browser (Playwright)**: Next/Prev stay on `Validation` (page 1→2→1), V-26 → 7,357 issues, V-29 → 20 rows, ALL → 16,393, CSV downloads `issue-table.csv`, no page errors. Render 37/0, pipeline 24/0, Tier 6 1452/0/0, rebuilt → 326,167 bytes. |
| 2.86 | 2026-11-05 | CodeBuddy (AI) | **Close-out reconciliation of the I112–I115 thread** — docs only. Both UI spec copies gained the missing revision rows **1.57** (I112: §4.3 200/page pagination at the top, §4.5 Validation stacked layout) and **1.58** (I113/I114/I115: §4.3 *Pagination control behaviour*, §4.5 *Tool-cluster controls are local*), plus the corresponding normative body rules so the revision summaries are backed by text. Recorded the approved rewrite of `sub/ref/sample-issues-layout.html` (spec-faithful split header, panel-level meta, top tool cluster) and the earlier git commit/push of the I112 work (`351a67b`). Issue-log Status Summary recounted to 115 rows / 113 `RESOLVED` / 2 `WONT_IMPLEMENT`. Final build 326,167 bytes; render 37/0, pipeline 24/0, Tier 6 1452/0/0. |
| 2.87 | 2026-11-05 | CodeBuddy (AI) | **C1 S-curve attached table — plan recorded, docs only.** UI spec §4.2 rev 1.59 added the normative, universal **S-curve attached table** clause (§0 vocabulary, §8.2 assertion 21); both UI spec copies are byte-identical. This workplan records the C1 work in §4.3, Wave 19, task **T19.1** (🔷 PLANNED) and §8.2 gate row 11. Contract: one `.c1-grid` CSS grid with `--c1-gutter:104px` / `--c1-cols:N` tracks and `column-gap:0`; one `<svg role="img">` in `.c1-plot` spanning columns 2..-1, `xc(i)=(i+0.5)*W/N`, and a `ResizeObserver` on `.c1-plot` (§3.4.1); one native `<table>` (Option B) in one spanning grid item with `<caption>`, `<colgroup>`, `<thead>`, `<tbody>`, `scope` and `table-layout:fixed`; ARIA table roles and `display:contents` forbidden. Metric rows come from data; no row set is fixed. Static and script-rebuilt cells share one structure. Borders are the panel edge plus one `.sc-board`; no third wrapper (§4.1, I068). Labels use `MMM YYYY`, `Reporting Month` sits in the corner cell, rules are 1 px light, Start and Today lines stay, and the as-of subtitle is omitted. A wide period scrolls inside the board; print shows the full grid. PNG/Copy rebuild the table as native SVG `<rect>` / `<text>` following C3 `c3CardToSvg`, with no `<foreignObject>`; `aria-describedby` links to `.chart-tip` only (§4.6). The attached table is not a `.ds-table`, so §4.3 and §7.2.15 do not apply. **CSV decision:** no `⤓ CSV` for this attached table, because §4 scopes CSV to `.ds-table`. Logged as **I116** (`APPROVED`, Wave 19, T19.1) in `sub/log/issue_log.md` rev 1.07. No engine, build, spec, sample or harness file changed in this step. |
| 2.88 | 2026-11-06 | CodeBuddy (AI) | **I116 / T19.1 built — C1 S-curve now carries one native attached table.** `render.js`: added the exported `c1PlotSvg()` so one curve renderer serves the static HTML and the width refit; rewrote `schedulePerformance()` to emit one `.scurve.sc-board` with the controls, one `.c1-grid`, a `.c1-plot` SVG, one native `<table>` (`<caption>`, `<colgroup>`, `<thead>`, `<tbody>`, `scope`) and `.chart-tip`. Metric rows come from the visible series and the point keys, not a fixed row set. The hover window re-reads `data-points` / `data-geo` after a refit, and control clicks no longer open it. `dashboard.css`: the grid, native table, rotated month heads and print rules. `dashboard.js`: `c1Refit()` plus a `ResizeObserver` on `.c1-plot` (window / `visualViewport` fallback) rewrites `data-geo.W`, every `data-points[].cx`, `--c1-cols` and `<colgroup>`; `c1BoardToSvg()` rebuilds the board as one native SVG including the table, with no `<foreignObject>`, so PNG and Copy include it. C1 Y ticks use the new `.c1-ytick` class so the C3 tick count stays at 10. **Owner decision 2026-11-06:** the whole S-curve must stay visible inside the card, so the curve scales through its `viewBox` with no `min-width` and no horizontal scroll. This departs from the §3.4.1 / §4.2 rev 1.59 phrase "A wide period scrolls inside the board"; the UI spec text was not changed in this step and needs its own revision (new item). Two render tests added (native table structure; refit X alignment). **Verified:** render **39/0**, pipeline **24/0**, standalone HTML rebuilt → **341,107 bytes**. Still open: §8.2 assertion 21 needs the layout-harness and real-browser check; no harness, spec or sample file changed in this step. |
| 2.90 | 2026-11-06 | CodeBuddy (AI) | **§4.2 rev 1.62 — conditional Legend Placement & Table Attachment Rule, atomic change.** Owner decision 1 of 2026-11-06 (in-SVG bottom legend) is formally superseded **for attached-table panels only**: where a `.c1-grid` renders a native `<table>` whose `<thead>` month cells are the shared X labels, the in-SVG legend MUST sit above the plot and the plot bottom MUST touch the `<thead>` with zero intervening elements; other §4.2 charts keep the bottom legend (`SHOULD`). Trigger is C1-only — C2, C3, C4 and MDL are explicitly out of scope; HTML/toolbar legends remain excluded so PNG/Copy fidelity holds. Both byte-identical spec copies gained rev **1.62** (rev 1.61's four-series / `floor(W / 132)` wrapped-row detail retained for both branches; the inclined-X-label bottom-padding clause scoped to the bottom-legend branch; §4.2 grid contract and §8.2 assertion 21 extended). `render.js` rev 0.9: `c1PlotSvg()` now sets `yTop = legendH`, `yBot = yTop + plotH`, `H = yBot` and places legend rows at `14 + row*18`; all Y coordinates, `data-geo`, static Y ticks and `.chart-snap` follow. `dashboard.js` `c1Refit()` refreshes the reused `.chart-snap` node's `y1`/`y2` because `yTop` is now legend-row dependent. `render.test.mjs` rev 0.10 asserts `yTop > 0`, `H === yBot`, a legend row above `yTop` and `y2 - y1 === 300`. `checks/sub.mjs` rev 1.8 adds `c1.legendAbovePlot`; `harness.mjs` rev 1.17 measures `legendAbovePlot` and compares `headTopDelta` to the last grid line (the plot X axis) rather than the SVG box bottom. `SKILL.md` rev 1.4, gate row 11 and the §4.3 live design statement re-synced. Standalone HTML rebuilt; `npm test` and a fresh Tier 5 run recorded in `test_log.md`. |
| 2.89 | 2026-11-06 | CodeBuddy (AI) | **I116 / T19.1 closed out — §4.2 rev 1.60 and the layout-harness Tier 5 gate passed.** Both UI spec copies (root + `harness-layout/spec/`) gained a normative §4.2 **Y axis contract** (one vertical `sc-yaxis-line` at `x=0`, five Y ticks and a rotated side unit caption `Cumulative documents`) and a rewritten **Fallback, reflow and print** clause that resolves the former "A wide period MUST scroll inside the chart board" text: the whole curve stays visible in the board at every width, with no `min-width` and no horizontal scrollbar, and the `ResizeObserver` keeps `width`/`height`, `viewBox`, `data-geo.W`, every `data-points[].cx`, `--c1-cols` and `<colgroup>` in sync so `preserveAspectRatio="xMidYMid meet"` cannot letterbox the plot. §8.2 assertion 21 and gate row 11 now cover the Y axis, `<thead>` adjacency, no separate SVG X labels, no-scroll fitting and alignment after a period-window change. Both spec copies are byte-identical. Owner decision 2026-11-06 kept the legend in-SVG at the bottom. Engine fixes: `render.js` emits the Y-axis line, drops `.sc-asof` and uses the `Cumulative documents` caption; `dashboard.css` rotates `.c1-ycap`, adds the 1 px axis rule and visually hides the required `<caption>`; `dashboard.js` synchronises `width`/`height` with the `viewBox` in `c1Refit()`, exports the rotated caption and no longer emits the hidden caption as a stray `<text>`. Root cause: a stale static `1426 x 324` attribute pair against a refitted `928 x 342` `viewBox` forced `scale:0.6165` and a `177.9 px` letterbox inset; the fix yields `scale:1, inset:0`. **Verified:** Tier 5 **34 passed / 0 failed / 0 warnings / 1 skipped**; `npm test` pipeline **24/0** and render **40/0**; standalone HTML rebuilt → **342,492 bytes**. The I116 closure item for §8.2 assertion 21 / gate row 11 is ticked and the no-scroll spec deviation is resolved. |
| 2.73 | 2026-11-03 | CodeBuddy (AI) | Fixed **I103** and **I104** — owner report: the C2 Delay hover window "is not shown up". A Playwright probe proved the window opened only on the ≈7.7 px dots (element mode; §4.6 forbids dead zones) with pre-§4.6 content and a hard-coded hex. The Delay view is now nearest-datum (`data-points`/`data-geo` + snap line, tokenised `--color-c2delay`, exported `c2DelayTipHtml` with a swatch row and a "Docs in mean" footer). Harness blind spots fixed: the in-page switch sweep re-queries stable CSS paths per click (the old handle collection detached on the first repaint, so only the first switch per page was ever tested), every state is tested in isolation and restored, coverage runs per state, and `nearest` asserts payload + empty-area reveal (`elementViews` exempts the funnel). The working sweep exposed **I104** — the Funnel board returned no `.chart-tip` (`I100` class) and stuck — fixed with per-stage `data-tip` windows; the C4 Age-buckets bars also gained `data-tip` rows. Negative test: 10 FAIL on the unfixed build. Render 25/0, pipeline 24/0, Tier 6 1426/0/0, full harness 1562/0/0 with 27 skipped, HTML rebuilt → 311,494 bytes. |
| 2.72 | 2026-11-03 | CodeBuddy (AI) | Fixed **I102** — the C1 hover window now follows §4.6, after the owner approved the real-data sample (`sub/ref/sample-c1-hover.html`). Body rows are `swatch · label · value` with tokenised swatches; the forecast per-period count is shown (it was computed and drawn as a bar but never put into `data-points`); the footer carries the owner's A+B summary (`Actual Σ N` / `% of plan · N ahead/behind`). Hidden series drop their rows via `data-c1meta`; a projected forecast (no MDL forecast dates) is labelled and shows an em dash. Actual Resub got `--color-actualresub:#c026d3` — bar, line and dot follow it, so the on-chart series changed too. Harness: `ctL: true` on the C1 entry, assertion label made series-generic. Render 24/0, pipeline 24/0, Tier 6 323/0, HTML rebuilt → 306,808 bytes. |
| 2.71 | 2026-11-02 | CodeBuddy (AI) | Fixed **I101** — the Tier 6 §4.6 hover guard could not detect a host that never binds. `lintHoverWindow` discovers hosts by `[aria-describedby]`, and `bindChartHover` sets that attribute only after it finds the window, so the unbound KPI cards were never checked at all (I100). New coverage pass in `harness-layout/harness.mjs`: per configured `hover.boards` / `hover.kpi` selector on every view, count the hosts present and require every one to be bound ("N of M"); plus a final assertion that each configured selector appeared on at least one view. Negative test proves the check works: with the KPI `.chart-tip` stripped from the built HTML, Tier 6 reports 2 FAIL (KPI card 0 of 6 Overview, 0 of 8 Analytical); restored, 321/0. The harness needs a local server at 127.0.0.1:8765 over `sub/` (config `pageUrl`). |
| 2.70 | 2026-11-02 | CodeBuddy (AI) | Fixed **I100** — the KPI card hover window never opened; only the cursor changed (owner report). The cards carried `data-tip` but no `.chart-tip` element, and `bindChartHover` returns early when a root has no `.chart-tip`, so nothing was ever bound; `.kpi-card{cursor:help}` still applied. Added the window element to `card()` and to the hand-written "Documents Submitted / In Plan" card, and gave the focus branch a fallback to the root (a KPI card carries `data-tip` on itself, not on a descendant). New render test guards every KPI card. Render 23/0, pipeline 24/0; HTML rebuilt → 302,665 bytes. Harness gap: Tier 6 discovers hosts by `aria-describedby`, so a card that never binds is invisible to it — an expected-host-count assertion is still needed. |
| 2.69 | 2026-11-02 | CodeBuddy (AI) | Verified after the owner added the `V-34` / `V-35` rows to both `Code` sheets. Pipeline **24/0**, render **22/0**. Live workbooks: 14 codes raised, none undefined, `W-CODE-MISSING` silent; `V-35` fires on 2 documents; both C3 donuts total 190. HTML rebuilt → 302,125 bytes. Owner follow-up: the `V-34` Group cell still reads `Referential`, not `Data quality`. |
| 2.68 | 2026-11-02 | CodeBuddy (AI) | **I099 fixed** on the owner's decision ("add no outcome, and raise errors — this is a data quality issue"). Two halves. **Donut:** the All-months Approval donut gained a **"No Outcome"** segment (grey, `.c3-no`), so a document that is neither open under review nor carrying an approval code is visible instead of vanishing; `c3Metrics` returns `noOutcome`, `c3Totals` sums it, and both rings now total the same distinct-document count. A single month is unchanged — it shows that month's activity, and a row with no approval is not an approval event. **Error:** new code **`V-35`** (Group `Data quality`, Severity `Error`), raised once per document on its latest submission row when the document carries no approval code and is not open under review; the outcome codes come from the Submittal Log `Code` sheet. Today it fires on 2 documents (`131236-WIL21-CL-M-0007` log row 113, `131236-WNS03-DR-P-6050` log row 205). Files: `engine/render.js`, `engine/pipeline.js`, `engine/dashboard.css`, both test files. **Add the `V-35` row to the Submittal Log `Code` sheet (columns K–N).** |
| 2.67 | 2026-11-02 | CodeBuddy (AI) | Owner instruction: tests read the actual files, never a remembered number. `test/pipeline.test.mjs` gained `rawPlannedRows()`, `rawSubmissionRows()` and `rawOrphanCount()`, which scan the raw sheet cells; every workbook row-total assertion now compares the model against the file. `test/render.test.mjs` derives the submissions KPI and the active-set count, and gained `globalThis.window` / `globalThis.document` stubs (approved) that unmasked 10 tests failing since revision 0.62. Owner instruction: report every code the Code sheets do not define — new **`W-CODE-MISSING`** warning names each code with no row (or an empty Rule cell) and says to add it to BOTH workbooks. **`V-34`** re-grouped to **`Data quality`**. **I099** logged and unfixed: the C3 Pie view Submissions donut totals 190 against the Approval donut's 188 (two documents carry `TO Check` and a blank Approval Status, so they land in no approval segment). Results: pipeline 23/0, render 20/1. HTML rebuilt → 298,592 bytes. |
| 2.66 | 2026-11-02 | CodeBuddy (AI) | Closed eight pending issues from owner review. **I026** — the pipeline no longer raises `V-01` on a Master Document List row (decision D33 gives a blank MDL `Document No.` to MDL); the Submittal Log keeps its own `V-01`, and the Validation meta line states the rule. **I027 / I028** — new **`V-34`** (Referential, Warning): a planned row carries an `Actual 1st Issue Date` while the Submittal Log holds no row for that `Document No.`, plus the aggregated banner warning **`W-MDL-LOG-MISMATCH`** and detail rows in the Validation list; `Actual 1st Issue Date` is now an *optional* MDL field (`mdl.optionalFields`), so a workbook without the column still loads. **I029** — `xlsx-reader.js` records every formula cell, `codeIssue` marks a cached value, and `W-CACHED-VALUE` reports one warning per source and field. **I030** — confirmed already covered: an approval code in `Submission Status` is outside the Code-sheet domain and raises `V-07` (a regression test now guards it). **I045** — confirmed already fixed in both the engine and the standalone HTML (`document` click listener closes every floating panel before the button guard). **I046** — the C3 Breakdown drops the `Total Plan` column and metric row in the submitter view and shows a note; the discipline view keeps it. **I020** — each dark theme now sets `--line` and `--soft`. Files: `engine/pipeline.js`, `engine/render.js`, `engine/xlsx-reader.js`, `engine/dashboard.css`, `config/pipeline_contract.json`, `test/pipeline.test.mjs`, `test/render.test.mjs`. Built HTML outputs must be regenerated. |
| 2.65 | 2026-11-01 | CodeBuddy (AI) | Added a §4.6 hover-window regression guard to the shared layout harness: new **Tier 6** in `harness-layout/harness.mjs` (`lintHoverWindow` + dispatch) and a `hover` config block in `harness-layout/checks/sub.mjs`. It asserts, per chart board (C1–C4) and KPI card, the focusable host + `aria-describedby` → `role="tooltip"` window, the `cursor:crosshair`/`help` affordance, the `.chart-snap` line on nearest charts, and that a hover/tap reveals the window (which hides on pointer-leave); the C2 `.ct-l` swatch+label grouping is guarded where configured. Closes harness issue I002 and prevents the I092 C2 defect from silently regressing. |
| 2.64 | 2026-11-01 | CodeBuddy (AI) | Follow-up fix **I092** (issue log 0.80) — C2 hover window not per spec §4.6. Added `.ct-l` label-group class + `align-items:center` on `.chart-tip-row` and wrapped the C2 swatch + label in `.ct-l` so swatch and label stay grouped (value on the right); set `role="tooltip"` on the window in the shared `bindChartHover` (benefits every chart and KPI card). The C2 swatch still uses a hard-coded hex from `c2Color()`; full tokenization of C2 status colours is a separate, larger task. |
| 2.63 | 2026-11-01 | CodeBuddy (AI) | Completed **T-D3 / T-D4 / T-D5** of the hover floating-window work. T-D3 replaced every native `<title>` (C3 bar segments, C3 donut arcs, C4 scatter, C2 Delay) with the shared `.chart-tip` driven by per-element `data-tip` (**I090 resolved**). T-D4 gave every KPI card a below-card `.chart-tip` with Purpose / Data source / Calculation from `KPI_META` (**I091 resolved**). T-D5 added `cursor:crosshair` affordance (**I080**), focusable boards + `aria-describedby` + show-on-focus (**I081**), a touch tap-to-show variant (**I082**), an opacity-only transition with the update-on-change guard (**I085 / I086**), a unified `.chart-tip-foot` (**I084**), and `overflow:visible` on chart hosts / ancestors (**I088**). The delegated `bindChartHover` now supports nearest-datum and element modes plus below-card placement. All hover-window issues I080–I091 are resolved. |
| 2.62 | 2026-11-01 | CodeBuddy (AI) | Completed **T-D1** — extracted the delegated `bindChartHover` binder, renamed `.scurve-tip` / `.c2-tip` → `.chart-tip`, unified `.chart-snap`, and renamed inner classes. C2 dark tip removed (**I089 resolved**); I086 update-on-change guard added (opacity transition pending T-D5). The old duplicated C1 / C2 hover blocks were removed. |
| 2.61 | 2026-11-01 | CodeBuddy (AI) | Resolved I083 — removed three duplicate series colour hues in `sub/engine/dashboard.css` (app=actual green, awc=plan blue, nap=forecast amber); reassigned app→lime `#65a30d`, awc→cyan `#0891b2`, nap→pink `#db2777`; aligned `sub/ref/sample-hover.html` to the same palette. Built HTML outputs to be regenerated. |
| 2.60 | 2026-11-01 | CodeBuddy (AI) | Recorded review decisions on hover-window issues: I082 touch variant REQUIRED (no desktop-only fallback); I090 C3 / C4 confirmed to adopt the floating window (native `<title>` not accepted — removed the open decision from §4.11); I083 action assigned — verify the live token set and remove duplicate hues. Docs only; no dashboard code changed. |
| 2.59 | 2026-11-01 | CodeBuddy (AI) | Drafted the **Chart hover floating window** standard. UI spec §4.6 (rev 1.50) replaces the per-chart RECOMMENDED hover note with one normative component contract (`.chart-tip` / `.chart-snap`) covering all chart boards (C1–C4) and KPI cards: tokenized visual contract, header/body/footer layout with unique series tokens, 4-edge clamping, below-card KPI variant, `cursor:crosshair` affordance, required touch variant, optional snap line, `data-points`/`data-geo` plumbing, opacity-only motion with update-on-change, accessibility (focusable board + `aria-describedby`), `overflow:visible` containers, and a single delegated binder. Both spec copies re-synced. Workplan §4.11 records the implementation plan and current divergence (C2 dark tip, C3/C4 native `<title>`, KPI no window). Issues I080–I091 logged. Review sample `sub/ref/sample-hover.html`. For review. |
| 2.58 | 2026-10-31 | CodeBuddy (AI) | Removed the **C5 Forward and Overdue** panel from the Analytical page (engine `render.js` `analytics()`) because it duplicated the dedicated **Forward and Overdue** side-menu page (§4.8). The `forwardAndOverdue` view is retained and is now reached only via the side menu. The Analytical page now carries a single combined chart (C4 Turnaround & Aging) in the shared content grid plus the Bottleneck KPI strip. §4.8/§4.9 and the D6/D9 regrouping notes updated; standalone HTML rebuilt. |
| 2.57 | 2026-10-30 | CodeBuddy (AI) | Refined the Analytical page Bottleneck KPI strip per owner review (issue I079). Dropped *Overdue* and *Look-ahead* from the strip because the C5 card on the same page already covers them (no duplication). Five live cards are now distinct bottleneck lenses, each sourced from the Submission Log against `asOf`: **Long-due (aging SUR)** buckets <30 / 30–60 / 60–90 / >90 days **past each record's target return date** (replacing the earlier `asOf − submissionDate` age basis); **Rework Rate** = resubmitted ÷ total submissions (%); **Avg Review Cycle** = mean(actualReturnDate − submissionDate) per record where both dates exist; **Avg Approval Cycle** = mean(firstApprovalDate − firstSubmissionDate) per document (firstApprovalDate derived from first AWC/APC status, firstSubmissionDate = earliest submissionDate per document); **Avg Review Delay** = mean(delayDays), already implemented (view.kpis.averageDelay). Required Review FTE remains deferred with §4.10. Data-source / calculation table added to workplan §4.9; issue log 0.74. |
| 2.56 | 2026-10-30 | CodeBuddy (AI) | Corrected the I077 table-border fix per owner review: the table's own `.ds-split` border must be the single external border, not the card's. Replaced `.c-card .ds-split{border:0}` with `.c-card:has(.ds-split){border:0}` (engine + standalone CSS); now every table keeps its border and any card wrapping a table drops its own border (no double border). All eight data tables show one clear external border. Issue log 0.73; spec §4 gained a normative note (revision 1.49). |
| 2.55 | 2026-10-30 | CodeBuddy (AI) | Fixed table external-border inconsistency (I077): Submittals and the C3 Breakdown summary rendered a bare `.ds-split` border instead of living in a `.c-card` (the §4 card contract says every table + its controls share one card, which supplies the single border). Wrapped both in `.c-card` (engine `render.js` + standalone HTML); `.c-card .ds-split{border:0}` now removes the redundant table border so all eight data tables share one border model. Issue log 0.72. |
| 2.54 | 2026-10-30 | CodeBuddy (AI) | Fixed table-corner non-compliance (I076): six `.ds-split` tables inside `.c-card` (C2 per-discipline, Validation Rules + Issues, Forward and Overdue ×3) rendered square corners because `.c-card .ds-split{border-radius:0}` flattened the base 10 px radius. Removed `border-radius:0` so card tables keep rounded corners while the card still supplies the only border. Audit: Submittals and C3 per-card tables were already compliant. UI spec §4 gained a normative note (root + harness, revision 1.48); issue log 0.71. Standalone HTML updated. |
| 2.53 | 2026-10-30 | CodeBuddy (AI) | Fixed a panel-chrome regression on the Forward and Overdue page (I075): `forwardAndOverdue` returned a bare `.c-card`, so the page lost the §4 edge border and title (the page renderer does not wrap views; only `activePanel()` emits them). Wrapped the view in `activePanel('Forward and Overdue', …)`, matching the old `coverage` nesting under C5. UI spec §4 gained a normative rule that every view wraps its own output in `activePanel()` (root + harness, revision 1.47); issue log 0.70. Standalone HTML updated. |
| 2.52 | 2026-10-30 | CodeBuddy (AI) | Refined the Forward and Overdue page (I074, owner review of I073). The Horizon control is now a segmented toggle (1/2/3/4 wks) matching the Lane filter button style; the Look-Ahead view shows a window subtitle ("Next N weeks (+7 to +N×7 days): M documents due"). All three tables show Document No. and Title together, with widths that show the full Document No. (150 px, pinned) and Title (300 px). UI spec §4 gained a normative rule (Document No. + Title, full-width columns) — revision 1.46; harness spec re-synced; issue log 0.69; standalone HTML updated. |
| 2.51 | 2026-10-30 | CodeBuddy (AI) | Redesigned the Forward and Overdue page (renamed from "Forward Plan"; I073). The side-menu page and the Analytical C5 card now carry three views — Look-Ahead (forward-only, 1–4 week horizon starting +7 days, three lanes: first submit / resubmit / return), Overdue (the same three categories past due), and Coverage (NFS) — inside one `.c-card` that groups the view toggle, view-specific controls and table. Every table offers a `⤓ CSV` of the on-screen rows. Spec §4 gained two normative rules: a data table and its controls share one `.c-card` (extending the chart-card contract to tables), and every on-screen `.ds-table` MUST offer a `⤓ CSV`. UI spec revision 1.45; issue log 0.68; workplan §4.8, §4.9, §4.3 module table and the sidebar-width note updated; decisions D44 and D45 captured. Engine implementation (render.js / dashboard.css) is the next task. |
| 2.50 | 2026-10-29 | CodeBuddy (AI) | Resolved I071 and I072 (Wave 18, T18.8–T18.9). **I071**: the Validation panel wrapped its Rules + Issues tables in a native `<details>/<summary>` disclosure toggle, redundant with the left-sidebar page navigation; removed it so the tables show directly, and added a `⤓ CSV` export to the Issues table tools (right-aligned beside `Columns`), with `exportKeyedTableCsv(key)` in `dashboard.js`. Spec §4 gained a normative no-in-panel-disclosure rule (revision 1.43). **I072**: reorganized the Validation panel to the §4.5 layout standard (revision 1.44) — one `.v-summary` flex row (count + severity chips + meta line), each table in its own `.c-card` (inner `.ds-split` border removed), a `.table-head` row aligning each card title with its tool cluster, a clearer `Showing X of Y rows` count, and default column widths that give the Rules Description (≈420 px) and Issues Message (≈360 px) / Value (≈130 px) the most room. The shared `table()` helper gained an optional `opts` (`widths`, `title`). Files: `render.js`, `dashboard.css`, both spec copies, standalone bundle. The 4 pre-existing V-33 data-count test failures remain. |
| 2.49 | 2026-10-29 | CodeBuddy (AI) | Added validation code **V-33** to the MDL plan-row pass (`sub/engine/pipeline.js` `parseMdl`): a registered `Document No.` with a blank `Planned 1st Issue Date` raises `V-33` (Error, Group `Data quality`; message "Planned 1st Issue Date is blank. Every registered document needs a first-issue plan date."). The 16:40 workbook `Code` sheet already carries the V-33 row (confirmed present). Measured on the 2026-10-29 (16:40) baseline: `V-33` = 1676 (matches `blankPlanDate`), `asOf` = 2026-10-29, `workbookRows` = 7729, `withDocumentNo` = 7631. Catalog, the new-sub-codes table and the Excel edit guide updated to `V-29`…`V-33`. |
| 2.48 | 2026-10-29 | CodeBuddy (AI) | Resolved I069 and I070 (Wave 18, T18.6–T18.7). **I069**: the Submittals drill cell painted a clipped ellipsis (two dots) after the chevron, because `.drill-cell` (0,1,0) lost the cascade to `.ds-table th, .ds-table td` (0,1,1); the rule is now `.ds-table .drill-cell` with `overflow:hidden;text-overflow:clip`, and the spec's 4 px padding applies for the first time (spec §4.4, revisions 1.40 and 1.41). **I070**: the column-visibility chooser was rebuilt to §7.1 B7 — one shared `columnChooser` builder (master → note → divider → item list → footer), pinned identity columns listed ticked and disabled, tri-state master, `N hidden` + `Reset to defaults`, 380 px panel, `.cc-btn` + `aria-expanded`, stays open across a tick, closes on an outside click or Escape. The global filters now start from the data: all five dimensions fully ticked (Stage 9 of 12, master indeterminate), blank values listed as `(blank)`, and an empty tick set filters every row out (D42, spec §7.1 revision 1.42). Files: `render.js`, `dashboard.js`, `dashboard.css`, standalone bundle (259,121 B). Pipeline 18/18 and render 20/20 pass; Chromium evidence recorded in I069 and I070. Wave 18 report filed: `workplan/reports/Wave-18-Submittals-and-Chooser.md`; `update_log.md` 1.25 and `test_log.md` 1.18 filed. |
| 2.47 | 2026-10-29 | CodeBuddy (AI) | Resolved I068: the Submittals panel drill-down now follows the standardized spec §4.4 / §7.1 B4 model. `.expandable` owner row + real `<button class="drill-btn">` (`aria-expanded` + `aria-controls`), `.drill-cell` / `.drill-chev` rotated 90° when expanded, `.sub` / `.sub-inner` detail, accordion (one open), keyboard Enter/Space, delegated listener, and `--line`/`--soft`/`--muted`/`--navy`/`--blue` tokens. `render.js`, `dashboard.js`, `dashboard.css` and the standalone HTML updated; the D41 render test updated. Pipeline and render suites pass 38/38 (owner-confirmed). Wave 18 and T18.1–T18.5 complete. |
| 2.46 | 2026-10-28 | CodeBuddy (AI) | Captured Submittals panel business requirements from owner review (D41) and added implementation tasks (T18.1–T18.5): one row per document with a consolidated, toggleable submission history; Current Submission Status and Current Approval Status shown in the main table; per-submission Prolog / Transmittal No. in the expanded history; Document Title read from MDL with prolog-subject fallback; CSV button right-aligned; column-visibility control follows spec §7.1 B7; single summary line. |
| 2.27 | 2026-10-26 | CodeBuddy (AI) | Implemented T15.3 and T15.6 (D38). T15.3 splits the C3 Breakdown into two side-by-side vertical-bar charts (Submissions: First Submission, Resubmission, Under Review; Approval Status: APP/AWC/NAP/REJ/INF), both vertical; the former bar/ring toggle is replaced by the two-chart layout. T15.6 implements the D38 Under Review rule: `c3UnderReviewD38` counts every `SUR` row up to and including the as-of month, then deducts First Submission and Resubmission rows in the as-of month. Resolves `issue_log.md` I049 and I052; pipeline and render suites pass 34/34 (TEST-018). |
| 2.28 | 2026-10-26 | CodeBuddy (AI) | Refined the All-months C3 summary (D36/D38/Wave 4.2) per owner confirmation. All-months Submissions use Option A (First Submission = documents with no resubmission; Resubmission = documents with ≥1 resubmission, each document once); Approval Status uses the first approval per document; Under Review for All months is currently open documents (D34) shown as SUR in the Approval ring, so it is never double-counted with Submissions; blank Document No. rows are excluded. D38 now applies to a specific month only. These rules also drive T15.4 (Pie/Ring full-set: two concentric rings, both totalling the distinct-document count). T15.3's All-months view is refined by the same rules; T15.4 is in progress. |
| 2.29 | 2026-10-26 | CodeBuddy (AI) | Completed T15.4 (Pie/Ring full-set view). `c3PieSVG` draws two concentric rings that ignore the Break-down-by toggle and use the discipline set for all disciplines: outer = Submissions (First Submission + Resubmission; for a specific month adds Under Review as a third segment), inner = Approval Status (APP/AWC/NAP/REJ/INF + SUR for All months). Both All-months rings total the distinct-document count (equal-total rings). All-months shows percentages in the legend; a single month shows counts only. Verified by the corrected T15.4 test; pipeline and render suites pass 34/34 (TEST-018). Resolves I050. |
| 2.30 | 2026-10-26 | CodeBuddy (AI) | Completed T15.5 (C3 table below the charts, full width). `.c3-body` is now a vertical flex stack: the chart board (`c3-board`) on top and the summary table (`c3-summary`) below at full panel width, replacing the former side-by-side grid. The `breakdown` comment is updated. A new T15.5 render test asserts the table sits below the chart board and is the single full-set table. Pipeline and render suites pass 35/35 (TEST-018). Resolves I051. |
| 2.35 | 2026-10-27 | CodeBuddy (AI) | Resolved I056 (C3 controls / pie redesign):
| 2.36 | 2026-10-27 | CodeBuddy (AI) | Resolved I057 (C3 full MDL discipline set + per-card attached table):
| 2.37 | 2026-10-27 | CodeBuddy (AI) | Resolved I058 (regression):
| 2.38 | 2026-10-27 | CodeBuddy (AI) | Resolved I059: the shared C3 Breakdown summary table gained a Download button exporting it as CSV (`data-c3export` → `exportC3TableCsv`, reads the rendered `.c3-summary` rows from the DOM, skips `.ds-gut`, BOM for Excel). Render and pipeline suites pass 37/37 (TEST-018); standalone HTML rebuilt. C3 Bar card PNG/Copy buttons did nothing after the I057 div-grid redesign (export serialized a non-existent `<svg>`). Added `c3CardToSvg(btn)` (native-SVG reconstruction of the card: bars + vertical axis labels + attached table + legend) and routed `serializeC3Svg` / `exportC3Png` through it; `exportC3Png` sizes from `naturalWidth`/`naturalHeight`. PNG/Copy now work for Bar and Pie. Render and pipeline suites pass 37/37 (TEST-018); standalone HTML rebuilt. the C3 Submissions and Approval Status cards now list every MDL discipline (and every known submitter) even when a month has zero, so empty disciplines still appear; each card draws its bars inside one aligned CSS grid (bars + vertical axis labels + an attached data table) so every column lines up. Submissions table = Total Plan / First Submission / Resubmission / Under Review; Approval table = the codes. The shared summary table (c3Table) is kept (Q8). Render and pipeline suites pass 37/37 (TEST-018); standalone HTML rebuilt. the C3 panel now uses one shared control cluster (Month + Break-down-by, hidden in Pie view) beside the charts; the Pie view renders the two cards (Submissions, Approval Status) as their own donuts instead of a consolidated two-ring card. The constant-bar-width bars are unchanged. Render and pipeline suites pass 37/37 (TEST-018); standalone HTML rebuilt. |
| 2.40 | 2026-10-28 | CodeBuddy (AI) | Enhanced the C3 Breakdown spec (§4.2, revision 1.34) with y-axis grid lines + numbers matching C1/C2, and re-synced the harness bundled spec from the root. Decision logged as I060; UI implementation tracked as T16.8. See spec revision 1.34.
| 2.46 | 2026-10-29 | CodeBuddy (AI) | Refined the I067 panel/card model: removed the redundant inner `.c-card` border around the C1 S-curve (single-graph panel — the panel edge already frames it; `schedulePerformance` now emits controls + chart directly inside the panel). C2 keeps its single `.c-card` and C3 keeps its two `.c3-card`s. Spec §4.1 clarified that an inner card border is required only for multi-graph panels (to separate graphs) or to group a graph with its own controls (C2); single-graph panels rely on the panel edge alone. Issue log I068; spec rev 1.39; standalone HTML rebuilt; suites pass. |
| 2.45 | 2026-10-28 | CodeBuddy (AI) | Resolved I067: reverted the I066/1.37 borderless-panel deviation. `.panel` now carries the edge (background + border, header inside); each graph is wrapped in a bordered `.c-card` (C1/C2 added; C3 already `.c3-card`) so graphs are visually separated within the panel. The C2 panel uses a single `.c-card` (view toggle + chart + table) per owner confirmation. Spec §4 corrected (rev 1.38); issue log 0.62; standalone HTML rebuilt; suites pass. |
| 2.43 | 2026-10-28 | CodeBuddy (AI) | Resolved I061: the C3 All-months `Total Plan` now sums planned 1st issues only for months ≤ `model.meta.asOfDate` (matching `view.c1.asOf`), excludes blank-month (unscheduled) plans, and returns 0 when as-of is empty; a specific month still counts only its own planned 1st issue. `render.js` `planCount` (one fix point covers the bar card and summary table). Render suite rewrote the Total Plan assertion; 37/37 pass (TEST-018); standalone HTML rebuilt.
| 2.43 | 2026-10-28 | CodeBuddy (AI) | Fixed I064 and refined the C2 Funnel (D40) per owner review of the first live render. I064: the funnel had never rendered — `c2Funnel`'s stage key `underReview` did not match `c2.funnel`'s `inReview`, so `widthOf(undefined)` produced `NaN` coordinates and every band had no geometry; the stage key is now `inReview`. Refinement (I065): stage names + values moved to a left label gutter (right-aligned, theme-aware) so long names never clip; the separate legend row is removed; Approved is a solid 92 px square block (owner request) instead of a sliver-wide 3D cube; funnel column widened to 350 px; the per-discipline table sizes to its content (`width:auto`). UI spec §4.2 rev 1.36; issue log 0.60; standalone HTML rebuilt; suites pass. |
| 2.44 | 2026-10-28 | CodeBuddy (AI) | Resolved I066 (C2 panel border / bottom gap): per owner review, the panel border now wraps only the content (table, charts, filters, buttons) inside a new bordered `.panel-body`, while the title row — with Help `?` and the Collapse `−` toggle — sits **outside** the border (previously the whole `.panel`, including those controls, was enclosed). The corner `Panel N` number moved onto `.panel-body` (inside the border). Also removed `min-height:420px` from `.c2-funnel-wrap`, which had left a large dead band below the Funnel chart when the discipline table was shorter than 420 px; the funnel now sizes exactly to its aligned height. §4 panel diagram / surface / CSS updated (rev 1.37); UI spec re-synced; issue log 0.61; standalone HTML rebuilt; suites pass. |
| 2.42 | 2026-10-28 | CodeBuddy (AI) | Recorded the C3 All-months `Total Plan` business rule (I061) in §3.3.2: a specific month counts only its own planned 1st issue; All months is cumulative up to `view.c1.asOf` (excludes blank/unscheduled plans and returns 0 when as-of is empty, since the Submittal-Log evaluation only reaches the current month and a full-project denominator would hide ahead/late detail). Task T16.9 tracks the engine fix.
| 2.41 | 2026-10-28 | CodeBuddy (AI) | Resolved I060: the C3 Breakdown bar cards now draw a y-axis with 5 horizontal grid lines at a nice max and right-aligned tick numbers in the metric-label column (matching C1/C2); bars scaled to the nice max. `render.js` `c3StackedCard` + `dashboard.css`; render suite adds the assertion; 37/37 pass (TEST-018); standalone HTML rebuilt.
| 2.34 | 2026-10-27 | CodeBuddy (AI) | Resolved I055 (panel grid follows browser zoom): the panel grid (`.panel-grid`) now reflows on zoom like the KPI `auto-fit` grid. `.panel` is `min-width:0`; tracks are `minmax(0,1fr)`; `@media` breakpoints drop columns (3→2→1 for `three`, 2→1 for `two`) as the width shrinks, with `data-layout` as the maximum count. The shell, KPI cards, charts and the split-header table (I054) already followed the screen; the C3 stacked-bar chart stays fixed-width by requirement (spec §3.4.1). Pipeline and render suites pass 36/36 (TEST-018); standalone HTML rebuilt. |
| 2.33 | 2026-10-27 | CodeBuddy (AI) | Resolved I054 (table follows browser zoom): the shared split-header table (§7.2.15) now also follows browser zoom (Control + mouse scroll). The I053 fix used only `ResizeObserver`; a `window` / `visualViewport` resize listener re-runs every table's `syncWidth`, rescaling the cached column widths to the new screen scale so the table fills the panel like the KPI reference. The shell, panel grid, KPI cards and charts already followed the screen; the C3 stacked-bar chart stays fixed-width by requirement (spec §3.4.1). Pipeline and render suites pass 36/36 (TEST-018); standalone HTML rebuilt. |
| 2.39 | 2026-10-27 | CodeBuddy (AI) | Redesigned the C2 Submission Flow & Delay panel (D40). The Stacked view is now a time-river stacked area (Variant 1 of `sub/ref/C2-TimeFlow-Sample.html`): one band per status over a month (time) x-axis, row-level per-month counts, planned-sourced NFS, non-cumulative. Added the Delay (monthly average `Review Delay Days`) and Funnel (Submitted → In Review → Returned → Approved) views behind a Stacked/Delay/Funnel toggle, an Include NFS toggle, in-SVG legend, Start/Today markers, hover snap line + floating window, and PNG/Copy. Engine: `deriveView` builds the `c2` object (monthly status split + planned-not-submitted NFS by planned first-issue month + funnel); `render.js` adds `c2StackedSVG` / `c2DelaySVG` / `c2Funnel` / `submissionFlow`; `dashboard.js` wires `c2View` / `c2Nfs` state and handlers. Counting rule confirmed against the engine: band height = submission-record (row) count per month, not distinct `Document No.`, not cumulative. NFS is computed from the plan, not read from the log's cached NFS array-formula column (issue I029). |
| 2.40 | 2026-10-28 | CodeBuddy (AI) | Refined the C2 Funnel view (D40) per owner rules and the `sub/ref` funnel sample. The funnel is now a four-stage document pipeline: Planned Deliverables (MDL planned rows, D11 — each row one planned document, repeated numbers separate, dated or not) → Submitted for Review (distinct `Document No.` with ≥1 submission row, D34) → In Review (latest `SUR` and no `Actual Return Date`, D34 guard kept) → Approved (first approval per document, `APP`/`AWC`, the C3 All-months rule, distinct from KPI 4 any-row). A per-Discipline table with a Total row repeats the four measures. `deriveView` `c2.funnel` now returns `planned`/`submitted`/`inReview`/`approved` plus `byDisc`; `c2Funnel` renders the four bars, a legend, and the table. Workplan D40 updated; standalone HTML rebuilt. |
| 2.41 | 2026-10-28 | CodeBuddy (AI) | Revised the C2 Funnel view (D40) per owner review of the `sub/ref` funnel sample. The funnel is now a vertical shape to the right of a per-discipline table: its top aligns with the first discipline row and its bottom — a cube for Approved — aligns with the last discipline row. Five stages: Planned Deliverables → Submitted for Review → Under Review → AWC → Approved, with AWC separated from Approved by the document's first-approval code (APP vs AWC). "In Review" relabelled "Under Review" in the funnel stage and table header. Band widths use square-root compression to avoid slim segments on large value ratios. `deriveView` `c2.funnel` now returns `planned`/`submitted`/`inReview`/`awc`/`approved` plus `byDisc`; `c2Funnel` renders the two-column layout, trapezoid funnel body and cube, and `renderDashboard` aligns the funnel to the discipline rows after insertion. UI spec §4.2 (rev 1.35) updated for the layout; standalone HTML rebuilt. |
| 2.32 | 2026-10-27 | CodeBuddy (AI) | Resolved I053 (panel width follows the screen). The shared split-header table (§7.2.15) kept its first-render pixel width and did not follow a screen-scale / window-width change; `wireSplitHeaders` `syncWidth` now scales the cached column widths to the new container width on resize, keeping manual drag ratios and the pinned-column offset aligned. The shell, panel grid, KPI cards and most charts already followed the screen; the C3 stacked-bar chart stays fixed-width by the constant-bar-width requirement. Pipeline and render suites pass 36/36 (TEST-018); standalone HTML rebuilt. |
| 2.31 | 2026-10-27 | CodeBuddy (AI) | Applied the C3 card split (Option 2, matching the MDL interactive-chart pattern). The Bar view now renders two bordered cards — Submissions and Approval Status — each owning its controls (month, Break-down-by, PNG, Copy) and drawing a STACKED vertical-bar chart with a constant 28 px bar width and inclined (rotated) x-axis labels (fixes the overlapped category titles). A panel-level Bar/Pie toggle keeps the T15.4 full-set pie available as a single card. Removed the former grouped-bar helpers (`c3VBar`/`c3BarSVG`) and the shared `c3-board` wrapper. Dashboard wiring scopes PNG/Copy to the clicked card. Pipeline and render suites pass 36/36 (TEST-018). |
| 2.26 | 2026-10-26 | CodeBuddy (AI) | Planned Wave 4.2 — C3 Breakdown panel revision (D38). Split the panel into two side-by-side vertical-bar charts (Submissions: First Submission, Resubmission, Under Review; Approval Status: APP/AWC/NAP/REJ/INF), make the Pie/Ring view summarise all disciplines, and move the data table below the two charts at full width. Under Review deducts First Submission + Resubmission in the same month. Logged I049–I052; tasks T15.3–T15.6 planned. Awaits owner review and approval before implementation. |
| 2.25 | 2026-10-26 | CodeBuddy (AI) | Implemented the D37 discipline correction (T15.1 + T15.2). T15.1 derives each submission's discipline from the MDL join on `Document No.` and drops the section-header rule; orphan rows get `Unknown` and raise V-29. T15.2 adds `Unknown` to the Discipline filter list, default set and `deriveView` fallback so unlinked rows stay counted. Resolves `issue_log.md` I047 and I048; pipeline and render suites pass 33/33 (TEST-017). |
| 2.24 | 2026-10-25 | CodeBuddy (AI) | Recorded decision D37: a submission takes its discipline from the Master Document List join on `Document No.`, and the Submittal Log section markers are layout only. Updated §3.2, §3.3, §3.3.2, §4.1 and §5. See `issue_log.md` I047 and I048 for the engine and filter changes. |
| 2.23 | 2026-10-25 | CodeBuddy (AI) | Added the C3 Breakdown summary table (§3.3.2) below the chart: one row per dimension value plus a Total footer, in the shared `.ds-table` style (`table()` gained an optional `footer` argument). See `issue_log.md` I046 for the Submitter-view Total Plan limit. |
| 2.23 | 2026-10-25 | CodeBuddy (AI) | Added the C3 Breakdown summary table (§3.3.2) below the chart: one row per dimension value plus a Total footer, in the shared `.ds-table` style (`table()` gained an optional `footer` argument). See `issue_log.md` I046 for the Submitter-view Total Plan limit. |
| 2.22 | 2026-10-25 | CodeBuddy (AI) | Implemented the C3 Breakdown chart in the engine (D36): `deriveView` returns `c3`; `renderDashboard` draws two series per dimension value as bars or rings; added C3 state, handlers, export helpers and tokens. Build proof is in the Wave report. |
| 2.21 | 2026-10-25 | CodeBuddy (AI) | Recorded the C3 Breakdown approval-mix counting rules (D36, §3.3.2): two series per dimension value, never one stacked bar; New = first submission per `Document No.`, Resubmission = later rows. Demonstrated in `sub/archive/C3-Breakdown-Sample.html`. |
| 2.20 | 2026-10-25 | CodeBuddy (AI) | Updated the C1 four-series model to include the Forecast bar (`fNew`); decision D35 now reads (`pNew`, `fNew`, `aFNew`, `aRNew`). Clarified that Actual First / Actual Resubmission cumulative lines stop at the as-of bucket. |
| 2.19 | 2026-10-25 | CodeBuddy (AI) | Recorded the per-row delay business rule (§3.3.1, KPI 5 and 6): On-Time Return Rate and Avg Review Delay count each Submittal Log row, not grouped by `Document No.`, contrasting with KPI 3 and 4 (D34). |
| 2.18 | 2026-10-25 | CodeBuddy (AI) | Implemented D34 and V-32: Under Review and Approved KPI cards count distinct `Document No.`; a SUR row with an Actual Return Date is excluded and raises V-32. Resolves `issue_log.md` I022. |
| 2.17 | 2026-10-25 | CodeBuddy (AI) | Logged validation code V-32 (SUR with Actual Return Date). KPI cards Under Review and Approved will count per unique `Document No.`; engine changes are deferred to the next approved step. |
| 2.16 | 2026-10-24 | CodeBuddy (AI) | Documented KPI cards 1 and 2 business logic as §3.3.1; added the MDL 124 vs sub 116 reconciliation. §4.3 KPI table references §3.3.1. |
| 2.15 | 2026-10-24 | CodeBuddy (AI) | Added decision D33 (MDL owns blank-field validation; sub counts a row whose `Stage` is blank). Plan total moved to 7631; Stage filter lists `(blank)`, `Deleted`, `Void`, `Superseded`. See `issue_log.md` I023 to I030. |
| 2.1 | 2026-10-24 | CodeBuddy (AI) | Rebuilt the UI shell to the spec §18.2 layout with the MDL navy family; added the logo from `./asset/logo.jpg` and an MDL-style welcome card. Archived the prior non-compliant UI to `sub/archive/`. Data engine unchanged. |
| 2.14 | 2026-10-24 | CodeBuddy (AI) | Updated §4 so chart panels meet the spec (titles, Help, Collapse, sequential panel numbers). Added decision D31. |
| 2.13 | 2026-10-24 | CodeBuddy (AI) | Updated the title-bar page label to 16 px / 600 plain text. Added decision D30. |
| 2.12 | 2026-10-24 | CodeBuddy (AI) | Removed the content toolbar; the active page shows at the right of the title bar. Added decision D29. |
| 2.11 | 2026-10-24 | CodeBuddy (AI) | Sized the left panel to its menu titles (160 px). Added decision D28. |
| 2.10 | 2026-10-24 | CodeBuddy (AI) | Made the left panel hold menus only; Settings and Help pinned to the bottom. Added decision D27. |
| 2.9 | 2026-10-24 | CodeBuddy (AI) | Compacted the sidebar toggle to 27 px. Added decision D26. |
| 2.8 | 2026-10-24 | CodeBuddy (AI) | Aligned the title bar and menu bar with MDL (logo 36 px, spacing, padding). Added decision D25. |
| 2.7 | 2026-10-24 | CodeBuddy (AI) | Aligned the title bar and menu bar spacing with MDL. Added decision D24. |
| 2.6 | 2026-10-24 | CodeBuddy (AI) | Aligned the menu bar typography and alignment with MDL. Added decision D23. |
| 2.5 | 2026-10-24 | CodeBuddy (AI) | Brought the filter chrome to full MDL parity; moved Help to the left panel. Added decisions D19 to D22. |
| 2.4 | 2026-10-24 | CodeBuddy (AI) | Menu bar rebuilt for MDL parity: it is now one non-wrapping row, the filter triggers sit in a flex row and each carries a border and a caret, Load Workbook is the highlighted primary action, the Search popover follows MDL's `.tf-panel.search-panel` design, Settings moved to the left side panel as its own menu, and the side panel's workbook-loading section was removed in favour of the menu-bar Load Workbook button. The theme button is removed and the theme design deferred. Added decisions D17 and D18. |
| 2.3 | 2026-10-24 | CodeBuddy (AI) | Rebuilt global filters to the spec design (five multi-select triggers with count badges). Added decisions D15 and D16; corrected §4.1. Data engine unchanged apart from the multi-select filter state. |
| 2.2 | 2026-10-24 | CodeBuddy (AI) | Option B rebuild: adopted the MDL two-row header (navy title bar + white menu bar) + navy left navigation sidebar; removed the 48 px icon bar and the right sidebar; default theme is light. Updated `AGENTS.md` §18.2 and `Dashboard-UI-Design-Spec.md` §3.1/§3.2/§3.6 to the MDL shell so the dashboard is fully spec-conformant. Data engine unchanged. |
| 2.3 | 2026-10-24 | CodeBuddy (AI) | Hardened the welcome: spec `Dashboard-UI-Design-Spec.md` §3.7 now requires the MDL full-screen welcome overlay (hides chrome until load), the golden ratio (1 : 1.618) for fixed-proportion welcome surfaces, load buttons inside the file drop area, and no hardcoded project title (title renders from the loaded model). `AGENTS.md` §18.2 cross-references §3.7. Sub welcome rebuilt to match. Data engine unchanged. |
| 2.0 | 2026-10-24 | Codex | Completed Wave 4 dashboard UI, file loading, and browser layout checks. |
| 1.9 | 2026-10-24 | Codex | Reconciled Wave 3 records with the final 12-test run. |
| 1.8 | 2026-10-24 | Codex | Completed Wave 3 pipeline, validation, and calculated-field checks. |
| 1.7 | 2026-10-24 | Codex | Completed the universal knowledge graph schema and Wave 2 validation. |
| 1.6 | 2026-10-24 | Codex | Added the approved universal graph knowledge schema task for dashboard projects. |
| 1.5 | 2026-10-24 | Codex | Made `ui/`, `data/`, and `output/` optional; placed planned modules in `engine/` and help data in `config/`. |
| 1.4 | 2026-10-24 | Codex | Aligned the UI compliance gate with project-local assets. |
| 1.3 | 2026-10-24 | Codex | Recorded Wave 2 scaffold results and the missing shared schema blocker. |
| 1.2 | 2026-10-24 | Codex | Closed the stack reference and corrected the Wave 1 test-log summary. |
| 1.1 | 2026-10-24 | Codex | Completed Wave 1 records, including the not-applicable test-log entry. |
| 1.0 | 2026-10-24 | Codex | Approved Wave 1; selected the dashboard, server, and test stack. |
| 0.9 | 2026-10-24 | Codex | Clarified project-local tokens, shell markers, and layout harness coverage; recorded validation limits. |
| 0.8 | 2026-10-24 | Codex | Removed the dashboard common-assets dependency and aligned shell markers and harness checks. |
| 0.7 | 2026-10-24 | Codex | Aligned the dashboard shell and file flow with repository UI rules. Recorded the missing shared CSS/JS as a release dependency. |

> **Project**: TWRP C3B2 — Document Submittal Log Interactive Dashboard
> **Document ID**: SUB-WP-001
> **Version**: 3.50 (workplan revision)
> **Date**: 2026-12-13
> **Status**: Closeout documentation complete. Six UI spec review findings are open as `I165`–`I170`. The dashboard shell and data pipeline are in use. See the issue, update, and test logs for current records.
> **Objective**: Keep one approved plan for the Sub dashboard scope, architecture, phases, and acceptance gates.
> **Scope**: This plan covers the Sub dashboard from workbook intake through the standalone HTML, release checks, and future phases. It defines the project baseline, phase order, acceptance gates, and links to detailed records.
> **Reference**: Follow `AGENTS.md` and `Dashboard-UI-Design-Spec.md`. Use the shared design plans for shared modules.
> **Writing standard**: this document follows ASD-STE100 Issue 9 for its prose.

The [Sub project audit](Sub-Project-Audit-Workplan.md) coordinates phases A–H, including the folder review under I173. The [release and EPC assurance plan](Sub-Release-and-EPC-Assurance-Workplan.md) covers transmittal reconciliation and handover. The [software engineering audit](Sub-Software-Engineering-Audit-Workplan.md) tracks I171 and I172. All three plans await execution approval.

## 0A. Closeout review tasks

| Task | Issue | Scope | Status |
|---|---|---|---|
| UI-COMP-01 | I165 | Align `.kpi-grid` with 1559 px and 880 px breakpoints and add the harness `kpiGrid` check. | PLANNED |
| UI-COMP-02 | I166 | Add the `contrast` option to the reachable Settings theme select. | PLANNED |
| UI-COMP-03 | I167 | Restore the active page label to 16 px / 600 / 1.2. | PLANNED |
| UI-COMP-04 | I168 | Set the main `.panel-grid` gap to 14 px through `--panel-gap`. | PLANNED |
| UI-COMP-05 | I169 | Use the §6 display role token for the KPI value and define `--slate`. | PLANNED |
| UI-COMP-06 | I170 | Correct the stale shell and welcome statements in §4.0 and §4.3. | PLANNED |

---

## 0. Contents

| § | Section |
|---|---------|
| 0.1 | [Framework and record ownership](#01-framework-and-record-ownership) |
| 1 | [Summary and Purpose](#1-summary-and-purpose) |
| 2 | [Guiding Principles](#2-guiding-principles) |
| 3 | [Excel Data Structure and Contract](#3-excel-data-structure-and-contract) |
| 4 | [Dashboard Modules](#4-dashboard-modules) |
| 5 | [Validation Rules](#5-validation-rules) |
| 6 | [Technical Architecture](#6-technical-architecture) |
| 7 | [Workplan (Waves)](#7-workplan-waves) |
| 8 | [Decisions Captured from Review](#8-decisions-captured-from-review) |
| 9 | [Open Questions and Assumptions](#9-open-questions-and-assumptions) |
| 10 | [Future Enhancements](#10-future-enhancements) |
| 11 | [Data Flow by Surface](#11-data-flow-by-surface-high-level) |
| 12 | [Active Follow-up Phases](#follow-up-phases) |
| 13 | [Typography follow-up](#font-follow-up) |

## 0.1 Framework and record ownership

This is the framework workplan for the Sub dashboard. It defines the product scope, system baseline,
phase order, acceptance gates, and links to detailed records. It does not replace the three project logs.

| Record | Owns | Rule |
|---|---|---|
| This workplan | Dashboard scope, architecture, phase plan, task status, dependencies, risks, and acceptance gates | Keep the project view current. Link to issue and phase records. |
| `sub/log/issue_log.md` | Defects, decisions that need work, severity, status, task links, and closure evidence | Add each issue here. Keep its description and resolution in the issue record. |
| `sub/log/update_log.md` | Completed changes and document updates | Add an update entry as work proceeds. Link affected issues, workplan tasks, and test records. |
| `sub/log/test_log.md` | Test runs and validation results | Record the command, scope, result, environment, and limits. State when no product test ran. |
| `sub/workplan/reports/` | Phase test reports | Add one report after each phase. Link it from the workplan and logs. |

**Phase control.** Plan each phase before implementation. Record approval, start and end times, tasks,
deliverables, risks, pass conditions, and report links. Do not add tasks to a completed phase. Track
new work in a follow-up phase. Mark a task complete only after implementation and required checks pass.

**Issue control.** Use the issue log for each defect. Do not use the workplan history as an issue list.
Each issue task links to a workplan task. At closure, link the issue to its update and test records.

**Current record set (2026-12-04).** Open issues: `I154`–`I158`. Approved work:
`I136`. Deferred study: `I120`. Resolved work includes `I152` and `I153`. See the issue log for the full
status count. The latest update and test records are `U069` and `TEST-057`.

| ID | Scope | Category | Status | Phase |
|---|---|---|---|---|
| I120 | Study separate bar scaling for late C1 periods | Investigation | DEFERRED_STUDY | C1 follow-up |
| I136 | Implement the approved plot-to-table gap rule | UI | APPROVED | C3 follow-up |
| I154 | Fix workbook classification in the test hook | Code | RESOLVED | Welcome W5 |
| I155 | Adopt the shared welcome page | UI | RESOLVED | Welcome W5 |
| I156 | File the required C4 phase report | Docs | OPEN | C4 close-out |
| I157 | Adopt the six shared themes and theme tokens | UI | OPEN | Theme follow-up |
| I158 | Align Sub text with the shared font and type scale | Typography | OPEN | Typography follow-up |

---

## 1. Summary and Purpose

The dashboard gives a standalone summary of document submittals. It uses two workbooks.

1. **Master Document List (MDL)** — the full scope of documents to submit (forward plan).
2. **Document Submittal Log** — the submission history and status of each lodged document.

The dashboard shows submission counts, status mix, review turnaround, review delay, approval
outcome, and on-time performance. It also shows a coverage view. The coverage view shows how many
planned documents have a submission. It also shows the documents that are pending.

The dashboard uses the two-row header and left navigation sidebar. It has no icon bar, right sidebar,
or content toolbar. The Settings and Help dialogs, global filters, content area, and status bar follow
the current UI specification.

The current Sub build uses project-local CSS and JavaScript. Its welcome, theme, and typography still
need shared design adoption. Track welcome work in `I155`, theme work in `I157`, and typography work
in `I158`. The standalone build inlines its runtime code. The pipeline uses browser modules. Python
runs the local server. Node.js runs the project tests. Each load uses both required workbooks.

---

## 2. Guiding Principles

- **Spec-conformant**: the shell follows `AGENTS.md` §18. The dashboard panels, warning area, status values, and grids follow the shared dashboard spec.
- **One `active` set**: global dimensions make a single shared working set with S4 Derive (§7.2.7).
- **Side panel is navigation only**: it does not offer a global filter dimension again (§7.2.7 pt 5–6).
- **Local runtime**: the root HTML page loads local JavaScript modules and project-local UI assets. The user selects both workbooks for each load.
- **Archive before delete**: the existing `sub/ref/` Monthly Submissions prototype is kept. This is a
  new artifact, not an overwrite.

---

## 3. Excel Data Structure and Contract

Two source workbooks are in `sub/`:

- `TWRP C3B2 - Master Document List.xlsx`
- `TWRP C3B2 - Document Submittal Log.xlsx`

### 3.1 Master Document List (scope)

The workbook has 11 discipline sheets: `Project`, `Construction`, `QAQC`, `ICA`, `Process`, `BS`,
`Mech`, `Piping`, `Electrical`, `CSA`, and `BIM`. The sheet name is the discipline authority.
Column C is blank in most rows.

Columns (0-indexed, in `sub/ref/build_dataset.py`):

| Col | Field |
|---|---|
| A (0) | S.No |
| B (1) | Stage |
| C (2) | Discipline (blank; sheet name wins) |
| F (5) | System |
| H (7) | Project Prefix |
| I (8) | Doc Type |
| M (12) | Document No. |
| N (13) | Document Title |
| R (17) | Vendor |
| S (18) | Planned 1st Issue Date |
| T (19) | Forecast 1st Issue Date |
| U (20) | Actual 1st Issue Date |
| W (22) | Submission Status |
| Y (24) | Latest Approval Status |

### 3.2 Document Submittal Log (history)

Sheet `SubmittalLog`. The sheet carries four section-marker rows, found at rows 2, 84, 96 and 217:
`ICA`, `Electrical`, `Mechanical` and `Building Services`. A section-marker row has a blank `S.No` and a
blank `Document No.`, so it is not a record. The parser skips it and ignores its text. The discipline of
a submission comes from the Master Document List join (§3.3, D37), never from this column.

Columns:

| Col | Field |
|---|---|
| A (0) | S.No |
| B (1) | Prolog No. |
| D (3) | Subject (section-marker text — not used as data) |
| E (4) | Document No. |
| F (5) | Revision |
| G (6) | Submitted By |
| H (7) | Submission Date |
| I (8) | Review Period Days |
| J (9) | Target Return Date |
| K (10) | Actual Return Date |
| L (11) | Review Turnaround Days |
| M (12) | Review Delay Days |
| N (13) | Submission Status (SUR / RTR / NTS / NFS) |
| O (14) | Approval Status (APP / AWC / NAP / REJ / INF) |
| P (15) | Resubmission Required (YES / NO) |

Status code glossary (reused from `sub/ref/build_dataset.py`):
- Submission: `SUR` in SO review · `RTR` returned for resubmission · `NTS` no resubmission required
  · `NFS` not submitted (MDL only).
- Approval: `APP` approved · `AWC` approved with comments · `NAP` not approved · `REJ` rejected ·
  `INF` for information.

### 3.3 Join and derived fields

- Treat each MDL data row as one planned document record. Do not merge rows or remove repeated
  `Document No.` values.
- Treat each Submittal Log data row as one submission record. Keep all rows in the detail view and
  count each row in submission-record measures, except the `Documents Logged` KPI card, which counts
  each `Document No.` once (D32).
- Join on `Document No.` only when one MDL row has that value. If multiple MDL rows have the value,
  keep each planned row, report `V-26`, and mark the link as ambiguous. Do not assign the log row to
  any one of those MDL rows.
- A log row is an orphan (`V-29`) only when no MDL row has its `Document No.`.
- A row that serves as a section marker is not a record. It has a blank `S.No` and a blank
  `Document No.`, so the parser skips it. Its `Prolog Subject` text is never read as data.
- `Document No.`, trimmed and upper-cased, is the only key that relates a submission to its plan row
  and to every other row for that document. A detail lookup by `Document No.` returns the plan row and
  all of its submission rows, so one document shows one set of details on every surface.
- **The discipline of a submission (D37).** The discipline is a property of the MDL row, so a
  submission takes it from the join on `Document No.`:
  - one MDL row → the submission takes that row's discipline;
  - several MDL rows → the link is ambiguous, each plan row is kept and `V-26` reports the duplicate
    `Document No.`. The submission takes the discipline when every candidate carries the same one.
    When the candidates disagree, it takes `Unknown`;
  - no MDL row → the row is an orphan (`V-29`) and takes `Unknown`.
- `Unknown` is a **display label only**. It is not a `V-xx` rule and it adds no issue. The two
  data-quality flags stay `V-26` (duplicate `Document No.` in the MDL) and `V-29` (log row outside the
  MDL scope). `Unknown` is a normal dimension value: it appears in the Discipline filter, it is ticked
  by default, and its rows count in every measure. The dashboard never drops an `Unknown` row.
- For coverage, count each MDL row in the plan total. Count a row as submitted only when it has one
  unambiguous MDL match and a matching log row has a submission date or a submitted status. Do not
  count `NFS` as a submission. Report ambiguous rows as a separate coverage result.

### 3.3.1 KPI card business logic — cards 1 and 2

Both cards are produced by `render.js` `deriveView` and must **not** be recomputed in the DOM
(spec §3.8.2 rule 6). Each card counts **documents, not submission rows**: a document with several
resubmissions is one. The two cards use different document universes, which is why their values
differ and why card 1 can exceed the card 2 numerator.

**KPI 1 — Documents Logged — current workbook: 133**

- Source: the **filtered Submittal Log** rows (subject to the global filters).
- Unit: **distinct** `Document No.`, each normalized by trimming and upper-casing (D32).
- Counts documents, so the 16 log rows whose `Document No.` has no MDL plan row (`V-29` orphans)
  are **included**. That is why card 1 (133) can be larger than the card 2 numerator (116): card 1
  counts every logged document, card 2 counts only logged documents that also have a plan row.
- Current document-number universe (baseline, 2026-10-24): 510 distinct numbers in MDL, 133 in the
  log, 117 in both, 393 MDL-only (the unsubmitted part of the plan), 16 log-only (orphans). The
  7,631 MDL rows collapse to 510 distinct numbers because 232 numbers repeat (7,353 rows) — the
  `V-26` duplicate condition — so "MDL only" shows 393 distinct numbers, not thousands.

**KPI 2 — Documents Submitted / In Plan — current workbook: 116 / 7631**

- Denominator (`In Plan`): every MDL planned row that **carries a `Document No.`**, with `Deleted`,
  `Void` and `Superseded` stages excluded but a **blank `Stage` counted** (D33). Rows without a
  `Document No.` are not planned documents and are excluded — MDL reports them as `V-01`. This makes
  the denominator equal to MDL's Planned total: **7,631**.
- Numerator (`Submitted`): a planned document is submitted when at least one linked log row has a
  **submission date** or a **submission status that is not a "not submitted" code**. It is the count
  of documents, not of log rows.
- The numerator is always drawn from the denominator, so it can never exceed it; the ratio cannot
  pass 100%.
- Both numbers follow the global filters (Discipline, Stage, Search, Submission/Approval status,
  Submitted By). Change a filter and both change together.
- Join caveat: documents are linked on `Document No.` only. The 16 log submissions that match no
  plan row are excluded from the numerator (counted by `V-29`), and the one document number that
  matches two MDL rows is ambiguous (`V-26`) and excluded. The numerator is therefore a **floor**,
  not a certainty: 116 is the count of clean, unambiguous, plan-backed submissions.

**KPI 3 — Under Review (SUR) — counted per unique Document No. (D34)**

- Source: the **filtered Submittal Log** rows (subject to the global filters).
- Unit: **distinct** `Document No.` (normalized by trimming and upper-casing, same as KPI 1). A
  document with several log rows (revisions) counts once.
- Method (D34): group the filtered rows by `Document No.`; order each group by `Submission Date`
  ascending. The document is Under Review when its **latest** row has `Submission Status` = `SUR`
  and has **no** `Actual Return Date`. A document that was approved and later resubmitted for review
  is counted here separately from KPI 4, because a `Document No.` can be approved and then re-enter
  review.
- A `SUR` row that carries an `Actual Return Date` is contradictory (an open review cannot have a
  return date). It is **excluded** from this card and raises **V-32** (Warning, Group `Cross-field`).
  The owner enters V-32 in the workbook `Code` sheet (confirmed present, 2026-10-25).

**KPI 4 — Approved (APP + AWC) — counted per unique Document No. (D34)**

- Source: the **filtered Submittal Log** rows (subject to the global filters).
- Unit: **distinct** `Document No.` (normalized by trimming and upper-casing). A document with
  several log rows counts once.
- Method (D34): group the filtered rows by `Document No.`; order each group by `Submission Date`
  ascending. The document is Approved when any row in its group carries an approved `Approval
  Status` (`APP` or `AWC` = `Flag Approved` = 1). The "first approval status" is the earliest such
  row by `Submission Date`; if that status is approved, the document counts.
- KPI 3 and KPI 4 are **independent**: a document can appear in both (approved, then resubmitted and
  now under review). Neither card subtracts the other.

**KPI 5 and 6 — delay measures count each submission row (per-row rule)**

- Source: the **filtered Submittal Log** rows (subject to the global filters).
- Unit: **each log row** (submission record). Unlike KPI 3 and KPI 4 (D34), these two measures do
  **not** group by `Document No.` — a `Document No.` that appears in several rows contributes one
  value per row. Duplicate document numbers are not merged for delay measures.
- Method: `On-Time Return Rate` = average of `Flag On Time` over every filtered row that has a target
  return date (`delayDays` ≠ null). `Avg Review Delay` = mean of the recalculated `Review Delay Days`
  over the same rows (open rows before target add 0; early returns keep the negative value).
- This is the per-row submission-record rule already stated in §3.3 ("count each row in
  submission-record measures"). D34 made only KPI 3 and KPI 4 per-document; KPI 5 and KPI 6 stay
  per-row by design.

**Cross-dashboard reconciliation — MDL 124 vs sub 116**

MDL's "submitted" is any MDL row with an `Actual 1st Issue Date` typed in the MDL workbook; sub's
"submitted" is any plan-backed document linked to a log row. sub's 116 is a strict subset of MDL's
124, so the two dashboards already agree on 116 rows. The remaining **8** MDL-only submissions are
explained by the MDL→sub link failing, not by a counting error:

| Reason the MDL→sub link fails | Rows | Example |
|---|---|---|
| `Document No.` duplicated in MDL, so the log row cannot be assigned (ambiguous) | 2 | `131236-WIL23-CL-M-0001` (Process 100, 116) |
| `Document No.` truncated (one part missing), so it cannot match the log | 4 | `131236-WIL22-VI-M`, `131236-WIL21-QA-M` (Mech 34, 255, 256, 258) |
| Submittal Log holds no row for the document | 2 | Mech 9 `131236-WSW46-VI-M-0002`, CSA 3 `131236-WIL21-VI-S-xxxx` |

Neither dashboard is wrong — they answer different questions (MDL trusts the date in the MDL
workbook; sub trusts a match in the log). The true submitted count lies between 116 and 124 and
cannot be closed from data alone; it needs the broken numbers completed, the duplicated number
resolved, and the two missing/extra log rows reconciled (see I027, I028, I030).

- Use the first valid submission date for each unambiguous MDL row in schedule-performance views. Use
  all log rows for submission, review, and approval measures. Label the measure unit in each view.
- Read the source formulas for calculated fields before coding. In the current log, `Review Turnaround
  Days` uses actual return minus submission date when returned, and the local as-of date minus
  submission date when open. `Review Delay Days` usually equals turnaround minus review period. This
  gives negative values for early returns. Keep those values for returned records. A formula audit on
  2026-10-24 found 182 delay formulas with this rule and one formula that clamps negative values to 0.
  The workbook has 66 negative cached values across its 183 dated rows. Cached `TODAY()` results can be
  stale, so the pipeline recalculates open rows from the target date.
- Current workbook baseline: 7,717 MDL row candidates, including 86 rows with a blank document number;
  7,631 rows have a document number. The log has 183 dated submissions, 129 returned and 54 open.
  The current source has 232 repeated MDL document numbers (7,353 affected rows), 17 orphan log rows,
  one ambiguous link, and one V-30 timeline issue. These findings remain row-level validation results.
- For an open log row, calculate delay as `max(as-of date - Target Return Date, 0)`. Show 0 before
  the target date and positive days after it. Use the viewer's local date as the as-of date. Compare
  the result with the workbook formula and record any difference. Do not rely on stale cached formula
  values.
- Derived flags include `Flag Approved` (APP/AWC = 1), `Flag On Time` (delay ≤ 0), `Flag Delayed`,
  `Flag Resubmission`, and `Month` (first day of the submission month).
- Normalize Excel serial dates and formula-error tokens (`#VALUE!` and others) in spec §3.8.1. Set
  each formula-error value to absent and count it by column. Show one fatal strip per affected column
  in `#errBanner` (formula normalization, §3.8.4, not a `V-xx` code).

### 3.3.2 C3 Breakdown business logic — new vs resubmission (D36)

The C3 Breakdown chart splits a dimension (Discipline or Submitter) into two stacked series per
value. It reads the Submittal Log only (the summary table adds the plan total from the Master
Document List). The two series are:

- **Submissions** — the submission volume, split into **New** and **Resubmission**.
- **Approval Status** — the returned approval mix, split into `APP` / `AWC` / `NAP` / `REJ` / `INF`.

The approval codes are **not** sub-split by New vs Resub. The two come from different log columns and
may overlap, so they are drawn as two separate bars (bar view) or two concentric rings (pie view),
never as one stacked bar. The centre total shows the submitted count; percentages show only when
**All months** is selected.

**New vs Resubmission** (owner rule, 2026-10-25):

- Sort each `Document No.`'s log rows by `Submission Date` ascending. The **earliest** row is that
  document's **first submission**. A document can have only one first submission.
- **New** counts the first submission of each `Document No.` (one per document).
- **Resubmission** counts every later row for that document, **per record, ignoring `Document No.`**.
  A document can be resubmitted twice in one month, so Resubmission is a row count, not a document
  count.

**Per-month vs All-months** (owner rule, 2026-10-25):

- **A specific month is row-level.** Every log row in that month counts. A document approved in an
  earlier month and resubmitted and approved again in the selected month counts an approval in both
  months.
- **All months is per `Document No.`.** New = distinct documents; Resubmission = total rows minus
  distinct documents; the approval mix counts each document once, using its **first approval**
  (earliest row that carries an approval status). A document approved in two months counts as one
  approval, not two.
- Under Review (All months) uses the latest row per document: the document is under review when its
  latest row is `SUR` with no `Actual Return Date` (D34 / V-32).

**Discipline dimension (D37).** The Discipline axis reads `submission.discipline`, which comes from the
MDL join (§3.3), not from a Submittal Log section name. The axis holds `ICA`, `Process`, `Unknown`,
`Electrical`, `Mech`, `BS` and `Piping`. `Unknown` is a value like any other: the chart draws it, the
filter lists it and every measure counts it. Total Plan for `Unknown` reads 0, because no plan row
carries that label. The discipline correction (engine and filter) is tracked in `issue_log.md` I047
and I048; the Submitter-view Total Plan limit is tracked in I046.

**Total Plan — All months vs a specific month** (owner rule, 2026-10-28; issue I061):

- **A specific month counts only its own planned 1st issue.** For a selected month the plan total is
  the Master Document List rows whose `Planned 1st Issue Date` falls in that month (one month, not
  cumulative). This is unchanged.
- **All months is cumulative only up to the as-of month.** The All-months plan total is the sum of
  planned 1st issues for every month from the start of the schedule through `view.c1.asOf` (the
  dashboard as-of month). The SUR dashboard evaluates the Submittal Log, which only holds rows up to
  the current month, so comparing "submitted so far" against "plan for the whole project" would hide
  whether submissions are ahead of or late against the plan. Bounding the plan to the as-of month
  exposes that detail.
- **Blank-month plans are excluded.** Rows whose `Planned 1st Issue Date` is blank are unscheduled
  (like C2 NFS). They have no month ≤ as-of, so they are not counted in the All-months total.
- **No as-of → 0.** If `view.c1.asOf` is empty, the All-months plan total is `0`, not the full project
  count. Without an as-of boundary the All-months comparison is meaningless, so the dashboard shows 0
  and the user must set an as-of month to see a plan ratio.

**Implementation.** The engine returns `c3` from `deriveView` and `renderDashboard` draws the two
series per dimension value as bars or rings, with Month, Breakdown-by, View, PNG and Copy controls.
The build proof (tests, harness, sample) is in the Wave report, not this plan.

### 3.3.3 C3 Breakdown panel revision — Wave 4.2 (D38)

Wave 4.2 revises the C3 Breakdown panel (D36) into two bordered cards (each a stacked vertical-bar chart) with a full-width table below. The card split was applied 2026-10-27 (Option 2, matching the MDL interactive-chart pattern).

**Layout (owner rule, 2026-10-26; refined 2026-10-26; card split 2026-10-27).**

- The panel shows **two bordered cards** (Submissions, Approval Status), not one component with two series; each card **owns its controls** (month, Break-down-by, PNG, Copy) and draws a **stacked vertical-bar chart** with a **constant bar width** and **inclined (rotated) x-axis labels** so long discipline / submitter names do not overlap. A panel-level **Bar/Pie toggle** keeps the full-set pie available. The former grouped-bar / concentric-ring toggle is replaced by the two-card layout.
- **Left chart — Submissions.** Per dimension value: **First Submission** (documents with no resubmission) and **Resubmission** (documents with ≥1 resubmission), each document counted once (Option A). For a **specific month** a third bar, **Under Review**, is added (D38) — see below.
- **Right chart — Approval Status.** Per dimension value for `APP` / `AWC` / `NAP` / `REJ` / `INF`, using the **first approval** per document. For **All months** a sixth bar, **SUR** (currently open review documents, D34), is added — Under Review is shown here, not in the Submissions chart, so it is never double-counted.

**Pie / ring view (owner rule, 2026-10-26; refined 2026-10-26).**

- The Pie / Ring view shows **two concentric rings that summarise the full set** (all disciplines and all submitters; it ignores the Break-down-by toggle). The per-dimension split lives in the two bar charts above. Outer ring = Submissions (First Submission + Resubmission; per document for All months, row-level for a month); inner ring = Approval Status (the five codes, plus **SUR** for All months). Both rings total the distinct-document count for All months, so the summary is not double-counted.

**Table (owner rule, 2026-10-26).**

- The C3 Breakdown summary table moves **below the two charts** and spans the **full panel width**. For All months the columns follow Option A (First Submission = no-resub documents, Resubmission = has-resub documents, Total Submitted = distinct documents, Total Under Review = open documents); for a specific month they are row-level with Under Review = D38.

**Under Review (decision D38; refined 2026-10-26).**

- **A specific month (D38):** the scope is every month up to and including the as-of month; the base count is every `SUR` row up to the as-of month, then deduct the First Submission and Resubmission rows that fall **in** the as-of month, so a new submission that is also a `SUR` row is attributed to First Submission / Resubmission, not to Under Review. The three series stay additive without overlap.
- **All months:** Under Review is the set of **currently open review documents** (latest row `SUR` with no Actual Return Date, D34), shown as **SUR** in the Approval Status chart/ring — not as a Submissions bar. This avoids double-counting a document's history.

### 3.4 Pipeline architecture (spec §3.8) and MDL reference

The sub dashboard reads two `.xlsx` workbooks, so spec §3.8 applies. Reuse suitable MDL parsing logic,
but load the sub dashboard modules natively in the browser. Do not bundle the page. The column tables
in this workplan document the source contract; the pipeline resolves positions at runtime
(see spec §3.8.3).

**Stages (spec §3.8.1)**
- S0/S1 `xlsx-reader.js` (adapt the MDL parser logic): acquire bytes and parse the container. Check
  module imports and browser support before reuse.
- S2/S3 `pipeline.js` (MDL `pipeline.mjs`, `buildModel` l.236): normalize rows to typed `records`;
  validate once; produce `issues[]` and `warnings[]`. No KPI or chart math here (MDL comment l.493–494).
  Discard the raw `workbook` after S2; keep only `records` + `contract` + `meta`.
- S4 `render.js` `deriveView` (MDL `render.mjs` l.651): the sole source of KPI, chart, and overdue
  math. It applies the global filters to `records` to build the single `active` set, then
  aggregates.
- S5 `render.js`: paint the DOM. Write-only — does not read the DOM to decide (spec §3.8.2 rule 6).
- S6 `render.js`: on a filter change, re-run `deriveView` only; does not re-read the file (spec §3.8.2 rule 5).

**Mandatory pipeline rules (spec §3.8.2)** — satisfy each; the Tier-1 harness checks several: 1. One
aggregation engine (S4 only). 2. Discard the raw parse after S2. 3. Validate once at load. 4. Derive on
demand, with no I/O. 5. No re-parse on a filter change. 6. Render is write-only. 7. Single `STATE` object
(`render.js` `STATE`, MDL `render.mjs` l.809) — no state in DOM attributes. 8. Per-stage `try/catch`
(for each stage transition wrapped; MDL `pipeline.mjs` / `render.mjs`). 9. As-of = the viewer local date,
built from local date parts, does not use `toISOString()` (MDL `pipeline.mjs` l.242–243); project-start is the
S-curve origin only. 10. Blank and formula-error are the same absent state (§3.8.4).

**Contract-driven parsing (spec §3.8.3)** — the MDL `Code` sheet supplies the MDL field map, lookup
domains, and rule wording. Discover its tables at runtime. For the Submittal Log, discover fields from
its row 1 headers after trimming spaces and ignoring letter case. Treat the headers as the workbook-owned
field map. Read status domains and rule text from the log workbook `Code` sheet. Do not hard-code column
letters, row numbers, or allowed-value lists. A missing or repeated required header is a structural
error. Stop the affected views and show the error in `#errBanner`.

**Value normalization (spec §3.8.4)** — treat a blank or a formula-error token as absent (`undefined`).
Use a shared `isExcelError(v)` predicate (MDL `pipeline.mjs` l.52, `EXCEL_ERROR_TOKENS` l.48). Accumulate
a per-column error count and show one fatal strip per affected column in `#errBanner` (MDL `pipeline.mjs`
l.381). This is a parse step, not a `V-xx` code, and is not pushed to `model.issues`.

**Testability (spec §3.8.5)** — ship `test/pipeline.test.mjs` that imports `engine/pipeline.js` and tests
representative workbook data. Assert record counts, known KPI values, lookup values, and validation
counts. Check rule wording and severity against the workbook when it defines them. Run the tests with
the approved test runner before release. The layout harness may compare pipeline values with the page.

---

## 4. Dashboard Modules

### 4.0 App shell and layout

The dashboard uses the shell defined in `AGENTS.md` §18.2 (MDL two-row header + left navigation
sidebar), updated 2026-10-24. It implements that shell in project-local CSS in the project-root
page and JavaScript modules under `engine/`. The shell has a navy title bar (~56 px) and a white
menu bar (~48 px), a resizable 240 px navy left sidebar, a flexible content area, and a ~30 px
full-width navy status bar. There is no 48 px icon bar and no right sidebar. Project-local UI
assets implement the dimensions and behavior from the dashboard UI spec.

- The title bar holds the logo (white chip) and the title stack (project title + meta line).
- The menu bar holds actions (Load Data, Export), the global filter group, Search, Warnings, Settings, and Help.
- The left sidebar holds the page links (navigation) and the file-loading panel. It is collapsible and resizable.
- The content toolbar holds the page title and actions (layout button). The shared filter area holds the search panel and the warning area.
- The content area owns the dashboard panels. The layout button selects one, two, or three columns. Panel widths must fit the available content width.
- The warning area stays inside the content area. The label stays `Warnings` when the area is open or collapsed.
- Settings and Help open modal dialogs (they are no longer a right sidebar).
- The status bar shows MDL file name, Submittal Log file name, and load state on the left. It shows the dashboard version on the right.
- Default theme is light (spec §18.4, updated). Five themes remain available.
- Print hides warning notices as the dashboard spec requires.

**UI assets:** Dashboard pages do not use repository `common/` files. They implement the shell and
tokens in project-local assets whose paths this workplan defines. Stable shell markers follow spec §3.1
(`titlebar`, `menubar`, `left-sidebar`, `content`, `statusbar`) and allow harness checks independent of CSS class names.

### 4.1 Global controls

The menu-bar filter group contains the five global dimensions: Discipline, Stage, Submission Status,
Approval Status, and Submitted By. Each is a **multi-select** trigger — `.tf-btn` with a count badge
opening a `.tf-panel` of `.chips` toggles led by an `All <dimension>` master (spec §7.1 B1 + B3). The
group also holds the Search button with its panel and the Warnings toggle, as MDL does. §7.2.7 point 5
records the dimension list; see D15 for the cardinality decision. The Discipline dimension lists every
discipline in the plan **and** `Unknown` when a submission carries it; `Unknown` is ticked by default, so
no row is dropped (D37). Load Data and Export use the button rules in the dashboard UI spec and accessible labels. File selection
uses the file panel behavior defined by the dashboard UI spec; the user selects both workbooks for each load. The workplan records this
project-specific choice under §8. D13.

### 4.2 Navigation and sidebars

The left sidebar uses the collapse, resize, and accordion behavior defined by the dashboard UI spec. It switches pages and holds the
file-loading panel. It does not repeat any global filter. The menu bar holds actions, the global filter group, Search, Warnings, Settings, and Help. There is no right sidebar and no icon bar; Settings and Help are modal dialogs.

### 4.3 Overview page (KPI Overview and charts)

KPI Overview (§5): first panel, title `KPI OVERVIEW`, inline `?` (help, left) and `−` (collapse,
right). Six KPI cards in the shared auto-fit grid:

| KPI | Source |
|---|---|
| Documents Logged | distinct `Document No.` in the filtered Submittal Log, trimmed and upper-cased (D32); includes the 16 `V-29` orphans; counts documents, not rows (see §3.3.1) |
| Documents Submitted divided by In Plan | numerator = plan-backed documents with a linked log submission (date or non-"not-submitted" status); denominator = planned rows with a `Document No.` excluding `Deleted`/`Void`/`Superseded` but counting a blank `Stage` (D33); duplicate-ID rows stay in the denominator but ambiguous links drop from the numerator (see §3.3.1) |
| Under Review (SUR) | distinct `Document No.` whose latest filtered row is `SUR` with no `Actual Return Date` (D34); a `SUR` row with a return date raises V-32 and is excluded |
| Approved (APP+AWC) | distinct `Document No.` with any row whose `Approval Status` is `APP`/`AWC` (D34); the first (earliest) approval status decides |
| On-Time Return Rate | `Flag On Time` average over every filtered row with a target return date; each log row is one case, **not** grouped by `Document No.` |
| Avg Review Delay | mean of recalculated `Review Delay Days` over the same rows; each log row is one case, **not** grouped by `Document No.`; open rows before target date contribute 0; early returned rows keep the workbook negative value |

Overview charts — three **combined interactive charts** (SVG, dependency-free, adapted from the MDL chart
kit). Each chart carries its own control cluster (§4.1 / spec §4.2) and re-renders `deriveView` on the
single `active` set (S4); no DOM recompute. The global Discipline filter still applies across each chart.

- **C1 Schedule Performance (S-Curve) — full width** (`.card.full`, spec §4.2): reconciles plan vs
  actual vs forecast submissions. Four series (workplan D35): **Plan** = MDL planned first-issue rows
  (`Document No.` + planned first-issue date); **Actual** is split because `Document No.` + `Submission
  Date` repeats for a document's re-issues — **Actual First Submission** counts each `Document No.` once
  on its earliest `Submission Date` (unique documents issued), and **Actual Resubmissions** counts every
  Submittal Log record that is not that document's first submission, **per record, ignoring `Document
  No.`**; **Forecast** reads MDL's forecast series first and falls back to `Plan × 1.04` when MDL has
  none. Monthly **bars** show the period quantity (`pNew`, `fNew`, `aFNew`, `aRNew`); **cumulative lines** show
  the absolute running totals (`pCum`, `fCum`, `aFCum`, `aRCum`), anchored at the earliest data date and
  never rebased by the window. Cumulative Actual (both) runs flat to Today. Repeated `Document No.` stay
  as separate rows and raise `V-26`; blank `Document No.` records count in Resubmissions (they cannot be
  deduped). **Controls**: Month / Quarter / Year **grain toggle**, **Bars** toggle, **period brush**
  selection (scopes the x-range), **series multi-filter** (Plan / Forecast / Actual First /
  Actual Resubmission), `⤓ PNG`, `⧉ Copy` — period + range text left, filters then exports right (spec
  §4.2 rev 1.27). In-SVG legend above the plot (§4.2 rev 1.62, attached-table rule), Start (red dashed) + Today (grey dashed) lines, +1 month tail,
  shared `Docs` scale, hover snap line + floating window. This chart spans the selected content width.
  **Attached table (normative, spec §4.2 rev 1.59; §8.2 assertion 21).** The C1 chart board MUST
  carry an **attached table** below the curve, inside the same `.sc-board`. The rule is universal:
  metric rows come from this dashboard's data and workplan; no row is fixed by the spec. One
  `.c1-grid` CSS grid is the alignment container. Set `--c1-gutter:104px` and `--c1-cols:N` once,
  then use `grid-template-columns:var(--c1-gutter) repeat(var(--c1-cols),minmax(0,1fr))` and
  `column-gap:0`. Column 1 holds the Y ticks, the Y caption and the metric labels. Columns 2..N+1
  hold one period each. One `<svg role="img">` draws the curve in `.c1-plot`, which spans columns
  2..-1 of row 1; use `xc(i)=(i+0.5)*W/N`, where W is the measured width of that cell. A
  `ResizeObserver` on `.c1-plot` MUST recompute W and redraw on every width change (§3.4.1); a
  `window` resize listener alone is not sufficient. One native `<table>` (Option B) sits in one
  grid item spanning all columns. It MUST carry a short `<caption>`, a `<colgroup>` driven by the
  same CSS variables, `table-layout:fixed`, `<th scope="col">` month cells and `<th scope="row">`
  metric labels. The `<colgroup>` widths MUST match the `.c1-grid` tracks, so the SVG, the headers
  and the values share one horizontal boundary per period. ARIA table roles MUST NOT be used;
  `display:contents` MUST NOT be applied to table elements (§0, accessibility tree). Static HTML
  cells MUST show the table without scripts; the script MUST rebuild the same cells. A wide period
  MUST scroll inside the board, never the page (§3.4.1); print MUST show the full grid. Use
  `MMM YYYY`, put `Reporting Month` in the corner cell left aligned above the X labels, use 1 px
  light rules only, keep the Start and Today reference lines and omit the as-of subtitle. The panel
  edge plus one `.sc-board` are the only borders; add no third bordered wrapper (§4.1, I068).
  `⤓ PNG` and `⧉ Copy` MUST include the table. Rebuild it as a self-contained native SVG of
  `<rect>` and `<text>` following C3 `c3CardToSvg` (§4.1, rev 1.33); do not serialize only the
  curve and use no `<foreignObject>`. Keep `role="img"` on the SVG, keep every `scope`, link
  `aria-describedby` to `.chart-tip` only (§4.6) and keep every cell in the DOM when the grid
  scrolls. This table is not a bounded `.ds-table`; §4.3 and §7.2.15 do not apply. **CSV decision:**
  this attached table does not offer `⤓ CSV`, because §4 scopes CSV to `.ds-table`. Implementation
  is Wave 19 / T19.1 (✅ COMPLETE). The §4.2 rev 1.63 attached-table interaction is **T19.2**
  (✅ COMPLETE), logged as `I116`. See workplan revisions 2.91 and 2.92. Both review samples
  were relabelled: Option B adopted, Option A the pre-rev-1.63 baseline.
- **C2 Submission Flow & Delay** (shared layout grid): the monthly submission flow. **Controls**: view toggle
  *Stacked* (per-month status split: SUR/RTR/NTS/NFS, with an *Include NFS* toggle and a total) ↔
  *Delay* (monthly average `Review Delay Days`, not-yet-returned and not-due = `0`) ↔ *Funnel* (the
  former Status Funnel: Submitted → In Review → Returned → Approved drop-off).
- **C3 Breakdown** (shared layout grid): a single split-by-dimension panel. **Controls**: dimension toggle
  *Discipline* ↔ *Submitter*; metric toggle *Count* / *Plan vs Actual* / *Delay* / *Rework* /
  *Approval Mix* (the former Approval Mix donut is now a metric option, with its total in the centre);
  a Month selector and a Bar / Pie toggle. In the Approval Mix metric each dimension value draws two
  series — **Submissions** (New + Resubmission) and **Approval Status** (`APP`/`AWC`/`NAP`/`REJ`/`INF`)
  — as two bars or two concentric rings, never one stacked bar. New = first submission per `Document
  No.`; Resubmission = every later row per record; a specific month is row-level while All months
  counts per `Document No.` using the first approval (§3.3.2, D36). Overdue / lag cells are flagged.

**Regrouping note**: the earlier seven Overview charts plus the analytical panels are consolidated into
interactive charts. Folded here: *Approval Mix* → C3 "Approval Mix" metric; *S-Curve
Variance* → C1 "Per Discipline" view; the standalone *Coverage* panel → **Coverage** view on the Forward
and Overdue page (§4.8; C5 was removed from Analytical to avoid duplicating that page). Net
14 separate visuals → 6 charts. Each chart uses the active shared layout; C6 is on the Staffing page.

### 4.4 Submittals page (review and filter all details)

This page shows the Submittal Log as **one row per document** (D41), with the full submission history
consolidated into a toggleable detail under each row.

- **Document table (`.ds-table`, key `subdoc`)**: one row per `Document No.` (grouped from the filtered
  Submittal Log, ordered by `Submission Date`). Columns: a History toggle (▸/▾, default collapsed),
  `Document No.`, `Document Title`, `Discipline`, `Submissions` (revision count), `Current Submission
  Status` (latest row) and `Current Approval Status` (latest row). `Document Title` reads from the MDL
  planned row (`linkedPlannedId` → `planned.title`); it falls back to the submission's prolog subject
  (`fields['Document Title']`) when MDL has none (D41). `Discipline` likewise comes from MDL, falling
  back to the submission. One summary line (`N documents`) sits under the panel title.
- **Submission history (expanded)**: when the row toggle is open, a nested table lists every submission
  for the document, ordered by `Submission Date`: `#`, `Prolog / Transmittal No.` (per submission — a
  document may carry several distinct Prolog numbers, so this is shown per row, not consolidated),
  `Submission Date`, `Return Date` (`Actual Return Date`, blank if not returned), `Submission Status`
  and `Approval Status`.
- **Panel-local controls** (§7.1 B7 — no filter chrome, §7.2.7 pt 6): the column-visibility control uses
  its own `.cc-btn` class (no filter badge, no active-filter emphasis) and the floating `.column-chooser`
  panel; plus sort and a single-row quick filter. These resolve in S5 and change only this table.
- **CSV export** of the current table view (one row per document; Prolog / Transmittal No. exported as a
  flattened history column). The `⤓ CSV` button is right-aligned in the panel's `.table-tools` cluster.

### 4.5 Validation page (all validation details)

This page shows every validation detail in full. It is the full list that the warning bar summarizes.
Validation has three classes, kept distinct:

- **Structural (fatal, `#errBanner`)**: the workbook is unreadable, or a required sheet or column is
  missing. This blocks dependent panels. It is not a `V-xx` code.
- **Formula normalization (§3.8.4, `#errBanner`)**: a cell holds a formula-error token (`#VALUE!`,
  `#REF!`, `#DIV/0!`, `#N/A`, …). The value is set to absent; the pipeline counts affected cells per
  column and shows one fatal strip per affected column. This is a parse step, not a `V-xx` code, and is
  not pushed to `model.issues`.
- **`V-xx` business-rule validation**: data-quality and consistency rules. Each rule's code, message,
  and severity are defined in the workbook `Code` sheet and read at runtime (spec §3.8.3). The sub
  dashboard reuses the MDL `Code` sheet, so all codes are identical to MDL.

**Error-code catalog (`V-xx`)** — the MDL `Code` sheet defines `V-01`…`V-28` (frozen; do not change
code, Group, Rule, or Severity). The sub dashboard appends `V-29`…`V-33` for rules new to the
two-workbook link. Both the MDL `Code` sheet and the Submittal Log `Code` sheet carry the **identical**
full list.

**Code-sheet schema (MDL)** — the workbook `Code` sheet holds the validation block with four columns,
discovered **by label** (not by position) in MDL `pipeline.mjs` (field aliases at l.140–143; block read
at l.303–314):

| Column | MDL alias | Meaning |
|---|---|---|
| `Error Code` | `errorCode` | The `V-xx` key |
| `Rule` | `errorRule` | Rule text / trigger wording (message source) |
| `Severity` | `errorSeverity` | Error / Warning / Info (defaults to Warning if blank) |
| `Group` | `errorGroup` | Category: Domain / Cross-field / Workflow / Timeline / Referential / Completeness / Uniqueness |

The frozen `V-01`…`V-28` rows below already exist in the MDL `Code` sheet with their Group, Rule, and
Severity. The sub dashboard only appends the new rows in the second table, keeping the same four columns.

| Error Code | Trigger (Rule, per Code sheet) | Severity (per Code sheet) | Sub use |
|---|---|---|---|
| V-01 | Populated row with blank `Document No.` | per Code sheet | Reuse |
| V-02 | `Stage` not in domain | per Code sheet | If sub has Stage |
| V-03 | `UESH Discipline` not in domain | per Code sheet | MDL-only |
| V-04 | `Discipline Code` not in domain | per Code sheet | Reuse |
| V-05 | `Doc Type` not in domain | per Code sheet | MDL-only |
| V-06 | `Authority` not in domain | per Code sheet | MDL-only |
| V-07 | `Submission Status` not in domain | per Code sheet | Reuse |
| V-08 | `Latest Approval Status` not in domain | per Code sheet | Reuse |
| V-09 | 1st-issue date order wrong | per Code sheet | Reuse on sub dates |
| V-10 | `As-Built` = YES but `Actual 1st Issue Date` blank | per Code sheet | MDL-only |
| V-11 | Approval Status = APP but approval date blank | per Code sheet | Reuse if return = approval date |
| V-12 | `Stage` is a non-active stage | per Code sheet | MDL-only |
| V-13 | Code-sheet lookup block has a label but empty code | per Code sheet | Contract check |
| V-14 | `Project Code` / `Project Prefix` not in domain | per Code sheet | MDL-only |
| V-15 | `Document No.` contains `xxxx` | per Code sheet | Reuse |
| V-16 | `Submission Status` = RTR but Approval Status missing / VOID | per Code sheet | Reuse |
| V-17 | `Document No.` ≠ composed `G-H-I-J-K` | per Code sheet | MDL-only |
| V-18 | Issue date present but `Prolog No` / `Submission Status` missing | per Code sheet | Reuse (return date ⇒ status) |
| V-19 | `Submission Status` ⇔ `Prolog Number` both present | per Code sheet | MDL-only |
| V-20 | Approval Status in {APP,AWC,REJ,NAP} but issue / approval date missing | per Code sheet | Reuse (status ⇒ dates) |
| V-21 | Approval date present but status missing, or date before issue date | per Code sheet | Reuse |
| V-22 | Issue date present but `Planned` / `Forecast` missing | per Code sheet | Reuse (return present, submission date missing) |
| V-23 | Any date is in the future | per Code sheet | Reuse |
| V-24 | `BQ Number` present but not in BQ sheet | per Code sheet | MDL-only |
| V-25 | Required fields missing | per Code sheet | Reuse |
| V-26 | Repeated `Document No.` in MDL planned rows or Submittal Log records | Error per Code sheet | Preserve all rows and report the duplicate |
| V-27 | `As-Built` / `Vendor Data` not in {YES,NO} | per Code sheet | MDL-only |
| V-28 | 1st-issue date precedes declared project start | per Code sheet | Reuse if sub has project start |
| **V-29** | **Orphan**: Submittal Log `Document No.` not present in MDL scope | Warning | **New — mandatory** |
| **V-30** | `Actual Return` or `Target Return` earlier than `Submission Date` | Warning | **New** |
| **V-31** | Status conflict: `Approval Status` present while `Submission Status` = NFS; or `Resubmission Required` = Yes while `Submission Status` ∉ {RTR,REJ} | Warning | **New** |
| **V-32** | `Submission Status` = SUR but `Actual Return Date` present — an open review cannot have a return date | Warning | **New** |
| **V-33** | Registered `Document No.` has a blank `Planned 1st Issue Date` | per Code sheet | **New — MDL plan-row** |
| **V-34** | Registered `Document No.` carries an `Actual 1st Issue Date` but the Submittal Log holds no row for it — the two files disagree (I027 / I028) | Data quality | **New — MDL plan-row** |
| **V-35** | A submission carries no `Approval Status` and is not open under review — no recorded outcome (I099) | Data quality | **New — Submittal Log record** |

**New sub codes (append to the same four columns)** — define `Group`, `Rule`, and `Severity` explicitly;
these are new rows, not changes to existing `V-01`…`V-28` values:

| Error Code | Group | Rule | Severity | Note |
|---|---|---|---|---|
| **V-29** | Referential | Submittal Log `Document No.` must exist in MDL scope; otherwise the row is an orphan | Warning | **New — mandatory** |
| **V-30** | Timeline | `Actual Return` / `Target Return` must not precede `Submission Date` | Warning | **New** |
| **V-31** | Cross-field | `Approval Status` present while `Submission Status` = NFS; or `Resubmission Required` = Yes while `Submission Status` ∉ {RTR,REJ} | Warning | **New** |
| **V-32** | Cross-field | `Submission Status` = SUR (Submitted Under Review) but `Actual Return Date` is present — an open review cannot carry a return date | Warning | **New** |
| **V-33** | Data quality | Registered `Document No.` must carry a `Planned 1st Issue Date`; a blank date is a data-quality error (the row still counts in MDL totals, but no date-axis series can plot it) | Error | **New — MDL plan-row** |
| **V-34** | Data quality | The Master Document List shows the document as issued (`Actual 1st Issue Date` present) but the Submittal Log holds no row for that `Document No.` — the two files disagree; name the authoritative file | Warning | **New — I027 / I028** |
| **V-35** | Data quality | The submission carries no `Approval Status` and is not open under review — the document has no recorded outcome, so it cannot be counted in the Approval breakdown | Error | **New — I099** |

**Excel edit guide (how to add V-29…V-34)** — open each workbook, go to the `Code` sheet, and append
the `V-29`…`V-34` rows after the last `V-xx` row. The error block starts at row 1 with the headers `Error Code`,
`Group`, `Rule`, `Severity` (discovered by label, so the column letters below are only to help you find
them). Do **not** change the headers or any existing `V-01`…`V-27` row — appending rows is safe for MDL.

| Workbook | `Error Code` | `Group` | `Rule` | `Severity` | Rows to add |
|---|---|---|---|---|---|
| Master Document List | AI | AJ | AK | AL | 29, 30, 31, 32, 33, 34 |
| Document Submittal Log | K | L | M | N | 29, 30, 31, 32, 33, 35 |

Enter, per row, the four values (`Error Code` · `Group` · `Rule` · `Severity`):
- `V-29` · `Referential` · `Submittal Log Document No. not found in MDL scope — orphan (submitted but not in the plan)` · `Warning` — mandatory
- `V-30` · `Timeline` · `Actual Return or Target Return earlier than Submission Date` · `Warning`
- `V-31` · `Cross-field` · `Approval Status present while Submission Status = NFS; or Resubmission Required = Yes while Submission Status ∉ {RTR,REJ}` · `Warning`
- `V-32` · `Cross-field` · `Submission Status = SUR (Submitted Under Review) but Actual Return Date present — an open review cannot carry a return date` · `Warning`
- `V-33` · `Data quality` · `Planned 1st Issue Date is blank. Every registered document needs a first-issue plan date.` · `Error` — new, MDL plan-row
- `V-34` · `Data quality` · `Actual 1st Issue Date is present but the Submittal Log has no row for this Document No. The two files disagree — name the authoritative file.` · `Warning` — new, I027 / I028
- `V-35` · `Data quality` · `No Approval Status and not open under review. Every submission needs an outcome: APP, AWC, NAP, REJ or INF, or SUR while it is under review.` · `Error` — new, I099

`V-34` needs the `Actual 1st Issue Date` column. It is read as an **optional** MDL field
(`config/pipeline_contract.json` → `mdl.optionalFields`), so a workbook whose `Code` sheet does not map
it still loads; `V-34` then stays silent. Add the row to the Master Document List `Code` sheet only
(the Submittal Log never raises `V-34`).

Both the `MDL/` and `sub/` copies carry the same workbooks; the sub dashboard reads the `sub/` copies, so
update the `Code` sheet in **both** folders for each workbook. Run the dashboard's `harness-layout`
Tier-1/3 after the edit to confirm the codes are picked up.

**Status**: updated manually on 2026-10-23 and verified — all four `Code` sheets (`MDL/` and `sub/`,
Master Document List and Submittal Log) contain `V-01`…`V-32` with the labels `Error Code` / `Group` /
`Rule` / `Severity`; the existing `V-01`…`V-27` rows are unchanged. The 2026-10-24 formula review
found 183 log records with submission dates, 129 returned records, and 54 open records. The formula
cache includes negative delay values for early returns and can lag the current date.

**Notes**
- Repeated MDL `Document No.` values remain as separate planned rows and raise `V-26` Error.
  Do not merge or remove these rows. A log match to repeated MDL values is ambiguous and is not assigned
  to either planned row.
- The MDL workbook and the Submittal Log link by `Document No.`. A Submittal Log row whose `Document No.`
  is absent from MDL scope is an **orphan** and is reported by **V-29** (mandatory).
- MDL `Document No.` not in the Submittal Log is **NFS** (not submitted) — an expected coverage gap, not
  an error.
- `V-18` + `V-20` cover the rule "a review return date is present but the review or approval status is
  missing", applied to the sub dashboard's `Actual Return` / `Target Return` / `Submission Status` /
  `Approval Status`. No dedicated code is needed for that case.

**MDL impact of Code-sheet edits** (why we only append rows, never change columns):
- **Keep the four columns** (`Error Code`, `Rule`, `Severity`, `Group`) and their labels exactly. MDL
  discovers them by label; changing the labels or order, or omitting a column, makes MDL's `errorBlock`
  empty, so the MDL Validation page and `#errBanner` lose every message — a breaking change for MDL.
- **Adding `V-29`…`V-31` rows** with the same columns is safe: MDL's parser only gains inert entries;
  MDL never triggers them (no sub-specific fields in MDL data), so MDL behavior and the completeness %
  (a code constant, MDL `pipeline.mjs` l.495) are unchanged. Performance impact is negligible.
- **Do not change the `Group` / `Rule` / `Severity` of `V-01`…`V-28`** — that alters MDL's messages and
  severity and violates the MDL workplan rule "no silent wording change" (MDL workplan §6.4).

### 4.6 Settings page

Dashboard preferences the user can change and save in `localStorage`:
- Theme (light or dark).
- Panel columns (`One`, `Two` or `Three`) — §3.1 rev 1.86 / `I142`. The Settings modal holds the
  labelled `data-setting="layout"` select; the menu bar holds no layout button. One `updateLayout()`
  resolver writes `body[data-layout]`, `localStorage` and every layout select on load and repaint.
- Warning-bar visibility (show or hide).
- Default column set for the Document Detail table.
- Remember selected workbook file names. Ask the user to select both workbooks for each load.
- Optional persistent file access may use the File System Access API when the browser supports it and the user grants access.

### 4.7 Help page

- How to use the dashboard: load the two workbooks, use the global filters, and switch pages.
- Glossary of status codes: SUR, RTR, NTS, NFS and APP, AWC, NAP, REJ, INF.
- Data sources and version.
- Contact or issue link.

### 4.8 Forward and Overdue — the forward / coverage page

The side-menu page is **Forward and Overdue** (renamed from "Forward Plan"). It presents three views, all
rendered inside one `.c-card` (spec §4) that wraps the view toggle, the view-specific controls and the
table together:

- **Look-Ahead** (forward-only): documents becoming due in the next **1–4 weeks** (Horizon toggle (segmented), default
  4 weeks; the window starts at **+7 days**, so the current week is skipped — D44). It answers *what is
  coming* with three lanes — **to be first submitted** (MDL scope not yet lodged, by Planned / Forecast 1st
  Issue Date), **to be resubmitted** (latest submission `RTR` / `NTS`, not yet resubmitted, by
  `(actualReturnDate || targetReturnDate) + resubmitLead` — D45), and **to be returned** (open `SUR`, by
  `targetReturnDate`). Sorted ascending by due date; each row carries a status pill (`NFS` / `RTR` / `NTS` /
  `SUR`) and an `In (days)` numeric column. Per spec §4.3 the look-ahead is **forward-only** and must **not**
  overlap the Overdue list — overdue is the separate backward view below.
- **Overdue** (backward-looking): the same three categories as the forward lanes, but for items already past
  their date — **overdue to first submit**, **overdue to resubmit**, **overdue to return** — sorted descending
  by days overdue. This is the spec's separate backward list (§4.3 mirror rule), surfaced in the same page so
  forward and overdue share one screen.
- **Coverage**: the former standalone Coverage panel — MDL scope minus submitted documents (NFS), the
  planned-vs-forecast 1st-issue list (§3.3).

Every view's table offers a **`⤓ CSV`** export (right-aligned in the control row) that downloads exactly the
on-screen rows (UTF-8 BOM). The view toggle (`Look-Ahead` / `Overdue` / `Coverage`) is left-aligned in the
control row; the view-specific controls (Horizon, Lane, `⤓ CSV`) are right-aligned. The page is reached from
the side menu.

Every table shows **Document No.** and **Document Title** in adjacent columns, with column widths that show the full Document No. (150 px, pinned) and the full Title (300 px); the table scrolls horizontally on narrow viewports. The Horizon control is a **segmented toggle** (1/2/3/4 wks) that matches the Lane filter button style; the active choice is highlighted, and the Look-Ahead view shows a subtitle that states the window — "Next N weeks (+7 to +N×7 days): M documents due".

---

### 4.9 Analytical page (bottlenecks, delays, projected delays)

The Analytical page answers *where is it stuck* and *what is coming*. It carries a bottleneck KPI strip
and one combined interactive chart (C4 Turnaround & Aging) that follows the shared content layout.

**Bottleneck KPI strip — 5 live cards + 1 deferred (owner review, 2026-10-30).** The strip deliberately
omits *Overdue* and *Look-ahead*, which are covered by the dedicated **Forward and Overdue** side-menu page (§4.8), to
avoid duplication. The five live cards are distinct bottleneck lenses, each sourced from the **Submission
Log** (`view.active`) against `asOf = model.meta.asOfDate`; the Master Document List is not used by these
cards. Data source and calculation per card:

| Card | Data source | How calculated |
|---|---|---|
| **Long-due (aging SUR)** | Submission Log → `SUR` & `!actualReturnDate` (open, under review) | For each open SUR, `daysPastTarget = asOf − targetReturnDate`; distribute into **<30 / 30–60 / 60–90 / >90 days** past target return date (records without a target return date are excluded). Replaces the earlier `asOf − submissionDate` age basis. |
| **Rework Rate** | Submission Log → `flagResubmission` | `resubmitted ÷ total submissions`, shown as a % (denominator = total submission records). |
| **Avg Review Cycle** | Submission Log → `submissionDate` & `actualReturnDate` | Mean of `(actualReturnDate − submissionDate)` over records where **both** dates exist (per-record review duration). |
| **Avg Approval Cycle** | Submission Log → `firstSubmissionDate` & `firstApprovalDate` | Mean of `(firstApprovalDate − firstSubmissionDate)` per document; `firstApprovalDate` = first `AWC` / `APC` status date (derived), `firstSubmissionDate` = earliest `submissionDate` per document. |
| **Avg Review Delay** | Submission Log → `delayDays` | Mean of `delayDays` (negative = ahead of plan); already computed as `view.kpis.averageDelay`, reused from the Overview strip. |
| *(deferred)* **Required Review FTE** | — | `projected volume × review-hours/document ÷ productive-hours/reviewer`; deferred with the Staffing page (§4.10) until manhour benchmarks exist (Open Question §9.9). |

**Implementation status**: all six cards are implemented — Avg Review Delay (reused from
`view.kpis.averageDelay`) plus Long-due buckets, Rework Rate, Avg Review Cycle and Avg Approval Cycle, all
derived in `deriveView` (§11.3). Required Review FTE remains deferred with §4.10. See issue I079.

- **C4 Turnaround & Aging** (shared content grid): process-time analysis. **Controls**: *Scatter* (turnaround days on
  x, review-delay days on y, one point per submission) ↔ *Age buckets* (open SUR split <30 / 30–60 /
  60–90 / >90 d; overdue = past Target Return still open). Surfaces the bottleneck stage and where time
  is lost.

**C4 hover content (I152, owner approval 2026-11-19).** The shared §4.6 window shell and behaviour do not change. This section defines the C4 content that §4.6 places in the workplan. In **Scatter** view, each point window MUST show Document No., Title, Submitter, Submission date, Latest approval, Target return, Turnaround, Review delay and an overdue footer. The point color swatch MUST appear once beside the document number in the header. The body rows MUST use `label · value` with no swatch, following §4.6 rev 1.96. In **Age buckets** view, each row window MUST show the bucket count and share of overdue, then list **up to three documents**, sorted by days past target from highest to lowest. Each listed document MUST show Document No., Title, Submitter, Submission date, Latest approval, Target return and days past target. The list footer MUST state `Showing N of M. Sorted by days past target.` Document Title follows D41: linked MDL `title` first, then the submission Prolog subject. Latest approval follows the Submittals table: the latest submission row in the document group. Approval labels come from `config/ui_help.json` when present. Missing values render as an em dash. The bucket count and share keep their existing I079 calculation.

- **C5 Forward and Overdue** — *removed from the Analytical page* (2026-10-31). It duplicated the dedicated
  **Forward and Overdue** side-menu page (§4.8), which is unchanged and reached only via the side menu. The
  `forwardAndOverdue` derivation is retained; the Analytical page now carries only C4 in the shared content grid.

### 4.10 Staffing page (manhour / capacity analysis) — **DEFERRED**

> **Status: DEFERRED.** The Staffing page (and its C6 estimator) is specified but **not scheduled for
> build** until the user provides manhour benchmarks (discipline-weighted `review-hours/document` and any
> current-FTE basis). The menu item (§4.2) and the chart spec below are retained so build can start
> immediately when benchmarks arrive. See Open Question §9.9.

A separate side-menu page (§4.2) for the staffing question. It carries a staffing KPI strip and one
combined estimator panel.

**Staffing KPI strip (4 cards)**: Required Review FTE (Dec) · Current Throughput FTE (implied from
historical volume ÷ productive hours/reviewer) · Capacity Gap (+1.1 reviewers) · Review hours / doc
(discipline-weighted).

- **C6 Staffing Estimator** (full width): a **parametric** model —

  `Required review-FTE = projected volume × review-hours/document ÷ productive-hours/reviewer`

  where `projected volume` comes from §4.3 Plan/Forecast/Actual + Log trend (S4), `review-hours/document`
  is a **planner input** (discipline-weighted; e.g. simple 1.5 h, complex 3.0 h, portfolio weighted
  ≈ 2.2 h), and `productive-hours/reviewer` is a settings input (default 140 h/month). The panel compares
  the result with historical throughput to show the capacity gap, and declares the scope explicitly:
  *review/approval effort only — not drafting or coordination*.

**Feasibility boundary (important)**: the data gives **volume and throughput**, not **effort per
document**, so the manhour figure cannot be computed from the workbooks alone — it needs the
`review-hours/document` assumption. Treat the output as a *load / throughput* estimate, not an absolute
manhour number. **Open**: confirm the discipline-weight table for `review-hours/document` and whether a
current-FTE input is wanted (Settings, §4.6).

---

### 4.11 Chart hover floating window — spec & implementation (rev 2026-11-01)

**Design contract.** The hover floating window is standardized in the UI spec **§4.6** (rev 1.50). This section records the dashboard's implementation plan and current divergence; it does not restate the visual / behaviour contract.

**Component.** One `.chart-tip` window + one optional `.chart-snap` line, delivered by a **single delegated binder** (`bindChartHover(host)`) attached to each chart host. Point / geometry travels in `data-points` (`{cx, optional cy, html}`) and `data-geo` (`{W, H}`); the per-point `html` is authored by each chart's workplan § (C1 §4.2, C2 / C3 / C4 their §, KPI §4.9).

**Placement.** Chart boards: cursor-relative at `(+14, +14) px`, clamped on all four edges. KPI cards: below the card, centred / left-clamped, never covering the card.

**Current state / divergence.** Issues I080–I091 are resolved. Follow-up review **I092** corrected the C2 series-row layout and the missing `role="tooltip"`.
- **C1 S-curve** — implemented with the shared `.chart-tip` + snap line; the delegated binder was extracted in T-D1 and gained the opacity-only transition in T-D5 (**I086 resolved**).
- **C2 Submission Flow** — migrated to the tokenized `.chart-tip` in T-D1; the hard-coded dark style is removed (**I089 resolved**).
- **C3 Breakdown** and **C4 Turnaround & Aging** — migrated to the floating window in T-D3; native `<title>` replaced with per-element `data-tip` (bar segments, donut arcs, scatter points) — **I090 resolved**.
- **I152 (C4 content)** — the per-element `data-tip` payload now comes from exported `c4TipHtml()` and `c4BucketTipHtml()` renderers, using the detail fields defined in §4.9. The binder, ARIA state, placement and the §4.6 component contract are unchanged.
- **KPI cards** — gained the below-card floating window in T-D4, showing Purpose / Data source / Calculation per KPI — **I091 resolved**.
- **Cross-cutting (all resolved)** — `cursor:crosshair` affordance added to chart boards (I080); boards are focusable with `aria-describedby` and show the window on focus (I081); a touch tap-to-show variant is implemented (I082); series colour tokens are unique (I083); footer uses one unified `.chart-tip-foot` style (I084); the window updates only on datum change and fades via an opacity-only transition (I085 / I086); chart hosts and ancestors are `overflow:visible` (I088).
- **I092 (follow-up, resolved)** — C2 hover series row put the swatch, label and value as three separate flex children under `justify-content:space-between`, detaching the swatch from its label; the window also lacked `role="tooltip"`. Fixed: added `.ct-l` label group + `align-items:center` on `.chart-tip-row`, wrapped the C2 swatch + label in `.ct-l`, and set `role="tooltip"` on the window in `bindChartHover` (benefits every chart and KPI card). C2 swatch still uses a hard-coded hex (`c2Color()`); full tokenization of C2 status colours is a separate, larger task.

**Development tasks (proposed).**
- **T-D1** — **DONE (2026-11-01)**: extracted the delegated `bindChartHover` binder, renamed `.scurve-tip` / `.c2-tip` → `.chart-tip`, unified `.scurve-snap` → `.chart-snap`, and renamed the inner `.c2-tip-row` / `.c2-swatch` → `.chart-tip-row` / `.chart-swatch`.
- **T-D2** — **DONE** via T-D1 (the dark `.c2-tip` style was removed; C2 now uses the shared `.chart-tip`).
- **T-D3** — **DONE (2026-11-01)**: replaced every native `<title>` (C3 bar segments, C3 donut arcs, C4 scatter, C2 Delay) with the shared `.chart-tip` via per-element `data-tip`; native `<title>` is gone (**I090 resolved**).
- **T-D4** — **DONE (2026-11-01)**: every KPI card carries a below-card `.chart-tip` with Purpose / Data source / Calculation from `KPI_META` (**I091 resolved**).
- **T-D5** — **DONE (2026-11-01)**: added `cursor:crosshair` affordance, focusable boards + `aria-describedby` + show-on-focus (keyboard / screen-reader parity), a touch tap-to-show variant, the update-on-change guard with an opacity-only transition, and `overflow:visible` on chart hosts / ancestors (**I080 / I081 / I082 / I085 / I086 / I088 resolved**).

**Review sample.** `sub/ref/sample-hover.html` demonstrates the unified window across S-curve, grouped bars, pie and KPI cards (below-card placement, totals / percentages); it is the reference for the §4.6 implementation.

---

## 5. Validation Rules

- Excel structure contract (§3): required sheets and columns; missing column makes a fatal
  `#errBanner` notice.
- Formula-error cells are normalized to absent and counted per column; one fatal strip per affected
  column shows in `#errBanner` (§3.8.4 — not a `V-xx` code).
- S4 Derive is the sole source of KPI numbers; panels do not recompute from the DOM.
- `Unknown` is not a validation rule. It is the display label for a submission that has no MDL
  discipline (D37). The data-quality flags stay `V-26` (duplicate `Document No.` in the MDL) and `V-29`
  (log row outside the MDL scope).
- No duplicate global filter dimensions (§7.2.7): the sidebar holds navigation, and the shared filter area holds filters.
- Conformance record (spec §8): fill the §8 record in this workplan after build.

---

## 6. Technical Architecture

### 6.1 Stack decision (approved in Wave 1)

The dashboard UI uses native JavaScript modules in the browser, with no bundler or npm runtime
dependency. The project HTML file stays in the `sub/` root. A Python standard-library server serves the
page and project-local assets. Node.js is the approved test runner. No separate data-preparation helper
is required. Keep the dashboard page in the project root, its JavaScript modules in `sub/engine/`, and its UI help data in `sub/config/`. Do not create `sub/ui/`, `sub/data/`, or `sub/output/` solely to meet a folder convention.

### 6.2 Project file layout

```
sub/
  archive/  config/  docs/  engine/  log/  test/  workplan/
  knowledge.json
  TWRP C3B2 - Document Submittal Dashboard.html   (dashboard entry page)
  engine/xlsx-reader.js
  engine/pipeline.js
  engine/render.js
  config/ui_help.json
  serve.py
  test/pipeline.test.mjs
  test/render.test.mjs
```

The dashboard HTML stays in the project root. The browser holds loaded and derived data in memory;
CSV exports download through the browser. `ui/`, `data/`, and `output/` are not required. Create the
other required project folders and `knowledge.json` before source work.

### 6.3 Build

There is no HTML build step. Run the project `serve.py` from the repository root and open the
project-root dashboard page. Use Node.js to run JavaScript pipeline and render tests. Use the Python standard library for the local
server, as required by `AGENTS.md` §18.12.

---

## 7. Workplan (Waves)

### Waves

| Wave | Target / owner | Work and deliverable | Main risk and action | Pass condition | Status |
|---|---|---|---|---|---|
| 1 | 2026-10-24 / project owner and Codex | Approve this workplan. Select native browser modules, Python standard-library server, Node.js tests, and no optional data helper. | Open stack choice / record the approved stack before implementation. | Approval and stack choice are recorded; Wave 1 report is filed. | ✅ COMPLETE |
| 2 | 2026-10-24 00:34 UTC–01:17 UTC / developer | Create `knowledge.json` and the required dashboard project folders. Do not create `ui/`, `data/`, or `output/`. Keep existing `log/` and `workplan/reports/`. Wave 2.1 closes the schema gate. | The shared schema was absent at scaffold time; I002 was logged and resolved in Wave 2.1. | Required folders exist with `ui/`, `data/`, and `output/` excluded; JSON parses; no test files exist outside `test/`; schema tests pass for EKS, sub, and a graph example. File report and logs. | ✅ COMPLETE |
| 2.1 | 2026-10-24 01:13 UTC–01:17 UTC / Codex | Create and validate the shared knowledge graph schema for dashboard projects. Base the common content on the EKS sample and support typed page, component, definition, behavior, function, workflow, data, schema, issue, and update nodes with evidence-backed edges. | Existing EKS and sub knowledge files use different shapes; preserve both as compatible inputs while defining the graph extension. JSON Schema cannot check that edge endpoints exist; record this limit for a later graph integrity check. | Shared schema validates; the EKS sample and current sub knowledge file validate; a graph example validates; invalid structure fails; report and logs are filed. | ✅ COMPLETE |
| 3 | 2026-10-24 01:18 UTC–01:38 UTC / developer | Build and test S0–S3 data handling. Read both workbooks; normalize source rows; validate fields and rules; link submissions only to unique MDL rows; recalculate row delay and turnaround. | Changed workbook contracts / fail clearly and name the source; stale formula caches / compare returned values and recalculate open delays. | Twelve pipeline tests pass for both workbooks, source rules, validation, joins, calculations, and known totals; report and logs are filed. | ✅ COMPLETE |
| 4 | 2026-10-24 / developer | Build dashboard views and the file-load flow. Keep dashboard HTML in the project root. Run shell and layout harness checks in Chromium. | File pairing or layout errors / check both files and the dashboard UI spec. Chromium launch is available in the supported environment. | Both files load, views use the same model, Wave 4 UI and integration checks pass, and the report and logs are filed. | ✅ COMPLETE |
| 5 | After Wave 4 / developer | Run full regression tests. Check missing or swapped files, missing or repeated headers, formula errors, duplicate MDL IDs, orphan rows, multiple submissions per document, and filters against known totals. Compare calculated fields with workbook formulas and approved delay rules. | Stale formula caches or changing source data / use fixed dates and known workbook cases. | All required cases pass; conformance record is complete; report and logs are filed. | 🔷 PLANNED |
| 6 | After Wave 5 / project owner and reviewer | Review the two-file load flow by hand. | Load flow may hide file errors / check missing, swapped, and invalid files. | Review record lists results and remaining issues; project owner accepts the release. | 🔷 PLANNED |
| 7 | 2026-10-24 / CodeBuddy (AI) | Rebuild the non-compliant Wave 4 UI to the spec §18.2 shell with the MDL/PPP visual family: **light default**, **navy left sidebar**, MDL-rounded white panels/KPIs, and an MDL-style welcome card (logo from `./asset/logo.jpg`, expect box, drop zone, privacy note). Keep the verified data engine (xlsx-reader.js, pipeline.js, render.js). Archive the prior UI. | The prior UI was dark-themed and used a custom palette, so it did not look like the MDL/PPP/sample family; it also kept a white sidebar instead of MDL's navy sidebar. | Shell markers present; logo from `./asset/logo.jpg`; navy chrome + navy left sidebar; light default; MDL-rounded panels/KPIs; MDL welcome card; five themes; §8.2 gate items checked. **Note:** superseded by Wave 8, which updated `AGENTS.md` §18.2 / spec §3.1 to the MDL shell so this dashboard is fully spec-conformant. | ✅ COMPLETE |
| 8 | 2026-10-24 / CodeBuddy (AI) | Adopt the MDL shell as the project standard: update `AGENTS.md` §18.2 (two-row header + left nav sidebar; no icon bar/right sidebar; light default) and `Dashboard-UI-Design-Spec.md` §3.1/§3.2/§3.6. Rebuild the sub dashboard to Option B (MDL two-row header + navy left navigation sidebar, menu-bar filters, Settings/Help modals, MDL welcome card). Keep the verified data engine. Add a full-screen welcome overlay: the `#welcome-screen` shows with no dashboard parts (header, menu bar, left sidebar, status bar all hidden) until the workbooks load; `body.loaded` reveals the `.app` shell. Load failures show on the welcome screen. | The user did not request the 48 px icon bar or the right sidebar; they conflict with the MDL layout. The spec must match MDL rather than carry a deviation. The welcome must show alone, like MDL. | Shell updated and rebuilt; new markers `titlebar`/`menubar`/`left-sidebar`/`content`/`statusbar`; no `iconbar`/`right-sidebar`; light default; full-screen welcome (no dashboard parts) implemented and verified; data-engine tests still pass (16/16). Zero deviations from the updated spec. | ✅ COMPLETE |
| 9 | 2026-10-24 / CodeBuddy (AI) | Harden the welcome per the user's instruction and MDL: use the MDL ratio (full viewport, fluid) and the golden ratio (1 : 1.618) for fixed-proportion welcome surfaces; place the load buttons (Choose / Load) inside the file drop area; and remove the hardcoded project title from the welcome (the project/dashboard title renders from the loaded model after load). Update `Dashboard-UI-Design-Spec.md` §3.7 and `AGENTS.md` §18.2 to make these normative. | Before load the project title is unknown, so the welcome must not bake it in; MDL shows a generic tool name and renders the real title from the model. The drop area is the natural home for the load controls. | Welcome overlay implemented: golden-ratio drop (`aspect-ratio:1.618`) containing Choose + Load buttons; welcome shows no hardcoded project title (generic app label only); drag-and-drop extended to the welcome; shell title rendered from `model.meta.dashboardTitle` after load; spec §3.7 + AGENTS §18.2 hardened. Data-engine tests still pass (16/16). | ✅ COMPLETE |
| 4.1 | After Wave 4 / developer | Correct the discipline dimension (D37): derive `discipline` from the MDL join on `Document No.` and add `Unknown` to the Discipline filter and default set. | Wrong section-based discipline misclassified 94 rows (I047); `Unknown` rows dropped by the default filter (I048). | Pipeline and UI changes pass; the C3 Discipline view matches the MDL join; see `issue_log.md` I047 and I048. | ✅ COMPLETE |
| 4.2 | After Wave 4.1 / developer | Revise the C3 Breakdown panel (D38): split it into two side-by-side vertical-bar charts (Submissions: First Submission, Resubmission, Under Review; Approval Status: APP/AWC/NAP/REJ/INF), make the Pie/Ring view summarise all disciplines, and move the data table below the two charts at full width. Under Review deducts First Submission + Resubmission in the same month. | Wrong overlap of Under Review with First Submission/Resubmission (I052); layout regression in the panel grid (I049/I051). | Both charts render with vertical bars from the MDL join; Under Review no longer double-counts; table spans full width below the charts; pipeline and render tests pass (new C3 tests). T15.3, T15.4, T15.5, and T15.6 complete (refined 2026-10-26: All-months Under Review → SUR in Approval ring, Resubmission per document, approval = first, blank excluded; pie = two equal-total rings; table below at full width; C3 card split (Option 2) applied 2026-10-27). | ✅ COMPLETE |
| 18 | 2026-10-28 / developer | Submittals panel redo per owner review (D41): one row per document, consolidated toggleable submission history, Current Submission Status + Current Approval Status in the main row, per-submission Prolog / Transmittal No. in the expanded detail, MDL Document Title with prolog-subject fallback, right-aligned CSV, B7 column-visibility control, single summary line. Drill-down standardized per I068 (`.expandable` + real `.drill-btn`, accordion, CSS-rotated `.drill-chev`, `.sub` / `.sub-inner`). Added 2026-10-29: I069 (drill-cell ellipsis) and I070 (B7 chooser + filter selection semantics, D42). | Cross-panel regression — additive change: exposes `view.documents`; KPI Overview, C1–C3, Analytics, Validation, Forward Plan read their own structures and are unaffected. | Pipeline and render suites pass 38/38 (owner-confirmed); standalone HTML rebuilt (259,121 B after I070); Chromium checks recorded in I069 and I070; harness run recorded in `test_log.md` 1.19–1.20 (Tier 1 9/9, Tier 2 pass, 131 passed / 5 failed after the I-95 selector fix; open items: planned count 7,631 vs 7,513 under owner discussion, table #0 resize restore 171→162px, C1 Start/Today reference lines absent). | ✅ COMPLETE |
| 19 | 2026-11-05 / CodeBuddy (AI) | Add the C1 S-curve **attached table** per spec §4.2 rev 1.59 and §8.2 assertion 21 (I116, T19.1). One `.c1-grid` alignment container with `--c1-gutter` / `--c1-cols` tracks; one `<svg role="img">` whose host carries a `ResizeObserver`; one native `<table>` (Option B) in one spanning grid item with `<caption>`, `<colgroup>`, `<thead>`, `<tbody>`, `scope` and `table-layout:fixed`; metric rows from data; static and rebuilt cells with the same structure; one `.sc-board` border and no third wrapper; PNG/Copy rebuilt as native `<rect>` / `<text>` following C3; no ARIA table roles. Review mock: `sub/ref/sample-c1-table.html`. | Column drift between the SVG X points and the table columns after a reflow; a duplicate bordered wrapper; an export that omits the table. Guard with one shared set of CSS variables, a `ResizeObserver` redraw, §8.2 assertion 21 and gate row 11. | §8.2 gate row 11 checked; assertion 21 passes in the harness and the dashboard suite; static cells show without scripts; rebuilt cells keep the same structure; PNG/Copy include the table; render and pipeline suites pass; standalone HTML rebuilt. **T19.2 (✅ COMPLETE):** UI spec §4.2 rev 1.63 promoted the reviewed Option B attached-table interaction into the production build (four tokenised gradients, one hidden month band, `data-c1col`, two-way chart / table column sync, chart-only `.chart-tip`); both review samples relabelled; `build/standalone.mjs` rev 0.2 made the rebuild idempotent; `harness-layout/harness.mjs` rev 1.19 fixed the I-96 windowing trigger. Full harness 2082 passed / 0 failed / 0 advisory / 29 skipped. See revisions 2.91 and 2.92. | ✅ COMPLETE |

### Tasks by wave

| Wave | Task | Category | Status | Work | Issues |
|---|---|---|---|---|---|
| 1 | T0.1 | [Docs] | ✅ COMPLETE | Align the workplan, shared spec, and harness with project-local dashboard UI assets and the shell contract. | — |
| 2 | T2.1 | [Scaffold] | ✅ COMPLETE | Validate `knowledge.json` against the shared schema; see report SUB-REPORT-W2.1-001. | — |
| 2.1 | T2.2 | [Schema] | ✅ COMPLETE | Create the repository-level knowledge graph schema; schema tests pass. | — |
| 3 | T3.1 | [Pipeline] | ✅ COMPLETE | Add the project-local XLSX reader and source-contract pipeline with validation. | I003 (resolved) |
| 4 | T4.1 | [UI and integration] | ✅ COMPLETE | Build dashboard views and the file-load flow; Tier 1–4 harness checks pass. | I003 (resolved) |
| 4.1 | T15.1 | [Pipeline] | ✅ COMPLETE | Derive discipline from the MDL join on `Document No.`; remove the section-header rule (D37). See TEST-017. | I047 |
| 4.1 | T15.2 | [UI] | ✅ COMPLETE | Add `Unknown` to the Discipline filter list and default set so unlinked rows stay counted (D37). See TEST-017. | I048 |
| 4.2 | T15.3 | [UI] | ✅ COMPLETE | Split the C3 Breakdown into two side-by-side vertical-bar charts: left = First Submission, Resubmission, Under Review; right = Approval Status (APP/AWC/NAP/REJ/INF). Both vertical bars. See TEST-018. (Refined 2026-10-26: All-months left chart = First Submission + Resubmission only; Under Review moves to the Approval ring as SUR; Resubmission per document; approval = first; blank Document No. excluded. Card split 2026-10-27: two stacked-bar cards, each with own controls; constant bar width; inclined labels.) | I049 |
| 4.2 | T15.4 | [UI] | ✅ COMPLETE | Pie/Ring view = full-set All-months summary. It ignores the Break-down-by (Discipline/Submitter) toggle and always shows the whole dataset (all disciplines + all submitters) for the selected month/scope. It draws two concentric rings that both total the distinct-document count: outer = Submissions (First Submission = documents with no resubmission; Resubmission = documents with ≥1 resubmission); inner = Approval Status (APP/AWC/NAP/REJ/INF + SUR, where SUR = currently open review documents). Under Review is shown in the Approval Status ring (as SUR), not the Submissions ring, so it is not double-counted. Approval Status uses the first approval status per document (the design is approved and downstream work proceeds; the latest approval would delay that signal). Rows with a blank Document No. are excluded, so each ring totals the distinct-document count. The two side-by-side bar charts (T15.3) carry the per-dimension split. See TEST-018. (Refined 2026-10-26: All-months outer ring = First Submission + Resubmission, inner ring adds SUR; a specific month adds Under Review as a third outer segment and shows counts only, no percentages; both rings equal the distinct-document count.) | I050 |
| 4.2 | T15.5 | [Layout] | ✅ COMPLETE | Move the C3 data table below the two charts, full width. The `.c3-body` is now a vertical flex stack: the chart cards (`c3-cards`) on top, the summary table (`c3-summary`) below at full panel width, so the exact numbers are never hidden beside the chart. See TEST-018. | I051 |
| 4.2 | T15.6 | [Pipeline] | ✅ COMPLETE | Under Review deducts First Submission + Resubmission in the same month (D38). See TEST-018. (Refined 2026-10-26: D38 applies to a specific month; All-months Under Review = currently open documents, D34, shown as SUR in the Approval ring.) | I052 |
| 16 | T16.1 | [Layout] | ✅ COMPLETE | Split-header table (`.ds-table`, §7.2.15) follows the screen / window width: `wireSplitHeaders` `syncWidth` scales the cached column widths to the new container width on resize, keeping drag ratios and the pinned-column offset aligned. The shell, panel grid, KPI cards and most charts already followed the screen; the C3 stacked-bar chart stays fixed-width by the constant-bar-width requirement. See TEST-018. | I053 |
| 16 | T16.2 | [Layout] | ✅ COMPLETE | Split-header table (`.ds-table`, §7.2.15) also follows browser zoom (Control + mouse scroll): `bindSplitResize` adds a `window` / `visualViewport` resize listener that re-runs every registered `syncWidth`, rescaling the cached column widths to the new screen scale so the table fills the panel like the KPI reference. `ResizeObserver` alone missed zoom. The C3 stacked-bar chart stays fixed-width by the constant-bar-width requirement (spec §3.4.1). See TEST-018. | I054 |
| 16 | T16.3 | [Layout] | ✅ COMPLETE | Panel grid (`.panel-grid`) follows browser zoom like the KPI `auto-fit` grid: `.panel` is `min-width:0; min-height:0`; tracks use `minmax(0,1fr)`; `@media` breakpoints drop columns (3→2→1 for `three`, 2→1 for `two`) as the width shrinks, with `data-layout` as the maximum count. `.c3-cards` uses `minmax(0,1fr)`. No panel keeps a fixed first-render column count on zoom. The C3 stacked-bar chart stays fixed-width by requirement (spec §3.4.1). See TEST-018. | I055 |
| 16 | T16.4 | [Layout] | ✅ COMPLETE | C3 panel controls / pie redesign:
| 16 | T16.5 | [Layout] | ✅ COMPLETE | C3 breakdown shows all MDL disciplines
| 16 | T16.6 | [Layout] | ✅ COMPLETE | Fixed the C3 Bar card PNG/Copy regression from I057: the per-card PNG/Copy buttons serialized a missing `<svg>` (the bars became a CSS grid). Added `c3CardToSvg(btn)` (native-SVG rebuild of the card) and routed `serializeC3Svg` / `exportC3Png` through it. See TEST-018. | I058
| 16 | T16.7 | [Layout] | ✅ COMPLETE | Added a Download button to the shared C3 Breakdown summary table (`c3Table` header with `data-c3export` → `exportC3TableCsv`, which reads the rendered `.c3-summary` rows from the DOM, skips `.ds-gut`, and saves `breakdown-table.csv` with a UTF-8 BOM). See TEST-018. | I059 (and all submitters) even at zero; each card draws bars inside one aligned CSS grid (bars + vertical axis labels + attached table): Submissions = Total Plan / First / Resub / Under Review; Approval = the codes. Shared summary table kept (Q8). See TEST-018. | I057 one shared `.c3-controls` cluster (Month + Break-down-by, hidden in Pie view) sits beside the charts and drives both cards; PNG/Copy stay per card. The Pie view renders the two cards (Submissions, Approval Status) as their own donuts (`c3PieCard(kind)` + `c3SingleDonut`), replacing the consolidated `c3PieSVG` two-ring card. The constant-bar-width bars are unchanged. See TEST-018. | I056 |

| 16 | T16.8 | [Layout] | ✅ COMPLETE | Add the C3 Breakdown bar y-axis grid lines + numbers (I060): scale the bars to a nice max (niceCeil of the largest category total), draw 5 horizontal grid lines at 0/25/50/75/100% of that max, and right-align the numeric tick labels in the metric-label column flush against the bars (no gap, aligned with the table below). Zero-discipline categories still show the grid; Pie cards exempt. Spec §4.2 (revision 1.34) and the harness bundled spec are already updated; see `sub/ref/sample-c3-grid-lines.html`. | I060
| 17 | T16.9 | [Logic] | ✅ COMPLETE | Bound the C3 All-months `Total Plan` to the as-of month (I061): `planCount` sums planned 1st issues only for months ≤ `model.meta.asOfDate` (matching `view.c1.asOf`), excludes blank-month (unscheduled) plans, and returns 0 when as-of is empty; a specific month still counts only its own planned 1st issue. Rule recorded in §3.3.2. | I061
| 18 | T18.1 | [UI] | ✅ COMPLETE | Rewrite the Submittals panel (`render.js` `submissions()`) to one row per document from `view.documents`; columns Document No., Document Title (MDL → prolog subject), Discipline, Submissions count, Current Submission Status, Current Approval Status, plus a history toggle. Single summary line (`N documents`). Resolved as I068. | — |
| 18 | T18.2 | [UI] | ✅ COMPLETE | Render the expanded submission history per document as a nested table: #, Prolog / Transmittal No., Submission Date, Return Date, Submission Status, Approval Status, ordered by submission date. Per I068 the toggle is the standardized `.expandable` row + real `.drill-btn` (`aria-expanded`/`aria-controls`), accordion, CSS-rotated `.drill-chev`, `.sub` / `.sub-inner` detail. | — |
| 18 | T18.3 | [UI/CSS] | ✅ COMPLETE | Right-align the CSV button (`.table-tools` flex, `.csv-btn` margin-left:auto) and restyle the column-visibility control to spec §7.1 B7 (`.cc-btn`, floating `.column-chooser`, no filter badge). | — |
| 18 | T18.4 | [Logic] | ✅ COMPLETE | Read `Document Title` from the MDL planned row (`linkedPlannedId` → `planned.title`); fall back to the submission's prolog subject (`fields['Document Title']`) when MDL has none. Discipline likewise from MDL, fallback to submission. | — |
| 18 | T18.5 | [Export] | ✅ COMPLETE | Update the Submittals CSV export (`dashboard.js`) to one row per document with the new columns; include a flattened Prolog / Transmittal No. (history) column. Render tests updated (38/38 pass). | — |
| 18 | T18.6 | [CSS] | ✅ COMPLETE | Remove the two dots after the Submittals drill chevron (I069). `.drill-cell` (0,1,0) lost the cascade to `.ds-table th, .ds-table td` (0,1,1), so the 24 px `.drill-btn` overflowed the cell and the browser painted a clipped ellipsis. The selector is now `.ds-table .drill-cell` with `overflow:hidden;text-overflow:clip`, so the button fits and the spec's 4 px padding applies for the first time. Spec §4.4 revisions 1.40–1.41; Chromium check `textOverflow:"clip"`, `clientWidth:32`, `scrollWidth:32`. | I069 |
| 18 | T18.7 | [UI/Logic] | ✅ COMPLETE | Rebuild the column-visibility chooser to §7.1 B7 and align the global filters with the data (I070). One shared `columnChooser` builder (master → note → divider → item list → footer), pinned identity columns ticked + disabled, tri-state master, `N hidden` + `Reset to defaults`, 380 px panel, `.cc-btn` + `aria-expanded`, stays open across a tick, outside click and Escape close it. Filters: `applyDefaultFilters()` ticks all five dimensions on load, blank values read `(blank)`, an empty tick set filters every row out. Spec §7.1 revision 1.42; pipeline 18/18 and render 20/20 pass; Chromium evidence in I070. | I070 |
| 18 | T18.8 | [UI] | ✅ COMPLETE | Remove the redundant in-panel `<details>` disclosure toggle from the Validation panel (`render.js` `validation()`) so the Rules and Issues tables show directly; add a `⤓ CSV` export to the Issues table tools, right-aligned beside `Columns`, with `exportKeyedTableCsv(key)` in `dashboard.js`. Spec §4 no-in-panel-disclosure rule (revision 1.43). | I071 |
| 18 | T18.9 | [UI/CSS] | ✅ COMPLETE | Reorganize the Validation panel to the spec §4.5 layout standard (revision 1.44): one `.v-summary` flex row (count + severity chips + meta line); each table in its own `.c-card`; a `.table-head` row aligning each card title with its tool cluster; clearer `Showing X of Y rows` count; default column widths giving Rules Description (≈420 px) and Issues Message (≈360 px) / Value (≈130 px) the most room. `table()` gained an optional `opts` (`widths`, `title`). | I072 |
| 19 | T19.1 | [UI] | ✅ COMPLETE | Built the C1 Schedule Performance **attached table** below the S-curve per spec §4.2 rev 1.59 and §8.2 assertion 21. One `.c1-grid` CSS grid with `--c1-gutter:104px` / `--c1-cols:N` tracks and `column-gap:0`; one `<svg role="img">` in `.c1-plot` spanning columns 2..-1, `xc(i)=(i+0.5)*W/N`, and a `ResizeObserver` on `.c1-plot` (§3.4.1); one native `<table>` in one spanning grid item with `<caption>`, `<colgroup>` driven by the same variables, `table-layout:fixed`, `<th scope="col">` month cells and `<th scope="row">` metric labels; no ARIA table roles and no `display:contents`. Metric rows come from data; no fixed row set. Static HTML cells show the table without scripts; the script rebuilds the same cells. `MMM YYYY` labels, `Reporting Month` corner cell, 1 px light rules, Start and Today lines, no as-of subtitle. Panel edge plus one `.sc-board` border; no third wrapper (§4.1, I068). The whole curve scales into the card through its `viewBox`, with no `min-width` and no horizontal scroll (owner decision 2026-11-06, see revision 2.88); print shows the full grid. PNG/Copy rebuild the table as native `<rect>` / `<text>` following C3 `c3CardToSvg`; `aria-describedby` links to `.chart-tip` only (§4.6). No `⤓ CSV` (§4 scopes CSV to `.ds-table`). Implemented 2026-11-06 in `render.js`, `dashboard.css`, `dashboard.js` and `test/render.test.mjs`; standalone HTML rebuilt. The whole curve scales into the card per the owner's 2026-11-06 decision (no horizontal scroll). See revision 2.88. | I116 |
| 19 | T19.2 | [UI] | ✅ COMPLETE | Promoted the reviewed Option B attached-table interaction into the production build per UI spec §4.2 rev 1.63: four tokenised `<linearGradient>` defs and `<path class="sc-area">` fills, one hidden pointer-transparent `.sc-hover-band` at `W / N`, `data-c1col` on every month `<th>` and `<td>`, two-way chart / table column sync, a chart-only `.chart-tip`, and §4.6 hidden-window ARIA state. `render.js` rev 0.10, `dashboard.css` rev 2.8, `dashboard.js` rev 2.4; `render.test.mjs` rev 0.11, `checks/sub.mjs` rev 1.9, `harness.mjs` rev 1.18. Tier 5 44 passed / 0 failed / 0 advisory / 1 skipped; full harness 2083 passed / 3 failed / 0 advisory / 28 skipped (3 I-96 windowing failures recorded, not fixed). Both review samples relabelled: Option B adopted, Option A the pre-rev-1.63 baseline. See revision 2.91. | I116 (rev 1.63) |

Record start and end timestamps for each wave. At each wave end, file a report in `workplan/reports/`
and update `issue_log.md`, `update_log.md`, and `test_log.md`. Record “not applicable” in the test
report and test log when a wave runs no tests. Do not mark a wave complete until its pass conditions
succeed. Wave 2 and Wave 2.1 are complete; I002 is resolved. Waves 3 and 4 include tests; Wave 5
runs full regression; Wave 6 is a manual owner review and release decision; Wave 4.1 corrects the
discipline dimension. Open issues I046, I047 and I048 are tracked in `issue_log.md`.

---

## 8. Decisions Captured from Review

- **D1 — Side panel is navigation only** (§4.2). The left sidebar switches pages and holds file controls. The global filter group lives in the menu bar (spec §3.1, updated 2026-10-24); the left sidebar does not repeat any global filter. No page name equals a global filter dimension. Rationale: spec §7.2.7 forbids offering a global dimension again.
- **D2 — Two workbooks read when loaded** (§6.1). MDL = scope, Submittal Log = history; joined on
  Document No. with submittal-log discipline as authority.
- **D3 — Existing `sub/ref/` prototype preserved** (§2). New artifact, no overwrite.
- **D4 — Shared shell and global controls** (§4.0–4.2). The dashboard uses the shell in `AGENTS.md` §18.2. Global filters live in the shared filter area below the content toolbar; actions stay in the toolbar. The sidebars use the shared shell behavior. This decision replaces the former two-row header proposal.
- **D5 — Source-contract parsing (spec §3.8.3)** (§3.4). Resolve source positions and lookup values from each workbook contract at runtime. The MDL `Code` sheet provides its field map. The Submittal Log uses its row-1 field headers and `Code` sheet where present. Missing or repeated required fields are validation errors.

- **D6 — Combined interactive charts replace 14 separate visuals** (§4.3, §4.9, §4.10). The Overview's
  seven charts and the Analytical panels are regrouped by shared question: C1 Schedule Performance
  (S-curve) · C2 Submission Flow & Delay · C3 Breakdown (incl. Approval Mix) · C4 Turnaround & Aging are on
  the Analytical page; **C5 Forward and Overdue was removed from Analytical** (2026-10-31) because it
  duplicated the dedicated Forward and Overdue side-menu page (§4.8); C6 Staffing Estimator is its own
  side-menu page (§4.10). Each chart has a control cluster (toggle/view) and re-renders `deriveView` on
  `active` (S4 only — no DOM recompute), reusing MDL's SVG chart kit.
- **D7 — Staffing is its own side-menu page** (§4.2, §4.10). The manhour/staffing analysis (C6) is a
  separate **Staffing** nav item, not folded into Analytical, so the capacity question is reviewed on
  its own with its own KPI strip. The menu label **Analytical** is retained. **Deferred**: scheduled
  only after the user supplies manhour benchmarks (§9.9); the menu item and C6 spec are retained.
- **D8 — Shared layout behavior** (§4.0): the status bar and sidebars follow `AGENTS.md` §18.2. The layout button selects one, two, or three content columns. The S-curve (C1) may span the content width. Panel grids must fit each selected layout.
- **D9 — Redundancy folded, not lost** (§4.3, §4.9): *Approval Mix* → C3 "Approval Mix" metric;
  *S-Curve Variance* → C1 "Per Discipline" view; standalone *Coverage* panel → **Coverage** view on the
  Forward and Overdue page (§4.8; C5 was removed from Analytical to avoid duplicating that page). The
  Status Funnel is **kept** as the C2 "Funnel" view (distinct stage drop-off). No chart is dropped
  outright — each original question remains reachable.
- **D40 — C2 Stacked view is a time-river stacked area** (§4.2, owner review 2026-10-27): the C2 Stacked
  view draws one band per submission status over a month (time) x-axis. **Counting rule**: band height =
  the count of **submission records (rows)** in that month, grouped by status — **per month only** (not
  cumulative) and **not** distinct `Document No.` (distinct-document counting is the KPI cards' job,
  D32/D34). The **NFS** band is the only MDL-sourced band: it counts planned documents not yet submitted,
  attributed to their **planned first-issue month**, and is computed from the plan — **not** read from the
  log's cached NFS array-formula column (issue I029). Design sample: `sub/ref/C2-TimeFlow-Sample.html`
  (Variant 1 = stacked area chosen over Variant 2 = centered streamgraph, because the streamgraph hides
  the absolute total). The Delay and Funnel views sit behind the Stacked/Delay/Funnel toggle.
  The **Funnel** view (owner rules 2026-10-28, reference `sub/ref` funnel sample) is a document
  pipeline drawn as a **vertical funnel to the right of a per-Discipline table** (table left, funnel
  right). The funnel's **top aligns with the first discipline row** and its **bottom — a cube block for
  Approved — aligns with the last discipline row** (the table header and Total row are outside the funnel
  span). Five stages, top → bottom: **Planned Deliverables** → **Submitted for Review** → **Under Review**
  → **AWC** → **Approved**. Counting: Planned Deliverables = MDL planned rows (D11 — each row is one
  planned document, repeated numbers stay separate, dated or not; row-level, consistent with C3 Total
  Plan). Submitted for Review = distinct `Document No.` with ≥1 submission row (D34). Under Review =
  latest submission `SUR` and no `Actual Return Date` (D34 guard kept). **AWC** and **Approved** are split
  by the document's **first approval** (earliest row that carries an approval code): AWC when that code is
  `AWC`, Approved when it is `APP` — disjoint, and distinct from KPI 4 (any-row `APP`/`AWC`). Band widths
  use **square-root compression** so a large ratio (e.g. planned 1000 vs submitted 100) does not make a
  stage a razor-thin sliver; a 14px floor keeps labels readable. The per-Discipline table repeats the five
  measures with a Total row. The Funnel is document-level for Submitted/Under Review/AWC/Approved (distinct
  `Document No.`), unlike the Stacked/Delay views, which are row-level per month.
- **D44 — Look-ahead horizon starts at +7 days** (§4.8 / §4.9, owner 2026-10-30). The Look-Ahead window is the next **1–4 weeks**, selectable, default 4 weeks. The lower bound is **as-of + 7 days** (the current week is skipped) and the upper bound is **as-of + horizon×7 days** (so 4 weeks = +7…+28 days). Bands are Week 1 (+7–13 d), Week 2 (+14–20 d), Week 3 (+21–27 d), Week 4 (+28–34 d). Overdue is excluded from the forward view (it has its own backward view, §4.3).
- **D45 — Resubmission target basis** (§4.8 / §4.9, owner 2026-10-30). The "to be resubmitted" target date = `(actualReturnDate || targetReturnDate) + resubmitLead`. A returned document (latest row `RTR` / `NTS`, no later resubmission) uses its **Actual Return Date**; a still-open review projects from its **Target Return Date**. `resubmitLead` (duration to resubmit) is a project config value (sample default 14 days). The Submittal Log `Review Period Days` (20 first / 14 subsequent) is read per row and is **not** hardcoded in the render layer.
- **D41 — Submittals panel: one row per document with consolidated, toggleable history** (§4.4, owner review 2026-10-28). The Submittals page groups the filtered Submittal Log by `Document No.` and shows **one row per document**. The main row carries the History toggle (▸/▾, default collapsed), `Document No.`, `Document Title`, `Discipline`, `Submissions` (revision count), `Current Submission Status` (latest row) and `Current Approval Status` (latest row). `Document Title` reads from the MDL planned row via `linkedPlannedId` → `planned.title` and falls back to the submission's prolog subject (`fields['Document Title']`) when MDL has none; `Discipline` likewise comes from MDL, falling back to the submission. The expanded detail lists every submission for the document, ordered by `Submission Date`: `#`, `Prolog / Transmittal No.` (per submission — a document may have several distinct Prolog numbers, so it is shown per row, not consolidated), `Submission Date`, `Return Date`, `Submission Status`, `Approval Status`. The CSV button is right-aligned and the column-visibility control follows spec §7.1 B7 (`.cc-btn`, floating `.column-chooser`, no filter badge). One summary line (`N documents`) sits under the panel title. The change is additive: it exposes `view.documents` (the existing `documentGroups`) and leaves `view.active` and every other panel's data intact.

- **D42 — Filter selection semantics** (§7.1, owner review 2026-10-29). Every global dimension starts
  with its full value set ticked; Stage keeps its three documented exclusions unticked, so its master
  starts indeterminate (9 of 12). A blank cell is a selectable value shown as `(blank)`. An empty tick
  set filters every row out — only an absent set means "no filter" — so the panel can never show
  "nothing ticked" while the dashboard shows every row. A tick applies at once and keeps the floating
  panel open; an outside click or `Escape` closes it. The B7 column chooser follows the same rules over
  its non-pinned rows. Recorded in spec §7.1 revision 1.42 and compliance checklist row 17.
- **D43 — Plan-row first-issue date is mandatory (V-33)** (§3.3.1, §3.3.2, owner 2026-10-29). A registered `Document No.` in an MDL planned row MUST carry a `Planned 1st Issue Date`. A blank date is a data-quality error (`V-33`, Error, Group `Data quality`), not an "unscheduled" state: the row still counts in MDL totals and the plan denominator, but no date-axis series (C1 plan, C3 Total Plan, Forward Plan) can plot it. Implemented in `sub/engine/pipeline.js` `parseMdl`; the 16:40 workbook `Code` sheet carries the `V-33` row (confirmed present; measured `V-33` = 1676 on the 2026-10-29 baseline). See workplan 2.49 and `issue_log.md` 0.65.
- **D10 — Warning display rules** (§4.0, §4.1): the visible toggle label stays `Warnings` in both states.
  The count stays in the badge. The warning area stays inside the content area and never covers either sidebar.
- **D11 — Row counts and duplicate IDs** (§3.3, §4.3): each MDL row is one planned record, and each log
  row is one submission record. Repeated MDL document numbers raise `V-26` and stay as separate rows.
  Links to repeated numbers are ambiguous. Coverage counts all MDL rows in plan and reports ambiguous
  links separately.
- **D12 — Calculated delay** (§3.3, §4.3): inspect workbook formulas before implementation and compare
  dashboard results with their logic. Keep negative delay for returned early records. For open records,
  show zero through the target date and positive overdue days after it, based on the viewer local date.
- **D13 — File selection and checks** (§4.6, §7): ask the user to select both workbooks for each load.
  This user-approved rule overrides the default-path button in `AGENTS.md` §18.7. Keep local picker,
  drag-and-drop, loaded-file list, and active-file status. Remember file names only. Test file pairing,
  headers, formula errors, duplicate IDs, orphan rows, multiple submissions, and known totals.
- **D14 — Repository UI standard takes priority** (§4.0–4.2): use `AGENTS.md` §18 for the shell,
  project-local assets, five themes, file panel, and layout behavior. The prior two-row header and single left
  sidebar proposal is withdrawn. Dashboard pages use project-local CSS and JavaScript; `common/` does not apply. Stable shell markers are
  defined in spec §3.1 and checked by `harness-layout`.
- **D15 — Global filters are multi-select** (§4.1, §7.1). Resolves I008. The five global dimensions
  are multi-select: each renders as a `.tf-btn` trigger with a `.tf-cnt` count badge that opens a
  `.tf-panel` of `.chips` checkboxes led by an `All <dimension>` master toggle. The filter state holds
  a `Set` per dimension, and an empty `Set` means no narrowing. Rationale: spec §7.1 B grammar ties
  chrome to cardinality, and §7.1 (rev 1.15) now requires a global dimension to accept several values
  at once because it re-derives the shared `active` set for every panel. The previous single-value
  native `<select>` controls and the local `.filter-control` class are removed.
- **D16 — Shared typography** (§6, §7.1). The dashboard uses the shared `--font-ui` stack and the
  normative type scale in spec §6 (body 13 px / 1.45, KPI value 22 px, KPI label 10 px uppercase,
  chart-card `h3` 13 px / 700, icon button 13 px / 600, filter trigger 12 px / 600, chip 11 px,
  severity chip 11 px / 700, system banner 12 px). MDL is the reference implementation.
- **D17 — Menu bar composition** (§3.1, §3.2). Resolves I009. The menu bar is one row and MUST NOT
  wrap; the five filter triggers sit in a flex row (`.tf-filters`) and the filter group scrolls
  horizontally when they do not fit. Its contents are: the actions group — **Load Workbook** as the
  highlighted `.btn-primary` control plus Export — then the filter group (the triggers, Search with
  its popover, Warnings), then Help. Settings moved out of the menu bar into the left side panel as
  its own menu. The theme button is removed and the theme design deferred. The left side panel no
  longer holds workbook-loading controls: the "Workbook files" section (Choose Workbooks, drop zone,
  file names, Load Data) is gone, and choosing workbooks is the menu-bar Load Workbook button, which
  loads when both are already selected and opens the picker otherwise.
- **D18 — Search popover follows MDL** (§3.1). Resolves I009. The popover is `.tf-panel.search-panel`
  at `width:min(92vw,640px)`, containing a `.search-row` (nowrap) with a `.search` group — a
  `select.inter-sel.is-attached` column picker joined to an `input.search-input` — plus Find
  (primary) and Reset. The visible "In" label is dropped in favour of `aria-label`, and the popover
  closes on an outside click.
- **D19 — Filter chrome follows MDL** (§7.1 B1, B3). Resolves I010. The trigger is text plus a count
  badge, with **no caret glyph**, and it is **borderless in the menu bar** — the base control keeps
  its 1 px `--border` and the menu-bar chrome strips it. The panel holds MDL's structure: a `.tf-all`
  `All <dimension>` master, a hint, a divider, then a `.tf-list` of `.tf-item` rows at 12 px. Spec
  1.17 revises B1 (no caret, borderless in the menu bar) and B3 (from `.chips label` pills to
  `tf-all` / `tf-item`), and fixes the type scale: menu row 12 px, count badge 10 px / 700.
- **D20 — The filter group is not a scroll container** (§3.1). `overflow` on `.filter-group` clips the
  floating panels that hang below the menu bar and makes their toggles unreachable — Playwright could
  not click them at all. The group is now `flex-shrink:0` with no `overflow`, as MDL has it. Spec 1.17
  replaces the earlier "scrolls horizontally" allowance with this rule.
- **D21 — Master toggle semantics stay the sub's** (§7.1 B3). MDL treats an empty selection as *no
  rows*; the sub treats it as *no narrowing*, so all rows show. MDL's model is not adopted. The master
  instead reflects an explicit "every value ticked", so unticking it clears the ticks without snapping
  back to checked. The panel hint says "Tick one or more values to narrow every panel", because the
  sub applies changes immediately while MDL defers them to panel close.
- **D22 — Help in the side panel** (§3.2). Resolves I010. Help sits next to Settings in one
  "Settings & Help" menu in the left side panel. The menu-bar right group is removed.
- **D23 — Menu-bar typography and alignment** (§3.1, §6). Resolves I011. Every control in the menu
  bar is bold: `.app-menu .btn` is 12 px / 600, matching MDL — it was 13 px / 400. The filter
  triggers were already 12 px / 600 and the Warnings count badge is 11 px / 700. Alignment follows
  MDL's split: the left-panel toggle, the load action and Export are left-aligned, and the filter
  group (triggers, Search, Warnings) is pushed to the right by `margin-left:auto` on `.filter-group`.
  `.app-menu` itself keeps no `justify-content`, because it has three children — toggle, actions,
  filter group — and `space-between` would strand the actions group in the middle. Spec 1.18 makes
  both rules normative and adds the 12 px / 600 row to the §6 type scale.
- **D24 — Title-bar and menu-bar spacing** (§3.1, §6). Resolves I012. Font sizes were already correct
  in both bars; the spacing was not. The title-bar rows gained MDL's `gap:2px` on `.ttl-stack` and
  lost the sub's `line-height:1.25`, and `.ttl` gained MDL's `line-height:1.2`. That moved the title
  bar from 70 px to 77.72 px, which is exactly MDL's height. The menu-bar gap went from 10 px to
  12 px, and `.app-menu .warn-toggle` gained MDL's `margin-left:6px`, so Search to Warnings is 14 px
  as MDL's is. The menu bar stays 1 px taller than MDL's 48 px because the sub keeps a 1 px
  `border-bottom` and MDL has none; that border is left in place deliberately. Spec 1.19 makes the
  spacing normative and adds the title-bar type-scale rows (17 px / 600 and 12 px / 500).
- **D25 — Title-bar logo and menu-bar control metrics** (§3.1). Resolves I013. Found by physically
  measuring both bars in Chromium: font sizes already matched, seven other properties did not. The
  logo is now 36 px with `flex-shrink:0` (it was 34 px and could shrink), the brand gap is 12 px
  (was 10), `.ttl-stack` has `min-width:0`, `.app-top` is `justify-content:space-between`, and
  `.app-menu .btn` carries MDL's `padding:7px 14px`, `min-height:32px` and `line-height:1.2` — it
  had 12 px padding, no min-height (so it rendered 31 px) and the inherited 1.45 line height.
  `.tf-btn` gained `line-height:normal`. The sub's global `.btn` is left alone, because it is used
  far beyond the menu bar and 13 px there is out of scope.
- **D26 — The sidebar toggle is compact** (§3.1). Resolves I014. The toggle inherited the menu-bar
  control's `padding:7px 14px`, so it rendered 39 px wide around an 11 px glyph, and it carried the
  bar's full 12 px gap after it. It is now `padding:7px 8px;margin-right:-4px` — 27 px wide, with an
  8 px trailing gap matching the 8 px inside the actions group. MDL gives no reference here: its menu
  bar has no sidebar toggle at all. Two things were kept: the 32 px height and 12 px / 600 type of a
  menu-bar control, and the 20 px at the left edge, which is the bar's padding, aligns the toggle with
  the title-bar logo, and matches MDL's content edge. Spec 1.21 makes the compact toggle normative.
- **D27 — The left panel holds menus only** (§3.2). Resolves I015. The sidebar is now three children:
  `nav.sb-menu.page-links` with the five page links, `nav.sb-bottom` with Settings and Help pinned by
  `margin-top:auto`, and the `div.resize-handle`. Removed the in-panel collapse toggle — it duplicated
  the menu bar's `data-shell-toggle="left-sidebar"` control — along with both section titles, the
  `.sb-section-body` wrappers and the `border-bottom` dividers. Six CSS rules collapsed into two. The
  **resizer is kept**: the spec requires `data-shell-resize="left-sidebar"` and the panel stays
  resizable, and it is not a menu item so much as a panel affordance. The panel's own 1 px right
  border is kept too, because it is the panel edge, not a divider. MDL offers no reference — it has
  no sidebar at all — so the spec defines the shape.
- **D28 — The left panel is sized to its menu titles** (§3.2). Resolves I016. The panel was 240 px for
  135 px of content, so 105 px was empty — a leftover of the old panel, which also carried a
  full-width collapse toggle and two section titles, all removed by I015. `--sidebar-w` is now
  **160 px**: the widest title, "Forward and Overdue" (renamed from "Forward Plan"), is ≈135 px at 14 px / 400,
  which with the button's 12 px horizontal padding and the panel's 10 px padding needs ≈175 px — the 160 px
  default no longer clears it; raise `updateSidebarWidth` min to ~190 px (the clamp runs on load whenever a width is The clamp in
  `updateSidebarWidth` had to move too: it was `min = 180`, and it runs on load whenever a width is
  saved in local storage, so a narrower default would have been forced back to 180 px. It is now
  **140**, the width at which the widest title still fits. The 25 px of slack is deliberate — it keeps
  the row clear of the 5 px resize handle and leaves room if a title grows.
- **D29 — No content toolbar; page name and layout toggle in the shell** (§3.1, §3.3). Resolves I017.
  The content zone no longer opens with a `.toolbar`. All three things it held duplicated the shell:
  the `#content-title` heading repeated the left-panel selection, the subtitle repeated the title
  bar's `.ttl`, and the `#layout-button` had no reason to live in the content. The page name is now
  a `.page-title` at the right of the title bar — the bar is `justify-content:space-between` and
  previously held only `.brand`, so the right half was empty — at 12 px / 600 with `aria-live="polite"`
  and updated from `paint()` instead of the removed `#content-title`. The layout toggle is a menu-bar
  control at the right end, after the filter group, with `margin-left:auto` so it is flush right
  before data loads and follows the group once the group is shown; it keeps the compact 8 px icon
  padding. Removing the zone dropped 68 px of chrome above the panels. Three harness checks asserted
  a `toolbar` zone, so `harness.mjs` revision 1.7 now asserts `filter-area` and `body` only.
- **D30 — The page label is large, plain text** (§3.1). Resolves I018. D29 put the active page at the
  menu-bar control scale — 12 px / 600 — inside a translucent pill. That read as a badge rather than
  as the page name, and it made the label the smallest text in the title bar, below the 17 px project
  title it sits beside. It is now **16 px / 600 at `line-height:1.2`**, one step below the project
  title so the two do not compete, with **no background, padding, border or radius**. Dropping the
  padding also put it back on the bar's 20 px edge, matching the brand group's left edge. The title
  bar stays 78 px tall because the label at 19.2 px is still shorter than the 57.75 px `.ttl-stack`.
- **D31 — Chart panels conform to §4 chrome** (§4). Resolves I019. The panel stylesheet diverged from
  the markup: it styled `.panel h3` while the renderer emits `<h2>`, so panel titles rendered at the
  browser default 19.5 px with no uppercase, no tracking and the body colour, and `.panel-head` had
  no rule at all — so the row was `display:block` and the Help control wrapped to the left instead of
  being pinned right. The Collapse toggle and the corner numbers did not exist. The panel now has a
  real `.panel-head` flex row, a `.panel-actions` cluster (Help first, Collapse last), `.panel[data-panel]::after`
  numbering, and the §4 surface metrics. **Numbering is assigned after insertion, in DOM order**, not
  from call order: Analytical built a panel before the point where it was placed, which produced
  `1, 2, 4, 3`. Only top-level panels are numbered — the nested sub-panel on Analytical inherits its
  parent's number and shows no badge, so the `::after` rule is gated on `[data-panel]`. Collapsed
  state lives in `state.collapsedPanels` rather than on the element, so `paint()` restores it. The menu bar stays 1 px taller than MDL
  because of its `border-bottom`, which MDL's menu bar does not have.
- **D32 — A repeated `Document No.` counts once in the KPI row** (§5). Project-owner business rule:
  one Submittal Log row is one submission **record**, and one document may be submitted and logged
  more than once, so a repeated `Document No.` is the same document. `Total Submissions` therefore
  overstated the document count. The card is renamed **`Documents Logged`** and computes the distinct
  `Document No.` over the filtered submission rows, trimmed and upper-cased, because one document
  appears in the workbook as both `131236-WSW46-CL-M-0002` and `131236-WSw46-CL-M-0002`. The count
  moves from 183 rows to **133 documents**; the Submittals table still shows all 183 rows. The Master
  Document List has the opposite rule: one row is one document, so a repeated `Document No.` is a data
  **error** (`V-26`) and the rows stay separate. The same normalisation was applied to the
  submission-to-plan join, which removed one false `V-29` orphan: the orphan count is now 16. Only
  card 1 is consolidated in this wave — `Under Review` (54 rows), `Approved` (92 rows, 62 documents)
  and the delay measures stay record-level, because a per-document value needs a tie-break rule for a
  document with up to 3 rows. I022 records that open question; D34 (2026-10-25) later resolves it —
  `Under Review` and `Approved` now also count per unique `Document No.` with the ordered-group
  tie-break, and a `SUR` row with a return date raises V-32.

- **D33 — MDL owns blank-field validation; sub counts the rows** (§5, §7). Project-owner decision. A
  planned row with no `Document No.` is not a planned document, so it is excluded from every plan
  measure — the rule MDL already applies. A planned row with a `Document No.` and no `Stage` **is** a
  planned document: a blank `Stage` is missing data, not an excluded stage, so the row is counted and
  the Stage filter lists it as `(blank)`. The Stage filter also lists `Deleted`, `Void` and
  `Superseded`; those three stay unticked by default, so they are not counted until the user ticks
  them. Blank-field validation stays with the MDL dashboard: sub adds no `V-02` for a blank `Stage`,
  and a blank `Document No.` is the MDL `V-01` defect. The plan total moves from 7513 to 7631, equal
  to MDL; `Documents Submitted / In Plan` reads 116 / 7631. Open follow-ups: I026 (sub still emits
  `V-01` for a blank `Document No.`) and I027 to I030.

- **D34 — Under Review and Approved count documents, not rows** (§5, §3.3.1). Project-owner rule
  (2026-10-25): the Submittal Log is a submission history, so one `Document No.` can appear in
  several rows (revisions). `Under Review (SUR)` and `Approved (APP+AWC)` now count distinct
  `Document No.` over the filtered submissions. Each document's rows are grouped and ordered by
  `Submission Date`: Under Review uses the **latest** row (it must be `SUR` with no `Actual Return
  Date`); Approved uses the **first** (earliest) approval status, and if that is `APP`/`AWC` the
  document counts. The two cards are independent — an approved document later resubmitted for review
  can appear in both. A `SUR` row that carries an `Actual Return Date` is contradictory; it is
  excluded from Under Review and raises **V-32** (Warning, Group `Cross-field`). D34 resolves I022.

- **D35 — C1 Schedule Performance shows four series (Plan, Forecast, Actual First, Actual Resubmission)** (§4.3, §3.3). The S-curve reconciles plan vs actual vs forecast submissions. **Plan** = MDL planned first-issue rows (`Document No.` + planned first-issue date). **Actual** is split because `Document No.` + `Submission Date` repeats for a document's re-issues: **Actual First Submission** counts each `Document No.` once on its earliest `Submission Date` (unique documents issued); **Actual Resubmissions** counts every Submittal Log record that is not that document's first submission, **per record, ignoring `Document No.`** (rework / re-issue volume). **Forecast** reads MDL's forecast series first; when MDL supplies none it falls back to `Plan × 1.04` (per bucket and cumulative), mirroring MDL I-85's sparse-forecast fallback. Bars show the period quantity (`pNew`, `fNew`, `aFNew`, `aRNew`); lines show the absolute cumulative totals (`pCum`, `fCum`, `aFCum`, `aRCum`), anchored at the earliest data date and never rebased by the window. Cumulative Actual (both) runs flat to Today. Edge cases: a blank `Document No.` cannot be deduped, so blank-doc records count in Resubmissions; duplicate `Document No.` follow the earliest-date rule and still raise `V-26`. The series multi-filter lists all four series; the grain toggle (Month / Quarter / Year) rebuckets all four; the period brush scopes the x-range only.

- **D36 — C3 Breakdown approval mix (§3.3.2, §4.3; refined D38 / Wave 4.2, 2026-10-26).** The metric draws two separate series per dimension value because the submission and approval columns are different log columns and can overlap. **Submissions** = First Submission + Resubmission; **Approval Status** = `APP`/`AWC`/`NAP`/`REJ`/`INF` + `SUR` (open review). **A specific month is row-level and ignores history:** First Submission = every `isNew` row in that month, Resubmission = every `!isNew` row, Approval Status = approvals in that month, and Under Review = D38 (SUR rows up to the as-of month minus that month's First/Resubmission). **All months is per `Document No.` (each document counted once):** First Submission = documents with no resubmission, Resubmission = documents with ≥1 resubmission (Option A — a document's history is one document, not 1 + N rows); Approval Status uses the **first approval** (earliest row with an approval status) so a document approved earlier counts once and downstream work proceeds; **SUR** = currently open documents (latest row `SUR` with no Actual Return Date, D34), shown in the Approval ring so it is not double-counted with Submissions. Both All-months rings total the distinct-document count. **Rows with a blank `Document No.` are excluded everywhere** (they are not documents).

- **D37 — A submission takes its discipline from the MDL join, not from the log section name** (§3.2, §3.3, §3.3.2, §4.1, §5). Project-owner rule (2026-10-25). The Submittal Log section rows (`ICA`, `Electrical`, `Mechanical`, `Building Services`) are **layout only**. A row whose `S.No` and `Document No.` are both blank is skipped, and `Prolog Subject` is never read as data. `Document No.`, trimmed and upper-cased, is the only key that relates a submission to its plan row and to every other row for that document, so the discipline comes from the plan row. The old rule read the section text as the discipline and was wrong for 94 rows: the `Mechanical` section holds 62 `Process` documents, 15 documents outside the MDL, 8 `Mech` and 1 `Piping`; the `Building Services` section holds 7 `BS` and 1 outside the MDL. Those rows carried `Electrical`, because an unmatched header was skipped in silence and the previous value persisted. The new rule has three outcomes: one MDL row → its discipline; several MDL rows → the shared discipline, else `Unknown`; no MDL row → `Unknown`. `Unknown` is a display label only, and it is a normal filter value that stays ticked, so its rows count. The current workbook resolves to `ICA` 80, `Process` 62, `Unknown` 16, `Electrical` 9, `Mech` 8, `BS` 7 and `Piping` 1. A duplicate `Document No.` in the MDL stays an MDL data-quality error (`V-26`, 7 353 rows today across 232 distinct numbers), and a log row outside the MDL scope stays `V-29` (16 rows).

- **D38 — Under Review starts from `SUR` rows and deducts First Submission and Resubmission in the same month (C3, Wave 4.2)** (§3.3.3). Project-owner rule (2026-10-26; refined 2026-10-26). **D38 applies to a specific month only.** The scope is every month up to and including the as-of month; the base count is every `SUR` row up to the as-of month, then deduct the First Submission and Resubmission rows that fall **in** the as-of month, so a new submission that is also a `SUR` row is not double-counted. First Submission and Resubmission keep their D36 definitions. The three series are additive without overlap. **All months does not use D38:** Under Review for the All-months summary is the set of currently open review documents (D34), shown as **SUR** in the Approval Status chart/ring.

### 8.1 Spec §3.8 conformance record

| Spec clause | Where satisfied | Status |
|---|---|---|
| §3.8.0 native browser modules, no bundler | `engine/xlsx-reader.js`, `engine/pipeline.js`, `engine/dashboard.js` | Complete — S0–S6 present after Wave 7 UI rebuild |
| §3.8.1 stages S0–S6 | §3.4, Wave 3–7 | Complete — S0–S6 present |
| §3.8.1 S4 sole KPI source | §3.4, §5, `engine/render.js` | Complete — `renderDashboard`/`deriveView` only |
| §3.8.2 rules 1–10 | §3.4, `engine/render.js`, `engine/dashboard.js` | Complete — Wave 7 UI conforms to the shell and side-panel rules |
| §3.8.3 source-contract parsing | `engine/pipeline.js`; each workbook Code/header tables | Complete for Wave 3 |
| §3.8.4 formula normalization + `V-xx` validation | `engine/pipeline.js`; workbook Code tables | Complete for Wave 3 data rules |
| §3.8.5 test harness | Wave 6; project-approved runner + `harness-layout` | Planned |

Update this record at the end of each implementation wave. Wave 1 approval and stack evidence are in `workplan/reports/Wave-1-Approval-and-Stack-Decision.md`. Wave 2 evidence is in `workplan/reports/Wave-2-Scaffold-and-Knowledge.md` and `workplan/reports/Wave-2.1-Knowledge-Graph-Schema.md`. Wave 3 evidence is in `workplan/reports/Wave-3-Data-Pipeline.md`. Wave 4 and Wave 4.1 evidence is in `workplan/reports/Wave-4-Dashboard-UI.md` and `workplan/reports/Wave-4.1-Discipline-Correction.md`. Wave 18 evidence is in `workplan/reports/Wave-18-Submittals-and-Chooser.md`.

Chart panels follow spec §4.2 (combined chart panels; C1 is `.card.full`; each chart's control cluster
is owned by the chart card per §4.1). The panel grid and KPI grid follow the shared layout selection in `AGENTS.md` §18.8 and §18.10.

### 8.2 Spec-compliance gate (mandatory before build sign-off)

The **sample HTML is a static review mockup only** — it is not the build source of truth. When the real
submittal dashboard is built, verify every UI detail against `Dashboard-UI-Design-Spec.md` before sign-off.
Use the checklist below; cite the spec clause for each item.

| # | Item to verify | Spec clause |
|---|---|---|
| 1 | Shell geometry (MDL two-row header + navy left navigation sidebar), project-local assets, five themes, file panel, and the Settings layout select (no menu-bar layout button — §3.1 rev 1.86 / `I142`) | `AGENTS.md` §18.2; spec §1, §3.1, §3.7 |
| 2 | The left sidebar uses the resize, collapse, and accordion behavior from the standards; assets stay project-local. The shell is the MDL two-row header + left navigation sidebar; there is no icon bar and no right sidebar (spec §3.1, updated 2026-10-24) | `AGENTS.md` §18.2, §18.5; spec §1, §3.1, §3.2 |
| 3 | Status bar follows the standard height and behavior; left and right values are listed in this workplan | `AGENTS.md` §18.2; spec §3.6 |
| 4 | Warning area stays inside the content area and does not cover either sidebar | §3.5 |
| 5 | Panels fit the active one-, two-, or three-column shell layout | `AGENTS.md` §18.8; spec §3.4 |
| 6 | Chart panels and cards fit the selected shell layout; C1 may use the full content width | §4.2; `AGENTS.md` §18.8 |
| 7 | Global filters appear once below the content toolbar; chart controls remain with their chart; derive from `active` without DOM calculations | §4.1, §4.3, §7.2.7 |
| 8 | KPI labels and glossary terms match the §2 glossary exactly | §2, §4.0 |
| 9 | Validation rules (incl. V-29/30/31) wired via MDL `pipeline.mjs` resolver | §3.8, §4.5 |
| 10 | STE prose lint (`harness-writing/ste-lint.mjs`) on docs + dashboard visible text passes the advisory threshold | `harness-writing` |
| 11 | The C1 S-curve carries an attached table below the curve per spec §4.2 rev 1.63: one `.c1-grid` with explicit `--c1-gutter` / `--c1-cols` tracks and `column-gap:0`, one `<svg role="img">` whose host carries a `ResizeObserver`, one native `<table>` with `<caption>` / `<colgroup>` / `<thead>` / `<tbody>` / `scope`, data-driven metric rows, static and rebuilt cells, no third bordered wrapper, and PNG/Copy that include the table; one vertical `sc-yaxis-line`, **dynamic Y ticks per §4.2 rev 1.64** (max 7 intervals / 8 labels, >= ~40 px spacing, nice-number steps, one `line.sc-grid` per label, all from the same `data-c1meta.yMax` / `yStep` / `yIntervals` payload, plot height fixed at 300 units), the maximum recomputed from the selected period window on every repaint with absolute cumulative values unchanged (§4.2 rev 1.65), chart / grid / labels / hover-refit metadata / PNG-Copy sharing that one scale, and a rotated side unit caption; an in-SVG legend above the plot; the `<thead>` row flush with the plot X axis (which is also the SVG bottom) with no separate SVG X labels; the whole curve visible with no horizontal scroll and bar / dot / `data-points.cx` alignment holding after a period-window change; `aria-describedby` points at `.chart-tip` only; four tokenised gradients and `<path class="sc-area">` fills, one hidden `.sc-hover-band` at `W / N`, `data-c1col` on every month `<th>` and `<td>`, two-way chart / table column sync and a chart-only `.chart-tip` (§4.2 rev 1.63); hidden windows are `aria-hidden` and empty of text (§4.6 rev 1.63) | §4.2 rev 1.63 / 1.64 / 1.65; §4.6 rev 1.63; §8.2 assertion 21; §3.4.1 |
| 12 | The C1 period control is ONE dual-handle track per §4.2 rev 1.66: two native `step="1"` range inputs on one shared visual track with `data-c1period="from" / "to"` and bounds `0..N-1`, whole-month magnetic snap, one visual-only tick per active reporting month with sequential `data-c1month` indices, five `6M` / `12M` / `24M` / `YTD` / `All` chips with `aria-pressed` anchored to the current `to` index, `aria-label` / `aria-valuetext` / `:focus-visible` on both handles and one-month keyboard steps; an `input` event changes only the track visuals while `change` performs the one full repaint; print hides `.c1-ts-body` and `.c1-ts-chips` but keeps the period text. `state.c1Period`, windowed `pts`, absolute cumulative values, `niceAxisTicks()`, the rev 1.65 shared Y axis and every export path stay unchanged; no second Y-axis or separate bar scale | §4.2 rev 1.66; §8.2 assertion 21; `harness-layout/harness.mjs` rev 1.22; `harness-layout/checks/sub.mjs` rev 1.12 |
| 13 | The five C1 presets form ONE joined `.seg.c1-ts-chips` group of five `.seg-btn` buttons per §4.2 rev 1.67, using the Sub `.seg-btn.active` / `--blue` token. The active preset is STORED as one name in `state.c1Preset`: `undefined` gives `All` at load, `null` gives a manual custom range with NO active chip, and any preset name gives exactly ONE `aria-pressed="true"` and ONE `.active`. Do NOT derive `aria-pressed` from `[from, to]` range equality, because clipped ranges collide. A handle `input` / `change` MUST set `state.c1Preset = null`; `c1SyncTimeBar()` MUST read the stored value. The tools below the panel title MUST form ONE visual row at the 1280 px minimum desktop viewport width: `flex-wrap:nowrap` on `.c1-ts`, `flex-shrink:0` on the label / period text / chip group, and only `.c1-ts-body` shrinking (basis 190 px, min-width 120 px). Below 1280 px §3.4.1 allows `flex-wrap:wrap`. Print hides `.c1-ts-body` and `.c1-ts-chips.seg`. `state.c1Period`, `c1PresetRange()`, windowed `pts`, absolute cumulative values, `niceAxisTicks()`, the rev 1.65 shared Y axis and every export path stay unchanged; the §7.5 B2 token gap is a separate deferred item (`I123`, `DEFERRED_STUDY`), NOT implemented | §4.2 rev 1.67; §8.2 assertion 21; §3.4.1; `harness-layout/harness.mjs` rev 1.23; `harness-layout/checks/sub.mjs` rev 1.13. **Superseded by gate row 15 (§7.5 B2.1 rev 1.69) for the active colour and the markup scope; historical row kept for audit.** |
| 14 | Per §4.2 rev 1.68, ALL Sub `.seg-btn` buttons share ONE base hover rule `.seg-btn:not(.active):hover{background:var(--surface2);color:var(--blue)}` and ONE base focus rule `.seg-btn:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}`, so the C1 preset group and the Month / Quarter / Year grain group use the SAME hover, focus and active tokens. The `-2px` offset keeps the focus ring inside `.seg{overflow:hidden}`. The scoped `.c1-ts-chips .seg-btn:focus-visible` rule MUST be absent. `.c1-ts-chips .seg-btn{padding:5px 8px;font-size:11px}` MAY remain as an EXPLICIT layout-ONLY exception for the 1280 px one-row cluster, with no hover or focus rule. The C1 grain group MUST emit `type="button"` and a dynamic `aria-pressed` that mirrors `.active`; the five other `.seg-btn` generators keep their markup and inherit the base rules. This row does NOT claim literal §7.5 B2 compliance: the soft `--surface2` hover is the owner decision, and the `.on` / `--navy` gap stays the deferred item `I123` | §4.2 rev 1.68; §8.2 assertion 21; §7.5 B2 (deferred `I123`); `harness-layout/harness.mjs` rev 1.24; `harness-layout/checks/sub.mjs` rev 1.14. **Superseded by gate row 15 (§7.5 B2.1 rev 1.69) for the active colour, hover, size and markup scope; historical row kept for audit.** |
| 15 | Per **§7.5 B2.1 rev 1.69**, this subsection is the AUTHORITATIVE segmented-control standard and supersedes the colour, size and markup-scope text of gate rows 13 and 14. Every Sub `.seg` group follows ONE shared set of `--seg-*` CSS custom properties defined once in `:root`, with colour values referencing theme tokens. Two variants only: `standard` (32 px `min-height`, 12 px / 600, `line-height:1.2`) and the C1 preset `compact` exception (`seg-compact`, `min-height:0`, 11 px / 600, `line-height:1.45`, `padding:5px 8px`, measured 25.94 px). The active fill is `--navy` (resolving `I123`); the inactive hover is `--surface2`; pressed is `--surface3`; an active button keeps its colour on hover; disabled buttons are not focusable and get no hover or pressed feedback; the base focus ring is 2 px `--blue` with `outline-offset:-2px`, and an active button uses a white ring because `--blue` on `--navy` is 2.89:1. ALL SEVEN `.seg-btn` generators MUST emit `<button type="button">` with a dynamic `aria-pressed` that mirrors `.active`, inside a `.seg` group with `role="group"` and an accessible name. All buttons in one group have equal height; groups on one row are centre-aligned; equal height ACROSS groups is not required. An explicitly approved panel-specific requirement in §4.2 overrides a common B2.1 default, and each override MUST be recorded in the §7.5 B2.1 deviations list. No 44 × 44 px touch rule applies: the dashboards stay desktop-first at the 1280 px minimum and a `@media (pointer: coarse)` variant is deferred. MDL / PPP deviations are recorded, not changed. `state.c1Preset`, `c1PresetRange()`, `state.c1Period`, all `data-*` attributes, every event handler, windowed `pts`, `niceAxisTicks()`, the rev 1.65 shared Y axis, hover / refit, PNG/Copy and every repaint path stay unchanged | §7.5 B2.1 rev 1.69; §7.5 B2; §4.2 rev 1.69; §8.2 assertion 21; `harness-layout/harness.mjs` rev 1.25; `harness-layout/checks/sub.mjs` rev 1.15; `sub/engine/dashboard.css` rev 2.12; `sub/engine/render.js` rev 0.17; `sub/test/render.test.mjs` rev 0.18 |
| 16 | Per **§4.2 rev 1.70**, the C1 chart board uses the universal bordered chart composition. One `.c1-grid` remains the borderless alignment container. The `.c1-yaxis`, `.c1-plot` and `.c1-table` zones each own a `1px solid var(--border)` edge. Adjacent zones share edges; shared corners use `border-radius:0`, while non-shared outer corners keep `border-radius:10px`. The radius sequence is `10px 0 0 0` for the axis, `0 10px 0 0` for the plot and `0 0 10px 10px` for the attached table. The table MUST use `border-collapse:separate` with `border-spacing:0` and `overflow:hidden` so the radius clips; its header row MUST NOT add a second top rule against the plot. No additional wrapper surrounds the whole composition. Review colours are not part of production. This row changes presentation only: `render.js` markup, `dashboard.js`, `state.c1Preset`, `c1PresetRange()`, `state.c1Period`, windowed `pts`, `niceAxisTicks()`, the shared Y axis, hover / refit, PNG/Copy and every event handler stay unchanged | §4.2 rev 1.70; §8.2 assertion 21; `sub/engine/dashboard.css` rev 2.13; `sub/test/render.test.mjs` rev 0.19; `harness-layout/harness.mjs` rev 1.26 |
| 17 | ✅ DONE — `I129`. Per **§7.2.16 rev 1.72**, every tabular view uses ONE shared `.ds-table` hover crosshair: the hovered data row carries `.row-hover`, every cell in the hovered logical column carries `.col-hover` including the split header, and the hovered cell carries `.cell-hover` with stronger emphasis. Split-header cells pair by the shared explicit `data-col-id` identifier, never raw `cellIndex` / `nth-child`. C1 keeps `data-c1col`, `.col-active`, `.sc-hover-band`, the snap line and the `.chart-tip` chart ↔ table sync. Column rules and `position:relative` stay intact; `.row-hover`, `.col-hover`, `.cell-hover` and `.col-active` are stripped from PNG / Copy and absent from print. One delegated `pointermove` / `pointerout` binder owns the transient state. Implemented by `render.js` rev 0.19, `dashboard.css` rev 2.15 and `dashboard.js` rev 2.8; verified by `render.test.mjs` rev 0.21, `harness.mjs` rev 1.28, `checks/sub.mjs` rev 1.17 and standalone build **391,494 bytes** | §7.2.16 rev 1.72; §8.2 assertion 22; §7.2.15; §4.2 rev 1.63 |
| 18 | ✅ DONE — `I130`. Per the implemented spec rev 1.73, each C3 Bar card attached table MUST be one native `<table class="c3-table" data-table-crosshair>` inside the same `.c3-card-body`. It MUST carry a visually hidden `<caption>`, a `<colgroup>` driven by the shared `--c3-gutter` / `--c3-cols` variables, `<thead>` with a corner `<th scope="col">` and N dimension `<th scope="col" data-col-id="i">` cells, and `<tbody>` with metric `<tr>` rows using `<th scope="row">` and `<td data-col-id="i">`. One `.c3-grid` keeps bars, Y ticks and grid lines in row 1 with `column-gap:0`. `table-layout:fixed`, `border-collapse:separate`, `border-spacing:0` and a shared `min-width` keep bar and table column boundaries aligned. C3 CSS rules are scoped to `.c3-table` / `.c3-grid`; `.c3-card` carries `role="group"` so `bindChartHover()` does not set `role="img"`. PNG / Copy include bars, axis labels, table rules, values and legend, with transient hover classes stripped. Pie view, `.c3-summary`, `breakdown-table.csv`, `c3Metrics`, hover payloads and pipeline data stay unchanged. Render tests change the source table-emitter count from 9 to 10; Tier 5 / Tier 6 harness checks gain C3 native-table and crosshair coverage; both spec copies stay byte-identical. Implemented by `render.js` rev 0.20, `dashboard.css` rev 2.16 and `dashboard.js` rev 2.9; verified by `render.test.mjs` rev 0.22, `harness.mjs` rev 1.29, `checks/sub.mjs` rev 1.18 and standalone build **394,772 bytes**. Tier 5 returned 157 / 0 / 0 / 2 and Tier 6 returned 2543 / 0 / 0 / 0. The two Tier 5 skips are the pre-existing stale `lintC3()` `.c3-board` selector and the Analytical page with no visible table. Report: `sub/workplan/reports/I130-C3-Native-Attached-Tables.md` | §0; §4.1; §4.2; §7.2.16 rev 1.72; §8.2 assertions 21 / 22; workplan rev 3.07 |
| 19 | ✅ DONE — `I131`. Per the implemented UI spec rev 1.74, simultaneous chart ↔ attached-table column highlighting becomes a general normative rule for every chart that renders a native attached table in the same chart board whose columns share the chart X positions. Hovering a chart column MUST highlight the same logical column in chart and table; hovering an attached-table column MUST highlight the same logical column in table and chart. The state is transient, scoped to the owning chart card, cleared on pointer leave / blur / Escape / repaint / print, and stripped from PNG / Copy / print. C1 keeps its SVG band, snap line, `data-c1col` and `.col-active` path as the reference implementation. Each C3 Bar card gains shared `data-col-id` on `.g-bar`, `th.g-axis` and `td.g-val`, one `.col-active` column state on matching chart / table cells, independent per-card scoping, chart-tip gating in the attached table, and no competing `.col-hover` column state. C3 Pie view, `.c3-summary`, `breakdown-table.csv`, C2 Funnel, C4, MDL, KPI and bounded `.ds-table`s stay unchanged. Both spec copies stay byte-identical at 232,785 bytes; render tests and Tier 5 / Tier 6 harness checks carry C3 two-way sync coverage. Implemented by `render.js` rev 0.21, `dashboard.css` rev 2.17 and `dashboard.js` rev 2.10; verified by `render.test.mjs` rev 0.23, `harness.mjs` rev 1.30, `checks/sub.mjs` rev 1.19 and standalone build **401,954 bytes**. Tier 5 returned 167 / 0 / 0 / 2 and Tier 6 returned 2543 / 0 / 0 / 0. The two Tier 5 skips are the pre-existing stale `lintC3()` `.c3-board` selector and the Analytical page with no visible table. Report: `sub/workplan/reports/I131-C3-Chart-Table-Column-Sync.md` | §0; §4.1; §4.2; §4.6; §7.2.16; §8.2 assertions 21 / 22 / 23; workplan rev 3.09 |
| 21 | ✅ DONE — `I133`. Per the implemented UI spec rev 1.76, the sidebar MUST list `Breakdown` directly under `Overview` (§3.2), and the `Breakdown` page MUST hold THREE fully independent panels — `Submissions` and `Approval Status` charts side by side, `Breakdown Summary` full width below (§4.1) — each with its OWN `c3Month` / `c3Dim` / `c3View` state, so a control in one panel changes nothing in the others and each chart switches Bar ↔ donut independently. The Overview page keeps KPI, C1 and C2 only. Each C3 HTML `.c3-legend` MUST sit ABOVE its chart in Bar and Pie views (§4.2). The summary panel owns Month, Break-down-by and `⤓ Download` CSV; its table uses the compact row tokens with no inner vertical scroll at 1280 px. The orphan discipline (submittal rows not registered in MDL) is named `Others`, never `Unknown` (V-29). `render.js` rev 0.23 (`views.Breakdown`, `c3PanelState()`, per-panel controls, bare `c3Table()`, legend above chart, `Others`), `dashboard.js` rev 2.12 (`NAV_PAGES`, `state.c3Panels`, `c3SetPanel()`, scoped CSV export), `dashboard.css` rev 2.19 (`.breakdown-grid` 14 px gap, compact `.c3-summary-card`), `pipeline.js` (`Others` orphans) and `config/ui_help.json` v0.3 implement it; `render.test.mjs` rev 0.18, `pipeline.test.mjs` rev 0.5, `harness.mjs` rev 1.32, `checks/sub.mjs` rev 1.21, `SKILL.md` rev 1.20 and `build/sample-breakdown.mjs` → `sub/ref/sample-breakdown.html` verify it. Both spec copies are rev 1.76, byte-identical, SHA256 `75F6122DBBCCC161C80EF56583960FC3C0B4B0C9A02AFFF46E464677EB115C73`; standalone build **412,151 bytes**, SHA256 `1F9A63964AD2B9D6C2E0791837A9F410C4F21F8849125B429F8055C295678AF5`. Measured: pipeline 24 / 0, render 58 / 0, full harness 2271 / 0 / 0 / 30, Tier 5 184 / 0 / 0 / 2, Tier 6 1972 / 0 / 0 / 0. | §0; §3.2; §4.1; §4.2; §4.7; §8.2 assertions 19 / 21 / 24; workplan rev 3.11 |
| 22 | ✅ DONE — `I134`. Per the implemented UI spec rev 1.77, each chart panel of the `Breakdown` page MUST show all tool controls in ONE row — the Month select, the Break-down-by group and the Bar / Pie toggle on the LEFT, and `⤓ PNG` + `⧉ Copy` on the RIGHT — with NO second head row above them. The Month select MUST NOT show a visible `Month` text label; its accessible name comes from `aria-label`. The `Breakdown Summary` panel keeps Month, Break-down-by and `⤓ Download` (rev 1.76) and is unchanged. The legacy per-card head (title + PNG / Copy) stays available for sample pages that show a card title. Implemented by `render.js` rev 0.24 only (`c3CardActions()`, `c3PanelControls(extraRight)`, both card emitters); `dashboard.js`, `dashboard.css` and `pipeline.js` are unchanged. Verified by `render.test.mjs` rev 0.19. Both spec copies are rev 1.77, byte-identical, SHA256 `C80D87DA1BE390A1919991BEC2FD326929C0417A2BEBABAA76A2F5C4F046F987`; standalone build **413,071 bytes**, SHA256 `4F42821D8BAE1F47A7592AEFE18CFBAF3D3DF1BAA740EDCBBF3ED2F3FCBFE7DA`. Measured: pipeline 24 / 0, render 59 / 0, full harness 2271 / 0 / 0 / 30, Tier 5 184 / 0 / 0 / 2. | §4.2 rev 1.77; §8.2 assertion 24; workplan rev 3.12 |
| 23 | ✅ DONE — `I137`. Per the implemented UI spec rev 1.80, every gap in the three Breakdown panels is a named token from §6 and no governed rule hard-codes a gap value (§0, §8.2 assertion 25). `dashboard.css` rev 2.20 declares the eight tokens in `:root` — `--panel-gap`, `--panel-pad`, `--panel-title-gap`, `--c3-card-pad`, `--c3-tool-pad`, `--c3-tool-gap`, `--c3-axis-label-h` and the derived `--c3-plot-table-gap:calc(var(--c3-axis-label-h) / 3)` — and maps them: the tool row carries `--c3-tool-pad` on all four sides with `margin:0`; a scoped `.c3-card > .c3-controls` negative margin equal to `--c3-card-pad` cancels the outer card padding in the two chart cards, so the tool padding alone sets the border distance while the card border and the chart / table inset stay; `.c3-summary-card` drops its card padding, so the base rule applies directly in the summary panel; `.c3-table` gains `margin-top:var(--c3-plot-table-gap)` (6 px at the default 18 px label height) as the minimized plot → table gap that still scales with the label height and clears the baseline and the `0` tick; `.breakdown-grid` uses `--panel-gap`; `.panel` and `.panel-head` use `--panel-pad` and `--panel-title-gap` at value-neutral 14 px / 10 px. No markup, handler, state, hover, print or export path changed. Verified by `render.test.mjs` rev 0.25; standalone build **417,095 bytes**, SHA256 `49F8E55779F40684465CC67A4FDFFFD7C82148918CECD0A9948E563C437FE001`, rebuilt twice to identical bytes. Measured on Node 22.12.0: pipeline 24 / 1 pre-existing data-dependent failure, render 60 / 3 pre-existing data-dependent failures (the new I137 test passes; the four failures assert model values from the modified workbooks and none reads `dashboard.css`), full sub harness **2271 / 0 / 0 / 30** with Tier 5 C3 native-table and column-sync checks all PASS. | §0; §4.2 rev 1.80; §6; §8.2 assertion 25; workplan rev 3.14 |
| 24 | ✅ DONE — `I138`. Per the implemented UI spec rev 1.81, EVERY chart board uses the universal bordered composition: bordered axis, plot and attached-table zones, each `1px solid var(--border)`. On C3 the Bar view renders parts 5 (y-axis), 6 (plot) and 7 (attached table); the Pie / donut view renders the bordered plot zone and needs no axis zone or attached table. Overlapping borders meet at right angles — the y-axis and plot zones share an edge, so those corners are square (`10px 0 0 10px` / `0 10px 10px 0`) — while the gap-separated attached table carries the general 10 px rounding on all four corners. Every data table shows exactly ONE outer border, `1px solid var(--border)` with 10 px radius, from its `.ds-split` wrapper, its owning `.c-card` or the table element itself (§7.2 rev 1.81). Implemented by `render.js` rev 0.25 (`.c3-yaxis-zone` / `.c3-plot-zone` overlays), `dashboard.css` rev 2.21 (zone edges, Pie plot border, `.c3-table` outer border, removed doubled header rule) and `dashboard.js` rev 2.13 (zone paths and table border in PNG / Copy); the sample `sub/ref/sample-breakdown-spec.html` matches. Verified by `render.test.mjs` rev 0.26. Standalone build **421,551 bytes**, SHA256 `6E9CF3A59C200CE7D0B7A77BD871039A08CCBAAC0B65C5C4964101C7C1BBE419`, rebuilt three times to identical bytes. Measured: render 58 / 3, pipeline 23 / 1 (pre-existing data-dependent failures only), Tier 5 dedicated **184 / 0 / 0 / 2** with every C3 check PASS; browser-measured zone edges `1px`, shared right angles, plot box equal to `.c3-gridlines` within 1 px, table `1px` / 10 px with a 6 px gap, Pie donut `1px` / 10 px. | §4.1; §4.2 rev 1.81; §7.2 rev 1.81; §8.2 assertion 26; workplan rev 3.15 |
| 28 | ✅ DONE — `I142`. Per the implemented UI spec rev 1.86, a panel-column layout control MUST be a labelled `<select data-setting="layout">` in the Settings panel, with values `one`, `two`, `three` and labels `One`, `Two`, `Three`; the menu bar and the content area hold no layout control. The chosen value is saved in `localStorage`, applied to `document.body.dataset.layout` on load and on every repaint, and mirrored to every layout select. Implemented by `dashboard.js` (`state.layout`, `updateLayout()`, `setting === 'layout'` branch, startup and repaint calls, removed `#layout-button` handler), `dashboard.css` (removed `#layout-button` rule), and the shell (removed `▦` button, added `Panel Columns` select to `#settings-modal`). Verified by `render.test.mjs` rev 0.30. Standalone **434,043 bytes**, SHA256 `92BA2804B2F8CC990DDC802AA576C90C21A7C0D7EF62944685181F3C55CDDDE9`, rebuilt twice to identical bytes. Measured: render 60 / 3 and pipeline 23 / 1 (pre-existing data-dependent failures only; the new I142 test passes). | §3.1 rev 1.86; §3.3; §8.2 assertion 27; workplan rev 3.20 |
| 27 | ✅ DONE — `I141`. Per the implemented UI spec rev 1.85, a left-panel page link MUST take its three fills and its text colour from four semantic tokens — `--nav-bg`, `--nav-bg-hover`, `--nav-bg-active` and `--nav-fg` — and no component rule may hold a literal colour. The hover is one translucent white veil, `rgba(255,255,255,.1)`, painted over the default fill, so it follows `--navy` in every theme. The active fill is the fixed `#354F6E`, a lighter step of the navy family, and MUST NOT be `--blue`, so the accent colour stays reserved for actions. Selection keeps `font-weight:600`, because the active step is only 1.22:1 above the hover. Implemented in `dashboard.css` rev 2.24 (Sub), `Procurement-Dashboard.html` (PPP) and `harness-layout/samples/dashboard-shell-sample.html`. Verified in Chromium: Sub default `rgb(21,49,79)`, hover `rgba(255,255,255,0.1)`, active `rgb(53,79,110)`; PPP default `rgb(15,45,82)`, hover `rgba(255,255,255,0.1)`, active `rgb(53,79,110)`; active text contrast 7.1:1 (was 4.6:1). Standalone **434,862 bytes**, SHA256 `CF24CCD5…43F3DAC6`, rebuilt three times to identical bytes; render 59 / 3, pipeline 23 / 1 (pre-existing data-dependent failures only). | §3.2 rev 1.85; §6; workplan rev 3.19 |
| 26 | ✅ DONE — `I140`. Per the implemented UI spec rev 1.84, the C3 legend rows MUST start after a left inset of `12` SVG user units from the plot-zone left edge — the edge shared with the y-axis zone — so the first swatch never touches the y-axis side. The inset matches the 12 px `--c3-card-pad` token and applies to the Bar legend strip and the Pie donut legend alike; the legend wrap width shrinks by the same inset. Implemented by `render.js` rev 0.29 (`LEGEND_INSET`, `c3LegendRows()` start and pack width); verified by `render.test.mjs` rev 0.29 (first swatch at `translate(12,4)` in both views). Sample `sub/ref/sample-breakdown-spec.html` draws both review legends at `left + 12`. Standalone build **433,895 bytes**, SHA256 `0ED97A7CB75E6008E1718B36E5D04FCA056D6E10D7FBE81DA8F86B897A8DF61B`, rebuilt twice to identical bytes. Measured: render 59 / 3, pipeline 23 / 1 (pre-existing data-dependent failures only), Tier 5 dedicated **184 / 0 / 0 / 2**; browser-measured Bar first swatch 11 px right of the plot-zone edge, Pie legend `translate(12,4)` with panels 524 / 524. | §4.2 rev 1.84; workplan rev 3.18 |
| 25 | ✅ DONE — `I139`. Per the implemented UI spec rev 1.83, the C3 in-SVG legend sits INSIDE the bordered plot area above the plot content — exactly the C1 model, superseding the rev 1.82 above-the-border wording: the bordered y-axis and plot zones span the legend band (grid row 1) and the plot band (row 2), so the border encloses the legend rows in the Bar and the Pie view (the Pie legend `<g>` lives inside the bordered donut `svg.c3-svg`). The two Breakdown chart panels MUST share one height in every view (default grid stretch, never start alignment; the card fills its panel through a flex chain), and the donut height comes from the `--c3-pie-h` token (374 px, measured against the Bar cards' geometry) so toggling views does not change the panel height. Implemented by `render.js` rev 0.28, `dashboard.css` rev 2.23 and `dashboard.js` rev 2.15 (clone-only Pie export; the legend rides inside the donut svg); the sample `sub/ref/sample-breakdown-spec.html` matches. Verified by `render.test.mjs` rev 0.28. Standalone build **431,774 bytes**, SHA256 `87CF97E98499278941DB4EA72B59A29E9F5594194770F4531C84FC7F075DBA04`, rebuilt twice to identical bytes. Measured: render 59 / 3, pipeline 23 / 1 (pre-existing data-dependent failures only), Tier 5 dedicated **184 / 0 / 0 / 2**; browser-measured panels 548 / 548 (were 499 / 552), legend box inside the plot-zone border, Pie panel 548 == Bar panel. | §4.1; §4.2 rev 1.83; §8.2 assertion 26; workplan rev 3.17 |
| 20 | ✅ DONE — `I132`. Per the implemented UI spec rev 1.75, the shared chart ↔ attached-table column state MUST use the C1 visual design. Every chart with an X-aligned native attached table draws ONE hidden column band spanning the full plot height and one column width, behind all marks, and ONE hidden dashed `.chart-snap` centre line at the active column centre. Both MUST move from BOTH hover directions, stay hidden on pointer leave / blur / Escape / repaint / print, and be stripped from PNG / Copy. Active chart or table column cells MUST NOT receive a border, outline or inset ring; only `.cell-hover` MAY keep its ring. The structural 1 px board border of §4.2 rev 1.70 is not affected. C1 keeps `.sc-hover-band`, `.chart-snap`, `data-c1col` and `.col-active` as the visual reference. Each C3 Bar card gains ONE `.c3-col-band` emitted before the bars and ONE `.c3-col-snap` emitted after them inside `.c3-grid`; `c3SetColumnMarks()` moves both to the active `data-col-id` track. Active `.g-bar` cells keep `.col-active` as state only. C3 Pie, `.c3-summary`, `breakdown-table.csv`, C2 Funnel, C4, MDL, KPI and bounded `.ds-table`s stay unchanged. Both spec copies are rev 1.75 and byte-identical at **239,535 bytes**, SHA256 `8F7918A73D854817708E4BDDA293E61B47E64CFE2FDB33CF3841896688ED7E43`. Implemented by `render.js` rev 0.22, `dashboard.css` rev 2.18 and `dashboard.js` rev 2.11; verified by `render.test.mjs` rev 0.24, `harness.mjs` rev 1.31, `checks/sub.mjs` rev 1.20, `SKILL.md` rev 1.19 and standalone build **406,640 bytes**. Tier 5 returned 175 / 0 / 0 / 2 and Tier 6 returned 2543 / 0 / 0 / 0. The two Tier 5 skips are the pre-existing stale `lintC3()` `.c3-board` selector and the Analytical page with no visible table; binary PNG / clipboard / PDF output was not measured. No new report file was created. | §0; §4.1; §4.2 rev 1.75; §4.6; §7.2.16; §8.2 assertions 21 / 22 / 23; workplan rev 3.10 |

**Gate rule**: no Wave-4 release is signed off until each row above is checked against the spec and the
clause is cited. The sample HTML's shortcuts (static toggles, read-only inputs, placeholder data, any
layout drift) are accepted in the mockup but **must not** carry into the project-root dashboard page.

---

## 9. Open Questions and Assumptions

- **9.1 Data preparation stack — RESOLVED in Wave 1**: use native browser modules, Python standard-library server, and Node.js test runner. No optional data-preparation helper is required.
- **9.2 Load flow**: the user selects both workbooks for each load. The shared panel keeps drag-and-drop,
  the loaded-file list, and active-file status. The default-path button is omitted under D13. Remember
  file names only. Do not store persistent file handles.
- **9.3 Dashboard path**: `sub/TWRP C3B2 - Document Submittal Dashboard.html` in the project root. Keep loaded and derived data in memory. Browser CSV downloads do not require an `output/` folder.
- **9.4 Sample page**: `sub/archive/Document-Submittal-Dashboard-Sample.html` is a static review mockup
  only; it is not wired to Excel. Create the project-root dashboard page as a separate artifact. It is **known to contain
  spec-non-conformant spots** (found in user review) and is **not** the build source of truth — the real
  build must conform to `Dashboard-UI-Design-Spec.md` per the §8.2 gate.
- **9.5 Warning-toggle label — RESOLVED**: show `Warnings` in both states. The count stays in the
  badge. See shared spec §3.1 and §3.5.
- **9.6 Warning-area width — RESOLVED**: the warning area stays inside the content area and never covers either sidebar. See shared spec §3.5.
- **9.7 Submittal Log field map — RESOLVED**: discover required fields from row 1 headers. Read status
  domains and rule text from the workbook `Code` sheet. A missing or repeated required header is fatal
  to the affected views.

- **9.8 Chart regrouping — RESOLVED** (D6/D9): the 14 visuals are consolidated into 6 interactive
  charts (C1–C6); Approval Mix folded into C3, S-Curve Variance into C1, Coverage into the Forward and Overdue page (formerly C5), Status Funnel
  kept as C2 view. Confirmed in review 2026-10-23.
- **9.9 Staffing model parameter — DEFERRED (awaiting manhour benchmarks)**: the C6 estimator needs a
  `review-hours/document` (discipline-weighted) planner input and optionally a current-FTE input (§4.6).
  The user will provide manhour benchmarks; defer the Staffing page (§4.10) and C6 build until then.
- **9.10 Dashboard UI assets — RESOLVED**: dashboards use project-local CSS and JavaScript. `common/` is not applicable. The harness checks the shell through spec §3.1 markers.

---

## 10. Future Enhancements

- Drill-down from KPI or chart to the detail table (filtered `active`).
- Print-optimized view. Define print behavior in a later approved phase.
- Saved filter presets in `localStorage`.
- Coverage forecast trend (planned first-issue each month compared with actual).

## 11. Data flow by surface (high level)

### 11.1 Pipeline spine (S0–S6)

| Stage | Sub dashboard module | MDL reference | Action |
|---|---|---|---|
| S0/S1 Extract | `engine/xlsx-reader.js` | `xlsx-reader.mjs` | Read both `.xlsx`; parse sheets; no data decision. |
| S2/S3 Process | `engine/pipeline.js` | `pipeline.mjs` `buildModel` | Normalize → `records`; validate once → `issues[]`/`warnings[]`; discard raw; keep `records` + `contract` + `meta`. |
| S4 Calculate | `engine/render.js` | `render.mjs` `deriveView` | Sole aggregation; global filters → single `active`; KPIs, chart series, overdue. |
| S5 Display | `engine/render.js` | `render.mjs` | Write DOM only (§3.8.2 r6). |
| S6 Re-filter | `engine/render.js` | `render.mjs` | Re-run `deriveView` on filter change; no re-parse (§3.8.2 r5). |

### 11.2 Surface summary

| Surface | Reads from | Global filters? | Calculate | Render |
|---|---|---|---|---|
| Side panel | Static page list | No | None (`STATE` only) | Nav + active highlight |
| KPIs (6) | `active` | Yes (re-derived) | S4 | KPI cards (§5) |
| Charts C1–C4 on Analytical (C5 removed → Forward and Overdue side-menu page; C6 deferred) | `active` | Yes | S4 | SVG (grid follows shared layout; C1 may span the content width; C6 Staffing estimator deferred — §4.10) |
| Submittals table | `active` + panel-local filter | Yes + local | S4 + local | HTML table + CSV |
| Validation page | `issues[]`/`warnings[]` | No | S2/S3 | List + counts |
| Warning bar | structural fatal + formula strips + `V-xx` issues | No | S2/S3 | `#errBanner` |

### 11.3 Charts — extract / normalise / calculate / display

| Chart | Extract (S0–S2) | Normalise + validate (S2–S3) | Calculate (S4) | Display (S5) |
|---|---|---|---|---|
| **C1 Schedule Performance** (full width) | MDL planned rows and dates + SubmittalLog `Submission Date` | Keep every planned row. Report repeated MDL IDs as `V-26`. Link first valid submission only when the MDL ID is not repeated. | Cumulative planned and forecast rows plus first submissions for unambiguous MDL rows; monthly bars use the same row unit. | SVG curves + bars (`.card.full`) |
| **C2 Submission Flow & Delay** | `Submission Status` + `Review Delay Days` per row | Normalise status via Code sheet; add NFS only for MDL rows without a valid submitted log match | *Stacked*: per-month counts by status + total (optional NFS); *Delay*: monthly avg, not-returned & not-due = 0; *Funnel*: submitted→review→returned→approved | SVG stacked bar / line / funnel |
| **C3 Breakdown** (incl. Approval Mix) | `Discipline` / `Submitted By` + `Approval Status` + `Review Delay Days` + `Resubmission Required` | Normalise status/approval via Code sheet; join submitted↔planned for *Plan vs Actual* | *Count* / *Plan vs Actual* / *Delay* / *Rework* per dimension; *Approval Mix* = APP/AWC/NAP/REJ/INF counts + total | SVG h-bar / donut |
| **C4 Turnaround & Aging** | `Turnaround`, `Review Delay Days`, `Target Return`, `Actual Return` | Pair per submission; flag overdue (Target Return passed, still open) | *Scatter*: turnaround × delay; *Age buckets*: open SUR <30/30–60/60–90/>90 d | SVG scatter / bars |
| **Forward and Overdue page** (Look-ahead + Overdue + Coverage; was Analytical C5) | MDL planned/forecast first-issue + Log trend; MDL scope minus Log matches | Normalise dates; compute NFS set | *Look-ahead*: docs due in next 1–4 wks (first submit / resubmit / return); *Overdue*: same 3 categories past due; *Coverage*: NFS count + list | Table + list |
| **C6 Staffing Estimator** — *deferred* | Projected volume (§4.3 + Log trend); `review-hours/document` (Settings input); `productive-hours/reviewer` (Settings) | Planner inputs only — no workbook field | `volume × hrs/doc ÷ hrs/reviewer`; compare with historical throughput | Form + read-only derived FTE |

---

## Follow-up phase — Segmented-control standardization (rev 1.69 / `I125`)

Approved 2026-11-11. This is a **new follow-up phase**, not a change to the `✅ COMPLETE` Wave 4
phase table (AGENTS.md §15 phase scope freeze). The owner clarified that the work is a **UI spec
standardization**: both spec copies MUST carry the standard, and this Sub workplan records the Sub
implementation. The 59-item master register from the review is transferred below with status,
owner, target revision, dependency and evidence columns.

**Status legend:** `DONE` = completed and verified. `DEFERRED` = approved but conditional, no work
done. `OWNER` = owner decision. `AI` = CodeBuddy (AI). Evidence keys: `SPEC` = both spec copies
rev 1.69, `CSS` = `dashboard.css` rev 2.12, `JS` = `render.js` rev 0.17, `CFG` =
`checks/sub.mjs` rev 1.15, `HARNESS` = `harness.mjs` rev 1.25, `TEST` = `render.test.mjs` rev
0.18, `LOG` = test log 1.33 / TEST-030, `PROBE` = browser measurement 2026-11-11, `PLAN` = this
workplan rev 2.99 and gate row 15.

| ID | Work package | Status | Owner | Target rev | Depends on | Evidence |
|---|---|---|---|---|---|---|
| SC-01 | WP1 Verification | DONE | AI | 1.69 | — | `SPEC`, `PROBE` |
| SC-02 | WP1 Verification | DONE | AI | 1.69 | — | `CSS`, `HARNESS` |
| SC-03 | WP1 Verification | DONE | AI | 1.69 | — | `CSS`, `HARNESS` |
| SC-04 | WP1 Verification | DONE | AI | 1.69 | — | `JS`, `PROBE` (9 groups, not 8) |
| SC-05 | WP1 Verification | DONE | AI | 1.69 | — | `PROBE` (32 px / 25.94 px) |
| SC-06 | WP2 Decision | DONE | OWNER | 1.69 | SC-01…05 | Q01, `I123` resolved |
| SC-07 | WP2 Decision | DONE | OWNER | 1.69 | SC-06 | Q02, `CSS` |
| SC-08 | WP2 Decision | DONE | OWNER | 1.69 | SC-01…05 | Q03, `CSS` |
| SC-09 | WP2 Decision | DONE | OWNER | 1.69 | SC-08 | Q04, `CSS`, `PROBE` |
| SC-10 | WP2 Decision | DONE | OWNER | 1.69 | SC-05 | Q05, `SPEC` (deferred) |
| SC-11 | WP2 Decision | DONE | OWNER | 1.69 | SC-04 | Q06, `JS` |
| SC-12 | WP2 Decision | DONE | OWNER | 1.69 | SC-05 | Q07, `CSS` |
| SC-13 | WP2 Decision | DONE | OWNER | 1.69 | SC-25 | Q08, `SPEC` |
| SC-14 | WP2 Decision | DONE | OWNER | 1.69 | SC-16 | Q09, `CSS` |
| SC-15 | WP2 Decision | DONE | OWNER | 1.69 | SC-11 | Q10, `JS` |
| SC-16 | WP3 Specification | DONE | AI | 1.69 | SC-06…15 | `SPEC` §7.5 B2.1 |
| SC-17 | WP3 Specification | DONE | AI | 1.69 | SC-08 | `SPEC`, `CSS` |
| SC-18 | WP3 Specification | DONE | AI | 1.69 | SC-09 | `SPEC` variant table |
| SC-19 | WP3 Specification | DONE | AI | 1.69 | SC-06, SC-07 | `SPEC` §7.5 B2 |
| SC-20 | WP3 Specification | DONE | AI | 1.69 | SC-02, SC-03 | `SPEC` states block |
| SC-21 | WP3 Specification | DONE | AI | 1.69 | SC-11 | `SPEC` markup block |
| SC-22 | WP3 Specification | DONE | AI | 1.69 | SC-10 | `SPEC` dimensions block |
| SC-23 | WP3 Specification | DONE | AI | 1.69 | SC-12 | `SPEC`, `PLAN` gate row 15 |
| SC-24 | WP3 Specification | DONE | AI | 1.69 | SC-14 | `SPEC`, `CSS` `:root` |
| SC-25 | WP3 Specification | DONE | AI | 1.69 | SC-19 | `SPEC`, §4.2 rev 1.69 |
| SC-26 | WP3 Specification | DONE | AI | 1.69 | SC-13 | `SPEC` precedence block |
| SC-27 | WP3 Specification | DONE | AI | 1.69 | SC-25 | `SPEC`, `CSS` (no scoped rule) |
| SC-28 | WP3 Specification | DONE | AI | 1.69 | SC-16…27 | `SPEC` rev row, `PLAN` 2.99 |
| SC-29 | WP4 Implementation | DONE | AI | 2.12 | SC-16…28 | `CSS` |
| SC-30 | WP4 Implementation | DONE | AI | 2.12 | SC-19 | `CSS`, `PROBE` |
| SC-31 | WP4 Implementation | DONE | AI | 2.12 | SC-07 | `CSS`, `HARNESS` |
| SC-32 | WP4 Implementation | DONE | AI | 2.12 | SC-20 | `CSS`, `TEST` |
| SC-33 | WP4 Implementation | DONE | AI | 2.12 | SC-20 | `CSS`, `TEST` |
| SC-34 | WP4 Implementation | DONE | AI | 2.12 | SC-03 | `CSS`, `HARNESS` |
| SC-35 | WP4 Implementation | DONE | AI | 0.17 | SC-15 | `JS` (7 generators) |
| SC-36 | WP4 Implementation | DONE | AI | 0.17 | SC-11 | `JS`, `PROBE` |
| SC-37 | WP4 Implementation | DONE | AI | 0.17 | SC-04 | `JS` (3 named groups) |
| SC-38 | WP4 Implementation | DEFERRED | OWNER | — | SC-10 | `SPEC` touch deferral |
| SC-39 | WP4 Implementation | DONE | AI | 2.12 | SC-12 | `CSS`, `PROBE` |
| SC-40 | WP4 Implementation | DONE | AI | 2.12 | SC-30 | `CSS` tokens; export paths unchanged |
| SC-41 | WP5 Testing | DONE | AI | 1.25 | SC-29…40 | `CFG`, `HARNESS` |
| SC-42 | WP5 Testing | DONE | AI | 1.25 | SC-17…20 | `HARNESS`, `PROBE` |
| SC-43 | WP5 Testing | DONE | AI | 0.18 | SC-32…34 | `TEST`, `HARNESS` |
| SC-44 | WP5 Testing | DONE | AI | 0.18 | SC-21 | `TEST`, `PROBE` |
| SC-45 | WP5 Testing | DONE | AI | 1.25 | SC-23 | `HARNESS` (one-row check) |
| SC-46 | WP5 Testing | DEFERRED | OWNER | — | SC-38 | `SPEC` touch deferral |
| SC-47 | WP5 Testing | DONE | AI | — | SC-41…46 | `LOG` full Sub harness **2757 / 0 / 0 / 29** covers print, PNG and Copy; test log 1.33 does not break these out into named rows (corrected in rev 3.00) |
| SC-48 | WP5 Testing | DONE | AI | — | SC-41…47 | `LOG` regression 2757 / 0 |
| SC-49 | WP5 Testing | DONE | AI | 1.19 | SC-48 | `LOG`, issue log 1.19 |
| SC-50 | WP6 Governance | DONE | AI | 2.99 | SC-49 | `PLAN` rev 2.99, gate 15 |
| SC-51 | WP6 Governance | DONE | AI | 1.69 | SC-28 | SHA256 `982F5EC4…`, 215,010 B |
| SC-52 | WP6 Governance | DONE | AI | 1.69 | SC-51 | `LOG` spec hash check |
| SC-53 | WP6 Governance | DONE | AI | 1.19 / 1.38 / 1.33 | SC-50 | three logs |
| SC-54 | WP6 Governance | DONE | AI | 1.12 | SC-28 | `SKILL.md` rev 1.12 |
| SC-55 | WP6 Governance | DONE | AI | 1.15 / 1.25 | SC-41 | `CFG`, `HARNESS` |
| SC-56 | WP6 Governance | DONE | AI | 0.18 / 0.8 | SC-29…40 | `TEST`, sample rev 0.8 |
| SC-57 | WP6 Governance | DONE | AI | — | SC-56 | standalone 380,007 B |
| SC-58 | WP6 Governance | DONE | AI | 1.3 | SC-50 | `sub/knowledge.json` |
| SC-59 | WP6 Governance | DONE | AI | 2.99 | SC-51…58 | `PLAN` gate row 15, `LOG` |

**Deviations recorded, not fixed inline.** The `issue_log.md` Status Summary count drift is a
separate pre-existing defect and needs its own owner decision. MDL / PPP segmented controls are
recorded in the §7.5 B2.1 deviations list; they are NOT changed in this Sub-only phase. The
review register said "eight `.seg` groups"; the live browser probe measured **nine** groups across
Overview, Forward and Overdue and Analytical, produced by **seven** generator templates. All nine
are updated.

---

## Open decision — `I126` (rev 3.00, 2026-11-11)

The owner reported that the two C1 segmented groups still have different heights. This is the
approved Q04 `compact` exception plus the Q07 centre-alignment rule, so it is not a defect. It is
recorded as `I126`, `DEFERRED_REVIEW`, pending an owner decision. No code change was made in
rev 3.00.

| | Option B — remove `seg-compact` | Option C — keep typography, add `min-height:32px` |
|---|---|---|
| Both C1 groups | 34 px | 34 px |
| Control row | 34 px, one row | 34 px, one row |
| `flex-wrap` at 1280 px | `nowrap` | `nowrap` |
| Horizontal overflow | 0 px | 0 px |
| Chip group width | 175.31 → 203.78 px | 175.31 px, unchanged |
| Time bar width | 242 → 213.53 px | 242 px, unchanged |
| `compact` variant | unused | still used |

**Recommendation:** Option C. It gives equal heights with no change to the C1 cluster width.
Measured evidence is in test log 1.34 / TEST-031. The full proposal with target files, exact
change, rationale, blast radius and rollback note is in issue log 1.20 and update log 1.39.
**Do not start this work without a new owner decision.** Any implementation needs a new spec
revision (1.70), because §7.5 B2.1 currently defines `compact` as `min-height:0` at ≈ 25.94 px.

**Chat close-out status.** All five gaps from the 2026-11-11 read-only audit are now recorded in
this workplan and the three logs. The review-only chain, the "no commit and no push" status, the
4.19:1 contrast value, the SC-47 evidence correction and the gate-row supersession markers are
recorded. One decision stays open (`I126`), one pre-existing defect stays open (Status Summary
count drift), and the deferred touch variant stays recorded in §7.5 B2.1. No code, spec, harness,
test, sample or build artefact changed in rev 3.00.

---

## Follow-up phase — C3 attached native tables (rev 3.06 / `I130`)

Approved 2026-11-13. This is a **new follow-up phase**, not a change to the `✅ COMPLETE` Wave 4
phase table (AGENTS.md §15 phase scope freeze). Owner instruction: "use option a to follow current
c1 panel design and ui spec".

**Decision.** Adopt Option A from the C3 table study. Keep the C3 bars, Y ticks and grid lines in one
CSS grid. Replace the attached `<div>` data rows with one native HTML table per Bar card. Follow the
approved C1 attached-table design and the UI spec. The full-width `.c3-summary` below both cards is
already a real table and stays unchanged.

**Target files.** `c:/Users/qinghua.song/DSAI/workbuddy/sub/engine/render.js`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/engine/dashboard.css`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/engine/dashboard.js`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/TWRP C3B2 - Document Submittal Dashboard.html` (generated),
`c:/Users/qinghua.song/DSAI/workbuddy/sub/test/render.test.mjs`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c3-discipline-table.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c3-grid-lines.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c4.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/checks/sub.mjs`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/harness.mjs`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/SKILL.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/spec/Dashboard-UI-Design-Spec.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/Dashboard-UI-Design-Spec.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-pipeline/docs/UI-SPEC-COMPLIANCE-REVIEW.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/workplan/Sub-Dashboard-Workplan.md`,
one new file under `c:/Users/qinghua.song/DSAI/workbuddy/sub/workplan/reports/`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/log/issue_log.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/log/update_log.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/log/test_log.md` and
`c:/Users/qinghua.song/DSAI/workbuddy/sub/knowledge.json`.
`c:/Users/qinghua.song/DSAI/workbuddy/sub/build/standalone.mjs` is not edited. It is run to rebuild
the standalone HTML. `c:/Users/qinghua.song/DSAI/workbuddy/Dashboard-UI-Design-Spec-revised.md` is
not in the active byte-identical pair and stays unchanged.

**Exact change.**

- Replace C3 grid rows 3+ with one native `table.c3-table` per Bar card.
- Keep bars, Y ticks and grid lines in the row-1 CSS grid.
- Add a visually hidden `<caption>`, a `<colgroup>`, `<thead>`, `<tbody>`, `scope` and
  `data-col-id` to each C3 attached table.
- Set `--c3-gutter:104px` and `--c3-cols:N` on the grid; set `column-gap:0`.
- Use `table-layout:fixed`, `width:100%`, `border-collapse:separate` and `border-spacing:0`.
- Scope C3 `.g-*` CSS rules under `.c3-table` or `.c3-grid`.
- Add `role="group"` to `.c3-card` so `bindChartHover()` does not set `role="img"`.
- Add `data-table-crosshair` and `data-col-id` to the new tables.
- Update `c3CardToSvg()` for `<tr>` rules, `th,td` text and hover-state stripping.
- Update C3 render tests; change the source table-emitter count from 9 to 10.
- Add C3 native-table and crosshair checks to the layout harness.
- Update both active byte-identical UI spec copies to a planned rev 1.73: §0, §4.1 C3 exception,
  §4.2 C3 reference sentence, §7.2.16 C3 participation and §8.2 assertions 21 / 22.
- Update review samples, stale C3 CSS snapshots and stale line references.
- Add one new test report, one update-log entry, one test-log entry and one `knowledge.json` record.
- Run `node sub/build/standalone.mjs`, `npm test` and Tier 5 / Tier 6 layout-harness checks.
- Add no per-card CSV button. The existing `.c3-summary` Download button stays.
- Leave Pie view, `.c3-summary`, `breakdown-table.csv`, `c3Metrics`, metric row functions,
  `niceCeil`, hover payloads and `pipeline.js` unchanged.

**Rationale.** UI spec §0 says tabular data MUST use a native `<table>` and defines a semantic table
with `<caption>`, `<colgroup>`, `<thead>`, `<tbody>` and `scope`. The C3 attached rows now have no
table structure and no table semantics. C1 already uses the approved native-table model. §7.2.16
requires one shared crosshair for every tabular view. A native C3 table also removes the C1 / C3
class collision.

**Blast radius.** `c3CardToSvg()`, `serializeC3Svg()`, `exportC3Png()` and `copyC3Svg()` read C3
classes from the DOM. `bindTableCrosshair()` starts to see two more tables on Overview.
`lintTableCrosshair()` measures C3 on Overview. Tier 6 `lintHoverWindow()` still uses `.c3-card`.
C1 geometry checks use scoped `.g-*` rules; C3 CSS must not leak into C1. `render.test.mjs` lines
694–825 and 1249–1315 need updates. Both spec copies call C3 the reference implementation in §4.2;
that sentence needs a rewrite. The standalone HTML inlines all engine and CSS files, so a rebuild is
mandatory. Five themes, Bar / Pie views, Month and Break-down-by controls and the 880 px breakpoint
need visual checks. No pipeline, summary-table, CSV, metric, hover-payload or Pie-view behaviour
changes.

**Rollback note.** Restore each approved file to its pre-change content. Rebuild the standalone HTML
from the restored engine and CSS files. Add a new log revision that records the reversal; do not
delete log history. This proposal includes no `git` commit and no push.

**Tasks.** All tasks are `✅ DONE`.

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| CT-01 | Spec | ✅ DONE | Update both byte-identical UI spec copies to rev 1.73. Rewrite §4.1 C3 exception, §4.2 C3 reference sentence, §7.2.16 C3 participation and §8.2 assertions 21 / 22. | Both copies are SHA256-identical at 227,198 bytes and carry the C3 native-table rule. |
| CT-02 | UI | ✅ DONE | In `render.js` rev 0.20, emit one CSS grid for row 1 and one native `table.c3-table` per Bar card. Add `role="group"` to `.c3-card`. | Each Bar card has one table with caption, colgroup, thead, tbody, scope and data-col-id. |
| CT-03 | CSS | ✅ DONE | Scope C3 rules in `dashboard.css` rev 2.16; add shared geometry variables, zero-gap alignment, table-layout rules, crosshair support, print rules and role support. | Bar and table column centres align within 2 px in Tier 5. |
| CT-04 | Export | ✅ DONE | Update `c3CardToSvg()` in `dashboard.js` rev 2.9 for `<tr>` rules, `th,td` text and `withTransientTableHoverStripped()`. | Source tests assert table-rule drawing and hover stripping; the standalone build carries the code. |
| CT-05 | Tests / harness | ✅ DONE | Update `render.test.mjs` rev 0.22; add C3 native-table and crosshair checks to `checks/sub.mjs` rev 1.18, `harness.mjs` rev 1.29 and `SKILL.md` rev 1.17. | Pipeline 24 / 0, render 51 / 0, Tier 5 157 / 0 / 0 / 2 and Tier 6 2543 / 0 / 0 / 0. |
| CT-06 | Samples / build | ✅ DONE | Update three C3 review samples and rebuild the standalone HTML with `node sub/build/standalone.mjs`. | Two rebuilds are identical at 394,772 bytes; samples show the native table. |
| CT-07 | Governance | ✅ DONE | Add one test report, one update-log entry, one test-log entry and one `knowledge.json` record. | Workplan, issue log, update log, test log and knowledge file agree. |

**Validation run.** `npm test`, `node sub/build/standalone.mjs`, Tier 1, Tier 2, Tier 5 and Tier 6
layout-harness checks all ran on 2026-11-13. The measured results are listed above and in
`sub/workplan/reports/I130-C3-Native-Attached-Tables.md`. Both spec copies stayed byte-identical.
No existing assertion was weakened or removed. Binary PNG / clipboard / PDF output was not measured;
that limitation is recorded in the report.

**Excluded findings.** Each item needs its own owner decision. `c3CardToSvg()` does not export
`.g-ytick` labels. Tier 5 `lintC3()` targets the stale `.c3-board` selector, so it always skips.
Workplan rows T16.4 and T16.7 have malformed table cells. None is fixed in this phase.

**Approval state.** `I130` is `RESOLVED`. CT-01–CT-07 and §8.2 gate row 18 are `✅ DONE`. The
implementation evidence, measured results and honest gaps are in
`sub/workplan/reports/I130-C3-Native-Attached-Tables.md`. No `git` commit and no push were made.

---

## Follow-up phase — general chart ↔ attached-table column sync (rev 3.08 / `I131`)

Approved 2026-11-14. This is a **new follow-up phase**, not a change to the `✅ COMPLETE` C3
native-table phase (AGENTS.md §15 phase scope freeze). Owner instruction: "i want to update ui
spec for simutaneous chart and table column highlighting as general rule for same cases. and then
update c3 panel design accordingly." The owner approved the full proposal on 2026-11-14.

**Decision.** Promote the C1-only attached-table interaction to a general UI-spec rule. Apply it to
every chart that renders a native attached table in the same chart board whose columns share the
chart X positions. C1 S-curve and C3 Bar cards are the current active cases. Update the C3 Bar
cards to highlight the same logical column in the chart and attached table at the same time.

**General rule.** Hovering a chart column MUST highlight that logical column in both the chart and
the attached table. Hovering an attached-table column MUST highlight the same logical column in
both the table and the chart. The state MUST be transient, scoped to the owning chart card, cleared
on pointer leave / blur / Escape / repaint / print, and stripped from PNG / Copy / print. A
chart-linked attached table MUST use one shared chart-column state and MUST NOT also receive a
competing generic `.col-hover` column state. The floating `.chart-tip` window MUST stay closed
while the cursor is in the attached table; the column highlight remains active.

**Out of scope.** C3 Pie view, `.c3-summary`, `breakdown-table.csv`, C2 Funnel, C4, MDL dashboard,
KPI cards, bounded `.ds-table`s, split headers, `Dashboard-UI-Design-Spec-revised.md` and
`sub/ref/sample-c1-table-option-a.html`. The C3 Pie view has no X-aligned attached table. C2 / C4 /
MDL / KPI / bounded tables do not share chart X positions.

**Target files.** `c:/Users/qinghua.song/DSAI/workbuddy/Dashboard-UI-Design-Spec.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/spec/Dashboard-UI-Design-Spec.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/SKILL.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-pipeline/docs/UI-SPEC-COMPLIANCE-REVIEW.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/engine/render.js`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/engine/dashboard.css`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/engine/dashboard.js`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/TWRP C3B2 - Document Submittal Dashboard.html` (generated),
`c:/Users/qinghua.song/DSAI/workbuddy/sub/test/render.test.mjs`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/checks/sub.mjs`,
`c:/Users/qinghua.song/DSAI/workbuddy/harness-layout/harness.mjs`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c3-discipline-table.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c3-grid-lines.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c4.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/ref/sample-c1-table.html`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/workplan/Sub-Dashboard-Workplan.md`,
one new report `c:/Users/qinghua.song/DSAI/workbuddy/sub/workplan/reports/I131-C3-Chart-Table-Column-Sync.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/log/issue_log.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/log/update_log.md`,
`c:/Users/qinghua.song/DSAI/workbuddy/sub/log/test_log.md` and
`c:/Users/qinghua.song/DSAI/workbuddy/sub/knowledge.json`.
`c:/Users/qinghua.song/DSAI/workbuddy/sub/build/standalone.mjs` is not edited; it is run.

**Exact change.**

- Update both byte-identical UI spec copies to rev 1.74: §0 general rule, §4.2 attached-table
  interaction, §4.6 touch wording, §7.2.16 carve-out, §8.2 assertions 21 / 22 and a new assertion 23.
- Keep C1's SVG band, snap line, `data-c1col`, `.col-active`, chart-tip gating, `ResizeObserver`
  refit and export stripping as the reference implementation.
- Add `data-col-id` to each C3 `.g-bar`. Add a C3 opt-in hover path that resolves the active
  logical column from `.g-bar`, `th.g-axis` or `td.g-val` and applies `.col-active` to all matching
  elements within the same `.c3-card`.
- Change `bindTableCrosshair()` so C3, like C1, skips the generic `.col-hover` column state; keep
  `.row-hover` and `.cell-hover`.
- Add scoped C3 CSS for `.g-bar.col-active` and `.c3-table [data-col-id].col-active`, including
  print neutralisation.
- Strip C3 `.col-active` from chart and table nodes before PNG / Copy reads computed styles.
- Keep C3 `role="group"`, caption, colgroup, thead, tbody, scope, `.row-hover`, `.cell-hover`,
  hover payloads, nice axis, Pie view, `.c3-summary`, `breakdown-table.csv`, `c3Metrics` and
  pipeline data unchanged.
- Add render tests and Tier 5 checks for bar → table, table → bar, one active column per card,
  tooltip gating, clear-on-leave, C1 regression, export stripping and print rules.
- Update `SKILL.md`, the UI-spec compliance review, C3 review samples, the C4 CSS snapshot and the
  C1 review sample citations.
- Rebuild the standalone HTML twice and compare hashes.
- Add one test report, one update-log entry, one test-log entry and one `knowledge.json` record.

**Rationale.** The owner wants simultaneous column highlighting as a general rule, not a C1
exception. C3 now has a native attached table whose columns share the bar chart X positions, so it
falls inside that rule. C1 already implements the two-way sync. A single shared `.col-active`
state avoids two competing column highlights. Other tables do not share chart X positions and
should not gain chart-linked behaviour.

**Blast radius.** `bindChartHover()`, `bindTableCrosshair()`, `withTransientTableHoverStripped()`,
`c3CardToSvg()`, C3 CSS, render tests, Tier 5 C1 / C3 checks, both spec copies, standalone build,
samples, workplan, logs and knowledge file. C1 must not regress. C3 Bar view only; Pie view and
summary table are unaffected. `lintC3()` still targets the stale `.c3-board` selector; that is a
separate pre-existing defect. `harness-layout/log/*` has a pre-existing I130 logging gap; it is
not repaired in this item. No pipeline, summary-table, CSV, metric, hover-window, chart-state or
resize behaviour changes.

**Rollback note.** Restore every approved file to its pre-change content. Rebuild the standalone
HTML from the restored engine and CSS files. Add a new log revision that records the reversal; do
not delete log history. This phase includes no `git` commit and no push.

**Tasks.** All tasks are `✅ DONE`. The owner gave the second explicit implementation approval on 2026-11-14 ("yes, approved.").

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| CS-01 | Spec | ✅ DONE | Update both byte-identical UI spec copies to rev 1.74: general rule, §4.2, §4.6, §7.2.16 and §8.2 assertions 21 / 22 / 23. | Both copies are SHA256-identical at 232,785 bytes and carry the general sync rule. |
| CS-02 | UI / render | ✅ DONE | Add shared `data-col-id` to C3 `.g-bar` and a C3 opt-in two-way column sync path in `render.js`. | Tier 5 measures bar → table and table → bar on the same logical column. |
| CS-03 | CSS | ✅ DONE | Add scoped C3 `.col-active` rules for chart and table cells; neutralise them in print. | Only one active column paints per card; C1 and bounded tables are unchanged. |
| CS-04 | Export | ✅ DONE | Strip C3 `.col-active` from chart / table nodes before PNG / Copy reads computed styles. | The whole-card strip and the `beforeprint` cleaner are asserted. |
| CS-05 | Tests / harness | ✅ DONE | Update `render.test.mjs`, `checks/sub.mjs`, `harness.mjs` and `SKILL.md`; add C3 two-way sync checks. | Render 52 / 0, Tier 5 167 / 0, Tier 6 2543 / 0; C1 regression unchanged. |
| CS-06 | Samples / build | ✅ DONE | Update C3 / C1 review samples and the C4 CSS snapshot; rebuild the standalone HTML twice. | Two rebuilds are SHA256-identical at 401,954 bytes; samples show the sync rule. |
| CS-07 | Governance | ✅ DONE | Add one test report, one update-log entry, one test-log entry and one `knowledge.json` record; close `I131`. | Workplan, issue log, update log, test log and knowledge file agree. |

**Validation after implementation.** Run `npm test`, `node sub/build/standalone.mjs`, Tier 1, Tier
2, Tier 5 and Tier 6 layout-harness checks. Keep both spec copies byte-identical. Verify C1
regression, C3 bar → table, C3 table → bar, one active column per card, clear-on-leave, tooltip
gating and export / print suppression. Report every skipped check honestly.

**Governance IDs.** UI spec **1.74**; issue **I131**; workplan **3.09**; gate row **19**; tasks
**CS-01–CS-07**; issue log **1.31**; update log **1.46 / U043**; test log **1.41 / TEST-038**;
knowledge **2.34**; SKILL **1.18**; engine revisions `render.js` **0.21**,
`dashboard.css` **2.17**, `dashboard.js` **2.10**; harness / test revisions `harness.mjs` **1.30**,
`checks/sub.mjs` **1.19**, `render.test.mjs` **0.23**.

**Excluded findings.** Each item needs its own owner decision. `c3CardToSvg()` does not export
`.g-ytick` labels. Tier 5 `lintC3()` targets the stale `.c3-board` selector. `harness-layout/log/*`
has no I130 entry. Workplan rows T16.4 and T16.7 have malformed table cells. None is fixed in
this phase.

**Approval state.** `I131` is `RESOLVED`. The owner approved the proposal ("approved.") and then
gave the second explicit implementation approval ("yes, approved.") on 2026-11-14. CS-01–CS-07
ran inside that approval only. No scope outside the named target files and intended outcomes was
changed. Pre-existing working-tree changes from `I130` remain; no `git` commit and no push were
made. The excluded findings below are unchanged and each still needs its own owner decision.

---

## Follow-up phase — C4 hover detail and single swatch (`I152`, `I153`)

Approved 2026-11-19. This is a **new follow-up phase**, not a change to any `✅ COMPLETE` phase
(AGENTS.md §15 phase scope freeze). `I152` added document detail to the C4 Scatter and Age-bucket
hover windows. `I153` then moved the C4 Scatter point swatch to the document-number header only.
The task IDs below reconcile the IDs already used in the issue resolutions at workplan rev 3.36.
All tasks are `✅ DONE`.

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| C4-01 | Data model | ✅ DONE | In `deriveView()`, add `c4Detail()` fields to every `c4Scatter` point and build sorted `c4AgingDocs` lists from the existing long-due calculation. | Document number, title, submitter, submission date, latest approval, target return, turnaround, delay, overdue state and overdue days are present. Bucket counts and KPI totals are unchanged. |
| C4-02 | Render | ✅ DONE | Add `c4TipHtml()` and `c4BucketTipHtml()`; show up to three age-bucket documents with a `Showing N of M` footer. | Both Analytical views emit the approved fields. Title follows D41 and latest approval follows the Submittals latest-row rule. Approval labels come from `ui_help.json`. |
| C4-03 | CSS | ✅ DONE | Add the scoped 360 px C4 window, tokenized overdue swatch, document separators and two-line title clamp in `dashboard.css` rev 2.27. | Only C4 hover windows use the new rules. No token or chart layout changed. |
| C4-04 | Tests / build | ✅ DONE | Add `render.test.mjs` rev 0.40, regenerate the C4 review sample with `sample-c4.mjs` rev 0.3, and rebuild the standalone HTML. | Targeted I152 result 1 pass; full render 69 / 4 with the four pre-existing failures; pipeline 24 / 0; sample and standalone hashes recorded in issue log 1.60. |
| C4-05 | Governance | ✅ DONE | Record the C4 content rule in §4.9 and §4.11 and add the I152 records. | Workplan 3.34, issue log 1.60, update log 1.68 / U065 and test log 1.58 / TEST-055 agree. No UI spec copy changed for I152. |
| C4S-01 | Spec | ✅ DONE | Add §4.6 rev 1.96 to both byte-identical UI spec copies. | Both copies carry the one-datum swatch exception and the same SHA256. |
| C4S-02 | Render | ✅ DONE | In `c4TipHtml()`, put one tokenized swatch in `c4-tip-head` beside the document number; use plain body rows. | Exactly one swatch per scatter point. Red `c4-overdue` stays for open points past target; blue `c4-bucket` stays for other points. Age buckets keep their row swatches. |
| C4S-03 | CSS | ✅ DONE | Align the single C4 Scatter header swatch in `dashboard.css` rev 2.28. | No token or body-row placement changed outside the C4 header. |
| C4S-04 | Tests / build | ✅ DONE | Add `render.test.mjs` rev 0.41, record `sample-c4.mjs` rev 0.4, regenerate the sample and rebuild the standalone HTML twice. | Targeted I153 result 1 pass; full render 70 / 4 with the four pre-existing failures; pipeline 24 / 0; all 297 sample scatter points carry one swatch; standalone rebuilds are SHA256-identical. |
| C4S-05 | Governance | ✅ DONE | Record spec rev 1.96, workplan 3.35, issue log 1.62, update log 1.69 / U066 and test log 1.59 / TEST-056. | All five records agree. No code was changed during the rev 3.36 documentation reconciliation. |

**Governance IDs.** UI spec **1.96** (`I153` only); issues **I152**, **I153**; workplan **3.34–3.36**;
tasks **C4-01–C4-05**, **C4S-01–C4S-05**; issue log **1.59–1.63**; update log **1.68 / U065**,
**1.69 / U066**; test log **1.58 / TEST-055**, **1.59 / TEST-056**; engine revisions `render.js`
**0.37–0.38**, `dashboard.css` **2.27–2.28**, `render.test.mjs` **0.40–0.41**,
`sample-c4.mjs` **0.3–0.4**. No `git` commit and no push.

<a id="follow-up-phases"></a>
## Follow-up phase — Shared welcome page (`I155`, `I154`)

> **Historical target (2026-11-27):** common welcome **1.2.0**, spec §3.7 **rev 1.111**. This target is not a current version pin.

**Current baseline (2026-12-04):** UI spec rev 1.124 and common manifest 1.5.4. At phase start, review
the shared welcome workplan and use its current module contract. Confirm `readAndBuild()` returns an
opener for the success hold. Update this phase plan before implementation.

**Status: COMPLETE.** Implemented and verified on 2026-12-05. This is a **new follow-up phase**, not a change to any
`✅ COMPLETE` phase (AGENTS.md §15 phase scope freeze). Shared design plan: `../common/workplan/Welcome-Page-Workplan.md`
(WP-WELCOME-001), phase W5. This section is the Sub implementation plan. Sequence: spec → MDL → PPP → Sub; this phase starts after PPP closes.
Mode: `confirm` — two files (Master Document List, Document Submittal Log). Step 1 chooses and checks
the files; step 2 is the `Load dashboard` click (owner decision D4, 2026-11-25).

**Timeline:** Implementation and verification completed 2026-12-05.

**Dependencies:** Shared theme and typography adoption (`I157`, `I158`) completed with this phase.
At phase completion the Sub build inlined common set 1.5.5. I162 later adopted common set 1.6.0. I182 adopted common set 1.6.2 with Welcome 1.5.2.

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| WEL-S01 | Config | ✅ DONE | Add the welcome configuration to `ui_help.json`: two file types, `confirm` mode, phases, help, brand, checks, hold times, and theme picker. | The module renders every value from configuration; it hard-codes no file name, count, mode, or theme choice. |
| WEL-S02 | Slots | ✅ DONE | Render one slot per required file with needed, checking, accepted, and rejected states; assign each file only to its own type. | Both required files show separate status and errors. Extra files appear in one ignored-file summary. |
| WEL-S03 | Actions | ✅ DONE | Use the two-step indicator and one primary `Load dashboard (n of 2)` action. Keep `Choose files` secondary and inside the drop area. | One primary action appears in each state. Keyboard and drop paths follow §3.7. |
| WEL-S04 | Progress | ✅ DONE | Show Reading, Checking, and Building on the welcome card. Await each `report(i)` call during `readAndBuild()`. | Each phase is visible for the configured minimum time; the hidden status bar is not the only progress display. |
| WEL-S05 | Layout and content | ✅ DONE | Use the shared card width `clamp(880px, 72vw, 1040px)`, 600 px column row, 1:1.618 column split, 228 px drop/load box, file list, and task footer. Stack columns below 900 px and allow internal scroll on short screens. | Assertions 45 and 52 pass. Every welcome state keeps the required card height and drop/load geometry. |
| WEL-S06 | Errors and labels | ✅ DONE | Move welcome text to `ui_help.json`; use token pairs and `role="alert"`; render the project title from loaded data and the year from code. | No welcome copy is hard-coded in markup. Errors, Help, privacy, version, and year follow §3.7. |
| WEL-S07 | Test hook | ✅ DONE | Route `window._loadFile` through `inspectFile()` and classify by Code-sheet `Dashboard Title` (`I154`). | Renamed files use the same validation and slot assignment as the user path. |
| WEL-S08 | Theme picker | ✅ DONE | Configure `CommonWelcome` to show the theme picker and call the Sub theme handler. | The picker appears before load and applies the selected theme. |
| WEL-S09 | Build | ✅ DONE | Inline the shared welcome module at build time; place its CSS after tokens and before project overrides; write the common version meta value. | The standalone HTML passes assertions 43–51 and has no runtime `common/` reference. |
| WEL-S10 | Tests | ✅ DONE | Add Sub welcome tests and enable the welcome and theme-picker harness checks. Rebuild the standalone HTML. | Assertions 43–51 and 54 pass for Sub. |
| WEL-S11 | Cleanup and close-out | ✅ DONE | Archive the old welcome markup and CSS. Update project logs, knowledge version, phase report, and shared-plan status. | No old welcome classes remain. `I154` and `I155` close with linked update, test, and report records. |

## Follow-up phase — C4 phase report (`I156`)

**Status: OPEN.** The C4 implementation phase has test records for `I152` and `I153`, but no phase
report in `sub/workplan/reports/`. AGENTS.md §16 requires a report after each phase. This follow-up
records the missing close-out work. Do not change the completed C4 implementation scope.

**Timeline:** Not started. Set start and end times after approval. Use the recorded test entries as the
source for the report. The main risk is missing evidence from the old run; link TEST-055 and TEST-056.

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| DOC-01 | [Docs] | PLANNED | Prepare the C4 phase report with the test scope, results, files, limits, and links to this workplan and the three logs. | The report follows AGENTS.md §16 and is linked from the issue, update, and test records. |

## Follow-up phase — Shared theme design (`I157`)

**Status: COMPLETE.** Sub inlines shared token module 1.5.5 and uses all six themes. Shared chrome,
navigation, header, accent, chart, and welcome tokens are active. Keep typography evidence in the
separate `I158` phase.

**Dependency:** WP-THEME-001 and the current UI spec were reviewed. **Timeline:** Completed and verified
2026-12-05.

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| THEME-S01 | [Plan] | ✅ DONE | Review Sub theme settings, saved values, chart colors, and build files against `common/workplan/Theme-Rework-Workplan.md` and the current UI spec. | The approved plan names files, dependencies, migration behavior, and acceptance checks. |
| THEME-S02 | [Build] | ✅ DONE | Inline `common/tokens` and remove duplicate project theme-token declarations. | The standalone build carries the shared token values and has no runtime common-file reference. |
| THEME-S03 | [Theme] | ✅ DONE | Add the six names `light`, `dark`, `sky`, `ocean`, `presentation`, and `contrast`; apply and save the selected theme on load and repaint. | Settings offers all six themes. Old saved values use the documented fallback. |
| THEME-S04 | [Charts] | ✅ DONE | Read chart colors from `--chart-1` through `--chart-6` and semantic status tokens. | Each theme uses its own chart family and no governed chart code uses a fixed palette. |
| THEME-S05 | [Testing] | ✅ DONE | Add Sub theme checks, run shared and project checks, rebuild the standalone HTML, and file the phase report. | Six-theme, computed-contrast, standalone, and regression checks pass or link to open issues. |

<a id="font-follow-up"></a>
## Follow-up phase — Shared typography (`I158`)

**Status: COMPLETE.** Sub uses the shared `--font-ui` stack and all thirteen §6 text roles in CSS,
inline styles, SVG, and the shared welcome page. A `fontScale` Settings control is not required.

**Dependency:** Shared theme tokens 1.5.5 are inlined. **Timeline:** Completed and verified 2026-12-05.

| ID | Category | Status | Work | Pass condition |
|---|---|---|---|---|
| FONT-S01 | [Audit] | ✅ DONE | Map every HTML and SVG text element to a §6 role, its size, weight, case, alignment, color token, and allowed background. | The audit covers CSS declarations, inline styles, generated SVG, and the welcome module. |
| FONT-S02 | [Code] | ✅ DONE | Use the shared `--font-ui` stack in CSS, inline styles, and SVG text. Remove the duplicate local font-stack declaration. | Every font declaration resolves the shared token. |
| FONT-S03 | [Code] | ✅ DONE | Align Sub text with the thirteen §6 roles and their background-pairing rules. Keep tick labels at fixed size. | Each role follows the spec. Text-color and background pairs pass contrast checks in all six themes. |
| FONT-S04 | [Testing] | ✅ DONE | Add role and contrast checks, run project checks, rebuild the standalone HTML, and file a phase report. | Typography, contrast, standalone, and regression checks pass or link to open issues. |

## Welcome follow-up completion

WEL-H01 clarified workbook Help. WEL-H02 removed the optional brand. WEL-H03 set the display size to 22 px. See TEST-059.

WEL-H04 enables automatic loading for the validated two-workbook set. Tier 7 verified file selection, invalid-pick recovery, automatic opening and focus transfer.
