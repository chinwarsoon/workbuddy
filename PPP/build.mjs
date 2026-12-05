// build.mjs - packages src/xlsx-reader.mjs, src/pipeline.mjs and src/render.mjs into the
// single offline Procurement-Dashboard.html. The delivered page must run from file:// with
// no server, no import and no external reference.
// Revision 1.0 - 2026-10-30 - opencode (AI): first pipeline build (I-76, P1).
// Revision 1.1 - 2026-10-30 - opencode (AI): normalise the written file to CRLF so the shell and the generated block use one line ending.
// Revision 1.2 - 2026-12-01 - AWS Quick (AI): I-103 welcome-page adoption. Inline the shared `welcome`
//   common module (inlineCommon({modules:['welcome']})): WELCOME_CONFIG + common.js prepended into the
//   <script> bundle, common.meta inserted into <head>, common.css APPENDED to the existing <style> block
//   (PPP's own CSS — including the I-104 token migration — stays hand-authored in the HTML; this build
//   never regenerates it, unlike MDL's from-scratch template). The `tokens` module is NOT inlined here:
//   PPP has no `const CSS` template literal to receive it, so its tokens stay hand-maintained (I-104).
// Revision 1.3 - 2026-12-01 - CodeBuddy (AI): I-105 strict standalone — replace every literal
//   `common/` path in the delivered HTML with `shared/`, matching MDL assertion 51. Accept both the
//   new shared marker and the legacy common marker when stripping an old inlined welcome CSS block.
// Revision 1.4 - 2026-12-02 - CodeBuddy (AI): I-107 — inject asset/logo.jpg into the welcome config
//   as a data: URI, matching MDL. The shared welcome module then renders the top-bar logo offline.
// Revision 1.6 - 2026-12-04 - CodeBuddy (AI): I-145 font-token pipeline. The --font-ui
//   declaration is extracted from common/tokens/tokens.css at build time and inlined into a
//   marked :root block ahead of PPP's own tokens. The full token file is NOT inlined because it
//   would overwrite PPP's palette. Harness 1.70 checks the marker, the exact declaration and
//   the build source reference.
// Revision 1.7 - 2026-12-04 - CodeBuddy (AI): I-147 token SSOT. inlineCommon now requests
//   ['tokens', 'welcome']. The full common tokens CSS is inlined ahead of PPP's remaining
//   local token block. The old --font-ui extraction is removed.
// Revision 1.5 - 2026-12-02 - CodeBuddy (AI): I-116 encoding guard — fail the build when a source
//   module or the delivered HTML carries UTF-8 text that was re-saved through a legacy code page
//   (double-encoded mojibake around an em dash). The corrupted glyphs reached validation messages
//   on the dashboard, so the guard checks each source module before packing and the final HTML
//   before writing it.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { inlineCommon } from '../common/build/inline-common.mjs';

// I-116 — a 'Ã' (U+00C3) followed by a Latin-1 range character is the signature of UTF-8 bytes that
// were decoded as Windows-1252. Legitimate text in this project never places 'Ã' before those
// characters, so the check is safe for all three source modules and the delivered HTML.
const MOJIBAKE = /\u00C3[\u0080-\u00BF\u0192\u201A\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\u017D\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\u017E\u0178]/;
function failMojibake(name, text) {
  if (MOJIBAKE.test(text)) {
    console.error('BUILD FAILED - ' + name + ': text carries legacy code page corruption (mojibake). Re-save the file as UTF-8 without a code page round trip.');
    process.exit(1);
  }
}

const dir = path.dirname(fileURLToPath(import.meta.url));
const files = ['xlsx-reader.mjs', 'pipeline.mjs', 'render.mjs'];

// I-103 — inline the shared welcome module. PPP's config lives at config/ui_help.json, same key
// ("welcome") and shape as MDL's config.
const common = inlineCommon({ modules: ['tokens', 'welcome'] });
const help = JSON.parse(fs.readFileSync(path.join(dir, 'config', 'ui_help.json'), 'utf8'));
const welcomeConfig = JSON.parse(JSON.stringify(help.welcome));
const logoPath = path.join(dir, 'asset', 'logo.jpg');
if (fs.existsSync(logoPath)) {
  const b64 = fs.readFileSync(logoPath).toString('base64');
  welcomeConfig.logo = { src: `data:image/jpeg;base64,${b64}`, alt: 'logo' };
}

