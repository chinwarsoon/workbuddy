# MDL Dashboard — Test Log

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.67 | 2026-12-18 | CodeBuddy (AI) | **TL069 — I-189 and I-190 verification.** Rebuilt HTML is 462,506 bytes, SHA-256 `86F150796CFCFF650E787910E34C308156397AF51B35C8798C9B0C1EFE5F9BD0`. Render 268 / 0 with holiday-hint and archive checks. Pipeline 138 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150), tokens 179 / 0, welcome 81 / 0. Pipeline harness 18 / 0 / 2 manual. Three full layout runs pass 480 / 0 / 2 advisory / 42; Tier 1 passes 20 / 0. The first layout pass dropped to 445 until the MDL harness sample path was updated to the archive. The re-run matched the prior baseline. See `MDL-Dashboard-Workplan.md` §11.55. |
| 1.66 | 2026-12-18 | CodeBuddy (AI) | **TL068 — I-188 fix verification.** Rebuilt HTML is 461,852 bytes, SHA-256 `63D085CA1CDA2F2C1DE1222F20A8D8A43015BBAC77F2046589AD49C3BD006675`. Render 261 / 0 with three new checks: chooser opens on button click, closes on click-away and closes on Escape. Pipeline 138 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150), tokens 179 / 0, welcome 81 / 0. Pipeline harness 18 / 0 / 2 manual. Three full layout runs pass 480 / 0 / 2 advisory / 42; Tier 1 passes 20 / 0. No new failure. See `workplan/MDL-Software-Engineering-Audit-Workplan.md` MDL-SE-01 and main workplan §11.54. |
| 1.65 | 2026-12-18 | CodeBuddy (AI) | **TL067 — I-187 fix verification.** Rebuilt HTML is 461,693 bytes, SHA-256 `CBD47D40EBE5608C416BD09FFF44B4A36EE4CE1BD30EC051318BB0573151CBC1`. Pipeline 138 / 0 with W-ENDROW blank and invalid cases. Render 258 / 0 with Code-sheet tooltip and 20-day at-risk cases. Grid 45 / 0. Shell 136 / 1 (pre-existing I-150 chart viewBox). Tokens 179 / 0. Welcome 81 / 0. Pipeline harness 18 / 0 / 2 manual. Three full layout runs pass 480 / 0 / 2 advisory / 42; Tier 1 passes 20 / 0. No new failure. See `workplan/MDL-I187-Fix-Workplan.md` and main workplan §11.53. |
| 1.64 | 2026-12-18 | CodeBuddy (AI) | **TL066 — Phase SE-A trace evidence.** Node `v20.18.0`, Git HEAD `bb8f5a2`, HTML SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0`, both workbook hashes match TL065. Read-only trace of MDL-SE-01 to MDL-SE-08. `cfBindDoc`, `combinedProgressSVG` and `makeWindow` are dead in production; the generated HTML holds their definitions. `W-REVIEWDAYS` is live, but tooltips keep `14/20`, `atRisk` keeps `14` and blank List End Row silently becomes `4000`. Contract omits `fieldErrors`, `fieldCacheEmpty`, row base and stage default. Stale artifacts remain. Four findings are recorded in `reports/MDL-SE-A-2026-12-18.md`. No test suite ran; test files were inspected as evidence. No product file changed. |
| 1.63 | 2026-12-17 | CodeBuddy (AI) | **TL065 — EPC Phase 1 evidence capture.** Frozen Git HEAD `bb8f5a2`, HTML SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0` and both workbook hashes. The read-only probe `test_output/epc-phase-1-probe.mjs` ran once at the 2026-12-17 cutoff. It reported 5,127 document rows, 5,127 pipeline-active rows, 5,058 default-view rows, one blank Stage row with a document number, zero Deleted/Void/Superseded rows, 242 issued rows, 511 overdue first-issue rows and zero overdue resubmission or client-review rows. Status cells have 5,123 error cells in each of three columns and 139 empty caches in Submission Status. Phase 1 is PARTIAL and blocked by I-186. See `workplan/reports/MDL-EPC-Phase-1.md`. |
| 1.62 | 2026-12-17 | CodeBuddy (AI) | **TL064 added for I-185.** Focused Draft-07 validation of `MDL/knowledge.json` changed from 6 errors to 0. Four `record` fields, one unsupported aligned count and one missing author were corrected. JSON parsing passes. Known-issue pointers resolve to source logs. No product file changed. See `workplan/reports/MDL-I185-2026-12-17/re-audit.md`. |
| 1.61 | 2026-12-17 | CodeBuddy (AI) | **TL063 added for I-184.** Rebuilt HTML at 460,167 file bytes, SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0`. Pipeline 129 / 0 with 18 new I-184 cases. Grid 45 / 0. Shell 136 / 1 (pre-existing I-150). Render 253 / 0. Tokens 179 / 0. Welcome 81 / 0. Pipeline harness 18 / 0 / 2 manual. Three full layout runs 480 / 0 / 2 advisory / 42; Tier 1 20 / 0. No new failure. See `workplan/reports/MDL-I184-2026-12-16/re-audit.md`. |
| 1.60 | 2026-12-13 | Codex | **TL062** — Both plans passed task, hash and link checks. Draft 7 validation of the MDL knowledge file from Git 0609c11 returned six errors. Four issue entries used record, revision 1.0.5 had no author and the aligned count field was outside the schema. See I-185 and MDL-SE-31. |
| 1.59 | 2026-12-13 | Codex | **TL061** — Planning probes in Node 20.20.2. MDL-SE-11, I-184. In-memory Code values 31/32 replaced 20/14. Blank values silently restored 20/14. Only W-FORMULA and W-FORMULACACHE appeared. At the 2026-12-13 cutoff MDL and Sub matched 5,127 active sheet and row keys. Of 242 MDL issued rows, 215 had Sub submission coverage and 27 were MDL-only. All 215 Sub rows matched. The 351 log records included 289 unique-plan matches, 46 orphans and 16 ambiguous links. Of the 27 MDL-only rows, 26 had ambiguous links and one had no matching log number. Document Control review pending. |
| 1.58 | 2026-12-12 | Codex | **TL060 — PPP I-182 / I185.** MDL rebuilt with common 1.6.2 and Welcome 1.5.2. After the theme-control fix, the full layout harness passed 480 with 0 failures and 42 skips. |
| 1.57 | 2026-12-09 | CodeBuddy (AI) | **TL059 added for I-183.** `knowledge.json` parses. `record-audit.mjs`: 178 total, summary sum 178, 133 register rows, 59 detail sections, `missingEvidence: []`, `matchesResolvedCount: true`. `version-audit.mjs`: knowledge 1.0.14, harness 1.76, MDL config 1.11, main workplan 1.37, audit workplan 0.23. Pipeline 111 / 0, render 253 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150). Three full harness runs pass 466 / 0 / 2 advisory / 41. |
| 1.56 | 2026-12-08 | CodeBuddy (AI) | **TL058 added for I-182.** Syntax check passes. Pipeline 111 / 0, render 253 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150). Three consecutive full harness runs pass 466 / 0 / 2 advisory / 41. E-02 assertions 9, 16, 19, 28 and 30 and E-03 assertions 2, 5, 6, 20, 29, 31, 34, 35, 38 and 41 now have direct or linked evidence. The delivered HTML hash stays `E2F447D35CA3888F626C7277D4ACA8FC0022AEDFBD320F8443127444A0DA392F`. |
| 1.55 | 2026-12-08 | CodeBuddy (AI) | **TL057 added for I-181.** Syntax check passes. Rebuilt at 457,488 bytes, SHA-256 `E2F447D35CA3888F626C7277D4ACA8FC0022AEDFBD320F8443127444A0DA392F`. Pipeline 111 / 0, render 237 / 0, grid 45 / 0, shell 136 / 1 (pre-existing I-150). Three consecutive full harness runs pass 466 / 0 / 2 advisory / 41. The funnel glyph uses `getFilterDefs(MODEL)`; an earlier local `defs` reference failed validation and was corrected before this record. |
| 1.54 | 2026-12-08 | CodeBuddy (AI) | **TL056 added for I-180.** Syntax checks pass for all three edited test files. Pipeline 111 / 0. Render 237 / 0. Grid 45 / 0. Shell 136 / 1 (pre-existing I-150 viewBox assertion). Three full harness runs pass 444 / 0 / 2 advisory / 41. Manual evidence for C2 and C3 is in `harness-layout/run-mdl.txt`: `scurveAxisMode present (§4.2 guardrail)` at line 50 and `errBanner hidden on load (§3.5)` at line 85. The delivered HTML hash stays `0AFD605CDC160228D212A167A3348F91E5265CD26FB3814BC853450B7BA424E7`. |
| 1.53 | 2026-12-08 | CodeBuddy (AI) | **TL055 added for I-179.** Syntax check passes. Rebuilt at 456,958 bytes, SHA-256 `0AFD605CDC160228D212A167A3348F91E5265CD26FB3814BC853450B7BA424E7`. Three consecutive full harness runs pass 444 / 0 / 2 advisory / 41. Nine new Tier 4h checks pass: 1560 px gives 6 columns, 881 px gives 3, 880 px gives 2, and every card stays at least 210 px with no grid overflow. Shell suite 136 / 1 (pre-existing I-150 viewBox assertion). Grid suite 44 / 45 (pre-existing I-71 geometry) with jsdom canvas warnings. |
| 1.52 | 2026-12-07 | CodeBuddy (AI) | **TL054 added for I-178.** Console probe across desktop, tablet and mobile found no console error after the fix. Three consecutive full runs passed 435 / 0 / 2 advisory / 41. Rebuilt at 456,862 bytes, SHA-256 `6BC72E091B5EEA76122BA877A39C1C2DF21F9CC71AA8CB21A57A6597C603FBFD`. Logs: `workplan/reports/MDL-I178-2026-12-07/`. |
| 1.51 | 2026-12-06 | CodeBuddy (AI) | **TL053 added for I-177 and harness I007.** Rebuilt at 456,597 bytes, SHA-256 `3BCE454293F47AEF9E9CDAFDC1C6889D6B8963FF12CD0B7EA3BB7EE40E5B66E2`. Tier 1: 20 passed, 0 failed. Three consecutive full runs: 435 passed, 0 failed, 2 advisory, 41 skipped. Browser checks still show one live status bar, filter area and body zone. Logs: `workplan/reports/MDL-I177-H007-2026-12-06/`. |
| 1.50 | 2026-12-04 | CodeBuddy (AI) | **TL052 added for I-119, I-120 and I-172.** Rebuilt twice identically at **457,517 bytes**, SHA-256 `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F`. Shell **137 / 0**. Pipeline **104 / 7** pre-existing (5 contract counts + 2 filter baselines). Render **225 / 237** with 12 pre-existing failures; all **10** new I-172 export assertions pass. Grid **44 / 45** with the pre-existing I-71 geometry failure. Tokens **179 / 0** and welcome **79 / 0**. Pipeline harness **18 / 0 / 2 manual**. MDL layout harness **433 passed, 2 failed, 2 advisory, 41 skipped**; the two failures are the pre-existing shell-zone baseline. I-119 synthetic cache test passes. I-120 `SUR + APP` and `SUR + AWC` overlap tests pass; real 38 → 53 reconciliation is blocked by 5,123 active `#VALUE!` W cells, so Pending Review shows 0 until the workbook is recalculated. |
| 1.49 | 2026-12-04 | CodeBuddy (AI) | **TL051 added for the shared welcome 1.4.6 adoption and documentation alignment.** MDL was rebuilt twice at **452,590 bytes** with common 1.5.5 and welcome 1.4.6. Harness **431 passed, 2 failed, 2 advisory, 43 skipped**; the two failures are the pre-existing shell-zone baseline. Common welcome **79 / 0** and tokens **179 / 0**. MDL shell, render and pipeline were not rerun in this documentation-only pass. |
| 1.48 | 2026-12-04 | CodeBuddy (AI) | **TL050 added for I-176.** Built MDL twice identically at **451,291 bytes**. New harness checks pass on Documents, Validation Issues and Overdue: 200-row cap, full count with `Page n / total`, no windowing on paginated tables, tool row inside the card below the title with filters left and actions right. Suites: shell **137 / 0**, render **215 / 227** with 12 pre-existing failures, pipeline **96 / 7** pre-existing. Harness **431 passed, 2 failed, 2 advisory, 43 skipped**; the two failures are the pre-existing shell-zone baseline. MDL Tier 5 **71 / 0 / 9**. PPP regression **364 / 10 / 71**, all failures in the known baseline categories. |
| 1.47 | 2026-12-02 | CodeBuddy (AI) | **TL049 added for I-175 / common C-14.** Built MDL twice identically at 447,580 bytes with common 1.5.4. Common welcome 79 / 0 and tokens 179 / 0. Harness **412 passed, 2 failed, 2 advisory, 31 skipped**. New checks pass: welcome text controls use `--font-ui`; the `.btn` base is governing; and computed `Open now` is 32 px high, 7 / 14 px padded, 6 px radius, 12 px / 600 with the shared stack. The two failures are the pre-existing shell-zone baseline. |
| 1.46 | 2026-12-01 | CodeBuddy (AI) | **TL048 added for I-174 / common C-11.** Validated after the phase-hold fix: welcome 78 / 0, render 210 / 222 with 12 pre-existing failures, harness 383 / 2 pre-existing Tier 1 baseline / 2 advisory / 31 skipped. Rebuilt HTML is 446,733 bytes. Visual check with `TWRP C3B2 - Master Document List.xlsx`: Reading 301 ms, Checking 365 ms, Building 303 ms, then the 10-second success hold. No new failure; build and welcome passed. |
| 1.45 | 2026-12-01 | CodeBuddy (AI) | **TL047 added for I-171 / common C-10.** Validated: common tokens 179 / 0, welcome 77 / 0, shell 134 / 0, grid 45 / 45, pipeline 96 / 7 pre-existing, render 210 / 222 with 12 pre-existing failures, harness 383 / 2 pre-existing Tier 1 baseline / 2 advisory / 31 skipped. Assertion 56 static checks and all six computed-theme contrast checks pass. Built HTML has no literal `common/`, carries common-version 1.5.1, and is 445,667 bytes. Spec copies hash `7FB90E960DD9AA52E9AA619EE853B073F21EECBA4F1AFBF1807D75C774559389`. |
| 1.44 | 2026-11-30 | CodeBuddy (AI) | **TL046 added for I-169 / I-170 / common C-09.** Validated: common tokens 179 / 0, welcome 73 / 0, MDL build 443,889 bytes, shell 129 / 0, grid 45 / 45, pipeline 96 / 7 pre-existing, render 205 / 217 with 12 pre-existing failures, harness 374 / 2 pre-existing Tier 1 baseline / 2 advisory / 31 skipped. New assertions 51 and 55 pass. No literal `common/` text in the delivered HTML. |
| 1.43 | 2026-11-28 | CodeBuddy (AI) | **TL045 closed.** Full suite rerun after the CSS specificity and test-probe fixes. Crosshair assertions pass; only the known baseline failures remain. |
| 1.42 | 2026-11-28 | CodeBuddy (AI) | **TL045** added for I-167 crosshair contract: arrow keys, pinned cells, strong-tier ranges, resolver and harness checks. |
| 1.41 | 2026-11-28 | CodeBuddy (AI) | **TL044** added for I-166 theme close: header tokens, welcome theme picker, and stale test fixes. |
| 1.40 | 2026-11-27 | CodeBuddy (AI) | **TL043** added for welcome 1.3.1: done-step dwell 3000 ms after the 10-second hold. |
| 1.39 | 2026-11-27 | CodeBuddy (AI) | **TL042** added for welcome-specific Help: label `What file do I need?` and welcome help dialog. |
| 1.38 | 2026-11-27 | CodeBuddy (AI) | **TL041** added for welcome 1.3.0: 10000 ms hold and `Rev 1.9 · © 2026 UESH` footer. |
| 1.37 | 2026-11-27 | CodeBuddy (AI) | **TL040** added for MDL dashboard version 1.9: shell 125 / 0, render 190 / 13, harness 281 / 2. |
| 1.36 | 2026-11-27 | CodeBuddy (AI) | **TL039** added for common C-07: welcome 1.2.1, common 70 / 0, shell 125 / 0, render 190 / 13, harness 281 / 2. |
| 1.35 | 2026-11-27 | AWS Quick (AI) | **TL038** added for I-165 welcome 1.2.0 (two-column card): common 70 / 0, shell 125 / 0, render 190 / 13 (203 checks), harness 281 / 2. |
| 1.34 | 2026-11-26 | CodeBuddy (AI) | **TL037** added for common C-03: common 32 / 0, MDL render 186 / 13, harness 269 / 2. |
| 1.33 | 2026-11-26 | CodeBuddy (AI) | **TL036** added for I-164 welcome adoption: common 29 / 0, MDL shell 125 / 0, render 185 / 13, pipeline 96 / 7, grid 44 / 45, harness 268 / 2. |
| 1.32 | 2026-11-25 | CodeBuddy | **TL035** added for I-163 content-aware minima, grow-to-fill fit, Validation Rules alignment and header-label visibility. |
| 1.31 | 2026-11-25 | CodeBuddy | **TL034** added for I-162 harness ground truth, exact chip selection, page sweep and L3 table discovery. |
| 1.30 | 2026-11-25 | CodeBuddy | **TL033** added for I-161 shared zebra token, per-theme values, removed overdue fill and the new browser zebra check. |
| 1.29 | 2026-11-25 | CodeBuddy | **TL032** added for I-160 two-panel Validation, pagination, harness count hook and the full render rerun. |
| 1.28 | 2026-11-25 | CodeBuddy | **TL031** added for I-151 … I-159 Overdue List conformance, shell assertions and the full layout harness rerun. |
| 1.27 | 2026-11-25 | CodeBuddy | **TL030** added for I-150 chart-to-table column center alignment and live center measurement. |
| 1.26 | 2026-11-24 | CodeBuddy | **TL029** added for I-149 shared table-header design and live colour comparison. |
| 1.25 | 2026-11-24 | CodeBuddy | **TL028** added for I-148 CSV action, Y-axis caption typography and the live CSV download. |
| 1.24 | 2026-11-24 | CodeBuddy | **TL027** added for I-147 board gap / fit / header fill and the new harness board-contract tier. |
| 1.23 | 2026-11-24 | CodeBuddy | **TL026** added for the I-146 two-row chart head, general spec requirement rev 1.102. |
| 1.22 | 2026-11-23 | CodeBuddy | **TL025** added for the I-145 time-bar fill alignment fix, including live-browser geometry measurement. |
| 1.21 | 2026-11-23 | CodeBuddy | **TL024** added for the rev 1.101 reference-alignment verification of the MDL time bar. |
| 1.20 | 2026-11-23 | CodeBuddy | **TL023** added for the full harness layout verification of the I-137…I-143 build, including the HEAD-build baseline comparison. |
| 1.19 | 2026-11-23 | CodeBuddy | **TL022** added for I-137…I-143 Issue Progress panel verification. |
| 1.18 | 2026-11-22 | CodeBuddy | **TL021** added for I-136 Issue Progress conformance verification. |
| 1.17 | 2026-11-21 | CodeBuddy | **TL020** added for I-135 sidebar toggle behavior verification. |
| 1.16 | 2026-11-21 | CodeBuddy | **TL019** added for I-134 matrix table border and corner verification. |
| 1.15 | 2026-11-21 | CodeBuddy | **TL018** added for harness revision 1.39 table border and corner checks. |
| 1.14 | 2026-11-21 | CodeBuddy | **TL017** added for I-133 corrected border verification. |
| 1.13 | 2026-11-21 | CodeBuddy | **TL016** added for I-133 MDL tool gap and single-border verification. |
| 1.12 | 2026-11-21 | CodeBuddy | **TL015** added for I-133 universal tool-row gap spec verification. |
| 1.11 | 2026-11-21 | CodeBuddy | **TL014** added for I-132 matrix tool row alignment verification. |
| 1.10 | 2026-11-21 | CodeBuddy | **TL013** added for I-131 fixed tooltip label column verification. |
| 1.9 | 2026-11-21 | CodeBuddy | **TL012** added for I-130 hover-window value alignment verification. |
| 1.8 | 2026-11-21 | CodeBuddy | **TL011** added for I-129 KPI hover window verification. Tier 6 config added and selector made generic. |
| 1.7 | 2026-11-21 | CodeBuddy | **TL010** added for I-128 footer metadata and version verification. |
| 1.6 | 2026-11-20 | CodeBuddy | **TL009** added for I-127 status-bar verification. Harness Tier 3 status check updated. |
| 1.5 | 2026-11-20 | CodeBuddy | **TL008** added for I-126 crosshair colour verification. |
| 1.4 | 2026-11-20 | CodeBuddy | **TL007** added for I-124 and I-125 table conformance verification. |
| 1.3 | 2026-11-20 | CodeBuddy | **TL006** added for I-123 matrix full-width and no-scrollbar verification. |
| 1.2 | 2026-11-20 | CodeBuddy | **TL005** added for U003 shell geometry and warning bar verification. TL004 note corrected. |
| 1.1 | 2026-11-20 | CodeBuddy | **TL004** added for I-122 vertical-scroll verification. |
| 1.0 | 2026-11-20 | CodeBuddy | Initial canonical test log. Records TL001–TL003 for the rev 1.96 shell increment. |

