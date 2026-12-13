# PPP T6.11 offline use and privacy test

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-12 | Codex | Verified offline workbook use, local exports and browser-storage behavior. |

**Document ID** PPP-T611-OP-001. **Status** Complete. [Follow-up workplan](../PPP-Release-and-EPC-Assurance-Workplan.md#task-table) · [Test log](../../log/test_log.md)

[Method](#method) · [Results](#results) · [Scope of result](#scope-of-result)

## Method

On 12 December 2026 from 23:06 SGT, used the standalone PPP delivery 1.59.15 with Node 20.20.2, Playwright 1.64.1 and Linux Chromium 156.0.8078.4. Opened the HTML directly from disk at 1280 × 900 with the browser network disabled. Used the 2,000-package synthetic register and assigned the uploaded file a distinct name so the probe could also check for a saved file reference. Closed the browser and reopened the same isolated profile in a new process.

## Results

| Check | Result |
|---|---|
| Load and filter offline | The workbook loaded 2,000 packages. Excluding one category left 1,750. Searching for a known package number returned one row. |
| Export offline | Look-Ahead CSV contained 352 rows and a UTF-8 BOM. The XLSX reopened with five sheets and the same 352 Look-Ahead rows. |
| Outbound traffic | Recorded zero HTTP, HTTPS or WebSocket requests and zero remote entries in the resource timing list. No page errors occurred. |
| Profile before load and after export | Local storage contained only display and search preferences. Session storage, IndexedDB, Cache Storage and cookies were empty. Chromium reported zero active service workers. The in-page service-worker enumeration returned `InvalidStateError` for the file origin. |
| Reopen the same profile | The Ocean theme, Schedule selection and package-number search-field preference survived. The file picker returned. The dashboard did not restore the workbook, package data, filename or search text. |

[Probe](../../test_output/t6.11-evidence/probe.mjs) · [Results and tested hashes](../../test_output/t6.11-evidence/results.json)

## Scope of result

The result applies to the tested Chromium workflow and the inspected browser storage. User-exported files are local files and can contain workbook data. The probe created and removed its own test downloads. No issue was confirmed. TL161 records the result.