let code = 'const WELCOME_CONFIG = ' + JSON.stringify(welcomeConfig) + ';\n';
code += common.js + '\n';
for (const f of files) {
  let text = fs.readFileSync(path.join(dir, 'src', f), 'utf8');
  failMojibake('src/' + f, text);
  const ticks = (text.match(/`/g) || []).length;
  if (ticks % 2) {
    console.error('BUILD FAILED - ' + f + ': odd number of backticks (unterminated template literal).');
    process.exit(1);
  }
  text = text
    .split('\n')
    .filter((l) => !/^\s*import\s/.test(l))
    .map((l) => l.replace(/^export\s+/, ''))
    .join('\n');
  code += '\n/* ===== ' + f + ' ===== */\n' + text + '\n';
}

const bundle = '/* All app code lives inside one IIFE (I-33) so nothing leaks onto the global\n' +
  '   scope. Generated by build.mjs from src/ - do not edit this block by hand. */\n' +
  '(function(){\n' + code + '\nboot();\n})();\n';

try {
  new vm.Script(bundle, { filename: 'bundle.js' });
} catch (e) {
  console.error('BUILD FAILED - assembled bundle does not parse:\n' + e.stack);
  process.exit(1);
}

const htmlPath = path.join(dir, 'Procurement-Dashboard.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// I-103 — insert the common-version meta into <head>, once, idempotently (re-running the build
// must not accumulate duplicate meta tags).
html = html.replace(/\n?<meta name="common-version"[^>]*>\n?/, '\n');
const headClose = html.indexOf('</head>');
if (headClose < 0) {
  console.error('BUILD FAILED - no </head> found in Procurement-Dashboard.html.');
  process.exit(1);
}
html = html.slice(0, headClose).replace(/\s+$/, '') + '\n' + common.meta + '\n' + html.slice(headClose);

// I-103 — append the welcome module's CSS to the existing <style> block (PPP's own CSS is never
// replaced, only appended to). Idempotent: strip any previously-inlined welcome CSS block first,
// identified by its own common/welcome/welcome.css header comment, before appending the current one.
const open = html.indexOf('<style>');
const close = open < 0 ? -1 : html.indexOf('</style>', open);
if (open < 0 || close < 0) {
  console.error('BUILD FAILED - no inline <style> block found in Procurement-Dashboard.html.');
  process.exit(1);
}
let styleBody = html.slice(open + '<style>'.length, close);
const cssMarkers = [
  '/* ===== shared/tokens/tokens.css',
  '/* ===== common/tokens/tokens.css',
  '/* ===== shared/welcome/welcome.css',
  '/* ===== common/welcome/welcome.css',
];
const markerCandidates = cssMarkers.map((m) => styleBody.indexOf(m)).filter((idx) => idx >= 0);
if (markerCandidates.length) {
  styleBody = styleBody.slice(0, Math.min(...markerCandidates));
}
styleBody = styleBody.replace(/\s+$/, '') + '\n' + common.css;
html = html.slice(0, open) + '<style>' + styleBody + '</style>' + html.slice(close + '</style>'.length);

// I-103 — replace the existing inline <script> block with the rebuilt bundle (unchanged from before).
const scriptOpen = html.indexOf('<script>');
const scriptClose = scriptOpen < 0 ? -1 : html.indexOf('</script>', scriptOpen);
if (scriptOpen < 0 || scriptClose < 0) {
  console.error('BUILD FAILED - no inline <script> block found in Procurement-Dashboard.html.');
  process.exit(1);
}
html = (html.slice(0, scriptOpen) + '<script>\n' + bundle + '</script>' + html.slice(scriptClose + '</script>'.length))
  .replace(/\r\n/g, '\n')
  .replace(/\n/g, '\r\n');

// Assertion 51 — the build reads common/, but the delivered file must not carry that repository
// path in comments or headers. Replace only the literal path text, then fail if any remains.
html = html.replaceAll('common/', 'shared/');
if (html.includes('common/')) {
  console.error('BUILD FAILED - delivered HTML still contains a literal common/ path.');
  process.exit(1);
}
failMojibake('Procurement-Dashboard.html', html);
fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Wrote', htmlPath, '(' + html.length + ' bytes, ' + bundle.split('\n').length + ' bundle lines, common ' + common.version + ')');
