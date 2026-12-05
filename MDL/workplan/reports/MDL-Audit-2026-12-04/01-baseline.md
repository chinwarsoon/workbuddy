# MDL Project Audit — Phase A — Freeze and baseline

| Item | Value |
|---|---|
| Audit workplan | `MDL/workplan/MDL-Project-Audit-Workplan.md` revision 0.2 |
| Phase | A — Freeze and baseline |
| Tasks covered | T11.42.1, T11.42.2, T11.42.3 |
| Status | COMPLETE — baseline frozen |
| Date frozen | 2026-12-05 |
| Phase B gate | Phase A evidence is the comparison base for Phase B |

## 1. Scope of this report

This report freezes the audit starting point. It records the repository state, the build and audit-tool versions, the delivered-file hash, the source and shared-file hashes, the workbook hashes, and the current issue and test baselines.

This phase ran no build and no test. The recorded test counts come from `TL052`. They are history, not current proof. Phase C must rerun every suite.

This phase changed no product file, no test file and no specification file.

## 2. Environment

| Tool | Version |
|---|---|
| OS | Windows |
| Node.js | v20.18.0 |
| npm | 10.8.2 |
| Git | 2.55.0.windows.5 |

## 3. Repository state

| Item | Value |
|---|---|
| Commit | `4e86812caceb1eac97ffa7969a279641259ed2a0` |
| Author | `chinwarsoon <franklin.song@e.ntu.edu.sg>` |
| Commit message | `build ppp dashboard welcome page` |
| Working tree | DIRTY — 67 entries: 59 modified, 8 untracked |

The audit therefore freezes the working tree by hash, not by commit. This is a baseline limitation. It is not a product finding. Every later phase must compare against this manifest.

### Relevant uncommitted changes

| Area | Change summary |
|---|---|
| Specification | 21 lines changed in each of the two byte-identical spec copies |
| MDL build and source | delivered HTML 402 lines; `pipeline.mjs` 68; `render.mjs` 193; `xlsx-reader.mjs` 39 |
| MDL tests | `test_pipeline.mjs` 44; `test_render.mjs` 67; `test_shell.mjs` 8 |
| MDL records | main workplan 174; issue log 67; test log 28; update log 15; knowledge base 57 |
| Shared source | manifest 30; tokens CSS 5; tokens schema 2; welcome CSS 84 |
| Audit tools | `harness-layout/harness.mjs` and `checks/mdl.mjs` are modified or current but not part of the delivered build |

The full `git status --porcelain=v1` output is in Appendix A.

## 4. Version state

| Artifact | Current version or revision |
|---|---|
| UI specification | 1.124 |
| MDL dashboard | 1.9 |
| MDL knowledge base | 1.0.13 |
| MDL main workplan | 1.19 |
| MDL audit workplan | 0.2 |
| MDL issue log | 1.45 |
| MDL test log | 1.50 |
| MDL update log | 1.64 |
| Common manifest | 1.5.5 |
| Tokens module | 1.4.1 |
| Welcome module | 1.4.6 |
| Layout harness | 1.72 |
| MDL harness configuration | 1.9 |
| Delivered HTML | 457,517 bytes |

## 5. Frozen SHA-256 manifest

The hash input is the full file bytes. `mtime` is UTC.