## TL065 — EPC Phase 1 evidence capture

| Field | Value |
|---|---|
| Date | 2026-12-17 17:41 SGT |
| Command | `node MDL/test_output/epc-phase-1-probe.mjs` from the repository root |
| Exit code | 0 |
| Candidate | Git HEAD `bb8f5a2dd221cd5d1b1712c06d423dadbdcff7d9`, dirty tree. HTML 460,167 bytes, SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0`. Master Document List SHA-256 `25a142d49dd23877ab18d3635abeb07f713b8b5a61ef2a9dbc7b9ee6106d1ffb`. Submittal Log SHA-256 `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76`. |
| Environment | Windows, Node v20.18.0, npm 10.8.2. No browser dependencies installed. |
| Counts | 5,127 document rows. 5,127 pipeline-active rows. 5,058 rows in the default view. 69 blank-discipline rows. One blank Stage row with Document No. `131236-WSW46-FM-IM-0005` at `BIM!9`. Zero Deleted, Void or Superseded rows. |
| Dates | Planned 4,065. Forecast 3,959. Actual 242. Project start 2026-03-15. List End Row 4,000. |
| Status | Not Submitted 4,885. Status Unavailable 241. AWC 1. Under Review 0. Formula errors 5,123 in each of Submission Status, Latest Approval Date and Latest Approval Status. Empty caches 139 in Submission Status. |
| Overdue | At cutoff 2026-12-17: first 511, resubmission 0, client review 0. Review durations 20 and 14 working days. |
| Finding | Workbook evidence captured. Phase 1 is PARTIAL and blocked by I-186. No signed register, transmittals, decision rules, walkthrough or approved calendar exists in the repository. No product file changed. |

## TL064 — I-185 knowledge schema verification

| Field | Value |
|---|---|
| Date | 2026-12-17 |
| Commands | `node MDL/workplan/reports/MDL-I185-2026-12-17/schema-audit.mjs`; `node -e "JSON.parse(require('fs').readFileSync('MDL/knowledge.json','utf8'))"` |
| Environment | Windows, Node v20.18.0. Python `jsonschema` is not installed, so the focused Draft-07 validator is used. |
| Baseline | The validator reported six errors: `known_issues[2]`, `[3]`, `[4]` and `[5]` matched no `oneOf` branch; `total_issues_aligned` was an additional property; `revisionHistory[12].author` was required. |
| Result | After the fix, the validator reports 0 errors and exits 0. JSON parsing passes. Each known-issue pointer resolves to a source log entry. |
| Changes checked | Four unsupported `record` fields became `details`. The unsupported aligned count was removed. Revision 1.0.5 gained author `CodeBuddy (AI)`. I-185 is `ALIGNED`. |
| Finding | `MDL/knowledge.json` rev 1.0.18 conforms to the supported schema checks. The aligned count stays in `MDL/log/issue_log.md` §3. No product file changed. |

## TL063 — I-184 review-duration warning verification

| Field | Value |
|---|---|
| Date | 2026-12-17 |
| Commands | `node MDL/build.mjs`; `node MDL/test/test_pipeline.mjs`; `node MDL/test/test_grid.mjs`; `node MDL/test/test_shell.mjs`; `node MDL/test/test_render.mjs`; `node common/test/tokens.test.mjs`; `node common/test/welcome.test.mjs`; `node harness-pipeline/harness.mjs --subproject mdl`; `node harness-layout/harness.mjs --dashboard mdl` three times; `node harness-layout/harness.mjs --dashboard mdl --tier 1` |
| Environment | Windows, Node v20.18.0, npm 10.8.2. All commands ran from the repository root. |
| Build | The build exited 0. The build message reports 459,103 string units. The file on disk is **460,167 bytes**. SHA-256 `7E4CFA3F6962449CDDAF7A8F274959BF54FC09288471C357558571C6FA0613B0`. The common-version meta remains 1.6.2. |
| Suites | Pipeline **129 / 0**, grid **45 / 0**, shell **136 / 1**, render **253 / 0**, tokens **179 / 0**, welcome **81 / 0**. All exit codes are 0 except shell, exit 1. |
| Harness | Pipeline harness **18 pass, 0 fail, 2 manual**. Three full layout runs each pass **480 / 0 / 2 advisory / 42**. Tier 1 alone passes **20 / 0 / 0 / 0**. |
| Failure baseline | The single shell failure is `I-150 chart viewBox uses the real plot width`. The two advisory items and 42 skips match the recorded baseline. No new failure came from I-184. |
| I-184 checks | Valid 31 / 32 stay in force with no warning. Blank, zero, negative and non-numeric cells keep 20 / 14 and emit two `W-REVIEWDAYS` warnings. A mixed case keeps 25 for the valid clock and emits one warning. The warning is `warn` level, uses tab `Code`, names the label and `Code!B4`, and states the 14-day fallback. The real workbook emits no review-duration warning. |
| Finding | I-184 is code-complete and verified. The approved warning and fallbacks are delivered in the rebuilt HTML. |

## TL051 — Shared welcome 1.4.6 adoption and documentation alignment

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Commands | `node common/test/welcome.test.mjs`; `node common/test/tokens.test.mjs`; `node MDL/build.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | MDL built twice identically at **452,590 file bytes**. Delivered metadata is common 1.5.5 and welcome 1.4.6. Common welcome **79 / 0** and tokens **179 / 0**. MDL harness **431 passed, 2 failed, 2 advisory, 43 skipped**. |
| Failure baseline | The two failures are the pre-existing Tier 1 shell-zone string checks. No new failure came from welcome 1.4.6. |
| Coverage note | MDL shell, render and pipeline suites were not rerun in this documentation-only pass. Their last recorded results remain in TL050. |
| Finding | Shared welcome 1.4.6 uses `--font-ui` for every font family. The delivered MDL HTML carries the current common and welcome versions. |

