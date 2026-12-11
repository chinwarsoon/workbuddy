# Issue log — repository-wide

| ID | Date | Phase | Severity | Title | Description | Status | Tasks | Resolution |
|---|---|---|---|---|---|---|---|---|
| I001 | 2026-11-22 | — | 🟡 Medium | CRLF line-ending churn after git-sync | Windows tools wrote CRLF while HEAD used LF. No line-ending rule existed. Pull and rebase did not help because the changes were uncommitted. | ✅ RESOLVED | — | Close: `.gitattributes` fixed text files as `LF` and `.bat` files as `CRLF`. Clean clone confirmed. |
| I002 | 2026-12-10 | Codex CLI Phase 2 | High | Pipeline aggregate can report PASS without current evidence | The wrapper ignores child exit status and can consume an old, absent or incomplete report. Two project configurations cite missing workplans. | ✅ RESOLVED | P2.3, P2.4 | Close: Validate each fresh report, including every configured assertion, and correct both workplan paths. Eleven regression cases passed. See the [Phase 2 report](../reports/codex-cli/Codex-CLI-Phase-2-2026-12-10.md). Approved: 2026-12-10 by owner for Phase 2. |
