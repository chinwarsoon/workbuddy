# MDL EPC Phase 1 report — EPC evidence

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.1 | 2026-12-18 | CodeBuddy (AI) | Recorded the evidence-folder conflicts and the project-calendar basis. I-186 is deferred by owner decision. |
| 1.0 | 2026-12-17 | CodeBuddy (AI) | Captured workbook evidence. Phase 1 is blocked by missing owner evidence. |

**Document ID** MDL-EPC-P1-001 · **Status** HELD — I-186 DEFERRED BY OWNER · **Start** 2026-12-17 17:36 SGT · **Evidence finish** 2026-12-17 17:41 SGT · **Hold date** 2026-12-18 · **Decision owner** MDL project owner

## 1. Scope

Tasks MDL-EPC-01 to MDL-EPC-05. The phase deliverable is a signed register sample, date calculations and user decisions. No product file changed.

## 2. Frozen candidate and environment

| Input | Value |
|---|---|
| Git HEAD | `bb8f5a2dd221cd5d1b1712c06d423dadbdcff7d9` |
| Working state | Dirty tree. All MDL record and code changes from this session are uncommitted. |
| HTML | 460,167 bytes. SHA-256 `7e4cfa3f6962449cddaf7a8f274959bf54fc09288471c357558571c6fa0613b0`. |
| Master Document List | 1,788,033 bytes. SHA-256 `25a142d49dd23877ab18d3635abeb07f713b8b5a61ef2a9dbc7b9ee6106d1ffb`. Matches the planning hash. |
| Document Submittal Log | 204,995 bytes. SHA-256 `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76`. Matches the planning hash. |
| Runtime | Windows, Node v20.18.0, npm 10.8.2. |
| Browser dependencies | Not installed. Phase 1 did not run browser checks. |
| Reporting cutoff | 2026-12-17. |
| Project metadata | Project start 2026-03-15. List End Row 4,000. Project title `TWRP C3B2`. Dashboard title `Master Document List`. |
| Review durations | 20 working days for first client review. 14 working days for resubmission. These are the I-184 fallbacks and are in force because the Code-sheet values are valid. |

No isolated recipient checkout was created. The approved task did not require a build or browser run. Phase 3 must use a clean checkout as required by the workplan.

## 3. Task results

| Task | Result | Status |
|---|---|---|
| MDL-EPC-01 | Workbook counts extracted. Signed register comparison not possible. | PARTIAL — signed register missing |
| MDL-EPC-02 | Date fields counted. First actual issue and revision cannot be checked against dated transmittals. | PARTIAL — transmittals missing |
| MDL-EPC-03 | Status and approval counts extracted. Model cannot use the status cells because the workbook has formula errors and empty caches. | PARTIAL — decision rules missing |
| MDL-EPC-04 | Overdue clocks computed with the model. Independent check against approved calendar and one-day boundaries not possible. | PARTIAL — calendar and ruling missing |
| MDL-EPC-05 | No controller walkthrough or sign-off exists. | BLOCKED — walkthrough missing |

## 4. MDL-EPC-01 evidence

The workbook has 16 sheets. The model treats 11 as discipline tabs: `Project`, `Construction`, `BS`, `CSA`, `QAQC`, `ICA`, `Process`, `Mech`, `Piping`, `Electrical` and `BIM`. Nine known discipline names have no tab.

Document rows with a Document No.: **5,127**.

By sheet:

| Sheet | Rows |
|---|---:|
| BS | 441 |
| CSA | 76 |
| ICA | 1,807 |
| Process | 444 |
| Mech | 316 |
| Piping | 133 |
| Electrical | 1,781 |
| BIM | 129 |
| **Total** | **5,127** |

By UESH Discipline:

| Discipline | Rows |
|---|---:|
| BS | 441 |
| CSA | 76 |
| ICA | 1,807 |
| Process | 374 |
| Project | 7 |
| Blank | 69 |
| Mech | 311 |
| Piping | 133 |
| Electrical | 1,781 |
| BIM | 128 |
| **Total** | **5,127** |

Stage counts:

| Stage | Rows |
|---|---:|
| Stage 1 | 226 |
| Stage 2 | 3,739 |
| Stage 3 | 427 |
| Stage 4 | 26 |
| Stage 5 | 118 |
| Stage 6 | 431 |
| Stage 7 | 31 |
| M2 | 128 |
| Blank | 1 |
| **Total** | **5,127** |

Blank Stage with a Document No.: **1** row. `BIM` row 9, document `131236-WSW46-FM-IM-0005`, discipline blank.

Excluded stages `Deleted`, `Void` and `Superseded`: **0** rows. The default view and the explicit-filter view both contain **5,058** active rows when blank discipline and blank stage are not selected. The difference from 5,127 is 69 rows with a blank discipline. When blank discipline and blank stage are selected, the view contains **5,127** rows.

No signed register was found. Therefore every difference from the signed register remains unexplained.

## 5. MDL-EPC-02 evidence

| Field | Rows with a value |
|---|---:|
| Planned 1st Issue Date | 4,065 |
| Forecast 1st Issue Date | 3,959 |
| Actual 1st Issue Date | 242 |

The 242 issued rows match the 2026-12-13 planning count in TL061. First actual issue, reissue retention, forecast precedence and current revision cannot be checked without dated transmittals.

## 6. MDL-EPC-03 evidence

At the 2026-12-17 cutoff, the model reports:

