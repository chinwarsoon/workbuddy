# Codex CLI Phase 3 verification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-10 | Codex | Recorded the MCP, browser regression, parallel review, and extended goal pilots. |

Phase 2 was ready for this pilot. The verified pipeline verdict and skills were available. Phase 1's MDL and PPP version-pin failures remained known findings. The pilot used a loopback server, the existing generated dashboards, and the configured workbooks.

## P3.1 — Playwright MCP

Used the locally installed Microsoft Playwright 1.64.1 CLI MCP server with headless Chromium and an isolated context. The direct MCP smoke test initialized the server, listed tools, navigated to the local Sub HTML, and read its accessibility snapshot. A fresh Codex CLI session then completed `browser_navigate` and `browser_snapshot` and reported **Choose files**, **Master Document List**, and **Document Submittal Log**. Both slots were shown as still needed. No workbook bytes were sent to the CLI session.

The CLI run configured the server for that session only with `-c`. It used the `node` command and `harness-layout/node_modules/playwright/cli.js mcp --headless --isolated`, restricted navigation to the loopback test origin, and enabled only the navigation and snapshot tools. The browser output went to a temporary directory. The initial managed launch failed with Windows EPERM. An approved local retry succeeded. The first valid CLI configuration then required tool approval. The final approved invocation applied a session-only setting to those two named tools.

## P3.2 — Dashboard regression

Start the Sub server with `python sub/serve.py --port 8765` for the configured Sub harness URL. Run the checks below from the repository root.

| Command | Result | Scope |
|---|---|---|
| `node harness-layout/harness.mjs --dashboard sub --tier 7` | 48 passed, 0 failed, 1 skipped | Existing picker recovery plus two new assertions. A real workbook payload dropped on the page body fills one slot and leaves the welcome open. Dropping the valid companion opens the dashboard and focuses its heading. The optional extra-file fixture is absent. |
| `node harness-layout/harness.mjs --dashboard ppp --tier 3` | 39 passed, 0 failed, 5 skipped | Live filter totals matched the pipeline. XLSX download passed filename, extension, and ZIP-signature checks. |
| `node harness-layout/harness.mjs --dashboard mdl --tier 4` | 112 passed, 0 failed, 2 advisories, 30 skipped | Existing KPI checks passed at 1560, 881, and 880 px with six, three, and two columns respectively and no horizontal overflow. |
| `node harness-layout/harness.mjs --dashboard sub --tier 5` | 183 passed, 16 failed, 7 skipped | Separate chart and table coverage sample. Failures include table crosshair ring, header weight, tint, pinned-cell treatment, and keyboard behavior. The C3 data-dependent check skipped. |

Tier 5 is an open verification finding. It does not execute the changed Tier 7 drop scenario. Phase 1's separate assertion 51 failures for the documented MDL and PPP pins also remain open. These results do not establish release readiness.

## P3.3 — Parallel read-only review

The specification and harness reviewers independently identified the same gap. Tier 7 used real workbooks through the picker and an empty payload for the drag overlay. The new scenario covers the body handler for §3.7.6. The reviewers also identified separate gaps: Sub lacks the project-specific live filter round-trip adapter, and Tier 7 does not cover selection-wide duplicate or mismatched-project errors. The reviewers found no demonstrated defect in the welcome implementation.

## P3.4 — Extended goal

Used a native Codex thread goal for the MCP connection, the Sub regression, the parallel findings, and the phase records. The approval boundary applied to browser startup and the two session-scoped MCP tools. The goal's completion evidence is the successful MCP calls, the two new assertions, and this report. The unrelated baseline findings remain visible for disposition.
