// Revision 0.3 | 2026-12-10 | CodeBuddy (AI) | I164 — prove SUB uses the PPP and UI spec default success hold of 1500 ms with a 0 ms done dwell.
// Revision 0.2 | 2026-12-10 | CodeBuddy (AI) | I163 — prove the Load Workbook action reopens a fresh welcome controller and rebinds the test hooks.
// Revision 0.1 | 2026-12-04 | Codex | Add Sub regression checks for the shared welcome config, Code-sheet workbook identities, six themes, role tokens, SVG font stack and standalone bundle.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const config = JSON.parse(fs.readFileSync(new URL('../config/ui_help.json', import.meta.url), 'utf8'));
const contract = JSON.parse(fs.readFileSync(new URL('../config/pipeline_contract.json', import.meta.url), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(new URL('../../common/manifest.json', import.meta.url), 'utf8'));
const sharedTokens = fs.readFileSync(new URL('../../common/tokens/tokens.css', import.meta.url), 'utf8');
const source = fs.readFileSync(new URL('../engine/dashboard.css', import.meta.url), 'utf8');
const js = fs.readFileSync(new URL('../engine/dashboard.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../TWRP C3B2 - Document Submittal Dashboard.html', import.meta.url), 'utf8');
const harness = fs.readFileSync(new URL('../../harness-layout/checks/sub.mjs', import.meta.url), 'utf8');

test('Sub welcome config matches both Code-sheet workbook types and automatic mode', async () => {
  const { CommonWelcome } = await import('../../common/welcome/welcome.mjs');
  assert.deepEqual(CommonWelcome.validateConfig(config.welcome), []);
  assert.equal(config.welcome.mode, 'auto');
  assert.deepEqual(config.welcome.files.map(x => x.dashboardTitle), [contract.mdl.dashboardTitle, contract.submittalLog.dashboardTitle]);
  assert.equal(config.welcome.themePicker.themes.length, 6);
});

test('Sub standalone inlines the current shared version and has no old welcome', () => {
  assert.match(html, new RegExp(`<meta name="common-version" content="${manifest.version}">`));
  assert.match(html, /CommonWelcome\.render\(/);
  assert.match(html, /id="welcome-screen" class="welcome-screen"/);
  assert.doesNotMatch(html, /class="onboarding"|id="welcome-load"|id="welcomeErr"/);
  assert.doesNotMatch(html, /href="\.\.\/common\/|src="\.\.\/common\//);
});

test('I164 — SUB uses the PPP and UI spec default success hold', () => {
  assert.equal(config.welcome.successHoldMs, 1500);
  assert.equal(config.welcome.doneDwellMs, 0);
  assert.match(harness, /successHoldMs:\s*1500/);
  assert.match(harness, /doneDwellMs:\s*0/);
  assert.match(html, /"successHoldMs":1500/);
  assert.match(html, /"doneDwellMs":0/);
  assert.doesNotMatch(html, /"successHoldMs":0/);
});

test('I163 — Load Workbook reopens a fresh welcome controller', () => {
  assert.match(js, /const welcomeHandlers = \{/);
  assert.match(js, /function wireWelcomeHooks\(\)/);
  assert.match(js, /function reopenWelcome\(\)/);
  assert.match(js, /welcomeController\?\.destroy\(\)/);
  assert.match(js, /CommonWelcome\.render\(\$\('#welcome-screen'\), uiHelp\.welcome, welcomeHandlers\)/);
  assert.match(js, /wireWelcomeHooks\(\);\s*files = \{ mdl: null, log: null \}/);
  assert.match(js, /document\.body\.classList\.remove\('loaded'\)/);
  assert.match(js, /target\.id === 'load-button-menu'\)\s*reopenWelcome\(\);/);
  assert.doesNotMatch(js, /target\.id === 'load-button-menu'\)\s*\{\s*if \(files\.mdl && files\.log\)/);
  assert.match(html, /function reopenWelcome\(\)/);
  assert.match(html, /target\.id === 'load-button-menu'\)\s*reopenWelcome\(\);/);
});

test('Sub theme and font sources use shared tokens', () => {
  const roles = ['display','title','title-sub','help-heading','section-heading','card-title','body','control','caption','chip','chip-count','tick','meta'];
  for (const role of roles) assert.match(source, new RegExp(`--fs-${role}:`));
  assert.match(source, /var\(--font-ui\)/);
  assert.doesNotMatch(source, /--font-ui\s*:/);
  assert.doesNotMatch(source, /font:inherit/);
  assert.match(source, /font-size:var\(--fs-tick\)/);
  assert.doesNotMatch(source, /--(?:bg|surface|surface2|surface3|border|text|text2|text3|accent|nav-bg|nav-fg|thead-bg|thead-fg)\s*:/);
  assert.match(source, /--color-plan:var\(--chart-1\)/);
  assert.match(source, /--color-actualresub:var\(--chart-4\)/);
  const commonNames = new Set([...sharedTokens.matchAll(/--[A-Za-z0-9-]+\s*:/g)].map(x => x[0].split(':')[0].trim()));
  const localNames = new Set([...source.matchAll(/--[A-Za-z0-9-]+\s*:/g)].map(x => x[0].split(':')[0].trim()));
  assert.deepEqual([...localNames].filter(x => commonNames.has(x)), []);
  assert.match(source, /font-size:calc\(var\(--fs-body\) \* var\(--font-scale\)\)/);
  assert.match(source, /font-size:calc\(var\(--fs-control\) \* var\(--font-scale\)\)/);
  assert.match(js, /var\(--font-ui\)/);
  assert.match(js, /const F\s*=\s*'style="font-family:var\(--font-ui\)"';/);
  assert.match(js, /\['light', 'dark', 'sky', 'ocean', 'presentation', 'contrast'\]/);
  assert.match(fs.readFileSync(new URL('../engine/render.js', import.meta.url), 'utf8'), /'contrast'/);
});