| Category | Count |
|---|---:|
| Not Submitted | 4,885 |
| Status Unavailable | 241 |
| AWC | 1 |
| Under Review | 0 |
| APP | 0 |
| REJ | 0 |
| NAP | 0 |
| Record Error | 0 |

The workbook has spreadsheet formula errors in five columns. The largest groups are `Submission Status`, `Latest Approval Date` and `Latest Approval Status`, each with **5,123** error cells. `Submission Status` also has **139** formula cells with an empty cache. These values are unknown, not blank. SUR, APP, AWC, REJ and NAP therefore cannot be verified against the source register. Signed status and approval decision rules are missing.

## 7. MDL-EPC-04 evidence

The model at the 2026-12-17 cutoff reports **511** overdue first-issue rows, **0** overdue resubmission rows and **0** overdue client-review rows. The I-184 owner decision keeps the 20 / 14 day fallbacks. No approved project calendar, first-issue transmittals, resubmission decision or one-day-boundary examples were found. Independent verification is not complete.

## 8. MDL-EPC-05 evidence

No controller walkthrough, discipline-lead answer, Project Controls explanation, review date or sign-off was found. The task cannot start.

## 9. Commands

All commands ran from the repository root. The probe is `MDL/test_output/epc-phase-1-probe.mjs`.

```sh
node MDL/test_output/epc-phase-1-probe.mjs
```

The probe is read-only. It reads the frozen workbook and prints model metadata, counts, KPIs and status categories. Commands, exit codes and values are recorded in TL065.

## 10. Blocking issue

I-186 records the missing owner evidence. Phase 1 stays `PARTIAL`. Process with Phase 2 only after Document Control and the project owner supply:

1. The signed register sample and every difference from the frozen workbook.
2. Dated transmittals for first issue, reissue, revision and withdrawal.
3. Signed SUR, APP, AWC, REJ and NAP decision rules.
4. The approved project calendar and overdue-clock rulings.
5. A dated decision walkthrough with role, scenario, answer, assistance, wrong decision and sign-off.

## 11. Product integrity

No product source, test, build, HTML, harness, specification, issue, update or knowledge file changed during the evidence capture. The probe is in `test_output/`. Literature and repository searches were read-only.

## 12. Evidence-folder conflicts and future actions

The owner added three files to `evidence/`:

- `Submittal Details - Ref No. 0114.pdf`
- `Submittal Response - Ref No. 0114.pdf`
- `TWRP C3B2 - Document Submittal Log.xlsx`

The workbook copy is identical to the frozen input. SHA-256 is `934c08530bd1c58374bb8da59087ed2b395a2fa0786c49e258dc18083b62ef76`. It has no cached formula errors. The two PDFs are Prolog reports for Ref `0114-0`. They are not signed decisions.

| ID | Conflict | Evidence | Future action |
|---|---|---|---|
| C-P1-01 | PDF due date 26 Aug 2026. Log target return 1 Sep 2026. | Details PDF page 2, response PDF page 2, `SubmittalLog` rows 187–201. | Obtain a signed ruling on the authoritative due date. |
| C-P1-02 | PDF uses 14 days. Log uses 20 days. | PDF `Sent 8/12`, `Due 8/26`. Log `Review Period = 20`, `Target = 9/1`. | Confirm whether this is First Client Review or Subsequent Client Review. Apply the Code-sheet rule. |
| C-P1-03 | PDF item number `00116`. Log Prolog No `00114`. | Details PDF page 1, `SubmittalLog` rows 187–201. | Confirm that `00116` is the Prolog item and `00114` is the transmittal. Record the join key. |
| C-P1-04 | Response delay `+42`. Log delay `36`. | Response PDF page 2, `SubmittalLog` rows 187–201. | Recalculate after C-P1-01 and C-P1-02 are closed. |
| C-P1-05 | Response says `Not Approved - Revise and resubmit`, `Resubmit = Yes`, `Closed = No`. Log says `RTR`, `NAP`, `YES`. | Response PDF page 1. | Confirm the mapping to submission status, approval status and resubmission flag. |
| C-P1-06 | MDL rows for the 15 Ref `0114-0` documents carry `#VALUE!` in `Submission Status`, `Latest Approval Date` and `Latest Approval Status`. The evidence workbook has valid values. | MDL `Process` rows 224–240. Evidence workbook `SubmittalLog`. | Decide whether to restore the external link or replace the formulas with reconciled values. Retest `W-FORMULA`. |
| C-P1-07 | Submittal log error codes run `V-01` to `V-35`. MDL error codes run `V-01` to `V-28`. | `Code` sheet in each workbook. | Use the walkthrough to confirm which extra codes apply to MDL. |

**Project calendar basis.** The owner stated that the project calendar follows Singapore public holidays for 2026. The official MOM list has 11 gazetted holidays: 1 Jan, 17 Feb, 18 Feb, 21 Mar, 3 Apr, 1 May, 27 May, 31 May, 9 Aug, 8 Nov and 25 Dec. MOM lists substitute holidays on 1 Jun, 10 Aug and 9 Nov. The owner must confirm whether the substitutes are non-working days and whether Saturday 21 Mar is treated as a non-working project day.

**Hold decision.** The owner has no further evidence for I-186 now. I-186 is DEFERRED. This workplan is HELD. Work moves to the software engineering audit workplan. Resume this phase only when I-186 returns to OPEN and the signed evidence is supplied.