| File | Bytes | SHA-256 | mtime (UTC) |
|---|---:|---|---|
| `MDL/MDL-Dashboard.html` | 457,517 | `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F` | 2026-12-04T14:02:36.9039943Z |
| `MDL/build.mjs` | 4,618 | `848A70E0261097784A9FE64D1B8016FDC3859F4B0420D2D928C643C62E53D1D8` | 2026-11-30T09:22:24.5559380Z |
| `MDL/src/xlsx-reader.mjs` | 7,937 | `CC4FF28710F6C04FB20F25B160195947E6B8A13B6076FC76BF395FE32390760E` | 2026-12-04T13:41:40.7685211Z |
| `MDL/src/pipeline.mjs` | 31,050 | `10E778DC84E363AA50B2C3CCF332470DA34F7526DCBD9946E25AEDE83C5F30E9` | 2026-12-04T13:44:21.8099514Z |
| `MDL/src/render.mjs` | 278,959 | `859FC18D8E06607DE2DC3A8F916F07AAE61DAAC46E2608E55F6E6B348126760D` | 2026-12-04T14:02:30.6806237Z |
| `MDL/config/ui_help.json` | 3,964 | `7A57DF1BA4AC3923480FD8B969DC7CF38D36F3A5A9BB32787A304F4F2BE9DF21` | 2026-11-28T08:15:49.8328009Z |
| `MDL/asset/logo.jpg` | 5,205 | `F7AF5DDFB6E393692EE7801657EBF44F3955AF68E2CAB6D0A6289CBD2EFAFA27` | 2026-09-16T07:34:03.0248784Z |
| `common/manifest.json` | 6,424 | `93628C6D7DAB948BD2606D7C80CAC5BEDA08C5A7B9C69098649C894D3201F194` | 2026-12-04T12:14:14.6058877Z |
| `common/build/inline-common.mjs` | 3,220 | `4457CDABCA214DBDA0AD7B7264DF05F4A3B91B8B54E8D2DD834FA4827D210EE3` | 2026-11-26T04:38:39.3150204Z |
| `common/tokens/tokens.css` | 14,774 | `3AA924A70BDE60E8948A6A24C66CFB97D29083BC81E33DEE1C8533566599A361` | 2026-12-02T01:18:01.6997479Z |
| `common/tokens/tokens.schema.json` | 7,835 | `EAC41047BEAFA32CE051CF91EBA9274A97584FB4B3F9332E667C2A4BE14405B7` | 2026-12-02T01:18:06.0271706Z |
| `common/welcome/welcome.css` | 17,610 | `D7DB1A64E16B39FE42D2A1E5BB219D78E2149E8BAB8FFCFD4213DC29FD1DBEDC` | 2026-12-04T12:13:57.0966134Z |
| `common/welcome/welcome.mjs` | 33,424 | `4B04ED8BFE7C974E1B2EE851B2E590A3AEA0FE857260BCDE76C9683DE89C82E7` | 2026-12-01T05:03:53.6941907Z |
| `common/welcome/welcome.schema.json` | 5,924 | `05CF1E3BE7BBD0B1741B81E711D98FCACADDAA062D7018D1E1517606253CC473` | 2026-11-28T06:55:57.5837420Z |
| `Dashboard-UI-Design-Spec.md` | 365,482 | `DF0430B2FD34E2CACCF95492B744072CF7DD691A613E92A8FD9A7CA33DEDD224` | 2026-12-03T03:33:27.8882449Z |
| `harness-layout/spec/Dashboard-UI-Design-Spec.md` | 365,482 | `DF0430B2FD34E2CACCF95492B744072CF7DD691A613E92A8FD9A7CA33DEDD224` | 2026-12-03T03:33:27.8882449Z |
| `MDL/TWRP C3B2 - Master Document List.xlsx` | 1,788,033 | `25A142D49DD23877AB18D3635ABEB07F713B8B5A61EF2A9DBC7B9EE6106D1FFB` | 2026-12-04T06:35:09.000Z |
| `MDL/TWRP C3B2 - Document Submittal Log.xlsx` | 204,995 | `934C08530BD1C58374BB8DA59087ED2B395A2FA0786C49E258DC18083B62EF76` | 2026-12-04T08:07:01.000Z |
| `MDL/MDL-Dashboard-Workplan.md` | 163,292 | `076E911C8B054C44BA85712B21ED683D05FC86927201A44C9D7E8B194FCBFA40` | 2026-12-04T14:08:02.342Z |
| `MDL/workplan/MDL-Project-Audit-Workplan.md` | 24,810 | `1E6B5BDA0C0451C63B7BBDE4B159FCEB9CBFBCC7D252823B158CE866BA6E563B` | 2026-12-04T14:08:02.677Z |
| `MDL/log/issue_log.md` | 388,459 | `CCBBECDC281A0685C10AAE11C0D97CE30FBA343D9646D61B3076244DF6143B55` | 2026-12-04T13:53:53.511Z |
| `MDL/log/test_log.md` | 58,298 | `7BC76591BB73101BF2FB45849964E0C13B7C6215A43ED7BED614243DC0FBA681` | 2026-12-04T14:02:44.680Z |
| `MDL/log/update_log.md` | 79,881 | `6F7FBADB578FC927D9FEDC9E71C8C1C8F2479873993A0456E866F6596398DDDB` | 2026-12-04T14:02:43.804Z |
| `MDL/knowledge.json` | 17,393 | `67520EF266F488978C99AF6EFF86F5CAFC2A1568482C514B79C79D1F21F993F5` | 2026-12-04T14:07:50.966Z |
| `harness-layout/harness.mjs` | 318,784 | `100E388307B9FB6131108812FF78374F06884B8751E43EF27890A074FFC0257D` | 2026-12-04T13:56:54.736Z |
| `harness-layout/checks/mdl.mjs` | 9,961 | `1BF62AB23B0169A7DD601DA19E3B12416289B555EE451C6120BFA772DB338F50` | 2026-12-04T04:40:55.861Z |

