import fs from 'node:fs';

const file = 'MDL-Dashboard.html';
const html = fs.readFileSync(file, 'utf8');
const attrRe = /\b(?:href|src)\s*=\s*(["'])(.*?)\1/g;
const attrs = [...html.matchAll(attrRe)].map(m => ({
  attr: m[0].match(/^\s*(\w+)/)[1],
  value: m[2]
}));

const localRefs = attrs.filter(a => !/^(#|data:|https?:|mailto:)/i.test(a.value));
const scriptSrc = attrs.filter(a => a.attr === 'src');
const linkHref = attrs.filter(a => a.attr === 'href');
const importRe = /\bimport\s+[^;\n]+\bfrom\s*["'][^"']+["']/g;
const imports = html.match(importRe) || [];
const exportRe = /\bexport\s+(?:function|const|class|let|var|\{)/g;
const exportLeftovers = html.match(exportRe) || [];

console.log(JSON.stringify({
  file,
  bytes: Buffer.byteLength(html),
  commonLiteral: html.includes('common/'),
  scriptSrc,
  linkHref,
  hrefSrcTotal: attrs.length,
  localRefs,
  importCount: imports.length,
  imports: imports.map(x => x.slice(0, 120)),
  exportKeywordCount: exportLeftovers.length
}, null, 2));
