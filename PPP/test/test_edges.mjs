/* Layer 2b - edge cases (spec §3.8.4/§3.8.5, T8.8.13).
 * Real workbook, mutated in memory only. Run: node test/test_edges.mjs
 * Revision 1.2 - 2026-12-12 - Codex: Exercise dates, worksheet text, issue identity and Overdue defaults.
 * Revision 1.1 - 2026-12-11 - Codex: I-160. Test native Excel errors and blank controls.
 * Revision 1.0 - 2026-10-30 - opencode (AI): first edge-case layer (P4).
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseXlsx } from '../src/xlsx-reader.mjs';
import { buildModel, toDate, validate } from '../src/pipeline.mjs';
import { deriveView, validationCsvRows } from '../src/render.mjs';

let pass = 0, fail = 0;
const ok = (n, c, d = '') => { if (c) { pass++; console.log('  PASS  ' + n + (d ? '  (' + d + ')' : '')); } else { fail++; console.log('  FAIL  ' + n + (d ? '  (' + d + ')' : '')); } };
const XLSX = path.resolve('TWRP C3B2 - Procurement Package Plan.xlsx');
const STATE0 = () => ({ report: null, filter: { cats: null }, chartView: { packages: 'status', data: 'dqByRule' },
  prefs: { chartType: {}, poBars: true }, poWin: { from: 0, to: 0, _n: 0 }, ui: { typeFilterBound: false } });

const load = async () => {
  const raw = fs.readFileSync(XLSX);
  return parseXlsx(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
};

const pppOf = r => r[Object.keys(r).find(k => /ppp/i.test(k))];
const codeOf = r => r[Object.keys(r).find(k => /code/i.test(k))];

console.log('='.repeat(72));
console.log('A. blank and error are the same absent state');
console.log('='.repeat(72));
const wb = await load();
const base = buildModel(wb, 'x.xlsx');
const baseReport = validate(base.model.packages, base.vctx);
const st0 = STATE0(); st0.report = baseReport;
const v0 = deriveView(base.model, st0);

const blankStatus = base.model.packages.filter(p => p.status === undefined).length;
const blankCrit = base.model.packages.filter(p => p.criticality === undefined).length;
const blankSupp = base.model.packages.filter(p => p.supplier === undefined).length;
ok('a blank text cell is undefined, not an empty string', blankStatus === 1 && blankCrit === 4,
  'status ' + blankStatus + ', criticality ' + blankCrit + ', supplier ' + blankSupp);
ok('no baseline formula token is counted', Object.keys(base.model.formulaErrors.fields).length === 0);
ok('no baseline W-FORMULA warning', baseReport.warnings.length === 0);

// Excel stores the formula and cached error in A1. B1 is an empty styled cell.
const nativeBytes = fs.readFileSync(new URL('./fixtures/cached-excel-error.xlsx', import.meta.url));
const nativeGrid = await parseXlsx(nativeBytes.buffer.slice(nativeBytes.byteOffset, nativeBytes.byteOffset + nativeBytes.byteLength));
const [cachedError, blank] = nativeGrid.Cache[0];
ok('I-160: reader preserves the native cached error and leaves the blank null', cachedError === '#N/A' && blank === null);
const checkForecast = async raw => {
  const input = await load();
  const forecast = codeOf(input).find(row => row[0] === 'PO Forecast Date')[1];
  const column = forecast.slice('Column-'.length).split('').reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
  pppOf(input)[base.model.packages[0]._row - 1][column] = raw;
  const { model, vctx } = buildModel(input, 'x.xlsx');
  return { forecast: model.packages[0].poForecast, warnings: validate(model.packages, vctx).warnings };
};
const errorControl = await checkForecast(cachedError);
const blankControl = await checkForecast(blank);
ok('I-160: error and blank both normalize to absent', errorControl.forecast === undefined && blankControl.forecast === undefined);
ok('I-160: only the native error reports one fatal forecast warning',
  errorControl.warnings.length === 1 && errorControl.warnings[0].code === 'W-FORMULA'
  && errorControl.warnings[0].level === 'fatal' && /PO Forecast Date.*col V.*1 of/.test(errorControl.warnings[0].message)
  && blankControl.warnings.length === 0);

console.log('='.repeat(72));
console.log('B. an error token behaves exactly like a blank');
console.log('='.repeat(72));
const wb2 = await load();
const grid2 = pppOf(wb2);
const row2 = grid2[base.model.packages[0]._row - 1];
let planCol = -1;
for (const [k, v] of Object.entries(base.model.packages[0]._raw)) {
  if (/Plan$/.test(k) && v != null) { const i = row2.indexOf(v); if (i > 2) { planCol = i; break; } }
}
ok('found the first package plan column', planCol >= 0, 'col ' + planCol);
row2[planCol] = '#VALUE!';
const m2 = buildModel(wb2, 'x.xlsx');
const p2 = m2.model.packages[0];
ok('the token becomes undefined', Object.keys(p2._raw).some(k => p2._raw[k] === '#VALUE!') && Object.values(p2).includes(undefined));
ok('the raw cell is preserved for audit', Object.values(p2._raw).includes('#VALUE!'));
const fe2 = m2.model.formulaErrors;
ok('one column carries the token count', Object.keys(fe2.fields).length === 1, JSON.stringify(Object.keys(fe2.fields)));
ok('the count is N of total with a label and a column', Object.values(fe2.fields).every(x => x.n === 1 && x.total === m2.model.packages.length && !!x.label && /^[A-Z]+$/.test(x.col)), JSON.stringify(fe2.fields));
const r2 = validate(m2.model.packages, m2.vctx);
ok('S3 emits one fatal W-FORMULA for that column', r2.warnings.length === 1 && r2.warnings[0].code === 'W-FORMULA' && r2.warnings[0].level === 'fatal');
ok('the notice names the label, the column, N of total and the recovery', /"MR Plan Date" \(col R\): 1 of \d+ cells.*Excel.*reload/.test(r2.warnings[0].message), r2.warnings[0].message);
ok('W-FORMULA is not a validation issue', !r2.issues.some(i => i.code === 'W-FORMULA'));

console.log('='.repeat(72));
console.log('C. absent rows are excluded from counts');
console.log('='.repeat(72));
const st2 = STATE0(); st2.report = r2;
const v2 = deriveView(m2.model, st2);
ok('the package set is unchanged', v2.active.length === v0.active.length, v0.active.length + ' vs ' + v2.active.length);
ok('a date token does not change the status denominator', v2.status.withStatus === v0.status.withStatus,
  v0.status.withStatus + ' -> ' + v2.status.withStatus);

// token in the status column: that row must not be counted as a status
const wb3 = await load();
const grid3 = pppOf(wb3);
const stPkg = base.model.packages.find(p => p.status !== undefined);
const row3 = grid3[stPkg._row - 1];
const statusCol = Object.entries(stPkg._raw).find(([k, v]) => k === 'status')[1] != null ? row3.indexOf(stPkg._raw.status) : -1;
row3[statusCol] = '#N/A';
const m3 = buildModel(wb3, 'x.xlsx');
const r3 = validate(m3.model.packages, m3.vctx);
const st3 = STATE0(); st3.report = r3;
const v3 = deriveView(m3.model, st3);
ok('a token status is not counted as a status', v3.status.withStatus === v0.status.withStatus - 1,
  v0.status.withStatus + ' -> ' + v3.status.withStatus);
ok('the token status appears in no chart category', !JSON.stringify(v3.panels.interactive.packages.status).includes('#N/A'));

console.log('='.repeat(72));
console.log('D. contract labels are read, not fixed positions');
console.log('='.repeat(72));
const wb4 = await load();
const code4 = codeOf(wb4);
const grid4 = pppOf(wb4);
const titleRow = code4.find(r => String(r[0]).trim() === 'Package Title');
ok('the workbook has a Package Title mapping', !!titleRow, titleRow ? String(titleRow[1]) : 'none');
// Point the title mapping at the column that holds Discipline, and prove the model follows it.
const discVal = base.model.packages[0].discipline;
const discCol = grid4[base.model.packages[0]._row - 1].indexOf(discVal);
ok('found the discipline column', discCol >= 0, 'col ' + discCol);
titleRow[1] = 'Column-' + String.fromCharCode(65 + discCol);
const m4 = buildModel(wb4, 'x.xlsx');
ok('the new mapping drives the title field', m4.model.packages[0].title === discVal, JSON.stringify(m4.model.packages[0].title));
ok('the parsed column is the mapped one', m4.vctx.titleCol === discCol, 'titleCol ' + m4.vctx.titleCol + ' expected ' + discCol);

console.log('='.repeat(72));
console.log('E. validation counts');
console.log('='.repeat(72));
const counts = { error: 0, warning: 0, info: 0 };
baseReport.issues.forEach(i => counts[i.sev]++);
ok('the counts match the issues', counts.error === baseReport.counts.error && counts.warning === baseReport.counts.warning && counts.info === baseReport.counts.info, JSON.stringify(counts));
ok('total equals the issue count', baseReport.total === baseReport.issues.length, String(baseReport.total));
ok('the report keeps one W-26 warning per issued package without a PO Number', baseReport.issues.filter(i => i.code === 'V-26').length === 19);

console.log('');
ok('I-183: reject impossible date text and accept a valid leap day',
  ['2026-02-30', '2026-02-30Z', '2026/02/30', '02/30/2026', '02/30/26', 'February 30, 2026'].every(v=>toDate(v)===null) &&
  toDate('2028-02-29T23:30:00Z')?.getDate()===29);
const badDateWorkbook=await load();
const badDateIndex=base.model.packages.findIndex(pkg=>!pkg.poActual);
const badDateRow=base.model.packages[badDateIndex]._row;
const column=label=>codeOf(badDateWorkbook).find(row=>row[0]===label)[1].split('-').at(-1)
  .split('').reduce((n,c)=>n*26+c.charCodeAt(0)-64,0)-1;
const inWindow=new Date(); inWindow.setDate(inWindow.getDate()+2);
pppOf(badDateWorkbook)[badDateRow-1][column('PO Actual Date')]='2026-02-30';
pppOf(badDateWorkbook)[badDateRow-1][column('PO Plan Date')]=inWindow;
const badDateModel=buildModel(badDateWorkbook,'bad-date.xlsx');
const badDateReport=validate(badDateModel.model.packages,badDateModel.vctx);
const badDateView=deriveView(badDateModel.model,{...STATE0(),report:badDateReport});
ok('I-183: invalid PO Actual raises V-03 without adding an issued PO or suppressing Look-Ahead',
  badDateReport.issues.some(issue=>issue.code==='V-03' && issue.sourceRows?.includes(badDateRow)) &&
  badDateView.kpis.find(kpi=>kpi.l==='PO Issued').v===19 &&
  badDateView.panels.look.list.some(pkg=>pkg._row===badDateRow));

const textFixture=fs.readFileSync(new URL('./fixtures/worksheet-text-rev-1.0.xlsx',import.meta.url));
const textData=await parseXlsx(textFixture.buffer.slice(textFixture.byteOffset,textFixture.byteOffset+textFixture.byteLength));
const textRow=textData['Text & Dates'][0];
ok('I-184: shared, inline and cached string cells decode once and retain literal entities',
  textRow.length===3 && textRow.every(value=>value==='Supply & installation <Phase 2> &lt; &'));

const past=new Date(); past.setDate(past.getDate()-10);
const selected={id:'DUP',packageNo:'DUP',title:'Selected row',itemCategory:'Selected',_row:2,_raw:{}};
const excluded={...selected,title:'Other row',itemCategory:'Other',poActual:past,_row:3};
const duplicateModel={...base.model,packages:[selected,excluded]};
const duplicateReport=validate(duplicateModel.packages,base.vctx);
const categoryView=category=>deriveView(duplicateModel,{...STATE0(),report:duplicateReport,filter:{cats:new Set([category])}});
const cleanIssues=categoryView('Selected').issues.data;
const dirtyIssues=categoryView('Other').issues.data;
const searchIssues=deriveView(duplicateModel,{...STATE0(),report:duplicateReport,search:'Selected row',searchField:'title'}).issues.data;
ok('I-185: category and title filters keep the duplicate warning but isolate the other row’s V-26',
  [cleanIssues,searchIssues].every(issues=>issues.some(issue=>issue.code==='V-11') &&
    !validationCsvRows({issues}).some(row=>row[1]==='V-26')) &&
  validationCsvRows({issues:dirtyIssues}).some(row=>row[1]==='V-26'));

const busyStages={...base.model,packages:[
  {...selected,mrPlan:past},{...excluded,poPlan:past,poActual:undefined},{...selected,poPlan:past},
]};
const withStage=stage=>({...STATE0(),prefs:{chartType:{ovlStage:stage}}});
ok('I-186: choose the busiest overdue stage and retain the user’s saved choice',
  deriveView(busyStages,STATE0()).panels.overdue.sel==='po' &&
  deriveView(busyStages,withStage('mr')).panels.overdue.sel==='mr');
ok('I-186: ties and zero counts use the first stage',
  deriveView({...busyStages,packages:busyStages.packages.slice(0,2)},STATE0()).panels.overdue.sel==='mr' &&
  deriveView({...busyStages,packages:[]},STATE0()).panels.overdue.sel==='mr');
console.log('SUMMARY: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
