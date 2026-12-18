// Revision 1.0 | 2026-12-17 | CodeBuddy (AI) | I-185 — focused Draft-07 validator for the shared knowledge schema.
import fs from 'node:fs';

const root = process.cwd();
const schemaPath = `${root}/config/schemas/knowledge_base_schema.json`;
const dataPath = `${root}/MDL/knowledge.json`;
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const errors = [];
const getType = (v) => {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (Number.isInteger(v)) return 'integer';
  return typeof v;
};
const typeOK = (v, t) => t === 'integer' ? Number.isInteger(v) : t === 'number' ? typeof v === 'number' : getType(v) === t;
const ref = (r) => {
  if (!r.startsWith('#/')) throw new Error(`Unsupported ref: ${r}`);
  return r.slice(2).split('/').reduce((o, k) => o[k], schema);
};
const fmtOK = (v, f) => {
  if (f === 'uri') { try { new URL(v); return true; } catch { return false; } }
  if (f === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
  if (f === 'date-time') return !Number.isNaN(Date.parse(v));
  return true;
};
const validate = (v, s, path) => {
  if (!s || typeof s !== 'object') return;
  if (s.$ref) return validate(v, ref(s.$ref), path);
  if (s.allOf) s.allOf.forEach((x) => validate(v, x, path));
  if (s.oneOf) {
    const passes = s.oneOf.filter((x) => { const n = errors.length; validate(v, x, path); const ok = errors.length === n; errors.length = n; return ok; }).length;
    if (passes !== 1) errors.push(`${path}: oneOf matched ${passes} branches`);
  }
  if (s.anyOf) {
    const n = errors.length;
    const ok = s.anyOf.some((x) => { const m = errors.length; validate(v, x, path); const pass = errors.length === m; errors.length = m; return pass; });
    errors.length = n;
    if (!ok) errors.push(`${path}: anyOf matched no branch`);
  }
  if (s.type && !typeOK(v, s.type)) { errors.push(`${path}: expected ${s.type}, got ${getType(v)}`); return; }
  if (s.enum && !s.enum.some((x) => JSON.stringify(x) === JSON.stringify(v))) errors.push(`${path}: not in enum`);
  if (typeof v === 'string') {
    if (s.minLength && v.length < s.minLength) errors.push(`${path}: shorter than ${s.minLength}`);
    if (s.pattern && !new RegExp(s.pattern).test(v)) errors.push(`${path}: pattern mismatch`);
    if (s.format && !fmtOK(v, s.format)) errors.push(`${path}: bad ${s.format} format`);
  }
  if (typeof v === 'number' && s.minimum !== undefined && v < s.minimum) errors.push(`${path}: below ${s.minimum}`);
  if (Array.isArray(v)) {
    if (s.minItems && v.length < s.minItems) errors.push(`${path}: fewer than ${s.minItems} items`);
    if (s.items) v.forEach((x, i) => validate(x, s.items, `${path}[${i}]`));
  }
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    for (const k of s.required || []) if (!(k in v)) errors.push(`${path}.${k}: required`);
    for (const [k, val] of Object.entries(v)) {
      if (s.properties && k in s.properties) validate(val, s.properties[k], `${path}.${k}`);
      else if (s.additionalProperties === false) errors.push(`${path}.${k}: additional property not allowed`);
    }
  }
};

validate(data, schema, '$');
console.log(JSON.stringify({ errors: errors.length, details: errors }, null, 2));
process.exit(errors.length ? 1 : 0);
