// Revision 1.0 | 2026-12-10 | Codex | I002 aggregate verdict regression cases.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const pass = { pass: 1, fail: 0, manual: 0, results: [{ assertionId: 'A1', pass: true, manual: false }] };
const manual = { pass: 0, fail: 0, manual: 1, results: [{ assertionId: 'A1', pass: false, manual: true }] };
const fail = { pass: 0, fail: 1, manual: 0, results: [{ assertionId: 'A1', pass: false, manual: false }] };

for (const [label, report, childExit, verdict, expectedExit, assertionIds = ['A1']] of [
  ['fresh pass', { sample: pass }, 0, 'PASS', 0],
  ['manual evidence', { sample: manual }, 0, 'MANUAL', 0],
  ['assertion failure', { sample: fail }, 1, 'FAIL', 1],
  ['child fails despite green counts', { sample: pass }, 1, 'FAIL', 1],
  ['missing report', undefined, 0, 'FAIL', 1],
  ['stale report from a prior invocation', undefined, 0, 'FAIL', 1],
  ['missing project', {}, 0, 'FAIL', 1],
  ['wrong project', { other: pass }, 0, 'FAIL', 1],
  ['invalid JSON', '{', 0, 'FAIL', 1],
  ['invalid counts', { sample: { ...pass, pass: 0 } }, 0, 'FAIL', 1],
  ['missing assertion', { sample: pass }, 0, 'FAIL', 1, ['A1', 'A2']],
]) {
  test(label, t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'workbuddy-tier1-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    fs.mkdirSync(path.join(dir, 'checks'));
    fs.mkdirSync(path.join(dir, 'test_output'));
    const assertions = assertionIds.map(id => ({ id }));
    fs.writeFileSync(path.join(dir, 'checks/sample.mjs'), `export default ${JSON.stringify({ assertions })};`);
    const latest = path.join(dir, 'test_output/tier1.json');
    const previous = JSON.stringify({ sample: manual });
    if (expectedExit === 1) fs.writeFileSync(latest, previous);
    fs.copyFileSync(new URL('../run.mjs', import.meta.url), path.join(dir, 'run.mjs'));
    const payload = typeof report === 'string' ? report : JSON.stringify(report);
    const write = payload === undefined ? '' :
      `fs.writeFileSync(process.argv[process.argv.indexOf('--report') + 1], ${JSON.stringify(payload)});`;
    fs.writeFileSync(path.join(dir, 'harness.mjs'),
      `import fs from 'node:fs';\n${write}\nprocess.exitCode = ${childExit};\n`);
    const run = spawnSync(process.execPath, ['run.mjs'], { cwd: dir, encoding: 'utf8' });
    assert.equal(run.status, expectedExit, run.stderr);
    assert.match(run.stdout + run.stderr, new RegExp('TIER 1 VERDICT: ' + verdict));
    if (expectedExit === 0 || label === 'assertion failure') {
      assert.deepEqual(JSON.parse(fs.readFileSync(latest, 'utf8')), report);
    } else {
      assert.equal(fs.readFileSync(latest, 'utf8'), previous);
    }
    if (label === 'missing assertion') assert.match(run.stderr, /missing assertions for sample: A2/);
  });
}