## TL052 — I-119, I-120 and I-172

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Commands | `node build.mjs` twice; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_render.mjs`; `node test/test_grid.mjs`; `node common/test/tokens.test.mjs`; `node common/test/welcome.test.mjs`; `node harness-pipeline/harness.mjs --subproject mdl`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Built twice identically at **457,517 file bytes**, SHA-256 `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F`. Shell **137 / 0**. Pipeline **104 / 7** pre-existing. Render **225 / 237** with 12 pre-existing failures. Grid **44 / 45** with 1 pre-existing failure. Tokens **179 / 0**. Welcome **79 / 0**. Pipeline harness **18 / 0 / 2 manual**. MDL layout harness **433 passed, 2 failed, 2 advisory, 41 skipped**. |
| I-119 checks | A synthetic formula cell with an empty cache is attached to the record and produces one `W-FORMULACACHE` warning. The value is `Status Unavailable`, not a valid blank. The current workbook reports 93 empty `Submission Status` caches, none in an active record. |
| I-120 checks | Synthetic `SUR + APP` and `SUR + AWC` cases count in both dimensions. `Pending Review` counts `SUR` and does not use approval blanks. Approval `APP` count stays independent. The real 38 → 53 reconciliation is blocked by 5,123 active `#VALUE!` W cells, so Pending Review shows 0 until the workbook is recalculated. |
| I-172 checks | Ten new assertions pass: export theme reads the active header pair, S-curve header fill/text and muted ticks use it, matrix header fill/text and warning tint use it, and the generated markup contains no legacy `#0F2D52`, `#FFF9C4` or `#7a5b12`. |
| Failure baseline | The pipeline 7 are the 5 contract counts plus 2 filter-count checks. Render 12 are the known shell/help/curve/overdue baseline. Grid 1 is the I-71 geometry check. The two layout-harness failures are the pre-existing Tier 1 shell-zone strings. No new failure came from this batch. |
| Finding | I-119, I-120 and I-172 are code-complete. The remaining I-120 data gap is a workbook formula error, already surfaced by `W-FORMULA`, not a classifier regression. |

