# PPP Dashboard — Update Log

Entry IDs are `Uxxx`. Each entry records one file revision. The project uses the workplan
(`PPP-Dashboard-Workplan.md`) as the revision history of record; this log records the file-level
changes behind each revision.

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.3 | 2026-12-14 | CodeBuddy (AI) | Added U432 for the Phase 7A scope and verification-command clarifications. |
| 1.2 | 2026-12-14 | CodeBuddy (AI) | Corrected U430 to R-01–R-14 and added U431 for issue and record links. |
| 1.1 | 2026-12-13 | Codex | Added U422–U428 for Batch 7 planning. |
| 1.0 | 2026-12-13 | Codex | Indexed the T6.14 decision and verification records. |

| Entry | Date | Author | Summary |
|---|---|---|---|
| U432 | 2026-12-14 | CodeBuddy (AI) | Clarified Phase 7A records. [Report rev 1.2](../workplan/reports/PPP-T7A-Architecture.md) now states that the initial review created no issues and that the approved closeout created I-191–I-204. [Workplan rev 1.3](../workplan/PPP-Software-Engineering-Audit-Workplan.md#verification) now runs `(cd PPP && node test/test_build.mjs)` and explains that the test resolves the HTML and workbook from `PPP`. Cross-references and knowledge rev 1.95 synchronized. No product code, HTML, workbook, test, harness, shared module, configuration, or issue status changed. Phase 7B remains pending. |
| U431 | 2026-12-14 | CodeBuddy (AI) | Linked Phase 7A records. Renamed findings A-01–A-14 to R-01–R-14 in [report rev 1.1](../workplan/reports/PPP-T7A-Architecture.md#candidate-findings). Added canonical issues I-191–I-204 to [issue log rev 2.72](issue_log.md#recent-issue-records). Linked each task row in [workplan rev 1.2](../workplan/PPP-Software-Engineering-Audit-Workplan.md#task-table) to its finding, issue, U430, U431, and TL168. Updated TL168 in test log rev 1.2. Corrected U430. Added knowledge rev 1.94. No product code, HTML, test, harness, shared module, or configuration changed. Issue status totals are now 9 OPEN, 2 DEFERRED_STUDY, 7 DEFERRED_REVIEW, and 124 total. |
| U430 | 2026-12-14 | CodeBuddy (AI) | Phase 7A complete with candidate findings. Created [PPP-T7A-Architecture.md rev 1.0](../workplan/reports/PPP-T7A-Architecture.md) and evidence under `PPP/test_output/t7a/`. Updated [PPP-WP-SE-001 rev 1.1](../workplan/PPP-Software-Engineering-Audit-Workplan.md): T7.1, T7.4, and T7.5 complete; T7.2, T7.3, T7.6, T7.7, and T7.8 have findings. Candidate at Git `bb8f5a2dd221cd5d1b1712c06d423dadbdcff7d9`. Ten dead-code definition lines and zero active callers. Interfaces, branches, hardcoding, duplicate logic, coding practice, and legacy paths are recorded as R-01–R-14. No product code, HTML, test, harness, shared module, or configuration changed. Knowledge revision 1.93.0 added. Instance version unchanged. Canonical issue records were added in U431. See TL168. |
| U429 | 2026-12-14 | CodeBuddy (AI) | Added TL168 to the PPP test log for Phase 7A architecture evidence. T7.1–T7.8. |
| U428 | 2026-12-13 | Codex | Indexed the audit planning revisions in update log revision 1.1. T7.9, I-190. |
| U427 | 2026-12-13 | Codex | Updated knowledge revision 1.92.0 with I-190 and the engineering plan. T7.9, I-190. |
| U426 | 2026-12-13 | Codex | Recorded TL166 and TL167 in test log revision 1.1. T7.9, I-190. |
| U425 | 2026-12-13 | Codex | Logged I-190 in issue log revision 2.71. T7.9, I-190. |
| U424 | 2026-12-13 | Codex | Linked the release review to Batch 7 in assurance revision 1.33. T7.9, I-190. |
| U423 | 2026-12-13 | Codex | Updated parent audit revision 1.53 with the Batch 7 scope and decision path. T7.9, I-190. |
| U422 | 2026-12-13 | Codex | Added PPP-Software-Engineering-Audit-Workplan.md revision 1.0 with 32 checks and cross-project tracking. T7.9, I-190. |
| U421 | 2026-12-13 | Codex | Indexed the T6.14 audit record revisions U416–U421 in the update log. I-188, T6.14. |
| U420 | 2026-12-13 | Codex | Updated PPP knowledge revision 1.91.0 with the release hold. I-188, T6.14. |
| U419 | 2026-12-13 | Codex | Recorded TL165 in the test log and restored the TL162 row separator. I-188, T6.14. |
| U418 | 2026-12-13 | Codex | Recorded the T6.14 release hold in parent audit workplan revision 1.52. I-188, T6.14. |
| U417 | 2026-12-13 | Codex | Completed the T6.14 verdict task in follow-up audit workplan revision 1.32. I-188, T6.14. |
| U416 | 2026-12-13 | Codex | Added the T6.14 release decision report revision 1.0. I-188, T6.14. |
| U415 | 2026-12-13 | Codex | Indexed the T6.13 closure revisions U385–U415. T6.13. |
| U414 | 2026-12-13 | Codex | Recorded TL164 for the release-commit verification. T6.13. |
| U413 | 2026-12-13 | Codex | Updated knowledge revision 1.90.0 and aligned I-189. T6.13. |
| U412 | 2026-12-13 | Codex | Aligned I-189 in issue log revision 2.70 and removed it from the priority sequence. I-189, T6.13. |
| U411 | 2026-12-13 | Codex | Closed T6.13 in parent audit workplan revision 1.51. T6.13. |
| U410 | 2026-12-13 | Codex | Closed T6.13 in follow-up workplan revision 1.31. T6.13. |
| U409 | 2026-12-13 | Codex | Closed the T6.13 report revision 1.3 with the release-commit results. T6.13. |
| U408 | 2026-12-13 | Codex | Indexed the T6.13 harness-correction revisions U385–U408. T6.13. |
| U407 | 2026-12-13 | Codex | Updated knowledge revision 1.89.0 with the harness working-directory finding. T6.13. |
| U406 | 2026-12-13 | Codex | Recorded the failed layout run and README 1.2 correction in issue log revision 2.69. I-189, T6.13. |
| U405 | 2026-12-13 | Codex | Updated parent audit workplan revision 1.50. T6.13. |
| U404 | 2026-12-13 | Codex | Updated follow-up workplan revision 1.30. T6.13. |
| U403 | 2026-12-13 | Codex | Updated the T6.13 report revision 1.2. T6.13. |
| U402 | 2026-12-13 | Codex | Corrected the PPP README harness working directory in revision 1.2. T6.13. |
| U401 | 2026-12-13 | Codex | Indexed the T6.13 reopening revisions U385–U401. T6.13. |
| U400 | 2026-12-13 | Codex | Updated knowledge revision 1.88.0 and reopened I-189. T6.13. |
| U399 | 2026-12-13 | Codex | Indexed the first T6.13 reopening revisions U385–U399. T6.13. |
| U398 | 2026-12-13 | Codex | Reopened I-189, corrected the status counts and restored it to the priority sequence. I-189, T6.13. |
| U397 | 2026-12-13 | Codex | Reopened T6.13 in parent audit workplan revision 1.49. T6.13. |
| U396 | 2026-12-13 | Codex | Reopened T6.13 in follow-up workplan revision 1.29. T6.13. |
| U395 | 2026-12-13 | Codex | Reopened the T6.13 report revision 1.1 with the two handover gaps. T6.13. |
| U394 | 2026-12-13 | Codex | Corrected the PPP README test directory sequence in revision 1.1. T6.13. |
| U393 | 2026-12-13 | Codex | Indexed the T6.13 revisions U385–U393, including the knowledge update. T6.13. |
| U392 | 2026-12-13 | Codex | Updated knowledge revision 1.87.0 and aligned I-175, I-176 and I-189. T6.12, T6.13. |
| U391 | 2026-12-13 | Codex | Indexed the T6.13 revisions U385–U391. T6.13. |
| U390 | 2026-12-13 | Codex | Aligned I-176 and I-189, updated the status counts and removed I-176 from the open-issue sequence. I-176, I-189, T6.13. |
| U389 | 2026-12-13 | Codex | Recorded TL163 for the recipient-checkout and README run. T6.13. |
| U388 | 2026-12-13 | Codex | Updated parent audit workplan revision 1.48. T6.13. |
| U387 | 2026-12-13 | Codex | Updated follow-up workplan revision 1.28 and closed T6.13. T6.13. |
| U386 | 2026-12-13 | Codex | Added the T6.13 recipient-checkout and README report revision 1.0. T6.13. |
| U385 | 2026-12-13 | Codex | Added `PPP/README.md` for launch, workbook, build, tests, folders and records, and linked it from the root README. T6.13. |
| U384 | 2026-12-13 | Codex | Indexed the T6.12 revisions U377–U384, including the report 1.1 wording correction. T6.12. |
| U383 | 2026-12-13 | Codex | Corrected the report sidebar-toggle disposition and retained-gap summary in revision 1.1. T6.12. |
| U382 | 2026-12-13 | Codex | Indexed the T6.12 revisions U377–U382. T6.12. |
| U381 | 2026-12-13 | Codex | Aligned I-175, updated the status counts and removed it from the open-issue sequence. I-175, T6.12. |
| U380 | 2026-12-13 | Codex | Recorded TL162 for the clean build and harness run. T6.12. |
| U379 | 2026-12-13 | Codex | Updated parent audit workplan revision 1.47. T6.12. |
| U378 | 2026-12-13 | Codex | Updated follow-up workplan revision 1.27 and closed T6.12. T6.12. |
| U377 | 2026-12-13 | Codex | Added the T6.12 clean build and harness report revision 1.0. T6.12. |
| U376 | 2026-12-12 | Codex | Indexed the T6.11 revisions U369–U376. T6.11. |
| U375 | 2026-12-12 | Codex | Recorded TL161. T6.11. |
| U374 | 2026-12-12 | Codex | Updated knowledge history revision 1.86.0. T6.11. |
| U373 | 2026-12-12 | Codex | Updated parent audit workplan revision 1.46. T6.11. |
| U372 | 2026-12-12 | Codex | Updated follow-up workplan revision 1.26. T6.11. |
| U371 | 2026-12-12 | Codex | Added the T6.11 audit report revision 1.0. T6.11. |
| U370 | 2026-12-12 | Codex | Retained the offline and storage probe results. T6.11. |
| U369 | 2026-12-12 | Codex | Added the offline and storage probe revision 1.0. T6.11. |
| U368 | 2026-12-12 | Codex | Indexed performance revisions U358–U368. I-188, T6.10. |
| U367 | 2026-12-12 | Codex | Recorded TL159 and TL160. I-188, T6.10. |
| U366 | 2026-12-12 | Codex | Updated project knowledge history to 1.85.0. I-188, T6.10. |
| U365 | 2026-12-12 | Codex | Updated issue log 2.66 with I-188. I-188, T6.10. |
| U364 | 2026-12-12 | Codex | Updated the parent audit workplan to revision 1.45. I-188, T6.10. |
| U363 | 2026-12-12 | Codex | Added the T6.10 performance report revision 1.0. I-188, T6.10. |
| U362 | 2026-12-12 | Codex | Retained the category timing confirmation. I-188, T6.10. |
| U361 | 2026-12-12 | Codex | Added the browser-event category probe revision 1.0. I-188, T6.10. |
| U360 | 2026-12-12 | Codex | Retained the 20-sample benchmark results. I-188, T6.10. |
| U359 | 2026-12-12 | Codex | Added the end-to-end benchmark script revision 1.0. I-188, T6.10. |
| U358 | 2026-12-12 | Codex | Recorded performance limits and outcomes in follow-up workplan revisions 1.24 and 1.25. I-188, T6.10. |
| U357 | 2026-12-12 | Codex | Indexed the T6.10 fixture revisions U351–U357. T6.10. |
| U356 | 2026-12-12 | Codex | Recorded fixture compatibility in TL158. T6.10. |
| U355 | 2026-12-12 | Codex | Recorded the generated artifact in knowledge history revision 1.84.0. T6.10. |
| U354 | 2026-12-12 | Codex | Updated the follow-up workplan to revision 1.23. T6.10. |
| U353 | 2026-12-12 | Codex | Retained the fixture verification results. T6.10. |
| U352 | 2026-12-12 | Codex | Generated the 2,000-package mock performance register. T6.10. |
| U351 | 2026-12-12 | Codex | Added the T6.10 mock register generator. T6.10. |
| U350 | 2026-12-12 | Codex | Indexed the repair revisions U333–U350. I-183–I-187, T6.9. |
| U349 | 2026-12-12 | Codex | Recorded TL155–TL157. I-183–I-187, T6.9. |
| U348 | 2026-12-12 | Codex | Retained the final layout harness log. I-183–I-187, T6.9. |
| U347 | 2026-12-12 | Codex | Retained the targeted browser excerpts. I-183–I-187, T6.9. |
| U346 | 2026-12-12 | Codex | Retained the replayed source and standalone audit evidence. I-183–I-187, T6.9. |
| U345 | 2026-12-12 | Codex | Added the fix retest report revision 1.0. I-183–I-187, T6.9. |
| U344 | 2026-12-12 | Codex | Updated knowledge history to 1.83.0. I-183–I-187, T6.9. |
| U343 | 2026-12-12 | Codex | Updated the issue log to revision 2.65. I-183–I-187, T6.9. |
| U342 | 2026-12-12 | Codex | Updated the parent audit workplan to revision 1.44. I-183–I-187, T6.9. |
| U341 | 2026-12-12 | Codex | Updated the follow-up workplan to revision 1.22. I-183–I-187, T6.9. |
| U340 | 2026-12-12 | Codex | Updated the developer workplan to version 1.102. I-183–I-187, T6.9. |
| U339 | 2026-12-12 | Codex | Updated the standalone suite to revision 1.15. I-183–I-187, T6.9. |
| U338 | 2026-12-12 | Codex | Added the revision 1.0 worksheet text fixture. I-183–I-187, T6.9. |
| U337 | 2026-12-12 | Codex | Updated the edge test suite to revision 1.2. I-183–I-187, T6.9. |
| U336 | 2026-12-12 | Codex | Rebuilt delivery 1.59.15. I-183–I-187, T6.9. |
| U335 | 2026-12-12 | Codex | Updated the renderer to revision 1.20. I-183–I-187, T6.9. |
| U334 | 2026-12-12 | Codex | Updated the pipeline to revision 1.4. I-183–I-187, T6.9. |
| U333 | 2026-12-12 | Codex | Updated the XLSX reader to revision 1.2. I-183–I-187, T6.9. |
| U332 | 2026-12-12 | Codex | Indexed T6.9 revisions U322–U332. I-183–I-187, T6.9. |
| U331 | 2026-12-12 | Codex | Recorded TL152–TL154. I-183–I-187, T6.9. |
| U330 | 2026-12-12 | Codex | Updated knowledge history to revision 1.82.0. I-183–I-187, T6.9. |
| U329 | 2026-12-12 | Codex | Updated the issue log to revision 2.64. I-183–I-187, T6.9. |
| U328 | 2026-12-12 | Codex | Updated the parent audit workplan to revision 1.43. I-183–I-187, T6.9. |
| U327 | 2026-12-12 | Codex | Updated the follow-up workplan to revision 1.20. I-183–I-187, T6.9. |
| U326 | 2026-12-12 | Codex | Added the synthetic inline XLSX fixture generator. I-183–I-187, T6.9. |
| U325 | 2026-12-12 | Codex | Retained the browser resize fault result. I-183–I-187, T6.9. |
| U324 | 2026-12-12 | Codex | Retained the source and standalone reproduction results. I-183–I-187, T6.9. |
| U323 | 2026-12-12 | Codex | Retained the source and standalone probe script. I-183–I-187, T6.9. |
| U322 | 2026-12-12 | Codex | Added the source quality audit report revision 1.0. I-183–I-187, T6.9. |
| U321 | 2026-12-12 | Codex | Indexed T6.8 revisions U317–U321. T6.8. |
| U320 | 2026-12-12 | Codex | Added TL151 for the mock second-project recovery check. T6.8. |
| U319 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.42. T6.8. |
| U318 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.19 and closed T6.8. |
| U317 | 2026-12-12 | Codex | Added the T6.8 workbook recovery report revision 1.0. T6.8. |
| U316 | 2026-12-12 | Codex | Updated the knowledge file to 1.81.0 and corrected the stale I-170 and T6.6 status sentence. I-170, T6.6. |
| U315 | 2026-12-12 | Codex | Indexed T6.7 revisions U311–U315. T6.7. |
| U314 | 2026-12-12 | Codex | Added TL150 for the filtered export and native clipboard check. T6.7. |
| U313 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.41. T6.7. |
| U312 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.18 and closed T6.7. |
| U311 | 2026-12-12 | Codex | Added the T6.7 meeting exports report revision 1.0. T6.7. |
| U310 | 2026-12-12 | Codex | Indexed closure revisions U301–U310. I-170, T6.6. |
| U309 | 2026-12-12 | Codex | Recorded TL148–TL149. I-170, T6.6. |
| U308 | 2026-12-12 | Codex | Updated the I-182 retest report to revision 1.1. I-170, T6.6. |
| U307 | 2026-12-12 | Codex | Updated the I-170 evidence review to revision 1.2. I-170, T6.6. |
| U306 | 2026-12-12 | Codex | Updated knowledge history to 1.80.0. I-170, T6.6. |
| U305 | 2026-12-12 | Codex | Updated issue log to revision 2.63. I-170, T6.6. |
| U304 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.40. I-170, T6.6. |
| U303 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.17. I-170, T6.6. |
| U302 | 2026-12-12 | Codex | Retained the Sub Tier 7 retest log. I-170, T6.6. |
| U301 | 2026-12-12 | Codex | Retained the PPP Tier 7 retest log. I-170, T6.6. |
| U300 | 2026-12-12 | Codex | Indexed the I-182 fix revisions U293–U300. I-170, T6.6. |
| U299 | 2026-12-12 | Codex | Updated project knowledge history to 1.79.0. I-182, T6.6. |
| U298 | 2026-12-12 | Codex | Updated developer workplan to version 1.101. I-182, T6.6. |
| U297 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.39. I-182, T6.6. |
| U296 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.16 and retained T6.6 as Partial. I-170, I-182. |
| U295 | 2026-12-12 | Codex | Updated issue log to revision 2.62 and restored I-170 to OPEN_PARTIAL. T6.6. |
| U294 | 2026-12-12 | Codex | Added the I-182 Welcome box height retest report revision 1.0. T6.6. |
| U293 | 2026-12-12 | Codex | Rebuilt delivery 1.59.14 with common 1.6.2 and Welcome 1.5.2. I-182, T6.6. |
| U292 | 2026-12-12 | Codex | Indexed the I-170 review revisions U285–U292. T6.6. |
| U291 | 2026-12-12 | Codex | Updated project knowledge history to 1.78.0. I-170, T6.6. |
| U290 | 2026-12-12 | Codex | Updated developer workplan to version 1.100. I-170, T6.6. |
| U289 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.38. I-170, T6.6. |
| U288 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.15 and completed T6.6. I-170. |
| U287 | 2026-12-12 | Codex | Updated issue log to revision 2.61 and aligned I-170. T6.6. |
| U286 | 2026-12-12 | Codex | Added the I-170 evidence review report revision 1.0. T6.6. |
| U285 | 2026-12-12 | Codex | Retained targeted browser probes and harness evidence for the 18 I-170 clauses. T6.6. |
| U284 | 2026-12-12 | Codex | Indexed the I-181 fix revisions U277–U284. T6.6. |
| U283 | 2026-12-12 | Codex | Updated project knowledge history to 1.77.0. I-181, T6.6. |
| U282 | 2026-12-12 | Codex | Updated developer workplan to version 1.99. I-181, T6.6. |
| U281 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.37. I-181, T6.6. |
| U280 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.14. I-181, T6.6. |
| U279 | 2026-12-12 | Codex | Updated issue log to revision 2.60 and aligned I-181. T6.6. |
| U278 | 2026-12-12 | Codex | Added the I-181 pager-height retest report revision 1.0. T6.6. |
| U277 | 2026-12-12 | Codex | Set `.pager button` to 32 px and recorded delivery 1.59.13. Rebuilt with regression check 1.14. I-181, T6.6. |
| U276 | 2026-12-12 | Codex | Indexed the I-166 fix revisions U267–U276. T6.6. |
| U275 | 2026-12-12 | Codex | Updated project knowledge history to 1.76.0. I-166, T6.6. |
| U274 | 2026-12-12 | Codex | Updated the developer workplan to version 1.98. I-166, T6.6. |
| U273 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.36. I-166, T6.6. |
| U272 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.13. I-166, T6.6. |
| U271 | 2026-12-12 | Codex | Updated issue log to revision 2.59 and aligned I-166. T6.6. |
| U270 | 2026-12-12 | Codex | Added the I-166 month-label retest report revision 1.0. T6.6. |
| U269 | 2026-12-12 | Codex | Rebuilt PPP delivery 1.59.12. I-166, T6.6. |
| U268 | 2026-12-12 | Codex | Updated standalone test suite to revision 1.13. I-166, T6.6. |
| U267 | 2026-12-12 | Codex | Updated renderer to revision 1.19. I-166, T6.6. |
| U266 | 2026-12-12 | Codex | Indexed the fix revisions U254–U266. I-177–I-179, T6.6. |
| U265 | 2026-12-12 | Codex | Recorded verification in TL136–TL138. I-177–I-179, T6.6. |
| U264 | 2026-12-12 | Codex | Added the standalone verification excerpts. I-177–I-179, T6.6. |
| U263 | 2026-12-12 | Codex | Added the full layout verification log. I-177–I-179, T6.6. |
| U262 | 2026-12-12 | Codex | Added the fix retest report revision 1.0. I-177–I-179, T6.6. |
| U261 | 2026-12-12 | Codex | Updated project knowledge history to 1.75.0. I-177–I-179, T6.6. |
| U260 | 2026-12-12 | Codex | Updated the issue log to revision 2.58. I-177–I-179, T6.6. |
| U259 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.35. I-177–I-179, T6.6. |
| U258 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.12. I-177–I-179, T6.6. |
| U257 | 2026-12-12 | Codex | Updated the developer workplan to revision 1.97. I-177–I-179, T6.6. |
| U256 | 2026-12-12 | Codex | Updated the standalone test suite to revision 1.12. I-177–I-179, T6.6. |
| U255 | 2026-12-12 | Codex | Rebuilt PPP delivery 1.59.11. I-177–I-179, T6.6. |
| U254 | 2026-12-12 | Codex | Updated the renderer to revision 1.18. I-177–I-179, T6.6. |
| U253 | 2026-12-12 | Codex | Indexed the T6.6 file revisions in U244–U253. I-170, I-177–I-179, T6.6. |
| U252 | 2026-12-12 | Codex | Recorded T6.6 evidence in TL133–TL135. I-170, I-177–I-179, T6.6. |
| U251 | 2026-12-12 | Codex | Updated project knowledge history to 1.74.0. I-170, I-177–I-179, T6.6. |
| U250 | 2026-12-12 | Codex | Updated issue log to revision 2.57 and recorded I-177–I-179. I-170, I-177–I-179, T6.6. |
| U249 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.34. I-170, I-177–I-179, T6.6. |
| U248 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.10. I-170, I-177–I-179, T6.6. |
| U247 | 2026-12-12 | Codex | Added the relevant standalone test excerpts. I-170, I-177–I-179, T6.6. |
| U246 | 2026-12-12 | Codex | Added the targeted browser measurement results. I-170, I-177–I-179, T6.6. |
| U245 | 2026-12-12 | Codex | Added the full layout harness log. I-170, I-177–I-179, T6.6. |
| U244 | 2026-12-12 | Codex | Added the T6.6 audit and 28-row reconciliation report. I-170, I-177–I-179, T6.6. |
| U243 | 2026-12-12 | Codex | Indexed the workplan status revisions in U241 and U242. I-171, I-173, I-174, T6.2–T6.5. |
| U242 | 2026-12-12 | Codex | Updated parent audit workplan to revision 1.33. I-171, I-173, I-174, T6.2–T6.5. |
| U241 | 2026-12-12 | Codex | Updated follow-up workplan to revision 1.9 with user confirmation status for T6.2–T6.5. I-171, I-173, I-174. |
| U240 | 2026-12-12 | Codex | Indexed the single-line revisions U230–U240. I-173, T6.2. |
| U239 | 2026-12-12 | Codex | Logged the retest in TL132. I-173, T6.2. |
| U238 | 2026-12-12 | Codex | Updated issue log revision 2.56. I-173, T6.2. |
| U237 | 2026-12-12 | Codex | Updated the I-173 report to revision 1.3. I-173, T6.2. |
| U236 | 2026-12-12 | Codex | Updated knowledge history revision 1.73.0. I-173, T6.2. |
| U235 | 2026-12-12 | Codex | Updated parent audit workplan revision 1.32. I-173, T6.2. |
| U234 | 2026-12-12 | Codex | Updated follow-up workplan revision 1.8. I-173, T6.2. |
| U233 | 2026-12-12 | Codex | Updated developer workplan revision 1.96. I-173, T6.2. |
| U232 | 2026-12-12 | Codex | Rebuilt standalone delivery 1.59.10. I-173, T6.2. |
| U231 | 2026-12-12 | Codex | Updated test_build.mjs to revision 1.11 with the single-line fit check. I-173, T6.2. |
| U230 | 2026-12-12 | Codex | Updated render.mjs to revision 1.17 with the single-line note. I-173, T6.2. |
| U229 | 2026-12-12 | Codex | Indexed the package count revisions U219–U229. I-173, T6.2. |
| U228 | 2026-12-12 | Codex | Logged the retest in TL131. I-173, T6.2. |
| U227 | 2026-12-12 | Codex | Updated issue log revision 2.55. I-173, T6.2. |
| U226 | 2026-12-12 | Codex | Updated the I-173 report to revision 1.2. I-173, T6.2. |
| U225 | 2026-12-12 | Codex | Updated knowledge history revision 1.72.0. I-173, T6.2. |
| U224 | 2026-12-12 | Codex | Updated parent audit workplan revision 1.31. I-173, T6.2. |
| U223 | 2026-12-12 | Codex | Updated follow-up workplan revision 1.7. I-173, T6.2. |
| U222 | 2026-12-12 | Codex | Updated developer workplan revision 1.95. I-173, T6.2. |
| U221 | 2026-12-12 | Codex | Rebuilt standalone delivery 1.59.9. I-173, T6.2. |
| U220 | 2026-12-12 | Codex | Updated test_build.mjs to revision 1.10 with package scope checks. I-173, T6.2. |
| U219 | 2026-12-12 | Codex | Updated render.mjs to revision 1.16 to count forecast sources across filtered packages. I-173, T6.2. |
| U218 | 2026-12-12 | Codex | Indexed the date range revisions U208–U218. I-173, T6.2. |
| U217 | 2026-12-12 | Codex | Logged the retest in TL130. I-173, T6.2. |
| U216 | 2026-12-12 | Codex | Updated issue log revision 2.54. I-173, T6.2. |
| U215 | 2026-12-12 | Codex | Updated the I-173 report to revision 1.1. I-173, T6.2. |
| U214 | 2026-12-12 | Codex | Updated knowledge history revision 1.71.0. I-173, T6.2. |
| U213 | 2026-12-12 | Codex | Updated parent audit workplan revision 1.30. I-173, T6.2. |
| U212 | 2026-12-12 | Codex | Updated follow-up workplan revision 1.6. I-173, T6.2. |
| U211 | 2026-12-12 | Codex | Updated developer workplan revision 1.94. I-173, T6.2. |
| U210 | 2026-12-12 | Codex | Rebuilt standalone delivery 1.59.8. I-173, T6.2. |
| U209 | 2026-12-12 | Codex | Updated test_build.mjs to revision 1.9 with date range checks. I-173, T6.2. |
| U208 | 2026-12-12 | Codex | Updated render.mjs to revision 1.15 with both ends of the date range. I-173, T6.2. |
| U207 | 2026-12-12 | Codex | Recorded the update log revision for the task table change. I-172, I-173, T6.1–T6.14. |
| U206 | 2026-12-12 | Codex | Updated the follow-up workplan to revision 1.5 with a Status column for T6.1–T6.14. I-172, I-173. |
| U205 | 2026-12-12 | Codex | Indexed the I-173 revisions in U195–U205. I-173, T6.2. |
| U204 | 2026-12-12 | Codex | Logged verification results in TL128–TL129. I-173, T6.2. |
| U203 | 2026-12-12 | Codex | Added the I-173 retest report revision 1.0. I-173, T6.2. |
| U202 | 2026-12-12 | Codex | Updated the knowledge history to 1.70.0. I-173, T6.2. |
| U201 | 2026-12-12 | Codex | Updated the issue log to revision 2.53. I-173, T6.2. |
| U200 | 2026-12-12 | Codex | Updated the parent audit workplan to revision 1.29. I-173, T6.2. |
| U199 | 2026-12-12 | Codex | Updated the developer workplan to revision 1.93. I-173, T6.2. |
| U198 | 2026-12-12 | Codex | Updated the follow-up workplan to revision 1.4. I-173, T6.2. |
| U197 | 2026-12-12 | Codex | Rebuilt standalone delivery 1.59.7. I-173, T6.2. |
| U196 | 2026-12-12 | Codex | Updated test_build.mjs revision 1.8 with counts and export checks. I-173, T6.2. |
| U195 | 2026-12-12 | Codex | Updated render.mjs revision 1.14 with the forecast note. I-173, T6.2. |
| U194 | 2026-12-12 | Codex | Indexed the I-172 revisions in U184–U194. I-172, T6.1. |
| U193 | 2026-12-12 | Codex | Recorded the baseline and verification runs as TL125–TL127. I-172, T6.1. |
| U192 | 2026-12-12 | Codex | Added the I-172 retest report revision 1.0. I-172, T6.1. |
| U191 | 2026-12-12 | Codex | Updated project knowledge history to 1.69.0. I-172, T6.1. |
| U190 | 2026-12-12 | Codex | Updated issue log revision 2.52 with the I-172 closure and I-166 baseline comparison. I-172, T6.1. |
| U189 | 2026-12-12 | Codex | Updated the parent audit workplan to revision 1.28 with the follow-up status. I-172, T6.1. |
| U188 | 2026-12-12 | Codex | Updated the developer workplan to revision 1.92 with the calendar rule. I-172, T6.1. |
| U187 | 2026-12-12 | Codex | Updated the follow-up workplan to revision 1.2 with T6.1 evidence. I-172, T6.1. |
| U186 | 2026-12-12 | Codex | Rebuilt the standalone as delivery 1.59.6. I-172, T6.1. |
| U185 | 2026-12-12 | Codex | Updated the built-artifact suite to revision 1.7 with eight cutoff checks. I-172, T6.1. |
| U184 | 2026-12-12 | Codex | Updated render.mjs to revision 1.13 to clamp the PO cutoff. I-172, T6.1. |
| U183 | 2026-12-12 | Codex | Indexed the six revised or new planning records in U178–U183. I-172, T6.1. |
| U182 | 2026-12-12 | Codex | Recorded discovery checks and register validation in TL121–TL124. I-171–I-176, T6.1–T6.14. |
| U181 | 2026-12-12 | Codex | Updated knowledge history to 1.68.0 and added I-172–I-176. T6.1, T6.2, T6.3, T6.12, T6.13. |
| U180 | 2026-12-12 | Codex | Updated issue log rev 2.51. Recorded I-172–I-176 and updated I-166, I-170 and I-171. T6.1–T6.14. |
| U179 | 2026-12-12 | Codex | Created the [release and EPC workplan](../workplan/PPP-Release-and-EPC-Assurance-Workplan.md) rev 1.0 with 14 planned tasks, acceptance evidence and dependencies. I-172, T6.1–T6.14. |
| U178 | 2026-12-12 | Codex | Updated parent audit workplan to rev 1.27. Linked follow-up phases, tasks and priorities after Batch 5. I-172, T6.1–T6.14. |
| U177 | 2026-12-11 | Codex | Recorded Batch 5 document and folder checks in TL120. I-167–I-169, B5.1–B5.3. |
| U176 | 2026-12-11 | Codex | Added the [Batch 5 report](../workplan/reports/PPP-Audit-2026-12-10/14-batch-5-records-and-folders.md) with source limits and the retention verification. I-167–I-169, B5.1–B5.3. |
| U175 | 2026-12-11 | Codex | Added docs/.gitkeep. I-169, B5.3. |
| U174 | 2026-12-11 | Codex | Added engine/.gitkeep. I-169, B5.3. |
| U173 | 2026-12-11 | Codex | Added ui/.gitkeep. I-169, B5.3. |
| U172 | 2026-12-11 | Codex | Added output/.gitkeep. I-169, B5.3. |
| U171 | 2026-12-11 | Codex | Added data/.gitkeep. I-169, B5.3. |
| U170 | 2026-12-11 | Codex | Recorded the approved [folder and evidence retention decision](../docs/folder-and-evidence-retention.md). I-169, B5.3. |
| U169 | 2026-12-11 | Codex | Repaired seven date fields, recovered 63 references, updated the open queue, and closed I-167–I-169 in issue log rev 2.50. B5.1–B5.3. |
| U168 | 2026-12-11 | Codex | Aligned PPP knowledge rev 1.67.0 with current delivery and issue status. I-167–I-169, B5.1–B5.3. |
| U167 | 2026-12-11 | Codex | Updated developer workplan rev 1.91 with current UI, P10 completion, and historical audit links. I-167, I-169, B5.1/B5.3. |
| U166 | 2026-12-11 | Codex | Recorded the approved scope and Batch 5 closeout in audit workplan revs 1.25 and 1.26. I-167–I-169, B5.1–B5.3. |
| U165 | 2026-12-11 | Codex | Recorded the PPP record verification in the test log. I-166–I-171, T4.1.1, TL119. |
| U164 | 2026-12-11 | Codex | Added the open issue links to Batch 4 retest report rev 1.1. I-166–I-171, T4.1.1. |
| U163 | 2026-12-11 | Codex | Updated the PPP knowledge record to rev 1.66.0. I-166–I-171, T4.1.1. |
| U162 | 2026-12-11 | Codex | Updated PPP developer workplan rev 1.90 with links to the open audit issues. I-166–I-171, T4.1.1. |
| U161 | 2026-12-11 | Codex | Updated audit workplan rev 1.24 with the open issue review and evidence links. I-166–I-171, T4.1.1. |
| U160 | 2026-12-11 | Codex | Added six open issues to canonical issue log rev 2.49 and updated the priority list. I-166–I-171, T4.1.1. |
| U159 | 2026-12-11 | Codex | Recorded approved Batch 4 work and results in audit workplan revs 1.22 and 1.23. I-156, I-164, I-165. B4.1–B4.3. |
| U158 | 2026-12-11 | Codex | Recorded delivery and shared versions in knowledge rev 1.65.0. I-156, I-164, I-165. B4.1–B4.3. |
| U157 | 2026-12-11 | Codex | Updated the developer workplan to rev 1.89. I-156, I-164, I-165. B4.1–B4.3. |
| U156 | 2026-12-11 | Codex | Recorded Batch 4 issue results and approval in issue log rev 2.48. I-156, I-164, I-165. B4.1–B4.3. |
| U155 | 2026-12-11 | Codex | Added test records TL095–TL118. I-156, I-164, I-165. B4.1–B4.3. |
| U154 | 2026-12-11 | Codex | Added the [Batch 4 retest report](../workplan/reports/PPP-Audit-2026-12-10/13-batch-4-retest.md) and evidence. I-156, I-164, I-165. B4.1–B4.3. |
| U153 | 2026-12-11 | Codex | Recorded layout harness 1.79 and adapter revs in the layout log. I-156, I-164, I-165. B4.1–B4.3. |
| U152 | 2026-12-11 | Codex | Built-artifact test rev 1.6 checks Help, visible stripes, and notification workflows. I-156, I-164, I-165. B4.1–B4.3. |
| U151 | 2026-12-11 | Codex | Renderer rev 1.12 supplies the Welcome Help entry. I-156. B4.1. |
| U150 | 2026-12-11 | Codex | Rebuilt delivery 1.59.5 with common 1.6.1, visible stripe parity, white active chip text, and synchronized notification colors. I-156, I-164, I-165. B4.1–B4.3. |
| U149 | 2026-12-11 | Codex | Recorded Batch 3 in knowledge revision 1.64.0. I-162/I-163, B3.1/B3.2. |
| U148 | 2026-12-11 | Codex | Added TL091–TL094 for B3.1/B3.2, I-162/I-163. |
| U147 | 2026-12-11 | Codex | Recorded approval and closure of I-162 and I-163 in issue log rev 2.47. B3.1/B3.2. |
| U146 | 2026-12-11 | Codex | Aligned PPP dashboard workplan rev 1.88 with I-162/I-163, B3.1/B3.2. |
| U145 | 2026-12-11 | Codex | Recorded approval and closure in audit workplan revs 1.20 and 1.21. I-162/I-163, B3.1/B3.2. |
| U144 | 2026-12-11 | Codex | Recorded [Batch 3 retest](../workplan/reports/PPP-Audit-2026-12-10/12-batch-3-layout-retest.md) and evidence. I-162/I-163, B3.1/B3.2. |
| U143 | 2026-12-11 | Codex | Updated built-artifact tests to rev 1.5. I-162/I-163, B3.1/B3.2. |
| U142 | 2026-12-11 | Codex | Updated renderer rev 1.11 for Schedule label spacing, legend fit and font serialization. I-163, B3.2. |
| U141 | 2026-12-11 | Codex | Rebuilt delivery rev 1.59.4 with KPI and Schedule responsive changes. I-162/I-163, B3.1/B3.2. |
| U140 | 2026-12-11 | Codex | Recorded I-161 in knowledge revision 1.63.0. |
| U139 | 2026-12-11 | Codex | Added TL087–TL090 for the XLSX naming retest. |
| U138 | 2026-12-11 | Codex | Recorded I-161 approval and closure in issue log rev 2.46. |
| U137 | 2026-12-11 | Codex | Updated the PPP developer workplan to rev 1.87. |
| U136 | 2026-12-11 | Codex | Updated audit workplan rev 1.19 with H-08 closure. |
| U135 | 2026-12-11 | Codex | Added the [H-08 retest report](../workplan/reports/PPP-Audit-2026-12-10/11-h08-download-name-retest.md) and dated download evidence. |
| U134 | 2026-12-11 | Codex | Updated the layout Tier 3 XLSX check for I-161. See layout U054 and TL090. |
| U133 | 2026-12-11 | Codex | Rebuilt the standalone at delivery rev 1.59.3 with common 1.5.5. |
| U132 | 2026-12-11 | Codex | Updated `src/render.mjs` rev 1.10 with the shared dated name formatter. |
| U131 | 2026-12-11 | Codex | Updated `src/pipeline.mjs` rev 1.3 to preserve the Code sheet title separately from the display title. |
| U130 | 2026-12-11 | Codex | Added approved task B1.4 to audit workplan rev 1.18. |
| U129 | 2026-12-11 | Codex | Recorded I-160 evidence in PPP knowledge revision 1.62.0. |
| U128 | 2026-12-11 | Codex | Added TL083–TL086 for batch 2 verification. |
| U127 | 2026-12-11 | Codex | Closed I-160 in issue log revision 2.45. |
| U126 | 2026-12-11 | Codex | Updated audit workplan revision 1.17 with H-04 closure and evidence. |
| U125 | 2026-12-11 | Codex | Updated the PPP developer workplan to revision 1.86. |
| U124 | 2026-12-11 | Codex | Added the [batch 2 retest report](../workplan/reports/PPP-Audit-2026-12-10/10-batch-2-retest.md) and evidence. |
| U123 | 2026-12-11 | Codex | Rebuilt the standalone delivery at file revision 1.59.2 with common 1.5.5 for I-160. |
| U122 | 2026-12-11 | Codex | Updated `test/test_edges.mjs` to revision 1.1 for I-160. |
| U121 | 2026-12-11 | Codex | Added the revision 1.0 native Excel error and blank test fixture for I-160. |
| U120 | 2026-12-11 | Codex | Updated `src/xlsx-reader.mjs` to revision 1.1 to preserve recognized native error tokens for I-160. |
| U119 | 2026-12-11 | Codex | Added the approved H-04 task scope to the audit workplan at revision 1.16. |
| U118 | 2026-12-11 | Codex | Updated PPP knowledge revision 1.61.0 for I-157–I-159 and TL079–TL082. |
| U117 | 2026-12-11 | Codex | Added TL079–TL082 for batch 1 verification. |
| U116 | 2026-12-11 | Codex | Updated the issue log to rev 2.44 and recorded approval and closure for I-157–I-159. |
| U115 | 2026-12-11 | Codex | Updated the audit workplan to rev 1.15 with batch 1 results and the issue register status. |
| U114 | 2026-12-11 | Codex | Updated the developer workplan to rev 1.85 for B1.1–B1.3. |
| U113 | 2026-12-11 | Codex | Added the [batch 1 retest report](../workplan/reports/PPP-Audit-2026-12-10/09-batch-1-retest.md) and supporting evidence. |
| U112 | 2026-12-11 | Codex | Updated `test/test_build.mjs` rev 1.4 for I-157–I-159. |
| U111 | 2026-12-11 | Codex | Rebuilt `Procurement-Dashboard.html` delivery rev 1.59.1 with verified common 1.5.5 inputs for I-157–I-159. |
| U110 | 2026-12-11 | Codex | Updated `src/render.mjs` rev 1.9 for I-157–I-159, tasks B1.1–B1.3. |
| U109 | 2026-12-11 | Codex | Added the approved Batch 1 task scope to audit workplan rev 1.14. |
| U108 | 2026-12-11 | Codex | Updated the [PPP audit workplan to rev 1.13](../workplan/PPP-Project-Audit-Workplan.md#finding-to-issue-register). Added the 13 finding-to-issue links, fix batches, and outstanding evidence and Procurement follow-up. |
| U107 | 2026-12-11 | Codex | Added PPP knowledge revision 1.60.0 with the final audit verdict and references. |
| U106 | 2026-12-11 | Codex | Added TL078 for the Phase H final verification. |
| U105 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.12 with Phase H completion and the readiness verdict. |
| U104 | 2026-12-11 | Codex | Added the [Phase H final report](../workplan/reports/PPP-Audit-2026-12-10/08-final-audit-report.md) with 13 findings, five proposed fix batches, and the FAIL verdict. |
| U103 | 2026-12-11 | Codex | Added knowledge revision 1.59.0 with the Phase G audit result and cleanup proposal reference. |
| U102 | 2026-12-11 | Codex | Added TL077 for the Phase G document and folder verification. |
| U101 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.11 with the Phase G result. |
| U100 | 2026-12-11 | Codex | Added the [Phase G report](../workplan/reports/PPP-Audit-2026-12-10/07-records-and-folders.md), file inventory, and reference checks. |
| U099 | 2026-12-11 | Codex | Added PPP knowledge revision 1.58.0 with the Phase F reconciliation and findings. |
| U098 | 2026-12-11 | Codex | Added TL072–TL076 for the workbook, browser and export checks. |
| U097 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.10 with the Phase F result. |
| U096 | 2026-12-11 | Codex | Added the [Phase F report](../workplan/reports/PPP-Audit-2026-12-10/06-procurement-and-browser.md) and procurement and browser evidence. |
| U095 | 2026-12-11 | Codex | Added knowledge revision 1.57.0 with the Phase E assessment and open coverage. |
| U094 | 2026-12-11 | Codex | Added TL068–TL071 for the Phase E verification. |
| U093 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.9 with the Phase E result. |
| U092 | 2026-12-11 | Codex | Added the [Phase E matrix](../workplan/reports/PPP-Audit-2026-12-10/05-spec-matrix.md) and supplemental browser evidence. |
| U091 | 2026-12-11 | Codex | Added PPP knowledge revision 1.56.0 with Phase D results and I-156 evidence. |
| U090 | 2026-12-11 | Codex | Added TL056–TL067 for the PPP layout runs and browser probe. |
| U089 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.8 with the Phase D result. |
| U088 | 2026-12-11 | Codex | Added the [Phase D report](../workplan/reports/PPP-Audit-2026-12-10/04-harness-results.md), skip register, and run evidence. |
| U087 | 2026-12-11 | Codex | Added knowledge revision 1.55.0 with the Phase C result and remaining I-156 coverage. |
| U086 | 2026-12-11 | Codex | Added Phase C suite records TL047–TL055, including the Chromium retry. |
| U085 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.7 with the Phase C approval and result. |
| U084 | 2026-12-11 | Codex | Added the [Phase C suite report](../workplan/reports/PPP-Audit-2026-12-10/03-suite-results.md) and command evidence. |
| U083 | 2026-12-11 | Codex | Added PPP knowledge revision 1.54.0 with the B3 and B1b baseline corrections and current closure references. |
| U082 | 2026-12-11 | Codex | Updated the PPP audit workplan to rev 1.6. Recorded the Phase B baseline corrections and linked the current report and logs. |
| U081 | 2026-12-11 | Codex | Updated the Phase B report to rev 1.2. Recorded the B3 input sources and the B1b correction. Eleven files matched Phase A. The retained HTML matched H1/H2. |
| U080 | 2026-12-11 | Codex | Corrected TL045 in the PPP test log. B3 PPP inputs matched Phase A and its five shared inputs matched frozen Git commit 8d1a376. Updated the TL046 report reference. |
| U079 | 2026-12-11 | CodeBuddy (AI) | Phase B closure approved by the owner. Report rev 1.1 and workplan rev 1.5 record B1b, captured lint evidence, and the rollback reversal rule. B1b verified the retained HTML at H1 and H2, verified six copied PPP files and five copied shared `1.6.0` files against Phase A, then ran `node build.mjs` directly on those bytes from 10:40:47 to 10:40:47 SGT. Exit code 0. H4 equals H1 at `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea`. The IDE diagnostic tool `read_lints` was repeated and its zero-diagnostic output saved in `lint-evidence.txt`. The earlier zero result is labelled an operator observation. Knowledge revision 1.53.0 added. Instance version stays 1.0.0. Rollback must preserve these entries and append a superseding reversal. See TL046. |
| U078 | 2026-12-11 | CodeBuddy (AI) | Phase B complete. Created [Phase B report rev 1.0](../workplan/reports/PPP-Audit-2026-12-10/02-build-and-offline.md) and its evidence folder. Added `test_output/phase-b/` with the isolated builds and `offline-check.mjs`. Workplan rev 1.4 records B1, B2, and B3. Two `1.6.0` builds matched at `cd9dd3124c411d2ba8684630f9efa7d809f36febe88f5815812ca8de1a7ba8ea`. The HEAD `1.5.5` build matched the delivered hash `d768e4d72452d57e91a7de35fed96745cd3d2e64ac4a89953a4d687780a11831`. Offline `file://` load passed with six KPIs, status bar, 0 network requests, and 0 console errors. Original HTML hash unchanged. Knowledge revision entry added. Rollback: archive the report, evidence, and workspace, undo record edits, and log the reversal. See TL045. |
| U077 | 2026-12-10 | Codex | Updated [PPP Project Audit Workplan rev 1.3](../workplan/PPP-Project-Audit-Workplan.md) with the A1 and A2 results, TL044 acceptance evidence, and the baseline inputs for Phase B. |
| U076 | 2026-12-10 | Codex | Updated [PPP Project Audit Workplan rev 1.2](../workplan/PPP-Project-Audit-Workplan.md) to match AGENTS.md §15. Added the scope summary, architecture assessment, and required details for phases A–H. Preserved the Phase A result and approval status. |
| U075 | 2026-12-10 | Codex | Recorded the Phase A file revisions in `log/update_log.md`. See A1–A2 and TL044. |
| U074 | 2026-12-10 | Codex | Added TL044 to `log/test_log.md` for the Phase A baseline checks. |
| U073 | 2026-12-10 | Codex | Updated [PPP Project Audit Workplan rev 1.1](../workplan/PPP-Project-Audit-Workplan.md) with the owner approval and Phase A result. See A1–A2 and TL044. |
| U072 | 2026-12-10 | Codex | Created [Phase A baseline rev 1.0](../workplan/reports/PPP-Audit-2026-12-10/01-baseline.md) with working-tree evidence, tool versions, and 45 file hashes. See A1–A2 and TL044. |
| U071 | 2026-12-10 | Codex | Created [PPP Project Audit Workplan rev 1.0](../workplan/PPP-Project-Audit-Workplan.md) for owner review. Phases A–H cover the dashboard, its evidence, and proposed document and folder cleanup. Audit execution awaits approval. |
| U001 | 2026-10-30 | CodeBuddy (AI) | `Procurement-Dashboard.html` Rev 1.28 — registered the new `PO Number` contract field (`poNo:'PO Number'`) in `CODE_SHEET_KEYS`, and added a top-of-file revision comment. The field is Text type and maps to PPP column M. No view, export, KPI or validation rule uses it yet (I-81). |
| U002 | 2026-10-30 | CodeBuddy (AI) | `test/test_pipeline.mjs` Rev 1.28 — added one assertion that `PO Number` maps to column M (`f2c.poNo === 12`) and that every parsed package carries a `poNo` property. Result: 64 passed, 4 failed (I-80). |
| U003 | 2026-10-30 | CodeBuddy (AI) | `PPP-Dashboard-Workplan.md` Rev 1.28 — version 1.22 to 1.28; new §2 history row; §4.1.1 Group 1 table regenerated from the workbook (rows 2-41, `Dashboard Title` added, `PO Number` at row 22, later rows renumbered); I-80 and I-81 added to §7; status line and §0 note updated. |
| U004 | 2026-10-30 | CodeBuddy (AI) | `knowledge.json` 1.0.0 — created. Records the single-file architecture, the workbook-driven contract, three workflows, the validation rules and five open or deferred issues. |
| U005 | 2026-10-30 | CodeBuddy (AI) | `log/update_log.md`, `log/test_log.md`, `log/issue_log.md` — created. First entries written from the Rev 1.28 change and its test run. |
| U006 | 2026-10-30 | CodeBuddy (AI) | `TWRP C3B2 - Procurement Package Plan.xlsx` — synced the updated master into the repository. The owner set `PPP!AD22` (ROS Plan Date) to `2027-01-15` and `PPP!AA22` (FAT Plan Date) to `2026-12-16` on `MR-M-0021`. These 2 cells are the only difference from the previous copy. Closes I-80. |
| U007 | 2026-10-30 | CodeBuddy (AI) | `PPP-Dashboard-Workplan.md` Rev 1.29 — version 1.28 to 1.29; new §2 history row; status line updated to 68 passed, 0 failed; §7 I-80 marked RESOLVED and removed from the parked backlog. |
| U008 | 2026-10-30 | CodeBuddy (AI) | `knowledge.json` 1.0.0 to 1.1.0 — project version 1.29; I-80 status RESOLVED with the corrected cell values and test result; `total_issues_resolved` set to 1; new revision_history entry. |
| U009 | 2026-10-30 | CodeBuddy (AI) | `log/test_log.md` and `log/issue_log.md` — TL002 records the green run; I-80 closed with `Updates: U006 — Tests: TL002` and the workplan version change. |
| U010 | 2026-10-30 | CodeBuddy (AI) | `PPP-Dashboard-Workplan.md` Rev 1.30 — §6 heading and table now cover V-01 to V-26; V-26 row added (warning, `PO / Procurement`, data) with the rollout order and the expected 19 first-run warnings; §2, §0 and status line updated; §7 I-81 moved to APPROVED with the decision on all four questions. No code change. |
| U011 | 2026-10-30 | CodeBuddy (AI) | `knowledge.json` 1.1.0 to 1.2.0 — project version 1.30; I-81 status APPROVED with the V-26 decision; `total_issues_deferred` 4 to 3; new revision_history entry. |
| U012 | 2026-10-30 | CodeBuddy (AI) | `log/issue_log.md` Rev 1.2 — I-81 moved from DEFERRED to APPROVED with tasks, approval evidence and the 19-warning expectation; status summary and priority sequence updated. |
| U013 | 2026-10-30 | CodeBuddy (AI) | `Procurement-Dashboard.html` Rev 1.31 — added V-26 to `validate()`: a valid PO Actual date with a blank PO Number raises one warning. Header comment updated. No table, CSV or KPI change. |
| U014 | 2026-10-30 | CodeBuddy (AI) | `test/test_pipeline.mjs` — added 3 V-26 assertions: the count matches the issued-and-blank set exactly, the severity is warning only, and no issue fires when a PO Number is present. Uses a cross-realm safe date check. |
| U015 | 2026-10-30 | CodeBuddy (AI) | `PPP-Dashboard-Workplan.md` Rev 1.31 — §6 V-26 note changed from approved to implemented with the rollout record; new §2 history row; status line now 71/71 with 19 warnings; §7 I-81 ALIGNED. Also corrected the stale §4.1.1 PO Number note ("not yet validated") to name V-26 and record I-81 as closed. |
| U016 | 2026-10-30 | CodeBuddy (AI) | `knowledge.json` 1.2.0 to 1.3.0 — project version 1.31; I-81 ALIGNED; `total_issues_resolved` 1 to 2; new revision_history entry. |
| U017 | 2026-10-30 | CodeBuddy (AI) | `log/test_log.md` TL003 and `log/issue_log.md` Rev 1.3 — record the 71/71 run and close I-81 as ALIGNED with `Updates: U013 — Tests: TL003`. |
| U018 | 2026-10-30 | opencode (AI) | `PPP-Dashboard-Workplan.md` Rev 1.32 — new §2 row, status line, §0 revision pointer, §8.3 conformance row and new §8.6 shell sample study (artefacts, measurements, harness results, findings, PPP impact, decisions D1–D7). No PPP code change. `knowledge.json` 1.3.0 to 1.4.0 — project version 1.32 and a new revision_history entry. The shell review sample lives in `harness-layout/samples/` (Rev 1.1). |
| U019 | 2026-10-30 | opencode (AI) | `PPP-Dashboard-Workplan.md` Rev 1.33 — new §2 row, status line and §0 pointer; new **§8.7** pipeline status: clause-by-clause check against spec §3.8 (module structure NOT MET, S4/S5 split missing, §3.8.4 formula-error normalization NOT MET, import-based test PARTIAL, harness Tier 3 unavailable), the scope to comply and the 71/71 baseline. No PPP dashboard code changed. `knowledge.json` 1.4.0 to 1.5.0 — project version 1.33, I-76 details extended, new revision_history entry. |
| U020 | 2026-10-30 | opencode (AI) | `PPP-Dashboard-Workplan.md` Rev 1.34 — new §2 row, status line and §0 pointer; new **§8.8** pipeline build plan for review: target `src/` structure, current-function-to-module/stage map, five phases with tasks T8.8.1–T8.8.16, acceptance criteria, risks and decisions D8–D11. I-76 moves to APPROVED only after this plan is approved. No PPP dashboard code changed. `knowledge.json` 1.5.0 to 1.6.0 — project version 1.34, I-76 details point at §8.8, new revision_history entry. |
| U021 | 2026-10-30 | opencode (AI) | `PPP-Dashboard-Workplan.md` Rev 1.35 — §8.8 gained a **Reasoning** subsection for D8–D11: the exact clause conflict, each option's consequence and the basis for the recommendation. No code change. `knowledge.json` 1.6.0 to 1.7.0 — project version 1.35 and a new revision_history entry. |
| U022 | 2026-10-30 | opencode (AI) | `PPP-Dashboard-Workplan.md` Rev 1.36 — §8.8 records the **owner decisions D8–D11**: standalone page (no server, no external reference), complete four-layer test, duplicate aggregation removed (single S4), error tokens as absent data with `W-FORMULA`. T8.8.6, T8.8.10–T8.8.15 and the acceptance criteria updated; a UI-design constraint note added (no visual change; shell adoption separate); I-76 moved to **APPROVED** in §7. No PPP dashboard code changed. `knowledge.json` 1.7.0 to 1.8.0 — project version 1.36, I-76 status APPROVED, deferred count 3 to 2, new revision_history entry. |
| U023 | 2026-10-30 | opencode (AI) | `PPP-Dashboard-Workplan.md` Rev 1.37 — D9 and UI scope confirmed: test layer 5 (T8.8.15) covers Panels 1–7, every filter and the CSV export; harness moved to T8.8.16. §8.6 records D1–D7 as **spec-decided**; §8.8 gains **P6 UI conformance** (T8.8.18–T8.8.21) with the root `Dashboard-UI-Design-Spec.md` authoritative; acceptance criteria and I-76 task range updated to T8.8.1–T8.8.21. Also repaired the §7 table: the **I-54** row had lost its ID and title cells and its text ran inside the I-76 row; it is split back into its own six-column row, with content unchanged. No PPP dashboard code changed. `knowledge.json` 1.8.0 to 1.9.0 — project version 1.37, I-76 details updated, new revision_history entry. |
| U024 | 2026-10-30 | opencode (AI) | **P1 complete (I-76).** Added `src/xlsx-reader.mjs`, `src/pipeline.mjs`, `src/render.mjs` and `build.mjs`; the inline script in `Procurement-Dashboard.html` is now generated. All DOM wiring moved into `boot()`, so the modules import in Node. `build.mjs` strips imports/exports, checks backtick parity and parses the bundle with `vm.Script` before writing. Verified 71/71, page loads from `file://` with no error, KPIs and 19 V-26 warnings unchanged, build idempotent. Docs: workplan Rev 1.38 (§8.7 §3.8.0 MET, §8.8 P1 progress), new `workplan/reports/P1_pipeline_extraction_report.md`, test log TL004, knowledge 1.10.0. Tasks: T8.8.1–T8.8.5. |
| U025 | 2026-10-30 | opencode (AI) | `build.mjs` Rev 1.1 (I-76, T8.8.4) — the written `Procurement-Dashboard.html` is now normalised to CRLF, so the shell and the generated block use one line ending. `Procurement-Dashboard.html` regenerated (168,668 bytes, 1888 bundle lines); two runs gave the same SHA-256. Test log TL005. |
| U026 | 2026-10-30 | opencode (AI) | **P2 complete (I-76, T8.8.6–T8.8.8).** `src/render.mjs` now has `deriveView(model, STATE)` as the only aggregation step; every renderer paints the returned view; the per-panel counts are deleted. `STATE` gained `view` and `poWin` and absorbed the last module-level values; `STAGES`, `todayMidnight`, `stageDue`, `stageIsOverdue` moved to `src/pipeline.mjs` (they were implicit globals). S3 failure keeps `#dash` visible; S4 and S5 have their own boundaries. The type filter uses one delegated listener because the panel is repainted on every render. Verified 71/71, unchanged KPIs and panel values, all interactions in Chromium, 0 console errors. Docs: workplan Rev 1.39 (§8.7 rows, §8.8 progress), new `workplan/reports/P2_derive_report.md`, test log TL006, knowledge 1.11.0. |
| U027 | 2026-10-30 | opencode (AI) | **P3 complete (I-76, T8.8.9–T8.8.11).** `src/pipeline.mjs` gained `EXCEL_ERROR_TOKENS`, `isExcelError()`, `isAbsent()`; S2 writes `undefined` for blank or token cells and counts tokens per field; `validate()` returns `warnings` and emits one fatal `W-FORMULA` per column. `src/render.mjs` skips absent values in tallies, excludes blanks from the Started percentage, and routes `W-FORMULA` to `#errBanner`. Visible change: Started 68% to 69%, empty Criticality bar removed. Docs: workplan Rev 1.40 (§8.7 §3.8.4 MET, §8.8 P3 progress), new `workplan/reports/P3_normalization_report.md`, test log TL007, knowledge 1.12.0. |
| U028 | 2026-10-30 | opencode (AI) | **P4 complete (I-76, T8.8.12–T8.8.16) and I-82 fixed.** New `test/test_units.mjs`, `test/test_edges.mjs`, `test/test_build.mjs`, `test/test_panels.mjs`; `test/test_pipeline.mjs` rewritten to import `src/` (71 assertions unchanged). `src/pipeline.mjs` and `src/render.mjs` export what the tests need; `lookCsvRows`, `validationCsvRows` and `rowsToCsv` are pure helpers; the KPI row guards division by zero (I-82). `harness-layout/harness.mjs` gained an optional `groundTruth` adapter; `checks/ppp.mjs` sets the four module paths, supplies the adapter and a filter round-trip. Verified: 212 assertions, 0 failed; Tier 3 3/0. Docs: workplan Rev 1.41, new `workplan/reports/P4_test_suite_report.md`, test log TL008, issue log I-82, knowledge 1.13.0. |
| U029 | 2026-10-30 | opencode (AI) | **P5 complete (T8.8.17).** `PPP-Dashboard-Workplan.md` Rev 1.42: §8.7 heading and verdict now read **CONFORMING to §3.8** with the evidence; acceptance criteria 1–4 ticked; criterion 5 stays open for harness Tiers 1–2 (P6); progress table P5 complete, P6 planned; history row. `knowledge.json` 1.14.0 records the verdict. New `workplan/reports/P5_closeout_report.md`. Logs: TL009 (final verification) and this entry. No code changed. |
| U030 | 2026-10-30 | opencode (AI) | **P6 opened (I-83).** Workplan Rev 1.43 records the owner decisions **D12** (Search filters the package set), **D13** (Export offers Validation CSV and look-ahead CSV) and **D14** (layout toggle cycles KPI density 6/3/2). P6 is split into P6.1 shell, P6.2 panels, P6.3 tokens/components and P6.4 conformance. `knowledge.json` 1.15.0 adds I-83. No code changed yet. |
| U031 | 2026-10-30 | opencode (AI) | **P6.1 complete (I-83).** `Procurement-Dashboard.html` now has the spec shell: three-row title bar, one-row menu bar, 160 px nav sidebar, content filter-area + body, warning area inside content, status bar. `src/render.mjs` adds the shell wiring, the Search S4 filter (D12), Export menu (D13), KPI-density toggle (D14), Settings theme picker and welcome-card load errors. Verified 212/212; Tier 1 8/1, Tier 2 23/0, Tier 3 3/0; screenshots at 1440 and 1280. Docs: workplan Rev 1.44, new `workplan/reports/P6_1_shell_report.md`, test log TL010, knowledge 1.16.0. |
| U032 | 2026-11-01 | opencode (AI) | **P6.2 complete (I-83, T8.8.19).** `Procurement-Dashboard.html`: all seven panels are direct children of `#dashBody` with a `.panel-head` (Help `?`, Collapse `-`) and a DOM-order number; charts sit in a `.c-card` with their controls above the plot; benchmark markup replaced by `#benchTable`. `src/render.mjs`: `setupPanels()` (numbering, collapse with `ppp-pc-<id>` persistence), `splitTable()` (fixed header + 340 px scroller) for look-ahead, overdue, validation and benchmark, `renderRuleRef()` as a de-duplicated Rules table with a count, `renderValidation()` rewritten (count strip, Rules card, issue card, `#vCols` 6/4/6, `#vsub` row count), `renderOverdueList()`/`toggleOvlDetail()` on `drill-btn` with `aria-expanded`/`aria-controls` and `.sub`/`.sub-inner`, `renderBenchmark()` from `BENCH_ROWS`, new exported `overdueCsvRows()` and `benchCsvRows()`. Table CSS: `table-layout: fixed`, 40 px rows, ellipsis. Verified: **225 assertions, 0 failed**; Chromium 1440 light/dark, 0 console errors; Tier 1 **8/1**, Tier 2 **23/0**, Tier 3 **3/0**, Tier 4 improved 23 to 9 fails. Docs: workplan Rev 1.45, new `workplan/reports/P6_2_panels_report.md`, test log TL011, knowledge 1.17.0. |
| U033 | 2026-11-01 | opencode (AI) | **P6.3 complete (I-83, T8.8.20).** `src/render.mjs`: KPI cards carry a status class (`ok`/`amb`/`warn`), no sub-line; `renderKPIs()` writes two lines and no inline colour. `Procurement-Dashboard.html`: `.kpis` `repeat(auto-fit,minmax(210px,1fr))`, `.kpi` 72 px box-sizing with a 3 px strip, `.v` 22/700, `.l` 10/400 uppercase with no line-height, `.muted`/`.err` strips, `h2` 600; colour literals replaced by `--on-navy`, `--on-navy-soft`, `--navy-dark`, `--text2`, `--row-stripe`, `--err`; `--font-ui` holds the shared stack; `.icon-btn` `min-height:26px`; `.csv-btn` retired — all four CSV buttons are `.btn-secondary` with `data-act="csv"`. Verified: **232 assertions, 0 failed**; KPI 72 px, 2 children, 0 sub-lines, 26x26 icon buttons, 1000 px viewport 3 columns with no overflow, 0 console errors; Tier 1 8/1, Tier 2 23/0, Tier 3 3/0, Tier 4 70/9 (unchanged). Docs: workplan Rev 1.46, new `workplan/reports/P6_3_kpi_report.md`, test log TL012, knowledge 1.18.0. |
| U034 | 2026-11-01 | opencode (AI) | **P6.4 complete (I-83, T8.8.21); P6 closed.** Added the `sky`, `ocean` and `presentation` token blocks; the dark block now remaps `--surface`, `--border`, `--text` and `--row-stripe`; twelve `color:var(--navy)` component rules became `var(--ink)`. `src/render.mjs`: `THEMES` (5), `applyTheme()` validates any theme, five Settings options, boot restore. Workplan §8.9 records the generic checks and posture, the 17 §8.2 assertions and deviations D15–D18; P7 is planned for them. Verified: **236 assertions, 0 failed**; five themes measured with 13.4–18.6:1 KPI contrast; persistence; 0 console errors; Tier 1 8/1, Tier 2 23/0, Tier 3 3/0, Tier 4 70/9. Docs: workplan Rev 1.47, new `workplan/reports/P6_4_conformance_report.md`, test log TL013, knowledge 1.19.0; I-83 ALIGNED. |
| U035 | 2026-11-01 | opencode (AI) | **P7 complete (T8.8.22, T8.8.24); D15-D18 closed.** `src/render.mjs`: `splitTable()` emits `.ds-split.splitcard` > `.vheadwrap` + fragment + `.tableScroll`, with `col.ds-gut` and `th.ds-gut`; new `syncSplitTable()`/`syncAllSplits()` (width pin = body + scrollbar, body column widths copied, gutter remainder, `--ds-sbw` via ResizeObserver, scrollLeft mirror), called from `render()`. CSS: one rounded container, clipped header port, 1 px `::after` column rule, relative header cells; drill header centred. `harness.mjs`: inline classic script accepted, sticky scoped to `.tableScroll`, split body exempt from header height, gutter-aware width check. `checks/ppp.mjs`: splitHeader/headerFragmentSelector/inlineClassicScript/minGridTables 0. Verified: **236 assertions, 0 failed**; **Tier 1 9/0, Tier 2 23/0, Tier 3 3/0, Tier 4 85/0** (1 advisory); split pairs 0 px gap/alignment delta, no overflow. Docs: workplan Rev 1.48, `workplan/reports/P7_split_header_report.md`, test log TL014, knowledge 1.20.0. |
| U036 | 2026-11-01 | opencode (AI) | **UI conformance review logged (I-84 to I-92); no code change.** `log/issue_log.md` revision 1.9: nine OPEN issues recorded with evidence, checklists and no tasks yet — chart detail window (I-84), validation 80-row cap (I-85), severity icons (I-86), KPI hover detail (I-87), page and menu structure (I-88), expander size (I-89), column control (I-90), frozen validation columns (I-91) and two normative names (I-92). Status summary is 9 OPEN, 1 RESOLVED, 3 ALIGNED, 13 total; priority sequence orders them and states that I-77 (contrast, workplan §7) joins the set without a duplicate record. `knowledge.json` 1.20.0 to 1.21.0 adds the nine known issues and a revision entry. No workplan, code, test or harness change. |
| U037 | 2026-11-01 | opencode (AI) | **Workplan restructured (I-83 follow-up); issues migrated to the canonical log.** Current workplan archived verbatim to `archive/PPP-Dashboard-Workplan_v1.48_2026-11-01.md`. `PPP-Dashboard-Workplan.md` Rev 1.49: Document ID PPP-WP-001; contents corrected to the sections that exist; scope summary, file reference and decision register added; dashboard design corrected to the shipped UI (KPI cards, chart inventory incl. Item Category, Lead Time, Supplier/Buyer/PE, Stage Overdue, Schedule Health; one combined PO chart; split-header look-ahead; overdue and validation panels; preferences; status bar); retired cards labelled; duplicate 4.2 heading removed; dead section references converted to "archived workplan §N"; pre-1.49 status narrative and dead contents entries preserved in Appendices A and B. Issues I-01–I-81 migrated verbatim to `log/issue_log.md` (revision 2.0, migrated-history appendix; I-80/I-81 remain canonical), and workplan §7 is now a pointer. General-rule subsections §8.2 and §8.6 removed from the workplan (normative text in the spec; verbatim in the archive). Verification: every old section/subsection accounted for (kept verbatim, corrected in place, moved to the log, or listed in Appendix C); no duplicate headings; no bare references to removed sections outside the labelled retired record. `knowledge.json` 1.21.0 to 1.22.0. No code, test, harness or rendered page changed. |
| U038 | 2026-11-01 | opencode (AI) | **P8 planned (workplan §8.9); no code change.** New phase for I-84–I-92 and I-77: tasks T8.8.25–T8.8.33 (chart detail window and its accessibility, KPI detail, page routing and smaller menu, full validation list, severity icons, component polish, contrast, conditional frozen columns), each with issues, size, dependency and deliverable; milestones M1–M5, risks, acceptance criteria and references. Progress table gains the P8 row; scope summary statuses point at §8.9; decision register gains D22–D26 as pending. `log/issue_log.md` revision 2.1 links I-84–I-92 to their tasks (status stays OPEN; no approval recorded). `knowledge.json` 1.22.0 to 1.23.0; project version 1.50. |
| U040 | 2026-11-01 | opencode (AI) | **P8 complete (T8.8.25–T8.8.32).** `src/render.mjs`: one `.chart-tip` window and delegated binder (pointer, keyboard focus, touch, edge flip); payloads on bar, pie and PO marks; KPI cards focusable with name/value/denominator/share/definition below the card; four-page routing with persistence and per-page panels; validation renders all issues with flat 14x14 severity icons; expander 26 px; column control `.cc-btn`; native SVG titles retired. `Procurement-Dashboard.html`: page CSS, tip CSS, opaque active menu item, severity/tip styles, four menu items, panel page tags. `checks/ppp.mjs`: split-header selectors on `.vheadtab`, `layoutPages`, control contrast hard. Verified **263 assertions, 0 failed**; Tier 1 9/0, Tier 2 23/0, Tier 3 3/0, Tier 4 79/0 with 0 advisories; 0 console errors; seven screenshots. Docs: workplan Rev 1.51 (§8.9 complete, D22–D26 confirmed, conformance updated), new `workplan/reports/P8_ui_followup_report.md`, test log TL015, knowledge 1.24.0. |
| U041 | 2026-11-01 | opencode (AI) | **P8.1 complete (T8.8.34, T8.8.35); I-93 and I-94 fixed.** `src/render.mjs`: chart hosts now carry `data-tip-first` only; the PO plot gained one full-height band per month with a snap position; bar rows gained a full-row band; a `.chart-snap` line is drawn per hovering chart and moved by the binder, hidden on leave, blur and scroll. `Procurement-Dashboard.html`: `--text3` token and the snap line style. Verified **269 assertions, 0 failed**; Chromium confirms the window changes across three months and the line moves; 0 console errors. Docs: workplan Rev 1.52 (§8.10), `workplan/reports/P8_1_hover_fix_report.md`, test log TL016, knowledge 1.25.0; I-93/I-94 aligned. |
| U042 | 2026-11-01 | opencode (AI) | **P8.2 complete (T8.8.36); I-95 fixed.** `Procurement-Dashboard.html`: the notice element moved out of `#dashBody` into the content column as its first block (below the menu bar, above the filter strip); fixed/sticky rules and welcome offsets removed. `Dashboard-UI-Design-Spec.md` revision 1.51: §3.5 Placement normative and §8.2 assertion 18 added. Verified **272 assertions, 0 failed** (3 new browser assertions: outside the scroller, directly below the menu bar, stable while panels scroll); Tier 2 23/0 including the warning-area width check; Tier 4 79/0. Docs: workplan Rev 1.53 (§8.11), `workplan/reports/P8_2_warning_sticky_report.md`, test log TL017, knowledge 1.26.0. |
| U043 | 2026-11-01 | opencode (AI) | **P8.3 complete (T8.8.37); I-96 fixed.** `Procurement-Dashboard.html`: the content column is a single-column grid with a 14 px gap (hidden pages add none); panel margins stay 0; card gaps confirmed at 16 px (charts) and 12 px (validation). `Dashboard-UI-Design-Spec.md` revision 1.52: §4 separation rule and §8.2 assertion 19. Verified **275 assertions, 0 failed** (three new gap assertions); measured 14 px on Overview, PO Schedule and Data Quality; Tier 2 23/0, Tier 4 79/0. Docs: workplan Rev 1.54 (§8.12), `workplan/reports/P8_3_panel_gaps_report.md`, test log TL018, knowledge 1.27.0. |
| U044 | 2026-11-01 | opencode (AI) | **Spec §4.7 dedicated panel-spacing section (no code change).** `Dashboard-UI-Design-Spec.md` revision 1.53 promotes the panel gap out of the §4 bullet list into its own normative section: 14 px between top-level panels on both axes, container `gap` or the panel margin but never both, never 0, hidden panels add nothing, print keeps it, card spacing inside a panel stays separate (16 px charts, 12 px validation); §8.2 assertion 19 cites §4.7. P8.3 already meets it (14 px measured). `PPP-Dashboard-Workplan.md` Rev 1.55 points §8.12 at §4.7; `P8_3_panel_gaps_report.md` revision 1.1 notes it. Spec verification: section present, pointer bullet present, assertion 19 cites §4.7, spec revision row 1.53. |
| U045 | 2026-11-01 | opencode (AI) | **P8.4 complete (T8.8.38, T8.8.39); I-97 and I-98 fixed.** `Procurement-Dashboard.html`: panels `min-width:0`; validation columns percentage-based; control-row message truncates; below 820 px the sidebar collapses instead of `display:none`. `src/render.mjs`: the PO chart takes its host width and a ResizeObserver redraws it; the sidebar starts collapsed on narrow viewports. `Dashboard-UI-Design-Spec.md` revision 1.54: §3.4.1 screen-change/resize clause, fixed inner content re-fit, controls and navigation reachable; the truncated re-sync sentence completed. Verified **280 assertions, 0 failed**; 24 page x width combinations with zero overflow; 800 px toggle opens 160 px with zero overflow; Tier 2 23/0, Tier 4 78/0. Docs: workplan Rev 1.56 (§8.13), `workplan/reports/P8_4_responsive_report.md`, test log TL019, knowledge 1.29.0. |
| U046 | 2026-11-01 | opencode (AI) | **P8.5 complete (T8.8.40, T8.8.41); I-99 fixed.** `Procurement-Dashboard.html`: filter trigger is text + count badge (no icons, 12 px/600, transparent border, `is-filtered`); panel is a flex column with master, note, divider, scrollable list and footer (count + Reset); search panel has an affixed `.search-btn` (36 px, accent, right radius) in one row. `src/render.mjs`: panel markup rebuilt in the normative order, Reset handler, badge/label/footer sync, search submit and Enter apply, help copy follows the label. Verified **286 assertions, 0 failed** (six new control assertions); Tier 2 23/0, Tier 3 3/0 (filter round-trip), Tier 4 78/0; screenshots `p8_5_filter_panel.png` and `p8_5_filter_search.png`. Docs: workplan Rev 1.57 (§8.14), `workplan/reports/P8_5_filter_search_report.md`, test log TL020, knowledge 1.30.0. |
| U047 | 2026-11-01 | opencode (AI) | **P8.6 complete (T8.8.42); I-100 fixed.** `Procurement-Dashboard.html`: the search row gains an attached `.inter-sel.is-attached` picker (All columns, Title, Package no., Discipline, Item category, Status); CSS keeps one row and no double border. `src/render.mjs`: `STATE.searchField`, a field map in `deriveView`, column-aware chip, persistence under `ppp-search-field`, change re-renders without clearing the query, guarded for the VM stub. `Dashboard-UI-Design-Spec.md` revision 1.55: search panel composition rule and assertion 20. Verified **292 assertions, 0 failed**; measured 25/23/2/0 across All/Discipline/Title/Status; one row (tops 133/133/133); persistence; 0 console errors; Tiers 2-4 pass. Docs: workplan Rev 1.58 (§8.15), `workplan/reports/P8_6_search_column_report.md`, test log TL021, knowledge 1.31.0. |
| U048 | 2026-11-26 | AWS Quick (AI) | `log/issue_log.md` Rev 2.11 — logged I-103 (`OPEN`): welcome page vs UI spec rev 1.107 §3.7; status summary OPEN 1 → 2, total 23 → 24; priority item 4 added. `PPP-Dashboard-Workplan.md` Rev 1.60 — phase P9 (§8.16), decision D27, revision row. Docs only; no code changed. |
| U049 | 2026-11-26 | AWS Quick (AI) | `PPP-Dashboard-Workplan.md` Rev 1.61 — §8.16 P9 gains P9-07–P9-10 and the W2 harness baseline; the shared plan moved to `common/workplan/Welcome-Page-Workplan.md`. `log/issue_log.md` Rev 2.12 — I-103 pointer and task range updated; status unchanged (`OPEN`). Docs only. |
| U050 | 2026-12-01 | AWS Quick (AI) | **I-104 fixed.** `Procurement-Dashboard.html`: all 6 `[data-theme]` blocks (`light`, `dark`, `sky`, `ocean`, `presentation`, new `contrast`) rewritten to `common/tokens`-aligned, AA-verified values; added `--chrome-bg/-fg/-border`, `--btn-bg`/`--on-fill`, `--thead-bg/-fg`, full `--nav-*` set as independent token pairs; retired `--on-navy`/`--on-navy-soft` (0 defs/refs remain); fixed 20 component-rule sites (title bar/status bar → chrome tokens, accent buttons → on-fill, table header → thead tokens, sidebar → nav tokens, `.sys-banner-item.fatal`/`.warn` → correct status-pair tokens); dropped 5 dead tokens. In-file revision header bumped 1.31→1.59 (was stale against `knowledge.json`'s 1.58). `log/issue_log.md` Rev 2.13 — logged I-104 (`RESOLVED`); status summary RESOLVED 2→3, total 24→25. Verified: 78/78 critical text/background pairs pass AA across all 6 themes (self-computed); 0 stray `on-navy` references; balanced braces; byte-match re-read after write. NOT yet run: harness, PPP Node test suite. Backup saved to `PPP/.backup/`. |
| U051 | 2026-12-01 | CodeBuddy (AI) | `src/render.mjs` 1.7 — I-105 removed the stray `async` token above the I-103 `pending` state. No behavioural logic changed; the module imports in Node and executes in the browser again. |
| U052 | 2026-12-01 | CodeBuddy (AI) | `build.mjs` 1.3 — I-106 made PPP strict-standalone: rewrite `common/` to `shared/` in the written HTML, fail if `common/` remains, accept the legacy and rewritten welcome-CSS markers when stripping old blocks, and trim trailing blank lines before the meta and CSS so repeated builds are byte-idempotent. Rebuilt `Procurement-Dashboard.html`. |
| U053 | 2026-12-02 | CodeBuddy (AI) | Approved welcome fix set for I-103 and I-107 to I-112. `ui_help.json` gains description, three real checks and `Rev 1.59`; `build.mjs` 1.4 injects `asset/logo.jpg`; all six theme blocks define the shared welcome tokens and `--surface2`. `Procurement-Dashboard.html` is rebuilt with common 1.5.3. `harness-layout/harness.mjs` 1.54 and the PPP/MDL check configs add content, footer, font and token-pair assertions. Issue log Rev 2.16 closes I-103 and I-107 to I-113. See TL024. |
| U054 | 2026-12-02 | CodeBuddy (AI) | I-102 closed. Removed `#layoutBtn`, its click handler, `applyLayout()`, the stale Settings hint and the unused `data-layout` attributes from PPP. `.kpis` now uses 6 / 3 / 2 responsive columns. `Procurement-Dashboard.html` rebuilt at common 1.5.3. Spec rev 1.123 corrected the stale §3.3 layout sentence in both copies. Harness 1.55 adds assertion 27. See TL025. |
| U070 | 2026-12-04 | CodeBuddy (AI) | I-145 and I-146 closed. `build.mjs` extracts the shared font token; Settings gains the three-step font-size preference and Contrast; PPP CSS uses §6 role tokens with fixed ticks and body-role rotated bar values. `common/welcome/welcome.css` rev 1.4.5 moves the welcome to the same role scale in PPP and MDL. Harness 1.70. Workplan rev 1.80. See TL041. |
| U069 | 2026-12-04 | CodeBuddy (AI) | I-144 closed. The three panels adopt §4/§4.5 chips, tool rows, split-table borders, local filtering, 200-row pagination and spec CSV names. `src/pipeline.mjs` exposes `ruleCount`; `src/render.mjs` adds `ruleCsvRows`, `csvName` and per-page panel numbering; tests cover chip rows, pagination and CSV scope. Workplan rev 1.79. See TL040. |
| U068 | 2026-12-04 | CodeBuddy (AI) | I-143 closed. `Procurement-Dashboard.html` adds the Reference page and moves `#benchPanel` onto it; the quality page splits `#vcard` into `#vrefPanel` and `#vissPanel`. `src/render.mjs` adds the Reference label and split help entries; `test_panels.mjs` asserts shell placement; harness config adds the page. Workplan rev 1.78. See TL039. |
| U067 | 2026-12-03 | CodeBuddy (AI) | I-142 closed. `Procurement-Dashboard.html` scopes the header-tier crosshair to real `thead` cells and adds faint/strong body-row-header tiers, so body row headers stay border-free. Harness 1.69 adds a config-gated border-free check on row-header columns. See TL038. |
| U066 | 2026-12-03 | CodeBuddy (AI) | I-140 and I-141 closed. `Procurement-Dashboard.html` gains per-theme crosshair tokens and the shared translucent table-crosshair CSS; `src/render.mjs` gains one delegated binder with stable `data-col-id` pairing, split-header scope, hover/touch/focus/arrow activation and Escape/leave/blur/print/visibility/repaint clearing. Chart-side parity fixes make a focused wrapper activate the month band, scroll clear both band and snap, Escape clear transient state, hit bands sit behind marks and reference lines pointer-transparent. Harness 1.66/1.67/1.68 enables chart parity checks, a PPP Tier 5 readiness selector and table touch/print/Escape checks. See TL037. |
| U065 | 2026-12-03 | CodeBuddy (AI) | I-139 closed: removed the duplicate borders introduced around the chart body in I-138. `.chartwrap` no longer carries a CSS border and the SVG no longer draws a `.chart-board` rect; the single outer board border remains on `.c-card`, and the SVG `.plot-zone` rect supplies the one required plot-area border for screen and exports. Harness 1.65 now asserts no duplicates; a Chromium screenshot confirms the rendered result. See TL036. |
| U064 | 2026-12-03 | CodeBuddy (AI) | I-138 closed. The chart-only PO Plan vs Actual panel was standardized to the C1 visual model per spec §4.2 rev 1.124 (both byte-identical spec copies updated): one tokenised `<linearGradient>` / `<path class="sc-area">` beneath each cumulative line, resolved from the new per-theme `--chart-1/2/3` tokens; `1px solid var(--border)` chart-board and plot-zone borders; bar values rotated 90° bottom-to-top; the stale "+3 months" workplan wording corrected to the already-implemented one-extra-month domain; and the C1 crosshair — a tokenised 0.08-opacity column band behind all marks plus the dashed snap line, activated on hover/focus and stripped from PNG/Copy via a sanitized clone. Workplan §5.3 extended; harness 1.64 adds six `c1ChartBody` checks. See TL035. |
| U063 | 2026-12-03 | CodeBuddy (AI) | I-132 to I-137 closed. The `.seg` control was brought to §7.5 B2.1: the token group (—`--seg-h` from `--btn-h`, `--seg-fs/fw/lh/pad-x`, active/hover/pressed/focus/disabled pairs, `--tool-gap`, `--tool-pad`) defined once in `:root` with a per-theme `--surface3` step; active fill `--navy` + white, inactive hover `--surface2` + `--blue`, no active hover change, focus ring `2px --blue` inside at offset −2px. A panel-scoped print rule keeps the S-curve period text while the tool row, track and chips hide. The dual-handle `input` handler now updates only the track visuals (`trackOnly()`) and `change` performs the one full repaint. `.c1-ts` carries the 2px chart gap and the help copy names the track handles. Harness 1.63 checks all six. See TL034. |
| U062 | 2026-12-02 | CodeBuddy (AI) | I-121 to I-131 closed. The PO Plan vs Actual panel was rebuilt to §4.2 rev 1.60/1.64/1.66/1.67/1.100/1.101/1.102/1.104: one dual-handle range track (26px zone, 4px track, thumb-compensated --blue fill, 14px thumbs, to over from) replacing the two From/To sliders; five preset chips 6M/12M/24M/YTD/All as one .seg group with aria-pressed and stored selection; two-row chart head; Month – Month period text; month ticks with January year labels and active/near --blue states; niceAxisTicks() nice-number Y standard; rotated bold --text2 Y caption; width:100% responsive SVG; data-c1period and aria-valuetext on both handles. A .seg handler without data-key no longer throws. Harness 1.62 checks the contract. See TL033. |
| U061 | 2026-12-02 | CodeBuddy (AI) | I-120 closed. The Load Workbook reopen path now hides the whole dashboard shell (`#dash` — menu bar, `#errBanner`, content, status bar), closes any open notice banner and the toast, and shows only the welcome; `buildDashboard` restores the shell after the next validation pass. Harness 1.61 checks the reload state and the shell return. See TL032. |
| U060 | 2026-12-02 | CodeBuddy (AI) | I-119 closed. Sidebar toggle parks the resizer's inline width while collapsed and restores it on reopen (split tables re-sync); Load Workbook now reopens the welcome through a fresh module render; Export gains `All tables (XLSX)` — the MDL ZIP/XLSX builder collects one worksheet per `section.card` table across all pages, named `<Project Title> - all tables.xlsx`. Verified in Chromium: 99 worksheets, 474 KB download. Harness 1.60 checks the menu bar contract. See TL031. |
| U059 | 2026-12-02 | CodeBuddy (AI) | I-118 closed (owner direction). Deleted the AI-generated content statement footer and its CSS. The status bar now shows only `File: <name>` on the left and `PPP Dashboard v1.59 · Updated <as-of> · © UESH 2026` on the right; duplicated counts and filter state are removed. The global filter strip always shows a `Global filters — …` summary. Workplan §5.13 rewritten with the owner decisions. Harness 1.59 checks the contract. See TL030. |
| U058 | 2026-12-02 | CodeBuddy (AI) | I-117 closed. `.status-bar` now reads `--chrome-bg` / `--chrome-fg` / `--chrome-border`, uses the meta role size, and splits space-between into `sb-left` (loaded file, package counts, filter) and `sb-right` (as-of, `PPP Dashboard v1.59`) with the `sb-dot` state mark. The bottom statement footer uses the meta role token. `src/render.mjs` records `STATE.filename` and `APP_VERSION`. Workplan §5.13 names the delivered values. Harness 1.58 adds static chrome-token checks and generalises the Tier 3 version check. See TL029. |
| U057 | 2026-12-02 | CodeBuddy (AI) | I-116 closed. Repaired the encoding corruption in `src/render.mjs` (544 corrupted runs) by undoing three UTF-8 / Windows-1252 round trips. Rebuilt `Procurement-Dashboard.html` at 277,029 bytes; the V-20 message now shows the correct warning emoji and glyphs. `build.mjs` 1.5 adds the encoding guard: the build fails if any source module or the delivered HTML carries mojibake. See TL028. |
| U056 | 2026-12-02 | CodeBuddy (AI) | I-115 closed. Added `--btn-h:32px`, `--icon-btn-h:26px` and the universal `.btn` base to PPP. The common welcome `Open now` control now resolves the same 32 px, 7 / 14 px, 6 px-radius, 12 px / 600 geometry as MDL. PPP rebuilt at common 1.5.4 with welcome 1.4.4; Help, Details and remove controls now use `--font-ui` directly. Harness 1.57 verifies the base and computed `Open now`. See TL027. |
| U055 | 2026-12-02 | CodeBuddy (AI) | I-114 closed. `Procurement-Dashboard.html` now defines 13 `--fs-*` role tokens and `--font-scale:1`, uses `var(--font-ui)` directly, removes the font alias and project `font:inherit` shorthands, and binds display/title/caption/section/card/control/body/chip roles to the §6 values. `src/render.mjs` resolves chart text and the severity icon from theme tokens and names the shared font on SVG text. Harness 1.56 adds static and computed PPP typography checks. See TL026. |
