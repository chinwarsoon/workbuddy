// Revision 1.0 | 2026-12-10 | Codex | Codex CLI Phase 4 local readiness report.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const layouts = 'harness-layout/harness.mjs';
const reports = 'docs/repository/reports/codex-cli';
const phase3 = `${reports}/Codex-CLI-Phase-3-2026-12-10.md`;
const workplan = 'docs/repository/plans/Codex-CLI-Development-Workplan.md';
const issueLogs = [
  'docs/repository/issues/issue_log.md', 'MDL/log/issue_log.md', 'PPP/log/issue_log.md',
  'sub/log/issue_log.md', 'harness-layout/log/issue_log.md',
];
const otherRecords = [
  'action-log/project_action_log_workplan.md', 'english-learning/WORKPLAN.md',
  'EPC-Design-Management/WORKPLAN.md',
];
const documents = [workplan, 'AGENTS.md', 'Dashboard-UI-Design-Spec.md',
  `${reports}/Codex-CLI-Phase-1-2026-12-10.md`, `${reports}/Codex-CLI-Phase-2-2026-12-10.md`, phase3];

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', windowsHide: true });
  const output = [result.stdout, result.stderr].filter(Boolean).join('\n');
  const error = result.error?.message ?? (result.signal ? `signal ${result.signal}` : null);
  return { exit: result.status, output, error };
}

function check(label, args, details, totals, pendingFields = []) {
  const result = run(process.execPath, args);
  const evidence = result.output.split(/\r?\n/).filter(line => details.test(line));
  const counts = result.output.match(totals)?.groups;
  const expectedExit = Number(counts?.failed) > 0 ? 1 : 0;
  const verified = !result.error && counts && result.exit === expectedExit;
  const pending = pendingFields.some(field => Number(counts?.[field]) > 0);
  const status = !verified ? 'UNVERIFIED' : result.exit !== 0 ? 'FAIL' : pending ? 'MANUAL' : 'PASS';
  console.log(`\n## ${label} — ${status}\n\nCommand: node ${args.join(' ')}. Exit: ${result.exit ?? 'unavailable'}.`);
  for (const line of evidence) console.log(line.trim());
  if (!verified) {
    console.log(result.error ?? 'The final counts are missing or disagree with the exit status.');
    if (!evidence.length && result.output.trim()) console.log(result.output.trim());
  }
  return status;
}

function documentIssues() {
  const issues = [];
  const documentsWithLinks = [workplan, phase3];
  for (const path of [...documents, ...issueLogs, ...otherRecords]) {
    if (!existsSync(resolve(root, path))) issues.push(`Missing document: ${path}`);
  }
  for (const path of documentsWithLinks) {
    if (!existsSync(resolve(root, path))) continue;
    const contents = readFileSync(resolve(root, path), 'utf8');
    for (const [, target] of contents.matchAll(/\]\(([^\s)]+\.md)(?:#[^\s)]+)?\)/g)) {
      if (!/^https?:\/\//.test(target) && !existsSync(resolve(root, dirname(path), target))) {
        issues.push(`${path}: broken link to ${target}`);
      }
    }
  }
  return issues;
}

const head = run('git', ['rev-parse', '--short', 'HEAD']);
const git = run('git', ['--no-optional-locks', 'status', '--short', '--branch', '--untracked-files=normal']);
const entries = git.output.trim().split(/\r?\n/).filter(line => line && !line.startsWith('##'));
console.log(`# Workbuddy release-readiness pilot\n\nHEAD: ${head.exit === 0 ? head.output.trim() : 'unavailable'}`);
console.log(git.exit === 0 ? git.output.trim() : `Git status unavailable: ${git.error ?? git.output.trim()}`);

const pipeline = check('Pipeline across configured projects', ['harness-pipeline/run.mjs'],
  /^(?:\| .+ \| \d+ \| \d+ \| \d+ \||.*TIER 1 VERDICT:)/,
  /^\s*total — pass:(?<passed>\d+)\s+fail:(?<failed>\d+)\s+manual:(?<manual>\d+)\s*$/m, ['manual']);
const regression = check('Runner regression', ['--test', 'harness-pipeline/test/run.test.mjs'],
  /^(?:# (?:tests|pass|fail|skipped) |not ok )/,
  /^# pass (?<passed>\d+)\r?\n# fail (?<failed>\d+)\r?\n# cancelled (?<cancelled>\d+)\r?\n# skipped (?<skipped>\d+)$/m,
  ['cancelled', 'skipped']);
const layout = check('Dashboard structure and spec assertions', [layouts, '--tier', '1'],
  /^(?:Dashboard:|RESULT:)|^\s+(?:FAIL|SKIP) /,
  /^RESULT: (?<passed>\d+) passed, (?<failed>\d+) failed, (?<advisory>\d+) advisory warnings, (?<skipped>\d+) skipped\s*$/m,
  ['advisory', 'skipped']);
const prose = check('Prose lint', ['harness-writing/ste-lint.mjs', workplan, phase3],
  /^\s*(?:WARN markdown|\d+ passed · \d+ failed · \d+ advisor)/,
  /^\s*(?<passed>\d+) passed · (?<failed>\d+) failed · (?<advisory>\d+) advisory\s*$/m, ['advisory']);

const missing = documentIssues();
console.log(`\n## Active document checks — ${missing.length ? 'FAIL' : 'PASS'}`);
for (const issue of missing) console.log(issue);

console.log('\n## Issue records');
let activeIssues = 0;
for (const path of issueLogs) {
  if (!existsSync(resolve(root, path))) continue;
  const rows = readFileSync(resolve(root, path), 'utf8').split(/\r?\n/);
  for (const row of rows) {
    const cols = row.split('|').map(value => value.trim());
    if (!/^I-?\d+$/.test(cols[1] ?? '') || cols.length < 10) continue;
    if (!/\b(OPEN|APPROVED|IN_PROGRESS|OPEN_PARTIAL|DEFERRED(?:_STUDY|_REVIEW)?)\b/.test(cols[7])) continue;
    activeIssues++;
    console.log(`- ${path}: ${cols[1]} ${cols[5]} (${cols[7]})`);
  }
}
for (const path of otherRecords) console.log(`- Manual issue disposition: ${path}`);
console.log(`\n## Dashboard browser evidence — MANUAL\n\nReview the Phase 3 results at ${phase3}, including the 16 Sub Tier 5 failures. Browser tiers are outside this command's scope.`);

const invalid = [pipeline, regression, layout, prose].some(status => ['FAIL', 'UNVERIFIED'].includes(status))
  || missing.length > 0 || head.exit !== 0 || git.exit !== 0;
console.log(`\n## Verdict — ${invalid ? 'BLOCKED' : 'REVIEW REQUIRED'}\n\n${activeIssues} active issue rows found in the selected logs. ${git.exit === 0 ? `${entries.length} Git status entries require scope review.` : 'Git scope is unverified.'} Browser evidence and the release decision require owner review.`);
process.exitCode = invalid ? 1 : 2;