## TL045 — Crosshair contract verification

| Field | Value |
|---|---|
| Date | 2026-11-28 |
| Commands | `node common/test/tokens.test.mjs`; `node common/test/welcome.test.mjs`; `node MDL/test/test_pipeline.mjs`; `node MDL/test/test_grid.mjs`; `node MDL/test/test_shell.mjs`; `node MDL/test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Build OK (`MDL-Dashboard.html` 436,311 bytes). Tokens 178 / 0. Welcome 73 / 0. Pipeline 27 / 5 and 96 / 7 (pre-existing stale workbook data). Grid 45 / 45. Shell 127 / 0. Render 190 / 203 (13 pre-existing). Harness 366 passed / 2 failed (Tier 1 baseline) / 2 advisory / 31 skipped. |
| Crosshair assertions | Arrow keys move the active cell and apply the same crosshair state. Pinned cells keep the strong 14% / 22% tint over their base fill. The C1 row header keeps 700 weight. The 2px ring reads in computed CSS order. The intersection alpha is below 1 over surface and zebra. Tier 8 passes AA contrast for six themes with body-theme cycling. |
| Finding | The crosshair contract is complete. The remaining failures are the known Tier 1 shell-zone, pipeline workbook-data and render baseline sets. No crosshair assertion fails. |

## TL044 — Theme close verification

| Field | Value |
|---|---|
| Date | 2026-11-28 |
| Commands | `node common/test/tokens.test.mjs`; `node common/test/welcome.test.mjs`; `node MDL/test/test_pipeline.mjs`; `node MDL/test/test_grid.mjs`; `node MDL/test/test_shell.mjs`; `node MDL/test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Tokens 160 / 0. Welcome 73 / 0. Pipeline 27 / 5 and 96 / 7 (pre-existing stale workbook data). Grid 45 / 45. Shell 125 / 0. Render 190 / 203 (13 pre-existing). Harness 343 passed / 2 failed (Tier 1 baseline) / 2 advisory / 24 skipped. |
| Welcome assertions | Tier 7 rev 1.113 assertions 43–53 and check 51 PASS. Tier 8 assertion 54 PASS. The delivered HTML carries the welcome theme picker. |
| Finding | The S-curve header and export use the live `--thead-*` tokens. The welcome theme picker persists the selected theme. All theme-related failures are closed. |

## TL043 — Welcome done-step dwell verification

| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Commands | `node common/test/welcome.test.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Common 73 passed / 0 failed. Build OK (`MDL-Dashboard.html` 414,561 bytes, `common-version` 1.3.1). Shell 125 passed / 0 failed. Render 190 passed / 13 pre-existing of 203 checks. Harness 282 passed / 2 failed (Tier 1 shell-zone baseline) / 2 advisory / 24 skipped. |
| Welcome assertions | Tier 7 rev 1.113 assertions 43–53 and check 51 all PASS, including the new `53 doneDwellMs 0–10000` check. |
| Finding | The delivered config holds `doneDwellMs: 3000`. Step 3 paints as complete with `Step 3 complete — opening…` for 3000 ms after the 10-second hold, before the dashboard opens. |

## TL042 — Welcome-specific Help verification

| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Commands | `node build.mjs`; `node test/test_shell.mjs`; `node test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Build OK (`MDL-Dashboard.html` 413,809 bytes). Shell 125 passed / 0 failed. Render 190 passed / 13 pre-existing of 203 checks. Harness 281 passed / 2 failed (Tier 1 shell-zone baseline) / 2 advisory / 24 skipped. |
| Welcome assertions | Tier 7 rev 1.112 assertions 43–53 and check 51 all PASS. Assertion 44 finds the welcome Help button with the new label. |
| Finding | The delivered config holds `What file do I need?`. The welcome button opens `HELP.welcome`. The dashboard menu still opens `MDL Dashboard — shell and navigation`. |

## TL041 — Welcome 1.3.0 hold and footer verification

| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Commands | `node common/test/welcome.test.mjs`; `node build.mjs` in `MDL/`; `node test/test_shell.mjs`; `node test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Common 70 passed / 0 failed. Build OK (`MDL-Dashboard.html` 413,128 bytes, `common-version` 1.3.0). Shell 125 passed / 0 failed. Render 190 passed / 13 pre-existing of 203 checks. Harness 281 passed / 2 failed (Tier 1 shell-zone baseline) / 2 advisory / 24 skipped. |
| Welcome assertions | Tier 7 rev 1.112 assertions 43–53 and check 51 all PASS. The harness header prints `rev 1.112`. |
| Finding | The MDL dashboard version stays 1.9. The delivered config holds 10000 ms and the footer shows `Rev 1.9 · © 2026 UESH`. |

## TL040 — MDL dashboard version 1.9 verification

| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Commands | `node build.mjs`; `node test/test_shell.mjs`; `node test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | `APP_VERSION` 1.9. Welcome footer version 1.9. `common-version` 1.2.1 unchanged. Shell 125 passed / 0 failed. Render 190 passed / 13 pre-existing of 203 checks. Harness 281 passed / 2 failed / 2 advisory / 24 skipped. |
| Welcome assertions | Tier 7 assertions 43–53 and check 51 all PASS. Only the two Tier 1 shell-zone FAILs remain. |
| Finding | The MDL dashboard version now follows the MDL workplan revision 1.9. The common module version remains separate. |

## TL039 — Common C-07 welcome instruction verification

| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Commands | `node common/test/welcome.test.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Common welcome 70 passed / 0 failed. `common-version` 1.2.1. Shell 125 passed / 0 failed. Render 190 passed / 203 checks, 13 pre-existing failures. Harness 281 passed / 2 failed / 2 advisory / 24 skipped. |
| Welcome assertions | Tier 7 assertions 43–53 and check 51 all PASS. Only the two Tier 1 shell-zone FAILs remain. |
| Finding | The delivered instruction is `Add the workbook; the dashboard opens once it passes the check.` The duplicate auto-mode action text is absent. Common C-07 is resolved. |

## TL038 — I-165 welcome 1.2.0 two-column card verification

| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Run by | Owner (Node v20.18.0) |
| Commands | `node common/test/welcome.test.mjs`; `node MDL/build.mjs`; `node MDL/test/test_shell.mjs`; `node MDL/test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Common welcome 70 passed / 0 failed. Build OK, `common-version` 1.2.0 in `MDL-Dashboard.html`. Shell 125 passed / 0 failed. Render 190 passed / 13 failed of 203 checks. Harness 281 passed / 2 failed / 2 advisory warnings / 24 skipped. |
| Welcome assertions | Tier 7 assertions 43–53 all PASS (incl. 45 column split 1 : 1.618, 49 success hold, 52 card height constant, 53 file limits). Check 51 all PASS. |
| Baseline | Harness FAIL lines are the two Tier 1 shell-zone checks ("dashboard defines stable shell zone markers", "content declares filter-area and body zones"). The 13 render failures are the same pre-existing set. Render grew by 4 checks (199 → 203): four new welcome checks; the footer check was replaced, not added. Both commands exit with code 1 because of these expected failures. |
| Fixes during the run | Two test-pattern defects, not product defects: common `welcome.test.mjs` 1.2.1 (Choose may carry `btn-primary`) and MDL `test_render.mjs` rev 1.5 (Help test reads the `<header>`; the logo data URI exceeded the fixed window). See common U010, MDL U041. |
| Finding | No new failure. I-165 and common C-04, C-05, C-06 resolved. |

## TL037 — Common C-03 welcome drop-area verification

| Field | Value |
|---|---|
| Date | 2026-11-26 |
| Commands | `node common/test/welcome.test.mjs`; `node build.mjs`; `node test/test_render.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Common welcome 32 passed / 0 failed. MDL render 186 passed / 13 pre-existing failures. MDL harness 269 passed / 2 failed / 2 advisory warnings / 24 skipped. |
| Welcome assertions | Tier 7 assertions 43–50 and check 51 all pass. Assertion 45 now checks `role="group"`, the missing `tabindex` and the native `button.cw-choose`. |
| Baseline | The two harness FAIL lines are the W2 Tier 1 shell-zone baseline. The 13 render failures are pre-existing. |
| Finding | No new failure. Common C-03 is resolved. |

## TL036 — I-164 welcome adoption verification

| Field | Value |
|---|---|
| Date | 2026-11-26 |
| Commands | `node common/test/welcome.test.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_render.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `node harness-layout/harness.mjs --dashboard mdl` |
| Result | Common welcome 29 passed / 0 failed. MDL shell 125 passed / 0 failed. MDL render 185 passed / 13 failed. MDL pipeline 96 passed / 7 failed. MDL grid 44 passed / 45 checks with the canvas warning. MDL harness 268 passed / 2 failed / 2 advisory warnings / 24 skipped. |
| Welcome assertions | Tier 7 assertions 43–50 all PASS. Check 51 all PASS. The first run had one extra FAIL from `div role="button"`; common C-02 fixed it in welcome 1.0.1. |
| Baseline | The two harness FAIL lines are the W2 Tier 1 shell-zone baseline. The 13 render failures, 7 pipeline failures and 1 grid failure are pre-existing. |
| Finding | No new failure. I-164 is resolved. Common C-03 records the drop-area role review before W4. |

## TL001 — Pipeline and grid baseline and final run

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node test/test_pipeline.mjs`; `node test/test_grid.mjs` |
| Result | Pipeline: 96 passed / 7 failed. Grid: 42 passed / 1 failed. |
| Baseline | The same results were recorded before and after the shell increment. |
| Finding | No regression from this increment. The failures are pre-existing workbook-data and shared-spec failures. |
| Issues | I-119, I-120 remain open. I-121 records the remaining UI gaps. |

## TL002 — Full render suite

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Command | `node --max-old-space-size=8192 test/test_render.mjs` |
| Result | Not completed. Node reported `FATAL ERROR: Ineffective mark-compacts near heap limit` after about 503 s. |
| Baseline | The same failure occurred before the shell increment. The full workbook render is too large for jsdom in this environment. |
| Finding | No usable result from this suite. The new assertions in `test_render.mjs` are unverified by this run. |
| Workaround | TL003 uses a synthetic model and stubs only the heavy panel renderers. |

## TL004 — I-122 vertical-scroll verification

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl --tier 2` |
| Result | Syntax PASS. Build PASS (262,277 B). Shell suite 23 passed / 0 failed. Harness Tier 2: 50 passed / 3 failed. |
| New checks | 25 harness checks: five pages × five assertions. All 25 passed. Three added shell CSS assertions passed. |
| Geometry failures | `left sidebar and content end at the status bar`; `HTML and body fill viewport with page scrolling disabled`; `warning area stays inside content width`. These failed during I-122 verification. I did not verify an older baseline. U003 fixed them. |
| Finding | The content body scrolls on every MDL page. Warning and filter strips remain outside the scrolling body. |

## TL005 — U003 shell geometry and warning bar verification

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl --tier 2` |
| Result | Syntax PASS. Build PASS (261,484 B). Shell suite 28 passed / 0 failed. Harness Tier 2: 53 passed / 0 failed. |
| New checks | Five new shell assertions cover the grid rows, hidden page scroll, in-flow status bar, in-flow warning bar, and removed padding workaround. |
| Finding | The three geometry failures from TL004 no longer occur. The content body stays the only scroll area. |

## TL035 — I-163 Validation Rules resize alignment

| Field | Value |
|---|---|
| Date | 2026-11-25 |
| Issue | I-163 in `MDL/log/issue_log.md` |
| Commands | `node build.mjs` · `node test/test_grid.mjs` · `node test/test_shell.mjs` · `node --max-old-space-size=8192 test/test_render.mjs` · `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Build 309,831 B. Shell 125 passed / 0 failed. Grid 44 passed / 1 baseline I-71 failure. Full render 184 passed / 13 stale failures. Harness 241 passed / 2 failed / 2 advisory / 24 skipped. |
| New coverage | Grid tests assert the column minimum, grow-to-fill and that a persisted user width is not re-fitted away. The render suite asserts the rules empty state has one cell per visible column. Harness asserts Validation Rules header/body alignment after a real grip drag and header-label visibility at the minimum width. |
| Baseline comparison | The harness moved from 236 / 2 / 2 / 24 to 241 / 2 / 2 / 24. Five new assertions pass. The two harness failures remain the pre-existing Tier 1 shell-zone string checks. |
| Evidence | Header/body alignment is measured from rendered header and body cells after a real drag. Label visibility is measured with a hidden nowrap probe and a sort-glyph allowance. |
| Issue | I-163 resolved. No existing assertion was weakened. |

## TL034 — I-162 harness ground truth and L3 discovery

| Field | Value |
|---|---|
| Date | 2026-11-25 |
| Issue | I-162 in `MDL/log/issue_log.md` |
| Commands | `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Harness 236 passed / 2 failed / 2 advisory / 24 skipped. The two failures are the pre-existing Tier 1 string checks for shell zone markers. |
| Fixed checks | KPI `totalPlanned`, validation issue count, filter `ICA`, I-95 pinned grid tables, opaque pinned cells, resize grips and all four grid drag / persist checks pass. |
| Baseline comparison | The harness moved from 226 / 12 / 2 / 20 to 236 / 2 / 2 / 24. Ten data and L3 failures cleared. Four width-restore measurements are now skipped because `table-layout:fixed` redistributes rendered column widths. |
| Evidence | Ground truth includes 186 blank-discipline records. Exact chip selection avoids matching `Electrical` for `ICA`. L3 sweeps all five pages and uses grid keys `overdue`, `validation_rules`, `issue` and `detail`. |
| Issue | I-162 resolved. No dashboard build change. |

## TL033 — I-161 shared zebra token

| Field | Value |
|---|---|
| Date | 2026-11-25 |
| Issue | I-161 in `MDL/log/issue_log.md` |
| Commands | `node build.mjs`; `node test/test_shell.mjs`; `node test/test_grid.mjs`; `node test/test_pipeline.mjs`; `node --max-old-space-size=8192 test/test_render.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Build 306,700 B. Shell 125 passed / 0 failed. Grid 42 / 1 at baseline. Pipeline 96 / 7 at baseline. Full render 183 passed / 13 failed. Harness 226 passed / 12 failed / 2 advisory / 20 skipped. |
| New harness check | `I-161: every body table uses the shared --ds-zebra colour` passes. The check walks all five MDL pages, resolves effective cell backgrounds and compares them with a probe using `var(--ds-zebra)`. |
| Baseline comparison | The 12 harness failures stay at the prior set. The pass count rises from 225 to 226 because the zebra check passes. The 13 full-render failures and 7 pipeline failures are unchanged. |
| Evidence | Shell asserts five theme values, generic and `.ds-table` rules, matrix and C1 rules, pinned-cell rules, removal of `.over` and removal of literal zebra fills. Render asserts that Overdue rows no longer carry `tr.over`. |
| Issue | I-161 resolved. Document Detail remains the reference table design. |

## TL032 — I-160 two-panel Validation redesign

