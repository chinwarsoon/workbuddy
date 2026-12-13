# PPP T6.10 performance test

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Recorded the response limits and 20-sample results. Confirmed a category filter delay. |

**Document ID** PPP-T610-PERF-001. **Status** Partial. The benchmark ran. Category filtering requires correction and retest. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Issue log](../../log/issue_log.md)

[Method](#method) · [Results](#results) · [Follow-up](#follow-up)

## Method

Ran from 23:00 to 23:04 SGT on 12 December 2026. Used PPP delivery 1.59.15, the 2,000-package synthetic register, Node 20.20.2, Playwright 1.64.1 and Linux Chromium 156.0.8078.4 at 1280 × 900 offline. The audit environment exposed four logical CPUs on an Intel Core i5-13420H and 11.7 GiB of memory.

The first sample began after page launch. The remaining 19 used Load Workbook in the same browser session. Load included the Welcome stages and its ready-state pause. Filter and search timings ended when the KPI reflected the requested packages. Navigation ended when the Schedule SVG was visible. Both export measurements included successful download completion. The 95th percentile is the 19th value after sorting 20 samples.

## Results

| Operation | Limit | Median | 95th percentile | Result |
|---|---:|---:|---:|---|
| Load workbook | 4,000 ms | 3,019 ms | 3,181 ms | Pass |
| Apply category filter | 250 ms | 471 ms | 688 ms | Fail |
| Submit package search | 250 ms | 90 ms | 179 ms | Pass |
| Open PO Schedule | 350 ms | 172 ms | 277 ms | Pass |
| Download Look-Ahead CSV | 1,000 ms | 44 ms | 79 ms | Pass |
| Download all tables as Excel | 2,000 ms | 72 ms | 105 ms | Pass |

A second probe timed 20 real checkbox changes across five workbook loads. It measured from the browser change event to the next completed paint opportunity, with the KPI checked after two animation frames. The 95th percentile was **585 ms**. Every measurement exceeded the 250 ms limit. The range was 295–663 ms. The KPI always showed the expected 1,750 or 2,000 packages. Both probes recorded zero page errors.

[End-to-end results](../../test_output/t6.10-evidence/benchmark-results.json) · [Browser event results](../../test_output/t6.10-evidence/category-response-results.json) · [End-to-end probe](../../test_output/t6.10-evidence/benchmark.mjs) · [Browser event probe](../../test_output/t6.10-evidence/category-response.mjs)

## Follow-up

I-188 records the category filter delay. Retest category narrowing and restoring against 250 ms at the 95th percentile after an approved correction. Repeat the other measurements on the corrected build to catch a regression. See TL159–TL160 for the benchmark and direct confirmation.
