#!/usr/bin/env node
// run.mjs — cross-subproject Tier-1 orchestrator for harness-pipeline.
//
// Runs every discovered sub-project (harness.mjs --all), aggregates test_output/tier1.json, prints
// one combined verdict, and exits non-zero if any sub-project has a FAIL. This is the
// top-level "did the pipelines still work per workplan?" gate the AI test engineer runs
// before any edit — Tier 1 of the §8 two-layer model (Tier 2 = harness-layout, Tier 3 = data).
import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const harness = path.resolve(here, 'harness.mjs');

// Revision 0.2 | 2026-12-10 | Codex | I002: isolate and validate each child's report.
const outputDir = path.join(here, 'test_output');
const report = path.join(outputDir, `tier1-${randomUUID()}.json`);
let logs;
let childStatus;
try {
  const expected = fs.readdirSync(path.join(here, 'checks'))
    .filter(name => name.endsWith('.mjs') && !name.startsWith('_'))
    .map(name => name.slice(0, -4));
  const child = spawnSync(process.execPath, [harness, '--all', '--report', report], {
    cwd: here, stdio: ['ignore', 'inherit', 'inherit'],
  });
  childStatus = child.status;
  if (child.error || child.signal || ![0, 1].includes(childStatus)) {
    throw new Error(`child failed: ${child.error?.message ?? child.signal ?? childStatus}`);
  }
  logs = JSON.parse(fs.readFileSync(report, 'utf8'));
  if (!expected.length || Object.keys(logs).length !== expected.length) {
    throw new Error('report does not cover the discovered projects');
  }
  for (const name of expected) {
    const { default: config } = await import(pathToFileURL(path.join(here, 'checks', name + '.mjs')));
    const ids = config.assertions.map(assertion => assertion.id);
    const expectedIds = new Set(ids);
    if (!ids.length || expectedIds.size !== ids.length || ids.some(id => typeof id !== 'string' || !id)) {
      throw new Error(`invalid configured assertion IDs for ${name}`);
    }
    const entry = logs[name];
    if (!Array.isArray(entry?.results) || !entry.results.length) {
      throw new Error(`missing results for ${name}`);
    }
    const counts = { pass: 0, fail: 0, manual: 0 };
    const observedIds = new Set();
    for (const result of entry.results) {
      if (typeof result?.pass !== 'boolean' || typeof result.manual !== 'boolean' || (result.pass && result.manual)) {
        throw new Error(`invalid result for ${name}`);
      }
      if (!expectedIds.has(result.assertionId)) {
        throw new Error(`unknown assertion ID for ${name}: ${result.assertionId}`);
      }
      observedIds.add(result.assertionId);
      counts[result.manual ? 'manual' : result.pass ? 'pass' : 'fail']++;
    }
    const missingIds = ids.filter(id => !observedIds.has(id));
    if (missingIds.length) throw new Error(`missing assertions for ${name}: ${missingIds.join(', ')}`);
    if (Object.keys(counts).some(key => counts[key] !== entry[key])) {
      throw new Error(`inconsistent counts for ${name}`);
    }
  }
  if (childStatus !== Number(Object.values(logs).some(entry => entry.fail > 0))) {
    throw new Error(`child exit ${childStatus} disagrees with the report`);
  }
  fs.renameSync(report, path.join(outputDir, 'tier1.json'));
} catch (error) {
  console.error(`TIER 1 VERDICT: FAIL — ${error.message}`);
  process.exitCode = 1;
} finally {
  fs.rmSync(report, { force: true });
}
if (process.exitCode) process.exit(process.exitCode);

let pass = 0, fail = 0, manual = 0;
const rows = [];
for (const [name, v] of Object.entries(logs)) {
  const { pass: p, fail: f, manual: m } = v;
  pass += p; fail += f; manual += m;
  rows.push(`| ${name} | ${p} | ${f} | ${m} |`);
}

console.log('\n' + '='.repeat(78));
console.log('TIER 1 — ALL SUB-PROJECTS (harness-pipeline)');
console.log('| Sub-project | Pass | Fail | Manual |');
console.log('|-------------|------|------|--------|');
if (rows.length) console.log(rows.join('\n'));
else console.log('| (none discovered) | — | — | — |');
console.log(`| **Total** | **${pass}** | **${fail}** | **${manual}** |`);
console.log('='.repeat(78));

let verdict, mark;
if (fail > 0) { verdict = 'FAIL — fix pipeline/design before merge'; mark = '❌'; }
else if (manual > 0) { verdict = 'MANUAL — automated green, design items need render/harness-layout'; mark = '👀'; }
else { verdict = 'PASS'; mark = '✅'; }

console.log(`${mark} TIER 1 VERDICT: ${verdict}`);
console.log(`   total — pass:${pass}  fail:${fail}  manual:${manual}`);
process.exit(fail > 0 ? 1 : 0);