| Field | Value |
|---|---|
| Date | 2026-11-25 |
| Issue | I-160 in `MDL/log/issue_log.md` |
| Commands | `node build.mjs`; `node test/test_shell.mjs`; `node test/test_grid.mjs`; `node test/test_pipeline.mjs`; `node --max-old-space-size=8192 test/test_render.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Build 306,026 B. Shell 119 passed / 0 failed. Grid 42 / 1 at baseline. Pipeline 96 / 7 at baseline. Full render 182 passed / 13 failed. Harness 225 passed / 12 failed / 2 advisory / 20 skipped. |
| Baseline comparison | The grid I-71 failure, pipeline seven workbook-data failures and harness KPI / filter / grid-grip failures match the stored baseline. The harness passed count rises from 219 to 225 because of new page coverage and the validation count check. |
| New harness check | `validationCountSelector` is now `[data-validation-count]`. It reports DOM 16641 against ground truth 15888. This is the same state mismatch as the KPI 7631 / 7445 failure. It does not show a panel defect. |
| Full render | Pagination reduced the DOM enough for the suite to finish with an 8 GB heap. The 13 failures cover stale download-name, filter-badge, help-modal, curve and Overdue-order assertions. They are outside I-160. |
| Evidence | Shell asserts eight panels, two Validation panels and full-width CSS. Render asserts two chip rows, unique `data-validation-count`, tool-row split, 200-row cap, page controls, rule CSV and filter locality. |
| Issue | I-160 resolved. I-121 stays open for other bounded tables. A separate harness ground-truth issue is proposed. |

## TL031 — I-151 … I-159 Overdue List conformance

| Field | Value |
|---|---|
| Date | 2026-11-25 |
| Issues | I-151 … I-159 in `MDL/log/issue_log.md` |
| Commands | `node build.mjs`; `node test/test_shell.mjs`; `node test/test_grid.mjs`; `node test/test_pipeline.mjs`; `node --max-old-space-size=8192 test/test_render.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Build 302,980 B. Shell 117 passed / 0 failed. Grid 42 / 1 at baseline. Pipeline 96 / 7 at baseline. Harness 219 passed / 10 failed / 2 advisory / 22 skipped. |
| Baseline comparison | The 10 harness failures match `harness-layout/run-mdl-i149.txt` exactly. Passed count rises from 218 to 219 because later revisions added one board-contract check. |
| Finding | The full jsdom render suite reached the Node heap limit at 4 GB and again at 8 GB. It produced no pass/fail result. This is the known full-workbook jsdom limit, not a dashboard render error. |
| Evidence | Shell asserts card placement, empty panel head, pager attribute, hidden empty CSV, token padding and help text. Render asserts group membership, 200-row DOM cap, adjacent document columns and type alignment. |
| Issues | I-151 … I-159 resolved. I-121 remains open for other bounded tables. |

## TL030 — I-150 chart-to-table column center verification

| Field | Value |
|---|---|
| Date | 2026-11-25 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl`; Playwright live center measurement and PNG download |
| Result | Syntax PASS. Build PASS at 302,450 B. Shell **111 passed / 0 failed** (one new I-150 check). Pipeline 96 passed / 7 failed and grid 42 passed / 1 failed at baseline. Harness **219 passed / 10 failed / 2 advisory / 22 skipped** — one new passing center check; 10 failures byte-identical to baseline. |
| Live | At 1440 px, `All` window, 31 months: SVG `viewBox` 451, rendered width 451, scale 1. Center offset chart minus table: column 0 `+0.02 px`, column 15 `+0.23 px`, column 30 `+0.16 px`. Before the fix the offsets were `+0.67 / +20.42 / +39.99 px`. PNG download `TWRP-C3B2_Issue-Progress_2026-11-25.png`. |
| Finding | The harness center probe hovers each month header and transforms the band center through `getScreenCTM()`. It uses the rendered geometry, not the `viewBox` units. No assertion was weakened. |
| Issues | I-150 RESOLVED with owner approval 2026-11-25. Spec copies byte-identical at SHA-256 `48DE0BE7D04E5DFCD88AADB9EFE270E3407964C4F6057EEB4417423080B9ECDB`. |

## TL029 — I-149 shared table-header design verification

| Field | Value |
|---|---|
| Date | 2026-11-24 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl`; Playwright live colour measurement |
| Result | Syntax PASS. Build PASS at 302,295 B. Shell **110 passed / 0 failed**. Pipeline 96 passed / 7 failed and grid 42 passed / 1 failed at baseline. Harness **218 passed / 10 failed / 2 advisory / 22 skipped** — 10 failures byte-identical to the I-148 baseline, all seven attached-table board checks pass. |
| Live | `--navy` resolves to `rgb(15, 45, 82)`. Attached table `.curve-c1-table thead th.g-axis`: fill `rgb(15, 45, 82)`, text `rgb(255, 255, 255)`, weight 600. Independent `table.ds-table thead th`: fill `rgb(15, 45, 82)`, text `rgb(255, 255, 255)`, weight 700. Fill and text now match. |
| Finding | The first harness run stopped with `ReferenceError: c is not defined`: the header assertion used the evaluate-scope name `c` after leaving `page.evaluate`. It was changed to the config variable `s`. No test threshold was weakened. |
| Issues | I-149 RESOLVED with owner approval 2026-11-24. Spec copies byte-identical at SHA-256 `FBBEF9EE5FB513EB12CC5B70FDF77DF7A235B2264E394AF3891FC2AC4BD16646`. |

## TL028 — I-148 CSV action and Y-axis caption verification

| Field | Value |
|---|---|
| Date | 2026-11-24 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `node harness.mjs --dashboard mdl`; Playwright live measurement and a real CSV download |
| Result | Syntax PASS. Build PASS at 302,241 B. Shell **110 passed / 0 failed** (four new I-148 checks). Pipeline 96 passed / 7 failed and grid 42 passed / 1 failed at baseline. Harness **218 passed / 10 failed / 2 advisory / 22 skipped** — one new passing CSV-order check; 10 failures byte-identical to HEAD baseline. |
| Live | Caption offset 0 px from gutter centre, 3 px inset, `writing-mode:vertical-rl`, 180° transform, `font-weight:700` on caption and ticks, both `--text2` = `rgb(71,85,105)`. Screenshot `harness-layout/run-mdl-i148-ycap.png`. CSV: `⤓ CSV` present, visible and before PNG; download `TWRP-C3B2_Issue-Progress-Table_2026-11-24.csv`, UTF-8 BOM, 7 lines (header + six metric rows), month headers from the selected window. |
| Finding | First live run showed computed weight 400 because the `font:` shorthand with `var(--font-ui)` did not apply; explicit `font-family` / `font-size` / `font-weight` properties fixed it and were re-verified. Two static shell assertions were corrected to match exact serializer source text, not weakened. |
| Issues | I-148 RESOLVED with owner approval 2026-11-24. Spec copies byte-identical at SHA-256 `10B2618DA63ABC43F4B763E657F6B88731DA176895B14F0E6E9C261B2F0E5945`. |

## TL027 — I-147 attached-table board contract verification

| Field | Value |
|---|---|
| Date | 2026-11-24 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `node harness.mjs --dashboard mdl`; Playwright live measurement at 1280 px and a 2× header crop at 1600 px |
| Result | Syntax PASS. Build PASS at 301,109 B. Shell **106 passed / 0 failed** (six new I-147 checks plus the updated I-147 corner check). Pipeline 96 passed / 7 failed and grid 42 passed / 1 failed, both at baseline. Harness **217 passed / 10 failed / 2 advisory / 22 skipped** — six new passing board-contract checks; the 10 failures are byte-identical to the HEAD baseline set. |
| Live layout | Gap plot → table 10 px; host `clientWidth = scrollWidth = 477 px`; grid `min-width:0`; `c1-many` active with `writing-mode:vertical-rl`, header height 88 px, 32 month headers; header fill `rgb(241,245,249)` = `--surface2`. Screenshots `harness-layout/run-mdl-i147-board.png` and `run-mdl-i147-header-zoom.png`. |
| Finding | The 1280 px thumbnail initially looked clipped; the 2× crop at 1600 px showed clean vertical labels. No further change. The old I-142 check pinned the square shared corner and failed after the gap was introduced; it was updated to the rounded non-shared corner required by rev 1.103, not weakened. |
| Issues | I-147 RESOLVED with owner approval 2026-11-24. Spec copies byte-identical at SHA-256 `8EF6A9CE7BE04E74F657437F6FD59436769A38497C69B4FE21B42D326A27926F`. |

## TL026 — I-146 two-row chart head verification

