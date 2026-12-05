import fs from 'node:fs';

const read = p => fs.readFileSync(p, 'utf8');
const issue = read('MDL/log/issue_log.md');
const lines = issue.split(/\r?\n/);
const k = JSON.parse(read('MDL/knowledge.json'));
const mainWp = read('MDL/MDL-Dashboard-Workplan.md');
const update = read('MDL/log/update_log.md');
const test = read('MDL/log/test_log.md');

const ids = [...new Set((issue.match(/\bI-\d{2,3}[a-z]?\b/g) || []))].sort();
const detailSections = lines.filter(x => /^## I-\d/.test(x));
const regIdx = lines.findIndex(x => x.includes('Full issue register'));
const registerRows = lines.slice(regIdx).filter(x => /^\|\s*\*\*I-\d/.test(x));
const statuses = ['OPEN', 'IN_PROGRESS', 'DEFERRED', 'DEFERRED_STUDY', 'DEFERRED_REVIEW', 'WONT_IMPLEMENT', 'OPEN_PARTIAL', 'APPROVED', 'RESOLVED', 'ALIGNED'];
const summary = {};
for (const code of statuses) {
  const q = String.fromCharCode(96);
  const line = lines.find(x => {
    if (!x.trim().startsWith('|') || !x.includes(q + code + q)) return false;
    const cell = x.split('|')[2];
    return cell && /^\s*\d+\s*$/.test(cell);
  });
  if (line) summary[code] = Number(line.split('|')[2].trim());
}
const totalLine = lines.find(x => x.startsWith('| **Total**'));
const total = Number((totalLine.match(/\*\*(\d+)\*\*/) || [])[1]);

const updates = [...new Set((mainWp.match(/U\d{3}/g) || []))];
const tests = [...new Set((mainWp.match(/TL\d{3}/g) || []))];
const missingUpdates = updates.filter(u => !update.includes(u));
const missingTests = tests.filter(t => !test.includes(t));

const findingIds = ['A-01', 'A-02', 'B-OBS-01', 'C-01', 'C-02', 'D-01', 'D-02', 'D-03', 'E-01', 'E-02', 'E-03', 'E-04', 'F-01', 'F-02'];
const findings = {};
for (const id of findingIds) findings[id] = mainWp.includes(id);

const evidencePaths = [
  'MDL/workplan/reports/MDL-Audit-2026-12-04/01-baseline.md',
  'MDL/workplan/reports/MDL-Audit-2026-12-04/02-build-evidence.md',
  'MDL/workplan/reports/MDL-Audit-2026-12-04/03-suite-results.md',
  'MDL/workplan/reports/MDL-Audit-2026-12-04/04-harness-results.md',
  'MDL/workplan/reports/MDL-Audit-2026-12-04/05-spec-matrix.md',
  'MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual.md'
];
const missingEvidence = evidencePaths.filter(p => !fs.existsSync(p));

const issueStates = {};
for (const id of ['I-119', 'I-120', 'I-172']) {
  issueStates[id] = k.known_issues.find(x => x.id === id)?.status || 'MISSING';
}

console.log(JSON.stringify({
  issueLog: {
    uniqueIds: ids.length,
    detailSections: detailSections.length,
    registerRows: registerRows.length,
    summary,
    total,
    summarySum: Object.values(summary).reduce((a, b) => a + b, 0)
  },
  knowledge: {
    version: k.version,
    totalResolved: k.total_issues_resolved,
    issueStates,
    matchesResolvedCount: k.total_issues_resolved === summary.RESOLVED
  },
  references: {
    updateIdsInWorkplan: updates.length,
    missingUpdates,
    testIdsInWorkplan: tests.length,
    missingTests,
    findingIdsInMainWorkplan: findings,
    missingEvidence
  }
}, null, 2));
