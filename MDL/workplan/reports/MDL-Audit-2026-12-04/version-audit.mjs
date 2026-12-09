import fs from 'node:fs';

const read = p => fs.readFileSync(p, 'utf8');
const first = (s, re) => { const m = s.match(re); return m ? m[1] : null; };
const h = read('MDL/MDL-Dashboard.html');
const m = JSON.parse(read('common/manifest.json'));
const k = JSON.parse(read('MDL/knowledge.json'));
const specRoot = read('Dashboard-UI-Design-Spec.md');
const specBundle = read('harness-layout/spec/Dashboard-UI-Design-Spec.md');
const harness = read('harness-layout/harness.mjs');
const cfg = read('harness-layout/checks/mdl.mjs');
const mainWp = read('MDL/MDL-Dashboard-Workplan.md');
const auditWp = read('MDL/workplan/MDL-Project-Audit-Workplan.md');
const issue = read('MDL/log/issue_log.md');
const test = read('MDL/log/test_log.md');
const update = read('MDL/log/update_log.md');

function versionsIn(obj, path = '') {
  const out = [];
  if (!obj || typeof obj !== 'object') return out;
  for (const [key, value] of Object.entries(obj)) {
    const p = path ? path + '.' + key : key;
    if (key === 'version' && typeof value === 'string') out.push([p, value]);
    if (value && typeof value === 'object') out.push(...versionsIn(value, p));
  }
  return out;
}

console.log(JSON.stringify({
  dashboard: {
    APP_VERSION: first(h, /APP_VERSION\s*=\s*['"]([^'"]+)/),
    statusBar: first(h, /MDL Dashboard v([\d.]+)/),
    welcomeFooter: first(h, /Welcome[^<]{0,80}v?([\d]+\.[\d]+\.[\d]+)/),
    commonMeta: first(h, /common-version[^>]*content=['"]([^'"]+)/i)
  },
  commonManifest: {
    version: m.version,
    allVersions: versionsIn(m)
  },
  knowledge: {
    version: k.version,
    metadataVersion: k.project_metadata?.version,
    metadataDate: k.project_metadata?.date,
    totalResolved: k.total_issues_resolved
  },
  spec: {
    root: first(specRoot, /^\|\s*Revision\s*\|\s*([\d.]+)/m),
    bundled: first(specBundle, /Derived from revision[^\n]*\|\s*([\d.]+)/m)
  },
  harness: {
    harness: first(harness, /^\/\/\s*Revision\s+([\d.]+)/m),
    mdlConfig: first(cfg, /^\/\/\s*Revision\s+([\d.]+)/m)
  },
  records: {
    mainWorkplan: first(mainWp, /^\|\s*(\d+\.\d+)\s*\|/m),
    auditWorkplan: first(auditWp, /^\|\s*Revision\s*\|\s*([\d.]+)\s*\|/m),
    issueLog: first(issue, /^\|\s*Revision\s*\|\s*([\d.]+)\s*\|/m),
    testLog: first(test, /^\|\s*Revision\s*\|\s*([\d.]+)\s*\|/m),
    updateLog: first(update, /^\|\s*Revision\s*\|\s*([\d.]+)\s*\|/m)
  }
}, null, 2));
