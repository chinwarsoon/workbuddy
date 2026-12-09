# I-182 re-audit — E-02 / E-03

| Item | Value |
|---|---|
| Date | 2026-12-08 |
| Findings | E-02, E-03 |
| Issue | MDL I-182 |
| Status | PASS — re-audit complete |

## 1. Scope

I-181 first fixed four product defects exposed by the probe map. I-182 then added direct evidence for E-02 and E-03. No further product source or generated HTML changed in this re-audit. The delivered HTML hash stays `E2F447D35CA3888F626C7277D4ACA8FC0022AEDFBD320F8443127444A0DA392F`.

## 2. Evidence added

- Assertion 2: A3 uses `.btn-secondary`, `--btn-h:32px` and the 32 px minimum.
- Assertion 5: every rendered `button`, `select` and `input` has a computable accessible name.
- Assertion 6: `.tf-btn` appears only in the global row-filter group. The column chooser uses `.cc-btn` and `.cc-panel` with no filter badge.
- Assertion 20: the search panel is one nowrap row; `All columns` is present; Find, picker change and Reset preserve the query contract.
- Assertion 29: each table panel owns a CSV control. CSV precedes image actions. The hidden state is a real boolean attribute.
- Assertion 31: the workbook collector yields one entry per rendered table. The export download hook is checked with `hasAttribute`.
- Assertion 34: subtitle counts use `.pchip` families with title and count. No warning or severity colours appear. The funnel glyph appears only for a narrowing filter.

Existing evidence is linked for assertions 9, 16, 19, 28, 30, 35, 38 and 41. Assertion 41 uses weight 700 after I-181. The `.drill-cell` selector mismatch stays a separate decision.

## 3. Test results

| Check | Result |
|---|---|
| Syntax check for `test_render.mjs` | PASS |
| Pipeline suite | 111 passed, 0 failed |
| Render suite | 253 passed, 0 failed |
| Grid suite | 45 passed, 0 failed |
| Shell suite | 136 passed, 1 failed — pre-existing I-150 assertion |
| Full MDL harness, run 1 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 2 | 466 passed, 0 failed, 2 advisory, 41 skipped |
| Full MDL harness, run 3 | 466 passed, 0 failed, 2 advisory, 41 skipped |

## 4. Finding status

E-02 and E-03 change from `OPEN` to `RESOLVED`, then `ALIGNED` after the records are updated. MDL I-182 is ALIGNED. The final verdict stays `PASS WITH ADVISORY`.