## 6. Specification copy comparison

| Check | Result |
|---|---|
| Root specification bytes | 365,482 |
| Harness specification bytes | 365,482 |
| Root specification SHA-256 | `DF0430B2FD34E2CACCF95492B744072CF7DD691A613E92A8FD9A7CA33DEDD224` |
| Harness specification SHA-256 | `DF0430B2FD34E2CACCF95492B744072CF7DD691A613E92A8FD9A7CA33DEDD224` |
| Comparison | BYTE-IDENTICAL |
| Finding | None |

## 7. Issue-log baseline

Source: `MDL/log/issue_log.md` revision 1.45.

| Status | Count |
|---|---:|
| `OPEN` | 0 |
| `IN_PROGRESS` | 0 |
| `DEFERRED` | 0 |
| `DEFERRED_STUDY` | 0 |
| `DEFERRED_REVIEW` | 0 |
| `WONT_IMPLEMENT` | 0 |
| `OPEN_PARTIAL` | 0 |
| `APPROVED` | 0 |
| `RESOLVED` | 170 |
| `ALIGNED` | 1 |
| **Total** | **171** |

I-119, I-120 and I-172 are `RESOLVED` in the current log. Their real-workbook caveat is recorded below.

## 8. Test-log baseline

Source: `MDL/log/test_log.md` record `TL052`, dated 2026-12-04.

| Suite or harness | Recorded result |
|---|---|
| Build | 457,517 bytes; SHA-256 `3964D7A75A1BD2DAB7106DA260146115A7D93E30622F08BD48817A11D0CDED8F`; two identical builds |
| Shell | 137 passed, 0 failed |
| Pipeline | 104 passed, 7 failed — recorded as 5 contract counts and 2 filter baselines |
| Render | 225 passed, 237 total; 12 recorded failures; all 10 new I-172 export assertions passed |
| Grid | 44 passed, 45 total; 1 recorded I-71 geometry failure |
| Tokens | 179 passed, 0 failed |
| Welcome | 79 passed, 0 failed |
| Pipeline harness | 18 passed, 0 failed, 2 manual |
| MDL layout harness | 433 passed, 2 failed, 2 advisory, 41 skipped |

The delivered-file hash in this manifest equals the `TL052` build hash. Phase C must still rerun every command. No recorded failure may be accepted only because `TL052` calls it pre-existing.

## 9. Real-workbook caveat for later phases

The current Master Document List workbook has these recorded conditions:

- 93 `Submission Status` formula cells have an empty cache; none is on an active record.
- 5,123 active `Submission Status` cells return `#VALUE!`.
- Pending Review therefore reads 0 until the workbook is recalculated and saved by Excel.