| Field | Value |
|---|---|
| Date | 2026-11-24 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `node harness.mjs --dashboard mdl`; Playwright measurement of the built dashboard with the real workbook |
| Result | Syntax PASS. Build PASS at 300,395 B. Shell **101 passed / 0 failed** (six new I-146 checks). Pipeline 96 passed / 7 failed and grid 42 passed / 1 failed, both at baseline. Harness 211 passed / 10 failed / 2 advisory / 22 skipped, with the 10 failures byte-identical to the HEAD baseline set. |
| Live layout | Card children: tool row → time bar row → chart host. Tool row above and right-aligned; time bar row full width with order `Period → track → chips → date range`. Tool row → time bar row 10 px; time bar row → chart top border 2 px. No project-start caption. Print: tool row / track / chips hidden, period text visible. Screenshot `harness-layout/run-mdl-i146-two-row.png`. |
| Finding | The general rev 1.102 chart-head requirement is satisfied in MDL. A first live run exposed the global `.toolbar{margin-bottom:6px}` still adding 6 px to the chart gap; the scoped `margin-bottom:0` fix was applied and re-verified. |
| Issues | I-146 RESOLVED with owner approval 2026-11-24. Spec copies byte-identical at SHA-256 `4F924B04BEC922B190D90CEF1EB12027C840526054C42B0502BE07ACF82008E5`. |

## TL025 — I-145 time-bar fill alignment verification

| Field | Value |
|---|---|
| Date | 2026-11-23 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; Playwright measurement scripts against the built dashboard with the real workbook (kept as screenshots, scripts deleted after the run) |
| Result | Syntax PASS. Build PASS at 300,479 B. Shell 95 passed / 0 failed (new sibling-order regression check included). Pipeline 96 passed / 7 failed and grid 42 passed / 1 failed, both at baseline. |
| Live geometry | `All` window: fill top 302.5 px equals track top; fill height 4 px; computed left 7 px and width 206 px match the pinned thumb-compensated formula for from=0, to=30. `12M` window (19..30 of 31): fill left 1023.42 px vs expected 1023.44 px; right edge 1098.95 px vs expected 1098.97 px. Both within 0.02 px. Screenshots: `harness-layout/run-mdl-i145-fix.png`, `harness-layout/run-mdl-i145-fix-12m.png`. |
| Finding | The highlighted period is now in line with the two thumbs, as §4.2 rev 1.101 requires. The defect existed only in the I-144 build (fill nested inside the 4 px track element); the Sub reference DOM already places the fill in the zone. |
| Issues | I-145 RESOLVED with owner approval 2026-11-23. |

## TL024 — Rev 1.101 reference-alignment verification of the MDL time bar

| Field | Value |
|---|---|
| Date | 2026-11-23 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; `node harness.mjs --dashboard mdl` |
| Result | Syntax PASS. Build PASS at 300,479 B. Shell 94 passed / 0 failed. Pipeline 96 passed / 7 failed. Grid 42 passed / 1 failed. Harness 211 passed / 10 failed / 2 advisory / 22 skipped, failure set identical to the HEAD-build baseline. |
| New checks | Ten source checks cover the rev 1.101 alignment: shared `--seg-*` tokens, navy active fill with the full B2.1 state set, pinned track and fill geometry, solid thumbs with ring and grab cursor, in-track ticks with January year labels, window-interior tick semantics, thumb-compensated positioning, explicit `step="1"`, the current-`to` preset anchor, the Sub cluster composition and the `Month – Month` period text. The existing runtime checks (shared binder, C1 table binder, panel smoke test) still pass unchanged. |
| Finding | The panel renders without error and all new checks pass. Pipeline, grid and harness results equal the recorded baselines, so the redesign introduced no regression. |
| Issues | I-144 is RESOLVED with owner approval 2026-11-23. The recorded run output is kept as `harness-layout/run-mdl-i144.txt`. |

## TL023 — Full harness layout verification of the I-137…I-143 build

| Field | Value |
|---|---|
| Date | 2026-11-23 |
| Commands | `node harness.mjs --dashboard mdl` three times: against the HEAD build (`git show HEAD:MDL/MDL-Dashboard.html`, byte-exact), against the new I-143 build before the harness fix, and against the new build after the harness fix. Output kept as `harness-layout/run-mdl-baseline-head.txt`, `run-mdl-i143.txt` and `run-mdl-i143-v2.txt`. |
| Result | HEAD-build baseline: 201 passed / 10 failed / 2 advisory / 22 skipped — identical to the recorded TL021 baseline. New build before the harness fix: 210 passed / 12 failed / 2 advisory / 22 skipped. New build after the harness fix: 211 passed / 10 failed / 2 advisory / 22 skipped. |
| Finding | The I-137…I-143 fixes turned 9 previously failing checks into passes (Tier 5 C1 geometry: reference band, legend insets, gutter caption, no SVG X labels and related assertions). Two new failures appeared on the Progress page crosshair checks. The probe proved the panel behaviour is spec-correct (`colActive:7, colHover:0`, one row and one intersection cell); the harness took the generic-table path because it recognised chart-linked tables only by the exact classes `c1-table` / `c3-table`. This is a harness detection gap, not a dashboard defect. Fixed as harness-layout `I006` / `U008` with a config-gated `chartLinkedClass: 'curve-c1-table'` in `checks/mdl.mjs`; the check now takes the §7.2.16 chart-linked path (`colActive > 0 && colHover === 0`) and passes. |
| Issues | The 10 remaining failures are byte-for-byte the HEAD-baseline failure set: two Tier 1 shell-marker checks, the I-119 KPI `totalPlanned` and `ICA` filter data mismatches, and six I-95 grid resize failures. None is caused by this change. |

## TL022 — I-137…I-143 Issue Progress panel verification

| Field | Value |
|---|---|
| Date | 2026-11-23 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node test/test_pipeline.mjs`; `node test/test_grid.mjs`; lint check on the edited files |
| Result | Syntax PASS. Build PASS at 298,581 B. Shell 84 passed / 0 failed. Pipeline 96 passed / 7 failed. Grid 42 passed / 1 failed. Lint 0 diagnostics. |
| New checks | Fourteen source checks cover I-137 to I-143: reserved reference band, legend insets, gutter ticks, one caption, no SVG X labels, preset default, handle attributes, index ticks, wide nowrap, print text, blue chip token, shared binder, plot background, chart tap and ARIA, gradients and token resolution. Two runtime checks confirm the shared binder still highlights and clears generic tables. Six runtime checks render the real Issue Progress panel with a six-month synthetic model and confirm gutter ticks, gradients, area paths, one caption, the shared binder and handle attributes. Two more runtime checks confirm that the C1 table highlights and clears through the shared binder. |
| Finding | The panel renders without error. All new checks pass. Pipeline and grid results equal the recorded baseline. The full-workbook `test_render.mjs` remains unrun because it exceeds the sandbox memory limit. |
| Issues | I-137, I-138, I-139, I-140, I-141, I-142 and I-143 are RESOLVED with owner approval 2026-11-23. |

## TL021 — I-136 Issue Progress conformance verification

| Field | Value |
|---|---|
| Date | 2026-11-22 |
| Commands | `node --check src/render.mjs`; lint check on `MDL/src/render.mjs`; `node build.mjs`; `node test/test_pipeline.mjs`; `node test/test_shell.mjs`; `node test/test_grid.mjs`; cached-Playwright harness run for MDL, full and Tier 5; Chromium probe at 1366 × 768 and 1920 × 1080 |
| Result | Syntax PASS. Lint PASS. Build PASS at 296,804 B. Pipeline 96 passed / 7 failed. Full harness 201 passed / 10 failed / 2 advisory / 22 skipped. Tier 5 36 passed / 0 failed / 0 advisory / 3 skipped. Chromium probe: no console errors at either viewport. |
| New checks | The browser probe checks initial preset, band width against one table column, band and snap line computed display before and after table hover and chart hover, print suppression, and the `All` and `6M` preset ranges. The harness Progress-page crosshair check now passes. |
| Finding | The band width equals one table column at both viewports. Hover shows the active column in chart and table. Print hides band and snap line. `All` reports 31/31 months and `6M` reports 6/31 months. The shell and grid suites cannot start because `jsdom` is missing. I did not install it. |
| Issues | I-136 closed. P5 fixed the new shared-crosshair defect. P6 removed the new runtime error. The remaining harness failures are outside this change. |

## TL020 — I-135 sidebar toggle behavior

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check harness.mjs`; `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node harness.mjs --dashboard mdl --tier 2`; `node harness.mjs --dashboard mdl --tier 3`; `node harness.mjs --dashboard mdl --tier 6`; Chromium sidebar probe |
| Result | Syntax PASS. Build PASS (275,103 B). Shell suite 60 passed / 0 failed. Tier 2 reports 52 passed / 0 failed. Tier 6 reports 27 passed / 0 failed / 0 advisory / 0 skipped. |
| New checks | Tier 2 clicks the sidebar toggle and checks sidebar hiding, content width, panel widths, and toggle label. Shell suite adds one collapsed-grid assertion. |
| Finding | Chromium probe gives `160px 1120px` before, `1280px` after, and restores `160px 1120px`. Toggle labels are `Collapse left sidebar` and `Expand left sidebar`. Tier 3 still reports the pre-existing I-95 sample-check failures. |

