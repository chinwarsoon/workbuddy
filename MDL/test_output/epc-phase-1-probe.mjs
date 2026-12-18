// Revision 1.0 | 2026-12-17 | CodeBuddy (AI) | EPC Phase 1 — read-only workbook probe.
import fs from 'node:fs';
import { readXlsx } from '../src/xlsx-reader.mjs';
import { buildModel, EXCLUDE_STAGES } from '../src/pipeline.mjs';
import { deriveView } from '../src/render.mjs';

const wb = await readXlsx(fs.readFileSync('MDL/TWRP C3B2 - Master Document List.xlsx'));
const m = buildModel(wb, { workbookName: 'MDL', today: '2026-12-17' });
const allDisc = new Set([...new Set(m.records.map((r) => r.discipline).filter(Boolean)), '']);
const allStg = new Set([...new Set(m.records.map((r) => r.stage)), ...EXCLUDE_STAGES]);
const v = deriveView(m, {
  disciplines: allDisc,
  stages: allStg,
  search: '',
  searchCol: 'Document No.',
  rule: null,
  sort: { col: null, dir: 1 },
});
const cnt = (f) => m.records.filter(f).length;
console.log(JSON.stringify({
  meta: m.meta,
  reviewRules: m.contract.reviewRules,
  kpis: v.kpis,
  progress: v.charts.issueProgress,
  approval: v.charts.approvalStatus,
  plannedDates: cnt((r) => !!r.fields['Planned 1st Issue Date']),
  forecastDates: cnt((r) => !!r.fields['Forecast 1st Issue Date']),
  actualDates: cnt((r) => !!r.fields['Actual 1st Issue Date']),
  subSUR: cnt((r) => r.fields['Submission Status'] === 'SUR'),
}, null, 2));