This caveat affects Phase C, Phase F and the I-120 reconciliation check. The audit must classify the source-data condition separately from product behavior.

## 10. Phase A result

| Success criterion | Result |
|---|---|
| One frozen baseline exists | PASS — this report |
| All hashes and versions are recorded | PASS — §4 and §5 |
| The two spec copies are byte-identical | PASS — §6 |

Phase A is complete. Phase B may start from this manifest.

## 11. Commands used

```text
git rev-parse HEAD
git log -1 --format=full
git status --porcelain=v1
git diff --stat HEAD
Get-FileHash <file> -Algorithm SHA256
node -v
npm -v
git --version
```

No build, test or export command ran in Phase A.

## Appendix A — full working-tree status

```text
 M AGENTS.md
 M Dashboard-UI-Design-Spec.md
 M MDL/MDL-Dashboard-Workplan.md
 M MDL/MDL-Dashboard.html
 M "MDL/TWRP C3B2 - Document Submittal Log.xlsx"
 M "MDL/TWRP C3B2 - Master Document List.xlsx"
 M MDL/knowledge.json
 M MDL/log/issue_log.md
 M MDL/log/test_log.md
 M MDL/log/update_log.md
 M MDL/src/pipeline.mjs
 M MDL/src/render.mjs
 M MDL/src/xlsx-reader.mjs
 M MDL/test/test_pipeline.mjs
 M MDL/test/test_render.mjs
 M MDL/test/test_shell.mjs
 M PPP/PPP-Dashboard-Workplan.md
 M PPP/Procurement-Dashboard.html
 M PPP/build.mjs
 M PPP/config/ui_help.json
 M PPP/knowledge.json
 M PPP/log/issue_log.md
 M PPP/log/test_log.md
 M PPP/log/update_log.md
 M PPP/src/pipeline.mjs
 M PPP/src/render.mjs
 M PPP/test/test_build.mjs
 M PPP/test/test_panels.mjs
 M PPP/test/test_pipeline.mjs
 M common/log/issue_log.md
 M common/log/update_log.md
 M common/manifest.json
 M common/test/welcome.test.mjs
 M common/tokens/tokens.css
 M common/tokens/tokens.schema.json
 M common/welcome/welcome.css
 M common/workplan/Theme-Rework-Workplan.md
 M common/workplan/Welcome-Page-Workplan.md
 M harness-layout/checks/mdl.mjs
 M harness-layout/checks/ppp.mjs
 M harness-layout/checks/sub.mjs
 M harness-layout/harness.mjs
 M harness-layout/log/update_log.md
 M harness-layout/spec/Dashboard-UI-Design-Spec.md
 M "sub/TWRP C3B2 - Document Submittal Dashboard.html"
 M "sub/TWRP C3B2 - Document Submittal Log.xlsx"
 M "sub/TWRP C3B2 - Master Document List.xlsx"
 M sub/build/standalone.mjs
 M sub/config/ui_help.json
 M sub/engine/dashboard.css
 M sub/engine/dashboard.js
 M sub/engine/render.js
 M sub/knowledge.json
 M sub/log/issue_log.md
 M sub/log/test_log.md
 M sub/log/update_log.md
 M sub/package.json
 M sub/test/render.test.mjs
 M sub/workplan/Sub-Dashboard-Workplan.md
?? MDL/workplan/MDL-I119-I120-I172-Fix-Workplan.md
?? MDL/workplan/MDL-Project-Audit-Workplan.md
?? MDL/workplan/reports/MDL-I119-I120-I172-2026-12-04/
?? sub/test/__pycache__/test_knowledge_schema.cpython-314.pyc
?? sub/test/welcome_theme_font.test.mjs
?? sub/workplan/reports/Theme-2026-12-05.md
?? sub/workplan/reports/Typography-2026-12-05.md
?? sub/workplan/reports/Welcome-Page-2026-12-05.md
```