## TL019 — I-134 matrix table border and corners

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node harness.mjs --dashboard mdl --tier 4` |
| Result | Syntax PASS. Build PASS (275,105 B). Shell suite 59 passed / 0 failed. MDL Tier 4: 71 passed / 6 failed / 2 advisory / 14 skipped. |
| New checks | Four shell assertions cover tool-row order, card border, panel border, and token padding. Harness rev 1.39 border and corner checks pass. |
| Finding | The six Tier 4 failures are the pre-existing I-95 resize-grip checks. The two new table chrome checks now pass. |

## TL018 — Harness table border and corner checks

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check harness.mjs`; `node harness.mjs --dashboard mdl --tier 4`; `node harness.mjs --dashboard sub --tier 4` |
| Result | Syntax PASS. MDL Tier 4: 70 passed / 7 failed. New failure: `split-header #0 [matrixHead]: one visible outer border on the table wrapper`. Sub Tier 4 did not run because the local server on port 8765 was not available. |
| New checks | Tier 4c now asserts one visible outer border on either the split card or the table, and rounded outer corners on both top corners with a clipped container. |
| Finding | The new border assertion catches the current matrix card `border:0`. The corner assertion passes because the card still reports a 10 px radius. |

## TL017 — I-133 corrected border verification

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; Chromium border probe; `node harness.mjs --dashboard mdl --tier 6` |
| Result | Syntax PASS. Build PASS (275,082 B). Chromium probe: `#matrixPanel` `1px solid`, `.matrixcard` `0px none`. Shell suite 59 passed / 0 failed. Tier 6: 27 passed / 0 failed / 0 advisory / 0 skipped. |
| New checks | Shell assertions now require the panel border and reject the matrix card border. Token gap and padding checks stay. |
| Finding | The first fix removed the panel border and kept the card border. This correction reverses those two border decisions and keeps the tool-row token work. |

## TL016 — I-133 tool gaps and single matrix border

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node harness.mjs --dashboard mdl --tier 6` |
| Result | Syntax PASS. Build PASS (275,142 B). Shell suite 58 passed / 0 failed. Tier 6: 27 passed / 0 failed / 0 advisory / 0 skipped. |
| New checks | Four shell assertions cover token definitions, token gaps, matrix tool-row padding, and the flat matrix panel. |
| Finding | The matrix panel no longer draws the panel border. The rounded `.matrixcard` border is the only visible border around the tool row and table. |

## TL015 — I-133 universal tool-row gap spec

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | Spec hash check on both `Dashboard-UI-Design-Spec.md` copies |
| Result | PASS. Both copies have the same SHA-256 hash. |
| New checks | None in MDL code. The matrix double border stays OPEN. |
| Finding | Spec rev 1.99 makes tool-row padding and group gaps universal. No MDL file changed in this update. |

## TL014 — I-132 matrix tool row alignment

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node harness.mjs --dashboard mdl --tier 6` |
| Result | Syntax PASS. Build PASS (275,012 B). Shell suite 54 passed / 0 failed. Tier 6: 27 passed / 0 failed / 0 advisory / 0 skipped. |
| New checks | Four shell assertions cover card placement, right-aligned actions, the left filter group, and exclusion from the panel head. |
| Finding | The first card-placement assertion failed because the built source puts the two card elements on separate lines. The regex now allows the line break. |

## TL013 — I-131 fixed tooltip label column

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node harness.mjs --dashboard mdl --tier 6`; Chromium layout probe for label width |
| Result | Syntax PASS. Build PASS (275,019 B). Shell suite 50 passed / 0 failed. Tier 6: 27 passed / 0 failed / 0 advisory / 0 skipped. Layout probe: 76 px label and value start x=92 for all four labels. |
| New checks | Three shell assertions now expect the 76 px fixed column. |
| Finding | The `auto` column in I-130 gave each row a different value start. The fixed column aligns all values. |

## TL012 — I-130 hover-window value alignment

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `node harness.mjs --dashboard mdl --tier 6` with 60 s and 180 s caps |
| Result | Syntax PASS. Build PASS (275,019 B). Shell suite 50 passed / 0 failed. Spec hash check PASS. Standalone Tier 6 after harness revision 1.38: 27 passed / 0 failed / 0 advisory / 0 skipped. |
| New checks | Three shell assertions cover the two-column grid, left-aligned text values, and the `.tip-num` right-alignment class. |
| Finding | Both spec copies carry rev 1.98 and have the same SHA-256 hash. Tier 6 stalled because `checkHost()` ran 16 evaluations for one shared tip. Revision 1.38 skips checked tips before the evaluation. |

## TL011 — I-129 KPI hover windows

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl`; `node harness.mjs --dashboard mdl --tier 6` |
| Result | Syntax PASS. Build PASS (274,727 B). Shell suite 47 passed / 0 failed. Full harness before the selector fix: 160 passed / 10 failed / 2 advisory / 24 skipped. Standalone Tier 6 after harness revisions 1.35 and 1.36: 27 passed / 0 failed / 0 advisory / 0 skipped. |
| New checks | Six shell assertions cover 16 bound hosts, stable keys, help cursor, tooltip ARIA, the `overdueFirst` key, and show/hide behavior. MDL Tier 6 hover config is added. |
| Finding | The old overdue KPI selector failure is gone after adding `data-kpi`. Tier 6 was initially skipped because it waited for `.page-link`; the selector is now `[data-page]`. Revision 1.35 added load progress. Revision 1.36 removed the body state marker from page discovery, so the initial tooltip check passes. |

## TL010 — I-128 footer metadata and version

| Field | Value |
|---|---|
| Date | 2026-11-21 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Syntax PASS. Build PASS (267,500 B). Shell suite 41 passed / 0 failed. Full harness: 159 passed / 11 failed / 2 advisory / 24 skipped. |
| New checks | The status-bar assertion now checks version `0.1`, generated update date, and copyright. A new assertion confirms the page footer statement is removed. |
| Finding | Version matches the workplan. Footer metadata appears only in the status bar. The 11 remaining failures are earlier shell, KPI, filter, and I-95 sample-check failures. |

## TL009 — I-127 status bar alignment

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Syntax PASS. Build PASS (268,448 B). Shell suite 40 passed / 0 failed. Full harness: 159 passed / 11 failed / 2 advisory / 24 skipped. |
| New checks | Three shell assertions cover file and version text, plain left and right groups, and removed chip chrome. Harness Tier 3 now checks selected file and version instead of a domain total. |
| Finding | The status bar now shows state and version only. The old status-bar total failure is gone. The 11 remaining failures are earlier shell, KPI, filter, and I-95 sample-check failures. |

## TL008 — I-126 crosshair colours

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Syntax PASS. Build PASS (269,224 B). Shell suite 37 passed / 0 failed. Full harness: 158 passed / 12 failed / 2 advisory / 24 skipped. |
| New checks | Five shell assertions cover the five theme token sets, translucent tracks, intersection layer and ring, header overlay and accent, plus focus parity. |
| Finding | Crosshair colours now follow spec rev 1.97. The 12 remaining failures are the earlier shell, KPI, filter, status, and I-95 sample-check failures. |

## TL007 — I-124 and I-125 table conformance

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl` |
| Result | Syntax PASS. Build PASS (267,053 B). Shell suite 33 passed / 0 failed. Full harness: 158 passed / 12 failed / 2 advisory / 24 skipped. |
| New checks | Two shell assertions cover the restored rounded container and removed height cap. Two shell assertions cover the binder and crosshair styles. Harness Tier 5 now runs the shared crosshair check for MDL. |
| Finding | The two matrix fit failures are gone. All crosshair checks pass. The 12 remaining failures are the pre-existing shell, KPI, filter, status, and I-95 sample-check failures. |

## TL006 — I-123 matrix full width and no inner scrollbars

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Commands | `node --check src/render.mjs`; `node build.mjs`; `node test/test_shell.mjs`; `cd ../harness-layout && node harness.mjs --dashboard mdl --tier 2` |
| Result | Syntax PASS. Build PASS (261,637 B). Shell suite 31 passed / 0 failed. Harness Tier 2: 53 passed / 0 failed. |
| New checks | Three shell assertions cover the full-width matrix panel, visible card, and visible scroller with no height cap. |
| Finding | The matrix spans all panel columns. Its card and scroller add no scrollbars. The page body keeps its scroll. |

## TL003 — Shell runtime suite

| Field | Value |
|---|---|
| Date | 2026-11-20 |
| Command | `node test/test_shell.mjs` |
| Result | 20 passed / 0 failed |
| Checks | Stable shell markers, warning area inside content, filter area and body order, toggle and resizer, five approved pages, no Breakdown, Settings and Help, active page label, no Print / Save PDF, top-menu Export, seven numbered panels, page switching, layout and theme persistence, sidebar collapse, XLSX blob, uniform download name. |
| Finding | The rev 1.96 shell increment is verified at runtime. |
